# Magnet (`magnet`)

Original: `../games/magnet` (4,328 lines, 22 rounds). A one-button scrapyard
crane: W A S D drive the gantry, SPACE is the only button (drop the magnet,
it latches onto scrap and the winch hauls; SPACE again lets the load go over
the truck bed, the orange gas skip or the flatbed). 26 shifts and the
Endless Night Shift, medals by par time and two bonus contracts a shift, a
score with an S/A/B/C operator rating and a saved record a shift. Debug
variables `MAGNET_*` (`src/magnet/debug`).

    ./build.sh magnet
    ./run_tests.sh magnet                       (3 suites, 87 cases)
    ./demo.sh magnet 11                         (16 demos: src/magnet/demos)
    AE3D_ROOT=ext/ae3d ./build/magnet

W A S D or the arrows drive, SPACE or ENTER the magnet, ESC or P pause, R
restart, N the next shift after a win, M the board from a pause; in the
board the arrows, ENTER, A to watch the autopilot, S to change the magnet's
paint.

## Phases

| | Phase | State |
|---|---|---|
| 1 | Read and list | done: NOTES.md in full; the tables, constants and formulas taken from index.html |
| 2 | Rules, headless | done: `magnet.levels`, `scrap`, `yard`, `run`, `crane`, `pay`, `menace`, `sim` (with the autopilot) |
| 3 | The place | done: `magnet.stage` (floor, bays, fence, buffers, runway, girder, truck, skip, masts, ridge), `magnet.dusk` (the eight looks, nine point lights), `magnet.art` |
| 4 | The player | done: `magnet.stage` (gantry, trolley, cable, magnet, drop ring, field cage), `magnet.view` (title, working lens, report shot) |
| 5 | Everything that moves | done: `magnet.pile` (the scrap as rigid bodies), `magnet.fleet` (dozers, demolisher, shunter and track, Grubber, flatbed) |
| 6 | Chrome and campaign | done: `magnet.panels` (console HUD, board of 26 + endless, pause, report card), `kit.campaign` saves, medals, paints |
| 7 | Sound | made, never heard: `magnet.sound` (19 sounds and the gantry's hum and the wind) |
| 8 | Demos, coverage, polish | 16 demos shot on both renderers; coverage run; mutation runs; polish not done (below) |

## The engine's features used

- **`ae3d.physics` rigid bodies for the scrap pile** (`magnet.pile`): every
  piece is a body (a cylinder, box, sphere by kind, its mass from its
  kilos) on a static floor, walls and the containers. The heaps are laid
  stacked and settle in the fly-in; a missed load lands and rolls; the
  shunter and the wrecking ball knock pieces about. The rules lead only
  where the magnet touches a piece (its pull, the cable's hold: the body
  goes kinematic at the hook) and the bodies lead everywhere else; where a
  piece lies is written back into the rules, which is what the pull, the
  Grubber's choice of target and the autopilot read. The same rules run
  with no bodies (`Run.bodies` false) and the suites play whole shifts so.
- `kit.parts` models with groups (gantry, truck), and pools for the pieces
  (a piece is a few instanced solids: a drum is a cylinder and two rings;
  one pool a kind of solid, so the whole yard is a handful of draws).
- The engine's own sky by the hour for the eight looks (`kit.look`), fog,
  bloom, contact shadows, nine point lights; `ae3d.particles` through
  `kit.sparks`; `kit.sfx` on `ae3d.synth`; `kit.chrome` on `ae3d.hudvg`;
  `kit.campaign` for the saves.
- The plate girder is a ghost (`BLEND_ALPHA`, alpha .42), the port's
  answer to the original's X-RAY crane.

## What is there, against the original

Every mechanic of NOTES.md runs in the rules and is drawn: the one-button
loop (drop, pull, grab, haul, let go); the gantry (speed falling with the
load, the jammer's drag, the working limit with its clunk and shove, the
swinging cable under wind and telegraphed gusts); the 13 kinds of scrap (the
CRT that shatters if swung, the gas bottle that goes in the skip, prize
brass, steel coils that cook the magnet, copper at x2, jammers, car wrecks);
the three bays (truck, skip, flatbed x1.6) with their bullseye ellipses and
their pay (chain x1+.16n, +30% bullseye, +15% on target); score with its
chain, prize, copper, big-load and flatbed multipliers, the clock's payout,
the S/A/B/C rating; the 26 shifts of the original's table (every one's
numbers, eased targets, looks) and the Endless Night Shift (waves, +22 s);
the 16 bonus contracts with live progress; medals (truck, par, contracts)
and the saved bests; bulldozers, the demolisher's two jibs, the shunter's
published timetable and its LINE CLEARED bonus, the Grubber with its
catch-up and its brass theft, the flatbed's cycle; the coil's heat; the
final load; the truck driving off on a win; the title, the board, pause and
the report card; the eight looks; the magnet's five paints (unlocked by
medals); the autopilot ("A" in the board).

## What is not there

- **Nobody has played it or listened to it.** Every run was hidden and
  silent. Feel, balance and every sound are unchecked by a person. The
  pile's physics feel (how heavy a dropped fridge is, how a heap settles)
  was seen in shots only.
- **Keys were pressed only through `input.inject_key`** (demos 15 and 16:
  the board's arrows and Enter, and ESC for the pause card); W A S D and
  SPACE in play are read from the same actions and driven by the demos'
  table and the autopilot, not by injected keys. S (paint), A (watch), N, M,
  R and P were never pressed. No mouse, no touch, no gamepad, no mute key.
- **The look is not matched side by side** with the original: no
  procedural horizon band with tip heads or skyline silhouettes (a ring of
  soft hills hazed by fog instead), no instanced debris fields or
  containers outside the fence, no light shafts over the bays or the
  additive bullseye shaders (a thin emissive ring at the bay), no painted
  oil stains and chevron decals on the floor beyond the bay's frame and the
  limit strip, no screen-edge arrows to the bays, no floating load tag
  (the console says what hangs on the hook), no dust motes in the air, no
  ground-bounce light, no film grade pass (kit.look's bloom and contact
  shadows instead), no per-shift briefing card (a banner is not shown;
  the board says it).
- **The floodlights are lamps on masts that are lit at night only**; the
  masts' lamp banks do not flicker.
- **The training hints** (`teach`) are not shown.
- **Save of the paint**: the chosen paint is for the session; medals and
  records are saved (`magnet.save`).
- The autopilot wins shift 1 (it hauls about 24 kg/s); it was not run to
  the end of every shift (it is held to 20 seconds of each, by the suite).
- Frame rate: 600 frames of shift 22 or 26 on the autopilot take 5.6 to 6.7
  seconds on Vulkan (the whole run, start-up included) and about 10 on
  OpenGL. No frame-time probe was run in a window.
- Coverage (`./coverage.sh magnet`): 94.9% of the 7,020 lines of the game and
  the kit it uses run by the suites and the demos together (83.5% by the
  suites alone, 74.9% by the demos alone). What neither runs: main's keys
  for S, A, N, M, R and P, the pause card's first 15 frames' worth of
  physics (the bodies keep falling under a pause), and the kit's figure
  modules, which Magnet does not use.

## Where the port differs from the original, on purpose

- **The coil's heat has its signs the right way about.** The original's
  `stepHeat` adds `+COOL_RATE` while idle and a negative rate while the
  magnet is down or loaded, so its coil cooks while stowed and the gauge
  falls while working. Here holding the current cooks it and stowing cools
  it (what its comment and the shift's briefing say).
- **A winning final load wins.** The original's end test for the final load
  (`finalT > 1.2` with nothing held) fires while the truck is still
  driving off, so the shift is lost after the last load is delivered.
  Here the test is off once the truck is leaving.
- **No quarter-load milestone bonuses.** The original's `milestone` starts
  at 1 (truthy), so its `!milestone` guard never opens: the +40 kg bonuses
  never paid. Not ported.
- **Shift 10 (Bulldozer) asks for HAUL A PRIZE LOAD** where the original
  asked for SECURE EVERY BOTTLE on a shift with no bottles (an unmeetable
  contract that capped it at two medals). A suite checks that every
  shift's contracts can be met by what is on it.
- **The pieces' heaps settle on the engine's physics** where the original
  placed them stacked and still; a missed load rolls where the original's
  stopped dead on the dirt. A heap's pieces are dropped a layer apart and
  take about a second to lie down (the camera's fly-in covers it).
- The delivered load in the bed is the real scrap hauled, laid in the
  original's 3 x 5 x 2 slots, as the original does; the flatbed's deck
  and the skip show their loads too.
- The lens is a wider rig than the original's fit-and-recentre solve (a
  hook-following focus pulled toward the bay, the distance authored by the
  job); the original's solve projected six points each frame.

## The rules (phase 2)

Pure modules, no engine: `sim.open(index, seed)`, `sim.begin(r)`,
`sim.step(r, controls, dt)`; what a frame said is left in `kit.juice`.

- `magnet.levels`: the 26 shifts and the endless night as a builder table
  (`shift("Name", target, seconds) { yard(...) wind(...) specials(...) ... }`),
  the 16 contracts' words.
- `magnet.scrap`: the 13 kinds.
- `magnet.yard`: the bays, limits, lanes, containers.
- `magnet.run`: a shift's state.
- `magnet.crane`: the gantry, the cable, the pull and the grab, the button,
  heat, wind, the bulldozers' hit.
- `magnet.pay`: what a load is worth, the contracts, medals, rating.
- `magnet.menace`: dozers, demolisher, shunter, Grubber, flatbed.
- `magnet.sim`: the frame, laying the yard, the autopilot.

## Tests

`./run_tests.sh magnet`: three suites, 87 cases: test_levels (16: the
table, eased targets, contracts feasible, scrap kinds, the yard), test_sim
(52: laying, the button, what a bay pays, what bites, the end of a shift,
the autopilot over every shift), test_show (19: sounds and bursts the rules
ask for over eight shifts' play all exist, the lens's rigs, the HUD's
words, the pieces' solids, the nine lamps and the looks, and the stage, the
fleet and the pile of rigid bodies built on a headless engine and followed
one frame: a piece taken by the magnet is a kinematic body, let go it is
dynamic, in a bay it is parked, a new shift's pieces get bodies of their own
kind and the last shift's leave).

`mutate.sh` was run for 27 mutations of the rules, the table, the stage, the
pile, the lens and the lights: 7 survived the first suites (the chain's
16%, the bullseye threshold, the grab range, the jammer's buzz, the dozer's
cool-down, the shunter's cycle, the line-cleared bonus) and were closed with
new cases (the on-target threshold and the flatbed's dwell were found
unprotected on the way); all are killed now. The physics itself (a heap settling, a load rolling) is stepped
only by a running engine and is seen in the shots, not tested.

## Shots

`shots/magnet/`, each on Vulkan (`-vk`) and OpenGL (`-gl`): `title` (the
board over the yard), `play` (the opening), `haul` (the autopilot's third
load), `win` and `lose` (the report cards over the truck driving off),
`flat` (the flatbed's bullseye), `board` (the arrows moved over the cards),
`pause`, `demo5` to `demo12` (gusts, the gas skip, a bulldozer, the coil's
burnout, the shunter, the Grubber, the flatbed, the demolisher), `night`,
`endless`, `skin`.

## Kit wishes

- **`parts.move(m, group, x, y, z)`**: shift and place in one call. A shifted
  group does nothing until `parts.place` (the first two shots had the gantry
  at the origin); every game that moves a group each frame writes the pair.
- **A multi-solid piece in pools** (`magnet.pile`'s `kind_parts` table and
  `put_piece`): a thing drawn as a few coloured solids that move and turn as
  one, from shared pools of box, cylinder, ball and rock, with its own
  colour per part and a tone. Skyhook's and Golf's props want the same.
- **A rigid-body mirror of gameplay items** (`magnet.pile.frame`): the rules'
  item leads while the game holds it and the body leads otherwise, written
  back each frame. Hay Run's `tumble` is the same shape with a cylinder.
- **A ghosted model helper** (`BLEND_ALPHA` at a set alpha, shadow kept) for
  an X-ray part.
