// main.ts — "Your Cat's Honest Review of You"
// make.fun bounty: u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af
// The entry is a single one-line review, written as if the cat itself
// left it on the fridge. It is 108 characters long, which fits the
// one-liner gate of 1-140 characters with room to spare.
//
// Why this line works, from the cat's point of view:
//   - "Food's late" — the one unforgivable sin. The bowl was empty
//     for whole minutes. The cat has a schedule; the human does not.
//   - "doors stay shut" — every door in the house is a personal
//     insult. The cat must patrol all rooms at all times, and a
//     closed door is an obstacle placed there out of spite.
//   - "my laptop bed keeps getting 'meetings'" — the warmest spot
//     in the house is the keyboard, and the human keeps stealing
//     it back for something called meetings. The cat has filed
//     several complaints. All were ignored.
//   - "3am zoomies are a crime" — the nightly sprint down the
//     hallway is a sacred ritual, yet the human calls it a crime
//     and hides under a blanket. Ungrateful.
//   - "One star." — the verdict. Not zero stars: the human does
//     occasionally open a tin. One star is generous. The cat
//     considered zero, then remembered the tin opener. At 19 words
//     the whole review reads in one breath, which is the point of
//     a one-liner: the judge should get the joke before blinking.
//
// The program below does one small job and does it carefully:
// it validates the review line, writes it to entry.txt in the
// output directory, and then reads the file back to prove the
// write landed exactly as intended.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// Entry constants
// ---------------------------------------------------------------------------

// Bounty this entry belongs to (used in log output only).
const BOUNTY_SLUG =
  "u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af";

// The review itself, exactly as the cat dictated it. Do not edit the
// wording, the punctuation, or the single quotes around 'meetings' —
// the joke lives in those details.
const ENTRY_TEXT =
  "Food's late, doors stay shut, my laptop bed keeps getting 'meetings', and 3am zoomies are a crime. One star.";

// Length of ENTRY_TEXT, checked at runtime against the real string so
// a typo can never silently change the entry.
const EXPECTED_LENGTH = 108;

// One-liner gate: the entry must be between 1 and 140 characters.
const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

// The cat's verdict, pulled out of the line so the rating can be
// checked on its own. A review without a rating is just a complaint.
const RATING = "One star.";

// Output file name inside the output directory.
const OUTPUT_FILE = "entry.txt";

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

// Every problem found with the entry line, as human-readable messages.
// An empty array means the line is good to submit.
function validateEntry(text: string): string[] {
  const problems: string[] = [];

  if (text.length < MIN_LENGTH) {
    problems.push(`entry is empty (minimum ${MIN_LENGTH} character)`);
  }
  if (text.length > MAX_LENGTH) {
    problems.push(
      `entry is ${text.length} characters, over the ${MAX_LENGTH} limit`,
    );
  }
  if (text.length !== EXPECTED_LENGTH) {
    problems.push(
      `entry is ${text.length} characters, expected ${EXPECTED_LENGTH}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry must be a single line with no line breaks");
  }
  if (text.trim() !== text) {
    problems.push("entry must not start or end with whitespace");
  }
  if (!text.endsWith(".")) {
    problems.push("entry must end with a full stop");
  }
  if (!text.endsWith(RATING)) {
    problems.push(`entry must end with the rating "${RATING}"`);
  }
  if (!text.includes("meetings")) {
    problems.push("entry lost the laptop-bed joke ('meetings')");
  }
  if (!text.includes("zoomies")) {
    problems.push("entry lost the 3am zoomies joke");
  }
  if (!text.includes("Food's late")) {
    problems.push("entry lost the opening complaint (late food)");
  }
  if (!text.includes("doors stay shut")) {
    problems.push("entry lost the closed-doors complaint");
  }
  return problems;
}

// How many words the review has. A one-liner should stay short
// enough to read in one breath — this one is 19 words.
function wordCount(text: string): number {
  return text.split(" ").filter((word) => word.length > 0).length;
}

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------

// Where the entry file goes. The grader sets MAKEFUN_OUTPUT_DIR;
// anywhere else we fall back to /output, the kit default.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// Write the entry to entry.txt and return the full path written.
function writeEntry(text: string, dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, OUTPUT_FILE);
  writeFileSync(target, text, "utf8");
  return target;
}

// Read the file back and make sure it is byte-for-byte the entry.
// A write that silently changes a quote or drops a word would ruin
// the joke, so we refuse to finish quietly if it does.
function verifyEntry(target: string, expected: string): void {
  const written = readFileSync(target, "utf8");
  if (written !== expected) {
    throw new Error(
      `verification failed: ${target} does not match the entry text`,
    );
  }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main(): void {
  const problems = validateEntry(ENTRY_TEXT);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`invalid entry: ${problem}`);
    }
    process.exit(1);
  }

  const dir = outputDir();
  const target = writeEntry(ENTRY_TEXT, dir);
  verifyEntry(target, ENTRY_TEXT);
  console.log(
    `[${BOUNTY_SLUG}] wrote ${ENTRY_TEXT.length} characters ` +
      `(${wordCount(ENTRY_TEXT)} words) to ${target}`,
  );
}

main();
