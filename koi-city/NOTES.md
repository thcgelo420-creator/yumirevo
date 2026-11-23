# MIMEI koi city: where it stopped and how to run it

**What MIMEI is:** a site (the `yumirevo` repo) that teaches one programming language, Roblox Luau, dressed as a small Linux desktop. The course is 52 lessons, about 17 hours; nothing runs in the browser, you type every script into your own Roblox Studio. It has four workspaces: 1 the first screen, 2 the lessons, 3 the manual, 4 settings.

**What this folder is:** a standalone exploration for workspace 1 only, the first screen: a giant koi swimming through a 3D cyberpunk city, replacing the old crane-over-a-city view. Workspaces 2-4 stay as they are.
Nothing here has been put into the `yumirevo` site, and the site's `DESIGN.md` has not been touched. `HISTORY.md` is the long working log.

## Where it stopped

- **Centre: good (rated ~70%).** Round towers wrapped in water screens, pink rings, storm sky, fog, the koi. Built by `cyber.py` + `build.py`. Do not change it while the sides are open.
- **Sides (left/right buildings): not solved.** Three attempts, all rejected:

| Version | Sides | Verdict | Where |
|---|---|---|---|
| V2 | dark boxy apartment blocks | "too dark, blocky, no personality" | `v2/`, `out/mimei-koi-city-v2.*` |
| V3 | old Japanese street blocks, many neon signs, a bridge | ~10%: doesn't match the centre, too much Japanese, useless signs, bridge wrong | `v3/`, `out/mimei-koi-city-v3.*` |
| V4 | tall dark towers: a wall of coloured glass rooms (left), a black monolith with one water screen (right) | 0%: too generic, too tall, too dark, too plain, steals focus from the centre, doesn't belong | `sides.py`, `out/v4_a/b/c.jpg` |

- The scene on disk (`koi_city.blend`, and what `build.py` builds by default) is the **V4** state: rejected sides, good centre.
- **The three new side sketches (V5) are NOT built.** I stopped right after planning them. What exists:
  - the plan (below),
  - six wordless water textures made for them: `gen/ww_a.png ww_b.png ww_c.png` (wrap a round tower) and `gen/pad_a.png pad_b.png pad_c.png` (round undersides),
  - `proj.py`, a helper that tells you where a world point lands on screen (`python3 proj.py -19,30,30`), for planning heights.
  - There is no `sides5.py` yet.

## Next step

Build three quick side sketches, render each as a rough preview (`./t4.sh`, about 5 minutes on CPU), compare them side by side, and only do the long final render for the one that feels right.

Rules learned from the three rejections:
- Sides must be made of the centre's own things: round shapes, water screens, pink rings, lit glass.
- Keep them LOW and BRIGHT. The camera looks up 33 degrees with a wide lens, so anything tall near the camera leans in and covers the centre and the sky. A building 20 m to the side should stay under about 25 m.
- No words, no signs, no bridge, nothing Japanese-street. Keep the utility poles and wires.

The three sketches I was about to build:
1. **Siblings:** small round towers (radius 5-10 m, 15-35 m tall) in the centre's language: lit glass floors, one band of water screen, a pink ring, a roof garden. Two taller ones further back in the fog.
2. **Terraces:** low curved glass terraces stepping back from the street like a hillside, warm lit floors, a thin light line on every slab edge, trees on each step. Lots of open sky.
3. **Lily pads:** slim stems carrying wide round discs at different heights. Because the camera looks up, you see their undersides, which glow with moving water and have a pink rim, as if you stand at the bottom of the koi's pond. Low glass pavilions underneath.

How to add them: write `sides5.py` with a `build(sc,arg,M,C)` like `sides.py`, and call it from the `if V4:` line in `near.build()` (`near.py`). Name objects `L1_*`/`R1_*` (near layer) or `L2_*`/`R2_*` (middle layer); the name prefix decides the depth layer (`layer_of` in `build.py`).

## Your taste as it stands (use this when rewriting DESIGN.md)

Wanted:
- The first workspace is a place, not an interface: alive, interactive, never a still picture used as a background.
- Quiet, mystical, cinematic, huge in scale, with fog and real 3D depth and light.
- A giant glowing koi as the one astonishing thing.
- Cyberpunk through big screens and colour: round screen-wrapped towers, cold blue and pink, storm sky. Large wordless screens.
- References are mood, not blueprints. A unique touch is welcome (the water screens that ripple when the koi passes).
- Utility poles and wires stay. The name stays MIMEI.

Rejected:
- Anything that looks AI-made, or a generated picture standing in for 3D.
- Dark, blocky, generic or plain buildings; tall side buildings that pull the eye from the centre.
- Japanese street clutter, lots of Japanese text, many small neon signs, the bridge.
- The clock and the site's name written inside the scene.

## DESIGN.md: what to change in the site (NOT done)

The site's `DESIGN.md` still describes the old first screen: a view from a tower crane over a city, with an LED sign on the hook. I have not edited it, and nothing in the site was removed. Do it only once the city is approved, because the file is "the design contract" and the tests follow it.

Remove or rewrite:

| Where in DESIGN.md | What no longer fits |
|---|---|
| Title and section 1, last table row | "the quiet desk"; "the desk: a crane over a city at night, its sign naming your lesson" |
| Section 2, The one look | "no accent colour", "white and city blue", "the only warm light is the lamp": the koi city is saturated blue and pink. Decide whether this rule now covers only workspaces 2-4 |
| Section 2, The wall | the soft city behind workspaces 2-4 is cut from the crane pictures (`assets/crane/`, `assets/walls/`) |
| Section 4, The desk | all of it: the picture, the LED sign, the corner clock and weather word, the leap, the Night/Late/Ice scenes of the crane view |
| Section 7, Keyboard | the desk keys: left/right flip the sign, Enter opens it, `m` |
| Section 8, Performance | the desk budget (about 1 MB per scene). The koi page is about 3.8 MB of pictures plus a 0.5 MB script; it ran at about 2 frames a second on a machine with no graphics card and has not been measured on one with a card |
| Section 9, File map | `src/desk/*`, `assets/crane/`, `moodboard/v7-crane/` |
| Section 10, Tests | the `desk` spec and the desk's visual baselines |
| Section 11, Rules | rule 2 (no accent colour, "the desk is the crane picture"), rule 7 (the first screen is the crane, the sign, the corner clock), rule 8 (rain off by default: the koi city rains) |

Outside DESIGN.md, the same old look lives in `HANDOFF.md`, `moodboard/v7-crane/`, `moodboard/current/`, `vibe/` and `style-tiles/`. These are the old references you said to ignore; archive or delete them when the new look lands.

Keep as is: the lessons (the study, workspace 2) and the manual and settings (the cab, workspaces 3-4), sections 5 and 6, and the rules about content, no fake data and no build step.

Still to decide before DESIGN.md can be written (I did not guess these):
1. With the sign gone, how do you start or resume a lesson from the first screen?
2. Do the clock, "tonight" study time and the hidden menu stay on the first screen, or go?
3. The site has three scenes (Night, Late, Ice). The koi city exists only at night.
4. Does the blurred city behind workspaces 2-4 become the koi city too?
5. The koi page uses a bundled 3D library (Three.js); rule 1 says no build step.

## Run it locally

Needs: Blender 4.2 LTS, Python 3 with `numpy scipy pillow`, Node 18+ (only for the page tools). A graphics card makes everything far faster: in Blender set Preferences > System > Cycles Render Devices, and in `build.py` change `c.device='CPU'` to `'GPU'`.

**Just look at it**
- Open `out/mimei-koi-city-v3.html` or `-v2.html` in a browser (self-contained), or the `.mp4` clips.
- Open `koi_city.blend` in Blender and press F12 for the city without the koi (texture paths are relative, keep the file in this folder).

**Live page (the koi lives here, not in Blender)**
```
cd web
python3 -m http.server 8941
```
then open `http://localhost:8941/index.html` (V3), `?assets=assets_v2` (V2), or `?assets=assets_t4` (V4 rough preview). The mouse leans the view. `?film&t=33` shows a fixed moment.
After editing `web/app.js`: `npm install` once, then `npx esbuild app.js --bundle --format=esm --minify --outfile=app.bundle.js`.

**Rebuild the city from the scripts** (run in this folder; `blender` = your Blender 4.2)
```
blender -b --python build.py -- res=960x540 spp=48 exp=1.3 fog=.004 beams=0 out=out/test.png
```
Useful arguments: `sides=4` (default, V4 sides from `sides.py`) or `sides=3` (V3 street blocks); `save=koi_city.blend norender=1` writes the .blend without rendering.

**Rough page preview with the koi** (page server must be running, `npm install` done in `web/`)
```
BLENDER=/path/to/blender ./t4.sh my_preview 33
```
gives `out/my_preview.jpg`. `t4.sh` is a bash script (on Windows use Git Bash, or run its commands by hand). It renders the middle, near and wire layers at 1152x648 and reuses the existing far layer.

**Final quality** (about 45 min on 8 CPU cores)
```
blender -b --python build.py -- res=2304x1296 spp=160 exp=1.3 comp=0 fog=.004 beams=0 layers=mid,near,fg outdir=layers
blender -b --python build.py -- res=2304x1296 spp=1 exp=1.3 comp=0 fog=.004 beams=0 dataonly=1 layers=mid,near,fg outdir=layers_data
cp layers_data/*.npy layers/
python3 pack.py                      # -> web/assets (far layer is kept as is)
cd web
node shot.mjs "t=33" ../out/still.png
node clip.mjs "" ../out/clip 22 22 30
ffmpeg -framerate 30 -i ../out/clip/f%05d.jpg -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart ../out/clip.mp4
python3 single.py assets ../out/koi-city.html
```
Add `far` to `layers=` only if the centre changes. `shot.mjs` and `clip.mjs` start your installed Chrome (set `KOI_BROWSER=msedge` for Edge).

## What is in the folder

| Path | What |
|---|---|
| `build.py` | builds the whole scene and renders; centre towers, fog, sky, camera, depth layers |
| `cyber.py` | the round screen towers, storm sky, fog (the centre) |
| `near.py` | street level: poles, wires, ground, and the V3 side blocks |
| `sides.py` | V4 sides (rejected) |
| `lib.py` | shared helpers (materials, mesh builder) |
| `screens*.py` | draw the screen and sign textures into `gen/` |
| `pack.py` | turns rendered layers into page assets |
| `web/` | the live page: `app.js` (koi, water ripples, rain, fog, parallax), assets per version |
| `tex/`, `models/`, `fonts/` | photographed CC0 materials (ambientCG), one Poly Haven model, Noto fonts |
| `layers/` | full-quality far layer (centre + sky), reused by every side attempt |
| `out/` | stills, clips and self-contained pages of V1-V3, V4 rough previews |
| `refs/` | the reference pictures the sides should take their mood from |
| `v1/ v2/ v3/` | script snapshots of the earlier versions |

Not included: Blender itself, `web/node_modules` (`npm install`), the raw frames of the clips, and the old per-version raw layers (they can be re-rendered).
