"""Select with the overlay of the home and of each room."""

from __future__ import annotations

from datetime import timedelta
from typing import Any

from homeassistant.components.select import SelectEntity
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import DOMAIN
from .engine.moment import Moment
from .engine.overlay import AUTO, Overlay
from .entity import UnitEntity
from .home import Home, RoomStateConfigEntry, Unit

PARALLEL_UPDATES = 0


async def async_setup_entry(
    hass: HomeAssistant,
    entry: RoomStateConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the overlay of every unit."""
    home = entry.runtime_data
    for unit in home.units:
        async_add_entities([OverlaySelect(home, unit)], config_subentry_id=unit.subentry_id)


class OverlaySelect(UnitEntity, SelectEntity):
    """What is put on top of the time of day."""

    _unrecorded_attributes = frozenset({"appearance"})

    def __init__(self, home: Home, unit: Unit) -> None:
        """Offer the overlays of the home and the moments in use."""
        super().__init__(unit, "overlay")
        self._home = home
        self._attr_options = [AUTO, *(overlay.name for overlay in unit.overlays.values())]

    @property
    def current_option(self) -> str:
        """Return the overlay of this unit. One taken from the home is not its own."""
        return self.unit.overlay.name if self.unit.overlay else AUTO

    @property
    def icon(self) -> str | None:
        """Return the icon chosen for the overlay."""
        return self.unit.overlay.icon if self.unit.overlay else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Tell cards how to draw every option, not only the one in place."""
        return {
            "appearance": {
                overlay.name: {"icon": overlay.icon, "color": overlay.color}
                for overlay in self.unit.overlays.values()
            }
        }

    async def async_select_option(self, option: str) -> None:
        """Put an overlay, or take it off with Auto."""
        await self.async_set_overlay(option)

    async def async_set_overlay(
        self, overlay: str, duration: timedelta | None = None, until_next_moment: bool = False
    ) -> None:
        """Put an overlay. Without an end, it lasts what it was configured to."""
        if duration is not None and until_next_moment:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="two_ends")
        if overlay.strip().casefold() == AUTO:
            self._home.async_set_overlay(self.unit, None)
            return
        chosen = self._find(overlay)
        if duration is not None:
            seconds = duration.total_seconds()
        elif until_next_moment:
            seconds = 0
        else:
            seconds = (chosen.minutes or 0) * 60
        self._home.async_set_overlay(self.unit, chosen, seconds or None, until_next_moment)

    async def async_clear_overlay(self, only: str | None = None) -> None:
        """Take the overlay off, or only a given one."""
        if only is None or self._find(only) == self.unit.overlay:
            self._home.async_set_overlay(self.unit, None)

    async def async_correct_moment(self, moment: Moment) -> None:
        """Overrule a wrong time of day."""
        if moment not in self.unit.settings.moments:
            raise ServiceValidationError(
                translation_domain=DOMAIN,
                translation_key="moment_not_used",
                translation_placeholders={"unit": self.unit.name, "moment": moment},
            )
        self._home.async_correct_moment(self.unit, moment)

    def _find(self, name: str) -> Overlay:
        wanted = name.strip().casefold()
        for overlay in self.unit.overlays.values():
            if overlay.name.casefold() == wanted:
                return overlay
        raise ServiceValidationError(
            translation_domain=DOMAIN,
            translation_key="unknown_overlay",
            translation_placeholders={
                "unit": self.unit.name,
                "overlay": name,
                "options": ", ".join(self.options),
            },
        )
