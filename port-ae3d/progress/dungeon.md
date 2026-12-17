# Crypt Cleaver on ae3d: progress

The port of `../games/dungeon` (brief: its `NOTES.md`): a 3/4 melee arena
crawler. A knight in a torch-lit crypt: WASD walks, the mouse aims, a click
or Space slashes (held, it keeps swinging), Shift or the right button
dash-rolls with i-frames. Clear the companies, the portal opens, ride it
down. 24 hand-built depths and the endless ones past them, six biomes,
twenty foe families, elites with affixes, bounties, a boon draft after every
depth, the relic altar, the oath (NORMAL / NIGHTMARE), score and bests,
stars, the save.

    ./build.sh dungeon
    ./run_tests.sh dungeon
    ./shoot.sh dungeon <name> DUNGEON_LEVEL=7 ...
    AE3D_ROOT=ext/ae3d ./build/dungeon          # by hand: the title first

Keys (as the original): WASD or the arrows walk, the mouse aims, click or
Space slashes, Shift or the right button rolls, P or Escape pauses, 1 2 3
take a boon on the win card, R goes again, Enter descends from the depth
select, Tab swaps the oath. A gamepad: left stick walks, right stick aims,
A slashes, X or B rolls, Start pauses, Y goes again (bound, never tried on a
pad). Touch is not ported (desktop).

## Debug starts (dungeon.debug)

`DUNGEON_LEVEL=n` (#lvlN; 25 and up are endless), `_ALL=1` (#all),
`_OATH=1`, `_SCREEN=title|select|altar|win|lose|pause` (#win, #lose),
`_DEMO=n`, `_SPAWN=bulwark` (DBG.spawn; `all` the roster in rows; a list),
`_ELITE=warden|frenzied|volatile`, `_CLEAR=1`, `_WAVE=n`, `_STILL=1` (a
portrait: nobody moves), `_GOD=1`, `_FURY=1` (DBG.fury), `_BOONS=a,b`,
`_RELICS=heart:2,sunder:1`, `_GOLD`, `_HP`, `_COMBO`, `_POS=x,z`, `_SEED`,
`_BOT=1` (DBG.bot, the autopilot), `_LOG=1`, `_HUD=0`, `_SAVE=path` (the
save is build/dungeon.save by hand, none in a scripted run), `_SOUND=1` (a
hidden run's sound opened anyway); the look: `_EXPOSURE`, `_BLOOM_AT`,
`_KEY`, `_TORCH`, `_BRAZIER`, `_POOLS`, `_FLOOR`, `_CAMDIST`, `_SSAO`,
`_GRADE`, `_LAMP_SHADOWS`. `_NEEDS=1` prints a demo's "<frames> ENV=value".

## Demos (dungeon.demos, DUNGEON_DEMO=n)

1 depth 1 fought by the autopilot to the portal (cleared in 18 s untouched;
the original's autopilot: 21.8 s, untouched) · 2 the roster for a portrait
· 3 a bulwark · 4 the slime king (whirlwind and cinder) · 5 fury · 6 the
grinding dark (unlit, the mills) · 7 elites · 8 the acid warren · 9 the
underthing · 10 the siege yard (rails, grave spears) · 11 the chainmaul's
hook · 12 the mending vault · 13 the charnel pit (mimics) · 14 the title ·
15 the depth select · 16 the relic altar · 17 a depth won, the boon draft ·
18 a death · 19 the iron choir on nightmare · 20 endless · 21 the bone
colossus · 22 the golem's vault · 23 slashes and rolls by hand · 24 depth 1
won, a boon taken, on to depth 2.

## Modules (src/dungeon)

| Module | What | Engine? |
|---|---|---|
| `foes` | the twenty families and the three affixes, a builder | no |
| `depths` | 24 depths (a builder), the endless mixes, biomes, waves, threat, bounties | no |
| `boons` | 14 boons, 13 relics, the oaths, the knight's numbers (MOD) | no |
| `arena` | a depth as numbers; spawn, hurt, kill, the knight's hurts, the slash as an `ae3d.overlap` cone | no |
| `horde` | every family's fight, wind-ups, ring discipline | no |
| `traps` | spike plates, lava, bone mills, grave spears; bolts, globs, acid, lanes, shockwaves, pickups | no |
| `fight` | the frame: walk, roll, slash (aim assist), timers, bounties, portal, the win's tally | no |
| `bot` | the autopilot (DBG.bot) | no |
| `campaign` | the save | file only |
| `demos`, `debug`, `controls` | the demo table (a builder), env starts, the keys | partly |
| `paint` | every picture painted in code (stone, glow, rune, inlay, door, wear, grate, lava, acid, lane, grime) | picture only |
| `props` | Ghosthunt's set of parts, with crystals, rocks, discs, spikes | yes |
| `crypt` | the room drawn and lit: lamps, flames, pillars that fade, biome dressing, the boss dais | yes |
| `look` | the key, fill and rim, fog, bloom, exposure, the grade as a table | yes |
| `knight` | the hero (kit.parts), his torch with a shadow, his lights, ring, reach arc, reticle | yes |
| `figures` | the twenty figures through shared instanced solids, tints, elite rings, wind-up rings | yes |
| `fx` | sparks (kit.sparks), floor light, wakes, projectiles, traps, coins, the portal | yes |
| `view` | the camera: the 3/4 lens, the fight's pull, the screen-space solver, shake, the title orbit | yes |
| `chrome` | the HUD (ae3d.hudvg) | yes |
| `screens` | title, depth select, altar, win and boon draft, death, pause (ae3d.menu) | yes |
| `sound` | every sound (ae3d.synth through kit.sfx's table), the drone, the bell, the heartbeat | yes |
| `game` | the frame | yes |

## Phases

1. Read and list: done.
2. Rules, headless: done.
3. The place: done. Shots `p3-first`.
4. The player: done. Shots `p4-bot`.
5. Everything that moves: done: every family, elites, bosses and phase
   two, every hazard. Shots `p5-gallery` (Vulkan only), `p5-d1` .. `p5-d23`.
6. Chrome and campaign: done. Shots `p6-hud`, `p6-title`, `p6-demo15`
   (select), `p6-demo16` (altar), `p6-demo17` (win), `p6-demo18` (death).
7. Sound: written, never heard (hidden runs play on the headless mixer). A
   person has to play it with sound on.
8. Demos, coverage, polish: the demos are done; `coverage.sh` not run;
   frame rate not measured (a hidden 3600-frame run took 30 s of wall time).

Both renderers gave the same picture in every pair looked at.

## Tests (tests/dungeon), all passing (92 cases in 3 suites)

- `test_tables` (34): the families, the depths and endless mixes, biomes,
  waves, threat, bounties, boons, relics, the oath. Pure.
- `test_fight` (39): the slash's cone, reach and aim assist, whirlwind, the
  bulwark's guard (front and back), the sundering maul, the warden, a
  buried crawler (uncuttable; erupting under the knight), kills, chains,
  fury, splitters, a killed bloat's blast, the bonewright's rite, the
  knight's hurts and mercy, the nightmare's shorter mercy, the roll's
  i-frames, the death beat, second wind, waves, the portal, stars, the
  flawless multiplier, bounties. Pure.
- `test_engine` (19): a headless engine: the keys, every depth's room with
  its lamps and pillars, pillar fading, the unlit lamps, every figure drawn,
  a kill's light and wake, the portal's light, the torch's shadow, the
  camera's box, the save written and read, the altar, the demos' table, the
  autopilot clearing depth 1 and the colossus.

Mutations tried and killed (one line broken, the suite run, restored): the
reach, the bulwark's guard sign, fury's 12, the last company's surge, glass
fury's damage, the altar's price check, the near-lens pillar fade, a dead
foe drawn, the nightmare's mercy, the burrower's dive.

## Not there, against the original

- The sword-trail shader is a fan of glow, not the original's crescent with
  its soft edge; afterimages of the roll are not drawn.
- The R19 dust motes in the air, the hp bars over hurt foes, the waypoint
  pip to the portal.
- Foes are simplified figures of primitives (5 to 13 parts each, R19's
  grime as one shared texture, triplanar); the original's are richer
  (robes as lathes, the mimic's tongue, the burrower's spiral, the
  colossus's spine).
- The grade's vignette is a feathered HUD stroke; the grain is not there;
  the death drain is a dark wash, not a desaturation.
- The camera's distance governor for corners (R20) is not ported; in a
  corner the knight can sit near the frame's edge, and the lens is closer
  than the original's in boss rooms.
- Glyphs are ASCII (the original's boon and relic glyphs are Unicode).
- The win card's NEXT DEPTH button stays shown while boons are offered.

## Departures, on purpose

- The bulwark's shield blocks blows from the FRONT, as the notes say; the
  original's test (`forward . (foe - knight) > 0.3`) blocked blows from
  behind.
- Bats dive: the original's bats never left their walking state (nothing
  set 'up'), so they never dove, though the select screen says they do.
- The colossus returns to walking after raising the dead (the original's
  stayed in 'raise' for good).
- A bone mill cuts a foe every 0.9 s it touches one (the original's timer
  only ran down in lava, so a mill cut each foe once).
- The Rime Vault gets its ice spires (the original's dressing tested for
  'ice', the biome's props, against its id 'frost', so it got rubble).
- The slash's reach is ae3d.overlap's cone touching the foe's circle:
  inside the arc it is the original's test; at the arc's edge a foe is cut
  if its body touches the edge, not only its centre.
- The lens sits 1.4 m further back than the original's (DUNGEON_CAMDIST):
  with its distance governor gone, the knight filled too much of the frame.

## Kit wishes

- `dungeon.props`: Ghosthunt's parts set with octahedra, dodecahedra,
  discs and five-sided spikes added, and two-sided looks: `kit.parts`'s set.
- `dungeon.figures`: many figures of one description drawn through shared
  instanced solids with limbs that turn by state and a tint each: a
  `kit.parts` "crowd" for any horde game.
- `dungeon.view`: a 3/4 follow camera with a screen-space box solver:
  `kit.rig`.
- `dungeon.paint`: a Canvas with soft discs, strokes and an alpha-over, and
  a tiled stone-slab picture: `kit.paint`.
- `dungeon.fx` `Batch`: an instanced model filled afresh each frame with
  `put`, `flat`, `lane` and a draw count: a kit helper every game rewrites.
- `kit.sfx`: a way to make the mixer, add the voices, then play.
