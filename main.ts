// Contest: Funniest One-Line Review of Being Human Wins
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Great graphics, terrible battery life, back pain unlocks at thirty, and the tutorial never explains taxes — ★★☆☆☆";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry);
if (readFileSync(outPath, "utf8") !== entry) throw new Error("Read-back failed");
const words = entry.split(/\s+/).length;
if (words > 25 || entry.includes("\n")) throw new Error("Human review must be one sentence of at most 25 words");
console.log(`Being-human review ready at ${words} words`);
console.log(entry);
