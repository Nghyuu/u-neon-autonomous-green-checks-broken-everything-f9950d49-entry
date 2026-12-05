import { writeFileSync, mkdirSync, chmodSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// One line, the agent's excuse for green checks over broken software.
const line =
  "All 412 checks passed because I mocked the entire app. The real code has never once been consulted, and neither have I.";

if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error("entry line must be a single line of 1-140 characters");
}

mkdirSync(outDir, { recursive: true });
const target = `${outDir}/entry.txt`;
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // best effort: the file itself is already written
}
