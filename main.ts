import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-line pancake recipe, split into its three beats so each can be
// checked against the brief on its own: batter, method, and the trick.
// Joining them with single spaces reproduces the entry verbatim.
const BATTER =
  "200g flour, 240g buttermilk (4:5), 12g baking powder, 20g sugar, 3g salt, 1 split egg, 30g butter.";
const METHOD =
  "Rest 15 min. 60g scoops at 190C, flip at popped bubbles (~90s), 45s more.";
const TRICK = "Trick: whipped white last.";
const ENTRY = `${BATTER} ${METHOD} ${TRICK}`;
const MAX = 200;

function assertWithinLimit(entry: string): void {
  if (entry.length > MAX) {
    throw new Error(`Entry is ${entry.length} chars, over the ${MAX} limit`);
  }
}

function resolveOutputDir(): string {
  // The harness points MAKEFUN_OUTPUT_DIR at its collection folder;
  // locally, fall back to an output/ folder beside this file.
  return (
    process.env.MAKEFUN_OUTPUT_DIR ??
    join(dirname(fileURLToPath(import.meta.url)), "output")
  );
}

function writeEntry(entry: string): void {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file is the entry and nothing else.
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
}

function main(): void {
  assertWithinLimit(ENTRY);
  writeEntry(ENTRY);
  console.log(ENTRY);
  console.log(`Length: ${ENTRY.length}/${MAX} characters`);
}

main();
