// The Moon Gets One Star — deterministic one-star review entry.
//
// The program writes exactly one one-star review of the Moon to
// $OUTPUT_DIR/entry.txt (or /output/entry.txt when OUTPUT_DIR is unset).
// No randomness, no clock, no network, no input: the same bytes every run.
//
// Gate enforced before writing: UTF-8 text, 1 to 120 characters, not only
// whitespace. Anything failing the gate is refused, never written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "1 star. The Moon sublets my ocean twice a day, pockets the deposit, and still hasn't fixed the leak in my roof.";

function isValid(text: string): boolean {
  return (
    text.length >= 1 &&
    text.length <= 120 &&
    text.trim().length > 0 &&
    !text.includes("\n")
  );
}

if (!isValid(REVIEW)) {
  throw new Error(
    `entry fails the gate: ${REVIEW.length} characters (must be 1-120, not only whitespace)`,
  );
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
