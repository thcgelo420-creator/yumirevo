# usage: python duel.py   — the picture cards for the elimination rounds between the user's six picks (../../out/v9_duel_<n>.jpg): two reference pictures side by side, each with a line on how it would sit in our scene
import os
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
# key: (picture, name, how it would sit in our scene, (ax, ay) part to keep, zoom)
C = {
    'rays': ('564_1', 'Rays', 'Three to five pale rays gliding slowly between the side towers at different depths. The page draws them like the koi, so they move and pass behind buildings.', (.6, .5), 1.),
    'shoal': ('624_3', 'Shoal', 'A ribbon of a few hundred small fish of light streaming past the side buildings. The page draws it like the koi, so it moves and passes behind buildings.', (.5, .3), 1.),
    'willow': ('916_1', 'Willow of light', 'A large willow standing on a roof, its strands of cold light hanging down over the building\'s edge and glowing into the fog. It sways a little.', (.6, .25), 1.15),
    'kanji': ('173', 'Giant kanji', 'One character many floors tall on the face of a tall edge tower, built of glowing blocks in cold colours (no pink), mist round it.', (.5, .5), 1.),
    'mist': ('255', 'Picture on mist', 'A projector on a roof throws a pale picture onto a veil of mist between two buildings: streaky, see-through, the lamp glaring. No people: what it shows is open.', (.5, .45), 1.),
    'airship': ('91_4', 'Airship', 'One dark airship high between the towers, half lost in the fog, a few lamps and one small screen on its side. It drifts slowly.', (.5, .5), 1.),
}
ROUNDS = [(1, 'ROUND 1 OF 3   WHAT SWIMS WITH THE KOI', 'rays', 'shoal'), (2, 'ROUND 2 OF 3   A PIECE OF LIGHT ON THE BUILDINGS', 'willow', 'kanji'), (3, 'ROUND 3 OF 3   WHAT HANGS IN THE FOG', 'mist', 'airship')]
W, H, G = 1040, 640, 24
f_h = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 38); f_t = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 40, index=1); f_c = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 27)
def wrap(d, s, font, w):
    out, line = [], ''
    for word in s.split():
        if d.textlength(line + ' ' + word, font=font) > w and line: out.append(line); line = word
        else: line = (line + ' ' + word).strip()
    return out + [line]
for n, head, a, b in ROUNDS:
    card = Image.new('RGB', (2 * W + 3 * G, H + 330), (14, 14, 18)); d = ImageDraw.Draw(card); d.text((G, 22), head, font=f_h, fill=(235, 235, 240))
    for i, k in enumerate((a, b)):
        key, name, text, (ax, ay), zoom = C[k]; x = G + i * (W + G); y = 86
        im = Image.open(f'full/{key}.jpg').convert('RGB'); s = max(W / im.width, H / im.height) * zoom
        im = im.resize((round(im.width * s) + 1, round(im.height * s) + 1), Image.LANCZOS); l = round((im.width - W) * ax); tp = round((im.height - H) * ay)
        card.paste(im.crop((l, tp, l + W, tp + H)), (x, y))
        d.text((x, y + H + 14), name, font=f_t, fill=(255, 225, 70))
        for j, line in enumerate(wrap(d, 'In our scene: ' + text, f_c, W)[:4]): d.text((x, y + H + 70 + j * 34), line, font=f_c, fill=(185, 185, 195))
    card.save(f'../../out/v9_duel_{n}.jpg', quality=90); print(n, card.size)
