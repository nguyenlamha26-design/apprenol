// =====================================================================
//  Exercices de fin de leçon — série 2 (B1, B2, C1) : 5 exercices de plus par leçon.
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
    trou('Esta mañana {he desayunado} muy poco. (desayunar)', 'Ce matin j’ai très peu mangé au petit-déjeuner.', 'This morning I had very little breakfast.'),
    trou('¿{Has estado} alguna vez en Cuba? (estar)', 'Tu es déjà allé à Cuba ?', 'Have you ever been to Cuba?'),
    trou('En 2015 {viví} en Lima. (vivir)', 'En 2015, j’ai vécu à Lima.', 'In 2015 I lived in Lima.'),
    ordre('Todavía no he terminado el informe.', 'Je n’ai pas encore fini le rapport.', 'I haven’t finished the report yet.'),
    trad('Qu’est-ce qui s’est passé ?', 'What happened?', '¿Qué ha pasado?', '¿Qué pasó?'),
  ]);
  plus('b1-subjuntivo', [
    trou('Espero que {tengas} un buen viaje. (tener)', 'J’espère que tu feras un bon voyage.', 'I hope you have a good trip.'),
    trou('Me alegra que {estés} aquí. (estar)', 'Je suis content que tu sois là.', 'I’m glad you’re here.'),
    trou('Quiero que me {digas} la verdad. (decir)', 'Je veux que tu me dises la vérité.', 'I want you to tell me the truth.'),
    ordre('Ojalá haga buen tiempo mañana.', 'Pourvu qu’il fasse beau demain.', 'I hope the weather is nice tomorrow.'),
    trad('Je ne veux pas que tu partes.', 'I don’t want you to leave.', 'No quiero que te vayas.'),
  ]);
  plus('b1-pronombres', [
    trou('¿El libro? Ya {lo} he leído.', 'Le livre ? Je l’ai déjà lu.', 'The book? I’ve already read it.'),
    trou('Le di las llaves a Juan. → {Se} las di.', 'Je les lui ai données.', 'I gave them to him.'),
    trou('¿Me compras el pan? — Sí, ahora {te} lo compro.', 'Tu m’achètes le pain ? — Oui, je te l’achète.', 'Will you buy me bread? — Yes, I’ll buy it for you.'),
    ordre('Mi abuela nos cuenta historias antiguas.', 'Ma grand-mère nous raconte de vieilles histoires.', 'My grandmother tells us old stories.'),
    trad('Je te l’envoie demain. (le message)', 'I’ll send it to you tomorrow. (the message)', 'Te lo mando mañana.', 'Te lo envío mañana.', 'Mañana te lo mando.', 'Mañana te lo envío.'),
  ]);
  plus('b1-condicional', [
    trou('¿{Podrías} cerrar la ventana? (poder)', 'Pourrais-tu fermer la fenêtre ?', 'Could you close the window?'),
    trou('Yo en tu lugar {hablaría} con ella. (hablar)', 'À ta place, je lui parlerais.', 'If I were you, I’d talk to her.'),
    trou('Me {gustaría} visitar Bolivia. (gustar)', 'J’aimerais visiter la Bolivie.', 'I’d like to visit Bolivia.'),
    ordre('Deberías descansar un poco más.', 'Tu devrais te reposer un peu plus.', 'You should rest a little more.'),
    trad('Ce serait parfait.', 'That would be perfect.', 'Sería perfecto.'),
  ]);
  plus('b1-imperativo', [
    trou('¡{Ven} aquí ahora mismo! (venir, tú)', 'Viens ici tout de suite !', 'Come here right now!'),
    trou('No {toques} eso, quema. (tocar, tú)', 'Ne touche pas ça, ça brûle.', 'Don’t touch that, it’s hot.'),
    trou('{Siéntese}, por favor. (sentarse, usted)', 'Asseyez-vous, s’il vous plaît.', 'Sit down, please.'),
    ordre('Dime qué quieres para cenar.', 'Dis-moi ce que tu veux pour le dîner.', 'Tell me what you want for dinner.'),
    trad('Ne t’inquiète pas.', 'Don’t worry.', 'No te preocupes.'),
  ]);
  plus('b1-relato', [
    trou('Aquella noche {hacía} mucho viento. (hacer)', 'Cette nuit-là, il y avait beaucoup de vent.', 'That night it was very windy.'),
    trou('De repente {se apagaron} las luces. (apagarse)', 'Soudain, les lumières se sont éteintes.', 'Suddenly the lights went out.'),
    trou('{Al} final todo salió bien.', 'Finalement, tout s’est bien passé.', 'In the end everything turned out fine.'),
    ordre('Al día siguiente volvimos a casa.', 'Le lendemain, nous sommes rentrés.', 'The next day we went home.'),
    trad('Il était une fois un roi très riche.', 'Once upon a time there was a very rich king.', 'Érase una vez un rey muy rico.', 'Había una vez un rey muy rico.'),
  ]);
  plus('b1-relativos', [
    trou('La chica {que} canta es mi prima.', 'La fille qui chante est ma cousine.', 'The girl who’s singing is my cousin.'),
    trou('Este es el pueblo {donde} nací.', 'Voici le village où je suis né.', 'This is the village where I was born.'),
    trou('No entiendo {lo} que dices.', 'Je ne comprends pas ce que tu dis.', 'I don’t understand what you’re saying.'),
    ordre('El hombre con quien hablé era muy amable.', 'L’homme avec qui j’ai parlé était très aimable.', 'The man I spoke to was very kind.'),
    trad('Le livre que tu m’as prêté', 'The book you lent me', 'El libro que me prestaste', 'El libro que me has prestado'),
  ]);
  plus('b1-indefinidos', [
    trou('No hay {nadie} en la oficina.', 'Il n’y a personne au bureau.', 'There’s nobody in the office.'),
    trou('¿Quieres {algo} de beber?', 'Tu veux quelque chose à boire ?', 'Would you like something to drink?'),
    trou('No tengo {ningún} problema.', 'Je n’ai aucun problème.', 'I don’t have any problem.'),
    ordre('Alguien ha dejado un paraguas aquí.', 'Quelqu’un a laissé un parapluie ici.', 'Someone has left an umbrella here.'),
    trad('Je n’ai rien vu.', 'I didn’t see anything.', 'No vi nada.', 'No he visto nada.'),
  ]);
  plus('b1-cambio', [
    trou('Se {puso} rojo al hablar en público. (ponerse)', 'Il est devenu rouge en parlant en public.', 'He went red when speaking in public.'),
    trou('Se {hizo} médico después de muchos años. (hacerse)', 'Il est devenu médecin après de nombreuses années.', 'He became a doctor after many years.'),
    trou('Tras el accidente se {quedó} ciego. (quedarse)', 'Après l’accident, il est devenu aveugle.', 'After the accident he went blind.'),
    ordre('Con los años se volvió muy desconfiado.', 'Avec les années, il est devenu très méfiant.', 'Over the years he became very distrustful.'),
    trad('Elle est devenue nerveuse.', 'She got nervous.', 'Se puso nerviosa.'),
  ]);
  plus('b1-pluscuamperfecto', [
    trou('Cuando llegué, el tren ya {había salido}. (salir)', 'Quand je suis arrivé, le train était déjà parti.', 'When I arrived, the train had already left.'),
    trou('Nunca {había visto} el mar antes. (ver)', 'Je n’avais jamais vu la mer avant.', 'I had never seen the sea before.'),
    trou('Me dijo que {había perdido} las llaves. (perder)', 'Il m’a dit qu’il avait perdu les clés.', 'He told me he had lost the keys.'),
    ordre('Ya habíamos cenado cuando llamaste.', 'Nous avions déjà dîné quand tu as appelé.', 'We had already had dinner when you called.'),
    trad('Elle avait oublié son passeport.', 'She had forgotten her passport.', 'Había olvidado su pasaporte.', 'Se le había olvidado el pasaporte.', 'Ella había olvidado su pasaporte.'),
  ]);
  plus('b1-adjetivos-ser-estar', [
    trou('Esta fruta todavía {está} verde. (pas mûre)', 'Ce fruit n’est pas encore mûr.', 'This fruit is still unripe.'),
    trou('Mi jefe {es} muy listo. (intelligent)', 'Mon chef est très intelligent.', 'My boss is very clever.'),
    trou('¿{Estás} listo? Nos vamos. (prêt)', 'Tu es prêt ? On y va.', 'Are you ready? Let’s go.'),
    ordre('El concierto fue aburrido y yo estaba aburrido.', 'Le concert était ennuyeux et je m’ennuyais.', 'The concert was boring and I was bored.'),
    trad('Le poisson est encore vivant.', 'The fish is still alive.', 'El pez está vivo todavía.', 'El pez todavía está vivo.', 'El pescado todavía está vivo.'),
  ]);
  plus('b1-preposiciones', [
    trou('Voy {a} Barcelona en tren.', 'Je vais à Barcelone en train.', 'I’m going to Barcelona by train.'),
    trou('Vengo {de} la biblioteca.', 'Je viens de la bibliothèque.', 'I’m coming from the library.'),
    trou('Trabajo {desde} las nueve {hasta} las cinco.', 'Je travaille de neuf heures à cinq heures.', 'I work from nine to five.'),
    ordre('Pasamos por Toledo de camino a Madrid.', 'Nous sommes passés par Tolède en allant à Madrid.', 'We went through Toledo on the way to Madrid.'),
    trad('Dans deux semaines', 'In two weeks', 'Dentro de dos semanas', 'En dos semanas'),
  ]);
  plus('b1-exclamaciones', [
    trou('¡{Qué} bonito es este lugar!', 'Que cet endroit est beau !', 'How beautiful this place is!'),
    trou('¡{Cuánta} gente hay en la playa!', 'Que de monde à la plage !', 'What a lot of people there are on the beach!'),
    trou('¡{Cómo} llueve!', 'Comme il pleut !', 'How it’s raining!'),
    ordre('¡Qué casa tan grande tenéis!', 'Quelle grande maison vous avez !', 'What a big house you have!'),
    trad('Quelle chance !', 'How lucky!', '¡Qué suerte!'),
  ]);

  // ------------------------------------------------------------------ B2
  plus('b2-subjuntivo-opinion', [
    trou('No creo que {sea} buena idea. (ser)', 'Je ne crois pas que ce soit une bonne idée.', 'I don’t think it’s a good idea.'),
    trou('Creo que {tienes} razón. (tener)', 'Je crois que tu as raison.', 'I think you’re right.'),
    trou('Busco un piso que {tenga} terraza. (tener)', 'Je cherche un appartement qui ait une terrasse.', 'I’m looking for a flat with a terrace.'),
    ordre('Es posible que lleguemos un poco tarde.', 'Il est possible que nous arrivions un peu en retard.', 'We may arrive a little late.'),
    trad('Je doute qu’il vienne.', 'I doubt he’ll come.', 'Dudo que venga.'),
  ]);
  plus('b2-si', [
    trou('Si {tengo} tiempo, te llamo. (tener)', 'Si j’ai le temps, je t’appelle.', 'If I have time, I’ll call you.'),
    trou('Si {tuviera} dinero, viajaría más. (tener)', 'Si j’avais de l’argent, je voyagerais plus.', 'If I had money, I’d travel more.'),
    trou('Si lo {hubiera sabido}, no habría venido. (saber)', 'Si je l’avais su, je ne serais pas venu.', 'If I had known, I wouldn’t have come.'),
    ordre('Si fuera tú, aceptaría la oferta.', 'Si j’étais toi, j’accepterais l’offre.', 'If I were you, I’d accept the offer.'),
    trad('Si tu veux, on peut y aller ensemble.', 'If you like, we can go together.', 'Si quieres, podemos ir juntos.', 'Si quieres, podemos ir juntas.'),
  ]);
  plus('b2-estilo-indirecto', [
    trou('«Estoy cansado». → Dijo que {estaba} cansado.', '« Je suis fatigué. » → Il a dit qu’il était fatigué.', '“I’m tired.” → He said he was tired.'),
    trou('«Iré mañana». → Dijo que {iría} al día siguiente.', '« J’irai demain. » → Il a dit qu’il irait le lendemain.', '“I’ll go tomorrow.” → He said he would go the next day.'),
    trou('«Cierra la puerta». → Me pidió que {cerrara/cerrase} la puerta.', '« Ferme la porte. » → Il m’a demandé de fermer la porte.', '“Close the door.” → He asked me to close the door.'),
    ordre('Me preguntó si quería ir con ellos.', 'Il m’a demandé si je voulais aller avec eux.', 'He asked me if I wanted to go with them.'),
    trad('Elle a dit qu’elle avait faim.', 'She said she was hungry.', 'Dijo que tenía hambre.', 'Ella dijo que tenía hambre.'),
  ]);
  plus('b2-pasiva', [
    trou('El puente fue {construido} en 1890. (construir)', 'Le pont a été construit en 1890.', 'The bridge was built in 1890.'),
    trou('Se {venden} pisos en esta calle. (vender)', 'On vend des appartements dans cette rue.', 'Flats for sale in this street.'),
    trou('Aquí se {habla} español. (hablar)', 'Ici on parle espagnol.', 'Spanish is spoken here.'),
    ordre('La novela fue traducida a veinte idiomas.', 'Le roman a été traduit en vingt langues.', 'The novel was translated into twenty languages.'),
    trad('On a découvert un trésor.', 'A treasure was discovered.', 'Se descubrió un tesoro.', 'Se ha descubierto un tesoro.', 'Fue descubierto un tesoro.'),
  ]);
  plus('b2-conectores', [
    trou('Estaba cansado; {sin embargo}, siguió trabajando.', 'Il était fatigué ; pourtant, il a continué à travailler.', 'He was tired; however, he kept working.'),
    trou('No vino {porque} estaba enfermo.', 'Il n’est pas venu parce qu’il était malade.', 'He didn’t come because he was ill.'),
    trou('{Aunque} llueva, saldremos.', 'Même s’il pleut, nous sortirons.', 'Even if it rains, we’ll go out.'),
    ordre('Por un lado es caro, pero por otro es práctico.', 'D’un côté c’est cher, mais de l’autre c’est pratique.', 'On the one hand it’s expensive, but on the other it’s practical.'),
    trad('Par conséquent', 'Therefore', 'Por lo tanto', 'Por consiguiente', 'Por tanto', 'En consecuencia'),
  ]);
  plus('b2-perifrasis', [
    trou('{Acabo} de recibir tu mensaje.', 'Je viens de recevoir ton message.', 'I’ve just received your message.'),
    trou('Ha {dejado} de fumar.', 'Il a arrêté de fumer.', 'He has stopped smoking.'),
    trou('{Volvió} a llamarme por la noche.', 'Il m’a rappelé le soir.', 'He called me again in the evening.'),
    ordre('Sigo sin entender lo que pasó.', 'Je ne comprends toujours pas ce qui s’est passé.', 'I still don’t understand what happened.'),
    trad('Je suis sur le point de partir.', 'I’m about to leave.', 'Estoy a punto de salir.', 'Estoy a punto de irme.', 'Estoy a punto de marcharme.'),
  ]);
  plus('b2-concordancia', [
    trou('Quería que {vinieras/vinieses} a la fiesta. (venir)', 'Je voulais que tu viennes à la fête.', 'I wanted you to come to the party.'),
    trou('Le pido que me {ayude}. (ayudar)', 'Je lui demande de m’aider.', 'I’m asking him to help me.'),
    trou('Me sorprendió que no {dijera/dijese} nada. (decir)', 'Ça m’a surpris qu’il ne dise rien.', 'I was surprised he didn’t say anything.'),
    ordre('Me alegraría que encontraras trabajo pronto.', 'Je serais content que tu trouves du travail bientôt.', 'I’d be glad if you found work soon.'),
    trad('Il était nécessaire que tout le monde soit là.', 'It was necessary for everyone to be there.', 'Era necesario que todo el mundo estuviera allí.', 'Era necesario que todos estuvieran allí.', 'Era necesario que todo el mundo estuviese allí.'),
  ]);
  plus('b2-preposiciones', [
    trou('Me acuerdo {de} aquel verano.', 'Je me souviens de cet été-là.', 'I remember that summer.'),
    trou('Siempre sueño {con} volar.', 'Je rêve toujours de voler.', 'I always dream of flying.'),
    trou('Confío {en} ti.', 'J’ai confiance en toi.', 'I trust you.'),
    ordre('Se casó con su novio de la universidad.', 'Elle s’est mariée avec son copain de la fac.', 'She married her boyfriend from university.'),
    trad('Je pense à toi.', 'I’m thinking of you.', 'Pienso en ti.', 'Estoy pensando en ti.'),
  ]);
  plus('b2-hipotesis', [
    trou('Para junio {habré terminado} la tesis. (terminar)', 'D’ici juin, j’aurai fini la thèse.', 'By June I’ll have finished my thesis.'),
    trou('Yo no lo {habría hecho} así. (hacer)', 'Je ne l’aurais pas fait comme ça.', 'I wouldn’t have done it like that.'),
    trou('¿Dónde {habré} dejado las gafas?', 'Où ai-je bien pu laisser mes lunettes ?', 'Where can I have left my glasses?'),
    ordre('Con más tiempo habríamos visitado el museo.', 'Avec plus de temps, nous aurions visité le musée.', 'With more time we would have visited the museum.'),
    trad('Ils seront déjà partis.', 'They’ll have already left.', 'Ya se habrán ido.', 'Ya habrán salido.', 'Ya se habrán marchado.'),
  ]);
  plus('b2-se', [
    trou('Se me {olvidó} el paraguas.', 'J’ai oublié mon parapluie.', 'I forgot my umbrella.'),
    trou('Se {comió} toda la tarta él solo.', 'Il a mangé tout le gâteau à lui seul.', 'He ate the whole cake by himself.'),
    trou('Ana y Luis {se} quieren mucho.', 'Ana et Luis s’aiment beaucoup.', 'Ana and Luis love each other very much.'),
    ordre('Se me rompió el móvil ayer.', 'Mon portable s’est cassé hier.', 'My phone broke yesterday.'),
    trad('Comment on dit « fenêtre » en espagnol ?', 'How do you say “window” in Spanish?', '¿Cómo se dice «fenêtre» en español?', '¿Cómo se dice fenêtre en español?'),
  ]);
  plus('b2-conjetura', [
    trou('No contesta: {estará} durmiendo. (estar)', 'Il ne répond pas : il doit dormir.', 'He’s not answering: he must be sleeping.'),
    trou('{Serían} las diez cuando llegó. (ser)', 'Il devait être dix heures quand il est arrivé.', 'It must have been ten when he arrived.'),
    trou('¿Cuántos años {tendrá} ese señor? (tener)', 'Quel âge peut bien avoir ce monsieur ?', 'I wonder how old that man is.'),
    ordre('Habrá mucho tráfico por la lluvia.', 'Il doit y avoir beaucoup de circulation à cause de la pluie.', 'There must be lots of traffic because of the rain.'),
    trad('Il devait être fatigué.', 'He must have been tired.', 'Estaría cansado.'),
  ]);
  plus('b2-lo-neutro', [
    trou('{Lo} mejor de España es la comida.', 'Le mieux en Espagne, c’est la nourriture.', 'The best thing about Spain is the food.'),
    trou('No sabes lo {cansado} que estoy.', 'Tu ne sais pas à quel point je suis fatigué.', 'You don’t know how tired I am.'),
    trou('{Lo} de ayer fue increíble.', 'Ce qui s’est passé hier était incroyable.', 'What happened yesterday was incredible.'),
    ordre('Lo importante es participar.', 'L’important, c’est de participer.', 'The important thing is to take part.'),
    trad('Le pire, c’est l’attente.', 'The worst thing is the waiting.', 'Lo peor es la espera.', 'Lo peor es esperar.'),
  ]);
  plus('b2-temporales', [
    trou('Cuando {llegues}, llámame. (llegar)', 'Quand tu arriveras, appelle-moi.', 'When you arrive, call me.'),
    trou('Cuando {llego} a casa, me ducho. (llegar)', 'Quand j’arrive à la maison, je me douche.', 'When I get home, I shower.'),
    trou('Antes de que {salgas}, cierra las ventanas. (salir)', 'Avant que tu sortes, ferme les fenêtres.', 'Before you go out, close the windows.'),
    ordre('En cuanto termine, te lo envío.', 'Dès que j’aurai fini, je te l’envoie.', 'As soon as I finish, I’ll send it to you.'),
    trad('Après qu’il est parti', 'After he left', 'Después de que se fue', 'Después de que se fuera', 'Después de que se marchó'),
  ]);

  // ------------------------------------------------------------------ C1
  plus('c1-matices', [
    trou('Puede que {tengas} razón, pero no estoy seguro. (tener)', 'Il se peut que tu aies raison, mais je n’en suis pas sûr.', 'You may be right, but I’m not sure.'),
    trou('Como no {estudies}, suspenderás. (menace)', 'Si tu n’étudies pas, tu échoueras.', 'If you don’t study, you’ll fail.'),
    trou('Lo hice sin que nadie me {viera/viese}. (ver)', 'Je l’ai fait sans que personne ne me voie.', 'I did it without anyone seeing me.'),
    ordre('No es que no quiera, es que no puedo.', 'Ce n’est pas que je ne veuille pas, c’est que je ne peux pas.', 'It’s not that I don’t want to, it’s that I can’t.'),
    trad('Où que tu ailles, je te suivrai.', 'Wherever you go, I’ll follow you.', 'Vayas donde vayas, te seguiré.', 'Dondequiera que vayas, te seguiré.'),
  ]);
  plus('c1-variantes', [
    trou('En España: «Voy a coger el autobús». En México: «Voy a {tomar} el camión».', 'Je vais prendre le bus.', 'I’m going to take the bus.'),
    trou('En Argentina: «¿Vos {querés} un café?»', 'En Argentine : « Tu veux un café ? »', 'In Argentina: “Do you want a coffee?”'),
    trou('En Colombia, «un {tinto}» es un café solo.', 'En Colombie, « un tinto » est un café noir.', 'In Colombia, “un tinto” is a black coffee.'),
    ordre('Mis viejos viven en Rosario.', 'Mes parents (Argentine) vivent à Rosario.', 'My folks live in Rosario.'),
    trad('Le portable (en Amérique latine)', 'The mobile phone (in Latin America)', 'El celular'),
  ]);
  plus('c1-modismos', [
    trou('Estoy {hasta} las narices de este ruido.', 'J’en ai ras le bol de ce bruit.', 'I’m fed up with this noise.'),
    trou('Se hizo el {sueco} cuando le pedí el dinero.', 'Il a fait semblant de ne pas comprendre quand je lui ai demandé l’argent.', 'He played dumb when I asked for the money.'),
    trou('Me quedé de {piedra} al ver el precio.', 'Je suis resté bouche bée en voyant le prix.', 'I was gobsmacked when I saw the price.'),
    ordre('No te vayas por las ramas y ve al grano.', 'Ne tourne pas autour du pot et va droit au but.', 'Stop beating about the bush and get to the point.'),
    trad('Je suis fauché.', 'I’m broke.', 'Estoy sin blanca.', 'Estoy sin un duro.', 'No tengo ni un duro.'),
  ]);
  plus('c1-marcadores', [
    trou('{Así} pues, aprobamos la propuesta.', 'Ainsi donc, nous approuvons la proposition.', 'So, we approve the proposal.'),
    trou('A {pesar} de todo, seguimos adelante.', 'Malgré tout, nous continuons.', 'Despite everything, we keep going.'),
    trou('{Por} cierto, ¿has visto a Pedro?', 'Au fait, tu as vu Pedro ?', 'By the way, have you seen Pedro?'),
    ordre('En primer lugar, quisiera agradecer su presencia.', 'En premier lieu, je voudrais vous remercier de votre présence.', 'First of all, I’d like to thank you for coming.'),
    trad('En résumé', 'In short', 'En resumen', 'En resumidas cuentas', 'En suma'),
  ]);
  plus('c1-falsos-amigos', [
    trou('Mi hijo está muy {constipado}: tiene mocos y tos. (enrhumé)', 'Mon fils est très enrhumé.', 'My son has a bad cold.'),
    trou('Voy a {probar} el vestido. (essayer)', 'Je vais essayer la robe.', 'I’m going to try on the dress.'),
    trou('¡Qué {éxito} tuvo el concierto! (succès)', 'Quel succès a eu le concert !', 'What a success the concert was!'),
    ordre('Actualmente trabajo en una empresa de Bilbao.', 'Actuellement je travaille dans une entreprise de Bilbao.', 'I currently work for a company in Bilbao.'),
    trad('La librairie', 'The bookshop', 'La librería'),
  ]);
  plus('c1-registro', [
    trou('Familiar: «¡Qué {guay}!» → Neutro: «¡Qué bien!»', 'Familier : « Trop bien ! »', 'Informal: “Cool!”'),
    trou('Le {ruego} que me disculpe. (formel)', 'Je vous prie de m’excuser.', 'Please accept my apologies.'),
    trou('Me {mola} mucho tu chaqueta. (familier)', 'J’adore ta veste.', 'I really like your jacket.'),
    ordre('Quedo a la espera de su respuesta.', 'Dans l’attente de votre réponse.', 'I look forward to your reply.'),
    trad('Veuillez agréer mes salutations distinguées.', 'Yours faithfully.', 'Atentamente.', 'Le saluda atentamente.', 'Reciba un cordial saludo.'),
  ]);
  plus('c1-enfasis', [
    trou('Fue Marta {quien/la que} me lo dijo.', 'C’est Marta qui me l’a dit.', 'It was Marta who told me.'),
    trou('Lo que {necesito} es dormir.', 'Ce dont j’ai besoin, c’est de dormir.', 'What I need is sleep.'),
    trou('¡Sí que {es} difícil este examen!', 'Qu’il est difficile, cet examen !', 'This exam really is hard!'),
    ordre('Donde mejor se come es en casa.', 'C’est à la maison qu’on mange le mieux.', 'Home is where you eat best.'),
    trad('C’est ici que je suis né.', 'This is where I was born.', 'Es aquí donde nací.', 'Aquí es donde nací.', 'Fue aquí donde nací.'),
  ]);
  plus('c1-nominalizacion', [
    trou('Construir el puente → la {construcción} del puente', 'Construire le pont → la construction du pont', 'Build the bridge → the construction of the bridge'),
    trou('Los precios subieron → la {subida} de los precios', 'Les prix ont augmenté → la hausse des prix', 'Prices rose → the rise in prices'),
    trou('Decidir rápido → la {decisión} rápida', 'Décider vite → la décision rapide', 'Decide quickly → the quick decision'),
    ordre('La aprobación de la ley generó polémica.', 'L’adoption de la loi a suscité la polémique.', 'The passing of the law sparked controversy.'),
    trad('L’arrivée du train', 'The arrival of the train', 'La llegada del tren'),
  ]);
  plus('c1-sufijos', [
    trou('Un perro pequeño y gracioso: un {perrito}.', 'Un petit chien mignon.', 'A cute little dog.'),
    trou('Una casa enorme: un {casón/caserón}.', 'Une énorme maison.', 'A huge house.'),
    trou('Una palabra fea, vulgar: una {palabrota}.', 'Un gros mot.', 'A swear word.'),
    ordre('Dame un momentito, ahora vuelvo.', 'Donne-moi une petite minute, je reviens.', 'Give me a sec, I’ll be right back.'),
    trad('Un petit café', 'A little coffee', 'Un cafecito', 'Un cafelito'),
  ]);
  plus('c1-leismo', [
    trou('A María {la} vi ayer. (norme)', 'Marie, je l’ai vue hier.', 'I saw María yesterday.'),
    trou('A Juan {le} di el libro.', 'J’ai donné le livre à Juan.', 'I gave Juan the book.'),
    trou('El coche {lo} compré en Valencia.', 'La voiture, je l’ai achetée à Valence.', 'I bought the car in Valencia.'),
    ordre('A mis hermanas les regalé un viaje.', 'J’ai offert un voyage à mes sœurs.', 'I gave my sisters a trip.'),
    trad('Je les ai invitées. (mes amies)', 'I invited them. (my female friends)', 'Las invité.', 'Las he invitado.'),
  ]);
  plus('c1-acentuacion', [
    trou('¿{Qué} quieres? — Quiero que vengas.', 'Que veux-tu ? — Je veux que tu viennes.', 'What do you want? — I want you to come.'),
    trou('{Él} dice que el coche es suyo.', 'Il dit que la voiture est à lui.', 'He says the car is his.'),
    trou('Si quieres, dime que {sí}.', 'Si tu veux, dis-moi oui.', 'If you want, say yes.'),
    ordre('Aún no sé si iré, aun así te aviso.', 'Je ne sais pas encore si j’irai, je te préviens quand même.', 'I still don’t know if I’ll go; even so, I’ll let you know.'),
    trad('Je veux un thé pour moi.', 'I want a tea for me.', 'Quiero un té para mí.'),
  ]);
  plus('c1-gerundio-participio', [
    trou('{Estudiando} mucho, aprobarás. (en étudiant)', 'En étudiant beaucoup, tu réussiras.', 'By studying hard, you’ll pass.'),
    trou('Una vez {terminada} la reunión, nos fuimos.', 'Une fois la réunion terminée, nous sommes partis.', 'Once the meeting was over, we left.'),
    trou('Salió de casa {corriendo}. (courir)', 'Il est sorti de chez lui en courant.', 'He ran out of the house.'),
    ordre('Dicho esto, pasemos al siguiente punto.', 'Cela dit, passons au point suivant.', 'That said, let’s move on to the next point.'),
    trad('Les mains attachées', 'With hands tied', 'Con las manos atadas', 'Las manos atadas'),
  ]);
})();
