// A one-line excuse for eating the last Christmas cookie.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I ate the last cookie to save Santa from a sugar crash—you're welcome, Christmas.";

if (line.length === 0 || line.length > 120) {
  throw new Error("line must be 1 to 120 characters");
}

const destination = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${line}\n`, "utf8");
console.log(line);
