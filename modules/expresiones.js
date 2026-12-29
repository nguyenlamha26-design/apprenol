// Expressions espagnoles (avec leur histoire) et « phrasal verbs » espagnols, avec quiz.
(function () {
  'use strict';
  const { t, tx, esc } = M;
  const CATS_EXP = { comida: '🍽️', animales: '🐾', cuerpo: '🫀', historia: '📜', vida: '☕', regional: '🌎' };
  const CATS_VER = { pronominal: '🔄', preposicion: '🔗', perifrasis: '⏩', locucion: '🧩' };

  const paysDe = (id) => (window.PAYS || []).find((p) => p.id === id);
  const voixDe = (x) => (x.p && x.p !== 'todos' && paysDe(x.p) ? paysDe(x.p).voix : 'es-ES');
  const drapeau = (x) => (x.p && x.p !== 'todos' && paysDe(x.p) ? paysDe(x.p).drapeau : '🌐');
  const connues = () => (M.prog.expr = M.prog.expr || {});
  const exprDuJour = () => EXPRESIONES[(M.jour() * 5) % EXPRESIONES.length];

  // ------------------------------------------------------------ cartes
  const carteExpr = (x) => `
    <article class="carte verre expr-carte" style="--c:var(--${{ comida: 'safran', animales: 'ok', cuerpo: 'rose', historia: 'violet', vida: 'sarcelle', regional: 'rouge' }[x.c]})">
      <div class="expr-tete">
        <span>${M.puceNiv(x.n)} <span class="puce">${CATS_EXP[x.c]} ${t('expr.cat.' + x.c)}</span></span>
        <span class="drapeau" title="${esc(x.p === 'todos' ? t('expr.partout') : tx(paysDe(x.p) && paysDe(x.p).nom))}">${drapeau(x)}</span>
      </div>
      <h3 class="serif expr-es">${esc(x.es)} ${M.btnEcouter(x.es, voixDe(x))}</h3>
      <p class="petit doux">${t('expr.lit')} : <i>${esc(tx(x.lit))}</i></p>
      <p><b>${t('expr.sens')} :</b> ${M.trad(x.sens)}</p>
      <p class="petit"><b>${t('expr.eq')} :</b> ${M.trad(x.eq)}</p>
      <ul class="exemples"><li><span class="es">${esc(x.ex[0])}</span> ${M.btnEcouter(x.ex[0], voixDe(x))}<span class="trad">${M.trad({ fr: x.ex[1], en: x.ex[2], vi: x.ex[3] })}</span></li></ul>
      <details class="expr-culture"><summary>📜 ${t('expr.culture')}</summary><p>${esc(tx(x.cult))}</p></details>
      <button class="btn petit expr-connue ${connues()[x.es] ? 'vert' : ''}" data-connue="${esc(x.es)}">${connues()[x.es] ? '✅ ' + t('expr.connue') : '☐ ' + t('expr.connue')}</button>
    </article>`;

  const carteVerbe = (x) => `
    <article class="carte verre expr-carte" style="--c:var(--${{ pronominal: 'sarcelle', preposicion: 'safran', perifrasis: 'violet', locucion: 'rouge' }[x.c]})">
      <div class="expr-tete"><span>${M.puceNiv(x.n)} <span class="puce">${CATS_VER[x.c]} ${t('expr.cat.' + x.c)}</span></span></div>
      <h3 class="serif expr-es">${esc(x.es)} ${M.btnEcouter(x.es.replace(/\+.*$/, '').replace(' / ', ', '))}</h3>
      <p>${M.trad(x.sens)}</p>
      <ul class="exemples"><li><span class="es">${esc(x.ex[0])}</span> ${M.btnEcouter(x.ex[0])}<span class="trad">${M.trad({ fr: x.ex[1], en: x.ex[2], vi: x.ex[3] })}</span></li></ul>
      ${x.note ? `<p class="petit expr-note">💡 ${esc(tx(x.note))}</p>` : ''}
      <button class="btn petit expr-connue ${connues()[x.es] ? 'vert' : ''}" data-connue="${esc(x.es)}">${connues()[x.es] ? '✅ ' + t('expr.connue') : '☐ ' + t('expr.connue')}</button>
    </article>`;

  // ------------------------------------------------------------ quiz
  function questions(pool, nb) {
    const choisies = M.melanger(pool).slice(0, Math.min(nb, pool.length));
    return choisies.map((x) => {
      const autres = M.melanger(pool.filter((y) => y !== x && tx(y.sens) !== tx(x.sens))).slice(0, 2);
      const choix = M.melanger([x, ...autres]);
      return {
        q: t('expr.quiz.q', { e: x.es }),
        choix: choix.map((c) => tx(c.sens)),
        bon: choix.indexOf(x),
        expl: x.cult ? T2(tx(x.eq) + ' — ' + tx(x.cult)) : T2(tx(x.note || x.sens)),
      };
    });
  }
  const T2 = (s) => ({ fr: s, en: s, vi: s });

  // ------------------------------------------------------------ page
  M.routes.expresiones = (main, [ongletInit]) => {
    let onglet = ['exp', 'verbes', 'quiz'].includes(ongletInit) ? ongletInit : M.lire('filtre.expr.onglet', 'exp');
    let niv = M.lire('filtre.expr', 'tous');
    let cat = 'toutes';
    let recherche = '';
    const jour = exprDuJour();

    const dessiner = () => {
      const base = onglet === 'verbes' ? VERBOS_PREP : EXPRESIONES;
      const cats = onglet === 'verbes' ? CATS_VER : CATS_EXP;
      const q = M.normaliser(recherche);
      const liste = base.filter((x) => (niv === 'tous' || x.n === niv) && (cat === 'toutes' || x.c === cat)
        && (!q || M.normaliser(x.es + ' ' + tx(x.sens) + ' ' + (x.eq ? tx(x.eq) : '')).includes(q)));
      const nbConnues = [...EXPRESIONES, ...VERBOS_PREP].filter((x) => connues()[x.es]).length;

      main.innerHTML = `
        <div class="titre-page"><div><h1>🗣️ ${t('nav.expresiones')}</h1><p>${t('expr.intro')}</p></div>
          <span class="puce">✅ ${t('expr.connues', { n: nbConnues, total: EXPRESIONES.length + VERBOS_PREP.length })}</span></div>

        <div class="carte verre expr-jour">
          <span class="puce">⭐ ${t('expr.jour')}</span> ${M.puceNiv(jour.n)} <span class="drapeau">${drapeau(jour)}</span>
          <h2 class="serif">« ${esc(jour.es)} » ${M.btnEcouter(jour.es, voixDe(jour))}</h2>
          <p>${M.trad(jour.sens)} · <span class="doux">${M.trad(jour.eq)}</span></p>
          <p class="petit doux">📜 ${esc(tx(jour.cult))}</p>
        </div>

        <div class="onglets" role="tablist">
          <button class="filtre ${onglet === 'exp' ? 'actif' : ''}" data-onglet="exp">💬 ${t('expr.onglet.exp')} (${EXPRESIONES.length})</button>
          <button class="filtre ${onglet === 'verbes' ? 'actif' : ''}" data-onglet="verbes">🔗 ${t('expr.onglet.verbes')} (${VERBOS_PREP.length})</button>
          <button class="filtre ${onglet === 'quiz' ? 'actif' : ''}" data-onglet="quiz">❓ ${t('expr.onglet.quiz')}</button>
        </div>

        ${onglet === 'quiz' ? `<div class="carte verre"><p>${t('expr.quiz.intro')}</p>
            <div class="filtres">
              <button class="filtre ${cat !== 'verbes' ? 'actif' : ''}" data-qpool="exp">💬 ${t('expr.onglet.exp')}</button>
              <button class="filtre ${cat === 'verbes' ? 'actif' : ''}" data-qpool="verbes">🔗 ${t('expr.onglet.verbes')}</button>
            </div>
            ${M.filtreNiveaux(niv)}
            <div id="zone-quiz"></div>
            <button class="btn plein" id="nouveau-quiz" style="margin-top:12px">🔄 ${t('expr.quiz.nouveau')}</button></div>`
        : `${onglet === 'verbes' ? `<p class="carte verre petit">${t('expr.verbes.intro')}</p>` : ''}
          ${M.filtreNiveaux(niv)}
          <div class="filtres">
            <button class="filtre ${cat === 'toutes' ? 'actif' : ''}" data-cat="toutes">${t('tous')}</button>
            ${Object.entries(cats).map(([c, em]) => `<button class="filtre ${cat === c ? 'actif' : ''}" data-cat="${c}">${em} ${t('expr.cat.' + c)}</button>`).join('')}
          </div>
          <input class="champ" type="search" id="chercher-expr" placeholder="${esc(t('expr.chercher'))}" value="${esc(recherche)}" style="margin-bottom:16px">
          <div class="grille expr-grille">${liste.map(onglet === 'verbes' ? carteVerbe : carteExpr).join('') || `<p class="vide">${t('aucun')}</p>`}</div>`}`;

      main.querySelectorAll('[data-onglet]').forEach((b) => b.addEventListener('click', () => {
        onglet = b.dataset.onglet; cat = 'toutes'; M.ecrire('filtre.expr.onglet', onglet); dessiner();
      }));
      main.querySelectorAll('[data-niv]').forEach((b) => b.addEventListener('click', () => { niv = b.dataset.niv; M.ecrire('filtre.expr', niv); dessiner(); }));
      main.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => { cat = b.dataset.cat; dessiner(); }));
      const champ = main.querySelector('#chercher-expr');
      if (champ) champ.addEventListener('input', () => {
        recherche = champ.value; const pos = champ.selectionStart; dessiner();
        const c2 = main.querySelector('#chercher-expr'); c2.focus(); c2.setSelectionRange(pos, pos);
      });
      main.querySelectorAll('[data-connue]').forEach((b) => b.addEventListener('click', () => {
        const k = b.dataset.connue; const c = connues();
        if (c[k]) delete c[k]; else { c[k] = 1; M.gagner(2); }
        M.sauver(); dessiner();
      }));

      if (onglet === 'quiz') {
        main.querySelectorAll('[data-qpool]').forEach((b) => b.addEventListener('click', () => { cat = b.dataset.qpool === 'verbes' ? 'verbes' : 'toutes'; dessiner(); }));
        const lancer = () => {
          const pool0 = cat === 'verbes' ? VERBOS_PREP : EXPRESIONES;
          let pool = pool0.filter((x) => niv === 'tous' || x.n === niv);
          if (pool.length < 4) pool = pool0;
          const qs = questions(pool, 8);
          const z = main.querySelector('#zone-quiz');
          z.innerHTML = M.quizHTML(qs, 'expr');
          M.brancherQuiz(z, qs, (bons, total) => M.gagner(bons * 3, t('expr.quiz.fini', { n: bons, total })));
        };
        lancer();
        main.querySelector('#nouveau-quiz').addEventListener('click', lancer);
      }
    };
    dessiner();
  };
})();
