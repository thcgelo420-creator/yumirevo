// usage: node clip.mjs "<query>" outdir t0 seconds [fps=30] [w=1920 h=1080]  — film-mode frames via Chrome CDP, then ffmpeg them
import { chromium } from 'playwright-core'; import fs from 'fs';
const [q, dir, t0 = 0, secs = 10, fps = 30, w = 1920, h = 1080] = process.argv.slice(2);
fs.mkdirSync(dir, { recursive: true });
let b, own = false; try { b = await chromium.connectOverCDP(process.env.KOI_CDP || 'http://localhost:29229'); } catch (e) { b = await chromium.launch({ channel: process.env.KOI_BROWSER || 'chrome', headless: true, args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=default'] }); own = true; } const p = await (own ? await b.newContext() : b.contexts()[0]).newPage();
await p.setViewportSize({ width: +w, height: +h });
p.on('console', m => { if (m.type() === 'error' && /shader|WebGL/i.test(m.text())) console.log('PAGE ERROR', m.text().slice(0, 300)); });          // a shader that does not compile leaves its thing out of every frame without a word: say so
await p.goto(`http://localhost:8941/index.html?film&w=${w}&h=${h}&${q}&t=${t0}`);
await p.waitForFunction('window.READY===true', null, { timeout: 180000 });
const n = Math.round(secs * fps); const st = Date.now();
for (let i = 0; i < n; i++) {
  const f = `${dir}/f${String(i).padStart(5, '0')}.jpg`;
  if (!fs.existsSync(f)) { const d = await p.evaluate(([i, dt, t]) => { if (window.__i !== i - 1) window.SEEK(t); else window.STEP(dt); window.__i = i; return document.querySelector('canvas').toDataURL('image/jpeg', .97); }, [i, 1 / fps, +t0 + i / fps]); fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); }
  if (i % 30 === 0) console.log('frame', i, '/', n, Math.round((Date.now() - st) / 1000) + 's');
}
await p.close(); await b.close();
