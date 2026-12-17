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

## Phases

1. Read and list: done.
2. Rules, headless: in progress. `golf.holes` (the table), `golf.sim`
   (the ball, every hazard, the cup, shards, the preview) with suites.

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

`./run_tests.sh golf`.

- `test_holes`: the table: 25 holes in order, par 103, hole 1's pieces,
  tees and cups on platforms, where the hazards come in.
- `test_sim`: a hole laid out, a still ball, a straight putt, no putt
  while rolling.
- `test_match`: 151 putts against the original's (above). Shown to fail
  on: the 0.94 tangential scrub, the pod's base coordinate, the sweeper's
  bounce.

## Kit wishes

(none yet)
