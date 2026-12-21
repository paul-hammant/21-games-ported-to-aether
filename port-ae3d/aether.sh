# aether.sh: sourced by build.sh, run_tests.sh and coverage.sh. The Aether
# this port builds with is the release on the PATH (v0.989.0 or later; last
# verified on Aether 0.1010.0, ae3d 940dca81).
# AE=... overrides it.
AE=${AE:-ae}
if ! command -v "$AE" >/dev/null 2>&1; then
  echo "No Aether at $AE (install a release, or set AE)" >&2
  exit 1
fi
if [ ! -e ext/ae3d/deps/aephysics/aephysics/articulation/module.ae ]; then
  echo "ext/ae3d is not there: git submodule update --init --recursive" >&2
  exit 1
fi

# aephysics, as the ae3d pin has it, with one fix: articulation/module.ae
# defines articulation_dof_count twice, which Aether v0.989 refuses. The copy
# under build/deps drops the second definition, and aether.toml's [patch]
# points aephysics at it. The pin itself is not touched. ENGINE_GAPS.md #7.
#
# Several agents build in this tree at once, so the copy is made once (into a
# directory of its own, then renamed into place) and left alone after that.
# Remove build/deps to have it made again.
PHYS_SRC=ext/ae3d/deps/aephysics
PHYS=build/deps/aephysics
if [ ! -e "$PHYS/.patched" ]; then
  mkdir -p build/deps
  tmp=build/deps/aephysics.$$
  rm -rf "$tmp"; mkdir -p "$tmp"
  rsync -a --exclude bench --exclude docs --exclude examples \
    --exclude tests --exclude tools --exclude .git "$PHYS_SRC/" "$tmp/"
  awk '
    /^articulation_dof_count\(a: \*Articulation\) -> int \{/ { seen++; if (seen == 2) { skip = 1; next } }
    skip { if ($0 ~ /^\}/) skip = 0; next }
    { print }
  ' "$PHYS_SRC/aephysics/articulation/module.ae" > "$tmp/aephysics/articulation/module.ae"
  touch "$tmp/.patched"
  if ! mv "$tmp" "$PHYS" 2>/dev/null; then rm -rf "$tmp"; fi   # another build got there first
fi
