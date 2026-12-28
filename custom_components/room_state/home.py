"""Keep the time of day of the home and its rooms up to date."""

from __future__ import annotations

from collections.abc import Callable, Iterable, Mapping
from dataclasses import asdict
from datetime import datetime, timedelta
import math
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import STATE_ON
from homeassistant.core import (
    CALLBACK_TYPE,
    Context,
    Event,
    EventStateChangedData,
    HomeAssistant,
    State,
    callback,
)
from homeassistant.helpers.event import (
    async_track_point_in_utc_time,
    async_track_state_change_event,
    async_track_time_interval,
)
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import (
    CONF_COLOR,
    CONF_COLORS,
    CONF_ICON,
    CONF_LEVELS,
    CONF_MINUTES,
    CONF_UNTIL_MOMENT,
    DOMAIN,
    SUBENTRY_OVERLAY,
    SUBENTRY_ROOM,
)
from .engine.light import (
    Daylight,
    FilterState,
    Lamps,
    LightSource,
    SensorFilter,
    SensorReading,
    exterior_daylight,
    filter_room,
)
from .engine.moment import (
    Decision,
    Moment,
    MomentTracker,
    TrackerState,
    decide,
    next_position,
    position,
)
from .engine.overlay import (
    AUTO,
    HOME,
    NEXT,
    ActiveOverlay,
    Overlay,
    Source,
    inherited,
    pinned_moments,
)
from .engine.sun import SunPosition, sun_position
from .issues import SensorWatch
from .settings import Settings, colors_in_use, read_color, read_settings

UPDATE_INTERVAL = timedelta(minutes=1)
SAVE_DELAY = 10
SAVE_INTERVAL = 600
STORAGE_VERSION = 1
SILENT_SENSORS = "silent_sensors"
"""Key of the store, next to the ids of the units."""

LAMP_ATTRIBUTES = ("brightness", "color_temp_kelvin", "hs_color", "effect")

type RoomStateConfigEntry = ConfigEntry[Home]
type UnitListener = Callable[[Context | None], None]
"""Gets the context of the action that caused the change, None if it came by itself."""


class Unit:
    """The home or one of its rooms: something with a state."""

    def __init__(
        self,
        unit_id: str,
        name: str,
        settings: Settings,
        overlays: Iterable[Overlay],
        colors: Mapping[Moment, str],
        stored: dict[str, Any] | None,
        home: Unit | None = None,
    ) -> None:
        """Start from the stored state, unless the settings no longer allow it."""
        stored = stored or {}
        state = _load_state(stored.get("tracker"))
        if state and state.moment not in settings.moments:
            state = None
        self.id = unit_id
        self.name = name
        self.home = home
        self.subentry_id = unit_id if home else None
        self.settings = settings
        self.tracker = MomentTracker(settings.confirm_seconds, state)
        self.lamps = Lamps()
        self.filters = {
            sensor: SensorFilter(_load_filter(stored.get("filters", {}).get(sensor)))
            for sensor in settings.sensors
        }
        self.overlays = {
            overlay.id: overlay
            for overlay in (*overlays, *pinned_moments(settings.moments, colors))
        }
        self.modes = (HOME, AUTO) if home else (AUTO,)
        active = _load_active(stored.get("overlay"))
        self.follows: str | None = stored.get("follows")
        """Home or Auto, if a person chose other than the settings."""
        if active and active.id in self.modes and not active.has_end:
            # Until version 0.0.8 it was kept like an overlay.
            self.follows, active = active.id, None
        if self.follows not in self.modes or self.follows == self.usually_follows:
            self.follows = None
        known = active and active.id != self.rest and active.id in {*self.modes, *self.overlays}
        self.active = active if known else None
        self.daylight = Daylight(None, LightSource.NONE)
        self.silent_sensors: list[str] = []
        self.decision: Decision | None = None
        self._listeners: list[UnitListener] = []

    @property
    def moment(self) -> Moment | None:
        """Current time of day."""
        return self.tracker.moment

    @property
    def corrected(self) -> bool:
        """Whether a person overruled the time of day."""
        return bool(self.tracker.state and self.tracker.state.corrected_from)

    @property
    def overlay(self) -> Overlay | None:
        """The overlay of this unit itself."""
        return self.overlays.get(self.mode)

    @property
    def usually_follows(self) -> str:
        """Home or Auto, as set in the settings."""
        return HOME if self.home and self.settings.inherit_home else AUTO

    @property
    def rest(self) -> str:
        """What is under the overlay, and stays when it ends."""
        return self.follows or self.usually_follows

    @property
    def mode(self) -> str:
        """What was chosen: an overlay, Auto or the home."""
        return self.active.id if self.active else self.rest

    @property
    def position(self) -> int | None:
        """Where the time of day is in the count of all moments."""
        state = self.tracker.state
        return position(state.moment, state.half_day) if state else None

    @property
    def source(self) -> Source:
        """Where the state comes from."""
        if self.overlay:
            return Source.ROOM if self.home else Source.HOME
        if self.home and self.mode == HOME and self.home.active:
            return Source.HOME
        return Source.MOMENT

    @property
    def overlay_in_force(self) -> Overlay | None:
        """The overlay that the state shows, which may be the one of the home."""
        if self.overlay:
            return self.overlay
        if self.source is Source.HOME and self.home and self.home.overlay:
            return inherited(self.home.overlay, self.overlays)
        return None

    @property
    def ending(self) -> ActiveOverlay | None:
        """What says when the state changes by itself."""
        if self.active:
            return self.active
        return self.home.active if self.home and self.source is Source.HOME else None

    def put(self, mode: str, active: ActiveOverlay) -> None:
        """Put an overlay on top, or change what is under it.

        Home and Auto stay for good, unless they have an end.
        """
        if mode not in self.modes:
            self.active = active
            return
        if active.has_end:
            if mode == self.rest:
                # From now on, only for a while.
                self.follows = None
            self.active = active if mode != self.rest else None
            return
        self.follows = mode if mode != self.usually_follows else None
        self.active = None

    def change_settings(self, settings: Settings) -> None:
        """Take new settings and work out the time of day afresh."""
        self.settings = settings
        self.tracker = MomentTracker(settings.confirm_seconds)

    def update(
        self, now: float, sun: SunPosition, daylight: Daylight, context: Context | None = None
    ) -> None:
        """Work out the time of day, end the overlay if it is time, and tell the entities."""
        moment, before = self.moment, self.position
        self.daylight = daylight
        self.decision = decide(sun, daylight, self.settings.rules)
        self.tracker.update(now, sun.half_day, self.decision)
        position = self.position
        if self.corrected and self.moment is moment:
            # Kept by hand over noon or midnight, it is still the same one.
            position = None
        changed = None not in (before, position) and position != before
        self.end_overlay(now, changed, position)
        self.notify(context)

    def end_overlay(self, now: float, moment_changed: bool, position: int | None) -> None:
        """Take the overlay off if it is time."""
        if self.active and self.active.is_over(now, moment_changed, position):
            self.active = None

    def notify(self, context: Context | None) -> None:
        """Tell the entities, and what caused the change."""
        for listener in self._listeners:
            listener(context)

    @callback
    def async_add_listener(self, listener: UnitListener) -> CALLBACK_TYPE:
        """Call a function after every update, until the result is called."""
        self._listeners.append(listener)
        return lambda: self._listeners.remove(listener)


class Home:
    """Reads the sensors and drives every unit."""

    def __init__(self, hass: HomeAssistant, entry: RoomStateConfigEntry) -> None:
        """Prepare the home. Nothing runs until async_start."""
        self.hass = hass
        self.entry = entry
        self.unit: Unit
        self.watch: SensorWatch
        self.rooms: dict[str, Unit] = {}
        self.configuring: Context | None = None
        """What is changing the configuration, only while it does."""
        self._saved_at = 0.0
        self._cancel_expiry: CALLBACK_TYPE | None = None
        self._store = _store(hass, entry.entry_id)
        self._configured: dict[str, Mapping[str, Any]] = {}
        self._names: list[Any] = []

    @property
    def units(self) -> list[Unit]:
        """The home and all of its rooms."""
        return [self.unit, *self.rooms.values()]

    async def async_start(self) -> None:
        """Restore the units, work them out once and keep them up to date."""
        stored = await self._store.async_load() or {}
        # Read along with the units, or a change made meanwhile would be missed.
        self._configured = self._read_configuration()
        self._names = self._read_names()
        options = self.entry.options
        overlays = [
            Overlay(
                subentry.subentry_id,
                subentry.title,
                subentry.data.get(CONF_ICON),
                subentry.data.get(CONF_MINUTES),
                color=read_color(subentry.data.get(CONF_COLOR)),
                until_moment=subentry.data.get(CONF_UNTIL_MOMENT),
            )
            for subentry in self.entry.get_subentries_of_type(SUBENTRY_OVERLAY)
        ]
        colors = {
            moment: color
            for moment, rgb in colors_in_use(options).items()
            if (color := read_color(rgb))
        }
        self.unit = Unit(
            self.entry.entry_id,
            self.entry.title,
            read_settings(options),
            overlays,
            colors,
            stored.get(self.entry.entry_id),
        )
        for subentry in self.entry.get_subentries_of_type(SUBENTRY_ROOM):
            self.rooms[subentry.subentry_id] = Unit(
                subentry.subentry_id,
                subentry.title,
                read_settings(subentry.data, options),
                overlays,
                colors,
                stored.get(subentry.subentry_id),
                self.unit,
            )

        used_by: dict[str, list[str]] = {}
        for unit in self.units:
            unit.lamps = Lamps(self._any_lit(unit.settings))
            for sensor in unit.settings.sensors:
                used_by.setdefault(sensor, []).append(unit.name)
        self.watch = SensorWatch(
            self.hass,
            self.entry.entry_id,
            used_by,
            stored.get(SILENT_SENSORS, {}),
            dt_util.utcnow().timestamp(),
        )
        self.watch.async_forget_unused()
        self.entry.async_on_unload(self._async_cancel_expiry)
        self.async_update()
        self._async_schedule_expiry()
        entities = {
            entity
            for unit in self.units
            for entity in (*unit.settings.sensors, *unit.settings.lamps)
        }
        if entities:
            self.entry.async_on_unload(
                async_track_state_change_event(self.hass, entities, self._async_state_changed)
            )
        self.entry.async_on_unload(
            async_track_time_interval(
                self.hass, self.async_update, UPDATE_INTERVAL, cancel_on_shutdown=True
            )
        )

    async def async_stop(self) -> None:
        """Write what a later start needs."""
        await self._store.async_save(self._dump())

    @callback
    def _async_state_changed(self, event: Event[EventStateChangedData]) -> None:
        entity_id = event.data["entity_id"]
        if lamp_changed(event.data["old_state"], event.data["new_state"]):
            changed_at = event.time_fired_timestamp
            for unit in self.units:
                if entity_id in unit.settings.lamps:
                    unit.lamps = Lamps(self._any_lit(unit.settings), changed_at)
        self.async_update()

    @callback
    def async_update(self, _now: datetime | None = None, context: Context | None = None) -> None:
        """Work out the time of day of every unit."""
        now = dt_util.utcnow().timestamp()
        config = self.hass.config
        sun = sun_position(now, config.latitude, config.longitude)
        before = [(unit.moment, unit.active) for unit in self.units]

        sensors = {sensor for unit in self.units for sensor in unit.settings.sensors}
        self.watch.async_update(
            now, (sensor for sensor in sensors if self._lux(sensor) is not None)
        )
        silent = self.watch.silent
        for unit in self.units:
            unit.silent_sensors = [s for s in unit.settings.sensors if s in silent]

        exterior = exterior_daylight(
            [self._lux(sensor) for sensor in self.unit.settings.sensors],
            self.unit.settings.combine,
        )
        self.unit.update(now, sun, exterior, context)
        for room in self.rooms.values():
            room.update(now, sun, self._room_daylight(room, exterior, sun, now), context)

        changed = before != [(unit.moment, unit.active) for unit in self.units]
        if changed or now - self._saved_at >= SAVE_INTERVAL:
            self._async_save(now)

    @callback
    def _async_save(self, now: float) -> None:
        self._saved_at = now
        self._store.async_delay_save(self._dump, SAVE_DELAY)

    @callback
    def async_set_overlay(
        self,
        unit: Unit,
        mode: str | None,
        seconds: float | None = None,
        until_moment: str | None = None,
        context: Context | None = None,
    ) -> None:
        """Put an overlay on a unit in place of the one it had, or take it off."""
        now = dt_util.utcnow().timestamp()
        if mode is None:
            unit.active = None
            self._async_changed_by_hand(now, context)
            return
        until = now + seconds if seconds else None
        ends_at = None
        if until_moment and until_moment != NEXT and unit.position is not None:
            ends_at = next_position(Moment(until_moment), unit.position)
        unit.put(mode, ActiveOverlay(mode, until, until_moment, ends_at))
        self._async_changed_by_hand(now, context)

    @callback
    def async_correct_moment(
        self, unit: Unit, moment: Moment, context: Context | None = None
    ) -> None:
        """Overrule the time of day of a unit until the rules move on."""
        if unit.decision:
            now = dt_util.utcnow().timestamp()
            unit.tracker.correct(moment, unit.decision)
            unit.end_overlay(now, False, unit.position)
            self._async_changed_by_hand(now, context)

    @callback
    def _async_changed_by_hand(self, now: float, context: Context | None) -> None:
        self._async_schedule_expiry()
        self._async_save(now)
        # Rooms may show the overlay of the home.
        for unit in self.units:
            unit.notify(context)

    @callback
    def _async_schedule_expiry(self) -> None:
        """Wake up when the next overlay runs out."""
        self._async_cancel_expiry()
        ends = [unit.active.until for unit in self.units if unit.active and unit.active.until]
        if ends:
            self._cancel_expiry = async_track_point_in_utc_time(
                self.hass, self._async_expired, dt_util.utc_from_timestamp(min(ends))
            )

    @callback
    def _async_cancel_expiry(self) -> None:
        if self._cancel_expiry:
            self._cancel_expiry()
            self._cancel_expiry = None

    @callback
    def _async_expired(self, now: datetime) -> None:
        self._cancel_expiry = None
        self.async_update()
        self._async_schedule_expiry()

    def _room_daylight(
        self, room: Unit, exterior: Daylight, sun: SunPosition, now: float
    ) -> Daylight:
        if not room.filters:
            return exterior
        settings = room.settings
        readings = {sensor: self._reading(sensor) for sensor in room.filters}
        limits = settings.rules.limits
        return filter_room(
            room.filters,
            readings,
            room.lamps,
            exterior.lux,
            settings.combine,
            now=now,
            sun=sun,
            dark_below=limits.low,
            twilight_below=limits.on_day_of(sun)[0],
            useful_lux=settings.useful_lux,
        )

    def _reading(self, entity_id: str) -> SensorReading:
        state = self.hass.states.get(entity_id)
        return SensorReading(self._lux(entity_id), state.last_reported_timestamp if state else 0)

    def _any_lit(self, settings: Settings) -> bool:
        """Tell whether a lamp is on. An unavailable one is likely cut off."""
        return any(is_lit(self.hass.states.get(lamp)) for lamp in settings.lamps)

    def _lux(self, entity_id: str) -> float | None:
        return read_lux(self.hass.states.get(entity_id))

    def _dump(self) -> dict[str, Any]:
        units = {
            unit.id: {
                "tracker": _dump_state(unit.tracker.state),
                "overlay": asdict(unit.active) if unit.active else None,
                "follows": unit.follows,
                "filters": {
                    sensor: asdict(sensor_filter.state)
                    for sensor, sensor_filter in unit.filters.items()
                },
            }
            for unit in self.units
        }
        return {**units, SILENT_SENSORS: self.watch.dump(dt_util.utcnow().timestamp())}

    def _read_configuration(self) -> dict[str, Mapping[str, Any]]:
        """Return the raw configuration of each unit, as it is now.

        Colors are left out: they have no say in the time of day.
        """
        options = {key: val for key, val in self.entry.options.items() if key != CONF_COLORS}
        return {
            self.entry.entry_id: options,
            **{
                subentry.subentry_id: subentry.data
                for subentry in self.entry.get_subentries_of_type(SUBENTRY_ROOM)
            },
        }

    def _read_names(self) -> list[Any]:
        """Return the names in use, the colors and what the overlays are like."""
        return [
            self.entry.title,
            colors_in_use(self.entry.options),
            *((sub.subentry_id, sub.title) for sub in self.entry.subentries.values()),
            *(dict(sub.data) for sub in self.entry.get_subentries_of_type(SUBENTRY_OVERLAY)),
        ]

    @callback
    def async_configuration_changed(self) -> bool:
        """Apply a change of configuration, or return False if it takes a reload.

        Whatever was configured differently starts from scratch, because its old
        time of day was the result of settings that no longer apply.
        """
        old, new = self._configured, self._read_configuration()
        self._configured = new
        renamed = self._names != self._read_names()
        if not renamed and {key: _without_levels(data) for key, data in old.items()} == {
            key: _without_levels(data) for key, data in new.items()
        }:
            for unit in self.units:
                if old[unit.id] != new[unit.id]:
                    unit.change_settings(read_settings(new[unit.id], self.entry.options))
            self.async_update(context=self.configuring)
            return True

        home_id = self.entry.entry_id
        home_changed = _without_levels(old[home_id]) != _without_levels(new[home_id])
        for unit in self.units:
            if home_changed or old[unit.id] != new.get(unit.id):
                unit.change_settings(unit.settings)
        return False


def read_lux(state: State | None) -> float | None:
    """Return the reading of a light sensor, None if it has none."""
    if state is None:
        return None
    try:
        lux = float(state.state)
    except ValueError:
        return None
    return lux if math.isfinite(lux) and lux >= 0 else None


def is_lit(lamp: State | None) -> bool:
    """Tell whether a lamp is on. An unavailable one is likely cut off."""
    return lamp is not None and lamp.state == STATE_ON


def lamp_changed(old: State | None, new: State | None) -> bool:
    """Tell whether a lamp may give another amount of light than before."""
    if is_lit(old) != is_lit(new):
        return True
    if old is None or new is None or not is_lit(new):
        return False
    return any(old.attributes.get(key) != new.attributes.get(key) for key in LAMP_ATTRIBUTES)


def _load_active(stored: dict[str, Any] | None) -> ActiveOverlay | None:
    if not stored:
        return None
    # Version 0.0.4 only knew the next moment.
    stored = dict(stored)
    if stored.pop("until_next_moment", False):
        stored["until_moment"] = NEXT
    return ActiveOverlay(**stored)


def _load_filter(stored: dict[str, Any] | None) -> FilterState | None:
    if not stored:
        return None
    # JSON turns the keys of a mapping into text.
    by_half = {key: {int(half): v for half, v in stored[key].items()} for key in ("usual", "days")}
    return FilterState(**{**stored, **by_half})


def _without_levels(data: Mapping[str, Any]) -> dict[str, Any]:
    return {key: value for key, value in data.items() if key != CONF_LEVELS}


def _store(hass: HomeAssistant, entry_id: str) -> Store[dict[str, Any]]:
    return Store(hass, STORAGE_VERSION, f"{DOMAIN}.{entry_id}")


async def async_remove_store(hass: HomeAssistant, entry_id: str) -> None:
    """Delete what was stored for a home."""
    await _store(hass, entry_id).async_remove()


def _dump_state(state: TrackerState | None) -> dict[str, Any] | None:
    if state is None:
        return None
    return {
        "moment": state.moment,
        "half_day": state.half_day,
        "progress": state.progress,
        "corrected_from": state.corrected_from,
    }


def _load_state(stored: dict[str, Any] | None) -> TrackerState | None:
    if not stored:
        return None
    corrected = stored["corrected_from"]
    return TrackerState(
        Moment(stored["moment"]),
        stored["half_day"],
        stored["progress"],
        Moment(corrected) if corrected else None,
    )
