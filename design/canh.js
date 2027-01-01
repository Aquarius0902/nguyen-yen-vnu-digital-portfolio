// Clock shared by the Dự án scenes from Bài 1 on (Bài 4 has its own). Plays once when seen, waits while hidden;
// pressing again winds back quickly, then plays. Reduce motion: the finished picture.
window.canh = ({ host, go: bar, END, build, draw }) => {
  const still = matchMedia('(prefers-reduced-motion: reduce)'), narrow = () => host.clientWidth < 560;
  const byHand = host.hasAttribute('data-step'); let from = 0, goal = END; // data-step: never plays by itself, the page asks for one part with to(a, b)
  let now = 0, run = 0, prev = 0, dir = 1, seen = false, inView = false, tall = narrow(), size;
  const show = t => draw(now = Math.min(END, Math.max(0, t)));
  const fit = () => { const k = host.clientWidth / size[0]; host.firstElementChild.style.transform = `scale(${k})`; host.style.height = size[1] * k + 'px' };
  const make = () => { size = build(tall); fit(); show(now) };
  const tick = n => { if (!run) return; const dt = Math.min(50, n - prev) / 1000; prev = n; let t = now + dt * (dir > 0 ? 1 : -9); if (dir < 0 && t <= from) { t = from; dir = 1 } if (dir > 0 && t > goal) t = goal; show(t); if (dir > 0 && t >= goal) { run = 0; return } run = requestAnimationFrame(tick) };
  // a new page first finishes coming in, then its scene starts
  const since = () => performance.now() - (performance.getEntriesByType('navigation')[0]?.activationStart || 0);
  const go = () => { const w = 550 - since(); if (w > 0) return setTimeout(go, w); if (!run && inView && !document.hidden) { prev = performance.now(); run = requestAnimationFrame(tick) } }, halt = () => { cancelAnimationFrame(run); run = 0 };
  const again = () => { if (still.matches) return; dir = now > 0 ? -1 : 1; seen = true; go() };
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'btn d4-again', textContent: 'Xem lại cảnh' }); b.onclick = again; if (!byHand) { bar.append(b); host.addEventListener('click', again) }
  const calm = () => { b.hidden = still.matches; if (still.matches) { halt(); seen = true; show(byHand ? goal : END) } };
  now = still.matches || byHand ? END : 0; make(); calm(); still.addEventListener('change', calm);
  new ResizeObserver(() => { if (narrow() === tall) return fit(); tall = !tall; make() }).observe(host);
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (!inView) return halt(); if (e.intersectionRatio >= .6) seen = true; if (seen && now < goal) go() }, { threshold: [0, .6] }).observe(host);
  document.addEventListener('visibilitychange', () => document.hidden ? halt() : seen && now < goal && go());
  return { draw: t => { halt(); seen = true; show(t) }, again, to(a, b) { halt(); from = a; goal = b; seen = true; if (still.matches) return show(b); if (now < a) now = a; dir = now > a ? -1 : 1; go() }, END, get now() { return now } };
};
// a smooth way through points [x, y, scale], measured by length; share = where each point lies on it (0 to 1)
canh.way = pts => { const n = pts.length, d = [0]; for (let i = 1; i < n; i++) d.push(d[i - 1] + Math.max(1, Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))); const L = d[n - 1];
    const m = pts.map((p, i) => p.map((_, c) => { if (!i || i === n - 1) return 0; const a = (p[c] - pts[i - 1][c]) / (d[i] - d[i - 1]), b = (pts[i + 1][c] - p[c]) / (d[i + 1] - d[i]); return a * b <= 0 ? 0 : 2 * a * b / (a + b) })); // never swings past a point
    return { share: d.map(x => x / L), pos(p) { const x = p * L; let i = 0; while (i < n - 2 && x > d[i + 1]) i++; const h = d[i + 1] - d[i], q = Math.min(1, Math.max(0, (x - d[i]) / h)), q2 = q * q, q3 = q2 * q; return pts[i].map((_, c) => (2 * q3 - 3 * q2 + 1) * pts[i][c] + (q3 - 2 * q2 + q) * h * m[i][c] + (3 * q2 - 2 * q3) * pts[i + 1][c] + (q3 - q2) * h * m[i + 1][c]) } } };
