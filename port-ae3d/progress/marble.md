# Marble Labyrinth on ae3d: progress

The port of `../games/marble` (11,108 lines of three.js, 94 boards) to ae3d
in Aether. Design target: the game's `NOTES.md` and how it plays; the
JavaScript is reference for numbers only.

    ./build.sh marble
    ./shoot.sh marble <name> [MARBLE_...=...]
    ./run_tests.sh marble

Keys: W/A/S/D or the arrows tilt the tray, Space or F the flippers, Escape
or P pauses (R restarts, M the boards), X mutes. On the level select the
arrows (or the mouse) choose a card, Enter plays it, C continues (the first
board not cleared), R is "surprise me". On the result: N or Enter the next
board, R replay, M the boards.

Debug starts (environment):

| Variable | What |
|---|---|
| `MARBLE_LEVEL=n` | straight onto board n (1 to 94) |
| `MARBLE_MENU=1` | the level select first |
| `MARBLE_ALL=1` | every board cleared, with made-up bests (for the menu's shots) |
| `MARBLE_DEMO=n` | a scripted demo from `marble.demos` (its words are printed) |
| `MARBLE_PILOT=1` | the pilot plays whatever board is open |
| `MARBLE_TILT=x,z` | the tray held at that lean, each -1..1 |
| `MARBLE_LOG=1` | every event printed, and the result of a won board |
| `MARBLE_SAVE=path` | the bests file (a hidden run writes none without it; a visible run uses `marble.save`) |
| `MARBLE_CAM_DIST`, `MARBLE_EXPOSURE` | the camera's distance (33.5), the exposure (-0.2) |
| `MARBLE_MUTE=1` | start muted |

A hidden run (`AE3D_HIDDEN=1`) sets `AE3D_AUDIO=0` before the engine opens,
so shots and demos are never heard.

## What the game is (from NOTES.md and the tables)

A wooden tilting labyrinth on a desk under a lamp. The tray tilts 0.182 rad
at most; a chrome marble (radius 0.39) rolls on a 13 x 13 grid of 1.1-unit
cells, between walnut shelves, past holes (fall radius 0.43) to a brass
cup. 94 hand-cut boards, every one open from the level select. Stars from
the clock (3 under the printed gold time x 0.94, 2 under the second), ranks
S/A/B/C, three medals (gold time, gem sweep or par, flawless), a score
(1000 + 16 a second under the 2-star time + plate points + 450 clean, 70 a
drop), a clean streak.

## Modules

| Module | What |
|---|---|
| `marble.boards` | the 94 boards as one builder table, `board(n, name, pal) { start(..) wall(..) warden(4.2) { at(..) at(..) } }`, a verb a kind of part (44 kinds). Transcribed once from the original's LEVELS (numbers only; words with ASCII dashes, the engine's glyphs being ASCII); the source of truth from here on. |
| `marble.rules` | the constants; stars, ranks, medals, score, the clock's text |
| `marble.sim` | the plate with no engine: the tilt (keys or an aim, the swell, the mirror), the marble's own motion (the original's drive, drag, brake, zones, belts), every part's push and every part's own motion, holes, skims, chasms and what holds over them, pickups, the cup, drops and respawns at the last pin, time limits; what happened left as events |
| `marble.pilot` | hands for the demos and the tests: a cheapest path over the cells (keeping off the cells by a hole, round bumpers, through warps), what to go for (rings in order, keys, gems nearest first, the cup), a tilt toward the next cell, a wait for a pulse tile to rise |
| `marble.demos` | the demo table as a builder (`demo(1, "words") { board(1) pilot_from(0.3) }`) |
| `marble.saves` | the bests (time, gems, score, flawless) and the streak; the totals; the save file |
| `marble.paint` | the pictures painted in code: maple, walnut, frame, desk, leather, ice, mud, a current, a mirror pane, belt slats |
| `marble.props` | a thing of a few shapes as a builder (`props.prop(e, parent, "Bumper") { cyl(..) egg(..) torus(..) }`), hung under a pivot |
| `marble.tray` | the toy for one board: desk, blotter, tray rails and caps, the plate mesh cut by its holes and chasms, the chasms' walls, hole shafts and collars, the shelves and their brass coping, surfaces, bridges |
| `marble.things` | every part, the cup and the marbles drawn from the sim each frame (a look a kind, as a props block) |
| `marble.look` | the lamps (key, rim, fill, bounce, the lantern on dark boards, the cup's light), the palette by board, the camera (0.87 rad down, 24 degrees, sliding against the tilt), the shake |
| `marble.chrome` | the HUD, the level select with each board's thumbnail drawn from its own table, the result panel, the pause panel; toasts and numbers floating off the plate |
| `marble.sparks` | ae3d.particles bursts: plate dust, brass sparks, gem glitter, pin light, the cup's confetti |
| `marble.sound` | ae3d.synth voices: the roll, a shelf's click, bumper, gem chime up the chain, skim, drop, cup, win chord, clank, growl, twang, crack, thud, whoosh, warp, the last-ten-seconds alarm, the machinery's drone |

## Phases

1. Read and list: done.
2. Rules, headless: done. `marble.boards`, `marble.rules`, `marble.sim`,
   `marble.saves`, `marble.pilot`, with suites.
3. The place: done. Shots `p3-board1`, `p3-board6`, `p3-board30`,
   `p3-board3` (tilted), both renderers alike.
4. The marble: done. Tilt, camera, roll; demo 1 plays board 1 to the cup in
   13.3 s (`p4-demo1-rolling`).
5. Everything that moves: every kind of part is in the sim and drawn;
   shots `p5-board<n>`.
6. Chrome and campaign: done. `p6-play`, `p6-menu`, `p6-done-demo1`.
7. Sound: voices written and wired to the events; never heard here (every
   run is hidden and silent by rule).
8. Demos, coverage, polish: twelve demos; the sweep; sparks and confetti
   (`p8-cup`); mouse-drag tilt. Frame rate (1280x720, pilot playing):
   Vulkan 118-120 on boards 1, 32, 63, 85, 94; OpenGL 82-95 after the holes
   were merged into three models a board (the press board was 40 before).
   No `coverage.sh` in the scaffold yet, so coverage is not measured.

## Tests

`./run_tests.sh marble`: 7 suites, 69 cases, all passing.

- `test_boards` (7): the table: 94 boards in order, board 1's parts, every
  board whole, starts for the multi-marble boards, a warden's path, board 94.
- `test_rules` (9): cells, the gold time, stars, ranks, the sweep medal,
  score, gem and skim points, the clock.
- `test_saves` (7): bests folded in, flawless once flawless always, stars,
  rank and medals from the best, the streak, Continue, the file round
  trip, 208 gems in all (as the original's menu says).
- `test_sim` (13): a board's shelves merged, the drop-in and GO, still when
  level, rolls each way, the rail holds, the brake, a hole and the respawn,
  the pin's respawn, the cup and the win, a sealed cup, the gem chain, a skim.
- `test_pilot` (5): the pilot wins boards 1 (with its gem, under gold), 94
  (every gem, over the pulse floors), 9 (two marbles) and 15 (through a
  warp); all 94 boards run 20 s under it with no marble off the plate.

- `test_parts` (20): each part on a board that uses it: bumper, boost,
  warp, ice, mud, current, belts both ways, chasm and bridge, crumbling
  slab, one-way gate both ways, key and shutter, rings in order, crusher
  against the rail, domino toppled into a bridge (and a soft bump that only
  wobbles it), mortar, warden, hound (hunts, held by its leash), flippers,
  a time limit running out.
- `test_scene` (8, headless engine): plate vertex counts for holes and
  chasms, the chasm walls, shelves and merged hole models built, a taken
  gem hidden and a rolling marble turning, the HUD's toasts and objective.

Each suite was broken on purpose and seen to fail (the pace factor, the
clean bonus, the brake, the pin's respawn, the skim count, flawless-once,
the warp step in the pilot's plan, the gate, the domino threshold, the
slab's crumble, the hound's leash, the hole segments and chasm walls, the
gem's hiding, the toast replacement). Not shown to fail: the pilot's wait
for a pulse tile (board 94 is won without it too).

The full sweep (`build/tests/marble/sweep`, not a suite: 94 boards, 240 s
each, 3 s of CPU): the pilot wins 61 of 94. It loses where it does not
know the part: drawbridges, gravity wells and coils, mirrors, wardens and
hounds closing on it, dominoes it would have to knock down, mortars and
ramps it does not aim for.

## Differences from the original

- Two gems in the original sit inside a shelf (board 4's at (6,4), board
  55's at (11,6)) and cannot be taken there either; kept as they are, so
  those boards' sweep medals stay out of reach as in the original.
- A crusher bar across x (boards 60 and 80) is solid along its whole
  length; the original's box for an x bar was only its thickness deep in z.
- The camera does not fit itself to the window: its distance is fixed for
  16:9 (`MARBLE_CAM_DIST`).
- No touch, no mouse-drag tilt (keyboard only), no environment reflections
  on the chrome (no image files: the marble is a bright steel, not a mirror).
- The room's props (the brass rule, the pencil, the lamp's shaft of air
  with dust), the motion smear, floating dust skirts behind a fast marble,
  slow-motion zoom on the win, hit-stop shown as freeze (the sim does slow
  time), the per-board hover magnifier, the mute/streak tags and the
  original's audio smear are not done.
- `kit.parts` is instanced, and an instanced model does not follow a tilting
  parent (ENGINE_GAPS.md, marble section), so the plate's things use
  `marble.props` (a model a shape) instead.

## Kit wishes

- `marble.props` (a thing of a few shapes as a trailing-block builder hung
  under a pivot, moved as one) is what Amberwick's `farm.vox` is for boxes,
  for any shape `kit.shapes` makes; it would serve every game with props.
- `marble.paint`'s wood, leather and value noise.
- `marble.pilot`'s cell-grid Dijkstra (with extra edges for teleports) for
  any game on a grid.
