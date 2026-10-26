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
    // (il resto delle animazioni si ferma via CSS)
    heroMark.querySelectorAll('animate, animateTransform').forEach(function (a) { a.remove(); });
  }

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  // ---- Percorso: dove sta ogni nodo lungo il binario ----
  // Il binario colorato va dal primo nodo a quello della consegna in corso;
  // --at (0-1) dice a ogni nodo quando "accendersi" mentre il binario scende.
  var timeline = document.querySelector('.timeline');
  function measureTimeline() {
    if (!timeline) return;
    var items = timeline.querySelectorAll(':scope > li');
    if (!items.length) return;
    var target = timeline.querySelector(':scope > li.current');
    if (!target) {
      var done = timeline.querySelectorAll(':scope > li.done');
      target = done.length ? done[done.length - 1] : items[0];
    }
    var ys = Array.prototype.map.call(items, function (li) {
      var n = li.querySelector('.t-n');
      return li.offsetTop + n.offsetTop + n.offsetHeight / 2;
    });
    var ti = Array.prototype.indexOf.call(items, target);
    var span = Math.max(ys[ti] - ys[0], 1);
    timeline.style.setProperty('--p-top', ys[0] + 'px');
    timeline.style.setProperty('--p-h', (ys[ti] - ys[0]) + 'px');
    each(items, function (li, i) {
      li.style.setProperty('--at', Math.min(Math.max((ys[i] - ys[0]) / span, 0), 1).toFixed(3));
    });
  }
  measureTimeline();
  var resizeQueued = false;
  window.addEventListener('resize', function () {
    if (resizeQueued) return;
    resizeQueued = true;
    requestAnimationFrame(function () { resizeQueued = false; measureTimeline(); });
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureTimeline);

  // ---- Team: linea di scansione sulle foto ----
  var team = document.querySelector('.team');
  function scan(li, delay) {
    li.style.setProperty('--scan-delay', delay + 's');
    li.classList.remove('scan');
    void li.offsetWidth; // fa ripartire l'animazione
    li.classList.add('scan');
  }
  if (team && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    each(team.children, function (li) {
      li.addEventListener('mouseenter', function () {
        if (li.classList.contains('scan')) scan(li, 0);
      });
    });
  }

  // ---- Ingressi delle sezioni quando arrivano sullo schermo ----
  var groups = document.querySelectorAll('.section-head, .tags, .facts, .team, .timeline, .grid-consegne');
  each(groups, function (g) {
    each(g.children, function (c, i) { c.style.setProperty('--i', i); });
  });
  function reveal(el) {
    el.classList.add('is-in');
    if (el === team) each(team.children, function (li, i) { scan(li, 0.35 + i * 0.15); });
  }
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.1 });
    each(groups, function (g) { io.observe(g); });
  } else {
    each(groups, reveal);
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
