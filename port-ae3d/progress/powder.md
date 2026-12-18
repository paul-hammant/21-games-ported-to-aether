# Powder on ae3d: progress

Game: `../games/powder` (4,730 lines of three.js; design target NOTES.md).
Program: `src/powder/main.ae` -> `build/powder`. Debug variables: `POWDER_*` (`powder.debug`).
About 7,600 lines of Aether in `src/powder`, 1,800 in `tests/powder`.

## Phases

1. Read and list: done (NOTES.md in full; from index.html the level table, the placement rules, the update step, scoring, flow, rival, avalanche, HUD, end card).
2. Rules, headless: done. `powder.levels` (17 mountains, builder blocks, the R10 pacing pass), `land` (the snow's height), `course` (everything that stands on a mountain, seeded), `tricks`, `ranks`, `run` (the ride: carve, drag, ollie, kickers, big air, spins, flips, grabs, rails, ice, powder, wind, gates, rings, boosts, orbs, sectors, flow, bail), `goals`, `duel`, `chase` (avalanche), `sim`, `pilot` (a rider that plays, for suites and demos).
3. The place: done. Snow in chunks (a grid thinning out beyond the piste, painted corduroy, the engine's glitter), a far ground lost in fog, the course as `kit.parts` models, forest, rocks and ranges, powder and ice patches, edge lines and the board's tracks (ae3d.ribbons), the engine's sky by the hour of the mountain's sun, fog, grade.
4. The player: done. A board and a body of parts in 17 palettes, posed from the ride (lean, crouch, arms, spin, flip, blink); the chase rig; keys and a pad.
5. Everything that moves: done. Gates and their beacon, kickers, gold ramps with slow motion, logs, rails with balance, rings, orbs, boosts, crevasses, snowcats, windsocks, sector gantries, the finish, the rival; the avalanche's gap in the HUD.
6. Chrome and campaign: done. `powder.gamehud` (map with ticks, clock, score against stars, counters, speed, ollie charge, flow, goals, chain, live trick, spin dial, rail balance, call-outs, gate pointer, avalanche, duel, crosswind, hint, rims), `powder.screens` (ae3d.menu: title, mountain select with cards, pause, settings, how to play, end card), `powder.save` (stars, best score, best time, rank, clean, duels won; files `powder.save` and `powder.extra`).
7. Sound: done (kit.sfx on ae3d.synth: 24 named sounds, two beds, the music). Hidden runs use the engine's headless audio. Not listened to.
8. Demos, coverage, polish: 25 demos (`powder.demos`, `./demo.sh powder n`); shots on both renderers in `shots/powder/demoN-*`; `coverage.sh` not run; frame rate not measured (hidden runs are a fixed 60 Hz tick).

## Suites (tests/powder), run with `./run_tests.sh powder`

| Suite | Cases | Level |
|---|---|---|
| test_levels | 7 | pure: the table and the pacing pass |
| test_course | 14 | pure: the snow, every mountain's course (counts, clearances, determinism) |
| test_tricks | 16 | pure: trick naming, scoring, bail rules, ranks |
| test_run | 57 | pure rules one at a time, plus whole rides by a pilot on all 17 mountains |
| test_save | 7 | the record written and read back (files under build/powder.tmp) |
| test_stage | 24 | headless engine (made, never run): every kind of mountain built and closed, the rider posed, shock rings, every burst and sound has a kind, the keys read through injected keys, the chase rig, the demos table |

Each was shown to fail by breaking the code it covers (`mutate.sh`): gate points, kicker speed threshold, the bail's four seconds, flow doubling, ice grip, log hit window, flip points, slope acceleration; save rank, clean flag, duel count, career sum; pose lean sign, shock life, the ollie release edge, tempo, tuck lens, the crash crane, the rival's visibility. Two survivors were found and the tests strengthened (the kicker threshold, the ice grip). test_course, test_levels and test_tricks were run, not mutated, except test_tricks' flip points.

## Deviations from the original (on purpose)

- Text is plain ASCII; no emoji.
- The rival and the avalanche are pure steps on the ride's clock; slow motion and hit-stop come from `kit.juice` (a hit-stop slows the ride to an eighth, it does not freeze it).
- The end card's "run time" is the original's `LV.time - P.time`, which the three +9 s sector gantries make shorter than the ride.
- The gate's painted number is world text above the cross bar; the checkpoint and finish banners are world text on a lit box. The gate's translucent curtain is not drawn.
- The sun's side cannot be set in the engine (see ENGINE_GAPS), only its height.
- Trees are not culled near the lens (the original hid the ones the chase camera stood in).

## Not in the port (against the original)

- The rear-view mirror (a second render of the avalanche behind the rider): the avalanche chip and a white rim show the gap.
- The ski lift with moving chairs, drift mounds, snowfall, speed lines, the wind streaks (the windsocks are there).
- The crevasse's rising vapour; the level cards' painted thumbnails (text cards with stars and rank instead).
- Touch controls (dropped by the plan).

## Not verified

No person has played or listened to it. Real keyboard and pad input was tested only through injected keys; no mouse click on a menu was tried (hidden runs). Frame rate on both renderers was not measured, so a mountain of 1,300 trees (17) has not been timed. `coverage.sh` was not run. Of the looks, mountains 1 to 5, 9, 11, 15 and 17 were seen in shots; the other night, fog and crevasse mountains only through the same code paths. The whiteout's sky is a dark grey wedge (ENGINE_GAPS).

## Kit wishes

- `kit.parts.release(e, model)` and a pool's release (written here in `powder.props` and `powder.stage`): every game that opens more than one level wants to take a model's meshes out of the engine.
- `kit.parts` alpha per kind and nested groups (see ENGINE_GAPS).
- `powder.shine.sun_hour`: the hour whose sun stands a given height high (a search over `sky.sun_direction`), for any game with a sun height in its level table.
- `powder.shocks`: a pool of expanding, darkening rings over the ground (gates, landings, pickups): a `kit.sparks` kind that is a ring.
- `powder.snow.chunk`: a height function turned into a grid that thins out, in chunks (a long strip; the height field's draw is one mesh).
- `powder.gamehud.say / say_right / say_centre`: text helpers for a card's block when the block is in a helper function (`kit.chrome.say`).
- `powder.props.labels`: world text laid facing the rider (gate numbers, banners).
