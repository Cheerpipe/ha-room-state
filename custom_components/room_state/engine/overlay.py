"""What a person or an automation puts on top of the time of day."""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from enum import StrEnum

from .moment import Moment

AUTO = "auto"
"""No overlay: the time of day shows."""

_WITHOUT = {Moment.DAWN: Moment.NIGHT, Moment.DUSK: Moment.DAY}
"""What a room that does not use a moment is at in the meantime."""


class Source(StrEnum):
    """Where the state of a room comes from."""

    ROOM = "room"
    HOME = "home"
    MOMENT = "moment"


@dataclass(frozen=True, slots=True)
class Overlay:
    """A mode that can be put on top. A pinned moment has the moment as its id."""

    id: str
    name: str
    icon: str | None = None
    minutes: float | None = None
    """How long it lasts unless told otherwise, None for as long as it takes."""

    color: str | None = None
    """How cards paint it, as #rrggbb. None leaves it to the card."""


@dataclass(frozen=True, slots=True)
class ActiveOverlay:
    """The overlay in place, and what ends it by itself."""

    id: str
    until: float | None = None
    until_next_moment: bool = False

    def is_over(self, now: float, moment_changed: bool) -> bool:
        """Tell whether it is time to remove it."""
        if self.until is not None and now >= self.until:
            return True
        return self.until_next_moment and moment_changed


def pinned_moments(moments: Iterable[Moment], colors: Mapping[Moment, str]) -> list[Overlay]:
    """Return the overlays that hold a moment by hand."""
    return [Overlay(moment.value, moment.value, color=colors.get(moment)) for moment in moments]


def inherited(overlay: Overlay, own: dict[str, Overlay]) -> Overlay:
    """Return the overlay of the home as a room shows it.

    The home may be pinned to a moment that the room does not use.
    """
    if overlay.id in own:
        return overlay
    return own[_WITHOUT[Moment(overlay.id)]]
