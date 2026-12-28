// =====================================================================
//  Leçons C1 : nuances, registres, variantes et expressions.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const E = (es, fr, en) => ({ es, fr, en });
  const Q = (qfr, qen, choix, bon, efr, een) => ({ q: T(qfr, qen), choix, bon, expl: T(efr, een) });
  const L = (o) => (window.LECONS = (window.LECONS || []).concat(o));

  L({
    id: 'c1-matices', niveau: 'C1', emoji: '🎚️', es: 'Matices entre indicativo y subjuntivo',
    titre: T('Nuances fines entre indicatif et subjonctif', 'Fine nuances between indicative and subjunctive'),
    resume: T('El hecho de que, por mucho que, como, el que, verbes de perception et de communication.', 'El hecho de que, por mucho que, como, el que, verbs of perception and communication.'),
    sections: [
      { h: T('Un même verbe, deux sens', 'Same verb, two meanings'),
        p: T('Certains verbes changent de sens selon le mode. <b>Decir</b> + indicatif = informer ; + subjonctif = ordonner. <b>Sentir</b> + indicatif = percevoir ; + subjonctif = regretter. <b>Comprender / entender</b> + indicatif = saisir ; + subjonctif = trouver normal.',
          'Some verbs change meaning with the mood. <b>Decir</b> + indicative = to inform; + subjunctive = to order. <b>Sentir</b> + indicative = to perceive; + subjunctive = to regret. <b>Comprender / entender</b> + indicative = to grasp; + subjunctive = to find understandable.'),
        ex: [E('Me dice que viene. / Me dice que venga.', 'Il me dit qu’il vient. / Il me dit de venir.', 'He tells me he’s coming. / He tells me to come.'),
          E('Siento que hace frío. / Siento que no puedas venir.', 'Je sens qu’il fait froid. / Je regrette que tu ne puisses pas venir.', 'I feel it’s cold. / I’m sorry you can’t come.'),
          E('Entiendo que estés molesto.', 'Je comprends que tu sois fâché.', 'I understand you being upset.')] },
      { h: T('Information connue ou nouvelle', 'Known or new information'),
        p: T('<b>El hecho de que</b> et <b>el que</b> en début de phrase prennent en général le subjonctif, même pour un fait réel, car l’information est déjà connue et on la commente : <i>El hecho de que <b>sea</b> joven no significa nada.</i> De même <b>aunque</b> + subjonctif peut concéder un fait connu : <i>Aunque <b>sea</b> tu hermano, no tiene razón</i> (je sais qu’il est ton frère, mais…).',
          '<b>El hecho de que</b> and <b>el que</b> at the start of a sentence usually take the subjunctive, even for real facts, because the information is already known and being commented on: <i>El hecho de que <b>sea</b> joven no significa nada.</i> Likewise <b>aunque</b> + subjunctive can concede a known fact: <i>Aunque <b>sea</b> tu hermano, no tiene razón.</i>') },
      { h: T('Concession et intensité', 'Concession and intensity'),
        p: T('<b>Por mucho que / por más que + subjonctif</b> (hypothèse) ou indicatif (fait) : <i>Por mucho que insistas, no iré.</i> <b>Por muy + adjectif + que + subjonctif</b> : <i>Por muy difícil que parezca, es posible.</i> <b>Como + subjonctif</b> en début de phrase = menace ou condition : <i>Como no me llames, me enfado.</i> <b>Como + indicatif</b> = cause : <i>Como no me llamaste, me fui.</i>',
          '<b>Por mucho que / por más que + subjunctive</b> (hypothesis) or indicative (fact): <i>Por mucho que insistas, no iré.</i> <b>Por muy + adjective + que + subjunctive</b>: <i>Por muy difícil que parezca, es posible.</i> Sentence-initial <b>como + subjunctive</b> = threat or condition: <i>Como no me llames, me enfado.</i> <b>Como + indicative</b> = cause: <i>Como no me llamaste, me fui.</i>'),
        piege: T('<i>Quizás</i> et <i>tal vez</i> acceptent les deux modes (le subjonctif marque plus de doute), mais <b>a lo mejor</b> se construit toujours avec l’indicatif : <i>A lo mejor viene.</i>', '<i>Quizás</i> and <i>tal vez</i> take both moods (subjunctive = more doubt), but <b>a lo mejor</b> always takes the indicative: <i>A lo mejor viene.</i>') },
      { h: T('Les formes rares mais vivantes', 'Rare but living forms'),
        p: T('Le <b>futur du subjonctif</b> (<i>fuere, hubiere</i>) survit dans les textes juridiques et les proverbes : <i>Adonde fueres, haz lo que vieres</i> (À Rome, fais comme les Romains). L’imparfait du subjonctif en <b>-se</b> (<i>tuviese</i>) est fréquent à l’écrit et en Espagne.',
          'The <b>future subjunctive</b> (<i>fuere, hubiere</i>) survives in legal texts and proverbs: <i>Adonde fueres, haz lo que vieres</i> (When in Rome…). The <b>-se</b> imperfect subjunctive (<i>tuviese</i>) is common in writing and in Spain.') },
    ],
    quiz: [
      Q('Me dijo que ___ (llamar) a mi madre. (ordre)', 'Me dijo que ___ (llamar) a mi madre. (order)', ['llamaba', 'llamara'], 1, 'Decir = ordonner → subjonctif.', 'Decir as an order → subjunctive.'),
      Q('El hecho de que no ___ (decir) nada es sospechoso.', 'El hecho de que no ___ (decir) nada es sospechoso.', ['dice', 'diga'], 1, 'Information thématisée → subjonctif.', 'Thematised information → subjunctive.'),
      Q('A lo mejor ___ (llover) mañana.', 'A lo mejor ___ (llover) mañana.', ['llueve', 'llueva'], 0, 'A lo mejor + indicatif.', 'A lo mejor + indicative.'),
      Q('Por muy rico que ___, no es feliz.', 'Por muy rico que ___, no es feliz.', ['es', 'sea'], 1, 'Por muy… que + subjonctif.', 'Por muy… que + subjunctive.'),
      Q('Como no ___ a tiempo, nos vamos sin ti.', 'Como no ___ a tiempo, nos vamos sin ti.', ['llegas', 'llegues'], 1, 'Como + subjonctif = menace.', 'Como + subjunctive = threat.'),
    ],
  });

  L({
    id: 'c1-variantes', niveau: 'C1', emoji: '🌐', es: 'Variedades del español',
    titre: T('Les variétés de l’espagnol', 'Varieties of Spanish'),
    resume: T('Voseo, vosotros/ustedes, lexique régional, prononciations : naviguer dans 21 pays.', 'Voseo, vosotros/ustedes, regional vocabulary, pronunciation: navigating 21 countries.'),
    sections: [
      { h: T('Le voseo', 'Voseo'),
        p: T('En Argentine, en Uruguay, au Paraguay et dans une grande partie de l’Amérique centrale, <b>vos</b> remplace <i>tú</i>, avec des formes propres au présent et à l’impératif : <i>vos hablás, vos comés, vos vivís, vos sos, vos tenés</i> ; impératif <i>hablá, comé, vení, decime</i>. Le pronom complément reste <i>te</i> : <i>Vos te llamás Martín.</i>',
          'In Argentina, Uruguay, Paraguay and much of Central America, <b>vos</b> replaces <i>tú</i>, with its own present and imperative forms: <i>vos hablás, vos comés, vos vivís, vos sos, vos tenés</i>; imperative <i>hablá, comé, vení, decime</i>. The object pronoun stays <i>te</i>: <i>Vos te llamás Martín.</i>'),
        tab: { tete: ['', 'tú', 'vos'], lignes: [['ser', 'eres', 'sos'], ['tener', 'tienes', 'tenés'], ['poder', 'puedes', 'podés'], ['querer', 'quieres', 'querés'], ['venir (imp.)', 'ven', 'vení'], ['decir (imp.)', 'di', 'decí'] ] } },
      { h: T('Un mot, plusieurs pays', 'One thing, many words'),
        tab: { tete: ['FR / EN', 'España', 'México', 'Argentina', 'Colombia'], lignes: [
          ['voiture / car', 'coche', 'carro', 'auto', 'carro'], ['ordinateur / computer', 'ordenador', 'computadora', 'computadora', 'computador'],
          ['bus', 'autobús', 'camión', 'colectivo', 'bus / buseta'], ['jus / juice', 'zumo', 'jugo', 'jugo', 'jugo'], ['avocat (fruit) / avocado', 'aguacate', 'aguacate', 'palta', 'aguacate'],
          ['cool / cool', 'guay', 'padre / chido', 'copado / genial', 'chévere / bacano'], ['travail (fam.) / job', 'curro', 'chamba', 'laburo', 'camello'] ] },
        piege: T('Certains mots anodins dans un pays sont vulgaires dans un autre : <b>coger</b> (prendre en Espagne) est grossier au Mexique et en Argentine ; dis plutôt <i>tomar</i>.', 'Some harmless words in one country are rude in another: <b>coger</b> (to take in Spain) is vulgar in Mexico and Argentina; say <i>tomar</i> instead.') },
      { h: T('Prononciations', 'Pronunciation'),
        p: T('<b>Distinción</b> (z/c ≠ s) dans le centre et le nord de l’Espagne ; <b>seseo</b> ailleurs. <b>Yeísmo rehilado</b> au Río de la Plata : <i>calle</i> se dit « cache » / « casche ». Aspiration ou chute du <b>s</b> final dans les Caraïbes, en Andalousie et aux Canaries : <i>¿cómo estás?</i> → « ¿cómo ehtá? ». Le <b>j</b> est doux (comme un h anglais) dans les Caraïbes et en Colombie, fort en Espagne.',
          '<b>Distinción</b> (z/c ≠ s) in central and northern Spain; <b>seseo</b> elsewhere. <b>Yeísmo rehilado</b> in the River Plate: <i>calle</i> sounds like “CA-zhe/ CA-she”. Aspiration or dropping of final <b>s</b> in the Caribbean, Andalusia and the Canaries: <i>¿cómo estás?</i> → “¿cómo ehtá?”. <b>j</b> is soft (like English h) in the Caribbean and Colombia, harsh in Spain.'),
        culture: T('Il n’y a pas d’espagnol « meilleur » : l’Association des académies de la langue espagnole (ASALE) réunit 23 académies qui décrivent ensemble une norme <b>polycentrique</b>.', 'There is no “best” Spanish: the Association of Academies of the Spanish Language (ASALE) brings together 23 academies that jointly describe a <b>pluricentric</b> standard.') },
    ],
    quiz: [
      Q('« Vos ___ argentino » (ser)', '“Vos ___ argentino” (ser)', ['eres', 'sos', 'sois'], 1, 'Voseo : vos sos.', 'Voseo: vos sos.'),
      Q('En Argentine, un avocat (fruit) :', 'In Argentina, an avocado:', ['aguacate', 'palta'], 1, 'Palta (du quechua) au Río de la Plata, au Chili et au Pérou.', 'Palta (from Quechua) in the River Plate, Chile and Peru.'),
      Q('« Bus » à Buenos Aires :', '“Bus” in Buenos Aires:', ['guagua', 'colectivo', 'camión'], 1, 'Colectivo (guagua aux Caraïbes et aux Canaries, camión au Mexique).', 'Colectivo (guagua in the Caribbean and Canaries, camión in Mexico).'),
      Q('Où dit-on « ¡Qué chévere! » ?', 'Where do people say “¡Qué chévere!”?', ['Colombie, Venezuela', 'Espagne', 'Chili'], 0, 'Chévere : Caraïbes et nord de l’Amérique du Sud.', 'Chévere: Caribbean and northern South America.'),
      Q('Impératif voseo de « venir » :', 'Voseo imperative of “venir”:', ['ven', 'vení', 'venid'], 1, 'Vos : vení.', 'Vos: vení.'),
    ],
  });

  L({
    id: 'c1-modismos', niveau: 'C1', emoji: '🎭', es: 'Expresiones idiomáticas',
    titre: T('Expressions idiomatiques', 'Idiomatic expressions'),
    resume: T('Parler comme un natif : expressions imagées, leur sens et leurs équivalents.', 'Sound like a native: colourful idioms, their meaning and equivalents.'),
    sections: [
      { h: T('Le corps et les gens', 'Body and people'),
        tab: { tete: ['Expresión', 'Français', 'English'], lignes: [
          ['tomar el pelo a alguien', 'faire marcher quelqu’un', 'to pull someone’s leg'], ['estar hasta las narices', 'en avoir ras le bol', 'to be fed up'],
          ['no tener pelos en la lengua', 'ne pas mâcher ses mots', 'not to mince one’s words'], ['costar un ojo de la cara', 'coûter les yeux de la tête', 'to cost an arm and a leg'],
          ['ser uña y carne', 'être comme les deux doigts de la main', 'to be thick as thieves'], ['echar una mano', 'donner un coup de main', 'to give a hand'],
          ['meter la pata', 'faire une gaffe', 'to put one’s foot in it'], ['quedarse con la boca abierta', 'rester bouche bée', 'to be gobsmacked'] ] } },
      { h: T('La nourriture', 'Food'),
        tab: { tete: ['Expresión', 'Français', 'English'], lignes: [
          ['ser pan comido', 'être du gâteau', 'to be a piece of cake'], ['importar un pimiento / un pepino', 's’en ficher comme de l’an quarante', 'not to give a damn'],
          ['estar como un fideo', 'être maigre comme un clou', 'to be skinny as a rake'], ['dar calabazas', 'éconduire, recaler', 'to turn someone down'],
          ['ponerse rojo como un tomate', 'devenir rouge comme une tomate', 'to go red as a beetroot'], ['ser la leche', 'être incroyable (Esp.)', 'to be amazing / the limit'] ] },
        ex: [E('El examen fue pan comido.', 'L’examen a été du gâteau.', 'The exam was a piece of cake.'), E('Metí la pata: le conté la sorpresa.', 'J’ai gaffé : je lui ai raconté la surprise.', 'I put my foot in it: I told her about the surprise.')] },
      { h: T('Les animaux et le reste', 'Animals and more'),
        tab: { tete: ['Expresión', 'Français', 'English'], lignes: [
          ['estar en las nubes', 'être dans la lune', 'to have one’s head in the clouds'], ['llover a cántaros', 'pleuvoir des cordes', 'to rain cats and dogs'],
          ['buscarle tres pies al gato', 'chercher la petite bête', 'to split hairs'], ['dar gato por liebre', 'rouler quelqu’un', 'to con someone'],
          ['ser la oveja negra', 'être le mouton noir', 'to be the black sheep'], ['a otra cosa, mariposa', 'passons à autre chose', 'let’s move on'],
          ['estar como pez en el agua', 'être comme un poisson dans l’eau', 'to be in one’s element'], ['no hay mal que por bien no venga', 'à quelque chose malheur est bon', 'every cloud has a silver lining'] ] },
        culture: T('Beaucoup d’expressions sont régionales : au Mexique, <i>estar crudo</i> = avoir la gueule de bois ; en Argentine, <i>estar al horno</i> = être dans le pétrin ; au Chili, <i>cachai</i> = tu piges ?', 'Many idioms are regional: in Mexico, <i>estar crudo</i> = to be hungover; in Argentina, <i>estar al horno</i> = to be in trouble; in Chile, <i>¿cachai?</i> = get it?') },
    ],
    quiz: [
      Q('« Me estás tomando el pelo » :', '“Me estás tomando el pelo”:', ['Tu me coiffes', 'Tu te moques de moi / You’re kidding me', 'Tu me tires les cheveux'], 1, 'Tomar el pelo = faire marcher.', 'Tomar el pelo = to pull someone’s leg.'),
      Q('« C’est du gâteau » :', '“It’s a piece of cake”:', ['Es pan comido', 'Es la leche', 'Es un pepino'], 0, 'Ser pan comido.', 'Ser pan comido.'),
      Q('« Llueve a cántaros » :', '“Llueve a cántaros”:', ['Il pleut des cordes / It’s pouring', 'Il pleut un peu'], 0, 'Cántaro = cruche.', 'Cántaro = jug.'),
      Q('« Meter la pata » :', '“Meter la pata”:', ['Faire une gaffe / Put one’s foot in it', 'Marcher vite'], 0, 'Pata = patte.', 'Pata = paw/leg.'),
      Q('« Estar en las nubes » :', '“Estar en las nubes”:', ['Être très heureux', 'Être dans la lune / Daydreaming'], 1, 'Distrait, rêveur.', 'Absent-minded.'),
    ],
  });

  L({
    id: 'c1-marcadores', niveau: 'C1', emoji: '💬', es: 'Marcadores del discurso',
    titre: T('Marqueurs du discours à l’oral et à l’écrit', 'Discourse markers in speech and writing'),
    resume: T('o sea, pues, vamos, bueno, en fin, es más, de hecho, no obstante, a fin de cuentas…', 'o sea, pues, vamos, bueno, en fin, es más, de hecho, no obstante, a fin de cuentas…'),
    sections: [
      { h: T('À l’oral', 'In speech'),
        tab: { tete: ['Marqueur', 'Fonction', 'Exemple'], lignes: [
          ['bueno', 'transition, hésitation', 'Bueno, ¿empezamos?'], ['pues', 'réaction, introduction', 'Pues no sé, la verdad.'],
          ['o sea', 'reformuler / I mean', 'Llega a las tres, o sea, dentro de una hora.'], ['vamos', 'reformuler, insister (Esp.)', 'Es carísimo, vamos, imposible.'],
          ['en fin', 'résignation, conclure', 'En fin, ya veremos.'], ['es que', 'se justifier / it’s just that', 'Es que no tengo tiempo.'],
          ['¿sabes?, ¿vale?, ¿no?', 'chercher l’accord', 'Nos vemos a las ocho, ¿vale?'], ['la verdad es que', 'franchise / honestly', 'La verdad es que me encanta.'] ] } },
      { h: T('À l’écrit', 'In writing'),
        tab: { tete: ['Marqueur', 'Fonction'], lignes: [
          ['de hecho / en realidad', 'renforcer, nuancer / in fact'], ['es más', 'surenchérir / what’s more'], ['no obstante / ahora bien', 'opposer / nevertheless'],
          ['en cuanto a / respecto a', 'introduire un thème / as for'], ['a fin de cuentas / al fin y al cabo', 'conclure / after all'], ['dicho de otro modo / es decir', 'reformuler / in other words'],
          ['cabe destacar que', 'souligner / it is worth noting'], ['en lo que respecta a', 'concernant / regarding'] ] },
        ex: [E('El proyecto es ambicioso. No obstante, cuenta con el apoyo de la comunidad; es más, varios vecinos ya se han ofrecido como voluntarios.',
          'Le projet est ambitieux. Néanmoins, il bénéficie du soutien de la communauté ; mieux encore, plusieurs voisins se sont déjà portés volontaires.',
          'The project is ambitious. Nevertheless, it has the community’s support; what’s more, several neighbours have already volunteered.')],
        astuce: T('<b>Actualmente</b> = à l’heure actuelle (pas « actually ») ; « en fait » se dit <b>en realidad / de hecho</b>.', '<b>Actualmente</b> = currently (not “actually”); “actually” is <b>en realidad / de hecho</b>.') },
    ],
    quiz: [
      Q('« O sea » sert à…', '“O sea” is used to…', ['reformuler / rephrase', 'conclure', 'saluer'], 0, 'O sea = c’est-à-dire.', 'O sea = I mean.'),
      Q('« Actually, I don’t know » :', '“Actually, I don’t know”:', ['Actualmente, no sé', 'En realidad, no sé'], 1, 'Actualmente = currently.', 'Actualmente = currently.'),
      Q('Surenchérir à l’écrit :', 'Adding a stronger point in writing:', ['es más', 'o sea', 'bueno'], 0, 'Es más = mieux encore.', 'Es más = what’s more.'),
      Q('« Es que… » introduit souvent…', '“Es que…” often introduces…', ['une excuse / an excuse', 'une question', 'un ordre'], 0, 'Justification.', 'Justification.'),
    ],
  });

  L({
    id: 'c1-falsos-amigos', niveau: 'C1', emoji: '🪤', es: 'Falsos amigos',
    titre: T('Faux amis français, anglais et espagnols', 'False friends: French, English and Spanish'),
    resume: T('Les mots qui se ressemblent mais trompent : embarazada, constipado, éxito, realizar…', 'Look-alike words that mislead: embarazada, constipado, éxito, realizar…'),
    sections: [
      { h: T('Les grands classiques', 'The classics'),
        tab: { tete: ['Español', 'Veut dire', 'Means', 'Ne veut PAS dire / NOT'], lignes: [
          ['embarazada', 'enceinte', 'pregnant', 'embarrassed (= avergonzado/a)'], ['constipado', 'enrhumé', 'having a cold', 'constipé (= estreñido)'],
          ['éxito', 'succès', 'success', 'exit (= salida)'], ['realizar', 'réaliser, effectuer', 'to carry out', 'to realise (= darse cuenta)'],
          ['carpeta', 'chemise, dossier', 'folder', 'carpet (= alfombra)'], ['largo', 'long', 'long', 'large (= ancho, grande)'],
          ['salir', 'sortir', 'to go out', 'salir (= ensuciar)'], ['quitar', 'enlever', 'to remove', 'quitter (= dejar, irse)'],
          ['contestar', 'répondre', 'to answer', 'contester (= impugnar)'], ['librería', 'librairie', 'bookshop', 'library (= biblioteca)'],
          ['molestar', 'déranger', 'to bother', 'to molest (= abusar)'], ['asistir', 'assister à, être présent', 'to attend', 'to assist (= ayudar)'],
          ['recordar', 'se souvenir, rappeler', 'to remember', 'to record (= grabar)'], ['sensible', 'sensible', 'sensitive', 'sensible (= sensato)'],
          ['suceso', 'événement, fait divers', 'event', 'success / succès (= éxito)'], ['competencia', 'concurrence, compétence', 'competition', '—'] ] } },
      { h: T('Des pièges de genre et de sens', 'Gender and meaning traps'),
        p: T('Le même mot change de sens selon le genre : <i>el capital</i> (l’argent) / <i>la capital</i> (la ville) ; <i>el orden</i> (l’ordre, le rangement) / <i>la orden</i> (l’ordre donné) ; <i>el cura</i> (le prêtre) / <i>la cura</i> (le traitement) ; <i>el cometa</i> (la comète) / <i>la cometa</i> (le cerf-volant).',
          'The same word changes meaning with gender: <i>el capital</i> (money) / <i>la capital</i> (city); <i>el orden</i> (tidiness, sequence) / <i>la orden</i> (command); <i>el cura</i> (priest) / <i>la cura</i> (cure); <i>el cometa</i> (comet) / <i>la cometa</i> (kite).'),
        ex: [E('Estoy embarazada de tres meses.', 'Je suis enceinte de trois mois.', 'I’m three months pregnant.'),
          E('Me di cuenta de que había realizado un gran esfuerzo.', 'J’ai réalisé (compris) que j’avais fourni un gros effort.', 'I realised I had made a great effort.')],
        culture: T('Une histoire célèbre (peut-être inventée) : une entreprise aurait vendu un stylo au Mexique avec le slogan « no te embarazará », croyant dire « il ne te mettra pas dans l’embarras »… ce qui voulait dire « il ne te mettra pas enceinte » !', 'A famous (possibly made-up) story: a company supposedly sold a pen in Mexico with the slogan “no te embarazará”, thinking it meant “it won’t embarrass you”… it meant “it won’t get you pregnant”!') },
    ],
    quiz: [
      Q('« Estoy constipado » :', '“Estoy constipado”:', ['Je suis enrhumé / I have a cold', 'Je suis constipé'], 0, 'Constipado = enrhumé.', 'Constipado = having a cold.'),
      Q('« Je suis gêné » :', '“I’m embarrassed”:', ['Estoy embarazado', 'Estoy avergonzado'], 1, 'Embarazada = enceinte !', 'Embarazada = pregnant!'),
      Q('« La película fue un éxito » :', '“La película fue un éxito”:', ['un succès / a hit', 'une sortie'], 0, 'Éxito = succès.', 'Éxito = success.'),
      Q('« Library » se dit :', '“Library” is:', ['librería', 'biblioteca'], 1, 'Librería = librairie (bookshop).', 'Librería = bookshop.'),
      Q('« la capital de Chile » :', '“la capital de Chile”:', ['l’argent du Chili', 'la capitale du Chili / the capital city'], 1, 'Féminin = la ville.', 'Feminine = the city.'),
    ],
  });
})();
