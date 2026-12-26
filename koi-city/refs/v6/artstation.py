# usage: [CAP=25] python3 artstation.py "query one" "query two" ...   — fetches ArtStation search results (public API) as small pictures into thumbs/, index in meta.json
import json, os, subprocess, sys, urllib.parse
here = os.path.dirname(os.path.abspath(__file__)); os.makedirs(f'{here}/thumbs', exist_ok=True)
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
mp = f'{here}/meta.json'; meta = json.load(open(mp)) if os.path.exists(mp) else {}
def curl(url, out=None):
    r = subprocess.run(['curl', '-s', '-L', '-m', '30', '-A', UA] + (['-o', out] if out else []) + [url], capture_output=True)
    return r.stdout
CAP = int(os.environ.get('CAP', 25))
for q in sys.argv[1:]:
    n = 0
    try: data = json.loads(curl(f'https://www.artstation.com/api/v2/search/projects.json?query={urllib.parse.quote(q)}&page=1&per_page=50&sorting=relevance'))['data']
    except Exception as e: print('ERR', q, e); continue
    for d in data:
        h = d['hash_id']
        if n >= CAP or h in meta or d.get('hide_as_adult'): continue
        meta[h] = dict(q=q, title=d.get('title', ''), artist=(d.get('user') or {}).get('full_name', ''), url=d['url'], cover=d['smaller_square_cover_url']); n += 1
    print(q, n)
json.dump(meta, open(mp, 'w'), indent=1)
from concurrent.futures import ThreadPoolExecutor
todo = [(m['cover'].split('?')[0].replace('/smaller_square/', '/small/'), f'{here}/thumbs/{h}.jpg') for h, m in meta.items() if not os.path.exists(f'{here}/thumbs/{h}.jpg')]
with ThreadPoolExecutor(8) as ex: list(ex.map(lambda t: curl(*t), todo))
print('thumbs', len(os.listdir(f'{here}/thumbs')))
