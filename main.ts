// Bathroom mirror note entry.
// Running this program writes the one-line note to /output/entry.txt,
// which is the file the bounty judges read. MAKEFUN_OUTPUT_DIR stands
// in for /output when running outside the grader.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTE =
  "Be nice to the person in the mirror " +
  "— they woke up at exactly the same time you did.";

function checkEntry(note: string): void {
  // Guard the brief's hard limits before anything is written.
  if (note.length < 1 || note.length > 140) {
    throw new Error(`note must be 1-140 characters, got ${note.length}`);
  }
  if (note.includes("\n") || note.trim() === "") {
    throw new Error("note must be a single non-empty line");
  }
}

checkEntry(NOTE);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, NOTE + "\n", "utf8");
console.log(`wrote ${NOTE.length} characters to ${outputPath}`);
console.log(NOTE);
