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
const t0 = Date.now();
try { await p.waitForFunction(() => { const d = window.ossuary && window.ossuary.desk(); return d && d.world && d.world.lit >= 1 && d.fade === 0; }, null, { timeout: 40000 }); } catch (e) { errs.push('the desk did not come up in 40 s'); }
const up = Date.now() - t0;
for (const k of keys.split(',').filter(Boolean)) { await p.keyboard.press(k); await p.waitForTimeout(900); }
await p.waitForTimeout(600); await p.screenshot({ path: out });
const d = await p.evaluate(() => window.ossuary.desk());
console.log(JSON.stringify({ upMs: up, page: d.page && d.page.say, world: d.world, errs: errs.filter(e => !/favicon|404/.test(e)).slice(0, 4) })); await b.close();
