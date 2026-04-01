from app.beat import map_image_intervals


def test_map_intervals_with_fallback_grid() -> None:
    intervals = map_image_intervals(3, [], 60)
    assert len(intervals) == 3
    assert intervals[0] == (0.0, 20.0)
    assert intervals[-1] == (40.0, 60.0)


def test_map_intervals_with_beats() -> None:
    intervals = map_image_intervals(3, [0, 5, 10, 15], 60)
    assert intervals[0] == (0.0, 5.0)
    assert intervals[1] == (5.0, 10.0)
    assert intervals[2] == (10.0, 60.0)
