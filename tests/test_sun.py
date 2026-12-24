from datetime import UTC, datetime, timedelta
import itertools

from astral import Observer
from astral.sun import elevation, noon
import pytest

from custom_components.room_state.engine.sun import sun_position

PLACES = [(0.0, 0.0), (-33.0, -70.0), (40.0, 116.0), (69.6, 18.9), (-54.8, -68.3), (-17.7, 178.0)]


@pytest.mark.parametrize(("lat", "lon"), PLACES)
def test_elevation_matches_astral(lat, lon):
    start = datetime(2026, 1, 1, tzinfo=UTC)
    for step in range(0, 366 * 24, 37):
        when = start + timedelta(hours=step)
        expected = elevation(Observer(lat, lon), when, with_refraction=False)
        assert sun_position(when.timestamp(), lat, lon).elevation == pytest.approx(
            expected, abs=0.1
        )


@pytest.mark.parametrize(("lat", "lon"), PLACES)
def test_half_day_counts_every_solar_noon_and_midnight(lat, lon):
    start = datetime(2026, 1, 1, tzinfo=UTC).timestamp()
    seen = [
        sun_position(start + minute * 60, lat, lon).half_day for minute in range(0, 366 * 1440, 7)
    ]
    steps = {b - a for a, b in itertools.pairwise(seen)}
    assert steps == {0, 1}
    assert seen[-1] - seen[0] in (731, 732)


@pytest.mark.parametrize(("lat", "lon"), PLACES)
def test_afternoon_starts_at_solar_noon(lat, lon):
    for month in range(1, 13):
        at_noon = noon(Observer(lat, lon), datetime(2026, month, 15).date()).timestamp()
        assert sun_position(at_noon - 120, lat, lon).rising
        assert not sun_position(at_noon + 120, lat, lon).rising
