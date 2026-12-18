# NBA paper trading report

_Updated 2026-12-18 04:37Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 12636 | 7815 | 12636.0 | -262.31 | -2.1% |
| disciplined | 103 | 77 | 103.0 | -9.25 | -9.0% |
| shopper | 103 | 77 | 103.0 | +4.53 | +4.4% |
| kelly | 220 | 157 | 166.7 | -95.71 | -57.4% |
| budget | 103 | 77 | 220.0 | +12.03 | +5.5% |
| purist | 147 | 107 | 452.0 | +11.02 | +2.4% |
| sharp | 102 | 74 | 102.0 | +12.29 | +12.1% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 11470 | 7052 | -0.9% | 2.4% | indistinguishable from zero | 21% (n=7912) |
| Sharp books | 264 | 156 | -0.2% | 15.9% | too few bets to call | 28% (n=206) |
| Ladders | 47980 | 29569 | -17.5% | 2.6% | negative | 44% (n=24941) |
| Everything | 236144 | 144621 | -17.6% | 1.1% | negative | 22% (n=157204) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 1720 | 5% / 7% | 18% / 18% | 77% / 75% |
| blk | 1720 | 0% / 0% | 16% / 15% | 84% / 85% |
| dreb | 1720 | 8% / 10% | 18% / 18% | 74% / 72% |
| fga | 1720 | 5% / 8% | 20% / 17% | 75% / 75% |
| fgm | 1720 | 4% / 6% | 20% / 17% | 76% / 78% |
| fta | 1720 | 10% / 7% | 22% / 17% | 68% / 76% |
| ftm | 1720 | 7% / 5% | 20% / 17% | 73% / 78% |
| oreb | 1720 | 1% / 2% | 21% / 15% | 78% / 83% |
| pts | 1720 | 4% / 6% | 22% / 19% | 74% / 75% |
| reb | 1720 | 5% / 5% | 19% / 17% | 77% / 77% |
| stl | 1720 | 0% / 0% | 17% / 15% | 83% / 85% |
| threes | 1720 | 5% / 4% | 17% / 14% | 78% / 82% |
| threesa | 1720 | 6% / 11% | 20% / 17% | 74% / 72% |
| tov | 1720 | 2% / 3% | 18% / 16% | 79% / 81% |
