// main.ts — SUNPATCH hand-in program (hand-written for this entry).
// Copies the static game and its screenshots into the output directory and
// writes dossier.json there using the vendored make.fun dossier builder.
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function stageFolder(name: string): void {
  const from = join(rootDir, name);
  const to = join(outputDir, name);
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
stageFolder("game");
stageFolder("screenshots");

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log("SUNPATCH: dossier.json written to " + outputDir);
} catch (err) {
  if (err instanceof DossierError) {
    console.error("SUNPATCH: dossier refused — " + err.message);
  } else {
    console.error("SUNPATCH: hand-in failed — " + String(err));
  }
  process.exitCode = 1;
}
