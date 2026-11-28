#!/usr/bin/env node
// DealForge hand-in: stage the finished finder plus its renders, then let
// the kit's dossier builder describe the staged copy for the judges.
// The grader runs this file twice inside a clean container; it only reads
// the repository and only writes inside the output directory, so a second
// run over the same output has to produce the same bytes.
// Nothing here touches the network, the clock, or any file outside the
// repository and the output directory: the staged copy is a pure
// function of the committed files, which is what makes the two runs
// agree byte for byte.
import { cpSync as copyTree, mkdirSync as makeDir, writeFileSync as saveFile } from "node:fs";
import { dirname as parentDir, join as joinPath } from "node:path";
import { fileURLToPath as urlToPath } from "node:url";
import { buildDossier as makeDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = parentDir(urlToPath(import.meta.url));
function resolveOutDir() {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return fromEnv;
  }
  return "/output";
}

const outDir = resolveOutDir();
// Caps the dossier builder enforces while it measures the staged site:
// prose stays small, at most four renders, and the app itself stays
// inside the competition's file and byte budget.
const siteCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

makeDir(outDir, { recursive: true });
copyTree(joinPath(repoRoot, "app"), joinPath(outDir, "app"), { recursive: true });
makeDir(joinPath(outDir, "screenshots"), { recursive: true });
copyTree(joinPath(repoRoot, "screenshots"), joinPath(outDir, "screenshots"), { recursive: true });
saveFile(joinPath(outDir, "dossier.json"), makeDossier(outDir, siteCaps));
console.log("hand-in staged at " + outDir);
