/* ════════════════════════════════════════════════════════════════════════════
   MIMEI · UI/DESKTOP
   Workspace 1 is the desk: the city at night, and nothing over it. The
   city is the course: each unit is a window on the dark tower right of the
   centre, climbing floor by floor. A finished unit's window burns cold, the
   unit you are in is the one warm lamp; those are always lit.

   On the picture there is only:
     · the clock, top right, always;
     · the 未 mark and workspaces 01–04, top left: they come up when the
       mouse moves (or Esc, or Tab) and go again;
     · the lesson: a bracket of light on its unit's window and its name
       beside it. They come up when the mouse moves or a key is pressed and
       fade again. ← and → go through every lesson; Enter or a click opens
       the one shown. The bracket and the name are one real button
       (#cr-sign): its words are text for a screen reader, a change is read
       out, and keyboard focus keeps it up.

   Sound, motion and tonight's goal are in Settings (workspace 4). The scene
   (desk/city.js) loads the first time the desk is seen, and the desk clock
   holds whenever it is not on screen. Every fade here runs on that clock,
   so a film of the desk (?manual) is frame-exact.
   ════════════════════════════════════════════════════════════════════════════ */

import { lessonById, writtenLessons } from '../data/course.js';
import { isDone, save, state } from '../core/state.js';
import { announce, log } from '../core/journal.js';
import { activeWs, focusedId, goWorkspace, menuOpen, onWM, openWindow } from '../core/wm.js';
import { fxLevel, onFx } from '../core/effects.js';
import { sound } from '../core/sound.js';
import { overlayOpen } from '../core/keys.js';
import { onPaint } from './window.js';
import { currentLessonId, openLesson } from './session.js';
import { openMan } from './man.js';
import { clock, clamp, ease, onFrame, startClock, stopClock, tween, wait } from '../desk/clock.js';
import { completePage, finishedUnits, lessonPage, unitIndex } from '../desk/pages.js';
import { sceneFor } from '../desk/scenes.js';
import { leap } from '../desk/leap.js';

let desk = null, els = {};
const q = sel => desk && desk.querySelector(sel);
const qs = new URLSearchParams(location.search);
const booting = () => document.body.classList.contains('booting');
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ── time: live, or pinned for a screenshot (?time=23:47) or a film (?manual) ── */
let T0 = null;
{
  const t = /^(\d{1,2}):(\d{2})$/.exec(qs.get('time') || '');
  if (t) { T0 = clock.manual ? new Date(2026, 10, 5) : new Date(); T0.setHours(+t[1], +t[2], 0, 0); }
  else if (clock.manual) T0 = new Date(2026, 10, 5, 23, 47, 38);
}
const now = () => (T0 ? new Date(T0.getTime() + clock.t * 1000) : new Date());

/* ── motion and scene ─────────────────────────────────────────────────────── */
const MOTION = ['full', 'calm', 'still'];
const forcedMotion = MOTION.includes(qs.get('motion')) ? qs.get('motion') : /[?&]still\b/.test(location.search) ? 'still' : null;
/* effects level 2 or 3 is Full, 1 is Calm, 0 (and reduced motion, which forces 0) is Still */
const motionFor = lvl => (lvl >= 2 ? 'full' : lvl === 1 ? 'calm' : 'still');
const motionNow = () => forcedMotion || motionFor(fxLevel());
const reducedOS = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const forcedScene = ['night', 'late'].includes(qs.get('scene')) ? qs.get('scene') : null;
const sceneNow = () => forcedScene || sceneFor(state.scene, now());

/* ── what the sign is about ───────────────────────────────────────────────── */
/** The stop the desk is about: the open lesson if it is not finished, else the next one not finished after it
 *  (or the first one not finished anywhere), else the open lesson or the first. */
export function hereStop() {
  const all = writtenLessons();
  if (!all.length) return null;
  const open = lessonById(currentLessonId());
  const at = open ? all.findIndex(l => l.id === open.id) : -1;
  if (at >= 0 && !isDone(open.id)) return all[at];
  const after = at >= 0 ? all.slice(at + 1).find(l => !isDone(l.id)) : null;
  return after || all.find(l => !isDone(l.id)) || (at >= 0 ? all[at] : all[0]);
}

/** The page the desk opens on: a unit finished since the sign last said so (once), or the stop the desk is about.
 *  `keep` looks without using up the COMPLETE: the desk is mounted before anyone has seen it. */
function startPage({ keep = false } = {}) {
  const fresh = finishedUnits().filter(g => !state.unitsSeen.includes(g));
  if (fresh.length) {
    if (!keep) {
      state.unitsSeen = [...state.unitsSeen, ...fresh];
      save();
    }
    return completePage(fresh[fresh.length - 1]);
  }
  const l = hereStop();
  return l ? lessonPage(l) : null;
}

/* ── state of the desk ────────────────────────────────────────────────────── */
let world = null, worldP = null;
let shown = null;               // the page on the sign: { kind, id, lines, say }
let entered = false;            // the desk is on screen (entered and not yet left)
let leaping = false, held = true, lastWs = 0, minute = '';
/* k: the workspace switch, 0..1; nk: the lesson's bracket and name, 0..1 (up until wakeUntil, on the desk clock) */
const ui = { k: 0, show: false, pinned: false, lastMove: -99, hover: false, live: false, idle: false,
  dip: 1, fade: 1, overSign: false, signFocus: false, nk: 0, wakeUntil: -99, last: {} };
const WAKE_MOUSE = 2.6, WAKE_KEY = 4, WAKE_ENTER = 5;

/* ── the skeleton: drawn at once, the world fills in behind it ────────────── */
const WS = [
  { n: 2, name: 'lessons' },
  { n: 3, name: 'manual' },
  { n: 4, name: 'settings' },
];
const p2 = n => String(n).padStart(2, '0');

function skeleton() {
  return `
  <div class="cr-world" aria-hidden="true">
    <div class="cr-backs"></div>
    <div class="cr-fronts"></div>
  </div>
  <button class="cr-sign" id="cr-sign" type="button" aria-describedby="cr-hint"><span class="sr-only" id="cr-say"></span></button>
  <svg class="cr-ring" aria-hidden="true" width="530" height="400" viewBox="0 0 530 400"><polygon points=""/></svg>
  <span class="sr-only" id="cr-hint">Enter opens it. The left and right arrow keys show the other lessons.</span>
  <div class="cr-hud"><div class="cr-clock" aria-hidden="true"></div></div>
  <div class="cr-menu" id="cr-menu">
    <nav class="m tl" aria-label="MIMEI">
      <div class="brand"><img class="cr-mark" src="assets/crane/mark-snow.webp" alt="" width="240" height="284"><span>MIMEI</span></div>
      <div class="ws">
        <button type="button" class="on" aria-current="page" title="The desk (Alt+1)">01 desk</button>
        ${WS.map(w => `<button type="button" data-ws="${w.n}" title="${w.name[0].toUpperCase()}${w.name.slice(1)} (Alt+${w.n})">${p2(w.n)}<span class="sr-only"> ${w.name}</span></button>`).join('')}
      </div>
    </nav>
  </div>
  <div class="cr-fade" aria-hidden="true"></div>`;
}

/* ── painting the words ───────────────────────────────────────────────────── */
function paintHud(d = now()) {
  els.clock.textContent = `${p2(d.getHours())}:${p2(d.getMinutes())}`;
}

/* ── the sign ─────────────────────────────────────────────────────────────── */
function setPage(page, kind = 'auto', { say = false } = {}) {
  shown = page;
  if (!page) return;
  els.say.textContent = page.say;
  if (world && !leaping) world.show(page, kind);              // the bracket hops to the lesson's unit and the name changes (desk/city.js)
  if (say) announce(page.say);
}

/** ← and →: every written lesson, in course order, wrapping at the ends. */
function flip(dir) {
  const all = writtenLessons();
  if (!all.length || !shown) return;
  let i;
  if (shown.kind === 'complete') {
    const at = shown.id ? all.findIndex(l => l.id === shown.id) : all.length;
    i = dir > 0 ? at : at - 1;
  } else {
    i = all.findIndex(l => l.id === shown.id) + dir;
  }
  i = (i + all.length) % all.length;
  sound.event({ type: 'ui' });
  setPage(lessonPage(all[i]), 'wipe', { say: true });
}

/** The page again from the progress (a checkpoint ticked in another tab, a lesson finished): rolls only what changed. */
function refreshSign() {
  if (!shown || !shown.id || shown.kind === 'complete' || leaping) return;
  const l = lessonById(shown.id);
  if (!l) return;
  const page = lessonPage(l);
  if (page.say === shown.say) return;
  setPage(page, 'auto');
}

/** Enter or a click: the lesson on the sign (after COMPLETE, the next unit's first lesson; after the course, the index). */
async function openShown() {
  if (leaping || !shown) return;
  if (!shown.id) { openWindow('course'); return; }
  const id = shown.id, l = lessonById(id);
  if (!l) return;
  leaping = true;
  desk.classList.add('leaping');
  holdCheck();
  announce(`Opening ${l.n} ${l.title}`);
  sound.event({ type: 'leap' });
  try {
    await leap({
      /* the opening is a plain short fade for now: the way into the city is still to be found with the owner */
      world, worldEl: q('.cr-world'), curtain: els.curtain, motion: 'still',
      dip: a => { ui.dip = a; },
      open: () => openLesson(id),
    });
  } catch (e) {
    console.warn('desk: the leap did not finish', e);
    if (activeWs() === 1) openLesson(id);
  } finally {
    leaping = false;
    desk.classList.remove('leaping');
    ui.dip = 1;
    holdCheck();
  }
}

/** The `m` key: the manual page for the lesson on the sign. False when the desk is not what the learner is looking at. */
export function deskManual() {
  if (!desk || leaping || activeWs() !== 1 || focusedId() || booting()) return false;
  const id = shown && shown.id ? shown.id : (hereStop() || {}).id;
  if (!id) return false;
  openMan(id);
  return true;
}

/* ── the world ────────────────────────────────────────────────────────────── */
const uScale = () => clamp(innerHeight / 1080, .8, 1.2);

function ensureWorld() {
  if (worldP) return worldP;
  worldP = import('../desk/city.js').then(async ({ World }) => {
    /* the button and its ring lie over the bracket and the name, wherever the view puts them */
    const w = new World(q('.cr-world'), { motion: motionNow(), onEvent: e => sound.event(e), sign: els.sign, ring: els.ring });
    await w.start(sceneNow());
    world = w;
    paintUnits();
    desk.classList.add('up');
    if (w.missing.length) log('warn', `[ ! ] the desk is missing ${w.missing.join(', ')} — it still works without`);
    return w;
  }).catch(e => {
    console.warn('desk: the city did not load', e);
    log('warn', '[ ! ] the desk could not draw the city — the lesson and the workspaces still work');
    desk.classList.add('no-world');
    return null;
  });
  return worldP;
}

/** Resolves once the first picture is up (or could not be had); the start-up waits on it. */
export const deskReady = () => (activeWs() === 1 ? ensureWorld().then(() => true) : Promise.resolve(false));

function holdCheck() {
  const want = leaping || (activeWs() === 1 && !document.hidden && !booting());
  if (want) startClock(); else stopClock();
  held = !want;
}

async function enter(first) {
  entered = true;
  ui.fade = 1;
  ui.dip = 1;
  setPage(startPage(), 'none');
  paintAll();
  holdCheck();
  ui.wakeUntil = clock.t + WAKE_ENTER;            // arriving shows the lesson once, then it goes
  sound.desk(true);
  const w = await Promise.race([ensureWorld(), sleep(4000)]);
  if (!entered) return;
  if (w) {
    if (w.scene !== sceneNow()) await w.setScene(sceneNow(), 0);
    w.setMotion(motionNow());
  }
  sound.scene(sceneNow());
  tween(first ? 1.2 : .7, e => { ui.fade = 1 - e; }, ease.sine);
  if (!w || !shown) return;
  if (first || w.blank) {
    await wait(first ? .9 : .25);
    if (!entered || leaping) return;
    w.show(shown, 'power');
    sound.event({ type: 'hum', level: 1 });
  } else {
    w.show(shown, 'auto');
  }
}

function exit() {
  entered = false;
  sound.desk(false);
  ui.pinned = false; ui.show = false; ui.k = 0; ui.nk = 0; ui.wakeUntil = -99; ui.fade = 1;
  paintFrame();
}

function onWorkspace() {
  const ws = activeWs();
  if (ws !== lastWs) {
    const was = lastWs;
    lastWs = ws;
    if (was === 1) exit();
    if (ws === 1 && !booting()) enter(false);
  }
  holdCheck();
}

/* ── the workspace switch and the lesson's name: up with the mouse or a key ── */
/** The clock passed 01:30 or 05:00: the city's sound follows (the picture is one city). */
function applyScene() {
  const k = sceneNow();
  sound.scene(k);
  if (world && world.scene !== k) world.setScene(k, 0);
}

function wireMenu() {
  const wake = e => {
    ui.lastMove = clock.t;
    ui.wakeUntil = Math.max(ui.wakeUntil, clock.t + WAKE_MOUSE);
    ui.show = true;
    ui.hover = !!(e.target.closest && e.target.closest('.m'));
  };
  desk.addEventListener('pointermove', wake);
  desk.addEventListener('pointerdown', wake);
  desk.addEventListener('pointerleave', () => { ui.hover = false; });
  for (const b of desk.querySelectorAll('.ws [data-ws]')) b.onclick = () => { sound.event({ type: 'ui' }); goWorkspace(+b.dataset.ws); };
  els.sign.onclick = () => openShown();
  els.sign.addEventListener('pointerenter', () => { ui.overSign = true; });
  els.sign.addEventListener('pointerleave', () => { ui.overSign = false; });
  els.sign.addEventListener('focus', () => { ui.signFocus = true; });
  els.sign.addEventListener('blur', () => { ui.signFocus = false; });
}

/* ── the keys: only on the desk, with no window, field, launcher or menu in the way ── */
function onKey(e) {
  if (!desk || activeWs() !== 1 || booting()) return;
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
  if (focusedId() || menuOpen() || overlayOpen()) return;
  const a = document.activeElement;
  if (a && (/INPUT|TEXTAREA|SELECT/.test(a.tagName) || a.isContentEditable)) return;
  if (leaping) { if (['ArrowLeft', 'ArrowRight', 'Enter', 'Escape'].includes(e.key)) e.preventDefault(); return; }
  const onControl = a && a !== document.body && a !== document.documentElement && a.closest && a.closest('button, a, [tabindex]');
  ui.wakeUntil = Math.max(ui.wakeUntil, clock.t + WAKE_KEY);      // any key on the desk brings the lesson's name up
  switch (e.key) {
    case 'ArrowRight': case 'ArrowLeft':
      e.preventDefault();
      flip(e.key === 'ArrowRight' ? 1 : -1);
      break;
    case 'Enter':
      /* a button the keyboard is on takes its own Enter (the sign's opens the lesson); one only clicked with the
         mouse keeps focus without showing it, and Enter still means the sign */
      if (onControl && a.matches(':focus-visible')) return;
      e.preventDefault();
      if (onControl) a.blur();
      openShown();
      break;
    case 'Escape':
      /* Esc pins the switch and the name up, and lets them go again */
      e.preventDefault();
      ui.pinned = !(ui.pinned || ui.k > .5);
      ui.show = ui.pinned;
      if (!ui.pinned) { ui.lastMove = -99; ui.wakeUntil = -99; if (els.menu.contains(a) || a === els.sign) a.blur(); }
      break;
    default: break;
  }
}

/* ── one frame of the words (on the desk clock) ───────────────────────────── */
function set(el, key, v) { if (ui.last[key] !== v) { ui.last[key] = v; el.style.opacity = v; } }

function paintFrame(t = clock.t, dt = 0) {
  if (!desk) return;
  const d = now(), m = `${d.getHours()}:${d.getMinutes()}`;
  if (m !== minute) {
    minute = m;
    paintHud(d);
    if (entered && !leaping && world && world.scene !== sceneNow()) applyScene();   // 01:30 and 05:00
  }
  /* the keyboard in the switch keeps it up; a button clicked with the mouse keeps its focus but not the switch */
  const a = document.activeElement;
  const inMenu = !!a && els.menu.contains(a) && a.matches(':focus-visible');
  const idle = t - ui.lastMove > WAKE_MOUSE && !ui.hover && !inMenu;
  if (!ui.pinned && idle) ui.show = false;
  if (inMenu) ui.show = true;
  ui.k = clamp(ui.k + (ui.show ? dt / .45 : -dt / .9));
  set(els.menu, 'menu', (ease.sine(ui.k) * ui.dip).toFixed(3));
  const live = ui.show || ui.k > .5;
  if (live !== ui.live) { ui.live = live; els.menu.classList.toggle('cr-live', live); }
  set(els.hud, 'hud', ui.dip.toFixed(3));
  set(els.fade, 'fade', ui.fade.toFixed(3));
  const awake = t - ui.lastMove < WAKE_MOUSE || ui.pinned || inMenu;
  if (awake === ui.idle) { ui.idle = !awake; desk.classList.toggle('cr-idle', ui.idle); }
  /* the lesson's bracket and name: up while something woke them, the pointer is on them or the keyboard is */
  const nameUp = leaping || ui.pinned || inMenu || ui.overSign || ui.signFocus || t < ui.wakeUntil;
  ui.nk = clamp(ui.nk + (nameUp ? dt / .35 : -dt / .9));
  if (world) {
    world.wake = +ease.sine(ui.nk).toFixed(3);
    world.act = !leaping && (ui.overSign || ui.signFocus) ? 1 : 0;
  }
}

function paintAll() {
  if (!desk) return;
  paintHud();
  paintUnits();
  if (entered) refreshSign();
}

/** The city's windows: one per unit. Finished units burn cold, the one you are in is the warm lamp (desk/city.js). */
function paintUnits() {
  if (!world) return;
  const l = hereStop();
  world.units(finishedUnits().map(unitIndex), l ? unitIndex(l.g) : -1);
}

/* ── mount ────────────────────────────────────────────────────────────────── */
/** `later`: the URL asked for a lesson, which opens as soon as the start-up is done (main.js). */
export function mountDesktop(el, { later = false } = {}) {
  desk = el;
  if (!desk) return null;
  desk.classList.add('cr', 'dark');
  desk.innerHTML = skeleton();
  els = {
    sign: q('#cr-sign'), say: q('#cr-say'), ring: q('.cr-ring'), hud: q('.cr-hud'), clock: q('.cr-clock'),
    menu: q('#cr-menu'), fade: q('.cr-fade'),
  };
  els.curtain = document.getElementById('leap') || Object.assign(document.createElement('div'), { id: 'leap' });
  els.curtain.setAttribute('aria-hidden', 'true');
  if (!els.curtain.isConnected) document.body.appendChild(els.curtain);

  const setU = () => desk.style.setProperty('--u', uScale().toFixed(3));
  setU();
  addEventListener('resize', setU);

  wireMenu();
  addEventListener('keydown', onKey, { capture: true });
  onFrame(paintFrame);
  shown = startPage({ keep: true });
  if (shown) els.say.textContent = shown.say;
  paintAll();
  paintFrame();

  onPaint(paintAll);
  onFx(() => { if (world) world.setMotion(motionNow()); });
  onWM(onWorkspace);
  document.addEventListener('visibilitychange', holdCheck);
  lastWs = activeWs();
  if (lastWs === 1 && !later) ensureWorld();   // the pictures load while the start-up is still dark
  /* the start-up lifts by dropping body.booting; the desk powers on once it has. A link to a lesson opens the
     lesson straight after, so then the city waits until the desk is actually shown. */
  const powerOn = () => {
    if (!later) { enter(true); return; }
    setTimeout(() => { if (activeWs() === 1 && !entered) enter(true); }, 0);
  };
  let up = !booting();
  const lifted = () => {
    if (up || booting()) return;
    up = true;
    if (activeWs() === 1) powerOn();
    holdCheck();
  };
  new MutationObserver(lifted).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  if (up && lastWs === 1) powerOn();
  holdCheck();
  return desk;
}

/** What the tests read: the page on the sign, the corners, and whether the world is up and running. */
export const deskReport = () => ({
  started: !!world, loading: !!worldP && !world, held, leaping, entered,
  page: shown ? { kind: shown.kind, id: shown.id, say: shown.say, lines: shown.lines.map(l => l.text) } : null,
  menu: { shown: ui.show, pinned: ui.pinned, k: +ui.k.toFixed(2), idle: ui.idle }, name: +ui.nk.toFixed(2),
  fade: +ui.fade.toFixed(2), dip: +ui.dip.toFixed(2), motion: motionNow(), scene: sceneNow(),
  world: world ? world.report() : null,
});

/* Kept as a no-op for older tools. */
export function stillDeck() {}

/* The lessons (study.js) wear the desk's clock, motion, scene and icons. */
export { now as deskNow, motionNow, sceneNow, reducedOS };
