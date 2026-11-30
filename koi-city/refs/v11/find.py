# V11 REDESIGN (30 Nov): references for a dense, many-levelled city seen from mid-height (Ghost in the Shell 1995 + Night City; highways, viaducts, skybridges, tubes, decks, megabuildings). Same tool as ../v9/find.py with new groups.
# usage: python find.py   — references for what hangs in the sky instead of the jellyfish holograms (after the full-quality V8, 93-94%: "remove or replace the jellyfishes hologram with something
# better and more unique. something i would like"). Three sources, small pictures into thumbs/, index in meta.json, numbered contact sheets per source in sheets/:
#   as = ArtStation search (film and concept art; skips what the V6, V7 and V8 boards already looked at)
#   ov = Openverse (free-licence photographs, mostly Flickr)          wm = Wikimedia Commons (free-licence photographs)
# The photographs are of things that really hang or glow in a night sky (drone shows, lasers in fog, light art, lanterns, carp streamers): the user asked for photorealism.
import json, os, re, subprocess, sys, time, urllib.parse
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here); os.makedirs('thumbs', exist_ok=True); os.makedirs('sheets', exist_ok=True)
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'; UA2 = 'koi-city-reference-board/1.0 (personal art research, single user)'
Q = {
 'as': ['cyberpunk megacity', 'cyberpunk city layers', 'night city megabuilding', 'cyberpunk 2077 environment', 'night city skyline', 'cyberpunk elevated highway', 'cyberpunk overpass', 'cyberpunk skybridge',
        'multi level city', 'layered city concept', 'vertical city night', 'megastructure city', 'cyberpunk viaduct', 'elevated train cyberpunk', 'maglev city', 'cyberpunk monorail', 'ghost in the shell city',
        'ghost in the shell background', 'new port city', 'cyberpunk hong kong', 'cyberpunk balcony view', 'cyberpunk city view from window', 'dense city night rain', 'cyberpunk canal', 'stacked city',
        'cyberpunk megatower', 'arcology', 'cyberpunk city photoreal', 'unreal engine cyberpunk city', 'cyberpunk rooftop view', 'giant hologram between buildings', 'media facade building night',
        'cyberpunk tube train', 'glass tube bridge city', 'edgerunners background', 'blade runner 2049 city', 'cyberpunk chongqing', 'city deck upper level', 'cyberpunk plaza upper level', 'cyberpunk interchange'],
 'ov': ['Chongqing night skyline', 'Chongqing monorail building', 'Hong Kong elevated walkway night', 'Shanghai elevated road night', 'Tokyo expressway night buildings', 'Hong Kong dense buildings night',
        'skybridge between towers night', 'Osaka elevated highway building', 'Shinjuku night rain', 'city overpass night rain', 'Raffles City Chongqing', 'Hong Kong Central night elevated'],
 'wm': ['Chongqing night', 'Liziba station', 'Yan\'an Elevated Road night', 'Shuto Expressway night', 'Gate Tower Building', 'Central Elevated Walkway', 'Hong Kong skyline night Mid-Levels', 'Raffles City Chongqing',
        'Hongyadong night', 'Shibuya night aerial', 'Kowloon night aerial', 'Osaka Umeda night aerial'],
}
meta = json.load(open('meta.json')) if os.path.exists('meta.json') else {}
seen = set()
for v in ('v6', 'v7', 'v8', 'v9'):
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
        if n >= 9 or d.get('hide_as_adult'): continue
        n += add(d['hash_id'], s='as', q=q, title=d.get('title', ''), artist=(d.get('user') or {}).get('full_name', ''), url=d['url'], thumb=d['smaller_square_cover_url'].split('?')[0].replace('/smaller_square/', '/small/'), lic='artist')
    print('as', q, n, flush=True); done.add('as:' + q); time.sleep(.5)
    json.dump(sorted(done), open('done.json', 'w')); json.dump(meta, open('meta.json', 'w'), indent=1)
for q in ([] if 'ov' in os.environ.get('SKIP', '') else Q['ov']):          # SKIP=ov python find.py when Openverse answers 504
    if 'ov:' + q in done: continue
    try: data = json.loads(curl(f'https://api.openverse.org/v1/images/?q={urllib.parse.quote(q)}&page_size=20', ua=UA2))['results']
    except Exception as e: print('ERR ov', q, e); time.sleep(8); continue
    n = 0
    for d in data:
        if n >= 10 or (d.get('width') or 0) < 900 or d.get('mature'): continue
        n += add('ov_' + d['id'][:8], s='ov', q=q, title=d.get('title') or '', artist=d.get('creator') or '', url=d['foreign_landing_url'], thumb=d['thumbnail'], full=d['url'], lic=f"CC {d['license'].upper()} {d.get('license_version') or ''}".strip())
    print('ov', q, n, flush=True); done.add('ov:' + q); time.sleep(3.5)
    json.dump(sorted(done), open('done.json', 'w')); json.dump(meta, open('meta.json', 'w'), indent=1)
for q in Q['wm']:
    if 'wm:' + q in done: continue
    try: data = json.loads(curl('https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=' + urllib.parse.quote('filetype:bitmap ' + q) + '&gsrlimit=24&prop=imageinfo&iiprop=url%7Cextmetadata%7Csize&iiurlwidth=500&format=json', ua=UA2))['query']['pages']
    except Exception as e: print('ERR wm', q, e); time.sleep(4); continue
    n = 0
    for d in sorted(data.values(), key=lambda d: d.get('index', 0)):
        ii = d['imageinfo'][0]; em = ii.get('extmetadata', {})
        if n >= 10 or ii['width'] < 1000 or not d['title'].lower().endswith(('.jpg', '.jpeg')): continue
        n += add('wm_' + str(d['pageid']), s='wm', q=q, title=d['title'][5:], artist=re.sub('<[^>]+>', '', em.get('Artist', {}).get('value', ''))[:60], url=ii['descriptionurl'], thumb=ii['thumburl'], full=ii['url'], lic=em.get('LicenseShortName', {}).get('value', ''))
    print('wm', q, n, flush=True); done.add('wm:' + q); time.sleep(1.2)
    json.dump(sorted(done), open('done.json', 'w')); json.dump(meta, open('meta.json', 'w'), indent=1)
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
for s_ in ('as', 'ov', 'wm'):
    good = sorted([k for k, m in meta.items() if m['s'] == s_ and 'n' in m], key=lambda k: meta[k]['n'])
    for st in range(0, len(good), C * R):
        sheet = Image.new('RGB', (C * (S + P) + P, R * (S + P) + P), (18, 18, 22)); d = ImageDraw.Draw(sheet)
        for i, k in enumerate(good[st:st + C * R]):
            im = Image.open(f'thumbs/{k}.jpg').convert('RGB'); im.thumbnail((S, S)); x = P + (i % C) * (S + P); y = P + (i // C) * (S + P)
            sheet.paste(im, (x + (S - im.width) // 2, y + (S - im.height) // 2)); d.rectangle([x, y, x + 40, y + 21], fill=(0, 0, 0)); d.text((x + 3, y + 1), str(meta[k]['n']), font=font, fill=(255, 230, 80))
        name = f'sheets/{s_}_{st // (C * R) + 1}.jpg'; sheet.save(name, quality=80); print(name, len(good[st:st + C * R]))
print('total', len(meta), 'numbered', sum('n' in m for m in meta.values()))
