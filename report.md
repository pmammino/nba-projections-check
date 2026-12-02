# NBA paper trading report

_Updated 2026-12-02 03:38Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 4351 | 2760 | 4351.0 | -178.38 | -4.1% |
| disciplined | 35 | 25 | 35.0 | +3.36 | +9.6% |
| shopper | 35 | 25 | 35.0 | +4.70 | +13.4% |
| kelly | 79 | 53 | 121.9 | -59.17 | -48.5% |
| budget | 35 | 25 | 70.0 | +9.54 | +13.6% |
| purist | 53 | 37 | 151.0 | -4.02 | -2.7% |
| sharp | 34 | 24 | 34.0 | -0.52 | -1.5% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 3881 | 2413 | -0.5% | 4.1% | indistinguishable from zero | 24% (n=1255) |
| Sharp books | 76 | 49 | +21.5% | 26.9% | too few bets to call | 26% (n=27) |
| Ladders | 15812 | 9712 | -19.3% | 4.3% | negative | 45% (n=3970) |
| Everything | 72563 | 44743 | -17.0% | 1.9% | negative | 23% (n=22596) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 619 | 6% / 7% | 18% / 18% | 77% / 75% |
| blk | 619 | 0% / 0% | 14% / 15% | 86% / 85% |
| dreb | 619 | 7% / 10% | 16% / 19% | 76% / 71% |
| fga | 619 | 5% / 18% | 19% / 22% | 76% / 61% |
| fgm | 619 | 4% / 11% | 20% / 19% | 76% / 69% |
| fta | 619 | 11% / 7% | 19% / 17% | 70% / 76% |
| ftm | 619 | 7% / 5% | 18% / 17% | 75% / 78% |
| oreb | 619 | 1% / 2% | 22% / 15% | 77% / 83% |
| pts | 619 | 4% / 15% | 22% / 23% | 74% / 63% |
| reb | 619 | 4% / 12% | 18% / 21% | 78% / 67% |
| stl | 619 | 0% / 0% | 16% / 15% | 84% / 85% |
| threes | 619 | 6% / 4% | 17% / 14% | 78% / 81% |
| threesa | 619 | 6% / 11% | 19% / 18% | 75% / 72% |
| tov | 619 | 3% / 3% | 17% / 16% | 80% / 81% |
