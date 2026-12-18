# Oracles: the originals' own code run under node

Test tooling, not part of any port. Each script runs parts of an original
game's JavaScript under node and writes the numbers a port's suite holds it
to. The games themselves stay Aether only; these are kept here for the
record and removed in the next commit (they are in git history from here).

| Folder | What it ran | What it fed |
|---|---|---|
| golf | `collideBox`, `collideSphere`, `stepBall` and `HOLES` from games/golf/index.html: 151 putts, 6 a hole | `tests/golf/test_match.ae` (matched to 7.5e-6 m) |
| bumper | the car motion and collision functions from games/bumper/index.html over 15 scenes (`Math.random` fixed at 0.5) | `tests/bumper/test_match.ae` (matched to 9.1e-13) |
| kaiju | the original's city layout generator for cities 1, 9 and 22 | the kaiju city-layout cases |
| skyhook | the original's 18 sky generators (isle, ring, orb, trap counts, clock, par, target) | `tests/skyhook` course cases |

They were written and run from `build/<game>.tmp/oracle/` (golf, bumper),
`build/kaiju.tmp/` and `build/skyhook.work/`; the relative paths inside them
(to `games/` and `vendor/`) assume those places. The `.py` files turn a
script's JSON output into the Aether builder lines pasted into the suites.
