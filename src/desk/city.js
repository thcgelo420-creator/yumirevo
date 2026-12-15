/* ════════════════════════════════════════════════════════════════════════════
   MIMEI · DESK/CITY
   The city as the desk: one rendered picture of a city at night (made in the
   koi-kit project, brought in by tools/citydesk.py). The city is the course:
   one window per unit on the dark tower right of the centre, climbing floor
   by floor from the street.

     · a finished unit's window burns cold, the unit you are in is the one
       warm lamp, the rest stay dark. Each light was rendered with the city,
       haze and glow included, and is laid over the picture with the screen
       blend (data/city.js), so it sits in the picture, not on it
     · a fine bracket of light sits on the unit of the lesson the desk is
       showing. A fine line runs from it down the edge of the windows to a
       line under the tower, and the lesson's name and facts stand under
       that line: the one calm, dark place beside the tower, where white
       words can be read with nothing behind them (the roofs at its foot).
       The higher the unit, the longer the line. The real button (#cr-sign)
       and its focus ring lie over the bracket, the line and the name
     · the city moves. The two sharks of light swim round it in slow circles
       (the far one round the pink tower and behind it, the near one out over
       the avenue, off the picture and back), their light travels over the
       roofs and streets under them, and the traffic flows. All of it was
       rendered with the city (its air, its glow, the towers that stand
       before a shark) and comes as two films that play round and round: the
       traffic's (a short loop) and, over it, the sharks' (a long one). A
       film is not shown: each of its frames is two layers, one that the city
       without sharks and cars (the stage) is multiplied by and one that is
       laid over that as light (the traffic's is added; the sharks' with the
       screen blend: where a shark's light falls on the traffic it adds less
       the brighter it is there already, as it does in the rendered picture).
       So whatever stands still is the picture
       itself, as sharp as it was rendered, and only what moves went through
       a film. The stage and the films are fetched after the picture is up,
       and the moving city comes up over it. Where they cannot be had the
       picture stays: it is the films' first frame
     · motion: 'full', 'calm' or 'still'. Full: the city moves. Calm: it
       moves slower. Still: the picture as it was rendered, nothing more
       fetched, a lamp switches where it would fade and the bracket jumps
       where it would glide
     · Night and Late show this one city

   It keeps the interface ui/desktop.js used of the views before it.
   ════════════════════════════════════════════════════════════════════════════ */

import { clamp, clock, clockRunning, onFrame } from './clock.js';
import { CITY } from '../data/city.js';

const MIN_ASPECT = 1.6;                 // the picture's box is never narrower than 16:10: on a narrower desk its left is cropped
const MAX_W = 3840;                     // the most pixels across the page draws
const HOP = .38, FADE = .7;             // seconds: the bracket's glide to another unit, a lamp's fade
const NAME_Y = 886;                     // the line the name stands under (picture px): just under the tower's foot, over the dark roofs
const NAME_W = 640;                     // the widest the name may be (px at 1080 high); a longer one wraps
const FILM_IN = 1.4;                    // seconds: the moving city comes up over the still picture
const CALM = 1.4;                       // 'calm': whatever moves takes this much longer
const UNITS = CITY.units.length;
const SIGNS = [[-1, -1], [1, -1], [1, 1], [-1, 1]];

const make = (cls, html = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; return e; };
const load = async src => { const i = new Image(); i.decoding = 'async'; i.src = src; await i.decode(); return i; };

export class World {
  /**
   * root: the element holding .cr-backs and .cr-fronts
   * sign, ring: the desk's real button and its focus ring, kept over the bracket and the name
   * onEvent({type, ...}): for the sound
   */
  constructor(root, { motion = 'full', onEvent = null, sign = null, ring = null } = {}) {
    this.host = make('city-host', '<canvas class="city"></canvas>');
    this.marks = make('city-marks', '<svg class="city-br" aria-hidden="true"><path d=""/></svg><div class="city-lead"></div><div class="city-tag"><div class="city-t"></div><div class="city-f"></div></div>');
    this.root = root; this.x0 = 0; this.clear = 0; this.brBox = [0, 0, 0, 0]; this.tagBox = [0, 0, 0, 0];
    root.querySelector('.cr-backs').append(this.host);
    root.querySelector('.cr-fronts').append(this.marks);
    this.canvas = this.host.querySelector('canvas'); this.ctx = null;
    this.br = this.marks.querySelector('.city-br'); this.brPath = this.br.querySelector('path');
    this.lead = this.marks.querySelector('.city-lead'); this.tag = this.marks.querySelector('.city-tag');
    this.sign = sign; this.ring = ring; this.onEvent = onEvent;
    this.pic = null; this.lights = null; this.scene = null; this.missing = []; this.motion = motion;
    this.film = null; this.asked = false; this.rest = null; this.bare = null; this.cut = false;
    this.w = 0; this.h = 0; this.s = 1; this.ox = 0; this.oy = 0;
    this.act = 0; this.wasAct = -1; this.wake = 1; this.frames = 0; this.dirty = true;
    this.page = null; this.next = null; this.unit = 0; this.from = 0; this.hopT = -9; this.k = 0; this.blank = true;
    this.done = []; this.here = -1; this.box = [0, 0, 0, 0]; this.tagW = 0; this.tagH = 0; this.last = ''; this.lastBr = '';
    /* each unit's two lights, 0..1: what is drawn now, and what it is going to */
    this.cold = new Float32Array(UNITS); this.warm = new Float32Array(UNITS); this.told = false;
    onFrame((t, dt) => this.frame(t, dt));
    /* the desk's size changes with the window, and from nothing to the screen when the desk is shown again:
       a city that finished loading while another workspace was up is fitted and painted on coming back */
    new ResizeObserver(() => this.fit()).observe(root);
  }

  emit(e) { if (this.onEvent) { try { this.onEvent(e); } catch (_) { /* the picture never waits on the sound */ } } }

  /** The picture fills its box, which is never narrower than 16:10: on a narrower desk the left of the city is cropped, so the tower keeps its place from the right edge. */
  fit() {
    const W = this.root.clientWidth, H = this.root.clientHeight, w = Math.max(W, Math.round(H * MIN_ASPECT));
    if (!W || !H) return;
    this.x0 = W - w; this.w = w; this.h = H;
    this.host.style.width = this.marks.style.width = `${w}px`;
    this.s = Math.max(w / CITY.w, H / CITY.h);
    this.ox = (w - CITY.w * this.s) / 2; this.oy = (H - CITY.h * this.s) / 2;
    /* drawn at the screen's own pixels, so the picture is as sharp as the screen can show it */
    const r = Math.min(devicePixelRatio || 1, MAX_W / w), cw = Math.round(w * r), ch = Math.round(H * r);
    if (this.canvas.width !== cw || this.canvas.height !== ch) { this.canvas.width = cw; this.canvas.height = ch; }
    if (this.pic) this.room();
    this.dirty = true; this.cut = false; this.last = ''; this.lastBr = '';
  }

  /** Load the picture and draw it. Throws when this machine cannot show it (the desk then shows the plain button). */
  async start(k) {
    this.ctx = this.canvas.getContext('2d', { alpha: false });
    if (!this.ctx) throw new Error('no canvas');
    const lights = load(CITY.lights).catch(() => null);
    this.pic = await load(CITY.src).catch(() => load(CITY.alt));
    this.lights = await lights;
    if (!this.lights) this.missing.push('lights');
    this.scene = k;
    this.fit();
    if (this.told) this.light(true);
    if (this.w) { this.paint(); this.place(clock.t); }      // not while the desk is away: fit() does both when it is shown
    this.roll();                                            // not waited for: the desk is up with the picture
    return this;
  }

  /* ── what moves ─────────────────────────────────────────────────────────── */
  /** Fetch the stage and the films (data/city.js `motion`), once, and only where something may move. A film is fetched whole before it
      plays, so it runs from memory, round and round, without asking the server again. */
  async roll() {
    const m = CITY.motion, net = navigator.connection;
    if (this.asked || !m || !this.pic || this.motion === 'still' || clock.manual || (net && net.saveData)) return;
    this.asked = true;
    try {
      if (!document.createElement('video').canPlayType(m.type)) throw new Error('this browser does not play the films');
      const [stage, ...blobs] = await Promise.all([load(m.stage), ...m.films.map(({ src }) => fetch(src).then(r => { if (!r.ok) throw new Error(`${src}: ${r.status}`); return r.blob(); }))]);
      const f = { vs: [], stage, a: 0, fresh: true };
      const vs = blobs.map(b => {
        const v = document.createElement('video');
        v.muted = true; v.loop = true; v.playsInline = true;
        v.playbackRate = this.motion === 'calm' ? 1 / CALM : 1;
        v.src = URL.createObjectURL(b);
        v.ontimeupdate = () => { if (!clockRunning()) v.pause(); };      // off the desk the clock stands (ui/desktop.js), and so do the films
        const seen = () => { f.fresh = true; v.requestVideoFrameCallback(seen); };
        if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(seen);
        return v;
      });
      await Promise.all(vs.map(v => v.play()));             // refused (a browser saving power) or not readable: the picture stays
      f.vs = vs; this.film = f;
      if (this.motion === 'still') vs.forEach(v => v.pause());
    } catch (e) { this.missing.push('films'); console.warn('desk: the city stays still', e); }
  }

  /** Night and Late are one city: the scene is only remembered (the sound follows it). */
  setScene(k) {
    if (k !== this.scene) { this.scene = k; this.emit({ type: 'mode', to: k }); }
    return Promise.resolve();
  }

  setMotion(m) {
    this.motion = m; this.dirty = true;
    const f = this.film;
    if (f) for (const v of f.vs) v.playbackRate = m === 'calm' ? 1 / CALM : 1;
    if (m !== 'still') this.roll(); else if (f) { f.a = 0; f.vs.forEach(v => v.pause()); this.cut = false; }      // still: the picture again, as it was rendered
  }

  /* ── the windows ────────────────────────────────────────────────────────── */
  /** `done`: the indexes of the finished units; `here`: the unit you are in (-1: none). */
  units(done, here) {
    const first = !this.told;
    this.done = done.slice(); this.here = here; this.told = true;
    this.light(first);                    // the first time they are simply lit: the desk comes out of the dark with its lamps on
  }

  /** `now`: the lamps are set at once (the first time, and always when still); else frame() fades them. */
  light(now = false) {
    if (!this.pic) return;
    if (now || this.motion === 'still') {
      for (let i = 0; i < UNITS; i++) { this.warm[i] = i === this.here ? 1 : 0; this.cold[i] = i !== this.here && this.done.includes(i) ? 1 : 0; }
    }
    this.dirty = true;
  }

  /** A unit's window: its four corners in the box's css px. */
  at(i) { return CITY.units[i].quad.map(([x, y]) => [this.ox + x * this.s, this.oy + y * this.s]); }

  /* ── the name ───────────────────────────────────────────────────────────── */
  /** Show a page (desk/pages.js): its `tag` says which unit's window, the title and the facts. `kind` 'none' swaps at once. */
  show(page, kind = 'auto') {
    if (!page || !page.tag) return;
    const first = this.blank, now = kind === 'none' || first || this.motion === 'still';
    this.blank = false;
    this.next = page;
    this.from = first ? clamp(page.tag.unit, 0, UNITS - 1) : this.unit;
    this.unit = clamp(page.tag.unit, 0, UNITS - 1);
    this.hopT = now ? -9 : clock.t;
    if (now) this.write();
    if (!first) this.emit({ type: 'sign', kind });
    this.dirty = true;
  }

  write() {
    if (!this.next) return;
    this.page = this.next; this.next = null;
    this.tag.querySelector('.city-t').textContent = this.page.tag.t;
    /* the facts break only at their dots: "4 checkpoints" is never cut in two */
    this.tag.querySelector('.city-f').textContent = this.page.tag.m.split(' · ').map(f => f.replace(/ /g, '\u00a0')).join(' · ');
    this.room();
  }

  /** Where the line from the bracket meets the name's line: down the left edge of the windows to NAME_Y (the box's css px). It is the middle of the name. */
  foot() {
    const S = this.h / 1080 || 1, a = CITY.units[UNITS - 1].quad[3], b = CITY.units[0].quad[3], k = (NAME_Y - b[1]) / (b[1] - a[1]);
    const x = this.ox + (b[0] + (b[0] - a[0]) * k) * this.s - 7 * S;
    /* on a screen much wider than the picture its bottom is cropped: the name comes up as far as it must to stay whole */
    return [x, Math.min(this.oy + NAME_Y * this.s, this.h - this.tagH - 24 * S)];
  }

  /** How wide the name may be: centred on the foot, clear of the screen's right edge and of the menu's block at the left (keepClear). A longer one wraps. */
  room() {
    if (!this.pic) return;
    const S = this.h / 1080 || 1, x = this.ox + (CITY.units[0].quad[3][0]) * this.s;
    const half = Math.min(x - (Math.max(this.clear, 16 * S) - this.x0), this.w - 24 * S - x);
    this.tag.style.maxWidth = `${Math.max(200, Math.round(Math.min(2 * half, NAME_W * S)))}px`;
    this.tagW = this.tag.offsetWidth; this.tagH = this.tag.offsetHeight;
    this.last = '';
  }

  blink() { this.emit({ type: 'blink' }); }
  attach() { /* the button and the ring are placed by place(), every frame */ }
  /** The name stays right of this x, in the desk's css px (nothing sets it now: the desk has no bottom-left block). */
  set keepClear(px) { if (px !== this.clear) { this.clear = px; this.room(); } }

  /** The name's box, four corners on screen, css px (the bracket's box is `brBox`; the button covers both and the strip between). */
  face() { const [l, t, r, b] = this.tagBox; return [[l, t], [r, t], [r, b], [l, b]]; }

  /* ── the frame ──────────────────────────────────────────────────────────── */
  frame(t, dt) {
    if (!this.pic || !this.w) return;
    this.frames++;
    const still = this.motion === 'still', step = still ? 1 : dt / (this.motion === 'calm' ? FADE * 2 : FADE);
    for (let i = 0; i < UNITS; i++) {
      const w = i === this.here ? 1 : 0, c = i !== this.here && this.done.includes(i) ? 1 : 0;
      if (this.warm[i] !== w) { this.warm[i] = w > this.warm[i] ? Math.min(w, this.warm[i] + step) : Math.max(w, this.warm[i] - step); this.dirty = true; }
      if (this.cold[i] !== c) { this.cold[i] = c > this.cold[i] ? Math.min(c, this.cold[i] + step) : Math.max(c, this.cold[i] - step); this.dirty = true; }
    }
    if (still) this.k = 1; else if (!this.blank) this.k = clamp(this.k + dt / .6);
    const f = this.film;
    if (f && !still) {
      for (const v of f.vs) if (v.paused) v.play().catch(() => {});
      /* drawn again when a film shows a new frame (24 a second), and with every frame of the page while it comes up */
      if (f.fresh || f.a < 1 || !f.vs[0].requestVideoFrameCallback) this.dirty = true;
      f.a = Math.min(1, f.a + dt / FILM_IN); f.fresh = false;
    }
    if (this.dirty) this.paint();
    this.place(t);
  }

  /** The picture, and over it each lit window's light. Once the films run, the picture is the stage under each film's two layers, multiplied
      by `dim` and then lit by `add`, laid with the blend the film names (the traffic's, then the sharks': a shark hangs before the cars
      under it), and comes up over the still one. */
  paint() {
    const c = this.ctx, r = this.canvas.width / this.w, s = this.s * r, at = [this.ox * r, this.oy * r, CITY.w * s, CITY.h * s];
    const f = this.film && this.film.a > 0 ? this.film : null;
    c.save();
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    if (!f) c.drawImage(this.pic, ...at);
    else {
      /* the still picture and the stage at the screen's own pixels, kept once per size: a frame only copies the stage and lays the film's
         two layers over it (the page's finest scaling is slow on anything drawn with every frame) */
      if (!this.cut) {
        [this.rest, this.bare] = [this.pic, f.stage].map(pic => {
          const cv = document.createElement('canvas'), x = cv.getContext('2d', { alpha: false });
          cv.width = this.canvas.width; cv.height = this.canvas.height;
          x.imageSmoothingQuality = 'high'; x.drawImage(pic, ...at);
          return cv;
        });
        this.cut = true;
      }
      if (f.a < 1) c.drawImage(this.rest, 0, 0); else this.rest = null;
      c.globalAlpha = f.a; c.drawImage(this.bare, 0, 0);
      c.imageSmoothingQuality = 'medium';
      f.vs.forEach((v, i) => {
        c.globalCompositeOperation = 'multiply'; c.drawImage(v, 0, 0, CITY.w, CITY.h, ...at);
        c.globalCompositeOperation = CITY.motion.films[i].add; c.drawImage(v, 0, CITY.h + CITY.motion.gap, CITY.w, CITY.h, ...at);
      });
      c.globalCompositeOperation = 'source-over';
      c.imageSmoothingQuality = 'high';
    }
    if (this.lights) {
      c.globalCompositeOperation = 'screen';
      CITY.units.forEach((u, i) => {
        for (const [cut, a] of [[u.cold, this.cold[i]], [u.warm, this.warm[i]]]) {
          if (a < .004) continue;
          const [sx, sy, sw, sh, dx, dy] = cut;
          c.globalAlpha = a;
          c.drawImage(this.lights, sx, sy, sw, sh, at[0] + dx * s, at[1] + dy * s, sw * s, sh * s);
        }
      });
    }
    c.restore();
    this.dirty = false;
  }

  /** The bracket on its window, the fine line down to the name under the tower, and the real button and its ring over them. */
  place(t) {
    const S = this.h / 1080 || 1;
    const h = clamp((t - this.hopT) / HOP), e = 1 - (1 - h) ** 3;
    if (h > .5 && this.next) this.write();
    const A = this.at(this.from), B = this.at(this.unit), Q = A.map((p, j) => [p[0] + (B[j][0] - p[0]) * e, p[1] + (B[j][1] - p[1]) * e]);
    /* the bracket: the window's own four corners (the wall leans in the picture), a little outside it, each a small angle of light */
    const unit = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], n = Math.hypot(x, y) || 1; return [x / n, y / n]; };
    const ux = unit(Q[0], Q[1]), uy = unit(Q[0], Q[3]), g = 7 * S, arm = Math.max(6, 8 * S);
    const P = Q.map((p, j) => [p[0] + g * (SIGNS[j][0] * ux[0] + SIGNS[j][1] * uy[0]), p[1] + g * (SIGNS[j][0] * ux[1] + SIGNS[j][1] * uy[1])]);
    const d = P.map((p, j) => {
      const [sx, sy] = SIGNS[j], a = [p[0] - sx * ux[0] * arm, p[1] - sx * ux[1] * arm], b = [p[0] - sy * uy[0] * arm, p[1] - sy * uy[1] * arm];
      return `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${p[0].toFixed(1)} ${p[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
    }).join('');
    if (d !== this.lastBr) { this.lastBr = d; this.brPath.setAttribute('d', d); }
    /* `wake` (ui/desktop.js): the bracket and the name are only up after the mouse moved or a key was pressed; the lamps stay lit */
    const a = (this.blank ? 0 : this.k) * this.wake, ta = a * Math.abs(2 * h - 1);
    this.br.style.opacity = a.toFixed(3);
    /* the name: under its line at the tower's foot, centred where the fine line from the bracket comes down */
    const [fx, fy] = this.foot();
    this.tag.style.transform = `translate(${fx.toFixed(1)}px,${fy.toFixed(1)}px) translate(-50%,0)`;
    this.tag.style.opacity = ta.toFixed(3);
    const lx = P[3][0], ly = P[3][1], len = Math.hypot(lx - fx, ly - fy), ang = Math.atan2(ly - fy, lx - fx);
    this.lead.style.cssText = `width:${len.toFixed(1)}px;transform:translate(${fx.toFixed(1)}px,${fy.toFixed(1)}px) rotate(${ang.toFixed(4)}rad);opacity:${(a * .8).toFixed(3)}`;
    if (this.act !== this.wasAct) { this.wasAct = this.act; this.marks.classList.toggle('on', !!this.act); }
    /* the button: the name, the bracket and the fine line between them */
    const p = 8 * S, x0 = this.x0, xs = P.map(q => q[0]), ys = P.map(q => q[1]);
    this.brBox = [Math.min(...xs) + x0, Math.min(...ys), Math.max(...xs) + x0, Math.max(...ys)].map(Math.round);
    this.tagBox = [fx - this.tagW / 2 + x0, fy, fx + this.tagW / 2 + x0, fy + this.tagH].map(Math.round);
    /* the button's shape: the bracket, a narrowing strip down the fine line, and the name (never the empty corners beside the strip) */
    const [tl, tt, tr, tb] = this.tagBox, [bl, bt, br, bb] = this.brBox, f = fx + x0;
    const pts = [[bl - p, bt - p], [br + p, bt - p], [br + p, bb + p], [f + 2 * p, tt - p], [tr + p, tt - p], [tr + p, tb + p], [tl - p, tb + p], [tl - p, tt - p], [f - 2 * p, tt - p], [bl - p, bb + p]].map(q => q.map(Math.round));
    this.box = [Math.min(tl, bl) - p, bt - p, Math.max(tr, br) + p, tb + p].map(Math.round);
    const key = pts.join(';');
    if (key === this.last) return;
    this.last = key;
    const [l, tp, r, b] = this.box;
    if (this.sign) Object.assign(this.sign.style, { left: `${l}px`, top: `${tp}px`, width: `${r - l}px`, height: `${b - tp}px`,
      clipPath: `polygon(${pts.map(([x, y]) => `${x - l}px ${y - tp}px`).join(', ')})` });
    if (this.ring) this.ring.querySelector('polygon').setAttribute('points', pts.map(q => q.join(',')).join(' '));
  }

  report() {
    return {
      scene: this.scene, layers: this.pic ? 1 : 0, motion: this.motion, frames: this.frames, missing: this.missing.slice(),
      lit: +this.k.toFixed(3), blank: this.blank, led: null, unit: this.unit, here: this.here, done: this.done.slice(),
      face: this.pic ? this.face() : null, br: this.brBox.slice(), tag: this.tagBox.slice(), wake: this.wake, x0: this.x0, t: null,
      lamps: { cold: Array.from(this.cold, v => +v.toFixed(2)), warm: Array.from(this.warm, v => +v.toFixed(2)) },
      drawn: [this.canvas.width, this.canvas.height],
      film: this.film ? { up: +this.film.a.toFixed(2), at: this.film.vs.map(v => +v.currentTime.toFixed(2)), on: this.film.vs.every(v => !v.paused) } : null,
    };
  }
}
