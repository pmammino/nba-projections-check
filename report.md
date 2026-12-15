# NBA paper trading report

_Updated 2026-12-15 15:04Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 11200 | 6265 | 11200.0 | -301.45 | -2.7% |
| disciplined | 93 | 63 | 93.0 | -5.05 | -5.4% |
| shopper | 93 | 63 | 93.0 | +6.13 | +6.6% |
| kelly | 199 | 131 | 162.3 | -89.79 | -55.3% |
| budget | 93 | 63 | 200.0 | +17.89 | +8.9% |
| purist | 133 | 89 | 408.0 | +4.85 | +1.2% |
| sharp | 90 | 60 | 90.0 | +8.97 | +10.0% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 10138 | 5632 | -1.7% | 2.7% | indistinguishable from zero | 21% (n=6637) |
| Sharp books | 236 | 126 | -1.4% | 17.8% | too few bets to call | 28% (n=177) |
| Ladders | 42386 | 23522 | -16.9% | 2.9% | negative | 44% (n=20897) |
| Everything | 206662 | 114201 | -17.0% | 1.2% | negative | 22% (n=131699) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 1365 | 5% / 7% | 18% / 18% | 77% / 75% |
| blk | 1365 | 0% / 0% | 16% / 15% | 84% / 85% |
| dreb | 1365 | 8% / 10% | 18% / 18% | 74% / 71% |
| fga | 1365 | 5% / 8% | 20% / 17% | 75% / 75% |
| fgm | 1365 | 5% / 6% | 20% / 17% | 75% / 77% |
| fta | 1365 | 11% / 7% | 21% / 17% | 68% / 76% |
| ftm | 1365 | 7% / 5% | 19% / 17% | 74% / 78% |
| oreb | 1365 | 1% / 2% | 21% / 15% | 78% / 83% |
| pts | 1365 | 5% / 6% | 21% / 19% | 74% / 75% |
| reb | 1365 | 5% / 5% | 19% / 17% | 76% / 77% |
| stl | 1365 | 0% / 0% | 16% / 15% | 83% / 85% |
| threes | 1365 | 5% / 4% | 17% / 14% | 78% / 82% |
| threesa | 1365 | 7% / 11% | 20% / 17% | 73% / 72% |
| tov | 1365 | 3% / 3% | 18% / 16% | 80% / 81% |
