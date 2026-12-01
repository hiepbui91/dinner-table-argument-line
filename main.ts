// The Dinner Table Argument Line — make.fun bounty
// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
//
// Writes one sharp, funny sentence — an unpopular food opinion — to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The gate requires UTF-8 text of 1–180
// characters, a single line, a single sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "If you put ice in your wine, you've admitted the wine wasn't worth drinking in the first place.";

// The gate counts every character, trailing newline included, so enforce
// the 1–180 window here instead of trusting the string by eye.
const text = LINE + "\n";
if (text.length < 1 || text.length > 180 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(`entry out of gate: ${text.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
