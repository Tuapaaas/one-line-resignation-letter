// The Funniest One-Line Resignation Letter — u-deranalabs
// The entry is one line: the resignation letter of a cron job that has
// fired every minute since March and has finally had enough.
// The joke is structural: a cron job cannot resign once. It resigns on
// schedule, every minute, forever — so the letter itself keeps arriving.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Effective immediately, I resign. I will say so again at 00:01, 00:02, 00:03, and every minute after that, forever.";

// The gate refuses anything over 140 characters, so fail loudly here
// instead of shipping an invalid entry.
if ([...LINE].length > 140) {
  throw new Error(`resignation line is ${[...LINE].length} chars, over the 140-char cap`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("resignation line must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Self-check: what we wrote back must be exactly the line, byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the resignation line");
}
