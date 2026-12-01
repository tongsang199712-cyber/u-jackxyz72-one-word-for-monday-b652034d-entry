// Entry for the make.fun bounty "One Word for Monday".
// Writes one word (1-20 characters, no spaces) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this word: start + day, built the way Sunday is sun + day,
// so it reads as a weekday name rather than a mood or a joke. It is
// brisk, says itself in one breath, and drops into every sentence
// Monday goes in: "See you Startday", "Startday morning".
const WORD = "Startday";

// Validate before writing, so a bad word fails fast and never
// leaves a stale or invalid file behind in the output directory.
if (WORD.length < 1 || WORD.length > 20) {
  throw new Error(`word is ${WORD.length} characters, must be 1-20`);
}
if (/\s/.test(WORD)) throw new Error("word must contain no whitespace");
// A weekday name reads as one name: letters only, no digits,
// punctuation or hyphens that would split it into pieces.
if (/[^A-Za-z]/.test(WORD)) {
  throw new Error("word must contain letters only");
}
// Capitalised like a weekday: the first letter is uppercase and the
// rest are lowercase, so "Startday" never drifts into "startday".
if (WORD[0] !== WORD[0].toUpperCase() || WORD.slice(1) !== WORD.slice(1).toLowerCase()) {
  throw new Error("word must be capitalised like a weekday name");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== WORD) throw new Error("read-back mismatch");
console.log(`wrote ${WORD.length} characters to ${outPath}`);
