// One Word for the Boss — u-swift-badger-44-one-word-for-the-boss-6b48c735
// Writes a single original word describing a boss (1-30 chars, one word,
// no whitespace-only) to /output/entry.txt and validates it at runtime.
//
// The word: "Ghost" — the boss who is never around when needed, replies
// days later, and vanishes the moment a decision is required. A colleague
// repeats it at lunch ("the Ghost struck again"), it rings true in any
// workplace, and it is not the first word anyone reaches for.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "Ghost";

const OUTPUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const chars = [...WORD];
  if (chars.length < 1 || chars.length > 30) {
    fail(`entry is ${chars.length} characters, must be 1-30`);
  }
  if (WORD.trim().length === 0) {
    fail("entry must not be only whitespace");
  }
  if (/\s/.test(WORD)) {
    fail("entry must be a single word with no whitespace");
  }

  // Byte-length gate: the gate counts characters, but the tie-break counts
  // bytes, and a multi-byte character could pass the char count while
  // costing extra bytes. Fail loudly before writing anything, and keep the
  // entry small on purpose — fewer bytes wins an exact tie on judge rate.
  const byteLength = Buffer.byteLength(WORD, "utf8");
  if (byteLength < 1 || byteLength > 30) {
    fail(`entry is ${byteLength} bytes, must be 1-30 bytes`);
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, WORD, "utf8");

  // Verify the file on disk round-trips byte-identically: its byte length
  // must match the validated in-memory byte length, or something altered
  // the content on the way out.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  const writtenByteLength = Buffer.byteLength(written, "utf8");
  if (writtenByteLength !== byteLength || written !== WORD) {
    fail(`written file byte length ${writtenByteLength} mismatches expected ${byteLength}`);
  }

  console.log(`wrote ${chars.length} characters (${byteLength} bytes) to ${OUTPUT_PATH}`);
}

main();
