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
| 3 | The place | done: `harvest.place` (valley, barn, silo, tower, fence, road, pond, windmill, hills), three skies |
| 4 | The player | done: `harvest.machine` (the combine, its reel, wheels, pipe, tank), `harvest.view` (chase, survey, orbit, delivery), `harvest.field` (the crop) |
| 5 | Everything that moves | done: `harvest.actors` (crows, locusts, hogs and the horn's ring, tumbleweeds, the storm, the truck's pad), the rival and the truck in `harvest.machine` |
| 6 | Chrome and campaign | done: `harvest.panels` (HUD card, contracts, minimap, level select, pause, end panel), `kit.campaign` saves, four paints |
| 7 | Sound | made, never heard: `harvest.sound`, 17 voices and the engine and rain |
| 8 | Demos, coverage, polish | 16 demos (`harvest.demos`, `./demo.sh harvest n`), `./coverage.sh harvest`; polish not done |

## What is there, against the original

Every mechanic in NOTES.md runs in the rules and is drawn: the 34 fields
and ten plot shapes; cutting, the tank, the barn pour and the grain tower's
heap; the chain to x6; milestones; golden sheaves; boulders, bales, mud; the
clock, stars, ranks; crows; locust swarms; tumbleweeds; the rival farm;
supply crates (turbo, magnet, grain); blitz fields; the storm (lodging, wet
grip, wind, rain, bolts); wild hogs and the air horn; the grain truck and
road loads; the two contracts a field; four paints unlocked by stars; saved
bests; the three cameras and the delivery shot; pause; the auto driver.

## What is not there

- **Nobody has played it or listened to it.** Every run was hidden and
  silent. Balance, feel and every sound are unchecked by a person.
- **Keys and the menu were never pressed**: the level select's arrows, Tab,
  Enter, A, pause, restart and the end panel's keys are written and compiled
  but no run exercised them (coverage: `main.update` 21 lines, `menu_keys`
  10, `panels.paused` 15 unrun). No mouse on the menu. No gamepad.
- **Night has no headlights** and no fireflies; the sunset look was set but
  never shot.
- **The original's look is not matched side by side.** No windrows behind
  the cut, no ragged fringe at the plot's edge, no dust from the wheels, no
  exhaust smoke, no skid dirt, no grain stream from the pipe (a burst at the
  end of a pour only), no light column over the tower, no medal chips, no
  off-screen arrow to the barn ("way" guidance), no FPS counter. Popups are
  placed by projection and clamped, not kept clear of the HUD.
- **Sounds per event are simpler** than the original's layered tones.
- The camera does not avoid the barn or silo (the original's `clearCamera`
  and `clearSight`), except the end orbit, which keeps to the fence's side.
- Wheel zoom, the T sky toggle and adaptive resolution are not ported.
- The first and last fields are each played by a demo (3 and 14), but the
  auto driver does not win the last one.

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

`./run_tests.sh harvest`, six suites, 155 cases: test_levels (14),
test_plot (16), test_work (48), test_pests (28), test_valley (31),
test_show (18: sounds, particles, screen, camera, demos, the combine's
model). 49 mutations were run against them with `mutate.sh` (48 killed after
three gaps were closed; one survives: a grouped part's own turn is not
asserted, only seen). `./coverage.sh harvest`: 97.9% of 7,081 lines run by
the suites or the demos (suites alone 70.9%).

## Shots (both renderers, in `shots/harvest/`)

`menu`, `first`, `crop`, `hud`, `cutting`, `unload`, `truck`, `horn`,
`storm`, `win`, and `demo1` to `demo16` for those shot: looked at on Vulkan
or OpenGL as noted in the commits; `first`, `crop` were compared pixel for
pixel by eye on both. Frame rate on the first field: OpenGL 62 fps
(AE3D_PERF), Vulkan not read off.

## Kit wishes

(the lead's own game: what Harvest Day needed went straight into the kit)
