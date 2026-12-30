# NBA paper trading report

_Updated 2026-12-30 06:18Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 21355 | 12867 | 21355.0 | -598.97 | -2.8% |
| disciplined | 158 | 116 | 158.0 | -5.28 | -3.3% |
| shopper | 158 | 116 | 158.0 | +12.04 | +7.6% |
| kelly | 349 | 244 | 173.6 | -99.24 | -57.2% |
| budget | 158 | 116 | 330.0 | +27.10 | +8.2% |
| purist | 233 | 168 | 753.0 | +27.15 | +3.6% |
| sharp | 156 | 112 | 156.0 | +14.86 | +9.5% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 19434 | 11628 | -2.1% | 1.9% | negative | 21% (n=14906) |
| Sharp books | 412 | 252 | -3.8% | 12.4% | indistinguishable from zero | 31% (n=349) |
| Ladders | 79760 | 48309 | -21.3% | 1.9% | negative | 44% (n=45852) |
| Everything | 393478 | 239014 | -21.7% | 0.8% | negative | 22% (n=287161) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 2833 | 5% / 7% | 19% / 18% | 76% / 75% |
| blk | 2833 | 0% / 0% | 16% / 14% | 84% / 85% |
| dreb | 2833 | 7% / 10% | 18% / 18% | 74% / 72% |
| fga | 2833 | 5% / 8% | 21% / 17% | 74% / 75% |
| fgm | 2833 | 5% / 6% | 20% / 17% | 75% / 78% |
| fta | 2833 | 11% / 7% | 22% / 17% | 67% / 76% |
| ftm | 2833 | 8% / 5% | 20% / 16% | 72% / 79% |
| oreb | 2833 | 1% / 2% | 21% / 15% | 78% / 83% |
| pts | 2833 | 5% / 6% | 23% / 19% | 73% / 75% |
| reb | 2833 | 4% / 5% | 19% / 17% | 77% / 78% |
| stl | 2833 | 0% / 0% | 17% / 15% | 83% / 85% |
| threes | 2833 | 4% / 4% | 17% / 14% | 79% / 82% |
| threesa | 2833 | 6% / 11% | 21% / 17% | 73% / 72% |
| tov | 2833 | 2% / 3% | 18% / 16% | 80% / 81% |
