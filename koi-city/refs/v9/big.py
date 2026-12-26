# usage: python big.py name n,n,n ...   — fetches a larger copy of each numbered picture into full/<n>.jpg (at most 1600 px) and lays them out on sheets/big_<name>_<k>.jpg
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here); os.makedirs('full', exist_ok=True)
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'; UA2 = 'koi-city-reference-board/1.0 (personal art research, single user)'
meta = json.load(open('meta.json')); by = {m['n']: (k, m) for k, m in meta.items() if 'n' in m}
def ok(f):
    try: Image.open(f).verify(); return True
    except Exception: return False
def get(n):
    f = f'full/{n}.jpg'; k, m = by[n]
    if ok(f): return
    if m['s'] == 'as': urls = [m['thumb'].replace('/small/', '/large/'), m['thumb'].replace('/small/', '/medium/'), m['thumb']]
    elif m['s'] == 'wm': urls = [m['thumb'].replace('/500px-', '/1280px-'), m['thumb'].replace('/500px-', '/960px-'), m['thumb']]
    elif m['s'] == 'ph': urls = [f"https://cdn.polyhaven.com/asset_img/primary/{m['title']}.png?height=1024"]
    else: urls = [m['full'], m['thumb']]
    for u in urls:
        subprocess.run(['curl', '-s', '-L', '-m', '60', '-A', UA if m['s'] == 'as' else UA2, '-o', f, u])
        if ok(f):
            im = Image.open(f).convert('RGB'); im.thumbnail((2048 if m['s'] == 'ph' else 1600,) * 2); im.save(f, quality=90); return
    print('FAIL', n)
name = sys.argv[1]; ns = [int(x) for a in sys.argv[2:] for x in a.split(',') if x]
with ThreadPoolExecutor(4) as ex: list(ex.map(get, ns))
ns = [n for n in ns if ok(f'full/{n}.jpg')]
C, R, S, P = 6, 4, 256, 5; font = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 22)
for st in range(0, len(ns), C * R):
    sheet = Image.new('RGB', (C * (S + P) + P, R * (S + P) + P), (18, 18, 22)); d = ImageDraw.Draw(sheet)
    for i, n in enumerate(ns[st:st + C * R]):
        im = Image.open(f'full/{n}.jpg').convert('RGB'); im.thumbnail((S, S)); x = P + (i % C) * (S + P); y = P + (i // C) * (S + P)
        sheet.paste(im, (x + (S - im.width) // 2, y + (S - im.height) // 2)); d.rectangle([x, y, x + 50, y + 26], fill=(0, 0, 0)); d.text((x + 3, y + 1), str(n), font=font, fill=(255, 230, 80))
    f = f'sheets/big_{name}_{st // (C * R) + 1}.jpg'; sheet.save(f, quality=84); print(f, len(ns[st:st + C * R]))
