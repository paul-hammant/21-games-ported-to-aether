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
