# 🏮 TWELVE LANTERNS — a night-festival spot-the-difference atlas

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounties/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/sichyo03/makefun-twelve-lanterns-20261216/rank.svg)](https://make.fun/bounties/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/sichyo03/makefun-twelve-lanterns-20261216/reward.svg)](https://make.fun/bounties/best-spot-the-difference-game-20261216-0400)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

**12 hand-painted festival scenes. 144 hidden differences. Two huge pictures side by side — ORIGINAL vs CHANGED — and a draining lantern timer.**

Every scene is painted live on canvas from a seed, so both panels are identical except for the differences themselves: a teal lantern turned gold, a cat that vanished, a sign whose number changed, a puppet that flipped, a sailboat that moved house. The scenes are deliberately lush — hundreds of lanterns, windows, books, fish, fireflies and festival-goers — so each difference is fair to find when you compare, yet camouflaged by the celebration around it.

## The atlas (difficulty ramp: 8 → 18 differences)

| # | Scene | Differences | What's in it |
|---|-------|-------------|--------------|
| 1 | Lantern Harbor | 8 | lighthouse beam, sailboat fleet, floating lanterns |
| 2 | Clockwork Greenhouse | 9 | brass gears, glass dome, orchid shelves |
| 3 | Moonlit Bakery Street | 10 | glowing bread windows, café umbrellas, roof cats |
| 4 | Coral Observatory | 10 | underwater dome, telescope, jellyfish, fish schools |
| 5 | Rainy Book Market | 11 | striped stalls, a thousand spines, puddle reflections |
| 6 | Rooftop Garden | 11 | tomato vines, pergola, city skyline of windows |
| 7 | Night Train Platform | 12 | the 23:58 to Moon Bay, departure board, luggage |
| 8 | Puppet Theatre | 12 | velvet curtains, castle backdrop, string puppets |
| 9 | Snowy Clock Square | 13 | clock tower, ice rink, bauble pines, falling snow |
| 10 | Desert Caravan Camp | 14 | spice tents, camels, oasis, milky way |
| 11 | Firefly Forest Shrine | 16 | torii gate, stone lanterns, 150 fireflies |
| 12 | Grand Festival Finale | 18 | ferris wheel, pagoda, fireworks, lantern canopy |

**Total: 144 differences** (8+9+10+10+11+11+12+12+13+14+16+18), each one named — every find announces itself ("✓ Found: the shadow-grey cat vanished").

## How to play

- **Click either picture** to mark a difference. Found changes get a glowing ring + check on **both** panels, a sparkle burst and floating points.
- **HUD, always visible:** FOUND n/m, LEFT n, streak flame (×1–×5 multiplier), score, scene name, a 12-scene progress strip, and a big draining timer bar with seconds.
- **Wrong click:** −3 seconds, red shake, streak reset.
- **Hint (−5s):** lights the quarter of both panels where a difference hides.
- **Modes:** 🏮 Campaign (clear all 12) · 🌙 Relaxed (no timer) · ⚡ Blitz (half the time, double the points).
- **Win overlay:** 1–3 stars, time bonus, next scene. Run out of time and the missed differences are ringed in pink so you can study them.
- **Keyboard:** arrows move the crosshair, Enter marks, Tab switches panel, H hint, P pause.
- WebAudio synth chimes (pentatonic, rising with your streak), best score in `localStorage`.

## Run it

Open `game/index.html` in any desktop browser — no build, no network, no dependencies. Screenshot staging: `game/index.html?shot=cover|hint|late|win`.

Hand-in program (Node 22+): `MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` + `screenshots/` to `out/` and writes `dossier.json` via the vendored make.fun library.

## Source layout (one clear job per file)

- `game/index.html` — page structure: HUD, two panels, controls
- `game/style.css` — presentation: huge panels, giant counters, timer bar
- `game/paint-kit.js` — shared painting vocabulary (lanterns, houses, crowds, hero objects…)
- `game/scenes-a.js` — scenes 1–4 painters
- `game/scenes-b.js` — scenes 5–8 painters
- `game/scenes-c.js` — scenes 9–12 painters
- `game/diff-engine.js` — difference placement, alterations, naming, hit-testing
- `game/audio.js` — WebAudio synth sound
- `game/game.js` — play loop: state, input, feedback, hints, overlays, shot staging
- `main.ts` — hand-in program; `vendor/makefun-game.ts` — make.fun library (unchanged)

## License

MIT — see [LICENSE](LICENSE).

---

Built for the [make.fun spot-the-difference bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400). Join make.fun with referral code `p3gwn12d`: https://make.fun/?ref=p3gwn12d
