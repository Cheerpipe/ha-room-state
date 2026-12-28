"""Numbers with the light level where each time of day starts."""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from homeassistant.components.number import NumberDeviceClass, NumberEntity, NumberMode
from homeassistant.const import LIGHT_LUX, EntityCategory, Platform
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import CONF_LEVELS, DOMAIN, MAX_LUX
from .engine.moment import Moment, RuleError
from .entity import UnitEntity
from .home import RoomStateConfigEntry, Unit
from .settings import levels_in_use, read_settings

PARALLEL_UPDATES = 0


async def async_setup_entry(
    hass: HomeAssistant,
    entry: RoomStateConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up a level for each moment in use, and drop those of the others."""
    registry = er.async_get(hass)
    for unit in entry.runtime_data.units:
        used = unit.settings.moments
        async_add_entities(
            [LevelNumber(entry, unit, moment) for moment in used],
            config_subentry_id=unit.subentry_id,
        )
        for moment in set(Moment) - set(used):
            if entity_id := registry.async_get_entity_id(
                Platform.NUMBER, DOMAIN, f"{unit.id}_level_{moment}"
            ):
                registry.async_remove(entity_id)


class LevelNumber(UnitEntity, NumberEntity):
    """The light level where a time of day starts."""

    _attr_device_class = NumberDeviceClass.ILLUMINANCE
    _attr_entity_category = EntityCategory.CONFIG
    _attr_mode = NumberMode.BOX
    _attr_native_max_value = MAX_LUX
    _attr_native_min_value = 0
    _attr_native_step = 0.1
    _attr_native_unit_of_measurement = LIGHT_LUX

    def __init__(self, entry: RoomStateConfigEntry, unit: Unit, moment: Moment) -> None:
        """Initialize."""
        super().__init__(unit, f"level_{moment}")
        self._entry = entry
        self._moment = moment

    @property
    def native_value(self) -> float | None:
        """Return the level, None until someone sets it."""
        return levels_in_use(self._data).get(self._moment)

    @property
    def _data(self) -> Mapping[str, Any]:
        if self.unit.subentry_id is None:
            return self._entry.options
        return self._entry.subentries[self.unit.subentry_id].data

    async def async_set_native_value(self, value: float) -> None:
        """Store the level with the rest of the configuration."""
        data = {
            **self._data,
            CONF_LEVELS: {**self._data.get(CONF_LEVELS, {}), self._moment.value: value},
        }
        try:
            read_settings(data, self._entry.options)
        except RuleError as err:
            raise ServiceValidationError(
                translation_domain=DOMAIN, translation_key=err.key
            ) from err
        entries = self.hass.config_entries
        home = self._entry.runtime_data
        # The home follows the change before the update of the entry returns.
        home.configuring = self._context
        try:
            if self.unit.subentry_id is None:
                entries.async_update_entry(self._entry, options=data)
            else:
                entries.async_update_subentry(
                    self._entry, self._entry.subentries[self.unit.subentry_id], data=data
                )
        finally:
            home.configuring = None
