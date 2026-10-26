// AI-C: menu mobile e sezione attiva nella navigazione.
// Nessuna libreria: il sito resta leggibile anche senza JavaScript.
(function () {
  var nav = document.getElementById('navbar');
  var toggle = nav ? nav.querySelector('.nav-toggle') : null;
  var panel = document.getElementById('menu');

  // ---- Menu mobile ----
  function setMenu(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setMenu(!nav.classList.contains('is-open'));
    });
  }
  if (panel) {
    panel.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  // ---- Logo dell'hero: con "riduci movimento" resta lo stato finale (occhio chiuso) ----
  var heroMark = document.querySelector('.hero-mark');
  if (heroMark && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroMark.querySelectorAll('animate, animateTransform').forEach(function (a) { a.remove(); });
  }

  // ---- Sezione attiva nella navigazione ----
  var linksById = {};
  if (panel) {
    panel.querySelectorAll('a.nav-link[href^="#"]').forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      if (document.getElementById(id)) linksById[id] = link;
    });
  }
  var ids = Object.keys(linksById);
  if ('IntersectionObserver' in window && ids.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        ids.forEach(function (id) {
          linksById[id].classList.toggle('active', id === entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach(function (id) { spy.observe(document.getElementById(id)); });
  }
})();
