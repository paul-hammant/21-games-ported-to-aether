# Porting the Qwen4 games to ae3d

A plan for porting these 21 three.js games to the ae3d engine, written in
Aether, with the same choices as the Amberwick Farm port
(`~/qwen-4-35b-swarm-amberwick-farm/port-ae3d`). Written 2026-12-16 from each
game's `NOTES.md` and a census of what each `index.html` uses (counted with
grep; the games were not read line by line). Nothing has been ported yet.

## The rules, carried over from Amberwick

- **The design target for a game is its `NOTES.md`** (the pitch, the rules,
  the scoring, what each round fixed and why) and the game as it plays. Its
  `index.html` is reference for numbers only: a port is written for ae3d, not
  transliterated.
- **Aether only.** No C, no other languages, no external libraries, no asset
  files. Every one of these games already makes its geometry, textures and
  sound at run time.
- **The engine's own feature for each job.** Where ae3d has the thing (bloom,
  a colour grade, a sky by the hour, particles, a synth, menus, physics), the
  port uses it and does not rebuild the three.js version.
- **Trailing-block builders** for anything that reads as a description: a
  level, a model made of parts, a sound, a HUD, a demo's plan (aether's
  `docs/closures-and-builder-dsl.md`).
- **ae3d is pinned** as a submodule, at the commit Amberwick uses (50256be3)
  unless it has been moved forward by then. It is not moved from inside the
  port, and ae3d is edited only if really needed.
- **Every step ends with screenshots on both renderers**: Vulkan by default,
  OpenGL with `AE3D_API=opengl`. A step that passes its numbers but looks wrong
  is not done.
- **Tests in `tests/`** (`std.spec`), run after every change, at more than one
  level, with mocks at the seams. A new test is shown to fail before it is
  trusted.
- **Debug starts through environment variables.** The originals' URL hashes
  (`#all`, `#lvlN`, `#win`, `#lose`, `#autoN`) and `window.DBG` hooks become
  variables and demo plans.
- **Commit after every working step**, locally. This repository is a clone of
  `realcodebear/qwen4-games`: nothing is pushed and no pull request is opened.
- **Three failed approaches, then write it up** in `ENGINE_GAPS.md` or
  `AETHER_GAPS.md`, work around it, move on.
- A `PROGRESS.md` per game, kept current.

## Size

| | Lines of JavaScript | Port |
|---|---|---|
| Amberwick Farm | about 52,000 | about 43,000 lines of Aether, 24 suites |
| These 21 games | 134,993 in all; 3,885 (Dive) to 11,108 (Marble Labyrinth) each | not started |

The whole set is about 2.6 times Amberwick. A single game is a tenth to a
fifth of it. Two things change the sum:

- **A shared kit.** All 21 were built by one model from one template: the same
  bloom and grade chain, the same level select with stars and saved bests, the
  same pooled particles, floating scores, hit-stop, screen shake, pause, ranks
  and Web Audio blips. Written once in Aether, that is a large part of every
  file not ported again.
- **Rounds of polish.** Each file carries 18 to 33 rounds of fixes for
  three.js problems (exposure, bloom thresholds, z-fighting, camera clipping).
  Many have no equivalent in ae3d and are not ported; some will have a new
  equivalent that has to be found by looking.

## Layout

One port for the set, one program a game, a kit they share:

```
port-ae3d/
  aether.toml  aether.sh  build.sh  shoot.sh  run_tests.sh  coverage.sh
  ext/ae3d/                     the pin (submodule)
  src/kit/<module>/             shared by every game (below)
  src/<game>/main.ae            one program a game: build/<game>
  src/<game>/<module>/          that game's own modules
  src/arcade/main.ae            the landing page: a menu that starts a game
  tests/kit/  tests/<game>/
  shots/<game>/
  PROGRESS.md                   the set: which game is where
  games/<game>/PROGRESS.md      a game's own phases, shots and tests
  ENGINE_GAPS.md  AETHER_GAPS.md
```

`build.sh <game>` builds one; `run_tests.sh [<game>]` runs the kit's suites
and that game's; `shoot.sh <game> <name> ENV=...` writes
`shots/<game>/<name>-vk.png` and `-gl.png`. The scripts are Amberwick's with a
game's name added. `aether.sh` keeps Amberwick's aephysics workaround for as
long as the pin needs it.

## The kit

Built while porting the first game, corrected by the second and third, then
left alone. Each piece is a module with its own suite.

| Module | Replaces (in every game) | ae3d underneath |
|---|---|---|
| `kit.shapes` | `ConeGeometry`, `TorusGeometry`, `RoundedBoxGeometry`, `TubeGeometry`, `LatheGeometry`, `ExtrudeGeometry`, `BufferGeometryUtils.mergeGeometries` | `core.mesh_push_vertex` / `mesh_push_triangle`. The loader has cube, sphere, cylinder, capsule, plane, quad and grid only, so these are needed from day one. |
| `kit.parts` | A `THREE.Group` of primitives with materials: every vehicle, creature and prop | A trailing-block builder (`parts.model(e, "Tractor") { box(...) cyl(...) cone(...) }`) laying instances of shared meshes with a transform and colour each, after Amberwick's `farm.vox` |
| `kit.look` | `EffectComposer` + `RenderPass` + `UnrealBloomPass` + a grade `ShaderPass` + `OutputPass`, ACES tone mapping, `RoomEnvironment` | `engine_set_post` (FXAA, bloom, threshold, intensity), `engine_add_grade` / `engine_set_grade`, `engine_set_exposure`, the engine's sky light. A game's look is one builder block; `ae3d.skypalette` where the look changes by level or hour. |
| `kit.paint` | `CanvasTexture` drawn with the 2D canvas (up to 27 a game) | Pictures painted in Aether and registered with `ae3d.picture.register_rgba`: gradients, noise, stripes, discs, checker, wood, text through the engine's glyphs |
| `kit.sparks` | Pooled particles, `THREE.Points`, sprite bursts, dust, trails | `ae3d.particles` (GPU particles where the count asks), `ae3d.ribbons` for trails and skid marks |
| `kit.juice` | Hit-stop, screen shake, slow motion, floating "+100" scores, combo and chain multipliers, fever meters | `ae3d.gametime` for the clock, `ae3d.worldtext` for numbers in the world; the rest is small pure code, tested without a window |
| `kit.sfx` | Web Audio oscillators, noise bursts and the looped music (3 to 20 nodes a game) | `ae3d.synth` voices and `ae3d.dsp`, declared in builders, after Amberwick's `farm.sound` |
| `kit.chrome` | The DOM and CSS HUD: chips, meters, timers, minimap, off-screen arrows, banners, level cards | `ae3d.hud` and `ae3d.hudvg` (rounded panels, arcs, pills) |
| `kit.campaign` | Level select, 1 to 3 stars, ranks S to F, medals, bounties and bonus goals, skins, unlocks, bests in `localStorage` | `ae3d.menu` for the screens; a save file a game (Amberwick's `farm.saves` approach, or `ae3d.persist`) |
| `kit.controls` | Keyboard, mouse drag, pointer lock, gamepad (three games), touch or pointer handlers (twelve games) | `ae3d.input` actions bound once a game, a gamepad on the same actions. Touch is not ported (desktop). |
| `kit.rig` | The chase, three-quarter, drone and per-state cameras, each rebuilt several times in the notes | The engine's camera driven by pure functions of the game's state; `ae3d.campath` for fly-throughs and attract shots |
| `kit.debug` | `#all`, `#lvlN`, `#win`, `#lose`, `window.DBG`, `shot.mjs` actions | `<GAME>_ALL`, `_LEVEL`, `_DEMO`, `_POS`, `_LOG`; a demo is a plan of inputs over time (Amberwick's `farm.demos`), which also drives the coverage runs |

## The games

Lines are of `index.html`. "Shaders" counts `ShaderMaterial` uses, which are
the costly part: each becomes a lit hook (`docs/lit-hooks.md`), a screen pass
(`docs/screen-pass.md`), or an engine feature that makes it unnecessary.

| Game | Lines | What it is | Leans on in ae3d | Watch for |
|---|---|---|---|---|
| Dive | 3,885 | Freefall down a column of sky through gates | particles, world text, the engine's clouds | 6 shaders; 18 sprite uses; the smallest file |
| Skyhook | 4,034 | Grapple-swing between floating isles | a pendulum of its own, overlap queries | 12 shaders, 1 render target |
| Magnet | 4,329 | One-button scrapyard crane | `ae3d.physics` rigid bodies for the scrap pile | 8 shaders; 9 point lights |
| Rapids | 4,667 | Whitewater raft, alternate paddling | `ae3d.water` or `ae3d.shallow`, wakes, buoyancy | 23 painted textures; the river's flow |
| Powder | 4,730 | Snowboard trick run down 17 mountains | height field, ribbons for tracks, weather's snow | gamepad; long streamed slopes |
| Lakefish | 4,742 | Dock fishing with a tension duel | water, ripples, Amberwick's `farm.fishing` as a pattern | 14 painted textures; per-state camera cuts |
| Kaiju! | 5,288 | Monster flattens a toy city | instancing, `ae3d.breakoff` / physics for rubble | 23 instanced-mesh uses; destruction at scale |
| Crypt Cleaver | 5,474 | Arena melee crawler, 24 depths | point lights with shadows, overlap cones for the slash | 66 shadow casters; torch light; gamepad |
| Firehawk | 5,787 | Helicopter fire rescue over a city | particles and `ae3d.flames`, water drop | **19 shaders**, 1 render target: the most shader work |
| Sandcastle Defense | 6,137 | Tower defence on a beach island | `ae3d.nav` for paths, water and the tide | pathing with wall-blocking; one data texture |
| Surf Rush | 6,491 | Chase-cam surfing on one long wave | a lit hook for the wave's shape | 7 shaders: the wave is the game and is a shader |
| Bumper Brawl | 7,147 | Bumper-car sumo | `ae3d.physics` or its own disc collisions | 26 painted textures; a glossy toy look from the environment |
| Iron Horse | 7,159 | Runner along the top of a train | a streamed track, particles | 29 sprite uses; 15 painted textures; gamepad |
| Hay Run | 7,281 | Tractor and trailer delivering bales | `ae3d.vehicle`, height field, physics for the load | suspension and trailer feel; 2 `onBeforeCompile` patches |
| Harvest Day | 7,420 | Combine harvesting fields against a clock | Amberwick's crop hooks, harvest and machines modules | closest to Amberwick; 3 `onBeforeCompile` patches |
| Ember Winds | 7,555 | Side-on balloon through 26 canyons | particles, flames, a 2.5D camera | 59 instanced-mesh uses; 26 levels of hazards |
| Ghosthunt | 7,588 | First-person flashlight in a dark mansion | `ae3d.viewmodel`, spot light with shadows, fog | the only pointer-lock game; exponential fog; 12 lights |
| Sheepdog Round-Up | 7,619 | Herd a flock into a pen | `ae3d.creatures` flocks, `ae3d.steer` | flocking feel; a ground fragment shader; 17 audio nodes |
| Neon Drift | 7,684 | Synthwave lane racer | bloom, a lit hook for the curved road | 11 shaders; reactive music (20 audio nodes); no shadows at all |
| Moon Mini Golf | 8,871 | 25 holes of mini golf | physics for the ball, or its own roll | 27 sprite uses; ball physics must match hole by hole |
| Marble Labyrinth | 11,108 | Tilt a tray, roll a marble | `ae3d.physics` rigid body on a tilting tray | the largest file; 27 painted textures; 74 shadow casters |

### By family

Games in a family share more than the kit: port one, then the others reuse its
game-specific modules.

- **Farm and vehicles** (Harvest Day, Hay Run, Sheepdog Round-Up): a height
  field, a vehicle or an animal flock, crops. Amberwick's modules are the
  starting point.
- **Runners on a track** (Neon Drift, Iron Horse, Powder, Rapids, Surf Rush,
  Dive, Ember Winds): a course streamed past the player, lanes or gates,
  hazards by level. A shared `course` module (pieces laid ahead, retired
  behind) serves all seven.
- **Arenas seen from above** (Crypt Cleaver, Sandcastle Defense, Kaiju!,
  Bumper Brawl, Magnet): waves or goals in a bounded place, many small things
  at once.
- **Physics toys** (Marble Labyrinth, Moon Mini Golf, Skyhook): one body whose
  motion is the game.
- **On their own** (Ghosthunt: first person; Lakefish: fishing; Firehawk:
  flying with fire).

## Order

1. **Harvest Day, as the pilot.** It is the nearest to Amberwick, so the first
   port spends its effort on the kit and the layout, not on new engine
   territory. The kit's first version comes out of it.
2. **Dive.** The smallest file and the first runner: it tests whether the kit
   holds for a game that is nothing like a farm, and starts `course`.
3. **Marble Labyrinth.** The largest file and the first physics toy. After
   these three the kit should stop changing shape.
4. **The rest, a family at a time**: Hay Run and Sheepdog; then the runners
   (Neon Drift, Iron Horse, Powder, Rapids, Ember Winds); the arenas (Bumper
   Brawl, Magnet, Kaiju!, Crypt Cleaver, Sandcastle Defense); Golf and Skyhook;
   Lakefish; Ghosthunt.
5. **Surf Rush and Firehawk last.** Their core is custom shader work (the wave;
   19 fire and water materials), which is where the engine is least proven.
6. **The arcade menu** (`src/arcade`), once four or five games run: the
   landing page's grid of thumbnails as an `ae3d.menu`, each thumbnail a shot
   from the port.

After the third game, games in different families touch different files and
can be ported in parallel sessions, one game a session, the kit read-only.

## Phases for one game

Each ends with shots on both renderers, the suites green, the game's
`PROGRESS.md` updated and a commit.

1. **Read and list.** The game's `NOTES.md` in full; from `index.html`, the
   tables only (levels, enemies, scoring, constants). Write the game's
   `PROGRESS.md` with the feature list and the phases.
2. **Rules, headless.** The game's state and its step as pure modules (score,
   combo, timers, win and lose, the level table as a builder), with suites.
   No window yet.
3. **The place.** Ground, sky, look, the level's set pieces. First shots.
4. **The player.** The model, the controls, the camera, the core verb (drive,
   swing, cast, slash). A demo that plays ten seconds.
5. **Everything that moves.** Hazards, enemies, pickups, level by level.
6. **Chrome and campaign.** HUD, menus, level select, stars, saves, skins.
7. **Sound.**
8. **Demos, coverage, polish.** One demo a mechanic, `coverage.sh`, frame rate
   on both renderers, a comparison against the original's thumbnail and the
   live page.

## Tests

The same three levels as Amberwick, in every game:

- **Pure rules**: scoring, combos, ranks and stars, timers, a level's table
  (every level builds; counts and bounds hold), the player's motion as numbers
  from the original.
- **Headless engine** (`engine.engine_new()`, never run): the real modules
  stepped a frame at a time with a fake player or a scripted input: a wave
  spawns and is cleared, a flock goes through a gate, a ball reaches a cup.
- **Demos**: scripted inputs through the real game, shot on both renderers,
  and run under `coverage.sh` to find what nothing plays.

Each new suite is broken on purpose before it is trusted (Amberwick's mutation
scripts carry over). Every source of randomness in a game is one seeded
generator, so tests and demos repeat.

## Known engine gaps that will come up

From Amberwick's `ENGINE_GAPS.md`; each has a workaround to copy.

- Vertex colours are Vulkan-only (#2): colours go in a picture or an instance
  colour.
- OpenGL is slow with many hooked, instanced fields (#3, #4): about 25 fps
  against 106 to 120 on Vulkan with Amberwick's six fields. Harvest Day will
  meet this first.
- A slow shader helper for pushed foliage (#1): the sum written inline.
- OpenGL does not see instancing turned on after a model is added (#8): make
  it instanced first.
- No look target for a creature's head (#9).
- Rain falls through roofs (#10): Amberwick's `farm.shelter`.
- aephysics declares one name twice (#7): `aether.sh`'s patched copy.
- The engine's own input bindings are not exported (#6): the kit's controls
  suite reads them from a headless engine.

Likely new ones, by what the census shows:

- **No cone, torus, tube, lathe, extrude or rounded box** in the loader
  (`kit.shapes` covers it; worth a write-up).
- **Custom materials at scale.** 113 `ShaderMaterial` uses and 11
  `onBeforeCompile` patches across the set. Many are bloom-era tricks the
  engine makes unnecessary; the rest are lit hooks, which are slow on OpenGL
  today.
- **Many small coloured lights** (up to 12 a game, some shadowed): Ghosthunt,
  Crypt Cleaver, Magnet, Ember Winds.
- **Render targets** in four games (Firehawk, Harvest Day, Sheepdog, Skyhook):
  find what each is for before choosing between `ae3d.offscreen`, a canvas and
  dropping it.
- **Unlit, emissive, additive looks** (Neon Drift has no shadows and lives on
  bloom): check the engine's emissive and blend controls early.
- **A glossy studio environment** with no asset files (`RoomEnvironment` in
  five games): the engine's sky light, or an environment painted in code.

## Decisions to make before starting

1. **The licence.** `vendor/LICENSE` covers three.js; the repository has no
   licence for the games themselves. A port is a derived work, so the terms
   want settling with the author before anything is published.
2. **One port for the set** (this plan) or a `port-ae3d/` inside each game's
   folder? One port is what makes the kit possible.
3. **The pilot.** Harvest Day (recommended: least new ground) or Dive (the
   smallest)?
4. **Physics.** For Marble, Golf, Bumper and Magnet: `ae3d.physics` bodies
   (the engine's own feature, but the feel will differ and has to be tuned
   back), or each game's own motion code ported as numbers with the engine
   used for collisions only? Recommended: the game's own motion wherever the
   feel is the game (the marble, the ball, the cars), the engine's bodies
   where things only have to pile and tumble (scrap, rubble, bales).
5. **How faithful.** Every level, skin, bounty and mode of every game, or the
   campaign first and the endless modes and cosmetics after?
6. **Touch.** About half the games have touch or pointer controls. Dropped (recommended), since
   the ports are desktop programs.
7. **The pin.** Amberwick's ae3d commit, or wherever it has been moved to by
   the time this starts?

## Done means, for a game

- Every mechanic in its `NOTES.md` pitch works and is seen in a shot or held
  by a test; every level builds and its first and last have been played by a
  demo.
- A person has played it and listened to it.
- Both renderers show the same picture at every phase's shots.
- Its suites pass, and `coverage.sh` shows what neither they nor the demos run.
- Its `PROGRESS.md` says what is and is not there, and any gap it found is in
  `ENGINE_GAPS.md` or `AETHER_GAPS.md` with the smallest program that shows it.
