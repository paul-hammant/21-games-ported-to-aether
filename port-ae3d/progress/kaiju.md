# Kaiju! Toy City Rampage on ae3d: progress

The port of `../games/kaiju` (5,288 lines of three.js) to ae3d in Aether.
Design target: the game's `NOTES.md` and how it plays; the JavaScript is
reference for numbers only.

    ./build.sh kaiju
    ./shoot.sh kaiju <name> [KAIJU_...=...]
    ./run_tests.sh kaiju

## What the game is (from NOTES.md and the tables)

A 40 m toy-scale monster in a sunny, dusk or night tilt-shift toy
metropolis. WASD lumbers (camera-relative), Shift RUSHes (stamina), Space
leaps (held: higher), Space again SLAMs, F (or the right button) is the
ATOMIC BREATH (held, or latched), Q ROARs, E unleashes KAIJU FURY once the
RAMPAGE meter is full. Flatten the city's share before the clock dies AND
clear its BONUS GOALS. 22 cities, three skies, civilians who panic,
traffic, tanks, gunships, dive-bombing jets, artillery silos, hunter
drones, war blimps, off-map barrage zones, Subterra worms and the TITAN,
the MECHA-GORILLA boss, WAR HAULERs, six MUTATORS, four skins, three
difficulties, ranks and endless medals, stars and best scores. ENDLESS
RAMPAGE: waves forever, the city rebuilds itself.

## Phases

1. Read and list: done.
2. Rules, headless: in progress. `kaiju.cities` (the tables, a builder,
   R24's pace pass applied as the original does), `kaiju.world` (the city
   laid as the original lays it, every record, damage and kills, money,
   combo, rage and fury, goals, waves, endless).
3. The place:
4. The player:
5. Everything that moves:
6. Chrome and campaign:
7. Sound:
8. Demos, coverage, polish:

## How the port is held to the original

The original's own code, cut out of `index.html` and run in node, is the
oracle for the numbers: the pace pass gives every city's target and clock
(`tests/kaiju/test_tables`), and `buildCity`'s generator gives the blocks'
count, places and heights for cities 1, 9 and 22 (`test_rules`), which the
port reproduces exactly (the original's Park-Miller generator, seeded by the
level, is ported as it is).

## Tests (tests/kaiju)

- `test_tables`: the campaign, mutators, skins, difficulty, ranks, medals,
  the star rule. Pure.
- `test_rules`: the city's layout. Pure.

## Kit wishes

## Not there yet

Everything after the rules.
