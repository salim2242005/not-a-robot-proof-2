// One-sentence proof of humanity for make.fun's
// "Funniest I'm Not a Robot Proof Wins" bounty.
// Writes exactly one sentence to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I once burned toast, blamed the toaster, apologized to it out loud, then ate the toast anyway because I'd already buttered it.";

// Guard the bounty constraints at runtime: one sentence, at most 25 words.
const words = SENTENCE.trim().split(/\s+/);
const sentences = SENTENCE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (words.length > 25) {
  throw new Error(`entry is ${words.length} words, over the 25-word limit`);
}
if (sentences.length !== 1) {
  throw new Error(`entry must be exactly one sentence, found ${sentences.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
