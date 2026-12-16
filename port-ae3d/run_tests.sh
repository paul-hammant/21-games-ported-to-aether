#!/bin/sh
# run_tests.sh [<game>|kit]: build and run the std.spec suites in
# tests/<game>/test_*.ae (every directory under tests/ when none is named).
# Stops at the first suite that fails to build or fails a case; its exit
# status says so. Binaries and logs are under build/tests/<game>/.
cd "$(dirname "$0")"
. ./aether.sh
if [ -n "$1" ]; then dirs=tests/$1; else dirs=$(ls -d tests/*/ 2>/dev/null); fi
ran=0
for d in $dirs; do
  d=${d%/}; set_name=$(basename "$d")
  [ -d "$d" ] || { echo "no tests/$set_name"; exit 1; }
  out=build/tests/$set_name; mkdir -p "$out"
  for t in "$d"/test_*.ae; do
    [ -e "$t" ] || continue
    name=$(basename "$t" .ae)
    if ! "$AE" build "$t" --lib src -o "$out/$name" > "$out/$name.build.log" 2>&1; then
      grep -E "error|-->" "$out/$name.build.log" | head -20
      echo "$set_name/$name: did not build"
      exit 1
    fi
    AE3D_ROOT=ext/ae3d "./$out/$name" > "$out/$name.log" 2>&1
    status=$?
    # the cases that failed and the summary, or just the summary
    grep -E "FAIL|✗|passing|failing|skipped" "$out/$name.log" | sed "s|^|$set_name/$name: |"
    [ $status -eq 0 ] || { echo "$set_name/$name: FAILED (see $out/$name.log)"; exit 1; }
    ran=$((ran + 1))
  done
done
echo "all suites passed ($ran)"
