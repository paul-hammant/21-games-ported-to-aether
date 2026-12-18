# The kit

Shared by every game: `import kit.<module>`. Owned by the lead; game agents
do not edit it (see `../../README.md`). A function's behaviour does not
change once a game uses it. Each module has a suite in `tests/kit`, and
`src/gallery` shows the kit on screen (`./build.sh gallery && ./shoot.sh
gallery shapes`).

## kit.shapes

The solids the loader lacks, as `*Model`s built with `core.mesh_push_vertex`
/ `mesh_push_triangle`. Everything stands on the y axis and is centred on the
origin. To be swapped for ae3d's own when it has them.

| Function | What |
|---|---|
| `cone(radius, height, segments)` | point up |
| `frustum(top, bottom, height, segments)` | a tapered cylinder, closed (three.js's `CylinderGeometry`) |
| `frustum_open(top, bottom, height, segments)` | the same with no ends: a beam, a shade |
| `disc(radius, segments)` | flat at y = 0, facing up |
| `ring(inner, outer, segments)` | a flat annulus facing up |
| `torus(radius, tube, around, across)` | lying flat (axis y) |
| `lathe(segments) { at(radius, height) ... }` | a profile turned about y, bottom up; a hard edge at each point |
| `tube(radius, segments) { at3(x, y, z) ... }` | a round tube along a path, ends closed |
| `extrude(depth) { at(x, y) ... }` | an anticlockwise outline (concave allowed) pushed along z |
| `rounded_box(w, h, d, radius, steps)` | `RoundedBoxGeometry` |
| `tetrahedron(r)`, `octahedron(r)`, `icosahedron(r)`, `dodecahedron(r)` | flat-faced |
| `slab(width, depth, across, along)` | a flat sheet whose picture repeats |
| `empty()`, `add(whole, part, pos, scale, turn)`, `done(whole)` | `mergeGeometries`: parts joined into one mesh |
| `volume(m)`, `backward(m)`, `triangles(m)` | measures the suite uses: enclosed volume, triangles facing against their normals, triangle count |
| `flat_tri(mesh, a, b, c)`, `flat_quad(mesh, a, b, c, d)` | a flat face pushed onto any mesh |

## kit.num

`clamp`, `clamp_int`, `least`, `most` (and `_int`), `abs`, `sign`, `lerp`,
`damp(a, b, lambda, dt)`, `hypot`, `wrap_angle`, `lerp_angle`, `round`
(halves up, as `Math.round`), `floor_int`, `ceil_int`, `clock(seconds)`
("3:50"), `fixed(v, places)` ("22.7"), `thousands(n)` ("12,040"); `PI`, `TAU`.

## kit.rng

One seeded generator a game: `seeded(seed)`, `reseed`, `unit` (0..1),
`between(a, b)`, `below(n)`, `chance(p)`.

## kit.juice

What a game's rules say happened, with no window: `new`, `banner(j, text,
sub)`, `toast(j, text, seconds)`, `popup(j, text, x, y, z, tone)` (`PLAIN`,
`GOOD`, `BAD`), `flash`, `sound(j, name, amount)`, `burst(j, name, x, y, z,
count)`; read with `count`, `event(j, k)`, `heard(j, kind, words)`, `last(j,
kind)`, `clear`. The feel: `shake(j, amount)`, `rumble(j, add)`,
`hit_stop(j, seconds)`, `scaled(j, dt)` (the game's slowed step),
`settle(j, dt)`, `sway(j)` (how far to throw the camera).

## kit.parts

A model of coloured solids described in a block, a few instanced draws:
`model(e, name) { box block box_turned cyl cyl_x cyl_z cyl_turned taper cone
cone_turned ball blob shape(mesh, ...) shape_turned jitter group(name, x,
y, z) { ... } }`. `shape` takes any `kit.shapes` mesh as a part (from
Marble's and Skyhook's wishes: their `props` and `parts` builders); `glow(m,
kind, hex, strength)` lights a kind; `kind_count`. Then `place(m, at,
facing)`, `turn(m, group, q)`, `shift(m, group, x, y, z)`, `conceal(m, group,
hidden)`, `resize(m, scale)`, `show(m, on)`, `repaint(m, from_hex, to_hex)`,
`point(m, group, x, y, z)`, `part_position(m, k)`, `part_count`,
`group_index`, `group_of`, `mesh_of(m, kind)`. A model built with a null
engine is not drawn: suites use that.

Pools, for many of one thing coming and going: `pool(e, name, mesh, most)`,
`put(p, k, at, size, q, hex)`, `move`, `tint(p, k, r, g, b)`, `drop(p, k)`,
`drop_from(p, from)`, `pool_mesh`.

## kit.paint

Pictures painted in code: `picture(name, w, h) { fill clear gradient speckle
stripes blotches glow ring checker rect noise grain }` (noise and grain from
Marble's wish: clouded value noise, wood); registers one and answers its name
for `core.model_set_texture`; `draft(w, h) { ... }` keeps it as numbers
(`at(c, x, y, channel)`, `discard`).

## kit.look

`look.set(e) { hour exposure bloom fog haze clouds cloud_shadows wind contact
shadows overcast }`; `colour(hex)`.

## kit.chrome

Over the picture: `new`, `hear(c, fx)` (takes the frame's banners, toasts,
popups and flashes from kit.juice), `step(c, dt)`, `overlays(c, e)` (draws
them), `reset`; state for suites: `banner_showing`, `toast_showing`,
`popups_showing`, `popup_at`, `banner_alpha`. Widgets inside an
`ae3d.hudvg` block: `screen(e)` (the overlay, its scale, its size in
points), `card(x, y, w, h, back) { ... }`, `row(y, w, label, value, colour)`,
`meter(x, y, w, h, share, colour)`, `pill(ui, k, cx, y, size, words, back,
ink)`; colours `cream dim gold good bad sky glass wood clear_white faded
tone_colour`.

## kit.campaign

Saved progress in `<game>.save`: `open(game, levels)`, `fresh`, `stars`,
`best`, `spare`, `goals`, `total_stars`, `unlocked(c, i, everything)`,
`first_playable`, `record(c, i, stars, score, left, goals) -> KitRecord`,
`earned(record, price)`, `write`, `read`, `save`, `rank(stars)`.

## kit.sfx

Sounds by name on `ae3d.synth`: `start(e)` (silent on a hidden run unless
`AE3D_AUDIO` is set), `mixer(s)`, `add(s, name, hold, base, step, voice)`,
`play(s, name, amount)`, `hear(s, fx)`, `find`, `voice_of`, `pitch_for`,
`played`; `unknown` counts sounds asked for that nobody made.

## kit.sparks

Bursts of particles by name on `ae3d.particles`: `new`, `kind(s, e, name,
capacity) { colour size speed life fall cone spread glow drag }`,
`throw(s, name, x, y, z, count)`, `hear(s, fx)`, `thrown`, `find`; `unknown`
as kit.sfx.

## kit.figs, kit.figart

Figures of a few solids, each solid an instance in a pool shared by every
figure, so a road or a sea of a hundred things is some twenty draws. One
module for what `neon.figs`, `ironhorse.figs` and `balloon.figs` each copied:
`figs_new(e)` (null in a suite), `figure(f, name) { box solid glow haze halo
turned tag spin }`, `pose(x, y, z, yaw)` (then `.scale .pitch .roll .a1 .a2
.k .flag .bright .tint`), `begin(f)`, `stamp(f, fig, pose)`, `put(f, shape,
mode, at, size, q, r, g, b)` (one solid by itself), `finish(f)`, `dim(hex,
f)` (an sRGB colour scaled in linear light), `skin(f, shape, name)` (a game's
own picture for HALO, TOWER, SLAB, FLAME or PUFF), `part_count`,
`pool_count(f, shape, mode)`, `pool_total`. Shapes `BOX CYL CONE BALL TORUS
RING DISC OCTA ICO QUAD HALO WEDGE TOWER SLAB FLAME PUFF`, drawn `LIT`,
`GLOW` or `ADD`; pose tags `T_SPIN1 T_SPIN2 T_ROLL1 T_ROLL2 T_PITCH1 T_SHOW
T_HIDE T_GROW`. Numbered as the games' copies were (0 to 12 as neon and
ironhorse, 13 to 15 as balloon), so switching is a changed import.
Differences from the copies: the pictures are the kit's (`kit.figart`, named
`kit://figs/...`; `skin` swaps one), and `FLAME` and `PUFF` are truly upright
quads facing +z (balloon's copy used the flat `loader.quad`, and nothing in
balloon stamps them). `QUAD` lies flat, as in neon (stand it up with
`turned(PI / 2.0, 0.0, 0.0)`); `HALO`'s billboard flag only turns point
instances, so a stamped halo lies flat too (not yet written up in ENGINE_GAPS, which the kit does not own: stand a halo up with `turned` and a pose yaw, or use `FLAME`/`PUFF`).

## kit.records

Bests where lower is better, beside `kit.campaign` (whose format is fixed):
`open(game, slots)` / `fresh`, `record(r, i, value) -> KitBest` (`new_best`,
`first`, `beat_by`, `best`), `best`, `played`, `count`, `write`, `read`,
`save`; kept in `<game>.records` to a thousandth.

## kit.rig

Cameras as numbers. A chase boom: `chase_new()`, `want(back, up)` (then
`.ahead .side .drop .fov .roll` and the four rates), `chase_settle`,
`chase_step(c, x, y, z, heading, want, dt)`, `apply(c, e, sway, dice)`. A fit:
`points_new()`, `add(p, x, y, z)`, `points_clear`, `fit(p, tx, ty, tz, d,
pitch, fov, aspect, left, top, right, bottom) -> *KitFit` (`tx ty tz d`),
`project` for a suite.

## Added to older modules

`kit.juice`: `RING` and `ring(j, x, y, z, hex, radius)`. `kit.parts`:
`release(model, e) -> int` and `release_pool(pool, e) -> int` (null-safe, a
second release frees nothing).

## Who could switch to what

| Game | Could use |
|---|---|
| neon | `kit.figs` for `neon.figs` (keep `neon.pictures` for its own halo with `skin`, or take the kit's; `dim` is there too); `juice.ring` for its ring (kind 20) |
| ironhorse | `kit.figs` for `ironhorse.figs`; `juice.ring` for its ring (kind 20) |
| balloon | `kit.figs` for `balloon.figs` |
| hayrun | `kit.records` for its track records; `kit.rig` chase for `hayrun.view`'s boom |
| golf | `kit.records` for `golf.saves`' fewest-strokes bests |
| powder, sheep | `parts.release`, `parts.release_pool` for `powder.props.release_model` and `sheep.cast`'s hand removal |
| bumper, dungeon, golf, marble | `rig.fit` for their box-fitting solvers (bumper's is this one) |
| harvest | `kit.rig` chase for `harvest.view`'s boom |

## Not there yet

Left because one game wants them or the wish is not a function yet: a banner
queue (Ironhorse only: `kit.chrome` shows the latest banner; Ironhorse's
`panels.banner` queues), `neon.heavens` / `ironhorse.heavens` (the sky
painter, two games but different pictures, wants its own design), a "duck"
event (Neon), Neon's road hooks (three runners share the vertex half, none
written down), Rapids' course by kind, Hay Run's lane module, a raster
painter on kit.paint (Bumper, Dungeon, Ghosthunt, Marble each paint their
own, the strokes differ; wants a design pass), `kit.parts` alpha per part and
squash (Powder, Bumper, Hay Run: touches parts' instancing, left for a
deliberate change), a crowd of figures (Dungeon), Golf's per-colour passes,
Lakefish's two-section pose, Sheep's ring pool (kit.figs `RING` in `ADD`
does it), Marble's grid Dijkstra (one game), Skyhook's count of an engine's
pending models (the engine's to give).

`kit.controls` (a game binds `ae3d.input` actions itself, as
`src/harvest/main.ae` does), `kit.debug`
(each game has its own `<game>.debug`; the shared convention is
`<GAME>_DEMO=n` with `<GAME>_NEEDS=1` printing `"<frames> ENV=value ..."`,
which `demo.sh` and `coverage.sh` rely on).
