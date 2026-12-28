// =====================================================================
//  Leçons supplémentaires (F), A1 → C1, avec leurs exercices de fin de leçon.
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
    id: 'a1-hay', niveau: 'A1', emoji: '📦', es: 'Hay y estar',
    titre: T('« Hay » ou « estar » : il y a / se trouver', '“Hay” or “estar”: there is / to be located'),
    resume: T('Dire ce qui existe (hay) et où se trouve une chose précise (está).', 'Saying what exists (hay) and where a specific thing is (está).'),
    sections: [
      { h: T('Hay : il y a', 'Hay: there is / there are'),
        p: T('<b>Hay</b> est invariable : il sert pour le singulier et le pluriel. On l’utilise avec <b>un, una, unos, unas</b>, un nombre, un mot comme <b>mucho, poco, algún</b>, ou sans article.', '<b>Hay</b> never changes: it works for singular and plural. Use it with <b>un, una, unos, unas</b>, a number, words like <b>mucho, poco, algún</b>, or no article.'),
        ex: [E('Hay un banco en la plaza.', 'Il y a une banque sur la place.', 'There’s a bank in the square.'), E('Hay tres parques en mi barrio.', 'Il y a trois parcs dans mon quartier.', 'There are three parks in my neighbourhood.'), E('¿Hay leche en la nevera?', 'Il y a du lait dans le frigo ?', 'Is there any milk in the fridge?')],
        piege: T('Jamais « hay el… » : avec l’article défini, on utilise <b>estar</b>.', 'Never “hay el…”: with the definite article, use <b>estar</b>.') },
      { h: T('Estar : se trouver', 'Estar: to be (located)'),
        p: T('Pour situer une chose ou une personne <b>connue, précise</b> (avec el, la, mi, tu, un nom propre…), on utilise <b>estar</b> : <i>está</i> (singulier), <i>están</i> (pluriel).', 'To locate a <b>specific, known</b> thing or person (with el, la, mi, tu, a proper noun…), use <b>estar</b>: <i>está</i> (singular), <i>están</i> (plural).'),
        ex: [E('El banco está en la plaza.', 'La banque se trouve sur la place.', 'The bank is in the square.'), E('Mis llaves están en la mesa.', 'Mes clés sont sur la table.', 'My keys are on the table.'), E('Lima está en Perú.', 'Lima se trouve au Pérou.', 'Lima is in Peru.')],
        astuce: T('Question à se poser : je parle d’une chose <b>en général</b> (hay) ou d’une chose <b>précise</b> (está) ?', 'Ask yourself: am I talking about something <b>in general</b> (hay) or something <b>specific</b> (está)?') },
      { h: T('Questions utiles', 'Useful questions'),
        p: T('<b>¿Hay un…?</b> pour demander si quelque chose existe ; <b>¿Dónde está…?</b> pour demander où se trouve une chose précise.', '<b>¿Hay un…?</b> asks if something exists; <b>¿Dónde está…?</b> asks where a specific thing is.'),
        ex: [E('Perdón, ¿hay una farmacia cerca?', 'Pardon, il y a une pharmacie près d’ici ?', 'Excuse me, is there a chemist’s nearby?'), E('¿Dónde está la estación?', 'Où est la gare ?', 'Where’s the station?')] },
    ],
    quiz: [
      Q('« Il y a deux chats. »', '“There are two cats.”', ['Están dos gatos.', 'Hay dos gatos.', 'Hay los gatos.'], 1, 'Un nombre → hay.', 'A number → hay.'),
      Q('« Le musée se trouve dans le centre. »', '“The museum is in the centre.”', ['Hay el museo en el centro.', 'El museo está en el centro.', 'El museo es en el centro.'], 1, 'Chose précise → estar.', 'Specific thing → estar.'),
      Q('« Où sont les toilettes ? »', '“Where are the toilets?”', ['¿Dónde hay los baños?', '¿Dónde están los baños?', '¿Dónde es los baños?'], 1, 'Chose précise au pluriel → están.', 'Specific plural thing → están.'),
      Q('« Il y a beaucoup de gens. »', '“There are a lot of people.”', ['Hay mucha gente.', 'Está mucha gente.', 'Hay la gente.'], 0, 'Mucho → hay.', 'Mucho → hay.'),
      Q('Hay est…', 'Hay is…', ['variable', 'invariable', 'seulement au singulier'], 1, 'Hay ne change jamais.', 'Hay never changes.'),
    ],
  });
  X['a1-hay'] = [
    trou('En mi calle {hay} un supermercado.', 'Dans ma rue, il y a un supermarché.', 'There’s a supermarket on my street.'),
    trou('El supermercado {está} al lado del banco.', 'Le supermarché est à côté de la banque.', 'The supermarket is next to the bank.'),
    trou('¿{Hay} un cajero automático por aquí?', 'Il y a un distributeur par ici ?', 'Is there a cash machine around here?'),
    trou('Tus gafas {están} en el sofá.', 'Tes lunettes sont sur le canapé.', 'Your glasses are on the sofa.'),
    trou('En la clase {hay} veinte estudiantes.', 'Dans la classe, il y a vingt étudiants.', 'There are twenty students in the class.'),
    trou('¿Dónde {está} el hotel Sol?', 'Où se trouve l’hôtel Sol ?', 'Where’s the Hotel Sol?'),
    ordre('Hay muchas flores en el jardín.', 'Il y a beaucoup de fleurs dans le jardin.', 'There are lots of flowers in the garden.'),
    ordre('La biblioteca está detrás del colegio.', 'La bibliothèque est derrière l’école.', 'The library is behind the school.'),
    trad('Il y a un problème.', 'There’s a problem.', 'Hay un problema.'),
    trad('Où est mon téléphone ?', 'Where is my phone?', '¿Dónde está mi teléfono?', '¿Dónde está mi móvil?', '¿Dónde está mi celular?'),
  ];

  L({
    id: 'a1-adjetivos', niveau: 'A1', emoji: '🎨', es: 'Los adjetivos',
    titre: T('Les adjectifs : accord et place', 'Adjectives: agreement and position'),
    resume: T('Accorder l’adjectif avec le nom et savoir où le placer.', 'Making adjectives agree with nouns and knowing where to put them.'),
    sections: [
      { h: T('L’accord', 'Agreement'),
        p: T('L’adjectif s’accorde en genre et en nombre. En <b>-o</b> : 4 formes (alto, alta, altos, altas). En <b>-e</b> ou consonne : 2 formes (grande, grandes ; azul, azules). Les nationalités en consonne ont un féminin : <i>francés → francesa</i>.', 'Adjectives agree in gender and number. Ending in <b>-o</b>: 4 forms (alto, alta, altos, altas). Ending in <b>-e</b> or a consonant: 2 forms (grande, grandes; azul, azules). Nationalities ending in a consonant have a feminine: <i>francés → francesa</i>.'),
        tab: { tete: ['', 'Masc. sing.', 'Fém. sing.', 'Masc. pl.', 'Fém. pl.'], lignes: [['-o', 'bonito', 'bonita', 'bonitos', 'bonitas'], ['-e', 'grande', 'grande', 'grandes', 'grandes'], ['consonne', 'azul', 'azul', 'azules', 'azules'], ['nationalité', 'español', 'española', 'españoles', 'españolas']] },
        ex: [E('Una casa blanca.', 'Une maison blanche.', 'A white house.'), E('Unos libros interesantes.', 'Des livres intéressants.', 'Some interesting books.'), E('Mi amiga es inglesa.', 'Mon amie est anglaise.', 'My friend is English.')] },
      { h: T('La place', 'Position'),
        p: T('En général, l’adjectif se place <b>après</b> le nom : <i>un coche rojo</i>. Quelques adjectifs courants se placent souvent avant : <b>bueno, malo, grande</b> (avec un sens différent).', 'Usually the adjective goes <b>after</b> the noun: <i>un coche rojo</i>. A few common ones often go before: <b>bueno, malo, grande</b> (with a different meaning).'),
        ex: [E('Un chico simpático.', 'Un garçon sympathique.', 'A nice boy.'), E('Un buen amigo.', 'Un bon ami.', 'A good friend.'), E('Una gran ciudad.', 'Une grande ville (importante).', 'A great city.')],
        piege: T('Devant un nom masculin singulier : <b>bueno → buen</b>, <b>malo → mal</b>. Devant tout nom singulier : <b>grande → gran</b>.', 'Before a masculine singular noun: <b>bueno → buen</b>, <b>malo → mal</b>. Before any singular noun: <b>grande → gran</b>.') },
      { h: T('Muy + adjectif', 'Muy + adjective'),
        p: T('Pour renforcer : <b>muy</b> (très), qui ne change jamais. Pour « trop » : <b>demasiado</b>.', 'To intensify: <b>muy</b> (very), which never changes. For “too”: <b>demasiado</b>.'),
        ex: [E('Las montañas son muy altas.', 'Les montagnes sont très hautes.', 'The mountains are very high.'), E('El café está demasiado caliente.', 'Le café est trop chaud.', 'The coffee is too hot.')] },
    ],
    quiz: [
      Q('« Des chemises rouges »', '“Red shirts”', ['unas camisas rojo', 'unas camisas rojas', 'unas rojas camisas'], 1, 'Féminin pluriel, après le nom.', 'Feminine plural, after the noun.'),
      Q('« Une femme française »', '“A French woman”', ['una mujer francés', 'una mujer francesa', 'una francesa mujer'], 1, 'Nationalité au féminin : francesa.', 'Feminine nationality: francesa.'),
      Q('« Un bon restaurant »', '“A good restaurant”', ['un bueno restaurante', 'un buen restaurante', 'un restaurante buen'], 1, 'Bueno → buen devant un nom masc. sing.', 'Bueno → buen before masc. sing. noun.'),
      Q('« Les arbres verts »', '“The green trees”', ['los árboles verdes', 'los árboles verdos', 'los verdes árbol'], 0, 'Verde → verdes.', 'Verde → verdes.'),
      Q('« Une grande ville » (importante)', '“A great city”', ['una grande ciudad', 'una gran ciudad', 'una ciudad gran'], 1, 'Grande → gran devant un nom singulier.', 'Grande → gran before a singular noun.'),
    ],
  });
  X['a1-adjetivos'] = [
    trou('Tengo dos gatos {negros}.', 'J’ai deux chats noirs.', 'I have two black cats.'),
    trou('Mi hermana es muy {alta}.', 'Ma sœur est très grande.', 'My sister is very tall.'),
    trou('Es un {buen} libro.', 'C’est un bon livre.', 'It’s a good book.'),
    trou('Las playas de Cuba son {preciosas}.', 'Les plages de Cuba sont magnifiques.', 'Cuba’s beaches are beautiful.'),
    trou('Mis amigas son {alemanas}.', 'Mes amies sont allemandes.', 'My friends are German.'),
    trou('Madrid es una {gran} ciudad.', 'Madrid est une grande ville.', 'Madrid is a great city.'),
    ordre('Tengo una casa pequeña y bonita.', 'J’ai une petite et jolie maison.', 'I have a small, pretty house.'),
    ordre('Los zapatos azules son muy caros.', 'Les chaussures bleues sont très chères.', 'The blue shoes are very expensive.'),
    trad('Une voiture rouge.', 'A red car.', 'Un coche rojo.', 'Un carro rojo.', 'Un auto rojo.'),
    trad('Les filles sont sympathiques.', 'The girls are nice.', 'Las chicas son simpáticas.'),
  ];

  // ============================== A2 ==============================
  L({
    id: 'a2-contraste-pasado', niveau: 'A2', emoji: '🎞️', es: 'Indefinido o imperfecto',
    titre: T('Passé simple ou imparfait ?', 'Preterite or imperfect?'),
    resume: T('Raconter au passé : l’action (indefinido) et le décor (imperfecto).', 'Telling stories in the past: the action (preterite) and the background (imperfect).'),
    sections: [
      { h: T('Le décor et l’action', 'Background and action'),
        p: T('L’<b>imperfecto</b> décrit la situation, les habitudes, ce qui était en cours (<i>hacía sol, vivía, estaba</i>). L’<b>indefinido</b> raconte les actions terminées, les événements qui font avancer l’histoire (<i>llegó, vi, empezó</i>).', 'The <b>imperfect</b> describes the setting, habits and what was ongoing (<i>hacía sol, vivía, estaba</i>). The <b>preterite</b> tells completed actions and events that move the story on (<i>llegó, vi, empezó</i>).'),
        ex: [E('Hacía frío y llovía. De repente, sonó el teléfono.', 'Il faisait froid et il pleuvait. Soudain, le téléphone a sonné.', 'It was cold and raining. Suddenly the phone rang.'), E('Cuando era niño, jugaba al fútbol.', 'Quand j’étais enfant, je jouais au foot.', 'When I was a child, I used to play football.'), E('Ayer jugué al fútbol dos horas.', 'Hier, j’ai joué au foot deux heures.', 'Yesterday I played football for two hours.')] },
      { h: T('L’action interrompue', 'The interrupted action'),
        p: T('Une action en cours (imperfecto, souvent <b>estaba + gérondif</b>) est interrompue par un événement (indefinido).', 'An ongoing action (imperfect, often <b>estaba + gerund</b>) is interrupted by an event (preterite).'),
        ex: [E('Estaba duchándome cuando llegó mi madre.', 'J’étais en train de me doucher quand ma mère est arrivée.', 'I was showering when my mother arrived.'), E('Mientras cocinaba, se fue la luz.', 'Pendant que je cuisinais, il y a eu une coupure de courant.', 'While I was cooking, the power went out.')] },
      { h: T('Les mots indices', 'Signal words'),
        p: T('<b>Indefinido</b> : ayer, anoche, el año pasado, en 2010, de repente, una vez. <b>Imperfecto</b> : siempre, cada día, a menudo, de niño, mientras, antes.', '<b>Preterite</b>: ayer, anoche, el año pasado, en 2010, de repente, una vez. <b>Imperfect</b>: siempre, cada día, a menudo, de niño, mientras, antes.'),
        astuce: T('Si tu peux dire « avoir l’habitude de » ou « être en train de », c’est l’imparfait.', 'If you could say “used to” or “was …ing”, it’s the imperfect.') },
    ],
    quiz: [
      Q('« Quand j’étais petit, je ___ à la plage chaque été. »', '“When I was little I ___ to the beach every summer.”', ['fui', 'iba', 'he ido'], 1, 'Habitude → imperfecto.', 'Habit → imperfect.'),
      Q('« Hier, je ___ un film. »', '“Yesterday I ___ a film.”', ['veía', 'vi', 'veo'], 1, 'Action terminée, ayer → indefinido.', 'Completed action, ayer → preterite.'),
      Q('« Je dormais quand le réveil ___. »', '“I was sleeping when the alarm ___.”', ['sonaba', 'sonó', 'suena'], 1, 'L’événement qui interrompt → indefinido.', 'The interrupting event → preterite.'),
      Q('« La maison ___ grande et blanche. »', '“The house ___ big and white.”', ['fue', 'era', 'estuvo'], 1, 'Description → imperfecto.', 'Description → imperfect.'),
      Q('Mot indice de l’indefinido :', 'Preterite signal word:', ['siempre', 'de repente', 'mientras'], 1, 'De repente introduit un événement.', 'De repente introduces an event.'),
    ],
  });
  X['a2-contraste-pasado'] = [
    trou('De niña, {vivía} en un pueblo pequeño. (vivir)', 'Enfant, je vivais dans un petit village.', 'As a girl, I lived in a small village.'),
    trou('El sábado pasado {fuimos} al cine. (ir, nosotros)', 'Samedi dernier, nous sommes allés au cinéma.', 'Last Saturday we went to the cinema.'),
    trou('{Hacía} mucho calor aquel día. (hacer)', 'Il faisait très chaud ce jour-là.', 'It was very hot that day.'),
    trou('Leía un libro cuando {llamó} Pedro. (llamar)', 'Je lisais un livre quand Pedro a appelé.', 'I was reading a book when Pedro called.'),
    trou('Antes mi padre {fumaba}, pero ya no. (fumar)', 'Avant, mon père fumait, mais plus maintenant.', 'My father used to smoke, but not any more.'),
    trou('En 2015 {visité} México por primera vez. (visitar, yo)', 'En 2015, j’ai visité le Mexique pour la première fois.', 'In 2015 I visited Mexico for the first time.'),
    ordre('Mientras cenábamos, empezó a llover.', 'Pendant que nous dînions, il a commencé à pleuvoir.', 'While we were having dinner, it started to rain.'),
    ordre('Cuando era joven, tocaba la guitarra.', 'Quand j’étais jeune, je jouais de la guitare.', 'When I was young, I played the guitar.'),
    trad('Il était fatigué, alors il s’est couché.', 'He was tired, so he went to bed.', 'Estaba cansado, así que se acostó.', 'Estaba cansado y se acostó.', 'Estaba cansado, entonces se acostó.'),
    trad('Hier il a plu toute la journée.', 'Yesterday it rained all day.', 'Ayer llovió todo el día.'),
  ];

  L({
    id: 'a2-obligacion', niveau: 'A2', emoji: '📌', es: 'Obligación y necesidad',
    titre: T('Exprimer l’obligation', 'Expressing obligation'),
    resume: T('Tener que, hay que, deber, necesitar : dire ce qu’il faut faire.', 'Tener que, hay que, deber, necesitar: saying what must be done.'),
    sections: [
      { h: T('Tener que + infinitif', 'Tener que + infinitive'),
        p: T('Obligation <b>personnelle</b> : on conjugue <b>tener</b>. C’est la forme la plus courante.', '<b>Personal</b> obligation: conjugate <b>tener</b>. It’s the most common form.'),
        ex: [E('Tengo que trabajar mañana.', 'Je dois travailler demain.', 'I have to work tomorrow.'), E('¿Tienes que irte ya?', 'Tu dois déjà partir ?', 'Do you have to go already?')] },
      { h: T('Hay que + infinitif', 'Hay que + infinitive'),
        p: T('Obligation <b>générale, impersonnelle</b> : « il faut ». <b>Hay</b> ne se conjugue pas.', '<b>General, impersonal</b> obligation: “one must”. <b>Hay</b> isn’t conjugated.'),
        ex: [E('Hay que reciclar.', 'Il faut recycler.', 'We need to recycle.'), E('Para entrar, hay que llevar mascarilla.', 'Pour entrer, il faut porter un masque.', 'You must wear a mask to enter.')],
        piege: T('Ne dis pas « es necesario de » : <b>es necesario</b> + infinitif, sans préposition.', 'Don’t say “es necesario de”: <b>es necesario</b> + infinitive, no preposition.') },
      { h: T('Deber, necesitar, no hace falta', 'Deber, necesitar, no hace falta'),
        p: T('<b>Deber</b> + infinitif : devoir moral, conseil (<i>debes descansar</i>). <b>Necesitar</b> : avoir besoin. <b>No hace falta</b> + infinitif : ce n’est pas la peine.', '<b>Deber</b> + infinitive: moral duty, advice (<i>debes descansar</i>). <b>Necesitar</b>: to need. <b>No hace falta</b> + infinitive: there’s no need.'),
        ex: [E('Deberías llamar a tu abuela.', 'Tu devrais appeler ta grand-mère.', 'You should call your grandmother.'), E('Necesito dormir más.', 'J’ai besoin de dormir plus.', 'I need to sleep more.'), E('No hace falta traer nada.', 'Pas besoin d’apporter quoi que ce soit.', 'No need to bring anything.')] },
    ],
    quiz: [
      Q('« Je dois étudier. »', '“I have to study.”', ['Hay que estudio.', 'Tengo que estudiar.', 'Tengo estudiar.'], 1, 'Tener que + infinitif.', 'Tener que + infinitive.'),
      Q('« Il faut être patient. » (en général)', '“One must be patient.”', ['Hay que ser paciente.', 'Tiene que ser paciente.', 'Hay ser paciente.'], 0, 'Général → hay que.', 'General → hay que.'),
      Q('« Tu devrais te reposer. » (conseil)', '“You should rest.”', ['Hay que descansar.', 'Deberías descansar.', 'Necesitas que descansar.'], 1, 'Conseil → deber au conditionnel.', 'Advice → conditional of deber.'),
      Q('« Ce n’est pas la peine de venir. »', '“There’s no need to come.”', ['No hay venir.', 'No hace falta venir.', 'No tienes venir.'], 1, 'No hace falta + infinitif.', 'No hace falta + infinitive.'),
      Q('« Nous devons partir. »', '“We have to leave.”', ['Tenemos que salir.', 'Hay que salimos.', 'Tenemos salir.'], 0, 'Tener conjugué + que.', 'Conjugated tener + que.'),
    ],
  });
  X['a2-obligacion'] = [
    trou('Mañana {tengo} que levantarme a las seis.', 'Demain, je dois me lever à six heures.', 'Tomorrow I have to get up at six.'),
    trou('Para aprender un idioma, {hay} que practicar mucho.', 'Pour apprendre une langue, il faut beaucoup pratiquer.', 'To learn a language, you need to practise a lot.'),
    trou('Mis padres {tienen} que trabajar el sábado.', 'Mes parents doivent travailler samedi.', 'My parents have to work on Saturday.'),
    trou('No {hace} falta reservar.', 'Pas besoin de réserver.', 'No need to book.'),
    trou('{Debes} comer más fruta.', 'Tu dois manger plus de fruits.', 'You should eat more fruit.'),
    trou('¿Qué {tenemos} que hacer para el examen?', 'Que devons-nous faire pour l’examen ?', 'What do we have to do for the exam?'),
    ordre('Hay que llegar diez minutos antes.', 'Il faut arriver dix minutes avant.', 'You have to arrive ten minutes early.'),
    ordre('Tienes que probar las empanadas.', 'Tu dois goûter les empanadas.', 'You have to try the empanadas.'),
    trad('Il faut boire de l’eau.', 'You need to drink water.', 'Hay que beber agua.', 'Hay que tomar agua.'),
    trad('Je dois partir.', 'I have to go.', 'Tengo que irme.', 'Tengo que salir.', 'Me tengo que ir.'),
  ];

  // ============================== B1 ==============================
  L({
    id: 'b1-pluscuamperfecto', niveau: 'B1', emoji: '⏪', es: 'El pluscuamperfecto',
    titre: T('Le plus-que-parfait', 'The pluperfect'),
    resume: T('Había + participe : une action antérieure à une autre action passée.', 'Había + participle: an action that happened before another past action.'),
    sections: [
      { h: T('Formation', 'Form'),
        p: T('Imparfait de <b>haber</b> + participe passé (invariable).', 'Imperfect of <b>haber</b> + past participle (invariable).'),
        tab: { tete: ['', 'haber', '+ participe'], lignes: [['yo', 'había', 'hablado'], ['tú', 'habías', 'comido'], ['él / ella / usted', 'había', 'vivido'], ['nosotros', 'habíamos', 'hecho'], ['vosotros', 'habíais', 'visto'], ['ellos / ustedes', 'habían', 'dicho']] },
        piege: T('Rien ne se met entre <i>había</i> et le participe : <i>ya lo había visto</i>, jamais « había ya visto ».', 'Nothing goes between <i>había</i> and the participle: <i>ya lo había visto</i>, never “había ya visto”.') },
      { h: T('Emploi', 'Use'),
        p: T('Il exprime une action <b>déjà accomplie</b> au moment d’une autre action passée. Souvent avec <b>ya</b>, <b>todavía no</b>, <b>nunca antes</b>.', 'It expresses an action <b>already completed</b> before another past action. Often with <b>ya</b>, <b>todavía no</b>, <b>nunca antes</b>.'),
        ex: [E('Cuando llegué, la película ya había empezado.', 'Quand je suis arrivé, le film avait déjà commencé.', 'When I arrived, the film had already started.'), E('Nunca había visto el mar.', 'Je n’avais jamais vu la mer.', 'I had never seen the sea.'), E('Me dijo que había perdido las llaves.', 'Il m’a dit qu’il avait perdu les clés.', 'He told me he had lost the keys.')] },
      { h: T('Participes irréguliers', 'Irregular participles'),
        p: T('hacer → <b>hecho</b>, decir → <b>dicho</b>, ver → <b>visto</b>, poner → <b>puesto</b>, escribir → <b>escrito</b>, volver → <b>vuelto</b>, abrir → <b>abierto</b>, romper → <b>roto</b>, morir → <b>muerto</b>.', 'hacer → <b>hecho</b>, decir → <b>dicho</b>, ver → <b>visto</b>, poner → <b>puesto</b>, escribir → <b>escrito</b>, volver → <b>vuelto</b>, abrir → <b>abierto</b>, romper → <b>roto</b>, morir → <b>muerto</b>.') },
    ],
    quiz: [
      Q('« Il avait déjà mangé. »', '“He had already eaten.”', ['Ya había comido.', 'Había ya comido.', 'Ya ha comido.'], 0, 'Ya avant había.', 'Ya before había.'),
      Q('« Nous n’avions jamais voyagé seuls. »', '“We had never travelled alone.”', ['Nunca habíamos viajado solos.', 'Nunca hemos viajado solos.', 'Nunca habíamos viajados solos.'], 0, 'Participe invariable.', 'Invariable participle.'),
      Q('Participe de « volver » :', 'Participle of “volver”:', ['volvido', 'vuelto', 'volto'], 1, 'Irrégulier : vuelto.', 'Irregular: vuelto.'),
      Q('« Quand je suis arrivé, ils étaient déjà partis. »', '“When I arrived, they had already left.”', ['Cuando llegué, ya se fueron.', 'Cuando llegué, ya se habían ido.', 'Cuando llegaba, ya se han ido.'], 1, 'Antériorité → plus-que-parfait.', 'Earlier action → pluperfect.'),
      Q('« Elle m’a dit qu’elle avait écrit une lettre. »', '“She told me she had written a letter.”', ['había escribido', 'había escrito', 'habia escrita'], 1, 'Escribir → escrito.', 'Escribir → escrito.'),
    ],
  });
  X['b1-pluscuamperfecto'] = [
    trou('Cuando llegamos a la estación, el tren ya {había} salido.', 'Quand nous sommes arrivés à la gare, le train était déjà parti.', 'When we got to the station, the train had already left.'),
    trou('Nunca {había} probado el ceviche antes de ir a Lima.', 'Je n’avais jamais goûté le ceviche avant d’aller à Lima.', 'I had never tried ceviche before going to Lima.'),
    trou('Me contó que {había} perdido su trabajo.', 'Il m’a raconté qu’il avait perdu son travail.', 'He told me he had lost his job.'),
    trou('Ya habían {hecho} los deberes cuando llegó su madre. (hacer)', 'Ils avaient déjà fait leurs devoirs quand leur mère est arrivée.', 'They had already done their homework when their mother arrived.'),
    trou('Alguien había {roto} la ventana. (romper)', 'Quelqu’un avait cassé la fenêtre.', 'Someone had broken the window.'),
    trou('¿{Habías} estado en Chile antes?', 'Tu étais déjà allé au Chili avant ?', 'Had you been to Chile before?'),
    ordre('Cuando me desperté ya había salido el sol.', 'Quand je me suis réveillé, le soleil s’était déjà levé.', 'When I woke up the sun had already risen.'),
    ordre('No sabía que habías vuelto de tu viaje.', 'Je ne savais pas que tu étais rentré de voyage.', 'I didn’t know you’d come back from your trip.'),
    trad('Je n’avais jamais vu la neige.', 'I had never seen snow.', 'Nunca había visto la nieve.', 'Nunca había visto nieve.', 'No había visto nunca la nieve.'),
    trad('Elle avait déjà fermé la porte.', 'She had already closed the door.', 'Ya había cerrado la puerta.', 'Ella ya había cerrado la puerta.'),
  ];

  L({
    id: 'b1-adjetivos-ser-estar', niveau: 'B1', emoji: '🔀', es: 'Adjetivos con ser y estar',
    titre: T('Adjectifs qui changent de sens avec ser et estar', 'Adjectives that change meaning with ser and estar'),
    resume: T('Ser listo ≠ estar listo : quand le verbe change le sens.', 'Ser listo ≠ estar listo: when the verb changes the meaning.'),
    sections: [
      { h: T('Le principe', 'The principle'),
        p: T('Avec <b>ser</b>, l’adjectif décrit une caractéristique, une identité. Avec <b>estar</b>, un état, une situation, un résultat. Pour certains adjectifs, la différence change complètement le sens.', 'With <b>ser</b>, the adjective describes a characteristic or identity. With <b>estar</b>, a state, situation or result. For some adjectives, this changes the meaning completely.'),
        tab: { tete: ['Adjectif', 'ser', 'estar'], lignes: [
          ['listo', 'intelligent', 'prêt'], ['malo', 'méchant, mauvais', 'malade'], ['bueno', 'bon, gentil', 'en bonne santé ; délicieux ; séduisant'],
          ['aburrido', 'ennuyeux', 'qui s’ennuie'], ['rico', 'riche', 'délicieux'], ['verde', 'vert (couleur)', 'pas mûr ; inexpérimenté'],
          ['vivo', 'vif, malin', 'vivant'], ['orgulloso', 'orgueilleux', 'fier (de qqch)'], ['interesado', 'intéressé (vénal)', 'intéressé (par qqch)'] ] } },
      { h: T('Exemples', 'Examples'),
        ex: [E('Tu hermano es muy listo.', 'Ton frère est très intelligent.', 'Your brother is very clever.'), E('¿Estás listo? Nos vamos.', 'Tu es prêt ? On y va.', 'Are you ready? Let’s go.'), E('La película es aburrida.', 'Le film est ennuyeux.', 'The film is boring.'), E('Estoy aburrido, no hay nada que hacer.', 'Je m’ennuie, il n’y a rien à faire.', 'I’m bored, there’s nothing to do.'), E('¡Esta sopa está riquísima!', 'Cette soupe est délicieuse !', 'This soup is delicious!')],
        piege: T('<i>Es rico</i> = il est riche ; <i>está rico</i> = c’est délicieux. Attention au contexte !', '<i>Es rico</i> = he’s rich; <i>está rico</i> = it’s delicious. Watch the context!') },
      { h: T('Muerto, casado : toujours estar', 'Muerto, casado: estar'),
        p: T('On dit <b>está muerto</b> (résultat) et, le plus souvent, <b>está casado</b>, même si ces états sont durables.', 'We say <b>está muerto</b> (a result) and usually <b>está casado</b>, even though these states last.'),
        astuce: T('Pense « résultat d’un changement » → estar.', 'Think “result of a change” → estar.') },
    ],
    quiz: [
      Q('« Le plat est délicieux. »', '“The dish is delicious.”', ['El plato es rico.', 'El plato está rico.', 'El plato es rica.'], 1, 'Délicieux → estar rico.', 'Delicious → estar rico.'),
      Q('« Il est malade. »', '“He is ill.”', ['Es malo.', 'Está malo.', 'Es mal.'], 1, 'Malade → estar malo.', 'Ill → estar malo.'),
      Q('« Cette classe est ennuyeuse. »', '“This class is boring.”', ['Esta clase es aburrida.', 'Esta clase está aburrida.', 'Esta clase es aburrido.'], 0, 'Caractéristique → ser.', 'Characteristic → ser.'),
      Q('« Les bananes ne sont pas mûres. »', '“The bananas aren’t ripe.”', ['Los plátanos son verdes.', 'Los plátanos están verdes.', 'Los plátanos son verdos.'], 1, 'Pas mûr → estar verde.', 'Unripe → estar verde.'),
      Q('« Je suis fière de toi. »', '“I’m proud of you.”', ['Soy orgullosa de ti.', 'Estoy orgullosa de ti.', 'Estoy orgulloso por ti.'], 1, 'Fier de qqch → estar orgulloso de.', 'Proud of → estar orgulloso de.'),
    ],
  });
  X['b1-adjetivos-ser-estar'] = [
    trou('Mi abuelo {es} muy rico: tiene tres casas.', 'Mon grand-père est très riche : il a trois maisons.', 'My grandad is very rich: he has three houses.'),
    trou('¡Qué bueno {está} este pastel!', 'Qu’il est bon, ce gâteau !', 'This cake is so good!'),
    trou('Date prisa, ¿todavía no {estás} lista?', 'Dépêche-toi, tu n’es toujours pas prête ?', 'Hurry up, aren’t you ready yet?'),
    trou('Ese profesor {es} aburridísimo.', 'Ce professeur est super ennuyeux.', 'That teacher is incredibly boring.'),
    trou('Hoy no voy a clase porque {estoy} malo.', 'Aujourd’hui je ne vais pas en cours parce que je suis malade.', 'I’m not going to class today because I’m ill.'),
    trou('Los tomates todavía {están} verdes.', 'Les tomates sont encore vertes (pas mûres).', 'The tomatoes are still unripe.'),
    ordre('Mi hermana es muy lista y trabajadora.', 'Ma sœur est très intelligente et travailleuse.', 'My sister is very clever and hard-working.'),
    ordre('Estamos muy orgullosos de nuestro hijo.', 'Nous sommes très fiers de notre fils.', 'We are very proud of our son.'),
    trad('Je m’ennuie.', 'I’m bored.', 'Estoy aburrido.', 'Estoy aburrida.', 'Me aburro.'),
    trad('Ce chien est méchant.', 'That dog is nasty.', 'Ese perro es malo.', 'Este perro es malo.'),
  ];

  // ============================== B2 ==============================
  L({
    id: 'b2-se', niveau: 'B2', emoji: '🌀', es: 'Los usos de «se»',
    titre: T('Les emplois de « se »', 'The uses of “se”'),
    resume: T('Réfléchi, réciproque, impersonnel, passif, involontaire : démêler « se ».', 'Reflexive, reciprocal, impersonal, passive, accidental: untangling “se”.'),
    sections: [
      { h: T('Réfléchi et réciproque', 'Reflexive and reciprocal'),
        p: T('<b>Réfléchi</b> : le sujet agit sur lui-même (<i>se lava</i>). <b>Réciproque</b> : deux personnes ou plus agissent l’une sur l’autre (<i>se quieren</i>, ils s’aiment). <b>Pronominal</b> qui change le sens : <i>ir / irse</i>, <i>dormir / dormirse</i>.', '<b>Reflexive</b>: the subject acts on itself (<i>se lava</i>). <b>Reciprocal</b>: two or more people act on each other (<i>se quieren</i>). <b>Pronominal</b> verbs that change meaning: <i>ir / irse</i>, <i>dormir / dormirse</i>.'),
        ex: [E('Se miró en el espejo.', 'Il s’est regardé dans le miroir.', 'He looked at himself in the mirror.'), E('Ana y Luis se escriben cada día.', 'Ana et Luis s’écrivent chaque jour.', 'Ana and Luis write to each other every day.'), E('Me voy, ¡hasta mañana!', 'Je m’en vais, à demain !', 'I’m off, see you tomorrow!')] },
      { h: T('Impersonnel et passif', 'Impersonal and passive'),
        p: T('<b>Se impersonnel</b> : sujet indéterminé, verbe au singulier (<i>se vive bien aquí</i>, on vit bien ici). <b>Passif réfléchi</b> : le verbe s’accorde avec la chose (<i>se venden pisos</i>, appartements à vendre).', '<b>Impersonal se</b>: unspecified subject, verb in the singular (<i>se vive bien aquí</i>). <b>Passive se</b>: the verb agrees with the thing (<i>se venden pisos</i>, flats for sale).'),
        ex: [E('En España se cena tarde.', 'En Espagne, on dîne tard.', 'In Spain people have dinner late.'), E('Se alquilan habitaciones.', 'Chambres à louer.', 'Rooms to let.'), E('Se busca a los responsables.', 'On recherche les responsables.', 'The culprits are being sought.')],
        piege: T('Avec une personne précédée de <b>a</b>, le verbe reste au singulier : <i>se busca a los testigos</i>.', 'With a person preceded by <b>a</b>, the verb stays singular: <i>se busca a los testigos</i>.') },
      { h: T('Le « se » involontaire', 'The accidental “se”'),
        p: T('Pour un accident ou un oubli : <b>se + pronom COI + verbe</b>. La chose est sujet ; la personne est « victime » : <i>se me olvidó</i> (j’ai oublié, sans le vouloir).', 'For accidents or forgetting: <b>se + indirect pronoun + verb</b>. The thing is the subject; the person is the “victim”: <i>se me olvidó</i> (I forgot, unintentionally).'),
        ex: [E('Se me cayó el vaso.', 'J’ai fait tomber le verre (sans le faire exprès).', 'I dropped the glass (by accident).'), E('Se nos acabó la leche.', 'On n’a plus de lait.', 'We’ve run out of milk.'), E('¿Se te olvidaron las llaves otra vez?', 'Tu as encore oublié les clés ?', 'Did you forget the keys again?')] },
    ],
    quiz: [
      Q('« Appartements à vendre »', '“Flats for sale”', ['Se vende pisos.', 'Se venden pisos.', 'Se vendemos pisos.'], 1, 'Passif : accord avec pisos.', 'Passive: agrees with pisos.'),
      Q('« J’ai cassé mes lunettes (sans le vouloir). »', '“I broke my glasses (by accident).”', ['Me se rompieron las gafas.', 'Se me rompieron las gafas.', 'Se me rompió las gafas.'], 1, 'Se + me + verbe accordé avec gafas.', 'Se + me + verb agreeing with gafas.'),
      Q('« Ici, on parle espagnol. »', '“Spanish is spoken here.”', ['Aquí se habla español.', 'Aquí se hablan español.', 'Aquí habla se español.'], 0, 'Singulier.', 'Singular.'),
      Q('« Ils se sont embrassés. » (réciproque)', '“They kissed (each other).”', ['Se besaron.', 'Les besaron.', 'Besaron se.'], 0, 'Réciproque avec se.', 'Reciprocal se.'),
      Q('« On cherche des serveurs. »', '“Waiters wanted.”', ['Se busca camareros.', 'Se buscan camareros.', 'Se buscamos camareros.'], 1, 'Sans « a » : accord au pluriel.', 'No “a”: plural agreement.'),
    ],
  });
  X['b2-se'] = [
    trou('Se {necesitan} voluntarios para el festival.', 'On a besoin de bénévoles pour le festival.', 'Volunteers needed for the festival.'),
    trou('En este restaurante se {come} muy bien.', 'Dans ce restaurant, on mange très bien.', 'You eat very well in this restaurant.'),
    trou('Se {me} olvidó tu cumpleaños, ¡perdón!', 'J’ai oublié ton anniversaire, pardon !', 'I forgot your birthday, sorry!'),
    trou('A Carlos se le {perdieron} los billetes.', 'Carlos a perdu les billets.', 'Carlos lost the tickets.'),
    trou('Marta y yo {nos} conocimos en Lima.', 'Marta et moi, nous nous sommes rencontrés à Lima.', 'Marta and I met in Lima.'),
    trou('Se {alquila} apartamento con vistas al mar.', 'Appartement à louer avec vue sur la mer.', 'Flat with sea view to let.'),
    ordre('Se me rompió el móvil ayer.', 'Mon portable s’est cassé hier.', 'My phone broke yesterday.'),
    ordre('En verano se duerme la siesta.', 'En été, on fait la sieste.', 'In summer people take a siesta.'),
    trad('On a oublié le pain.', 'We forgot the bread.', 'Se nos olvidó el pan.', 'Olvidamos el pan.', 'Nos olvidamos del pan.'),
    trad('Ici on vit bien.', 'Life is good here.', 'Aquí se vive bien.', 'Se vive bien aquí.'),
  ];

  L({
    id: 'b2-conjetura', niveau: 'B2', emoji: '🤔', es: 'Futuro y condicional de probabilidad',
    titre: T('Exprimer une supposition avec le futur et le conditionnel', 'Guessing with the future and conditional'),
    resume: T('« Serán las ocho » : le futur et le conditionnel pour faire des hypothèses.', '“Serán las ocho”: using the future and conditional to speculate.'),
    sections: [
      { h: T('Supposition sur le présent : futur', 'Guess about the present: future'),
        p: T('Le <b>futur simple</b> exprime une supposition sur le présent : « il doit être… », « il est sans doute… ».', 'The <b>simple future</b> expresses a guess about the present: “he must be…”, “he’s probably…”.'),
        ex: [E('¿Qué hora es? — Serán las ocho.', 'Quelle heure est-il ? — Il doit être huit heures.', 'What time is it? — It must be about eight.'), E('No contesta: estará en la ducha.', 'Il ne répond pas : il doit être sous la douche.', 'He’s not answering: he’s probably in the shower.')] },
      { h: T('Supposition sur le passé proche : futur antérieur', 'Guess about the recent past: future perfect'),
        p: T('Le <b>futur antérieur</b> (habrá + participe) suppose quelque chose sur un passé lié au présent.', 'The <b>future perfect</b> (habrá + participle) speculates about a past linked to the present.'),
        ex: [E('Habrá perdido el autobús.', 'Il a dû rater le bus.', 'He must have missed the bus.'), E('¿Dónde habré puesto las gafas?', 'Où ai-je bien pu mettre mes lunettes ?', 'Where can I have put my glasses?')] },
      { h: T('Supposition sur le passé : conditionnel', 'Guess about the past: conditional'),
        p: T('Le <b>conditionnel</b> exprime une supposition sur le passé (imparfait ou passé simple).', 'The <b>conditional</b> expresses a guess about the past (imperfect or preterite).'),
        ex: [E('Cuando lo conocí, tendría unos veinte años.', 'Quand je l’ai connu, il devait avoir une vingtaine d’années.', 'When I met him, he must have been about twenty.'), E('Anoche no vino; estaría cansado.', 'Hier soir il n’est pas venu ; il devait être fatigué.', 'He didn’t come last night; he must have been tired.')],
        astuce: T('Présent → futur ; passé composé → futur antérieur ; imparfait/passé simple → conditionnel.', 'Present → future; perfect → future perfect; imperfect/preterite → conditional.') },
    ],
    quiz: [
      Q('« Il doit avoir trente ans. » (présent)', '“He must be thirty.”', ['Tendrá treinta años.', 'Tendría treinta años.', 'Tiene treinta años.'], 0, 'Supposition sur le présent → futur.', 'Guess about the present → future.'),
      Q('« Elle a dû oublier. »', '“She must have forgotten.”', ['Olvidará.', 'Se le habrá olvidado.', 'Se le olvidaría ahora.'], 1, 'Passé proche → futur antérieur.', 'Recent past → future perfect.'),
      Q('« Il était environ minuit quand ils sont arrivés. »', '“It must have been around midnight when they arrived.”', ['Serán las doce', 'Serían las doce', 'Son las doce'], 1, 'Passé → conditionnel.', 'Past → conditional.'),
      Q('« Où sera Juan ? » exprime…', '“¿Dónde estará Juan?” expresses…', ['un futur', 'une question rhétorique sur le présent', 'un ordre'], 1, 'On se demande où il est maintenant.', 'Wondering where he is now.'),
      Q('« Ils devaient être fatigués. »', '“They must have been tired.”', ['Estarían cansados.', 'Estarán cansado.', 'Estaban cansados seguro.'], 0, 'Conditionnel de supposition.', 'Conditional of supposition.'),
    ],
  });
  X['b2-conjetura'] = [
    trou('Llaman a la puerta. {Será} el cartero. (ser)', 'On sonne. Ça doit être le facteur.', 'Someone’s at the door. It must be the postman.'),
    trou('María no ha venido; {estará} enferma. (estar)', 'María n’est pas venue ; elle doit être malade.', 'María hasn’t come; she must be ill.'),
    trou('Ya {habrán} llegado a Madrid. (haber, ellos)', 'Ils doivent déjà être arrivés à Madrid.', 'They must have arrived in Madrid by now.'),
    trou('Cuando se casaron, {tendrían} unos veinticinco años. (tener)', 'Quand ils se sont mariés, ils devaient avoir environ vingt-cinq ans.', 'When they married, they must have been about twenty-five.'),
    trou('¿Quién {habrá} dejado la puerta abierta?', 'Qui a bien pu laisser la porte ouverte ?', 'Who can have left the door open?'),
    trou('Anoche no cogió el teléfono; {estaría} durmiendo. (estar)', 'Hier soir il n’a pas décroché ; il devait dormir.', 'He didn’t pick up last night; he must have been asleep.'),
    ordre('No sé dónde está, estará en el trabajo.', 'Je ne sais pas où il est, il doit être au travail.', 'I don’t know where he is, he’s probably at work.'),
    ordre('Serían las tres cuando empezó la tormenta.', 'Il devait être trois heures quand l’orage a commencé.', 'It must have been about three when the storm began.'),
    trad('Il doit être tard.', 'It must be late.', 'Será tarde.', 'Debe de ser tarde.'),
    trad('Ils ont dû se perdre.', 'They must have got lost.', 'Se habrán perdido.', 'Habrán perdido el camino.', 'Deben de haberse perdido.'),
  ];

  // ============================== C1 ==============================
  L({
    id: 'c1-sufijos', niveau: 'C1', emoji: '🔎', es: 'Diminutivos, aumentativos y despectivos',
    titre: T('Diminutifs, augmentatifs et péjoratifs', 'Diminutives, augmentatives and pejoratives'),
    resume: T('-ito, -azo, -ucho… : les suffixes qui ajoutent tendresse, ironie ou mépris.', '-ito, -azo, -ucho…: suffixes that add affection, irony or contempt.'),
    sections: [
      { h: T('Les diminutifs', 'Diminutives'),
        p: T('<b>-ito/-ita</b> est le plus courant (<i>casita, cafecito</i>). Variantes : <b>-cito</b> après -e, -n, -r (<i>cafecito, camioncito</i>), <b>-illo</b> (Espagne, parfois péjoratif), <b>-ico</b> (Aragon, Colombie, Costa Rica : <i>momentico</i>). Ils expriment la petite taille mais surtout l’<b>affection</b>, la politesse ou l’ironie.', '<b>-ito/-ita</b> is the most common (<i>casita, cafecito</i>). Variants: <b>-cito</b> after -e, -n, -r (<i>cafecito, camioncito</i>), <b>-illo</b> (Spain, sometimes pejorative), <b>-ico</b> (Aragon, Colombia, Costa Rica: <i>momentico</i>). They express small size but above all <b>affection</b>, politeness or irony.'),
        ex: [E('¿Me esperas un momentito?', 'Tu m’attends un petit instant ?', 'Can you wait a sec?'), E('Ahorita voy. (México)', 'J’arrive tout de suite… ou plus tard. (Mexique)', 'I’ll be right there… or later. (Mexico)'), E('¡Qué perrito más mono!', 'Quel adorable petit chien !', 'What a cute little dog!')],
        astuce: T('En Amérique latine, le diminutif adoucit énormément : <i>¿un cafecito?</i> est une invitation chaleureuse.', 'In Latin America, diminutives soften a lot: <i>¿un cafecito?</i> is a warm invitation.') },
      { h: T('Les augmentatifs', 'Augmentatives'),
        p: T('<b>-ón/-ona</b> (<i>cabezón</i>, têtu), <b>-azo/-aza</b> (<i>cochazo</i>, une super voiture ; aussi un coup : <i>portazo</i>, claquement de porte), <b>-ote</b> (<i>grandote</i>). Ils indiquent la grande taille, l’admiration… ou un coup.', '<b>-ón/-ona</b> (<i>cabezón</i>, stubborn), <b>-azo/-aza</b> (<i>cochazo</i>, an amazing car; also a blow: <i>portazo</i>, door slam), <b>-ote</b> (<i>grandote</i>). They show large size, admiration… or a blow.'),
        ex: [E('Se compró un cochazo.', 'Il s’est acheté une super voiture.', 'He bought himself a fantastic car.'), E('Salió dando un portazo.', 'Il est sorti en claquant la porte.', 'He stormed out slamming the door.'), E('¡Qué golazo!', 'Quel but magnifique !', 'What a stunning goal!')],
        piege: T('Certains mots en -ón ont un sens propre : <i>sillón</i> (fauteuil), <i>ratón</i> (souris), <i>cinturón</i> (ceinture).', 'Some -ón words have their own meaning: <i>sillón</i> (armchair), <i>ratón</i> (mouse), <i>cinturón</i> (belt).') },
      { h: T('Les péjoratifs', 'Pejoratives'),
        p: T('<b>-ucho</b> (<i>casucha</i>, taudis), <b>-ejo</b> (<i>pueblejo</i>), <b>-aco</b> (<i>libraco</i>, gros livre ennuyeux), <b>-uzo</b> (<i>gentuza</i>, racaille). À manier avec prudence !', '<b>-ucho</b> (<i>casucha</i>, hovel), <b>-ejo</b> (<i>pueblejo</i>), <b>-aco</b> (<i>libraco</i>, boring tome), <b>-uzo</b> (<i>gentuza</i>, riff-raff). Handle with care!'),
        ex: [E('Vivían en un cuartucho sin ventanas.', 'Ils vivaient dans un cagibi sans fenêtres.', 'They lived in a poky room with no windows.'), E('No soporto a esa gentuza.', 'Je ne supporte pas ces gens-là.', 'I can’t stand that riff-raff.')] },
    ],
    quiz: [
      Q('« Un portazo » est…', '“Un portazo” is…', ['une grande porte', 'un claquement de porte', 'une petite porte'], 1, '-azo peut indiquer un coup.', '-azo can indicate a blow.'),
      Q('Diminutif de « café » :', 'Diminutive of “café”:', ['cafeíto', 'cafecito', 'cafito'], 1, '-cito après -e.', '-cito after -e.'),
      Q('« Casucha » a une valeur…', '“Casucha” is…', ['affectueuse', 'péjorative', 'augmentative'], 1, '-ucho est péjoratif.', '-ucho is pejorative.'),
      Q('« Sillón » signifie…', '“Sillón” means…', ['grande chaise', 'fauteuil', 'chaise cassée'], 1, 'Mot lexicalisé : fauteuil.', 'Lexicalised word: armchair.'),
      Q('« Momentico » est typique…', '“Momentico” is typical of…', ['de l’Argentine', 'de la Colombie', 'du Mexique'], 1, '-ico : Colombie, Costa Rica, Aragon.', '-ico: Colombia, Costa Rica, Aragon.'),
    ],
  });
  X['c1-sufijos'] = [
    trou('¿Te apetece un {cafecito}? (café, diminutif)', 'Ça te dit, un petit café ?', 'Fancy a little coffee?'),
    trou('Se fue dando un {portazo}. (puerta, coup)', 'Il est parti en claquant la porte.', 'He left slamming the door.'),
    trou('¡Menudo {golazo} ha marcado! (gol, augmentatif)', 'Quel but magnifique il a marqué !', 'What a cracking goal he scored!'),
    trou('Vivía en una {casucha} a las afueras. (casa, péjoratif)', 'Il vivait dans une bicoque en banlieue.', 'He lived in a shack on the outskirts.'),
    trou('Espérame un {momentito}, ya voy. (momento, diminutif)', 'Attends-moi un petit instant, j’arrive.', 'Wait a sec, I’m coming.'),
    trou('Le dio un {codazo} para que se callara. (codo, coup)', 'Il lui a donné un coup de coude pour qu’il se taise.', 'He nudged him with his elbow to shut him up.'),
    ordre('Se ha comprado un cochazo impresionante.', 'Il s’est acheté une voiture impressionnante.', 'He’s bought an amazing car.'),
    ordre('Mi abuelita hace unas galletitas riquísimas.', 'Ma mamie fait des petits biscuits délicieux.', 'My granny makes delicious little biscuits.'),
    trad('Une petite maison (affectueux).', 'A little house (affectionate).', 'Una casita.'),
    trad('Un coup de poing.', 'A punch.', 'Un puñetazo.'),
  ];

  L({
    id: 'c1-leismo', niveau: 'C1', emoji: '⚖️', es: 'Leísmo, laísmo y loísmo',
    titre: T('Leísmo, laísmo, loísmo : la norme des pronoms', 'Leísmo, laísmo, loísmo: the pronoun norm'),
    resume: T('Le, la, lo : ce que dit la norme et ce que l’on entend en Espagne.', 'Le, la, lo: what the norm says and what you hear in Spain.'),
    sections: [
      { h: T('La norme', 'The norm'),
        p: T('Selon la norme, <b>lo/la/los/las</b> sont COD (<i>lo veo, la veo</i>) et <b>le/les</b> sont COI (<i>le doy un libro</i>). C’est l’usage de toute l’Amérique latine et d’une grande partie de l’Espagne.', 'According to the norm, <b>lo/la/los/las</b> are direct objects (<i>lo veo, la veo</i>) and <b>le/les</b> are indirect (<i>le doy un libro</i>). This is the usage across Latin America and much of Spain.'),
        ex: [E('A Juan lo vi ayer.', 'Juan, je l’ai vu hier.', 'I saw Juan yesterday.'), E('A María le regalé flores.', 'À María, je lui ai offert des fleurs.', 'I gave María flowers.')] },
      { h: T('Le leísmo', 'Leísmo'),
        p: T('Utiliser <b>le</b> comme COD. Le <b>leísmo de personne masculine singulière</b> (<i>a Juan le vi</i>) est <b>accepté</b> par la RAE, très courant dans le centre et le nord de l’Espagne. Avec des choses (<i>el libro le leí</i>), il est fautif. Le <b>leísmo de cortesía</b> (<i>le saludo atentamente</i>, à usted) est aussi admis.', 'Using <b>le</b> as a direct object. <b>Leísmo for a single male person</b> (<i>a Juan le vi</i>) is <b>accepted</b> by the RAE and common in central and northern Spain. With things (<i>el libro le leí</i>) it’s incorrect. <b>Courtesy leísmo</b> (<i>le saludo atentamente</i>, to usted) is also accepted.'),
        ex: [E('A tu hermano le conocí en Madrid. (admis)', 'Ton frère, je l’ai connu à Madrid. (admis)', 'I met your brother in Madrid. (accepted)'), E('Le saluda atentamente, el director.', 'Veuillez agréer mes salutations distinguées, le directeur.', 'Yours faithfully, the director.')] },
      { h: T('Laísmo et loísmo', 'Laísmo and loísmo'),
        p: T('<b>Laísmo</b> : <i>la</i> comme COI féminin (<i>la dije que viniera</i> au lieu de <i>le dije</i>). Fréquent à Madrid et en Castille, mais <b>considéré comme fautif</b>. <b>Loísmo</b> : <i>lo</i> comme COI (<i>lo di un golpe</i>), rare et très stigmatisé.', '<b>Laísmo</b>: <i>la</i> as a feminine indirect object (<i>la dije que viniera</i> instead of <i>le dije</i>). Common in Madrid and Castile, but <b>considered incorrect</b>. <b>Loísmo</b>: <i>lo</i> as an indirect object (<i>lo di un golpe</i>), rare and heavily stigmatised.'),
        piege: T('Test : remplace par une phrase au passif. Si c’est possible, c’est un COD (lo/la).', 'Test: try turning it into a passive. If it works, it’s a direct object (lo/la).'),
        astuce: T('À l’écrit formel, suis toujours la norme : lo/la pour le COD, le pour le COI.', 'In formal writing, always follow the norm: lo/la for direct, le for indirect objects.') },
    ],
    quiz: [
      Q('Forme normative : « Je lui ai dit (à elle) la vérité. »', 'Standard form: “I told her the truth.”', ['La dije la verdad.', 'Le dije la verdad.', 'Lo dije la verdad.'], 1, 'COI → le.', 'Indirect → le.'),
      Q('« A Pedro le vi ayer » est…', '“A Pedro le vi ayer” is…', ['fautif', 'un leísmo admis', 'un laísmo'], 1, 'Leísmo de personne masculine : admis.', 'Male-person leísmo: accepted.'),
      Q('« El coche le aparqué en la calle » est…', '“El coche le aparqué en la calle” is…', ['correct', 'un leísmo fautif (chose)', 'un loísmo'], 1, 'Leísmo avec une chose : fautif.', 'Leísmo with a thing: incorrect.'),
      Q('« La regalé un libro » est…', '“La regalé un libro” is…', ['un laísmo', 'correct', 'un leísmo'], 0, 'La comme COI → laísmo.', 'La as indirect object → laísmo.'),
      Q('À l’écrit formel, « je les ai vues (les filles) » :', 'Formal writing, “I saw them (the girls)”:', ['Les vi.', 'Las vi.', 'Los vi.'], 1, 'COD féminin pluriel → las.', 'Feminine plural direct → las.'),
    ],
  });
  X['c1-leismo'] = [
    trou('A mi madre {le} escribí una carta.', 'J’ai écrit une lettre à ma mère.', 'I wrote my mother a letter.'),
    trou('Las llaves {las} dejé en la mesa.', 'Les clés, je les ai laissées sur la table.', 'I left the keys on the table.'),
    trou('A Lucía {le} dije que llegaría tarde.', 'J’ai dit à Lucía que j’arriverais tard.', 'I told Lucía I’d be late.'),
    trou('El informe {lo} terminé anoche.', 'Le rapport, je l’ai terminé hier soir.', 'I finished the report last night.'),
    trou('A los niños {les} conté un cuento.', 'J’ai raconté une histoire aux enfants.', 'I told the children a story.'),
    trou('A tus hermanas {las} vi en el concierto.', 'Tes sœurs, je les ai vues au concert.', 'I saw your sisters at the concert.'),
    ordre('A mi jefa le pedí un día libre.', 'J’ai demandé un jour de congé à ma cheffe.', 'I asked my boss for a day off.'),
    ordre('La película la vimos en versión original.', 'Le film, nous l’avons vu en version originale.', 'We watched the film in the original language.'),
    trad('Je lui ai donné (à elle) un cadeau.', 'I gave her a present.', 'Le di un regalo.', 'Le regalé algo.'),
    trad('Le livre, je l’ai lu.', 'The book, I read it.', 'El libro lo leí.', 'Lo leí.', 'El libro, lo he leído.'),
  ];

  // Ranger toutes les leçons par niveau (A1 → C1), en gardant l'ordre à l'intérieur d'un niveau.
  const N = ['A1', 'A2', 'B1', 'B2', 'C1'];
  window.LECONS = window.LECONS.map((l, i) => [l, i]).sort((a, b) => (N.indexOf(a[0].niveau) - N.indexOf(b[0].niveau)) || (a[1] - b[1])).map((x) => x[0]);
})();
