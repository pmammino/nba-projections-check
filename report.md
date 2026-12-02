# NBA paper trading report

_Updated 2026-12-02 06:44Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 4351 | 3576 | 4351.0 | -241.88 | -5.6% |
| disciplined | 35 | 30 | 35.0 | +2.20 | +6.3% |
| shopper | 35 | 30 | 35.0 | +3.61 | +10.3% |
| kelly | 79 | 64 | 121.9 | -71.47 | -58.6% |
| budget | 35 | 30 | 70.0 | +7.41 | +10.6% |
| purist | 53 | 45 | 151.0 | -4.60 | -3.0% |
| sharp | 34 | 29 | 34.0 | +2.25 | +6.6% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 3881 | 3177 | -1.2% | 3.6% | indistinguishable from zero | 24% (n=1255) |
| Sharp books | 76 | 59 | +14.1% | 25.0% | too few bets to call | 26% (n=27) |
| Ladders | 15812 | 12757 | -19.4% | 3.7% | negative | 45% (n=3970) |
| Everything | 72563 | 59472 | -17.9% | 1.6% | negative | 23% (n=22596) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 772 | 5% / 7% | 18% / 18% | 77% / 75% |
| blk | 772 | 0% / 0% | 15% / 15% | 85% / 85% |
| dreb | 772 | 7% / 10% | 16% / 19% | 76% / 71% |
| fga | 772 | 5% / 18% | 18% / 22% | 77% / 61% |
| fgm | 772 | 5% / 11% | 20% / 20% | 75% / 69% |
| fta | 772 | 11% / 7% | 19% / 18% | 70% / 76% |
| ftm | 772 | 7% / 5% | 17% / 17% | 76% / 78% |
| oreb | 772 | 1% / 2% | 23% / 15% | 76% / 83% |
| pts | 772 | 4% / 15% | 21% / 23% | 74% / 62% |
| reb | 772 | 4% / 13% | 18% / 21% | 78% / 67% |
| stl | 772 | 0% / 0% | 16% / 15% | 84% / 85% |
| threes | 772 | 5% / 4% | 17% / 14% | 78% / 81% |
| threesa | 772 | 6% / 11% | 19% / 18% | 75% / 71% |
| tov | 772 | 3% / 3% | 18% / 16% | 79% / 81% |
