# NBA paper trading report

_Updated 2026-12-17 15:05Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 12701 | 7607 | 12701.0 | -231.67 | -1.8% |
| disciplined | 103 | 72 | 103.0 | -6.15 | -6.0% |
| shopper | 103 | 72 | 103.0 | +5.58 | +5.4% |
| kelly | 220 | 148 | 166.7 | -94.23 | -56.5% |
| budget | 103 | 72 | 220.0 | +13.64 | +6.2% |
| purist | 147 | 101 | 452.0 | +11.46 | +2.5% |
| sharp | 101 | 69 | 101.0 | +13.09 | +13.0% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 11530 | 6859 | -0.5% | 2.4% | indistinguishable from zero | 21% (n=7721) |
| Sharp books | 261 | 150 | +2.3% | 16.2% | too few bets to call | 28% (n=200) |
| Ladders | 47856 | 28642 | -17.3% | 2.6% | negative | 44% (n=24286) |
| Everything | 234229 | 140189 | -17.3% | 1.1% | negative | 22% (n=153349) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 1663 | 5% / 7% | 18% / 18% | 77% / 75% |
| blk | 1663 | 0% / 0% | 16% / 15% | 84% / 85% |
| dreb | 1663 | 8% / 10% | 18% / 18% | 74% / 72% |
| fga | 1663 | 5% / 8% | 20% / 17% | 75% / 75% |
| fgm | 1663 | 5% / 6% | 20% / 17% | 76% / 78% |
| fta | 1663 | 11% / 7% | 22% / 17% | 67% / 76% |
| ftm | 1663 | 7% / 5% | 20% / 17% | 73% / 78% |
| oreb | 1663 | 2% / 2% | 21% / 15% | 78% / 83% |
| pts | 1663 | 4% / 6% | 22% / 19% | 74% / 75% |
| reb | 1663 | 5% / 5% | 19% / 17% | 76% / 77% |
| stl | 1663 | 0% / 0% | 17% / 15% | 83% / 85% |
| threes | 1663 | 4% / 4% | 17% / 14% | 79% / 82% |
| threesa | 1663 | 6% / 11% | 19% / 17% | 74% / 72% |
| tov | 1663 | 2% / 3% | 18% / 16% | 79% / 81% |
