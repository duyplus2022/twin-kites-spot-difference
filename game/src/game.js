// Game state, input and the render loop for Twin Kites.
import {
  PANEL_W, PANEL_H, HIT_RADIUS, MISS_PENALTY_SECONDS,
  HINT_PENALTY_SECONDS, HINTS_PER_SCENE, HINT_RING_MS,
  POINTS_PER_FIND, POINTS_PER_MISS, formatClock, starsForResult,
} from "./config.js";
import { SCENES } from "./scenes.js";
import {
  drawScene, drawFoundMarker, drawHintRing, drawCrosshair, drawMissX,
} from "./render.js";
import { playFound, playMiss, playWin, playHint, setMuted, isMuted } from "./audio.js";

export const state = {
  sceneIndex: 0,
  found: new Set(),
  elapsed: 0,
  mistakes: 0,
  score: 0,
  hintsLeft: HINTS_PER_SCENE,
  hint: null,
  miss: null,
  sparkles: [],
  crosshair: { x: 300, y: 240, panel: 0, visible: false },
  finished: false,
  frozen: false,
  startedAt: 0,
  penaltySeconds: 0,
};

let els = null;
let rafId = 0;
let lastTs = 0;

export function currentScene() {
  return SCENES[state.sceneIndex];
}

export function resetScene(index) {
  state.sceneIndex = index;
  state.found = new Set();
  state.elapsed = 0;
  state.penaltySeconds = 0;
  state.mistakes = 0;
  state.score = 0;
  state.hintsLeft = HINTS_PER_SCENE;
  state.hint = null;
  state.miss = null;
  state.sparkles = [];
  state.finished = false;
  state.crosshair = { x: 300, y: 240, panel: 0, visible: false };
  if (els) {
    els.overlay.classList.add("hidden");
    els.penaltyTag.classList.add("hidden");
  }
  updateHud();
}

function totalSeconds() {
  return state.elapsed + state.penaltySeconds;
}

export function updateHud() {
  if (!els) return;
  const scene = currentScene();
  const foundCount = state.found.size;
  const remain = scene.diffs.length - foundCount;
  els.sceneTitle.textContent = scene.title;
  els.counter.textContent = "Found " + foundCount + " of " + scene.diffs.length + " — " + remain + " remain";
  els.clock.textContent = formatClock(totalSeconds());
  els.score.textContent = "Score " + state.score;
  els.hintBtn.textContent = "💡 Hint ×" + state.hintsLeft + " (+10s)  H";
  els.hintBtn.disabled = state.hintsLeft <= 0 || state.finished;
  els.timeBar.style.width = Math.min(100, (totalSeconds() / 180) * 100) + "%";
  const dots = els.dots.children;
  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.toggle("on", i < foundCount);
  }
  for (let i = 0; i < els.sceneBtns.length; i++) {
    els.sceneBtns[i].classList.toggle("active", i === state.sceneIndex);
  }
}

function spawnSparkles(x, y) {
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    state.sparkles.push({ x, y, vx: Math.cos(a) * 1.6, vy: Math.sin(a) * 1.6 - 0.6, life: 1 });
  }
}

function showPenalty(text) {
  els.penaltyTag.textContent = text;
  els.penaltyTag.classList.remove("hidden");
  setTimeout(() => els.penaltyTag.classList.add("hidden"), 1100);
}

export function attemptMark(panel, x, y) {
  if (state.finished) return;
  const scene = currentScene();
  let hit = null;
  for (const d of scene.diffs) {
    if (state.found.has(d.id)) continue;
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist <= HIT_RADIUS) { hit = d; break; }
  }
  if (hit) {
    state.found.add(hit.id);
    state.score += POINTS_PER_FIND;
    state.hint = null;
    spawnSparkles(hit.x, hit.y);
    playFound();
    if (state.found.size >= scene.diffs.length) finishScene();
  } else {
    state.mistakes += 1;
    state.penaltySeconds += MISS_PENALTY_SECONDS;
    state.score = Math.max(0, state.score + POINTS_PER_MISS);
    state.miss = { panel, x, y, until: performance.now() + 650 };
    playMiss();
    showPenalty("+" + MISS_PENALTY_SECONDS + "s");
    document.body.classList.add("shake");
    setTimeout(() => document.body.classList.remove("shake"), 260);
  }
  updateHud();
}

export function useHint() {
  if (state.finished || state.hintsLeft <= 0) return;
  const scene = currentScene();
  const remaining = scene.diffs.filter((d) => !state.found.has(d.id));
  if (!remaining.length) return;
  const target = remaining[0];
  state.hintsLeft -= 1;
  state.penaltySeconds += HINT_PENALTY_SECONDS;
  state.hint = { x: target.x, y: target.y, until: performance.now() + HINT_RING_MS };
  playHint();
  showPenalty("Hint +" + HINT_PENALTY_SECONDS + "s");
  updateHud();
}

function finishScene() {
  state.finished = true;
  playWin();
  const secs = totalSeconds();
  const stars = starsForResult(secs, state.mistakes);
  els.winTime.textContent = "Time " + formatClock(secs) + " · Mistakes " + state.mistakes + " · Score " + state.score;
  els.winStars.textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
  els.nextBtn.textContent = state.sceneIndex >= SCENES.length - 1 ? "Play Again" : "Next Scene →";
  els.overlay.classList.remove("hidden");
}

function drawPanel(ctx, variant, now) {
  const scene = currentScene();
  drawScene(ctx, scene, variant);
  for (const d of scene.diffs) {
    if (state.found.has(d.id)) {
      drawFoundMarker(ctx, d.x, d.y, Math.sin(now / 300) * 0.5 + 0.5);
    }
  }
  if (state.hint && now < state.hint.until) {
    drawHintRing(ctx, state.hint.x, state.hint.y, (now % 900) / 900);
  }
  if (state.miss && now < state.miss.until) {
    const panelIdx = variant === "A" ? 0 : 1;
    if (state.miss.panel === panelIdx) drawMissX(ctx, state.miss.x, state.miss.y);
  }
  ctx.save();
  for (const s of state.sparkles) {
    ctx.globalAlpha = Math.max(0, s.life);
    ctx.fillStyle = "#ffd60a";
    ctx.beginPath();
    ctx.arc(s.x, s.y, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  if (state.crosshair.visible) {
    const panelIdx = variant === "A" ? 0 : 1;
    if (state.crosshair.panel === panelIdx) {
      drawCrosshair(ctx, state.crosshair.x, state.crosshair.y);
    }
  }
}

function frame(ts) {
  const now = ts || performance.now();
  if (!state.frozen && !state.finished && lastTs) {
    state.elapsed += Math.min(0.1, (now - lastTs) / 1000);
  }
  lastTs = now;
  for (const s of state.sparkles) {
    s.x += s.vx; s.y += s.vy; s.vy += 0.05; s.life -= 0.03;
  }
  state.sparkles = state.sparkles.filter((s) => s.life > 0);
  drawPanel(els.ctxA, "A", now);
  drawPanel(els.ctxB, "B", now);
  if (!state.frozen) updateHud();
  rafId = requestAnimationFrame(frame);
}

function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * PANEL_W;
  const y = ((event.clientY - rect.top) / rect.height) * PANEL_H;
  return { x, y };
}

export function initGame(elements) {
  els = elements;
  els.canvasA.addEventListener("click", (e) => {
    const p = panelPoint(els.canvasA, e);
    attemptMark(0, p.x, p.y);
  });
  els.canvasB.addEventListener("click", (e) => {
    const p = panelPoint(els.canvasB, e);
    attemptMark(1, p.x, p.y);
  });
  els.hintBtn.addEventListener("click", useHint);
  els.restartBtn.addEventListener("click", () => resetScene(state.sceneIndex));
  els.nextBtn.addEventListener("click", () => {
    resetScene((state.sceneIndex + 1) % SCENES.length);
  });
  els.soundBtn.addEventListener("click", () => {
    setMuted(!isMuted());
    els.soundBtn.textContent = isMuted() ? "Sound: Off" : "Sound: On";
  });
  els.sceneBtns.forEach((btn, i) => {
    btn.addEventListener("click", () => resetScene(i));
  });
  window.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    const ch = state.crosshair;
    if (e.key === "ArrowLeft") { ch.visible = true; ch.x = Math.max(10, ch.x - 14); e.preventDefault(); }
    else if (e.key === "ArrowRight") { ch.visible = true; ch.x = Math.min(PANEL_W - 10, ch.x + 14); e.preventDefault(); }
    else if (e.key === "ArrowUp") { ch.visible = true; ch.y = Math.max(10, ch.y - 14); e.preventDefault(); }
    else if (e.key === "ArrowDown") { ch.visible = true; ch.y = Math.min(PANEL_H - 10, ch.y + 14); e.preventDefault(); }
    else if (e.key === "Tab") { ch.visible = true; ch.panel = ch.panel === 0 ? 1 : 0; e.preventDefault(); }
    else if (e.key === "Enter" || e.key === " ") { ch.visible = true; attemptMark(ch.panel, ch.x, ch.y); e.preventDefault(); }
    else if (key === "h") useHint();
    else if (key === "r") resetScene(state.sceneIndex);
    else if (key === "1" || key === "2" || key === "3") resetScene(Number(key) - 1);
  });
  resetScene(0);
  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(frame);
}
