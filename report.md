# NBA paper trading report

_Updated 2026-12-17 00:40Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 12428 | 6416 | 12428.0 | -265.78 | -2.1% |
| disciplined | 98 | 67 | 98.0 | -9.05 | -9.2% |
| shopper | 98 | 67 | 98.0 | +4.48 | +4.6% |
| kelly | 211 | 137 | 165.2 | -91.48 | -55.4% |
| budget | 98 | 67 | 210.0 | +11.33 | +5.4% |
| purist | 141 | 93 | 431.9 | -0.34 | -0.1% |
| sharp | 97 | 64 | 97.0 | +8.32 | +8.6% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 11277 | 5763 | -1.2% | 2.7% | indistinguishable from zero | 21% (n=7619) |
| Sharp books | 258 | 129 | -2.3% | 17.5% | too few bets to call | 27% (n=198) |
| Ladders | 47053 | 24212 | -17.5% | 2.9% | negative | 44% (n=23930) |
| Everything | 231712 | 117688 | -17.3% | 1.2% | negative | 22% (n=151117) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 1404 | 5% / 7% | 18% / 18% | 77% / 75% |
| blk | 1404 | 0% / 0% | 16% / 15% | 84% / 85% |
| dreb | 1404 | 8% / 10% | 18% / 18% | 74% / 71% |
| fga | 1404 | 5% / 8% | 19% / 17% | 75% / 75% |
| fgm | 1404 | 5% / 6% | 20% / 17% | 75% / 77% |
| fta | 1404 | 10% / 7% | 22% / 17% | 68% / 76% |
| ftm | 1404 | 7% / 5% | 19% / 17% | 74% / 78% |
| oreb | 1404 | 1% / 2% | 21% / 15% | 78% / 83% |
| pts | 1404 | 5% / 6% | 21% / 19% | 74% / 75% |
| reb | 1404 | 5% / 5% | 19% / 17% | 77% / 77% |
| stl | 1404 | 0% / 0% | 17% / 15% | 83% / 85% |
| threes | 1404 | 4% / 4% | 17% / 14% | 78% / 82% |
| threesa | 1404 | 6% / 11% | 20% / 17% | 74% / 72% |
| tov | 1404 | 3% / 3% | 18% / 16% | 80% / 81% |
