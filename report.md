# NBA paper trading report

_Updated 2026-12-22 00:41Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 15983 | 10095 | 15983.0 | -467.11 | -2.9% |
| disciplined | 123 | 91 | 123.0 | -10.07 | -8.2% |
| shopper | 123 | 91 | 123.0 | +6.67 | +5.4% |
| kelly | 268 | 190 | 171.2 | -97.58 | -57.0% |
| budget | 123 | 91 | 260.0 | +14.75 | +5.7% |
| purist | 179 | 130 | 558.5 | +12.91 | +2.3% |
| sharp | 122 | 89 | 122.0 | +14.77 | +12.1% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 14480 | 9108 | -2.5% | 2.1% | negative | 21% (n=10385) |
| Sharp books | 322 | 194 | -3.7% | 14.3% | too few bets to call | 29% (n=259) |
| Ladders | 60230 | 38026 | -20.0% | 2.2% | negative | 44% (n=32514) |
| Everything | 296797 | 188664 | -20.5% | 0.9% | negative | 22% (n=205450) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 2211 | 5% / 7% | 18% / 18% | 76% / 75% |
| blk | 2211 | 0% / 0% | 16% / 15% | 84% / 85% |
| dreb | 2211 | 8% / 10% | 19% / 18% | 73% / 72% |
| fga | 2211 | 5% / 8% | 20% / 17% | 74% / 75% |
| fgm | 2211 | 5% / 6% | 20% / 17% | 75% / 78% |
| fta | 2211 | 11% / 7% | 22% / 17% | 67% / 76% |
| ftm | 2211 | 7% / 5% | 20% / 17% | 73% / 78% |
| oreb | 2211 | 1% / 2% | 21% / 15% | 77% / 83% |
| pts | 2211 | 4% / 6% | 22% / 19% | 73% / 75% |
| reb | 2211 | 5% / 5% | 19% / 17% | 76% / 77% |
| stl | 2211 | 0% / 0% | 18% / 15% | 82% / 85% |
| threes | 2211 | 4% / 4% | 18% / 14% | 78% / 82% |
| threesa | 2211 | 6% / 11% | 20% / 17% | 73% / 72% |
| tov | 2211 | 2% / 3% | 18% / 16% | 80% / 81% |
