#!/bin/bash
# Quick page preview of one V5 side sketch (a = siblings, b = terraces, c = lily pads), each kept apart from the others:
#   ./t5.sh a [t] [extra build args]   ->  out/v5_a.png + .jpg, page assets in web/assets_s5a
#   live: http://localhost:8941/index.html?assets=assets_s5a
# Same needs as t4.sh (Blender 4.2 via BLENDER=, python3 with numpy+scipy+pillow, node, page server on 8941). Add dev=gpu to render on a graphics card.
cd "$(dirname "$0")"; R=$(pwd); BL=${BLENDER:-blender}; K=$1; T=${2:-33}; shift; shift; L="$R/layers_s5$K"; A="$R/web/assets_s5$K"
mkdir -p "$A" && cp web/assets_t4/far* "$A/"
"$BL" -b --python build.py -- res=1152x648 spp=48 exp=1.3 comp=0 fog=.004 beams=0 layers=mid,near,fg outdir="$L" sk=$K "$@" > t5$K.log 2>&1
"$BL" -b --python build.py -- res=1152x648 spp=1 exp=1.3 comp=0 fog=.004 beams=0 dataonly=1 layers=mid,near,fg outdir="${L}d" sk=$K "$@" > t5${K}d.log 2>&1
grep -a "Traceback" -A8 t5$K.log | head -12
cp "${L}d"/*.npy "$L/" && python3 pack.py "$L" "$A" > /dev/null 2>&1 && cp web/assets/koi.webp "$A/koi.webp"
cd web && node shot.mjs "assets=assets_s5$K&t=$T" ../out/v5_$K.png 2>&1 | grep -iv "gpu stall\|swiftshader\|^ok$\|^$" | head -3
python3 -c "
from PIL import Image
Image.open('../out/v5_$K.png').convert('RGB').save('../out/v5_$K.jpg',quality=90)"
