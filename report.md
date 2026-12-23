# NBA paper trading report

_Updated 2026-12-23 06:17Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 16305 | 11247 | 16305.0 | -480.76 | -2.9% |
| disciplined | 128 | 101 | 128.0 | -8.39 | -6.6% |
| shopper | 128 | 101 | 128.0 | +8.34 | +6.5% |
| kelly | 277 | 209 | 171.6 | -98.69 | -57.5% |
| budget | 128 | 101 | 270.0 | +18.41 | +6.8% |
| purist | 185 | 144 | 578.8 | +18.51 | +3.2% |
| sharp | 126 | 98 | 126.0 | +19.06 | +15.1% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 14760 | 10134 | -1.9% | 2.0% | indistinguishable from zero | 21% (n=10747) |
| Sharp books | 326 | 214 | -0.3% | 13.5% | indistinguishable from zero | 30% (n=264) |
| Ladders | 61558 | 42224 | -20.0% | 2.1% | negative | 44% (n=33644) |
| Everything | 303388 | 208485 | -20.4% | 0.8% | negative | 22% (n=211989) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 2463 | 5% / 7% | 19% / 18% | 76% / 75% |
| blk | 2463 | 0% / 0% | 16% / 15% | 84% / 85% |
| dreb | 2463 | 8% / 10% | 19% / 18% | 73% / 72% |
| fga | 2463 | 5% / 8% | 21% / 17% | 73% / 75% |
| fgm | 2463 | 5% / 6% | 21% / 17% | 75% / 78% |
| fta | 2463 | 11% / 7% | 23% / 17% | 66% / 76% |
| ftm | 2463 | 7% / 5% | 21% / 17% | 72% / 78% |
| oreb | 2463 | 1% / 2% | 21% / 15% | 77% / 83% |
| pts | 2463 | 4% / 6% | 23% / 19% | 73% / 75% |
| reb | 2463 | 4% / 5% | 20% / 17% | 76% / 78% |
| stl | 2463 | 0% / 0% | 17% / 15% | 83% / 85% |
| threes | 2463 | 4% / 4% | 18% / 14% | 79% / 82% |
| threesa | 2463 | 6% / 11% | 21% / 17% | 73% / 72% |
| tov | 2463 | 2% / 3% | 18% / 16% | 80% / 81% |
