// opens the self-contained HTML in live (non-film) mode, reports errors + frame rate, saves a screenshot
import { chromium } from 'playwright-core';
const [file, out] = process.argv.slice(2);
const b = await chromium.connectOverCDP('http://localhost:29229'); const p = await b.contexts()[0].newPage();
const errs = []; p.on('pageerror', e => errs.push('' + e)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 300)); });
await p.setViewportSize({ width: 1920, height: 1080 });
await p.goto('file://' + file); await p.waitForTimeout(6000);
const fps = await p.evaluate(() => new Promise(r => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 > 4000) r(n / 4); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
await p.mouse.move(1500, 300); await p.waitForTimeout(3000);
await p.screenshot({ path: out }); console.log('rAF fps', fps, 'errors', errs.length, errs.slice(0, 3)); await p.close(); await b.close();
