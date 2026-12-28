// Lectures du jour (articles et histoires avec notes de vocabulaire) et fiches pays.
(function () {
  'use strict';
  const { t, tx, esc } = M;
  const paysDe = (id) => PAYS.find((p) => p.id === id);

  M.lectureDuJour = () => {
    const n = M.nivIdx(M.etat.niveau);
    const l = LECTURES.filter((x) => Math.abs(M.nivIdx(x.niveau) - n) <= 1);
    const pool = l.length ? l : LECTURES;
    return pool[M.jour() % pool.length];
  };

  // ------------------------------------------------------------ liste
  M.routes.lectures = (main) => {
    let niv = M.lire('filtre.lectures', 'tous');
    let type = 'tous';
    const jour = M.lectureDuJour();
    const dessiner = () => {
      const liste = LECTURES.filter((l) => (niv === 'tous' || l.niveau === niv) && (type === 'tous' || l.type === type));
      main.innerHTML = `
        <div class="titre-page"><div><h1>📰 ${t('nav.lectures')}</h1><p>${t('lect.intro')}</p></div></div>
        <a class="carte verre tuile" href="#/lecture/${jour.id}" style="margin-bottom:20px;display:grid;grid-template-columns:auto 1fr;gap:20px;align-items:center">
          <span style="font-size:4rem">${jour.emoji}</span>
          <div><span class="puce">⭐ ${t('accueil.article')}</span> ${M.puceNiv(jour.niveau)} <span class="drapeau">${jour.drapeau}</span>
          <h2 class="serif" style="margin:8px 0">${esc(jour.titre)}</h2><p>${esc(tx(jour.resume))}</p></div></a>
        ${M.filtreNiveaux(niv)}
        <div class="filtres">${['tous', 'articulo', 'historia', 'leyenda'].map((x) => `<button class="filtre ${type === x ? 'actif' : ''}" data-type="${x}">${t('lect.' + x)}</button>`).join('')}</div>
        <div class="grille">${liste.map((l) => `
          <a class="tuile verre" href="#/lecture/${l.id}">
            ${l.id in M.prog.lectures ? '<span class="fait puce">✅</span>' : ''}
            <span class="emoji">${l.emoji}</span> ${M.puceNiv(l.niveau)} <span class="drapeau" style="font-size:1.2rem">${l.drapeau}</span>
            <span class="puce">${t('lect.' + l.type)}</span>
            <h3 class="serif">${esc(l.titre)}</h3><p>${esc(tx(l.resume))}</p></a>`).join('') || `<p class="vide">${t('aucun')}</p>`}</div>`;
      main.querySelectorAll('[data-niv]').forEach((b) => b.addEventListener('click', () => { niv = b.dataset.niv; M.ecrire('filtre.lectures', niv); dessiner(); }));
      main.querySelectorAll('[data-type]').forEach((b) => b.addEventListener('click', () => { type = b.dataset.type; dessiner(); }));
    };
    dessiner();
  };

  // Surligne la première apparition de chaque mot du glossaire.
  function annoter(parrafos, glosario) {
    const ordre = glosario.map((g, k) => ({ g, k })).sort((a, b) => b.g.es.length - a.g.es.length);
    const faits = new Set();
    return parrafos.map((p) => {
      let s = esc(p.es);
      ordre.forEach(({ g, k }) => {
        if (faits.has(k)) return;
        const motif = esc(g.es).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(`(?<![\\p{L}\\p{N}])${motif}(?![\\p{L}\\p{N}])`, 'iu');
        if (re.test(s)) { s = s.replace(re, (x) => `\u0001${k}\u0002${x}\u0003`); faits.add(k); }
      });
      return s.replace(/\u0001(\d+)\u0002([^\u0003]*)\u0003/g, (_, k, x) => `<mark data-g="${k}" tabindex="0">${x}</mark>`);
    });
  }

  // ------------------------------------------------------------ lecture
  M.routes.lecture = (main, [id]) => {
    const l = LECTURES.find((x) => x.id === id);
    if (!l) { location.hash = '#/lectures'; return; }
    const p = paysDe(l.pays);
    let tradVisible = M.lire('lect.trad', false);
    const textes = annoter(l.parrafos, l.glosario);
    const voix = p ? p.voix : 'es-ES';
    main.innerHTML = `
      <div class="article-mise">
        <article class="article verre">
          <a href="#/lectures">← ${t('nav.lectures')}</a>
          <div style="margin:14px 0 6px"><span class="drapeau">${l.drapeau}</span> ${M.puceNiv(l.niveau)} <span class="puce">${t('lect.' + l.type)}</span>
            ${p ? `<a class="puce" href="#/pays/${p.id}">${esc(tx(p.nom))}</a>` : ''}</div>
          <h1>${esc(l.titre)}</h1>
          <p class="chapo">${esc(tx(l.resume))}</p>
          <div class="etapes-lecture">
            <div class="etape"><h4>🔎 ${t('lect.avant')}</h4><p>${esc(tx(l.antes))}</p></div>
            <div class="etape"><h4>📖 ${t('lect.pendant')}</h4><p>${t('lect.pendant.aide')}</p></div>
          </div>
          <div class="filtres">
            <button class="btn petit" id="tout-lire">🔊 ${t('lect.ecouter')}</button>
            <button class="btn petit" id="stop">⏹️ ${t('stop')}</button>
            <button class="btn petit" id="trad">🌐 ${t('lect.traductions')}</button>
          </div>
          <div class="texte">${textes.map((s, k) => `<p>${s} ${M.btnEcouter(l.parrafos[k].es, voix)}</p>
            <p class="trad-para ${tradVisible ? '' : 'cache'}">${M.etat.appui === 'fr+en' ? `${esc(l.parrafos[k].fr)}<br><i>${esc(l.parrafos[k].en)}</i>` : esc(l.parrafos[k][M.lg()])}</p>`).join('')}</div>
          <h2>✅ ${t('lect.comprehension')}</h2>
          ${M.quizHTML(l.preguntas, l.id)}
          <div class="etape" style="margin-top:18px"><h4>💬 ${t('lect.apres')}</h4><p>${esc(tx(l.despues))}</p>
            <textarea class="champ" rows="4" id="ecrit" placeholder="${esc(t('lect.ecris'))}"></textarea>
            <p class="petit doux">${t('lect.garde')}</p></div>
        </article>
        <aside class="notes verre" aria-label="${esc(t('lect.notes'))}">
          <h3>📝 ${t('lect.notes')}</h3>
          ${l.glosario.map((g, k) => `<div class="note" data-n="${k}"><span class="es">${esc(g.es)}</span><span class="trad">${M.trad(g)}</span></div>`).join('')}
          ${p ? `<hr style="border:none;border-top:1px solid var(--ligne)"><h3><span class="drapeau">${p.drapeau}</span> ${esc(tx(p.nom))}</h3><p class="petit">${esc(tx(p.dato))}</p><a class="btn petit" href="#/pays/${p.id}">${t('voir.pays')} →</a>` : ''}
        </aside>
      </div>`;

    const cleEcrit = 'ecrit.' + l.id;
    const zoneEcrit = main.querySelector('#ecrit');
    zoneEcrit.value = M.lire(cleEcrit, '');
    zoneEcrit.addEventListener('input', () => M.ecrire(cleEcrit, zoneEcrit.value));

    main.querySelector('#tout-lire').addEventListener('click', () => M.dire(l.parrafos.map((x) => x.es).join(' '), voix));
    main.querySelector('#stop').addEventListener('click', () => window.speechSynthesis && speechSynthesis.cancel());
    main.querySelector('#trad').addEventListener('click', () => {
      tradVisible = !tradVisible; M.ecrire('lect.trad', tradVisible);
      main.querySelectorAll('.trad-para').forEach((x) => x.classList.toggle('cache', !tradVisible));
    });

    const activer = (k, defiler) => {
      main.querySelectorAll('mark.actif, .note.actif').forEach((x) => x.classList.remove('actif'));
      const mk = main.querySelector(`mark[data-g="${k}"]`); const n = main.querySelector(`.note[data-n="${k}"]`);
      if (mk) mk.classList.add('actif');
      if (n) { n.classList.add('actif'); if (defiler === 'note') n.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      if (mk && defiler === 'texte') mk.scrollIntoView({ block: 'center', behavior: 'smooth' });
    };
    // Petite bulle de traduction au survol ou au toucher d'un mot surligné.
    const bulle = document.createElement('div'); bulle.className = 'bulle-mot verre cache'; document.body.appendChild(bulle);
    const montrer = (mk) => {
      const g = l.glosario[+mk.dataset.g];
      bulle.innerHTML = `<b>${esc(g.es)}</b><br>${M.trad(g)}`;
      const r = mk.getBoundingClientRect();
      bulle.style.left = Math.max(8, Math.min(window.innerWidth - 290, r.left + window.scrollX)) + 'px';
      bulle.style.top = (r.bottom + window.scrollY + 6) + 'px';
      bulle.classList.remove('cache');
    };
    const cacher = () => bulle.classList.add('cache');
    main.querySelectorAll('mark[data-g]').forEach((mk) => {
      mk.addEventListener('mouseenter', () => { montrer(mk); activer(mk.dataset.g, 'note'); });
      mk.addEventListener('mouseleave', cacher);
      mk.addEventListener('focus', () => { montrer(mk); activer(mk.dataset.g, 'note'); });
      mk.addEventListener('blur', cacher);
      mk.addEventListener('click', () => { montrer(mk); activer(mk.dataset.g, 'note'); M.dire(l.glosario[+mk.dataset.g].es, voix); });
    });
    main.querySelectorAll('.note').forEach((n) => n.addEventListener('click', () => { activer(n.dataset.n, 'texte'); M.dire(l.glosario[+n.dataset.n].es, voix); }));
    window.addEventListener('hashchange', () => bulle.remove(), { once: true });

    M.brancherQuiz(main, l.preguntas, (bons) => {
      const premier = !(l.id in M.prog.lectures);
      M.prog.lectures[l.id] = bons;
      M.gagner(premier ? 15 + bons * 3 : bons, t('lect.finie')); M.evt('lecture');
    });
  };

  // ------------------------------------------------------------ pays
  M.routes.pays = (main, [id]) => {
    if (id) return fichePays(main, id);
    const regions = Object.keys(REGIONS);
    main.innerHTML = `
      <div class="titre-page"><div><h1>🌎 ${t('nav.pays')}</h1><p>${t('pays.intro', { n: PAYS.length })}</p></div></div>
      ${regions.map((r) => {
        const l = PAYS.filter((p) => p.region === r);
        return `<h2 class="section-titre">${esc(tx(REGIONS[r]))}</h2>
          <div class="grille serree">${l.map((p) => `<a class="tuile verre pays-tuile" href="#/pays/${p.id}">
            <span class="drapeau">${p.drapeau}</span><h3>${esc(p.es)}</h3><p>${esc(tx(p.nom))} · ${esc(p.capitale)}</p>
            <p class="petit">« ${esc(p.expressions[0].es)} »</p></a>`).join('')}</div>`;
      }).join('')}`;
  };

  function fichePays(main, id) {
    const p = paysDe(id);
    if (!p) { location.hash = '#/pays'; return; }
    const lect = LECTURES.filter((l) => l.pays === id);
    const sims = SIMULATIONS.filter((s) => s.voix === p.voix || (s.drapeau === p.drapeau));
    main.innerHTML = `
      <div class="fiche-pays verre">
        <a href="#/pays">← ${t('nav.pays')}</a>
        <h1 style="margin-top:10px"><span class="drapeau" style="font-size:3rem">${p.drapeau}</span> ${esc(p.es)} ${M.btnEcouter(p.es, p.voix)}</h1>
        <p class="doux">${esc(tx(p.nom))} · ${esc(tx(REGIONS[p.region]))}</p>
        <div class="infos-pays">
          <div><span>${t('pays.capitale')}</span>${esc(p.capitale)}</div>
          <div><span>${t('pays.population')}</span>${esc(p.pop)}</div>
          <div><span>${t('pays.monnaie')}</span>${esc(p.monnaie)}</div>
          <div><span>${t('pays.plat')}</span>${esc(tx(p.plat))}</div>
        </div>
        <div class="encadre culture"><b>🌟 ${t('pays.lesaviez')}</b>${esc(tx(p.dato))}</div>
        <div class="encadre astuce"><b>🗣️ ${t('pays.accent')}</b>${esc(tx(p.rasgos))}</div>
        <h2>💬 ${t('pays.expressions')}</h2>
        <ul class="exemples">${p.expressions.map((e) => `<li><span class="es">${esc(e.es)}</span> ${M.btnEcouter(e.es, p.voix)}<span class="trad">${M.trad(e)}</span></li>`).join('')}</ul>
        <h2>📍 ${t('pays.lieux')}</h2>
        <div class="filtres">${p.lieux.map((x) => `<span class="puce">${esc(x)}</span>`).join('')}</div>
        ${lect.length ? `<h2>📰 ${t('pays.lire')}</h2><div class="grille">${lect.map((l) => `<a class="tuile verre" href="#/lecture/${l.id}"><span class="emoji">${l.emoji}</span> ${M.puceNiv(l.niveau)}<h3 class="serif">${esc(l.titre)}</h3></a>`).join('')}</div>` : ''}
        ${sims.length ? `<h2>💬 ${t('pays.pratiquer')}</h2><div class="grille">${sims.map((s) => `<a class="tuile verre" href="#/sim/${s.id}"><span class="emoji">${s.decor}</span> ${M.puceNiv(s.niveau)}<h3>${esc(tx(s.titre))}</h3><p>${esc(s.lieu)}</p></a>`).join('')}</div>` : ''}
      </div>`;
  }
})();
