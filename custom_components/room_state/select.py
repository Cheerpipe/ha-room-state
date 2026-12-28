"""Selects of the home and of each room: its overlay, and its time of day."""

from __future__ import annotations

from datetime import timedelta
from typing import Any

from homeassistant.components.select import SelectEntity
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import DOMAIN, TAKES_OVERLAYS
from .engine.moment import Moment
from .entity import UnitEntity
from .home import Home, RoomStateConfigEntry, Unit

PARALLEL_UPDATES = 0


async def async_setup_entry(
    hass: HomeAssistant,
    entry: RoomStateConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the selects of every unit."""
    home = entry.runtime_data
    for unit in home.units:
        async_add_entities(
            [OverlaySelect(home, unit), MomentSelect(home, unit)],
            config_subentry_id=unit.subentry_id,
        )


class OverlaySelect(UnitEntity, SelectEntity):
    """What is put on top of the time of day."""

    _attr_supported_features = TAKES_OVERLAYS
    _unrecorded_attributes = frozenset({"appearance", "returns_to", "usually_follows"})

    def __init__(self, home: Home, unit: Unit) -> None:
        """Offer what the unit can follow, the overlays and the moments in use."""
        super().__init__(unit, "overlay")
        self._home = home
        self._attr_options = [*unit.modes, *(overlay.name for overlay in unit.overlays.values())]

    @property
    def current_option(self) -> str:
        """Return the overlay of this unit. One taken from the home is not its own."""
        return self.unit.overlay.name if self.unit.overlay else self.unit.mode

    @property
    def icon(self) -> str | None:
        """Return the icon chosen for the overlay."""
        return self.unit.overlay.icon if self.unit.overlay else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Tell cards how to draw every option, not only the one in place."""
        return {
            "returns_to": self.unit.rest,
            "usually_follows": self.unit.usually_follows,
            "appearance": {
                overlay.name: {"icon": overlay.icon, "color": overlay.color}
                for overlay in self.unit.overlays.values()
            },
        }

    async def async_select_option(self, option: str) -> None:
        """Put an overlay, or follow the home or the time of day of the room."""
        await self.async_set_overlay(option)

    async def async_set_overlay(
        self, overlay: str, duration: timedelta | None = None, until_moment: str | None = None
    ) -> None:
        """Put an overlay. Without an end, it lasts what it was configured to."""
        if duration is not None and until_moment:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="two_ends")
        mode = self._find(overlay)
        chosen = self.unit.overlays.get(mode)
        if duration is not None:
            seconds = duration.total_seconds()
        elif until_moment or chosen is None:
            seconds = 0
        else:
            seconds = (chosen.minutes or 0) * 60
            until_moment = chosen.until_moment
        self._home.async_set_overlay(
            self.unit, mode, seconds or None, until_moment, context=self._context
        )

    async def async_clear_overlay(self, only: str | None = None) -> None:
        """Take the overlay off, or only a given one."""
        if only is not None and self._find(only) != self.unit.mode:
            return
        # Without an overlay, what was asked to go is Home or Auto itself.
        under = self.unit.usually_follows if only and not self.unit.active else None
        self._home.async_set_overlay(self.unit, under, context=self._context)

    async def async_correct_moment(self, moment: Moment) -> None:
        """Overrule a wrong time of day."""
        if moment not in self.unit.settings.moments:
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key="moment_not_used",
                translation_placeholders={"unit": self.unit.name, "moment": moment},
            )
        self._home.async_correct_moment(self.unit, moment, self._context)

    def _find(self, name: str) -> str:
        # Version 0.0.4 let an overlay be called "Home".
        for overlay in self.unit.overlays.values():
            if overlay.name == name:
                return overlay.id
        wanted = name.strip().casefold()
        if wanted in self.unit.modes:
            return wanted
        for overlay in self.unit.overlays.values():
            if overlay.name.casefold() == wanted:
                return overlay.id
        raise ServiceValidationError(
            translation_domain=DOMAIN,
            translation_key="unknown_overlay",
            translation_placeholders={
                "unit": self.unit.name,
                "overlay": name,
                "options": ", ".join(self.options),
            },
        )


class MomentSelect(UnitEntity, SelectEntity):
    """The time of day, to correct it when the light got it wrong."""

    _attr_entity_category = EntityCategory.CONFIG

    def __init__(self, home: Home, unit: Unit) -> None:
        """Offer the moments in use."""
        super().__init__(unit, "correct_moment")
        self._home = home
        self._attr_options = [moment.value for moment in unit.settings.moments]

    @property
    def current_option(self) -> str | None:
        """Return the time of day, corrected or not."""
        return self.unit.moment

    async def async_select_option(self, option: str) -> None:
        """Overrule a wrong time of day."""
        self._home.async_correct_moment(self.unit, Moment(option), self._context)
