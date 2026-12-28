// =====================================================================
//  Voix des personnages : genre, âge et accent.
//    M.perfilVoz(pnj)            → { g: 'f'|'m', edad, nom }
//    M.dire(texte, lang, vitesse, perfil)
//  On cherche d'abord une voix du bon genre, puis du bon pays ; l'âge joue
//  sur la hauteur et le débit. Sans voix du bon genre, on décale la hauteur.
// =====================================================================
(function () {
  'use strict';
  const FEM = 'elvira abril estrella irene laia lia triana vera ximena dalia beatriz candela carlota larissa marina nuria renata elena salome catalina camila valentina paola sofia andrea tania belkys ramona marta karla yolanda margarita karina lorena maria teresa paloma helena laura sabina hilda monica paulina marisol angelica francisca isabela soledad jimena conchita lucia penelope lupe mia flo sandy shelley grandma abuela google female mujer femme femenina'.split(' ');
  const MASC = 'alvaro arnau dario elias nil saul teo jorge cecilio gerardo liberto luciano pelayo yago tomas gonzalo lorenzo alex mateo sebastian marcelo luis mario manuel emilio andres carlos federico roberto victor rodrigo juan javier alonso pablo raul diego enrique miguel eddy reed rocko grandpa abuelo male hombre homme masculina'.split(' ');
  // Voix Android, connues par leur code.
  const CODES = { eea: 'f', eec: 'f', eed: 'm', eef: 'm', esc: 'f', sfb: 'f', esd: 'm', esf: 'm' };
  const net = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const hash = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) >>> 0; return h; };
  M.genreVoix = (v) => {
    const n = net(v.name + ' ' + (v.voiceURI || '')), c = n.match(/es-[a-z]{2}-x-([a-z]{3})/); if (c && CODES[c[1]]) return CODES[c[1]];
    const m = n.split(/[^a-z]+/).map((x) => x.replace(/(multilingual)?neural$/, '')); if (m.some((x) => FEM.includes(x))) return 'f'; return m.some((x) => MASC.includes(x)) ? 'm' : null;
  };

  // ------------------------------------------------ qui parle ?
  M.perfilVoz = (p) => {
    const e = p.emoji || '', prenom = net(p.nom || '').trim().split(' ')[0];
    const g = /👩|👵|💁|👧|💃/u.test(e) ? 'f' : /👨|👴|🧔|🕺|👦|🕴|👮/u.test(e) ? 'm' : /a$/.test(prenom) ? 'f' : 'm';
    const role = net((p.role && p.role.fr) || '');
    const edad = /👧/u.test(e) ? 'nino' : /👦/u.test(e) ? 'joven' : /👵|👴|🦳/u.test(e) ? 'mayor' : /etudiant|colocataire|camarade de classe/.test(role) ? 'joven' : /^(don|dona|na|tia)$/.test(prenom) ? 'maduro' : 'adulto';
    return { g, edad, nom: p.nom || '' };
  };
  // Perfil écrit dans la page : « f|mayor|Doña Rosa ».
  M.perfilTexte = (p) => [p.g, p.edad, p.nom, p.ton || ''].join('|');
  M.perfilLu = (s) => { const [g, edad, nom, ton] = s.split('|'); return { g, edad, nom, ton: +ton || 0 }; };
  const AGES = { nino: { f: 1.38, m: 1.3, r: 1 }, joven: { f: 1.1, m: 1.08, r: 1.02 }, adulto: { f: 1, m: 1, r: 1 }, maduro: { f: 0.93, m: 0.93, r: 0.96 }, mayor: { f: 0.84, m: 0.84, r: 0.88 } };

  // ------------------------------------------------ quelle voix ?
  let voix = []; const charger = () => { voix = window.speechSynthesis ? speechSynthesis.getVoices() : []; };
  if (window.speechSynthesis) { charger(); speechSynthesis.addEventListener('voiceschanged', charger); }
  M.voixEspagnoles = () => voix.filter((v) => /^es\b/i.test(v.lang || ''));
  M.choisirVoix = (lang, p) => {
    const L = M.voixEspagnoles(); if (!L.length) return null;
    const g = p.edad === 'nino' ? 'f' : p.g;                       // une voix d'enfant part d'une voix de femme
    const choisie = L.find((v) => v.name === M.lire('voz.' + g, '')); if (choisie) return choisie;
    const note = (v) => {
      const l = v.lang.replace('_', '-').toLowerCase(), n = net(v.name), gv = M.genreVoix(v), espagne = (x) => /^es-(es|gq)/i.test(x);
      let s = gv === g ? 100 : gv ? 0 : 40;
      if (l === lang.toLowerCase()) s += 30; else if (espagne(l) === espagne(lang)) s += 12;
      if (/natural|online|neural|premium|enhanced/.test(n)) s += 15; else if (/google/.test(n)) s += 8;
      if (/^(eddy|flo|reed|rocko|sandy|shelley)\b/.test(n)) s -= 14;   // voix de synthèse très artificielles
      if (/grandm|grandp|abuel/.test(n)) s += p.edad === 'mayor' ? 4 : -25;
      if (p.pasComo && v.name === p.pasComo()) s -= 45;               // l’élève ne parle pas avec la voix de son interlocuteur
      return s;
    };
    const notes = L.map((v) => [v, note(v)]), max = Math.max(...notes.map((x) => x[1])), top = notes.filter((x) => x[1] >= max - 1);
    return top[hash(p.nom) % top.length][0];                       // deux personnages, deux voix si possible
  };
  M.reglerVoix = (lang, p) => {
    const v = M.choisirVoix(lang, p), a = AGES[p.edad] || AGES.adulto, base = p.edad === 'nino' ? 'f' : p.g;
    const force = v && v.name === M.lire('voz.' + base, ''), gv = v ? (force ? base : M.genreVoix(v)) : null;
    let ton = p.ton || a[p.g] * (p.edad === 'adulto' ? 0.96 + (hash(p.nom) % 5) * 0.02 : 1);
    if (gv !== base) ton *= base === 'm' ? (gv ? 0.64 : 0.8) : gv ? 1.4 : 1.12;
    if (p.pasComo && v && v.name === p.pasComo()) ton *= 1.12;
    return { v, ton: Math.max(0.55, Math.min(1.9, ton)), ritmo: a.r };
  };

  const simple = M.dire;
  M.dire = (texte, lang = 'es-ES', vitesse, perfil) => {
    if (!perfil || typeof perfil !== 'object') return simple(texte, lang, vitesse, perfil);
    if (!window.speechSynthesis || !texte) return; speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texte), r = M.reglerVoix(lang, perfil);
    if (r.v) u.voice = r.v; u.lang = r.v ? r.v.lang : lang; u.pitch = r.ton; u.rate = (vitesse || M.lire('vitesse', 0.92)) * r.ritmo; speechSynthesis.speak(u);
  };

  // ------------------------------------------------ réglages (page Progrès)
  M.reglagesVoix = (zone) => {
    const { t, esc } = M, essais = [['👩', { g: 'f', edad: 'adulto', nom: 'Marta' }], ['👨', { g: 'm', edad: 'adulto', nom: 'Javier' }], ['👵', { g: 'f', edad: 'mayor', nom: 'Carmen' }], ['👴', { g: 'm', edad: 'mayor', nom: 'Vicente' }], ['👧', { g: 'f', edad: 'nino', nom: 'Lucía' }], ['👦', { g: 'm', edad: 'nino', nom: 'Tomás' }]];
    const dessiner = () => {
      const L = M.voixEspagnoles(), sel = (g) => `<label>${g === 'f' ? '👩' : '👨'} ${t('voz.' + g)} <select class="champ" data-g="${g}"><option value="">${t('voz.auto')}</option>${L.map((v) => `<option value="${esc(v.name)}" ${M.lire('voz.' + g, '') === v.name ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label>`;
      const manque = ['f', 'm'].filter((g) => !L.some((v) => M.genreVoix(v) === g) && !M.lire('voz.' + g, ''));
      zone.innerHTML = `<h4>🎭 ${t('voz.titre')}</h4><p class="petit doux">${t('voz.aide')}</p>${L.length ? `<div class="voz-choix">${sel('f')}${sel('m')}</div>` : ''}
        <div class="filtres voz-essais" role="group" aria-label="${esc(t('voz.titre'))}">${essais.map(([e, p], i) => `<button type="button" class="btn petit" data-i="${i}">${e} ${t('voz.e' + i)}</button>`).join('')}</div>
        ${L.length && manque.length ? `<p class="petit doux">💡 ${t('voz.manque.' + manque[0])}</p>` : ''}`;
      zone.querySelectorAll('select').forEach((s) => s.addEventListener('change', () => { M.ecrire('voz.' + s.dataset.g, s.value); dessiner(); const x = zone.querySelector(`[data-g="${s.dataset.g}"]`); if (x) x.focus(); }));
      zone.querySelectorAll('[data-i]').forEach((b) => b.addEventListener('click', () => { const p = essais[+b.dataset.i][1]; M.dire(`Hola, me llamo ${p.nom}. ¿Qué tal estás?`, 'es-ES', null, p); }));
    };
    dessiner(); if (window.speechSynthesis) { const f = () => { if (zone.isConnected) dessiner(); else speechSynthesis.removeEventListener('voiceschanged', f); }; speechSynthesis.addEventListener('voiceschanged', f); }
  };
})();
