// The last words of a laptop dying at 1% battery, written to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "You saw 1%, said 'plenty,' and opened Netflix. I'm dying, not buffering.";

// The gate: UTF-8 text of 1 to 120 characters, not only white space.
if (
  line.length < 1 ||
  line.length > 120 ||
  line.includes("\n") ||
  line.trim().length === 0
) {
  throw new Error(`entry must be one line of 1-120 characters, got ${line.length}`);
}

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;
const payload = `${line}\n`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, payload, "utf8");

// Read the file back and refuse to finish unless it is byte-identical.
const written = readFileSync(outputPath);
if (!written.equals(Buffer.from(payload, "utf8"))) {
  throw new Error("entry.txt on disk does not match the intended entry");
}

console.log(line);
