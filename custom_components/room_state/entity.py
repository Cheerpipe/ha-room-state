"""Base entity for Room State."""

from __future__ import annotations

from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity import Entity

from .const import DOMAIN
from .home import Unit


class UnitEntity(Entity):
    """Entity of the home or of a room."""

    _attr_has_entity_name = True
    _attr_should_poll = False

    def __init__(self, unit: Unit, key: str) -> None:
        """Attach the entity to the device of its unit."""
        self.unit = unit
        self._attr_translation_key = key
        self._attr_unique_id = f"{unit.id}_{key}"
        self._attr_device_info = DeviceInfo(identifiers={(DOMAIN, unit.id)})

    async def async_added_to_hass(self) -> None:
        """Follow the unit."""
        self.async_on_remove(self.unit.async_add_listener(self.async_write_ha_state))
