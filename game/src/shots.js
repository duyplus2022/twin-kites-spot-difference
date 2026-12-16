// Deterministic screenshot staging: ?shot=cover|play|win|levels
// Freezes the clock so every capture renders the same state.
import { state, resetScene, updateHud } from "./game.js";
import { SCENES } from "./scenes.js";
import { starsForResult, formatClock } from "./config.js";

function findFirst(sceneIndex, count) {
  const scene = SCENES[sceneIndex];
  for (let i = 0; i < count; i++) state.found.add(scene.diffs[i].id);
}

export function applyShot(name) {
  if (!name) return false;
  state.frozen = true;
  if (name === "cover") {
    resetScene(0);
    state.frozen = true;
    findFirst(0, 3);
    state.elapsed = 42;
    state.score = 450;
    state.hintsLeft = 3;
  } else if (name === "play") {
    resetScene(1);
    state.frozen = true;
    findFirst(1, 4);
    state.elapsed = 68;
    state.score = 575;
    state.hintsLeft = 2;
    const target = SCENES[1].diffs[5];
    state.hint = { x: target.x, y: target.y, until: Number.MAX_SAFE_INTEGER };
    state.crosshair = { x: 382, y: 186, panel: 1, visible: true };
  } else if (name === "win") {
    resetScene(0);
    state.frozen = true;
    findFirst(0, 7);
    state.elapsed = 58;
    state.score = 1050;
    state.finished = true;
    const stars = starsForResult(58, 0);
    const overlay = document.getElementById("overlay");
    document.getElementById("win-time").textContent =
      "Time " + formatClock(58) + " · Mistakes 0 · Score 1050";
    document.getElementById("win-stars").textContent =
      "★".repeat(stars) + "☆".repeat(3 - stars);
    document.getElementById("next-btn").textContent = "Next Scene →";
    overlay.classList.remove("hidden");
  } else if (name === "levels") {
    resetScene(2);
    state.frozen = true;
    state.elapsed = 0;
    state.score = 0;
  } else {
    return false;
  }
  updateHud();
  return true;
}
