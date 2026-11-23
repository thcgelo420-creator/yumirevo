import json,sys,os,urllib.request
from concurrent.futures import ThreadPoolExecutor
def get(url,dst):
    if os.path.exists(dst) and os.path.getsize(dst)>0: return
    os.makedirs(os.path.dirname(dst),exist_ok=True)
    req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'})
    with urllib.request.urlopen(req) as r, open(dst,'wb') as f: f.write(r.read())
def asset(a,res='2k'):
    req=urllib.request.Request('https://api.polyhaven.com/files/'+a,headers={'User-Agent':'Mozilla/5.0'})
    d=json.load(urllib.request.urlopen(req))
    b=d['blend']
    r=res if res in b else sorted(b.keys())[0]
    e=b[r]['blend']
    jobs=[(e['url'],f'{a}/{a}.blend')]
    for rel,inc in e.get('include',{}).items(): jobs.append((inc['url'],f'{a}/{rel}'))
    with ThreadPoolExecutor(8) as ex: list(ex.map(lambda j:get(*j),jobs))
    print('ok',a,r,len(jobs),flush=True)
for a in sys.argv[1:]:
    try: asset(a)
    except Exception as ex: print('FAIL',a,ex,flush=True)
