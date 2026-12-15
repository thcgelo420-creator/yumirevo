# MIMEI — the quiet desk

The design contract. Read this before touching markup. There is **one look**;
every screen either belongs to it or does not ship.

---

## 1. The fiction

You sit at a quiet desk with the course open beside Roblox Studio. The machine
runs **MIMEI** (未明, the hour before dawn): a small Linux whose whole job is
teaching you Roblox Luau. (It was called Ossuary until 5 Nov 2026, and luauOS
before that; §9 covers the renames.) Nothing in the browser runs Luau. Every
script goes into the learner's own Studio, and MIMEI is the workstation around
that loop.

| the course | the machine |
|---|---|
| the course | the filesystem at `~/roblox-luau` |
| a unit | a directory (`unit-03-decisions/`), a roman numeral on the desk |
| a lesson | a **session**: one lesson on the study's pane of glass (§5) |
| a cheatsheet | a **man page** (`man luau-decisions`) |
| a goal | a checkpoint the machine tracks |
| a Studio task list | a **runbook** |
| a predict question | a **probe** |
| a folded solution | `cat solution.lua` |
| progress | **checkpoints** reached (210 in the course), nothing else: no XP, no ranks; tonight's study time and the week |
| finishing a unit | a chime in the journal: `[ OK ] unit-03 done` |
| the desktop | the **desk**: a city at night, where each unit of the course is a lit window on one tower |

Copy is **plain English** ("Begin", "Resume", "course index"). The Linux
flavour lives in the chrome, the terminal, tooltips and the man pages. A
beginner must never need jargon to learn. There is no fake calendar or
decorative progress: every number comes from the course, the clock or the
learner's stored state. Two things on the desk are mood, not data, and never
pretend otherwise: the lit windows of the city other than the twelve unit
windows, and the ambience, which is made in the browser.

## 2. The one look

> **Workspaces 2, 3 and 4 now have a look of their own, the rice round
> (`styles/45-rice.css`, described at the top of §5).** What this section says
> still holds for the desk and as the layer underneath.

One voice everywhere you look: the desk (§4), the study (§5) and **the cab**,
the windows on workspaces 3 and 4 (§3; the decisions are in
`moodboard/v9-cab/BUILD.md`). Inter for words, IBM Plex Mono for code and the
small capitals; white and city blue at Night and Late; no
accent colour. The only warm light is the lamp (`#ffb46b`), and it marks
*you*. (Inside, the look is still called `ossuary`: `data-rice="ossuary"`.)

- **Scenes.** Night, and Late by itself from 01:30 to 05:00. Both are dark.
  There is no light scene and no scene control: Ice was removed site-wide on
  30 Nov at the owner's order (an old save that chose it opens as Night).
  Every workspace follows the hour: the desk and the study read
  `sceneNow()`, and `src/ui/cab.js` puts the same scene on
  `<html>` and `<body>` (`data-scene`) for the cab.
- **Palette** (`styles/41-cab.css`, all hex so they can be measured):
  - Night (`:root`): ink `--bg #05070c`, `--surface-solid #070a10`, panes
    `--pane rgba(6,9,15,.74)`; text `--fg #f2f5fa`, `--fg-2 #c8ccd5`,
    `--fg-3 #9499a2` and the quiet `--fg-4 #7e838b` (still 5:1).
  - `--accent` is the text colour itself; `--accent-2 #a9c4e4` (city blue)
    is strings and paths. `--ok` and `--warn` are plain text too: nothing is
    coloured to mean good or bad.
  - **The lamp**: `--lamp #ffb46b`. It is the edge of the window in front,
    that window's dot in the bar and the caret where you type. Nothing else
    is warm.
  - `--faint` is for hairlines and ornaments, never words.
- **Surfaces.** Windows are panes of glass: a hairline edge, 8px corners, a
  soft shadow, the city faint behind the text, 14px of city between them.
  The window in front gets the lamp edge with a soft glow. The bar is one
  slim line of the same glass, and the launcher, the scrim and the empty
  seat speak the same voice. The tokens are redefined on `:root`, so anything
  older that reads them follows; the desk keeps its own scoped tokens
  (`--cr-*`), and the study's panes are the cab's glass (`.glass`).
- **Glass** (`styles/43-glass.css`). Every pane has an edge of light along
  its top and a faint sheen and grain under the words. At full effects the
  blur behind the panes goes deeper (1.5× `--glass-blur`) behind a lighter
  fill; at balanced and below they keep the solid fill. Behind the glass on
  workspaces 2–4 the city's traffic drifts (`src/ui/drift.js`): soft
  headlights and tail-lights along the plate's light trails, slower than
  the desk's, dimmer at Late, never on the desk.
- **Type.** All self-hosted, so the machine starts offline and no third party
  sees the reader:
  - **Inter** for words: window titles, the manual's prose, settings.
  - **IBM Plex Mono** for code, the terminal, counts and the small capitals
    (11px, tracked wide) that head sections and label things.
  - Nothing readable is under 11px (`tests/reading.spec.js`; `.brand-name`,
    `.sr-only` and svg are exempt).
  - JetBrains Mono and Space Grotesk are still declared for older parts and
    fallbacks; nothing on screen depends on them.
- **The wall.** The desk's city, out of focus and dimmed, in tonight's scene:
  `assets/walls/city-night.webp` and `city-late.webp`, made
  by `tools/assets.py` from the desk's picture (`assets/city/city.avif`:
  1600px wide, blurred in the file, about 20KB each), under a veil so the panes
  stay readable. Only tonight's city loads. There is no wall picker and no
  theme picker. `window.ossuary.rice` remains a compatibility surface with
  one entry, `ossuary`; the old rice ids, including `komorebi`, return
  `false`. A saved wall is dropped on load: the wall follows the scene.
- **Icons.** One 16-unit stroke kit in `src/ui/window.js` (`ICONS`), always
  `currentColor` at `1em`. The brand mark is the 未 mark
  (`assets/crane/mark-snow.webp`), in the bar and
  in the terminal's greeting; the favicon is `assets/crane/icon.png`. No
  emoji, no second icon set.
- **Motion.**
  - Shell transitions run 110–280ms, ease-out.
  - The bar's glass is the cab's one live blur; it follows the effects level
    (none at 2 and below). The wall is blurred in the file, not by CSS.
  - On the desk the city moves (§4): the two sharks swim round it, their
    light travels with them and the traffic flows. A lamp fades when a unit
    is finished and the bracket glides to another unit, and that is all.
    The desk holds when the tab is hidden or another workspace is up, and
    it is still under reduced motion or fx 0.

## 3. The shell

```
┌── bar (workspaces 3 and 4) ───────────────────────────────────────────────┐
│ 未 MIMEI  01 02 03 MANUAL 04    ● manual  terminal  files   9/210  22:08 │
├───────────────────────────────────────────────────────────────────────────┤
│ workspace 1: the desk is the whole screen — no bar, no windows            │
│ workspace 2: the study — one pane of glass over the city, the slim bar    │
│ workspaces 3–4: the cab — panes of glass over the soft city, 14px apart   │
└───────────────────────────────────────────────────────────────────────────┘
   in stack mode (<1000px) the windows stack in one column under the bar
```

- **Bar** (workspaces 3 and 4): one slim line (32px) of glass, one hairline
  below.
  - Left: the 未 mark, `MIMEI` in tracked capitals, then the four workspaces
    as numbers, `01` to `04`. The one you are on shows its name (`MANUAL`,
    `SETTINGS`) and is underlined; the others keep their names for screen
    readers only. While Alt is held the numbers light up.
  - Middle (`#bar-task`, "Windows on this workspace"): this workspace's
    windows as words, `manual`, `terminal` and `files` on 3 and `settings`
    on 4, with anything moved here after them. The one in front has the
    lamp's dot and `aria-pressed="true"`; an open one has a faint dot. A
    click on the one in front puts it away; a click on any other opens it or
    brings it forward, and the journal says so. The words fold away below
    620px; the apps button stays.
  - Right: the checkpoints reached (`9/210 checkpoints`), a tabular clock
    (date on hover) and the search and apps controls.
  - The bar is not shown on workspaces 1 and 2: the desk and the lessons are
    the whole screen and each has its own menu (§4, §5).
- **No dock.** The icon strip down the left (the rail) is gone, at every
  width. The bar's words, the apps button (`#mod-apps`: the launcher's
  windows mode), the launcher (`Alt+Enter`) and the keys reach every window.
- **Workspaces:**
  1. *desk*: the city, §4. It holds no windows.
  2. *lessons*: the study, one lesson at a time (§5); the goals/journal
     window floats over it.
  3. *manual*: the cheatsheet at full width; the terminal and the file
     manager open here too.
  4. *settings*: settings alone.

  Switching workspaces tiles that set. An older saved layout that still lists
  the wall picker on 4, or windows on 1, is cleaned on load.
- **Windows:** real ones, panes of glass. Drag a titlebar to float, drop on
  an edge to snap, drop over another window to swap, double-click to fill.
  Four faint circles at the top left close, hide, float and fill (their keys
  are in their titles); the right-click menu has the same and the layouts.
  The window in front gets the warm lamp edge; the keyboard ring on a window
  is a 2px lamp outline just inside it. The keyboard is first class (§7).
- **Launcher:** wofi/rofi shape. A centred panel with modes (`lessons`,
  `windows`, `actions`, `keys`), fuzzy matching, arrows, Enter to run and Tab
  to change mode. There is no walls mode.
- **Journal:** journalctl-flavoured activity log in the goals/journal window.
  The bar has no ticker; the desk reads stored state, not the log.

## 4. The desk (workspace 1)

The first screen is a city at night, seen from a high roof: blue-grey towers
in haze, a pink tower with a picture of two hands, amber streets, and two
great sharks of light in the air. The city is the course: each unit is one
window on the dark tower right of the centre, one above the other from the
street. It is the whole screen and **nothing lies over it**: no bar, no
windows, no halo, no dark bands, no panels (the owner's order of 30 Nov:
clean, the city is the focus). The picture is made and checked in the
koi-kit project, which is not in this repository (`koi-kit/STATE.md`); the
koi city that was here before is gone (the owner, December: "we're starting
over").

```
 at rest:                                                  23:47

            (the city)                       ▫   XII
                                             ▫   …
                                             ▪   III       ← the unit windows: one column
                                             ▪   II          on one tower, always lit
                                             ▪   I

 with the mouse (or Esc, or Tab):
 未 MIMEI                                                  23:47
 01 desk 02 03 04
                                            ⌜▪⌟            ← the bracket on the unit
                                            /
                               ────────────┴────────────
                                    Comparing values       ← the name under the tower:
                        III · DECISIONS · 3.1 · 4 CHECKPOINTS · BEGIN · 12 MIN
                                                             a real button
```

- **What is on the picture.** Three things, and no others:
  - the **clock**, top right, always. Nothing is behind it: no halo, no
    shadow plate;
  - the **workspace switch**, top left: the 未 mark, MIMEI and 01–04. It is
    out of the way until the mouse moves and goes again after 2.6 s of
    stillness. `Esc` pins it up and lets it go; `Tab` into it brings it up;
  - the **lesson**: the bracket and the name (below). They come up with the
    mouse (2.6 s), with any desk key (4 s), once on arriving (5 s), while
    the pointer or the keyboard focus is on them, and while `Esc` has
    pinned the switch. Then they fade.
  Sound, motion, tonight's goal, the study week, `N to revisit` and the
  older-copy download are in Settings (workspace 4), not on the desk. There
  is no weather word, no date and no line for strangers on the desk.
- **The picture** (`src/desk/city.js`): one rendered picture, 1920 × 1080,
  `assets/city/city.avif` (580KB; `city.webp` for a browser that cannot read
  AVIF), loaded the first time the desk is seen. `tools/citydesk.py` brings
  it in from the koi-kit project.
  - It is drawn on one 2D canvas at the screen's own pixels (up to 3840
    across). Standing still it is drawn again only when a lamp or the size
    changes; moving, once for each new frame of a film (24 a second). On a
    screen with more pixels than the picture (a Retina Mac) it is stretched;
    a larger render would be sharper there.
  - **The city moves.** The two sharks swim round the city in slow circles,
    one round in 80 s. The far one circles the pink tower and passes behind
    it. The near one swims a wide circle out over the avenue; for 16 s of
    its round it is off the picture at the lower left. Both pass behind the
    towers that stand nearer, and their light travels over the roofs and
    streets under them. The traffic flows; it repeats every 27 s.
    - All of it was rendered in the kit with the city: its air, its glow,
      its colour. It comes as two films that loop, the traffic's and, over
      it, the sharks'. A film is not shown as it is. Each of its frames is
      two layers, `dim` and `add`: the page multiplies the city without
      sharks and cars (the stage, `stage.avif`) by `dim` and lays `add`
      over it as light. So what stands still is the stage itself, as sharp
      as it was rendered, and only what moves went through a film.
    - What the page loads, after the picture is up and only when the motion
      is not Still: `stage.avif` (550KB), `traffic.mp4` (5.4MB) and
      `sharks.mp4` (6.0MB). The films begin where the picture is, and the
      moving city comes up over it in 1.4 s.
    - Where a film cannot be had or played the picture stays; so it does
      under Still and with the browser's data saver on.
  - The view does not lean with the pointer (the owner did not pick that).
  - Night and Late show this one city; only the sound follows the hour.
  - Narrower than 16:10 the left of the city is cropped, so the windows keep
    their place from the right edge. Wider than 16:9 its top and bottom are
    cropped, and the name comes up as far as it must to stay whole.
- **The windows** (`src/data/city.js`, written by `tools/citydesk.py`):
  twelve, one per unit, one above the other on the dark tower in front of
  CRYPTO SAFE: three panes of glass between the tower's fins, two storeys
  high, one unit every 10.3 m. A finished unit's window burns cold, the unit
  you are in is the one warm lamp, the rest are left dark as the city has
  them. They are always lit, with or without the lesson's name.
  - Each light is rendered with the city, so its glow in the haze and on the
    fins is real. `assets/city/lights.webp` (46KB) holds all 24 (twelve cold,
    twelve warm), and the page lays the ones it needs over the picture with
    the `screen` blend. Against the city rendered with seven windows lit
    this is within 18 of 255 (plain adding was up to 54 too bright where
    two lights meet).
  - A lamp fades in 0.7 s when a unit is finished (1.4 s at Calm, at once at
    Still). The desk comes out of the dark with its lamps already lit.
- **The lesson's button** (`pages.js` gives the words): a four-corner
  bracket of light on the unit of the lesson shown. A fine line runs from it
  down the edge of the windows to a line under the tower, and under that
  line, centred, stand the lesson's title and its facts: the unit, the
  number, the checkpoints, `begin` / `resume` / `review` and the minutes.
  The higher the unit, the longer the line.
  - **Why there.** Nothing may lie behind the words, so the place has to
    carry them. The roofs at the tower's foot are the one calm, dark place
    beside it: 4% of that area is too bright for white words at 4.5:1,
    against 29% to 56% over the avenue left of the tower, where the name
    was first tried and its small line could not be read.
  - The first time you come back after finishing a unit it says
    `Unit III complete`, once (`state.unitsSeen`).
  - The bracket, the line and the name are one real `<button id="cr-sign">`,
    with the same words as a sentence for screen readers and a ring on
    keyboard focus; under the pointer or the keyboard the bracket and the
    two lines take the lamp's colour. The button is always there for the
    keyboard and a screen reader, also while its picture has faded.
  - `←`/`→` go through every written lesson, in course order, wrapping. The
    name changes; the bracket glides only when the unit changes. A screen
    reader hears the new page.
  - `Enter` or a click opens the lesson with a short fade through black,
    then workspace 2 opens on the lesson. The real way into the city is
    still to be built (the owner: smooth and minimal, fitting the city).
  - `m` opens the manual for the lesson shown.
  - A long title wraps; the facts break only at their dots.
- **Tonight** (`src/core/nights.js`): time counts while a lesson is open on
  workspace 2 and the page has been used in the last 15 minutes (reading,
  scrolling, ticking; a tab behind Roblox Studio keeps counting until then).
  A night ends at 5 a.m. A night with at least 10 minutes counts towards the
  week. The goal is one hour, changeable in Settings (30 min to 2 h). With two
  tabs open only the one used last counts. The seconds are progress: export
  and import carry them. The desk does not show them; the lesson's bar does.
- **Motion** is the effects setting seen from the desk: Full is fx 2–3, Calm
  is fx 1, Still is fx 0. It is set in Settings. Reduced motion is always
  Still. Full: the city moves. Calm: it moves slower (everything takes 1.4
  times as long). Still: the picture as it was rendered, and the films are
  not fetched. The setting also decides how a lamp changes (a fade, a
  slower fade, at once) and whether the bracket glides or jumps.
- **Sound** (`src/core/ambience.js`, `sound.js`): the city at night and soft
  clicks, made in the browser (no audio files). It starts on for everyone
  since MIMEI; the browser still waits for the first click or key. It plays
  at full level on the desk and at half on every other workspace. The
  switch is in Settings.
- **Start-up** (`src/ui/boot.js`): a black screen while the first picture
  and the fonts load (never more than 2.5 s), then the desk fades in and the
  bracket and the name come up once. Any key or click lifts the dark at once, and that key does
  nothing else. A link to a lesson does not wait for the city: the city loads
  the first time the desk is actually shown. `?noboot` skips the start-up.
- **Pins** for screenshots and films: `?time=23:47` fixes the clock and the
  scene, `?manual` runs the desk on a hand-driven clock (`window.STEP(dt)`), and
  `?fx=0..3` pins the motion.
- **Lifecycle.** The desk draws only on workspace 1 with the tab shown; on
  every other workspace, and in a hidden tab, it holds. If the city cannot
  load (a missing or broken picture), the desk says so in the journal and
  shows a plain text button (`.no-world`), over the picture as a plain
  background where the browser can still load it (`assets/city/city.webp`);
  the switch still works.
- **Fit.** Nothing meets or clips at 1280×800, 1366×768, 1440×900,
  1600×1000, 1920×1080 or 900×700. Phones and tablets are not a target;
  small screens keep working. `tests/desk.spec.js` asserts it.

## 5. Lessons, manual, goals, settings

> **The rice round (v12, `styles/45-rice.css`) restyles workspaces 2, 3 and 4 on
> top of everything below, including the mist round.** The owner's words: a
> riced Linux desktop; Gen X soft club, punk and cyberpunk in the colour scheme,
> the wallpaper and the text art, never in paper, tape, handwriting or big
> lettering. What it sets:
>
> - **Tiles.** Every window is a see-through, blurred, square tile with a 24px
>   title strip, and all gaps are 14px. Tiles reach the screen edges; nothing is
>   centred as a group. The tile in focus has a tower-pink strip, a 2px pink
>   border and a glow; the others have a thin sage line.
> - **Wall.** The desk's city out of focus, one wall per scene
>   (`tools/citywall.py` through `tools/assets.py`; plate `assets/city/city.avif`;
>   the slugs are `city-night` and `city-late`; the snow-day wall `city-ice`
>   was deleted with Ice on 30 Nov).
> - **One face.** M PLUS 1 Code (`assets/fonts/mplus-1-code.woff2`, weights
>   100–700) on everything, reading text included (the owner's choice).
> - **Scheme.** Variables on `body:not([data-ws='1'])`: `--fg` … `--faint` (text),
>   `--sage` (labels), `--sage-f` / `--on-sage` (fills and the text on them),
>   `--hot` (pink fills), `--hot-t` (pink as text), `--ink` (text on pink),
>   `--win` / `--win2` (tile grounds, focused and not), `--blk` (bar blocks),
>   `--box`, `--tint`, `--tint2`, `--ln`, `--glow`.
> - **Pink is for focus and for where you are** (the focused tile, the current
>   workspace, the row you are on, the number art). **What is merely chosen**
>   (an option, a switch, a selected file in an unfocused tile) **is sage, in
>   reverse video.**
> - **The bar** is a row of floating blocks lined up with the tiles: `mimei`,
>   the four workspaces, the window in focus in the middle (`#bar-win`,
>   `paintWin()` in `src/ui/bar.js`), then `search alt+enter`,
>   `windows alt+enter tab` and the clock. The foot lines (`.rd-session`,
>   `#panel`) are strips of the same make.
> - **Workspace 2.** Tree, lesson and map are three tiles across the whole
>   screen; the scripts drawer is the fourth. The lesson opens like a
>   system-info screen: its number as cells (`numArt()` in `src/ui/session.js`),
>   its facts and the scheme's swatches (`factsFor()`); a rule of characters
>   sits over each step (`.st-rule`). The map (`.rd-map`, `paintMap()` in
>   `src/ui/study.js`) is the lesson's own source file, small, with a thin
>   frame on the part on screen. All of this is decoration and `aria-hidden`;
>   the `h1`, the kicker's hidden text and `.qh-meta` still say the lesson.
> - **Workspace 3** keeps its layout exactly (manual left, terminal top right,
>   files bottom right, the panel along the foot). Only the look changed.
> - **Workspace 4** is four tiles: `the machine` and `what you have done` on the
>   left, `keyboard` and `about` on the right. The settings window's own frame
>   is hidden while it is tiled; the tile holding the keyboard focus is the
>   pink one. Under 1100px wide or 720px high the tiles stack and the pane
>   scrolls as a whole.
> - **Measured contrast** (worst quarter of each ground): reading text about
>   13:1 in all three scenes; the faintest text 4.8:1 or better.

> **The mist round (v11, `styles/44-mist.css`) restyles workspaces 2 and 3 on
> top of what follows.** The city sits behind fogged glass and everything on
> the glass speaks like a shell. The lesson pane spans the screen and reads as
> a `cat` with `cd` step heads; its outline is `tree` with real step slugs; a
> tmux status line sits at the bottom. Scripts, Output, runbooks, probes and
> solutions use shell punctuation (`$`, `#`, `›`, `[ ]`, `a)`) instead of
> colour or cards. Workspace 3's manual is a man page (flush-left bold
> sections, indented text, less(1)'s prompt), and Files is `ls` with
> `[x]`/`[~]`/`[ ]` states. The top bar, on 2, 3 and 4, is a plain Linux bar
> in i3bar's shape on near-black: `mimei` and bare workspace numbers, the
> current one in reverse video, and on the right only the clock. This
> workspace's windows are words on a panel along the foot (3 and 4), the one
> in front in reverse video with tmux's `*`; the lessons keep their own
> session bar there instead. There is no accent
> colour on 2 and 3; the lamp tint only marks focus. Every decorative glyph is
> `aria-hidden`, and every control keeps a readable name. The desk and settings
> are otherwise unchanged. The full table is in `moodboard/v11-mist/BUILD.md`; where it
> and the text below disagree about 2 and 3, the table wins.

- **Workspace 2 is the study** (`src/ui/study.js`, `src/ui/session.js`,
  `src/ui/margins.js`, `styles/38-study.css` and `37-lesson.css`; the
  decisions are in `moodboard/v10-study/BUILD.md`). Late at night in the
  cab: one lesson at a time on one big pane of glass, the city faint behind
  it and one warm lamp. The cab's slim bar stays.
  - **The picture.** The reading pane in the middle, the city around it and
    its slow traffic behind the glass (§2). Night and Late are both dark.
    There is no accent colour: warm light only at *you* (the lamp).
  - **The outline** runs down the pane's left edge: the lesson's steps, the
    checkpoints under each, lit once reached. Every step and checkpoint is a
    button that takes you there; the arrows, Home and End walk them. The
    lamp glides to the step you are reading (at once on Still). When the page
    is narrower than 720px the outline folds away.
  - **The page.** Inter for words, IBM Plex Mono for code and the small
    capitals; each step opens under a quiet head (`.st-sh`). Runbooks and
    probes tick real checkpoints; a probe answers `Correct.` or `Not quite.`
    and says why. The lesson ends with **the end card** (`.st-end`). `[` and
    `]` walk the line to the previous and the next lesson.
  - **The scripts** (`S`, or the button in the pane's head): a drawer slides
    out on the right with this step's script, what it prints and the
    runbook, which folds when it would squeeze the code. The pane glides
    aside as it comes (both on transforms, so nothing reflows); on a screen
    under 760px wide the drawer comes over the page instead. `Esc` puts it
    away, and whether it is out is kept across visits.
  - **The bar lends its middle to the lesson** (`lendBarMiddle`): this
    lesson's steps as words you can click, the lamp on the one you are
    reading; when room runs short it keeps only the current name, then only
    the numbers.
  - **The weather stays in the margins** (`src/ui/margins.js`): drizzle on
    Night, a few drops on Late, in the city around the glass and
    never on it (nor on the drawer while it is out). Still draws one frame
    and stops.
  - **The course overlay** (`/`) lists every unit and stop, with search.
  - **Progress is checkpoints.** No XP and no ranks anywhere on screen. The
    outline lights this lesson's; the goals window (`9 / 210`), settings and
    the bar count the course's.
- **Manual** (workspace 3, `src/ui/man.js`): the cheatsheet as a real `man`
  page, set like a lesson page: Inter for words (16px/1.72), IBM Plex Mono
  for code in the lesson's numbered wells, section heads as small capitals
  over a hairline. It keeps the man-page frame: the header line
  (`LUAU-VARIABLES(2)`, `MIMEI manual`, the page count) and the window's
  footer (`◀ ▶`, `man 1/11`, `top`, `q close`). Beside the terminal and the
  files (a pane under 560px) the same page is set tighter, and a note after a
  line of code drops under that line instead of breaking beside it.
- **Terminal and files** (workspace 3): the terminal greets you with the 未
  mark, who you are, the checkpoints and what is next; the files window is
  the course as directories.
- **Goals/journal:** the open lesson's checkpoints, the course's
  checkpoints reached (`9 / 210`) and the machine log. Ticking a goal updates
  the study, the desk and the bar on the next real event.
- **Settings** (workspace 4, alone): effects (auto/static/minimal/balanced/full; this is also how much
  the desk moves), sound (on since MIMEI), rain (off by default; also
  `Alt+Shift+R`), the city only (peek, `Alt+B`), tonight's goal (30 min to
  2 h, one hour unless changed), goals, journal, export, import, clear
  progress. Export downloads one JSON file, `mimei-progress-<date>.json`
  (ticks, tasks, days, the study time of each night, where you stopped in
  each lesson); files saved under the old name still import. Import checks
  the file, says what it holds, and replaces progress only after an inline yes.
  Clear progress is two steps on the page, never a browser dialog: the question
  offers "Export a copy first", then "Yes, clear it". It forgets ticks but
  keeps the look and the scene. There is no theme control and no wall
  control: the scene is the one choice, and the desk, the study and the cab
  share it.

## 6. Accessibility contract

- Every action is reachable by keyboard; every desktop action also has a
  launcher entry, so nothing is mouse-only.
- Focus is always visible: a 2px ring in the text colour at 2px offset (on a
  window, a lamp outline just inside its edge), so it reads on dark and on
  light glass. The skip link puts the cursor
  in the lesson. Windows are `role="region"` with
  `aria-labelledby`; the course tree is a real listbox with roving focus; the
  launcher is a dialog combobox; switches are `role="switch"` with
  `aria-checked`. The skip link opens a lesson.
- A polite live region announces boot, goal ticks, probe verdicts and window
  changes. It is visually hidden and off screen.
- Text contrast passes AA (4.5:1) for `--fg`, `--fg-2`, `--fg-3` and the quiet
  `--fg-4` labels, and for `--accent` and `--accent-2`, on the solid surface,
  in Night and in Late. On a lit launcher row the quiet parts step up to
  `--fg-3`. The lamp is never text: it is an edge, a dot and a caret. Ratios
  are asserted from the rendered tokens in `tests/a11y.spec.js` (both scenes)
  and statically in `tools/lint_css.py` (the Night `:root`). The desk's text sits straight on the city with nothing behind it
  (the owner's order: nothing over the picture), so its contrast depends on the picture; every desk text is
  11px or more.
- On the desk the lesson's button (the bracket and the name, §4) is a real
  button whose text is its words as one sentence ("Begin 1.0, Set up Roblox Studio. Unit I, Set up: not
  started, 4 checkpoints, about 10 minutes."), with a hint that names the
  keys. A change of lesson is announced. The button stays in the page while its
  picture has faded, and keyboard focus brings the picture up. The workspace
  switch is four real buttons and shows whenever focus is in it. The picture is `aria-hidden`.
- Opening a lesson by any door hands the keyboard to the lesson (`#st-scroll`),
  a cold link included once the start-up has lifted (no ring until the first
  key); PageDown, Space, the arrows, Home and End then read it. The
  outline's steps and checkpoints are real buttons with spoken names, one
  tab stop for the whole outline (the arrows, Home and End walk it). The
  scripts drawer is `inert` while it is away, and nothing in the margins
  ever covers a focused control.
- Axe scans run over the desk, a lesson workspace, the manual, settings, the
  launcher and the single look, and over the cab again late at night. New interactive markup must not add
  violations.
- `prefers-reduced-motion` forces effects level 0: no rain, parallax, typing
  or window transitions.
  - The desk is Still: a lamp changes at once, and the bracket and the name
    change in place.
  - Opening a lesson from the desk is a short fade at every motion setting.
- Opening announces "Opening 1.0 …" in the live region as it starts. Its
  overlay is `aria-hidden`; focus lands in the lesson as with any other open.

## 7. Keyboard (Alt is Super)

| keys | action |
|---|---|
| `Alt+Enter` | launcher |
| `Alt+1..4` / `Alt+Shift+1..4` | switch / move window to workspace |
| `Alt+H J K L` / arrows | move focus |
| `Alt+Shift+H J K L` | reorder · grow / shrink |
| `Alt+M` `Alt+F` `Alt+Z` | maximise · float · hide |
| `Alt+Shift+M` | rows or columns layout |
| `Alt+Q` | close window |
| `Alt+Tab` or ``Alt+` `` | cycle windows |
| `Alt+B` | the city only (peek): everything else steps aside |
| `Alt+P` / `Alt+Shift+F` | cycle the effects level |
| `Alt+Shift+R` | rain on or off |
| `[` `]` | previous / next lesson (one lesson at a time) |
| `/` | search the course |
| `←` `→` | on the desk: the other lessons |
| `Enter` | on the desk: open the lesson shown |
| `m` | the manual page for the lesson shown |
| `q` | close the man page (inside it) |
| `Esc` | leave overlays, unmaximise; on the desk, pin or hide the menu; in a lesson, bring the menu up or put it away |
| `?` | keys, via the launcher |

Keys are read from `event.code`, so the physical key matters; Alt held down
lights the bar's workspace numbers like a Super key (best effort: macOS
browsers keep some Alt keydowns). Inside a text field plain keys stand down — typing
always wins.

## 8. Performance contract

- First load: shell CSS + JS + self-hosted fonts and tonight's soft city
  (about 6KB of WebP and its LQIP data-URI, both generated by
  `tools/assets.py`). Fonts never call a third party.
- The desk's picture (`src/desk/city.js`, 23KB of JS) is a dynamic import,
  and it loads two files: the picture (580KB) and the lights (46KB);
  `tools/citydesk.py` refuses a picture over 700KB or lights over 150KB.
  What moves comes after the picture is up and never holds it back: the
  stage (550KB) and the two films (5.4MB and 6.0MB), not at all under
  Still, reduced motion or the browser's data saver.
  The start-up's dark
  covers that first load and never waits more than 2.5 s. A link to a lesson
  loads none of it until the desk is shown.
- The desk draws only while it is on screen: another workspace or a hidden
  tab holds every loop, and the films stand. The city is one 2D canvas.
  Standing still it is painted again only when a lamp or the size changes;
  moving, once for each new frame of a film (24 a second), which holds 60
  frames a second in Chrome on an M1 at 2880 × 1800. A frame otherwise
  only places the bracket and the name.
- Effects sit behind `data-fx` and a **watchdog**: if frame time stays over
  26ms, the machine drops a level and says so in the journal. Levels:
  `3` everything · `2` no blur/parallax · `1` no scanline/grain/glitch/rain ·
  `0` static. The desk reads the same level as its motion (Full, Calm,
  Still); in the cab only the bar's glass blur follows the level, and the
  wall is already soft in the file. `prefers-reduced-motion` outranks the `?fx=` pin and the watchdog,
  and follows the setting if it changes while the page is open.
- Budget targets in `tests/perf.spec.js`: LCP < 2500ms on localhost, CLS <
  0.05, no task over 300ms and at most 8 long tasks during boot, the start-up
  lifted by a key at once and never more than about 2.5s of dark, a lesson
  opening in under 1.5s, heap growth under
  40MB across a twelve-stop read, and the wall (one soft city, at most
  64KB) within its byte cap.
- The drift (workspaces 2–4) draws at most 24 frames a second at full and
  balanced effects, 12 at minimal, and one still frame at static or with
  reduced motion; its canvas is backed at half size and nothing is
  allocated per frame. It stops while hidden, while booting and on the
  desk.
- A cold `#/2.1` costs one task of about 165ms on the 2-CPU Linux box with
  no GPU (it was about 275ms): the lesson is drawn once, not twice (openLesson
  holds `openFirstSession` off while it switches to the study), the weather's
  mask is built at a quarter of the screen and drawn back up, and the journal
  keeps one clock formatter. Most of what is left is the first layout of the
  lesson, forced by `scrollTop = 0` in `render()`.

## 9. File map

```
index.html            shell markup only; every window is built by js
styles/*.css          fonts → tokens → chrome → content → effects
assets/fonts/         self-hosted WOFF2 faces + OFL licences
assets/walls/         city-night / city-late .webp + @320 thumbs: the desk's
                      city, out of focus (made by tools/assets.py + tools/citywall.py from assets/city/)
assets/city/          the desk: city.avif and city.webp (the picture; also the fallback and the
                      source of the soft cities) and lights.webp (every unit window's light,
                      cold and warm), written by tools/citydesk.py from the koi-kit project
assets/crane/         the 未 mark (mark-snow.webp) and the 256px icon; the old crane desk's
                      pictures were deleted on 30 Nov (they are in git history)
src/data/course.js    GROUPS LESSONS GOALS TASKS PREDICTS (+ /*@@*/ markers)
src/data/walls.js     generated by tools/assets.py (the two soft cities)
src/data/city.js      generated by tools/citydesk.py (the picture, each unit's window and its lights)
src/core/*.js         state, rice (one look), walls, md, wm, keys, effects,
                      sound + ambience (the city at night), nights (tonight's
                      study time), journal, find
src/ui/*.js           bar, cab (the scene and the wall on 3–4), window (kit + icons), course, session, man,
                      goals, journal-view, desktop (the desk's DOM, keys and
                      menu), settings, boot, tty, files, launcher, study (the
                      study: its panes, outline, drawer and course overlay),
                      session (the lesson itself: body, place, scripts, ticks),
                      margins (the weather around the glass) and drift (the
                      city's traffic behind the glass on 2–4)
src/desk/*.js         the desk: city (the picture, the unit windows, the bracket and
                      the name), pages (the words), scenes, leap (the fade), clock;
                      roads and ledfont are left from the old crane desk (roads is read by
                      ui/drift.js, which the look keeps hidden; ledfont is not loaded)
src/main.js           boot the machine + the `window.ossuary` test surface
content/*.md          the course, untouched by design work
tools/                content/asset pipelines, lint, probe, browser check,
                      screenshot + contact-sheet pipeline
tests/                Playwright: shell, desk, wm, course, lesson, man,
                      wallpaper (look + wall + settings), goals, a11y, perf, visual
moodboard/v7-crane/   the old crane desk's brief and build plan (BRIEF.md, BUILD.md)
koi-city/             the koi city that was the desk until December: no longer loaded by the site
moodboard/v8-climb/   the climb's decisions (retired in v10), mast photos, prototype CSS
moodboard/v9-cab/     the cab's decisions (BUILD.md) and its stills
moodboard/v10-study/  the study's decisions (BUILD.md) and its stills
```

The stylesheets load in `index.html` order; `styles/41-cab.css` comes last but
print, so the cab's tokens win over `36-riced.css` (the shell's structure).

**The rename.** luauOS became Ossuary all the way down: `window.ossuary`, the
package name, every header comment and visible string, and the store. The
store moved from `luauos-1` to `ossuary-1`: on the first load with no
`ossuary-1`, the old store is copied over unchanged and left where it was, so
a rollback still finds it. The old look name `komorebi` becomes `ossuary`, and
a saved wall is dropped (since the cab, the wall follows the scene).

**The second rename.** Ossuary became MIMEI on 5 Nov 2026, on screen only: the
tab title, the bar, the start-up, the icon, the about text and the export
file name. The internals keep their names, so nothing saved is lost: the store
`ossuary-1`, `window.ossuary`, `data-rice="ossuary"` and the `ossuary:sync`
event. A one-time move (`state.mimei`) turns sound on and counts units that
are already finished as seen, so nobody comes back to a pile of UNIT
COMPLETE pages.

**Progress safety.** `ossuary-1` also keeps `place`: per lesson `{s, m, y, p}`
(step, furthest step, scrollTop, picks of answered probes), put back after the
lesson renders; nothing ticks on restore. A store that will not parse, or a
save that throws, keeps the old text under `ossuary-1.bak` and says so once in
the journal and in Settings. `navigator.storage.persist()` is asked once per
page. Export writes `{app, v, saved, progress}`; Import validates every part
before anything is replaced.

**One host.** localStorage is per origin, so `http://localhost:8925` and
`http://127.0.0.1:8925` are two different stores. `serve.sh`, HANDOFF.md and
this file all say `localhost:8925`; Playwright's own server is on 8928.

## 10. Tests and tools

Everything below is expected green before a change lands. There is no CI:
these are the CI.

```
npx playwright test
npx playwright test tests/visual.spec.js --update-snapshots   # after a look change
python3 tools/lint_lessons.py            # content markers + structure
python3 tools/extract_cases.py           # predicts → cases.json
python3 tools/merge_parts.py             # regenerate src/data/course.js
python3 tools/citydesk.py --kit ../koi-kit   # bring the desk's picture and lights in from the koi-kit project
python3 tools/assets.py                  # rebuild the wall + LQIP + thumb
python3 tools/lint_css.py                # token integrity + one-look contrast
python3 tools/browsercheck.py --fires    # keyboard + click smoke over every action
python3 tools/probe.py                   # one page of machine state as text
python3 tools/shots.py                   # each workspace + contact sheet
```

- **Specs:**
  - `shell`: boot to the desk (no bar, no dock), the bar's workspaces and
    window words on the other workspaces, Terminal/Files from the apps menu
    and the bar on workspace 3 (open, bring forward, put away, in stack mode
    too), stack mode and the terminal's fit at phone width.
  - `desk`: a fresh save (Begin 1.0, only the clock and five buttons on the
    picture, nothing behind the clock); the city loads on sight and holds off the desk; the lamps are in the
    picture; the city moves (the films come after the picture, what nothing passes stays as it was, off the
    desk they stand), is the picture again under Still, and stays the picture where a film cannot be had; `←`/`→` flip and
    wrap and are announced; Enter and a click open with the fade; reduced
    motion is Still with a short fade; the menu with the mouse, `Esc` and
    `Tab`, and the lesson's name coming and going with them; no light scene (an old Ice save opens as Night); the late plate and `?time=`; motion is the
    effects setting; a finished unit says COMPLETE once; the move to MIMEI and
    the luauOS carry-over; tonight's time; the desk keys stay out of the
    launcher; the plain-button fallback; nothing meets or clips at six sizes.
  - `critique-bugs`, `followup`, `review`, `tabs`: the fixes from the earlier
    reviews, each pinned by the test that found it.
  - `wm`: tiling, drag, snap, float, workspaces.
  - `course`: tree, search, progress propagation.
  - `lesson`: runbooks, probes, ticks, tabs, URL + `[`/`]`.
  - `man`.
  - `wallpaper`: the one look, the wall that follows the hour (Night, Late;
    no scene control, `?scene=ice` gives Night), no picker; settings.
  - `goals`.
  - `strangers`: the line under the desk's clock comes from the course and
    goes with the first tick; export, import and the two-step clear (no native dialog); a
    store that will not parse, or a save that throws, keeps `ossuary-1.bak` and
    says so; `storage.persist()` is asked once; step, scroll and probe answers
    come back after a reload without ticking anything; the outline's steps are
    real buttons that take the keyboard to their step; a cold link takes the
    keys.
  - `a11y`: axe + token contrast, in Night and Late.
  - `perf`: the budgets in §8.
  - `visual`: tracked screenshots.
- `visual.spec.js` runs serially (`describe.configure({ mode: 'serial' })`);
  the rest of the suite stays parallel.
- **Visual baselines** live in `tests/visual.spec.js-snapshots/`:
  - Each shot is taken on the quietest machine (`?noboot&fx=0` + reduced
    motion, so the desk is Still), after fonts, the pictures and layout have
    settled.
  - The bar clock is pinned with the fixed-time clock and the desk's clock
    and scene with `?time=23:47`. The desk's rain and snow canvases are
    masked, since the drops are random.
  - The old baselines went with the old desk on 5 Nov 2026. The first run on
    a Mac writes new ones: `npx playwright test tests/visual.spec.js
    --update-snapshots`, then look at them.
  - When one fails, read the diff images in `test-results/` before touching
    `--update-snapshots`.
- **Machine state for tools and tests** is `window.ossuary`:
  - `state`, `progress()`, `cps()` (checkpoints reached; `xp()` is kept for
    old tools and nothing shows it), `fx()`;
  - `wm.*` (rects/activeWs/windowsOn/open/flush);
  - `wall.current()` and `desk()` (the lesson shown, the menu, whether the
    city is up, held or opening, and where the bracket and the name are); `nights()` (tonight and the week);
  - `study()` (the study: the scripts, the drawer and its mode, the outline,
    scene, motion, geometry and weather), `drift()` (whether the traffic
    runs, its frame rate and lights), `lesson()`, `rice.*` (the one-entry
    compatibility surface), `sound`;
  - `still()` (a no-op).
- `tools/browsercheck.py` drives `tools/probe.html` in the Mac's Chrome
  (`tools/_chrome.py`). Its cases were brought up to date with the MIMEI desk
  on 5 Nov 2026 and all pass.
- **URL knobs:** `?noboot` skips the start-up, `?fx=0..3` pins the effects
  level, `?time=23:47` pins the desk's clock and scene, `?scene=night|late`
  forces the scene everywhere, `?manual` drives the
  desk by hand (for films), `#/2.1` opens a stop. `tools/shot.html` composes
  them for pixels.

## 11. Rules

1. No build step. Plain ES modules and CSS layers, served by `./serve.sh`.
2. One look, one contract. Do not add a theme picker, a wall picker, a rice
   stylesheet or an accent colour. One voice (§2): Inter and IBM Plex Mono,
   white and city blue at Night and Late, warm light only at
   the lamp. The desk is the city (§4), the lessons are the study
   (§5), and the manual and settings are the cab (§3).
3. No fake data. If the course, the clock or the learner has not produced a
   number, the UI does not show one.
4. Content is never edited to fit the design — the design bends to the content.
   `content/*.md` stays the single source of lesson truth.
5. Never break `tools/lint_lessons.py`, `tools/extract_cases.py` or
   `tools/merge_parts.py`: the `const` names and `/*@@*/` markers stay.
6. Every visual change lands with a test or a probe number. A look change also
   lands with fresh baselines — after reading the new pixels, never before.
7. The first screen is the desk: the city, its unit windows, the corner
   clock and a menu that comes with the mouse, with no bar and no windows on it. It fits
   without scrolling from 1280×800 to 1920×1080. Do not add panels, a second
   dashboard or duplicate counts; the desk names one lesson at a time.
8. Rain stays off by default. The settings switch and `Alt+Shift+R` remain
   available.
