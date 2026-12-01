/* Portfolio Selma CHABANE : menu, apparition, fichiers, images, projets, tableau E5 */
(function () {
  'use strict';

  /* ---------- Menu téléphone ---------- */
  var burger = document.getElementById('burger');
  var nav = document.querySelector('.topbar nav');
  function fermerMenu() {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Ouvrir le menu');
  }
  burger.addEventListener('click', function () {
    var ouvert = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(ouvert));
    burger.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  document.querySelectorAll('.menu a').forEach(function (a) { a.addEventListener('click', fermerMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fermerMenu(); });

  /* ---------- Lien du menu actif ---------- */
  var liens = Array.prototype.slice.call(document.querySelectorAll('.menu a'));
  var cibles = liens.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function majMenu() {
    var y = window.scrollY + 120, actif = 0;
    cibles.forEach(function (s, i) { if (s && s.offsetTop <= y) actif = i; });
    liens.forEach(function (a, i) { a.classList.toggle('on', i === actif); });
  }
  window.addEventListener('scroll', majMenu, { passive: true });
  majMenu();

  /* ---------- Apparition au défilement ---------- */
  var elements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    elements.forEach(function (el) { obs.observe(el); });
  } else {
    elements.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Fichiers à télécharger : actifs seulement s'ils existent ---------- */
  function desactiver(a) {
    a.classList.add('is-off');
    a.setAttribute('aria-disabled', 'true');
    a.setAttribute('tabindex', '-1');
    a.removeAttribute('href');
    a.removeAttribute('download');
    a.insertAdjacentHTML('beforeend', ' <small>(bientôt disponible)</small>');
  }
  if (location.protocol.indexOf('http') === 0) {
    document.querySelectorAll('a[data-file]').forEach(function (a) {
      var url = a.getAttribute('href');
      fetch(url, { method: 'HEAD' }).then(function (r) {
        var type = r.headers.get('content-type') || '';
        if (!r.ok || type.indexOf('text/html') !== -1) desactiver(a);
      }).catch(function () { desactiver(a); });
    });
  }

  /* ---------- Images : espace réservé tant que le fichier n'existe pas ---------- */
  document.querySelectorAll('figure.photo').forEach(function (fig) {
    var img = fig.querySelector('img');
    if (!img) return;
    function ok() { fig.classList.add('ok'); }
    function absent() { img.remove(); }
    if (img.complete) { img.naturalWidth > 0 ? ok() : absent(); }
    else { img.addEventListener('load', ok); img.addEventListener('error', absent); }
  });

  /* ---------- Vidéos : espace réservé tant que le fichier n'existe pas ---------- */
  document.querySelectorAll('figure.photo.video').forEach(function (fig) {
    var v = fig.querySelector('video');
    if (!v) return;
    v.addEventListener('loadedmetadata', function () { fig.classList.add('ok'); });
    v.addEventListener('error', function () { v.remove(); });
    v.addEventListener('loadeddata', function () { fig.classList.add('ok'); });
    if (v.readyState >= 1) fig.classList.add('ok');
  });

  /* ---------- Image agrandie ---------- */
  var boite = document.getElementById('lightbox');
  if (boite && boite.showModal) {
    var grande = boite.querySelector('img');
    document.addEventListener('click', function (e) {
      var img = e.target.closest('.captures figure.photo.ok img, .photo.wide.ok img');
      if (img) { grande.src = img.src; grande.alt = img.alt; boite.showModal(); }
    });
    boite.addEventListener('click', function (e) { if (e.target === boite || e.target.classList.contains('close')) boite.close(); });
  }

  /* ---------- Filtre des projets ---------- */
  var boutons = document.querySelectorAll('.filtre');
  boutons.forEach(function (b) {
    b.addEventListener('click', function () {
      boutons.forEach(function (x) { x.classList.toggle('on', x === b); });
      var f = b.getAttribute('data-filtre');
      document.querySelectorAll('.projet').forEach(function (p) {
        p.hidden = !(f === 'tous' || p.getAttribute('data-type') === f);
      });
    });
  });

  /* ---------- Tableau de synthèse E5 (lu directement dans le .xlsx) ---------- */
  function afficherFeuille(box, wb, nom) {
    var html = XLSX.utils.sheet_to_html(wb.Sheets[nom], { header: '', footer: '' });
    var zone = box.querySelector('.zone-table');
    zone.innerHTML = html;
    zone.querySelectorAll('table').forEach(function (t) { t.removeAttribute('id'); });
    /* les cases cochées (TRUE) s'affichent avec une croix, comme dans le tableau Excel */
    zone.querySelectorAll('td').forEach(function (td) {
      var t = td.textContent.trim().toUpperCase();
      if (t === 'TRUE' || t === 'VRAI') { td.textContent = 'X'; td.classList.add('coche'); }
      else if (t === 'FALSE' || t === 'FAUX') { td.textContent = ''; }
    });
  }
  function chargerTableau() {
    var box = document.getElementById('tableau-e5');
    if (!box) return;
    function vide(msg) { if (box.querySelector('.table-statique')) return; box.innerHTML = '<p class="vide">' + msg + '</p>'; }
    if (!window.XLSX) { vide('Le tableau sera affiché ici. Utilise le bouton de téléchargement ci-dessus.'); return; }
    fetch(box.getAttribute('data-src')).then(function (r) {
      if (!r.ok) throw new Error('absent');
      return r.arrayBuffer();
    }).then(function (buf) {
      var wb = XLSX.read(buf, { type: 'array' });
      var noms = wb.SheetNames;
      box.innerHTML = '';
      if (noms.length > 1) {
        var barre = document.createElement('div');
        barre.className = 'onglets';
        noms.forEach(function (n, i) {
          var b = document.createElement('button');
          b.type = 'button'; b.textContent = n;
          if (i === 0) b.classList.add('on');
          b.addEventListener('click', function () {
            barre.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
            afficherFeuille(box, wb, n);
          });
          barre.appendChild(b);
        });
        box.appendChild(barre);
      }
      var zone = document.createElement('div');
      zone.className = 'zone-table';
      box.appendChild(zone);
      afficherFeuille(box, wb, noms[0]);
    }).catch(function () {
      vide('Le tableau de synthèse s’affichera ici dès que le fichier sera déposé dans le dossier « document ».');
    });
  }
  window.addEventListener('load', chargerTableau);

  /* ---------- Année du pied de page ---------- */
  var an = document.getElementById('annee');
  if (an) an.textContent = new Date().getFullYear();
})();
