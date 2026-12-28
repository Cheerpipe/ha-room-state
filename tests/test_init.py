"""The home and its rooms inside Home Assistant."""

from datetime import timedelta
from unittest.mock import patch

from homeassistant.config_entries import ConfigEntryState
from homeassistant.const import ATTR_ENTITY_ID
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er
from homeassistant.helpers.storage import Store
import pytest
from pytest_homeassistant.common import async_fire_time_changed

from .conftest import DAWN, INDOOR, LAMP, MIDNIGHT, NOON, OUTDOOR, room, setup_home, state

MOMENT, REASON, DAYLIGHT = (f"sensor.kitchen_{key}" for key in ("moment", "reason", "daylight"))


async def advance(hass, freezer, minutes):
    for _ in range(minutes):
        freezer.tick(timedelta(minutes=1))
        async_fire_time_changed(hass)
        await hass.async_block_till_done()


async def set_level(hass, entity_id, value):
    await hass.services.async_call(
        "number", "set_value", {ATTR_ENTITY_ID: entity_id, "value": value}, blocking=True
    )
    await hass.async_block_till_done()


async def test_devices_and_entities(hass, freezer, light):
    freezer.move_to(NOON)
    light(1000, 100)
    area = ar.async_get(hass).async_create("Kitchen")
    await setup_home(hass, room(area.id))

    devices = dr.async_get(hass)
    home = devices.async_get_device_by_identifier(("room_state", "house"), "house")
    kitchen = devices.async_get_device_by_identifier(("room_state", f"room_{area.id}"), "house")
    assert (home.name, home.area_id) == ("House", None)
    assert (kitchen.name, kitchen.area_id, kitchen.via_device_id) == ("Kitchen", area.id, home.id)

    assert {
        entity_id for entity_id in hass.states.async_entity_ids() if "kitchen" in entity_id
    } == {
        MOMENT,
        REASON,
        DAYLIGHT,
        "sensor.kitchen_state",
        "select.kitchen_mode",
        "select.kitchen_correct_moment",
        *(f"number.kitchen_{moment}_level" for moment in ("dawn", "day", "dusk", "night")),
    }
    assert [state(hass, entity_id) for entity_id in (MOMENT, REASON, DAYLIGHT)] == [
        "day",
        "sun_high",
        "100.0",
    ]
    assert state(hass, "sensor.house_moment") == "day"
    assert state(hass, "number.house_day_level") == "unknown"
    assert hass.states.get(MOMENT).attributes["options"] == ["dawn", "day", "dusk", "night"]


async def test_mode_keeps_the_entity_it_had_as_overlay(hass, light):
    """It was called Overlay until 0.0.7, and dashboards use the ID it got then."""
    light(1000, 100)
    entry = await setup_home(hass, room())
    entities = er.async_get(hass)
    mode = entities.async_get("select.kitchen_mode")
    assert mode.unique_id.endswith("_overlay")
    entities.async_update_entity(mode.entity_id, new_entity_id="select.kitchen_overlay")
    await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert state(hass, "select.kitchen_overlay") == "home"
    assert hass.states.get("select.kitchen_overlay").name == "Kitchen Mode"
    assert hass.states.get("select.kitchen_mode") is None


async def test_moved_device_stays_where_it_was_put(hass, light):
    light(1000, 100)
    areas = ar.async_get(hass)
    kitchen, other = areas.async_create("Kitchen"), areas.async_create("Other")
    entry = await setup_home(hass, room(kitchen.id))
    devices = dr.async_get(hass)
    device = devices.async_get_device_by_identifier(("room_state", f"room_{kitchen.id}"), "house")
    devices.async_update_device(device.id, area_id=other.id)
    await hass.config_entries.async_reload(entry.entry_id)
    assert devices.async_get(device.id).area_id == other.id


async def test_a_morning(hass, freezer, light):
    freezer.move_to(MIDNIGHT)
    light(0, 0)
    await setup_home(hass, room())
    assert (state(hass, MOMENT), state(hass, REASON)) == ("night", "sun_low")

    freezer.move_to(DAWN)
    light(1000, 10)
    await advance(hass, freezer, 4)
    assert (state(hass, MOMENT), state(hass, REASON)) == ("dawn", "room_light")

    light(4000, 40)
    await advance(hass, freezer, 2)
    assert state(hass, MOMENT) == "dawn"
    await advance(hass, freezer, 2)
    assert state(hass, MOMENT) == "day"


@pytest.mark.parametrize("outdoor", [1000, None])
async def test_lamp_is_not_daylight(hass, freezer, light, outdoor):
    freezer.move_to(DAWN)
    light(outdoor, 10)
    await setup_home(hass, room())
    await advance(hass, freezer, 5)
    light(outdoor, 60, "on")
    await advance(hass, freezer, 10)
    assert (state(hass, MOMENT), state(hass, REASON)) == ("dawn", "estimated_light")
    assert float(state(hass, DAYLIGHT)) == pytest.approx(10, abs=1)

    # The sensor has not reported since the lamp was turned off.
    hass.states.async_set(LAMP, "off")
    await hass.async_block_till_done()
    assert float(state(hass, DAYLIGHT)) == pytest.approx(10, abs=1)


async def test_brighter_lamp_is_not_daylight(hass, freezer, light):
    freezer.move_to(DAWN)
    light(None, 10)
    await setup_home(hass, room())
    for brightness, lux in ((50, 40), (255, 200)):
        freezer.tick(timedelta(minutes=5))
        hass.states.async_set(LAMP, "on", {"brightness": brightness})
        hass.states.async_set(INDOOR, 10 + lux)
        await advance(hass, freezer, 4)
        assert float(state(hass, DAYLIGHT)) == 10
    assert state(hass, MOMENT) == "dawn"


async def test_what_was_learnt_survives_a_restart(hass, freezer, light):
    freezer.move_to(DAWN)
    light(None, 10)
    entry = await setup_home(hass, room())
    light(None, 60, "on")
    await advance(hass, freezer, 3)
    entry.runtime_data.rooms["room_kitchen"].filters[INDOOR].state.usual = {0: 0.01, 1: 0.02}
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    await advance(hass, freezer, 1)
    learnt = entry.runtime_data.rooms["room_kitchen"].filters[INDOOR].state
    assert (learnt.usual, learnt.lamp_lux) == ({0: 0.01, 1: 0.02}, 50)
    assert state(hass, DAYLIGHT) == "10.0"


@pytest.mark.parametrize("bad", ["unavailable", "unknown", "nan", "-1", "text"])
async def test_unusable_reading_is_no_reading(hass, freezer, light, bad):
    freezer.move_to(DAWN)
    light(1000, bad)
    await setup_home(hass, room())
    assert (state(hass, MOMENT), state(hass, REASON)) == ("dawn", "sun_only")


async def test_without_any_sensor_the_sun_decides(hass, freezer):
    freezer.move_to(DAWN)
    await setup_home(hass, room(light_sensors=[], lamps=[]), light_sensors=[])
    assert (state(hass, MOMENT), state(hass, REASON)) == ("dawn", "sun_only")
    assert state(hass, DAYLIGHT) == "unknown"


async def test_room_without_sensors_uses_the_outdoor_ones(hass, freezer, light):
    freezer.move_to(DAWN)
    light(1000)
    await setup_home(
        hass, room(light_sensors=[], levels={"dawn": 50, "day": 500, "dusk": 500, "night": 50})
    )
    assert (state(hass, MOMENT), state(hass, REASON)) == ("day", "exterior_light")


async def test_lamps_that_were_off_all_along_do_not_count(hass, freezer, light):
    freezer.move_to(DAWN)
    light(1000, 10, "unavailable")
    await setup_home(hass, room())
    hass.states.async_set(LAMP, "off")
    await hass.async_block_till_done()
    assert state(hass, REASON) == "room_light"


async def test_deleted_area_does_not_stop_the_setup(hass, light):
    light(1, 1)
    entry = await setup_home(hass, room("gone"))
    assert entry.state is ConfigEntryState.LOADED


async def test_restart_carries_on(hass, freezer, light):
    freezer.move_to(DAWN)
    light(4000, 40)
    entry = await setup_home(hass, room())
    assert state(hass, MOMENT) == "day"

    assert await hass.config_entries.async_unload(entry.entry_id)
    light(1000, 10)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    await advance(hass, freezer, 5)
    assert state(hass, MOMENT) == "day"


async def test_level_crossed_while_home_assistant_was_down(hass, freezer, light):
    freezer.move_to(MIDNIGHT)
    light(0, 0)
    entry = await setup_home(hass, room())
    assert await hass.config_entries.async_unload(entry.entry_id)

    freezer.move_to("2026-03-21 06:10")
    light(4000, 40)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert state(hass, MOMENT) == "night"
    await advance(hass, freezer, 4)
    assert state(hass, MOMENT) == "day"


async def test_new_level_applies_at_once_without_a_reload(hass, freezer, light):
    freezer.move_to(DAWN)
    light(4000, 40)
    entry = await setup_home(hass, room())
    home = entry.runtime_data
    await set_level(hass, "number.kitchen_day_level", 50)
    assert state(hass, MOMENT) == "dawn"
    assert entry.runtime_data is home
    assert entry.subentries["room_kitchen"].data["levels"]["day"] == 50

    with pytest.raises(ServiceValidationError) as error:
        await set_level(hass, "number.kitchen_day_level", 5)
    assert error.value.translation_key == "dawn_not_below_day"
    assert state(hass, "number.kitchen_day_level") == "50.0"


async def test_levels_count_once_all_are_set(hass, freezer, light):
    freezer.move_to(DAWN)
    light(4000, 40)
    await setup_home(hass, room())
    for moment, lux in {"dawn": 10, "day": 5000, "dusk": 5000}.items():
        await set_level(hass, f"number.house_{moment}_level", lux)
        assert state(hass, "sensor.house_reason") == "sun_only"
    await set_level(hass, "number.house_night_level", 10)
    assert state(hass, "sensor.house_reason") == "exterior_light"
    assert state(hass, "sensor.house_moment") == "dawn"


async def test_turning_dawn_off(hass, freezer, light):
    freezer.move_to(DAWN)
    light(1000, 10)
    entry = await setup_home(hass, room())
    assert state(hass, MOMENT) == "dawn"
    subentry = entry.subentries["room_kitchen"]
    hass.config_entries.async_update_subentry(
        entry, subentry, data={**subentry.data, "dawn": False}
    )
    await hass.async_block_till_done()
    assert state(hass, MOMENT) == "night"
    assert hass.states.get(MOMENT).attributes["options"] == ["day", "dusk", "night"]
    assert er.async_get(hass).async_get("number.kitchen_dawn_level") is None


async def test_room_takes_the_sun_heights_of_the_home(hass, freezer, light):
    freezer.move_to("2026-03-21 06:30")
    light(1000, 0)
    advanced = {"combine": "median", "sun_high": 5, "sun_night_max": 3}
    await setup_home(
        hass,
        room(),
        room("cave", "Cave", advanced={"combine": "median", "sun_high": 20}),
        advanced=advanced,
    )
    assert state(hass, REASON) == "sun_high"
    assert state(hass, "sensor.cave_reason") == "sun_too_high_for_night"


async def test_adding_and_removing_a_room(hass, freezer, light):
    freezer.move_to(DAWN)
    light(4000, 40)
    entry = await setup_home(hass, room())
    light(1000, 10)
    hass.config_entries.async_add_subentry(entry, room("bath", "Bath"))
    await hass.async_block_till_done()
    assert state(hass, "sensor.bath_moment") == "dawn"
    assert state(hass, MOMENT) == "day", "the other room was not disturbed"

    hass.config_entries.async_remove_subentry(entry, "room_bath")
    await hass.async_block_till_done()
    assert hass.states.get("sensor.bath_moment") is None
    assert set(entry.runtime_data.rooms) == {"room_kitchen"}


async def test_adding_a_room_while_the_home_reloads(hass, light, caplog):
    light(1, 1)
    entry = await setup_home(hass)
    load = Store.async_load

    async def load_meanwhile(store):
        hass.config_entries.async_add_subentry(entry, room("bath", "Bath"))
        return await load(store)

    with patch.object(Store, "async_load", load_meanwhile):
        await hass.config_entries.async_reload(entry.entry_id)
        await hass.async_block_till_done()
    assert hass.states.get("sensor.bath_moment")

    hass.config_entries.async_add_subentry(entry, room("cave", "Cave"))
    await hass.async_block_till_done()
    assert set(entry.runtime_data.rooms) == {"room_bath", "room_cave"}
    assert hass.states.get("sensor.bath_moment")
    assert hass.states.get("sensor.cave_moment")
    assert "exception was never retrieved" not in caplog.text


async def test_renamed_home(hass, light):
    light(1, 1)
    entry = await setup_home(hass)
    hass.config_entries.async_update_entry(entry, title="Cabin")
    await hass.async_block_till_done()
    device = dr.async_get(hass).async_get_device_by_identifier(("room_state", "house"), "house")
    assert device.name == "Cabin"


async def test_removal_leaves_nothing_behind(hass, hass_storage, light):
    light(1, 1)
    entry = await setup_home(hass, room())
    await hass.config_entries.async_reload(entry.entry_id)
    assert "room_state.house" in hass_storage
    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert "room_state.house" not in hass_storage
    assert entry.state is ConfigEntryState.NOT_LOADED
    assert OUTDOOR in hass.states.async_entity_ids()
    assert INDOOR in hass.states.async_entity_ids()
