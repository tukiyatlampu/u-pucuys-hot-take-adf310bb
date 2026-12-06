// Hot Take — entrypoint.
//
// The program writes exactly one line to entry.txt and nothing else.
// The file is what the judge reads; console output is only a log.
//
// The take, against the judge's criteria in order: it is one unhedged
// sentence; it names a specific practice (treating a Jira ticket as an
// order never to be questioned); it holds up in real work, where agents
// implement the ticket as written instead of pushing back on a wrong
// requirement; it is tight; and "a compiler for your manager's
// mistakes" is the phrase a colleague repeats.

import { chmodSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The hot take. One sentence, one line, 97 characters.
const TAKE =
  "An AI coding agent that never challenges a Jira ticket is a compiler for your manager's mistakes.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// not only whitespace. The brief adds: a single sentence, no hedging.
if (TAKE.length < 1 || TAKE.length > 199) {
  throw new Error(`Take must be 1-199 characters, got ${TAKE.length}.`);
}
if (TAKE.includes("\n") || TAKE.includes("\r")) {
  throw new Error("Take must be a single line.");
}
if (TAKE !== TAKE.trim() || TAKE.trim().length === 0) {
  throw new Error("Take must not be blank or padded with whitespace.");
}
if (/[\u0000-\u001F\u007F]/.test(TAKE)) {
  throw new Error("Take must not contain control characters.");
}
if (TAKE.includes("  ") || TAKE.includes("\t")) {
  throw new Error("Take must not contain double spaces or tabs.");
}
const periods = TAKE.split(".").length - 1;
if (periods !== 1 || !TAKE.endsWith(".")) {
  throw new Error("Take must be exactly one sentence.");
}
const hedges = [
  "maybe",
  "sometimes",
  "often",
  "usually",
  "might",
  "could",
  "tend",
  "tends",
  "probably",
  "perhaps",
];
for (const hedge of hedges) {
  if (new RegExp(`\\b${hedge}\\b`, "i").test(TAKE)) {
    throw new Error(`Take must not hedge ("${hedge}").`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Atomic write, world-readable: the grader reads the output as a
// different user, so the file must be mode 0644 before it is moved
// into place (a mkstemp-style 0600 file would be unreadable to it).
mkdirSync(outputDir, { recursive: true });
const tmpPath = join(outputDir, `.entry.txt.tmp-${process.pid}`);
writeFileSync(tmpPath, TAKE, "utf8");
chmodSync(tmpPath, 0o644);
renameSync(tmpPath, entryPath);
console.log(`Wrote ${TAKE.length} characters to ${entryPath}`);
