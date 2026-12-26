// ROUGH 2: the parts the stylesheet cannot make. Everything is built from what the page already shows (no invented facts); all of it is decoration, hidden from screen readers.
(() => { const $ = (s, r = document) => r.querySelector(s), doc = $('#study .doc'), qh = $('#study .quest-head'), sc = $('#st-scroll');
  const G = { 0: '01110100011001110101110011000101110', 1: '00100011000010000100001000010001110', 2: '01110100010000100010001000100011111', 3: '11110000010000101110000010000111110', 4: '00010001100101010010111110001000010',
    5: '11111100001111000001000011000101110', 6: '00110010001000011110100011000101110', 7: '11111000010001000100010000100001000', 8: '01110100011000101110100011000101110', 9: '01110100011000101111000010001001100' };
  const num = $('#study .rd-n').textContent.trim(), cols = [];                          // the number as a grid of cells, 7 high
  for (const ch of num) { if (ch === '.') cols.push('0000001'); else for (let x = 0; x < 5; x++) cols.push([...Array(7)].map((_, y) => G[ch][y * 5 + x]).join('')); cols.push('0000000'); }
  let art = ''; for (let y = 0; y < 8; y++) { for (let x = 0; x < cols.length + 1; x++) art += cols[x]?.[y] === '1' ? '██' : cols[x - 1]?.[y - 1] === '1' ? '░░' : '  '; art += '\n'; }
  const pre = Object.assign(document.createElement('pre'), { className: 'r2-num', textContent: art }); pre.setAttribute('aria-hidden', 'true'); qh.insertBefore(pre, $('h1', qh));
  const path = $('.kicker .cmd', qh).textContent, unit = (path.match(/unit-(\d+)-([a-z-]+)\//) || []).slice(1), file = path.split('/').pop().trim(), sum = $('#study .ro-sum').textContent.match(/\d+/g) || [], mins = ($('.qh-meta', qh).textContent.match(/about [^·]+/) || [''])[0].trim();
  const rows = [['unit', unit.length ? `${unit[0]} ${unit[1].replace(/-/g, ' ')}` : ''], ['file', file], ['steps', sum[0]], ['checkpoints', `${sum[2]} of ${sum[1]} reached`], ['time', mins], ['next', $('#study .ro-next').textContent.replace(/[^\d.]/g, '')]];
  const info = document.createElement('div'); info.className = 'r2-info'; info.setAttribute('aria-hidden', 'true');
  info.innerHTML = `<div class="u">${'-'.repeat($('h1', qh).textContent.length)}</div><dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl><div class="r2-sw">${['#1a2624', '#5f746b', '#9fbcab', '#8fa8b8', '#8ec3c4', '#d7e0da', '#f1f5f1', '#ff3f8f'].map(c => `<i style="background:${c}"></i>`).join('')}</div>`;
  qh.appendChild(info);
  doc.querySelectorAll('section.step:not(.step-intro)').forEach((s, i) => { const r = document.createElement('div'); r.className = 'r2-rule'; r.setAttribute('aria-hidden', 'true');
    r.innerHTML = `<span>|=</span><span class="f">${'-'.repeat(240)}</span><span>=[ <b>${String(i + 1).padStart(2, '0')}</b> ]=</span><span class="f2">${'-'.repeat(20)}</span><span>=|</span>`; s.insertBefore(r, s.firstChild); });
  const mw = document.createElement('div'); mw.className = 'r2-mapw'; mw.setAttribute('aria-hidden', 'true'); mw.innerHTML = '<pre class="r2-map"></pre><i class="r2-vp"></i>'; $('.r2-map', mw).textContent = doc.innerText; $('#study .rd-body').appendChild(mw);
  const vp = $('.r2-vp', mw), place = () => { const h = Math.min($('.r2-map', mw).getBoundingClientRect().height, mw.clientHeight); vp.style.top = sc.scrollTop / sc.scrollHeight * h + 'px'; vp.style.height = Math.max(8, sc.clientHeight / sc.scrollHeight * h) + 'px'; };
  sc.addEventListener('scroll', place); place();
  const bn = $('#rd-bench'), st = Object.assign(document.createElement('div'), { className: 'r2-strip', textContent: 'scripts' }); st.setAttribute('aria-hidden', 'true'); bn.insertBefore(st, bn.firstChild); })();
