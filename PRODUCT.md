# Product

<!-- impeccable:product-schema 1 -->

Product facts only. What the screens look like is in `DESIGN.md`. Lines marked
(repo) were read from the project and not yet confirmed by the owner.

## Platform

web

## Users

- **The owner, first** (confirmed 29 Nov 2026: "Me, mainly"). One person
  teaching themselves Roblox Luau from nothing, at their own desk, mostly late
  in the evening, with Roblox Studio open beside the browser. A lesson takes
  10 to 25 minutes.
- Other beginners may find the course later (repo: progress can be exported
  and imported, and some tests are written for strangers). Decisions are not
  made for them first.

## Product Purpose

MIMEI teaches Roblox Luau from absolute zero: 52 lessons in 12 units, with 210
checkpoints. Nothing in the browser runs Luau. Every script is typed into the
learner's own Roblox Studio, and MIMEI is the workstation around that loop.
It works when the learner finishes lessons, reaches checkpoints and wants to
come back the next night.

## Positioning

The course is a small Linux machine, not a course website: workspaces, a
terminal, man pages and a file tree at `~/roblox-luau`. Progress is only
checkpoints reached. There are no points, ranks or streaks.

## Operating Context

- Four workspaces: 1 the desk, 2 the lessons, 3 the manual, Terminal and
  Files, 4 settings.
- Keyboard first (Alt stands in for Super); every action also has a launcher
  entry.
- Three scenes: Night, Late (by itself from 01:30 to 05:00) and Ice, the
  light one.
- Motion can be set to full, calm or still.
- A static site: plain HTML, CSS and ES modules with no build step, served by
  `serve.sh`. Tests run in Playwright on the system's Chrome; two Python
  lints check the stylesheets and the lessons.

## Capabilities and Constraints

- Lessons are Markdown in `content/`; they are never edited to fit a layout.
- A lesson has steps, checkpoints, predict questions (probes), Studio task
  lists (runbooks), scripts with their expected output, and folded solutions.
- Progress is kept in the browser and can be saved to one file and brought
  back.
- The performance limits are in `DESIGN.md` section 8.
- Open, not decided:
  - how a lesson opens from the desk (two transitions were rejected; parked
    on 29 Nov 2026);
  - whether workspaces 3 and 4 follow the new look of workspace 2;
  - the snowy version of the koi city.

## Brand Commitments

- The name is MIMEI (未明, the hour before dawn). Inside, the code keeps the
  older name `ossuary`, so nothing saved is lost.
- Copy is plain English. The Linux flavour lives in the chrome, the terminal,
  tooltips and man pages; a beginner must never need jargon to learn.
- No invented data: every number comes from the course, the clock or the
  learner's stored state.
- The desk is the koi city (owner, 29 Nov 2026: "we're different, an amazing
  koi city, cyberpunk and futuristic"). Lessons are named by lit windows, one
  per unit; there is no sign.
- Workspace 2, in the owner's words (29 Nov 2026): "gen x soft club aesthetic
  mixed with punk, cyberpunk. but still have that linux core"; "calm text,
  punk in details and loud edges"; behind the lesson, the koi city, blurred.
  Only the feeling of a Linux machine has to survive; every part may be
  rebuilt.

## Evidence on Hand

- 52 written lessons and the unit cheatsheets (`content/`).
- The koi-city scene and its renders (`koi-city/`).
- No testimonials, user counts or benchmarks exist; none may be invented.

## Product Principles

1. The lesson's text comes first: reading for 15 minutes must stay
   comfortable.
2. The machine is honest: it shows only what is true of the course and the
   learner.
3. One learner's taste leads.
4. Everything works from the keyboard.

## Accessibility & Inclusion

Text meets AA (4.5:1) in all three scenes. Every action is reachable by
keyboard, focus is always visible, the Still setting stops motion, and a
polite live region announces what changes.
