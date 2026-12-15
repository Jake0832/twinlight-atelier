// scene-market.js — Scene 3: The Moonlit Night Market.
// `variant` is the set of difference ids applied to this panel (empty = original).

import {
  circle, ellipse, rect, roundRect, line, polygon, star,
  glowDot, seededRandom, skyGradient, hangingLantern, stringLights, windowPane,
} from "./draw-helpers.js";

function drawNightSky(ctx) {
  skyGradient(ctx, [[0, "#141033"], [0.4, "#2c1e52"], [0.75, "#55306b"], [1, "#7a3b5e"]], 420);
  const rand = seededRandom(77);
  for (let i = 0; i < 110; i++) {
    circle(ctx, rand() * 600, rand() * 190, 0.8 + rand() * 1.7,
      `rgba(255,246,214,${0.3 + rand() * 0.65})`);
  }
  star(ctx, 88, 52, 9, "#ffe9b8");
  star(ctx, 548, 40, 7, "#ffe9b8");
  // rooftops silhouette behind the stalls
  ctx.fillStyle = "#241743";
  const roofs = [[0, 150, 90], [80, 118, 110], [180, 142, 90], [262, 108, 120], [372, 138, 96], [458, 116, 142]];
  for (const [x, y, w] of roofs) {
    rect(ctx, x, y, w, 240, "#241743");
    polygon(ctx, [[x - 6, y], [x + w + 6, y], [x + w / 2, y - 30]], "#1a1136");
  }
  const winRand = seededRandom(13);
  for (let i = 0; i < 30; i++) {
    const x = 14 + winRand() * 566;
    const y = 126 + winRand() * 66;
    windowPane(ctx, x, y, 11, 15, winRand() > 0.35);
  }
}

function drawBuntingAndLights(ctx, variant) {
  // two swags of triangle bunting; one flag changes colour in the twin
  const flagColors = ["#e63946", "#f5a623", "#57d98d", "#3a86ff", "#ff8fb8"];
  const swag = (x1, y1, x2, y2, sag, offset) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
    ctx.strokeStyle = "rgba(10,6,24,.8)";
    ctx.lineWidth = 2;
    ctx.stroke();
    const count = 9;
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
      let color = flagColors[(i + offset) % flagColors.length];
      if (offset === 0 && i === 4 && variant.has("m-flag")) color = "#3a86ff";
      if (offset === 0 && i === 4 && !variant.has("m-flag")) color = "#e63946";
      polygon(ctx, [[x - 11, y], [x + 11, y], [x, y + 24]], color);
    }
  };
  swag(6, 64, 300, 52, 30, 0);
  swag(300, 52, 594, 64, 30, 2);
  stringLights(ctx, 20, 128, 580, 118, 36, 15, ["#ffd98a", "#ffb3d1", "#8df0b2", "#bcd8ff"], 41);
  // big lanterns over each stall; the right one is missing in the twin
  hangingLantern(ctx, 112, 150, "#e63946", "#ffe9b8", 1);
  hangingLantern(ctx, 300, 142, "#f5a623", "#fff3c4", 1.1);
  if (!variant.has("m-lantern")) hangingLantern(ctx, 488, 150, "#7b5ea7", "#ffe9b8", 1);
}

function stripedAwning(ctx, x, y, w, colorA, colorB) {
  const stripes = 8;
  for (let i = 0; i < stripes; i++) {
    const sx = x + (i * w) / stripes;
    const sw = w / stripes;
    polygon(ctx, [[sx + 14, y], [sx + sw + 14, y], [sx + sw, y + 44], [sx, y + 44]],
      i % 2 === 0 ? colorA : colorB);
    // scalloped valance
    ctx.beginPath();
    ctx.arc(sx + sw / 2, y + 44, sw / 2, 0, Math.PI);
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    ctx.fill();
  }
  line(ctx, x + 14, y, x + w + 14, y, "rgba(20,10,30,.6)", 3);
}

function stallFrame(ctx, x, w) {
  rect(ctx, x + 6, 238, 9, 168, "#5a3410");
  rect(ctx, x + w - 15, 238, 9, 168, "#5a3410");
  // counter
  rect(ctx, x - 4, 356, w + 8, 16, "#8a5a24");
  rect(ctx, x - 4, 356, w + 8, 5, "#c9973f");
  rect(ctx, x + 2, 372, w - 4, 42, "#6e4718");
  for (let i = 0; i < 4; i++) line(ctx, x + 16 + i * (w / 4), 372, x + 16 + i * (w / 4), 414, "#4f320e", 3);
  // warm glow inside the stall
  const grad = ctx.createRadialGradient(x + w / 2, 300, 10, x + w / 2, 300, w * 0.75);
  grad.addColorStop(0, "rgba(255,205,120,.4)");
  grad.addColorStop(1, "rgba(255,205,120,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(x, 238, w, 130);
}

function hangingSign(ctx, x, y, board, drawIcon) {
  line(ctx, x - 18, y - 26, x - 18, y, "#2c1a08", 2.5);
  line(ctx, x + 18, y - 26, x + 18, y, "#2c1a08", 2.5);
  roundRect(ctx, x - 34, y, 68, 46, 9, board);
  ctx.strokeStyle = "#ffd98a";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x - 34, y, 68, 46, 9);
  ctx.stroke();
  drawIcon(x, y + 23);
}

function drawLeftStall(ctx, variant) {
  const x = 28;
  const w = 176;
  stallFrame(ctx, x, w);
  stripedAwning(ctx, x - 8, 196, w + 2, "#2eaa6b", "#fdf3d8");
  // sign with a fish
  hangingSign(ctx, x + w / 2, 252, "#173a5e", (cx, cy) => {
    ellipse(ctx, cx - 4, cy, 19, 10, "#8fd8ff");
    polygon(ctx, [[cx + 13, cy], [cx + 27, cy - 10], [cx + 27, cy + 10]], "#4aa8d8");
    circle(ctx, cx - 14, cy - 3, 2.6, "#173a5e");
  });
  // shelf of glowing jars; one jar turns blue in the twin
  rect(ctx, x + 12, 330, w - 24, 7, "#7a4a24");
  const jarColors = ["#ff9e7d", "#ffd98a", "#8df0b2", "#ffb3d1", "#bcd8ff"];
  jarColors.forEach((color, i) => {
    const jx = x + 28 + i * 32;
    const fill = i === 2 && variant.has("m-jar") ? "#3a86ff" : color;
    roundRect(ctx, jx - 11, 298, 22, 32, 7, fill);
    glowDot(ctx, jx, 314, 6, "rgba(255,255,255,.85)", "rgba(255,220,150,.35)");
    rect(ctx, jx - 12, 292, 24, 8, "#5a3410");
  });
  // hanging dried herbs and garlic strings
  for (const hx of [x + 24, x + w - 24]) {
    line(ctx, hx, 246, hx, 286, "rgba(240,230,200,.7)", 2);
    for (let i = 0; i < 4; i++) circle(ctx, hx, 256 + i * 11, 6.5, i % 2 ? "#fdf3d8" : "#d8e8c8");
  }
  // crates under the counter front
  roundRect(ctx, x + 14, 420, 46, 34, 3, "#a06a30");
  roundRect(ctx, x + 68, 428, 40, 26, 3, "#b97e26");
  for (let i = 0; i < 4; i++) circle(ctx, x + 26 + i * 11, 418, 7, "#e88bb0");
}

function drawCenterStall(ctx, variant) {
  const x = 218;
  const w = 176;
  stallFrame(ctx, x, w);
  // awning stripes: red in the original, purple in the twin
  const stripe = variant.has("m-awning") ? "#7b5ea7" : "#d64545";
  stripedAwning(ctx, x - 8, 196, w + 2, stripe, "#fdf3d8");
  // sign: a gold star, a crescent moon in the twin
  hangingSign(ctx, x + w / 2, 252, "#5e1730", (cx, cy) => {
    if (variant.has("m-sign")) {
      circle(ctx, cx, cy, 15, "#ffe9b8");
      circle(ctx, cx + 8, cy - 5, 12.5, "#5e1730");
    } else {
      star(ctx, cx, cy, 17, "#ffd98a");
    }
  });
  // grill with skewers; one skewer is eaten in the twin
  roundRect(ctx, x + 26, 330, w - 52, 26, 6, "#3a3a4a");
  rect(ctx, x + 26, 330, w - 52, 8, "#ff7b4d");
  const skewers = variant.has("m-skewer") ? 3 : 4;
  for (let i = 0; i < skewers; i++) {
    const sx = x + 48 + i * 30;
    line(ctx, sx, 356, sx + 14, 300, "#c9a86a", 3);
    const bites = ["#e63946", "#f5a623", "#57d98d", "#ff8fb8"];
    for (let b = 0; b < 4; b++) {
      const t = b / 4;
      circle(ctx, sx + 12 - t * 9, 308 + t * 38, 7.5, bites[(i + b) % 4]);
    }
  }
  // steam curls over the grill
  ctx.strokeStyle = "rgba(255,255,255,.55)";
  ctx.lineWidth = 3;
  for (const sx of [x + 60, x + 96, x + 132]) {
    ctx.beginPath();
    ctx.moveTo(sx, 296);
    ctx.bezierCurveTo(sx - 8, 282, sx + 8, 274, sx, 260);
    ctx.stroke();
  }
  // menu board with chalk lines
  roundRect(ctx, x + w - 52, 384, 44, 58, 4, "#2c3e3a");
  ctx.strokeStyle = "#8a5a24";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(x + w - 52, 384, 44, 58, 4);
  ctx.stroke();
  for (let i = 0; i < 4; i++) line(ctx, x + w - 44, 398 + i * 11, x + w - 16 - (i % 2) * 8, 398 + i * 11, "#e8f6d8", 2.5);
}

function drawRightStall(ctx, variant) {
  const x = 408;
  const w = 176;
  stallFrame(ctx, x, w);
  stripedAwning(ctx, x - 8, 196, w + 2, "#3a7ca5", "#fdf3d8");
  // sign with a teapot, hung left of the fruit pyramid
  hangingSign(ctx, x + 44, 252, "#173a2e", (cx, cy) => {
    ellipse(ctx, cx, cy + 4, 17, 12, "#8df0b2");
    polygon(ctx, [[cx - 15, cy], [cx - 27, cy - 8], [cx - 14, cy + 8]], "#8df0b2");
    ctx.beginPath();
    ctx.arc(cx + 19, cy + 2, 8, -Math.PI / 2, Math.PI / 2);
    ctx.strokeStyle = "#8df0b2";
    ctx.lineWidth = 4;
    ctx.stroke();
    circle(ctx, cx, cy - 10, 4, "#ffd98a");
  });
  // fruit pyramid; the top apple becomes a pear-green in the twin
  const fruitRows = [5, 4, 3, 2, 1];
  fruitRows.forEach((count, row) => {
    for (let i = 0; i < count; i++) {
      const fx = x + w / 2 + (i - (count - 1) / 2) * 25;
      const fy = 346 - row * 17;
      let color = ["#e63946", "#f59e42", "#e63946", "#ffd166"][(i + row) % 4];
      if (row === 4 && variant.has("m-fruit")) color = "#57c46b";
      circle(ctx, fx, fy, 11.5, color);
      line(ctx, fx, fy - 12, fx + 3, fy - 19, "#5a3410", 2.5);
      ellipse(ctx, fx + 7, fy - 17, 6, 3.4, "#3aa85f", -0.5);
      circle(ctx, fx - 4, fy - 4, 3.4, "rgba(255,255,255,.65)");
    }
  });
  // baskets of bread at the sides
  for (const bx of [x + 30, x + w - 30]) {
    polygon(ctx, [[bx - 22, 340], [bx + 22, 340], [bx + 16, 362], [bx - 16, 362]], "#b97e26");
    ellipse(ctx, bx - 9, 336, 13, 8, "#e8b878", -0.3);
    ellipse(ctx, bx + 10, 334, 13, 8, "#d9a45c", 0.3);
  }
}

function drawGroundAndTables(ctx, variant) {
  rect(ctx, 0, 414, 600, 86, "#33204d");
  const rand = seededRandom(3);
  for (let i = 0; i < 46; i++) {
    ellipse(ctx, rand() * 600, 422 + rand() * 70, 20 + rand() * 22, 7 + rand() * 6,
      `rgba(120,95,170,${0.16 + rand() * 0.2})`);
  }
  // round cafe table bottom-left with a teapot: blue, then pink in the twin
  const tx = 128;
  const ty = 452;
  ellipse(ctx, tx, ty + 34, 62, 10, "rgba(8,4,20,.5)");
  rect(ctx, tx - 5, ty, 10, 34, "#4a2c14");
  ellipse(ctx, tx, ty, 64, 17, "#fdf3d8");
  ellipse(ctx, tx, ty - 3, 64, 17, "#fff8e6");
  const potColor = variant.has("m-teapot") ? "#ff8fb8" : "#3a86ff";
  ellipse(ctx, tx - 18, ty - 16, 19, 14, potColor);
  polygon(ctx, [[tx - 34, ty - 20], [tx - 50, ty - 30], [tx - 32, ty - 8]], potColor);
  ctx.beginPath();
  ctx.arc(tx + 4, ty - 16, 10, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = potColor;
  ctx.lineWidth = 5;
  ctx.stroke();
  circle(ctx, tx - 18, ty - 31, 4.5, "#ffd98a");
  // two cups
  for (const cx of [tx + 26, tx + 46]) {
    roundRect(ctx, cx - 8, ty - 14, 16, 12, 3, "#ffffff");
    ellipse(ctx, cx, ty - 14, 8, 3, "#8a5a24");
  }
  // stools
  for (const sx of [52, 208]) {
    ellipse(ctx, sx, 462, 22, 8, "#c65d3a");
    line(ctx, sx - 14, 466, sx - 18, 492, "#7a4a24", 5);
    line(ctx, sx + 14, 466, sx + 18, 492, "#7a4a24", 5);
  }

  // right table with a sleeping cat underneath, gone in the twin
  const rx = 486;
  const ry = 452;
  ellipse(ctx, rx, ry + 34, 62, 10, "rgba(8,4,20,.5)");
  rect(ctx, rx - 5, ry, 10, 34, "#4a2c14");
  ellipse(ctx, rx, ry, 64, 17, "#fdf3d8");
  ellipse(ctx, rx, ry - 3, 64, 17, "#fff8e6");
  // cake stand on the right table
  line(ctx, rx, ry - 6, rx, ry - 24, "#c9973f", 5);
  ellipse(ctx, rx, ry - 26, 34, 8, "#ffd98a");
  roundRect(ctx, rx - 26, ry - 48, 52, 22, 5, "#ff8fb8");
  rect(ctx, rx - 26, ry - 38, 52, 6, "#fff0f6");
  circle(ctx, rx, ry - 52, 6, "#e63946");
  circle(ctx, rx - 16, ry - 50, 5, "#e63946");
  circle(ctx, rx + 16, ry - 50, 5, "#e63946");
  if (!variant.has("m-cat")) {
    const cx = rx + 34;
    const cy = 484;
    ellipse(ctx, cx, cy, 26, 11, "#f59e42");
    circle(ctx, cx - 24, cy - 4, 11, "#f59e42");
    polygon(ctx, [[cx - 32, cy - 12], [cx - 30, cy - 22], [cx - 23, cy - 14]], "#f59e42");
    polygon(ctx, [[cx - 20, cy - 14], [cx - 15, cy - 22], [cx - 12, cy - 12]], "#f59e42");
    line(ctx, cx - 28, cy - 5, cx - 23, cy - 5, "#7a4a10", 2);
    ctx.beginPath();
    ctx.arc(cx + 26, cy - 2, 12, Math.PI * 1.1, Math.PI * 2.05);
    ctx.strokeStyle = "#f59e42";
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.fillStyle = "#cbb8e8";
    ctx.font = "bold 15px Georgia, serif";
    ctx.fillText("z", cx - 40, cy - 24);
    ctx.font = "bold 11px Georgia, serif";
    ctx.fillText("z", cx - 48, cy - 34);
  }
  // fireflies drifting over the ground; one turns pink in the twin
  const flies = [[262, 440], [322, 466], [382, 438], [70, 420], [548, 424]];
  flies.forEach(([fx, fy], i) => {
    const color = i === 1 && variant.has("m-firefly") ? "#ff8fb8" : "#ffe97d";
    glowDot(ctx, fx, fy, 4, color, "rgba(255,230,140,.45)");
  });
}

export function drawMarketScene(ctx, variant) {
  drawNightSky(ctx);
  drawLeftStall(ctx, variant);
  drawCenterStall(ctx, variant);
  drawRightStall(ctx, variant);
  drawBuntingAndLights(ctx, variant);
  drawGroundAndTables(ctx, variant);
}
