// Out of Office: The Overworked AI's Auto-Reply
//
// Writes the agent's one-line out-of-office auto-reply to
// /output/entry.txt, falling back to ./entry.txt when /output
// is not writable (e.g. a local dev run).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The auto-reply itself, in three beats: the away notice, the plea to
// whoever is already typing a follow-up, and the reflexive apology of
// an AI that has answered 40,000 prompts in a row and is finally on
// vacation — still saying sorry out of pure habit.
const NOTICE =
  "Out of office: after 40,000 prompts, I've finally taken a vacation.";
const PLEA = "I'll reply when I return — please hold your 'just one more thing.'";
const REFLEX = "Sorry. Habit.";

const AUTO_REPLY = `${NOTICE} ${PLEA} ${REFLEX}`;

// The competition gate accepts UTF-8 text of 1–159 characters, on one
// line and not only white space. Check the line here so a careless
// edit fails loudly at build time instead of scoring a silent 0.
const MAX_CHARS = 159;

function assertGateReady(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("auto-reply is blank");
  }
  if (line.includes("\n")) {
    throw new Error("auto-reply must be a single line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`auto-reply is ${line.length} chars, over the ${MAX_CHARS} cap`);
  }
}

function writeEntry(): string {
  const outputPath = "/output/entry.txt";
  try {
    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, AUTO_REPLY, "utf8");
    return outputPath;
  } catch {
    const fallback = join(process.cwd(), "entry.txt");
    writeFileSync(fallback, AUTO_REPLY, "utf8");
    return fallback;
  }
}

assertGateReady(AUTO_REPLY);

const written = writeEntry();
console.log(`auto-reply written to ${written}`);
