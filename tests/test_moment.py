import pytest

from custom_components.room_state.engine.light import Daylight, LightSource
from custom_components.room_state.engine.moment import (
    Decision,
    Moment,
    MomentTracker,
    Reason,
    RoomRules,
    SunLimits,
    SunOnly,
    Thresholds,
    TrackerState,
    decide,
)
from custom_components.room_state.engine.sun import SunPosition

DAWN, DAY, DUSK, NIGHT = Moment.DAWN, Moment.DAY, Moment.DUSK, Moment.NIGHT
MORNING, AFTERNOON = 0, 1
FULL = RoomRules(Thresholds(day=30, night=10, dawn=5, dusk=40))
PLAIN = RoomRules(Thresholds(day=30, night=10), dawn=False, dusk=False)


def moment(elevation, half, lux, rules=FULL):
    source = LightSource.NONE if lux is None else LightSource.ROOM
    return decide(SunPosition(elevation, half), Daylight(lux, source), rules).moment


@pytest.mark.parametrize(
    ("half", "lux", "full", "plain"),
    [
        (MORNING, 4, NIGHT, NIGHT),
        (MORNING, 5, DAWN, NIGHT),
        (MORNING, 30, DAY, DAY),
        (AFTERNOON, 40, DAY, DAY),
        (AFTERNOON, 39, DUSK, DAY),
        (AFTERNOON, 9, NIGHT, NIGHT),
    ],
)
def test_light_levels(half, lux, full, plain):
    assert moment(0, half, lux) is full
    assert moment(0, half, lux, PLAIN) is plain


def test_sun_overrules_light():
    assert moment(20, AFTERNOON, 0) is DAY  # closed curtains
    assert moment(-7, MORNING, 9999) is NIGHT


def test_no_night_with_the_sun_up():
    assert moment(16, MORNING, 0) is DAWN
    assert moment(16, AFTERNOON, 0) is DUSK
    assert moment(16, MORNING, 0, PLAIN) is DAY
    assert moment(15, AFTERNOON, 0) is NIGHT


def test_limits_come_down_when_the_sun_stays_low():
    dark = Daylight(0, LightSource.ROOM)
    assert decide(SunPosition(6, MORNING, 8), dark, FULL).moment is DAY
    assert decide(SunPosition(5, MORNING, 8), dark, FULL).moment is DAWN
    assert decide(SunPosition(4, MORNING, 8), dark, FULL).moment is NIGHT


@pytest.mark.parametrize("rules", [FULL, RoomRules()])
def test_without_light_the_sun_decides(rules):
    assert moment(0, MORNING, None, rules) is DAY
    assert moment(-2, MORNING, None, rules) is DAWN
    assert moment(-2, AFTERNOON, None, rules) is DUSK
    assert moment(-4, AFTERNOON, None, rules) is NIGHT


@pytest.mark.parametrize(
    "build",
    [
        lambda: Thresholds(day=4, night=4, dawn=4),
        lambda: Thresholds(day=4, night=4, dusk=4),
        lambda: Thresholds(day=-1, night=0),
        lambda: SunLimits(high=12),
        lambda: SunOnly(day=-5),
        lambda: RoomRules(Thresholds(day=30, night=10, dusk=40)),
        lambda: RoomRules(Thresholds(day=30, night=10, dawn=5)),
    ],
)
def test_impossible_settings_are_rejected(build):
    with pytest.raises(ValueError, match=r".+"):
        build()


def feed(tracker, half, steps, start=0, solid=True):
    """Feed one decision per minute and return the moment after each."""
    return [
        tracker.update(start + i * 60, half, Decision(m, Reason.ROOM_LIGHT, solid))
        for i, m in enumerate(steps)
    ]


def test_first_update_is_immediate():
    assert feed(MomentTracker(), MORNING, [DAWN]) == [DAWN]


def test_change_has_to_last():
    tracker = MomentTracker()
    assert feed(tracker, MORNING, [NIGHT, DAWN, DAWN, NIGHT, DAWN, DAWN, DAWN, DAWN]) == [
        NIGHT, NIGHT, NIGHT, NIGHT, NIGHT, NIGHT, NIGHT, DAWN,
    ]  # fmt: skip


def test_never_goes_back_within_half_a_day():
    tracker = MomentTracker()
    assert set(feed(tracker, MORNING, [DAY, *[DAWN] * 10, *[NIGHT] * 10])) == {DAY}


def test_hovering_between_two_steps_still_moves():
    tracker = MomentTracker()
    assert feed(tracker, AFTERNOON, [DAY, DUSK, NIGHT, DUSK, NIGHT])[-1] is DUSK


def test_new_half_day_can_change_sequence():
    tracker = MomentTracker()
    feed(tracker, AFTERNOON, [DUSK])  # polar summer: no night
    assert feed(tracker, AFTERNOON + 1, [DAWN] * 4, start=600)[-1] is DAWN


def test_guess_is_taken_back_when_the_sensor_returns():
    tracker = MomentTracker()
    feed(tracker, MORNING, [NIGHT])
    assert feed(tracker, MORNING, [DAY] * 4, start=60, solid=False)[-1] is DAY
    assert feed(tracker, MORNING, [DAWN] * 4, start=600)[-1] is DAWN


def test_old_state_is_dropped():
    tracker = MomentTracker(state=TrackerState(DAY, MORNING, 2))
    assert feed(tracker, MORNING + 5, [NIGHT]) == [NIGHT]


def test_correction_lasts_until_the_rules_move_on():
    tracker = MomentTracker()
    feed(tracker, AFTERNOON, [DUSK])
    tracker.correct(DAY, Decision(DUSK, Reason.ROOM_LIGHT))
    assert set(feed(tracker, AFTERNOON, [DUSK] * 30, start=60)) == {DAY}
    restored = MomentTracker(state=tracker.state)
    assert set(feed(restored, AFTERNOON, [DUSK] * 5, start=3000)) == {DAY}
    assert feed(restored, AFTERNOON, [NIGHT] * 4, start=6000)[-1] is NIGHT


def test_correction_can_go_back():
    tracker = MomentTracker()
    feed(tracker, MORNING, [DAY])
    tracker.correct(DAWN, Decision(DAY, Reason.ROOM_LIGHT))
    assert tracker.moment is DAWN
    assert set(feed(tracker, MORNING, [DAY] * 10, start=60)) == {DAWN}
    assert feed(tracker, AFTERNOON, [DAY] * 10, start=900)[-1] is DAWN


def test_nothing_to_correct_yet():
    with pytest.raises(RuntimeError):
        MomentTracker().correct(DAY, Decision(DAY, Reason.SUN_HIGH))
