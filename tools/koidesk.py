#!/usr/bin/env python3
"""Copy the koi city (the desk's live scene) from koi-city/web into assets/koi/scene.

The scene is made and checked in koi-city/ (its own notes: koi-city/STATE.md). The site only loads what this
tool copies: the bundle and the V10 layers. Run it again after the scene changes:

    python3 tools/koidesk.py
"""
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "koi-city" / "web"
OUT = ROOT / "assets" / "koi" / "scene"
SKIP = {"moon.webp", "dancer.webp"}  # not loaded by the V10 scene (tone 3, v10)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    files = [SRC / "app.bundle.js"] + sorted(p for p in (SRC / "assets_v10").iterdir() if p.is_file() and p.name not in SKIP)
    total = 0
    for p in files:
        shutil.copyfile(p, OUT / p.name)
        total += p.stat().st_size
    keep = {p.name for p in files}
    for old in OUT.iterdir():
        if old.name not in keep:
            old.unlink()
    print(f"koi desk: {len(files)} files, {total / 1e6:.2f} MB -> {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
