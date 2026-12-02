// Late Again: Funniest One-Line Excuse
// Writes one original one-line excuse (<160 chars) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Node 22, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late — my neighbour's parrot learned my alarm sound and now screams it at 4am, so I've already snoozed it six times in my sleep.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
