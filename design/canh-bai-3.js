// Dự án, Bài 3: an old typewriter types one question three times, each sheet with more parts.
// draw(seconds) shows any moment. Wording from Bài 3 report (task 2), shortened. Approved still: approved/phac-canh-bai-3-*.png
// No AI answers and no claim about results: the report has none and calls its comparison "dự kiến".
(() => {
  const host = document.querySelector('#bai-3 .d4-stage'); if (!host || !window.canh) return;
  const VIEC = ['Việc', ['giải thích khái niệm tư duy phản biện']], DT = ['Đối tượng', ['cho sinh viên năm nhất']];
  const TO = [['Cơ bản', [VIEC]],
    ['Cải tiến', [VIEC, DT, ['Cách nói', ['bằng ngôn ngữ đơn giản']], ['Nội dung', ['nêu đặc điểm, vai trò và hai ví dụ', 'thực tế trong học tập']]]],
    ['Nâng cao', [['Vai', ['đóng vai giảng viên đại học']], VIEC, DT, ['Cấu trúc', ['định nghĩa, ba đặc điểm cốt lõi, ví dụ', 'ứng dụng và một tình huống thực hành']], ['Lưu ý', ['phân biệt với việc chỉ trích người khác']], ['Độ dài', ['khoảng 400 từ']]]]];
  const C = { cream: '#FAF6EE', choc: '#3E312B', moss: '#6F805A', honey: '#F2E3C6', rose: '#E8C5C5' }, u = 'w3';
  const clamp = x => Math.min(1, Math.max(0, x)), at = (t, a, d) => clamp((t - a) / d), soft = p => p * p * (3 - 2 * p), out = p => 1 - (1 - p) ** 3;
  // when things happen: a sheet comes up, its parts are typed one after another, it is pulled out and laid down
  const RATE = 84, FEED = .16, PLAN = []; let clock = .2;
  TO.forEach(([, rows], n) => { const P = { up: clock, rows: [] }; clock += .5; rows.forEach(([, lines]) => { const R = { a: clock, lines: [] }; clock += FEED; lines.forEach(l => { R.lines.push([clock, l.length / RATE]); clock += l.length / RATE }); P.rows.push(R) }); if (n < 2) { clock += .2; P.off = clock; clock += .62 } PLAN.push(P) });
  const END = Math.round((clock + .4) * 10) / 10, FLY = .9, SAID = []; // SAID: every line with its start and length, for the keys
  PLAN.forEach((P, n) => P.rows.forEach((R, i) => R.lines.forEach(([a, d], j) => SAID.push([a, d, TO[n][1][i][1][j]]))));
  const plain = c => c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace('đ', 'd').toUpperCase();
  host.setAttribute('role', 'img'); host.setAttribute('aria-label', 'Máy chữ cổ gõ cùng một câu hỏi ba lần. Tờ Cơ bản chỉ có việc cần làm. Tờ Cải tiến có bốn phần. Tờ Nâng cao có sáu phần: vai, việc, đối tượng, cấu trúc, lưu ý, độ dài.');
  let G, E; const page = host.hasAttribute('data-step');
  function build(tall) {
    const W = tall ? 360 : 1000, H = tall ? 602 : 586, f = tall ? 14.5 : 19;
    const HEAD = 'Cochin,Baskerville,Georgia,serif';
    const TAB = { 'Vai': [C.moss, '#fff'], 'Việc': [C.choc, '#fff'], 'Đối tượng': [C.rose, C.choc] }, T = (x, y, s, z = f, o = '') => `<text x="${x}" y="${y}" font-size="${z}" ${o}>${s}</text>`, mid = 'text-anchor="middle"';
    // sheet rows; places of the finished sheets; m = machine: centre, platen y, body top / bottom, half widths
    const g = tall ? { lab: 68, pad: 10, row: 20, gap: 4, head: 27, low: [[10, 4, 340], [10, 66, 340]], sheet: [14, 332], m: { c: 180, p: 422, b: 446, e: 584, w: [150, 172] } }
      : { lab: 96, pad: 16, row: 25, gap: 8, head: 42, low: [[14, 96, 432], [22, 262, 432]], sheet: [512, 448], m: { c: 736, p: 330, b: 368, e: 552, w: [214, 252] } };
    const box = (x, y, w, h, r, c, grad, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${o}/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#${u}${grad})"/>`;
    const tallOf = (n, rows = 99) => g.head + TO[n][1].slice(0, rows).reduce((a, r) => a + r[1].length * g.row + g.gap, 0);
    const { c, p, b, e, w: [w0, w1] } = g.m, q = tall ? .68 : 1; let s = `<ellipse cx="${c}" cy="${e + 4}" rx="${w1 * 1.02}" ry="${12 * q}" fill="${C.choc}" opacity=".45" filter="url(#${u}b)"/>`;
    s += box(c - 92 * q, p - 74 * q, 184 * q, 90 * q, 8, C.moss, 'm', `filter="url(#${u}s)"`);
    s += box(c - w1 * 1.01, p - 6 * q, 2.02 * w1, 40 * q, 8 * q, C.choc, 'r');
    s += [-1, 1].map(d => box(c + d * w1 * 1.01 - 9 * q, p - 13 * q, 18 * q, 38 * q, 5 * q, C.choc, 'r') + Array.from({ length: 5 }, (_, i) => `<path d="M${c + d * w1 * 1.01 - 8 * q} ${p + (-7 + i * 6.5) * q}h${16 * q}" stroke="#fff" stroke-opacity=".22"/>`).join('')).join('');
    const BACK = s; s = '';
    s += `<path d="M${c - w1 * .93} ${p + 4 * q}q${-20 * q} ${-14 * q} ${-14 * q} ${-44 * q}" stroke="${C.choc}" stroke-width="${7 * q}" stroke-linecap="round" fill="none"/><circle cx="${c - w1 * .93 - 14 * q}" cy="${p - 42 * q}" r="${7 * q}" fill="${C.rose}"/><circle cx="${c - w1 * .93 - 14 * q}" cy="${p - 42 * q}" r="${7 * q}" fill="url(#${u}g)"/>`;
    const LEVER = s; s = '';
    s += `<g filter="url(#${u}t)">${box(c - w1 * .96, p + 2 * q, w1 * 1.92, 7 * q, 3 * q, C.honey, 'r')}</g>` + [-.55, .55].map(d => box(c + d * w1 - 13 * q, p - 3 * q, 26 * q, 17 * q, 6 * q, C.choc, 'r')).join('');
    const BAIL = s; s = '';
    const body = `M${c - w0 * .96} ${b - 14 * q}Q${c - w0} ${b - 14 * q} ${c - w0 - 4 * q} ${b + 6 * q}L${c - w1} ${e - 22 * q}Q${c - w1} ${e} ${c - w1 + 22 * q} ${e}H${c + w1 - 22 * q}Q${c + w1} ${e} ${c + w1} ${e - 22 * q}L${c + w0 + 4 * q} ${b + 6 * q}Q${c + w0} ${b - 14 * q} ${c + w0 * .96} ${b - 14 * q}Z`;
    s += `<g filter="url(#${u}s)"><path d="${body}" fill="${C.moss}"/></g><path d="${body}" fill="url(#${u}m)"/><path d="M${c - w0 * .95} ${b - 12 * q}H${c + w0 * .95}" stroke="#fff" stroke-opacity=".5" stroke-width="${2.5 * q}"/>`;
    const by = b - 4 * q, bw = 104 * q, bh = 44 * q; s += `<path d="M${c - bw} ${by}A${bw} ${bh} 0 0 0 ${c + bw} ${by}Z" fill="${C.choc}"/>` + Array.from({ length: 19 }, (_, i) => { const a = Math.PI * (.06 + .88 * i / 18); return `<path d="M${c + Math.cos(a) * bw * .16} ${by + 3}L${c + Math.cos(a) * bw * .9} ${by + Math.sin(a) * bh * .88}" stroke="${C.honey}" stroke-opacity=".6" stroke-width="${2 * q}"/>` }).join('') + `<path d="M${c - bw} ${by}A${bw} ${bh} 0 0 0 ${c + bw} ${by}" fill="none" stroke="${C.honey}" stroke-width="${3 * q}"/>`;
    s += [-1, 1].map(d => { const x = c + d * w0 * .74, y = b + 11 * q, r = 21 * q; return `<g filter="url(#${u}t)"><circle cx="${x}" cy="${y}" r="${r}" fill="${C.choc}"/></g><circle cx="${x}" cy="${y}" r="${r * .82}" fill="none" stroke="${C.rose}" stroke-width="${3 * q}"/><circle cx="${x}" cy="${y}" r="${r * .3}" fill="${C.honey}"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${u}g)"/>` }).join('');
    // keys: four rows on a sunken bed, then the space bar
    const ky = b + 50 * q, kh = e - 14 * q - ky, bed = `M${c - w0 * .98} ${ky}H${c + w0 * .98}L${c + w1 * .93} ${ky + kh}H${c - w1 * .93}Z`; s += `<path d="${bed}" fill="${C.choc}" opacity=".82"/><path d="${bed}" fill="url(#${u}i)"/>`;
    const BODY = s; s = '';
    ['1234567890', 'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].forEach((r, j) => { const y = ky + (14 + j * 23) * q, sp = (w0 * 1.86 + j * 12 * q) / 10.4, R = 10.6 * q; [...r].forEach((ch, i) => { const x = c + (i - (r.length - 1) / 2) * sp; s += `<circle cx="${x + 1.5 * q}" cy="${y + 4 * q}" r="${R}" fill="#000" opacity=".3"/><g data-k="${ch}"><circle cx="${x}" cy="${y}" r="${R}" fill="${C.cream}"/><circle cx="${x}" cy="${y}" r="${R}" fill="url(#${u}g)"/><circle cx="${x}" cy="${y}" r="${R - 1}" fill="none" stroke="${C.honey}" stroke-width="${2 * q}"/>` + (tall ? '' : T(x, y + 4.5, ch, 12.5, mid)) + '</g>' }) });
    s += `<g data-k=" " filter="url(#${u}t)">${box(c - w0 * .5, ky + kh - 19 * q, w0, 12 * q, 6 * q, C.cream, 'r')}</g>`;
    const KEYS = s;
    const lg = (id, a, st) => `<linearGradient id="${u}${id}" ${a}>${st.map(([o, cl, op]) => `<stop offset="${o}" stop-color="${cl}" stop-opacity="${op}"/>`).join('')}</linearGradient>`, D = 'x1="0" y1="0" x2="1" y2="1"', V = 'x1="0" y1="0" x2="0" y2="1"', c0 = C.choc;
    const DEFS = `${lg('m', D, [[0, '#fff', .34], [.45, '#fff', 0], [1, c0, .42]])}${lg('p', D, [[0, '#fff', .5], [.55, '#fff', 0], [1, c0, .1]])}${lg('r', V, [[0, '#fff', .12], [.25, '#fff', .42], [.55, c0, 0], [1, c0, .5]])}${lg('i', V, [[0, '#000', .4], [.2, '#000', 0], [1, '#fff', .12]])}
  <radialGradient id="${u}g" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".65"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="${c0}" stop-opacity=".4"/></radialGradient>
  <filter id="${u}s" x="-20%" y="-20%" width="150%" height="160%"><feDropShadow dx="${4 * q}" dy="${6 * q}" stdDeviation="${4.5 * q}" flood-color="${c0}" flood-opacity=".4"/></filter><filter id="${u}t" x="-20%" y="-60%" width="140%" height="260%"><feDropShadow dx="${1.5 * q}" dy="${3 * q}" stdDeviation="${2 * q}" flood-color="${c0}" flood-opacity=".45"/></filter><filter id="${u}b" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="${10 * q}"/></filter>`;
    const svg = (h, z) => `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="z-index:${z}">${h}</svg>`, [sx, sw] = g.sheet;
    const size = n => [n < 2 ? g.low[n][2] : sw, tallOf(n) + (n < 2 ? (tall ? 5 : 12) : 24 * q)];
    const sheet = n => { const [w, h] = size(n), tw = g.lab - (tall ? 6 : 10); let Y = g.head, o = T(g.pad, g.head * .68, TO[n][0], tall ? 17 : 24, `font-family="${HEAD}"`) + `<path d="M${g.pad} ${g.head * .86}h${w - 2 * g.pad}" stroke="${C.choc}" stroke-opacity=".35"/>`;
      TO[n][1].forEach(([name, lines]) => { const [bg, ink] = TAB[name] || [C.honey, C.choc]; o += `<g class="w3-tab"><rect x="${g.pad}" y="${Y + g.gap / 2 + 1}" width="${tw}" height="${g.row - (tall ? 1 : 0)}" rx="3" fill="${bg}"/>` + T(g.pad + tw / 2, Y + g.gap / 2 + g.row * .75, name, tall ? 13 : 17, `${mid} fill="${ink}"`) + '</g>'; lines.forEach((_, i) => o += T(g.pad + g.lab, Y + g.gap / 2 + g.row * (.76 + i), '', f, 'class="w3-line"')); Y += lines.length * g.row + g.gap });
      return `<div class="w3-hold" style="width:${W}px;height:${H}px"><div class="v1-m w3-sheet" style="width:${w}px;height:${h}px"><svg width="${w}" height="${h}">${o}</svg></div></div>` };
    host.innerHTML = `<div class="d4-s v1-s" style="width:${W}px;height:${H}px"><svg width="0" height="0"><defs>${DEFS}</defs></svg>` + svg(BACK, 0) + svg(`<g class="w3-lever">${LEVER}</g>`, 1) + [0, 1, 2].map(sheet).join('') + svg(BAIL, 4) + svg(BODY, 5) + svg(KEYS, 6) + '</div>';
    const all = (c, e = host) => [...e.querySelectorAll(c)];
    E = { lever: all('.w3-lever')[0], keys: Object.fromEntries(all('[data-k]').map(e => [e.dataset.k, e])), sheets: all('.w3-hold').map((e, n) => { const L = all('.w3-line', e); let i = 0; return { hold: e, el: e.firstChild, tabs: all('.w3-tab', e), lines: TO[n][1].map(([, l]) => l.map(() => L[i++])) } }) };
    G = { tall, q, pin: `${c - w1 * .93} ${p + 4 * q}`, line: p + 16 * q, cut: H - p - 16 * q, foot: p - 8 * q, sx, pad: g.pad, size: [0, 1, 2].map(size), sc: [0, 1, 2].map(n => sw / size(n)[0]), tallOf, fly: [0, 1].map(n => { const k = sw / size(n)[0], y = p - 8 * q - tallOf(n) * k, [X, Y] = g.low[n]; // out of the machine, then to its place without passing over a finished sheet
      return canh.way(tall ? [[sx, y, k], [sx, y - 16, k], [X, Y, 1]] : n ? [[sx, y, k], [sx, y - 20, k], [462, 212, 1.01], [X, Y, 1]] : [[sx, y, k], [sx, y - 24, k], [470, 176, 1.01], [X, Y, 1]]) }) };
    return [W, H];
  }
  function draw(t) {
    if (page) return E.sheets.forEach(S => S.hold.remove()); // the exercise page brings its own sheet
    let feed = 0;
    PLAN.forEach((P, n) => {
      const S = E.sheets[n], k = G.sc[n], rows = TO[n][1]; let typed = G.tallOf(n, 0), x = G.sx, y, z = k, r = 0, free = false;
      P.rows.forEach((R, i) => { const m = at(t, R.a, .24); typed += (G.tallOf(n, i + 1) - G.tallOf(n, i)) * soft(m); feed += Math.sin(Math.PI * m);
        const q = out(at(t, R.a + .06, .26)), tab = S.tabs[i]; tab.style.visibility = q ? 'visible' : 'hidden'; tab.setAttribute('transform', `translate(${G.pad * (1 - q)} 0) scale(${Math.max(q, .001)} 1)`);
        R.lines.forEach(([a, d], j) => { const full = rows[i][1][j], v = full.slice(0, Math.round(full.length * at(t, a, d))), e = S.lines[i][j]; if (e.textContent !== v) e.textContent = v }) });
      y = G.foot - typed * k; y += (G.line - y) * (1 - out(at(t, P.up, .5)));
      if (P.off && t > P.off) { const l = soft(at(t, P.off, FLY)); [x, y, z] = G.fly[n].pos(l); free = l >= G.fly[n].share[1]; // lifted clear of the roller
        r = G.tall ? 0 : (n ? 1 : -1.5) * soft(clamp((l - .2) / .8)) }
      S.hold.style.visibility = S.el.style.visibility = t > P.up ? 'visible' : 'hidden'; if (t <= P.up) S.tabs.forEach(e => e.style.visibility = 'hidden');
      S.hold.style.zIndex = free ? 9 : 3; S.hold.style.clipPath = free ? 'none' : `inset(-60px -60px ${G.cut.toFixed(2)}px -60px)`;
      const [w, H0] = G.size[n]; S.el.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) translate(${w / 2}px,${H0 / 2}px) rotate(${r.toFixed(3)}deg) translate(${-w / 2}px,${-H0 / 2}px) scale(${z.toFixed(4)})`;
    });
    // the lever is pushed at each new line; one key at a time goes down, the letter being typed just then
    E.lever.setAttribute('transform', `rotate(${(12 * feed).toFixed(2)} ${G.pin})`);
    const step = Math.floor(t * 9), m = step / 9, now = SAID.find(([a, d]) => m >= a && m < a + d), key = now ? plain(now[2][Math.min(now[2].length - 1, Math.floor((m - now[0]) / now[1] * now[2].length))]) : '', down = Math.sin(Math.PI * clamp(t * 9 - step)) * 4 * G.q;
    if (E.last && E.last !== E.keys[key]) E.last.removeAttribute('transform'); E.last = E.keys[key]; if (E.last) E.last.setAttribute('transform', `translate(0 ${down.toFixed(2)})`);
  }
  window.canhBai3 = canh({ host, go: document.querySelector('#bai-3 .d4-go'), END, build, draw });
  // for the page: tap(letter) pushes one key, tap() lets go; push(0..1) moves the lever
  if (page) Object.assign(canhBai3, { tap(ch, y = 4) { const k = ch && E.keys[plain(ch)]; if (E.last && E.last !== k) E.last.removeAttribute('transform'); E.last = k; k && k.setAttribute('transform', `translate(0 ${y})`) }, push(v) { E.lever.setAttribute('transform', `rotate(${(12 * v).toFixed(2)} ${G.pin})`) } });
})();
