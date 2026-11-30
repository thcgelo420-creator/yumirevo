#!/bin/bash
# V11 camera test: the V10 scene as it stands, ONE small picture per camera (all layers together, no page, no koi):
#   ./camtest.sh name "x,y,z,pitch,yaw,lens" [res=960x540] [spp=24]   ->  out/cam_<name>.png + .jpg, log camtest_<name>.log
#   X="v11=1 d11lamp=60" ./camtest.sh ...   extra build arguments (v11=1 = the V11 density: dense11.py)
#   pitch = degrees above level (V10: 33), yaw = degrees, negative turns right (V10: -3), lens in mm (V10: 18). V10's camera: "0,0,2.2,33,-3,18"
cd "$(dirname "$0")"; BL=${BLENDER:-blender}; export V10=1
"$BL" -b --python build.py -- res=${3:-960x540} spp=${4:-24} exp=1.3 comp=0 fog=.004 beams=0 v6=1 dev=gpu cam=$2 ${X:-} out="$(pwd)/out/cam_$1.png" > camtest_$1.log 2>&1
grep -a "Traceback" -A8 camtest_$1.log | head -12; grep -a "RENDER_SECONDS" camtest_$1.log | tail -1
[ -f out/cam_$1.png ] && sips -s format jpeg -s formatOptions 90 out/cam_$1.png --out out/cam_$1.jpg > /dev/null && ls -la out/cam_$1.jpg | awk '{print $5, $9}'
