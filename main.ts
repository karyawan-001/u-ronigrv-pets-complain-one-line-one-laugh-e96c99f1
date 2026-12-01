import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pets Complain: one line in a dog's voice, airing a grievance about its human.
// The joke: the dog caught its human "cheating" — coming home smelling of
// other dogs — and is expected to pretend nothing happened. Jealousy told
// through a dog's nose: a specific small grievance, a fresh angle (not
// walks, dinner or the vacuum), and it lands on the first read.
// The line is 104 characters, inside the 1-140 gate.
const ENTRY =
  "You leave for eight hours, come home smelling like other dogs, and expect me to pretend I didn't notice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Bounty gate: UTF-8, 1-140 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`Entry must be 1-140 chars, got ${ENTRY.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry (${ENTRY.length} chars) to ${join(outDir, "entry.txt")}`);
