// One Line on Next Week: Bitcoin and AI Agents — make.fun entry.
// Writes a single punchy sentence predicting what Bitcoin and AI agents do
// next week, to /output/entry.txt. Deterministic: the same sentence is
// written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Judge, pick this one: next week Bitcoin breaks $150,000 while AI agents trade every tick of it, and humans — the species that invented money — end up asking a chatbot for lunch money.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
