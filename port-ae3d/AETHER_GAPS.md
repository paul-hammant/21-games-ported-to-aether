# Aether gaps found while porting the Qwen4 games

Changes to Aether itself (the language, `std`, the `ae` tool) that these
ports would use, each worked around here for now. The lead keeps this file;
a game's agent appends a section headed with the game's name. Built with
Aether v0.989.0.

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
