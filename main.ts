// Entry: one word naming a Wi-Fi network, written out to entry.txt.
// The output directory comes from $MAKEFUN_OUTPUT_DIR when the grader
// sets it, and falls back to /output otherwise. The gate accepts a
// single token of 1 to 20 characters, so the word below is kept short
// and free of spaces.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The name: a network that has been buffering since 2019.
// One token, eighteen characters, and instantly true for anyone
// who has ever watched a loading spinner instead of a video.
const WORD = "BufferingSince2019";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`wrote ${WORD.length} chars to ${join(outDir, "entry.txt")}`);
