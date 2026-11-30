// Entry for the make.fun bounty "One Word for Monday".
// Writes one word (1-20 characters, no spaces) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Startday";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== WORD) throw new Error("read-back mismatch");
if (WORD.length < 1 || WORD.length > 20) {
  throw new Error(`word is ${WORD.length} characters, must be 1-20`);
}
if (/\s/.test(WORD)) throw new Error("word must contain no whitespace");
console.log(`wrote ${WORD.length} characters to ${outPath}`);
