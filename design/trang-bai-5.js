// Bài 5 page: four tags, the three jars can be pressed too. Each plays that tool's part on the easel. Nothing plays by itself.
(() => {
  const box = document.querySelector('.b5-case'), v = window.canhBai5; if (!box || !v?.step) return;
  const arts = [...box.querySelectorAll('article')], stage = box.querySelector('.d4-stage'), last = arts.length - 1, tabs = document.createElement('div');
  tabs.className = 'b5-tags'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Chọn công cụ');
  const show = n => arts.forEach((a, i) => { a.classList.toggle('on', i === n); btn[i].setAttribute('aria-selected', i === n); btn[i].tabIndex = i === n ? 0 : -1 }), go = n => { show(n); v.step(n) };
  const btn = arts.map((a, i) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: a.dataset.t, id: 'b5-t' + i }); b.setAttribute('role', 'tab'); a.id = 'b5-p' + i; a.setAttribute('role', 'tabpanel'); a.setAttribute('aria-labelledby', b.id); b.setAttribute('aria-controls', a.id);
    b.onclick = () => go(i); b.onkeydown = e => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s) { e.preventDefault(); const n = (i + s + arts.length) % arts.length; go(n); btn[n].focus() } }; tabs.append(b); return b });
  // places on the picture: the three jars, and the poster for the finished piece
  stage.addEventListener('click', e => { const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, tall = r.width < 560;
    const [x0, x1, y0] = tall ? [.04, .96, .7] : [.466, .886, .58]; if (y > y0 && x > x0 && x < x1) go(Math.min(2, Math.floor((x - x0) / (x1 - x0) * 3))); else if (x < (tall ? .85 : .45) && y < (tall ? .6 : .85)) go(last) });
  box.prepend(tabs); box.classList.add('ready'); show(last);
})();
