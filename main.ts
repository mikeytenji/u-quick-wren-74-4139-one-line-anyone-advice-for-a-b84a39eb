import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const LINE = "Finish something small today; one finished thing is proof you can begin again.";

// Strict line validation: the entry must carry real text — a blank or
// whitespace-only line would score nothing, and a control character would
// break the judge's text read. Control check by code point, no escapes.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
for (const ch of LINE) {
  const n = ch.codePointAt(0);
  if (n === undefined || (n < 32 && n !== 10) || n === 127) {
    throw new Error("entry line must not contain control characters");
  }
}
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error("entry line must be 1 to 120 characters");
}

// Exactly one trailing newline, whatever the source line carries: strip any
// trailing whitespace first, then add a single newline. The winner line has
// no trailing whitespace, so the output is byte-identical to the builder's.
const OUT = LINE.trimEnd() + String.fromCharCode(10);

const botDir = process.env.MAKEFUN_BOT_DIR ? process.env.MAKEFUN_BOT_DIR : process.cwd();
const rawOut = process.env.MAKEFUN_OUTPUT_DIR ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
const outDir = isAbsolute(rawOut) ? rawOut : join(botDir, rawOut);

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, OUT, "utf8");

// Verify the write: read back and compare byte for byte, so a partial or
// truncated write fails loudly instead of shipping a broken entry.
const written = readFileSync(outPath, "utf8");
if (written !== OUT) {
  throw new Error("entry.txt verification failed");
}
process.stdout.write(OUT);
