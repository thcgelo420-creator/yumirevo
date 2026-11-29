# usage: python chk.py name key key ...   — lays full/<key>.jpg out large (3 x 2 per sheet) on sheets/chk_<name>_<i>.jpg, to judge a picture before it goes on the board
import os, sys
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here)
name, keys = sys.argv[1], sys.argv[2:]; C, R, W, H, P = 3, 2, 516, 500, 6; font = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 24)
for s in range(0, len(keys), C * R):
    sheet = Image.new('RGB', (C * (W + P) + P, R * (H + P) + P), (18, 18, 22)); d = ImageDraw.Draw(sheet)
    for i, k in enumerate(keys[s:s + C * R]):
        im = Image.open(f'full/{k}.jpg').convert('RGB'); sz = im.size; im.thumbnail((W, H)); x = P + (i % C) * (W + P); y = P + (i // C) * (H + P)
        sheet.paste(im, (x + (W - im.width) // 2, y + (H - im.height) // 2)); d.rectangle([x, y, x + 190, y + 28], fill=(0, 0, 0)); d.text((x + 4, y + 1), f'{k}  {sz[0]}x{sz[1]}', font=font, fill=(255, 230, 80))
    f = f'sheets/chk_{name}_{s // (C * R) + 1}.jpg'; sheet.save(f, quality=86); print(f)
