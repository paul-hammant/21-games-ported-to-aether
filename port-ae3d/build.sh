#!/bin/sh
# build.sh <game>: src/<game>/main.ae to build/<game>. Modules are found
# under src (kit.shapes is src/kit/shapes/module.ae, harvest.rules is
# src/harvest/rules/module.ae). Stops on a compile error; the whole log is
# build/<game>.build.log.
cd "$(dirname "$0")"
game=$1
if [ -z "$game" ] || [ ! -e "src/$game/main.ae" ]; then
  echo "build.sh <game>: one of" $(ls src | grep -v '^kit$') >&2
  exit 1
fi
. ./aether.sh
mkdir -p build
log=build/$game.build.log
"$AE" build "src/$game/main.ae" --lib src -o "build/$game" 2>&1 | grep -v '^Overriding' > "$log"
if grep -q "Compilation failed\|error\[" "$log"; then cat "$log"; exit 1; fi
tail -1 "$log"
