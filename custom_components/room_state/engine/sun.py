"""Position of the sun, precise enough to tell day from night."""

from __future__ import annotations

from dataclasses import dataclass
import math

SECONDS_PER_DAY = 86400
_J2000_UNIX_DAYS = 10957.5


@dataclass(frozen=True, slots=True)
class SunPosition:
    """Where the sun is at one instant."""

    elevation: float
    """Degrees above the horizon, without refraction."""

    half_day: int
    """Counter that grows by one at every solar midnight and solar noon."""

    noon_elevation: float = 90
    """Highest elevation the sun reaches that day."""

    @property
    def rising(self) -> bool:
        """Whether it is between solar midnight and solar noon."""
        return self.half_day % 2 == 0


def sun_position(timestamp: float, latitude: float, longitude: float) -> SunPosition:
    """Return the position of the sun, from the low precision almanac formulas."""
    unix_days = timestamp / SECONDS_PER_DAY
    days = unix_days - _J2000_UNIX_DAYS

    anomaly = math.radians((357.529 + 0.98560028 * days) % 360)
    mean_longitude = 280.459 + 0.98564736 * days
    ecliptic = math.radians(
        mean_longitude + 1.915 * math.sin(anomaly) + 0.020 * math.sin(2 * anomaly)
    )
    obliquity = math.radians(23.439 - 0.00000036 * days)
    declination = math.asin(math.sin(obliquity) * math.sin(ecliptic))
    right_ascension = math.atan2(math.cos(obliquity) * math.sin(ecliptic), math.cos(ecliptic))

    sidereal = math.radians((280.46061837 + 360.98564736629 * days + longitude) % 360)
    # From -pi at solar midnight to 0 at solar noon to pi at the next midnight.
    hour_angle = (sidereal - right_ascension + math.pi) % math.tau - math.pi

    lat = math.radians(latitude)
    sine = math.sin(lat) * math.sin(declination) + math.cos(lat) * math.cos(declination) * math.cos(
        hour_angle
    )

    fraction = (hour_angle + math.pi) / math.tau
    solar_day = round(unix_days + longitude / 360 - fraction)
    return SunPosition(
        elevation=math.degrees(math.asin(max(-1.0, min(1.0, sine)))),
        half_day=2 * solar_day + (hour_angle >= 0),
        noon_elevation=90 - abs(latitude - math.degrees(declination)),
    )
