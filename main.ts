// One-Line Tech Roast — make.fun bounty u-hamsyh-one-line-tech-roast-9db19b54
// A single sharp line roasting tech and AI, written to /output/entry.txt.
// Gate: UTF-8 text, 1 to 160 characters, not only whitespace.
//
// The roast, drafted against the judge's brief (roast tech/AI in one line,
// genuine surprise turn, specific and recognisable, every word earns its
// place, clean final beat, jab lands on the technology, never on a person):
// three beats of setup — wrote, reviewed, approved — then the snap: the
// bug is no longer a mistake, it is a committee outcome.

import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "The AI wrote my code, the AI reviewed my code, and the AI approved my code — the bug is now a team decision.";

// Gate self-check, mirroring the sealed scorer: 1–160 UTF-8 characters,
// and not only whitespace. Fail loudly instead of shipping an invalid line.
if (ROAST.length < 1 || ROAST.length > 160 || ROAST.trim().length === 0) {
  throw new Error(
    `Roast fails the gate: ${ROAST.length} chars (need 1–160, non-blank).`,
  );
}

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ROAST, "utf8");
console.log(`Wrote ${ROAST.length} chars to ${OUT_FILE}`);
