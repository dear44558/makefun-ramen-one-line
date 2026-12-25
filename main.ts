// Black Garlic Oil, Warmed Bowl: write the entry line to /output/entry.txt (and any .in/.out pair).
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Simmer 1.5L water with 1kg chicken backs, ginger and scallion tops for 45 minutes, strain, season with 3 tbsp soy, 1 tsp salt, 1 tsp sugar and white pepper; boil 120g fresh ramen 90 seconds, drain into the hot broth, top with a 6.5-minute egg, chashu, nori and scallions, and finish with black-garlic oil bloomed in the warmed bowl so the first sip smells like midnight in Tokyo.";
const CAP = 400;

if (LINE.length < 1 || LINE.length > CAP || LINE.includes("\n")) {
  throw new Error(`entry must be one line of 1..${CAP} characters, got ${LINE.length}`);
}

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const inputs = existsSync(inDir)
  ? readdirSync(inDir).filter((n) => n.endsWith(".in"))
  : [];
for (const name of inputs) {
  writeFileSync(join(outDir, name.replace(/\.in$/, "") + ".out"), LINE + "\n");
}
writeFileSync(join(outDir, "entry.txt"), LINE);
