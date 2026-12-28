// =====================================================================
//  Parcours (chemin des leçons), séances avec Ñico et scènes.
//   · #/seance/<leçon> : dix exercices un par un ; les ratés reviennent à la fin.
//   · #/escena/<leçon> : la petite scène jouée après la leçon.
//  Données des scènes : donnees/escenas-*.js, window.ESCENAS.
// =====================================================================
(function () {
  'use strict';
  const { t, tx, esc } = M;
  const scene = (id) => (window.ESCENAS || {})[id];
  const vues = () => (M.prog.scenes = M.prog.scenes || {});
  const seances = () => (M.prog.seances = M.prog.seances || {});
  const etapes = (l) => [l.id in M.prog.lecons, l.id in seances(), l.id in vues()];
  // La scène s'ouvre une fois la leçon travaillée : quiz, exercices ou séance.
  const ouverte = (id) => id in M.prog.lecons || id in seances() || id in M.prog.exos;
  M.carteScene = (id) => {
    const s = scene(id); if (!s) return '';
    return ouverte(id)
      ? `<a class="scene-carte" href="#/escena/${id}"><span class="scene-mini">${M.decor(s.decor)}<span class="scene-duo">${s.qui.map((q) => M.perso(q)).join('')}</span></span><span><b>🎬 ${esc(tx(s.titre))}</b><span class="petit">${id in vues() ? '✅ ' + t('sc.revoir') : t('sc.voir')}</span></span></a>`
      : `<div class="scene-carte ferme"><span class="scene-cadenas">🔒</span><span><b>🎬 ${esc(tx(s.titre))}</b><span class="petit">${t('sc.ferme')}</span></span></div>`;
  };

  // --------------------------------------------------------------- parcours
  M.parcoursHTML = (niv) => {
    const niveaux = niv === 'tous' ? M.NIVEAUX : [niv];
    const suivante = LECONS.filter((l) => niveaux.includes(l.niveau)).find((l) => !etapes(l).every(Boolean));
    return niveaux.map((n) => {
      const ls = LECONS.filter((l) => l.niveau === n), finies = ls.filter((l) => etapes(l).every(Boolean)).length;
      let html = '';
      ls.forEach((l, k) => {
        const e = etapes(l), nb = e.filter(Boolean).length, x = Math.round(Math.sin(k * 0.9) * 100);
        html += `<li class="noeud ${nb === 3 ? 'fini' : nb ? 'entame' : ''} ${l === suivante ? 'courant' : ''}" style="--x:${x}">
          ${l === suivante ? `<div class="noeud-nico">${M.nico('joie')}</div>` : ''}
          <button type="button" class="noeud-btn" data-noeud="${l.id}" aria-expanded="false" style="--p:${(nb / 3) * 360}deg;--c:var(--${n})"><span>${l.emoji}</span></button>
          <span class="noeud-nom">${esc(tx(l.titre))}<small>${e.map((o) => (o ? '★' : '☆')).join('')}</small></span>
          <div class="noeud-menu verre" hidden></div></li>`;
        if ((k + 1) % 5 === 0) {
          const id = `${n}-${(k + 1) / 5}`, pret = ls.slice(k - 4, k + 1).every((z) => ouverte(z.id)), pris = (M.prog.coffres || {})[id];
          html += `<li class="noeud coffre-noeud" style="--x:${Math.round(Math.sin((k + 0.5) * 0.9) * 100)}"><button type="button" class="noeud-coffre ${pret && !pris ? 'coffre-pret' : ''}" data-coffre="${id}" ${pret && !pris ? '' : 'disabled'} aria-label="${esc(t('pc.coffre'))}" title="${esc(t(pris ? 'pr.coffre.pris' : 'pc.coffre'))}">${pris ? '📭' : '🎁'}</button></li>`;
        }
      });
      return `<section class="unite"><header class="unite-tete" style="--c:var(--${n})"><div><b>${n} · ${t('niv.' + n)}</b><span>${t('pc.finies', { n: finies, total: ls.length })}</span></div></header><ol class="chemin">${html}</ol></section>`;
    }).join('');
  };
  M.brancherParcours = (racine) => {
    racine.querySelectorAll('[data-noeud]').forEach((b) => b.addEventListener('click', () => {
      const menu = b.parentElement.querySelector('.noeud-menu'), ouvrir = menu.hidden;
      racine.querySelectorAll('.noeud-menu').forEach((m) => { m.hidden = true; m.parentElement.querySelector('.noeud-btn').setAttribute('aria-expanded', 'false'); });
      if (!ouvrir) return;
      const l = LECONS.find((x) => x.id === b.dataset.noeud), e = etapes(l);
      menu.innerHTML = `<b>${esc(tx(l.titre))}</b><p class="petit es">${esc(l.es)}</p>
        <a class="btn ${e[0] ? '' : 'plein'}" href="#/lecon/${l.id}">${e[0] ? '★' : '📘'} ${t('pc.lecon')}</a>
        <a class="btn ${e[0] && !e[1] ? 'plein' : ''}" href="#/seance/${l.id}">${e[1] ? '★' : '🎯'} ${t('pc.seance')}</a>
        ${ouverte(l.id) ? `<a class="btn ${e[1] && !e[2] ? 'plein' : ''}" href="#/escena/${l.id}">${e[2] ? '★' : '🎬'} ${t('pc.scene')}</a>` : `<span class="btn ferme">🔒 ${t('pc.scene')}</span>`}`;
      menu.hidden = false; b.setAttribute('aria-expanded', 'true'); menu.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }));
    racine.querySelectorAll('[data-coffre]').forEach((b) => b.addEventListener('click', () => {
      M.prog.coffres = M.prog.coffres || {}; if (M.prog.coffres[b.dataset.coffre]) return;
      M.prog.coffres[b.dataset.coffre] = 1; M.ouvrirCoffre(30, M.rafraichir);
    }));
  };

  // ---------------------------------------------------------------- séance
  M.routes.seance = (main, [id]) => {
    const l = LECONS.find((x) => x.id === id), tout = l ? M.exosDe(id) : [];
    if (!l || !tout.length) { location.hash = '#/lecons'; return; }
    // Un exercice de chaque type d'abord, tirés au hasard, puis complément.
    const parType = {}; M.melanger(tout).forEach((e) => (parType[e.t] = parType[e.t] || []).push(e));
    const file = []; while (file.length < Math.min(10, tout.length)) Object.values(parType).forEach((f) => { if (f.length && file.length < 10) file.push(f.shift()); });
    const total = file.length; let faits = 0, points = 0, combo = 0, record = 0, rates = 0, essai = 1;
    const suivi = M.prog.typesExo = M.prog.typesExo || {};

    function montrer() {
      const e = file[0], T = M.TYPES_EXO[e.t];
      const aide = ['trou', 'ordre', 'choix', 'erreur'].includes(e.t) && e.fr ? `<p class="trad">${M.trad(e)}</p>` : '';
      main.innerHTML = `<div class="seance">
        <div class="seance-haut"><a class="btn-rond" href="#/lecon/${id}" aria-label="${esc(t('se.quitter'))}" title="${esc(t('se.quitter'))}">✕</a><div class="barre" role="progressbar" aria-valuenow="${faits}" aria-valuemin="0" aria-valuemax="${total}"><i style="width:${(faits / total) * 100}%"></i></div>${combo > 1 ? `<span class="combo">⚡ ${combo}</span>` : ''}</div>
        <div class="carte verre seance-exo"><div class="exo-item" data-t="${e.t}">
          <h1 class="seance-consigne">${T.em} ${t('exo.' + e.t)}</h1>${essai > 1 || e.revu ? `<p class="puce">🔁 ${t('se.encore')}</p>` : ''}${aide}${T.corps(e)}</div></div>
        <div class="seance-bas verre" aria-live="polite"><div id="verdict"></div><button class="btn plein" type="button" id="suite">${t('exo.verifier')}</button></div></div>`;
      const it = main.querySelector('.exo-item'), btn = main.querySelector('#suite'); let corrige = false;
      if (T.brancher) T.brancher(it, e);
      const c1 = it.querySelector('input'); if (c1 && matchMedia('(hover: hover)').matches) c1.focus({ preventScroll: true });
      if (e.t === 'dictee' && !it.querySelector('.sans-voix')) M.dire(e.es);
      it.addEventListener('keydown', (ev) => {
        if (ev.key !== 'Enter' || ev.target.tagName !== 'INPUT') return; ev.preventDefault(); ev.stopPropagation();
        const ch = [...it.querySelectorAll('input')], k = ch.indexOf(ev.target); if (ch[k + 1] && !corrige) ch[k + 1].focus(); else btn.click();
      });
      btn.addEventListener('click', () => {
        if (corrige) { avancer(); return; }
        corrige = true;
        const r = T.noter(it, e), juste = r.pts === 1, presque = !juste && r.pts >= 0.5 && r.accents;
        it.classList.add('corrige'); it.querySelectorAll('input').forEach((x) => { x.readOnly = true; });
        if (!e.revu) { const s = suivi[e.t] = suivi[e.t] || { ok: 0, total: 0 }; s.total++; s.ok += r.pts; points += r.pts; }
        if (juste || presque) { combo++; record = Math.max(record, combo); M.evt('exo'); M.evt('combo', combo); M.son('bien'); } else { combo = 0; rates++; M.son('mal'); }
        const bas = main.querySelector('.seance-bas'); bas.classList.add(juste ? 'ok' : presque ? 'moyen' : 'ko');
        const bravo = ['¡Muy bien!', '¡Genial!', '¡Perfecto!', '¡Eso es!', '¡Qué bien!'][faits % 5];
        const sol = `${t('exo.solution')} <b class="es">${esc(r.solution)}</b>${r.muet ? '' : ' ' + M.btnEcouter(r.solution)}`;
        main.querySelector('#verdict').innerHTML = juste
          ? M.bulleNico(`<p><b>${combo >= 5 && combo % 5 === 0 ? '⚡ ' + t('se.combo', { n: combo }) : bravo}</b></p>`, 'joie')
          : `<p class="seance-sol">${sol}</p>` + (r.muet ? M.bulleNico(`<p>${t('nico.muet')}</p>`, 'pense') : M.expliHTML(e, r));
        // Une vraie erreur revient en fin de séance ; un accent oublié est accepté.
        file.shift(); if (juste || presque) faits++; else file.push(Object.assign({}, e, { revu: true }));
        main.querySelector('.barre > i').style.width = (faits / total) * 100 + '%';
        btn.textContent = t('se.continuer'); btn.focus({ preventScroll: true });
      });
    }
    function avancer() { if (file.length) { montrer(); scrollTo(0, 0); } else fin(); }
    function fin() {
      const pc = Math.round((points / total) * 100), premier = !(id in seances());
      seances()[id] = Math.max(pc, seances()[id] || 0); M.prog.exos[id] = Math.max(pc, M.prog.exos[id] || 0);
      const az = pc >= 90 ? 10 : 5; M.crediter(az); M.evt('seance');
      const xp = premier ? 15 + Math.round(pc / 5) : 5 + Math.round(pc / 20); M.gagner(xp);
      M.son('fete'); M.confettis();
      main.innerHTML = `<div class="seance fin-seance"><div class="nico-grand">${M.nico('joie')}</div><h1>${t(pc >= 90 ? 'se.fin.top' : 'se.fin')}</h1>
        <div class="stats"><div class="stat verre"><b>⭐ +${xp}</b><span>XP</span></div><div class="stat verre"><b>🎯 ${pc}%</b><span>${t('se.premier')}</span></div><div class="stat verre"><b>⚡ ${record}</b><span>${t('se.record')}</span></div><div class="stat verre"><b>🔷 +${az}</b><span>azulejos</span></div></div>
        ${rates ? `<p class="doux">${t('se.rates')}</p>` : ''}
        ${M.carteScene(id)}
        <div class="filtres" style="justify-content:center"><a class="btn" href="#/lecons">🗺️ ${t('pc.parcours')}</a><button class="btn" type="button" id="encore">🔄 ${t('se.autre')}</button></div></div>`;
      main.querySelector('#encore').addEventListener('click', M.rafraichir); scrollTo(0, 0);
    }
    montrer();
  };

  // ----------------------------------------------------------------- scène
  M.routes.escena = (main, [id]) => {
    const s = scene(id), l = LECONS.find((x) => x.id === id);
    if (!s || !l) { location.hash = '#/lecons'; return; }
    if (!ouverte(id)) { location.hash = '#/lecon/' + id; return; }
    let k = -1, fautes = 0, voir = M.lire('escena.trad', true), voix = M.lire('escena.voix', true);
    main.innerHTML = `<div class="escena">
      <a href="#/lecon/${id}">← ${esc(tx(l.titre))}</a><h1>🎬 ${esc(tx(s.titre))}</h1>
      <div class="plateau">${M.decor(s.decor)}
        <div class="plateau-bulle" aria-live="polite" hidden></div>
        <div class="acteurs">${s.qui.map((q, i) => `<div class="acteur ${i ? 'droite' : 'gauche'}" data-qui="${q}">${M.perso(q)}<span>${esc(M.TROUPE[q].nom)}</span></div>`).join('')}</div></div>
      <div class="escena-bas verre"><div class="barre"><i></i></div><div id="zone"></div>
        <div class="filtres" style="margin:0"><label class="puce"><input type="checkbox" id="trad" ${voir ? 'checked' : ''}> ${t('sc.trad')}</label>${M.aDeLaVoix() ? `<label class="puce"><input type="checkbox" id="voix" ${voix ? 'checked' : ''}> 🔊 ${t('sc.voix')}</label>` : ''}</div></div></div>`;
    const zone = main.querySelector('#zone'), bulle = main.querySelector('.plateau-bulle'), plateau = main.querySelector('.plateau');
    main.querySelector('#trad').addEventListener('change', (e) => { voir = e.target.checked; M.ecrire('escena.trad', voir); plateau.classList.toggle('sans-trad', !voir); });
    plateau.classList.toggle('sans-trad', !voir);
    const cv = main.querySelector('#voix'); if (cv) cv.addEventListener('change', (e) => { voix = e.target.checked; M.ecrire('escena.voix', voix); if (!voix && window.speechSynthesis) speechSynthesis.cancel(); });

    let parle = null;
    function dire(r, texte) {
      const a = main.querySelector(`[data-qui="${r.qui}"]`), droite = a.classList.contains('droite'), p = M.TROUPE[r.qui];
      main.querySelectorAll('.acteur').forEach((x) => { x.classList.toggle('parle', x === a); x.classList.toggle('ecoute', x !== a); });
      bulle.hidden = false; bulle.className = 'plateau-bulle ' + (droite ? 'droite' : 'gauche');
      bulle.innerHTML = `<p class="es">${esc(texte)} ${M.btnEcouter(texte, p.voix, p)}</p><p class="petit trad">${M.trad(r)}</p>`;
      bulle.style.animation = 'none'; void bulle.offsetWidth; bulle.style.animation = '';
      clearTimeout(parle); parle = setTimeout(() => a.classList.remove('parle'), Math.min(4200, 500 + texte.length * 55));
      if (voix) M.dire(texte, p.voix, null, p);
    }
    const bouton = (txt, f) => { zone.innerHTML = `<button class="btn plein" type="button" id="avance">${txt}</button>`; const b = zone.querySelector('#avance'); b.addEventListener('click', f); b.focus({ preventScroll: true }); };
    function suite() {
      k++; main.querySelector('.barre > i').style.width = (k / s.rep.length) * 100 + '%';
      if (k >= s.rep.length) return fin();
      const r = s.rep[k];
      if (!r.choix) { dire(r, r.es); bouton(t('se.continuer'), suite); return; }
      // À toi : choisis la réplique qui convient.
      main.querySelectorAll('.acteur').forEach((x) => x.classList.toggle('attend', x.dataset.qui === r.qui));
      zone.innerHTML = `<p><b>${t('sc.choisis', { n: M.TROUPE[r.qui].nom })}</b> <span class="doux">${M.trad(r)}</span></p><div class="escena-choix">${M.melanger(r.choix.map((c, j) => ({ c, j }))).map((o) => `<button class="reponse" type="button" data-j="${o.j}">${esc(o.c)}</button>`).join('')}</div><div id="aide" aria-live="polite"></div>`;
      zone.querySelectorAll('.reponse').forEach((b) => b.addEventListener('click', () => {
        if (b.dataset.j === '0') {
          M.son('bien'); main.querySelectorAll('.acteur').forEach((x) => x.classList.remove('attend')); dire(r, r.choix[0]); M.evt('exo'); bouton(t('se.continuer'), suite); return;
        }
        if (b.disabled) return; b.disabled = true; b.classList.add('mauvais'); fautes++; M.son('mal');
        const why = r.pq ? [r.pq] : M.expliquer(r.choix[+b.dataset.j], [r.choix[0]]);
        zone.querySelector('#aide').innerHTML = M.bulleNico(why.map((x) => `<p>${esc(tx(x))}</p>`).join('') + `<p class="petit">${t('sc.reessaie')}</p>`, 'pense');
      }));
    }
    function fin() {
      const premier = !(id in vues()), et = fautes === 0 ? 3 : fautes < 3 ? 2 : 1;
      vues()[id] = Math.max(et, vues()[id] || 0); M.crediter(premier ? 5 : 1); M.evt('scene'); M.gagner(premier ? 10 : 3); if (premier) M.confettis(); M.son('fete');
      main.querySelectorAll('.acteur').forEach((x) => x.classList.remove('parle', 'ecoute')); bulle.hidden = true;
      const suiv = LECONS.filter((x) => x.niveau === l.niveau), n = suiv[suiv.indexOf(l) + 1];
      zone.innerHTML = `<div class="escena-fin"><div class="nico-petit">${M.nico('joie')}</div><div><b>${'⭐'.repeat(et)}${'☆'.repeat(3 - et)} ¡Fin!</b><p class="petit">+${premier ? 10 : 3} XP · +${premier ? 5 : 1} 🔷</p></div></div>
        <div class="filtres"><button class="btn" type="button" id="rejouer">🔄 ${t('rejouer')}</button><a class="btn" href="#/lecons">🗺️ ${t('pc.parcours')}</a>${n ? `<a class="btn plein" href="#/lecon/${n.id}">${esc(tx(n.titre))} →</a>` : ''}</div>`;
      zone.querySelector('#rejouer').addEventListener('click', M.rafraichir);
    }
    zone.innerHTML = '';
    bouton('▶️ ' + t('sc.action'), () => { suite(); plateau.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
  };
})();
