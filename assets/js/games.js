/* DayDesk break-room games: Quick Math, Lights Out, Memory Match, Slide Puzzle.
 * Pure UI + state; the host app supplies best-score storage and translation. */
const Games = (() => {
  let t = s => s;
  let best = () => 0;
  let setBest = () => false;
  let party = () => {};
  let ico = k => k;
  let G = { mode: 'menu' };
  let tick = null;

  function bind(opts) { t = opts.t || t; best = opts.best || best; setBest = opts.setBest || setBest; party = opts.party || party; ico = opts.icon || ico; }

  function stop() { clearInterval(tick); tick = null; G = { mode: 'menu' }; }

  const rnd = n => 1 + Math.floor(Math.random() * n);

  function newMath() {
    const lv = G.level || 1, m = 10 * lv + 5;
    const ops = lv > 1 ? ['+', '-', '×'] : ['+', '-'];
    const o = ops[Math.floor(Math.random() * ops.length)];
    let a = rnd(m), b = rnd(m);
    if (o === '×') { a = rnd(9 + lv); b = rnd(9); }
    if (o === '-' && b > a) { const x = a; a = b; b = x; }
    const ans = o === '+' ? a + b : o === '-' ? a - b : a * b;
    return { q: a + ' ' + o + ' ' + b, ans };
  }

  function startMath() {
    stop();
    G = { mode: 'math', score: 0, left: 60, level: 1, cur: newMath(), end: Date.now() + 60000, fb: '' };
    tick = setInterval(() => {
      G.left = Math.max(0, Math.ceil((G.end - Date.now()) / 1000));
      const el = document.getElementById('mt');
      if (el) el.textContent = G.left + 's';
      if (!G.left) {
        clearInterval(tick); tick = null;
        G.mode = 'mathend';
        if (setBest('math', G.score)) party();
        document.dispatchEvent(new CustomEvent('dd:render'));
      }
    }, 300);
  }

  function toggle(g, i, n) {
    const x = i % n, y = Math.floor(i / n);
    [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
      const a = x + dx, b = y + dy;
      if (a >= 0 && a < n && b >= 0 && b < n) g[b * n + a] = !g[b * n + a];
    });
  }

  function startLights() {
    stop();
    const n = 5, g = Array.from({ length: n * n }, () => false);
    for (let i = 0; i < 30; i++) toggle(g, Math.floor(Math.random() * n * n), n);
    if (g.every(x => !x)) g[12] = true;
    G = { mode: 'lights', g, moves: 0, n };
  }

  function startMem() {
    stop();
    const em = ['🍎', '🚀', '🎸', '🐱', '🌵', '⚽', '🍕', '🎲'];
    const c = [...em, ...em].sort(() => Math.random() - .5);
    G = { mode: 'mem', c, open: [], done: [], moves: 0, lock: false };
  }

  function startSlide() {
    stop();
    const a = [...Array(15).keys()].map(x => x + 1).concat(0);
    for (let i = 0; i < 220; i++) {
      const z = a.indexOf(0), x = z % 4, y = Math.floor(z / 4), nb = [];
      if (x > 0) nb.push(z - 1);
      if (x < 3) nb.push(z + 1);
      if (y > 0) nb.push(z - 4);
      if (y < 3) nb.push(z + 4);
      const k = nb[Math.floor(Math.random() * nb.length)];
      [a[z], a[k]] = [a[k], a[z]];
    }
    G = { mode: 'slide', a, moves: 0 };
  }

  const STARTERS = { math: startMath, lights: startLights, mem: startMem, slide: startSlide, menu: () => { stop(); } };

  function html() {
    const m = G.mode;
    if (m === 'menu') {
      const rows = [
        ['math', ico('math'), t('g.math'), t('g.mathSub', { n: best('math') ?? 0 })],
        ['lights', ico('bulb'), t('g.lights'), t('g.lightsSub', { n: best('lights') ?? '—' })],
        ['mem', ico('cards'), t('g.mem'), t('g.memSub', { n: best('mem') ?? '—' })],
        ['slide', ico('grid'), t('g.slide'), t('g.slideSub', { n: best('slide') ?? '—' })]
      ];
      return `<div class="game-menu">${rows.map(([k, icon, name, sub]) =>
        `<button class="game-btn" data-g="${k}"><span class="gico">${icon}</span><span><b>${name}</b><small>${sub}</small></span></button>`).join('')}</div>`;
    }
    const back = `<p style="margin-bottom:10px"><button class="btn quiet" data-g="menu">← ${t('g.back')}</button></p>`;
    if (m === 'math') return `${back}<div class="game-bar"><span>${t('g.score')} <b>${G.score}</b></span><span><b id="mt">${G.left}s</b></span><span>${t('g.level')} <b>${G.level}</b></span></div>
      <div class="math-q">${G.cur.q} = ?</div>
      <form id="mf" class="enter-row"><div class="input-wrap"><input name="a" inputmode="numeric" autocomplete="off" placeholder="${t('g.answer')}" required></div><button class="btn primary">${t('g.check')}</button></form>
      <p class="hint">${G.fb || ''}</p>`;
    if (m === 'mathend') return `${back}<div class="win"><div style="font-size:28px">🏁</div><div>${t('g.timeUp', { n: G.score })}</div></div>
      <p class="hint" style="text-align:center">${t('g.best')}: ${best('math')}</p>
      <div style="text-align:center;margin-top:12px"><button class="btn primary" data-g="math">${t('g.again')}</button></div>`;
    if (m === 'lights') {
      const won = G.g.every(x => !x);
      return `${back}<div class="game-bar"><span>${t('g.moves')} <b>${G.moves}</b></span></div>
        <p class="hint" style="margin:0 0 10px">${t('g.lightsHelp')}</p>
        <div class="lights">${G.g.map((x, i) => `<button data-l="${i}" class="${x ? 'on' : ''}" aria-label="${t('g.light')} ${i + 1} ${x ? t('g.on') : t('g.off')}"></button>`).join('')}</div>
        ${won ? `<div class="win">${t('g.solved', { n: G.moves })}</div><div style="text-align:center;margin-top:12px"><button class="btn primary" data-g="lights">${t('g.new')}</button></div>` : ''}`;
    }
    if (m === 'mem') {
      const won = G.done.length === 16;
      return `${back}<div class="game-bar"><span>${t('g.moves')} <b>${G.moves}</b></span></div>
        <p class="hint" style="margin:0 0 10px">${t('g.memHelp')}</p>
        <div class="cards">${G.c.map((x, i) => {
          const shown = G.open.includes(i) || G.done.includes(i);
          return `<button data-m="${i}" aria-label="${shown ? x : t('g.hidden')}">${shown ? x : '❓'}</button>`;
        }).join('')}</div>
        ${won ? `<div class="win">${t('g.solved', { n: G.moves })}</div><div style="text-align:center;margin-top:12px"><button class="btn primary" data-g="mem">${t('g.new')}</button></div>` : ''}`;
    }
    if (m === 'slide') {
      const won = G.a.every((v, i) => v === (i === 15 ? 0 : i + 1));
      return `${back}<div class="game-bar"><span>${t('g.moves')} <b>${G.moves}</b></span></div>
        <p class="hint" style="margin:0 0 10px">${t('g.slideHelp')}</p>
        <div class="grid4">${G.a.map((v, i) => `<button data-s="${i}" class="${v ? '' : 'gone'}" ${v ? '' : 'tabindex="-1" aria-hidden="true"'}>${v || ''}</button>`).join('')}</div>
        ${won ? `<div class="win">${t('g.solved', { n: G.moves })}</div><div style="text-align:center;margin-top:12px"><button class="btn primary" data-g="slide">${t('g.new')}</button></div>` : ''}`;
    }
    return '';
  }

  function click(d) {
    if (d.g) { (STARTERS[d.g] || STARTERS.menu)(); return true; }
    if (d.l !== undefined && G.mode === 'lights') {
      if (G.g.every(x => !x)) return true;
      toggle(G.g, +d.l, G.n); G.moves++;
      if (G.g.every(x => !x) && setBest('lights', G.moves)) party();
      return true;
    }
    if (d.m !== undefined && G.mode === 'mem') {
      const i = +d.m;
      if (G.lock || G.open.includes(i) || G.done.includes(i)) return true;
      G.open.push(i);
      if (G.open.length === 2) {
        G.moves++;
        const [a, c] = G.open;
        if (G.c[a] === G.c[c]) {
          G.done.push(a, c); G.open = [];
          if (G.done.length === 16 && setBest('mem', G.moves)) party();
        } else {
          G.lock = true;
          document.dispatchEvent(new CustomEvent('dd:render'));
          setTimeout(() => { G.open = []; G.lock = false; document.dispatchEvent(new CustomEvent('dd:render')); }, 750);
          return true;
        }
      }
      return true;
    }
    if (d.s !== undefined && G.mode === 'slide') {
      const i = +d.s, z = G.a.indexOf(0);
      const ok = Math.abs(i - z) === 4 || (Math.abs(i - z) === 1 && Math.floor(i / 4) === Math.floor(z / 4));
      if (ok) {
        [G.a[i], G.a[z]] = [G.a[z], G.a[i]]; G.moves++;
        if (G.a.every((v, k) => v === (k === 15 ? 0 : k + 1)) && setBest('slide', G.moves)) party();
      }
      return true;
    }
    return false;
  }

  function submit(f) {
    if (G.mode !== 'math') return false;
    const v = parseInt(f.a, 10);
    if (v === G.cur.ans) {
      G.score++; G.fb = t('g.correct');
      if (G.score % 5 === 0) G.level = Math.min(4, G.level + 1);
    } else {
      G.fb = t('g.wrong', { n: G.cur.ans }); G.end -= 3000;
    }
    G.cur = newMath();
    return true;
  }

  return { bind, html, click, submit, stop, get mode() { return G.mode; } };
})();
