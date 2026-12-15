// render.js — paints both panels plus found markers, hint pulse and mistake crosses.

import { star } from "./draw-helpers.js";

const MARKER_GREEN = "#2ee66b";
const MARKER_GOLD = "#ffd23e";

function drawFoundMarker(ctx, diff, rawAgeMs) {
  // pop-in: the ring springs from small to full size, then settles
  const ageMs = Math.max(0, rawAgeMs);
  const t = Math.min(ageMs / 420, 1);
  const ease = 1 - Math.pow(1 - t, 3);
  const overshoot = 1 + Math.sin(t * Math.PI) * 0.22;
  const radius = diff.r * 0.92 * (0.35 + 0.65 * ease) * overshoot;

  ctx.save();
  ctx.shadowColor = "rgba(46,230,107,.9)";
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = MARKER_GREEN;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, radius + 7, 0, Math.PI * 2);
  ctx.strokeStyle = MARKER_GOLD;
  ctx.lineWidth = 2.5;
  ctx.setLineDash([9, 7]);
  ctx.stroke();
  ctx.restore();

  // check badge at the top-right of the ring
  const bx = diff.x + radius * 0.72;
  const by = diff.y - radius * 0.72;
  ctx.beginPath();
  ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.fillStyle = MARKER_GREEN;
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 6, by);
  ctx.lineTo(bx - 1.5, by + 5);
  ctx.lineTo(bx + 6.5, by - 5.5);
  ctx.strokeStyle = "#0c3a1e";
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();

  // sparkles burst while the marker is fresh
  if (ageMs < 700) {
    const fade = 1 - ageMs / 700;
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + ageMs / 260;
      const dist = radius + 8 + (ageMs / 700) * 26;
      star(ctx, diff.x + Math.cos(angle) * dist, diff.y + Math.sin(angle) * dist,
        6 * fade + 2, `rgba(255,210,62,${fade})`);
    }
  }
}

function drawHintPulse(ctx, diff, nowMs) {
  const phase = (nowMs % 900) / 900;
  for (let ring = 0; ring < 2; ring++) {
    const p = (phase + ring * 0.5) % 1;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, diff.r * (0.55 + p * 0.85), 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,210,62,${0.95 * (1 - p)})`;
    ctx.lineWidth = 5 - p * 2.5;
    ctx.stroke();
  }
  star(ctx, diff.x, diff.y - diff.r - 16, 11, "#ffd23e");
}

function drawMistakeCross(ctx, mark, rawAgeMs) {
  const ageMs = Math.max(0, rawAgeMs);
  const fade = Math.max(0, 1 - ageMs / 650);
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.strokeStyle = "#ff3b30";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(255,59,48,.8)";
  ctx.shadowBlur = 10;
  const s = 17;
  ctx.beginPath();
  ctx.moveTo(mark.x - s, mark.y - s);
  ctx.lineTo(mark.x + s, mark.y + s);
  ctx.moveTo(mark.x + s, mark.y - s);
  ctx.lineTo(mark.x - s, mark.y + s);
  ctx.stroke();
  ctx.restore();
}

function drawPanel(ctx, level, variantIds, state, nowMs, panelSide) {
  ctx.clearRect(0, 0, 600, 500);
  level.drawScene(ctx, variantIds);
  for (const diff of level.differences) {
    if (state.foundAt.has(diff.id)) {
      drawFoundMarker(ctx, diff, nowMs - state.foundAt.get(diff.id));
    }
  }
  if (state.hintDiff && nowMs < state.hintUntil) {
    drawHintPulse(ctx, state.hintDiff, nowMs);
  }
  for (const mark of state.mistakeMarks) {
    if (mark.panel === panelSide) drawMistakeCross(ctx, mark, nowMs - mark.at);
  }
  // soft vignette so the paintings feel like framed art
  const grad = ctx.createRadialGradient(300, 250, 260, 300, 250, 470);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(1, "rgba(10,5,25,.32)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, 500);
}

export function renderBothPanels(leftCtx, rightCtx, level, state, nowMs) {
  drawPanel(leftCtx, level, new Set(), state, nowMs, "left");
  const allIds = new Set(level.differences.map((diff) => diff.id));
  drawPanel(rightCtx, level, allIds, state, nowMs, "right");
}
