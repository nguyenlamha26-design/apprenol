// =====================================================================
//  Leçons supplémentaires A1 et A2, avec leurs exercices de fin de leçon.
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
    id: 'a1-posesivos', niveau: 'A1', emoji: '👜', es: 'Posesivos y demostrativos',
    titre: T('Possessifs et démonstratifs', 'Possessives and demonstratives'),
    resume: T('Mi, tu, su… ; este, ese, aquel : dire à qui est quelque chose et le montrer.', 'Mi, tu, su…; este, ese, aquel: saying whose something is and pointing at it.'),
    sections: [
      { h: T('Les possessifs devant le nom', 'Possessives before the noun'),
        p: T('Ils s’accordent en nombre avec l’objet possédé (pas avec le possesseur). Seuls <b>nuestro</b> et <b>vuestro</b> s’accordent aussi en genre. Attention : <b>su</b> veut dire « son, sa, leur » et aussi « votre » (usted).', 'They agree in number with the thing owned (not the owner). Only <b>nuestro</b> and <b>vuestro</b> also agree in gender. Careful: <b>su</b> means “his, her, their” and also “your” (usted).'),
        tab: { tete: ['', 'Singulier', 'Pluriel'], lignes: [
          ['yo', 'mi libro', 'mis libros'], ['tú', 'tu casa', 'tus casas'], ['él / ella / usted', 'su coche', 'sus coches'],
          ['nosotros', 'nuestro hijo / nuestra hija', 'nuestros hijos / nuestras hijas'], ['vosotros', 'vuestro amigo / vuestra amiga', 'vuestros amigos / vuestras amigas'], ['ellos / ustedes', 'su perro', 'sus perros'] ] },
        ex: [E('Mi hermana vive en Lima.', 'Ma sœur habite à Lima.', 'My sister lives in Lima.'), E('¿Son tus llaves?', 'Ce sont tes clés ?', 'Are these your keys?'), E('Nuestra casa es pequeña.', 'Notre maison est petite.', 'Our house is small.')],
        piege: T('<b>Tu</b> (ton) n’a pas d’accent ; <b>tú</b> (toi) en a un : <i>tú tienes tu libro</i>.', '<b>Tu</b> (your) has no accent; <b>tú</b> (you) does: <i>tú tienes tu libro</i>.') },
      { h: T('Les possessifs après le nom', 'Possessives after the noun'),
        p: T('Pour insister ou répondre « le mien, le tien », on utilise <b>mío, tuyo, suyo, nuestro, vuestro</b>, qui s’accordent en genre et en nombre : <i>Es mío</i> (c’est à moi), <i>la mía</i> (la mienne).', 'To stress ownership or say “mine, yours”, use <b>mío, tuyo, suyo, nuestro, vuestro</b>, which agree in gender and number: <i>Es mío</i> (it’s mine), <i>la mía</i> (mine).'),
        ex: [E('¿De quién es este bolso? — Es mío.', 'À qui est ce sac ? — C’est le mien.', 'Whose bag is this? — It’s mine.'), E('Tu coche es rojo; el mío es azul.', 'Ta voiture est rouge ; la mienne est bleue.', 'Your car is red; mine is blue.'), E('Un amigo mío vive en Cuba.', 'Un de mes amis vit à Cuba.', 'A friend of mine lives in Cuba.')] },
      { h: T('Este, ese, aquel', 'Este, ese, aquel'),
        p: T('Trois distances : <b>este</b> (ici, près de moi), <b>ese</b> (là, près de toi), <b>aquel</b> (là-bas, loin de nous deux). Ils s’accordent : este / esta / estos / estas. Le neutre <b>esto, eso, aquello</b> désigne une chose inconnue ou une idée.', 'Three distances: <b>este</b> (here, near me), <b>ese</b> (there, near you), <b>aquel</b> (over there, far from both). They agree: este / esta / estos / estas. The neuter <b>esto, eso, aquello</b> refers to an unknown thing or an idea.'),
        tab: { tete: ['', 'Masc.', 'Fém.', 'Neutre'], lignes: [['ici', 'este / estos', 'esta / estas', 'esto'], ['là', 'ese / esos', 'esa / esas', 'eso'], ['là-bas', 'aquel / aquellos', 'aquella / aquellas', 'aquello']] },
        ex: [E('¿Qué es esto?', 'Qu’est-ce que c’est ?', 'What is this?'), E('Quiero esa camiseta, la azul.', 'Je veux ce t-shirt-là, le bleu.', 'I want that T-shirt, the blue one.'), E('Aquellas montañas son los Andes.', 'Ces montagnes là-bas sont les Andes.', 'Those mountains over there are the Andes.')],
        astuce: T('Avec les adverbes : <b>aquí</b> ↔ este, <b>ahí</b> ↔ ese, <b>allí</b> ↔ aquel.', 'With adverbs: <b>aquí</b> ↔ este, <b>ahí</b> ↔ ese, <b>allí</b> ↔ aquel.') },
    ],
    quiz: [
      Q('« Mes amis » se dit…', '“My friends” is…', ['mi amigos', 'mis amigos', 'mío amigos'], 1, 'Pluriel de l’objet : mis.', 'Plural object: mis.'),
      Q('« Notre ville » :', '“Our city”:', ['nuestro ciudad', 'nuestra ciudad', 'nuestros ciudad'], 1, 'Ciudad est féminin : nuestra.', 'Ciudad is feminine: nuestra.'),
      Q('« C’est à moi » :', '“It’s mine”:', ['Es mi.', 'Es mío.', 'Es me.'], 1, 'Après le verbe : mío.', 'After the verb: mío.'),
      Q('Tu montres un livre dans ta main :', 'You point at a book in your hand:', ['este libro', 'aquel libro', 'ese libro'], 0, 'Près de moi : este.', 'Near me: este.'),
      Q('« Qu’est-ce que c’est que ça ? » (objet inconnu)', '“What is that?” (unknown object)', ['¿Qué es ese?', '¿Qué es eso?', '¿Qué es esa?'], 1, 'Le neutre eso pour une chose inconnue.', 'Neuter eso for an unknown thing.'),
    ],
  });
  X['a1-posesivos'] = [
    trou('{Mi} madre se llama Rosa.', 'Ma mère s’appelle Rosa.', 'My mother’s name is Rosa.'),
    trou('¿Dónde están {tus} zapatos?', 'Où sont tes chaussures ?', 'Where are your shoes?'),
    trou('{Nuestra} profesora es de Chile.', 'Notre professeure est chilienne.', 'Our teacher is from Chile.'),
    trou('Señor López, ¿es {su} maleta?', 'Monsieur López, c’est votre valise ?', 'Mr López, is this your suitcase?'),
    trou('Este bolígrafo no es tuyo, es {mío}.', 'Ce stylo n’est pas à toi, il est à moi.', 'This pen isn’t yours, it’s mine.'),
    trou('¿Te gusta {esta} falda que llevo?', 'Tu aimes cette jupe que je porte ?', 'Do you like this skirt I’m wearing?'),
    ordre('Aquella casa blanca es de mis abuelos.', 'Cette maison blanche là-bas est à mes grands-parents.', 'That white house over there is my grandparents’.'),
    ordre('¿Es este tu teléfono o el mío?', 'C’est ton téléphone ou le mien ?', 'Is this your phone or mine?'),
    trad('Leurs enfants sont petits.', 'Their children are small.', 'Sus hijos son pequeños.'),
    trad('Qu’est-ce que c’est ?', 'What is this?', '¿Qué es esto?', '¿Qué es eso?'),
  ];

  L({
    id: 'a1-preguntas', niveau: 'A1', emoji: '❓', es: 'Hacer preguntas',
    titre: T('Poser des questions', 'Asking questions'),
    resume: T('Qué, quién, dónde, cuándo, cuánto… et l’intonation des questions.', 'Qué, quién, dónde, cuándo, cuánto… and question intonation.'),
    sections: [
      { h: T('Questions fermées : juste l’intonation', 'Yes/no questions: just intonation'),
        p: T('Pour une question à laquelle on répond par oui ou non, on garde l’ordre de la phrase et on monte la voix à la fin. À l’écrit, on encadre avec <b>¿ … ?</b>', 'For a yes/no question, keep the sentence order and raise your voice at the end. In writing, frame it with <b>¿ … ?</b>'),
        ex: [E('¿Hablas inglés?', 'Tu parles anglais ?', 'Do you speak English?'), E('¿Tienes hermanos?', 'Tu as des frères et sœurs ?', 'Do you have siblings?'), E('¿Está abierto el museo?', 'Le musée est ouvert ?', 'Is the museum open?')] },
      { h: T('Les mots interrogatifs', 'Question words'),
        p: T('Tous les mots interrogatifs portent un <b>accent écrit</b>. Le verbe vient juste après, puis le sujet : <i>¿Dónde vive tu hermano?</i>', 'All question words carry a <b>written accent</b>. The verb comes right after, then the subject: <i>¿Dónde vive tu hermano?</i>'),
        tab: { tete: ['Español', 'Français', 'English'], lignes: [
          ['¿Qué?', 'Que ? Quoi ?', 'What?'], ['¿Quién? / ¿Quiénes?', 'Qui ?', 'Who?'], ['¿Dónde? / ¿Adónde? / ¿De dónde?', 'Où ? / Vers où ? / D’où ?', 'Where? / Where to? / Where from?'],
          ['¿Cuándo?', 'Quand ?', 'When?'], ['¿Cómo?', 'Comment ?', 'How?'], ['¿Por qué?', 'Pourquoi ?', 'Why?'],
          ['¿Cuánto? / ¿Cuánta? / ¿Cuántos? / ¿Cuántas?', 'Combien ?', 'How much? / How many?'], ['¿Cuál? / ¿Cuáles?', 'Lequel ? Quel ?', 'Which? What?'] ] },
        ex: [E('¿Cuántos años tienes?', 'Quel âge as-tu ?', 'How old are you?'), E('¿Adónde vas?', 'Où vas-tu ?', 'Where are you going?'), E('¿Cuál es tu número de teléfono?', 'Quel est ton numéro de téléphone ?', 'What’s your phone number?')],
        piege: T('<b>¿Por qué?</b> (pourquoi, en deux mots avec accent) ≠ <b>porque</b> (parce que, en un mot sans accent).', '<b>¿Por qué?</b> (why, two words with accent) ≠ <b>porque</b> (because, one word, no accent).') },
      { h: T('Qué ou cuál ?', 'Qué or cuál?'),
        p: T('Devant un nom, on emploie <b>qué</b> : <i>¿Qué libro lees?</i> Devant le verbe <i>ser</i> pour demander une information précise (nom, numéro, adresse), on emploie <b>cuál</b> : <i>¿Cuál es tu dirección?</i> Pour une définition, <b>qué</b> : <i>¿Qué es un alebrije?</i>', 'Before a noun, use <b>qué</b>: <i>¿Qué libro lees?</i> Before <i>ser</i> to ask for specific information (name, number, address), use <b>cuál</b>: <i>¿Cuál es tu dirección?</i> For a definition, <b>qué</b>: <i>¿Qué es un alebrije?</i>'),
        ex: [E('¿Qué hora es?', 'Quelle heure est-il ?', 'What time is it?'), E('¿Cuál es la capital de Bolivia?', 'Quelle est la capitale de la Bolivie ?', 'What is the capital of Bolivia?'), E('¿Cuál prefieres, el rojo o el verde?', 'Lequel préfères-tu, le rouge ou le vert ?', 'Which one do you prefer, the red or the green?')],
        culture: T('La Bolivie a deux capitales : Sucre (constitutionnelle) et La Paz (siège du gouvernement) !', 'Bolivia has two capitals: Sucre (constitutional) and La Paz (seat of government)!') },
    ],
    quiz: [
      Q('« Où habites-tu ? »', '“Where do you live?”', ['¿Dónde vives?', '¿Donde vives?', '¿Adónde vives?'], 0, 'Lieu où l’on est : dónde, avec accent.', 'Place where you are: dónde, with accent.'),
      Q('« Combien de frères as-tu ? »', '“How many brothers do you have?”', ['¿Cuánto hermanos tienes?', '¿Cuántos hermanos tienes?', '¿Cuál hermanos tienes?'], 1, 'Cuánto s’accorde : cuántos hermanos.', 'Cuánto agrees: cuántos hermanos.'),
      Q('« Quel est ton nom ? »', '“What is your name?”', ['¿Qué es tu nombre?', '¿Cuál es tu nombre?', '¿Quién es tu nombre?'], 1, 'Information précise avec ser : cuál.', 'Specific info with ser: cuál.'),
      Q('« Pourquoi ? — Parce que… »', '“Why? — Because…”', ['¿Porque? — Por qué…', '¿Por qué? — Porque…', '¿Por que? — Porqué…'], 1, 'Por qué (question) / porque (réponse).', 'Por qué (question) / porque (answer).'),
      Q('« Avec qui vas-tu ? »', '“Who are you going with?”', ['¿Con quién vas?', '¿Quién con vas?', '¿Con quien vas?'], 0, 'La préposition se place avant le mot interrogatif, qui garde son accent.', 'The preposition goes before the question word, which keeps its accent.'),
    ],
  });
  X['a1-preguntas'] = [
    trou('¿{Dónde} está el baño?', 'Où sont les toilettes ?', 'Where is the bathroom?'),
    trou('¿{Cuántos} años tienes?', 'Quel âge as-tu ?', 'How old are you?'),
    trou('¿{Quién} es esa chica?', 'Qui est cette fille ?', 'Who is that girl?'),
    trou('¿{Cuándo} es tu cumpleaños?', 'Quand est ton anniversaire ?', 'When is your birthday?'),
    trou('¿{Cuál} es tu color favorito?', 'Quelle est ta couleur préférée ?', 'What is your favourite colour?'),
    trou('¿{Por} qué estudias español? — Porque me gusta.', 'Pourquoi étudies-tu l’espagnol ? — Parce que ça me plaît.', 'Why do you study Spanish? — Because I like it.'),
    ordre('¿De dónde son tus padres?', 'D’où viennent tes parents ?', 'Where are your parents from?'),
    ordre('¿Cómo se dice «merci» en español?', 'Comment dit-on « merci » en espagnol ?', 'How do you say “merci” in Spanish?'),
    trad('Où vas-tu ?', 'Where are you going?', '¿Adónde vas?', '¿A dónde vas?'),
    trad('Combien coûtent les pommes ?', 'How much are the apples?', '¿Cuánto cuestan las manzanas?', '¿Cuánto valen las manzanas?'),
  ];

  L({
    id: 'a1-tener', niveau: 'A1', emoji: '🤲', es: 'Expresiones con tener',
    titre: T('Tener : âge, sensations et obligations', 'Tener: age, feelings and obligations'),
    resume: T('Tener hambre, tener frío, tener que… et hay que.', 'Tener hambre, tener frío, tener que… and hay que.'),
    sections: [
      { h: T('Conjuguer tener', 'Conjugating tener'),
        p: T('<b>Tener</b> (avoir) est irrégulier : la voyelle devient <b>ie</b> aux personnes de la « botte », et <i>yo</i> fait <b>tengo</b>.', '<b>Tener</b> (to have) is irregular: the vowel becomes <b>ie</b> in the “boot” persons, and <i>yo</i> is <b>tengo</b>.'),
        tab: { tete: ['', 'tener'], lignes: [['yo', 'tengo'], ['tú', 'tienes'], ['él / ella / usted', 'tiene'], ['nosotros', 'tenemos'], ['vosotros', 'tenéis'], ['ellos / ustedes', 'tienen']] } },
      { h: T('Avoir… mais pas « être »', '“Have”… not “be”'),
        p: T('Comme en français, l’âge et beaucoup de sensations se disent avec <b>tener</b> + nom. L’anglais, lui, utilise « to be » : <i>I am hungry</i> = <i>tengo hambre</i>.', 'As in French, age and many feelings use <b>tener</b> + noun. English uses “to be”: <i>I am hungry</i> = <i>tengo hambre</i>.'),
        tab: { tete: ['Español', 'Français', 'English'], lignes: [
          ['tener … años', 'avoir … ans', 'to be … years old'], ['tener hambre', 'avoir faim', 'to be hungry'], ['tener sed', 'avoir soif', 'to be thirsty'],
          ['tener frío / calor', 'avoir froid / chaud', 'to be cold / hot'], ['tener sueño', 'avoir sommeil', 'to be sleepy'], ['tener miedo', 'avoir peur', 'to be afraid'],
          ['tener razón', 'avoir raison', 'to be right'], ['tener prisa', 'être pressé', 'to be in a hurry'], ['tener suerte', 'avoir de la chance', 'to be lucky'] ] },
        ex: [E('Tengo mucha hambre.', 'J’ai très faim.', 'I’m very hungry.'), E('¿Tienes frío? Cierro la ventana.', 'Tu as froid ? Je ferme la fenêtre.', 'Are you cold? I’ll close the window.')],
        piege: T('Avec ces noms, on dit <b>mucho / mucha</b>, pas <i>muy</i> : <i>tengo mucho frío</i>, <i>tengo mucha sed</i>.', 'With these nouns, say <b>mucho / mucha</b>, not <i>muy</i>: <i>tengo mucho frío</i>, <i>tengo mucha sed</i>.') },
      { h: T('Tener que et hay que', 'Tener que and hay que'),
        p: T('<b>Tener que</b> + infinitif = devoir (obligation personnelle). <b>Hay que</b> + infinitif = il faut (règle générale, sans sujet).', '<b>Tener que</b> + infinitive = to have to (personal obligation). <b>Hay que</b> + infinitive = one must (general rule, no subject).'),
        ex: [E('Tengo que trabajar el sábado.', 'Je dois travailler samedi.', 'I have to work on Saturday.'), E('Hay que reciclar el plástico.', 'Il faut recycler le plastique.', 'Plastic must be recycled.'), E('¿Tenemos que pagar ahora?', 'Nous devons payer maintenant ?', 'Do we have to pay now?')] },
    ],
    quiz: [
      Q('« J’ai 18 ans »', '“I’m 18”', ['Soy 18 años.', 'Tengo 18 años.', 'Estoy 18 años.'], 1, 'L’âge : tener … años.', 'Age: tener … años.'),
      Q('« Nous avons froid »', '“We’re cold”', ['Estamos frío.', 'Tenemos frío.', 'Somos fríos.'], 1, 'Sensation : tener frío.', 'Feeling: tener frío.'),
      Q('« J’ai très soif »', '“I’m very thirsty”', ['Tengo muy sed.', 'Tengo mucha sed.', 'Tengo mucho sed.'], 1, 'Sed est féminin : mucha.', 'Sed is feminine: mucha.'),
      Q('« Il faut réserver » (règle générale)', '“You must book” (general rule)', ['Hay que reservar.', 'Tiene que reservar.', 'Hay reservar.'], 0, 'Règle générale : hay que + infinitif.', 'General rule: hay que + infinitive.'),
      Q('Tener, avec yo :', 'Tener, with yo:', ['tieno', 'tengo', 'teno'], 1, 'Yo tengo.', 'Yo tengo.'),
    ],
  });
  X['a1-tener'] = [
    trou('Mi abuelo {tiene} ochenta años.', 'Mon grand-père a quatre-vingts ans.', 'My grandfather is eighty.'),
    trou('Tengo {hambre}: ¿comemos?', 'J’ai faim : on mange ?', 'I’m hungry: shall we eat?'),
    trou('¿{Tienes} frío? Toma mi chaqueta.', 'Tu as froid ? Prends ma veste.', 'Are you cold? Take my jacket.'),
    trou('Mañana {tengo} que levantarme a las seis.', 'Demain je dois me lever à six heures.', 'Tomorrow I have to get up at six.'),
    trou('{Hay} que llevar pasaporte para viajar.', 'Il faut avoir son passeport pour voyager.', 'You need a passport to travel.'),
    trou('Tengo {mucho} sueño.', 'J’ai très sommeil.', 'I’m very sleepy.'),
    ordre('Los niños tienen miedo de la oscuridad.', 'Les enfants ont peur du noir.', 'The children are afraid of the dark.'),
    ordre('Tienes razón, es muy tarde.', 'Tu as raison, il est très tard.', 'You’re right, it’s very late.'),
    trad('Nous sommes pressés.', 'We’re in a hurry.', 'Tenemos prisa.', 'Nosotros tenemos prisa.'),
    trad('Tu dois étudier.', 'You have to study.', 'Tienes que estudiar.', 'Tú tienes que estudiar.'),
  ];

  // ============================== A2 ==============================
  L({
    id: 'a2-gerundio', niveau: 'A2', emoji: '⏳', es: 'Estar + gerundio',
    titre: T('En train de… : estar + gérondif', 'Doing right now: estar + gerund'),
    resume: T('Former le gérondif et décrire une action en cours.', 'Forming the gerund and describing an action in progress.'),
    sections: [
      { h: T('Former le gérondif', 'Forming the gerund'),
        p: T('<b>-ar → -ando</b>, <b>-er / -ir → -iendo</b>. Quand le radical finit par une voyelle, <i>-iendo</i> devient <b>-yendo</b> : <i>leer → leyendo</i>. Les verbes en -ir à diphtongue changent e→i et o→u : <i>pedir → pidiendo, dormir → durmiendo</i>.', '<b>-ar → -ando</b>, <b>-er / -ir → -iendo</b>. When the stem ends in a vowel, <i>-iendo</i> becomes <b>-yendo</b>: <i>leer → leyendo</i>. Stem-changing -ir verbs change e→i and o→u: <i>pedir → pidiendo, dormir → durmiendo</i>.'),
        tab: { tete: ['Infinitif', 'Gérondif'], lignes: [['hablar', 'hablando'], ['comer', 'comiendo'], ['vivir', 'viviendo'], ['leer', 'leyendo'], ['ir', 'yendo'], ['decir', 'diciendo'], ['dormir', 'durmiendo']] } },
      { h: T('Estar + gérondif', 'Estar + gerund'),
        p: T('Pour dire ce qui se passe <b>en ce moment</b>, on conjugue <b>estar</b> et on ajoute le gérondif. C’est l’équivalent de « être en train de » ou de la forme <i>-ing</i> anglaise.', 'To say what is happening <b>right now</b>, conjugate <b>estar</b> and add the gerund. It’s like “être en train de” or the English <i>-ing</i> form.'),
        ex: [E('¿Qué estás haciendo? — Estoy cocinando.', 'Qu’es-tu en train de faire ? — Je cuisine.', 'What are you doing? — I’m cooking.'), E('Los niños están durmiendo.', 'Les enfants dorment (en ce moment).', 'The children are sleeping.'), E('Está lloviendo mucho.', 'Il pleut beaucoup.', 'It’s raining hard.')],
        piege: T('L’espagnol n’emploie pas le gérondif pour le futur, contrairement à l’anglais : <i>I’m leaving tomorrow</i> = <b>Me voy mañana</b>, pas <i>estoy yéndome</i>.', 'Spanish does not use the gerund for the future, unlike English: <i>I’m leaving tomorrow</i> = <b>Me voy mañana</b>, not <i>estoy yéndome</i>.') },
      { h: T('Les pronoms avec le gérondif', 'Pronouns with the gerund'),
        p: T('Le pronom se place avant <i>estar</i> ou se colle au gérondif (avec un accent écrit) : <i>Me estoy duchando</i> = <i>Estoy duchándome</i>.', 'The pronoun goes before <i>estar</i> or is attached to the gerund (with a written accent): <i>Me estoy duchando</i> = <i>Estoy duchándome</i>.'),
        ex: [E('Te estoy escuchando. / Estoy escuchándote.', 'Je t’écoute.', 'I’m listening to you.'), E('¿Lo estás leyendo? — Sí, estoy leyéndolo.', 'Tu es en train de le lire ? — Oui, je le lis.', 'Are you reading it? — Yes, I’m reading it.')] },
    ],
    quiz: [
      Q('Gérondif de « comer » :', 'Gerund of “comer”:', ['comando', 'comiendo', 'comendo'], 1, '-er → -iendo.', '-er → -iendo.'),
      Q('Gérondif de « leer » :', 'Gerund of “leer”:', ['leiendo', 'leyendo', 'leendo'], 1, 'Voyelle + iendo → yendo.', 'Vowel + iendo → yendo.'),
      Q('« Il dort » (en ce moment)', '“He’s sleeping”', ['Está durmiendo.', 'Está dormiendo.', 'Es durmiendo.'], 0, 'Dormir → durmiendo, avec estar.', 'Dormir → durmiendo, with estar.'),
      Q('« Je pars demain »', '“I’m leaving tomorrow”', ['Estoy saliendo mañana.', 'Salgo mañana.', 'Estoy salgo mañana.'], 1, 'Futur proche : présent simple, pas le gérondif.', 'Near future: simple present, not the gerund.'),
      Q('Laquelle est correcte ?', 'Which is correct?', ['Estoy duchandome.', 'Estoy duchándome.', 'Estoy me duchando.'], 1, 'Pronom collé = accent écrit.', 'Attached pronoun = written accent.'),
    ],
  });
  X['a2-gerundio'] = [
    trou('Ahora estoy {trabajando}. (trabajar)', 'En ce moment je travaille.', 'I’m working right now.'),
    trou('¿Qué {estás} haciendo?', 'Qu’es-tu en train de faire ?', 'What are you doing?'),
    trou('Mi hermana está {leyendo} una novela. (leer)', 'Ma sœur lit un roman.', 'My sister is reading a novel.'),
    trou('Los niños están {durmiendo}. (dormir)', 'Les enfants dorment.', 'The children are sleeping.'),
    trou('Está {lloviendo}, coge el paraguas. (llover)', 'Il pleut, prends le parapluie.', 'It’s raining, take the umbrella.'),
    trou('Estamos {esperando} el autobús. (esperar)', 'Nous attendons le bus.', 'We’re waiting for the bus.'),
    ordre('¿Me estás escuchando o no?', 'Tu m’écoutes ou pas ?', 'Are you listening to me or not?'),
    ordre('Mis padres están viendo la tele.', 'Mes parents regardent la télé.', 'My parents are watching TV.'),
    trad('Je suis en train de manger.', 'I’m eating.', 'Estoy comiendo.', 'Yo estoy comiendo.'),
    trad('Que dis-tu ?', 'What are you saying?', '¿Qué estás diciendo?', '¿Qué dices?'),
  ];

  L({
    id: 'a2-duracion', niveau: 'A2', emoji: '⌛', es: 'Hace, desde, desde hace',
    titre: T('Exprimer la durée : hace, desde, llevar', 'Expressing duration: hace, desde, llevar'),
    resume: T('Il y a, depuis, ça fait… : situer une action dans le temps.', 'Ago, since, for…: placing an action in time.'),
    sections: [
      { h: T('Hace + durée = « il y a »', 'Hace + time = “ago”'),
        p: T('Avec un verbe au passé, <b>hace</b> + durée indique quand l’action a eu lieu : <i>Llegué hace dos días</i> (je suis arrivé il y a deux jours).', 'With a past verb, <b>hace</b> + time says when the action happened: <i>Llegué hace dos días</i> (I arrived two days ago).'),
        ex: [E('Terminé la carrera hace un año.', 'J’ai fini mes études il y a un an.', 'I finished my degree a year ago.'), E('¿Cuándo llamó? — Hace diez minutos.', 'Quand a-t-il appelé ? — Il y a dix minutes.', 'When did he call? — Ten minutes ago.')] },
      { h: T('Depuis : desde, desde hace, hace … que', 'Since / for: desde, desde hace, hace … que'),
        p: T('Pour une action qui <b>dure encore</b>, l’espagnol utilise le <b>présent</b> (comme le français) : <b>desde</b> + point de départ (<i>desde 2020, desde el lunes</i>), <b>desde hace</b> + durée (<i>desde hace tres años</i>), ou <b>hace</b> + durée + <b>que</b> en début de phrase.', 'For an action that <b>is still going on</b>, Spanish uses the <b>present</b> (as French does): <b>desde</b> + starting point (<i>desde 2020, desde el lunes</i>), <b>desde hace</b> + length (<i>desde hace tres años</i>), or <b>hace</b> + length + <b>que</b> at the start.'),
        tab: { tete: ['Español', 'Français', 'English'], lignes: [
          ['Vivo aquí desde 2020.', 'J’habite ici depuis 2020.', 'I’ve lived here since 2020.'], ['Vivo aquí desde hace cinco años.', 'J’habite ici depuis cinq ans.', 'I’ve lived here for five years.'],
          ['Hace cinco años que vivo aquí.', 'Ça fait cinq ans que j’habite ici.', 'It’s been five years since I moved here.'] ] },
        piege: T('Les anglophones disent <i>I have lived</i>, mais en espagnol on garde le <b>présent</b> : <i>vivo aquí desde hace…</i>, pas <i>he vivido</i>.', 'English speakers say <i>I have lived</i>, but Spanish keeps the <b>present</b>: <i>vivo aquí desde hace…</i>, not <i>he vivido</i>.') },
      { h: T('Llevar + durée + gérondif', 'Llevar + time + gerund'),
        p: T('Très courant à l’oral : <b>llevar</b> + durée + gérondif. <i>Llevo dos años estudiando español</i> = j’étudie l’espagnol depuis deux ans. Et pour une action qui ne se fait plus : <b>llevar</b> + durée + <b>sin</b> + infinitif.', 'Very common in speech: <b>llevar</b> + time + gerund. <i>Llevo dos años estudiando español</i> = I’ve been studying Spanish for two years. For something you haven’t done: <b>llevar</b> + time + <b>sin</b> + infinitive.'),
        ex: [E('Llevamos una hora esperando.', 'Ça fait une heure qu’on attend.', 'We’ve been waiting for an hour.'), E('Llevo tres días sin dormir bien.', 'Ça fait trois jours que je ne dors pas bien.', 'I haven’t slept well for three days.')] },
    ],
    quiz: [
      Q('« Je l’ai vu il y a une semaine »', '“I saw him a week ago”', ['Lo vi desde una semana.', 'Lo vi hace una semana.', 'Lo vi hay una semana.'], 1, 'Il y a (passé) : hace.', 'Ago: hace.'),
      Q('« J’étudie depuis lundi »', '“I’ve been studying since Monday”', ['Estudio desde el lunes.', 'Estudio hace el lunes.', 'He estudiado desde hace lunes.'], 0, 'Point de départ : desde.', 'Starting point: desde.'),
      Q('« Elle travaille ici depuis 3 ans »', '“She has worked here for 3 years”', ['Trabaja aquí desde tres años.', 'Trabaja aquí desde hace tres años.', 'Ha trabajado aquí hace tres años.'], 1, 'Durée qui continue : desde hace + présent.', 'Ongoing length: desde hace + present.'),
      Q('« Ça fait une heure que j’attends »', '“I’ve been waiting for an hour”', ['Llevo una hora esperando.', 'Llevo una hora esperar.', 'Llevo esperando hace una hora.'], 0, 'Llevar + durée + gérondif.', 'Llevar + time + gerund.'),
      Q('Hace dos meses ___ no fumo.', 'Hace dos meses ___ no fumo.', ['desde', 'que', 'hace'], 1, 'Hace + durée + que.', 'Hace + time + que.'),
    ],
  });
  X['a2-duracion'] = [
    trou('Llegué a Bogotá {hace} tres semanas.', 'Je suis arrivé à Bogotá il y a trois semaines.', 'I arrived in Bogotá three weeks ago.'),
    trou('Vivo en Quebec {desde} 2019.', 'J’habite au Québec depuis 2019.', 'I’ve lived in Quebec since 2019.'),
    trou('Estudio piano desde {hace} cinco años.', 'J’étudie le piano depuis cinq ans.', 'I’ve been studying piano for five years.'),
    trou('Hace mucho tiempo {que} no te veo.', 'Ça fait longtemps que je ne t’ai pas vu.', 'I haven’t seen you for a long time.'),
    trou('{Llevo} una hora buscando las llaves.', 'Ça fait une heure que je cherche les clés.', 'I’ve been looking for the keys for an hour.'),
    trou('Llevamos dos días {sin} salir de casa.', 'Ça fait deux jours que nous ne sortons pas.', 'We haven’t left the house for two days.'),
    ordre('¿Cuánto tiempo hace que vives aquí?', 'Depuis combien de temps habites-tu ici ?', 'How long have you lived here?'),
    ordre('La conocí hace diez años en Lima.', 'Je l’ai rencontrée il y a dix ans à Lima.', 'I met her ten years ago in Lima.'),
    trad('Je travaille ici depuis deux ans.', 'I’ve worked here for two years.', 'Trabajo aquí desde hace dos años.', 'Hace dos años que trabajo aquí.', 'Llevo dos años trabajando aquí.'),
    trad('Il a appelé il y a cinq minutes.', 'He called five minutes ago.', 'Llamó hace cinco minutos.', 'Él llamó hace cinco minutos.'),
  ];

  L({
    id: 'a2-muy-mucho', niveau: 'A2', emoji: '⚖️', es: 'Muy y mucho, bueno y bien',
    titre: T('Muy ou mucho ? Bueno ou bien ?', 'Muy or mucho? Bueno or bien?'),
    resume: T('Les petits mots que tout le monde confond, enfin clairs.', 'The little words everyone mixes up, finally clear.'),
    sections: [
      { h: T('Muy ou mucho ?', 'Muy or mucho?'),
        p: T('<b>Muy</b> (très) se place devant un <b>adjectif</b> ou un <b>adverbe</b> et ne change jamais. <b>Mucho</b> (beaucoup) accompagne un <b>nom</b> (et s’accorde : mucha, muchos, muchas) ou suit un <b>verbe</b> (invariable).', '<b>Muy</b> (very) goes before an <b>adjective</b> or <b>adverb</b> and never changes. <b>Mucho</b> (a lot / much) goes with a <b>noun</b> (and agrees: mucha, muchos, muchas) or after a <b>verb</b> (invariable).'),
        ex: [E('La casa es muy bonita.', 'La maison est très jolie.', 'The house is very pretty.'), E('Tengo muchas amigas.', 'J’ai beaucoup d’amies.', 'I have lots of (female) friends.'), E('Trabajas mucho.', 'Tu travailles beaucoup.', 'You work a lot.')],
        piege: T('Seul : <b>¿Te gusta? — Sí, mucho.</b> (jamais <i>sí, muy</i>). Et <i>muy mucho</i> n’existe pas : on dit <b>muchísimo</b>.', 'On its own: <b>¿Te gusta? — Sí, mucho.</b> (never <i>sí, muy</i>). And <i>muy mucho</i> doesn’t exist: say <b>muchísimo</b>.') },
      { h: T('Bueno ou bien ?', 'Bueno or bien?'),
        p: T('<b>Bueno</b> est un adjectif (il qualifie un nom et s’accorde) ; <b>bien</b> est un adverbe (il accompagne un verbe). Devant un nom masculin singulier, <i>bueno</i> devient <b>buen</b> : <i>un buen día</i>. Même chose pour <i>malo → mal</i>.', '<b>Bueno</b> is an adjective (it describes a noun and agrees); <b>bien</b> is an adverb (it goes with a verb). Before a masculine singular noun, <i>bueno</i> becomes <b>buen</b>: <i>un buen día</i>. Same with <i>malo → mal</i>.'),
        tab: { tete: ['Adjectif', 'Adverbe'], lignes: [['un libro bueno / un buen libro', 'Cantas bien.'], ['una idea mala / una mala idea', 'Duermo mal.'], ['Es mejor (comparatif)', 'Lo haces mejor.']] },
        ex: [E('Es un buen profesor: explica muy bien.', 'C’est un bon professeur : il explique très bien.', 'He’s a good teacher: he explains very well.'), E('La comida está buena.', 'La nourriture est bonne.', 'The food is good (tasty).')] },
      { h: T('Poco, demasiado, bastante', 'Poco, demasiado, bastante'),
        p: T('Ils suivent la même logique que <i>mucho</i> : variables devant un nom, invariables avec un adjectif ou un verbe. <b>Un poco</b> = un peu (positif) ; <b>poco</b> = peu (négatif).', 'They work like <i>mucho</i>: they agree before a noun, are invariable with an adjective or verb. <b>Un poco</b> = a little (positive); <b>poco</b> = little (negative).'),
        ex: [E('Hay demasiada gente.', 'Il y a trop de monde.', 'There are too many people.'), E('Estoy un poco cansado.', 'Je suis un peu fatigué.', 'I’m a bit tired.'), E('Habla poco.', 'Il parle peu.', 'He doesn’t talk much.')] },
    ],
    quiz: [
      Q('Es ___ interesante.', 'Es ___ interesante.', ['mucho', 'muy', 'muchos'], 1, 'Devant un adjectif : muy.', 'Before an adjective: muy.'),
      Q('Tengo ___ trabajo.', 'Tengo ___ trabajo.', ['muy', 'mucho', 'mucha'], 1, 'Trabajo est masculin singulier : mucho.', 'Trabajo is masculine singular: mucho.'),
      Q('Hablas español muy ___.', 'Hablas español muy ___.', ['bueno', 'bien', 'buen'], 1, 'Avec un verbe : bien.', 'With a verb: bien.'),
      Q('Es un ___ amigo.', 'Es un ___ amigo.', ['bueno', 'buen', 'bien'], 1, 'Devant un nom masc. sing. : buen.', 'Before a masc. sing. noun: buen.'),
      Q('« Il y a trop de voitures »', '“There are too many cars”', ['Hay demasiado coches.', 'Hay demasiados coches.', 'Hay muy coches.'], 1, 'Devant un nom : accord, demasiados.', 'Before a noun: agreement, demasiados.'),
    ],
  });
  X['a2-muy-mucho'] = [
    trou('Esta ciudad es {muy} tranquila.', 'Cette ville est très calme.', 'This city is very quiet.'),
    trou('Hay {muchas} personas en la playa.', 'Il y a beaucoup de gens à la plage.', 'There are lots of people on the beach.'),
    trou('Me gusta {mucho} el cine.', 'J’aime beaucoup le cinéma.', 'I really like cinema.'),
    trou('Cocinas muy {bien}.', 'Tu cuisines très bien.', 'You cook very well.'),
    trou('Hoy hace {buen} tiempo.', 'Aujourd’hui il fait beau.', 'The weather is nice today.'),
    trou('Estoy {un} poco cansada.', 'Je suis un peu fatiguée.', 'I’m a bit tired.'),
    ordre('Es una película muy buena.', 'C’est un très bon film.', 'It’s a very good film.'),
    ordre('Bebes demasiado café por la noche.', 'Tu bois trop de café le soir.', 'You drink too much coffee at night.'),
    trad('Elle a beaucoup de livres.', 'She has a lot of books.', 'Tiene muchos libros.', 'Ella tiene muchos libros.'),
    trad('C’est une mauvaise idée.', 'It’s a bad idea.', 'Es una mala idea.'),
  ];
})();
