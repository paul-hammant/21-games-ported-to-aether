#!/bin/sh
# mutate.sh <tests dir> <file under src> <sed expression> [suite]
# Shows that a suite can fail: breaks one line of the code it covers and
# runs tests/<tests dir>'s suites (or the one named) against the broken
# copy. Prints "killed" (a case failed: good) or "SURVIVED" (nothing
# noticed: the suite does not cover that line).
#
#     ./mutate.sh kit kit/shapes/module.ae 's/if dir > 0.0 {/if dir < 0.0 {/'
#     ./mutate.sh harvest harvest/rules/module.ae 's/combo \/ 90/combo \/ 80/' test_rules
#
# The break is made in a copy of src under build/mut, never in src itself:
# other agents are building from src at the same time.
cd "$(dirname "$0")"
. ./aether.sh
set_name=$1; file=$2; expr=$3; only=$4
if [ -z "$expr" ] || [ ! -e "src/$file" ]; then
  echo "mutate.sh <tests dir> <file under src> <sed expression> [suite]" >&2; exit 2
fi
work=build/mut/$$
rm -rf "$work"; mkdir -p "$work"
rsync -a src/ "$work/src/"
sed -i '' "$expr" "$work/src/$file" 2>/dev/null || sed -i "$expr" "$work/src/$file"
if cmp -s "src/$file" "$work/src/$file"; then
  echo "NOT APPLIED: $expr (no line of src/$file matches)"; rm -rf "$work"; exit 2
fi
failed=0; ran=0
for t in tests/$set_name/${only:-test_*}.ae; do
  [ -e "$t" ] || continue
  name=$(basename "$t" .ae)
  ran=$((ran + 1))
  if ! "$AE" build "$t" --lib "$work/src" -o "$work/$name" > "$work/$name.build.log" 2>&1; then
    failed=$((failed + 1)); what="$what $name(did not build)"; continue
  fi
  if ! AE3D_ROOT=ext/ae3d "./$work/$name" > "$work/$name.log" 2>&1; then
    n=$(grep -c '✗' "$work/$name.log")
    failed=$((failed + 1)); what="$what $name($n)"
  fi
done
if [ $failed -gt 0 ]; then echo "killed: $expr  by$what"; status=0
else echo "SURVIVED: $expr  ($ran suites ran)"; status=1; fi
rm -rf "$work"
exit $status
