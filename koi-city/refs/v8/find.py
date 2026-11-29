# usage: python find.py   — sky references (after V7's 90%: "way better photorealism", "new references for the sky"). Four sources, small pictures into thumbs/, index in meta.json,
# numbered contact sheets per source in sheets/:
#   as = ArtStation search (film and concept art; skips what the V6 and V7 boards already looked at)      ov = Openverse (free-licence photographs, mostly Flickr)
#   wm = Wikimedia Commons (free-licence photographs)                                                     ph = Poly Haven night skies (photographed 360-degree skies, CC0: these can be USED, not only looked at)
import json, os, subprocess, sys, time, urllib.parse
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here); os.makedirs('thumbs', exist_ok=True); os.makedirs('sheets', exist_ok=True)
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'; UA2 = 'koi-city-reference-board/1.0 (personal art research, single user)'
Q = {
 'as': ['night sky matte painting', 'cyberpunk sky', 'moonlit clouds', 'night clouds matte painting', 'blade runner sky', 'city night sky moon', 'night sky clouds study', 'moon clouds concept art',
        'foggy city night matte painting', 'night skyline matte painting', 'overcast night city', 'moonlight city', 'night cityscape photobash', 'dystopian sky', 'smog city night', 'neo noir city',
        'full moon city', 'storm clouds city night', 'night sky skybox', 'city in clouds night'],
 'ov': ['city night low clouds', 'skyscrapers fog night', 'moon clouds city night', 'skyline night overcast', 'hong kong night fog', 'shanghai night fog', 'chongqing night', 'tokyo night clouds',
        'moonlit clouds', 'light pollution clouds night', 'city glow clouds night', 'dubai fog night', 'blue hour skyline clouds', 'moon behind clouds', 'new york night fog', 'skyscraper clouds night'],
 'wm': ['night skyline low clouds', 'skyscrapers fog night', 'moon behind clouds night', 'moonlit clouds night', 'city lights clouds night sky', 'light pollution clouds', 'Hong Kong night fog skyline',
        'Shanghai night fog skyline', 'Chongqing night skyline', 'Tokyo night clouds skyline', 'blue hour clouds skyline', 'full moon city skyline night'],
}
PH = ['kloppenheim_02', 'kloppenheim_02_puresky', 'kloppenheim_04', 'kloppenheim_07', 'kloppenheim_07_puresky', 'moonless_golf', 'moonlit_golf', 'narrow_moonlit_road', 'qwantani_moon_noon_puresky', 'qwantani_moonrise_puresky',
      'qwantani_night_puresky', 'rogland_clear_night', 'rogland_moonlit_night', 'rooftop_night', 'sandsloot', 'satara_night_no_lamps', 'shanghai_bund', 'solitude_night', 'dikhololo_night', 'clarens_night_01', 'clarens_night_02',
      'preller_drive', 'blue_lagoon_night', 'modern_buildings_night', 'neuer_zollhof', 'donkin_reserve', 'night_bridge', 'rathaus', 'winter_evening', 'zwinger_night', 'blaubeuren_church_square', 'pond_bridge_night', 'courtyard_night', 'street_lamp']
meta = json.load(open('meta.json')) if os.path.exists('meta.json') else {}
seen = set()
for v in ('v6', 'v7'):
    if os.path.exists(f'../{v}/meta.json'): seen |= set(json.load(open(f'../{v}/meta.json')))
def curl(url, out=None, ua=UA):
    return subprocess.run(['curl', '-s', '-L', '-m', '40', '-A', ua] + (['-o', out] if out else []) + [url], capture_output=True).stdout
done = set(json.load(open('done.json')) if os.path.exists('done.json') else [])
def add(k, **m):
    if k not in meta and k not in seen: meta[k] = m; return 1
    return 0
for q in Q['as']:
    if 'as:' + q in done: continue
    try: data = json.loads(curl(f'https://www.artstation.com/api/v2/search/projects.json?query={urllib.parse.quote(q)}&page=1&per_page=50&sorting=relevance'))['data']
    except Exception as e: print('ERR as', q, e); time.sleep(3); continue
    n = 0
    for d in data:
        if n >= 8 or d.get('hide_as_adult'): continue
        n += add(d['hash_id'], s='as', q=q, title=d.get('title', ''), artist=(d.get('user') or {}).get('full_name', ''), url=d['url'], thumb=d['smaller_square_cover_url'].split('?')[0].replace('/smaller_square/', '/small/'), lic='artist')
    print('as', q, n, flush=True); done.add('as:' + q); time.sleep(.5)
for q in Q['ov']:
    if 'ov:' + q in done: continue
    try: data = json.loads(curl(f'https://api.openverse.org/v1/images/?q={urllib.parse.quote(q)}&page_size=20', ua=UA2))['results']
    except Exception as e: print('ERR ov', q, e); time.sleep(8); continue
    n = 0
    for d in data:
        if n >= 12 or (d.get('width') or 0) < 900 or d.get('mature'): continue
        n += add('ov_' + d['id'][:8], s='ov', q=q, title=d.get('title') or '', artist=d.get('creator') or '', url=d['foreign_landing_url'], thumb=d['thumbnail'], full=d['url'], lic=f"CC {d['license'].upper()} {d.get('license_version') or ''}".strip())
    print('ov', q, n, flush=True); done.add('ov:' + q); time.sleep(3.5)
for q in Q['wm']:
    if 'wm:' + q in done: continue
    try: data = json.loads(curl('https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=' + urllib.parse.quote('filetype:bitmap ' + q) + '&gsrlimit=24&prop=imageinfo&iiprop=url%7Cextmetadata%7Csize&iiurlwidth=500&format=json', ua=UA2))['query']['pages']
    except Exception as e: print('ERR wm', q, e); time.sleep(4); continue
    n = 0
    for d in sorted(data.values(), key=lambda d: d.get('index', 0)):
        ii = d['imageinfo'][0]; em = ii.get('extmetadata', {})
        if n >= 10 or ii['width'] < 1000 or not d['title'].lower().endswith(('.jpg', '.jpeg')): continue
        import re
        n += add('wm_' + str(d['pageid']), s='wm', q=q, title=d['title'][5:], artist=re.sub('<[^>]+>', '', em.get('Artist', {}).get('value', ''))[:60], url=ii['descriptionurl'], thumb=ii['thumburl'], full=ii['url'], lic=em.get('LicenseShortName', {}).get('value', ''))
    print('wm', q, n, flush=True); done.add('wm:' + q); time.sleep(1.2)
for k in PH: add('ph_' + k, s='ph', q='polyhaven', title=k, artist='Poly Haven', url=f'https://polyhaven.com/a/{k}', thumb=f'https://cdn.polyhaven.com/asset_img/primary/{k}.png?height=360', lic='CC0')
json.dump(sorted(done), open('done.json', 'w')); json.dump(meta, open('meta.json', 'w'), indent=1)
def ok(f):
    try: Image.open(f).verify(); return True
    except Exception: return False
def get(k):
    f = f'thumbs/{k}.jpg'
    if ok(f): return
    curl(meta[k]['thumb'], f, UA if meta[k]['s'] == 'as' else UA2)
    if ok(f):
        im = Image.open(f).convert('RGB'); im.thumbnail((420, 420)); im.save(f, quality=85)
with ThreadPoolExecutor(4) as ex: list(ex.map(get, list(meta)))
nxt = max([m.get('n', 0) for m in meta.values()] + [0]) + 1
for k, m in meta.items():
    if 'n' not in m and ok(f'thumbs/{k}.jpg'): m['n'] = nxt; nxt += 1
json.dump(meta, open('meta.json', 'w'), indent=1)
C, R, S, P = 9, 6, 168, 5; font = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 18)
for s_ in ('as', 'ov', 'wm', 'ph'):
    good = sorted([k for k, m in meta.items() if m['s'] == s_ and 'n' in m], key=lambda k: meta[k]['n'])
    for st in range(0, len(good), C * R):
        sheet = Image.new('RGB', (C * (S + P) + P, R * (S + P) + P), (18, 18, 22)); d = ImageDraw.Draw(sheet)
        for i, k in enumerate(good[st:st + C * R]):
            im = Image.open(f'thumbs/{k}.jpg').convert('RGB'); im.thumbnail((S, S)); x = P + (i % C) * (S + P); y = P + (i // C) * (S + P)
            sheet.paste(im, (x + (S - im.width) // 2, y + (S - im.height) // 2)); d.rectangle([x, y, x + 40, y + 21], fill=(0, 0, 0)); d.text((x + 3, y + 1), str(meta[k]['n']), font=font, fill=(255, 230, 80))
        name = f'sheets/{s_}_{st // (C * R) + 1}.jpg'; sheet.save(name, quality=80); print(name, len(good[st:st + C * R]))
