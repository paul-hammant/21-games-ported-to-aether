# Firehawk on ae3d: progress

Game: `../games/firehawk` (5,787 lines of three.js, 19 shader materials;
design target NOTES.md, round 25). Program: `src/firehawk/main.ae` ->
`build/firehawk`. Debug variables: `FIREHAWK_*` (see `src/firehawk/debug`).

A rescue helicopter over a burning city at dusk. Fly to each blaze, hover
over it and hold F: the water soaks it out before the tower burns down.
Three towers lost and the mission fails; the clock running out fails it too.
Twenty-two missions and an endless night siege, three stars each.

## The feature list (from NOTES.md and the tables)

- Flight: W/S thrust along the nose (40 m/s², drag 3.0 pushing, 4.4 hands
  off), A/D yaw (2.45 rad/s, eased), Space/Shift climb and sink (9.5 m/s),
  17 m/s top speed, a ceiling at 52 m, never below a roof + 2 m, never
  through a wall (fly over a roof, bounce off a wall), a soft wind wall
  26 m past the city with a warning, crosswind from mission 4 that drifts
  the craft and the smoke. Pitch and bank from the motion, a hover bob.
- Water: hold F (or J): 8 %/s from the tank, refilling at 6.2 x regen %/s
  when not spraying; a blaze within 5.6 m below (8.6 in overdrive) soaks
  (prog) and cools; 1.0 prog puts it out. Rain halves the refill (regen).
  The WATER TENDER parked on the street furthest from the fires refills
  34 %/s when you hover low over it, and reloads the bucket.
- Bucket drop (G): a charge and 35 % of the tank dumps on everything within
  20 m: +0.8 soak, a CLEAN SWEEP bonus for 3 blazes at once, buys chem
  plants 14 s, smothers drones.
- Overdrive (Q): a meter fed by every success (18 a fire, 34 a rescue, 30 a
  chem plant, 12 a drone, 42 an airship); full, 8 s of free water, double
  soak rate, a wider kill box, a full tank.
- Fires: heat grows by the mission's rate (x GROW 0.42, accelerating), a
  blaze at heat 1 burns its tower down: it collapses into rubble, a
  building lost, and (from mission 3) the fire spreads to the nearest
  tower. Critical at 0.72 (alarm, warning). Soak decays slowly when the
  water stops. Fire surges at 60 % and 28 % of the clock (mission 3+);
  ember storms (three spot fires) at 72 % and 40 % on storm missions.
- Burning cars in the street (mission 9+): smaller, a fuel burst when they
  cook through (hull damage nearby), ALL CARS OUT bonus.
- Civilians on roofs (mission 10+): hover slow (under 7.5 m/s, 2.5 to 16 m
  above, within 6 m) for 2.4 s to winch them out: +300, combo.
- Gas cylinders on burning roofs (mission 11+): cook while the blaze rages,
  explode (hull damage, the tower lost, spread).
- Smoke banks (mission 6, 9, 14...): drifting with the wind, blind you
  inside (the fog closes in, the markers fade): fly the tac map.
- Hazmat plants (mission 16+): a green countdown (58 + 6n s) that stops
  only when the blaze is out; at 0 a chemical explosion (two spreads).
- Igniter drones (mission 17+): launch ahead of the nose, hold off 28 m for
  6 s, then dive; the water mist under you shreds them; contact costs a hull
  point and lights a car fire.
- The burning airship (missions 21, 22, endless wave 6+): drifts over the
  roofline, bombs the blocks under it every 5.5 to 9 s, sinks as its clock
  runs; hover above it and hold F to soak it; saved +900, crashed: three
  blazes and two hull points.
- Hull: three points; at zero FIREFIGHTER DOWN.
- Score: 120 a blaze (+80 a car), x(1 + combo/4) up to x2, combo window
  18 s, time bonus 10/s, 250 a building and 200 a hull point left, bonus
  objectives (NO LOSSES 900, x3 COMBO 600, EARLY FINISH 700, RESCUE ALL 800,
  AIRSHIP SAVED 1100, CLEAN SWEEP 700, ALL CARS OUT 700).
- Stars: 3 at 30 % of the clock left, 2 at 10 %, 1 otherwise, capped by
  buildings lost; rank S (3 stars and every bonus), A, B, C. Endless: waves
  8 / 5 for 3 / 2 stars.
- Endless (Night Siege): waves of 2 + 0.9 x wave blazes, cars from wave 3,
  rescues from 2, gas from 4, chem plants from 5, drones from 7, airships
  from 6; banner every wave.
- The city: a grid of 17 m blocks and 10 m streets (5x4 to 8x7), towers
  with facades and lit windows, setbacks, crowns, spires, rooftop clutter,
  parks, kerbs, street lamps with light pools, parked and moving traffic,
  suburbs in a ring, outskirts, a skyline ring, hills; eight palettes from
  sunset to the last stand's night; rain on five missions.
- The heli: red and cream rescue helicopter, spinning rotor and tail rotor,
  skids, nose glass, beacon, nav lights, a searchlight at night; four
  liveries bought with stars (0, 12, 27, 40).
- Camera: one chase rig (25 m back, 7 up, a side offset, leans to the
  blaze, pulls back for an airship, an occlusion march, a screen anchor),
  FOV by speed, shake.
- HUD: mission name and goal with live chips, score and combo bar, timer
  (crosswind shown), buildings saved, airframe, alert line, big hazard
  banner, flight brief, soak bar, water tank with bucket pips and the
  overdrive meter, the tac map (blocks, fires, chem arcs, drones, the
  tender, smoke banks, the heli with its view cone), markers on the
  objectives, danger warning on the last building, out-of-zone warning,
  smoke veil, rain veil, overdrive banner.
- Screens: title (TAKE OFF, WATCH AUTOPILOT), mission select (23 cards with
  mechanic chips, stars, best, lock), livery bar, pause, end (CITY SAVED
  with rank and stars, rows, bonus objectives, livery unlock; MISSION
  FAILED; FIREFIGHTER DOWN), the after-action orbit.
- Autopilot (#bot, WATCH AUTOPILOT): flies to the nearest objective, sprays,
  uses the tender, overdrive and the bucket.
- Sound: rotor, wind, spray hiss, fire crackle, tension, and ~20 blips
  (click, bump, alarm, out, burn, boom, spread, refill, low, tick, win,
  lose, winch, fuse, deny, overdrive, drone, geiger, saved).

## Running it

    ./build.sh firehawk
    ./run_tests.sh firehawk
    ./demo.sh firehawk <n>                     # shots/firehawk/demo<n>-vk.png and -gl.png
    ./shoot.sh firehawk <name> FIREHAWK_LEVEL=7 ...
    AE3D_ROOT=ext/ae3d ./build/firehawk         # by hand: the title first

Keys: W/S (or the arrows) fly, A/D turn, Space/Shift (or C) climb and sink,
F or J or the left button spray, G or the right button bucket, Q overdrive,
Escape pauses (and leaves the end card for the select), R restarts, N the
next mission from a win, M mutes. Title: Enter takes off (to the select),
A watches the autopilot. Select: the arrows pick a card, Enter flies it, L
the next livery earned, Escape back. Touch is not ported (desktop).

## Debug starts (firehawk.debug)

`FIREHAWK_LEVEL=n` (#lvlN), `_ALL=1` (#all), `_BOT=1` (#bot),
`_SCREEN=title|select|pause|win|lose|down`, `_WARP=k` (over blaze k),
`_LIFT=m`, `_SPRAY=1`, `_OD=1|2`, `_HEAT=h`, `_HEAT1=h`, `_TIME=s`,
`_AIRSHIP=1`, `_DRONE=n`, `_WAVE=n`, `_POS=x,y,z`, `_YAW=deg`, `_GOD=1`,
`_STILL=1`, `_SKIN=k`, `_TENDER=1` (low over the tender with a dry tank),
`_CIV=k` (over person k), `_FAST=n` (steps a frame), `_SAVE=path`,
`_LOG=1`, `_HUD=0`, `_SOUND=1`, `_LINE=1` (the drop line, off: see the
engine note); the look: `_EXPOSURE`, `_KEY`, `_FILL`, `_BLOOM`,
`_BLOOM_AT`, `_SSAO`, `_GRADE`, `_SHADOWS`. `FIREHAWK_DEMO=n` with
`FIREHAWK_NEEDS=1` prints "<frames> VAR=value ...".

## Demos (firehawk.demos, FIREHAWK_DEMO=n)

1 the title over the attract orbit · 2 mission 1 by the autopilot · 3 by
hand (forward, a turn, climb) · 4 over a blaze with the water held · 5 the
bucket on Bucket Brigade (rain) · 6 overdrive · 7 a tower burned down and
collapsing · 8 the tender refilling · 9 cars and smoke banks (Ember Rain) ·
10 a winch rescue · 11 a gas cylinder cooking · 12 an ember storm · 13 a
chem plant's countdown · 14 drones · 15 the airship · 16 rain on Storm
Watch · 17 Hellfire at night · 18 the siege at wave 6 · 19 a win's card ·
20 a loss's card · 21 the select · 22 paused · 23 Sunset Rooftops end to
end (four steps a frame: CITY SAVED, rank A, 3 stars) · 24 firefighter down.

## Modules (src/firehawk)

| Module | What | Engine? |
|---|---|---|
| `missions` | the 23 missions and 8 palettes, builder tables | no |
| `city` | a mission's city as numbers: blocks, towers, what starts where | no |
| `sortie` | the state; blazes lit, out, lost; towers falling; score, combo, bonus, stars, rank, the end | no |
| `blazes` | the fires' frame, cylinders, chem plants, surges, ember storms, the bucket, the winch | no |
| `flight` | the craft, walls, the zone, the water, the tender, overdrive, smoke banks, the aim | no |
| `raiders` | drones, the airship, its bombs | no |
| `tick` | the frame's order, pause | no |
| `autopilot` | the co-pilot (#bot) | no |
| `debug`, `demos` | env starts; the demo table (a builder) | no |
| `logbook` | the save (kit.campaign) | file only |
| `art` | every picture: facades and windows, street, paving, roof, char, rubble, glows, ring, scorch, puff | picture only |
| `heavens` | each palette's sky painted (equirectangular) | picture only |
| `stamp` | instanced stamps (static and per frame), the glow path, boxes by the metre | yes |
| `mood` | sky, key and fill lights, fog, exposure, bloom, the grade table | yes |
| `town` | the city drawn; towers burning, falling, rubble; traffic | yes |
| `heli` | the helicopter (kit.parts), liveries | yes |
| `flamefx` | blazes on ae3d.particles' fire and smoke, roof glows, scorch, six fire lights | yes |
| `fx` | the jet, the reticle, downwash, rings, bursts (kit.sparks), banks, rain, ash | yes |
| `props` | tender, people, cylinders, chem plants, drones, airship, bombs, cars | yes |
| `lens` | the chase rig, the after-action and attract orbits | no (numbers) |
| `panels` | the HUD, tac map, markers | yes |
| `screens` | title, select, pause, end card | yes |
| `sound` | every sound (ae3d.synth via kit.sfx's table) | yes |
| `view` | the frame on the engine | yes |

## Phases

1. Read and list: done.
2. Rules, headless: done.
3. The place: done. Shots `p3-first`.
4. The player: done. Shots `p4-hand`, `p4-bot`, `p4-spray`, `p4-fire`.
5. Everything that moves: done (every threat of every mission; demos 5 to 18).
6. Chrome and campaign: done. Shots `p6-hud`, `p6-title`, demos 19 to 24.
7. Sound: written, never heard (hidden runs play on the headless mixer).
   A person has to play it with sound on.
8. Demos, coverage, polish: 24 demos shot on both renderers (the last
   batch at commit 2170099). Frame rate, hidden, untimed frames (so as fast
   as it goes, start-up included): Meltdown with the autopilot, 600 frames
   in 6.5 s on Vulkan (about 92 a second) and 13.3 s on OpenGL (about 45).
   Not measured on a visible window.
   `coverage.sh firehawk`: 94 % of the lines of src/firehawk and the kit it
   compiles are run by the suites or the demos (69 % by the suites, 77 % by
   the demos). What neither ran then: the airship's bombs (now a case), the
   lens's march when the lift fails, parts of the autopilot, the walls'
   bump, the select's keys. The run's gcov moves met another game's in the
   shared directory (`mv` complaints in the log); the table came out whole.

## Tests (tests/firehawk), all passing

- `test_tables` (9): the missions and palettes. Pure.
- `test_rules` (56): the city, flying, the water, the blazes, threats
  (the airship's bombs too), stars, ranks, the siege, the autopilot
  clearing mission 1. Pure.
- `test_engine` (18): a headless engine: towers and roofs drawn, a fallen
  tower's roof gone and its rubble, the slump, traffic, the blazes'
  emitters made and let go, scorches, fire lights, props pooled, the lens
  (behind, lifted over a tower), the logbook, liveries, the demo table, the
  art.

Mutations tried (one line broken in a copy, the suite run): test_rules
killed the drag, the drain, the soak reach, the soak's ebb, the 3-star
share, the winch time, the drone's launch range; test_tables the clock of
mission 1; test_engine the roofs laid, the rubble count, the slump, the
emitters let go, the wet patch, the boom length, the lens lift, the siege
always open, NIGHTHAWK's price, the demo's bucket press. One survived:
the props pool making the wrong model (the suite counts the pool only).

## Departures, on purpose

- A/D turn the craft the way the chase camera sees it (the original's D
  increased the yaw, which turns left from behind in three.js's axes).
- The RESCUE ALL bonus is awarded (the original offered it and never
  completed it), and a bonus won in flight counts once (the original added
  it again at the finish line).
- The airship flies at most 8 m under the craft's 52 m ceiling, so it can
  always be soaked from above (the original's could start out of reach).
- The fire is the engine's own (ae3d.flames tongues on particles, its
  smoke), not the original's stacked shader cards; the fire light is six
  point lights as the original's.
- The drop line under the craft is off (FIREHAWK_LINE=1 brings it back):
  it drew far brighter than its colour (engine note).
- The camera lifts over a tower in the way before it closes in on the
  craft (NOTES R25's "needs an orbit-around fallback, not a shorter boom"),
  and its boom hangs off the craft's own point, not the point leaned to the
  nearest blaze: with a fire close ahead the original's lens closed to 9 m
  and the airframe filled the frame. The look still leans to the blaze.
- The searchlight is a real spot light under the nose, strong at night;
  its visible cone is not drawn.

## Not there, against the original

- Mouse picking on the menus (keyboard only), touch.
- The searchlight's visible cone; the rotor blur disc.
- Per-blaze burn and soot shells on the facade (the tower's windows glow
  with the fire instead), the rescue and tender beams' vertical fades.
- The bucket's flood patches; the confetti's four colours (one gold).
- Music (the original had none either).

## Kit wishes

- `firehawk.stamp`: an instanced model stamped afresh each frame (put,
  flat, close), the glow-path helper and a box pushed with its picture by
  the metre: Crypt Cleaver's fx Batch again; a kit.stamp would serve every
  game.
- `firehawk.heavens`: a palette's equirectangular sky (zenith, horizon,
  sun glow, clouds, stars): Iron Horse and Neon paint the same; a kit.sky.
- `firehawk.lens`'s soft screen anchor and occlusion lift: kit.rig.
