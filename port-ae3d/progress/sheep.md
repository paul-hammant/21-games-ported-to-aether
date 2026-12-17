# Sheepdog Round-Up on ae3d: progress

Game: `../games/sheep` (7,619 lines of three.js; design target NOTES.md, rounds 1 to 29).
Program: `src/sheep/main.ae` -> `build/sheep`. Debug variables: `SHEEP_*` (see `src/sheep/debug`).

## What is in the port

All 26 rounds (`sheep.levels`, a builder table with the original's R20 clock tuning), the dog (run, sprint and stamina, mud, wading, stun, bark with cooldown and coats), the flock (flocking, leash, flight from the dog, gate funnel, rally and the CALL of the last three, bolting, lambs that follow, prize ewes), and every beast and feature: rams, crows, wolves, bulls, magpies (steal), foxes and den, guard donkeys, scarecrows, golden fleeces, bales and trough, creek and fords, mud, the gale, race walls. Scoring: chain, milestones, time bonus, stars by par, three bonus goals a round (+400 each), saved record (kit.campaign) and four coats bought with stars. Look: engine sky by hour for the five skies, ae3d.grass sward, painted ground from the original's colour rules, fences, pen with gate/bunting/beacon, trees, hills, barn and mill, creek ribbon, engine weather storm, rings and particle bursts, dog lantern at dusk/night. HUD (hudvg): round card with pips, clock with par tick and HURRY, chain, goals, stamina/bark, minimap; kit.chrome banners, toasts and floating scores. Menus: title, how to play, round select (cards with stars/best/hazards/locks), brief, pause, settings, win card (NEW BEST ribbon, goals, new coat), fail card. Sound: ae3d.synth voices for every event, wind bed, birds, baas, tick, pentatonic music that tenses under 30 s.

## Phases

1-2 done (rules headless). 3 place, 4 player, 5 beasts (drawn), 6 chrome and campaign, 7 sound: done. 8: demos table (`SHEEP_DEMO`, `demo.sh sheep n`), no coverage run.

## Tests (tests/sheep: levels 13, field 18, round 34 = 65 cases)

Levels table, geometry/creek/mud/ground, the rules of a round (dog, bark, call, pens and chains, stars, every beast and its bark answer, goals) and the autopilot winning rounds 1, 2, 3, 6, 7 (to the bit under one seed). Mutation checks (broken, seen killed, restored): cohesion, donkey count, stars, collision radius, clock tuning, magpie reach, stun, chain pay, call.

## Not done / not verified

- Not played by a person, not listened to; frame rate not measured on either renderer (hidden runs are fixed-step).
- The autopilot does not win rounds 4, 5, 8 and later with ram/lambs/bull trouble; those rounds are only shot, not played to a win.
- Menu labels are left-aligned (engine default); win-card layout is plain.
- Missing against the original: camera canopy occlusion fade, the sprint streak wash, the donkey's dashed ground ring and calm motes, the scarecrow's ground patch, "PEN" signboard text, ground arrows to the gate, off-screen markers, the flock-wake gold ribbons, the sheep squash/stretch (only scale), per-sheep wool emissive at night, the dog's squash on every bark beyond scale, rain is the engine's own (its lightning is not tied to the rules' thunder), a locked card's padlock.
- Models are simplified boxes and cones (ram horns, wolf, fox, bull, donkey have not been looked at closely on screen).
- Rounds 11-26 and the beast close-ups have only been run, not inspected in shots beyond rounds 5/10/17.
- The flock is the game's own dynamics, not `ae3d.creatures` (its steering cannot express the rally, leash and call); kit.parts models animate instead.

## Kit wishes

- A `taper` (frustum) part in kit.parts (the header mentions it; not exported).
- kit.parts model release (`parts.release(m, e)`): sheep.cast and sheep.land each remove a model's meshes by hand.
- A ring/disc additive pool (sheep.sparks makes its own).
