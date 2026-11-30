You are taking over the redesign of my koi city. Make it better: denser, more maximalist cyberpunk, more of a wow, and every bit as photoreal as V10. Right now it is only "a little nicer" than before, and it still needs a lot of polish.

## Read first
- Project: `/Users/angeladamian/Documents/kikkino projects/rand/yumirevo/koi-city`
- `STATE.md` (the entry marked NEWEST) and the last 40 lines of `HISTORY.md`: they hold the exact render commands, paths and what was tried.
- Look at these before touching anything: `out/mimei-koi-city-v10-1920x1080.png` (V10, the one I love), `out/v11_rough17.jpg` (where we are), `out/v11_ref_board.jpg` (I like numbers 1, 2, 3, 6, 7 and 18).

## What it is
A cyberpunk city with a giant koi swimming between round pink towers. It is the desk of MIMEI, my site for learning Roblox Luau. Blender 4.2 (Cycles) renders four depth layers; a three.js page (`web/app.js`) stacks them and adds the koi, the dancer, the willow, the shoal, rain, fog and the colour grade. The new density lives in `dense11.py`, behind `v11=1`. The camera is decided: `22,-25,40,12,2,14`.

## My taste
- The koi is the hero. Pink belongs to the centre towers only. The dancer, willow, shoal and lived-in flats stay.
- Worlds: Ghost in the Shell (1995) and Night City. Packed buildings, levels crossing between them, layer behind layer in haze.
- Colour comes from light built into the architecture and from holograms in the air, never from sign boards.
- Never: sign boards or neon blades on walls, gasworks structures, street clutter, dark glass monoliths, stars, a moon, jellyfish.
- Everything new is modelled and rendered in Blender. Nothing is drawn on top by the page. I have rejected page-drawn trains, traffic, lanterns and an airship.
- No design skills. Use your own eye, and find references whenever you are unsure what real looks like.

## What is weak now
- The centre is burnt out: 6.1% of the middle is pure white, against 3.6% in V10.
- The city is still plain and repetitive: everything new is one kind of flats. It needs other kinds of buildings and far more detail.
- The road has no readable lane marks and a smooth underside; the tower's podium is smooth lower down; the cross road is a plain bridge.
- The train cannot be made out. Bring it nearer or drop it.
- The towers in the haze are simple shapes.

## How to work
- Render previews at `RES=2304x1296`; smaller ones look fake. A full preview takes about 31 minutes, so run the 80-second `camtest.sh` check first.
- The page draws far, mid, near, fg in that order, each rendered alone. Nothing in mid or near may stand behind a far tower, and nothing far may stand in front of mid, or it is drawn wrongly.
- Lights in the far layer are multiplied by the page's fog and glow. Change them in small steps.
- V10 must stay untouched: `TAG=v10 ./verify.sh` must pass.
- Use SWE 2.1 Max Ultrafast subagents (the `koi-runner` profile) for renders, packing, clips and checks, one render at a time. Never give them anything that decides how the city looks.
- Look at every render yourself, at full size, before you show me.
- Show me 1920x1080 pictures, one file per view, with the weak points listed honestly, and ask for a rating from 0 to 100%.
- Ask me when a choice is a matter of taste. Commit on this Mac only; never push. Leave the rest of the site alone.
