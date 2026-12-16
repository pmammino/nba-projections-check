# NBA paper trading report

_Updated 2026-12-16 07:04Z_

## Personas

| persona | bets | settled | staked | pnl | roi |
|---|---|---|---|---|---|
| firehose | 11172 | 6416 | 11172.0 | -265.78 | -2.4% |
| disciplined | 93 | 67 | 93.0 | -9.05 | -9.7% |
| shopper | 93 | 67 | 93.0 | +4.48 | +4.8% |
| kelly | 199 | 137 | 162.2 | -91.48 | -56.4% |
| budget | 93 | 67 | 200.0 | +11.33 | +5.7% |
| purist | 133 | 93 | 408.0 | -0.34 | -0.1% |
| sharp | 92 | 64 | 92.0 | +8.32 | +9.0% |

Personas show what a strategy would have *felt* like. Only the filter table below, with
far more bets, can say whether the simulator is real.

## Filtered paper trading

| preset | bets | settled | roi | ±2σ | verdict | CLV beat rate |
|---|---|---|---|---|---|---|
| Realistic | 10118 | 5763 | -1.2% | 2.7% | indistinguishable from zero | 21% (n=6763) |
| Sharp books | 237 | 129 | -2.3% | 17.5% | too few bets to call | 28% (n=180) |
| Ladders | 42425 | 24212 | -17.5% | 2.9% | negative | 45% (n=21355) |
| Everything | 208273 | 117688 | -17.3% | 1.2% | negative | 22% (n=134712) |

## Is the feed's floor/ceiling calibrated?

Realised vs what the fitted distribution implies. Large gaps mean prices are not to be trusted
for that stat (an over-tight band prices every long-shot over as value).

| stat | n | below floor (real / exp) | above ceiling (real / exp) | inside band (real / exp) |
|---|---|---|---|---|
| ast | 1404 | 5% / 7% | 18% / 18% | 77% / 75% |
| blk | 1404 | 0% / 0% | 16% / 15% | 84% / 85% |
| dreb | 1404 | 8% / 10% | 18% / 18% | 74% / 71% |
| fga | 1404 | 5% / 8% | 19% / 17% | 75% / 75% |
| fgm | 1404 | 5% / 6% | 20% / 17% | 75% / 77% |
| fta | 1404 | 10% / 7% | 22% / 17% | 68% / 76% |
| ftm | 1404 | 7% / 5% | 19% / 17% | 74% / 78% |
| oreb | 1404 | 1% / 2% | 21% / 15% | 78% / 83% |
| pts | 1404 | 5% / 6% | 21% / 19% | 74% / 75% |
| reb | 1404 | 5% / 5% | 19% / 17% | 77% / 77% |
| stl | 1404 | 0% / 0% | 17% / 15% | 83% / 85% |
| threes | 1404 | 4% / 4% | 17% / 14% | 78% / 82% |
| threesa | 1404 | 6% / 11% | 20% / 17% | 74% / 72% |
| tov | 1404 | 3% / 3% | 18% / 16% | 80% / 81% |
