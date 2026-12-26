// usage: node desk_site_shot.mjs "<query#hash>" out.png [w h] [keys,comma,separated] [--save=<json for localStorage ossuary-1>]   one picture of the REAL desk (workspace 1) once the koi city is up and the name is fully shown
import { chromium } from 'playwright-core';
const flags = process.argv.slice(2).filter(a => a.startsWith('--')), save = (flags.find(a => a.startsWith('--save=')) || '').slice(7);
const [url = '', out, w = 1920, h = 1080, keys = ''] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=default'] });
const ctx = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
if (save) await ctx.addInitScript(s => { if (!localStorage.getItem('ossuary-1')) localStorage.setItem('ossuary-1', s); }, save);
const p = await ctx.newPage();
const errs = []; p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); }); p.on('pageerror', e => errs.push('PAGEERR ' + String(e).slice(0, 300)));
await p.goto('http://localhost:8926/index.html?noboot' + url);
// --units=N: a save with the first N units finished (and seen), written through the page's own course data, then loaded again
const units = +((flags.find(a => a.startsWith('--units=')) || '').slice(8) || 0);
if (units) {
  await p.waitForFunction(() => window.ossuary, null, { timeout: 30000 });
  await p.evaluate(async n => { const c = await import('/src/data/course.js'), gs = c.GROUPS.slice(0, n).map(g => g.id), raw = JSON.parse(localStorage.getItem('ossuary-1') || '{}');
    const ls = c.writtenLessons().filter(l => gs.includes(l.g)), goals = {}; ls.forEach(l => { goals[l.id] = (c.GOALS[l.id] || []).map((_, i) => i); });
    localStorage.setItem('ossuary-1', JSON.stringify(Object.assign(raw, { mimei: 1, done: ls.map(l => l.id), goals, unitsSeen: gs }))); }, units);
  await p.reload();
}
const t0 = Date.now();
try { await p.waitForFunction(() => { const d = window.ossuary && window.ossuary.desk(); return d && d.world && d.world.lit >= 1 && d.fade === 0; }, null, { timeout: 40000 }); } catch (e) { errs.push('the desk did not come up in 40 s'); }
const up = Date.now() - t0;
for (const k of keys.split(',').filter(Boolean)) { await p.keyboard.press(k); await p.waitForTimeout(900); }
// --mark: all twelve unit windows lit magenta, to check the rectangles; --ptr=x,y: the pointer at that fraction of the screen (the view leans), 3 s to settle
if (flags.includes('--mark')) await p.evaluate(() => { for (let i = 0; i < 12; i++) window.KOI_EMBED.api.win.light(i, 1, .2, .9, 1); });
const ptr = (flags.find(a => a.startsWith('--ptr=')) || '').slice(6);
if (ptr) { const [fx, fy] = ptr.split(',').map(Number); await p.mouse.move(fx * +w, fy * +h); await p.waitForTimeout(3000); }
// --rest=S: leave the desk alone for S seconds first (the switch and the lesson's name fade away); --nudge: then move the mouse a little and wait 0.8 s (they come up)
const rest = +((flags.find(a => a.startsWith('--rest=')) || '').slice(7) || 0);
if (rest) await p.waitForTimeout(rest * 1000);
if (flags.includes('--nudge')) { await p.mouse.move(+w * .42, +h * .4); await p.mouse.move(+w * .44, +h * .42, { steps: 4 }); await p.waitForTimeout(800); }
await p.waitForTimeout(600); await p.screenshot({ path: out });
const d = await p.evaluate(() => window.ossuary.desk());
console.log(JSON.stringify({ upMs: up, name: d.name, menu: d.menu.k, page: d.page && d.page.say, world: d.world, errs: errs.filter(e => !/favicon|404/.test(e)).slice(0, 4) })); await b.close();
