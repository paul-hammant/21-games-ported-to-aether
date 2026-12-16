# Harvest Day (`harvest`)

The pilot. Original: `../games/harvest` (7,420 lines, 28 rounds). A combine
harvests a fenced plot against the daylight, banks grain at the barn (or the
grain truck), across 34 fields with crows, locusts, tumbleweeds, a rival
farm, supply crates, blitz fields, a storm, wild hogs and an air horn.

## Phases

| | Phase | State |
|---|---|---|
| 1 | Read and list | done: NOTES.md in full, the tables and rules from index.html |
| 2 | Rules, headless | done: `harvest.levels`, `plot`, `day`, `work`, `pests`, `valley`, `sim` |
| 3 | The place | |
| 4 | The player | |
| 5 | Everything that moves | |
| 6 | Chrome and campaign | |
| 7 | Sound | |
| 8 | Demos, coverage, polish | |

## The rules (phase 2)

Pure modules, no engine; a whole day is `sim.field(index, seed)`,
`sim.begin(d)`, `sim.step(d, controls, dt)`. What a frame said (banners,
toasts, popups, sounds, bursts, shake, hit-stop) is left in `kit.juice` for
the picture and the speakers.

- `harvest.levels`: the 34 fields as a builder table; ten plot shapes; each
  field's cells, tonnes, seconds and blitz medals. Held to the original's own
  `planLevels` numbers for all 34 (taken by running it under node).
- `harvest.plot`: the 64 by 64 grid, boulders, bales, mud, sheaves, crates.
- `harvest.day`: the day's numbers, contracts, stars, the end.
- `harvest.work`: driving, collisions, cutting and its chain, pickups, the barn.
- `harvest.pests`: crows, locusts, hogs and the horn, tumbleweeds.
- `harvest.valley`: the grain truck, the rival farm, the storm.
- `harvest.sim`: the frame, and the auto driver ("Watch auto drive").

### Where the port differs from the original, on purpose

- **Four contracts could never be met in the original**: "Finish without
  hitting a boulder", "Use 3 turbo kits", "Lodge less than N%" and "Lose
  fewer than 40 cells to the hogs" are offered and drawn, but nothing ever
  counts toward them (only `ctBreak('clean')` exists). NOTES.md describes
  them as working ("ticks live and dies when the plot is ruined"), so here
  they do: turbo counts kits; the three "keep it" ones are met at a win if
  not broken, and broken at a boulder, at the lodged limit, at 40 cells.
- **Hogs re-aim while wallowing.** The original only ran a hog's re-aim
  timer down while it bolted or charged, so a wallowing hog walked one
  straight line into the fence. Here the timer runs, as the code meant.
- **The auto driver** starts its rows from the south (where the machine
  starts), keeps 12 m inside the fence, goes out by the gate's mouth,
  steers round boulders on the way to the barn too, sounds the horn at hogs
  and hands grain to the truck when it is in reach. NOTES.md calls the
  original's the weakest part of the game. It still loses many of the later
  fields (it wins 1 to 5, 15, 18, 22, 23, 25, 27 on seed 1).
- **Everything random is one seeded generator a day**, so a seed replays.
  (The original's Math.random scatter is not reproduced number for number;
  the level plan and the contracts are.)
- A locust swarm eats about four cells a second, as the original's search
  really finds them at 60 frames a second, not the 22 its comment says.

## Tests

`./run_tests.sh harvest`: test_levels (14), test_plot (16), test_work (48),
test_pests (28), test_valley (31).

## Kit wishes

(the lead's own game: what Harvest Day needed went straight into the kit)
