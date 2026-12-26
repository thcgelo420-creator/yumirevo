#!/bin/bash
# Quick page preview of the V6 scene (lived-in sides + quiet shapes in fog), every layer rendered small:
#   ./t6.sh name [t] [extra build args]   ->  out/<name>.png + .jpg, page assets in web/assets_t6 (live: http://localhost:8941/index.html?assets=assets_t6&deep=1)
#   LAYERS=mid,near ./t6.sh ...           re-render only those layers (the others stay as they are in layers_t6)
#   V10=1 ./t6.sh ...                   V10 on the page (3D dancer on deep mist, koi of light, willow of points of light)
#   V9=1 ./t6.sh ...                    V9 on the page (the dancer on mist and the shoal)
#   CAMP="22,-25,40,12,2,14" ./t6.sh name 33 cam=22,-25,40,12,2,14 v11=1     V11: another camera (CAMP = the page's, cam= Blender's: the same six numbers) and the density (dense11.py)
#   TONE=1 ./t6.sh ...                    V6c sky on the page (city-glow overcast, no lightning); TONE=2: V7 sky (blue-black night, teal fog)
# Same needs as t5.sh (Blender 4.2 via BLENDER=, python with numpy+scipy+pillow via PY=, node, page server on 8941).
cd "$(dirname "$0")"; R=$(pwd); export V10; BL=${BLENDER:-blender}; PY=${PY:-python3}; NAME=$1; T=${2:-33}; shift; shift; L="$R/layers_t6"; A="$R/web/assets_t6"; LAYERS=${LAYERS:-far,mid,near,fg}; RES=${RES:-1152x648}; SPP=${SPP:-48}
mkdir -p "$A"
"$BL" -b --python build.py -- res=$RES spp=$SPP exp=1.3 comp=0 fog=.004 beams=0 layers=$LAYERS outdir="$L" v6=1 dev=gpu "$@" > t6.log 2>&1
"$BL" -b --python build.py -- res=$RES spp=1 exp=1.3 comp=0 fog=.004 beams=0 dataonly=1 layers=$LAYERS outdir="${L}d" v6=1 dev=gpu "$@" > t6d.log 2>&1
grep -a "Traceback" -A8 t6.log | head -12; grep -a "^LAYER" t6.log | tr '\n' ' '
cp "${L}d"/*.npy "$L/" && "$PY" pack.py "$L" "$A" > /dev/null 2>&1 && cp web/assets/koi.webp web/assets/moon.webp web/assets/dancer.webp "$A/"; [ -n "$V10" ] && cp web/assets/dancer_a.webp web/assets/dancer_b.webp web/assets/willow.json "$A/"
cd web && npx esbuild app.js --bundle --format=esm --minify --outfile=app.bundle.js 2>&1 | grep -i error; node shot.mjs "assets=assets_t6&deep=1${TONE:+&tone=$TONE}${V9:+&v9=1}${V10:+&v10=1}${CAMP:+&cam=$CAMP}${PAGEX:+&$PAGEX}&t=$T" ../out/$NAME.png 2>&1 | grep -iv "gpu stall\|swiftshader\|^ok$\|^$" | head -3
"$PY" -c "
from PIL import Image
Image.open('../out/$NAME.png').convert('RGB').save('../out/$NAME.jpg',quality=90)"
