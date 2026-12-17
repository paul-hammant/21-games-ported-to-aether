# Dive on ae3d: progress

Game: `../games/dive` (3,885 lines of three.js; design target NOTES.md).
Program: `src/dive/main.ae` -> `build/dive`. Debug variables: `DIVE_*`.

## Phases

1. Read and list: done.
2. Rules, headless: done. `dive.rules`, `dive.column`, `dive.sim`, `dive.rig`, `dive.save`, `dive.land`.
3. The place: done. Painted fields, terrain to a range, biome light by the engine's sky palette, haze by altitude.
4. The player: done. The kid, scarf, jet, canopy, rig, pointer aim, WASD, demos.
5. Everything that moves: done. Gates (shutter, pulse, link), coins, updrafts, dash pads, cores, crows, storms, gusts, whirlwinds, drones, lasers, mines, pad, landing reticle.
6. Chrome and campaign: done. HUD, title, drops list with stars/medals, suits, pause, settings, result card, saves.
7. Sound: done (synth voices; hidden runs use headless audio). Not listened to.
8. Demos, coverage, polish: 26 demos; shots on both renderers in shots/dive. Coverage run and frame rates not done.

Suites (tests/dive): rules 55, column 22, sim 61, rig 13, save 14, land 8, world 27 = 200 cases, each mutated once to see it fail.

## Deviations from the original (on purpose)

- A drop spreads the table's count of coins, updrafts, dash pads, mines,
  whirlwinds, drones, lasers and cores over its whole column. The original's
  per-chunk formula gave a 59-gate Vortex Alley one whirlwind where its table
  says nine (and First Fall two coin groups where its first objective asks for
  five coins). Crows, storms and gusts are the table's count, as in the original.
  Timed modes keep the original's per-chunk share.
- A whirlwind pulls the player toward it (the original's sign pushed him away,
  against its own notes: "whirlwinds suck you in").

- D steers to the screen's right (the original's D went left: right on screen is -x down this column).
- Storms and crows are not hidden at 95 m / 62 m from the lens; storms hide inside 40 m, a crow shows only its ring inside 62 m.

## Not verified

No person has played or listened to it. No real mouse run (hidden runs have no pointer; demos pilot). Weather (rain/snow) not drawn. Night and dusk looks only roughly tuned. Gate shutter/pulse/link seen only through tests, not shots. No coverage.sh run, no fps measurement.

## Kit wishes

(none yet)
