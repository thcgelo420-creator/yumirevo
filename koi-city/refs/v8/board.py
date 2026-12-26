# usage: python board.py   — the sky reference board, ../../out/v8_sky_board.jpg (tiles and captions are listed here; board.json = number, picture, credit, link of each tile)
import html, json, os
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
meta = json.load(open('meta.json')); proj = json.load(open('projects.json')) if os.path.exists('projects.json') else {}; by = {m['n']: (k, m) for k, m in meta.items() if 'n' in m}
# (picture: a number = full/<n>.jpg, a name = view/<name>.jpg; title; reading; optional (ax, ay) = which part to keep when cropped, 0..1)
GROUPS = [
    ('A   THE MOON IN BROKEN CLOUD', [
        (187, 'Moonlit cloud on deep blue', 'Small bright clouds lit by the moon; the sky between them is clear and dark blue.'),
        (300, 'Moon and thin cloud, from below', 'Looking up as our camera does: a small moon with a soft glow, cloud drifting past it.', (.5, .12)),
        (242, 'Moon in a gap', 'Heavy dark cloud with one opening; the moon lights the edges of the hole.'),
        (290, 'Rippled high cloud', 'A thin sheet of small ripples over the whole sky, brightest round the moon.'),
        (124, 'Moon over a skyline', 'A few flat bands of cloud and a clear moon; the rest of the sky is plain and dark.', (.5, .2)),
    ]),
    ('B   CLOUD THAT SWALLOWS THE TOWERS', [
        (111, 'Towers vanish into lit fog', 'Seen from the street: the tops dissolve, and the fog glows round the lit crown.'),
        (113, 'Tops in the cloud', 'Low cloud sits on the towers and takes the colour of each building\'s lights.', (.5, .3)),
        (283, 'One light colours the fog', 'A blue-lit tower turns the fog round it blue; the others are grey shapes.', (.5, .3)),
        (27, 'Giants in teal haze', 'A film look: everything far away is one teal-grey mass, lamps are small points.', (.5, .3)),
        (102, 'A sea of fog', 'Fog lies low and glows from the lights under it; above it the night is clear.'),
    ]),
    ('C   OVERCAST LIT FROM BELOW BY THE CITY', [
        (173, 'Grey-green city glow', 'Solid low cloud lit by the city under it, dull grey-green, brightest near the horizon.', (.5, .2)),
        (312, 'Overcast with structure', 'Heavy cloud whose folds you can see, grey-brown from the city\'s lights.', (.5, .2)),
        (294, 'Broken cloud, black gaps', 'Cloud lit from below, with holes of black clear sky between.', (.5, .3)),
        (147, 'Fog lit by the skyline', 'Grey fog that glows just above the lit towers and goes dark higher up.', (.5, .35)),
        (318, 'Cold light on cloud', 'Dark cloud with streaks lit teal and blue over a dark city.', (.5, .3)),
    ]),
    ('D   CLEAR AND DEEP', [
        (226, 'Blue hour', 'Just after dusk the sky holds a deep even blue; lit towers stand against it.', (.5, .3)),
        (232, 'Blue hour from below', 'Looking up between towers: deep blue with thin streaks of high cloud.'),
        (346, 'Clear night, small moon', 'A black-blue sky with no cloud and a small sharp moon.', (.5, .2)),
        (244, 'Moon in blue haze', 'No cloud shapes, only thin haze that the moon shines through.'),
        (40, 'Moon through the wires', 'A plain dark sky, a few small clouds, the moon behind utility wires like ours.', (.5, .42)),
    ]),
    ('E   REAL SKIES I CAN PUT IN AS THEY ARE   (photographed all-round skies, free to use, shown as our camera would see them)', [
        ('ph_kloppenheim_07_puresky', 'Rippled cloud lit by the moon', 'A real sheet of broken cloud, bright where the moon is behind it.', (.5, .5), 'Poly Haven: Kloppenheim 07 (CC0)', 'https://polyhaven.com/a/kloppenheim_07_puresky'),
        ('acg_EveningSkyHDRI026A', 'Dark cloud bars, late dusk', 'Deep blue-grey sky with dark bars of cloud low down.', (.5, .5), 'ambientCG: Evening Sky 026A (CC0)', 'https://ambientcg.com/view?id=EveningSkyHDRI026A'),
        ('ph_moonlit_golf', 'Clear, with the moon\'s glare', 'A clear deep blue night; the real moon with its halo. (The trees would be behind the city.)', (.5, .3), 'Poly Haven: Moonlit Golf (CC0)', 'https://polyhaven.com/a/moonlit_golf'),
        ('acg_EveningSkyHDRI043A', 'Cloud bank low, clear above', 'A heavy bank of cloud near the horizon, plain dusk sky over it.', (.5, .6), 'ambientCG: Evening Sky 043A (CC0)', 'https://ambientcg.com/view?id=EveningSkyHDRI043A'),
        ('ph_kloppenheim_04', 'Even mist', 'No shapes at all: a flat misty overcast, slightly lighter low down.', (.5, .5), 'Poly Haven: Kloppenheim 04 (CC0)', 'https://polyhaven.com/a/kloppenheim_04'),
    ]),
]
ZOOM = {111: 1.2}          # this photograph has a white frame: cut it off
W, H, G, CAP, COLS = 560, 350, 18, 104, 5
f_h = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 32); f_t = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 22, index=1)
f_c = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 17); f_n = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 30, index=1)
def wrap(d, s, font, w):
    out, line = [], ''
    for word in s.split():
        if d.textlength(line + ' ' + word, font=font) > w and line: out.append(line); line = word
        else: line = (line + ' ' + word).strip()
    return out + [line]
rows = sum(-(-len(t) // COLS) for _, t in GROUPS)
board = Image.new('RGB', (COLS * (W + G) + G, rows * (H + CAP + G) + len(GROUPS) * 66 + G), (14, 14, 18)); d = ImageDraw.Draw(board)
y = G; n = 1; credits = []
for head, tiles in GROUPS:
    d.text((G, y + 12), head, font=f_h, fill=(235, 235, 240)); y += 66
    for k, t in enumerate(tiles):
        key, title, text = t[:3]; ax, ay = t[3] if len(t) > 3 else (.5, .5)
        x = G + (k % COLS) * (W + G); yy = y + (k // COLS) * (H + CAP + G)
        im = Image.open(f'full/{key}.jpg' if isinstance(key, int) else f'view/{key}.jpg').convert('RGB'); s = max(W / im.width, H / im.height) * ZOOM.get(key, 1.)
        im = im.resize((round(im.width * s) + 1, round(im.height * s) + 1), Image.LANCZOS); l = round((im.width - W) * ax); tp = round((im.height - H) * ay)
        board.paste(im.crop((l, tp, l + W, tp + H)), (x, yy))
        d.rectangle([x, yy, x + 54, yy + 42], fill=(0, 0, 0)); d.text((x + 9, yy + 4), str(n), font=f_n, fill=(255, 225, 70))
        d.text((x, yy + H + 8), title, font=f_t, fill=(240, 240, 245))
        for i, line in enumerate(wrap(d, text, f_c, W)[:2]): d.text((x, yy + H + 38 + i * 21), line, font=f_c, fill=(170, 170, 180))
        if isinstance(key, int):
            h_, m = by[key]; pr = proj.get(h_)
            if m['s'] == 'as': cr = f"Concept art. {pr['artist'] if pr else m['artist']}: {pr['title'] if pr else m['title']}"; url = (pr or m)['url']
            else: cr = f"Photograph. {' '.join((m['artist'] or 'unknown').split())}, {m['lic']}"; url = m['url']
        else: cr, url = 'Photograph. ' + t[4], t[5]
        cr = html.unescape(cr)
        while d.textlength(cr, font=f_c) > W - 8: cr = cr[:-2].rstrip() + '…'
        d.text((x, yy + H + 82), cr, font=f_c, fill=(105, 105, 118)); credits.append(dict(n=n, key=key, credit=cr, url=url)); n += 1
    y += -(-len(tiles) // COLS) * (H + CAP + G)
board.save('../../out/v8_sky_board.jpg', quality=90); json.dump(credits, open('board.json', 'w'), indent=1, ensure_ascii=False); print(board.size)
