# NBA paper trading report

_Updated 2027-01-01 04:42Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 22870 | 13687 | 22870.0 | -594.73 | -2.6% |
| disciplined | 168 | 121 | 168.0 | -2.30 | -1.4% |
| shopper | 168 | 121 | 168.0 | +13.17 | +7.8% |
| kelly | 373 | 256 | 174.1 | -99.51 | -57.2% |
| budget | 168 | 121 | 350.0 | +29.40 | +8.4% |
| purist | 249 | 176 | 814.1 | +35.66 | +4.4% |
| sharp | 166 | 117 | 166.0 | +17.47 | +10.5% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 20806 | 12379 | -2.0% | 1.8% | negative | 20% (n=16029) |
| Sharp books | 430 | 260 | -1.5% | 12.2% | indistinguishable from zero | 30% (n=365) |
| Ladders | 85004 | 51173 | -21.3% | 1.8% | negative | 43% (n=49087) |
| Everything | 420141 | 254609 | -21.8% | 0.7% | negative | 22% (n=307981) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 3007 | 5% / 7% | 19% / 18% | 76% / 75% |
| blk | 3007 | 0% / 0% | 16% / 14% | 84% / 85% |
| dreb | 3007 | 7% / 10% | 18% / 18% | 74% / 72% |
| fga | 3007 | 5% / 8% | 21% / 17% | 74% / 75% |
| fgm | 3007 | 5% / 6% | 21% / 17% | 75% / 78% |
| fta | 3007 | 11% / 7% | 22% / 17% | 68% / 76% |
| ftm | 3007 | 8% / 5% | 20% / 16% | 72% / 79% |
| oreb | 3007 | 1% / 2% | 21% / 15% | 78% / 83% |
| pts | 3007 | 5% / 6% | 23% / 19% | 72% / 75% |
| reb | 3007 | 4% / 5% | 19% / 17% | 77% / 78% |
| stl | 3007 | 0% / 0% | 17% / 15% | 83% / 85% |
| threes | 3007 | 4% / 4% | 17% / 14% | 79% / 82% |
| threesa | 3007 | 6% / 11% | 20% / 17% | 74% / 72% |
| tov | 3007 | 2% / 3% | 18% / 16% | 80% / 81% |
