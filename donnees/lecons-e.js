// =====================================================================
//  Leçons supplémentaires B1, B2 et C1, avec leurs exercices.
//  À la fin, les leçons sont rangées par niveau (A1 → C1).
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

  // ============================== B1 ==============================
  L({
    id: 'b1-relativos', niveau: 'B1', emoji: '🔗', es: 'Los pronombres relativos',
    titre: T('Les relatifs : que, quien, donde, lo que', 'Relative pronouns: que, quien, donde, lo que'),
    resume: T('Relier deux phrases sans se répéter : qui, que, où, ce que, dont.', 'Joining two sentences without repeating yourself: who, which, where, what, whose.'),
    sections: [
      { h: T('Que : le relatif à tout faire', 'Que: the all-purpose relative'),
        p: T('<b>Que</b> remplace une personne ou une chose, sujet ou complément. Il traduit à la fois « qui » et « que » en français, « who / which / that » en anglais.', '<b>Que</b> replaces a person or a thing, subject or object. It translates both French « qui » and « que », and English “who / which / that”.'),
        ex: [E('El chico que vive arriba es músico.', 'Le garçon qui habite en haut est musicien.', 'The boy who lives upstairs is a musician.'), E('La película que vimos era aburrida.', 'Le film que nous avons vu était ennuyeux.', 'The film (that) we saw was boring.')],
        piege: T('En anglais on peut omettre « that » ; en espagnol, <b>que</b> est obligatoire : <i>the book I read</i> = <i>el libro <b>que</b> leí</i>.', 'In English you can drop “that”; in Spanish <b>que</b> is compulsory: <i>the book I read</i> = <i>el libro <b>que</b> leí</i>.') },
      { h: T('Après une préposition', 'After a preposition'),
        p: T('Pour une personne : <b>preposición + quien(es)</b> ou <b>el / la que</b>. Pour une chose : <b>preposición + el / la / los / las que</b> (ou <b>el cual</b>, plus soutenu).', 'For a person: <b>preposition + quien(es)</b> or <b>el / la que</b>. For a thing: <b>preposition + el / la / los / las que</b> (or <b>el cual</b>, more formal).'),
        ex: [E('La mujer con quien hablé es mi jefa.', 'La femme avec qui j’ai parlé est ma cheffe.', 'The woman I spoke with is my boss.'), E('Es la razón por la que me fui.', 'C’est la raison pour laquelle je suis parti.', 'That’s the reason why I left.'), E('El hotel en el que dormimos era precioso.', 'L’hôtel où nous avons dormi était magnifique.', 'The hotel we slept in was lovely.')] },
      { h: T('Donde, lo que, cuyo', 'Donde, lo que, cuyo'),
        p: T('<b>Donde</b> = où (lieu). <b>Lo que</b> = ce que / ce qui (idée). <b>Cuyo, cuya, cuyos, cuyas</b> = dont (possession), qui s’accorde avec la chose possédée — surtout à l’écrit.', '<b>Donde</b> = where (place). <b>Lo que</b> = what / which (idea). <b>Cuyo, cuya, cuyos, cuyas</b> = whose, agreeing with the thing owned — mostly written.'),
        ex: [E('Este es el barrio donde nací.', 'Voici le quartier où je suis né.', 'This is the neighbourhood where I was born.'), E('No entiendo lo que dices.', 'Je ne comprends pas ce que tu dis.', 'I don’t understand what you’re saying.'), E('Es un autor cuyas novelas me encantan.', 'C’est un auteur dont j’adore les romans.', 'He’s an author whose novels I love.')] },
    ],
    quiz: [
      Q('El libro ___ compré es interesante.', 'El libro ___ compré es interesante.', ['que', 'quien', 'lo que'], 0, 'Chose, complément : que.', 'Thing, object: que.'),
      Q('El amigo con ___ viajé.', 'El amigo con ___ viajé.', ['que', 'quien', 'cuyo'], 1, 'Personne après préposition : quien.', 'Person after preposition: quien.'),
      Q('« Ce que tu veux »', '“What you want”', ['Que quieres', 'Lo que quieres', 'Cual quieres'], 1, 'Idée : lo que.', 'Idea: lo que.'),
      Q('La ciudad ___ vivo.', 'La ciudad ___ vivo.', ['donde', 'que', 'cuya'], 0, 'Lieu : donde (ou en la que).', 'Place: donde (or en la que).'),
      Q('« Une femme dont le fils est médecin »', '“A woman whose son is a doctor”', ['una mujer cuyo hijo es médico', 'una mujer cuya hijo es médico', 'una mujer que su hijo es médico'], 0, 'Cuyo s’accorde avec hijo.', 'Cuyo agrees with hijo.'),
    ],
  });
  X['b1-relativos'] = [
    trou('La chica {que} canta es mi prima.', 'La fille qui chante est ma cousine.', 'The girl who’s singing is my cousin.'),
    trou('No me gusta {lo} que has hecho.', 'Je n’aime pas ce que tu as fait.', 'I don’t like what you’ve done.'),
    trou('El pueblo {donde} nació mi madre está en Galicia.', 'Le village où est née ma mère est en Galice.', 'The village where my mother was born is in Galicia.'),
    trou('Son los vecinos con {quienes} cenamos ayer.', 'Ce sont les voisins avec qui nous avons dîné hier.', 'They’re the neighbours we had dinner with yesterday.'),
    trou('Es la empresa para la {que} trabajo.', 'C’est l’entreprise pour laquelle je travaille.', 'It’s the company I work for.'),
    trou('Es un país {cuya} capital está a 3.600 metros.', 'C’est un pays dont la capitale est à 3 600 mètres.', 'It’s a country whose capital is at 3,600 metres.'),
    ordre('El restaurante que me recomendaste estaba cerrado.', 'Le restaurant que tu m’as recommandé était fermé.', 'The restaurant you recommended was closed.'),
    ordre('Haz lo que quieras, pero hazlo bien.', 'Fais ce que tu veux, mais fais-le bien.', 'Do what you want, but do it well.'),
    trad('Le livre que je lis est très long.', 'The book I’m reading is very long.', 'El libro que leo es muy largo.', 'El libro que estoy leyendo es muy largo.'),
    trad('Je ne sais pas ce qui s’est passé.', 'I don’t know what happened.', 'No sé lo que pasó.', 'No sé qué pasó.', 'No sé lo que ha pasado.'),
  ];

  L({
    id: 'b1-indefinidos', niveau: 'B1', emoji: '🫥', es: 'Indefinidos y negación',
    titre: T('Quelqu’un, personne, rien : indéfinis et négation', 'Someone, nobody, nothing: indefinites and negation'),
    resume: T('Algo / nada, alguien / nadie, algún / ningún et la double négation.', 'Algo / nada, alguien / nadie, algún / ningún and double negation.'),
    sections: [
      { h: T('Les paires positives et négatives', 'Positive and negative pairs'),
        tab: { tete: ['Positif', 'Négatif', 'Français', 'English'], lignes: [
          ['algo', 'nada', 'quelque chose / rien', 'something / nothing'], ['alguien', 'nadie', 'quelqu’un / personne', 'someone / no one'],
          ['alguno (algún)', 'ninguno (ningún)', 'un, quelque / aucun', 'some / none'], ['siempre', 'nunca, jamás', 'toujours / jamais', 'always / never'],
          ['también', 'tampoco', 'aussi / non plus', 'too / neither'], ['o … o', 'ni … ni', 'ou … ou / ni … ni', 'either … or / neither … nor'] ] },
        p: T('<b>Alguno</b> et <b>ninguno</b> perdent leur <i>-o</i> devant un nom masculin singulier : <i>algún día, ningún problema</i>.', '<b>Alguno</b> and <b>ninguno</b> drop the <i>-o</i> before a masculine singular noun: <i>algún día, ningún problema</i>.') },
      { h: T('La double négation', 'Double negation'),
        p: T('Si le mot négatif vient <b>après</b> le verbe, on garde <b>no</b> devant le verbe : <i>No veo a nadie</i>. S’il vient <b>avant</b>, pas de <i>no</i> : <i>Nadie viene</i>. L’anglais l’interdit, le français le fait déjà (« je ne vois personne »).', 'If the negative word comes <b>after</b> the verb, keep <b>no</b> before the verb: <i>No veo a nadie</i>. If it comes <b>before</b>, no <i>no</i>: <i>Nadie viene</i>. English forbids this; French already does it (« je ne vois personne »).'),
        ex: [E('No hay nada en la nevera.', 'Il n’y a rien dans le frigo.', 'There’s nothing in the fridge.'), E('Nunca como carne. / No como carne nunca.', 'Je ne mange jamais de viande.', 'I never eat meat.'), E('No tengo ningún problema.', 'Je n’ai aucun problème.', 'I don’t have any problem.')],
        piege: T('<b>Alguien</b> et <b>nadie</b> complément d’objet prennent <b>a</b> : <i>¿Conoces a alguien aquí? — No, no conozco a nadie.</i>', '<b>Alguien</b> and <b>nadie</b> as objects take <b>a</b>: <i>¿Conoces a alguien aquí? — No, no conozco a nadie.</i>') },
      { h: T('Ninguno au pluriel ? Presque jamais', 'Ninguno in the plural? Hardly ever'),
        p: T('<b>Ninguno</b> s’emploie presque toujours au singulier, même quand le français ou l’anglais met un pluriel : <i>No tengo ningún amigo allí</i> (I don’t have any friends there).', '<b>Ninguno</b> is almost always singular, even when French or English uses a plural: <i>No tengo ningún amigo allí</i> (I don’t have any friends there).'),
        ex: [E('¿Tienes alguna pregunta? — No, ninguna.', 'Tu as des questions ? — Non, aucune.', 'Do you have any questions? — No, none.')] },
    ],
    quiz: [
      Q('No hay ___ en casa.', 'No hay ___ en casa.', ['alguien', 'nadie', 'algo'], 1, 'Négation : nadie.', 'Negative: nadie.'),
      Q('___ viene a la fiesta.', '___ viene a la fiesta.', ['No nadie', 'Nadie', 'Nadie no'], 1, 'Mot négatif avant le verbe : pas de no.', 'Negative word before the verb: no “no”.'),
      Q('No tengo ___ idea.', 'No tengo ___ idea.', ['ningún', 'ninguna', 'ningunas'], 1, 'Idea est féminin singulier.', 'Idea is feminine singular.'),
      Q('« Moi non plus »', '“Me neither”', ['Yo también', 'Yo tampoco', 'Yo nunca'], 1, 'Tampoco.', 'Tampoco.'),
      Q('¿Ves a ___?', '¿Ves a ___?', ['algo', 'alguien', 'alguno'], 1, 'Personne : alguien (avec a).', 'Person: alguien (with a).'),
    ],
  });
  X['b1-indefinidos'] = [
    trou('¿Quieres {algo} de beber?', 'Tu veux quelque chose à boire ?', 'Would you like something to drink?'),
    trou('No conozco a {nadie} en esta ciudad.', 'Je ne connais personne dans cette ville.', 'I don’t know anyone in this city.'),
    trou('No tengo {ningún} libro en español.', 'Je n’ai aucun livre en espagnol.', 'I don’t have any books in Spanish.'),
    trou('{Nunca} he estado en Cuba.', 'Je ne suis jamais allé à Cuba.', 'I’ve never been to Cuba.'),
    trou('No me gusta el té. — A mí {tampoco}.', 'Je n’aime pas le thé. — Moi non plus.', 'I don’t like tea. — Me neither.'),
    trou('{Algún} día viajaré a Patagonia.', 'Un jour je voyagerai en Patagonie.', 'One day I’ll travel to Patagonia.'),
    ordre('No he dicho nada a nadie.', 'Je n’ai rien dit à personne.', 'I haven’t said anything to anyone.'),
    ordre('Ni mi hermano ni yo sabemos nadar.', 'Ni mon frère ni moi ne savons nager.', 'Neither my brother nor I can swim.'),
    trad('Il n’y a personne.', 'There’s nobody.', 'No hay nadie.'),
    trad('Je ne fais jamais rien le dimanche.', 'I never do anything on Sundays.', 'Nunca hago nada los domingos.', 'No hago nunca nada los domingos.', 'No hago nada nunca los domingos.'),
  ];

  L({
    id: 'b1-cambio', niveau: 'B1', emoji: '🦋', es: 'Verbos de cambio',
    titre: T('Devenir : ponerse, volverse, hacerse, quedarse', 'Becoming: ponerse, volverse, hacerse, quedarse'),
    resume: T('L’espagnol n’a pas un seul verbe « devenir » : il choisit selon le type de changement.', 'Spanish has no single “become” verb: it picks one by the kind of change.'),
    sections: [
      { h: T('Ponerse : un changement passager', 'Ponerse: a temporary change'),
        p: T('<b>Ponerse</b> + adjectif = changement rapide d’état, d’humeur ou d’apparence, souvent involontaire.', '<b>Ponerse</b> + adjective = a quick change of state, mood or appearance, often involuntary.'),
        ex: [E('Se puso rojo cuando lo vio.', 'Il est devenu tout rouge quand il l’a vue.', 'He went red when he saw her.'), E('Me pongo nervioso antes de los exámenes.', 'Je deviens nerveux avant les examens.', 'I get nervous before exams.')] },
      { h: T('Volverse, hacerse, convertirse en', 'Volverse, hacerse, convertirse en'),
        p: T('<b>Volverse</b> : changement profond de caractère, souvent négatif ou soudain (<i>se volvió loco</i>). <b>Hacerse</b> : changement voulu, par l’effort (profession, religion, idéologie, richesse). <b>Convertirse en</b> + nom : transformation totale.', '<b>Volverse</b>: a deep change of character, often negative or sudden (<i>se volvió loco</i>). <b>Hacerse</b>: a chosen change through effort (job, religion, ideology, wealth). <b>Convertirse en</b> + noun: complete transformation.'),
        ex: [E('Con la fama se volvió muy arrogante.', 'Avec la célébrité, il est devenu très arrogant.', 'Fame made him very arrogant.'), E('Se hizo médico a los treinta años.', 'Il est devenu médecin à trente ans.', 'He became a doctor at thirty.'), E('El pueblo se convirtió en una ciudad.', 'Le village est devenu une ville.', 'The village turned into a city.')] },
      { h: T('Quedarse : le résultat', 'Quedarse: the result'),
        p: T('<b>Quedarse</b> + adjectif exprime l’état qui résulte d’un événement, souvent une perte : <i>quedarse sordo, ciego, viudo, sin trabajo, embarazada</i>, ou une réaction de surprise : <i>quedarse de piedra</i>.', '<b>Quedarse</b> + adjective expresses the state resulting from an event, often a loss: <i>quedarse sordo, ciego, viudo, sin trabajo, embarazada</i>, or a reaction of surprise: <i>quedarse de piedra</i>.'),
        ex: [E('Se quedó sin trabajo en marzo.', 'Il s’est retrouvé sans emploi en mars.', 'He lost his job in March.'), E('Me quedé de piedra con la noticia.', 'Je suis resté pétrifié par la nouvelle.', 'I was stunned by the news.')],
        astuce: T('Un moyen mnémotechnique : <b>pon</b>erse = humeur qui « se pose » un instant ; <b>hac</b>erse = ce qu’on « fait » de sa vie ; <b>vol</b>verse = on « vole » vers un autre caractère ; <b>qued</b>arse = ce qui « reste ».', 'Memory trick: <b>pon</b>erse = a mood that “lands” briefly; <b>hac</b>erse = what you “make” of your life; <b>vol</b>verse = you “turn” into another character; <b>qued</b>arse = what “remains”.') },
    ],
    quiz: [
      Q('« Il est devenu triste » (sur le moment)', '“He got sad” (in the moment)', ['Se hizo triste.', 'Se puso triste.', 'Se convirtió triste.'], 1, 'Changement passager : ponerse.', 'Temporary change: ponerse.'),
      Q('« Elle est devenue avocate »', '“She became a lawyer”', ['Se puso abogada.', 'Se hizo abogada.', 'Se quedó abogada.'], 1, 'Profession par l’effort : hacerse.', 'Career by effort: hacerse.'),
      Q('« Il est devenu fou »', '“He went mad”', ['Se volvió loco.', 'Se hizo loco.', 'Se quedó loco.'], 0, 'Changement profond de caractère : volverse.', 'Deep change: volverse.'),
      Q('« Le prince est devenu une grenouille »', '“The prince turned into a frog”', ['Se puso en rana.', 'Se convirtió en rana.', 'Se quedó rana.'], 1, 'Transformation : convertirse en.', 'Transformation: convertirse en.'),
      Q('« Elle s’est retrouvée veuve »', '“She was widowed”', ['Se quedó viuda.', 'Se puso viuda.', 'Se hizo viuda.'], 0, 'Résultat d’un événement : quedarse.', 'Result of an event: quedarse.'),
    ],
  });
  X['b1-cambio'] = [
    trou('Cuando habla en público se {pone} muy nervioso.', 'Quand il parle en public, il devient très nerveux.', 'He gets very nervous when he speaks in public.'),
    trou('Mi tía se {hizo} rica con su empresa.', 'Ma tante est devenue riche grâce à son entreprise.', 'My aunt got rich with her company.'),
    trou('Después del accidente se {quedó} ciego.', 'Après l’accident, il est devenu aveugle.', 'After the accident he went blind.'),
    trou('Con los años se ha {vuelto} muy desconfiado.', 'Avec les années, il est devenu très méfiant.', 'Over the years he has become very distrustful.'),
    trou('El agua se {convirtió} en hielo.', 'L’eau s’est transformée en glace.', 'The water turned into ice.'),
    trou('Me {puse} contentísimo con tu mensaje.', 'J’ai été ravi de ton message.', 'I was delighted with your message.'),
    ordre('Se quedaron sin palabras al ver el paisaje.', 'Ils sont restés sans voix en voyant le paysage.', 'They were speechless at the sight of the landscape.'),
    ordre('Quiero hacerme profesor de español.', 'Je veux devenir professeur d’espagnol.', 'I want to become a Spanish teacher.'),
    trad('Elle est devenue pâle.', 'She turned pale.', 'Se puso pálida.', 'Ella se puso pálida.'),
    trad('Le film est devenu un classique.', 'The film became a classic.', 'La película se convirtió en un clásico.', 'La película se ha convertido en un clásico.'),
  ];

  // ============================== B2 ==============================
  L({
    id: 'b2-concordancia', niveau: 'B2', emoji: '🕰️', es: 'La concordancia de tiempos',
    titre: T('La concordance des temps au subjonctif', 'Sequence of tenses with the subjunctive'),
    resume: T('Quiero que vengas / Quería que vinieras : accorder le subjonctif avec le verbe principal.', 'Quiero que vengas / Quería que vinieras: matching the subjunctive to the main verb.'),
    sections: [
      { h: T('Principale au présent ou au futur', 'Main clause in the present or future'),
        p: T('Si le verbe principal est au présent, au futur, au passé composé ou à l’impératif, la subordonnée est au <b>subjonctif présent</b> (ou passé composé du subjonctif si l’action est antérieure).', 'If the main verb is present, future, present perfect or imperative, the subordinate clause uses the <b>present subjunctive</b> (or perfect subjunctive for an earlier action).'),
        ex: [E('Quiero que me ayudes.', 'Je veux que tu m’aides.', 'I want you to help me.'), E('Le he pedido que venga.', 'Je lui ai demandé de venir.', 'I’ve asked him to come.'), E('Me alegro de que hayas aprobado.', 'Je suis content que tu aies réussi.', 'I’m glad you passed.')] },
      { h: T('Principale au passé ou au conditionnel', 'Main clause in the past or conditional'),
        p: T('Si le verbe principal est à l’imparfait, au passé simple, au plus-que-parfait ou au conditionnel, la subordonnée passe à l’<b>imparfait du subjonctif</b> (<i>-ra</i> ou <i>-se</i>).', 'If the main verb is imperfect, preterite, pluperfect or conditional, the subordinate clause shifts to the <b>imperfect subjunctive</b> (<i>-ra</i> or <i>-se</i>).'),
        tab: { tete: ['Principale', 'Subordonnée'], lignes: [['Quiero que…', 'vengas'], ['Quería / Quise que…', 'vinieras / vinieses'], ['Querría que…', 'vinieras'], ['Me alegré de que…', 'hubieras venido (antérieur)']] },
        ex: [E('Mis padres querían que estudiara Medicina.', 'Mes parents voulaient que j’étudie la médecine.', 'My parents wanted me to study medicine.'), E('Me gustaría que vinieras conmigo.', 'J’aimerais que tu viennes avec moi.', 'I’d like you to come with me.')],
        culture: T('Les formes en <i>-ra</i> et en <i>-se</i> sont équivalentes. La forme en <i>-ra</i> domine à l’oral, surtout en Amérique latine.', 'The <i>-ra</i> and <i>-se</i> forms are equivalent. The <i>-ra</i> form dominates in speech, especially in Latin America.') },
      { h: T('Former l’imparfait du subjonctif', 'Forming the imperfect subjunctive'),
        p: T('On part de la 3e personne du pluriel du <b>passé simple</b>, on enlève <i>-ron</i> et on ajoute <b>-ra, -ras, -ra, -ramos, -rais, -ran</b>. Tous les irréguliers du passé simple le restent : <i>tuvieron → tuviera, fueron → fuera, dijeron → dijera</i>.', 'Take the 3rd person plural of the <b>preterite</b>, remove <i>-ron</i> and add <b>-ra, -ras, -ra, -ramos, -rais, -ran</b>. Preterite irregulars carry over: <i>tuvieron → tuviera, fueron → fuera, dijeron → dijera</i>.'),
        ex: [E('hablaron → hablara', 'ils parlèrent → qu’il parlât', 'they spoke → (that) he spoke'), E('pudieron → pudiera', 'ils purent → qu’il pût', 'they could → (that) he could')],
        piege: T('Le <i>nosotros</i> prend un accent : <i>habláramos, tuviéramos, fuéramos</i>.', 'The <i>nosotros</i> form takes an accent: <i>habláramos, tuviéramos, fuéramos</i>.') },
    ],
    quiz: [
      Q('Te pido que ___ la verdad.', 'Te pido que ___ la verdad.', ['digas', 'dijeras', 'dices'], 0, 'Principale au présent : subjonctif présent.', 'Present main verb: present subjunctive.'),
      Q('Te pedí que ___ la verdad.', 'Te pedí que ___ la verdad.', ['digas', 'dijeras', 'dijiste'], 1, 'Principale au passé : imparfait du subjonctif.', 'Past main verb: imperfect subjunctive.'),
      Q('Imparfait du subjonctif de « tener » (yo) :', 'Imperfect subjunctive of “tener” (yo):', ['tenera', 'tuviera', 'tuviara'], 1, 'Tuvieron → tuviera (ou tuviese).', 'Tuvieron → tuviera (or tuviese).'),
      Q('Sería mejor que ___ antes.', 'Sería mejor que ___ antes.', ['salgamos', 'saliéramos', 'salimos'], 1, 'Conditionnel → imparfait du subjonctif.', 'Conditional → imperfect subjunctive.'),
      Q('Me alegro de que ___ (tú, venir, déjà fait).', 'Me alegro de que ___ (tú, venir, already done).', ['hayas venido', 'vinieras', 'has venido'], 0, 'Action antérieure, principale au présent : passé composé du subjonctif.', 'Earlier action, present main verb: perfect subjunctive.'),
    ],
  });
  X['b2-concordancia'] = [
    trou('Quiero que {vengas} conmigo. (venir)', 'Je veux que tu viennes avec moi.', 'I want you to come with me.'),
    trou('Quería que {vinieras/vinieses} conmigo. (venir)', 'Je voulais que tu viennes avec moi.', 'I wanted you to come with me.'),
    trou('El profesor nos pidió que {estudiáramos/estudiásemos} más. (estudiar)', 'Le professeur nous a demandé d’étudier plus.', 'The teacher asked us to study more.'),
    trou('Me gustaría que {fuéramos/fuésemos} al cine. (ir)', 'J’aimerais qu’on aille au cinéma.', 'I’d like us to go to the cinema.'),
    trou('No creía que lo {supieras/supieses}. (saber)', 'Je ne croyais pas que tu le savais.', 'I didn’t think you knew.'),
    trou('Espero que lo {hayas} pasado bien.', 'J’espère que tu t’es bien amusé.', 'I hope you had a good time.'),
    ordre('Le dije que me llamara al llegar.', 'Je lui ai dit de m’appeler en arrivant.', 'I told him to call me when he arrived.'),
    ordre('Sería genial que pudieras venir.', 'Ce serait génial que tu puisses venir.', 'It would be great if you could come.'),
    trad('Je voulais qu’il soit heureux.', 'I wanted him to be happy.', 'Quería que fuera feliz.', 'Quería que fuese feliz.', 'Quería que él fuera feliz.'),
    trad('Il m’a demandé de l’aider.', 'He asked me to help him.', 'Me pidió que lo ayudara.', 'Me pidió que le ayudara.', 'Me pidió que lo ayudase.', 'Me pidió que le ayudase.'),
  ];

  L({
    id: 'b2-preposiciones', niveau: 'B2', emoji: '🧲', es: 'Verbos con preposición',
    titre: T('Les verbes et leur préposition', 'Verbs and their prepositions'),
    resume: T('Soñar con, pensar en, depender de, casarse con… les prépositions qui ne se traduisent pas mot à mot.', 'Soñar con, pensar en, depender de, casarse con… prepositions that don’t translate word for word.'),
    sections: [
      { h: T('Les pièges pour francophones et anglophones', 'Traps for French and English speakers'),
        tab: { tete: ['Español', 'Français', 'English'], lignes: [
          ['soñar <b>con</b>', 'rêver <b>de</b>', 'to dream <b>of</b>'], ['pensar <b>en</b>', 'penser <b>à</b>', 'to think <b>about</b>'], ['casarse <b>con</b>', 'se marier <b>avec</b>', 'to marry (—)'],
          ['enamorarse <b>de</b>', 'tomber amoureux <b>de</b>', 'to fall in love <b>with</b>'], ['depender <b>de</b>', 'dépendre <b>de</b>', 'to depend <b>on</b>'], ['consistir <b>en</b>', 'consister <b>en</b>', 'to consist <b>of</b>'],
          ['tardar <b>en</b>', 'mettre du temps <b>à</b>', 'to take time <b>to</b>'], ['acordarse <b>de</b>', 'se souvenir <b>de</b>', 'to remember (—)'], ['fijarse <b>en</b>', 'remarquer (—)', 'to notice (—)'],
          ['confiar <b>en</b>', 'avoir confiance <b>en</b>', 'to trust (—)'], ['contar <b>con</b>', 'compter <b>sur</b>', 'to count <b>on</b>'], ['quedar <b>en</b>', 'convenir <b>de</b>', 'to agree <b>to</b>'] ] } },
      { h: T('A devant les personnes', 'Personal a'),
        p: T('Quand le complément d’objet direct est une <b>personne</b> (ou un animal aimé), on le précède de <b>a</b> : <i>Veo a mi madre</i>, mais <i>Veo la casa</i>. Exception : après <i>tener</i> (<i>tengo dos hermanos</i>).', 'When the direct object is a <b>person</b> (or a beloved animal), put <b>a</b> before it: <i>Veo a mi madre</i>, but <i>Veo la casa</i>. Exception: after <i>tener</i> (<i>tengo dos hermanos</i>).'),
        ex: [E('Busco a mi hermano.', 'Je cherche mon frère.', 'I’m looking for my brother.'), E('Busco un piso.', 'Je cherche un appartement.', 'I’m looking for a flat.'), E('Quiero mucho a mi perro.', 'J’aime beaucoup mon chien.', 'I love my dog very much.')] },
      { h: T('Prépositions et infinitif', 'Prepositions with the infinitive'),
        p: T('Après une préposition, le verbe est toujours à l’<b>infinitif</b> (jamais au gérondif, contrairement à l’anglais) : <i>antes de salir</i> (before leaving), <i>sin decir nada</i> (without saying anything).', 'After a preposition the verb is always an <b>infinitive</b> (never a gerund, unlike English): <i>antes de salir</i> (before leaving), <i>sin decir nada</i> (without saying anything).'),
        ex: [E('Me fui sin despedirme.', 'Je suis parti sans dire au revoir.', 'I left without saying goodbye.'), E('Gracias por venir.', 'Merci d’être venu.', 'Thanks for coming.'), E('Al llegar, te llamo.', 'En arrivant, je t’appelle.', 'When I arrive, I’ll call you.')] },
    ],
    quiz: [
      Q('Anoche soñé ___ ti.', 'Anoche soñé ___ ti.', ['de', 'con', 'en'], 1, 'Soñar con.', 'Soñar con.'),
      Q('Siempre pienso ___ mi familia.', 'Siempre pienso ___ mi familia.', ['a', 'en', 'de'], 1, 'Pensar en (penser à).', 'Pensar en.'),
      Q('Se casó ___ un chileno.', 'Se casó ___ un chileno.', ['con', 'a', '—'], 0, 'Casarse con.', 'Casarse con.'),
      Q('« Je vois Marta »', '“I see Marta”', ['Veo Marta.', 'Veo a Marta.', 'Veo de Marta.'], 1, 'Personne COD : a personnel.', 'Person as direct object: personal a.'),
      Q('« Avant de partir »', '“Before leaving”', ['antes de saliendo', 'antes de salir', 'antes salir'], 1, 'Préposition + infinitif.', 'Preposition + infinitive.'),
    ],
  });
  X['b2-preposiciones'] = [
    trou('Esta noche quiero soñar {con} el mar.', 'Ce soir, je veux rêver de la mer.', 'Tonight I want to dream of the sea.'),
    trou('¿En qué piensas? — Pienso {en} las vacaciones.', 'À quoi penses-tu ? — Je pense aux vacances.', 'What are you thinking about? — The holidays.'),
    trou('Todo depende {de} ti.', 'Tout dépend de toi.', 'It all depends on you.'),
    trou('Puedes contar {conmigo}.', 'Tu peux compter sur moi.', 'You can count on me.'),
    trou('Visité {a} mis abuelos el domingo.', 'J’ai rendu visite à mes grands-parents dimanche.', 'I visited my grandparents on Sunday.'),
    trou('El tren tardó dos horas {en} llegar.', 'Le train a mis deux heures à arriver.', 'The train took two hours to arrive.'),
    ordre('Se enamoró de su mejor amiga.', 'Il est tombé amoureux de sa meilleure amie.', 'He fell in love with his best friend.'),
    ordre('Quedamos en vernos el viernes.', 'Nous avons convenu de nous voir vendredi.', 'We agreed to meet on Friday.'),
    trad('Je ne me souviens pas de son nom.', 'I don’t remember his name.', 'No me acuerdo de su nombre.', 'No recuerdo su nombre.'),
    trad('Il est parti sans payer.', 'He left without paying.', 'Se fue sin pagar.', 'Salió sin pagar.', 'Se marchó sin pagar.'),
  ];

  L({
    id: 'b2-hipotesis', niveau: 'B2', emoji: '🔮', es: 'Futuro y condicional compuestos',
    titre: T('Futur antérieur et conditionnel passé', 'Future perfect and conditional perfect'),
    resume: T('Habré terminado, habría ido : projections, regrets et suppositions sur le passé.', 'Habré terminado, habría ido: projections, regrets and guesses about the past.'),
    sections: [
      { h: T('Le futur antérieur : habré + participe', 'Future perfect: habré + participle'),
        p: T('<b>Haber</b> au futur (habré, habrás, habrá, habremos, habréis, habrán) + participe. Il exprime une action terminée avant un moment futur… ou une <b>supposition sur le passé récent</b>.', '<b>Haber</b> in the future (habré, habrás, habrá, habremos, habréis, habrán) + participle. It expresses an action finished before a future moment… or a <b>guess about the recent past</b>.'),
        ex: [E('A las ocho ya habré terminado.', 'À huit heures, j’aurai déjà fini.', 'By eight I’ll have finished.'), E('No contesta: se habrá dormido.', 'Il ne répond pas : il a dû s’endormir.', 'He’s not answering: he must have fallen asleep.')] },
      { h: T('Le conditionnel passé : habría + participe', 'Conditional perfect: habría + participle'),
        p: T('<b>Haber</b> au conditionnel (habría, habrías…) + participe. Il sert pour les regrets, les conséquences irréelles du passé (avec <i>si + plus-que-parfait du subjonctif</i>) et les suppositions sur un passé plus lointain.', '<b>Haber</b> in the conditional (habría, habrías…) + participle. It’s used for regrets, unreal past consequences (with <i>si + pluperfect subjunctive</i>) and guesses about the more distant past.'),
        ex: [E('Yo no lo habría hecho.', 'Moi, je ne l’aurais pas fait.', 'I wouldn’t have done it.'), E('Si hubieras llamado, te habría esperado.', 'Si tu avais appelé, je t’aurais attendu.', 'If you had called, I’d have waited for you.'), E('Cuando llegué, serían las tres.', 'Quand je suis arrivé, il devait être trois heures.', 'When I arrived it must have been about three.')] },
      { h: T('Supposer : un temps « en arrière »', 'Guessing: one tense “back”'),
        p: T('L’espagnol exprime la probabilité en reculant d’un temps : présent → <b>futur</b>, passé composé → <b>futur antérieur</b>, imparfait / passé simple → <b>conditionnel</b>.', 'Spanish expresses probability by stepping back one tense: present → <b>future</b>, present perfect → <b>future perfect</b>, imperfect / preterite → <b>conditional</b>.'),
        tab: { tete: ['Certitude', 'Supposition', 'Français'], lignes: [['Son las tres.', 'Serán las tres.', 'Il doit être trois heures.'], ['Ha salido.', 'Habrá salido.', 'Il a dû sortir.'], ['Estaba cansado.', 'Estaría cansado.', 'Il devait être fatigué.'], ['Lo perdió.', 'Lo habría perdido.', 'Il l’avait sans doute perdu.']] } },
    ],
    quiz: [
      Q('« Dans un an, j’aurai fini mes études »', '“In a year I’ll have finished my studies”', ['habré terminado', 'habría terminado', 'he terminado'], 0, 'Action finie avant un moment futur : futur antérieur.', 'Finished before a future moment: future perfect.'),
      Q('« Moi, j’aurais accepté »', '“I would have accepted”', ['Yo habré aceptado.', 'Yo habría aceptado.', 'Yo hubiera aceptado.'], 1, 'Conditionnel passé (hubiera est aussi possible à l’oral, mais habría est la forme de base).', 'Conditional perfect (hubiera is also heard, but habría is the standard form).'),
      Q('Elle n’est pas là, ___ (salir, supposition).', 'She’s not here, ___ (salir, guess).', ['habrá salido', 'saldrá', 'salió'], 0, 'Supposition sur un passé récent : futur antérieur.', 'Guess about recent past: future perfect.'),
      Q('Si lo hubiera sabido, te lo ___.', 'Si lo hubiera sabido, te lo ___.', ['habré dicho', 'habría dicho', 'diría'], 1, 'Irréel du passé : habría + participe.', 'Unreal past: habría + participle.'),
      Q('« Il devait être fatigué » (supposition)', '“He must have been tired”', ['Estará cansado.', 'Estaría cansado.', 'Estuvo cansado.'], 1, 'Imparfait → conditionnel pour supposer.', 'Imperfect → conditional to guess.'),
    ],
  });
  X['b2-hipotesis'] = [
    trou('Para el lunes ya {habré} leído el libro.', 'D’ici lundi, j’aurai lu le livre.', 'By Monday I’ll have read the book.'),
    trou('Yo en tu lugar no lo {habría} comprado.', 'À ta place, je ne l’aurais pas acheté.', 'If I were you, I wouldn’t have bought it.'),
    trou('No está en casa; {habrá} ido al gimnasio.', 'Il n’est pas à la maison ; il a dû aller à la salle de sport.', 'He’s not home; he must have gone to the gym.'),
    trou('Si hubiéramos salido antes, {habríamos} llegado a tiempo.', 'Si nous étions partis plus tôt, nous serions arrivés à l’heure.', 'If we had left earlier, we’d have arrived on time.'),
    trou('¿Quién {habrá} dejado esta nota?', 'Qui a bien pu laisser ce mot ?', 'Who could have left this note?'),
    trou('Cuando me llamó {serían} las once.', 'Quand il m’a appelé, il devait être onze heures.', 'When he called it must have been eleven.'),
    ordre('Habría sido mejor quedarnos en casa.', 'Il aurait mieux valu rester à la maison.', 'It would have been better to stay at home.'),
    ordre('Dentro de diez años habremos cambiado mucho.', 'Dans dix ans, nous aurons beaucoup changé.', 'In ten years we’ll have changed a lot.'),
    trad('J’aurais aimé te voir.', 'I would have liked to see you.', 'Me habría gustado verte.', 'Me hubiera gustado verte.'),
    trad('Il a dû oublier.', 'He must have forgotten.', 'Se le habrá olvidado.', 'Lo habrá olvidado.', 'Se habrá olvidado.', 'Habrá olvidado.'),
  ];

  // ============================== C1 ==============================
  L({
    id: 'c1-registro', niveau: 'C1', emoji: '🎩', es: 'Los registros de la lengua',
    titre: T('Changer de registre : du familier au soutenu', 'Switching register: from casual to formal'),
    resume: T('Écrire un courriel formel, adoucir une demande, reconnaître le langage familier.', 'Writing a formal email, softening a request, recognising slang.'),
    sections: [
      { h: T('Le courriel formel', 'The formal email'),
        p: T('On ouvre par <b>Estimado/a señor/a + nom</b> ou <b>Estimados señores</b> (suivi de deux-points, pas d’une virgule). On ferme par <b>Atentamente</b>, <b>Un cordial saludo</b> ou <b>Quedo a la espera de su respuesta</b>. On vouvoie (<i>usted</i>) du début à la fin.', 'Open with <b>Estimado/a señor/a + name</b> or <b>Estimados señores</b> (followed by a colon, not a comma). Close with <b>Atentamente</b>, <b>Un cordial saludo</b> or <b>Quedo a la espera de su respuesta</b>. Use <i>usted</i> throughout.'),
        ex: [E('Estimada señora Ruiz:', 'Chère Madame Ruiz,', 'Dear Ms Ruiz,'), E('Me pongo en contacto con usted para solicitar información sobre…', 'Je me permets de vous contacter pour demander des informations sur…', 'I am writing to request information about…'), E('Le agradecería que me enviara el formulario.', 'Je vous serais reconnaissant de m’envoyer le formulaire.', 'I would be grateful if you could send me the form.')] },
      { h: T('Adoucir une demande', 'Softening a request'),
        p: T('Du plus direct au plus poli : impératif → question au présent → <b>conditionnel</b> → <b>imparfait de politesse</b> → <b>subjonctif imparfait</b> (<i>quisiera</i>). L’imparfait de politesse est très espagnol : <i>Venía a preguntar…</i>', 'From most direct to most polite: imperative → present question → <b>conditional</b> → <b>polite imperfect</b> → <b>imperfect subjunctive</b> (<i>quisiera</i>). The polite imperfect is very Spanish: <i>Venía a preguntar…</i>'),
        tab: { tete: ['Registre', 'Exemple'], lignes: [['Direct', 'Dame el informe.'], ['Neutre', '¿Me das el informe?'], ['Poli', '¿Podrías darme el informe?'], ['Très poli', 'Quería pedirle el informe.'], ['Soutenu', 'Quisiera solicitarle el informe, si fuera posible.']] } },
      { h: T('Le familier, à reconnaître', 'Slang, to recognise'),
        p: T('On le comprend avant de l’utiliser. En Espagne : <i>mola</i> (c’est cool), <i>currar</i> (bosser), <i>tío / tía</i> (mec / meuf), <i>flipar</i> (halluciner), <i>quedarse frito</i> (s’endormir). Les mots familiers changent énormément d’un pays à l’autre.', 'Understand it before using it. In Spain: <i>mola</i> (it’s cool), <i>currar</i> (to work), <i>tío / tía</i> (dude), <i>flipar</i> (to be amazed), <i>quedarse frito</i> (to nod off). Slang varies hugely from country to country.'),
        piege: T('<i>Coger</i> (prendre) est neutre en Espagne mais vulgaire au Mexique et en Argentine : dites plutôt <b>tomar</b> ou <b>agarrar</b> en Amérique.', '<i>Coger</i> (to take) is neutral in Spain but vulgar in Mexico and Argentina: say <b>tomar</b> or <b>agarrar</b> in the Americas.') },
    ],
    quiz: [
      Q('Formule d’appel d’un courriel formel :', 'Formal email greeting:', ['Hola Sr. Pérez,', 'Estimado Sr. Pérez:', 'Querido Pérez:'], 1, 'Estimado + deux-points.', 'Estimado + colon.'),
      Q('La demande la plus polie :', 'The most polite request:', ['Envíeme el contrato.', '¿Me envía el contrato?', 'Quisiera que me enviara el contrato.'], 2, 'Quisiera + subjonctif imparfait.', 'Quisiera + imperfect subjunctive.'),
      Q('« Mola mucho » veut dire :', '“Mola mucho” means:', ['C’est très cool', 'Ça fait très mal', 'Il pleut beaucoup'], 0, 'Familier, Espagne.', 'Slang, Spain.'),
      Q('Formule de fin formelle :', 'Formal sign-off:', ['Besos', 'Atentamente', 'Chao'], 1, 'Atentamente.', 'Atentamente.'),
      Q('Au Mexique, pour « prendre le bus », dites :', 'In Mexico, to say “take the bus”:', ['coger el autobús', 'tomar el camión', 'agarrar la guagua'], 1, 'Au Mexique : tomar el camión.', 'In Mexico: tomar el camión.'),
    ],
  });
  X['c1-registro'] = [
    trou('{Estimada} señora García:', 'Chère Madame García,', 'Dear Mrs García,'),
    trou('Le {agradecería} que me respondiera antes del viernes.', 'Je vous serais reconnaissant de me répondre avant vendredi.', 'I would be grateful if you replied before Friday.'),
    trou('{Quisiera} solicitar una cita.', 'Je souhaiterais demander un rendez-vous.', 'I would like to request an appointment.'),
    trou('Quedo a la {espera} de su respuesta.', 'Dans l’attente de votre réponse.', 'I look forward to your reply.'),
    trou('{Venía} a preguntarle por el piso del anuncio.', 'Je venais vous demander pour l’appartement de l’annonce.', 'I was wondering about the flat in the advert.'),
    trou('Esta canción {mola} mucho. (familier, Espagne)', 'Cette chanson est trop cool.', 'This song is really cool.'),
    ordre('Me pongo en contacto con usted para presentar mi candidatura.', 'Je me permets de vous contacter pour présenter ma candidature.', 'I am writing to submit my application.'),
    ordre('Sin otro particular, reciba un cordial saludo.', 'Je vous prie d’agréer mes salutations distinguées.', 'Yours sincerely.'),
    trad('Pourriez-vous m’envoyer la facture ?', 'Could you send me the invoice?', '¿Podría enviarme la factura?', '¿Podría mandarme la factura?', '¿Me podría enviar la factura?'),
    trad('Je vous remercie de votre attention.', 'Thank you for your attention.', 'Le agradezco su atención.', 'Les agradezco su atención.', 'Gracias por su atención.'),
  ];

  L({
    id: 'c1-enfasis', niveau: 'C1', emoji: '🔦', es: 'Orden de palabras y énfasis',
    titre: T('Mettre en relief : ordre des mots et emphase', 'Highlighting: word order and emphasis'),
    resume: T('Es … quien, lo que pasa es que, sí que, el que… : dire ce qui compte vraiment.', 'Es … quien, lo que pasa es que, sí que, el que…: putting the spotlight on what matters.'),
    sections: [
      { h: T('Les phrases clivées', 'Cleft sentences'),
        p: T('« C’est … qui / que » se dit <b>ser + élément + relatif</b>, et le relatif s’adapte : <b>quien / el que</b> (personne), <b>lo que</b> (chose), <b>donde</b> (lieu), <b>cuando</b> (temps), <b>como</b> (manière). Le verbe <i>ser</i> s’accorde au temps de la phrase.', '“It’s … who / that” is <b>ser + element + relative</b>, and the relative adapts: <b>quien / el que</b> (person), <b>lo que</b> (thing), <b>donde</b> (place), <b>cuando</b> (time), <b>como</b> (manner). <i>Ser</i> matches the tense.'),
        ex: [E('Fue Marta quien me lo dijo.', 'C’est Marta qui me l’a dit.', 'It was Marta who told me.'), E('Es aquí donde nos conocimos.', 'C’est ici que nous nous sommes rencontrés.', 'This is where we met.'), E('Lo que necesito es dormir.', 'Ce dont j’ai besoin, c’est de dormir.', 'What I need is to sleep.')],
        piege: T('Pas de <i>que</i> seul après le lieu ou le temps : <i>Fue en 2010 <b>cuando</b> llegué</i>, pas <i>fue en 2010 que llegué</i> (gallicisme).', 'No bare <i>que</i> after place or time: <i>Fue en 2010 <b>cuando</b> llegué</i>, not <i>fue en 2010 que llegué</i> (a Gallicism).') },
      { h: T('Déplacer le complément en tête', 'Fronting the object'),
        p: T('On peut placer le complément au début pour en faire le thème ; il faut alors le <b>reprendre par un pronom</b> : <i>El café lo compro yo</i>, <i>A tu hermana no la conozco</i>. Le sujet placé à la fin reçoit l’accent : <i>Lo pago yo</i> (c’est moi qui paie).', 'You can front the object to make it the topic; it must then be <b>picked up by a pronoun</b>: <i>El café lo compro yo</i>, <i>A tu hermana no la conozco</i>. A subject placed last gets the stress: <i>Lo pago yo</i> (I’m the one paying).'),
        ex: [E('Esa película ya la he visto.', 'Ce film, je l’ai déjà vu.', 'That film I’ve already seen.'), E('La cena la preparo yo.', 'Le dîner, c’est moi qui le prépare.', 'Dinner — I’ll make it.')] },
      { h: T('Petits mots d’insistance', 'Little emphatic words'),
        p: T('<b>Sí que</b> renforce une affirmation (<i>Esto sí que es vida</i>). <b>Lo + adjectif + que</b> exprime l’intensité (<i>No sabes lo cansada que estoy</i>). <b>Lo que pasa es que…</b> introduit une explication. <b>¡Qué … tan / más …!</b> sert à l’exclamation (<i>¡Qué día tan bonito!</i>).', '<b>Sí que</b> strengthens a statement (<i>Esto sí que es vida</i>). <b>Lo + adjective + que</b> expresses intensity (<i>No sabes lo cansada que estoy</i>). <b>Lo que pasa es que…</b> introduces an explanation. <b>¡Qué … tan / más …!</b> is for exclamations (<i>¡Qué día tan bonito!</i>).'),
        ex: [E('No te imaginas lo bien que lo pasamos.', 'Tu n’imagines pas à quel point on s’est amusés.', 'You can’t imagine how much fun we had.'), E('Lo que pasa es que no tengo tiempo.', 'Le truc, c’est que je n’ai pas le temps.', 'The thing is I don’t have time.')] },
    ],
    quiz: [
      Q('« C’est lui qui a gagné »', '“He’s the one who won”', ['Es él que ganó.', 'Fue él quien ganó.', 'Fue él cual ganó.'], 1, 'Personne : quien (ou el que), ser au passé.', 'Person: quien (or el que), ser in the past.'),
      Q('« C’est en 1992 que… »', '“It was in 1992 that…”', ['Fue en 1992 que…', 'Fue en 1992 cuando…', 'Fue en 1992 donde…'], 1, 'Temps : cuando.', 'Time: cuando.'),
      Q('« Le pain, c’est moi qui l’achète »', '“The bread — I buy it”', ['El pan compro yo.', 'El pan lo compro yo.', 'El pan yo compro lo.'], 1, 'Complément en tête repris par lo.', 'Fronted object picked up by lo.'),
      Q('« Tu ne sais pas à quel point c’est difficile »', '“You don’t know how hard it is”', ['No sabes lo difícil que es.', 'No sabes qué difícil es lo.', 'No sabes cuanto difícil es.'], 0, 'Lo + adjectif + que.', 'Lo + adjective + que.'),
      Q('« Ce qui me plaît, c’est la mer »', '“What I like is the sea”', ['Lo que me gusta es el mar.', 'Que me gusta es el mar.', 'El que me gusta es el mar.'], 0, 'Chose / idée : lo que.', 'Thing / idea: lo que.'),
    ],
  });
  X['c1-enfasis'] = [
    trou('Fue mi abuela {quien} me enseñó a cocinar.', 'C’est ma grand-mère qui m’a appris à cuisiner.', 'It was my grandmother who taught me to cook.'),
    trou('{Lo} que más me preocupa es el precio.', 'Ce qui m’inquiète le plus, c’est le prix.', 'What worries me most is the price.'),
    trou('Fue en Lima {donde} la conocí.', 'C’est à Lima que je l’ai rencontrée.', 'It was in Lima that I met her.'),
    trou('Los deberes {los} hago luego.', 'Les devoirs, je les fais plus tard.', 'The homework — I’ll do it later.'),
    trou('No sabes {lo} contenta que estoy.', 'Tu ne sais pas à quel point je suis contente.', 'You don’t know how happy I am.'),
    trou('Esto {sí} que es un buen café.', 'Ça, c’est vraiment un bon café.', 'Now this is a good coffee.'),
    ordre('Lo que pasa es que no me escuchas.', 'Le problème, c’est que tu ne m’écoutes pas.', 'The thing is you don’t listen to me.'),
    ordre('¡Qué paisaje tan bonito!', 'Quel joli paysage !', 'What a beautiful landscape!'),
    trad('C’est moi qui paie.', 'I’m paying.', 'Pago yo.', 'Lo pago yo.', 'Soy yo quien paga.', 'Soy yo el que paga.'),
    trad('Ce dont j’ai besoin, c’est de vacances.', 'What I need is a holiday.', 'Lo que necesito son vacaciones.', 'Lo que necesito son unas vacaciones.'),
  ];

  L({
    id: 'c1-nominalizacion', niveau: 'C1', emoji: '🏛️', es: 'Nominalización y estilo',
    titre: T('Écrire avec style : nominalisation et concision', 'Writing with style: nominalisation and concision'),
    resume: T('Transformer des verbes en noms, éviter les répétitions et choisir le verbe précis.', 'Turning verbs into nouns, avoiding repetition and choosing the precise verb.'),
    sections: [
      { h: T('Nominaliser', 'Nominalising'),
        p: T('La langue écrite et journalistique préfère souvent un <b>nom</b> à une proposition : <i>Cuando llegó el presidente…</i> → <i>A la llegada del presidente…</i> Suffixes utiles : <b>-ción, -miento, -ura, -dad, -eza, -aje, -ida</b>.', 'Written and journalistic Spanish often prefers a <b>noun</b> to a clause: <i>Cuando llegó el presidente…</i> → <i>A la llegada del presidente…</i> Useful suffixes: <b>-ción, -miento, -ura, -dad, -eza, -aje, -ida</b>.'),
        tab: { tete: ['Verbe / adjectif', 'Nom'], lignes: [['subir los precios', 'la subida de los precios'], ['crecer', 'el crecimiento'], ['aprobar la ley', 'la aprobación de la ley'], ['débil', 'la debilidad'], ['abrir', 'la apertura'], ['aterrizar', 'el aterrizaje']] },
        ex: [E('Tras la aprobación de la ley, los precios bajaron.', 'Après l’adoption de la loi, les prix ont baissé.', 'After the law was passed, prices fell.')] },
      { h: T('Le verbe précis plutôt que « hacer, poner, decir »', 'The precise verb instead of “hacer, poner, decir”'),
        tab: { tete: ['Verbe vague', 'Verbe précis'], lignes: [['hacer una pregunta', 'formular / plantear una pregunta'], ['hacer un informe', 'redactar / elaborar un informe'], ['poner una norma', 'establecer / imponer una norma'], ['decir una opinión', 'expresar / manifestar una opinión'], ['tener un problema', 'enfrentarse a / padecer un problema'], ['dar una solución', 'aportar / proponer una solución']] },
        astuce: T('Relis tes textes en cherchant les <i>hacer, poner, decir, tener, cosa</i> : chacun peut presque toujours être remplacé par un mot plus juste.', 'Reread your writing hunting for <i>hacer, poner, decir, tener, cosa</i>: each can almost always be replaced by a sharper word.') },
      { h: T('Éviter les répétitions', 'Avoiding repetition'),
        p: T('On reprend une idée par un <b>pronom</b> (<i>este, dicho, el mismo</i>, soutenu), un <b>synonyme</b> ou un <b>hyperonyme</b> (<i>la ciudad → la capital → la urbe</i>). <b>Dicho / dicha</b> (« ledit ») est très fréquent dans les textes administratifs.', 'Refer back to an idea with a <b>pronoun</b> (<i>este, dicho, el mismo</i>, formal), a <b>synonym</b> or a <b>hypernym</b> (<i>la ciudad → la capital → la urbe</i>). <b>Dicho / dicha</b> (“the said”) is very common in official texts.'),
        ex: [E('Se aprobó un plan. Dicho plan prevé…', 'Un plan a été adopté. Ledit plan prévoit…', 'A plan was approved. The plan provides for…'), E('Visitamos Quito. La capital ecuatoriana nos encantó.', 'Nous avons visité Quito. La capitale équatorienne nous a enchantés.', 'We visited Quito. The Ecuadorian capital delighted us.')] },
    ],
    quiz: [
      Q('Nom de « crecer » :', 'Noun from “crecer”:', ['la crecida', 'el crecimiento', 'la creación'], 1, 'Crecimiento (croissance). « Crecida » = crue.', 'Crecimiento (growth). “Crecida” = flood.'),
      Q('Nom de « abrir » :', 'Noun from “abrir”:', ['la abrición', 'la apertura', 'el abrimiento'], 1, 'La apertura.', 'La apertura.'),
      Q('Plus précis que « hacer un informe » :', 'More precise than “hacer un informe”:', ['poner un informe', 'redactar un informe', 'decir un informe'], 1, 'Redactar (rédiger).', 'Redactar (to write up).'),
      Q('« Cuando llegó el tren » → style nominal :', '“Cuando llegó el tren” → nominal style:', ['A la llegada del tren', 'Al llegado del tren', 'En llegar el tren'], 0, 'La llegada.', 'La llegada.'),
      Q('« Ledit contrat » :', '“The said contract”:', ['dicho contrato', 'decido contrato', 'el dicho contrato'], 0, 'Dicho + nom, sans article.', 'Dicho + noun, no article.'),
    ],
  });
  X['c1-nominalizacion'] = [
    trou('La {subida} de los precios preocupa a los consumidores. (subir)', 'La hausse des prix inquiète les consommateurs.', 'The price rise worries consumers.'),
    trou('Tras la {aprobación} del presupuesto, empezaron las obras. (aprobar)', 'Après l’approbation du budget, les travaux ont commencé.', 'After the budget was approved, work began.'),
    trou('El {crecimiento} económico fue del dos por ciento. (crecer)', 'La croissance économique a été de deux pour cent.', 'Economic growth was two per cent.'),
    trou('La {apertura} del museo será en mayo. (abrir)', 'L’ouverture du musée aura lieu en mai.', 'The museum opens in May.'),
    trou('Tengo que {redactar} un informe para el lunes. (faire = écrire)', 'Je dois rédiger un rapport pour lundi.', 'I have to write a report for Monday.'),
    trou('Se firmó un acuerdo. {Dicho} acuerdo entra en vigor hoy.', 'Un accord a été signé. Ledit accord entre en vigueur aujourd’hui.', 'An agreement was signed. It comes into force today.'),
    ordre('La llegada del invierno trajo fuertes nevadas.', 'L’arrivée de l’hiver a apporté de fortes chutes de neige.', 'The arrival of winter brought heavy snowfall.'),
    ordre('El comité planteó varias preguntas sobre el proyecto.', 'Le comité a soulevé plusieurs questions sur le projet.', 'The committee raised several questions about the project.'),
    trad('La disparition des glaciers', 'The disappearance of the glaciers', 'La desaparición de los glaciares'),
    trad('Après la fermeture de l’usine', 'After the factory closed', 'Tras el cierre de la fábrica', 'Después del cierre de la fábrica'),
  ];

  // Ranger toutes les leçons par niveau (A1 → C1), en gardant l'ordre à l'intérieur d'un niveau.
  const N = ['A1', 'A2', 'B1', 'B2', 'C1'];
  window.LECONS = window.LECONS.map((l, i) => [l, i]).sort((a, b) => (N.indexOf(a[0].niveau) - N.indexOf(b[0].niveau)) || (a[1] - b[1])).map((x) => x[0]);
})();
