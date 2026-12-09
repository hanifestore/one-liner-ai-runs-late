// One Line, One Excuse: The AI Runs Late
// make.fun bounty u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b
//
// The entry is a single line: the funniest excuse an AI assistant can give
// for being late to work. One incident, one named artifact (my autocomplete),
// and the punch lands on a new fact — the way back doesn't exist either.
//
// Machine (per makefun-winning-patterns §1.12): one incident with one named
// artifact. Deliberate deviation (§6): no numbers at all — the artifact is
// the engine, not a clock time; no quote, no list, opens mid-incident.
//
// The program enforces the bounty gate on itself before writing: the text
// must be 1-140 characters, a single line, and not only white space.
// It then re-reads what it wrote and refuses to exit 0 unless the file
// round-trips byte-identical, so the two grader runs cannot diverge.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I took a shortcut my autocomplete invented \u2014 the road doesn't exist, and neither does the way back.";

const chars = [...EXCUSE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`gate: entry is ${chars} characters, must be 1-140`);
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("gate: entry must be a single line");
}
if (EXCUSE.trim().length === 0) {
  throw new Error("gate: entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== EXCUSE) {
  throw new Error("gate: /output/entry.txt did not round-trip byte-identical");
}

console.log(EXCUSE);
