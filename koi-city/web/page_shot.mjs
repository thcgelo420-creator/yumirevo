// usage: node page_shot.mjs <url> out.png [w h]   a picture of any page (not the site: use site_shot.mjs for that); prints what the page logs
import { chromium } from 'playwright-core';
const [url, out, w = 1440, h = 900] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome', headless: true });
const p = await (await b.newContext({ viewport: { width: +w, height: +h } })).newPage();
p.on('console', m => console.log(m.text())); p.on('pageerror', e => console.log('ERR ' + e.message));
await p.goto(url); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800); await p.screenshot({ path: out }); await b.close();
