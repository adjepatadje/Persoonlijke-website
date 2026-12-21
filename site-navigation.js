(() => {
  const nav = document.querySelector('.site-nav');
  const topButton = document.querySelector('.back-to-top');
  if (!nav) return;

  // Markeer automatisch de actieve pagina.
  const current = location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('a[href]').forEach(link => {
    if (link.getAttribute('href') === current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  let previousY = window.scrollY;
  let ticking = false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function update() {
    const y = Math.max(0, window.scrollY);
    if (topButton) topButton.hidden = y < 300;
    if (y < 100 || y < previousY - 5 || reducedMotion.matches) {
      nav.classList.remove('site-nav-hidden');
    } else if (y > previousY + 5 && y > 160 && !nav.contains(document.activeElement)) {
      nav.classList.add('site-nav-hidden');
    }
    previousY = y;
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  nav.addEventListener('focusin', () => nav.classList.remove('site-nav-hidden'));
  if (topButton) topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  });
  update();
})();
