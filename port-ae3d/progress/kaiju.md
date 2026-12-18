# Kaiju! Toy City Rampage on ae3d: progress

The port of `../games/kaiju` (5,288 lines of three.js) to ae3d in Aether.
Design target: the game's `NOTES.md` and how it plays; the JavaScript is
reference for numbers only.

    ./build.sh kaiju
    ./run_tests.sh kaiju
    ./shoot.sh kaiju <name> [KAIJU_...=...]
    ./demo.sh kaiju <n>
    AE3D_ROOT=ext/ae3d ./build/kaiju          # by hand: the title first

## What the game is (from NOTES.md and the tables)

A 40 m toy-scale monster in a sunny, dusk or night toy metropolis. WASD
lumbers (camera-relative), Shift RUSHes (stamina), Space leaps (held:
higher), Space again SLAMs, F (held) or the right button (latched) is the
ATOMIC BREATH, Q ROARs, E unleashes KAIJU FURY once the RAMPAGE meter is
full. Flatten the city's share before the clock dies AND clear its BONUS
GOALS. 22 cities, three skies, civilians who panic, traffic, tanks,
gunships, dive-bombing jets, artillery silos, hunter drones, war blimps,
off-map barrage zones, Subterra worms and the TITAN, the MECHA-GORILLA,
WAR HAULERs, six MUTATORS, four skins, three difficulties, ranks and
endless medals, stars and best scores; ENDLESS RAMPAGE (waves forever, the
city rebuilds itself).

Keys (as the original): W A S D or the arrows lumber, Shift rushes, Space
leaps and slams, F breathes (held), the right button latches the breath,
Q roars, E is fury, P or Escape pauses, R goes again, Enter plays (the next
city from the title; next or retry on the card), 1-9 pick a city on the
select screen, M mutes. A gamepad: left
stick, A leap, B rush, X breath, Y roar, Start pause (bound, never tried).

## Debug starts (kaiju.debug)

`KAIJU_LEVEL=n` (#lvN), `_ALL=1` (#all), `_ENDLESS=1` (#endless),
`_SCREEN=title|select|pause|win|lose`, `_DEMO=n`, `_BOT=1` (DBG.auto),
`_SPAWN=tank,heli,jet,silo,drone,blimp,worm,titan,mech,hauler` (the DBG
warps: put beyond the monster from the lens), `_GOD=1`, `_FURY=1`
(DBG.fury), `_RAGE=n`, `_BREATH=1`, `_CHARGE=n` (DBG.charge), `_HP=n`,
`_POS=x,z`, `_YAW=r`, `_WAVE=n` (DBG.wave), `_SQUASH=n` (DBG.squash),
`_BARRAGE=1` (DBG.barrageNow), `_STILL=1` (a portrait: the army holds),
`_SKIN=k`, `_DIFF=k`, `_SEED=n`, `_LOG=1`, `_HUD=0`, `_SAVE=path`
(build/kaiju.save by hand, none on a scripted run), `_SOUND=1`, `_MUTE=1`;
the look: `_EXPOSURE`, `_HOUR`, `_HERO`, `_GRADE=0`. `_NEEDS=1` prints a
demo's "<frames> KAIJU_DEMO=n".

## Demos (kaiju.demos, KAIJU_DEMO=n)

1 city 1 rampaged by the autopilot to its end card (won with 84 s left, 3
stars; the original's autopilot: 51/45 in 47 s, 75 s left) · 2 the drop-in
· 3 lumber and trample · 4 TRAMPLE RUSH · 5 leap, held, SLAM · 6 the ATOMIC
BREATH auto-aimed · 7 the ROAR · 8 KAIJU FURY · 9 tanks · 10 gunships · 11
a jet's bomb run · 12 a silo · 13 the Mecha-Gorilla · 14 hunter drones · 15
the crowd's panic · 16 a war blimp and a SKY SLAM · 17 a barrage · 18 a
worm · 19 the Subterra Titan · 20 a War Hauler · 21 a dusk raid · 22 Neon
Night · 23 ENDLESS · 24 the title · 25 the city select · 26 the pause card
· 27 the win card · 28 the loss card · 29 Iron Tide by the autopilot · 30
BLITZ · 31 rubble · 32 a portrait of the army.

## Modules (src/kaiju)

| Module | What | Engine? |
|---|---|---|
| `cities` | the 22 cities (a builder; R24's pace pass as the original applies it), mutators, skins, difficulties, ranks, medals, the star rule | no |
| `world` | a run as numbers: the city laid with the original's own generator, every record, damage and kills, money under the combo, rage and fury, goals, waves, spawns, the streets, endless; what happened as kit.juice events and blasts | no |
| `brute` | the monster: walk, trample, rush, leap and slam, the drop-in, roar, the auto-aimed breath | no |
| `army` | the army's minds: tanks, gunships, jets, silos, the mech, drones, blimps, worms, haulers, shells, missiles, barrages, marks, fires | no |
| `streets` | traffic and the crowd | no |
| `rampage` | the frame: slow motion and hit-stop, blocks' collapse, meters, cues, the clock, endless; the tally | no |
| `bot` | the autopilot (DBG.auto) | no |
| `saves` | the save (kit.campaign and a line of its own) | file only |
| `debug`, `demos`, `controls` | env starts, the demo table (a builder), the keys | partly |
| `art` | every picture painted in code | picture only |
| `skyline` | the city drawn: shared instanced solids a block, window grids, roads, plaza, pads, trees, hills, lamps | yes |
| `monster` | the kaiju: a rig of 18 joints of shared solids (a builder), posed from the run | yes |
| `troops` | the army and the street life through shared solids; unit plans as kit.parts models with no engine | yes |
| `blasts` | particles, rings, debris, rubble, scorches, marks, barrage plates, the breath, fury's ring | yes |
| `mood` | the three skies, the rim and hero lights, the grade per sky | yes |
| `lens` | the chase arm, its solver, lens parting, the menu orbit | yes |
| `panels` | the HUD (ae3d.hudvg) and the minimap | yes |
| `menus` | title, city select, pause, end card (ae3d.menu) | yes |
| `noises` | every sound and the adaptive score (ae3d.synth through kit.sfx) | yes |
| `game` | the frame | yes |

## Phases

1. Read and list: done.
2. Rules, headless: done.
3. The place: done. Shots `p3-first`, `p3-dusk`.
4. The player: done. Shots `p4-bot`, `demo3` .. `demo8`.
5. Everything that moves: done: every unit, every hazard. Shots `p5-army`,
   `demo9` .. `demo20`, `demo32`.
6. Chrome and campaign: done. Shots `demo24` .. `demo28`, `demo1`.
7. Sound: written, never heard (hidden runs play on the headless mixer). A
   person has to play it with sound on.
8. Demos, coverage, polish: 32 demos shot on both renderers (`demoN-vk`,
   `demoN-gl`); `coverage.sh` run (below); frame rate measured: Iron Tide
   (the heaviest city, the autopilot, 1280x720, hidden) ran 1,200 frames in
   11 s on Vulkan (about 110 a second) and 20 s on OpenGL (about 60),
   start-up included.

Both renderers gave the same picture in every pair looked at.

## Coverage (coverage.sh kaiju, the suites and the 32 demos)

| Module | lines | suites | demos | either |
|---|---|---|---|---|
| army | 914 | 83% | 96% | 97% |
| blasts | 491 | 85% | 98% | 99% |
| brute | 841 | 75% | 89% | 91% |
| world | 1656 | 81% | 88% | 91% |
| game | 492 | 0% | 84% | 84% |
| menus, panels, noises, mood | | 0% | 95-100% | 95-100% |
| saves | 79 | 62% | 57% | 81% |
| all of kaiju and the kit it uses | 11012 | 73% | 83% | 94% |

What neither ran, then: a worm, a hauler or a blimp killed (now held by
`test_army`), parts of the breath's and the roar's hits on rarer units,
the screens' clicks (a person's), the save's file path on a hand run.

## How the port is held to the original

The original's own code, cut out of `index.html` and run in node, is the
oracle for the numbers: the pace pass gives every city's target and clock
(`test_tables`), and `buildCity`'s generator gives the blocks' count,
places and heights for cities 1, 9 and 22 (`test_rules`), which the port
reproduces exactly (the original's Park-Miller generator, seeded by the
level, ported as it is; `int` overflowed it at first: it is a `long`).

## Tests (tests/kaiju), all passing (81 cases in 4 suites)

- `test_tables` (12): the campaign, mutators, skins, difficulty, ranks,
  medals, the star rule. Pure.
- `test_rules` (19): the city's layout, a block's armour and the target,
  difficulty and mutator clocks, a collapse's pay (the first of a chain at
  0.9, as the original's order has it), the chain, the meter, the target
  asking for the goals and the goal winning it, the alert, fury, the
  monster hurt (i-frames, the spawn shield, death), walking, the drop-in,
  the rush, the leap and slam, the roar, the breath. Pure.
- `test_army` (29): each unit's mind against a still monster (a tank's
  aim and shell, the fire gate, a gunship's missile, a silo's shell, a
  jet's run, a worm's rear and slam, a drone's burst, a SKY SLAM, a
  hauler's salvo on the roads, the mech's shells, stomp and overdrive, a
  barrage), the crowd and the traffic, the waves, the boss's cue, time up,
  the tally, fury's eleven seconds, endless's waves, its mutator director,
  its wave pay and the rebuilt city; a worm, the titan, a hauler and a
  blimp brought down (what each pays under the chain and the mutator, the
  goal counted, the corpse sinking, the blimp crashing). Pure.
- `test_engine` (21): a headless engine: the keys, every city laid in its
  window grids, the monster's rig, height, skins and slam pose, every unit
  laid into the shared pools (a dead one not), the rubble, debris and
  scorch a collapse leaves and the rebuild sweeping them, a hit's side, the
  lens's arm and its parting, the save written and read, the unlocks, the
  demos' table and its timing, the autopilot walking at a tank and clearing
  city 1 by itself inside its clock.

Mutations tried and killed (one line broken, the suite run, restored): the
pace pass's slope, the third star's chain, the city's generator, the
combo's pay, the i-frames, fury's armour, the slam's radius (it survived
the first suite, which slammed from 4 m; the case now slams from 15 m), the
roar's cooldown, the breath's charge floor, a tank's aim time, the fire
gate, a worm's rearing reach, the SKY SLAM, the mech's overdrive, the
second wave's cue, the rebuild at half the city, the panic radius, the
facade's bays, the lens parting, the save's endless wave, a dead tank
drawn, endless's mutator wave, its wave's heal, a worm's pay, a blimp's
fall. The suite also found two faults: the car-top pool was capped at 60
(of 88: half the cars had no roof) and the lens's first frame anchored to
a body yaw of 0.

## Not there, against the original

- Not verified by a person: the game has never been played by hand nor
  heard (every run was hidden and silent), the gamepad and the mouse's
  latch never pressed, the title's skin and difficulty choices never
  clicked.
- The R6 objective arrows and R10's RAMPAGE BEACON over a goal block, the
  options row (bloom, shake), the `#msg` plates.

- The beam is a solid tapered tube of three layers lit by nothing; the
  original's shader wobble (a serpentine bend down its length) and its
  N.V shading are not ported (no lit hook was written for it).
- The inverted-hull outline round the monster (R22) is not drawn: the
  engine's `model_set_outline` is Vulkan-only, so both renderers would not
  match.
- The monster's emissive self-glow at night is the hero light only; the
  crest glows (and burns in FURY) through its pool's emissive.
- Clouds are the engine's own sky clouds, not the original's eighteen
  unlit puffs; stars at night are the engine's.
- Dust is the engine's particles (camera-facing discs; see the Powder and
  Iron Horse notes); R26's soft sprites are not.
- Debris and rubble are the port's own ballistic chunks and instanced
  mounds, not ae3d.breakoff or physics bodies (breakoff is a car's crash
  parts on a rigidbody; a hundred falling slabs a collapse would have no
  suite, as Hay Run found).
- The hauler's beacon column and the blimp's searchlight pool are not
  drawn; the helicopters' searchlight cones neither.
- Threat arrows point at tanks, silos, haulers and the mech (not drones or
  gunships).
- Options (bloom, shake) are not on the title; sound is M (mute).
- Glyphs are ASCII (the original's stars and medal glyphs are Unicode).

## Departures, on purpose

- Panicking citizens run AWAY from the monster down their street; the
  original's turn (`away = P - pos; dir = away > 0 ? 1 : -1`) sent them
  toward it.
- The autopilot slams at the top of its leaps (the original's only leapt).
- The hip mass sits at the hips (y 5): the original's `put(..., -1.1, ...)`
  put it under the street.

## Kit wishes

- `kit.parts` plans with no engine: a model built with `null` still makes
  and instances its meshes; Kaiju uses plans as data (`kaiju.troops`) and
  lays them into shared pools a frame, with per-instance group turns. A
  `plan(name) { ... }` that keeps only the numbers, and a `lay(pools, plan,
  at, facing, turns)`, would serve every game with many units.
- A nested rig (`kaiju.monster`): joints with parents, parts on joints,
  posed from numbers, through shared pools: what Powder's note asks of
  kit.parts (nested groups).
- Immediate-mode pools (`kaiju.troops.lay`): a cursor per pool reset each
  frame, what is not laid dropped.
