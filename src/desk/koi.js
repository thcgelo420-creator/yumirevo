/* ════════════════════════════════════════════════════════════════════════════
   MIMEI · DESK/KOI
   The koi city, live, as the desk: the scene made in koi-city/ (copied to
   assets/koi/scene by tools/koidesk.py) drawn into the desk and stepped on
   the desk clock. The city is the course: one window per unit on the near
   building at the right, climbing from the street.

     · a finished unit's window burns cold, the unit you are in is the one
       warm lamp, the rest stay dark; the scene lights them itself, so the
       light stays on the wall when the view leans
     · a fine bracket of light sits on the unit of the lesson the desk is
       showing, with the lesson's name and facts on a line beside it; the
       real button (#cr-sign) and its focus ring lie over both
     · motion: 'full', 'calm' (half the speed and half the lean) or 'still'
       (one frame, drawn again only when a lamp changes)
     · Night and Late show this one city

   It keeps the interface ui/desktop.js used of the crane view (desk/world.js, removed 30 Nov).
   ════════════════════════════════════════════════════════════════════════════ */

import { clamp, clock, onFrame } from './clock.js';

/* the twelve windows: centre x, y, width, height in the near plate's pixels (near.webp), unit I lowest, climbing floor by floor
   (2, 2, 2, 3, 3). They stay above the menu's bottom-right block and left of plate x 1950, which a 16:10 screen still shows. */
const WINP = [[1873, 996, 50, 26], [1931, 996, 31, 26], [1849, 935, 50, 25], [1900, 935, 36, 25], [1829, 881, 52, 23], [1906, 881, 31, 22],
  [1806, 828, 50, 22], [1869, 829, 47, 22], [1933, 833, 13, 27], [1788, 778, 47, 19], [1847, 778, 22, 15], [1909, 784, 12, 25]];
const MIN_ASPECT = 1.6, LEAN = 70;      // the scene is never narrower than 16:10; LEAN: how far (px at 1080 high) the view's lean can carry a window sideways
const COLD = [.62, .86, 1, .8], WARM = [1, .706, .42, 1];
const SCENE = 'assets/koi/scene', STILL_T = 33, HOP = .38;
const QUERY = `assets=${SCENE}&deep=1&tone=3&v10=1&t=${STILL_T}`;

const make = (cls, html = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; return e; };
const canDraw = () => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (_) { return false; } };

export class World {
  /**
   * root: the element holding .cr-backs and .cr-fronts
   * sign, ring: the desk's real button and its focus ring, kept over the bracket and the name
   * onEvent({type, ...}): for the sound
   */
  constructor(root, { motion = 'full', onEvent = null, sign = null, ring = null } = {}) {
    this.host = make('koi-host');
    this.marks = make('koi-marks', '<div class="koi-br"><i></i><i></i><i></i><i></i></div><div class="koi-lead"></div><div class="koi-tag"><div class="koi-t"></div><div class="koi-f"></div></div>');
    this.root = root; this.x0 = 0; this.clear = 0; this.brBox = [0, 0, 0, 0]; this.tagBox = [0, 0, 0, 0];
    root.querySelector('.cr-backs').append(this.host);
    root.querySelector('.cr-fronts').append(this.marks);
    this.br = this.marks.querySelector('.koi-br'); this.lead = this.marks.querySelector('.koi-lead'); this.tag = this.marks.querySelector('.koi-tag');
    this.sign = sign; this.ring = ring; this.onEvent = onEvent;
    this.api = null; this.scene = null; this.missing = []; this.motion = motion;
    this.act = 0; this.wasAct = -1; this.wake = 1; this.wasWake = -1; this.frames = 0; this.acc = 0; this.dirty = true;
    this.page = null; this.next = null; this.unit = 0; this.from = 0; this.hopT = -9; this.k = 0; this.blank = true;
    this.done = []; this.here = -1; this.ptr = { x: 0, y: 0 }; this.box = [0, 0, 0, 0]; this.tagW = 0; this.tagH = 0; this.last = '';
    onFrame((t, dt) => this.frame(t, dt));
    addEventListener('pointermove', e => { this.ptr.x = e.clientX / innerWidth * 2 - 1; this.ptr.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
    addEventListener('resize', () => this.fit());
  }

  emit(e) { if (this.onEvent) { try { this.onEvent(e); } catch (_) { /* the picture never waits on the sound */ } } }

  /** The scene is never narrower than 16:10: on a narrower desk its left is cropped, so the windows keep their place from the right edge. */
  fit() {
    const W = this.root.clientWidth, H = this.root.clientHeight, w = Math.max(W, Math.round(H * MIN_ASPECT));
    this.x0 = W - w;
    this.host.style.width = this.marks.style.width = `${w}px`;
    if (this.api) { this.api.resize(); this.room(); }
    this.dirty = true; this.last = '';
  }

  /** Load the scene and draw its first frame. Throws when this machine cannot draw it (the desk then shows the still). */
  async start(k) {
    if (!canDraw()) throw new Error('no WebGL');
    this.fit();
    try {
      window.KOI_EMBED = { el: this.host, query: QUERY, full: true };      // full: never fewer than 1920 x 1080 drawn pixels
      await import(`../../${SCENE}/app.bundle.js`);
      this.api = window.KOI_EMBED.api;
    } catch (e) {
      this.host.replaceChildren();
      throw e;
    }
    this.api.canvas.classList.add('koi');
    this.api.win.shear(.2025, .03);
    WINP.forEach((w, i) => this.api.win.rect(i, ...w));
    this.scene = k;
    this.light();
    this.fit();
    this.api.seek(STILL_T);
    this.draw(clock.t, 0);
    return this;
  }

  /** Night and Late are one city: the scene is only remembered (the sound follows it). */
  setScene(k) {
    if (k !== this.scene) { this.scene = k; this.emit({ type: 'mode', to: k }); }
    return Promise.resolve();
  }

  setMotion(m) { this.motion = m; this.dirty = true; }

  /* ── the windows ────────────────────────────────────────────────────────── */
  /** `done`: the indexes of the finished units; `here`: the unit you are in (-1: none). */
  units(done, here) {
    this.done = done.slice(); this.here = here;
    this.light();
  }

  light() {
    if (!this.api) return;
    WINP.forEach((_, i) => {
      const c = i === this.here ? WARM : this.done.includes(i) ? COLD : null;
      this.api.win.light(i, ...(c || [0, 0, 0, 0]));
    });
    this.dirty = true;
  }

  /* ── the name ───────────────────────────────────────────────────────────── */
  /** Show a page (desk/pages.js): its `tag` says which unit's window, the title and the facts. `kind` 'none' swaps at once. */
  show(page, kind = 'auto') {
    if (!page || !page.tag) return;
    const first = this.blank, now = kind === 'none' || first || this.motion === 'still';
    this.blank = false;
    this.next = page;
    this.from = first ? clamp(page.tag.unit, 0, WINP.length - 1) : this.unit;
    this.unit = clamp(page.tag.unit, 0, WINP.length - 1);
    this.hopT = now ? -9 : clock.t;
    if (now) this.write();
    if (!first) this.emit({ type: 'sign', kind });
    this.dirty = true;
  }

  write() {
    if (!this.next) return;
    this.page = this.next; this.next = null;
    this.tag.querySelector('.koi-t').textContent = this.page.tag.t;
    this.tag.querySelector('.koi-f').textContent = this.page.tag.m;
    this.room();
  }

  /** How wide the name may be: from the menu's block at the left (keepClear) to its own place beside the window. A longer one wraps. */
  room() {
    if (!this.api) return;
    const S = this.host.clientHeight / 1080 || 1, w = this.api.win.at(this.unit);
    const tx = w[0] - (w[2] + 16 * S) / 2 - 150 * S, left = Math.max(this.clear, 16 * S) - this.x0 + LEAN * S;
    this.tag.style.maxWidth = `${Math.max(200, Math.round(tx - left))}px`;
    this.tagW = this.tag.offsetWidth; this.tagH = this.tag.offsetHeight;
    this.last = '';
  }

  blink() { this.emit({ type: 'blink' }); }
  attach() { /* the button and the ring are placed by place(), every frame */ }
  /** The name stays right of this x, in the desk's css px (nothing sets it now: the desk has no bottom-left block). */
  set keepClear(px) { if (px !== this.clear) { this.clear = px; this.room(); } }

  /** The name's box, four corners on screen, css px (the bracket's box is `brBox`; the button covers both and the wedge between). */
  face() { const [l, t, r, b] = this.tagBox; return [[l, t], [r, t], [r, b], [l, b]]; }

  /* ── the frame ──────────────────────────────────────────────────────────── */
  frame(t, dt) {
    if (!this.api) return;
    /* still: one frame; it is drawn again only when a lamp, the name or the size changed (looked at four times a second) */
    if (this.motion === 'still' && this.frames) {
      if (this.wake !== this.wasWake) this.place(t);          // the name comes and goes between the still frames
      this.acc += dt;
      if (this.acc < .25) return;
      dt = this.acc;
    }
    this.acc = 0;
    this.draw(t, dt);
  }

  draw(t, dt) {
    const api = this.api;
    if (!api) return;
    this.frames++;
    if (this.motion === 'still') {
      if (this.dirty) { api.ptr.x = 0; api.ptr.y = 0; api.seek(STILL_T); }
      this.k = 1;
    } else {
      const k = this.motion === 'calm' ? .5 : 1;
      api.ptr.x = this.ptr.x * k; api.ptr.y = this.ptr.y * k;
      api.step(Math.min(.25, dt) * k, dt);
      if (!this.blank) this.k = clamp(this.k + dt / .6);
    }
    this.dirty = false;
    this.place(t);
  }

  /** The bracket on its window, the name beside it on its line, and the real button and its ring over both. */
  place(t) {
    const api = this.api, S = this.host.clientHeight / 1080 || 1;
    const h = clamp((t - this.hopT) / HOP), e = 1 - (1 - h) ** 3;
    if (h > .5 && this.next) this.write();
    const A = api.win.at(this.from), B = api.win.at(this.unit), w = A.map((v, i) => v + (B[i] - v) * e);
    /* `wake` (ui/desktop.js): the bracket and the name are only up after the mouse moved or a key was pressed; the lamps stay lit */
    this.wasWake = this.wake;
    const bw = w[2] + 16 * S, bh = w[3] + 14 * S, a = (this.blank ? 0 : this.k) * this.wake, ta = a * Math.abs(2 * h - 1);
    this.br.style.cssText = `width:${bw.toFixed(1)}px;height:${bh.toFixed(1)}px;transform:translate(${w[0].toFixed(1)}px,${w[1].toFixed(1)}px) translate(-50%,-50%) skewX(20deg);opacity:${a.toFixed(3)}`;
    const tx = w[0] - bw / 2 - 150 * S, ty = w[1] + 62 * S;
    this.tag.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) translate(-100%,-100%)`;
    this.tag.style.opacity = ta.toFixed(3);
    const lx = w[0] - bw / 2 - 2 * S, ly = w[1] + bh / 2, len = Math.hypot(lx - tx, ly - ty), ang = Math.atan2(ly - ty, lx - tx);
    this.lead.style.cssText = `width:${len.toFixed(1)}px;transform:translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) rotate(${ang.toFixed(4)}rad);opacity:${(ta * .8).toFixed(3)}`;
    if (this.act !== this.wasAct) { this.wasAct = this.act; this.marks.classList.toggle('on', !!this.act); }
    /* the button: the name and the bracket in one box */
    const p = 8 * S, lean = bh * .19, x0 = this.x0;
    this.brBox = [w[0] - bw / 2 - lean + x0, w[1] - bh / 2, w[0] + bw / 2 + lean + x0, w[1] + bh / 2].map(Math.round);
    this.tagBox = [tx - this.tagW + x0, ty - this.tagH, tx + x0, ty].map(Math.round);
    /* the button's shape: the name, the bracket and the wedge between them along the fine line (never the empty corner under the bracket) */
    const [tl, tt, tr, tb] = this.tagBox, [bl, bt, br, bb] = this.brBox;
    const pts = [[tl - p, tt - p], [tr, tt - p], [bl - p, bt - p], [br + p, bt - p], [br + p, bb + p], [bl - p, bb + p], [tr + p, tb + p], [tl - p, tb + p]].map(q => q.map(Math.round));
    this.box = [tl - p, Math.min(tt, bt) - p, br + p, Math.max(tb, bb) + p].map(Math.round);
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
      scene: this.scene, layers: this.api ? 1 : 0, motion: this.motion, frames: this.frames, missing: this.missing.slice(),
      lit: +this.k.toFixed(3), blank: this.blank, led: null, unit: this.unit, here: this.here, done: this.done.slice(),
      face: this.api ? this.face() : null, br: this.brBox.slice(), tag: this.tagBox.slice(), wake: this.wake, x0: this.x0, t: this.api ? +this.api.t.toFixed(2) : null,
    };
  }
}
