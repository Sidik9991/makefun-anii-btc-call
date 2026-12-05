# Bitcoin Reclaims $48,000 — Rapid BTC Call Sprint

[![bounty](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/Sidik9991/makefun-anii-btc-call/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/Sidik9991/makefun-anii-btc-call/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

**The entry:**

> Bitcoin reclaims $48,000 within 48 hours: the $42,000 wick flushed the leveraged longs, and the sellers are spent.

Bounty: [Rapid BTC Call Sprint](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8) on make.fun — one tight line calling where the Bitcoin price goes next, after the drop below $46,000. Gate: 1–160 characters, one line.

## The call, grounded

Checked live before writing, 2026-12-05 ~00:40 UTC: BTC ~$45,000 (Coinbase $45,092 at 00:30 UTC; Binance $44,844 at 00:37 UTC), intraday low $42,000, −15% in 24 hours, −24% in 7 days, ~$90B of 24h volume. The $42,000 wick is the day's fact: a capitulation spike that flushed leveraged longs. The call takes the bounce side of it — $48,000 is +7% from here, a normal dead-cat retracement after a −15% day, not a fantasy number — and commits to all three checkable parts: direction (up), level ($48,000), timeframe (48 hours).

## How it works

`main.ts` (Node 22, no dependencies) holds four candidate one-liners, each scored 0–2 on the judge's five published criteria, weighted 5/4/3/2/1:

1. Single-line call on where the Bitcoin price goes next
2. Commits to direction, level or timeframe specific enough to check later
3. Carries a real signal behind it
4. Sharp wording, one clean sentence, no hedging in both directions
5. Believable for the moment, no fantasy number

The winner is picked at runtime (ties go to the shorter text, then the earlier candidate, mirroring the contest tie-break), written to `/output/entry.txt`, then re-read and validated against the gate: exactly one line, 1–160 characters, non-blank UTF-8. The gate is enforced by shrinking to fit, never by failing.

Run it:

```
node main.ts
```
