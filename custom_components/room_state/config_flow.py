"""Config flow: the home is the entry and each room is a subentry."""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from homeassistant.components.light import DOMAIN as LIGHT_DOMAIN
from homeassistant.components.sensor import DOMAIN as SENSOR_DOMAIN, SensorDeviceClass
from homeassistant.components.switch import DOMAIN as SWITCH_DOMAIN
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    ConfigSubentryData,
    ConfigSubentryFlow,
    OptionsFlow,
    SubentryFlowResult,
)
from homeassistant.const import (
    CONF_NAME,
    DEGREE,
    LIGHT_LUX,
    STATE_UNAVAILABLE,
    STATE_UNKNOWN,
    UnitOfTime,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.data_entry_flow import FlowHandler, FlowResult, section
from homeassistant.helpers import area_registry as ar, entity_registry as er
from homeassistant.helpers.selector import (
    AreaSelector,
    BooleanSelector,
    ColorRGBSelector,
    EntitySelector,
    EntitySelectorConfig,
    IconSelector,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
)
from homeassistant.helpers.translation import async_get_translations
import probatio

from .const import (
    CONF_ADVANCED,
    CONF_COLOR,
    CONF_COLORS,
    CONF_COMBINE,
    CONF_CONFIRM_MINUTES,
    CONF_DAWN,
    CONF_DUSK,
    CONF_ICON,
    CONF_INHERIT_HOME,
    CONF_LAMPS,
    CONF_LEVELS,
    CONF_LIGHT_SENSORS,
    CONF_MINUTES,
    CONF_SUGGEST,
    CONF_SUN_HIGH,
    CONF_SUN_LOW,
    CONF_SUN_NIGHT_MAX,
    CONF_UNTIL_MOMENT,
    DOMAIN,
    DONT_SUGGEST,
    MAX_LUX,
    SUBENTRY_OVERLAY,
    SUBENTRY_ROOM,
)
from .engine.light import Combine
from .engine.moment import CONFIRM_SECONDS, Moment, RuleError, SunLimits
from .engine.overlay import AUTO, HOME, NEXT
from .engine.suggest import Need, SuggestError
from .history import Suggestion, async_suggest
from .settings import colors_in_use, levels_in_use, read_settings

CONF_AREA = "area"
DEFAULT_OVERLAYS: dict[str, dict[str, Any]] = {
    "sleep": {CONF_ICON: "mdi:sleep", CONF_COLOR: [106, 75, 176]},
    "away": {CONF_ICON: "mdi:home-export-outline", CONF_COLOR: [92, 102, 112]},
    "manual": {CONF_ICON: "mdi:hand-back-right-outline", CONF_COLOR: [0, 121, 107]},
    "always_on": {CONF_ICON: "mdi:infinity", CONF_COLOR: [168, 74, 0]},
}
RESERVED_NAMES = {
    AUTO,
    HOME,
    STATE_UNAVAILABLE,
    STATE_UNKNOWN,
    *(moment.value for moment in Moment),
}
MAX_NAME_LENGTH = 50
LAMP_DOMAINS = [LIGHT_DOMAIN, SWITCH_DOMAIN]


def _number(low: float, high: float, unit: str, step: float | str = "any") -> NumberSelector:
    return NumberSelector(
        NumberSelectorConfig(
            min=low, max=high, step=step, unit_of_measurement=unit, mode=NumberSelectorMode.BOX
        )
    )


LEVEL = _number(0, MAX_LUX, LIGHT_LUX)
LIGHT_SENSORS = EntitySelector(
    EntitySelectorConfig(
        filter={"domain": SENSOR_DOMAIN, "device_class": SensorDeviceClass.ILLUMINANCE},
        multiple=True,
    )
)
COMBINE = SelectSelector(
    SelectSelectorConfig(
        options=[how.value for how in Combine],
        translation_key=CONF_COMBINE,
        mode=SelectSelectorMode.DROPDOWN,
    )
)
SHARED_ADVANCED = {
    probatio.Optional(CONF_SUN_HIGH): _number(-90, 90, DEGREE),
    probatio.Optional(CONF_SUN_NIGHT_MAX): _number(-90, 90, DEGREE),
    probatio.Optional(CONF_SUN_LOW): _number(-90, 90, DEGREE),
    probatio.Optional(CONF_CONFIRM_MINUTES): _number(0, 30, UnitOfTime.MINUTES),
}
MOMENTS = {
    probatio.Required(CONF_DAWN, default=True): BooleanSelector(),
    probatio.Required(CONF_DUSK, default=True): BooleanSelector(),
    probatio.Required(CONF_LEVELS): section(
        probatio.Schema(
            {
                probatio.Required(CONF_SUGGEST, default=DONT_SUGGEST): SelectSelector(
                    SelectSelectorConfig(
                        options=[DONT_SUGGEST, *(need.value for need in Need)],
                        translation_key=CONF_SUGGEST,
                        mode=SelectSelectorMode.DROPDOWN,
                    )
                ),
                **{probatio.Optional(moment.value): LEVEL for moment in Moment},
            }
        )
    ),
}
HOME_SCHEMA = probatio.Schema(
    {
        probatio.Optional(CONF_LIGHT_SENSORS, default=list): LIGHT_SENSORS,
        **MOMENTS,
        probatio.Required(CONF_COLORS): section(
            probatio.Schema(
                {probatio.Optional(moment.value): ColorRGBSelector() for moment in Moment}
            ),
            {"collapsed": True},
        ),
        probatio.Required(CONF_ADVANCED): section(
            probatio.Schema(
                {
                    probatio.Required(CONF_COMBINE, default=Combine.MEDIAN.value): COMBINE,
                    **SHARED_ADVANCED,
                }
            ),
            {"collapsed": True},
        ),
    }
)
ROOM_SCHEMA = probatio.Schema(
    {
        probatio.Optional(CONF_LIGHT_SENSORS, default=list): LIGHT_SENSORS,
        probatio.Optional(CONF_LAMPS, default=list): EntitySelector(
            EntitySelectorConfig(filter={"domain": LAMP_DOMAINS}, multiple=True)
        ),
        **MOMENTS,
        probatio.Required(CONF_ADVANCED): section(
            probatio.Schema(
                {
                    probatio.Required(CONF_INHERIT_HOME, default=True): BooleanSelector(),
                    probatio.Required(CONF_COMBINE, default=Combine.MEDIAN.value): COMBINE,
                    **SHARED_ADVANCED,
                }
            ),
            {"collapsed": True},
        ),
    }
)
OVERLAY_SCHEMA = probatio.Schema(
    {
        probatio.Required(CONF_NAME): TextSelector(),
        probatio.Optional(CONF_ICON): IconSelector(),
        probatio.Optional(CONF_COLOR): ColorRGBSelector(),
        probatio.Optional(CONF_MINUTES): _number(1, 10080, UnitOfTime.MINUTES, 1),
        probatio.Optional(CONF_UNTIL_MOMENT): SelectSelector(
            SelectSelectorConfig(
                options=[NEXT, *(moment.value for moment in Moment)],
                translation_key=CONF_UNTIL_MOMENT,
                mode=SelectSelectorMode.DROPDOWN,
            )
        ),
    }
)
DEFAULT_ADVANCED = {
    CONF_SUN_HIGH: SunLimits().high,
    CONF_SUN_NIGHT_MAX: SunLimits().night_max,
    CONF_SUN_LOW: SunLimits().low,
    CONF_CONFIRM_MINUTES: CONFIRM_SECONDS / 60,
}


def _check(data: Mapping[str, Any], home: Mapping[str, Any] | None = None) -> dict[str, str]:
    """Return the errors to show on the form."""
    try:
        read_settings(data, home, strict=True)
    except RuleError as err:
        return {"base": err.key}
    return {}


class SuggestingFlow[ResultT: FlowResult](FlowHandler[Any, ResultT]):
    """A flow that can fill in the levels from the history before saving."""

    _data: dict[str, Any]
    _home: Mapping[str, Any] | None = None
    _suggestion: Suggestion

    async def _async_save(self, data: dict[str, Any]) -> ResultT:
        """Finish the flow."""
        raise NotImplementedError

    async def _async_take(
        self, user_input: dict[str, Any], home: Mapping[str, Any] | None = None
    ) -> tuple[ResultT | None, dict[str, str]]:
        """Go on with what was submitted, or return the errors to show on the form."""
        levels = dict(user_input[CONF_LEVELS])
        suggest = levels.pop(CONF_SUGGEST, DONT_SUGGEST)
        data = {**user_input, CONF_LEVELS: levels}
        if suggest == DONT_SUGGEST:
            errors = _check(data, home)
            return (None, errors) if errors else (await self._async_save(data), {})
        errors = _check({**data, CONF_LEVELS: {}}, home)
        if errors:
            return None, errors
        try:
            self._suggestion = await async_suggest(self.hass, data, home, Need(suggest))
        except SuggestError as err:
            return None, {"base": err.key}
        self._data, self._home = data, home
        return await self.async_step_levels(), {}

    async def async_step_levels(self, user_input: dict[str, Any] | None = None) -> ResultT:
        """Show the suggested levels and the times they would have led to."""
        errors: dict[str, str] = {}
        if user_input is not None:
            data = {**self._data, CONF_LEVELS: user_input}
            errors = _check(data, self._home)
            if not errors:
                return await self._async_save(data)
        schema = probatio.Schema(
            {probatio.Required(moment.value): LEVEL for moment in levels_in_use(self._data)}
        )
        return self.async_show_form(
            step_id="levels",
            data_schema=self.add_suggested_values_to_schema(
                schema, user_input or self._suggestion.levels
            ),
            description_placeholders={"times": await self._async_times()},
            errors=errors,
        )

    async def _async_times(self) -> str:
        """Return a table with when each moment would have started."""
        texts = await async_get_translations(
            self.hass, self.hass.config.language, "selector", {DOMAIN}
        )
        prefix = f"component.{DOMAIN}.selector.moment.options"
        return "\n".join(
            f"- **{texts[f'{prefix}.{moment}']}**: {start.usual}"
            f" ({start.earliest} - {start.latest})"
            for moment, start in self._suggestion.starts.items()
        )


class RoomStateConfigFlow(SuggestingFlow[ConfigFlowResult], ConfigFlow, domain=DOMAIN):
    """Create the home."""

    MINOR_VERSION = 2
    _name: str

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> HomeOptionsFlow:
        """Return the flow that edits the home."""
        return HomeOptionsFlow()

    @classmethod
    @callback
    def async_get_supported_subentry_types(
        cls, config_entry: ConfigEntry
    ) -> dict[str, type[ConfigSubentryFlow]]:
        """Return the flows that add and edit rooms and overlays."""
        return {SUBENTRY_ROOM: RoomSubentryFlow, SUBENTRY_OVERLAY: OverlaySubentryFlow}

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Ask for the name and settings of the home."""
        errors: dict[str, str] = {}
        if user_input is not None:
            options = dict(user_input)
            self._name = options.pop(CONF_NAME)
            result, errors = await self._async_take(options)
            if result:
                return result
        schema = probatio.Schema(
            {probatio.Required(CONF_NAME): TextSelector(), **HOME_SCHEMA.schema}
        )
        suggested = user_input or {
            CONF_NAME: self.hass.config.location_name,
            CONF_COLORS: colors_in_use({}),
            CONF_ADVANCED: DEFAULT_ADVANCED,
        }
        return self.async_show_form(
            step_id="user",
            data_schema=self.add_suggested_values_to_schema(schema, suggested),
            errors=errors,
        )

    async def _async_save(self, data: dict[str, Any]) -> ConfigFlowResult:
        return self.async_create_entry(
            title=self._name,
            data={},
            options=data,
            subentries=await _default_overlays(self.hass),
        )


class HomeOptionsFlow(SuggestingFlow[ConfigFlowResult], OptionsFlow):
    """Edit the home."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Ask for the settings of the home."""
        errors: dict[str, str] = {}
        if user_input is not None:
            errors = self._check_rooms(user_input)
            if not errors:
                result, errors = await self._async_take(user_input)
                if result:
                    return result
        return self.async_show_form(
            step_id="init",
            data_schema=self.add_suggested_values_to_schema(
                HOME_SCHEMA,
                user_input
                or {
                    **self.config_entry.options,
                    CONF_COLORS: colors_in_use(self.config_entry.options),
                },
            ),
            errors=errors,
        )

    async def _async_save(self, data: dict[str, Any]) -> ConfigFlowResult:
        return self.async_create_entry(data=data)

    def _check_rooms(self, options: Mapping[str, Any]) -> dict[str, str]:
        """Reject values that clash with those a room sets on its own."""
        for room in self.config_entry.get_subentries_of_type(SUBENTRY_ROOM):
            try:
                read_settings(room.data, options)
            except RuleError:
                return {"base": "clashes_with_room"}
        return {}


class RoomSubentryFlow(SuggestingFlow[SubentryFlowResult], ConfigSubentryFlow):
    """Add or edit a room."""

    _area: ar.AreaEntry | None = None

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> SubentryFlowResult:
        """Ask for the area of the room."""
        errors: dict[str, str] = {}
        if user_input is not None:
            area = ar.async_get(self.hass).async_get_area(user_input[CONF_AREA])
            taken = {room.unique_id for room in self._get_entry().subentries.values()}
            if area is None:
                errors[CONF_AREA] = "unknown_area"
            elif area.id in taken:
                errors[CONF_AREA] = "already_configured"
            else:
                self._area = area
                return await self.async_step_settings()
        return self.async_show_form(
            step_id="user",
            data_schema=self.add_suggested_values_to_schema(
                probatio.Schema({probatio.Required(CONF_AREA): AreaSelector()}), user_input
            ),
            errors=errors,
        )

    async def async_step_settings(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Ask for the settings of a new room."""
        assert self._area
        errors: dict[str, str] = {}
        if user_input is not None:
            result, errors = await self._async_take(user_input, self._get_entry().options)
            if result:
                return result
        return self.async_show_form(
            step_id="settings",
            data_schema=self.add_suggested_values_to_schema(
                ROOM_SCHEMA, user_input or _suggest_entities(self.hass, self._area.id)
            ),
            description_placeholders={"room": self._area.name},
            errors=errors,
        )

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Ask for the settings of a room that exists."""
        subentry = self._get_reconfigure_subentry()
        errors: dict[str, str] = {}
        if user_input is not None:
            result, errors = await self._async_take(user_input, self._get_entry().options)
            if result:
                return result
        return self.async_show_form(
            step_id="reconfigure",
            data_schema=self.add_suggested_values_to_schema(
                ROOM_SCHEMA, user_input or subentry.data
            ),
            description_placeholders={"room": subentry.title},
            errors=errors,
        )

    async def _async_save(self, data: dict[str, Any]) -> SubentryFlowResult:
        if self._area:
            return self.async_create_entry(
                title=self._area.name, data=data, unique_id=self._area.id
            )
        return self.async_update_and_abort(
            self._get_entry(), self._get_reconfigure_subentry(), data=data
        )


class OverlaySubentryFlow(ConfigSubentryFlow):
    """Add or edit an overlay."""

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> SubentryFlowResult:
        """Ask for a new overlay."""
        errors: dict[str, str] = {}
        if user_input is not None:
            name, data, errors = self._read(user_input, None)
            if not errors:
                return self.async_create_entry(title=name, data=data)
        return self.async_show_form(
            step_id="user",
            data_schema=self.add_suggested_values_to_schema(OVERLAY_SCHEMA, user_input),
            errors=errors,
        )

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> SubentryFlowResult:
        """Ask for the changes to an overlay."""
        subentry = self._get_reconfigure_subentry()
        errors: dict[str, str] = {}
        if user_input is not None:
            name, data, errors = self._read(user_input, subentry.subentry_id)
            if not errors:
                return self.async_update_and_abort(
                    self._get_entry(), subentry, title=name, data=data
                )
        return self.async_show_form(
            step_id="reconfigure",
            data_schema=self.add_suggested_values_to_schema(
                OVERLAY_SCHEMA, user_input or {CONF_NAME: subentry.title, **subentry.data}
            ),
            errors=errors,
        )

    def _read(
        self, user_input: dict[str, Any], subentry_id: str | None
    ) -> tuple[str, dict[str, Any], dict[str, str]]:
        """Return the name, the data and the errors to show on the form."""
        data = dict(user_input)
        name = data.pop(CONF_NAME).strip()
        taken = {
            overlay.title.casefold()
            for overlay in self._get_entry().get_subentries_of_type(SUBENTRY_OVERLAY)
            if overlay.subentry_id != subentry_id
        }
        if not name or len(name) > MAX_NAME_LENGTH or name.casefold() in RESERVED_NAMES:
            return name, data, {CONF_NAME: "name_not_allowed"}
        if name.casefold() in taken:
            return name, data, {CONF_NAME: "name_taken"}
        if data.get(CONF_MINUTES) and data.get(CONF_UNTIL_MOMENT):
            return name, data, {"base": "two_ends"}
        return name, data, {}


def default_color(icon: str | None) -> list[int] | None:
    """Return the color of the overlay that comes with this icon, None if none does."""
    return next(
        (look[CONF_COLOR] for look in DEFAULT_OVERLAYS.values() if look[CONF_ICON] == icon), None
    )


async def _default_overlays(hass: HomeAssistant) -> list[ConfigSubentryData]:
    """Return the overlays a new home starts with, in the language of the system."""
    texts = await async_get_translations(hass, hass.config.language, "selector", {DOMAIN})
    prefix = f"component.{DOMAIN}.selector.default_overlays.options"
    return [
        ConfigSubentryData(
            data=look,
            subentry_type=SUBENTRY_OVERLAY,
            title=texts[f"{prefix}.{key}"],
            unique_id=None,
        )
        for key, look in DEFAULT_OVERLAYS.items()
    ]


def _suggest_entities(hass: HomeAssistant, area_id: str) -> dict[str, list[str]]:
    """Return the light sensors and lights that already are in the area."""
    found: dict[str, list[str]] = {CONF_LIGHT_SENSORS: [], CONF_LAMPS: []}
    for entity in er.async_get(hass).entities.values():
        if entity.disabled or entity.hidden or entity.platform == DOMAIN:
            continue
        if er.async_get_effective_area_id(hass, entity) != area_id:
            continue
        device_class = entity.device_class or entity.original_device_class
        if entity.domain == LIGHT_DOMAIN:
            found[CONF_LAMPS].append(entity.entity_id)
        elif entity.domain == SENSOR_DOMAIN and device_class == SensorDeviceClass.ILLUMINANCE:
            found[CONF_LIGHT_SENSORS].append(entity.entity_id)
    return found
