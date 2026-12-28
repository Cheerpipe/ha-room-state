"""Constants for Room State."""

from __future__ import annotations

from typing import Final

from homeassistant.const import Platform

DOMAIN: Final = "room_state"
PLATFORMS: Final = [Platform.NUMBER, Platform.SELECT, Platform.SENSOR]
SUBENTRY_ROOM: Final = "room"
SUBENTRY_OVERLAY: Final = "overlay"

CONF_LIGHT_SENSORS: Final = "light_sensors"
CONF_LAMPS: Final = "lamps"
CONF_DAWN: Final = "dawn"
CONF_DUSK: Final = "dusk"

CONF_LEVELS: Final = "levels"
"""Section with the light level where each moment starts, keyed by moment."""

CONF_SUGGEST: Final = "suggest"
DONT_SUGGEST: Final = "no"

CONF_ADVANCED: Final = "advanced"
CONF_INHERIT_HOME: Final = "inherit_home"
CONF_COMBINE: Final = "combine"
CONF_SUN_HIGH: Final = "sun_high"
CONF_SUN_NIGHT_MAX: Final = "sun_night_max"
CONF_SUN_LOW: Final = "sun_low"
CONF_CONFIRM_MINUTES: Final = "confirm_minutes"

CONF_ICON: Final = "icon"
CONF_COLOR: Final = "color"
CONF_COLORS: Final = "colors"
"""Section with the color of each moment, keyed by moment."""

CONF_MINUTES: Final = "minutes"
CONF_UNTIL_MOMENT: Final = "until_moment"

TAKES_OVERLAYS: Final = 1
"""Feature that keeps the actions away from the select that corrects the moment."""

MAX_LUX: Final = 200_000

CARDS_URL: Final = "/room_state_cards"
CARDS_FILE: Final = "room-state-cards.js"
