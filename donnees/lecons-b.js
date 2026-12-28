// =====================================================================
//  Leçons B1 et B2.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const E = (es, fr, en) => ({ es, fr, en });
  const Q = (qfr, qen, choix, bon, efr, een) => ({ q: T(qfr, qen), choix, bon, expl: T(efr, een) });
  const L = (o) => (window.LECONS = (window.LECONS || []).concat(o));

  // ============================== B1 ==============================
  L({
    id: 'b1-perfecto', niveau: 'B1', emoji: '🗓️', es: 'Pretérito perfecto e indefinido',
    titre: T('Passé composé ou indefinido ?', 'Present perfect or preterite?'),
    resume: T('He comido ou comí ? Le choix dépend du moment… et du pays.', 'He comido or comí? It depends on the time frame… and the country.'),
    sections: [
      { h: T('Former le pretérito perfecto', 'Forming the present perfect'),
        p: T('<b>haber</b> au présent (he, has, ha, hemos, habéis, han) + <b>participe</b> invariable (-ado / -ido). Participes irréguliers : <i>hecho, dicho, visto, escrito, puesto, vuelto, abierto, roto, muerto, cubierto, descubierto, resuelto</i>.',
          '<b>haber</b> in the present (he, has, ha, hemos, habéis, han) + invariable <b>participle</b> (-ado / -ido). Irregular participles: <i>hecho, dicho, visto, escrito, puesto, vuelto, abierto, roto, muerto, cubierto, descubierto, resuelto</i>.'),
        piege: T('On ne sépare jamais haber et le participe, et les pronoms vont devant : <i>Ya <b>lo</b> he visto</i> (et non <s>he lo visto</s>). Pas d’auxiliaire « être » en espagnol : <i>He ido</i> = je suis allé.', 'Never split haber and the participle; pronouns go before: <i>Ya <b>lo</b> he visto</i>. There is no “be” auxiliary in Spanish: <i>He ido</i> = I have gone.') },
      { h: T('En Espagne : la période compte', 'In Spain: the time frame matters'),
        p: T('Le <b>perfecto</b> s’emploie pour une période <b>pas encore terminée</b> ou sans date : <i>hoy, esta mañana, este año, últimamente, ya, todavía no, nunca, alguna vez</i>. L’<b>indefinido</b> pour une période <b>terminée</b> : <i>ayer, el año pasado, en 2010</i>.',
          'The <b>present perfect</b> is used for a time frame <b>not yet over</b> or with no date: <i>hoy, esta mañana, este año, últimamente, ya, todavía no, nunca, alguna vez</i>. The <b>preterite</b> for a <b>finished</b> time frame: <i>ayer, el año pasado, en 2010</i>.'),
        ex: [E('Este año he viajado dos veces a Andalucía.', 'Cette année, je suis allé deux fois en Andalousie.', 'This year I have travelled to Andalusia twice.'),
          E('El año pasado viajé a Galicia.', 'L’année dernière, je suis allé en Galice.', 'Last year I travelled to Galicia.'),
          E('¿Alguna vez has probado el pulpo a la gallega? — No, nunca lo he probado.', 'As-tu déjà goûté le poulpe à la galicienne ? — Non, jamais.', 'Have you ever tried Galician-style octopus? — No, never.')] },
      { h: T('En Amérique latine : l’indefinido domine', 'In Latin America: the preterite dominates'),
        p: T('Au Mexique, en Argentine, en Colombie… on dit volontiers <i>Hoy comí con mi mamá</i> là où un Madrilène dirait <i>Hoy he comido con mi madre</i>. Le perfecto y existe mais sert surtout pour des actions qui se répètent jusqu’à maintenant : <i>Siempre he vivido aquí</i>.',
          'In Mexico, Argentina, Colombia… people happily say <i>Hoy comí con mi mamá</i> where someone from Madrid would say <i>Hoy he comido con mi madre</i>. The perfect exists but mostly for actions continuing up to now: <i>Siempre he vivido aquí</i>.'),
        culture: T('Les deux usages sont corrects. Choisis une variante et sois cohérent ; on te comprendra partout.', 'Both uses are correct. Pick one variety and stay consistent; you’ll be understood everywhere.') },
    ],
    quiz: [
      Q('(Espagne) Esta mañana ___ (desayunar) churros.', '(Spain) Esta mañana ___ (desayunar) churros.', ['desayuné', 'he desayunado'], 1, 'Période non terminée → perfecto en Espagne.', 'Unfinished time frame → perfect in Spain.'),
      Q('En 2015 ___ (vivir) en Chile.', 'En 2015 ___ (vivir) en Chile.', ['he vivido', 'viví'], 1, 'Date terminée → indefinido.', 'Finished date → preterite.'),
      Q('Participe de « escribir » :', 'Participle of “escribir”:', ['escribido', 'escrito'], 1, 'Irrégulier : escrito.', 'Irregular: escrito.'),
      Q('« Je ne l’ai pas encore vu » :', '“I haven’t seen it yet”:', ['Todavía no lo he visto', 'Todavía no he lo visto'], 0, 'Pronom devant haber.', 'Pronoun before haber.'),
      Q('(Mexique) Hoy ___ mucho.', '(Mexico) Hoy ___ mucho.', ['trabajé', 'trabajaba'], 0, 'En Amérique latine, l’indefinido est courant même avec hoy.', 'In Latin America the preterite is common even with hoy.'),
    ],
  });

  L({
    id: 'b1-subjuntivo', niveau: 'B1', emoji: '🌠', es: 'El presente de subjuntivo',
    titre: T('Le subjonctif présent : souhaits et sentiments', 'Present subjunctive: wishes and feelings'),
    resume: T('Former le subjonctif et l’employer après querer que, ojalá, es importante que, me alegra que…', 'Forming the subjunctive and using it after querer que, ojalá, es importante que, me alegra que…'),
    sections: [
      { h: T('Formation : les voyelles s’échangent', 'Formation: vowels swap'),
        p: T('On part du <b>« yo » du présent</b>, on enlève le -o, et on prend la voyelle « opposée » : les verbes en -ar prennent <b>e</b>, les verbes en -er/-ir prennent <b>a</b>. Ainsi <i>tengo → tenga</i>, <i>hago → haga</i>, <i>conozco → conozca</i>.',
          'Start from the <b>present “yo”</b>, drop the -o and take the “opposite” vowel: -ar verbs take <b>e</b>, -er/-ir verbs take <b>a</b>. So <i>tengo → tenga</i>, <i>hago → haga</i>, <i>conozco → conozca</i>.'),
        tab: { tete: ['', 'hablar', 'comer', 'vivir', 'tener'], lignes: [
          ['yo', 'hable', 'coma', 'viva', 'tenga'], ['tú', 'hables', 'comas', 'vivas', 'tengas'], ['él', 'hable', 'coma', 'viva', 'tenga'],
          ['nosotros', 'hablemos', 'comamos', 'vivamos', 'tengamos'], ['vosotros', 'habléis', 'comáis', 'viváis', 'tengáis'], ['ellos', 'hablen', 'coman', 'vivan', 'tengan'] ] },
        astuce: T('Six irréguliers à connaître par cœur : <b>ser → sea, ir → vaya, estar → esté, haber → haya, saber → sepa, dar → dé</b>.', 'Six to learn by heart: <b>ser → sea, ir → vaya, estar → esté, haber → haya, saber → sepa, dar → dé</b>.') },
      { h: T('Quand l’employer ? Deux sujets différents', 'When? Two different subjects'),
        p: T('Le subjonctif apparaît après <b>que</b> quand le verbe principal exprime un <b>souhait, une demande, un conseil, une émotion ou un jugement</b>, et que les deux sujets sont différents. Même sujet → infinitif : <i>Quiero viajar</i> / <i>Quiero que <b>viajes</b></i>.',
          'The subjunctive appears after <b>que</b> when the main verb expresses a <b>wish, request, advice, emotion or judgement</b> and the subjects differ. Same subject → infinitive: <i>Quiero viajar</i> / <i>Quiero que <b>viajes</b></i>.'),
        ex: [E('Mis padres quieren que estudie medicina.', 'Mes parents veulent que j’étudie la médecine.', 'My parents want me to study medicine.'),
          E('Me alegra que estés aquí.', 'Je suis content que tu sois là.', 'I’m glad you’re here.'),
          E('Es importante que bebas mucha agua en La Paz.', 'Il est important que tu boives beaucoup d’eau à La Paz.', 'It’s important to drink lots of water in La Paz.'),
          E('Te recomiendo que pruebes las arepas.', 'Je te recommande de goûter les arepas.', 'I recommend you try arepas.')] },
      { h: T('Ojalá et les vœux', 'Ojalá and wishes'),
        p: T('<b>Ojalá (que)</b> + subjonctif = « pourvu que », « j’espère que ». Le mot vient de l’arabe <i>law šā’ Allāh</i> (si Dieu le veut). Et pour souhaiter quelque chose à quelqu’un : <i>¡Que tengas un buen día! ¡Que te mejores! ¡Que aproveche!</i>',
          '<b>Ojalá (que)</b> + subjunctive = “I hope”, “if only”. The word comes from Arabic <i>law šā’ Allāh</i> (God willing). To wish someone something: <i>¡Que tengas un buen día! ¡Que te mejores! ¡Que aproveche!</i>'),
        culture: T('Près de 4 000 mots espagnols viennent de l’arabe, héritage de huit siècles d’Al-Ándalus : <i>aceite, azúcar, almohada, ajedrez, alcalde, naranja</i>…', 'Around 4,000 Spanish words come from Arabic, a legacy of eight centuries of Al-Andalus: <i>aceite, azúcar, almohada, ajedrez, alcalde, naranja</i>…') },
      { h: T('Cuando + subjonctif pour le futur', 'Cuando + subjunctive for the future'),
        p: T('Pour une action future, <b>cuando</b> est suivi du subjonctif (là où le français met un futur) : <i>Cuando <b>llegues</b>, llámame</i> (quand tu arriveras). Pour une habitude, on garde l’indicatif : <i>Cuando llego, siempre te llamo</i>.',
          'For a future action, <b>cuando</b> takes the subjunctive (English uses the present): <i>Cuando <b>llegues</b>, llámame</i> (when you arrive). For habits, keep the indicative: <i>Cuando llego, siempre te llamo</i>.'),
        piege: T('Jamais de futur après cuando : <s>cuando llegarás</s>.', 'Never the future after cuando: <s>cuando llegarás</s>.') },
    ],
    quiz: [
      Q('Quiero que tú ___ (venir) a mi fiesta.', 'Quiero que tú ___ (venir) a mi fiesta.', ['vienes', 'vengas', 'venir'], 1, 'Souhait + sujets différents → subjonctif.', 'Wish + different subjects → subjunctive.'),
      Q('Ojalá ___ (hacer) sol mañana.', 'Ojalá ___ (hacer) sol mañana.', ['hace', 'haga', 'hará'], 1, 'Ojalá + subjonctif.', 'Ojalá + subjunctive.'),
      Q('Cuando ___ (terminar), te llamo.', 'Cuando ___ (terminar), te llamo.', ['termino', 'terminaré', 'termine'], 2, 'Action future après cuando → subjonctif.', 'Future action after cuando → subjunctive.'),
      Q('Subjonctif de « ir », nosotros :', 'Subjunctive of “ir”, nosotros:', ['vayamos', 'iramos', 'vamos'], 0, 'ir → vaya.', 'ir → vaya.'),
      Q('Prefiero ___ en casa. (moi-même)', 'Prefiero ___ en casa. (myself)', ['que me quede', 'quedarme'], 1, 'Même sujet → infinitif.', 'Same subject → infinitive.'),
      Q('Es necesario que ellos ___ (saber) la verdad.', 'Es necesario que ellos ___ (saber) la verdad.', ['saben', 'sepan', 'saban'], 1, 'saber → sepa.', 'saber → sepa.'),
    ],
  });

  L({
    id: 'b1-pronombres', niveau: 'B1', emoji: '🎯', es: 'Pronombres de objeto directo e indirecto',
    titre: T('Pronoms compléments : lo, la, le, se lo', 'Object pronouns: lo, la, le, se lo'),
    resume: T('Remplacer les compléments, combiner deux pronoms et éviter les pièges du « se ».', 'Replacing objects, combining two pronouns and the “se” trap.'),
    sections: [
      { h: T('Les deux séries', 'The two sets'),
        tab: { tete: ['Personne', 'COD (direct)', 'COI (indirect)'], lignes: [
          ['yo', 'me', 'me'], ['tú', 'te', 'te'], ['él / ella / usted', 'lo / la', 'le'], ['nosotros', 'nos', 'nos'], ['vosotros', 'os', 'os'], ['ellos / ustedes', 'los / las', 'les'] ] },
        p: T('COD = la chose ou la personne qui subit l’action (<i>¿Compras <b>el pan</b>? — Sí, <b>lo</b> compro</i>). COI = à qui ? (<i><b>Le</b> escribo <b>a mi madre</b></i>). Le pronom se place avant le verbe conjugué, ou après un infinitif, un gérondif ou un impératif affirmatif.',
          'Direct object = what/whom the action affects (<i>¿Compras <b>el pan</b>? — Sí, <b>lo</b> compro</i>). Indirect = to whom? (<i><b>Le</b> escribo <b>a mi madre</b></i>). The pronoun goes before a conjugated verb, or after an infinitive, gerund or affirmative command.'),
        astuce: T('Avec une personne en COD, on ajoute <b>a</b> : <i>Veo <b>a</b> Juan</i> (a personnel). Et on double souvent le COI : <i><b>Le</b> di el libro <b>a Pedro</b></i>.', 'With a person as direct object, add <b>a</b>: <i>Veo <b>a</b> Juan</i> (personal a). The indirect object is often doubled: <i><b>Le</b> di el libro <b>a Pedro</b></i>.') },
      { h: T('Deux pronoms : COI avant COD', 'Two pronouns: indirect before direct'),
        p: T('Ordre : <b>COI + COD</b>. Et quand <i>le/les</i> rencontre <i>lo/la/los/las</i>, il devient <b>se</b> : <i>le lo → <b>se lo</b></i>.', 'Order: <b>indirect + direct</b>. When <i>le/les</i> meets <i>lo/la/los/las</i>, it becomes <b>se</b>: <i>le lo → <b>se lo</b></i>.'),
        ex: [E('¿Me prestas tu bici? — Sí, te la presto.', 'Tu me prêtes ton vélo ? — Oui, je te le prête.', 'Will you lend me your bike? — Yes, I’ll lend it to you.'),
          E('¿Le diste el regalo a Sofía? — Sí, se lo di ayer.', 'Tu as donné le cadeau à Sofía ? — Oui, je le lui ai donné hier.', 'Did you give Sofía the gift? — Yes, I gave it to her yesterday.'),
          E('Quiero explicártelo. / Te lo quiero explicar.', 'Je veux te l’expliquer.', 'I want to explain it to you.'),
          E('¡Dímelo! — No me lo digas.', 'Dis-le-moi ! — Ne me le dis pas.', 'Tell me! — Don’t tell me.')] },
      { h: T('Leísmo', 'Leísmo'),
        culture: T('Dans le centre et le nord de l’Espagne, on entend <i>le</i> pour un COD masculin de personne : <i>A Juan <b>le</b> vi ayer</i> (au lieu de <i>lo vi</i>). La Real Academia l’accepte pour une personne masculine au singulier. En Amérique latine on dit presque toujours <i>lo</i>.', 'In central and northern Spain you’ll hear <i>le</i> for a male person as direct object: <i>A Juan <b>le</b> vi ayer</i> (instead of <i>lo vi</i>). The Real Academia accepts it for a singular male person. Latin America almost always uses <i>lo</i>.') },
    ],
    quiz: [
      Q('¿Tienes las llaves? — Sí, ___ tengo.', '¿Tienes las llaves? — Sí, ___ tengo.', ['los', 'las', 'les'], 1, 'Las llaves : féminin pluriel → las.', 'Las llaves: feminine plural → las.'),
      Q('___ escribo a mis abuelos cada semana.', '___ escribo a mis abuelos cada semana.', ['Los', 'Les', 'Se'], 1, 'COI pluriel → les.', 'Plural indirect → les.'),
      Q('¿Le mandaste el correo a Luis? — Sí, ___ mandé.', '¿Le mandaste el correo a Luis? — Sí, ___ mandé.', ['le lo', 'se lo', 'lo le'], 1, 'le + lo → se lo.', 'le + lo → se lo.'),
      Q('« Explique-le-moi » (tú) :', '“Explain it to me” (tú):', ['Explícamelo', 'Me lo explica', 'Explicalome'], 0, 'Pronoms collés à l’impératif, COI avant COD, accent ajouté.', 'Pronouns attached in commands, indirect first, accent added.'),
      Q('Veo ___ mi vecina todos los días.', 'Veo ___ mi vecina todos los días.', ['—', 'a', 'la'], 1, 'a personnel devant une personne COD.', 'Personal a before a person.'),
    ],
  });

  L({
    id: 'b1-condicional', niveau: 'B1', emoji: '🤝', es: 'El condicional',
    titre: T('Le conditionnel : politesse, conseils, hypothèses', 'The conditional: politeness, advice, hypotheses'),
    resume: T('Former le conditionnel, demander poliment, conseiller (yo que tú…), imaginer.', 'Forming the conditional, asking politely, advising (yo que tú…), imagining.'),
    sections: [
      { h: T('Formation', 'Formation'),
        p: T('Comme le futur : <b>infinitif (ou radical irrégulier) + -ía, -ías, -ía, -íamos, -íais, -ían</b>. Mêmes irréguliers que le futur : <i>tendría, podría, haría, diría, saldría, vendría, pondría, querría, sabría, habría</i>.',
          'Like the future: <b>infinitive (or irregular stem) + -ía, -ías, -ía, -íamos, -íais, -ían</b>. Same irregulars as the future: <i>tendría, podría, haría, diría, saldría, vendría, pondría, querría, sabría, habría</i>.') },
      { h: T('Être poli', 'Being polite'),
        ex: [E('¿Podría traerme la cuenta, por favor?', 'Pourriez-vous m’apporter l’addition, s’il vous plaît ?', 'Could you bring me the bill, please?'),
          E('Me gustaría reservar una mesa para cuatro.', 'J’aimerais réserver une table pour quatre.', 'I’d like to book a table for four.'),
          E('¿Te importaría cerrar la ventana?', 'Ça te dérangerait de fermer la fenêtre ?', 'Would you mind closing the window?')] },
      { h: T('Conseiller', 'Giving advice'),
        p: T('<b>Yo que tú</b> / <b>Yo en tu lugar</b> + conditionnel ; <b>deberías</b> + infinitif ; <b>sería mejor</b> + infinitif.', '<b>Yo que tú</b> / <b>Yo en tu lugar</b> + conditional; <b>deberías</b> + infinitive; <b>sería mejor</b> + infinitive.'),
        ex: [E('Yo que tú, visitaría Valparaíso en primavera.', 'À ta place, je visiterais Valparaíso au printemps.', 'If I were you, I’d visit Valparaíso in spring.'),
          E('Deberías descansar un poco.', 'Tu devrais te reposer un peu.', 'You should rest a bit.')] },
      { h: T('Hypothèse sur le passé', 'Guessing about the past'),
        p: T('Comme le futur sert à supposer sur le présent, le conditionnel suppose sur le passé : <i>¿Por qué no vino Luis? — Estaría enfermo</i> (il devait être malade).', 'Just as the future guesses about the present, the conditional guesses about the past: <i>¿Por qué no vino Luis? — Estaría enfermo</i> (he was probably ill).'),
        culture: T('Au Mexique, on adoucit tout : <i>¿Me regala un cafecito?</i> (littéralement « vous m’offrez un petit café ? ») veut simplement dire « Je voudrais un café ». Les diminutifs en <b>-ito</b> rendent une demande plus aimable.', 'In Mexico everything is softened: <i>¿Me regala un cafecito?</i> (literally “will you gift me a little coffee?”) just means “I’d like a coffee”. Diminutives in <b>-ito</b> make requests friendlier.') },
    ],
    quiz: [
      Q('¿___ (poder) ayudarme?', '¿___ (poder) ayudarme?', ['Poderías', 'Podrías', 'Puedrías'], 1, 'Radical podr-.', 'Stem podr-.'),
      Q('Yo que tú, no ___ (decir) nada.', 'Yo que tú, no ___ (decir) nada.', ['deciría', 'diría', 'dijera'], 1, 'Radical dir-.', 'Stem dir-.'),
      Q('« J’aimerais un thé » :', '“I’d like a tea”:', ['Me gustaría un té', 'Me gustara un té', 'Me gusto un té'], 0, 'Conditionnel de politesse.', 'Polite conditional.'),
      Q('« Estaría cansada » peut vouloir dire :', '“Estaría cansada” can mean:', ['Elle devait être fatiguée / She was probably tired', 'Elle sera fatiguée'], 0, 'Hypothèse sur le passé.', 'Guess about the past.'),
      Q('Nosotros ___ (salir) antes.', 'Nosotros ___ (salir) antes.', ['saliríamos', 'saldríamos'], 1, 'Radical saldr-.', 'Stem saldr-.'),
    ],
  });

  L({
    id: 'b1-imperativo', niveau: 'B1', emoji: '📣', es: 'El imperativo',
    titre: T('L’impératif : ordres, conseils et instructions', 'The imperative: commands, advice and instructions'),
    resume: T('tú, usted, vosotros, ustedes ; affirmatif et négatif ; pronoms collés.', 'tú, usted, vosotros, ustedes; affirmative and negative; attached pronouns.'),
    sections: [
      { h: T('Affirmatif', 'Affirmative'),
        tab: { tete: ['', 'hablar', 'comer', 'escribir'], lignes: [
          ['tú', 'habla', 'come', 'escribe'], ['usted', 'hable', 'coma', 'escriba'], ['vosotros', 'hablad', 'comed', 'escribid'], ['ustedes', 'hablen', 'coman', 'escriban'] ] },
        p: T('Le <b>tú</b> = 3e personne du présent (<i>habla</i>). <b>Usted / ustedes</b> = subjonctif. <b>Vosotros</b> = infinitif avec <b>d</b> au lieu du r. Huit tú irréguliers : <b>di, haz, ve, pon, sal, sé, ten, ven</b>.',
          '<b>tú</b> = 3rd-person present (<i>habla</i>). <b>Usted / ustedes</b> = subjunctive. <b>Vosotros</b> = infinitive with <b>d</b> instead of r. Eight irregular tú forms: <b>di, haz, ve, pon, sal, sé, ten, ven</b>.') },
      { h: T('Négatif : toujours le subjonctif', 'Negative: always the subjunctive'),
        p: T('<b>No + subjonctif</b> pour toutes les personnes : <i>no hables, no hable, no habléis, no hablen</i>.', '<b>No + subjunctive</b> for every person: <i>no hables, no hable, no habléis, no hablen</i>.'),
        ex: [E('No toques eso, está caliente.', 'Ne touche pas à ça, c’est chaud.', 'Don’t touch that, it’s hot.'), E('No se preocupe, señora.', 'Ne vous inquiétez pas, madame.', 'Don’t worry, madam.')] },
      { h: T('Avec des pronoms', 'With pronouns'),
        p: T('À l’affirmatif, les pronoms se collent à la fin (et on ajoute souvent un accent pour garder la syllabe tonique) : <i>siéntate, dímelo, cómpralo</i>. Au négatif, ils restent devant : <i>no te sientes, no me lo digas</i>.',
          'In the affirmative, pronouns attach to the end (often adding an accent to keep the stress): <i>siéntate, dímelo, cómpralo</i>. In the negative, they stay in front: <i>no te sientes, no me lo digas</i>.'),
        ex: [E('Pásame la sal, por favor.', 'Passe-moi le sel, s’il te plaît.', 'Pass me the salt, please.'),
          E('Siga recto y gire a la izquierda.', 'Continuez tout droit et tournez à gauche.', 'Go straight on and turn left.')],
        culture: T('Dans les recettes et les modes d’emploi espagnols, on trouve souvent l’infinitif ou le « se » impersonnel au lieu de l’impératif : <i>Pelar las patatas</i>, <i>Se cortan las cebollas</i>.', 'Spanish recipes and instructions often use the infinitive or impersonal “se” instead of the imperative: <i>Pelar las patatas</i>, <i>Se cortan las cebollas</i>.') },
    ],
    quiz: [
      Q('(tú, hacer) ___ los deberes.', '(tú, hacer) ___ los deberes.', ['Hace', 'Haz', 'Haga'], 1, 'Irrégulier : haz.', 'Irregular: haz.'),
      Q('(tú, negativo, hablar) No ___ tan alto.', '(tú, negative, hablar) No ___ tan alto.', ['habla', 'hables', 'hablas'], 1, 'No + subjonctif.', 'No + subjunctive.'),
      Q('(usted, sentarse) ___, por favor.', '(usted, sentarse) ___, por favor.', ['Siéntese', 'Siéntate', 'Se siente'], 0, 'Usted : subjonctif + se collé.', 'Usted: subjunctive + attached se.'),
      Q('(vosotros, venir) ___ aquí.', '(vosotros, venir) ___ aquí.', ['Vened', 'Venid', 'Vengáis'], 1, 'venir → venid.', 'venir → venid.'),
      Q('« Ne me le dis pas » :', '“Don’t tell me”:', ['No dímelo', 'No me lo digas', 'No lo me digas'], 1, 'Négatif : pronoms devant, COI avant COD.', 'Negative: pronouns in front, indirect first.'),
    ],
  });

  L({
    id: 'b1-relato', niveau: 'B1', emoji: '📖', es: 'Contar una historia',
    titre: T('Raconter une histoire au passé', 'Telling a story in the past'),
    resume: T('Combiner indefinido, imparfait et plus-que-parfait avec des connecteurs de récit.', 'Combining preterite, imperfect and past perfect with narrative connectors.'),
    sections: [
      { h: T('Le plus-que-parfait', 'The past perfect'),
        p: T('<b>había, habías, había, habíamos, habíais, habían + participe</b>. Il exprime ce qui s’était passé <b>avant</b> le moment du récit.', '<b>había, habías, había, habíamos, habíais, habían + participle</b>. It expresses what had happened <b>before</b> the story’s moment.'),
        ex: [E('Cuando llegamos a la estación, el tren ya había salido.', 'Quand nous sommes arrivés à la gare, le train était déjà parti.', 'When we got to the station, the train had already left.'),
          E('Nunca había visto el mar antes de aquel viaje.', 'Je n’avais jamais vu la mer avant ce voyage.', 'I had never seen the sea before that trip.')] },
      { h: T('Les trois passés ensemble', 'All three past tenses together'),
        tab: { tete: ['Temps', 'Rôle', 'Exemple'], lignes: [
          ['Imperfecto', 'décor / background', 'Era una noche tranquila y llovía.'], ['Indefinido', 'événements / events', 'De repente, alguien llamó a la puerta.'],
          ['Pluscuamperfecto', 'avant le récit / earlier', 'Era mi vecino: había perdido sus llaves.'] ] } },
      { h: T('Connecteurs de récit', 'Narrative connectors'),
        p: T('<b>Début</b> : al principio, un día, hace años. <b>Suite</b> : luego, después, más tarde, entonces, al cabo de un rato. <b>Surprise</b> : de repente, de pronto, en ese momento. <b>Fin</b> : al final, finalmente, por fin.',
          '<b>Start</b>: al principio, un día, hace años. <b>Sequence</b>: luego, después, más tarde, entonces, al cabo de un rato. <b>Surprise</b>: de repente, de pronto, en ese momento. <b>End</b>: al final, finalmente, por fin.'),
        ex: [E('Un día, mientras paseaba por Granada, vi a una mujer que vendía abanicos. Me acerqué y, de repente, me di cuenta de que era mi profesora de flamenco: había dejado la danza hacía años.',
          'Un jour, alors que je me promenais dans Grenade, j’ai vu une femme qui vendait des éventails. Je me suis approché et, soudain, je me suis rendu compte que c’était ma professeure de flamenco : elle avait arrêté la danse des années auparavant.',
          'One day, while I was walking around Granada, I saw a woman selling fans. I went closer and suddenly realised she was my flamenco teacher: she had given up dancing years before.')],
        astuce: T('Relis ton récit en te demandant : « est-ce le décor, l’action ou ce qui s’était passé avant ? »', 'Reread your story asking: “is it setting, action, or what had happened before?”') },
    ],
    quiz: [
      Q('Cuando llegué, la película ya ___ (empezar).', 'Cuando llegué, la película ya ___ (empezar).', ['empezó', 'había empezado', 'empezaba'], 1, 'Antériorité → plus-que-parfait.', 'Earlier past → past perfect.'),
      Q('___ un día de sol y la playa estaba llena.', '___ un día de sol y la playa estaba llena.', ['Fue', 'Era'], 1, 'Décor → imparfait.', 'Setting → imperfect.'),
      Q('« Soudain » :', '“Suddenly”:', ['de repente', 'al final', 'mientras'], 0, 'De repente / de pronto.', 'De repente / de pronto.'),
      Q('Ellos ___ (volver) cuando los llamé.', 'Ellos ___ (volver) cuando los llamé.', ['ya habían vuelto', 'ya habían volvido'], 0, 'Participe irrégulier : vuelto.', 'Irregular participle: vuelto.'),
    ],
  });

  // ============================== B2 ==============================
  L({
    id: 'b2-subjuntivo-opinion', niveau: 'B2', emoji: '🤔', es: 'Subjuntivo: opinión, duda y relativas',
    titre: T('Subjonctif : opinion, doute et relatives', 'Subjunctive: opinion, doubt and relative clauses'),
    resume: T('Creo que + indicatif / No creo que + subjonctif ; busco a alguien que + subjonctif.', 'Creo que + indicative / No creo que + subjunctive; busco a alguien que + subjunctive.'),
    sections: [
      { h: T('Opinion affirmée ou niée', 'Opinion stated or denied'),
        p: T('Opinion affirmative → <b>indicatif</b> : <i>Creo que <b>tienes</b> razón. Pienso que <b>es</b> buena idea.</i> Opinion niée ou doute → <b>subjonctif</b> : <i>No creo que <b>tengas</b> razón. Dudo que <b>sea</b> verdad.</i>',
          'Positive opinion → <b>indicative</b>: <i>Creo que <b>tienes</b> razón.</i> Denied opinion or doubt → <b>subjunctive</b>: <i>No creo que <b>tengas</b> razón. Dudo que <b>sea</b> verdad.</i>'),
        tab: { tete: ['+ indicatif', '+ subjonctif'], lignes: [
          ['Creo / Pienso / Me parece que…', 'No creo / No pienso / No me parece que…'], ['Es verdad / Es cierto / Es evidente que…', 'No es verdad / No es cierto que…'],
          ['Estoy seguro de que…', 'Dudo que… / Es posible que… / Puede que…'], ['Está claro que…', 'Es probable que… / Quizás (+ ind. ou subj.)'] ] } },
      { h: T('Les relatives : connu ou inconnu ?', 'Relative clauses: known or unknown?'),
        p: T('Si l’antécédent <b>existe et est connu</b> → indicatif : <i>Tengo un amigo que <b>habla</b> quechua.</i> S’il est <b>hypothétique ou inexistant</b> → subjonctif : <i>Busco a alguien que <b>hable</b> quechua. No conozco a nadie que <b>viva</b> en Ushuaia.</i>',
          'If the antecedent <b>exists and is known</b> → indicative: <i>Tengo un amigo que <b>habla</b> quechua.</i> If it is <b>hypothetical or non-existent</b> → subjunctive: <i>Busco a alguien que <b>hable</b> quechua. No conozco a nadie que <b>viva</b> en Ushuaia.</i>'),
        ex: [E('Quiero un piso que tenga terraza.', 'Je veux un appartement qui ait une terrasse.', 'I want a flat that has a terrace.'),
          E('Vivo en un piso que tiene terraza.', 'J’habite un appartement qui a une terrasse.', 'I live in a flat that has a terrace.'),
          E('Haz lo que quieras.', 'Fais ce que tu veux.', 'Do whatever you want.')] },
      { h: T('Conjonctions de but et de concession', 'Conjunctions of purpose and concession'),
        p: T('Toujours subjonctif : <b>para que, antes de que, sin que, a no ser que, con tal de que, en caso de que</b>. <i>Te lo explico para que lo <b>entiendas</b>. Sal antes de que <b>llueva</b>.</i>',
          'Always subjunctive: <b>para que, antes de que, sin que, a no ser que, con tal de que, en caso de que</b>. <i>Te lo explico para que lo <b>entiendas</b>. Sal antes de que <b>llueva</b>.</i>'),
        piege: T('<i>Después de que</i> + passé prend l’indicatif dans la norme, mais pour un futur, le subjonctif : <i>Después de que <b>termines</b>, hablamos</i>.', '<i>Después de que</i> referring to a future event takes the subjunctive: <i>Después de que <b>termines</b>, hablamos</i>.') },
    ],
    quiz: [
      Q('No creo que ___ (ser) tan difícil.', 'No creo que ___ (ser) tan difícil.', ['es', 'sea', 'será'], 1, 'Opinion niée → subjonctif.', 'Denied opinion → subjunctive.'),
      Q('Creo que Marta ___ (venir) mañana.', 'Creo que Marta ___ (venir) mañana.', ['venga', 'vendrá'], 1, 'Opinion affirmée → indicatif.', 'Positive opinion → indicative.'),
      Q('Busco un hotel que ___ (estar) cerca de la playa.', 'Busco un hotel que ___ (estar) cerca de la playa.', ['está', 'esté'], 1, 'Antécédent hypothétique → subjonctif.', 'Hypothetical antecedent → subjunctive.'),
      Q('Tengo un vecino que ___ (tocar) el charango.', 'Tengo un vecino que ___ (tocar) el charango.', ['toca', 'toque'], 0, 'Antécédent réel → indicatif.', 'Real antecedent → indicative.'),
      Q('Te presto el libro para que lo ___ (leer).', 'Te presto el libro para que lo ___ (leer).', ['lees', 'leas', 'leer'], 1, 'Para que + subjonctif.', 'Para que + subjunctive.'),
    ],
  });

  L({
    id: 'b2-si', niveau: 'B2', emoji: '🔀', es: 'Oraciones condicionales',
    titre: T('Les phrases avec « si »', 'Conditional sentences with “si”'),
    resume: T('Réel, possible, irréel du passé : si + présent / imparfait du subjonctif / plus-que-parfait du subjonctif.', 'Real, possible, unreal past: si + present / imperfect subjunctive / past perfect subjunctive.'),
    sections: [
      { h: T('L’imparfait du subjonctif', 'The imperfect subjunctive'),
        p: T('On part de la 3e personne du pluriel de l’<b>indefinido</b>, on enlève <b>-ron</b> et on ajoute <b>-ra, -ras, -ra, -ramos, -rais, -ran</b> : <i>tuvieron → tuviera, fueron → fuera, hicieron → hiciera, pudieron → pudiera</i>. (Il existe une forme en <b>-se</b> : <i>tuviese</i>, plus littéraire.)',
          'Take the 3rd-person plural of the <b>preterite</b>, drop <b>-ron</b> and add <b>-ra, -ras, -ra, -ramos, -rais, -ran</b>: <i>tuvieron → tuviera, fueron → fuera, hicieron → hiciera, pudieron → pudiera</i>. (There is also a <b>-se</b> form: <i>tuviese</i>, more literary.)') },
      { h: T('Trois types', 'Three types'),
        tab: { tete: ['Type', 'Si +', 'Principale', 'Exemple'], lignes: [
          ['Réel / Real', 'présent', 'présent, futur, impératif', 'Si tengo tiempo, te llamo.'],
          ['Improbable / Unlikely', 'imparfait du subj.', 'conditionnel', 'Si tuviera dinero, viajaría a Patagonia.'],
          ['Irréel passé / Unreal past', 'plus-que-parfait du subj.', 'conditionnel passé', 'Si hubiera estudiado, habría aprobado.'] ] },
        piege: T('Jamais de futur ni de conditionnel après <i>si</i> : <s>si tendría</s>, <s>si tendré</s>. Les francophones disent « si j’avais » : en espagnol, c’est le <b>subjonctif</b> imparfait.', 'Never future or conditional after <i>si</i>: <s>si tendría</s>. Where English says “if I had”, Spanish uses the imperfect <b>subjunctive</b>.') },
      { h: T('Variantes', 'Variants'),
        p: T('Conditions mixtes : <i>Si me hubieras escuchado, ahora no estarías aquí.</i> Autres façons : <b>de + infinitif</b> (<i>De haberlo sabido, habría venido</i>), <b>como + subjonctif</b> pour une menace (<i>Como no vengas, me enfado</i>), <b>en caso de que</b>.',
          'Mixed conditions: <i>Si me hubieras escuchado, ahora no estarías aquí.</i> Other ways: <b>de + infinitive</b> (<i>De haberlo sabido, habría venido</i>), <b>como + subjunctive</b> for a threat (<i>Como no vengas, me enfado</i>), <b>en caso de que</b>.'),
        ex: [E('Si fuera presidenta, invertiría en educación.', 'Si j’étais présidente, j’investirais dans l’éducation.', 'If I were president, I’d invest in education.'),
          E('Si hubiéramos salido antes, no habríamos perdido el avión.', 'Si nous étions partis plus tôt, nous n’aurions pas raté l’avion.', 'If we had left earlier, we wouldn’t have missed the plane.')],
        culture: T('À l’oral, on entend souvent le plus-que-parfait du subjonctif dans les deux parties : <i>Si lo hubiera sabido, no hubiera venido</i>. C’est accepté.', 'In speech you often hear the past perfect subjunctive in both clauses: <i>Si lo hubiera sabido, no hubiera venido</i>. It’s accepted.') },
    ],
    quiz: [
      Q('Si ___ (tener) más tiempo, aprendería a tocar la guitarra.', 'Si ___ (tener) más tiempo, aprendería a tocar la guitarra.', ['tendría', 'tuviera', 'tengo'], 1, 'Improbable → si + imparfait du subjonctif.', 'Unlikely → si + imperfect subjunctive.'),
      Q('Si llueve, ___ en casa.', 'Si llueve, ___ en casa.', ['nos quedamos', 'nos quedaríamos'], 0, 'Réel → présent ou futur.', 'Real → present or future.'),
      Q('Si ___ (saber) la verdad, te lo habría dicho.', 'Si ___ (saber) la verdad, te lo habría dicho.', ['hubiera sabido', 'habría sabido', 'sabría'], 0, 'Irréel passé → plus-que-parfait du subjonctif.', 'Unreal past → past perfect subjunctive.'),
      Q('Imparfait du subjonctif de « ir », yo :', 'Imperfect subjunctive of “ir”, yo:', ['iera', 'fuera', 'yera'], 1, 'fueron → fuera.', 'fueron → fuera.'),
      Q('« De haberlo sabido… » signifie :', '“De haberlo sabido…” means:', ['Si je l’avais su… / Had I known…', 'Pour l’avoir su…'], 0, 'De + infinitif passé = condition irréelle.', 'De + perfect infinitive = unreal condition.'),
    ],
  });

  L({
    id: 'b2-estilo-indirecto', niveau: 'B2', emoji: '🗣️', es: 'El estilo indirecto',
    titre: T('Rapporter les paroles de quelqu’un', 'Reported speech'),
    resume: T('Dice que… / Dijo que… : concordance des temps, ordres et questions rapportés.', 'Dice que… / Dijo que…: tense shifts, reported commands and questions.'),
    sections: [
      { h: T('Verbe introducteur au présent', 'Reporting verb in the present'),
        p: T('Pas de changement de temps : <i>«Estoy cansada» → Dice que está cansada.</i> On adapte seulement les personnes, les possessifs et les mots de lieu (<i>aquí → allí</i>).',
          'No tense change: <i>«Estoy cansada» → Dice que está cansada.</i> Only adjust persons, possessives and place words (<i>aquí → allí</i>).') },
      { h: T('Verbe introducteur au passé : la concordance', 'Reporting verb in the past: tense shifts'),
        tab: { tete: ['Paroles', 'Rapporté (dijo que…)'], lignes: [
          ['presente: «Vivo en Cali»', 'imperfecto: vivía en Cali'], ['indefinido / perfecto: «Fui / He ido»', 'pluscuamperfecto: había ido'],
          ['futuro: «Iré»', 'condicional: iría'], ['imperativo: «¡Ven!»', 'imperfecto de subj.: que fuera'], ['presente de subj.: «Quiero que vengas»', 'imperfecto de subj.: quería que fuera'] ] },
        ex: [E('«Mañana te llamo» → Me dijo que me llamaría al día siguiente.', '« Je t’appelle demain » → Il m’a dit qu’il m’appellerait le lendemain.', '“I’ll call you tomorrow” → He said he would call me the next day.'),
          E('«¡Cierra la puerta!» → Me pidió que cerrara la puerta.', '« Ferme la porte ! » → Il m’a demandé de fermer la porte.', '“Close the door!” → She asked me to close the door.')] },
      { h: T('Questions rapportées', 'Reported questions'),
        p: T('Question fermée → <b>si</b> : <i>Me preguntó si tenía hambre.</i> Question ouverte → on garde le mot interrogatif avec accent : <i>Me preguntó dónde vivía.</i>',
          'Yes/no question → <b>si</b>: <i>Me preguntó si tenía hambre.</i> Open question → keep the question word with its accent: <i>Me preguntó dónde vivía.</i>'),
        astuce: T('Varie les verbes introducteurs : <i>comentar, explicar, contar, asegurar, reconocer, advertir, recomendar, pedir, aconsejar</i>.', 'Vary your reporting verbs: <i>comentar, explicar, contar, asegurar, reconocer, advertir, recomendar, pedir, aconsejar</i>.') },
    ],
    quiz: [
      Q('«Tengo frío» → Dijo que ___ frío.', '«Tengo frío» → Dijo que ___ frío.', ['tiene', 'tenía', 'tuvo'], 1, 'Présent → imparfait.', 'Present → imperfect.'),
      Q('«Volveré pronto» → Dijo que ___ pronto.', '«Volveré pronto» → Dijo que ___ pronto.', ['volverá', 'volvería', 'volviera'], 1, 'Futur → conditionnel.', 'Future → conditional.'),
      Q('«¡Habla más despacio!» → Me pidió que ___ más despacio.', '«¡Habla más despacio!» → Me pidió que ___ más despacio.', ['hablaba', 'hablara', 'hable'], 1, 'Ordre au passé → imparfait du subjonctif.', 'Past command → imperfect subjunctive.'),
      Q('«¿Estás bien?» → Me preguntó ___ estaba bien.', '«¿Estás bien?» → Me preguntó ___ estaba bien.', ['que', 'si', 'cómo'], 1, 'Question fermée → si.', 'Yes/no → si.'),
    ],
  });

  L({
    id: 'b2-pasiva', niveau: 'B2', emoji: '🏗️', es: 'La pasiva y el se impersonal',
    titre: T('La voix passive et le « se » impersonnel', 'The passive voice and impersonal “se”'),
    resume: T('Ser + participe, pasiva refleja (se venden pisos) et se impersonnel (se vive bien).', 'Ser + participle, pasiva refleja (se venden pisos) and impersonal se (se vive bien).'),
    sections: [
      { h: T('Passive avec ser', 'Passive with ser'),
        p: T('<b>ser + participe accordé (+ por + agent)</b>. Elle est surtout écrite (presse, histoire) : <i>La Alhambra fue construida por los nazaríes.</i>', '<b>ser + agreeing participle (+ por + agent)</b>. Mostly written (news, history): <i>La Alhambra fue construida por los nazaríes.</i>'),
        ex: [E('Machu Picchu fue redescubierto para el mundo en 1911.', 'Machu Picchu a été « redécouvert » pour le monde en 1911.', 'Machu Picchu was brought to world attention in 1911.')] },
      { h: T('La pasiva refleja : la plus courante', 'The pasiva refleja: the most common'),
        p: T('<b>se + verbe à la 3e personne</b>, accordé avec la chose : <i>Se vende piso</i> / <i>Se venden pisos</i>. <i>En Paraguay se hablan dos lenguas oficiales.</i>', '<b>se + 3rd-person verb</b>, agreeing with the thing: <i>Se vende piso</i> / <i>Se venden pisos</i>. <i>En Paraguay se hablan dos lenguas oficiales.</i>'),
        culture: T('Au Paraguay, le guaraní est langue officielle avec l’espagnol, et plus de 70 % de la population le parle. C’est l’un des rares cas en Amérique où une langue autochtone est majoritaire.', 'In Paraguay, Guaraní is official alongside Spanish, and over 70% of people speak it — one of the few places in the Americas where an Indigenous language is spoken by most.') },
      { h: T('Le se impersonnel', 'Impersonal se'),
        p: T('<b>se + verbe toujours au singulier</b>, sans sujet précis = « on » : <i>Aquí se vive bien. Se dice que… Se busca a los responsables</i> (avec <i>a</i> + personnes, le verbe reste au singulier).',
          '<b>se + always-singular verb</b>, no specific subject = “one / people”: <i>Aquí se vive bien. Se dice que… Se busca a los responsables</i> (with <i>a</i> + people, the verb stays singular).'),
        astuce: T('Autres façons de dire « on » : la 3e personne du pluriel (<i>Dicen que va a llover</i>), <b>uno</b> (<i>Uno nunca sabe</i>), la 2e personne générique (<i>Si estudias, apruebas</i>).', 'Other ways to say “people / you”: 3rd-person plural (<i>Dicen que va a llover</i>), <b>uno</b> (<i>Uno nunca sabe</i>), generic 2nd person (<i>Si estudias, apruebas</i>).') },
    ],
    quiz: [
      Q('___ alquilan habitaciones.', '___ alquilan habitaciones.', ['Se', 'Le', 'Lo'], 0, 'Pasiva refleja.', 'Pasiva refleja.'),
      Q('En Bolivia se ___ (hablar) muchas lenguas.', 'En Bolivia se ___ (hablar) muchas lenguas.', ['habla', 'hablan'], 1, 'Accord avec « muchas lenguas ».', 'Agrees with “muchas lenguas”.'),
      Q('El puente fue ___ en 1890.', 'El puente fue ___ en 1890.', ['construida', 'construido'], 1, 'Accord avec el puente.', 'Agrees with el puente.'),
      Q('Se ___ a dos camareros.', 'Se ___ a dos camareros.', ['busca', 'buscan'], 0, 'Se impersonnel + a personnes → singulier.', 'Impersonal se + a + people → singular.'),
    ],
  });

  L({
    id: 'b2-conectores', niveau: 'B2', emoji: '🧠', es: 'Conectores para argumentar',
    titre: T('Argumenter : connecteurs logiques', 'Arguing: logical connectors'),
    resume: T('Structurer un texte d’opinion : ordonner, ajouter, opposer, conclure.', 'Structuring an opinion text: ordering, adding, contrasting, concluding.'),
    sections: [
      { h: T('La boîte à outils', 'The toolbox'),
        tab: { tete: ['Fonction', 'Connecteurs'], lignes: [
          ['Ordonner / Order', 'en primer lugar, por un lado… por otro, para empezar, a continuación'], ['Ajouter / Add', 'además, asimismo, incluso, no solo… sino también'],
          ['Opposer / Contrast', 'sin embargo, no obstante, en cambio, mientras que, aunque'], ['Cause / Cause', 'ya que, puesto que, dado que, debido a'],
          ['Conséquence / Result', 'por lo tanto, así que, por consiguiente, de ahí que (+ subj.)'], ['Exemple / Example', 'por ejemplo, como, tal como, es el caso de'],
          ['Conclure / Conclude', 'en conclusión, en definitiva, en resumen, para terminar'] ] } },
      { h: T('Un paragraphe modèle', 'A model paragraph'),
        ex: [E('En primer lugar, el turismo genera empleo en muchas regiones. Sin embargo, también encarece la vivienda, ya que muchos pisos se convierten en alojamientos turísticos. Por lo tanto, es necesario regularlo. En definitiva, se trata de encontrar un equilibrio.',
          'Premièrement, le tourisme crée des emplois dans de nombreuses régions. Cependant, il fait aussi monter le prix du logement, puisque beaucoup d’appartements deviennent des locations touristiques. Il faut donc le réguler. En définitive, il s’agit de trouver un équilibre.',
          'First, tourism creates jobs in many regions. However, it also makes housing more expensive, since many flats become tourist rentals. Therefore it needs regulating. All in all, it’s about finding a balance.')],
        piege: T('<b>Sino</b> (mais plutôt) après une négation, pour corriger : <i>No es rojo, sino azul</i>. <b>Pero</b> pour une simple opposition : <i>Es caro, pero bueno</i>.', '<b>Sino</b> (but rather) after a negative, to correct: <i>No es rojo, sino azul</i>. <b>Pero</b> for simple contrast: <i>Es caro, pero bueno</i>.') },
      { h: T('Aunque : indicatif ou subjonctif', 'Aunque: indicative or subjunctive'),
        p: T('<b>Aunque + indicatif</b> = fait réel admis (<i>Aunque llueve, salgo</i> = il pleut, mais je sors). <b>Aunque + subjonctif</b> = hypothèse ou fait sans importance (<i>Aunque llueva, saldré</i> = même s’il pleut).', '<b>Aunque + indicative</b> = real fact (<i>Aunque llueve, salgo</i> = it is raining, but I’m going out). <b>Aunque + subjunctive</b> = hypothesis or irrelevant fact (<i>Aunque llueva, saldré</i> = even if it rains).') },
    ],
    quiz: [
      Q('No quiero té, ___ café.', 'No quiero té, ___ café.', ['pero', 'sino', 'sin embargo'], 1, 'Correction après négation → sino.', 'Correction after a negative → sino.'),
      Q('Connecteur de conséquence :', 'Connector of result:', ['puesto que', 'por lo tanto', 'aunque'], 1, 'Por lo tanto = donc.', 'Por lo tanto = therefore.'),
      Q('Aunque ___ (estar) cansado mañana, iré.', 'Aunque ___ (estar) cansado mañana, iré.', ['estoy', 'esté'], 1, 'Hypothèse future → subjonctif.', 'Future hypothesis → subjunctive.'),
      Q('« Ya que » exprime :', '“Ya que” expresses:', ['la cause / cause', 'la conséquence / result', 'l’opposition'], 0, 'Ya que = puisque.', 'Ya que = since.'),
    ],
  });

  L({
    id: 'b2-perifrasis', niveau: 'B2', emoji: '🔧', es: 'Perífrasis verbales',
    titre: T('Les périphrases verbales', 'Verbal periphrases'),
    resume: T('acabar de, volver a, dejar de, llevar + gérondif, seguir + gérondif, ponerse a…', 'acabar de, volver a, dejar de, llevar + gerund, seguir + gerund, ponerse a…'),
    sections: [
      { h: T('Avec infinitif', 'With infinitive'),
        tab: { tete: ['Périphrase', 'Sens', 'Exemple'], lignes: [
          ['acabar de + inf.', 'venir de / have just', 'Acabo de llegar a Montevideo.'], ['volver a + inf.', 're-… / again', 'Volví a ver la película.'],
          ['dejar de + inf.', 'arrêter de / stop', 'Dejé de fumar hace un año.'], ['ponerse a + inf.', 'se mettre à / start', 'Se puso a llorar.'],
          ['estar a punto de + inf.', 'être sur le point de / be about to', 'El tren está a punto de salir.'], ['tener que / hay que + inf.', 'devoir / il faut', 'Hay que reservar con tiempo.'] ] } },
      { h: T('Avec gérondif', 'With gerund'),
        tab: { tete: ['Périphrase', 'Sens', 'Exemple'], lignes: [
          ['llevar + durée + gér.', 'depuis / have been …ing', 'Llevo tres años estudiando español.'], ['seguir / continuar + gér.', 'continuer à / keep on', 'Sigue lloviendo.'],
          ['ir + gér.', 'progressivement / gradually', 'Voy entendiendo mejor.'], ['andar + gér.', 'passer son temps à (péjoratif)', 'Anda diciendo tonterías.'] ] },
        astuce: T('<b>Llevar + gérondif</b> est la façon la plus naturelle de dire « depuis » : <i>Llevo dos horas esperando</i> = j’attends depuis deux heures.', '<b>Llevar + gerund</b> is the most natural way to say “for (duration)”: <i>Llevo dos horas esperando</i> = I’ve been waiting for two hours.') },
      { h: T('Avec participe', 'With participle'),
        p: T('<b>tener + participe accordé</b> (résultat, insistance) : <i>Tengo escritas tres páginas.</i> <b>llevar + participe</b> : <i>Llevo leídos cinco libros este año.</i>', '<b>tener + agreeing participle</b> (result, emphasis): <i>Tengo escritas tres páginas.</i> <b>llevar + participle</b>: <i>Llevo leídos cinco libros este año.</i>') },
    ],
    quiz: [
      Q('« Je viens de manger » :', '“I have just eaten”:', ['Vengo de comer', 'Acabo de comer'], 1, 'Faux ami ! venir de = provenir de.', 'Acabar de = to have just.'),
      Q('Llevo cinco años ___ (vivir) en Quito.', 'Llevo cinco años ___ (vivir) en Quito.', ['vivir', 'viviendo', 'vivido'], 1, 'llevar + gérondif.', 'llevar + gerund.'),
      Q('« Il continue à pleuvoir » :', '“It’s still raining”:', ['Sigue lloviendo', 'Sigue a llover'], 0, 'seguir + gérondif.', 'seguir + gerund.'),
      Q('No ___ de llamarme. (arrête de)', 'No ___ de llamarme. (stop)', ['dejes', 'acabes', 'vuelvas'], 0, 'dejar de = arrêter de.', 'dejar de = stop.'),
      Q('« Volvió a perder las llaves » :', '“Volvió a perder las llaves”:', ['Il a encore perdu ses clés / He lost his keys again', 'Il est revenu perdre ses clés'], 0, 'volver a = de nouveau.', 'volver a = again.'),
    ],
  });
})();
