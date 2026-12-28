// =====================================================================
//  Leçons de grammaire supplémentaires (H), A1 → B1 (B2 et C1 : lecons-i.js).
//  Leurs exercices sont dans exercices-l.js.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const E = (es, fr, en) => ({ es, fr, en });
  const Q = (qfr, qen, choix, bon, efr, een) => ({ q: T(qfr, qen), choix, bon, expl: T(efr, een) });
  const L = (o) => (window.LECONS = (window.LECONS || []).concat(o));

  // ============================== A1 ==============================
  L({
    id: 'a1-ir-a', niveau: 'A1', emoji: '🗓️', es: 'Ir a + infinitivo',
    titre: T('Je vais faire… : ir a + infinitif', 'I’m going to…: ir a + infinitive'),
    resume: T('Parler de ses projets avec le futur le plus simple.', 'Talk about plans with the simplest future.'),
    sections: [
      { h: T('La formule', 'The pattern'),
        p: T('<b>Ir</b> au présent + <b>a</b> + verbe à l’infinitif. Comme « je vais manger », mais avec un <b>a</b> en plus.', '<b>Ir</b> in the present + <b>a</b> + infinitive, like “I’m going to eat”.'),
        tab: { tete: ['', 'ir', 'Ejemplo'], lignes: [['yo', '<b>voy</b>', 'voy a comer'], ['tú', '<b>vas</b>', 'vas a comer'], ['él, ella, usted', '<b>va</b>', 'va a comer'], ['nosotros/as', '<b>vamos</b>', 'vamos a comer'], ['vosotros/as', '<b>vais</b>', 'vais a comer'], ['ellos, ustedes', '<b>van</b>', 'van a comer']] },
        ex: [E('Esta tarde voy a estudiar.', 'Cet après-midi, je vais étudier.', 'This afternoon I’m going to study.'), E('¿Vas a venir a la fiesta?', 'Tu vas venir à la fête ?', 'Are you going to come to the party?')],
        piege: T('N’oublie pas le <b>a</b> : <i>voy comer</i> est une faute. On dit <b>voy a comer</b>.', 'Don’t forget the <b>a</b>: <i>voy comer</i> is wrong. Say <b>voy a comer</b>.') },
      { h: T('Les mots du futur', 'Future time words'),
        tab: { tete: ['Español', 'Français', 'English'], lignes: [['esta tarde / noche', 'cet après-midi / ce soir', 'this afternoon / tonight'], ['mañana', 'demain', 'tomorrow'], ['pasado mañana', 'après-demain', 'the day after tomorrow'], ['la semana que viene', 'la semaine prochaine', 'next week'], ['el próximo mes', 'le mois prochain', 'next month'], ['dentro de dos días', 'dans deux jours', 'in two days']] },
        ex: [E('Mañana vamos a ir a la playa.', 'Demain, nous allons aller à la plage.', 'Tomorrow we’re going to go to the beach.')] },
      { h: T('Pronoms et négation', 'Pronouns and negatives'),
        p: T('<b>No</b> se place devant <b>ir</b>. Le pronom se met devant <b>ir</b> ou se colle à l’infinitif : les deux sont corrects.', '<b>No</b> goes before <b>ir</b>. The pronoun goes before <b>ir</b> or is attached to the infinitive: both are correct.'),
        ex: [E('No voy a salir hoy.', 'Je ne vais pas sortir aujourd’hui.', 'I’m not going to go out today.'), E('Me voy a duchar. / Voy a ducharme.', 'Je vais me doucher.', 'I’m going to have a shower.')],
        astuce: T('<b>¡Vamos a…!</b> veut aussi dire « et si on… » : <i>¡Vamos a bailar!</i>', '<b>¡Vamos a…!</b> also means “let’s…”: <i>¡Vamos a bailar!</i>') },
    ],
    quiz: [
      Q('« Je vais dormir. »', '“I’m going to sleep.”', ['Voy dormir.', 'Voy a dormir.', 'Voy a duermo.'], 1, 'Voy + a + infinitif.', 'Voy + a + infinitive.'),
      Q('« Nous allons manger. »', '“We’re going to eat.”', ['Vamos a comer.', 'Vais a comer.', 'Van a comer.'], 0, 'Nosotros → vamos.', 'Nosotros → vamos.'),
      Q('« la semaine prochaine »', '“next week”', ['la semana pasada', 'la semana que viene', 'esta semana'], 1, 'Que viene = qui vient.', 'Que viene = that’s coming.'),
      Q('« Il ne va pas pleuvoir. »', '“It’s not going to rain.”', ['Va no a llover.', 'Va a no llover.', 'No va a llover.'], 2, 'No devant ir.', 'No before ir.'),
      Q('Quelle phrase est correcte ?', 'Which sentence is correct?', ['Voy a levantarme.', 'Voy me a levantar.', 'Voy a me levantar.'], 0, 'Pronom collé à l’infinitif, ou avant voy.', 'Pronoun attached to the infinitive, or before voy.'),
    ],
  });

  L({
    id: 'a1-querer-poder', niveau: 'A1', emoji: '🙋', es: 'Querer, poder y preferir',
    titre: T('Vouloir, pouvoir, préférer', 'To want, can, to prefer'),
    resume: T('Trois verbes pour inviter, demander et choisir.', 'Three verbs for inviting, asking and choosing.'),
    sections: [
      { h: T('Des verbes « en botte »', '“Boot” verbs'),
        p: T('La voyelle change partout, sauf avec <b>nosotros</b> et <b>vosotros</b>.', 'The vowel changes everywhere except with <b>nosotros</b> and <b>vosotros</b>.'),
        tab: { tete: ['', 'querer (e→ie)', 'poder (o→ue)', 'preferir (e→ie)'], lignes: [['yo', 'qu<b>ie</b>ro', 'p<b>ue</b>do', 'pref<b>ie</b>ro'], ['tú', 'qu<b>ie</b>res', 'p<b>ue</b>des', 'pref<b>ie</b>res'], ['él, ella', 'qu<b>ie</b>re', 'p<b>ue</b>de', 'pref<b>ie</b>re'], ['nosotros/as', 'queremos', 'podemos', 'preferimos'], ['vosotros/as', 'queréis', 'podéis', 'preferís'], ['ellos', 'qu<b>ie</b>ren', 'p<b>ue</b>den', 'pref<b>ie</b>ren']] } },
      { h: T('Suivis de l’infinitif', 'Followed by the infinitive'),
        p: T('Pas de préposition entre les deux verbes.', 'No preposition between the two verbs.'),
        ex: [E('Quiero aprender español.', 'Je veux apprendre l’espagnol.', 'I want to learn Spanish.'), E('No puedo salir esta noche.', 'Je ne peux pas sortir ce soir.', 'I can’t go out tonight.'), E('Prefiero quedarme en casa.', 'Je préfère rester à la maison.', 'I prefer to stay at home.')],
        piege: T('« Je sais nager » = <b>sé nadar</b>, pas <i>puedo nadar</i>. <b>Poder</b> parle de possibilité ou de permission.', '“I can swim” (skill) = <b>sé nadar</b>, not <i>puedo nadar</i>. <b>Poder</b> is about possibility or permission.') },
      { h: T('Inviter et demander', 'Inviting and asking'),
        ex: [E('¿Quieres venir al cine?', 'Tu veux venir au cinéma ?', 'Do you want to come to the cinema?'), E('¿Puedo abrir la ventana?', 'Je peux ouvrir la fenêtre ?', 'Can I open the window?'), E('Prefiero el té al café.', 'Je préfère le thé au café.', 'I prefer tea to coffee.')],
        astuce: T('Au café, <b>quisiera…</b> est plus poli que <i>quiero…</i>', 'In a café, <b>quisiera…</b> is more polite than <i>quiero…</i>'),
        culture: T('« Te quiero » signifie « je t’aime » !', '“Te quiero” means “I love you”!') },
    ],
    quiz: [
      Q('Nosotros ___ (querer)', 'Nosotros ___ (querer)', ['quieremos', 'queremos', 'quieren'], 1, 'Pas de changement avec nosotros.', 'No change with nosotros.'),
      Q('« Tu peux entrer. »', '“You can come in.”', ['Puedes entrar.', 'Podes entrar a.', 'Puedes a entrar.'], 0, 'Poder + infinitif, sans préposition.', 'Poder + infinitive, no preposition.'),
      Q('« Je sais conduire. »', '“I can drive.” (skill)', ['Puedo conducir.', 'Sé conducir.', 'Quiero conducir.'], 1, 'Une compétence : saber.', 'A skill: saber.'),
      Q('« Je préfère le rouge ___ bleu. »', 'Prefiero el rojo ___ azul.', ['que el', 'al', 'de el'], 1, 'Preferir A a B : a + el = al.', 'Preferir A a B: a + el = al.'),
      Q('« Te quiero » veut dire…', '“Te quiero” means…', ['Je te veux du bien', 'Je t’aime', 'Je te préfère'], 1, 'C’est la façon courante de dire « je t’aime ».', 'It’s the usual way to say “I love you”.'),
    ],
  });

  L({
    id: 'a1-saber-conocer', niveau: 'A1', emoji: '🧠', es: 'Saber o conocer',
    titre: T('Saber ou conocer ?', 'Saber or conocer?'),
    resume: T('Savoir une information, connaître une personne ou un lieu.', 'Knowing a fact, knowing a person or a place.'),
    sections: [
      { h: T('Deux verbes irréguliers à « yo »', 'Two verbs irregular with “yo”'),
        tab: { tete: ['', 'saber', 'conocer'], lignes: [['yo', '<b>sé</b>', '<b>conozco</b>'], ['tú', 'sabes', 'conoces'], ['él, ella', 'sabe', 'conoce'], ['nosotros/as', 'sabemos', 'conocemos'], ['vosotros/as', 'sabéis', 'conocéis'], ['ellos', 'saben', 'conocen']] } },
      { h: T('Saber : une information, une compétence', 'Saber: facts and skills'),
        ex: [E('Sé tu número de teléfono.', 'Je connais ton numéro de téléphone.', 'I know your phone number.'), E('No sé dónde vive.', 'Je ne sais pas où il habite.', 'I don’t know where he lives.'), E('¿Sabes cocinar?', 'Tu sais cuisiner ?', 'Can you cook?')],
        astuce: T('Après <b>saber</b> : un infinitif, <b>que</b>, <b>si</b> ou un mot interrogatif (<b>dónde, cuándo, quién…</b>).', 'After <b>saber</b>: an infinitive, <b>que</b>, <b>si</b> or a question word (<b>dónde, cuándo, quién…</b>).') },
      { h: T('Conocer : une personne, un lieu, une chose', 'Conocer: people, places, things'),
        ex: [E('Conozco a tu hermana.', 'Je connais ta sœur.', 'I know your sister.'), E('¿Conoces México?', 'Tu connais le Mexique ?', 'Have you been to Mexico?'), E('No conocemos este restaurante.', 'Nous ne connaissons pas ce restaurant.', 'We don’t know this restaurant.')],
        piege: T('Avec une personne, il faut <b>a</b> : <b>conozco a Ana</b>.', 'With a person you need <b>a</b>: <b>conozco a Ana</b>.') },
    ],
    quiz: [
      Q('Yo ___ a Marta.', 'Yo ___ a Marta.', ['sé', 'conozco', 'conoco'], 1, 'Une personne : conocer.', 'A person: conocer.'),
      Q('No ___ qué hora es.', 'No ___ qué hora es.', ['conozco', 'sabo', 'sé'], 2, 'Une information : saber, yo sé.', 'A fact: saber, yo sé.'),
      Q('¿___ nadar?', '¿___ nadar?', ['Sabes', 'Conoces', 'Conoces a'], 0, 'Une compétence : saber + infinitif.', 'A skill: saber + infinitive.'),
      Q('« Je connais Madrid. »', '“I know Madrid.”', ['Sé Madrid.', 'Conozco Madrid.', 'Conozco a Madrid.'], 1, 'Un lieu : conocer, sans a.', 'A place: conocer, no a.'),
      Q('« Je connais tes parents. »', '“I know your parents.”', ['Conozco tus padres.', 'Conozco a tus padres.', 'Sé tus padres.'], 1, 'Des personnes : a obligatoire.', 'People: a is required.'),
    ],
  });

  L({
    id: 'a1-tambien-tampoco', niveau: 'A1', emoji: '👥', es: 'También, tampoco, ya, todavía',
    titre: T('Moi aussi, moi non plus, déjà, encore', 'Me too, me neither, already, still'),
    resume: T('Réagir comme un natif avec quatre petits mots.', 'React like a native with four little words.'),
    sections: [
      { h: T('También et tampoco', 'También and tampoco'),
        p: T('<b>También</b> répond à une phrase affirmative, <b>tampoco</b> à une phrase négative.', '<b>También</b> answers a positive sentence, <b>tampoco</b> a negative one.'),
        tab: { tete: ['Il dit / He says', 'D’accord / Same', 'Pas d’accord / Different'], lignes: [['Trabajo mucho.', 'Yo <b>también</b>.', 'Yo <b>no</b>.'], ['No fumo.', 'Yo <b>tampoco</b>.', 'Yo <b>sí</b>.'], ['Me gusta el mar.', '<b>A mí también</b>.', '<b>A mí no</b>.'], ['No me gusta el té.', '<b>A mí tampoco</b>.', '<b>A mí sí</b>.']] },
        piege: T('Avec <b>me gusta</b>, on répond <b>a mí también</b>, pas <i>yo también</i>.', 'With <b>me gusta</b>, answer <b>a mí también</b>, not <i>yo también</i>.') },
      { h: T('Ya et todavía', 'Ya and todavía'),
        tab: { tete: ['Español', 'Français', 'English'], lignes: [['ya', 'déjà', 'already'], ['ya no', 'ne… plus', 'no longer'], ['todavía / aún', 'encore, toujours', 'still'], ['todavía no', 'pas encore', 'not yet']] },
        ex: [E('Ya no vivo en París.', 'Je n’habite plus à Paris.', 'I don’t live in Paris any more.'), E('Todavía no son las ocho.', 'Il n’est pas encore huit heures.', 'It’s not eight o’clock yet.')] },
      { h: T('À la caisse et au téléphone', 'At the till and on the phone'),
        ex: [E('¡Ya voy!', 'J’arrive !', 'I’m coming!'), E('¿Ya está?', 'C’est bon ? C’est fini ?', 'Is that it?'), E('Yo tampoco lo sé.', 'Je ne le sais pas non plus.', 'I don’t know either.')],
        astuce: T('<b>Tampoco</b> devant le verbe remplace <b>no</b> : <i>tampoco como carne</i>.', '<b>Tampoco</b> before the verb replaces <b>no</b>: <i>tampoco como carne</i>.') },
    ],
    quiz: [
      Q('—No tengo coche. —Yo ___.', '—No tengo coche. —Yo ___. (same)', ['también', 'tampoco', 'sí'], 1, 'Phrase négative : tampoco.', 'Negative sentence: tampoco.'),
      Q('—Me gusta bailar. —___ también.', '—Me gusta bailar. —___ también.', ['Yo', 'A mí', 'Me'], 1, 'Gustar → a mí.', 'Gustar → a mí.'),
      Q('« Je ne fume plus. »', '“I don’t smoke any more.”', ['Ya no fumo.', 'Todavía no fumo.', 'No ya fumo.'], 0, 'Ya no = ne… plus.', 'Ya no = no longer.'),
      Q('« Pas encore »', '“Not yet”', ['ya no', 'todavía no', 'aún sí'], 1, 'Todavía no.', 'Todavía no.'),
      Q('« ¡Ya voy! » veut dire…', '“¡Ya voy!” means…', ['Je suis déjà allé', 'J’arrive', 'Je n’y vais plus'], 1, 'On le dit quand quelqu’un nous appelle.', 'You say it when someone calls you.'),
    ],
  });

  // ============================== A2 ==============================
  L({
    id: 'a2-parecer', niveau: 'A2', emoji: '💭', es: 'Doler, parecer, quedar, encantar',
    titre: T('Les verbes comme gustar', 'Verbs like gustar'),
    resume: T('Avoir mal, trouver que, manquer, aller bien : même construction.', 'Hurting, thinking, lacking, fitting: the same pattern.'),
    sections: [
      { h: T('Une même construction', 'One pattern'),
        p: T('Le pronom <b>me, te, le, nos, os, les</b> désigne la personne. Le verbe s’accorde avec la <b>chose</b>.', 'The pronoun <b>me, te, le, nos, os, les</b> is the person. The verb agrees with the <b>thing</b>.'),
        tab: { tete: ['Verbe', 'Singular', 'Plural'], lignes: [['doler (avoir mal / hurt)', 'me duele la cabeza', 'me duel<b>en</b> los pies'], ['encantar (adorer / love)', 'me encanta el cine', 'me encanta<b>n</b> los gatos'], ['interesar (intéresser / interest)', 'le interesa el arte', 'le interesa<b>n</b> los museos'], ['faltar (manquer / be missing)', 'nos falta un vaso', 'nos falta<b>n</b> dos sillas'], ['quedar (rester, aller / be left, fit)', 'te queda bien', 'te queda<b>n</b> bien']] },
        ex: [E('Me duelen las piernas.', 'J’ai mal aux jambes.', 'My legs hurt.'), E('Nos faltan dos euros.', 'Il nous manque deux euros.', 'We’re two euros short.')] },
      { h: T('Donner son avis : parecer', 'Giving an opinion: parecer'),
        p: T('<b>Me parece</b> + adjectif, ou <b>me parece que</b> + phrase.', '<b>Me parece</b> + adjective, or <b>me parece que</b> + clause.'),
        ex: [E('Este piso me parece caro.', 'Je trouve cet appartement cher.', 'I think this flat is expensive.'), E('Me parece que va a llover.', 'J’ai l’impression qu’il va pleuvoir.', 'I think it’s going to rain.'), E('¿Qué te parece?', 'Qu’en penses-tu ?', 'What do you think?')] },
      { h: T('Insister avec « a mí »', 'Adding emphasis with “a mí”'),
        ex: [E('A mí me encanta, pero a ella no.', 'Moi, j’adore, mais pas elle.', 'I love it, but she doesn’t.'), E('A mi padre le duele la espalda.', 'Mon père a mal au dos.', 'My father’s back hurts.')],
        piege: T('Une partie du corps prend l’article, pas le possessif : <b>me duele la cabeza</b>, pas <i>mi cabeza</i>.', 'Body parts take the article, not the possessive: <b>me duele la cabeza</b>, not <i>mi cabeza</i>.') },
    ],
    quiz: [
      Q('Me ___ los ojos.', 'Me ___ los ojos.', ['duele', 'duelen', 'duelo'], 1, 'Los ojos est pluriel.', 'Los ojos is plural.'),
      Q('« Il a mal à la tête. »', '“He has a headache.”', ['Le duele su cabeza.', 'Se duele la cabeza.', 'Le duele la cabeza.'], 2, 'Le + article.', 'Le + article.'),
      Q('« Je trouve ça facile. »', '“I think it’s easy.”', ['Me parece fácil.', 'Yo parezco fácil.', 'Me parezco fácil.'], 0, 'Me parece + adjectif.', 'Me parece + adjective.'),
      Q('« Il nous manque trois verres. »', '“We’re three glasses short.”', ['Faltamos tres vasos.', 'Nos falta tres vasos.', 'Nos faltan tres vasos.'], 2, 'Tres vasos est pluriel.', 'Tres vasos is plural.'),
      Q('A Luis ___ encanta el jazz.', 'A Luis ___ encanta el jazz.', ['se', 'le', 'lo'], 1, 'Pronom indirect : le.', 'Indirect pronoun: le.'),
    ],
  });

  L({
    id: 'a2-pronombres-od', niveau: 'A2', emoji: '🎯', es: 'Lo, la, los, las',
    titre: T('Le, la, les : remplacer un nom', 'It, him, her, them'),
    resume: T('Éviter les répétitions avec les pronoms directs.', 'Avoid repetition with direct object pronouns.'),
    sections: [
      { h: T('Les formes', 'The forms'),
        tab: { tete: ['', 'Masculin', 'Féminin'], lignes: [['Singular', '<b>lo</b>', '<b>la</b>'], ['Plural', '<b>los</b>', '<b>las</b>']] },
        ex: [E('—¿Tienes el libro? —Sí, lo tengo.', '— Tu as le livre ? — Oui, je l’ai.', '—Do you have the book? —Yes, I have it.'), E('—¿Compras las flores? —Sí, las compro.', '— Tu achètes les fleurs ? — Oui, je les achète.', '—Are you buying the flowers? —Yes, I’m buying them.')] },
      { h: T('Où les placer ?', 'Where do they go?'),
        p: T('<b>Avant</b> le verbe conjugué. <b>Collés</b> à la fin d’un infinitif, d’un gérondif ou d’un impératif affirmatif.', '<b>Before</b> a conjugated verb. <b>Attached</b> to an infinitive, a gerund or a positive command.'),
        ex: [E('No la conozco.', 'Je ne la connais pas.', 'I don’t know her.'), E('Quiero verlo. / Lo quiero ver.', 'Je veux le voir.', 'I want to see it.'), E('¡Cómpralos!', 'Achète-les !', 'Buy them!')],
        piege: T('On ne coupe jamais au milieu : <i>quiero lo ver</i> est impossible.', 'Never put it in the middle: <i>quiero lo ver</i> is impossible.') },
      { h: T('« Lo » pour une idée', '“Lo” for an idea'),
        p: T('<b>Lo</b> remplace aussi toute une phrase ou un adjectif.', '<b>Lo</b> also replaces a whole sentence or an adjective.'),
        ex: [E('No lo sé.', 'Je ne le sais pas.', 'I don’t know.'), E('—¿Está cansada? —Sí, lo está.', '— Elle est fatiguée ? — Oui, elle l’est.', '—Is she tired? —Yes, she is.')],
        astuce: T('En Espagne, on entend <b>le</b> pour un homme : <i>le vi ayer</i>. C’est accepté.', 'In Spain you hear <b>le</b> for a man: <i>le vi ayer</i>. That’s accepted.') },
    ],
    quiz: [
      Q('—¿Ves la tele? —No, no ___ veo.', '—¿Ves la tele? —No, no ___ veo.', ['lo', 'la', 'le'], 1, 'La tele : féminin.', 'La tele: feminine.'),
      Q('« Je veux les acheter (los zapatos). »', '“I want to buy them (los zapatos).”', ['Quiero comprarlos.', 'Quiero los comprar.', 'Quiero comprarlas.'], 0, 'Collé à l’infinitif.', 'Attached to the infinitive.'),
      Q('« Je ne le sais pas. »', '“I don’t know.”', ['No le sé.', 'No lo sé.', 'No sé lo.'], 1, 'Lo pour une idée.', 'Lo for an idea.'),
      Q('« Prends-la ! (la llave) »', '“Take it! (la llave)”', ['¡La toma!', '¡Tómala!', '¡Toma la!'], 1, 'Impératif affirmatif : collé, avec accent.', 'Positive command: attached, with an accent.'),
      Q('Où peut-on placer le pronom ?', 'Where can the pronoun go?', ['Lo voy a hacer / Voy a hacerlo', 'Voy lo a hacer', 'Voy a lo hacer'], 0, 'Avant ou collé à la fin.', 'Before, or attached to the end.'),
    ],
  });

  L({
    id: 'a2-acabar-volver', niveau: 'A2', emoji: '🔁', es: 'Acabar de, volver a, empezar a, dejar de',
    titre: T('Venir de, recommencer, arrêter de', 'To have just, to do again, to stop'),
    resume: T('Quatre tournures très courantes pour le début, la suite et la fin.', 'Four very common structures for start, repetition and end.'),
    sections: [
      { h: T('Le tableau à retenir', 'The table to remember'),
        tab: { tete: ['Español', 'Français', 'English'], lignes: [['<b>empezar a</b> + inf.', 'commencer à', 'to start'], ['<b>volver a</b> + inf.', 'faire de nouveau', 'to do again'], ['<b>seguir</b> + gérondif', 'continuer à', 'to keep on'], ['<b>dejar de</b> + inf.', 'arrêter de', 'to stop'], ['<b>acabar de</b> + inf.', 'venir de', 'to have just']] },
        ex: [E('Acabo de llegar.', 'Je viens d’arriver.', 'I’ve just arrived.'), E('Vuelvo a empezar.', 'Je recommence.', 'I’m starting again.')] },
      { h: T('Seguir + gérondif', 'Seguir + gerund'),
        p: T('<b>Seguir</b> ne prend jamais l’infinitif : <b>sigo trabajando</b>. Pour la négation : <b>seguir sin</b> + infinitif.', '<b>Seguir</b> never takes an infinitive: <b>sigo trabajando</b>. Negative: <b>seguir sin</b> + infinitive.'),
        ex: [E('Sigue lloviendo.', 'Il continue de pleuvoir.', 'It’s still raining.'), E('Sigo sin entender.', 'Je ne comprends toujours pas.', 'I still don’t understand.')] },
      { h: T('Au passé', 'In the past'),
        ex: [E('Empezó a gritar.', 'Il s’est mis à crier.', 'He started shouting.'), E('Dejé de fumar hace un año.', 'J’ai arrêté de fumer il y a un an.', 'I stopped smoking a year ago.'), E('Acababa de salir cuando llamaste.', 'Je venais de sortir quand tu as appelé.', 'I had just gone out when you called.')],
        piege: T('« Venir de faire » ne se dit pas <i>venir de</i> : <b>vengo de Madrid</b> indique seulement un lieu.', '<b>Vengo de Madrid</b> only indicates a place; “to have just done” is <b>acabar de</b>.') },
    ],
    quiz: [
      Q('« Je viens de manger. »', '“I’ve just eaten.”', ['Vengo de comer.', 'Acabo de comer.', 'Acabo comer.'], 1, 'Acabar de + infinitif.', 'Acabar de + infinitive.'),
      Q('« Il a rappelé. »', '“He called again.”', ['Volvió a llamar.', 'Volvió llamar.', 'Dejó de llamar.'], 0, 'Volver a = de nouveau.', 'Volver a = again.'),
      Q('Sigo ___ en el banco.', 'Sigo ___ en el banco.', ['trabajar', 'a trabajar', 'trabajando'], 2, 'Seguir + gérondif.', 'Seguir + gerund.'),
      Q('« Arrête de crier ! »', '“Stop shouting!”', ['¡Deja gritar!', '¡Deja de gritar!', '¡Deja gritando!'], 1, 'Dejar de + infinitif.', 'Dejar de + infinitive.'),
      Q('Empieza ___ llover.', 'Empieza ___ llover.', ['a', 'de', 'por'], 0, 'Empezar a.', 'Empezar a.'),
    ],
  });

  L({
    id: 'a2-posesivos-tonicos', niveau: 'A2', emoji: '🔑', es: 'Mío, tuyo, suyo…',
    titre: T('Le mien, le tien, un ami à moi', 'Mine, yours, a friend of mine'),
    resume: T('Les possessifs forts, seuls ou après le nom.', 'Stressed possessives, alone or after the noun.'),
    sections: [
      { h: T('Les formes', 'The forms'),
        p: T('Ils s’accordent avec l’<b>objet possédé</b>, en genre et en nombre.', 'They agree with the <b>thing owned</b>, in gender and number.'),
        tab: { tete: ['', 'Masc.', 'Fém.', 'Pluriel'], lignes: [['yo', 'mío', 'mía', 'míos, mías'], ['tú', 'tuyo', 'tuya', 'tuyos, tuyas'], ['él, ella, usted, ellos', 'suyo', 'suya', 'suyos, suyas'], ['nosotros/as', 'nuestro', 'nuestra', 'nuestros, nuestras'], ['vosotros/as', 'vuestro', 'vuestra', 'vuestros, vuestras']] } },
      { h: T('Avec ou sans article ?', 'With or without the article?'),
        p: T('<b>Es mío</b> dit à qui c’est. <b>El mío</b> distingue le mien d’un autre.', '<b>Es mío</b> says who it belongs to. <b>El mío</b> picks mine out from others.'),
        ex: [E('Esta maleta es mía.', 'Cette valise est à moi.', 'This suitcase is mine.'), E('Tu móvil es nuevo; el mío es viejo.', 'Ton portable est neuf ; le mien est vieux.', 'Your phone is new; mine is old.')] },
      { h: T('Après le nom', 'After the noun'),
        ex: [E('Es un amigo mío.', 'C’est un ami à moi.', 'He’s a friend of mine.'), E('Una prima suya vive en Quito.', 'Une cousine à lui habite à Quito.', 'A cousin of his lives in Quito.'), E('¡Dios mío!', 'Mon Dieu !', 'My goodness!')],
        astuce: T('<b>Suyo</b> est ambigu : pour préciser, on dit <b>de él, de ella, de usted</b>.', '<b>Suyo</b> is ambiguous: to be clear, say <b>de él, de ella, de usted</b>.'),
        piege: T('Devant le nom, on garde la forme courte : <b>mi amigo</b>, jamais <i>mío amigo</i>.', 'Before the noun keep the short form: <b>mi amigo</b>, never <i>mío amigo</i>.') },
    ],
    quiz: [
      Q('« C’est un ami à moi. »', '“He’s a friend of mine.”', ['Es un amigo mi.', 'Es un amigo mío.', 'Es un mío amigo.'], 1, 'Après le nom : mío.', 'After the noun: mío.'),
      Q('Estas llaves son ___ (tú).', 'Estas llaves son ___ (tú).', ['tuyas', 'tuyos', 'tus'], 0, 'Las llaves : féminin pluriel.', 'Las llaves: feminine plural.'),
      Q('Mi casa es pequeña; ___ es grande (vosotros).', 'Mi casa es pequeña; ___ es grande (vosotros).', ['la vuestra', 'vuestra', 'el vuestro'], 0, 'On distingue : article + possessif.', 'Contrast: article + possessive.'),
      Q('« À qui est ce manteau ? »', '“Whose coat is this?”', ['¿Quién es este abrigo?', '¿De quién es este abrigo?', '¿Cuyo es este abrigo?'], 1, '¿De quién es…?', '¿De quién es…?'),
      Q('« le sien (el coche de Ana) »', '“hers (el coche de Ana)”', ['la suya', 'el suyo', 'su'], 1, 'On accorde avec coche, pas avec Ana.', 'Agree with coche, not Ana.'),
    ],
  });

  // ============================== B1 ==============================
  L({
    id: 'b1-ojala', niveau: 'B1', emoji: '🌠', es: 'Ojalá y ¡que…!',
    titre: T('Souhaiter : ojalá, ¡que te vaya bien!', 'Wishing: ojalá, ¡que te vaya bien!'),
    resume: T('Exprimer un souhait réel, improbable ou perdu.', 'Express a possible, unlikely or lost wish.'),
    sections: [
      { h: T('Que + subjonctif : les formules toutes faites', 'Que + subjunctive: set phrases'),
        p: T('Pour souhaiter quelque chose à quelqu’un, on dit <b>¡Que…!</b> + subjonctif présent.', 'To wish someone something, use <b>¡Que…!</b> + present subjunctive.'),
        tab: { tete: ['Situation', 'Español', 'Français / English'], lignes: [['repas / meal', '¡Que aproveche!', 'Bon appétit ! / Enjoy!'], ['maladie / illness', '¡Que te mejores!', 'Remets-toi ! / Get well!'], ['voyage / trip', '¡Que tengas buen viaje!', 'Bon voyage ! / Have a good trip!'], ['nuit / night', '¡Que descanses!', 'Repose-toi ! / Sleep well!'], ['anniversaire / birthday', '¡Que cumplas muchos más!', 'Longue vie ! / Many happy returns!']] } },
      { h: T('Ojalá : trois degrés', 'Ojalá: three degrees'),
        tab: { tete: ['Temps', 'Sens', 'Ejemplo'], lignes: [['subj. présent', 'possible', 'Ojalá <b>haga</b> sol mañana.'], ['subj. imparfait', 'improbable', 'Ojalá <b>tuviera</b> más tiempo.'], ['subj. plus-que-parfait', 'trop tard', 'Ojalá <b>hubiera estudiado</b>.']] },
        ex: [E('Ojalá venga Ana.', 'Pourvu qu’Ana vienne.', 'I hope Ana comes.'), E('Ojalá pudiera ir contigo.', 'Si seulement je pouvais y aller avec toi.', 'If only I could go with you.')],
        culture: T('<b>Ojalá</b> vient de l’arabe andalou <i>law šá lláh</i>, « si Dieu veut ».', '<b>Ojalá</b> comes from Andalusi Arabic <i>law šá lláh</i>, “if God wills”.') },
      { h: T('Un ou deux sujets ?', 'One subject or two?'),
        p: T('Même sujet : infinitif (<b>espero aprobar</b>). Deux sujets : <b>que</b> + subjonctif (<b>espero que apruebes</b>).', 'Same subject: infinitive (<b>espero aprobar</b>). Two subjects: <b>que</b> + subjunctive (<b>espero que apruebes</b>).'),
        ex: [E('Quiero descansar.', 'Je veux me reposer.', 'I want to rest.'), E('Quiero que descanses.', 'Je veux que tu te reposes.', 'I want you to rest.')],
        piege: T('<b>Ojalá</b> n’est jamais suivi de l’indicatif : <i>ojalá viene</i> est une faute.', '<b>Ojalá</b> is never followed by the indicative: <i>ojalá viene</i> is wrong.') },
    ],
    quiz: [
      Q('À quelqu’un de malade :', 'To someone who is ill:', ['¡Que aproveche!', '¡Que te mejores!', '¡Que cumplas muchos más!'], 1, 'Mejorarse = se remettre.', 'Mejorarse = to get better.'),
      Q('Ojalá ___ sol mañana.', 'Ojalá ___ sol mañana.', ['hace', 'haga', 'hará'], 1, 'Ojalá + subjonctif.', 'Ojalá + subjunctive.'),
      Q('« Si seulement j’avais plus d’argent ! »', '“If only I had more money!”', ['Ojalá tenga más dinero.', 'Ojalá tuviera más dinero.', 'Ojalá tendría más dinero.'], 1, 'Souhait irréel : imparfait du subjonctif.', 'Unreal wish: imperfect subjunctive.'),
      Q('« J’espère réussir. »', '“I hope to pass.”', ['Espero que apruebo.', 'Espero aprobar.', 'Espero que aprobar.'], 1, 'Même sujet : infinitif.', 'Same subject: infinitive.'),
      Q('Regret sur le passé :', 'Regret about the past:', ['Ojalá no lo dijera nunca.', 'Ojalá no lo hubiera dicho.', 'Ojalá no lo diga.'], 1, 'Plus-que-parfait du subjonctif.', 'Pluperfect subjunctive.'),
    ],
  });

  L({
    id: 'b1-para-que', niveau: 'B1', emoji: '🧷', es: 'Para que, antes de que, sin que',
    titre: T('Pour que, avant que, sans que', 'So that, before, without'),
    resume: T('Infinitif ou subjonctif : tout dépend du sujet.', 'Infinitive or subjunctive: it all depends on the subject.'),
    sections: [
      { h: T('La règle du sujet', 'The subject rule'),
        p: T('Même sujet : <b>para, antes de, sin</b> + infinitif. Sujets différents : ajoute <b>que</b> et mets le <b>subjonctif</b>.', 'Same subject: <b>para, antes de, sin</b> + infinitive. Different subjects: add <b>que</b> and use the <b>subjunctive</b>.'),
        tab: { tete: ['Même sujet / Same', 'Deux sujets / Different'], lignes: [['Ahorro para <b>viajar</b>.', 'Ahorro para que <b>viajes</b>.'], ['Come antes de <b>salir</b>.', 'Come antes de que <b>salgamos</b>.'], ['Entró sin <b>hacer</b> ruido.', 'Entró sin que nadie lo <b>viera</b>.']] } },
      { h: T('Toujours le subjonctif', 'Always the subjunctive'),
        p: T('<b>Para que, antes de que, sin que, a menos que, con tal de que</b> : jamais d’indicatif.', '<b>Para que, antes de que, sin que, a menos que, con tal de que</b>: never the indicative.'),
        ex: [E('Te lo digo para que lo sepas.', 'Je te le dis pour que tu le saches.', 'I’m telling you so that you know.'), E('Vámonos antes de que llueva.', 'Partons avant qu’il pleuve.', 'Let’s go before it rains.'), E('No iré a menos que me acompañes.', 'Je n’irai pas à moins que tu m’accompagnes.', 'I won’t go unless you come with me.')] },
      { h: T('Au passé', 'In the past'),
        p: T('Si le verbe principal est au passé, on passe au <b>subjonctif imparfait</b>.', 'If the main verb is in the past, use the <b>imperfect subjunctive</b>.'),
        ex: [E('Me llamó para que fuera.', 'Il m’a appelé pour que je vienne.', 'He called me so that I would go.')],
        piege: T('<b>Para qué</b> (avec accent) = « dans quel but ? » : <i>¿Para qué sirve?</i>', '<b>Para qué</b> (with accent) = “what for?”: <i>¿Para qué sirve?</i>'),
        astuce: T('Avec <b>porque</b>, on énonce un fait : indicatif. Avec <b>para que</b>, un but : subjonctif.', '<b>Porque</b> states a fact: indicative. <b>Para que</b> states a purpose: subjunctive.') },
    ],
    quiz: [
      Q('Abro la ventana para que ___ aire.', 'Abro la ventana para que ___ aire.', ['entra', 'entre', 'entrar'], 1, 'Para que + subjonctif.', 'Para que + subjunctive.'),
      Q('« avant de dormir »', '“before sleeping”', ['antes de dormir', 'antes que duerma', 'antes dormir'], 0, 'Même sujet : antes de + infinitif.', 'Same subject: antes de + infinitive.'),
      Q('Salió sin que nadie lo ___.', 'Salió sin que nadie lo ___.', ['vio', 've', 'viera'], 2, 'Passé : subjonctif imparfait.', 'Past: imperfect subjunctive.'),
      Q('« Je travaille pour vivre. »', '“I work to live.”', ['Trabajo para vivir.', 'Trabajo para que vivo.', 'Trabajo por que viva.'], 0, 'Même sujet : infinitif.', 'Same subject: infinitive.'),
      Q('¿___ sirve esta máquina?', '¿___ sirve esta máquina?', ['Para que', 'Para qué', 'Por qué'], 1, 'Question sur le but : para qué, avec accent.', 'Question about purpose: para qué, with accent.'),
    ],
  });

  L({
    id: 'b1-aunque', niveau: 'B1', emoji: '⚖️', es: 'Aunque, a pesar de, sin embargo',
    titre: T('Bien que, malgré, pourtant', 'Although, in spite of, however'),
    resume: T('Opposer deux idées, avec le bon mode.', 'Contrast two ideas, with the right mood.'),
    sections: [
      { h: T('Aunque : un mot, deux sens', 'Aunque: one word, two meanings'),
        tab: { tete: ['Mode', 'Sens', 'Ejemplo'], lignes: [['indicatif', 'bien que (fait nouveau) / although', 'Aunque <b>llueve</b>, salgo.'], ['subjonctif', 'même si (hypothèse) / even if', 'Aunque <b>llueva</b>, saldré.']] },
        p2: T('Le subjonctif sert aussi quand l’autre connaît déjà le fait et qu’on l’écarte : <i>aunque sea tu jefe…</i>', 'The subjunctive is also used when the listener already knows the fact and we brush it aside: <i>aunque sea tu jefe…</i>'),
        ex: [E('Aunque es caro, lo compro.', 'Bien que ce soit cher, je l’achète.', 'Although it’s expensive, I’m buying it.'), E('Aunque me lo pidas, no iré.', 'Même si tu me le demandes, je n’irai pas.', 'Even if you ask me, I won’t go.')],
        piege: T('Attention, francophones : <b>aunque</b> prend souvent l’indicatif, alors que « bien que » exige le subjonctif.', 'Note that <b>aunque</b> often takes the indicative, even though the grammar may look “doubtful”.') },
      { h: T('A pesar de', 'A pesar de'),
        p: T('<b>A pesar de</b> + nom ou infinitif ; <b>a pesar de que</b> + verbe conjugué.', '<b>A pesar de</b> + noun or infinitive; <b>a pesar de que</b> + conjugated verb.'),
        ex: [E('A pesar del frío, salimos.', 'Malgré le froid, nous sommes sortis.', 'In spite of the cold, we went out.'), E('A pesar de estar enfermo, trabaja.', 'Bien qu’il soit malade, il travaille.', 'Despite being ill, he works.')] },
      { h: T('Pero, sino, sin embargo', 'Pero, sino, sin embargo'),
        p: T('<b>Pero</b> ajoute une réserve. <b>Sino</b> corrige après une négation.', '<b>Pero</b> adds a reservation. <b>Sino</b> corrects after a negative.'),
        ex: [E('Es caro, pero bueno.', 'C’est cher, mais bon.', 'It’s expensive but good.'), E('No es caro, sino barato.', 'Ce n’est pas cher, mais bon marché.', 'It isn’t expensive but cheap.'), E('Estudió; sin embargo, suspendió.', 'Il a étudié ; pourtant, il a échoué.', 'He studied; however, he failed.')],
        astuce: T('Devant un verbe conjugué : <b>sino que</b>. <i>No lo compró, sino que lo robó.</i>', 'Before a conjugated verb: <b>sino que</b>. <i>No lo compró, sino que lo robó.</i>') },
    ],
    quiz: [
      Q('« Même s’il pleut demain, j’irai. »', '“Even if it rains tomorrow, I’ll go.”', ['Aunque llueve mañana, iré.', 'Aunque llueva mañana, iré.', 'Aunque lloverá mañana, iré.'], 1, 'Hypothèse : subjonctif.', 'Hypothesis: subjunctive.'),
      Q('No es rojo, ___ azul.', 'No es rojo, ___ azul.', ['pero', 'sino', 'sino que'], 1, 'Correction après no : sino.', 'Correction after no: sino.'),
      Q('« malgré la pluie »', '“in spite of the rain”', ['a pesar de la lluvia', 'a pesar la lluvia', 'aunque la lluvia'], 0, 'A pesar de + nom.', 'A pesar de + noun.'),
      Q('No salió, ___ se quedó en casa.', 'No salió, ___ se quedó en casa.', ['sino', 'sino que', 'pero que'], 1, 'Devant un verbe conjugué : sino que.', 'Before a conjugated verb: sino que.'),
      Q('« pourtant »', '“however”', ['sin embargo', 'por lo tanto', 'así que'], 0, 'Sin embargo marque l’opposition.', 'Sin embargo marks contrast.'),
    ],
  });

  L({
    id: 'b1-se-accidental', niveau: 'B1', emoji: '🙈', es: 'Se me ha caído',
    titre: T('« Se me ha caído » : ce n’est pas ma faute !', '“Se me ha caído”: it’s not my fault!'),
    resume: T('Raconter un accident ou un oubli sans s’accuser.', 'Tell about an accident or a lapse without blaming yourself.'),
    sections: [
      { h: T('La construction', 'The pattern'),
        p: T('<b>Se</b> + <b>me, te, le, nos, os, les</b> + verbe. Le verbe s’accorde avec la <b>chose</b>.', '<b>Se</b> + <b>me, te, le, nos, os, les</b> + verb. The verb agrees with the <b>thing</b>.'),
        tab: { tete: ['Neutre / Neutral', 'Accident'], lignes: [['He roto el vaso.', '<b>Se me ha</b> roto el vaso.'], ['Perdí las llaves.', '<b>Se me</b> perdier<b>on</b> las llaves.'], ['Olvidé tu cumpleaños.', '<b>Se me</b> olvidó tu cumpleaños.']] } },
      { h: T('Les verbes les plus courants', 'The most common verbs'),
        ex: [E('Se me han caído los platos.', 'J’ai fait tomber les assiettes.', 'I’ve dropped the plates.'), E('¿Se te ha olvidado el paraguas?', 'Tu as oublié le parapluie ?', 'Have you forgotten the umbrella?'), E('Se nos quemó la cena.', 'Notre dîner a brûlé.', 'Our dinner got burnt.'), E('Se le escapó el perro.', 'Son chien s’est échappé.', 'His dog got away.')],
        piege: T('L’ordre est fixe : <b>se me</b>, jamais <i>me se</i>.', 'The order is fixed: <b>se me</b>, never <i>me se</i>.') },
      { h: T('Avec une idée ou une émotion', 'With ideas and emotions'),
        ex: [E('Se me ha ocurrido una idea.', 'Il m’est venu une idée.', 'I’ve had an idea.'), E('Se me hace tarde.', 'Je me mets en retard.', 'I’m running late.'), E('Se me da bien el dibujo.', 'Je suis doué en dessin.', 'I’m good at drawing.')],
        astuce: T('Pour insister sur la personne : <b>A Juan se le cayó el café.</b>', 'To stress the person: <b>A Juan se le cayó el café.</b>') },
    ],
    quiz: [
      Q('Se me ___ las gafas.', 'Se me ___ las gafas.', ['cayó', 'cayeron', 'caí'], 1, 'Las gafas : pluriel.', 'Las gafas: plural.'),
      Q('« J’ai oublié ton nom. »', '“I forgot your name.”', ['Me se olvidó tu nombre.', 'Se me olvidó tu nombre.', 'Se olvidé tu nombre.'], 1, 'Se me + verbe.', 'Se me + verb.'),
      Q('A María se ___ rompió el móvil.', 'A María se ___ rompió el móvil.', ['la', 'le', 'lo'], 1, 'Pronom indirect : le.', 'Indirect pronoun: le.'),
      Q('« Il m’est venu une idée. »', '“I’ve had an idea.”', ['Se me ha ocurrido una idea.', 'He ocurrido una idea.', 'Me ha venido ocurrido.'], 0, 'Ocurrírsele algo a alguien.', 'Ocurrírsele algo a alguien.'),
      Q('Pourquoi dit-on « se me rompió » ?', 'Why say “se me rompió”?', ['Pour s’accuser', 'Pour montrer que c’est involontaire', 'Pour le futur'], 1, 'C’est le « se » de l’involontaire.', 'It’s the “accidental se”.'),
    ],
  });
})();
