// =====================================================================
//  Un thème de vocabulaire par lieu 3D, avec les mots nouveaux des scènes.
//  Un mot déjà présent ailleurs garde sa fiche : sa progression est commune.
// =====================================================================
(function () {
  const NOMS = {
    panaderia: ['🥖', 'En la panadería', 'À la boulangerie', 'At the bakery'], escuela: ['🏫', 'En la escuela', 'À l’école', 'At school'], banco: ['🏦', 'En el banco', 'À la banque', 'At the bank'],
    hospital: ['🏥', 'En el hospital', 'À l’hôpital', 'At the hospital'], avion: ['✈️', 'En el avión', 'Dans l’avion', 'On the plane'], aeropuerto: ['🧳', 'En el aeropuerto', 'À l’aéroport', 'At the airport'],
    cafe: ['☕', 'En el café', 'Au café', 'At the café'], mercado: ['🍊', 'En el mercado', 'Au marché', 'At the market'], hotel: ['🛎️', 'En el hotel', 'À l’hôtel', 'At the hotel'], tienda: ['🛍️', 'En la tienda', 'À la boutique', 'At the shop'],
    calle: ['⛲', 'En la plaza', 'Sur la place', 'In the square'], casa: ['🛋️', 'En casa', 'À la maison', 'At home'], oficina: ['💼', 'En la oficina', 'Au bureau', 'At the office'], farmacia: ['💊', 'En la farmacia', 'À la pharmacie', 'At the chemist’s'],
    restaurante: ['🥘', 'En el restaurante', 'Au restaurant', 'At the restaurant'], playa: ['🏖️', 'En la playa', 'À la plage', 'At the beach'], gimnasio: ['🏋️', 'En el gimnasio', 'À la salle de sport', 'At the gym'], estacion: ['🚆', 'En la estación', 'À la gare', 'At the station'],
  };
  const cle = (es) => es.toLowerCase().replace(/^(?:el\/la|el|la|los|las|un|una) /, ''), connus = new Map();
  window.VOCAB.forEach((th) => th.mots.forEach((m) => { if (!m.es.includes('/') && !connus.has(cle(m.es))) connus.set(cle(m.es), m.es); }));
  const ligne = (m) => [m.es, m.fr, m.en, m.em].join('|'), reste = [];
  Object.keys(NOMS).forEach((lieu) => {
    const neufs = [], [em, es, fr, en] = NOMS[lieu];
    window.SIMULATIONS.filter((s) => s.lieu3d === lieu && s.mots).forEach((s) => s.mots.forEach((m) => {
      const k = cle(m.es); if (connus.has(k)) m.es = connus.get(k); else { connus.set(k, m.es); neufs.push(m); }
    }));
    if (neufs.length < 4) reste.push(...neufs); else window.vocTheme('inmersion-' + lieu, em, 'A2', es, fr, en, neufs.map(ligne).join('\n'));
  });
  if (reste.length) window.vocTheme('inmersion-mas', '🎬', 'B1', 'Más palabras de las escenas', 'Autres mots des scènes 3D', 'More words from the 3D scenes', reste.map(ligne).join('\n'));
})();
