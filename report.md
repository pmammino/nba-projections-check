# NBA paper trading report

_Updated 2027-01-02 01:13Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 23466 | 13687 | 23466.0 | -594.73 | -2.5% |
| disciplined | 173 | 121 | 173.0 | -2.30 | -1.3% |
| shopper | 173 | 121 | 173.0 | +13.17 | +7.6% |
| kelly | 385 | 256 | 174.3 | -99.51 | -57.1% |
| budget | 173 | 121 | 360.0 | +29.40 | +8.2% |
| purist | 257 | 176 | 846.6 | +35.66 | +4.2% |
| sharp | 171 | 117 | 171.0 | +17.47 | +10.2% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 21350 | 12379 | -2.0% | 1.8% | negative | 20% (n=16368) |
| Sharp books | 438 | 260 | -1.5% | 12.2% | indistinguishable from zero | 29% (n=371) |
| Ladders | 87015 | 51173 | -21.3% | 1.8% | negative | 43% (n=50073) |
| Everything | 429466 | 254609 | -21.8% | 0.7% | negative | 22% (n=313828) |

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
