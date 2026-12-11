# NBA paper trading report

_Updated 2026-12-11 02:38Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 8435 | 5650 | 8435.0 | -335.20 | -4.0% |
| disciplined | 72 | 56 | 72.0 | -1.85 | -2.6% |
| shopper | 72 | 56 | 72.0 | +5.36 | +7.4% |
| kelly | 154 | 117 | 150.4 | -90.88 | -60.4% |
| budget | 72 | 56 | 150.0 | +10.33 | +6.9% |
| purist | 103 | 79 | 309.8 | +6.50 | +2.1% |
| sharp | 71 | 54 | 71.0 | +8.81 | +12.4% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 7638 | 5066 | -2.1% | 2.8% | indistinguishable from zero | 21% (n=4494) |
| Sharp books | 187 | 116 | -1.1% | 18.6% | too few bets to call | 27% (n=130) |
| Ladders | 32104 | 21388 | -18.2% | 3.0% | negative | 45% (n=14375) |
| Everything | 157241 | 102682 | -18.4% | 1.2% | negative | 23% (n=90672) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 1236 | 5% / 7% | 18% / 18% | 77% / 75% |
| blk | 1236 | 0% / 0% | 15% / 15% | 85% / 85% |
| dreb | 1236 | 8% / 10% | 17% / 18% | 75% / 71% |
| fga | 1236 | 6% / 8% | 19% / 17% | 75% / 75% |
| fgm | 1236 | 5% / 6% | 20% / 17% | 75% / 77% |
| fta | 1236 | 11% / 7% | 21% / 17% | 68% / 76% |
| ftm | 1236 | 7% / 5% | 19% / 17% | 74% / 78% |
| oreb | 1236 | 1% / 2% | 21% / 15% | 78% / 83% |
| pts | 1236 | 4% / 6% | 21% / 19% | 74% / 75% |
| reb | 1236 | 5% / 5% | 19% / 17% | 77% / 77% |
| stl | 1236 | 0% / 0% | 17% / 15% | 83% / 85% |
| threes | 1236 | 5% / 4% | 17% / 14% | 78% / 82% |
| threesa | 1236 | 7% / 11% | 21% / 17% | 73% / 72% |
| tov | 1236 | 3% / 3% | 18% / 16% | 80% / 81% |
