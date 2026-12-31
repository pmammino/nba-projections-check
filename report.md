# NBA paper trading report

_Updated 2026-12-31 19:17Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 22827 | 12867 | 22827.0 | -598.97 | -2.6% |
| disciplined | 168 | 116 | 168.0 | -5.28 | -3.1% |
| shopper | 168 | 116 | 168.0 | +12.04 | +7.2% |
| kelly | 373 | 244 | 174.1 | -99.24 | -57.0% |
| budget | 168 | 116 | 350.0 | +27.10 | +7.7% |
| purist | 249 | 168 | 814.1 | +27.15 | +3.3% |
| sharp | 166 | 112 | 166.0 | +14.86 | +8.9% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 20761 | 11628 | -2.1% | 1.9% | negative | 20% (n=15451) |
| Sharp books | 429 | 252 | -3.8% | 12.4% | indistinguishable from zero | 30% (n=358) |
| Ladders | 84690 | 48309 | -21.3% | 1.9% | negative | 43% (n=47416) |
| Everything | 416577 | 239014 | -21.7% | 0.8% | negative | 22% (n=296907) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 2833 | 5% / 7% | 19% / 18% | 76% / 75% |
| blk | 2833 | 0% / 0% | 16% / 14% | 84% / 85% |
| dreb | 2833 | 7% / 10% | 18% / 18% | 74% / 72% |
| fga | 2833 | 5% / 8% | 21% / 17% | 74% / 75% |
| fgm | 2833 | 5% / 6% | 20% / 17% | 75% / 78% |
| fta | 2833 | 11% / 7% | 22% / 17% | 67% / 76% |
| ftm | 2833 | 8% / 5% | 20% / 16% | 72% / 79% |
| oreb | 2833 | 1% / 2% | 21% / 15% | 78% / 83% |
| pts | 2833 | 5% / 6% | 23% / 19% | 73% / 75% |
| reb | 2833 | 4% / 5% | 19% / 17% | 77% / 78% |
| stl | 2833 | 0% / 0% | 17% / 15% | 83% / 85% |
| threes | 2833 | 4% / 4% | 17% / 14% | 79% / 82% |
| threesa | 2833 | 6% / 11% | 21% / 17% | 73% / 72% |
| tov | 2833 | 2% / 3% | 18% / 16% | 80% / 81% |
