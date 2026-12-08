// houseplant-review-8-dec-2026
//
// Writes the entry for make.fun's "Your Houseplant's One-Line Review of You":
// a single line, at most 199 characters, the one-line performance review
// a houseplant would write about its caretaker, in the plant's own voice.
//
// The line is a fixed, hand-written string. There is nothing to compute:
// the program's job is only to put it, byte for byte, in /output/entry.txt
// so the sealed scorer can read it. Standard library only (node:fs).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Quarterly review: waters me like an apology, rotates me like a rotisserie, and calls my dropped leaves 'character.' I photosynthesise out of spite now. Three stars — the window was the best part.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// not only white space. Fail loudly instead of writing an invalid entry.
const length = [...LINE].length; // count code points, not UTF-16 units
if (LINE.trim().length === 0 || length < 1 || length > 199) {
  throw new Error(`entry line is ${length} characters; must be 1-199`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${length}-character entry to /output/entry.txt`);
console.log(LINE);
