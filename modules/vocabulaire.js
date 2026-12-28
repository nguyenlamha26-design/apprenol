// Vocabulaire : thèmes, listes de mots et six jeux.
(function () {
  'use strict';
  const { t, tx, esc } = M;
  const JEUX = [
    ['cartes', '🎴'], ['quiz', '❓'], ['memory', '🧠'], ['ecrire', '✍️'], ['pendu', '🪢'], ['ecoute', '👂'],
  ];
  const sansArticle = (s) => s.replace(/^(el|la|los|las|un|una) /i, '');
  const sens = (m) => (M.lg() === 'en' ? m.en : m.fr);
  const tousMots = () => VOCAB.flatMap((th) => th.mots.map((m) => Object.assign({ th }, m)));

  function motsDe(id) {
    if (id === 'revision') {
      const l = tousMots().filter((m) => { const b = M.boite(m); return b > 0 && b < 5; });
      return l.length >= 4 ? l : tousMots().filter((m) => M.nivIdx(m.th.niveau) <= M.nivIdx(M.etat.niveau));
    }
    if (id === 'niveau') return tousMots().filter((m) => m.th.niveau === M.etat.niveau);
    const th = VOCAB.find((x) => x.id === id);
    return th ? th.mots.map((m) => Object.assign({ th }, m)) : [];
  }
  const nomEnsemble = (id) => (id === 'revision' ? t('voc.revision') : id === 'niveau' ? t('voc.monniveau') : tx((VOCAB.find((x) => x.id === id) || {}).nom));

  // ------------------------------------------------------------ accueil
  M.routes.vocabulaire = (main) => {
    let niv = M.lire('filtre.vocab', 'tous');
    const aRevoir = tousMots().filter((m) => { const b = M.boite(m); return b > 0 && b < 5; }).length;
    const dessiner = () => {
      const themes = VOCAB.filter((th) => niv === 'tous' || th.niveau === niv);
      main.innerHTML = `
        <div class="titre-page"><div><h1>🎴 ${t('nav.vocabulaire')}</h1><p>${t('voc.intro', { n: tousMots().length, th: VOCAB.length })}</p></div></div>
        <div class="du-jour">
          <div class="carte verre"><h4>${t('voc.revision')}</h4>
            <p>${aRevoir ? t('voc.arevoir', { n: aRevoir }) : t('voc.rien')}</p>
            <div class="filtres">${JEUX.slice(0, 4).map(([j, em]) => `<a class="btn petit" href="#/jeu/${j}/revision">${em} ${t('jeu.' + j)}</a>`).join('')}</div></div>
          <div class="carte verre"><h4>${t('voc.monniveau')} ${M.puceNiv(M.etat.niveau)}</h4>
            <p>${t('voc.melange')}</p>
            <div class="filtres">${JEUX.map(([j, em]) => `<a class="btn petit" href="#/jeu/${j}/niveau">${em} ${t('jeu.' + j)}</a>`).join('')}</div></div>
        </div>
        ${M.filtreNiveaux(niv)}
        <div class="grille serree">${themes.map((th) => {
          const acquis = th.mots.filter((m) => M.boite(m) >= 3).length;
          return `<a class="tuile verre theme-tuile" href="#/theme/${th.id}">
            <span class="emoji">${th.emoji}</span>
            <h3>${esc(tx(th.nom))}</h3><p class="es" style="color:var(--rouge)">${esc(th.es)}</p>
            <p>${M.puceNiv(th.niveau)} · ${th.mots.length} ${t('mots')}</p>
            <div class="barre" style="margin-top:10px"><i style="width:${(acquis / th.mots.length) * 100}%"></i></div></a>`;
        }).join('')}</div>`;
      main.querySelectorAll('[data-niv]').forEach((b) => b.addEventListener('click', () => { niv = b.dataset.niv; M.ecrire('filtre.vocab', niv); dessiner(); }));
    };
    dessiner();
  };

  M.routes.theme = (main, [id]) => {
    const th = VOCAB.find((x) => x.id === id);
    if (!th) { location.hash = '#/vocabulaire'; return; }
    const etoiles = (b) => '●'.repeat(b) + '○'.repeat(5 - b);
    main.innerHTML = `
      <div class="titre-page"><div><a href="#/vocabulaire">← ${t('nav.vocabulaire')}</a>
        <h1>${th.emoji} ${esc(tx(th.nom))}</h1><p class="es" style="color:var(--rouge)">${esc(th.es)} · ${M.puceNiv(th.niveau)}</p></div>
        <button class="btn" id="tout-ecouter">🔊 ${t('voc.toutecouter')}</button></div>
      <div class="jeux-barre verre"><b>${t('voc.jouer')} :</b>${JEUX.map(([j, em]) => `<a class="btn petit" href="#/jeu/${j}/${th.id}">${em} ${t('jeu.' + j)}</a>`).join('')}</div>
      <div class="liste-mots">${th.mots.map((m) => `
        <div class="mot verre"><span class="em">${m.em}</span>
          <div style="flex:1"><span class="es">${esc(m.es)}</span><span class="trad">${M.trad(m)}</span>
          <span class="petit doux" title="${esc(t('voc.maitrise'))}" style="letter-spacing:2px">${etoiles(M.boite(m))}</span></div>
          ${M.btnEcouter(m.es)}</div>`).join('')}</div>`;
    main.querySelector('#tout-ecouter').addEventListener('click', () => M.dire(th.mots.map((m) => m.es).join('. '), 'es-ES', 0.85));
  };

  // ------------------------------------------------------------ jeux
  M.routes.jeu = (main, [type, id]) => {
    const mots = motsDe(id);
    if (mots.length < 4) { location.hash = '#/vocabulaire'; return; }
    const em = (JEUX.find((j) => j[0] === type) || [])[1] || '🎲';
    main.innerHTML = `
      <div class="titre-page"><div><a href="${['revision', 'niveau'].includes(id) ? '#/vocabulaire' : '#/theme/' + id}">← ${esc(nomEnsemble(id))}</a>
        <h1>${em} ${t('jeu.' + type)}</h1><p>${t('jeu.' + type + '.aide')}</p></div>
        <div class="filtres">${JEUX.filter((j) => j[0] !== type).map(([j, e]) => `<a class="btn petit" href="#/jeu/${j}/${id}">${e} ${t('jeu.' + j)}</a>`).join('')}</div></div>
      <div class="jeu verre" id="jeu"></div>`;
    const z = main.querySelector('#jeu');
    const jeux = { cartes, quiz, memory, ecrire, pendu, ecoute };
    (jeux[type] || cartes)(z, mots, id);
  };

  function finJeu(z, bons, total, rejouer) {
    M.prog.jeux++;
    M.gagner(5 + bons * 2, t('jeu.fini')); M.evt('jeu');
    const pc = total ? Math.round((bons / total) * 100) : 100;
    z.innerHTML = `<div class="vide"><div style="font-size:3rem">${pc >= 80 ? '🏆' : pc >= 50 ? '👏' : '💪'}</div>
      <h2>${t('quiz.score', { n: bons, total })}</h2><p>${pc >= 80 ? t('jeu.excellent') : pc >= 50 ? t('jeu.bien') : t('jeu.continue')}</p>
      <button class="btn plein" id="rejouer">🔄 ${t('rejouer')}</button></div>`;
    z.querySelector('#rejouer').addEventListener('click', rejouer);
  }

  // Cartes mémoire (Leitner : les mots les moins connus d'abord)
  function cartes(z, mots, id) {
    let pile = M.melanger(mots).sort((a, b) => M.boite(a) - M.boite(b)).slice(0, 15);
    let i = 0, bons = 0, inverse = M.lire('cartes.inverse', false);
    const dessiner = () => {
      if (i >= pile.length) { finJeu(z, bons, pile.length, () => cartes(z, mots, id)); return; }
      const m = pile[i];
      const recto = inverse ? `<span class="em">${m.em}</span><span class="grand" style="font-size:1.5rem">${M.trad(m)}</span>` : `<span class="em">${m.em}</span><span class="grand">${esc(m.es)}</span>`;
      const verso = inverse ? `<span class="grand">${esc(m.es)}</span>${M.btnEcouter(m.es)}` : `<span class="grand" style="font-size:1.5rem">${M.trad(m)}</span>${M.btnEcouter(m.es)}`;
      z.innerHTML = `<div class="jeu-entete"><span>${i + 1} / ${pile.length}</span>
          <label class="puce" style="cursor:pointer"><input type="checkbox" id="inv" ${inverse ? 'checked' : ''}> ${t('cartes.inverse')}</label></div>
        <div class="carte-flash" id="cf" tabindex="0" role="button" aria-label="${esc(t('cartes.retourner'))}">
          <div class="int"><div class="face verre">${recto}<span class="petit doux">${t('cartes.retourner')}</span></div><div class="face dos verre">${verso}</div></div></div>
        <div class="filtres" style="justify-content:center;margin-top:14px">
          <button class="btn" id="non">😕 ${t('cartes.arevoir')}</button><button class="btn vert" id="oui">😃 ${t('cartes.savais')}</button></div>`;
      const cf = z.querySelector('#cf');
      const retourner = () => { cf.classList.toggle('retournee'); if (!inverse && cf.classList.contains('retournee')) return; M.dire(m.es); };
      cf.addEventListener('click', (e) => { if (!e.target.closest('[data-dire]')) retourner(); });
      cf.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); retourner(); } });
      if (!inverse) M.dire(m.es);
      z.querySelector('#inv').addEventListener('change', (e) => { inverse = e.target.checked; M.ecrire('cartes.inverse', inverse); dessiner(); });
      z.querySelector('#oui').addEventListener('click', () => { M.noterMot(m, true); bons++; i++; dessiner(); });
      z.querySelector('#non').addEventListener('click', () => { M.noterMot(m, false); pile.push(m); i++; if (pile.length > 30) pile = pile.slice(0, 30); dessiner(); });
    };
    dessiner();
  }

  // QCM dans les deux sens
  function quiz(z, mots, id) {
    const qs = M.melanger(mots).slice(0, 10);
    let i = 0, bons = 0;
    const dessiner = () => {
      if (i >= qs.length) { finJeu(z, bons, qs.length, () => quiz(z, mots, id)); return; }
      const m = qs[i]; const versEs = i % 2 === 1;
      const autres = M.melanger(mots.filter((x) => x.es !== m.es)).slice(0, 3);
      const choix = M.melanger([m, ...autres]);
      z.innerHTML = `<div class="jeu-entete"><span>${i + 1} / ${qs.length}</span><span>✅ ${bons}</span></div>
        <div style="font-size:3rem">${m.em}</div>
        <h2 class="serif">${versEs ? M.trad(m) : esc(m.es) + ' ' + M.btnEcouter(m.es)}</h2>
        <div class="reponses" style="justify-content:center">${choix.map((c) => `<button class="reponse" data-es="${esc(c.es)}">${versEs ? esc(c.es) : esc(sens(c))}</button>`).join('')}</div>
        <div class="retour" id="r"></div>`;
      if (!versEs) M.dire(m.es);
      z.querySelectorAll('.reponse').forEach((b) => b.addEventListener('click', () => {
        const juste = b.dataset.es === m.es;
        z.querySelectorAll('.reponse').forEach((x) => { x.disabled = true; if (x.dataset.es === m.es) x.classList.add('bon'); });
        if (!juste) b.classList.add('mauvais'); else bons++;
        M.noterMot(m, juste);
        if (versEs) M.dire(m.es);
        setTimeout(() => { i++; dessiner(); }, juste ? 700 : 1500);
      }));
    };
    dessiner();
  }

  // Memory : retrouver les paires espagnol / traduction
  function memory(z, mots, id) {
    const choisis = M.melanger(mots).slice(0, 6);
    const cartesM = M.melanger(choisis.flatMap((m, k) => [{ k, txt: m.es, es: true, m }, { k, txt: sens(m), es: false, m }]));
    let ouvertes = [], trouvees = 0, coups = 0, bloque = false;
    z.innerHTML = `<div class="jeu-entete"><span id="coups">${t('memory.coups')} : 0</span><span id="paires">0 / 6</span></div>
      <div class="memory">${cartesM.map((c, i) => `<button data-i="${i}" aria-label="${esc(t('memory.carte'))} ${i + 1}">${esc(c.txt)}</button>`).join('')}</div>`;
    z.querySelectorAll('.memory button').forEach((b) => b.addEventListener('click', () => {
      if (bloque || b.classList.contains('vu') || b.classList.contains('trouve')) return;
      const c = cartesM[+b.dataset.i];
      b.classList.add('vu'); ouvertes.push(b);
      if (c.es) M.dire(c.txt);
      if (ouvertes.length < 2) return;
      coups++; z.querySelector('#coups').textContent = `${t('memory.coups')} : ${coups}`;
      const [a, d] = ouvertes.map((x) => cartesM[+x.dataset.i]);
      if (a.k === d.k && a.es !== d.es) {
        ouvertes.forEach((x) => { x.classList.remove('vu'); x.classList.add('trouve'); });
        ouvertes = []; trouvees++; M.noterMot(a.m, true);
        z.querySelector('#paires').textContent = `${trouvees} / 6`;
        if (trouvees === 6) setTimeout(() => finJeu(z, Math.max(0, 12 - coups + 6), 12, () => memory(z, mots, id)), 700);
      } else {
        bloque = true;
        setTimeout(() => { ouvertes.forEach((x) => x.classList.remove('vu')); ouvertes = []; bloque = false; }, 1000);
      }
    }));
  }

  // Écrire le mot en espagnol
  function ecrire(z, mots, id) {
    const qs = M.melanger(mots).slice(0, 10);
    let i = 0, bons = 0;
    const dessiner = () => {
      if (i >= qs.length) { finJeu(z, bons, qs.length, () => ecrire(z, mots, id)); return; }
      const m = qs[i];
      z.innerHTML = `<div class="jeu-entete"><span>${i + 1} / ${qs.length}</span><span>✅ ${bons}</span></div>
        <div style="font-size:3rem">${m.em}</div><h2 class="serif">${M.trad(m)}</h2>
        <input class="champ" id="rep" autocomplete="off" spellcheck="false" autocapitalize="off" style="text-align:center" placeholder="${esc(t('ecrire.placeholder'))}">
        <div class="clavier" style="justify-content:center">${['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'].map((a) => `<button type="button" data-acc="${a}">${a}</button>`).join('')}</div>
        <div class="filtres" style="justify-content:center"><button class="btn plein" id="ok">${t('verifier')}</button><button class="btn" id="indice">💡 ${t('indice')}</button></div>
        <div class="retour" id="r"></div>`;
      const rep = z.querySelector('#rep'); const r = z.querySelector('#r'); let fini = false; rep.focus();
      z.querySelectorAll('[data-acc]').forEach((b) => b.addEventListener('click', () => { rep.value += b.dataset.acc; rep.focus(); }));
      z.querySelector('#indice').addEventListener('click', () => { const s = sansArticle(m.es); rep.value = s.slice(0, Math.min(s.length - 1, (rep.value.length || 0) + 1)); rep.focus(); });
      const verifier = () => {
        if (fini) { i++; dessiner(); return; }
        const v = M.propre(rep.value); if (!v) return;
        const cible = M.propre(m.es), nu = M.propre(sansArticle(m.es));
        fini = true; z.querySelector('#ok').textContent = t('suivant');
        if (v === cible || v === nu) { bons++; r.className = 'retour ok'; r.textContent = `✅ ${m.es}`; M.noterMot(m, true); }
        else if (M.sansAccents(v) === M.sansAccents(cible) || M.sansAccents(v) === M.sansAccents(nu)) { bons += 0.5; r.className = 'retour moyen'; r.textContent = `🟡 ${t('accents')} → ${m.es}`; }
        else { r.className = 'retour ko'; r.textContent = `❌ ${m.es}`; M.noterMot(m, false); }
        M.dire(m.es);
      };
      z.querySelector('#ok').addEventListener('click', verifier);
      rep.addEventListener('keydown', (e) => { if (e.key === 'Enter') verifier(); });
    };
    dessiner();
  }

  // Le pendu
  function pendu(z, mots, id) {
    const candidats = mots.filter((m) => { const s = sansArticle(m.es); return s.length >= 4 && !/[ ¿?¡!]/.test(s); });
    const m = M.hasard(candidats.length ? candidats : mots);
    const mot = sansArticle(m.es).toLowerCase();
    const trouvees = new Set(); let vies = 7;
    const lettres = 'abcdefghijklmnñopqrstuvwxyz'.split('');
    const base = (c) => M.sansAccents(c);
    const dessiner = () => {
      const cle = (c) => (c === 'ñ' ? 'ñ' : base(c));
      const affiche = mot.split('').map((c) => (/[a-zñ]/.test(cle(c)) && !trouvees.has(cle(c)) ? '_' : c)).join(' ');
      const gagne = !affiche.includes('_');
      z.innerHTML = `<div class="jeu-entete"><span class="vies">${'❤️'.repeat(vies)}${'🤍'.repeat(7 - vies)}</span><span>${m.em} ${M.trad(m)}</span></div>
        <div class="pendu-mot">${esc(affiche)}</div>
        ${gagne || !vies ? `<div class="retour ${gagne ? 'ok' : 'ko'}">${gagne ? '🎉 ' + t('bravo') : '💀 ' + t('reponse.etait')} ${esc(m.es)} ${M.btnEcouter(m.es)}</div>
          <button class="btn plein" id="encore">🔄 ${t('rejouer')}</button>` :
          `<div class="lettres">${lettres.map((l) => `<button data-l="${l}" ${trouvees.has(l) ? 'disabled' : ''}>${l}</button>`).join('')}</div>`}`;
      if (gagne || !vies) {
        M.noterMot(m, gagne); if (gagne) { M.prog.jeux++; M.gagner(5 + vies, t('jeu.fini')); M.evt('jeu'); M.dire(m.es); }
        z.querySelector('#encore').addEventListener('click', () => pendu(z, mots, id));
        return;
      }
      z.querySelectorAll('[data-l]').forEach((b) => b.addEventListener('click', () => {
        const l = b.dataset.l; trouvees.add(l);
        const present = mot.split('').some((c) => (c === 'ñ' ? 'ñ' : base(c)) === l);
        if (!present) vies--;
        dessiner();
      }));
    };
    dessiner();
    const clavier = (e) => {
      if (!document.body.contains(z)) { document.removeEventListener('keydown', clavier); return; }
      const b = z.querySelector(`[data-l="${e.key.toLowerCase()}"]`); if (b && !b.disabled) b.click();
    };
    document.addEventListener('keydown', clavier);
  }

  // Écoute : entendre le mot et choisir le sens
  function ecoute(z, mots, id) {
    if (!M.aDeLaVoix()) { z.innerHTML = `<p class="vide">${t('pas.de.voix')}</p>`; return; }
    const qs = M.melanger(mots).slice(0, 10);
    let i = 0, bons = 0;
    const dessiner = () => {
      if (i >= qs.length) { finJeu(z, bons, qs.length, () => ecoute(z, mots, id)); return; }
      const m = qs[i];
      const choix = M.melanger([m, ...M.melanger(mots.filter((x) => x.es !== m.es)).slice(0, 3)]);
      z.innerHTML = `<div class="jeu-entete"><span>${i + 1} / ${qs.length}</span><span>✅ ${bons}</span></div>
        <button class="btn plein" id="rejouer" style="font-size:2rem;padding:18px 30px">🔊</button>
        <p class="doux">${t('ecoute.consigne')}</p>
        <div class="reponses" style="justify-content:center">${choix.map((c) => `<button class="reponse" data-es="${esc(c.es)}">${c.em} ${esc(sens(c))}</button>`).join('')}</div>`;
      const jouer = () => M.dire(m.es, 'es-ES', 0.85);
      z.querySelector('#rejouer').addEventListener('click', jouer); setTimeout(jouer, 300);
      z.querySelectorAll('.reponse').forEach((b) => b.addEventListener('click', () => {
        const juste = b.dataset.es === m.es;
        z.querySelectorAll('.reponse').forEach((x) => { x.disabled = true; if (x.dataset.es === m.es) { x.classList.add('bon'); x.innerHTML += ` — <b>${esc(m.es)}</b>`; } });
        if (!juste) b.classList.add('mauvais'); else bons++;
        M.noterMot(m, juste);
        setTimeout(() => { i++; dessiner(); }, juste ? 900 : 1800);
      }));
    };
    dessiner();
  }
})();
