# Handoff — MIMEI

**Updated:** 15 December (the city moves)
**Status:**
- **The new city (14 Dec):** workspace 1 is a new city, one rendered picture
  made in the koi-kit project (outside this repository) and approved by the
  owner at 95% (`kit_city17_B3`). The koi city is out of the site: he said
  "we're starting over". `src/desk/city.js` replaces `koi.js` with the same
  interface; `tools/citydesk.py` brings the picture and the unit windows'
  lights in (`assets/city/`, `src/data/city.js`); `assets/koi/`,
  `tools/koidesk.py` and `src/desk/koi.js` are deleted; the walls of
  workspaces 2 to 4 are made from the new picture (`tools/citywall.py`).
  The twelve units are one column of windows on the dark tower right of the
  centre; the lesson's name stands under that tower. See "The city desk" in
  §6 and DESIGN.md §4. **Not built yet, and agreed with the owner:** a
  smooth, minimal way into a lesson; a final, larger render (the picture is
  1920 × 1080 and is stretched on a Retina screen). Wherever an older entry
  below says "the koi city", read "the city".
- **The city moves (15 Dec):** the owner watched the page and all three
  review films. He said "Yes fixed" about all four faults and on 16 Dec
  chose this version for the site. Both sharks of
  light swim round the city in slow ovals (one round in 80 s), passing
  behind the towers, with their light travelling over the roofs and
  streets, and the traffic flows. He had turned down a first version in
  which the sharks only swam where they were. Everything that moves was
  rendered in the kit and comes as two looping films laid over the city
  without sharks and cars. See "What moves" in §6.
- **Workspaces 2, 3 and 4 are a riced tiling desktop over the koi city**
  (`styles/45-rice.css`, loaded after `44-mist.css`; DESIGN.md §5, first
  block). See-through square tiles with 14px gaps, a title strip on each, the
  one in focus in tower pink; a bar of floating blocks with the window in
  focus in the middle; one fixed-width face (M PLUS 1 Code); the walls are the
  koi city out of focus (`tools/koiwall.py`). Workspace 3 kept its layout;
  workspace 4 became four tiles; the lesson page draws its number as cells,
  its facts, step rules and a map tile. The older entries below describe the
  layers underneath, which still load.
- **The koi desk (30 Nov; replaced on 14 Dec, see above):** workspace 1 is now the koi city, live
  (`src/desk/koi.js`, scene files in `assets/koi/scene/`, copied by
  `tools/koidesk.py` from `koi-city/web`). Each unit is a window on the near
  building at the right: finished units burn cold, the unit you are in is the
  warm lamp, a bracket marks the unit of the lesson shown and its name stands
  beside it. The bracket and the name are the real button `#cr-sign`. See
  "The koi desk" in §6 and DESIGN.md §4.
- **The clean desk (30 Nov, later the same day, the owner's order):** nothing
  lies over the city. On the picture there is only the clock (always), the
  未 mark with workspaces 01–04 (up with the mouse, `Esc` or `Tab`) and the
  lesson's bracket and name (up with the mouse or a key, then they fade; the
  unit windows stay lit). Gone from the desk: the weather word, the date,
  the stranger's line, tonight's goal and the week, the notes, the sound
  button, the Night/Ice toggle, the gear and its popover, the halo behind
  the clock and the dark bands. `N to revisit` moved to Settings
  (`#oss-revisit`, tile "what you have done"). The scene is always drawn
  with at least 1920 × 1080 pixels (`KOI_EMBED.full`, `koi-city/web/app.js`
  `minDPR()`); a slow machine loses frames, not sharpness.
- **No light scene (30 Nov):** Ice is removed site-wide. `sceneFor()` gives
  only `night` or `late`, `state.scene` is always normalised to `night`,
  Settings has no scene control, and every `:root[data-scene='ice']` rule is
  deleted, and so are the wall `assets/walls/city-ice*.webp` and
  `assets/crane/mark-slate.webp`. Still in the code, unreachable: the `ice`
  rows in `src/ui/margins.js`, `src/ui/drift.js` and `src/core/ambience.js`.
- **A lost click, fixed (30 Nov):** a window that repaints itself when it
  gains focus (Settings does) replaced the button under the pointer before
  the click landed, so a click held for a normal 120 ms did nothing (0 of 6
  in a probe; 6 of 6 after). `src/core/wm.js` `focusWindow()` now runs a
  pointer-started focus hook after the pointer is up (`afterPointer()`),
  not on the next frame. The fault dated from 11 Nov.
- **Not done yet:** the way into a lesson is a plain short fade; the real
  opening transition is still to be found with the owner.
- **The old crane desk is deleted (30 Nov, the owner's yes):**
  `src/desk/world.js`, `stage.js`, `atmos.js`, `weather.js`, `life.js`,
  `led.js` and its pictures in `assets/crane/` (the three city plates, hook,
  glass and the masks). They are in git history. Kept because something
  still imports them: `roads.js` (the traffic of workspaces 2 to 4,
  `src/ui/drift.js`) and `ledfont.js` (`pages.js`).
- Workspaces 3 and 4 are **the cab** (`moodboard/v9-cab/BUILD.md`): the
  manual, the terminal, the files and settings on panes of glass over the
  desk's city, out of focus, in tonight's scene (Night or Late, both
  dark); the window in front has a warm lamp edge. The icon strip
  (the rail) is gone: the slim bar names this workspace's windows. The
  manual is set like a lesson page in a man page's frame, and the terminal
  greets you with the 未 mark. The skull garden and the bone-and-oxblood
  shell are retired from the screen.
- Workspace 2 is **the study** (`moodboard/v10-study/BUILD.md`), which
  replaced the climb in v10: one lesson at a time on one big pane of glass
  over the city, the outline of its steps and checkpoints down the pane's
  left edge with a warm lamp on the step you are reading, and the scripts in
  a drawer that slides out on the right (`S`). The cab's slim bar stays, and
  its middle shows the lesson's steps. The weather keeps to the margins.
- **Glass and drift** on workspaces 2–4: every pane has an edge of light, a
  faint sheen and grain, and a deeper blur at full effects
  (`styles/43-glass.css`); the city's traffic drifts slowly behind the glass
  (`src/ui/drift.js`).
- **No XP and no ranks** anywhere on screen. Progress is checkpoints reached
  (210 in the course): in the lesson's outline, in the goals window, in
  settings and in the bar.
- Workspace 1 was the **crane desk** from `moodboard/v7-crane` until 30 Nov
  (a view from a tower crane, an LED sign on the hook); it is the koi desk
  now, with the same corner clock; of the menu only the workspace switch is
  left (see the clean desk above). The four-panel desk (Now,
  Today, Queue, the flock), the WebGL black hole and three.js are gone.
- **Ossuary is now MIMEI** (未明, the hour before dawn) everywhere you can
  see. The internals keep their old names on purpose, so nothing saved is
  lost.
- `DESIGN.md` describes what is on screen. The tests were rewritten for the
  desk, then for the climb, then for the cab; the specs that still reach for
  the climb are the next job (§9). The old visual baselines went with the old
  desk: the first run on the Mac writes new ones (§3).

`DESIGN.md` is the design authority. `moodboard/v7-crane/BUILD.md` (the desk)
and `moodboard/v9-cab/BUILD.md` (the manual and settings) have the decisions
agreed on 5 Nov 2026, and `moodboard/v10-study/BUILD.md` has the lessons'
(the study; `moodboard/v8-climb/` is the retired climb). Where this file and
`DESIGN.md` disagree, trust `DESIGN.md`.

---

## TL;DR for the next agent

- A **no-build** static site: plain ES modules + CSS, served over HTTP.
  `./serve.sh` → `http://localhost:8925`.
- The fiction: a small Linux called **MIMEI** around a real Roblox Luau
  course. Nothing in the browser runs Luau; every script goes into the
  learner's own Roblox Studio.
- Four workspaces (`Alt+1…4`): **1 desk** (the whole screen, no bar),
  **2 lessons** (the study: one pane of glass, the slim bar), **3 manual**
  (Terminal and Files open here, from the bar or the apps menu),
  **4 settings**.
- **The cab** (workspaces 3–4, DESIGN.md §2–§3, §5):
  - the look: `styles/41-cab.css` (loaded last but print; it redefines the
    shared tokens on `:root`, for Night and Late).
  - the scene and the wall: `src/ui/cab.js` (`paintCab()`: `data-scene` on
    `<html>` and `<body>`, the 未 mark, the soft city through
    `core/walls.js`). The walls are `assets/walls/city-{night,late}.webp`,
    made by `tools/assets.py` (its `city` picks) from `assets/city/city.avif`.
  - the bar: `src/ui/bar.js` (workspaces `01`–`04`, this workspace's windows
    as words in `#bar-task`, the readouts). There is no rail.
  - settings has no scene control (Ice is gone); it has the `to revisit` row.
- **The desk** (DESIGN.md §4):
  - the picture: `src/desk/city.js` + `assets/city/` (one 2D canvas, one
    picture of 580KB and 46KB of lights, loaded the first time the desk is
    seen), drawn at the screen's own pixels. The same city at Night and
    Late; nothing lies over it.
  - the lesson's button is a real `<button id="cr-sign">` over the bracket
    and the name: `←`/`→` go through every written lesson, `Enter` or a click
    opens it on workspace 2 with a short fade, `m` opens its manual.
  - the bracket and the name show only after the mouse moved or a key was
    pressed (`ui.nk` in `desktop.js` → `world.wake` in `city.js`).
  - the workspace switch (mouse, `Esc` pins it, `Tab`): the 未 mark and
    01–04. Nothing else: sound, motion, the goal and revisit are in Settings.
  - DOM, keys and the switch: `src/ui/desktop.js` + `styles/35-desk.css`. Tonight:
    `src/core/nights.js`. Sound: `src/core/ambience.js` + `sound.js`.
    Start-up: `src/ui/boot.js`.
- **The lessons** (DESIGN.md §5):
  - the page and its place: `src/ui/session.js` (the lesson body, the step
    you are on, scripts, runbooks, probes, `checkpoints()`, `goStep()`,
    `goCheckpoint()`, the end card `.st-end`).
  - the screen: `src/ui/study.js` (the panes, `layout()`, the outline and
    its lamp, the scripts drawer, the bar's lent words, the course overlay)
    with `src/ui/margins.js` (the weather around the glass).
  - styles: `styles/38-study.css` (the study, all scoped to `#study`) and
    `styles/37-lesson.css` (the page's parts); the glass of every pane is
    `styles/43-glass.css`, and the traffic behind it is `src/ui/drift.js`.
- The store key stays **`ossuary-1`** and the test surface stays
  **`window.ossuary`** (now with `desk()`, `nights()`, `study()` and
  `cps()`). New store keys:
  `scene`, `goalMins`, `nights`, `unitsSeen`, `mimei`.
- Removed: `src/fx/*` (black hole, flock, dive, lens, clock), `vendor/three/`,
  the old desk panels and their tests, the old visual baselines; with the
  cab, the rail (`src/ui/rail.js`) and the skull-garden wall. They are in
  the git history.
- 237 tests in 18 specs: 231 functional, all passing here (Linux Chromium,
  no GPU, 2 workers), and 6 visual, whose baselines need the Mac.
  `browsercheck`: 41/41. Lints clean.
- `proto/` (gitignored) holds the older prototypes. The crane prototype was
  delivered as its own zip; the brief, the plan and three stills of the
  finished desk are in `moodboard/v7-crane/`.

---

## 1. What this project is

MIMEI is a quiet desk for learning Roblox Luau from absolute zero. Nothing in
the browser executes Luau: every script is meant to be typed into the
learner's own Roblox Studio, and this site is the workstation around that
loop.

| the course | the machine |
|---|---|
| the course | the filesystem at `~/roblox-luau` |
| a unit | a directory (`unit-03-decisions/`), a roman numeral on the desk |
| a lesson | a **session**: one lesson on the study's pane of glass |
| a cheatsheet | a **man page** |
| a goal | a checkpoint the machine tracks |
| a Studio task list | a **runbook** |
| a predict question | a **probe** |
| a folded solution | `solution.lua` |
| progress | **checkpoints** reached (210 in the course); tonight's study time and the week |
| the desktop | the **desk**: a city at night, each unit a lit window on one tower |

The whole course is real content in `content/*.md`, merged into
`src/data/course.js` (52 written lessons in 12 units).

---

## 2. Run it

```bash
./serve.sh                 # http://localhost:8925
./serve.sh 3000            # another port
```

No build step. `file://` will not work because lesson markdown is fetched at
runtime.

Useful URL knobs:

- `?noboot` — skip the start-up (the dark while the first picture loads).
- `?fx=0..3` — pin the effects level (and so the desk's motion: 0 Still,
  1 Calm, 2–3 Full).
- `?time=23:47` — pin the desk's clock and scene (01:30–05:00 gives Late).
- `?scene=night|late` — force the scene on every workspace.
- `?manual` — drive the desk by hand: `window.STEP(dt)` advances its clock,
  for frame-exact films.
- `#/2.1` — open a stop on workspace 2.
- `Alt+1` desk · `Alt+2` lessons · `Alt+3` manual · `Alt+4` settings.

Use `http://localhost:8925/` everywhere: progress lives in `localStorage`,
which is per origin, so `127.0.0.1:8925` is a second, empty store.
Playwright runs its own server on **8928** (at `127.0.0.1`, always a fresh
profile).

---

## 3. Tests, lint, screenshots

```bash
npx playwright test                       # the full suite
npx playwright test tests/desk.spec.js    # the desk
npx playwright test tests/a11y.spec.js    # axe + contrast + keyboard

python3 tools/lint_css.py                 # or npm run lint:css
python3 tools/lint_lessons.py             # or npm run lint:content
```

**First run on the Mac: write the visual baselines.** There are none in the
repo (the old ones showed the old desk). Run

```bash
npx playwright test tests/visual.spec.js --update-snapshots
```

then open `tests/visual.spec.js-snapshots/` and look at the six pictures
(`ws1-desk`, `ws1-desk-menu`, `ws2-lesson`, `ws3-man`, `ws4-settings`,
`launcher`; the last three are the cab now) before committing them. After
that, a failing visual test means: read the diff images in `test-results/`
first, update second.

Current status:

- 231 functional tests in 17 specs, run on Linux Chromium without a GPU
  (see §9). The 6 visual tests need the Mac for their baselines.
- `lint_css`: clean. `lint_lessons`: `ok`, no `warn:` lines.
- `tools/browsercheck.py`: all 41 checks across 9 cases pass (run here
  through a stand-in for the Mac's Chrome).

### Playwright quirks

- The suite uses the **system Chrome** (`channel: 'chrome'`); browser
  binaries are not installed. A one-off script should launch
  `chromium.launch({ channel: 'chrome' })`.
- Config: `playwright.config.js`, 1 worker (set on 30 Nov, when two live koi cities at full HD on one graphics card made a different test lose each run; not tried with more since the new city), 1 retry, viewport 1600×1000,
  autostarts a python http.server on 8928.
- Visual shots: `?noboot&fx=0`, reduced motion, the bar clock fixed, the
  desk pinned with `?time=23:47`, the desk's rain and snow canvases masked.
- Under heavy CPU load a few timing tests (the LCP budget, the longest
  blocking task at a cold start, the cold-link keys) can miss, even on the
  retry; they pass alone. Do not chase them unless they fail alone.
- On an idle machine the opposite happens: a test can read the page before
  it has settled. Two did, every time, on 15 Dec, and now wait for what
  they measure: axe on the launcher ran inside its 160 ms fade-in (dark
  words on half-faded pink), and the terminal's place at phone width was
  read before the stacked machine had brought the window into view (it
  does that on the next frame, `wm.js`). Neither had to do with the city.

### Screenshots

```bash
python3 tools/shots.py --w 1600 --h 1000 --acts "" --no-sheet
```

For exact CSS pixels use Playwright with `deviceScaleFactor: 1`. For the
desk, add `?time=23:47` (and `&fx=0` for a still frame).

---

## 4. File map

```
index.html                 shell markup; loads styles 05→00→…→36→35→37→38→39→41→60
serve.sh                   local HTTP server (8925)

src/main.js                cold start: content, start-up, desk, bar, keymap, hash;
                           the window.ossuary test surface
src/core/
  state.js                 the one localStorage store (ossuary-1): ticks (and so
                           checkpoints: totalCps, TOTAL_CPS = 210), scene,
                           goalMins, nights, unitsSeen; export/import
  nights.js                tonight's study time and the week
  ambience.js, sound.js    the city at night + soft clicks, made in the browser
  wm.js                    tiling window manager (workspace 1 keeps no windows)
  effects.js, keys.js, journal.js, rice.js, walls.js, md.js, find.js
src/desk/                  the desk's picture
  city.js                  the city: the picture, the unit windows, the bracket and the name
  scenes.js                Night or Late (by the hour)
  roads.js                 the road lines the traffic of workspaces 2 to 4 follows (ui/drift.js)
  ledfont.js pages.js      what the lesson's name says (pages.js measures with ledfont.js)
  leap.js                  Enter: the view tips down and falls into the city
  clock.js                 one clock for every animation (STEP under ?manual)
src/ui/
  desktop.js               workspace 1: the sign button, the corner, the menu, keys
  boot.js                  the start-up (dark → desk fades in → sign powers on)
  study.js                 workspace 2, the study: the panes, layout, the outline
                           and its lamp, the scripts drawer, the course overlay
  session.js               the lesson: body, place, scripts, ticks, the end card
  margins.js               the weather around the glass (never on a pane)
  drift.js                 workspaces 2–4: the city's traffic behind the glass
  cab.js                   workspaces 3–4: the scene on <html>/<body>, the mark,
                           the soft city
  bar.js                   the cab's bar: 01–04, this workspace's windows as
                           words (on 2, the lesson's steps), the readouts
  course.js, goals.js, man.js, settings.js, launcher.js,
  tty.js, files.js, journal-view.js, window.js
src/data/course.js         GROUPS LESSONS GOALS TASKS PREDICTS (merged content)

styles/
  35-desk.css              the desk and the start-up (Inter + IBM Plex Mono)
  36-riced.css             the shell's structure: bar, seat, windows, tty, files,
                           launcher (its colour is overridden by 41)
  41-cab.css               the cab: the live tokens (Night/Late, Ice), glass, the
                           lamp edge, the bar, the manual as a lesson page,
                           settings, the launcher
  38-study.css             workspace 2, the study (Inter + IBM Plex Mono, #study)
  43-glass.css             the glass of every pane: edge, sheen, grain, deep blur
  44-mist.css              the mist round (workspaces 2 and 3 as a shell)
  45-rice.css              workspaces 2 to 4 as a riced tiling desktop over the koi city (loads after 44)
  37-lesson.css 39-strangers.css   the page's parts; small shell fixes
  20-bar, 21-rail, 30-deck, 34-noctalia         legacy, NOT linked — ignore

assets/crane/              the 未 mark (mark-snow.webp) and the icon; the crane desk's
                           pictures were deleted on 30 Nov
assets/walls/              the cab's wall: city-night/-late.webp (+ @320),
                           soft, about 6 KB each
assets/fonts/              self-hosted WOFF2 + licences (Inter is new)
content/*.md               lesson truth (lessons.md + unit-3..12.md)
tools/                     lints, probe, browsercheck, screenshots, content merge
tests/                     the Playwright suite (helpers.js: deskMenu, showScript,
                           readStep, stepMap, study; climbMenu and
                           climbMenuClose still drive the retired climb, §9)
moodboard/v7-crane/        BRIEF.md and BUILD.md: why the desk looks like this
moodboard/v8-climb/        BUILD.md: why the lessons looked like this until v10
                           (the climb, retired); mast photos; climb-*.jpg;
                           proto/climb.css
moodboard/v9-cab/          BUILD.md: why the manual and settings look like this;
                           stills (cab-*.jpg)
moodboard/v10-study/       BUILD.md: why the lessons look like this now, the glass
                           and the drift; stills (*.webp)
```

`_old/`, `vibe/`, `style-tiles/` and `moodboard/` are reference material: do
not delete them or treat them as production.

`assets/crane/` now holds only the 未 mark and the icon (converted once from
the prototype's sources). If you replace one, keep the file name and the
pixel size.

---

## 5. The design contract (short version)

From `DESIGN.md`:

- **One look.** The desk is the city; the lessons (the
  study) and the manual and settings (the cab) are panes
  of glass over the same city, out of focus. Night and Late, both dark,
  warm light only at the lamp. No theme picker, no wall picker, no accent
  colour.
- **Type.** Inter for words and IBM Plex Mono for code, everywhere.
- **Real numbers only.** No XP, no ranks: progress is checkpoints reached.
- **No fake data.** Every number comes from the course, the clock or the
  learner's saved state. The ambience is mood and never pretends
  otherwise: it is made in the browser.
- **Content is truth.** Never edit `content/*.md` to fit the design.
- **The desk is the first screen**: the city, its unit windows and the corner clock;
  the workspace switch and the lesson's name come with the mouse. Nothing lies over the picture: no bar, no windows, no panels, no halo, no bands. It
  fits without scrolling from 1280×800 to 1920×1080.
- **A lesson is the study**: one at a time on one pane of glass under the
  cab's slim bar, the weather in the margins and never on the words.
- **Copy is plain English.** The Linux flavour lives in the chrome, the
  terminal and the man pages.

Read `DESIGN.md` for anything visual; this summary is not enough.

---

## 6. What just shipped: the study (and the cab and the crane desk before it)

### The rice round (workspaces 2, 3 and 4)

- **One stylesheet on top.** `styles/45-rice.css` comes after `44-mist.css`
  and is scoped to `body:not([data-ws='1'])` (shared parts) and
  `body[data-ws='2'|'3'|'4']`. It defines its own scheme as variables;
  Late only changes the wall.
- **What the page makes for it** (all decoration, `aria-hidden`, hidden
  everywhere by one base rule at the top of the sheet and shown by scoped
  rules): `.qh-num`, `.qh-info`, `.qh-sw` and `.st-rule` in
  `src/ui/session.js` (`numArt`, `factsFor`, `stepHeads`); `.rd-map` and
  `.wb-strip` in `src/ui/study.js` (`paintMap`, `fitMap`, `placeMap`; the
  count in `.qh-have` is kept in `paintOutline`); `#bar-win`, `.mod-word`
  and `.mod-key` in `index.html` + `src/ui/bar.js` (`paintWin`);
  `.set-meter` in `src/ui/settings.js` (`meter`).
- **Walls.** `tools/assets.py` picks are flagged `city=<recipe>` and made by
  `tools/citywall.py` from `assets/city/city.avif` (the desk's picture).
  Run `python3 tools/assets.py --force` after changing a recipe; each wall
  must stay under 64 KB (`tests/perf.spec.js`). `tools/mist.py` is no longer
  called by any pick.
- **Face.** `assets/fonts/mplus-1-code.woff2` (variable, 100–700), declared
  in `styles/05-fonts.css`, licence in `assets/fonts/LICENSE-MPLUS1Code.txt`.
- **Widths.** `src/ui/study.js` still computes `--pw`, `--pw-open`,
  `--bench-w`; the sheet overrides `--ow` (tree) and adds `--mapw` (map),
  `--lw` / `--lx` (the pane's width and place).
- **How it was found.** The roughs and the owner's words for each are in
  `koi-city/STATE.md` and `koi-city/HISTORY.md`; the rough files are
  `koi-city/web/ws2/r2*.{css,js}` and `r3.{css,js}` (not loaded by the site).

### The mist round (workspaces 2 and 3), on `hoplite/mist-glass`

The newest layer, and not merged. The brief, the user's choices in order, and
the part-by-part table are in `moodboard/v11-mist/BRIEF.md` and `BUILD.md`.
Sharp edges for the next agent:

- **One stylesheet.** `styles/44-mist.css` loads last and is scoped to
  `body[data-ws='2']`, `body[data-ws='3']` and `#study`. Keep it that way; the
  desk and settings are fenced off and the user must approve changes there.
  The one exception is the top bar (`#bar`, near the end of the file), which
  shows on 2, 3 and 4: the user asked for a plain Linux bar wherever it shows.
  `bar.js` no longer draws the dots or the gliding lamp, and no longer takes
  words lent by a workspace (`lendBarMiddle` is gone; the lessons' steps live
  in the outline and the session bar). The logo image stays in the DOM,
  hidden (`wallpaper.spec.js` reads its source).
- **The panel** (`#panel`, the last block of `44-mist.css`) holds
  `#bar-task`, the window words, along the foot of 3 and 4. `--panel-h`
  shortens `#shell` there so the seat (and every tiled window) ends above it;
  `wm.js` re-tiles through its ResizeObserver. It is hidden on 2 and under
  620px, where `--panel-h` is 0.
- **Layout.** `study.js` `layout()` makes the pane full width (`--pw`); with
  the scripts drawer out it shrinks to `--pw-open` and the drawer takes the
  right side, or the drawer comes over the page when the pane would drop under
  760px. The weather's hole follows the pane.
- **Shell text is real data.** Slugs come from step and lesson titles (the
  same rule in `study.js`, `session.js` and `files.js`); never hand-write them.
  Visible slugs and tree glyphs are `aria-hidden`, and the full title is in a
  `.sr-only` span, so screen readers hear words, not dashes.
- **Manual.** The head keeps `NAME(SECTION)` left and the shelf count right
  (`tests/man.spec.js` reads `.r`); the less-style footer (`.seg.pg`) names the
  page. The indent is a custom property (`--mi`) stepped down by container
  queries on `.man`.
- **Tests that moved with the design.** The outline buttons carry an
  `aria-label` with the full title (label-in-name, `course.spec.js`); the
  visible slug is `.s`, the title `.t.sr-only`. Shell punctuation that tests
  read around (`#` before a step's kind, `/` after the stop number) is drawn in
  CSS. `Alt+Shift+M` cycles main → rows → columns. Test edits: a tiebreak in
  `wm.spec.js`'s swap test (the stack shares an x), and two tests that assumed
  workspace 3 opens with the manual alone (`wm.spec.js` Alt+Q, `shell.spec.js`
  bar) — it now opens with the manual, Terminal and Files (user's choice). The
  bar's workspace numbers are bare (`1`–`4`), so `shell.spec.js` expects those.
- **Walls** are 1600px at a per-recipe quality to stay inside the 64 KB budget
  (`perf.spec.js`). Perf tests are timing-sensitive; on a slow sandbox run
  them with `--workers=1`.
- **Walls.** `tools/mist.py` regenerates the fog walls from the project's own
  plates. The user's reference images must never ship.
- **Playwright** needs Chrome at `/opt/google/chrome/chrome` (`channel:
  'chrome'`). In a sandbox where Chrome lives elsewhere, symlink it there. A
  timed-out run can leave `http.server` on 8928 holding the port; kill it.

### The study (workspace 2)

What it does is in DESIGN.md §5; why, in `moodboard/v10-study/BUILD.md`. How
it hangs together:

- **The page and the screen.** `session.js` paints the lesson into
  `#st-scroll .doc` (the title block, a quiet head `.st-sh` over each step,
  code wells, Output panels, runbooks, probes and the end card `.st-end`),
  keeps the place and lists the checkpoints in page order (`checkpoints()`).
  `study.js` owns everything around the page and never touches its body.
- **Layout** (`layout()` in `study.js`): one geometry for the reading pane,
  the drawer and the outline (`geo`), worked out again on every resize. The
  gap is 14px (10px under 900px), the drawer 28% of the width between 360
  and 440px, the page at most 1040px. Under 760px wide the drawer comes over
  the page (`bench-over`); when the page would be narrower than 720px the
  outline folds away (`no-outline`). The pane and the drawer move on
  transforms only, so nothing reflows.
- **The outline** (`nav.rd-outline`): a button per step (`.ro-step`) and per
  checkpoint (`.ro-cp`, `.done` once reached), one tab stop walked with the
  arrows, Home and End (`onOutlineKey()`); `aria-current` marks the step
  being read, and the lamp (`.ro-lamp`) glides to it (`placeLamp()`).
- **The drawer** (`#rd-bench`, `setDrawer()`): `S` or the scripts button
  (`.rd-sbtn`, `aria-controls="rd-bench"`) opens it and `Esc` closes it;
  `state.scripts` remembers it, and it is `inert` while away.
- **The bar lends its middle** (`lendBarMiddle()` in `bar.js`): the study
  hands over the steps as words and `paintLent()` draws them with the lamp
  dot (`.bt-lamp`); `fit-1` and `fit-2` when room runs short.
- **The weather** (`margins.js`) is cut round the pane, and round the drawer
  when it is out, with a 36px feather; one frame and stop on Still.
- **Glass and drift.** `styles/43-glass.css` gives `.win` and the study's
  panes their edge, sheen and grain and, at fx 3, the deeper blur behind a
  lighter fill. `src/ui/drift.js` draws the traffic on one canvas behind the
  glass on workspaces 2–4: 24 fps at most, 12 at fx 1, one frame at fx 0 or
  with reduced motion; a half-size backing store; stopped while hidden or
  booting.
- **The test surface.** `study()` reports the scripts, `courseOpen`, the
  drawer (`open`, `mode`), the outline (`here`, `steps`, `cps`, `shown`), the
  scene, the motion, the geometry (`geo`) and the weather; `drift()`
  reports the traffic.

### The cab (workspaces 3 and 4)

What it looks like is in DESIGN.md §2–§3 and §5; why, in
`moodboard/v9-cab/BUILD.md`. How it hangs together:

- **One scene for the machine.** `sceneNow()` (ui/desktop.js) is the only
  answer: `night`, turned into `late` by
  the clock from 01:30 to 05:00, or `?scene=night|late`. `paintCab()` puts it on
  `<html>` and `<body>` as `data-scene` on every workspace change, every
  30 s, keeps the 未 mark (snow) in the bar and the terminal,
  and paints `city-<scene>` through `core/walls.js` (with its LQIP).
- **Tokens, not overrides.** `41-cab.css` redefines the shared tokens on
  `:root` (`--fg…--fg-4`, `--surface-solid`, `--pane`, `--accent` = the
  text colour, `--lamp`), so older rules that read them follow without being
  rewritten. Small text is solid hex and measured (a11y, both scenes); the
  desk keeps its own scoped tokens (`--cr-*`).
- **The bar** (`bar.js`): `HOME` lists each workspace's own windows (3:
  man, tty, files; 4: settings), `windowsHere()` (core/wm.js) adds anything
  moved there. A word is a real button with `aria-pressed`; clicking the one
  in front hides it, any other is `summon()`ed (core/keys.js, which logs it).
  The repaint is keyed, so the keyboard stays on the same word.
- **The manual** keeps `man.js`'s markup; the lesson look is all CSS, with a
  container query (`.man`, under 560px) for the narrow pane beside the
  terminal and the files: there a line's note drops under its code.
- **The terminal** opens on the 未 mark (`tty.js` `markImg()`, the snow
  picture from `assets/crane/`), the same mark as the bar's.
- **The wall** is made, not drawn: `tools/assets.py` blurs the desk's plates
  (`soft` picks: 768px wide, radius 5, q62) into `assets/walls/`, and
  regenerates `src/data/walls.js`. Only tonight's city loads (~6KB).
- **Removed:** `src/ui/rail.js` and its CSS (`#rail`, `--rail-w`, the stack
  dock), the skull garden (`assets/walls/skull-garden*.webp`; the source
  JPEG stays in `assets/`), the terminal's PETSCII mark, the old peek wording
  ("wallpaper only" is "the city only").

### The city desk (workspace 1)

What it does is in DESIGN.md §4. How it hangs together:

- **The picture is made elsewhere.** The koi-kit project (a folder beside
  this one on the owner's Mac, not in this repository; its notes are
  `koi-kit/STATE.md`) builds the city in Blender and renders it on a cloud
  machine. Three of its tools matter here: `units.py` renders the light of
  each unit window alone, `unitcomps.sh` puts each one into the picture
  (cold and warm), and this repository's `tools/citydesk.py` turns the
  result into what the site loads:
  `python3 tools/citydesk.py --kit ../koi-kit --motion out/motion18` writes `assets/city/city.avif`,
  `city.webp`, `lights.webp`, `stage.avif`, `traffic.mp4`, `sharks.mp4`
  and `src/data/city.js`. The site never loads from the kit.
- **What moves.** The sharks circling the city and the traffic are made in
  the kit and come to the site as two films. The kit's tools, in order:
  - `orbit18_cloud.sh` runs `orbit.py course=18` for both sharks, every frame
    of one round (2400 frames, 80 s), hidden where the city is nearer.
    Their paths in `holo.py` begin at the still's positions and headings.
    `flight18.py` guides fins and tails clear of the surrounding buildings.
    See `koi-kit/ASTRA_NOTES.md` for the clearance and visibility checks.
  - A cloud render of the city with the sharks' light at 36 places round
    the two ovals gives that light on the roofs and streets; `motion.py`
    blends the two nearest places for each frame.
  - `traffic.py` and `lanes.py` render the vehicles alone, flowing along
    the kit's own lanes. From 640 source frames `motion.py` reconstructs
    800 frames for one period (26⅔ s). `softlights.py` places the head
    and tail lights at the exact time of each exposure rather than using
    the original render's flickering, undersampled points.
  - The stage is a cloud render of its own: the city without vehicles,
    sharks and their light. (Taking them out of the still afterwards left
    dirt on the walls.) `stagepage.py` packs it as `stage.avif`.
  - `motion.py` puts each frame together in scene light on the stage, with
    the stage's air and a glare of its own, and sends it through the
    picture's colour treatment. It writes each frame as two layers, `dim`
    and `add`: the stage times `dim`, with `add` laid over it as light, is
    that frame. The traffic's `add` is simply added (`lighter`), which is
    exact on the stage. The sharks' is laid with `screen`, because their
    film lies over the traffic's (see the limits below). `film18_cloud.sh`
    runs it on the cloud and joins the pieces. `polish18.py` softens the
    tiny light changes at the sharks' 80-frame joins and the loop boundary.
  - `citydesk.py` copies the stage and the films, holds what the page will
    show against ten moments rendered whole and prints how far off it
    is, and finds a block of the picture that no film touches, which the
    tests hold against the still.
  - `city.js`: `roll()` fetches the stage and both films once the picture
    is up (not under Still, not with the data saver), each film whole, so
    it loops from memory. `paint()` copies the stage, kept at the screen's
    pixels, and lays each film's two layers over it (`multiply`, then the
    blend `src/data/city.js` names for that film), the traffic's first.
    The films stand while the desk is away. Measured in Chrome on the M1
    with the city moving: 60 frames a second at 2880 × 1800.
  - Two films, because the traffic repeats three times in one round of
    the sharks: as one film it was several times as large. Both are H.264
    (High profile, 1920 × 2176, 30 frames a second): `traffic.mp4` is
    2.6MB (packed with finer colour than x264's default, so its red
    lights stay red: `chroma=` in `motion.py`), `sharks.mp4` 8.8MB.
  - Two things found by looking at the first films, both mended in
    `motion.py`. Read them before changing the traffic.
    - A vehicle's light shone through the towers in front of it (about
      3,500 pixels of a frame, as loose sparks on dark walls). Cause: the
      vehicles' render gives each pixel the distance of its first sample
      alone, and where that sample missed the vehicle the distance says
      nothing. Those pixels now take the vehicle's place from `lanes.py`.
      It also halved the traffic's film, from 10.7MB.
    - The gate of the pink tower was far darker than in the approved
      picture. The still's vehicles are lamps too, and the avenue's head
      lights lit that front; the stage has no vehicles. That light is put
      back into the stage as it stands in the still (`vlight=d7,d9`: the
      render with the vehicles less the same render without them, on that
      tower alone). It does not move with the traffic.
  - Known limits: the two films know nothing of each other, so the page
    only approximates how a shark lights passing cars. Against the ten
    whole renders the mean worst-channel difference across the picture
    was 2.92–3.23 of 255. Both sharks stay in the picture throughout on a
    16:10 screen; the desk crops the picture at other aspect ratios and
    extreme portrait or ultrawide crops can lose a shark.
- **The lights.** `lights.webp` is one sheet of 24 cuts. Each is stored so
  that `screen` over the picture gives back the city rendered with that
  window lit. `citydesk.py --verify <picture> --state ccccccw` measures the
  page's sum against a picture rendered with several windows lit
  (`c` cold, `w` warm, `-` dark, one letter per unit).
- **Same interface as the views before it.** `city.js` exports `World` with
  what `ui/desktop.js` used of `koi.js` (`start`, `setScene`, `setMotion`,
  `units`, `show`, `blink`, `face`, `keepClear`, `act`, `blank`, `scene`,
  `missing`, `wake`, `report`). `report()` adds `lamps` (each unit's cold
  and warm light, 0 to 1) and `drawn` (the canvas's pixels).
- **The windows** are `CITY.units` in `src/data/city.js`: each unit's four
  corners in the picture's pixels and where its two lights lie on the
  sheet. Generated; do not edit.
- **The name** stands under the tower: `NAME_Y` in `city.js` is its line in
  the picture's pixels, `foot()` says where the fine line from the bracket
  meets it, `room()` wraps a long name. The place was measured, not guessed
  (DESIGN.md §4, "Why there"); if the picture changes, measure again.
- **Fit.** `fit()` keeps the picture at least 16:10 wide and right-aligned.
- **Paint.** The canvas is painted when a lamp or the size changes, not
  every frame; a frame only places the bracket, the line, the name and the
  button. Still changes a lamp at once.
- **Without the picture** (a missing or broken file) `start()` throws, the
  desk gets `.no-world`: the plain button, over `assets/city/city.webp` as
  a background where the browser can load it.
- **Opening** is `desk/leap.js` with motion forced to `still`: the plain
  fade. The owner wants a smooth, minimal way in that fits the city; it is
  not built.
- **To look at it:** `tools/_out/shot.mjs` (not committed) takes the desk
  at several sizes and states with a local server; the committed check is
  `tests/desk.spec.js` ("the lamps" reads the canvas's own pixels).

### The crane desk (workspace 1, replaced by the koi desk on 30 Nov, itself replaced on 14 Dec)

The crane view's files were deleted on 30 Nov (`src/desk/world.js`,
`stage.js`, `atmos.js`, `weather.js`, `life.js`, `led.js`, the plates in
`assets/crane/`); `roads.js` and `ledfont.js` stay because they are still
imported. The
start-up, the clock and the sound described below are still true; the menu
is only the workspace switch now, and tonight is no longer shown on the desk.

What it does is in DESIGN.md §4. How it hangs together:

- **Start-up.** `main.js` calls `runBoot({ ready })`: black until the first
  city picture and the fonts are in (2.5 s at most), then `desktop.js` fades
  the desk in and powers the sign on, on the desk clock. A key or click lifts
  the dark at once and does nothing else. A link to a lesson (`#/2.1`) does
  not wait for the city: `mountDesktop(el, { later: true })` loads it the
  first time the desk is shown.
- **The sign.** `hereStop()` picks the lesson: the open one, else the first
  one not finished. `startPage()` builds its page (`pages.js`): unit and
  stop, title, checkpoints, `▶ BEGIN/RESUME · N MIN` or `REVIEW`. A unit
  finished since the last visit gets one `COMPLETE` page (`state.unitsSeen`).
  `flip(±1)` walks every written lesson and wraps; `openShown()` runs the
  leap and opens the lesson.
- **The clock.** Everything on the desk, every fade included, runs on
  `src/desk/clock.js`. It stops whenever the desk is not on screen (another
  workspace, a hidden tab), so the desk costs nothing behind a lesson.
- **Tonight.** `nights.js` counts while a lesson is open on workspace 2 and
  the page was used in the last 15 minutes. A night ends at 5 a.m.; 10
  minutes make it a study night. One tick never adds more than 90 s, so a
  tab behind Roblox Studio (where the browser slows timers to once a minute)
  still counts, but a sleeping laptop does not. With two tabs, only the last
  one used counts. The seconds are progress: export/import carry them.
- **Motion** is the effects level seen from the desk: Full (fx 2–3), Calm
  (1), Still (0). Reduced motion is always Still.
- **Sound.** On for everyone since MIMEI (the one-time `state.mimei` move
  turned it on), but a browser plays nothing before the first click or key.
  Full level on the desk, half elsewhere.
- **The bar** (workspaces 3–4; the desk and the lessons own the screen)
  numbers the four workspaces (`01`–`04`, the current one named), names
  this workspace's windows, and shows the checkpoints reached
  (`9/210 checkpoints`).
- **Fallback.** If the city cannot load, the journal says so and the sign
  becomes a plain text button (`.no-world`); the menu still works.

### The rename

On screen only: the tab title, the bar, the start-up, the icon, the about
text and the export file (`mimei-progress-<date>.json`). The store
`ossuary-1`, `window.ossuary`, `data-rice="ossuary"` and the `ossuary:sync`
event keep their names, so existing progress loads untouched. A `luauos-1`
store is still copied over once, as before.

---

## 7. Data flow

- `src/data/course.js` exports `GROUPS` (12), `LESSONS`, `GOALS`, `TASKS`,
  `PREDICTS`; `writtenLessons()` gives the 52 the sign can show.
- `state.js` stores goal ticks (indexes into `GOALS[id]`); checkpoints are
  counted from them (`totalCps()`, 210 in all). XP is still derived for old
  tools, and nothing on screen shows it. `lessonProgress(id)` gives
  `{have, total, ratio}`.
- `state.nights` is `{ 'YYYY-MM-DD': seconds }` (the evening's date), the
  last 400 nights; `addStudy()` writes only that night and never lowers it.
- `state.scene` is `night` or `ice`; Late is never saved, it is the clock.
  The desk, the study and the cab (`paintCab()`) all read `sceneNow()`.
- `window.ossuary.desk()` reports the sign's page, the menu, the motion, the
  scene and the world; `nights()` reports tonight and the week; `study()`
  reports the study (the scripts, the course overlay, the drawer, the
  outline, scene, motion, geometry and weather); `drift()` the traffic;
  `cps()` the checkpoints reached. The tests read these instead of pixels.

---

## 8. Fit

Nothing meets or clips at 1280×800, 1366×768, 1440×900, 1600×1000,
1920×1080 or 900×700; below 760px wide the bottom-right corner stacks under
the clock. Phones and tablets are not a target (agreed 5 Nov), but small
screens keep working. In the study the drawer comes over the page below
760px wide, and the outline folds away when the page would be narrower than
720px.
In the cab, below 1000px wide the windows stack in one column under the bar,
and below 620px the bar's words fold away (the apps button stays).

---

## 9. Testing state

- `desk.spec.js` (23) is the desk: a fresh save, the city loading on sight
  and holding off the desk, the lamps, the moving city (the films, the
  picture under Still, a film missing), flips, Enter and click with the leap, reduced
  motion, the menu, Night/Ice, `?time=`, motion = effects, COMPLETE once, the
  move to MIMEI, tonight's time, the plain-button fallback, the six sizes,
  and the shell's own classes kept off the desk.
- **v10, still to do: the specs that reach for the climb.** In this sandbox
  the first 73 of 223 tests gave 21 failures: 13 in `course.spec.js`, 5 in
  `critique-bugs.spec.js` and 3 more, none yet checked against the study.
  Start with `tests/helpers.js` (`climbMenu`, `climbMenuClose`, `openGoals`,
  `readStep`, `showScript`), then `lesson`, `course`, `critique-bugs`,
  `shell`, `perf`, `followup`, `review`, `visual`, `man`, `reading`,
  `strangers` and `wallpaper`.
- Before v10 the lesson specs were rewritten for the climb: `lesson.spec.js` (the page,
  the floors and landings, the sign, the top, one lesson at a time, the
  workbench in the menu), plus the climb's parts of `a11y`, `course`,
  `critique-bugs` (#4 is now "the title scrolls away and the sign keeps the
  place"), `followup` (#7: nothing on the mast or in the corners covers a
  focused control), `goals` (checkpoints, no XP), `reading` and `look` (the
  workbench, opened with `showScript(page, k)`), `review`, `shell`,
  `strangers` (the floors are real buttons) and `tabs`. The menu is brought up
  with `climbMenu(page)` and put away with `climbMenuClose(page)`; read a
  step with `readStep(page, n)`.
- The older review specs (`critique-bugs`, `followup`, `review`,
  `strangers`, `tabs`, `look`, `reading`) were moved to the new desk where
  they touched it: the sign is `#cr-sign`, the menu is brought up with
  `deskMenu(page)` before its notes (`#oss-revisit`, `#oss-bak`) are
  clicked, and the Terminal/Files tests use workspace 3.
- The cab: `shell.spec.js` (the bar's numbers and words; open, bring
  forward and put away from the bar; stack mode at 900px and 390px; no
  rail; the wall is the soft city), `wallpaper.spec.js` (the city wall, the
  scene control in settings), `a11y.spec.js` (axe on the manual, settings
  and the launcher in Ice too; the reading colours in Night and Ice) and
  `perf.spec.js` (one soft city, under 64 KB).
- `perf.spec.js`: the cold start holds the city picture back and checks that
  a key lifts the dark at once and that the dark never lasts past ~2.5 s.
- Last full run here: Linux Chromium, no GPU, 2 workers, 1 retry: see the
  numbers in §3. On the Mac, run the whole suite once and expect green.

When changing the lessons, run `npx playwright test tests/lesson.spec.js
tests/a11y.spec.js tests/reading.spec.js` first.

When changing the desk:

1. Run `npx playwright test tests/desk.spec.js tests/a11y.spec.js`.
2. Look at it at 1280×800 and 1920×1080, Night and Ice, before touching the
   visual baselines.
3. Update snapshots only after reading the new pictures.

---

## 10. Known issues / sharp edges

- **Visual baselines are missing until the first Mac run** (§3).
- **Sound needs a first click or key** (a browser rule). Sound on means "on
  from the first click".
- **Internal names say ossuary on purpose.** Do not rename `ossuary-1`,
  `window.ossuary`, `data-rice="ossuary"` or `ossuary:sync`: a rename there
  loses everyone's progress or breaks the tests.
- `styles/00-tokens.css` is overridden by `36-riced.css` and then by
  `41-cab.css` for the shell; the load order in `index.html` matters.
  `20-bar`, `21-rail`, `30-deck` and `34-noctalia` are not linked.
- **The shell's class names reach the desk.** The shell styles `.goal`
  (the goals list) and `.live` (a breathing dot) globally; on the desk they
  once turned tonight's time grey on Ice and made the menu pulse. New class
  names on the desk start with `cr-` (`.cr-tonight`, `.cr-live`).
- The desk's pictures are big (about 1 MB per scene); only the scene on
  screen loads. Do not preload the others.
- The traffic, rain and snow are drawn on canvases and are random. `?fx=0`
  (Still) stops them for screenshots; the visual tests also mask the weather.
- The tests' timing budgets assume a quiet machine; see §3.
- `tools/shots.py` may capture at a non-1 device scale; use Playwright for
  exact pixels.
- **Offline sandboxes have no axe-core.** `reading.spec.js` and
  `review.spec.js` import `@axe-core/playwright`; where it cannot be
  installed, a local stand-in makes their axe checks fail on purpose, and
  those failures are not real. On the Mac, `npm install` brings the real one.
- **Rain in the cab sits behind the panes**: it shows in the gaps and
  faintly through the glass, drawn in the text colours (white and city blue
  at Night, slate in Ice). It is off by default and stops at effects 1.
- **`?scene=` wins over the scene control.** With it in the URL, settings
  still saves a choice, but the screen stays on the forced scene.
- **New colour in the cab reads the tokens.** A hard-coded colour on
  workspaces 3–4 will be wrong in one of the two scenes; check anything new
  with `?scene=ice` as well as Night.

---

## 11. Suggested next steps

Agreed with the owner on 14 December, in this order:

1. **Motion on the desk:** built (the sharks circle the city, the traffic
   flows). He chose it on 16 Dec. He did not pick a view that leans with
   the pointer.
2. **The way into a lesson:** smooth and minimal, fitting the city
   (`desk/leap.js` is still the plain fade).
3. **A final render:** more samples, and larger than 1920 × 1080 so a Retina
   screen is not stretched; then `tools/citydesk.py` again.
4. Parked by the owner: windows on the other towers, the sky, and small
   things in the picture (a dark station roof, no train, faint far towers).
5. `assets/og/og.jpg` (the picture a shared link shows) is from a much
   older version of the site.

---

## 12. Copy-paste kickoff for the next agent

> You're taking over **MIMEI** in `/Users/angeladamian/Documents/cozy3`, a
> no-build static site that teaches Roblox Luau. Read `HANDOFF.md` and
> `DESIGN.md` first, then `moodboard/v7-crane/BUILD.md`,
> `moodboard/v10-study/BUILD.md` and `moodboard/v9-cab/BUILD.md` for the
> desk's, the lessons' and the manual and settings' decisions. Run
> `./serve.sh` and `npx playwright test`; if
> `tests/visual.spec.js-snapshots/` is empty, write the baselines with
> `--update-snapshots` and look at them before committing. The desk lives in
> `src/ui/desktop.js`, `src/desk/` and `styles/35-desk.css`; the lessons (the
> study) in `src/ui/study.js`, `src/ui/session.js`, `src/ui/margins.js` and
> `styles/38-study.css`; the manual and settings (the cab) in `src/ui/cab.js`,
> `src/ui/bar.js` and `styles/41-cab.css`. The store key stays `ossuary-1`. Keep every number
> real (checkpoints, never XP), never edit `content/*.md` to fit the design,
> and ask before changing the desk's, the study's or the cab's look, the bar
> or the content.

---

## 13. Definition of done for the next change

- `npx playwright test` passes on the Mac.
- `python3 tools/lint_css.py` is clean.
- `python3 tools/lint_lessons.py` reports `ok` with no `warn:` lines.
- New behaviour has a test or a checked screenshot at 1280×800 and
  1920×1080.
- If the look changed, baselines were reviewed and refreshed deliberately.
- `DESIGN.md` still describes what is on screen.
