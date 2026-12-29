// =====================================================================
//  Récompenses : quêtes du jour, badge du mois, azulejos (la monnaie),
//  coffres, boutique de Ñico et boucliers de série. Page #/premios.
//    M.evt(type, n) signale une action ; tout le reste en découle.
//  Tout est dans M.prog : azulejos, quetes {j, v, faites, coffre}, mois {AAAA-MM: n},
//  objets [], tenue {}, boucliers, geles {jour: 1}, coffres {}.
// =====================================================================
(function () {
  'use strict';
  const { t, tx, esc } = M;
  const BUT_MOIS = 20;
  const E = (fr, en) => ({ fr, en });

  // [type, but, emoji, texte, lien]
  const POOL = [
    [
      ['xp', 40, '⭐', E('Gagne 40 XP', 'Earn 40 XP'), '#/lecons'], ['xp', 60, '⭐', E('Gagne 60 XP', 'Earn 60 XP'), '#/lecons'], ['xp', 80, '⭐', E('Gagne 80 XP', 'Earn 80 XP'), '#/lecons'],
    ],
    [
      ['exo', 12, '✍️', E('Réussis 12 exercices', 'Get 12 exercises right'), '#/exercices'], ['seance', 1, '🎯', E('Termine une séance avec Ñico', 'Finish a session with Ñico'), '#/lecons'],
      ['combo', 5, '⚡', E('Enchaîne 5 bonnes réponses en séance', 'Get 5 right in a row in a session'), '#/lecons'], ['scene', 1, '🎬', E('Regarde une scène', 'Watch a scene'), '#/lecons'],
    ],
    [
      ['lecture', 1, '📰', E('Lis un article ou une histoire', 'Read an article or story'), '#/lectures'], ['jeu', 2, '🎴', E('Termine 2 jeux de vocabulaire', 'Finish 2 vocabulary games'), '#/vocabulaire'],
      ['sim', 1, '💬', E('Joue une conversation', 'Play a conversation'), '#/simulations'], ['conj', 10, '🔁', E('Conjugue 10 verbes sans faute', 'Conjugate 10 verbs correctly'), '#/conjugaison'],
      ['texte', 1, '🖋️', E('Écris et vérifie un texte', 'Write and check a text'), '#/redaccion'],
    ],
  ];
  // Douze badges, un par mois, chacun sur une fête ou une saison du monde hispanique.
  const MOIS = M.BADGES_MOIS = [
    ['👑', '#c9a227', E('Rois mages', 'Three Kings'), E('Le 6 janvier, les enfants d’Espagne et de plusieurs pays d’Amérique latine reçoivent les cadeaux des Rois mages.', 'On 6 January, children in Spain and several Latin American countries receive presents from the Three Kings.')],
    ['🎭', '#e0457b', E('Carnaval', 'Carnival'), E('Cadix chante, Barranquilla danse : le carnaval enflamme les deux rives de l’Atlantique.', 'Cádiz sings, Barranquilla dances: carnival lights up both sides of the Atlantic.')],
    ['🔥', '#e8553d', E('Fallas', 'Fallas'), E('À Valence, d’immenses figures sont brûlées dans la nuit du 19 mars.', 'In Valencia, giant figures are burned on the night of 19 March.')],
    ['📚', '#3b82f6', E('Jour du livre', 'Book Day'), E('Le 23 avril, on s’offre des livres et des roses en Catalogne.', 'On 23 April, people in Catalonia give each other books and roses.')],
    ['🪴', '#10a36f', E('Patios fleuris', 'Flowering patios'), E('En mai, Cordoue ouvre ses patios couverts de fleurs aux visiteurs.', 'In May, Córdoba opens its flower-filled patios to visitors.')],
    ['☀️', '#f2a516', E('Inti Raymi', 'Inti Raymi'), E('Le 24 juin, Cuzco célèbre le Soleil, comme au temps des Incas.', 'On 24 June, Cusco celebrates the Sun, as in Inca times.')],
    ['💃', '#d7263d', E('Guelaguetza', 'Guelaguetza'), E('En juillet, les régions d’Oaxaca, au Mexique, se rencontrent en musique et en danse.', 'In July, the regions of Oaxaca, Mexico, meet in music and dance.')],
    ['🌸', '#ec6fa9', E('Fête des fleurs', 'Flower Festival'), E('En août, les silleteros de Medellín défilent avec des fleurs sur le dos.', 'In August, the silleteros of Medellín parade with flowers on their backs.')],
    ['🍇', '#8b5cf6', E('Vendanges', 'Grape harvest'), E('En septembre, La Rioja fête les vendanges à Logroño.', 'In September, La Rioja celebrates the grape harvest in Logroño.')],
    ['🌕', '#4c5fd5', E('Lune d’octobre', 'October moon'), E('« De las lunas, la de octubre es la más hermosa », dit-on au Mexique.', '“De las lunas, la de octubre es la más hermosa”, they say in Mexico.')],
    ['💀', '#f28c28', E('Jour des morts', 'Day of the Dead'), E('Début novembre, le Mexique accueille ses défunts avec des fleurs orange, les cempasúchil.', 'In early November, Mexico welcomes its dead with orange cempasúchil flowers.')],
    ['🪅', '#0fa3a3', E('Posadas', 'Posadas'), E('Du 16 au 24 décembre, le Mexique fête les posadas, avec chants et piñatas.', 'From 16 to 24 December, Mexico celebrates the posadas with songs and piñatas.')],
  ];
  const BOUTIQUE = [
    ['tete', 'flor', 40, E('Fleur rouge', 'Red flower')], ['tete', 'boina', 40, E('Béret', 'Beret')], ['tete', 'gorra', 50, E('Casquette Ñ', 'Ñ cap')], ['tete', 'gorro', 50, E('Bonnet de fête', 'Holiday hat')], ['tete', 'sombrero', 80, E('Sombrero', 'Sombrero')], ['tete', 'corona', 250, E('Couronne', 'Crown')],
    ['yeux', 'gafas', 40, E('Lunettes', 'Glasses')], ['yeux', 'sol', 60, E('Lunettes de soleil', 'Sunglasses')],
    ['cou', 'bufanda', 40, E('Écharpe', 'Scarf')], ['cou', 'pajarita', 50, E('Nœud papillon', 'Bow tie')], ['cou', 'poncho', 90, E('Poncho', 'Poncho')], ['cou', 'capa', 150, E('Cape de héros', 'Hero cape')],
    ['peau', 'azul', 100, E('Ñico bleu', 'Blue Ñico')], ['peau', 'menta', 100, E('Ñico menthe', 'Mint Ñico')], ['peau', 'violeta', 100, E('Ñico violet', 'Violet Ñico')], ['peau', 'dorado', 200, E('Ñico doré', 'Golden Ñico')],
  ];

  // ------------------------------------------------------------------- sons
  let ctx = null;
  M.son = (nom) => {
    if (!M.lire('sons', true)) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume();
      const notes = { bien: [[660, 0], [880, 0.09]], mal: [[240, 0], [190, 0.12]], fete: [[523, 0], [659, 0.1], [784, 0.2], [1047, 0.32]], coffre: [[392, 0], [587, 0.1], [988, 0.22]] }[nom] || [];
      notes.forEach(([f, d]) => {
        const o = ctx.createOscillator(), g = ctx.createGain(), a = ctx.currentTime + d;
        o.type = nom === 'mal' ? 'sine' : 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(0.12, a + 0.015); g.gain.exponentialRampToValueAtTime(0.001, a + 0.28);
        o.connect(g).connect(ctx.destination); o.start(a); o.stop(a + 0.3);
      });
    } catch (e) { /* pas de son */ }
  };
  M.confettis = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const z = M.el(`<div class="confettis" aria-hidden="true">${Array.from({ length: 48 }, (_, i) => `<i style="left:${(i * 37) % 100}%;--c:${['#e8553d', '#f2a516', '#0fa3a3', '#8b5cf6'][i % 4]};--d:${((i * 13) % 20) / 20}s;--r:${(i * 71) % 360}deg"></i>`).join('')}</div>`);
    document.body.appendChild(z); setTimeout(() => z.remove(), 3600);
  };

  // --------------------------------------------------------- quêtes du jour
  const cleMois = () => M.aujourdhui().slice(0, 7);
  const quetes = () => { const j = M.jour(); return POOL.map((l, i) => { const [type, but, em, txt, lien] = l[(j * (i + 1) + Math.floor(j / l.length)) % l.length]; return { type, but, em, txt, lien, i }; }); };
  const etat = () => {
    const p = M.prog;
    if (!p.quetes || p.quetes.j !== M.aujourdhui()) p.quetes = { j: M.aujourdhui(), v: {}, faites: [], coffre: false };
    p.mois = p.mois || {}; p.objets = p.objets || []; p.tenue = p.tenue || {}; p.azulejos = p.azulejos || 0; p.boucliers = p.boucliers || 0; p.geles = p.geles || {}; p.coffres = p.coffres || {};
    return p;
  };
  M.crediter = (n) => { etat().azulejos += n; M.sauver(); majPuce(); };
  M.evt = (type, n = 1) => {
    const p = etat(), q = p.quetes;
    q.v[type] = type === 'combo' ? Math.max(q.v[type] || 0, n) : (q.v[type] || 0) + n;
    quetes().forEach((x) => {
      if (x.type !== type || q.faites.includes(x.i) || q.v[type] < x.but) return;
      q.faites.push(x.i); p.azulejos += 10;
      const avant = p.mois[cleMois()] || 0; p.mois[cleMois()] = avant + 1;
      M.toast(`🎯 ${t('pr.quete.ok')} +10 🔷`);
      if (avant + 1 === BUT_MOIS) { const b = MOIS[+cleMois().slice(5) - 1]; p.azulejos += 50; M.toast(`${b[0]} ${t('pr.badge.gagne', { n: tx(b[2]) })} +50 🔷`); M.confettis(); M.son('fete'); }
    });
    M.sauver(); majPuce();
  };

  // ------------------------------------------------- série et boucliers
  // Au démarrage : un bouclier couvre chaque jour manqué, s'il en reste assez pour tous.
  M.protegerSerie = () => {
    const p = etat(); if (!p.boucliers) return;
    const jour = (k) => { const d = new Date(); d.setDate(d.getDate() - k); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
    const vu = (k) => p.jours[jour(k)] || p.geles[jour(k)];
    let trou = 0; while (trou < 3 && !vu(trou + 1)) trou++;
    if (!trou || trou > p.boucliers || !vu(trou + 1)) return;
    for (let k = 1; k <= trou; k++) p.geles[jour(k)] = 1;
    p.boucliers -= trou; M.sauver(); M.toast(`🛡️ ${t('pr.bouclier.use')}`);
  };

  // ------------------------------------------------------------- affichage
  function majPuce() {
    const b = document.getElementById('puce-jeu'); if (!b) return;
    b.innerHTML = `<span>🔥 ${M.serie()}</span><span>🔷 ${etat().azulejos}</span>`; b.setAttribute('aria-label', t('pr.puce', { s: M.serie(), n: etat().azulejos }));
  }
  M.majPuce = majPuce;
  M.quetesHTML = () => {
    const p = etat(), q = p.quetes;
    return `<ul class="quetes">${quetes().map((x) => {
      const v = Math.min(q.v[x.type] || 0, x.but), ok = q.faites.includes(x.i);
      return `<li class="${ok ? 'ok' : ''}"><span class="quete-em">${ok ? '✅' : x.em}</span><div><a href="${x.lien}">${esc(tx(x.txt))}</a><div class="barre"><i style="width:${(v / x.but) * 100}%"></i></div></div><span class="petit">${v} / ${x.but}</span></li>`;
    }).join('')}</ul>
      <button class="btn ${q.faites.length === 3 && !q.coffre ? 'plein coffre-pret' : ''}" type="button" data-coffre-jour ${q.faites.length === 3 && !q.coffre ? '' : 'disabled'}>${q.coffre ? '✅ ' + t('pr.coffre.pris') : '🎁 ' + t('pr.coffre.jour', { n: q.faites.length })}</button>`;
  };
  document.addEventListener('click', (ev) => {
    if (!ev.target.closest('[data-coffre-jour]')) return;
    const q = etat().quetes; if (q.faites.length < 3 || q.coffre) return;
    q.coffre = true; M.ouvrirCoffre(20 + (M.jour() % 3) * 5, M.rafraichir);
  });
  // Un coffre : montant fixé d'avance, pas de tirage payant.
  M.ouvrirCoffre = (n, apres) => {
    M.crediter(n); M.son('coffre'); M.confettis();
    const d = M.el(`<dialog class="coffre verre"><div class="coffre-em">🎁</div><h2>+${n} 🔷</h2><p>${t('pr.coffre.ouvert')}</p><button class="btn plein" type="button">${t('pr.super')}</button></dialog>`);
    document.body.appendChild(d); d.addEventListener('close', () => { d.remove(); if (apres) apres(); }); d.querySelector('button').addEventListener('click', () => d.close()); d.showModal();
  };

  const nomMois = (i) => new Date(2026, i, 15).toLocaleDateString(M.lg(), { month: 'long' });
  M.medaille = (i, gagne) => { const [em, c] = MOIS[i]; return `<span class="medaille ${gagne ? '' : 'non'}" style="--c:${c}"><svg viewBox="0 0 100 100" aria-hidden="true">${[0, 30, 60].map((a) => `<rect x="17" y="17" width="66" height="66" rx="8" fill="var(--c)" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="33" fill="#fff" opacity=".9"/></svg><span>${em}</span></span>`; };
  M.badgeMoisHTML = () => {
    const p = etat(), i = +cleMois().slice(5) - 1, n = Math.min(p.mois[cleMois()] || 0, BUT_MOIS), b = MOIS[i];
    return `<div class="badge-mois">${M.medaille(i, n >= BUT_MOIS)}<div><b>${esc(tx(b[2]))}</b><p class="petit">${n >= BUT_MOIS ? '🏅 ' + t('pr.mois.gagne') : t('pr.mois.reste', { n, total: BUT_MOIS })}</p><div class="barre"><i style="width:${(n / BUT_MOIS) * 100}%"></i></div></div></div>`;
  };

  M.routes.premios = (main) => {
    const dessiner = () => {
      const p = etat(), i = +cleMois().slice(5) - 1, annee = cleMois().slice(0, 4);
      const autres = Object.keys(p.mois).filter((k) => !k.startsWith(annee) && p.mois[k] >= BUT_MOIS).sort();
      main.innerHTML = `
        <div class="titre-page"><div><h1>🏆 ${t('nav.premios')}</h1><p>${t('pr.intro')}</p></div>
          <div class="filtres" style="margin:0"><span class="puce">🔥 ${M.serie()} ${t('stat.serie')}</span><span class="puce">🔷 ${p.azulejos} azulejos</span><span class="puce">🛡️ ${p.boucliers}</span></div></div>
        <div class="du-jour">
          <section class="carte verre"><h2>🎯 ${t('pr.quetes')}</h2>${M.quetesHTML()}</section>
          <section class="carte verre"><h2>🏅 ${t('pr.mois')}</h2>${M.badgeMoisHTML()}<p class="petit" style="margin-top:14px">${esc(tx(MOIS[i][3]))}</p></section>
          <section class="carte verre nico-loge"><div class="nico-grand">${M.nico('content')}</div><p>${M.tx({ fr: 'Je suis Ñico, un ajolote du Mexique. Habille-moi !', en: 'I’m Ñico, an ajolote from Mexico. Dress me up!', vi: 'Mình là Ñico, một chú kỳ nhông Mexico. Chọn đồ cho mình đi!' })}</p></section>
        </div>
        <h2 class="section-titre">📅 ${t('pr.collection', { a: annee })}</h2>
        <div class="medailles">${MOIS.map((b, k) => { const ok = (p.mois[`${annee}-${String(k + 1).padStart(2, '0')}`] || 0) >= BUT_MOIS; return `<div class="medaille-case ${k === i ? 'courant' : ''}" title="${esc(tx(b[3]))}">${M.medaille(k, ok)}<b class="petit">${esc(nomMois(k))}</b><span class="petit doux">${esc(tx(b[2]))}</span></div>`; }).join('')}</div>
        ${autres.length ? `<p class="petit">${t('pr.anciens')} ${autres.map((k) => MOIS[+k.slice(5) - 1][0] + ' ' + k.slice(0, 4)).join(' · ')}</p>` : ''}
        <h2 class="section-titre">🛍️ ${t('pr.boutique')}</h2>
        <div class="boutique">
          <article class="carte verre objet"><div class="objet-vue" style="font-size:3.4rem">🛡️</div><h3>${t('pr.bouclier')}</h3><p class="petit doux">${t('pr.bouclier.aide')}</p>
            <button class="btn petit" type="button" data-bouclier ${p.boucliers >= 2 || p.azulejos < 40 ? 'disabled' : ''}>${p.boucliers >= 2 ? t('pr.max') : '40 🔷'}</button></article>
          ${BOUTIQUE.map(([slot, id, prix, nom]) => {
            const a = p.objets.includes(id), mis = p.tenue[slot] === id;
            return `<article class="carte verre objet ${mis ? 'mis' : ''}"><div class="objet-vue">${M.nico(a ? 'joie' : 'content', { [slot]: id })}</div><h3>${esc(tx(nom))}</h3>
              <button class="btn petit ${a ? '' : 'plein'}" type="button" data-objet="${id}" ${!a && p.azulejos < prix ? 'disabled' : ''}>${mis ? t('pr.enlever') : a ? t('pr.mettre') : prix + ' 🔷'}</button></article>`;
          }).join('')}</div>
        <p class="petit doux">${t('pr.virtuel')}</p>
        <label class="puce" style="cursor:pointer"><input type="checkbox" id="sons" ${M.lire('sons', true) ? 'checked' : ''}> 🔔 ${t('pr.sons')}</label>`;
      main.querySelector('#sons').addEventListener('change', (e) => { M.ecrire('sons', e.target.checked); M.son('bien'); });
      main.querySelector('[data-bouclier]').addEventListener('click', () => { if (p.azulejos < 40 || p.boucliers >= 2) return; p.azulejos -= 40; p.boucliers++; M.sauver(); M.son('coffre'); majPuce(); dessiner(); });
      main.querySelectorAll('[data-objet]').forEach((b) => b.addEventListener('click', () => {
        const [slot, id, prix] = BOUTIQUE.find((x) => x[1] === b.dataset.objet);
        if (!p.objets.includes(id)) { if (p.azulejos < prix) return; p.azulejos -= prix; p.objets.push(id); p.tenue[slot] = id; M.son('coffre'); M.confettis(); }
        else if (p.tenue[slot] === id) delete p.tenue[slot]; else p.tenue[slot] = id;
        const y = scrollY; M.sauver(); majPuce(); dessiner(); scrollTo(0, y);
      }));
    };
    dessiner();
  };
})();
