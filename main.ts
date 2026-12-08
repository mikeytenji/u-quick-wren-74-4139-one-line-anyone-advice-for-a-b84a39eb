import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const LINE = "Finish something small today; one finished thing is proof you can begin again.";

if (LINE.length < 1 || LINE.length > 120) {
  throw new Error("entry line must be 1 to 120 characters");
}

const botDir = process.env.MAKEFUN_BOT_DIR ? process.env.MAKEFUN_BOT_DIR : process.cwd();
const rawOut = process.env.MAKEFUN_OUTPUT_DIR ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
const outDir = isAbsolute(rawOut) ? rawOut : join(botDir, rawOut);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + String.fromCharCode(10), "utf8");
process.stdout.write(LINE + String.fromCharCode(10));
