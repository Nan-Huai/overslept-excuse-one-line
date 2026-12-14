import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Excuse You Overslept With
// (make.fun u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
// One line of comedy: the funniest excuse for oversleeping,
// 120 characters at most.
//
// Candidates considered (see report for the full comparison):
//  - dreamed I was late, woke relieved, slept in, made it true
//  - assumed the sun had overslept too, and loyally joined it
//  - ocean-wave alarm; woke at noon feeling deeply coastal
//  - fourteen alarms muted like a group chat
//  - snoozed every nine minutes: intervals, then passed out
// Final pick: dream, alarm and cat excuses are crowded categories
// in a field this size. A sleep score is specific, current detail,
// and 62 -> extra credit -> graduated with honors is one tight
// school metaphor that explains staying in bed and lands at noon.
const LINE: string =
  "My watch scored my sleep 62, so I stayed in bed for extra credit and graduated with honors at noon.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
// not only white space. We also hold ourselves to the brief: exactly
// one line, with no leading or trailing whitespace.
function assertEntryLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`entry line must be 1-120 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading/trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line");
  }
}

assertEntryLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
