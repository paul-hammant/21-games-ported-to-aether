# Bumper Brawl on ae3d: progress

The port of `../games/bumper` (7,146 lines of three.js) to ae3d in Aether.
Design target: the game's `NOTES.md` and how it plays; the JavaScript is
reference for numbers only.

    ./build.sh bumper
    ./shoot.sh bumper <name> [BUMPER_...=...]
    ./run_tests.sh bumper

## What the game is (from NOTES.md and the tables)

Toy-plastic sumo with bumper cars on a round island over the sea. Shove the
other toys off the lip; last car rolling wins the round; first to three
round wins takes the cup (five rounds, then SUDDEN DEATH at 2-2). Going over
the lip is not instant: the car TEETERS for 1.95 s and climbs back if you
hold a drive key; a boost while falling is one CLUTCH SAVE. The floor
shrinks round by round and sinks during a round after the cup's time; when
it is as small as it gets, the toy nearest the middle after six seconds
takes the round.

Eight cups (PLAYSET to SEAGULL SHORE), each round's floor a hazard tier:
bumper posts, the spinning bar, the oil slick, launch pads and the beach
ball, gust fans, weak planks, the seagull, PINCH the crab. Seven crates
(BIG, MAGNET, SPRINGS, SHIELD, NITRO, SLAM, GOO). The HOT POTATO bomb, the
SURF, the bounty crown, HEAT and OVERDRIVE (E), the crowd surge when you
are out. Score, combos, KO bonuses (boost KO, revenge), round receipts,
par and an S-D grade per cup, stars (3 for a sweep), five paints unlocked
by stars, three difficulties. Modes: BRAWL (the cup), SCORE ATTACK (60 s,
three lives), HOT SEAT (hold the hopping cushion 10 s). Four AI toys with
roles (BRUISER hunts, WOBBLES hides, ZIGGY is wild, MOJO herds you into
hazards; MOJO only on the five-toy cups).

## Phases

1. Read and list: done.
2. Rules, headless: done. `bumper.cups` (the tables as a builder),
   `bumper.sim` (the cars' motion, collisions, every hazard, crates, bomb,
   surf, seat, crown, heat, crowd, rounds, the cup, sudden death, score
   attack), `bumper.brain` (the toys' driving), `bumper.bout` (the frame).
3. The place: next.
4. The player:
5. Everything that moves:
6. Chrome and campaign:
7. Sound:
8. Demos, coverage, polish:

## How the shove is held to the original

The original's own `stepCar`, `tryBoost`, `clutchSave`, `collideCars`,
`collidePosts`, `magnetForces`, `updateBall` and `updatePads` were run in
node (taken verbatim from `index.html` by name, the picture and the sound
stubbed, `Math.random` a fixed 0.5) at 60 Hz in the original frame's order,
over fifteen scripted scenes: head-on rams, a boost ram, a glancing blow,
off the lip and into the sea, scrambling back with a key held, a toy
fighting at the lip, a post, the bar, an oil drift, BIG and MAGNET, a
launch pad and the beach ball, a four-car melee, a shield, springs + goo +
nitro, a clutch save. Every car's x, z, heading and height every half
second, and whether it is on the floor, falling or in the sea, are the
goldens in `tests/bumper/test_match.ae`; the port plays the same scenes
(`sim.fixed` makes every draw 0.5) and must match to 1e-6. It does: worst
9.1e-13. The node script is not part of the port (Aether only) and is not
committed; it lived in `build/bumper.tmp/oracle/`.

## Departures from the original (each a bug there)

- **The hot seat could never be won by holding it.** The seat hops every
  6.5 s and the hop zeroed the hold, so the 10 s that NOTES.md says takes
  the round was out of reach. The port keeps the hold through a hop; the
  holder has to chase the seat, and the hold drains while they are off it
  (the original's own 2.6 s grace).
- **A toy near an aiming gull** threw a JavaScript error (a `let` read
  before its declaration), which skipped the rest of that frame. The port
  caps that toy's throttle at 0.5, as was meant.
- Kept because it is how it plays: PINCH the crab wanders within two units
  of the middle (the original multiplied an array by a number, so its
  search for a wander point always failed over to the middle); the sinking
  floor's floor is always 5.25 (the original counts all five toys, active
  or not).

## Tests

`./run_tests.sh bumper`: 4 suites, 41 cases, all passing.

- `test_cups` (13): the tables, par and grades, stars, the sink's floor.
- `test_match` (1 case, 15 scenes): the motion against the original's.
- `test_round` (12): the countdown and the charge, a round won with combo
  KOs and the receipt's numbers, being out, the next round, the sinking
  floor and the centre rule, a cup swept, sudden death, the pilot playing a
  whole cup, score attack's lives and clock, the hot seat.
- `test_floor` (15): the bomb (when it lands, passing it, the blast), the
  surf, a fan, a plank, the gull, the crab, crates, SLAM, the shield, the
  bounty, overdrive, the cooling gauge, the crowd surge.

Shown to fail by breaking the code (mutate.sh): the restitution, the teeter
time, the posts' bounce, the aggressor's kick, the bar's push, the oil's
grip, the bomb's fresh fuse, a plank's heat rate, the clean-round bonus,
the bounty times the combo, the seat's goal, the lives, the gull's tier.

## Kit wishes

(none yet)
