# Bumper Brawl on ae3d: progress

The port of `../games/bumper` (7,146 lines of three.js) to ae3d in Aether.
Design target: the game's `NOTES.md` and how it plays; the JavaScript is
reference for numbers only.

    ./build.sh bumper
    ./shoot.sh bumper <name> [BUMPER_...=...]
    ./run_tests.sh bumper

## What the game is (from NOTES.md and the tables)

Toy-plastic sumo with bumper cars on a round island over the sea. Shove the
other toys off the lip; last car rolling wins the round; first to three
round wins takes the cup (five rounds, then SUDDEN DEATH at 2-2). Going over
the lip is not instant: the car TEETERS for 1.95 s and climbs back if you
hold a drive key; a boost while falling is one CLUTCH SAVE. The floor
shrinks round by round and sinks during a round after the cup's time; when
it is as small as it gets, the toy nearest the middle after six seconds
takes the round.

Eight cups (PLAYSET to SEAGULL SHORE), each round's floor a hazard tier:
bumper posts, the spinning bar, the oil slick, launch pads and the beach
ball, gust fans, weak planks, the seagull, PINCH the crab. Seven crates
(BIG, MAGNET, SPRINGS, SHIELD, NITRO, SLAM, GOO). The HOT POTATO bomb, the
SURF, the bounty crown, HEAT and OVERDRIVE (E), the crowd surge when you
are out. Score, combos, KO bonuses (boost KO, revenge), round receipts,
par and an S-D grade per cup, stars (3 for a sweep), five paints unlocked
by stars, three difficulties. Modes: BRAWL (the cup), SCORE ATTACK (60 s,
three lives), HOT SEAT (hold the hopping cushion 10 s). Four AI toys with
roles (BRUISER hunts, WOBBLES hides, ZIGGY is wild, MOJO herds you into
hazards; MOJO only on the five-toy cups).

## Phases

1. Read and list: done.
2. Rules, headless: done. `bumper.cups` (the tables as a builder),
   `bumper.sim` (the cars' motion, collisions, every hazard, crates, bomb,
   surf, seat, crown, heat, crowd, rounds, the cup, sudden death, score
   attack), `bumper.brain` (the toys' driving), `bumper.bout` (the frame).
3. The place: done. `bumper.art` paints the playmat (round 27's repaint),
   the danger stripe and every hazard's picture in code; `bumper.island`
   lays the mat as a disc whose rim follows the sinking floor with the print
   pinned to the world, the stripe, coping, circus skirt, belly and knob,
   the engine's sea (ae3d.water, its ripples for splashes), the crowd on
   rafts, balls, ducks, boats, clouds under the island, the light and look.
   Shots `p3-menu`, `p3-play`, `p3-cup5`, `p3-cup8`.
4. The player: done. `bumper.toys` (the five toys as kit.parts models in
   clear-coated plastic, each role's kit, paints), keys and the pilot,
   `bumper.rig` (the original's box-fitting camera: the lip, the base and
   every car in the HUD-safe rect, out at once and in gently, the death cam,
   spectating when out, the C close camera, the title's orbit beside the
   menu). Demos 2-5, 22.
5. Everything that moves: done. `bumper.props` draws posts, the bar, oil,
   pads, the ball, fans (lamps by state, floor arrows), planks and holes,
   gulls and shadows, the crab, crates by kind with letters, the bomb, the
   seat, the surf's crest and lane, the crown, your floor ring, ring pulses.
   Demos 6-10, 13, 14, 20, 24.
6. Chrome and campaign: done. `bumper.panels` (round box, cards, chips,
   gauges, carried crates, the EDGE bar, the out chip, the countdown, the
   receipt, the danger vignette, the YOU tag; the menu with modes, cups,
   roster, paints, difficulty; the cup's end with grade and stars; pause),
   `bumper.saves` (kit.campaign plus difficulty, knockouts, high score).
   Demos 1, 11, 12, 16-19, 21, 23; `p6-menu`, `p6-play`.
7. Sound: done (`bumper.sound`: every sfx of the original, your engine,
   the toy-fair tune). Never heard: every run is hidden.
8. Demos, coverage, polish: 24 demos (`./demo.sh bumper n`). Frame rate on
   SEAGULL SHORE round 4 with the pilot, 1280x720: Vulkan 120, OpenGL 112.
   `coverage.sh` not run.

## How the shove is held to the original

The original's own `stepCar`, `tryBoost`, `clutchSave`, `collideCars`,
`collidePosts`, `magnetForces`, `updateBall` and `updatePads` were run in
node (taken verbatim from `index.html` by name, the picture and the sound
stubbed, `Math.random` a fixed 0.5) at 60 Hz in the original frame's order,
over fifteen scripted scenes: head-on rams, a boost ram, a glancing blow,
off the lip and into the sea, scrambling back with a key held, a toy
fighting at the lip, a post, the bar, an oil drift, BIG and MAGNET, a
launch pad and the beach ball, a four-car melee, a shield, springs + goo +
nitro, a clutch save. Every car's x, z, heading and height every half
second, and whether it is on the floor, falling or in the sea, are the
goldens in `tests/bumper/test_match.ae`; the port plays the same scenes
(`sim.fixed` makes every draw 0.5) and must match to 1e-6. It does: worst
9.1e-13. The node script is not part of the port (Aether only) and is not
committed; it lived in `build/bumper.tmp/oracle/`.

## Departures from the original (each a bug there)

- **The hot seat could never be won by holding it.** The seat hops every
  6.5 s and the hop zeroed the hold, so the 10 s that NOTES.md says takes
  the round was out of reach. The port keeps the hold through a hop; the
  holder has to chase the seat, and the hold drains while they are off it
  (the original's own 2.6 s grace).
- **A toy near an aiming gull** threw a JavaScript error (a `let` read
  before its declaration), which skipped the rest of that frame. The port
  caps that toy's throttle at 0.5, as was meant.
- Kept because it is how it plays: PINCH the crab wanders within two units
  of the middle (the original multiplied an array by a number, so its
  search for a wander point always failed over to the middle); the sinking
  floor's floor is always 5.25 (the original counts all five toys, active
  or not).

## Tests

`./run_tests.sh bumper`: 6 suites, 55 cases, all passing.

- `test_cups` (13): the tables, par and grades, stars, the sink's floor.
- `test_match` (1 case, 15 scenes): the motion against the original's.
- `test_round` (12): the countdown and the charge, a round won with combo
  KOs and the receipt's numbers, being out, the next round, the sinking
  floor and the centre rule, a cup swept, sudden death, the pilot playing a
  whole cup, score attack's lives and clock, the hot seat.
- `test_floor` (15): the bomb (when it lands, passing it, the blast), the
  surf, a fan, a plank, the gull, the crab, crates, SLAM, the shield, the
  bounty, overdrive, the cooling gauge, the crowd surge.

- `test_saves` (7): the save's rules and round trip, the demo table.
- `test_scene` (7, headless engine): the mat and stripe following the
  floor with the print pinned, a toy where its car is and gone in the sea,
  a new paint, posts and bar where the sim has them, a ring pulse's life,
  the camera keeping the lip and cars on screen under the cards, the title
  island right of the menu.

Shown to fail by breaking the code (mutate.sh): the restitution, the teeter
time, the posts' bounce, the aggressor's kick, the bar's push, the oil's
grip, the bomb's fresh fuse, a plank's heat rate, the clean-round bonus,
the bounty times the combo, the seat's goal, the lives, the gull's tier;
the mat's print pinned to the world, the stripe's depth, the camera's
safe band, a cup's lock, the paint's repaint.

## Keys and debug starts

Play: WASD or arrows drive, SPACE boost (clutch save while falling, crowd
surge while out), SHIFT drift, E overdrive, C close camera, P/ESC pause,
ENTER fast-forward when out, M mute. Title: ENTER/SPACE/a drive key start,
1-8 cup, TAB mode, F1-F3 difficulty, K paint, or click. End: ENTER/R
replay, N next cup, ESC title.

Environment: `BUMPER_CUP`, `BUMPER_ROUND`, `BUMPER_MODE=attack|seat`,
`BUMPER_PLAY`, `BUMPER_SD`, `BUMPER_WIN`, `BUMPER_LOSE`, `BUMPER_PAUSE`,
`BUMPER_DIFF`, `BUMPER_ALL`, `BUMPER_SKIN`, `BUMPER_PILOT`, `BUMPER_DEMO`
(+`BUMPER_NEEDS`), `BUMPER_SEED`, `BUMPER_SAVE`, `BUMPER_LOG`,
`BUMPER_MUTE`, `BUMPER_CAM`, `BUMPER_EXPOSURE`, `BUMPER_BLOOM`, `BUMPER_SUN`.

## Not ported / different

- Touch and gamepad (desktop port). The ink outlines (inverted hulls) on
  the toys; the googly eyes do not jiggle; the squash spring is a uniform
  sink and swell (kit.parts resizes uniformly); wheels do not turn.
- Floor decals (skid marks, splats, scrape stamps) and the painted contact
  blobs: the engine's own shadows ground the toys instead.
- The grade pass's flash and vignette are kit.chrome's flash; speed streaks
  are not drawn. The menu is a single sheet (no roster role words, no cup
  hint line). Pop-ups use kit.chrome (no per-word colours or sizes).
- The countdown digits and the round banner show together (the original
  held the banner until after GO!).
- Stars on the cup cards are drawn polygons; the engine's glyphs are ASCII.

## Gaps written up

- ENGINE_GAPS.md "Bumper: the engine's sea draws no body until a shore is
  set".
- AETHER_GAPS.md "Bumper: gap 2 again" (`bumper.sparks` hid kit.sparks).

## Kit wishes

- A raster painter on kit.paint drafts (anti-aliased discs, rings, arcs,
  bands, stars, boxes, a 5x7 glyph): `bumper.art` has it; the playmat and
  the crates' letters need it.
- kit.parts: a non-uniform resize (a squash) and an alpha per part.
- A shared box-fit camera solver (`bumper.rig.solve`): points in, the pivot
  and distance that fit them in a safe rect out; golf and marble fit too.
