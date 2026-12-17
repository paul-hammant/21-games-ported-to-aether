# Ghosthunt on ae3d: progress

The port of `../games/ghosthunt` (brief: its `NOTES.md`): first person in a
dark mansion, a spirit lantern and a viewfinder. Aim, click, the wisp bursts
into sparks. Fourteen floors (the NOTES say 13; the last round added the
Reliquary, the boss floor), fifteen species and the Matriarch, per-floor
curses, the seance table, the endless Vigil, combos, bounties, the spirit
storm, the salt circle, star-gated reloads, S/A/B/C ranks, three hearts,
1-3 stars a floor, bests saved.

    ./build.sh ghosthunt
    ./run_tests.sh ghosthunt
    ./shoot.sh ghosthunt <name> GHOSTHUNT_LEVEL=3 ...
    AE3D_ROOT=ext/ae3d ./build/ghosthunt          # played by hand: the title first

Keys (as the original): a click takes the mouse (Escape lets it go), WASD,
Shift runs, arrows turn, click or Space snaps, Q spirit sense, F storm, R
salt, E the seance circle, P or Escape pauses.

## Debug starts (ghosthunt.debug)

`GHOSTHUNT_LEVEL=n` (1 the foyer .. 14), `_VIGIL=1`, `_ALL=1` (#all),
`_ABILITY=0..2`, `_DEMO=n`, `_POS=x,z,yaw`, `_SPAWN=kind` (a wisp 9 m ahead;
a mirror with its echoes), `_CLEAR=1`, `_GRACE=0`, `_STORM=1`, `_SCORE`,
`_HEARTS`, `_PRESSURE`, `_SCREEN=title|floors|win|lose|pause`, `_LOG=1`,
`_HUD=0`, `_HAZE=0`; the look: `_EXPOSURE`, `_MOON`, `_FILL`, `_LAMP`,
`_LAMP_SHADOWS`, `_BLOOM_AT`, `_SSAO`. `GHOSTHUNT_SAVE=path` names the
campaign file (build/ghosthunt.save by hand; none in a scripted run).
`GHOSTHUNT_SOUND=1` lets a hidden run open the sound device (headless
otherwise: a shot never plays aloud).

## Demos (ghosthunt.demos, GHOSTHUNT_DEMO=n)

1 the foyer hunted clear (it walks at what it cannot see and steps round
props) · 2 a mirror and its echoes under spirit sense · 3 the hound salted
and snapped · 4 a sworn pair in one flash · 5 the spirit storm · 6 a leech
on the shoulder · 7 the seance table · 8 the Matriarch's crown · 9 the
ballroom's poltergeists · 10 a walk (the view-model's sway and bob) · 11 the
title · 12 the floor select · 13 a lost floor · 14 the Vigil, wave after
wave · 15 the brood and its harvest · 16 a thief · 17 an ember snuffed early
· 18 the deep flash reload.

## Modules (src/ghosthunt)

| Module | What | Engine? |
|---|---|---|
| `dice` | the one seeded generator (mulberry32, as the original's floors) | no |
| `bestiary` | the species table, a builder | no |
| `floors` | fourteen floors, curses, palettes, the Vigil's moods and mix, ranks; a builder | no |
| `rules` | a hunt's numbers: catch points, combo, hearts, flash, sense, storm, salt, pressure ladder, orders, a win's tally; events out | no |
| `layout` | where everything on a floor stands; collision; line of sight | no |
| `haunt` | every species' behaviour, batches, salt, seance, poltergeists, the flash (one target, R30) | no |
| `player` | walk, look, the camera's bob, bank, shake, recoil, sprint lens | no |
| `campaign` | stars, bests, floors open, reloads, the Vigil's best; the save file | file only |
| `demos`, `debug`, `controls` | the demo table (a builder), env starts, the keys | partly |
| `paint` | every picture painted in code (boards, damask, wainscot, coffers, rugs, stone, the arched window, portraits, glow, salt) | picture only |
| `parts` | props of primitives as instanced models, one a look and shape (a builder) | yes |
| `lathe` | a smooth turned profile (robes, cowls) | yes |
| `mansion` | a floor drawn and lit from its layout | yes |
| `look` | the cool/warm split: moon key, fills, fog, bloom, exposure | yes |
| `lantern` | the view-model lantern, its spot with shadows, the flash and its beam | yes |
| `figures` | the wisps drawn, every species' tell | yes |
| `fx` | sparks (ae3d.particles), rings, salt circles, thrown furniture | yes |
| `chrome` | the HUD (ae3d.hudvg) | yes |
| `screens` | title, floor select, win/lose/pause cards (ae3d.menu) | yes |
| `sound` | every sound and the score (ae3d.synth) | yes |
| `game` | the frame | yes |

## Phases

1. Read and list: done.
2. Rules, headless: done.
3. The place: done. Shots `p3-first`, `p3-lamp`, `p3-floor7`, `p3-floor12`.
4. The player: done (walk, look with the mouse locked, the lantern on the
   view-model, the snap). Demo 10 walks.
5. Everything that moves: done: every species, poltergeists, salt, seance,
   storm, the Matriarch, the Vigil. Shots `p5-d*`, one a mechanic.
6. Chrome and campaign: done. Shots `p4-hud`, `p6-title`, `p6-floors`,
   `p6-win`, `p6-lose`.
7. Sound: written, never heard (hidden runs open no device). A person has
   to play it with sound on.
8. Demos, coverage, polish: the demos are done; `coverage.sh` not run;
   frame rate not measured.

Both renderers gave the same picture in every shot looked at.

## Tests (tests/ghosthunt), all passing (103 cases in 8 suites)

- `test_bestiary` (5), `test_floors` (8), `test_rules` (47),
  `test_layout` (6), `test_haunt` (20), `test_campaign` (7): pure.
- `test_demos` (4): demos 1 and 3 played headless through the real rules,
  haunt, player and layout, each to a win.
- `test_engine` (6): a headless engine: the keys, every floor's mansion and
  lamps, the wisps drawn, sparks, the lantern's spot and its dimming.

Mutations tried and killed (one line changed, the suite run, restored): the
combo cap, sense regrowth under a curse, the storm meter's bleed, the grain
an order returns, the A rank's threshold, the dice, the hound's shut hide,
salt holding, the leech's reach, one target a flash, batch release, the
touch, the sworn chain, the next floor opening, a reload unlocking, the
demo's chase, the leech's dimming, the salt key. One equivalent mutant
survived: a hound held in salt is stunned, which opens its hide whether or
not `burned` is set.

## Not there, against the original

- The polaroid filmstrip of captures, the off-screen threat arrows, the
  thief's HUD chip (its warning is in the bottom lane), the Matriarch's
  altar, the R15 brass styling of every card (the engine's menu theme).
- Per-floor dressing (R30's cribs, beds, pews, catacomb niches), dust
  motes, webs, litter on the boards.
- The arched window is a cutout quad, not an extruded reveal; drapes are
  boxes; candle flames are cones, not a lathe under a gradient shader.
- The grade pass (split-tone, chromatic aberration, grain): bloom and
  exposure only.
- The Vigil's moods are tabled (`floors.mood`) but not yet applied every
  fourth wave.
- Stars on the cards are `* * -` text.
- Fog is linear, tuned to be half gone where the original's FogExp2 is.
- The seance's shards do not raise the floor's total (the original's did,
  which looks like a bug there: bonus wisps never count).

## Departures, on purpose

- THE SILENCE says "spirit sense recharges twice as slowly"; the original's
  code made it twice as fast. The port follows the note.
- A floor's first wisp also needs a clear line from the spawn (on some
  floors a prop stood on the original's spot).
- A species with an aggro of its own hunts from anywhere, as the original's
  code does (its per-species ranges were only ever read as true or false).

## Kit wishes

- `ghosthunt.lathe.smooth`: a lathe with smooth normals for cloth, beside
  kit.shapes' hard-edged one.
- `ghosthunt.parts`: a props-of-primitives builder with looks (texture,
  triplanar metres, glow, blend, shadowless) and instanced output: the
  plan's `kit.parts`.
- `ghosthunt.paint`: a Canvas with put/blend/rect, a hash and value noise,
  and generic pictures (planks, damask, glow, ring): `kit.paint`.
- `ghosthunt.fx` pool_for: particle emitters keyed by colour (an engine
  emitter has one colour): `kit.sparks`.
- `ghosthunt.figures` glowing(): the unlit-glow recipe (exposure > 10 and
  the material's own blend, ENGINE_GAPS) for instanced coloured lights.
