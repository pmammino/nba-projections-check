# NBA paper trading report

_Updated 2026-12-13 00:37Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 9334 | 5748 | 9334.0 | -330.06 | -3.5% |
| disciplined | 79 | 58 | 79.0 | -1.98 | -2.5% |
| shopper | 79 | 58 | 79.0 | +7.29 | +9.2% |
| kelly | 169 | 120 | 154.1 | -91.65 | -59.5% |
| budget | 79 | 58 | 170.0 | +19.96 | +11.7% |
| purist | 113 | 81 | 343.2 | +12.68 | +3.7% |
| sharp | 78 | 56 | 78.0 | +11.01 | +14.1% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 8429 | 5156 | -1.7% | 2.8% | indistinguishable from zero | 21% (n=4979) |
| Sharp books | 209 | 120 | -1.2% | 18.2% | too few bets to call | 27% (n=147) |
| Ladders | 35588 | 21758 | -17.5% | 3.0% | negative | 45% (n=15896) |
| Everything | 174187 | 104412 | -17.8% | 1.3% | negative | 22% (n=100672) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 1255 | 5% / 7% | 18% / 18% | 77% / 75% |
| blk | 1255 | 0% / 0% | 15% / 15% | 84% / 85% |
| dreb | 1255 | 8% / 10% | 17% / 18% | 75% / 71% |
| fga | 1255 | 5% / 8% | 19% / 17% | 75% / 75% |
| fgm | 1255 | 5% / 6% | 20% / 17% | 75% / 77% |
| fta | 1255 | 11% / 7% | 21% / 17% | 69% / 76% |
| ftm | 1255 | 7% / 5% | 19% / 17% | 74% / 78% |
| oreb | 1255 | 1% / 2% | 21% / 15% | 78% / 83% |
| pts | 1255 | 4% / 6% | 21% / 19% | 75% / 75% |
| reb | 1255 | 5% / 5% | 19% / 17% | 77% / 77% |
| stl | 1255 | 0% / 0% | 17% / 15% | 83% / 85% |
| threes | 1255 | 5% / 4% | 17% / 14% | 78% / 82% |
| threesa | 1255 | 7% / 11% | 21% / 17% | 73% / 72% |
| tov | 1255 | 3% / 3% | 18% / 16% | 80% / 81% |
