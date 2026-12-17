# Hay Run (`hayrun`)

Original: `../games/hayrun` (7,281 lines, 25 rounds). A tractor and a
trailer of round bales, one 870 m lane to the barn, 22 contracts and a Hay
Rush mode. Debug variables `HAYRUN_*` (`src/hayrun/debug`).

    ./build.sh hayrun
    ./run_tests.sh hayrun
    ./demo.sh hayrun 22            (24 demos: src/hayrun/demos)
    AE3D_ROOT=ext/ae3d ./build/hayrun

W/S drive (hold W through the countdown for a launch), A/D steer, Space the
handbrake, H the horn, Esc or P pause, R restart; in the menu the arrows,
Enter, A to watch the autopilot.

## Phases

| | Phase | State |
|---|---|---|
| 1 | Read and list | done: NOTES.md in full; the tables, constants and formulas taken from index.html into three spec notes (not kept in the repo) |
| 2 | Rules, headless | done: `hayrun.route`, `levels`, `run`, `load`, `drive`, `things`, `gates`, `sidejobs`, `sim` |
| 3 | The place | done: `hayrun.place` (the land as a physics height field, the lane, river, bridge, barn and yard, trees, humps; a contract's hour, fog, cloud and rain) |
| 4 | The player | done: `hayrun.cast` (tractor, trailer, bales), `hayrun.view` (menu orbit, chase boom, delivery shot), demo 1 |
| 5 | Everything that moves | done: `hayrun.cast` (every hazard and the gates), `hayrun.tumble` (fallen bales as rigid bodies) |
| 6 | Chrome and campaign | done: `hayrun.panels` (HUD, contracts' grid, pause, end card), `kit.campaign` saves |
| 7 | Sound | made, never heard: `hayrun.sound`, 34 voices and the diesel, the rumble, the squeal |
| 8 | Demos, coverage, polish | 24 demos shot on both renderers; `coverage.sh` run; polish not done |

## The engine's features used, and the one that is not

- **A height field** (`physics.heightfield`, drawn with `heightfield_draw`):
  the land's 151 by 191 grid of heights, the same grid `hayrun.route` reads
  bilinearly for the rules.
- **Rigid bodies for the load once it has fallen** (`hayrun.tumble`): a
  bale over the rail becomes a dynamic cylinder on the height field, thrown
  with the speed the rules gave it; where it rolls to is written back into
  the rules' bale, so driving over it reloads it where it lies.
- **`ae3d.vehicle` is not used.** It is a racing car (tyres by slip and
  load, a drivetrain, 400 Hz); Hay Run's tractor has no side slip at all
  (it goes where it points, 16.5 m/s at most, a yaw clamp for the
  handbrake), and the bales on the deck are a friction model of its own
  whose numbers are the game (what spills and what does not). By the plan's
  rule ("the game's own motion where the feel is the game") both are pure
  code from the original's numbers, stepped headless with suites. This was
  decided on reading the numbers, not after trying the engine's car and
  failing: no attempt with `ae3d.vehicle` was made.
- `ae3d.weather` for rain and the night storm, `kit.look` for the hour, fog
  and cloud, spot lights for the headlights, `kit.sparks` / `kit.sfx` /
  `kit.chrome` / `kit.campaign` / `kit.parts` / `kit.paint` as Harvest Day.

## What is there, against the original

Every mechanic of NOTES.md runs in the rules and is drawn: the 22 contracts
and the Hay Rush with the original's clocks; the lane (the original's 21
waypoints, 869.6 m, the bridge deck over the river); the launch on W through
the countdown; steering that tightens with speed, the handbrake slide, the
verge's pull, the clock draining off the lane, the winch; humps; the load
(eleven slots, three across and two nestled on top, static and sliding
friction, rails, spills, the warnings, wet and icy decks, the heavier
trailer); reloading a fallen bale; golden and windfall bales; mud; logs and
rocks; cattle and the horn; sheep; oncoming lorries and the near miss; jump
kickers with big air; bulls; farm barriers with their amber lamp; flooded
fords; black ice and the ice line; the level crossing, its booms and the
freight train; eight gates with their perfect lines and the streak; the
clean-driving combo; the two side jobs; the barn's unload; stars, ranks S to
C, the next-star hint; saved bests and unlocking; rain, fog, night and
headlights; pause; the autopilot ("A" in the menu).

## What is not there

- **Nobody has played it or listened to it.** Every run was hidden and
  silent. Feel, balance and every sound are unchecked by a person.
- **Keys were never pressed**: the menu's arrows, Enter, pause, restart,
  the end card's keys are written and compiled; no run exercised them. No
  mouse on the menu, no digit keys, no mute key, no gamepad.
- **`ae3d.vehicle`** (above).
- **The look is not matched side by side** with the original: no wind-swayed
  grass or flowers, no far hills, farmhouse, water tower, haystacks,
  windmill, field cattle or roadside fences and milestone posts; no skid
  marks, exhaust, speed lines, off-lane vignette or screen rain; no blob
  shadows; the gates have no banner text or light curtain; the dial is a
  number and a bar, not a painted gauge; no route-bar markers for golden
  bales; popups are the kit's (not kept clear of the HUD); the end card has
  no star pop-in. The ground is one picture at 1.5 m a texel and reads soft
  close to the camera.
- **The camera does not avoid trees** (the original's canopy cull and
  camera unstick); only a gate's posts get out of its way.
- **Track records** (best time a contract) are not kept: `kit.campaign`
  keeps stars, best score, time to spare and a count (used for perfect
  gates).
- **The intro tips queue** is only the first toast; the per-hazard tips are
  not shown.
- **The trees are not the original's forest**: a fixed pattern along the
  verges (the original's came from its one shared random stream, which is
  not reproduced), so the scenery colliders differ. The humps' side-to-side
  offsets likewise.
- The autopilot wins 17 of the 23 on seed 1 and reaches the barn on all of
  them (it loses bales on the crowded ones and comes in under quota).
- `hayrun.tumble` has no suite (the engine's physics is stepped only by a
  running engine); it is seen in the demos.

## Where the port differs from the original, on purpose

- **A kicker's flight lasts until the wheels are down.** The original ended
  a jump after one second whatever its height, so its longest jumps fell
  back onto the spring and were never paid, and "big air 1.2 s" could not
  be met.
- **Side jobs work.** The original's run clock stayed at 0 during play, so
  kept jobs read HOLD all run and were never paid; "clean combo x3" paid
  twice; the run's jobs were drawn from the wall clock and could differ
  from the menu's preview. Here they are drawn from the contract's seed,
  read OK after five seconds, and pay once.
- **A lorry swerves away from the rig.** The original's sum sent it out
  past the rig on the rig's own side (its comment says "swerves round the
  rig").
- **The scatter has a third, closer pass.** The original dropped what did
  not fit after two passes; on its crowded last contracts that was every
  bull, barrier and ford (found by the suite that counts them).
- **Reversing into something stops the rig** by how squarely its tail hit;
  the original judged every hit by the nose.
- **A layout is drawn with the original's generator** (its 31-bit LCG in
  doubles, rounding as JavaScript did, in the original's order of draws),
  so contracts are laid as the original's method lays them; this was not
  checked position for position against the page. What is random while
  driving is one seeded `kit.rng` a run.
- Hit-stop and shake are the kit's (`kit.juice`), not the original's sums.

## The rules (phase 2)

Pure modules, no engine: `sim.open(index, seed)`, `sim.begin(r)`,
`sim.step(r, controls, dt)`; what a frame said is left in `kit.juice`.

- `hayrun.route`: the land (hills, two pads, the river) on its grid, the
  lane's 901 samples, the bridge, the humps, lateral and along.
- `hayrun.levels`: the contracts as a builder table.
- `hayrun.run`: a run's state, the deck's slots, the layout's generator.
- `hayrun.load`: the bales on the deck and off it.
- `hayrun.drive`: the tractor, the lane under it, the hop, crashes, the
  trailer.
- `hayrun.things`: laying a contract's lane; every hazard; the horn.
- `hayrun.gates`, `hayrun.sidejobs`.
- `hayrun.sim`: the frame, the countdown, the clock and combo, the barn,
  the card's sums, the autopilot.

## Tests

`./run_tests.sh hayrun`: five suites, 149 cases: test_route (19),
test_drive (39), test_things (39), test_sim (25), test_show (27: sounds,
particles, screen, camera, demos, models, with no window). 57 mutations
were run with `mutate.sh`: 56 killed after three gaps were closed (the
jackknife's limit, a gate's line width, the headlights' power); one
survives and is equivalent (`surface`'s early return inside the lane's
half width gives what the blend gives there).

Found by the suites: neighbouring bales sliding together lost 60% of their
speed to a rounding-sized "overlap"; the kicker's cut-off flight; the
crowded contracts' missing hazards.

`./coverage.sh hayrun`: of `src/hayrun`'s 4,912 lines the suites or the
demos run all but about 90. Suites alone: the rules 97.6 to 100% a module
(`drive` 98.7, `things` 97.9, `sim` 97.6, `load`, `gates`, `route`, `run`,
`levels` 100), `cast` 93, `view` 90, `sound` 88; `place`, `tumble`,
`main.ae` and nearly all of `panels` are run only by the demos (a demo run
counts as run, not as checked). Neither runs: the pause card
(`panels.paused`, 18 lines), the keys in `main.update` and `menu_keys` (21),
`debug.kind_named` (14), and in the rules ten lines of `things.crossing`
(the lowered boom as a wall) and three of `things.bull`.

## Shots (both renderers, in `shots/hayrun/`)

`menu`, `first`, and `demo1` to `demo24`. Opened and looked at: `first`
(both renderers: the same picture, but the trees and the rig cast no
shadow on OpenGL at that frame; ENGINE_GAPS), `menu` (OpenGL), `demo3` the
handbrake spill with two bales lying as rigid bodies (Vulkan), `demo6` off
the bridge (OpenGL), `demo7` the win card (Vulkan), `demo8` the fail card
(Vulkan), `demo13` the night storm with headlights (both), `demo14` dusk
at the bridge (OpenGL), `demo18` a cow at a gate (Vulkan), `demo20` a
ford, a lorry and a kicker in the rain (OpenGL), `demo22` the level
crossing's train and a fallen bale (OpenGL). Also `bull` (a bull met head-on by the gate, Vulkan), `barrier` (two
farm barriers down across the lane in the rain, OpenGL) and `ice` (three
sheets of black ice, OpenGL), staged with `HAYRUN_NEAR`. The rest were made
and not opened; sheep scattering (`sheep`, `demo14`'s flock) has not been
seen in a picture by anyone.

Frame rate on the last contract (The Frozen Festival, night, rain, 38
things on the lane; AE3D_PERF over 600 hidden frames at 1280x720): Vulkan
98 fps, OpenGL 86 fps.

## Kit wishes

- A **track record** (best time) beside best score in `kit.campaign`; Hay
  Run's "Time used" has nowhere to be kept.
- `kit.rig`: `hayrun.view` is a second chase camera (after `harvest.view`)
  with the same shape: a pure `step` to numbers and an `apply`.
- A **lane** module for games on a spline (samples an equal arc apart,
  lateral and along, nearest in a window): `hayrun.route` has one that the
  runners could share.
- `kit.parts.pool` copies seen through (`see_through` in `hayrun.cast`
  sets the alpha, the blend and the material's blend: ENGINE_GAPS'
  Ghosthunt note).
