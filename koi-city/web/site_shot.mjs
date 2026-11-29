// usage: node site_shot.mjs "<path?query#hash>" out.png [w h] [base=http://localhost:8926] [--css=a.css,b.css] [--js=x.js] [--full]   one picture of the real site, booted without the start-up flash; --css/--js are put into the page first (roughs of a new look, no site file touched)
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
const flags = process.argv.slice(2).filter(a => a.startsWith('--')), css = flags.filter(a => a.startsWith('--css=')).flatMap(a => a.slice(6).split(',')), js = flags.filter(a => a.startsWith('--js=')).map(a => a.slice(5)), full = flags.includes('--full');
const [url, out, w = 1440, h = 900, base = 'http://localhost:8926'] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=default'] });
const p = await (await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 })).newPage();
const errs = []; p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); }); p.on('pageerror', e => errs.push('PAGEERR ' + String(e).slice(0, 300)));
await p.goto(base + url);
try { await p.waitForFunction(() => window.ossuary && !document.body.classList.contains('booting'), null, { timeout: 30000 }); } catch (e) { errs.push('boot timeout'); }
for (const f of css) await p.addStyleTag({ content: readFileSync(f, 'utf8') }); for (const f of js) await p.evaluate(readFileSync(f, 'utf8'));
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(2500); await p.screenshot({ path: out, fullPage: full });
console.log(JSON.stringify({ ws: await p.evaluate(() => document.body.dataset.ws), title: await p.title(), errs: errs.filter(e => !/favicon|404/.test(e)).slice(0, 4) })); await b.close();
