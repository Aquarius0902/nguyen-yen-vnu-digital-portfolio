// Dự án, Bài 4: the key board of a front desk. Four people, five jobs, one week, one handbook.
// draw(seconds) shows any moment. Facts: Bài 4 report and its Google Docs comments.
(() => {
  const host = document.querySelector('#bai-4 .d4-stage'); if (!host) return;
  const END = 7, still = matchMedia('(prefers-reduced-motion: reduce)');
  const el = (c, p, h = '') => { const e = document.createElement('div'); e.className = c; e.innerHTML = h; p.append(e); return e };
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), io = p => p < .5 ? 4 * p * p * p : 1 - (2 - 2 * p) ** 3 / 2, at = (t, a, d) => clamp((t - a) / d);
  host.setAttribute('role', 'img'); host.setAttribute('aria-label', 'Bảng treo chìa khoá có ba cột Cần làm, Đang làm, Xong. Năm thẻ việc của bốn người đi từ cột đầu sang cột Xong, rồi được một dải ruy băng xâu lại thành Cẩm nang Nhóm 39.');
  const st = el('d4-s', host);
  // rows: 05 tài liệu, Chương 1, Chương 3, Trình bày, Chương 2.   who: 0 = Yến, 1 to 3 = the others.   go = [start, length, column]
  const JOBS = [
    { n: '05 tài liệu', who: 0, go: [[1.28, .85, 0], [2.4, .9, 2]] },
    { n: 'Chương 1', who: 1, go: [[1.11, .85, 0], [3.28, .75, 1], [5.1, .7, 2]] },
    { n: 'Chương 3', who: 2, go: [[.94, .85, 0], [3.41, .75, 1], [5.24, .7, 2]] },
    { n: 'Trình bày', who: 3, go: [[.76, .85, 0], [3.54, .75, 1], [5.38, .7, 2]] },
    { n: 'Chương 2', who: 0, go: [[.35, .85, 0], [3.15, .75, 1], [5.52, .7, 2]] }];
  const SLIPS = [{ n: 'thêm ví dụ', who: 1, a: 4.15 }, { n: 'thêm nguồn', who: 3, a: 4.4 }], DAYS = [['06/11', 0], ['08/11', 2.15], ['10/11', 3], ['13/11', 4.05]];
  const G = {
    wide: { w: 1000, h: 560, face: [84, 98], who: [[80, 86], [80, 234], [80, 350], [80, 466]], cap: [[80, 2], [80, 530]], box: [170, 10, 820, 540], cols: [316, 580, 844], y0: 138, dy: 66, tag: [196, 58], slip: [138, 28], slipY: 10, last: [236, 58], lastY: 476 },
    tall: { w: 360, h: 520, face: [54, 64], who: [[45, 58], [142, 58], [214, 58], [286, 58]], cap: [[45, -4], [214, -4]], box: [0, 104, 360, 410], cols: [64, 180, 296], y0: 206, dy: 50, tag: [102, 44], slip: [92, 23], slipY: 6, last: [102, 58], lastY: 457 } };
  let g, tags, slips, roll, rib, ribF, last, now = 0;
  const px = (e, x, y, w, h) => { e.style.cssText += `left:${x}px;top:${y}px;` + (w ? `width:${w}px;height:${h}px;` : '') };
  const bust = i => i ? `<svg viewBox="0 0 92 108"><path d="M12 108C14 82 30 74 46 74s32 8 34 34Z" fill="#3E312B"/><path d="${['', 'M46 24c14 0 20 10 20 23 0 16-9 27-20 27S26 63 26 47c0-13 6-23 20-23Z', 'M46 22c15 0 21 9 20 22l-2 12c-2 11-9 18-18 18s-16-7-18-18l-2-12c-1-13 5-22 20-22Z', 'M46 22c17 0 23 13 23 29 0 13 3 22 5 30H18c2-8 5-17 5-30 0-16 6-29 23-29Z'][i]}" fill="#3E312B"/></svg>`
    : `<svg viewBox="0 0 92 108"><path d="M46 18c20 0 27 15 27 32 0 11 2 20 3 28H16c1-8 3-17 3-28 0-17 7-32 27-32Z" fill="#3E312B"/><path d="M8 108C10 86 28 80 46 80s36 6 38 28Z" fill="#6F805A"/><path d="M36 74h20v8l8 26H28l8-26Z" fill="#fff"/><path d="M38 66h16v12c0 8-16 8-16 0Z" fill="#F2E3C6"/><path d="M46 32c11 0 16 8 16 20 0 13-8 23-16 23S30 65 30 52c0-12 5-20 16-20Z" fill="#F2E3C6"/><path d="M29 54c1-17 9-24 21-24 8 0 12 8 13 24 4-20-3-32-17-32S25 34 29 54Z" fill="#3E312B"/></svg>`;
  function build() {
    g = host.clientWidth < 560 ? G.tall : G.wide; st.className = 'd4-s ' + (g === G.tall ? 'd4-tall' : ''); st.innerHTML = ''; st.style.width = g.w + 'px'; st.style.height = g.h + 'px';
    const [bx, by, bw, bh] = g.box, box = el('d4-box', st); px(box, bx, by, bw, bh); const back = el('d4-back', st), f = g === G.tall ? 9 : 14; px(back, bx + f, by + f, bw - 2 * f, bh - 2 * f);
    const rail = el('d4-rail', st); px(rail, bx + f, by + f, bw - 2 * f, g.y0 - 16 - by - f); const day = el('d4-day', st, '<b>Ngày</b><i><u></u></i>'); px(day, bx + f, by + f); roll = day.querySelector('u'); roll.innerHTML = DAYS.map(d => `<span>${d[0]}</span>`).join('');
    ['Cần làm', 'Đang làm', 'Xong'].forEach((n, c) => { const p = el('d4-col', st, n); px(p, g.cols[c], g.y0 - (g === G.tall ? 48 : 56)); JOBS.forEach((_, r) => px(el('d4-peg', st), g.cols[c], g.y0 + r * g.dy)) });
    rib = el('d4-rib', st); ribF = el('d4-rib d4-ribF', st); const top = g.y0 - 18, len = g.lastY - top; for (const r of [rib, ribF]) px(r, g.cols[2] - 5, top, 10, len);
    ribF.innerHTML = [0, 1, 2, 3, 4].map(r => `<i style="top:${r * g.dy}px;height:16px"></i>`).join('') + `<i style="top:${len - 12}px;height:12px"></i>`;
    const slot = el('d4-slot', st); px(slot, bx + f, by + f, bw - 2 * f, bh - 2 * f); last = el('d4-tag d4-last', slot, 'Cẩm nang Nhóm 39'); px(last, g.cols[2] - g.last[0] / 2 - bx - f, g.lastY - 11 - by - f, g.last[0], g.last[1]);
    g.who.forEach(([x, y], i) => px(el('d4-face' + (i ? '' : ' d4-me'), st, bust(i)), x - g.face[0] / 2, y - g.face[1] / 2, ...g.face));
    px(el('d4-cap', st, 'Yến'), ...g.cap[0]); px(el('d4-cap', st, 'Ba bạn cùng nhóm'), ...g.cap[1]);
    slips = SLIPS.map(s => { const e = el('d4-slip', st, s.n); px(e, 0, 0, ...g.slip); return { ...s, e } });
    tags = JOBS.map(j => { const e = el('d4-tag' + (j.who ? '' : ' d4-mine'), st, j.n), sh = el('d4-sh', st); px(e, 0, 0, ...g.tag); px(sh, 0, 0, ...g.tag); return { ...j, e, sh } });
    fit(); draw(now);
  }
  const fit = () => { st.style.transform = `scale(${host.clientWidth / g.w})`; host.style.height = g.h * host.clientWidth / g.w + 'px' };
  function draw(t) {
    now = t; const [tw] = g.tag, small = g.face[0] * .8 / tw;
    tags.forEach((j, r) => {
      let [x, y] = g.who[j.who], s = small, rot = 0, lift = 0, z = 1; const row = g.y0 + r * g.dy;
      for (const [a, d, c] of j.go) {
        if (t < a) break; const p = at(t, a, d), q = io(p), X = g.cols[c]; const x0 = x, y0 = y, s0 = s;
        x = x0 + (X - x0) * q; y = y0 + (row - y0) * q; s = s0 + (1 - s0) * q; lift = Math.sin(Math.PI * q);
        const tau = Math.max(0, t - a - d); rot = p < 1 ? -2 * lift : 5 * Math.exp(-3.2 * tau) * Math.sin(8 * tau); z = p < 1 ? 7 : 4;
      }
      const tf = (dx, dy) => `translate(${(x - tw / 2 + dx).toFixed(2)}px,${(y - 11 + dy).toFixed(2)}px) rotate(${rot.toFixed(3)}deg) scale(${s.toFixed(4)})`;
      j.e.style.transform = tf(0, 0); j.e.style.zIndex = z; j.sh.style.transform = tf(4 + 12 * lift, 6 + 18 * lift); j.sh.style.zIndex = z > 4 ? 6 : z === 4 ? 3 : 0; j.sh.style.opacity = z === 1 ? 0 : .34 - .16 * lift;
    });
    slips.forEach((s, i) => { // from a friend to the tag of Chương 2, read, then tucked behind that tag and carried along
      const y2 = g.y0 + 4 * g.dy, p = io(at(t, s.a, .65)), k = io(at(t, 5.2 + i * .06, .26)), [fx, fy] = g.who[s.who], hx = g.cols[1], hy = y2 - 11 + g.tag[1] + g.slipY + i * (g.slip[1] + 4), S = small * tw / g.slip[0];
      const x = fx + (hx - fx) * p, y = fy - g.slip[1] / 2 + (hy - fy + g.slip[1] / 2) * p + (y2 + 12 - hy) * k;
      s.e.style.transform = `translate(${x - g.slip[0] / 2}px,${y}px) rotate(${(i ? 1.5 : -1.5) * p * (1 - k)}deg) scale(${S + (1 - S) * p})`; s.e.style.zIndex = p === 0 ? 1 : 2; s.e.style.visibility = k === 1 ? 'hidden' : 'visible';
    });
    let d = 0; for (let i = 1; i < 4; i++) d += io(at(t, DAYS[i][1], .4)); roll.style.transform = `translateY(${-d * 25}%)`;
    const r = io(at(t, 6.05, .7)); rib.style.clipPath = ribF.style.clipPath = `inset(0 -4px ${(100 - r * 100).toFixed(2)}% -4px)`;
    const u = io(at(t, 6.15, .65)); last.style.transform = `translateY(${(1 - u) * (g.last[1] + 60)}px)`;
  }
  // clock: plays once when seen, waits while hidden; pressing it again winds the board back quickly, then plays
  let run = 0, prev = 0, dir = 1, seen = false, inView = false;
  const tick = n => { if (!run) return; const dt = Math.min(50, n - prev) / 1000; prev = n; let t = now + dt * (dir > 0 ? 1 : -9); if (dir < 0 && t <= 0) { t = 0; dir = 1 } draw(clamp(t, 0, END)); if (dir > 0 && t >= END) { run = 0; return } run = requestAnimationFrame(tick) };
  const go = () => { if (!run && inView && !document.hidden) { prev = performance.now(); run = requestAnimationFrame(tick) } }, halt = () => { cancelAnimationFrame(run); run = 0 };
  const again = () => { if (still.matches) return; dir = now > 0 ? -1 : 1; seen = true; go() };
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'btn d4-again', textContent: 'Xem lại cảnh' }); b.onclick = again; document.querySelector('#bai-4 .d4-go').append(b); host.addEventListener('click', again);
  const calm = () => { b.hidden = still.matches; if (still.matches) { halt(); seen = true; draw(END) } };
  now = still.matches ? END : 0; build(); calm(); still.addEventListener('change', calm);
  new ResizeObserver(() => { const n = host.clientWidth < 560 ? G.tall : G.wide; n === g ? fit() : build() }).observe(host);
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (!inView) return halt(); if (e.intersectionRatio >= .6 && !seen) seen = true; if (seen && now < END) go() }, { threshold: [0, .6] }).observe(host);
  document.addEventListener('visibilitychange', () => document.hidden ? halt() : seen && now < END && go());
  window.canhBai4 = { draw: t => { halt(); seen = true; draw(t) }, again, END, get now() { return now } };
})();
