// =====================================================================
//  Exercices de fin de leçon — série 2 (A1 et A2) : 5 exercices de plus par leçon.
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
    trou('Hola, me {llamo} Marta. ¿Y tú?', 'Salut, je m’appelle Marta. Et toi ?', 'Hi, my name is Marta. And you?'),
    trou('¡Mucho {gusto}!', 'Enchanté !', 'Nice to meet you!'),
    ordre('¿De dónde eres tú?', 'D’où es-tu ?', 'Where are you from?'),
    trad('Bonsoir, madame.', 'Good evening, madam.', 'Buenas noches, señora.', 'Buenas tardes, señora.'),
    trad('À demain !', 'See you tomorrow!', '¡Hasta mañana!'),
  ]);
  plus('a1-pronunciacion', [
    trou('«Árbol» lleva tilde en la {a}.', '« Árbol » porte un accent sur le a.', '“Árbol” has an accent on the a.'),
    trou('La letra «ñ» se llama {eñe}.', 'La lettre « ñ » s’appelle eñe.', 'The letter “ñ” is called eñe.'),
    ordre('La hache no se pronuncia en español.', 'Le h ne se prononce pas en espagnol.', 'The h is silent in Spanish.'),
    trad('Comment ça s’écrit ?', 'How do you spell it?', '¿Cómo se escribe?'),
    trad('Tu peux répéter, s’il te plaît ?', 'Can you repeat, please?', '¿Puedes repetir, por favor?', '¿Lo puedes repetir, por favor?', '¿Puedes repetirlo, por favor?'),
  ]);
  plus('a1-genero', [
    trou('{El} problema es difícil.', 'Le problème est difficile.', 'The problem is difficult.'),
    trou('{La} mano derecha.', 'La main droite.', 'The right hand.'),
    trou('Un lápiz, dos {lápices}.', 'Un crayon, deux crayons.', 'One pencil, two pencils.'),
    ordre('Las ciudades españolas son bonitas.', 'Les villes espagnoles sont jolies.', 'Spanish cities are pretty.'),
    trad('Les journaux', 'The newspapers', 'Los periódicos'),
  ]);
  plus('a1-ser-estar', [
    trou('Madrid {está} en el centro de España.', 'Madrid se trouve au centre de l’Espagne.', 'Madrid is in the centre of Spain.'),
    trou('Mi hermana {es} profesora.', 'Ma sœur est professeure.', 'My sister is a teacher.'),
    trou('Hoy {estoy} muy cansado.', 'Aujourd’hui je suis très fatigué.', 'I’m very tired today.'),
    ordre('La fiesta es en mi casa.', 'La fête a lieu chez moi.', 'The party is at my house.'),
    trad('La soupe est froide.', 'The soup is cold.', 'La sopa está fría.'),
  ]);
  plus('a1-presente', [
    trou('Nosotros {vivimos} en Sevilla. (vivir)', 'Nous habitons à Séville.', 'We live in Seville.'),
    trou('¿Tú {hablas} francés? (hablar)', 'Tu parles français ?', 'Do you speak French?'),
    trou('Ellos {comen} a las dos. (comer)', 'Ils mangent à deux heures.', 'They eat at two.'),
    ordre('Mi padre trabaja en un banco.', 'Mon père travaille dans une banque.', 'My father works in a bank.'),
    trad('J’écris un message.', 'I’m writing a message.', 'Escribo un mensaje.', 'Yo escribo un mensaje.'),
  ]);
  plus('a1-gustar', [
    trou('A mí me {gustan} los perros.', 'J’aime les chiens.', 'I like dogs.'),
    trou('¿A ti te {gusta} bailar?', 'Tu aimes danser ?', 'Do you like dancing?'),
    trou('A nosotros {nos} encanta la playa.', 'Nous adorons la plage.', 'We love the beach.'),
    ordre('A mi madre no le gusta el café.', 'Ma mère n’aime pas le café.', 'My mother doesn’t like coffee.'),
    trad('Moi aussi.', 'Me too.', 'A mí también.', 'Yo también.'),
  ]);
  plus('a1-numeros', [
    trou('Son las tres y {media}.', 'Il est trois heures et demie.', 'It’s half past three.'),
    trou('Hoy es el {primero/uno} de mayo.', 'Aujourd’hui c’est le premier mai.', 'Today is the first of May.'),
    trou('Quince más cinco son {veinte}.', 'Quinze plus cinq font vingt.', 'Fifteen plus five is twenty.'),
    ordre('Mi cumpleaños es el doce de octubre.', 'Mon anniversaire est le 12 octobre.', 'My birthday is on 12 October.'),
    trad('Il est une heure.', 'It’s one o’clock.', 'Es la una.'),
  ]);
  plus('a1-posesivos', [
    trou('Estos son {mis} padres.', 'Voici mes parents.', 'These are my parents.'),
    trou('¿Es {tu} bolso? (à toi)', 'C’est ton sac ?', 'Is it your bag?'),
    trou('{Esta} casa es muy grande. (près de moi)', 'Cette maison est très grande.', 'This house is very big.'),
    ordre('Aquel coche rojo es de mi tío.', 'Cette voiture rouge là-bas est à mon oncle.', 'That red car over there is my uncle’s.'),
    trad('Notre appartement', 'Our flat', 'Nuestro piso', 'Nuestro apartamento', 'Nuestro departamento'),
  ]);
  plus('a1-preguntas', [
    trou('¿{Cuántos} años tienes?', 'Quel âge as-tu ?', 'How old are you?'),
    trou('¿{Dónde} está el baño?', 'Où sont les toilettes ?', 'Where is the toilet?'),
    trou('¿{Por qué} estudias español?', 'Pourquoi étudies-tu l’espagnol ?', 'Why are you learning Spanish?'),
    ordre('¿Qué haces los domingos?', 'Que fais-tu le dimanche ?', 'What do you do on Sundays?'),
    trad('Combien ça coûte ?', 'How much is it?', '¿Cuánto cuesta?', '¿Cuánto es?', '¿Cuánto vale?'),
  ]);
  plus('a1-tener', [
    trou('Tengo {hambre}: ¿comemos?', 'J’ai faim : on mange ?', 'I’m hungry: shall we eat?'),
    trou('Mi abuela {tiene} ochenta años.', 'Ma grand-mère a quatre-vingts ans.', 'My grandmother is eighty.'),
    trou('Tienes {que} estudiar más.', 'Tu dois étudier davantage.', 'You have to study more.'),
    ordre('No tengo frío, tengo calor.', 'Je n’ai pas froid, j’ai chaud.', 'I’m not cold, I’m hot.'),
    trad('J’ai peur des araignées.', 'I’m scared of spiders.', 'Tengo miedo de las arañas.', 'Tengo miedo a las arañas.', 'Me dan miedo las arañas.'),
  ]);
  plus('a1-hay', [
    trou('{Hay} un supermercado cerca.', 'Il y a un supermarché près d’ici.', 'There’s a supermarket nearby.'),
    trou('El supermercado {está} cerca.', 'Le supermarché est près d’ici.', 'The supermarket is nearby.'),
    trou('¿{Hay} leche en la nevera?', 'Il y a du lait dans le frigo ?', 'Is there any milk in the fridge?'),
    ordre('En mi calle hay muchos bares.', 'Dans ma rue il y a beaucoup de bars.', 'There are lots of bars in my street.'),
    trad('Où sont les clés ?', 'Where are the keys?', '¿Dónde están las llaves?'),
  ]);
  plus('a1-adjetivos', [
    trou('Las chicas son muy {simpáticas}. (simpático)', 'Les filles sont très sympathiques.', 'The girls are very nice.'),
    trou('Tengo un coche {nuevo}. (nouvelle voiture)', 'J’ai une voiture neuve.', 'I have a new car.'),
    trou('Es un {gran} amigo. (grande)', 'C’est un grand ami.', 'He’s a great friend.'),
    ordre('Mis vecinos son muy amables.', 'Mes voisins sont très aimables.', 'My neighbours are very kind.'),
    trad('Une chemise blanche', 'A white shirt', 'Una camisa blanca'),
  ]);
  plus('a1-lugar', [
    trou('El gato está {debajo} de la mesa.', 'Le chat est sous la table.', 'The cat is under the table.'),
    trou('La farmacia está {al} lado del banco.', 'La pharmacie est à côté de la banque.', 'The chemist’s is next to the bank.'),
    trou('El libro está {encima} de la cama.', 'Le livre est sur le lit.', 'The book is on the bed.'),
    ordre('El cine está enfrente del parque.', 'Le cinéma est en face du parc.', 'The cinema is opposite the park.'),
    trad('Derrière la porte', 'Behind the door', 'Detrás de la puerta'),
  ]);
  plus('a1-frecuencia', [
    trou('{Nunca} como carne: soy vegetariana.', 'Je ne mange jamais de viande : je suis végétarienne.', 'I never eat meat: I’m vegetarian.'),
    trou('Voy al gimnasio dos veces {por/a la} semana.', 'Je vais à la salle deux fois par semaine.', 'I go to the gym twice a week.'),
    trou('Normalmente me levanto a las siete. {Siempre} desayuno café.', 'Je me lève à sept heures. Je prends toujours du café.', 'I get up at seven. I always have coffee.'),
    ordre('A veces vamos al cine los viernes.', 'Parfois nous allons au cinéma le vendredi.', 'Sometimes we go to the cinema on Fridays.'),
    trad('Je ne bois jamais d’alcool.', 'I never drink alcohol.', 'Nunca bebo alcohol.', 'No bebo nunca alcohol.', 'No bebo alcohol nunca.'),
  ]);

  // ------------------------------------------------------------------ A2
  plus('a2-irregulares', [
    trou('Yo {pongo} la mesa todos los días. (poner)', 'Je mets la table tous les jours.', 'I set the table every day.'),
    trou('¿{Puedes} ayudarme? (poder)', 'Tu peux m’aider ?', 'Can you help me?'),
    trou('Nosotros {queremos} ir a la playa. (querer)', 'Nous voulons aller à la plage.', 'We want to go to the beach.'),
    ordre('No sé dónde está mi móvil.', 'Je ne sais pas où est mon portable.', 'I don’t know where my phone is.'),
    trad('Je viens demain.', 'I’m coming tomorrow.', 'Vengo mañana.', 'Mañana vengo.'),
  ]);
  plus('a2-reflexivos', [
    trou('Yo {me} ducho por la mañana.', 'Je me douche le matin.', 'I shower in the morning.'),
    trou('Los niños se {acuestan} a las nueve. (acostarse)', 'Les enfants se couchent à neuf heures.', 'The children go to bed at nine.'),
    trou('¿A qué hora te {levantas}? (levantarse)', 'À quelle heure tu te lèves ?', 'What time do you get up?'),
    ordre('Mi hermano se afeita cada mañana.', 'Mon frère se rase chaque matin.', 'My brother shaves every morning.'),
    trad('Nous nous habillons vite.', 'We get dressed quickly.', 'Nos vestimos rápido.', 'Nos vestimos rápidamente.'),
  ]);
  plus('a2-indefinido', [
    trou('Ayer {fui} al médico. (ir)', 'Hier je suis allé chez le médecin.', 'Yesterday I went to the doctor.'),
    trou('El año pasado {estuvimos} en México. (estar)', 'L’année dernière nous étions au Mexique.', 'Last year we were in Mexico.'),
    trou('¿Qué {hiciste} el sábado? (hacer)', 'Qu’as-tu fait samedi ?', 'What did you do on Saturday?'),
    ordre('Anoche cenamos en un restaurante italiano.', 'Hier soir nous avons dîné dans un restaurant italien.', 'Last night we had dinner at an Italian restaurant.'),
    trad('Elle a acheté une robe.', 'She bought a dress.', 'Compró un vestido.', 'Ella compró un vestido.'),
  ]);
  plus('a2-imperfecto', [
    trou('De pequeño {vivía} en el campo. (vivir)', 'Petit, je vivais à la campagne.', 'As a child I lived in the countryside.'),
    trou('Mis abuelos {eran} muy cariñosos. (ser)', 'Mes grands-parents étaient très affectueux.', 'My grandparents were very affectionate.'),
    trou('Antes {íbamos} a la playa cada verano. (ir)', 'Avant, nous allions à la plage chaque été.', 'We used to go to the beach every summer.'),
    ordre('Cuando era niño, jugaba al fútbol.', 'Quand j’étais enfant, je jouais au foot.', 'When I was a child, I played football.'),
    trad('Il faisait beau.', 'The weather was nice.', 'Hacía buen tiempo.'),
  ]);
  plus('a2-futuro', [
    trou('Mañana {lloverá} en el norte. (llover)', 'Demain il pleuvra dans le nord.', 'Tomorrow it will rain in the north.'),
    trou('El verano que viene {voy} a viajar a Perú.', 'L’été prochain je vais voyager au Pérou.', 'Next summer I’m going to travel to Peru.'),
    trou('¿Qué {harás} después de la universidad? (hacer)', 'Que feras-tu après l’université ?', 'What will you do after university?'),
    ordre('Esta noche vamos a cenar fuera.', 'Ce soir nous allons dîner dehors.', 'Tonight we’re going to eat out.'),
    trad('Je te le dirai demain.', 'I’ll tell you tomorrow.', 'Te lo diré mañana.', 'Mañana te lo diré.'),
  ]);
  plus('a2-por-para', [
    trou('Este regalo es {para} ti.', 'Ce cadeau est pour toi.', 'This present is for you.'),
    trou('Gracias {por} tu ayuda.', 'Merci pour ton aide.', 'Thanks for your help.'),
    trou('Paseamos {por} el parque.', 'Nous nous promenons dans le parc.', 'We walk around the park.'),
    ordre('Estudio español para trabajar en Chile.', 'J’étudie l’espagnol pour travailler au Chili.', 'I’m learning Spanish to work in Chile.'),
    trad('Je l’ai acheté pour dix euros.', 'I bought it for ten euros.', 'Lo compré por diez euros.'),
  ]);
  plus('a2-comparar', [
    trou('Mi hermano es {más} alto que yo.', 'Mon frère est plus grand que moi.', 'My brother is taller than me.'),
    trou('Este libro es {mejor} que la película.', 'Ce livre est meilleur que le film.', 'This book is better than the film.'),
    trou('Ana es tan simpática {como} su madre.', 'Ana est aussi sympa que sa mère.', 'Ana is as nice as her mother.'),
    ordre('Es el restaurante más caro de la ciudad.', 'C’est le restaurant le plus cher de la ville.', 'It’s the most expensive restaurant in the city.'),
    trad('Moins cher que', 'Cheaper than', 'Más barato que', 'Menos caro que'),
  ]);
  plus('a2-gerundio', [
    trou('Ahora estoy {leyendo} un libro. (leer)', 'Je suis en train de lire un livre.', 'I’m reading a book now.'),
    trou('Los niños están {durmiendo}. (dormir)', 'Les enfants sont en train de dormir.', 'The children are sleeping.'),
    trou('¿Qué estás {haciendo}? (hacer)', 'Qu’est-ce que tu es en train de faire ?', 'What are you doing?'),
    ordre('Mi madre está preparando la cena.', 'Ma mère est en train de préparer le dîner.', 'My mother is making dinner.'),
    trad('Il est en train de pleuvoir.', 'It’s raining.', 'Está lloviendo.'),
  ]);
  plus('a2-duracion', [
    trou('Vivo aquí {desde} 2019.', 'J’habite ici depuis 2019.', 'I’ve lived here since 2019.'),
    trou('{Hace} dos años que estudio español.', 'Ça fait deux ans que j’étudie l’espagnol.', 'I’ve been studying Spanish for two years.'),
    trou('{Llevo} una hora esperando.', 'J’attends depuis une heure.', 'I’ve been waiting for an hour.'),
    ordre('Nos conocimos hace diez años.', 'Nous nous sommes rencontrés il y a dix ans.', 'We met ten years ago.'),
    trad('Depuis combien de temps tu travailles ici ?', 'How long have you been working here?', '¿Cuánto tiempo llevas trabajando aquí?', '¿Desde cuándo trabajas aquí?', '¿Cuánto tiempo hace que trabajas aquí?'),
  ]);
  plus('a2-muy-mucho', [
    trou('Hace {mucho} calor hoy.', 'Il fait très chaud aujourd’hui.', 'It’s very hot today.'),
    trou('La película es {muy} interesante.', 'Le film est très intéressant.', 'The film is very interesting.'),
    trou('Hablas español muy {bien}.', 'Tu parles très bien espagnol.', 'You speak Spanish very well.'),
    ordre('Tengo muchos amigos en Madrid.', 'J’ai beaucoup d’amis à Madrid.', 'I have lots of friends in Madrid.'),
    trad('C’est un bon restaurant.', 'It’s a good restaurant.', 'Es un buen restaurante.'),
  ]);
  plus('a2-contraste-pasado', [
    trou('Mientras {dormía}, sonó el teléfono. (dormir)', 'Pendant que je dormais, le téléphone a sonné.', 'While I was sleeping, the phone rang.'),
    trou('{Llovía} cuando salimos de casa. (llover)', 'Il pleuvait quand nous sommes sortis.', 'It was raining when we left home.'),
    trou('Ayer {conocí} a tu hermano. (conocer)', 'Hier j’ai fait la connaissance de ton frère.', 'Yesterday I met your brother.'),
    ordre('Estaba en la ducha cuando llamaste.', 'J’étais sous la douche quand tu as appelé.', 'I was in the shower when you called.'),
    trad('Il était tard et il faisait froid.', 'It was late and it was cold.', 'Era tarde y hacía frío.'),
  ]);
  plus('a2-obligacion', [
    trou('{Hay} que llevar mascarilla en el hospital.', 'Il faut porter un masque à l’hôpital.', 'You have to wear a mask in hospital.'),
    trou('Tienes {que} llamar a tu madre.', 'Tu dois appeler ta mère.', 'You have to call your mother.'),
    trou('No {debes} conducir tan rápido.', 'Tu ne dois pas conduire si vite.', 'You mustn’t drive so fast.'),
    ordre('No hace falta traer nada a la fiesta.', 'Pas besoin d’apporter quoi que ce soit à la fête.', 'There’s no need to bring anything to the party.'),
    trad('Il faut se dépêcher.', 'We need to hurry.', 'Hay que darse prisa.', 'Hay que apurarse.'),
  ]);
  plus('a2-a-personal', [
    trou('Visité {a} mis abuelos el domingo.', 'J’ai rendu visite à mes grands-parents dimanche.', 'I visited my grandparents on Sunday.'),
    trou('¿Conoces {a} Laura?', 'Tu connais Laura ?', 'Do you know Laura?'),
    trou('Busco {a} mi hermano en la estación.', 'Je cherche mon frère.', 'I’m looking for my brother.'),
    ordre('Ayer vi a tu profesor en el metro.', 'Hier j’ai vu ton professeur dans le métro.', 'Yesterday I saw your teacher on the underground.'),
    trad('J’aime beaucoup ma famille.', 'I love my family very much.', 'Quiero mucho a mi familia.'),
  ]);
  plus('a2-soler', [
    trou('Los domingos {suelo} comer con mis padres.', 'Le dimanche, j’ai l’habitude de déjeuner avec mes parents.', 'On Sundays I usually have lunch with my parents.'),
    trou('¿A qué hora {sueles} cenar?', 'À quelle heure dînes-tu d’habitude ?', 'What time do you usually have dinner?'),
    trou('En España se {suele} cenar tarde.', 'En Espagne, on dîne généralement tard.', 'In Spain people usually have dinner late.'),
    ordre('De niño solía pasar los veranos en el pueblo.', 'Enfant, je passais les étés au village.', 'As a child I used to spend summers in the village.'),
    trad('Nous allons d’habitude au cinéma le samedi.', 'We usually go to the cinema on Saturdays.', 'Solemos ir al cine los sábados.'),
  ]);
})();
