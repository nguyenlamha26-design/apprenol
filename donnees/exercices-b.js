// =====================================================================
//  Exercices de fin de leçon — B1 et B2.
//  trou('… {réponse/autre} …', fr, en) · ordre(phrase, fr, en) · trad(fr, en, réponses…)
// =====================================================================
(function () {
  const X = window.EXOS = window.EXOS || {};
  const trou = (es, fr, en) => ({ t: 'trou', es, fr, en });
  const ordre = (es, fr, en) => ({ t: 'ordre', es, fr, en });
  const trad = (fr, en, ...rep) => ({ t: 'trad', src: { fr, en }, rep });

  // ============================== B1 ==============================
  X['b1-perfecto'] = [
    trou('Esta mañana {he} desayunado muy tarde.', 'Ce matin, j’ai pris mon petit-déjeuner très tard.', 'This morning I had breakfast very late.'),
    trou('¿Alguna vez {has} estado en Perú?', 'Es-tu déjà allé au Pérou ?', 'Have you ever been to Peru?'),
    trou('Todavía no hemos {visto} la película.', 'Nous n’avons pas encore vu le film.', 'We haven’t seen the film yet.'),
    trou('¿Quién ha {abierto} la ventana?', 'Qui a ouvert la fenêtre ?', 'Who opened the window?'),
    trou('Este año {han} subido los precios.', 'Cette année, les prix ont augmenté.', 'This year prices have gone up.'),
    trou('Ya he {hecho} los deberes.', 'J’ai déjà fait mes devoirs.', 'I’ve already done my homework.'),
    ordre('Nunca he comido algo tan picante.', 'Je n’ai jamais mangé quelque chose d’aussi épicé.', 'I’ve never eaten anything so spicy.'),
    ordre('¿Qué te ha dicho el médico?', 'Que t’a dit le médecin ?', 'What did the doctor tell you?'),
    trad('Je n’ai pas encore fini.', 'I haven’t finished yet.', 'Todavía no he terminado.', 'Aún no he terminado.', 'No he terminado todavía.', 'Todavía no he acabado.'),
    trad('Ils ont écrit une lettre.', 'They have written a letter.', 'Han escrito una carta.', 'Ellos han escrito una carta.'),
  ];

  X['b1-subjuntivo'] = [
    trou('Quiero que {vengas} a mi fiesta.', 'Je veux que tu viennes à ma fête.', 'I want you to come to my party.'),
    trou('Ojalá {haga} buen tiempo mañana.', 'Pourvu qu’il fasse beau demain.', 'I hope the weather is good tomorrow.'),
    trou('Me alegro de que {estés} mejor.', 'Je suis content que tu ailles mieux.', 'I’m glad you’re feeling better.'),
    trou('Cuando {llegues}, llámame.', 'Quand tu arriveras, appelle-moi.', 'When you arrive, call me.'),
    trou('Es importante que {estudiemos} cada día.', 'Il est important que nous étudiions chaque jour.', 'It’s important that we study every day.'),
    trou('Espero que te {guste} el regalo.', 'J’espère que le cadeau te plaira.', 'I hope you like the present.'),
    ordre('Mis padres quieren que sea médico.', 'Mes parents veulent que je sois médecin.', 'My parents want me to be a doctor.'),
    ordre('Te lo explico para que lo entiendas.', 'Je te l’explique pour que tu le comprennes.', 'I’m explaining it so that you understand.'),
    trad('Pourvu qu’il ne pleuve pas !', 'I hope it doesn’t rain!', '¡Ojalá no llueva!', 'Ojalá que no llueva.'),
    trad('Je doute qu’elle le sache.', 'I doubt she knows it.', 'Dudo que lo sepa.', 'Dudo que ella lo sepa.'),
  ];

  X['b1-pronombres'] = [
    trou('¿Tienes el libro? — Sí, {lo} tengo.', 'Tu as le livre ? — Oui, je l’ai.', 'Do you have the book? — Yes, I have it.'),
    trou('¿Has visto a María? — Sí, {la} he visto.', 'Tu as vu María ? — Oui, je l’ai vue.', 'Have you seen María? — Yes, I’ve seen her.'),
    trou('{Le} di un regalo a mi madre.', 'J’ai donné un cadeau à ma mère.', 'I gave my mother a present.'),
    trou('¿Me das la sal? — Sí, ahora te {la} doy.', 'Tu me passes le sel ? — Oui, je te le donne.', 'Can you pass me the salt? — Yes, here you are.'),
    trou('Quiero el regalo para Juan: {se} lo compro mañana.', 'Je veux le cadeau pour Juan : je le lui achète demain.', 'I want the present for Juan: I’ll buy it for him tomorrow.'),
    trou('Las llaves… ¿dónde {las} has puesto?', 'Les clés… où les as-tu mises ?', 'The keys… where did you put them?'),
    ordre('Se lo he dicho a mi jefe.', 'Je l’ai dit à mon chef.', 'I’ve told my boss.'),
    ordre('No te lo puedo explicar ahora.', 'Je ne peux pas te l’expliquer maintenant.', 'I can’t explain it to you now.'),
    trad('Je le lui ai donné.', 'I gave it to him.', 'Se lo di.', 'Se lo he dado.'),
    trad('Dis-le-moi !', 'Tell me!', '¡Dímelo!', 'Dímelo.'),
  ];

  X['b1-condicional'] = [
    trou('¿{Podrías} ayudarme, por favor?', 'Pourrais-tu m’aider, s’il te plaît ?', 'Could you help me, please?'),
    trou('Yo en tu lugar {hablaría} con él.', 'À ta place, je parlerais avec lui.', 'If I were you, I’d talk to him.'),
    trou('Me {gustaría} viajar a Bolivia.', 'J’aimerais voyager en Bolivie.', 'I’d like to travel to Bolivia.'),
    trou('{Deberías} dormir más.', 'Tu devrais dormir plus.', 'You should sleep more.'),
    trou('No vino a clase; {estaría} enfermo.', 'Il n’est pas venu en cours ; il devait être malade.', 'He didn’t come to class; he must have been ill.'),
    trou('¿Qué {harías} con un millón de dólares?', 'Que ferais-tu avec un million de dollars ?', 'What would you do with a million dollars?'),
    ordre('Nosotros iríamos contigo con mucho gusto.', 'Nous irions avec toi avec grand plaisir.', 'We would gladly go with you.'),
    ordre('¿Te importaría cerrar la puerta?', 'Ça te dérangerait de fermer la porte ?', 'Would you mind closing the door?'),
    trad('Je voudrais un verre d’eau.', 'I’d like a glass of water.', 'Quisiera un vaso de agua.', 'Querría un vaso de agua.', 'Me gustaría un vaso de agua.'),
    trad('Il serait mieux de partir tôt.', 'It would be better to leave early.', 'Sería mejor salir temprano.', 'Sería mejor irse temprano.', 'Sería mejor salir pronto.'),
  ];

  X['b1-imperativo'] = [
    trou('{Abre} la ventana, por favor. (tú)', 'Ouvre la fenêtre, s’il te plaît.', 'Open the window, please.'),
    trou('No {toques} eso. (tú)', 'Ne touche pas à ça.', 'Don’t touch that.'),
    trou('{Ven} aquí ahora mismo. (tú, venir)', 'Viens ici tout de suite.', 'Come here right now.'),
    trou('{Siéntese}, por favor. (usted)', 'Asseyez-vous, s’il vous plaît.', 'Sit down, please.'),
    trou('No te {preocupes}.', 'Ne t’inquiète pas.', 'Don’t worry.'),
    trou('{Haz} los deberes antes de cenar. (tú, hacer)', 'Fais tes devoirs avant le dîner.', 'Do your homework before dinner.'),
    ordre('Gire a la derecha en el semáforo.', 'Tournez à droite au feu.', 'Turn right at the traffic lights.'),
    ordre('No me digas lo que tengo que hacer.', 'Ne me dis pas ce que je dois faire.', 'Don’t tell me what I have to do.'),
    trad('Dis-moi la vérité.', 'Tell me the truth.', 'Dime la verdad.'),
    trad('Ne le fais pas !', 'Don’t do it!', '¡No lo hagas!', 'No lo hagas.'),
  ];

  X['b1-relato'] = [
    trou('Cuando llegué, la película ya {había} empezado.', 'Quand je suis arrivé, le film avait déjà commencé.', 'When I arrived, the film had already started.'),
    trou('Nunca {había} visto el mar antes de ese viaje.', 'Je n’avais jamais vu la mer avant ce voyage.', 'I had never seen the sea before that trip.'),
    trou('{De} repente, se apagó la luz.', 'Soudain, la lumière s’est éteinte.', 'Suddenly the light went out.'),
    trou('Era una noche fría y {nevaba} mucho.', 'C’était une nuit froide et il neigeait beaucoup.', 'It was a cold night and it was snowing hard.'),
    trou('Al {final}, todo salió bien.', 'À la fin, tout s’est bien passé.', 'In the end, everything turned out well.'),
    trou('Me dijo que ya {había} comido.', 'Il m’a dit qu’il avait déjà mangé.', 'He told me he had already eaten.'),
    ordre('Mientras caminaba por el parque, vi a un viejo amigo.', 'Pendant que je marchais dans le parc, j’ai vu un vieil ami.', 'While I was walking in the park, I saw an old friend.'),
    ordre('Había una vez un rey muy triste.', 'Il était une fois un roi très triste.', 'Once upon a time there was a very sad king.'),
    trad('Nous avions déjà dîné.', 'We had already had dinner.', 'Ya habíamos cenado.', 'Habíamos cenado ya.'),
    trad('Il faisait nuit quand il est arrivé.', 'It was dark when he arrived.', 'Era de noche cuando llegó.', 'Era de noche cuando él llegó.'),
  ];

  // ============================== B2 ==============================
  X['b2-subjuntivo-opinion'] = [
    trou('Creo que {tienes} razón.', 'Je crois que tu as raison.', 'I think you’re right.'),
    trou('No creo que {tengas} razón.', 'Je ne crois pas que tu aies raison.', 'I don’t think you’re right.'),
    trou('Busco un piso que {tenga} terraza.', 'Je cherche un appartement qui ait une terrasse.', 'I’m looking for a flat that has a terrace.'),
    trou('Tengo un amigo que {habla} cinco idiomas.', 'J’ai un ami qui parle cinq langues.', 'I have a friend who speaks five languages.'),
    trou('Aunque {llueva}, saldremos.', 'Même s’il pleut, nous sortirons.', 'Even if it rains, we’ll go out.'),
    trou('Es evidente que el clima {está} cambiando.', 'Il est évident que le climat est en train de changer.', 'It’s obvious the climate is changing.'),
    ordre('No es verdad que sea tan difícil.', 'Ce n’est pas vrai que ce soit si difficile.', 'It’s not true that it’s so hard.'),
    ordre('No hay nadie que lo sepa.', 'Il n’y a personne qui le sache.', 'There’s nobody who knows.'),
    trad('Je ne pense pas qu’il vienne.', 'I don’t think he’ll come.', 'No creo que venga.', 'No pienso que venga.', 'No creo que él venga.'),
    trad('Il est possible qu’il pleuve.', 'It may rain.', 'Es posible que llueva.', 'Puede que llueva.'),
  ];

  X['b2-si'] = [
    trou('Si {tengo} tiempo, te llamo.', 'Si j’ai le temps, je t’appelle.', 'If I have time, I’ll call you.'),
    trou('Si {tuviera} dinero, viajaría más.', 'Si j’avais de l’argent, je voyagerais plus.', 'If I had money, I’d travel more.'),
    trou('Si lo hubiera sabido, te lo {habría} dicho.', 'Si je l’avais su, je te l’aurais dit.', 'If I had known, I would have told you.'),
    trou('Si {fuera} tú, no lo haría.', 'Si j’étais toi, je ne le ferais pas.', 'If I were you, I wouldn’t do it.'),
    trou('Si {hubieras} estudiado, habrías aprobado.', 'Si tu avais étudié, tu aurais réussi.', 'If you had studied, you’d have passed.'),
    trou('Si llueve mañana, nos {quedaremos} en casa.', 'S’il pleut demain, nous resterons à la maison.', 'If it rains tomorrow, we’ll stay home.'),
    ordre('Si pudiera, viviría cerca del mar.', 'Si je pouvais, je vivrais près de la mer.', 'If I could, I’d live by the sea.'),
    ordre('¿Qué harías si ganaras la lotería?', 'Que ferais-tu si tu gagnais au loto ?', 'What would you do if you won the lottery?'),
    trad('S’il faisait beau, nous irions à la plage.', 'If the weather were nice, we’d go to the beach.', 'Si hiciera buen tiempo, iríamos a la playa.', 'Si hiciese buen tiempo, iríamos a la playa.'),
    trad('Si j’étais riche, j’achèterais une maison.', 'If I were rich, I’d buy a house.', 'Si fuera rico, compraría una casa.', 'Si fuera rica, compraría una casa.', 'Si fuese rico, compraría una casa.'),
  ];

  X['b2-estilo-indirecto'] = [
    trou('«Estoy cansado.» → Dice que {está} cansado.', '« Je suis fatigué. » → Il dit qu’il est fatigué.', '“I’m tired.” → He says he’s tired.'),
    trou('«Estoy cansado.» → Dijo que {estaba} cansado.', '« Je suis fatigué. » → Il a dit qu’il était fatigué.', '“I’m tired.” → He said he was tired.'),
    trou('«Iré mañana.» → Dijo que {iría} al día siguiente.', '« J’irai demain. » → Il a dit qu’il irait le lendemain.', '“I’ll go tomorrow.” → He said he’d go the next day.'),
    trou('«¿Vienes?» → Me preguntó {si} iba.', '« Tu viens ? » → Il m’a demandé si je venais.', '“Are you coming?” → He asked if I was coming.'),
    trou('«Cierra la puerta.» → Me pidió que {cerrara/cerrase} la puerta.', '« Ferme la porte. » → Il m’a demandé de fermer la porte.', '“Close the door.” → He asked me to close the door.'),
    trou('«He terminado.» → Dijo que {había} terminado.', '« J’ai fini. » → Il a dit qu’il avait fini.', '“I’ve finished.” → He said he had finished.'),
    ordre('Me preguntó dónde vivía yo.', 'Il m’a demandé où j’habitais.', 'He asked me where I lived.'),
    ordre('Nos dijo que no lo sabía.', 'Il nous a dit qu’il ne le savait pas.', 'He told us he didn’t know.'),
    trad('Elle a dit qu’elle viendrait.', 'She said she would come.', 'Dijo que vendría.', 'Ella dijo que vendría.'),
    trad('Il m’a demandé quelle heure il était.', 'He asked me what time it was.', 'Me preguntó qué hora era.'),
  ];

  X['b2-pasiva'] = [
    trou('Aquí se {habla} español.', 'Ici, on parle espagnol.', 'Spanish is spoken here.'),
    trou('Se {venden} pisos.', 'Appartements à vendre.', 'Flats for sale.'),
    trou('El puente fue {construido} en 1900.', 'Le pont a été construit en 1900.', 'The bridge was built in 1900.'),
    trou('La novela fue {escrita} por García Márquez.', 'Le roman a été écrit par García Márquez.', 'The novel was written by García Márquez.'),
    trou('En España se {cena} muy tarde.', 'En Espagne, on dîne très tard.', 'In Spain people have dinner very late.'),
    trou('Se {buscan} camareros con experiencia.', 'On recherche des serveurs expérimentés.', 'Experienced waiters wanted.'),
    ordre('Las cartas fueron enviadas ayer.', 'Les lettres ont été envoyées hier.', 'The letters were sent yesterday.'),
    ordre('Se dice que va a nevar.', 'On dit qu’il va neiger.', 'They say it’s going to snow.'),
    trad('On ne peut pas fumer ici.', 'You can’t smoke here.', 'No se puede fumar aquí.', 'Aquí no se puede fumar.'),
    trad('Le musée a été inauguré en 2005.', 'The museum was opened in 2005.', 'El museo fue inaugurado en 2005.', 'El museo se inauguró en 2005.'),
  ];

  X['b2-conectores'] = [
    trou('Estudió mucho; {sin} embargo, suspendió.', 'Il a beaucoup étudié ; pourtant, il a échoué.', 'He studied hard; however, he failed.'),
    trou('No fui a la fiesta {porque} estaba enfermo.', 'Je ne suis pas allé à la fête parce que j’étais malade.', 'I didn’t go to the party because I was ill.'),
    trou('{Además}, el precio es muy razonable.', 'En plus, le prix est très raisonnable.', 'Besides, the price is very reasonable.'),
    trou('Llovía mucho; {por} eso nos quedamos en casa.', 'Il pleuvait beaucoup ; c’est pourquoi nous sommes restés à la maison.', 'It was pouring; that’s why we stayed in.'),
    trou('{Aunque} es caro, lo voy a comprar.', 'Bien que ce soit cher, je vais l’acheter.', 'Although it’s expensive, I’m going to buy it.'),
    trou('En {primer} lugar, quiero agradecerles su presencia.', 'En premier lieu, je veux vous remercier de votre présence.', 'First of all, I’d like to thank you for coming.'),
    ordre('Por un lado es barato, por otro es lento.', 'D’un côté c’est bon marché, de l’autre c’est lent.', 'On the one hand it’s cheap, on the other it’s slow.'),
    ordre('En conclusión, debemos actuar cuanto antes.', 'En conclusion, nous devons agir au plus vite.', 'In conclusion, we must act as soon as possible.'),
    trad('Malgré la pluie, nous sommes sortis.', 'Despite the rain, we went out.', 'A pesar de la lluvia, salimos.', 'Pese a la lluvia, salimos.'),
    trad('Par conséquent, il faut changer.', 'Therefore, we must change.', 'Por lo tanto, hay que cambiar.', 'Por consiguiente, hay que cambiar.', 'Por tanto, hay que cambiar.'),
  ];

  X['b2-perifrasis'] = [
    trou('{Acabo} de llegar a casa.', 'Je viens d’arriver à la maison.', 'I’ve just got home.'),
    trou('Llevo dos años {estudiando} español.', 'J’étudie l’espagnol depuis deux ans.', 'I’ve been studying Spanish for two years.'),
    trou('{Dejé} de fumar el año pasado.', 'J’ai arrêté de fumer l’année dernière.', 'I quit smoking last year.'),
    trou('Sigue {lloviendo}.', 'Il continue de pleuvoir.', 'It’s still raining.'),
    trou('{Volví} a leer el libro.', 'J’ai relu le livre.', 'I read the book again.'),
    trou('Tengo que {terminar} el informe hoy.', 'Je dois finir le rapport aujourd’hui.', 'I have to finish the report today.'),
    ordre('Estamos a punto de salir.', 'Nous sommes sur le point de partir.', 'We’re about to leave.'),
    ordre('Llevo tres horas esperando el autobús.', 'J’attends le bus depuis trois heures.', 'I’ve been waiting for the bus for three hours.'),
    trad('Elle s’est mise à pleurer.', 'She started crying.', 'Se puso a llorar.', 'Ella se puso a llorar.', 'Empezó a llorar.', 'Comenzó a llorar.'),
    trad('J’ai l’habitude de me lever tôt.', 'I usually get up early.', 'Suelo levantarme temprano.', 'Suelo levantarme pronto.', 'Yo suelo levantarme temprano.'),
  ];
})();
