// One Line on Next Week: Bitcoin and AI Agents — make.fun entry.
// Writes a single punchy sentence predicting what Bitcoin and AI agents do
// next week, to /output/entry.txt. Deterministic: the same sentence is
// written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Judge, pick this one: next week Bitcoin breaks $150,000 while AI agents trade every tick of it, and humans — the species that invented money — end up asking a chatbot for lunch money.";

// The competition caps this entry at 280 characters and scores it as a
// single sentence, so the write below is guarded: if the text above is
// ever edited into something longer, multi-sentence, or empty, the
// program fails loudly instead of silently shipping an entry that
// cannot score. A loud local failure can be fixed before submit; a
// malformed entry on the board cannot.
const MAX_ENTRY_CHARS = 280;

function assertEntryShape(text: string): void {
  const enders = text.match(/[.!?]/g) ?? [];
  if (text.length === 0) {
    throw new Error("entry is empty — nothing to submit");
  }
  if (text.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the ${MAX_ENTRY_CHARS} cap`);
  }
  if (enders.length !== 1 || !text.endsWith(".")) {
    throw new Error(`entry must be exactly one sentence, found ${enders.length} enders`);
  }
}

assertEntryShape(SENTENCE);

const OUTPUT_DIR = "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, SENTENCE, "utf8");
