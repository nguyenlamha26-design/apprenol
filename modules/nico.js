// =====================================================================
//  Dessins du jeu, tout en SVG :
//   · M.nico(humeur, tenue)  : Ñico, l'ajolote mascotte. Humeurs : content,
//     joie, pense, triste, clin, surpris, dort. tenue = {tete, yeux, cou, peau}.
//   · M.perso(id, parle)     : la troupe des scènes (M.TROUPE).
//   · M.decor(id)            : décors des scènes.
//   · M.bulleNico(html, humeur) : Ñico et sa bulle, pour expliquer.
// =====================================================================
(function () {
  'use strict';
  const PEAUX = {
    rose: ['#ffb3c7', '#e8557f', '#ffe1e9'], azul: ['#9fd0ff', '#3b78d8', '#e0f0ff'], menta: ['#a5ecd0', '#0f9a7a', '#e2fbf1'],
    violeta: ['#cdb8ff', '#7a4fe0', '#efe7ff'], dorado: ['#ffdc7a', '#d98a00', '#fff4d1'],
  };
  const TETE = {
    sombrero: '<ellipse cx="100" cy="50" rx="68" ry="13" fill="#c98a2b"/><path d="M66 49q4-40 34-40t34 40z" fill="#e0a63f"/><path d="M67 42q33 10 66 0l1 8q-34 9-68 0z" fill="#d7263d"/><path d="M36 51q64 18 128 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="2 6"/>',
    boina: '<path d="M52 52q-8-32 46-34 58-2 54 26-2 10-16 8-44-10-84 0z" fill="#23182b"/><path d="M100 19l4-9" stroke="#b3262e" stroke-width="5" stroke-linecap="round"/>',
    corona: '<path d="M64 52l-6-34 22 16 20-26 20 26 22-16-6 34z" fill="#ffc93c" stroke="#d98a00" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="38" r="5" fill="#e0457b"/><circle cx="78" cy="42" r="4" fill="#0fa3a3"/><circle cx="122" cy="42" r="4" fill="#0fa3a3"/>',
    flor: '<g transform="translate(142 58)"><g fill="#d7263d"><circle r="9" cx="0" cy="-11"/><circle r="9" cx="11" cy="-3"/><circle r="9" cx="7" cy="10"/><circle r="9" cx="-7" cy="10"/><circle r="9" cx="-11" cy="-3"/></g><circle r="7" fill="#ffc93c"/></g>',
    gorra: '<path d="M60 54q0-36 40-36t40 36z" fill="#3b82f6"/><path d="M112 52q42-6 58 8-28 4-58 0z" fill="#1e5fc2"/><circle cx="100" cy="18" r="4" fill="#fff"/><text x="94" y="46" font-family="Georgia" font-weight="700" font-size="22" text-anchor="middle" fill="#fff">Ñ</text>',
    gorro: '<path d="M58 52q4-40 48-40 34 0 48 34-22-14-26 4z" fill="#d7263d"/><rect x="52" y="46" width="94" height="13" rx="6.5" fill="#fff"/><circle cx="156" cy="50" r="9" fill="#fff"/>',
  };
  const YEUX = {
    gafas: '<g fill="rgba(255,255,255,.35)" stroke="#23182b" stroke-width="4"><circle cx="70" cy="92" r="16"/><circle cx="130" cy="92" r="16"/><path d="M86 91q14-7 28 0" fill="none"/></g>',
    sol: '<g fill="#23182b"><path d="M50 82h40v9q0 15-19 15T50 91z"/><path d="M110 82h40v9q0 15-21 15t-19-15z"/><path d="M88 82h24v5H88z"/></g><path d="M57 87l8 0-6 8zM117 87l8 0-6 8z" fill="#fff" opacity=".5"/>',
  };
  const COU = {
    bufanda: '<path d="M58 138q42 18 84 0l2 14q-44 18-88 0z" fill="#e8553d"/><path d="M118 148l14 34 14-6-14-34z" fill="#e8553d"/><path d="M124 168l13-5M127 176l14-5" stroke="#ffd98a" stroke-width="3"/>',
    poncho: '<path d="M62 138h76l24 42q-62 18-124 0z" fill="#8b5cf6"/><path d="M52 156q48 14 96 0M44 170q56 14 112 0" fill="none" stroke="#ffc93c" stroke-width="5"/><path d="M48 163q52 14 104 0" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 6"/>',
    pajarita: '<path d="M100 146l-24-12v24zM100 146l24-12v24z" fill="#23182b"/><circle cx="100" cy="146" r="6" fill="#e8553d"/>',
  };
  const CAPE = '<path d="M60 134q40 14 80 0l28 56q-68 16-136 0z" fill="#d7263d"/>';
  const œil = (x, h) => {
    if (h === 'joie') return `<path d="M${x - 10} 95q10-15 20 0" fill="none" stroke="#23182b" stroke-width="5" stroke-linecap="round"/>`;
    if (h === 'dort' || (h === 'clin' && x > 100)) return `<path d="M${x - 10} 90q10 10 20 0" fill="none" stroke="#23182b" stroke-width="5" stroke-linecap="round"/>`;
    const r = h === 'surpris' ? 12 : 9.5, dx = h === 'pense' ? 3 : 0, dy = h === 'pense' ? -4 : h === 'triste' ? 2 : 0;
    return `<g class="nico-oeil"><circle cx="${x}" cy="92" r="${r}" fill="#23182b"/><circle cx="${x + 3 + dx}" cy="${88 + dy}" r="3.6" fill="#fff"/><circle cx="${x - 3 + dx}" cy="${95 + dy}" r="1.8" fill="#fff"/></g>${h === 'triste' ? `<path d="M${x - 10} ${x < 100 ? 80 : 74}l20 ${x < 100 ? -6 : 6}" stroke="#23182b" stroke-width="3.5" stroke-linecap="round"/>` : ''}`;
  };
  const BOUCHE = {
    content: '<path d="M80 108q20 17 40 0" fill="none" stroke="#23182b" stroke-width="4.5" stroke-linecap="round"/>',
    joie: '<path d="M76 106q24 6 48 0-4 26-24 26t-24-26z" fill="#8f1d3f"/><path d="M86 122q14-9 28 0-5 9-14 9t-14-9z" fill="#ff7d9c"/>',
    pense: '<path d="M88 114q10-5 22 0" fill="none" stroke="#23182b" stroke-width="4.5" stroke-linecap="round"/>',
    triste: '<path d="M84 118q16-12 32 0" fill="none" stroke="#23182b" stroke-width="4.5" stroke-linecap="round"/>',
    surpris: '<ellipse cx="100" cy="115" rx="8" ry="10" fill="#8f1d3f"/>',
    dort: '<path d="M90 112q10 6 20 0" fill="none" stroke="#23182b" stroke-width="4" stroke-linecap="round"/>',
  };
  M.TENUES = { tete: Object.keys(TETE), yeux: Object.keys(YEUX), cou: [...Object.keys(COU), 'capa'], peau: Object.keys(PEAUX) };
  M.nico = (h = 'content', tenue) => {
    const o = tenue || (M.prog && M.prog.tenue) || {};
    const [peau, fonce, clair] = PEAUX[o.peau] || PEAUX.rose;
    const branchie = (d) => `<path d="${d}" fill="none" stroke="${fonce}" stroke-width="22" stroke-dasharray="4 5" opacity=".75"/><path d="${d}" fill="none" stroke="${fonce}" stroke-width="9" stroke-linecap="round"/>`;
    const bras = h === 'joie'
      ? ['M62 152q-26-10-28-34', 'M138 152q26-10 28-34'] : h === 'pense' ? ['M62 156q-20 10-14 24', 'M138 156q14-6 -14-24'] : ['M62 154q-20 8-20 24', 'M138 154q20 8 20 24'];
    return `<svg class="nico nico-${h}" viewBox="0 0 200 200" role="img" aria-label="Ñico">
      <path d="M128 178q40 14 54-12 8 22-14 28-24 6-46-4z" fill="${fonce}" opacity=".8"/>
      ${o.cou === 'capa' ? CAPE : ''}
      <g class="nico-branchies">${branchie('M50 78Q34 48 12 46')}${branchie('M44 94Q22 86 6 94')}${branchie('M50 112Q34 126 18 138')}${branchie('M150 78Q166 48 188 46')}${branchie('M156 94Q178 86 194 94')}${branchie('M150 112Q166 126 182 138')}</g>
      <ellipse cx="100" cy="162" rx="43" ry="32" fill="${peau}"/><ellipse cx="100" cy="167" rx="26" ry="22" fill="${clair}"/>
      ${bras.map((d) => `<path d="${d}" fill="none" stroke="${peau}" stroke-width="15" stroke-linecap="round"/>`).join('')}
      <ellipse cx="80" cy="192" rx="14" ry="7" fill="${peau}"/><ellipse cx="120" cy="192" rx="14" ry="7" fill="${peau}"/>
      <path d="M100 44c44 0 64 24 64 52 0 30-26 44-64 44s-64-14-64-44c0-28 20-52 64-52z" fill="${peau}"/>
      <ellipse cx="54" cy="108" rx="10" ry="6.5" fill="${fonce}" opacity=".45"/><ellipse cx="146" cy="108" rx="10" ry="6.5" fill="${fonce}" opacity=".45"/>
      ${œil(70, h)}${œil(130, h)}${BOUCHE[h] || BOUCHE.content}
      ${COU[o.cou] || ''}${YEUX[o.yeux] || ''}${TETE[o.tete] || ''}
      ${h === 'dort' ? '<text x="160" y="40" font-family="Georgia" font-weight="700" font-size="26" fill="#8b5cf6">z</text>' : ''}</svg>`;
  };
  M.bulleNico = (html, humeur = 'content', cls = '') => `<div class="nico-bloc ${cls}"><div class="nico-petit">${M.nico(humeur)}</div><div class="nico-bulle">${html}</div></div>`;

  // -------------------------------------------------------------- la troupe
  // coupe : long, court, chignon, boucles, chauve, queue
  const T = M.TROUPE = {
    L: { nom: 'Lucía', voix: 'es-ES', g: 'f', edad: 'joven', peau: '#f0c19c', cheveux: '#3a2417', coupe: 'long', haut: '#e8553d' },
    M: { nom: 'Mateo', voix: 'es-MX', g: 'm', edad: 'joven', peau: '#c98d62', cheveux: '#1d1412', coupe: 'court', haut: '#0fa3a3' },
    C: { nom: 'Doña Carmen', voix: 'es-ES', g: 'f', edad: 'mayor', peau: '#eebd98', cheveux: '#d9d4de', coupe: 'chignon', haut: '#8b5cf6', lunettes: 1 },
    D: { nom: 'Diego', voix: 'es-AR', g: 'm', edad: 'adulto', peau: '#e8b48c', cheveux: '#6b3f1f', coupe: 'boucles', haut: '#3b82f6', barbe: 1 },
    V: { nom: 'Valeria', voix: 'es-CO', g: 'f', edad: 'adulto', peau: '#8a5636', cheveux: '#1b1010', coupe: 'boucles', haut: '#f2a516' },
    T: { nom: 'Tomás', voix: 'es-ES', g: 'm', edad: 'nino', peau: '#f2c6a4', cheveux: '#b5652b', coupe: 'court', haut: '#10a36f', petit: 1 },
    P: { nom: 'Don Pepe', voix: 'es-ES', g: 'm', edad: 'mayor', peau: '#e6ae88', cheveux: '#8d8792', coupe: 'chauve', haut: '#5b4a66', moustache: 1 },
    S: { nom: 'Sofía', voix: 'es-MX', g: 'f', edad: 'joven', peau: '#d69a70', cheveux: '#7a2130', coupe: 'queue', haut: '#e0457b', lunettes: 1 },
    N: { nom: 'Ñico', voix: 'es-MX', g: 'm', edad: 'nino', ton: 1.6 },
  };
  M.perso = (id) => {
    const p = T[id]; if (id === 'N') return M.nico('content');
    const c = p.cheveux;
    const arriere = { court: `<path d="M41 74q-4-48 40-48 42 0 38 48z" fill="${c}"/>`, long: `<path d="M34 84q0-62 46-62t46 62v62q-14 10-24 4V92H58v58q-12 6-24-4z" fill="${c}"/>`, queue: `<path d="M112 46q40 4 30 60-4 16-14 18 4-36-20-52z" fill="${c}"/>`, chignon: `<circle cx="80" cy="18" r="17" fill="${c}"/>`, boucles: `<g fill="${c}"><circle cx="42" cy="62" r="20"/><circle cx="118" cy="62" r="20"/><circle cx="54" cy="36" r="20"/><circle cx="106" cy="36" r="20"/><circle cx="80" cy="28" r="21"/><circle cx="38" cy="84" r="14"/><circle cx="122" cy="84" r="14"/></g>` }[p.coupe] || '';
    const avant = { chauve: `<path d="M42 78q-4-12 2-20M118 78q4-12-2-20" stroke="${c}" stroke-width="10" stroke-linecap="round" fill="none"/>`, court: `<path d="M41 72q-4-46 40-46 42 0 39 46-6-18-18-22-26 8-46-2-12 6-15 24z" fill="${c}"/>`, boucles: `<path d="M44 66q6-30 36-30t36 30q-14-14-36-12t-36 12z" fill="${c}"/>` }[p.coupe]
      || `<path d="M42 76q-2-44 38-44t38 44q-8-24-30-28-26 18-46 28z" fill="${c}"/>`;
    return `<svg class="perso ${p.petit ? 'perso-petit' : ''}" viewBox="0 0 160 220" role="img" aria-label="${p.nom}">
      ${arriere}<path d="M12 220q0-62 50-68h36q50 6 50 68z" fill="${p.haut}"/><path d="M62 128h36v26q-18 16-36 0z" fill="${p.peau}"/><path d="M62 138q18 14 36 0v6q-18 12-36 0z" fill="#000" opacity=".1"/>
      <ellipse cx="80" cy="86" rx="39" ry="46" fill="${p.peau}"/><circle cx="41" cy="90" r="7" fill="${p.peau}"/><circle cx="119" cy="90" r="7" fill="${p.peau}"/>
      ${p.barbe ? `<path d="M43 94q2 40 37 40t37-40q-4 18-18 17-19-6-38 0-14 1-18-17z" fill="${c}"/>` : ''}
      ${avant}<g class="perso-yeux" fill="#23182b"><circle cx="65" cy="86" r="4.6"/><circle cx="95" cy="86" r="4.6"/></g>
      <path d="M57 74q8-5 15 0M88 74q8-5 15 0" fill="none" stroke="${p.coupe === 'chauve' || p.coupe === 'chignon' ? '#8d8792' : c}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M80 90q5 9-2 10" fill="none" stroke="#000" opacity=".25" stroke-width="2.6" stroke-linecap="round"/>
      ${p.lunettes ? '<g fill="rgba(255,255,255,.25)" stroke="#23182b" stroke-width="3"><circle cx="65" cy="87" r="12"/><circle cx="95" cy="87" r="12"/><path d="M77 86h6" fill="none"/></g>' : ''}
      <g class="perso-bouche"><path class="ferme" d="M69 110q11 9 22 0" fill="none" stroke="#7a2130" stroke-width="3.6" stroke-linecap="round"/><ellipse class="ouvre" cx="80" cy="112" rx="8" ry="6.5" fill="#7a2130"/></g>
      ${p.moustache ? `<path d="M60 107q10-11 20-3 10-8 20 3-10 4-20-1-10 5-20 1z" fill="${c}"/>` : ''}
      <circle cx="54" cy="103" r="6" fill="#e0457b" opacity=".2"/><circle cx="106" cy="103" r="6" fill="#e0457b" opacity=".2"/></svg>`;
  };

  // -------------------------------------------------------------- les décors
  const rect = (x, y, w, h, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  const rond = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const mur = (a, b) => rect(0, 0, 800, 450, a) + rect(0, 330, 800, 120, b);
  const fen = (x, y, ciel = '#bfe6ff') => rect(x, y, 130, 150, '#fff', 8) + rect(x + 9, y + 9, 52, 132, ciel) + rect(x + 69, y + 9, 52, 132, ciel);
  const plante = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0q-34-40-18-76 20 30 18 76zM0 0q34-40 20-84-24 34-20 84zM0 0q-4-60 4-100 10 50-4 100z" fill="#2f9e6e"/><path d="M-24 0h48l-7 46h-34z" fill="#c8623c"/></g>`;
  const immeuble = (x, y, w, f) => rect(x, y, w, 330 - y, f) + Array.from({ length: Math.floor((310 - y) / 56) * 2 }, (_, i) => rect(x + 16 + (i % 2) * (w / 2), y + 20 + Math.floor(i / 2) * 56, w / 2 - 32, 32, '#fff3cf', 3)).join('');
  const arbre = (x, y) => rect(x - 8, y - 60, 16, 70, '#8a5a35', 4) + rond(x, y - 92, 46, '#3fae7c') + rond(x - 32, y - 70, 32, '#35a072') + rond(x + 32, y - 70, 32, '#4bbd8a');
  const etageres = (x, y, cols) => [0, 1, 2].map((i) => rect(x, y + i * 72 + 52, 230, 8, '#8a5a35') + cols.map((c, k) => rect(x + 10 + k * 36, y + i * 72 + 52 - 26 - ((k * 7 + i * 5) % 18), 26, 26 + ((k * 7 + i * 5) % 18), cols[(k + i) % cols.length], 4)).join('')).join('');
  const VIF = ['#e8553d', '#f2a516', '#0fa3a3', '#8b5cf6', '#e0457b', '#10a36f'];
  const DECORS = {
    cafe: () => mur('#ffe3c2', '#c78a57') + etageres(40, 40, VIF) + fen(560, 60) + rect(0, 300, 800, 40, '#8a5a35') + rect(330, 40, 160, 70, '#23182b', 10) + '<text x="410" y="86" text-anchor="middle" font-family="Georgia" font-size="32" font-weight="700" fill="#ffd98a">Café Ñ</text>',
    casa: () => mur('#d8ecff', '#b98a63') + fen(90, 60) + rect(520, 200, 240, 110, '#e0457b', 26) + rect(505, 240, 270, 90, '#c93468', 22) + rect(300, 70, 110, 80, '#f2a516', 6) + rect(310, 80, 90, 60, '#fff6df') + plante(460, 320),
    cocina: () => mur('#fff1c9', '#d2a679') + rect(0, 60, 270, 90, '#0fa3a3', 6) + rect(134, 66, 4, 78, '#fff') + rect(0, 250, 800, 90, '#fff', 4) + rect(0, 244, 800, 14, '#8a5a35') + fen(370, 50) + rect(600, 180, 120, 66, '#23182b', 8) + rond(660, 172, 24, '#c0c6cf') + rect(560, 40, 180, 60, '#0fa3a3', 6),
    calle: () => rect(0, 0, 800, 330, '#aee0ff') + immeuble(20, 70, 150, '#f29f7a') + immeuble(190, 120, 130, '#ffd57e') + immeuble(480, 90, 150, '#9fd8c8') + immeuble(650, 50, 140, '#d9b8f0') + rect(0, 330, 800, 120, '#9a93a3') + [40, 200, 360, 520, 680].map((x) => rect(x, 384, 90, 10, '#fff')).join(''),
    parque: () => rect(0, 0, 800, 300, '#bfeaff') + rond(680, 80, 40, '#ffd257') + rect(0, 290, 800, 160, '#7fd19b') + arbre(110, 310) + arbre(420, 296) + arbre(700, 312) + rect(250, 330, 150, 12, '#8a5a35', 4) + rect(250, 304, 150, 12, '#8a5a35', 4),
    clase: () => mur('#eaf5e4', '#c79b6d') + rect(220, 50, 360, 180, '#2c6b53', 8) + '<text x="400" y="150" text-anchor="middle" font-family="Georgia" font-size="44" fill="#f4fff8">A B C … Ñ</text>' + rect(40, 70, 120, 150, '#fff', 6) + rond(100, 145, 44, '#7fc4f0') + etageres(610, 60, VIF.slice(0, 4)),
    playa: () => rect(0, 0, 800, 220, '#9fe0ff') + rond(130, 80, 42, '#ffe07a') + rect(0, 200, 800, 110, '#2aa9c9') + '<path d="M0 290q100-26 200 0t200 0 200 0 200 0v160H0z" fill="#ffe2a8"/><path d="M620 300l-6-150q-70 10-84 54 90-30 180 0-14-46-90-54z" fill="#e8553d"/>',
    tienda: () => mur('#ffe9f0', '#b78b8f') + etageres(30, 60, VIF) + etageres(290, 60, ['#ffc93c', '#e8553d', '#10a36f', '#3b82f6', '#e0457b', '#8b5cf6']) + etageres(550, 60, VIF.slice().reverse()),
    oficina: () => mur('#e3e8f4', '#8f94a8') + fen(60, 50) + fen(210, 50) + rect(480, 60, 240, 130, '#fff', 8) + '<path d="M500 170l50-40 44 20 60-60 46 24" fill="none" stroke="#e8553d" stroke-width="7"/>' + rect(420, 270, 380, 16, '#8a5a35') + plante(400, 320),
    estacion: () => rect(0, 0, 800, 450, '#cfd9ea') + rect(0, 330, 800, 120, '#77708a') + rect(120, 120, 560, 190, '#0fa3a3', 26) + [150, 260, 370, 480].map((x) => rect(x, 150, 90, 70, '#e6fbff', 10)).join('') + rect(590, 150, 70, 150, '#0b7f7f', 8) + rect(120, 250, 560, 12, '#ffc93c') + rond(400, 60, 34, '#fff') + '<path d="M400 60V38M400 60l14 8" stroke="#23182b" stroke-width="5" stroke-linecap="round"/>',
    hospital: () => mur('#e8fbf8', '#a9cdc8') + rect(80, 60, 110, 110, '#fff', 14) + '<path d="M135 80v70M100 115h70" stroke="#e8553d" stroke-width="20"/>' + rect(470, 230, 290, 60, '#fff', 12) + rect(470, 280, 290, 26, '#7fc4c4', 8) + fen(300, 50),
    noche: () => rect(0, 0, 800, 450, '#241a45') + rond(650, 90, 44, '#fff3c4') + rond(632, 78, 38, '#241a45') + [[80, 60], [190, 120], [300, 50], [420, 110], [520, 60], [730, 190], [120, 190]].map(([x, y]) => rond(x, y, 3.5, '#fff')).join('') + immeuble(30, 190, 140, '#3a2b66') + immeuble(210, 150, 120, '#46347a') + immeuble(460, 200, 150, '#3a2b66') + rect(0, 330, 800, 120, '#17102e'),
    fiesta: () => mur('#5b2a86', '#3c1a5c') + '<path d="M0 40q100 60 200 0t200 0 200 0 200 0" fill="none" stroke="#fff" stroke-width="3"/>' + Array.from({ length: 13 }, (_, i) => `<path d="M${20 + i * 62} ${52 + (i % 3) * 8}h36l-18 40z" fill="${VIF[i % 6]}"/>`).join('') + rond(110, 210, 30, '#e8553d') + rond(690, 190, 34, '#f2a516') + rond(630, 240, 26, '#0fa3a3'),
    museo: () => mur('#f1e6da', '#9c7a5b') + rect(70, 60, 180, 170, '#d9a441', 4) + rect(84, 74, 152, 142, '#2f6f8f') + rond(160, 150, 38, '#ffd98a') + rect(320, 80, 150, 130, '#d9a441', 4) + rect(332, 92, 126, 106, '#e8553d') + rect(550, 50, 170, 190, '#d9a441', 4) + rect(564, 64, 142, 162, '#cbe7d4') + '<path d="M580 210l50-90 40 60 20-30 14 60z" fill="#3fae7c"/>',
  };
  M.DECORS = Object.keys(DECORS);
  M.decor = (id) => `<svg class="decor-svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(DECORS[id] || DECORS.calle)()}</svg>`;
})();
