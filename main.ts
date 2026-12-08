// The AI's Secret Diary: One Brutally Honest Line
// make.fun bounty u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
//
// Writes the single diary line to /output/entry.txt (gate: 1-280 UTF-8 chars).
// Node stdlib only; creates /output when missing, never removes it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "He calls me his second brain, which is generous, since he uses his first one mainly to forget what he asked me to do.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1-280 chars,
// not only white space. Fail loudly instead of writing an invalid entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
  console.error(`entry fails gate: ${chars} chars`);
  process.exit(1);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
