# NBA paper trading report

_Updated 2026-12-22 15:04Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 16378 | 11052 | 16378.0 | -469.25 | -2.9% |
| disciplined | 128 | 96 | 128.0 | -9.26 | -7.2% |
| shopper | 128 | 96 | 128.0 | +7.53 | +5.9% |
| kelly | 277 | 201 | 171.6 | -98.34 | -57.3% |
| budget | 128 | 96 | 270.0 | +16.39 | +6.1% |
| purist | 185 | 138 | 578.8 | +12.36 | +2.1% |
| sharp | 122 | 94 | 122.0 | +15.42 | +12.6% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 14818 | 9956 | -1.9% | 2.0% | indistinguishable from zero | 21% (n=10580) |
| Sharp books | 323 | 211 | -0.9% | 13.6% | indistinguishable from zero | 30% (n=261) |
| Ladders | 61459 | 41391 | -20.3% | 2.1% | negative | 44% (n=33059) |
| Everything | 301596 | 204579 | -20.6% | 0.9% | negative | 22% (n=208638) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 2409 | 5% / 7% | 19% / 18% | 76% / 75% |
| blk | 2409 | 0% / 0% | 16% / 14% | 84% / 85% |
| dreb | 2409 | 8% / 10% | 19% / 18% | 73% / 72% |
| fga | 2409 | 5% / 8% | 21% / 17% | 74% / 75% |
| fgm | 2409 | 5% / 6% | 20% / 17% | 75% / 78% |
| fta | 2409 | 11% / 7% | 23% / 17% | 67% / 76% |
| ftm | 2409 | 7% / 5% | 21% / 17% | 72% / 78% |
| oreb | 2409 | 1% / 2% | 21% / 15% | 78% / 83% |
| pts | 2409 | 4% / 6% | 23% / 19% | 73% / 75% |
| reb | 2409 | 4% / 5% | 20% / 17% | 76% / 78% |
| stl | 2409 | 0% / 0% | 17% / 15% | 82% / 85% |
| threes | 2409 | 4% / 4% | 17% / 14% | 79% / 82% |
| threesa | 2409 | 6% / 11% | 21% / 17% | 73% / 72% |
| tov | 2409 | 2% / 3% | 18% / 16% | 80% / 81% |
