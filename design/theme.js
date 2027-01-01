// Bài 4: the diary. Without script all four days are simply listed; with it they become one book with pages that turn.
(() => {
  const box = document.querySelector('.b4-diary'); if (!box) return;
  const days = [...box.querySelectorAll('.b4-day')], slow = matchMedia('(prefers-reduced-motion:reduce)'), one = matchMedia('(max-width:860px)');
  const mk = (t, c) => Object.assign(document.createElement(t), { className: c }), tabs = mk('div', 'b4-tabs'), book = mk('div', 'b4-book'), ctl = mk('div', 'b4-ctl');
  tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Chọn ngày'); book.append(...days); box.append(tabs, book, ctl);
  let at = 0, stop = null;
  const btn = days.map((d, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `${d.dataset.d}<small>${d.dataset.t}</small>`;
    b.setAttribute('role', 'tab'); b.id = 'b4-t' + i; d.id = 'b4-d' + i; b.setAttribute('aria-controls', d.id); d.setAttribute('role', 'tabpanel'); d.setAttribute('aria-labelledby', b.id);
    b.onclick = () => go(i); b.onkeydown = e => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s) { const n = (i + s + days.length) % days.length; go(n); btn[n].focus() } }; tabs.append(b); return b;
  });
  const back = Object.assign(mk('button', 'btn'), { type: 'button', textContent: 'Trang trước', onclick: () => go(at - 1) }), on = Object.assign(mk('button', 'btn'), { type: 'button', textContent: 'Trang sau', onclick: () => go(at + 1) }); ctl.append(back, on);
  const vis = (el, v) => el.style.visibility = v ? 'visible' : 'hidden', L = d => d.firstElementChild, R = d => d.lastElementChild;
  const rest = () => { days.forEach((d, i) => { const me = i === at; vis(d, me); L(d).style.visibility = R(d).style.visibility = ''; d.style.zIndex = me ? 1 : 0; if (one.matches) d.style.display = me ? '' : 'none'; else d.style.display = '' }) };
  const marks = () => { btn.forEach((b, i) => { b.setAttribute('aria-selected', i === at); b.tabIndex = i === at ? 0 : -1 }); back.disabled = !at; on.disabled = at === days.length - 1 };
  function go(n) {
    if (n < 0 || n >= days.length || n === at) return; stop?.(); const a = days[at], b = days[n], fwd = n > at; at = n; marks();
    if (slow.matches || one.matches) { rest(); if (!slow.matches) b.animate([{ opacity: 0, transform: `translateX(${fwd ? 24 : -24}px)` }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'ease-out' }); return }
    // The turning sheet: its front is a right page, its back the left page that follows it.
    const leaf = mk('div', 'b4-turn'), copy = e => { const c = e.cloneNode(true); c.style.visibility = 'visible'; return c }, lo = fwd ? a : b, hi = fwd ? b : a;
    leaf.append(copy(R(lo)), copy(L(hi))); leaf.inert = true; leaf.setAttribute('aria-hidden', 'true'); book.append(leaf);
    vis(lo, 0); vis(hi, 0); vis(L(lo), 1); vis(R(hi), 1);   // under the sheet: the earlier left page and the later right page
    const k = [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-180deg)' }], m = leaf.animate(fwd ? k : k.reverse(), { duration: 1000, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'both' });
    stop = () => { stop = null; m.onfinish = null; m.cancel(); leaf.remove(); rest() }; m.onfinish = stop;
  }
  one.addEventListener('change', () => { stop?.(); rest() }); marks(); rest();
})();
// Entry page: the shut book opens in one movement of about 4 seconds and IS then the home page: no page load at the end, so nothing jumps and the garden
// goes on without a break. Any second press skips. Without script the two links just work.
(() => {
  const gate = document.querySelector('.gate'), book = document.querySelector('.h-book'); if (!gate || !book) return;
  const shut = gate.querySelector('.g-shut'), calm = matchMedia('(prefers-reduced-motion:reduce)'), phone = matchMedia('(max-width:860px)'), top = document.querySelector('.top');
  const stopBtn = document.querySelector('.v-btn'), place = document.createComment(''); if (stopBtn) { stopBtn.before(place); document.body.append(stopBtn) }
  let running = 0, over = 0; const extra = [], anims = [], HOME = 'gioi-thieu.html';
  addEventListener('pageshow', e => { if (e.persisted) location.reload() });
  const clamp = x => Math.min(1, Math.max(0, x)), soft = p => p * p * (3 - 2 * p), mix = (a, b, p) => a + (b - a) * p;
  const T = 4100, SWING = 3300, N = 400;   // N: enough steps for screens of 120 pictures a second
  const run = (el, frames, from, till, more) => { const a = el.animate(frames, { delay: from, duration: till - from, easing: 'ease-out', fill: 'both', ...more }); anims.push(a); return a };
  // one clock for the cover and for the book's way to its place, so the two can never drift apart: f(p), p from 0 to 1, answers the press at once, slow at the end
  const path = (el, f, more) => run(el, Array.from({ length: N + 1 }, (_, i) => f(soft((i / N) ** .8))), 0, SWING, { easing: 'linear', ...more });
  const rest = a => { a.onfinish = () => a.cancel(); return a };   // its last pose is the element's own, so let go of it: letters then stand on whole pixels
  const copyBook = (clip, R) => { const c = book.cloneNode(true); Object.assign(c.style, { width: R.width + 'px', height: R.height + 'px', clipPath: clip }); return c };
  function finish() {   // the real book has been lying exactly here all the time: take the moving parts away and name the page
    if (over) return; over = 1;
    try { history.pushState(null, '', HOME) } catch { return location.assign(HOME) }
    addEventListener('popstate', () => location.reload()); document.title = 'Giới thiệu | ' + document.title;
    const home = document.querySelector('.g-home'); book.style.visibility = ''; document.body.classList.replace('p-cong', 'p-index'); home.replaceWith(...home.childNodes);
    anims.forEach(a => a.cancel()); extra.forEach(e => e.remove()); gate.remove(); top.style.visibility = '';
    if (stopBtn) { place.replaceWith(stopBtn); stopBtn.style.visibility = ''; stopBtn.animate([{ opacity: 0 }, { opacity: 1 }], 500) }
    const m = document.querySelector('#main'); m.tabIndex = -1; m.style.outline = 'none'; m.focus({ preventScroll: true });
  }
  const div = c => Object.assign(document.createElement('div'), { className: c }); let ready = null;
  // The two halves of the book are made while the visitor is still looking at the cover: making them at the press stopped the picture for a moment
  function prepare(R = book.getBoundingClientRect()) {
    ready?.stage.remove(); const stage = div('g-stage g-wait'), under = div(''), lid = div('g-lid'), front = div('g-front'), back = div('g-back'), base = div('g-base'), w = R.width / 2, sw = shut.offsetWidth, sh = shut.offsetHeight;
    const cover = shut.querySelector('.g-cover').cloneNode(true), right = copyBook('inset(-40px -40px -70px 50%)', R), left = copyBook('inset(-40px 50% -70px -40px)', R);
    under.append(right); base.append(shut.querySelector('.g-page').cloneNode(true), div('g-tail')); front.append(cover); back.append(left); lid.append(front, back); stage.append(under, base, lid); stage.inert = true; stage.setAttribute('aria-hidden', 'true');
    Object.assign(stage.style, { left: R.left + 'px', top: R.top + 'px', width: R.width + 'px', height: R.height + 'px' });
    // the cover keeps its own size and is scaled to the page, so its letters stand where they stood on the shut book
    for (const e of [cover, base]) Object.assign(e.style, { inset: 'auto', width: sw + 'px', height: sh + 'px' }); cover.style.left = cover.style.top = 0; cover.style.transformOrigin = '0 0'; cover.style.transform = `scale(${w / sw},${R.height / sh})`; cover.style.animation = 'none';
    Object.assign(base.style, { left: w + 'px', top: 0, transformOrigin: '0 0', transform: `scale(${w / sw},${R.height / sh})` });
    document.body.append(stage); ready = { stage, lid, front, base, right, left, cover, w: R.width, h: R.height };
  }
  const early = () => { if (!running && !phone.matches && !calm.matches) prepare() };
  if (document.readyState === 'complete') early(); else addEventListener('load', () => setTimeout(early, 60));
  let wait = 0; addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(early, 200) });
  function open() {
    running = 1; const R = book.getBoundingClientRect(), b = shut.getBoundingClientRect(), sw = shut.offsetWidth, sh = shut.offsetHeight, mx = b.left + b.width / 2, my = b.top + b.height / 2; let end;
    // start from exactly where the cover is standing now (it may be half lifted)
    const now = getComputedStyle(shut.querySelector('.g-cover')).transform, deg = now === 'none' ? 0 : -Math.acos(Math.min(1, new DOMMatrix(now).m11)) * 180 / Math.PI;
    const add = e => { extra.push(e); document.body.append(e); return e };
    gate.classList.add('g-run'); run(gate.querySelector('.g-ways' + (gate.matches(':target') ? '.bye' : '.hi')), [{ opacity: 1 }, { opacity: 0 }], 0, 350); if (stopBtn) stopBtn.style.visibility = 'hidden';
    if (phone.matches) {
      const cover = shut.querySelector('.g-cover').cloneNode(true), pages = shut.querySelector('.g-page').cloneNode(true), tail = div('g-tail');   // one column: the first page lies under the cover, as large as the cover; it grows to its place while the cover swings off
      const k0 = sw / R.width, x0 = mx - sw / 2, y0 = my - sh / 2, hold = add(div('g-swing')), base = add(div('g-swing g-base'));
      for (const e of [hold, base]) Object.assign(e.style, { left: 0, top: 0, width: sw + 'px', height: sh + 'px' }); hold.append(cover); base.append(pages, tail);
      book.style.visibility = 'visible'; book.style.transformOrigin = '0 0';
      const q = p => soft(clamp((p - .15) / .85)), at = p => [mix(x0, R.left, q(p)), mix(y0, R.top, q(p)), mix(k0, 1, q(p)), mix(-1.2, 0, soft(clamp(p / .5)))];
      const turn = (s, r) => `translate(${sw * s / 2}px,${sh * s / 2}px) rotate(${r}deg) translate(${-sw * s / 2}px,${-sh * s / 2}px)`;
      rest(path(book, p => { const [x, y, k, r] = at(p), s = k / k0; return { transform: `translate(${x - R.left}px,${y - R.top}px) ${turn(s, r)} scale(${k})`, clipPath: `inset(0 0 ${Math.max(0, mix(R.height - sh / k0, -60, q(p)))}px 0)` } }));
      const cov = f => p => { const [x, y, k, r] = at(p), s = k / k0; return { transform: `translate(${x}px,${y}px) ${turn(s, r)} scale(${s})`, ...f(p) } };
      path(hold, cov(() => ({}))); path(base, cov(() => ({}))); run(base, [{ opacity: 1 }, { opacity: 0 }], 250, 800);
      path(cover, p => ({ transform: `perspective(1600px) rotateY(${mix(deg, -100, clamp(p / .8))}deg)`, opacity: 1 - clamp((p - .66) / .14) }));
      end = run(hold, [{ visibility: 'visible' }, { visibility: 'visible' }], 0, T);
    } else {
      if (!ready || ready.w !== R.width || ready.h !== R.height) prepare(R);
      const { stage, lid, front, base, right, left, cover } = ready, w = R.width / 2; extra.push(stage); stage.classList.remove('g-wait');
      Object.assign(stage.style, { left: R.left + 'px', top: R.top + 'px' });
      // While the cover rises the spine stands still; only when the left page comes over does the book move, as much as keeps it in the middle
      const hx = w * 1.5, hy = R.height / 2, ang = p => mix(deg, -180, p), q = p => soft(clamp((p - .2) / .8));
      path(stage, p => { const e = q(p); return { transform: `translate(${mix(mx - R.left, hx, e)}px,${mix(my - R.top, hy, e)}px) rotate(${mix(-1.2, 0, e)}deg) scale(${mix(sw / w, 1, e)},${mix(sh / R.height, 1, e)}) translate(${-hx}px,${-hy}px)` } });
      const turned = path(lid, p => ({ transform: `rotateY(${ang(p)}deg)` }));
      run(base, [{ opacity: 1 }, { opacity: 0 }], 250, 800); run(right, [{ opacity: 0 }, { opacity: 1 }], 1400, 2200, { pseudoElement: '::after' });
      const live = book.querySelector('canvas'); if (live) for (const c of [right, left]) { const x = c.querySelector('canvas')?.getContext('2d'); x?.clearRect(0, 0, live.width, live.height); x?.drawImage(live, 0, 0) }
      // at rest the real book comes up over the copies in the same place, then they go: the page is never see-through and nothing snaps
      turned.onfinish = () => { if (over) return; stage.style.zIndex = 0; book.style.visibility = 'visible'; run(book, [{ opacity: 0 }, { opacity: 1 }], 0, 250, { easing: 'linear' }); run(stage, [{ opacity: 1 }, { opacity: 0 }], 250, 500, { easing: 'linear' }) };
      end = run(lid, [{ visibility: 'visible' }, { visibility: 'visible' }], 0, T);
    }
    // the four tabs come out of the book last
    top.style.visibility = 'visible';
    top.querySelectorAll('a').forEach((a, i) => run(a, [{ opacity: 0, translate: innerWidth >= 1440 ? '-24px 0' : '0 14px' }, { opacity: 1, translate: '0 0' }], 2900 + i * 90, 3600 + i * 90));
    end.onfinish = finish;
    const hint = add(Object.assign(document.createElement('button'), { type: 'button', className: 'g-hint', textContent: 'Bấm để bỏ qua' })); hint.focus({ preventScroll: true });
    run(hint, [{ opacity: 0 }, { opacity: 1 }], 200, 600); hint.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 3500, duration: 400, fill: 'forwards' });
    setTimeout(() => { addEventListener('click', e => { if (!e.target.closest('a')) finish() }); addEventListener('keydown', e => { if (e.key === 'Escape') finish() }) });
  }
  shut.addEventListener('click', () => { if (running) return; if (calm.matches) return location.assign(HOME); open() });
  const still = () => gate.classList.toggle('g-still', stopBtn?.textContent !== 'Dừng chuyển động'); stopBtn?.addEventListener('click', still); still();
  gate.querySelectorAll('.g-open').forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || calm.matches || running) return; e.preventDefault(); open();
  }));
})();
