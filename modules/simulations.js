// =====================================================================
//  Conversations : en 3D (modules/inmersion.js) ou en mode classique.
//  Mode classique, deux façons de répondre :
//   · « Choisir une réponse » : trois répliques proposées à chaque étape.
//   · « Converser moi-même » : on écrit ou on parle librement.
//       - Sur claude.ai, Claude joue le personnage et corrige (capacité sample).
//       - Ailleurs, AppreÑOL compare la réponse aux répliques attendues.
// =====================================================================
(function () {
  'use strict';
  const { t, tx, esc } = M;
  const Reco = window.SpeechRecognition || window.webkitSpeechRecognition;

  M.routes.simulations = (main) => {
    let niv = M.lire('filtre.sims', 'tous'), mode = M.lire('sims.mode', '3d'), lieu = M.lire('sims.lieu', 'panaderia');
    const dessiner = () => {
      const en3d = mode === '3d', parLieu = (id) => SIMULATIONS.filter((s) => M.lieu3d(s) === id && (niv === 'tous' || s.niveau === niv));
      const liste = en3d ? parLieu(lieu).sort((a, b) => (b.lieu3d ? 1 : 0) - (a.lieu3d ? 1 : 0)) : SIMULATIONS.filter((s) => niv === 'tous' || s.niveau === niv);
      main.innerHTML = `
        <div class="titre-page"><div><h1>💬 ${t('nav.simulations')}</h1><p>${t('sim.intro', { n: SIMULATIONS.length })}</p></div></div>
        <div class="modes-conv" role="group" aria-label="${esc(t('3d.mode.q'))}">
          <button type="button" class="tuile verre mode-carte ${en3d ? 'actif' : ''}" data-vue="3d" aria-pressed="${en3d}"><span class="emoji">🥐</span><span><b>${t('3d.mode.3d')}</b><small>${t('3d.mode.3d.aide')}</small></span></button>
          <button type="button" class="tuile verre mode-carte ${en3d ? '' : 'actif'}" data-vue="classique" aria-pressed="${!en3d}"><span class="emoji">💬</span><span><b>${t('3d.mode.classique')}</b><small>${t('3d.mode.classique.aide')}</small></span></button>
        </div>
        ${M.filtreNiveaux(niv)}
        ${en3d ? `<div class="lieux3d">${M.LIEUX.map(([l, e]) => `<button type="button" class="lieu3d ${l === lieu ? 'actif' : ''}" data-lieu="${l}" aria-pressed="${l === lieu}"><span>${e}</span><b>${t('3d.lieu.' + l)}</b><small>${parLieu(l).length}</small></button>`).join('')}</div>` : ''}
        <div class="grille">${liste.map((s) => {
          const sc = M.prog.sims[s.id];
          return `<a class="tuile verre" href="#/${en3d ? 'inmersion' : 'sim'}/${s.id}">
            ${sc != null ? `<span class="fait puce">${'⭐'.repeat(sc)}</span>` : ''}
            <span class="emoji">${s.decor}</span> ${M.puceNiv(s.niveau)} <span class="drapeau" style="font-size:1.2rem">${s.drapeau}</span>
            <h3>${esc(tx(s.titre))}</h3><p class="es" style="color:var(--rouge);font-size:.88rem">${esc(s.es)}</p>
            <p>${esc(tx(s.contexte))}</p></a>`;
        }).join('') || `<p class="vide">${t('aucun')}</p>`}</div>`;
      main.querySelectorAll('[data-vue]').forEach((b) => b.addEventListener('click', () => { mode = b.dataset.vue; M.ecrire('sims.mode', mode); dessiner(); main.querySelector(`[data-vue="${mode}"]`).focus(); }));
      main.querySelectorAll('[data-lieu]').forEach((b) => b.addEventListener('click', () => { lieu = b.dataset.lieu; M.ecrire('sims.lieu', lieu); dessiner(); main.querySelector(`[data-lieu="${lieu}"]`).focus(); }));
      main.querySelectorAll('[data-niv]').forEach((b) => b.addEventListener('click', () => { niv = b.dataset.niv; M.ecrire('filtre.sims', niv); dessiner(); }));
    };
    dessiner();
  };

  // Ressemblance entre deux phrases (mots communs), pour le mode libre hors ligne.
  const mots = (s) => M.normaliser(s).split(' ').filter((w) => w.length > 1);
  function ressemblance(a, b) {
    const A = new Set(mots(a)), B = new Set(mots(b));
    if (!A.size || !B.size) return 0;
    let c = 0; A.forEach((w) => { if (B.has(w)) c++; });
    return (2 * c) / (A.size + B.size);
  }

  // Consignes envoyées à Claude pour jouer le personnage.
  function consignes(s) {
    const lg = M.etat.appui === 'en' ? 'English' : M.etat.appui === 'fr+en' ? 'French, then English after " / "' : 'French';
    const plan = s.etapes.map((e, i) => `${i + 1}. ${e.pnj.es}`).join('\n');
    return `You are role-playing a Spanish conversation to help a learner practise.
Character: ${s.pnj.nom}, ${s.pnj.role.en}. Place: ${s.lieu} (${s.es}). Use the Spanish of this country (locale ${s.voix}), natural and friendly.
Situation for the learner: ${s.contexte.en}
Learner's goal: ${s.objectif.en}
Learner's CEFR level: ${s.niveau}. Keep your Spanish at that level: short sentences (1 to 2), common words, clear questions that move the scene forward.
Typical outline of the scene (adapt freely to what the learner says):
${plan}
Rules:
- Stay in character and answer what the learner actually said. If they make a mistake but are understandable, react naturally.
- If they write in another language or off-topic, gently bring them back in Spanish.
- After about ${s.etapes.length + 2} learner turns, or once the goal is reached, close the scene politely and set "fini" to true.
Reply ONLY with a JSON object, no other text:
{"es": "your reply in Spanish", "trad": "translation of your reply in ${lg}", "correction": "short feedback in ${lg} on the learner's LAST message: point out errors and give a more natural Spanish phrasing in quotes; empty string if it was already natural", "note": 2 if natural and correct, 1 if understandable with errors, 0 if not understandable or off-topic, "fini": true or false}`;
  }

  M.routes.sim = (main, [id]) => {
    const s = SIMULATIONS.find((x) => x.id === id);
    if (!s) { location.hash = '#/simulations'; return; }
    let etape = 0, points = 0, essais = 0, tours = 0;
    let mode = M.lire('sim.mode', null);          // 'choix' | 'libre' | null (pas encore choisi)
    let masque = M.lire('sim.masque', false);
    let ia = null, histo = [], enCours = false, fini = false;

    main.innerHTML = `
      <div class="scene">
        <a href="#/simulations">← ${t('nav.simulations')}</a>
        <div class="scene-tete verre" style="margin-top:10px">
          <span class="decor">${s.decor}</span>
          <div style="flex:1"><h1 style="font-size:1.5rem;margin:0">${esc(tx(s.titre))}</h1>
            <p class="petit doux" style="margin:2px 0"><span class="drapeau">${s.drapeau}</span> ${esc(s.lieu)} · ${M.puceNiv(s.niveau)} · ${s.pnj.emoji} ${esc(s.pnj.nom)}, ${esc(tx(s.pnj.role))}</p>
            <p class="petit" style="margin:0">🎯 ${esc(tx(s.objectif))}</p></div>
        </div>
        <div id="corps"></div>
      </div>`;
    const corps = main.querySelector('#corps');

    // ---------------------------------------------------- choix du mode
    function ecranMode() {
      corps.innerHTML = `
        <h2 class="section-titre" style="margin-top:18px">${t('sim.mode.q')}</h2>
        <div class="grille modes-sim">
          <button class="tuile verre mode-carte" data-mode="choix">
            <span class="emoji">👆</span><h3>${t('sim.mode.choix')}</h3><p>${t('sim.mode.choix.aide')}</p></button>
          <button class="tuile verre mode-carte" data-mode="libre">
            <span class="emoji">🗣️</span><h3>${t('sim.mode.libre')}</h3><p>${t(M.ia ? 'sim.mode.libre.ia' : 'sim.mode.libre.aide')}</p></button>
          <a class="tuile verre mode-carte" href="#/inmersion/${s.id}">
            <span class="emoji">${M.emojiLieu(M.lieu3d(s))}</span><h3>${t('3d.mode.3d')}</h3><p>${t('3d.mode.3d.aide')}</p></a>
        </div>`;
      corps.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
        mode = b.dataset.mode; M.ecrire('sim.mode', mode); demarrer();
      }));
    }

    // ---------------------------------------------------- conversation
    let fil, zoneOpt;
    function demarrer() {
      ia = mode === 'libre' && M.ia ? M.ia : null;
      etape = 0; points = 0; essais = 0; tours = 0; histo = []; fini = false;
      corps.innerHTML = `
        <div class="filtres" style="align-items:center">
          <div class="bascule" role="group" aria-label="${t('sim.mode.q')}">
            <button data-m="choix" class="${mode === 'choix' ? 'actif' : ''}">👆 ${t('sim.mode.choix')}</button>
            <button data-m="libre" class="${mode === 'libre' ? 'actif' : ''}">🗣️ ${t('sim.mode.libre')}</button>
          </div>
          <label class="puce" style="cursor:pointer"><input type="checkbox" id="masque" ${masque ? 'checked' : ''}> ${t('sim.masquer')}</label>
          ${ia ? `<span class="puce" title="${esc(t('sim.ia.info'))}">✨ ${t('sim.ia')}</span>` : ''}
        </div>
        <div class="fil verre ${masque ? 'masque-trad' : ''}" id="fil" aria-live="polite">
          <div class="bulle retour-sim">${esc(tx(s.contexte))}</div>
        </div>
        <div class="options verre" id="options"></div>`;
      fil = corps.querySelector('#fil');
      zoneOpt = corps.querySelector('#options');
      corps.querySelector('#masque').addEventListener('change', (e) => { masque = e.target.checked; M.ecrire('sim.masque', masque); fil.classList.toggle('masque-trad', masque); });
      corps.querySelectorAll('[data-m]').forEach((b) => b.addEventListener('click', () => {
        if (b.dataset.m === mode) return;
        mode = b.dataset.m; M.ecrire('sim.mode', mode);
        // Passer de Claude au mode guidé (ou l'inverse) recommence la scène : les étapes ne correspondent plus.
        if (ia || (mode === 'libre' && M.ia)) { demarrer(); return; }
        corps.querySelectorAll('[data-m]').forEach((x) => x.classList.toggle('actif', x.dataset.m === mode));
        if (!fini) options();
      }));
      setTimeout(() => {
        pnjDit(s.etapes[0].pnj);
        if (ia) histo.push({ role: 'user', content: consignes(s) + '\n\nStart the scene.' }, { role: 'assistant', content: JSON.stringify({ es: s.etapes[0].pnj.es, trad: '', correction: '', note: 2, fini: false }) });
        options();
      }, 300);
    }

    const ajouter = (html, cls) => { const b = M.el(`<div class="bulle ${cls}">${html}</div>`); fil.appendChild(b); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return b; };
    const trad = (o) => `<span class="trad masquable">${M.trad(o)}</span>`;
    const pnjDit = (d, tradTexte) => {
      const tr = tradTexte != null ? (tradTexte ? `<span class="trad masquable">${esc(tradTexte)}</span>` : '') : trad(d);
      ajouter(`<span class="qui">${s.pnj.emoji} ${esc(s.pnj.nom)}</span><span class="es">${esc(d.es)}</span> ${M.btnEcouter(d.es.replace(/\(.*?\)/g, ''), s.voix, M.perfilVoz(s.pnj))}${tr}`, 'pnj');
      const parole = d.es.replace(/\(.*?\)/g, '').trim();
      if (parole) M.dire(parole, s.voix, null, M.perfilVoz(s.pnj));
    };

    function choisir(o, dejaDit) {
      if (!dejaDit) ajouter(`<span class="es">${esc(o.es)}</span>${trad(o)}`, 'moi');
      const cls = o.note === 2 ? 'top' : o.note === 1 ? '' : 'bof';
      const icone = o.note === 2 ? '🌟' : o.note === 1 ? '👍' : '🔁';
      ajouter(`${icone} ${esc(tx(o.retour))}`, 'retour-sim ' + cls);
      essais++;
      if (o.note === 0) { options(o); return; }
      points += o.note;
      etape++;
      zoneOpt.innerHTML = '';
      setTimeout(suite, 900);
    }

    // Zone de saisie libre (écrire ou dicter), commune aux deux variantes du mode libre.
    function zoneSaisie(envoyer, avecChoix) {
      zoneOpt.innerHTML = `<p class="petit doux" style="margin:0">${t(ia ? 'sim.libre.ia' : 'sim.libre.aide')}</p>
        <textarea class="champ" id="saisie" rows="2" spellcheck="false" placeholder="${esc(t('sim.ecris'))}"></textarea>
        <div class="filtres">
          <button class="btn plein" id="envoyer">${t('envoyer')}</button>
          ${(Reco || M.dictee) ? `<button class="btn" id="micro">🎙️ ${t('sim.parler')}</button>` : ''}
          ${avecChoix ? `<button class="btn" id="voir">💡 ${t('sim.voirchoix')}</button>` : ''}
          ${ia ? `<button class="btn" id="finir">🏁 ${t('sim.terminer')}</button>` : ''}
        </div>`;
      const saisie = zoneOpt.querySelector('#saisie');
      const go = () => { const v = saisie.value.trim(); if (v && !enCours) envoyer(v, saisie); };
      zoneOpt.querySelector('#envoyer').addEventListener('click', go);
      saisie.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); go(); } });
      const voir = zoneOpt.querySelector('#voir');
      if (voir) voir.addEventListener('click', () => { mode = 'choix'; M.ecrire('sim.mode', mode); corps.querySelectorAll('[data-m]').forEach((x) => x.classList.toggle('actif', x.dataset.m === mode)); options(); });
      const finir = zoneOpt.querySelector('#finir');
      if (finir) finir.addEventListener('click', () => terminer());
      const micro = zoneOpt.querySelector('#micro');
      if (micro) micro.addEventListener('click', () => {
        // Sur claude.ai, la dictée du lecteur remplace le micro du navigateur (bloqué dans le cadre).
        if (M.dictee) {
          const d = M.dictee; let txt = '';
          if (micro.dataset.ecoute) { d.stop().catch(() => {}); return; }
          micro.dataset.ecoute = '1';
          const p = d.start(); if (p && p.catch) p.catch((err) => { M.toast(t('sim.micro.erreur')); if (err && /not_granted/.test(err.message || err)) micro.remove(); });
          micro.textContent = '🎙️ …';
          const off1 = d.onPartial(({ text }) => { saisie.value = (txt + ' ' + text).trim(); });
          const off2 = d.onFinal(({ text }) => { txt = (txt + ' ' + text).trim(); saisie.value = txt; });
          const off3 = d.onState(({ state }) => {
            if (state !== 'idle') return;
            delete micro.dataset.ecoute; micro.textContent = '🎙️ ' + t('sim.parler');
            [off1, off2, off3].forEach((f) => typeof f === 'function' && f());
            go();
          });
          return;
        }
        const r = new Reco(); r.lang = s.voix; r.interimResults = false;
        micro.textContent = '🎙️ …'; micro.disabled = true;
        r.onresult = (ev) => { saisie.value = ev.results[0][0].transcript; };
        r.onend = () => { micro.textContent = '🎙️ ' + t('sim.parler'); micro.disabled = false; go(); };
        r.onerror = () => { M.toast(t('sim.micro.erreur')); };
        r.start();
      });
      saisie.focus();
    }

    // Mode libre hors ligne : on cherche la réplique attendue la plus proche.
    function envoyerGuide(v, saisie) {
      const e = s.etapes[etape];
      let meilleur = null, sc = 0;
      e.options.forEach((o) => { const r = ressemblance(v, o.es); if (r > sc) { sc = r; meilleur = o; } });
      ajouter(`<span class="es">${esc(v)}</span>`, 'moi');
      if (meilleur && sc >= 0.45) {
        ajouter(`🧭 ${t('sim.proche')} « ${esc(meilleur.es)} »`, 'retour-sim');
        choisir(meilleur, true);
      } else {
        ajouter(`🤔 ${t('sim.pascompris')}`, 'retour-sim bof');
        saisie.value = '';
      }
    }

    // Mode libre avec Claude : le personnage répond à ce que tu as vraiment dit.
    async function envoyerIA(v, saisie) {
      enCours = true;
      ajouter(`<span class="es">${esc(v)}</span>`, 'moi');
      saisie.value = '';
      const attente = ajouter(`<span class="qui">${s.pnj.emoji} ${esc(s.pnj.nom)}</span><span class="doux">…</span>`, 'pnj');
      histo.push({ role: 'user', content: v });
      tours++;
      let r = null;
      try {
        r = await ia.json(histo, { modelTier: 'quick', cache: false });
      } catch (err) {
        attente.remove(); histo.pop(); tours--; enCours = false;
        if (err && err.code === 'not_granted') { M.ia = null; M.toast(t('sim.ia.refus')); demarrer(); return; }
        M.toast(t(err && err.code === 'rate_limited' ? 'sim.ia.lent' : 'sim.ia.erreur'));
        saisie.value = v; return;
      }
      attente.remove();
      const rep = {
        es: typeof r?.es === 'string' ? r.es : '…',
        trad: typeof r?.trad === 'string' ? r.trad : '',
        correction: typeof r?.correction === 'string' ? r.correction : '',
        note: [0, 1, 2].includes(r?.note) ? r.note : 1,
        fini: r?.fini === true,
      };
      histo.push({ role: 'assistant', content: JSON.stringify(rep) });
      points += rep.note; essais++;
      const icone = rep.note === 2 ? '🌟' : rep.note === 1 ? '👍' : '🔁';
      ajouter(`${icone} ${esc(rep.correction || t('sim.ia.parfait'))}`, 'retour-sim ' + (rep.note === 2 ? 'top' : rep.note === 0 ? 'bof' : ''));
      pnjDit({ es: rep.es }, rep.trad);
      enCours = false;
      if (rep.fini || tours >= s.etapes.length + 6) terminer(true);
    }

    function options(exclue) {
      if (fini) return;
      if (mode === 'libre') { zoneSaisie(ia ? envoyerIA : envoyerGuide, !ia); return; }
      if (ia) { demarrer(); return; }
      const e = s.etapes[etape];
      if (!e) return;
      const opts = M.melanger(e.options).filter((o) => o !== exclue);
      zoneOpt.innerHTML = opts.map((o, k) => `<button class="option" data-k="${k}"><span class="es">${esc(o.es)}</span>${trad(o)}</button>`).join('');
      zoneOpt.querySelectorAll('.option').forEach((b) => b.addEventListener('click', () => choisir(opts[+b.dataset.k])));
    }

    function suite() {
      if (etape >= s.etapes.length) return terminer();
      pnjDit(s.etapes[etape].pnj);
      options();
    }

    function terminer(dejaConclu) {
      if (fini) return;
      fini = true;
      if (!ia) pnjDit(s.fin);
      else if (!dejaConclu) pnjDit(s.fin);
      const nb = ia ? Math.max(tours, 1) : s.etapes.length;
      const max = nb * 2;
      const etoiles = ia
        ? (points >= max * 0.85 ? 3 : points >= max * 0.6 ? 2 : 1)
        : (points >= max - 1 && essais === s.etapes.length ? 3 : points >= max * 0.7 ? 2 : 1);
      const ancien = M.prog.sims[s.id];
      M.prog.sims[s.id] = Math.max(etoiles, ancien || 0);
      M.gagner(ancien == null ? 20 + points * 2 : points, t('sim.finie')); M.evt('sim');
      zoneOpt.innerHTML = `<div class="vide" style="padding:16px"><div style="font-size:2.4rem">${'⭐'.repeat(etoiles)}${'☆'.repeat(3 - etoiles)}</div>
        <p>${t(ia ? 'sim.bilan.ia' : 'sim.bilan', { p: points, max })}</p>
        <div class="filtres" style="justify-content:center"><button class="btn" id="recommencer">🔄 ${t('rejouer')}</button>
          <button class="btn" id="autre-mode">${mode === 'libre' ? '👆 ' + t('sim.mode.choix') : '🗣️ ' + t('sim.mode.libre')}</button>
          <a class="btn plein" href="#/simulations">${t('sim.autre')} →</a></div></div>`;
      zoneOpt.querySelector('#recommencer').addEventListener('click', demarrer);
      zoneOpt.querySelector('#autre-mode').addEventListener('click', () => { mode = mode === 'libre' ? 'choix' : 'libre'; M.ecrire('sim.mode', mode); demarrer(); });
    }

    ecranMode();
  };
})();
