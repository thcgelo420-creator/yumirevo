// workspace 4 by keyboard, and the cut names at the foot of a lesson, on the real site
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'chrome', headless: true });
const boot = async (w, h, hash) => { const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await p.goto('http://localhost:8926/index.html?noboot' + hash); await p.waitForFunction(() => window.ossuary && !document.body.classList.contains('booting'), null, { timeout: 30000 }); await p.waitForTimeout(1000); return [p, errs]; };
for (const [w, h] of [[1920, 1080], [1280, 720]]) {
  const [p, errs] = await boot(w, h, '#3.1');
  await p.evaluate(() => document.querySelector('#workspaces .ws[data-ws="4"]').click()); await p.waitForTimeout(1200);
  const seen = [], hot = []; let bad = 0;
  await p.locator('#set-scene-night').focus();
  for (let i = 0; i < 60; i++) {
    const r = await p.evaluate(() => { const a = document.activeElement, sec = a && a.closest('#settings-body .pane > section'); if (!sec) return null;
      const name = sec.querySelector('h3') ? sec.querySelector('h3').textContent : 'about', pink = getComputedStyle(sec).borderTopColor, q = a.getBoundingClientRect(), s = sec.getBoundingClientRect();
      return { name, pink, inView: q.top >= -1 && q.bottom <= innerHeight + 1, inTile: q.top >= s.top - 1 && q.bottom <= s.bottom + 1 }; });
    if (!r) break;
    if (!seen.includes(r.name)) { seen.push(r.name); hot.push(r.pink); }
    if (!r.inView) bad++;
    await p.keyboard.press('Tab');
  }
  const lay = await p.evaluate(() => { const pane = document.querySelector('#settings-body .pane'), secs = [...pane.children].filter(e => e.tagName === 'SECTION');
    return { display: getComputedStyle(pane).display, cols: new Set(secs.map(s => Math.round(s.getBoundingClientRect().left))).size, scrolls: secs.map(s => { const sc = s.matches('.rowset') ? s : s; return s.scrollHeight > s.clientHeight + 1 ? 'scrolls' : 'fits'; }).join(','), bodyScroll: document.querySelector('#settings-body').scrollHeight > document.querySelector('#settings-body').clientHeight + 1 }; });
  console.log(`${w}x${h}: tiles reached by Tab: ${seen.join(' > ')} | border of the focused tile each time: ${[...new Set(hot)].join(' ; ')} | focused controls out of view: ${bad} | pane ${lay.display}, ${lay.cols} column(s), tiles ${lay.scrolls}, whole pane scrolls: ${lay.bodyScroll} | errors ${errs.length}`);
  await p.close();
}
const [p, errs] = await boot(1280, 800, '#/12.3');
await p.locator('#study .rd-sbtn').click(); await p.waitForTimeout(800);
console.log('1280x800, drawer out, names still cut in #study:', await p.evaluate(() => [...document.querySelectorAll('#study *')].filter(e => getComputedStyle(e).textOverflow === 'ellipsis' && e.getBoundingClientRect().width > 0 && e.scrollWidth > e.clientWidth + 1 && !(e.closest('[title]'))).map(e => e.className + ': ' + e.textContent.trim().slice(0, 24)).join(' | ') || 'none'), '| errors', errs.length);
await b.close();
