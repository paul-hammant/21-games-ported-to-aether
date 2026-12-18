# The Qwen4 games, ported to Aether and ae3d

These 21 games were built, and then improved round by round, by the **Qwen4-35B-A3B** model for the [Code Bear](https://www.youtube.com/@thecodebear) channel: each one HTML file on three.js, with no build step. The git history keeps every one of those rounds (`Round N (Qwen4): ...`), and Code Bear's README is kept in full [below](#the-original-readme). The originals in `games/` are untouched.

This branch ports all 21 to [ae3d](https://github.com/aether-lang-dev/ae3d), a 3D engine written in [Aether](https://github.com/aether-lang-dev/aether), as native programs under [`port-ae3d/`](port-ae3d/), sharing one kit of modules.

![Marble Labyrinth on the port, Vulkan](port-ae3d/shots/marble/p6-play-vk.png)

## The two versions, side by side

Measured on one machine (Apple M6, 32 GB, macOS 27.4).

| | Originals (three.js) | Ports (Aether + ae3d) |
|---|---|---|
| Language | JavaScript, one HTML file a game | Aether, compiled through C to a native binary a game |
| Runs in | a browser, over WebGL | its own window, on Vulkan (MoltenVK on macOS) or OpenGL 4.1 |
| Game code | 134,993 lines in 21 files | 171,211 hand-written lines in 426 files, plus a 3,986-line shared kit |
| Generated code | none | 64,447 lines: two games' shader SPIR-V as tables |
| Tests | none | 122 suites, 2,172 cases, about 29,000 lines |
| Engine underneath | three.js r187, vendored (3.6 MB) | ae3d at 50256be3 (a submodule) |
| Build | none: serve the folder | `./build.sh <game>`, about 25-35 s from clean |
| What ships | one HTML file a game, plus three.js | one 8.5-10.5 MB binary a game, plus ae3d's `resources/` folder |
| Memory | not measured | 165-221 MB resident a game (600 frames, hidden, Vulkan) |
| Asset files | a thumbnail a game for the menu | none |

### Game by game

| Game | Original (JS lines) | Port (Aether lines) | Suites / cases | Binary | Memory | fps Vulkan / OpenGL |
|---|---|---|---|---|---|---|
| [Harvest Day](port-ae3d/progress/harvest.md) | 7,420 | 7,026 | 6 / 157 | 9.3 MB | 175 MB | not read / 62 |
| [Hay Run](port-ae3d/progress/hayrun.md) | 7,281 | 6,569 | 5 / 149 | 10.0 MB | 208 MB | 98 / 86 |
| [Marble Labyrinth](port-ae3d/progress/marble.md) | 11,108 | 8,327 | 7 / 69 | 9.5 MB | 165 MB | 118-120 / 82-95 |
| [Neon Drift](port-ae3d/progress/neon.md) | 7,684 | 7,781 (+30,434 generated) | 3 / 93 | 10.3 MB | 173 MB | 120 / 83-170 |
| [Bumper Brawl](port-ae3d/progress/bumper.md) | 7,146 | 9,485 | 6 / 55 | 9.3 MB | 221 MB | 120 / 112 |
| [Ember Winds](port-ae3d/progress/balloon.md) | 7,555 | 7,326 | 4 / 62 | 9.3 MB | 170 MB | not measured |
| [Sheepdog Round-Up](port-ae3d/progress/sheep.md) | 7,619 | 8,860 | 3 / 65 | 9.4 MB | 218 MB | not measured |
| [Moon Mini Golf](port-ae3d/progress/golf.md) | 8,871 | 8,237 | 9 / 41 | 9.4 MB | 168 MB | 120 / 152-166 |
| [Surf Rush](port-ae3d/progress/surf.md) | 6,491 | 8,640 (+34,013 generated) | 4 / 93 | 10.5 MB | 189 MB | 95 / 30 |
| [Ghosthunt](port-ae3d/progress/ghosthunt.md) | 7,588 | 9,876 | 8 / 103 | 9.3 MB | 166 MB | not measured |
| [Firehawk](port-ae3d/progress/firehawk.md) | 5,787 | 9,102 | 3 / 83 | 9.4 MB | 198 MB | 92 / 45 |
| [Dive](port-ae3d/progress/dive.md) | 3,885 | 7,993 | 7 / 200 | 9.3 MB | 201 MB | not measured |
| [Sandcastle Defense](port-ae3d/progress/sandcastle.md) | 6,137 | 8,613 | 4 / 68 | 9.5 MB | 184 MB | not measured |
| [Kaiju!](port-ae3d/progress/kaiju.md) | 5,288 | 11,618 | 4 / 81 | 9.4 MB | 179 MB | 110 / 60 |
| [Powder](port-ae3d/progress/powder.md) | 4,730 | 7,594 | 6 / 125 | 9.3 MB | 171 MB | not measured |
| [Crypt Cleaver](port-ae3d/progress/dungeon.md) | 5,474 | 10,913 | 3 / 92 | 9.4 MB | 171 MB | not measured |
| [Iron Horse](port-ae3d/progress/ironhorse.md) | 7,159 | 6,416 | 4 / 120 | 9.3 MB | 166 MB | not measured |
| [Lakefish](port-ae3d/progress/lakefish.md) | 4,741 | 8,343 | 5 / 89 | 9.4 MB | 195 MB | not measured |
| [Rapids](port-ae3d/progress/rapids.md) | 4,667 | 5,398 | 7 / 101 | 9.2 MB | 192 MB | 114 / 162 |
| [Skyhook](port-ae3d/progress/skyhook.md) | 4,034 | 6,985 | 12 / 114 | 8.5 MB | 168 MB | not measured |
| [Magnet](port-ae3d/progress/magnet.md) | 4,328 | 6,109 | 3 / 87 | 9.9 MB | 173 MB | not measured |

Memory is from a hidden 600-frame run with no debug start, so mostly a title screen over its scene. The frame rates are the porting agents' own measurements in hidden runs on a busy level, start-up included; "not measured" means none was taken.

How to read those numbers:

- **Lines.** The ports are about a quarter longer than the originals. The originals are dense; the ports name every constant, split each game into modules (rules apart from drawing, so the rules can be tested with no engine), and paint every texture in code.
- **Exactness.** For four games the port was checked against the original's own code: Moon Mini Golf's 151 putts and Bumper Brawl's 15 collision scenes match it to within 7.5e-6 m and 9.1e-13, Kaiju!'s city layouts and Skyhook's 18 skies match it exactly. The node scripts that ran the original JavaScript are in commit bbbf91c, removed again in the next one so the ports stay Aether only.
- **Bugs fixed on the way.** Writing rules as tests found places where an original could not do what its notes say: Bumper Brawl's hot seat could never be won, Magnet's final load could never be won, Lakefish's snags could never be shaken free, Neon Drift's sentries only fired after you had passed them. Each port's progress file lists what it changed and why.
- **Not checked.** No person has played or listened to any of the ports: every run was hidden and scripted, and most keys and all mouse input were never pressed. Touch controls were left out.

## The builder style

The ports were written to Aether's [closures and builder DSL](https://github.com/aether-lang-dev/aether/blob/main/docs/closures-and-builder-dsl.md) ideal: where code describes a thing, the call site should read like a description of it, with bare setters in a trailing block and no constructor noise or threaded parameters. How well they got there:

- **Best example: Marble Labyrinth's boards.** [`marble/boards`](port-ae3d/src/marble/boards/module.ae#L448) holds all 94 boards as one table: `board(1, "First Roll", "warm") { start(1, 1) goal(10, 10) wall(0, 4, 8, 1) hole(6, 6) warden(4.2) { at(1, 6) at(11, 6) } }`. Each kind of part has its own verb, a patrol is a nested block of its points, and the table is the level data and its documentation at once.
- **Met across the set:** every game keeps its levels, cups, beaches or contracts as a builder table like that one, and its scripted demos as another (`demo(7, "...") { ... }`). Models are built as blocks of their parts through [`kit.parts`](port-ae3d/src/kit/parts/module.ae), and HUDs are laid out in `hudvg` blocks.
- **Not used, on purpose:** each game's rules (the simulation step, scoring, the physics) are plain functions over plain values, so the suites can drive them with no engine.
- **Short of the ideal:** many verbs take runs of bare numbers where named setters would read better; three games copied a module (the instanced figure pools) before it moved into the kit as `kit.figs`; and the ports met limits in the language's builders, written up in [`port-ae3d/AETHER_GAPS.md`](port-ae3d/AETHER_GAPS.md) (a builder's factory cannot see the builder's arguments, a helper inside a block cannot open a nested group, and a bare call inside a block finds the enclosing module's function before the builder's).

## Build and run a port

You need Aether v0.989.0 or later on your `PATH`, and on macOS `brew install glfw molten-vk vulkan-loader`. Then:

```bash
git submodule update --init --recursive
cd port-ae3d
./build.sh marble
AE3D_ROOT=ext/ae3d ./build/marble
```

Each game's name is its folder under `games/`. `AE3D_API=opengl` uses OpenGL, `./run_tests.sh <game>` runs its suites, `./demo.sh <game> <n>` plays a scripted demo, and each game's progress file lists its debug variables. [`port-ae3d/README.md`](port-ae3d/README.md) has the layout; [`ENGINE_GAPS.md`](port-ae3d/ENGINE_GAPS.md) has what the engine lacked.

---

# The original README

# Qwen4 Games

21 browser games built and then improved round by round by **Qwen4-35B-A3B**, made for the [Code Bear](https://www.youtube.com/@thecodebear) channel.

**Play them here: https://realcodebear.github.io/qwen4-games/**

Each game is one HTML file using [three.js](https://threejs.org) (r187, in `vendor/`). There is no build step.

## The games

| Game | Folder | Play |
|---|---|---|
| Harvest Day | `games/harvest` | [play](https://realcodebear.github.io/qwen4-games/games/harvest/) |
| Hay Run | `games/hayrun` | [play](https://realcodebear.github.io/qwen4-games/games/hayrun/) |
| Marble Labyrinth | `games/marble` | [play](https://realcodebear.github.io/qwen4-games/games/marble/) |
| Neon Drift | `games/neon` | [play](https://realcodebear.github.io/qwen4-games/games/neon/) |
| Bumper Brawl | `games/bumper` | [play](https://realcodebear.github.io/qwen4-games/games/bumper/) |
| Ember Winds | `games/balloon` | [play](https://realcodebear.github.io/qwen4-games/games/balloon/) |
| Sheepdog Round-Up | `games/sheep` | [play](https://realcodebear.github.io/qwen4-games/games/sheep/) |
| Moon Mini Golf | `games/golf` | [play](https://realcodebear.github.io/qwen4-games/games/golf/) |
| Surf Rush | `games/surf` | [play](https://realcodebear.github.io/qwen4-games/games/surf/) |
| Ghosthunt | `games/ghosthunt` | [play](https://realcodebear.github.io/qwen4-games/games/ghosthunt/) |
| Firehawk | `games/firehawk` | [play](https://realcodebear.github.io/qwen4-games/games/firehawk/) |
| Dive | `games/dive` | [play](https://realcodebear.github.io/qwen4-games/games/dive/) |
| Sandcastle Defense | `games/sandcastle` | [play](https://realcodebear.github.io/qwen4-games/games/sandcastle/) |
| Kaiju! | `games/kaiju` | [play](https://realcodebear.github.io/qwen4-games/games/kaiju/) |
| Powder | `games/powder` | [play](https://realcodebear.github.io/qwen4-games/games/powder/) |
| Crypt Cleaver | `games/dungeon` | [play](https://realcodebear.github.io/qwen4-games/games/dungeon/) |
| Iron Horse | `games/ironhorse` | [play](https://realcodebear.github.io/qwen4-games/games/ironhorse/) |
| Lakefish | `games/lakefish` | [play](https://realcodebear.github.io/qwen4-games/games/lakefish/) |
| Rapids | `games/rapids` | [play](https://realcodebear.github.io/qwen4-games/games/rapids/) |
| Skyhook | `games/skyhook` | [play](https://realcodebear.github.io/qwen4-games/games/skyhook/) |
| Magnet | `games/magnet` | [play](https://realcodebear.github.io/qwen4-games/games/magnet/) |

Each game folder also has a `NOTES.md`: the model's own notes from the improvement rounds.

## History

The git history keeps every improvement round for every game (`Round N (Qwen4): ...` commits), so you can see each game change over time.

## Run locally

The games load three.js as ES modules, so serve the folder rather than opening the file:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Licence

three.js is © three.js authors, MIT licence (`vendor/LICENSE`).
