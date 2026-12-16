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
