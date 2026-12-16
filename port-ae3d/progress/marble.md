# Marble Labyrinth on ae3d: progress

The port of `../games/marble` (11,108 lines of three.js, 94 boards) to ae3d
in Aether. Design target: the game's `NOTES.md` and how it plays; the
JavaScript is reference for numbers only.

    ./build.sh marble
    ./shoot.sh marble <name> [MARBLE_...=...]
    ./run_tests.sh marble

## What the game is (from NOTES.md and the tables)

A wooden tilting labyrinth on a desk under a lamp. W/A/S/D or the arrows
tilt the tray (0.182 rad at most); a chrome marble (radius 0.39) rolls on a
13 x 13 grid of 1.1-unit cells, between dark walnut shelves, past holes
(fall radius 0.43) to a brass cup. Space works flippers. 94 hand-cut boards,
every one open from the level select (no unlocks). Stars from the clock
(3 under the printed gold time x 0.94, 2 under the second), ranks S/A/B/C,
three medals (gold time, gem sweep or par, flawless), a score (1000 + time
bonus + gem chain points + skims and tricks + clean bonus), a clean streak.

Mechanics, with the boards that use them (count): shelves, holes, gems (83),
checkpoint pins (64), bumpers (70), pits and bridges (35, 9), time limits
(27), sealed cups (need every gem, 40), wardens (19), hounds (14), the
orbiting cup (10), belts (11), zones: ice, mud, current, mirror (11), the
swell (8), seesaws (8), gusts (7), multi-marble boards (6), paddles (6),
sweepers (6), whirls (6), flippers (5), vices (5), coils (3), mortars (4),
pistons (4), dominos (4), boosts (3), blinking walls (3), keys and shutters
(3), waypoint rings (3), darkness (3), sliding cups (3), movers, one-way
gates, turning planks, rubber walls, crumbling fades, pulse tiles, wreckers,
plungers, bands, ramps (2 each), wells, warps (1 each). Skims (running a
hole's rim fast pays a chain), the pickup magnet, combos x4.

## Phases

1. Read and list: done (this file).
2. Rules, headless: the board table, the rules (stars, ranks, medals, score),
   the marble's physics and every mechanic as pure modules, with suites.
3. The place: desk, blotter, tray, plate with its holes and pits, shelves,
   the lamp light. First shots.
4. The marble: tilt, camera, the roll. A demo that plays ten seconds.
5. Everything that moves, board by board.
6. Chrome and campaign: HUD, menu and level select, stars, saves.
7. Sound.
8. Demos, coverage, polish.

## State

### Phase 2 (in progress)

- `marble.boards`: the 94 boards as one builder table
  (`board(n, name, pal) { start(...) wall(...) warden(4.2) { at(..) at(..) } }`),
  every kind of part its own verb. Transcribed once from the original's
  LEVELS array (numbers only; the words with plain ASCII dashes, since the
  engine's glyphs are ASCII) and the source of truth from here on.
  Suite `tests/marble/test_boards.ae` (7 cases).

## Kit wishes

(none yet)
