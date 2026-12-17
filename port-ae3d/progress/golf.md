# Moon Mini Golf on ae3d: progress

The port of `../games/golf` (8,871 lines of three.js, 25 holes) to ae3d in
Aether. Design target: the game's `NOTES.md` and how it plays; the
JavaScript is reference for numbers only.

    ./build.sh golf
    ./shoot.sh golf <name> [GOLF_...=...]
    ./run_tests.sh golf

## What the game is (from NOTES.md and the tables)

Pastel sci-fi mini golf on floating platforms over the Moon, the Earth in
the sky. Drag back from the ball to aim and set the power (a dotted
preview runs the real physics), release to putt. 25 holes, par 103, each
adding a hazard: sand, ramps and jumps, the windmill, the loop, a ferry,
frost, a gravity well, bounce pads, wormholes, jet vents, rogue pods,
rifts, blast doors, lift bubbles, crumble bridges, gust lanes, cracker
boulders, mag rails, spin decks, solar gates. Three moon shards a hole
(the first is a one-stroke mulligan, all three a sweep). Stars from par,
moon points with a hot streak, ranks, a cushion (a stroke budget against
par that ends the round at zero), SHARD RUSH (a clock that shards and
sinks buy time on), seven ball liveries with perks unlocked by stars and
shards, a level select, a scorecard.

Keys: drag back from the ball with the left button and let go to putt
(or the arrows aim and set the power, Space putts), Q / E turn the camera,
W / X zoom, R resets the view, Tab the scorecard, Escape the title, M
mute. Title: Enter (TEE OFF) a round, S the rush, L the level select, a
click on a ball livery to wear it. Level select: arrows and Enter or a
click. End card: Enter again, L the holes, Escape the title.

Debug starts (environment):

| Variable | What |
|---|---|
| `GOLF_HOLE=n` | hole n on its own (the original's `#holeN`) |
| `GOLF_ROUND=1` | a round from hole 1 (or from `GOLF_HOLE`) |
| `GOLF_RUSH=1` | SHARD RUSH |
| `GOLF_MENU=1` / `GOLF_LEVELS=1` | the title (the default) / the level select |
| `GOLF_CARD=1`, `GOLF_WIN=1`, `GOLF_LOSE=1` | the scorecard, a won and a lost round's end, with made-up scores |
| `GOLF_ALL=1` | every hole cleared with made-up bests |
| `GOLF_DEMO=n` | a scripted demo from `golf.demos` (20); `GOLF_NEEDS=1` prints its frames for `demo.sh` |
| `GOLF_PILOT=1` | the pilot putts |
| `GOLF_SHOT=angle,power` / `GOLF_AIM=angle,power` | one putt at 0.5 s / the aim shown |
| `GOLF_GEAR=id` | a ball livery (`regolith`, `mint`, `gold`, `plasma`, `rose`, `horizon`, `quasar`) |
| `GOLF_SAVE=path` | the save file (a hidden run writes none without it; a visible run uses `golf.save`) |
| `GOLF_LOG=1` | events and fps printed |
| `GOLF_CAM=x,y,z,lx,ly,lz` | the camera held, for close shots |
| `GOLF_EXPOSURE`, `GOLF_BLOOM`, `GOLF_SUN`, `GOLF_MUTE=1` | the look's knobs; silence |

## Modules

| Module | What |
|---|---|
| `golf.holes` | the 25 holes as one builder table, `hole(n, name, par, pitch, angle) { tip(..) tee(..) cup(..) plat(..) wall(..) bunker(..) ... }`, every builder call of the original in its order (33 verbs) |
| `golf.sim` | one hole with no engine: colliders and zones laid from the table, the original's stepBall / collideBox / collideSphere, the moving parts (windmill, sweepers, pods, doors, ferry, crumble bridges), the loop ride, the cup and its suction, shards (the original's seeded placement), strokes, the stroke limit, losing the ball (+1, a beam back) and rifts (+2), the aim preview, events out; a copy of state for trying shots |
| `golf.rules` | stars, the shard mulligan, moon points and the streak, ranks, the cushion, the rush's clock and points, the result words, the seven liveries and their perks |
| `golf.saves` | per-hole bests, unlocks, the livery in use and those announced, the best round, points, the rush board; the file |
| `golf.round` | a ROUND, SHARD RUSH or a single hole, hearing the sim's events; banners and popups through kit.juice |
| `golf.pilot` | hands for the demos and tests: tries putts round the ball on a copy of the hole and keeps the best |
| `golf.demos` | 20 demos as a builder table |
| `golf.art` | the pictures painted in code (kit.paint): turf, hull, sand, frost, regolith, the Earth, the cup, the flag |
| `golf.world` | space and stars, the Earth, the regolith plain with craters, boulders and the ridge; the lights and the look |
| `golf.links` | a hole drawn: every piece described once and read in 15 passes (solid, 7 bright neon colours, 7 dim trims) as kit.parts models; moving parts in groups posed from the sim each frame; textured turf, sand, frost; the flag and the pin's gem |
| `golf.ball` | the ball in its livery (rolling, squash, the sink), the contact shadow and ring, the trail, the dotted aim preview and its stop ring |
| `golf.rig` | the original's camera: each hole's lane yaw, the analytic fit of ball and flag, the lead on a rolling ball, the fall-back, the sink swing, the menu framing, shake and fov punch |
| `golf.panels` | the HUD, the title, the level select, the scorecard, the end cards (ae3d.hudvg) |
| `golf.sound` | the original's blips as ae3d.synth voices via kit.sfx, the roll's noise |
| `golf.sparks` | ae3d.particles: dust, sparks, glitter, rock, the cup's confetti |

## Phases

1. Read and list: done.
2. Rules, headless: done (`holes`, `sim`, `rules`, `saves`, `round`, `pilot`).
3. The place: done. `p3-hole1`, `p3-hole3`, `p3-hole4`, `p3-hole13`,
   `p3-hole19`, `p3-hole23`, `p3-close`; both renderers alike.
4. The player: done. Mouse drag aim (screen to ground, snap to the cup)
   and keyboard aim, the preview, the camera. `p6-play`, `demo2`.
5. Everything that moves: done, all 25 holes' pieces drawn and moving
   with the sim. `demo4-loop`, `demo9-shatter`.
6. Chrome and campaign: done. `p6-title`, `demo14` (level select),
   `demo15` (won), `demo20` (lost), `demo17` (scorecard), `demo16` (rush).
7. Sound: voices written and wired; never heard (every run hidden).
8. Demos, coverage, polish: 20 demos. Frame rate on hole 25 with the
   pilot playing, 1280x720: Vulkan 120, OpenGL 152-166. `coverage.sh`
   not run.

## How the roll is held to the original

The original's `collideBox`, `collideSphere` and `stepBall` and its
`HOLES` table were run in node (the three.js maths from `../vendor`,
the original's functions taken verbatim from `index.html`, its builders
replaced by stubs that register the same colliders, the visual parts
dropped) at the port's fixed 120 Hz step on the hole's clock. Six putts a
hole (151 in all, ending at rest, in the cup, in space and in rifts,
through the loop, the gates, pads, portals and boulders) were written into
`tests/golf/test_match.ae` as goldens; the port plays the same putts and
must end the same way within two steps with every one-second checkpoint
within 1 cm. It does: worst checkpoint 7.5e-6 m. The node scripts are not
part of the port (Aether only) and are not committed; they lived in
`build/golf/oracle/`.

Two of the original's quirks are kept because they are how it plays:

- A sweeper's arm reads its speed as a vector it is not (a number copied
  into a `Vector3` is NaN), so the arm only pushes the ball out of itself
  and never bats it.
- A rogue pod's other coordinate is set to its base too
  (`c.set(base + off, y, base)`), so a pod laid at (0, -2.4) along x rides
  the line z = 0; the picture followed the same point.

And two are the port's: the moving parts run on the hole's clock (the
original's ran on the page's, so their phase depended on how long the tab
had been open) and step with the ball at 120 Hz.

## Tests

`./run_tests.sh golf`: 9 suites, 40 cases, all passing.

- `test_holes` (4): the table: 25 holes, par 103, hole 1's pieces, tees
  and cups on platforms, where the hazards come in.
- `test_sim` (6): a hole laid out, a still ball, a straight putt, the
  preview silent and harmless, no putt while rolling.
- `test_match` (1 case, 151 putts): the roll against the original's (above).
- `test_rules` (10), `test_saves` (5), `test_round` (5): scoring, bests,
  the file, a round's points/streak/cushion, a pick-up, a lost round, the
  rush clock.
- `test_pilot` (2): the pilot sinks every one of the 25 holes (30 strokes
  in all: the physics is deterministic and the cup's suction forgiving, so
  a search finds an ace on 20 of them).
- `test_scene` (5, headless engine): a course built in its passes, a pod's
  picture where the sim's pod is, a broken boulder hidden, the shadow's
  ground, the rig's lane and framing.
- `test_demos` (3): the demo table.

Shown to fail by breaking the code (mutate.sh): the 0.94 scrub, the pod's
base coordinate, the sweeper's bounce, the cup's radius, the cushion, the
hole-in-one points, the shard best, the pick-up, the preview's silence,
the pod's picture, the boulder's hiding, the shadow's ground, the lane yaw.

## Differences from the original

- The moving parts run on the hole's clock at 120 Hz (see above).
- The aim preview's dots are every other step of the original's line.
- Not ported: touch, the live minimap and its legend, the x-ray fade of
  walls hiding the ball, the hazard briefing ("CROSSWIND", "BRIDGE - IT
  DROPS") under the aim, the ghost comet (a replay of the best putt), the
  sky's grade shader (speed streaks, flash), the plain's scenery
  buildings (`sceneryGround`: domes, towers, landers; the table keeps
  them), the lift bubbles' shader shell (drawn as rings), the gust and
  vent animated sheets (drawn as fixed arrows), per-shot quality steps,
  the scorecard table on the round's end card.
- Ball liveries change the ball's colours and perks; the trail's hue
  follows the glow colour only.
- Stars and shard diamonds are drawn as discs and diamonds (the engine's
  glyphs are ASCII).

## Kit wishes

- `golf.links`'s passes: one description of a model read once per
  finish (solid, a glow colour, a dim trim), so a scene of many coloured
  neon parts is a few instanced draws with emissive per pass. kit.parts
  glows a whole kind; this does it per colour without new kit code.
- kit.parts groups have no way to add parts inside a group block with an
  explicit context (`parts.group(_ctx, ...) { parts.box(_ctx, ...) }` adds
  to the body): the returned scope must be used instead. Worth a line in
  the kit README.
- A save module with lower-is-better scores (kit.campaign keeps the best
  as the highest): `golf.saves`.
