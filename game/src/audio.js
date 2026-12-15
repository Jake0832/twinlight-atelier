// audio.js — tiny WebAudio synth: no audio files, everything is generated.

let audioContext = null;

function ensureContext() {
  if (!audioContext) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (Ctor) audioContext = new Ctor();
  }
  if (audioContext && audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function tone(freq, startOffset, duration, type = "sine", volume = 0.16) {
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = ctx.currentTime + startOffset;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

// A bright two-note chime when a difference is found; pitch climbs with combo.
export function playFoundSound(foundSoFar) {
  const base = 660 * Math.pow(1.059, Math.min(foundSoFar, 10));
  tone(base, 0, 0.22, "triangle", 0.2);
  tone(base * 1.5, 0.09, 0.32, "triangle", 0.2);
  tone(base * 2, 0.18, 0.4, "sine", 0.12);
}

export function playMistakeSound() {
  tone(196, 0, 0.2, "square", 0.07);
  tone(155, 0.1, 0.28, "square", 0.07);
}

export function playHintSound() {
  tone(1175, 0, 0.16, "sine", 0.12);
  tone(1568, 0.12, 0.22, "sine", 0.12);
  tone(2093, 0.24, 0.3, "sine", 0.1);
}

export function playTickSound() {
  tone(1046, 0, 0.07, "sine", 0.06);
}

export function playWinSound() {
  const notes = [523, 659, 784, 1047, 1319, 1568];
  notes.forEach((freq, i) => tone(freq, i * 0.13, 0.45, "triangle", 0.18));
}

export function playLoseSound() {
  const notes = [392, 370, 349, 311];
  notes.forEach((freq, i) => tone(freq, i * 0.22, 0.4, "triangle", 0.14));
}

export function unlockAudio() {
  ensureContext();
}
