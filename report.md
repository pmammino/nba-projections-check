# NBA paper trading report

_Updated 2026-11-29 11:55Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 2341 | 2177 | 2341.0 | -138.49 | -5.9% |
| disciplined | 20 | 15 | 20.0 | +4.01 | +20.0% |
| shopper | 20 | 15 | 20.0 | +4.81 | +24.1% |
| kelly | 43 | 35 | 97.6 | -56.73 | -58.1% |
| budget | 20 | 15 | 40.0 | +9.63 | +24.1% |
| purist | 29 | 24 | 85.4 | -6.16 | -7.2% |
| sharp | 19 | 15 | 19.0 | +2.63 | +13.9% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 2071 | 1924 | -0.3% | 4.6% | indistinguishable from zero | 27% (n=75) |
| Sharp books | 44 | 40 | +16.5% | 30.7% | too few bets to call | 0% (n=2) |
| Ladders | 8193 | 7578 | -18.9% | 5.0% | negative | 48% (n=192) |
| Everything | 37468 | 35468 | -14.9% | 2.2% | negative | 23% (n=738) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 464 | 5% / 7% | 18% / 18% | 77% / 75% |
| blk | 464 | 0% / 0% | 14% / 15% | 86% / 85% |
| dreb | 464 | 7% / 10% | 16% / 19% | 77% / 71% |
| fga | 464 | 5% / 17% | 17% / 22% | 78% / 61% |
| fgm | 464 | 4% / 11% | 18% / 19% | 78% / 70% |
| fta | 464 | 11% / 6% | 18% / 17% | 72% / 76% |
| ftm | 464 | 8% / 5% | 18% / 17% | 74% / 78% |
| oreb | 464 | 1% / 1% | 22% / 15% | 77% / 83% |
| pts | 464 | 3% / 14% | 20% / 23% | 77% / 63% |
| reb | 464 | 4% / 12% | 18% / 21% | 78% / 67% |
| stl | 464 | 0% / 0% | 16% / 15% | 84% / 85% |
| threes | 464 | 6% / 4% | 15% / 14% | 79% / 81% |
| threesa | 464 | 6% / 11% | 19% / 18% | 74% / 72% |
| tov | 464 | 3% / 3% | 16% / 16% | 81% / 81% |
