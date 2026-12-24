"""Read what the user configured into the rules the engine needs."""

from __future__ import annotations

from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from typing import Any

from .const import (
    CONF_ADVANCED,
    CONF_COLORS,
    CONF_COMBINE,
    CONF_CONFIRM_MINUTES,
    CONF_DAWN,
    CONF_DUSK,
    CONF_INHERIT_HOME,
    CONF_LAMPS,
    CONF_LEVELS,
    CONF_LIGHT_SENSORS,
    CONF_SUN_HIGH,
    CONF_SUN_LOW,
    CONF_SUN_NIGHT_MAX,
)
from .engine.light import Combine
from .engine.moment import CONFIRM_SECONDS, Moment, RoomRules, RuleError, SunLimits, Thresholds

_SHARED = (CONF_SUN_HIGH, CONF_SUN_NIGHT_MAX, CONF_SUN_LOW, CONF_CONFIRM_MINUTES)
_LIMITS = SunLimits()

DEFAULT_COLORS = {
    Moment.DAWN: [244, 162, 89],
    Moment.DAY: [253, 219, 74],
    Moment.DUSK: [217, 96, 63],
    Moment.NIGHT: [61, 79, 159],
}


@dataclass(frozen=True, slots=True)
class Settings:
    """Settings of a room, or of the home."""

    rules: RoomRules
    sensors: tuple[str, ...]
    lamps: tuple[str, ...]
    combine: Combine
    confirm_seconds: float
    inherit_home: bool = True
    """Whether a room without an overlay shows the one of the home."""

    @property
    def useful_lux(self) -> float:
        """Lowest light level that makes a difference in this room."""
        levels = self.rules.thresholds
        if levels is None:
            return 0
        return min(lux for lux in (levels.day, levels.night, levels.dawn, levels.dusk) if lux)

    @property
    def moments(self) -> list[Moment]:
        """Moments in use, in the order they happen."""
        enabled = {Moment.DAWN: self.rules.dawn, Moment.DUSK: self.rules.dusk}
        return [moment for moment in Moment if enabled.get(moment, True)]


def read_color(rgb: Sequence[int] | None) -> str | None:
    """Return a color as cards take it, #rrggbb."""
    return "#{:02x}{:02x}{:02x}".format(*rgb) if rgb else None


def colors_in_use(home: Mapping[str, Any]) -> dict[Moment, list[int]]:
    """Return the color of each moment. All of the rooms share them."""
    return {
        **DEFAULT_COLORS,
        **{Moment(key): rgb for key, rgb in home.get(CONF_COLORS, {}).items()},
    }


def levels_in_use(data: Mapping[str, Any]) -> dict[Moment, float | None]:
    """Return the level of each enabled moment, None where it is not set."""
    levels = data.get(CONF_LEVELS, {})
    enabled = {Moment.DAWN: data.get(CONF_DAWN, True), Moment.DUSK: data.get(CONF_DUSK, True)}
    return {moment: levels.get(moment) for moment in Moment if enabled.get(moment, True)}


def read_settings(
    data: Mapping[str, Any], home: Mapping[str, Any] | None = None, *, strict: bool = False
) -> Settings:
    """Build the settings, or raise RuleError if they contradict each other.

    A room takes from the home the advanced values it leaves empty. Levels only
    count once all of them are set. Strict also rejects a set that is half done.
    """
    own = data.get(CONF_ADVANCED, {})
    shared = {**(home or {}).get(CONF_ADVANCED, {}), **own}
    shared = {key: shared[key] for key in _SHARED if shared.get(key) is not None}

    levels = levels_in_use(data)
    known = {moment: lux for moment, lux in levels.items() if lux is not None}
    thresholds = None
    if known and (strict or len(known) == len(levels)):
        if Moment.DAY not in known or Moment.NIGHT not in known:
            raise RuleError("levels_incomplete")
        thresholds = Thresholds(**{moment.value: lux for moment, lux in known.items()})

    return Settings(
        rules=RoomRules(
            thresholds=thresholds,
            dawn=data.get(CONF_DAWN, True),
            dusk=data.get(CONF_DUSK, True),
            limits=SunLimits(
                high=shared.get(CONF_SUN_HIGH, _LIMITS.high),
                night_max=shared.get(CONF_SUN_NIGHT_MAX, _LIMITS.night_max),
                low=shared.get(CONF_SUN_LOW, _LIMITS.low),
            ),
        ),
        sensors=tuple(data.get(CONF_LIGHT_SENSORS, ())),
        lamps=tuple(data.get(CONF_LAMPS, ())),
        combine=Combine(own.get(CONF_COMBINE, Combine.MEDIAN)),
        confirm_seconds=shared.get(CONF_CONFIRM_MINUTES, CONFIRM_SECONDS / 60) * 60,
        inherit_home=own.get(CONF_INHERIT_HOME, True),
    )
