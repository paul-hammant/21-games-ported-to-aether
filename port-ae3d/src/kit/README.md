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
| `tetrahedron(r)`, `octahedron(r)`, `icosahedron(r)` | flat-faced |
| `empty()`, `add(whole, part, pos, scale, turn)`, `done(whole)` | `mergeGeometries`: parts joined into one mesh |
| `volume(m)`, `backward(m)`, `triangles(m)` | measures the suite uses: enclosed volume, triangles facing against their normals, triangle count |
| `flat_tri(mesh, a, b, c)`, `flat_quad(mesh, a, b, c, d)` | a flat face pushed onto any mesh |
