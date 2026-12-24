"""Suggest light levels for a room from what its sensors recorded."""

from __future__ import annotations

from bisect import bisect_right
from collections.abc import Mapping, Sequence
from dataclasses import dataclass, field
from enum import StrEnum
import math
from statistics import median

from .light import (
    Combine,
    Daylight,
    Lamps,
    LightSource,
    SensorFilter,
    SensorReading,
    exterior_daylight,
    filter_room,
)
from .moment import Decision, Moment, MomentTracker, RoomRules, SunLimits, decide
from .sun import SunPosition, sun_position

STEP_SECONDS = 60
MIN_DAYS = 3
"""Mornings and afternoons it takes to tell what is usual from what is not."""

SUN_WINDOW = 1
"""Degrees around a sun height that count as being at it."""


class SuggestError(ValueError):
    """There is nothing to suggest. The key tells why."""

    def __init__(self, key: str) -> None:
        """Keep the key."""
        super().__init__(key)
        self.key = key


class Need(StrEnum):
    """How much light someone needs before calling it day."""

    LITTLE = "little"
    NORMAL = "normal"
    MUCH = "much"


INDOORS = {Need.LITTLE: (0, 3), Need.NORMAL: (2, 6), Need.MUCH: (3.5, 10)}
"""Sun heights with the light where night ends and where day starts.

From published figures, not from any home. It takes about 20 lx to make out a face
and 100 lx for daylight to be of use. A room gets a share of the light outdoors that
is around 5 % where it is bright, 2 % in most and 1 % where it is dark. These are the
heights at which a clear sky gives that much. Only the heights are used, never the lux:
the levels are whatever the sensors of each room read at those heights.
"""

OUTDOORS = {Need.LITTLE: (-6, -2), Need.NORMAL: (-4, 0), Need.MUCH: (-2, 2)}
"""The same for the home. The normal ones are those it uses without sensors."""

_MEASURED = (LightSource.ROOM, LightSource.EXTERIOR)

LOW_SHARE_OF_NOON = 0.25
HIGH_SHARE_OF_NOON = 0.5


class Track[T]:
    """What something was at each time."""

    def __init__(self, changes: Sequence[tuple[float, T]]) -> None:
        """Take the changes in order."""
        self._times = [time for time, _ in changes]
        self._values = [value for _, value in changes]

    def at(self, time: float) -> tuple[float, T] | None:
        """Return the value at a time and since when, None before the first one."""
        index = bisect_right(self._times, time) - 1
        return (self._times[index], self._values[index]) if index >= 0 else None


@dataclass(frozen=True, slots=True)
class Recording:
    """What was recorded around a room."""

    start: float
    end: float
    exterior: Sequence[Track[float | None]] = ()
    exterior_combine: Combine = Combine.MEDIAN
    sensors: Mapping[str, Track[float | None]] = field(default_factory=dict)
    """Sensors of the room. Without them it goes by the exterior."""

    combine: Combine = Combine.MEDIAN
    lamps: Track[Lamps] = field(default_factory=lambda: Track([]))


@dataclass(frozen=True, slots=True)
class Sample:
    """The daylight of the room in one minute."""

    time: float
    sun: SunPosition
    daylight: Daylight


def replay(
    recording: Recording,
    latitude: float,
    longitude: float,
    limits: SunLimits,
    useful_lux: float = 0,
) -> list[Sample]:
    """Work out the daylight of the room again, minute by minute."""
    filters = {sensor: SensorFilter() for sensor in recording.sensors}
    samples = []
    time = recording.start
    while time <= recording.end:
        sun = sun_position(time, latitude, longitude)
        daylight = exterior_daylight(
            [_value(track, time) for track in recording.exterior], recording.exterior_combine
        )
        if filters:
            lamps = recording.lamps.at(time)
            daylight = filter_room(
                filters,
                {key: _reading(track, time) for key, track in recording.sensors.items()},
                lamps[1] if lamps else Lamps(),
                daylight.lux,
                recording.combine,
                now=time,
                sun=sun,
                dark_below=limits.low,
                twilight_below=limits.on_day_of(sun)[0],
                useful_lux=useful_lux,
            )
        samples.append(Sample(time, sun, daylight))
        time += STEP_SECONDS
    return samples


def suggest_levels(
    samples: Sequence[Sample], need: Need, *, outdoors: bool = False
) -> tuple[float, float]:
    """Return the light where night ends and where day starts.

    Both hold for the morning and for the afternoon. That is what lets rooms differ:
    one that faces east gets dark earlier than its own average, and one that faces
    west later. Raise SuggestError if the readings do not allow it.
    """
    low_height, high_height = (OUTDOORS if outdoors else INDOORS)[need]
    step = min(
        (
            sample.daylight.lux
            for sample in samples
            if sample.daylight.lux and sample.daylight.source in _MEASURED
        ),
        default=None,
    )
    if step is None:
        raise SuggestError("not_enough_history")
    low = _usual(samples, low_height, LOW_SHARE_OF_NOON, step)
    high = _usual(samples, high_height, HIGH_SHARE_OF_NOON, step)
    if low is None or high is None:
        raise SuggestError("not_enough_history")
    if low >= high:
        raise SuggestError("light_not_clear")
    # The sensor has to be able to tell night, the time in between and day apart.
    low = max(low, step)
    low, high = round_lux(low), round_lux(max(high, low + step))
    if low >= high:
        raise SuggestError("light_not_clear")
    return low, high


def usual_starts(
    samples: Sequence[Sample], rules: RoomRules, confirm_seconds: float
) -> dict[Moment, list[float]]:
    """Return when each moment would have started with some rules, day by day."""
    tracker = MomentTracker(confirm_seconds)
    starts: dict[Moment, list[float]] = {}
    before: Moment | None = None
    for sample in samples:
        decision: Decision = decide(sample.sun, sample.daylight, rules)
        moment = tracker.update(sample.time, sample.sun.half_day, decision)
        if before is not None and moment is not before:
            starts.setdefault(moment, []).append(sample.time)
        before = moment
    return starts


def round_lux(lux: float) -> float:
    """Round to two figures, as no sensor is any better than that."""
    if lux <= 0:
        return 0
    return round(lux, max(0, 1 - math.floor(math.log10(lux)))) if lux < 10 else float(f"{lux:.2g}")


def _usual(
    samples: Sequence[Sample], height: float, share_of_noon: float, least: float
) -> float | None:
    """Return the light at a sun height, on most days and in both halves of the day."""
    days: dict[int, list[float]] = {}
    for sample in samples:
        sun, lux = sample.sun, sample.daylight.lux
        target = min(height, sun.noon_elevation * share_of_noon) if height > 0 else height
        if lux is not None and abs(sun.elevation - target) <= SUN_WINDOW:
            days.setdefault(sun.half_day, []).append(lux)
    halves = []
    for half in (0, 1):
        seen = [median(values) for half_day, values in days.items() if half_day % 2 == half]
        if len(seen) < MIN_DAYS:
            return None
        # A reading of nothing may be anything up to the first step of the sensor.
        halves.append(max(median(seen), least / 2))
    return math.sqrt(halves[0] * halves[1])


def _value(track: Track[float | None], time: float) -> float | None:
    found = track.at(time)
    return found[1] if found else None


def _reading(track: Track[float | None], time: float) -> SensorReading:
    found = track.at(time)
    return SensorReading(found[1], found[0]) if found else SensorReading(None)
