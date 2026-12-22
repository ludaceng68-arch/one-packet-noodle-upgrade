// One Packet, One Genius Upgrade (make.fun, free, $2, 10 places).
// One sentence, at most 180 chars, to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Whisk a spoon of peanut butter, chili crisp and lime into the hot broth, then top with a jammy egg and crushed peanuts — silky, fiery, bright, and suddenly ramen-bar rich.";
const MAX = 180;

if (!LINE.trim() || LINE.length > MAX || /[\r\n]/.test(LINE))
  throw new Error(`entry must be one line of 1-${MAX} characters`);
if ((LINE.match(/[.!?](\s|$)/g) ?? []).length !== 1)
  throw new Error("entry must be exactly one sentence");

const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");
if (readFileSync(entryPath, "utf8") !== LINE)
  throw new Error("entry.txt read-back mismatch");
const mode = process.argv.includes("--check") ? "checked" : "written";
console.log(`${LINE.length}/${MAX} chars ${mode}, one sentence, read-back ok`);
