// Boot: wire the DOM to the game, then apply screenshot staging.
import { initGame } from "./game.js";
import { applyShot } from "./shots.js";

const canvasA = document.getElementById("panel-a");
const canvasB = document.getElementById("panel-b");

initGame({
  canvasA,
  canvasB,
  ctxA: canvasA.getContext("2d"),
  ctxB: canvasB.getContext("2d"),
  sceneTitle: document.getElementById("scene-title"),
  counter: document.getElementById("counter"),
  clock: document.getElementById("clock"),
  score: document.getElementById("score"),
  hintBtn: document.getElementById("hint-btn"),
  restartBtn: document.getElementById("restart-btn"),
  soundBtn: document.getElementById("sound-btn"),
  nextBtn: document.getElementById("next-btn"),
  sceneBtns: Array.from(document.querySelectorAll(".scene-btn")),
  dots: document.getElementById("dots"),
  timeBar: document.getElementById("time-bar"),
  overlay: document.getElementById("overlay"),
  winTime: document.getElementById("win-time"),
  winStars: document.getElementById("win-stars"),
  penaltyTag: document.getElementById("penalty-tag"),
});

const shot = new URLSearchParams(window.location.search).get("shot");
if (shot) {
  applyShot(shot);
  document.title = "Twin Kites — " + shot;
}
