# NBA paper trading report

_Updated 2026-12-27 22:05Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 20143 | 11735 | 20143.0 | -509.34 | -2.5% |
| disciplined | 148 | 106 | 148.0 | -7.62 | -5.1% |
| shopper | 148 | 106 | 148.0 | +9.10 | +6.2% |
| kelly | 325 | 220 | 173.1 | -99.11 | -57.3% |
| budget | 148 | 106 | 310.0 | +19.76 | +6.4% |
| purist | 217 | 152 | 692.2 | +17.84 | +2.6% |
| sharp | 146 | 103 | 146.0 | +16.01 | +11.0% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 18306 | 10586 | -1.9% | 1.9% | indistinguishable from zero | 21% (n=13147) |
| Sharp books | 381 | 224 | -2.3% | 13.2% | indistinguishable from zero | 30% (n=302) |
| Ladders | 74879 | 43926 | -20.7% | 2.0% | negative | 44% (n=40398) |
| Everything | 368760 | 217591 | -20.9% | 0.8% | negative | 22% (n=254913) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 2566 | 5% / 7% | 19% / 18% | 76% / 75% |
| blk | 2566 | 0% / 0% | 16% / 14% | 84% / 85% |
| dreb | 2566 | 8% / 10% | 19% / 18% | 73% / 72% |
| fga | 2566 | 5% / 8% | 21% / 17% | 74% / 75% |
| fgm | 2566 | 5% / 6% | 21% / 17% | 75% / 78% |
| fta | 2566 | 11% / 7% | 22% / 17% | 67% / 76% |
| ftm | 2566 | 7% / 5% | 21% / 17% | 72% / 79% |
| oreb | 2566 | 1% / 2% | 21% / 15% | 77% / 83% |
| pts | 2566 | 4% / 6% | 23% / 19% | 73% / 75% |
| reb | 2566 | 4% / 5% | 20% / 17% | 76% / 78% |
| stl | 2566 | 0% / 0% | 17% / 15% | 83% / 85% |
| threes | 2566 | 4% / 4% | 17% / 14% | 79% / 82% |
| threesa | 2566 | 6% / 11% | 21% / 17% | 73% / 72% |
| tov | 2566 | 2% / 3% | 18% / 16% | 80% / 81% |
