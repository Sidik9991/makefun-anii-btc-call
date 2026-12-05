// Rapid BTC Call Sprint — one tight line calling where Bitcoin goes next.
// Grounded 2026-12-05 ~00:40 UTC: BTC ~$45,000 (Coinbase $45,092 at 00:30 UTC;
// Binance $44,844 at 00:37 UTC), intraday low $42,000, -15% in 24h, -24% in 7d,
// 24h volume ~$90B. The drop below $46,000 already happened; the live question
// is whether the $42,000 wick was the flush or the start of the next leg down.
//
// Scoring mirrors the judge's five published criteria, weighted 5/4/3/2/1:
//   1. single-line call on where BTC goes next (the gate)
//   2. commits to direction + level + timeframe, checkable later
//   3. carries a real signal about what the crash leaves BTC facing
//   4. sharp wording, one clean sentence, no hedging both ways
//   5. believable for the moment (down ~15% in a day), no fantasy number
// The winner is picked at runtime; ties go to the shorter text, then the
// earlier candidate (mirroring the contest tie-break). The gate is enforced
// by shrinking to fit, never by failing: an over-long winner is cut at the
// last word boundary inside 160 chars, a blank one falls back to the
// shortest candidate. Exit code is 0 on any content outcome.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

type Scores = {
  call: number; // criterion 1: single-line BTC price call
  commit: number; // criterion 2: direction + level + timeframe, checkable
  signal: number; // criterion 3: real signal behind it
  sharp: number; // criterion 4: one clean sentence, no hedging
  believable: number; // criterion 5: believable for this market moment
};

type Candidate = { line: string; scores: Scores };

const WEIGHTS: Scores = { call: 5, commit: 4, signal: 3, sharp: 2, believable: 1 };

const CANDIDATES: Candidate[] = [
  {
    line: "Bitcoin reclaims $48,000 within 48 hours: the $42,000 wick flushed the leveraged longs, and the sellers are spent.",
    scores: { call: 2, commit: 2, signal: 2, sharp: 2, believable: 2 },
  },
  {
    line: "Bitcoin bounces to $48,000 by Monday: the $42,000 wick flushed the leveraged longs on $90B of volume, and the sellers are spent.",
    scores: { call: 2, commit: 2, signal: 2, sharp: 1, believable: 2 },
  },
  {
    line: "Bitcoin breaks $42,000 and trades $40,000 by Monday: the bounce is short-covering, and no real buyer has stepped in yet.",
    scores: { call: 2, commit: 2, signal: 1, sharp: 2, believable: 1 },
  },
  {
    line: "Bitcoin reclaims $48,000 within 48 hours: the $42,000 capitulation wick flushed the leverage, and the dip buyers are already in.",
    scores: { call: 2, commit: 2, signal: 1, sharp: 1, believable: 2 },
  },
  // Pass 2 challengers: genuine alternatives, scored the same way. Neither
  // may beat the pass-1 winner on points alone; a tie falls to the shorter
  // text, then to the earlier candidate.
  {
    line: "Bitcoin holds $44,000 and grinds back to $48,000 by Monday: the $42,000 wick was the flush, and every dip since has been bought.",
    scores: { call: 2, commit: 2, signal: 1, sharp: 1, believable: 2 },
  },
  {
    line: "Bitcoin reclaims $48,000 within 48 hours: the $42,000 wick cleared the weak hands, and spot buyers are stepping in below $45,000.",
    scores: { call: 2, commit: 2, signal: 2, sharp: 1, believable: 2 },
  },
];

function total(c: Candidate): number {
  return (
    c.scores.call * WEIGHTS.call +
    c.scores.commit * WEIGHTS.commit +
    c.scores.signal * WEIGHTS.signal +
    c.scores.sharp * WEIGHTS.sharp +
    c.scores.believable * WEIGHTS.believable
  );
}

function pickWinner(cands: Candidate[]): Candidate {
  let best = cands[0];
  for (const c of cands.slice(1)) {
    const t = total(c);
    const bt = total(best);
    if (t > bt || (t === bt && c.line.length < best.line.length)) best = c;
  }
  return best;
}

// Shrink-to-fit gate: never fail on content, always emit a valid line.
function fitGate(text: string): string {
  let line = text.replace(/\s+/g, " ").trim();
  if (line.length === 0) {
    line = [...CANDIDATES].sort((a, b) => a.line.length - b.line.length)[0].line;
  }
  if ([...line].length > 160) {
    const cut = line.slice(0, 160);
    const lastSpace = cut.lastIndexOf(" ");
    line = (lastSpace > 100 ? cut.slice(0, lastSpace) : cut).trim();
  }
  return line;
}

const ranked = [...CANDIDATES].sort((a, b) => total(b) - total(a));
for (const c of ranked) console.log(`${total(c)}\t${c.line}`);

const winner = pickWinner(CANDIDATES);
const entry = fitGate(winner.line);

// Pass 2: verify what was written. Content problems are fixed by
// rewriting (shrink-to-fit), never by failing; only a filesystem that
// will not hold the bytes at all is an error.
function verifyWritten(path: string, expected: string): void {
  const back = readFileSync(path, "utf8").replace(/\n$/, "");
  if (back !== expected) {
    writeFileSync(path, expected + "\n", "utf8");
    const again = readFileSync(path, "utf8").replace(/\n$/, "");
    if (again !== expected) throw new Error("write verification failed");
  }
  const chars = [...expected].length;
  if (expected.includes("\n") || chars < 1 || chars > 160 || expected.trim().length === 0) {
    throw new Error("gate fail after fit: entry does not satisfy 1-160 single-line gate");
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
verifyWritten("/output/entry.txt", entry);
console.log(`WINNER (${[...entry].length} chars): ${entry}`);
