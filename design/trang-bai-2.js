// Bài 2 page: pressing a source puts it under the lens on the desk, pressing a string brings its drawer forward. Nothing opens by itself.
(() => {
  const box = document.querySelector('.b2-case'), v = window.canhBai2; if (!box || !v?.pick) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), rows = [...box.querySelectorAll('li[data-nguon],li[data-cau]')]; let open = null;
  const show = li => {
    if (open) { open.classList.remove('on'); if (open.more) open.more.hidden = true; open.btn.setAttribute('aria-expanded', false) }
    open = li; if (li) { li.classList.add('on'); if (li.more) li.more.hidden = false; li.btn.setAttribute('aria-expanded', true) }
    v.pick(li?.dataset.nguon ? +li.dataset.nguon : -1); v.pull(li?.dataset.cau ? +li.dataset.cau : -1);
  };
  rows.forEach((li, n) => {
    const h = li.querySelector('h4'), b = Object.assign(document.createElement('button'), { type: 'button' }); b.append(...h.childNodes); h.append(b);
    li.btn = b; li.more = li.querySelector('.b2-more'); b.setAttribute('aria-expanded', false); if (li.more) { li.more.id = 'b2-m' + n; li.more.hidden = true; b.setAttribute('aria-controls', li.more.id) } if (li.dataset.nguon === '9') li.classList.add('b2-c');
    b.onclick = () => { const y = b.getBoundingClientRect().top; show(open === li ? null : li); scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }) }; // the pressed line stays under the finger
  });
  const from = (type, key) => box.querySelector('.d4-stage').addEventListener(type, e => {
    const li = rows.find(r => r.dataset[key] === String(e.detail)); if (open === li) return show(null); show(li);
    const r = li.getBoundingClientRect(); if (innerWidth > 860 && (r.top < 0 || r.bottom > innerHeight)) li.scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' });
  });
  from('nguon', 'nguon'); from('cau', 'cau');
})();
