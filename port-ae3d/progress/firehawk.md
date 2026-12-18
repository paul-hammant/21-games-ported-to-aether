# Firehawk on ae3d: progress

Game: `../games/firehawk` (5,787 lines of three.js, 19 shader materials;
design target NOTES.md, round 25). Program: `src/firehawk/main.ae` ->
`build/firehawk`. Debug variables: `FIREHAWK_*` (see `src/firehawk/debug`).

A rescue helicopter over a burning city at dusk. Fly to each blaze, hover
over it and hold F: the water soaks it out before the tower burns down.
Three towers lost and the mission fails; the clock running out fails it too.
Twenty-two missions and an endless night siege, three stars each.

## The feature list (from NOTES.md and the tables)

- Flight: W/S thrust along the nose (40 m/s², drag 3.0 pushing, 4.4 hands
  off), A/D yaw (2.45 rad/s, eased), Space/Shift climb and sink (9.5 m/s),
  17 m/s top speed, a ceiling at 52 m, never below a roof + 2 m, never
  through a wall (fly over a roof, bounce off a wall), a soft wind wall
  26 m past the city with a warning, crosswind from mission 4 that drifts
  the craft and the smoke. Pitch and bank from the motion, a hover bob.
- Water: hold F (or J): 8 %/s from the tank, refilling at 6.2 x regen %/s
  when not spraying; a blaze within 5.6 m below (8.6 in overdrive) soaks
  (prog) and cools; 1.0 prog puts it out. Rain halves the refill (regen).
  The WATER TENDER parked on the street furthest from the fires refills
  34 %/s when you hover low over it, and reloads the bucket.
- Bucket drop (G): a charge and 35 % of the tank dumps on everything within
  20 m: +0.8 soak, a CLEAN SWEEP bonus for 3 blazes at once, buys chem
  plants 14 s, smothers drones.
- Overdrive (Q): a meter fed by every success (18 a fire, 34 a rescue, 30 a
  chem plant, 12 a drone, 42 an airship); full, 8 s of free water, double
  soak rate, a wider kill box, a full tank.
- Fires: heat grows by the mission's rate (x GROW 0.42, accelerating), a
  blaze at heat 1 burns its tower down: it collapses into rubble, a
  building lost, and (from mission 3) the fire spreads to the nearest
  tower. Critical at 0.72 (alarm, warning). Soak decays slowly when the
  water stops. Fire surges at 60 % and 28 % of the clock (mission 3+);
  ember storms (three spot fires) at 72 % and 40 % on storm missions.
- Burning cars in the street (mission 9+): smaller, a fuel burst when they
  cook through (hull damage nearby), ALL CARS OUT bonus.
- Civilians on roofs (mission 10+): hover slow (under 7.5 m/s, 2.5 to 16 m
  above, within 6 m) for 2.4 s to winch them out: +300, combo.
- Gas cylinders on burning roofs (mission 11+): cook while the blaze rages,
  explode (hull damage, the tower lost, spread).
- Smoke banks (mission 6, 9, 14...): drifting with the wind, blind you
  inside (the fog closes in, the markers fade): fly the tac map.
- Hazmat plants (mission 16+): a green countdown (58 + 6n s) that stops
  only when the blaze is out; at 0 a chemical explosion (two spreads).
- Igniter drones (mission 17+): launch ahead of the nose, hold off 28 m for
  6 s, then dive; the water mist under you shreds them; contact costs a hull
  point and lights a car fire.
- The burning airship (missions 21, 22, endless wave 6+): drifts over the
  roofline, bombs the blocks under it every 5.5 to 9 s, sinks as its clock
  runs; hover above it and hold F to soak it; saved +900, crashed: three
  blazes and two hull points.
- Hull: three points; at zero FIREFIGHTER DOWN.
- Score: 120 a blaze (+80 a car), x(1 + combo/4) up to x2, combo window
  18 s, time bonus 10/s, 250 a building and 200 a hull point left, bonus
  objectives (NO LOSSES 900, x3 COMBO 600, EARLY FINISH 700, RESCUE ALL 800,
  AIRSHIP SAVED 1100, CLEAN SWEEP 700, ALL CARS OUT 700).
- Stars: 3 at 30 % of the clock left, 2 at 10 %, 1 otherwise, capped by
  buildings lost; rank S (3 stars and every bonus), A, B, C. Endless: waves
  8 / 5 for 3 / 2 stars.
- Endless (Night Siege): waves of 2 + 0.9 x wave blazes, cars from wave 3,
  rescues from 2, gas from 4, chem plants from 5, drones from 7, airships
  from 6; banner every wave.
- The city: a grid of 17 m blocks and 10 m streets (5x4 to 8x7), towers
  with facades and lit windows, setbacks, crowns, spires, rooftop clutter,
  parks, kerbs, street lamps with light pools, parked and moving traffic,
  suburbs in a ring, outskirts, a skyline ring, hills; eight palettes from
  sunset to the last stand's night; rain on five missions.
- The heli: red and cream rescue helicopter, spinning rotor and tail rotor,
  skids, nose glass, beacon, nav lights, a searchlight at night; four
  liveries bought with stars (0, 12, 27, 40).
- Camera: one chase rig (25 m back, 7 up, a side offset, leans to the
  blaze, pulls back for an airship, an occlusion march, a screen anchor),
  FOV by speed, shake.
- HUD: mission name and goal with live chips, score and combo bar, timer
  (crosswind shown), buildings saved, airframe, alert line, big hazard
  banner, flight brief, soak bar, water tank with bucket pips and the
  overdrive meter, the tac map (blocks, fires, chem arcs, drones, the
  tender, smoke banks, the heli with its view cone), markers on the
  objectives, danger warning on the last building, out-of-zone warning,
  smoke veil, rain veil, overdrive banner.
- Screens: title (TAKE OFF, WATCH AUTOPILOT), mission select (23 cards with
  mechanic chips, stars, best, lock), livery bar, pause, end (CITY SAVED
  with rank and stars, rows, bonus objectives, livery unlock; MISSION
  FAILED; FIREFIGHTER DOWN), the after-action orbit.
- Autopilot (#bot, WATCH AUTOPILOT): flies to the nearest objective, sprays,
  uses the tender, overdrive and the bucket.
- Sound: rotor, wind, spray hiss, fire crackle, tension, and ~20 blips
  (click, bump, alarm, out, burn, boom, spread, refill, low, tick, win,
  lose, winch, fuse, deny, overdrive, drone, geiger, saved).

## Phases

1. Read and list: done.
2. Rules, headless: done. `firehawk.missions` (the 23 missions and 8 palettes as builder tables), `firehawk.city` (the grid, towers, where everything starts), `firehawk.sortie` (the state; blazes lit, put out, lost; score, combo, bonus, stars, rank, the end), `firehawk.blazes`, `firehawk.flight`, `firehawk.raiders`, `firehawk.tick` (the frame), `firehawk.autopilot`. Suites `test_tables` (9), `test_rules` (55): the autopilot clears mission 1 with no tower lost.

## Kit wishes

(none yet)
