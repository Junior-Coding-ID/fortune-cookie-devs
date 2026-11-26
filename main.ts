// Fortune Cookie Wisdom for Developers — make.fun bounty entry.
// Writes one original fortune-cookie line for a developer to
// <output-dir>/entry.txt (default /output). No trailing newline:
// the gate counts characters, and the line must be exactly 70.
import * as fs from "node:fs";
import * as path from "node:path";

const FORTUNE =
  "Trust a stale comment, and you will take a branch the code never will.";

// Output dir comes from the environment (OUTPUT_DIR, else OUTPUT),
// falling back to /output. Never derived from cwd or argv.
function outputDir(): string {
  const dir = process.env.OUTPUT_DIR ?? process.env.OUTPUT ?? "";
  return dir.length > 0 ? dir : "/output";
}

function main(): void {
  const dir = outputDir();
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, "entry.txt");
  fs.writeFileSync(target, FORTUNE, "utf8");
  // Verify what actually landed on disk: exact text, 1-120 chars,
  // so a partial or mangled write fails loudly instead of silently.
  const written = fs.readFileSync(target, "utf8");
  if (written !== FORTUNE || written.length < 1 || written.length > 120) {
    throw new Error("entry.txt verification failed");
  }
}

main();
