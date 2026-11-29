#!/bin/bash
# usage: ./shot9.sh name "extra query" [crop x0,y0,x1,y1] [assets]   — a film-mode still of the V9 page (tone 3, deep) into ../out/<name>.jpg, and optionally a crop of it at twice the size in /tmp/<name>_c.jpg
cd "$(dirname "$0")"; A=${4:-assets_v8}
npx esbuild app.js --bundle --format=esm --minify --outfile=app.bundle.js 2>&1 | grep -i "error" -A6
node shot.mjs "assets=$A&deep=1&tone=3&v9=1&t=33&$2" ../out/$1.png 2>&1 | grep -iv "gpu stall\|swiftshader\|^ok$\|^$\|404" | head -8
python3 -c "
from PIL import Image
im=Image.open('../out/$1.png').convert('RGB'); im.save('../out/$1.jpg',quality=90)
c='$3'
if c:
    b=[int(v) for v in c.split(',')]; k=im.crop(b); k=k.resize((k.width*2,k.height*2),Image.LANCZOS); k.save('/tmp/$1_c.jpg',quality=92)
"; rm -f ../out/$1.png
