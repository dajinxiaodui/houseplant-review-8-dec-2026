// houseplant-review-8-dec-2026
//
// Writes the entry for make.fun's "Your Houseplant's One-Line Review of You":
// a single line, at most 199 characters, the one-line performance review
// a houseplant would write about its caretaker, in the plant's own voice.
//
// The line is a fixed, hand-written string. There is nothing to compute:
// the program's job is only to put it, byte for byte, in /output/entry.txt
// so the sealed scorer can read it. Standard library only (node:fs).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Quarterly review: waters me like an apology, rotates me like a rotisserie, and calls my dropped leaves 'character.' I photosynthesise out of spite now. Three stars — the window was the best part.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// a single line, not only white space, with no stray control characters.
// Fail loudly with the exact rule broken instead of writing an invalid entry.
function validateLine(line: string): number {
  const length = [...line].length; // count code points, not UTF-16 units
  if (line.trim().length === 0) {
    throw new Error("entry line is blank or only whitespace; must contain text");
  }
  if (length < 1 || length > 199) {
    throw new Error(
      `entry line is ${length} characters; must be 1-199 characters`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line (no newline or carriage return)");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  for (const ch of line) {
    if (ch.codePointAt(0)! < 0x20 && ch !== "\t") {
      throw new Error(
        `entry contains a control character (U+${ch
          .codePointAt(0)!
          .toString(16)
          .padStart(4, "0")
          .toUpperCase()}); remove it`,
      );
    }
  }
  return length;
}

const length = validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read it back and prove the file holds exactly the validated line:
// a silent short write or encoding slip must fail here, not at scoring time.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("verification failed: /output/entry.txt does not match the entry line");
}

console.log(`Wrote ${length}-character entry to /output/entry.txt`);
console.log(LINE);
