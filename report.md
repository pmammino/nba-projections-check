# NBA paper trading report

_Updated 2026-12-08 00:37Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 6991 | 3731 | 6991.0 | -245.84 | -3.5% |
| disciplined | 63 | 34 | 63.0 | +2.13 | +3.4% |
| shopper | 63 | 34 | 63.0 | +3.47 | +5.5% |
| kelly | 136 | 70 | 164.8 | -76.30 | -46.3% |
| budget | 63 | 34 | 130.0 | +6.98 | +5.4% |
| purist | 91 | 49 | 263.3 | +1.30 | +0.5% |
| sharp | 62 | 33 | 62.0 | +3.98 | +6.4% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 6330 | 3311 | -1.5% | 3.5% | indistinguishable from zero | 22% (n=3353) |
| Sharp books | 149 | 64 | +18.7% | 24.2% | too few bets to call | 26% (n=95) |
| Ladders | 26516 | 13484 | -17.9% | 3.7% | negative | 46% (n=10829) |
| Everything | 127538 | 63349 | -16.7% | 1.6% | negative | 24% (n=66912) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 809 | 5% / 7% | 18% / 18% | 77% / 75% |
| blk | 809 | 0% / 0% | 15% / 15% | 85% / 85% |
| dreb | 809 | 7% / 10% | 16% / 19% | 76% / 71% |
| fga | 809 | 5% / 8% | 18% / 17% | 77% / 75% |
| fgm | 809 | 5% / 6% | 20% / 17% | 75% / 77% |
| fta | 809 | 11% / 7% | 19% / 17% | 70% / 76% |
| ftm | 809 | 7% / 5% | 17% / 17% | 76% / 78% |
| oreb | 809 | 1% / 2% | 22% / 15% | 77% / 83% |
| pts | 809 | 4% / 6% | 21% / 19% | 75% / 75% |
| reb | 809 | 4% / 5% | 18% / 17% | 78% / 77% |
| stl | 809 | 0% / 0% | 16% / 15% | 84% / 85% |
| threes | 809 | 5% / 4% | 17% / 14% | 78% / 81% |
| threesa | 809 | 6% / 11% | 19% / 18% | 75% / 71% |
| tov | 809 | 3% / 3% | 17% / 16% | 79% / 81% |
