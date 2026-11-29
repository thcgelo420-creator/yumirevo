# The wallpaper of workspace 2: the koi city, out of focus and dimmed, in its own colours. The windows in front blur it further.   usage: python wall2.py [in.png] [out.jpg]
import sys, numpy as np
from PIL import Image, ImageFilter
src = sys.argv[1] if len(sys.argv) > 1 else '../../out/mimei-koi-city-v10-1920x1080.png'
out = sys.argv[2] if len(sys.argv) > 2 else 'wall2.jpg'
a = np.asarray(Image.open(src).convert('RGB').filter(ImageFilter.GaussianBlur(6))).astype(np.float32) / 255
l = a @ np.array([.3, .59, .11], np.float32); a = l[..., None] + (a - l[..., None]) * .86; a *= .8
a += np.random.default_rng(3).normal(0, .012, a.shape[:2]).astype(np.float32)[..., None]
Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(out, quality=84); print(out)
