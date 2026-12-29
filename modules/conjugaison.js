// Conjugaison : tableaux complets, recherche, explications des temps, entraînement.
(function () {
  'use strict';
  const { t, tx, esc } = M;
  const ACCENTS = ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü'];
  const tempsDispo = () => CONJ.TEMPS.filter((tp) => M.nivIdx(tp.niv) <= M.nivIdx(M.etat.niveau));
  const nomTemps = (tp) => `${tp.es}`;
  const sousTemps = (tp) => M.tradTexte(tp);

  M.routes.conjugaison = (main, [param]) => {
    const onglet = param === 'entrainement' ? 'exo' : param === 'temps' ? 'temps' : 'table';
    const verbe = onglet === 'table' ? (param || M.lire('dernierVerbe', 'tener')) : null;
    main.innerHTML = `
      <div class="titre-page"><div><h1>🔁 ${t('nav.conjugaison')}</h1><p>${t('conj.intro', { n: CONJ.VERBES.length })}</p></div></div>
      <div class="onglets">
        <a class="filtre ${onglet === 'table' ? 'actif' : ''}" href="#/conjugaison">📋 ${t('conj.tableaux')}</a>
        <a class="filtre ${onglet === 'exo' ? 'actif' : ''}" href="#/conjugaison/entrainement">✍️ ${t('conj.entrainement')}</a>
        <a class="filtre ${onglet === 'temps' ? 'actif' : ''}" href="#/conjugaison/temps">🧭 ${t('conj.temps')}</a>
      </div>
      <div id="zone-conj"></div>`;
    const zone = main.querySelector('#zone-conj');
    if (onglet === 'exo') entrainement(zone);
    else if (onglet === 'temps') explications(zone);
    else tableaux(zone, verbe);
  };

  // ------------------------------------------------------------ tableaux
  function tableaux(zone, inf) {
    zone.innerHTML = `
      <div class="conj-haut verre">
        <div>
          <input class="champ" id="q-verbe" list="liste-verbes" autocomplete="off" spellcheck="false"
            placeholder="${esc(t('conj.chercher'))}" aria-label="${esc(t('conj.chercher'))}">
          <datalist id="liste-verbes">${CONJ.VERBES.map((v) => `<option value="${esc(v.inf)}">${esc(M.tradTexte(v))}</option>`).join('')}</datalist>
          <div class="suggestions" id="sugg"></div>
        </div>
        <button class="btn" id="hasard">🎲 ${t('hasard')}</button>
      </div>
      <div id="resultat"></div>`;
    const q = zone.querySelector('#q-verbe');
    const sugg = zone.querySelector('#sugg');
    const res = zone.querySelector('#resultat');
    const afficher = (v) => { M.ecrire('dernierVerbe', v); history.replaceState(null, '', '#/conjugaison/' + encodeURIComponent(v)); dessinerVerbe(res, v); };
    const chercher = () => {
      const brut = q.value.trim().toLowerCase();
      sugg.innerHTML = '';
      if (!brut) return;
      const exact = CONJ.VERBES.find((v) => v.inf === brut);
      if (exact) { afficher(exact.inf); return; }
      const formes = CONJ.retrouver(brut);
      const n = M.normaliser(brut);
      const parSens = CONJ.VERBES.filter((v) => M.normaliser(v.fr).includes(n) || M.normaliser(v.en).includes(n) || (M.lg() === 'vi' && M.normaliser(M.tx(v)).includes(n)) || M.normaliser(v.inf).startsWith(n)).slice(0, 12);
      const vus = new Set();
      const html = formes.filter((f) => !vus.has(f.inf + f.temps) && vus.add(f.inf + f.temps)).slice(0, 8).map((f) => {
        const tp = CONJ.TEMPS.find((x) => x.id === f.temps);
        return `<button class="btn petit" data-v="${esc(f.inf)}">« ${esc(brut)} » = <b>${esc(f.inf)}</b> · ${esc(tp.es)} · ${esc(CONJ.PERS[f.p])}</button>`;
      }).concat(parSens.map((v) => `<button class="btn petit" data-v="${esc(v.inf)}"><b>${esc(v.inf)}</b> · ${esc(M.tradTexte(v))}</button>`));
      if (!html.length && /(ar|er|ir)(se)?$/.test(brut)) html.push(`<button class="btn petit" data-v="${esc(brut)}">${t('conj.reguliere', { v: esc(brut) })}</button>`);
      sugg.innerHTML = html.join('') || `<span class="doux">${t('aucun')}</span>`;
    };
    q.addEventListener('input', chercher);
    q.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const b = sugg.querySelector('[data-v]'); if (b) afficher(b.dataset.v); } });
    sugg.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) { q.value = b.dataset.v; sugg.innerHTML = ''; afficher(b.dataset.v); } });
    zone.querySelector('#hasard').addEventListener('click', () => { const v = M.hasard(CONJ.VERBES); q.value = v.inf; afficher(v.inf); });
    dessinerVerbe(res, inf);
  }

  function dessinerVerbe(res, inf) {
    const info = CONJ.infos(inf);
    const v = info.entree;
    const irr = v && Object.keys(v.o).some((k) => !['niv', 'freq'].includes(k));
    const temps = CONJ.TEMPS;
    res.innerHTML = `
      <div class="verbe-tete verre">
        <div>
          <h2 class="serif">${esc(inf)} ${M.btnEcouter(inf)}</h2>
          <div class="trad">${v ? M.trad(v) : t('conj.inconnu')}</div>
        </div>
        <div class="formes">
          <span class="puce">${t('conj.groupe')} -${info.groupe}</span>
          ${irr ? `<span class="puce" style="color:var(--rouge)">${t('conj.irregulier')}</span>` : `<span class="puce">${t('conj.regulier')}</span>`}
          ${info.refl ? `<span class="puce">${t('conj.pronominal')}</span>` : ''}
          <span class="puce">${t('conj.gerondif')} : <b>&nbsp;${esc(info.gerundio)}</b></span>
          <span class="puce">${t('conj.participe')} : <b>&nbsp;${esc(info.participio)}</b></span>
          ${v ? M.puceNiv(v.o.niv || 'A1') : ''}
        </div>
      </div>
      <p class="petit doux" style="margin:0 6px 12px">${t('conj.legende')}</p>
      <div class="tables-conj">
        ${temps.map((tp) => {
          const formes = CONJ.conjuguer(inf, tp.id);
          const reg = CONJ.reguliere(inf, tp.id);
          const lecture = formes.filter((f) => f !== '—').join(', ');
          return `<div class="temps verre">
            <h3>${esc(nomTemps(tp))} ${M.btnEcouter(lecture)}</h3>
            <span class="sous">${esc(sousTemps(tp))} · ${tp.niv}</span>
            <table>${formes.map((f, i) => {
              const nu = f.replace(/^(no )?(me|te|se|nos|os) /, '').split(' ')[0];
              const differe = reg && f !== '—' && reg[i] !== nu ? 'irr' : '';
              return `<tr><td>${CONJ.PERS[i]}</td><td class="${differe}">${esc(f)}</td></tr>`;
            }).join('')}</table></div>`;
        }).join('')}
      </div>
      <div class="filtres" style="margin-top:18px"><a class="btn plein" href="#/conjugaison/entrainement" id="go-exo">✍️ ${t('conj.sentrainer', { v: esc(inf) })}</a></div>`;
    res.querySelector('#go-exo').addEventListener('click', () => M.ecrire('exo.verbe', inf));
  }

  // ------------------------------------------------------------ explications
  function explications(zone) {
    const ex = (tp) => {
      const v = tp.id === 'imperativo' || tp.id === 'imperativoNeg' ? 'hablar' : 'hablar';
      return CONJ.conjuguer(v, tp.id);
    };
    zone.innerHTML = `<div class="grille">${CONJ.TEMPS.map((tp) => `
      <div class="carte verre">
        ${M.puceNiv(tp.niv)} <span class="puce">${tp.mode === 'ind' ? t('mode.ind') : tp.mode === 'subj' ? t('mode.subj') : t('mode.imp')}</span>
        <h3 style="margin-top:10px">${esc(tp.es)}</h3>
        <p class="doux petit" style="margin:0 0 8px">${esc(sousTemps(tp))}</p>
        <p>${esc(tx(tp.usage))}</p>
        <p class="es">« ${esc(tp.ex)} » ${M.btnEcouter(tp.ex)}</p>
        <p class="petit doux">hablar : ${esc(ex(tp).filter((f) => f !== '—').slice(0, 3).join(', '))}…</p>
      </div>`).join('')}</div>`;
  }

  // ------------------------------------------------------------ entraînement
  function entrainement(zone) {
    const reglages = M.lire('exo.reglages', null);
    let choixTemps = reglages ? reglages.temps.filter((id) => CONJ.TEMPS.some((x) => x.id === id)) : tempsDispo().map((x) => x.id);
    let ensemble = reglages ? reglages.ensemble : 'niveau';
    let verbeFixe = M.lire('exo.verbe', null);
    M.ecrire('exo.verbe', null);
    let serie = 0, bons = 0, total = 0, courant = null;

    zone.innerHTML = `
      <div class="jeux-barre verre">
        <b>${t('conj.temps')} :</b>
        ${CONJ.TEMPS.map((tp) => `<label class="puce" style="cursor:pointer"><input type="checkbox" value="${tp.id}" ${choixTemps.includes(tp.id) ? 'checked' : ''}> ${esc(tp.es)}</label>`).join('')}
      </div>
      <div class="jeux-barre verre">
        <b>${t('conj.verbes')} :</b>
        <select class="choix-niveau" id="ensemble">
          <option value="frequents">${t('conj.frequents')}</option>
          <option value="niveau">${t('conj.monniveau')}</option>
          <option value="irreguliers">${t('conj.irreguliers')}</option>
          <option value="tous">${t('tous')}</option>
        </select>
        ${verbeFixe ? `<span class="puce" id="fixe">🎯 ${esc(verbeFixe)} <button class="ecouter" id="sans-fixe" aria-label="×">✕</button></span>` : ''}
      </div>
      <div class="exo verre">
        <div class="jeu-entete"><span id="score">0 / 0</span><span id="serie">🔥 0</span></div>
        <div class="consigne" id="consigne"></div>
        <input class="champ" id="rep" autocomplete="off" spellcheck="false" autocapitalize="off" aria-label="${esc(t('ta.reponse'))}" placeholder="${esc(t('ta.reponse'))}" style="text-align:center">
        <div class="clavier" style="justify-content:center">${ACCENTS.map((a) => `<button type="button" data-acc="${a}">${a}</button>`).join('')}</div>
        <div class="filtres" style="justify-content:center"><button class="btn plein" id="verifier">${t('verifier')}</button><button class="btn" id="passer">${t('passer')}</button></div>
        <div class="retour" id="retour" aria-live="polite"></div>
      </div>`;
    const sel = zone.querySelector('#ensemble'); sel.value = ensemble;
    const rep = zone.querySelector('#rep');
    const retour = zone.querySelector('#retour');
    const sauver = () => M.ecrire('exo.reglages', { temps: choixTemps, ensemble });

    zone.querySelectorAll('input[type=checkbox]').forEach((c) => c.addEventListener('change', () => {
      choixTemps = [...zone.querySelectorAll('input[type=checkbox]:checked')].map((x) => x.value);
      sauver(); nouvelle();
    }));
    sel.addEventListener('change', () => { ensemble = sel.value; sauver(); nouvelle(); });
    const sf = zone.querySelector('#sans-fixe');
    if (sf) sf.addEventListener('click', () => { verbeFixe = null; zone.querySelector('#fixe').remove(); nouvelle(); });
    zone.querySelectorAll('[data-acc]').forEach((b) => b.addEventListener('click', () => {
      const p = rep.selectionStart; rep.value = rep.value.slice(0, p) + b.dataset.acc + rep.value.slice(rep.selectionEnd); rep.focus(); rep.setSelectionRange(p + 1, p + 1);
    }));

    function pool() {
      if (verbeFixe) return [verbeFixe];
      let l = CONJ.VERBES;
      if (ensemble === 'frequents') l = l.filter((v) => v.o.freq);
      else if (ensemble === 'niveau') l = l.filter((v) => M.nivIdx(v.o.niv || 'A1') <= M.nivIdx(M.etat.niveau));
      else if (ensemble === 'irreguliers') l = l.filter((v) => Object.keys(v.o).some((k) => !['niv', 'freq', 'd'].includes(k)) || v.o.d);
      return l.map((v) => v.inf);
    }
    function nouvelle() {
      retour.textContent = ''; retour.className = 'retour'; rep.value = '';
      const ts = choixTemps.length ? choixTemps : ['presente'];
      for (let k = 0; k < 30; k++) {
        const inf = M.hasard(pool()); const tp = M.hasard(ts);
        const formes = CONJ.conjuguer(inf, tp);
        const ps = formes.map((f, i) => (f === '—' ? -1 : i)).filter((i) => i >= 0);
        if (!ps.length) continue;
        const p = M.hasard(ps);
        courant = { inf, tp, p, bonne: formes[p] };
        break;
      }
      const tpo = CONJ.TEMPS.find((x) => x.id === courant.tp);
      const v = CONJ.VERBES.find((x) => x.inf === courant.inf);
      zone.querySelector('#consigne').innerHTML = `<b>${esc(courant.inf)}</b> <span class="trad petit">(${v ? M.trad(v) : ''})</span><br>
        <span class="puce">${esc(tpo.es)}</span> <span class="puce">${esc(CONJ.PERS[courant.p])}</span>`;
      rep.focus();
    }
    function verifier() {
      if (!courant || retour.dataset.fini === '1') { retour.dataset.fini = '0'; nouvelle(); return; }
      const r = M.propre(rep.value);
      if (!r) return;
      const bonne = M.propre(courant.bonne);
      total++;
      if (r === bonne) { bons++; serie++; retour.className = 'retour ok'; retour.textContent = `✅ ${t('bravo')} ${courant.bonne}`; M.gagner(2); M.evt('conj'); M.dire(courant.bonne); }
      else if (M.sansAccents(r) === M.sansAccents(bonne)) { bons += 0.5; serie++; retour.className = 'retour moyen'; retour.textContent = `🟡 ${t('accents')} → ${courant.bonne}`; M.gagner(1); }
      else { serie = 0; retour.className = 'retour ko'; retour.textContent = `❌ ${t('reponse.etait')} ${courant.bonne}`; }
      M.prog.conj.total++; if (r === bonne) M.prog.conj.ok++; M.sauver();
      zone.querySelector('#score').textContent = `${bons} / ${total}`;
      zone.querySelector('#serie').textContent = `🔥 ${serie}`;
      if (serie && serie % 10 === 0) M.toast(t('serie.dix', { n: serie }));
      retour.dataset.fini = '1';
      zone.querySelector('#verifier').textContent = t('suivant');
    }
    zone.querySelector('#verifier').addEventListener('click', () => { if (retour.dataset.fini === '1') zone.querySelector('#verifier').textContent = t('verifier'); verifier(); });
    zone.querySelector('#passer').addEventListener('click', () => { retour.dataset.fini = '0'; zone.querySelector('#verifier').textContent = t('verifier'); nouvelle(); });
    rep.addEventListener('keydown', (e) => { if (e.key === 'Enter') zone.querySelector('#verifier').click(); });
    nouvelle();
  }
})();
