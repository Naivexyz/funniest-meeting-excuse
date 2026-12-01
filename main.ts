// funniest-meeting-excuse: validates the one-liner and writes it to entry.txt.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I can't make the meeting — my bed and I have a performance review scheduled at the exact same time.";

function validate(line: string): void {
  if (!line || line.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Control characters would break the single-line entry file.
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error("entry must be 1-200 characters");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(LINE);
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(LINE);
