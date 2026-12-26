# usage: python plan6.py out.jpg   — draws the planned V6 volumes as wire boxes over the far layer, to check what they cover before building anything
# volumes: (name, x, y, w, d, rz_deg, z0, z1, colour) boxes, or ('name', x, y, R, None, 0, z0, z1, colour) cylinders
import sys, math, numpy as np
from PIL import Image, ImageDraw
OVER = 1.2
def cam():
    rx = math.radians(123); rz = math.radians(-3)
    Rx = np.array([[1, 0, 0], [0, math.cos(rx), -math.sin(rx)], [0, math.sin(rx), math.cos(rx)]]); Rz = np.array([[math.cos(rz), -math.sin(rz), 0], [math.sin(rz), math.cos(rz), 0], [0, 0, 1]])
    return Rz @ Rx
M = cam()
def P(p, W, H):
    v = M.T @ (np.array(p, float) - np.array([0, 0, 2.2]))
    if v[2] > -.5: return None
    return (W / 2 + v[0] / -v[2] / OVER * W / 2, H / 2 - v[1] / -v[2] / OVER * W / 2)
def seg(d, a, b, W, H, col, wd=2):
    A = P(a, W, H); B = P(b, W, H)
    if A and B: d.line([A, B], fill=col, width=wd)
def hull(pts):
    pts = sorted(set(pts))
    if len(pts) < 3: return pts
    cr = lambda o, a, b: (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    lo, up = [], []
    for q in pts:
        while len(lo) >= 2 and cr(lo[-2], lo[-1], q) <= 0: lo.pop()
        lo.append(q)
    for q in reversed(pts):
        while len(up) >= 2 and cr(up[-2], up[-1], q) <= 0: up.pop()
        up.append(q)
    return lo[:-1] + up[:-1]
def draw(vols, src, out):
    im = Image.open(src).convert('RGB').point(lambda v: v * .8); W, H = im.size
    for name, x, y, w, dd, rz, z0, z1, col in sorted(vols, key=lambda v: -math.hypot(v[1], v[2])):
        if dd is None: base = [(x + w * math.cos(a), y + w * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 25)]
        else:
            c, s = math.cos(math.radians(rz)), math.sin(math.radians(rz))
            base = [(x + c * px - s * py, y + s * px + c * py) for px, py in ((-w / 2, -dd / 2), (w / 2, -dd / 2), (w / 2, dd / 2), (-w / 2, dd / 2))]
        pts = [q for q in (P((*a, z), W, H) for a in base for z in np.linspace(z0, z1, 12)) if q]
        if len(pts) < 3: continue
        ov = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov); h = hull([(round(a), round(b)) for a, b in pts])
        d.polygon(h, fill=col + (60,), outline=col + (255,)); d.line(h + h[:1], fill=col + (255,), width=4)
        im = Image.alpha_composite(im.convert('RGBA'), ov).convert('RGB'); d = ImageDraw.Draw(im)
        t = P((x, y, z1), W, H) or (0, 0); d.text((min(max(t[0] - 30, 200), W - 300), min(max(t[1] + 10, 130), H - 150)), name, fill=(255, 255, 255))
    d = ImageDraw.Draw(im); fw, fh = W / OVER, H / OVER; d.rectangle([(W - fw) / 2, (H - fh) / 2, (W + fw) / 2, (H + fh) / 2], outline=(255, 255, 255), width=3)
    im.crop((int((W - fw) / 2), int((H - fh) / 2), int((W + fw) / 2), int((H + fh) / 2))).resize((1536, 864)).save(out, quality=88)
if __name__ == '__main__':
    import plan6v; draw(plan6v.VOLS, plan6v.SRC, sys.argv[1])
