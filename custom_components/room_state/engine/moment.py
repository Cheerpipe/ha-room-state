"""Decide the time of day of a room, and keep it steady."""

from __future__ import annotations

from dataclasses import dataclass, replace
from enum import StrEnum

from .light import Daylight, LightSource
from .sun import SunPosition

CONFIRM_SECONDS = 180
HIGH_SHARE_OF_NOON = 0.75
NIGHT_MAX_SHARE_OF_NOON = 0.5


class RuleError(ValueError):
    """The settings contradict each other. The key names the problem."""

    def __init__(self, key: str) -> None:
        super().__init__(key)
        self.key = key


class Moment(StrEnum):
    """Time of day of a room."""

    DAWN = "dawn"
    DAY = "day"
    DUSK = "dusk"
    NIGHT = "night"


class Reason(StrEnum):
    """Rule that settled the time of day."""

    SUN_HIGH = "sun_high"
    SUN_LOW = "sun_low"
    SUN_TOO_HIGH_FOR_NIGHT = "sun_too_high_for_night"
    ROOM_LIGHT = "room_light"
    ESTIMATED_LIGHT = "estimated_light"
    EXTERIOR_LIGHT = "exterior_light"
    SUN_ONLY = "sun_only"


_MORNING = (Moment.NIGHT, Moment.DAWN, Moment.DAY)
_AFTERNOON = (Moment.DAY, Moment.DUSK, Moment.NIGHT)
_PLACES = {Moment.DUSK: -2, Moment.NIGHT: -1, Moment.DAWN: 0, Moment.DAY: 1}


def position(moment: Moment, half_day: int) -> int:
    """Return where a moment is in a count of all moments, four per day."""
    place = _PLACES[moment]
    if half_day % 2 and place < 0:
        place += 4
    return half_day // 2 * 4 + place


def next_position(target: Moment, now: int) -> int:
    """Return the position where a moment starts the next time."""
    return now + ((_PLACES[target] - now) % 4 or 4)


_LIGHT_REASONS = {
    LightSource.ROOM: Reason.ROOM_LIGHT,
    LightSource.ESTIMATED: Reason.ESTIMATED_LIGHT,
    LightSource.EXTERIOR: Reason.EXTERIOR_LIGHT,
}


@dataclass(frozen=True, slots=True)
class SunLimits:
    """Sun elevations, in degrees, that overrule the light sensors.

    Between them the light decides, so rooms that face different ways can be at
    different times of day. They are a safety net, not the usual way to decide.
    """

    high: float = 20
    """From here up it is always day."""

    night_max: float = 15
    """Above this it cannot be night, however dark the room is."""

    low: float = -7
    """From here down it is always night."""

    def __post_init__(self) -> None:
        if not self.low < self.night_max < self.high:
            raise RuleError("sun_limits_order")

    def on_day_of(self, sun: SunPosition) -> tuple[float, float]:
        """Return high and night_max, lowered on days when the sun stays low.

        Without this, a dark room could spend a whole northern winter day at night.
        """
        return (
            min(self.high, sun.noon_elevation * HIGH_SHARE_OF_NOON),
            min(self.night_max, sun.noon_elevation * NIGHT_MAX_SHARE_OF_NOON),
        )


@dataclass(frozen=True, slots=True)
class SunOnly:
    """Sun elevations that split the day when there is no light to go by."""

    day: float = 0
    night: float = -4

    def __post_init__(self) -> None:
        if not self.night < self.day:
            raise RuleError("sun_only_order")


@dataclass(frozen=True, slots=True)
class Thresholds:
    """Light levels, in lux, that separate the times of day."""

    day: float
    """In the morning it is day from here up."""

    night: float
    """In the afternoon it is night below this."""

    dawn: float | None = None
    """In the morning dawn starts here. Used only when dawn is enabled."""

    dusk: float | None = None
    """In the afternoon dusk starts below this. Used only when dusk is enabled."""

    def __post_init__(self) -> None:
        if min(v for v in (self.day, self.night, self.dawn, self.dusk) if v is not None) < 0:
            raise RuleError("level_negative")
        if self.dawn is not None and self.dawn >= self.day:
            raise RuleError("dawn_not_below_day")
        if self.dusk is not None and self.dusk <= self.night:
            raise RuleError("dusk_not_above_night")


@dataclass(frozen=True, slots=True)
class RoomRules:
    """Everything that is configured for the time of day of a room."""

    thresholds: Thresholds | None = None
    """None until someone sets them. The room then goes by the sun alone."""

    dawn: bool = True
    dusk: bool = True
    limits: SunLimits = SunLimits()
    sun_only: SunOnly = SunOnly()

    def __post_init__(self) -> None:
        if self.thresholds is None:
            return
        if self.dawn and self.thresholds.dawn is None:
            raise RuleError("levels_incomplete")
        if self.dusk and self.thresholds.dusk is None:
            raise RuleError("levels_incomplete")


@dataclass(frozen=True, slots=True)
class Decision:
    """What the rules say at one instant, before any smoothing."""

    moment: Moment
    reason: Reason
    solid: bool = True
    """False while a missing sensor forces a guess that may be taken back."""


def decide(sun: SunPosition, daylight: Daylight, rules: RoomRules) -> Decision:
    """Apply the rules to the present situation, without looking at the past."""
    high, night_max = rules.limits.on_day_of(sun)
    if sun.elevation >= high:
        return Decision(Moment.DAY, Reason.SUN_HIGH)
    if sun.elevation <= rules.limits.low:
        return Decision(Moment.NIGHT, Reason.SUN_LOW)

    between = _between(sun, rules)
    if rules.thresholds is None:
        return Decision(_by_sun(sun, rules, between), Reason.SUN_ONLY)
    if daylight.lux is None:
        return Decision(_by_sun(sun, rules, between), Reason.SUN_ONLY, solid=not daylight.degraded)

    moment = _by_light(sun, daylight.lux, rules, between)
    solid = not daylight.degraded
    if moment is Moment.NIGHT and sun.elevation > night_max:
        return Decision(between or Moment.DAY, Reason.SUN_TOO_HIGH_FOR_NIGHT, solid)
    return Decision(moment, _LIGHT_REASONS[daylight.source], solid)


def _between(sun: SunPosition, rules: RoomRules) -> Moment | None:
    """Return the moment between night and day, if the room uses it."""
    if sun.rising:
        return Moment.DAWN if rules.dawn else None
    return Moment.DUSK if rules.dusk else None


def _by_sun(sun: SunPosition, rules: RoomRules, between: Moment | None) -> Moment:
    if sun.elevation >= rules.sun_only.day:
        return Moment.DAY
    if sun.elevation <= rules.sun_only.night:
        return Moment.NIGHT
    return between or (Moment.NIGHT if sun.rising else Moment.DAY)


def _by_light(sun: SunPosition, lux: float, rules: RoomRules, between: Moment | None) -> Moment:
    levels = rules.thresholds
    assert levels is not None
    if sun.rising:
        if lux >= levels.day:
            return Moment.DAY
        if between and levels.dawn is not None and lux >= levels.dawn:
            return between
        return Moment.NIGHT
    if lux < levels.night:
        return Moment.NIGHT
    if between and levels.dusk is not None and lux < levels.dusk:
        return between
    return Moment.DAY


@dataclass(frozen=True, slots=True)
class TrackerState:
    """What has to survive a restart."""

    moment: Moment
    half_day: int
    progress: int | None = None
    """How far this half of the day has got, as a position in its sequence."""

    corrected_from: Moment | None = None
    """Wrong moment that a person overruled, ignored until the rules leave it."""


@dataclass(frozen=True, slots=True)
class _Pending:
    moment: Moment
    since: float
    solid: bool


class MomentTracker:
    """Turn decisions into a time of day that moves forward and does not flicker."""

    def __init__(
        self, confirm_seconds: float = CONFIRM_SECONDS, state: TrackerState | None = None
    ) -> None:
        self._confirm_seconds = confirm_seconds
        self._state = state
        self._pending: _Pending | None = None

    @property
    def state(self) -> TrackerState | None:
        """What to store so that a restart carries on from here."""
        return self._state

    @property
    def moment(self) -> Moment | None:
        """Current time of day, or None before the first update."""
        return self._state.moment if self._state else None

    def correct(self, moment: Moment, decision: Decision) -> None:
        """Overrule a wrong moment until the rules move on from it."""
        if self._state is None:
            raise RuntimeError("There is nothing to correct before the first update")
        wrong = decision.moment if decision.moment is not moment else None
        self._state = replace(self._state, moment=moment, progress=None, corrected_from=wrong)
        self._pending = None

    def update(self, now: float, half_day: int, decision: Decision) -> Moment:
        """Take in the latest decision and return the time of day."""
        sequence = _MORNING if half_day % 2 == 0 else _AFTERNOON
        state = self._state
        if state is None:
            return self._adopt(half_day, decision.moment, decision.solid, sequence, None)
        if state.half_day != half_day:
            if half_day - state.half_day != 1 and state.corrected_from is None:
                # Too long without updates for the old moment to mean anything.
                return self._adopt(half_day, decision.moment, decision.solid, sequence, None)
            state = self._state = replace(state, half_day=half_day, progress=None)
            self._pending = None

        if decision.moment is state.corrected_from:
            self._pending = None
            return state.moment

        step = sequence.index(decision.moment)
        if state.corrected_from is None:
            if decision.moment is state.moment:
                self._pending = None
                if decision.solid:
                    self._state = replace(state, progress=max(step, state.progress or 0))
                return state.moment
            if state.progress is not None and step < state.progress:
                self._pending = None
                return state.moment

        pending = self._pending = self._next_pending(now, decision, sequence)
        if now - pending.since < self._confirm_seconds:
            return state.moment
        return self._adopt(half_day, pending.moment, pending.solid, sequence, state.progress)

    def _next_pending(
        self, now: float, decision: Decision, sequence: tuple[Moment, ...]
    ) -> _Pending:
        """Keep timing the closest step, so hovering between two still moves on."""
        new = _Pending(decision.moment, now, decision.solid)
        old = self._pending
        if old is None:
            return new
        assert self._state is not None
        # A moment from the other half of the day sits before the first step.
        current = self._state.moment
        here = sequence.index(current) if current in sequence else -1
        old_move = sequence.index(old.moment) - here
        new_move = sequence.index(new.moment) - here
        if (old_move > 0) != (new_move > 0):
            return new
        if abs(new_move) > abs(old_move):
            return old
        return replace(new, since=old.since)

    def _adopt(
        self,
        half_day: int,
        moment: Moment,
        solid: bool,
        sequence: tuple[Moment, ...],
        progress: int | None,
    ) -> Moment:
        if solid:
            progress = sequence.index(moment)
        self._state = TrackerState(moment, half_day, progress)
        self._pending = None
        return moment
