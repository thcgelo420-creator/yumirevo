// usage: node shot.mjs "<query>" out.png [w h]   — film-mode still via the machine's Chrome (CDP :29229)
import { chromium } from 'playwright-core';
const [q, out, w = 1920, h = 1080] = process.argv.slice(2);
let b, own = false; try { b = await chromium.connectOverCDP(process.env.KOI_CDP || 'http://localhost:29229'); } catch (e) { b = await chromium.launch({ channel: process.env.KOI_BROWSER || 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=default'] }); own = true; } const ctx = own ? await b.newContext() : b.contexts()[0]; const p = await ctx.newPage();
await p.setViewportSize({ width: +w, height: +h });
const errs = []; p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text().slice(0, 400)); }); p.on('pageerror', e => errs.push('PAGEERR ' + String(e).slice(0, 600)));
await p.goto(`http://localhost:8941/index.html?film&w=${w}&h=${h}&${q}`);
try { await p.waitForFunction('window.READY===true', null, { timeout: 120000 }); } catch (e) { errs.push('READY timeout'); }
const data = await p.evaluate(() => document.querySelector('canvas')?.toDataURL('image/png'));
if (data) (await import('fs')).writeFileSync(out, Buffer.from(data.split(',')[1], 'base64'));
console.log(errs.slice(0, 8).join('\n') || 'ok'); await p.close(); await b.close();
