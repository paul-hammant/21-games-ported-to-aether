# Sandcastle Defense on ae3d: progress

Game: `../games/sandcastle` (6,137 lines of three.js; design target NOTES.md, rounds 0 to 27).
Program: `src/sandcastle/main.ae` -> `build/sandcastle` (about 8,600 lines of Aether in 17 modules).
Debug variables: `SANDCASTLE_*` (see `src/sandcastle/debug`); 29 demos (`SANDCASTLE_DEMO=n`, `./demo.sh sandcastle n`).

## Phases

1-7 done (read; rules headless; place; player's verbs; everything that moves; chrome and campaign; sound). 8: demos table and suites done; coverage.sh not run; frame rates not measured.

## What is in the port

- **Rules (pure: `tables`, `isle`, `fight`, `battle`)**: the 7 towers with their stats by level (damage x1.55, reload x0.87, range +10%, shade, beam, trap charges, urchin snare), costs, upgrades (85% a level) and sales (60%); the 17 foe kinds with every mechanic (gulls fly and jellies float over walls, armour and what it resists, worms tunnel and surface at 6.4 m, the king, medics heal, spitters and squids stand off and lob acid and ink at towers, broodmothers burst into four hatchlings, hoppers flood, leeches drink shells, wardens shield the pack, rippers leave slicks that slow reloads 45%, coral nests pump hatchlings, ghost crabs veil); the 21 beaches with their burrows and waves, the Endless Tide (generated tides, a king every fifth, a milestone bonus), the Storm Surge modifier; the wave plan rolled during the build so its burrows glow; the R24 wave ramp; calling a wave early for 4 shells a second; the 3-card draft of 12 gifts after each wave (or 60 shells); the Tidal Wave and Sand Mend; the streak multiplier; the five bonus goals ticked live; score, stars, pearls; two rings of build pads with snapping.
- **Paths with ae3d.nav**: one flow field over the island toward the castle; every standing tower that blocks is a dear patch with a cheaper margin (`flow_cost_rect`), so ground foes walk round towers where a way exists (each foe's own `flow_path`, asked again when a tower goes up or comes down) and, walled in, walk into the cheapest wall and chew it (the original's wall-blocking rule). The worn lanes on the sand are the burrows' paths, so they bend round what is built. Worms tunnel straight; gulls and jellies fly straight over.
- **The place (`beach`, `art`, `flats`)**: one sand mesh painted per pixel with R20-R27's colours, the engine's detail and glitter on it; the engine's water with shore foam and caustics, and a **tide** that comes in with each wave and goes out in the build; the castle in three tiers with crenels, trim, corner towers, gate and a waving flag (it shakes when hit); seven palms; burrows with warning rings that glow by how many the next wave sends and go red in the last 4 s; pads; shells and starfish; sky by the hour (kit.look).
- **Everything that moves (`figures`)**: 17 foe and 7 tower figures through shared instanced solids, with limbs (claws, legs, wings, bells, turrets, the mortar's ball, the trap's jaw, the urchin, the parasol), status tints, level pips, the sun ray's beam, shots with landing marks, shadows, threat rings, shield bubbles, slicks, the build ghost and range rings.
- **Effects and sound (`effects`, `sound`)**: kit.sparks for every burst, rings and damp decals, kit.chrome numbers, banners and toasts; ae3d.synth voices for every event, the surf, a pentatonic tune that quickens under pressure. Silent on hidden runs.
- **Chrome and campaign (`panels`, `keep`)**: the HUD (plate, wave chip, shells, castle bar, streak, goal chips, gifts, build bar with keys/costs/locks, powers, countdown with the early-call bonus, INCOMING threat and five-notch meter, king bar, hit-point bars, picked tower's card, critical vignette); title, beach board (stars, bests, tags, Endless Tide, Storm Surge switch), pearl shop, draft, pause, end card. Saves: kit.campaign (`sandcastle.save`) plus `sandcastle.pearls`; scripted runs write none.
- **Controls (`view`)**: 1-7, a mouse ray to the sand with pad snapping, arrows round the pads and Enter, click a tower to pick it, U, X, Space, Q, E, F (2x), Z/C and the wheel, P/Esc, R/B, M; clickable cards, powers, draft and board.
- **Pilot and demos**: `pilot` wins 20 of the 21 beaches headless under seed 3 (it loses Reef Medic); 29 demos, one a mechanic, and every screen.

## Tests (tests/sandcastle: tables 23, battle 29, pilot 4, show 12 = 68 cases)

Pure rules (tables, battle, the pilot playing whole beaches) and a headless engine (island built, cast drawn, every burst and sound a played beach asks for known, keep, demo table, click places). Mutations seen killed: tower damage per level, armour resistance, early-call bonus, tidal stun, brood hatch count, the keep's price check, an unknown burst kind, the pilot's first buy, the foe draw, the field's prices (DEAR with MARGIN; DEAR alone survives, the margin alone sends foes round a lone wall).

## Deviations (on purpose)

- Paths: foes walk round towers where they can and chew only when walled in; the original walked them straight at the castle and stopped them at whatever stood in the way. Walls funnel rather than hold; towers are bitten less than in the original.

## Not done / not verified

- Not played by a person, not listened to. Frame rates not measured; coverage.sh not run.
- The castle's damage state (cracks) is not drawn (it shakes); palm fronds are planks (the frond picture is painted but unused); burrows read a little like pale eggs.
- Shots looked at: place, cast, title, board, draft, win, lose and demos 1, 6, 12, 15, 19 (both renderers matched where both were opened). Not every demo opened on both renderers.
- One mistake: a shell line ran `build/sandcastle` once without AE3D_HIDDEN, opening the game's window briefly; it was killed at once.

## Kit wishes

- `sandcastle.figures`: figures of shared instanced solids with limbs and tints (like `dungeon.figures`): a `kit.figures`.
- `sandcastle.flats`: one instanced ground quad a kind (shadows, rings, decals, pads), alpha or added, filled each frame: a `kit.flats` (Lakefish wished for the same).
- An ae3d.nav pattern for lanes: dear patches with margins (margins first, since `flow_cost_rect` sets rather than adds), a path per walker asked again on a field version.
