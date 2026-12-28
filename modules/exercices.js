// =====================================================================
//  Exercices (données : donnees/exercices*.js, window.EXOS).
//  Neuf types, un objet par type dans TYPES : corps() dessine l'exercice,
//  noter() rend { pts: 0 à 1, solution, accents }.
//    trou    { es:'Yo {soy} Ana', fr, en }          texte à trous
//    choix   { es:'Yo ___ Ana', choix:[bon, …] }    choix multiple (le bon en premier)
//    ordre   { es, fr, en }                         mots à remettre dans l'ordre
//    paires  { p:[[es, fr, en] ou [es, es2], …] }   associer
//    tri     { cols:[A, B], a:[…], b:[…] }          classer en deux colonnes
//    erreur  { es:'Yo {soy>estoy} cansado' }        trouver et corriger la faute
//    transfo { de:'…', c:{fr, en}, rep:[…] }        transformer la phrase
//    dictee  { es, fr, en }                         écouter et écrire
//    trad    { src:{fr, en}, rep:[…] }              traduire
//  M.exosHTML(liste) donne le bloc ; M.brancherExos(racine, liste, fini) l'anime.
//  Page « Atelier » : #/exercices, séries de 10 au choix du niveau et du type.
// =====================================================================
(function () {
  'use strict';
  const { t, tx, esc } = M;

  // Les réponses acceptées d'un trou : {soy/era} → ['soy', 'era'].
  const morceaux = (phrase) => phrase.split(/(\{[^}]+\})/).filter(Boolean);
  const reponsesDe = (m) => m.slice(1, -1).split('/').map((x) => x.trim());
  const sansPonct = (s) => M.propre(String(s).replace(/[—…]/g, ' '));   // minuscules, sans ponctuation
  const sansTout = (s) => M.sansAccents(sansPonct(s));                  // + sans accents

  // Compare une saisie aux réponses : 1 juste, 0.5 juste sauf accents, 0 faux.
  function comparer(saisie, bonnes) {
    const a = sansPonct(saisie);
    if (!a) return 0;
    if (bonnes.some((b) => sansPonct(b) === a)) return 1;
    if (bonnes.some((b) => sansTout(b) === sansTout(saisie))) return 0.5;
    return 0;
  }
  const colorer = (n, note) => {
    n.classList.toggle('ok', note === 1); n.classList.toggle('ko', note === 0); n.classList.toggle('moyen', note === 0.5);
  };
  const champ = (cls, cle) => `<input class="champ ${cls}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(t(cle))}" aria-label="${esc(t(cle))}">`;
  const droite = (p) => (p.length === 2 ? p[1] : M.tradTexte({ fr: p[1], en: p[2] }));

  // Phrase avec une faute : [{ mot, bon: ['…'] | null }, …]
  const motsErreur = (e) => e.es.match(/[^\s{]*\{[^}]+\}\S*|\S+/g).map((m) => {
    const x = m.match(/^([^{]*)\{([^>]+)>([^}]+)\}(.*)$/);
    return x ? { mot: x[1] + x[2] + x[4], bon: x[3].split('/') } : { mot: m, bon: null };
  });

  const TYPES = M.TYPES_EXO = {
    choix: {
      em: '👆',
      corps: (e) => `<p class="es exo-phrase">${esc(e.es).replace('___', '<span class="blanc">?</span>')}</p>
        <div class="exo-choix" role="group">${M.melanger(e.choix.map((c, k) => ({ c, k }))).map((o) => `<button class="reponse" type="button" aria-pressed="false" data-k="${o.k}">${esc(o.c)}</button>`).join('')}</div>`,
      brancher: (it) => it.addEventListener('click', (ev) => {
        const b = ev.target.closest('.reponse'); if (!b || it.classList.contains('corrige')) return;
        it.querySelectorAll('.reponse').forEach((x) => { x.classList.toggle('choisi', x === b); x.setAttribute('aria-pressed', x === b); });
        const blanc = it.querySelector('.blanc'); if (blanc) blanc.textContent = b.textContent;
      }),
      noter: (it, e) => {
        const b = it.querySelector('.choisi');
        it.querySelectorAll('.reponse').forEach((x) => { x.disabled = true; if (x.dataset.k === '0') x.classList.add('bon'); });
        const juste = !!b && b.dataset.k === '0';
        if (b && !juste) b.classList.add('mauvais');
        const mis = (c) => (e.es.includes('___') ? e.es.replace('___', c) : c);
        return { pts: juste ? 1 : 0, solution: mis(e.choix[0]), saisie: b ? mis(e.choix[+b.dataset.k]) : '' };
      },
    },
    trou: {
      em: '✏️',
      corps: (e) => `<p class="es exo-phrase">${morceaux(e.es).map((m) => (m.startsWith('{')
        ? `<input class="champ trou" data-rep="${esc(reponsesDe(m).join('|'))}" size="${Math.max(4, reponsesDe(m)[0].length + 1)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(t('exo.trou'))}">`
        : esc(m))).join('')}</p>`,
      noter: (it, e) => {
        const notes = [...it.querySelectorAll('.trou')].map((c) => { const n = comparer(c.value, c.dataset.rep.split('|')); colorer(c, n); return n; });
        const champs = [...it.querySelectorAll('.trou')]; let i = 0, j = 0;
        const vides = champs.every((c) => !c.value.trim());
        return { pts: notes.reduce((a, b) => a + b, 0) / notes.length, accents: !notes.includes(0), solution: e.es.replace(/\{([^}]+)\}/g, (_, r) => r.split('/')[0]),
          saisie: vides ? '' : e.es.replace(/\{[^}]+\}/g, () => champs[i++].value),
          solutions: [e.es.replace(/\{([^}]+)\}/g, (_, r) => { const c = champs[j++].value, l = reponsesDe(`{${r}}`); return l.find((x) => sansTout(x) === sansTout(c)) || l[0]; })] };
      },
    },
    ordre: {
      em: '🧩',
      corps: (e) => `<div class="ordre-cible es" aria-label="${esc(t('exo.ta.phrase'))}"></div>
        <div class="ordre-mots">${M.melanger(e.es.split(' ').map((w, k) => ({ w, k }))).map((m) => `<button class="mot-ordre" type="button" data-k="${m.k}">${esc(m.w)}</button>`).join('')}</div>
        <button class="btn petit ordre-raz" type="button">↺ ${t('exo.recommencer')}</button>`,
      // Un clic ajoute le mot, un clic dans la phrase le retire.
      brancher: (it) => {
        const cible = it.querySelector('.ordre-cible'), reserve = it.querySelector('.ordre-mots');
        it.addEventListener('click', (ev) => {
          if (it.classList.contains('corrige')) return;
          const b = ev.target.closest('.mot-ordre');
          if (b) { (b.parentElement === reserve ? cible : reserve).appendChild(b); return; }
          if (ev.target.closest('.ordre-raz')) [...cible.children].forEach((x) => reserve.appendChild(x));
        });
      },
      noter: (it, e) => {
        const fait = [...it.querySelectorAll('.ordre-cible .mot-ordre')].map((b) => b.textContent).join(' ');
        return { pts: sansPonct(fait) === sansPonct(e.es) ? 1 : 0, solution: e.es, saisie: fait };
      },
    },
    paires: {
      em: '🔗',
      corps: (e) => {
        const col = (cote, liste) => `<div class="paires-col">${M.melanger(liste).map((o) => `<button class="paire ${cote === 'g' ? 'es' : ''}" type="button" data-cote="${cote}" data-k="${o.k}"><i class="paire-no" aria-hidden="true"></i><span>${esc(o.x)}</span></button>`).join('')}</div>`;
        return `<div class="paires">${col('g', e.p.map((p, k) => ({ x: p[0], k })))}${col('d', e.p.map((p, k) => ({ x: droite(p), k })))}</div>`;
      },
      // Deux clics, un par colonne, forment une paire ; recliquer dessus la défait.
      brancher: (it) => {
        const lib = (n) => it.querySelectorAll(`[data-lien="${n}"]`).forEach((x) => { delete x.dataset.lien; x.querySelector('.paire-no').textContent = ''; });
        it.addEventListener('click', (ev) => {
          const b = ev.target.closest('.paire'); if (!b || it.classList.contains('corrige')) return;
          if (b.dataset.lien) { lib(b.dataset.lien); return; }
          const sel = it.querySelector('.paire.choisi');
          if (!sel || sel.dataset.cote === b.dataset.cote) { if (sel) sel.classList.remove('choisi'); if (sel !== b) b.classList.add('choisi'); return; }
          sel.classList.remove('choisi');
          let n = 1; while (it.querySelector(`[data-lien="${n}"]`)) n++;
          [sel, b].forEach((x) => { x.dataset.lien = n; x.querySelector('.paire-no').textContent = n; });
        });
      },
      noter: (it, e) => {
        let bons = 0;
        it.querySelectorAll('.paire[data-cote="g"]').forEach((g) => {
          const d = g.dataset.lien && it.querySelector(`.paire[data-cote="d"][data-lien="${g.dataset.lien}"]`);
          const juste = !!d && d.dataset.k === g.dataset.k;
          if (juste) bons++;
          [g, d].forEach((x) => { if (x) x.classList.add(juste ? 'ok' : 'ko'); });
        });
        return { pts: bons / e.p.length, solution: e.p.map((p) => `${p[0]} = ${droite(p)}`).join(' · '), muet: true };
      },
    },
    tri: {
      em: '🗂️',
      corps: (e) => `<div class="tri">${M.melanger([...e.a.map((x) => [x, 0]), ...e.b.map((x) => [x, 1])]).map(([x, k]) => `<div class="tri-ligne" data-k="${k}"><span class="es">${esc(x)}</span>
        <span class="tri-choix" role="group" aria-label="${esc(x)}">${e.cols.map((c, j) => `<button type="button" data-j="${j}" aria-pressed="false">${esc(tx(c))}</button>`).join('')}</span></div>`).join('')}</div>`,
      brancher: (it) => it.addEventListener('click', (ev) => {
        const b = ev.target.closest('.tri-choix button'); if (!b || it.classList.contains('corrige')) return;
        b.parentElement.querySelectorAll('button').forEach((x) => { x.classList.toggle('choisi', x === b); x.setAttribute('aria-pressed', x === b); });
      }),
      noter: (it, e) => {
        const lignes = [...it.querySelectorAll('.tri-ligne')]; let bons = 0;
        lignes.forEach((l) => { const b = l.querySelector('.choisi'); const juste = !!b && b.dataset.j === l.dataset.k; if (juste) bons++; l.classList.add(juste ? 'ok' : 'ko'); });
        return { pts: bons / lignes.length, solution: `${tx(e.cols[0])} : ${e.a.join(', ')} · ${tx(e.cols[1])} : ${e.b.join(', ')}`, muet: true };
      },
    },
    erreur: {
      em: '🔎',
      corps: (e) => `<p class="exo-phrase phrase-erreur es">${motsErreur(e).map((m, k) => `<button class="mot-erreur" type="button" aria-pressed="false" data-k="${k}">${esc(m.mot)}</button>`).join(' ')}</p>${champ('correction', 'exo.correction')}`,
      brancher: (it) => it.addEventListener('click', (ev) => {
        const b = ev.target.closest('.mot-erreur'); if (!b || it.classList.contains('corrige')) return;
        it.querySelectorAll('.mot-erreur').forEach((x) => { x.classList.toggle('choisi', x === b); x.setAttribute('aria-pressed', x === b); });
        it.querySelector('.correction').focus();
      }),
      // La moitié des points pour avoir trouvé la faute, l'autre pour la corriger.
      noter: (it, e) => {
        const mots = motsErreur(e), k = mots.findIndex((m) => m.bon), b = it.querySelector('.mot-erreur.choisi'), c = it.querySelector('.correction');
        const trouve = !!b && +b.dataset.k === k, n = comparer(c.value, mots[k].bon);
        if (b && !trouve) b.classList.add('ko');
        it.querySelector(`.mot-erreur[data-k="${k}"]`).classList.add('ok');
        colorer(c, n);
        // Ñico explique la correction proposée, ou, à défaut, la faute de départ.
        const mis = (x) => e.es.replace(/\{[^}]+\}/, () => x), d = e.es.match(/\{([^>]+)>([^}]+)\}/);
        return { pts: (trouve ? 0.5 : 0) + n / 2, accents: trouve && n > 0, solution: mis(mots[k].bon[0]), saisie: mis(n === 0 && c.value.trim() && trouve ? c.value : n === 0.5 ? c.value : d[1]), solutions: d[2].split('/').map(mis) };
      },
    },
    transfo: {
      em: '🔄',
      corps: (e) => `<p class="es exo-phrase">${esc(e.de)}</p><p class="exo-source">→ ${esc(tx(e.c))}</p>${champ('traduction', 'exo.en.espagnol')}`,
      noter: noterChamp,
    },
    dictee: {
      em: '🎧',
      corps: (e) => (M.aDeLaVoix() && M.voixPour('es-ES')
        ? `<div class="dictee-boutons">${M.btnEcouter(e.es)} <button class="btn petit dictee-lente" type="button">🐢 ${t('exo.lentement')}</button></div>${champ('traduction', 'exo.ecris.entendu')}`
        : `<div class="sans-voix"><p class="exo-source">${esc(M.tradTexte(e))}</p><p class="petit doux">${t('exo.sans.voix')}</p></div>${champ('traduction', 'exo.en.espagnol')}`),
      brancher: (it, e) => {
        it.addEventListener('click', (ev) => { if (ev.target.closest('.dictee-lente')) M.dire(e.es, 'es-ES', 0.6); });
        // Les voix du navigateur arrivent parfois après l'affichage : la vraie dictée remplace alors la traduction.
        if (it.querySelector('.sans-voix') && window.speechSynthesis) speechSynthesis.addEventListener('voiceschanged', () => {
          const zone = it.querySelector('.sans-voix');
          if (!zone || !it.isConnected || it.classList.contains('corrige') || !M.voixPour('es-ES')) return;
          const neuf = M.el(`<div>${TYPES.dictee.corps(e)}</div>`), saisie = it.querySelector('.traduction');
          zone.replaceWith(neuf.querySelector('.dictee-boutons')); saisie.placeholder = t('exo.ecris.entendu');
        });
      },
      noter: (it, e) => Object.assign(noterChamp(it, { rep: [e.es] }), { trad: true }),
    },
    trad: {
      em: '🌍',
      corps: (e) => `<p class="exo-source">${esc(tx(e.src))}</p>${champ('traduction', 'exo.en.espagnol')}`,
      noter: noterChamp,
    },
  };
  function noterChamp(it, e) {
    const inp = it.querySelector('.traduction'), pts = comparer(inp.value, e.rep);
    colorer(inp, pts);
    return { pts, accents: true, solution: e.rep[0], saisie: inp.value, solutions: e.rep };
  }

  // Toutes les leçons mêlent les types : un de chaque à tour de rôle.
  const ORDRE = Object.keys(TYPES);
  const alterner = (liste) => {
    const files = ORDRE.map((x) => liste.filter((e) => e.t === x)); const sortie = [];
    while (files.some((f) => f.length)) files.forEach((f) => { if (f.length) sortie.push(f.shift()); });
    return sortie;
  };
  M.exosDe = (id) => alterner((window.EXOS && window.EXOS[id]) || []);
  M.filtreTypes = (liste, actif) => `<div class="filtres types-exo">
      <button class="filtre ${actif === 'tous' ? 'actif' : ''}" type="button" data-type="tous">${t('exo.tous')} · ${liste.length}</button>
      ${ORDRE.map((x) => [x, liste.filter((e) => e.t === x).length]).filter(([, n]) => n).map(([x, n]) => `<button class="filtre ${actif === x ? 'actif' : ''}" type="button" data-type="${x}">${TYPES[x].em} ${t('exo.nom.' + x)} · ${n}</button>`).join('')}</div>`;

  M.exosHTML = (exos) => `<div class="exos">
      ${exos.map((e, i) => {
        const aide = ['trou', 'ordre', 'choix', 'erreur'].includes(e.t) && e.fr ? `<p class="trad">${M.trad(e)}</p>` : '';
        return `<div class="exo-item" data-i="${i}" data-t="${e.t}">
          <p class="petit doux exo-consigne"><span class="puce">${TYPES[e.t].em} ${t('exo.nom.' + e.t)}</span> ${i + 1}. ${t('exo.' + e.t)}</p>${aide}${TYPES[e.t].corps(e)}<div class="exo-retour cache" aria-live="polite"></div></div>`;
      }).join('')}
      <div class="filtres"><button class="btn plein" type="button" id="verifier-exos">✔️ ${t('exo.verifier')}</button>
        <button class="btn" type="button" id="refaire-exos" hidden>🔄 ${t('exo.refaire')}</button></div>
      <p class="score-exos es" aria-live="polite"></p></div>`;

  M.brancherExos = (racine, exos, fini) => {
    const z = racine.querySelector('.exos'); if (!z) return;
    const verifier = z.querySelector('#verifier-exos');
    z.querySelectorAll('.exo-item').forEach((it) => { const e = exos[+it.dataset.i]; if (TYPES[e.t].brancher) TYPES[e.t].brancher(it, e); });
    // Entrée passe au champ suivant ; sur le dernier, elle vérifie.
    const champs = [...z.querySelectorAll('input')];
    champs.forEach((inp, k) => inp.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Enter') return;
      ev.preventDefault();
      if (champs[k + 1]) champs[k + 1].focus(); else if (!verifier.hidden) verifier.click();
    }));

    verifier.addEventListener('click', () => {
      let total = 0, justes = 0;
      const suivi = M.prog.typesExo = M.prog.typesExo || {};
      z.querySelectorAll('.exo-item').forEach((it) => {
        const e = exos[+it.dataset.i], note = TYPES[e.t].noter(it, e), { pts, solution, accents, muet, trad } = note;
        total += pts; if (pts === 1) justes++;
        const s = suivi[e.t] = suivi[e.t] || { ok: 0, total: 0 }; s.total++; s.ok += pts;
        it.classList.add('corrige');
        it.querySelectorAll('input').forEach((x) => { x.readOnly = true; });
        const r = it.querySelector('.exo-retour');
        r.className = 'exo-retour ' + (pts === 1 ? 'ok' : pts > 0 ? 'moyen' : 'ko');
        r.innerHTML = (pts === 1 ? `✅ ${t('exo.bravo')}`
          : `${pts > 0 ? '🟡 ' + t(accents ? 'exo.accents' : 'exo.presque') : '💡'} ${t('exo.solution')} <span class="es">${esc(solution)}</span>${muet ? '' : ' ' + M.btnEcouter(solution)}`)
          + (trad ? `<br><span class="doux">${M.trad(e)}</span>` : '') + (pts < 1 ? M.expliHTML(e, note) : '');
      });
      const pc = Math.round((total / exos.length) * 100);
      z.querySelector('.score-exos').textContent = t('exo.score', { pc });
      verifier.hidden = true;
      z.querySelector('#refaire-exos').hidden = false;
      if (justes) M.evt('exo', justes); else M.sauver();
      if (fini) fini(pc);
    });
    z.querySelector('#refaire-exos').addEventListener('click', () => {
      z.replaceWith(M.el(M.exosHTML(exos))); M.brancherExos(racine, exos, fini);
      racine.querySelector('.exos').scrollIntoView({ block: 'start' });
    });
  };

  // ------------------------------------------------------------ atelier
  M.routes.exercices = (main) => {
    let niv = M.lire('filtre.exos', M.etat.niveau), type = M.lire('filtre.typeExo', 'tous');
    const dessiner = () => {
      const lecons = LECONS.filter((l) => niv === 'tous' || l.niveau === niv);
      const tout = lecons.flatMap((l) => ((window.EXOS || {})[l.id] || []));
      const totalSite = Object.values(window.EXOS || {}).reduce((a, x) => a + x.length, 0);
      const suivi = M.prog.typesExo || {};
      const melange = M.melanger(type === 'tous' ? tout : tout.filter((e) => e.t === type));
      const serie = (type === 'tous' ? alterner(melange) : melange).slice(0, 10);
      main.innerHTML = `
        <div class="titre-page"><div><h1>✍️ ${t('nav.exercices')}</h1><p>${t('atelier.intro', { n: totalSite, k: ORDRE.length })}</p></div></div>
        ${M.filtreNiveaux(niv)}
        <div class="grille types-grille">${['tous', ...ORDRE].map((x) => {
          const s = suivi[x];
          return `<button class="tuile verre type-carte ${type === x ? 'actif' : ''}" type="button" data-type="${x}" aria-pressed="${type === x}">
            <span class="emoji">${x === 'tous' ? '🎲' : TYPES[x].em}</span><h3>${t(x === 'tous' ? 'atelier.melange' : 'exo.nom.' + x)}</h3>
            <p>${t(x === 'tous' ? 'atelier.melange.aide' : 'exo.' + x)}</p>
            ${s ? `<div class="barre" title="${Math.round((s.ok / s.total) * 100)} %"><i style="width:${(s.ok / s.total) * 100}%"></i></div><span class="petit doux">${t('atelier.reussite', { pc: Math.round((s.ok / s.total) * 100) })}</span>` : ''}</button>`;
        }).join('')}</div>
        <div class="filtres" id="serie" style="justify-content:space-between"><h2 class="section-titre">${t('atelier.serie', { n: serie.length })}</h2>
          <button class="btn" type="button" id="autre-serie">🎲 ${t('atelier.autre')}</button></div>
        ${M.exosHTML(serie)}`;
      const refaire = (ancre) => { dessiner(); if (ancre) document.getElementById('serie').scrollIntoView({ block: 'start' }); };
      main.querySelectorAll('[data-niv]').forEach((b) => b.addEventListener('click', () => { niv = b.dataset.niv; M.ecrire('filtre.exos', niv); refaire(false); }));
      main.querySelectorAll('[data-type]').forEach((b) => b.addEventListener('click', () => { type = b.dataset.type; M.ecrire('filtre.typeExo', type); refaire(true); }));
      main.querySelector('#autre-serie').addEventListener('click', () => refaire(true));
      M.brancherExos(main, serie, (pc) => M.gagner(Math.round(pc / 10), t('exo.fini')));
    };
    dessiner();
  };
})();
