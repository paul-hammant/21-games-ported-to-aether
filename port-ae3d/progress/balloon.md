# Ember Winds on ae3d: progress

Game: `../games/balloon` (7,555 lines of three.js). Program: `src/balloon/main.ae` -> `build/balloon`. Debug variables `BALLOON_*` (see `balloon.debug`); 16 demos (`BALLOON_DEMO=n`, `./demo.sh balloon n`).

## Phases
1. Read and list: done.
2. Rules, headless: done. `rules` (26 canyons as a builder, 7 lights, 6 balloons, ranks, 13 bounties), `course` (floor, every beat, per-canyon openers, THE DRIFT's legs), `sim` (flight, heat, every hazard, INFLAME, bounties, win/lose, the drift's door), `pilot` (rules-made player).
3. The place: done, looked at on both renderers (valley floor mesh, three cliff layers, engine sky and cloud deck, fill lights).
4. The player: done (lathe envelope with a gored print per paint job, wicker basket, burner on the engine's fire with its own light).
5. Everything that moves: drawn (stone with ink margin, boulders, embers, gates, mills, geysers, wisps, crows, kilns and fireballs, devils, wind zones, lanterns, cinders, arcs, crushes, hounds, maws, siphons, the lake, the backdraft, the beacon).
6. Chrome and campaign: done (HUD dock with live rank ladder, bounties, chain, INFLAME, warnings; title, canyon select, hangar, pause, result card; saves through kit.campaign, slot 26 the Drift's best distance).
7. Sound: voices and a music bed written, never listened to.
8. Demos: 16; shots in shots/balloon.

## Suites (tests/balloon): rules 11, course 9, sim 33, world 9 = 62 cases
Run `./run_tests.sh balloon`. Mutated and seen to fail: gate pay, inflame doubling, aegis spend, pillar air rule, rank thresholds, stage window, wall layers.

## Deviations
- Stars cap at three (the original's `1 + bounties` reached four); the all-bounties bonus needs all three.
- Canyons 18 and 19 (hand-laid openers) continue into their beat mix after the lesson.
- The ink outline is an ink slab behind each stone (outline API is Vulkan-only).
- The lens is the original's 46 degrees, passed straight to the engine (vertical); the balloon is big in frame because the original's envelope is 7.4 m across against a 26 m corridor.
- The sky is the engine's hour sky, not the painted gradients; the grade is the engine's.
- Particle colours: one kind per colour.

## Not done / not verified
- No person has played or listened to it; balance (INFLAME's numbers, ranks) is the original's, unflown.
- The pilot flies canyons 1 to 5, 9 and a few more but dies on the harder ones (so demos on those canyons start mid-canyon and are shots, not wins); a predictive pilot would fix it.
- Frame rates not measured; `coverage.sh` not run; not every demo shot looked at (looked at: first, stone arches, mills, INFLAME, the maw, canyon select).
- Missing against the original: foreground butte band, near boulder field, snags, floor ripples, screen-edge vignettes for the maw and the backdraft, the touch controls (dropped), the start screen's key-cap row.
- Canyon-select card names clip slightly at 128 pt.

## Kit wishes
- `balloon.figs` is neon.figs with three more shapes (slab, flame, puff): a shared `kit.figs`.
- A builder for a hazard's beat table (`course.beat`) like Rapids' course.
