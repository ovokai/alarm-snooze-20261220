// The Funniest One-Line Text From Your Alarm Clock After the Fifth Snooze
// A tiny zero-dependency program that writes one alarm-clock text to entry.txt.
//
// Draft note: the joke needs a concrete morning detail, not a generic
// "wake up" scolding. The contrast I want is last night's ambitious
// promise (a sunrise run) collapsing into the much smaller reality
// still available under the blanket (a dash across cold bathroom tile).

import {
  chmodSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Step 1: settle on the exact line the alarm clock would text.
// It is written as the clock speaking, after the fifth snooze, and it
// names both the broken promise and the blanket-bound compromise.
console.log("Step 1: choosing the alarm clock's fifth-snooze text");
const line =
  "Fifth snooze. Last-night you promised a sunrise run; blanket-you just negotiated it down to sprinting to the bathroom on cold tile.";

// Step 2: check the line against the competition gate before writing.
// The entry must be a single line of 1 to 139 characters, so anything
// empty, over-long, or containing a line break is a hard error here
// rather than a silent rejection later.
console.log("Step 2: validating length and single-line shape");
if (line.length < 1 || line.length > 139) {
  throw new Error(`entry must be 1-139 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line with no line breaks");
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

// Step 3: work out where the entry belongs.
// The grader may point us at its own output directory through
// MAKEFUN_OUTPUT_DIR; otherwise we fall back to an output folder
// sitting next to this file, wherever the program is launched from.
console.log("Step 3: resolving the output directory");
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

// Step 4: make sure that directory exists, then clear only its contents.
// The directory itself may be a mounted grader folder, so it is never
// removed or re-permissioned; stale files inside it are deleted so a
// second run produces exactly the same result as the first.
console.log("Step 4: preparing a clean output directory");
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

// Step 5: write the line to entry.txt with no trailing newline, so the
// file holds precisely the one line and nothing else.
console.log("Step 5: writing entry.txt");
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line, "utf8");

// Step 6: make the file plainly readable (0644) for whoever collects it,
// regardless of the umask the program happened to run under.
console.log("Step 6: setting entry.txt permissions to 0644");
chmodSync(entryPath, 0o644);

console.log(`Done: wrote ${line.length} characters to ${entryPath}`);
