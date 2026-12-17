#!/bin/zsh
# coverage.sh <game> [suites|game|report|all]: line coverage of a game's code
# (src/<game>) and the kit (src/kit) by the game's suites and the kit's, and
# by the game played through its demos.
#
#   suites   tests/kit and tests/<game>, each built with --coverage and run
#   game     the game built with --coverage and run through every demo it
#            lists (<GAME>_DEMO=1.., each given what <GAME>_NEEDS=1 says it
#            wants), hidden and silent
#   report   per module: its lines, and the share the suites run, the demos
#            run, and either; then the functions with the most lines neither runs
#   all      the three (the default)
#
# The denominator is every line either build compiles: Aether leaves out
# what a program never calls. A demo run counts as run, not as checked.
# Reports go to build/cov/<game>/.

cd "$(dirname "$0")"
. ./aether.sh
game=$1
what=${2:-all}
if [ -z "$game" ] || [ ! -e "src/$game/main.ae" ]; then echo "coverage.sh <game> [suites|game|report|all]"; exit 1; fi
OUT=build/cov/$game
GAME=$(echo $game | tr a-z A-Z)
setopt null_glob

gcov_into() {
  local d=$1
  rm -f $d/*.gcov
  for g in $d/*.gcda; do gcov -p -o $d $g > /dev/null 2>&1; done
  for f in ./*.gcov; do mv $f $d/; done
}

suites() {
  rm -rf $OUT/suites; mkdir -p $OUT/suites
  for t in tests/kit/test_*.ae tests/$game/test_*.ae; do
    n=$(basename $(dirname $t))_$(basename $t .ae); d=$OUT/suites/$n; mkdir -p $d
    if ! "$AE" build $t --lib src --coverage -o $d/$n > $d/build.log 2>&1; then echo "$n: did not build"; continue; fi
    AE3D_ROOT=ext/ae3d ./$d/$n > $d/run.log 2>&1 || echo "$n: failed (see $d/run.log)"
    gcov_into $d
  done
}

game() {
  rm -rf $OUT/game; mkdir -p $OUT/game
  B=$OUT/game/$game
  "$AE" build src/$game/main.ae --lib src --coverage -o $B > $OUT/game/build.log 2>&1 || { echo "the game did not build"; return 1; }
  play() { env AE3D_AUDIO=headless "$@" AE3D_API=vulkan AE3D_ROOT=ext/ae3d AE3D_HIDDEN=1 AE3D_TICK=60 AE3D_WIDTH=320 AE3D_HEIGHT=180 ./$B > /dev/null 2>&1; }
  n=1
  while :; do
    needs=$(env ${GAME}_DEMO=$n ${GAME}_NEEDS=1 ./$B 2>/dev/null)
    frames=${needs%% *}; rest=${needs#* }
    [[ "$rest" == *=* ]] || break
    play AE3D_FRAMES=$frames ${GAME}_DEMO=$n ${=rest}
    n=$((n + 1))
    [ $n -gt 60 ] && break
  done
  play AE3D_FRAMES=120          # the menu
  gcov_into $OUT/game
}

report() {
  for f in $OUT/suites/*/*.gcov(N) $OUT/game/*.gcov(N); do
    set=g; [[ $f == */suites/* ]] && set=s
    awk -v set=$set -v game=$game -F: '
      NR == 1 { src = $4; gsub(/^ +/, "", src) }
      src !~ ("^src/(" game "|kit)/") { exit }
      $2 + 0 > 0 && $1 !~ /^ *-$/ {
        c = $1; gsub(/ /, "", c); gsub(/\*/, "", c)
        print set, src, $2 + 0, (c == "#####" || c == "=====" || c == "0") ? 0 : 1
      }' $f
  done > $OUT/lines.txt
  awk '
    { k = $2 ":" $3; seen[k] = $2; if ($4) { if ($1 == "s") s[k] = 1; else g[k] = 1 } }
    END {
      for (k in seen) {
        m = seen[k]; n[m]++; N++
        if (k in s) { ns[m]++; NS++ }
        if (k in g) { ng[m]++; NG++ }
        if ((k in s) || (k in g)) { ne[m]++; NE++ }
      }
      for (m in n) {
        name = m; sub(/^src\//, "", name); sub(/\/module\.ae$/, "", name)
        printf "%-18s %6d  %6.1f%%  %6.1f%%  %6.1f%%\n", name, n[m], 100*ns[m]/n[m], 100*ng[m]/n[m], 100*ne[m]/n[m]
      }
      printf "~ALL               %6d  %6.1f%%  %6.1f%%  %6.1f%%\n", N, 100*NS/N, 100*NG/N, 100*NE/N
    }' $OUT/lines.txt > $OUT/table.txt
  printf "%-18s %6s  %7s  %7s  %7s\n" module lines suites demos either
  sort $OUT/table.txt | grep -v '^~ALL'; grep '^~ALL' $OUT/table.txt | sed 's/^~ALL/ALL /'
  echo
  echo "the functions with the most lines neither runs:"
  awk '
    { k = $2 ":" $3; seen[k] = 1; if ($4) run[k] = 1 }
    END { for (k in seen) if (!(k in run)) print k }' $OUT/lines.txt | sort -t: -k1,1 -k2n > $OUT/unrun.txt
  awk -F: '
    FNR == NR { want[$1 ":" $2] = 1; files[$1] = 1; next }
    END {
      for (f in files) {
        fn = ""; ln = 0
        while ((getline line < f) > 0) {
          ln++
          if (match(line, /^(builder )?[a-z_][a-z0-9_]*\(/)) { fn = substr(line, 1, RLENGTH - 1); sub(/^builder /, "", fn) }
          if ((f ":" ln) in want) miss[f " " fn]++
        }
        close(f)
      }
      for (k in miss) { split(k, p, " "); name = p[1]; sub(/^src\//, "", name); sub(/\/module\.ae$/, "", name); printf "%5d  %s.%s\n", miss[k], name, p[2] }
    }' $OUT/unrun.txt /dev/null | sort -rn | head -15
}

case $what in
  suites) suites ;;
  game) game ;;
  report) report ;;
  all) suites; game; report ;;
  *) echo "coverage.sh <game> [suites|game|report|all]"; exit 1 ;;
esac
