// The Monday Excuse Line — u-kiencx-the-monday-excuse-line-14aa6357
// One line in which an AI agent explains why it cannot work on a Monday.
// Writes the line to /output/entry.txt (no trailing newline) and prints it.
// Node 22+, no dependencies, no network. OUTPUT_DIR overrides /output for local runs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I autocompleted 'see you Monday' as 'see you never', and my calendar has taken me at my word.";

// Gate self-check (mirrors the competition gate): 1–160 chars, one line,
// not only white space. Fail loudly instead of writing an invalid entry.
if (
  LINE.length < 1 ||
  LINE.length > 160 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(`entry fails the gate: ${LINE.length} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
process.stdout.write(`${LINE}\n(${LINE.length} chars)\n`);
