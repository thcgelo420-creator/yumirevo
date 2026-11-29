#!/bin/bash
# Full-quality V6 (lived-in sides + quiet shapes in fog): all four layers, data pass, page assets, still, clip, self-contained page.
#   ./final6.sh [extra build args]   ->  web/assets_v6, out/mimei-koi-city-v6-1920x1080.png, .mp4, .html
#   TAG=v6b LAYERS=mid,near,fg ./final6.sh   a variant under its own name: layers_v6b, web/assets_v6b, out/mimei-koi-city-v6b-*; layers it does not render are copied from layers_v6 (BASE=)
#   LAYERS=mid,near ./final6.sh      re-render only those layers (the others stay as they are in layers_v6)
#   FROM=pack ./final6.sh            skip the renders and start from packing (FROM=out: only the still, clip and page)
#   V10=1 ...                        V10 on the page (3D dancer on deep mist, koi of light, willow of points of light) in the still, the clip and the self-contained page
#   V9=1 ...                         V9 on the page (the dancer on mist and the shoal) in the still, the clip and the self-contained page
#   TONE=1 ...                       V6c sky on the page (city-glow overcast, no lightning) in the still, the clip and the self-contained page; TONE=2: V7 sky (blue-black night, teal fog)
#   It ends with ./verify.sh (still, clip, page, older versions, the koi's clearance): one PASS/FAIL line each, then RESULT.
# Needs: Blender 4.2 via BLENDER=, python with numpy+scipy+pillow via PY=, node, ffmpeg, the page server on 8941.
cd "$(dirname "$0")"; R=$(pwd); export V10; BL=${BLENDER:-blender}; PY=${PY:-python3}; TAG=${TAG:-v6}; BASE=${BASE:-$R/layers_v6}; L="$R/layers_$TAG"; A="$R/web/assets_$TAG"; N=mimei-koi-city-$TAG; LAYERS=${LAYERS:-far,mid,near,fg}; FROM=${FROM:-render}
mkdir -p "$L" "${L}_data"
for k in far mid near fg; do case ",$LAYERS," in *,$k,*) ;; *) [ -f "$L/$k.png" ] || cp "$BASE"/$k.png "$BASE"/${k}_*.npy "$L/";; esac; done
if [ "$FROM" = render ]; then
  "$BL" -b --python build.py -- res=2304x1296 spp=160 exp=1.3 comp=0 fog=.004 beams=0 layers=$LAYERS outdir="$L" v6=1 dev=gpu "$@" > ${TAG}_render.log 2>&1
  grep -a "Traceback" -A8 ${TAG}_render.log | head -12; grep -a "^LAYER" ${TAG}_render.log | tr '\n' ' '; echo
  "$BL" -b --python build.py -- res=2304x1296 spp=1 exp=1.3 comp=0 fog=.004 beams=0 dataonly=1 layers=$LAYERS outdir="${L}_data" v6=1 dev=gpu "$@" > ${TAG}_data.log 2>&1
  grep -a "Traceback" -A8 ${TAG}_data.log | head -12; echo DATA $(grep -ac "^LAYER" ${TAG}_data.log) layers
fi
if [ "$FROM" != out ]; then
  cp "${L}_data"/*.npy "$L/" && mkdir -p "$A" && "$PY" pack.py "$L" "$A" > /dev/null 2>&1 && cp web/assets/koi.webp web/assets/moon.webp web/assets/dancer.webp "$A/"; [ -n "$V10" ] && cp web/assets/dancer_a.webp web/assets/dancer_b.webp web/assets/willow.json "$A/" && echo PACKED
fi
cd web && npx esbuild app.js --bundle --format=esm --minify --outfile=app.bundle.js 2>&1 | grep -i error
node shot.mjs "assets=assets_$TAG&deep=1${TONE:+&tone=$TONE}${V9:+&v9=1}${V10:+&v10=1}&t=33" ../out/$N-1920x1080.png 2>&1 | grep -iv "gpu stall\|swiftshader\|^ok$\|^$\|404" | head -3
rm -rf ../out/clip_$TAG; node clip.mjs "assets=assets_$TAG&deep=1${TONE:+&tone=$TONE}${V9:+&v9=1}${V10:+&v10=1}" ../out/clip_$TAG 22 22 30 2>&1 | tail -1
for k in 1 2 3; do "$PY" clipcheck.py ../out/clip_$TAG && break; node clip.mjs "assets=assets_$TAG&deep=1${TONE:+&tone=$TONE}${V9:+&v9=1}${V10:+&v10=1}" ../out/clip_$TAG 22 22 30 2>&1 | tail -1; done          # frames that came back with a black block are made again
ffmpeg -y -loglevel error -framerate 30 -i ../out/clip_$TAG/f%05d.jpg -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart ../out/$N.mp4
"$PY" single.py assets_$TAG ../out/$N.html deep ${TONE:+tone$TONE} ${V9:+v9} ${V10:+v10}; echo DONE
cd "$R" && QUERY="assets=assets_$TAG&deep=1${TONE:+&tone=$TONE}${V9:+&v9=1}${V10:+&v10=1}" TAG=$TAG PY="$PY" ./verify.sh          # every check that is a number; the last line is RESULT PASS or RESULT FAIL
