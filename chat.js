/* Gagazouu, le chat noir et blanc du portfolio de Selma CHABANE.
   Pour changer ce que dit le chat, modifie les textes ci-dessous (entre guillemets). */
(function () {
  'use strict';
  var MESSAGES = {
    bienvenue: 'Miaou ! Je suis Gagazouu, je t\u2019accompagne pendant ta visite. Clique sur moi quand tu veux !',
    sections: {
      accueil: 'Voici le portfolio de Selma. N\u2019h\u00e9site pas \u00e0 t\u00e9l\u00e9charger son CV !',
      presentation: 'Ici, Selma se pr\u00e9sente et raconte son parcours.',
      entreprise: 'L\u2019entreprise Dubernard : le lieu de son stage et de son alternance.',
      epreuves: 'Les \u00e9preuves du BTS : le tableau de synth\u00e8se E5 et les fiches E6.',
      ateliers: 'Les projets de Selma, professionnels et personnels. Clique sur les captures pour les agrandir.',
      veille: 'La veille technologique et juridique : ses outils et ses sources.',
      certifications: 'Ses certifications, avec les certificats \u00e0 t\u00e9l\u00e9charger.',
      contact: 'Une question ? Selma te r\u00e9pondra avec plaisir.'
    },
    clic: [
      'Miaou !', 'Ronron\u2026 \u00e7a fait du bien.', 'Tu cherches quelque chose ? Utilise le menu en haut.',
      'Un bon administrateur r\u00e9seau garde toujours un chat pr\u00e8s des serveurs.',
      'Psst : les boutons de t\u00e9l\u00e9chargement permettent de r\u00e9cup\u00e9rer les documents.',
      'J\u2019ai tout vu de ce portfolio, il est super.'
    ],
    reveil: 'Hm ? Je me suis assoupi\u2026 Miaou !'
  };

  var panneau;
  var chat = document.getElementById('chat');
  if (!chat) return;
  var calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bouton = document.getElementById('chat-bouton');
  var bulle = document.getElementById('chat-bulle');
  var texte = document.getElementById('chat-texte');
  var tais = document.getElementById('chat-tais');
  var pupilles = chat.querySelectorAll('.c-pupille');
  var muet = false, tBulle, tSommeil, dort = false, dernier = -1;
  try { muet = sessionStorage.getItem('chatMuet') === '1'; } catch (e) {}

  function dire(msg, duree) {
    clearTimeout(tBulle);
    texte.textContent = msg;
    bulle.hidden = false;
    tBulle = setTimeout(function () { bulle.hidden = true; }, duree || 6000);
  }
  function conseil(msg) { if (!muet && !dort && panneau.hidden) dire(msg, 5500); }

  /* clic sur le chat : ouvre / ferme la discussion */
  panneau = document.getElementById('chat-panel');
  bouton.addEventListener('click', function () {
    chat.classList.remove('saute'); void chat.offsetWidth; chat.classList.add('saute');
    reveiller(true);
    if (panneau.hidden) ouvrir(); else fermer();
  });
  document.getElementById('chat-ferme').addEventListener('click', fermer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panneau.hidden) fermer(); });

  tais.addEventListener('click', function () {
    muet = true; bulle.hidden = true;
    try { sessionStorage.setItem('chatMuet', '1'); } catch (e) {}
  });


  /* =====================================================================
     CHATBOT : Gagazouu répond à des questions sur Selma.
     Ce n'est pas une IA : ce sont des réponses préparées. Pour les modifier ou
     en ajouter, change la liste REPONSES ci-dessous (voir LISEZ-MOI.txt).
       mots : les mots à repérer dans la question (sans accents, en minuscules)
       texte : la réponse
       lien  : (facultatif) un bouton { nom, cible } qui mène à une section (#...)
     ===================================================================== */
  var EMAIL = 'selmachabane247@gmail.com';
  var LINKEDIN = 'https://www.linkedin.com/in/selma-chabane242007';
  var REPONSES = [
    { choix: 'Qui est Selma ?', mots: ['qui', 'presente', 'selma', 'toi', 'age'],
      texte: 'Selma Chabane a 20 ans. Elle prépare un BTS SIO option SISR à H3 Hitema, en alternance chez Dubernard. Elle se forme à l’administration des systèmes, des réseaux et à la cybersécurité.',
      lien: { nom: 'Voir sa présentation', cible: '#presentation' } },
    { choix: 'Sa formation', mots: ['formation', 'etude', 'ecole', 'hitema', 'bts', 'sio', 'sisr', 'diplome', 'bac', 'usthb', 'licence', 'parcours'],
      texte: 'BTS SIO option SISR à H3 Hitema (Paris), 2025 – 2027, en alternance : 3 jours en entreprise et 2 jours à l’école. Avant : licence 1 en informatique (développement web) à l’USTHB à Alger, et baccalauréat scientifique avec mention Très Bien (16,67).',
      lien: { nom: 'Voir son parcours', cible: '#presentation' } },
    { choix: 'Son entreprise', mots: ['entreprise', 'dubernard', 'alternance', 'stage', 'travail', 'societe', 'bezons', 'tuteur'],
      texte: 'Selma travaille chez Dubernard, à Bezons, spécialiste des matériels et services de sécurité incendie. Elle y a fait son stage (30 mars – 13 mai 2026), puis son alternance (3 septembre 2026 – 31 août 2027), au service informatique.',
      lien: { nom: 'Voir l’entreprise', cible: '#entreprise' } },
    { choix: 'Ses missions', mots: ['mission', 'poste', 'role', 'metier', 'fait', 'taches', 'teamviewer', 'support', 'assistance'],
      texte: 'Poste : support technicienne informatique. En alternance : assistance aux utilisateurs, installation et configuration de postes, sécurité des appareils (chiffrement, mots de passe, antivirus, mises à jour), projet RGPD, rédaction de rapports et d’instructions.',
      lien: { nom: 'Voir ses missions', cible: '#entreprise' } },
    { choix: 'Ses projets', mots: ['projet', 'realisation', 'rgpd', 'cnil', 'anssi', 'atelier', 'conformite'],
      texte: 'Son projet principal est le projet RGPD : la mise en conformité de l’entreprise (protection des données personnelles). Il est en cours ; elle en est à la cartographie des traitements. D’autres projets seront ajoutés.',
      lien: { nom: 'Voir ses projets', cible: '#ateliers' } },
    { choix: 'Ses certifications', mots: ['certif', 'certificat', 'secnum', 'cisco', 'cyber', 'securite', 'mooc'],
      texte: 'SecNumAcadémie (MOOC de l’ANSSI) : obtenue fin 2025. Cisco, cours de cybersécurité : validé. Les certificats sont à télécharger dans la section Certifications.',
      lien: { nom: 'Voir les certifications', cible: '#certifications' } },
    { choix: 'Ses épreuves', mots: ['epreuve', 'e5', 'e6', 'tableau', 'synthese', 'situation', 'fiche'],
      texte: 'Le tableau de synthèse E5 est à consulter et à télécharger dans la section Épreuves. Les fiches de situation E6 (Réseau et Système) seront ajoutées bientôt.',
      lien: { nom: 'Voir les épreuves', cible: '#epreuves' } },
    { choix: 'Télécharger le CV', mots: ['cv', 'curriculum', 'telecharger', 'document'],
      texte: 'Le bouton « Télécharger mon CV » est tout en haut, sur l’accueil.',
      lien: { nom: 'Aller à l’accueil', cible: '#accueil' } },
    { mots: ['bonjour', 'salut', 'coucou', 'hello', 'hey', 'bonsoir'],
      texte: 'Miaou, bonjour ! Je peux te parler de Selma : sa formation, son entreprise, ses projets, ses certifications. Choisis un sujet ou écris ta question.' },
    { mots: ['merci', 'super', 'parfait', 'genial'],
      texte: 'Avec plaisir ! Miaou. Si tu veux écrire à Selma, utilise le bouton « Contacter Selma ».' }
  ];
  var CONTACT_MOTS = ['contact', 'joindre', 'ecrire', 'mail', 'email', 'courriel', 'linkedin', 'message', 'recruter', 'embaucher', 'rendez', 'entretien'];

  var fil = document.getElementById('chat-fil'), choix = document.getElementById('chat-choix');
  var form = document.getElementById('chat-form'), saisie = document.getElementById('chat-saisie');
  var accueilFait = false;

  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function msg(qui, texte, actions) {
    var d = document.createElement('div');
    d.className = 'chat-msg ' + qui;
    var p = document.createElement('p'); p.textContent = texte; d.appendChild(p);
    (actions || []).forEach(function (a) {
      var el = document.createElement('a');
      el.className = 'chat-action'; el.textContent = a.nom; el.href = a.href;
      if (a.externe) { el.target = '_blank'; el.rel = 'noopener'; }
      else el.addEventListener('click', function () { if (window.matchMedia('(max-width:700px)').matches) fermer(); });
      d.appendChild(el);
    });
    fil.appendChild(d);
    fil.scrollTop = fil.scrollHeight;
  }
  function boutonsContact(question) {
    var corps = question ? 'Bonjour Selma,\n\n' + question + '\n\n' : 'Bonjour Selma,\n\n';
    return [
      { nom: 'Écrire un e-mail', href: 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Message depuis ton portfolio') + '&body=' + encodeURIComponent(corps) },
      { nom: 'LinkedIn', href: LINKEDIN, externe: true }
    ];
  }
  function repondre(q) {
    var n = norm(q), meilleur = null, score = 0;
    if (CONTACT_MOTS.some(function (m) { return n.indexOf(m) !== -1; })) {
      return msg('bot', 'Tu peux écrire à Selma par e-mail (' + EMAIL + ') ou la retrouver sur LinkedIn. Le bouton e-mail prépare un message pour toi.', boutonsContact(''));
    }
    REPONSES.forEach(function (r) {
      var s = 0;
      r.mots.forEach(function (m) { if (n.indexOf(m) !== -1) s++; });
      if (s > score) { score = s; meilleur = r; }
    });
    if (meilleur) {
      var acts = meilleur.lien ? [{ nom: meilleur.lien.nom, href: meilleur.lien.cible }] : [];
      return msg('bot', meilleur.texte, acts);
    }
    msg('bot', 'Hmm, je n’ai pas la réponse à celle-là. Je ne suis pas une vraie IA : je connais seulement ce qui est dans le portfolio. Tu peux poser ta question directement à Selma :', boutonsContact(q));
  }
  function poser(q) {
    q = q.trim(); if (!q) return;
    msg('moi', q); setTimeout(function () { repondre(q); }, 350);
  }
  function fabriquerChoix() {
    choix.textContent = '';
    REPONSES.filter(function (r) { return r.choix; }).concat([{ choix: 'Contacter Selma', contact: true }]).forEach(function (r) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = r.choix;
      b.addEventListener('click', function () {
        if (r.contact) { msg('moi', r.choix); setTimeout(function () { repondre('contact'); }, 350); }
        else poser(r.choix);
      });
      choix.appendChild(b);
    });
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); var q = saisie.value; saisie.value = ''; poser(q); });
  function ouvrir() {
    bulle.hidden = true; rentrer();
    panneau.hidden = false;
    if (!accueilFait) {
      accueilFait = true; fabriquerChoix();
      msg('bot', 'Miaou ! Je suis Gagazouu. Je réponds à tes questions sur Selma ou je t’aide à la contacter. Que veux-tu savoir ?');
    }
    setTimeout(function () { saisie.focus({ preventScroll: true }); }, 50);
  }
  function fermer() { panneau.hidden = true; bouton.focus({ preventScroll: true }); }


  /* =====================================================================
     GAGAZOUU EST ACTIF ET DRÔLE : petites blagues, tours sur lui-même,
     balades en bas de l'écran, ronron quand on le survole, etc.
     Pour changer les blagues, modifie la liste BLAGUES ci-dessous.
     ===================================================================== */
  var BLAGUES = [
    'Pourquoi les chats font de bons admins réseau ? Ils adorent surveiller les souris !',
    'Je suis un chat, mais mon adresse IP préférée, c’est 127.0.0.1 : chez moi.',
    'Mot de passe : 123456 ? Miaou non ! Selma m’a appris à faire mieux.',
    'Mon pare-feu à moi, c’est ma queue : personne ne passe !',
    'J’ai essayé de me connecter au Wi-Fi… il y avait trop de pattes dans les câbles.',
    'Un chat noir et blanc, c’est comme du binaire : 0 et 1.',
    'Selma fait de la cybersécurité. Moi, je protège surtout la gamelle.',
    'Sauvegarde tes fichiers ! Moi, j’ai 9 vies, pas tes données.',
    'Psst… clique sur moi pour poser une question sur Selma.',
    'Je dors 16 heures par jour. Selma, elle, fait du support informatique !'
  ];
  var derniereBlague = -1, dernierAlerte = 0, clics = [];
  var baseGauche = parseFloat(getComputedStyle(chat).left) || 14;
  var enMarche = false, finMarche;

  function bouge(nom, duree) {
    chat.classList.add(nom);
    setTimeout(function () { chat.classList.remove(nom); }, duree);
  }
  function libre() { return !dort && panneau.hidden && !document.hidden && !enMarche; }
  function blague() {
    if (muet) return;
    var i; do { i = Math.floor(Math.random() * BLAGUES.length); } while (i === derniereBlague);
    derniereBlague = i; dire(BLAGUES[i], 6500);
  }

  /* balade : il traverse le bas de l'écran puis s'arrête */
  function marche() {
    var max = Math.max(0, innerWidth - 200 - baseGauche);
    if (max < 120) return;
    var cible = Math.round(Math.random() * max);
    var pos = chat.getBoundingClientRect().left - baseGauche;
    var dist = Math.abs(cible - pos);
    if (dist < 80) return;
    var duree = dist / 70;
    enMarche = true; bulle.hidden = true;
    chat.classList.add('marche');
    chat.style.transition = 'transform ' + duree + 's linear';
    chat.style.transform = 'translateX(' + cible + 'px)';
    finMarche = setTimeout(arreter, duree * 1000 + 100);
  }
  function arreter() {
    clearTimeout(finMarche);
    if (!enMarche) return;
    var pos = chat.getBoundingClientRect().left - baseGauche;
    chat.style.transition = 'none';
    chat.style.transform = 'translateX(' + pos + 'px)';
    chat.classList.remove('marche'); enMarche = false;
  }
  function rentrer() {
    arreter();
    chat.style.transition = 'transform .5s ease';
    chat.style.transform = 'translateX(0)';
  }
  addEventListener('resize', function () {
    var pos = chat.getBoundingClientRect().left - baseGauche, max = Math.max(0, innerWidth - 200 - baseGauche);
    if (pos > max) rentrer();
  });
  bouton.addEventListener('click', function () { if (enMarche || chat.style.transform) rentrer(); });

  /* ronron au survol */
  var dernierRonron = 0;
  if (matchMedia('(hover:hover)').matches && !calme) {
    bouton.addEventListener('pointerenter', function () {
      var t = Date.now(); if (t - dernierRonron < 4000 || !panneau.hidden) return; dernierRonron = t;
      for (var k = 0; k < 3; k++) {
        (function (k) { setTimeout(function () {
          var c = document.createElement('span'); c.className = 'chat-coeur'; c.textContent = '♥';
          c.style.left = (24 + Math.random() * 44) + 'px'; chat.appendChild(c);
          setTimeout(function () { c.remove(); }, 1600);
        }, k * 250); })(k);
      }
      if (!muet && bulle.hidden && Math.random() < .5) dire('Ronron… ça fait du bien.', 2500);
    });
  }

  /* trop de clics : ça chatouille ! */
  bouton.addEventListener('click', function () {
    var t = Date.now(); clics = clics.filter(function (x) { return t - x < 2200; }); clics.push(t);
    if (clics.length >= 5) {
      clics = []; if (!panneau.hidden) fermer();
      bouge('tourne', 900); dire('Hihi, arrête, ça chatouille !', 3500);
    }
  });

  /* défilement très rapide */
  var yPrec = scrollY, tPrec = Date.now();
  addEventListener('scroll', function () {
    var t = Date.now(), dy = Math.abs(scrollY - yPrec), dt = t - tPrec;
    if (dt > 0 && dt < 120 && dy > 260 && t - dernierAlerte > 45000 && libre() && !muet) {
      dernierAlerte = t; bouge('saute', 500); dire('Wouaaah, doucement ! J’ai le vertige !', 3500);
    }
    yPrec = scrollY; tPrec = t;
  }, { passive: true });

  /* actions au hasard, toutes les 18 à 32 secondes */
  if (!calme) {
    (function boucleAction() {
      setTimeout(function () {
        if (libre()) {
          var a = Math.floor(Math.random() * 5);
          if (a === 0) blague();
          else if (a === 1) bouge('tourne', 900);
          else if (a === 2) { bouge('saute', 500); }
          else if (a === 3) bouge('penche', 1800);
          else { if (!muet) dire('Petite patrouille !', 2200); setTimeout(marche, 700); }
        }
        boucleAction();
      }, 18000 + Math.random() * 14000);
    })();
  }

  /* les yeux suivent le curseur */
  var tete = chat.querySelector('.c-tete');
  addEventListener('pointermove', function (e) {
    reveiller();
    if (calme || dort) return;
    var r = tete.getBoundingClientRect();
    var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    var d = Math.sqrt(dx * dx + dy * dy) || 1, k = Math.min(1, d / 220) * 3.4;
    pupilles.forEach(function (p) { p.style.transform = 'translate(' + (dx / d * k) + 'px,' + (dy / d * k) + 'px)'; });
  }, { passive: true });

  /* clignement des yeux */
  if (!calme) {
    (function cligne() {
      setTimeout(function () {
        if (!dort) { chat.classList.add('cligne'); setTimeout(function () { chat.classList.remove('cligne'); }, 140); }
        cligne();
      }, 2500 + Math.random() * 3500);
    })();
  }

  /* sommeil après un moment sans bouger */
  function reveiller(avecMessage) {
    clearTimeout(tSommeil);
    if (dort) { dort = false; chat.classList.remove('dort'); if (!avecMessage) dire(MESSAGES.reveil, 3000); }
    if (!calme) tSommeil = setTimeout(function () { dort = true; chat.classList.add('dort'); bulle.hidden = true; }, 30000);
  }
  ['scroll', 'keydown', 'pointerdown'].forEach(function (ev) { addEventListener(ev, function () { reveiller(); }, { passive: true }); });
  reveiller(true);

  /* messages quand on arrive dans une section */
  var vues = {};
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        var id = e.target.id;
        if (e.isIntersecting && !vues[id] && MESSAGES.sections[id]) {
          vues[id] = true;
          if (id !== 'accueil') conseil(MESSAGES.sections[id]);
        }
      });
    }, { threshold: .35 });
    Object.keys(MESSAGES.sections).forEach(function (id) { var s = document.getElementById(id); if (s) obs.observe(s); });
  }

  /* message de bienvenue, une fois l'accueil visible */
  var h = document.documentElement;
  (function attendre(n) {
    if (h.classList.contains('intro-on') && n < 120) return setTimeout(function () { attendre(n + 1); }, 500);
    setTimeout(function () { conseil(MESSAGES.bienvenue); }, 1800);
  })(0);
})();
