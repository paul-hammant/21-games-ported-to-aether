# Rapids on ae3d: progress

Game: `../games/rapids` (4,667 lines of three.js; design target NOTES.md).
Program: `src/rapids/main.ae` -> `build/rapids`. Debug variables: `RAPIDS_*` (see `rapids.debug`); 14 demos (`RAPIDS_DEMO=n`, `rapids.demos`, `./demo.sh rapids n`).

## Phases

1. Read and list: done (the tables below).
2. Rules, headless: done. `rapids.rules` (23 rivers as a builder, Gauntlet, Hot Seat, skins, scoring), `rapids.course` (the river's centreline and every set piece placed from a seed), `rapids.sim` (the raft's run and every hazard), `rapids.pilot` (a rules-made player).
3. The place: done. The engine's water carried under the raft with ripples and Kelvin wakes; the canyon banks as one mesh down the whole course (profile of 15 points, canyon height by z, painted strata picture); five lights (dawn, day, night, storm with the engine's rain, sunset) by the engine's own sky hour, overcast, fog, bloom.
4. The player: done. The raft in seven paint jobs (torus tubes, rope, crew, swinging paddles), the chase lens (`rapids.rig`), A / D alternating strokes with held-key repeat, Space to hop.
5. Everything that moves: done. Gates with banners numbered in world text, rocks with foam trains, logs, drifting logs with orange markers, kickers and their star arcs, crates, whirlpools, current pads, slipstream lanes, cross-currents, time gems, spike reefs, the narrows' rock walls, leaping salmon, the rockslide boulder, strainers (log walls), eddies, drops (ledge and fall), geysers with their plumes, flecks of foam racing downstream.
6. Chrome and campaign: done. HUD (plate, chain, progress line with gate ticks, boost tube with tier and the A / D rhythm, mash, trick meter, rockslide band, bank warning), title, river select (23 + Gauntlet + Hot Seat), raft shed, pause, result card itemised; saves through kit.campaign (stars, best score, Gauntlet distance, Hot Seat).
7. Sound: done (kit.sfx voices: paddle, splash, hop, gate, tick, boost, hit, whirl, geyser, rim, win, fail, ui, thunder, and a music bed: 126 bpm kick, hat, bass and a minor-pentatonic lead, quickening with the raft's speed). Not listened to.
8. Demos, coverage, polish: 14 demos; shots on both renderers in shots/rapids. coverage.sh not run; frame rate not measured.

## Suites (tests/rapids): rules 13, course 9, sim 48, rig 7, world 15, demos 6, ghost 3 = 101 cases

Run with `./run_tests.sh rapids`. Mutated and seen to fail (ghost: the fastest-kept comparison and the won-only guard): gate perfect radius, hull loss, end-of-run hull bonus, chain multiplier, strainer clear height, stage window, mash count, lens lift height and air cap, geyser spacing, room check in the course.

## What is in, against NOTES.md

All 23 rivers (their tables as the original), the Gauntlet (gates refill the clock, the current quickens, graduating hazards by run) and Hot Seat (60 s, target 2000 and rising, 3 star bars), the alternating-stroke boost chain, x1 to x5 multiplier, PERFECT gates, air tricks (FRONT/BACK/DOUBLE/TRIPLE, 160 x n squared, sloppy landing), kickers through star tokens, crates (repair or 250), time gems, slipstream lanes, cross-currents, near-miss rocks, log hops, salmon (-2 s), the rockslide (+300), whirlpools that capsize with the mash to right the raft, spike reefs, banks that spring you back, 3 hull hearts, geysers on a breath (+150, thrown up, the scalded rim), the narrows (+220), strainers (+190), eddies (+160), drops (+320), 1 to 3 stars, 7 paint jobs unlocked by stars (0/4/10/18/28/40/54), `RAPIDS_ALL=1` as `#all`.

## Deviations from the original (on purpose)

- A hop reaches 1.37 m and is over 0.5 m for 0.67 s. The original's log zone (6 m of river, hull under 0.6 m is hit) cannot be hopped at the first rivers' 9 to 10 m/s, and its strainer asked for 1.62 m over 3.6 m, which no hop reaches. A log is 4.4 m of river and a hull under 0.5 m is hit; a strainer is cleared above 1.0 m over 3 m.
- A whirlpool counts its dwell twice as fast and drags the raft's forward speed. The original needed 1.35 s inside 3 m of the middle, which a raft at 9 m/s crosses in 0.65 s: it could not capsize.
- The raft's water and ripples go downstream with it (a river's own frame), where the original's foam field was painted per river. The boil behind a rock is foam decals that fade downstream.
- Geysers are spaced evenly down the river (at most 70 m apart, with a fifth of that as jitter) so a river with 14 never crowds two together; the original re-rolled at random.
- Gate numbers are world text over a plain banner; no guide beams or the "next gate" arrow, no lightning, no stroke-splash decal of the original.
- The Gauntlet's and Hot Seat's run numbers (which make them harder) restart each session; the worn paint job and the stars and bests are saved (kit.campaign).

## Not done / not verified

Balance is unplayed: Hot Seat's 2000 target was reached by the pilot in 9 s of a seeded run (stars, a kicker's spin and the chain multiplier add up fast), and the pilot dies on the harder rivers, so par times, the 60% gate goal and the shed thresholds are the original's numbers, not tested play.


Time trial (`T`, `RAPIDS_TT=1`): the ghost is kept for the session only, not saved between runs (the original saved traces); gate guide beams, the next-gate arrow, the speed vignette (lightning in the storm is a white flash and thunder every 6 to 15 s), touch pads (dropped by plan). No person has played or listened to it. No real keyboard run (hidden runs have no keys): the demos and the pilot play. Frame rates not measured, coverage.sh not run. The pilot dies on the harder rivers (it finishes the first, second, fourth, sixth rivers from seed 1); not every demo shot looked at on both renderers (looked at: kicker, geyser start, whirlpool capsize, strainer, narrows start, title, river select, result, night, day, storm). Both renderers agree at every shot looked at; hidden-run small text and additive pools as in the Lakefish notes.

## Kit wishes

- A `kit.pool`-like helper that puts the next copy of a pool and counts, then drops the rest (`rapids.stage.put` / `glowing` / `finish_counts`).
- A `kit.course` of pieces by kind, sorted by z, with a streamed window (`rapids.course`, `rapids.stage.frame`): the planned shared runner course.
- `kit.look` moods per weather as a table (`rapids.mood`).
