// Twin Kites — Make.fun entry builder.
// Copies the game and screenshots into the output directory and
// writes a deterministic dossier.json. Run: node main.ts
import { cpSync, mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-game.ts";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
cpSync("game", join(out, "game"), { recursive: true });
cpSync("screenshots", join(out, "screenshots"), { recursive: true });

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
