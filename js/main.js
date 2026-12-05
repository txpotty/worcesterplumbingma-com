// Mobile menu drawer, touch dropdowns, scroll-revealed call bar. No dependencies.
(function () {
  var root = document.documentElement, btn = document.querySelector('.hdr-menu'), nav = document.getElementById('nav'),
    scrim = document.querySelector('.nav-scrim'), close = document.querySelector('.nav-close');
  function setMenu(open) {
    if (!btn || !nav) return;
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    root.classList.toggle('menu-open', open);
    if (scrim) scrim.hidden = !open;
    if (open && close) close.focus(); else if (!open && document.activeElement && nav.contains(document.activeElement)) btn.focus();
  }
  if (btn && nav) btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  if (close) close.addEventListener('click', function () { setMenu(false); });
  if (scrim) scrim.addEventListener('click', function () { setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav && nav.classList.contains('open')) setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 1024 && nav && nav.classList.contains('open')) setMenu(false); });
  document.querySelectorAll('.nav .has-sub > a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (window.matchMedia('(max-width: 1024px)').matches) { e.preventDefault(); a.parentNode.classList.toggle('open'); }
    });
  });
  // bottom call bar: slides up once the visitor has scrolled a bit
  var bar = document.querySelector('.mobile-call');
  if (bar) {
    var ticking = false, check = function () { bar.classList.toggle('show', window.scrollY > 280); ticking = false; };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(check); } }, { passive: true });
    check();
  }
})();
