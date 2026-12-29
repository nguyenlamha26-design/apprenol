// =====================================================================
//  Conversations en 3D : #/inmersion/<id>
//  Même contenu que le mode classique (SIMULATIONS), joué dans un lieu 3D
//  (modules/mundo3d.js) avec prononciation mot à mot (modules/palabras.js).
//  Sans WebGL, la conversation fonctionne quand même, sur un décor simple.
// =====================================================================
(function () {
  'use strict';
  const { t, tx, esc } = M;
  const Reco = window.SpeechRecognition || window.webkitSpeechRecognition;

  // Lieu 3D de chaque conversation (les nouvelles le précisent : lieu3d).
  const REGLES = [
    ['panaderia', /^panaderia/], ['farmacia', /^farmacia/], ['restaurante', /restaurante|pizzeria|suegros|brindis/], ['playa', /chiringuito|playa|tortugas/], ['gimnasio', /gimnasio|clase-baile|cancha/], ['estacion', /^tren-|autobus|objetos-perdidos/],
    ['hospital', /medico|urgencias|dentista|fisio|bioetica|etica|optica|veterinario/], ['banco', /^banco/],
    ['escuela', /^clase|escuela|tutoria|reunion-padres|primer-dia|tesis|biblioteca|conferencia|estatua/], ['aeropuerto', /checkin|maleta|vuelo|barco|excursion/],
    ['hotel', /hotel|queja-cancun|hostal|ibiza|camping|museo-bogota|comisaria/], ['mercado', /mercado|mercadillo|fruteria|floristeria|jugos|kiosco|huerto/],
    ['cafe', /cafe|heladeria|critica-teatro/],
    ['tienda', /ropa|zapateria|tienda|libreria|juguetes|ferreteria|lavanderia|peluqueria|tatuaje|bici|coche|concesionario|correos|mecanico|guitarra/],
    ['calle', /direcciones|taxi|parque|perdido|vecinos|asamblea|ruinas|guardaparques|boda|fiesta-mexico|cine|cuentos|agua-mineria|periodista|taller|cumple|placas/],
    ['casa', /casa|familia|piso|alquiler|cocina|receta|vecino|ruido|llaves|fianza|herencia|companero|llamada|hija|adoptar|reforma|reportaje|traductora/],
  ];
  M.lieu3d = (s) => s.lieu3d || (REGLES.find((r) => r[1].test(s.id)) || ['oficina'])[0];
  const LIEUX = M.LIEUX = [['panaderia', '🥖'], ['escuela', '🏫'], ['banco', '🏦'], ['hospital', '🏥'], ['avion', '✈️'], ['aeropuerto', '🧳'], ['cafe', '☕'], ['mercado', '🍊'], ['hotel', '🛎️'], ['tienda', '🛍️'], ['calle', '⛲'], ['casa', '🛋️'], ['oficina', '💼'], ['farmacia', '💊'], ['restaurante', '🥘'], ['playa', '🏖️'], ['gimnasio', '🏋️'], ['estacion', '🚆']];
  M.emojiLieu = (id) => (LIEUX.find((l) => l[0] === id) || ['', '📍'])[1];

  // Compare ce qui a été dit au modèle, mot par mot.
  const net = (m) => M.normaliser(m).replace(/\s+/g, ' ').trim();
  const proche = (a, b) => {
    if (a === b) return true; if (Math.min(a.length, b.length) < 4) return false;
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(q[j - 1] + 1, p[j] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; }
    return p[b.length] <= (Math.max(a.length, b.length) > 7 ? 2 : 1);
  };
  M.comparerDit = (dit, modele) => {
    const d = net(dit).split(' ').filter(Boolean), m = net(modele).split(' ').filter(Boolean), reste = d.slice();
    const vus = m.map((x) => { const i = reste.findIndex((y) => proche(x, y)); if (i < 0) return false; reste.splice(i, 1); return true; });
    const ok = vus.filter(Boolean).length;
    return { score: m.length ? (2 * ok) / (m.length + d.length) : 0, manque: m.filter((_, i) => !vus[i]) };
  };

  // Mots à étudier : ceux que la scène précise, sinon les mots du vocabulaire entendus dans la scène.
  M.sansArticle = (m) => m.replace(/^(?:el\/la|el|la|los|las|un|una) /i, '');
  let index = null;
  M.motConnu = (es) => {
    if (!index) { index = new Map(); VOCAB.forEach((th) => th.mots.forEach((m) => { const k = net(M.sansArticle(m.es)); if (!index.has(k)) index.set(k, m); })); }
    for (const x of es.split(',')) { const k = net(M.sansArticle(x.trim())), m = index.get(k) || index.get(k.replace(/s$/, '')) || index.get(k.replace(/es$/, '')); if (m) return m; } return null;
  };
  M.motsScene = (s) => {
    if (s.mots) return s.mots; const vus = new Map();
    s.etapes.flatMap((e) => [e.pnj].concat(e.options.filter((o) => o.note === 2))).concat([s.fin]).forEach((p) => M.decouper(p.es).forEach(({ m }) => {
      if (m.length < 4) return; const o = M.motConnu(m); if (o && /^(el|la|los|las|el\/la) /i.test(o.es) && o.es.split(' ').length < 4) vus.set(o.es, o);
    }));
    return [...vus.values()].sort((a, b) => M.boite(a) - M.boite(b)).slice(0, 6);
  };

  M.routes.inmersion = (main, [id]) => {
    const s = SIMULATIONS.find((x) => x.id === id);
    if (!s) { location.hash = '#/simulations'; return; }
    const VOZ = M.perfilVoz(s.pnj), YO = { g: M.lire('3d.moi', 'm'), edad: 'joven', nom: 'yo', pasComo: () => (M.choisirVoix(s.voix, VOZ) || {}).name };
    const lieu = M.lieu3d(s), total = s.etapes.length;
    let phon = M.lire('3d.phon', true), cacher = M.lire('3d.cacher', false), monde = null, ferme = false;
    let etape = 0, points = 0, essais = 0, etat = 'attente', trad = { pnj: false, moi: false }, stopMicro = null, minuteur = [];
    const apres = (f, ms) => { const k = setTimeout(() => { if (!ferme) f(); }, ms); minuteur.push(k); };

    main.innerHTML = `
      <div class="m3d" data-lieu="${lieu}">
        <div class="m3d-scene" id="m3d-scene"><div class="m3d-attente"><span>${M.emojiLieu(lieu)}</span><p>${t('3d.charge')}</p></div></div>
        <div class="m3d-haut">
          <a class="m3d-rond" href="#/simulations" aria-label="${esc(t('nav.simulations'))}" title="${esc(t('nav.simulations'))}">←</a>
          <div class="m3d-titre"><h1>${esc(tx(s.titre))}</h1><p>🎯 ${esc(tx(s.objectif))}</p></div>
          <button type="button" class="m3d-rond m3d-promenade ${M.lire('3d.anim', true) ? 'actif' : ''}" data-anim aria-pressed="${M.lire('3d.anim', true)}" aria-label="${esc(t('3d.anim'))}" title="${esc(t('3d.anim'))}">🚶</button>
          <button type="button" class="m3d-rond m3d-promenade" data-promenade aria-label="${esc(t('3d.explorer'))}" title="${esc(t('3d.explorer'))}">🔎</button>
          <div class="m3d-points" role="img" aria-label="${esc(t('3d.etape', { n: 1, max: total }))}">${s.etapes.map(() => '<i></i>').join('')}</div>
        </div>
        <div class="m3d-evt cache" role="status"></div>
        <section class="m3d-carte m3d-pnj" aria-live="polite"></section>
        <section class="m3d-carte m3d-moi"></section>
      </div>`;
    const $ = (q) => main.querySelector(q), boite = $('#m3d-scene'), cPnj = $('.m3d-pnj'), cMoi = $('.m3d-moi'), pilule = $('.m3d-evt');
    const jeton = M.vue3d = {}; document.body.classList.add('en-3d');

    // ------------------------------------------------------- petite bulle de sens
    const bulle = M.el('<div class="bulle-mot verre cache" role="status"></div>'); document.body.appendChild(bulle);
    const montrer = (html, x, y) => { bulle.innerHTML = html; bulle.classList.remove('cache'); const l = bulle.offsetWidth, h = bulle.offsetHeight; bulle.style.left = Math.max(8, Math.min(innerWidth - l - 8, x - l / 2)) + scrollX + 'px'; bulle.style.top = (y - h - 10 > 8 ? y - h - 10 : y + 34) + scrollY + 'px'; clearTimeout(montrer.k); montrer.k = setTimeout(() => bulle.classList.add('cache'), 4200); };
    main.addEventListener('click', (e) => {
      const b = e.target.closest('.mm-mot'); if (!b) return;
      const m = b.dataset.mot, o = M.sens(m), r = b.getBoundingClientRect(); M.dire(m, s.voix, 0.8, b.closest('.m3d-moi') ? YO : VOZ);
      montrer(`<b>${esc(m)}</b>${o && o.base && o.base !== m.toLowerCase() ? ` <span class="doux">← ${esc(o.base)}</span>` : ''}<br>${o ? M.trad(o) : /^\d/.test(m) ? esc(m) : t('3d.sansmot')}`, r.left + r.width / 2, r.top);
    });

    // ------------------------------------------------------------- monde 3D
    const marges = () => { boite.dataset.marges = JSON.stringify(innerWidth >= 900 ? [0.015, 0.085] : [0, 0]); if (monde) monde.recadrer(); };
    marges(); window.addEventListener('resize', marges);
    M.mundo3d(boite, { lieu, pnj: s.pnj, id: s.id, anime: M.lire('3d.anim', true), moi: YO.g }).catch(() => null).then((w) => {
      if (ferme) { if (w) w.fermer(); return; }
      monde = w; const a = boite.querySelector('.m3d-attente');
      if (w) { a.remove(); w.surMot = (m, x, y) => { if (/explo|chasse/.test(etat)) { M.dire(nomDe(m), s.voix, 0.8, VOZ); if (etat === 'explo') trouve(m); const q = boite.getBoundingClientRect(); montrer(`<b>${esc(m.es)}</b> <span class="api">${esc(M.pronunciar(nomDe(m), s.voix))}</span><br>${M.trad(m)}`, q.left + x, q.top + y); return; } const r = boite.getBoundingClientRect(); M.dire(m.es.split(',')[0], s.voix, 0.8, VOZ); montrer(`<b>${esc(m.es)}</b> <span class="api">${esc(M.pronunciar(m.es.split(',')[0], s.voix))}</span><br>${M.trad(m)}`, r.left + x, r.top + y); }; if (window.speechSynthesis) boite.title = t('3d.touche'); }
      else a.innerHTML = `<span style="font-size:5rem">${s.pnj.emoji}</span><p>${t('3d.sans')}</p>`;
      debut();
    });
    const fermer = () => { if (ferme) return; ferme = true; minuteur.forEach(clearTimeout); if (stopMicro) stopMicro(); if (monde) monde.fermer(); bulle.remove(); window.removeEventListener('resize', marges); document.removeEventListener('keydown', clavier); document.removeEventListener('keyup', clavier); window.removeEventListener('blur', lacher); if (M.vue3d === jeton) { document.body.classList.remove('en-3d'); if (window.speechSynthesis) speechSynthesis.cancel(); } };
    window.addEventListener('hashchange', fermer, { once: true });
    // Changer de langue ou de thème redessine la page sans changer d'adresse.
    const veille = new MutationObserver(() => { if (!boite.isConnected) { veille.disconnect(); fermer(); } }); veille.observe(main, { childList: true });

    // ------------------------------------------------------------- voix
    const nu = (p) => p.replace(/\(.*?\)/g, '').trim(), duree = (p) => Math.max(1.3, p.length * 0.072);
    const pnjParle = (p) => { M.dire(nu(p), s.voix, null, VOZ); if (monde) monde.parler(duree(nu(p))); };
    const mots = (p) => `<p class="m3d-phrase ${phon ? '' : 'sans-api'}" lang="es">${M.motsHTML(nu(p), s.voix).replace(/<button type="button" class="mm-mot" data-mot="([^"]*)"/g, (x, m) => (MOTS.some((o) => estMot(m, o)) ? x.replace('mm-mot"', 'mm-mot neuf"') : x))}</p>`;
    const outils = (qui) => `<div class="m3d-outils">
        <button type="button" class="m3d-rond" data-o="dire" title="${esc(t('ecouter'))}" aria-label="${esc(t('ecouter'))}">🔊</button>
        <button type="button" class="m3d-rond" data-o="lent" title="${esc(t('3d.lent'))}" aria-label="${esc(t('3d.lent'))}">🐢</button>
        <button type="button" class="m3d-rond ${trad[qui] ? 'actif' : ''}" data-o="trad" aria-pressed="${trad[qui]}" title="${esc(t('3d.trad'))}" aria-label="${esc(t('3d.trad'))}">🌐</button>
        <button type="button" class="m3d-rond ${phon ? 'actif' : ''}" data-o="phon" aria-pressed="${phon}" title="${esc(t('3d.phon'))}" aria-label="${esc(t('3d.phon'))}">Aa</button>
        ${qui === 'moi' ? `<button type="button" class="m3d-rond ${cacher ? 'actif' : ''}" data-o="cacher" aria-pressed="${cacher}" title="${esc(t('3d.cacher'))}" aria-label="${esc(t('3d.cacher'))}">🙈</button>` : ''}
      </div>`;
    const brancher = (carte, qui, phrase, redessiner) => carte.querySelectorAll('[data-o]').forEach((b) => b.addEventListener('click', () => {
      const o = b.dataset.o;
      if (o === 'dire' || o === 'lent') { M.dire(nu(phrase()), s.voix, o === 'lent' ? 0.6 : undefined, qui === 'pnj' ? VOZ : YO); if (monde) monde[qui === 'pnj' ? 'parler' : 'jeSuis'](duree(nu(phrase())) * (o === 'lent' ? 1.5 : 1)); }
      if (o === 'trad') { trad[qui] = !trad[qui]; redessiner(); }
      if (o === 'cacher') { cacher = !cacher; M.ecrire('3d.cacher', cacher); redessiner(); }
      if (o === 'phon') { phon = !phon; M.ecrire('3d.phon', phon); main.querySelectorAll('.m3d-phrase').forEach((p) => p.classList.toggle('sans-api', !phon)); main.querySelectorAll('[data-o="phon"]').forEach((x) => { x.classList.toggle('actif', phon); x.setAttribute('aria-pressed', phon); }); }
      const c = carte.querySelector(`[data-o="${o}"]`); if (c) c.focus();
    }));


    // ------------------------------------------------- avant de parler : le menu
    const MOTS = M.motsScene(s), carteSeule = (html) => { cPnj.innerHTML = ''; bulle.classList.add('cache'); cMoi.innerHTML = html; cMoi.querySelectorAll('[data-va]').forEach((b) => b.addEventListener('click', () => ALLER[b.dataset.va]())); };
    const boutons = (l) => `<div class="m3d-menu">${l.filter((x) => x && (x !== 'explorer' || monde) && (x !== 'etudier' || MOTS.length > 2)).map((x, i) => `<button type="button" class="btn ${i ? '' : 'plein'}" data-va="${x}">${{ parler: '💬 ' + t('3d.parler'), etudier: '📖 ' + t('3d.etudier', { n: MOTS.length }), explorer: '🔎 ' + t('3d.explorer'), chasse: '🎯 ' + t('3d.chasse'), quiz: '🃏 ' + t('3d.quiz') }[x]}</button>`).join('')}</div>`;
    const ALLER = { parler: () => { finExplo(); if (etape >= total) { fermer(); M.routes.inmersion(main, [id]); return; } retour = null; tour(); }, etudier: () => { finExplo(); etudier(0); }, explorer: () => explorer(), chasse: () => chasse(), quiz: () => { finExplo(); quiz(); } };
    function accueil() {
      etat = 'accueil';
      carteSeule(`<header><b>🎬 ${esc(s.es)}</b> ${M.puceNiv(s.niveau)} <span class="drapeau">${s.drapeau}</span></header><p class="m3d-contexte">${esc(tx(s.contexte))}</p>${boutons(['parler', 'etudier', 'explorer'])}<div class="m3d-qui" role="group" aria-label="${esc(t('voz.moi'))}"><span>${t('voz.moi')}</span>${['f', 'm'].map((g) => `<button type="button" class="${YO.g === g ? 'actif' : ''}" data-yo="${g}" aria-pressed="${YO.g === g}">${g === 'f' ? '👩' : '👨'} ${t('voz.e' + (g === 'f' ? 0 : 1))}</button>`).join('')}</div>`);
      cMoi.querySelectorAll('[data-yo]').forEach((b) => b.addEventListener('click', () => { if (b.dataset.yo === YO.g) return; M.ecrire('3d.moi', b.dataset.yo); fermer(); M.routes.inmersion(main, [id]); }));
    }

    // ------------------------------------------------- étudier les mots de la scène
    const nomDe = (m) => m.es.split(',')[0], phrases = s.etapes.flatMap((e) => [e.pnj].concat(e.options.filter((o) => o.note === 2))).concat([s.fin]);
    const inf = (x) => x.replace(/r?se$/, (q) => (q[0] === 'r' ? 'r' : q)), estMot = (x, m) => { const a = net(x), b = net(M.sansArticle(nomDe(m))), v = /r(se)?$/.test(b) && M.sens(x); if (v && v.base && inf(net(v.base)) === inf(b)) return true; return a === b || a === b + 's' || a === b + 'es' || (b.length > 4 && a.length > 4 && a.replace(/[aeo]?s?$/, '') === b.replace(/[aeo]?s?$/, '')); };
    const exemple = (m) => phrases.find((p) => M.decouper(p.es).some((x) => estMot(x.m, m))) || phrases.find((p) => net(p.es).includes(net(M.sansArticle(nomDe(m))))) || (window.EJEMPLOS || {})[nomDe(m)];
    const prononcer = (m, v) => { M.dire(nomDe(m), s.voix, v || 0.85, VOZ); if (monde) monde.parler(1.2); };
    function etudier(i) {
      etat = 'etude'; if (i >= MOTS.length) return quiz(); const m = MOTS[i], ex = exemple(m);
      carteSeule(`<header><b>📖 ${t('3d.mot', { n: i + 1, max: MOTS.length })}</b><button type="button" class="m3d-lien" data-va="parler">💬 ${t('3d.parler')} →</button></header>
        <div class="m3d-mot"><span aria-hidden="true">${m.em || '🔤'}</span><div><b lang="es">${esc(nomDe(m))}</b> <i class="api">${esc(M.pronunciar(nomDe(m), s.voix))}</i><p>${M.trad(m)}</p></div></div>
        ${ex ? `<p class="m3d-exemple"><q lang="es">${esc(ex.es)}</q><br><span class="doux">${M.trad(ex)}</span></p>` : ''}
        <div class="m3d-bas"><div class="m3d-outils"><button type="button" class="m3d-rond" data-e="1" title="${esc(t('ecouter'))}" aria-label="${esc(t('ecouter'))}">🔊</button><button type="button" class="m3d-rond" data-e="0.55" title="${esc(t('3d.lent'))}" aria-label="${esc(t('3d.lent'))}">🐢</button>${i ? `<button type="button" class="m3d-rond" data-n="${i - 1}" aria-label="${esc(t('3d.motavant'))}" title="${esc(t('3d.motavant'))}">←</button>` : ''}</div>
          <button type="button" class="btn plein" data-n="${i + 1}">${t(i + 1 < MOTS.length ? '3d.motsuivant' : '3d.quiz')} →</button></div>`);
      cMoi.querySelectorAll('[data-e]').forEach((b) => b.addEventListener('click', () => prononcer(m, +b.dataset.e === 1 ? 0.85 : 0.55)));
      cMoi.querySelectorAll('[data-n]').forEach((b) => b.addEventListener('click', () => etudier(+b.dataset.n))); cMoi.querySelector('.plein').focus({ preventScroll: true });
      prononcer(m); if (monde) monde.montrer(m.es);
    }
    function quiz() {
      etat = 'etude'; const file = M.melanger(MOTS.map((m, i) => ({ m, k: i % 3 }))); let bons = 0, fait = 0; const max = file.length;
      const poser = () => {
        if (!file.length) {
          M.prog.jeux++; M.gagner(5 + bons * 2, t('3d.quiz')); M.evt('jeu'); M.son('fete'); if (monde) monde.geste('si');
          carteSeule(`<header><b>🃏 ${t('3d.quiz')}</b></header><div class="m3d-etoiles">${bons === max ? '🏆' : '👏'}</div><p style="text-align:center">${t('quiz.score', { n: bons, total: max })}</p>${boutons(['parler', 'explorer', 'quiz'])}`); return;
        }
        const { m, k, bis } = file.shift(), choix = M.melanger([m].concat(M.melanger(MOTS.filter((x) => x !== m)).slice(0, 2)));
        carteSeule(`<header><b>🃏 ${t('3d.quiz')}</b><span class="doux">${Math.min(max, fait + 1)}/${max}</span></header>
          <p class="m3d-question">${k === 0 ? `<b lang="es">${esc(nomDe(m))}</b>` : k === 1 ? `${m.em || ''} <b>${M.trad(m)}</b>` : `<button type="button" class="m3d-rond" data-e aria-label="${esc(t('ecouter'))}">🔊</button> ${t('3d.quel')}`}</p>
          <div class="m3d-choix trois">${choix.map((c, i) => `<button type="button" class="option" data-c="${i}">${k === 0 ? M.trad(c) : `<span lang="es">${esc(nomDe(c))}</span>`}</button>`).join('')}</div>`);
        const e = cMoi.querySelector('[data-e]'); if (e) e.addEventListener('click', () => prononcer(m)); if (k !== 1) prononcer(m);
        cMoi.querySelectorAll('[data-c]').forEach((b) => b.addEventListener('click', () => {
          const c = choix[+b.dataset.c], juste = c === m; cMoi.querySelectorAll('[data-c]').forEach((x) => { x.disabled = true; if (choix[+x.dataset.c] === m) x.classList.add('juste'); }); if (!juste) b.classList.add('faux');
          M.son(juste ? 'bien' : 'mal'); if (!bis) { M.noterMot(m, juste); fait++; if (juste) bons++; } if (!juste) file.push({ m, k: 0, bis: true }); if (k === 1) prononcer(m); if (monde) monde.geste(juste ? 'si' : 'no'); apres(poser, juste ? 1000 : 2000);
        }));
      }; poser();
    }

    // ------------------------------------------------- se promener et trouver les mots
    let vus = new Set(M.lire('3d.vus.' + lieu, [])), reprise = null, cible = null;
    const finExplo = () => { if (monde) { monde.explorer(false); monde.surTouche = null; monde.surPnj = null; } cible = null; reprise = null; main.firstElementChild.classList.remove('explo'); };
    const connu = (mot) => M.motConnu(mot.es);
    function explorer() {
      if (!monde) return; const O = monde.objets; if (!reprise) reprise = { moi: tour2, accueil, etude: accueil, fin: terminee }[etat] || accueil;
      etat = 'explo'; cible = null; monde.explorer(true); main.firstElementChild.classList.add('explo'); O.forEach((o) => monde.vu(o.mot.es, !vus.has(o.mot.es))); monde.surPnj = () => quitter();
      const n = O.filter((o) => vus.has(o.mot.es)).length;
      carteSeule(`<header><b>🔎 ${t('3d.trouves', { n, max: O.length })}</b><button type="button" class="m3d-lien" data-q>✕ ${t('3d.finexplo')}</button></header>
        <p class="doux m3d-aide">${t('3d.explorer.aide')}</p>
        <div class="m3d-puces">${O.map((o) => `<button type="button" class="${vus.has(o.mot.es) ? 'vu' : ''}" data-m="${esc(o.mot.es)}">${vus.has(o.mot.es) ? `<b lang="es">${esc(nomDe(o.mot))}</b>` : M.trad(o.mot)}</button>`).join('')}</div>${boutons(['chasse', 'parler'].slice(0, etape ? 1 : 2))}`);
      cMoi.querySelector('[data-q]').addEventListener('click', quitter);
      cMoi.querySelectorAll('[data-m]').forEach((b) => b.addEventListener('click', () => { const o = O.find((x) => x.mot.es === b.dataset.m); if (vus.has(o.mot.es)) { const r = b.getBoundingClientRect(); prononcer(o.mot); montrer(`<b>${esc(o.mot.es)}</b> <span class="api">${esc(M.pronunciar(nomDe(o.mot), s.voix))}</span><br>${M.trad(o.mot)}`, r.left + r.width / 2, r.top); } else monde.montrer(o.mot.es); }));
    }
    const quitter = () => { const f = reprise || accueil; finExplo(); f(); };
    const tour2 = () => { etat = 'moi'; carteePnj(); carteMoi(); };
    function trouve(mot) {
      if (vus.has(mot.es)) return; vus.add(mot.es); M.ecrire('3d.vus.' + lieu, [...vus]); const c = connu(mot); if (c && !M.boite(c)) M.noterMot(c, true);
      M.son('bien'); if (etat === 'explo') explorer(); if (monde.objets.every((o) => vus.has(o.mot.es))) { M.gagner(15, t('3d.toustrouves')); M.toast('🏅 ' + t('3d.toustrouves')); M.confettis(); }
    }
    function chasse() {
      const liste = M.melanger(monde.objets).slice(0, 5), max = liste.length; let i = -1, bons = 0, rate = false; if (!reprise) reprise = accueil; etat = 'chasse'; monde.explorer(true); monde.surPnj = null; main.firstElementChild.classList.add('explo'); monde.objets.forEach((o) => monde.vu(o.mot.es, false));
      const suivant = () => {
        if (etat !== 'chasse') return; i++; rate = false;
        if (i >= max) { cible = null; monde.surTouche = null; M.prog.jeux++; M.gagner(5 + bons * 2, t('3d.chasse')); M.evt('jeu'); M.son('fete'); etat = 'explo'; carteSeule(`<header><b>🎯 ${t('3d.chasse')}</b></header><div class="m3d-etoiles">${bons === max ? '🏆' : '👏'}</div><p style="text-align:center">${t('quiz.score', { n: bons, total: max })}</p>${boutons(['chasse', 'explorer'])}<button type="button" class="m3d-lien" data-q>✕ ${t('3d.finexplo')}</button>`); cMoi.querySelector('[data-q]').addEventListener('click', quitter); return; }
        cible = liste[i].mot; const nom = nomDe(cible), q = `¿Dónde ${/^(los|las) /.test(nom) ? 'están' : 'está'} ${nom}?`;
        carteSeule(`<header><b>🎯 ${i + 1}/${max}</b><button type="button" class="m3d-lien" data-q>✕ ${t('3d.finexplo')}</button></header><p class="m3d-question"><button type="button" class="m3d-rond" data-r aria-label="${esc(t('ecouter'))}">🔊</button> <b lang="es">${esc(q)}</b></p><p class="doux m3d-aide" role="status">${t('3d.chasse.aide')}</p><button type="button" class="btn petit" data-h>💡 ${t('3d.trad')}</button>`);
        const dis = () => { M.dire(q, s.voix, null, VOZ); monde.parler(duree(q)); }; dis(); cMoi.querySelector('[data-r]').addEventListener('click', dis); cMoi.querySelector('[data-q]').addEventListener('click', quitter);
        cMoi.querySelector('[data-h]').addEventListener('click', (e) => { rate = true; e.currentTarget.outerHTML = `<p class="m3d-trad">${M.trad(cible)}</p>`; });
      };
      monde.surTouche = (mot) => {
        if (!cible || etat !== 'chasse') return; const ok = mot.es === cible.es, a = cMoi.querySelector('.m3d-aide'); M.son(ok ? 'bien' : 'mal'); monde.geste(ok ? 'si' : 'no');
        if (ok) { const c = connu(cible); if (c) M.noterMot(c, !rate); if (!rate) bons++; vus.add(cible.es); M.ecrire('3d.vus.' + lieu, [...vus]); cible = null; if (a) a.innerHTML = `✅ <b lang="es">${esc(nomDe(mot))}</b> · ${M.trad(mot)}`; apres(suivant, 2400); }
        else { rate = true; if (a) a.innerHTML = `${t('3d.chasse.non')} <b lang="es">${esc(nomDe(mot))}</b> (${M.trad(mot)})`; }
      };
      suivant();
    }
    const touches = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] }, tenues = new Set();
    const clavier = (e) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (!touches[k]) return; if (e.type === 'keyup') tenues.delete(k); else { if (!monde || !/explo|chasse/.test(etat) || e.ctrlKey || e.metaKey || e.altKey || (e.target.closest && e.target.closest('input, textarea, select'))) return; e.preventDefault(); tenues.add(k); }
      if (!monde) return; let x = 0, z = 0; tenues.forEach((q) => { x += touches[q][0]; z += touches[q][1]; }); const n = Math.hypot(x, z); monde.direction(n ? [x / n, z / n] : null);
    };
    const lacher = () => { tenues.clear(); if (monde) monde.direction(null); };
    document.addEventListener('keydown', clavier); document.addEventListener('keyup', clavier); window.addEventListener('blur', lacher);
    $('[data-anim]').addEventListener('click', (e) => { const v = !M.lire('3d.anim', true), b = e.currentTarget; M.ecrire('3d.anim', v); b.classList.toggle('actif', v); b.setAttribute('aria-pressed', v); if (monde) monde.animer(v); });
    $('[data-promenade]').addEventListener('click', () => { if (/explo|chasse/.test(etat)) quitter(); else if (/^(moi|accueil|etude|fin)$/.test(etat)) { if (stopMicro) stopMicro(); explorer(); } });

    // --------------------------------------------------------- carte du personnage
    let dite = null;
    function carteePnj() {
      cPnj.innerHTML = `<header><b>${s.pnj.emoji} ${esc(s.pnj.nom)}</b> ${M.puceNiv(s.niveau)} <span class="drapeau">${s.drapeau}</span><span class="doux m3d-role">${esc(tx(s.pnj.role))} · ${esc(s.lieu)}</span></header>
        ${mots(dite.es)}${trad.pnj ? `<p class="m3d-trad">${M.trad(dite)}</p>` : ''}${outils('pnj')}`;
      brancher(cPnj, 'pnj', () => dite.es, carteePnj);
    }
    const dire = (o) => { bulle.classList.add('cache'); dite = o; trad.pnj = false; carteePnj(); pnjParle(o.es); };

    // ----------------------------------------------------------- carte « À toi »
    let liste = [], retour = null, autres = false, perso = M.lire('3d.perso', false), brouillon = '';
    const miennes = [];   // tes propres phrases, pour le bilan
    const modele = () => s.etapes[etape].options.find((o) => o.note === 2) || s.etapes[etape].options[0];
    const micDispo = () => !!(M.dictee || Reco);
    function carteMoi() {
      const m = modele();
      if (perso) { cartePerso(m); return; }
      if (autres) {
        cMoi.innerHTML = `<header><b>🔀 ${t('3d.choisis')}</b><button type="button" class="m3d-lien" data-a="retour">← ${t('3d.modele')}</button></header>
          <div class="m3d-choix">${liste.map((o, k) => `<button type="button" class="option" data-k="${k}" ${o.exclue ? 'disabled' : ''}><span class="es" lang="es">${esc(o.es)}</span></button>`).join('')}</div>${retour ? `<p class="m3d-retour bof">${retour}</p>` : ''}`;
        cMoi.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => repondre(liste[+b.dataset.k])));
      } else {
        cMoi.innerHTML = `<header><b>🗣️ ${t('3d.toi')}</b><button type="button" class="m3d-lien" data-a="perso">✍️ ${t('3d.perso')}</button><button type="button" class="m3d-lien" data-a="autres">🔀 ${t('3d.autres')}</button></header>
          ${cacher ? `<p class="m3d-trad m3d-defi">${M.trad(m)}</p>` : mots(m.es) + (trad.moi ? `<p class="m3d-trad">${M.trad(m)}</p>` : '')}
          ${retour ? `<p class="m3d-retour bof" role="status">${retour}</p>` : ''}
          <form class="m3d-saisie"><input class="champ" lang="es" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="${esc(t(micDispo() ? '3d.ecris' : '3d.ecris.seul'))}" aria-label="${esc(t('sim.ecris'))}"><button class="btn petit" type="submit">${t('envoyer')}</button></form>
          <div class="m3d-bas">${outils('moi')}
            ${micDispo() ? `<button type="button" class="m3d-micro" data-a="micro"><span aria-hidden="true">🎙️</span><em>${t('3d.micro')}</em></button>` : ''}
            <button type="button" class="m3d-rond m3d-suite" data-a="passer" title="${esc(t('3d.passer'))}" aria-label="${esc(t('3d.passer'))}">→</button></div>`;
        brancher(cMoi, 'moi', () => m.es, carteMoi);
        const champ = cMoi.querySelector('input');
        cMoi.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); if (champ.value.trim()) juger(champ.value.trim()); });
      }
      cMoi.querySelectorAll('[data-a]').forEach((b) => b.addEventListener('click', () => {
        const a = b.dataset.a;
        if (a === 'autres' || a === 'retour') { autres = a === 'autres'; retour = null; carteMoi(); }
        if (a === 'perso') allerPerso(true);
        if (a === 'forcer') { const v = brouillon; allerPerso(true, true); essais = Math.max(0, essais - 1); jugerPerso(v); }
        if (a === 'micro') micro(b);
        if (a === 'passer') { M.dire(nu(m.es), s.voix, 0.85, YO); repondre(m, null, true); }
      }));
    }

    // ------------------------------------------------- « Ma propre phrase »
    function allerPerso(oui, muet) {
      if (stopMicro) { const f = stopMicro; cMoi.querySelector('.champ').value = ''; f(); }
      perso = oui; autres = false; retour = null; if (!muet) brouillon = ''; M.ecrire('3d.perso', oui); carteMoi();
      const c = cMoi.querySelector('textarea'); if (c && !muet && matchMedia('(hover: hover)').matches) c.focus({ preventScroll: true });
    }
    function cartePerso(m) {
      cMoi.innerHTML = `<header><b>✍️ ${t('3d.perso.titre')}</b><button type="button" class="m3d-lien" data-p="modele">← ${t('3d.modele')}</button></header>
        ${retour ? `<div class="m3d-retour" role="status">${retour}</div>` : `<p class="m3d-trad">${t('3d.perso.aide', { n: esc(s.pnj.nom) })}</p>`}
        <form class="m3d-saisie"><textarea class="champ" lang="es" rows="2" maxlength="300" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="${esc(t('3d.perso.champ'))}" aria-label="${esc(t('3d.perso.champ'))}">${esc(brouillon)}</textarea><button class="btn petit" type="submit">${t('envoyer')}</button></form>
        <div class="m3d-bas"><button type="button" class="m3d-lien m3d-idee" data-p="idee" aria-expanded="false">💡 ${t('3d.perso.idee')}</button>
          ${micDispo() ? `<button type="button" class="m3d-micro" data-p="micro"><span aria-hidden="true">🎙️</span><em>${t('3d.micro')}</em></button>` : ''}</div>
        <p class="m3d-trad m3d-indice" hidden>${M.trad(m)}</p>`;
      const champ = cMoi.querySelector('textarea'), go = () => { const v = champ.value.trim(); if (v) jugerPerso(v); };
      cMoi.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); go(); });
      champ.addEventListener('input', () => { brouillon = champ.value; });
      champ.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); go(); } });
      cMoi.querySelectorAll('[data-p]').forEach((b) => b.addEventListener('click', () => {
        const a = b.dataset.p;
        if (a === 'modele') allerPerso(false);
        if (a === 'micro') micro(b);
        if (a === 'idee') { const i = cMoi.querySelector('.m3d-indice'); i.hidden = !i.hidden; b.setAttribute('aria-expanded', !i.hidden); }
      }));
    }
    const bilanFrase = (v, r) => {
      const change = r.corrige !== v && M.propre(r.corrige) !== M.propre(v);
      return `${r.fautes.length || change ? `<p class="m3d-retour bof">${change ? `✏️ <b lang="es">${esc(r.corrige)}</b>` : ''}${r.fautes.slice(0, 3).map((f) => `<br>${f.mot ? `<s lang="es">${esc(f.mot)}</s>${f.sug ? ` → <b lang="es">${esc(f.sug)}</b>` : ''} · ` : ''}${esc(tx(f.expl))}`).join('')}</p>` : `<p class="m3d-retour top">✅ ${t('3d.perso.juste')}</p>`}`;
    };
    async function jugerPerso(v) {
      if (etat !== 'moi') return; if (stopMicro) stopMicro();
      let r;
      if (M.ia) {
        etat = 'reflechit'; if (monde) monde.geste('piensa'); cMoi.querySelectorAll('button, textarea').forEach((x) => { x.disabled = true; });
        r = await M.reagirFraseIA(v, s, etape); if (ferme || etat !== 'reflechit') return; etat = 'moi';
      } else r = M.reagirFrase(v, s, etape);
      // Réplique prévue comme maladroite : on garde l'explication écrite pour la scène.
      if (r.prevue && r.prevue.note === 0) { brouillon = v; repondre(r.prevue, v); return; }
      if (r.compris && !r.repete) miennes.push({ v, corrige: r.corrige, note: r.note });
      if (monde) monde.jeSuis(duree(v));
      const role = r.reaction, base = s.etapes[etape].pnj;
      if (r.reste) {
        brouillon = r.compris ? '' : v; if (!r.compris) M.son('mal');
        retour = `<span class="m3d-dit">👂 « ${esc(v)} »</span>${r.compris ? (r.repete ? '' : bilanFrase(v, r)) : `<br>${t('3d.perso.non')}`}<p class="m3d-trad" style="margin:6px 0 0">↩️ ${t('3d.perso.encore', { n: esc(s.pnj.nom) })}</p>`;
        carteMoi();
        apres(() => { if (etat !== 'moi') return; const o = { es: role.es + ' ' + nu(base.es), fr: role.fr + ' ' + base.fr, en: role.en + ' ' + base.en, vi: M.lg() === 'vi' ? M.tx(role) + ' ' + M.tx(base) : '' }; if (r.repete) { dite = o; carteePnj(); M.dire(nu(o.es), s.voix, 0.7, VOZ); if (monde) monde.parler(duree(o.es) * 1.4); } else dire(o); }, 700);
        return;
      }
      etat = 'retour'; brouillon = ''; essais++; points += r.note; M.son('bien');
      main.querySelectorAll('.m3d-points i')[etape].className = r.note === 2 ? 'top' : 'mi';
      cMoi.innerHTML = `<header><b>${r.note === 2 ? '🌟' : '👍'} ${t('3d.perso.dite')}</b></header>${mots(v)}${bilanFrase(v, r)}
        <p class="m3d-trad">💡 ${t('3d.perso.aussi')} <b lang="es">${esc(modele().es)}</b></p>
        <div class="m3d-bas"><button type="button" class="m3d-rond" data-p="dire" title="${esc(t('ecouter'))}" aria-label="${esc(t('ecouter'))}">🔊</button><button type="button" class="btn plein" data-a="suite">${t('3d.continuer')} →</button></div>`;
      cMoi.querySelector('[data-p="dire"]').addEventListener('click', () => { M.dire(r.corrige, s.voix, null, YO); if (monde) monde.jeSuis(duree(r.corrige)); });
      const b = cMoi.querySelector('[data-a="suite"]'); b.addEventListener('click', suite); b.focus({ preventScroll: true });
      if (role) apres(() => { if (etat === 'retour') dire(role); }, 700);
      if (monde) apres(() => monde.geste('si'), 900);
    }

    function micro(b) {
      if (stopMicro) { stopMicro(); return; }
      const champ = cMoi.querySelector('.champ'); if (window.speechSynthesis) speechSynthesis.cancel(); if (monde) monde.taire();
      const debutEcoute = () => { b.classList.add('ecoute'); b.querySelector('em').textContent = t('3d.ecoute'); };
      let fini = false; const fin = () => { if (fini) return; fini = true; stopMicro = null; if (ferme || !b.isConnected) return; b.classList.remove('ecoute'); b.querySelector('em').textContent = t('3d.micro'); if (champ.value.trim()) (perso ? jugerPerso : juger)(champ.value.trim()); };
      if (M.dictee) {
        const d = M.dictee; let txt = '', offs = [];
        const off = () => offs.forEach((f) => typeof f === 'function' && f());
        offs = [d.onPartial(({ text }) => { champ.value = (txt + ' ' + text).trim(); }), d.onFinal(({ text }) => { txt = (txt + ' ' + text).trim(); champ.value = txt; }), d.onState(({ state }) => { if (state === 'idle') { off(); fin(); } })];
        const p = d.start(); debutEcoute(); stopMicro = () => { const q = d.stop(); if (q && q.catch) q.catch(() => {}); };
        if (p && p.catch) p.catch(() => { off(); champ.value = ''; fin(); M.toast(t('sim.micro.erreur')); });
        return;
      }
      const r = new Reco(); r.lang = s.voix; r.interimResults = true;
      r.onresult = (e) => { champ.value = [...e.results].map((x) => x[0].transcript).join(' '); }; r.onend = fin; r.onerror = (e) => { if (e.error !== 'aborted' && e.error !== 'no-speech') M.toast(t('sim.micro.erreur')); };
      stopMicro = () => r.stop(); try { r.start(); debutEcoute(); } catch (e) { fin(); }
    }

    // Cherche la réponse attendue la plus proche de ce qui a été dit ou écrit.
    function juger(v) {
      if (etat !== 'moi') return;
      let top = null, sc = 0; s.etapes[etape].options.forEach((o) => { const r = M.comparerDit(v, o.es).score + (o.note === 2 ? 0.01 : 0); if (r > sc) { sc = r; top = o; } });
      if (top && sc >= 0.6) { repondre(top, v); return; }
      essais++; const c = M.comparerDit(v, modele().es); if (monde) monde.geste('piensa'); M.son('mal');
      retour = `👂 « ${esc(v)} » — ${c.score > 0.25 && c.manque.length ? t('3d.manque', { m: esc(c.manque.slice(0, 5).join(', ')) }) : t('3d.reessaie')}<br><button type="button" class="m3d-lien m3d-idee" data-a="forcer">✍️ ${t('3d.perso.garder')}</button>`; brouillon = v;
      carteMoi(); const ch = cMoi.querySelector('input'); if (ch && matchMedia('(hover: hover)').matches) ch.focus();
    }

    function repondre(o, dit, passe) {
      if (etat !== 'moi') return; if (stopMicro) stopMicro();
      if (!passe) { essais++; if (!dit) M.dire(nu(o.es), s.voix, null, YO); }
      if (monde) monde.jeSuis(duree(nu(o.es)));
      if (o.note === 0) {
        M.son('mal'); if (monde) apres(() => monde.geste('piensa'), 500);
        o.exclue = true; retour = `🔁 ${esc(tx(o.retour))}`; if (dit) retour = `👂 « ${esc(dit)} »<br>` + retour; carteMoi(); o.exclue = false; return;
      }
      etat = 'retour'; points += passe ? 1 : o.note; if (!passe) M.son('bien');
      const parfait = o.note === 2, ecart = dit ? M.comparerDit(dit, o.es).manque : [];
      main.querySelectorAll('.m3d-points i')[etape].className = passe ? 'vu' : parfait ? 'top' : 'mi';
      cMoi.innerHTML = `<header><b>${passe ? '👣' : parfait ? '🌟' : '👍'} ${t(passe ? '3d.passe' : parfait ? '3d.bravo' : '3d.presque')}</b></header>
        ${dit ? `<p class="m3d-dit">👂 « ${esc(dit)} »</p>` : ''}${mots(o.es)}<p class="m3d-trad">${M.trad(o)}</p>
        <p class="m3d-retour ${parfait ? 'top' : ''}">${esc(tx(o.retour))}${ecart.length ? `<br><span class="doux">${t('3d.manque', { m: esc(ecart.slice(0, 4).join(', ')) })}</span>` : ''}</p>
        ${!parfait ? `<p class="m3d-retour">💡 ${t('3d.mieux')} <b lang="es">${esc(modele().es)}</b></p>` : ''}
        <div class="m3d-bas"><button type="button" class="btn plein" data-a="suite">${t('3d.continuer')} →</button></div>`;
      const b = cMoi.querySelector('[data-a="suite"]'); b.addEventListener('click', suite); b.focus({ preventScroll: true });
      if (monde) apres(() => monde.geste(etape === total - 2 ? 'si' : parfait ? 'si' : 'piensa'), 700);
    }

    function suite() {
      if (etat !== 'retour') return; etape++; retour = null; autres = false; brouillon = ''; trad.moi = false;
      $('.m3d-points').setAttribute('aria-label', t('3d.etape', { n: Math.min(etape + 1, total), max: total }));
      if (etape >= total) return terminer();
      tour();
      if (etape === 2) apres(evenement, 900);
      if (etape === Math.min(3, total - 1) && monde) apres(() => monde.donner(), 700);
    }
    function tour() { etat = 'moi'; liste = M.melanger(s.etapes[etape].options); dire(s.etapes[etape].pnj); carteMoi(); if (innerWidth < 900) window.scrollTo({ top: 0, behavior: 'smooth' }); }
    function evenement() {
      const e = monde && monde.evenement(); if (!e) return;
      pilule.innerHTML = `<div><b lang="es">${esc(e.es)}</b><span>${M.trad(e)}</span></div><button type="button" class="m3d-fermer" aria-label="${esc(t('fermer'))}">✕</button>`; pilule.classList.remove('cache');
      pilule.querySelector('button').addEventListener('click', () => pilule.classList.add('cache')); apres(() => pilule.classList.add('cache'), 9000);
    }

    let terminee = () => accueil();
    function terminer() {
      etat = 'fin'; dire(s.fin); if (monde) apres(() => monde.geste('hola'), 300);
      const max = total * 2, et = points >= max - 1 && essais <= total ? 3 : points >= max * 0.7 ? 2 : 1, avant = M.prog.sims[s.id];
      M.prog.sims[s.id] = Math.max(et, avant || 0); M.gagner(avant == null ? 20 + points * 2 : points, t('sim.finie')); M.evt('sim'); M.son('fete'); if (et === 3) M.confettis();
      const suivante = SIMULATIONS.filter((x) => M.lieu3d(x) === lieu && x !== s).sort((a, b) => (a.id in M.prog.sims) - (b.id in M.prog.sims) || (b.lieu3d ? 1 : 0) - (a.lieu3d ? 1 : 0) || Math.abs(M.nivIdx(a.niveau) - M.nivIdx(s.niveau)) - Math.abs(M.nivIdx(b.niveau) - M.nivIdx(s.niveau)))[0];
      const carteFin = () => { etat = 'fin'; cPnj.innerHTML = ''; cMoi.innerHTML = `<header><b>🎉 ${t('3d.fini')}</b></header><div class="m3d-etoiles" role="img" aria-label="${et}/3">${'⭐'.repeat(et)}${'☆'.repeat(3 - et)}</div><p>${t('sim.bilan', { p: points, max })}</p>
        ${miennes.length ? `<details class="m3d-miennes"><summary>✍️ ${t('3d.perso.liste', { n: miennes.length })}</summary><ul>${miennes.map((x) => `<li lang="es">${x.note === 2 ? '✅' : '✏️'} ${esc(x.corrige)}</li>`).join('')}</ul></details>` : ''}
        <div class="filtres" style="justify-content:center;margin:0"><button type="button" class="btn" data-a="rejouer">🔄 ${t('rejouer')}</button>${MOTS.length > 2 ? `<button type="button" class="btn" data-a="mots">🃏 ${t('3d.quiz')}</button>` : ''}${suivante ? `<a class="btn plein" href="#/inmersion/${suivante.id}">${M.emojiLieu(lieu)} ${esc(tx(suivante.titre))} →</a>` : ''}<a class="btn" href="#/simulations">${t('3d.lieux')}</a></div>`;
      cMoi.querySelector('[data-a="rejouer"]').addEventListener('click', () => { fermer(); M.routes.inmersion(main, [id]); });
      const bm = cMoi.querySelector('[data-a="mots"]'); if (bm) bm.addEventListener('click', quiz); };
      terminee = carteFin; carteFin(); carteePnj();
    }

    function debut() {
      cPnj.innerHTML = ''; cMoi.innerHTML = '';
      if (monde) apres(() => monde.geste('hola'), 900);
      accueil();
    }
  };
})();
