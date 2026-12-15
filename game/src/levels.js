// levels.js — the three twin paintings and every hidden difference.
// x/y/r are in the 600 x 500 panel space; a click inside r counts as a find.

import { drawHarborScene } from "./scene-harbor.js";
import { drawGreenhouseScene } from "./scene-greenhouse.js";
import { drawMarketScene } from "./scene-market.js";

export const LEVELS = [
  {
    id: "harbor",
    name: "Lantern Harbor",
    tagline: "Dusk over the little port — the twin painter has been busy.",
    timeLimit: 180,
    drawScene: drawHarborScene,
    differences: [
      { id: "h-moon", x: 505, y: 72, r: 44, kind: "shape", label: "The crescent moon became full" },
      { id: "h-gull", x: 308, y: 82, r: 38, kind: "missing", label: "A seagull flew away" },
      { id: "h-lighthouse", x: 95, y: 228, r: 42, kind: "colour", label: "The lighthouse stripes turned teal" },
      { id: "h-flag", x: 324, y: 204, r: 32, kind: "colour", label: "The rooftop pennant turned blue" },
      { id: "h-lantern", x: 330, y: 222, r: 38, kind: "colour", label: "The middle lantern turned green" },
      { id: "h-window", x: 450, y: 271, r: 34, kind: "missing", label: "An upstairs window went dark" },
      { id: "h-sail", x: 262, y: 376, r: 40, kind: "missing", label: "The gold star left the sail" },
      { id: "h-cat", x: 524, y: 450, r: 40, kind: "missing", label: "The harbor cat wandered off" },
    ],
  },
  {
    id: "greenhouse",
    name: "Clockwork Greenhouse",
    tagline: "Brass gears, warm glass, and nine quiet changes.",
    timeLimit: 165,
    drawScene: drawGreenhouseScene,
    differences: [
      { id: "g-clock", x: 300, y: 112, r: 58, kind: "moved", label: "The great clock tells a new time" },
      { id: "g-gear", x: 492, y: 104, r: 46, kind: "colour", label: "A copper gear turned teal" },
      { id: "g-hanging", x: 394, y: 80, r: 46, kind: "colour", label: "The hanging pot changed colour" },
      { id: "g-butterfly", x: 212, y: 196, r: 42, kind: "colour", label: "The butterfly's wings turned violet" },
      { id: "g-bird", x: 516, y: 168, r: 42, kind: "missing", label: "The little blue bird flew off" },
      { id: "g-flowers", x: 66, y: 178, r: 42, kind: "count", label: "A pink bloom is missing" },
      { id: "g-frog", x: 386, y: 418, r: 40, kind: "missing", label: "The fountain frog hopped away" },
      { id: "g-mushroom", x: 178, y: 462, r: 36, kind: "count", label: "One mushroom was picked" },
      { id: "g-can", x: 478, y: 450, r: 48, kind: "colour", label: "The watering can turned red" },
    ],
  },
  {
    id: "market",
    name: "Moonlit Night Market",
    tagline: "Ten changes hide among the lanterns and stalls.",
    timeLimit: 150,
    drawScene: drawMarketScene,
    differences: [
      { id: "m-flag", x: 153, y: 102, r: 36, kind: "colour", label: "A bunting flag changed colour" },
      { id: "m-lantern", x: 488, y: 150, r: 42, kind: "missing", label: "The violet lantern is gone" },
      { id: "m-awning", x: 306, y: 218, r: 46, kind: "colour", label: "The middle awning turned purple" },
      { id: "m-sign", x: 306, y: 275, r: 38, kind: "shape", label: "The star sign became a moon" },
      { id: "m-jar", x: 120, y: 314, r: 36, kind: "colour", label: "A glowing jar turned blue" },
      { id: "m-skewer", x: 363, y: 328, r: 40, kind: "count", label: "Someone ate a skewer" },
      { id: "m-fruit", x: 496, y: 278, r: 32, kind: "colour", label: "The top apple turned green" },
      { id: "m-teapot", x: 110, y: 436, r: 42, kind: "colour", label: "The teapot turned pink" },
      { id: "m-firefly", x: 322, y: 466, r: 32, kind: "colour", label: "A firefly glows pink" },
      { id: "m-cat", x: 520, y: 480, r: 42, kind: "missing", label: "The sleeping cat woke and left" },
    ],
  },
];

export function differenceKindSummary(level) {
  const counts = {};
  for (const diff of level.differences) counts[diff.kind] = (counts[diff.kind] || 0) + 1;
  return counts;
}
