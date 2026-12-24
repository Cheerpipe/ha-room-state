"""Tell people about the light sensors that need their attention."""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from typing import Final

from homeassistant.core import CoreState, HomeAssistant, callback
from homeassistant.helpers import issue_registry as ir

from .const import DOMAIN

MISSING: Final = "light_sensor_missing"
NOT_RESPONDING: Final = "light_sensor_not_responding"
_ALL: Final = (MISSING, NOT_RESPONDING)

MISSING_SECONDS: Final = 5 * 60
"""Entities can be gone for a moment, such as while their integration reloads."""

SILENT_HOURS: Final = 24
"""Shorter cuts are normal, and the time of day is worked out without the sensor."""


class SensorWatch:
    """Follows the light sensors without a reading, and raises a repair if it lasts."""

    def __init__(
        self,
        hass: HomeAssistant,
        entry_id: str,
        used_by: Mapping[str, Iterable[str]],
        silent_for: Mapping[str, float],
        now: float,
    ) -> None:
        """Watch the sensors, given the names of the units that use each one.

        Silent for is what dump returned before the restart.
        """
        self._hass = hass
        self._entry_id = entry_id
        self._used_by = {sensor: ", ".join(names) for sensor, names in used_by.items()}
        self._silent_since = {
            sensor: now - seconds for sensor, seconds in silent_for.items() if sensor in used_by
        }
        self._missing_since: dict[str, float] = {}

    @property
    def silent(self) -> set[str]:
        """The sensors that have no reading right now."""
        return set(self._silent_since)

    def dump(self, now: float) -> dict[str, float]:
        """Return for how long each sensor has been silent.

        Not since when, so that the time Home Assistant is off does not count.
        """
        return {sensor: now - since for sensor, since in self._silent_since.items()}

    @callback
    def async_forget_unused(self) -> None:
        """Take back the repairs of sensors that are no longer in use."""
        valid = {_issue_id(key, sensor) for sensor in self._used_by for key in _ALL}
        for domain, issue_id in list(ir.async_get(self._hass).issues):
            if domain == DOMAIN and issue_id not in valid:
                ir.async_delete_issue(self._hass, domain, issue_id)

    @callback
    def async_update(self, now: float, answering: Iterable[str]) -> None:
        """Take in which sensors have a reading."""
        answering = set(answering)
        for sensor in self._used_by:
            if sensor in answering:
                self._silent_since.pop(sensor, None)
                self._missing_since.pop(sensor, None)
                self._async_solve(sensor, *_ALL)
            else:
                self._silent_since.setdefault(sensor, now)
                if self._hass.state is CoreState.running:
                    self._async_check(sensor, now)

    @callback
    def _async_check(self, sensor: str, now: float) -> None:
        """Raise the repair that applies to a silent sensor, if it is time."""
        state = self._hass.states.get(sensor)
        if state is None:
            self._async_solve(sensor, NOT_RESPONDING)
            if now - self._missing_since.setdefault(sensor, now) >= MISSING_SECONDS:
                self._async_raise(MISSING, sensor, {})
            return
        self._missing_since.pop(sensor, None)
        self._async_solve(sensor, MISSING)
        if now - self._silent_since[sensor] >= SILENT_HOURS * 3600:
            self._async_raise(
                NOT_RESPONDING, sensor, {"name": state.name, "hours": str(SILENT_HOURS)}
            )

    @callback
    def _async_raise(self, key: str, sensor: str, placeholders: dict[str, str]) -> None:
        ir.async_create_issue(
            self._hass,
            DOMAIN,
            _issue_id(key, sensor),
            config_entry_id=self._entry_id,
            is_fixable=False,
            severity=ir.IssueSeverity.WARNING,
            translation_key=key,
            translation_placeholders={
                "entity_id": sensor,
                "used_by": self._used_by[sensor],
                **placeholders,
            },
        )

    @callback
    def _async_solve(self, sensor: str, *keys: str) -> None:
        for key in keys:
            ir.async_delete_issue(self._hass, DOMAIN, _issue_id(key, sensor))


def _issue_id(key: str, sensor: str) -> str:
    return f"{key}_{sensor}"
