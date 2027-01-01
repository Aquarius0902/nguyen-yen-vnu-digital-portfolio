// From the book to any other page: a sheet grows out of the book's right page (or its shut cover) until it is the new page.
// Only position, size and opacity move, so the graphics card does it alone and a new page that is still starting up cannot hold it back.
// Runs in the head, before the first picture. Browsers without page transitions just open the page.
(() => {
  const H = document.documentElement, KEY = 'giay', home = u => /\/(index\.html|gioi-thieu\.html)?$/.test(new URL(u, location).pathname);
  addEventListener('pageswap', e => {
    const s = document.querySelector('.gate .g-shut') || document.querySelector('.h-right'); if (!e.viewTransition || !s) return;
    const r = s.getBoundingClientRect(), w = H.clientWidth, h = innerHeight, x = Math.max(0, Math.min(w - 40, r.left)), y = Math.max(0, Math.min(h - 40, r.top)), X = Math.min(w, Math.max(x + 40, r.right)), Y = Math.min(h, Math.max(y + 40, r.bottom));
    try { sessionStorage.setItem(KEY, [x / w, y / h, (X - x) / w, (Y - y) / h].join()) } catch { }
  });
  addEventListener('pagereveal', e => {
    const t = e.viewTransition, from = window.navigation?.activation?.from?.url; if (!t || !from || !home(from) || home(location.href)) return;
    let a; try { a = sessionStorage.getItem(KEY)?.split(',').map(Number) } catch { } if (!a || a.length !== 4) return;
    const sheet = document.createElement('div'); sheet.className = 'vt-giay'; document.body.append(sheet);
    H.style.setProperty('--giay', `translate(${a[0] * 100}%,${a[1] * 100}%) scale(${a[2]},${a[3]})`); H.classList.add('vt-mo');
    t.finished.finally(() => { H.classList.remove('vt-mo'); sheet.remove() });
  });
})();
