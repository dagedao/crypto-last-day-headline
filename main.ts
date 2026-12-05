// The Headline From Crypto's Last Day — make.fun entry (program/v1).
// Copies entry.txt to /output/entry.txt and exits immediately — no server,
// no waiting: the grader gives the program 10 seconds and requires it to finish.
// The gate only accepts 1-200 characters, so refuse to write a bad line.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").trimEnd();
if (line.length < 1 || line.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${line.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
console.log(`Wrote ${line.length} characters to ${join(outDir, "entry.txt")}:`);
console.log(line);
