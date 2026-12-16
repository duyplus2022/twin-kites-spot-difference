// Twin Kites — Make.fun entry builder.
// Copies the game and screenshots into the output directory and
// writes a deterministic dossier.json. Run: node main.ts
import { cpSync, mkdirSync, writeFileSync, chmodSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

// The grader runs with cwd "/", so resolve repo files from this
// module's own location (MAKEFUN_BOT_DIR when provided).
const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
cpSync(join(botDir, "game"), join(out, "game"), { recursive: true });
cpSync(join(botDir, "screenshots"), join(out, "screenshots"), { recursive: true });

// Copies keep the repo's read-only modes; make everything the grader
// reads world-readable (dirs 0755, files 0644).
function fixModes(p: string): void {
  const st = statSync(p);
  if (st.isDirectory()) {
    chmodSync(p, 0o755);
    for (const name of readdirSync(p)) fixModes(join(p, name));
  } else {
    chmodSync(p, 0o644);
  }
}
fixModes(join(out, "game"));
fixModes(join(out, "screenshots"));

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
