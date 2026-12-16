// Twin Kites — central tuning constants.
export const PANEL_W = 600;
export const PANEL_H = 480;
export const HIT_RADIUS = 36;
export const MISS_PENALTY_SECONDS = 5;
export const HINT_PENALTY_SECONDS = 10;
export const HINTS_PER_SCENE = 3;
export const HINT_RING_MS = 1400;
export const POINTS_PER_FIND = 150;
export const POINTS_PER_MISS = -25;

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m + ":" + String(r).padStart(2, "0");
}

export function starsForResult(seconds, mistakes) {
  if (seconds <= 75 && mistakes <= 1) return 3;
  if (seconds <= 150 && mistakes <= 4) return 2;
  return 1;
}
