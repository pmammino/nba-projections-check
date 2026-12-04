"""Where the published floor and ceiling REALLY sit.

RotoWire calls them the 25th and 75th percentile, and dist.py fits to that. Measured on graded games, the
ceiling is right for every stat but the floor is not for the high-volume ones: points, rebounds, FG made and FG
attempted finish below the floor 4-5% of the time and at or below it 9-16%, so the floor is closer to the 10th
percentile than the 25th. Fitting to a floor that is too low as if it were the 25th percentile fattens the low
tail and makes unders look cheaper than they are.

This module measures it from the repo's own graded history and gives the fitter the levels to use. For each stat,
over every graded player-game (who played):

    P(actual <  floor) <= q_lo <= P(actual <= floor)      (and the mirror for the ceiling)

so the floor's true level lies in that interval. The published 25th/75th is kept whenever it is inside the interval
(widened by sampling error), which is the case for most stats and always for small samples. Only when it is clearly
outside is the level moved, to the middle of the interval. Held-out days score better with the measured level than
with 25/75 on every stat that moved (points, rebounds, FG made, FG attempted).

The levels depend only on the raw feed and the actuals, never on our own prices, so refitting cannot feed back on
itself. Stored in inputs/levels.json on the data branch; absent means 25/75 everywhere.
"""

from __future__ import annotations

import json
import math
from datetime import datetime, timezone
from pathlib import Path

DEFAULT = (0.25, 0.75)
MIN_GAMES = 300         # a stat with fewer graded player-games keeps 25/75
Z = 1.96


def path(root) -> Path:
    return Path(root) / "inputs" / "levels.json"


def load(root) -> dict:
    """{stat: (q_lo, q_hi)} for the stats that differ from 25/75 (empty if nothing measured yet)."""
    try:
        data = json.loads(path(root).read_text())
        return {s: (float(v["q_lo"]), float(v["q_hi"])) for s, v in data.get("stats", {}).items()}
    except (OSError, ValueError, KeyError, TypeError):
        return {}


def _level(target, below, upto, n):
    """The level for one end: `target` unless it is clearly outside [below, upto]."""
    se = Z * math.sqrt(max(below * (1 - below), 0.0025) / n)
    if below - se <= target <= upto + se:
        return target
    return (below + upto) / 2


def fit_levels(samples, min_games=MIN_GAMES) -> dict:
    """samples: {stat: [(lo, hi, actual), ...]} -> {stat: {q_lo, q_hi, n}} for stats that moved."""
    out = {}
    for stat, rows in samples.items():
        n = len(rows)
        if n < min_games:
            continue
        p = lambda f: sum(1 for r in rows if f(r)) / n  # noqa: E731
        q_lo = _level(DEFAULT[0], p(lambda r: r[2] < r[0]), p(lambda r: r[2] <= r[0]), n)
        q_hi = _level(DEFAULT[1], p(lambda r: r[2] < r[1]), p(lambda r: r[2] <= r[1]), n)
        if (q_lo, q_hi) != DEFAULT:
            out[stat] = {"q_lo": round(q_lo, 3), "q_hi": round(q_hi, 3), "n": n}
    return out


def samples_from(root, dates=None, slot="morning") -> dict:
    """Raw (floor, ceiling, actual) per stat for every graded player who played."""
    from . import feeds, store
    from .markets import STAT_DEFS, stat_actual
    out = {}
    for d in dates if dates is not None else store.all_dates(root):
        snap, act = feeds.load_snapshot(root, d, slot), store.load_actuals(root, d)
        if not snap or not act:
            continue
        by = {a["player_id"]: a for a in act}
        for pid, r in snap.items():
            box = by.get(pid)
            if not box or not (box.get("minutes") or 0) > 0:
                continue
            for stat in STAT_DEFS:
                if stat in feeds.PROB_STATS or stat not in feeds.COLUMNS:
                    continue
                lo, hi, x = r.get(f"{stat}_lo"), r.get(f"{stat}_hi"), stat_actual(box, stat)
                if lo is not None and hi is not None and x is not None:
                    out.setdefault(stat, []).append((lo, hi, x))
    return out


def refit(root, log=print) -> dict:
    """Re-measure from all graded history and rewrite inputs/levels.json if anything changed."""
    stats = fit_levels(samples_from(root))
    old = {}
    try:
        old = json.loads(path(root).read_text()).get("stats", {})
    except (OSError, ValueError):
        pass
    if stats != old:
        path(root).parent.mkdir(parents=True, exist_ok=True)
        path(root).write_text(json.dumps({"updated": f"{datetime.now(timezone.utc):%Y-%m-%dT%H:%MZ}", "stats": stats},
                                         indent=1, sort_keys=True))
        log("  levels: " + (", ".join(f"{s} floor@{v['q_lo']:.2f}/ceiling@{v['q_hi']:.2f}" for s, v in sorted(stats.items()))
                             or "all stats at 25/75"))
    return stats
