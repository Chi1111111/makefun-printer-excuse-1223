// Page 14 plot twist — original one-line printer excuse.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback: cwd).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I jammed on page 14 again because your 47-page PDF had one page sideways, and I panicked like it was a plot twist.";

// Hard checks: one line, within the 160-character cap, no wrapping quotes.
if (entry.length > 160) {
  throw new Error(`entry too long: ${entry.length} > 160 characters`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (entry.startsWith('"') || entry.endsWith('"')) {
  throw new Error("entry must not be wrapped in quotes");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
// Read-back verification: what landed on disk must match the entry exactly.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== entry) {
  throw new Error("read-back mismatch: entry.txt differs from entry text");
}
console.log(`wrote ${outPath} (read-back verified)`);
console.log(`characters: ${entry.length}`);
