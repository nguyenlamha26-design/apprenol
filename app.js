// =====================================================================
//  AppreÑOL — cœur du site : réglages, langues, voix, progrès, navigation
//  et page d'accueil. Les autres pages sont dans modules/.
// =====================================================================
(function () {
  'use strict';

  const NIVEAUX = ['A1', 'A2', 'B1', 'B2', 'C1'];
  // Stockage : localStorage s'il est permis, sinon une mémoire de session.
  const store = (() => {
    try { localStorage.setItem('mosaico.__t', '1'); localStorage.removeItem('mosaico.__t'); return localStorage; } catch (e) {
      const m = new Map();
      return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), key: (i) => [...m.keys()][i] ?? null, get length() { return m.size; } };
    }
  })();
  const lire = (k, d) => { try { const v = store.getItem('mosaico.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const ecrire = (k, v) => {
    try { store.setItem('mosaico.' + k, JSON.stringify(v)); store.setItem('mosaico.maj', String(Date.now())); } catch (e) { /* stockage plein */ }
    if (window.M && M.apresEcriture) M.apresEcriture();
  };

  const M = window.M = {
    NIVEAUX,
    routes: {},
    etat: {
      niveau: lire('niveau', 'A1'),
      appui: lire('appui', /^(en|vi)/.test(navigator.language || '') ? navigator.language.slice(0, 2) : 'fr'),
      theme: document.documentElement.dataset.theme,
    },
    lire, ecrire, store,
  };

  // ------------------------------------------------------------------ outils
  M.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  M.sansAccents = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
  M.normaliser = (s) => M.sansAccents(String(s).toLowerCase()).replace(/[¿?¡!.,;:"«»()]/g, '').replace(/\s+/g, ' ').trim();
  M.propre = (s) => String(s).toLowerCase().replace(/[¿?¡!.,;:"«»()]/g, '').replace(/\s+/g, ' ').trim();
  M.melanger = (t) => { const a = t.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  M.hasard = (t) => t[Math.floor(Math.random() * t.length)];
  M.jour = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  M.aujourdhui = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  M.nivIdx = (n) => Math.max(0, NIVEAUX.indexOf(n));
  M.puceNiv = (n) => `<span class="puce niv niv-${n}">${n}</span>`;
  M.el = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };

  // --------------------------------------------------------------- langues
  // Interface en anglais ou en vietnamien si c'est la langue d'appui, sinon en français.
  // Tant que le vietnamien n'est pas chargé (vietnamien.js), on affiche l'anglais.
  M.lg = () => (M.etat.appui === 'vi' ? (M.viPret ? 'vi' : 'en') : M.etat.appui === 'en' ? 'en' : 'fr');
  const lu = (o) => (M.lg() === 'vi' ? M.viDe(o) || o.en : o[M.lg()]) || o.fr || o.en || '';
  // Langue des explications demandées à Claude.
  M.lgIA = (double) => (M.etat.appui === 'vi' ? 'Vietnamese' : M.etat.appui === 'en' ? 'English' : M.etat.appui === 'fr+en' ? double : 'French');
  M.t = (cle, vars) => {
    const d = window.I18N[cle];
    let s = d ? (d[M.lg()] || (M.etat.appui === 'vi' && d.en) || d.fr) : cle;
    if (vars) Object.keys(vars).forEach((k) => { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  };
  // Long texte : une seule langue.
  M.tx = (o) => (o == null ? '' : typeof o === 'string' ? o : lu(o));
  // Traduction courte : une ou deux langues selon la langue d'appui.
  M.trad = (o) => {
    if (o == null) return '';
    if (typeof o === 'string') return M.esc(o);
    if (M.etat.appui === 'fr+en') return `${M.esc(o.fr)} <span aria-hidden="true">·</span> <i lang="en">${M.esc(o.en)}</i>`;
    return M.esc(lu(o));
  };
  M.tradTexte = (o) => (M.etat.appui === 'fr+en' ? `${o.fr} · ${o.en}` : lu(o));

  function appliquerTextes() {
    document.documentElement.lang = M.lg();
    document.title = M.t('titre');
    document.querySelectorAll('[data-t]').forEach((n) => { n.textContent = M.t(n.dataset.t); });
    document.querySelectorAll('[data-ta]').forEach((n) => { const s = M.t(n.dataset.ta); n.setAttribute('aria-label', s); if (n.tagName === 'SELECT') n.title = s; });
  }

  // ------------------------------------------------------------------ voix
  let voix = [];
  const chargerVoix = () => { voix = window.speechSynthesis ? speechSynthesis.getVoices() : []; };
  if (window.speechSynthesis) { chargerVoix(); speechSynthesis.addEventListener('voiceschanged', chargerVoix); }
  M.voixPour = (lang) => {
    const es = voix.filter((v) => v.lang && v.lang.toLowerCase().startsWith('es'));
    const exacte = es.find((v) => v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase());
    const naturelle = (l) => es.find((v) => v.lang.toLowerCase().startsWith(l.toLowerCase()) && /natural|online|google/i.test(v.name));
    return exacte || naturelle(lang) || es.find((v) => /natural|online|google/i.test(v.name)) || es[0] || null;
  };
  M.aDeLaVoix = () => !!window.speechSynthesis;
  M.dire = (texte, lang = 'es-ES', vitesse, ton) => {
    if (!window.speechSynthesis || !texte) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texte);
    const v = M.voixPour(lang);
    if (v) u.voice = v;
    u.lang = v ? v.lang : lang;
    u.rate = vitesse || lire('vitesse', 0.92);
    if (ton) u.pitch = ton;
    speechSynthesis.speak(u);
  };
  M.btnEcouter = (texte, lang = 'es-ES', perfil) =>
    `<button class="ecouter" type="button" data-dire="${M.esc(texte)}" data-lang="${lang}"${perfil ? ` data-perfil="${M.esc(M.perfilTexte(perfil))}"` : ''} title="${M.esc(M.t('ecouter'))}" aria-label="${M.esc(M.t('ecouter'))}">🔊</button>`;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-dire]');
    if (b) { e.preventDefault(); e.stopPropagation(); M.dire(b.dataset.dire, b.dataset.lang || 'es-ES', null, b.dataset.perfil ? M.perfilLu(b.dataset.perfil) : undefined); }
  });

  // ---------------------------------------------------------------- progrès
  const progVide = () => ({ xp: 0, jours: {}, lecons: {}, lectures: {}, sims: {}, mots: {}, conj: { ok: 0, total: 0 }, jeux: 0, test: null, exos: {}, textes: {} });
  M.prog = Object.assign(progVide(), lire('progres', {}));
  M.sauver = () => ecrire('progres', M.prog);
  M.gagner = (xp, message) => {
    M.prog.xp += xp;
    M.prog.jours[M.aujourdhui()] = (M.prog.jours[M.aujourdhui()] || 0) + xp;
    M.sauver();
    if (message) M.toast(`+${xp} XP · ${message}`);
    M.evt('xp', xp);                     // quêtes, badge du mois (modules/premios.js)
  };
  M.serie = () => {
    let n = 0; const d = new Date();
    if (!M.prog.jours[M.aujourdhui()]) d.setDate(d.getDate() - 1);
    for (;;) {
      const k = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      if (M.prog.jours[k]) n++;
      else if (!(M.prog.geles || {})[k]) break;       // jour couvert par un bouclier : la série continue
      d.setDate(d.getDate() - 1);
    }
    return n;
  };
  M.reinitialiser = () => { M.prog = progVide(); M.sauver(); };
  // Recharge l'état après une synchronisation avec le compte.
  M.rechargerEtat = () => {
    M.prog = Object.assign(progVide(), lire('progres', {}));
    M.etat.niveau = lire('niveau', M.etat.niveau);
    M.etat.appui = lire('appui', M.etat.appui);
    const t = lire('theme', null); if (t) { M.etat.theme = t; document.documentElement.dataset.theme = t; }
    M.protegerSerie();
    if (M.majEntete) M.majEntete();
  };
  // Mots : boîte de Leitner 0 à 5 (5 = acquis).
  M.cleMot = (m) => m.es;
  M.boite = (m) => M.prog.mots[M.cleMot(m)] || 0;
  M.noterMot = (m, juste) => {
    const k = M.cleMot(m); const b = M.prog.mots[k] || 0;
    M.prog.mots[k] = juste ? Math.min(5, b + 1) : Math.max(1, b - 1);
    M.sauver();
  };

  // Les messages rapprochés passent l'un après l'autre.
  const attente = []; let affiche = false;
  M.toast = (msg) => { attente.push(msg); if (!affiche) suivant(); };
  function suivant() {
    const t = document.getElementById('toast'), msg = attente.shift();
    affiche = msg != null;
    if (!affiche) { t.classList.remove('vu'); return; }
    t.textContent = msg; t.classList.add('vu');
    setTimeout(suivant, attente.length ? 1700 : 2600);
  }

  // ----------------------------------------------------------- quiz commun
  // q = { q: {fr,en} | 'texte', choix: ['…'], bon: index, expl: {fr,en} }
  // Quelques réponses de quiz sont écrites en français : on les montre dans la langue d'appui.
  const choixLu = (c) => { const D = M.etat.appui === 'fr+en' ? null : { vi: window.VI_CHOIX, en: window.EN_CHOIX }[M.lg()]; return (D && D[c]) || c; };
  M.quizHTML = (questions, id) => `<div class="quiz" data-quiz="${id}">
      ${questions.map((q, i) => `<div class="question" data-i="${i}">
        <p>${i + 1}. ${typeof q.q === 'string' ? M.esc(q.q) : M.esc(M.tx(q.q))}</p>
        <div class="reponses">${q.choix.map((c, j) => `<button class="reponse" data-j="${j}">${M.esc(choixLu(c))}</button>`).join('')}</div>
        <div class="explication cache"></div></div>`).join('')}
      <p class="score-quiz es"></p></div>`;
  M.brancherQuiz = (racine, questions, fini) => {
    const z = racine.querySelector('.quiz');
    let repondu = 0, bons = 0;
    z.addEventListener('click', (e) => {
      const b = e.target.closest('.reponse'); if (!b || b.disabled) return;
      const bloc = b.closest('.question'); const q = questions[+bloc.dataset.i];
      bloc.querySelectorAll('.reponse').forEach((x) => { x.disabled = true; if (+x.dataset.j === q.bon) x.classList.add('bon'); });
      const juste = +b.dataset.j === q.bon;
      if (!juste) b.classList.add('mauvais'); else bons++;
      if (juste) M.evt('exo');
      if (q.expl) {
        const ex = bloc.querySelector('.explication'); ex.classList.remove('cache');
        if (juste) ex.textContent = '✅ ' + M.tx(q.expl); else ex.innerHTML = M.bulleNico(`<p>${M.esc(M.tx(q.expl))}</p>`, 'pense');
      }
      repondu++;
      if (repondu === questions.length) {
        z.querySelector('.score-quiz').textContent = M.t('quiz.score', { n: bons, total: questions.length });
        if (fini) fini(bons, questions.length);
      }
    });
  };

  // -------------------------------------------------------------- navigation
  function naviguer() {
    const brut = location.hash.replace(/^#\/?/, '');
    const [nom, ...params] = brut.split('/').map(decodeURIComponent);
    const route = M.routes[nom || 'accueil'] ? (nom || 'accueil') : 'accueil';
    const main = document.getElementById('contenu');
    if (window.speechSynthesis) speechSynthesis.cancel();
    document.querySelectorAll('.nav a').forEach((a) => {
      const r = a.dataset.route;
      const famille = { lecon: 'lecons', seance: 'lecons', escena: 'lecons', jeu: 'vocabulaire', theme: 'vocabulaire', lecture: 'lectures', exercices: 'exercices', pays: 'pays', sim: 'simulations', inmersion: 'simulations', test: 'progres', verbe: 'conjugaison', redactar: 'redaccion' };
      a.classList.toggle('actif', r === route || famille[route] === r);
      if (a.classList.contains('actif')) a.parentElement.scrollLeft = a.offsetLeft - a.parentElement.offsetLeft - 40;   // rubrique visible sur petit écran
    });
    main.innerHTML = '';
    M.viNouvellePage();
    M.routes[route](main, params);
    M.majPuce();
    main.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  M.rafraichir = naviguer;

  // ------------------------------------------------------------------ accueil
  M.routes.accueil = (main) => {
    const niv = M.etat.niveau;
    const j = M.jour();
    const saluts = ['¡Hola!', '¡Buenos días!', '¡Qué tal!', '¡Bienvenido/a!', '¡Hola, hola!'];
    const tousMots = (window.VOCAB || []).flatMap((th) => th.mots.map((m) => Object.assign({ theme: th }, m)));
    const motsNiv = tousMots.filter((m) => M.nivIdx(m.theme.niveau) <= M.nivIdx(niv));
    const motDuJour = (motsNiv.length ? motsNiv : tousMots)[j % (motsNiv.length || tousMots.length || 1)];
    const lecture = M.lectureDuJour ? M.lectureDuJour() : null;
    const verbe = window.CONJ ? CONJ.verbeDuJour(j, niv) : null;
    const lecons = (window.LECONS || []).filter((l) => l.niveau === niv);
    const leconSuivante = lecons.find((l) => !(l.id in M.prog.lecons)) || lecons[0];
    const expr = window.PAYS ? (() => { const tout = PAYS.flatMap((p) => p.expressions.map((x) => Object.assign({ pays: p }, x))); return tout[(j * 7) % tout.length]; })() : null;
    const verte = M.prog.jours[M.aujourdhui()];
    const totalMots = Object.values(M.prog.mots).filter((b) => b >= 3).length;

    main.innerHTML = `
      <section class="heros verre">
        <div>
          <span class="puce">${M.t('accueil.niveau')} ${M.puceNiv(niv)}</span>
          <h1>${saluts[j % saluts.length].replace(/^¡(.*)!$/, '¡<span>$1</span>!')}</h1>
          <p>${M.t('accueil.intro')}</p>
          <div class="filtres">
            ${leconSuivante ? `<a class="btn plein" href="#/lecon/${leconSuivante.id}">📘 ${M.t('accueil.continuer')}</a>` : ''}
            <a class="btn" href="#/test">🎯 ${M.t('accueil.test')}</a>
          </div>
        </div>
        <div class="stats">
          <div class="stat"><b>🔥 ${M.serie()}</b><span>${M.t('stat.serie')}</span></div>
          <div class="stat"><b>⭐ ${M.prog.xp}</b><span>XP</span></div>
          <div class="stat"><b>📘 ${Object.keys(M.prog.lecons).length}</b><span>${M.t('stat.lecons')}</span></div>
          <div class="stat"><b>🎴 ${totalMots}</b><span>${M.t('stat.mots')}</span></div>
        </div>
      </section>

      <div class="du-jour">
        <section class="carte verre"><h4>🎯 ${M.t('pr.quetes')}</h4>${M.quetesHTML()}</section>
        <section class="carte verre"><h4>🏅 ${M.t('pr.mois')}</h4>${M.badgeMoisHTML()}
          ${M.bulleNico(`<p>${M.t(verte ? 'nico.accueil.fait' : 'nico.accueil')}</p><a class="btn petit" href="#/premios">🏆 ${M.t('nav.premios')}</a>`, verte ? 'joie' : 'clin')}</section>
      </div>

      <div class="du-jour">
        ${motDuJour ? `<div class="carte verre">
          <h4>${M.t('accueil.mot')}</h4>
          <div class="mot-geant">${motDuJour.em || ''} ${M.esc(motDuJour.es)} ${M.btnEcouter(motDuJour.es)}</div>
          <div class="trad">${M.trad(motDuJour)}</div>
          <p class="petit doux">${M.esc(motDuJour.theme.emoji)} ${M.esc(M.tx(motDuJour.theme.nom))} · <a href="#/theme/${motDuJour.theme.id}">${M.t('voir.theme')}</a></p>
        </div>` : ''}
        ${lecture ? `<a class="carte verre tuile" href="#/lecture/${lecture.id}">
          <h4>${M.t('accueil.article')}</h4>
          <span class="drapeau">${lecture.drapeau}</span> ${M.puceNiv(lecture.niveau)}
          <h3 class="serif">${M.esc(lecture.titre)}</h3>
          <p>${M.esc(M.tx(lecture.resume))}</p>
        </a>` : ''}
        ${verbe ? `<a class="carte verre tuile" href="#/conjugaison/${encodeURIComponent(verbe.inf)}">
          <h4>${M.t('accueil.verbe')}</h4>
          <div class="mot-geant">${M.esc(verbe.inf)}</div>
          <p class="trad">${M.trad(verbe)}</p>
          <p class="petit">yo <b>${M.esc(CONJ.conjuguer(verbe.inf, 'presente')[0])}</b> · ${M.t('accueil.passe')} <b>${M.esc(CONJ.conjuguer(verbe.inf, 'indefinido')[0])}</b></p>
        </a>` : ''}
        ${expr ? `<div class="carte verre">
          <h4>${M.t('accueil.expression')} <span class="drapeau">${expr.pays.drapeau}</span></h4>
          <div class="mot-geant" style="font-size:1.5rem">« ${M.esc(expr.es)} » ${M.btnEcouter(expr.es, expr.pays.voix)}</div>
          <p class="trad">${M.trad(expr)}</p>
          <p class="petit doux">${M.esc(M.tx(expr.pays.nom))} · <a href="#/pays/${expr.pays.id}">${M.t('voir.pays')}</a></p>
        </div>` : ''}
      </div>

      <h2 class="section-titre">${M.t('accueil.explorer')}</h2>
      <div class="grille raccourcis">
        ${[
          ['lecons', '📘', 'var(--rouge)'], ['conjugaison', '🔁', 'var(--safran)'], ['vocabulaire', '🎴', 'var(--sarcelle)'],
          ['exercices', '✍️', 'var(--rose)'],
          ['redaccion', '🖋️', 'var(--sarcelle)'],
          ['lectures', '📰', 'var(--violet)'], ['pays', '🌎', 'var(--ok)'], ['simulations', '💬', 'var(--rose)'],
          ['expresiones', '🗣️', 'var(--safran)'], ['premios', '🏆', 'var(--violet)'],
        ].map(([r, em, c]) => `<a class="tuile verre" href="#/${r}" style="--c:${c}">
          <span class="emoji">${em}</span><h3>${M.t('nav.' + r)}</h3><p>${M.t('desc.' + r)}</p></a>`).join('')}
      </div>`;
  };

  // ------------------------------------------------------------- démarrage
  function demarrer() {
    const selNiv = document.getElementById('choix-niveau');
    const selApp = document.getElementById('choix-appui');
    const btnTh = document.getElementById('btn-theme');
    selNiv.value = M.etat.niveau; selApp.value = M.etat.appui;
    // Affiche la page dans la langue choisie, après avoir chargé le vietnamien s'il le faut.
    const avecLangue = () => {
      const montrer = () => { appliquerTextes(); naviguer(); };
      if (M.etat.appui !== 'vi' || M.viPret) return montrer();
      return M.chargerVi().catch(() => {}).then(montrer);
    };
    const iconeTheme = () => { btnTh.textContent = M.etat.theme === 'sombre' ? '☀️' : '🌙'; };
    iconeTheme();
    selNiv.addEventListener('change', () => { M.etat.niveau = selNiv.value; ecrire('niveau', selNiv.value); naviguer(); });
    selApp.addEventListener('change', () => { M.etat.appui = selApp.value; ecrire('appui', selApp.value); avecLangue(); });
    btnTh.addEventListener('click', () => {
      M.etat.theme = M.etat.theme === 'sombre' ? 'clair' : 'sombre';
      document.documentElement.dataset.theme = M.etat.theme;
      ecrire('theme', M.etat.theme); iconeTheme();
    });
    M.majEntete = () => { selNiv.value = M.etat.niveau; selApp.value = M.etat.appui; iconeTheme(); avecLangue(); };
    M.niveauChange = (n) => { M.etat.niveau = n; ecrire('niveau', n); selNiv.value = n; };
    M.protegerSerie();
    window.addEventListener('hashchange', naviguer);
    avecLangue();
  }
  // Les modules s'enregistrent après ce fichier : on démarre une fois tout chargé.
  window.addEventListener('DOMContentLoaded', demarrer);
})();
