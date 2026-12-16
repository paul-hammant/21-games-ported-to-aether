# Dive on ae3d: progress

Game: `../games/dive` (3,885 lines of three.js; design target NOTES.md).
Program: `src/dive/main.ae` -> `build/dive`. Debug variables: `DIVE_*`.

## Phases (PORTING_PLAN.md)

1. Read and list: done (this file).
2. Rules, headless: `dive.rules`, `dive.column`, `dive.sim`; suites `tests/dive/test_rules.ae`, `test_column.ae`, `test_sim.ae`.
3. The place (sky, ground, ridges, clouds, the look): not started.
4. The player (hero, camera rig, controls, one drop played by a demo): not started.
5. Everything that moves (every hazard and pickup drawn): not started.
6. Chrome and campaign (HUD, menus, level select, stars, saves, suits): not started.
7. Sound: not started.
8. Demos, coverage, polish: not started.

## Deviations from the original (on purpose)

- A drop spreads the table's count of coins, updrafts, dash pads, mines,
  whirlwinds, drones, lasers and cores over its whole column. The original's
  per-chunk formula gave a 59-gate Vortex Alley one whirlwind where its table
  says nine (and First Fall two coin groups where its first objective asks for
  five coins). Crows, storms and gusts are the table's count, as in the original.
  Timed modes keep the original's per-chunk share.
- A whirlwind pulls the player toward it (the original's sign pushed him away,
  against its own notes: "whirlwinds suck you in").

## Kit wishes

(none yet)
