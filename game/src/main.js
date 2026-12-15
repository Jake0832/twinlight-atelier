// main.js — Twinlight Atelier game state: timer, hints, mistakes, scoring.

import { LEVELS } from "./levels.js";
import { renderBothPanels } from "./render.js";
import { bindPanelClicks, bindKeyboard, differenceAtPoint } from "./input.js";
import {
  playFoundSound, playMistakeSound, playHintSound,
  playTickSound, playWinSound, playLoseSound, unlockAudio,
} from "./audio.js";

const MISTAKE_TIME_PENALTY = 5;
const HINT_TIME_COST = 8;
const HINT_COOLDOWN_MS = 15000;

const els = {
  left: document.getElementById("panel-left"),
  right: document.getElementById("panel-right"),
  wrapLeft: document.getElementById("wrap-left"),
  wrapRight: document.getElementById("wrap-right"),
  levelName: document.getElementById("level-name"),
  found: document.getElementById("found-count"),
  remain: document.getElementById("remain-count"),
  mistakes: document.getElementById("mistake-count"),
  clock: document.getElementById("clock"),
  timerFill: document.getElementById("timer-fill"),
  pips: document.getElementById("pips"),
  hintBtn: document.getElementById("hint-btn"),
  hintNote: document.getElementById("hint-note"),
  restartBtn: document.getElementById("restart-btn"),
  overlay: document.getElementById("overlay"),
  overlayStars: document.getElementById("overlay-stars"),
  overlayTitle: document.getElementById("overlay-title"),
  overlayText: document.getElementById("overlay-text"),
  overlayStats: document.getElementById("overlay-stats"),
  overlayButton: document.getElementById("overlay-button"),
  toast: document.getElementById("toast"),
  sceneBtns: [...document.querySelectorAll(".scene-btn")],
};
const leftCtx = els.left.getContext("2d");
const rightCtx = els.right.getContext("2d");

const state = {
  levelIndex: 0,
  phase: "playing", // playing | won | lost
  foundAt: new Map(),
  mistakeMarks: [],
  mistakes: 0,
  hintsUsed: 0,
  hintDiff: null,
  hintUntil: 0,
  hintReadyAt: 0,
  timeLeft: 0,
  startedAt: 0,
  lastTickSecond: -1,
  toastUntil: 0,
};

function currentLevel() {
  return LEVELS[state.levelIndex];
}

function formatClock(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function showToast(message, ms = 2400) {
  els.toast.textContent = message;
  els.toast.classList.remove("hidden");
  state.toastUntil = performance.now() + ms;
}

function startLevel(index) {
  state.levelIndex = index;
  state.phase = "playing";
  state.foundAt = new Map();
  state.mistakeMarks = [];
  state.mistakes = 0;
  state.hintsUsed = 0;
  state.hintDiff = null;
  state.hintUntil = 0;
  state.hintReadyAt = 0;
  state.timeLeft = currentLevel().timeLimit;
  state.startedAt = performance.now();
  state.lastTickSecond = -1;
  els.overlay.classList.add("hidden");
  els.sceneBtns.forEach((btn, i) => btn.classList.toggle("active", i === index));
  buildPips();
  updateHud();
  showToast(`${currentLevel().name} — find ${currentLevel().differences.length} differences!`, 2600);
}

function buildPips() {
  els.pips.innerHTML = "";
  for (const diff of currentLevel().differences) {
    const pip = document.createElement("span");
    pip.className = "pip";
    pip.dataset.diffId = diff.id;
    pip.textContent = "✓";
    els.pips.appendChild(pip);
  }
}

function updateHud() {
  const level = currentLevel();
  const found = state.foundAt.size;
  const total = level.differences.length;
  els.levelName.textContent = level.name;
  els.found.textContent = `${found} / ${total}`;
  els.remain.textContent = String(total - found);
  els.mistakes.textContent = String(state.mistakes);
  els.clock.textContent = formatClock(state.timeLeft);
  const fraction = Math.max(0, state.timeLeft / level.timeLimit);
  els.timerFill.style.width = `${fraction * 100}%`;
  els.timerFill.className = fraction < 0.18 ? "danger" : fraction < 0.4 ? "warn" : "";
  els.timerFill.id = "timer-fill";
  els.clock.classList.toggle("danger", state.timeLeft <= 20 && state.phase === "playing");
  for (const pip of els.pips.children) {
    pip.classList.toggle("found", state.foundAt.has(pip.dataset.diffId));
  }
  const now = performance.now();
  const cooling = now < state.hintReadyAt;
  els.hintBtn.disabled = cooling || state.phase !== "playing";
  els.hintNote.textContent = cooling
    ? `(wait ${Math.ceil((state.hintReadyAt - now) / 1000)}s)`
    : `(−${HINT_TIME_COST}s)`;
}

function accuracyPercent() {
  const clicks = state.foundAt.size + state.mistakes;
  return clicks === 0 ? 100 : Math.round((state.foundAt.size / clicks) * 100);
}

function starRating() {
  let stars = 3;
  if (state.mistakes >= 3 || state.hintsUsed >= 2) stars = 2;
  if (state.mistakes >= 6 || state.hintsUsed >= 4) stars = 1;
  return stars;
}

function finishLevel(won) {
  state.phase = won ? "won" : "lost";
  const level = currentLevel();
  const usedSeconds = Math.round(level.timeLimit - state.timeLeft);
  if (won) {
    playWinSound();
    const stars = starRating();
    els.overlayStars.textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
    els.overlayTitle.textContent = "Scene Complete!";
    els.overlayText.textContent = `Every secret of ${level.name} uncovered.`;
    els.overlayStats.innerHTML =
      `Time used ${formatClock(usedSeconds)} · Time left ${formatClock(state.timeLeft)}<br>` +
      `Accuracy ${accuracyPercent()}% · Mistakes ${state.mistakes} · Hints ${state.hintsUsed}`;
    els.overlayButton.textContent =
      state.levelIndex < LEVELS.length - 1 ? "Next Scene →" : "Play Again ↻";
  } else {
    playLoseSound();
    els.overlayStars.textContent = "☆☆☆";
    els.overlayTitle.textContent = "Time's Up!";
    els.overlayText.textContent =
      `${level.differences.length - state.foundAt.size} differences still hide in ${level.name}.`;
    els.overlayStats.innerHTML =
      `Found ${state.foundAt.size} / ${level.differences.length} · Accuracy ${accuracyPercent()}%<br>` +
      `Mistakes ${state.mistakes} · Hints ${state.hintsUsed}`;
    els.overlayButton.textContent = "Try Again ↻";
  }
  els.overlay.classList.remove("hidden");
  updateHud();
}

function onPanelClick(panel, x, y) {
  unlockAudio();
  if (state.phase !== "playing") return;
  const level = currentLevel();
  const diff = differenceAtPoint(level, new Set(state.foundAt.keys()), x, y);
  if (diff) {
    state.foundAt.set(diff.id, performance.now());
    if (state.hintDiff && state.hintDiff.id === diff.id) state.hintUntil = 0;
    playFoundSound(state.foundAt.size);
    const remaining = level.differences.length - state.foundAt.size;
    showToast(remaining > 0 ? `✓ ${diff.label} — ${remaining} to go!` : `✓ ${diff.label}!`, 2200);
    updateHud();
    if (remaining === 0) setTimeout(() => finishLevel(true), 650);
  } else {
    state.mistakes += 1;
    state.timeLeft = Math.max(0, state.timeLeft - MISTAKE_TIME_PENALTY);
    state.mistakeMarks.push({ panel, x, y, at: performance.now() });
    playMistakeSound();
    const wrap = panel === "left" ? els.wrapLeft : els.wrapRight;
    wrap.classList.remove("shake");
    void wrap.offsetWidth;
    wrap.classList.add("shake");
    showToast(`✗ Not a difference — −${MISTAKE_TIME_PENALTY}s`, 1500);
    updateHud();
    if (state.timeLeft <= 0) finishLevel(false);
  }
}

function useHint() {
  unlockAudio();
  if (state.phase !== "playing") return;
  const now = performance.now();
  if (now < state.hintReadyAt) return;
  const unfound = currentLevel().differences.filter((diff) => !state.foundAt.has(diff.id));
  if (unfound.length === 0) return;
  state.hintDiff = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintUntil = now + 2600;
  state.hintReadyAt = now + HINT_COOLDOWN_MS;
  state.hintsUsed += 1;
  state.timeLeft = Math.max(0, state.timeLeft - HINT_TIME_COST);
  playHintSound();
  showToast(`💡 Hint: look near the golden rings (−${HINT_TIME_COST}s)`, 2200);
  updateHud();
  if (state.timeLeft <= 0) finishLevel(false);
}

function nextOrRetry() {
  if (state.phase === "won" && state.levelIndex < LEVELS.length - 1) {
    startLevel(state.levelIndex + 1);
  } else if (state.phase === "won") {
    startLevel(0);
  } else {
    startLevel(state.levelIndex);
  }
}

let lastFrame = performance.now();
function gameLoop(now) {
  const deltaSeconds = Math.min((now - lastFrame) / 1000, 0.1);
  lastFrame = now;
  if (state.phase === "playing") {
    state.timeLeft -= deltaSeconds;
    const wholeSecond = Math.ceil(state.timeLeft);
    if (wholeSecond <= 10 && wholeSecond > 0 && wholeSecond !== state.lastTickSecond) {
      state.lastTickSecond = wholeSecond;
      playTickSound();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      finishLevel(false);
    }
    updateHud();
  }
  if (now > state.toastUntil) els.toast.classList.add("hidden");
  state.mistakeMarks = state.mistakeMarks.filter((mark) => now - mark.at < 700);
  renderBothPanels(leftCtx, rightCtx, currentLevel(), state, now);
  requestAnimationFrame(gameLoop);
}

bindPanelClicks(els.left, els.right, onPanelClick);
bindKeyboard((action) => {
  if (action === "hint") useHint();
  else if (action === "restart") startLevel(state.levelIndex);
  else if (action.startsWith("level-")) startLevel(Number(action.slice(6)) - 1);
  else if (action === "next" && state.phase !== "playing") nextOrRetry();
});
els.hintBtn.addEventListener("click", useHint);
els.restartBtn.addEventListener("click", () => startLevel(state.levelIndex));
els.overlayButton.addEventListener("click", nextOrRetry);
els.sceneBtns.forEach((btn) => {
  btn.addEventListener("click", () => startLevel(Number(btn.dataset.level)));
});

// Small handle for automated play-testing and screenshots.
window.twinlight = {
  state,
  levels: LEVELS,
  startLevel,
  useHint,
  clickPanel: onPanelClick,
  findDifference(index) {
    const diff = currentLevel().differences[index];
    if (diff) onPanelClick("right", diff.x, diff.y);
    return diff ? diff.id : null;
  },
  setTimeLeft(seconds) {
    state.timeLeft = seconds;
    updateHud();
  },
};

startLevel(0);
requestAnimationFrame(gameLoop);
