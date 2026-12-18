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

## 11. The loader has no cone, torus, tube, lathe, extrusion, rounded box, disc, ring or polyhedron

Every one of the 21 originals uses several (`ConeGeometry`, `TorusGeometry`,
`RoundedBoxGeometry`, `TubeGeometry`, `LatheGeometry`, `ExtrudeGeometry`,
`RingGeometry`, `OctahedronGeometry`); `ae3d.loader` has cube, sphere,
cylinder (lying along x), capsule, plane, quad and grid.

- **Workaround:** `kit.shapes`, built with `core.mesh_push_vertex` /
  `mesh_push_triangle`, each checked closed and wound outward by its volume.
- **In ae3d:** the same in the loader (being added in another session), with
  one convention for the axis (these stand on y).

## 12. A loader quad's picture cannot be repeated

`loader.quad` and `plane` have uvs 0..1 and there is no uv scale on a model
or a material, so a 1,400 m ground would stretch one picture across itself.

- **Workaround:** `kit.shapes.slab(width, depth, across, along)`, a quad
  whose uvs run 0..across, 0..along.
- **In ae3d:** `model_set_uv_scale`, or a tiling argument on the loader's.

## 13. A picture's alpha did not show through a blended, instanced model (not run to ground)

Harvest Day's first shadows under crows and weeds were an instanced quad
with a picture registered through `picture.register_rgba` (black, alpha 0.75
at the middle to 0 at the rim), `core.model_set_blend(m, BLEND_ALPHA)`. Both
renderers drew opaque black squares (shots/harvest/hud-*.png at commit
b76f439). Additive models with a strong emissive likewise drew as solid
pale shapes. Not reduced to a small program: one attempt only, so this is a
report of what was seen, not a diagnosis.

- **Workaround:** round meshes (`kit.shapes.disc`) seen through by the
  material's own alpha (`model_set_alpha(0.42)` with `BLEND_ALPHA`), which
  draws as expected; glows with a low emissive strength.

## 14. A hidden run plays sound aloud unless AE3D_AUDIO says not to

`AE3D_HIDDEN=1` keeps the window off the screen but the sound device is
still opened, so a shot of a game with sound is heard.

- **Workaround:** `shoot.sh` and `coverage.sh` set `AE3D_AUDIO=headless`;
  `kit.sfx.start` opens no player on a hidden run unless `AE3D_AUDIO` is set.
- **In ae3d:** hidden could imply headless audio.

## Ghosthunt: an unlit glow ignores its alpha unless the material's own blend is set (a diagnosis for 13)

A model drawn on the lit shader's glow path (`core.model_set_exposure(m, e)`
with `e > 10`: colour = diffuse x texture x instance colour x e/10, no
light) takes its alpha from `material.blend`, not from the model's blend:
`shaders/lit/module.ae` reads `glow_alpha = if (material.blend != 0) {
texture alpha x material alpha x instance alpha } else { 1.0 }`.
`core.model_set_blend(m, BLEND_ADD)` sets `m.blend` only, so the quad's
texture alpha and every `model_set_instance_alpha` are dropped: a soft glow
texture with white RGB drew as a lit square (the salt circle, the halos).

- **Smallest program:** a `loader.quad` textured with a white disc that has
  alpha falling to 0, `model_set_exposure(m, 20.0)`, `model_set_blend(m,
  core.BLEND_ADD)`: a white square on both renderers.
- **Workaround (src/ghosthunt/figures `glowing`, src/ghosthunt/fx
  `glow_model`):** also `core.material_set_blend(core.model_material_at(m,
  0), mode)`; and paint glow textures premultiplied (RGB times alpha).
- **In ae3d:** the glow path could read the model's blend as the lit path
  does.

## Ghosthunt: the key light's cascades shadow a closed room

An interior's directional moon (the engine's key light) is shadowed by the
room's own walls and ceiling, so no moonlight reaches inside. The original's
moon fill had no shadow. Workaround: the outer walls, ceiling and beams are
`model_set_casts_shadow(false)` (src/ghosthunt/mansion `shadowless` looks);
props still cast. Not a defect, a note for every indoor game.

## Lakefish: small HUD text loses thin stems; additive/alpha instance alpha differs by renderer
Text at 12 pt or less in `hudvg` drops the stems of i, l, u (hidden 1280x720): "whole" reads "who.e". 13 pt is clean.
Per-instance alpha (`model_set_instance_alpha`) is honoured on Vulkan and ignored for additive models and for textured alpha models on OpenGL (shadows come out darker). Worked around by folding alpha into instance colour (additive) and one model per strength (alpha).

## Neon Drift: no per-instance emissive (the glow path stands in)

A neon game wants many small parts that give off light, each its own
colour, in few draws. A material's emissive is one colour for every
instance. Workaround (src/neon/figs): pools drawn on the lit shader's glow
path (`core.model_set_exposure(m, 20.0)`, over 10), where the colour is the
instance's own times exposure/10 and nothing lights it; an added pool sets
the material's blend too (as Ghosthunt found). A whole highway of hazards is
about 25 draws. The road itself is light of its own through a lit surface
hook (emissive over a black albedo), which worked first time on both
renderers.

- **In ae3d:** an instance emissive (or "emissive = instance colour"
  switch) on the lit path, so a glowing part can still take the light.

## Hay Run: small things met

- **`physics.heightfield` answers null without `physics.attach(e)`**, and
  `heightfield_draw(null)` answers null in turn, so the first sign is a
  crash in `core.model_set_texture` far from the cause
  (`src/hayrun/main.ae` attaches before the script starts; Amberwick's
  `main.ae` does the same, but nothing in `docs/heightfields.md`'s example
  says it must). A line in the doc, or a message from `heightfield`.
- **The engine's physics cannot be stepped by a suite.** A headless
  `engine_new()` that is never run has no call that steps the world a
  frame, so `hayrun.tumble` (fallen bales as rigid bodies on the height
  field) has no suite: it is only seen in demo runs. The rules carry their
  own fall for a bale (`hayrun.load.fall`) and the engine's bodies take
  over through one flag (`held`), which is the seam the suites test
  instead. In ae3d: a `physics.step(p, dt)` a test may call.
- **`ae3d.vehicle` is a racing car** (slip-and-load tyres, a drivetrain, a
  400 Hz step). A game whose vehicle is arcade by design (no side slip, a
  yaw clamp, a top speed) has nothing lighter to reach for; Hay Run's rig
  is its own code (`hayrun.drive`). Not tried and failed: read and judged.
  A kinematic "bicycle" car with a hitch for a trailer would serve Hay Run,
  Harvest Day's combine and the sheepdog's quad alike.
- **Seen, not run to ground:** in `shots/hayrun/first-vk.png` (frame 300)
  the trees and the rig cast shadows on the ground; in `first-gl.png`, the
  same frame on OpenGL, they cast none. Later OpenGL frames have them
  (`demo14-gl.png`, frame 1800), so it may be the first seconds only. One
  pair of shots, no smaller program.

## Rapids: what the river needed of the engine

- **The water can be carried along a long river.** `ae3d.water`'s surface is a fixed-size model
  and its ripples a fixed field, and the river is 400 to 2,600 m long. Moving the surface model
  with `core.model_set_position` (and the ripples' `x0` / `z0` with it) works: the waves are drawn
  from world x and z, so the swell does not travel with it, and the field's rings stay with the raft
  (the river's own frame, where the raft and the water go downstream together). No gap, but a
  `ripples_recentre` that shifts the field's cells would let a stroke's ring stay where the water
  was when it was made.
- **`world_text_fixed` is drawn mirrored from the side its lines run the wrong way.** A gate banner
  read from -z (the chase lens) came out reversed with the lines along +x; along -x it reads.
  Documented as "mirrored from behind", so this is a note, not a defect.
- **No `core.model_set_visible`.** To take a model out of a scene a program calls
  `engine.engine_remove_model` (rapids.place does, for a river's banks when another is laid).
- **Two modules whose last name is the same.** A game's `rapids.sparks` that imports `kit.sparks`
  makes every `sparks.<name>` resolve to the game's own module first (the compiler warns); the game's
  module is `rapids.bits`.
- **Per-instance alpha** is as in the Lakefish note: foam, rings and flecks are additive pools that
  fade by colour, not by alpha.

## Crypt Cleaver: the HUD font drops thin capitals at small sizes

At 9.5 to 11.5 px (hudvg `text`, the menu's `hud.text`) an `I` and an `l`
vanish from some words on both renderers: "FINISH" drew as "FIN SH", "CHAIN"
as "CHA N", "RIME VAULT" as "R.ME VAULT", "Clear" as "C.ear" (shots/dungeon
p6-hud, p6-demo15 at commit 0f7a5c1). At 12.5 px and up they draw. Not
reduced to a small program. Workaround: the port's small text is 12.5 px or
more.

## Crypt Cleaver: kit.sfx.start plays its mixer before the voices are in it

`kit.sfx.start` calls `synth.play` at once, and a game then adds its voices
to a mixer already playing on the audio thread. Not shown to break anything
(the crashes first blamed on it were the port's own, AETHER_GAPS), but the
port makes its mixer itself and plays it last, as Ghosthunt does.

## Powder: the procedural sky is dark near the horizon on the side away from the sun

A mountain run looks down a long slope with the sun behind the rider, so the
sky in the middle of the picture is the engine's procedural sky low over the
horizon on the anti-solar side. `skypalette` can tint it (the tint keeps the
sky's own brightness, so it cannot lighten it) and `engine_set_sky_overcast`
the same, so a whiteout's sky is a dark grey wedge between light fogged
banks (shots/powder, mountain 5). Clear mountains are fine (a deep blue).
The port picks the hour from the sun's height in the original's table and
uses a high noon hour for the foggy ones; neither lightens it.

- **Smallest program:** `engine_set_time_of_day(e, 12.6)`, `engine_set_fog`
  with a light colour, a camera looking along a long downhill. The fog
  whitens the ground and trees but not the sky.
- **In ae3d:** a fog that melts the sky's horizon band into the fog colour
  (as the original's painted sky did), or a `sky_horizon(colour)` setter.

## Powder: the sun's side is not settable

`sky.sun_direction(hours)` leans the sun's arc south and fixes its azimuth
(z = -0.40 of the direction for every hour); a game that wants its sun on
the left or the right (the original's `az`, -1.0 to 0.75) can only pick an
hour for the height. Powder picks the hour by elevation and takes the
afternoon for a negative azimuth.

## Powder: colours the palette takes are not all in one space

`skypalette.fog` and `tint` take a colour as it shows (sRGB, 0 to 1);
`sun` and `ambient` are light values. Passing a linearised fog colour (as
`kit.look.colour` does for its own call) darkens the horizon. Worth a line in
`docs/sky-palette.md`.

## Powder: a particle near the lens is a flat disc

`ae3d.particles` draws every particle a camera-facing disc with a hard edge
and no soft fade, so snow thrown 4 m from a chase camera is a white ball
the size of a head. The port keeps the sizes small (0.11 m for spray) and
adds more of them.

## Powder: kit.parts has no alpha and no nested groups

A translucent banner (a sector gantry, a gate's curtain) cannot be one part;
the port hides the whole group when the lens closes on it. A rider's arm
cannot follow its torso's lean because a group is not nested in another, so
the torso and the arms are moved by the same offset.

## Iron Horse: what was met

- **hudvg text drops a capital I in some places** (seen on both renderers):
  "DYNAMITE [E]" draws "DYNAM TE" and "SPEND IT [C]" draws "SPEND T" at 11 pt
  in a `text(...)` of a `hudvg.draw` block, where "ADRENALINE", "FIRST RIDE"
  and "LANTERN NIGHT" in the same size draw whole. It looks like an `I`
  after an `M` or a space. No smaller program was written to show it.
- **Particles near the lens become flat discs** (the original's round-30
  complaint, met again): a `kit.sparks` "dust" born at the rider's feet and
  drifting up past the chase camera is a 60 px pale disc on screen. Worked
  round with smaller sizes and shorter lives; a per-particle fade by distance
  to the camera (ae3d.particles) would fix it where it is born.
- **A sunset sky lights everything the sky's colour**: with a painted sky
  (`engine_set_sky`) of a red horizon the engine's sky light tints every lit
  face red, and the lit instanced boxes then read as one hue from the cliffs
  to the deck (Lantern Night, Cattle Drive). A knob for how much of the sky
  light a model takes (or the sky light's own saturation) would let a game keep
  the sunset in the sky only. Worked round by lowering the exposure and
  washing the key light toward white.

## Bumper: the engine's sea draws no body until a shore is set

`water.simulation_new` + `simulation_build` with only a colour set draws a
pale, colourless sheet (the sky behind it, a lilac white at noon) whatever
the colour, reflection or exposure: `depth_fade` starts at 0, and the sea
shader's body cover (`opacity * (1 - exp(-below / depth_fade))`) comes out
as nothing over open water with nothing drawn under it. Lakefish never saw
it because it sets a shore.

- **Smallest program:** a 150 m `simulation_new(150.0, 0.06)`, colour
  (0.01, 0.17, 0.48), opacity 1, built and added at y = 0, hour 14, the
  camera 30 m off looking down: a uniform pale sheet on both renderers
  (build/bumper.tmp/w.ae while it lasted); `simulation_set_shore(sea, 0.4,
  0.0)` makes it blue.
- **Workaround (src/bumper/island):** always `simulation_set_shore`.
- **In ae3d:** a default depth fade that draws the body over open water.

## Ember Winds (balloon)

- `core.camera_set_fov` is the horizontal angle; a game written to a vertical angle (three.js's 46 degrees) frames about twice too close until converted (`balloon.rig.horizontal`). Worth saying in the camera's doc comment.
- No `model_set_visible`: a single model (the balloon's envelope) is hidden by scaling it to nothing (`balloon.craft.vanish`).
- `core.model_set_outline` is Vulkan-only and marks eight models a frame, so the original's ink outline on every lethal stone is an ink-coloured slab behind each one instead (`balloon.stage.stone`).
- kit.sparks kinds take one colour each; a multicoloured burst (the original's per-particle palettes) is several kinds.

## magnet: a shifted or turned `kit.parts` group does nothing until `place`

Not an engine fault but worth knowing: `parts.shift` and `parts.turn` only
set the group's offset; the instances are written by `parts.place(m, m.at,
m.facing)`. Magnet's gantry sat at its pivot (the origin) for its first two
shots because the frame shifted its three groups and never placed the model.
The kit's header says so; its examples show `place` only for whole-model
moves.

## magnet: what worked, for the next port with a ghosted part

An instanced model with `model_set_blend(m, BLEND_ALPHA)` and
`model_set_alpha(m, 0.42)` draws see-through on both Vulkan and OpenGL, with
its shadow, and is the port's answer to the original's "x-ray" plate girder
(the girder is between the lens and the hook in nearly every frame). The
translucent boxes of one instanced mesh do not sort against each other, which
reads as a glassy lattice, not as a fault, for this one part.

## Kaiju: what was met

- **An emissive map does not follow `model_set_triplanar`.** A block's
  facade mapped from the world (`core.model_set_triplanar(m, 3.4)`, so
  every block's windows were the same world size, the original's
  per-instance uv patch) took its lit windows from the mesh's own uvs
  (`core.model_set_emissive_map`): each side of a block drew one giant lit
  window over its triplanar facade (seen in a night shot of the
  build before commit 1576c90, shots/kaiju/p5-army before the change). Not reduced
  to a small program. The port draws the facade as 24 instanced meshes,
  each a grid of bays by floors baked in its uvs, and gives a block the
  nearest grid (`kaiju.skyline.grid_of`): albedo and emissive share the uvs.
- **`camera_set_fov` read as the vertical angle here.** With 60 passed, a
  25 m monster on a 45 m arm filled half the frame's height, as three.js's
  vertical 60 does; turning 60 into its horizontal equivalent at 16:9
  (91.5, after Ember Winds' note above) shrank the monster to a quarter of
  the frame. Both shots are of the same frame of the same demo. Which of
  the two notes holds (or whether it depends on the aspect) wants a small
  program; the port passes three.js's numbers as they are.
- **No cross-renderer silhouette outline.** R22's inverted-hull outline
  round the whole monster has no equivalent that draws the same on both
  renderers (`model_set_outline` is Vulkan-only); the port leaves it out.
- **`ae3d.breakoff` is a crash's parts on a rigidbody** (a bumper hanging
  on its bolts), not rubble: a collapsing tower's slabs have nothing to
  break off from. Debris in the port is its own ballistic chunks and
  rubble an instanced mound per collapse, as the original's were; there is
  no "a few hundred short-lived tumbling boxes" in the engine between
  particles and physics bodies.
- **Small HUD digits:** at 13 pt a "4" in hudvg `text` drew with its stem
  missing ("4%" read "1%", shots/kaiju/demo6 at commit a816ef9), and
  a "1" in a menu label at the same size ("$18461" read "$ 8461"). The
  port's small text is 14.5 pt and the card's lines taller.

## Firehawk: what the burning city met

- **`core.camera_set_fov` is the vertical angle at this pin**, whatever
  the Ember Winds note above says: `camera_update_projection` hands it to
  `mat4_perspective`, whose `m5` is `1 / tan(fov / 2)` and `m0` that over
  the aspect. Converting three.js's 58 degrees to a horizontal angle (89)
  put the chase lens nearly twice too far out (`shots/firehawk/p4-spray` at
  commit 977cbd5, before the fix). Worth one line in the camera's comment.
- **A glow stamp drew far brighter than its instance colour (seen, not run
  to ground).** The drop line under the craft (an instanced
  `kit.shapes.frustum`, closed or open, on the glow path with BLEND_ADD,
  `model_set_instance_color` at 0.004 of white) drew as a pale opaque
  column on both renderers, where the fire columns made the same way at
  similar strengths drew faint. Capacity 1 or 2, closed or open, made no
  difference. The line is off (`FIREHAWK_LINE=1` shows it); no smaller
  program written.
- **`ae3d.particles`' fire is the right tool for a burning city and wants
  sizes three.js never needed:** the flame tongues read as a campfire on a
  17 m roof until each particle was 4 to 10 m (set_fire doubles the
  height). Not a gap; a note for the next fire game.
- **A hidden run's weather:** `weather_set(RAIN)` draws its streaks and the
  fog the port sets afterwards holds; rain under a palette's own fog looks
  right (`shots/firehawk/demo5`).

## Surf Rush: the wave as a lit hook

- **Vulkan's cluster cut takes a lit-hooked model by its unhooked mesh.** The
  ocean is a strip laid flat (local x is the place across the wave's section,
  local z the row) and shaped entirely by a vertex hook. As one model of 172,800
  triangles it is over `vulkan.CUT_TRIANGLES` (8,192), so the cluster cut built
  its graph from the flat strip, found a plane, and drew it with a few big
  triangles: on Vulkan the wave came out in straight-edged panels with no swell
  down the line, on OpenGL (no cut) it was right. `AE3D_CLUSTERS=off` fixes it,
  which is how it was found. `vulkan.clusterable` excludes skinned, crowd,
  grass and own-GLSL models but not hooked ones, whose drawn shape the cut
  cannot know.
  - **Smallest program:** a 120 x 120 grid laid flat at y = 0 and a vertex hook
    that sets `position.y = sin(position.x) * 3.0`; on Vulkan the ripples are
    gone and the grid draws as a handful of flat triangles.
  - **Workaround (src/surf/ocean):** the ocean laid in 23 chunks of 40 rows
    (7,680 triangles each), which the cut leaves alone; each chunk's bounds are
    widened with two loose vertices to where the hook puts the water.
  - **In ae3d:** `clusterable` false for a model with lit hooks (or a switch to
    keep a model out of the cut).
- **Nothing is drawn over everything on both renderers.** The original drew the
  pockets' hoops of light with the depth test off so they read through the
  wave; `core.model_set_xray` is Vulkan-only and there is no depth-test switch
  on a model. The port lifts the hoops 3 m clear of the water.
- **The sun's side, again (Powder's).** The port turns the engine's key light
  to the original's sun after `engine_set_time_of_day` (writing
  `engine_light(e).direction`), which works for the light and the shadows, and
  paints its own sky with the sun where the light is, since the procedural sky
  draws the hour's sun.
