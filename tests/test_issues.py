"""Repairs for the light sensors that are gone or silent."""

from datetime import timedelta

from homeassistant.core import CoreState
from homeassistant.helpers import entity_registry as er, issue_registry as ir
import pytest
from pytest_homeassistant.common import MockEntity, MockEntityPlatform, async_fire_time_changed

from .conftest import INDOOR, NOON, OUTDOOR, room, setup_home

GONE, SILENT = (f"light_sensor_{key}_{INDOOR}" for key in ("missing", "not_responding"))


@pytest.fixture(autouse=True)
def _noon(freezer):
    freezer.move_to(NOON)


@pytest.fixture
def wait(hass, freezer):
    async def wait(**time):
        freezer.tick(timedelta(**time))
        async_fire_time_changed(hass)
        await hass.async_block_till_done()

    return wait


def issues(hass):
    return {key for domain, key in ir.async_get(hass).issues if domain == "room_state"}


def not_responding(hass, unit="kitchen"):
    return hass.states.get(f"sensor.{unit}_daylight").attributes["not_responding"]


@pytest.mark.parametrize("bad", ["unavailable", "unknown", "nan", "-1", "text"])
async def test_silent_for_a_day(hass, light, wait, bad):
    light(1000, bad)
    entry = await setup_home(hass, room(), room("bath", "Bath"))
    assert not_responding(hass) == [INDOOR]
    assert not_responding(hass, "house") == []
    await wait(hours=23, minutes=58)
    assert not issues(hass)
    await wait(minutes=3)
    assert issues(hass) == {SILENT}
    issue = ir.async_get(hass).async_get_issue("room_state", SILENT)
    assert issue.config_entry_id == entry.entry_id
    assert issue.translation_placeholders == {
        "entity_id": INDOOR,
        "name": "indoor",
        "hours": "24",
        "used_by": "Kitchen, Bath",
    }

    light(1000, 0)
    await hass.async_block_till_done()
    assert not issues(hass)
    assert not_responding(hass) == []


async def test_a_reading_starts_the_day_over(hass, light, wait):
    light(1000)
    await setup_home(hass, room())
    await wait(hours=23)
    light(1000, 10)
    await hass.async_block_till_done()
    light(1000)
    await wait(hours=23)
    assert not issues(hass)


async def test_missing_sensor(hass, light, wait):
    light(1000, 10)
    await setup_home(hass, room())
    hass.states.async_remove(INDOOR)
    await wait(minutes=4)
    assert not issues(hass), "its integration may be reloading"
    assert not_responding(hass) == [INDOOR]
    await wait(minutes=2)
    assert issues(hass) == {GONE}

    light(1000)
    await hass.async_block_till_done()
    assert not issues(hass), "it exists again, even if it does not respond yet"


async def test_silent_sensor_that_then_goes_missing(hass, light, wait):
    light(1000)
    await setup_home(hass, room())
    await wait(hours=25)
    assert issues(hass) == {SILENT}
    hass.states.async_remove(INDOOR)
    await wait(minutes=1)
    await wait(minutes=5)
    assert issues(hass) == {GONE}


async def test_outdoor_sensor(hass, light, wait):
    light(1000, 10)
    hass.states.async_remove(OUTDOOR)
    await setup_home(hass, room())
    await wait(minutes=6)
    assert issues(hass) == {f"light_sensor_missing_{OUTDOOR}"}
    assert not_responding(hass, "house") == [OUTDOOR]


async def test_nothing_is_missing_while_home_assistant_starts(hass, light, wait):
    hass.set_state(CoreState.starting)
    await setup_home(hass, room())
    await wait(minutes=30)
    assert not issues(hass)
    hass.set_state(CoreState.running)
    await wait(minutes=1)
    assert not issues(hass)
    await wait(minutes=6)
    assert len(issues(hass)) == 2


async def test_only_the_time_running_counts(hass, light, wait, freezer):
    light(1000)
    entry = await setup_home(hass, room())
    await wait(hours=20)
    assert await hass.config_entries.async_unload(entry.entry_id)
    freezer.tick(timedelta(days=3))
    assert await hass.config_entries.async_setup(entry.entry_id)
    await wait(hours=3)
    assert not issues(hass)
    await wait(hours=2)
    assert issues(hass) == {SILENT}


async def test_ignored_repair_stays_ignored_after_a_reload(hass, light, wait):
    light(1000)
    entry = await setup_home(hass, room())
    await wait(hours=25)
    ir.async_ignore_issue(hass, "room_state", SILENT, True)
    await hass.config_entries.async_reload(entry.entry_id)
    await wait(minutes=1)
    assert ir.async_get(hass).async_get_issue("room_state", SILENT).dismissed_version


async def test_sensor_no_longer_in_use(hass, light, wait):
    light(1000)
    entry = await setup_home(hass, room())
    await wait(hours=25)
    assert issues(hass) == {SILENT}
    subentry = entry.subentries["room_kitchen"]
    hass.config_entries.async_update_subentry(
        entry, subentry, data={**subentry.data, "light_sensors": []}
    )
    await hass.async_block_till_done()
    assert not issues(hass)


async def test_removing_the_home(hass, light, wait):
    light(1000)
    entry = await setup_home(hass, room())
    await wait(hours=25)
    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert not issues(hass)


async def test_disabled_sensor(hass, light, wait):
    light(1000)
    registry = er.async_get(hass)
    entity = MockEntity(name="Shelf", unique_id="1", available=False)
    await MockEntityPlatform(hass, domain="sensor").async_add_entities([entity])
    sensor = entity.entity_id
    await setup_home(hass, room(light_sensors=[sensor]))
    await wait(minutes=10)
    assert not issues(hass)
    registry.async_update_entity(sensor, disabled_by=er.RegistryEntryDisabler.USER)
    await wait(minutes=1)
    await wait(minutes=6)
    assert issues(hass) == {f"light_sensor_missing_{sensor}"}
