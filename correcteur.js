// =====================================================================
//  Correcteur d'espagnol hors ligne : CORRECTEUR.verifier(texte) rend la
//  liste des fautes trouvées, triées par position :
//    { deb, fin, mot, sug: 'correction' | '', cat, sur: bool, expl: {fr, en} }
//  Il s'appuie sur le vocabulaire du site, le conjugueur et des règles
//  visant les fautes courantes des francophones et des anglophones.
//  Il préfère se taire que d'accuser à tort : il ne voit pas tout.
//  sur = false : simple point à vérifier (mot inconnu du site…).
// =====================================================================
(function () {
  'use strict';
  const nu = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  const maj = (m, s) => (/^\p{Lu}/u.test(m) ? s.charAt(0).toUpperCase() + s.slice(1) : s);
  const AV = '(?<![\\p{L}\\d])', AP = '(?![\\p{L}\\d])';

  // ------------------------------------------------------------ règles fixes
  // r(motif, remplacement, catégorie, fr, en) : $1… = groupes ; une fonction peut rendre null (pas de faute).
  const REGLES = [];
  const r = (motif, rep, cat, fr, en) => REGLES.push({ re: new RegExp(AV + '(?:' + motif + ')' + AP, 'giu'), rep, cat, expl: { fr, en } });
  const INF = '\\p{L}{2,}(?:ar|er|ir|ír)(?:me|te|se|lo|la|le|nos|los|las|les)?';
  const MOIS = 'enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre';
  const JOURS = 'lunes|martes|miércoles|jueves|viernes|sábado|domingo';
  const FAM = 'madre|padre|hermano|hermana|hijo|hija|abuelo|abuela|tío|tía|primo|prima|amigo|amiga|novio|novia|marido|mujer|jefe|jefa|vecino|vecina|profesor|profesora|padres|hermanos|hermanas|hijos|abuelos|tíos|primos|primas|amigos|amigas|vecinos';
  const pasInf = /^(?:ayer|mujer|lugar|hogar|bar|mar|azúcar|taller|alquiler|par|cáncer|primer|tercer|placer|poder|deber|ser)$/i;

  const pasInfinitif = (x) => pasInf.test(x) || NOMS.has(x.toLowerCase()) || !existe(base(x));
  const siInf = (g, avec) => (m) => (pasInfinitif(m[g]) ? null : avec(m));

  // Contractions, y → e, o → u
  r('a el', (m) => (/El$/.test(m[0]) ? null : maj(m[0], 'al')), 'forme', '« a + el » se contracte toujours en « al ».', '“a + el” always contracts to “al”.');
  r('de el', (m) => (/El$/.test(m[0]) ? null : maj(m[0], 'del')), 'forme', '« de + el » se contracte toujours en « del ».', '“de + el” always contracts to “del”.');
  r('y (h?[ií](?![eaoé])\\p{L}*)', (m) => 'e ' + m[1], 'forme', '« y » devient « e » devant le son [i].', '“y” becomes “e” before an [i] sound.');
  r('o (h?[oó]\\p{L}+)', (m) => 'u ' + m[1], 'forme', '« o » devient « u » devant le son [o].', '“o” becomes “u” before an [o] sound.');
  r('(?:un|una|unos|unas) (otr[oa]s?)', (m) => maj(m[0], m[1]), 'grammaire', 'Pas d’article indéfini devant « otro ».', 'No indefinite article before “otro”.');
  // Muy / mucho, comparatifs
  r('es muy (calor|frío)', 'hace mucho $1', 'grammaire', 'Météo : « hace mucho calor ».', 'Weather: “hace mucho calor”.');
  r('muy mucho', 'mucho', 'grammaire', '« muy » ne se met pas devant « mucho » (on dit « muchísimo »).', '“muy” cannot go before “mucho” (say “muchísimo”).');
  r('muy (mejor|peor|mayor|menor|más|menos)', 'mucho $1', 'grammaire', 'Devant un comparatif, on emploie « mucho ».', 'Before a comparative, use “mucho”.');
  r('muy (hambre|sed|suerte|prisa|gente|agua|lluvia|vergüenza)', 'mucha $1', 'grammaire', 'Devant un nom, on emploie « mucho / mucha ».', 'Before a noun, use “mucho / mucha”.');
  r('muy (calor|miedo|sueño|dinero|tiempo|trabajo|ruido|viento)', 'mucho $1', 'grammaire', 'Devant un nom, on emploie « mucho / mucha ».', 'Before a noun, use “mucho / mucha”.');
  r('mucho (grande|bonito|bonita|importante|interesante|difícil|fácil|feliz|contento|contenta|cansado|cansada|simpático|simpática|guapo|guapa|caro|cara|pequeño|pequeña|inteligente|divertido|divertida|feo|fea)', 'muy $1', 'grammaire', 'Devant un adjectif, on emploie « muy ».', 'Before an adjective, use “muy”.');
  r('más (?:bueno|buena|mejor|bien(?= que))', 'mejor', 'grammaire', 'Le comparatif de « bueno / bien » est « mejor ».', 'The comparative of “bueno / bien” is “mejor”.');
  r('más (?:malo|mala|mal|peor)', 'peor', 'grammaire', 'Le comparatif de « malo / mal » est « peor ».', 'The comparative of “malo / mal” is “peor”.');
  r('tan (gente|agua|trabajo|dinero|tiempo|gusto|calor|frío|miedo|hambre|cosas|personas|problemas|libros|amigos)', (m) => ({ gente: 'tanta', agua: 'tanta', hambre: 'tanta', cosas: 'tantas', personas: 'tantas', problemas: 'tantos', libros: 'tantos', amigos: 'tantos' }[m[1].toLowerCase()] || 'tanto') + ' ' + m[1], 'grammaire', '« tan » va avec un adjectif ; devant un nom : « tanto, tanta… ».', '“tan” goes with an adjective; before a noun use “tanto, tanta…”.');
  r('(más|menos) (joven|viejo|vieja|alto|alta|bajo|baja|caro|cara|barato|barata|rápido|rápida|inteligente|bonito|bonita|difícil|fácil|importante|interesante|simpático|simpática|tranquilo|tranquila) de (yo|mí|tú|ti|él|ella|nosotros|ellos|ellas|mi hermano|mi hermana)', (m) => `${m[1]} ${m[2]} que ${{ mí: 'yo', ti: 'tú' }[m[3].toLowerCase()] || m[3]}`, 'grammaire', 'Le comparatif se construit avec « que ».', 'Comparatives are built with “que”.');
  r('(es|son) (muy )?(content[oa]s?|enfadad[oa]s?)', (m) => (m[1].toLowerCase() === 'es' ? 'está ' : 'están ') + (m[2] || '') + m[3], 'grammaire', 'Un état passager se dit avec « estar ».', 'A temporary state takes “estar”.');
  // Avoir / être : âge, sensations, météo
  r('(soy|eres|es|somos|son|estoy|está) ((?:\\d+|\\p{L}+) )a[nñ]os(?! (?:de|que|muy|m[áa]s|desde))', (m) => ({ soy: 'tengo', eres: 'tienes', es: 'tiene', somos: 'tenemos', son: 'tienen', estoy: 'tengo', está: 'tiene' }[m[1].toLowerCase()]) + ' ' + m[2] + 'años', 'grammaire', 'L’âge se dit avec « tener ».', 'Age is expressed with “tener”.');
  r('(soy|estoy|es|está|somos|estamos) (hambre|sed|sueño|miedo|prisa|calor|frío)', (m) => { const v = m[1].toLowerCase(); if (/^está?s?$/.test(v) || v === 'es') return v === 'es' && /frío|calor/i.test(m[2]) ? 'hace ' + m[2] : null; return (/mos$/.test(v) ? 'tenemos ' : 'tengo ') + m[2]; }, 'grammaire', 'Sensations : « tener hambre, frío… ». Météo : « hace frío, calor ».', 'Sensations: “tener hambre, frío…”. Weather: “hace frío, calor”.');
  r('(soy|eres|somos) (cansad[oa]s?|enferm[oa]s?|content[oa]s?|enfadad[oa]s?|ocupad[oa]s?|preocupad[oa]s?|sentad[oa]s?|nervios[oa]s? hoy)', (m) => ({ soy: 'estoy', eres: 'estás', somos: 'estamos' }[m[1].toLowerCase()]) + ' ' + m[2], 'grammaire', 'Un état passager se dit avec « estar ».', 'A temporary state takes “estar”.');
  r('(soy|eres|somos) en', (m) => ({ soy: 'estoy', eres: 'estás', somos: 'estamos' }[m[1].toLowerCase()]) + ' en', 'grammaire', 'Le lieu où l’on se trouve se dit avec « estar ».', 'Location takes “estar”.');
  r('(estoy|estás|estamos) (médic[oa]|profesora?|estudiantes?|ingenier[oa]|abogad[oa]|enfermer[oa]|cociner[oa]|frances(?:a|es)?|francés|español(?:a|es)?|inglés|inglesa|american[oa]|belga|suiz[oa]|canadiense)', (m) => ({ estoy: 'soy', estás: 'eres', estamos: 'somos' }[m[1].toLowerCase()]) + ' ' + m[2], 'grammaire', 'Le métier et la nationalité se disent avec « ser ».', 'Jobs and nationalities take “ser”.');
  r('(soy|eres|es) (?:un|una) (médico|médica|profesor|profesora|estudiante|ingeniero|ingeniera|abogado|abogada|enfermero|enfermera|cocinero|cocinera)(?=\\s*(?:[.,;!?]|$|y |pero |en ))', '$1 $2', 'grammaire', 'Pas d’article devant un métier sans adjectif.', 'No article before a job without an adjective.');
  r('(estoy|estás|está|estamos|están) (' + INF + ')', (m) => { if (pasInfinitif(m[2])) return null; const g = gerondif(m[2]); return g && m[1] + ' ' + g; }, 'verbe', 'L’action en cours : « estar + gérondif ».', 'Ongoing action: “estar + gerund”.');
  r('(sigo|sigues|sigue|seguimos|siguen) (' + INF + ')', (m) => { const g = pasInfinitif(m[2]) ? null : gerondif(m[2]); return g && m[1] + ' ' + g; }, 'verbe', '« seguir » est suivi du gérondif.', '“seguir” is followed by the gerund.');
  r('(quiero|quieres|quiere|queremos|quieren|puedo|puedes|puede|podemos|pueden|debo|debes|debe) (\\p{L}+(?:ando|iendo))', (m) => { const i = infinitifDe(m[2]); return i && m[1] + ' ' + i; }, 'verbe', 'Après « querer, poder, deber » : l’infinitif.', 'After “querer, poder, deber”: the infinitive.');
  // Il y a, heures, dates
  r('(?:habían|hubieron|habrán|habían) (much[oa]s|poc[oa]s|vari[oa]s|algun[oa]s|un[oa]s|dos|tres|cuatro|cinco)', (m) => ({ habían: 'había', hubieron: 'hubo', habrán: 'habrá' }[m[0].split(' ')[0].toLowerCase()]) + ' ' + m[1], 'verbe', '« Il y a » reste au singulier : había, hubo, habrá.', '“There is/are” stays singular: había, hubo, habrá.');
  r('es las (dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|\\d+)', 'son las $1', 'verbe', 'L’heure est au pluriel : « son las… » (sauf « es la una »).', 'Time is plural: “son las…” (except “es la una”).');
  r('son la una', 'es la una', 'verbe', '« Es la una » est au singulier.', '“Es la una” is singular.');
  r('en (?:el )?(' + JOURS + ')', 'el $1', 'préposition', 'Le jour s’emploie avec « el », sans « en ».', 'Days take “el”, without “en”.');
  r('(\\d{1,2}) (' + MOIS + ')', '$1 de $2', 'préposition', 'La date se dit avec « de » : el 3 de mayo.', 'Dates take “de”: el 3 de mayo.');
  r('(a las \\p{L}+) (?:en|por) la (mañana|tarde|noche)', '$1 de la $2', 'préposition', 'Après une heure précise : « de la mañana ».', 'After an exact time: “de la mañana”.');
  // Prépositions des verbes
  r('(voy|vas|va|vamos|vais|van|fui|fue|fuimos|fueron|ir|llego|llegas|llega|llegamos|llegan|llegué|llegó|llegaron|llegar|viajo|viajé|viajar) en (?!coche|tren|avión|autobús|bus|metro|bici|bicicleta|moto|barco|taxi|taxis|pie|un|una|dos|tres|su|mi|tu|el|la|los|las|busca|serio|grupo|familia|pareja|silencio|\\d|' + MOIS + '|verano|invierno|otoño|primavera|torno|contra|realidad|línea|ascensor|patinete|coches|general|cuanto|paz|vez|seguida|primera|segunda|clase|buena|medio|media|zapatillas|camiseta|común|aumento|dirección|\\p{L}*[oa]s )(\\p{L}+)', '$1 a $2', 'préposition', 'Le mouvement vers un lieu se dit avec « a ».', 'Movement towards a place takes “a”.');
  r('(voy|vas|vamos|vais|van) (' + INF + ')', (m) => (pasInfinitif(m[2]) ? null : `${m[1]} a ${m[2]}`), 'préposition', 'Futur proche : « ir + a + infinitif ».', 'Near future: “ir + a + infinitive”.');
  r('(voy|vas|va|vamos|van) (?:de) (' + INF + ')', (m) => (pasInfinitif(m[2]) ? null : `${m[1]} a ${m[2]}`), 'préposition', 'Futur proche : « ir + a + infinitif ».', 'Near future: “ir + a + infinitive”.');
  r('(empiezo|empiezas|empieza|empezamos|empiezan|empecé|empezó|aprendo|aprendí|aprendió|aprender|empezar) (' + INF + ')', (m) => (pasInfinitif(m[2]) ? null : `${m[1]} a ${m[2]}`), 'préposition', 'Ce verbe demande « a » devant l’infinitif.', 'This verb needs “a” before an infinitive.');
  r('(quiero|quieres|quiere|queremos|puedo|puedes|puede|podemos|debo|necesito|prefiero|espero|decidí|decidimos|decidió) (?:de|a) (' + INF + ')', (m) => (pasInfinitif(m[2]) || m[2] === 'partir' ? null : `${m[1]} ${m[2]}`), 'préposition', 'Ce verbe est suivi directement de l’infinitif.', 'This verb takes the infinitive directly.');
  r('(tengo|tienes|tiene|tenemos|tienen|tuve|tenía) de (' + INF + ')', siInf(2, (m) => `${m[1]} que ${m[2]}`), 'préposition', 'L’obligation : « tener que + infinitif ».', 'Obligation: “tener que + infinitive”.');
  r('(tengo|tienes|tiene|tenemos|tienen) (' + INF + ')', (m) => (pasInfinitif(m[2]) ? null : `${m[1]} que ${m[2]}`), 'préposition', 'L’obligation : « tener que + infinitif ».', 'Obligation: “tener que + infinitive”.');
  r('(hay) (?:de|a) (' + INF + ')', siInf(2, (m) => `${m[1]} que ${m[2]}`), 'préposition', '« Il faut » : « hay que + infinitif ».', '“One must”: “hay que + infinitive”.');
  r('(dej[éoó]|deja|dejas|dejamos|dejar|dejaron) a (' + INF + ')', siInf(2, (m) => `${m[1]} de ${m[2]}`), 'préposition', 'Arrêter de : « dejar de ».', 'To stop doing: “dejar de”.');
  r('(acabo|acabas|acaba|acabamos|acaban) (' + INF + ')', siInf(2, (m) => `${m[1]} de ${m[2]}`), 'préposition', 'Venir de : « acabar de + infinitif ».', 'To have just done: “acabar de + infinitive”.');
  r('(sueño|sueñas|sueña|soñamos|sueñan|soñé|soñaba|soñar) (?:de|a)(?= (?!la noche|día)\\p{L})', '$1 con', 'préposition', 'Rêver de : « soñar con ».', 'To dream of: “soñar con”.');
  r('(pienso|piensas|piensa|pensamos|piensan|pensar|pensaba) (?:de|a) (ti|mí|él|ella|ellos|vosotros|ustedes|mi|mis|tu|tus|su|sus)', '$1 en $2', 'préposition', 'Penser à : « pensar en ».', 'To think about: “pensar en”.');
  r('(depende|dependen|depender|dependía) (?:en|sobre)', '$1 de', 'préposition', 'Dépendre de : « depender de ».', 'To depend on: “depender de”.');
  r('(insisto|insiste|insistió|insistir|confío|confía|confiar|confiamos) de', '$1 en', 'préposition', 'On dit « insistir en », « confiar en ».', 'Say “insistir en”, “confiar en”.');
  r('(consiste|consisten) (?:de|a)', '$1 en', 'préposition', 'On dit « consistir en ».', 'Say “consistir en”.');
  r('(importante|necesario|posible|imposible|obligatorio|prohibido|mejor) de (' + INF + ')', (m, t) => (/(?:es|fue|era|está|sería) (?:\p{L}+ )?$/iu.test(t.slice(0, m.index)) && !pasInfinitif(m[2]) ? `${m[1]} ${m[2]}` : null), 'préposition', 'Pas de « de » : « es importante hacer ».', 'No “de”: “es importante hacer”.');
  r('(gracias) para', '$1 por', 'préposition', 'On remercie « por » quelque chose.', 'You thank “por” something.');
  r('para ejemplo', 'por ejemplo', 'préposition', 'On dit « por ejemplo ».', 'Say “por ejemplo”.');
  r('(estudio|trabajo|ahorro) por (ser|poder|comprar|tener|viajar|hacer)', '$1 para $2', 'préposition', 'Le but se dit avec « para ».', 'Purpose takes “para”.');
  r('(antes|después) (' + INF + ')', (m) => (pasInfinitif(m[2]) ? null : `${m[1]} de ${m[2]}`), 'préposition', '« antes de / después de » + infinitif.', '“antes de / después de” + infinitive.');
  r('antes que (' + INF + ')', (m, t) => (pasInfinitif(m[1]) || /prefer|prefier/i.test(t.slice(Math.max(0, m.index - 80), m.index)) ? null : `antes de ${m[1]}`), 'préposition', '« antes de » + infinitif.', '“antes de” + infinitive.');
  r('a pesar que', 'a pesar de que', 'préposition', 'On dit « a pesar de (que) ».', 'Say “a pesar de (que)”.');
  r('(al lado|cerca|lejos|delante|detrás|encima|debajo|dentro|enfrente) (el|la|los|las|mi|mis|tu|tus|su|un|una)', (m, t) => (/(?:de|del|más|muy|tan|al|hacia|por) $/i.test(t.slice(0, m.index)) && !/^al/i.test(m[1]) ? null : `${m[1]} ${m[2].toLowerCase() === 'el' ? 'del' : 'de ' + m[2]}`), 'préposition', 'Ces locutions demandent « de ».', 'These expressions need “de”.');
  r('(veo|ves|vemos|visito|visita|visitamos|visité|visitar|conozco|conoces|conocí|llamo|llamé|llamar|ayudo|ayudé|ayudar|invito|invité|invitar|espero|busco|quiero|amo) (mi|mis|tu|tus|su|sus) (' + FAM + ')', '$1 a $2 $3', 'préposition', 'Le complément de personne est introduit par « a ».', 'A personal object takes “a”.');
  // Gustar et compagnie
  r('yo (?:me )?gust[oa]', () => 'me gusta', 'verbe', '« J’aime » se dit « me gusta » : la chose aimée est le sujet.', '“I like” is “me gusta”: the thing liked is the subject.');
  r('me gusto(?= (?:el|la|los|las|mucho|' + INF + '))', 'me gusta', 'verbe', '« me gusta » (présent) ou « me gustó » (passé).', '“me gusta” (present) or “me gustó” (past).');
  r('(me|te|le|nos|os|les) (gusta|encanta|interesa|duele) (mucho |bastante |más )?(los|las|mis|tus|sus|estos|estas)', (m) => `${m[1]} ${{ gusta: 'gustan', encanta: 'encantan', interesa: 'interesan', duele: 'duelen' }[m[2].toLowerCase()]} ${m[3] || ''}${m[4]}`, 'verbe', 'Le verbe s’accorde avec ce qui suit : pluriel.', 'The verb agrees with what follows: plural.');
  r('(me|te|le|nos|os|les) (gustan|encantan) (' + INF + ')', (m) => (pasInfinitif(m[3]) ? null : `${m[1]} ${m[2].slice(0, -1)} ${m[3]}`), 'verbe', 'Devant un infinitif : singulier.', 'Before an infinitive: singular.');
  r('(a mí|a mi madre|a mi padre|a ti) (gustan?|encantan?|duelen?)', (m) => `${m[1]} ${{ 'a mí': 'me', 'a ti': 'te' }[m[1].toLowerCase()] || 'le'} ${m[2]}`, 'verbe', 'Il manque le pronom : « a mí me gusta ».', 'The pronoun is missing: “a mí me gusta”.');
  r('me (duelen?) (?:mi|mis) (\\p{L}+)', (m) => { const g = genre(m[2]); return g && `me ${m[1]} ${g === 'm' ? 'el' : g === 'f' ? 'la' : g === 'mp' ? 'los' : 'las'} ${m[2]}`; }, 'grammaire', 'Le corps se dit avec l’article : « me duele la cabeza ».', 'Body parts take the article: “me duele la cabeza”.');
  r('(el|la|los|las) (mi|mis|tu|tus|su|sus)(?= \\p{L})', (m) => maj(m[0], m[2]), 'grammaire', 'Pas d’article devant un possessif.', 'No article before a possessive.');
  // Négation, relatifs, conjonctions
  r('(nadie|nunca|nada) no', '$1', 'grammaire', 'Placé avant le verbe, ce mot suffit : pas de « no ».', 'Before the verb this word is enough: no “no”.');
  r('no es (\\p{L}+(?: \\p{L}+)?), pero (un|una|el|la|mi|tu|su)', 'no es $1, sino $2', 'grammaire', 'Pour corriger une idée niée : « sino ».', 'To correct a denied idea: “sino”.');
  r('(con|para) que (hablé|hablo|vivo|trabajo|salgo)', '$1 quien $2', 'grammaire', 'Pour une personne, après une préposition : « quien ».', 'For a person, after a preposition: “quien”.');
  r('(tengo|tienes|tiene|hay|conozco) ninguno (\\p{L}+)', '$1 ningún $2', 'forme', '« ninguno » devient « ningún » devant un nom masculin.', '“ninguno” becomes “ningún” before a masculine noun.');
  r('(uno|bueno|malo|primero|tercero|alguno|ninguno) (libro|amigo|día|año|hombre|perro|gato|coche|momento|problema|trabajo|piso|viaje|chico|profesor|restaurante|hotel|tiempo|plato)', (m) => ({ uno: 'un', bueno: 'buen', malo: 'mal', primero: 'primer', tercero: 'tercer', alguno: 'algún', ninguno: 'ningún' }[m[1].toLowerCase()]) + ' ' + m[2], 'forme', 'Ce mot perd son « -o » devant un nom masculin singulier.', 'This word drops its “-o” before a masculine singular noun.');
  r('(un|una) grande (\\p{L}+)', '$1 gran $2', 'forme', '« grande » devient « gran » devant un nom singulier.', '“grande” becomes “gran” before a singular noun.');
  r('(le|les) (lo|la|los|las)(?= \\p{L}+(?:o|a|e|é|ó|í|as|es|an|en|aron|ieron|amos|emos|imos)' + AP + ')', 'se $2', 'grammaire', 'Devant lo, la, los, las : « le » devient « se ».', 'Before lo, la, los, las, “le” becomes “se”.');
  r('desde (\\p{L}+|\\d+) (meses|años|días|semanas|horas)', (m) => (/^(?:los|las|esos|estos|aquellos|hace|hacía|mis)$/i.test(m[1]) ? null : `desde hace ${m[1]} ${m[2]}`), 'préposition', 'Depuis + durée : « desde hace ».', 'For + a length of time: “desde hace”.');
  r('no me gusta(n?) (.{2,30}) también', 'no me gusta$1 $2 tampoco', 'grammaire', '« non plus » se dit « tampoco ».', '“neither” is “tampoco”.');
  // Temps
  r('se (me|te|le|nos|os|les) (\\p{L}+(?:ió|ó)) (las|los|unas|unos|mis|tus|sus) (\\p{L}+)', (m) => { const a = analyses(m[2].toLowerCase()).find((z) => z.temps === 'indefinido' && z.p === 2); return a && `se ${m[1]} ${CONJ.conjuguer(a.inf, 'indefinido')[5].split(' ').pop()} ${m[3]} ${m[4]}`; }, 'verbe', 'Le verbe s’accorde avec la chose perdue, cassée, oubliée… : pluriel.', 'The verb agrees with the thing lost, broken, forgotten…: plural.');
  r('(aquí|allí|ahí) está (un|una)', '$1 hay $2', 'verbe', 'Existence d’une chose indéterminée : « hay ».', 'Existence of something unspecified: “hay”.');
  r('es en (el centro|el norte|el sur|el este|el oeste)', 'está en $1', 'grammaire', 'La situation d’un lieu se dit avec « estar ».', 'The location of a place takes “estar”.');
  r('(una|otra|cada|alguna|tal|primera|última) ves', '$1 vez', 'mot', '« vez » = fois ; « ves » = tu vois.', '“vez” = time; “ves” = you see.');
  r('iva(s?|mos|n)', (m) => maj(m[0], { '': 'iba', s: 'ibas', mos: 'íbamos', n: 'iban' }[m[1].toLowerCase()]), 'verbe', 'L’imparfait de « ir » s’écrit avec b.', 'The imperfect of “ir” is spelt with b.');
  r('boy(?= a )', 'voy', 'verbe', '« voy » s’écrit avec v.', '“voy” is spelt with v.');
  r('sin obstante', 'no obstante', 'mot', 'La locution est « no obstante ».', 'The phrase is “no obstante”.');
  r('(un|una) (' + FAM + ') mi(?=\\s*(?:[.,;:!?]|$))', (m) => `${m[1]} ${m[2]} ${m[1].toLowerCase() === 'una' ? 'mía' : 'mío'}`, 'grammaire', 'Après le nom : « mío, mía ».', 'After the noun: “mío, mía”.');
  r('(he|has|ha|hemos|habéis|han|había|habías|habíamos|habían|haber) (' + INF + ')', (m) => { if (pasInfinitif(m[2])) return null; const p = participe(m[2]); return p && m[1] + ' ' + p; }, 'verbe', 'Après « haber » : le participe passé.', 'After “haber”: the past participle.');
  r('(he|has|ha|hemos|habéis|han|había|habías|habíamos|habían|haber) (\\p{L}+(?:ad|id)|hech|vist|escrit|dich|puest|vuelt|rot|abiert|muert)(?:a|as|os)', (m) => (/^nad$/i.test(m[2]) ? null : `${m[1]} ${m[2]}o`), 'verbe', 'Avec « haber », le participe reste en « -o ».', 'With “haber” the participle always ends in “-o”.');
  const PART = { escribido: 'escrito', hacido: 'hecho', decido: 'dicho', veído: 'visto', veido: 'visto', ponido: 'puesto', volvido: 'vuelto', abrido: 'abierto', rompido: 'roto', morido: 'muerto', cubrido: 'cubierto', descubrido: 'descubierto', resolvido: 'resuelto', devolvido: 'devuelto' };
  r(Object.keys(PART).join('|'), (m) => maj(m[0], PART[m[0].toLowerCase()]), 'verbe', 'Participe irrégulier.', 'Irregular past participle.');
  // Mots d'autres langues et faux amis
  const ETR = { et: 'y', avec: 'con', très: 'muy', dans: 'en', est: 'es', and: 'y', the: 'el / la', but: 'pero', with: 'con', because: 'porque', mais: 'pero', je: 'yo', mon: 'mi', my: 'mi', is: 'es', are: 'son', of: 'de', in: 'en', for: 'para', pour: 'para', aussi: 'también', very: 'muy', oui: 'sí', yes: 'sí', also: 'también', alors: 'entonces', donc: 'así que', beaucoup: 'mucho', suceso_: '' };
  r(Object.keys(ETR).filter((k) => ETR[k]).join('|'), (m) => (/^\p{Lu}/u.test(m[0]) && !/^(?:The|Et|Mais|But|And|Je|My|Yes|Oui)$/.test(m[0]) ? null : maj(m[0], ETR[m[0].toLowerCase()])), 'mot', 'Ce mot n’est pas espagnol.', 'This word isn’t Spanish.');
  r('(estoy|está|estaba) (?:muy )?excitad([oa])', '$1 emocionad$2', 'mot', 'Faux ami : « excitado » a surtout un sens sexuel. Enthousiaste = « emocionado ».', 'False friend: “excitado” is mostly sexual. Excited = “emocionado”.');
  r('estoy embarazado', 'me da vergüenza', 'mot', 'Faux ami : « embarazada » = enceinte.', 'False friend: “embarazada” = pregnant.');
  r('aplicar para', 'solicitar', 'mot', 'Calque : postuler = « solicitar ».', 'Calque: to apply for = “solicitar”.');
  r('tener un buen tiempo', 'pasarlo bien', 'mot', 'Calque de l’anglais : « pasarlo bien ».', 'Calque from English: “pasarlo bien”.');
  // Accents selon le sens
  r('(para|a|de|sin|por|sobre|hacia|contra) mi(?=\\s*(?:[.,;:!?]|$|me ))', '$1 mí', 'accent', '« mí » (pronom) prend un accent, « mi » (mon, ma) non.', '“mí” (me) has an accent, “mi” (my) doesn’t.');
  r('si(?=,)', (m, t) => (/(?:^|[.!?¡¿:]\s*)$/.test(t.slice(0, m.index)) ? maj(m[0], 'sí') : null), 'accent', '« sí » (oui) prend un accent, « si » (si) non.', '“sí” (yes) has an accent, “si” (if) doesn’t.');
  r('mas', (m, t) => (/, $/.test(t.slice(0, m.index)) ? null : maj(m[0], 'más')), 'accent', '« más » (plus) prend un accent.', '“más” (more) has an accent.');
  r('(yo |no |lo |ya )se(?= (?:que|qué|cocinar|nadar|hablar|bailar|si|cómo|como|dónde|donde)' + AP + '|\\s*[.,!?]|$)', '$1sé', 'accent', '« sé » (je sais) prend un accent.', '“sé” (I know) has an accent.');
  r('(como|cómo) estas', (m) => `${maj(m[1], 'cómo')} estás`, 'accent', '« estás » (verbe) prend un accent.', '“estás” (the verb) has an accent.');
  r('esta(?= (?:en|muy|aquí|allí|cerca|lejos|bien|mal|cansad[oa]|enferm[oa]|content[oa]|cerrad[oa]|abiert[oa]|\\p{L}+(?:ando|iendo))' + AP + ')', (m) => maj(m[0], 'está'), 'accent', '« está » (verbe) prend un accent, « esta » (cette) non.', '“está” (is) has an accent, “esta” (this) doesn’t.');
  r('(\\d+|un|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|quince|veinte|treinta|cuarenta|muchos|pocos|varios|hace) an(os?)', '$1 añ$2', 'accent', 'Attention au ñ : « año » = an, « ano » = anus !', 'Mind the ñ: “año” = year, “ano” = anus!');
  r('aun no', 'aún no', 'accent', '« aún » = encore prend un accent.', '“aún” meaning “still / yet” has an accent.');
  // Majuscules
  r('(?:' + JOURS + '|' + MOIS + ')', (m, t) => (/^\p{Lu}/u.test(m[0]) && /[\p{L}\d,] $/u.test(t.slice(0, m.index)) && !/(?:San|[Dd]on|[Dd]oña|[Ss]eñor|[Ss]eñora|Santo|Plaza|Calle|Avenida|Revolución|de) $/.test(t.slice(0, m.index)) ? m[0].toLowerCase() : null), 'majuscule', 'Jours et mois s’écrivent en minuscules.', 'Days and months take lower case.');
  r('(?:hablo|hablas|habla|estudio|estudia|aprendo|en|soy|es|somos|clase de|profesor de|profesora de) (Español|Inglés|Francés|Alemán|Italiano|Española|Francesa|Inglesa|Alemana)', (m) => m[0].slice(0, -m[1].length) + m[1].toLowerCase(), 'majuscule', 'Langues et nationalités s’écrivent en minuscules.', 'Languages and nationalities take lower case.');
  r('(\\p{L}{2,}) \\1', (m) => (/^(?:una|luego|muy|poco|que|más|nos|casi|bla|no|sí|tan|así|ja|cuanto|paso|uno|tic|shh|ay)$/i.test(m[1]) || /^\p{Lu}/u.test(m[1]) ? null : m[1]), 'forme', 'Mot répété.', 'Repeated word.');

  // ------------------------------------------------- lexique et genre des noms
  let LEX = null, SANS = null, NOMS = null, INFS = null;
  const mots = (s) => (String(s).toLowerCase().match(/\p{L}+/gu) || []);
  function preparer() {
    if (LEX) return;
    LEX = new Set(); NOMS = new Map(); INFS = new Set();
    const ajoute = (s) => mots(s).forEach((m) => LEX.add(m));
    const TPS = ['presente', 'indefinido', 'imperfecto', 'futuro', 'condicional', 'subjuntivo', 'subjImperfecto', 'imperativo'];
    const verbe = (inf) => {
      if (INFS.has(inf)) return; INFS.add(inf);
      try { TPS.forEach((t) => CONJ.conjuguer(inf, t).forEach(ajoute)); const i = CONJ.infos(inf); ajoute(i.participio); ajoute(i.gerundio); } catch (e) { /* verbe défectif */ }
    };
    CONJ.VERBES.forEach((v) => verbe(v.inf));
    const irr = new Set(CONJ.VERBES.map((v) => v.inf.replace(/se$/, '')));
    (window.VOCAB || []).forEach((th) => th.mots.forEach((m) => {
      ajoute(m.es);
      const a = /^(el|la|los|las) (\p{L}+)$/u.exec(m.es);
      if (a) {
        const g = { el: 'm', la: 'f', los: 'mp', las: 'fp' }[a[1]], n = a[2].toLowerCase();
        NOMS.set(n, NOMS.has(n) && NOMS.get(n) !== g ? '?' : g);
      }
      if (/^\p{Ll}{2,}(?:ar|er|ir|ír)(?:se)?$/u.test(m.es) && !irr.has(m.es.replace(/se$/, ''))) verbe(m.es);
    }));
    (window.LECTURES || []).forEach((l) => { ajoute(l.titre); (l.parrafos || []).forEach((p) => ajoute(p.es)); });
    (window.REDACCION || []).forEach((s) => { if (!CORRECTEUR.sansModeles) ajoute(s.modelo); s.utiles.forEach((u) => ajoute(u.es)); ajoute(s.titre); });
    (window.SIMULATIONS || []).forEach((s) => s.etapes.forEach((e) => ajoute(e.pnj.es)));
    (window.EXPRESIONES || []).forEach((x) => { ajoute(x.es); ajoute(x.ex && x.ex[0]); });
    Object.values(window.EXOS || {}).forEach((l) => l.forEach((e) => {
      if (e.t !== 'erreur' && typeof e.es === 'string') ajoute(e.es.replace(/[{}/]/g, ' '));
      if (Array.isArray(e.rep)) e.rep.forEach(ajoute);
    }));
    ajoute(PLUS);
    [...LEX].forEach((m) => { if (m.length > 4 && /(?:ar|er|ir)$/.test(m) && !irr.has(m)) verbe(m); });
    ajoute('sé suelo sueles suele solemos suelen muestro muestra muestran cuento cuenta cuentan sostengo sostiene niego niega defiende defienden pertenece obedezco enfrío enfría enfrían enfríe guío guía guían ene eñe');
    // Pluriels et genres sûrs, féminins à article masculin, mots des deux genres
    'persona cosa playa tienda escuela cocina habitación camisa película música comida bebida historia palabra pregunta fiesta montaña chica niña amiga hermana hija madre abuela empresa oficina iglesia maleta silla cama ropa fruta sopa carta novela casa mesa puerta ventana ciudad noche tarde calle clase flor mano foto moto radio gente leche carne sal luz voz vez canción familia semana'.split(' ').forEach((n) => NOMS.set(n, 'f'));
    'amigo hermano hijo padre abuelo chico niño vestido zapato pueblo barrio museo mercado jardín año mes número nombre trabajo teléfono ordenador vino café plato queso vaso brazo pie ojo dinero tiempo avión autobús barco río bosque cuento regalo color olor dolor error día problema mapa tema idioma programa sistema clima planeta poema libro perro gato coche tren viaje pan sol país lápiz árbol hotel restaurante parque'.split(' ').forEach((n) => NOMS.set(n, 'm'));
    [...NOMS].forEach(([n, g]) => { if (g === 'm' || g === 'f') { const p = pluriel(n); if (!NOMS.has(p)) NOMS.set(p, g + 'p'); else if (NOMS.get(p) !== g + 'p') NOMS.set(p, '?'); } });
    'agua alma águila arma aula ave área hambre hacha hada ala ama arpa asma alba habla ansia ancla mar azúcar arte final capital orden frente cura policía guía cámara parte pendiente cometa corte cólera margen editorial micro defensa notable lava pequeñas pequeños once uno un una dos tres seis diez doce coma papa pez ambos sartén internet terminal modelo estudiante cantante artista periodista turista dentista testigo joven músico médico todo mañana bien mal derecho nada poco solo resto'.split(' ').forEach((n) => { NOMS.set(n, '?'); NOMS.set(pluriel(n), '?'); });
    ajoute('señor señora señorita don doña ok wifi web email internet online whatsapp e u oh ay ah eh uf ja jaja hola adiós usted ustedes vosotros vosotras os vuestro vuestra vuestros vuestras cuyo cuya cuyos cuyas ti sí mí conmigo contigo consigo ambos ambas quienes cuáles cualquier cualquiera quizás quizá ojalá todavía aún etcétera');
    SANS = new Map();
    LEX.forEach((m) => { const k = nu(m); if (k !== m) { if (!SANS.has(k)) SANS.set(k, []); SANS.get(k).push(m); } });
  }
  const pluriel = (n) => (/[aeioué]$/.test(n) ? n + 's' : /z$/.test(n) ? n.slice(0, -1) + 'ces' : /[sx]$/.test(n) && !/[áéíóú]s$/.test(n) ? n : /[áéíóú][ns]$/.test(n) ? nu1(n) + 'es' : n + 'es');
  const nu1 = (n) => n.replace(/[áéíóú]/g, (c) => 'aeiou'['áéíóú'.indexOf(c)]);
  const genre = (n) => { const g = NOMS.get(String(n).toLowerCase()); return g === '?' ? null : g || null; };
  const analyses = (m) => CONJ.retrouver(m).filter((x) => !/^(?:perfecto|pluscuamperfecto)$/.test(x.temps));
  const base = (i) => i.toLowerCase().replace(/(?<=[aeií]r)(?:me|te|se|lo|la|le|nos|los|las|les)$/, '');
  const existe = (i) => INFS.has(i) || INFS.has(i + 'se');
  const nonRefl = (i) => (INFS.has(i) ? i : i + 'se');
  function gerondif(i) { const b = base(i); return existe(b) ? CONJ.infos(nonRefl(b)).gerundio.split(' ').pop() : null; }
  function participe(i) { const b = base(i); return existe(b) ? CONJ.infos(nonRefl(b)).participio.split(' ').pop() : null; }
  function infinitifDe(g) { const v = CONJ.VERBES.find((x) => CONJ.infos(x.inf).gerundio === g.toLowerCase()); return v ? v.inf : null; }

  // Mot connu du site, directement ou par une forme dérivée.
  function connu(m) {
    if (LEX.has(m)) return true;
    if (/[^i]o$/.test(m) && LEX.has(m.slice(0, -1) + 'ó')) return true;   // conservó → conservo
    const vos = /^(.+)([áéí])s?$/.exec(m);                                 // voseo : recomendás, vení
    if (vos && INFS.has(vos[1] + { á: 'ar', é: 'er', í: 'ir' }[vos[2]])) return true;
    const essais = [];
    if (/s$/.test(m)) essais.push(m.slice(0, -1), m.replace(/es$/, ''), m.replace(/ces$/, 'z'));
    if (/ones$/.test(m)) essais.push(m.replace(/ones$/, 'ón')); if (/anes$/.test(m)) essais.push(m.replace(/anes$/, 'án')); if (/eses$/.test(m)) essais.push(m.replace(/eses$/, 'és'));
    if (/as?$/.test(m)) essais.push(m.replace(/a(s?)$/, 'o'), m.replace(/as?$/, ''), m.replace(/ona$/, 'ón').replace(/esa$/, 'és'));
    if (/mente$/.test(m)) { const b = m.slice(0, -5); essais.push(b, b.replace(/a$/, 'o')); }
    if (/[ií]t[oa]s?$/.test(m)) { const b = m.replace(/(?:ec|c)?it[oa]s?$/, ''); essais.push(b, b + 'o', b + 'a', b + 'e', b.replace(/qu$/, 'c') + 'a', b.replace(/qu$/, 'c') + 'o', b.replace(/gu$/, 'g') + 'o'); }
    if (/ísim[oa]s?$/.test(m)) { const b = m.replace(/ísim[oa]s?$/, ''); essais.push(b, b + 'o', b + 'e', b.replace(/qu$/, 'c') + 'o'); }
    const enc = /^(.{2,}?)(?:me|te|se|nos|os)?(?:me|te|se|lo|la|le|nos|os|los|las|les)$/.exec(m);
    if (enc) { const b = nu1(enc[1]); essais.push(enc[1], b); }
    return essais.some((e) => e.length > 1 && LEX.has(e));
  }
  function distance1(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    if (a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i)) return true;
    return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
  }
  // Formes « régularisées » : sabo → sé, puedemos → podemos, teneré → tendré…
  const PLUS = `abajo abandonar abierto abogar aburrir acabar acaso accidente acción aceptar acercar acompañar aconsejar acordar acostumbrar actitud actividad actor actriz actual actualmente acuerdo adecuado adelante además adivinar admirar adulto afirmar afuera agradable agradecer aguantar ahorrar aire ajeno alcanzar alegrar alegre alegría aliviar allá almacén alrededor alterar ambiente amenaza amistad amplio analizar ancho anciano andar anoche ansioso anterior anteayer anunciar apagar aparecer apartar apasionante apellido apenas apoyar apreciar apretar aprobar aprovechar apuntar arbitrario argumento arreglar arrepentir arriba asegurar asimismo asistir aspecto asunto asustar atender atento atraer atrás atreverse aumentar ausencia aventura avergonzar averiguar avisar avanzar bajar barato barandilla barrer bastante bastar basura belleza bello besar borrar breve brillante bromear burlar cadáver caer calidad callar cambiar cambio cansar cantidad capacidad capaz característica cargar cariño casar casi castigo causa causar celebrar centro cerebro cerradura ciego cierto circular circunstancia ciudadano civilización claridad claro clásico coincidir colaborar colgar colocar comentar cometer comienzo cómodo compañero compañía comparar compartir compasión competencia completamente completo complicado comportamiento comprobar compromiso común comunicar comunidad concepto conciencia conclusión conducta conectar confesar confianza confirmar conflicto conformar confundir conjunto conmover conocimiento conquistar consecuencia conseguir consejo consenso conservar considerar consistir constante construir consultar consumir contacto contaminar contener contento continuar contradicción contrario contribuir controlar convencer conveniente convertir convivir convocar copiar corazón correcto corregir correspondiente costumbre crear crecer creencia crisis crítica criticar crudo cruel cruzar cuadro cualidad cuestión cuidado cuidar culpa culpable cultura cumplir cundir curiosidad curioso dañar débil debate deber década decepcionar decidir decisión declarar dedicar defecto defender definir dejar delicado demasiado demostrar demostración depender derecho derrota desacuerdo desafío desanimar desaparecer desarrollar desarrollo descansar descanso describir descripción descubrir descuidar desear deseo desgracia desierto despacio despedir despertar despreciar después destinar destino destruir detalle detener determinar detractor diferencia diferente difícil dificultad digno dirección dirigir discutir disfrutar disminuir disponer distinguir distinto diversión dividir divulgar doblar doler dolor dudar duda durar durante duro echar edad educación educado efecto eficaz egoísta ejemplo elaborar elección eliminar emoción emocionante emocionar empeñar emplear emprender encantar encargar encender encerrar encuentro enfadar enfrentar enorme enseñar entero entregar entretener entusiasmo época equilibrio equivaler equivocación equivocar error escaso escena escoger esconder esfuerzo esencial especial especialista especialmente espectáculo esperanza espíritu estimar establecer estilo estrecho estropear etapa eterno evidente evitar exacto exagerar examinar excelente excepción excepto exceso exigente exigir existir éxito experiencia explicación explicar expresar extranjero extraño extraordinario extremo fácil facilidad facilitar falta faltar fama familiar famoso favorecer favorito felicidad feliz fiar fiel fijar filosófico final finalmente finca físico forastero formar fortuna fotografiar fracasar fracaso frágil frecuencia frecuente frecuentemente fuera fuerte fuerza fumar funcionar funcionamiento futuro ganas garantizar generación general generalmente generoso gesto girar gozar gracioso grado gramática gritar grito grueso guardar guerra guiar hábito halagar helar herir hermoso honesto honrado horror humano humilde humor hundir idéntico identidad ignorar ilusión ilustre imagen imágenes imaginación imaginar impaciente impedir imponer importancia importar impresión impresionante impresionar inclinar incluir incluso incomparable increíble independiente indicar indignación individuo inesperado infancia infinito influencia influir información informar ingenuidad injusto inmediatamente inmenso inocente inolvidable inquietar inquieto insistir insoportable insultar intención intentar intento interesar interior interrumpir íntimo inútil inventar inverso investigar invitar ira izquierda jamás joven juntar justificar justo juventud juzgar largo lástima legible lejano lejos lentamente lento levantar leve libertad libre ligero limitar lindo listo llano llegada llenar lleno llevar llorar localizar loco lograr lucha luchar lujo luminoso madurar maduro mandar manera marchar matar máximo mayoría medida medio medir megafonía mejorar memoria mencionar menor mente mentir mentira merecer meta metálico meter metro mezclar miedo milagro mínimo mirada misterio misterioso mitad moda moderno modo moldear molestar molesto momento moral mostrar motivo mover movimiento mudar mundial necesario necesidad negar negativo nervioso ninguno nivel normal normalidad normalmente nostalgia nostálgico notar noticia novedad obedecer objetivo objeto obligar obligatorio observar obtener obvio ocasión ocultar ocupar ocurrir odiar odio oeste este oeste norte sur ofensivo olvidar opinar opinión oportunidad orador orden ordenar organización organizar orgullo orgulloso origen original oscuro paciencia paciente palpar parar parecido pareja participar particular partir pasado pasajero pasear pasión paso patria paz pecado pedazo peldaño peligro peligroso pelear pena pensamiento perder perdonar perfecto periodo permanecer permiso permitir perplejidad perseguir persona personaje personal personalidad pertenecer pesadilla pesar picaporte placer planear plenamente pliegue pobreza poderoso poseer positivo posibilidad posible posición practicar precisar preciso preferencia preferible preocupación preocupar preparar presencia presentar prestar pretender previo principal principio prisa privado probable probablemente probar proceder producir profesión profundo progresar prohibir promesa prometer pronto propio proponer propósito proteger protestar provechoso provocar próximo prueba publicar pulgar punto puro quejarse quemar quitar quizás rapidez rápidamente rápido raro razón razonable reaccionar real realidad realista realizar realmente rechazar recibir reciente recientemente recoger recomendar reconocer recorrer recuerdo recuperar recurrir redactar reducir referir reflejar reflexionar regresar regreso relación relacionar relajar religioso rendir renunciar reparar repartir repente repentino representar residir resistir resolver respetar respeto respirar responder responsabilidad responsable respuesta restar resultado resultar resumen resumir retirar reunir revelar revisar ridículo riesgo robar rodear romper rozar rumor sabiduría sacar sacrificio sagrado saltar salud saludar salvar satisfacer satisfecho secreto secundario seguir según seguridad seguro semejante sencillo sensación sensible sentido sentimiento separar serie serio significado significar siguiente silencio silencioso simplemente sinceramente sincero sistema sitio situación situar soberbio sobrar sobrevivir social sociedad soledad solicitar solidario solitario solución sollozo sombra sonreír sonriendo sonrisa soportar sorprendente sorprender sorpresa sospechar sostener subir suceder suceso suciedad suerte suficiente sufrir sugerir superar superior suponer sustitución susto sustituir talento tamaño tarea temblar temer temor temporada tender tentador terminar terrible tibio tierno tirar tocar tolerancia tolerar tontería tonto torpeza trabajador traición tranquilidad tranquilo tranquilamente transformar trasladar tratar tristeza triste triunfar tropezar unanimidad unir único usual útil utilidad utilizar vaciar vacío valer valiente valioso valor varios vencer venganza vengar ventaja verdad verdadero vergüenza versión víctima vida violencia violento virtud visible visitar vista voluntad volar votar vuelta zona
    veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve dieciséis diecisiete dieciocho diecinueve doscientos trescientos cuatrocientos quinientos seiscientos setecientos ochocientos novecientos doscientas trescientas cuatrocientas quinientas
    cocinero informático ingeniero estudiante universidad instituto colegio francés francesa inglés inglesa belga bélgica suizo canadiense estadounidense británico europeo alemán alemana italiano portugués japonés chino senderismo ciclismo baloncesto videojuego videojuegos podcast serie series móvil aplicación red redes ordenador portátil`;
  let FAUX = null;
  function fausseForme(m) {
    if (!FAUX) {
      FAUX = new Map();
      CONJ.VERBES.forEach((v) => ['presente', 'indefinido', 'futuro', 'condicional', 'subjuntivo'].forEach((tp) => {
        const bon = CONJ.conjuguer(v.inf, tp).map((f) => f.split(' ').pop()), reg = CONJ.reguliere(v.inf, tp);
        if (!reg) return;
        reg.forEach((f, i) => { if (f !== bon[i] && !LEX.has(f) && !FAUX.has(f)) FAUX.set(f, bon[i]); });
        if (tp === 'presente' && v.o.d && bon[0]) {   // radical diphtongué gardé avec nosotros
          const rad = bon[2].slice(0, -1), f = rad + bon[3].slice(-4); if (!LEX.has(f)) FAUX.set(f, bon[3]);
        }
      }));
      CONJ.VERBES.forEach((v) => { const g = CONJ.infos(v.inf).gerundio.split(' ').pop(), f = v.inf.replace(/se$/, '').replace(/ar$/, 'ando').replace(/[eií]r$/, 'iendo'); if (f !== g && !LEX.has(f)) FAUX.set(f, g); });
    }
    return FAUX.get(m);

  }

  // ------------------------------------------------------------ vérification
  const SUJ = { yo: 0, tú: 1, él: 2, ella: 2, usted: 2, nosotros: 3, nosotras: 3, vosotros: 4, vosotras: 4, ellos: 5, ellas: 5, ustedes: 5 };
  const CLIT = new Set(['no', 'me', 'te', 'se', 'nos', 'os', 'le', 'les', 'lo', 'la', 'los', 'las', 'ya', 'también', 'siempre', 'nunca', 'casi', 'solo']);
  const DET = {
    el: 'm', un: 'm', del: 'm', al: 'm', este: 'm', ese: 'm', aquel: 'm', mucho: 'm', nuestro: 'm', vuestro: 'm', otro: 'm', cuyo: 'm', algún: 'm', ningún: 'm',
    la: 'f', una: 'f', esta: 'f', esa: 'f', aquella: 'f', mucha: 'f', nuestra: 'f', vuestra: 'f', otra: 'f', cuya: 'f', alguna: 'f', ninguna: 'f',
    los: 'mp', unos: 'mp', estos: 'mp', esos: 'mp', aquellos: 'mp', muchos: 'mp', nuestros: 'mp', vuestros: 'mp', otros: 'mp', algunos: 'mp', pocos: 'mp', todos: 'mp',
    las: 'fp', unas: 'fp', estas: 'fp', esas: 'fp', aquellas: 'fp', muchas: 'fp', nuestras: 'fp', vuestras: 'fp', otras: 'fp', algunas: 'fp', pocas: 'fp', todas: 'fp',
    mi: 's', tu: 's', su: 's', mis: 'p', tus: 'p', sus: 'p',
  };
  const FAMDET = [['el', 'la', 'los', 'las'], ['un', 'una', 'unos', 'unas'], ['del', 'de la', 'de los', 'de las'], ['al', 'a la', 'a los', 'a las'], ['este', 'esta', 'estos', 'estas'], ['ese', 'esa', 'esos', 'esas'], ['aquel', 'aquella', 'aquellos', 'aquellas'], ['mucho', 'mucha', 'muchos', 'muchas'], ['nuestro', 'nuestra', 'nuestros', 'nuestras'], ['vuestro', 'vuestra', 'vuestros', 'vuestras'], ['otro', 'otra', 'otros', 'otras'], ['algún', 'alguna', 'algunos', 'algunas'], ['ningún', 'ninguna', 'ningunos', 'ningunas'], ['cuyo', 'cuya', 'cuyos', 'cuyas'], ['poco', 'poca', 'pocos', 'pocas'], ['todo', 'toda', 'todos', 'todas']];
  const accorder = (d, g) => { const f = FAMDET.find((x) => x.includes(d)); return f[['m', 'f', 'mp', 'fp'].indexOf(g)]; };
  // Adjectifs en -o/-a que l'on accorde sans risque après un nom.
  const ADJ = new Set('bonito pequeño simpático antiguo moderno tranquilo rojo negro blanco amarillo rico caro barato divertido famoso peligroso delicioso guapo feo alto simpático inteligente aburrido cansado precioso histórico enorme maravilloso ruidoso luminoso cómodo incómodo sucio limpio bueno malo nuevo viejo español argentino mexicano chileno italiano africano americano romántico fantástico tímido serio'.split(' ').filter((a) => /o$/.test(a)));
  const PARTIC = /(?:[^n]ad|id|escrit|hech|abiert|vist|rot|puest|dich|muert)[oa]s?$/;
  const COULEURS_P = { peligroso: 1, delicioso: 1, moderno: 1, cómodo: 1, rico: 1, feo: 1, precioso: 1, negro: 1, blanco: 1, rojo: 1, amarillo: 1, bonito: 1, pequeño: 1, caro: 1, barato: 1, simpático: 1, cansado: 1, guapo: 1, alto: 1, nuevo: 1, viejo: 1, divertido: 1, bueno: 1, malo: 1, contento: 1, enfermo: 1, sucio: 1, limpio: 1, antiguo: 1, famoso: 1, aburrido: 1, tranquilo: 1 };
  const finAdj = (a, g) => a.replace(/[oa]s?$/, '') + { m: 'o', f: 'a', mp: 'os', fp: 'as' }[g];
  const genreAdj = (a) => (/os$/.test(a) ? 'mp' : /as$/.test(a) ? 'fp' : /o$/.test(a) ? 'm' : /a$/.test(a) ? 'f' : null);

  function verifier(texte) {
    preparer();
    const out = [];
    const F = (deb, fin, sug, cat, fr, en, sur = true) => {
      const mot = texte.slice(deb, fin);
      if (sug === mot) return;
      if (out.some((o) => deb < o.fin && fin > o.deb)) return;   // une seule remarque par endroit
      out.push({ deb, fin, mot, sug: sug || '', cat, sur, expl: { fr, en } });
    };
    // 1. Règles fixes
    REGLES.forEach(({ re, rep, cat, expl }) => {
      re.lastIndex = 0; let m;
      while ((m = re.exec(texte))) {
        if (!m[0]) { re.lastIndex++; continue; }
        let s = typeof rep === 'function' ? rep(m, texte) : maj(m[0], rep.replace(/\$(\d)/g, (_, n) => m[n] || ''));
        if (s == null) { re.lastIndex = m.index + 1; continue; }
        if (cat !== 'majuscule') s = maj(m[0], s);
        // on ne garde que la partie qui change
        let a = 0, b = 0; const x = m[0];
        const mx = x.split(' '), ms = s.split(' ');
        while (a < mx.length - 1 && a < ms.length - 1 && mx[a] === ms[a]) a++;
        while (b < mx.length - a - 1 && b < ms.length - a - 1 && mx[mx.length - 1 - b] === ms[ms.length - 1 - b]) b++;
        const deb = m.index + mx.slice(0, a).join(' ').length + (a ? 1 : 0);
        const fin = m.index + x.length - (b ? mx.slice(mx.length - b).join(' ').length + 1 : 0);
        F(deb, fin, ms.slice(a, ms.length - b).join(' '), cat, expl.fr, expl.en);
      }
    });

    // 2. Mots, un par un, avec leur contexte
    const T = [...texte.matchAll(/\p{L}+/gu)].map((m) => ({ w: m[0], b: m[0].toLowerCase(), deb: m.index, fin: m.index + m[0].length }));
    T.forEach((x, i) => { x.sep = texte.slice(i ? T[i - 1].fin : 0, x.deb); x.debut = !i || /[.!?¿¡:…\n«"“—]/.test(x.sep); x.colle = i > 0 && /^\s+$/.test(x.sep) && !/\n/.test(x.sep); });
    const W = (i) => (T[i] && T[i].colle ? T[i].b : '');      // mot suivant sans ponctuation entre les deux
    const G = (x, sug, cat, fr, en, sur) => F(x.deb, x.fin, sug && maj(x.w, sug), cat, fr, en, sur);

    // Interrogatifs dans ¿…? : qué, cómo, dónde…
    const INTER = { que: 'qué', como: 'cómo', donde: 'dónde', cuando: 'cuándo', cuanto: 'cuánto', cuantos: 'cuántos', cuanta: 'cuánta', cuantas: 'cuántas', quien: 'quién', quienes: 'quiénes', cual: 'cuál', cuales: 'cuáles', adonde: 'adónde', porque: 'por qué' };
    T.forEach((x, i) => {
      if (!INTER[x.b]) return;
      const ouvre = /¿\s*$/.test(x.sep) || (x.debut && /^[^.!?\n]*\?/.test(texte.slice(x.deb))) || (/¿\s*$/.test(T[i - 1] ? T[i - 1].sep : '') && x.colle && /^(?:de|a|con|por|para|en|y|desde)$/.test(T[i - 1].b));
      if (ouvre && !(x.b === 'que' && /^(?:el|la|los|las|no|si)$/.test(W(i + 1))) && !(x.b === 'como' && /^(?:si|siempre)$/.test(W(i + 1))) && !(x.b === 'cuando' && /,/.test((texte.slice(x.deb).match(/^[^?]*/) || [''])[0]))) G(x, INTER[x.b], 'accent', 'Dans une question, ce mot prend un accent.', 'In a question this word has an accent.');
      else if (x.b === 'que' && /¡\s*$/.test(x.sep) && (NOMS.has(W(i + 1)) || ADJ.has(W(i + 1)) || /^(?:bien|rico|rica|raro|bonita|suerte|pena|difícil|fácil|bueno|buena)$/.test(W(i + 1)))) G(x, 'qué', 'accent', 'Dans une exclamation, « qué » prend un accent.', 'In an exclamation “qué” has an accent.');
    });

    T.forEach((x, i) => {
      const s = W(i + 1), s2 = s && W(i + 2), p = x.colle ? T[i - 1].b : '';
      // él / tú devant un verbe
      if ((x.b === 'el' || x.b === 'tu') && s && !NOMS.has(s)) {
        const pers = x.b === 'el' ? 2 : 1;
        const cible = CLIT.has(s) && s2 ? s2 : s;
        const an = analyses(cible);
        if (an.some((a) => a.p === pers && a.temps !== 'imperativo' && a.temps !== 'subjuntivo') && !NOMS.has(cible) && !(CLIT.has(s) && /^(?:no|ya|solo|siempre|nunca|casi)$/.test(s) && x.b === 'el') && !/(?:ad|id)[oa]$/.test(cible) && (x.b === 'tu' || /^(?:es|está|tiene|va|hace|dice|quiere|puede|vive|trabaja|habla|fue|era|estaba|tenía|sabe|viene|come|me|se|le|te)$/.test(s)))
          G(x, x.b === 'el' ? 'él' : 'tú', 'accent', x.b === 'el' ? '« él » (il, lui) prend un accent.' : '« tú » (toi, tu) prend un accent, « tu » (ton, ta) non.', x.b === 'el' ? '“él” (he) has an accent.' : '“tú” (you) has an accent, “tu” (your) doesn’t.');
      }
      // Sujet + verbe
      if (x.b in SUJ && s && !/^(?:a|de|con|para|por|en|sin|y|e|o|u|ni|entre|que|como|según|sobre|hacia|contra|excepto|menos|salvo|ante|tras)$/.test(p)) {
        let k = i + 1; while (T[k + 1] && T[k + 1].colle && CLIT.has(T[k].b)) k++;
        const v = T[k], an = v.colle ? analyses(v.b) : [], pers = SUJ[x.b];
        if (an.length && !an.some((a) => a.p === pers) && !(NOMS.has(v.b) && k === i + 1 && pers === 2) && !/^(?:como|sobre|para|entre|nada|una|uno|cada|este|esta)$/.test(v.b)) {
          const a = an.find((z) => z.temps === 'presente') || an[0];
          if (!(a.temps === 'imperativo')) G(v, CONJ.conjuguer(a.inf, a.temps)[pers].split(' ').pop(), 'verbe', `Le verbe s’accorde avec « ${x.b} ».`, `The verb must agree with “${x.b}”.`);
        }
      }
      // Mes parents, mon frère… + verbe
      if (/^(?:mis|mi)$/.test(x.b) && s && s2 && NOMS.has(s) && x.debut) {
        const plur = x.b === 'mis', an = analyses(s2);
        if (/^(?:padres|hermanos|hermanas|amigos|amigas|hijos|abuelos|tíos|primos|vecinos|padre|madre|hermano|hermana|amigo|amiga|hijo|hija|abuelo|abuela|tío|tía|primo|prima|perro|gato)$/.test(s) && an.length && !NOMS.has(s2) && !an.some((a) => a.p === (plur ? 5 : 2)) && !/^(?:es|para|como|sobre|entre|este|esta)$/.test(plur ? '' : s2)) {
          const a = an.find((z) => z.temps === 'presente') || an[0];
          G(T[i + 2], CONJ.conjuguer(a.inf, a.temps)[plur ? 5 : 2].split(' ').pop(), 'verbe', plur ? 'Sujet pluriel : verbe à la 3e personne du pluriel.' : 'Sujet singulier : verbe à la 3e personne du singulier.', plur ? 'Plural subject: third person plural verb.' : 'Singular subject: third person singular verb.');
        }
      }
      if (x.b === 'gente' && /^(?:son|están|tienen|van|hacen|dicen|quieren|viven|piensan|hablan|comen|trabajan)$/.test(s) && !/^(?:de|con)$/.test(p) && /^(?:la|mucha|esta)$/.test(p))
        G(T[i + 1], CONJ.conjuguer(analyses(s)[0].inf, 'presente')[2], 'verbe', '« la gente » est singulier.', '“la gente” is singular.');
      // Déterminant + nom
      const g = s && NOMS.get(s), d = DET[x.b];
      if (d && g && g !== '?' && !(p === 'y' && /^una?$/.test(x.b)) && !/^(?:mayoría|parte|resto|mitad)$/.test(s)) {
        const pron = /^(?:la|los|las)$/.test(x.b) && (analyses(s).length || (/o$/.test(s) && ['ar', 'er', 'ir'].some((e) => INFS.has(s.slice(0, -1) + e))));
        const dir = /^(?:mucho|todos|todas|este|ese|otro|otra|algunos|algunas|esta|esa)$/.test(x.b) && /^(?:mucho|todos|todas)$/.test(x.b) && !/^(?:gente|agua|comida|ropa|suerte|cosas|personas|hambre)$/.test(s);
        if (!pron && !dir) {
          if (d.length === 1 && 'sp'.includes(d)) {
            if (d === 's' && /p$/.test(g) && !NOMS.has(s.replace(/s$/, 's!')) && !LEXSING.has(s)) G(x, x.b + 's', 'accord', 'Le possessif se met au pluriel avec un nom pluriel.', 'The possessive is plural with a plural noun.');
            else if (d === 'p' && !/p$/.test(g) && !/s$/.test(s)) G(T[i + 1], pluriel(s), 'accord', 'Après un possessif pluriel, le nom est au pluriel.', 'After a plural possessive the noun is plural.');
          } else if (d !== g) {
            const memeNb = /p$/.test(d) === /p$/.test(g);
            const voyA = /^h?[aá]/.test(s) && /^(?:el|un|del|al|algún|ningún)$/.test(x.b) && g === 'f';
            if (memeNb && !voyA) G(x, accorder(x.b, g), 'accord', `« ${s} » est ${g[0] === 'm' ? 'masculin' : 'féminin'}.`, `“${s}” is ${g[0] === 'm' ? 'masculine' : 'feminine'}.`);
            else if (!memeNb && d[0] === g[0] && !/s$/.test(s)) G(T[i + 1], pluriel(s), 'accord', 'Déterminant pluriel : le nom prend la marque du pluriel.', 'Plural determiner: the noun must be plural.');
            else if (!memeNb && d[0] === g[0] && !/^(?:al|del)$/.test(x.b) && NOMS.get(s.replace(/e?s$/, '')) && !LEXSING.has(s)) G(x, accorder(x.b, g), 'accord', 'Nom pluriel : le déterminant se met au pluriel.', 'Plural noun: the determiner must be plural.');
          }
          // Nom + adjectif en -o / -a
          const avantDe = /^(?:de|del|y|o)$/.test(p);
          if (s2) {
            const a0 = s2.replace(/[oa]s?$/, 'o');
            if (!avantDe && ADJ.has(a0) && /[oa]s?$/.test(s2) && genreAdj(s2) !== g && !NOMS.has(s2)) G(T[i + 2], finAdj(s2, g), 'accord', `L’adjectif s’accorde avec « ${s} ».`, `The adjective must agree with “${s}”.`);
            // Nom + ser/estar + (muy) adjectif
            const ETRE = /^(?:es|está|son|están|era|estaba|eran|estaban|fue|fueron)$/;
            const iEtre = ETRE.test(s2) ? i + 2 : ETRE.test(W(i + 3)) && s2 && (/(?:al|il|nte|ble)e?s?$/.test(s2) || ADJ.has(a0)) ? i + 3 : 0;
            if (iEtre && /p$/.test(g) && !/^\p{Lu}/u.test(T[i + 1].w) && !LEXSING.has(s) && x.debut && /^(?:es|está|era|estaba|fue)$/.test(T[iEtre].b)) G(T[iEtre], { es: 'son', está: 'están', era: 'eran', estaba: 'estaban', fue: 'fueron' }[T[iEtre].b], 'verbe', 'Sujet pluriel : verbe au pluriel.', 'Plural subject: plural verb.');
            if (iEtre && (x.debut || /^(?:que|pero|porque)$/.test(p) || (p === 'y' && /^(?:es|está|era|estaba|fue)$/.test(T[iEtre].b)))) {
              let k = iEtre + 1; if (/^(?:muy|más|tan|bastante|demasiado)$/.test(W(k))) k++;
              const a = W(k), b0 = a.replace(/[oa]s?$/, 'o');
              if (a && (COULEURS_P[b0] || COULEURS_P[(SANS.get(b0) || [])[0]] || (PARTIC.test(a) && !NOMS.has(a) && !/^(?:nada|cada|todo|toda)/.test(a))) && /[oa]s?$/.test(a) && genreAdj(a) !== g) G(T[k], finAdj(LEX.has(b0) || !SANS.has(b0) ? a : SANS.get(b0)[0], g), 'accord', `L’adjectif s’accorde avec « ${s} ».`, `The adjective must agree with “${s}”.`);
            }
          }
        }
      }
      // Subjonctif après que
      if (x.b === 'que' || x.b === 'cuando' || x.b === 'ojalá') {
        const av = texte.slice(0, x.deb).toLowerCase();
        const declenche = x.b === 'ojalá' || (x.b === 'que' && /(?:quier(?:o|es|e|en)|queremos|esper(?:o|a|as|amos|an)|prefier(?:o|e|en)|no cre(?:o|e|emos|en)|no piens(?:o|a)|dud(?:o|a|amos)|para|antes de|sin|es (?:muy )?(?:importante|necesario|posible|imposible|mejor|normal|raro|una lástima|una pena|increíble)|me gusta|me alegra|me molesta|me alegro de|te aconsejo|te recomiendo|te pido|insisto en) $|por (?:muy|más|mucho) [^.,;]{2,25} $/.test(av));
        let k = i + 1;
        while (T[k + 1] && T[k + 1].colle && T[k].colle && (CLIT.has(T[k].b) || T[k].b === 'tu' || T[k].b === 'el' || T[k].b in SUJ || T[k].b === 'que')) k++;
        const v = T[k], quand = x.b === 'cuando' && !/¿[^?]*$/.test(av);
        if (v && v.colle && (declenche || quand) && !/[aeií]r$/.test(v.b)) {
          const an = analyses(v.b), sub = an.some((a) => /subj|imperativo/.test(a.temps));
          const cible = an.find((a) => (declenche ? /^presente$|^futuro$/ : /^futuro$/).test(a.temps));
          const espFut = /esper/.test(av.slice(-12)) && cible && cible.temps === 'futuro';
          if (cible && !sub && !espFut && !NOMS.has(v.b)) G(v, CONJ.conjuguer(cible.inf, 'subjuntivo')[cible.p].split(' ').pop(), 'verbe', declenche ? 'Cette tournure demande le subjonctif.' : '« cuando » + avenir : le subjonctif présent.', declenche ? 'This structure calls for the subjunctive.' : '“cuando” + future idea: present subjunctive.');
        }
      }
      // Passé + que : subjonctif imparfait
      if (x.b === 'que' && /(?:quería|querían|quise|quiso|pidió|pidieron|pedí|esperaba|esperábamos|era necesario|era importante|para|antes de|dijo) $/i.test(texte.slice(0, x.deb))) {
        let k = i + 1; while (T[k + 1] && T[k + 1].colle && T[k].colle && (CLIT.has(T[k].b) || T[k].b === 'tu' || T[k].b === 'el' || T[k].b in SUJ)) k++;
        const v = T[k], passe = !/(?:para|antes de|dijo) $/i.test(texte.slice(0, x.deb)), an = v && v.colle ? analyses(v.b) : [];
        const a = an.find((z) => (passe ? /^(?:imperfecto|subjuntivo|presente)$/ : /^imperfecto$/).test(z.temps));
        if (a && !/dijo $/i.test(texte.slice(0, x.deb)) && !an.some((z) => z.temps === 'subjImperfecto')) G(v, CONJ.conjuguer(a.inf, 'subjImperfecto')[a.p].split(' ').pop(), 'verbe', 'Au passé, cette tournure demande le subjonctif imparfait.', 'In the past this structure calls for the imperfect subjunctive.');
      }
      // Si + conditionnel ou futur, en tête de proposition
      if (x.b === 'si' && (x.debut || /[,;]\s*$/.test(x.sep))) {
        let k = i + 1; while (T[k + 1] && T[k + 1].colle && T[k].colle && (CLIT.has(T[k].b) || T[k].b === 'tu' || T[k].b === 'el' || T[k].b in SUJ)) k++;
        const v = T[k], a = v && v.colle && analyses(v.b).find((z) => /^(?:condicional|futuro)$/.test(z.temps));
        if (a) G(v, CONJ.conjuguer(a.inf, a.temps === 'futuro' ? 'presente' : 'subjImperfecto')[a.p].split(' ').pop(), 'verbe', a.temps === 'futuro' ? 'Après « si » : jamais le futur, mais le présent.' : 'Après « si » : jamais le conditionnel, mais le subjonctif imparfait.', a.temps === 'futuro' ? 'After “si”: never the future; use the present.' : 'After “si”: never the conditional; use the imperfect subjunctive.');
      }
      // Ayer + présent
      if (/^(?:ayer|anoche|anteayer)$/.test(x.b) && s) {
        let k = i + 1; while (T[k + 1] && T[k + 1].colle && (CLIT.has(T[k].b) || T[k].b === 'tu' || T[k].b === 'el' || T[k].b in SUJ)) k++;
        const v = T[k], an = v.colle ? analyses(v.b) : [];
        if (an.length && an.every((a) => /^(?:presente|imperativo)$/.test(a.temps)) && !NOMS.has(v.b)) { const a = an.find((z) => z.temps === 'presente'); if (a) G(v, CONJ.conjuguer(a.inf, 'indefinido')[a.p].split(' ').pop(), 'verbe', `« ${x.b} » appelle un temps du passé.`, `“${x.b}” calls for a past tense.`); }
      }
    });

    // 3. Orthographe : accents oubliés, formes inventées, mots inconnus
    const vus = new Set();
    T.forEach((x) => {
      if (x.b.length < 2 || connu(x.b)) return;
      if (/^\p{Lu}+$/u.test(x.w) && x.w.length > 1) return;                 // sigle
      const propre = /^\p{Lu}/u.test(x.w) && !x.debut;
      const c = SANS.get(x.b) || (SANS.get(nu(x.b)) || []).concat(LEX.has(nu(x.b)) ? [nu(x.b)] : []);
      if (propre && !(c.length === 1 && NOMS.has(c[0]))) return;             // nom propre
      if (c.length) return G(x, c[0], 'accent', /ñ/.test(c[0]) && !/ñ/.test(x.b) ? 'Il manque le ñ ou un accent.' : 'L’accent écrit est à revoir.', /ñ/.test(c[0]) && !/ñ/.test(x.b) ? 'The ñ or an accent is missing.' : 'Check the written accent.');
      const ff = fausseForme(x.b);
      if (ff) return G(x, ff, 'verbe', 'Forme irrégulière de ce verbe.', 'This verb form is irregular.');
      if (x.debut && /^\p{Lu}/u.test(x.w) && x.sep !== '' && !/[.!?]/.test(x.sep)) return;
      if (vus.has(x.b)) return; vus.add(x.b);
      let proche = '';
      if (x.b.length > 3) for (const m of LEX) if (m.length > 3 && m[0] === x.b[0] && distance1(x.b, m)) { proche = m; if (NOMS.has(m)) break; }
      if (/^\p{Lu}/u.test(x.w) && !proche) return;
      G(x, proche, 'mot', proche ? 'Mot inconnu : voulais-tu écrire celui-ci ?' : 'Ce mot n’est pas dans le lexique du site : vérifie son orthographe.', proche ? 'Unknown word: did you mean this one?' : 'This word isn’t in the site’s lexicon: check its spelling.', false);
    });

    // 4. Ponctuation et majuscules
    const re = /[^.!?…\n]*[.!?…\n]*/g; let ph;
    while ((ph = re.exec(texte)) && ph[0]) {
      const bout = ph[0], t0 = ph.index;
      ['?', '!'].forEach((f) => {
        const o = f === '?' ? '¿' : '¡', k = bout.indexOf(f);
        if (k < 0 || /[«“"]/.test(bout) || bout.slice(0, k).includes('¿') || bout.slice(0, k).includes('¡')) return;
        const ouvert = texte.slice(0, t0 + k); if (ouvert.lastIndexOf(o) > ouvert.lastIndexOf(f)) return;   // ouvert plus haut (¿… ?)
        const q = /[\p{L}\d]+/u.exec(bout); if (!q) return;
        const deb = t0 + q.index, fin = deb + q[0].length;
        out.filter((z) => z.deb === deb && z.fin === fin).forEach((z) => { z.sug = z.sug && o + z.sug; z.ponct = true; });
        if (!out.some((z) => z.ponct && z.deb === deb)) F(deb, fin, o + maj('A', q[0]), 'ponctuation', `Une phrase en « ${f} » s’ouvre avec « ${o} ».`, `A sentence ending in “${f}” opens with “${o}”.`);
      });
    }
    for (const m of texte.matchAll(/(\p{L}) +([!?;:,.])(?!\.)/gu)) F(m.index, m.index + m[0].length, m[1] + m[2], 'ponctuation', 'Pas d’espace avant ce signe en espagnol.', 'No space before this mark in Spanish.');
    for (const m of texte.matchAll(/(^|[.!?]\s+)([¿¡]?)(\p{Ll}\p{L}*)/gu)) { if (/\.\.\s*$/.test(texte.slice(0, m.index + 1))) continue; const deb = m.index + m[0].length - m[3].length; const z = out.find((q) => q.deb === deb); if (z) { if (z.sug) { const c = /^[¿¡]/.test(z.sug) ? 1 : 0; z.sug = z.sug.slice(0, c) + z.sug.charAt(c).toUpperCase() + z.sug.slice(c + 1); } } else F(deb, deb + m[3].length, m[3].charAt(0).toUpperCase() + m[3].slice(1), 'majuscule', 'Une phrase commence par une majuscule.', 'A sentence starts with a capital letter.'); }
    const net = texte.trimEnd();
    if (net.length > 20 && /[\p{L}\d]$/u.test(net) && /[.!?]/.test(net)) { const l = T[T.length - 1]; if (l && l.fin === net.length && !/\n[^\n]{0,30}$/.test(net) && !/^\p{Lu}/u.test(l.w)) F(l.deb, l.fin, l.w + '.', 'ponctuation', 'Il manque le point final.', 'The final full stop is missing.'); }

    return out.sort((a, b) => a.deb - b.deb);
  }
  // Noms employés au pluriel ou finissant par -s au singulier
  const LEXSING = new Set('lunes martes miércoles jueves viernes paraguas cumpleaños crisis análisis virus autobús país mes compás inglés francés interés tenis abrelatas lavavajillas rascacielos bis gas'.split(' '));

  const CONNECT = 'y|pero|porque|además|también|sin embargo|por eso|después|luego|entonces|primero|al final|aunque|cuando|mientras|por un lado|por otro lado|en cambio|así que|por lo tanto|no obstante|es decir|por ejemplo|en primer lugar|ahora bien|de ahí que|dicho esto|en resumen|en definitiva'.split('|');
  // Mesures utiles au bilan : longueur, phrases, connecteurs, mots utiles repris.
  function mesurer(texte, sujet) {
    const n = (texte.match(/[\p{L}\d]+/gu) || []).length;
    const bas = ' ' + texte.toLowerCase().replace(/[^\p{L}\d]+/gu, ' ') + ' ';
    const phrases = (texte.match(/[^.!?…\n]*\p{L}[^.!?…\n]*/gu) || []).length;
    const liens = CONNECT.filter((c) => bas.includes(' ' + c + ' '));
    const utiles = (sujet ? sujet.utiles : []).map((u) => {
      const bouts = u.es.toLowerCase().replace(/[¿?¡!()]/g, '').split(/[…]/).map((b) => b.trim()).filter(Boolean);
      return bouts.every((b) => bas.includes(' ' + b + ' ') || (b.length > 5 && !/ /.test(b) && bas.includes(' ' + b.replace(/[oa]$/, ''))));
    });
    return { n, phrases, liens, utiles };
  }
  const CORRECTEUR = window.CORRECTEUR = { verifier, mesurer, sansModeles: false };
})();
