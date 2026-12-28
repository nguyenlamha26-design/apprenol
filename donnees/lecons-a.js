// =====================================================================
//  Leçons A1 et A2. Chaque leçon : sections (texte FR/EN, tableau,
//  exemples ES/FR/EN, encadrés astuce / culture / piège) puis un quiz.
//  Le texte peut contenir <b> et <i>.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const E = (es, fr, en) => ({ es, fr, en });
  const Q = (qfr, qen, choix, bon, efr, een) => ({ q: T(qfr, qen), choix, bon, expl: T(efr, een) });
  const L = (o) => (window.LECONS = (window.LECONS || []).concat(o));

  // ============================== A1 ==============================
  L({
    id: 'a1-saludos', niveau: 'A1', emoji: '👋', es: 'Saludar y presentarse',
    titre: T('Saluer et se présenter', 'Greetings and introductions'),
    resume: T('Dire bonjour, se présenter, demander des nouvelles, tutoyer ou vouvoyer.', 'Say hello, introduce yourself, ask how someone is, informal vs formal “you”.'),
    sections: [
      { h: T('Les salutations selon le moment', 'Greetings by time of day'),
        p: T('<b>Hola</b> marche partout et à toute heure. Pour être plus poli, on choisit selon le moment : <b>buenos días</b> jusqu’au déjeuner (vers 14 h en Espagne !), <b>buenas tardes</b> l’après-midi et en début de soirée, <b>buenas noches</b> le soir et pour se quitter avant de dormir.',
          '<b>Hola</b> works everywhere at any time. To be more polite, pick by time of day: <b>buenos días</b> until lunch (around 2 p.m. in Spain!), <b>buenas tardes</b> in the afternoon and early evening, <b>buenas noches</b> at night and when going to bed.'),
        tab: { tete: ['Español', 'Français', 'English'], lignes: [
          ['Hola', 'Salut / Bonjour', 'Hi / Hello'], ['Buenos días', 'Bonjour (matin)', 'Good morning'],
          ['Buenas tardes', 'Bonjour (après-midi)', 'Good afternoon'], ['Buenas noches', 'Bonsoir / Bonne nuit', 'Good evening / night'],
          ['Adiós', 'Au revoir', 'Goodbye'], ['Hasta luego', 'À plus tard', 'See you later'], ['Hasta mañana', 'À demain', 'See you tomorrow'], ['Chao / Chau', 'Salut (en partant)', 'Bye'] ] } },
      { h: T('Se présenter', 'Introducing yourself'),
        p: T('Trois façons de dire son nom : <b>Me llamo…</b> (je m’appelle), <b>Soy…</b> (je suis) et <b>Mi nombre es…</b> (plus formel). Pour demander : <b>¿Cómo te llamas?</b> (tu) ou <b>¿Cómo se llama usted?</b> (vous). Remarque les signes <b>¿</b> et <b>¡</b> à l’envers au début des questions et exclamations.',
          'Three ways to say your name: <b>Me llamo…</b> (my name is), <b>Soy…</b> (I am) and <b>Mi nombre es…</b> (more formal). To ask: <b>¿Cómo te llamas?</b> (informal) or <b>¿Cómo se llama usted?</b> (formal). Note the upside-down <b>¿</b> and <b>¡</b> at the start of questions and exclamations.'),
        ex: [E('¡Hola! Me llamo Lucía. ¿Y tú?', 'Salut ! Je m’appelle Lucía. Et toi ?', 'Hi! My name is Lucía. And you?'),
          E('Soy Marc, soy de Montreal.', 'Je suis Marc, je viens de Montréal.', 'I’m Marc, I’m from Montreal.'),
          E('Mucho gusto. / Encantada.', 'Enchanté(e).', 'Nice to meet you.'),
          E('¿De dónde eres? — Soy de Francia.', 'D’où viens-tu ? — Je viens de France.', 'Where are you from? — I’m from France.')],
        astuce: T('<b>Encantado</b> s’accorde : un homme dit <i>encantado</i>, une femme <i>encantada</i>. <b>Mucho gusto</b> ne change jamais.', '<b>Encantado</b> agrees with the speaker: a man says <i>encantado</i>, a woman <i>encantada</i>. <b>Mucho gusto</b> never changes.') },
      { h: T('Tú ou usted ?', 'Tú or usted?'),
        p: T('<b>Tú</b> = tu, <b>usted</b> = vous de politesse. Attention : <i>usted</i> se conjugue comme <b>él / ella</b> (3e personne) : <i>¿Cómo está usted?</i> Au pluriel, <b>ustedes</b> sert en Amérique latine pour tout le monde, alors qu’en Espagne on dit <b>vosotros</b> entre amis.',
          '<b>Tú</b> = informal you, <b>usted</b> = formal you. Careful: <i>usted</i> takes the <b>él / ella</b> verb form (3rd person): <i>¿Cómo está usted?</i> In the plural, <b>ustedes</b> is used for everyone in Latin America, while Spain uses <b>vosotros</b> among friends.'),
        ex: [E('¿Cómo estás? — Muy bien, gracias. ¿Y tú?', 'Comment vas-tu ? — Très bien, merci. Et toi ?', 'How are you? — Very well, thanks. And you?'),
          E('¿Cómo está usted, señora Gómez?', 'Comment allez-vous, madame Gómez ?', 'How are you, Mrs. Gómez?'),
          E('¿Qué tal? — Bien. / Regular. / Fatal.', 'Ça va ? — Bien. / Comme ci comme ça. / Très mal.', 'How’s it going? — Fine. / So-so. / Awful.')],
        culture: T('En Espagne, on se fait deux bises (droite puis gauche) ; en Amérique latine, une seule bise entre femmes ou entre homme et femme. Entre hommes, une poignée de main ou une accolade (<i>abrazo</i>). En Colombie, on vouvoie (<i>usted</i>) même ses proches !', 'In Spain people give two kisses (right then left); in Latin America, one kiss between women or between a man and a woman. Men shake hands or hug (<i>abrazo</i>). In Colombia, people use <i>usted</i> even with family!') },
      { h: T('Les mots de politesse', 'Polite words'),
        tab: { tete: ['Español', 'Français', 'English'], lignes: [
          ['Por favor', 'S’il te/vous plaît', 'Please'], ['Gracias / Muchas gracias', 'Merci / Merci beaucoup', 'Thanks / Thank you very much'],
          ['De nada', 'De rien', 'You’re welcome'], ['Perdón / Disculpe', 'Pardon / Excusez-moi', 'Sorry / Excuse me'],
          ['Lo siento', 'Je suis désolé(e)', 'I’m sorry'], ['Con permiso', 'Pardon (pour passer)', 'Excuse me (to pass)'] ] } },
    ],
    quiz: [
      Q('Il est 11 h du matin. Que dis-tu ?', 'It’s 11 a.m. What do you say?', ['Buenas noches', 'Buenos días', 'Buenas tardes'], 1, 'Le matin (jusqu’au repas de midi) : buenos días.', 'In the morning (until lunch): buenos días.'),
      Q('Comment demander poliment son nom à une personne âgée ?', 'How do you politely ask an older person’s name?', ['¿Cómo te llamas?', '¿Cómo se llama usted?', '¿Quién eres?'], 1, 'Avec usted, on emploie la 3e personne : se llama.', 'With usted, use the 3rd person: se llama.'),
      Q('Une femme dit, en serrant la main :', 'A woman says, shaking hands:', ['Encantado', 'Encantada', 'Encantados'], 1, 'L’adjectif s’accorde avec la personne qui parle.', 'The adjective agrees with the speaker.'),
      Q('« De nada » répond à…', '“De nada” answers…', ['Gracias', 'Hola', 'Lo siento'], 0, 'De nada = de rien.', 'De nada = you’re welcome.'),
      Q('Quel signe ouvre une question en espagnol ?', 'Which sign opens a question in Spanish?', ['?', '¿', '¡'], 1, 'Les questions s’ouvrent avec ¿ et se ferment avec ?.', 'Questions open with ¿ and close with ?.'),
    ],
  });

  L({
    id: 'a1-pronunciacion', niveau: 'A1', emoji: '🔤', es: 'El alfabeto y la pronunciación',
    titre: T('Alphabet, prononciation et accent écrit', 'Alphabet, pronunciation and written accents'),
    resume: T('Les sons propres à l’espagnol, la règle de l’accent tonique et l’accent écrit.', 'Spanish-specific sounds, stress rules and written accents.'),
    sections: [
      { h: T('Une langue qui se lit comme elle s’écrit', 'A language read as it is written'),
        p: T('Bonne nouvelle : en espagnol, presque toutes les lettres se prononcent, et toujours de la même façon. Le <b>e</b> final se prononce (<i>noche</i> = « notché »), le <b>u</b> se dit « ou », et le <b>h</b> est toujours muet (<i>hola</i> = « ola »).',
          'Good news: in Spanish almost every letter is pronounced, and always the same way. Final <b>e</b> is pronounced (<i>noche</i> = “NO-cheh”), <b>u</b> sounds like “oo”, and <b>h</b> is always silent (<i>hola</i> = “O-la”).'),
        tab: { tete: ['Lettre', 'Son', 'Exemple'], lignes: [
          ['ñ', 'gn de « montagne » / ny of “canyon”', 'España, mañana'], ['j, g (+e, i)', 'r raclé du fond de la gorge / throaty h (Scottish “loch”)', 'jamón, gente'],
          ['ll, y', 'y de « yaourt » (« ch » en Argentine) / y in “yes”', 'llamar, playa'], ['rr, r initial', 'r roulé fort / strongly rolled r', 'perro, Roma'],
          ['r (entre voyelles)', 'r battu, une seule fois / single tap', 'pero, cara'], ['c (+e, i), z', '« th » anglais en Espagne, s en Amérique / “th” in Spain, s in Latin America', 'cena, zapato'],
          ['v', 'comme b / like b', 'vino, Valencia'], ['ch', 'tch', 'chocolate'], ['qu (+e, i)', 'k (u muet)', 'queso, quiero'] ] },
        astuce: T('<b>pero</b> (mais) et <b>perro</b> (chien) ne se distinguent que par le r roulé. Entraîne-toi avec le bouton 🔊 !', '<b>pero</b> (but) and <b>perro</b> (dog) only differ by the rolled r. Practise with the 🔊 button!') },
      { h: T('Où tombe l’accent tonique ?', 'Where does the stress fall?'),
        p: T('Deux règles suffisent : <br>1. Le mot finit par une <b>voyelle, n ou s</b> → on appuie sur l’<b>avant-dernière</b> syllabe : <i>ca<b>sa</b></i>, <i>ha<b>blan</b></i>.<br>2. Il finit par une <b>autre consonne</b> → on appuie sur la <b>dernière</b> : <i>ha<b>blar</b></i>, <i>ciu<b>dad</b></i>.<br>Si le mot ne suit pas ces règles, on écrit un <b>accent (tilde)</b> : <i>café</i>, <i>canción</i>, <i>árbol</i>, <i>música</i>.',
          'Two rules are enough:<br>1. The word ends in a <b>vowel, n or s</b> → stress the <b>second-to-last</b> syllable: <i>ca<b>sa</b></i>, <i>ha<b>blan</b></i>.<br>2. It ends in <b>any other consonant</b> → stress the <b>last</b> one: <i>ha<b>blar</b></i>, <i>ciu<b>dad</b></i>.<br>When a word breaks these rules, it carries a <b>written accent (tilde)</b>: <i>café</i>, <i>canción</i>, <i>árbol</i>, <i>música</i>.'),
        ex: [E('papá / papa', 'papa / pomme de terre', 'dad / potato'), E('tú / tu', 'toi / ton', 'you / your'), E('sí / si', 'oui / si', 'yes / if'), E('él / el', 'il / le', 'he / the')],
        piege: T('L’accent change parfois le sens : <i>hablo</i> (je parle) / <i>habló</i> (il a parlé). Il est obligatoire à l’écrit.', 'The accent can change the meaning: <i>hablo</i> (I speak) / <i>habló</i> (he spoke). It is compulsory in writing.') },
      { h: T('L’alphabet', 'The alphabet'),
        p: T('A (a), B (be), C (ce), D (de), E (e), F (efe), G (ge), H (hache), I (i), J (jota), K (ka), L (ele), M (eme), N (ene), Ñ (eñe), O (o), P (pe), Q (cu), R (erre), S (ese), T (te), U (u), V (uve), W (uve doble), X (equis), Y (ye), Z (zeta).',
          'A (a), B (be), C (ce), D (de), E (e), F (efe), G (ge), H (hache), I (i), J (jota), K (ka), L (ele), M (eme), N (ene), Ñ (eñe), O (o), P (pe), Q (cu), R (erre), S (ese), T (te), U (u), V (uve), W (uve doble), X (equis), Y (ye), Z (zeta).'),
        culture: T('Le <b>seseo</b> (prononcer z et c comme s) est la norme dans toute l’Amérique latine, aux Canaries et dans une partie de l’Andalousie : 90 % des hispanophones parlent ainsi. Les deux prononciations sont correctes.', '<b>Seseo</b> (pronouncing z and c as s) is the norm throughout Latin America, the Canary Islands and parts of Andalusia: 90% of Spanish speakers talk this way. Both are correct.') },
    ],
    quiz: [
      Q('Comment se prononce le h de « hotel » ?', 'How is the h in “hotel” pronounced?', ['Aspiré', 'Muet', 'Comme j'], 1, 'Le h espagnol est toujours muet.', 'Spanish h is always silent.'),
      Q('Où est l’accent tonique de « hablan » ?', 'Where is the stress in “hablan”?', ['HA-blan', 'ha-BLAN'], 0, 'Finit par n → avant-dernière syllabe.', 'Ends in n → second-to-last syllable.'),
      Q('Quel mot doit porter un accent écrit ?', 'Which word needs a written accent?', ['cancion', 'ciudad', 'casa'], 0, 'canción : finit par n mais l’accent tombe sur la dernière syllabe.', 'canción: ends in n but is stressed on the last syllable.'),
      Q('« perro » signifie…', '“perro” means…', ['mais', 'chien / dog', 'poire'], 1, 'Avec rr roulé : perro = chien.', 'With a rolled rr: perro = dog.'),
      Q('Dans quelle région dit-on « cinco » avec un son s ?', 'Where is “cinco” said with an s sound?', ['À Madrid', 'Au Mexique', 'À Burgos'], 1, 'Le seseo est la norme en Amérique latine.', 'Seseo is the norm in Latin America.'),
    ],
  });

  L({
    id: 'a1-genero', niveau: 'A1', emoji: '🧩', es: 'Artículos, género y plural',
    titre: T('Articles, genre et pluriel', 'Articles, gender and plural'),
    resume: T('el, la, los, las, un, una ; masculin ou féminin ; former le pluriel ; accorder les adjectifs.', 'el, la, los, las, un, una; masculine or feminine; plurals; adjective agreement.'),
    sections: [
      { h: T('Les articles', 'Articles'),
        tab: { tete: ['', 'Masc. sing.', 'Fém. sing.', 'Masc. plur.', 'Fém. plur.'], lignes: [
          ['Défini / definite', 'el', 'la', 'los', 'las'], ['Indéfini / indefinite', 'un', 'una', 'unos', 'unas'] ] },
        p: T('Contractions obligatoires : <b>a + el = al</b> et <b>de + el = del</b>. <i>Voy al mercado. Vengo del trabajo.</i> Mais pas avec <i>él</i> (il) ni avec un nom propre : <i>de El Salvador</i>.',
          'Compulsory contractions: <b>a + el = al</b> and <b>de + el = del</b>. <i>Voy al mercado. Vengo del trabajo.</i> But not with <i>él</i> (he) or a proper name: <i>de El Salvador</i>.') },
      { h: T('Masculin ou féminin ?', 'Masculine or feminine?'),
        p: T('En général : <b>-o</b> → masculin (<i>el libro</i>), <b>-a</b> → féminin (<i>la casa</i>). Sont aussi féminins les mots en <b>-ción, -sión, -dad, -tad, -tud</b> : <i>la canción, la ciudad, la libertad</i>. Exceptions célèbres : <i>el día, el mapa, el problema, el idioma, el tema</i> (souvent d’origine grecque en -ma) et <i>la mano, la foto, la moto, la radio</i>.',
          'Generally: <b>-o</b> → masculine (<i>el libro</i>), <b>-a</b> → feminine (<i>la casa</i>). Words in <b>-ción, -sión, -dad, -tad, -tud</b> are feminine too: <i>la canción, la ciudad, la libertad</i>. Famous exceptions: <i>el día, el mapa, el problema, el idioma, el tema</i> (often Greek words in -ma) and <i>la mano, la foto, la moto, la radio</i>.'),
        piege: T('Le genre change parfois par rapport au français : <i>el mar</i> (la mer), <i>la leche</i> (le lait), <i>el color</i>, <i>la nariz</i> (le nez), <i>el árbol</i>, <i>la sal</i>, <i>el dolor</i>.', 'Gender can differ from French: <i>el mar</i>, <i>la leche</i>, <i>el color</i>, <i>la nariz</i>, <i>el árbol</i>, <i>la sal</i>, <i>el dolor</i>.'),
        astuce: T('Devant un nom féminin qui commence par un <b>a- tonique</b>, on met <i>el</i> pour l’euphonie : <i>el agua fría, el águila</i>. Le mot reste féminin (fría) !', 'Before a feminine noun starting with a <b>stressed a-</b>, use <i>el</i> for sound: <i>el agua fría, el águila</i>. The noun stays feminine (fría)!') },
      { h: T('Le pluriel', 'Plurals'),
        p: T('Voyelle → <b>+s</b> (<i>casa → casas</i>). Consonne → <b>+es</b> (<i>ciudad → ciudades, flor → flores</i>). <b>-z → -ces</b> (<i>lápiz → lápices, vez → veces</i>). Les mots en -ión perdent l’accent au pluriel : <i>canción → canciones</i>.',
          'Vowel → <b>+s</b> (<i>casa → casas</i>). Consonant → <b>+es</b> (<i>ciudad → ciudades, flor → flores</i>). <b>-z → -ces</b> (<i>lápiz → lápices, vez → veces</i>). Words in -ión lose the accent in the plural: <i>canción → canciones</i>.') },
      { h: T('L’accord des adjectifs', 'Adjective agreement'),
        p: T('L’adjectif se place en général <b>après</b> le nom et s’accorde : <i>un gato negro, una casa blanca, unos coches rojos</i>. Les adjectifs en -e ou en consonne ne changent qu’au pluriel : <i>un chico inteligente, una chica inteligente</i>.',
          'Adjectives usually go <b>after</b> the noun and agree with it: <i>un gato negro, una casa blanca, unos coches rojos</i>. Adjectives ending in -e or a consonant only change in the plural: <i>un chico inteligente, una chica inteligente</i>.'),
        ex: [E('Las playas de Cancún son preciosas.', 'Les plages de Cancún sont magnifiques.', 'Cancún’s beaches are beautiful.'),
          E('Tengo un problema grande.', 'J’ai un gros problème.', 'I have a big problem.'),
          E('El agua está fría.', 'L’eau est froide.', 'The water is cold.')] },
    ],
    quiz: [
      Q('___ problema', '___ problema', ['el', 'la'], 0, 'Les mots grecs en -ma sont masculins : el problema.', 'Greek words in -ma are masculine: el problema.'),
      Q('___ ciudad', '___ ciudad', ['el', 'la'], 1, 'Les mots en -dad sont féminins.', 'Words in -dad are feminine.'),
      Q('Pluriel de « lápiz » :', 'Plural of “lápiz”:', ['lápizes', 'lápices', 'lápizs'], 1, '-z devient -ces.', '-z becomes -ces.'),
      Q('Voy ___ cine.', 'Voy ___ cine.', ['a el', 'al', 'el'], 1, 'a + el = al.', 'a + el = al.'),
      Q('El agua está muy ___.', 'El agua está muy ___.', ['frío', 'fría'], 1, 'Agua reste féminin malgré l’article el.', 'Agua is still feminine despite el.'),
    ],
  });

  L({
    id: 'a1-ser-estar', niveau: 'A1', emoji: '⚖️', es: 'Ser, estar y hay',
    titre: T('Ser, estar et hay', 'Ser, estar and hay'),
    resume: T('Les deux verbes « être » et la façon de dire « il y a ».', 'The two verbs “to be” and how to say “there is”.'),
    sections: [
      { h: T('Les formes', 'The forms'),
        tab: { tete: ['', 'ser', 'estar'], lignes: [['yo', 'soy', 'estoy'], ['tú', 'eres', 'estás'], ['él / ella / usted', 'es', 'está'], ['nosotros', 'somos', 'estamos'], ['vosotros', 'sois', 'estáis'], ['ellos / ustedes', 'son', 'están']] } },
      { h: T('SER : ce que l’on est', 'SER: what something is'),
        p: T('<b>Ser</b> sert à définir, identifier, décrire des traits durables : identité, nationalité, profession, caractère, apparence, matière, possession, heure et date, lieu d’un <i>événement</i>.',
          '<b>Ser</b> defines, identifies and describes lasting traits: identity, nationality, job, personality, looks, material, possession, time and date, the place of an <i>event</i>.'),
        ex: [E('Soy enfermera. Soy colombiana.', 'Je suis infirmière. Je suis colombienne.', 'I’m a nurse. I’m Colombian.'),
          E('Mi hermano es alto y simpático.', 'Mon frère est grand et sympathique.', 'My brother is tall and nice.'),
          E('Son las tres. Hoy es lunes.', 'Il est trois heures. Aujourd’hui, c’est lundi.', 'It’s three o’clock. Today is Monday.'),
          E('La fiesta es en mi casa.', 'La fête a lieu chez moi.', 'The party is at my house.')] },
      { h: T('ESTAR : comment / où l’on est', 'ESTAR: how / where something is'),
        p: T('<b>Estar</b> exprime un état passager, une émotion, une situation, et la localisation des personnes et des choses. Il sert aussi à la forme progressive : <i>estar + gérondif</i> (<i>estoy comiendo</i> = je suis en train de manger).',
          '<b>Estar</b> expresses temporary states, emotions, conditions and the location of people and things. It also forms the progressive: <i>estar + gerund</i> (<i>estoy comiendo</i> = I’m eating).'),
        ex: [E('Estoy cansado hoy.', 'Je suis fatigué aujourd’hui.', 'I’m tired today.'),
          E('Madrid está en el centro de España.', 'Madrid se trouve au centre de l’Espagne.', 'Madrid is in the centre of Spain.'),
          E('La sopa está fría.', 'La soupe est froide (refroidie).', 'The soup is cold (has gone cold).'),
          E('Estamos estudiando español.', 'Nous sommes en train d’étudier l’espagnol.', 'We are studying Spanish.')],
        astuce: T('Moyen mnémotechnique : <b>« Comment tu te sens et où tu es, utilise toujours ESTAR »</b> (How you feel and where you are, that’s when you use estar).', 'Mnemonic: <b>“How you feel and where you are, that’s when you use estar.”</b>') },
      { h: T('Quand le sens change', 'When the meaning changes'),
        tab: { tete: ['', 'ser', 'estar'], lignes: [['aburrido', 'ennuyeux / boring', 'qui s’ennuie / bored'], ['listo', 'intelligent / clever', 'prêt / ready'], ['malo', 'méchant, mauvais / bad', 'malade / sick'], ['rico', 'riche / rich', 'délicieux / tasty'], ['verde', 'vert / green', 'pas mûr / unripe']] } },
      { h: T('HAY : il y a', 'HAY: there is / there are'),
        p: T('<b>Hay</b> (du verbe haber) est invariable : <i>hay un banco, hay dos bancos</i>. On l’utilise pour dire qu’une chose <b>existe</b> (souvent avec un, una, números, mucho…), alors que <b>estar</b> localise une chose précise (avec el, la, mi…).',
          '<b>Hay</b> (from haber) never changes: <i>hay un banco, hay dos bancos</i>. Use it to say something <b>exists</b> (often with un, una, numbers, mucho…), while <b>estar</b> locates a specific thing (with el, la, mi…).'),
        ex: [E('¿Hay una farmacia por aquí? — Sí, la farmacia está en la plaza.', 'Il y a une pharmacie par ici ? — Oui, la pharmacie est sur la place.', 'Is there a pharmacy around here? — Yes, the pharmacy is on the square.')],
        piege: T('On ne dit jamais <s>hay el museo</s> : <i>el museo está…</i>', 'Never say <s>hay el museo</s>: <i>el museo está…</i>') },
    ],
    quiz: [
      Q('Mi madre ___ profesora.', 'Mi madre ___ profesora.', ['es', 'está'], 0, 'Profession → ser.', 'Job → ser.'),
      Q('¿Dónde ___ el baño?', '¿Dónde ___ el baño?', ['es', 'está', 'hay'], 1, 'Localisation d’une chose précise → estar.', 'Location of a specific thing → estar.'),
      Q('___ muchos turistas en Cusco.', '___ muchos turistas en Cusco.', ['Están', 'Son', 'Hay'], 2, 'Existence d’une quantité → hay.', 'Existence of a quantity → hay.'),
      Q('Hoy ___ muy contenta.', 'Hoy ___ muy contenta.', ['soy', 'estoy'], 1, 'Émotion passagère → estar.', 'Temporary emotion → estar.'),
      Q('« Estoy listo » veut dire…', '“Estoy listo” means…', ['Je suis intelligent / I’m clever', 'Je suis prêt / I’m ready'], 1, 'Estar listo = être prêt ; ser listo = être intelligent.', 'Estar listo = to be ready; ser listo = to be clever.'),
      Q('El concierto ___ en el estadio.', 'El concierto ___ en el estadio.', ['es', 'está'], 0, 'Lieu d’un événement → ser.', 'Place of an event → ser.'),
    ],
  });

  L({
    id: 'a1-presente', niveau: 'A1', emoji: '⏱️', es: 'El presente de indicativo',
    titre: T('Le présent des verbes réguliers', 'Present tense of regular verbs'),
    resume: T('Conjuguer les verbes en -ar, -er, -ir et se passer des pronoms sujets.', 'Conjugating -ar, -er, -ir verbs and dropping subject pronouns.'),
    sections: [
      { h: T('Trois groupes, une logique', 'Three groups, one logic'),
        p: T('On enlève la terminaison de l’infinitif (-ar, -er, -ir) et on ajoute celle de la personne.', 'Remove the infinitive ending (-ar, -er, -ir) and add the person’s ending.'),
        tab: { tete: ['', 'hablar', 'comer', 'vivir'], lignes: [
          ['yo', 'habl<b>o</b>', 'com<b>o</b>', 'viv<b>o</b>'], ['tú', 'habl<b>as</b>', 'com<b>es</b>', 'viv<b>es</b>'],
          ['él / ella / usted', 'habl<b>a</b>', 'com<b>e</b>', 'viv<b>e</b>'], ['nosotros', 'habl<b>amos</b>', 'com<b>emos</b>', 'viv<b>imos</b>'],
          ['vosotros', 'habl<b>áis</b>', 'com<b>éis</b>', 'viv<b>ís</b>'], ['ellos / ustedes', 'habl<b>an</b>', 'com<b>en</b>', 'viv<b>en</b>'] ] },
        astuce: T('-er et -ir ne diffèrent qu’à nosotros et vosotros. Les -ar ont un <b>a</b> partout sauf au « yo ».', '-er and -ir only differ for nosotros and vosotros. -ar verbs have an <b>a</b> everywhere except “yo”.') },
      { h: T('On omet le pronom sujet', 'Subject pronouns are dropped'),
        p: T('La terminaison suffit à savoir qui parle : <i>Hablo español</i> (je parle). On garde le pronom seulement pour insister ou distinguer : <i>Yo trabajo, pero él estudia</i>.',
          'The ending already tells who is speaking: <i>Hablo español</i> (I speak). Keep the pronoun only for emphasis or contrast: <i>Yo trabajo, pero él estudia</i>.'),
        ex: [E('Vivimos en Quebec y trabajamos en un hotel.', 'Nous habitons au Québec et nous travaillons dans un hôtel.', 'We live in Quebec and work at a hotel.'),
          E('¿Comes carne? — No, soy vegetariana.', 'Tu manges de la viande ? — Non, je suis végétarienne.', 'Do you eat meat? — No, I’m vegetarian.'),
          E('Mis amigos leen mucho.', 'Mes amis lisent beaucoup.', 'My friends read a lot.')] },
      { h: T('La négation et les questions', 'Negation and questions'),
        p: T('<b>No</b> se place devant le verbe : <i>No hablo alemán</i>. Pas besoin d’auxiliaire pour les questions : l’intonation suffit (<i>¿Hablas inglés?</i>). Mots interrogatifs, toujours avec accent : <b>qué</b> (quoi), <b>quién</b> (qui), <b>dónde</b> (où), <b>cuándo</b> (quand), <b>cómo</b> (comment), <b>por qué</b> (pourquoi), <b>cuánto</b> (combien), <b>cuál</b> (lequel).',
          '<b>No</b> goes before the verb: <i>No hablo alemán</i>. No auxiliary needed for questions: intonation is enough (<i>¿Hablas inglés?</i>). Question words always carry an accent: <b>qué</b> (what), <b>quién</b> (who), <b>dónde</b> (where), <b>cuándo</b> (when), <b>cómo</b> (how), <b>por qué</b> (why), <b>cuánto</b> (how much), <b>cuál</b> (which).'),
        culture: T('« Por qué » (pourquoi) s’écrit en deux mots avec accent ; « porque » (parce que) en un seul mot sans accent.', '“Por qué” (why) is two words with an accent; “porque” (because) is one word without.') },
    ],
    quiz: [
      Q('Nosotros ___ (vivir) en Lima.', 'Nosotros ___ (vivir) en Lima.', ['vivemos', 'vivimos', 'viven'], 1, '-ir → -imos.', '-ir → -imos.'),
      Q('Tú ___ (hablar) muy bien.', 'Tú ___ (hablar) muy bien.', ['hablas', 'hables', 'habla'], 0, '-ar, tú → -as.', '-ar, tú → -as.'),
      Q('Ellos ___ (comer) a las dos.', 'Ellos ___ (comer) a las dos.', ['coman', 'comen', 'comemos'], 1, '-er, ellos → -en.', '-er, ellos → -en.'),
      Q('« Je ne parle pas allemand » :', '“I don’t speak German”:', ['Hablo no alemán', 'No hablo alemán', 'No hablo no alemán'], 1, 'No devant le verbe.', 'No before the verb.'),
      Q('« Pourquoi ? » s’écrit :', '“Why?” is written:', ['¿Porque?', '¿Por qué?', '¿Porqué?'], 1, 'Deux mots, accent sur qué.', 'Two words, accent on qué.'),
    ],
  });

  L({
    id: 'a1-gustar', niveau: 'A1', emoji: '❤️', es: 'Gustar y los gustos',
    titre: T('Gustar : parler de ses goûts', 'Gustar: talking about likes'),
    resume: T('La construction inversée de gustar, encantar, interesar ; dire qu’on est d’accord (a mí también / tampoco).', 'The reversed structure of gustar, encantar, interesar; agreeing (a mí también / tampoco).'),
    sections: [
      { h: T('Une construction « à l’envers »', 'An “upside-down” structure'),
        p: T('<b>Gustar</b> signifie littéralement « plaire ». La chose aimée est le sujet ; la personne est un complément : <i>Me gusta el chocolate</i> = le chocolat me plaît. Le verbe est donc au singulier (<b>gusta</b>) ou au pluriel (<b>gustan</b>) selon la chose aimée.',
          '<b>Gustar</b> literally means “to please”. The liked thing is the subject; the person is an object: <i>Me gusta el chocolate</i> = chocolate pleases me. So the verb is singular (<b>gusta</b>) or plural (<b>gustan</b>) depending on what is liked.'),
        tab: { tete: ['(insistance)', 'pronom', 'verbe', 'chose'], lignes: [
          ['(a mí)', 'me', 'gusta', 'el café / bailar'], ['(a ti)', 'te', 'gusta', 'la música'], ['(a él / ella / usted)', 'le', 'gustan', 'los perros'],
          ['(a nosotros)', 'nos', 'gustan', 'las películas'], ['(a vosotros)', 'os', 'gusta', 'viajar'], ['(a ellos / ustedes)', 'les', 'gusta', 'el fútbol'] ] },
        ex: [E('Me gustan los tacos al pastor.', 'J’aime les tacos al pastor.', 'I like tacos al pastor.'),
          E('A mi hermana le encanta bailar salsa.', 'Ma sœur adore danser la salsa.', 'My sister loves dancing salsa.'),
          E('No nos gusta madrugar.', 'Nous n’aimons pas nous lever tôt.', 'We don’t like getting up early.')],
        piege: T('Avec un infinitif, toujours au singulier : <i>Me gusta cantar y bailar</i>.', 'With an infinitive, always singular: <i>Me gusta cantar y bailar</i>.') },
      { h: T('Verbes qui fonctionnent pareil', 'Verbs that work the same way'),
        p: T('<b>encantar</b> (adorer), <b>interesar</b> (intéresser), <b>molestar</b> (déranger), <b>doler</b> (faire mal), <b>importar</b> (importer), <b>parecer</b> (sembler), <b>apetecer</b> (avoir envie, en Espagne).',
          '<b>encantar</b> (to love), <b>interesar</b> (to interest), <b>molestar</b> (to bother), <b>doler</b> (to hurt), <b>importar</b> (to matter), <b>parecer</b> (to seem), <b>apetecer</b> (to feel like, in Spain).'),
        ex: [E('Me duele la cabeza.', 'J’ai mal à la tête.', 'I have a headache.'), E('¿Te molesta el ruido?', 'Le bruit te dérange ?', 'Does the noise bother you?')] },
      { h: T('Moi aussi / moi non plus', 'Me too / me neither'),
        tab: { tete: ['Phrase', 'Accord', 'Désaccord'], lignes: [
          ['Me gusta el cine.', 'A mí también.', 'A mí no.'], ['No me gusta el frío.', 'A mí tampoco.', 'A mí sí.'] ] },
        culture: T('Le verbe <b>apetecer</b> est très espagnol (<i>¿Te apetece un café?</i>). Au Mexique on dira plutôt <i>¿Se te antoja un café?</i>', '<b>Apetecer</b> is very Spanish (<i>¿Te apetece un café?</i>). In Mexico you’d say <i>¿Se te antoja un café?</i>') },
    ],
    quiz: [
      Q('Me ___ las películas de terror.', 'Me ___ las películas de terror.', ['gusta', 'gustan', 'gusto'], 1, 'Chose au pluriel → gustan.', 'Plural thing → gustan.'),
      Q('A Pedro ___ gusta el fútbol.', 'A Pedro ___ gusta el fútbol.', ['le', 'lo', 'se'], 0, 'Pronom indirect de 3e personne : le.', '3rd-person indirect pronoun: le.'),
      Q('« No me gusta el frío. » — « ___ » (accord)', '“No me gusta el frío.” — “___” (agree)', ['A mí también', 'A mí tampoco', 'A mí sí'], 1, 'Accord avec une phrase négative : tampoco.', 'Agreeing with a negative: tampoco.'),
      Q('« J’ai mal aux pieds » :', '“My feet hurt”:', ['Me duele los pies', 'Me duelen los pies', 'Tengo dolor los pies'], 1, 'Los pies est pluriel → duelen.', 'Los pies is plural → duelen.'),
      Q('Nos ___ viajar y leer.', 'Nos ___ viajar y leer.', ['gusta', 'gustan'], 0, 'Infinitifs → singulier.', 'Infinitives → singular.'),
    ],
  });

  L({
    id: 'a1-numeros', niveau: 'A1', emoji: '🔢', es: 'Números, la hora y las fechas',
    titre: T('Nombres, heure et dates', 'Numbers, time and dates'),
    resume: T('Compter jusqu’à un million, dire l’heure, les jours, les mois et la date.', 'Count to a million, tell the time, days, months and dates.'),
    sections: [
      { h: T('De 0 à 30', '0 to 30'),
        p: T('0 cero · 1 uno · 2 dos · 3 tres · 4 cuatro · 5 cinco · 6 seis · 7 siete · 8 ocho · 9 nueve · 10 diez · 11 once · 12 doce · 13 trece · 14 catorce · 15 quince · 16 dieciséis · 17 diecisiete · 18 dieciocho · 19 diecinueve · 20 veinte · 21 veintiuno · 22 veintidós · 23 veintitrés · 30 treinta.',
          '0 cero · 1 uno · 2 dos · 3 tres · 4 cuatro · 5 cinco · 6 seis · 7 siete · 8 ocho · 9 nueve · 10 diez · 11 once · 12 doce · 13 trece · 14 catorce · 15 quince · 16 dieciséis · 17 diecisiete · 18 dieciocho · 19 diecinueve · 20 veinte · 21 veintiuno · 22 veintidós · 23 veintitrés · 30 treinta.'),
        astuce: T('De 16 à 29, on écrit en un seul mot. À partir de 31 : <b>treinta y uno</b>, <b>cuarenta y dos</b>… (avec « y »).', 'From 16 to 29, one word. From 31: <b>treinta y uno</b>, <b>cuarenta y dos</b>… (with “y”).') },
      { h: T('Dizaines, centaines, milliers', 'Tens, hundreds, thousands'),
        tab: { tete: ['', '', ''], lignes: [
          ['40 cuarenta', '100 cien', '1 000 mil'], ['50 cincuenta', '101 ciento uno', '2 000 dos mil'], ['60 sesenta', '200 doscientos/as', '1 000 000 un millón'],
          ['70 setenta', '500 quinientos/as', '2 000 000 dos millones'], ['80 ochenta', '700 setecientos/as', ''], ['90 noventa', '900 novecientos/as', ''] ] },
        piege: T('<b>Cien</b> pile, mais <b>ciento</b> + autre chose : <i>cien euros, ciento veinte euros</i>. Les centaines s’accordent : <i>doscientas personas</i>. On ne dit jamais <s>un mil</s>.', '<b>Cien</b> exactly, but <b>ciento</b> + more: <i>cien euros, ciento veinte euros</i>. Hundreds agree: <i>doscientas personas</i>. Never say <s>un mil</s>.') },
      { h: T('L’heure', 'Telling the time'),
        p: T('<b>¿Qué hora es?</b> → <i>Es la una</i> (singulier), <i>Son las dos / las tres…</i> Minutes : <b>y cuarto</b> (et quart), <b>y media</b> (et demie), <b>menos cuarto</b> (moins le quart), <b>menos diez</b>. Pour un rendez-vous : <i>¿A qué hora…? — A las ocho.</i>',
          '<b>¿Qué hora es?</b> → <i>Es la una</i> (singular), <i>Son las dos / las tres…</i> Minutes: <b>y cuarto</b> (quarter past), <b>y media</b> (half past), <b>menos cuarto</b> (quarter to), <b>menos diez</b>. For appointments: <i>¿A qué hora…? — A las ocho.</i>'),
        ex: [E('Son las cuatro y media de la tarde.', 'Il est quatre heures et demie de l’après-midi.', 'It’s half past four in the afternoon.'),
          E('Es la una menos cuarto.', 'Il est une heure moins le quart.', 'It’s a quarter to one.'),
          E('La clase empieza a las nueve en punto.', 'Le cours commence à neuf heures pile.', 'Class starts at nine o’clock sharp.')] },
      { h: T('Jours, mois et dates', 'Days, months and dates'),
        p: T('Jours (sans majuscule) : lunes, martes, miércoles, jueves, viernes, sábado, domingo. Mois : enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre. La date : <i>Hoy es <b>el</b> 12 <b>de</b> octubre <b>de</b> 2026</i>. « Le lundi » = <i>el lunes</i> ; « tous les lundis » = <i>los lunes</i>.',
          'Days (lowercase): lunes, martes, miércoles, jueves, viernes, sábado, domingo. Months: enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre. Dates: <i>Hoy es <b>el</b> 12 <b>de</b> octubre <b>de</b> 2026</i>. “On Monday” = <i>el lunes</i>; “on Mondays” = <i>los lunes</i>.'),
        culture: T('Le 12 octobre est le <i>Día de la Hispanidad</i> en Espagne ; dans plusieurs pays d’Amérique, on parle plutôt de <i>Día de la Resistencia Indígena</i> ou <i>Día del Respeto a la Diversidad Cultural</i>.', 'October 12 is <i>Día de la Hispanidad</i> in Spain; several American countries call it <i>Día de la Resistencia Indígena</i> or <i>Día del Respeto a la Diversidad Cultural</i>.') },
    ],
    quiz: [
      Q('47 se dit :', '47 is:', ['cuarentaisiete', 'cuarenta y siete', 'cuatro y siete'], 1, 'À partir de 31 : dizaine + y + unité.', 'From 31: tens + y + units.'),
      Q('100 livres :', '100 books:', ['ciento libros', 'cien libros'], 1, 'Cien pile.', 'Exactly cien.'),
      Q('Il est 1 h 15 :', 'It’s 1:15:', ['Son la una y cuarto', 'Es la una y cuarto'], 1, 'Une heure → es la una.', 'One o’clock → es la una.'),
      Q('500 personnes :', '500 people:', ['quinientas personas', 'cincocientas personas', 'quinientos personas'], 0, 'Quinientos est irrégulier et s’accorde au féminin.', 'Quinientos is irregular and agrees in the feminine.'),
      Q('« Le samedi, je joue au foot » (habitude) :', '“On Saturdays I play football”:', ['El sábado juego…', 'Los sábados juego…'], 1, 'Habitude → los + jour.', 'Habit → los + day.'),
    ],
  });

  // ============================== A2 ==============================
  L({
    id: 'a2-irregulares', niveau: 'A2', emoji: '🔀', es: 'Verbos irregulares en presente',
    titre: T('Les présents irréguliers', 'Irregular present tense'),
    resume: T('Diphtongues (e→ie, o→ue), e→i, « yo » irrégulier et les grands irréguliers.', 'Stem changes (e→ie, o→ue), e→i, irregular “yo” and the big irregulars.'),
    sections: [
      { h: T('Les verbes « botte »', '“Boot” verbs'),
        p: T('Beaucoup de verbes changent la voyelle du radical quand elle est accentuée, c’est-à-dire à toutes les personnes <b>sauf nosotros et vosotros</b>. Si on colorie ces formes dans le tableau, on obtient la forme d’une botte !',
          'Many verbs change their stem vowel when it is stressed — that is, in every form <b>except nosotros and vosotros</b>. Shade those forms in the table and you get the shape of a boot!'),
        tab: { tete: ['', 'e → ie : querer', 'o → ue : poder', 'e → i : pedir', 'u → ue : jugar'], lignes: [
          ['yo', 'qu<b>ie</b>ro', 'p<b>ue</b>do', 'p<b>i</b>do', 'j<b>ue</b>go'], ['tú', 'qu<b>ie</b>res', 'p<b>ue</b>des', 'p<b>i</b>des', 'j<b>ue</b>gas'],
          ['él', 'qu<b>ie</b>re', 'p<b>ue</b>de', 'p<b>i</b>de', 'j<b>ue</b>ga'], ['nosotros', 'queremos', 'podemos', 'pedimos', 'jugamos'],
          ['vosotros', 'queréis', 'podéis', 'pedís', 'jugáis'], ['ellos', 'qu<b>ie</b>ren', 'p<b>ue</b>den', 'p<b>i</b>den', 'j<b>ue</b>gan'] ] },
        p2: T('Autres verbes fréquents — e→ie : pensar, empezar, cerrar, entender, preferir, sentir. o→ue : volver, dormir, encontrar, contar, recordar, costar. e→i : servir, repetir, seguir, vestir.',
          'Other common verbs — e→ie: pensar, empezar, cerrar, entender, preferir, sentir. o→ue: volver, dormir, encontrar, contar, recordar, costar. e→i: servir, repetir, seguir, vestir.') },
      { h: T('« Yo » irrégulier', 'Irregular “yo”'),
        p: T('Certains verbes ne sont irréguliers qu’à la première personne : <b>hago</b> (hacer), <b>pongo</b> (poner), <b>salgo</b> (salir), <b>traigo</b> (traer), <b>sé</b> (saber), <b>veo</b> (ver), <b>doy</b> (dar), <b>conozco</b> (conocer) et tous les -cer/-cir comme <i>conducir → conduzco</i>.',
          'Some verbs are irregular only in the first person: <b>hago</b> (hacer), <b>pongo</b> (poner), <b>salgo</b> (salir), <b>traigo</b> (traer), <b>sé</b> (saber), <b>veo</b> (ver), <b>doy</b> (dar), <b>conozco</b> (conocer) and all -cer/-cir like <i>conducir → conduzco</i>.'),
        ex: [E('Los sábados salgo con mis amigos.', 'Le samedi, je sors avec mes amis.', 'On Saturdays I go out with my friends.'),
          E('No sé dónde está Tegucigalpa. — Yo sí, conozco Honduras.', 'Je ne sais pas où est Tegucigalpa. — Moi oui, je connais le Honduras.', 'I don’t know where Tegucigalpa is. — I do, I know Honduras.')] },
      { h: T('Doublement irréguliers', 'Doubly irregular'),
        tab: { tete: ['', 'tener', 'venir', 'decir', 'ir', 'oír'], lignes: [
          ['yo', 'tengo', 'vengo', 'digo', 'voy', 'oigo'], ['tú', 'tienes', 'vienes', 'dices', 'vas', 'oyes'], ['él', 'tiene', 'viene', 'dice', 'va', 'oye'],
          ['nosotros', 'tenemos', 'venimos', 'decimos', 'vamos', 'oímos'], ['vosotros', 'tenéis', 'venís', 'decís', 'vais', 'oís'], ['ellos', 'tienen', 'vienen', 'dicen', 'van', 'oyen'] ] },
        astuce: T('Expressions avec <b>tener</b> là où le français dit « avoir » ou « être » : <i>tener hambre, sed, frío, calor, sueño, miedo, prisa, razón</i>, <i>tener 20 años</i>, et l’obligation <b>tener que</b> + infinitif.', 'Expressions with <b>tener</b> where English uses “to be”: <i>tener hambre (hungry), sed (thirsty), frío (cold), calor (hot), sueño (sleepy), miedo (scared), prisa (in a hurry), razón (right)</i>, <i>tener 20 años</i>, and obligation <b>tener que</b> + infinitive.') },
    ],
    quiz: [
      Q('Nosotros ___ (poder) venir.', 'Nosotros ___ (poder) venir.', ['puedemos', 'podemos'], 1, 'Pas de diphtongue à nosotros.', 'No stem change for nosotros.'),
      Q('Yo ___ (conocer) a tu hermano.', 'Yo ___ (conocer) a tu hermano.', ['conoco', 'conozco', 'conosco'], 1, '-cer → -zco au « yo ».', '-cer → -zco in “yo”.'),
      Q('¿A qué hora ___ (empezar) la película?', '¿A qué hora ___ (empezar) la película?', ['empeza', 'empieza', 'empiezan'], 1, 'e → ie, 3e personne du singulier.', 'e → ie, 3rd person singular.'),
      Q('« J’ai faim » :', '“I’m hungry”:', ['Estoy hambre', 'Tengo hambre', 'Soy hambre'], 1, 'Tener hambre.', 'Tener hambre.'),
      Q('Ellos ___ (pedir) una pizza.', 'Ellos ___ (pedir) una pizza.', ['piden', 'pedan', 'pieden'], 0, 'e → i.', 'e → i.'),
      Q('Yo ___ (hacer) los deberes.', 'Yo ___ (hacer) los deberes.', ['haco', 'hago', 'hazo'], 1, 'hacer → hago.', 'hacer → hago.'),
    ],
  });

  L({
    id: 'a2-reflexivos', niveau: 'A2', emoji: '🪥', es: 'Verbos reflexivos y la rutina',
    titre: T('Verbes pronominaux et routine quotidienne', 'Reflexive verbs and daily routine'),
    resume: T('me, te, se, nos, os, se ; décrire sa journée ; place du pronom.', 'me, te, se, nos, os, se; describing your day; pronoun placement.'),
    sections: [
      { h: T('Le pronom réfléchi', 'The reflexive pronoun'),
        p: T('L’infinitif finit par <b>-se</b> (<i>levantarse</i>). On conjugue le verbe et on met le pronom devant : <b>me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan</b>.',
          'The infinitive ends in <b>-se</b> (<i>levantarse</i>). Conjugate the verb and put the pronoun in front: <b>me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan</b>.'),
        tab: { tete: ['Verbe', 'Français', 'English'], lignes: [
          ['despertarse (ie)', 'se réveiller', 'to wake up'], ['levantarse', 'se lever', 'to get up'], ['ducharse', 'se doucher', 'to shower'],
          ['lavarse los dientes', 'se brosser les dents', 'to brush one’s teeth'], ['vestirse (i)', 's’habiller', 'to get dressed'],
          ['peinarse', 'se coiffer', 'to comb one’s hair'], ['acostarse (ue)', 'se coucher', 'to go to bed'], ['dormirse (ue)', 's’endormir', 'to fall asleep'] ] } },
      { h: T('Où placer le pronom ?', 'Where does the pronoun go?'),
        p: T('Devant un verbe conjugué : <i>me ducho</i>. Avec un infinitif ou un gérondif, on peut le mettre devant ou le coller à la fin : <i>Voy a ducharme = Me voy a duchar</i> ; <i>Estoy vistiéndome = Me estoy vistiendo</i>. À l’impératif affirmatif, il se colle toujours : <i>¡Levántate!</i>',
          'Before a conjugated verb: <i>me ducho</i>. With an infinitive or gerund, put it before or attach it: <i>Voy a ducharme = Me voy a duchar</i>; <i>Estoy vistiéndome = Me estoy vistiendo</i>. In affirmative commands it is always attached: <i>¡Levántate!</i>') },
      { h: T('Raconter sa journée', 'Describing your day'),
        ex: [E('Me despierto a las siete, pero me levanto a las siete y cuarto.', 'Je me réveille à sept heures, mais je me lève à sept heures et quart.', 'I wake up at seven, but I get up at a quarter past.'),
          E('Primero me ducho, luego desayuno y después me lavo los dientes.', 'D’abord je me douche, puis je déjeune et ensuite je me brosse les dents.', 'First I shower, then I have breakfast and then I brush my teeth.'),
          E('Por la noche leo un poco y me acuesto a las once.', 'Le soir, je lis un peu et je me couche à onze heures.', 'In the evening I read a little and go to bed at eleven.')],
        piege: T('On ne met pas de possessif pour les parties du corps : <i>me lavo <b>las</b> manos</i> (et non <s>mis manos</s>).', 'No possessive with body parts: <i>me lavo <b>las</b> manos</i> (not <s>mis manos</s>).'),
        culture: T('En Espagne, on dîne tard : entre 21 h et 22 h 30. La <i>siesta</i> existe, mais peu de gens la font en semaine en ville.', 'In Spain people have dinner late: between 9 and 10:30 p.m. The <i>siesta</i> exists, but few city dwellers take one on weekdays.') },
      { h: T('Un sens différent avec -se', 'A different meaning with -se'),
        tab: { tete: ['Sans -se', 'Avec -se'], lignes: [
          ['ir (aller)', 'irse (s’en aller / to leave)'], ['dormir (dormir)', 'dormirse (s’endormir / to fall asleep)'], ['llamar (appeler)', 'llamarse (s’appeler / to be called)'],
          ['quedar (rester, se donner RDV)', 'quedarse (rester / to stay)'], ['poner (mettre)', 'ponerse (mettre un vêtement, devenir / to put on, to become)'] ] } },
    ],
    quiz: [
      Q('Nosotros ___ a las ocho.', 'Nosotros ___ a las ocho.', ['nos levantamos', 'se levantamos', 'levantamos nos'], 0, 'nosotros → nos.', 'nosotros → nos.'),
      Q('Je me brosse les dents :', 'I brush my teeth:', ['Me lavo mis dientes', 'Me lavo los dientes'], 1, 'Article défini avec les parties du corps.', 'Definite article with body parts.'),
      Q('Ella ___ (vestirse) rápido.', 'Ella ___ (vestirse) rápido.', ['se veste', 'se viste', 'se vestí'], 1, 'e → i.', 'e → i.'),
      Q('Je vais me coucher :', 'I’m going to bed:', ['Voy a acostarme', 'Voy a me acostar', 'Voy acostarme'], 0, 'Pronom collé à l’infinitif (ou : me voy a acostar).', 'Pronoun attached to the infinitive (or: me voy a acostar).'),
      Q('« Me voy » signifie :', '“Me voy” means:', ['Je me vois', 'Je m’en vais / I’m leaving', 'Je vais bien'], 1, 'irse = s’en aller.', 'irse = to leave.'),
    ],
  });

  L({
    id: 'a2-indefinido', niveau: 'A2', emoji: '⏪', es: 'El pretérito indefinido',
    titre: T('Le passé : pretérito indefinido', 'The past: preterite'),
    resume: T('Raconter des actions terminées : formes régulières, irréguliers forts et marqueurs de temps.', 'Telling finished actions: regular forms, strong irregulars and time markers.'),
    sections: [
      { h: T('Formes régulières', 'Regular forms'),
        tab: { tete: ['', 'viajar', 'comer', 'salir'], lignes: [
          ['yo', 'viaj<b>é</b>', 'com<b>í</b>', 'sal<b>í</b>'], ['tú', 'viaj<b>aste</b>', 'com<b>iste</b>', 'sal<b>iste</b>'], ['él', 'viaj<b>ó</b>', 'com<b>ió</b>', 'sal<b>ió</b>'],
          ['nosotros', 'viaj<b>amos</b>', 'com<b>imos</b>', 'sal<b>imos</b>'], ['vosotros', 'viaj<b>asteis</b>', 'com<b>isteis</b>', 'sal<b>isteis</b>'], ['ellos', 'viaj<b>aron</b>', 'com<b>ieron</b>', 'sal<b>ieron</b>'] ] },
        piege: T('L’accent est crucial : <i>hablo</i> (je parle) ≠ <i>habló</i> (il a parlé). Et <i>hablamos</i> sert pour le présent et le passé : le contexte décide.', 'The accent matters: <i>hablo</i> (I speak) ≠ <i>habló</i> (he spoke). <i>Hablamos</i> is both present and past: context decides.') },
      { h: T('Les irréguliers « forts »', '“Strong” irregulars'),
        p: T('Ils ont un radical spécial et des terminaisons <b>sans accent</b> : -e, -iste, -o, -imos, -isteis, -ieron.', 'They have a special stem and endings <b>without accents</b>: -e, -iste, -o, -imos, -isteis, -ieron.'),
        tab: { tete: ['Infinitif', 'Radical', 'yo / él'], lignes: [
          ['tener', 'tuv-', 'tuve / tuvo'], ['estar', 'estuv-', 'estuve / estuvo'], ['poder', 'pud-', 'pude / pudo'], ['poner', 'pus-', 'puse / puso'],
          ['saber', 'sup-', 'supe / supo'], ['querer', 'quis-', 'quise / quiso'], ['venir', 'vin-', 'vine / vino'], ['hacer', 'hic-', 'hice / hizo'],
          ['decir', 'dij-', 'dije / dijo (dijeron)'], ['traer', 'traj-', 'traje / trajo (trajeron)'] ] },
        astuce: T('<b>Ser</b> et <b>ir</b> ont le même passé : <i>fui, fuiste, fue, fuimos, fuisteis, fueron</i>. Le contexte dit si c’est « je fus » ou « j’allai ». <b>Dar</b> : di, diste, dio…', '<b>Ser</b> and <b>ir</b> share the same preterite: <i>fui, fuiste, fue…</i>. Context tells you which. <b>Dar</b>: di, diste, dio…') },
      { h: T('Changements à la 3e personne', 'Third-person changes'),
        p: T('Les verbes en -ir à diphtongue changent à la 3e personne : <i>pedir → pidió, pidieron ; dormir → durmió, durmieron ; sentir → sintió</i>. Voyelle + -er/-ir : <i>leer → leyó, leyeron ; construir → construyó</i>. Orthographe au « yo » : <i>buscar → busqué, llegar → llegué, empezar → empecé</i>.',
          '-ir stem-changing verbs change in the 3rd person: <i>pedir → pidió, pidieron; dormir → durmió; sentir → sintió</i>. Vowel + -er/-ir: <i>leer → leyó, leyeron; construir → construyó</i>. Spelling in “yo”: <i>buscar → busqué, llegar → llegué, empezar → empecé</i>.') },
      { h: T('Marqueurs de temps', 'Time markers'),
        p: T('<b>ayer</b>, <b>anteayer</b>, <b>anoche</b>, <b>la semana pasada</b>, <b>el año pasado</b>, <b>hace dos días</b> (il y a deux jours), <b>en 2019</b>, <b>el lunes</b>.', '<b>ayer</b>, <b>anteayer</b>, <b>anoche</b> (last night), <b>la semana pasada</b>, <b>el año pasado</b>, <b>hace dos días</b> (two days ago), <b>en 2019</b>, <b>el lunes</b>.'),
        ex: [E('El verano pasado fuimos a Cartagena de Indias.', 'L’été dernier, nous sommes allés à Carthagène des Indes.', 'Last summer we went to Cartagena de Indias.'),
          E('Hace tres años estuve en Bolivia y vi el salar de Uyuni.', 'Il y a trois ans, j’étais en Bolivie et j’ai vu le salar d’Uyuni.', 'Three years ago I was in Bolivia and saw the Uyuni salt flat.'),
          E('Cristóbal Colón llegó a América en 1492.', 'Christophe Colomb arriva en Amérique en 1492.', 'Columbus reached the Americas in 1492.')] },
    ],
    quiz: [
      Q('Ayer yo ___ (comer) en casa.', 'Ayer yo ___ (comer) en casa.', ['comí', 'comé', 'como'], 0, '-er, yo → -í.', '-er, yo → -í.'),
      Q('Ella ___ (tener) un accidente.', 'Ella ___ (tener) un accidente.', ['tenió', 'tuvo', 'tuvó'], 1, 'Radical fort tuv- sans accent.', 'Strong stem tuv-, no accent.'),
      Q('Ellos ___ (decir) la verdad.', 'Ellos ___ (decir) la verdad.', ['dijieron', 'dijeron', 'decieron'], 1, 'Radical en j → -eron.', 'Stem in j → -eron.'),
      Q('Yo ___ (llegar) tarde.', 'Yo ___ (llegar) tarde.', ['llegé', 'llegué', 'llegó'], 1, 'g → gu devant é.', 'g → gu before é.'),
      Q('« Fuimos al cine » vient de…', '“Fuimos al cine” comes from…', ['ser', 'ir'], 1, 'Même forme, mais « al cine » indique un déplacement.', 'Same form, but “al cine” shows movement.'),
      Q('El niño ___ (dormir) diez horas.', 'El niño ___ (dormir) diez horas.', ['dormió', 'durmió', 'duermió'], 1, 'o → u à la 3e personne.', 'o → u in the 3rd person.'),
    ],
  });

  L({
    id: 'a2-imperfecto', niveau: 'A2', emoji: '🎞️', es: 'Imperfecto e indefinido',
    titre: T('Imparfait ou indefinido ?', 'Imperfect or preterite?'),
    resume: T('Former l’imparfait (3 irréguliers seulement !) et choisir entre décor et événement.', 'Forming the imperfect (only 3 irregulars!) and choosing between background and event.'),
    sections: [
      { h: T('Formation : très régulière', 'Formation: very regular'),
        tab: { tete: ['', 'cantar', 'tener / vivir', 'ser', 'ir', 'ver'], lignes: [
          ['yo', 'cant<b>aba</b>', 'ten<b>ía</b>', 'era', 'iba', 'veía'], ['tú', 'cant<b>abas</b>', 'ten<b>ías</b>', 'eras', 'ibas', 'veías'],
          ['él', 'cant<b>aba</b>', 'ten<b>ía</b>', 'era', 'iba', 'veía'], ['nosotros', 'cant<b>ábamos</b>', 'ten<b>íamos</b>', 'éramos', 'íbamos', 'veíamos'],
          ['vosotros', 'cant<b>abais</b>', 'ten<b>íais</b>', 'erais', 'ibais', 'veíais'], ['ellos', 'cant<b>aban</b>', 'ten<b>ían</b>', 'eran', 'iban', 'veían'] ] } },
      { h: T('Le décor et l’événement', 'Background and event'),
        p: T('Imagine un film. L’<b>imparfait</b> est le décor : description, habitudes, actions en cours, âge, heure, météo. L’<b>indefinido</b> fait avancer l’histoire : actions ponctuelles et terminées. Une action en cours (imparfait) est souvent interrompue par un événement (indefinido).',
          'Picture a film. The <b>imperfect</b> is the set: descriptions, habits, ongoing actions, age, time, weather. The <b>preterite</b> moves the story forward: one-off, completed actions. An ongoing action (imperfect) is often interrupted by an event (preterite).'),
        ex: [E('Llovía y hacía frío cuando salí de casa.', 'Il pleuvait et il faisait froid quand je suis sorti de chez moi.', 'It was raining and cold when I left home.'),
          E('De niño, pasaba los veranos en Galicia.', 'Enfant, je passais les étés en Galice.', 'As a child, I used to spend summers in Galicia.'),
          E('Estaba durmiendo cuando sonó el teléfono.', 'Je dormais quand le téléphone a sonné.', 'I was sleeping when the phone rang.'),
          E('Eran las diez y la plaza estaba llena de gente.', 'Il était dix heures et la place était pleine de monde.', 'It was ten o’clock and the square was full of people.')],
        astuce: T('Mots de l’imparfait : <i>siempre, todos los días, a menudo, de niño, antes, mientras</i>. Mots de l’indefinido : <i>ayer, una vez, de repente, en 1990, el lunes</i>.', 'Imperfect words: <i>siempre, todos los días, a menudo, de niño, antes, mientras</i>. Preterite words: <i>ayer, una vez, de repente, en 1990, el lunes</i>.') },
      { h: T('Un sens qui change', 'Meaning shifts'),
        tab: { tete: ['Verbe', 'Imparfait', 'Indefinido'], lignes: [
          ['conocer', 'conocía = je connaissais', 'conocí = j’ai fait la connaissance / I met'], ['saber', 'sabía = je savais', 'supe = j’ai appris / I found out'],
          ['querer', 'quería = je voulais', 'no quise = j’ai refusé / I refused'], ['poder', 'podía = je pouvais', 'pude = j’ai réussi / I managed'] ] },
        culture: T('Les contes espagnols commencent par <i>Había una vez…</i> ou <i>Érase una vez…</i> (il était une fois) : de l’imparfait, puisque c’est le décor !', 'Spanish fairy tales start with <i>Había una vez…</i> or <i>Érase una vez…</i> (once upon a time): imperfect, because it’s the setting!') },
    ],
    quiz: [
      Q('Cuando ___ niña, vivía en Quito.', 'Cuando ___ niña, vivía en Quito.', ['fui', 'era', 'estuve'], 1, 'Description du passé → imparfait de ser.', 'Past description → imperfect of ser.'),
      Q('Mientras cocinaba, ___ mi madre.', 'Mientras cocinaba, ___ mi madre.', ['llamaba', 'llamó'], 1, 'Événement qui interrompt → indefinido.', 'Interrupting event → preterite.'),
      Q('Todos los veranos ___ (ir) a la playa.', 'Todos los veranos ___ (ir) a la playa.', ['fuimos', 'íbamos'], 1, 'Habitude → imparfait.', 'Habit → imperfect.'),
      Q('Imparfait de « ver », yo :', 'Imperfect of “ver”, yo:', ['vía', 'veía', 'vi'], 1, 'Irrégulier : veía.', 'Irregular: veía.'),
      Q('« Conocí a Marta en 2020 » signifie :', '“Conocí a Marta en 2020” means:', ['Je connaissais Marta', 'J’ai rencontré Marta / I met Marta'], 1, 'conocer à l’indefinido = faire la connaissance.', 'conocer in the preterite = to meet.'),
    ],
  });

  L({
    id: 'a2-futuro', niveau: 'A2', emoji: '🔮', es: 'Hablar del futuro',
    titre: T('Parler du futur', 'Talking about the future'),
    resume: T('ir a + infinitif, le futur simple et ses irréguliers, le futur de probabilité.', 'ir a + infinitive, the simple future and its irregulars, the future of probability.'),
    sections: [
      { h: T('Futur proche : ir a + infinitif', 'Near future: ir a + infinitive'),
        p: T('La façon la plus courante à l’oral : <b>voy a</b>, <b>vas a</b>, <b>va a</b>, <b>vamos a</b>, <b>vais a</b>, <b>van a</b> + infinitif. N’oublie pas le <b>a</b> !', 'The most common spoken form: <b>voy a</b>, <b>vas a</b>, <b>va a</b>, <b>vamos a</b>, <b>vais a</b>, <b>van a</b> + infinitive. Don’t forget the <b>a</b>!'),
        ex: [E('Este fin de semana voy a visitar a mis abuelos.', 'Ce week-end, je vais rendre visite à mes grands-parents.', 'This weekend I’m going to visit my grandparents.'),
          E('Mira esas nubes: va a llover.', 'Regarde ces nuages : il va pleuvoir.', 'Look at those clouds: it’s going to rain.')] },
      { h: T('Le futur simple', 'The simple future'),
        p: T('On ajoute à <b>l’infinitif entier</b> : -é, -ás, -á, -emos, -éis, -án (mêmes terminaisons pour les trois groupes).', 'Add to the <b>whole infinitive</b>: -é, -ás, -á, -emos, -éis, -án (same endings for all groups).'),
        tab: { tete: ['Infinitif', 'Radical', 'yo'], lignes: [
          ['hablar', 'hablar-', 'hablaré'], ['tener', 'tendr-', 'tendré'], ['poner', 'pondr-', 'pondré'], ['salir', 'saldr-', 'saldré'], ['venir', 'vendr-', 'vendré'],
          ['poder', 'podr-', 'podré'], ['saber', 'sabr-', 'sabré'], ['querer', 'querr-', 'querré'], ['haber', 'habr-', 'habrá'], ['hacer', 'har-', 'haré'], ['decir', 'dir-', 'diré'] ] } },
      { h: T('Le futur pour supposer', 'The future for guessing'),
        p: T('Très idiomatique : le futur exprime une <b>hypothèse sur le présent</b>. <i>¿Dónde está Ana? — Estará en el trabajo</i> (elle doit être au travail). <i>¿Qué hora es? — Serán las cinco</i> (il doit être environ cinq heures).',
          'Very idiomatic: the future expresses a <b>guess about the present</b>. <i>¿Dónde está Ana? — Estará en el trabajo</i> (she’s probably at work). <i>¿Qué hora es? — Serán las cinco</i> (it must be about five).'),
        culture: T('Les vœux du Nouvel An en Espagne : on mange 12 grains de raisin aux 12 coups de minuit à la Puerta del Sol de Madrid. Chaque grain = un mois de chance pour l’année à venir.', 'New Year’s wishes in Spain: people eat 12 grapes on the 12 strokes of midnight at Madrid’s Puerta del Sol. Each grape = a lucky month in the year ahead.') },
    ],
    quiz: [
      Q('Mañana ___ estudiar.', 'Mañana ___ estudiar.', ['voy', 'voy a', 'voy de'], 1, 'ir a + infinitif.', 'ir a + infinitive.'),
      Q('El año que viene ___ (tener) 30 años.', 'El año que viene ___ (tener) 30 años.', ['teneré', 'tendré', 'tenderé'], 1, 'Radical irrégulier tendr-.', 'Irregular stem tendr-.'),
      Q('Nosotros ___ (hacer) una fiesta.', 'Nosotros ___ (hacer) una fiesta.', ['haceremos', 'haremos'], 1, 'hacer → har-.', 'hacer → har-.'),
      Q('« Estará cansado » peut signifier :', '“Estará cansado” can mean:', ['Il doit être fatigué / He must be tired', 'Il était fatigué'], 0, 'Futur de probabilité.', 'Future of probability.'),
      Q('Ellos ___ (salir) a las seis.', 'Ellos ___ (salir) a las seis.', ['salirán', 'saldrán'], 1, 'salir → saldr-.', 'salir → saldr-.'),
    ],
  });

  L({
    id: 'a2-por-para', niveau: 'A2', emoji: '↔️', es: 'Por y para',
    titre: T('Por ou para ?', 'Por or para?'),
    resume: T('Deux prépositions pour « pour » / « par » : cause ou but, trajet ou destination.', 'Two prepositions for “for” / “by”: cause or goal, route or destination.'),
    sections: [
      { h: T('PARA : vers un but', 'PARA: towards a goal'),
        p: T('<b>Para</b> regarde vers l’avant : but (<i>para aprender</i>), destinataire (<i>para ti</i>), destination (<i>salgo para Lima</i>), date limite (<i>para el lunes</i>), opinion (<i>para mí</i>), usage (<i>una taza para café</i>).',
          '<b>Para</b> looks forward: purpose (<i>para aprender</i>), recipient (<i>para ti</i>), destination (<i>salgo para Lima</i>), deadline (<i>para el lunes</i>), opinion (<i>para mí</i>), use (<i>una taza para café</i>).'),
        ex: [E('Estudio español para viajar por Sudamérica.', 'J’étudie l’espagnol pour voyager en Amérique du Sud.', 'I study Spanish to travel around South America.'),
          E('Este regalo es para mi abuela.', 'Ce cadeau est pour ma grand-mère.', 'This gift is for my grandmother.'),
          E('Para mí, el mejor café es el colombiano.', 'Pour moi, le meilleur café est colombien.', 'In my opinion, the best coffee is Colombian.')] },
      { h: T('POR : la cause, le chemin, l’échange', 'POR: cause, route, exchange'),
        p: T('<b>Por</b> regarde l’origine ou le passage : cause (<i>por la lluvia</i>), lieu traversé ou approximatif (<i>paseo por el parque</i>), durée / moment de la journée (<i>por la mañana</i>), moyen (<i>por teléfono</i>), échange et prix (<i>lo compré por 10 euros</i>), au nom de / à la place de (<i>lo hago por ti</i>), agent du passif (<i>escrito por Neruda</i>).',
          '<b>Por</b> looks at origin or passage: cause (<i>por la lluvia</i>), place passed through or approximate (<i>paseo por el parque</i>), duration / time of day (<i>por la mañana</i>), means (<i>por teléfono</i>), exchange and price (<i>lo compré por 10 euros</i>), on behalf of (<i>lo hago por ti</i>), passive agent (<i>escrito por Neruda</i>).'),
        ex: [E('Gracias por tu ayuda.', 'Merci pour ton aide.', 'Thanks for your help.'),
          E('Caminamos por el centro de Oaxaca.', 'Nous avons marché dans le centre d’Oaxaca.', 'We walked around downtown Oaxaca.'),
          E('Cien años de soledad fue escrita por García Márquez.', 'Cent ans de solitude a été écrit par García Márquez.', 'One Hundred Years of Solitude was written by García Márquez.')] },
      { h: T('Comparer', 'Compare'),
        tab: { tete: ['', 'por', 'para'], lignes: [
          ['Lo hago ___ ti', 'à cause de toi / à ta place — because of you / for your sake', 'pour te le donner — to give it to you'],
          ['Salgo ___ Madrid', 'je passe par Madrid — via Madrid', 'je pars vers Madrid — heading to Madrid'],
          ['Trabajo ___ la empresa', 'au nom de l’entreprise — on behalf of', 'chez / pour l’entreprise — for (employer)'] ] },
        astuce: T('Expressions figées avec por : <i>por favor, por fin, por eso, por ejemplo, por supuesto, por lo menos, por si acaso</i>.', 'Fixed phrases with por: <i>por favor, por fin, por eso, por ejemplo, por supuesto, por lo menos, por si acaso</i>.') },
    ],
    quiz: [
      Q('Gracias ___ el regalo.', 'Gracias ___ el regalo.', ['por', 'para'], 0, 'Cause de la gratitude → por.', 'Reason for thanks → por.'),
      Q('Necesito el informe ___ el viernes.', 'Necesito el informe ___ el viernes.', ['por', 'para'], 1, 'Date limite → para.', 'Deadline → para.'),
      Q('Viajamos ___ toda Centroamérica.', 'Viajamos ___ toda Centroamérica.', ['por', 'para'], 0, 'Lieu parcouru → por.', 'Area travelled through → por.'),
      Q('Estudio mucho ___ aprobar el examen.', 'Estudio mucho ___ aprobar el examen.', ['por', 'para'], 1, 'But → para.', 'Purpose → para.'),
      Q('Hablamos ___ teléfono.', 'Hablamos ___ teléfono.', ['por', 'para'], 0, 'Moyen → por.', 'Means → por.'),
      Q('« Por supuesto » signifie :', '“Por supuesto” means:', ['Bien sûr / Of course', 'Par supposition'], 0, 'Expression figée.', 'Fixed phrase.'),
    ],
  });

  L({
    id: 'a2-comparar', niveau: 'A2', emoji: '📏', es: 'Comparativos y superlativos',
    titre: T('Comparer : comparatifs et superlatifs', 'Comparing: comparatives and superlatives'),
    resume: T('más… que, menos… que, tan… como, tanto como, el más… de, -ísimo.', 'más… que, menos… que, tan… como, tanto como, el más… de, -ísimo.'),
    sections: [
      { h: T('Comparatifs', 'Comparatives'),
        tab: { tete: ['', 'Structure', 'Exemple'], lignes: [
          ['+', 'más + adj. + que', 'Bogotá es más alta que Lima.'], ['−', 'menos + adj. + que', 'El metro es menos caro que el taxi.'],
          ['=', 'tan + adj./adv. + como', 'Mi hermano es tan alto como yo.'], ['= (nom)', 'tanto/a/os/as + nom + como', 'Tengo tantos libros como tú.'], ['= (verbe)', 'verbe + tanto como', 'Trabajo tanto como tú.'] ] },
        p: T('Irréguliers : <b>mejor</b> (meilleur / mieux), <b>peor</b> (pire), <b>mayor</b> (plus âgé, plus grand en importance), <b>menor</b> (plus jeune). Devant un nombre : <b>más de</b> (<i>más de cien personas</i>).',
          'Irregulars: <b>mejor</b> (better), <b>peor</b> (worse), <b>mayor</b> (older, greater), <b>menor</b> (younger). Before a number: <b>más de</b> (<i>más de cien personas</i>).') },
      { h: T('Superlatifs', 'Superlatives'),
        p: T('<b>el / la / los / las + más / menos + adjectif + de</b> : <i>El Aconcagua es la montaña más alta de América</i>. Le superlatif absolu se forme avec <b>-ísimo</b> : <i>rico → riquísimo, fácil → facilísimo, largo → larguísimo</i>.',
          '<b>el / la / los / las + más / menos + adjective + de</b>: <i>El Aconcagua es la montaña más alta de América</i>. The absolute superlative uses <b>-ísimo</b>: <i>rico → riquísimo, fácil → facilísimo, largo → larguísimo</i>.'),
        ex: [E('El Salto Ángel, en Venezuela, es la cascada más alta del mundo.', 'Le Salto Ángel, au Venezuela, est la plus haute chute d’eau du monde.', 'Angel Falls in Venezuela is the world’s highest waterfall.'),
          E('Este ceviche está buenísimo.', 'Ce ceviche est délicieux.', 'This ceviche is really good.'),
          E('México es el país con más hispanohablantes del mundo.', 'Le Mexique est le pays qui compte le plus d’hispanophones au monde.', 'Mexico has the most Spanish speakers in the world.')],
        culture: T('Après le Mexique, le pays qui compte le plus de locuteurs d’espagnol est… les États-Unis, avec plus de 40 millions de personnes qui le parlent à la maison.', 'After Mexico, the country with the most Spanish speakers is… the United States, with over 40 million people speaking it at home.') },
    ],
    quiz: [
      Q('Madrid es ___ grande ___ Sevilla.', 'Madrid es ___ grande ___ Sevilla.', ['más / que', 'más / de', 'tan / que'], 0, 'Comparatif de supériorité : más… que.', 'Superiority: más… que.'),
      Q('Ana es ___ simpática ___ su hermana.', 'Ana es ___ simpática ___ su hermana.', ['tan / como', 'tanto / como', 'tan / que'], 0, 'Égalité avec un adjectif : tan… como.', 'Equality with an adjective: tan… como.'),
      Q('Este restaurante es ___ que el otro.', 'Este restaurante es ___ que el otro.', ['más bueno', 'mejor'], 1, 'bueno → mejor.', 'bueno → mejor.'),
      Q('Hay ___ cincuenta personas.', 'Hay ___ cincuenta personas.', ['más que', 'más de'], 1, 'Devant un nombre : más de.', 'Before a number: más de.'),
      Q('Superlatif absolu de « rico » :', 'Absolute superlative of “rico”:', ['ricoísimo', 'riquísimo', 'muy riquísimo'], 1, 'c → qu devant i.', 'c → qu before i.'),
    ],
  });
})();
