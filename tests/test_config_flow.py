"""The forms that set up the home and its rooms."""

from homeassistant.config_entries import SOURCE_RECONFIGURE, SOURCE_USER
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import area_registry as ar, entity_registry as er
import pytest

from custom_components.room_state.const import DOMAIN

from .conftest import DAWN, HOME, ROOM, room, setup_home, state

LEVELS = {"dawn": 5, "day": 30, "dusk": 30, "night": 5}
BAD_LEVELS = [
    ({"day": 30}, "levels_incomplete"),
    ({"dawn": 5, "day": 30, "night": 5}, "levels_incomplete"),
    ({**LEVELS, "dawn": 30}, "dawn_not_below_day"),
    ({**LEVELS, "dusk": 5}, "dusk_not_above_night"),
]


async def test_create_home(hass):
    await hass.config.async_update(language="es")
    flow = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert flow["type"] is FlowResultType.FORM
    configure = hass.config_entries.flow.async_configure
    result = await configure(flow["flow_id"], {"name": "House", **HOME, "levels": {"day": 30}})
    assert result["errors"] == {"base": "levels_incomplete"}
    result = await configure(flow["flow_id"], {"name": "House", **HOME})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert (result["title"], result["options"]) == ("House", HOME)
    overlays = result["result"].get_subentries_of_type("overlay")
    assert [item.title for item in overlays] == ["Sueño", "Ausente", "Manual", "Siempre activo"]
    assert overlays[0].data == {"icon": "mdi:sleep", "color": [106, 75, 176]}

    again = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert again["reason"] == "single_instance_allowed"


@pytest.mark.parametrize(("levels", "error"), BAD_LEVELS)
async def test_edit_home(hass, levels, error):
    entry = await setup_home(hass)
    options = hass.config_entries.options
    flow = await options.async_init(entry.entry_id)
    result = await options.async_configure(flow["flow_id"], {**HOME, "levels": levels})
    assert result["errors"] == {"base": error}
    result = await options.async_configure(flow["flow_id"], {**HOME, "levels": LEVELS})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    assert state(hass, "number.house_day_level") == "30.0"


async def test_home_cannot_break_a_room(hass):
    entry = await setup_home(hass, room(advanced={"combine": "median", "sun_night_max": 18}))
    options = hass.config_entries.options
    flow = await options.async_init(entry.entry_id)
    advanced = {"combine": "median", "sun_high": 17}
    result = await options.async_configure(flow["flow_id"], {**HOME, "advanced": advanced})
    assert result["errors"] == {"base": "clashes_with_room"}


async def start_room(hass, entry):
    return await hass.config_entries.subentries.async_init(
        (entry.entry_id, "room"), context={"source": SOURCE_USER}
    )


async def test_add_room(hass):
    entry = await setup_home(hass)
    area = ar.async_get(hass).async_create("Kitchen")
    registry = er.async_get(hass)
    for domain, name, device_class in (
        ("light", "ceiling", None),
        ("sensor", "indoor", "illuminance"),
        ("sensor", "heat", "temperature"),
        ("light", "elsewhere", None),
    ):
        item = registry.async_get_or_create(
            domain, "test", name, suggested_object_id=name, original_device_class=device_class
        )
        if name != "elsewhere":
            registry.async_update_entity(item.entity_id, area_id=area.id)

    flow = await start_room(hass, entry)
    configure = hass.config_entries.subentries.async_configure
    form = await configure(flow["flow_id"], {"area": area.id})
    assert form["step_id"] == "settings"
    suggested = {
        key.schema: key.description["suggested_value"]
        for key in form["data_schema"].schema
        if key.description
    }
    assert suggested == {"light_sensors": ["sensor.indoor"], "lamps": ["light.ceiling"]}

    bad = await configure(flow["flow_id"], {**ROOM, "levels": {"day": 1}})
    assert bad["errors"] == {"base": "levels_incomplete"}
    result = await configure(flow["flow_id"], ROOM)
    assert (result["type"], result["title"]) == (FlowResultType.CREATE_ENTRY, "Kitchen")
    await hass.async_block_till_done()
    assert state(hass, "sensor.kitchen_moment") in LEVELS

    flow = await start_room(hass, entry)
    result = await configure(flow["flow_id"], {"area": area.id})
    assert result["errors"] == {"area": "already_configured"}
    result = await configure(flow["flow_id"], {"area": "gone"})
    assert result["errors"] == {"area": "unknown_area"}


async def test_edit_room(hass):
    entry = await setup_home(hass, room())
    flow = await entry.start_subentry_reconfigure_flow(hass, "room_kitchen")
    configure = hass.config_entries.subentries.async_configure
    result = await configure(flow["flow_id"], {**ROOM, "levels": {"day": 1}})
    assert result["errors"] == {"base": "levels_incomplete"}
    result = await configure(
        flow["flow_id"], {**ROOM, "dusk": False, "levels": {**LEVELS, "day": 60}}
    )
    assert result["reason"] == "reconfigure_successful"
    await hass.async_block_till_done()
    assert state(hass, "number.kitchen_day_level") == "60.0"
    assert hass.states.get("number.kitchen_dusk_level") is None


async def test_add_overlay(hass):
    entry = await setup_home(hass, room())
    subentries = hass.config_entries.subentries
    flow = await subentries.async_init((entry.entry_id, "overlay"), context={"source": SOURCE_USER})
    for name, error in (
        ("Auto", "name_not_allowed"),
        ("Home", "name_not_allowed"),
        ("night", "name_not_allowed"),
        ("unknown", "name_not_allowed"),
        (" ", "name_not_allowed"),
        ("x" * 51, "name_not_allowed"),
        ("sleep ", "name_taken"),
    ):
        result = await subentries.async_configure(flow["flow_id"], {"name": name})
        assert result["errors"] == {"name": error}, name
    result = await subentries.async_configure(
        flow["flow_id"], {"name": "Film", "minutes": 120, "until_moment": "dawn"}
    )
    assert result["errors"] == {"base": "two_ends"}
    result = await subentries.async_configure(
        flow["flow_id"],
        {"name": " Film ", "icon": "mdi:movie", "color": [255, 0, 16], "minutes": 120},
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "Film"
    assert result["data"] == {"icon": "mdi:movie", "color": [255, 0, 16], "minutes": 120}
    await hass.async_block_till_done()
    attributes = hass.states.get("select.kitchen_overlay").attributes
    assert "Film" in attributes["options"]
    assert attributes["appearance"]["Film"] == {"icon": "mdi:movie", "color": "#ff0010"}


async def test_rename_overlay_in_use(hass):
    entry = await setup_home(hass, room())
    await hass.services.async_call(
        "select",
        "select_option",
        {"entity_id": "select.kitchen_overlay", "option": "Sleep"},
        blocking=True,
    )
    subentries = hass.config_entries.subentries
    flow = await subentries.async_init(
        (entry.entry_id, "overlay"),
        context={"source": SOURCE_RECONFIGURE, "subentry_id": "overlay_sleep"},
    )
    result = await subentries.async_configure(flow["flow_id"], {"name": "Asleep"})
    assert result["reason"] == "reconfigure_successful"
    await hass.async_block_till_done()
    assert state(hass, "sensor.kitchen_state") == "Asleep"

    hass.config_entries.async_remove_subentry(entry, "overlay_sleep")
    await hass.async_block_till_done()
    assert state(hass, "select.kitchen_overlay") == "home"


async def test_colors_of_the_moments_keep_the_time_of_day(hass, freezer, light):
    freezer.move_to(DAWN)
    light(4000, 40)
    entry = await setup_home(hass, room())
    look = hass.states.get("select.kitchen_overlay").attributes["appearance"]
    assert look["day"] == {"icon": None, "color": "#fddb4a"}
    assert look["Away"] == {"icon": None, "color": None}
    await hass.services.async_call(
        "room_state",
        "correct_moment",
        {"entity_id": "select.kitchen_overlay", "moment": "dusk"},
        blocking=True,
    )
    options = hass.config_entries.options
    flow = await options.async_init(entry.entry_id)
    suggested = {
        key.schema: key.description["suggested_value"]
        for name, part in flow["data_schema"].schema.items()
        if name == "colors"
        for key in part.schema.schema
    }
    assert suggested["day"] == [253, 219, 74]
    await options.async_configure(flow["flow_id"], {**HOME, "colors": {"day": [1, 2, 3]}})
    await hass.async_block_till_done()
    look = hass.states.get("select.kitchen_overlay").attributes["appearance"]
    assert (look["day"]["color"], look["night"]["color"]) == ("#010203", "#3d4f9f")
    assert state(hass, "sensor.kitchen_moment") == "dusk"


async def test_older_homes_get_the_colors_of_the_overlays_they_came_with(hass):
    entry = await setup_home(hass, room())
    assert (entry.version, entry.minor_version) == (1, 2)
    assert entry.subentries["overlay_sleep"].data["color"] == [106, 75, 176]
    assert "color" not in entry.subentries["overlay_away"].data
