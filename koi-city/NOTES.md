# MIMEI koi city: where it stopped and how to run it

**Read `STATE.md` first:** one page on where the work stands now, the next command, the checks and who does what. This file is the long reference. The section "Where it stopped" just below describes the state of 23 Nov (V4/V5) and is kept for the record.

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
- **The three new side sketches (V5) were built as rough previews.** The user picked **A, Siblings** (40% as a sketch) and asked for it to be built with the same realism as the centre.
- **A is now built for real and rendered at final quality; the user rated it 50%** (no reasons given yet)**:** `out/mimei-koi-city-v5a-1920x1080.png`, `out/mimei-koi-city-v5a.mp4` (22 s), `out/mimei-koi-city-v5a.html` (self-contained), live in `web/assets_v5a`. B and C exist only as rough sketches.
  - Glass floors: the same kind of photographed curtain wall as the hero's base (ambientCG `Facade009`, 4K maps because we stand close), each tower turned so a lit stretch of offices faces the street; real metal slab edges and mullions stand off it where the photograph has them.
  - Water screens: LED walls with a diode lattice and cabinet seams between two steel frames, new textures without type at the drum's real proportions (`gen/ws_a.png ws_b.png ws_c.png`).
  - Pink rings in a metal housing, louvred plant floors, a thin white line on top of the podium as on the hero.
  - Roof gardens: glass balustrade on posts, real trees and shrubs (Poly Haven `jacaranda_tree`, `shrub_02`).
  - A first full-quality render of the sketch as it was (flat glass, ball trees) was a misunderstanding and has been replaced.
  - `sides5.py` builds them, chosen with the build argument `sk=`: `a` Siblings, `b` Terraces, `c` Lily pads. Without `sk=` the scene is still V4.
  - Previews with the koi: `out/v5_a.jpg`, `out/v5_b.jpg`, `out/v5_c.jpg`; side by side in `out/v5_sheet.jpg` (and `v5_sheet_tall.jpg`).
  - Live: `web/assets_s5a`, `assets_s5b`, `assets_s5c` (`http://localhost:8941/index.html?assets=assets_s5a`).
  - `./t5.sh a|b|c` remakes one preview (about 75 seconds on an Apple M1 with `dev=gpu`).
  - `screens5.py` draws `gen/ring_s5.png`, a pink ring without type (the centre's `ring_pink` carries words).
  - The water textures made for them: `gen/ww_a.png ww_b.png ww_c.png` (wrap a round tower) and `gen/pad_a.png pad_b.png pad_c.png` (round undersides).
  - `proj.py` tells you where a world point lands on screen (`python3 proj.py -19,30,30`), for planning heights.

## Brief for V6 (interview with the user, 23 Nov)

**Scope:** redesign the sides AND the background buildings. The centre tower stays as it is.

**Why A got only 50%:** all six towers look the same; the background is generic (square office towers with window grids); it still looks fake. What gives it away: the screens look pasted on, the white glass panes read as blank light boxes, the shapes are too simple (plain stacked cylinders), everything is too clean. The user did NOT say the sides compete with the centre.

**What 100% looks like**
- Sides: a family, each building different. Same materials and lights as the centre, but every building has its own shape and height.
- Any shape is allowed, angular too, as long as glass, screens, rings and light match the centre.
- Screens mixed per building: one or two with a big wrapped screen, others with a small framed one or none. Screens must be built as real screens (frames, panels, structure), not a picture on a cylinder.
- Lived-in: wet surfaces and stains, vents, pipes, roof equipment, balconies with things on them, room lights of different colours.
- Background: quiet varied shapes in fog, few lights, depth without drawing the eye.

**Freedom and bans**
- "Feel free to change anything" on the sides: water screens, pink rings, roof gardens, poles and wires are all optional now.
- Still banned: words and signs on the sides; bridges and walkways.
- No longer strict bans: tall buildings near the camera, dark blocks. Use judgement (V4 was rejected for being tall, dark AND generic); never cover the centre.

**Examples:** the user asked me to find them: concept art, films and games (not real-building photographs). Their Pinterest in Chrome may be used.

**Example board: made, waiting for the user's picks.** `out/v6_board.jpg` (kept local, not committed: it is other artists' work). Tiles 1-10 are side-building directions, 11-15 background directions; each has a one-line reading under it.
- Made with `refs/v6/`: `artstation.py` (search, small pictures into `thumbs/`), `sheets.py` (numbered contact sheets), `board.py` (the board; the chosen tiles and captions are listed at its top). `projects.json` holds title, artist and link of every picture on the board.
- Pinterest could not be used: it shows a login wall to any browser but the user's own Chrome, and Chrome refuses scripted reading until the user turns on View > Developer > Allow JavaScript from Apple Events. Image search engines blocked the automated browser too. ArtStation's search works with plain `curl`; its per-project details need a visible (not headless) Chrome.

**The user's picks from the board (23 Nov):** sides 7 and 4, "dislike all the others"; backgrounds 11, 12 and 13, "really like them".
- Side 7 = Francis Ude, "New Solace Mega city": tall concrete towers of flats seen in steep perspective, hundreds of small windows lit in different colours, haze between them.
- Side 4 = Style li, "The FOG city": floors stacked like a hillside, plants, pipes, dishes and aerials, many small lights; a wall of tiny flats in the fog behind.
- Background 11 = Blade Runner 2049 Los Angeles (one dark body, scattered points of light), 12 = Jaime Jasso "Morning Coffee" (towers in depth steps, each paler), 13 = Evheniy Krupko "SCI-FI CITY" (giant spires, almost no light).
- Rejected: clean designed towers, megablocks with colour panels, towers with one screen each, bright stacked colour, heavy blocks with framed screens, dark towers with warm dots, small stacked towers with light bands, angular blocks with light bands.
- Full-size copies of the picks: `refs/v6/picked/` (local only).

**V6: the layout was rated 75% as a rough view ("yes yes good"), then built for real and rendered at full quality.** Outputs: `out/mimei-koi-city-v6-1920x1080.png`, `.mp4`, `.html`; live at `http://localhost:8941/index.html?assets=assets_v6&deep=1`. Built by `sides6.py` (sides, numbers in `layout6.py`) and `back6.py` (background), switched on with the build argument `v6=1`.
- Render times at full quality on the M1 (2304x1296, 160 samples): far 1653 s, mid 253 s, near 161 s, fg 27 s; the whole of `./final6.sh` took 37 minutes. The koi was checked against the buildings through the clip (t=22..44) and the self-contained page gives the same picture as the served one.
- **User's rating of the full-quality V6: 75%. "It seems like you can't get the buildings right, doesn't feel cyberpunk at all. If you feel like words or signs would make them better do it, don't always be too precise."** Second short interview: missing = neon signs and screens, more tech on the buildings, different building shapes (NOT ticked: darker / more contrast). On shapes: "your call, don't go safe, go bold".
  - Lesson: both side pictures the user picked carry neon signs, screens and holograms; they were stripped out because of the old "no words, no signs" rule. That rule is lifted. Do not follow old bans to the letter when they fight the look the user picked. Still avoid: the site's name, clocks, a bridge across the street, and the V3 mistake (dozens of small Japanese shop signs on low old blocks).
  - Direction now (V6b): a megastructure district. Giant braced megablocks, landing platforms, rooms and machinery bolted on, few but huge neon signs and advert screens, holograms, one dark tech tower among the old flats. Rough view first, rating, then the long render.
- **V6b: the rough view (`out/v6b_rough.jpg`) was approved ("i approve") and rendered at full quality; the user rated it 80%.** Outputs: `out/mimei-koi-city-v6b-1920x1080.png`, `.mp4` (22 s), `.html`; live at `http://localhost:8941/index.html?assets=assets_v6b&deep=1`. Made with `TAG=v6b LAYERS=mid,near,fg ./final6.sh` (9 minutes: mid 242 s, near 164 s, fg 27 s; the far layer is the V6 one, copied from `layers_v6`). The V6 outputs (75%, no signs) are kept beside it. Same buildings and positions as V6 except where noted; the centre, background, poles and wires are unchanged.
  - New files: `cyb6.py` (the cyberpunk kit), `screens6.py` (its artwork, run it to remake `gen/lb_v6_*`, `ad_*`, `holo_*`, `dc_*`). What goes where is in `layout6.py` (`dress=`, `gable=`, `roof=` per building, plus `CAPS`, `HOLO`, `CABLES`).
  - Signs: sign boxes standing out over the street on steel arms (BAR, HOTEL, OPEN, NOODLE, VOLT, ARCADE, SYNTH, DATA, 電脳, 龍, 酒, 不夜城), advert screens bolted to the ends that face us (不夜城, an eye, KOI energy drink, a green cross, NEO), adverts on roof scaffolds (a striped sun, a NO SIGNAL test card), neon words on roof edges (HOTEL, NOVA). Mostly Latin, a little kanji as on the centre; never the site's name, never a clock.
  - Tech: lines of light up corners and along roof edges, cables slung from roof to roof (never across the street), cooling stacks with red rings.
  - Shapes: the two tall slab groups at the edges became megastructures with giant cross bracing standing outside the walls, landing platforms on struts, and on the left a block of flats hung out over the street on struts with the owner's screen (ORBITAL) on its side. Right, near: the first two low buildings were replaced by a capsule tower (`cyb6.capsule_tower`: concrete core, steel living capsules with one round window each, after Kurokawa's Nakagin tower). Right megawall got a third, 52-floor slab. Three hoops of light hang round the right megawall's head and a moon of points hangs in the sky beside it.
  - Tried and dropped: a dark glass "tech tower" behind the right slabs. It came out as a blank black blade with floating windows, and clean corporate towers are exactly what the user disliked on the board.
  - After approval the hologram moon was made readable: bigger points and a denser disc (`screens6.holo_moon`), radius 15 m. A layer's colour is stored at display range, so a hologram can only be as bright as it is opaque; raising its emission does nothing.
  - Small things that did not come out: the neon roof words (HOTEL, NOVA) are mostly hidden or pale from this angle.
- Rough preview: `./t6.sh name` (about 7 min with the far layer, 2 min with `LAYERS=mid,near`). Full quality: `./final6.sh` (all four layers, data pass, pack, still, clip, page). The rough views are `out/v6_rough.jpg` (rejected) and `out/v6_rough2.jpg` (75%).
- What the real build added to the rough view: rain streaks and stains on every wall (`grime()`, worked out from position so it never repeats), rooms that are brightest under the lamp instead of one flat colour (`roomlight()`), small windows and a downpipe on the corner pier of every end that faces us, ducts and flues up the blank gables, more and bigger plants on balconies, three times as many windows left on in the background giants, clean edges where a round tower meets a giant on the page.
- **First version (`out/v6_rough.jpg`) was rejected: "the buildings are squares stacked on top of each other, kind of looks like a cake".** It stacked shrinking tiers (terraces) and had a round tower of balcony discs. From this low camera you never see a roof or a terrace, only the steps, so terraces always read as stacked boxes. RULE: every side building is SHEER, one outline from the ground to the roof; variety comes from clumps of buildings of different heights standing side by side, never from setbacks.
- What the picks have in common is SCALE: the buildings stand far enough away that a floor is 20-45 px tall on a 1080p page. All earlier sides stood 30-50 m from the camera (a floor = 70 px), which is why they read as big toys. V6 sides stand 60-170 m away.
- Sides are real tenement fronts from `near.segment()` (balconies, laundry, curtains, lit rooms, air conditioners), restyled to concrete, dark metal and glass, rooms and ceiling lamps in many colours. `sides6.cluster()` presses several sheer buildings together along the street (`layout6.CLUSTERS`: length, floors, setback, depth, wall, concrete per building); an end shows windows where it looks at us above its lower neighbour, otherwise a blank gable. Extras per building: runs of pushed-out rooms, pipes, a fire escape, scaffolding, a slot floor (dark recess, the wall carries on above). `crowns()` puts aerial masts, tanks, dishes, huts and unfinished concrete frames on the roofs, near the two edges that look at the camera. `finish6()` puts an air conditioner or a plant on balconies and window shelves.
- Layout: left = a row of five narrow buildings, 7-17 floors (near); a clump of four, 13-25 floors, and three slabs of 38-56 floors at the edge (middle). Right = a row of five, 6-12 floors (near); a sheer round tower of flats with ribbon windows, two stair spines and balcony stacks that carries the hero's water band and pink ring, and three slabs of 30-47 floors at the edge (middle). No other screens on the sides.
- Heights were set so the words on the round towers stay clear: nothing covers `金魚` on the left tower or the lower `鯉` on the right one. Check with `plan6.py` before moving anything.
- The koi rings the hero at x -72..104, y 66..198 (z 95 in front, 140 left, 160 right; body about 15 m thick, fins lower). Nothing under its path reaches it and the tall slabs stand outside it. Checked at t=4, 16, 33, 46, 58.
- Page detail: material ids must not be blended at edges, so the giants' mask is read texel by texel (`texelFetch` in the far-layer shader). `single.py assets_v6 out.html deep` writes `window.DEEP=1` into the self-contained page.
- Background: the square office towers, the mid-rise boxes and the two flat screens are gone (`build_towers()` returns early when `v6=1`); the four round towers stay. `back6.py` adds twelve dark giants (spires and broad masses, 500-940 m) with a few windows left on, and a low carpet of dark blocks.
- Page: the giants' material `bg6_body` has material id 2; the far-layer shader in `web/app.js` draws id 2 as part of the storm cloud, a darker shape in it that gets paler with distance (`uDeep`; only when the page is opened with `deep=1`, so the earlier versions look as they did). Without it they come out lighter than the sky, because the page darkens the sky but not the fog on far objects. Rebuild the bundle after editing `app.js`.
- The far layer has to be rendered again for V6 (about 2.5 min at 1152x648 / 48 samples on the M1; full quality will take much longer than the other layers).
- `plan6.py` + `plan6v.py` draw the volumes of `layout6.py` over the far layer to check what they cover, before building anything.

**Check-ins:** example board -> user picks -> quick rough view of the whole picture (layout only, say so clearly) -> rating -> build everything for real -> full render.

## Polishing brief for V6c (third interview, after the 80%)

The user picked three areas: light and atmosphere, the capsule tower, signs and screens. (Not picked: the left side buildings.)
- **Light:** lit too evenly (should be darker overall, light in pools round signs, screens and windows); signs don't light the walls, balconies and street next to them. NOT ticked: "too pink and purple" walls, "not enough glow and haze".
- **Sky:** "too purple, it looks like the end of the world". Wanted: city-glow overcast = low dark cloud lit from below by the city, dull grey-blue with a faint warm tint, as over a real big city in rain.
- **Capsule tower:** keep it and keep its size. The pods look like toys (too clean, too regular, identical: they need wear, variety, real detail) and the round windows are too bright (flat white discs: dimmer, with something visible inside).
- **Signs and screens:** they look flat and pasted (need real construction: tubes, casing, brackets, dirt, a dead letter here and there); bigger hero pieces (a few really large screens or holograms that anchor each side); different content = abstract and glitchy (patterns, symbols, data, broken screens) plus faces and figures (the classic Blade Runner advert). NOT ticked: "more of them", "mostly Japanese", "invented brands".

- **Faces:** "Both": one or two real free-licence photographs on the biggest screens, turned into coarse LED dots or a hologram so they read as a screen; drawn or graphic silhouettes on the smaller ones. Never AI-generated pictures.

**The user then changed two things (both override the brief above):**
- **Capsule tower: gone.** "The one with the round windows just looks fake, maybe we can replace it with something else." Chosen: GAS TANKS, and ONE TANK IS A SCREEN (the right side's hero piece).
- **Faces: gone, and no people at all on any screen.** "Actually no, lets ditch the faces." Chosen instead: the two big screens are fake adverts for **pills** and **implants**, as **glossy 3D product shots** with small faults; the smaller screens are pure glitch and data. (Faces had been built from public-domain photographs; they and the photographs were deleted before anything was shown.)

**V6c as built. The rough view `out/v6c_rough.jpg` was rated 40-50% ("uhh ok maybe not"), down from V6b's 80%. It was NOT rendered at full quality and should not be.** No reasons given yet; the user asked for new references to pick from, then another interview. V6b (80%) stays the best version so far. Live: `http://localhost:8941/index.html?assets=assets_t6&deep=1&tone=1`.
1. **Sky** (page, not Blender): `tone=1` in the address (or `window.TONE`, written by `single.py ... tone`) turns the storm into a city overcast: dull grey-blue cloud, a little warm where the city lights it from below, no lightning. Off by default, so V6 and V6b look as they did. `TONE=1` for `t6.sh` and `final6.sh`.
2. **Light:** the two fill suns went from .5 to .16 (`s6fill`) and the street washes from 1100 to 420 (`up`), so walls stand in shadow. Every sign box, screen and line of light now has unseen lights beside it in its own colour (`cyb6.lamp / panel / spot`, collected while a mesh is built and made by `cyb6.lamps`; `tcol()` reads the colour from the picture; `s6spill` scales them all).
3. **Gas works** (`tanks6.py`, numbers in `layout6.GASWORKS`, objects `R1_k*`) on the corner plot front right, where the capsule tower and the first building of the right row stood:
   - a telescopic gasholder in a guide frame of twelve lattice standards (tank, two lifts, crown, girders, tie rods, a caged ladder, a sodium lamp on every standard, floods);
   - the hero screen: LED cabinets hung on the frame round the holder, 22 m along the curve and 14 m high, with a service gallery under it;
   - behind it an open steel process structure of five decks carrying a white sphere on legs (with the stair that winds over it) and a 57 m column with galleries and ladders.
   - Tried and removed: two lying bullet tanks at the foot (with photographed rust they read as sausages). The photographed steel sets mark their surface as bare metal, which made the white sphere a dark mirror; `tanks6.paint()` switches that off.
4. **Signs:** sign boxes are built like real ones (`cyb6.blade`: sheet-steel case, a lip round each face, joints between panels, arms on wall plates, a raceway, a stay rod, the conduit). Artwork `screens6c.py`: 13 boxes, 8 of symbols and 5 words (BAR, 電脳, 不夜城, 龍, HOTEL), with rain streaks, grime, dead and dim panels.
5. **Hero screens:** right = the screen round the gasholder (a capsule the size of a house in front of a pink and amber disc, the chemist's cross). Left = an LED wall on its own steel frame over the end of the 13-floor building, rising 4.5 m over its roof (`cyb6.hero`): an implant chip, black and gold, over a pink glow. Both products are modelled and rendered by `ads6c.py` (12 seconds) into `gen/shot_pill.png` and `gen/shot_chip.png`; `screens6c.py` puts them on their backgrounds at twice the LED lattice (`layout6.HERO`) and adds the faults. Smaller screens: `ad_c_glitch` (lost feed), `ad_c_data` (rows of data), `ad_c_scope` (a sweep); the green cross, the ORBITAL mark and NO SIGNAL stay.
6. To remake the artwork: `blender -b --python ads6c.py`, then `python screens6c.py` (the python with numpy, scipy and pillow: `rand/.venv/bin/python` on this Mac).
7. Checked on the rough: the koi clears everything at t=4, 16, 33, 46, 58 (the tallest new thing is the column's beacon at about 61 m; the koi's lowest pass is at 95 m); nothing covers the words on the round towers.

## Second example board (after V6c's 40-50%) and the brief for V7

**Picks: A 1 and 2; B none ("dont really like any of them"); C 13 and 16; D 21, 23 and 24.**
- Sky and light: cold teal fog with few lights (1) and a clear blue-black night with sharp lights (2). Both are COLD: no purple, no pink haze, no warm glow. Not picked: the warm overcast V6c tried (4), the pink-violet haze closest to V6b (5).
- Right corner: none of industrial plant, pagoda, built-over tower, glass pyramid, radio mast, searchlight tower. Ask what should stand there.
- Screens and holograms: one bright framed screen on an otherwise dark tower (13, with a hologram whale) and a hologram creature hanging between screens (16, a jellyfish). Not picked: chunky rimmed screens, billboard trusses, line holograms, hologram column.
- Signs: plain white sign boxes with a lot of dark round them (21), light soaking the fog (23), solid cut-out letters on struts (24). Not picked: tube letters with cables, the pink box flooding its wall, letter-by-letter signs.

`out/v7_board.jpg` (local only, other artists' work). 24 numbered tiles in four groups, one line under each saying what would be taken from it. After the picks: interview again, then a rough view.

**Brief for V7 (sixth interview, after the picks). Base = V6b (80%), not V6c.**
- What pulled V6c down: ALL of it: the grey sky, too dark overall, the gas works, the two product screens.
- Sky: cold. Teal fog (tile 1) and clear blue-black night (tile 2); the mix is my call ("your call").
- Colour: **pink only on the centre.** Sides and sky go cold: teal, blue, white light. No pink, red or amber signs, strips or washes on the sides.
- Right corner: **same as the left side**: lived-in blocks of flats, no special object. No gas works, no capsule tower.
- Big screens: few; **abstract colour, like tile 13** (no adverts, no products, no people). One bright framed screen high on an otherwise dark tower.
- Holograms: a creature drawn in light (whale on 13, jellyfish on 16); which and where is my call. The koi stays the one giant thing.
- Signs: plain white sign boxes, solid cut-out letters on struts, light soaking the fog round them. Wording is my call.
- Brightness: my call, between V6b ("lit too evenly") and V6c ("too dark").
- Unchanged: the centre, the background giants, poles and wires, the koi.
- Workflow as before: rough view -> rating -> full render.


**V7 as built. The rough view `out/v7_rough.jpg` was rated 90% ("nice work"). Asked for before the full render: STARS in the sky; the hologram moon out ("i dont like the holo or fake moon"); a REAL moon that blends in with the sky.** Live: `http://localhost:8941/index.html?assets=assets_t6&deep=1&tone=2`. The V6c files are kept in `v6c/` (layout, sides, kit, tanks, artwork, page script as they were for the 40-50% view).
1. **Sky and air** (page, `tone=2`; `TONE=2` for `t6.sh` and `final6.sh`, `single.py ... tone2`): a clear blue-black night overhead, teal fog low down and far away, no lightning. The haze every layer takes from the far plate is bright purple (that plate holds the storm), so with `tone=2` it is replaced by teal mist (`air()` in `app.js`), and lit screens and windows cut through it. The koi keeps the original haze. `tone=1` (V6c) and no tone (V6, V6b) are unchanged.
2. **Pink only on the centre.** Blender side: room lights, lamps, lines of light, street washes, fill suns, halo rings, pad rims and brace lights are teal, blue or white (`sides6.kit`, `sides6.build`, `cyb6.kit`); the round side tower's band of water and its ring use cold copies of the pictures (`ws_c7`, `ring_c7`). Page side: with `tone=2` red is held just under green on the mid and near layers, so what the centre throws on the side walls goes cold too. The koi's own light on the walls is left as it was.
3. **Brightness** (my call): fill suns .45 (V6b .5, V6c .16), street washes 950 (V6b 1100, V6c 420). The megaslabs have fewer windows on (`lit=.4`) so their one screen is the bright thing.
4. **Right corner:** the gas works are gone (`GASWORKS=[]`; `tanks6.py` is no longer used). The right row starts at the corner with two more buildings of flats (9 and 15 floors), so it matches the left row.
5. **Screens:** two in all, abstract cold colour (`ab7_a`, `ab7_b` from `screens7.abstract`), one high on each megaslab; the page ripples them like every screen. No adverts, no products, no words on screens.
6. **Signs:** plain white sign boxes with black lettering (`lb_w_*`, 12 of them: 酒場 BAR 電脳 麺 旅館 珈琲 薬局 HOTEL 龍 質 湯 不夜城), three wide white boxes flat on walls (`pl_w_*`, `cyb6.plate`), and one name in solid cut-out letters on struts on the left gable (不夜城, last letter dead; `cyb6.letters`, real extruded glyphs with a lit face). Mostly kanji, a few Latin words.
7. **Light in the mist:** `cyb6.haze` puts a soft body of mist in front of the two screens and the letters, so their light soaks the air. These volumes are marked `haze` and left out of the geometry pass (`build.py`).
8. **Holograms:** four jellyfish drawn in lines of light (`screens7.jelly`, `layout6.HOLO`, names `L1_jelly_*`, `R1_jelly_*`), turned fully toward the camera. They hang over the first roofs, NEARER than the koi's ring: anything hung further up the street is on the koi's path (first try: the koi passed within 2 m). `python holo7.py` prints how close the koi comes to every hologram (jellyfish 28-43 m). The moon and the three hoops of V6b stay.
9. Checked on the rough: the koi clears everything at t=4, 16, 33, 46, 58; nothing covers the words on the round towers; no pink left on the sides (measured).
10. To remake the artwork: `python screens7.py` (the python with numpy, scipy and pillow).
11. **A real moon** (asked for after the 90%; page, `tone=2` only): the hologram moon is gone from `layout6.HOLO`. The sky shader in `app.js` draws the Moon: `web/assets/moon.webp`, made by `moon7.py` from NASA's map of the lunar surface (`tex/moon_lroc_color_1k.jpg`, Scientific Visualization Studio "CGI Moon Kit", public domain) wrapped on a sphere and lit a little past half. Its dark part is sky, thin cloud drifts over it and the haze round it takes its light. `t6.sh` and `final6.sh` copy `moon.webp` beside the layers like `koi.webp`. Address parameters for tuning: `moonx`, `moony` (place on the far plate, 0..1), `moonr` (size).
12. **Stars: tried and dropped.** The user asked for stars with the moon, saw them in the full-quality still and said "drop the stars just keep the moon". They were two hashed grids of points on the far plate, twinkling, faded toward the fog and hidden by cloud, giants and the moon's glare; the code is out of `app.js`. Do not put stars back unless asked.

**V7 is rendered at full quality: `out/mimei-koi-city-v7-1920x1080.png`, `.mp4` (22 s), `.html` (5.2 MB, self-contained); live at `http://localhost:8941/index.html?assets=assets_v7&deep=1&tone=2`.** Made with `TONE=2 TAG=v7 BASE=layers_v6b LAYERS=mid,near,fg ./final6.sh` (11 minutes on the M1: mid 243 s, near 204 s, fg 54 s; the far layer is the V6 one). Checked: the koi clears every building and hologram through the clip; the self-contained page gives the same picture as the served one (`node web/htmlcheck.mjs <address> out.png`); V6b opened now gives the same picture as its still, so the older versions are untouched. The still, the clip and the page were remade without the stars (`FROM=out TONE=2 TAG=v7 ./final6.sh`, the layers are the same).

**User's rating of the full-quality V7 (moon, no stars): still 90%. "I think we can achieve way better photorealism, and find new references for the sky then interview me again. Good job we're getting close, still not done."** Two things are open: PHOTOREALISM of the whole picture, and the SKY. Next: a sky reference board (`out/v8_sky_board.jpg`, made with `refs/v8/`), the user's picks, an interview about the sky and about what does not look real, then a rough view.

| Group | Tiles |
|---|---|
| A Sky and light | 1 cold teal fog, 2 clear blue-black night, 3 dark with smoke lit by signs, 4 overcast with a warm city glow (what V6c tried), 5 pink and violet haze (closest to V6b), 6 teal night with red signs |
| B The right corner (where the capsule tower, then the gas works stood) | 7 industrial plant packed tight, 8 pagoda with a garden, 9 old tower built over with shacks and roofs, 10 glass pyramid with a beam, 11 radio mast with lit dishes, 12 searchlight tower |
| C Big screens and holograms | 13 one bright screen on a dark tower (and a hologram whale), 14 screens as chunky objects with glowing rims, 15 old billboard structures, 16 a hologram creature between screens, 17 line holograms in the air, 18 a hologram column |
| D Signs | 19 tube letters and hanging cables, 20 a sign box that floods its wall, 21 plain white sign boxes, 22 letter-by-letter signs, 23 light soaking the fog, 24 cut-out letters on struts |

- Made with `refs/v7/`: `find.py` (ArtStation search per group, skips everything seen for the V6 board, small pictures and contact sheets), `asproj.mjs` (a project's full details through a visible Chrome window), `big.py` and `dl.py` (larger pictures and sheets to judge them), `board.py` (the board; tiles and captions are listed at its top). `board.json` = number, picture, title, artist and link of each tile; `projects.json` = details of every project looked at.
- 577 new pictures were searched, 80 projects looked at closely. Pictures marked or looking AI-made were left out. No picture with a person on a screen was used (the user dropped faces).
- Pinterest is still closed: Chrome's "Allow JavaScript from Apple Events" is off.
- Ideas seen but not on the board, to offer in the interview: a crane on an unfinished tower, a stadium bowl, a brutalist machine building, stacked containers, a giant aquarium tank (the only picture found looked AI-made).

## Sky board (after the full-quality V7's 90%), the picks, and the brief for V8

**Picks: B 9 and 10; C 11 and 14 (typed "44", confirmed 14). Nothing from A (moon in broken cloud), D (clear) or E (real skies).**
- 9 = giants in teal haze (film look: everything far is one teal-grey mass, lamps are small points). 10 = a sea of fog lying low, glowing from the lights under it, clear night above. 11 = solid low cloud lit by the city, dull grey-green, brightest near the horizon.
- What they share: FOG AND HAZE LIT BY THE CITY. The air is the subject, not cloud shapes and not the moon (no pick shows a moon).
- 14 = grey fog that glows just above the lit towers and goes dark higher up.

**Brief for V8 (seventh interview). Base = V7 (90%).**
- **Most real today: the centre towers and the koi.** (The user first ticked them by misreading the question as "most real", then said so.) Small improvements to them are allowed (a wet shine on the koi, finer detail on the towers); otherwise they stay.
- **Least real: everything else**: the light and air, the jellyfish, the signs, screens and wires, the side buildings.
- **Sky = fog and city glow only.** No moon ("remove it"), no stars, no cloud shapes. Fog amount: HEAVY, like tile 9: everything beyond the first buildings becomes a soft shape in haze; the tall edge towers and the far giants almost vanish. Fog colour: teal-grey like tile 9, AND it takes the colour of whatever lights it.
- **The centre in the fog: "glow in the fog"**: the tops soften into the haze and the pink and blue light spreads into the fog round the towers as a large glow.
- **Side buildings:** what gives them away = the WINDOWS and REPETITION (not ticked: too sharp and clean, too bright and cyan). Windows: rooms you can see into; most of them dark; warm and cold mixed (this lifts "sides cold only" for window light; still no pink on the sides).
- **Jellyfish: real-looking holograms**: a soft glowing body with scan lines and a visible beam from a projector on a roof, instead of line drawings.
- **Sign boxes, cut-out letters, the two big screens: keep them (same number and size), build them real**: real faces, uneven brightness, glare, dirt, light spilling into the fog.
- **Wires and poles: keep them, build them real**: cables of different thickness that sag, insulators, a transformer and junction boxes, a little light catching them.
- What the result should pass for: my call. Chosen: a film frame grounded in how a camera sees a night city (glare round lights, haze, grain, quieter colour on the sides).
- Nothing else is missing ("no, that covers it"). Workflow as before: rough view -> rating -> full render.

`out/v8_sky_board.jpg` (local only). 25 numbered tiles in five rows, one line under each saying what would be taken from it. After the picks: interview (the sky AND photorealism), then a rough view.

| Row | Tiles |
|---|---|
| A The moon in broken cloud | 1 moonlit cloud on deep blue, 2 moon and thin cloud seen from below, 3 moon in a gap of heavy cloud, 4 rippled high cloud, 5 moon over a skyline with flat cloud bands |
| B Cloud that swallows the towers | 6 towers vanish into lit fog (seen from the street), 7 tops in the cloud, 8 one light colours the fog, 9 giants in teal haze (film look), 10 a sea of fog seen from above |
| C Overcast lit from below by the city | 11 grey-green city glow, 12 overcast with structure, 13 broken cloud with black gaps, 14 fog lit by the skyline, 15 cold light on cloud |
| D Clear and deep | 16 blue hour, 17 blue hour from below, 18 clear night with a small moon, 19 moon in blue haze, 20 moon through the wires |
| E Real skies that can be put in as they are | 21 rippled cloud lit by the moon (Poly Haven `kloppenheim_07_puresky`), 22 dark cloud bars at late dusk (ambientCG `EveningSkyHDRI026A`), 23 clear with the moon's glare (Poly Haven `moonlit_golf`), 24 cloud bank low and clear above (ambientCG `EveningSkyHDRI043A`), 25 even mist (Poly Haven `kloppenheim_04`) |

- Rows A-D are mood references: 18 photographs (Flickr through Openverse, Wikimedia Commons; free licences) and 2 pieces of concept art (tiles 9 and 20, ArtStation). Photographs were used this time because the user wants photorealism. Row E are photographed 360-degree skies under CC0, shown as OUR camera would see them (looking up 33 degrees, 90 degrees wide) and graded down to night: they can be used as the page's sky, which today is drawn from noise.
- Made with `refs/v8/`: `find.py` (searches the four sources, small pictures, contact sheets), `big.py` (larger copies), `skyview.py` (the panoramas in `pano/` as our camera sees them -> `view/`), `board.py` (the board; tiles and captions at its top), `board.json` (number, credit, link of each tile).
- Unsplash refuses scripts (a browser check); Pinterest is still closed (Chrome's "Allow JavaScript from Apple Events" is off). ArtStation gave little for skies.
- How a photographed sky would go in: the far-layer shader in `app.js` already has the ray of every sky pixel (`rd`), so an all-round sky picture is read with `u = atan(rd.x, rd.y)/2pi`, `v = asin(rd.z)/pi + .5`; the real moon (`moon7.py`) stays on top, or the photograph's own moon is used.

**What does not read as real in V7 (my own list, to ask about in the interview):**
1. Sky: the cloud is drawn from noise; soft blobs with no real cloud structure.
2. The koi is partly see-through (`al=a*mix(.5,.9,vBody)` in `app.js`: the tower's ring shows through its body) and its skin is a flat picture with no wet shine. It reads as a projection, not as a body. Ask: a real solid fish, or a spirit?
3. Side windows are flat glowing rectangles in a few saturated colours, with nothing inside them.
4. Colour and lens: saturation is pushed (`uSat` 1.35), blacks are crushed, bright edges have red and blue fringes (the grade's lens fringing), and lights have almost no glare or halo (bloom .12). A night photograph has soft glare round lights, grain, and quieter colour.
5. Light does not travel: screens and signs barely light the fog or the wet walls round them; there are no reflections.
6. The jellyfish are line drawings (meant as holograms), the wires are pure black lines of one width.
7. The centre's water screens are a soft painted picture behind a coarse LED lattice, strongly magenta and blue.

## V8 as built (rough stage)

**The rough view `out/v8_rough.jpg` was rated 93-94% ("a nice 93/94%, lets see the real build").** Live: `http://localhost:8941/index.html?assets=assets_t6&deep=1&tone=3`. The V7 files are kept in `v7/` (layout, sides, kit, artwork, near, build, page script as they were for the 90% render); `v8=0` on the build line switches the new fronts, poles and light linking off, but `layout6.py` itself is now V8.
1. **Sky = fog** (page, `tone=3`; `TONE=3` for `t6.sh` and `final6.sh`, `single.py ... tone3`). `fogCol()` in `app.js`: teal-grey, brighter low down and darker high up, drifting, and next to anything bright it takes that thing's colour (the far plate blurred wide = the light of the centre towers). `fogAmt()`: how much fog a thing takes, more with distance and with height; what is itself bright cuts through by half. Applied to the sky (all fog, no cloud shapes), to the far layer (tower tops soften, giants almost gone, a halo of the towers' light close round them), to the mid and near layers (megaslabs become soft shapes) and to the koi. No moon, no stars, no lightning. Address parameters: `fgl`, `fgh` (brightness low / high), `fgw`, `fgn` (how far light spreads), `fgf`, `fgs` (density on the far / side layers), `fhf`, `fhs` (how much thicker high up), `fgc` (how far bright things cut through), `fgo` (halo).
2. **Camera:** with `tone=3` the bloom is wider and starts lower (glare round lights) and the red-blue fringing at the edges is a third of what it was.
3. **Windows and repetition** (`fronts8.py`, used instead of `near.segment` for flats): three kinds of front (`f` concrete frame with balconies, `p` flat wall with punched windows, `b` balconies along every floor), chosen per building (`kind=` in `layout6.S`, else at random); every bay is a column of one sort (living rooms, small bathroom windows, a blank strip, a stair), and single flats differ (balcony glazed in or boarded up, a cage, an awning, washing on a pole, an air conditioner). A lit window has a room behind it (walls and ceiling brightest near the lamp, the lamp, a wardrobe, a door, washing) or a drawn curtain with folds, a blind, frosted glass; each room has its own lamp colour (about half warm) and brightness, from ONE material per surface type that reads colour and brightness from the quad's UVs (`room_mat`). About a third of the windows are lit (`lit=` .3 to .42). An end that carries a sign or a screen is always kind `p`.
4. **The centre's light stays off the side buildings** by light linking in `build.py` (every object that is not a side building receives the centre's lights; the sides do not). The page no longer takes red out of the sides (warm windows are wanted); it only turns pink cold.
5. **Signs and screens** (`screens8.py`): the sign boxes are the V7 ones aged (`lb8_*`, `pl8_*`: tube bands, dark tube ends, the frame's shadow, yellowed patches, each its own white and brightness, two with a dead tube). The two big screens show real pictures: Jupiter's cloud swirls (NASA Juno) on the left and a plankton bloom in the Baltic (NASA Landsat 8) on the right, public domain, sources in `tex/nasa/CREDITS.json`. The cut-out letters' faces are unevenly lit.
6. **Poles and wires** (`poles8.py`): tapered pole with step bolts, straps and plates; crossarm with pin insulators and an earth wire; a rack of spool insulators; transformer cans with bushings, fins, fuses and jumpers; telephone and fibre bundles on messengers with splice cases and a coil of slack; cabinet, conduit, lamp arm. Every class of line has its own thickness and sag. Service drops go only to buildings on the pole's own side (a first try let them cross the street in front of the centre).
7. **Holograms** (`cyb6.jelly`): each jellyfish is a body (bell, inner skin, four frilled arms, 22 tentacles), brightest where its surface turns away, with scan lines, thrown by a projector that stands on a roof (`proj=` in `layout6.HOLO`) whose beam shows in the fog. The three hoops of light round the right megaslab are REMOVED (thin perfect lines, the same giveaway as the drawn jellyfish): tell the user.
8. **Koi:** body solid (it was 81% opaque, the tower's ring showed through), a soft wet sheen, and it takes the fog's colour with distance. Centre towers untouched apart from the fog and glow.
9. Checked on the rough: koi clears everything at t=4, 16, 33, 46, 58 (`holo7.py`: jellyfish 27-46 m); the words on the round towers are readable; no pink on the sides (measured); V7 opened with `tone=2` still gives its own still.
10. To remake the artwork: `python screens7.py && python screens8.py`.

**V8 is rendered at full quality: `out/mimei-koi-city-v8-1920x1080.png`, `.mp4` (22 s), `.html` (5.2 MB, self-contained); live at `http://localhost:8941/index.html?assets=assets_v8&deep=1&tone=3`.** Made with `TONE=3 TAG=v8 BASE=layers_v6b LAYERS=mid,near,fg ./final6.sh` (about 10 minutes on the M1: mid 221 s, near 213 s, fg 36 s; the far layer is the V6 one). Checked: the koi clears every building and jellyfish through the clip; the self-contained page gives the same picture as the served one; V7 and V6b opened now give the same pictures as their stills. The user rated it **93-94%** ("everything is alright still 93-94%").

## Next step

V6b was rated **80%**; V6c dropped to **40-50%** as a rough view and was not rendered. V7 (cold sky and sides, pink only on the centre, flats on the right corner, white signs, two abstract screens, jellyfish holograms) was rated **90%** as a rough view; a real moon was added (stars too, then dropped at the user's word) and it is rendered at full quality (`out/mimei-koi-city-v7-*`). The full-quality V7 was rated **90%** ("way better photorealism" wanted, and a better sky). V8 (fog instead of sky, rooms behind the windows, varied fronts, aged signs, real pictures on the screens, real poles and wires, hologram jellyfish with bodies and projector beams) was rated **93-94%** as a rough view and is now rendered at full quality (`out/mimei-koi-city-v8-*`). The full-quality V8 was rated **93-94%**; the one open point is the jellyfish holograms: "we could either remove or replace the jellyfishes hologram with something better and more unique. something i would like. find some new references then pass by me so i can approve them. and interview me again". The hologram board is made and shown: `out/v9_holo_board.jpg`, 25 numbered tiles in five rows (A another creature of light 1-5: rays, dragon, deer with rings, drone whale, shoal; B plants, figures and signs of light 6-10: willow, projector bonsai, wisteria, wire figure on a roof, giant kanji in blocks; C real light in real fog 11-15: Waterlicht water surface, column of light, beams from tower tops, picture on a veil of water, hanging points; D real things that glow hung over a street 16-20: lit whale on lines, goldfish lanterns, carp streamer, Echelman net, small lights at every height; E machines in the air 21-25: airship, cargo airship, blimp with a lamp sign, drone ribbon, festival barge towing lit fish). 14 are photographs of real things (Wikimedia Commons, one Flickr), 11 art (ArtStation); `refs/v9/board.json` has number, picture, credit and link. Two candidates were left out as AI-made. **The user's picks: 5 (a shoal of small fish streaming past the buildings), 6 (a willow of light on a roof), 10 (a giant kanji built of glowing blocks, smoke round it), 14 (a picture thrown on a veil of mist), 21 (an airship between the towers). "only those".** Copies in `refs/v9/picked/`. Not picked: every other creature (rays, dragon, deer, drone whale), all solid glowing objects of row D, the beams and columns of light, the cargo airship, blimp, drone ribbon and barge. Then: "i also like A1 (rays gliding between the towers), maybe we can do elimination rounds with surveys? im not really sure i wouldnt know which to choose between them". So six candidates: rays 1, shoal 5, willow 6, kanji 10, picture on mist 14, airship 21. Elimination: three head-to-head rounds on picture cards (`refs/v9/duel.py` -> `out/v9_duel_1..3.jpg`: rays v shoal, willow v kanji, mist v airship; each may also be 'keep both' or 'drop both'), then the survivors are built as rough previews in our scene and the final cut is made on those. **Rounds done: shoal beat rays, willow beat giant kanji, picture on mist beat airship. The three that replace the jellyfish: a SHOAL of small fish, a WILLOW OF LIGHT on a roof, a PICTURE ON MIST.** Interview 8 is done and the rough view is built (sections 'V9' below). The V9 rough was rated **98%**, nothing cut, and V9 is rendered at full quality (`out/mimei-koi-city-v9-*`, section 'V9 as built'). The user on the full-quality V9: "i really like the city now it gives me the wow effect. but the holograms are kind of low quality compared to the rest of the city. what can we do about it?" (`out/v9_closeups.jpg` shows the three beside the city at the same zoom). Interview 9 is done and the V10 rough view is built (sections 'V10' below). NOW: see `STATE.md`. The V10 rough was rated 98-100% on 29 Nov and the full-quality V10 is made (`out/mimei-koi-city-v10-*`); the user rated it 98% on 29 Nov and asked for it to be built into the site, one question at a time (open points: creature or not; hologram or solid object; how many and how big; cold colours only or one warm thing; does a fish shape help or compete with the koi; does it move) -> rough view -> rating -> full render. Everything else in V8 stays as it is. The holograms are `layout6.HOLO` (four `kind='jelly'` entries, built by `cyb6.jelly`, artwork `screens7.jelly`), all on the near layer over the first roofs. Fog changes are on the page and need no render: edit `web/app.js` (or try the address parameters), then `FROM=out TONE=3 TAG=v8 ./final6.sh` remakes the still, the clip and the page in about a minute. Building changes: numbers in `layout6.py`, check with `plan6.py` and `holo7.py`, preview with `TONE=3 LAYERS=mid,near,fg ./t6.sh name`. The commands below are the older V5 ones, kept for reference:
```
blender -b --python build.py -- res=2304x1296 spp=160 exp=1.3 comp=0 fog=.004 beams=0 layers=mid,near,fg outdir=layers_v5a sk=a dev=gpu
blender -b --python build.py -- res=2304x1296 spp=1 exp=1.3 comp=0 fog=.004 beams=0 dataonly=1 layers=mid,near,fg outdir=layers_v5a_data sk=a dev=gpu
cp layers_v5a_data/*.npy layers_v5a/ && mkdir -p web/assets_v5a && cp web/assets/far* web/assets/koi.webp web/assets_v5a/
python3 pack.py layers_v5a web/assets_v5a
cd web && node shot.mjs "assets=assets_v5a&t=33" ../out/mimei-koi-city-v5a-1920x1080.png
node clip.mjs "assets=assets_v5a" ../out/clip_v5a 22 22 30
ffmpeg -framerate 30 -i ../out/clip_v5a/f%05d.jpg -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart ../out/mimei-koi-city-v5a.mp4
python3 single.py assets_v5a ../out/mimei-koi-city-v5a.html
```

Rules learned from the three rejections:
- Sides must be made of the centre's own things: round shapes, water screens, pink rings, lit glass.
- Keep them LOW and BRIGHT. The camera looks up 33 degrees with a wide lens, so anything tall near the camera leans in and covers the centre and the sky. A building 20 m to the side should stay under about 25 m.
- No words, no signs, no bridge, nothing Japanese-street. Keep the utility poles and wires.

The three sketches:
1. **Siblings** (`sk=a`, chosen and built for real): small round towers in the centre's language, three on each side: lit glass floors, one band of water screen, a pink ring, a glass crown and a roof garden. Real heights rise toward the hero (24, 36, 50 m), so on screen the roofs step down toward it.
2. **Terraces** (`sk=b`): low round hills of glass terraces. Every level is a smaller circle pushed away from the camera, so the steps open toward the street. A line of light on every slab edge, one level of water, a pink ring on top, small trees on each step. The most open of the three: the far towers and their two flat screens show above them.
3. **Lily pads** (`sk=c`): slim stems carrying wide round discs at different heights, tilted a little toward the street. Because the camera looks up you see their undersides, which are water (they ripple when the koi passes) with one line of pink or cyan light on the rim. Round glass rooms sit around some of the stems.

How they are wired in: `near.build()` calls `sides5.build()` instead of `sides.build()` when `sk=` is given. Objects are named `L1_*`/`R1_*` (near layer) or `L2_*`/`R2_*` (middle layer); the name prefix decides the depth layer (`layer_of` in `build.py`).


## V9: what replaces the jellyfish (brief from interview 8). Base = V8 (93-94%)

Everything in V8 stays; only the four jellyfish go. Three things come in, all three in ONE rough preview, and the user cuts any that do not work once seen in our scene ("All three, then I cut").
- **Loudness: "loud, one of them is a star but koi is still the hero".** The star = THE PICTURE ON MIST, as strong as the two big screens. The other two stay quieter.
- **Picture on mist = a ghostly DANCER IN FLOWING CLOTH** (the user chose "a ghostly figure" although people were ruled out on the screens; no readable face). A projector throws her onto a veil of falling mist between buildings: pale, streaky, see-through, the lamp glaring through (reference tile 14). Many floors tall. Source: 1890s film of the serpentine dance (public domain), so she is a real person and she MOVES in a slow loop. Colour: my call.
- **Shoal = small see-through fish of cold LIGHT** (not solid, not small koi), a ribbon of a few hundred streaming past the side buildings; it swims (drawn by the page like the koi, hidden by buildings like the koi).
- **Willow of light** on a roof, strands of cold light hanging over the building's edge into the fog; it STANDS STILL, only its light shimmering.
- Movement: "Shoal and dancer". Limits: "No other limits" (so the pink rule, the centre words and the koi's path are mine to protect, not hard limits).
- Elimination history: liked on the board 1, 5, 6, 10, 14, 21; rounds: shoal beat rays, willow beat giant kanji, picture on mist beat airship.
- Steps: rough view (all three) -> rating and cuts -> full render.


## V9 as built (rough stage)

**The rough view `out/v9_rough.jpg` (and 14 seconds of it moving, `out/v9_rough.mp4`) was rated 98% ("holy shit this is amazing 98% now go wit the full render"); nothing was cut, all three stay.** Live: `http://localhost:8941/index.html?assets=assets_t6&deep=1&tone=3&v9=1`. The V8 files are kept in `v8/` (layout, kit, sides, build, near, fronts, poles, artwork, page script as they were for the 93-94% render); `v9=0` on the build line gives the jellyfish again (`layout6.HOLO8`), and without `v9=1` in the address the page draws nothing of V9.
1. **The dancer on mist, the star** (left, over the 13-floor block of the near row). In the plates: `cyb6.veil` = two lattice masts on the roof with a truss between their heads, the bar the mist falls from (nozzles, feed pipe, pump and tank), a ladder, stays and guys, and on the roof behind it the projector on a short tower; unseen lights throw the picture's light on the roofs. On the page (`app.js`, the block "V9"): the sheet of mist (falls from the bar, the wind carries it sideways and pulls it apart, thin low down), the picture on it, a glow in the fog round it, the beam from the lamp to the sheet (how long the line of sight runs inside it; what stands in front cuts it short) and the lamp's glare seen through the mist. Everything is hidden by buildings the way the koi is (`hid()`). `layout6.VEIL` and the numbers at the top of the V9 block must agree (position, width, height, turn of 18 degrees, lamp).
2. **Who she is:** Annabelle Whitford's serpentine dance, filmed 1894-97 (W.K.L. Dickson and others), public domain, from Wikimedia Commons. `dance9.py` fetches the film, cuts her out of the black stage and writes a loop of 108 film cells as one sheet, `web/assets/dancer.webp` (8 x 14 cells of 480 x 280; credits in `tex/dance/CREDITS.json`). The page shows 4.8 cells a second (`dsp=.6` of the film's speed; 22.5 s loop), each fading into the next. No readable face at this size. Colour (my call): white-teal on the bright folds, teal to blue in the half-lit cloth, slowly shifting; no pink. A first try with the Lumiere "Danse serpentine" (1897) was dropped: its dancer is so small inside her veils that she read as a white flower.
3. **The shoal** (page only): 900 small see-through fish of cold light (outline, spine, ribs, eye, forked tail; each a flat strip that faces the eye and bends as it swims), one ribbon 270 m long on a 366 m loop: round the back of the hero tower, down the fronts of the left row, low across the street in front of the hero's dark foot, up the fronts of the right row. 11 m/s, a flash runs down the ribbon. Hidden by the city like the koi; 70 m under the koi's line at the nearest (`plan9.py` draws the loop over a still and checks koi, buildings and round towers). `SHOALPTS` in `app.js`.
4. **The willow of light** (right, on the 15-floor block of the near row; `cyb6.willow`, `layout6.WILLOW`): a leaning trunk, nine limbs that rise and droop, twigs, and about 250 strings of lamps, each one colour (white, teal or blue), some dimmer, a few dead, all held a little to one side by the wind; over the roof they stop above it, past its edge they hang down the front. It stands still; the page lets its strings shimmer slowly (materials `wl9_*` = material id 3 on the side layers, only with `v9=1`).
5. Scripts: `t6.sh` and `final6.sh` take `V9=1` (adds `v9=1` to the page, copies `dancer.webp`; `single.py ... v9`). `web/shot9.sh` = a quick still of the V9 page. `view9.py` = where a world point lands in the frame.
6. Checked on the rough: koi at t=4, 16, 33, 46, 58 (`holo7.py`: veil 20 m, willow 25 m from its line); the words on the round towers are readable (the willow's left strings hang beside the small 鯉 of the far right tower); the loop of the dance has no jump; the self-contained page gives the same picture as the served one (0.005/255); V8, V7 and V6b opened now give their own stills (0.005, 0.012, 0.015/255).
7. Weak points I see: (a) when her veils fill the frame she reads as bright cloth, not as a figure (the lamp is turned down then, but it is the dance); (b) the willow is fine at full size but frizzy when small: the full render will sharpen it; (c) the shoal passes in front of the hero's dark foot, so the lit office floors there show through it.
8. **V9 is rendered at full quality: `out/mimei-koi-city-v9-1920x1080.png`, `.mp4` (22 s), `.html` (6.2 MB, self-contained); live at `http://localhost:8941/index.html?assets=assets_v9&deep=1&tone=3&v9=1`.** Made with `V9=1 TONE=3 TAG=v9 BASE=layers_v8 LAYERS=near ./final6.sh` (about 8 minutes: only the near layer changed, 278 s; far, mid and fg are V8's). Checked: the still at full size, four moments of the clip, the self-contained page = the still (0.006/255), V8, V7 and V6b opened now = their stills (0.006, 0.011, 0.015/255). Shown to the user, awaiting a rating.
9. Found at full size and fixed (page and packing only, then `FROM=out V9=1 TONE=3 TAG=v9 ./final6.sh`): the willow's strings were salt and pepper. Three causes: at the edge of a thin string the blended material id passed for a water screen (`t3` in `NEARBODY` now reads id 3 texel by texel and switches the water off there); empty pixels of the plate are black, so every string had a dark fringe, and the 1-sample depth pass gave neighbouring pixels of the tree different depths (`pack.py`, only with `V9` set: round material id 3 the empty pixels take the nearest colour and the whole tree gets one smooth depth); and the shimmer was a different value per small cell (now soft waves of noise running down the strings).

## V10: the three new pieces raised to the city's quality (brief from interview 9). Base = V9

The user on the full-quality V9: "i really like the city now it gives me the wow effect. but the holograms are kind of low quality compared to the rest of the city". All three fall short (their answer: "All three"). The V9 files are kept in `v9/`; V9 must keep rendering as it does (`v9=1`, `assets_v9`).
- **Why** (`out/v9_closeups.jpg`): the city is path-traced geometry with photographed materials. The dancer is a 686x480 film of the 1890s (dress burnt out to flat white, blobby edges, a flat cut-out on a sheet). The fish are one flat side-view drawing repeated; they add up to white where they crowd and light nothing. The willow's strings are thinner than a pixel (dotted lines) and its trunk cannot be seen.
- **Dancer (my call):** rebuilt in 3D: a figure with veils simulated as real cloth in Blender, rendered and still THROWN ON THE MIST by the projector (my call again: "picture on mist, done right", not a free-standing figure of light). The mist gets real depth (several layers, the picture mapped from the lamp), and rays of light stream from the lamp through her bright parts. She must read as a figure at every moment (the V9 weak point: bright cloth, no figure).
- **Shoal (the user's pick): "Tiny koi of light"**: the hero's shape in cold light, long fins and tail, no red. Real 3D bodies that turn and bank, real schooling movement, no white clumps, and their light on the tower's base and in the fog.
- **Willow (the user's pick): "Sway gently"**: every lamp drawn by the page as a point of light with its own glow (never thinner than a pixel), strings that swing a little in the wind, the trunk and branches visible and wound with light, light on the roof and in the fog.
- Steps: rough view -> rating -> full render.

## V10 as built (rough stage)

**The rough view `out/v10_rough.jpg`, 14 seconds of it moving (`out/v10_rough.mp4`) and a before/after sheet of the three pieces (`out/v10_before_after.jpg`) are shown to the user and wait for a rating.** Live: `http://localhost:8941/index.html?assets=assets_t6&deep=1&tone=3&v10=1` (the page server does not survive a restart of the Mac or a long pause: `cd web && python3 -m http.server 8941`). V10 is on only with `v10=1` / `window.V10` on the page and `V10=1` in front of `t6.sh` / `final6.sh`; without it everything is V9.
1. **The dancer** is no longer the film of the 1890s. `dance10.py`: a woman (Blender Studio's human base mesh, CC0, fetched into `models/human/`, not in the repo) with a fitted top, a full circle skirt and two wing veils, each a pleated fan along the arm and on along a wand she holds. Her arms draw slow circles while she turns; the silk is simulated as cloth (`do=sim`, three rounds of 8 s, the third kept: 7 min), rendered in grey on a black stage (`do=render`: 232 pictures of 640x448, 10 min) and packed as 108 film cells in two sheets (`do=pack` -> `web/assets/dancer_a.webp`, `dancer_b.webp`). Sheer silk and a white body, so it is the figure you see first and the veils as a paler shape round her.
2. **The mist** (`app.js`, the block "V10"): five thin sheets one behind the other (15 cm in all: at 90 cm her head and arms came out as rows of copies, because the street sees the sheets from the side), the film mapped onto each from the lamp, three depths looked up per sheet; shafts of light from the lamp through the fog, brightest where the film is bright, cut short by what stands in front; the lamp's glare low beside her. The film is thrown 46 m high, so she stands about 20 m tall and her veils sweep out past the bar and are lost there. `layout6.VEIL` with `V10` set: the bar 26 m wide, the lamp at (-47, 79, 58).
3. **The shoal** = 720 tiny koi of light: one fish modelled (body, long forked tail, back fin, two long side fins), drawn 720 times; each points where it is going and leans into its turns, the ribbon itself winds, bodies hide what swims behind them, fins are sheer, edges fade (no jagged pixels). White patches where the big koi is red. Their light falls on the walls and in the fog near them (`shoalLight()` in the layers' shaders, eight points along the ribbon). Same loop as V9.
4. **The willow**: `willow10.py` plans the tree once (trunk, limbs, twigs, 353 strings, 8300 lamps). `cyb6.willow10` builds only the trunk and limbs and its light on the roof (in the plate); the page draws every lamp as a point of light with its own glow, never smaller than a pixel, on strings that swing in gusts, plus the cords and a glow in the fog (`web/assets/willow.json`).
5. Checked on the rough: koi at t=4, 16, 33, 46, 58 (`V10=1 python holo7.py`: veil 20 m, willow 25 m from its line); the words on the round towers are readable; the self-contained page gives the same picture as the served one (0.003/255); V9, V8, V7 and V6b opened now give their own stills (0.005, 0.006, 0.014, 0.014/255); the clip has no broken frame (`web/clipcheck.py`).
6. Found on the way: smoothing edges with the browser's own multisampling gave half-black frames in Chrome on this Mac (left off); a power of a negative number in the fish shader gave one not-a-number pixel that the glow pass spread into a black block (guarded); a shader that does not compile leaves its thing out without a word (`clip.mjs` now prints such errors); small blue things come out blocky in ordinary JPEGs (`shot10.sh` saves at full colour detail).
7. Weak points I see: where each veil is gathered at her shoulder the pleats read as a small striped patch; the willow's trunk is dark and hardly shows; the shoal is now bluer and its fish larger than in V9.
8. Next: the user's rating -> `V10=1 TONE=3 TAG=v10 BASE=layers_v9 LAYERS=near ./final6.sh` (only the near layer changed: about 8 minutes) -> still, clip, page.
9. 29 Nov, the working method: `STATE.md` (one page, read first); `verify.sh` (every check that is a number in one command, PASS/FAIL lines; `final6.sh` ends with it; `web/clipcheck.py --keep` only looks); a runner on SWE 2.1 for command work (profile `koi-runner`, skill `koi-run`). A full V10 made in another chat on 24 Nov is set aside in `_undone_v10final/`; its near layer fits today's scene files, so the full version needs no Blender render (`STATE.md`, "Next step").
10. **Full quality, 29 Nov:** `out/mimei-koi-city-v10-1920x1080.png`, `.mp4` (22 s, 660 frames), `.html` (7.1 MB), live in `web/assets_v10`. No Blender render was needed: the near layer rendered on 24 Nov (249.6 s, 160 samples, the same scene files) was moved back from `_undone_v10final/` and the runner ran `FROM=pack V10=1 TONE=3 TAG=v10 BASE=layers_v9 LAYERS=near ./final6.sh` (about 5 minutes; the clip came out with no broken frame at the first try). `verify.sh`: all PASS. The pleat patches at the dancer's shoulder still show when enlarged. Waiting for the user's rating.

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

Needs: Blender 4.2 LTS, Python 3 with `numpy scipy pillow`, Node 18+ (only for the page tools). A graphics card makes everything far faster: add `dev=gpu` to the build arguments (Metal on a Mac, OptiX/CUDA/HIP/oneAPI elsewhere; without it the render stays on the CPU).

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
| `sides5.py` | V5 sides: the three sketches (`sk=a|b|c`) |
| `sides6.py`, `layout6.py` | V6 sides (`v6=1`): clumps of sheer lived-in buildings; `layout6.py` holds every position and height |
| `back6.py` | V6 background (`v6=1`): dark giants in the storm cloud instead of the square office towers |
| `t6.sh`, `final6.sh` | V6 rough preview / full-quality render, pack, still, clip and page |
| `cyb6.py`, `screens6.py` | V6b: the cyberpunk layer of the sides (sign boxes, advert screens, lines of light, bracing, landing platforms, holograms, cables; V6c: the unseen lights beside every sign, the hero LED wall) and its artwork |
| `tanks6.py` | V6c: the gas works front right (gasholder with the hero screen, process structure, sphere, column) |
| `screens7.py`, `moon7.py`, `holo7.py` | V7: the cold artwork (white sign boxes, abstract screens, jellyfish, cold water and ring); the Moon for the page's sky; how close the koi comes to each hologram |
| `v6c/` | the V6c files as they were for the 40-50% rough view |
| `fronts8.py`, `poles8.py`, `screens8.py` | V8: fronts of flats with rooms behind the windows; utility poles and wires; aged sign faces and the two screen pictures |
| `dance9.py`, `plan9.py`, `view9.py`, `web/shot9.sh` | V9: the dancer's film cells for the picture on mist; the shoal's loop drawn over a still and checked; where a world point lands in the frame; a quick still of the V9 page |
| `v8/` | the V8 files as they were for the 93-94% render |
| `dance10.py`, `willow10.py`, `web/shot10.sh`, `web/clipcheck.py` | V10: the 3D dancer (simulate, render, pack); the willow's plan and `willow.json`; a quick still of the V10 page; finds and deletes broken clip frames |
| `v9/` | the V9 files as they were for the 98% render |
| `STATE.md`, `verify.sh` | one page on where the work stands (read first); every check that is a number in one command (still, page, clip, older versions, the koi's clearance) |
| `_undone_v10final/` | a full V10 made in another chat on 24 Nov, set aside on 29 Nov at the user's word (1.2 GB, not in the repo); see `STATE.md` |
| `models/human/` | Blender Studio's human base meshes (CC0, 49 MB; fetched, not in the repo) |
| `tex/dance/` | the 1890s dance film the dancer is cut from (fetched by `dance9.py`, not in the repo) and `CREDITS.json` |
| `v7/` | the V7 files as they were for the 90% render |
| `tex/nasa/` | the public-domain NASA pictures used on the two big screens, with `CREDITS.json` |
| `ads6c.py`, `screens6c.py` | V6c artwork: the two product shots (Blender), then the hero pictures, the glitch screens and the sign boxes |
| `plan6.py`, `plan6v.py` | draw the volumes of `layout6.py` over the far layer, to check what they cover |
| `t5.sh` | rough page preview of one V5 sketch |
| `lib.py` | shared helpers (materials, mesh builder) |
| `screens*.py` | draw the screen and sign textures into `gen/` |
| `pack.py` | turns rendered layers into page assets |
| `web/` | the live page: `app.js` (koi, water ripples, rain, fog, parallax), assets per version |
| `tex/`, `models/`, `fonts/` | photographed CC0 materials (ambientCG), Poly Haven models (air conditioner, shrubs, the tree), Noto fonts |
| `layers/` | full-quality far layer (centre + sky), reused by every side attempt |
| `out/` | stills, clips and self-contained pages of V1-V3, V4 rough previews |
| `refs/` | the reference pictures the sides should take their mood from; `refs/v6/` holds the scripts that made the V6 example board and `projects.json` (title, artist, link of each picture); `refs/v7/` the same for the second board, `refs/v8/` for the sky board, `refs/v9/` for the hologram board (`find.py` search, `big.py` and `dl.py` larger copies, `asproj.mjs` project details, `chk.py` large check sheets, `board.py` the board) |
| `v1/ v2/ v3/` | script snapshots of the earlier versions |

Not included: the tree model `models/jacaranda_tree` (286 MB, its .blend is over GitHub's 100 MB limit; get it with `cd models && python3 phdl.py jacaranda_tree`, on a Mac with python.org Python prefix `SSL_CERT_FILE=/etc/ssl/cert.pem`), the raw layers (`layers_s5*`, `layers_v5a*`, `layers_t6*`, `layers_v6*`; the V6 far layer alone takes 28 minutes on an Apple M1), the rough V6 page assets (`web/assets_t6`), the reference pictures (`refs/v6/`, `refs/v7/`, `refs/v8/`, `refs/v9/`: `thumbs`, `full`, `sheets`, `picked`, and `out/v6_board.jpg`, `out/v7_board.jpg`: other artists' work), Blender itself, `web/node_modules` (`npm install`), the raw frames of the clips, and the old per-version raw layers (they can be re-rendered).
