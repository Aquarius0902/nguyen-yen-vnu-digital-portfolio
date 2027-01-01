// Enlarge a picture, and the before/after slider. Works without any design.
const d = document.createElement('dialog'); d.innerHTML = '<form method="dialog"><button>Đóng</button></form><img alt=""><p></p>'; d.setAttribute('aria-label', 'Ảnh phóng to'); document.body.append(d);
document.addEventListener('click', e => {
  const b = e.target.closest('.zoom'); if (b) { const i = b.querySelector('img'), o = d.querySelector('img'); o.src = i.currentSrc || i.src; o.alt = i.alt; d.querySelector('p').textContent = b.closest('figure')?.querySelector('figcaption')?.textContent || ''; d.showModal() }
  if (e.target === d) d.close();
});
document.querySelectorAll('.compare').forEach(c => {
  const r = Object.assign(document.createElement('input'), { type: 'range', min: 0, max: 100, value: 50 }); r.setAttribute('aria-label', 'Kéo để so sánh trước và sau');
  r.addEventListener('input', () => c.style.setProperty('--cut', r.value + '%')); c.append(r);
});
