# usage: python board.py   — the V11 reference board, ../../out/v11_ref_board.jpg (1920x1080; 6 x 3 tiles, numbered 1-18, each with what is taken from it); board.json = number, picture, title, credit, licence, link of each tile
import json, os
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
T = [(180, 'THE VIEW', 'Mid-height: a road between blocks'), (185, 'THE VIEW', 'An expressway between towers'), (219, 'THE VIEW', 'Packed towers in night haze'),
     (170, 'LEVELS', 'Stacked highways curving among towers'), (245, 'LEVELS', 'A highway through a round tower'), (247, 'LEVELS', 'The same, close: the road goes in'),
     (228, 'LEVELS', 'A train line through a block of flats'), (262, 'LEVELS', 'A skybridge lying across tower tops'), (252, 'LEVELS', 'Inside a lit bridge tube'),
     (51, 'LEVELS', 'A viaduct curving between old blocks'), (13, 'LEVELS', 'Bridges and decks between blocks'), (15, 'LEVELS', 'Megabuildings on decks, roads above roads'),
     (174, 'LIGHT BUILT IN', 'Colour in the structure: lit undersides'), (177, 'LIGHT BUILT IN', 'Light as part of the viaduct, no boards'), (265, 'LIGHT BUILT IN', 'Light along tower edges'),
     (275, 'LIGHT BUILT IN', 'A building stacked in lit storeys'), (106, 'DEPTH', 'A round structure with decks, in fog'), (141, 'DEPTH', 'Layer behind layer in fog')]
meta = json.load(open('meta.json')); by = {m['n']: m for m in meta.values() if 'n' in m}
W, H, C, P, TOP = 1920, 1080, 6, 5, 44; tw = (W - P * (C + 1)) // C; rh = (H - TOP) // 3; ph = rh - 52
f1 = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 17); f2 = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 12); f3 = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 22)
b = Image.new('RGB', (W, H), (14, 15, 19)); d = ImageDraw.Draw(b); d.text((P + 4, 10), 'KOI CITY V11: reference board 1. Tell me the numbers that feel right and the ones that feel wrong.', font=f3, fill=(230, 232, 236)); out = []
for i, (n, grp, cap) in enumerate(T):
    im = Image.open(f'full/{n}.jpg').convert('RGB'); k = max(tw / im.width, ph / im.height); im = im.resize((round(im.width * k) + 1, round(im.height * k) + 1), Image.LANCZOS)
    x0 = (im.width - tw) // 2; y0 = (im.height - ph) // 2; im = im.crop((x0, y0, x0 + tw, y0 + ph)); x = P + (i % C) * (tw + P); y = TOP + (i // C) * rh
    b.paste(im, (x, y)); d.rectangle([x, y, x + 38, y + 28], fill=(0, 0, 0)); d.text((x + 6, y + 2), str(i + 1), font=f3, fill=(255, 230, 80))
    m = by[n]; d.text((x + 2, y + ph + 5), cap, font=f1, fill=(232, 234, 238)); d.text((x + 2, y + ph + 28), (grp + '  ·  ' + (m.get('artist') or m.get('title') or '')[:34] + '  ·  ' + m.get('lic', ''))[:62], font=f2, fill=(140, 146, 156))
    out.append(dict(n=i + 1, picture=f'full/{n}.jpg', group=grp, takes=cap, title=m.get('title', ''), credit=m.get('artist', ''), licence=m.get('lic', ''), link=m.get('url', '')))
b.save('../../out/v11_ref_board.jpg', quality=92); json.dump(out, open('board.json', 'w'), indent=1); print('board', b.size, len(out))
