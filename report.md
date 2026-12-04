# NBA paper trading report

_Updated 2026-12-04 00:06Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 5706 | 3576 | 5706.0 | -241.88 | -4.2% |
| disciplined | 45 | 30 | 45.0 | +2.20 | +4.9% |
| shopper | 45 | 30 | 45.0 | +3.61 | +8.0% |
| kelly | 100 | 64 | 139.6 | -71.47 | -51.2% |
| budget | 45 | 30 | 90.0 | +7.41 | +8.2% |
| purist | 67 | 45 | 191.1 | -4.60 | -2.4% |
| sharp | 44 | 29 | 44.0 | +2.25 | +5.1% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 5151 | 3177 | -1.2% | 3.6% | indistinguishable from zero | 23% (n=2121) |
| Sharp books | 112 | 59 | +14.1% | 25.0% | too few bets to call | 29% (n=59) |
| Ladders | 20972 | 12757 | -19.4% | 3.7% | negative | 45% (n=6749) |
| Everything | 97689 | 59472 | -17.9% | 1.6% | negative | 23% (n=39894) |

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
