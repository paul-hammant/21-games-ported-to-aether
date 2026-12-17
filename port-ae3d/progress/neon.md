# Neon Drift on ae3d: progress

Game: `../games/neon` (7,684 lines of three.js; design target NOTES.md, round 28).
Program: `src/neon/main.ae` -> `build/neon`. Debug variables: `NEON_*` (see `src/neon/debug`).

A synthwave lane racer: five lanes on a curving, banking highway; swerve,
jump and boost through 22 sectors of hazards, each sector its own colour
world, with a heat economy, combos and near-miss chains, pickups, an
interceptor rival, checkpoints, Endless and Time Attack modes, liveries
bought with stars, and music that reacts to how the run is going.

## The feature list (from NOTES.md and the tables)

- Road: 5 lanes x 2.95 m, shoulders, curving (three sine waves), rising and
  banking; procedural tarmac (wet sheen, lane dashes, the lane you are in,
  edge glow, transverse ruling, a pulse running away, voids with lips and
  chevrons); crash barriers either side (1.45 m) with light bands.
- Sky: gradient by sector, horizon bands, a striped retro sun with a halo,
  far mountains and city bands; a neon lattice 11 m under the road; city
  towers with lit windows and beacons; arches, pylons, posts, rails.
- Look: bloom (strength by sector), a grade (exposure, tint by sector),
  fog by sector, no shadows.
- Car: dark hull, hot trim, light bar, engine trails in the livery's colours
  that heat to orange, underglow, flames, shield bubble, phase shell; tilt
  and squash on a lane change, tumble when wrecked.
- Controls: A/D or arrows change lane (with a swish, sparks, camera kick),
  Space/W/Up jump (buffered), Shift boost, P/Esc pause, M mute; menu:
  left/right sector, up/down livery, Space/Enter launch.
- Speed model: cruise ramps with time and progress; boost +26 m/s; nitro.
- Heat: builds while fast, multiplies score up to x2.7, four tiers.
- Combo (orbs, x9) and near-miss chain (x6); milestones every 500 m.
- Hazards: gate (1-2 lanes), pod (sliding), void, gate chain, pod slalom,
  gauntlet, traffic (overtake), hunter drone (locks and fires), phase wall
  (solid/open), launch ramp over a chasm, head-on traffic, sweeper wall,
  seeker mine (hunts; boost shatters), plasma sentry (lances), spike rake
  (jump or gap), scrape bar (stay low), warp gate (teleports you).
- Pickups: orbs, shield, overdrive (x2 score), tractor beam, phase core,
  nitro pads, checkpoints.
- Interceptor rival (3 sectors + Endless after 2.5 km): approach, block,
  pull, hold; slipstream; sideswipe; shake it off for +500.
- Teaching: a threat is named the first time it is met.
- HUD: score, orbs/goal, km/h, heat gauge, boost gauge, sector progress
  with checkpoints, combo chip and big combo, shield/overdrive/tractor/phase
  chips, threat strip (five lanes, metres), three badges ticking live,
  pursuit rail, danger vignette, banner, pops, flash.
- Screens: sector select (22 cards, stars, badges, best, lock), livery
  row, pause, game over / sector cleared panel (stars, badges, stats, best,
  next sector), hint line.
- Modes: 20 sectors with finish lines, Endless, Time Attack (42 s, orbs buy
  time, stars at 1.6/3.2/5.2 km).
- Saves: stars, bests, furthest, badges, open, selected, livery, threats seen.
- Sound: reactive music (10 moods, bass/kick/hat/arp, a second layer when
  hot), engine and wind, ~25 effects.

## Phases

1. Read and list: done.
2. Rules, headless: done. `neon.track`, `neon.sectors`, `neon.run`,
   `neon.beats` (the spawner), `neon.step`, `neon.pilot`, `neon.save`.
3. The place: done. The curved, banking road, its barriers and the lattice
   are one lit hook (`neon.roadhooks`; its Vulkan SPIR-V `neon.roadspirv`,
   written by `src/neon/roadspirv_gen.ae`): a straight strip laid once
   (`neon.highway`) and bent in the vertex hook to the road at this frame's
   travel, painted in the surface hook (the original's road, levee and grid
   shaders). Each sector's sky (gradient, horizon bands, striped sun and halo,
   ridges, stars) is painted in code as the engine's sky picture
   (`neon.heavens`). City towers with lit windows, crowns, spires and
   beacons, arches, pylons, lamp posts (`neon.city`). Fog, bloom and key
   light by sector. No shadows (as the original).
4. The player: done. The car in four liveries, its tilt, squash, hover bob,
   wreck tumble, invulnerability blink, shield bubble, phase shell, engine
   trails heating to orange; the chase lens with its counter-swipe, landing
   dip, pull-back with speed and boost, FOV, roll with the bank, shake.
5. Everything that moves: done. Every hazard, pickup and the interceptor as
   figures (`neon.cast`) stamped each frame into shared instanced pools
   (`neon.figs`, about 25 draws for the whole road): lit dark metal, unlit
   neon glows (the engine's glow path), added fields and halos.
6. Chrome and campaign: done. HUD plates (`neon.panels`), the sector select,
   pause card and end panel (`neon.screens`), saves (`neon.save`).
7. Sound: done (`neon.sound`, ae3d.synth): the reactive music (ten moods,
   second layer when hot), engine drone, wind, ~25 effects. Not listened to.
8. Demos, coverage, polish: 30 demos (`neon.demos`, `./demo.sh neon n`),
   shot on both renderers in shots/neon (both renderers draw the same
   picture in every shot looked at). Frame rate on Terminus under the pilot
   (demo 24, hidden, 1280x720, M6): Vulkan 120 (the cap), OpenGL 83-170.
   coverage.sh not run.

Suites (tests/neon): sectors 20, run 55, world 19 = 94 cases. Shown to
fail with mutate.sh: 35 mutations of the rules (three survived at first;
tests were added until each was killed) and 12 of the modules over the
engine (two survived, then killed by new cases; one, the demo table's
count, is an equivalent mutation for this table).

Shots worth a look: shots/neon/menu-*.png (the select), play-*.png (Warm Up
under the pilot), play-s4-*.png, demo4 (gate jumped), demo6 (void),
demo7 (drone dodged), demo9 (ramp), demo12 (mines), demo16 (warp),
demo17 (interceptor), demo20 (wreck, WIPED OUT), demo21 (pause), demo30
(SECTOR CLEARED).

## Deviations from the original (on purpose)

- Sentries charge and fire while they are ahead of the car (12 m or more),
  their lance flying back down the lane. The original compared `z = travel -
  s` the wrong way round, so a sentry only "fired" once it was behind you,
  into nothing: its NOTES pitch ("fires lances down the lane it locks") is
  the target. Traffic's lane changes (26-92 m ahead) and a sweeper's warning
  blip (60-120 m ahead) had the same inverted test and are made to work too.
- A two-lane gate's lanes are worked out from its middle (`lane_f - 0.5`):
  the original's `Math.round(laneF) - floor((w-1)/2)` put a two-lane gate
  one lane to the right in the threat strip, in the spawner's "free lane"
  for the reward orbs, and in its own test bot.
- A warp gate pushed against an edge sends its far ring the other way; the
  original could put both rings in one lane.

## What is missing against the original

- The grade pass: scanlines, split-tone, chromatic aberration, corner zoom
  blur, the warp streaks and the hit tint. The engine's bloom, fog and
  exposure carry the look; a screen pass (docs/screen-pass.md) would bring
  the rest and was not attempted.
- The holographic text signs over hazards (JUMP, LOW, WARP, GAP): drawn as
  chevrons and bars of light instead of words. The scrape bar's DOWN
  chevrons and the gate's are there.
- The far city's scrolling skyline bands (the towers and painted ridges
  stand in), the speed lines (the original had turned them off too).
- Touch controls (dropped, desktop).
- A person has not played it or listened to it.

## Kit wishes

- `neon.figs`: figures of solids described in a block and stamped into
  pools shared by every figure (one pool a shape and a way of drawing: lit,
  unlit glow coloured by the instance, added). kit.parts makes a model a
  thing; a road of a hundred things wants the pools shared. Its `dim(hex, f)`
  (an sRGB colour scaled in linear light) belongs in kit.look or kit.paint.
- `neon.heavens`: a sky painted in code as an equirectangular picture for
  `engine_set_sky` (gradient, bands, a sun disc with stripes, ridges): every
  stylised game could use the painter with its own stops.
- `neon.roadhooks` + `neon.highway`: a strip bent along a path by a lit
  vertex hook; the course-streaming runners (Iron Horse, Powder, Rapids) could
  share the vertex half.
- kit.juice could name a "ring" event (a ring of light at a place, a colour,
  a radius) and a "duck" (the music under a crash); neon says them with
  `juice.say` and kinds of its own (20, 21).
