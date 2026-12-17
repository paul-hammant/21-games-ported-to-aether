# Hay Run (`hayrun`)

Not started. Original: `../games/hayrun` (7,281 lines, 25 rounds): a tractor
and trailer deliver round bales along one 866 m lane, 22 contracts and a Hay
Rush mode. Debug variables `HAYRUN_*`.

Only NOTES.md has been read; no code is written. What follows is a start
for whoever ports it, from having done Harvest Day (`progress/harvest.md`).

## What to take from Harvest Day and the kit, as they are

- The shape of the port: pure rules stepped headless (`harvest.sim`:
  `field`, `begin`, `step`), what a frame said left in `kit.juice`, and
  thin modules that draw and sound it. Copy `src/harvest/main.ae`'s states
  (menu, play, end, pause) and its `open`/`begin`/`settle`.
- `harvest.panels` for the HUD card, level grid and end panel over
  `kit.chrome`; `kit.campaign` for stars and bests (22 contracts, 66 stars).
- `harvest.demos` and `harvest.debug` for the demo table and the
  `<GAME>_NEEDS=1` convention `demo.sh` and `coverage.sh` rely on.
- `harvest.view` for a chase rig as numbers with a suite.
- `kit.parts` for the tractor, trailer, barn, gates, cattle, lorries, train
  (groups for wheels; `shape` for any `kit.shapes` mesh); pools for bales,
  sheep, posts; `kit.paint` for ground and road; `kit.sfx`, `kit.sparks`.
- `tests/harvest/test_show.ae`'s seam test (every sound and burst the rules
  ask for exists) is worth copying on day one.

## What is new ground

- `ae3d.vehicle` and a height field (`physics.heightfield`, as Amberwick's
  `farm.land`), and rigid bodies for the load: Harvest Day used neither.
  Amberwick's `farm.machines` and `farm.driving` are the nearest example.
  The plan's rule: the game's own motion where the feel is the game, the
  engine's bodies where things only pile and tumble (the bales).
- A lane as a spline with checkpoint gates, a perfect line and a streak.
- Hazards by contract: mud, logs, cattle and the horn, sheep, lorries,
  jump kickers, bulls, barriers, fords, black ice, a level crossing and
  train; the winch; rain, fog and night looks.

## Things that cost time on Harvest Day

- Blended, textured, instanced quads drew opaque (ENGINE_GAPS #13): use a
  round mesh with the material's alpha.
- A game module must not share a name with an engine module (`hud`).
- Hidden runs need `AE3D_AUDIO=headless` (shoot.sh sets it).

## Kit wishes

(none yet)
