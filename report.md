# NBA paper trading report

_Updated 2026-12-15 01:06Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 11018 | 6265 | 11018.0 | -301.45 | -2.7% |
| disciplined | 89 | 63 | 89.0 | -5.05 | -5.7% |
| shopper | 89 | 63 | 89.0 | +6.13 | +6.9% |
| kelly | 193 | 131 | 160.5 | -89.79 | -55.9% |
| budget | 89 | 63 | 190.0 | +17.89 | +9.4% |
| purist | 129 | 89 | 395.4 | +4.85 | +1.2% |
| sharp | 88 | 60 | 88.0 | +8.97 | +10.2% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 9986 | 5632 | -1.7% | 2.7% | indistinguishable from zero | 21% (n=6310) |
| Sharp books | 234 | 126 | -1.4% | 17.8% | too few bets to call | 28% (n=168) |
| Ladders | 41714 | 23522 | -16.9% | 2.9% | negative | 44% (n=19867) |
| Everything | 204674 | 114201 | -17.0% | 1.2% | negative | 22% (n=125634) |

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
