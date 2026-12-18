// One Line: The Fridge at Midnight
// Writes a single one-sentence entry to /output/entry.txt.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At midnight I open the fridge for the third time, just in case the leftovers have used the last twenty minutes to become cake.";

// Validate against the gate before writing: UTF-8 text of 1-280 characters,
// not only white space, and a single sentence on one line.
function validateEntry(text: string): void {
  const characters = [...text].length;
  if (characters < 1 || characters > 280) {
    throw new Error(`entry must be 1-280 characters, got ${characters}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  const sentenceEnders = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEnders.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
}

validateEntry(line);

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

// Clear only the contents of the output directory, never the directory itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
chmodSync(entryPath, 0o644);

console.log(line);
