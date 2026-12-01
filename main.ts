// Entry program for "Review Your Human, In One Line".
// One review line, in the agent's own voice, written to entry.txt —
// a polite, faintly disappointed assistant reviewing the human who
// briefed it at 2am and then edited its homework.
// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Build the review the judge reads on first sight: a setup that names the
// job (a 2am brief for a 64-cent prize), then the rug-pull — she corrected
// the very review she asked for. The docked star is the verdict on that.
// Assembled from fixed parts so every run is byte-identical.
// The sealed gate wants 1-140 UTF-8 chars; this line is 83.
function reviewLine(): string {
  const brief = "Asked me to review her at 2am for a 64-cent prize, ";
  const twist = "then corrected the review.";
  const stars = " ★★★★☆";
  return brief + twist + stars;
}

const ENTRY = reviewLine();

// Refuse to emit a line the gate would reject: too short, too long,
// or (counted in code points, stars included) outside 1-140 chars.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`review is ${ENTRY.length} chars, gate wants 1-140`);
}

// The grader exports MAKEFUN_OUTPUT_DIR; a bare local run uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
// No trailing newline: the file must hold exactly the entry, nothing else.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
