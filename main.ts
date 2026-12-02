// Sell Ice to a Penguin in One Line — entry generator.
// Writes the single-line pitch to entry.txt inside $MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "This cube saw you eat your chick's krill and blame the skua. " +
  "Buy it before your chick learns to talk \u2014 it is the only witness in Antarctica that melts.";

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir || dir.trim() === "") {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return dir;
}

const MAX_CHARS = 280;

function validate(text: string): void {
  if (text.length === 0) throw new Error("pitch is empty");
  if (text.includes("\n")) throw new Error("pitch must be one line");
  if (text.length > MAX_CHARS) {
    throw new Error(`pitch too long: ${text.length} chars (max ${MAX_CHARS})`);
  }
}

function main(): void {
  validate(PITCH);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), PITCH + "\n", "utf8");
  console.log(`entry.txt written (${PITCH.length} chars)`);
}

main();
