// =====================================================================
//  Exercices de fin de leçon — C1.
//  trou('… {réponse/autre} …', fr, en) · ordre(phrase, fr, en) · trad(fr, en, réponses…)
// =====================================================================
(function () {
  const X = window.EXOS = window.EXOS || {};
  const trou = (es, fr, en) => ({ t: 'trou', es, fr, en });
  const ordre = (es, fr, en) => ({ t: 'ordre', es, fr, en });
  const trad = (fr, en, ...rep) => ({ t: 'trad', src: { fr, en }, rep });

  X['c1-matices'] = [
    trou('Aunque {es} tarde, te llamo. (je sais qu’il est tard)', 'Bien qu’il soit tard (c’est un fait), je t’appelle.', 'Although it is late (a fact), I’m calling you.'),
    trou('Aunque {sea} tarde, llámame. (peu importe l’heure)', 'Même s’il est tard, appelle-moi.', 'Even if it’s late, call me.'),
    trou('El hecho de que no {haya} venido me preocupa.', 'Le fait qu’il ne soit pas venu m’inquiète.', 'The fact that he hasn’t come worries me.'),
    trou('Por mucho que {insistas}, no cambiaré de opinión.', 'Tu as beau insister, je ne changerai pas d’avis.', 'However much you insist, I won’t change my mind.'),
    trou('Comprendo que {estés} enfadado.', 'Je comprends que tu sois fâché.', 'I understand that you’re angry.'),
    trou('Quien {quiera} venir, que venga.', 'Que vienne qui veut.', 'Whoever wants to come, let them come.'),
    ordre('Digas lo que digas, iré a la fiesta.', 'Quoi que tu dises, j’irai à la fête.', 'Whatever you say, I’ll go to the party.'),
    ordre('Sea como sea, hay que terminarlo hoy.', 'Quoi qu’il en soit, il faut le terminer aujourd’hui.', 'Be that as it may, it must be finished today.'),
    trad('Que je sache, il n’est pas arrivé.', 'As far as I know, he hasn’t arrived.', 'Que yo sepa, no ha llegado.', 'Que yo sepa, no llegó.'),
    trad('Comme si de rien n’était.', 'As if nothing had happened.', 'Como si nada.', 'Como si no hubiera pasado nada.', 'Como si nada hubiera pasado.'),
  ];

  X['c1-variantes'] = [
    trou('En Argentina: «¿Vos {tenés} tiempo?»', 'En Argentine : « Tu as le temps ? »', 'In Argentina: “Do you have time?”'),
    trou('En Argentina: «¿De dónde {sos}?»', 'En Argentine : « D’où es-tu ? »', 'In Argentina: “Where are you from?”'),
    trou('En México, el coche se llama {carro}.', 'Au Mexique, la voiture s’appelle « carro ».', 'In Mexico, a car is called “carro”.'),
    trou('En España: «Vosotros {sois} muy amables».', 'En Espagne : « Vous êtes très aimables ».', 'In Spain: “You (all) are very kind”.'),
    trou('En América Latina: «Ustedes {son} muy amables».', 'En Amérique latine : « Vous êtes très aimables ».', 'In Latin America: “You (all) are very kind”.'),
    trou('En Chile, «la {plata}» es el dinero.', 'Au Chili, « la plata » c’est l’argent.', 'In Chile, “la plata” is money.'),
    ordre('Che, ¿querés tomar un mate?', 'Dis, tu veux boire un maté ?', 'Hey, do you want some mate?'),
    ordre('Ahorita te mando el mensaje.', 'Je t’envoie le message tout de suite.', 'I’ll send you the message right away.'),
    trad('Tu peux venir ? (voseo argentin)', 'Can you come? (Argentine voseo)', '¿Podés venir?', '¿Vos podés venir?'),
    trad('L’ordinateur (en Amérique latine)', 'The computer (in Latin America)', 'La computadora', 'El computador'),
  ];

  X['c1-modismos'] = [
    trou('Me tomaste el {pelo}: no era verdad.', 'Tu m’as fait marcher : ce n’était pas vrai.', 'You pulled my leg: it wasn’t true.'),
    trou('Este examen es pan {comido}.', 'Cet examen, c’est du gâteau.', 'This exam is a piece of cake.'),
    trou('Metí la {pata} en la reunión.', 'J’ai fait une gaffe à la réunion.', 'I put my foot in it at the meeting.'),
    trou('Ese coche cuesta un ojo de la {cara}.', 'Cette voiture coûte les yeux de la tête.', 'That car costs an arm and a leg.'),
    trou('Estoy como pez en el {agua}.', 'Je suis comme un poisson dans l’eau.', 'I’m in my element.'),
    trou('No tiene pelos en la {lengua}.', 'Il ne mâche pas ses mots.', 'He doesn’t mince his words.'),
    ordre('Dar en el clavo no es tan fácil.', 'Mettre dans le mille n’est pas si facile.', 'Hitting the nail on the head isn’t that easy.'),
    ordre('Hay que ponerse las pilas ya.', 'Il faut s’y mettre maintenant.', 'We need to get our act together now.'),
    trad('Il pleut des cordes.', 'It’s raining cats and dogs.', 'Llueve a cántaros.', 'Está lloviendo a cántaros.'),
    trad('Donne-moi un coup de main.', 'Give me a hand.', 'Échame una mano.', 'Dame una mano.'),
  ];

  X['c1-marcadores'] = [
    trou('{No} obstante, conviene recordar los riesgos.', 'Néanmoins, il convient de rappeler les risques.', 'Nevertheless, the risks should be borne in mind.'),
    trou('Por {consiguiente}, la medida fue retirada.', 'Par conséquent, la mesure a été retirée.', 'Consequently, the measure was withdrawn.'),
    trou('Es decir, {o} sea, que no vienes.', 'C’est-à-dire que tu ne viens pas.', 'In other words, you’re not coming.'),
    trou('Pues {nada}, nos vemos mañana.', 'Bon, eh bien, à demain.', 'Well then, see you tomorrow.'),
    trou('En {definitiva}, el proyecto es viable.', 'En définitive, le projet est viable.', 'Ultimately, the project is viable.'),
    trou('Cabe {destacar} que los datos son provisionales.', 'Il convient de souligner que les données sont provisoires.', 'It should be noted that the data are provisional.'),
    ordre('Ahora bien, el problema sigue sin resolverse.', 'Cela dit, le problème n’est toujours pas résolu.', 'That said, the problem remains unsolved.'),
    ordre('Dicho de otro modo, hay que empezar de cero.', 'Autrement dit, il faut repartir de zéro.', 'In other words, we have to start from scratch.'),
    trad('En ce qui concerne le budget, il n’y a pas de changement.', 'As regards the budget, there is no change.', 'En lo que respecta al presupuesto, no hay cambios.', 'En cuanto al presupuesto, no hay cambios.', 'En lo que se refiere al presupuesto, no hay cambios.'),
    trad('Inutile de dire que je suis d’accord.', 'Needless to say, I agree.', 'Huelga decir que estoy de acuerdo.', 'Ni que decir tiene que estoy de acuerdo.', 'Sobra decir que estoy de acuerdo.'),
  ];

  X['c1-falsos-amigos'] = [
    trou('Estoy {embarazada}: tendré un bebé en mayo. (enceinte)', 'Je suis enceinte : j’aurai un bébé en mai.', 'I’m pregnant: I’m having a baby in May.'),
    trou('Me da mucha {vergüenza} hablar en público. (gêne)', 'Ça me gêne beaucoup de parler en public.', 'I’m really embarrassed to speak in public.'),
    trou('Voy a {asistir} a la conferencia. (être présent)', 'Je vais assister à la conférence.', 'I’m going to attend the conference.'),
    trou('En {realidad} no lo sé. (« actualmente » = en ce moment)', 'En réalité, je ne sais pas.', 'Actually, I don’t know.'),
    trou('Tengo un {constipado}: estornudo sin parar. (rhume)', 'J’ai un rhume : j’éternue sans arrêt.', 'I have a cold: I can’t stop sneezing.'),
    trou('La {carpeta} está encima de la mesa. (le dossier, la chemise)', 'Le dossier est sur la table.', 'The folder is on the table.'),
    ordre('En realidad no quería molestarte.', 'En réalité, je ne voulais pas te déranger.', 'Actually, I didn’t want to bother you.'),
    ordre('Mi suegra es muy simpática.', 'Ma belle-mère est très sympathique.', 'My mother-in-law is very nice.'),
    trad('Le salaire de ce poste est bas.', 'The salary for this job is low.', 'El sueldo de este puesto es bajo.', 'El salario de este puesto es bajo.'),
    trad('Je suis un peu gêné.', 'I’m a bit embarrassed.', 'Estoy un poco avergonzado.', 'Me da un poco de vergüenza.', 'Estoy un poco avergonzada.'),
  ];
})();
