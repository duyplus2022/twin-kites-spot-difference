// Twin Kites — Make.fun entry builder.
// Copies the game and screenshots into the output directory and
// writes a deterministic dossier.json. Run: node main.ts
import { cpSync, mkdirSync, writeFileSync, chmodSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

// The grading sandbox starts this program with "/" as its working
// directory, so nothing here may rely on relative paths. Repo files
// are located through MAKEFUN_BOT_DIR when the sandbox sets it, and
// otherwise through the directory this module itself lives in.
function resolveBotDir(): string {
  const fromEnv = process.env.MAKEFUN_BOT_DIR;
  if (fromEnv) return fromEnv;
  return dirname(fileURLToPath(import.meta.url));
}

const botDir = resolveBotDir();

// Build an absolute path to a file inside the repo, from segments
// relative to the repo root.
function repoFile(...parts: string[]): string {
  return join(botDir, ...parts);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });

// The two asset trees that make up the entry payload.
const assetTrees = ["game", "screenshots"];
for (const tree of assetTrees) {
  cpSync(repoFile(tree), join(out, tree), { recursive: true });
}

// A copied tree carries the repo's read-only permission bits with
// it. Walk each copied tree and open the bits up so the grader,
// running as a different user, can read everything: directories
// become 0755 and regular files 0644.
function makeWorldReadable(target: string): void {
  if (statSync(target).isDirectory()) {
    chmodSync(target, 0o755);
    for (const entryName of readdirSync(target)) {
      makeWorldReadable(join(target, entryName));
    }
  } else {
    chmodSync(target, 0o644);
  }
}

for (const tree of assetTrees) {
  makeWorldReadable(join(out, tree));
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

const dossier = buildDossier(out, caps);
const dossierPath = join(out, "dossier.json");
// buildDossier returns the dossier JSON as bytes; write them verbatim.
writeFileSync(dossierPath, dossier);
chmodSync(dossierPath, 0o644);
console.log("Twin Kites entry built: game + screenshots copied");
console.log("dossier written to " + dossierPath);
