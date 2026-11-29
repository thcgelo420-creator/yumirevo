"""The koi city behind workspaces 2, 3 and 4: the desk's own city, out of focus, one wall per scene.

Called by tools/assets.py for picks flagged `koi=<recipe>`. The plate is the koi city still
(assets/koi/city-v10.webp). The windows in front are see-through and blur it further, so the wall
itself is only softly out of focus. Night keeps the city's own colours, a little dimmed; Late is
darker and colder; Ice is a snow day: the city as slate shapes in white fog, with soft flakes.
Deterministic: same plate, same wall.
"""
from __future__ import annotations

import numpy as np
from PIL import Image, ImageFilter

KOI_W = 1600   # with the per-recipe quality below, a wall stays inside the 64 KB budget (tests/perf.spec.js)

RECIPES = {
    "night": dict(q=46),
    "late": dict(q=46),
    "ice": dict(q=44),
}

_LUM = np.array([.3, .59, .11], np.float32)


def _sat(a: np.ndarray, k: float) -> np.ndarray:
    l = a @ _LUM
    return l[..., None] + (a - l[..., None]) * k


def koiwall(raw: Image.Image, recipe: str) -> Image.Image:
    img = raw.convert("RGB")
    img = img.resize((KOI_W, round(img.height * KOI_W / img.width)), Image.Resampling.LANCZOS)
    a = np.asarray(img.filter(ImageFilter.GaussianBlur(5))).astype(np.float32) / 255
    h, w = a.shape[:2]
    if recipe == "night":
        out = _sat(a, .86) * .8
    elif recipe == "late":
        out = _sat(a, .7) * np.array([.52, .58, .66], np.float32)
    elif recipe == "ice":
        # a snow day: what was dark becomes slate, what was lit goes into the white of the fog
        l = np.clip((a @ _LUM) * 1.5, 0, 1)
        t = (l * l * (3 - 2 * l))[..., None]
        slate, white = np.array([.47, .53, .54], np.float32), np.array([.93, .95, .94], np.float32)
        out = slate + (white - slate) * t
        y = np.linspace(0, 1, h, dtype=np.float32)[:, None, None]
        out = out + (white - out) * (.3 + .34 * (1 - y) ** 1.5)          # fog, thicker with height
        rng = np.random.default_rng(11)                                  # soft flakes, out of focus
        flakes = np.zeros((h, w), np.float32)
        for _ in range(170):
            fx, fy, r = rng.integers(0, w), rng.integers(0, h), rng.uniform(5, 16)
            y0, y1, x0, x1 = max(0, int(fy - 3 * r)), min(h, int(fy + 3 * r)), max(0, int(fx - 3 * r)), min(w, int(fx + 3 * r))
            yy, xx = np.mgrid[y0:y1, x0:x1]
            flakes[y0:y1, x0:x1] += np.exp(-((yy - fy) ** 2 + (xx - fx) ** 2) / (2 * r * r)) * rng.uniform(.08, .2)
        out = out + (1 - out) * np.clip(flakes, 0, .5)[..., None]
    else:
        raise ValueError(f"unknown koi wall recipe {recipe!r}")
    return Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))
