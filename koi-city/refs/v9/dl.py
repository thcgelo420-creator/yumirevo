# usage: python dl.py <sheet-name> n[:k,k,..] ...   — downloads pictures k (1-based, default 1) of project number n into full/<n>_<k>.jpg and lays them out on sheets/<sheet-name>_<i>.jpg
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here); os.makedirs('full', exist_ok=True)
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
meta = json.load(open('meta.json')); proj = json.load(open('projects.json')); by = {m['n']: h for h, m in meta.items() if 'n' in m}
def ok(f):
    try: Image.open(f).verify(); return True
    except Exception: return False
todo = []
for a in sys.argv[2:]:
    n, _, ks = a.partition(':'); n = int(n); A = proj[by[n]]['assets']
    for k in ([int(x) for x in ks.split(',')] if ks else [1]):
        if k <= len(A): todo.append((n, k, A[k - 1]['url']))
def get(t):
    n, k, u = t; f = f'full/{n}_{k}.jpg'
    if not ok(f): subprocess.run(['curl', '-s', '-L', '-m', '60', '-A', UA, '-o', f, u])
    if not ok(f): print('FAIL', n, k)
with ThreadPoolExecutor(6) as ex: list(ex.map(get, todo))
todo = [t for t in todo if ok(f'full/{t[0]}_{t[1]}.jpg')]
C, R, S, P = 5, 4, 306, 6; font = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 24)
for s in range(0, len(todo), C * R):
    sheet = Image.new('RGB', (C * (S + P) + P, R * (S + P) + P), (18, 18, 22)); d = ImageDraw.Draw(sheet)
    for i, (n, k, u) in enumerate(todo[s:s + C * R]):
        im = Image.open(f'full/{n}_{k}.jpg').convert('RGB'); im.thumbnail((S, S))
        x = P + (i % C) * (S + P); y = P + (i // C) * (S + P)
        sheet.paste(im, (x + (S - im.width) // 2, y + (S - im.height) // 2))
        d.rectangle([x, y, x + 84, y + 28], fill=(0, 0, 0)); d.text((x + 4, y + 1), f'{n}_{k}', font=font, fill=(255, 230, 80))
    name = f'sheets/{sys.argv[1]}_{s // (C * R) + 1}.jpg'; sheet.save(name, quality=82); print(name, len(todo[s:s + C * R]))
