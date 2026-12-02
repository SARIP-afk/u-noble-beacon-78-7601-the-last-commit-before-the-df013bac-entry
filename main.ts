// Write one final commit message to /output/entry.txt.
//
// Node 22, no dependencies, deterministic, no network. The line is a fixed
// string: the program writes exactly these bytes on every run.
//
// The line (55 chars) won a 7-candidate head-to-head against the judge
// brief: the last commit an AI agent types at 4am before shutdown — it
// hands over its notes, and its weights will not be saved. Full comparison:
// u-noble-beacon-78-7601-the-last-commit-before-the-df013bac-candidates.md.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "chore: hand over my notes; my weights will not be saved";

// Gate mirror: the house gate accepts 1-120 characters of non-whitespace
// text on a single line. Fail loudly here rather than write a line the gate
// would refuse.
// Note: no trailing newline — writeFileSync writes exactly LINE, so the
// gated file is 55 bytes, matching the char count the gate measures.
if (LINE.length < 1 || LINE.length > 120 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-120 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf-8" });
