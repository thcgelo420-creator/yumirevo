// usage: node asproj.mjs projects.json <hash> <hash> ...   — reads each ArtStation project's details (title, artist, every picture, tags, software) through a visible Chrome window; the site refuses curl and headless browsers
import { chromium } from '../../web/node_modules/playwright-core/index.mjs';
import fs from 'fs';
const [out, ...hs] = process.argv.slice(2);
const res = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out)) : {};
const b = await chromium.launch({ channel: 'chrome', headless: false, args: ['--disable-blink-features=AutomationControlled', '--window-size=700,500', '--window-position=40,60'] });
const p = await (await b.newContext({ locale: 'en-US' })).newPage();
for (const h of hs) {
  if (res[h]) continue;
  try {
    await p.goto(`https://www.artstation.com/projects/${h}.json`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    let j = null;
    for (let i = 0; i < 10 && !j; i++) { await p.waitForTimeout(700); try { j = JSON.parse(await p.evaluate(() => document.body.innerText)); } catch (e) { } }
    if (j) res[h] = { title: j.title, artist: j.user?.full_name, url: j.permalink, tags: j.tags, soft: (j.software_items || []).map(s => s.name), mediums: (j.mediums || []).map(s => s.name),
      desc: (j.description || '').replace(/<[^>]+>/g, ' ').slice(0, 300), assets: j.assets.filter(a => a.has_image).map(a => ({ w: a.width, h: a.height, url: a.image_url })) };
    console.log(h, j ? res[h].assets.length : 'NOJSON');
  } catch (e) { console.log(h, 'ERR', String(e).slice(0, 150)); }
  fs.writeFileSync(out, JSON.stringify(res, null, 1));
}
await b.close();
