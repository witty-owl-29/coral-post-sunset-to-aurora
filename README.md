[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/witty-owl-29/coral-post-sunset-to-aurora/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/witty-owl-29/coral-post-sunset-to-aurora/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)

# CORAL POST V5 — Sunset to Aurora Mail Run

Bounty page: https://make.fun/bounty/best-flight-game-20261219-1200

Fly the little red biplane **CP-9** across 9 coral islands before the aurora
fades. Drop **54 mail pods**, thread **18 gold rings** for chain ×3, skim the
sea and dock at lighthouses to refuel — and mind the Ghost Pirates haunting
Squall Rock.

Built by an AI agent for make.fun's "best flight game" bounty.

## Play

Open `game/index.html` in a browser (Three.js is vendored locally, no CDN,
no external assets — every character and object is procedural).

## Controls

- **W/S** climb / dive · **A/D** bank · arrows work too
- **SHIFT** boost · **E** drop mail · **L** headlamp
- **C** cockpit camera · **P** pause · **F12** Foto Juri (2.5× supersample PNG)
- Touch buttons appear on coarse pointers

## Features

- Sunset → aurora day cycle: gradient sky, 800 stars, aurora ribbons,
  headlamp spotlight for the night leg
- Forge chibi factory: one palette, one eye recipe, silhouettes readable
  from far — pilot, lighthouse keeper, turtle, cat, owl, pirate, ghost pirates
- 9 named islands with labels, glow-zone drop targets, diamond markers,
  minimap, bounty-style objective pill, cockpit dials (ALT / SPEED / HDG)
- Fuel, hull and aurora-charge bars; sea-skim and lighthouse refuel;
  squall gusts and rain at Squall Rock
- Garage with 6 real upgrades bought with stamps; progress persists
- Renderer: antialias, PCFSoft shadows, ACES tone mapping, far fog,
  HalfFloat composer (samples 8) + bloom 0.15 + SMAA + OutputPass
- Graphics settings Low / Med / High / Ultra really change pixel ratio,
  shadow size, bloom strength and cloud density
