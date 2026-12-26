# usage: python skyview.py   — every panorama in pano/ as OUR camera would see it (2.2 m up, looking up 33 degrees, 90 degrees wide), turned so its brightest thing (the moon)
# sits upper right where our moon is, and graded down to night the way the page would use it  -> view/<name>.jpg, and one sheet of them all (sheets/skyview.jpg)
import numpy as np, math, os, glob
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__)); os.chdir(here); os.makedirs('view', exist_ok=True)
W, H = 960, 540; rx = math.radians(123)
sx = (np.arange(W) + .5) / W * 2 - 1; sy = (1 - (np.arange(H) + .5) / H * 2) * 9 / 16; X, Y = np.meshgrid(sx, sy)
# camera space (x right, y up, -z forward) -> world (z up), as in app.js / plan6.py, without the 3 degree turn
dx = X; dy = Y * math.cos(rx) + math.sin(rx); dz = Y * math.sin(rx) - math.cos(rx); n = np.sqrt(dx * dx + dy * dy + dz * dz); dx, dy, dz = dx / n, dy / n, dz / n
el = np.arcsin(dz); az = np.arctan2(dx, dy)                         # az 0 = straight up the street, + = to the right
def view(f, grade=True):
    p = np.asarray(Image.open(f).convert('RGB'), np.float32) / 255.; h, w = p.shape[:2]
    lum = p[:h // 2].mean(-1); k = np.unravel_index(np.argmax(np.asarray(Image.fromarray((lum * 255).astype(np.uint8)).resize((w // 8, h // 16))).astype(np.float32)), (h // 16, w // 8))
    maz = (k[1] + .5) / (w // 8) * 2 * math.pi - math.pi; yaw = maz - math.radians(34)                              # the moon 34 degrees right of centre
    u = ((az + yaw) / (2 * math.pi) + .5) % 1 * w; v = np.clip((.5 - el / math.pi) * h, 0, h - 1.001)
    u0 = np.floor(u).astype(int) % w; u1 = (u0 + 1) % w; v0 = np.floor(v).astype(int); v1 = np.minimum(v0 + 1, h - 1); fu = (u - np.floor(u))[..., None]; fv = (v - v0)[..., None]
    c = (p[v0, u0] * (1 - fu) + p[v0, u1] * fu) * (1 - fv) + (p[v1, u0] * (1 - fu) + p[v1, u1] * fu) * fv
    if grade:                                                                                                    # down to night: darker, more contrast, colder; what is bright (moon, lit cloud edges) stays bright
        l = c ** 2.2; g = l.mean(-1, keepdims=True); hi = float(np.percentile(g, 97)); lo = float(np.percentile(g, 3)); t = np.clip((g - lo * .6) / max(hi - lo * .6, 1e-4), 0, 4)
        l = l / np.maximum(g, 1e-5) * (t ** 1.7 * .2 + .004) * np.array([.72, .95, 1.22], np.float32); c = np.clip(l, 0, 1) ** (1 / 2.2)
    return Image.fromarray((np.clip(c, 0, 1) * 255).astype(np.uint8))
KEEP = ('ph_kloppenheim_07_puresky', 'acg_EveningSkyHDRI026A', 'acg_EveningSkyHDRI043A', 'acg_NightSkyHDRI005', 'ph_moonlit_golf', 'ph_qwantani_moon_noon_puresky', 'ph_kloppenheim_04', 'ph_kloppenheim_02_puresky')
fs = [f for f in sorted(glob.glob('pano/*')) if os.path.splitext(os.path.basename(f))[0] in KEEP]; font = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 18); C = 4; S = (384, 216)
sheet = Image.new('RGB', (C * (S[0] + 5) + 5, -(-len(fs) // C) * (S[1] + 5) + 5), (18, 18, 22)); d = ImageDraw.Draw(sheet)
for i, f in enumerate(fs):
    name = os.path.splitext(os.path.basename(f))[0]; im = view(f); im.save(f'view/{name}.jpg', quality=92); x = 5 + (i % C) * (S[0] + 5); y = 5 + (i // C) * (S[1] + 5)
    sheet.paste(im.resize(S, Image.LANCZOS), (x, y)); d.rectangle([x, y, x + 250, y + 22], fill=(0, 0, 0)); d.text((x + 3, y + 1), name, font=font, fill=(255, 230, 80))
sheet.save('sheets/skyview.jpg', quality=88); print(sheet.size, len(fs))
