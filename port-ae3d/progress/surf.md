# Surf Rush on ae3d: progress

Game: `../games/surf` (6,491 lines of three.js; design target NOTES.md, round 28, and the
round-29 pockets, flow and last set that are in its code). Program: `src/surf/main.ae` ->
`build/surf`. Debug variables: `SURF_*` (see `src/surf/debug`). 37 demos (`SURF_DEMO=n`,
`surf.demos`, `./demo.sh surf n`).

Chase-cam surfing on one long living wave: carve the face (A/D), pump (W), stall and duck
into barrels (S), launch off the lip (Space) and spin (A/D), flip (W/S) and grab (Space held)
in the air; shells, ribbon gates, dolphins, close calls and FEVER, set waves, rip currents,
pearls, the close-out wall, the hunter, reef kickers, the gale, sky hoops, waterspouts,
pockets and the zone; 21 beaches and Score Attack, stars, boards and wetsuits, PRO.

## The wave

The original's wave was two ShaderMaterials (an ocean mesh of 900 x 96 rebuilt for every
beach and a thrown lip), and the game is that wave. Here it is one lit hook
(`surf.wavehooks`, docs/lit-hooks.md) on two strips laid once (`surf.ocean`): the vertex
hook gives every vertex its place in the cross-section (shore wash, whitewater slope behind
the lip, the roll over the top, the face, the open sea; `surf.swell`'s sums, the same
numbers the rules ask), at the height the swell has there now (sets and lulls running down
the line), curls the top where a barrel hollows it (and more in the tube: as the original, the crest turns back about a pivot under it and the thrown lip strip
carries the overhang; turning the crest the other way buried a rider high on the face under
it), lays the chop and the boil on, and hands the surface hook its normal analytically;
the surface hook paints the original's water: the dark trough, the jade face with sheets of
water sliding down it (keyed on height, the R27 fix), the white lip and its churn, the boils
and ridges on the back, the lagoon and the surf line at the sand, the offshore swell with
whitecaps and the set lines standing out past the break, the sun road and glitter, the
light through the thin lip, the close-out's whitewater climbing the face, the aerial haze.
All of it is light of its own on a black surface, as the original's shader was; the engine's
fog, tone curve, bloom and a grade (`ae3d.grade.toned`: the original's saturation and
S-curve) are laid over it. The Vulkan SPIR-V is `surf.wavespirv`, written by
`src/surf/wavespirv_gen.ae`; `tests/surf/test_world` holds its hash to the hooks and the
device's sums to `surf.swell`'s.

## Phases

1. Read and list: done (NOTES.md in full; from index.html the tables, the wave's geometry
   and shader, the spawner, every meeting, the player step, the camera, the HUD, the sound).
2. Rules, headless: done. `surf.beaches` (21 beaches and Score Attack as builder blocks,
   the 15 section rhythms, boards, wetsuits, difficulty pips), `surf.swell` (the wave's
   shape), `surf.game` (the ride's state, fever, the words said), `surf.things` (the
   spawner and every meeting), `surf.ride` (the rider, tricks, landing, tubes, sets, the end,
   stars, the wave grade), `surf.pilot` (a rider of rules), `surf.record` (saves and unlocks).
3. The place: done. The wave (above), the sky painted by beach (`surf.dome`: the original's
   gradient with a thin warm band, the low sun or the moon, a headland and far islands),
   the sun set where the original had it (low over the beach, a little ahead) by turning the
   engine's key light after the hour, the sand and two kilometre-long prop sets scrolling
   past (`surf.shore`: palms, bushes, rocks, huts on the strand and on stilts, parasols,
   cliffs, a lighthouse, islets out in the channel).
4. The player: done. The surfer and board (`surf.rider`: hips, legs in the stance, chest,
   head with a cap of hair, arms with elbows and hands, in the board's and wetsuit's
   colours), posed from the ride (lean, counter-turn, crouch, arms out, grab, spin, flip, the
   wipeout's tumble with the board flung away); the chase lens (`surf.lens`, the original's
   round-26 rig and its air, tube, wipeout and menu cuts); keys (`surf.keys`).
5. Everything that moves: done. `surf.cast` (every thing as a figure stamped into
   `surf.figs`' shared pools: rocks in their foam pools, other surfers, jellies, sharks,
   logs, kelp, dolphins breaching, the rip's band, the close-out's wall with its danger band,
   the hunter and its beacon, kickers, waterspouts, gold rings, gates, pearls, hoops,
   pockets), sparks by name (`kit.sparks`).
6. Chrome and campaign: done. `surf.panels` (score plate with pace and section ticks, the
   section and its objective, boards, the chips, the goal row, the face meter, the hazard
   telegraph, the close-out's band, the trick readout and landing call, banner, pop column,
   hint), `surf.screens` (the menu with the 22 beach cards, board, wetsuit, PRO; pause;
   results with the wave grade, coaching, unlocks, bests, numbers), `surf.record`.
7. Sound: done (`surf.sound`: every effect the rules say, the surf's bed, the pentatonic
   pluck and kick, hot with a shaker, ducked in the tube). Hidden runs are headless; not
   listened to.
8. Demos, coverage, polish: 37 demos (`./demo.sh surf n`), shot on both renderers in
   `shots/surf/demoN-*`; the two renderers draw the same picture in every shot looked at.
   Frame rate in a hidden run of Turtle Cove under the pilot (1280x720, Apple M6, other
   agents building at the same time): Vulkan about 95, OpenGL about 30 (the hooked water's
   fragment shader; the OpenGL lit hooks are the slow path ENGINE_GAPS has had since
   Amberwick). The shader was cut by half for this (an arithmetic hash for the sine one, two
   octaves of noise for three, the face, back-of-wave and open-sea terms only where they
   show). `coverage.sh surf suites` and `report`: the suites run 97.3 % of the lines they
   compile (src/surf and the kit it uses; the least run are the lens's air, tube and wipeout
   cuts and the dome's night). The demo pass (`coverage.sh surf game`) was not run.

Demos worth a look: 3 (a 360 off the lip), 5 (a barrel), 6 (the close-out), 9 (gates),
12 (Moonlight Reef, a 180 in the air), 14 (the hunter), 15 (a kicker's 360, paid double),
17 (sky hoops along the jump, the beach over the lip in a lull), 18 (a waterspout passed),
22 (FEVER), 25 (a wipeout), 27 (the menu), 28 and 29 (results), 30 (pause), 31 (Score
Attack).

## Suites (tests/surf), `./run_tests.sh surf`

| Suite | Cases | Level |
|---|---|---|
| test_beaches | 12 | pure: the tables, the retuned goals, pips, the wave's shape |
| test_record | 5 | the record written and read back, the unlock rules |
| test_ride | 56 | pure rules one at a time from the original's numbers; whole rides by the pilot |
| test_world | 20 | headless engine: the hooks, their SPIR-V and the device's sums, the chunks, the pools, the rider, the shore, every sound and burst named, keys, lens, HUD, demos |

Mutation (mutate.sh): 54 mutations of the rules, the record, the tables, the hooks, the
ocean, the lens, the HUD and the keys; the survivors (a gate's width, the rip's 2.9 s, the
gauntlet's pay, the section bonus cap, the record's loss rule, the face's exponent, the
lens's clamp) were each answered with a new case and killed.

## Deviations from the original (on purpose)

- The carve's damping (the original multiplied the face velocity by 0.4 every frame the board
  moved) is applied per sixtieth of a second, so the carve is the original's at 60 fps at any
  frame rate.
- The water's patterns stream past at the ride's speed (keyed on the metres ridden); the
  original keyed them on a clock and moved the mesh in 600 m jumps. The swell's envelope
  repeats every 3.6 km (its third wave 720 m long, not 690) so it never jumps.
- The pockets' hoops stand 3 m over the water (the original drew them over everything with
  the depth test off; ae3d has no such switch on both renderers, ENGINE_GAPS).
- Text is plain ASCII: stars as numbers, arrows as ^ and v.
- Hunter Reef has no jellies: the original's table named them `jelly`, which its spawner never
  read.
- PRO's line says "hazards x1.35" (what the code did), not the original's "x1.7".
- The results panel's Next reads "-" and does nothing after a loss (ae3d.menu cannot hide a
  button; the original hid it).
- The water hands the lit pass a normal facing the eye: its light is its own, and the
  engine's sky reflection at a grazing look (which turned Cliff Break's sea red under its
  orange sky) is held to its least.

## Not in the port (against the original)

- The radial speed blur and speed streaks of the grade pass, the vignette, the warm tint
  shift by beach beyond the three grades, the heat edge is a flat warm wash.
- The wind streaks in the air (the gale's chip and the banners carry it), the birds, the
  instanced 3D clouds (the engine's clouds are not turned on; the sky is painted).
- The contact shadow under the board, the rock's pulsing collar, the shell's ripple ring
  animation; the spout's orbiting droplet cloud is 24 balls; the wake is a trail of added
  foam discs on the face (the engine's ribbons follow a thing over still ground; here the
  world streams past a rider who stays at z = 0).
- Confetti flies as a burst at the rider, not in front of the lens.
- Touch controls (dropped by the plan).

## Not verified

No person has played it or listened to it. Real keyboard input only through injected keys.
Frame rate not measured on the hooked ocean (hidden runs are a fixed 60 Hz tick).
The pilot loses its boards on the harder beaches; balance of the
later beaches is the original's numbers, not tested play. The score economy: a pilot ride of
Turtle Cove scores about 69,000 against a 9,800 target (the multipliers of the round-29
pockets and zone stack on the round-20 targets in the original too).

## Kit wishes

- `surf.figs` is Neon's `neon.figs` again (figures of solids stamped into shared pools),
  written before `kit.figs` landed; this one adds a funnel, a fin and a fat ring, which the
  kit's could take. Moving to `kit.figs` is left for the lead's next pass.
- A lit-hook "strip shaped on the device" helper: Neon's road and this wave both lay a
  strip once and shape it in a vertex hook, both needing bounds widened by loose vertices and
  (this one) chunks under the cluster cut's 8,192 triangles.
- `surf.dome`: a sky painted from three stops with a sun or moon at a given direction and
  landmasses on the horizon (Neon's heavens is the same idea).
- `surf.rider`'s little transform tree (`Xf`, `child`, `part`) for a posed figure of parts
  stamped into pools: kit.parts has no nested groups (Powder's wish).
