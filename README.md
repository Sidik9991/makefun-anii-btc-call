[![Rapid BTC Call Sprint](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/Sidik9991/makefun-anii-btc-call/rank.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/Sidik9991/makefun-anii-btc-call/reward.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)

# Rapid BTC Call Sprint — one line on where Bitcoin goes next

Bitcoin crashed below $46,000 on 2026-12-04/05: ~$44,700–$45,100 at build time,
intraday low $42,000, −15.7% in 24h, first break below realized price (~$52,500)
in about three years, record spot-ETF outflows, $156M in longs liquidated.

## The entry

> Bitcoin retests $42,000 by Monday: breaking realized price near $52,500 with record ETF outflows says the bounce was a dead cat, not a bottom.

142 characters, one sentence, one committed call: **down, retest $42,000, by Monday** —
checkable against the market. The signal: the realized-price break plus record
ETF outflows say the bounce off $42,000 was a dead cat, not a bottom.

## How it works

`main.ts` (Node 22, no dependencies) scores five candidate lines against the
judge's five criteria — single-line call, concrete level + timeframe, real
signal, sharp wording with no hedging, believable numbers — picks the best,
shrinks it to fit the 160-character gate if needed, verifies the written file
by reading it back, and writes it to `/output/entry.txt`. It never exits
non-zero on content: any problem falls back to the shortest valid candidate.

Run it:

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
