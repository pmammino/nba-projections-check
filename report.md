# NBA paper trading report

_Updated 2026-12-09 05:25Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 7167 | 3900 | 7167.0 | -268.37 | -3.7% |
| disciplined | 67 | 38 | 67.0 | +0.64 | +1.0% |
| shopper | 67 | 38 | 67.0 | +5.62 | +8.4% |
| kelly | 142 | 76 | 168.7 | -80.23 | -47.6% |
| budget | 67 | 38 | 140.0 | +11.26 | +8.0% |
| purist | 95 | 53 | 275.5 | +7.83 | +2.8% |
| sharp | 66 | 37 | 66.0 | +2.13 | +3.2% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 6485 | 3461 | -1.9% | 3.4% | indistinguishable from zero | 22% (n=3488) |
| Sharp books | 156 | 71 | +12.8% | 23.3% | too few bets to call | 27% (n=102) |
| Ladders | 27311 | 14250 | -18.5% | 3.7% | negative | 46% (n=11341) |
| Everything | 131394 | 67133 | -17.7% | 1.5% | negative | 24% (n=70032) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 845 | 5% / 7% | 18% / 18% | 77% / 75% |
| blk | 845 | 0% / 0% | 15% / 15% | 85% / 85% |
| dreb | 845 | 8% / 11% | 17% / 19% | 76% / 71% |
| fga | 845 | 5% / 8% | 18% / 17% | 77% / 75% |
| fgm | 845 | 5% / 6% | 19% / 17% | 76% / 77% |
| fta | 845 | 11% / 7% | 19% / 17% | 70% / 76% |
| ftm | 845 | 7% / 5% | 17% / 17% | 76% / 78% |
| oreb | 845 | 1% / 2% | 22% / 15% | 77% / 83% |
| pts | 845 | 4% / 6% | 21% / 19% | 75% / 75% |
| reb | 845 | 4% / 5% | 18% / 17% | 77% / 77% |
| stl | 845 | 0% / 0% | 16% / 15% | 84% / 85% |
| threes | 845 | 5% / 5% | 17% / 14% | 78% / 81% |
| threesa | 845 | 6% / 11% | 20% / 18% | 74% / 71% |
| tov | 845 | 3% / 3% | 17% / 16% | 80% / 81% |
