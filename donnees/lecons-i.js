// =====================================================================
//  Leçons de grammaire supplémentaires (I), B2 → C1. Exercices : exercices-l.js.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const E = (es, fr, en) => ({ es, fr, en });
  const Q = (qfr, qen, choix, bon, efr, een) => ({ q: T(qfr, qen), choix, bon, expl: T(efr, een) });
  const L = (o) => (window.LECONS = (window.LECONS || []).concat(o));

  // ============================== B2 ==============================
  L({
    id: 'b2-reproches', niveau: 'B2', emoji: '↩️', es: 'Deberías haber…, tendrías que haber…',
    titre: T('Regretter et reprocher', 'Regrets and reproaches'),
    resume: T('J’aurais dû, tu aurais pu, si j’avais su.', 'I should have, you could have, had I known.'),
    sections: [
      { h: T('« J’aurais dû » : trois façons', '“I should have”: three ways'),
        tab: { tete: ['Español', 'Français', 'English'], lignes: [['<b>Debería haber</b> llamado.', 'J’aurais dû appeler.', 'I should have called.'], ['<b>Tendría que haber</b> llamado.', 'J’aurais dû appeler.', 'I should have called.'], ['<b>Podrías haber</b> llamado.', 'Tu aurais pu appeler.', 'You could have called.']] },
        ex: [E('Deberías habérmelo dicho.', 'Tu aurais dû me le dire.', 'You should have told me.'), E('No tendría que haber venido.', 'Je n’aurais pas dû venir.', 'I shouldn’t have come.')],
        piege: T('Le français met le conditionnel passé sur « devoir ». L’espagnol met le conditionnel simple, puis <b>haber + participe</b>.', 'Spanish puts the simple conditional first, then <b>haber + participle</b>.') },
      { h: T('L’infinitif de reproche', 'The infinitive of reproach'),
        p: T('À l’oral, <b>haber + participe</b> seul suffit : « il fallait… ».', 'In speech, <b>haber + participle</b> alone is enough: “you should have…”.'),
        ex: [E('—Tengo hambre. —¡Haber comido!', '— J’ai faim. — Il fallait manger !', '—I’m hungry. —You should have eaten!'), E('¡Haberlo dicho antes!', 'Il fallait le dire avant !', 'You should have said so before!')] },
      { h: T('« Si j’avais su » : de haber…', '“Had I known”: de haber…'),
        p: T('<b>De + haber + participe</b> remplace <b>si + plus-que-parfait du subjonctif</b>.', '<b>De + haber + participle</b> replaces <b>si + pluperfect subjunctive</b>.'),
        ex: [E('De haberlo sabido, no habría venido.', 'Si je l’avais su, je ne serais pas venu.', 'Had I known, I wouldn’t have come.')],
        astuce: T('Dans la langue familière, on entend <b>si lo llego a saber, no vengo</b> : présent à sens passé.', 'Colloquially you’ll hear <b>si lo llego a saber, no vengo</b>: present tense, past meaning.') },
    ],
    quiz: [
      Q('« Tu aurais dû étudier. »', '“You should have studied.”', ['Habrías debido estudiado.', 'Deberías haber estudiado.', 'Debes haber estudiar.'], 1, 'Conditionnel + haber + participe.', 'Conditional + haber + participle.'),
      Q('« Il fallait le dire ! »', '“You should have said so!”', ['¡Haberlo dicho!', '¡Lo haber dicho!', '¡Hay que lo decir!'], 0, 'Infinitif de reproche, pronom collé.', 'Infinitive of reproach, pronoun attached.'),
      Q('De ___ sabido, habría ido.', 'De ___ sabido, habría ido.', ['haberlo', 'lo haber', 'haya'], 0, 'De haberlo sabido = si lo hubiera sabido.', 'De haberlo sabido = si lo hubiera sabido.'),
      Q('« Podrías haberme avisado » exprime…', '“Podrías haberme avisado” expresses…', ['un ordre', 'un reproche', 'une certitude'], 1, 'Tu aurais pu… : reproche.', 'You could have…: a reproach.'),
      Q('« debe de haber salido » signifie…', '“debe de haber salido” means…', ['il aurait dû sortir', 'il a dû sortir (probablement)', 'il doit sortir'], 1, 'Deber de : supposition, à ne pas confondre avec le reproche.', 'Deber de: supposition, not reproach.'),
    ],
  });

  L({
    id: 'b2-concesivas', niveau: 'B2', emoji: '🪜', es: 'Por más que, por muy… que, aun + gerundio',
    titre: T('Avoir beau, si… soit-il', 'However much, no matter how'),
    resume: T('Concéder avec finesse, au-delà de aunque.', 'Concede with finesse, beyond aunque.'),
    sections: [
      { h: T('Por más / por mucho que', 'Por más / por mucho que'),
        tab: { tete: ['Structure', 'Ejemplo', 'Sens'], lignes: [['por más que + verbe', 'Por más que lo intento, no puedo.', 'J’ai beau essayer… / However hard I try…'], ['por mucho/a/os/as + nom + que', 'Por muchos amigos que tenga…', 'Quel que soit le nombre d’amis… / However many friends…'], ['por muy + adjectif + que', 'Por muy listo que sea…', 'Si malin soit-il… / However clever he is…']] },
        p2: T('Indicatif pour un fait constaté (<i>por más que lo intento</i>), subjonctif pour une hypothèse (<i>por más que lo intentes</i>). Avec <b>por muy</b>, le subjonctif domine.', 'Indicative for an observed fact (<i>por más que lo intento</i>), subjunctive for a hypothesis (<i>por más que lo intentes</i>). With <b>por muy</b>, the subjunctive prevails.') },
      { h: T('Redoubler le subjonctif', 'Doubling the subjunctive'),
        ex: [E('Pase lo que pase, estaré aquí.', 'Quoi qu’il arrive, je serai là.', 'Whatever happens, I’ll be here.'), E('Digan lo que digan, tiene razón.', 'Quoi qu’on dise, il a raison.', 'Whatever people say, he’s right.'), E('Quieras o no, vendrás.', 'Que tu le veuilles ou non, tu viendras.', 'Whether you want to or not, you’ll come.')],
        astuce: T('Le modèle : subjonctif + <b>lo que / donde / como / quien</b> + même subjonctif.', 'The model: subjunctive + <b>lo que / donde / como / quien</b> + same subjunctive.') },
      { h: T('Aun + gérondif, y eso que', 'Aun + gerund, y eso que'),
        ex: [E('Aun sabiéndolo, no dijo nada.', 'Tout en le sachant, il n’a rien dit.', 'Even though he knew, he said nothing.'), E('Está agotado, y eso que ha dormido.', 'Il est épuisé, et pourtant il a dormi.', 'He’s exhausted, and that’s after sleeping.')],
        piege: T('<b>Aun</b> sans accent = même ; <b>aún</b> avec accent = encore.', '<b>Aun</b> without accent = even; <b>aún</b> with accent = still.') },
    ],
    quiz: [
      Q('Por muy cansada que ___, siempre sonríe.', 'Por muy cansada que ___, siempre sonríe.', ['está', 'esté', 'estará'], 1, 'Por muy… que + subjonctif.', 'Por muy… que + subjunctive.'),
      Q('« Quoi qu’il en soit »', '“Be that as it may”', ['Sea como sea', 'Es como es', 'Sea que sea'], 0, 'Subjonctif redoublé.', 'Doubled subjunctive.'),
      Q('___ sabiendo la verdad, calló.', '___ sabiendo la verdad, calló.', ['Aún', 'Aun', 'Aunque'], 1, 'Aun (même) + gérondif, sans accent.', 'Aun (even) + gerund, no accent.'),
      Q('« J’ai beau étudier, j’oublie tout. »', '“However much I study, I forget everything.”', ['Por más que estudio, lo olvido todo.', 'Por muy que estudio, lo olvido todo.', 'Tengo bello estudiar.'], 0, 'Por más que + verbe.', 'Por más que + verb.'),
      Q('« y eso que » introduit…', '“y eso que” introduces…', ['une cause', 'une concession', 'un but'], 1, '= et pourtant.', '= even though.'),
    ],
  });

  L({
    id: 'b2-relativos-cuyo', niveau: 'B2', emoji: '🔗', es: 'El que, el cual, cuyo',
    titre: T('Dont, lequel, auquel', 'Whose, which, whom'),
    resume: T('Les relatifs après préposition et le fameux cuyo.', 'Relatives after prepositions, and the famous cuyo.'),
    sections: [
      { h: T('Préposition + el que / el cual', 'Preposition + el que / el cual'),
        p: T('L’article s’accorde avec le nom repris. <b>El cual</b> est plus soutenu et suit bien les prépositions longues.', 'The article agrees with the noun referred to. <b>El cual</b> is more formal and works well after long prepositions.'),
        ex: [E('La empresa para la que trabajo.', 'L’entreprise pour laquelle je travaille.', 'The company I work for.'), E('El motivo por el que vine.', 'La raison pour laquelle je suis venu.', 'The reason why I came.'), E('Una mesa alrededor de la cual cenamos.', 'Une table autour de laquelle nous avons dîné.', 'A table around which we dined.')],
        piege: T('Impossible de laisser la préposition à la fin comme en anglais : <i>la empresa que trabajo para</i> n’existe pas.', 'You can’t leave the preposition at the end as in English: <i>la empresa que trabajo para</i> does not exist.') },
      { h: T('Cuyo : « dont le, dont la »', 'Cuyo: “whose”'),
        p: T('<b>Cuyo, cuya, cuyos, cuyas</b> s’accordent avec ce qui <b>suit</b>, sans article.', '<b>Cuyo, cuya, cuyos, cuyas</b> agree with what <b>follows</b>, with no article.'),
        tab: { tete: ['Español', 'Français', 'English'], lignes: [['un autor <b>cuya</b> obra admiro', 'un auteur dont j’admire l’œuvre', 'an author whose work I admire'], ['una casa <b>cuyos</b> muros caen', 'une maison dont les murs tombent', 'a house whose walls are falling'], ['en <b>cuyo</b> caso', 'auquel cas', 'in which case']] } },
      { h: T('Traduire « dont »', 'Choosing the right relative'),
        p: T('« Dont » + possession = <b>cuyo</b>. « Dont » + verbe à préposition = <b>del que, con el que…</b>', 'Possession = <b>cuyo</b>. Verb with a preposition = <b>del que, con el que…</b>'),
        ex: [E('El libro del que te hablé.', 'Le livre dont je t’ai parlé.', 'The book I told you about.'), E('La forma en que lo dijo.', 'La façon dont il l’a dit.', 'The way he said it.')],
        astuce: T('<b>Lo que / lo cual</b> reprend une phrase entière : <i>Llegó tarde, lo cual me molestó.</i>', '<b>Lo que / lo cual</b> refers to a whole sentence: <i>Llegó tarde, lo cual me molestó.</i>') },
    ],
    quiz: [
      Q('Un país ___ capital es Lima.', 'Un país ___ capital es Lima.', ['cuyo', 'cuya', 'que su'], 1, 'Capital est féminin.', 'Capital is feminine.'),
      Q('« le film dont je te parle »', '“the film I’m telling you about”', ['la película cuya te hablo', 'la película de la que te hablo', 'la película que te hablo'], 1, 'Hablar de → de la que.', 'Hablar de → de la que.'),
      Q('La silla en ___ me senté.', 'La silla en ___ me senté.', ['la que', 'que la', 'cuya'], 0, 'En + la que.', 'En + la que.'),
      Q('No vino, ___ me sorprendió.', 'No vino, ___ me sorprendió.', ['el cual', 'lo cual', 'cuyo'], 1, 'On reprend toute la phrase : lo cual.', 'Refers to the whole sentence: lo cual.'),
      Q('« la façon dont »', '“the way in which”', ['la forma en que', 'la forma cuya', 'la forma dont'], 0, 'La forma en que.', 'La forma en que.'),
    ],
  });

  L({
    id: 'b2-consecutivas', niveau: 'B2', emoji: '📐', es: 'Tan… que, de ahí que, cuanto más…',
    titre: T('Tellement que, d’où, plus… plus', 'So… that, hence, the more… the more'),
    resume: T('Exprimer la conséquence et la proportion.', 'Express consequence and proportion.'),
    sections: [
      { h: T('Tan / tanto… que', 'Tan / tanto… que'),
        p: T('<b>Tan</b> + adjectif ou adverbe ; <b>tanto/a/os/as</b> + nom ; verbe + <b>tanto</b>.', '<b>Tan</b> + adjective or adverb; <b>tanto/a/os/as</b> + noun; verb + <b>tanto</b>.'),
        ex: [E('Estaba tan nervioso que no dormí.', 'J’étais si nerveux que je n’ai pas dormi.', 'I was so nervous that I didn’t sleep.'), E('Hay tanta gente que no se ve nada.', 'Il y a tant de monde qu’on ne voit rien.', 'There are so many people you can’t see a thing.'), E('Trabaja tanto que no lo veo nunca.', 'Il travaille tellement que je ne le vois jamais.', 'He works so much that I never see him.')] },
      { h: T('Les connecteurs de conséquence', 'Linkers of consequence'),
        tab: { tete: ['Connecteur', 'Mode', 'Registre'], lignes: [['así que, con lo cual', 'indicatif', 'courant / everyday'], ['por lo tanto, por consiguiente', 'indicatif', 'soutenu / formal'], ['<b>de ahí que</b>', '<b>subjonctif</b>', 'soutenu / formal']] },
        ex: [E('Llovía, así que nos quedamos.', 'Il pleuvait, alors nous sommes restés.', 'It was raining, so we stayed.'), E('Nadie avisó; de ahí que llegaran tarde.', 'Personne n’a prévenu ; d’où leur retard.', 'Nobody told them; hence their late arrival.')],
        piege: T('<b>De ahí que</b> est le seul connecteur de conséquence qui exige le subjonctif.', '<b>De ahí que</b> is the one consequence linker that requires the subjunctive.') },
      { h: T('Cuanto más…, más…', 'Cuanto más…, más…'),
        p: T('<b>Cuanto</b> s’accorde devant un nom : <b>cuanta más gente, cuantos más días</b>.', '<b>Cuanto</b> agrees before a noun: <b>cuanta más gente, cuantos más días</b>.'),
        ex: [E('Cuanto más leo, más aprendo.', 'Plus je lis, plus j’apprends.', 'The more I read, the more I learn.'), E('Cuanto antes, mejor.', 'Le plus tôt sera le mieux.', 'The sooner the better.')],
        astuce: T('Pour l’avenir, on met le subjonctif : <i>cuanto más <b>estudies</b>, mejor te irá</i>.', 'For the future use the subjunctive: <i>cuanto más <b>estudies</b>, mejor te irá</i>.') },
    ],
    quiz: [
      Q('Había ___ ruido que no te oí.', 'Había ___ ruido que no te oí.', ['tan', 'tanto', 'tanta'], 1, 'Ruido est masculin singulier.', 'Ruido is masculine singular.'),
      Q('Es ___ caro que no lo compro.', 'Es ___ caro que no lo compro.', ['tan', 'tanto', 'muy'], 0, 'Tan + adjectif.', 'Tan + adjective.'),
      Q('No había trenes; de ahí que ___ en coche.', 'No había trenes; de ahí que ___ en coche.', ['vinieron', 'vinieran', 'vendrán'], 1, 'De ahí que + subjonctif.', 'De ahí que + subjunctive.'),
      Q('« Plus tu dors, mieux tu te sens. »', '“The more you sleep, the better you feel.”', ['Más duermes, mejor te sientes.', 'Cuanto más duermes, mejor te sientes.', 'Tanto más duermes, mejor te sientes.'], 1, 'Cuanto más…, mejor…', 'Cuanto más…, mejor…'),
      Q('Cuant__ más personas, mejor.', 'Cuant__ más personas, mejor.', ['o', 'as', 'a'], 1, 'Personas : féminin pluriel.', 'Personas: feminine plural.'),
    ],
  });

  // ============================== C1 ==============================
  L({
    id: 'c1-adjetivo-posicion', niveau: 'C1', emoji: '🔀', es: 'La posición del adjetivo',
    titre: T('Grand homme ou homme grand ? La place de l’adjectif', 'A great man or a big man? Where adjectives go'),
    resume: T('La place de l’adjectif change le sens et le style.', 'Adjective position changes meaning and style.'),
    sections: [
      { h: T('Le principe', 'The principle'),
        p: T('<b>Après</b> le nom, l’adjectif <b>distingue</b> : <i>las casas viejas</i> (pas les neuves). <b>Avant</b>, il <b>qualifie</b> ce qu’on connaît déjà : <i>las viejas casas</i> du village.', '<b>After</b> the noun, the adjective <b>distinguishes</b>: <i>las casas viejas</i> (not the new ones). <b>Before</b>, it <b>characterises</b> something already known: <i>las viejas casas</i> of the village.'),
        ex: [E('Los cansados viajeros se sentaron.', 'Les voyageurs, fatigués, s’assirent (tous).', 'The weary travellers sat down (all of them).'), E('Los viajeros cansados se sentaron.', 'Les voyageurs fatigués s’assirent (pas les autres).', 'The tired travellers sat down (not the others).')] },
      { h: T('Le sens change', 'The meaning changes'),
        tab: { tete: ['Avant / Before', 'Après / After'], lignes: [['un <b>gran</b> hombre : illustre / great', 'un hombre <b>grande</b> : de haute taille / big'], ['un <b>pobre</b> hombre : malheureux / pitiable', 'un hombre <b>pobre</b> : sans argent / penniless'], ['mi <b>antiguo</b> jefe : ex- / former', 'un mueble <b>antiguo</b> : ancien / antique'], ['<b>cierta</b> noticia : une certaine / a certain', 'una noticia <b>cierta</b> : vraie / true'], ['un <b>simple</b> error : rien qu’une / a mere', 'un error <b>simple</b> : pas compliquée / uncomplicated'], ['un <b>único</b> libro : un seul / a single', 'un libro <b>único</b> : sans pareil / unique']] },
        piege: T('<b>Grande</b> devient <b>gran</b> devant un nom singulier, masculin ou féminin : <i>una gran idea</i>.', '<b>Grande</b> becomes <b>gran</b> before any singular noun, masculine or feminine: <i>una gran idea</i>.') },
      { h: T('L’effet de style', 'The stylistic effect'),
        p: T('L’adjectif antéposé donne un ton littéraire, affectif ou ironique : <i>la blanca nieve, tu dichosa puntualidad</i>.', 'A preposed adjective sounds literary, emotional or ironic: <i>la blanca nieve, tu dichosa puntualidad</i>.'),
        astuce: T('Nationalité, couleur objective, forme et adjectifs techniques restent après : <i>un médico chileno, energía solar</i>.', 'Nationality, factual colour, shape and technical adjectives stay after: <i>un médico chileno, energía solar</i>.') },
    ],
    quiz: [
      Q('« mon ancien professeur »', '“my former teacher”', ['mi profesor antiguo', 'mi antiguo profesor', 'mi profesor viejo'], 1, 'Avant le nom : ex-.', 'Before the noun: former.'),
      Q('« una gran mujer » désigne…', '“una gran mujer” is…', ['une femme de haute taille', 'une femme remarquable', 'une femme âgée'], 1, 'Gran + nom = remarquable.', 'Gran + noun = remarkable.'),
      Q('« de l’énergie solaire »', '“solar energy”', ['solar energía', 'energía solar', 'la solar energía'], 1, 'Adjectif technique : après.', 'Technical adjective: after.'),
      Q('« Los altos árboles del parque » : tous sont…', '“Los altos árboles del parque”: they are…', ['tous hauts', 'seulement les hauts', 'coupés'], 0, 'Antéposé : qualité de l’ensemble.', 'Preposed: a quality of them all.'),
      Q('« una información cierta »', '“una información cierta”', ['une certaine information', 'une information vraie', 'une information secrète'], 1, 'Après le nom : vraie.', 'After the noun: true.'),
    ],
  });

  L({
    id: 'c1-tiempos-narrativos', niveau: 'C1', emoji: '🎞️', es: 'Valores estilísticos de los tiempos',
    titre: T('Quand les temps trichent', 'When tenses cheat'),
    resume: T('Présent historique, imparfait de politesse, de rêve, de rupture…', 'Historic present, imperfect of politeness, dreams, closure…'),
    sections: [
      { h: T('Le présent hors du présent', 'The present outside the present'),
        tab: { tete: ['Valeur', 'Ejemplo'], lignes: [['historique / historic', 'En 1492 Colón <b>llega</b> a América.'], ['de rappel vif / vivid', 'Y entonces va y me <b>dice</b> que no.'], ['futur proche / near future', 'Mañana te <b>llamo</b>.'], ['presque arrivé / near miss', 'Casi me <b>caigo</b>.'], ['ordre / command', 'Tú te <b>callas</b> y <b>escuchas</b>.']] },
        piege: T('Avec <b>casi</b> et <b>por poco</b>, l’espagnol emploie le présent pour un fait passé : <i>por poco me mato</i>.', 'With <b>casi</b> and <b>por poco</b>, Spanish uses the present for a past event: <i>por poco me mato</i>.') },
      { h: T('Les masques de l’imparfait', 'The masks of the imperfect'),
        ex: [E('Quería pedirle un favor.', 'Je voulais vous demander un service (politesse).', 'I wanted to ask you a favour (politeness).'), E('Soñé que volaba sobre el mar.', 'J’ai rêvé que je volais au-dessus de la mer.', 'I dreamt I was flying over the sea.'), E('Yo era el rey y tú eras la espía.', 'On disait que j’étais le roi et toi l’espionne (jeu).', 'Let’s say I was the king and you were the spy (game).'), E('Al día siguiente moría en Lima.', 'Le lendemain, il mourait à Lima (rupture).', 'The next day he died in Lima (closure).')],
        astuce: T('L’imparfait de rupture clôt un récit journalistique ou historique : on attendrait <i>murió</i>.', 'The closing imperfect ends a journalistic or historical account: you’d expect <i>murió</i>.') },
      { h: T('Futur et conditionnel : prendre ses distances', 'Future and conditional: keeping a distance'),
        ex: [E('Será muy listo, pero no lo parece.', 'Il est peut-être malin, mais ça ne se voit pas.', 'He may be clever, but it doesn’t show.'), E('El ministro habría dimitido.', 'Le ministre aurait démissionné (rumeur).', 'The minister has reportedly resigned.')],
        culture: T('Le conditionnel de rumeur, courant dans la presse, est déconseillé par de nombreux livres de style, qui préfèrent <b>al parecer</b>.', 'The conditional of rumour, common in the press, is discouraged by many style guides, which prefer <b>al parecer</b>.') },
    ],
    quiz: [
      Q('« J’ai failli tomber. »', '“I almost fell.”', ['Casi me caigo.', 'Casi me caería.', 'Casi me caeré.'], 0, 'Casi + présent.', 'Casi + present.'),
      Q('« Será rico, pero viste fatal » exprime…', '“Será rico, pero viste fatal” expresses…', ['un futur', 'une concession', 'un ordre'], 1, 'Futur concessif : il est peut-être riche, mais…', 'Concessive future: he may be rich, but…'),
      Q('« Venía a preguntarle una cosa » est…', '“Venía a preguntarle una cosa” is…', ['un imparfait de politesse', 'un rêve', 'une rumeur'], 0, 'On atténue la demande.', 'It softens the request.'),
      Q('« El acusado habría huido » signifie…', '“El acusado habría huido” means…', ['Il a fui, c’est sûr', 'Il aurait fui, dit-on', 'Il fuira'], 1, 'Conditionnel de rumeur.', 'Conditional of rumour.'),
      Q('« Dos años después publicaba su obra maestra » :', '“Dos años después publicaba su obra maestra”:', ['habitude', 'imparfait de rupture', 'faute'], 1, 'Fait unique présenté avec solennité.', 'A single event given solemn weight.'),
    ],
  });

  L({
    id: 'c1-futuro-subjuntivo', niveau: 'C1', emoji: '📜', es: 'El futuro de subjuntivo',
    titre: T('« Sea cual fuere » : un temps fossile', '“Sea cual fuere”: a fossil tense'),
    resume: T('Reconnaître le futur du subjonctif dans les lois et les proverbes.', 'Recognise the future subjunctive in laws and proverbs.'),
    sections: [
      { h: T('Former ce qu’on ne dit plus', 'Forming what no one says any more'),
        p: T('On part du subjonctif imparfait en <b>-ra</b> et on remplace le <b>a</b> par un <b>e</b> : <i>hablara → hablare</i>.', 'Take the <b>-ra</b> imperfect subjunctive and swap <b>a</b> for <b>e</b>: <i>hablara → hablare</i>.'),
        tab: { tete: ['Infinitivo', 'Imperfecto', 'Futuro'], lignes: [['ser / ir', 'fuera', 'fuer<b>e</b>'], ['haber', 'hubiera', 'hubier<b>e</b>'], ['hacer', 'hiciera', 'hicier<b>e</b>'], ['ver', 'viera', 'vier<b>e</b>'], ['comer', 'comiera', 'comier<b>e</b>']] } },
      { h: T('Où le rencontre-t-on ?', 'Where do you meet it?'),
        ex: [E('El que matare a otro será castigado.', 'Celui qui tuera autrui sera puni.', 'Whoever kills another shall be punished.'), E('Adonde fueres, haz lo que vieres.', 'À Rome, fais comme les Romains.', 'When in Rome, do as the Romans do.'), E('Sea cual fuere el resultado…', 'Quel que soit le résultat…', 'Whatever the result may be…')],
        culture: T('Vivant au Siècle d’or, ce temps a survécu dans les codes et les contrats, puis dans une poignée de formules.', 'Alive in the Golden Age, this tense survived in legal codes and contracts, then in a handful of set phrases.') },
      { h: T('Le traduire en espagnol d’aujourd’hui', 'Putting it into today’s Spanish'),
        p: T('Après <b>si</b> : présent de l’indicatif (<i>si hubiere → si hay</i>). Après un relatif ou <b>cuando</b> : subjonctif présent (<i>quien dijere → quien diga</i>).', 'After <b>si</b>: present indicative (<i>si hubiere → si hay</i>). After a relative or <b>cuando</b>: present subjunctive (<i>quien dijere → quien diga</i>).'),
        ex: [E('Si no hubiere acuerdo… → Si no hay acuerdo…', 'S’il n’y a pas d’accord…', 'If there is no agreement…')],
        piege: T('Ne l’emploie pas dans une lettre ordinaire : l’effet serait comique. Il s’agit surtout de le <b>reconnaître</b>.', 'Don’t use it in an ordinary letter: it would sound comical. The point is to <b>recognise</b> it.') },
    ],
    quiz: [
      Q('Le futur du subjonctif de tener :', 'Future subjunctive of tener:', ['tuviere', 'tendrá', 'tenga'], 0, 'Tuviera → tuviere.', 'Tuviera → tuviere.'),
      Q('« Si lo hubiere » en espagnol moderne :', '“Si lo hubiere” in modern Spanish:', ['si lo hay', 'si lo habrá', 'si lo haya'], 0, 'Si + présent de l’indicatif.', 'Si + present indicative.'),
      Q('Où ce temps est-il encore courant ?', 'Where is it still common?', ['Dans les SMS', 'Dans les textes juridiques', 'Dans la presse sportive'], 1, 'Lois, contrats, proverbes.', 'Laws, contracts, proverbs.'),
      Q('Adonde ___, haz lo que vieres.', 'Adonde ___, haz lo que vieres.', ['vayas', 'fueres', 'irás'], 1, 'Le proverbe garde la forme ancienne.', 'The proverb keeps the old form.'),
      Q('« Quien incumpliere el contrato » →', '“Quien incumpliere el contrato” →', ['quien incumple', 'quien incumpla', 'quien incumplirá'], 1, 'Relatif : subjonctif présent.', 'Relative: present subjunctive.'),
    ],
  });

  L({
    id: 'c1-dequeismo', niveau: 'C1', emoji: '🧪', es: 'Dequeísmo y queísmo',
    titre: T('« Que » ou « de que » ? Le test infaillible', '“Que” or “de que”? The foolproof test'),
    resume: T('Éviter deux fautes que font aussi les natifs.', 'Avoid two mistakes native speakers make too.'),
    sections: [
      { h: T('Deux fautes opposées', 'Two opposite mistakes'),
        tab: { tete: ['Faute', 'Incorrecto', 'Correcto'], lignes: [['dequeísmo (de en trop / extra de)', '<i>Pienso de que viene.</i>', 'Pienso <b>que</b> viene.'], ['queísmo (de oublié / missing de)', '<i>Me alegro que vengas.</i>', 'Me alegro <b>de que</b> vengas.']] } },
      { h: T('Le test : remplacer par « eso »', 'The test: replace with “eso”'),
        p: T('Remplace la subordonnée par <b>eso</b>. Si le <b>de</b> reste, garde-le.', 'Replace the clause with <b>eso</b>. If <b>de</b> remains, keep it.'),
        ex: [E('Pienso eso. → Pienso que tienes razón.', 'Je pense cela. → Je pense que tu as raison.', 'I think that. → I think you’re right.'), E('Me alegro de eso. → Me alegro de que vengas.', 'Je me réjouis de cela. → Je suis content que tu viennes.', 'I’m glad about that. → I’m glad you’re coming.'), E('Insisto en eso. → Insisto en que vengas.', 'J’insiste là-dessus. → J’insiste pour que tu viennes.', 'I insist on that. → I insist that you come.')],
        astuce: T('Le test vaut pour toutes les prépositions : <b>confiar en que, aspirar a que, soñar con que</b>.', 'The test works for every preposition: <b>confiar en que, aspirar a que, soñar con que</b>.') },
      { h: T('À connaître par cœur', 'To know by heart'),
        tab: { tete: ['Avec / With de', 'Sans / Without de'], lignes: [['darse cuenta de que', 'pensar, creer, decir que'], ['estar seguro de que', 'es seguro que'], ['a pesar de que', 'es posible que'], ['no cabe duda de que', 'parece que'], ['el hecho de que', 'resulta que'], ['acordarse de que', 'recordar que']] },
        piege: T('<b>Informar, avisar, advertir, dudar</b> admettent souvent les deux : <i>informar (de) que</i>. L’Espagne préfère <b>de que</b>.', '<b>Informar, avisar, advertir, dudar</b> often allow both: <i>informar (de) que</i>. Spain prefers <b>de que</b>.') },
    ],
    quiz: [
      Q('Me di cuenta ___ no estaba.', 'Me di cuenta ___ no estaba.', ['que', 'de que', 'en que'], 1, 'Me di cuenta de eso.', 'Me di cuenta de eso.'),
      Q('Creo ___ va a nevar.', 'Creo ___ va a nevar.', ['de que', 'que', 'en que'], 1, 'Creo eso.', 'Creo eso.'),
      Q('Recuerdo ___ hacía frío.', 'Recuerdo ___ hacía frío.', ['que', 'de que', 'a que'], 0, 'Recordar algo ; acordarse de algo.', 'Recordar algo; acordarse de algo.'),
      Q('Confío ___ llegarán a tiempo.', 'Confío ___ llegarán a tiempo.', ['de que', 'que', 'en que'], 2, 'Confiar en.', 'Confiar en.'),
      Q('« Me dijo de que vendría » est…', '“Me dijo de que vendría” is…', ['correct', 'du dequeísmo', 'du queísmo'], 1, 'Decir algo : pas de de.', 'Decir algo: no de.'),
    ],
  });
})();
