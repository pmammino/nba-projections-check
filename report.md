# NBA paper trading report

_Updated 2026-12-19 23:05Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 14235 | 8956 | 14235.0 | -360.55 | -2.5% |
| disciplined | 113 | 82 | 113.0 | -8.57 | -7.6% |
| shopper | 113 | 82 | 113.0 | +5.31 | +4.7% |
| kelly | 244 | 168 | 169.1 | -97.05 | -57.4% |
| budget | 113 | 82 | 240.0 | +13.41 | +5.6% |
| purist | 163 | 115 | 505.0 | +9.71 | +1.9% |
| sharp | 112 | 79 | 112.0 | +14.82 | +13.2% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 12915 | 8091 | -1.8% | 2.2% | indistinguishable from zero | 21% (n=8933) |
| Sharp books | 288 | 170 | -0.2% | 15.3% | too few bets to call | 29% (n=222) |
| Ladders | 53604 | 33636 | -19.0% | 2.4% | negative | 44% (n=27921) |
| Everything | 264312 | 165690 | -19.0% | 1.0% | negative | 22% (n=176338) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 1949 | 5% / 7% | 18% / 18% | 77% / 75% |
| blk | 1949 | 0% / 0% | 16% / 15% | 84% / 85% |
| dreb | 1949 | 8% / 10% | 18% / 18% | 74% / 72% |
| fga | 1949 | 6% / 8% | 20% / 17% | 74% / 75% |
| fgm | 1949 | 5% / 6% | 20% / 17% | 75% / 78% |
| fta | 1949 | 11% / 7% | 22% / 17% | 67% / 76% |
| ftm | 1949 | 7% / 5% | 21% / 17% | 72% / 78% |
| oreb | 1949 | 1% / 2% | 21% / 15% | 78% / 83% |
| pts | 1949 | 4% / 6% | 22% / 19% | 73% / 75% |
| reb | 1949 | 5% / 5% | 18% / 17% | 77% / 77% |
| stl | 1949 | 0% / 0% | 17% / 15% | 83% / 85% |
| threes | 1949 | 4% / 4% | 18% / 14% | 78% / 82% |
| threesa | 1949 | 6% / 11% | 20% / 17% | 73% / 72% |
| tov | 1949 | 2% / 3% | 18% / 16% | 79% / 81% |
