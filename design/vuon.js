// Home page: the garden of Yến's own photo, alive. One breeze moves everything: the branches, the sunlight, the falling leaves and
// the leaf shadows on the paper (behind the words). Touching the branches with the pointer or a finger rustles them and shakes leaves loose.
// Pictures come from tools/make_vuon.mjs. Without this script the page keeps its still leaf shadow.
(() => {
  const book = document.querySelector('.h-book'); if (!book) return;
  const mk = (t, c) => Object.assign(document.createElement(t), { className: c }), box = mk('div', 'vuon'), gv = mk('canvas', ''), fv = mk('canvas', ''), pv = mk('canvas', 'vuon-bong');
  box.setAttribute('aria-hidden', 'true'); pv.setAttribute('aria-hidden', 'true'); box.append(gv, fv); document.body.prepend(box); document.body.classList.add('v-on'); book.append(pv);
  const phone = matchMedia('(max-width:860px)'), calm = matchMedia('(prefers-reduced-motion:reduce)'), PW = 1350, PH = 850;
  // The breeze: slow waves that never line up again, passing from left to right. gust = how strong it blows now, 0 to 1.
  const wind = (t, x) => { const u = t - x / 380; return .55 * Math.sin(u * .8) + .3 * Math.sin(u * 1.37 + 1.3) + .15 * Math.sin(u * 2.3 + 4) };
  const gust = t => { const g = .5 + .32 * Math.sin(t * .43 - .6) + .22 * Math.sin(t * .71 + 2); return Math.max(0, Math.min(1, g)) };

  // 1. The garden, drawn on the graphics card.
  const gl = gv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true }); let U = null, ready = 0, q = 1;
  const FS = `precision highp float; uniform sampler2D img, msk; uniform vec2 res, off, ptr; uniform float sc, t, a, g, stir;
    float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
    float w(float x){ float u = t - x/380.; return .55*sin(u*.8) + .3*sin(u*1.37+1.3) + .15*sin(u*2.3+4.); }
    void main(){
      vec2 S = vec2(1350., 850.), p = (vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) - off) / sc;
      float m = texture2D(msk, p/S).r, high = 1.15 - .55*p.y/690., big = n(p/170.);
      vec2 d = vec2(w(p.x + big*260.) * 20., w(p.x + 200. + big*300.) * 8.) * high;                                   // whole branches
      float ph = n(p/48.)*7., hp = n(p/95.)*5.;   /* small and wide enough that the picture never folds over itself */ d += vec2(sin(t*3.1 + ph), cos(t*2.6 + ph*1.3)) * (.7 + 1.5*g);                       // single leaves
      float k = stir * exp(-dot(p-ptr, p-ptr)/19600.); d += k * vec2(sin(t*9. + hp), .6*cos(t*7.5 + hp)) * 9.;          // where a hand touches
      d *= m * a; d *= mix(1., texture2D(msk, (p-d)/S).r, .75);
      vec3 c = texture2D(img, clamp((p-d)/S, .001, .999)).rgb; float l = dot(c, vec3(.33));
      vec3 sun = vec3(.98, .92, .76); float ground = smoothstep(690., 850., p.y);
      float gap = n(p/vec2(95., 70.) + vec2(w(p.x)*1.1, t*.10)) * .65 + n(p/34. + vec2(t*.22, w(p.x)*1.3)) * .35;      // light through moving leaves
      c *= 1. + a * (gap - .5) * (.55 + .25*ground); c += a * sun * smoothstep(.56, .8, gap) * (.10 + .26*l) * (.35 + .65*max(m, ground));
      float s = dot(p, vec2(.80, .60)), ray = n(vec2(s/105. + t*.05, t*.07)) * n(vec2(s/41. - t*.09, 3.)), fall = 1. - smoothstep(60., 900., p.y);
      c = mix(c, vec3(.99, .95, .84), a * clamp(smoothstep(.2, .62, ray) * (.25 + .55*fall), 0., .62));
      gl_FragColor = vec4(c, 1.); }`;
  const tex = (i, im) => { const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const [k, v] of [['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE']]) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl[v]) };
  const load = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u });
  const setup = async () => {
    if (!gl) return; const [a, b] = await Promise.all([load('design/vuon.jpg'), load('design/vuon-mask.jpg')]);
    const P = gl.createProgram(); for (const [k, src] of [[gl.VERTEX_SHADER, 'attribute vec2 v; void main(){ gl_Position = vec4(v, 0., 1.); }'], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); gl.attachShader(P, s) }
    gl.linkProgram(P); gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const v = gl.getAttribLocation(P, 'v'); gl.enableVertexAttribArray(v); gl.vertexAttribPointer(v, 2, gl.FLOAT, false, 0, 0);
    tex(0, a); tex(1, b); U = Object.fromEntries(['img', 'msk', 'res', 'off', 'ptr', 'sc', 't', 'a', 'g', 'stir'].map(k => [k, gl.getUniformLocation(P, k)])); gl.uniform1i(U.img, 0); gl.uniform1i(U.msk, 1); ready = 1; size();
  };
  gv.addEventListener('webglcontextlost', () => { ready = 0; gv.style.display = 'none' });   // the still picture behind it stays

  // 2. Shadows of the same leaves on the paper, behind the words (70 leaves of bong-la.svg: x, y, turn, size).
  const LA = [[1196,617,234,0.66],[170,81,21,1.01],[1076,725,25,0.67],[123,233,45,0.78],[1324,920,208,0.92],[360,-25,309,0.83],[1121,605,111,1.25],[18,152,230,0.9],[1290,584,21,0.76],[233,101,113,1.07],[1250,674,286,1.16],[45,150,189,1.3],[1366,669,353,0.69],[120,210,55,0.99],[1076,814,275,1.06],[316,64,250,1.08],[1304,733,302,1.36],[144,179,22,1.16],[1332,937,296,0.83],[106,181,8,0.97],[1131,604,21,1.21],[-4,42,141,1.3],[1094,731,198,1.31],[292,245,100,0.93],[1211,896,345,0.72],[16,37,84,0.99],[1307,660,1,0.94],[99,147,343,1.15],[1277,795,243,0.64],[327,217,315,1.24],[1225,712,37,1.11],[-33,-18,75,0.73],[1203,580,0,0.72],[-16,80,9,1.3],[1318,616,91,0.88],[97,1,306,1.39],[1256,744,31,0.68],[87,47,298,0.73],[1070,921,190,0.72],[174,-31,190,1.38],[1423,825,94,0.89],[12,215,192,1.22],[1198,645,292,1.39],[307,226,295,1.19],[1155,757,128,0.62],[-48,52,93,1.15],[1462,730,337,1.39],[351,80,79,0.78],[1143,638,225,1.32],[301,118,235,1.24],[1096,811,328,1.23],[263,118,64,1.23],[1200,864,350,0.92],[113,272,261,0.74],[1113,617,326,1.25],[3,233,353,1.13],[1207,768,47,0.61],[357,174,190,1.35],[1242,891,297,0.77],[48,57,87,1.07],[1169,719,47,1.33],[92,111,210,1.32],[1237,909,181,1.03],[165,-34,158,0.75],[1062,864,62,0.98],[252,144,117,1.01],[1293,858,38,1.05],[47,51,278,1.01],[1296,849,328,0.95],[203,127,184,1.15]];
  const c = pv.getContext('2d'), K = 3, S = 2 / K, PX = 40, PY = 60, leafPath = new Path2D('M0 0C22-34 70-40 112-4 70 24 26 26 0 0Z'); pv.width = 1440 / K; pv.height = 900 / K;
  const blur = s => { const e = document.createElement('canvas'), x = e.getContext('2d'), far = 1000; e.width = 200 * S; e.height = 120 * S; x.shadowColor = '#6F805A'; x.shadowBlur = 2 * 8 * S / s; x.shadowOffsetX = far; x.setTransform(S, 0, 0, S, PX * S - far, PY * S); x.fill(leafPath); return e };
  const shade = LA.map(([x, y, r, s], i) => ({ x, y, r: r * Math.PI / 180, s, e: blur(s), px: x < 720 ? 130 : 1720, py: x < 720 ? -320 : 180, k: i * 2.4 }));
  const paper = (t, a) => {
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, pv.width, pv.height);
    for (const l of shade) { const w = wind(t, l.x), b = a * .085 * w, dx = l.x - l.px, dy = l.y - l.py, cb = Math.cos(b), sb = Math.sin(b), x = l.px + dx * cb - dy * sb, y = l.py + dx * sb + dy * cb, r = l.r + b + a * (.3 * wind(t - .5, l.x) + .1 * Math.sin(t * 1.9 + l.k)), m = l.s / 2 * Math.cos(r), n = l.s / 2 * Math.sin(r); c.setTransform(m, n, -n, m, x / K, y / K); c.drawImage(l.e, -PX * S, -PY * S) }
  };

  // 3. Leaves that come loose. Each one is born in the branches at the top (or where they were touched), tumbles down with the breeze and leaves at the bottom.
  const f = fv.getContext('2d'), tone = [['#6F805A', '#3E312B'], ['#F2E3C6', '#6F805A'], ['#E8C5C5', '#3E312B'], ['#6F805A', '#3E312B'], ['#F2E3C6', '#3E312B']], air = []; let W = 0, H = 0, dpr = 1, owe = 0;
  const stamp = tone.map(([a, b]) => { const e = document.createElement('canvas'), x = e.getContext('2d'); e.width = 240; e.height = 140; x.setTransform(2, 0, 0, 2, 8, 80); const g = x.createLinearGradient(0, -30, 60, 24); g.addColorStop(0, '#FAF6EE'); g.addColorStop(.45, a); g.addColorStop(1, a); x.fillStyle = g; x.fill(leafPath); x.globalAlpha = .28; x.fillStyle = b; x.fill(new Path2D('M0 0C40 2 80 0 112-4 70 24 26 26 0 0Z')); x.globalAlpha = .55; x.strokeStyle = b; x.lineWidth = 1.2; x.stroke(new Path2D('M0 0C40 2 80 0 112-4M28 1L44-14M50 1L68-15M34 1L50 13M58 0L76 9')); return e });
  const loose = (x, y, z = Math.random()) => { if (air.length < (phone.matches ? 14 : 38)) air.push({ x, y, z, v: 0, r: Math.random() * 6.3, k: Math.random() * 9, i: Math.random() * tone.length | 0, age: 0 }) };
  const fall = (t, d, a, g) => {
    f.setTransform(dpr, 0, 0, dpr, 0, 0); f.clearRect(0, 0, W, H);
    owe += d * a * (.8 + 2.4 * g) * Math.min(1, W / 1100); while (owe > 1) { owe--; loose(Math.random() * W * 1.1 - W * .1, -40) }
    for (let i = air.length; i--;) {
      const l = air[i], near = .6 + l.z * .95; l.age += d; l.v = Math.min(1, l.v + d * 1.2); l.y += d * l.v * near * (52 + 22 * Math.sin(t * 1.7 + l.k)); l.x += d * l.v * near * (30 + 95 * g + 46 * Math.sin(t * 1.3 + l.k)); l.r += d * (.5 + g) * Math.sin(t * .9 + l.k) * 1.6;
      if (l.y > H + 60 || l.x > W + 80) { air.splice(i, 1); continue }
      const s = near * .27, r = l.r + .5 * Math.sin(t * 1.5 + l.k); f.save(); f.globalAlpha = a * Math.min(1, l.age * 2.5) * (.7 + .3 * l.z); f.translate(l.x, l.y); f.rotate(r); f.scale(s, s * (.3 + .7 * Math.abs(Math.cos(t * 1.1 + l.k)))); f.drawImage(stamp[l.i], -65, -80); f.restore();
    }
  };

  let P = [-999, -999], stir = 0, cover = [1, 0, 0], lastDrop = 0;
  function size() {
    W = innerWidth; H = box.clientHeight; dpr = Math.min(devicePixelRatio || 1, phone.matches ? 1.25 : 1.5) * q; for (const v of [gv, fv]) { v.width = W * dpr; v.height = H * dpr }
    const s = Math.max(gv.width / PW, gv.height / PH) * 1.03; cover = [s, (gv.width - PW * s) / 2, (gv.height - PH * s) / 2]; if (ready) gl.viewport(0, 0, gv.width, gv.height); show(0);
  }
  const me = { t: 0, a: 0, frames: 0, draw(t, a, d = 0) {
    const g = gust(t); if (ready) { gl.uniform2f(U.res, gv.width, gv.height); gl.uniform2f(U.off, cover[1], cover[2]); gl.uniform1f(U.sc, cover[0]); gl.uniform2f(U.ptr, P[0], P[1]); gl.uniform1f(U.t, t % 6000); gl.uniform1f(U.a, a); gl.uniform1f(U.g, g); gl.uniform1f(U.stir, stir); gl.drawArrays(gl.TRIANGLES, 0, 3) }
    fall(t, d, a, g); if (book.getBoundingClientRect().bottom > 0) paper(t, a);
  } };
  const ease = () => me.a * me.a * (3 - 2 * me.a), show = d => me.draw(me.t, ease(), d);
  const KEY = 'vuon'; let saved = null; try { saved = localStorage.getItem(KEY) } catch { }
  let on = saved ? saved === '1' : !calm.matches, id = 0, last = 0, slow = 0, pace = 1 / 60, tried = null; const btn = Object.assign(mk('button', 'v-btn'), { type: 'button' });
  const label = () => btn.textContent = on ? 'Dừng chuyển động' : 'Cho vườn chuyển động';
  const step = now => {
    id = 0; if (now - last < 12) return run();   // fast screens: a breeze needs no more than 60 pictures a second, the rest of the time belongs to what moves in front
    const real = (now - last) / 1000 || 0, d = Math.min(.05, real); last = now; me.t += d; me.a = Math.max(0, Math.min(1, me.a + (on ? d / 1.6 : -d))); stir = Math.max(0, stir - d * .8); show(d); me.frames++;
    if (real < .2) pace += (real - pace) * .05; slow = pace > .024 ? slow + 1 : 0;   // slow machine: fewer pixels by itself, but only while that really helps
    if (tried && ++tried.n > 70) { if (pace > tried.pace * .88) { q = tried.q; tried = { n: -1e9 }; size() } else tried = null; slow = 0 } else if (!tried && slow > 70 && q > .45) { tried = { q, pace, n: 0 }; q *= .7; slow = 0; size() }
    run();
  };
  const run = () => { if (!id && !document.hidden && (on || me.a > 0)) id = requestAnimationFrame(step) }, wake = () => { last = performance.now(); run() };
  const set = v => { on = v; label(); if (!v) stir = 0; wake() };
  // coming through the entry page, the breeze goes on where it was
  try { const v = +sessionStorage.getItem('vt'); if (v) { me.t = v; if (on) me.a = 1 } sessionStorage.removeItem('vt') } catch { }
  addEventListener('pagehide', () => { if (document.querySelector('.gate')) try { sessionStorage.setItem('vt', me.t) } catch { } });
  for (let i = phone.matches ? 3 : 9; i--;) { loose(Math.random() * innerWidth, Math.random() * innerHeight * .7); air.at(-1).v = 1 }   // some are already on their way when the page opens
  btn.onclick = () => { set(!on); try { localStorage.setItem(KEY, on ? '1' : '0') } catch { } };
  const touch = e => {
    if (!on || e.target.closest?.('.book,.g-shut,.h-goals,.h-why,.next,button,a')) return; const s = cover[0] / dpr, x = (e.clientX - cover[1] / dpr) / s, y = (e.clientY - cover[2] / dpr) / s;
    P = [x, y]; stir = Math.min(1, stir + Math.hypot(e.movementX || 3, e.movementY || 3) / 90); if (y < 690 && stir > .35 && me.t - lastDrop > .22) { lastDrop = me.t; loose(e.clientX, e.clientY) }
  };
  addEventListener('pointermove', touch, { passive: true });
  addEventListener('pointerdown', e => { touch(e); if (on && stir) stir = 1; touch(e) }, { passive: true });   // a tap does it on phones
  calm.addEventListener('change', () => set(!calm.matches)); addEventListener('resize', size);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(id); id = 0 } else wake() });
  me.air = air; me.info = () => ({ ready, q, stir }); window.vuon = me; book.after(btn); label(); size(); setup().catch(e => { ready = 0; console.warn('garden stays still:', e.message) }).finally(wake);
})();
