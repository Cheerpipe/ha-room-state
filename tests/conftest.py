"""Shared fixtures: a home with one room, in the morning."""

from __future__ import annotations

from collections.abc import Callable, Generator
from types import MappingProxyType
from unittest.mock import patch

from homeassistant.config_entries import ConfigSubentry
from homeassistant.core import HomeAssistant
import pytest
from pytest_homeassistant.common import MockConfigEntry

from custom_components.room_state.const import DOMAIN, SUBENTRY_OVERLAY, SUBENTRY_ROOM

OUTDOOR, INDOOR, LAMP = "sensor.outdoor", "sensor.indoor", "light.ceiling"
MIDNIGHT, DAWN, NOON = "2026-03-21 00:00", "2026-03-21 05:55", "2026-03-21 12:00"
"""UTC, at latitude and longitude 0 on the equinox: the sun rises near 06:00."""

HOME = {
    "light_sensors": [OUTDOOR],
    "dawn": True,
    "dusk": True,
    "levels": {},
    "colors": {},
    "advanced": {"combine": "median"},
}
ROOM = {
    "light_sensors": [INDOOR],
    "lamps": [LAMP],
    "dawn": True,
    "dusk": True,
    "levels": {"dawn": 5, "day": 30, "dusk": 30, "night": 5},
    "advanced": {"combine": "median"},
}

OVERLAYS = {"Sleep": {"icon": "mdi:sleep"}, "Away": {}, "Waking": {"minutes": 30}}


@pytest.fixture(autouse=True)
def _custom_integrations(enable_custom_integrations: None) -> None:
    """Let Home Assistant load the integration."""


@pytest.fixture(autouse=True)
def extra_js(hass: HomeAssistant) -> Generator[list[str]]:
    """URLs added to every page; stands in for the frontend, which needs its build."""
    hass.config.components.add("frontend")
    urls: list[str] = []
    with patch(
        "custom_components.room_state.frontend.add_extra_js_url",
        side_effect=lambda _hass, url: urls.append(url),
    ):
        yield urls


@pytest.fixture(autouse=True)
async def _location(hass: HomeAssistant) -> None:
    await hass.config.async_update(latitude=0, longitude=0, time_zone="UTC")


def room(area_id: str = "kitchen", title: str = "Kitchen", **changes) -> ConfigSubentry:
    """Return a room."""
    return ConfigSubentry(
        data=MappingProxyType({**ROOM, **changes}),
        subentry_id=f"room_{area_id}",
        subentry_type=SUBENTRY_ROOM,
        title=title,
        unique_id=area_id,
    )


@pytest.fixture
def light(hass: HomeAssistant) -> Callable[..., None]:
    """Set the sensors and the lamp."""

    def set_light(outdoor=None, indoor=None, lamp="off") -> None:
        hass.states.async_set(OUTDOOR, "unavailable" if outdoor is None else outdoor)
        hass.states.async_set(INDOOR, "unavailable" if indoor is None else indoor)
        hass.states.async_set(LAMP, lamp)

    return set_light


async def setup_home(
    hass: HomeAssistant, *rooms: ConfigSubentry, overlays: dict = OVERLAYS, **changes
) -> MockConfigEntry:
    """Set up a home."""
    overlay_entries = [
        ConfigSubentry(
            data=MappingProxyType(data),
            subentry_id=f"overlay_{name.lower()}",
            subentry_type=SUBENTRY_OVERLAY,
            title=name,
            unique_id=None,
        )
        for name, data in overlays.items()
    ]
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="House",
        entry_id="house",
        options={**HOME, **changes},
        subentries_data=[item.as_dict() for item in (*rooms, *overlay_entries)],
    )
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


def state(hass: HomeAssistant, entity_id: str) -> str:
    """Return the state of an entity."""
    found = hass.states.get(entity_id)
    assert found, f"{entity_id} not in {hass.states.async_entity_ids()}"
    return found.state
