// scene-harbor.js — Scene 1: Lantern Harbor at dusk.
// `variant` is the set of difference ids applied to this panel (empty = original).

import {
  circle, ellipse, rect, roundRect, line, polygon, star,
  glowDot, seededRandom, skyGradient, hangingLantern, stringLights, windowPane,
} from "./draw-helpers.js";

function drawStarsAndMoon(ctx, variant) {
  const rand = seededRandom(42);
  for (let i = 0; i < 90; i++) {
    const x = rand() * 600;
    const y = rand() * 210;
    const r = 0.8 + rand() * 1.6;
    circle(ctx, x, y, r, `rgba(255,246,214,${0.35 + rand() * 0.6})`);
  }
  // The moon: a crescent in the original, full in the twin.
  glowDot(ctx, 505, 72, 30, "#fff3c4", "rgba(255,230,160,.4)");
  circle(ctx, 505, 72, 30, "#ffeeb8");
  if (!variant.has("h-moon")) {
    circle(ctx, 522, 60, 26, "#3d2c63");
  } else {
    circle(ctx, 494, 62, 6, "#e8d194");
    circle(ctx, 514, 84, 4.5, "#e8d194");
    circle(ctx, 518, 58, 3.5, "#e8d194");
  }
}

function drawCloudsAndGulls(ctx, variant) {
  ctx.fillStyle = "rgba(88,62,120,.85)";
  for (const [x, y, s] of [[120, 66, 1], [300, 44, 0.8], [420, 108, 0.7], [180, 118, 0.6]]) {
    ellipse(ctx, x, y, 52 * s, 15 * s, "rgba(88,62,120,.85)");
    ellipse(ctx, x + 30 * s, y + 5 * s, 38 * s, 12 * s, "rgba(88,62,120,.85)");
    ellipse(ctx, x - 34 * s, y + 6 * s, 34 * s, 11 * s, "rgba(88,62,120,.85)");
  }
  const gull = (x, y, s) => {
    ctx.beginPath();
    ctx.arc(x - 11 * s, y, 11 * s, Math.PI * 1.15, Math.PI * 1.95);
    ctx.arc(x + 11 * s, y, 11 * s, Math.PI * 1.05, Math.PI * 1.85);
    ctx.strokeStyle = "#f4e9ff";
    ctx.lineWidth = 2.6 * s;
    ctx.stroke();
  };
  gull(215, 92, 1);
  gull(258, 118, 0.75);
  if (!variant.has("h-gull")) gull(308, 82, 1.1); // this gull vanishes in the twin
  gull(365, 128, 0.65);
}

function drawMountains(ctx) {
  polygon(ctx, [[0, 300], [70, 205], [150, 262], [235, 188], [330, 268], [420, 210], [505, 272], [600, 222], [600, 340], [0, 340]], "#46306e");
  polygon(ctx, [[235, 188], [258, 214], [240, 208], [228, 220], [214, 210]], "#e8ddff");
  polygon(ctx, [[70, 205], [88, 226], [72, 220], [58, 230]], "#d9c8ff");
}

function drawLighthouse(ctx, variant) {
  const stripe = variant.has("h-lighthouse") ? "#1f8a8a" : "#d64545";
  // rocky point
  polygon(ctx, [[18, 352], [52, 316], [128, 312], [162, 352]], "#2c2145");
  // tower with bands
  const bands = ["#f6ecd7", stripe, "#f6ecd7", stripe, "#f6ecd7", stripe];
  bands.forEach((color, i) => {
    const y = 168 + i * 26;
    const inset = i * 1.6;
    polygon(ctx, [[72 + inset, y], [118 - inset, y], [120 - inset, y + 26], [70 + inset, y + 26]], color);
  });
  rect(ctx, 64, 160, 62, 10, "#33254f");
  // lamp room
  rect(ctx, 80, 132, 30, 28, "#ffd98a");
  line(ctx, 95, 132, 95, 160, "#33254f", 3);
  polygon(ctx, [[74, 132], [116, 132], [95, 108]], "#33254f");
  circle(ctx, 95, 104, 5, "#ffd98a");
  glowDot(ctx, 95, 146, 12, "#fff3c4", "rgba(255,205,100,.55)");
  // light beam sweeping right
  const beam = ctx.createLinearGradient(110, 146, 420, 210);
  beam.addColorStop(0, "rgba(255,225,150,.34)");
  beam.addColorStop(1, "rgba(255,225,150,0)");
  ctx.fillStyle = beam;
  polygon(ctx, [[110, 136], [430, 196], [430, 252], [110, 158]], null);
  ctx.fill();
  // door + tiny window
  roundRect(ctx, 86, 292, 18, 34, 8, "#4a2c14");
  windowPane(ctx, 88, 232, 14, 18, true);
}

function drawHouse(ctx, x, w, h, wall, roof, litWindows, variant, tag) {
  const baseY = 348;
  rect(ctx, x, baseY - h, w, h, wall);
  polygon(ctx, [[x - 8, baseY - h], [x + w + 8, baseY - h], [x + w / 2, baseY - h - 34]], roof);
  rect(ctx, x + w - 20, baseY - h - 30, 12, 24, "#6b4a3a"); // chimney
  ellipse(ctx, x + w - 14, baseY - h - 40, 8, 6, "rgba(230,220,255,.5)");
  ellipse(ctx, x + w - 8, baseY - h - 54, 11, 8, "rgba(230,220,255,.35)");
  const cols = Math.max(2, Math.floor(w / 34));
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < 2; r++) {
      const wx = x + 12 + c * ((w - 24) / Math.max(cols - 1, 1)) - 8;
      const wy = baseY - h + 16 + r * 38;
      let lit = litWindows.includes(c * 2 + r);
      if (tag === "window-house" && c === 1 && r === 0 && variant.has("h-window")) lit = false;
      windowPane(ctx, wx, wy, 16, 22, lit);
    }
  }
  roundRect(ctx, x + w / 2 - 10, baseY - 36, 20, 36, 6, "#4a2c14");
  circle(ctx, x + w / 2 + 5, baseY - 18, 2.4, "#ffd98a");
}

function drawHouses(ctx, variant) {
  drawHouse(ctx, 168, 86, 96, "#7a4a63", "#3c2a55", [0, 2, 3], variant, "a");
  drawHouse(ctx, 262, 96, 118, "#5d5a8a", "#2e2450", [1, 2, 4, 5], variant, "b");
  // the house whose upstairs window goes dark in the twin (diff h-window)
  drawHouse(ctx, 366, 96, 104, "#8a5a44", "#46306e", [0, 2, 3, 5], variant, "window-house");
  drawHouse(ctx, 470, 104, 88, "#4f6e7a", "#2c3e55", [0, 1, 4], variant, "d");
  // flag on the tallest house: red pennant, blue in the twin
  line(ctx, 310, 230, 310, 196, "#2c2145", 3);
  const flagColor = variant.has("h-flag") ? "#3a86ff" : "#e63946";
  polygon(ctx, [[310, 196], [338, 203], [310, 211]], flagColor);
}

function drawWater(ctx) {
  const grad = ctx.createLinearGradient(0, 348, 0, 500);
  grad.addColorStop(0, "#3b3a75");
  grad.addColorStop(0.4, "#2b2f63");
  grad.addColorStop(1, "#1a1e4a");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 348, 600, 152);
  const rand = seededRandom(99);
  for (let i = 0; i < 70; i++) {
    const x = rand() * 590;
    const y = 356 + rand() * 130;
    const len = 10 + rand() * 34;
    const warm = rand() > 0.55;
    line(ctx, x, y, x + len, y, warm ? "rgba(255,205,120,.5)" : "rgba(160,190,255,.4)", 2.2);
  }
  // moon glitter path
  for (let i = 0; i < 16; i++) {
    const y = 358 + i * 8.5;
    const w = 14 + rand() * 40;
    line(ctx, 505 - w / 2 + (rand() - 0.5) * 16, y, 505 + w / 2, y, "rgba(255,238,184,.55)", 2.6);
  }
}

function drawSailboat(ctx, variant) {
  const x = 238;
  const y = 428;
  ellipse(ctx, x, y + 26, 78, 10, "rgba(10,10,40,.45)");
  // mast + rigging
  line(ctx, x, y - 118, x, y + 8, "#4a2c14", 5);
  line(ctx, x, y - 118, x - 62, y + 4, "rgba(240,230,255,.6)", 1.6);
  line(ctx, x, y - 118, x + 66, y + 4, "rgba(240,230,255,.6)", 1.6);
  // main sail: cream with a gold star; the star is gone in the twin
  polygon(ctx, [[x + 5, y - 114], [x + 5, y - 6], [x + 64, y - 6]], "#fdf3d8");
  ctx.strokeStyle = "#d9b878";
  ctx.lineWidth = 2;
  ctx.stroke();
  if (!variant.has("h-sail")) star(ctx, x + 24, y - 52, 15, "#f5a623");
  // jib sail with stripes
  polygon(ctx, [[x - 5, y - 108], [x - 5, y - 6], [x - 58, y - 6]], "#f6d9e0");
  line(ctx, x - 5, y - 78, x - 40, y - 44, "#e88bb0", 6);
  line(ctx, x - 5, y - 48, x - 50, y - 22, "#e88bb0", 6);
  // hull
  polygon(ctx, [[x - 70, y], [x + 74, y], [x + 52, y + 28], [x - 46, y + 28]], "#8a4a2a");
  rect(ctx, x - 70, y - 6, 144, 9, "#c97b4a");
  circle(ctx, x - 34, y + 13, 6, "#ffd98a");
  circle(ctx, x, y + 15, 6, "#ffd98a");
  circle(ctx, x + 34, y + 13, 6, "#ffd98a");
  // pennant on the mast
  polygon(ctx, [[x, y - 118], [x + 26, y - 112], [x, y - 105]], "#57d98d");
}

function drawRowboatAndBuoys(ctx) {
  const x = 452;
  const y = 446;
  ellipse(ctx, x, y + 18, 58, 8, "rgba(10,10,40,.45)");
  polygon(ctx, [[x - 56, y], [x + 58, y], [x + 40, y + 22], [x - 38, y + 22]], "#2e7d6b");
  rect(ctx, x - 56, y - 5, 114, 8, "#57b8a0");
  line(ctx, x + 8, y - 2, x + 52, y - 26, "#8a5a24", 4); // oar
  ellipse(ctx, x + 58, y - 29, 10, 5, "#c97b4a", -0.6);
  roundRect(ctx, x - 34, y - 18, 30, 16, 3, "#b97e26"); // crate of fish
  ellipse(ctx, x - 26, y - 19, 9, 4, "#bcd8ff", -0.3);
  ellipse(ctx, x - 12, y - 20, 9, 4, "#8fb8e8", 0.25);
  // buoys
  for (const [bx, by, color] of [[96, 436, "#e63946"], [352, 472, "#f5a623"], [556, 402, "#e63946"]]) {
    ellipse(ctx, bx, by + 8, 14, 4, "rgba(10,10,40,.4)");
    polygon(ctx, [[bx - 9, by + 8], [bx + 9, by + 8], [bx + 4, by - 12], [bx - 4, by - 12]], color);
    rect(ctx, bx - 7, by - 2, 14, 5, "#fdf3d8");
    glowDot(ctx, bx, by - 16, 3.5, "#ffe9b8", "rgba(255,205,100,.5)");
  }
}

function drawDockAndCat(ctx, variant) {
  // foreground dock planks
  rect(ctx, 0, 472, 600, 28, "#5a3a1e");
  for (let x = 0; x < 600; x += 46) line(ctx, x, 472, x, 500, "#3f2812", 3);
  line(ctx, 0, 472, 600, 472, "#8a5a24", 4);
  // crates and barrels on the left of the dock
  roundRect(ctx, 22, 434, 44, 40, 3, "#a06a30");
  line(ctx, 22, 454, 66, 454, "#6e4718", 3);
  line(ctx, 22, 434, 66, 474, "#6e4718", 2);
  roundRect(ctx, 72, 446, 36, 28, 3, "#b97e26");
  ellipse(ctx, 128, 452, 17, 22, "#7a4a24");
  line(ctx, 111, 440, 145, 440, "#4a2c14", 3);
  line(ctx, 111, 464, 145, 464, "#4a2c14", 3);
  // the harbor cat sits here in the original only
  if (!variant.has("h-cat")) {
    const x = 524;
    const y = 462;
    ellipse(ctx, x, y, 17, 13, "#5a4378");
    circle(ctx, x + 2, y - 17, 11, "#5a4378");
    polygon(ctx, [[x - 7, y - 24], [x - 4, y - 34], [x + 1, y - 26]], "#5a4378");
    polygon(ctx, [[x + 5, y - 26], [x + 11, y - 34], [x + 13, y - 23]], "#5a4378");
    ellipse(ctx, x + 3, y + 3, 9, 8, "#7a5f9e");
    circle(ctx, x - 2, y - 18, 1.8, "#ffd98a");
    circle(ctx, x + 6, y - 18, 1.8, "#ffd98a");
    ctx.beginPath();
    ctx.arc(x - 18, y + 4, 13, Math.PI * 0.9, Math.PI * 1.9);
    ctx.strokeStyle = "#5a4378";
    ctx.lineWidth = 5;
    ctx.stroke();
  } else {
    // a coil of rope where the cat sat
    ctx.strokeStyle = "#c9a86a";
    ctx.lineWidth = 4;
    for (const r of [15, 10, 5]) {
      ctx.beginPath();
      ctx.ellipse(524, 466, r, r * 0.45, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

function drawLanternRow(ctx, variant) {
  stringLights(ctx, 118, 150, 300, 196, 26, 9, ["#ffd98a", "#ff9e7d", "#8df0b2", "#bcd8ff"], 11);
  stringLights(ctx, 300, 196, 560, 168, 30, 11, ["#ffd98a", "#ffb3d1", "#8df0b2"], 23);
  // three big hanging lanterns; the middle one turns green in the twin
  hangingLantern(ctx, 196, 196, "#e63946", "#ffe9b8", 0.95);
  const middle = variant.has("h-lantern") ? "#2eaa6b" : "#f5a623";
  hangingLantern(ctx, 330, 222, middle, "#fff3c4", 1.05);
  hangingLantern(ctx, 468, 196, "#7b5ea7", "#ffe9b8", 0.95);
}

export function drawHarborScene(ctx, variant) {
  skyGradient(ctx, [[0, "#2c1e52"], [0.45, "#5a3572"], [0.72, "#c65d63"], [0.86, "#f2a65a"], [1, "#f7c873"]], 360);
  drawStarsAndMoon(ctx, variant);
  drawCloudsAndGulls(ctx, variant);
  drawMountains(ctx);
  drawLighthouse(ctx, variant);
  drawHouses(ctx, variant);
  drawWater(ctx);
  drawSailboat(ctx, variant);
  drawRowboatAndBuoys(ctx);
  drawLanternRow(ctx, variant);
  drawDockAndCat(ctx, variant);
}
