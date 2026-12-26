#!/bin/bash
# usage: sheet.sh "<query>" out.jpg t1 t2 ...   -> contact sheet, 3 columns of 640x360
[ -f ~/.nvm/nvm.sh ] && source ~/.nvm/nvm.sh; cd "$(dirname "$0")"; npx esbuild app.js --bundle --format=esm --minify --outfile=app.bundle.js 2>&1 | grep -i error
q=$1; out=$2; shift 2; i=0
for t in "$@"; do node shot.mjs "$q&t=$t" /tmp/sh_$i.png 640 360 2>&1 | grep -v "GPU stall\|swiftshader\|^ok$\|^$" | head -5; i=$((i+1)); done
python3 -c "
from PIL import Image
n=$i; c=3 if n>4 else 2; r=(n+c-1)//c
s=Image.new('RGB',(640*c,360*r))
for i in range(n): s.paste(Image.open(f'/tmp/sh_{i}.png').convert('RGB'),((i%c)*640,(i//c)*360))
s.save('$out',quality=88)"
