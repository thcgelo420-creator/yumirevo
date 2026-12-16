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
    assets/city/stage.avif    the city without its sharks, their light and its traffic: what the films are laid over
    assets/city/traffic.mp4   what moves, as two films that loop: the traffic (one period of it), and the sharks
    assets/city/sharks.mp4    swimming round the city with their light on the roofs and streets (one round). Each
                              frame is two pictures, one above the other: `dim`, which the page multiplies what
                              lies under it by, and `add`, which the page lays over that as light (the traffic's
                              is added, the sharks' laid with the screen blend: motion.json says which). The
                              stage under the traffic's layers under the sharks' is the city at that moment;
                              the first moment is city.avif
    src/data/city.js          where each unit's window and its two lights lie, and how the films are laid out

Run it again after the city changes:

    python3 tools/citydesk.py --kit ../koi-kit

--kit       the koi-kit folder
--base      the city the units' lights were rendered over, in the kit (out/kit_city17_B3.png). It is also the
            picture when there is no film
--comps     the folder with cNN.png / wNN.png, in the kit: the city with unit NN lit cold / warm
            (koi-kit/unitcomps.sh makes them)                         (out/units17)
--units     where the windows lie, in the kit (koi-kit/units.py)      (passes/um_units.json)
--motion    the folder with what moves, in the kit (koi-kit/motion.py makes it): still.png (the first moment:
            it becomes the picture), stage.avif, traffic.mp4, sharks.mp4, motion.json and some moments as
            they were rendered (check_NNNN.png), which the films are held against     (out/motion18)
--verify    a picture of the city with several units lit, rendered whole, and --state its units
            (c = cold, w = warm, - = dark, one letter per unit): says how far the page's sum is from it
            (with a film the stored picture has other traffic than --base, so only the first line counts)
"""
import argparse
import json
import shutil
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "city"
DATA = ROOT / "src" / "data" / "city.js"
BUDGET_PICTURE = 700 * 1024
BUDGET_LIGHTS = 150 * 1024
BUDGET_STAGE = 800 * 1024
BUDGET_FILMS = 28 * 1024 * 1024  # both together; fetched after the picture is up, and only where something may move
FILMS = ("traffic", "sharks")  # in the order the page lays them over the stage: a shark hangs before the cars under it
EVERY = 16                 # the films are looked at every so many frames (the moments kept as rendered are among them)
FLOOR, PAD, GAP = 3, 8, 8  # a light is cut where it changes the picture by at least FLOOR of 255, plus PAD pixels over which it fades
                           # to nothing (no edge to see); GAP pixels of black lie between two lights on the sheet


def rgb(p: Path) -> np.ndarray:
    with Image.open(p) as im:
        return np.asarray(im.convert("RGB")).astype(np.int16)


def stored(film: Path, w: int, rows: int, every: int):
    """Every `every`-th frame of the film as a browser shows it: (its number, rows x w x 3)."""
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", str(film), "-vf", f"select=not(mod(n\\,{every})),scale=in_color_matrix=bt709:in_range=tv:out_range=pc:flags=bicubic+accurate_rnd+full_chroma_int",
                          "-fps_mode", "passthrough", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    n = 0
    while len(raw := p.stdout.read(w * rows * 3)) == w * rows * 3:
        yield n, np.frombuffer(raw, np.uint8).reshape(rows, w, 3)
        n += every
    p.wait()


def laid(under: np.ndarray, lay: np.ndarray, h: int, gap: int, add: str) -> np.ndarray:
    """What the page makes of `under` (0..255) beneath a film's frame: times `dim`, then `add` over it (`lighter` or `screen`)."""
    p = under * lay[:h] / 255
    return p + lay[h + gap:] * (255 - p) / 255 if add == "screen" else np.minimum(p + lay[h + gap:], 255)


def quiet(touched: np.ndarray, size: int = 120, step: int = 20, edge: int = 12, far: int = 120):
    """A block of the picture the film never touches, with the least going on round it: [x, y, width, height]."""
    h, w = touched.shape
    ii = np.pad(touched.astype(np.int64).cumsum(0).cumsum(1), ((1, 0), (1, 0)))

    def count(x, y, grow):
        x0, y0, x1, y1 = max(x - grow, 0), max(y - grow, 0), min(x + size + grow, w), min(y + size + grow, h)
        return ii[y1, x1] - ii[y0, x1] - ii[y1, x0] + ii[y0, x0]

    free = [(count(x, y, far), [x, y, size, size]) for y in range(edge, h - size - edge, step) for x in range(edge, w - size - edge, step) if count(x, y, edge) == 0]
    return min(free)[1] if free else None


def motion(src: Path, w: int, h: int):
    """Bring in what moves. Returns the lines for city.js and what is wrong."""
    meta = json.loads((src / "motion.json").read_text())
    assert meta["res"] == [w, h], f"the films were made for {meta['res']}, the picture is {w} x {h}"
    fps, gap, films, adds, problems = meta["fps"], meta["gap"], meta["films"], meta["add"], []
    for name in ["stage.avif"] + [f"{k}.mp4" for k in FILMS]:   # as they are: the films were made against this very stage
        shutil.copyfile(src / name, OUT / name)
    stage, size = (OUT / "stage.avif").stat().st_size, {k: (OUT / f"{k}.mp4").stat().st_size for k in FILMS}
    print("what moves: " + ", ".join(f"{k} {films[k]} frames ({films[k] / fps:.0f} s) {size[k] / 1024 / 1024:.1f} MB" for k in FILMS) + f" | {fps} frames a second | stage {stage / 1024:.0f} KB")
    if stage > BUDGET_STAGE:
        problems.append(f"the stage is over {BUDGET_STAGE // 1024} KB")
    if sum(size.values()) > BUDGET_FILMS:
        problems.append(f"the films are over {BUDGET_FILMS // 1024 // 1024} MB")
    # what the page will show (the stage as stored under each film's layers) against that moment as rendered,
    # and where no film ever touches the picture
    assert shutil.which("ffmpeg"), "ffmpeg is needed to hold the films against the frames as rendered"
    under, touched, moments, kept = rgb(OUT / "stage.avif").astype(np.float64), np.zeros((h, w), bool), [0] + meta["checks"], {}
    first, last = FILMS
    for f, lay in stored(OUT / f"{first}.mp4", w, 2 * h + gap, EVERY):
        touched |= (lay[:h].min(-1) < 250) | (lay[h + gap:].max(-1) > 5)
        if f in {m % films[first] for m in moments}:
            kept[f] = lay.copy()
    seen = 0
    for f, lay in stored(OUT / f"{last}.mp4", w, 2 * h + gap, EVERY):
        seen += 1
        touched |= (lay[:h].min(-1) < 250) | (lay[h + gap:].max(-1) > 5)
        if f in moments:
            page = laid(laid(under, kept[f % films[first]].astype(np.float64), h, gap, adds[first]), lay.astype(np.float64), h, gap, adds[last])
            e = np.abs(page - rgb(src / ("still.png" if f == 0 else f"check_{f:04d}.png"))).max(-1)
            print(f"  frame {f:4d}: the page against the moment as rendered: mean {e.mean():.2f} of 255, 99.9th percentile {np.percentile(e, 99.9):.0f}, most {e.max():.0f}"
                  f" | {100 * (e > 12).mean():.2f} % of the picture off by more than 12")
            if np.percentile(e, 99.9) > 48:
                problems.append(f"frame {f}: the page is far from the moment as rendered")
    if seen != -(-films[last] // EVERY):
        problems.append(f"{seen} frames of the {last}' film could be read where {-(-films[last] // EVERY)} were looked for")
    block = quiet(touched)
    print(f"  the films touch {100 * touched.mean():.0f} % of the picture (every {EVERY}th frame looked at) | a block they never come near: {block}")
    if not block:
        problems.append("the films leave no block of the picture alone (the tests hold one against the still)")
    js = [
        "  /* What moves: the traffic, and the sharks swimming round the city with their light on the roofs and streets. stage: the city without them.",
        "     films: laid over the stage in this order, each a loop of its own length, `fps` frames a second (type: what the browser is asked before",
        "     they are fetched). A frame is two pictures, one above the other: `dim` (what lies under it is multiplied by it) and, `gap` rows further",
        "     down, `add` (laid over that as light, with the blend the film names: `lighter` adds it, `screen` adds less the brighter it is there",
        "     already, which is what a shark's light does on the traffic). The first frame of both is the picture.",
        "     quiet: a block of the picture no film ever touches, [x, y, width, height]: the tests hold it against the still. */",
        f"  motion: {{ stage: 'assets/city/stage.avif', films: [{', '.join(f"{{ src: 'assets/city/{k}.mp4', add: '{adds[k]}' }}" for k in FILMS)}], type: '{meta['type']}', fps: {fps}, gap: {gap}, quiet: {json.dumps(block)} }},",
    ]
    return js, problems


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--kit", required=True)
    ap.add_argument("--base", default="out/kit_city17_B3.png")
    ap.add_argument("--comps", default="out/units17")
    ap.add_argument("--units", default="passes/um_units.json")
    ap.add_argument("--quality", type=int, default=90, help="of the AVIF picture")
    ap.add_argument("--motion", default="out/motion18")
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
    moves = (kit / a.motion / "motion.json").exists()
    with Image.open(kit / a.motion / "still.png" if moves else kit / a.base) as im:
        still = im.convert("RGB")
    assert still.size == (w, h), f"the first moment is {still.size}, the picture {w} x {h}"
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
    js += ["  ],"]
    problems = []
    if moves:
        lines, problems = motion(kit / a.motion, w, h)
        js += lines
    else:
        print(f"no films in {kit / a.motion}: the city stays still")
    js += ["};", ""]
    DATA.write_text("\n".join(js))

    pic, alt, lights = (OUT / "city.avif").stat().st_size, (OUT / "city.webp").stat().st_size, (OUT / "lights.webp").stat().st_size
    print(f"city desk: picture {w} x {h}, {pic / 1024:.0f} KB (as WebP {alt / 1024:.0f} KB) | lights {sheet.shape[1]} x {sheet.shape[0]}, {lights / 1024:.0f} KB, "
          f"{len(cuts)} cuts, the largest {max(c['px'].shape[1] for c in cuts)} x {max(c['px'].shape[0] for c in cuts)} | {DATA.relative_to(ROOT)}")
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
