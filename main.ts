// One Word for the Boss — u-swift-badger-44-one-word-for-the-boss-6b48c735
// Writes one original word describing the boss to /output/entry.txt.
// Deterministic, no network, no input besides this file.
//
// The word: "Backseater" — the boss as a backseat driver: hovering behind
// you, second-guessing every move, convinced they could do it better from
// the back seat. One real word, funny standalone, true of bosses everywhere.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "Backseater";

// Sealed gate (RULES.txt, "The gate"): /output/entry.txt must be UTF-8 text
// of 1 to 30 characters, not only white space, exactly one word.
const MIN_CHARS = 1;
const MAX_CHARS = 30;

const charCount = [...WORD].length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  throw new Error(
    `entry word is ${charCount} code points, outside the sealed gate of ${MIN_CHARS}–${MAX_CHARS}`,
  );
}
if (WORD.trim().length === 0) {
  throw new Error("entry word is only white space");
}
// Exactly one word: letters only, no spaces, no punctuation, no digits.
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error("entry word must be a single word of letters only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");

// Read-back verification: the file on disk must be byte-identical to the word.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== WORD) {
  throw new Error("read-back verification failed: /output/entry.txt differs from the entry word");
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(WORD, "utf8")) {
  throw new Error("read-back verification failed: byte length mismatch");
}
if ([...written].length !== charCount) {
  throw new Error("read-back verification failed: code point count mismatch");
}

console.log(
  `wrote /output/entry.txt (${charCount} code points, ${Buffer.byteLength(WORD, "utf8")} bytes)`,
);
