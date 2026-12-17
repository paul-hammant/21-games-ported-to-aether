# Lakefish on ae3d: progress

Game: `../games/lakefish` (4,741 lines of three.js; design target NOTES.md).
Program: `src/lakefish/main.ae` -> `build/lakefish`. Debug variables: `LAKEFISH_*` (see `lakefish.debug`); 28 demos (`LAKEFISH_DEMO=n`, `lakefish.demos`).

## What is in

All 25 trips, 18 species, 5 lures; cast (charge, aim, arc), wait (tell ring, shadow meter, twitch, spook, steering A/D, rises, chum, frenzy, driftwood snag, Mud Lurker), strike and graded hookset, the tension duel (surge, perfect ease, run, weed, dive, anchor), landing in the net, weigh-in card, combo, bonus objective, lines, stars, records, trophy shelf; hazards: heron, motorboat, lightning, bait thief; endless session; five lights (day, night, storm with engine weather, dawn, fog); the per-state camera cuts; title, trip select with tackle box and shelf, result card, pause; sounds (ae3d.synth); saves (campaign + shelf).

## Suites (tests/lakefish): rules 18, flow 31, rig 8, demos 21, show 11 = 89 cases

Mutated and seen to fail: hook grade, weed drag, lurker spook, rig charge lens, shelf read.

## Deviations from the original (on purpose)

- A weed snag and a driftwood snag can be shaken free: the original decayed the taps before checking them, so neither gauge could reach 1.
- Holding a diving or anchored fish shreds the line (NOTES): the original's 16/s mending cancelled it. The original also referenced `diving` before its `const` for anchor fish (a ReferenceError on hooking a Bullhead).
- A click on a snag wrenches it even while a fish nibbles (the original spooked the fish).
- Weigh-in words sit over the net, not in a left lane of the screen; big announcements are banners.

## Not done / not verified

Fireflies at night, low mist banks, reeds, sun glare grade, strike red-edge pulse, per-lure bobber colour, painted fish skins (parts approximate them), fish squash on the net. No person has played or listened. Frame rates not measured. coverage.sh not run. Not every demo shot looked at on both renderers (looked at: place, duel, landing, weigh-in, heron, boat, thief, night, storm, title/select/result). GL and Vulkan differ slightly in darkness of alpha-blended shadows (worked around with one model per strength). Hidden-run text under 13 pt loses thin glyph stems.

## Kit wishes

- A `kit.pool` of flat alpha/additive pools with the strength buckets (`lakefish.fx`).
- A `kit.rod`-like two-section pose helper (`lakefish.cast.pose`).
