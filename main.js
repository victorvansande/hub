/* Projecten · Victor Van Sande
   Drie dingen: de taal (NL en EN), licht en donker, en de filters.
   Het Nederlands staat in de html; het Engels in data-en (tekst), data-en-alt
   (beschrijving van een beeld) en data-en-aria (label voor schermlezers). */
(function () {
  'use strict';
  var d = document.documentElement;
  var zacht = !matchMedia('(prefers-reduced-motion: reduce)').matches && 'startViewTransition' in document;
  function overgang(fn) { if (zacht) document.startViewTransition(fn); else fn(); }

  /* ---------- Taal ---------- */
  var TITEL = { nl: 'Projecten · Victor Van Sande', en: 'Projects · Victor Van Sande' };
  var taal = 'nl';

  function zetTaal(l) {
    taal = l;
    d.lang = l;
    document.title = TITEL[l];
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (!el.hasAttribute('data-nl')) el.setAttribute('data-nl', el.innerHTML);
      el.innerHTML = l === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-nl');
    });
    document.querySelectorAll('[data-en-alt]').forEach(function (el) {
      if (!el.hasAttribute('data-nl-alt')) el.setAttribute('data-nl-alt', el.alt);
      el.alt = l === 'en' ? el.getAttribute('data-en-alt') : el.getAttribute('data-nl-alt');
    });
    document.querySelectorAll('[data-en-aria]').forEach(function (el) {
      if (!el.hasAttribute('data-nl-aria')) el.setAttribute('data-nl-aria', el.getAttribute('aria-label'));
      el.setAttribute('aria-label', l === 'en' ? el.getAttribute('data-en-aria') : el.getAttribute('data-nl-aria'));
    });
    document.querySelectorAll('.taal [data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === l));
    });
  }

  // data-en bevat een pijltje in een span: de Engelse tekst van het adres "Op deze site"
  // krijgt dat pijltje er hier bij, zodat het in beide talen staat.
  document.querySelectorAll('.k-adres[data-en]').forEach(function (el) {
    var pijl = el.querySelector('.k-pijl');
    if (pijl) el.setAttribute('data-en', el.getAttribute('data-en') + pijl.outerHTML);
  });

  if (d.getAttribute('data-lang-start') === 'en') zetTaal('en');

  document.querySelectorAll('.taal [data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.dataset.lang;
      if (l === taal) return;
      try { localStorage.setItem('hub-lang', l); } catch (e) {}
      overgang(function () { zetTaal(l); meldFilter(); });
    });
  });

  /* ---------- Licht en donker ---------- */
  var modusKnop = document.querySelector('.modus');
  var themaKleur = document.querySelector('meta[name="theme-color"]');
  function zetThemaKleur() {
    if (themaKleur) themaKleur.content = d.getAttribute('data-mode') === 'light' ? '#f6f1ea' : '#0c0a0a';
  }
  zetThemaKleur();
  modusKnop.addEventListener('click', function () {
    var nieuw = d.getAttribute('data-mode') === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('hub-modus', nieuw); } catch (e) {}
    overgang(function () { d.setAttribute('data-mode', nieuw); zetThemaKleur(); });
  });

  /* ---------- Filters ---------- */
  var knoppen = document.querySelectorAll('.filters [data-filter]');
  var kaarten = document.querySelectorAll('.raster .kaart');
  var status = document.getElementById('filter-status');
  var actief = 'alles';

  function meldFilter() {
    var n = 0;
    kaarten.forEach(function (k) { if (!k.hidden) n++; });
    status.textContent = taal === 'en'
      ? n + (n === 1 ? ' project shown' : ' projects shown')
      : n + (n === 1 ? ' project getoond' : ' projecten getoond');
  }

  function filter(f) {
    actief = f;
    var i = 0;
    kaarten.forEach(function (k) {
      var past = f === 'alles' || (' ' + k.dataset.cat + ' ').indexOf(' ' + f + ' ') > -1;
      k.hidden = !past;
      k.classList.remove('in');
      if (past) {
        k.style.setProperty('--i', i++);
        void k.offsetWidth; // de animatie opnieuw laten starten
        k.classList.add('in');
      }
    });
    knoppen.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === f)); });
    meldFilter();
  }

  knoppen.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.filter === actief) return;
      filter(b.dataset.filter);
    });
  });
})();
