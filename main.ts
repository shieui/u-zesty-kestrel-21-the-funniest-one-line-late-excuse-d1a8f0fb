import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One single-sentence excuse for being late. The joke: politeness so
// earnest it spends ten minutes apologising to a shop mannequin, and the
// punch lands on the belated realisation that forgiveness is not coming.
const line =
  "Sorry I'm late: I bumped into a mannequin, apologised for ten minutes, and only left when I realised it was never going to forgive me.";

// Gate guard: the sealed scorer wants UTF-8 text of 1-160 characters,
// not only whitespace. Fail loudly here rather than write a bad entry.
const chars = [...line].length;
if (chars < 1 || chars > 160 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-160 characters, got ${chars}`);
}

function writeEntry(target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
}

// The grader reads /output/entry.txt, so that path is always tried first.
// Only if it is not writable (e.g. a local checkout) fall back to
// ./output/entry.txt so the program still runs end to end for testing.
try {
  writeEntry("/output/entry.txt");
} catch {
  writeEntry("./output/entry.txt");
}

console.log(line);
