# Ghosthunt on ae3d: progress

The port of `../games/ghosthunt` (brief: its `NOTES.md`): first person in a
dark mansion, a spirit lantern and a viewfinder. Aim, click, the wisp bursts
into sparks. Fourteen floors (the NOTES say 13; the last round added the
Reliquary, the boss floor), fifteen species and the Matriarch, per-floor
curses, the seance table, the endless Vigil, combos, bounties, the spirit
storm, the salt circle, star-gated reloads, S/A/B/C ranks, three hearts,
1-3 stars a floor, bests saved.

Build, test, look:

    ./build.sh ghosthunt
    ./run_tests.sh ghosthunt
    ./shoot.sh ghosthunt <name> GHOSTHUNT_LEVEL=3 ...

## Modules (src/ghosthunt)

| Module | What | Engine? |
|---|---|---|
| `dice` | the one seeded generator (mulberry32, as the original's floors) | no |
| `bestiary` | the species table, a builder | no |
| `floors` | the fourteen floors, their curses and palettes, the Vigil's moods and wave mix, ranks; a builder | no |
| `rules` | a hunt's numbers: catch points, combo, hearts, flash, sense, storm, salt, pressure ladder, orders, a win's tally; events out | no |

## Phases

1. Read and list: done (this file).
2. Rules, headless: in progress. `dice`, `bestiary`, `floors`, `rules`.
3. The place: the mansion built from the floor table (walls, wainscot,
   pillars, partitions, props, chandeliers, sconces, windows), its look
   (fog, moon fill, the lantern's spot with shadows, bloom, grade).
4. The player: walk, look (the mouse locked), the lantern as a view-model,
   the snap.
5. Everything that moves: every species, poltergeists, salt, seance, storm,
   the Matriarch, the Vigil.
6. Chrome and campaign: HUD, title, floor select with stars and locks,
   reloads, win/lose/pause cards, saves.
7. Sound.
8. Demos, coverage, polish.

## Tests (tests/ghosthunt)

- `test_bestiary`: the table and the dice (5).
- `test_floors`: the floor table, new species, ranks, the Vigil's mix (8).
- `test_rules`: catching, harm, flash and sense, storm and salt, the
  pressure ladder, orders and the end (47).

Mutations tried and killed: the combo cap, sense regrowth under a curse,
the storm meter's bleed, the grain returned by an order, the A rank's
threshold, the dice.

## Departures from the original, on purpose

- THE SILENCE says "spirit sense recharges twice as slowly"; the original's
  code multiplied the regrowth time by 0.5, making it twice as fast. The
  port follows the note.

## Kit wishes

(none yet)
