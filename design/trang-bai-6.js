// Bài 6 page: seven room keys on a rail, one for each principle. A key shows its words and plays its part at the door. Nothing plays by itself.
(() => {
  const box = document.querySelector('.b6-case'), v = window.canhBai6; if (!box || !v?.step) return;
  const arts = [...box.querySelectorAll('article')], rail = document.createElement('div');
  rail.className = 'b6-keys'; rail.setAttribute('role', 'tablist'); rail.setAttribute('aria-label', 'Bảy nguyên tắc');
  const key = '<svg viewBox="0 0 40 62" width="40" height="62" aria-hidden="true"><path d="M20 4v8" stroke="#3E312B" stroke-width="3" stroke-linecap="round"/><path fill-rule="evenodd" d="M20 8a11 11 0 0 1 3.500 21.400V54l-3.500 5-3.500-5v-3h-6v-5h6v-4h-4v-5h4v-7.600A11 11 0 0 1 20 8Zm0 5.500a5.500 5.500 0 1 0 .01 0Z" fill="#F2E3C6" stroke="#3E312B" stroke-opacity=".55"/><path d="M12 16a9 9 0 0 1 6-5.500M18.500 31v21" fill="none" stroke="#fff" stroke-width="1.500" stroke-linecap="round"/></svg>';
  const show = n => arts.forEach((a, i) => { a.classList.toggle('on', i === n); btn[i].setAttribute('aria-selected', i === n); btn[i].tabIndex = i === n ? 0 : -1 }), go = n => { show(n); v.step(n) };
  const btn = arts.map((a, i) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', id: 'b6-t' + i, innerHTML: `${key}<b>${i + 1}</b><span>${a.dataset.t}</span>` }); b.setAttribute('role', 'tab'); a.id = 'b6-p' + i; a.setAttribute('role', 'tabpanel'); a.setAttribute('aria-labelledby', b.id); b.setAttribute('aria-controls', a.id);
    b.onclick = () => go(i); b.onkeydown = e => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s) { e.preventDefault(); const n = (i + s + arts.length) % arts.length; go(n); btn[n].focus() } }; rail.append(b); return b });
  box.prepend(rail); box.classList.add('ready'); show(0);
})();
