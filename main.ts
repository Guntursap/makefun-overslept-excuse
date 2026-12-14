// The Funniest Excuse You Overslept With — one line, max 120 characters.
//
// Craft notes:
// - Reversal first: the alarm snoozes the human, not the other way round.
//   That flips the most familiar oversleeping image in five words.
// - Escalation in threes: snooze -> divorce filing -> custody ruling.
//   Each beat raises the legal stakes while staying in one sentence.
// - Specificity sells it: "6 a.m." pins the betrayal to a moment, and
//   "custody of every weekday morning" treats time itself as the
//   contested asset — and makes the loss permanent, not just today.
// - No setup waste: the brief already says "overslept", so the line
//   spends every character on the joke instead of explaining lateness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "My alarm hit snooze on me at 6 a.m., filed for divorce, and won custody of every weekday morning in the settlement.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
