import pytest

from custom_components.room_state.engine.light import (
    Combine,
    Daylight,
    FilterState,
    Lamps,
    LightSource,
    SensorFilter,
    SensorReading,
    combine,
    exterior_daylight,
    room_daylight,
)

NO_OUTSIDE = Daylight(None, LightSource.NONE)


class Room:
    """One sensor, fed minute by minute."""

    def __init__(self, exterior=True, state=None):
        self.filter = SensorFilter(state)
        self.has_exterior = exterior
        self.now = 10_000.0
        self.lamps = Lamps()
        self.half_day = 0

    def switch(self, lit):
        self.lamps = Lamps(lit, self.now)

    def see(self, lux, exterior=None, minutes=1, dark_out=False, reports=True):
        for _ in range(minutes):
            self.now += 60
            result = self.filter.update(
                self.now,
                self.half_day,
                SensorReading(lux, self.now if reports else 0),
                self.lamps,
                exterior if self.has_exterior else None,
                dark_out=dark_out,
                twilight=True,
                useful_lux=5,
            )
        return result


@pytest.mark.parametrize("exterior", [True, False])
def test_reading_counts_as_is_with_lamps_off(exterior):
    assert Room(exterior).see(20, 1000) == (20, True)


@pytest.mark.parametrize("lamp", [3, 40, 900])
def test_with_a_lamp_on_daylight_follows_the_exterior(lamp):
    room = Room()
    room.see(20, 1000, minutes=5)
    room.switch(True)
    room.see(20 + lamp, 1000, minutes=5)
    lux, measured = room.see(10 + lamp, 500)
    assert not measured
    assert lux == pytest.approx(10)


@pytest.mark.parametrize("lamp", [3, 40, 900])
def test_without_exterior_the_jump_of_the_lamp_is_taken_off(lamp):
    room = Room(exterior=False)
    room.see(20)
    room.switch(True)
    room.see(20 + lamp, minutes=3)
    assert room.see(8 + lamp) == (8, False)
    room.switch(False)
    room.see(8, minutes=2)
    assert room.see(7) == (7, True)


@pytest.mark.parametrize("exterior", [True, False])
def test_lamp_that_does_not_reach_the_sensor_changes_nothing(exterior):
    room = Room(exterior)
    room.see(20, 1000)
    room.switch(True)
    room.see(20, 1000, minutes=3)
    assert room.see(16, 1000) == (16, True)


def test_lamp_on_since_before_dawn():
    room = Room(exterior=False)
    room.switch(True)
    room.see(40, dark_out=True, minutes=10)
    assert room.see(47) == (7, False)


def test_unknown_lamp_without_exterior_cannot_be_told_apart():
    room = Room(exterior=False)
    room.lamps = Lamps(True)
    assert room.see(40) == (None, False)


def test_slow_sensor_keeps_the_daylight_from_before_the_lamp():
    room = Room(exterior=False)
    room.see(20)
    room.switch(True)
    assert room.see(20, reports=False, minutes=3) == (20, False)
    assert room.see(60)[0] == 20
    assert room.see(55)[0] == 15


@pytest.mark.parametrize("exterior", [True, False])
def test_lamp_that_tells_late_is_still_left_out(exterior):
    room = Room(exterior)
    room.see(20, 1000, minutes=5)
    room.see(80, 1000)
    room.lamps = Lamps(True, room.now + 5)
    assert room.see(80, 1000, minutes=5)[0] == pytest.approx(20)


def learnt(relation):
    return FilterState(at=9_990, usual={0: relation, 1: relation}, days={0: 3, 1: 3})


def test_reading_far_over_what_the_exterior_allows_is_noise():
    room = Room(state=learnt(0.02))
    assert room.see(59, 1000) == (59, True)
    assert room.see(61, 1000) == (20, False)
    assert room.see(500, 10) == (0.2, False)


def test_one_odd_day_is_not_enough_to_doubt_a_sensor():
    room = Room()
    room.see(20, 5000, minutes=60)
    room.half_day = 2
    assert room.see(20, 1000) == (20, True)


def test_a_light_that_keeps_switching_does_not_hide_the_daylight():
    room = Room(state=learnt(0.001))
    room.filter.state.days = {}
    room.see(20, 1000)
    for lit in [True, False] * 5:
        room.switch(lit)
        assert room.see(20, 1000)[0] == 20


def quiet(room, lux, exterior, minutes=1):
    """The sensor goes on showing what it said last."""
    room.now += 60 * minutes
    return room.filter.update(
        room.now,
        room.half_day,
        SensorReading(lux, room.said),
        room.lamps,
        exterior,
        dark_out=False,
        twilight=True,
        useful_lux=5,
    )


@pytest.fixture
def went_quiet():
    room = Room()
    room.half_day = 1
    room.see(9, 2000)
    room.said = room.now
    return room


def test_old_reading_falls_with_the_exterior(went_quiet):
    assert quiet(went_quiet, 9, 1200, 15) == (9, True)
    assert quiet(went_quiet, 9, 800) == (pytest.approx(3.6), False)
    assert quiet(went_quiet, 9, 200) == (pytest.approx(0.9), False)
    assert went_quiet.see(2, 200) == (2, True)


def test_recent_reading_is_believed_over_the_exterior(went_quiet):
    assert quiet(went_quiet, 9, 200, 14) == (9, True)


def test_old_reading_does_not_rise_with_the_exterior(went_quiet):
    assert quiet(went_quiet, 9, 9000, 60) == (9, True)


def test_old_reading_with_a_lamp_on_is_left_to_the_lamps(went_quiet):
    went_quiet.lamps = Lamps(True, went_quiet.now)
    assert quiet(went_quiet, 9, 200, 60)[0] <= 9


def test_old_reading_does_not_change_what_the_room_usually_gets(went_quiet):
    before = went_quiet.filter.state.relation
    quiet(went_quiet, 9, 400, 30)
    assert went_quiet.filter.state.relation == pytest.approx(before)


def test_exterior_that_was_dark_says_nothing_about_an_old_reading():
    room = Room()
    room.see(9, 0)
    room.said = room.now
    assert quiet(room, 9, 0, 60) == (9, True)


def test_missing_sensor_is_replaced():
    assert Room(state=learnt(0.02)).see(None, 1000) == (20, False)
    assert Room().see(None, 1000) == (None, False)
    assert Room(exterior=False, state=learnt(0.02)).see(None) == (None, False)


def test_usual_relation_is_learnt_for_each_half_of_the_day():
    room = Room()
    room.see(20, 1000, minutes=60)
    room.half_day = 1
    room.see(50, 1000, minutes=60)
    room.half_day = 2
    room.see(20, 1000)
    assert room.filter.state.usual == pytest.approx({0: 0.02, 1: 0.05})


def test_an_hour_of_noise_does_not_spoil_the_usual_relation():
    room = Room()
    room.see(20, 1000, minutes=90)
    room.see(300, 1000, minutes=60)
    room.half_day = 1
    room.see(20, 1000)
    assert room.filter.state.usual[0] == pytest.approx(0.02)


def test_moved_sensor_gets_a_new_relation_within_days():
    room = Room(state=learnt(0.01))
    for _ in range(12):
        room.see(100, 1000, minutes=60)
        room.half_day += 1
    assert room.see(100, 1000) == (100, True)


@pytest.mark.parametrize(
    ("results", "answering", "expected"),
    [
        ([(12, True), (None, False)], True, Daylight(12, LightSource.ROOM)),
        ([(12, True), (4, False)], True, Daylight(8, LightSource.ESTIMATED)),
        ([(4, False)], False, Daylight(4, LightSource.ESTIMATED, degraded=True)),
        ([(None, False)], True, Daylight(None, LightSource.NONE, degraded=True)),
    ],
)
def test_several_sensors(results, answering, expected):
    assert room_daylight(results, Combine.MEDIAN, answering=answering) == expected


def test_exterior():
    assert exterior_daylight([], Combine.MEDIAN) == NO_OUTSIDE
    assert exterior_daylight([None], Combine.MEDIAN).degraded
    assert exterior_daylight([None, 10, 30], Combine.MAX).lux == 30


@pytest.mark.parametrize(
    ("how", "value"), [(Combine.MEDIAN, 3), (Combine.MAX, 9), (Combine.MIN, 1)]
)
def test_combine(how, value):
    assert combine([9, None, 1, 3], how) == value
