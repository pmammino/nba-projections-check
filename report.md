# NBA paper trading report

_Updated 2026-11-30 14:13Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 2796 | 2630 | 2796.0 | -174.35 | -6.2% |
| disciplined | 25 | 20 | 25.0 | +6.42 | +25.7% |
| shopper | 25 | 20 | 25.0 | +5.75 | +23.0% |
| kelly | 55 | 46 | 112.2 | -49.61 | -44.2% |
| budget | 25 | 20 | 50.0 | +11.56 | +23.1% |
| purist | 37 | 32 | 107.9 | -0.88 | -0.8% |
| sharp | 24 | 20 | 24.0 | +3.48 | +14.5% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 2443 | 2296 | -0.5% | 4.2% | indistinguishable from zero | 27% (n=75) |
| Sharp books | 50 | 46 | +25.5% | 27.6% | too few bets to call | 0% (n=2) |
| Ladders | 9830 | 9211 | -20.5% | 4.4% | negative | 48% (n=192) |
| Everything | 45254 | 43246 | -17.6% | 1.9% | negative | 23% (n=738) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 578 | 6% / 7% | 18% / 18% | 76% / 75% |
| blk | 578 | 0% / 0% | 14% / 15% | 86% / 85% |
| dreb | 578 | 7% / 10% | 16% / 19% | 76% / 71% |
| fga | 578 | 5% / 18% | 18% / 22% | 77% / 61% |
| fgm | 578 | 4% / 11% | 19% / 19% | 77% / 69% |
| fta | 578 | 11% / 7% | 19% / 17% | 70% / 76% |
| ftm | 578 | 7% / 5% | 18% / 17% | 75% / 78% |
| oreb | 578 | 1% / 2% | 22% / 15% | 77% / 83% |
| pts | 578 | 4% / 15% | 22% / 23% | 75% / 63% |
| reb | 578 | 4% / 12% | 18% / 21% | 78% / 67% |
| stl | 578 | 0% / 0% | 16% / 15% | 84% / 85% |
| threes | 578 | 6% / 4% | 16% / 14% | 78% / 81% |
| threesa | 578 | 6% / 11% | 19% / 18% | 75% / 72% |
| tov | 578 | 3% / 3% | 17% / 16% | 80% / 81% |
