# usage: [CAP=12] python find.py   — second reference board (after V6c's 40-50%): searches ArtStation (public search API) per group,
# skips everything already seen for the V6 board, saves small pictures in thumbs/, index in meta.json, numbered contact sheets per group in sheets/
import json, os, subprocess, sys, time, urllib.parse
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here); os.makedirs('thumbs', exist_ok=True); os.makedirs('sheets', exist_ok=True)
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
QUERIES = {
    'mood': ['cyberpunk street night rain', 'cyberpunk city night neon', 'neo tokyo night', 'cyberpunk hong kong', 'cyberpunk city unreal engine', 'cyberpunk environment night',
             'blade runner street', 'cyberpunk downtown', 'cyberpunk city looking up', 'cyberpunk shanghai', 'cyberpunk chongqing', 'futuristic city night rain', 'cyberpunk city blender',
             'cyberpunk city dawn', 'cyberpunk city overcast', 'cyberpunk city fog night lights', 'cyberpunk street low angle'],
    'corner': ['cyberpunk industrial', 'cyberpunk refinery', 'cyberpunk factory night', 'cyberpunk slum tower', 'cyberpunk container building', 'cyberpunk pagoda', 'cyberpunk temple',
               'cyberpunk hotel', 'cyberpunk arcade', 'cyberpunk train station', 'cyberpunk market', 'cyberpunk building concept', 'cyberpunk building design', 'cyberpunk club exterior',
               'cyberpunk water tower', 'cyberpunk power plant', 'cyberpunk aquarium', 'cyberpunk statue', 'cyberpunk radio tower', 'cyberpunk parking garage', 'kowloon walled city cyberpunk',
               'cyberpunk greenhouse', 'cyberpunk shrine', 'cyberpunk cooling tower', 'cyberpunk corner building',
               'aquarium tower night', 'giant fish tank city', 'cyberpunk gasometer', 'cyberpunk ferris wheel', 'cyberpunk stadium', 'cyberpunk crane', 'cyberpunk bathhouse', 'cyberpunk cinema',
               'cyberpunk observatory', 'cyberpunk data center', 'cyberpunk antenna', 'cyberpunk car park', 'cyberpunk lighthouse'],
    'screens': ['cyberpunk billboard', 'cyberpunk hologram', 'holographic advertisement city', 'hologram fish city', 'hologram whale city', 'cyberpunk advertisement',
                'giant screen building night', 'cyberpunk screens', 'hologram koi'],
    'signs': ['neon signs cyberpunk', 'cyberpunk signage', 'cyberpunk props', 'cyberpunk storefront', 'cyberpunk facade', 'cyberpunk modular building', 'neon sign pack', 'cyberpunk balcony',
              'cyberpunk rooftop'],
}
meta = json.load(open('meta.json')) if os.path.exists('meta.json') else {}
seen = set(json.load(open('../v6/meta.json'))) if os.path.exists('../v6/meta.json') else set()
def curl(url, out=None):
    return subprocess.run(['curl', '-s', '-L', '-m', '30', '-A', UA] + (['-o', out] if out else []) + [url], capture_output=True).stdout
CAP = int(os.environ.get('CAP', 12)); done = {m['q'] for m in meta.values()} | set(json.load(open('done.json')) if os.path.exists('done.json') else [])
for g, qs in QUERIES.items():
    for q in qs:
        if q in done: continue
        try: data = json.loads(curl(f'https://www.artstation.com/api/v2/search/projects.json?query={urllib.parse.quote(q)}&page=1&per_page=50&sorting=relevance'))['data']
        except Exception as e: print('ERR', q, e); time.sleep(3); continue
        n = 0
        for d in data:
            h = d['hash_id']
            if n >= CAP or h in meta or h in seen or d.get('hide_as_adult'): continue
            meta[h] = dict(g=g, q=q, title=d.get('title', ''), artist=(d.get('user') or {}).get('full_name', ''), url=d['url'], cover=d['smaller_square_cover_url']); n += 1
        print(g, q, n, flush=True); done.add(q); time.sleep(.5)
json.dump(sorted(done), open('done.json', 'w')); json.dump(meta, open('meta.json', 'w'), indent=1)
def ok(f):
    try: Image.open(f).verify(); return True
    except Exception: return False
def get(h):
    f = f'thumbs/{h}.jpg'
    if ok(f): return
    curl(meta[h]['cover'].split('?')[0].replace('/smaller_square/', '/small/'), f)
    if not ok(f): curl(meta[h]['cover'], f)
with ThreadPoolExecutor(8) as ex: list(ex.map(get, list(meta)))
nxt = max([m.get('n', 0) for m in meta.values()] + [0]) + 1
for h, m in meta.items():
    if 'n' not in m and ok(f'thumbs/{h}.jpg'): m['n'] = nxt; nxt += 1
json.dump(meta, open('meta.json', 'w'), indent=1)
C, R, S, P = 8, 6, 188, 6; font = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 20)
for g in QUERIES:
    good = sorted([h for h, m in meta.items() if m['g'] == g and 'n' in m], key=lambda h: meta[h]['n'])
    for s in range(0, len(good), C * R):
        sheet = Image.new('RGB', (C * (S + P) + P, R * (S + P) + P), (18, 18, 22)); d = ImageDraw.Draw(sheet)
        for k, h in enumerate(good[s:s + C * R]):
            im = Image.open(f'thumbs/{h}.jpg').convert('RGB'); im.thumbnail((S, S))
            x = P + (k % C) * (S + P); y = P + (k // C) * (S + P)
            sheet.paste(im, (x + (S - im.width) // 2, y + (S - im.height) // 2))
            d.rectangle([x, y, x + 44, y + 24], fill=(0, 0, 0)); d.text((x + 4, y + 1), str(meta[h]['n']), font=font, fill=(255, 230, 80))
        name = f'sheets/{g}_{s // (C * R) + 1}.jpg'; sheet.save(name, quality=80); print(name, len(good[s:s + C * R]))
