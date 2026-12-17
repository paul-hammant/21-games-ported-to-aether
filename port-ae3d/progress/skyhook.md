# Skyhook on ae3d

Port of `games/skyhook` (grapple-swing between floating isles). Design target: NOTES.md; the JS only for numbers.

## Phases
1. Read and list: done.
2. Rules, headless: done. `skyhook.course` (18 skies generated as the original's genCourse; isle/ring/orb/trap counts, clock, par and target match the JS exactly; plus the seeded endless Sky Run course), `skyhook.play` (courier, hook, rope, isles, pads, updrafts, wind, wisps, mines, wells, lances, shards, gates, chain, flow, clock, rank, stars, Sky Run rules; events out).
3. The place: done. Parts-built isles (turf, strata keel, four tree species, boulders), beacon shrine, cloud floor, per-sky palette (SKYPAL) via skypalette; dark skies lit later.
4. The player: done. Courier model, rope, camera rig (chase, framing lock, opening shot), aim, landing prediction, controls.
5. Everything that moves: done (all traps above as parts).
6. Chrome and campaign: done. HUD (hudvg), title, sky select (stars/ranks/locks), pause+settings, win and lose panels, record file, suit unlocks (names/needs only).
7. Sound: done (synth voices per event, wind bed, well drone, tempo-following music). Never played aloud in my runs.
8. Demos/coverage: 17 demos (`SKYHOOK_DEMO=n`). coverage.sh not run.

## Debug
SKYHOOK_LEVEL (1-18), _ALL, _DEMO, _ISLE, _TIME, _HOUR, _EXPOSURE, _SAVE.

## Tests (tests/skyhook, 12 suites)
course, play, traps, flights (autopilot wins all 18 skies), look, parts, sound, save, rig/predict, world, juice/hud, screens/controls/demos. Mutation checks done on about 25 breakages; all caught.

## Not done / not verified
- Suits only unlock and are named; the courier is not recoloured.
- No predict arc dots/landing ring drawn, no route line (sky line), no gate off-screen arrow, no far-isle scenery layers, no ice/lance/mine specific shaders (additive parts stand in for the shaders).
- Ring portal shader replaced by additive hoops.
- Touch not ported. Frame rate not measured. Not played by a person, not listened to.
- Menu labels are left-aligned (engine default).
- Original bug: gate passes never fired (tested a zero-length segment); the port tests the frame's real segment.

## Kit wishes
- parts builder (kit.parts): `skyhook.parts` (box/drum/ball/cone/gem/disc/hoop, keep+place, glow, additive).
- A model count on the engine that includes pending models.
