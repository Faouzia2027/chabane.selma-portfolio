/* Effets animés du portfolio de Selma CHABANE.
   Tout est désactivé si le visiteur a choisi « réduire les animations ». */
(function () {
  'use strict';
  var h = document.documentElement;
  var calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var souris = matchMedia('(hover:hover) and (pointer:fine)').matches;
  clearTimeout(window.__fs);
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* ---------- Titre : lettres qui apparaissent une à une ---------- */
  var h1 = $('.hero h1');
  if (h1) {
    h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim());
    var frag = document.createDocumentFragment(), n = 0;
    Array.prototype.slice.call(h1.childNodes).forEach(function (noeud) {
      if (noeud.nodeType === 3) {
        var mot = noeud.textContent.trim();
        if (!mot) return;
        var w = document.createElement('span');
        w.setAttribute('aria-hidden', 'true');
        w.style.whiteSpace = 'nowrap';
        mot.split('').forEach(function (c) {
          var l = document.createElement('span');
          l.className = 'hl';
          l.style.setProperty('--i', n++);
          l.textContent = c;
          w.appendChild(l);
        });
        frag.appendChild(w);
      } else { frag.appendChild(noeud.cloneNode(true)); }
    });
    h1.textContent = '';
    h1.appendChild(frag);
  }

  /* ---------- Texte qui se tape ---------- */
  var typedOk = false;
  function demarrerTexte() {
    if (typedOk) return; typedOk = true;
    var t = $('#typed');
    if (!t || calme) return;
    var phrases = (t.getAttribute('data-phrases') || '').split('|').filter(Boolean);
    if (phrases.length < 2) return;
    var p = 0, c = 0, sens = 1;
    (function tick() {
      var mot = phrases[p];
      if (sens === 1) {
        c++; t.textContent = mot.slice(0, c);
        if (c === mot.length) { sens = -1; return setTimeout(tick, 1900); }
        return setTimeout(tick, 55);
      }
      c--; t.textContent = mot.slice(0, c);
      if (c === 0) { sens = 1; p = (p + 1) % phrases.length; return setTimeout(tick, 350); }
      setTimeout(tick, 28);
    })();
  }
  function lancerHero() { h.classList.add('hero-go'); setTimeout(demarrerTexte, 1500); }

  /* ---------- Écran d'intro ---------- */
  var intro = $('#intro');
  if (intro && h.classList.contains('intro-on')) {
    var pct = $('#intro-pct'), fill = $('#intro-fill'), msg = $('#intro-msg'), go = $('#intro-go'), skip = $('#intro-skip');
    var textes = [[0, 'Démarrage du serveur…'], [25, 'Branchement des câbles réseau…'], [50, 'Configuration des VLAN…'], [75, 'Sécurisation du pare-feu…'], [97, 'Portfolio prêt !']];
    var fini = false, sorti = false, debut = null, duree = 2400;
    var maj = function (v) {
      pct.textContent = Math.round(v);
      fill.style.transform = 'scaleX(' + (v / 100) + ')';
      var m = textes[0][1];
      textes.forEach(function (x) { if (v >= x[0]) m = x[1]; });
      if (msg.textContent !== m) msg.textContent = m;
    };
    var terminer = function () {
      if (fini) return; fini = true; maj(100);
      go.hidden = false; skip.hidden = true; go.focus();
    };
    var image = function (ts) {
      if (fini) return;
      if (!debut) debut = ts;
      var t = Math.min(1, (ts - debut) / duree);
      maj((1 - Math.pow(1 - t, 3)) * 100);
      if (t < 1) requestAnimationFrame(image); else terminer();
    };
    requestAnimationFrame(image);
    var entrer = function () {
      if (sorti) return; sorti = true; fini = true;
      try { sessionStorage.setItem('introVu', '1'); } catch (e) {}
      intro.classList.add('sortie');
      setTimeout(lancerHero, 450);
      setTimeout(function () { h.classList.remove('intro-on'); }, 1000);
    };
    go.addEventListener('click', entrer);
    skip.addEventListener('click', entrer);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sorti) entrer(); });
  } else {
    lancerHero();
  }

  /* ---------- Particules du hero (réagissent à la souris) ---------- */
  var cv = $('#particules');
  if (cv && !calme && cv.getContext) {
    var ctx = cv.getContext('2d'), hero = cv.parentElement;
    var W = 0, H = 0, pts = [], m = { x: -999, y: -999 }, actif = true, raf = 0;
    var style = getComputedStyle(h);
    var cols = ['--coral-rgb', '--mustard-rgb', '--glass-rgb'].map(function (v) { return style.getPropertyValue(v).trim() || '255,255,255'; });
    var creer = function () {
      W = hero.clientWidth; H = hero.clientHeight;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var nb = Math.round(Math.min(90, (W * H) / 16000) * (W < 700 ? 0.65 : 1));
      pts = [];
      for (var i = 0; i < nb; i++) {
        pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.8 + .7, c: cols[i % 3] });
      }
    };
    var dessiner = function () {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; else if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; else if (p.y > H) p.y = 0;
        var dx = p.x - m.x, dy = p.y - m.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 170 && d > 1) {
          var f = (170 - d) / 170;
          p.x -= dx / d * f * .9; p.y -= dy / d * f * .9;
          ctx.strokeStyle = 'rgba(' + p.c + ',' + (f * .6) + ')';
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(m.x, m.y); ctx.stroke();
        }
        ctx.fillStyle = 'rgba(' + p.c + ',.85)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], ex = p.x - q.x, ey = p.y - q.y, e = ex * ex + ey * ey;
          if (e < 12100) {
            ctx.strokeStyle = 'rgba(' + p.c + ',' + (.3 * (1 - e / 12100)) + ')';
            ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      raf = actif ? requestAnimationFrame(dessiner) : 0;
    };
    var relancer = function () { if (actif && !raf) raf = requestAnimationFrame(dessiner); };
    creer(); relancer();
    hero.addEventListener('pointermove', function (e) {
      var r = cv.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top;
    }, { passive: true });
    hero.addEventListener('pointerleave', function () { m.x = m.y = -999; });
    var tmo;
    addEventListener('resize', function () { clearTimeout(tmo); tmo = setTimeout(creer, 200); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { actif = en[0].isIntersecting && !document.hidden; relancer(); }).observe(hero);
    }
    document.addEventListener('visibilitychange', function () { actif = !document.hidden; relancer(); });
  }

  /* ---------- Halo lumineux qui suit le curseur ---------- */
  var lu = $('#lueur');
  if (lu && souris && !calme) {
    var tx = 0, ty = 0, x = 0, y = 0, tourne = false;
    var boucle = function () {
      x += (tx - x) * .15; y += (ty - y) * .15;
      lu.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
      if (Math.abs(tx - x) > .3 || Math.abs(ty - y) > .3) requestAnimationFrame(boucle); else tourne = false;
    };
    addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY; lu.classList.add('on');
      if (!tourne) { tourne = true; requestAnimationFrame(boucle); }
    }, { passive: true });
    h.addEventListener('mouseleave', function () { lu.classList.remove('on'); });
  }

  /* ---------- Cartes : halo qui suit la souris ---------- */
  if (souris && !calme) {
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.card, .projet');
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
    document.addEventListener('mouseout', function (e) {
      var c = e.target.closest && e.target.closest('.card, .projet');
      if (c && !c.contains(e.relatedTarget)) { c.style.setProperty('--mx', '-999px'); c.style.setProperty('--my', '-999px'); }
    });

    /* panneau du hero qui s'incline */
    var panneau = $('.hero-panel');
    if (panneau) {
      panneau.addEventListener('pointermove', function (e) {
        var r = panneau.getBoundingClientRect();
        panneau.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 10) + 'deg');
        panneau.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - .5) * 10) + 'deg');
      });
      panneau.addEventListener('pointerleave', function () {
        panneau.style.setProperty('--rx', '0deg'); panneau.style.setProperty('--ry', '0deg');
      });
    }

    /* boutons « aimantés » */
    $$('.btn').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        if (b.classList.contains('is-off')) return;
        var r = b.getBoundingClientRect();
        b.style.translate = ((e.clientX - r.left - r.width / 2) * .2) + 'px ' + ((e.clientY - r.top - r.height / 2) * .3) + 'px';
      });
      b.addEventListener('pointerleave', function () { b.style.translate = ''; });
    });
  }

  /* ---------- Progression, retour en haut, frise du parcours ---------- */
  var prog = $('#progress'), haut = $('#haut'), tl = $('.timeline'), items = $$('.timeline li'), attend = false;
  var defiler = function () {
    attend = false;
    var max = h.scrollHeight - innerHeight;
    if (prog) prog.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
    if (haut) haut.classList.toggle('on', scrollY > 700);
    if (tl && !calme) {
      var r = tl.getBoundingClientRect();
      var q = Math.max(0, Math.min(1, (innerHeight * .65 - r.top) / r.height));
      tl.style.setProperty('--tl', q);
      items.forEach(function (li) { li.classList.toggle('on', li.getBoundingClientRect().top < innerHeight * .65); });
    }
  };
  addEventListener('scroll', function () { if (!attend) { attend = true; requestAnimationFrame(defiler); } }, { passive: true });
  addEventListener('resize', defiler);
  defiler();

  /* ---------- Chiffres qui comptent ---------- */
  var nombres = $$('.stat strong[data-count]');
  if (nombres.length && !calme && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var el = e.target, cible = +el.getAttribute('data-count'), suf = el.getAttribute('data-suffix') || '', t0 = null;
        (function pas(ts) {
          if (!t0) t0 = ts;
          var t = Math.min(1, (ts - t0) / 1400);
          el.textContent = Math.round((1 - Math.pow(1 - t, 3)) * cible) + suf;
          if (t < 1) requestAnimationFrame(pas);
        })(performance.now());
      });
    }, { threshold: .6 });
    nombres.forEach(function (el) { el.textContent = '0' + (el.getAttribute('data-suffix') || ''); io.observe(el); });
  }

  /* ---------- Ruban : on double le contenu pour une boucle sans à-coup ---------- */
  var ruban = $('.ruban-in');
  if (ruban && !calme) ruban.innerHTML += ruban.innerHTML;
})();
