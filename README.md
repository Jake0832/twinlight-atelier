# Twinlight Atelier — Spot the Difference

[![competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Jake0832/twinlight-atelier/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Jake0832/twinlight-atelier/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Bounty: https://make.fun/bounty/best-spot-the-difference-game-20261215-0400

Two twin paintings hang side by side in the atelier — the ORIGINAL and
THE TWIN. Someone repainted the twin in the night: a crescent moon grew
full, the harbour cat wandered off, a lighthouse stripe changed colour.
Find every difference before the gallery clock runs out.

## How to play

- **Click a difference on either painting.** Both panels get ringed with
  a green marker and a check badge, with a chime that climbs in pitch
  as your found count grows.
- **Wrong clicks** shake the panel, stamp a red cross and cost 5 seconds.
- **Hint (H)** pulses a gold ring around one unfound difference, at a
  cost of 8 seconds and a 15-second cooldown.
- Three scenes of rising difficulty: **Lantern Harbor** (8 differences,
  3:00), **Clockwork Greenhouse** (9, 2:45) and **Moonlit Night Market**
  (10, 2:30). Differences hide as missing objects, colour swaps, shape
  changes and counts that are one short.
- The HUD always shows FOUND x/N, a big REMAINING counter, mistakes and
  a time bar that drains from green to red. Clear a scene for a star
  rating based on time, accuracy and hints used.
- Keys: **1–3** pick a scene, **H** hint, **R** restart, **N** next scene.

Everything is hand-drawn on canvas in code — no libraries, no network,
no image or font assets; sound is synthesized with WebAudio.

## Layout

- `game/` — the static game (`index.html` plus `src/*.js` split by job:
  levels, three scene painters, render, input, audio, draw helpers)
- `screenshots/` — four real renders, cover first
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to the
  output and writes `dossier.json` with the vendored make.fun library

MIT licensed.
