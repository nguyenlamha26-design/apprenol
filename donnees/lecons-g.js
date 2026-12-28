// =====================================================================
//  Leçons de grammaire supplémentaires (G), A1 → C1, avec leurs exercices de fin de leçon.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const E = (es, fr, en) => ({ es, fr, en });
  const Q = (qfr, qen, choix, bon, efr, een) => ({ q: T(qfr, qen), choix, bon, expl: T(efr, een) });
  const L = (o) => (window.LECONS = (window.LECONS || []).concat(o));
  const X = window.EXOS = window.EXOS || {};
  const trou = (es, fr, en) => ({ t: 'trou', es, fr, en });
  const ordre = (es, fr, en) => ({ t: 'ordre', es, fr, en });
  const trad = (fr, en, ...rep) => ({ t: 'trad', src: { fr, en }, rep });

  // ============================== A1 ==============================
  L({
    id: 'a1-lugar', niveau: 'A1', emoji: '📍', es: 'Preposiciones de lugar',
    titre: T('Dire où se trouvent les choses', 'Saying where things are'),
    resume: T('Sur, sous, devant, derrière, à côté de… avec estar.', 'On, under, in front of, behind, next to… with estar.'),
    sections: [
      { h: T('Les prépositions de lieu', 'Prepositions of place'),
        p: T('On les emploie presque toujours avec <b>estar</b>. Beaucoup se terminent par <b>de</b>.', 'They almost always go with <b>estar</b>. Many end in <b>de</b>.'),
        tab: { tete: ['Español', 'Français', 'English'], lignes: [['en', 'dans, sur', 'in, on'], ['encima de / sobre', 'sur, au-dessus de', 'on top of'], ['debajo de', 'sous', 'under'], ['delante de', 'devant', 'in front of'], ['detrás de', 'derrière', 'behind'], ['al lado de', 'à côté de', 'next to'], ['entre … y …', 'entre … et …', 'between … and …'], ['enfrente de', 'en face de', 'opposite'], ['dentro de / fuera de', 'dedans / dehors', 'inside / outside'], ['cerca de / lejos de', 'près de / loin de', 'near / far from']] },
        ex: [E('El gato está debajo de la mesa.', 'Le chat est sous la table.', 'The cat is under the table.'), E('La farmacia está enfrente del banco.', 'La pharmacie est en face de la banque.', 'The chemist’s is opposite the bank.')] },
      { h: T('De + el = del', 'De + el = del'),
        p: T('Devant <b>el</b>, la préposition <b>de</b> se contracte : <b>del</b>. Pas de contraction avec <i>la, los, las</i>.', 'Before <b>el</b>, <b>de</b> contracts to <b>del</b>. No contraction with <i>la, los, las</i>.'),
        ex: [E('El parque está al lado del colegio.', 'Le parc est à côté de l’école.', 'The park is next to the school.'), E('Vivo cerca de la playa.', 'J’habite près de la plage.', 'I live near the beach.')],
        piege: T('« Sur la table » = <b>en la mesa</b> (le plus courant) ou <b>encima de la mesa</b> (pour insister).', '“On the table” = <b>en la mesa</b> (most common) or <b>encima de la mesa</b> (for emphasis).') },
      { h: T('Avec les pronoms', 'With pronouns'),
        p: T('Après ces prépositions, on utilise <b>mí, ti, él, ella, nosotros…</b>', 'After these prepositions, use <b>mí, ti, él, ella, nosotros…</b>'),
        ex: [E('Mi hermano está detrás de mí.', 'Mon frère est derrière moi.', 'My brother is behind me.'), E('Siéntate al lado de ella.', 'Assieds-toi à côté d’elle.', 'Sit next to her.')],
        astuce: T('Pour demander : <b>¿Dónde está…?</b> Pour répondre : <b>Está + préposition</b>.', 'To ask: <b>¿Dónde está…?</b> To answer: <b>Está + preposition</b>.') },
    ],
    quiz: [
      Q('« Sous le lit »', '“Under the bed”', ['encima de la cama', 'debajo de la cama', 'detrás de la cama'], 1, 'Debajo de = sous.', 'Debajo de = under.'),
      Q('« À côté du cinéma »', '“Next to the cinema”', ['al lado de el cine', 'al lado del cine', 'al lado la cine'], 1, 'De + el = del.', 'De + el = del.'),
      Q('« Derrière moi »', '“Behind me”', ['detrás de me', 'detrás de mí', 'detrás de yo'], 1, 'Après une préposition : mí.', 'After a preposition: mí.'),
      Q('« La banque est en face de la poste. »', '“The bank is opposite the post office.”', ['El banco es enfrente de correos.', 'El banco está enfrente de correos.', 'Hay el banco enfrente de correos.'], 1, 'Situer = estar.', 'Location = estar.'),
      Q('« entre » se dit…', '“between” is…', ['entre', 'dentro', 'encima'], 0, 'Entre … y …', 'Entre … y …'),
    ],
  });
  X['a1-lugar'] = [
    trou('Las llaves están {encima} de la mesa.', 'Les clés sont sur la table.', 'The keys are on the table.'),
    trou('El perro duerme {debajo} de la cama.', 'Le chien dort sous le lit.', 'The dog sleeps under the bed.'),
    trou('El metro está al lado {del} hotel.', 'Le métro est à côté de l’hôtel.', 'The metro is next to the hotel.'),
    trou('Mi casa está {entre} la panadería y el bar.', 'Ma maison est entre la boulangerie et le bar.', 'My house is between the bakery and the bar.'),
    trou('¿{Dónde} está el baño?', 'Où sont les toilettes ?', 'Where is the toilet?'),
    ordre('El coche está delante de la casa.', 'La voiture est devant la maison.', 'The car is in front of the house.'),
    ordre('Vivo lejos del centro.', 'J’habite loin du centre.', 'I live far from the centre.'),
    trad('Le livre est dans le sac.', 'The book is in the bag.', 'El libro está en la mochila.', 'El libro está en el bolso.', 'El libro está dentro de la mochila.'),
    trad('Le café est en face du parc.', 'The café is opposite the park.', 'La cafetería está enfrente del parque.', 'El café está enfrente del parque.'),
  ];

  L({
    id: 'a1-frecuencia', niveau: 'A1', emoji: '🔁', es: 'Expresar la frecuencia',
    titre: T('Toujours, souvent, jamais : la fréquence', 'Always, often, never: frequency'),
    resume: T('Dire à quelle fréquence on fait les choses.', 'Saying how often you do things.'),
    sections: [
      { h: T('Les adverbes de fréquence', 'Adverbs of frequency'),
        tab: { tete: ['', 'Español', 'Français'], lignes: [['100 %', 'siempre', 'toujours'], ['', 'casi siempre', 'presque toujours'], ['', 'normalmente / generalmente', 'normalement'], ['', 'a menudo / muchas veces', 'souvent'], ['', 'a veces', 'parfois'], ['', 'casi nunca', 'presque jamais'], ['0 %', 'nunca', 'jamais']] },
        ex: [E('Siempre desayuno café.', 'Je prends toujours un café au petit-déjeuner.', 'I always have coffee for breakfast.'), E('A veces voy al cine.', 'Parfois je vais au cinéma.', 'Sometimes I go to the cinema.')] },
      { h: T('Nunca : deux places possibles', 'Nunca: two possible positions'),
        p: T('<b>Nunca</b> se place avant le verbe, <b>sans no</b>. S’il est après le verbe, il faut <b>no</b> devant le verbe.', '<b>Nunca</b> goes before the verb, <b>without no</b>. If it comes after the verb, put <b>no</b> before the verb.'),
        ex: [E('Nunca como carne.', 'Je ne mange jamais de viande.', 'I never eat meat.'), E('No como carne nunca.', 'Je ne mange jamais de viande.', 'I never eat meat.')],
        piege: T('Jamais « no nunca como » : c’est soit <b>nunca como</b>, soit <b>no como nunca</b>.', 'Never “no nunca como”: it’s either <b>nunca como</b> or <b>no como nunca</b>.') },
      { h: T('Combien de fois ?', 'How many times?'),
        p: T('<b>todos los días</b> (tous les jours), <b>cada semana</b> (chaque semaine), <b>una vez a la semana</b> (une fois par semaine), <b>dos veces al mes</b> (deux fois par mois), <b>los lunes</b> (le lundi).', '<b>todos los días</b> (every day), <b>cada semana</b> (every week), <b>una vez a la semana</b> (once a week), <b>dos veces al mes</b> (twice a month), <b>los lunes</b> (on Mondays).'),
        ex: [E('Voy al gimnasio tres veces a la semana.', 'Je vais à la salle trois fois par semaine.', 'I go to the gym three times a week.'), E('Los sábados juego al fútbol.', 'Le samedi, je joue au foot.', 'On Saturdays I play football.')],
        astuce: T('Question : <b>¿Con qué frecuencia…?</b> ou <b>¿Cada cuánto…?</b>', 'Question: <b>¿Con qué frecuencia…?</b> or <b>¿Cada cuánto…?</b>') },
    ],
    quiz: [
      Q('« Je ne bois jamais de lait. »', '“I never drink milk.”', ['No nunca bebo leche.', 'Nunca bebo leche.', 'Bebo nunca leche.'], 1, 'Nunca avant le verbe, sans no.', 'Nunca before the verb, no “no”.'),
      Q('« Une fois par semaine »', '“Once a week”', ['una vez a la semana', 'una vez por la semana', 'un tiempo a la semana'], 0, 'Vez = fois.', 'Vez = time (occurrence).'),
      Q('« Le lundi, je travaille. »', '“On Mondays I work.”', ['En lunes trabajo.', 'Los lunes trabajo.', 'El lunes trabajo siempre en.'], 1, 'Habitude : los + jour.', 'Habit: los + day.'),
      Q('« parfois »', '“sometimes”', ['a veces', 'a menudo', 'casi nunca'], 0, 'A veces = parfois.', 'A veces = sometimes.'),
      Q('« Deux fois par mois »', '“Twice a month”', ['dos veces al mes', 'dos veces por mes', 'Les deux sont possibles'], 2, 'Al mes (Espagne) et por mes (Amérique) existent.', 'Al mes (Spain) and por mes (Americas) both exist.'),
    ],
  });
  X['a1-frecuencia'] = [
    trou('{Siempre} me levanto a las siete.', 'Je me lève toujours à sept heures.', 'I always get up at seven.'),
    trou('No veo la tele {nunca}.', 'Je ne regarde jamais la télé.', 'I never watch TV.'),
    trou('Voy a la piscina dos {veces} a la semana.', 'Je vais à la piscine deux fois par semaine.', 'I go swimming twice a week.'),
    trou('Leo el periódico todos los {días}.', 'Je lis le journal tous les jours.', 'I read the paper every day.'),
    trou('{A} veces comemos en un restaurante.', 'Parfois nous mangeons au restaurant.', 'Sometimes we eat at a restaurant.'),
    ordre('Casi nunca tomo café por la noche.', 'Je ne bois presque jamais de café le soir.', 'I hardly ever drink coffee at night.'),
    ordre('Los domingos visito a mis abuelos.', 'Le dimanche, je rends visite à mes grands-parents.', 'On Sundays I visit my grandparents.'),
    trad('Je fais du sport tous les jours.', 'I do sport every day.', 'Hago deporte todos los días.', 'Hago ejercicio todos los días.'),
    trad('Tu vas souvent au cinéma ?', 'Do you often go to the cinema?', '¿Vas a menudo al cine?', '¿Vas mucho al cine?', '¿Vas al cine a menudo?'),
  ];

  // ============================== A2 ==============================
  L({
    id: 'a2-a-personal', niveau: 'A2', emoji: '👤', es: 'La «a» personal',
    titre: T('Le « a » devant les personnes', 'The personal “a”'),
    resume: T('Quand le complément d’objet direct est une personne, on ajoute « a ».', 'When the direct object is a person, add “a”.'),
    sections: [
      { h: T('La règle', 'The rule'),
        p: T('Devant un complément d’objet direct qui désigne une <b>personne précise</b> (ou un animal aimé), on met <b>a</b>. Ce « a » ne se traduit pas.', 'Before a direct object that is a <b>specific person</b> (or a beloved pet), put <b>a</b>. It is not translated.'),
        ex: [E('Veo a María.', 'Je vois María.', 'I see María.'), E('Busco a mi hermano.', 'Je cherche mon frère.', 'I’m looking for my brother.'), E('Quiero mucho a mi perro.', 'J’aime beaucoup mon chien.', 'I love my dog a lot.')] },
      { h: T('Sans « a »', 'Without “a”'),
        p: T('Pas de <b>a</b> devant une chose, ni devant une personne indéterminée, ni après <b>tener</b>.', 'No <b>a</b> before a thing, an unspecified person, or after <b>tener</b>.'),
        ex: [E('Veo la televisión.', 'Je regarde la télévision.', 'I watch TV.'), E('Busco un médico.', 'Je cherche un médecin (n’importe lequel).', 'I’m looking for a doctor (any doctor).'), E('Tengo dos hermanos.', 'J’ai deux frères.', 'I have two brothers.')],
        piege: T('<b>Busco a un médico</b> = un médecin précis que je connais ; <b>busco un médico</b> = n’importe quel médecin.', '<b>Busco a un médico</b> = a particular doctor; <b>busco un médico</b> = any doctor.') },
      { h: T('A + el = al ; alguien, nadie', 'A + el = al; alguien, nadie'),
        p: T('<b>a + el = al</b>. Les pronoms <b>alguien, nadie, quién</b> prennent aussi <b>a</b>.', '<b>a + el = al</b>. The pronouns <b>alguien, nadie, quién</b> also take <b>a</b>.'),
        ex: [E('Llamo al profesor.', 'J’appelle le professeur.', 'I’m calling the teacher.'), E('¿A quién buscas?', 'Qui cherches-tu ?', 'Who are you looking for?'), E('No conozco a nadie.', 'Je ne connais personne.', 'I don’t know anyone.')] },
    ],
    quiz: [
      Q('« J’invite Pablo. »', '“I’m inviting Pablo.”', ['Invito Pablo.', 'Invito a Pablo.', 'Invito al Pablo.'], 1, 'Personne précise → a.', 'Specific person → a.'),
      Q('« Je regarde le film. »', '“I’m watching the film.”', ['Veo a la película.', 'Veo la película.', 'Veo al película.'], 1, 'Une chose : pas de a.', 'A thing: no a.'),
      Q('« J’ai trois enfants. »', '“I have three children.”', ['Tengo a tres hijos.', 'Tengo tres hijos.', 'Tengo de tres hijos.'], 1, 'Pas de a après tener.', 'No a after tener.'),
      Q('« Tu connais le directeur ? »', '“Do you know the manager?”', ['¿Conoces el director?', '¿Conoces al director?', '¿Conoces a el director?'], 1, 'a + el = al.', 'a + el = al.'),
      Q('« Qui as-tu vu ? »', '“Who did you see?”', ['¿Quién viste?', '¿A quién viste?', '¿De quién viste?'], 1, 'Quién complément → a quién.', 'Quién as object → a quién.'),
    ],
  });
  X['a2-a-personal'] = [
    trou('Espero {a} mi madre en la estación.', 'J’attends ma mère à la gare.', 'I’m waiting for my mother at the station.'),
    trou('Visitamos {al} abuelo los domingos.', 'Nous rendons visite au grand-père le dimanche.', 'We visit grandad on Sundays.'),
    trou('¿{A} quién llamas?', 'Qui appelles-tu ?', 'Who are you calling?'),
    trou('No veo {a} nadie en la calle.', 'Je ne vois personne dans la rue.', 'I can’t see anyone in the street.'),
    trou('Necesito {un} fontanero urgente.', 'J’ai besoin d’un plombier d’urgence.', 'I urgently need a plumber.'),
    ordre('Conozco a tu hermana desde hace años.', 'Je connais ta sœur depuis des années.', 'I’ve known your sister for years.'),
    ordre('Ayudo a los vecinos con la compra.', 'J’aide les voisins pour les courses.', 'I help the neighbours with their shopping.'),
    trad('J’aime beaucoup mes amis.', 'I love my friends very much.', 'Quiero mucho a mis amigos.'),
    trad('Je cherche Ana.', 'I’m looking for Ana.', 'Busco a Ana.', 'Estoy buscando a Ana.'),
  ];

  L({
    id: 'a2-soler', niveau: 'A2', emoji: '🕰️', es: 'Soler y las costumbres',
    titre: T('Soler : parler de ses habitudes', 'Soler: talking about habits'),
    resume: T('Avoir l’habitude de… au présent et au passé (solía).', 'To usually do… in the present and the past (solía).'),
    sections: [
      { h: T('Soler + infinitif', 'Soler + infinitive'),
        p: T('<b>Soler</b> (o → ue) + infinitif = avoir l’habitude de, faire d’habitude.', '<b>Soler</b> (o → ue) + infinitive = to usually do, to tend to.'),
        tab: { tete: ['', 'presente', 'imperfecto'], lignes: [['yo', 'suelo', 'solía'], ['tú', 'sueles', 'solías'], ['él / ella / usted', 'suele', 'solía'], ['nosotros', 'solemos', 'solíamos'], ['vosotros', 'soléis', 'solíais'], ['ellos / ustedes', 'suelen', 'solían']] },
        ex: [E('Suelo cenar a las nueve.', 'D’habitude, je dîne à neuf heures.', 'I usually have dinner at nine.'), E('¿Qué sueles hacer el fin de semana?', 'Que fais-tu d’habitude le week-end ?', 'What do you usually do at the weekend?')] },
      { h: T('Les habitudes du passé', 'Past habits'),
        p: T('Pour une habitude passée : <b>solía + infinitif</b>, ou simplement l’<b>imparfait</b>. On ajoute souvent <b>antes</b> ou <b>de pequeño</b>.', 'For a past habit: <b>solía + infinitive</b>, or just the <b>imperfect</b>. Often with <b>antes</b> or <b>de pequeño</b>.'),
        ex: [E('De pequeño solía pasar el verano en el pueblo.', 'Petit, je passais l’été au village.', 'As a child I used to spend the summer in the village.'), E('Antes fumaba, ahora no.', 'Avant je fumais, plus maintenant.', 'I used to smoke; now I don’t.')],
        piege: T('<b>Soler</b> n’existe pas au passé simple : jamais « solí ». On utilise l’imparfait <b>solía</b>.', '<b>Soler</b> has no preterite: never “solí”. Use the imperfect <b>solía</b>.') },
      { h: T('Autres façons de le dire', 'Other ways to say it'),
        p: T('<b>normalmente, por lo general, tener la costumbre de, acostumbrar a</b>.', '<b>normalmente, por lo general, tener la costumbre de, acostumbrar a</b>.'),
        ex: [E('Por lo general, trabajo desde casa.', 'En général, je travaille depuis chez moi.', 'Generally, I work from home.'), E('Tengo la costumbre de leer antes de dormir.', 'J’ai l’habitude de lire avant de dormir.', 'I’m in the habit of reading before bed.')] },
    ],
    quiz: [
      Q('« D’habitude, nous marchons. »', '“We usually walk.”', ['Solemos caminar.', 'Suelemos caminar.', 'Solimos caminar.'], 0, 'Nosotros ne diphtongue pas : solemos.', 'Nosotros has no diphthong: solemos.'),
      Q('« Elle prend d’habitude le bus. »', '“She usually takes the bus.”', ['Suele tomar el autobús.', 'Sola tomar el autobús.', 'Suele toma el autobús.'], 0, 'Soler + infinitif.', 'Soler + infinitive.'),
      Q('« Avant, j’allais à la plage. »', '“I used to go to the beach.”', ['Solí ir a la playa.', 'Solía ir a la playa.', 'Suelo ir a la playa antes.'], 1, 'Habitude passée : solía.', 'Past habit: solía.'),
      Q('Soler est un verbe…', 'Soler is a verb…', ['o → ue', 'e → ie', 'régulier'], 0, 'suelo, sueles…', 'suelo, sueles…'),
      Q('« Ils dînent d’habitude tard. »', '“They usually have dinner late.”', ['Suelen cenar tarde.', 'Solen cenar tarde.', 'Suelan cenar tarde.'], 0, 'Ellos → suelen.', 'Ellos → suelen.'),
    ],
  });
  X['a2-soler'] = [
    trou('Mi padre {suele} leer el periódico por la mañana.', 'Mon père lit d’habitude le journal le matin.', 'My father usually reads the paper in the morning.'),
    trou('¿Tú {sueles} salir los viernes?', 'Tu sors d’habitude le vendredi ?', 'Do you usually go out on Fridays?'),
    trou('Nosotros {solemos} comer a las dos.', 'Nous mangeons d’habitude à deux heures.', 'We usually eat at two.'),
    trou('De niña, {solía} jugar en la calle.', 'Petite, je jouais dans la rue.', 'As a girl I used to play in the street.'),
    trou('Antes mis abuelos {solían} venir en Navidad.', 'Avant, mes grands-parents venaient à Noël.', 'My grandparents used to come at Christmas.'),
    ordre('No suelo ver la televisión.', 'D’habitude je ne regarde pas la télévision.', 'I don’t usually watch TV.'),
    ordre('Por lo general me acuesto temprano.', 'En général je me couche tôt.', 'Generally I go to bed early.'),
    trad('D’habitude je bois du thé.', 'I usually drink tea.', 'Suelo tomar té.', 'Suelo beber té.', 'Normalmente tomo té.'),
    trad('Avant, nous vivions à Lima.', 'We used to live in Lima.', 'Antes vivíamos en Lima.', 'Solíamos vivir en Lima.'),
  ];

  // ============================== B1 ==============================
  L({
    id: 'b1-preposiciones', niveau: 'B1', emoji: '🧭', es: 'A, en, de, desde, hasta',
    titre: T('Les prépositions de mouvement et de temps', 'Prepositions of movement and time'),
    resume: T('Aller à, être en, venir de, depuis, jusqu’à, entre.', 'Going to, being in, coming from, from/since, until, between.'),
    sections: [
      { h: T('A (direction) / en (lieu)', 'A (direction) / en (place)'),
        p: T('Avec un verbe de mouvement, la destination prend <b>a</b> ; l’endroit où l’on est prend <b>en</b>.', 'With movement verbs, the destination takes <b>a</b>; where you are takes <b>en</b>.'),
        ex: [E('Voy a Madrid.', 'Je vais à Madrid.', 'I’m going to Madrid.'), E('Vivo en Madrid.', 'J’habite à Madrid.', 'I live in Madrid.'), E('Llegamos a casa a las diez.', 'Nous sommes arrivés à la maison à dix heures.', 'We got home at ten.')],
        piege: T('<b>Llegar a</b>, jamais « llegar en » : <i>llegué a Lima</i>. Le moyen de transport prend <b>en</b> : <i>en tren, en coche</i> (mais <b>a pie, a caballo</b>).', '<b>Llegar a</b>, never “llegar en”: <i>llegué a Lima</i>. Transport takes <b>en</b>: <i>en tren, en coche</i> (but <b>a pie, a caballo</b>).') },
      { h: T('De / desde ; a / hasta', 'De / desde; a / hasta'),
        p: T('<b>de … a …</b> est neutre ; <b>desde … hasta …</b> insiste sur le point de départ et la limite.', '<b>de … a …</b> is neutral; <b>desde … hasta …</b> stresses the starting point and the limit.'),
        ex: [E('Trabajo de nueve a cinco.', 'Je travaille de neuf à cinq heures.', 'I work from nine to five.'), E('Caminamos desde la playa hasta el faro.', 'Nous avons marché depuis la plage jusqu’au phare.', 'We walked all the way from the beach to the lighthouse.'), E('Vengo de Colombia.', 'Je viens de Colombie.', 'I come from Colombia.')] },
      { h: T('Le temps : en, a, por, dentro de', 'Time: en, a, por, dentro de'),
        tab: { tete: ['Español', 'Exemple', 'Français'], lignes: [['a + heure', 'a las tres', 'à trois heures'], ['en + mois / saison / année', 'en mayo, en 2020', 'en mai, en 2020'], ['por la mañana / tarde / noche', 'por la tarde', 'l’après-midi'], ['dentro de + durée', 'dentro de dos días', 'dans deux jours'], ['hace + durée', 'hace un año', 'il y a un an']] },
        ex: [E('El tren sale dentro de diez minutos.', 'Le train part dans dix minutes.', 'The train leaves in ten minutes.')],
        astuce: T('Pour un jour : pas de préposition. <i>El lunes</i> = lundi (ce lundi-là).', 'For a day: no preposition. <i>El lunes</i> = on Monday.') },
    ],
    quiz: [
      Q('« Je suis arrivé à Quito hier. »', '“I arrived in Quito yesterday.”', ['Llegué en Quito ayer.', 'Llegué a Quito ayer.', 'Llegué de Quito ayer.'], 1, 'Llegar a.', 'Llegar a.'),
      Q('« Je vais au travail à pied. »', '“I walk to work.”', ['Voy al trabajo en pie.', 'Voy al trabajo a pie.', 'Voy en el trabajo a pie.'], 1, 'A pie.', 'A pie.'),
      Q('« Dans une semaine »', '“In a week (from now)”', ['en una semana', 'dentro de una semana', 'Les deux selon le sens'], 2, 'Dentro de = à partir de maintenant ; en = durée nécessaire.', 'Dentro de = from now; en = time needed.'),
      Q('« Le magasin est ouvert de 10 h à 20 h. »', '“The shop is open from 10 to 8.”', ['de diez a ocho', 'desde diez a ocho', 'de diez hasta en ocho'], 0, 'De … a … (ou desde … hasta …).', 'De … a … (or desde … hasta …).'),
      Q('« Il y a deux ans »', '“Two years ago”', ['hace dos años', 'desde dos años', 'dentro de dos años'], 0, 'Hace + durée.', 'Hace + time.'),
    ],
  });
  X['b1-preposiciones'] = [
    trou('Mañana voy {a} la playa con mis primos.', 'Demain je vais à la plage avec mes cousins.', 'Tomorrow I’m going to the beach with my cousins.'),
    trou('Mi hermana vive {en} Valencia.', 'Ma sœur vit à Valence.', 'My sister lives in Valencia.'),
    trou('Fuimos {en} tren hasta Sevilla.', 'Nous sommes allés en train jusqu’à Séville.', 'We went by train to Seville.'),
    trou('La reunión empieza {a} las cuatro.', 'La réunion commence à quatre heures.', 'The meeting starts at four.'),
    trou('Te llamo {dentro} de una hora.', 'Je t’appelle dans une heure.', 'I’ll call you in an hour.'),
    trou('Estudio aquí {desde} septiembre.', 'J’étudie ici depuis septembre.', 'I’ve been studying here since September.'),
    ordre('Caminamos desde el hotel hasta el museo.', 'Nous avons marché de l’hôtel jusqu’au musée.', 'We walked from the hotel to the museum.'),
    ordre('Llegaron a Bogotá por la noche.', 'Ils sont arrivés à Bogotá le soir.', 'They arrived in Bogotá at night.'),
    trad('Je viens du Mexique.', 'I come from Mexico.', 'Vengo de México.', 'Soy de México.'),
    trad('Nous partons dans trois jours.', 'We leave in three days.', 'Salimos dentro de tres días.', 'Nos vamos dentro de tres días.'),
  ];

  L({
    id: 'b1-exclamaciones', niveau: 'B1', emoji: '😮', es: 'Las exclamaciones',
    titre: T('S’exclamer : ¡Qué…!, ¡Cuánto…!, ¡Cómo…!', 'Exclaiming: ¡Qué…!, ¡Cuánto…!, ¡Cómo…!'),
    resume: T('Exprimer la surprise, l’admiration ou l’agacement avec naturel.', 'Expressing surprise, admiration or annoyance naturally.'),
    sections: [
      { h: T('¡Qué + adjectif / nom / adverbe!', '¡Qué + adjective / noun / adverb!'),
        p: T('La structure la plus fréquente. Avec un nom accompagné d’un adjectif : <b>¡Qué + nom + tan / más + adjectif!</b>', 'The most common structure. With a noun plus adjective: <b>¡Qué + noun + tan / más + adjective!</b>'),
        ex: [E('¡Qué bonito!', 'Comme c’est joli !', 'How lovely!'), E('¡Qué calor!', 'Quelle chaleur !', 'It’s so hot!'), E('¡Qué día tan largo!', 'Quelle longue journée !', 'What a long day!'), E('¡Qué bien cantas!', 'Comme tu chantes bien !', 'You sing so well!')],
        piege: T('Pas d’article : <b>¡Qué sorpresa!</b>, jamais « ¡Qué una sorpresa! ».', 'No article: <b>¡Qué sorpresa!</b>, never “¡Qué una sorpresa!”.') },
      { h: T('¡Cuánto…! et ¡Cómo…!', '¡Cuánto…! and ¡Cómo…!'),
        p: T('<b>Cuánto</b> (accordé) pour la quantité ; <b>cómo</b> + verbe pour la manière ou l’intensité.', '<b>Cuánto</b> (agreeing) for quantity; <b>cómo</b> + verb for manner or intensity.'),
        ex: [E('¡Cuánta gente!', 'Que de monde !', 'So many people!'), E('¡Cuántos libros tienes!', 'Que de livres tu as !', 'You have so many books!'), E('¡Cómo llueve!', 'Qu’est-ce qu’il pleut !', 'It’s really pouring!')] },
      { h: T('Lo + adjectif + que', 'Lo + adjective + que'),
        p: T('Pour insister sur une qualité : <b>¡Lo + adjectif / adverbe + que + verbe!</b> L’adjectif s’accorde.', 'To stress a quality: <b>¡Lo + adjective / adverb + que + verb!</b> The adjective agrees.'),
        ex: [E('¡Lo guapa que estás!', 'Qu’est-ce que tu es belle !', 'You look so good!'), E('¡Lo bien que lo pasamos!', 'Qu’est-ce qu’on s’est amusés !', 'We had such a great time!')],
        astuce: T('À l’écrit, on met le point d’exclamation au début aussi : <b>¡…!</b>, et <b>qué, cuánto, cómo</b> portent un accent.', 'In writing, use the opening mark too: <b>¡…!</b>, and <b>qué, cuánto, cómo</b> take an accent.') },
    ],
    quiz: [
      Q('« Quelle surprise ! »', '“What a surprise!”', ['¡Qué una sorpresa!', '¡Qué sorpresa!', '¡Cuánta sorpresa!'], 1, 'Pas d’article après qué.', 'No article after qué.'),
      Q('« Quel beau paysage ! »', '“What a beautiful landscape!”', ['¡Qué paisaje tan bonito!', '¡Qué tan bonito paisaje!', '¡Cómo paisaje bonito!'], 0, 'Qué + nom + tan + adj.', 'Qué + noun + tan + adj.'),
      Q('« Que de voitures ! »', '“So many cars!”', ['¡Cuánto coches!', '¡Cuántos coches!', '¡Qué muchos coches!'], 1, 'Cuánto s’accorde.', 'Cuánto agrees.'),
      Q('« Qu’est-ce que tu parles vite ! »', '“You talk so fast!”', ['¡Cómo hablas de rápido!', '¡Qué rápido hablas!', '¡Cuánto rápido hablas!'], 1, 'Qué + adverbe + verbe.', 'Qué + adverb + verb.'),
      Q('« Qu’est-ce qu’elles sont fatiguées ! »', '“They’re so tired!”', ['¡Lo cansado que están!', '¡Lo cansadas que están!', '¡Qué cansadas que están!'], 1, 'Lo + adjectif accordé + que.', 'Lo + agreeing adjective + que.'),
    ],
  });
  X['b1-exclamaciones'] = [
    trou('¡{Qué} frío hace hoy!', 'Quel froid aujourd’hui !', 'It’s so cold today!'),
    trou('¡{Cuánta} comida has preparado!', 'Que de nourriture tu as préparée !', 'You’ve made so much food!'),
    trou('¡Qué película {tan} aburrida!', 'Quel film ennuyeux !', 'What a boring film!'),
    trou('¡{Cómo} corre ese niño!', 'Qu’est-ce qu’il court vite, ce petit !', 'That boy runs so fast!'),
    trou('¡{Lo} difícil que es este examen!', 'Qu’est-ce que cet examen est difficile !', 'This exam is so hard!'),
    ordre('¡Qué bien habla español tu amigo!', 'Comme ton ami parle bien espagnol !', 'Your friend speaks Spanish so well!'),
    ordre('¡Cuántas veces te lo he dicho!', 'Combien de fois je te l’ai dit !', 'How many times have I told you!'),
    trad('Quelle chance !', 'What luck!', '¡Qué suerte!'),
    trad('Comme c’est cher !', 'It’s so expensive!', '¡Qué caro!', '¡Qué caro es!', '¡Lo caro que es!'),
  ];

  // ============================== B2 ==============================
  L({
    id: 'b2-lo-neutro', niveau: 'B2', emoji: '🔘', es: 'El artículo neutro «lo»',
    titre: T('« Lo » : le neutre', '“Lo”: the neuter article'),
    resume: T('Lo bueno, lo que, lo de, lo + adjectif + que : parler d’idées et de situations.', 'Lo bueno, lo que, lo de, lo + adjective + que: talking about ideas and situations.'),
    sections: [
      { h: T('Lo + adjectif = ce qui est…', 'Lo + adjective = the … thing'),
        p: T('<b>Lo</b> + adjectif masculin singulier transforme la qualité en idée générale.', '<b>Lo</b> + masculine singular adjective turns a quality into a general idea.'),
        ex: [E('Lo bueno de vivir aquí es el clima.', 'Ce qui est bien quand on vit ici, c’est le climat.', 'The good thing about living here is the weather.'), E('Lo importante es participar.', 'L’important, c’est de participer.', 'The important thing is to take part.'), E('Lo peor ya pasó.', 'Le pire est passé.', 'The worst is over.')] },
      { h: T('Lo que / lo de', 'Lo que / lo de'),
        p: T('<b>Lo que</b> = ce que / ce qui. <b>Lo de</b> + nom ou infinitif = l’histoire de, l’affaire de.', '<b>Lo que</b> = what / that which. <b>Lo de</b> + noun or infinitive = the business about, the matter of.'),
        ex: [E('No entiendo lo que dices.', 'Je ne comprends pas ce que tu dis.', 'I don’t understand what you’re saying.'), E('Lo que más me gusta es viajar.', 'Ce qui me plaît le plus, c’est voyager.', 'What I like most is travelling.'), E('¿Te enteraste de lo de Marta?', 'Tu as appris l’histoire de Marta ?', 'Did you hear about Marta?')],
        piege: T('Après une préposition, gardez la préposition devant : <i>Pienso <b>en lo que</b> me dijiste</i> (je pense à ce que tu m’as dit).', 'After a preposition, keep it in front: <i>Pienso <b>en lo que</b> me dijiste</i> (I’m thinking about what you told me).') },
      { h: T('Lo + adjectif / adverbe + que : l’intensité', 'Lo + adjective / adverb + que: intensity'),
        p: T('Ici l’adjectif <b>s’accorde</b> : <i>No sabes lo cansada que estoy</i>. Très fréquent après <b>no sabes, ya verás, me sorprende</b>.', 'Here the adjective <b>agrees</b>: <i>No sabes lo cansada que estoy</i>. Very common after <b>no sabes, ya verás, me sorprende</b>.'),
        ex: [E('No te imaginas lo difíciles que fueron esos años.', 'Tu n’imagines pas à quel point ces années ont été difficiles.', 'You can’t imagine how hard those years were.'), E('Me sorprende lo rápido que aprendes.', 'Je suis surpris de la vitesse à laquelle tu apprends.', 'I’m surprised how quickly you learn.')] },
    ],
    quiz: [
      Q('« Le plus difficile, c’est de commencer. »', '“The hardest thing is starting.”', ['El más difícil es empezar.', 'Lo más difícil es empezar.', 'La más difícil es empezar.'], 1, 'Idée générale → lo.', 'General idea → lo.'),
      Q('« Ce que tu veux »', '“What you want”', ['lo que quieres', 'el que quieres', 'que quieres'], 0, 'Lo que = ce que.', 'Lo que = what.'),
      Q('« Tu ne sais pas à quel point elles sont heureuses. »', '“You don’t know how happy they are.”', ['No sabes lo feliz que están.', 'No sabes lo felices que están.', 'No sabes qué felices están lo.'], 1, 'L’adjectif s’accorde.', 'The adjective agrees.'),
      Q('« L’histoire de l’accident »', '“The accident business”', ['lo del accidente', 'el del accidente', 'lo que accidente'], 0, 'Lo de + nom.', 'Lo de + noun.'),
      Q('« Je pense à ce que tu as dit. »', '“I’m thinking about what you said.”', ['Pienso lo que dijiste.', 'Pienso en lo que dijiste.', 'Pienso en que dijiste.'], 1, 'Pensar en + lo que.', 'Pensar en + lo que.'),
    ],
  });
  X['b2-lo-neutro'] = [
    trou('{Lo} mejor del viaje fue la comida.', 'Le meilleur du voyage, c’était la nourriture.', 'The best thing about the trip was the food.'),
    trou('Haz lo {que} quieras.', 'Fais ce que tu veux.', 'Do whatever you like.'),
    trou('¿Ya sabes lo {de} Juan y Elena?', 'Tu es au courant pour Juan et Elena ?', 'Have you heard about Juan and Elena?'),
    trou('No sabes lo {cansados} que estamos.', 'Tu ne sais pas à quel point nous sommes fatigués.', 'You don’t know how tired we are.'),
    trou('Lo {que} más me preocupa es el precio.', 'Ce qui m’inquiète le plus, c’est le prix.', 'What worries me most is the price.'),
    ordre('Lo importante es que estés bien.', 'L’important, c’est que tu ailles bien.', 'The important thing is that you’re OK.'),
    ordre('Me encanta lo bien que cocina tu padre.', 'J’adore à quel point ton père cuisine bien.', 'I love how well your father cooks.'),
    trad('Le pire, c’est l’attente.', 'The worst thing is the waiting.', 'Lo peor es la espera.', 'Lo peor es esperar.'),
    trad('Je ne comprends pas ce qui se passe.', 'I don’t understand what’s happening.', 'No entiendo lo que pasa.', 'No entiendo lo que está pasando.'),
  ];

  L({
    id: 'b2-temporales', niveau: 'B2', emoji: '⏳', es: 'Oraciones temporales',
    titre: T('Quand, dès que, avant que : indicatif ou subjonctif ?', 'When, as soon as, before: indicative or subjunctive?'),
    resume: T('Le futur après cuando, en cuanto, hasta que… se dit au subjonctif.', 'The future after cuando, en cuanto, hasta que… uses the subjunctive.'),
    sections: [
      { h: T('Habitude ou passé → indicatif', 'Habit or past → indicative'),
        p: T('Avec <b>cuando, en cuanto, mientras, hasta que, siempre que</b>, on met l’<b>indicatif</b> si l’action est habituelle ou déjà réalisée.', 'With <b>cuando, en cuanto, mientras, hasta que, siempre que</b>, use the <b>indicative</b> if the action is habitual or already happened.'),
        ex: [E('Cuando llego a casa, me ducho.', 'Quand j’arrive à la maison, je me douche.', 'When I get home, I have a shower.'), E('En cuanto lo vi, lo reconocí.', 'Dès que je l’ai vu, je l’ai reconnu.', 'As soon as I saw him, I recognised him.')] },
      { h: T('Futur → subjonctif présent', 'Future → present subjunctive'),
        p: T('Si l’action est <b>à venir</b>, on emploie le <b>subjonctif</b> (jamais le futur, contrairement au français).', 'If the action is <b>still to come</b>, use the <b>subjunctive</b> (never the future, unlike French).'),
        ex: [E('Cuando llegues, llámame.', 'Quand tu arriveras, appelle-moi.', 'When you arrive, call me.'), E('Te esperaré hasta que termines.', 'Je t’attendrai jusqu’à ce que tu finisses.', 'I’ll wait until you finish.'), E('En cuanto tenga tiempo, te escribo.', 'Dès que j’aurai le temps, je t’écris.', 'As soon as I have time, I’ll write.')],
        piege: T('« Quand j’aurai fini » = <b>cuando haya terminado</b> ou <b>cuando termine</b>, jamais « cuando terminaré ».', '“When I’ve finished” = <b>cuando haya terminado</b> or <b>cuando termine</b>, never “cuando terminaré”.') },
      { h: T('Antes de que : toujours subjonctif', 'Antes de que: always subjunctive'),
        p: T('<b>Antes de que</b> prend toujours le subjonctif. Avec le même sujet, on préfère l’infinitif : <b>antes de / después de + infinitif</b>.', '<b>Antes de que</b> always takes the subjunctive. With the same subject, use the infinitive: <b>antes de / después de + infinitive</b>.'),
        ex: [E('Vámonos antes de que empiece a llover.', 'Partons avant qu’il commence à pleuvoir.', 'Let’s go before it starts raining.'), E('Lávate las manos antes de comer.', 'Lave-toi les mains avant de manger.', 'Wash your hands before eating.'), E('Salieron antes de que yo llegara.', 'Ils sont partis avant que j’arrive.', 'They left before I arrived.')],
        astuce: T('Au passé, le subjonctif passe à l’imparfait : <i>antes de que <b>llegara</b></i>.', 'In the past, the subjunctive becomes imperfect: <i>antes de que <b>llegara</b></i>.') },
    ],
    quiz: [
      Q('« Quand je serai grand, je serai médecin. »', '“When I grow up, I’ll be a doctor.”', ['Cuando seré mayor…', 'Cuando sea mayor…', 'Cuando soy mayor…'], 1, 'Futur → subjonctif.', 'Future → subjunctive.'),
      Q('« Quand il pleut, je prends le bus. »', '“When it rains, I take the bus.”', ['Cuando llueve…', 'Cuando llueva…', 'Cuando lloverá…'], 0, 'Habitude → indicatif.', 'Habit → indicative.'),
      Q('« Avant que tu partes »', '“Before you leave”', ['antes de que te vas', 'antes de que te vayas', 'antes de irte tú que'], 1, 'Antes de que + subjonctif.', 'Antes de que + subjunctive.'),
      Q('« Dès que je l’ai su, je t’ai appelé. »', '“As soon as I found out, I called you.”', ['En cuanto lo supe…', 'En cuanto lo sepa…', 'En cuanto lo sabré…'], 0, 'Passé → indicatif.', 'Past → indicative.'),
      Q('« Après avoir dîné, nous sommes sortis. »', '“After having dinner, we went out.”', ['Después de que cenamos…', 'Después de cenar…', 'Les deux sont possibles'], 2, 'Même sujet : l’infinitif est plus naturel, mais l’indicatif passé est correct.', 'Same subject: the infinitive is more natural, but the past indicative is correct.'),
    ],
  });
  X['b2-temporales'] = [
    trou('Cuando {tengas} tiempo, ven a verme.', 'Quand tu auras le temps, viens me voir.', 'When you have time, come and see me.'),
    trou('Siempre me llama cuando {sale} del trabajo.', 'Il m’appelle toujours quand il sort du travail.', 'He always calls me when he leaves work.'),
    trou('No me iré hasta que me {expliques} todo.', 'Je ne partirai pas tant que tu ne m’auras pas tout expliqué.', 'I won’t leave until you explain everything.'),
    trou('Termina la tarea antes de que {vuelva} tu madre.', 'Finis tes devoirs avant que ta mère revienne.', 'Finish your homework before your mother gets back.'),
    trou('En cuanto {llegó} el médico, todos se calmaron.', 'Dès que le médecin est arrivé, tout le monde s’est calmé.', 'As soon as the doctor arrived, everyone calmed down.'),
    trou('Nos fuimos antes de que {empezara} la tormenta.', 'Nous sommes partis avant que l’orage commence.', 'We left before the storm started.'),
    ordre('Te escribiré en cuanto llegue a Lima.', 'Je t’écrirai dès que j’arriverai à Lima.', 'I’ll write as soon as I get to Lima.'),
    ordre('Mientras estudies, no te molestaré.', 'Tant que tu étudies, je ne te dérangerai pas.', 'While you’re studying, I won’t disturb you.'),
    trad('Quand j’aurai l’argent, j’achèterai une voiture.', 'When I have the money, I’ll buy a car.', 'Cuando tenga el dinero, compraré un coche.', 'Cuando tenga el dinero, me compraré un coche.', 'Cuando tenga el dinero, compraré un carro.'),
  ];

  // ============================== C1 ==============================
  L({
    id: 'c1-acentuacion', niveau: 'C1', emoji: '✒️', es: 'La tilde diacrítica',
    titre: T('L’accent diacritique et les cas difficiles', 'The diacritic accent and tricky cases'),
    resume: T('Tú / tu, más / mas, solo, aun / aún, porqué… : écrire sans faute.', 'Tú / tu, más / mas, solo, aun / aún, porqué…: writing accurately.'),
    sections: [
      { h: T('Les paires à connaître', 'The pairs to know'),
        p: T('L’accent <b>diacritique</b> distingue deux mots qui s’écrivent pareil mais n’ont pas la même fonction.', 'The <b>diacritic</b> accent tells apart two words spelt the same but with different functions.'),
        tab: { tete: ['Avec accent', 'Sans accent'], lignes: [['tú (pronom) : <i>tú sabes</i>', 'tu (possessif) : <i>tu casa</i>'], ['él (pronom) : <i>es para él</i>', 'el (article) : <i>el libro</i>'], ['mí (pronom) : <i>para mí</i>', 'mi (possessif, note) : <i>mi coche</i>'], ['sí (oui, soi) : <i>sí, claro</i>', 'si (si, note) : <i>si quieres</i>'], ['sé (saber, ser) : <i>no sé</i>', 'se (pronom) : <i>se llama</i>'], ['té (boisson)', 'te (pronom)'], ['dé (dar) : <i>que me dé</i>', 'de (préposition)'], ['más (plus)', 'mas (mais, littéraire)']] },
        ex: [E('Tú tienes tu opinión y yo la mía.', 'Toi, tu as ton opinion et moi la mienne.', 'You have your opinion and I have mine.'), E('Si quieres, dile que sí.', 'Si tu veux, dis-lui oui.', 'If you like, tell him yes.')] },
      { h: T('Interrogatifs et exclamatifs', 'Interrogatives and exclamatives'),
        p: T('<b>qué, quién, cómo, cuándo, dónde, cuánto, cuál</b> portent un accent dans les questions et exclamations, <b>même indirectes</b>.', '<b>qué, quién, cómo, cuándo, dónde, cuánto, cuál</b> take an accent in questions and exclamations, <b>even indirect ones</b>.'),
        ex: [E('No sé dónde vive.', 'Je ne sais pas où il habite.', 'I don’t know where he lives.'), E('La ciudad donde vivo es pequeña.', 'La ville où j’habite est petite.', 'The town where I live is small.'), E('¿Por qué no vienes? — Porque estoy cansado.', 'Pourquoi tu ne viens pas ? — Parce que je suis fatigué.', 'Why aren’t you coming? — Because I’m tired.')],
        piege: T('Quatre formes : <b>por qué</b> (pourquoi), <b>porque</b> (parce que), <b>el porqué</b> (la raison), <b>por que</b> (par lequel / pour que, rare).', 'Four forms: <b>por qué</b> (why), <b>porque</b> (because), <b>el porqué</b> (the reason), <b>por que</b> (for which / so that, rare).') },
      { h: T('Solo, aun / aún, demostrativos', 'Solo, aun / aún, demonstratives'),
        p: T('Depuis 2010, la RAE recommande d’écrire <b>solo</b> et <b>este, ese, aquel</b> sans accent. <b>Aún</b> (= todavía) garde l’accent ; <b>aun</b> (= incluso) n’en a pas.', 'Since 2010 the RAE recommends writing <b>solo</b> and <b>este, ese, aquel</b> without an accent. <b>Aún</b> (= todavía) keeps it; <b>aun</b> (= incluso) doesn’t.'),
        ex: [E('Aún no ha llegado.', 'Il n’est pas encore arrivé.', 'He hasn’t arrived yet.'), E('Aun así, lo intentaré.', 'Même ainsi, j’essaierai.', 'Even so, I’ll try.'), E('Solo quiero descansar.', 'Je veux seulement me reposer.', 'I just want to rest.')],
        astuce: T('Les monosyllabes comme <b>fue, dio, vio, fe, ti</b> ne prennent jamais d’accent.', 'Monosyllables such as <b>fue, dio, vio, fe, ti</b> never take an accent.') },
    ],
    quiz: [
      Q('« Ce cadeau est pour toi. »', '“This present is for you.”', ['Este regalo es para tí.', 'Este regalo es para ti.', 'Este regalo es para tu.'], 1, 'Ti n’a jamais d’accent.', 'Ti never has an accent.'),
      Q('« Je ne sais pas quoi faire. »', '“I don’t know what to do.”', ['No se que hacer.', 'No sé qué hacer.', 'No sé que hacer.'], 1, 'Sé (saber) et qué (interrogatif indirect).', 'Sé (saber) and qué (indirect question).'),
      Q('« Il ne pleut pas encore. »', '“It isn’t raining yet.”', ['Aun no llueve.', 'Aún no llueve.', 'Aúun no llueve.'], 1, 'Aún = todavía.', 'Aún = todavía.'),
      Q('« Explique-moi la raison. »', '“Explain the reason to me.”', ['Explícame el porqué.', 'Explícame el por qué.', 'Explícame el porque.'], 0, 'Nom : el porqué.', 'Noun: el porqué.'),
      Q('« Ton frère et lui »', '“Your brother and him”', ['tú hermano y él', 'tu hermano y él', 'tu hermano y el'], 1, 'Tu possessif, él pronom.', 'Tu possessive, él pronoun.'),
    ],
  });
  X['c1-acentuacion'] = [
    trou('{Tú} siempre llegas tarde.', 'Toi, tu arrives toujours en retard.', 'You’re always late.'),
    trou('¿Me das {tu} número?', 'Tu me donnes ton numéro ?', 'Will you give me your number?'),
    trou('No {sé} si vendrá.', 'Je ne sais pas s’il viendra.', 'I don’t know if he’ll come.'),
    trou('Pregúntale {cuándo} sale el tren.', 'Demande-lui quand part le train.', 'Ask him when the train leaves.'),
    trou('{Aún} no he terminado el informe.', 'Je n’ai pas encore fini le rapport.', 'I haven’t finished the report yet.'),
    trou('Llegó tarde {porque} perdió el autobús.', 'Il est arrivé en retard parce qu’il a raté le bus.', 'He was late because he missed the bus.'),
    trou('Esa carta es para {mí}.', 'Cette lettre est pour moi.', 'That letter is for me.'),
    ordre('No entiendo el porqué de su decisión.', 'Je ne comprends pas la raison de sa décision.', 'I don’t understand the reason for her decision.'),
    trad('Je veux seulement un thé.', 'I only want a tea.', 'Solo quiero un té.', 'Sólo quiero un té.'),
  ];

  L({
    id: 'c1-gerundio-participio', niveau: 'C1', emoji: '🪶', es: 'Gerundio y participio en la frase',
    titre: T('Bien employer le gérondif et le participe', 'Using the gerund and participle well'),
    resume: T('Gérondif correct ou fautif, participe absolu : la syntaxe d’un texte soigné.', 'Correct vs incorrect gerunds, the absolute participle: the syntax of polished writing.'),
    sections: [
      { h: T('Le gérondif : simultanéité ou manière', 'The gerund: simultaneity or manner'),
        p: T('Le gérondif exprime une action <b>simultanée</b> ou <b>antérieure immédiate</b>, la manière ou la cause.', 'The gerund expresses a <b>simultaneous</b> or <b>immediately preceding</b> action, manner or cause.'),
        ex: [E('Aprendí inglés viendo series.', 'J’ai appris l’anglais en regardant des séries.', 'I learnt English by watching series.'), E('Estando en Lima, conocí a mi socio.', 'Alors que j’étais à Lima, j’ai rencontré mon associé.', 'While in Lima, I met my business partner.'), E('Siendo tan tarde, mejor nos quedamos.', 'Comme il est si tard, mieux vaut rester.', 'It being so late, we’d better stay.')] },
      { h: T('Les gérondifs fautifs', 'Incorrect gerunds'),
        p: T('Deux erreurs classiques, fréquentes dans la presse : le gérondif de <b>postériorité</b> et le gérondif <b>adjectival</b> (calque de l’anglais).', 'Two classic mistakes, common in the press: the gerund of <b>subsequent action</b> and the <b>adjectival</b> gerund (an English calque).'),
        ex: [E('Estudió en Salamanca y después se trasladó a Madrid.', 'Il a étudié à Salamanque puis a déménagé à Madrid.', 'He studied in Salamanca and later moved to Madrid.'), E('Recibí una caja que contenía libros.', 'J’ai reçu une boîte contenant des livres.', 'I received a box containing books.')],
        piege: T('À éviter : « Estudió en Salamanca, <s>trasladándose</s> después a Madrid » (postériorité) et « una caja <s>conteniendo</s> libros » (adjectival). On utilise <b>y + verbe</b> ou une <b>relative</b>.', 'Avoid: “Estudió en Salamanca, <s>trasladándose</s> después a Madrid” (subsequent action) and “una caja <s>conteniendo</s> libros” (adjectival). Use <b>y + verb</b> or a <b>relative clause</b>.') },
      { h: T('Le participe absolu', 'The absolute participle'),
        p: T('<b>Participe + nom</b> en tête de phrase, accordé avec le nom, pour une action <b>terminée</b> avant la principale. Registre soutenu.', '<b>Participle + noun</b> at the start, agreeing with the noun, for an action <b>completed</b> before the main clause. Formal register.'),
        ex: [E('Terminada la reunión, todos se fueron.', 'Une fois la réunion terminée, tout le monde est parti.', 'Once the meeting was over, everyone left.'), E('Aprobados los presupuestos, comenzarán las obras.', 'Une fois le budget voté, les travaux commenceront.', 'Once the budget is approved, work will begin.'), E('Dicho esto, pasemos al siguiente punto.', 'Ceci dit, passons au point suivant.', 'That said, let’s move on to the next point.')],
        astuce: T('Équivalents moins formels : <b>una vez que + verbe</b>, <b>después de + infinitif</b>.', 'Less formal equivalents: <b>una vez que + verb</b>, <b>después de + infinitive</b>.') },
    ],
    quiz: [
      Q('Quelle phrase est correcte ?', 'Which sentence is correct?', ['Se cayó, rompiéndose la pierna al día siguiente.', 'Se cayó y al día siguiente fue al médico.', 'Se cayó, yendo al médico al día siguiente.'], 1, 'Pas de gérondif de postériorité.', 'No gerund for a subsequent action.'),
      Q('« Une loi régulant le travail »', '“A law regulating work”', ['una ley regulando el trabajo', 'una ley que regula el trabajo', 'una ley regulada el trabajo'], 1, 'Gérondif adjectival → relative.', 'Adjectival gerund → relative clause.'),
      Q('« Une fois les portes fermées… »', '“Once the doors were closed…”', ['Cerrado las puertas…', 'Cerradas las puertas…', 'Cerrando las puertas…'], 1, 'Le participe absolu s’accorde.', 'The absolute participle agrees.'),
      Q('« Il est entré en courant. »', '“He came in running.”', ['Entró corriendo.', 'Entró a correr.', 'Entró corrido.'], 0, 'Manière simultanée → gérondif.', 'Simultaneous manner → gerund.'),
      Q('« Ceci dit… »', '“That said…”', ['Diciendo esto…', 'Dicho esto…', 'Decido esto…'], 1, 'Participe absolu figé.', 'Set absolute participle.'),
    ],
  });
  X['c1-gerundio-participio'] = [
    trou('Se relaja {escuchando} música clásica.', 'Il se détend en écoutant de la musique classique.', 'He relaxes by listening to classical music.'),
    trou('{Terminadas} las vacaciones, volvimos a la rutina.', 'Les vacances terminées, nous avons repris la routine.', 'Once the holidays were over, we went back to our routine.'),
    trou('Busco un piso {que} tenga terraza.', 'Je cherche un appartement avec une terrasse.', 'I’m looking for a flat with a terrace.'),
    trou('{Dicho} esto, pasemos a las preguntas.', 'Ceci dit, passons aux questions.', 'That said, let’s move on to questions.'),
    trou('{Siendo} tan joven, ya dirige una empresa.', 'Bien que si jeune, il dirige déjà une entreprise.', 'Being so young, he already runs a company.'),
    ordre('Firmado el contrato, empezamos a trabajar.', 'Une fois le contrat signé, nous avons commencé à travailler.', 'Once the contract was signed, we started work.'),
    ordre('Llegó al aeropuerto y tomó un taxi.', 'Il est arrivé à l’aéroport et a pris un taxi.', 'He got to the airport and took a taxi.'),
    trad('Une fois le problème résolu, nous avons continué.', 'Once the problem was solved, we carried on.', 'Resuelto el problema, continuamos.', 'Una vez resuelto el problema, continuamos.', 'Resuelto el problema, seguimos.'),
    trad('J’ai reçu un courriel contenant la facture.', 'I received an email containing the invoice.', 'Recibí un correo que contenía la factura.', 'Recibí un correo con la factura.', 'Recibí un email que contenía la factura.'),
  ];
})();
