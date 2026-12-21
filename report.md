# NBA paper trading report

_Updated 2026-12-21 05:43Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 15039 | 10095 | 15039.0 | -467.11 | -3.1% |
| disciplined | 118 | 91 | 118.0 | -10.07 | -8.5% |
| shopper | 118 | 91 | 118.0 | +6.67 | +5.7% |
| kelly | 256 | 190 | 170.4 | -97.58 | -57.3% |
| budget | 118 | 91 | 250.0 | +14.75 | +5.9% |
| purist | 171 | 130 | 531.4 | +12.91 | +2.4% |
| sharp | 117 | 89 | 117.0 | +14.77 | +12.6% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 13637 | 9108 | -2.5% | 2.1% | negative | 21% (n=9806) |
| Sharp books | 306 | 194 | -3.7% | 14.3% | too few bets to call | 29% (n=244) |
| Ladders | 56951 | 38026 | -20.0% | 2.2% | negative | 44% (n=30781) |
| Everything | 282277 | 188664 | -20.5% | 0.9% | negative | 23% (n=195064) |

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
