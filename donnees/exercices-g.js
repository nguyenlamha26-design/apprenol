// =====================================================================
//  Exercices de fin de leçon — série 4 (A1 → A2) : 5 exercices de plus par leçon.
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
    trou('Buenas {noches}, me voy a dormir.', 'Bonne nuit, je vais dormir.', 'Good night, I’m going to bed.'),
    trou('—¿Cómo te {llamas}? —Me llamo Inés.', '— Comment tu t’appelles ? — Je m’appelle Inés.', '—What’s your name? —I’m Inés.'),
    ordre('Mucho gusto, soy el profesor.', 'Enchanté, je suis le professeur.', 'Pleased to meet you, I’m the teacher.'),
    trad('Bonjour, madame.', 'Good morning, madam.', 'Buenos días, señora.'),
    trad('À bientôt !', 'See you soon!', '¡Hasta pronto!', 'Hasta pronto'),
  ]);
  plus('a1-pronunciacion', [
    trou('La «h» de «hola» no se {pronuncia}.', 'Le « h » de « hola » ne se prononce pas.', 'The “h” in “hola” isn’t pronounced.'),
    trou('La palabra «{canción}» lleva tilde en la o. (cancion)', 'Le mot « canción » porte un accent sur le o.', 'The word “canción” has an accent on the o.'),
    trou('La «ll» de «calle» suena como la letra {y}.', 'Le « ll » de « calle » se prononce comme la lettre y.', 'The “ll” in “calle” sounds like the letter y.'),
    ordre('¿Puedes deletrear tu nombre?', 'Tu peux épeler ton prénom ?', 'Can you spell your name?'),
    trad('Comment ça se prononce ?', 'How do you pronounce it?', '¿Cómo se pronuncia?'),
  ]);
  plus('a1-genero', [
    trou('Necesito {un} lápiz y {una} goma.', 'J’ai besoin d’un crayon et d’une gomme.', 'I need a pencil and a rubber.'),
    trou('{Los} niños juegan en el parque.', 'Les enfants jouent au parc.', 'The children play in the park.'),
    trou('Tengo {un} problema con el coche.', 'J’ai un problème avec la voiture.', 'I have a problem with the car.'),
    trad('les fleurs rouges', 'the red flowers', 'las flores rojas'),
    trad('un jour', 'a day', 'un día'),
  ]);
  plus('a1-ser-estar', [
    trou('La reunión {es} en la sala dos.', 'La réunion a lieu dans la salle deux.', 'The meeting is in room two.'),
    trou('Mis abuelos {son} de Bilbao.', 'Mes grands-parents sont de Bilbao.', 'My grandparents are from Bilbao.'),
    trou('¿Dónde {están} mis llaves?', 'Où sont mes clés ?', 'Where are my keys?'),
    ordre('La ventana está abierta y hace frío.', 'La fenêtre est ouverte et il fait froid.', 'The window is open and it’s cold.'),
    trad('Je suis professeur.', 'I’m a teacher.', 'Soy profesor.', 'Soy profesora.'),
  ]);
  plus('a1-presente', [
    trou('Yo {escribo} muchos correos. (escribir)', 'J’écris beaucoup d’e-mails.', 'I write lots of emails.'),
    trou('Mi hermano {come} en casa. (comer)', 'Mon frère mange à la maison.', 'My brother eats at home.'),
    trou('Vosotros {habláis} muy bien. (hablar)', 'Vous parlez très bien.', 'You speak very well.'),
    ordre('Ellos abren la tienda a las nueve.', 'Ils ouvrent le magasin à neuf heures.', 'They open the shop at nine.'),
    trad('Nous lisons le journal.', 'We read the newspaper.', 'Leemos el periódico.', 'Nosotros leemos el periódico.'),
  ]);
  plus('a1-gustar', [
    trou('Me {gusta} mucho el cine.', 'J’aime beaucoup le cinéma.', 'I really like cinema.'),
    trou('¿Te {gustan} los gatos?', 'Tu aimes les chats ?', 'Do you like cats?'),
    trou('A nosotros nos {encanta} viajar.', 'Nous adorons voyager.', 'We love travelling.'),
    ordre('A mi padre no le gusta el pescado.', 'Mon père n’aime pas le poisson.', 'My father doesn’t like fish.'),
    trad('J’adore les livres.', 'I love books.', 'Me encantan los libros.'),
  ]);
  plus('a1-numeros', [
    trou('Seis más cinco son {once}.', 'Six plus cinq font onze.', 'Six plus five is eleven.'),
    trou('Veinte más diez son {treinta}.', 'Vingt plus dix font trente.', 'Twenty plus ten is thirty.'),
    trou('Un año tiene {doce} meses.', 'Une année a douze mois.', 'A year has twelve months.'),
    trou('La semana tiene {siete} días.', 'La semaine a sept jours.', 'The week has seven days.'),
    trad('quinze euros', 'fifteen euros', 'quince euros'),
  ]);
  plus('a1-posesivos', [
    trou('Esta es {mi} casa.', 'Voici ma maison.', 'This is my house.'),
    trou('¿Dónde están {tus} zapatos?', 'Où sont tes chaussures ?', 'Where are your shoes?'),
    trou('Pedro y {su} mujer viven aquí.', 'Pedro et sa femme habitent ici.', 'Pedro and his wife live here.'),
    trou('{Nuestros} hijos van al mismo colegio.', 'Nos enfants vont à la même école.', 'Our children go to the same school.'),
    trad('mes amis', 'my friends', 'mis amigos'),
  ]);
  plus('a1-preguntas', [
    trou('¿{Cuántos} años tienes?', 'Quel âge as-tu ?', 'How old are you?'),
    trou('¿{Dónde} vives?', 'Où habites-tu ?', 'Where do you live?'),
    trou('¿{Quién} es esa chica?', 'Qui est cette fille ?', 'Who is that girl?'),
    trou('¿{Por qué} estudias español?', 'Pourquoi étudies-tu l’espagnol ?', 'Why do you study Spanish?'),
    trad('Quand arrives-tu ?', 'When do you arrive?', '¿Cuándo llegas?'),
  ]);
  plus('a1-tener', [
    trou('Mi hermana {tiene} dos gatos.', 'Ma sœur a deux chats.', 'My sister has two cats.'),
    trou('Nosotros {tenemos} hambre.', 'Nous avons faim.', 'We’re hungry.'),
    trou('¿Cuántos años {tienes}?', 'Quel âge as-tu ?', 'How old are you?'),
    ordre('Tengo que hacer los deberes.', 'Je dois faire mes devoirs.', 'I have to do my homework.'),
    trad('J’ai froid.', 'I’m cold.', 'Tengo frío.'),
  ]);
  plus('a1-hay', [
    trou('En mi calle {hay} una panadería.', 'Dans ma rue, il y a une boulangerie.', 'There’s a bakery on my street.'),
    trou('La farmacia {está} al lado del banco.', 'La pharmacie est à côté de la banque.', 'The chemist is next to the bank.'),
    trou('No {hay} leche en la nevera.', 'Il n’y a pas de lait dans le frigo.', 'There’s no milk in the fridge.'),
    ordre('¿Hay un supermercado cerca de aquí?', 'Il y a un supermarché près d’ici ?', 'Is there a supermarket near here?'),
    trad('Il y a beaucoup de monde.', 'There are lots of people.', 'Hay mucha gente.'),
  ]);
  plus('a1-adjetivos', [
    trou('Las casas son {blancas}. (blanco)', 'Les maisons sont blanches.', 'The houses are white.'),
    trou('Mi profesora es muy {simpática}. (simpático)', 'Ma professeure est très sympathique.', 'My teacher is very nice.'),
    trou('Tengo dos perros {pequeños}. (pequeño)', 'J’ai deux petits chiens.', 'I have two small dogs.'),
    ordre('Es una ciudad grande y bonita.', 'C’est une ville grande et jolie.', 'It’s a big, pretty city.'),
    trad('une voiture rouge', 'a red car', 'un coche rojo'),
  ]);
  plus('a1-lugar', [
    trou('El gato está {debajo de} la mesa.', 'Le chat est sous la table.', 'The cat is under the table.'),
    trou('El banco está {enfrente de} la iglesia.', 'La banque est en face de l’église.', 'The bank is opposite the church.'),
    trou('Las llaves están {encima de} la mesa.', 'Les clés sont sur la table.', 'The keys are on the table.'),
    ordre('El baño está al final del pasillo.', 'La salle de bains est au bout du couloir.', 'The bathroom is at the end of the hallway.'),
    trad('à côté de la gare', 'next to the station', 'al lado de la estación'),
  ]);
  plus('a1-frecuencia', [
    trou('{Siempre} desayuno café con leche.', 'Je prends toujours un café au lait au petit-déjeuner.', 'I always have white coffee for breakfast.'),
    trou('{Nunca} como carne.', 'Je ne mange jamais de viande.', 'I never eat meat.'),
    trou('Voy al gimnasio dos {veces} por semana.', 'Je vais à la salle deux fois par semaine.', 'I go to the gym twice a week.'),
    ordre('A veces ceno en un restaurante.', 'Parfois je dîne au restaurant.', 'Sometimes I have dinner in a restaurant.'),
    trad('tous les jours', 'every day', 'todos los días'),
  ]);

  // ------------------------------------------------------------------ A2
  plus('a2-irregulares', [
    trou('Yo {pongo} la mesa todos los días. (poner)', 'Je mets la table tous les jours.', 'I lay the table every day.'),
    trou('¿{Puedes} ayudarme? (poder)', 'Tu peux m’aider ?', 'Can you help me?'),
    trou('Nosotros {queremos} ir al cine. (querer)', 'Nous voulons aller au cinéma.', 'We want to go to the cinema.'),
    trou('Yo no {sé} nadar. (saber)', 'Je ne sais pas nager.', 'I can’t swim.'),
    trad('Je sors à huit heures.', 'I go out at eight.', 'Salgo a las ocho.'),
  ]);
  plus('a2-reflexivos', [
    trou('Yo {me} levanto a las siete.', 'Je me lève à sept heures.', 'I get up at seven.'),
    trou('Mis hijos {se} acuestan temprano.', 'Mes enfants se couchent tôt.', 'My children go to bed early.'),
    trou('¿A qué hora {te} duchas?', 'À quelle heure tu te douches ?', 'What time do you shower?'),
    ordre('Nos vestimos rápido por la mañana.', 'Nous nous habillons vite le matin.', 'We get dressed quickly in the morning.'),
    trad('Il se rase tous les jours.', 'He shaves every day.', 'Se afeita todos los días.'),
  ]);
  plus('a2-indefinido', [
    trou('Ayer {fui} al cine con Ana. (ir)', 'Hier je suis allé au cinéma avec Ana.', 'Yesterday I went to the cinema with Ana.'),
    trou('El año pasado {viajamos} a Perú. (viajar)', 'L’année dernière, nous avons voyagé au Pérou.', 'Last year we travelled to Peru.'),
    trou('¿Qué {hiciste} el sábado? (hacer)', 'Qu’as-tu fait samedi ?', 'What did you do on Saturday?'),
    trou('Ellos {llegaron} tarde. (llegar)', 'Ils sont arrivés en retard.', 'They arrived late.'),
    trad('Hier j’ai mangé une paella.', 'Yesterday I ate a paella.', 'Ayer comí una paella.', 'Ayer comí paella.'),
  ]);
  plus('a2-imperfecto', [
    trou('De pequeño, {jugaba} en la calle. (jugar)', 'Petit, je jouais dans la rue.', 'As a child I used to play in the street.'),
    trou('Mi abuela {vivía} en el campo. (vivir)', 'Ma grand-mère vivait à la campagne.', 'My grandmother lived in the countryside.'),
    trou('Antes {éramos} muy amigos. (ser)', 'Avant, nous étions très amis.', 'We used to be close friends.'),
    ordre('Cuando era niño, tenía un perro.', 'Quand j’étais enfant, j’avais un chien.', 'When I was a child, I had a dog.'),
    trad('Il faisait très chaud.', 'It was very hot.', 'Hacía mucho calor.'),
  ]);
  plus('a2-futuro', [
    trou('Mañana {lloverá} en el norte. (llover)', 'Demain il pleuvra dans le nord.', 'Tomorrow it will rain in the north.'),
    trou('El año que viene {tendré} más tiempo. (tener)', 'L’année prochaine, j’aurai plus de temps.', 'Next year I’ll have more time.'),
    trou('¿Qué {harás} este verano? (hacer)', 'Que feras-tu cet été ?', 'What will you do this summer?'),
    trou('Esta tarde {voy a} estudiar.', 'Cet après-midi, je vais étudier.', 'This afternoon I’m going to study.'),
    trad('Nous viendrons demain.', 'We’ll come tomorrow.', 'Vendremos mañana.'),
  ]);
  plus('a2-por-para', [
    trou('Este regalo es {para} ti.', 'Ce cadeau est pour toi.', 'This present is for you.'),
    trou('Paseamos {por} el parque.', 'Nous nous promenons dans le parc.', 'We walk through the park.'),
    trou('Gracias {por} todo.', 'Merci pour tout.', 'Thanks for everything.'),
    trou('Estudio {para} ser médico.', 'J’étudie pour devenir médecin.', 'I’m studying to be a doctor.'),
    trad('Je t’appelle par téléphone.', 'I’ll call you on the phone.', 'Te llamo por teléfono.'),
  ]);
  plus('a2-comparar', [
    trou('Madrid es {más} grande {que} Toledo.', 'Madrid est plus grande que Tolède.', 'Madrid is bigger than Toledo.'),
    trou('Mi hermano es {menor} que yo.', 'Mon frère est plus jeune que moi.', 'My brother is younger than me.'),
    trou('Este libro es tan interesante {como} el otro.', 'Ce livre est aussi intéressant que l’autre.', 'This book is as interesting as the other one.'),
    ordre('Es el mejor restaurante de la ciudad.', 'C’est le meilleur restaurant de la ville.', 'It’s the best restaurant in town.'),
    trad('Le train est plus rapide que le bus.', 'The train is faster than the bus.', 'El tren es más rápido que el autobús.'),
  ]);
  plus('a2-gerundio', [
    trou('Ahora estoy {comiendo}. (comer)', 'En ce moment je mange.', 'I’m eating right now.'),
    trou('Los niños están {durmiendo}. (dormir)', 'Les enfants dorment.', 'The children are sleeping.'),
    trou('¿Qué estás {haciendo}? (hacer)', 'Qu’est-ce que tu fais ?', 'What are you doing?'),
    ordre('Mi madre está leyendo el periódico.', 'Ma mère est en train de lire le journal.', 'My mother is reading the newspaper.'),
    trad('Il est en train de pleuvoir.', 'It’s raining.', 'Está lloviendo.'),
  ]);
  plus('a2-duracion', [
    trou('Vivo aquí {desde} 2020.', 'J’habite ici depuis 2020.', 'I’ve lived here since 2020.'),
    trou('Estudio español {desde hace} dos años.', 'J’étudie l’espagnol depuis deux ans.', 'I’ve been studying Spanish for two years.'),
    trou('{Hace} tres meses que trabajo aquí.', 'Ça fait trois mois que je travaille ici.', 'I’ve been working here for three months.'),
    ordre('Llevo una hora esperando el autobús.', 'J’attends le bus depuis une heure.', 'I’ve been waiting for the bus for an hour.'),
    trad('Il y a deux jours', 'Two days ago', 'Hace dos días'),
  ]);
  plus('a2-muy-mucho', [
    trou('Hace {mucho} frío hoy.', 'Il fait très froid aujourd’hui.', 'It’s very cold today.'),
    trou('Esta película es {muy} buena.', 'Ce film est très bon.', 'This film is very good.'),
    trou('Tengo {muchos} amigos en Lima.', 'J’ai beaucoup d’amis à Lima.', 'I have lots of friends in Lima.'),
    trou('Trabajas {mucho}.', 'Tu travailles beaucoup.', 'You work a lot.'),
    trad('beaucoup de gens', 'a lot of people', 'mucha gente'),
  ]);
  plus('a2-contraste-pasado', [
    trou('{Llovía} cuando salí de casa. (llover)', 'Il pleuvait quand je suis sorti de chez moi.', 'It was raining when I left home.'),
    trou('Mientras {cocinaba}, sonó el teléfono. (cocinar)', 'Pendant que je cuisinais, le téléphone a sonné.', 'While I was cooking, the phone rang.'),
    trou('Ayer {estuve} en casa todo el día. (estar)', 'Hier j’ai été à la maison toute la journée.', 'Yesterday I was at home all day.'),
    ordre('Cuando llegué, todos estaban dormidos.', 'Quand je suis arrivé, tout le monde dormait.', 'When I arrived, everyone was asleep.'),
    trad('Il était fatigué, alors il est rentré.', 'He was tired, so he went home.', 'Estaba cansado, así que volvió a casa.'),
  ]);
  plus('a2-obligacion', [
    trou('{Tienes} que estudiar más.', 'Tu dois étudier davantage.', 'You have to study more.'),
    trou('{Hay} que llegar a las ocho.', 'Il faut arriver à huit heures.', 'You have to get there at eight.'),
    trou('No {debes} fumar aquí.', 'Tu ne dois pas fumer ici.', 'You mustn’t smoke here.'),
    ordre('Tenemos que comprar pan.', 'Nous devons acheter du pain.', 'We have to buy bread.'),
    trad('Il faut boire de l’eau.', 'You have to drink water.', 'Hay que beber agua.'),
  ]);
  plus('a2-a-personal', [
    trou('Veo {a} mi abuela los domingos.', 'Je vois ma grand-mère le dimanche.', 'I see my grandmother on Sundays.'),
    trou('Busco {a} mi perro.', 'Je cherche mon chien.', 'I’m looking for my dog.'),
    trou('Conozco {a} tu hermano.', 'Je connais ton frère.', 'I know your brother.'),
    ordre('Llamo a mis padres cada semana.', 'J’appelle mes parents chaque semaine.', 'I call my parents every week.'),
    trad('J’aime beaucoup Marta.', 'I really love Marta.', 'Quiero mucho a Marta.'),
  ]);
  plus('a2-soler', [
    trou('{Suelo} desayunar en casa.', 'D’habitude, je prends le petit-déjeuner à la maison.', 'I usually have breakfast at home.'),
    trou('Mis padres {suelen} cenar a las nueve.', 'Mes parents dînent généralement à neuf heures.', 'My parents usually have dinner at nine.'),
    trou('¿{Sueles} ir en bici al trabajo?', 'Tu vas d’habitude au travail à vélo ?', 'Do you usually cycle to work?'),
    ordre('Los sábados solemos ir al mercado.', 'Le samedi, nous allons généralement au marché.', 'On Saturdays we usually go to the market.'),
    trad('D’habitude, il lit le soir.', 'He usually reads in the evening.', 'Suele leer por la noche.'),
  ]);
})();
