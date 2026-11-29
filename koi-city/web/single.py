# builds one self-contained HTML (assets inlined as data URIs): python3 single.py [assets_dir] [out.html] [deep] [tone|tone2|tone3] [v9] [v10]     (deep, tone, tone2: same as deep=1 / tone=1 / tone=2 in the address)
import base64, sys, os, json
A=sys.argv[1] if len(sys.argv)>1 else 'assets'; OUT=sys.argv[2] if len(sys.argv)>2 else 'mimei-koi-city.html'
W=os.path.dirname(os.path.abspath(__file__)); mime={'webp':'image/webp','png':'image/png','json':'application/json'}
assets={f:f"data:{mime[f.split('.')[-1]]};base64,"+base64.b64encode(open(f'{W}/{A}/{f}','rb').read()).decode() for f in sorted(os.listdir(f'{W}/{A}')) if f.split('.')[-1] in mime}
html=open(f'{W}/index.html').read(); js=open(f'{W}/app.bundle.js').read().replace('</script','<\\/script')
html=html.replace('<!--ASSETS-->','<script>window.ASSETS='+json.dumps(assets)+(';window.DEEP=1' if 'deep' in sys.argv[3:] else '')+(';window.V9=1' if 'v9' in sys.argv[3:] else '')+(';window.V10=1' if 'v10' in sys.argv[3:] else '')+''.join(';window.TONE='+(a[4:] or '1') for a in sys.argv[3:] if a.startswith('tone'))+'</script>').replace('<script type="module" src="app.bundle.js"></script>','<script type="module">'+js+'</script>')
open(OUT if OUT.startswith('/') else f'{W}/{OUT}','w').write(html); print(OUT,round(len(html)/1e6,1),'MB')
