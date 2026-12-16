// Tiny WebAudio synth: no audio files needed.
let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type, gain) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t = ac.currentTime + start;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur);
}

export function playFound() {
  tone(880, 0, 0.16, "sine", 0.22);
  tone(1318, 0.09, 0.22, "sine", 0.2);
}

export function playMiss() {
  tone(160, 0, 0.22, "sawtooth", 0.12);
  tone(120, 0.05, 0.2, "sawtooth", 0.1);
}

export function playWin() {
  tone(523, 0, 0.16, "triangle", 0.18);
  tone(659, 0.02, 0.18, "triangle", 0.22);
  tone(784, 0.14, 0.18, "triangle", 0.22);
  tone(1046, 0.28, 0.32, "triangle", 0.24);
}

export function playHint() {
  tone(1175, 0, 0.12, "sine", 0.16);
}

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}
