// =====================================================================
//  Conversations supplémentaires (12), A1 → B1. Même format que simulations.js.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const D = (es, fr, en) => ({ es, fr, en });
  const O = (es, fr, en, note, rfr, ren) => ({ es, fr, en, note, retour: T(rfr, ren) });
  const sim = (o) => window.SIMULATIONS.push(o);

  // ------------------------------------------------------------ A1
  sim({ id: 'lavanderia-lima', niveau: 'A1', drapeau: '🇵🇪', decor: '🧺', voix: 'es-PE', lieu: 'Lima',
    titre: T('À la laverie', 'At the laundry'), es: 'En la lavandería',
    contexte: T('Ton sac est plein de vêtements sales. Tu entres dans une laverie de Lima.', 'Your bag is full of dirty clothes. You go into a laundry in Lima.'),
    objectif: T('Laisser ton linge, demander le prix et l’heure.', 'Leave your washing, ask the price and the time.'),
    pnj: { nom: 'Señor Quispe', emoji: '👨🏽', role: T('employé de la laverie', 'laundry attendant') },
    etapes: [
      { pnj: D('Buenos días. ¿En qué lo ayudo?', 'Bonjour. Que puis-je faire pour vous ?', 'Good morning. How can I help you?'), options: [
        O('Buenos días. Quiero lavar esta ropa, por favor.', 'Bonjour. Je voudrais laver ces vêtements, s’il vous plaît.', 'Good morning. I’d like to wash these clothes, please.', 2, 'Clair et poli.', 'Clear and polite.'),
        O('Hola. Tengo mucha ropa sucia.', 'Bonjour. J’ai beaucoup de linge sale.', 'Hello. I have a lot of dirty clothes.', 2, 'Il comprend tout de suite.', 'He understands at once.'),
        O('Yo soy sucio.', 'Je suis sale.', 'I am dirty.', 0, 'C’est ton linge qui est sale, pas toi !', 'It’s your clothes that are dirty, not you!') ] },
      { pnj: D('Muy bien. Son cuatro kilos. ¿Es ropa blanca o de color?', 'Très bien. Ça fait quatre kilos. C’est du blanc ou de la couleur ?', 'Very good. It’s four kilos. Is it whites or colours?'), options: [
        O('Es ropa de color.', 'C’est de la couleur.', 'It’s colours.', 2, 'Tu réponds exactement à la question.', 'You answer exactly what was asked.'),
        O('Hay dos camisas blancas y pantalones negros.', 'Il y a deux chemises blanches et des pantalons noirs.', 'There are two white shirts and black trousers.', 2, 'Très précis, et les accords sont bons.', 'Very precise, and the agreement is right.'),
        O('Mi color es azul.', 'Ma couleur est le bleu.', 'My colour is blue.', 0, 'Il parle des vêtements.', 'He’s talking about the clothes.') ] },
      { pnj: D('Perfecto. Son veinte soles.', 'Parfait. Ça fait vingt soles.', 'Perfect. That’s twenty soles.'), options: [
        O('Aquí tiene. ¿A qué hora está lista?', 'Voici. À quelle heure est-ce prêt ?', 'Here you are. What time will it be ready?', 2, 'Tu paies et tu poses la question utile.', 'You pay and ask the useful question.'),
        O('Vale. ¿Pago ahora o después?', 'D’accord. Je paie maintenant ou après ?', 'OK. Do I pay now or later?', 2, 'Bonne question.', 'Good question.'),
        O('Son las veinte.', 'Il est vingt heures.', 'It’s eight p.m.', 0, 'Vingt soles, c’est le prix, pas l’heure.', 'Twenty soles is the price, not the time.') ] },
      { pnj: D('Está lista a las seis de la tarde. ¿Cómo se llama usted?', 'C’est prêt à six heures du soir. Comment vous appelez-vous ?', 'It’ll be ready at six in the evening. What’s your name?'), options: [
        O('Me llamo Alex Martin. Vuelvo a las seis.', 'Je m’appelle Alex Martin. Je reviens à six heures.', 'My name is Alex Martin. I’ll be back at six.', 2, 'Parfait.', 'Perfect.'),
        O('Soy Alex. ¿Hasta qué hora está abierto?', 'Je suis Alex. C’est ouvert jusqu’à quelle heure ?', 'I’m Alex. How late are you open?', 2, 'Prévoyant.', 'Thinking ahead.'),
        O('Se llama Alex.', 'Il s’appelle Alex.', 'His name is Alex.', 1, 'Pour toi : « me llamo ».', 'For yourself: “me llamo”.') ] },
    ],
    fin: D('Muy bien, señor Alex. ¡Hasta la tarde!', 'Très bien, monsieur Alex. À ce soir !', 'Very good, Mr Alex. See you this evening!') });

  sim({ id: 'parque-managua', niveau: 'A1', drapeau: '🇳🇮', decor: '🌳', voix: 'es-NI', lieu: 'Managua',
    titre: T('Un chien perdu', 'A lost dog'), es: 'El perro perdido',
    contexte: T('Dans un parc de Managua, une fille cherche son chien. Tu viens d’en voir un.', 'In a Managua park, a girl is looking for her dog. You’ve just seen one.'),
    objectif: T('Décrire un animal et dire où il est.', 'Describe an animal and say where it is.'),
    pnj: { nom: 'Darling', emoji: '👧🏽', role: T('fillette inquiète', 'worried girl') },
    etapes: [
      { pnj: D('¡Hola! Busco a mi perro. ¿Lo has visto?', 'Bonjour ! Je cherche mon chien. Tu l’as vu ?', 'Hi! I’m looking for my dog. Have you seen him?'), options: [
        O('No sé. ¿Cómo es tu perro?', 'Je ne sais pas. Comment est ton chien ?', 'I don’t know. What’s your dog like?', 2, '« ¿Cómo es? » demande une description.', '“¿Cómo es?” asks for a description.'),
        O('Hay un perro cerca de la fuente.', 'Il y a un chien près de la fontaine.', 'There’s a dog near the fountain.', 2, 'Bon usage de « hay ».', 'Good use of “hay”.'),
        O('¿Cómo está tu perro?', 'Comment va ton chien ?', 'How is your dog?', 1, '« Está » demande des nouvelles. Pour décrire : « es ».', '“Está” asks how he’s feeling. To describe: “es”.') ] },
      { pnj: D('Es pequeño y marrón. Tiene las orejas largas.', 'Il est petit et marron. Il a de longues oreilles.', 'He’s small and brown. He has long ears.'), options: [
        O('¡Sí! Está allí, detrás del árbol grande.', 'Oui ! Il est là-bas, derrière le grand arbre.', 'Yes! He’s over there, behind the big tree.', 2, 'Lieu très précis.', 'A very precise place.'),
        O('El perro de la fuente es blanco. No es tu perro.', 'Le chien de la fontaine est blanc. Ce n’est pas ton chien.', 'The dog by the fountain is white. It’s not your dog.', 2, 'Logique et bien construit.', 'Logical and well built.'),
        O('Yo tengo las orejas pequeñas.', 'Moi, j’ai de petites oreilles.', 'I have small ears.', 0, 'Tant mieux, mais cela ne l’aide pas !', 'Good for you, but it doesn’t help her!') ] },
      { pnj: D('¡Ay, sí, es Canelo! Pero tiene miedo y no viene.', 'Oh oui, c’est Canelo ! Mais il a peur et il ne vient pas.', 'Oh yes, it’s Canelo! But he’s scared and won’t come.'), options: [
        O('¿Tiene hambre? Tengo un poco de pan.', 'Il a faim ? J’ai un peu de pain.', 'Is he hungry? I have a bit of bread.', 2, 'Bonne idée, et « tener hambre » est juste.', 'Good idea, and “tener hambre” is right.'),
        O('Vamos despacio y sin hablar.', 'Allons-y doucement et sans parler.', 'Let’s go slowly and without talking.', 2, 'Sage conseil.', 'Wise advice.'),
        O('Soy miedo.', 'Je suis peur.', 'I am fear.', 0, 'On dit « tengo miedo ».', 'Say “tengo miedo”.') ] },
      { pnj: D('¡Ya está aquí! ¡Muchas gracias!', 'Le voilà ! Merci beaucoup !', 'Here he is! Thank you so much!'), options: [
        O('De nada. ¡Qué perro tan bonito!', 'De rien. Quel joli chien !', 'You’re welcome. What a lovely dog!', 2, 'Très gentil.', 'Very kind.'),
        O('No hay problema. ¡Adiós, Canelo!', 'Pas de problème. Au revoir, Canelo !', 'No problem. Bye, Canelo!', 2, 'Naturel et amusant.', 'Natural and fun.'),
        O('Por favor.', 'S’il te plaît.', 'Please.', 0, 'À « gracias », on répond « de nada ».', 'The answer to “gracias” is “de nada”.') ] },
    ],
    fin: D('¡Canelo te da un beso! ¡Adiós!', 'Canelo te fait un bisou ! Au revoir !', 'Canelo sends you a kiss! Bye!') });

  sim({ id: 'pizzeria-montevideo', niveau: 'A1', drapeau: '🇺🇾', decor: '🍕', voix: 'es-UY', lieu: 'Montevideo',
    titre: T('Commander une pizza par téléphone', 'Ordering a pizza by phone'), es: 'Una pizza, por favor',
    contexte: T('Il est tard et tu as faim. Tu appelles une pizzeria de Montevideo.', 'It’s late and you’re hungry. You call a pizzeria in Montevideo.'),
    objectif: T('Commander, donner ton adresse et confirmer.', 'Order, give your address and confirm.'),
    pnj: { nom: 'Gimena', emoji: '👩🏻', role: T('employée de la pizzeria', 'pizzeria employee') },
    etapes: [
      { pnj: D('Pizzería La Esquina, buenas noches.', 'Pizzeria La Esquina, bonsoir.', 'La Esquina pizzeria, good evening.'), options: [
        O('Buenas noches. Quiero una pizza grande, por favor.', 'Bonsoir. Je voudrais une grande pizza, s’il vous plaît.', 'Good evening. I’d like a large pizza, please.', 2, 'Direct et poli.', 'Direct and polite.'),
        O('Hola. ¿Tienen pizza de verduras?', 'Bonjour. Vous avez une pizza aux légumes ?', 'Hi. Do you have a vegetable pizza?', 2, 'Bonne question.', 'Good question.'),
        O('¿Quién eres?', 'Qui es-tu ?', 'Who are you?', 0, 'C’est toi qui appelles !', 'You’re the one calling!') ] },
      { pnj: D('Sí, claro. ¿Con queso y tomate, o también con aceitunas?', 'Oui, bien sûr. Avec fromage et tomate, ou aussi avec des olives ?', 'Yes, of course. With cheese and tomato, or olives too?'), options: [
        O('Con aceitunas, pero sin cebolla.', 'Avec des olives, mais sans oignon.', 'With olives, but no onion.', 2, '« Con » et « sin » : parfait.', '“Con” and “sin”: perfect.'),
        O('Solo queso y tomate, gracias.', 'Seulement fromage et tomate, merci.', 'Just cheese and tomato, thanks.', 2, 'Simple et correct.', 'Simple and correct.'),
        O('No me gusta las aceitunas.', 'Je n’aime pas les olives.', 'I don’t like olives.', 1, 'Au pluriel : « no me gustan ».', 'In the plural: “no me gustan”.') ] },
      { pnj: D('Perfecto. ¿Cuál es su dirección?', 'Parfait. Quelle est votre adresse ?', 'Perfect. What’s your address?'), options: [
        O('Calle Colonia, número quince, segundo piso.', 'Rue Colonia, numéro quinze, deuxième étage.', '15 Colonia Street, second floor.', 2, 'Adresse complète.', 'A complete address.'),
        O('Vivo en la calle Colonia, quince.', 'J’habite au quinze, rue Colonia.', 'I live at 15 Colonia Street.', 2, 'Très bien.', 'Very good.'),
        O('Vivo en una casa bonita.', 'J’habite une jolie maison.', 'I live in a pretty house.', 0, 'Le livreur aura du mal à te trouver.', 'The delivery driver will struggle to find you.') ] },
      { pnj: D('Llega en media hora. ¿Paga en efectivo?', 'Elle arrive dans une demi-heure. Vous payez en espèces ?', 'It’ll be there in half an hour. Are you paying in cash?'), options: [
        O('Sí, en efectivo. ¿Cuánto es?', 'Oui, en espèces. C’est combien ?', 'Yes, in cash. How much is it?', 2, 'Parfait.', 'Perfect.'),
        O('No, con tarjeta, por favor.', 'Non, par carte, s’il vous plaît.', 'No, by card, please.', 2, 'Clair.', 'Clear.'),
        O('No pago.', 'Je ne paie pas.', 'I’m not paying.', 0, 'Alors, pas de pizza !', 'Then no pizza!') ] },
    ],
    fin: D('Muy bien. ¡Buen provecho!', 'Très bien. Bon appétit !', 'Great. Enjoy your meal!') });

  // ------------------------------------------------------------ A2
  sim({ id: 'camping-bariloche', niveau: 'A2', drapeau: '🇦🇷', decor: '⛺', voix: 'es-AR', lieu: 'Bariloche',
    titre: T('Une nuit au camping', 'A night at the campsite'), es: 'En el camping',
    contexte: T('Tu arrives au bord d’un lac de Patagonie avec ta tente, sans réservation.', 'You arrive at a Patagonian lake with your tent and no booking.'),
    objectif: T('Obtenir une place, connaître les règles et les activités.', 'Get a pitch, learn the rules and the activities.'),
    pnj: { nom: 'Lautaro', emoji: '🧔🏻', role: T('gardien du camping', 'campsite warden') },
    etapes: [
      { pnj: D('¡Hola! ¿Tenés reserva?', 'Salut ! Tu as une réservation ?', 'Hi! Do you have a booking?'), options: [
        O('No, no reservé. ¿Queda algún lugar libre?', 'Non, je n’ai pas réservé. Il reste une place ?', 'No, I didn’t book. Is there any space left?', 2, 'Honnête et direct.', 'Honest and direct.'),
        O('Lo siento, no sabía que era necesario.', 'Désolé, je ne savais pas que c’était nécessaire.', 'Sorry, I didn’t know it was necessary.', 2, 'Bon imparfait.', 'Good imperfect.'),
        O('Sí, reservaré ayer.', 'Oui, je réserverai hier.', 'Yes, I will book yesterday.', 0, 'Futur et « ayer » ne vont pas ensemble.', 'Future and “ayer” don’t go together.') ] },
      { pnj: D('Tenés suerte, queda uno al lado del lago. ¿Cuántas noches te vas a quedar?', 'Tu as de la chance, il en reste une au bord du lac. Combien de nuits vas-tu rester ?', 'You’re lucky, there’s one left by the lake. How many nights are you staying?'), options: [
        O('Dos noches. ¿Hace mucho frío por la noche?', 'Deux nuits. Il fait très froid la nuit ?', 'Two nights. Is it very cold at night?', 2, 'Question utile en Patagonie !', 'A useful question in Patagonia!'),
        O('Una noche, y si me gusta, me quedo más.', 'Une nuit, et si ça me plaît, je reste plus longtemps.', 'One night, and if I like it I’ll stay longer.', 2, 'Belle phrase avec « si ».', 'Nice “si” sentence.'),
        O('Me quedé dos noches.', 'Je suis resté deux nuits.', 'I stayed two nights.', 1, 'Tu parles au passé, or tu arrives.', 'That’s the past, but you’ve only just arrived.') ] },
      { pnj: D('Perfecto. Ojo: no se puede hacer fuego fuera de los fogones, y hay silencio a las once.', 'Parfait. Attention : on ne peut pas faire de feu hors des foyers, et c’est le silence à onze heures.', 'Great. Careful: no fires outside the fire pits, and quiet time starts at eleven.'), options: [
        O('Entendido. ¿Dónde están las duchas?', 'Compris. Où sont les douches ?', 'Understood. Where are the showers?', 2, 'Tu confirmes et tu avances.', 'You confirm and move on.'),
        O('De acuerdo. ¿Puedo cocinar con un hornillo de gas?', 'D’accord. Je peux cuisiner avec un réchaud à gaz ?', 'All right. Can I cook on a gas stove?', 2, 'Très responsable.', 'Very responsible.'),
        O('Voy a cantar toda la noche.', 'Je vais chanter toute la nuit.', 'I’m going to sing all night.', 0, 'Les voisins ne seront pas ravis.', 'The neighbours won’t be thrilled.') ] },
      { pnj: D('Al fondo, a la izquierda. Mañana sale una caminata al cerro. ¿Te interesa?', 'Au fond à gauche. Demain, il y a une randonnée jusqu’au sommet. Ça t’intéresse ?', 'At the back, on the left. There’s a hike up the hill tomorrow. Interested?'), options: [
        O('¡Me interesa mucho! ¿Es más difícil que la del lago?', 'Ça m’intéresse beaucoup ! C’est plus difficile que celle du lac ?', 'Very much! Is it harder than the lake one?', 2, 'Comparatif bien construit.', 'A well-built comparative.'),
        O('Hoy caminé diez kilómetros. Prefiero descansar.', 'Aujourd’hui, j’ai marché dix kilomètres. Je préfère me reposer.', 'I walked ten kilometres today. I’d rather rest.', 2, 'Bonne raison, bon passé.', 'Good reason, good past tense.'),
        O('No soy interesante.', 'Je ne suis pas intéressant.', 'I’m not interesting.', 0, 'On dit « no me interesa ».', 'Say “no me interesa”.') ] },
    ],
    fin: D('Dale. Si ves un zorro, no le des comida. ¡Que descanses!', 'Ça marche. Si tu vois un renard, ne le nourris pas. Repose-toi bien !', 'Right. If you see a fox, don’t feed it. Sleep well!') });

  sim({ id: 'optica-sevilla', niveau: 'A2', drapeau: '🇪🇸', decor: '👓', voix: 'es-ES', lieu: 'Sevilla',
    titre: T('Des lunettes cassées', 'Broken glasses'), es: 'En la óptica',
    contexte: T('Tu t’es assis sur tes lunettes. Tu entres chez un opticien de Séville.', 'You sat on your glasses. You go into an optician’s in Seville.'),
    objectif: T('Raconter l’accident et choisir une solution.', 'Explain the accident and choose a solution.'),
    pnj: { nom: 'Rocío', emoji: '👩🏻‍⚕️', role: T('opticienne', 'optician') },
    etapes: [
      { pnj: D('Buenas tardes. ¡Uy! ¿Qué les ha pasado a esas gafas?', 'Bonjour. Oh ! Qu’est-il arrivé à ces lunettes ?', 'Good afternoon. Oh! What happened to those glasses?'), options: [
        O('Me senté encima y se rompieron.', 'Je me suis assis dessus et elles se sont cassées.', 'I sat on them and they broke.', 2, 'Deux passés bien formés.', 'Two well-formed past tenses.'),
        O('Las dejé en el sofá y mi hijo se sentó encima.', 'Je les ai laissées sur le canapé et mon fils s’est assis dessus.', 'I left them on the sofa and my son sat on them.', 2, 'Récit complet.', 'A complete account.'),
        O('Las gafas me sentaron.', 'Les lunettes m’ont assis.', 'The glasses sat me down.', 0, 'C’est l’inverse !', 'It’s the other way round!') ] },
      { pnj: D('Los cristales están bien, pero la montura no tiene arreglo. ¿Quiere ver otras?', 'Les verres sont en bon état, mais la monture est irréparable. Vous voulez en voir d’autres ?', 'The lenses are fine but the frame can’t be mended. Would you like to see others?'), options: [
        O('Sí, busco unas parecidas, pero más ligeras.', 'Oui, j’en cherche des semblables, mais plus légères.', 'Yes, I’m looking for similar ones, but lighter.', 2, 'Très précis.', 'Very precise.'),
        O('Sí. ¿Tiene algunas que no sean muy caras?', 'Oui. Vous en avez qui ne soient pas trop chères ?', 'Yes. Do you have some that aren’t too expensive?', 2, 'Déjà un subjonctif : bravo !', 'A subjunctive already: well done!'),
        O('No, prefiero no ver.', 'Non, je préfère ne pas voir.', 'No, I prefer not to see.', 1, 'Drôle… mais dangereux au volant.', 'Funny… but dangerous when driving.') ] },
      { pnj: D('Pruébese estas. Le quedan muy bien con esa cara tan fina.', 'Essayez celles-ci. Elles vous vont très bien avec ce visage si fin.', 'Try these on. They really suit your slim face.'), options: [
        O('Me gustan, pero me aprietan un poco detrás de las orejas.', 'Elles me plaisent, mais elles serrent un peu derrière les oreilles.', 'I like them, but they’re a bit tight behind the ears.', 2, 'Détail utile, bien exprimé.', 'A useful detail, well put.'),
        O('Me gustan más estas que las redondas.', 'Celles-ci me plaisent plus que les rondes.', 'I like these more than the round ones.', 2, 'Bonne comparaison.', 'A good comparison.'),
        O('Soy muy bien con ellas.', 'Je suis très bien avec.', 'I am very well with them.', 1, 'On dit « me quedan muy bien ».', 'Say “me quedan muy bien”.') ] },
      { pnj: D('Se las ajusto en un momento. Estarán listas mañana por la tarde.', 'Je vous les ajuste tout de suite. Elles seront prêtes demain après-midi.', 'I’ll adjust them in a moment. They’ll be ready tomorrow afternoon.'), options: [
        O('Es que sin gafas no veo nada. ¿No puede ser hoy?', 'C’est que, sans lunettes, je ne vois rien. Ce ne serait pas possible aujourd’hui ?', 'The thing is, I can’t see without glasses. Could it be today?', 2, '« Es que » introduit bien une excuse.', '“Es que” introduces a reason nicely.'),
        O('Muy bien. ¿Tienen garantía?', 'Très bien. Elles sont garanties ?', 'Fine. Do they come with a guarantee?', 2, 'Prudent.', 'Sensible.'),
        O('Mañana estuve aquí.', 'Demain, j’étais ici.', 'Tomorrow I was here.', 0, 'Il faut le futur : « estaré ».', 'You need the future: “estaré”.') ] },
    ],
    fin: D('Le voy a hacer un favor: vuelva en una hora. ¡Y no se siente encima!', 'Je vais vous rendre service : revenez dans une heure. Et ne vous asseyez pas dessus !', 'I’ll do you a favour: come back in an hour. And don’t sit on them!') });

  sim({ id: 'adoptar-gato-quito', niveau: 'A2', drapeau: '🇪🇨', decor: '🐈', voix: 'es-EC', lieu: 'Quito',
    titre: T('Adopter un chat', 'Adopting a cat'), es: 'Adoptar un gato',
    contexte: T('Tu visites un refuge pour animaux à Quito.', 'You’re visiting an animal shelter in Quito.'),
    objectif: T('Parler de ton logement et de tes habitudes, puis choisir.', 'Talk about your home and habits, then choose.'),
    pnj: { nom: 'Belén', emoji: '👩🏽', role: T('bénévole du refuge', 'shelter volunteer') },
    etapes: [
      { pnj: D('¡Bienvenido! ¿Has tenido animales antes?', 'Bienvenue ! Tu as déjà eu des animaux ?', 'Welcome! Have you had pets before?'), options: [
        O('Sí, cuando era pequeño teníamos dos gatos.', 'Oui, quand j’étais petit, nous avions deux chats.', 'Yes, when I was little we had two cats.', 2, 'Imparfait parfait.', 'Perfect imperfect.'),
        O('No, nunca, pero tengo muchas ganas de aprender.', 'Non, jamais, mais j’ai très envie d’apprendre.', 'No, never, but I’m keen to learn.', 2, 'Honnête et motivé.', 'Honest and motivated.'),
        O('Sí, comí un gato.', 'Oui, j’ai mangé un chat.', 'Yes, I ate a cat.', 0, 'Attention ! « Tuve un gato ».', 'Careful! “Tuve un gato”.') ] },
      { pnj: D('¿Vives en casa o en departamento? ¿Pasas mucho tiempo fuera?', 'Tu vis en maison ou en appartement ? Tu es souvent absent ?', 'Do you live in a house or a flat? Are you out a lot?'), options: [
        O('Vivo en un departamento y trabajo en casa tres días por semana.', 'Je vis en appartement et je travaille chez moi trois jours par semaine.', 'I live in a flat and work from home three days a week.', 2, 'Tu réponds aux deux questions.', 'You answer both questions.'),
        O('En un departamento pequeño, pero con balcón.', 'Dans un petit appartement, mais avec un balcon.', 'In a small flat, but with a balcony.', 2, 'Elle parlera sûrement du balcon !', 'She’ll surely mention the balcony!'),
        O('Suelo vivir en Marte.', 'J’habite d’habitude sur Mars.', 'I usually live on Mars.', 0, 'Le refuge ne livre pas si loin.', 'The shelter doesn’t deliver that far.') ] },
      { pnj: D('Entonces te presento a Luna. Es mayor, tranquila y un poco sorda.', 'Alors je te présente Luna. Elle est âgée, calme et un peu sourde.', 'Then meet Luna. She’s older, calm and a bit deaf.'), options: [
        O('¡Qué dulce! ¿Cuántos años tiene?', 'Qu’elle est douce ! Quel âge a-t-elle ?', 'She’s so sweet! How old is she?', 2, 'Naturel.', 'Natural.'),
        O('No me importa que sea mayor. ¿Come algo especial?', 'Ça ne me dérange pas qu’elle soit âgée. Elle mange quelque chose de spécial ?', 'I don’t mind that she’s older. Does she eat anything special?', 2, 'Bonne question pratique.', 'A good practical question.'),
        O('¿No tiene una más nueva?', 'Vous n’en avez pas une plus neuve ?', 'Don’t you have a newer one?', 0, 'Un chat n’est pas un téléphone.', 'A cat isn’t a phone.') ] },
      { pnj: D('Tiene once años. Si quieres, puedes llevártela una semana para probar.', 'Elle a onze ans. Si tu veux, tu peux la prendre une semaine à l’essai.', 'She’s eleven. If you like, you can take her for a week’s trial.'), options: [
        O('Me encantaría. ¿Qué tengo que comprar antes?', 'J’adorerais. Que dois-je acheter avant ?', 'I’d love to. What do I need to buy first?', 2, 'Responsable.', 'Responsible.'),
        O('Quiero pensarlo un poco. ¿Puedo volver el sábado?', 'Je veux y réfléchir un peu. Je peux revenir samedi ?', 'I want to think about it. Can I come back on Saturday?', 2, 'Adopter, ça se réfléchit.', 'Adopting takes thought.'),
        O('Sí, me la llevé.', 'Oui, je l’ai emportée.', 'Yes, I took her.', 1, 'Au présent : « me la llevo ».', 'In the present: “me la llevo”.') ] },
    ],
    fin: D('Mira, se ha dormido en tu mochila. Creo que ya te ha elegido ella.', 'Regarde, elle s’est endormie dans ton sac. Je crois que c’est elle qui t’a choisi.', 'Look, she’s fallen asleep in your bag. I think she’s already chosen you.') });

  // ------------------------------------------------------------ B1
  sim({ id: 'comisaria-barcelona', niveau: 'B1', drapeau: '🇪🇸', decor: '👮', voix: 'es-ES', lieu: 'Barcelona',
    titre: T('Déclarer un vol', 'Reporting a theft'), es: 'Poner una denuncia',
    contexte: T('On t’a volé ton sac à dos à une terrasse. Tu vas au commissariat.', 'Your backpack was stolen at a café terrace. You go to the police station.'),
    objectif: T('Raconter les faits, décrire les objets et demander un document.', 'Tell what happened, describe the items and ask for a document.'),
    pnj: { nom: 'Agente Vidal', emoji: '👮🏻', role: T('policier', 'police officer') },
    etapes: [
      { pnj: D('Siéntese, por favor. Cuénteme qué ha pasado.', 'Asseyez-vous, je vous prie. Racontez-moi ce qui s’est passé.', 'Please sit down. Tell me what happened.'), options: [
        O('Estaba tomando un café cuando me di cuenta de que mi mochila había desaparecido.', 'J’étais en train de boire un café quand je me suis rendu compte que mon sac à dos avait disparu.', 'I was having a coffee when I realised my backpack had disappeared.', 2, 'Trois temps du passé bien enchaînés.', 'Three past tenses nicely linked.'),
        O('Me han robado la mochila en una terraza, hace una hora.', 'On m’a volé mon sac à dos à une terrasse, il y a une heure.', 'My backpack was stolen at a terrace an hour ago.', 2, 'L’essentiel est dit.', 'The essentials are there.'),
        O('He robado una mochila.', 'J’ai volé un sac à dos.', 'I’ve stolen a backpack.', 0, 'Tu viens d’avouer un vol ! « Me han robado ».', 'You’ve just confessed! “Me han robado”.') ] },
      { pnj: D('¿Vio a alguien sospechoso cerca de su mesa?', 'Avez-vous vu quelqu’un de suspect près de votre table ?', 'Did you see anyone suspicious near your table?'), options: [
        O('Había un chico que llevaba una gorra y que me preguntó la hora.', 'Il y avait un garçon qui portait une casquette et qui m’a demandé l’heure.', 'There was a young man wearing a cap who asked me the time.', 2, 'Description et action bien distinguées.', 'Description and action clearly separated.'),
        O('No, no vi a nadie, estaba mirando el móvil.', 'Non, je n’ai vu personne, je regardais mon portable.', 'No, I saw no one, I was looking at my phone.', 2, 'Honnête ; double négation correcte.', 'Honest; correct double negative.'),
        O('No vi alguien.', 'Je n’ai pas vu quelqu’un.', 'I didn’t see someone.', 1, 'Dans une négation : « no vi a nadie ».', 'In a negative: “no vi a nadie”.') ] },
      { pnj: D('Es un truco habitual. ¿Qué llevaba en la mochila?', 'C’est une ruse courante. Qu’aviez-vous dans le sac ?', 'It’s a common trick. What was in the backpack?'), options: [
        O('El pasaporte, un cargador y unos cincuenta euros. Por suerte, el móvil lo tenía yo.', 'Mon passeport, un chargeur et une cinquantaine d’euros. Heureusement, j’avais mon portable sur moi.', 'My passport, a charger and about fifty euros. Luckily I had my phone on me.', 2, 'Liste précise.', 'A precise list.'),
        O('Lo más importante es el pasaporte, porque vuelvo a casa el viernes.', 'Le plus important, c’est le passeport, car je rentre chez moi vendredi.', 'The most important thing is my passport, because I fly home on Friday.', 2, 'Tu signales l’urgence.', 'You flag the urgency.'),
        O('Cosas.', 'Des choses.', 'Stuff.', 0, 'Il lui faut des détails.', 'He needs details.') ] },
      { pnj: D('Entonces tendrá que ir a su consulado. ¿Necesita algo más de nosotros?', 'Alors vous devrez aller à votre consulat. Avez-vous besoin d’autre chose ?', 'Then you’ll have to go to your consulate. Do you need anything else from us?'), options: [
        O('Sí, me gustaría que me diera una copia de la denuncia para el seguro.', 'Oui, j’aimerais que vous me donniez une copie de la plainte pour l’assurance.', 'Yes, I’d like you to give me a copy of the report for my insurance.', 2, 'Subjonctif imparfait impeccable.', 'Impeccable imperfect subjunctive.'),
        O('¿Me avisarán si aparece la mochila?', 'Vous me préviendrez si on retrouve le sac ?', 'Will you let me know if the backpack turns up?', 2, 'Bonne question.', 'Good question.'),
        O('Sí, otro café.', 'Oui, un autre café.', 'Yes, another coffee.', 0, 'Ce n’est pas une terrasse !', 'This isn’t a café!') ] },
    ],
    fin: D('Aquí tiene la copia. Y un consejo: la mochila, siempre entre los pies.', 'Voici la copie. Et un conseil : le sac, toujours entre les pieds.', 'Here’s your copy. And a tip: always keep your bag between your feet.') });

  sim({ id: 'tortugas-tortuguero', niveau: 'B1', drapeau: '🇨🇷', decor: '🐢', voix: 'es-CR', lieu: 'Tortuguero',
    titre: T('Protéger les tortues', 'Protecting the turtles'), es: 'Voluntario con las tortugas',
    contexte: T('Première nuit de bénévolat sur une plage du Costa Rica où pondent les tortues.', 'Your first volunteer night on a Costa Rican beach where turtles lay their eggs.'),
    objectif: T('Comprendre les consignes, poser des questions et réagir.', 'Understand the instructions, ask questions and react.'),
    pnj: { nom: 'Don Eladio', emoji: '👴🏽', role: T('gardien de la plage', 'beach warden') },
    etapes: [
      { pnj: D('Pura vida. Antes de salir, apague la linterna: la luz blanca desorienta a las tortugas.', 'Pura vida. Avant de partir, éteignez la lampe : la lumière blanche désoriente les tortues.', 'Pura vida. Before we go, switch off your torch: white light disorients the turtles.'), options: [
        O('Perdone, no lo sabía. ¿Se puede usar luz roja?', 'Pardon, je ne savais pas. On peut utiliser une lumière rouge ?', 'Sorry, I didn’t know. Can we use a red light?', 2, 'Tu apprends vite !', 'You’re a quick learner!'),
        O('Ya está apagada. ¿Tampoco se pueden hacer fotos?', 'C’est éteint. On ne peut pas non plus prendre de photos ?', 'It’s off. No photos either?', 2, '« Tampoco » bien placé.', '“Tampoco” well placed.'),
        O('No apago nada, tengo miedo.', 'Je n’éteins rien, j’ai peur.', 'I’m not switching anything off, I’m scared.', 1, 'Compréhensible, mais demande plutôt de l’aide.', 'Understandable, but ask for help instead.') ] },
      { pnj: D('Con flash, nunca. Mire: ¿ve esas huellas? Acaba de subir una.', 'Avec le flash, jamais. Regardez : vous voyez ces traces ? Une tortue vient de monter.', 'Never with flash. Look: see those tracks? One has just come up.'), options: [
        O('¡Qué emoción! ¿Qué hacemos ahora, esperamos?', 'Quelle émotion ! Que fait-on, on attend ?', 'How exciting! What do we do now, wait?', 2, 'Enthousiaste et prudent.', 'Enthusiastic and careful.'),
        O('Nunca había visto unas huellas tan grandes.', 'Je n’avais jamais vu de traces aussi grandes.', 'I’d never seen such big tracks.', 2, 'Plus-que-parfait naturel.', 'A natural pluperfect.'),
        O('Voy a tocarla.', 'Je vais la toucher.', 'I’m going to touch it.', 0, 'Surtout pas : elle retournerait à la mer.', 'Definitely not: she’d go back to the sea.') ] },
      { pnj: D('Esperamos a que empiece a poner los huevos. Luego los contamos, sin hablar.', 'On attend qu’elle commence à pondre. Ensuite, on compte les œufs, sans parler.', 'We wait until she starts laying. Then we count the eggs, without talking.'), options: [
        O('¿Y por qué hay que contarlos?', 'Et pourquoi faut-il les compter ?', 'And why do we have to count them?', 2, 'Curiosité bienvenue.', 'Welcome curiosity.'),
        O('De acuerdo. ¿Cuántos suele poner cada una?', 'D’accord. Combien chacune en pond-elle d’habitude ?', 'All right. How many does each one usually lay?', 2, '« Soler » bien utilisé.', '“Soler” used well.'),
        O('¿Están ricos los huevos?', 'Ils sont bons, les œufs ?', 'Are the eggs tasty?', 0, 'Leur vol est justement le problème.', 'Egg poaching is precisely the problem.') ] },
      { pnj: D('Unos cien. Pero de cada mil crías, muy pocas llegan a adultas. Por eso estamos aquí.', 'Une centaine. Mais sur mille petits, très peu deviennent adultes. C’est pour ça que nous sommes là.', 'About a hundred. But out of a thousand hatchlings very few reach adulthood. That’s why we’re here.'), options: [
        O('Es una pena que sobrevivan tan pocas. ¿Qué más puedo hacer para ayudar?', 'C’est dommage que si peu survivent. Que puis-je faire de plus pour aider ?', 'It’s a pity so few survive. What else can I do to help?', 2, 'Émotion + subjonctif : très bien.', 'Emotion + subjunctive: very good.'),
        O('Entonces vale la pena no dormir.', 'Alors ça vaut la peine de ne pas dormir.', 'Then it’s worth losing sleep.', 2, 'Belle réponse.', 'A lovely answer.'),
        O('Mil es mucho.', 'Mille, c’est beaucoup.', 'A thousand is a lot.', 1, 'Tu passes à côté du message.', 'You miss the message.') ] },
    ],
    fin: D('Ciento doce huevos. Apúntelo usted: esta tortuga ya es un poco suya.', 'Cent douze œufs. Notez-le vous-même : cette tortue est déjà un peu la vôtre.', 'A hundred and twelve eggs. You write it down: this turtle’s a little bit yours now.') });

  sim({ id: 'guitarra-sanjuan', niveau: 'B1', drapeau: '🇵🇷', decor: '🎸', voix: 'es-PR', lieu: 'San Juan',
    titre: T('Reprendre la guitare', 'Taking up the guitar again'), es: 'Clases de guitarra',
    contexte: T('Tu veux des cours de guitare à Porto Rico après des années sans jouer.', 'You want guitar lessons in Puerto Rico after years without playing.'),
    objectif: T('Parler de ton parcours, de tes goûts et fixer un horaire.', 'Talk about your background, your tastes and set a schedule.'),
    pnj: { nom: 'Wilfredo', emoji: '👨🏽‍🎤', role: T('professeur de guitare', 'guitar teacher') },
    etapes: [
      { pnj: D('¡Saludos! Cuéntame, ¿has tocado antes?', 'Salut ! Raconte-moi, tu as déjà joué ?', 'Hi there! So tell me, have you played before?'), options: [
        O('Sí, tocaba de adolescente, pero lo dejé hace diez años.', 'Oui, je jouais à l’adolescence, mais j’ai arrêté il y a dix ans.', 'Yes, I played as a teenager, but I gave up ten years ago.', 2, 'Habitude puis rupture : parfait.', 'Habit then break: perfect.'),
        O('Un poco. Se me han olvidado casi todos los acordes.', 'Un peu. J’ai oublié presque tous les accords.', 'A little. I’ve forgotten almost all the chords.', 2, '« Se me han olvidado » : excellent.', '“Se me han olvidado”: excellent.'),
        O('Sí, jugaba la guitarra.', 'Oui, je jouais de la guitare.', 'Yes, I played the guitar.', 1, 'Un instrument, on le « toca ».', 'For instruments, use “tocar”.') ] },
      { pnj: D('Tranquilo, los dedos tienen memoria. ¿Qué música te gustaría tocar?', 'Ne t’inquiète pas, les doigts ont de la mémoire. Quelle musique aimerais-tu jouer ?', 'Don’t worry, fingers remember. What music would you like to play?'), options: [
        O('Me gustaría aprender boleros, sobre todo los que cantaba mi abuelo.', 'J’aimerais apprendre des boléros, surtout ceux que chantait mon grand-père.', 'I’d like to learn boleros, especially the ones my grandfather sang.', 2, 'Touchant et bien construit.', 'Touching and well built.'),
        O('Cualquier cosa que no sea demasiado difícil.', 'N’importe quoi qui ne soit pas trop difficile.', 'Anything that isn’t too difficult.', 2, 'Subjonctif après « cualquier cosa que ».', 'Subjunctive after “cualquier cosa que”.'),
        O('Me gusta la música.', 'J’aime la musique.', 'I like music.', 1, 'Un peu vague.', 'A bit vague.') ] },
      { pnj: D('¡Qué bueno! Pero te aviso: hay que practicar todos los días, aunque sean diez minutos.', 'Super ! Mais je te préviens : il faut s’exercer tous les jours, ne serait-ce que dix minutes.', 'Great! But I warn you: you have to practise every day, even if it’s only ten minutes.'), options: [
        O('Me parece justo. Practicaré después de cenar.', 'Ça me semble normal. Je m’exercerai après le dîner.', 'Fair enough. I’ll practise after dinner.', 2, 'Engagement concret.', 'A concrete commitment.'),
        O('¿Y si un día no puedo?', 'Et si un jour je ne peux pas ?', 'And if one day I can’t?', 2, 'Question honnête.', 'An honest question.'),
        O('Practiqué mañana.', 'Je me suis exercé demain.', 'I practised tomorrow.', 0, 'Le temps ne va pas : « practicaré ».', 'Wrong tense: “practicaré”.') ] },
      { pnj: D('Pues empezamos esta semana. ¿Qué día te conviene?', 'Alors on commence cette semaine. Quel jour te convient ?', 'Then we’ll start this week. Which day suits you?'), options: [
        O('Me vienen mejor los jueves, a partir de las seis.', 'Le jeudi m’arrange le mieux, à partir de six heures.', 'Thursdays suit me best, from six onwards.', 2, 'Expression très naturelle.', 'A very natural phrase.'),
        O('Cualquier día menos el lunes. ¿Tengo que traer mi guitarra?', 'N’importe quel jour sauf le lundi. Je dois apporter ma guitare ?', 'Any day but Monday. Should I bring my guitar?', 2, 'Pratique.', 'Practical.'),
        O('El jueves pasado.', 'Jeudi dernier.', 'Last Thursday.', 0, 'Il faudrait une machine à remonter le temps.', 'You’d need a time machine.') ] },
    ],
    fin: D('¡Wepa! Nos vemos el jueves. Y córtate las uñas de la mano izquierda.', 'Génial ! À jeudi. Et coupe-toi les ongles de la main gauche.', 'Wepa! See you Thursday. And cut the nails on your left hand.') });
})();
