// Bargain Beacon hand-in: copies the static site (app/) and its screenshots
// into the grading output directory and writes the dossier the judge reads.
// Runs on Node 22 with the standard library only; the dossier is built by
// the kit's vendored library, left unchanged in vendor/.
//   MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function freshDir(path) {
  // Empty the output directory WITHOUT removing it: in the grader the
  // output directory sits under a read-only parent, so removing the
  // directory itself fails with EACCES; its contents are writable,
  // so clear those instead. (The starter never removes the dir at all.)
  mkdirSync(path, { recursive: true });
  for (const entry of readdirSync(path)) {
    rmSync(join(path, entry), { recursive: true, force: true });
  }
}

function copyTree(name) {
  const from = join(repoRoot, name);
  if (existsSync(from)) cpSync(from, join(outDir, name), { recursive: true });
}

freshDir(outDir);
copyTree("app");
copyTree("screenshots");

// Gate caps from the competition rules: dossier text at most 160 KiB,
// at most 4 screenshots of at most 256 KiB each, app/ at most 993
// entries and 16 MiB in all. The library enforces them and refuses
// otherwise, so a bad hand-in fails loudly here instead of at grading.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
