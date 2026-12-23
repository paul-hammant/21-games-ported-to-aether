# Aether gaps found while porting the Qwen4 games

Changes to Aether itself (the language, `std`, the `ae` tool) that these
ports would use, each worked around here for now. The lead keeps this file;
a game's agent appends a section headed with the game's name. Built with
Aether v0.989.0; last verified on Aether 0.1020.0 (ae3d 940dca81).

## 1. A builder's factory cannot see the builder's arguments

`builder picture(name, w, h) with canvas_new` runs its block against what
`canvas_new()` made before `picture` itself runs, and the factory takes no
arguments, so the block's setters cannot know the picture's size.

- **Workaround:** `kit.paint` notes each stroke in the block and paints them
  when the builder function runs (record and replay); `kit.shapes`' lathe,
  tube and extrude collect points the same way.
- **In Aether:** the factory handed the builder's arguments (`with
  canvas_new(w, h)`).

## 2. A game module named like an engine module hides it

`src/harvest/hud/module.ae` importing `ae3d.hud` could not call
`hud.rgba`: inside the module `hud.` is itself ("Undefined function
'hud.rgba'"). `import x as y` is for the standard library only.

- **Workaround:** the module is `harvest.panels`. Game modules avoid the
  engine's names (`hud`, `core`, `engine`, `input`, `physics`, `audio`).

## 3. Smaller things met once

- `hide` is reserved (kit.parts has `conceal`).
- A local first bound in a branch or loop is one variable for the whole
  function, so two loops cannot reuse a name for values of two types (E0200
  says so clearly).
- `calloc` and `free` need an `extern` in each module that calls them.
- There is no int-to-pointer cast, so a `std.list` cannot hold plain ints:
  int arrays (`calloc(n, 4) as int[]`) instead.

## Ghosthunt: small things met

- `byte`, `panic` and `when` are reserved (a function named `byte`, locals
  named `panic`, a parameter named `when` fail to parse; the message names
  the escape).
- Inside a builder's block a helper cannot be passed `_ctx` by name
  (`wall_run(_ctx, ...)` is "undefined variable"); calling it bare
  (`wall_run(...)`) injects it. Worth a line in the builder doc.
- A local named like the block receiver's function (`lens` inside
  `viewmodel.viewmodel(e) { lens(...) }`) is refused (E0301), clearly.
- A string cannot be cast to `ptr` for `list.add_raw`; `list.add` and
  `list.get_string` are the way.

## Golf: a game module named like a kit module hides it too (gap 2, again)

Gap 2 met three times in one port, the kit's side this time: a game
module `golf.paint` that imports `kit.paint` cannot call `paint.picture`
(both are `paint`; the call resolves to the game's own module and fails
as "undefined function"), and `golf.chrome` with `kit.chrome` the same.
`golf.scene` hid `ae3d.scene` from the importing program. Worked round by
renaming (`golf.art`, `golf.panels`, `golf.links`). An import alias
(`import kit.paint as kpaint`) would settle it.

Also met: `after`, `make` and `main` are reserved (as a function name, a
function name and a parameter name); the diagnostics say so clearly.

## Neon Drift: small things met

- `spawn` is reserved (the actor keyword), so a module named `spawn`
  cannot be called: `spawn.fill(r)` is a parse error ("Expected '(' after
  'spawn'"). The spawner is `neon.beats`.
- `list.get_string` answers `(string, err)`, so a one-line
  `return list.get_string(l, k)` does not type-check; unpack it first.
- Inside a builder block, a bare call resolves to the receiver module's
  function of that name first: `paint.picture(...) { glow(...) }` written in
  a module that has its own `glow` took the module's. The picture moved to a
  module of its own (`neon.pictures`).

## Hay Run: small things met

- A game module named like an engine module is hidden even from modules
  that never import the engine's: `src/hayrun/jobs/module.ae` imported as
  `hayrun.jobs` from `hayrun.panels` gave "Undefined function 'jobs.count'"
  (ae3d has `ae3d.jobs`, which `ae3d.weather` imports). It built from
  `hayrun.sim`, which imports no engine module, so the suites passed and
  only the game's build failed. Renamed `hayrun.sidejobs`. (Gap 2, wider
  than it reads there.)
- `make` is reserved as a function name and `none` as a local's (both said
  clearly by the compiler).
- `(p as float[])[i]` parses as an expression; a function named like one
  of its own locals elsewhere in the module is refused, so accessor names
  like `sx`, `tx` collide with the locals a builder naturally uses.

## Crypt Cleaver: small things met

- **`float` is 8 bytes, and `calloc(n, 4) as float[]` overflows silently.**
  Two arrays sized for a 4-byte float (a figure's limb pivots, a pillar's
  fade) wrote past their ends; the heap was corrupted and the program died
  later in `malloc` (Vulkan's instance ring) or in an unrelated frame, only
  on some depths and only with some environments (a debug print hid it).
  GuardMalloc (`DYLD_INSERT_LIBRARIES=/usr/lib/libgmalloc.dylib`) on an
  `ae build --quick` binary named the writer at once. The language could
  refuse a `ptr` cast to `float[]` whose allocation is visibly sized with 4,
  or offer a typed `alloc_array(float, n)`.
- `after`, `spawn` and `hide` are reserved (functions renamed `later`,
  `spawn_foe`, a local `occluding`); `none` cannot be a local.
- Two game modules whose last segment matches a kit module (`dungeon.parts`
  beside `kit.parts`) collide: `parts.model` became undefined in a module
  importing only `kit.parts`. Renamed `dungeon.props`.
- A borrowed `ptr` parameter cannot be stored in a field (E0902): copy what
  it points at (the relic levels, the boon draft).

## Powder: small things met

- A module-level `x: bool = false` is not a declaration; `var x = false` is
  (the parse error names neither).
- A function that returns a struct built with a literal (`Kit { j: 1, ... }`)
  returns it by value, but a caller's pointer parameter (`*Kit`) then rejects
  it ("expected *Kit, got Kit"); the port returns `heap.new(Kit)`.
- Inside `chrome.card(...) { text(...) }` the bare `text` is `hudvg.text`
  only when the whole call is in a `hudvg.draw(ui) { ... }` block; a helper
  function called from there that makes its own `chrome.card` block must say
  `hudvg.text(_ctx, ...)` (the error is "Undefined function 'text'").

## Iron Horse: small things met

- `import mod (Struct as Alias)` is not a thing: a struct imported by its name
  only (`import ironhorse.levels (Run as Level)` says "'Level' is not a
  struct type"). Renamed the struct to `Level`, where its builder function
  `run` kept the other name.
- `x := v` is not an assignment form; `x = v` declares and assigns (the
  error is a bare parse error at the `:=`).
- A hudvg widget (`panel`, `text`) cannot be called from a helper function
  that is not itself given the block's context: `card(x, y, boon, key) {
  panel(...) { ... } }` fails with "Undefined function 'panel'" even called
  from inside `hudvg.draw(ui) { ... }`. Inlined in a loop in the block.
- `string.to_float` returns `(value, err)` like `to_int`; the bare use
  (`cum = string.to_float(...)`) fails with "Invalid operation for given
  types" at the next comparison, which does not say why.
- A function that returns a borrowed `ptr` parameter cast (`fig_of(p: ptr) ->
  *Fig { return p as *Fig }`) needs `@keep` (E0902), and so does every
  function it passes `p` to; a stamping helper taking `*Fig` instead is the
  way out.

## Bumper: gap 2 again (a game module named `sparks` hid kit.sparks)

`bumper.sparks` importing `kit.sparks` could not call `sparks.kind`
("Undefined function"). Renamed `bumper.bursts`. A fourth sighting; an
import alias would settle it.

## Sandcastle: small things met

- `send` and `spawn` are reserved (actor keywords) as function names, so a
  wave table's natural `send(CRAB, 5, 1.5)` setter and a `spawn(...)` for a
  foe both fail to parse; the compiler names the escape. Renamed `pack` and
  `emerge`.
- A `bool` cannot be cast to `int` with `as` (E0200), so `(a == b) as int`
  as a 0/1 factor in arithmetic is refused; an `if` sets the factor instead.

## Magnet: small things met

- **A struct-valued field is copied when it is read, and nothing says so.**
  `struct Outer { inner: Inner }`, `o = heap.new(Outer)`, `i = o.inner`,
  `i.x = 5` compiles with no warning and leaves `o.inner.x` at 0 (`o.inner.x
  = 7` through the field works). Magnet's first run state held its shunter,
  Grubber, flatbed and tallies as embedded structs and every rule that read
  one into a local (`t = r.train`, then `t.hit_cd = 2.2`) changed a copy: 32
  cases of the rules suite failed in ways that looked like six different
  bugs. The port keeps them as `*Train` fields made with `heap.new`. A
  warning on a write through a local that was copied from a field would have
  found it at once.
- **A helper called inside a builder block cannot open a nested group.**
  `parts.group(_ctx, "arm", ...) { ... }` inside a function that was given
  `_ctx` fills the *outer* model: the group's own context is only named in
  the block's own scope, and a helper called from that block gets the outer
  one passed again. Worked round: the model's block calls `group(...) {
  lay_bridge() }` itself, so the helper's implicit `_ctx` is the group's.
- A `const` that holds an array literal wants brackets on its name
  (`const LOOK_MAP[] = [...]`); the error says so, but the plain form reads
  as the natural one for a table of colours.

## Kaiju: small things met

- **`int` is 32 bits.** The original's city generator is Park-Miller,
  `s = (s * 16807) % 2147483647`, which JavaScript computes in doubles; in
  Aether with `s: int` the product overflowed silently and the city came out
  different (a suite holding it to the original's own layout, run in node,
  caught it). `s: long` fixed it. A port of any JavaScript generator wants
  `long` (or a warning on an `int` product that can pass 2^31).
- `message` and `hide` are reserved (functions renamed `tell`, a local
  `sunk`), as are `none` (a function `none()` returning a turn: "the value
  called here is not a function: it has type optional"), `spawn` (a struct
  field), `byte` and `panic` (a struct field); each said clearly except
  `none()`, whose message does not say the name is the literal.
- A helper that returns the builder's `_ctx` cast to its plan
  (`plan_of(_ctx: ptr) -> *Plan { return _ctx as *Plan }`) is refused
  (E0902, as Iron Horse found); the setters cast inline.
- One variable a name per function (gap 3) bites hardest in long frame
  functions that loop over several kinds of unit: `c` for a car, a civilian
  and a hauler in one function is three errors; the port names them `cr`,
  `cv`, `hl`.

## Firehawk: small things met

- `after` is refused as a function name (the lens's after-action orbit is
  `aftermath`), as Golf and Crypt Cleaver found.
- `list.get_int` does not exist and a list cannot hold ints (gap 3): the
  pool of towers to light is a `calloc(n, 4) as int[]`.
- `centre()` in a hudvg text centres both ways (its middle at x, y), where
  a reader of `right()` expects the top kept: the end card's rank letter
  and the buttons' words sat high until their y was the box's middle.
