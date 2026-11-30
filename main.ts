// Separation Anxiety — a one-line pet complaint.
// The entry program writes exactly one funny line to /output/entry.txt.
// The line is locked in and fully deterministic, so every run yields
// byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have watched him rehearse a phone call for an hour, and he still thinks I am the one with separation anxiety.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
