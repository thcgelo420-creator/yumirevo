# The wallpaper of workspaces 2-4: the koi city, out of focus, in its own colours. The windows in front blur it further.   usage: python wall2.py   -> wall2.jpg (night), wall2_late.jpg, wall2_ice.jpg
import numpy as np
from PIL import Image, ImageFilter
src = '../../out/mimei-koi-city-v10-1920x1080.png'
a0 = np.asarray(Image.open(src).convert('RGB').filter(ImageFilter.GaussianBlur(6))).astype(np.float32) / 255
g = np.random.default_rng(3).normal(0, .012, a0.shape[:2]).astype(np.float32)[..., None]
def sat(a, k): l = a @ np.array([.3, .59, .11], np.float32); return l[..., None] + (a - l[..., None]) * k
def save(a, out): Image.fromarray((np.clip(a + g, 0, 1) * 255).astype(np.uint8)).save(out, quality=84); print(out)
save(sat(a0, .86) * .8, 'wall2.jpg')                                                              # night
save(sat(a0, .7) * np.array([.52, .58, .66], np.float32), 'wall2_late.jpg')                       # late: darker and colder
save(.66 + .32 * sat(a0, .55) * np.array([.96, 1.0, .98], np.float32), 'wall2_ice.jpg')           # ice: a pale fog day; the snowy city itself is a later round
