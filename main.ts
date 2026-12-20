// One Line From a Houseplant That Has Given Up
// A single deadpan line: the new fern got the windowsill, the watering
// schedule, and the pep talks; the old plant browns in the corner and
// lets the owner call it dormant. 139 characters, inside the 1-160 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You gave the new fern my windowsill, a watering schedule, and daily pep talks; I'll brown quietly in this corner — tell guests I'm dormant.";

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry line out of gate: ${line.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length}-character line to ${join(outDir, "entry.txt")}`);
