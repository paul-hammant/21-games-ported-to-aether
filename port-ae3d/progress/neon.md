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
3. The place: -
4. The player: -
5. Everything that moves: -
6. Chrome and campaign: -
7. Sound: -
8. Demos, coverage, polish: -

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

## Kit wishes

(none yet)
