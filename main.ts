// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "K. Love you too. Thermostat was 72 at 6:14; I set it to 68. " +
  "A hoodie costs $0 an hour to run, and we're not heating the street.";

const botDir =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (line.length > 160) {
  throw new Error(`line is ${line.length} characters, over the 160 cap`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${line}\n`, "utf8");
void botDir;
console.log(line);
