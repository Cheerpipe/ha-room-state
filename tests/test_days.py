"""Whole days, minute by minute, with computed light."""

from datetime import UTC, datetime
import itertools
import math

import pytest

from custom_components.room_state.engine.light import (
    Combine,
    Lamps,
    SensorFilter,
    SensorReading,
    room_daylight,
)
from custom_components.room_state.engine.moment import (
    Moment,
    MomentTracker,
    RoomRules,
    Thresholds,
    decide,
)
from custom_components.room_state.engine.sun import sun_position

DAWN, DAY, DUSK, NIGHT = Moment.DAWN, Moment.DAY, Moment.DUSK, Moment.NIGHT
RULES = RoomRules(Thresholds(day=30, night=5, dawn=5, dusk=30))
RATIO = 0.01
CLEAR_SKY = [
    (-18, 0.001),
    (-12, 0.01),
    (-6, 3.4),
    (0, 400),
    (5, 4e3),
    (10, 9e3),
    (20, 25e3),
    (90, 12e4),
]
TEMPERATE = {
    "quito": (-0.2, -78.5),
    "cape_town": (-33.9, 18.4),
    "madrid": (40.4, -3.7),
    "sydney": (-33.9, 151.2),
    "punta arenas": (-53.2, -70.9),
}


def outside(elevation, sky=1.0):
    if elevation <= -18:
        return 0.0
    for (a, x), (b, y) in itertools.pairwise(CLEAR_SKY):
        if elevation <= b:
            return sky * math.exp(
                math.log(x) + (math.log(y) - math.log(x)) * (elevation - a) / (b - a)
            )
    return sky * CLEAR_SKY[-1][1]


def start_of(place, month):
    """Return a solar midnight, give or take a few minutes."""
    return datetime(2026, month, 20, tzinfo=UTC).timestamp() - place[1] / 15 * 3600 + 1200


class Scene:
    """What surrounds the sensors in one minute."""

    def __init__(self, lux, exterior):
        self.lux, self.exterior, self.lit = lux, exterior, False


def run(place, month, *, sky=1.0, rules=RULES, change=None, restart_at=None, down_for=0, days=1):
    """Return the moments in order, each with its first minute."""
    start = start_of(place, month)
    tracker, light = MomentTracker(), SensorFilter()
    lamps = Lamps()
    history = []
    for minute in range(days * 1440 - 40):
        now = start + minute * 60
        sun = sun_position(now, *place)
        exterior = outside(sun.elevation, sky)
        scene = Scene(exterior * RATIO, exterior)
        if change:
            change(minute, scene)
        if scene.lit != lamps.lit:
            lamps = Lamps(scene.lit, now - 30)
        if restart_at is not None and restart_at <= minute < restart_at + down_for:
            continue
        if restart_at is not None and minute == restart_at + down_for:
            tracker = MomentTracker(state=tracker.state)
            light = SensorFilter(light.state)
        result = light.update(
            now,
            sun.half_day,
            SensorReading(scene.lux, now),
            lamps,
            scene.exterior,
            dark_out=sun.elevation <= rules.limits.low,
            twilight=sun.elevation < rules.limits.high,
            useful_lux=5,
        )
        daylight = room_daylight([result], Combine.MEDIAN, answering=scene.lux is not None)
        moment = tracker.update(now, sun.half_day, decide(sun, daylight, rules))
        if not history or history[-1][1] is not moment:
            history.append((minute, moment))
    return history


def moments(history):
    return [moment for _, moment in history]


@pytest.mark.parametrize("sky", [1.0, 0.05])
@pytest.mark.parametrize("month", [3, 6, 9, 12])
@pytest.mark.parametrize("place", TEMPERATE.values(), ids=TEMPERATE)
def test_every_day_goes_through_the_whole_cycle_once(place, month, sky):
    assert moments(run(place, month, sky=sky)) == [NIGHT, DAWN, DAY, DUSK, NIGHT]
    plain = RoomRules(Thresholds(day=30, night=5), dawn=False, dusk=False)
    assert moments(run(place, month, sky=sky, rules=plain)) == [NIGHT, DAY, NIGHT]
    assert moments(run(place, month, sky=sky, rules=RoomRules())) == [NIGHT, DAWN, DAY, DUSK, NIGHT]


def test_polar_days():
    tromso = (69.6, 18.9)
    assert moments(run(tromso, 12)) == [NIGHT]
    assert NIGHT not in moments(run(tromso, 6, days=3))[1:]
    assert moments(run((59.9, 10.7), 12, sky=0.05)) == [NIGHT, DAWN, DAY, DUSK, NIGHT]


def close(history, expected, minutes=20):
    """Tell whether both days went the same way at about the same time."""
    return moments(history) == moments(expected) and all(
        abs(a - b) <= minutes for (a, _), (b, _) in zip(history, expected, strict=True)
    )


def lamp(lux, is_lit, has_exterior):
    def change(minute, scene):
        scene.lit = is_lit(minute)
        scene.lux += lux * scene.lit
        if not has_exterior:
            scene.exterior = None

    return change


@pytest.mark.parametrize("has_exterior", [True, False])
@pytest.mark.parametrize("lux", [2, 25, 300])
@pytest.mark.parametrize(
    "is_lit",
    [
        pytest.param(lambda minute: minute % 50 < 20, id="now and then"),
        pytest.param(lambda minute: 200 < minute < 600, id="all morning"),
        pytest.param(lambda minute: minute > 1000, id="from the afternoon on"),
    ],
)
def test_lamps_change_nothing(lux, is_lit, has_exterior):
    place = TEMPERATE["cape_town"]
    assert close(run(place, 6, change=lamp(lux, is_lit, has_exterior)), run(place, 6))


def test_restart_at_any_minute_ends_the_same():
    place = TEMPERATE["madrid"]
    expected = moments(run(place, 9))
    for minute in range(1, 1400, 7):
        assert moments(run(place, 9, restart_at=minute)) == expected


@pytest.mark.parametrize("down_for", [5, 45, 180])
def test_being_down_while_the_light_changes_is_made_up_for(down_for):
    """Four minutes after coming back, it is where it would have been."""
    place = TEMPERATE["madrid"]

    def at(history, minute):
        return [moment for start, moment in history if start <= minute][-1]

    expected = run(place, 9)
    for change, _ in expected[1:]:
        for before in (1, down_for // 2, down_for - 1):
            stop = change - before
            back = stop + down_for
            history = run(place, 9, restart_at=stop, down_for=down_for)
            assert at(history, back + 4) in (at(expected, back + 4), at(expected, back))
            assert moments(history)[-1] is NIGHT


@pytest.mark.parametrize("has_exterior", [True, False])
@pytest.mark.parametrize("lost_from", [0, 300, 700, 1000])
def test_losing_the_sensors_does_not_stop_the_day(lost_from, has_exterior):
    def lost(minute, scene):
        if minute >= lost_from:
            scene.lux = None
            scene.exterior = scene.exterior if has_exterior else None

    history = run(TEMPERATE["quito"], 3, change=lost)
    assert moments(history) == [NIGHT, DAWN, DAY, DUSK, NIGHT]


@pytest.mark.parametrize("month", [3, 6, 9, 12])
@pytest.mark.parametrize("place", TEMPERATE.values(), ids=TEMPERATE)
def test_sensors_stuck_at_noon_do_not_hold_back_the_night(place, month):
    def stuck(minute, scene):
        if minute >= 700:
            scene.lux, scene.exterior = 500, 50_000

    minute, moment = run(place, month, change=stuck)[-1]
    assert moment is NIGHT
    confirmed = start_of(place, month) + (minute - 4) * 60
    assert sun_position(confirmed, *place).elevation > RULES.limits.low


def test_rooms_that_face_away_from_the_sun_go_their_own_way():
    """Half an hour before sunset one room is at night and the other at day."""
    place = TEMPERATE["cape_town"]

    def shaded(_minute, scene):
        scene.lux /= 20

    sunny, dark = run(place, 12), run(place, 12, change=shaded)
    assert moments(sunny) == moments(dark) == [NIGHT, DAWN, DAY, DUSK, NIGHT]
    assert dark[-1][0] < sunny[-2][0], "night in one before dusk in the other"


def test_closed_curtains_stay_day():
    def curtains(minute, scene):
        scene.lux = 0 if 600 < minute < 900 else scene.lux

    assert run(TEMPERATE["cape_town"], 12, change=curtains) == run(TEMPERATE["cape_town"], 12)
