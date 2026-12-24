"""The dashboard cards are served by the integration and added to every page."""

from __future__ import annotations

import json
from pathlib import Path

from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
from pytest_homeassistant.typing import ClientSessionGenerator

from custom_components.room_state.const import CARDS_FILE, CARDS_URL

from .conftest import INDOOR, room, setup_home

COMPONENT = Path(__file__).parents[1] / "custom_components" / "room_state"


async def test_cards_are_served_and_loaded_once(
    hass: HomeAssistant, hass_client_no_auth: ClientSessionGenerator, extra_js: list[str], light
) -> None:
    """The page loads a URL that changes with each version and exists."""
    light(5000, 200)
    entry = await setup_home(hass, room())
    version = json.loads((COMPONENT / "manifest.json").read_text())["version"]
    assert extra_js == [f"{CARDS_URL}/{CARDS_FILE}?v={version}"]

    client = await hass_client_no_auth()
    response = await client.get(extra_js[0])
    assert response.status == 200
    text = await response.text()
    assert "room-state-card" in text
    assert "room-state-history-card" in text

    # The cards belong to the integration, not to each home.
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert len(extra_js) == 1


async def test_what_the_cards_need(hass: HomeAssistant, light) -> None:
    """The cards draw the sensors of the room and tell the home from the rooms."""
    light(5000, 200)
    entry = await setup_home(hass, room())
    states = {state.entity_id: state for state in hass.states.async_all()}
    daylight = [s for s in states.values() if "sensors" in s.attributes]
    assert [INDOOR] in [s.attributes["sensors"] for s in daylight]
    moments = [s for s in states.values() if "corrected" in s.attributes]
    assert moments
    assert not any(s.attributes["corrected"] for s in moments)

    devices = dr.async_entries_for_config_entry(dr.async_get(hass), entry.entry_id)
    assert sorted(device.via_device_id is None for device in devices) == [False, True]
