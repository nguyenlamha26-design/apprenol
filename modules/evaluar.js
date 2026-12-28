// =====================================================================
//  EVALUAR(texte) : estime le niveau d'un texte espagnol, sans serveur.
//  Regarde les temps et tournures employés, les mots de liaison, le niveau
//  du vocabulaire, la longueur et les fautes repérées par CORRECTEUR.
//  Il ne juge pas le sens. Calibré sur les 70 textes modèles du site.
//  → { ok, raison, valeur: 0 (A1) à 4 (C1), niveau, n, fautes, taux, vus }
//     vus : [{ k, niv }] = tournures reconnues (textes : test.st.<k>)
// =====================================================================
(function () {
  'use strict';
  const NIV = ['A1', 'A2', 'B1', 'B2', 'C1'];
  // Homographes trop courants pour prouver un temps verbal.
  const DOUTE = new Set('como para nada cara sobre trabajo cuenta gusto ayuda cena vista marcha falta era entre este esta uno una vino casa siento llamada toma mira oye perdona venga vale vaya sea fuera fuese pesar traje parte cama hora habla pregunta compra visita viaje baile cante quiera tarde nombre bajo cuentas cenas canto cambio paso'.split(' '));
  const MOTS = {
    A2: 'pero|porque|después|luego|entonces|cuando|también|además|antes|mientras',
    B1: 'sin embargo|aunque|por eso|así que|por un lado|por otro lado|por otra parte|en cambio|es decir|al principio|al final|gracias a|a pesar de|desde que|hasta que|en mi opinión|sino|por ejemplo|mientras que|como si|no solo',
    B2: 'por lo tanto|por consiguiente|de hecho|no obstante|ahora bien|ya que|puesto que|en cuanto a|con tal de|siempre que|de modo que|de manera que|a menos que|a no ser que|es más|dicho de otro modo|al fin y al cabo|en definitiva|en resumen|no cabe duda|cada vez más|con el fin de|a fin de|si bien',
    C1: 'si bien|de ahí que|por más que|por mucho que|por muy|en la medida en que|habida cuenta|cabe|conviene|acaso|lejos de|dicho esto|a juicio|a mi juicio|en aras de|so pena de|ante todo|no hace sino|no hacen sino|no hizo sino|cuanto más|cuanto menos|tan solo|apenas|más bien|quizá|siquiera|a sabiendas|sea cual sea',
  };
  let LEX = null;
  const lexique = () => {
    if (LEX) return LEX; LEX = new Map();
    VOCAB.forEach((th) => th.mots.forEach((m) => {
      const b = m.es.toLowerCase().replace(/^(?:el\/la|el|la|los|las|un|una)\s+/, '').trim(), i = NIV.indexOf(th.niveau);
      if (b && !b.includes(' ') && (!LEX.has(b) || LEX.get(b) > i)) LEX.set(b, i);
    }));
    return LEX;
  };
  const rangMot = (m) => { const L = lexique(); for (const x of [m, m.replace(/s$/, ''), m.replace(/es$/, ''), m.replace(/as?$/, 'o'), m.replace(/os$/, 'o'), m.replace(/ces$/, 'z')]) if (L.has(x)) return L.get(x); const v = CONJ.retrouver(m)[0]; return v && L.has(v.inf) ? L.get(v.inf) : null; };

  window.EVALUAR = (texte) => {
    const bas = texte.toLowerCase(), mots = bas.match(/\p{L}+/gu) || [], n = mots.length, plat = ' ' + bas.replace(/[^\p{L}\d]+/gu, ' ') + ' ';
    const phrases = (texte.match(/[^.!?…\n]*\p{L}[^.!?…\n]*/gu) || []).length || 1;
    let toutes = []; try { toutes = CORRECTEUR.verifier(texte); } catch (e) { toutes = []; }
    const fautes = toutes.filter((f) => f.sur && !/^(?:ponctuation|majuscule|style)$/.test(f.cat)), taux = n ? (fautes.length / n) * 100 : 0;
    const r = { ok: true, raison: '', valeur: 0, niveau: 'A1', n, fautes, toutes, taux, vus: [] };
    if (n < 12) return Object.assign(r, { ok: false, raison: 'court' });
    const connu = mots.filter((m) => rangMot(m) != null || CONJ.retrouver(m).length || /^(?:el|la|los|las|un|una|unos|unas|de|del|al|a|en|y|e|o|que|se|me|te|le|lo|les|nos|mi|mis|tu|su|sus|con|por|no|muy|más|es|hay|si|ya|ni|este|esta|eso|esto|ese|esa)$/.test(m)).length / n;
    if (connu < 0.55) return Object.assign(r, { ok: false, raison: 'langue' });

    // Une liste de mots n'est pas un texte.
    if (mots.filter((m) => !DOUTE.has(m) && CONJ.retrouver(m).length).length < Math.max(2, n / 40)) return Object.assign(r, { ok: false, raison: 'liste' });

    // Temps verbaux : seulement les formes sans ambiguïté de temps.
    const temps = {}; const plus = (k) => { temps[k] = (temps[k] || 0) + 1; };
    mots.forEach((m, i) => {
      if (DOUTE.has(m)) return; const l = CONJ.retrouver(m); if (!l.length) return;
      const ts = new Set(l.map((x) => x.temps)); ts.delete('imperativoNeg'); if (ts.has('subjuntivo')) ts.delete('imperativo');
      if (ts.size === 1) plus([...ts][0]);
      if (/^(?:he|has|ha|hemos|habéis|han)$/.test(m) && /(?:[ai]do|ído|to|cho|so)$/.test(mots[i + 1] || '')) plus('perfecto2');
      if (/^(?:había|habías|habíamos|habían)$/.test(m) && /(?:[ai]do|ído|to|cho|so)$/.test(mots[i + 1] || '')) plus('plus');
      if (/^(?:hubier|hubies)/.test(m) && /(?:[ai]do|ído|to|cho|so)$/.test(mots[i + 1] || '')) plus('subjplus');
      if (/^habría/.test(m) && /(?:[ai]do|ído|to|cho|so)$/.test(mots[i + 1] || '')) plus('condcomp');
    });
    const vu = (k, niv) => r.vus.push({ k, niv }), a = (re) => re.test(plat), liens = (niv) => MOTS[niv].split('|').filter((x) => plat.includes(' ' + x + ' ')).length;
    // A2
    if (temps.indefinido) vu('indefinido', 1); if (temps.imperfecto) vu('imperfecto', 1); if (temps.perfecto2) vu('perfecto', 1);
    if (a(/ (?:voy|vas|va|vamos|van) a \p{L}+[aeií]r/u)) vu('ira', 1); if (a(/ (?:más|menos) \p{L}+ que | tan \p{L}+ como | mejor que | peor que /u)) vu('comparer', 1); if (liens('A2') >= 2) vu('liens1', 1);
    // B1
    if (temps.subjuntivo) vu('subjuntivo', 2); if (temps.condicional) vu('condicional', 2); if (temps.futuro) vu('futuro', 2); if (temps.plus) vu('plus', 2);
    if (temps.indefinido && temps.imperfecto && temps.indefinido + temps.imperfecto >= 4) vu('recit', 2);
    if (a(/ (?:creo|pienso|opino|dice|dijo|parece) que /)) vu('opinion', 2); if (a(/ (?:me|te|se) (?:lo|la|los|las) /)) vu('pronoms', 2); if (liens('B1') >= 2) vu('liens2', 2);
    // B2
    if (temps.subjImperfecto) vu('subjimp', 3); if (a(/ si \p{L}*(?: \p{L}+){0,4}? ?\p{L}+(?:ra|ras|ran|ramos|se|sen) /u) && temps.condicional) vu('si', 3); if (temps.condcomp) vu('condcomp', 3);
    if (temps.subjuntivo >= 3) vu('subjvarie', 3); if (a(/ (?:llevo|llevas|lleva|llevamos|llevan|llevaba) (?:\p{L}+ ){1,4}\p{L}+ndo /u)) vu('llevar', 3);
    if (a(/ (?:el|la|los|las) (?:que|cual|cuales) /) && a(/ (?:en|con|por|para|de|a|sobre) (?:el|la|los|las) (?:que|cual|cuales) /)) vu('relatif', 3);
    if (a(/ lo que | lo (?:más|mejor|peor|importante|esencial|cierto) /)) vu('loque', 3); if (liens('B2') >= 1) vu('liens3', 3);
    // C1
    if (temps.subjplus) vu('subjplus', 4); if (a(/ cuy[oa]s? /)) vu('cuyo', 4); if (a(/ de haber(?:lo|la|me|se)? \p{L}+(?:do|to|cho) | al haber /u)) vu('dehaber', 4);
    if (a(/ (?:sea|fuera|fuese) (?:como|cual|quien|lo que) (?:sea|fuera|fuese) | quiera(?:n)? o no /)) vu('concess', 4); if (liens('C1') >= 2) vu('liens4', 4);
    const rangs = new Map(); mots.forEach((m) => { if (m.length > 3) { const q = rangMot(m); if (q != null) rangs.set(m, q); } });
    const val = [...rangs.values()], part = (k) => (val.length ? val.filter((x) => x >= k).length / val.length : 0);
    r.lex = [part(1), part(2), part(3), part(4)]; r.moy = n / phrases;
    if (part(2) >= 0.22 && val.length >= 15) vu('mots2', 2); if (part(3) >= 0.17 && val.length >= 25) vu('mots3', 3); if (part(4) >= 0.08 && val.length >= 35) vu('mots4', 4);
    if (r.moy >= 14 && n >= 60) vu('phrases', 3);

    // Un niveau est « atteint » en proportion des tournures vues, celles du dessus comptant aussi.
    const compte = (k) => r.vus.filter((x) => x.niv >= k).length, BESOIN = [0, 2, 3, 3, 2], LONG = [0, 22, 38, 60, 80];
    let v = 0;
    for (let k = 1; k <= 4; k++) { const q = Math.min(1, compte(k) / BESOIN[k]) * Math.min(1, n / LONG[k]); v += q; if (q < 0.5) break; }
    r.brut = v;
    v -= Math.min(1.8, Math.max(0, (taux - 2) * 0.13));
    r.valeur = Math.max(0, Math.min(4, v)); r.niveau = NIV[Math.round(r.valeur)];
    return r;
  };
})();
