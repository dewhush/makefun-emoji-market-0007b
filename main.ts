import { mkdirSync, writeFileSync } from "node:fs";

// HEADSTONE: Bitcoin below its own grave — -50% YTD, $4B liquidated, record ETF outflows.
// One glyph, no words: the market's obituary for today.
// Dec 5 2026: BTC -14% day, -50% YTD, $4B liquidated, Fear&Greed 9 — a funeral, not a dip.
const EMOJI = "\u{1FAA6}";

function assertOneEmoji(value: string): void {
  if (/\s/.test(value)) {
    throw new Error("Entry must not contain whitespace");
  }
  if (/[\p{L}\p{N}]/u.test(value)) {
    throw new Error("Entry must not contain words, letters, or digits");
  }
  const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(value)];
  if (graphemes.length !== 1) {
    throw new Error(`Entry must be exactly one emoji (one grapheme); got ${graphemes.length}`);
  }
  if (!/\p{Extended_Pictographic}/u.test(value)) {
    throw new Error("Entry must be a single emoji glyph");
  }
}

assertOneEmoji(EMOJI);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");

console.log(EMOJI);
console.log(
  [...EMOJI]
    .map((cp) => "U+" + cp.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0"))
    .join(" "),
);
