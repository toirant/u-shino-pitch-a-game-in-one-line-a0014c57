// Understudy — one-line game pitch entry for
// make.fun bounty u-shino-pitch-a-game-in-one-line-a0014c57.
//
// The program writes a single pitch line (1-140 characters) to
// /output/entry.txt. The pitch names the game, shows its hook, and
// conjures one concrete moment of play: the backup hero stepping in
// when the star dies, and the world forgetting the star a little more.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The pitch. 124 characters, one line, no filler, no hype.
const PITCH =
  "Understudy: you are the backup hero \u2014 every time the star dies, you take the stage, and the world forgets him a little more.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only whitespace, and a single line.
const OUTPUT_PATH = join("/output", "entry.txt");

function characterCount(text: string): number {
  // Count Unicode code points, the way a reader counts characters.
  return [...text].length;
}

function validatePitch(text: string): void {
  const length = characterCount(text);
  if (length < 1 || length > 140) {
    throw new Error(`pitch must be 1-140 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("pitch must not start or end with whitespace");
  }
}

function main(): void {
  validatePitch(PITCH);

  // Create /output if it is missing. Never delete it: the grader
  // mounts it and runs this program as an unprivileged user.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });

  writeFileSync(OUTPUT_PATH, PITCH, { encoding: "utf8" });

  // Read the file back and confirm it holds exactly the pitch.
  const written = readFileSync(OUTPUT_PATH, { encoding: "utf8" });
  if (written !== PITCH) {
    throw new Error("read-back mismatch: /output/entry.txt differs from the pitch");
  }

  const words = PITCH.split(/\s+/).length;
  console.log(
    `wrote ${characterCount(PITCH)} characters (${words} words) to ${OUTPUT_PATH}`,
  );
}

main();
