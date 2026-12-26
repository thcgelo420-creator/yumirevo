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
 'as': ['giant hologram city', 'cyberpunk hologram', 'hologram whale', 'hologram dragon', 'hologram fish city', 'hologram advertisement cyberpunk', 'holographic statue', 'hologram geisha', 'hologram tree',
        'hologram flower', 'hologram bird', 'neon dragon city', 'hologram deer', 'hologram tiger', 'holographic sculpture', 'wireframe hologram', 'hologram planet', 'cyberpunk airship', 'cyberpunk blimp',
        'drone swarm city night', 'floating lanterns city', 'searchlights city night', 'rooftop neon sculpture', 'hologram buddha', 'hologram mask', 'hologram kanji', 'light sculpture installation',
        'volumetric light installation', 'hologram butterfly', 'hologram lotus', 'hologram crane', 'hologram ballerina', 'hologram octopus', 'hologram snake', 'hologram hand', 'hologram cat',
        'koinobori', 'hologram torii', 'ghost in the shell hologram', 'solograms', 'blade runner 2049 hologram', 'hologram manta ray', 'hologram bonsai', 'hologram wave', 'hologram goldfish',
        'holographic koi', 'laser city night', 'hologram globe city', 'cyberpunk kite', 'cyberpunk lantern festival', 'hologram phoenix', 'floating island neon', 'hologram skull city', 'cyberpunk balloon',
        # second pass: the first one found mostly game adverts and effect tutorials, so these name whole scenes with something in the sky
        'sky whale', 'flying whale city', 'whale city night', 'dragon city night', 'neon dragon', 'cyber dragon', 'flying fish city', 'fish in the sky', 'cyberpunk festival', 'cyberpunk parade',
        'cyberpunk chinatown', 'cyberpunk japantown', 'cyberpunk 2077 hologram', 'night city hologram', 'ghost in the shell city', 'ghost in the shell concept art', 'blade runner 2049 concept art',
        'airship night city', 'zeppelin night city', 'blimp city night', 'drone show', 'drones city night', 'lantern festival night', 'sky lanterns', 'lanterns night city', 'spotlights sky city',
        'holographic tree', 'neon tree', 'cherry blossom cyberpunk', 'digital tree', 'paper crane night', 'neon origami', 'neon deer', 'spirit deer', 'spirit animal city night', 'flying manta',
        'neon butterfly', 'glowing butterflies night', 'neon lotus', 'glowing lotus', 'cyberpunk buddha', 'giant statue city night', 'neon kanji', 'light installation', 'laser installation',
        'carp streamer', 'goldfish lantern', 'fish lantern', 'koi neon', 'koi pond night', 'hot air balloon night city', 'flying car night city', 'neon fox', 'kitsune city night', 'neon tiger',
        'neon serpent', 'aurora city night', 'heron night', 'dragonfly neon', 'giant flower city night', 'floating city lights fog',
        # third pass: ideas tied to the scene (the street as the bottom of the koi's pond; the carp that becomes a dragon; real light art)
        'weeping willow night', 'willow lights', 'lily pads from below', 'underwater looking up', 'water lily night glow', 'fireflies night', 'fireflies city', 'origami crane', 'crane bird night',
        'dragon night sky', 'chinese dragon clouds', 'water dragon', 'ink dragon', 'drone light show', 'airship fog', 'blimp', 'neon sculpture', 'bonsai neon', 'pine tree night glow', 'giant lantern',
        'daruma', 'maneki neko neon', 'fish school', 'whale skeleton', 'great wave neon', 'calligraphy light', 'water sculpture', 'light art', 'laser fog', 'aurora installation', 'koi dragon',
        'dragon gate koi', 'glowing fish night', 'bioluminescent', 'paper lantern night street', 'wisteria night'],
 'ov': ['drone light show dragon', 'drone light show', 'laser show fog night', 'light installation night sky', 'teamlab', 'water screen projection night', 'light art sculpture night', 'searchlights night sky',
        'sky lanterns night', 'koinobori night', 'blimp night', 'laser beams city night', 'light festival installation', 'lantern festival dragon night', 'vivid sydney installation', 'amsterdam light festival',
        'hologram', 'kite night led', 'projection fog', 'lumiere festival installation',
        'goldfish lantern', 'fish lantern night', 'nebuta night', 'symphony of lights hong kong', 'laser fog installation', 'marina bay spectra', 'drone show whale', 'airship night lights'],
 'wm': ['drone light show', 'drone show dragon', 'laser show night fog', 'light installation night', 'teamLab', 'water screen projection', 'light art night sculpture', 'searchlights night sky', 'sky lanterns night',
        'Koinobori night', 'airship night illuminated', 'Lantern Festival dragon lantern night', 'Vivid Sydney', 'Amsterdam Light Festival', 'Fête des Lumières', 'hologram display', 'Tribute in Light', 'LED kite night',
        'Yanai goldfish lantern', 'Kingyo chochin', 'fish lantern night', 'Nebuta float night', 'drone show Shenzhen night', 'drone display night formation', 'Symphony of Lights Hong Kong', 'laser beams night fog',
        'Spectra light installation', 'Imagine Peace Tower', 'Luxor Sky Beam', 'koinobori illuminated', 'teamLab Borderless', 'teamLab Planets', 'water screen show night', 'Marina Bay Sands Spectra show',
        'blimp night', 'Zigong lantern festival', 'Taiwan Lantern Festival', 'Yi Peng lanterns', 'hot air balloon night glow', 'Glow Eindhoven', 'Lumiere London', 'Signal Festival Prague', 'fog sculpture Nakaya',
        'laser harp sky night', 'light beam sky fog city night', 'drone light show 2024',
        'Waterlicht Roosegaarde', 'Borealis Dan Acher', 'Janet Echelman', 'Luminéoles', 'Supertree Grove night', 'Ashikaga Flower Park wisteria night', 'Lotus Lantern Festival Seoul', 'fireflies long exposure',
        'weeping willow illuminated night', 'weeping cherry illuminated night', 'origami cranes installation light', 'Loy Krathong lanterns water', 'light sculpture night city suspended',
        'fish kite night illuminated', 'laser installation fog city', 'Nabana no Sato illumination', 'dragon drone show', 'paper lantern fish festival night', 'Lumiere Durham', 'i Light Singapore',
        'White Night Melbourne installation', 'Nuit Blanche installation light'],
}
meta = json.load(open('meta.json')) if os.path.exists('meta.json') else {}
seen = set()
for v in ('v6', 'v7', 'v8'):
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
