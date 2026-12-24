"""Suggestions in the forms, from the history in the recorder."""

from datetime import timedelta

from homeassistant.config_entries import SOURCE_RECONFIGURE, SOURCE_USER
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import area_registry as ar
from homeassistant.util import dt as dt_util
import pytest
from pytest_homeassistant.components.recorder.common import async_wait_recording_done

from custom_components.room_state.const import DOMAIN
from custom_components.room_state.engine.sun import sun_position

from .conftest import HOME, INDOOR, LAMP, OUTDOOR, ROOM, room, setup_home, state
from .test_days import outside

SUGGEST = {"levels": {"suggest": "normal"}}


@pytest.fixture(autouse=True)
def _custom_integrations(recorder_mock, enable_custom_integrations):
    """Start the recorder before anything else."""


@pytest.fixture(autouse=True)
async def _location(recorder_mock, hass):
    await hass.config.async_update(latitude=0, longitude=0, time_zone="UTC")


async def live(hass, freezer, days):
    """Let some days go by, with a lamp on from every afternoon."""
    begin = dt_util.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    begin -= timedelta(days=days)
    for step in range(days * 288):
        freezer.move_to(begin + timedelta(minutes=5 * step))
        sun = sun_position(dt_util.utcnow().timestamp(), 0, 0)
        lux = outside(sun.elevation, 1.0)
        lit = not sun.rising and sun.elevation < 8
        hass.states.async_set(OUTDOOR, round(lux, 2))
        hass.states.async_set(LAMP, "on" if lit else "off")
        hass.states.async_set(INDOOR, round(lux * 0.02 + 300 * lit, 2))
    await hass.async_block_till_done()
    await async_wait_recording_done(hass)


async def reconfigure(hass, entry):
    return await hass.config_entries.subentries.async_init(
        (entry.entry_id, "room"),
        context={"source": SOURCE_RECONFIGURE, "subentry_id": "room_kitchen"},
    )


async def test_suggest_for_a_room(hass, freezer):
    await live(hass, freezer, 5)
    entry = await setup_home(hass, room(levels={}))
    await hass.config.async_update(language="es")
    configure = hass.config_entries.subentries.async_configure
    flow = await reconfigure(hass, entry)
    form = await configure(flow["flow_id"], {**ROOM, **SUGGEST})
    assert (form["step_id"], form["errors"]) == ("levels", {})
    suggested = {str(key): key.description["suggested_value"] for key in form["data_schema"].schema}
    assert suggested["dawn"] == suggested["night"] == pytest.approx(outside(2, 1) * 0.02, rel=0.3)
    assert suggested["day"] == suggested["dusk"] == pytest.approx(outside(6, 1) * 0.02, rel=0.3)
    times = form["description_placeholders"]["times"].splitlines()
    assert [line.split("**")[1] for line in times] == ["Amanecer", "Día", "Ocaso", "Noche"]
    assert times[0].split(": ")[1].startswith(("05:", "06:"))
    assert times[3].split(": ")[1].startswith(("17:", "18:"))

    wrong = await configure(flow["flow_id"], {**suggested, "dawn": suggested["day"]})
    assert wrong["errors"] == {"base": "dawn_not_below_day"}
    done = await configure(flow["flow_id"], {**suggested, "night": 1})
    assert done["reason"] == "reconfigure_successful"
    assert state(hass, "number.kitchen_night_level") == "1.0"
    assert float(state(hass, "number.kitchen_day_level")) == suggested["day"]
    assert "suggest" not in entry.subentries["room_kitchen"].data["levels"]


async def test_suggest_for_new_ones(hass, freezer):
    await live(hass, freezer, 5)
    flow = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    configure = hass.config_entries.flow.async_configure
    form = await configure(
        flow["flow_id"], {"name": "House", **HOME, **SUGGEST, "dawn": False, "dusk": False}
    )
    assert form["step_id"] == "levels"
    assert set(form["data_schema"].schema) == {"day", "night"}
    done = await configure(flow["flow_id"], {"day": 400, "night": 40})
    assert done["type"] is FlowResultType.CREATE_ENTRY
    entry = done["result"]
    assert (entry.title, entry.options["levels"]) == ("House", {"day": 400, "night": 40})

    area = ar.async_get(hass).async_create("Kitchen")
    subentries = hass.config_entries.subentries
    flow = await subentries.async_init((entry.entry_id, "room"), context={"source": SOURCE_USER})
    await subentries.async_configure(flow["flow_id"], {"area": area.id})
    form = await subentries.async_configure(flow["flow_id"], {**ROOM, **SUGGEST})
    done = await subentries.async_configure(flow["flow_id"], ROOM["levels"])
    assert (form["step_id"], done["type"]) == ("levels", FlowResultType.CREATE_ENTRY)
    assert (done["title"], done["data"]["levels"]) == ("Kitchen", ROOM["levels"])


async def test_suggest_in_the_options_of_the_home(hass, freezer):
    await live(hass, freezer, 4)
    entry = await setup_home(hass)
    options = hass.config_entries.options
    flow = await options.async_init(entry.entry_id)
    form = await options.async_configure(flow["flow_id"], {**HOME, **SUGGEST})
    assert form["step_id"] == "levels"
    levels = {"dawn": 40, "day": 400, "dusk": 400, "night": 40}
    done = await options.async_configure(flow["flow_id"], levels)
    assert (done["type"], done["data"]["levels"]) == (FlowResultType.CREATE_ENTRY, levels)


async def test_not_enough_history(hass, freezer):
    await live(hass, freezer, 2)
    entry = await setup_home(hass, room())
    configure = hass.config_entries.subentries.async_configure
    flow = await reconfigure(hass, entry)
    form = await configure(flow["flow_id"], {**ROOM, **SUGGEST})
    assert form["errors"] == {"base": "not_enough_history"}
    done = await configure(flow["flow_id"], {**ROOM, "levels": {"suggest": "no"}})
    assert done["reason"] == "reconfigure_successful"
