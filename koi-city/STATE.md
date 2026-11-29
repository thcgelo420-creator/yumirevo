# koi-city: where it stands (one page, read this first)

Updated 29 Nov 2026, after the user rated the full-quality V10 and asked for it to be built into the site.

**What this is.** A standalone 3D scene for the first screen of the MIMEI site: a giant koi swimming through a cyberpunk city. Everything lives in `koi-city/`; the site itself is not touched. `NOTES.md` is the long reference (search it by heading, do not read it whole) and `HISTORY.md` is the working log.

## Where it stands
- **V9, full quality** (`out/mimei-koi-city-v9-*`): its rough was rated 98%. On the full render the user said the city has "the wow effect" but "the holograms are kind of low quality compared to the rest of the city".
- **V10 = V9's city with the three pieces of light rebuilt** (interview 9): the dancer on mist (a 3D figure in simulated silk, thrown on deep mist, shafts of light from the lamp), the shoal (720 tiny koi of light, no red), the willow (lamps as points of light on swaying strings, a visible trunk).
- **V10 rough: rated 98-100%** on 29 Nov ("98-100%, make the full one").
- **V10, full quality: rated 98%** on 29 Nov ("its still 98% but i feel like we can start implementing it to the site, it finally gives the wow effect i always wanted"). Tagged `koi-v10`. `out/mimei-koi-city-v10-1920x1080.png`, `out/mimei-koi-city-v10.mp4` (22 s), `out/mimei-koi-city-v10.html`; live at `http://localhost:8941/index.html?assets=assets_v10&deep=1&tone=3&v10=1`. Made by the runner in about 5 minutes without a Blender render (the near layer rendered on 24 Nov was moved back from `_undone_v10final/`; `FROM=pack`). `verify.sh`: all PASS. Looked at by the lead agent at full size and in 8 frames of the clip: the dancer reads as a figure, the willow's lamps are clean points, the fish are solid, the words on the round towers are readable. Still weak: the pleat patches at the dancer's shoulder show when enlarged.
- **`_undone_v10final/` (about 0.75 GB, ignored by git)** now holds only the out-of-date still, clip and page that another model made on 24 Nov in another chat and that the user had set aside on 29 Nov ("i just wanted to make sure it was you that handled the unfinished work"). Nothing in it is needed any more; delete it only at the user's word.

## Next step
1. **Build the scene into the site (workspace 1).** The user asked for it on 29 Nov. The site is `../` (static, no build step, `./serve.sh` on 8925, Playwright tests, `DESIGN.md`, `HANDOFF.md`). Until this line is replaced by the agreed plan: nothing in the site has been changed yet.
2. If the user wants changes:
   - Page only (`web/app.js`: brightness, size, colour, speed of the three pieces, fog): edit, build the bundle, look at a still (`web/shot10.sh name "" "" assets_v10`), then the runner runs `FROM=out V10=1 TONE=3 TAG=v10 ./final6.sh` (about 3 minutes: still, clip, page, checks).
   - Scene (Blender scripts): rough first (`V10=1 TONE=3 LAYERS=near ./t6.sh name`, about 2 minutes), the user's rating, then the runner runs `V10=1 TONE=3 TAG=v10 BASE=layers_v9 LAYERS=near ./final6.sh` (about 10 minutes).
   - Both lines need `BLENDER=` and `PY=` in front (see Traps).
3. Open points the user has not asked for: the cut-out letters on the left are hard to read behind the wires; the scene is not yet built into the site (workspace 1); the site's `DESIGN.md` is untouched.

## Checks: `./verify.sh`
`TAG=v10 ./verify.sh` for a full version, `ROUGH=1 TAG=v10 ./verify.sh` for a rough in `web/assets_t6`. It prints one PASS/FAIL line per check and `RESULT` last; the exit code is 0 only if all passed. `final6.sh` ends with it.
- Limits: pictures within 0.05/255 of each other (usual values 0.003-0.02); 660 clip frames, none broken; the clip file newer than its frames; the koi at least 12 m from every piece of light; `app.bundle.js` a fresh build of `app.js`.
- Runs on 29 Nov, through the runner: V9 all PASS; the V10 rough all PASS; the full V10 all PASS (still 0.003, self-contained page 0.007, V6b/V7/V8/V9 0.014/0.014/0.006/0.006 of 255, 660 frames none broken, koi 19.6 m from the mist and 24.7 m from the willow).
- Not a number, so not checked: the look, and the words on the round towers. That stays with the lead agent.

## Who does what
- **Lead agent (Claude Fable):** interviews, reference boards, diagnosis, all design code (Blender scripts, `web/app.js`), odd bugs, looking at pictures, these notes, talking to the user.
- **Runner (SWE 2.1 at max effort, free for the user):** long or repetitive command work that is judged by numbers: full renders, packing, clips, `verify.sh`, sweeps. It changes no file itself and stops at the first failed check. The user: "every time you need launch as many swe 2.1 subagents on max effort as you need".
  - In a chat opened after 29 Nov 16:32: start a helper with the profile `koi-runner` (`~/.config/devin/agents/koi-runner.md`); the brief goes in the task. Several can run at once.
  - In an older chat (profiles are read when a chat is opened): write the brief to `/tmp/koi_runner/job.md`, then invoke the skill `koi-run` (`~/.config/devin/skills/koi-run/SKILL.md`). One at a time.
  - A brief names: the directory, the exact commands, what counts as a pass, whether one retry is allowed.
- **The user:** rates every rough and every full version, 0-100%. The rating goes into `HISTORY.md` and this page at once, in the user's words.
- **A new chat for each round** (board, interview, rough, rating, full version), opened with "read koi-city/STATE.md and continue": a long chat costs more on every step.

## Rules of the look (do not break)
- Pink only on the centre towers. The sides are teal, blue and white, with a few warm windows.
- The sky is teal-grey fog: no moon, no stars, no lightning.
- The koi is the hero and is solid. The dancer is the strongest second thing, never stronger than the koi.
- The big screens show abstract NASA pictures: no adverts, no products, no faces. No jellyfish.
- The centre, the background, the poles and the wires stay as they are. Older versions must keep giving their own stills.

## Traps
- The page server dies with a restart of the Mac or a long pause: `cd web && python3 -m http.server 8941`.
- After editing `web/app.js`, build the bundle and read what esbuild prints; a stale bundle shows the old picture.
- V10 is on only with `v10=1` in the page address and `V10=1` in front of `t6.sh` / `final6.sh`; without it everything is V9.
- Black frames: multisampling on the composer and a not-a-number pixel in the fish shader were real causes and are fixed. A rare stalled frame can still come back from Chrome; `final6.sh` makes such frames again, up to three times.
- Python with numpy, scipy and pillow: `/Users/angeladamian/Documents/kikkino projects/rand/.venv/bin/python`. Blender: `/Users/angeladamian/Documents/kikkino projects/rand/blender-4.2/Blender.app/Contents/MacOS/Blender`.
- Commits: allowed on this Mac since 29 Nov, after each rated version (code, notes, small files; tag the version). Never push without the user's word. Reference pictures and heavy files are ignored by git on purpose.
- The chat compacts at about 250k tokens of history (`agent.compaction_threshold_tokens` in `~/.config/devin/config.json`, the user's choice on 29 Nov): keep this page and `HISTORY.md` current, they are what survives.

## Where to look in NOTES.md
- "V10: the three new pieces raised to the city's quality" (the brief) and "V10 as built (rough stage)".
- The "V9" sections for the base; "What is in the folder" for the file map.
