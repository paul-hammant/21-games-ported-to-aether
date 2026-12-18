# Magnet (`magnet`)

Original: `../games/magnet` (4,328 lines, 22 rounds). A one-button scrapyard
crane: WASD drives the gantry, SPACE is the only button (drop the magnet,
then let the load go over the truck bed, the gas skip or the flatbed). 26
shifts and the Endless Night Shift, medals by par time and two contracts a
shift, a score and an S/A/B/C rating. Debug variables `MAGNET_*`.

    ./build.sh magnet
    ./run_tests.sh magnet
    AE3D_ROOT=ext/ae3d ./build/magnet

## Phases

| | Phase | State |
|---|---|---|
| 1 | Read and list | done |
| 2 | Rules, headless | done: `magnet.levels`, `scrap`, `yard`, `run`, `crane`, `pay`, `menace`, `sim` |
| 3 | The place | |
| 4 | The player | |
| 5 | Everything that moves | |
| 6 | Chrome and campaign | |
| 7 | Sound | |
| 8 | Demos, coverage, polish | |

## Where the port differs from the original, on purpose

- **The coil's heat has its signs the right way about.** The original's
  `stepHeat` adds `+COOL_RATE` while idle and a negative rate while the
  magnet is down or loaded, so its coil cooks while stowed and the gauge
  falls while working. Here holding the current cooks it and stowing cools it
  (what its comment and the shift's briefing say).
- **A winning final load wins.** The original's end test for the final load
  (`finalT > 1.2` with nothing held) fires while the truck is still driving
  off, so the shift is lost after the last load is delivered.
  Here the test is off once the truck is leaving.
- **No quarter-load milestone bonuses.** The original's `milestone` starts
  at 1 (truthy), so its `!milestone` guard never opens: the +40 kg bonuses
  never paid. Not ported.

## Kit wishes
