// Small looping animations for project thumbnails. No real photos are used.
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // find_pics: a phone that types a request, lights up matching tiles, and reports a recall bound
  const grid = document.getElementById('fp-grid');
  if (grid) {
    const qEl = document.getElementById('fp-q'), nEl = document.getElementById('fp-n'), rEl = document.getElementById('fp-r');
    const hues = [12, 28, 45, 160, 190, 210, 230, 260, 290, 330];
    const tiles = [];
    for (let i = 0; i < 24; i++) {
      const d = document.createElement('i');
      const h = hues[(i * 7) % hues.length];
      d.style.background = `linear-gradient(135deg,hsl(${h},55%,58%),hsl(${(h + 40) % 360},50%,38%))`;
      grid.appendChild(d); tiles.push(d);
    }
    const queries = [
      { q: 'my dog at the beach', hits: [1, 6, 9, 14, 20], r: 93 },
      { q: 'receipts from the Japan trip', hits: [3, 4, 11, 17], r: 91 },
      { q: 'me at graduation, with family', hits: [0, 7, 12, 15, 18, 22], r: 95 },
    ];
    let qi = 0;
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    async function run() {
      while (true) {
        const { q, hits, r } = queries[qi++ % queries.length];
        tiles.forEach(t => t.classList.remove('hit', 'dim'));
        nEl.textContent = '0'; rEl.textContent = '≥ 0%'; qEl.textContent = '';
        for (const ch of q) { qEl.textContent += ch; await sleep(reduce ? 0 : 55); }
        await sleep(350);
        tiles.forEach(t => t.classList.add('dim'));
        let n = 0;
        for (const h of hits) { tiles[h].classList.remove('dim'); tiles[h].classList.add('hit'); nEl.textContent = ++n; await sleep(reduce ? 0 : 260); }
        for (let k = 0; k <= r; k += 3) { rEl.textContent = `≥ ${Math.min(k, r)}%`; await sleep(reduce ? 0 : 18); }
        rEl.textContent = `≥ ${r}%`;
        await sleep(2600);
      }
    }
    run();
  }

  // autobuild: a terminal that replays one build, with parallel agents
  const term = document.getElementById('ab-term');
  if (term) {
    const L = [
      ['$ ', 'autobuild "an AI news reader"', 'cmd'],
      ['› ', 'spec ............ done', ''],
      ['› ', 'research  ▮▮▮▮▮ 5 agents ∥  2.4× faster', 'bar'],
      ['› ', 'build     ▮▮▮▮▮ 5 agents ∥  3.1× faster', 'bar'],
      ['? ', 'signup needed → asked Reza on Telegram', 'ask'],
      ['✓ ', 'approved · deploying', 'ok'],
      ['✓ ', 'live at huggingface.co/spaces/…', 'ok'],
    ];
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    (async function loop() {
      while (true) {
        term.innerHTML = '';
        for (const [p, t, cls] of L) {
          const line = document.createElement('div'); line.className = 'tl ' + cls;
          const pre = document.createElement('span'); pre.className = 'p'; pre.textContent = p; line.appendChild(pre);
          const txt = document.createElement('span'); line.appendChild(txt); term.appendChild(line);
          for (const ch of t) { txt.textContent += ch; await sleep(reduce ? 0 : (cls === 'cmd' ? 45 : 14)); }
          await sleep(reduce ? 0 : 420);
        }
        await sleep(3200);
      }
    })();
  }
})();
