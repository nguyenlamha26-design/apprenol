// =====================================================================
//  Exercices de fin de leçon — série 3 (A1 → C1) : 3 exercices de plus par leçon.
//  trou('… {réponse/autre} …', fr, en) · ordre(phrase, fr, en) · trad(fr, en, réponses…)
// =====================================================================
(function () {
  const X = window.EXOS = window.EXOS || {};
  const trou = (es, fr, en) => ({ t: 'trou', es, fr, en });
  const ordre = (es, fr, en) => ({ t: 'ordre', es, fr, en });
  const trad = (fr, en, ...rep) => ({ t: 'trad', src: { fr, en }, rep });
  const plus = (id, liste) => { X[id] = (X[id] || []).concat(liste); };

  // ------------------------------------------------------------------ A1
  plus('a1-saludos', [
    trou('—¿Cómo {estás}? —Muy bien, gracias.', '— Comment vas-tu ? — Très bien, merci.', '—How are you? —Very well, thanks.'),
    ordre('Encantado de conocerte, Marta.', 'Enchanté de te connaître, Marta.', 'Nice to meet you, Marta.'),
    trad('À demain !', 'See you tomorrow!', '¡Hasta mañana!'),
  ]);
  plus('a1-pronunciacion', [
    trou('La palabra «{árbol}» lleva tilde en la a. (arbol)', 'Le mot « árbol » porte un accent sur le a.', 'The word “árbol” has an accent on the a.'),
    trou('La letra «ñ» se llama {eñe}.', 'La lettre « ñ » s’appelle eñe.', 'The letter “ñ” is called eñe.'),
    ordre('¿Cómo se escribe tu apellido?', 'Comment s’écrit ton nom de famille ?', 'How do you spell your surname?'),
  ]);
  plus('a1-genero', [
    trou('Tengo {unas} gafas nuevas.', 'J’ai de nouvelles lunettes.', 'I have some new glasses.'),
    trou('{El} agua está fría.', 'L’eau est froide.', 'The water is cold.'),
    trad('les mains', 'the hands', 'las manos'),
  ]);
  plus('a1-ser-estar', [
    trou('Mi hermana {es} muy alta.', 'Ma sœur est très grande.', 'My sister is very tall.'),
    trou('Hoy {estoy} cansado.', 'Aujourd’hui, je suis fatigué.', 'Today I’m tired.'),
    trad('Le café est froid.', 'The coffee is cold.', 'El café está frío.'),
  ]);
  plus('a1-presente', [
    trou('Mis padres {trabajan} en un hospital. (trabajar)', 'Mes parents travaillent dans un hôpital.', 'My parents work in a hospital.'),
    trou('¿Tú {bebes} café por la mañana? (beber)', 'Tu bois du café le matin ?', 'Do you drink coffee in the morning?'),
    ordre('Nosotros vivimos cerca del parque.', 'Nous habitons près du parc.', 'We live near the park.'),
  ]);
  plus('a1-gustar', [
    trou('A mi madre le {gustan} las flores.', 'Ma mère aime les fleurs.', 'My mother likes flowers.'),
    trou('¿A vosotros os {gusta} bailar?', 'Vous aimez danser ?', 'Do you like dancing?'),
    trad('Nous aimons le chocolat.', 'We like chocolate.', 'Nos gusta el chocolate.', 'A nosotros nos gusta el chocolate.'),
  ]);
  plus('a1-numeros', [
    trou('Son las tres y {media}.', 'Il est trois heures et demie.', 'It’s half past three.'),
    trou('Mi cumpleaños es el {quince} de agosto. (15)', 'Mon anniversaire est le quinze août.', 'My birthday is on the fifteenth of August.'),
    trad('Il est une heure.', 'It’s one o’clock.', 'Es la una.'),
  ]);
  plus('a1-posesivos', [
    trou('Estos son {nuestros} amigos.', 'Ce sont nos amis.', 'These are our friends.'),
    trou('¿Es {tuya} esta chaqueta?', 'Cette veste est à toi ?', 'Is this jacket yours?'),
    ordre('Aquella casa es de mis abuelos.', 'Cette maison-là est à mes grands-parents.', 'That house over there belongs to my grandparents.'),
  ]);
  plus('a1-preguntas', [
    trou('¿{Cuántos} hermanos tienes?', 'Combien de frères et sœurs as-tu ?', 'How many siblings do you have?'),
    trou('¿{Por qué} estudias español?', 'Pourquoi étudies-tu l’espagnol ?', 'Why are you studying Spanish?'),
    trad('Où est la gare ?', 'Where is the station?', '¿Dónde está la estación?', '¿Dónde está la estación de tren?'),
  ]);
  plus('a1-tener', [
    trou('Tengo {que} estudiar esta tarde.', 'Je dois étudier cet après-midi.', 'I have to study this afternoon.'),
    trou('¿Tienes {frío}? Cierra la ventana.', 'Tu as froid ? Ferme la fenêtre.', 'Are you cold? Close the window.'),
    trad('J’ai sommeil.', 'I’m sleepy.', 'Tengo sueño.'),
  ]);
  plus('a1-hay', [
    trou('En mi calle {hay} dos panaderías.', 'Dans ma rue, il y a deux boulangeries.', 'There are two bakeries on my street.'),
    trou('La farmacia {está} al lado del banco.', 'La pharmacie est à côté de la banque.', 'The chemist’s is next to the bank.'),
    ordre('¿Hay un cajero cerca de aquí?', 'Il y a un distributeur près d’ici ?', 'Is there a cash machine near here?'),
  ]);
  plus('a1-adjetivos', [
    trou('Tengo dos gatos {negros}. (negro)', 'J’ai deux chats noirs.', 'I have two black cats.'),
    trou('Es una {gran} ciudad. (grande)', 'C’est une grande ville.', 'It’s a great city.'),
    trad('une voiture rouge', 'a red car', 'un coche rojo', 'un carro rojo', 'un auto rojo'),
  ]);
  plus('a1-lugar', [
    trou('El gato está {debajo de} la mesa.', 'Le chat est sous la table.', 'The cat is under the table.'),
    trou('La lámpara está {encima de/sobre} la mesa.', 'La lampe est sur la table.', 'The lamp is on the table.'),
    ordre('El banco está enfrente del museo.', 'La banque est en face du musée.', 'The bank is opposite the museum.'),
  ]);
  plus('a1-frecuencia', [
    trou('{Nunca} como carne: soy vegetariana.', 'Je ne mange jamais de viande : je suis végétarienne.', 'I never eat meat: I’m vegetarian.'),
    trou('Voy al gimnasio dos {veces} por semana.', 'Je vais à la salle de sport deux fois par semaine.', 'I go to the gym twice a week.'),
    trad('Je lis souvent le soir.', 'I often read in the evening.', 'Leo a menudo por la noche.', 'A menudo leo por la noche.', 'Leo a menudo por la tarde.'),
  ]);

  // ------------------------------------------------------------------ A2
  plus('a2-irregulares', [
    trou('Yo no {sé} dónde está Pablo. (saber)', 'Je ne sais pas où est Pablo.', 'I don’t know where Pablo is.'),
    trou('¿{Puedes} ayudarme? (poder)', 'Tu peux m’aider ?', 'Can you help me?'),
    trad('Je fais mes devoirs.', 'I do my homework.', 'Hago los deberes.', 'Hago mis deberes.', 'Hago la tarea.'),
  ]);
  plus('a2-reflexivos', [
    trou('Los niños {se acuestan} a las nueve. (acostarse)', 'Les enfants se couchent à neuf heures.', 'The children go to bed at nine.'),
    trou('¿A qué hora {te levantas}? (levantarse)', 'À quelle heure te lèves-tu ?', 'What time do you get up?'),
    ordre('Me ducho antes de desayunar.', 'Je me douche avant le petit-déjeuner.', 'I shower before breakfast.'),
  ]);
  plus('a2-indefinido', [
    trou('Ayer {fuimos} al cine. (ir, nosotros)', 'Hier, nous sommes allés au cinéma.', 'Yesterday we went to the cinema.'),
    trou('¿Qué {hiciste} el fin de semana? (hacer)', 'Qu’as-tu fait ce week-end ?', 'What did you do at the weekend?'),
    trad('Elle a acheté une robe.', 'She bought a dress.', 'Compró un vestido.', 'Ella compró un vestido.'),
  ]);
  plus('a2-imperfecto', [
    trou('Cuando era niño, {jugaba} en la calle. (jugar)', 'Quand j’étais enfant, je jouais dans la rue.', 'When I was a child, I played in the street.'),
    trou('Antes mis abuelos {vivían} en el campo. (vivir)', 'Avant, mes grands-parents vivaient à la campagne.', 'My grandparents used to live in the country.'),
    ordre('Siempre íbamos a la playa en verano.', 'Nous allions toujours à la plage en été.', 'We always used to go to the beach in summer.'),
  ]);
  plus('a2-futuro', [
    trou('Mañana {voy a} visitar a mi tía.', 'Demain, je vais rendre visite à ma tante.', 'Tomorrow I’m going to visit my aunt.'),
    trou('El año que viene {viajaremos} a Chile. (viajar)', 'L’année prochaine, nous voyagerons au Chili.', 'Next year we’ll travel to Chile.'),
    trad('Il pleuvra demain.', 'It will rain tomorrow.', 'Mañana lloverá.', 'Lloverá mañana.'),
  ]);
  plus('a2-por-para', [
    trou('Gracias {por} tu ayuda.', 'Merci pour ton aide.', 'Thanks for your help.'),
    trou('Este regalo es {para} ti.', 'Ce cadeau est pour toi.', 'This present is for you.'),
    trou('Paseamos {por} el centro.', 'Nous nous promenons dans le centre.', 'We walk around the centre.'),
  ]);
  plus('a2-comparar', [
    trou('Mi hermano es {mayor} que yo.', 'Mon frère est plus âgé que moi.', 'My brother is older than me.'),
    trou('Este libro es {tan} interesante como el otro.', 'Ce livre est aussi intéressant que l’autre.', 'This book is as interesting as the other one.'),
    trad('C’est le meilleur restaurant de la ville.', 'It’s the best restaurant in town.', 'Es el mejor restaurante de la ciudad.'),
  ]);
  plus('a2-gerundio', [
    trou('Ahora mismo estoy {leyendo} una novela. (leer)', 'En ce moment, je lis un roman.', 'Right now I’m reading a novel.'),
    trou('Los niños están {durmiendo}. (dormir)', 'Les enfants sont en train de dormir.', 'The children are sleeping.'),
    ordre('¿Qué estás haciendo esta tarde?', 'Qu’est-ce que tu fais cet après-midi ?', 'What are you doing this afternoon?'),
  ]);
  plus('a2-duracion', [
    trou('Vivo en Madrid {desde} 2020.', 'J’habite à Madrid depuis 2020.', 'I’ve lived in Madrid since 2020.'),
    trou('{Llevo} dos horas esperando.', 'Ça fait deux heures que j’attends.', 'I’ve been waiting for two hours.'),
    trad('J’étudie l’espagnol depuis un an.', 'I’ve been studying Spanish for a year.', 'Estudio español desde hace un año.', 'Llevo un año estudiando español.', 'Hace un año que estudio español.'),
  ]);
  plus('a2-muy-mucho', [
    trou('Hace {mucho} calor hoy.', 'Il fait très chaud aujourd’hui.', 'It’s very hot today.'),
    trou('La película es {muy} buena.', 'Le film est très bon.', 'The film is very good.'),
    trou('Hablas español muy {bien}.', 'Tu parles très bien espagnol.', 'You speak Spanish very well.'),
  ]);
  plus('a2-contraste-pasado', [
    trou('{Llovía} cuando salí de casa. (llover)', 'Il pleuvait quand je suis sorti de chez moi.', 'It was raining when I left home.'),
    trou('Mientras cocinaba, {sonó} el teléfono. (sonar)', 'Pendant que je cuisinais, le téléphone a sonné.', 'While I was cooking, the phone rang.'),
    ordre('Estaba cansado y me fui a dormir.', 'J’étais fatigué et je suis allé dormir.', 'I was tired and I went to bed.'),
  ]);
  plus('a2-obligacion', [
    trou('{Hay que} llevar casco en la obra.', 'Il faut porter un casque sur le chantier.', 'You have to wear a helmet on the building site.'),
    trou('Los alumnos {deben} llegar puntuales. (deber)', 'Les élèves doivent arriver à l’heure.', 'Students must arrive on time.'),
    trad('Tu n’as pas besoin de venir.', 'You don’t need to come.', 'No tienes que venir.', 'No hace falta que vengas.', 'No necesitas venir.'),
  ]);
  plus('a2-a-personal', [
    trou('Conozco {a} tu hermana.', 'Je connais ta sœur.', 'I know your sister.'),
    trou('Busco {un} piso cerca del trabajo.', 'Je cherche un appartement près du travail.', 'I’m looking for a flat near work.'),
    trad('J’attends Pedro.', 'I’m waiting for Pedro.', 'Espero a Pedro.', 'Estoy esperando a Pedro.'),
  ]);
  plus('a2-soler', [
    trou('Los domingos {suelo} comer con mis padres.', 'Le dimanche, je mange d’habitude avec mes parents.', 'On Sundays I usually have lunch with my parents.'),
    trou('¿Qué {sueles} hacer en vacaciones?', 'Que fais-tu d’habitude en vacances ?', 'What do you usually do on holiday?'),
    ordre('En invierno solíamos ir a esquiar.', 'En hiver, nous avions l’habitude d’aller skier.', 'In winter we used to go skiing.'),
  ]);

  // ------------------------------------------------------------------ B1
  plus('b1-perfecto', [
    trou('Este año {hemos viajado} mucho. (viajar)', 'Cette année, nous avons beaucoup voyagé.', 'This year we’ve travelled a lot.'),
    trou('El verano pasado {estuve} en Perú. (estar)', 'L’été dernier, j’étais au Pérou.', 'Last summer I was in Peru.'),
    trad('Je n’ai jamais vu la neige.', 'I’ve never seen snow.', 'Nunca he visto la nieve.', 'No he visto nunca la nieve.'),
  ]);
  plus('b1-subjuntivo', [
    trou('Es importante que {descanses}. (descansar)', 'Il est important que tu te reposes.', 'It’s important that you rest.'),
    trou('Ojalá {vengan} todos a la fiesta. (venir)', 'Pourvu qu’ils viennent tous à la fête.', 'I hope they all come to the party.'),
    trad('Je doute qu’il soit chez lui.', 'I doubt he’s at home.', 'Dudo que esté en casa.', 'Dudo que esté en su casa.'),
  ]);
  plus('b1-pronombres', [
    trou('—¿Le diste el libro a Ana? —Sí, {se lo} di ayer.', '— Tu as donné le livre à Ana ? — Oui, je le lui ai donné hier.', '—Did you give Ana the book? —Yes, I gave it to her yesterday.'),
    trou('Estas gafas no son mías; {las} encontré en el tren.', 'Ces lunettes ne sont pas à moi ; je les ai trouvées dans le train.', 'These glasses aren’t mine; I found them on the train.'),
    ordre('¿Me lo puedes explicar otra vez?', 'Tu peux me l’expliquer encore une fois ?', 'Can you explain it to me again?'),
  ]);
  plus('b1-condicional', [
    trou('¿{Podría} hablar con la directora? (poder)', 'Pourrais-je parler à la directrice ?', 'Could I speak to the director?'),
    trou('Yo en tu lugar no {diría} nada. (decir)', 'À ta place, je ne dirais rien.', 'In your place I wouldn’t say anything.'),
    trad('J’aimerais vivre au bord de la mer.', 'I’d like to live by the sea.', 'Me gustaría vivir cerca del mar.', 'Me gustaría vivir junto al mar.', 'Me gustaría vivir en la costa.'),
  ]);
  plus('b1-imperativo', [
    trou('{Ven} aquí ahora mismo. (venir, tú)', 'Viens ici tout de suite.', 'Come here right now.'),
    trou('No {toques} eso, está caliente. (tocar, tú)', 'Ne touche pas à ça, c’est chaud.', 'Don’t touch that, it’s hot.'),
    trad('Asseyez-vous, s’il vous plaît. (usted)', 'Sit down, please. (formal)', 'Siéntese, por favor.'),
  ]);
  plus('b1-relato', [
    trou('Era una noche oscura y {hacía} mucho viento. (hacer)', 'C’était une nuit sombre et il y avait beaucoup de vent.', 'It was a dark night and it was very windy.'),
    trou('De repente, alguien {llamó} a la puerta. (llamar)', 'Soudain, quelqu’un a frappé à la porte.', 'Suddenly someone knocked at the door.'),
    ordre('Al final todo salió bien.', 'Finalement, tout s’est bien passé.', 'In the end everything turned out fine.'),
  ]);
  plus('b1-relativos', [
    trou('La chica {que} vive arriba es médica.', 'La fille qui habite au-dessus est médecin.', 'The girl who lives upstairs is a doctor.'),
    trou('Ese es el pueblo {donde} nací.', 'C’est le village où je suis né.', 'That’s the village where I was born.'),
    trad('Ce que tu dis est vrai.', 'What you say is true.', 'Lo que dices es verdad.', 'Lo que dices es cierto.'),
  ]);
  plus('b1-indefinidos', [
    trou('No hay {nadie} en la oficina.', 'Il n’y a personne au bureau.', 'There’s nobody in the office.'),
    trou('¿Tienes {algún} libro en español?', 'Tu as un livre en espagnol ?', 'Do you have any book in Spanish?'),
    trad('Je n’ai rien mangé.', 'I haven’t eaten anything.', 'No he comido nada.', 'No comí nada.'),
  ]);
  plus('b1-cambio', [
    trou('Cuando le vio, {se puso} rojo.', 'Quand il l’a vu, il est devenu rouge.', 'When he saw him, he went red.'),
    trou('Después del accidente {se quedó} ciego.', 'Après l’accident, il est devenu aveugle.', 'After the accident he went blind.'),
    ordre('Mi primo se hizo médico.', 'Mon cousin est devenu médecin.', 'My cousin became a doctor.'),
  ]);
  plus('b1-pluscuamperfecto', [
    trou('Cuando llegué, la película ya {había empezado}. (empezar)', 'Quand je suis arrivé, le film avait déjà commencé.', 'When I arrived, the film had already started.'),
    trou('Nunca {había comido} pulpo antes. (comer, yo)', 'Je n’avais jamais mangé de poulpe avant.', 'I had never eaten octopus before.'),
    trad('Elle avait oublié ses clés.', 'She had forgotten her keys.', 'Había olvidado sus llaves.', 'Se le habían olvidado las llaves.', 'Ella había olvidado sus llaves.'),
  ]);
  plus('b1-adjetivos-ser-estar', [
    trou('Este niño {es} muy listo: saca buenas notas.', 'Cet enfant est très intelligent : il a de bonnes notes.', 'This child is very clever: he gets good marks.'),
    trou('¿{Estás} listo? Nos vamos ya.', 'Tu es prêt ? On s’en va.', 'Are you ready? We’re leaving now.'),
    trad('La pomme est verte (pas mûre).', 'The apple is unripe.', 'La manzana está verde.'),
  ]);
  plus('b1-preposiciones', [
    trou('Salimos {hacia} Toledo a las ocho.', 'Nous partons vers Tolède à huit heures.', 'We’re leaving for Toledo at eight.'),
    trou('Trabajo {desde} las nueve {hasta} las cinco.', 'Je travaille de neuf heures à dix-sept heures.', 'I work from nine to five.'),
    ordre('Fuimos de Madrid a Sevilla en tren.', 'Nous sommes allés de Madrid à Séville en train.', 'We went from Madrid to Seville by train.'),
  ]);
  plus('b1-exclamaciones', [
    trou('¡{Qué} bonito es este pueblo!', 'Que ce village est joli !', 'How pretty this village is!'),
    trou('¡{Cuánta} gente hay hoy!', 'Que de monde aujourd’hui !', 'What a lot of people there are today!'),
    trad('Quelle chance !', 'How lucky!', '¡Qué suerte!'),
  ]);

  // ------------------------------------------------------------------ B2
  plus('b2-subjuntivo-opinion', [
    trou('No creo que {sea} tan difícil. (ser)', 'Je ne crois pas que ce soit si difficile.', 'I don’t think it’s that difficult.'),
    trou('Busco un piso que {tenga} terraza. (tener)', 'Je cherche un appartement qui ait une terrasse.', 'I’m looking for a flat with a terrace.'),
    trad('Il est possible qu’il pleuve.', 'It may rain.', 'Es posible que llueva.', 'Puede que llueva.'),
  ]);
  plus('b2-si', [
    trou('Si {tuviera} tiempo, aprendería japonés. (tener)', 'Si j’avais le temps, j’apprendrais le japonais.', 'If I had time, I’d learn Japanese.'),
    trou('Si me hubieras avisado, te {habría} ayudado.', 'Si tu m’avais prévenu, je t’aurais aidé.', 'If you’d told me, I would have helped you.'),
    ordre('Si llueve, nos quedaremos en casa.', 'S’il pleut, nous resterons à la maison.', 'If it rains, we’ll stay at home.'),
  ]);
  plus('b2-estilo-indirecto', [
    trou('Me dijo que {estaba} muy cansado. («Estoy muy cansado»)', 'Il m’a dit qu’il était très fatigué.', 'He told me he was very tired.'),
    trou('Me pidió que lo {llamara/llamase}. («Llámame»)', 'Il m’a demandé de l’appeler.', 'He asked me to call him.'),
    trad('Elle a dit qu’elle viendrait demain.', 'She said she would come tomorrow.', 'Dijo que vendría mañana.', 'Ella dijo que vendría mañana.', 'Dijo que vendría al día siguiente.'),
  ]);
  plus('b2-pasiva', [
    trou('El puente {fue construido} en 1890. (construir)', 'Le pont a été construit en 1890.', 'The bridge was built in 1890.'),
    trou('Aquí {se habla} español e inglés.', 'Ici, on parle espagnol et anglais.', 'Spanish and English are spoken here.'),
    trad('On vend des appartements.', 'Flats for sale.', 'Se venden pisos.', 'Se venden apartamentos.'),
  ]);
  plus('b2-conectores', [
    trou('Estudió mucho; {sin embargo/no obstante}, suspendió.', 'Il a beaucoup étudié ; pourtant, il a échoué.', 'He studied a lot; however, he failed.'),
    trou('Llovía mucho; {por lo tanto/por eso/por consiguiente}, cancelaron el partido.', 'Il pleuvait beaucoup ; c’est pourquoi le match a été annulé.', 'It was raining hard; therefore, the match was cancelled.'),
    ordre('Aunque estaba cansada, siguió trabajando.', 'Bien qu’elle soit fatiguée, elle a continué à travailler.', 'Although she was tired, she kept working.'),
  ]);
  plus('b2-perifrasis', [
    trou('{Acabo de} llegar a casa.', 'Je viens d’arriver à la maison.', 'I’ve just got home.'),
    trou('{Dejé de} fumar hace tres años.', 'J’ai arrêté de fumer il y a trois ans.', 'I stopped smoking three years ago.'),
    trad('Il s’est mis à pleuvoir.', 'It started to rain.', 'Empezó a llover.', 'Se puso a llover.', 'Comenzó a llover.'),
  ]);
  plus('b2-concordancia', [
    trou('Quería que {vinieras/vinieses} conmigo. (venir)', 'Je voulais que tu viennes avec moi.', 'I wanted you to come with me.'),
    trou('Me alegra que {hayas aprobado}. (aprobar)', 'Je suis content que tu aies réussi.', 'I’m glad you passed.'),
    ordre('Le pedí que no dijera nada.', 'Je lui ai demandé de ne rien dire.', 'I asked him not to say anything.'),
  ]);
  plus('b2-preposiciones', [
    trou('Mi abuela siempre se acuerda {de} mi cumpleaños.', 'Ma grand-mère se souvient toujours de mon anniversaire.', 'My grandmother always remembers my birthday.'),
    trou('Este pastel sabe {a} naranja.', 'Ce gâteau a un goût d’orange.', 'This cake tastes of orange.'),
    trad('Je compte sur toi.', 'I’m counting on you.', 'Cuento contigo.'),
  ]);
  plus('b2-hipotesis', [
    trou('Para el lunes ya {habré terminado} el proyecto. (terminar)', 'D’ici lundi, j’aurai déjà terminé le projet.', 'By Monday I’ll have finished the project.'),
    trou('Yo que tú no lo {habría hecho}. (hacer)', 'À ta place, je ne l’aurais pas fait.', 'If I were you, I wouldn’t have done it.'),
    trad('Elle aura oublié.', 'She must have forgotten.', 'Se le habrá olvidado.', 'Lo habrá olvidado.', 'Habrá olvidado.'),
  ]);
  plus('b2-se', [
    trou('{Se me} rompió el vaso sin querer.', 'J’ai cassé le verre sans faire exprès.', 'I accidentally broke the glass.'),
    trou('Juan y Ana {se} quieren mucho.', 'Juan et Ana s’aiment beaucoup.', 'Juan and Ana love each other very much.'),
    ordre('Se comió toda la tarta él solo.', 'Il a mangé tout le gâteau à lui seul.', 'He ate the whole cake by himself.'),
  ]);
  plus('b2-conjetura', [
    trou('—¿Qué hora es? —No sé, {serán} las diez. (ser)', '— Quelle heure est-il ? — Je ne sais pas, il doit être dix heures.', '—What time is it? —I don’t know, it must be about ten.'),
    trou('No vino ayer; {estaría} enfermo. (estar)', 'Il n’est pas venu hier ; il devait être malade.', 'He didn’t come yesterday; he must have been ill.'),
    trad('Il doit avoir environ quarante ans.', 'He must be about forty.', 'Tendrá unos cuarenta años.', 'Debe de tener unos cuarenta años.'),
  ]);
  plus('b2-lo-neutro', [
    trou('{Lo} bueno de vivir aquí es el clima.', 'Ce qui est bien quand on vit ici, c’est le climat.', 'The good thing about living here is the weather.'),
    trou('No sabes {lo} difícil que es.', 'Tu ne sais pas à quel point c’est difficile.', 'You don’t know how hard it is.'),
    trad('Le pire, c’est l’attente.', 'The worst thing is the wait.', 'Lo peor es la espera.', 'Lo peor es esperar.'),
  ]);
  plus('b2-temporales', [
    trou('Cuando {llegues}, llámame. (llegar)', 'Quand tu arriveras, appelle-moi.', 'When you arrive, call me.'),
    trou('Cuando {llegué}, ya no había nadie. (llegar)', 'Quand je suis arrivé, il n’y avait plus personne.', 'When I arrived, there was nobody left.'),
    ordre('Avísame en cuanto sepas algo.', 'Préviens-moi dès que tu sais quelque chose.', 'Let me know as soon as you hear anything.'),
  ]);

  // ------------------------------------------------------------------ C1
  plus('c1-matices', [
    trou('Aunque {llueva} mañana, iremos de excursión. (llover — ce n’est pas sûr)', 'Même s’il pleut demain, nous irons en excursion.', 'Even if it rains tomorrow, we’ll go on the trip.'),
    trou('Aunque {llueve}, salimos a pasear. (llover — c’est un fait)', 'Bien qu’il pleuve, nous sortons nous promener.', 'Although it’s raining, we’re going out for a walk.'),
    trad('Le fait qu’il ne soit pas venu ne veut rien dire.', 'The fact that he didn’t come means nothing.', 'El hecho de que no haya venido no significa nada.', 'El hecho de que no viniera no significa nada.', 'Que no haya venido no significa nada.'),
  ]);
  plus('c1-variantes', [
    trou('En Argentina se dice «vos {tenés}» en lugar de «tú tienes».', 'En Argentine, on dit « vos tenés » au lieu de « tú tienes ».', 'In Argentina people say “vos tenés” instead of “tú tienes”.'),
    trou('En México, un autobús urbano se llama «{camión}».', 'Au Mexique, un bus urbain s’appelle « camión ».', 'In Mexico, a city bus is called a “camión”.'),
    trad('ordinateur (en Amérique latine)', 'computer (in Latin America)', 'la computadora', 'computadora', 'el computador', 'computador'),
  ]);
  plus('c1-modismos', [
    trou('No le hagas caso, te está tomando el {pelo}.', 'Ne l’écoute pas, il te fait marcher.', 'Don’t listen to him, he’s pulling your leg.'),
    trou('Este examen es pan {comido}.', 'Cet examen, c’est du gâteau.', 'This exam is a piece of cake.'),
    trad('J’ai fait une gaffe.', 'I put my foot in it.', 'He metido la pata.', 'Metí la pata.'),
  ]);
  plus('c1-marcadores', [
    trou('El proyecto es caro. {Ahora bien}, sus beneficios son enormes.', 'Le projet est cher. Cela dit, ses bénéfices sont énormes.', 'The project is expensive. That said, its benefits are huge.'),
    trou('No vino a la reunión; {es más}, ni siquiera avisó.', 'Il n’est pas venu à la réunion ; qui plus est, il n’a même pas prévenu.', 'He didn’t come to the meeting; what’s more, he didn’t even let us know.'),
    ordre('En resumidas cuentas, fue un éxito.', 'En somme, ce fut un succès.', 'All in all, it was a success.'),
  ]);
  plus('c1-falsos-amigos', [
    trou('Estoy {embarazada}: nacerá en mayo. (enceinte)', 'Je suis enceinte : il naîtra en mai.', 'I’m pregnant: the baby is due in May.'),
    trou('Tengo un {constipado} terrible. (un rhume)', 'J’ai un rhume terrible.', 'I have a terrible cold.'),
    trad('En fait, je ne suis pas d’accord.', 'Actually, I don’t agree.', 'En realidad, no estoy de acuerdo.', 'De hecho, no estoy de acuerdo.'),
  ]);
  plus('c1-registro', [
    trou('Le ruego que me {disculpe} el retraso. (disculpar)', 'Je vous prie de bien vouloir excuser mon retard.', 'Please excuse my delay.'),
    trou('Sin otro particular, le saluda {atentamente}.', 'Veuillez agréer mes salutations distinguées.', 'Yours faithfully.'),
    trad('Je vous remercie d’avance de votre attention.', 'Thank you in advance for your attention.', 'Le agradezco de antemano su atención.', 'Agradezco de antemano su atención.'),
  ]);
  plus('c1-enfasis', [
    trou('Fue en Granada {donde} nos conocimos.', 'C’est à Grenade que nous nous sommes connus.', 'It was in Granada that we met.'),
    trou('{Lo que} más me molesta es la impuntualidad.', 'Ce qui me dérange le plus, c’est le manque de ponctualité.', 'What bothers me most is lateness.'),
    ordre('Fue ella quien resolvió el problema.', 'C’est elle qui a résolu le problème.', 'It was she who solved the problem.'),
  ]);
  plus('c1-nominalizacion', [
    trou('La {construcción} del puente durará dos años. (construir)', 'La construction du pont durera deux ans.', 'Building the bridge will take two years.'),
    trou('Se espera la {aprobación} de la ley en marzo. (aprobar)', 'L’adoption de la loi est attendue en mars.', 'The law is expected to be passed in March.'),
    trad('l’augmentation des prix', 'the rise in prices', 'el aumento de los precios', 'la subida de los precios', 'el aumento de precios', 'la subida de precios'),
  ]);
  plus('c1-sufijos', [
    trou('Vivimos en una {casita} pequeña junto al mar. (casa, diminutif)', 'Nous vivons dans une petite maison au bord de la mer.', 'We live in a little house by the sea.'),
    trou('¡Qué {perrazo} tan grande tiene tu vecino! (perro, augmentatif)', 'Quel énorme chien a ton voisin !', 'What a huge dog your neighbour has!'),
    trad('un petit moment', 'a little while', 'un ratito', 'un momentito'),
  ]);
  plus('c1-leismo', [
    trou('A Juan {lo} vi ayer en el mercado. (norme)', 'J’ai vu Juan hier au marché.', 'I saw Juan at the market yesterday.'),
    trou('A María {le} regalé un libro.', 'J’ai offert un livre à María.', 'I gave María a book.'),
    ordre('Las llamé por teléfono anoche.', 'Je les ai appelées hier soir.', 'I phoned them last night.'),
  ]);
  plus('c1-acentuacion', [
    trou('¿{Cuándo} vuelves? No sé cuándo vuelvo. (cuando)', 'Quand reviens-tu ? Je ne sais pas quand je reviens.', 'When are you coming back? I don’t know when I’m coming back.'),
    trou('{Él} dijo que el libro era suyo. (el)', 'Il a dit que le livre était à lui.', 'He said the book was his.'),
    trou('Quiero que me {dé} una respuesta. (de, verbe dar)', 'Je veux qu’il me donne une réponse.', 'I want him to give me an answer.'),
  ]);
  plus('c1-gerundio-participio', [
    trou('Las ventanas están {abiertas}. (abrir)', 'Les fenêtres sont ouvertes.', 'The windows are open.'),
    trou('Aprendí español {viendo} series. (ver)', 'J’ai appris l’espagnol en regardant des séries.', 'I learned Spanish by watching series.'),
    trad('Une fois le travail terminé, nous sommes partis.', 'Once the work was finished, we left.', 'Terminado el trabajo, nos fuimos.', 'Una vez terminado el trabajo, nos fuimos.'),
  ]);
})();
