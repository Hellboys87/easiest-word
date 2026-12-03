// easiest-word: writes a single word to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The word is "apricity" — a real English word (OED, 17th century, from
// Latin apricus, "warmed by the sun") for the warmth of the sun on a cold
// winter's day. One word, one breath, and it carries a feeling everyone
// knows: stepping out of the cold into sunlight and feeling it on your face.
// It is beautiful to say, rare enough to be fresh, and it stands alone.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: exactly one word. A trailing newline is allowed by the gate
// (1–280 chars) and keeps the file a well-formed text file.
const WORD = "apricity";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
const contents = `${WORD}\n`;
writeFileSync(entryPath, contents, "utf8");

// Read back what we just wrote: a silent partial write (disk full, flaky
// filesystem) would otherwise produce an entry with the wrong word or a
// truncated file. Fail loudly here rather than submitting bad output.
const written = readFileSync(entryPath, "utf8");
if (written !== contents) {
  throw new Error(
    `verification failed: entry.txt holds ${JSON.stringify(written)}, expected ${JSON.stringify(contents)}`,
  );
}
