// usage: node desk_meet.mjs [sizes=1280x800,1366x768,...]   the REAL desk with the menu pinned: does the bracket or the name of the unit's window meet a menu block or leave the screen?
// For each size: the first lesson (lowest window), the lesson with the longest title, and the last lesson (top floor), each with the view leaning to the four corners. Prints one line per size and the worst case.
import { chromium } from 'playwright-core';
const sizes = (process.argv[2] || '1280x800,1366x768,1440x900,1600x1000,1920x1080,900x700').split(',').map(s => s.split('x').map(Number));
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=default'] });
let bad = 0;
for (const [w, h] of sizes) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.goto('http://localhost:8926/index.html?noboot');
  await p.waitForFunction(() => { const d = window.ossuary && window.ossuary.desk(); return d && d.world && d.world.lit >= 1 && d.fade === 0; }, null, { timeout: 40000 });
  await p.evaluate(() => document.fonts.ready);
  await p.keyboard.press('Escape'); await p.waitForTimeout(900);
  const all = await p.evaluate(async () => (await import('/src/data/course.js')).writtenLessons().map(l => l.title));
  const longest = all.reduce((a, t, i) => t.length > all[a].length ? i : a, 0);
  const look = async () => p.evaluate(() => { const r = s => { const q = document.querySelector(s).getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom].map(Math.round); };
    const d = window.ossuary.desk().world; return { br: d.br, tag: d.tag, face: [d.face[0][0], d.face[0][1], d.face[2][0], d.face[2][1]], blocks: { tl: r('#desk .m.tl'), bl: r('#desk .m.bl'), br: r('#desk .m.br'), hud: r('#desk .cr-hud') }, title: document.querySelector('#desk .koi-tag .t').textContent }; });
  const meet = (a, c) => a[0] < c[2] && c[0] < a[2] && a[1] < c[3] && c[1] < a[3];
  const notes = []; let gap = 1e9;
  const visit = async name => { for (const [fx, fy] of [[.5, .5], [.02, .02], [.98, .02], [.02, .98], [.98, .98]]) { await p.mouse.move(fx * w, fy * h); await p.waitForTimeout(fx === .5 ? 700 : 2600); const g = await look();
      for (const [k, box] of [['bracket', g.br], ['name', g.tag]]) { for (const [bn, bb] of Object.entries(g.blocks)) if (meet(box, bb)) notes.push(`${name}: the ${k} meets ${bn} (lean ${fx},${fy})`);
        if (box[0] < 0 || box[1] < 0 || box[2] > w || box[3] > h) notes.push(`${name}: the ${k} leaves the screen (lean ${fx},${fy}) ${box}`);
        gap = Math.min(gap, w - box[2], box[0], g.blocks.br[1] - box[3] > 0 || box[2] < g.blocks.br[0] ? Math.max(g.blocks.br[1] - box[3], g.blocks.br[0] - box[2]) : -1); } } return look(); };
  const first = await visit('first lesson');
  for (let i = 0; i < longest; i++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(900);
  const long = await visit('longest title');
  for (let i = longest; i < all.length - 1; i++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(900);
  const last = await visit('last lesson');
  const uniq = [...new Set(notes)]; bad += uniq.length;
  console.log(`${w}x${h}: ${uniq.length ? 'MEETS ' + uniq.length : 'clear'} · nearest gap ${gap} px · first: bracket ${first.br} name ${first.tag} · longest "${long.title}" name ${long.tag} · last: bracket ${last.br} name ${last.tag} · br block ${first.blocks.br} bl block ${first.blocks.bl}${errs.length ? ' · PAGE ERRORS ' + errs[0] : ''}`);
  for (const n of uniq.slice(0, 6)) console.log('   ' + n);
  await p.context().close();
}
console.log(bad ? `FAIL: ${bad} meeting(s)` : 'PASS: nothing meets or leaves the screen');
await b.close();
