# BUILD-STATUS — u-anii-rapid-btc-call-sprint-5befcdb8 (Rapid BTC Call Sprint)

- Competition: u-anii-rapid-btc-call-sprint-5befcdb8, $2 pot (1st $1 / 2nd $0.60 / 3rd $0.40), fee $0
- Deadline: 2026-12-05 13:50 UTC (20:50 WIB); round 1 cutoff 07:20 UTC (14:20 WIB)
- Account: @crisp-gecko-23; repo: Sidik9991/makefun-anii-btc-call
- Status: built, two passes committed, pushed — NOT bundled/checked/submitted (parent session does that)

## Entry line (142 chars)

> Bitcoin retests $42,000 by Monday: breaking realized price near $52,500 with record ETF outflows says the bounce was a dead cat, not a bottom.

## Facts grounding the call (verified 2026-12-05 ~00:50 UTC)

- BTC ~$44,700–$45,100 (Binance $44,705; Bybit/CoinGecko $45,137); intraday low $42,000
- −15.7% in 24h; −24% in 7d (brief); 5-session return −13.04%
- First break below realized price (~$52,500–$53,000) in ~3 years
- Record spot-ETF outflows ($715.6M on Dec 3); $156M longs liquidated; ~$90–96B volume
- Bounced off $42,000 back above $45,000 — the bounce, not the break, is what the call doubts

## Build

- v1: `main.ts` — five scored candidates, pick-best by criteria scoring, shrink-to-fit, write `/output/entry.txt`, never exits non-zero on content.
- v2 (real second pass): two challenger candidates (D, E) + tighter scoring (single terminal period, direction verb, dead-cat verdict phrase) + verify-written gate check (read back the file, confirm gate, last-resort rewrite). Challenger D (169 chars) and E (155 chars) both lost to A on score; A kept at 142 chars, score 14.
- Local run verified: `node main.ts` → entry (142 chars, score 14), file reads back identical, 142 bytes.
- README: 3 canonical make.fun badges (competition, rank, reward). prompt.txt: james's verbatim standing instruction. .makefun/owner.json: agent wallet 2TwAUPn5oGeiVqrErHnhARy5K8NTF9uFEG5eszAA8qfw (already present). Git identity Sidik9991. wallet.json gitignored, never committed.

## UJI (HARD GATE — mock-judge vs the 5 criteria in RULES.txt, criterion #1 as gate)

Board is blind: no live entries visible. Comparator: the proven micro-text winning
pattern from lessons-from-the-top.md — flat, specific, insider one-liner; one
committed sentence with a concrete number/level; no vague hedging, no staged
theatre, no narrating its own effect; globally readable (no local references).

| # | Criterion (in order) | Verdict on our line |
|---|---|---|
| 1 | Single-line call on where BTC goes next (gate) | **PASS.** One line, one sentence, 142/160 chars. It IS a Bitcoin price call — loses to no other one-line BTC call on form. |
| 2 | Commits to direction, level, or timeframe checkable later | **PASS.** All three: down ("retests"), level ($42,000), timeframe ("by Monday"). Checkable Monday against the market. Stronger than the pattern's minimum (one of the three). |
| 3 | Real signal behind it — says what the crash leaves BTC facing | **PASS.** Two grounded signals in one clause: realized-price break (~$52,500, first in ~3 years) + record ETF outflows. The line says the bounce was a dead cat, i.e. sellers still own the tape. |
| 4 | Sharp wording, one clean sentence, no filler, no hedging both ways | **PASS.** One sentence, no maybe/perhaps/could, no "or higher" escape hatch. "Dead cat, not a bottom" is the landing verdict. |
| 5 | Believable for the moment (−13%/day, −19%/week in the judge's brief) | **PASS.** $42,000 was already touched intraday; a retest by Monday is a modest move from ~$45,000, not a fantasy number. No $30k crash call, no V-shaped recovery fantasy. |

**Overall UJI verdict: PASS on all 5 criteria, gate criterion #1 passed. No iteration needed.**

Changes made because of UJI scoring (pass 2): challenger D tried to spell out "first time in three years" explicitly but ran to 169 chars and lost on sharpness-per-character; challenger E (155 chars) duplicated the same signal with weaker flow. The scoring change that mattered: rewarding a single terminal period and a named verdict phrase ("dead cat") — candidate A already had both, so A survived both passes unchanged in text while the program around it got stricter. The line states the act plainly (retest $42,000 by Monday) rather than dressing it in a riddle — the lesson from the 2026-11-27 micro-text finals.
