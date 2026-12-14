#!/usr/bin/env python3
"""Bring the desk's city into the site: the picture, and the light of each unit's window.

The city is made and checked in the koi-kit project (its own notes: koi-kit/STATE.md), which is not part
of this repository. The site only loads what this tool writes:

    assets/city/city.avif     the picture (1920 x 1080), with its colours at full resolution
    assets/city/city.webp     the same picture for a browser that cannot read AVIF
    assets/city/lights.webp   one sheet with every unit's light twice: cold (a finished unit) and warm (the
                              unit you are in). Each is cut from the city rendered with that one window lit,
                              stored so that laying it over the picture with the "screen" blend gives that
                              render back, haze and glow included. (Screen, not plain adding: where several
                              lights meet, plain adding was up to 54 of 255 too bright against the city
                              rendered with all of them lit; screen stays within 18.)
    src/data/city.js          where each unit's window and its two lights lie

Run it again after the city changes:

    python3 tools/citydesk.py --kit ../koi-kit

--kit       the koi-kit folder
--base      the picture, in the kit                                   (out/kit_city17_B3.png)
--comps     the folder with cNN.png / wNN.png, in the kit: the city with unit NN lit cold / warm
            (koi-kit/unitcomps.sh makes them)                         (out/units17)
--units     where the windows lie, in the kit (koi-kit/units.py)      (passes/um_units.json)
--verify    a picture of the city with several units lit, rendered whole, and --state its units
            (c = cold, w = warm, - = dark, one letter per unit): says how far the page's sum is from it
"""
import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "city"
DATA = ROOT / "src" / "data" / "city.js"
BUDGET_PICTURE = 700 * 1024
BUDGET_LIGHTS = 150 * 1024
FLOOR, PAD, GAP = 3, 8, 8  # a light is cut where it changes the picture by at least FLOOR of 255, plus PAD pixels over which it fades
                           # to nothing (no edge to see); GAP pixels of black lie between two lights on the sheet


def rgb(p: Path) -> np.ndarray:
    with Image.open(p) as im:
        return np.asarray(im.convert("RGB")).astype(np.int16)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--kit", required=True)
    ap.add_argument("--base", default="out/kit_city17_B3.png")
    ap.add_argument("--comps", default="out/units17")
    ap.add_argument("--units", default="passes/um_units.json")
    ap.add_argument("--quality", type=int, default=90, help="of the AVIF picture")
    ap.add_argument("--verify")
    ap.add_argument("--state", default="")
    a = ap.parse_args()
    kit = Path(a.kit).resolve()
    base = rgb(kit / a.base)
    h, w = base.shape[:2]
    geo = json.loads((kit / a.units).read_text())
    assert geo["res"] == [w, h], f"the windows were measured on {geo['res']}, the picture is {w} x {h}"
    n = len(geo["quads"])

    OUT.mkdir(parents=True, exist_ok=True)
    still = Image.fromarray(base.astype(np.uint8))
    still.save(OUT / "city.avif", "AVIF", quality=a.quality, speed=4, subsampling="4:4:4")
    still.save(OUT / "city.webp", "WEBP", quality=94, method=6, use_sharp_yuv=True)

    # each light: what "screen" needs to turn the picture into the city with that window lit, cut to where it shows
    cuts = []
    for i in range(n):
        for kind, tag in (("cold", "c"), ("warm", "w")):
            lit = rgb(kit / a.comps / f"{tag}{i:02d}.png")
            d = np.clip(np.round(255 * (1 - (255 - lit) / np.maximum(255 - base, 1))), 0, 255).astype(np.uint8)
            d[(lit - base).max(-1) < 2] = 0
            ys, xs = np.nonzero((lit - base).max(-1) >= FLOOR)
            assert len(xs), f"unit {i + 1} {kind}: no light"
            x0, x1 = max(0, xs.min() - PAD), min(w, xs.max() + 1 + PAD)
            y0, y1 = max(0, ys.min() - PAD), min(h, ys.max() + 1 + PAD)
            px = d[y0:y1, x0:x1].astype(np.float32)
            fy = np.minimum(np.minimum(np.arange(y1 - y0), np.arange(y1 - y0)[::-1]) / PAD, 1)[:, None, None]
            fx = np.minimum(np.minimum(np.arange(x1 - x0), np.arange(x1 - x0)[::-1]) / PAD, 1)[None, :, None]
            cuts.append(dict(unit=i, kind=kind, x=int(x0), y=int(y0), px=np.round(px * fy * fx).astype(np.uint8)))

    # one sheet, shelf by shelf
    sheet_w = 1024
    x = y = shelf = 0
    for c in sorted(cuts, key=lambda c: -c["px"].shape[0]):
        ch, cw = c["px"].shape[:2]
        if x + cw > sheet_w:
            x, y, shelf = 0, y + shelf + GAP, 0
        c["sx"], c["sy"] = x, y
        x += cw + GAP
        shelf = max(shelf, ch)
    sheet = np.zeros((y + shelf, sheet_w, 3), np.uint8)
    for c in cuts:
        ch, cw = c["px"].shape[:2]
        sheet[c["sy"]:c["sy"] + ch, c["sx"]:c["sx"] + cw] = c["px"]
    Image.fromarray(sheet).save(OUT / "lights.webp", "WEBP", quality=96, method=6, use_sharp_yuv=True)

    units = []
    for i in range(n):
        u = dict(quad=geo["quads"][i])
        for c in cuts:
            if c["unit"] == i:
                ch, cw = c["px"].shape[:2]
                u[c["kind"]] = [c["sx"], c["sy"], cw, ch, c["x"], c["y"]]
        units.append(u)
    js = [
        "/* Generated by tools/citydesk.py from the koi-kit project. Do not edit: run the tool again.",
        "   The desk's city (desk/city.js): the picture (alt: for a browser that cannot read AVIF), and each unit's window on it.",
        "   quad: the window's four corners in the picture's pixels (top left, top right, bottom right, bottom left).",
        "   cold, warm: that window's light on the sheet: [sheet x, sheet y, width, height, picture x, picture y]. */",
        "export const CITY = {",
        f"  w: {w}, h: {h},",
        "  src: 'assets/city/city.avif',",
        "  alt: 'assets/city/city.webp',",
        "  lights: 'assets/city/lights.webp',",
        "  units: [",
    ]
    js += [f"    {json.dumps(u, separators=(', ', ': '))}," for u in units]
    js += ["  ],", "};", ""]
    DATA.write_text("\n".join(js))

    pic, alt, lights = (OUT / "city.avif").stat().st_size, (OUT / "city.webp").stat().st_size, (OUT / "lights.webp").stat().st_size
    print(f"city desk: picture {w} x {h}, {pic / 1024:.0f} KB (as WebP {alt / 1024:.0f} KB) | lights {sheet.shape[1]} x {sheet.shape[0]}, {lights / 1024:.0f} KB, "
          f"{len(cuts)} cuts, the largest {max(c['px'].shape[1] for c in cuts)} x {max(c['px'].shape[0] for c in cuts)} | {DATA.relative_to(ROOT)}")
    problems = []
    if max(pic, alt) > BUDGET_PICTURE:
        problems.append(f"the picture is over {BUDGET_PICTURE // 1024} KB")
    if lights > BUDGET_LIGHTS:
        problems.append(f"the lights are over {BUDGET_LIGHTS // 1024} KB")

    # what the browser will show: the stored picture under the stored lights, against the city rendered with those units lit
    if a.verify:
        want = rgb(Path(a.verify))
        with Image.open(OUT / "lights.webp") as im:
            sh = np.asarray(im.convert("RGB")).astype(np.float64) / 255
        for name, src in (("the PNG under the lights", None), ("city.avif under the lights", "city.avif"), ("city.webp under the lights", "city.webp")):
            under = base if src is None else rgb(OUT / src)
            dark = 1 - under.astype(np.float64) / 255
            for i, s in enumerate(a.state):
                if s in "cw":
                    sx, sy, cw, ch, dx, dy = units[i]["cold" if s == "c" else "warm"]
                    dark[dy:dy + ch, dx:dx + cw] *= 1 - sh[sy:sy + ch, sx:sx + cw]
            e = np.abs(np.round(255 * (1 - dark)) - want).max(-1)
            print(f"verify {a.state}: {name}: largest difference {e.max():.0f} of 255, mean {e.mean():.2f}, pixels off by more than 8: {(e > 8).sum()}, by more than 16: {(e > 16).sum()}")
    for p in problems:
        print("PROBLEM:", p)
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main())
