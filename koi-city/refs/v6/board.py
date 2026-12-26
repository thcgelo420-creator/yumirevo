# usage: python board.py   — lays the chosen reference pictures out as one numbered board, ../../out/v6_board.jpg
import json, os
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
meta = json.load(open('meta.json')); proj = json.load(open('projects.json')); by = {m['n']: h for h, m in meta.items() if 'n' in m}
SIDES = [
    ('270_1', 'One kit, many outlines', 'Same materials on every tower, but each has its own silhouette; gardens cut into the sides.'),
    ('229_3', 'Stacked megablocks', 'Huge volumes piled on each other, one bold colour panel per building.'),
    ('42_1', 'Each its own shape, one screen each', 'Round, square and stepped towers side by side; every one carries a single framed screen.'),
    ('76_1', 'Lived-in terraces', 'Floors stacked like a hillside: plants, pipes, awnings, many small lights.'),
    ('109_2', 'Bright stacked colour', 'Pink and blue floors piled unevenly, screens set into the wall, cables everywhere.'),
    ('186_3', 'Heavy block, small framed screens', 'Dark stepped mass in fog; the screens are small objects bolted on, not wallpaper.'),
    ('216_1', 'Looking up at lived-in towers', 'Our camera angle. Windows lit in different colours, balconies and boxes on the walls (minus the signs).'),
    ('89_1', 'Dark towers, warm windows', 'Thousands of small warm lights, a few portrait screens in frames, one cold light strip.'),
    ('114_1', 'Small stacked towers', 'Short towers of mismatched floors, light bands on the edges, equipment on every roof.'),
    ('240_1', 'Angular blocks with light bands', 'Hard-edged volumes with cyan and yellow lines of light (minus the bridge).'),
]
BACK = [
    ('16_1', 'Dark mass, sparse lights', 'Blade Runner 2049: the city is one dark body in rain haze with scattered points of light.'),
    ('123_2', 'Layers fading into fog', 'Towers in clear depth steps, each layer paler than the one in front.'),
    ('176_1', 'Giant spires, almost no light', 'Enormous shapes that vanish upward into fog; two or three tiny lights.'),
    ('177_4', 'Low haze, far spires', 'A low carpet of small blocks with few lights, thin towers far away.'),
    ('214_1', 'Blue silhouettes, pin-point lights', 'Flat blue outlines stacked in depth, lights only as fine dots.'),
]
W, H, G, CAP, COLS = 560, 350, 18, 104, 5
f_h = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 34); f_t = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 22, index=1)
f_c = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 17); f_n = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 30, index=1)
def wrap(d, s, font, w):
    out, line = [], ''
    for word in s.split():
        if d.textlength(line + ' ' + word, font=font) > w and line: out.append(line); line = word
        else: line = (line + ' ' + word).strip()
    return out + [line]
rows = -(-len(SIDES) // COLS) + -(-len(BACK) // COLS)
board = Image.new('RGB', (COLS * (W + G) + G, rows * (H + CAP + G) + 2 * 70 + G), (14, 14, 18)); d = ImageDraw.Draw(board)
y = G; n = 1
for head, tiles in (('SIDE BUILDINGS: a family, each one different', SIDES), ('BACKGROUND: quiet shapes in fog', BACK)):
    d.text((G, y + 14), head, font=f_h, fill=(235, 235, 240)); y += 70
    for k, (key, title, text) in enumerate(tiles):
        x = G + (k % COLS) * (W + G); yy = y + (k // COLS) * (H + CAP + G)
        im = Image.open(f'full/{key}.jpg').convert('RGB'); s = max(W / im.width, H / im.height)
        im = im.resize((round(im.width * s) + 1, round(im.height * s) + 1), Image.LANCZOS); l = (im.width - W) // 2; t = (im.height - H) // 2
        board.paste(im.crop((l, t, l + W, t + H)), (x, yy))
        d.rectangle([x, yy, x + 52, yy + 42], fill=(0, 0, 0)); d.text((x + 9, yy + 4), str(n), font=f_n, fill=(255, 225, 70))
        d.text((x, yy + H + 8), title, font=f_t, fill=(240, 240, 245))
        for i, line in enumerate(wrap(d, text, f_c, W)[:2]): d.text((x, yy + H + 38 + i * 21), line, font=f_c, fill=(170, 170, 180))
        pr = proj[by[int(key.split('_')[0])]]; d.text((x, yy + H + 82), f"{pr['artist']}: {pr['title']}"[:70], font=f_c, fill=(105, 105, 118))
        n += 1
    y += -(-len(tiles) // COLS) * (H + CAP + G)
board.save('../../out/v6_board.jpg', quality=90); print(board.size)
