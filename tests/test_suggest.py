"""Levels suggested from what the sensors of a room recorded."""

import math

import pytest

from custom_components.room_state.engine.light import Lamps
from custom_components.room_state.engine.moment import Moment, RoomRules, SunLimits, Thresholds
from custom_components.room_state.engine.suggest import (
    Need,
    Recording,
    SuggestError,
    Track,
    replay,
    round_lux,
    suggest_levels,
    usual_starts,
)
from custom_components.room_state.engine.sun import sun_position

from .test_days import RATIO, TEMPERATE, outside, start_of

PLACE = TEMPERATE["cape_town"]
NIGHT_LAMP = 200


def record(days=6, *, month=3, exterior=True, share=RATIO, change=None, step=0.0, lamp=None):
    """Record a room for some days. Change gets the day, the sun and the light."""
    start = start_of(PLACE, month)
    outdoor, indoor, lamps = [], [], [(start, Lamps())]
    for minute in range(days * 1440):
        now = start + minute * 60
        sun = sun_position(now, *PLACE)
        light = outside(sun.elevation, 1.0)
        lux = light * share
        if change:
            lux = change(minute // 1440, sun, lux)
        lit = bool(lamp and lamp(sun))
        if lit != lamps[-1][1].lit:
            lamps.append((now, Lamps(lit, now)))
        if lux is not None:
            lux += NIGHT_LAMP * lit
            lux = round(lux / step) * step if step else lux
        outdoor.append((now, light))
        indoor.append((now, lux))
    return Recording(
        start,
        start + days * 86400,
        exterior=[Track(outdoor)] if exterior else [],
        sensors={"sensor": Track(indoor)},
        lamps=Track(lamps),
    )


def samples_of(recording):
    return replay(recording, *PLACE, SunLimits())


def levels(recording, need=Need.NORMAL):
    return suggest_levels(samples_of(recording), need)


def light_at(height):
    return outside(height, 1.0) * RATIO


def test_levels_are_what_the_sensor_reads_at_those_sun_heights():
    low, high = levels(record())
    assert low == pytest.approx(light_at(2), rel=0.1)
    assert high == pytest.approx(light_at(6), rel=0.1)


def test_levels_follow_the_scale_of_the_sensor():
    low, high = levels(record())
    dim_low, dim_high = levels(record(share=RATIO / 10))
    assert (dim_low * 10, dim_high * 10) == pytest.approx((low, high), rel=0.06)


def test_needing_more_light_raises_the_levels():
    samples = samples_of(record())
    lows, highs = zip(*(suggest_levels(samples, need) for need in Need), strict=True)
    assert sorted(lows) == list(lows)
    assert sorted(highs) == list(highs)
    assert suggest_levels(samples, Need.NORMAL, outdoors=True)[1] < highs[1]


def test_rooms_that_face_away_still_differ():
    """The levels come from both halves of the day, not from each one."""

    def faces(west):
        return lambda _day, sun, lux: lux * (3 if sun.rising is not west else 1 / 3)

    nights = []
    for west in (True, False):
        samples = samples_of(record(change=faces(west)))
        low, high = suggest_levels(samples, Need.NORMAL)
        starts = usual_starts(samples, RoomRules(Thresholds(high, low, low, high)), 180)
        nights.append(starts[Moment.NIGHT][-1])
    assert nights[0] - nights[1] > 15 * 60


@pytest.mark.parametrize(("exterior", "error"), [(True, 0.1), (False, 0.35)])
def test_lamps_do_not_count(exterior, error):
    """Without an exterior sensor, what a lamp adds is only known to a point."""

    def lamp(sun):
        return not sun.rising and -20 < sun.elevation < 8

    assert levels(record(lamp=lamp, exterior=exterior)) == pytest.approx(
        levels(record()), rel=error
    )


@pytest.mark.parametrize("noise", [None, 0.0, 5000.0])
def test_a_couple_of_odd_days_do_not_count(noise):
    def odd(day, _sun, lux):
        return noise if day in (1, 4) else lux

    assert levels(record(days=8, change=odd)) == pytest.approx(levels(record(days=8)), rel=0.1)


def test_coarse_sensor_gets_levels_it_can_tell_apart():
    step = 25
    low, high = levels(record(step=step))
    assert low >= step
    assert high - low >= step


@pytest.mark.parametrize(
    ("recording", "key"),
    [
        (Recording(0, 86400 * 5), "not_enough_history"),
        (record(days=2), "not_enough_history"),
        (record(change=lambda *_: None, exterior=False), "not_enough_history"),
        (record(change=lambda *_: 0.0), "not_enough_history"),
        (record(change=lambda *_: 50.0, exterior=False), "light_not_clear"),
    ],
    ids=["nothing", "two days", "unavailable", "dead", "stuck"],
)
def test_nothing_to_suggest(recording, key):
    with pytest.raises(SuggestError) as err:
        levels(recording)
    assert err.value.key == key


def test_room_without_sensors_goes_by_the_exterior():
    recording = record()
    alone = Recording(recording.start, recording.end, exterior=recording.exterior)
    assert levels(alone)[0] == pytest.approx(outside(2, 1.0), rel=0.1)


def test_usual_starts_leaves_out_how_the_recording_began():
    samples = samples_of(record(days=4))
    low, high = suggest_levels(samples, Need.NORMAL)
    starts = usual_starts(samples, RoomRules(Thresholds(high, low, low, high)), 180)
    assert {moment: len(times) for moment, times in starts.items()} == dict.fromkeys(Moment, 4)


@pytest.mark.parametrize(
    ("lux", "rounded"), [(0, 0), (0.1234, 0.12), (3.456, 3.5), (12.6, 13), (1234, 1200)]
)
def test_round_lux(lux, rounded):
    assert math.isclose(round_lux(lux), rounded)
