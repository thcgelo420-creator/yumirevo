// ROUGH 2b: the window in focus, written into the bar from what the page shows. In the real build src/ui/bar.js paints it from the window manager.
(() => { const q = s => document.querySelector(s).textContent.trim(), w = document.createElement('div'), k = document.createElement('span'); w.className = 'r2-win'; w.setAttribute('aria-hidden', 'true');
  k.className = 'k'; k.textContent = 'lesson'; w.append(k, `${q('#study .rd-n')} ${q('#study .rd-t')}`); document.getElementById('bar').appendChild(w); })();
