import json
import numpy as np
from paper import dist, feeds, levels


def rows(n, below, tie, above=0.0):
    """n (floor=5, ceiling=12, actual) rows: `below` fraction under the floor, `tie` fraction exactly on it."""
    out = []
    for i in range(n):
        f = i / n
        out.append((5, 12, 20 if f >= 0.75 else 2 if f < below else 5 if f < below + tie else 8))
    return out


def test_keeps_25_75_when_consistent_or_small():
    assert levels.fit_levels({"ast": rows(600, 0.10, 0.30)}) == {}          # interval [.10,.40] holds .25
    assert levels.fit_levels({"pts": rows(100, 0.02, 0.05)}) == {}          # clearly off, but only 100 games


def test_moves_floor_to_middle_of_interval_when_clearly_off():
    out = levels.fit_levels({"pts": rows(600, 0.04, 0.10)})                 # P(<lo)=.04, P(<=lo)=.14
    assert out["pts"]["q_lo"] == 0.09 and out["pts"]["q_hi"] == 0.75 and out["pts"]["n"] == 600


def test_fit_uses_the_given_levels():
    a = dist.fit_count(10.0, 4, 15)[0]
    b = dist.fit_count(10.0, 4, 15, 0.10, 0.75)[0]
    assert np.cumsum(b)[3] < np.cumsum(a)[3] or not np.allclose(a, b)       # a floor at the 10th pct fits a different pmf
    assert abs(float((a * np.arange(len(a))).sum()) - 10.0) < 0.3 and abs(float((b * np.arange(len(b))).sum()) - 10.0) < 0.3


def test_feedbook_applies_levels_and_file_roundtrip(tmp_path):
    snap = {1: {"name": "a", "team": "X", "opp": "Y", "pts_mean": 10.0, "pts_lo": 4.0, "pts_hi": 15.0}}
    plain, tuned = feeds.FeedBook(snap), feeds.FeedBook(snap, levels={"pts": (0.10, 0.75)})
    assert not np.allclose(plain.fit(1, "pts")[0], tuned.fit(1, "pts")[0])
    assert levels.load(tmp_path) == {}
    (tmp_path / "inputs").mkdir()
    (tmp_path / "inputs" / "levels.json").write_text(json.dumps({"stats": {"pts": {"q_lo": 0.09, "q_hi": 0.75, "n": 600}}}))
    assert levels.load(tmp_path) == {"pts": (0.09, 0.75)}
