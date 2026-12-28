"""Actions of Room State. All of them act on the overlay entities."""

from __future__ import annotations

from homeassistant.components.select import DOMAIN as SELECT_DOMAIN
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.service import async_register_platform_entity_service
import probatio

from .const import DOMAIN, TAKES_OVERLAYS
from .engine.moment import Moment
from .engine.overlay import NEXT

ATTR_DURATION = "duration"
ATTR_MOMENT = "moment"
ATTR_ONLY = "only"
ATTR_OVERLAY = "overlay"
ATTR_UNTIL_MOMENT = "until_moment"


@callback
def async_setup_services(hass: HomeAssistant) -> None:
    """Register the actions."""
    for name, schema in {
        "set_overlay": {
            probatio.Required(ATTR_OVERLAY): cv.string,
            probatio.Optional(ATTR_DURATION): cv.positive_time_period,
            probatio.Optional(ATTR_UNTIL_MOMENT): probatio.In([NEXT, *(m.value for m in Moment)]),
        },
        "clear_overlay": {probatio.Optional(ATTR_ONLY): cv.string},
        "correct_moment": {probatio.Required(ATTR_MOMENT): probatio.Coerce(Moment)},
    }.items():
        async_register_platform_entity_service(
            hass,
            DOMAIN,
            name,
            entity_domain=SELECT_DOMAIN,
            schema=schema,
            func=f"async_{name}",
            required_features=[TAKES_OVERLAYS],
        )
