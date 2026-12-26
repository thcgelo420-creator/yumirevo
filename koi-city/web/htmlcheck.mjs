import { chromium } from 'playwright-core';
import fs from 'fs';
const [url, out] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=default'] });
const p = await (await b.newContext()).newPage(); await p.setViewportSize({ width: 960, height: 540 });
const errs = []; p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); }); p.on('pageerror', e => errs.push('PAGEERR ' + String(e).slice(0, 400)));
await p.goto(url); await p.waitForFunction('window.READY===true', null, { timeout: 120000 });
const d = await p.evaluate(() => document.querySelector('canvas').toDataURL('image/png')); fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64'));
console.log(errs.filter(e => !/favicon|404/.test(e)).slice(0, 5).join('\n') || 'ok'); await b.close();
