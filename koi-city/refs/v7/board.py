# usage: python board.py   — lays the chosen reference pictures out as one numbered board, ../../out/v7_board.jpg (the tiles and captions are listed here)
import html, json, os
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
meta = json.load(open('meta.json')); proj = json.load(open('projects.json')); by = {m['n']: h for h, m in meta.items() if 'n' in m}
# (picture, title, reading, optional (ax, ay) = which part of the picture to keep when it is cropped, 0..1, or 'fit' = show the whole picture)
GROUPS = [
    ('A   SKY AND LIGHT: the mood of the whole view', [
        ('86_1', 'Cold teal fog', 'The sky is one pale haze and the towers dissolve into it. Very few lights, most of them small.', (.5, .45)),
        ('119_1', 'Clear blue-black night', 'No fog at all. A black-blue sky, every screen and window sharp, glass that mirrors the lights.', (.5, .6)),
        ('48_1', 'Dark, smoke lit by signs', 'Almost black. Colour appears only where a sign or a lamp lights the smoke around it.'),
        ('47_3', 'Overcast with a warm city glow', 'Grey cloud lit orange from below by the city, cool signs against it.'),
        ('39_1', 'Pink and violet haze', 'Saturated: the air itself is coloured by hundreds of signs. Closest to the version you rated 80%.'),
        ('33_1', 'Teal night, red signs', 'Dark teal sky and wet walls; red, pink and white signs are the only warm things.', (.5, .35)),
    ]),
    ('B   THE RIGHT CORNER: what stands where the round-window tower was', [
        ('253_1', 'Industrial plant, packed tight', 'Pipes, stacks and gantries crowded together, coloured lamps in steam.'),
        ('163_1', 'A pagoda with a garden', 'Old temple roofs and blossom trees on a platform, the giants standing behind.', (.5, .62)),
        ('175_1', 'An old tower built over', 'Tiled roofs, shacks, tanks and one sign piled on an old core; every level different.'),
        ('258_5', 'A glass pyramid', 'A steel frame filled with lit glass, and one beam of light going up into the cloud.', (.5, .35)),
        ('294_1', 'A radio mast', 'Open steel lattice with dishes ringed in light. The sky shows through it.', 'fit'),
        ('577_1', 'A searchlight tower', 'A dark round tower covered in posters, its lamp sweeping a beam through the fog.', (.5, .3)),
    ]),
    ('C   BIG SCREENS AND HOLOGRAMS', [
        ('352_2', 'One bright screen on a dark tower', 'A single framed screen high up, the rest of the tower dark (plus a hologram whale; ours is the koi).', (.5, .4)),
        ('341_c', 'Screens as chunky objects', 'Thick cases with glowing rims, several hung together at different angles.', (.5, .06)),
        ('339_c', 'Old billboard structures', 'Steel trusses and catwalks, weathered boards, lettering lit plain white.'),
        ('365_4', 'A hologram creature between screens', 'A jellyfish drawn in violet light hangs in the street among ordinary screens.'),
        ('350_3', 'Line holograms in the air', 'Symbols drawn in thin teal light, floating between the buildings.'),
        ('373_1', 'A hologram column', 'A tube of light with data running on it, seen from below between towers and wires.'),
    ]),
    ('D   SIGNS: how they are built and how they light what is near them', [
        ('414_c', 'Tube letters and hanging cables', 'Bare neon tubes on a frame, bundles of cable sagging under them.'),
        ('422_3', 'A sign box that floods its wall', 'One pink box; the tiles, the pipes and the posters next to it all turn pink.', 'fit'),
        ('431_1', 'Plain white sign boxes', 'Hong Kong style: white boxes with old lettering, no colour, a lot of dark around them.', (.5, .3)),
        ('486_c', 'Letter-by-letter signs', 'One box per letter on a pole, with arrows and bulbs; rusted, some letters dead.', (.5, .35)),
        ('517_4', 'Light soaking the fog', 'A screen and big letters seen through haze: the air glows more than the sign.'),
        ('417_3', 'Cut-out letters on struts', 'Each letter is its own solid shape standing off the wall on steel struts.'),
    ]),
]
W, H, G, CAP, COLS = 470, 300, 18, 104, 6
f_h = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 32); f_t = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 21, index=1)
f_c = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 16); f_n = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 30, index=1)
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
        key, title, text = t[:3]; fit = len(t) > 3 and t[3] == 'fit'; ax, ay = t[3] if len(t) > 3 and not fit else (.5, .5)
        x = G + (k % COLS) * (W + G); yy = y + (k // COLS) * (H + CAP + G)
        im = Image.open(f'full/{key}.jpg').convert('RGB'); s = (min if fit else max)(W / im.width, H / im.height)
        im = im.resize((round(im.width * s) + (not fit), round(im.height * s) + (not fit)), Image.LANCZOS); l = round((im.width - W) * ax); tp = round((im.height - H) * ay)
        d.rectangle([x, yy, x + W - 1, yy + H - 1], fill=(24, 24, 30))
        if fit: board.paste(im, (x + (W - im.width) // 2, yy + (H - im.height) // 2))
        else: board.paste(im.crop((l, tp, l + W, tp + H)), (x, yy))
        d.rectangle([x, yy, x + 54, yy + 42], fill=(0, 0, 0)); d.text((x + 9, yy + 4), str(n), font=f_n, fill=(255, 225, 70))
        d.text((x, yy + H + 8), title, font=f_t, fill=(240, 240, 245))
        for i, line in enumerate(wrap(d, text, f_c, W)[:2]): d.text((x, yy + H + 37 + i * 20), line, font=f_c, fill=(170, 170, 180))
        h = by[int(key.split('_')[0])]; pr = proj.get(h) or meta[h]; cr = html.unescape(f"{pr['artist']}: {pr['title']}")
        while d.textlength(cr, font=f_c) > W - 8: cr = cr[:-2].rstrip() + '…'
        d.text((x, yy + H + 81), cr, font=f_c, fill=(105, 105, 118))
        credits.append(dict(n=n, key=key, title=pr['title'], artist=pr['artist'], url=pr['url'])); n += 1
    y += -(-len(tiles) // COLS) * (H + CAP + G)
board.save('../../out/v7_board.jpg', quality=90); json.dump(credits, open('board.json', 'w'), indent=1, ensure_ascii=False); print(board.size)
