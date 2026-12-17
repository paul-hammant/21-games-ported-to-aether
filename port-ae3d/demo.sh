#!/bin/sh
# demo.sh <game> <n> [name] [ENV=value...]: shoot a game's scripted demo n on
# both renderers as shots/<game>/<name>-vk.png and -gl.png (name: demo<n>).
# A game says what its demo wants when asked: <GAME>_DEMO=n <GAME>_NEEDS=1
# prints "<frames> ENV=value ..." and stops (see src/harvest/demos).
cd "$(dirname "$0")"
game=$1; n=$2
if [ -z "$n" ] || [ ! -x "build/$game" ]; then
  echo "demo.sh <game> <n> [name] [ENV=value...]   (build.sh <game> first)" >&2; exit 1
fi
shift 2
name=demo$n
case "$1" in *=*|"") ;; *) name=$1; shift ;; esac
GAME=$(echo "$game" | tr a-z A-Z)
set -- $(env "${GAME}_DEMO=$n" "${GAME}_NEEDS=1" "./build/$game") "$@"
frames=$1; shift
FRAMES=${FRAMES:-$frames} ./shoot.sh "$game" "$name" "${GAME}_DEMO=$n" "$@"
