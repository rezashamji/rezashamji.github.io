// "Is a choice just math?" — interactive hero.
// Three ways a particle can move: Determined (a fixed flow field), Random (pure noise),
// and Intent (each agent steers toward a goal the visitor places).
(function () {
  const cv = document.getElementById('choice');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, DPR, P = [], mode = 'determined', goal = null, t = 0, pointer = null;
  const N = () => Math.min(1400, Math.floor((W * H) / 1100));

  const COPY = {
    determined: ['Fixed law', 'Every particle follows one rule. Know where it starts, and you know where it ends.'],
    random: ['Sampled', 'At the bottom of physics, matter seems to sample from a probability distribution. Unpredictable, but is a coin flip a choice?'],
    intent: ['Goal-directed', 'These agents pursue a goal. Click anywhere to give them one. Is wanting something enough to make it a choice, or is it just P(action | everything before)?'],
  };

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    const r = cv.getBoundingClientRect();
    W = r.width; H = r.height;
    cv.width = W * DPR; cv.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = N();
    while (P.length < n) P.push(spawn());
    P.length = n;
    ctx.fillStyle = '#0b0d12'; ctx.fillRect(0, 0, W, H);
  }
  function spawn() {
    return { x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, h: 200 + Math.random() * 60, g: Math.random() };
  }
  // smooth pseudo-flow field
  function field(x, y) {
    const s = 0.0022;
    const a = Math.sin(x * s + t * 0.15) * 2.1 + Math.cos(y * s * 1.3 - t * 0.1) * 1.7 + Math.sin((x + y) * s * 0.6);
    return a;
  }
  function step() {
    t += 0.016;
    ctx.fillStyle = mode === 'random' ? 'rgba(11,13,18,0.22)' : 'rgba(11,13,18,0.085)';
    ctx.fillRect(0, 0, W, H);
    const gx = goal ? goal.x : (pointer ? pointer.x : W * 0.72), gy = goal ? goal.y : (pointer ? pointer.y : H * 0.5);
    for (const p of P) {
      const ox = p.x, oy = p.y;
      if (mode === 'determined') {
        const a = field(p.x, p.y);
        p.vx = p.vx * 0.9 + Math.cos(a) * 0.32; p.vy = p.vy * 0.9 + Math.sin(a) * 0.32;
      } else if (mode === 'random') {
        p.vx = (Math.random() - 0.5) * 5; p.vy = (Math.random() - 0.5) * 5;
      } else {
        // each agent has its own "temperament" g: how strongly it pursues the goal vs explores
        const dx = gx - p.x, dy = gy - p.y, d = Math.hypot(dx, dy) + 1;
        const pull = 0.05 + 0.25 * p.g;
        const a = field(p.x, p.y);
        p.vx = p.vx * 0.94 + (dx / d) * pull + Math.cos(a) * 0.06 * (1 - p.g);
        p.vy = p.vy * 0.94 + (dy / d) * pull + Math.sin(a) * 0.06 * (1 - p.g);
        if (d < 14) { Object.assign(p, spawn()); continue; }
      }
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W || p.y < 0 || p.y > H) { Object.assign(p, spawn()); continue; }
      const hue = mode === 'intent' ? 350 - p.g * 30 : mode === 'random' ? 45 : p.h;
      const light = mode === 'intent' ? 62 : 70;
      ctx.strokeStyle = `hsla(${hue},85%,${light}%,0.55)`;
      ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(p.x, p.y); ctx.stroke();
    }
    if (mode === 'intent' && goal) {
      ctx.beginPath(); ctx.arc(goal.x, goal.y, 6 + Math.sin(t * 4) * 2, 0, Math.PI * 2);
      ctx.fillStyle = '#fff'; ctx.fill();
    }
    if (!reduce) requestAnimationFrame(step);
  }
  function setMode(m) {
    mode = m;
    document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === m));
    const c = document.getElementById('choice-caption');
    if (c) c.innerHTML = `<b>${COPY[m][0]}.</b> ${COPY[m][1]}`;
    if (m !== 'intent') goal = null;
  }
  document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  cv.addEventListener('click', e => {
    const r = cv.getBoundingClientRect();
    if (mode !== 'intent') setMode('intent');
    goal = { x: e.clientX - r.left, y: e.clientY - r.top };
  });
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); pointer = { x: e.clientX - r.left, y: e.clientY - r.top }; });
  window.addEventListener('resize', resize);
  resize(); setMode('determined');
  if (reduce) { for (let i = 0; i < 120; i++) step(); } else requestAnimationFrame(step);
  // gently auto-advance modes until the visitor interacts, so the idea reads without a click
  let touched = false;
  ['click', 'pointerdown', 'keydown'].forEach(ev => document.getElementById('hook').addEventListener(ev, () => touched = true, { once: true }));
  const order = ['determined', 'random', 'intent'];
  let i = 0;
  const tour = setInterval(() => {
    if (touched) return clearInterval(tour);
    i = (i + 1) % 3; setMode(order[i]);
    if (order[i] === 'intent') goal = { x: W * (0.6 + Math.random() * 0.3), y: H * (0.3 + Math.random() * 0.4) };
  }, 5200);
})();
// EN / 中文 toggle for the opening section
(function(){
  const ZH_CAP = {
    determined:'<b>固定规律。</b>每个粒子都遵循同一条规则。知道起点，就知道终点。',
    random:'<b>概率采样。</b>在物理学的最底层，物质似乎是从概率分布中采样的。无法预测，但掷硬币算是选择吗？',
    intent:'<b>目标驱动。</b>这些智能体在追求一个目标。点击任意位置，给它们一个目标。“想要”就足以构成选择吗？还是只是 P(行动 | 之前的一切)？'
  };
  let lang='en';
  function apply(){
    document.querySelectorAll('#hook [data-en]').forEach(el=>{ el.innerHTML = el.dataset[lang]; });
    document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on', b.dataset.lang===lang));
    document.documentElement.lang = lang==='zh' ? 'zh-Hans' : 'en';
    const on=document.querySelector('[data-mode].on'), cap=document.getElementById('choice-caption');
    if(lang==='zh' && on && cap) cap.innerHTML = ZH_CAP[on.dataset.mode];
  }
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.lang; apply();}));
  new MutationObserver(()=>{ if(lang==='zh'){ const on=document.querySelector('[data-mode].on'); const cap=document.getElementById('choice-caption'); if(on&&cap&&!cap.innerHTML.startsWith('<b>'+ (on.dataset.zh||''))) cap.innerHTML=ZH_CAP[on.dataset.mode]; } })
    .observe(document.getElementById('choice-caption'),{childList:true,subtree:true,characterData:true});
})();
