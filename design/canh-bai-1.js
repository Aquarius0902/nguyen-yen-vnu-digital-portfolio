// Dự án, Bài 1: an open suitcase = the practice folder, its lid pocket = TaiLieu, the wastebasket = Recycle Bin.
// draw(seconds) shows any moment. Facts: Bài 1 report and its 13 photos of 06/10/2026. Approved still: approved/phac-canh-bai-1-*.png
(() => {
  const host = document.querySelector('#bai-1 .d4-stage'); if (!host || !window.canh) return;
  const VIEC = ['Tạo', 'Đổi tên', 'Sao chép', 'Di chuyển', 'Xoá', 'Xoá hẳn', 'Khôi phục'], DONE = [.75, 1.42, 2.8, 3.72, 4.85, 5.5, 6.7]; // when each job gets its tick
  const C = { cream: '#FAF6EE', choc: '#3E312B', moss: '#6F805A', honey: '#F2E3C6', rose: '#E8C5C5' }, u = 'v1', STRIPS = 8;
  const clamp = x => Math.min(1, Math.max(0, x)), at = (t, a, d) => clamp((t - a) / d), io = p => p < .5 ? 4 * p * p * p : 1 - (2 - 2 * p) ** 3 / 2, soft = p => p * p * (3 - 2 * p), out = p => 1 - (1 - p) ** 3;
  host.setAttribute('role', 'img'); host.setAttribute('aria-label', 'Chiếc vali mở mang tên ThucHanh_Nguyễn Thị Yến. Tệp GhiChu.txt được tạo, đổi tên thành GhiChuQuanTrong.txt rồi sao một bản vào ngăn TaiLieu. DiChuyen.txt được chuyển vào ngăn rồi bị xoá hẳn. Bản sao rơi vào Thùng rác rồi được khôi phục.');
  let G, E;
  const way = canh.way;
  function build(tall) {
    const W = tall ? 360 : 1000, H = tall ? 548 : 560, f = tall ? 15 : 21;
    // L lid, fy/fx/wall front wall, P pocket, n/d places in the pocket, main/tdir places in the tray
    const g = tall ? { L: [16, 6, 328, 178], b: 9, fy: 268, fx: [4, 356], wall: 62, P: [36, 104, 288, 66], note: [158, 74], dir: [112, 62], nx: 44, dx: 206, ny: 66, main: [36, 212], tdir: [216, 224], hx: 150, tag: [192, 280, 128, 42], bin: [246, 390, 98, 122], list: [14, 366, 206, 164] }
      : { L: [64, 14, 612, 262], b: 15, fy: 406, fx: [36, 704], wall: 96, P: [120, 154, 500, 104], note: [214, 116], dir: [166, 98], nx: 146, dx: 410, ny: 92, main: [263, 318], tdir: [490, 334], hx: 310, tag: [410, 426, 172, 60], bin: [790, 356, 156, 154], list: [764, 14, 208, 264] };
    const [lx, ly, lw, lh] = g.L, by = ly + lh, b = g.b, r = tall ? 14 : 24, T = (x, y, s, z = f, o = '') => `<text x="${x}" y="${y}" font-size="${z}" ${o}>${s}</text>`;
    const note = (x, y, name) => { const [w, h] = g.note; return `<g filter="url(#${u}s)"><path d="M${x} ${y}h${w - 16}l16 16v${h - 16}H${x}Z" fill="#fff"/><path d="M${x} ${y}h${w - 16}l16 16v${h - 16}H${x}Z" fill="url(#${u}p)"/></g><path d="M${x + w - 16} ${y}v16h16Z" fill="${C.honey}"/><path d="M${x + w - 16} ${y + 16}h16" stroke="${C.choc}" stroke-opacity=".25"/>` + T(x + w / 2, y + f * 1.75, name, f, 'text-anchor="middle"') + [0, 1, 2].map(i => `<path d="M${x + 14} ${y + f * 2.7 + i * f * .8}h${(w - 28) * [1, .88, .6][i]}" stroke="${C.choc}" stroke-opacity=".2" stroke-width="1.5"/>`).join('') };
    const dir = (x, y) => { const [w, h] = g.dir; return `<g filter="url(#${u}s)"><path d="M${x} ${y + 6}q0-6 6-6h${w * .32}l9 9h${w * .68 - 21}q6 0 6 6v${h - 15}H${x}Z" fill="${C.rose}"/><path d="M${x} ${y + 6}q0-6 6-6h${w * .32}l9 9h${w * .68 - 21}q6 0 6 6v${h - 15}H${x}Z" fill="url(#${u}p)"/></g><path d="M${x} ${y + 15}h${w}" stroke="${C.choc}" stroke-opacity=".18"/>` + T(x + w / 2, y + f * 1.95, 'DiChuyen.txt', f, 'text-anchor="middle"') };
    let s = '', ticks = '';
  s += `<ellipse cx="${W * (tall ? .5 : .37)}" cy="${g.fy + g.wall}" rx="${(g.fx[1] - g.fx[0]) * .5}" ry="${tall ? 9 : 17}" fill="${C.choc}" opacity=".42" filter="url(#${u}b)"/>`;
  // lid: leather shell, lining, its own inner shadow
  s += `<rect x="${lx}" y="${ly}" width="${lw}" height="${lh + 8}" rx="${r}" fill="${C.honey}"/><rect x="${lx}" y="${ly}" width="${lw}" height="${lh + 8}" rx="${r}" fill="url(#${u}l)"/><rect x="${lx + 4}" y="${ly + 4}" width="${lw - 8}" height="${lh}" rx="${r - 4}" fill="none" stroke="${C.choc}" stroke-opacity=".5" stroke-dasharray="6 4"/>`;
  const c = tall ? 26 : 46; s += `<path d="M${lx} ${ly + c}V${ly + r}q0-${r} ${r}-${r}h${c - r}q0 ${c} -${c} ${c}Z" fill="${C.choc}"/><path d="M${lx + lw} ${ly + c}V${ly + r}q0-${r}-${r}-${r}h-${c - r}q0 ${c} ${c} ${c}Z" fill="${C.choc}"/>`;
  s += `<rect x="${lx + b}" y="${ly + b}" width="${lw - 2 * b}" height="${lh - b}" rx="${r - 6}" fill="${C.rose}"/><rect x="${lx + b}" y="${ly + b}" width="${lw - 2 * b}" height="${lh - b}" rx="${r - 6}" fill="url(#${u}k)"/><rect x="${lx + b}" y="${ly + b}" width="${lw - 2 * b}" height="${lh - b}" rx="${r - 6}" fill="url(#${u}i)"/>`;
  // tray: back wall edge, floor, side walls
  const [x0, x1] = g.fx, y0 = by, q = b + (tall ? 5 : 9);
  s += `<path d="M${lx} ${y0}H${lx + lw}L${x1} ${g.fy}H${x0}Z" fill="${C.honey}"/><path d="M${lx} ${y0}H${lx + lw}L${x1} ${g.fy}H${x0}Z" fill="url(#${u}l)"/><path d="M${lx + q} ${y0 + 5}H${lx + lw - q}L${x1 - q} ${g.fy}H${x0 + q}Z" fill="${C.rose}"/><path d="M${lx + q} ${y0 + 5}H${lx + lw - q}L${x1 - q} ${g.fy}H${x0 + q}Z" fill="url(#${u}t)"/>`;
  s += [.1, .9].map(p => { const x = lx + lw * p, w = tall ? 20 : 34; return `<rect x="${x - w / 2}" y="${y0 - 6}" width="${w}" height="${tall ? 10 : 15}" rx="3" fill="${C.choc}"/><path d="M${x - w / 2 + 3} ${y0 - 3}h${w - 6}" stroke="#fff" stroke-opacity=".45"/>` }).join('');
    const LID = s; s = '';
    const [px, py, pw, ph] = g.P;
    s += `<g filter="url(#${u}s)"><path d="M${px} ${py}q${pw / 2} ${tall ? 7 : 12} ${pw} 0l4 ${ph - 12}q0 12-12 12H${px + 8}q-12 0-12-12Z" fill="${C.moss}"/><path d="M${px} ${py}q${pw / 2} ${tall ? 7 : 12} ${pw} 0l4 ${ph - 12}q0 12-12 12H${px + 8}q-12 0-12-12Z" fill="url(#${u}m)"/></g>`;
    s += Array.from({ length: tall ? 20 : 30 }, (_, i, n = tall ? 20 : 30) => { const t = (i + .5) / n, x = px + pw * t, y = py + (tall ? 7 : 12) * 2 * t * (1 - t); return `<path d="M${x} ${y + 3}q${i % 2 ? 2 : -2} ${ph * .13} 0 ${ph * (i % 3 ? .2 : .3)}" stroke="${C.choc}" stroke-opacity=".32" fill="none"/>` }).join('');
    s += `<path d="M${px} ${py + 2}q${pw / 2} ${tall ? 7 : 12} ${pw} 0" stroke="${C.honey}" stroke-width="${tall ? 3 : 4}" fill="none"/>` + T(px + pw / 2, py + ph * .74, 'TaiLieu', tall ? 20 : 30, `text-anchor="middle" fill="#fff" font-family="Cochin,Baskerville,Georgia,serif"`);
    const POCKET = s; s = '';
  const wy = g.fy, wh = g.wall, wall = `M${x0} ${wy}H${x1}v${wh - r}q0 ${r}-${r} ${r}H${x0 + r}q-${r} 0-${r}-${r}Z`;
  s += `<path d="${wall}" fill="${C.honey}"/><path d="${wall}" fill="url(#${u}w)"/><path d="M${x0} ${wy + 1.5}H${x1}" stroke="#fff" stroke-width="3" stroke-opacity=".75"/><path d="M${x0 + 8} ${wy + 10}H${x1 - 8}M${x0 + r} ${wy + wh - 8}H${x1 - r}" stroke="${C.choc}" stroke-opacity=".5" stroke-dasharray="6 4"/>`;
  s += `<path d="M${x0} ${wy + wh - c}v${c - r}q0 ${r} ${r} ${r}h${c - r}q0-${c}-${c}-${c}Z" fill="${C.choc}"/><path d="M${x1} ${wy + wh - c}v${c - r}q0 ${r}-${r} ${r}h-${c - r}q0-${c} ${c}-${c}Z" fill="${C.choc}"/>`;
  const cl = tall ? [18, 22] : [30, 38]; s += [.14, .9].map(p => { const x = x0 + (x1 - x0) * p; return `<g filter="url(#${u}s)"><rect x="${x - cl[0] / 2}" y="${wy - 4}" width="${cl[0]}" height="${cl[1]}" rx="4" fill="${C.moss}"/><rect x="${x - cl[0] / 2}" y="${wy - 4}" width="${cl[0]}" height="${cl[1]}" rx="4" fill="url(#${u}m)"/></g><circle cx="${x}" cy="${wy + cl[1] * .55}" r="${tall ? 2.5 : 4}" fill="${C.choc}"/>` }).join('');
  const hw = tall ? 78 : 136, hy = wy + wh * .36, hd = tall ? 18 : 30, sw = tall ? 8 : 13; s += `<g filter="url(#${u}s)" fill="none"><path d="M${g.hx - hw / 2} ${hy}q4 ${hd} 22 ${hd}h${hw - 44}q18 0 22-${hd}" stroke="${C.choc}" stroke-width="${sw}" stroke-linecap="round"/></g><path d="M${g.hx - hw / 2 + 20} ${hy + hd - sw * .22}h${hw - 40}" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
  const [tx, ty, tw, th] = g.tag, z = tall ? 14 : 20; s += `<path d="M${g.hx + hw / 2 - 12} ${hy + hd * .7}Q${tx - 6} ${ty + th * .9} ${tx + 11} ${ty + th / 2}" stroke="${C.moss}" stroke-width="${tall ? 2 : 3}" fill="none"/><g filter="url(#${u}s)"><path d="M${tx + 14} ${ty}H${tx + tw - 5}q5 0 5 5v${th - 10}q0 5-5 5H${tx + 14}L${tx} ${ty + th * .72}V${ty + th * .28}Z" fill="${C.cream}"/></g><circle cx="${tx + 11}" cy="${ty + th / 2}" r="${tall ? 3 : 4.5}" fill="${C.choc}"/>` + T(tx + 21, ty + th * .43, 'ThucHanh_', z) + T(tx + 21, ty + th * .82, 'Nguyễn Thị Yến', z);
    const WALL = s; s = '';
  const [bx, y, bw, bh] = g.bin, ry = bw * .11, t = bw * .13; s += `<ellipse cx="${bx + bw / 2 + 6}" cy="${y + bh}" rx="${bw * .46}" ry="${ry * .8}" fill="${C.choc}" opacity=".45" filter="url(#${u}b)"/><ellipse cx="${bx + bw / 2}" cy="${y}" rx="${bw / 2}" ry="${ry}" fill="${C.choc}"/>`;
    const BIN = s; s = '';
  const body = `M${bx} ${y}A${bw / 2} ${ry} 0 0 0 ${bx + bw} ${y}L${bx + bw - t} ${y + bh - 6}Q${bx + bw / 2} ${y + bh + ry} ${bx + t} ${y + bh - 6}Z`; s += `<clipPath id="${u}c"><path d="${body}"/></clipPath><path d="${body}" fill="${C.honey}"/><g clip-path="url(#${u}c)">`;
  const n = 15, m = tall ? 13 : 16, ch = (bh + ry) / m; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) if ((i + j) % 2) { const a = p => bx + t * (p / m) + (bw - 2 * t * (p / m)) * (i / n), w = bw / n, cy = p => y + p * ch + ry * (1 - (2 * (i + .5) / n - 1) ** 2); s += `<rect x="${a(j)}" y="${cy(j) + 1}" width="${w}" height="${ch - 1}" rx="2" fill="${C.choc}" opacity=".26"/>` }
  s += `</g><path d="${body}" fill="url(#${u}w)"/><path d="M${bx} ${y}A${bw / 2} ${ry} 0 0 0 ${bx + bw} ${y}" fill="none" stroke="${C.moss}" stroke-width="${tall ? 6 : 9}" stroke-linecap="round"/><path d="M${bx} ${y - 2}A${bw / 2} ${ry} 0 0 0 ${bx + bw} ${y - 2}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
  const lw2 = tall ? 74 : 108, lh2 = tall ? 24 : 34, lyy = y + bh * .5; s += `<g filter="url(#${u}s)"><rect x="${bx + bw / 2 - lw2 / 2}" y="${lyy}" width="${lw2}" height="${lh2}" rx="3" fill="${C.cream}"/></g>` + T(bx + bw / 2, lyy + lh2 * .7, 'Thùng rác', tall ? 15 : 21, 'text-anchor="middle"');
    const BINF = s; s = '';
  const [ax, ay, aw, ah] = g.list, row = tall ? 30 : 30; s += `<g filter="url(#${u}s)"><rect x="${ax}" y="${ay}" width="${aw}" height="${ah}" rx="4" fill="${C.cream}"/><rect x="${ax}" y="${ay}" width="${aw}" height="${ah}" rx="4" fill="url(#${u}p)"/></g>` + T(ax + (tall ? 12 : 18), ay + (tall ? 24 : 34), '06/10/2026', tall ? 16 : 21, 'font-style="italic"') + `<path d="M${ax + 12} ${ay + (tall ? 32 : 44)}h${aw - 24}" stroke="${C.choc}" stroke-width="1.5"/>`;
  VIEC.forEach((v, i) => { const col = tall && i > 3 ? 1 : 0, X = ax + (tall ? 12 + col * 94 : 18), Y = ay + (tall ? 54 + (i - col * 4) * row : 70 + i * row), z = tall ? 11 : 15; s += `<rect x="${X}" y="${Y - z + 1}" width="${z}" height="${z}" rx="2" fill="#fff" stroke="${C.choc}" stroke-opacity=".7"/>` + T(X + z + (tall ? 7 : 12), Y, v, tall ? 15 : 21) ; ticks += `<path class="v1-tick" pathLength="1" stroke-dasharray="1 1" d="M${X + z * .15} ${Y - z * .4}l${z * .32} ${z * .36} ${z * .75}-${z * 1.05}" stroke="${C.moss}" stroke-width="${tall ? 2.5 : 3.5}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` });
    const LIST = s;
  const lg = (id, a, stops) => `<linearGradient id="${u}${id}" ${a}>${stops.map(([o, c, p]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${p}"/>`).join('')}</linearGradient>`, D = 'x1="0" y1="0" x2="1" y2="1"', V = 'x1="0" y1="0" x2="0" y2="1"', c0 = C.choc;
    const DEFS = `${lg('l', D, [[0, '#fff', .45], [.4, c0, .1], [1, c0, .42]])}${lg('w', V, [[0, '#fff', .3], [.35, c0, .06], [1, c0, .36]])}${lg('i', V, [[0, c0, .38], [.12, c0, .06], [.6, '#fff', .12], [1, c0, .26]])}${lg('t', V, [[0, c0, .5], [.5, c0, .2], [1, c0, .3]])}${lg('m', D, [[0, '#fff', .28], [.5, '#fff', 0], [1, c0, .3]])}${lg('p', D, [[0, '#fff', .6], [.55, '#fff', 0], [1, c0, .1]])}
  <pattern id="${u}k" width="${tall ? 16 : 26}" height="10" patternUnits="userSpaceOnUse"><rect width="${tall ? 6 : 10}" height="10" fill="${C.cream}" opacity=".5"/></pattern>
  <filter id="${u}s" x="-20%" y="-20%" width="150%" height="160%"><feDropShadow dx="${tall ? 2 : 4}" dy="${tall ? 3 : 6}" stdDeviation="${tall ? 2.5 : 4}" flood-color="${c0}" flood-opacity=".42"/></filter><filter id="${u}b" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="${tall ? 6 : 11}"/></filter></defs>`;
    const svg = (h, z, c = '') => `<svg class="${c}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="z-index:${z}">${h}</svg>`, card = (c, [w, h], inner) => `<div class="v1-m ${c}" style="width:${w}px;height:${h}px"><svg width="${w}" height="${h}">${inner}</svg></div>`;
    const cx = lx + b, cy = ly + b, cw = lw - 2 * b, ch2 = lh - b, D2 = dir(0, 0), [dw, dh] = g.dir;
    host.innerHTML = `<div class="d4-s v1-s" style="width:${W}px;height:${H}px"><svg width="0" height="0"><defs>${DEFS}</svg>` + svg(LID, 0) + svg(LIST, 1) + svg(ticks, 2, 'v1-ticks')
      + `<div class="v1-lin" style="left:${cx}px;top:${cy}px;width:${cw}px;height:${ch2}px"><svg class="v1-pocket" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="left:${-cx}px;top:${-cy}px">${POCKET}</svg></div>`
      + card('v1-main', g.note, note(0, 0, 'GhiChu.txt')) + card('v1-copy', g.note, note(0, 0, 'GhiChuQuanTrong.txt')) + card('v1-dir', g.dir, D2)
      + Array.from({ length: STRIPS }, (_, i) => `<div class="v1-m v1-strip" style="width:${dw}px;height:${dh}px;transform-origin:${(i + .5) / STRIPS * 100}% 50%;clip-path:inset(0 ${100 - (i + 1) * 100 / STRIPS}% 0 ${i * 100 / STRIPS}%)"><svg width="${dw}" height="${dh}">${D2.replace(/ filter="[^"]*"/, '')}</svg></div>`).join('')
      + svg(WALL, 6) + svg(BIN, 8) + svg(BINF, 10) + '</div>';
    const q1 = c => host.querySelector(c), lip = py - g.note[1], [mx, my] = g.main, e = bw * .84 / g.note[0], bin = [bx + bw * .08, y - g.note[1] * e * .62, e];
    G = { g, tall, wy, lip, dlip: py - dh, ph: ly + lh - py + 10,
      // copy: out of the tray, round the word TaiLieu, over the pocket's edge, down into it
      copy: way(tall ? [[mx, my, 1], [18, 176, .78], [18, 60, .78], [g.nx, lip - 4, 1], [g.nx, g.ny, 1]] : [[mx, my, 1], [88, 236, 1], [84, 90, 1], [g.nx, lip - 4, 1], [g.nx, g.ny, 1]]),
      // to the basket: up out of the pocket, past the lid, down beside the list, in from above
      drop: way(tall ? [[g.nx, g.ny, 1], [g.nx, lip - 4, 1], [150, 22, .6], [316, 60, .31], [316, 330, .31], [270, 345, .5], [bin[0], 350, e], bin] : [[g.nx, g.ny, 1], [g.nx, lip - 8, 1], [330, 4, .8], [628, 50, e], [628, 262, e], [690, 284, e], [bin[0], 285, e], bin]) };
    E = { main: q1('.v1-main'), name: q1('.v1-main text'), copy: q1('.v1-copy'), dir: q1('.v1-dir'), pocket: q1('.v1-pocket'), strips: [...host.querySelectorAll('.v1-strip')], ticks: [...host.querySelectorAll('.v1-tick')] };
    return [W, H];
  }
  const put = (e, on, x, y, s = 1, r = 0, z = '') => { e.style.visibility = on ? 'visible' : 'hidden'; if (!on) return; e.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`; if (z !== '') e.style.zIndex = z };
  const hide = (e, y, h) => { const c = Math.max(0, y + h - (G.wy + G.g.wall - 8)); e.style.clipPath = c ? `inset(-20px -20px ${c.toFixed(1)}px -20px)` : '' };   // what would stick out under the suitcase
  // times below are written for 7 seconds; PACE stretches the whole scene evenly (user, 30 Dec: a little slower)
  // On the Bài 1 page (data-step) each job is played alone, so the parts that overlap here are laid end to end:
  // PART[i] = where job i lies in the times below. J(i) = the clock of job i; on Dự án all jobs share one clock.
  const hand = host.hasAttribute('data-step'), PACE = hand ? 1.6 : 9 / 7, PART = [[0, .9], [.9, 1.4], [1.4, 2.95], [2.45, 3.8], [3.8, 4.92], [4.75, 5.72], [5.6, 7]];
  const FROM = PART.reduce((a, [x, y]) => [...a, a[a.length - 1] + y - x], [0]), TICK = hand ? PART.map(p => p[1] - .22) : DONE;
  function draw(sec) {
    const t = sec / PACE, J = i => hand ? Math.min(PART[i][1], Math.max(PART[i][0], PART[i][0] + t - FROM[i])) : t;
    const { g, wy, lip, dlip } = G, [mx, my] = g.main;
    // 1 Tạo: the note comes up from inside the case.  2 Đổi tên: the name is typed longer, letter by letter
    const a = out(at(J(0), .15, .6)); { const y = wy + 8 + (my - wy - 8) * a; put(E.main, J(0) > .15, mx, y, 1, 0, 4); hide(E.main, y, g.note[1]) }
    const nm = 'GhiChu' + 'QuanTrong'.slice(0, Math.round(9 * at(J(1), .9, .45))) + '.txt'; if (E.name.textContent !== nm) E.name.textContent = nm;
    // the pocket is drawn up out of the fold of the lid
    E.pocket.style.transform = `translateY(${((1 - out(at(J(2), 1.4, .6))) * G.ph).toFixed(2)}px)`;
    // 3 Sao chép, 5 Xoá, 7 Khôi phục: one and the same copy
    const c = at(J(2), 1.95, .95), d = at(J(4), 3.8, 1.1), r = at(J(6), 5.6, 1.15); let p, s, z, rot = 0;
    if (!d) { p = soft(c); s = G.copy.pos(p); z = p >= G.copy.share[3] ? 2 : 5; rot = -3 * Math.sin(Math.PI * p) }
    else { p = r > 0 ? 1 - soft(r) : soft(d); s = G.drop.pos(p); z = p <= G.drop.share[1] ? 2 : 9; rot = -3 * p }
    put(E.copy, J(2) >= 1.95, ...s, rot, z);
    // 4 Di chuyển: up in the tray, then over the edge into the pocket; nothing stays behind
    const up = out(at(J(3), 2.45, .5)), m = at(J(3), 2.98, .8), h = soft(clamp(m / .72)), k = soft(clamp((m - .72) / .28)), hx = soft(clamp((m - .5) / .3)), [ax, ay] = g.tdir, dy = g.ny + (G.tall ? 6 : 10), top = dlip - 4;
    let fx = ax + (g.dx - ax) * hx, fy = m ? ay + (top - ay) * h + (dy - top) * k : wy + 8 + (ay - wy - 8) * up;
    hide(E.dir, fy, g.dir[1]);
    // 6 Xoá hẳn: lifted out, falls apart into strips that fade; it never goes near the basket
    const l = soft(at(J(5), 4.75, .3)); fy += (top - fy) * l; const gone = J(5) > 5.05;
    put(E.dir, J(3) > 2.45 && !gone, fx, fy, 1, 0, m >= .72 ? 2 : 5);
    E.strips.forEach((e, i) => { const q = at(J(5), 5.05 + i * .02, .5), v = i - (STRIPS - 1) / 2; put(e, gone && q < 1, fx + v * 5 * out(q), fy - (16 + (i * 37 % 11)) * out(q), 1, v * 2.4 * q, 5); e.style.opacity = (1 - q * q).toFixed(3) });
    E.ticks.forEach((e, i) => { const q = soft(at(J(i), TICK[i], .22)); e.style.strokeDashoffset = 1 - q; e.style.visibility = q ? 'visible' : 'hidden' });
  }
  window.canhBai1 = canh({ host, go: document.querySelector('#bai-1 .d4-go'), END: (hand ? FROM[7] : 7) * PACE, build, draw });
  window.canhBai1.step = (i, whole) => whole ? canhBai1.to(FROM[7] * PACE, FROM[7] * PACE) : canhBai1.to(FROM[i] * PACE, FROM[i + 1] * PACE);
})();
