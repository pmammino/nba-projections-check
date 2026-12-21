# NBA paper trading report

_Updated 2026-12-21 00:40Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 15026 | 9204 | 15026.0 | -372.60 | -2.5% |
| disciplined | 118 | 87 | 118.0 | -9.88 | -8.4% |
| shopper | 118 | 87 | 118.0 | +4.81 | +4.1% |
| kelly | 256 | 179 | 170.4 | -96.41 | -56.6% |
| budget | 118 | 87 | 250.0 | +11.13 | +4.5% |
| purist | 171 | 123 | 531.4 | +10.26 | +1.9% |
| sharp | 117 | 84 | 117.0 | +12.02 | +10.3% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 13629 | 8305 | -1.6% | 2.2% | indistinguishable from zero | 21% (n=9733) |
| Sharp books | 305 | 175 | +0.2% | 15.1% | too few bets to call | 29% (n=243) |
| Ladders | 56863 | 34710 | -19.0% | 2.3% | negative | 44% (n=30548) |
| Everything | 281293 | 170963 | -19.3% | 1.0% | negative | 23% (n=193584) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 2022 | 5% / 7% | 18% / 18% | 76% / 75% |
| blk | 2022 | 0% / 0% | 16% / 15% | 84% / 85% |
| dreb | 2022 | 8% / 10% | 18% / 18% | 74% / 72% |
| fga | 2022 | 6% / 8% | 20% / 17% | 74% / 75% |
| fgm | 2022 | 5% / 6% | 20% / 17% | 75% / 78% |
| fta | 2022 | 11% / 7% | 22% / 17% | 67% / 76% |
| ftm | 2022 | 7% / 5% | 20% / 17% | 72% / 78% |
| oreb | 2022 | 1% / 2% | 21% / 15% | 78% / 83% |
| pts | 2022 | 4% / 6% | 23% / 19% | 73% / 75% |
| reb | 2022 | 5% / 5% | 19% / 17% | 77% / 77% |
| stl | 2022 | 0% / 0% | 17% / 15% | 83% / 85% |
| threes | 2022 | 4% / 4% | 17% / 14% | 78% / 82% |
| threesa | 2022 | 6% / 11% | 20% / 17% | 73% / 72% |
| tov | 2022 | 2% / 3% | 18% / 16% | 79% / 81% |
