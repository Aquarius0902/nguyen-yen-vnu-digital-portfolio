// Bài 1 page: eight luggage tags. Each moves the suitcase through that one job and shows its screenshot. Nothing plays by itself.
(() => {
  const box = document.querySelector('.b1-case'), v = window.canhBai1; if (!box || !v) return;
  const arts = [...box.querySelectorAll('article')]; arts.push(arts.shift()); // "Khi xong" is first for readers without script, last among the tags
  const tabs = document.createElement('div'); tabs.className = 'b1-tags'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Chọn việc');
  const last = arts.length - 1; let at = last;
  const show = n => { at = n; arts.forEach((a, i) => { a.classList.toggle('on', i === n); btn[i].setAttribute('aria-selected', i === n); btn[i].tabIndex = i === n ? 0 : -1 }) };
  const go = n => { show(n); n === last ? v.step(last - 1, true) : v.step(n); const y = tabs.getBoundingClientRect().top; if (y < 0) tabs.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }) };
  const btn = arts.map((a, i) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: a.dataset.t, id: 'b1-t' + i }); b.setAttribute('role', 'tab'); a.id = 'b1-p' + i; a.setAttribute('role', 'tabpanel'); a.setAttribute('aria-labelledby', b.id); b.setAttribute('aria-controls', a.id);
    b.onclick = () => go(i); b.onkeydown = e => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s) { e.preventDefault(); const n = (i + s + arts.length) % arts.length; go(n); btn[n].focus() } }; tabs.append(b);
    const next = Object.assign(document.createElement('button'), { type: 'button', className: 'btn b1-next', textContent: i === last ? 'Xem từ việc đầu' : i === last - 1 ? 'Xem khi xong' : 'Việc tiếp theo' }); next.onclick = () => { const n = (i + 1) % arts.length; go(n); btn[n].focus({ preventScroll: true }) }; a.append(next); return b;
  });
  box.prepend(tabs); box.classList.add('ready'); show(last);
})();
