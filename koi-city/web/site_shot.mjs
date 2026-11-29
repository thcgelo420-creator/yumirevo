// usage: node site_shot.mjs "<path?query#hash>" out.png [w h] [base=http://localhost:8926]   one picture of the real site, booted without the start-up flash
import { chromium } from 'playwright-core';
const [url, out, w = 1440, h = 900, base = 'http://localhost:8926'] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=default'] });
const p = await (await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 })).newPage();
const errs = []; p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); }); p.on('pageerror', e => errs.push('PAGEERR ' + String(e).slice(0, 300)));
await p.goto(base + url);
try { await p.waitForFunction(() => window.ossuary && !document.body.classList.contains('booting'), null, { timeout: 30000 }); } catch (e) { errs.push('boot timeout'); }
await p.waitForTimeout(2500); await p.screenshot({ path: out });
console.log(JSON.stringify({ ws: await p.evaluate(() => document.body.dataset.ws), title: await p.title(), errs: errs.filter(e => !/favicon|404/.test(e)).slice(0, 4) })); await b.close();
