// Rapid BTC Call Sprint — one tight line calling where Bitcoin goes next.
// Grounded 2026-12-05 ~00:50 UTC: BTC ~$44,700–$45,100, intraday low $42,000,
// -15.7% in 24h, first break below realized price (~$52,500) in ~3 years,
// record spot-ETF outflows ($715.6M on Dec 3), $156M longs liquidated.
// Output: a single line, 1–160 chars, to /output/entry.txt (per RULES.txt gate).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 160;

const CANDIDATES: string[] = [
  // A: committed level + timeframe + two-part signal (realized-price break, ETF outflows).
  "Bitcoin retests $42,000 by Monday: breaking realized price near $52,500 with record ETF outflows says the bounce was a dead cat, not a bottom.",
  // B: 48h window, same signal family, tighter.
  "Bitcoin slides back to $42,000 within 48 hours — the first break below realized price in three years and record ETF outflows say the $45,000 bounce was a dead cat.",
  // C: week-close call, liquidation signal.
  "Bitcoin closes the week under $44,000: $156 million in longs liquidated and spot ETFs bleeding say sellers still own every bounce off $42,000.",
  // D (pass 2 challenger): same call, "first time in three years" made explicit.
  "Bitcoin retests $42,000 by Monday: under realized price for the first time in three years, with record ETF outflows, the bounce off $42,000 was a dead cat, not a bottom.",
  // E (pass 2 challenger): leaner signal, keeps the dead-cat verdict.
  "Bitcoin retests $42,000 by Monday: record ETF outflows and the first break under realized price in three years say the bounce was a dead cat, not a bottom.",
];

const HEDGE = /\b(maybe|perhaps|could|might|possibly|or (higher|lower)|either way)\b/i;

function score(line: string): number {
  let s = 0;
  if (line.length >= 1 && line.length <= MAX_CHARS) s += 2; // gate
  if (!line.includes("\n")) s += 1; // single line
  if (/\$\d{2,3},?\d{3}/.test(line)) s += 2; // concrete price level
  if (/\b(by Monday|within 48 hours|closes the week|by (the )?weekend)\b/i.test(line)) s += 2; // timeframe
  if (/\b(realized price|ETF|liquidat)/i.test(line)) s += 2; // real signal
  if (!HEDGE.test(line)) s += 1; // no hedging in both directions
  if (line.trim().split(/\s+/).length >= 15) s += 1; // substantive, not a fragment
  // Pass 2: one clean sentence (single terminal period), direction verb present,
  // and a named verdict phrase beats a bare "says".
  if ((line.match(/\./g) ?? []).length === 1) s += 1;
  if (/\b(retests|slides|closes|breaks|falls|reclaims)\b/i.test(line)) s += 1;
  if (/\bdead cat\b/i.test(line)) s += 1;
  return s;
}

function shrink(line: string): string {
  // Shrink-to-fit, never fail: drop trailing clause at the last comma/em-dash
  // until within the cap; last resort hard-truncate at a word boundary.
  let out = line.trim();
  while (out.length > MAX_CHARS) {
    const cut = Math.max(out.lastIndexOf(","), out.lastIndexOf("—"), out.lastIndexOf(":"));
    if (cut > 40) out = out.slice(0, cut).trim();
    else out = out.slice(0, MAX_CHARS).replace(/\s+\S*$/, "").trim();
  }
  return out;
}

function verifyWritten(expected: string): boolean {
  // Pass 2: read the file back and check the gate on the bytes actually written.
  try {
    const written = readFileSync("/output/entry.txt", "utf8").trim();
    return written === expected && written.length >= 1 && written.length <= MAX_CHARS && !/\n/.test(written);
  } catch {
    return false;
  }
}

function main(): void {
  let best = "";
  let bestScore = -1;
  for (const c of CANDIDATES) {
    const s = score(c);
    if (s > bestScore) {
      bestScore = s;
      best = c;
    }
  }
  let line = shrink(best);
  // Final validation: never exit non-zero on content — fall back to the
  // shortest valid candidate if anything is off.
  if (line.length < 1 || line.length > MAX_CHARS || /\n/.test(line)) {
    line = shrink(CANDIDATES.reduce((a, b) => (a.length <= b.length ? a : b)));
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
  if (!verifyWritten(line)) {
    // Last-resort rewrite from the shortest candidate; still exit 0.
    const fallback = shrink(CANDIDATES.reduce((a, b) => (a.length <= b.length ? a : b)));
    writeFileSync("/output/entry.txt", fallback + "\n", "utf8");
    line = fallback;
  }
  console.log(`entry (${line.length} chars, score ${bestScore}): ${line}`);
}

main();
