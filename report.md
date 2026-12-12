# NBA paper trading report

_Updated 2026-12-12 03:39Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 8533 | 5748 | 8533.0 | -330.06 | -3.9% |
| disciplined | 74 | 58 | 74.0 | -1.98 | -2.7% |
| shopper | 74 | 58 | 74.0 | +7.29 | +9.9% |
| kelly | 157 | 120 | 151.2 | -91.65 | -60.6% |
| budget | 74 | 58 | 160.0 | +19.96 | +12.5% |
| purist | 105 | 81 | 316.2 | +12.68 | +4.0% |
| sharp | 73 | 56 | 73.0 | +11.01 | +15.1% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 7728 | 5156 | -1.7% | 2.8% | indistinguishable from zero | 21% (n=4663) |
| Sharp books | 191 | 120 | -1.2% | 18.2% | too few bets to call | 26% (n=137) |
| Ladders | 32474 | 21758 | -17.5% | 3.0% | negative | 45% (n=14882) |
| Everything | 158971 | 104412 | -17.8% | 1.3% | negative | 23% (n=93767) |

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
