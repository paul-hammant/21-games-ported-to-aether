# Lakefish on ae3d: progress

Game: `../games/lakefish` (4,741 lines of three.js; design target NOTES.md).
Program: `src/lakefish/main.ae` -> `build/lakefish`. Debug variables: `LAKEFISH_*`.

## Phases

1. Read and list: done.
2. Rules, headless: done. `lakefish.rules` (18 species, 5 lures, 25 trips, scoring, bonus objectives),
   `board` (the run's state), `fish` (the fish and the wait), `duel` (hookset, tension duel, landing),
   `lake` (heron, frenzy, chum, rises, drift logs, motorboat, lightning, bait thief, steering), `sim` (the frame, the auto-player).
3. The place: not started.

## Deviations from the original (on purpose)

- A weed snag can be shaken free: the original decayed the taps before checking them, so the gauge could never reach 1.
- Holding a diving fish, or an anchored one, shreds the line (NOTES: "the line shreds", "frays the line"): the original's
  16 per second mending cancelled the shredding.
- The auto-player and the fish use one seeded generator (`kit.rng`), so a demo repeats.

## Not verified

(nothing yet)

## Kit wishes

(none yet)
