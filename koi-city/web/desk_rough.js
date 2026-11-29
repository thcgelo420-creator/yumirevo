// Scratch page for the roughs of interview 10: the koi city hosted behind the site's own LED sign (src/desk/led.js), two places for the sign and two ways of opening a lesson.
import { Sign, LedRenderer, COLS, ROWS } from '/src/desk/led.js';
const Q = new URLSearchParams(location.search), MANUAL = Q.has('manual'), SIGN = Q.get('sign') || 'B', LEAP = Q.get('leap') || '';
const num = (k, d) => Q.has(k) ? +Q.get(k) : d, $ = id => document.getElementById(id);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const img = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
window.KOI_EMBED = { el: $('host'), query: `assets=assets_v10&deep=1&tone=3&v10=1&t=${num('t', 33)}` };
await import('./app.bundle.js');
const api = window.KOI_EMBED.api;
// a point of the 16:9 picture (fractions of its width and height) -> page px; the scene keeps its height and crops or grows sideways
const P = (fx, fy) => [innerWidth / 2 + (fx - .5) * 16 / 9 * innerHeight, fy * innerHeight], S = () => innerHeight / 1080;
// ---------------------------------------------------------------- the sign's words (the site's model: marquee, wear, transitions)
const sign = new Sign(3);
sign.show([{ text: 'DECISIONS · 3.1', lv: .46, row: 2 }, { text: 'Comparing values', lv: 1, row: 11 }, { text: 'CHECKPOINT 2/4', lv: .62, row: 20 }, { text: '▶ RESUME · 12 MIN', lv: .46, row: 29, act: true }], 'cut');
sign.update(0); sign.update(1);
let paintSign = () => {}, place = () => {};
if (SIGN === 'B') {
  // B: the site's hook, chains and sign, hung far left and low, beside the mist frame; the two cables carried on up to the top edge
  const rig = $('rig'), [hook, glass] = await Promise.all([img('/assets/crane/hook-night.webp'), img('/assets/crane/glass-night.webp')]);
  const led = document.createElement('canvas'), lr = new LedRenderer(led, { bloom: 1, drops: 1, glass });
  const c = Object.assign(document.createElement('canvas'), { width: 800, height: 4 }), x = c.getContext('2d'); x.drawImage(hook, 0, 0); const a = x.getImageData(0, 1, 800, 1).data;
  for (let i = 0, s = -1; i <= 800; i++) { const on = i < 800 && a[i * 4 + 3] > 90; if (on && s < 0) s = i; if (!on && s >= 0) { const e = document.createElement('i'); e.style.left = s + 'px'; e.style.width = (i - s) + 'px'; rig.append(e); s = -1; } }
  rig.append(hook, led);
  paintSign = () => lr.render(sign.grid);
  place = t => { const s = .5 * S() * num('bs', 1), [px, py] = P(num('bx', .03), num('by', .655)), th = MANUAL && !LEAP ? 0 : .004 * Math.sin(t * .65);   // (bx, by): the top left of the sign's canvas
    rig.style.transform = `translate(${Math.max(px, 30 * S()) - 151 * s}px,${py - 593 * s}px) scale(${s}) translate(404px,-2600px) rotate(${th}rad) translate(-404px,2600px)`; };
} else if (SIGN === 'A') {
  // A (a mock: the real one is built in Blender): an old LED board bolted flat on the near building, drawn here as a panel in the wall's perspective
  const BW = 1040, BH = 500, MG = 150, cv = Object.assign(document.createElement('canvas'), { width: BW + 2 * MG, height: BH + 2 * MG }), g = cv.getContext('2d'), dots = Object.assign(document.createElement('canvas'), { width: BW, height: BH }), d = dots.getContext('2d');
  cv.style.cssText = 'position:absolute;left:0;top:0;transform-origin:0 0'; $('board').append(cv);
  const X0 = 62, Y0 = 56, PX = (BW - 2 * X0) / (COLS - 1), PY = (BH - 2 * Y0) / (ROWS - 1);
  paintSign = () => {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, BW + 2 * MG, BH + 2 * MG); g.translate(MG, MG);
    let lit = 0; for (let n = 0; n < sign.grid.length; n += 5) lit += sign.grid[n]; lit = Math.min(1, lit / 200);
    g.save(); g.globalCompositeOperation = 'lighter'; g.filter = 'blur(55px)'; g.fillStyle = `rgba(150,215,235,${(.2 * lit).toFixed(3)})`; g.fillRect(-40, -30, BW + 80, BH + 110); g.restore();   // its light on the wall around it
    g.fillStyle = 'rgba(0,0,0,.55)'; g.filter = 'blur(16px)'; g.fillRect(14, 30, BW - 10, BH - 14); g.filter = 'none';                       // its shadow on the wall
    g.fillStyle = '#0d1318'; for (const ax of [BW * .16, BW * .84]) { g.fillRect(ax - 9, -64, 18, 70); g.fillRect(ax - 26, -72, 52, 12); }                    // two arms up to the wall
    g.strokeStyle = '#080c10'; g.lineWidth = 7; g.beginPath(); g.moveTo(BW - 6, 60); g.bezierCurveTo(BW + 70, 120, BW + 40, -60, BW + 120, -110); g.stroke();   // its cable
    const k = g.createLinearGradient(0, 0, 0, BH); k.addColorStop(0, '#1b232b'); k.addColorStop(.5, '#10161c'); k.addColorStop(1, '#0a0e13'); g.fillStyle = k; g.fillRect(0, 0, BW, BH - 18);   // the steel case
    g.fillStyle = '#04070a'; g.fillRect(30, 28, BW - 60, BH - 74);                                                                              // the face
    g.strokeStyle = 'rgba(150,175,190,.22)'; g.lineWidth = 2; g.strokeRect(1, 1, BW - 2, BH - 20); g.strokeStyle = 'rgba(0,0,0,.7)'; g.strokeRect(30, 28, BW - 60, BH - 74);
    g.fillStyle = 'rgba(160,185,200,.35)'; for (const [bx, by] of [[14, 14], [BW - 14, 14], [14, BH - 32], [BW - 14, BH - 32], [BW / 2, 14], [BW / 2, BH - 32]]) { g.beginPath(); g.arc(bx, by, 4.5, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(92,58,36,.3)'; for (const [rx, rw, rh] of [[120, 14, 70], [470, 9, 110], [820, 18, 54], [960, 8, 90]]) g.fillRect(rx, BH - 46 - rh * .2, rw, rh * .2 + 24);   // rust below the face
    d.clearRect(0, 0, BW, BH);
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) { const lv = sign.grid[j * COLS + i], cx = X0 + i * PX, cy = Y0 + j * PY;
      g.fillStyle = 'rgba(70,96,110,.34)'; g.beginPath(); g.arc(cx, cy, 2.3, 0, 7); g.fill();                                                  // every diode, unlit
      if (lv > 0) { d.fillStyle = `rgba(226,244,255,${Math.min(1, lv * 1.15)})`; d.beginPath(); d.arc(cx, cy, 3.3, 0, 7); d.fill(); } }
    g.save(); g.globalCompositeOperation = 'lighter'; g.filter = 'blur(22px)'; g.globalAlpha = .5; g.drawImage(dots, 0, 0); g.filter = 'blur(7px)'; g.globalAlpha = .6; g.drawImage(dots, 0, 0); g.filter = 'none'; g.globalAlpha = 1; g.drawImage(dots, 0, 0); g.restore();
    g.fillStyle = 'rgba(96,140,150,.13)'; g.fillRect(0, 0, BW, BH - 18);                                                                         // the air between: blacks as lifted as the scene's
  };
  // the board's four corners in the picture (top left, top right, bottom right, bottom left), then the matrix that carries the canvas onto them
  const QD = (Q.get('a') || '.773,.615,.933,.652,.933,.842,.773,.79').split(',').map(Number);
  place = () => { const p = [0, 1, 2, 3].map(i => P(QD[i * 2], QD[i * 2 + 1])), s = [[MG, MG], [MG + BW, MG], [MG + BW, MG + BH], [MG, MG + BH]], M = [], b = [];
    for (let i = 0; i < 4; i++) { const [x, y] = s[i], [u, v] = p[i]; M.push([x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(u, v); }
    for (let c = 0; c < 8; c++) { let r = c; for (let i = c + 1; i < 8; i++) if (Math.abs(M[i][c]) > Math.abs(M[r][c])) r = i; [M[c], M[r]] = [M[r], M[c]]; [b[c], b[r]] = [b[r], b[c]];
      for (let i = 0; i < 8; i++) if (i !== c) { const f = M[i][c] / M[c][c]; for (let j = c; j < 8; j++) M[i][j] -= f * M[c][j]; b[i] -= f * b[c]; } }
    const h = b.map((v, i) => v / M[i][i]); cv.style.transform = `matrix3d(${h[0]},${h[3]},0,${h[6]},${h[1]},${h[4]},0,${h[7]},0,0,1,0,${h[2]},${h[5]},0,1)`; };
}
// ---------------------------------------------------------------- opening a lesson: a = forward into the fog, b = the koi passes (see STATE.md)
const stage = $('stage'), show = (id, a) => { $(id).style.opacity = clamp(a).toFixed(3); };
function leapA(u) {                      // u: seconds since the click
  const k = clamp((u - .25) / 1.05), e = k * k * k;
  stage.style.transformOrigin = '50% 60%'; stage.style.transform = `scale(${(1 + 2.6 * e).toFixed(4)})`;
  $('board').style.opacity = $('rig').style.opacity = $('hud').style.opacity = (1 - ss(0, .3, u)).toFixed(3);
  show('fogc', ss(.3, .86, k) * .96); show('curtain', ss(.8, 1, k) * (1 - ss(1.42, 1.8, u))); show('lesson', u > 1.3 ? 1 : 0);
  if (u > 1.3) show('fogc', 0);
}
function leapB(u) {                      // the view rushes up to the koi as it crosses, its red and white fill the screen, and the lesson comes out of it (a mock: the real one swims a koi close past the camera)
  const k = clamp((u - .25) / .95), e = k * k * k, [ox, oy] = P(num('kx', .6), num('ky', .165));
  stage.style.transformOrigin = `${ox}px ${oy}px`; stage.style.transform = `translate(${((.5 * innerWidth - ox) * e + (.5 - k) * .5 * innerWidth * e).toFixed(1)}px,${((.5 * innerHeight - oy) * e).toFixed(1)}px) scale(${(1 + 10 * e).toFixed(4)})`;
  $('board').style.opacity = $('rig').style.opacity = $('hud').style.opacity = (1 - ss(0, .3, u)).toFixed(3);
  show('lesson', ss(.84, 1, k));
}
let T = 0, L0 = num('at', .5);
function tick(dt, raw) {
  T += dt; api.step(dt, raw); sign.update(1 + T); paintSign(); place(T);
  if (LEAP === 'a') leapA(T - L0); if (LEAP === 'b') leapB(T - L0);
}
addEventListener('resize', () => { api.resize(); place(T); });
if (MANUAL) { window.STEP = d => tick(d, d); window.STEP(0); window.READY = true; }
else { addEventListener('pointermove', e => { api.ptr.x = e.clientX / innerWidth * 2 - 1; api.ptr.y = e.clientY / innerHeight * 2 - 1; });
  let last = performance.now(); const loop = now => { const raw = (now - last) / 1e3; last = now; tick(Math.min(.25, raw), raw); requestAnimationFrame(loop); }; requestAnimationFrame(loop); window.READY = true; }
