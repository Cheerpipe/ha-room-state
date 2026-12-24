"""Room State: the state each room is in, for automations to act on."""

from __future__ import annotations

from homeassistant.core import HomeAssistant
from homeassistant.helpers import (
    area_registry as ar,
    config_validation as cv,
    device_registry as dr,
)
from homeassistant.helpers.typing import ConfigType

from .const import DOMAIN, PLATFORMS, SUBENTRY_ROOM
from .home import Home, RoomStateConfigEntry, async_remove_store
from .services import async_setup_services

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register the actions."""
    async_setup_services(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: RoomStateConfigEntry) -> bool:
    """Set up the home and its rooms."""
    home = Home(hass, entry)
    await home.async_start()
    entry.runtime_data = home
    new_devices = _register_devices(hass, entry)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    _place_devices(hass, new_devices)
    entry.async_on_unload(entry.add_update_listener(_async_entry_updated))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: RoomStateConfigEntry) -> bool:
    """Unload the home and its rooms."""
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        await entry.runtime_data.async_stop()
    return unloaded


async def async_remove_entry(hass: HomeAssistant, entry: RoomStateConfigEntry) -> None:
    """Forget everything about the home."""
    await async_remove_store(hass, entry.entry_id)


async def _async_entry_updated(hass: HomeAssistant, entry: RoomStateConfigEntry) -> None:
    """Follow changes to the home, its rooms and their levels."""
    if not entry.runtime_data.async_configuration_changed():
        hass.config_entries.async_schedule_reload(entry.entry_id)


def _register_devices(hass: HomeAssistant, entry: RoomStateConfigEntry) -> dict[str, str]:
    """Create a device for the home and each room. Return the area of the new ones."""
    registry = dr.async_get(hass)
    new_devices: dict[str, str] = {}
    home = registry.async_get_or_create(
        config_entry_id=entry.entry_id,
        identifiers={(DOMAIN, entry.entry_id)},
        entry_type=dr.DeviceEntryType.SERVICE,
        name=entry.title,
    )
    for subentry in entry.get_subentries_of_type(SUBENTRY_ROOM):
        identifier = (DOMAIN, subentry.subentry_id)
        is_new = registry.async_get_device_by_identifier(identifier, entry.entry_id) is None
        device = registry.async_get_or_create(
            config_entry_id=entry.entry_id,
            config_subentry_id=subentry.subentry_id,
            identifiers={identifier},
            entry_type=dr.DeviceEntryType.SERVICE,
            name=subentry.title,
            via_device_id=home.id,
        )
        if is_new and subentry.unique_id:
            new_devices[device.id] = subentry.unique_id
    return new_devices


def _place_devices(hass: HomeAssistant, new_devices: dict[str, str]) -> None:
    """Put new devices in their areas.

    Only once, so that moving a device to another area sticks. And only after its
    entities exist, or their ids would repeat the name: sensor.kitchen_kitchen_moment.
    """
    registry = dr.async_get(hass)
    areas = ar.async_get(hass)
    for device_id, area_id in new_devices.items():
        if areas.async_get_area(area_id):
            registry.async_update_device(device_id, area_id=area_id)
