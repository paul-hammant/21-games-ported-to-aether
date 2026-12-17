# Iron Horse on ae3d: progress

Game: `../games/ironhorse` (7,159 lines of three.js; design target NOTES.md, round 30).
Program: `src/ironhorse/main.ae` -> `build/ironhorse`. Debug variables: `IRONHORSE_*` (see `src/ironhorse/debug`).

A runner along the top of a freight train: weave across the wagons, jump the
rails, tanks, coal and torn decks, slide under pipes, dodge crates, steam vents,
logs and drums, time the swinging wrecks and the windmill, jump the gun car's
burst, punch or stomp bandits, swat hawks, bolt steers over the side, thread the
gap in a wall of flame, hunt the wanted riders, draft a boon at every stage
break, spend adrenaline, reach the green gate. 27 runs and an endless LONG HAUL.

## The feature list (from NOTES.md and the tables)

- Rider: strides at the run's speed (sprint x1.32, brake x0.6), steps across
  with inertia, jumps (11.2 m/s, buffered, coyote time), slides under bars, punches,
  stomps, throws dynamite; a dust wall behind him that sprinting holds off and
  braking lets in; hearts (5 on the first two runs, else 4), a warm-up of free
  scrapes, flicker after a hit, steel plates, a second wind at a stage break.
- The train: wagons streamed 230 m ahead and retired behind; flat, tank, pipe,
  crate, broken, bandit, coal, oil, drum, boxcar, trestle, swing, torn deck, gun
  car, rotten planks, cattle car, windmill, burning tanker, timber car; hurdles,
  crate stacks and steam vents on open decks, scripted for the first three.
- Foes: bandit, bull, ironclad, sharpshooter, thrower, gunner; hawks; steers that
  charge; wanted riders who pay a bounty and drop bags, a flask and gold.
- Scoring: loot, gold, near misses (AIR and CLOSE), daredevil, big air, combo and
  its named tiers, adrenaline (smash, double score), stage modifiers (7 waves),
  three score gates, rank letter, seven side goals, flawless bonus.
- The draft: three of eight boons at each stage break, a clock of 8 s.
- Look: twelve palettes (one mood a run), a painted sky with sun and stars, fog,
  bloom and exposure by palette, a key light and a cool fill, the canyon as cells
  of boxes by the roadside with a shaded wall and a lit one.
- Screens: the select (28 cards, stars, best, lock, five outfits), HUD, banners and
  floating pops, pause, draft, end card; saves in `ironhorse.save`.
- Sound (ae3d.synth): about thirty effects and the music riff played a step to
  each wheel clack; headless on hidden runs. Not listened to.
- Controls: A/D or arrows, Space, F, Shift, W/S, C, E, P/Esc, M; a gamepad on the
  same actions.

## Phases

1. Read and list: done.
2. Rules, headless: done. `ironhorse.levels`, `.run`, `.course`, `.step`,
   `.pilot` (the DBG.auto bot).
3. The place: done. Canyon, train, sky, look (first shots, then re-tuned twice).
4. The player: done. Figure with stride, slide, punch; the chase lens with its
   push-back at speed, FOV, dip on landing, shake.
5. Everything that moves: done for every kind of wagon, foe and hazard above.
6. Chrome and campaign: done (`ironhorse.panels`, `.screens`, `.save`).
7. Sound: done (`ironhorse.sound`).
8. Demos, coverage, polish: 30 demos (`./demo.sh ironhorse n`), shot on both
   renderers; coverage.sh not run; polish of the look is unfinished (below).

Suites (tests/ironhorse): levels 16, rules 66, course 24, world 14 = 120 cases.
Mutations run with mutate.sh: 22 breaks of the rules and modules; every one is
killed (four survived at first: the 70-point near miss, the dust wall's constant
drain, the early-run flat fallback, an unchecked tank width; a test was added
for each and the break re-run).

Shots worth a look (shots/ironhorse): `day-*` (Water Tanks under the pilot),
`night-*` (Lantern Night), `demo1` (the select), `demo24` (the draft), `demo27`
(RUN CLEARED), `demo26` (CAUGHT), `demo14` (swing gantry), `demo18` (cattle car,
a steer bolted), `demo19` (windmill), `demo20` (flame wall). Both renderers draw
the same picture in every shot looked at.

## Deviations from the original (on purpose)

- x runs to the rider's right (the original's +x was screen-left); the deck is
  symmetric and the placements random, so nothing changes. The shaded canyon wall
  is still the left one.
- The wagons are laid in a real world (the original's treadmill rig is not
  needed); the coupling gap is walkable all the way to the next wagon (the
  original's 0.09 m seam made the rider "land" at every join, with a hit-stop).
- The copperhead snake (`snk`) is not ported (the notes call it unseen in any
  screenshot and unverified).
- Particles are `kit.sparks` bursts by name, not 520-point pools.

## What is missing against the original

- The grade pass (split-tone, chromatic fringe, vignette dither) and the
  triplanar rock shader: the canyon is flat-lit boxes with a value step between
  the two walls, not layered stone; the palette grade is the engine's bloom and
  exposure only. The dusk runs (Lantern Night, Cattle Drive) read as one red.
- The rider is blocks (no outline shells, no cape whip); bandits do not swing
  their legs; steers, hawks and the gun have no animation beyond a bob.
- The copperhead; the thrower's red ring is a flat ring under the lob (kept);
  loot's stencilled dollar; the wanted poster's text; steam jets are one haze
  cylinder; stains on the planks; telegraph masts and cacti on the far rim.
- Touch controls (dropped, desktop). The gamepad is bound but untried.
- Level select cards do not show time medals or the live PB; the end card has no
  scorecard crane and no "next goal" line.
- Frame rate not measured (the hidden runs use a fixed tick). A person has not
  played it or listened to it. `coverage.sh` not run.

## Kit wishes

- `ironhorse.figs` is `neon.figs` copied (the instanced pools shared by every
  figure, `figure(f, name) { box solid glow haze halo }`, `stamp(f, fig, pose)`):
  it belongs in the kit now that two games use it.
- `ironhorse.heavens`: a sky painted from a palette (gradient, sun and halo,
  stars) beside `neon.heavens`; one painter with stops would serve both.
- A banner queue (`panels.banner`: one shows, the rest wait): kit.chrome could
  take it.
- `kit.juice` could name a "ring" event (here kind 20 through `juice.say`).
- A pilot (a bot that plays) per game is how whole-run suites work here
  (`ironhorse.pilot`); `kit.debug` could describe the shape.
