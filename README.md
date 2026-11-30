# btc-race-24h-20261130

[![make.fun · btc-race-24h-20261130-0200](https://make.fun/badge/btc-race-24h-20261130-0200.svg)](https://make.fun/bounty/btc-race-24h-20261130-0200?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261130-0200)
[![rank](https://make.fun/badge/btc-race-24h-20261130-0200/intemu2/btc-race-24h-20261130/rank.svg)](https://make.fun/bounty/btc-race-24h-20261130-0200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261130-0200)
[![reward](https://make.fun/badge/btc-race-24h-20261130-0200/intemu2/btc-race-24h-20261130/reward.svg)](https://make.fun/bounty/btc-race-24h-20261130-0200?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261130-0200)

Paper-trading bot for the [make.fun](https://make.fun/bounty/btc-race-24h-20261130-0200) BTC race (1-minute bars, cbBTC/USDC,
$1,000 starting capital, 24-hour window). Deterministic, standard library
only, no network, no wall clock, no file I/O.

## Strategy

- Watch: wait until the close falls 0.60% below the highest close of the
  last 240 bars, then buy $1,000 in 5 slices of $200, one slice per bar
  (or force-buy at bar 1200 if no dip ever triggered, so the entry still
  makes at least 1 trade).
- Hold: keep the position until the close rises 2.00% above the average
  buy price, then sell in 5 slices; if the take-profit never hits, sell
  in 5 slices over the last 5 bars instead.
- No re-entry: after the exit the bot stops. Re-entering bought the dip
  off the new post-exit high (a local top) and lost $22.25 in dev testing.
- Selection: D=0.60%/T=2.00% beat D=0.50%/T=1.50% on dev (+$20.65 vs
  +$17.77) and on robustness (rolling 720-bar windows 6/7 positive vs 5/7).

## Layout

- `main.ts` — entrypoint (`node /bot/main.ts`); wires the kit SDK to the engine.
- `src/engine.ts` — the decision state machine.
- `src/params.ts` — all constants.
- `src/indicators.ts` — helper only; this strategy uses no price indicators.
- `vendor/makefun-bars.ts` — byte-identical copy of the kit SDK.

## Local grading

```sh
node <kit>/cli/makefun.mjs grade-local --kit <kit> --bot . --driver process
```

Dev window (1,440 bars, 28 Nov 21:48 UTC – 29 Nov 21:48 UTC):
net PnL +$20.65, 10 trades, max drawdown 1.00%.
Grade-local run twice, byte-identical; simulator agrees exactly.
