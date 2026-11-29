#!/bin/bash
# Every check that is a number, in one command. One line per check (PASS/FAIL, the number, the limit), RESULT at the end; exit code 0 only if all passed.
#   TAG=v10 ./verify.sh            a full-quality version: out/mimei-koi-city-v10-1920x1080.png, .mp4, .html, out/clip_v10, web/assets_v10
#   ROUGH=1 TAG=v10 ./verify.sh    a rough view in web/assets_t6: page errors, the older versions, the koi's clearance (a rough has no still, clip or page of its own)
#   OLD="v9 v8" ...                the older versions that must still give their own stills (default: every version before TAG in the table below)
#   QUERY="assets=..&deep=1.." ... the page address of TAG, for a version that is not in the table yet (final6.sh passes it)
# It changes nothing in the project: it shoots the page into /tmp/koi_verify and compares. The look itself (the three pieces of light at full size and moving,
# the words on the round towers) is not a number and stays with the lead agent.
# Needs: node, ffprobe, python with numpy+pillow via PY=, the page server on 8941 (cd web && python3 -m http.server 8941).
cd "$(dirname "$0")"; R=$(pwd); PY=${PY:-python3}; TAG=${TAG:-${1:-v10}}; LIM=${LIM:-0.05}; FRAMES=${FRAMES:-660}; T=/tmp/koi_verify; mkdir -p $T; FAIL=0; N=mimei-koi-city-$TAG
VERS="v6b v7 v8 v9 v10"                                                       # oldest first; add a line to q_of for each new version
q_of(){ case $1 in v6b) echo "assets=assets_v6b&deep=1";; v7) echo "assets=assets_v7&deep=1&tone=2";; v8) echo "assets=assets_v8&deep=1&tone=3";; v9) echo "assets=assets_v9&deep=1&tone=3&v9=1";; v10) echo "assets=assets_v10&deep=1&tone=3&v10=1";; esac; }
say(){ printf '%-9s %-5s %s\n' "$1" "$2" "$3"; [ "$2" = FAIL ] && FAIL=1; return 0; }
diff_of(){ "$PY" - "$1" "$2" <<'EOF' 2>&1 | tail -1
import sys, numpy as np
from PIL import Image
a, b = [np.asarray(Image.open(f).convert('RGB'), np.float32) for f in sys.argv[1:3]]
print('sizes differ' if a.shape != b.shape else '%.3f' % np.abs(a - b).mean())
EOF
}
le(){ "$PY" -c "import sys; sys.exit(0 if float('$1')<=float('$2') else 1)" 2>/dev/null; }
quiet(){ grep -Eiv "gpu stall|swiftshader|^ok$|^$|404|favicon"; }          # -E: in a plain pattern this grep takes ^ok$ in the middle as letters, and "ok" came through as an error
echo "VERIFY    $TAG${ROUGH:+ (rough, web/assets_t6)}  $(date '+%d %b %H:%M')"
Q=${QUERY:-$(q_of $TAG)}; [ -n "$ROUGH" ] && Q=$(echo "$Q" | sed "s/assets=assets_[a-z0-9]*/assets=assets_t6/")
[ -z "$Q" ] && { say QUERY FAIL "no page address known for $TAG: pass QUERY= or add it to q_of"; echo "RESULT    FAIL"; exit 1; }
[ "$(curl -s -o /dev/null -m 5 -w '%{http_code}' http://127.0.0.1:8941/index.html)" = 200 ] && say SERVER PASS "page server answers on 8941" || { say SERVER FAIL "no page server on 8941: cd web && python3 -m http.server 8941"; echo "RESULT    FAIL"; exit 1; }
cd web
e=$(npx esbuild app.js --bundle --format=esm --minify --outfile=$T/app.bundle.js 2>&1 | grep -i -A4 "error")
if [ -n "$e" ]; then say BUNDLE FAIL "app.js does not build: $(echo "$e" | head -3 | tr '\n' ' ')"; elif cmp -s $T/app.bundle.js app.bundle.js; then say BUNDLE PASS "app.bundle.js is a fresh build of app.js"; else say BUNDLE FAIL "app.bundle.js is not what app.js builds now (stale): npx esbuild app.js --bundle --format=esm --minify --outfile=app.bundle.js"; fi
o=$(node htmlcheck.mjs "http://localhost:8941/index.html?film&w=960&h=540&t=33&$Q" $T/served.png 2>&1 | quiet | head -3)
[ -z "$o" ] && say PAGE PASS "no error on the served page ($Q)" || say PAGE FAIL "$(echo "$o" | tr '\n' ' ' | cut -c1-300)"
if [ -z "$ROUGH" ]; then
  S=../out/$N-1920x1080.png
  if [ -f $S ]; then
    o=$(node shot.mjs "$Q&t=33" $T/now.png 2>&1 | quiet | head -3); d=$(diff_of $S $T/now.png)
    [ -z "$o" ] && le "$d" $LIM && say STILL PASS "the still is what the page shows now at t=33: $d /255 (limit $LIM)" || say STILL FAIL "still vs the page now: $d /255 (limit $LIM) $o"
    "$PY" clipcheck.py --keep $S > $T/blk.txt 2>&1 && say STILL-BLK PASS "no black block in the still" || say STILL-BLK FAIL "$(tail -1 $T/blk.txt)"
  else say STILL FAIL "missing: out/$N-1920x1080.png"; fi
  H=../out/$N.html
  if [ -f $H ]; then
    o=$(node htmlcheck.mjs "file://$(echo "$R/out/$N.html" | sed 's/ /%20/g')?film&w=960&h=540&t=33" $T/html.png 2>&1 | quiet | head -3); d=$(diff_of $T/html.png $T/served.png)
    [ -z "$o" ] && le "$d" $LIM && say HTML PASS "self-contained page = served page: $d /255 (limit $LIM), $(du -h $H | cut -f1 | tr -d ' ')" || say HTML FAIL "self-contained vs served: $d /255 (limit $LIM) $o"
  else say HTML FAIL "missing: out/$N.html"; fi
  C=../out/clip_$TAG; n=$(ls $C 2>/dev/null | grep -c "^f[0-9]*\.jpg$")
  if [ "$n" = "$FRAMES" ]; then b=$("$PY" clipcheck.py --keep $C 2>&1 | tail -1); echo "$b" | grep -q "broken frames: 0" && say CLIP PASS "$n frames, none broken" || say CLIP FAIL "$n frames, $b"; else say CLIP FAIL "$n frames in out/clip_$TAG, expected $FRAMES"; fi
  M=../out/$N.mp4
  if [ -f $M ]; then m=$(ffprobe -v error -count_packets -select_streams v:0 -show_entries stream=nb_read_packets -of csv=p=0 $M 2>&1 | tr -d ', \n'); new=$(ls -t $C/*.jpg 2>/dev/null | head -1)
    if [ "$m" != "$FRAMES" ]; then say MP4 FAIL "$m frames in the clip file, expected $FRAMES"; elif [ -n "$new" ] && [ $M -ot "$new" ]; then say MP4 FAIL "the clip file is older than frame $(basename $new): make it again (FROM=out)"; else say MP4 PASS "$m frames, made after the last frame, $(du -h $M | cut -f1 | tr -d ' ')"; fi
  else say MP4 FAIL "missing: out/$N.mp4"; fi
fi
if [ -z "${OLD+x}" ]; then OLD=""; for v in $VERS; do [ $v = $TAG ] && break; OLD="$OLD $v"; done; fi
for v in $OLD; do S=../out/mimei-koi-city-$v-1920x1080.png
  if [ -f $S ] && [ -d assets_$v ]; then o=$(node shot.mjs "$(q_of $v)&t=33" $T/old_$v.png 2>&1 | quiet | head -3); d=$(diff_of $S $T/old_$v.png)
    [ -z "$o" ] && le "$d" $LIM && say "OLD $v" PASS "still gives its own still: $d /255 (limit $LIM)" || say "OLD $v" FAIL "now vs its still: $d /255 (limit $LIM) $o"
  else say "OLD $v" FAIL "its still or web/assets_$v is missing"; fi; done
cd "$R"; case $TAG in v6b|v7|v8) k="";; v9) k=$("$PY" holo7.py 2>&1);; *) k=$(V10=1 "$PY" holo7.py 2>&1);; esac
if [ -n "$k" ]; then s=$(echo "$k" | sed -E 's/ at \([^)]*\)//; s/  +/ /g' | tr '\n' ';' | sed 's/;$//; s/;/; /g'); echo "$k" | grep -q "TOO CLOSE\|Traceback\|Error" && say KOI FAIL "$s" || say KOI PASS "$s (limit 12 m)"; else say KOI SKIP "not measured for $TAG"; fi
[ $FAIL = 0 ] && echo "RESULT    PASS  $TAG${ROUGH:+ (rough)}: every number is inside its limit; the look is still to be judged by eye" || echo "RESULT    FAIL  $TAG${ROUGH:+ (rough)}: see the FAIL lines above"; exit $FAIL
