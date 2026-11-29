// ROUGH 3: the parts the stylesheet cannot make, on workspaces 2, 3 and 4. Everything is built from what the page already shows (no invented facts); all of it is decoration, hidden from screen readers.
(() => { const $ = (s, r = document) => r.querySelector(s), el = (t, c, x) => { const e = document.createElement(t); e.className = c; e.setAttribute('aria-hidden', 'true'); if (x != null) e.textContent = x; return e; };
  const doc = $('#study .doc'), qh = $('#study .quest-head'), sc = $('#st-scroll'), text = doc.innerText;
  // the lesson's number as cells, 7 high: solid ones, and a dithered shadow down-right of each
  const G = { 0: '01110100011001110101110011000101110', 1: '00100011000010000100001000010001110', 2: '01110100010000100010001000100011111', 3: '11110000010000101110000010000111110', 4: '00010001100101010010111110001000010',
    5: '11111100001111000001000011000101110', 6: '00110010001000011110100011000101110', 7: '11111000010001000100010000100001000', 8: '01110100011000101110100011000101110', 9: '01110100011000101111000010001001100' };
  const cols = []; for (const ch of $('#study .rd-n').textContent.trim()) { if (ch === '.') cols.push('0000001'); else for (let x = 0; x < 5; x++) cols.push([...Array(7)].map((_, y) => G[ch][y * 5 + x]).join('')); cols.push('0000000'); }
  const num = el('div', 'r3-num'); num.style.gridTemplateColumns = `repeat(${cols.length + 1}, 15px)`;
  for (let y = 0; y < 8; y++) for (let x = 0; x < cols.length + 1; x++) num.appendChild(el('i', cols[x]?.[y] === '1' ? 'on' : cols[x - 1]?.[y - 1] === '1' ? 'sh' : ''));
  qh.insertBefore(num, $('h1', qh));
  // the facts beside it
  const path = $('.kicker .cmd', qh).textContent, unit = (path.match(/unit-(\d+)-([a-z-]+)\//) || []).slice(1), file = path.split('/').pop().trim(), sum = $('#study .ro-sum').textContent.match(/\d+/g) || [], mins = ($('.qh-meta', qh).textContent.match(/about [^·]+/) || [''])[0].trim();
  const rows = [['unit', unit.length ? `${unit[0]} ${unit[1].replace(/-/g, ' ')}` : ''], ['file', file], ['steps', sum[0]], ['checkpoints', `${sum[2]} of ${sum[1]} reached`], ['time', mins], ['next', $('#study .ro-next').textContent.replace(/[^\d.]/g, '')]];
  const info = el('div', 'r2-info'); info.innerHTML = `<div class="u">${'-'.repeat($('h1', qh).textContent.length)}</div><dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl><div class="r2-sw">${['--lab', '--dim', '--sage-f', '--steel', '--cyan', '--fg-2', '--fg', '--hot'].map(c => `<i style="background:var(${c})"></i>`).join('')}</div>`;
  qh.appendChild(info);
  // a rule of characters before each step
  doc.querySelectorAll('section.step:not(.step-intro)').forEach((s, i) => { const r = el('div', 'r2-rule'); r.innerHTML = `<span>|=</span><span class="f">${'-'.repeat(240)}</span><span>=[ <b>${String(i + 1).padStart(2, '0')}</b> ]=</span><span class="f2">${'-'.repeat(20)}</span><span>=|</span>`; s.insertBefore(r, s.firstChild); });
  // the map: a tile of its own, the whole lesson in it
  const map = el('div', 'r3-map'); map.style.cssText = 'grid-column:3;grid-row:1'; map.innerHTML = '<div class="s">map</div><div class="b"><pre></pre><i></i></div>'; $('#study .rd-body').appendChild(map);
  const pre = $('pre', map), vp = $('.b i', map), box = $('.b', map); pre.textContent = text; pre.style.width = '640px';
  const place = () => { const k = Math.min((box.clientWidth - 20) / 640, (box.clientHeight - 20) / pre.offsetHeight); pre.style.transform = `scale(${k})`; const h = pre.offsetHeight * k; vp.style.top = 10 + sc.scrollTop / sc.scrollHeight * h + 'px'; vp.style.height = Math.max(6, sc.clientHeight / sc.scrollHeight * h) + 'px'; };
  sc.addEventListener('scroll', place); addEventListener('resize', place); place(); setTimeout(place, 600);
  // the drawer's title strip
  const bn = $('#rd-bench'); bn.insertBefore(el('div', 'r2-strip', 'scripts'), bn.firstChild);
  // the bar: the window in focus; workspace 4: a meter of cells beside each count
  const w = el('div', 'r2-win'), k = el('span', 'k'), t = el('span', ''); w.append(k, t); document.getElementById('bar').appendChild(w);
  const q = s => ($(s)?.textContent || '').trim();
  const paint = () => { if (document.body.dataset.ws === '2') { k.textContent = 'lesson'; t.textContent = `${q('#study .rd-n')} ${q('#study .rd-t')}`; }
    else { const f = $('.win.focus'), ti = (document.getElementById(f?.getAttribute('aria-labelledby') || '')?.textContent || '').trim(); k.textContent = q('.bw.focus .bt-name') || q('#workspaces .ws[aria-current] .ws-name'); t.textContent = ti.toLowerCase() === k.textContent.toLowerCase() ? '' : ti; }
    t.hidden = !t.textContent;
    document.querySelectorAll('#settings-body .srow > b').forEach(b => { const m = b.textContent.match(/^(\d+)\s*\/\s*(\d+)$/); if (!m || b.previousElementSibling?.classList.contains('r3-meter')) return; const me = el('span', 'r3-meter'), n = Math.round(m[1] / m[2] * 24); for (let i = 0; i < 24; i++) me.appendChild(el('i', i < n ? 'on' : '')); b.parentNode.insertBefore(me, b); }); };
  paint(); setInterval(paint, 250); })();
