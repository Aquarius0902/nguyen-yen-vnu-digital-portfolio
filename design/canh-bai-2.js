// Dự án, Bài 2: an antique writing desk. Drawers = the three search strings, ruler and lens = the five criteria, shelves = ranks A, B, C.
// draw(seconds) shows any moment. Facts: Bài 2 report. Approved still: approved/phac-canh-bai-2-*.png
// Only numbers and kinds: six of the ten titles were not found as cited (STATUS.md). Which drawer gives which source is our staging.
(() => {
  const host = document.querySelector('#bai-2 .d4-stage'); if (!host || !window.canh) return;
  const NGUON = [...Array(5).fill(['Bài báo', 'A']), ...Array(2).fill(['Sách', 'A']), ...Array(2).fill(['Báo cáo', 'B']), ['Trang tin', 'C']];
  const C = { cream: '#FAF6EE', choc: '#3E312B', moss: '#6F805A', honey: '#F2E3C6', rose: '#E8C5C5' }, u = 'w2', FROM = [0, 0, 0, 1, 1, 1, 1, 2, 2, 2];
  const clamp = x => Math.min(1, Math.max(0, x)), at = (t, a, d) => clamp((t - a) / d), soft = p => p * p * (3 - 2 * p), out = p => 1 - (1 - p) ** 3, mix = (a, b, p) => a.map((v, i) => v + (b[i] - v) * p);
  const LEAVE = NGUON.map((_, i) => 5.05 + i * .33), LAST = LEAVE[9]; // when each source goes from the lens to its shelf
  host.setAttribute('role', 'img'); host.setAttribute('aria-label', 'Bàn viết cổ có ba ngăn kéo mang ba câu tìm. Mười nguồn ra khỏi ngăn kéo, được soi theo năm tiêu chí rồi lên kệ: năm bài báo và hai cuốn sách ở bậc A, hai báo cáo ở bậc B, một trang tin ở bậc C.');
  let G, E; const S = host.hasAttribute('data-step') && { src: Array(10).fill(0), dr: [0, 0, 0], lens: 0, one: -1, box: -1 }; // the exercise page: one source under the lens, one drawer forward
  function build(tall) {
    const W = tall ? 360 : 1000, H = tall ? 566 : 586, f = tall ? 14 : 19;
    const HEAD = 'font-family="Cochin,Baskerville,Georgia,serif"';
    const op = s => `<tspan fill="${C.moss}" font-weight="700">${s}</tspan>`, S3 = tall
      ? [[`"Artificial Intelligence" ${op('AND')}`, '"Hospitality Management"', `${op('AND')} "Guest Experience"`], [`"Automation" ${op('AND')}`, `"Hotel Operations" ${op('filetype:')}pdf`], [`${op('site:')}.edu ${op('OR')} ${op('site:')}.org`, '"Artificial Intelligence in Hotels"']]
      : [[`"Artificial Intelligence" ${op('AND')}`, `"Hospitality Management"`, `${op('AND')} "Guest Experience"`], [`"Automation" ${op('AND')}`, '"Hotel Operations"', `${op('filetype:')}pdf`], [`${op('site:')}.edu ${op('OR')} ${op('site:')}.org`, '"Artificial Intelligence', 'in Hotels"']];
    // hut: x, y, w, bottom | rows: item tops | lips: [y, h] | item size | desk: back y, front y, front x
    const g = tall ? { hut: [22, 34, 316, 252], sp: 8, it: [66, 52], rows: [46, 106, 182], lips: [[98, 5], [158, 20], [234, 20]], div: 206, desk: [254, 322, 4, 356], dr: [322, 536], date: [116, 4, 128, 28] }
      : { hut: [112, 42, 776, 312], sp: 18, it: [84, 92], rows: [66, 66, 194], lips: [[158, 26], [158, 26], [286, 26]], div: 566, desk: [312, 404, 62, 938], dr: [404, 552], date: [404, 6, 192, 38] };
    const [hx, hy, hw, hb] = g.hut, [iw, ih] = g.it, T = (x, y, s, z = f, o = '') => `<text x="${x}" y="${y}" font-size="${z}" ${o}>${s}</text>`, mid = 'text-anchor="middle"';
    const box = (x, y, w, h, r, c, grad = 'l', o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${o}/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#${u}${grad})"/>`;
    const place = i => { // shelf place of source i
      const gp = tall ? 7 : 11, run = (n, j, a, b) => a + (b - a - n * iw - (n - 1) * gp) / 2 + j * (iw + gp), L = hx + g.sp, R = hx + hw - g.sp;
      if (i < 7) return tall ? (i < 4 ? [run(4, i, L, R), g.rows[0]] : [run(3, i - 4, L, R), g.rows[1]]) : [run(7, i, L, R), g.rows[0]];
      return i < 9 ? [run(2, i - 7, L, g.div), g.rows[2]] : [run(1, 0, g.div + 6, R), g.rows[2]];
    };
    const item = (i, x, y, s = 1) => { const [kind] = NGUON[i], b = kind === 'Sách', c = { 'Bài báo': '#fff', Sách: C.moss, 'Báo cáo': C.honey, 'Trang tin': C.rose }[kind], ink = b ? '#fff' : C.choc, q = tall ? 10 : 15; let o = '';
      if (kind === 'Bài báo') { const p = `M0 0h${iw - q}l${q} ${q}v${ih - q}H0Z`; o = `<path d="${p}" fill="${c}"/><path d="${p}" fill="url(#${u}p)"/><path d="M${iw - q} 0v${q}h${q}Z" fill="${C.honey}"/>` }
      else { o = box(0, 0, iw, ih, b ? 4 : 2, c, b ? 'm' : 'p'); if (b) o += `<path d="M${iw * .11} 0v${ih}" stroke="${C.choc}" stroke-opacity=".5" stroke-width="2"/><path d="M${iw * .11 + 2} 0v${ih}" stroke="#fff" stroke-opacity=".35"/><path d="M4 ${ih - 3}H${iw - 1}" stroke="${C.cream}" stroke-width="3"/>`;
        if (kind === 'Báo cáo') o += `<path d="M${iw * .32} -3v${ih * .1}M${iw * .68} -3v${ih * .1}" stroke="${C.choc}" stroke-width="${tall ? 2.5 : 4}" stroke-linecap="round"/>`; if (kind === 'Trang tin') o += `<path d="M0 2q0-2 2-2H${iw - 2}q2 0 2 2v${ih * .11}H0Z" fill="${C.choc}"/>` }
      return `<g transform="translate(${x} ${y}) scale(${s})"><g filter="url(#${u}s)">${o}</g>` + T(iw * (b ? .54 : .5), ih * .55, i + 1, tall ? 24 : 38, `${mid} ${HEAD} fill="${ink}"`) + T(iw * (b ? .54 : .5), ih * .85, kind, f, `${mid} fill="${ink}"`) + '</g>' };
    const plate = (x, y, w, h, t, z) => `<g filter="url(#${u}t)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C.cream}"/></g>` + T(x + w / 2, y + h * .74, t, z, mid);
    const R = C.rose; let s = `<ellipse cx="${W / 2}" cy="${H - (tall ? 16 : 20)}" rx="${W * .46}" ry="${tall ? 8 : 14}" fill="${C.choc}" opacity=".4" filter="url(#${u}b)"/>`;
    // feet
    s += [[g.desk[2] + (tall ? 16 : 40), 1], [g.desk[3] - (tall ? 16 : 40), -1]].map(([x, d]) => { const y = g.dr[1] - 4, h = tall ? 20 : 26, w = tall ? 13 : 22; return `<path d="M${x - w} ${y}h${2 * w}q${-w * .5} ${h * .4} ${-w * .7} ${h}h${-w * .6}q${-w * .2} ${-h * .6} ${-w * .7} ${-h}Z" fill="${C.choc}"/>` }).join('');
    // hutch: crown, case, back wall, shelves
    const cw = hw * .5, cx = hx + hw / 2, ch = tall ? 30 : 38; s += `<path d="M${cx - cw / 2} ${hy + 6}q${cw * .12} 0 ${cw * .2}-${ch * .6}q${cw * .08}-${ch * .45} ${cw * .3}-${ch * .45}t${cw * .3} ${ch * .45}q${cw * .08} ${ch * .6} ${cw * .2} ${ch * .6}Z" fill="${R}"/><path d="M${cx - cw / 2} ${hy + 6}q${cw * .12} 0 ${cw * .2}-${ch * .6}q${cw * .08}-${ch * .45} ${cw * .3}-${ch * .45}t${cw * .3} ${ch * .45}q${cw * .08} ${ch * .6} ${cw * .2} ${ch * .6}Z" fill="url(#${u}l)"/>`;
    s += box(hx, hy, hw, hb - hy, tall ? 6 : 10, R) + box(hx - (tall ? 6 : 12), hy - 4, hw + (tall ? 12 : 24), tall ? 9 : 14, 4, R, 'e', `filter="url(#${u}t)"`);
    const ix = hx + g.sp, inw = hw - 2 * g.sp, top = hy + (tall ? 6 : 11); s += box(ix, top, inw, hb - top, 2, C.honey, 'i') + Array.from({ length: Math.floor(inw / (tall ? 22 : 40)) }, (_, i) => `<path d="M${ix + (i + 1) * (tall ? 22 : 40)} ${top}V${hb}" stroke="${C.choc}" stroke-opacity=".09"/>`).join('');
    s += (tall ? g.lips : g.lips.slice(1)).map(([y, h]) => `<rect x="${ix}" y="${y + h}" width="${inw}" height="${tall ? 9 : 16}" fill="url(#${u}d)"/>`).join('');
    s += box(g.div, g.lips[1][0], tall ? 6 : 10, g.lips[2][0] - g.lips[1][0], 0, R, 'e');
    const HUT = s; s = '';
    s += (tall ? g.lips : g.lips.slice(1)).map(([y, h]) => box(ix - 2, y, inw + 4, h, 2, R, 'e', `filter="url(#${u}t)"`)).join('');
    const pw = tall ? [84, 62, 104] : [130, 90, 160], ph = tall ? 17 : 23, lz = tall ? 14 : 19, pl = (x, li, w, t) => plate(x - w / 2, g.lips[li][0] + (g.lips[li][1] - ph) / 2, w, ph, t, lz);
    s += pl(W / 2, 1, pw[0], 'A, rất cao') + pl((ix + g.div) / 2, 2, pw[1], 'B, cao') + pl((g.div + ix + inw) / 2 + 3, 2, pw[2], 'C, trung bình') + plate(...g.date, 'Tháng 10/2026', tall ? 16 : 23);
    // desktop
    const [y0, y1, x0, x1] = g.desk, e = tall ? 9 : 14, dt = `M${hx - (tall ? 8 : 16)} ${y0}H${hx + hw + (tall ? 8 : 16)}L${x1} ${y1 - e}H${x0}Z`; s += `<path d="${dt}" fill="${R}"/><path d="${dt}" fill="url(#${u}k)"/>`;
    const LIPS = s; s = '';
    // drawers
    const [d0, d1] = g.dr, bx = x0 + (tall ? 8 : 20), bw = x1 - x0 - 2 * (tall ? 8 : 20); s += box(bx, d0 - 4, bw, d1 - d0, tall ? 5 : 8, R, 'w');
    const n = 3, pd = tall ? 8 : 16, dw = tall ? bw - 2 * pd : (bw - 4 * pd) / 3, dh = tall ? (d1 - d0 - 4 * pd) / 3 : d1 - d0 - 2 * pd - 4; const fronts = [];
    for (let i = 0; i < n; i++) { const X = tall ? bx + pd : bx + pd + i * (dw + pd), Y = tall ? d0 + pd - 2 + i * (dh + pd - 1) : d0 + pd - 2, o = 0; let fr = '';
      s += `<rect x="${X}" y="${Y}" width="${dw}" height="${dh}" rx="3" fill="${C.choc}"/>`; const q = 0;
      fr += box(X - q, Y + o, dw + 2 * q, dh, 5, R, 'p', `filter="url(#${u}t)"`) + `<rect x="${X - q + 5}" y="${Y + o + 5}" width="${dw + 2 * q - 10}" height="${dh - 10}" rx="3" fill="none" stroke="${C.choc}" stroke-opacity=".28"/>`;
      const lh = tall ? 50 : 70, lw = tall ? dw - 44 : dw - 24, lx = tall ? X + 12 : X + 12, ly = Y + o + (tall ? (dh - lh) / 2 : 10), lp = tall ? 15 : 21, z = tall ? 13 : 18;
      fr += `<g filter="url(#${u}t)"><rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" rx="2" fill="${C.cream}"/></g><rect x="${lx - 1}" y="${ly - 1}" width="${lw + 2}" height="${lh + 2}" rx="3" fill="none" stroke="${C.moss}" stroke-width="${tall ? 2 : 3}"/>` + S3[i].map((t, j) => T(lx + (tall ? 7 : lw / 2), ly + (tall ? 29.5 - (S3[i].length - 1) * lp / 2 : 20) + j * lp, t, z, tall ? '' : mid)).join('');
      const kx = tall ? X + dw - 16 : X + dw / 2, ky = tall ? Y + o + dh / 2 : Y + o + dh - 15, kr = tall ? 8 : 10; fr += `<g filter="url(#${u}t)"><circle cx="${kx}" cy="${ky}" r="${kr}" fill="${C.moss}"/></g><circle cx="${kx}" cy="${ky}" r="${kr}" fill="url(#${u}g)"/>`;  fronts.push([X, Y, dw, dh, fr]); }
    const DRAW = s; s = box(x0 - 2, y1 - e, x1 - x0 + 4, e, 4, R, 'e', `filter="url(#${u}t)"`);
    const EDGE = s; s = '';
    const M = ['Tác giả', 'Cơ quan xuất bản', 'Phương pháp', 'Cập nhật', 'Trích dẫn'], rows = tall ? [[0, 1], [2, 3, 4]] : [[0, 1, 2, 3, 4]], z = tall ? 14 : 20, rw = tall ? 238 : 620, rh = tall ? 21 : 46, rx = tall ? 20 : 122, ry = tall ? y0 + 9 : y0 + 18, len = [tall ? 54 : 84, tall ? 118 : 172, tall ? 90 : 126, tall ? 68 : 100, tall ? 72 : 100];
    s += `<g filter="url(#${u}s)">${box(rx, ry, rw, rh * rows.length, 3, C.honey, 'p')}</g>`; rows.forEach((r, j) => { const sum = r.reduce((a, i) => a + len[i], 0); let x = rx; r.forEach((i, m) => { const w = len[i] / sum * rw; if (m) s += `<path d="M${x} ${ry + j * rh}v${rh}" stroke="${C.choc}" stroke-width="1.5"/>`; s += `<rect class="w2-lit" x="${x + 1}" y="${ry + j * rh + 1}" width="${w - 2}" height="${rh - 2}" fill="${C.moss}" opacity="0"/>` + T(x + w / 2, ry + j * rh + rh * (tall ? .72 : .78), M[i], z, mid); x += w }); if (j) s += `<path d="M${rx} ${ry + rh}h${rw}" stroke="${C.choc}" stroke-opacity=".5"/>` });
    if (!tall) s += `<path d="${Array.from({ length: 61 }, (_, i) => `M${rx + 5 + i * 10.16} ${ry}v${i % 5 ? 5 : 9}`).join('')}" stroke="${C.choc}" stroke-opacity=".6"/>`;
    const RULER = s;
    const lens = (x, y, r, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><g filter="url(#${u}s)"><path d="M${r + 2} 0h${r * .35}" stroke="${C.moss}" stroke-width="${r * .22}"/><path d="M${r * 1.4} 0h${r * 1.25}" stroke="${C.choc}" stroke-width="${r * .34}" stroke-linecap="round"/><circle r="${r}" fill="none" stroke="${C.moss}" stroke-width="${r * .2}"/></g><circle r="${r * .9}" fill="#fff" fill-opacity=".22"/><circle r="${r}" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.5"/><path d="M${-r * .62} ${-r * .25}A${r * .68} ${r * .68} 0 0 1 ${-r * .05} ${-r * .66}" transform="rotate(${-a})" stroke="#fff" stroke-width="${r * .11}" fill="none" stroke-linecap="round"/></g>`;
    const lg = (id, a, st) => `<linearGradient id="${u}${id}" ${a}>${st.map(([o, c, p]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${p}"/>`).join('')}</linearGradient>`, D = 'x1="0" y1="0" x2="1" y2="1"', V = 'x1="0" y1="0" x2="0" y2="1"', c0 = C.choc;
    const DEFS = `${lg('l', D, [[0, '#fff', .5], [.45, c0, .04], [1, c0, .34]])}${lg('w', V, [[0, c0, .3], [.2, c0, .1], [1, c0, .3]])}${lg('e', V, [[0, '#fff', .55], [.4, c0, .02], [1, c0, .3]])}${lg('i', V, [[0, c0, .4], [.14, c0, .1], [1, c0, .16]])}${lg('d', V, [[0, c0, .36], [1, c0, 0]])}${lg('k', V, [[0, c0, .36], [.3, c0, .1], [1, '#fff', .3]])}${lg('m', D, [[0, '#fff', .28], [.5, '#fff', 0], [1, c0, .3]])}${lg('p', D, [[0, '#fff', .55], [.55, '#fff', 0], [1, c0, .12]])}
  <radialGradient id="${u}g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="${c0}" stop-opacity=".45"/></radialGradient>
  <filter id="${u}s" x="-25%" y="-25%" width="160%" height="170%"><feDropShadow dx="${tall ? 2 : 4}" dy="${tall ? 2 : 5}" stdDeviation="${tall ? 2 : 3.5}" flood-color="${c0}" flood-opacity=".42"/></filter><filter id="${u}t" x="-20%" y="-60%" width="140%" height="260%"><feDropShadow dx="${tall ? 1 : 1.5}" dy="${tall ? 1.5 : 2.5}" stdDeviation="${tall ? 1.2 : 2}" flood-color="${c0}" flood-opacity=".4"/></filter><filter id="${u}b" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="${tall ? 6 : 10}"/></filter>`;
    const svg = (h, z) => `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="z-index:${z}">${h}</svg>`, lr = tall ? 31 : 52;
    host.innerHTML = `<div class="d4-s v1-s" style="width:${W}px;height:${H}px"><svg width="0" height="0"><defs>${DEFS}</defs></svg>` + svg(HUT, 0) + svg(LIPS, 4) + svg(DRAW, 5) + svg(EDGE, 6)
      + fronts.map(([X, Y, w, h, d], j) => `<div class="w2-front" style="left:${X}px;top:${Y}px;width:${w}px;height:${h}px;z-index:${8 + 2 * j}"><svg width="${w}" height="${h}" viewBox="${X} ${Y} ${w} ${h}">${d}</svg></div>`).join('')
      + `<div class="w2-clip" style="top:${y0}px;width:${W}px;height:${H - y0}px;z-index:14"><svg class="w2-ruler" viewBox="0 ${y0} ${W} ${H - y0}" width="${W}" height="${H - y0}">${RULER}</svg></div>`
      + NGUON.map((_, i) => `<div class="v1-m w2-src" style="width:${iw}px;height:${ih}px"><svg width="${iw}" height="${ih}">${item(i, 0, 0)}</svg></div>`).join('')
      + `<div class="w2-lens" style="width:${W}px;height:${H}px;z-index:60"><div class="v1-m w2-glass"><svg width="1" height="1">${lens(0, 0, lr, 0)}</svg></div></div></div>`;
    // everything below is told by centres [x, y, scale]
    const c = ([x, y], q = 1) => [x + iw * q / 2, y + ih * q / 2, q], shelf = NGUON.map((_, i) => c(place(i))), pile = tall ? [300, y0 + 35, .8] : [858, y0 + 44, .86], open = tall ? 9 : 20;
    const born = NGUON.map((_, i) => { const [X, Y, w] = fronts[FROM[i]]; return tall ? [331, Y + open + 6 + ih * .33, .66] : [Math.min(X + w - 40, Math.max(X + 40, 106 + i * 79.5 + iw * .42)), Y + open + 8 + ih * .42, .84] });
    G = { tall, y0, iw, ih, open, pile, born, shelf, lr,
      loose: NGUON.map((_, i) => tall ? pile : c([106 + i * 79.5, y0 + 4 + (i % 2) * 6], .84)),
      // to the shelf: up beside the plates, in at the row's own height, then left along the empty part of the row
      up: shelf.map(([x, y]) => canh.way(tall ? [pile, [342, y0 + 8, .5], [342, y + 26, .5], [330, y - 2, .58], [x + 8, y - 3, 1], [x, y, 1]] : [pile, [860, y0 - 20, .84], [860, y + 40, .84], [Math.max(x + 14, 800), y - 5, .94], [x + 10, y - 5, 1], [x, y, 1]])),
      rest: tall ? [284, y0 + 26, 17 / lr, 14] : [796, y0 + 38, 29 / lr, 10], look: [pile[0], pile[1], 1, tall ? 50 : -48] };
    const all = q => [...host.querySelectorAll(q)]; E = { fronts: all('.w2-front'), src: all('.w2-src'), ruler: all('.w2-ruler')[0], lit: all('.w2-lit'), glass: all('.w2-glass')[0], lens: all('.w2-lens')[0] };
    return [W, H];
  }
  function draw(t) {
    const { tall, y0, iw, ih, open, pile, born, loose, shelf, up, rest, look } = G, N = NGUON.length;
    // the drawers come forward one after another, and go back once the sources lie on the desk
    E.fronts.forEach((e, j) => { const o = soft(at(t, .2 + j * .14, .55)) * (1 - soft(at(t, 2.3 + j * .1, .6))); e.style.transform = `translateY(${(o * open).toFixed(2)}px) scale(${(1 + .03 * o).toFixed(4)})` });
    const gone = LEAVE.map(a => soft(at(t, a, .3)));
    E.src.forEach((e, i) => {
      const a = .65 + (tall ? N - 1 - i : i) * (tall ? .22 : .08), on = t > a, b = soft(at(t, a, tall ? .75 : .65)), g = tall ? 1 : soft(at(t, 2.15 + (N - 1 - i) * .065, .6)), l = at(t, LEAVE[i], .8);
      const above = gone.slice(0, i).reduce((x, v) => x + 1 - v, 0), n = Math.min(5, above), P = [pile[0] + n * (tall ? 1.6 : 2.4), pile[1] + n * (tall ? 1.5 : 2.2), pile[2]];
      let q, z, r = 0;
      if (l > 0) { q = up[i].pos(soft(l)); z = l > .98 ? 3 : 40; r = -4 * Math.sin(Math.PI * l) }
      else if (tall) { const v = soft(clamp((b - .72) / .28)); q = [born[i][0] + (P[0] - born[i][0]) * v, born[i][1] + (P[1] - born[i][1]) * b, born[i][2] + (P[2] - born[i][2]) * v]; z = b < .6 ? 7 + 2 * FROM[i] : 30 - i }
      else { q = g ? mix(loose[i], P, g) : mix(born[i], loose[i], b); z = g ? 30 - i : b < 1 ? 7 : 13; r = g ? 3 * Math.sin(Math.PI * g) : 0 }
      e.style.visibility = on && !(above >= 6 && t > 3.6) ? 'visible' : 'hidden'; e.style.zIndex = z; e.style.transform = `translate(${(q[0] - iw * q[2] / 2).toFixed(2)}px,${(q[1] - ih * q[2] / 2).toFixed(2)}px) rotate(${r.toFixed(2)}deg) scale(${q[2].toFixed(4)})`;
    });
    // ruler and lens slide out from under the hutch; the five criteria light up during the first look
    E.ruler.style.transform = `translateY(${((1 - out(at(t, 3.15, .6))) * -(tall ? 66 : 84)).toFixed(2)}px)`;
    const off = 1 - soft(at(t, LAST + .45, .5)); E.lit.forEach((e, i) => e.setAttribute('opacity', (.42 * soft(at(t, 4.2 + i * .15, .2)) * off).toFixed(3)));
    const s = out(at(t, 3.3, .5)), k = soft(at(t, 3.75, .5)) * (1 - soft(at(t, LAST + .35, .65))), [x, y, z, a] = mix(t < LAST ? [look[0], look[1], rest[2], look[3]] : rest, look, k); // comes in over the pile, ends beside the ruler
    E.glass.style.visibility = t > 3.3 ? 'visible' : 'hidden'; E.glass.style.transform = `translate(${x.toFixed(2)}px,${(y - (1 - s) * 80).toFixed(2)}px) rotate(${a.toFixed(2)}deg) scale(${z.toFixed(4)})`; E.lens.style.clipPath = s < 1 ? `inset(${y0}px 0 0 0)` : 'none';
    if (!S) return;
    S.dr.forEach((v, j) => { const o = soft(v); E.fronts[j].style.transform = `translateY(${(o * open).toFixed(2)}px) scale(${(1 + .03 * o).toFixed(4)})` });
    S.src.forEach((v, i) => { if (!v) return; const q = up[i].pos(1 - soft(v)), e = E.src[i]; e.style.zIndex = v < .02 ? 3 : v === 1 ? 30 : 40; e.style.transform = `translate(${(q[0] - iw * q[2] / 2).toFixed(2)}px,${(q[1] - ih * q[2] / 2).toFixed(2)}px) rotate(${(4 * Math.sin(Math.PI * v)).toFixed(2)}deg) scale(${q[2].toFixed(4)})` });
    const m = soft(S.lens), [a1, b1, c1, d1] = mix(rest, look, m); E.lit.forEach(e => e.setAttribute('opacity', (.42 * m).toFixed(3))); E.glass.style.transform = `translate(${a1.toFixed(2)}px,${b1.toFixed(2)}px) rotate(${d1.toFixed(2)}deg) scale(${c1.toFixed(4)})`;
  }
  window.canhBai2 = canh({ host, go: document.querySelector('#bai-2 .d4-go'), END: 9.2, build, draw });
  if (!S) return;
  // pick(0..9) brings one source down under the lens, the one before goes home first; pull(0..2) brings a drawer forward; -1 puts away
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), near = (v, to, d) => v < to ? Math.min(to, v + d) : Math.max(to, v - d); let run = 0, last = 0;
  const tick = n => { const d = calm.matches ? 9 : Math.min(50, n - last) / 1000; last = n;
    const free = S.src.every((v, i) => i === S.one || v < .4); S.src = S.src.map((v, i) => near(v, i === S.one && (free || v) ? 1 : 0, d / .85)); S.dr = S.dr.map((v, j) => near(v, j === S.box ? 1 : 0, d / .5)); S.lens = near(S.lens, S.one >= 0 && S.src[S.one] > .55 || S.one >= 0 && S.lens === 1 ? 1 : 0, d / .5);
    canhBai2.draw(9.2); const done = S.src.every((v, i) => v === (i === S.one ? 1 : 0)) && S.dr.every((v, j) => v === (j === S.box ? 1 : 0)) && S.lens === (S.one >= 0 ? 1 : 0); run = done ? 0 : requestAnimationFrame(tick) };
  const go = () => { if (!run) { last = performance.now(); run = requestAnimationFrame(tick) } };
  Object.assign(canhBai2, { pick(i) { S.one = i; go() }, pull(j) { S.box = j; go() }, state: S }); Object.defineProperty(canhBai2, 'moving', { get: () => !!run });
  host.addEventListener('click', e => { const a = e.target.closest('.w2-src'), b = e.target.closest('.w2-front'); if (a) host.dispatchEvent(new CustomEvent('nguon', { detail: E.src.indexOf(a) })); else if (b) host.dispatchEvent(new CustomEvent('cau', { detail: E.fronts.indexOf(b) })) });
})();
