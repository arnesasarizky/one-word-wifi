import { mkdirSync, writeFileSync } from "node:fs";

// One Word for Your Wi-Fi — make.fun entry for @arnesa.
//
// The verdict: gaslighting.
// The router swears the signal is excellent. The bars say full.
// The speed test, when it loads at all, says everything is fine.
// Yet the call froze, the page spun, and the video dropped to a
// blur — and somehow you are the one apologising to the box,
// restarting it, moving closer to it, wondering what you did wrong.
// The Wi-Fi insists the problem is you. That is gaslighting.

// The one word that names this Wi-Fi.
const ENTRY_WORD = "gaslighting";

// The gate allows exactly one word of 1–20 characters in total,
// not only whitespace; refuse to write anything that would fail it.
if (ENTRY_WORD.length < 1 || ENTRY_WORD.length > 20 || !ENTRY_WORD.trim()) {
  throw new Error("entry word must be 1-20 non-blank characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_WORD, "utf8");
