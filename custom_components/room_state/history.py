"""Suggest light levels from the history of the sensors of a room."""

from __future__ import annotations

from collections.abc import Iterable, Sequence
from dataclasses import dataclass
from datetime import datetime, timedelta
from statistics import median

from homeassistant.core import HomeAssistant, State
from homeassistant.util import dt as dt_util

from .const import CONF_LEVELS
from .engine.light import Lamps
from .engine.moment import Moment
from .engine.suggest import Need, Recording, Track, replay, suggest_levels, usual_starts
from .home import is_lit, lamp_changed, read_lux
from .settings import Settings, read_settings

HISTORY = timedelta(days=14)
"""Home Assistant keeps 10 days unless told otherwise."""

MINUTES_PER_DAY = 1440


@dataclass(frozen=True, slots=True)
class Start:
    """When a moment would usually have started, as local times."""

    usual: str
    earliest: str
    latest: str


@dataclass(frozen=True, slots=True)
class Suggestion:
    """Levels for the moments in use, and what they would have led to."""

    levels: dict[str, float]
    starts: dict[Moment, Start]


async def async_suggest(
    hass: HomeAssistant, data: dict, home: dict | None, need: Need
) -> Suggestion:
    """Suggest levels for a room, or for the home if home is None.

    Raise SuggestError if the history is not enough.
    """
    settings = read_settings({**data, CONF_LEVELS: {}}, home)
    outdoors = settings if home is None else read_settings({**home, CONF_LEVELS: {}})
    sensors = () if home is None else settings.sensors
    end = dt_util.utcnow()
    states = await _async_history(
        hass, end - HISTORY, {*outdoors.sensors, *sensors, *settings.lamps}
    )
    recording = Recording(
        start=(end - HISTORY).timestamp(),
        end=end.timestamp(),
        exterior=[_lux_track(states.get(sensor, ())) for sensor in outdoors.sensors],
        exterior_combine=outdoors.combine,
        sensors={sensor: _lux_track(states.get(sensor, ())) for sensor in sensors},
        combine=settings.combine,
        lamps=_lamp_track([states.get(lamp, []) for lamp in settings.lamps]),
    )
    return await hass.async_add_executor_job(
        _suggest,
        recording,
        hass.config.latitude,
        hass.config.longitude,
        data,
        home,
        settings,
        need,
    )


def _suggest(
    recording: Recording,
    latitude: float,
    longitude: float,
    data: dict,
    home: dict | None,
    settings: Settings,
    need: Need,
) -> Suggestion:
    samples = replay(recording, latitude, longitude, settings.rules.limits)
    low, high = suggest_levels(samples, need, outdoors=home is None)
    by_moment = {Moment.DAWN: low, Moment.DAY: high, Moment.DUSK: high, Moment.NIGHT: low}
    levels = {moment.value: by_moment[moment] for moment in settings.moments}
    rules = read_settings({**data, CONF_LEVELS: levels}, home).rules
    starts = usual_starts(samples, rules, settings.confirm_seconds)
    return Suggestion(
        levels,
        {moment: _summarize(starts[moment]) for moment in settings.moments if moment in starts},
    )


def _summarize(times: Sequence[float]) -> Start:
    """Return the usual local time and the range, which may go past midnight."""
    minutes = [
        local.hour * 60 + local.minute
        for local in (dt_util.as_local(dt_util.utc_from_timestamp(time)) for time in times)
    ]
    half = MINUTES_PER_DAY // 2
    offsets = [(minute - minutes[0] + half) % MINUTES_PER_DAY - half for minute in minutes]

    def clock(offset: float) -> str:
        minute = round(minutes[0] + offset) % MINUTES_PER_DAY
        return f"{minute // 60:02}:{minute % 60:02}"

    return Start(clock(median(offsets)), clock(min(offsets)), clock(max(offsets)))


async def _async_history(
    hass: HomeAssistant, start: datetime, entity_ids: set[str]
) -> dict[str, list[State]]:
    """Return the recorded states. Nothing if there is no recorder."""
    if not entity_ids or "recorder" not in hass.config.components:
        return {}
    from homeassistant.components.recorder import get_instance, history  # noqa: PLC0415

    return await get_instance(hass).async_add_executor_job(
        lambda: history.get_significant_states(
            hass, start, None, sorted(entity_ids), significant_changes_only=False
        )
    )


def _lux_track(states: Iterable[State]) -> Track[float | None]:
    return Track([(state.last_updated_timestamp, read_lux(state)) for state in states])


def _lamp_track(lamps: Iterable[Sequence[State]]) -> Track[Lamps]:
    """Merge the lamps into whether any is on and when one last changed."""
    changes = sorted(
        (
            (state.last_updated_timestamp, state.entity_id, old, state)
            for states in lamps
            for old, state in zip([None, *states], states, strict=False)
        ),
        key=lambda change: change[0],
    )
    now: dict[str, State] = {}
    track: list[tuple[float, Lamps]] = []
    for time, entity_id, old, state in changes:
        now[entity_id] = state
        lit = any(is_lit(lamp) for lamp in now.values())
        if old is None:
            # How it was at the start, not something that happened then.
            before = track[-1][1].changed_at if track else Lamps().changed_at
            track.append((time, Lamps(lit, before)))
        elif lamp_changed(old, state):
            track.append((time, Lamps(lit, time)))
    return Track(track)
