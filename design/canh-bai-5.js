// Dự án, Bài 5: a painter's easel. Pen, brush and eraser = the three AI tools; the card = what Yến corrected herself.
// draw(seconds) shows any moment. Facts: Bài 5 report. images/b5-poster.jpg = her real file. Approved still: approved/phac-canh-bai-5-*.png
// The first version is rebuilt from the report's words ("Slde" for "Slide", reminder added later): no picture of it exists. The page says so.
(() => {
  const host = document.querySelector('#bai-5 .d4-stage'); if (!host || !window.canh) return;
  const WORD = [557, 634], PEACH = '#FED3AB', NAVY = '#0B3156'; // measured on the poster, picture units of 746 x 1000
  const C = { cream: '#FAF6EE', choc: '#3E312B', moss: '#6F805A', honey: '#F2E3C6', rose: '#E8C5C5' }, u = 'v5', NHOM = ['Đọc PDF', 'Làm slide', 'Tìm nguồn', 'Ghi chú'], BANDS = 5, REST = [-7, 6, -5];
  const clamp = x => Math.min(1, Math.max(0, x)), at = (t, a, d) => clamp((t - a) / d), soft = p => p * p * (3 - 2 * p), out = p => 1 - (1 - p) ** 3, lerp = (a, b, p) => a + (b - a) * p;
  // [leaves the jar, starts work, stops work]; the way there and back takes .7 s
  const JOB = [[.2, .9, 2.85], [2.95, 3.65, 5.65], [6, 6.7, 7.35]], DONE = [3, 7.85, 9.1];
  const WRITE = [[.9, .42], [1.45, .28], [1.81, .28], [2.17, .28], [2.53, .28]]; // the heading, then the four groups
  host.setAttribute('role', 'img'); host.setAttribute('aria-label', 'Giá vẽ. Bút viết bốn nhóm công cụ, cọ vẽ bản đầu của infographic, tẩy xoá từ Slde để sửa thành Slide, rồi lời nhắc cuối trang hiện ra và tranh được đóng khung. Phần mình tự sửa: rút gọn chữ, sửa từ sai, thêm lời nhắc.');
  let G, E;
  // the exercise page plays one tool at a time: each tool goes home before the next one starts, so the page has its own, longer clock
  const page = host.hasAttribute('data-step'), FROM = [0, 3.65, 7.15, 9.82, 11.47], OFF = [0, .75, 1.35, 1.37], CAP = [2.9, 5.8, 8.45, 10.1];
  function build(tall) {
    const W = tall ? 360 : 1000, H = tall ? (page ? 532 : 636) : 586, f = tall ? 15 : 21, q = tall ? .66 : 1;
    const HEAD = 'Cochin,Baskerville,Georgia,serif', mid = 'text-anchor="middle"';
    const T = (x, y, s, z = f, o = '') => `<text x="${x}" y="${y}" font-size="${z}" ${o}>${s}</text>`, box = (x, y, w, h, r, c, g, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${o}/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#${u}${g})"/>`;
    // P picture; foot of the easel; card; table top y, x, w, foot
    const g = tall ? { P: [77, 22, 206, 276], foot: 352, card: [14, 360, 332, 102], tab: page ? [480, 14, 332, 520] : [586, 14, 332, 626] } : { P: [128, 34, 318, 426], foot: 566, card: [560, 26, 420, 176], tab: [466, 560, 420, 566] };
    const [px, py, pw, ph] = g.P, cx = px + pw / 2, fr = 17 * q, ty = py + ph + fr; let s = '';
    s += `<ellipse cx="${cx}" cy="${g.foot}" rx="${pw * .72}" ry="${11 * q}" fill="${C.choc}" opacity=".4" filter="url(#${u}b)"/>`;
    // easel: back leg, two front legs, crossbar, mast, tray
    const leg = (x0, y0, x1, y1, w) => { const d = `M${x0 - w / 2} ${y0}H${x0 + w / 2}L${x1 + w / 2} ${y1}H${x1 - w / 2}Z`; return `<path d="${d}" fill="${C.honey}"/><path d="${d}" fill="url(#${u}o)"/>` };
    s += leg(cx, py, cx, g.foot - 16 * q, 15 * q) + leg(cx - 26 * q, py - 20 * q, cx - pw * .56, g.foot, 19 * q) + leg(cx + 26 * q, py - 20 * q, cx + pw * .56, g.foot, 19 * q) + `<g filter="url(#${u}t)">${box(cx - 44 * q, py - 26 * q, 88 * q, 20 * q, 5 * q, C.honey, 'w')}</g>`;
    if (!tall) s += box(cx - pw * .5, ty + 50, pw, 13, 3, C.honey, 'w');
    const EASEL = s; s = '';
    const X = v => px + v / 746 * pw, Y = v => py + v / 1000 * ph, S = v => v / 746 * pw, sans = 'font-family="Roboto Condensed,Arial Narrow,Helvetica Neue,Arial,sans-serif" font-weight="700"';
    { const F = `M${px - fr} ${py - fr}h${pw + 2 * fr}v${ph + 2 * fr}h${-pw - 2 * fr}Z`; s += `<path d="${F}" fill="${C.honey}"/><path d="${F}" fill="url(#${u}m)"/><path d="M${px - fr} ${py - fr}l${fr} ${fr}M${px + pw + fr} ${py - fr}l${-fr} ${fr}M${px - fr} ${py + ph + fr}l${fr} ${-fr}M${px + pw + fr} ${py + ph + fr}l${-fr} ${-fr}" stroke="${C.choc}" stroke-opacity=".35"/><rect x="${px - fr * .62}" y="${py - fr * .62}" width="${pw + fr * 1.24}" height="${ph + fr * 1.24}" fill="none" stroke="${C.choc}" stroke-opacity=".28" stroke-width="${2 * q}"/><rect x="${px - fr * .5}" y="${py - fr * .5}" width="${pw + fr}" height="${ph + fr}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="${1.5 * q}"/>` }
    const FRAME = s; s = '';
    s += `<g filter="url(#${u}s)">${box(cx - pw * .62, ty, pw * 1.24, 17 * q, 4 * q, C.honey, 'w')}</g>`;
    const TRAY = s; s = ''; let ticks = '', jarBack = '';
    // card: what she did by hand
    const [ax, ay, aw, ah] = g.card, row = tall ? 25 : 38, h0 = tall ? 24 : 40, z = tall ? 12 : 16, ix = ax + (tall ? 14 : 22); s += `<g filter="url(#${u}s)"><rect x="${ax}" y="${ay}" width="${aw}" height="${ah}" rx="3" fill="#fff"/></g><rect x="${ax}" y="${ay}" width="${aw}" height="${ah}" rx="3" fill="url(#${u}c)"/>` + T(ix, ay + h0 * .76, 'Phần mình tự sửa', tall ? 18 : 26, `font-family="${HEAD}"`) + `<path d="M${ix} ${ay + h0 + 2}h${aw - 2 * (ix - ax)}" stroke="${C.choc}" stroke-opacity=".4"/>`;
    const tx = ix + z + (tall ? 9 : 14), sw = tall ? 32 : 45; ['Rút gọn chữ trong từng ô', '', 'Thêm lời nhắc ở cuối trang'].forEach((t, i) => { const y = ay + h0 + row * (i + .78); s += `<rect x="${ix}" y="${y - z + 1}" width="${z}" height="${z}" rx="2" fill="#fff" stroke="${C.choc}" stroke-opacity=".7"/>` + ''; ticks += `<path class="v5-tick" pathLength="1" stroke-dasharray="1 1" d="M${ix + z * .15} ${y - z * .4}l${z * .32} ${z * .36} ${z * .75}-${z * 1.05}" stroke="${C.moss}" stroke-width="${tall ? 2.5 : 3.5}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += i === 1 ? T(tx, y, 'Sửa “Slde” thành “Slide”') : T(tx, y, t) });
    const CARD = s; s = '';
    // table with three jars
    const [ty0, tx0, tw, tf] = g.tab, jw = tall ? 92 : 118, jh = tall ? 52 : 84; s += `<ellipse cx="${tx0 + tw / 2}" cy="${tf}" rx="${tw * .5}" ry="${11 * q}" fill="${C.choc}" opacity=".4" filter="url(#${u}b)"/>`;
    s += [.08, .92].map(p => { const x = tx0 + tw * p, w = 13 * q; return `<path d="M${x - w} ${ty0 + 12 * q}h${2 * w}l${-w * .6} ${tf - ty0 - 12 * q}h${-w * .8}Z" fill="${C.moss}"/><path d="M${x - w} ${ty0 + 12 * q}h${2 * w}l${-w * .6} ${tf - ty0 - 12 * q}h${-w * .8}Z" fill="url(#${u}o)"/>` }).join('') + box(tx0 + tw * .05, ty0 + 12 * q, tw * .9, (tall ? 14 : 34), 3, C.moss, 'w');
    s += `<g filter="url(#${u}t)">${box(tx0, ty0, tw, 16 * q, 5 * q, C.moss, 'w')}</g>`;
    const TABLE = s; s = '';
    const tool = [ // each drawn upright, foot at 0,0
      `<path d="M-7 0L-9 -150Q0 -164 9 -150L7 0Z" fill="${C.choc}"/><path d="M-9 -150Q0 -164 9 -150L8.4 -108H-8.4Z" fill="${C.choc}"/><path d="M-8.4 -108h16.8v8h-16.8Z" fill="${C.honey}"/><path d="M-6.5 -158L0 -194L6.5 -158Q0 -153 -6.5 -158Z" fill="${C.honey}"/><path d="M-6.5 -158L0 -194L6.5 -158Q0 -153 -6.5 -158Z" fill="url(#${u}w)"/><path d="M0 -190V-170" stroke="${C.choc}" stroke-width="1.5"/><circle cy="-168" r="2" fill="${C.choc}"/>`,
      `<path d="M-4 0L-7 -128H7L4 0Z" fill="${C.moss}"/><path d="M-8 -128H8L9.500 -154H-9.500Z" fill="${C.honey}"/><path d="M-8 -128H8L9.500 -154H-9.500Z" fill="url(#${u}o)"/><path d="M-9.500 -154Q-15 -176 0 -200Q15 -176 9.500 -154Z" fill="${C.choc}"/><path d="M-11 -172Q-7 -186 0 -200Q8 -186 11 -172Q4 -165 0 -172T-11 -172Z" fill="${C.rose}"/>`,
      `<path d="M-8 0V-146H8V0Z" fill="${C.honey}"/><path d="M-2.700 0V-146H2.700V0Z" fill="${C.choc}" opacity=".14"/><path d="M-9 -146h18v-17h-18Z" fill="${C.moss}"/><path d="M-9 -151h18M-9 -157h18" stroke="#fff" stroke-opacity=".5"/><path d="M-9 -163V-183Q-9 -191 0 -191T9 -183V-163Z" fill="${C.rose}"/>`];
    [['Gemini', 'viết chữ'], ['AI tạo ảnh', 'vẽ bản đầu'], ['Canva AI', 'giúp sửa']].forEach(([a, b], i) => { const x = tx0 + tw * (i + .5) / 3, y = ty0 - 1;
      jarBack += `<ellipse cx="${x}" cy="${y - jh}" rx="${jw / 2}" ry="${7 * q}" fill="${C.choc}"/>`;
      const j = `M${x - jw / 2} ${y - jh}A${jw / 2} ${7 * q} 0 0 0 ${x + jw / 2} ${y - jh}L${x + jw / 2 - 5 * q} ${y - 6 * q}Q${x} ${y + 7 * q} ${x - jw / 2 + 5 * q} ${y - 6 * q}Z`; s += `<path d="${j}" fill="${[C.rose, C.honey, C.rose][i]}"/><path d="${j}" fill="url(#${u}j)"/><path d="M${x - jw / 2} ${y - jh}A${jw / 2} ${7 * q} 0 0 0 ${x + jw / 2} ${y - jh}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="${2.500 * q}"/>`;
      s += T(x, y - jh * .5, a, tall ? 15.500 : 22, `${mid} font-family="${HEAD}"`) + T(x, y - jh * .2, b, tall ? 13.500 : 18, `${mid} font-style="italic"`) });
    const JARS = s;
    const lg = (id, a, st) => `<linearGradient id="${u}${id}" ${a}>${st.map(([o, cl, op]) => `<stop offset="${o}" stop-color="${cl}" stop-opacity="${op}"/>`).join('')}</linearGradient>`, D = 'x1="0" y1="0" x2="1" y2="1"', V = 'x1="0" y1="0" x2="0" y2="1"', L = 'x1="0" y1="0" x2="1" y2="0"', c0 = C.choc;
    const DEFS = `${lg('m', D, [[0, '#fff', .55], [.4, c0, .06], [1, c0, .4]])}${lg('w', V, [[0, '#fff', .5], [.4, c0, .04], [1, c0, .36]])}${lg('o', L, [[0, '#fff', .3], [.4, c0, .12], [1, c0, .42]])}${lg('j', L, [[0, c0, .16], [.22, '#fff', .45], [.55, '#fff', 0], [1, c0, .34]])}${lg('p', D, [[0, '#fff', .12], [.4, '#fff', 0], [1, c0, .16]])}${lg('c', D, [[0, '#fff', .5], [.55, '#fff', 0], [1, c0, .1]])}
  <filter id="${u}s" x="-20%" y="-20%" width="150%" height="160%"><feDropShadow dx="${5 * q}" dy="${8 * q}" stdDeviation="${6 * q}" flood-color="${c0}" flood-opacity=".42"/></filter><filter id="${u}t" x="-40%" y="-60%" width="200%" height="260%"><feDropShadow dx="${2 * q}" dy="${3 * q}" stdDeviation="${2.500 * q}" flood-color="${c0}" flood-opacity=".42"/></filter><filter id="${u}b" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="${9 * q}"/></filter>`;
    const svg = (h, z, k = '') => `<svg class="${k}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="z-index:${z}">${h}</svg>`, part = (h, k) => `<svg class="${k}" viewBox="${px} ${py} ${pw} ${ph}" width="${pw}" height="${ph}">${h}</svg>`;
    const slot = i => [px + pw * (i % 2 ? .52 : .05), py + ph * (i > 1 ? .52 : .17)], sc = tall ? .5 : 1.02, WX = X((WORD[0] + WORD[1]) / 2), WY = Y(402), ww = S(WORD[1] - WORD[0] + 10), wh = Y(422) - Y(381), big = tall ? 2.7 : 2.5;
    const side = [`0 0,100% 0,calc(100% - ${fr}px) ${fr}px,${fr}px ${fr}px`, `100% 0,100% 100%,calc(100% - ${fr}px) calc(100% - ${fr}px),calc(100% - ${fr}px) ${fr}px`, `0 100%,100% 100%,calc(100% - ${fr}px) calc(100% - ${fr}px),${fr}px calc(100% - ${fr}px)`, `0 0,0 100%,${fr}px calc(100% - ${fr}px),${fr}px ${fr}px`];
    host.innerHTML = `<div class="d4-s v1-s" style="width:${W}px;height:${H}px"><svg width="0" height="0"><defs>${DEFS}</defs></svg>` + svg(EASEL, 0) + svg(`<rect x="${px - fr}" y="${py - fr}" width="${pw + 2 * fr}" height="${ph + 2 * fr}" fill="${C.honey}" filter="url(#${u}s)"/>`, 1, 'v5-shade')
      + `<div class="v5-canvas" style="left:${px}px;top:${py}px;width:${pw}px;height:${ph}px">`
      + part(T(cx, py + ph * .11, 'Bốn nhóm công cụ', tall ? 17 : 27, `${mid} font-family="${HEAD}"`), 'v5-word') + NHOM.map((t, i) => { const [x, y] = slot(i); return part(`<rect x="${x}" y="${y}" width="${pw * .43}" height="${ph * .32}" rx="3" fill="#fff" stroke="${C.choc}" stroke-opacity=".4" stroke-dasharray="5 4"/>` + T(x + pw * .215, y + ph * .175, t, tall ? 16 : 25, `${mid} font-style="italic"`), 'v5-word') }).join('')
      + `<div class="v5-paint"><img src="images/b5-poster.jpg" alt="" width="${pw}" height="${ph}">` + part(`<rect class="v5-foot" x="${px - 1}" y="${Y(866)}" width="${pw + 2}" height="${py + ph - Y(866) + 1}" fill="${NAVY}"/><g class="v5-bad"><rect x="${X(WORD[0] - 5)}" y="${Y(381)}" width="${ww}" height="${wh}" fill="${PEACH}"/></g>` + T(WX, Y(416), 'Slde', S(41), `class="v5-slde" ${mid} ${sans} fill="#111"`), '') + '</div>' + part(`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="url(#${u}p)"/>`, '') + part(`<path d="M${px} ${py + ph}V${py}H${px + pw}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="${3 * q}"/>`, 'v5-in') + '</div>'
      + side.map(p => `<div class="v5-side" style="left:${px - fr}px;top:${py - fr}px;width:${pw + 2 * fr}px;height:${ph + 2 * fr}px;clip-path:polygon(${p})"><svg viewBox="${px - fr} ${py - fr} ${pw + 2 * fr} ${ph + 2 * fr}" width="${pw + 2 * fr}" height="${ph + 2 * fr}">${FRAME}</svg></div>`).join('')
      + svg(TRAY, 4) + svg(TABLE + jarBack, 4) + tool.map(d => `<div class="v1-m v5-tool"><svg width="1" height="1"><g filter="url(#${u}t)" transform="scale(${sc})">${d}</g></svg></div>`).join('') + svg(JARS, 6)
      // the wrong word, held up large enough to read
      + `<div class="v1-m v5-slip" style="width:${ww * big}px;height:${wh * big}px"><svg width="${ww * big}" height="${wh * big}">` + ['Slde', 'Slide'].map(w => T(ww * big / 2, wh * big * .84, w, S(41) * big, `${mid} ${sans} fill="#111"`)).join('') + '</svg></div>' + (page ? '' : svg(CARD, 30) + svg(ticks, 31)) + '</div>';
    const all = c => [...host.querySelectorAll(c)], one = c => all(c)[0];
    E = { shade: one('.v5-shade'), canvas: one('.v5-canvas'), words: all('.v5-word'), paint: one('.v5-paint'), foot: one('.v5-foot'), bad: one('.v5-bad'), slde: one('.v5-slde'), inner: one('.v5-in'), sides: all('.v5-side'), tools: all('.v5-tool'), slip: one('.v5-slip'), say: all('.v5-slip text'), ticks: all('.v5-tick') };
    const jar = [0, 1, 2].map(i => [tx0 + tw * (i + .5) / 3, ty0 - 1 - 10 * q]), len = [194, 200, 189].map(l => l * sc);
    // the pen's lines: [x from, y, x to] on the canvas standing on the tray
    const lines = [[cx - pw * .3, py + ph * .11, cx + pw * .3], ...NHOM.map((_, i) => { const [x, y] = slot(i); return [x + pw * .06, y + ph * .17, x + pw * .38] })];
    G = { px, py, pw, ph, fr, q, cx, jar, len, lines, up: jh + 16 * q, low: py - fr, ww, wh, big, word: [WX, WY], held: [X(548), Y(248)], tall };
    return [W, H];
  }
  function draw(T) {
    const part = page ? FROM.findLastIndex((a, i) => i < 4 && T >= a) : 0, t = page ? Math.min(CAP[part], T - OFF[part]) : T;
    const { px, py, pw, ph, fr, q, jar, len, lines, ww, wh, big, word, held } = G, shut = soft(at(t, 9.15, .7)), sink = fr * (1 - shut);
    // the canvas stands on the tray and is lifted a little when the frame closes around it
    E.canvas.style.transform = `translateY(${sink.toFixed(2)}px)`;
    const cover = t > JOB[1][2]; E.words.forEach((e, i) => { const [a, d] = WRITE[i], p = at(t, a, d), [x0, , x1] = lines[i], l = i ? x0 - pw * .06 - 3 : x0 - pw * .1, w = i ? pw * .43 + 6 : pw * .8; e.style.visibility = p && !cover ? 'visible' : 'hidden'; e.style.clipPath = `inset(0 ${(pw - (l - px) - w * p).toFixed(1)}px 0 0)` });
    // the brush covers the canvas in bands, to the right and back again
    const b = at(t, JOB[1][1], JOB[1][2] - JOB[1][1]) * BANDS, n = Math.min(BANDS - 1, Math.floor(b)), f = soft(clamp(b - n)), hb = ph / BANDS, y0 = n * hb, y1 = y0 + hb, xb = n % 2 ? pw * (1 - f) : pw * f;
    E.paint.style.visibility = b > 0 ? 'visible' : 'hidden'; E.paint.style.clipPath = b >= BANDS ? 'none' : n % 2 ? `polygon(0 0,${pw}px 0,${pw}px ${y1}px,${xb}px ${y1}px,${xb}px ${y0}px,0 ${y0}px)` : `polygon(0 0,${pw}px 0,${pw}px ${y0}px,${xb}px ${y0}px,${xb}px ${y1}px,0 ${y1}px)`;
    // the wrong word comes forward, is rubbed out, written again, and goes back into its place
    const o = soft(at(t, 5.85, .55)), back = soft(at(t, 7.95, .5)), k = o * (1 - back), sc = lerp(1 / big, 1, k), sx = lerp(word[0], held[0], k), sy = lerp(word[1], held[1], k) + sink, on = t > 5.85 && back < 1;
    E.slip.style.visibility = on ? 'visible' : 'hidden'; E.slip.style.transform = `translate(${(sx - ww * big * sc / 2).toFixed(2)}px,${(sy - wh * big * sc / 2).toFixed(2)}px) scale(${sc.toFixed(4)})`; E.slip.style.boxShadow = `0 0 0 ${(3 * q * k).toFixed(2)}px #fff,${(5 * q * k).toFixed(1)}px ${(8 * q * k).toFixed(1)}px ${(12 * q * k).toFixed(1)}px #3E312B88`;
    const rub = at(t, JOB[2][1], .55), type = at(t, 7.4, .4); E.say[0].style.clipPath = `inset(-20% 0 -20% ${(100 * rub).toFixed(1)}%)`; E.say[0].style.visibility = on && rub < 1 ? 'visible' : 'hidden'; const v = 'Slide'.slice(0, Math.round(5 * type)); if (E.say[1].textContent !== v) E.say[1].textContent = v; E.say[1].style.visibility = on ? 'visible' : 'hidden';
    E.slde.style.visibility = t > 5.85 || b <= 0 ? 'hidden' : 'inherit'; E.bad.style.visibility = back < 1 ? 'inherit' : 'hidden';
    // the reminder at the foot
    E.foot.setAttribute('transform', `translate(${(soft(at(t, 8.45, .65)) * (pw + 4)).toFixed(2)} 0)`);
    // tools: up out of the jar, to work, and back
    E.tools.forEach((e, i) => {
      const t = page ? T - OFF[i] : T;
      const [a, w0, w1] = JOB[i], go = at(t, a, .7), ret = at(t, w1, .7), p = go < 1 ? go : 1 - ret, lift = soft(clamp(p / .42)), m = soft(clamp((p - .3) / .7)), A = i === 1 ? -28 : -38;
      let tip; if (i === 0) { let j = WRITE.findIndex(([s, d]) => t < s + d); if (j < 0) j = WRITE.length - 1; const [s, d] = WRITE[j], [x0, y, x1] = lines[j], z = at(t, s, d); tip = [lerp(x0, x1, z), y + Math.sin(z * 26) * 3 * q + sink]; if (j && t < s) { const [, y2, x2] = lines[j - 1], [s2, d2] = WRITE[j - 1], g = soft(at(t, s2 + d2, s - s2 - d2)); tip = [lerp(x2, x0, g), lerp(y2, y, g) + sink] } }
      else if (i === 1) tip = [px + xb, py + sink + y0 + hb * (.5 + .3 * Math.sin(b * 9))];
      else tip = [held[0] + ww * big * (lerp(-.42, .42, rub) + .06 * Math.sin(rub * 40)), held[1] + sink + 3 * q * Math.sin(rub * 31)];
      const rad = A * Math.PI / 180, fx = tip[0] - len[i] * Math.sin(rad), fy = tip[1] + len[i] * Math.cos(rad), [jx, jy] = jar[i];
      e.style.transform = `translate(${lerp(jx, fx, 1 - (1 - m) ** 3).toFixed(2)}px,${(lerp(jy - G.up * lift, fy, m) - 80 * q * Math.sin(Math.PI * m)).toFixed(2)}px) rotate(${lerp(REST[i] * (1 - lift), A, m).toFixed(2)}deg)`; e.style.zIndex = lift >= 1 ? 20 : 5; e.style.visibility = 'visible';
    });
    // the frame closes from four sides
    const e = 1 - shut, far = 46 * q; E.sides.forEach((el, i) => { el.style.transform = `translate(${([0, 1, 0, -1][i] * far * e).toFixed(2)}px,${([-1, 0, 1, 0][i] * far * e).toFixed(2)}px)`; el.style.opacity = clamp(shut * 2.2).toFixed(3) }); E.shade.style.opacity = E.inner.style.opacity = shut.toFixed(3);
    E.ticks.forEach((el, i) => { const p = soft(at(t, DONE[i], .25)); el.style.strokeDashoffset = 1 - p; el.style.visibility = p ? 'visible' : 'hidden' });
  }
  window.canhBai5 = canh({ host, go: document.querySelector('#bai-5 .d4-go'), END: page ? FROM[4] : 10.1, build, draw });
  if (page) canhBai5.step = i => canhBai5.to(FROM[i], FROM[i + 1] - (i < 3 ? .01 : 0));
})();
