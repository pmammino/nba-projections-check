# NBA paper trading report

_Updated 2026-12-09 00:32Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 7169 | 3731 | 7169.0 | -245.84 | -3.4% |
| disciplined | 67 | 34 | 67.0 | +2.13 | +3.2% |
| shopper | 67 | 34 | 67.0 | +3.47 | +5.2% |
| kelly | 142 | 70 | 168.7 | -76.30 | -45.2% |
| budget | 67 | 34 | 140.0 | +6.98 | +5.0% |
| purist | 95 | 49 | 275.5 | +1.30 | +0.5% |
| sharp | 66 | 33 | 66.0 | +3.98 | +6.0% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 6487 | 3311 | -1.5% | 3.5% | indistinguishable from zero | 22% (n=3415) |
| Sharp books | 156 | 64 | +18.7% | 24.2% | too few bets to call | 28% (n=100) |
| Ladders | 27317 | 13484 | -17.9% | 3.7% | negative | 46% (n=11089) |
| Everything | 131424 | 63349 | -16.7% | 1.6% | negative | 24% (n=68520) |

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
