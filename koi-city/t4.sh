#!/bin/bash
# Quick page preview of the current sides (about 5 min on 8 CPU cores, much less with a GPU):
#   ./t4.sh out_name [t] [extra build args]      ->  out/<out_name>.png + .jpg
# Needs: Blender 4.2 (set BLENDER=/path/to/blender if it is not on PATH), python3 with numpy+scipy+pillow, node (npm install in web/),
#        and the page server running:  (cd web && python3 -m http.server 8941)
cd "$(dirname "$0")"; R=$(pwd); BL=${BLENDER:-blender}; [ -f ~/.nvm/nvm.sh ] && source ~/.nvm/nvm.sh; N=$1; T=${2:-33}; shift; shift
"$BL" -b --python build.py -- res=1152x648 spp=48 exp=1.3 comp=0 fog=.004 beams=0 layers=mid,near,fg outdir="$R/layers_t4" "$@" > t4.log 2>&1
"$BL" -b --python build.py -- res=1152x648 spp=1 exp=1.3 comp=0 fog=.004 beams=0 dataonly=1 layers=mid,near,fg outdir="$R/layers_t4d" "$@" > t4d.log 2>&1
grep -a "Traceback" -A8 t4.log | head -12
cp layers_t4d/*.npy layers_t4/ && python3 pack.py "$R/layers_t4" "$R/web/assets_t4" > /dev/null && cp web/assets/koi.webp web/assets_t4/koi.webp
cd web && node shot.mjs "assets=assets_t4&t=$T" ../out/$N.png 2>&1 | grep -iv "gpu stall\|swiftshader\|^ok$\|^$" | head -3
python3 -c "
from PIL import Image
Image.open('../out/$N.png').convert('RGB').save('../out/$N.jpg',quality=90)"
