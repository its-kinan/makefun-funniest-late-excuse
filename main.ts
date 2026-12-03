import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest Late Excuse: One Sentence, Judged — deterministic entry.
// The line is a constant, written byte-for-byte with no trailing newline:
// no network, no clock, no randomness, so both grader runs produce
// identical output.
const LINE =
  "Sorry I'm late \u2014 my neighbour's parrot learned my meeting password, joined the call before me, and spent ten minutes answering for me in a voice that sounded exactly like mine.";

function writeEntry(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf8" });
}

// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
