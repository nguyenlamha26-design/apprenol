// =====================================================================
//  Exercices de fin de leçon — A1 et A2.
//  trou('… {réponse/autre} …', fr, en) · ordre(phrase, fr, en) · trad(fr, en, réponses…)
// =====================================================================
(function () {
  const X = window.EXOS = window.EXOS || {};
  const trou = (es, fr, en) => ({ t: 'trou', es, fr, en });
  const ordre = (es, fr, en) => ({ t: 'ordre', es, fr, en });
  const trad = (fr, en, ...rep) => ({ t: 'trad', src: { fr, en }, rep });

  // ============================== A1 ==============================
  X['a1-saludos'] = [
    trou('¡Hola! Me {llamo} Lucía.', 'Salut ! Je m’appelle Lucía.', 'Hi! My name is Lucía.'),
    trou('Buenas {noches}, hasta mañana.', 'Bonne nuit, à demain.', 'Good night, see you tomorrow.'),
    trou('¿Cómo se {llama} usted?', 'Comment vous appelez-vous ?', 'What is your name? (formal)'),
    trou('Muchas gracias. — De {nada}.', 'Merci beaucoup. — De rien.', 'Thank you very much. — You’re welcome.'),
    trou('¿De dónde {eres}? — Soy de Canadá.', 'D’où viens-tu ? — Je viens du Canada.', 'Where are you from? — I’m from Canada.'),
    trou('Una mujer dice: «Mucho gusto, {encantada}».', 'Une femme dit : « Enchantée ».', 'A woman says: “Nice to meet you”.'),
    ordre('¿Cómo estás? Muy bien, gracias.', 'Comment vas-tu ? Très bien, merci.', 'How are you? Very well, thanks.'),
    ordre('Me llamo Marc y soy de Montreal.', 'Je m’appelle Marc et je viens de Montréal.', 'My name is Marc and I’m from Montreal.'),
    trad('Bonjour (le matin), comment allez-vous ?', 'Good morning, how are you? (formal)', 'Buenos días, ¿cómo está usted?', 'Buenos días, ¿cómo está?'),
    trad('Je suis désolé.', 'I’m sorry.', 'Lo siento.', 'Lo siento mucho.'),
  ];

  X['a1-pronunciacion'] = [
    trou('La palabra «canción» lleva {tilde/acento} en la o.', 'Le mot « canción » porte un accent écrit sur le o.', 'The word “canción” has a written accent on the o.'),
    trou('En «mesa», el acento cae en la {primera} sílaba.', 'Dans « mesa », l’accent tombe sur la première syllabe.', 'In “mesa”, the stress falls on the first syllable.'),
    trou('La letra «ñ» se llama {eñe}.', 'La lettre « ñ » s’appelle « eñe ».', 'The letter “ñ” is called “eñe”.'),
    trou('La «h» en español no se {pronuncia}.', 'Le « h » ne se prononce pas en espagnol.', 'The “h” is not pronounced in Spanish.'),
    trou('«Él» con tilde es un pronombre; «el» sin tilde es un {artículo}.', '« Él » avec accent est un pronom ; « el » sans accent est un article.', '“Él” with an accent is a pronoun; “el” without one is an article.'),
    trou('En «ciudad», la «d» final suena muy {suave}.', 'Dans « ciudad », le « d » final est très doux.', 'In “ciudad”, the final “d” sounds very soft.'),
    ordre('El español se lee como se escribe.', 'L’espagnol se lit comme il s’écrit.', 'Spanish is read as it is written.'),
    ordre('La jota suena fuerte, como una ge.', 'La jota se prononce fort, comme un « ge ».', 'The “jota” sounds strong, like a “ge”.'),
    trad('Comment ça s’écrit ?', 'How do you spell it?', '¿Cómo se escribe?'),
    trad('Peux-tu répéter, s’il te plaît ?', 'Can you repeat, please?', '¿Puedes repetir, por favor?', '¿Puedes repetirlo, por favor?'),
  ];

  X['a1-genero'] = [
    trou('{La} casa es grande.', 'La maison est grande.', 'The house is big.'),
    trou('{El} problema es difícil.', 'Le problème est difficile.', 'The problem is difficult.'),
    trou('Tengo dos {lápices}.', 'J’ai deux crayons.', 'I have two pencils.'),
    trou('Las chicas son {simpáticas}.', 'Les filles sont sympathiques.', 'The girls are nice.'),
    trou('{El} agua está fría.', 'L’eau est froide.', 'The water is cold.'),
    trou('Es {una} ciudad muy bonita.', 'C’est une très jolie ville.', 'It’s a very pretty city.'),
    ordre('Los libros nuevos están en la mesa.', 'Les nouveaux livres sont sur la table.', 'The new books are on the table.'),
    ordre('Mi hermana tiene una bicicleta roja.', 'Ma sœur a un vélo rouge.', 'My sister has a red bike.'),
    trad('Les fleurs blanches', 'The white flowers', 'Las flores blancas'),
    trad('Une voiture rapide', 'A fast car', 'Un coche rápido', 'Un carro rápido', 'Un auto rápido'),
  ];

  X['a1-ser-estar'] = [
    trou('Mi madre {es} profesora.', 'Ma mère est professeure.', 'My mother is a teacher.'),
    trou('Hoy {estoy} muy cansado.', 'Aujourd’hui je suis très fatigué.', 'Today I’m very tired.'),
    trou('Madrid {está} en el centro de España.', 'Madrid se trouve au centre de l’Espagne.', 'Madrid is in the centre of Spain.'),
    trou('{Hay} un banco en esta calle.', 'Il y a une banque dans cette rue.', 'There is a bank on this street.'),
    trou('Nosotros {somos} de Quebec.', 'Nous sommes du Québec.', 'We are from Quebec.'),
    trou('La sopa {está} fría.', 'La soupe est froide (en ce moment).', 'The soup is cold (right now).'),
    ordre('¿Dónde está la estación de tren?', 'Où est la gare ?', 'Where is the train station?'),
    ordre('Mi hermano es alto y simpático.', 'Mon frère est grand et sympathique.', 'My brother is tall and nice.'),
    trad('Je suis canadien.', 'I am Canadian.', 'Soy canadiense.', 'Yo soy canadiense.'),
    trad('Il y a deux chats dans le jardin.', 'There are two cats in the garden.', 'Hay dos gatos en el jardín.'),
  ];

  X['a1-presente'] = [
    trou('Yo {hablo} francés e inglés.', 'Je parle français et anglais.', 'I speak French and English.'),
    trou('¿Tú {comes} carne?', 'Tu manges de la viande ?', 'Do you eat meat?'),
    trou('Nosotros {vivimos} en Rimouski.', 'Nous habitons à Rimouski.', 'We live in Rimouski.'),
    trou('Ella {trabaja} en un hospital.', 'Elle travaille dans un hôpital.', 'She works in a hospital.'),
    trou('Ellos {escriben} muchos correos.', 'Ils écrivent beaucoup de courriels.', 'They write lots of emails.'),
    trou('Yo no {bebo} café por la noche.', 'Je ne bois pas de café le soir.', 'I don’t drink coffee at night.'),
    ordre('¿Dónde vives tú ahora?', 'Où habites-tu maintenant ?', 'Where do you live now?'),
    ordre('Los sábados escuchamos música en casa.', 'Le samedi, nous écoutons de la musique à la maison.', 'On Saturdays we listen to music at home.'),
    trad('J’étudie l’espagnol.', 'I study Spanish.', 'Estudio español.', 'Yo estudio español.', 'Estudio el español.'),
    trad('Ils ne lisent pas le journal.', 'They don’t read the newspaper.', 'No leen el periódico.', 'Ellos no leen el periódico.'),
  ];

  X['a1-gustar'] = [
    trou('Me {gusta} el chocolate.', 'J’aime le chocolat.', 'I like chocolate.'),
    trou('Me {gustan} los perros.', 'J’aime les chiens.', 'I like dogs.'),
    trou('¿{Te} gusta bailar?', 'Tu aimes danser ?', 'Do you like dancing?'),
    trou('A mi madre {le} encanta el cine.', 'Ma mère adore le cinéma.', 'My mother loves cinema.'),
    trou('A nosotros {nos} interesan los idiomas.', 'Les langues nous intéressent.', 'We are interested in languages.'),
    trou('Me gusta el té. — A mí {también}.', 'J’aime le thé. — Moi aussi.', 'I like tea. — Me too.'),
    ordre('A mi hermano le duele la cabeza.', 'Mon frère a mal à la tête.', 'My brother has a headache.'),
    ordre('No me gusta nada el frío.', 'Je n’aime pas du tout le froid.', 'I don’t like the cold at all.'),
    trad('Elle adore les fraises.', 'She loves strawberries.', 'Le encantan las fresas.', 'A ella le encantan las fresas.'),
    trad('Je n’aime pas le café. — Moi non plus.', 'I don’t like coffee. — Me neither.', 'No me gusta el café. — A mí tampoco.', 'No me gusta el café. A mí tampoco.'),
  ];

  X['a1-numeros'] = [
    trou('Tengo {veinte} años. (20)', 'J’ai vingt ans.', 'I’m twenty.'),
    trou('Son las {tres} y media. (3 h 30)', 'Il est trois heures et demie.', 'It’s half past three.'),
    trou('Es la {una} en punto. (1 h)', 'Il est une heure pile.', 'It’s one o’clock sharp.'),
    trou('Mi cumpleaños es el {quince} de mayo. (15)', 'Mon anniversaire est le 15 mai.', 'My birthday is on the 15th of May.'),
    trou('Cuesta {cien} euros. (100)', 'Ça coûte cent euros.', 'It costs a hundred euros.'),
    trou('Hay {quinientas} personas. (500)', 'Il y a cinq cents personnes.', 'There are five hundred people.'),
    ordre('¿Qué hora es? Son las ocho.', 'Quelle heure est-il ? Il est huit heures.', 'What time is it? It’s eight o’clock.'),
    ordre('Hoy es lunes, doce de octubre.', 'Aujourd’hui, c’est lundi 12 octobre.', 'Today is Monday, the 12th of October.'),
    trad('Il est neuf heures et quart.', 'It’s a quarter past nine.', 'Son las nueve y cuarto.'),
    trad('Combien ça coûte ?', 'How much does it cost?', '¿Cuánto cuesta?', '¿Cuánto es?', '¿Cuánto vale?'),
  ];

  // ============================== A2 ==============================
  X['a2-irregulares'] = [
    trou('Yo {quiero} un café, por favor.', 'Je veux un café, s’il vous plaît.', 'I want a coffee, please.'),
    trou('¿{Puedes} ayudarme?', 'Peux-tu m’aider ?', 'Can you help me?'),
    trou('Yo {tengo} dos hermanos.', 'J’ai deux frères.', 'I have two brothers.'),
    trou('Yo no {sé} la respuesta.', 'Je ne connais pas la réponse.', 'I don’t know the answer.'),
    trou('Nosotros {podemos} venir mañana.', 'Nous pouvons venir demain.', 'We can come tomorrow.'),
    trou('Yo {hago} los deberes después de cenar.', 'Je fais mes devoirs après le dîner.', 'I do my homework after dinner.'),
    ordre('Mi padre duerme ocho horas cada noche.', 'Mon père dort huit heures chaque nuit.', 'My father sleeps eight hours every night.'),
    ordre('¿A qué hora vienes a casa?', 'À quelle heure viens-tu à la maison ?', 'What time are you coming home?'),
    trad('Je sors avec mes amis le vendredi.', 'I go out with my friends on Fridays.', 'Salgo con mis amigos los viernes.', 'Yo salgo con mis amigos los viernes.'),
    trad('Je mets la table.', 'I set the table.', 'Pongo la mesa.', 'Yo pongo la mesa.'),
  ];

  X['a2-reflexivos'] = [
    trou('Yo {me} levanto a las siete.', 'Je me lève à sept heures.', 'I get up at seven.'),
    trou('¿A qué hora {te} acuestas?', 'À quelle heure te couches-tu ?', 'What time do you go to bed?'),
    trou('Ella se {ducha} por la mañana.', 'Elle se douche le matin.', 'She showers in the morning.'),
    trou('Nosotros {nos} vestimos rápido.', 'Nous nous habillons vite.', 'We get dressed quickly.'),
    trou('Voy a {ducharme}.', 'Je vais me doucher.', 'I’m going to have a shower.'),
    trou('Mis padres {se} despiertan temprano.', 'Mes parents se réveillent tôt.', 'My parents wake up early.'),
    ordre('Después de desayunar me lavo los dientes.', 'Après le petit-déjeuner, je me brosse les dents.', 'After breakfast I brush my teeth.'),
    ordre('Los domingos nos quedamos en casa.', 'Le dimanche, nous restons à la maison.', 'On Sundays we stay at home.'),
    trad('Comment t’appelles-tu ?', 'What’s your name?', '¿Cómo te llamas?'),
    trad('Je m’en vais.', 'I’m leaving.', 'Me voy.', 'Me marcho.', 'Ya me voy.'),
  ];

  X['a2-indefinido'] = [
    trou('Ayer {comí} paella con mis amigos.', 'Hier j’ai mangé une paella avec mes amis.', 'Yesterday I ate paella with my friends.'),
    trou('El año pasado {fuimos} a México.', 'L’année dernière nous sommes allés au Mexique.', 'Last year we went to Mexico.'),
    trou('¿Qué {hiciste} el sábado?', 'Qu’as-tu fait samedi ?', 'What did you do on Saturday?'),
    trou('Ella {tuvo} un accidente.', 'Elle a eu un accident.', 'She had an accident.'),
    trou('Ellos {llegaron} tarde a la reunión.', 'Ils sont arrivés en retard à la réunion.', 'They arrived late for the meeting.'),
    trou('Mi abuelo {murió} en 2010.', 'Mon grand-père est mort en 2010.', 'My grandfather died in 2010.'),
    ordre('Anoche vimos una película muy buena.', 'Hier soir, nous avons vu un très bon film.', 'Last night we saw a very good film.'),
    ordre('¿Dónde estuviste la semana pasada?', 'Où étais-tu la semaine dernière ?', 'Where were you last week?'),
    trad('J’ai acheté un livre hier.', 'I bought a book yesterday.', 'Ayer compré un libro.', 'Compré un libro ayer.'),
    trad('Elle n’est pas venue.', 'She didn’t come.', 'No vino.', 'Ella no vino.'),
  ];

  X['a2-imperfecto'] = [
    trou('De niño, {vivía} en el campo.', 'Enfant, je vivais à la campagne.', 'As a child, I lived in the countryside.'),
    trou('Cuando {era} pequeña, tenía un gato.', 'Quand j’étais petite, j’avais un chat.', 'When I was little, I had a cat.'),
    trou('{Llovía} cuando salí de casa.', 'Il pleuvait quand je suis sorti.', 'It was raining when I left home.'),
    trou('Antes nosotros {íbamos} a la playa cada verano.', 'Avant, nous allions à la plage chaque été.', 'We used to go to the beach every summer.'),
    trou('Mientras yo leía, mi hermano {veía} la tele.', 'Pendant que je lisais, mon frère regardait la télé.', 'While I was reading, my brother was watching TV.'),
    trou('Estaba en la ducha cuando {sonó} el teléfono.', 'J’étais sous la douche quand le téléphone a sonné.', 'I was in the shower when the phone rang.'),
    ordre('Mi abuela siempre nos contaba historias.', 'Ma grand-mère nous racontait toujours des histoires.', 'My grandmother always told us stories.'),
    ordre('Hacía sol y los niños jugaban fuera.', 'Il faisait soleil et les enfants jouaient dehors.', 'It was sunny and the children were playing outside.'),
    trad('Il était tard.', 'It was late.', 'Era tarde.'),
    trad('Nous avions faim.', 'We were hungry.', 'Teníamos hambre.', 'Nosotros teníamos hambre.'),
  ];

  X['a2-futuro'] = [
    trou('Mañana {voy} a estudiar.', 'Demain je vais étudier.', 'Tomorrow I’m going to study.'),
    trou('El año que viene {viajaré} a Chile.', 'L’année prochaine je voyagerai au Chili.', 'Next year I’ll travel to Chile.'),
    trou('¿Qué {harás} este fin de semana?', 'Que feras-tu ce week-end ?', 'What will you do this weekend?'),
    trou('No sé dónde está Ana. {Estará} en casa.', 'Je ne sais pas où est Ana. Elle doit être à la maison.', 'I don’t know where Ana is. She’ll be at home.'),
    trou('Nosotros {tendremos} tiempo el lunes.', 'Nous aurons le temps lundi.', 'We’ll have time on Monday.'),
    trou('Va a {llover} esta tarde.', 'Il va pleuvoir cet après-midi.', 'It’s going to rain this afternoon.'),
    ordre('Esta noche vamos a cenar fuera.', 'Ce soir, nous allons dîner dehors.', 'Tonight we’re going to eat out.'),
    ordre('Algún día hablaré español muy bien.', 'Un jour je parlerai très bien espagnol.', 'One day I’ll speak Spanish very well.'),
    trad('Je te dirai la vérité.', 'I’ll tell you the truth.', 'Te diré la verdad.'),
    trad('Ils vont acheter une maison.', 'They’re going to buy a house.', 'Van a comprar una casa.', 'Ellos van a comprar una casa.'),
  ];

  X['a2-por-para'] = [
    trou('Este regalo es {para} ti.', 'Ce cadeau est pour toi.', 'This present is for you.'),
    trou('Gracias {por} tu ayuda.', 'Merci pour ton aide.', 'Thanks for your help.'),
    trou('Estudio {para} ser médico.', 'J’étudie pour devenir médecin.', 'I study to become a doctor.'),
    trou('Paseamos {por} el parque.', 'Nous nous promenons dans le parc.', 'We walk through the park.'),
    trou('Salgo {para} Madrid mañana.', 'Je pars pour Madrid demain.', 'I leave for Madrid tomorrow.'),
    trou('Lo compré {por} diez euros.', 'Je l’ai acheté pour dix euros.', 'I bought it for ten euros.'),
    ordre('Necesito el informe para el viernes.', 'J’ai besoin du rapport pour vendredi.', 'I need the report by Friday.'),
    ordre('Te llamo por teléfono esta noche.', 'Je t’appelle ce soir.', 'I’ll phone you tonight.'),
    trad('Pour moi, c’est facile.', 'For me, it’s easy.', 'Para mí, es fácil.', 'Para mí es fácil.'),
    trad('Je travaille le matin.', 'I work in the morning.', 'Trabajo por la mañana.', 'Yo trabajo por la mañana.'),
  ];

  X['a2-comparar'] = [
    trou('Madrid es {más} grande que Sevilla.', 'Madrid est plus grande que Séville.', 'Madrid is bigger than Seville.'),
    trou('Mi hermano es {menos} alto que yo.', 'Mon frère est moins grand que moi.', 'My brother is shorter than me.'),
    trou('Este libro es tan interesante {como} el otro.', 'Ce livre est aussi intéressant que l’autre.', 'This book is as interesting as the other one.'),
    trou('Tu paella es {mejor} que la mía.', 'Ta paella est meilleure que la mienne.', 'Your paella is better than mine.'),
    trou('Es el río {más} largo del país.', 'C’est le fleuve le plus long du pays.', 'It’s the longest river in the country.'),
    trou('La película es {buenísima}.', 'Le film est super bon.', 'The film is really great.'),
    ordre('Tengo tantos libros como mi hermana.', 'J’ai autant de livres que ma sœur.', 'I have as many books as my sister.'),
    ordre('El metro es más rápido que el autobús.', 'Le métro est plus rapide que le bus.', 'The metro is faster than the bus.'),
    trad('Elle est plus âgée que moi.', 'She is older than me.', 'Es mayor que yo.', 'Ella es mayor que yo.'),
    trad('C’est la pire journée de l’année.', 'It’s the worst day of the year.', 'Es el peor día del año.'),
  ];
})();
