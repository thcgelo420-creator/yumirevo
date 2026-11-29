# usage: python board.py   — the reference board for what replaces the jellyfish holograms, ../../out/v9_holo_board.jpg (tiles and captions are listed here; board.json = number, picture, credit, link of each tile)
import html, json, os
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
meta = json.load(open('meta.json')); proj = json.load(open('projects.json')) if os.path.exists('projects.json') else {}; by = {m['n']: (k, m) for k, m in meta.items() if 'n' in m}
# (picture: a number = full/<n>.jpg, 'n_k' = picture k of ArtStation project n = full/<n>_<k>.jpg; title; reading; optional (ax, ay) = which part to keep when cropped, 0..1; optional zoom)
GROUPS = [
    ('A   ANOTHER CREATURE OF LIGHT', [
        ('564_1', 'Rays gliding between the towers', 'Wide flat bodies of pale light with long tails, a few at different depths, slow.', (.6, .5)),
        ('416_5', 'A dragon', 'In the legend the carp that climbs the waterfall becomes a dragon: one long body winding over the roofs.', (.9, .35), 1.08),
        ('59_1', 'A deer in lines, rings above it', 'A still animal standing on a roof, drawn in white lines, with plain rings of light over its head.', (.5, .2)),
        (306, 'A whale drawn by drones', 'Real: hundreds of small lamps flying in formation. It can turn and swim; close up it is dots.', (.5, .4)),
        ('624_3', 'A shoal', 'Not one creature: hundreds of small fish streaming past the buildings as one ribbon.', (.5, .3)),
    ]),
    ('B   NOT AN ANIMAL: PLANTS, FIGURES AND SIGNS OF LIGHT', [
        ('916_1', 'A willow of light', 'A tree on a roof whose hanging branches are strings of cold light, glowing into the fog.', (.6, .25), 1.15),
        ('39_1', 'A tree over its projector', 'A bonsai of drifting points standing in its beam. Ours would be white or teal: pink is the centre\'s.', (.5, .5), 1.12),
        (1096, 'Hanging flowers', 'Real wisteria lit from below: a ceiling of pale strands. Could hang from the cables between roofs.', (.5, .35)),
        (796, 'A figure sitting on a roof', 'Real: a body of lit wire mesh on a parapet, no face, looking down at the street.', (.5, .45), 1.3),
        (173, 'A giant character in blocks', 'The Ghost in the Shell look: a kanji many floors tall built of glowing blocks, smoke round it.', (.5, .5)),
    ]),
    ('C   REAL LIGHT IN REAL FOG   (things that exist; no creature at all)', [
        (1073, 'A water surface of light', 'Real: beams of light through mist draw waves overhead. From our street it would be the top of the koi\'s pond.', (.5, .3)),
        (853, 'A column of light', 'Real: a beam straight up, seen only because the air is damp, ending in the cloud. Ours would rise from a roof.', (.5, .4)),
        (719, 'Beams from the tower tops', 'Real: thin searchlights and lasers fanning out from the roofs and sweeping the low cloud.', (.5, .25)),
        (255, 'A picture on mist', 'Real: a projector throwing a figure onto a veil of falling water. Pale, streaky, the lamp glaring through.', (.5, .45)),
        (890, 'A volume of hanging points', 'Real: thousands of tiny lamps on strings filling the air, patterns running through them.', (.5, .5)),
    ]),
    ('D   REAL THINGS THAT GLOW, HUNG OVER A STREET   (solid objects, not holograms)', [
        (1084, 'A lit whale on lines', 'Real: a fabric body lit from inside, flown over a street. Solid, so it looks real at once.', (.5, .5)),
        (681, 'Goldfish lanterns', 'Real, from Yanai in Japan: paper goldfish lit from inside. Ours would hang in strings from the wires.', (.5, .5)),
        (831, 'A carp streamer on a pole', 'Real: the cloth carp flown in Japan, on a night street like ours. Small, and it moves in the wind.', (.5, .5)),
        (1079, 'A net of light', 'Real: a fine net stretched between buildings and lit in colour; it billows like a sea creature.', (.5, .5)),
        (1135, 'Small lights at every height', 'Real: hundreds of small lit shapes hung in the air (here vests, ours lanterns). The one warm light on the sides.', (.5, .5)),
    ]),
    ('E   MACHINES IN THE AIR', [
        ('91_4', 'An airship between the towers', 'A dark hull seen from below, a few lamps and one screen on its flank, sliding through the fog.', (.5, .5)),
        ('87_3', 'A cargo airship', 'A working ship: containers, cranes, a painted banner, floodlights underneath. Heavy and dirty.', (.5, .3), 1.1),
        (747, 'A blimp with a sign of lamps', 'Real: words made of light bulbs on a blimp\'s side. Ours could carry kanji or a moving pattern.', (.25, .35), 1.25),
        ('478_1', 'A swarm drawing a line', 'A few hundred small drones flying as one ribbon that keeps changing its shape.', (.5, .5)),
        ('416_6', 'A festival barge towing lit fish', 'From Cyberpunk 2077\'s parade: a small floating barge with lanterns pulls fish of light behind it.', (.5, .6), 1.2),
    ]),
]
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
        key, title, text = t[:3]; ax, ay = t[3] if len(t) > 3 else (.5, .5); zoom = t[4] if len(t) > 4 else 1.
        x = G + (k % COLS) * (W + G); yy = y + (k // COLS) * (H + CAP + G)
        im = Image.open(f'full/{key}.jpg').convert('RGB'); s = max(W / im.width, H / im.height) * zoom
        im = im.resize((round(im.width * s) + 1, round(im.height * s) + 1), Image.LANCZOS); l = round((im.width - W) * ax); tp = round((im.height - H) * ay)
        board.paste(im.crop((l, tp, l + W, tp + H)), (x, yy))
        d.rectangle([x, yy, x + 54, yy + 42], fill=(0, 0, 0)); d.text((x + 9, yy + 4), str(n), font=f_n, fill=(255, 225, 70))
        d.text((x, yy + H + 8), title, font=f_t, fill=(240, 240, 245))
        for i, line in enumerate(wrap(d, text, f_c, W)[:2]): d.text((x, yy + H + 38 + i * 21), line, font=f_c, fill=(170, 170, 180))
        h_, m = by[int(str(key).split('_')[0])]; pr = proj.get(h_)
        if m['s'] == 'as': cr = f"Art. {pr['artist'] if pr else m['artist']}: {pr['title'] if pr else m['title']}"; url = (pr or m)['url']
        else: cr = f"Photograph. {' '.join((m['artist'] or 'unknown').split())}, {m['lic']}"; url = m['url']
        cr = html.unescape(cr)
        while d.textlength(cr, font=f_c) > W - 8: cr = cr[:-2].rstrip() + '…'
        d.text((x, yy + H + 82), cr, font=f_c, fill=(105, 105, 118)); credits.append(dict(n=n, key=key, credit=cr, url=url)); n += 1
    y += -(-len(tiles) // COLS) * (H + CAP + G)
board.save('../../out/v9_holo_board.jpg', quality=90); json.dump(credits, open('board.json', 'w'), indent=1, ensure_ascii=False); print(board.size)
