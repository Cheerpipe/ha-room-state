"""Work out how much daylight a room gets, leaving out its lamps and other noise."""

from __future__ import annotations

from collections import deque
from collections.abc import Iterable, Mapping, Sequence
from dataclasses import dataclass, field, replace
from enum import StrEnum
import math
from statistics import median

from .sun import SunPosition

LAMP_SETTLE_SECONDS = 60
LAMP_TIMEOUT_SECONDS = 300
NOISE_FACTOR = 3
"""A reading this many times over what the exterior allows is not daylight."""

STALE_SECONDS = 900
STALE_SHARE = 0.5
"""A reading this old is no longer true once the exterior has lost half of its light."""

RELATION_FOLLOW_SECONDS = 300
SAMPLE_SECONDS = 300
MIN_SAMPLES = 6
USUAL_WEIGHT = 0.3
"""How much one more day counts towards the usual relation."""

MIN_DAYS = 3
"""Days to learn from before a reading can be called noise."""


class Combine(StrEnum):
    """How several sensors become one value."""

    MEDIAN = "median"
    MAX = "max"
    MIN = "min"


class LightSource(StrEnum):
    """Where a daylight value came from."""

    ROOM = "room"
    ESTIMATED = "estimated"
    EXTERIOR = "exterior"
    NONE = "none"


@dataclass(frozen=True, slots=True)
class Daylight:
    """Daylight in a room, without its lamps."""

    lux: float | None
    source: LightSource
    degraded: bool = False
    """Whether a sensor that should have answered did not."""


@dataclass(frozen=True, slots=True)
class SensorReading:
    """What one room sensor says right now."""

    lux: float | None
    """Reading, or None while the sensor is unavailable."""

    reported_at: float = 0
    """When the sensor last reported, even if the value was the same."""


@dataclass(frozen=True, slots=True)
class Lamps:
    """The lamps of a room right now."""

    lit: bool = False
    changed_at: float = -math.inf
    """When one was last turned on, turned off or given another brightness."""


@dataclass(slots=True)
class FilterState:
    """What a filter remembers, and what has to survive a restart."""

    at: float = 0
    half_day: int = 0
    natural: float | None = None
    """Latest daylight that was told apart from the lamps."""

    lamp_lux: float | None = 0
    """What the lamps add, or None while that is unknown."""

    relation: float | None = None
    """Share of the exterior light that got in the last time it was clear."""

    usual: dict[int, float] = field(default_factory=dict)
    """The usual relation, for the morning (0) and for the afternoon (1)."""

    days: dict[int, int] = field(default_factory=dict)
    """How many days went into each usual relation."""

    samples: list[float] = field(default_factory=list)
    """Relations seen in this half of the day."""

    sampled_at: float = 0


@dataclass(frozen=True, slots=True)
class _Past:
    at: float
    natural: float | None
    relation: float | None
    latest: float | None


class SensorFilter:
    """Tell the daylight on one sensor apart from everything else.

    With an exterior sensor, daylight is what moves along with it: the relation
    between both is known while the lamps are off, and holds while they are on.
    Without one, the jump of the reading when a lamp changes is what the lamp adds.
    Every figure is measured by the filter itself, none is typical of any home.
    """

    def __init__(self, state: FilterState | None = None) -> None:
        self.state = state or FilterState()
        self._lamps_seen: float | None = None
        self._waiting_since: float | None = None
        self._latest: float | None = None
        self._past: deque[_Past] = deque()
        self._reported: tuple[float, float] | None = None
        """When the sensor last reported, and the exterior light at that time."""

    def update(
        self,
        now: float,
        half_day: int,
        reading: SensorReading,
        lamps: Lamps,
        exterior: float | None,
        *,
        dark_out: bool,
        twilight: bool,
        useful_lux: float,
    ) -> tuple[float | None, bool]:
        """Return the daylight, None if it cannot be told, and if it was measured."""
        current = self._bring_up_to_date(now, reading, lamps, exterior)
        lux, measured = self._filter(
            now,
            half_day,
            current,
            lamps,
            exterior,
            dark_out=dark_out,
            twilight=twilight,
            useful_lux=useful_lux,
        )
        result = lux, measured and current is reading
        self._latest = lux
        while len(self._past) > 1 and self._past[1].at <= now - LAMP_SETTLE_SECONDS:
            self._past.popleft()
        self._past.append(_Past(now, self.state.natural, self.state.relation, self._latest))
        return result

    def _bring_up_to_date(
        self, now: float, reading: SensorReading, lamps: Lamps, exterior: float | None
    ) -> SensorReading:
        """Lower an old reading by as much as the exterior fell since then.

        Some sensors go quiet for up to an hour, right when it gets dark. A rising
        exterior changes nothing, because a room with its blinds down stays dark.
        """
        if exterior is None or reading.lux is None:
            return reading
        if self._reported is None or self._reported[0] != reading.reported_at:
            self._reported = (reading.reported_at, exterior)
        if lamps.lit or self.state.lamp_lux or now - reading.reported_at < STALE_SECONDS:
            return reading
        before = self._reported[1]
        if exterior > before * STALE_SHARE or not before:
            return reading
        return replace(reading, lux=reading.lux * exterior / before)

    def _filter(
        self,
        now: float,
        half_day: int,
        reading: SensorReading,
        lamps: Lamps,
        exterior: float | None,
        *,
        dark_out: bool,
        twilight: bool,
        useful_lux: float,
    ) -> tuple[float | None, bool]:
        """Tell the daylight apart.

        Dark out means the sun is too low for any daylight. Twilight is the time around
        dawn and dusk, when the relation matters. Useful lux is the lowest level the
        room cares about: under it, readings are too coarse to learn from.
        """
        state = self.state
        if half_day != state.half_day:
            self._start_half_day(half_day)
        elapsed, state.at = now - state.at, now

        relation = state.relation or state.usual.get(half_day % 2)
        expected = exterior * relation if exterior is not None and relation else None
        if reading.lux is None:
            return expected, False

        waiting = self._follow_lamps(now, elapsed, reading, lamps, dark_out)
        if waiting and self._latest is not None:
            return min(reading.lux, self._latest), False
        if waiting or (lamps.lit and state.lamp_lux != 0):
            if expected is not None:
                return min(reading.lux, expected), False
            return (state.natural if state.lamp_lux is not None else None), False

        if exterior is None or reading.lux <= 0 or reading.lux < useful_lux:
            return reading.lux, True
        if exterior > 0 and twilight:
            self._sample(now, reading.lux / exterior)
        usual = state.usual.get(half_day % 2)
        trusted = state.days.get(half_day % 2, 0) >= MIN_DAYS
        if usual and trusted and twilight and reading.lux > NOISE_FACTOR * exterior * usual:
            return exterior * usual, False
        if exterior > 0:
            self._follow_relation(elapsed, reading.lux / exterior)
        return reading.lux, True

    def _follow_lamps(
        self, now: float, elapsed: float, reading: SensorReading, lamps: Lamps, dark_out: bool
    ) -> bool:
        """Keep the lamps' share up to date. Return True while it is being measured."""
        state = self.state
        lux = reading.lux
        assert lux is not None
        if self._lamps_seen is None:
            # Just started. What was stored only counts if it is recent.
            self._lamps_seen = lamps.changed_at
            if state.natural is None or elapsed > LAMP_TIMEOUT_SECONDS:
                state.lamp_lux = None if lamps.lit else 0
        elif lamps.changed_at != self._lamps_seen:
            self._lamps_seen = self._waiting_since = lamps.changed_at
            self._go_back_a_minute()

        if self._waiting_since is not None:
            waited = now - self._waiting_since
            reported = reading.reported_at >= self._waiting_since
            if reported and state.natural is not None:
                state.lamp_lux = max(0.0, lux - state.natural) if lamps.lit else 0
            if waited < (LAMP_SETTLE_SECONDS if reported else LAMP_TIMEOUT_SECONDS):
                return True
            self._waiting_since = None

        if not lamps.lit:
            state.lamp_lux = 0
        elif dark_out:
            state.lamp_lux = lux
        if state.lamp_lux is not None:
            state.natural = max(0.0, lux - state.lamp_lux)
        return False

    def _go_back_a_minute(self) -> None:
        """Forget the last minute, because lamps may tell late that they changed.

        The sensor may have reported the lamp already, and it was taken for daylight.
        """
        if self._past:
            past = self._past[0]
            self.state.natural, self.state.relation = past.natural, past.relation
            self._latest = past.latest
            self._past.clear()
            self._past.append(past)

    def _follow_relation(self, elapsed: float, relation: float) -> None:
        state = self.state
        if state.relation is None:
            state.relation = relation
            return
        weight = 1 - math.exp(-max(0.0, elapsed) / RELATION_FOLLOW_SECONDS)
        state.relation = _blend(state.relation, relation, weight)

    def _sample(self, now: float, relation: float) -> None:
        state = self.state
        if now - state.sampled_at >= SAMPLE_SECONDS:
            state.samples.append(relation)
            state.sampled_at = now

    def _start_half_day(self, half_day: int) -> None:
        """Add what was seen to the usual relation.

        The median leaves out noise that lasts less than half of the time, and a
        sensor that was moved still gets a new usual relation within a few days.
        """
        state = self.state
        if len(state.samples) >= MIN_SAMPLES:
            half, seen = state.half_day % 2, median(state.samples)
            usual, days = state.usual.get(half), state.days.get(half, 0) + 1
            weight = max(USUAL_WEIGHT, 1 / days)
            state.usual[half] = _blend(usual, seen, weight) if usual else seen
            state.days[half] = days
        state.half_day = half_day
        state.samples = []
        state.relation = None


def _blend(old: float, new: float, weight: float) -> float:
    """Average two relations by their proportions, not by their difference."""
    return math.exp((1 - weight) * math.log(old) + weight * math.log(new))


def combine(values: Iterable[float | None], how: Combine) -> float | None:
    """Merge the available values into one."""
    known = [value for value in values if value is not None]
    if not known:
        return None
    if how is Combine.MAX:
        return max(known)
    if how is Combine.MIN:
        return min(known)
    return median(known)


def exterior_daylight(readings: Sequence[float | None], how: Combine) -> Daylight:
    """Return the daylight outside. No sensors at all is not a failure."""
    if not readings:
        return Daylight(None, LightSource.NONE)
    lux = combine(readings, how)
    if lux is None:
        return Daylight(None, LightSource.NONE, degraded=True)
    return Daylight(lux, LightSource.EXTERIOR)


def room_daylight(
    results: Sequence[tuple[float | None, bool]], how: Combine, *, answering: bool
) -> Daylight:
    """Merge what the filters of a room return.

    Answering tells whether any of the sensors has a reading.
    """
    lux = combine((value for value, _ in results), how)
    if lux is None:
        return Daylight(None, LightSource.NONE, degraded=True)
    measured = all(clean for value, clean in results if value is not None)
    return Daylight(
        lux, LightSource.ROOM if measured else LightSource.ESTIMATED, degraded=not answering
    )


def filter_room(
    filters: Mapping[str, SensorFilter],
    readings: Mapping[str, SensorReading],
    lamps: Lamps,
    exterior: float | None,
    how: Combine,
    *,
    now: float,
    sun: SunPosition,
    dark_below: float,
    twilight_below: float,
    useful_lux: float,
) -> Daylight:
    """Run every sensor of a room through its filter and merge the results."""
    results = [
        sensor_filter.update(
            now,
            sun.half_day,
            readings[sensor],
            lamps,
            exterior,
            dark_out=sun.elevation <= dark_below,
            twilight=sun.elevation < twilight_below,
            useful_lux=useful_lux,
        )
        for sensor, sensor_filter in filters.items()
    ]
    return room_daylight(
        results, how, answering=any(reading.lux is not None for reading in readings.values())
    )
