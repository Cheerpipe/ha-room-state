"""Overlays, the state they lead to and the actions."""

from datetime import timedelta

from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import area_registry as ar
import pytest

from .conftest import DAWN, MIDNIGHT, NOON, room, setup_home, state
from .test_init import advance

STATE, MOMENT, OVERLAY = "sensor.kitchen_state", "sensor.kitchen_moment", "select.kitchen_overlay"
HOME_STATE, HOME_OVERLAY = "sensor.house_state", "select.house_overlay"


async def act(hass, action, target=OVERLAY, **data):
    if isinstance(target, str):
        target = {"entity_id": target}
    await hass.services.async_call("room_state", action, data, blocking=True, target=target)
    await hass.async_block_till_done()


def source(hass, entity_id=STATE):
    return hass.states.get(entity_id).attributes["source"]


@pytest.fixture
async def noon(hass, freezer, light):
    freezer.move_to(NOON)
    light(1000, 100)
    return await setup_home(hass, room())


@pytest.mark.usefixtures("noon")
async def test_overlay_covers_the_moment_and_comes_off(hass):
    assert (state(hass, STATE), source(hass)) == ("day", "moment")
    assert hass.states.get(OVERLAY).attributes["options"] == [
        "auto",
        "Sleep",
        "Away",
        "Waking",
        "dawn",
        "day",
        "dusk",
        "night",
    ]
    await act(hass, "set_overlay", overlay="sleep")
    assert (state(hass, STATE), source(hass), state(hass, OVERLAY)) == ("Sleep", "room", "Sleep")
    assert hass.states.get(STATE).attributes["icon"] == "mdi:sleep"
    assert (state(hass, MOMENT), state(hass, HOME_STATE)) == ("day", "day")

    await act(hass, "set_overlay", overlay="night")
    assert (state(hass, STATE), source(hass), state(hass, MOMENT)) == ("night", "room", "day")
    await act(hass, "clear_overlay", only="Sleep")
    assert state(hass, OVERLAY) == "night"
    await act(hass, "clear_overlay")
    assert (state(hass, STATE), state(hass, OVERLAY)) == ("day", "auto")


@pytest.mark.usefixtures("noon")
async def test_room_follows_the_home_unless_it_has_its_own(hass):
    await act(hass, "set_overlay", HOME_OVERLAY, overlay="Away")
    assert (state(hass, STATE), source(hass), state(hass, OVERLAY)) == ("Away", "home", "auto")
    assert source(hass, HOME_STATE) == "home"
    await act(hass, "set_overlay", overlay="Sleep")
    assert (state(hass, STATE), source(hass)) == ("Sleep", "room")
    await act(hass, "clear_overlay")
    assert state(hass, STATE) == "Away"
    await act(hass, "set_overlay", HOME_OVERLAY, overlay="Auto")
    assert (state(hass, STATE), source(hass)) == ("day", "moment")


async def test_room_that_does_not_follow_the_home(hass, freezer, light):
    freezer.move_to(NOON)
    light(1000, 100)
    await setup_home(hass, room(advanced={"combine": "median", "inherit_home": False}))
    await act(hass, "set_overlay", HOME_OVERLAY, overlay="Away")
    assert (state(hass, HOME_STATE), state(hass, STATE)) == ("Away", "day")


@pytest.mark.parametrize(("pinned", "shown"), [("dawn", "night"), ("dusk", "day")])
async def test_home_pinned_to_a_moment_the_room_does_not_use(hass, light, pinned, shown):
    light(1000, 100)
    await setup_home(hass, room(dawn=False, dusk=False, levels={}))
    await act(hass, "set_overlay", HOME_OVERLAY, overlay=pinned)
    assert (state(hass, HOME_STATE), state(hass, STATE), source(hass)) == (pinned, shown, "home")
    with pytest.raises(ServiceValidationError):
        await act(hass, "set_overlay", overlay=pinned)


@pytest.mark.usefixtures("noon")
async def test_duration(hass, freezer):
    await act(hass, "set_overlay", HOME_OVERLAY, overlay="Away", duration={"seconds": 90})
    until = hass.states.get(STATE).attributes["until"]
    assert until == hass.states.get(HOME_STATE).attributes["until"] is not None
    await advance(hass, freezer, 1)
    assert state(hass, STATE) == "Away"
    await advance(hass, freezer, 1)
    assert (state(hass, STATE), state(hass, HOME_OVERLAY)) == ("day", "auto")
    assert hass.states.get(STATE).attributes["until"] is None


@pytest.mark.parametrize(("data", "left"), [({}, "day"), ({"duration": 0}, "Waking")])
@pytest.mark.usefixtures("noon")
async def test_duration_of_the_overlay_itself(hass, freezer, data, left):
    await act(hass, "set_overlay", overlay="Waking", **data)
    await advance(hass, freezer, 29)
    assert state(hass, STATE) == "Waking"
    await advance(hass, freezer, 2)
    assert state(hass, STATE) == left


@pytest.mark.usefixtures("noon")
async def test_an_overlay_replaces_the_end_of_the_one_before(hass, freezer):
    await act(hass, "set_overlay", overlay="Waking")
    await act(hass, "set_overlay", overlay="Sleep")
    await advance(hass, freezer, 32)
    assert state(hass, STATE) == "Sleep"


async def test_until_next_moment(hass, freezer, light):
    freezer.move_to(MIDNIGHT)
    light(0, 0)
    await setup_home(hass, room())
    await act(hass, "set_overlay", overlay="Sleep", until_next_moment=True)
    await act(hass, "correct_moment", moment="dusk")
    await act(hass, "correct_moment", moment="night")
    await advance(hass, freezer, 5)
    assert state(hass, STATE) == "Sleep"
    assert hass.states.get(STATE).attributes["until_next_moment"]
    freezer.move_to(DAWN)
    light(1000, 10)
    await advance(hass, freezer, 5)
    assert (state(hass, STATE), state(hass, OVERLAY)) == ("dawn", "auto")


@pytest.mark.parametrize(("away_for", "expected"), [(10, "Waking"), (40, "day")])
async def test_overlay_survives_a_restart(hass, freezer, noon, away_for, expected):
    await act(hass, "set_overlay", overlay="Waking")
    await act(hass, "set_overlay", HOME_OVERLAY, overlay="Sleep", duration={"minutes": 5})
    assert await hass.config_entries.async_unload(noon.entry_id)
    freezer.tick(timedelta(minutes=away_for))
    assert await hass.config_entries.async_setup(noon.entry_id)
    await hass.async_block_till_done()
    assert (state(hass, STATE), state(hass, HOME_STATE)) == (expected, "day")
    await advance(hass, freezer, 31)
    assert state(hass, STATE) == "day"


@pytest.mark.usefixtures("noon")
async def test_correct_moment(hass, freezer):
    await act(hass, "correct_moment", moment="night")
    assert (state(hass, MOMENT), state(hass, STATE)) == ("night", "night")
    assert state(hass, "sensor.house_moment") == "day"
    await advance(hass, freezer, 10)
    assert state(hass, MOMENT) == "night"


async def test_an_area_reaches_its_room(hass, freezer, light):
    freezer.move_to(NOON)
    light(1000, 100)
    area = ar.async_get(hass).async_create("Kitchen")
    await setup_home(hass, room(area.id))
    await act(hass, "set_overlay", {"area_id": area.id}, overlay="Sleep")
    assert (state(hass, STATE), state(hass, HOME_STATE)) == ("Sleep", "day")
    await act(hass, "correct_moment", {"area_id": area.id}, moment="dusk")
    assert state(hass, MOMENT) == "dusk"


@pytest.mark.usefixtures("noon")
async def test_mistakes_are_rejected(hass):
    for action, data, key in (
        ("set_overlay", {"overlay": "Party"}, "unknown_overlay"),
        ("clear_overlay", {"only": "Party"}, "unknown_overlay"),
        (
            "set_overlay",
            {"overlay": "Sleep", "duration": 60, "until_next_moment": True},
            "two_ends",
        ),
    ):
        with pytest.raises(ServiceValidationError) as err:
            await act(hass, action, **data)
        assert err.value.translation_key == key
    assert state(hass, OVERLAY) == "auto"


async def test_correct_to_a_moment_that_is_not_used(hass, light):
    light(1000, 100)
    await setup_home(hass, room(dawn=False, levels={}))
    with pytest.raises(ServiceValidationError) as err:
        await act(hass, "correct_moment", moment="dawn")
    assert err.value.translation_key == "moment_not_used"
