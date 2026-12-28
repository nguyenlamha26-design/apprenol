// =====================================================================
//  Exercices de fin de leçon — série 4 (B1 → C1) : 5 exercices de plus par leçon.
//  trou('… {réponse/autre} …', fr, en) · ordre(phrase, fr, en) · trad(fr, en, réponses…)
// =====================================================================
(function () {
  const X = window.EXOS = window.EXOS || {};
  const trou = (es, fr, en) => ({ t: 'trou', es, fr, en });
  const ordre = (es, fr, en) => ({ t: 'ordre', es, fr, en });
  const trad = (fr, en, ...rep) => ({ t: 'trad', src: { fr, en }, rep });
  const plus = (id, liste) => { X[id] = (X[id] || []).concat(liste); };

  // ------------------------------------------------------------------ B1
  plus('b1-perfecto', [
    trou('Este año {hemos viajado} mucho. (viajar)', 'Cette année, nous avons beaucoup voyagé.', 'This year we’ve travelled a lot.'),
    trou('¿{Has visto} mis gafas? (ver)', 'Tu as vu mes lunettes ?', 'Have you seen my glasses?'),
    trou('Todavía no {he terminado} el informe. (terminar)', 'Je n’ai pas encore fini le rapport.', 'I haven’t finished the report yet.'),
    trou('Esta mañana {he escrito} tres correos. (escribir)', 'Ce matin, j’ai écrit trois e-mails.', 'This morning I’ve written three emails.'),
    trad('Je ne suis jamais allé au Mexique.', 'I’ve never been to Mexico.', 'Nunca he ido a México.', 'Nunca he estado en México.'),
  ]);
  plus('b1-subjuntivo', [
    trou('Quiero que {vengas} a mi fiesta. (venir)', 'Je veux que tu viennes à ma fête.', 'I want you to come to my party.'),
    trou('Espero que {tengas} suerte. (tener)', 'J’espère que tu auras de la chance.', 'I hope you’re lucky.'),
    trou('Es importante que {lleguemos} pronto. (llegar)', 'Il est important que nous arrivions tôt.', 'It’s important that we arrive early.'),
    trou('Ojalá {haga} buen tiempo mañana. (hacer)', 'Pourvu qu’il fasse beau demain.', 'I hope the weather’s nice tomorrow.'),
    trad('Je te demande que tu m’écoutes.', 'I’m asking you to listen to me.', 'Te pido que me escuches.'),
  ]);
  plus('b1-pronombres', [
    trou('—¿Tienes el libro? —Sí, {lo} tengo.', '— Tu as le livre ? — Oui, je l’ai.', '—Do you have the book? —Yes, I have it.'),
    trou('—¿Le diste las llaves a Ana? —Sí, {se las} di.', '— Tu as donné les clés à Ana ? — Oui, je les lui ai données.', '—Did you give Ana the keys? —Yes, I gave them to her.'),
    trou('—¿Y las flores? —{Las} compro mañana.', '— Et les fleurs ? — Je les achète demain.', '—What about the flowers? —I’ll buy them tomorrow.'),
    ordre('Mi madre me lo regaló.', 'Ma mère me l’a offert.', 'My mother gave it to me.'),
    trad('Je te l’envoie demain.', 'I’ll send it to you tomorrow.', 'Te lo envío mañana.', 'Te lo mando mañana.'),
  ]);
  plus('b1-condicional', [
    trou('Me {gustaría} vivir en la costa. (gustar)', 'J’aimerais vivre sur la côte.', 'I’d like to live on the coast.'),
    trou('¿{Podrías} cerrar la ventana? (poder)', 'Pourrais-tu fermer la fenêtre ?', 'Could you close the window?'),
    trou('Yo en tu lugar no {diría} nada. (decir)', 'À ta place, je ne dirais rien.', 'If I were you, I wouldn’t say anything.'),
    trou('{Deberías} descansar más. (deber)', 'Tu devrais te reposer davantage.', 'You should rest more.'),
    trad('Nous voudrions une table pour quatre.', 'We’d like a table for four.', 'Querríamos una mesa para cuatro.', 'Quisiéramos una mesa para cuatro.'),
  ]);
  plus('b1-imperativo', [
    trou('{Abre} la ventana, por favor. (abrir, tú)', 'Ouvre la fenêtre, s’il te plaît.', 'Open the window, please.'),
    trou('No {toques} eso. (tocar, tú)', 'Ne touche pas à ça.', 'Don’t touch that.'),
    trou('{Siéntese}, por favor. (sentarse, usted)', 'Asseyez-vous, je vous en prie.', 'Please sit down.'),
    trou('{Dímelo} ahora. (decir, tú + lo)', 'Dis-le-moi maintenant.', 'Tell me now.'),
    trad('Ne t’inquiète pas.', 'Don’t worry.', 'No te preocupes.'),
  ]);
  plus('b1-relato', [
    trou('Era de noche y {llovía} mucho. (llover)', 'Il faisait nuit et il pleuvait beaucoup.', 'It was night-time and raining hard.'),
    trou('De repente, alguien {llamó} a la puerta. (llamar)', 'Soudain, quelqu’un a frappé à la porte.', 'Suddenly someone knocked at the door.'),
    trou('{Al final}, todo salió bien.', 'Finalement, tout s’est bien passé.', 'In the end, everything turned out fine.'),
    ordre('Mientras dormíamos, empezó la tormenta.', 'Pendant que nous dormions, l’orage a commencé.', 'While we were sleeping, the storm began.'),
    trad('Il était une fois un roi très riche.', 'Once upon a time there was a very rich king.', 'Había una vez un rey muy rico.', 'Érase una vez un rey muy rico.'),
  ]);
  plus('b1-relativos', [
    trou('La chica {que} vive arriba es médica.', 'La fille qui habite au-dessus est médecin.', 'The girl who lives upstairs is a doctor.'),
    trou('Es el pueblo {donde} nací.', 'C’est le village où je suis né.', 'It’s the village where I was born.'),
    trou('El amigo con {quien} viajé es chileno.', 'L’ami avec qui j’ai voyagé est chilien.', 'The friend I travelled with is Chilean.'),
    trou('No entiendo {lo que} dices.', 'Je ne comprends pas ce que tu dis.', 'I don’t understand what you’re saying.'),
    trad('Le livre que je lis est très bon.', 'The book I’m reading is very good.', 'El libro que leo es muy bueno.', 'El libro que estoy leyendo es muy bueno.'),
  ]);
  plus('b1-indefinidos', [
    trou('No hay {nadie} en casa.', 'Il n’y a personne à la maison.', 'There’s nobody at home.'),
    trou('¿Quieres {algo} de beber?', 'Tu veux quelque chose à boire ?', 'Do you want something to drink?'),
    trou('No tengo {ningún} problema.', 'Je n’ai aucun problème.', 'I don’t have any problem.'),
    trou('{Alguien} ha dejado la puerta abierta.', 'Quelqu’un a laissé la porte ouverte.', 'Someone has left the door open.'),
    trad('Je ne veux rien.', 'I don’t want anything.', 'No quiero nada.'),
  ]);
  plus('b1-cambio', [
    trou('Se {puso} rojo cuando lo vio. (ponerse)', 'Il est devenu rouge quand il l’a vu.', 'He went red when he saw it.'),
    trou('Con los años, se {volvió} muy tranquilo. (volverse)', 'Avec les années, il est devenu très calme.', 'Over the years he became very calm.'),
    trou('Mi prima se {hizo} médica. (hacerse)', 'Ma cousine est devenue médecin.', 'My cousin became a doctor.'),
    trou('Después de tanto trabajo, {llegó a ser} director.', 'Après tant de travail, il est devenu directeur.', 'After so much work, he became director.'),
    trad('Elle s’est mise en colère.', 'She got angry.', 'Se puso furiosa.', 'Se enfadó.'),
  ]);
  plus('b1-pluscuamperfecto', [
    trou('Cuando llegué, el tren ya {había salido}. (salir)', 'Quand je suis arrivé, le train était déjà parti.', 'When I arrived, the train had already left.'),
    trou('Nunca {había comido} algo tan rico. (comer)', 'Je n’avais jamais mangé quelque chose d’aussi bon.', 'I had never eaten anything so tasty.'),
    trou('Me dijo que {había perdido} el móvil. (perder)', 'Il m’a dit qu’il avait perdu son portable.', 'He told me he had lost his phone.'),
    ordre('Ya habíamos cenado cuando llamaste.', 'Nous avions déjà dîné quand tu as appelé.', 'We had already had dinner when you called.'),
    trad('Elle avait oublié les clés.', 'She had forgotten the keys.', 'Había olvidado las llaves.', 'Se le habían olvidado las llaves.'),
  ]);
  plus('b1-adjetivos-ser-estar', [
    trou('Mi hijo {es} muy listo: saca buenas notas.', 'Mon fils est très intelligent : il a de bonnes notes.', 'My son is very clever: he gets good marks.'),
    trou('¿{Estás} lista? Nos vamos ya.', 'Tu es prête ? On y va.', 'Are you ready? We’re leaving now.'),
    trou('Esta fruta todavía {está} verde.', 'Ce fruit n’est pas encore mûr.', 'This fruit is still unripe.'),
    trou('Ese chico {es} muy aburrido: no habla nunca.', 'Ce garçon est très ennuyeux : il ne parle jamais.', 'That boy is very boring: he never talks.'),
    trad('Je m’ennuie.', 'I’m bored.', 'Estoy aburrido.', 'Estoy aburrida.'),
  ]);
  plus('b1-preposiciones', [
    trou('Pienso mucho {en} ti.', 'Je pense beaucoup à toi.', 'I think about you a lot.'),
    trou('Este pastel es {de} chocolate.', 'Ce gâteau est au chocolat.', 'This cake is chocolate.'),
    trou('Voy {a} la playa {en} tren.', 'Je vais à la plage en train.', 'I go to the beach by train.'),
    trou('Sueño {con} viajar a Japón.', 'Je rêve de voyager au Japon.', 'I dream of travelling to Japan.'),
    trad('Je compte sur toi.', 'I’m counting on you.', 'Cuento contigo.'),
  ]);
  plus('b1-exclamaciones', [
    trou('¡{Qué} bonito es este lugar!', 'Que cet endroit est beau !', 'What a beautiful place this is!'),
    trou('¡{Cuánta} gente hay hoy!', 'Qu’il y a du monde aujourd’hui !', 'What a lot of people there are today!'),
    trou('¡{Cómo} cantas!', 'Comme tu chantes bien !', 'How you sing!'),
    trou('¡Qué película {tan} aburrida!', 'Quel film ennuyeux !', 'What a boring film!'),
    trad('Quelle chance !', 'How lucky!', '¡Qué suerte!'),
  ]);

  // ------------------------------------------------------------------ B2
  plus('b2-subjuntivo-opinion', [
    trou('No creo que {sea} tan difícil. (ser)', 'Je ne crois pas que ce soit si difficile.', 'I don’t think it’s that difficult.'),
    trou('Creo que {tienes} razón. (tener)', 'Je crois que tu as raison.', 'I think you’re right.'),
    trou('No me parece que {haya} suficiente tiempo. (haber)', 'Il ne me semble pas qu’il y ait assez de temps.', 'I don’t think there’s enough time.'),
    trou('Es evidente que el clima {está} cambiando. (estar)', 'Il est évident que le climat change.', 'It’s obvious the climate is changing.'),
    trad('Je ne pense pas qu’il vienne.', 'I don’t think he’ll come.', 'No pienso que venga.', 'No creo que venga.'),
  ]);
  plus('b2-si', [
    trou('Si {tuviera} dinero, viajaría por el mundo. (tener)', 'Si j’avais de l’argent, je voyagerais autour du monde.', 'If I had money, I’d travel the world.'),
    trou('Si llueve, {nos quedaremos} en casa. (quedarse)', 'S’il pleut, nous resterons à la maison.', 'If it rains, we’ll stay at home.'),
    trou('Si {hubieras estudiado}, habrías aprobado. (estudiar)', 'Si tu avais étudié, tu aurais réussi.', 'If you had studied, you would have passed.'),
    trou('Si yo {fuera} tú, aceptaría. (ser)', 'Si j’étais toi, j’accepterais.', 'If I were you, I’d accept.'),
    trad('Si tu viens, je serai content.', 'If you come, I’ll be happy.', 'Si vienes, estaré contento.', 'Si vienes, me alegraré.'),
  ]);
  plus('b2-estilo-indirecto', [
    trou('Dijo que {estaba} cansado. («Estoy cansado»)', 'Il a dit qu’il était fatigué.', 'He said he was tired.'),
    trou('Me preguntó si {quería} café. («¿Quieres café?»)', 'Il m’a demandé si je voulais du café.', 'He asked me if I wanted coffee.'),
    trou('Me pidió que {cerrara} la puerta. («Cierra la puerta»)', 'Il m’a demandé de fermer la porte.', 'He asked me to close the door.'),
    trou('Nos contó que {había vivido} en Roma. («Viví en Roma»)', 'Il nous a raconté qu’il avait vécu à Rome.', 'He told us he had lived in Rome.'),
    trad('Elle a dit qu’elle viendrait.', 'She said she would come.', 'Dijo que vendría.'),
  ]);
  plus('b2-pasiva', [
    trou('El puente {fue construido} en 1920. (construir)', 'Le pont a été construit en 1920.', 'The bridge was built in 1920.'),
    trou('{Se venden} pisos en esta calle.', 'Des appartements sont à vendre dans cette rue.', 'Flats for sale on this street.'),
    trou('La ley {fue aprobada} por el Parlamento. (aprobar)', 'La loi a été approuvée par le Parlement.', 'The law was passed by Parliament.'),
    trou('Aquí {se habla} español.', 'Ici, on parle espagnol.', 'Spanish is spoken here.'),
    trad('Le musée a été inauguré hier.', 'The museum was opened yesterday.', 'El museo fue inaugurado ayer.', 'El museo se inauguró ayer.'),
  ]);
  plus('b2-conectores', [
    trou('Estaba cansado; {sin embargo}, siguió trabajando.', 'Il était fatigué ; cependant, il a continué à travailler.', 'He was tired; however, he kept working.'),
    trou('{Aunque} llueva, iremos a la playa.', 'Même s’il pleut, nous irons à la plage.', 'Even if it rains, we’ll go to the beach.'),
    trou('No vino {porque} estaba enfermo.', 'Il n’est pas venu parce qu’il était malade.', 'He didn’t come because he was ill.'),
    trou('Ha subido el precio; {por lo tanto}, venderemos menos.', 'Le prix a augmenté ; par conséquent, nous vendrons moins.', 'The price has gone up; therefore we’ll sell less.'),
    trad('En plus, c’est bon marché.', 'What’s more, it’s cheap.', 'Además, es barato.'),
  ]);
  plus('b2-perifrasis', [
    trou('{Acabo de} llegar a casa.', 'Je viens d’arriver à la maison.', 'I’ve just got home.'),
    trou('{Dejé de} fumar hace un año.', 'J’ai arrêté de fumer il y a un an.', 'I stopped smoking a year ago.'),
    trou('{Volvió a} llamar por la noche.', 'Il a rappelé le soir.', 'He called again in the evening.'),
    trou('{Llevo} dos horas esperando.', 'J’attends depuis deux heures.', 'I’ve been waiting for two hours.'),
    trad('Il s’est mis à pleuvoir.', 'It started to rain.', 'Se puso a llover.', 'Empezó a llover.'),
  ]);
  plus('b2-concordancia', [
    trou('Quería que {vinieras} conmigo. (venir)', 'Je voulais que tu viennes avec moi.', 'I wanted you to come with me.'),
    trou('Me alegra que {estés} aquí. (estar)', 'Je suis content que tu sois là.', 'I’m glad you’re here.'),
    trou('Le pedí que me {ayudara}. (ayudar)', 'Je lui ai demandé de m’aider.', 'I asked him to help me.'),
    trou('Me sorprendió que no {hubiera} nadie. (haber)', 'Ça m’a surpris qu’il n’y ait personne.', 'I was surprised there was nobody there.'),
    trad('Je doutais qu’il le sache.', 'I doubted he knew.', 'Dudaba que lo supiera.'),
  ]);
  plus('b2-preposiciones', [
    trou('Me di cuenta {de} mi error.', 'Je me suis rendu compte de mon erreur.', 'I realised my mistake.'),
    trou('Se enamoró {de} una actriz.', 'Il est tombé amoureux d’une actrice.', 'He fell in love with an actress.'),
    trou('Insistió {en} pagar la cuenta.', 'Il a insisté pour payer l’addition.', 'He insisted on paying the bill.'),
    trou('Se negó {a} firmar el contrato.', 'Il a refusé de signer le contrat.', 'He refused to sign the contract.'),
    trad('Ça dépend de toi.', 'It depends on you.', 'Depende de ti.'),
  ]);
  plus('b2-hipotesis', [
    trou('Quizás {venga} mañana. (venir)', 'Il viendra peut-être demain.', 'Maybe he’ll come tomorrow.'),
    trou('A lo mejor {está} enfermo. (estar)', 'Il est peut-être malade.', 'Maybe he’s ill.'),
    trou('Puede que {llueva} esta tarde. (llover)', 'Il se peut qu’il pleuve cet après-midi.', 'It might rain this afternoon.'),
    trou('Es probable que {lleguen} tarde. (llegar)', 'Il est probable qu’ils arrivent en retard.', 'They’ll probably arrive late.'),
    trad('Peut-être qu’il ne le sait pas.', 'Maybe he doesn’t know.', 'Quizás no lo sepa.', 'A lo mejor no lo sabe.', 'Tal vez no lo sepa.'),
  ]);
  plus('b2-se', [
    trou('Se me {olvidó} el paraguas. (olvidar)', 'J’ai oublié le parapluie.', 'I forgot my umbrella.'),
    trou('Se nos {rompió} la lavadora. (romper)', 'Notre machine à laver est tombée en panne.', 'Our washing machine broke.'),
    trou('{Se} dice que va a nevar.', 'On dit qu’il va neiger.', 'They say it’s going to snow.'),
    trou('A Juan se le {cayeron} las gafas. (caer)', 'Juan a fait tomber ses lunettes.', 'Juan dropped his glasses.'),
    trad('On vit bien ici.', 'People live well here.', 'Se vive bien aquí.'),
  ]);
  plus('b2-conjetura', [
    trou('¿Dónde está Ana? —{Estará} en el trabajo. (estar)', '— Où est Ana ? — Elle doit être au travail.', '—Where’s Ana? —She’ll be at work.'),
    trou('{Serán} las diez más o menos. (ser)', 'Il doit être à peu près dix heures.', 'It must be about ten o’clock.'),
    trou('No contestó; {estaría} durmiendo. (estar)', 'Il n’a pas répondu ; il devait dormir.', 'He didn’t answer; he must have been sleeping.'),
    trou('{Habrá perdido} el autobús. (perder)', 'Il aura raté le bus.', 'He must have missed the bus.'),
    trad('Il doit avoir trente ans.', 'He must be about thirty.', 'Tendrá treinta años.'),
  ]);
  plus('b2-lo-neutro', [
    trou('{Lo} mejor del viaje fue la comida.', 'Le mieux du voyage, ce fut la nourriture.', 'The best thing about the trip was the food.'),
    trou('No sabes {lo} difícil que es.', 'Tu ne sais pas à quel point c’est difficile.', 'You don’t know how hard it is.'),
    trou('{Lo que} más me gusta es leer.', 'Ce que j’aime le plus, c’est lire.', 'What I like most is reading.'),
    trou('{Lo} importante es participar.', 'L’important, c’est de participer.', 'The important thing is to take part.'),
    trad('Le pire, c’est l’attente.', 'The worst thing is the waiting.', 'Lo peor es la espera.'),
  ]);
  plus('b2-temporales', [
    trou('Cuando {llegues}, llámame. (llegar)', 'Quand tu arriveras, appelle-moi.', 'When you arrive, call me.'),
    trou('En cuanto {termine}, te aviso. (terminar)', 'Dès que j’aurai fini, je te préviens.', 'As soon as I finish, I’ll let you know.'),
    trou('Antes de que {salgas}, cierra la ventana. (salir)', 'Avant que tu sortes, ferme la fenêtre.', 'Before you go out, close the window.'),
    trou('Cuando {era} niño, vivía en el campo. (ser)', 'Quand j’étais enfant, je vivais à la campagne.', 'When I was a child, I lived in the country.'),
    trad('Dès qu’il arrivera, nous mangerons.', 'As soon as he arrives, we’ll eat.', 'En cuanto llegue, comeremos.', 'Cuando llegue, comeremos.'),
  ]);

  // ------------------------------------------------------------------ C1
  plus('c1-matices', [
    trou('No es que no {quiera}, es que no puedo. (querer)', 'Ce n’est pas que je ne veuille pas, c’est que je ne peux pas.', 'It’s not that I don’t want to, it’s that I can’t.'),
    trou('{Por mucho que} insistas, no cambiaré de opinión.', 'Tu auras beau insister, je ne changerai pas d’avis.', 'However much you insist, I won’t change my mind.'),
    trou('Lo hizo {sin que} nadie se diera cuenta.', 'Il l’a fait sans que personne ne s’en rende compte.', 'He did it without anyone noticing.'),
    ordre('Por más que lo intento, no me sale.', 'J’ai beau essayer, je n’y arrive pas.', 'However hard I try, I can’t get it right.'),
    trad('Que tu le veuilles ou non, il faut le faire.', 'Whether you like it or not, it has to be done.', 'Quieras o no, hay que hacerlo.'),
  ]);
  plus('c1-variantes', [
    trou('En México, el coche se llama «{carro}».', 'Au Mexique, la voiture s’appelle « carro ».', 'In Mexico, a car is called “carro”.'),
    trou('En Argentina, en lugar de «tú tienes» se dice «vos {tenés}».', 'En Argentine, au lieu de « tú tienes », on dit « vos tenés ».', 'In Argentina, instead of “tú tienes” people say “vos tenés”.'),
    trou('En España, el ordenador; en América Latina, la {computadora}.', 'En Espagne, « ordenador » ; en Amérique latine, « computadora ».', 'In Spain, “ordenador”; in Latin America, “computadora”.'),
    trou('En Hispanoamérica se usa «{ustedes}» en lugar de «vosotros».', 'En Amérique hispanique, on emploie « ustedes » au lieu de « vosotros ».', 'In Spanish America “ustedes” is used instead of “vosotros”.'),
    trad('le jus (au Mexique)', 'juice (in Mexico)', 'el jugo'),
  ]);
  plus('c1-modismos', [
    trou('Me costó un ojo de la {cara}.', 'Ça m’a coûté les yeux de la tête.', 'It cost me an arm and a leg.'),
    trou('No hay que buscarle tres pies al {gato}.', 'Il ne faut pas chercher midi à quatorze heures.', 'Don’t split hairs.'),
    trou('Estoy hasta las {narices} de este ruido.', 'J’en ai ras le bol de ce bruit.', 'I’m fed up to the back teeth with this noise.'),
    trou('Lo pillaron con las manos en la {masa}.', 'On l’a pris la main dans le sac.', 'He was caught red-handed.'),
    trad('C’est du gâteau.', 'It’s a piece of cake.', 'Es pan comido.'),
  ]);
  plus('c1-marcadores', [
    trou('{En cambio}, su hermano es muy tímido.', 'En revanche, son frère est très timide.', 'On the other hand, his brother is very shy.'),
    trou('{Es decir}, no vendrá.', 'C’est-à-dire qu’il ne viendra pas.', 'In other words, he won’t come.'),
    trou('{No obstante}, la propuesta fue aceptada.', 'Néanmoins, la proposition a été acceptée.', 'Nevertheless, the proposal was accepted.'),
    trou('{En definitiva}, fue un éxito.', 'En définitive, ce fut un succès.', 'All in all, it was a success.'),
    trad('Dans ce sens, il a raison.', 'In that sense, he is right.', 'En ese sentido, tiene razón.', 'En este sentido, tiene razón.'),
  ]);
  plus('c1-falsos-amigos', [
    trou('Está {embarazada} de seis meses.', 'Elle est enceinte de six mois.', 'She’s six months pregnant.'),
    trou('Compré el libro en una {librería}.', 'J’ai acheté le livre dans une librairie.', 'I bought the book in a bookshop.'),
    trou('Estoy {constipado}: no paro de estornudar.', 'Je suis enrhumé : je n’arrête pas d’éternuer.', 'I’ve got a cold: I can’t stop sneezing.'),
    trou('{Actualmente} vivo en Lima.', 'Actuellement, j’habite à Lima.', 'I currently live in Lima.'),
    trad('un grand succès', 'a great success', 'un gran éxito'),
  ]);
  plus('c1-registro', [
    trou('Le {ruego} que disculpe las molestias.', 'Je vous prie de bien vouloir excuser le dérangement.', 'Please accept our apologies for the inconvenience.'),
    trou('{Estimado} señor López:', 'Cher Monsieur López,', 'Dear Mr López,'),
    trou('Quedo a la {espera} de su respuesta.', 'Dans l’attente de votre réponse.', 'I look forward to your reply.'),
    trou('{Sin otro particular}, le saluda atentamente.', 'Sans autre objet, veuillez agréer mes salutations distinguées.', 'With nothing further, yours sincerely.'),
    trad('Je vous remercie de votre attention.', 'Thank you for your attention.', 'Le agradezco su atención.', 'Les agradezco su atención.'),
  ]);
  plus('c1-enfasis', [
    trou('{Fue} Marta {quien} lo descubrió.', 'C’est Marta qui l’a découvert.', 'It was Marta who discovered it.'),
    trou('{Lo que} necesito es descansar.', 'Ce dont j’ai besoin, c’est de me reposer.', 'What I need is a rest.'),
    trou('{Sí que} me acuerdo de ti.', 'Bien sûr que je me souviens de toi.', 'I certainly do remember you.'),
    trou('Es en verano {cuando} más turistas vienen.', 'C’est en été que viennent le plus de touristes.', 'It’s in summer that most tourists come.'),
    trad('C’est ici que je suis né.', 'This is where I was born.', 'Es aquí donde nací.', 'Aquí es donde nací.'),
  ]);
  plus('c1-nominalizacion', [
    trou('La {construcción} del puente duró tres años. (construir)', 'La construction du pont a duré trois ans.', 'Building the bridge took three years.'),
    trou('Se anunció la {subida} de los precios. (subir)', 'On a annoncé la hausse des prix.', 'The price rise was announced.'),
    trou('La {llegada} del tren se retrasó. (llegar)', 'L’arrivée du train a été retardée.', 'The train’s arrival was delayed.'),
    trou('Su {decisión} sorprendió a todos. (decidir)', 'Sa décision a surpris tout le monde.', 'His decision surprised everyone.'),
    trad('la baisse du chômage', 'the fall in unemployment', 'la bajada del paro', 'la disminución del paro', 'el descenso del paro'),
  ]);
  plus('c1-sufijos', [
    trou('Un golpe dado con el codo es un {codazo}.', 'Un coup donné avec le coude est un « codazo ».', 'A blow with the elbow is a “codazo”.'),
    trou('Una casa pequeña es una {casita}.', 'Une petite maison est une « casita ».', 'A small house is a “casita”.'),
    trou('La cualidad de ser feliz es la {felicidad}.', 'La qualité d’être heureux est le bonheur.', 'The quality of being happy is happiness.'),
    trou('Quien hace el pan es el {panadero}.', 'Celui qui fait le pain est le boulanger.', 'The person who makes bread is the baker.'),
    trad('la gentillesse', 'kindness', 'la amabilidad'),
  ]);
  plus('c1-leismo', [
    trou('—¿Has visto a Pedro? —Sí, {lo/le} vi ayer.', '— Tu as vu Pedro ? — Oui, je l’ai vu hier.', '—Have you seen Pedro? —Yes, I saw him yesterday.'),
    trou('—¿Y a María? —Sí, {la} vi también.', '— Et María ? — Oui, je l’ai vue aussi.', '—And María? —Yes, I saw her too.'),
    trou('A mi madre {le} regalé unas flores.', 'À ma mère, j’ai offert des fleurs.', 'I gave my mother some flowers.'),
    trou('Las cartas {las} envié ayer.', 'Les lettres, je les ai envoyées hier.', 'I sent the letters yesterday.'),
    trad('Je leur ai dit la vérité.', 'I told them the truth.', 'Les dije la verdad.'),
  ]);
  plus('c1-acentuacion', [
    trou('¿{Qué} quieres? (que)', 'Que veux-tu ?', 'What do you want?'),
    trou('{Él} no sabe nada. (el)', 'Lui, il ne sait rien.', 'He doesn’t know anything.'),
    trou('Este regalo es para {ti}.', 'Ce cadeau est pour toi.', 'This present is for you.'),
    trou('Quiero {más} café. (mas)', 'Je veux plus de café.', 'I want more coffee.'),
    trad('Je ne sais pas.', 'I don’t know.', 'No sé.', 'Yo no sé.'),
  ]);
  plus('c1-gerundio-participio', [
    trou('{Terminada} la reunión, todos se fueron. (terminar)', 'Une fois la réunion terminée, tout le monde est parti.', 'Once the meeting was over, everyone left.'),
    trou('{Estudiando} cada día, aprobarás. (estudiar)', 'En étudiant chaque jour, tu réussiras.', 'By studying every day, you’ll pass.'),
    trou('Salió de casa {corriendo}. (correr)', 'Il est sorti de chez lui en courant.', 'He ran out of the house.'),
    trou('Una vez {resuelto} el problema, seguimos. (resolver)', 'Une fois le problème résolu, nous avons continué.', 'Once the problem was solved, we carried on.'),
    trad('Il a appris l’espagnol en voyageant.', 'He learned Spanish by travelling.', 'Aprendió español viajando.', 'Aprendió el español viajando.'),
  ]);
})();
