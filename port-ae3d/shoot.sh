#!/bin/sh
# shoot.sh <game> <name> [ENV=value...]: a 1280x720 frame after 240 fixed
# frames (FRAMES=n for another count), hidden, on Vulkan
# (shots/<game>/<name>-vk.png) and OpenGL (shots/<game>/<name>-gl.png).
# LOG=n shows the last n lines each run printed (3).
cd "$(dirname "$0")"
game=$1; name=$2
if [ -z "$game" ] || [ -z "$name" ] || [ ! -x "build/$game" ]; then
  echo "shoot.sh <game> <name> [ENV=value...]   (build.sh <game> first)" >&2
  exit 1
fi
shift 2
mkdir -p "shots/$game"
for api in vulkan opengl; do
  tag=vk; [ $api = opengl ] && tag=gl
  env AE3D_AUDIO=headless "$@" AE3D_API=$api AE3D_ROOT=ext/ae3d AE3D_HIDDEN=1 AE3D_FRAMES=${FRAMES:-240} AE3D_TICK=60 \
    AE3D_WIDTH=1280 AE3D_HEIGHT=720 AE3D_SNAPSHOT="shots/$game/$name-$tag.png" "./build/$game" 2>&1 | grep -iv '^$' | tail -${LOG:-3}
done
