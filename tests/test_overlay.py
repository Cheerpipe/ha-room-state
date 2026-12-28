"""Overlays, the state they lead to and the actions."""

from datetime import timedelta

from homeassistant.exceptions import ServiceNotSupported, ServiceValidationError
from homeassistant.helpers import area_registry as ar
import pytest

from .conftest import DAWN, MIDNIGHT, NOON, OVERLAYS, room, setup_home, state
from .test_init import advance

MORNING = "2026-03-21 10:00"
STATE, MOMENT, OVERLAY = "sensor.kitchen_state", "sensor.kitchen_moment", "select.kitchen_mode"
HOME_STATE, HOME_OVERLAY = "sensor.house_state", "select.house_mode"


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
        "home",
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
    assert (state(hass, STATE), state(hass, OVERLAY)) == ("day", "home")


@pytest.mark.usefixtures("noon")
async def test_room_follows_the_home_unless_it_has_its_own(hass):
    assert hass.states.get(HOME_OVERLAY).attributes["options"][0] == "auto"
    await act(hass, "set_overlay", HOME_OVERLAY, overlay="Away")
    assert (state(hass, STATE), source(hass), state(hass, OVERLAY)) == ("Away", "home", "home")
    assert source(hass, HOME_STATE) == "home"
    await act(hass, "set_overlay", overlay="Sleep")
    assert (state(hass, STATE), source(hass)) == ("Sleep", "room")
    await act(hass, "clear_overlay")
    assert state(hass, STATE) == "Away"
    await act(hass, "set_overlay", HOME_OVERLAY, overlay="Auto")
    assert (state(hass, STATE), source(hass)) == ("day", "moment")


@pytest.mark.usefixtures("noon")
async def test_a_room_at_auto_ignores_the_home(hass, freezer):
    await act(hass, "set_overlay", HOME_OVERLAY, overlay="night")
    assert (state(hass, STATE), source(hass)) == ("night", "home")
    await act(hass, "set_overlay", overlay="auto", duration={"minutes": 5})
    assert (state(hass, STATE), source(hass), state(hass, OVERLAY)) == ("day", "moment", "auto")
    assert hass.states.get(STATE).attributes["until"]
    await advance(hass, freezer, 6)
    assert (state(hass, STATE), source(hass), state(hass, OVERLAY)) == ("night", "home", "home")

    await act(hass, "set_overlay", overlay="Auto")
    await act(hass, "clear_overlay", only="Sleep")
    await act(hass, "clear_overlay")
    assert state(hass, OVERLAY) == "auto"
    await act(hass, "clear_overlay", only="auto")
    assert state(hass, OVERLAY) == "home"


def under(hass):
    return hass.states.get(OVERLAY).attributes["returns_to"]


@pytest.mark.usefixtures("noon")
async def test_auto_stays_under_a_mode(hass, freezer):
    await act(hass, "set_overlay", HOME_OVERLAY, overlay="Away")
    await act(hass, "set_overlay", overlay="auto")
    await act(hass, "set_overlay", overlay="Sleep")
    assert (state(hass, OVERLAY), under(hass)) == ("Sleep", "auto")
    await act(hass, "clear_overlay")
    assert (state(hass, OVERLAY), state(hass, STATE)) == ("auto", "day")

    await act(hass, "set_overlay", overlay="Sleep", duration={"minutes": 5})
    await advance(hass, freezer, 6)
    assert (state(hass, OVERLAY), state(hass, STATE)) == ("auto", "day")

    await act(hass, "set_overlay", overlay="Sleep")
    await act(hass, "set_overlay", overlay="home")
    assert (state(hass, OVERLAY), state(hass, STATE), under(hass)) == ("home", "Away", "home")


@pytest.mark.usefixtures("noon")
async def test_auto_and_home_for_a_while(hass, freezer):
    # An end turns the Auto that was there for good into one for a while.
    await act(hass, "set_overlay", overlay="auto")
    await act(hass, "set_overlay", overlay="auto", duration={"minutes": 5})
    assert (state(hass, OVERLAY), under(hass)) == ("auto", "home")
    await advance(hass, freezer, 6)
    assert state(hass, OVERLAY) == "home"

    await act(hass, "set_overlay", overlay="auto")
    await act(hass, "set_overlay", overlay="home", duration={"minutes": 5})
    assert (state(hass, OVERLAY), under(hass)) == ("home", "auto")
    await advance(hass, freezer, 6)
    assert state(hass, OVERLAY) == "auto"


async def test_auto_under_a_mode_survives_a_restart(hass, freezer, light):
    freezer.move_to(NOON)
    light(1000, 100)
    entry = await setup_home(hass, room())
    await act(hass, "set_overlay", overlay="auto")
    await act(hass, "set_overlay", overlay="Sleep")
    await hass.config_entries.async_reload(entry.entry_id)
    assert (state(hass, OVERLAY), under(hass)) == ("Sleep", "auto")
    await act(hass, "clear_overlay")
    assert state(hass, OVERLAY) == "auto"


async def test_auto_kept_by_version_0_0_8(hass, freezer, light, hass_storage):
    freezer.move_to(NOON)
    light(1000, 100)
    entry = await setup_home(hass, room())
    unit = next(iter(entry.runtime_data.rooms))
    await hass.config_entries.async_unload(entry.entry_id)
    stored = hass_storage[f"room_state.{entry.entry_id}"]["data"][unit]
    del stored["follows"]
    stored["overlay"] = {"id": "auto", "until": None, "until_moment": None, "until_position": None}
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert (state(hass, OVERLAY), under(hass)) == ("auto", "auto")


async def test_room_that_goes_back_to_auto(hass, freezer, light):
    freezer.move_to(NOON)
    light(1000, 100)
    await setup_home(hass, room(advanced={"combine": "median", "inherit_home": False}))
    await act(hass, "set_overlay", HOME_OVERLAY, overlay="Away")
    assert (state(hass, HOME_STATE), state(hass, STATE)) == ("Away", "day")
    assert (state(hass, OVERLAY), hass.states.get(OVERLAY).attributes["returns_to"]) == (
        "auto",
        "auto",
    )
    await act(hass, "set_overlay", overlay="home")
    assert (state(hass, STATE), source(hass), state(hass, OVERLAY)) == ("Away", "home", "home")
    await act(hass, "clear_overlay", only="home")
    assert (state(hass, STATE), state(hass, OVERLAY)) == ("day", "auto")


@pytest.mark.usefixtures("noon")
async def test_the_home_has_no_home_to_follow(hass):
    with pytest.raises(ServiceValidationError) as err:
        await act(hass, "set_overlay", HOME_OVERLAY, overlay="home")
    assert err.value.translation_key == "unknown_overlay"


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
    await act(hass, "set_overlay", overlay="Sleep", until_moment="next")
    await act(hass, "correct_moment", moment="dusk")
    await act(hass, "correct_moment", moment="night")
    await advance(hass, freezer, 5)
    assert state(hass, STATE) == "Sleep"
    assert hass.states.get(STATE).attributes["until_moment"] == "next"
    freezer.move_to(DAWN)
    light(1000, 10)
    await advance(hass, freezer, 5)
    assert (state(hass, STATE), state(hass, OVERLAY)) == ("dawn", "home")


@pytest.fixture
async def midnight(hass, freezer, light):
    freezer.move_to(MIDNIGHT)
    light(0, 0)
    return await setup_home(hass, room(), overlays={**OVERLAYS, "Nap": {"until_moment": "day"}})


async def sunrise(hass, freezer, light, indoor):
    freezer.move_to(DAWN)
    light(4000, indoor)
    await advance(hass, freezer, 5)


@pytest.mark.usefixtures("midnight")
async def test_until_a_moment(hass, freezer, light):
    await act(hass, "set_overlay", overlay="Sleep", until_moment="day")
    await act(hass, "set_overlay", HOME_OVERLAY, overlay="Away", until_moment="night")
    assert hass.states.get(STATE).attributes["until_moment"] == "day"
    await sunrise(hass, freezer, light, 10)
    assert (state(hass, MOMENT), state(hass, STATE)) == ("dawn", "Sleep")
    light(4000, 100)
    await advance(hass, freezer, 6)
    assert (state(hass, MOMENT), state(hass, OVERLAY)) == ("day", "home")
    # At night, until night is until the next one.
    assert (state(hass, STATE), source(hass)) == ("Away", "home")
    assert hass.states.get(STATE).attributes["until_moment"] == "night"


@pytest.mark.usefixtures("midnight")
async def test_until_a_moment_that_is_skipped(hass, freezer, light):
    await act(hass, "set_overlay", overlay="Sleep", until_moment="dawn")
    freezer.move_to(NOON)
    light(4000, 100)
    await advance(hass, freezer, 5)
    assert (state(hass, MOMENT), state(hass, STATE)) == ("day", "day")


async def test_until_a_moment_the_room_does_not_use(hass, freezer, light):
    freezer.move_to(MIDNIGHT)
    light(0, 0)
    await setup_home(hass, room(dawn=False, levels={}))
    await act(hass, "set_overlay", overlay="Sleep", until_moment="dawn")
    await advance(hass, freezer, 5)
    assert state(hass, STATE) == "Sleep"
    freezer.move_to(NOON)
    light(4000, 100)
    await advance(hass, freezer, 5)
    assert state(hass, STATE) == "day"


@pytest.mark.usefixtures("midnight")
async def test_a_correction_can_end_an_overlay(hass, freezer):
    freezer.move_to(DAWN)
    await advance(hass, freezer, 1)
    await act(hass, "set_overlay", overlay="Sleep", until_moment="day")
    await act(hass, "correct_moment", moment="dawn")
    assert state(hass, STATE) == "Sleep"
    await act(hass, "correct_moment", moment="day")
    assert (state(hass, STATE), state(hass, OVERLAY)) == ("day", "home")


@pytest.mark.parametrize("until", ["next", "dawn"])
async def test_a_corrected_moment_that_stays_over_noon(hass, freezer, light, until):
    freezer.move_to(MORNING)
    light(4000, 100)
    await setup_home(hass, room())
    await act(hass, "correct_moment", moment="night")
    await act(hass, "set_overlay", overlay="Sleep", until_moment=until)
    freezer.tick(timedelta(hours=5))
    await advance(hass, freezer, 5)
    assert (state(hass, MOMENT), state(hass, STATE)) == ("night", "Sleep")


@pytest.mark.usefixtures("midnight")
async def test_moment_that_ends_the_overlay_by_default(hass, freezer, light):
    await act(hass, "set_overlay", overlay="Nap")
    assert hass.states.get(STATE).attributes["until_moment"] == "day"
    await act(hass, "set_overlay", overlay="Nap", duration={"minutes": 5})
    assert hass.states.get(STATE).attributes["until_moment"] is None
    await act(hass, "set_overlay", overlay="Nap", duration=0)
    freezer.move_to(NOON)
    light(4000, 100)
    await advance(hass, freezer, 5)
    assert (state(hass, MOMENT), state(hass, STATE)) == ("day", "Nap")


async def test_a_moment_that_came_during_a_restart(hass, freezer, light, midnight):
    await act(hass, "set_overlay", overlay="Sleep", until_moment="dawn")
    await act(hass, "set_overlay", HOME_OVERLAY, overlay="Away", until_moment="dusk")
    assert await hass.config_entries.async_unload(midnight.entry_id)
    freezer.move_to(NOON)
    light(4000, 100)
    assert await hass.config_entries.async_setup(midnight.entry_id)
    await advance(hass, freezer, 5)
    assert (state(hass, OVERLAY), state(hass, STATE)) == ("home", "Away")
    assert hass.states.get(STATE).attributes["until_moment"] == "dusk"


async def test_the_next_moment_came_and_went_during_a_restart(hass, freezer, midnight):
    await act(hass, "set_overlay", overlay="Sleep", until_moment="next")
    assert await hass.config_entries.async_unload(midnight.entry_id)
    freezer.tick(timedelta(days=1))
    assert await hass.config_entries.async_setup(midnight.entry_id)
    await hass.async_block_till_done()
    assert (state(hass, MOMENT), state(hass, STATE)) == ("night", "night")


async def test_overlay_called_home_by_version_0_0_4(hass, freezer, light):
    freezer.move_to(NOON)
    light(1000, 100)
    await setup_home(hass, room(), overlays={"Home": {}})
    await act(hass, "set_overlay", overlay="Home")
    assert (state(hass, STATE), source(hass)) == ("Home", "room")
    await act(hass, "set_overlay", overlay="home")
    assert (state(hass, STATE), state(hass, OVERLAY)) == ("day", "home")


async def test_overlay_kept_by_version_0_0_4(hass, freezer, light, hass_storage, midnight):
    await act(hass, "set_overlay", overlay="Sleep")
    assert await hass.config_entries.async_unload(midnight.entry_id)
    stored = hass_storage["room_state.house"]["data"]
    assert stored["room_kitchen"]["overlay"]["id"] == "overlay_sleep"
    stored["room_kitchen"]["overlay"] = {
        "id": "overlay_sleep",
        "until": None,
        "until_next_moment": True,
    }
    assert await hass.config_entries.async_setup(midnight.entry_id)
    await hass.async_block_till_done()
    assert state(hass, STATE) == "Sleep"
    assert hass.states.get(STATE).attributes["until_moment"] == "next"
    await sunrise(hass, freezer, light, 10)
    assert state(hass, STATE) == "dawn"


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
            {"overlay": "Sleep", "duration": 60, "until_moment": "next"},
            "two_ends",
        ),
    ):
        with pytest.raises(ServiceValidationError) as err:
            await act(hass, action, **data)
        assert err.value.translation_key == key
    assert state(hass, OVERLAY) == "home"


@pytest.mark.usefixtures("noon")
async def test_the_moment_is_corrected_from_its_select(hass):
    select = "select.kitchen_correct_moment"
    assert state(hass, select) == "day"
    await hass.services.async_call(
        "select", "select_option", {"entity_id": select, "option": "dusk"}, blocking=True
    )
    await hass.async_block_till_done()
    assert (state(hass, MOMENT), state(hass, select), state(hass, OVERLAY)) == (
        "dusk",
        "dusk",
        "home",
    )
    assert hass.states.get(MOMENT).attributes["corrected"]
    # The actions are for the other select.
    with pytest.raises(ServiceNotSupported):
        await act(hass, "set_overlay", select, overlay="Sleep")


async def test_correct_to_a_moment_that_is_not_used(hass, light):
    light(1000, 100)
    await setup_home(hass, room(dawn=False, levels={}))
    with pytest.raises(ServiceValidationError) as err:
        await act(hass, "correct_moment", moment="dawn")
    assert err.value.translation_key == "moment_not_used"
