// Bài 3 page: three tasks, three levels. A press draws the sheet back into the typewriter, the next one comes up part by part. Nothing moves by itself.
(() => {
  const box = document.querySelector('.b3-desk'), v = window.canhBai3; if (!box || !v?.tap) return;
  const arts = [...box.querySelectorAll('article')], calm = matchMedia('(prefers-reduced-motion: reduce)'), soft = p => p * p * (3 - 2 * p), lim = x => Math.min(1, Math.max(0, x));
  const NAMES = [arts.filter(a => a.dataset.c === '0').map(a => a.querySelector('small').textContent), arts.slice(0, 3).map(a => a.querySelector('h2').lastChild.textContent.trim())];
  const at = [1, 2]; let now = arts.find(a => a.dataset.v === '1' && a.dataset.c === '2'), next = null, t = 0, run = 0, prev = 0, y0 = 0, plan = [];
  const groups = ['Chọn việc học', 'Chọn cách viết'].map((label, g) => {
    const d = document.createElement('div'); d.className = 'b3-pick b3-pick' + g; d.setAttribute('role', 'group'); d.setAttribute('aria-label', label); d.innerHTML = `<p>${label}</p>`;
    const bs = NAMES[g].map((n, i) => { const b = Object.assign(document.createElement('button'), { type: 'button', textContent: n }); b.onclick = () => { if (at[g] !== i) { at[g] = i; mark(); go() } }; d.append(b); return b }); box.append(d); return bs;
  });
  const mark = () => groups.forEach((bs, g) => bs.forEach((b, i) => b.setAttribute('aria-pressed', i === at[g])));
  const only = a => { now = a; arts.forEach(x => x.classList.toggle('on', x === a)) };
  const lay = () => { // where each part's lower edge lies, so the sheet rises just as far as it is written
    now.style.transform = ''; const H = now.offsetHeight, top = now.getBoundingClientRect().top, parts = [...now.querySelectorAll('.b3-part')]; let c = .12;
    plan = parts.map(e => { const n = e.textContent.length, d = Math.min(.5, .14 + n / 420), r = { e, a: c, d, y: H - (e.getBoundingClientRect().bottom - top), txt: e.textContent }; c += d; return r });
    plan.end = c + .25; plan.H = H; plan.first = H - (parts[0].getBoundingClientRect().top - top) };
  const show = s => { // s seconds after the sheet started coming up
    let y = plan.H + (plan.first - plan.H) * soft(lim(s / .2)), key = '', feed = 0;
    plan.forEach((p, i) => { const q = lim((s - p.a) / p.d), from = i ? plan[i - 1].y : plan.first; y += (p.y - from) * soft(q); p.e.style.opacity = lim(q * 3); if (q > 0 && q < 1) { key = p.txt[Math.floor(q * (p.txt.length - 1))]; feed = Math.sin(Math.PI * lim(q * 2.5)) } });
    y *= 1 - soft(lim((s - plan.end + .25) / .25)); now.style.transform = `translateY(${Math.max(0, y).toFixed(2)}px)`; v.tap(key, 4 * Math.abs(Math.sin(s * 28))); v.push(feed) };
  const clean = () => { now.style.transform = ''; now.querySelectorAll('.b3-part').forEach(e => e.style.opacity = ''); v.tap(); v.push(0) };
  const tick = n => { t += Math.min(50, n - prev) / 1000; prev = n;
    if (next) { const q = lim(t / .32), h = now.offsetHeight; now.style.transform = `translateY(${(y0 + (h - y0) * soft(q)).toFixed(2)}px)`; if (q === 1) { clean(); only(next); next = null; t = 0; lay(); show(0) } }
    else { show(t); if (t >= plan.end) { clean(); run = 0; return } }
    run = requestAnimationFrame(tick) };
  const go = () => { const a = arts.find(x => +x.dataset.v === at[0] && +x.dataset.c === at[1]); if (calm.matches) { clean(); return only(a) }
    y0 = new DOMMatrix(getComputedStyle(now).transform).m42; next = a; t = 0; if (!run) { prev = performance.now(); run = requestAnimationFrame(tick) } };
  mark(); box.classList.add('ready'); only(now); window.trangBai3 = { get moving() { return !!run }, at };
})();
