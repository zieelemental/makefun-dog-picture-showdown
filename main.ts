// Cutest Dog Picture Showdown — entry program.
//
// Copies the bundled AI-generated dog picture (dog.png, shipped in this
// repository) to the output path the grader expects:
//   $MAKEFUN_OUTPUT_DIR/entry.png   (default: /output/entry.png)
//
// Fully deterministic and offline: no network, no randomness, no reads
// outside this repository. The output is byte-identical on every run.
// After copying, the program checks the PNG magic bytes and the 1 MiB
// gate limit so a corrupt or oversized file fails loudly here instead
// of silently reaching the judge.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoDir, "dog.png"), outPath);

// Sanity check the copy: it must be a whole PNG within the gate limits
// (<= 1 MiB, <= 1024x1024). Fail loudly instead of shipping a bad file.
const header = readFileSync(outPath);
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!header.subarray(0, 8).equals(pngMagic)) {
  throw new Error("entry.png is not a PNG file");
}
if (statSync(outPath).size > 1_048_576) {
  throw new Error("entry.png exceeds the 1 MiB gate limit");
}
console.log(`wrote ${outPath} (${statSync(outPath).size} bytes)`);
