# usage: python big.py g1:5,26,33 g2:145,147 ...   — fetches the large cover of each numbered project into full/<n>_c.jpg and lays them out on bigger sheets (sheets/big_<group>_<k>.jpg)
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here); os.makedirs('full', exist_ok=True)
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
meta = json.load(open('meta.json')); by = {m['n']: (h, m) for h, m in meta.items() if 'n' in m}
def ok(f):
    try: Image.open(f).verify(); return True
    except Exception: return False
def get(n):
    f = f'full/{n}_c.jpg'
    if ok(f): return
    c = by[n][1]['cover'].split('?')[0]
    for size in ('large', 'medium', 'small'):
        subprocess.run(['curl', '-s', '-L', '-m', '40', '-A', UA, '-o', f, c.replace('/smaller_square/', f'/{size}/')])
        if ok(f): return
    print('FAIL', n)
C, R, S, P = 5, 4, 306, 6; font = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 24)
for a in sys.argv[1:]:
    g, ns = a.split(':'); ns = [int(x) for x in ns.split(',')]
    with ThreadPoolExecutor(6) as ex: list(ex.map(get, ns))
    ns = [n for n in ns if ok(f'full/{n}_c.jpg')]
    for s in range(0, len(ns), C * R):
        sheet = Image.new('RGB', (C * (S + P) + P, R * (S + P) + P), (18, 18, 22)); d = ImageDraw.Draw(sheet)
        for k, n in enumerate(ns[s:s + C * R]):
            im = Image.open(f'full/{n}_c.jpg').convert('RGB'); im.thumbnail((S, S))
            x = P + (k % C) * (S + P); y = P + (k // C) * (S + P)
            sheet.paste(im, (x + (S - im.width) // 2, y + (S - im.height) // 2))
            d.rectangle([x, y, x + 56, y + 28], fill=(0, 0, 0)); d.text((x + 4, y + 1), str(n), font=font, fill=(255, 230, 80))
        name = f'sheets/big_{g}_{s // (C * R) + 1}.jpg'; sheet.save(name, quality=82); print(name, len(ns[s:s + C * R]))
