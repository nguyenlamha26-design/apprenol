// =====================================================================
//  AppreÑOL — connexion par le compte Claude.
//  Publié sur claude.ai, le site reconnaît la personne connectée et
//  sauvegarde sa progression dans son espace privé (data/users/<id>),
//  pour la retrouver sur tous ses appareils. Ailleurs (aperçu local),
//  rien ne change : tout reste dans le navigateur.
// =====================================================================
(function () {
  'use strict';
  const M = window.M, PFX = 'mosaico.';
  if (!window.claude || typeof window.claude.use !== 'function') return;

  let ref = null, envoi = false, encore = false, minuteur = null, nom = '', etat = 'attente';

  // Toutes les clés mosaico.* du navigateur (sauf l'horodatage).
  const cles = () => {
    const o = {};
    for (let i = 0; i < M.store.length; i++) {
      const k = M.store.key(i);
      if (k && k.startsWith(PFX) && k !== PFX + 'maj' && k !== PFX + '__t') o[k.slice(PFX.length)] = M.store.getItem(k);
    }
    return o;
  };
  const majLocale = () => +(M.store.getItem(PFX + 'maj') || 0);
  const majDepart = majLocale(); // état du navigateur à l'ouverture, avant toute écriture

  // ---------------------------------------------------------- bouton compte
  const btn = () => document.getElementById('btn-compte');
  function afficher(e) {
    etat = e; const b = btn(); if (!b) return;
    b.hidden = false;
    b.textContent = e === 'ok' ? '☁️' : e === 'erreur' ? '⚠️' : '⏳';
    b.title = e === 'ok' ? M.t('compte.sync') : e === 'erreur' ? M.t('compte.erreur') : '…';
  }
  document.addEventListener('click', (ev) => {
    if (!ev.target.closest('#btn-compte')) return;
    if (etat === 'ok') M.toast(M.t('compte.ok', { n: nom ? ' (' + nom + ')' : '' }));
    else if (etat === 'erreur') M.toast(M.t('compte.erreur'));
  });

  // --------------------------------------------------------------- envoi
  async function pousser() {
    if (!ref) return;
    if (envoi) { encore = true; return; }
    envoi = true;
    try {
      await ref.set({ cles: cles(), maj: majLocale() || Date.now() });
      afficher('ok');
    } catch (e) {
      // invalid_argument : ce lecteur n'a pas le droit d'écrire → on reste en local.
      if (e && (e.code === 'invalid_argument' || e.code === 'revoked' || e.code === 'not_granted')) ref = null;
      afficher('erreur');
    }
    envoi = false;
    if (encore && ref) { encore = false; pousser(); }
  }
  // Appelé par M.ecrire : on regroupe les écritures rapprochées.
  M.apresEcriture = () => { if (!ref) return; clearTimeout(minuteur); minuteur = setTimeout(pousser, 1500); };
  window.addEventListener('pagehide', () => { if (ref && minuteur) { clearTimeout(minuteur); pousser(); } });

  // ------------------------------------------------------------ branchement
  const delai = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej({ code: 'delai' }), ms))]);

  async function brancher() {
    // Dictée : remplace le micro du navigateur dans les conversations.
    window.claude.use('dictation').then((d) => { if (d) M.dictee = d; }).catch(() => {});
    // Claude : joue les personnages en mode « Converser moi-même ».
    window.claude.use('sample').then((s) => { if (s) { M.ia = s; document.dispatchEvent(new Event('mosaico:ia')); } }).catch(() => {});

    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    if (!db || !user) return;
    const id = await user.id().catch(() => null);
    if (!id) return;
    afficher('attente');
    try { const moi = await user.me(); nom = (moi && moi.name) || ''; } catch (e) { /* sans nom */ }

    const r = db.collection('data/users/' + id).doc('mosaico');
    let distant;
    try { distant = await delai(r.get(), 10000); } catch (e) { afficher('erreur'); return; }
    ref = r;

    const d = distant.exists ? distant.data() : null;
    if (d && d.cles && typeof d.cles === 'object' && (+d.maj || 0) > majDepart) {
      // Le compte est plus récent : on remplace l'état local.
      for (let i = M.store.length - 1; i >= 0; i--) {
        const k = M.store.key(i);
        if (k && k.startsWith(PFX)) M.store.removeItem(k);
      }
      Object.keys(d.cles).forEach((k) => { if (typeof d.cles[k] === 'string') M.store.setItem(PFX + k, d.cles[k]); });
      M.store.setItem(PFX + 'maj', String(d.maj));
      M.rechargerEtat();
      afficher('ok');
      M.toast(M.t('compte.recup'));
    } else if (!d || majLocale() !== (+d.maj || 0)) {
      await pousser();          // le navigateur est plus récent (ou premier passage)
    } else {
      afficher('ok');
    }
  }

  window.addEventListener('DOMContentLoaded', () => { brancher().catch(() => afficher('erreur')); });
})();
