# NBA paper trading report

_Updated 2026-12-29 06:18Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 20454 | 11994 | 20454.0 | -550.22 | -2.7% |
| disciplined | 153 | 111 | 153.0 | -4.10 | -2.7% |
| shopper | 153 | 111 | 153.0 | +13.10 | +8.6% |
| kelly | 337 | 232 | 173.4 | -99.41 | -57.3% |
| budget | 153 | 111 | 320.0 | +28.80 | +9.0% |
| purist | 225 | 160 | 720.5 | +35.51 | +4.9% |
| sharp | 151 | 108 | 151.0 | +16.75 | +11.1% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 18607 | 10828 | -2.0% | 1.9% | negative | 21% (n=14190) |
| Sharp books | 392 | 232 | -3.2% | 12.9% | indistinguishable from zero | 30% (n=329) |
| Ladders | 76625 | 45241 | -20.7% | 2.0% | negative | 44% (n=43701) |
| Everything | 378018 | 223829 | -21.1% | 0.8% | negative | 22% (n=274248) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 2650 | 5% / 7% | 19% / 18% | 76% / 75% |
| blk | 2650 | 0% / 0% | 16% / 14% | 84% / 85% |
| dreb | 2650 | 8% / 10% | 19% / 18% | 74% / 72% |
| fga | 2650 | 5% / 8% | 21% / 17% | 74% / 75% |
| fgm | 2650 | 5% / 6% | 21% / 17% | 75% / 78% |
| fta | 2650 | 11% / 7% | 22% / 17% | 67% / 76% |
| ftm | 2650 | 8% / 5% | 20% / 17% | 72% / 79% |
| oreb | 2650 | 1% / 2% | 21% / 15% | 78% / 83% |
| pts | 2650 | 4% / 6% | 23% / 19% | 73% / 75% |
| reb | 2650 | 4% / 5% | 19% / 17% | 76% / 78% |
| stl | 2650 | 0% / 0% | 17% / 15% | 83% / 85% |
| threes | 2650 | 4% / 4% | 17% / 14% | 79% / 82% |
| threesa | 2650 | 6% / 11% | 21% / 17% | 73% / 72% |
| tov | 2650 | 2% / 3% | 18% / 16% | 80% / 81% |
