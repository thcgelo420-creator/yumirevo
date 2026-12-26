# usage: python sheets.py [first-number]   — numbers the pictures in thumbs/ and lays them out on contact sheets in sheets/
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
meta = json.load(open('meta.json')); first = int(sys.argv[1]) if len(sys.argv) > 1 else 1
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
def ok(f):
    try: Image.open(f).verify(); return True
    except Exception: return False
bad = [h for h in meta if not ok(f'thumbs/{h}.jpg')]
with ThreadPoolExecutor(8) as ex: list(ex.map(lambda h: subprocess.run(['curl', '-s', '-L', '-m', '30', '-A', UA, '-o', f'thumbs/{h}.jpg', meta[h]['cover']]), bad))
nxt = max([m.get('n', 0) for m in meta.values()] + [0]) + 1
for h, m in meta.items():
    if 'n' not in m and ok(f'thumbs/{h}.jpg'): m['n'] = nxt; nxt += 1
json.dump(meta, open('meta.json', 'w'), indent=1)
good = sorted([h for h in meta if meta[h].get('n', 0) >= first], key=lambda h: meta[h]['n'])
C, R, S, P = 6, 5, 250, 6
font = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 22); os.makedirs('sheets', exist_ok=True)
for s in range(0, len(good), C * R):
    sheet = Image.new('RGB', (C * (S + P) + P, R * (S + P) + P), (18, 18, 22)); d = ImageDraw.Draw(sheet)
    for k, h in enumerate(good[s:s + C * R]):
        im = Image.open(f'thumbs/{h}.jpg').convert('RGB'); im.thumbnail((S, S))
        x = P + (k % C) * (S + P); y = P + (k // C) * (S + P)
        sheet.paste(im, (x + (S - im.width) // 2, y + (S - im.height) // 2))
        d.rectangle([x, y, x + 46, y + 26], fill=(0, 0, 0)); d.text((x + 4, y + 1), str(meta[h]['n']), font=font, fill=(255, 230, 80))
    name = f'sheets/n{meta[good[s]]["n"]}.jpg'; sheet.save(name, quality=82); print(name)
