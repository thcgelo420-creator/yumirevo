# The ground of workspace 2: the koi city as a late-90s night photograph. Out of focus, the lights dragged sideways as if shot from a moving train,
# cross-processed toward sea green, grain, a dark edge.   usage: python wall.py [in.png] [out.jpg]
import sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ni
src = sys.argv[1] if len(sys.argv) > 1 else '../../out/mimei-koi-city-v10-1920x1080.png'
out = sys.argv[2] if len(sys.argv) > 2 else 'wall.jpg'
im = Image.open(src).convert('RGB'); W, H = im.size
a = np.asarray(im.filter(ImageFilter.GaussianBlur(5.5))).astype(np.float32) / 255
hi = np.clip(a - .42, 0, 1)                                                  # the lights: dragged sideways, a little upward
drag = ni.gaussian_filter(hi, (4, 85, 0))                                    # (a soft drag: a box filter left a double image)
a = a * .7 + drag * 2.1
l = a @ np.array([.3, .59, .11], np.float32)                                 # cross-process: pull the colour back, then tint shadows sea green and the lights pale
a = l[..., None] + (a - l[..., None]) * .66
sh = np.array([.035, .085, .075], np.float32); md = np.array([.42, .6, .55], np.float32); hl = np.array([.93, .98, .9], np.float32)
t = np.clip(l, 0, 1)[..., None]; tone = np.where(t < .5, sh + (md - sh) * (t / .5), md + (hl - md) * ((t - .5) / .5))
a = a * .58 + tone * .42
a *= .9                                                                       # darker: text will sit on glass over it
y, x = np.mgrid[0:H, 0:W].astype(np.float32); r = np.hypot((x / W - .5) * 1.15, y / H - .5); a *= (1 - .55 * np.clip(r - .28, 0, 1) ** 1.5 * 2.2)[..., None]
rng = np.random.default_rng(7); g = ni.gaussian_filter(rng.normal(0, 1, (H, W)).astype(np.float32), .7); a += g[..., None] * .03 * (.4 + 1.2 * np.clip(l, 0, 1))[..., None]
Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(out, quality=84); print(out, W, H)
