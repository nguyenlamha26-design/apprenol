// Leçons : liste par niveau et page de leçon avec quiz.
(function () {
  'use strict';
  const { t, tx, esc } = M;

  const filtreNiveaux = (actif, base) => `<div class="filtres" role="tablist">
      <button class="filtre ${actif === 'tous' ? 'actif' : ''}" data-niv="tous">${t('tous')}</button>
      ${M.NIVEAUX.map((n) => `<button class="filtre ${actif === n ? 'actif' : ''}" data-niv="${n}">${n} · ${t('niv.' + n)}</button>`).join('')}
    </div>`;
  M.filtreNiveaux = filtreNiveaux;

  M.routes.lecons = (main) => {
    let niv = M.lire('filtre.lecons', M.etat.niveau), vue = M.lire('vue.lecons', 'parcours');
    const dessiner = () => {
      const liste = LECONS.filter((l) => niv === 'tous' || l.niveau === niv);
      const faites = LECONS.filter((l) => l.id in M.prog.lecons).length;
      main.innerHTML = `
        <div class="titre-page"><div><h1>📘 ${t('nav.lecons')}</h1><p>${t('lecons.intro', { n: LECONS.length })}</p></div>
          <div style="min-width:220px"><div class="petit doux">${faites} / ${LECONS.length} ${t('terminees')}</div><div class="barre"><i style="width:${(faites / LECONS.length) * 100}%"></i></div></div></div>
        <div class="filtres"><button class="filtre ${vue === 'parcours' ? 'actif' : ''}" type="button" data-vue="parcours">🗺️ ${t('pc.parcours')}</button><button class="filtre ${vue === 'liste' ? 'actif' : ''}" type="button" data-vue="liste">📋 ${t('pc.liste')}</button></div>
        ${filtreNiveaux(niv)}
        ${vue === 'parcours' ? `<p class="doux petit">${t('pc.intro')}</p>${M.parcoursHTML(niv)}` : `<div class="grille">${liste.map((l) => {
          const score = M.prog.lecons[l.id];
          return `<a class="tuile verre" href="#/lecon/${l.id}">
            ${score != null ? `<span class="fait puce" title="${t('score')}">✅ ${score}%${M.prog.exos[l.id] != null ? ` · ✍️ ${M.prog.exos[l.id]}%` : ''}</span>` : ''}
            <span class="emoji">${l.emoji}</span> ${M.puceNiv(l.niveau)}
            <h3>${esc(tx(l.titre))}</h3>
            <p class="es" style="color:var(--rouge);font-size:.88rem;margin-bottom:4px">${esc(l.es)}</p>
            <p>${esc(tx(l.resume))}</p></a>`;
        }).join('')}</div>`}`;
      if (vue === 'parcours') M.brancherParcours(main);
      main.querySelectorAll('[data-vue]').forEach((b) => b.addEventListener('click', () => { vue = b.dataset.vue; M.ecrire('vue.lecons', vue); dessiner(); }));
      main.querySelectorAll('[data-niv]').forEach((b) => b.addEventListener('click', () => { niv = b.dataset.niv; M.ecrire('filtre.lecons', niv); dessiner(); }));
    };
    dessiner();
  };

  function section(s, i) {
    const tv = s.tab && M.tableauLecon(s.tab), tab = tv ? `<div style="overflow-x:auto"><table class="tab">
        ${tv.tete.some(Boolean) ? `<thead><tr>${tv.tete.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}
        <tbody>${tv.lignes.map((l) => `<tr>${l.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    const ex = s.ex ? `<ul class="exemples">${s.ex.map((e) => `<li><span class="es">${esc(e.es)}</span> ${M.btnEcouter(e.es)}<span class="trad">${M.trad(e)}</span></li>`).join('')}</ul>` : '';
    const encadre = (k, em) => (s[k] ? `<div class="encadre ${k}"><b>${em} ${t('encadre.' + k)}</b>${tx(s[k])}</div>` : '');
    return `<section id="s${i}"><h2>${esc(tx(s.h))}</h2>
      ${s.p ? `<p>${tx(s.p)}</p>` : ''}${tab}${s.p2 ? `<p>${tx(s.p2)}</p>` : ''}${ex}
      ${encadre('astuce', '💡')}${encadre('culture', '🌎')}${encadre('piege', '⚠️')}</section>`;
  }

  M.routes.lecon = (main, [id]) => {
    const i = LECONS.findIndex((l) => l.id === id);
    if (i < 0) { location.hash = '#/lecons'; return; }
    const l = LECONS[i];
    const memeNiv = LECONS.filter((x) => x.niveau === l.niveau);
    const j = memeNiv.indexOf(l);
    const prec = memeNiv[j - 1], suiv = memeNiv[j + 1] || LECONS[i + 1];
    main.innerHTML = `
      <div class="lecon">
        <nav class="lecon-sommaire verre" aria-label="${t('sommaire')}">
          <a href="#/lecons">← ${t('nav.lecons')}</a><hr style="border:none;border-top:1px solid var(--ligne)">
          ${l.sections.map((s, k) => `<a href="#s${k}" data-ancre="s${k}">${esc(tx(s.h))}</a>`).join('')}
          <a href="#quiz" data-ancre="quiz">🎯 ${t('quiz')}</a>
          ${M.exosDe(l.id).length ? `<a href="#exos" data-ancre="exos">✍️ ${t('exo.titre')}</a>` : ''}
        </nav>
        <article class="lecon-corps verre">
          <span class="emoji" style="font-size:2.4rem">${l.emoji}</span> ${M.puceNiv(l.niveau)}
          <h1>${esc(tx(l.titre))}</h1>
          <p class="es" style="color:var(--rouge)">${esc(l.es)} ${M.btnEcouter(l.es)}</p>
          <p class="doux">${esc(tx(l.resume))}</p>
          ${l.sections.map(section).join('')}
          <h2 id="quiz">🎯 ${t('quiz')}</h2>
          ${M.quizHTML(l.quiz, l.id)}
          <div class="apres-lecon"></div>
          ${M.exosDe(l.id).length ? `<h2 id="exos">✍️ ${t('exo.titre')}</h2><p class="doux">${t('exo.intro', { n: M.exosDe(l.id).length })}</p><div id="zone-exos"></div><div class="apres-lecon" data-fin hidden></div>` : ''}
          <div class="filtres" style="margin-top:24px;justify-content:space-between">
            ${prec ? `<a class="btn" href="#/lecon/${prec.id}">← ${esc(tx(prec.titre))}</a>` : '<span></span>'}
            ${suiv ? `<a class="btn plein" href="#/lecon/${suiv.id}">${esc(tx(suiv.titre))} →</a>` : ''}
          </div>
        </article>
      </div>`;
    // Les ancres internes ne doivent pas changer la route.
    main.querySelectorAll('[data-ancre]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault(); document.getElementById(a.dataset.ancre).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
    // Après la leçon : la séance avec Ñico et la scène, déverrouillée une fois la leçon travaillée.
    const apres = () => main.querySelectorAll('.apres-lecon').forEach((z) => {
      z.innerHTML = `${M.exosDe(l.id).length ? `<a class="scene-carte" href="#/seance/${l.id}"><span class="nico-petit">${M.nico('clin')}</span><span><b>🎯 ${t('pc.seance')}</b><span class="petit">${t('se.aide')}</span></span></a>` : ''}${M.carteScene(l.id)}`;
    });
    apres();
    M.brancherQuiz(main, l.quiz, (bons, total) => {
      const pc = Math.round((bons / total) * 100);
      const premier = !(l.id in M.prog.lecons);
      M.prog.lecons[l.id] = Math.max(pc, M.prog.lecons[l.id] || 0);
      M.gagner(premier ? 20 + bons * 2 : bons, t('lecon.finie')); apres();
    });
    // Exercices : tous, ou un seul type. Le score de la leçon ne compte que pour la série complète.
    const zone = main.querySelector('#zone-exos'), exos = M.exosDe(l.id);
    const dessinerExos = (type) => {
      const liste = type === 'tous' ? exos : exos.filter((e) => e.t === type);
      zone.innerHTML = M.filtreTypes(exos, type) + M.exosHTML(liste);
      zone.querySelectorAll('[data-type]').forEach((b) => b.addEventListener('click', () => dessinerExos(b.dataset.type)));
      M.brancherExos(zone, liste, (pc) => {
        const premier = type === 'tous' && !(l.id in M.prog.exos);
        if (type === 'tous') M.prog.exos[l.id] = Math.max(pc, M.prog.exos[l.id] || 0);
        M.gagner(premier ? 10 + Math.round(pc / 5) : Math.round(pc / 20), t('exo.fini'));
        if (type === 'tous') { apres(); main.querySelector('[data-fin]').hidden = false; }
      });
    };
    if (zone) dessinerExos('tous');
  };
})();
