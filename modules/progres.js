// Progrès (statistiques, calendrier, badges) et test de niveau.
(function () {
  'use strict';
  const { t, esc } = M;

  M.routes.progres = (main) => {
    const p = M.prog;
    const tousMots = VOCAB.flatMap((th) => th.mots);
    const acquis = tousMots.filter((m) => M.boite(m) >= 3).length;
    const nbLect = Object.keys(p.lectures).length;
    const nbSims = Object.keys(p.sims).length;
    const etoiles = Object.values(p.sims).reduce((a, b) => a + b, 0);
    const precision = p.conj.total ? Math.round((p.conj.ok / p.conj.total) * 100) : 0;
    const jours = [];
    for (let k = 27; k >= 0; k--) {
      const d = new Date(); d.setDate(d.getDate() - k);
      const cle = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      jours.push({ cle, xp: p.jours[cle] || 0 });
    }
    const badges = [
      ['🌱', t('badge.debut'), p.xp > 0], ['🔥', t('badge.serie3'), M.serie() >= 3], ['📅', t('badge.serie7'), M.serie() >= 7],
      ['📘', t('badge.lecons5'), Object.keys(p.lecons).length >= 5], ['🎓', t('badge.lecons20'), Object.keys(p.lecons).length >= 20],
      ['🎴', t('badge.mots50'), acquis >= 50], ['🧠', t('badge.mots200'), acquis >= 200], ['📰', t('badge.lect5'), nbLect >= 5],
      ['💬', t('badge.sim3'), nbSims >= 3], ['🖋️', t('badge.textes5'), Object.keys(p.textes || {}).length >= 5], ['⭐', t('badge.etoiles'), etoiles >= 15], ['🔁', t('badge.conj100'), p.conj.ok >= 100], ['🏆', t('badge.xp1000'), p.xp >= 1000],
      ['🎬', t('badge.scenes10'), Object.keys(p.scenes || {}).length >= 10], ['🎯', t('badge.seances10'), Object.keys(p.seances || {}).length >= 10],
    ];
    main.innerHTML = `
      <div class="titre-page"><div><h1>📈 ${t('nav.progres')}</h1><p>${t('prog.intro')}</p></div>
        <a class="btn plein" href="#/test">🎯 ${t('accueil.test')}</a></div>
      <div class="stats" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));margin-bottom:18px">
        <div class="stat verre"><b>⭐ ${p.xp}</b><span>XP</span></div>
        <div class="stat verre"><b>🔥 ${M.serie()}</b><span>${t('stat.serie')}</span></div>
        <div class="stat verre"><b>🎴 ${acquis}</b><span>${t('stat.mots')} / ${tousMots.length}</span></div>
        <div class="stat verre"><b>📰 ${nbLect}</b><span>${t('prog.lectures')} / ${LECTURES.length}</span></div>
        <div class="stat verre"><b>💬 ${etoiles}</b><span>${t('prog.etoiles')}</span></div>
        <div class="stat verre"><b>🖋️ ${Object.keys(p.textes || {}).length}</b><span>${t('prog.textes')} / ${REDACCION.length}</span></div>
        <div class="stat verre"><b>🔁 ${precision}%</b><span>${t('prog.precision')} (${p.conj.total})</span></div>
      </div>
      <div class="du-jour">
        <div class="carte verre"><h4>📘 ${t('prog.parniveau')}</h4>
          ${M.NIVEAUX.map((n) => {
            const l = LECONS.filter((x) => x.niveau === n); const f = l.filter((x) => x.id in p.lecons).length;
            return `<div style="margin:8px 0">${M.puceNiv(n)} <span class="petit">${f} / ${l.length}</span><div class="barre"><i style="width:${l.length ? (f / l.length) * 100 : 0}%"></i></div></div>`;
          }).join('')}</div>
        <div class="carte verre"><h4>📅 ${t('prog.calendrier')}</h4>
          <div class="calendrier">${jours.map((j) => `<i class="${j.xp ? 'on' : ''}" title="${j.cle} · ${j.xp} XP" style="${j.xp ? `opacity:${Math.min(1, 0.35 + j.xp / 80)}` : ''}"></i>`).join('')}</div>
          ${p.test ? `<p class="petit" style="margin-top:14px">🎯 ${t('prog.dernier.test')} ${M.puceNiv(p.test.niveau)} (${p.test.score}/20)</p>` : ''}</div>
      </div>
      <h2 class="section-titre">🏅 ${t('prog.badges')}</h2>
      <p><a class="btn" href="#/premios">🏅 ${t('pr.voir')}</a></p>
      <div class="badges">${badges.map(([em, nom, ok]) => `<div class="badge ${ok ? '' : 'non'}"><span class="em">${em}</span><span class="petit">${esc(nom)}</span></div>`).join('')}</div>
      <h2 class="section-titre">⚙️ ${t('prog.reglages')}</h2>
      <div class="carte verre">
        <label>${t('prog.vitesse')} <input type="range" id="vitesse" min="0.6" max="1.2" step="0.05" value="${M.lire('vitesse', 0.92)}"></label>
        <button class="btn petit" id="essai">🔊 ${t('ecouter')}</button>
        <p class="petit doux">${M.voixPour('es-ES') ? t('prog.voix', { v: esc(M.voixPour('es-ES').name) }) : t('pas.de.voix')}</p>
        <div id="voz"></div>
        <div id="transfert"><h4>🎒 ${t('transf.titre')}</h4><p class="petit doux">${t('transf.aide')}</p>
          <button type="button" class="btn petit" id="tr-copier">📋 ${t('transf.copier')}</button>
          <textarea class="champ" id="tr-code" rows="3" spellcheck="false" autocomplete="off" aria-label="${esc(t('transf.champ'))}" placeholder="${esc(t('transf.coller'))}"></textarea>
          <button type="button" class="btn petit" id="tr-reprendre">⤵️ ${t('transf.reprendre')}</button></div>
        <button class="btn petit" id="raz" style="color:var(--faux)">🗑️ ${t('prog.raz')}</button>
      </div>`;
    transfert(main);
    M.reglagesVoix(main.querySelector('#voz'));
    main.querySelector('#vitesse').addEventListener('input', (e) => M.ecrire('vitesse', +e.target.value));
    main.querySelector('#essai').addEventListener('click', () => M.dire('Hola, ¿qué tal? Estoy aprendiendo español con AppreÑOL.'));
    // Confirmation en deux clics (les boîtes confirm() sont bloquées dans certains cadres).
    const raz = main.querySelector('#raz'); let arme = null;
    raz.addEventListener('click', () => {
      if (arme) { clearTimeout(arme); arme = null; M.reinitialiser(); M.toast(t('prog.raz.fait')); M.rafraichir(); return; }
      raz.textContent = '⚠️ ' + t('prog.raz.sur');
      arme = setTimeout(() => { arme = null; raz.textContent = '🗑️ ' + t('prog.raz'); }, 5000);
    });
  };

  // ------------------------------------------------ emporter sa progression
  // Le code contient les clés mosaico.* du navigateur (sans l'horodatage), en base 64.
  const PFX = 'mosaico.', DEBUT = 'NOL1.';
  function transfert(main) {
    const zone = main.querySelector('#tr-code'), reprendre = main.querySelector('#tr-reprendre'); let arme = null;
    main.querySelector('#tr-copier').addEventListener('click', async () => {
      const o = {}; for (let i = 0; i < M.store.length; i++) { const k = M.store.key(i); if (k && k.startsWith(PFX) && k !== PFX + 'maj' && k !== PFX + '__t') o[k.slice(PFX.length)] = M.store.getItem(k); }
      const oct = new TextEncoder().encode(JSON.stringify(o)); let bin = ''; oct.forEach((x) => { bin += String.fromCharCode(x); });
      zone.value = DEBUT + btoa(bin); zone.select();
      let ok = false; try { await navigator.clipboard.writeText(zone.value); ok = true; } catch (e) { try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } }
      M.toast(t(ok ? 'transf.copie' : 'transf.main'));
    });
    const lire = () => {
      try {
        const v = zone.value.replace(/\s+/g, ''); if (!v.startsWith(DEBUT)) return null;
        const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(v.slice(DEBUT.length)), (c) => c.charCodeAt(0)))), r = [];
        Object.keys(o).forEach((k) => { if (/^[\w.-]{1,60}$/.test(k) && k !== 'maj') r.push([k, JSON.parse(o[k])]); });
        const p = r.find((x) => x[0] === 'progres'); return p && p[1] && typeof p[1] === 'object' && typeof p[1].xp === 'number' ? r : null;
      } catch (e) { return null; }
    };
    reprendre.addEventListener('click', () => {
      const r = lire(); if (!r) { M.toast(t('transf.faux')); return; }
      if (!arme) { reprendre.textContent = '⚠️ ' + t('transf.sur'); arme = setTimeout(() => { arme = null; reprendre.textContent = '⤵️ ' + t('transf.reprendre'); }, 6000); return; }
      clearTimeout(arme); r.forEach(([k, v]) => M.ecrire(k, v)); setTimeout(() => location.reload(), 1900);
      reprendre.disabled = true; M.toast('✅');
    });
  }

  M.routes.test = (main) => {
    const qs = TEST_NIVEAU;
    let i = 0, score = 0; const parNiv = {};
    const dessiner = () => {
      if (i >= qs.length) return fin();
      const q = qs[i];
      main.innerHTML = `
        <div class="titre-page"><div><h1>🎯 ${t('accueil.test')}</h1><p>${t('test.intro')}</p></div></div>
        <div class="jeu verre">
          <div class="jeu-entete"><span>${i + 1} / ${qs.length}</span>${M.puceNiv(q.niv)}</div>
          <div class="barre" style="margin-bottom:20px"><i style="width:${(i / qs.length) * 100}%"></i></div>
          <h2 class="serif">${esc(q.q)}</h2>
          <div class="reponses" style="justify-content:center">${q.choix.map((c, k) => `<button class="reponse" data-k="${k}">${esc(c)}</button>`).join('')}</div>
          <p class="petit doux" style="margin-top:18px"><button class="btn petit" id="sais-pas">🤷 ${t('test.saispas')}</button></p>
        </div>`;
      const repondre = (k) => {
        const ok = k === q.bon; if (ok) { score++; parNiv[q.niv] = (parNiv[q.niv] || 0) + 1; }
        i++; dessiner();
      };
      main.querySelectorAll('.reponse').forEach((b) => b.addEventListener('click', () => repondre(+b.dataset.k)));
      main.querySelector('#sais-pas').addEventListener('click', () => repondre(-1));
    };
    const fin = () => {
      // Niveau atteint : le plus haut niveau où l'on réussit au moins 3 questions sur 4,
      // sans avoir échoué aux niveaux précédents.
      let niveau = 'A1';
      for (const n of M.NIVEAUX) { if ((parNiv[n] || 0) >= 3) niveau = n; else break; }
      M.prog.test = { niveau, score, date: M.aujourdhui() }; M.sauver();
      M.gagner(10, t('test.fini'));
      main.innerHTML = `<div class="jeu verre"><div style="font-size:3rem">🎯</div>
        <h1>${t('test.resultat')} ${M.puceNiv(niveau)}</h1>
        <p>${t('quiz.score', { n: score, total: qs.length })}</p>
        <div style="text-align:left;max-width:360px;margin:0 auto">${M.NIVEAUX.map((n) => `<div style="margin:6px 0">${M.puceNiv(n)} ${parNiv[n] || 0} / 4<div class="barre"><i style="width:${((parNiv[n] || 0) / 4) * 100}%"></i></div></div>`).join('')}</div>
        <p>${t('test.conseil.' + niveau)}</p>
        <div class="filtres" style="justify-content:center"><button class="btn plein" id="appliquer">✅ ${t('test.appliquer', { n: niveau })}</button><a class="btn" href="#/lecons">📘 ${t('nav.lecons')}</a></div></div>`;
      main.querySelector('#appliquer').addEventListener('click', () => { M.niveauChange(niveau); M.toast(t('test.applique', { n: niveau })); location.hash = '#/'; });
    };
    dessiner();
  };
})();
