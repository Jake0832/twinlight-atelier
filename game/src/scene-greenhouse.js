// scene-greenhouse.js — Scene 2: The Clockwork Greenhouse.
// `variant` is the set of difference ids applied to this panel (empty = original).

import {
  circle, ellipse, rect, roundRect, line, polygon, star,
  glowDot, seededRandom, skyGradient,
} from "./draw-helpers.js";

function drawGlassDome(ctx) {
  skyGradient(ctx, [[0, "#bfe8d8"], [0.5, "#e8f6d8"], [1, "#fdf3d8"]], 500);
  // sunbeams through the glass
  ctx.fillStyle = "rgba(255,240,180,.35)";
  polygon(ctx, [[90, 0], [210, 0], [330, 500], [150, 500]], null); ctx.fill();
  polygon(ctx, [[330, 0], [420, 0], [560, 500], [420, 500]], null); ctx.fill();
  // arched glass panes
  ctx.strokeStyle = "rgba(70,130,110,.55)";
  ctx.lineWidth = 4;
  for (const x of [60, 160, 260, 360, 460, 555]) {
    ctx.beginPath();
    ctx.moveTo(x, 360);
    ctx.lineTo(x, 130);
    ctx.quadraticCurveTo(x, 30, 300, 14);
    ctx.stroke();
  }
  for (const y of [90, 170, 255]) {
    ctx.beginPath();
    ctx.moveTo(18, y + 40);
    ctx.quadraticCurveTo(300, y - 55, 582, y + 40);
    ctx.stroke();
  }
  // distant garden blobs outside the glass
  const rand = seededRandom(5);
  for (let i = 0; i < 26; i++) {
    ellipse(ctx, rand() * 600, 250 + rand() * 110, 26 + rand() * 30, 16 + rand() * 18,
      `rgba(110,180,120,${0.25 + rand() * 0.3})`);
  }
}

function drawFloor(ctx) {
  rect(ctx, 0, 392, 600, 108, "#c98a5a");
  for (let i = 0; i <= 10; i++) {
    const xTop = 60 + i * 48;
    const xBottom = -40 + i * 68;
    line(ctx, xTop, 392, xBottom, 500, "rgba(120,70,35,.55)", 3);
  }
  for (const y of [412, 438, 468]) line(ctx, 0, y, 600, y, "rgba(120,70,35,.55)", 3);
  // woven rug under the fountain
  ellipse(ctx, 300, 452, 150, 34, "#a83e5c");
  ellipse(ctx, 300, 452, 128, 27, "#c65d63");
  ellipse(ctx, 300, 452, 100, 20, "#e8a87c");
}

function leaf(ctx, x, y, len, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.32, len, 0);
  ctx.quadraticCurveTo(len * 0.5, len * 0.32, 0, 0);
  ctx.fillStyle = color;
  ctx.fill();
  line(ctx, 0, 0, len * 0.92, 0, "rgba(20,60,30,.45)", 1.6);
  ctx.restore();
}

function pottedPlant(ctx, x, y, scale, potColor, flowerColor, flowerCount) {
  // leaves fanning out
  const greens = ["#2e8a4f", "#3aa85f", "#57c46b", "#24703e"];
  for (let i = 0; i < 7; i++) {
    const angle = -Math.PI / 2 + (i - 3) * 0.42;
    leaf(ctx, x, y - 14 * scale, (34 + (i % 3) * 9) * scale, angle, greens[i % 4]);
  }
  for (let i = 0; i < flowerCount; i++) {
    const fx = x + (i - (flowerCount - 1) / 2) * 22 * scale;
    const fy = y - (46 + (i % 2) * 12) * scale;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(ctx, fx + Math.cos(a) * 6 * scale, fy + Math.sin(a) * 6 * scale, 5.5 * scale, flowerColor);
    }
    circle(ctx, fx, fy, 4 * scale, "#ffd98a");
  }
  // terracotta pot
  polygon(ctx, [[x - 20 * scale, y - 16 * scale], [x + 20 * scale, y - 16 * scale],
    [x + 14 * scale, y + 18 * scale], [x - 14 * scale, y + 18 * scale]], potColor);
  rect(ctx, x - 23 * scale, y - 22 * scale, 46 * scale, 9 * scale, potColor);
  rect(ctx, x - 23 * scale, y - 22 * scale, 46 * scale, 4 * scale, "rgba(255,255,255,.35)");
}

function drawShelves(ctx, variant) {
  // left shelf unit
  for (const y of [238, 322, 406]) {
    rect(ctx, 26, y, 150, 9, "#7a4a24");
    rect(ctx, 26, y, 150, 3, "#a06a30");
  }
  rect(ctx, 30, 196, 8, 222, "#5a3410");
  rect(ctx, 164, 196, 8, 222, "#5a3410");
  // top shelf: the pink flowers lose one bloom in the twin
  const blooms = variant.has("g-flowers") ? 2 : 3;
  pottedPlant(ctx, 66, 222, 0.85, "#c65d3a", "#ff8fb8", blooms);
  pottedPlant(ctx, 132, 224, 0.75, "#3a7ca5", "#ffd98a", 2);
  // middle shelf: jars and a small cactus
  pottedPlant(ctx, 58, 306, 0.8, "#7b5ea7", "#b8a9e8", 2);
  for (const [jx, color] of [[108, "#8fd8c8"], [132, "#ffd98a"], [154, "#ff9e7d"]]) {
    roundRect(ctx, jx - 9, 288, 18, 32, 5, color);
    rect(ctx, jx - 10, 282, 20, 8, "#7a4a24");
  }
  // bottom shelf
  pottedPlant(ctx, 70, 390, 0.9, "#2e8a6b", "#ff6b6b", 3);
  pottedPlant(ctx, 140, 392, 0.8, "#c65d3a", "#ffffff", 2);

  // right shelf unit
  for (const y of [238, 322, 406]) {
    rect(ctx, 424, y, 150, 9, "#7a4a24");
    rect(ctx, 424, y, 150, 3, "#a06a30");
  }
  rect(ctx, 428, 196, 8, 222, "#5a3410");
  rect(ctx, 562, 196, 8, 222, "#5a3410");
  pottedPlant(ctx, 468, 222, 0.85, "#3a7ca5", "#ff9e7d", 3);
  pottedPlant(ctx, 536, 224, 0.75, "#c65d3a", "#8df0b2", 2);
  // watering cans and tools on the middle shelf
  for (const [jx, color] of [[452, "#b8a9e8"], [478, "#8fd8c8"]]) {
    roundRect(ctx, jx - 9, 288, 18, 32, 5, color);
    rect(ctx, jx - 10, 282, 20, 8, "#7a4a24");
  }
  pottedPlant(ctx, 532, 306, 0.85, "#e8a87c", "#ff8fb8", 3);
  pottedPlant(ctx, 464, 390, 0.9, "#7b5ea7", "#ffd98a", 2);
  pottedPlant(ctx, 534, 392, 0.8, "#2e8a6b", "#ff6b6b", 3);
}

function gear(ctx, x, y, r, teeth, color, holeColor) {
  ctx.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.fillRect(r - 4, -5, 11, 10);
    ctx.restore();
  }
  circle(ctx, x, y, r, color);
  circle(ctx, x, y, r * 0.45, holeColor);
  circle(ctx, x, y, 5, "#5a3410");
}

function drawClockAndGears(ctx, variant) {
  // brass gears in the corners of the dome
  gear(ctx, 108, 104, 34, 9, "#c9973f", "#e8f6d8");
  gear(ctx, 158, 140, 22, 8, "#a87b2e", "#e8f6d8");
  // this gear is copper in the original, teal in the twin
  const gearColor = variant.has("g-gear") ? "#2eaa9e" : "#c97b4a";
  gear(ctx, 492, 104, 34, 9, gearColor, "#e8f6d8");
  gear(ctx, 442, 140, 22, 8, "#c9973f", "#e8f6d8");
  // the great clock: hands read 4:00, then 7:25 in the twin
  circle(ctx, 300, 112, 56, "#7a4a24");
  circle(ctx, 300, 112, 48, "#fdf6dd");
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const big = i % 3 === 0;
    line(ctx, 300 + Math.cos(a) * (big ? 36 : 41), 112 + Math.sin(a) * (big ? 36 : 41),
      300 + Math.cos(a) * 45, 112 + Math.sin(a) * 45, "#4a2c14", big ? 4 : 2);
  }
  const hourAngle = variant.has("g-clock") ? (7.42 / 12) * Math.PI * 2 - Math.PI / 2
    : (4 / 12) * Math.PI * 2 - Math.PI / 2;
  const minuteAngle = variant.has("g-clock") ? (25 / 60) * Math.PI * 2 - Math.PI / 2 : -Math.PI / 2;
  line(ctx, 300, 112, 300 + Math.cos(hourAngle) * 26, 112 + Math.sin(hourAngle) * 26, "#33254f", 6);
  line(ctx, 300, 112, 300 + Math.cos(minuteAngle) * 38, 112 + Math.sin(minuteAngle) * 38, "#33254f", 4);
  circle(ctx, 300, 112, 6, "#c0392b");
  star(ctx, 300, 80, 7, "#f5a623");
}

function drawFountain(ctx, variant) {
  const x = 300;
  // basin
  ellipse(ctx, x, 408, 104, 26, "#8a9bb5");
  ellipse(ctx, x, 402, 104, 26, "#bcd8e8");
  ellipse(ctx, x, 402, 88, 20, "#6ec6e8");
  polygon(ctx, [[x - 104, 408], [x + 104, 408], [x + 78, 448], [x - 78, 448]], "#7a8ba8");
  ellipse(ctx, x, 448, 78, 12, "#66788f");
  // central column and upper bowl
  rect(ctx, x - 11, 322, 22, 82, "#8a9bb5");
  ellipse(ctx, x, 326, 52, 14, "#bcd8e8");
  ellipse(ctx, x, 324, 42, 11, "#6ec6e8");
  rect(ctx, x - 6, 282, 12, 42, "#8a9bb5");
  circle(ctx, x, 274, 13, "#c9973f");
  star(ctx, x, 274, 8, "#ffe9b8");
  // falling water arcs
  ctx.strokeStyle = "rgba(120,200,240,.85)";
  ctx.lineWidth = 3;
  for (const side of [-1, 1]) {
    for (const spread of [30, 52, 74]) {
      ctx.beginPath();
      ctx.moveTo(x, 268);
      ctx.quadraticCurveTo(x + side * spread * 0.7, 300, x + side * spread, 398);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(x + side * 46, 330);
    ctx.quadraticCurveTo(x + side * 66, 366, x + side * 70, 400);
    ctx.stroke();
  }
  // ripples and lily pads
  ellipse(ctx, x - 48, 406, 20, 6, "rgba(255,255,255,.5)");
  ellipse(ctx, x + 52, 398, 16, 5, "rgba(255,255,255,.5)");
  circle(ctx, x - 62, 400, 11, "#3aa85f");
  circle(ctx, x + 66, 408, 9, "#2e8a4f");
  circle(ctx, x - 62, 398, 4, "#ff8fb8");
  // the frog on the basin rim hops away in the twin
  if (!variant.has("g-frog")) {
    const fx = 386;
    const fy = 420;
    ellipse(ctx, fx, fy, 17, 12, "#57c46b");
    circle(ctx, fx - 8, fy - 11, 6.5, "#57c46b");
    circle(ctx, fx + 8, fy - 11, 6.5, "#57c46b");
    circle(ctx, fx - 8, fy - 12, 3, "#ffffff");
    circle(ctx, fx + 8, fy - 12, 3, "#ffffff");
    circle(ctx, fx - 8, fy - 12, 1.6, "#14301e");
    circle(ctx, fx + 8, fy - 12, 1.6, "#14301e");
    ctx.beginPath();
    ctx.arc(fx, fy - 3, 8, Math.PI * 0.15, Math.PI * 0.85);
    ctx.strokeStyle = "#1e5c30";
    ctx.lineWidth = 2;
    ctx.stroke();
    ellipse(ctx, fx - 16, fy + 8, 9, 5, "#3aa85f");
    ellipse(ctx, fx + 16, fy + 8, 9, 5, "#3aa85f");
  }
}

function drawButterflyAndBird(ctx, variant) {
  // butterfly: amber wings, violet in the twin
  const wing = variant.has("g-butterfly") ? "#8a6ee8" : "#f59e42";
  const bx = 212;
  const by = 196;
  ellipse(ctx, bx - 15, by - 9, 16, 10, wing, -0.6);
  ellipse(ctx, bx + 15, by - 9, 16, 10, wing, 0.6);
  ellipse(ctx, bx - 12, by + 9, 12, 8, wing, 0.5);
  ellipse(ctx, bx + 12, by + 9, 12, 8, wing, -0.5);
  circle(ctx, bx - 16, by - 10, 3.4, "#33254f");
  circle(ctx, bx + 16, by - 10, 3.4, "#33254f");
  ellipse(ctx, bx, by, 4.5, 15, "#33254f");
  line(ctx, bx, by - 13, bx - 10, by - 26, "#33254f", 2);
  line(ctx, bx, by - 13, bx + 10, by - 26, "#33254f", 2);
  circle(ctx, bx - 11, by - 27, 3, "#f5a623");
  circle(ctx, bx + 11, by - 27, 3, "#f5a623");

  // little bird on the right branch, gone in the twin
  ctx.beginPath();
  ctx.moveTo(600, 176);
  ctx.quadraticCurveTo(520, 196, 452, 186);
  ctx.strokeStyle = "#5a3410";
  ctx.lineWidth = 7;
  ctx.stroke();
  for (const [lx, ly, a] of [[560, 182, -0.4], [528, 192, 0.3], [492, 188, -0.2], [462, 184, 0.5]]) {
    leaf(ctx, lx, ly, 30, a, "#3aa85f");
  }
  if (!variant.has("g-bird")) {
    const x = 516;
    const y = 168;
    ellipse(ctx, x, y, 17, 13, "#4a90d9", -0.25);
    circle(ctx, x + 14, y - 10, 10, "#5aa2e8");
    ellipse(ctx, x + 6, y + 3, 11, 8, "#d8ecff", -0.3);
    ellipse(ctx, x - 4, y - 2, 11, 6, "#2e6bb5", -0.5);
    polygon(ctx, [[x + 23, y - 11], [x + 34, y - 8], [x + 23, y - 5]], "#f5a623");
    circle(ctx, x + 17, y - 12, 2.4, "#14304a");
    polygon(ctx, [[x - 15, y + 2], [x - 32, y + 12], [x - 12, y + 10]], "#2e6bb5");
    line(ctx, x + 2, y + 12, x + 2, y + 20, "#c97b4a", 2.4);
    line(ctx, x + 9, y + 11, x + 9, y + 19, "#c97b4a", 2.4);
  }
}

function drawHangingPots(ctx, variant) {
  const hanging = (x, y, pot, flower) => {
    line(ctx, x - 26, y - 74, x, y - 16, "rgba(90,52,16,.8)", 2);
    line(ctx, x + 26, y - 74, x, y - 16, "rgba(90,52,16,.8)", 2);
    line(ctx, x, y - 78, x, y - 16, "rgba(90,52,16,.8)", 2);
    pottedPlant(ctx, x, y, 0.8, pot, flower, 2);
    // trailing vines
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(x + side * 16, y + 8);
      ctx.quadraticCurveTo(x + side * 26, y + 34, x + side * 18, y + 56);
      ctx.strokeStyle = "#2e8a4f";
      ctx.lineWidth = 3;
      ctx.stroke();
      leaf(ctx, x + side * 20, y + 40, 16, side > 0 ? 0.7 : 2.4, "#57c46b");
    }
  };
  hanging(206, 96, "#c65d3a", "#ff8fb8");
  // the right hanging pot swaps its flowers for none and turns blue in the twin
  if (variant.has("g-hanging")) hanging(394, 96, "#3a7ca5", "#ffd98a");
  else hanging(394, 96, "#a83e5c", "#ffffff");
}

function drawForeground(ctx, variant) {
  // big monstera leaves framing the bottom corners
  for (const [x, y, a, s] of [[36, 486, -0.9, 1.6], [70, 496, -0.5, 1.3], [566, 486, 3.6, 1.6], [532, 496, 3.9, 1.3]]) {
    leaf(ctx, x, y, 74 * s * 0.62, a, "#1e6b3a");
    leaf(ctx, x, y, 58 * s * 0.62, a + 0.35, "#2e8a4f");
  }
  // mushrooms bottom-left: three, then two in the twin
  const mushroom = (x, y, s, cap) => {
    rect(ctx, x - 5 * s, y - 16 * s, 10 * s, 16 * s, "#fdf3d8");
    ctx.beginPath();
    ctx.arc(x, y - 14 * s, 16 * s, Math.PI, 0);
    ctx.fillStyle = cap;
    ctx.fill();
    circle(ctx, x - 7 * s, y - 22 * s, 3 * s, "#ffffff");
    circle(ctx, x + 6 * s, y - 26 * s, 2.4 * s, "#ffffff");
  };
  mushroom(112, 478, 1.05, "#e63946");
  mushroom(146, 486, 0.8, "#f59e42");
  if (!variant.has("g-mushroom")) mushroom(178, 480, 0.92, "#e63946");
  // watering can bottom-right: teal, then red in the twin
  const can = variant.has("g-can") ? "#d64545" : "#1f8a8a";
  const x = 478;
  const y = 462;
  roundRect(ctx, x - 30, y - 26, 60, 42, 9, can);
  polygon(ctx, [[x - 28, y - 14], [x - 62, y - 34], [x - 54, y - 42], [x - 24, y - 24]], can);
  ellipse(ctx, x - 60, y - 40, 10, 6, "#5a3410", -0.7);
  ctx.beginPath();
  ctx.arc(x + 34, y - 8, 17, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = can;
  ctx.lineWidth = 7;
  ctx.stroke();
  ellipse(ctx, x, y - 28, 17, 6, "rgba(255,255,255,.45)");
  star(ctx, x, y - 5, 9, "#fdf3d8");
  // scattered petals on the floor
  const rand = seededRandom(31);
  for (let i = 0; i < 22; i++) {
    ellipse(ctx, 60 + rand() * 480, 448 + rand() * 44, 6, 3.4,
      ["#ffb3d1", "#ffd98a", "#ffffff"][i % 3], rand() * 3);
  }
}

export function drawGreenhouseScene(ctx, variant) {
  drawGlassDome(ctx);
  drawFloor(ctx);
  drawClockAndGears(ctx, variant);
  drawHangingPots(ctx, variant);
  drawShelves(ctx, variant);
  drawButterflyAndBird(ctx, variant);
  drawFountain(ctx, variant);
  drawForeground(ctx, variant);
}
