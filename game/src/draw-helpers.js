// draw-helpers.js — small canvas shape toolkit shared by every scene.
// All scenes are painted in a 600 x 500 coordinate space.

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function rect(ctx, x, y, w, h, fill) {
  if (fill) ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function polygon(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function star(ctx, x, y, r, fill, points = 5, rotation = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? r : r * 0.45;
    const angle = rotation + (i * Math.PI) / points;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function glowDot(ctx, x, y, r, core, halo) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2);
  grad.addColorStop(0, halo);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
  ctx.fill();
  circle(ctx, x, y, r, core);
}

// Deterministic pseudo-random so both panels paint identical scatter.
export function seededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function skyGradient(ctx, stops, height = 500) {
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  for (const [offset, color] of stops) grad.addColorStop(offset, color);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, height);
}

export function hangingLantern(ctx, x, y, bodyColor, glowColor, scale = 1) {
  line(ctx, x, y - 26 * scale, x, y - 12 * scale, "rgba(20,12,30,.8)", 2);
  glowDot(ctx, x, y, 15 * scale, glowColor, "rgba(255,190,90,.35)");
  ellipse(ctx, x, y, 13 * scale, 16 * scale, bodyColor);
  ctx.strokeStyle = "rgba(90,40,10,.55)";
  ctx.lineWidth = 1.4;
  for (const dx of [-8, -4, 0, 4, 8]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(dx) * scale + 1, 16 * scale, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rect(ctx, x - 6 * scale, y - 19 * scale, 12 * scale, 5 * scale, "#5a3410");
  rect(ctx, x - 6 * scale, y + 14 * scale, 12 * scale, 5 * scale, "#5a3410");
  line(ctx, x, y + 19 * scale, x, y + 30 * scale, "#c0392b", 2.5);
}

export function stringLights(ctx, x1, y1, x2, y2, sag, count, colors, seed = 7) {
  const rand = seededRandom(seed);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.strokeStyle = "rgba(15,10,25,.75)";
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    const color = colors[Math.floor(rand() * colors.length)];
    glowDot(ctx, x, y + 7, 5.5, color, "rgba(255,210,120,.30)");
    rect(ctx, x - 2.5, y, 5, 5, "#333");
  }
}

export function windowPane(ctx, x, y, w, h, lit, frame = "#3a2a1a") {
  rect(ctx, x - 2, y - 2, w + 4, h + 4, frame);
  rect(ctx, x, y, w, h, lit ? "#ffd98a" : "#2c3e63");
  if (lit) {
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, "#fff3c4");
    grad.addColorStop(1, "#ffb84d");
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);
  }
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2);
}
