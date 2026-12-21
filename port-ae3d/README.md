# The Qwen4 games on ae3d

The 21 three.js games in `../games`, ported to the ae3d engine in the Aether
language. The plan is `../PORTING_PLAN.md`; the worked example every choice
here follows is the Amberwick Farm port
(`~/qwen-4-35b-swarm-amberwick-farm/port-ae3d`, read-only). Work is local:
nothing is pushed, no pull requests, no issues.

## Layout

```
port-ae3d/
  aether.toml  aether.sh        the package; the Aether to use and the patched aephysics
  build.sh  shoot.sh  run_tests.sh  coverage.sh
  ext/ae3d/                     the engine, a submodule pinned at 940dca81 (not moved, not edited)
  src/kit/<module>/module.ae    shared by every game: import kit.<module>
  src/<game>/main.ae            one program a game: build/<game>
  src/<game>/<module>/module.ae that game's own modules: import <game>.<module>
  src/hello/main.ae             the scaffold's proof; the smallest program that builds and shoots
  src/gallery/main.ae           the kit on screen
  tests/kit/  tests/<game>/     std.spec suites, test_*.ae
  shots/<game>/                 <name>-vk.png and <name>-gl.png
  progress/<game>.md            a game's phases, shots, tests and kit wishes
  PROGRESS.md                   the set: which game is where
  ENGINE_GAPS.md  AETHER_GAPS.md
```

`<game>` is the game's folder name under `../games`: `harvest`, `dive`,
`skyhook`, `marble`, `ghosthunt`, `hayrun`, `sheep`, `neon`, `ironhorse`,
`powder`, `rapids`, `balloon`, `bumper`, `magnet`, `kaiju`, `dungeon`,
`sandcastle`, `golf`, `lakefish`, `surf`, `firehawk`. Its debug variables are
that name in capitals: `HARVEST_LEVEL`, `DIVE_DEMO`.

## The scripts

All run from `port-ae3d/` (each `cd`s there itself).

- `./build.sh <game>` builds `src/<game>/main.ae` to `build/<game>`. It
  prints `Built: build/<game>` or the compiler's errors; the whole log is
  `build/<game>.build.log`. About 25 seconds for a small program. Modules
  are found under `src` (`--lib src`), so `import kit.shapes` and
  `import harvest.rules` both work from any game or test.
- `./shoot.sh <game> <name> [ENV=value...]` runs `build/<game>` hidden for
  240 fixed frames (`FRAMES=600 ./shoot.sh ...` for another count) at
  1280x720 on Vulkan and then OpenGL, and writes
  `shots/<game>/<name>-vk.png` and `shots/<game>/<name>-gl.png`. Open both
  with the Read tool and look at them: a step that passes its numbers but
  looks wrong is not done.
- `./run_tests.sh [<game>|kit]` builds and runs `tests/<game>/test_*.ae`
  (every directory under `tests/` when none is named), stopping at the first
  failure. A suite's `main` ends `return spec.run_summary(fw)`; see
  `tests/hello/test_hello.ae`.
- `./mutate.sh <tests dir> <file under src> '<sed expression>' [suite]`
  shows a suite can fail: it breaks one line in a copy of `src` (never in
  `src` itself) and runs the suites against the copy. `killed` is the answer
  wanted; `SURVIVED` means nothing covers that line.
- `./coverage.sh <game> [suites|game|report|all]` line coverage of
  `src/<game>` and `src/kit` by that game's suites and its demo runs.

Runs are always hidden: `AE3D_HIDDEN=1` with `AE3D_FRAMES=n` (shoot.sh sets
both). Never open a visible window and never play sound aloud. A run by hand:

    AE3D_ROOT=ext/ae3d AE3D_HIDDEN=1 AE3D_FRAMES=240 AE3D_TICK=60 ./build/hello

## Sharing rules: one working tree, many agents

Several agents work in this one tree at the same time.

- **Each game agent owns only** `src/<game>/`, `tests/<game>/`,
  `shots/<game>/` and `progress/<game>.md`. The lead owns everything else:
  the scripts, `aether.toml`, `aether.sh`, `src/kit/`, `tests/kit/`, this
  README, `PROGRESS.md`, `ENGINE_GAPS.md` and `AETHER_GAPS.md`. Others may
  **append a section** to the two gaps files, and nothing else outside their
  own paths.
- **Commit only your own paths**: `git add <your paths>` then `git commit`.
  Never `git add -A`, never `git commit -a`, never stash, reset, rebase,
  checkout a file you do not own or switch branch: others have uncommitted
  work in the tree. The branch is `aether-port`. If the index is locked
  (`index.lock`), wait a few seconds and retry; do not delete the lock.
- **Game agents do not edit `src/kit`.** A helper a game needs and the kit
  lacks goes under that game (`src/<game>/...`), and is listed in
  `progress/<game>.md` under a heading **"Kit wishes"** (what it does, where
  it lives). The lead folds the common ones into the kit over time.
- **A kit function's behaviour never changes once a game uses it.** A
  different behaviour is a new function beside it.
- **Do not edit `ext/ae3d`**, do not move its pin, do not delete
  `~/.aether/cache`, do not touch other repositories.
- `build/` is shared and ignored by git. Keep to your own names in it
  (`build/<game>`, `build/tests/<game>/`, `build/cov/<game>/`).
  `build/deps/aephysics` is made once by `aether.sh` and then left alone;
  do not remove it while others are building.
- Commit messages end with
  `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`.

## The rules for a port (the user's)

- A game's own `NOTES.md` and its visible behaviour are the design target;
  its JavaScript is reference for numbers only. Not a transliteration.
- Aether only: no C, no other language, no library but ae3d and aephysics,
  no asset files. Everything is made in code.
- The engine's own feature for each job: look in `ext/ae3d/docs` and
  `ext/ae3d/src/ae3d` first.
- Trailing-block builders for anything that reads as a description (a
  level, a model of parts, a sound, a HUD, a demo's plan):
  `~/scm/aether/docs/closures-and-builder-dsl.md`.
- Every phase ends with shots on both renderers, looked at.
- Tests at several levels (pure rules; a headless engine stepped by hand;
  demos), run after every change, each shown to fail by breaking the code
  it covers.
- Debug starts through environment variables (`<GAME>_*`), and scripted
  demos as a builder table.
- `progress/<game>.md` kept current; a commit after every working step.
- Three failed approaches to one problem: write it up in `ENGINE_GAPS.md`
  or `AETHER_GAPS.md` and move on.

## The kit

`src/kit/<module>`, each with a suite in `tests/kit`. The list of what is
there, with every public function, is `src/kit/README.md`.
