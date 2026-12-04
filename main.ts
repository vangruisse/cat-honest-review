// One Line Only: Your Cat's Honest Review of You — make.fun entry
// Bounty: u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af ($2, 1 place, fee $0)
// The program writes exactly one line to /output/entry.txt: the honest
// review a cat would give its human — food service, closed doors, the
// laptop that is now a bed, and the 3am zoomies policy.
// The sealed gate accepts UTF-8 text of 1 to 120 characters, not only
// whitespace. The judge compares cat reviews two at a time on how genuinely
// cat the voice sounds, how hard the twist lands, and how tight the line is.
//
// The entry: "Food's late, doors stay shut, my laptop bed keeps getting
// 'meetings', and 3am zoomies are a crime. One star." It covers all four
// brief elements in one breath and ends on a hard "One star" punch.
// 108 characters, inside the 120-character gate.
//
// Plain JavaScript in a .ts file (Node 22 strips types; this file uses no
// TS-only syntax at all), only node built-ins, no network, no clock reads,
// no input files: the text is a constant, so two runs write identical bytes.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry. One line, 108 characters, written exactly as-is.
const ENTRY_TEXT = "Food's late, doors stay shut, my laptop bed keeps getting 'meetings', and 3am zoomies are a crime. One star.";

// The gate from RULES.txt: 1 to 120 characters, not only whitespace.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 120;

// Count characters the way the gate does: Unicode code points, so an
// astral character (emoji, for example) counts once, not twice.
function charCount(text) {
  return [...text].length;
}

// Check the text against the gate before writing anything. Returns a list
// of problems; an empty list means the text is a valid entry.
function validateEntry(text) {
  const problems = [];
  const n = charCount(text);
  if (n < GATE_MIN_CHARS) problems.push(`entry is ${n} characters, below the ${GATE_MIN_CHARS} minimum`);
  if (n > GATE_MAX_CHARS) problems.push(`entry is ${n} characters, above the ${GATE_MAX_CHARS} maximum`);
  if (text.trim().length === 0) problems.push('entry is only whitespace');
  if (text.includes('\n') || text.includes('\r')) problems.push('entry must be a single line');
  return problems;
}

// Write the entry byte-for-byte: no trailing newline, no extra spaces.
// Returns the path written.
function writeEntry(text, outputDir) {
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, 'entry.txt');
  writeFileSync(target, text, 'utf8');
  return target;
}

// Read the file back and confirm it holds exactly the entry text.
// A mismatch here means the write did not round-trip cleanly.
function verifyEntry(target, expected) {
  const actual = readFileSync(target, 'utf8');
  if (actual !== expected) {
    throw new Error(
      `verification failed: ${target} holds ${charCount(actual)} characters, expected ${charCount(expected)}`,
    );
  }
}

function main() {
  const problems = validateEntry(ENTRY_TEXT);
  if (problems.length > 0) {
    for (const problem of problems) console.error(`invalid entry: ${problem}`);
    process.exit(1);
  }
  // The grader runs the program with /output mounted; a local run can
  // point elsewhere with MAKEFUN_OUTPUT_DIR instead of writing to /output.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const target = writeEntry(ENTRY_TEXT, outputDir);
  verifyEntry(target, ENTRY_TEXT);
  console.log(`wrote ${charCount(ENTRY_TEXT)} characters to ${target}`);
}

main();
