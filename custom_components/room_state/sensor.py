"""Sensors with the state, the time of day and how it was worked out."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity, SensorStateClass
from homeassistant.const import LIGHT_LUX, EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.util import dt as dt_util

from .engine.moment import Moment, Reason
from .entity import UnitEntity
from .home import RoomStateConfigEntry, Unit

PARALLEL_UPDATES = 0


async def async_setup_entry(
    hass: HomeAssistant,
    entry: RoomStateConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the sensors of every unit."""
    for unit in entry.runtime_data.units:
        async_add_entities(
            [StateSensor(unit), MomentSensor(unit), ReasonSensor(unit), DaylightSensor(unit)],
            config_subentry_id=unit.subentry_id,
        )


class StateSensor(UnitEntity, SensorEntity):
    """The state: the overlay if there is one, or else the time of day."""

    _attr_device_class = SensorDeviceClass.ENUM

    def __init__(self, unit: Unit) -> None:
        """Offer the overlays and the moments in use."""
        super().__init__(unit, "state")
        self._attr_options = [overlay.name for overlay in unit.overlays.values()]

    @property
    def native_value(self) -> str | None:
        """Return the state."""
        in_force = self.unit.overlay_in_force
        return in_force[0].name if in_force else self.unit.moment

    @property
    def icon(self) -> str | None:
        """Return the icon chosen for the overlay."""
        in_force = self.unit.overlay_in_force
        return in_force[0].icon if in_force else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Tell where the state comes from and when it ends by itself."""
        in_force = self.unit.overlay_in_force
        until = in_force[1].until if in_force else None
        return {
            "source": self.unit.source,
            "until": dt_util.utc_from_timestamp(until) if until else None,
            "until_next_moment": bool(in_force and in_force[1].until_next_moment),
        }


class MomentSensor(UnitEntity, SensorEntity):
    """The time of day."""

    _attr_device_class = SensorDeviceClass.ENUM

    def __init__(self, unit: Unit) -> None:
        """Offer only the moments that are in use."""
        super().__init__(unit, "moment")
        self._attr_options = [moment.value for moment in unit.settings.moments]

    @property
    def native_value(self) -> Moment | None:
        """Return the time of day."""
        return self.unit.moment

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Tell whether a person overruled it."""
        return {"corrected": self.unit.corrected}


class ReasonSensor(UnitEntity, SensorEntity):
    """The rule that settles the time of day right now."""

    _attr_device_class = SensorDeviceClass.ENUM
    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_options = [reason.value for reason in Reason]

    def __init__(self, unit: Unit) -> None:
        """Initialize."""
        super().__init__(unit, "reason")

    @property
    def native_value(self) -> Reason | None:
        """Return the rule."""
        return self.unit.decision.reason if self.unit.decision else None


class DaylightSensor(UnitEntity, SensorEntity):
    """The light that reaches the room, without its lamps."""

    _attr_device_class = SensorDeviceClass.ILLUMINANCE
    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_native_unit_of_measurement = LIGHT_LUX
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 0
    _unrecorded_attributes = frozenset({"sensors"})

    def __init__(self, unit: Unit) -> None:
        """Initialize."""
        super().__init__(unit, "daylight")

    @property
    def native_value(self) -> float | None:
        """Return the light, None if no sensor can tell."""
        lux = self.unit.daylight.lux
        return None if lux is None else round(lux, 1)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Tell where the light is measured, so that cards can show what was left out."""
        return {
            "sensors": list(self.unit.settings.sensors),
            "not_responding": self.unit.silent_sensors,
        }
