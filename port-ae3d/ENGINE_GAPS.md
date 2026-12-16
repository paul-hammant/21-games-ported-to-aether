# Engine gaps found while porting the Qwen4 games

Each with what showed it, the smallest program that does, and what the port
does instead. ae3d is pinned at 50256be3. The ten found by the Amberwick
port (`~/qwen-4-35b-swarm-amberwick-farm/port-ae3d/ENGINE_GAPS.md`) still
hold and are not repeated here; numbering carries on from them. The lead
keeps this file; a game's agent appends a section headed with the game's
name.

## 7 (Amberwick's). aephysics defines articulation_dof_count twice

Still so at this pin. `aether.sh` builds against a patched copy under
`build/deps/aephysics`, made once.

## marble: an instanced model does not follow its parent

A model with instancing on (`core.model_enable_instancing`) and a parent set
(`core.model_set_parent`) draws its instances where their own transforms put
them in the world: the parent's turn is not applied. Marble Labyrinth hangs
the whole plate under one pivot that the tilt turns; the shelves, drawn as
one instanced cube, stayed level while the plate tipped through them (seen
in `shots/marble/p3-board3` before the change, while the plain models
parented beside them, the bumpers, turned). The smallest program would be a
pivot turned 10 degrees about x with an instanced cube and a plain cube both
parented to it; it has not been written as a standalone file. The port draws a model a shelf instead (a board has 4 to
about 20 merged shelves), so the count stays small.
