// usage: node site_dom.mjs "<path?query#hash>" "<css selector>" [depth=6] [base]   the outline of a part of the real site: tag#id.classes, repeated siblings folded, a little of the text
import { chromium } from 'playwright-core';
const [url, sel, depth = 6, base = 'http://localhost:8926'] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome', headless: true });
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto(base + url); await p.waitForFunction(() => window.ossuary && !document.body.classList.contains('booting'), null, { timeout: 30000 }); await p.waitForTimeout(1500);
console.log(await p.evaluate(([sel, depth]) => { const out = [], sig = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + [...e.classList].slice(0, 4).map(c => '.' + c).join('');
  const walk = (e, d) => { const r = e.getBoundingClientRect(), own = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').slice(0, 34);
    out.push('  '.repeat(d) + sig(e) + ` [${Math.round(r.width)}x${Math.round(r.height)}]` + (own ? ` "${own}"` : '')); if (d >= depth) return;
    let last = '', n = 0; for (const c of e.children) { const s = sig(c); if (s === last) { n++; continue; } if (n) out.push('  '.repeat(d + 1) + `(+${n} more ${last})`); last = s; n = 0; walk(c, d + 1); } if (n) out.push('  '.repeat(d + 1) + `(+${n} more ${last})`); };
  document.querySelectorAll(sel).forEach(e => walk(e, 0)); return out.join('\n'); }, [sel, +depth])); await b.close();
