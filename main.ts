import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_TEXT =
  "Rice cooker, 2026: a lidded pot with a single button that clicked when the rice was done, then kept the contents warm for hours while its owner forgot about it entirely.";

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 280) {
  throw new Error(
    `entry text must be 1-280 characters, got ${ENTRY_TEXT.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const repoRoot = dirname(dirname(fileURLToPath(import.meta.url)));
void repoRoot;

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY_TEXT, "utf8");
