import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_FILE = "/output/entry.txt";
const MAX_CHARS = 200;
const LINE_BREAK = /[\r\n\u2028\u2029]/;

const line =
  "Installing it pulls in 214 packages — 213 of them exist only to verify the first one installed correctly. I need the 214th. It verifies me.";

function validate(text: string): string[] {
  const problems: string[] = [];
  const chars = [...text].length; // code points, not UTF-16 units
  if (text.trim().length === 0) problems.push("entry is empty");
  if (LINE_BREAK.test(text)) problems.push("entry must be a single line");
  if (text !== text.trim()) problems.push("entry has leading/trailing whitespace");
  if (chars > MAX_CHARS) problems.push(`entry too long: ${chars} > ${MAX_CHARS} chars`);
  return problems;
}

function main(): void {
  const problems = validate(line);
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }

  const payload = Buffer.from(line + "\n", "utf8");
  mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
  writeFileSync(OUTPUT_FILE, payload);

  if (!readFileSync(OUTPUT_FILE).equals(payload)) {
    throw new Error(`read-back mismatch at ${OUTPUT_FILE}`);
  }
  console.log(`wrote ${payload.length} bytes`);
}

main();
