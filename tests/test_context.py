"""What Home Assistant is told about who or what caused each change."""

from datetime import timedelta

from homeassistant.core import Context
import pytest
from pytest_homeassistant.common import async_fire_time_changed

from custom_components.room_state.engine.moment import CONFIRM_SECONDS

from .conftest import DAWN, NOON, room, setup_home, state

STATE, MOMENT, OVERLAY = "sensor.kitchen_state", "sensor.kitchen_moment", "select.kitchen_mode"
HOME_STATE, HOME_OVERLAY = "sensor.house_state", "select.house_mode"


async def act(hass, action, target=OVERLAY, domain="room_state", **data):
    """Act like an automation does, and return the context of the action."""
    context = Context(parent_id="what_triggered_it")
    await hass.services.async_call(
        domain, action, data, blocking=True, target={"entity_id": target}, context=context
    )
    await hass.async_block_till_done()
    return context


def cause(hass, entity_id):
    return hass.states.get(entity_id).context


def came_by_itself(hass, entity_id, *earlier):
    context = cause(hass, entity_id)
    return context.id not in {old.id for old in earlier} and not (
        context.parent_id or context.user_id
    )


async def soon(hass, freezer, seconds):
    """Let less time go by than Home Assistant keeps the context of an action."""
    freezer.tick(timedelta(seconds=seconds))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()


@pytest.fixture
async def noon(hass, freezer, light):
    freezer.move_to(NOON)
    light(1000, 100)
    return await setup_home(hass, room(), room("bedroom", "Bedroom"))


@pytest.mark.usefixtures("noon")
async def test_a_change_of_the_room_itself(hass):
    before = cause(hass, "sensor.bedroom_state")
    put = await act(hass, "set_overlay", overlay="Sleep")
    assert state(hass, STATE) == "Sleep"
    assert cause(hass, STATE) is cause(hass, OVERLAY) is put
    # Nothing changed in the others.
    assert cause(hass, "sensor.bedroom_state") is before
    assert came_by_itself(hass, HOME_STATE, put)

    off = await act(hass, "clear_overlay")
    assert state(hass, STATE) == "day"
    assert cause(hass, STATE) is cause(hass, OVERLAY) is off

    chosen = await act(hass, "select_option", domain="select", option="Away")
    assert cause(hass, STATE) is chosen


@pytest.mark.usefixtures("noon")
async def test_a_change_taken_from_the_home(hass):
    own = await act(hass, "set_overlay", "select.bedroom_mode", overlay="Sleep")
    put = await act(hass, "set_overlay", HOME_OVERLAY, overlay="Away")
    assert (state(hass, STATE), state(hass, HOME_STATE)) == ("Away", "Away")
    assert cause(hass, STATE) is cause(hass, HOME_STATE) is cause(hass, HOME_OVERLAY) is put
    # With a mode of its own, the home has no say.
    assert cause(hass, "sensor.bedroom_state") is own

    off = await act(hass, "clear_overlay", HOME_OVERLAY)
    assert state(hass, STATE) == "day"
    assert cause(hass, STATE) is cause(hass, HOME_STATE) is off


@pytest.mark.usefixtures("noon")
@pytest.mark.parametrize("target", [OVERLAY, HOME_OVERLAY])
async def test_a_mode_that_runs_out_has_no_cause(hass, freezer, target):
    put = await act(hass, "set_overlay", target, overlay="Sleep", duration={"seconds": 2})
    assert cause(hass, STATE) is put
    await soon(hass, freezer, 3)
    assert state(hass, STATE) == "day"
    assert came_by_itself(hass, STATE, put)
    assert came_by_itself(hass, target, put)


@pytest.mark.usefixtures("noon")
async def test_corrected_moment(hass):
    for action, domain, target, data in (
        ("correct_moment", "room_state", OVERLAY, {"moment": "dusk"}),
        ("select_option", "select", "select.kitchen_correct_moment", {"option": "day"}),
    ):
        corrected = await act(hass, action, target, domain, **data)
        assert state(hass, STATE) in data.values()
        for entity_id in (STATE, MOMENT, "select.kitchen_correct_moment"):
            assert cause(hass, entity_id) is corrected


async def test_a_moment_that_the_light_brings_has_no_cause(hass, freezer, light):
    freezer.move_to(DAWN)
    light(4000, 10)
    await setup_home(hass, room())
    assert state(hass, STATE) == "dawn"
    light(4000, 40)
    await soon(hass, freezer, CONFIRM_SECONDS - 2)
    put = await act(hass, "set_overlay", overlay="Sleep")
    off = await act(hass, "clear_overlay")
    assert (state(hass, STATE), cause(hass, STATE)) == ("dawn", off)

    freezer.tick(timedelta(seconds=3))
    light(4000, 41)
    await hass.async_block_till_done()
    assert (state(hass, STATE), state(hass, MOMENT)) == ("day", "day")
    assert came_by_itself(hass, STATE, put, off)
    assert came_by_itself(hass, MOMENT, put, off)


async def test_a_restart_has_no_cause(hass, noon):
    put = await act(hass, "set_overlay", overlay="Sleep")
    await hass.config_entries.async_reload(noon.entry_id)
    await hass.async_block_till_done()
    assert state(hass, STATE) == "Sleep"
    assert came_by_itself(hass, STATE, put)


async def test_a_new_level(hass, freezer, light):
    freezer.move_to(DAWN)
    light(4000, 40)
    entry = await setup_home(hass, room())
    level = "number.kitchen_day_level"
    assert state(hass, STATE) == "day"
    changed = await act(hass, "set_value", level, "number", value=50)
    assert (state(hass, level), state(hass, STATE)) == ("50.0", "dawn")
    assert cause(hass, level) is cause(hass, STATE) is changed

    # The same value again changes nothing, and is not to be kept for later.
    await act(hass, "set_value", level, "number", value=50)
    assert entry.runtime_data.configuring is None
