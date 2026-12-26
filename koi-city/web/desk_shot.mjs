// usage: node desk_shot.mjs "<query>" out.png [w h]                 one picture of desk_rough.html
//        node desk_shot.mjs "<query>" outdir w h seconds [fps=30]   a film's frames (f00000.jpg ...), stepped by hand so it is frame-exact
// Needs a server on the site's folder: python3 -m http.server 8926 --bind 127.0.0.1 --directory <yumirevo>
import { chromium } from 'playwright-core'; import fs from 'fs';
const [q, out, w = 1920, h = 1080, secs = 0, fps = 30] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=default'] });
const p = await (await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 })).newPage();
const errs = []; p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); }); p.on('pageerror', e => errs.push('PAGEERR ' + String(e).slice(0, 400)));
await p.goto(`http://localhost:8926/koi-city/web/desk_rough.html?manual&${q}`);
try { await p.waitForFunction('window.READY===true', null, { timeout: 120000 }); } catch (e) { errs.push('READY timeout'); }
const settle = () => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
if (+secs > 0) { fs.mkdirSync(out, { recursive: true }); for (let i = 0; i < Math.round(secs * fps); i++) { await p.evaluate(d => window.STEP(d), 1 / fps); await settle(); await p.screenshot({ path: `${out}/f${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 }); } }
else { await p.evaluate(() => document.fonts.ready); await settle(); await p.screenshot({ path: out }); }
console.log(errs.slice(0, 6).join('\n') || 'ok'); await b.close();
