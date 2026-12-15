// input.js — mouse and keyboard wiring for the twin panels.

export function panelClickPosition(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * canvas.width,
    y: ((event.clientY - rect.top) / rect.height) * canvas.height,
  };
}

// Nearest unfound difference within its radius, or null for a miss.
export function differenceAtPoint(level, foundIds, x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const diff of level.differences) {
    if (foundIds.has(diff.id)) continue;
    const distance = Math.hypot(diff.x - x, diff.y - y);
    if (distance <= diff.r && distance < bestDistance) {
      best = diff;
      bestDistance = distance;
    }
  }
  return best;
}

export function bindPanelClicks(leftCanvas, rightCanvas, onPanelClick) {
  leftCanvas.addEventListener("click", (event) => {
    const pos = panelClickPosition(leftCanvas, event);
    onPanelClick("left", pos.x, pos.y);
  });
  rightCanvas.addEventListener("click", (event) => {
    const pos = panelClickPosition(rightCanvas, event);
    onPanelClick("right", pos.x, pos.y);
  });
}

export function bindKeyboard(onKey) {
  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (key === "h") onKey("hint");
    else if (key === "r") onKey("restart");
    else if (key === "1" || key === "2" || key === "3") onKey(`level-${key}`);
    else if (key === "n" || key === "enter") onKey("next");
  });
}
