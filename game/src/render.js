// Canvas 2D vector rendering. drawScene(ctx, scene, variant)
// variant is "A" (original) or "B" (with the 7 overrides applied).
import { PANEL_W, PANEL_H } from "./config.js";

function skyGradient(ctx, colors) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, colors[0]);
  g.addColorStop(1, colors[1]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function drawCloud(ctx, x, y, scale) {
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(x, y, 42 * scale, 18 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 28 * scale, y + 5 * scale, 28 * scale, 13 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 30 * scale, y + 5 * scale, 30 * scale, 14 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawBird(ctx, x, y) {
  ctx.strokeStyle = "#23405e";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 16, y);
  ctx.quadraticCurveTo(x - 6, y - 10, x, y);
  ctx.quadraticCurveTo(x + 6, y - 10, x + 16, y);
  ctx.stroke();
}

function drawKite(ctx, x, y, color, tailColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, -38);
  ctx.lineTo(30, 0);
  ctx.lineTo(0, 44);
  ctx.lineTo(-30, 0);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -38);
  ctx.lineTo(0, 44);
  ctx.moveTo(-30, 0);
  ctx.lineTo(30, 0);
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = tailColor;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 44);
  ctx.quadraticCurveTo(-14, 66, 2, 84);
  ctx.quadraticCurveTo(14, 98, 0, 112);
  ctx.stroke();
  circle(ctx, -6, 62, 6, tailColor);
  circle(ctx, 6, 84, 6, tailColor);
  ctx.restore();
}

function drawBoat(ctx, x, y, withFlag) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#8a4b2a";
  ctx.beginPath();
  ctx.moveTo(-52, 22);
  ctx.lineTo(52, 22);
  ctx.lineTo(38, 46);
  ctx.lineTo(-38, 46);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#5d3220";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 22);
  ctx.lineTo(0, -52);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(2, -50);
  ctx.lineTo(2, 18);
  ctx.lineTo(40, 18);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffd166";
  ctx.beginPath();
  ctx.moveTo(-2, -42);
  ctx.lineTo(-2, 18);
  ctx.lineTo(-32, 18);
  ctx.closePath();
  ctx.fill();
  if (withFlag) {
    ctx.fillStyle = "#ef476f";
    ctx.beginPath();
    ctx.moveTo(0, -52);
    ctx.lineTo(26, -45);
    ctx.lineTo(0, -38);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawHouse(ctx, x, y, windowLit) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#fff3d6";
  ctx.fillRect(-42, -6, 84, 62);
  ctx.fillStyle = "#c0392b";
  ctx.beginPath();
  ctx.moveTo(-50, -6);
  ctx.lineTo(0, -42);
  ctx.lineTo(50, -6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#7a4a21";
  ctx.fillRect(-10, 22, 20, 34);
  ctx.fillStyle = windowLit ? "#ffe66d" : "#5b6b7a";
  ctx.fillRect(-32, 4, 20, 20);
  ctx.fillRect(14, 4, 20, 20);
  ctx.strokeStyle = "#8a6d3b";
  ctx.lineWidth = 2;
  ctx.strokeRect(-32, 4, 20, 20);
  ctx.strokeRect(14, 4, 20, 20);
  ctx.restore();
}

function drawTree(ctx, x, y, withFruit) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#7a4a21";
  ctx.fillRect(-7, 10, 14, 52);
  circle(ctx, 0, -12, 38, "#2e9e5b");
  circle(ctx, -26, 4, 24, "#35b066");
  circle(ctx, 26, 4, 24, "#35b066");
  if (withFruit) {
    circle(ctx, -14, -22, 7, "#ff5964");
    circle(ctx, 16, -8, 7, "#ff5964");
    circle(ctx, 0, 6, 7, "#ff5964");
    circle(ctx, -24, 2, 6, "#ff5964");
  }
  ctx.restore();
}

function drawRiverScene(ctx, scene, isB) {
  skyGradient(ctx, scene.sky);
  const sunR = isB ? 22 : 36;
  circle(ctx, 510, 66, sunR + 10, "rgba(255,220,90,0.35)");
  circle(ctx, 510, 66, sunR, "#ffd93d");
  drawCloud(ctx, 110, 58, 1);
  drawCloud(ctx, 300, 42, 0.8);
  if (isB) drawCloud(ctx, 435, 62, 0.95);
  drawBird(ctx, 300, 110);
  drawBird(ctx, 335, 88);
  if (!isB) drawBird(ctx, 378, 104);
  drawKite(ctx, 175, 150, isB ? "#9b5de5" : "#ef476f", "#ffd166");
  drawKite(ctx, 430, 165, "#06d6a0", "#118ab2");
  ctx.strokeStyle = "rgba(35,64,94,0.5)";
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(175, 262); ctx.lineTo(150, 330); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(430, 277); ctx.lineTo(460, 335); ctx.stroke();
  ctx.fillStyle = "#7ec850";
  ctx.fillRect(0, 318, PANEL_W, 34);
  drawHouse(ctx, 108, 290, !isB);
  drawHouse(ctx, 470, 296, true);
  drawTree(ctx, 522, 284, !isB);
  drawTree(ctx, 52, 300, true);
  ctx.fillStyle = "#2aa7df";
  ctx.fillRect(0, 352, PANEL_W, PANEL_H - 352);
  ctx.strokeStyle = "rgba(255,255,255,0.65)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(60 + i * 120, 392 + (i % 2) * 34, 22, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  drawBoat(ctx, 300, 352, !isB);
}

function drawFish(ctx, x, y, color, flip, size) {
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-1, 1);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, 34 * size, 19 * size, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-30 * size, 0);
  ctx.lineTo(-52 * size, -16 * size);
  ctx.lineTo(-52 * size, 16 * size);
  ctx.closePath();
  ctx.fill();
  circle(ctx, 16 * size, -4 * size, 5 * size, "#ffffff");
  circle(ctx, 17 * size, -4 * size, 2.6 * size, "#123");
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 3 * size;
  ctx.beginPath();
  ctx.arc(2 * size, 0, 12 * size, -0.9, 0.9);
  ctx.stroke();
  ctx.restore();
}

function drawTurtle(ctx, x, y, flip) {
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-1, 1);
  circle(ctx, 52, 2, 13, "#7bc47f");
  ctx.fillStyle = "#7bc47f";
  ctx.beginPath(); ctx.ellipse(-26, 20, 14, 7, 0.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(22, 20, 14, 7, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#2e7d4f";
  ctx.beginPath(); ctx.ellipse(0, 0, 44, 28, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#57a773";
  ctx.beginPath(); ctx.ellipse(0, -2, 32, 19, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#2e7d4f";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-32, -2); ctx.lineTo(32, -2); ctx.stroke();
  circle(ctx, 56, -2, 3, "#123");
  ctx.restore();
}

function drawCoral(ctx, x, y, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x, y + 34); ctx.lineTo(x, y - 18); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y + 8); ctx.lineTo(x - 22, y - 12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 24, y - 22); ctx.stroke();
  circle(ctx, x, y - 20, 8, color);
  circle(ctx, x - 24, y - 14, 7, color);
  circle(ctx, x + 26, y - 24, 7, color);
}

function drawStarfish(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#ff9f1c";
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 24 : 10;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  circle(ctx, 0, 0, 4, "#ffe0b2");
  ctx.restore();
}

function drawChest(ctx, x, y, open) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#8a4b2a";
  ctx.fillRect(-38, -4, 76, 38);
  ctx.fillStyle = "#a55a32";
  if (open) {
    ctx.save();
    ctx.translate(-38, -4);
    ctx.rotate(-0.85);
    ctx.fillRect(0, -22, 76, 22);
    ctx.restore();
    circle(ctx, -12, -8, 7, "#ffd93d");
    circle(ctx, 8, -10, 7, "#ffd93d");
    circle(ctx, 24, -6, 6, "#ffd93d");
  } else {
    ctx.fillRect(-38, -24, 76, 22);
  }
  ctx.fillStyle = "#ffd93d";
  ctx.fillRect(-7, -8, 14, 16);
  ctx.restore();
}

function drawReefScene(ctx, scene, isB) {
  skyGradient(ctx, scene.sky);
  ctx.fillStyle = "rgba(255,255,255,0.10)";
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(60 + i * 140, 0);
    ctx.lineTo(105 + i * 140, 0);
    ctx.lineTo(70 + i * 140, 210);
    ctx.closePath();
    ctx.fill();
  }
  drawFish(ctx, 150, 150, isB ? "#00b8a9" : "#ff8c42", false, 1.15);
  drawFish(ctx, 440, 250, "#ffd166", true, 0.85);
  if (isB) drawFish(ctx, 505, 122, "#ff5964", false, 0.7);
  drawTurtle(ctx, 382, 186, isB);
  const bubbleCount = isB ? 2 : 5;
  const bx = [232, 252, 272, 242, 264];
  const by = [140, 112, 136, 88, 92];
  for (let i = 0; i < bubbleCount; i++) {
    ctx.beginPath();
    ctx.arc(bx[i], by[i], 9 + (i % 3) * 3, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    circle(ctx, bx[i] - 3, by[i] - 3, 2.5, "rgba(255,255,255,0.9)");
  }
  ctx.fillStyle = "#f4e3b2";
  ctx.beginPath();
  ctx.ellipse(300, 500, 360, 70, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(0, 448, PANEL_W, 32);
  drawCoral(ctx, 92, 392, isB ? "#9b5de5" : "#ff6b9d");
  drawCoral(ctx, 520, 402, "#ff8c42");
  ctx.strokeStyle = "#2e9e5b";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  for (const gx of [180, 205, 420]) {
    ctx.beginPath();
    ctx.moveTo(gx, 448);
    ctx.quadraticCurveTo(gx - 10, 410, gx + 4, 382);
    ctx.stroke();
  }
  drawChest(ctx, 300, 400, isB);
  if (!isB) drawStarfish(ctx, 482, 404);
}

function drawStar(ctx, x, y, r, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rr = i % 2 === 0 ? r : r * 0.38;
    const a = (i * Math.PI) / 4;
    const px = Math.cos(a) * rr;
    const py = Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawMoon(ctx, x, y, flip) {
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-1, 1);
  circle(ctx, 0, 0, 30, "#f7e8a0");
  circle(ctx, 13, -6, 25, "#1b2650");
  ctx.restore();
}

function drawPine(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#6b4226";
  ctx.fillRect(-5 * s, 18 * s, 10 * s, 22 * s);
  ctx.fillStyle = "#1e6b4f";
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 10) * s;
    const top = (-44 + i * 22) * s;
    ctx.beginPath();
    ctx.moveTo(-w / 2, top + 26 * s);
    ctx.lineTo(0, top);
    ctx.lineTo(w / 2, top + 26 * s);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(-8 * s, -36 * s);
  ctx.lineTo(0, -44 * s);
  ctx.lineTo(8 * s, -36 * s);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawOwl(ctx, x, y, eyeColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#8a5a33";
  ctx.beginPath(); ctx.ellipse(0, 4, 20, 26, 0, 0, Math.PI * 2); ctx.fill();
  circle(ctx, 0, -16, 17, "#a06a3b");
  circle(ctx, -7, -17, 6.5, "#ffffff");
  circle(ctx, 7, -17, 6.5, "#ffffff");
  circle(ctx, -7, -17, 3.4, eyeColor);
  circle(ctx, 7, -17, 3.4, eyeColor);
  ctx.fillStyle = "#ffb703";
  ctx.beginPath();
  ctx.moveTo(-4, -9); ctx.lineTo(4, -9); ctx.lineTo(0, -3); ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawObservatoryScene(ctx, scene, isB) {
  skyGradient(ctx, scene.sky);
  const stars = [[60, 150], [150, 100], [260, 130], [330, 60], [470, 140], [545, 70], [120, 210], [560, 180]];
  for (const [sx, sy] of stars) drawStar(ctx, sx, sy, 7, "#ffe9a8");
  if (!isB) drawStar(ctx, 205, 58, 13, "#ffffff");
  if (isB) {
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(378, 62); ctx.lineTo(432, 104); ctx.stroke();
    drawStar(ctx, 436, 108, 10, "#ffffff");
  }
  drawMoon(ctx, 92, 72, isB);
  ctx.fillStyle = "#e8eef7";
  ctx.beginPath();
  ctx.moveTo(0, 480);
  ctx.lineTo(0, 330);
  ctx.lineTo(150, 250);
  ctx.lineTo(300, 320);
  ctx.lineTo(450, 240);
  ctx.lineTo(600, 330);
  ctx.lineTo(600, 480);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 428, PANEL_W, 52);
  drawPine(ctx, 60, 372, 1.1);
  drawPine(ctx, 120, 398, 0.9);
  if (!isB) drawPine(ctx, 524, 360, 1.15);
  drawPine(ctx, 560, 398, 0.9);
  ctx.save();
  ctx.translate(182, 344);
  ctx.fillStyle = "#a9713f";
  ctx.fillRect(-46, -4, 92, 58);
  ctx.fillStyle = "#5d3a1a";
  ctx.beginPath();
  ctx.moveTo(-54, -4); ctx.lineTo(0, -38); ctx.lineTo(54, -4); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = isB ? "#4a5568" : "#ffe66d";
  ctx.fillRect(-30, 12, 22, 22);
  ctx.fillRect(10, 12, 22, 22);
  ctx.restore();
  ctx.save();
  ctx.translate(338, 330);
  ctx.fillStyle = "#dfe6f2";
  ctx.beginPath();
  ctx.arc(0, 0, 42, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-42, 0, 84, 44);
  ctx.fillStyle = "#2c3a6e";
  ctx.fillRect(-8, -42, 16, 26);
  ctx.save();
  ctx.translate(0, -26);
  ctx.rotate(isB ? -0.18 : -0.62);
  ctx.fillStyle = "#ffd166";
  ctx.fillRect(-7, -58, 14, 58);
  ctx.fillStyle = "#118ab2";
  ctx.fillRect(-10, -66, 20, 12);
  ctx.restore();
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(-10, 18, 20, 26);
  ctx.restore();
  ctx.strokeStyle = "#5d3a1a";
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(448, 238); ctx.lineTo(500, 238); ctx.stroke();
  drawOwl(ctx, 472, 216, isB ? "#22d3ee" : "#ffb703");
}

export function drawScene(ctx, scene, variant) {
  const isB = variant === "B";
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);
  if (scene.id === "river") drawRiverScene(ctx, scene, isB);
  else if (scene.id === "reef") drawReefScene(ctx, scene, isB);
  else drawObservatoryScene(ctx, scene, isB);
}

export function drawFoundMarker(ctx, x, y, pulse) {
  ctx.save();
  ctx.strokeStyle = "#16c784";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, 26 + pulse * 3, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#0a7a4d";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 11, y);
  ctx.lineTo(x - 3, y + 9);
  ctx.lineTo(x + 13, y - 10);
  ctx.stroke();
  ctx.restore();
}

export function drawHintRing(ctx, x, y, phase) {
  ctx.save();
  ctx.strokeStyle = "#ffd60a";
  ctx.lineWidth = 5;
  ctx.setLineDash([10, 7]);
  ctx.lineDashOffset = -phase * 30;
  ctx.beginPath();
  ctx.arc(x, y, 34 + Math.sin(phase * Math.PI * 2) * 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawCrosshair(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = "#ff2e88";
  ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 24, y); ctx.lineTo(x - 7, y);
  ctx.moveTo(x + 7, y); ctx.lineTo(x + 24, y);
  ctx.moveTo(x, y - 24); ctx.lineTo(x, y - 7);
  ctx.moveTo(x, y + 7); ctx.lineTo(x, y + 24);
  ctx.stroke();
  ctx.restore();
}

export function drawMissX(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = "#e63946";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 13, y - 13); ctx.lineTo(x + 13, y + 13);
  ctx.moveTo(x + 13, y - 13); ctx.lineTo(x - 13, y + 13);
  ctx.stroke();
  ctx.restore();
}
