# Ember Winds on ae3d: progress

Game: `../games/balloon`. Program: `src/balloon/main.ae` -> `build/balloon`. Debug variables: `BALLOON_*` (see `balloon.debug`); demos `BALLOON_DEMO=n`.

## Phases
1. Read and list: done.
2. Rules, headless: done (rules, course with all beats and the drift, sim with every hazard, pilot).
3. The place: first shots on both renderers (floor, three cliff layers, cloud deck).
4. The player: balloon (lathe envelope, gored print per skin, burner flame on the engine's fire).
5. Hazards drawn: first pass in `balloon.stage`.
6. Chrome and campaign: HUD, title, canyon select, hangar, result (first pass).
7. Sound: voices written, unheard.
8. Demos: table of 16, tests not yet written.

## Not yet
Tests (tests/balloon empty), look polish, frame rates, gaps notes.

## Kit wishes
- balloon.figs is a copy of neon.figs with extra shapes (slab, flame, puff): a shared kit.figs.
