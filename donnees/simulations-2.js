// =====================================================================
//  Conversations supplémentaires (A1 → C1). Même format que simulations.js :
//  O(espagnol, français, english, note 0-2, retour fr, retour en)
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const D = (es, fr, en) => ({ es, fr, en });
  const O = (es, fr, en, note, rfr, ren) => ({ es, fr, en, note, retour: T(rfr, ren) });
  const sim = (o) => window.SIMULATIONS.push(o);

  // ------------------------------------------------------------ A1
  sim({ id: 'taxi-cartagena', niveau: 'A1', drapeau: '🇨🇴', decor: '🚕', voix: 'es-CO', lieu: 'Cartagena',
    titre: T('Prendre un taxi', 'Taking a taxi'), es: 'Un taxi en Cartagena de Indias',
    contexte: T('Tu sors de l’aéroport de Carthagène des Indes avec ta valise. Un taxi s’arrête.', 'You leave Cartagena airport with your suitcase. A taxi pulls up.'),
    objectif: T('Donner l’adresse de ton hôtel, demander le prix et payer.', 'Give your hotel’s address, ask the price and pay.'),
    pnj: { nom: 'Don Álvaro', emoji: '🧔🏽', role: T('chauffeur de taxi', 'taxi driver') },
    etapes: [
      { pnj: D('Buenas tardes. ¿Para dónde va?', 'Bonjour. Vous allez où ?', 'Good afternoon. Where to?'), options: [
        O('Buenas tardes. Al hotel Casa Azul, en el centro, por favor.', 'Bonjour. À l’hôtel Casa Azul, dans le centre, s’il vous plaît.', 'Good afternoon. To the Casa Azul hotel, in the centre, please.', 2, 'Parfait : salutation, destination et « por favor ».', 'Perfect: greeting, destination and “por favor”.'),
        O('Hotel.', 'Hôtel.', 'Hotel.', 1, 'Il faut le nom ou l’adresse de l’hôtel !', 'He needs the hotel’s name or address!'),
        O('Me llamo Ana.', 'Je m’appelle Ana.', 'My name is Ana.', 0, 'Il demande où tu vas, pas ton nom.', 'He’s asking where you’re going, not your name.') ] },
      { pnj: D('Listo. ¿Le ayudo con la maleta?', 'D’accord. Je vous aide avec la valise ?', 'Sure. Shall I help you with your suitcase?'), options: [
        O('Sí, muchas gracias, es muy grande.', 'Oui, merci beaucoup, elle est très grande.', 'Yes, thank you very much, it’s very big.', 2, 'Aimable et clair.', 'Kind and clear.'),
        O('No, gracias, yo puedo.', 'Non merci, je peux.', 'No thanks, I can manage.', 2, 'Refus poli, très naturel.', 'Polite refusal, very natural.'),
        O('Es azul.', 'Elle est bleue.', 'It’s blue.', 0, 'Il ne demande pas la couleur.', 'He didn’t ask the colour.') ] },
      { pnj: D('¿Es su primera vez en Cartagena?', 'C’est votre première fois à Carthagène ?', 'Is this your first time in Cartagena?'), options: [
        O('Sí, es mi primera vez. ¡Hace mucho calor!', 'Oui, c’est ma première fois. Il fait très chaud !', 'Yes, it’s my first time. It’s really hot!', 2, '¡Bacano! Et tu lances la conversation sur la météo.', 'Great! And you get the small talk going about the weather.'),
        O('Sí, primera.', 'Oui, première.', 'Yes, first.', 1, 'Compréhensible, mais « es mi primera vez » est plus naturel.', 'Understandable, but “es mi primera vez” sounds more natural.'),
        O('Tengo una maleta.', 'J’ai une valise.', 'I have a suitcase.', 0, 'Hors sujet.', 'Off topic.') ] },
      { pnj: D('Llegamos. Es el hotel Casa Azul.', 'Nous sommes arrivés. C’est l’hôtel Casa Azul.', 'Here we are. This is the Casa Azul hotel.'), options: [
        O('Gracias. ¿Cuánto le debo?', 'Merci. Combien je vous dois ?', 'Thanks. How much do I owe you?', 2, 'Très bien : « ¿Cuánto le debo? » est la formule idéale.', 'Very good: “¿Cuánto le debo?” is the ideal phrase.'),
        O('¿Cuánto es?', 'C’est combien ?', 'How much is it?', 2, 'Simple et correct.', 'Simple and correct.'),
        O('Adiós.', 'Au revoir.', 'Goodbye.', 0, 'Il faut payer avant de partir !', 'You have to pay before leaving!') ] },
      { pnj: D('Son treinta mil pesos.', 'Ça fait trente mille pesos.', 'That’s thirty thousand pesos.'), options: [
        O('Aquí tiene. ¡Muchas gracias y buen día!', 'Voilà. Merci beaucoup et bonne journée !', 'Here you are. Thanks a lot and have a good day!', 2, '¡Excelente! Trajet réussi.', 'Excellent! Ride completed.'),
        O('¿Acepta tarjeta?', 'Vous acceptez la carte ?', 'Do you take cards?', 1, 'Bonne question, mais beaucoup de taxis ne prennent que les espèces : prévois des pesos.', 'Good question, but many taxis only take cash: carry pesos.'),
        O('No tengo dinero, adiós.', 'Je n’ai pas d’argent, au revoir.', 'I have no money, bye.', 0, '¡Uy! Ça ne se fait pas.', 'Yikes! You can’t do that.') ] },
    ],
    fin: D('Con gusto. ¡Bienvenido a Cartagena, disfrute la ciudad!', 'Avec plaisir. Bienvenue à Carthagène, profitez de la ville !', 'My pleasure. Welcome to Cartagena, enjoy the city!') });

  sim({ id: 'heladeria-buenosaires', niveau: 'A1', drapeau: '🇦🇷', decor: '🍦', voix: 'es-AR', lieu: 'Buenos Aires',
    titre: T('Choisir une glace', 'Choosing an ice cream'), es: 'En una heladería de Palermo',
    contexte: T('Il fait chaud à Buenos Aires. Tu entres dans une « heladería » célèbre du quartier de Palermo.', 'It’s hot in Buenos Aires. You walk into a famous ice-cream shop in Palermo.'),
    objectif: T('Choisir la taille et les parfums de ta glace.', 'Choose the size and flavours of your ice cream.'),
    pnj: { nom: 'Lucas', emoji: '🧑🏻', role: T('vendeur', 'shop assistant') },
    etapes: [
      { pnj: D('¡Hola! ¿Qué te sirvo?', 'Salut ! Qu’est-ce que je te sers ?', 'Hi! What can I get you?'), options: [
        O('Hola, quiero un helado, por favor.', 'Salut, je veux une glace, s’il te plaît.', 'Hi, I’d like an ice cream, please.', 2, 'Parfait.', 'Perfect.'),
        O('Un helado.', 'Une glace.', 'An ice cream.', 1, 'Un peu sec : ajoute « por favor ».', 'A bit curt: add “por favor”.'),
        O('Hace frío.', 'Il fait froid.', 'It’s cold.', 0, 'Il fait chaud, et il te demande ce que tu veux.', 'It’s hot, and he’s asking what you want.') ] },
      { pnj: D('¿Cucurucho o vasito? ¿Y de qué tamaño: un cuarto, medio o un kilo?', 'Cornet ou pot ? Et quelle taille : un quart, un demi ou un kilo ?', 'Cone or cup? And what size: a quarter, a half or a kilo?'), options: [
        O('Un cucurucho chico, por favor.', 'Un petit cornet, s’il te plaît.', 'A small cone, please.', 2, '« Chico » = petit, très utilisé en Argentine.', '“Chico” = small, very common in Argentina.'),
        O('Un kilo en cucurucho.', 'Un kilo en cornet.', 'A kilo in a cone.', 1, 'Un kilo, c’est pour toute une famille !', 'A kilo is for a whole family!'),
        O('Sí.', 'Oui.', 'Yes.', 0, 'Il te propose un choix : réponds avec une option.', 'He’s offering a choice: answer with one option.') ] },
      { pnj: D('Dale. ¿Qué gustos querés?', 'D’accord. Tu veux quels parfums ?', 'OK. Which flavours do you want?'), options: [
        O('Dulce de leche y chocolate, por favor.', 'Confiture de lait et chocolat, s’il te plaît.', 'Dulce de leche and chocolate, please.', 2, '¡Clásico argentino! En Argentine, « gusto » = parfum.', 'An Argentine classic! In Argentina, “gusto” = flavour.'),
        O('Me gusta el chocolate.', 'J’aime le chocolat.', 'I like chocolate.', 1, 'Il comprendra, mais dis directement le parfum : « chocolate, por favor ».', 'He’ll get it, but just say the flavour: “chocolate, por favor”.'),
        O('Tengo veinte años.', 'J’ai vingt ans.', 'I’m twenty.', 0, 'Hors sujet.', 'Off topic.') ] },
      { pnj: D('Acá tenés. Son tres mil pesos.', 'Voilà. Ça fait trois mille pesos.', 'Here you go. That’s three thousand pesos.'), options: [
        O('Tomá. ¡Gracias, che!', 'Tiens. Merci !', 'Here. Thanks, mate!', 2, '« Tomá » et « che » : tu parles déjà comme un Porteño !', '“Tomá” and “che”: you already sound like a Porteño!'),
        O('Aquí tiene, gracias.', 'Voilà, merci.', 'Here you are, thanks.', 2, 'Parfait aussi, plus neutre.', 'Also perfect, more neutral.'),
        O('No me gusta.', 'Je n’aime pas.', 'I don’t like it.', 0, 'Tu ne l’as pas encore goûtée !', 'You haven’t even tasted it yet!') ] },
    ],
    fin: D('¡De nada! Que lo disfrutes.', 'De rien ! Régale-toi.', 'You’re welcome! Enjoy.') });

  sim({ id: 'clase-salamanca', niveau: 'A1', drapeau: '🇪🇸', decor: '🏫', voix: 'es-ES', lieu: 'Salamanca',
    titre: T('Premier jour de cours', 'First day of class'), es: 'El primer día en la escuela de idiomas',
    contexte: T('Tu commences un cours d’espagnol à Salamanque. Ta voisine de table se présente.', 'You’re starting a Spanish course in Salamanca. The student next to you introduces herself.'),
    objectif: T('Te présenter, parler de ta ville et de tes études.', 'Introduce yourself, talk about your city and your studies.'),
    pnj: { nom: 'Yuki', emoji: '👩🏻', role: T('étudiante japonaise', 'Japanese student') },
    etapes: [
      { pnj: D('Hola, soy Yuki. Soy de Japón. ¿Y tú?', 'Salut, je suis Yuki. Je viens du Japon. Et toi ?', 'Hi, I’m Yuki. I’m from Japan. And you?'), options: [
        O('Hola, Yuki. Yo soy Léa y soy de Francia.', 'Salut Yuki. Moi c’est Léa et je viens de France.', 'Hi Yuki. I’m Léa and I’m from France.', 2, 'Parfait : nom et pays avec SER.', 'Perfect: name and country with SER.'),
        O('Yo estoy de Francia.', 'Je suis de France. (verbe incorrect)', 'I’m from France. (wrong verb)', 1, 'L’origine : « Soy de… ».', 'Origin: “Soy de…”.'),
        O('Muy bien, gracias.', 'Très bien, merci.', 'Very well, thanks.', 0, 'Elle ne t’a pas demandé comment tu vas.', 'She didn’t ask how you are.') ] },
      { pnj: D('¡Qué bien! ¿De qué ciudad?', 'Super ! De quelle ville ?', 'Great! Which city?'), options: [
        O('De Lyon. Es una ciudad grande y bonita.', 'De Lyon. C’est une grande et belle ville.', 'From Lyon. It’s a big, pretty city.', 2, 'Très bien, avec deux adjectifs accordés.', 'Very good, with two agreeing adjectives.'),
        O('Lyon, grande.', 'Lyon, grande.', 'Lyon, big.', 1, 'Fais une phrase complète : « Es una ciudad grande ».', 'Make a full sentence: “Es una ciudad grande”.'),
        O('Tengo un gato.', 'J’ai un chat.', 'I have a cat.', 0, 'Hors sujet.', 'Off topic.') ] },
      { pnj: D('¿Por qué estudias español?', 'Pourquoi tu étudies l’espagnol ?', 'Why are you studying Spanish?'), options: [
        O('Porque quiero viajar a México y me gusta mucho la música latina.', 'Parce que je veux voyager au Mexique et j’aime beaucoup la musique latine.', 'Because I want to travel to Mexico and I really like Latin music.', 2, '« Porque » sans accent pour répondre : bravo !', '“Porque” without an accent to answer: well done!'),
        O('Por qué sí.', 'Pourquoi oui. (incorrect)', 'Why yes. (incorrect)', 1, 'Pour répondre : « Porque sí » (en un mot, sans accent).', 'To answer: “Porque sí” (one word, no accent).'),
        O('Es lunes.', 'C’est lundi.', 'It’s Monday.', 0, 'Hors sujet.', 'Off topic.') ] },
      { pnj: D('¡Yo también quiero ir a México! ¿Tomamos un café después de clase?', 'Moi aussi je veux aller au Mexique ! On prend un café après le cours ?', 'I want to go to Mexico too! Shall we have a coffee after class?'), options: [
        O('¡Sí, claro! ¿A qué hora terminamos?', 'Oui, bien sûr ! On finit à quelle heure ?', 'Yes, of course! What time do we finish?', 2, 'Enthousiaste et tu poses une question : parfait.', 'Enthusiastic and you ask a question: perfect.'),
        O('Hoy no puedo, pero mañana sí.', 'Aujourd’hui je ne peux pas, mais demain oui.', 'I can’t today, but tomorrow I can.', 2, 'Refus poli avec une alternative.', 'Polite refusal with an alternative.'),
        O('No me gustas.', 'Tu ne me plais pas.', 'I don’t like you.', 0, 'Très blessant ! Recommence.', 'Very hurtful! Try again.') ] },
    ],
    fin: D('¡Genial! Nos vemos en la cafetería de la plaza Mayor.', 'Génial ! On se retrouve au café de la Plaza Mayor.', 'Great! See you at the café on the Plaza Mayor.') });

  // ------------------------------------------------------------ A2
  sim({ id: 'ropa-guadalajara', niveau: 'A2', drapeau: '🇲🇽', decor: '👕', voix: 'es-MX', lieu: 'Guadalajara',
    titre: T('Acheter des vêtements', 'Buying clothes'), es: 'En una tienda de ropa',
    contexte: T('Tu cherches une chemise pour un mariage à Guadalajara. Une vendeuse s’approche.', 'You’re looking for a shirt for a wedding in Guadalajara. A shop assistant comes over.'),
    objectif: T('Demander ta taille, essayer la chemise et demander un autre coloris.', 'Ask for your size, try the shirt on and ask for another colour.'),
    pnj: { nom: 'Mariana', emoji: '👩🏽‍💼', role: T('vendeuse', 'shop assistant') },
    etapes: [
      { pnj: D('Buenas tardes, ¿le puedo ayudar en algo?', 'Bonjour, je peux vous aider ?', 'Good afternoon, can I help you?'), options: [
        O('Sí, gracias. Busco una camisa elegante para una boda.', 'Oui, merci. Je cherche une chemise élégante pour un mariage.', 'Yes, thanks. I’m looking for a smart shirt for a wedding.', 2, 'Clair et précis.', 'Clear and precise.'),
        O('Camisa.', 'Chemise.', 'Shirt.', 1, 'Fais une phrase : « Busco una camisa ».', 'Make a sentence: “Busco una camisa”.'),
        O('Estoy mirando, mañana.', 'Je regarde, demain.', 'I’m looking, tomorrow.', 0, 'Ça n’a pas de sens.', 'That doesn’t make sense.') ] },
      { pnj: D('Claro. Tenemos estas de lino. ¿Qué talla usa?', 'Bien sûr. Nous avons celles-ci en lin. Quelle taille faites-vous ?', 'Of course. We have these linen ones. What size are you?'), options: [
        O('Uso la talla mediana, la M.', 'Je fais du M, taille moyenne.', 'I wear a medium, an M.', 2, 'Parfait.', 'Perfect.'),
        O('Soy grande.', 'Je suis grand.', 'I’m big.', 1, 'Plutôt : « Uso la talla grande ».', 'Better: “Uso la talla grande”.'),
        O('Me llamo M.', 'Je m’appelle M.', 'My name is M.', 0, 'Elle demande ta taille.', 'She’s asking your size.') ] },
      { pnj: D('Aquí tiene. Los probadores están al fondo.', 'Voici. Les cabines d’essayage sont au fond.', 'Here you are. The fitting rooms are at the back.'), options: [
        O('Gracias. ¿Me la puedo probar ahora?', 'Merci. Je peux l’essayer maintenant ?', 'Thanks. Can I try it on now?', 2, '« Probármela » : pronoms bien utilisés.', 'Pronouns used well.'),
        O('Voy a probarla.', 'Je vais l’essayer.', 'I’m going to try it on.', 2, 'Très naturel.', 'Very natural.'),
        O('No quiero probador.', 'Je ne veux pas de cabine.', 'I don’t want a fitting room.', 1, 'Possible… mais tu risques de te tromper de taille !', 'Possible… but you might get the size wrong!') ] },
      { pnj: D('¿Qué tal le queda?', 'Comment elle vous va ?', 'How does it fit?'), options: [
        O('Me queda bien, pero no me gusta mucho el color. ¿La tiene en azul?', 'Elle me va bien, mais je n’aime pas trop la couleur. Vous l’avez en bleu ?', 'It fits well, but I don’t really like the colour. Do you have it in blue?', 2, '« Quedar bien » = bien aller : excellent.', '“Quedar bien” = to fit well: excellent.'),
        O('Es pequeña.', 'Elle est petite.', 'It’s small.', 1, 'On dit plutôt « Me queda pequeña ».', 'We’d say “Me queda pequeña”.'),
        O('Hace sol.', 'Il fait soleil.', 'It’s sunny.', 0, 'Hors sujet.', 'Off topic.') ] },
      { pnj: D('Sí, aquí está en azul marino. Cuesta seiscientos pesos.', 'Oui, la voici en bleu marine. Elle coûte six cents pesos.', 'Yes, here it is in navy blue. It’s six hundred pesos.'), options: [
        O('Perfecto, me la llevo. ¿Puedo pagar con tarjeta?', 'Parfait, je la prends. Je peux payer par carte ?', 'Perfect, I’ll take it. Can I pay by card?', 2, '« Me la llevo » : l’expression idéale pour acheter.', '“Me la llevo”: the perfect phrase for buying.'),
        O('Es un poco cara. ¿Tiene algún descuento?', 'Elle est un peu chère. Vous avez une réduction ?', 'It’s a bit expensive. Is there a discount?', 2, 'Poli et utile.', 'Polite and useful.'),
        O('Seiscientos es mucho, adiós.', 'Six cents c’est trop, au revoir.', 'Six hundred is a lot, bye.', 1, 'Un peu brusque.', 'A bit abrupt.') ] },
    ],
    fin: D('¡Le va a quedar muy bien en la boda! Que la disfrute.', 'Elle vous ira très bien au mariage ! Profitez-en.', 'It’ll look great at the wedding! Enjoy it.') });

  sim({ id: 'autobus-antigua', niveau: 'A2', drapeau: '🇬🇹', decor: '🚌', voix: 'es-GT', lieu: 'Ciudad de Guatemala',
    titre: T('Prendre le bus pour Antigua', 'Catching the bus to Antigua'), es: 'En la terminal de buses',
    contexte: T('Tu veux aller de Guatemala Ciudad à Antigua. Tu demandes à un employé de la gare routière.', 'You want to go from Guatemala City to Antigua. You ask a bus-station worker.'),
    objectif: T('Trouver le bon bus, l’heure de départ et le prix.', 'Find the right bus, the departure time and the price.'),
    pnj: { nom: 'Don Esteban', emoji: '👨🏽', role: T('employé de la gare', 'station worker') },
    etapes: [
      { pnj: D('Buenos días, ¿qué necesita?', 'Bonjour, de quoi avez-vous besoin ?', 'Good morning, what do you need?'), options: [
        O('Buenos días. ¿De dónde sale el bus para Antigua?', 'Bonjour. D’où part le bus pour Antigua ?', 'Good morning. Where does the bus to Antigua leave from?', 2, 'Question parfaite.', 'Perfect question.'),
        O('Antigua, bus.', 'Antigua, bus.', 'Antigua, bus.', 1, 'Compréhensible mais télégraphique.', 'Understandable but telegraphic.'),
        O('Necesito un médico.', 'J’ai besoin d’un médecin.', 'I need a doctor.', 0, 'Ce n’est pas ce que tu veux dire !', 'That’s not what you mean!') ] },
      { pnj: D('Sale del andén cinco. El próximo sale a las diez y media.', 'Il part du quai cinq. Le prochain part à dix heures et demie.', 'It leaves from platform five. The next one is at half past ten.'), options: [
        O('¿Y cuánto tarda en llegar?', 'Et combien de temps met-il pour arriver ?', 'And how long does it take?', 2, '« Tardar en » + infinitif : bravo.', '“Tardar en” + infinitive: well done.'),
        O('¿A qué hora llega a Antigua?', 'À quelle heure arrive-t-il à Antigua ?', 'What time does it get to Antigua?', 2, 'Très bonne question aussi.', 'Very good question too.'),
        O('Son las diez.', 'Il est dix heures.', 'It’s ten o’clock.', 0, 'Il ne t’a pas demandé l’heure.', 'He didn’t ask the time.') ] },
      { pnj: D('Más o menos una hora, depende del tráfico.', 'Environ une heure, ça dépend de la circulation.', 'About an hour, depending on traffic.'), options: [
        O('Muy bien. ¿Dónde compro el boleto?', 'Très bien. Où est-ce que j’achète le billet ?', 'Great. Where do I buy the ticket?', 2, 'En Amérique latine, « boleto » = billet : parfait.', 'In Latin America “boleto” = ticket: perfect.'),
        O('¿Dónde está el billete?', 'Où est le billet ?', 'Where is the ticket?', 1, 'Plutôt « ¿Dónde compro el boleto? ».', 'Better: “¿Dónde compro el boleto?”.'),
        O('No me gusta el tráfico, adiós.', 'Je n’aime pas la circulation, au revoir.', 'I don’t like traffic, bye.', 0, 'Tu n’as pas encore ton billet !', 'You don’t have your ticket yet!') ] },
      { pnj: D('Se paga al ayudante dentro del bus. Son treinta quetzales.', 'On paie l’assistant dans le bus. C’est trente quetzales.', 'You pay the helper on the bus. It’s thirty quetzales.'), options: [
        O('Perfecto, muchas gracias por su ayuda.', 'Parfait, merci beaucoup pour votre aide.', 'Perfect, thank you very much for your help.', 2, 'Poli et complet.', 'Polite and complete.'),
        O('¿Treinta? Bueno, gracias.', 'Trente ? Bon, merci.', 'Thirty? OK, thanks.', 2, 'Naturel.', 'Natural.'),
        O('¿Qué es un quetzal?', 'Qu’est-ce qu’un quetzal ?', 'What’s a quetzal?', 1, 'Bonne curiosité : c’est la monnaie du Guatemala… et un oiseau magnifique !', 'Good curiosity: it’s Guatemala’s currency… and a beautiful bird!') ] },
    ],
    fin: D('Con mucho gusto. ¡Buen viaje y disfrute Antigua!', 'Avec plaisir. Bon voyage et profitez d’Antigua !', 'My pleasure. Have a good trip and enjoy Antigua!') });

  sim({ id: 'cine-santodomingo', niveau: 'A2', drapeau: '🇩🇴', decor: '🎬', voix: 'es-DO', lieu: 'Santo Domingo',
    titre: T('Proposer une sortie au cinéma', 'Suggesting a trip to the cinema'), es: 'Invitar a un amigo al cine',
    contexte: T('Tu appelles ton ami dominicain pour l’inviter au cinéma ce week-end.', 'You call your Dominican friend to invite him to the cinema this weekend.'),
    objectif: T('Proposer un film, fixer le jour, l’heure et le lieu de rendez-vous.', 'Suggest a film and set the day, time and meeting place.'),
    pnj: { nom: 'Rafael', emoji: '🧑🏾', role: T('ton ami', 'your friend') },
    etapes: [
      { pnj: D('¡Hey! ¿Qué lo que? ¿Cómo estás?', 'Hé ! Quoi de neuf ? Comment ça va ?', 'Hey! What’s up? How are you?'), options: [
        O('¡Bien! Oye, ¿quieres ir al cine este fin de semana?', 'Bien ! Dis, tu veux aller au cinéma ce week-end ?', 'Good! Hey, do you want to go to the cinema this weekend?', 2, 'Tu vas droit au but, et très naturellement.', 'Straight to the point, very naturally.'),
        O('Bien. Cine.', 'Bien. Cinéma.', 'Good. Cinema.', 1, 'Fais une vraie proposition : « ¿Quieres ir al cine? ».', 'Make a real suggestion: “¿Quieres ir al cine?”.'),
        O('¿Qué lo que es?', 'Qu’est-ce que c’est « qué lo que » ?', 'What is “qué lo que”?', 1, '« ¿Qué lo que? » est le « quoi de neuf ? » dominicain !', '“¿Qué lo que?” is the Dominican “what’s up?”!') ] },
      { pnj: D('¡Claro que sí! ¿Qué película quieres ver?', 'Bien sûr ! Tu veux voir quel film ?', 'Sure! Which film do you want to see?'), options: [
        O('Hay una comedia nueva que dicen que es muy buena.', 'Il y a une nouvelle comédie qui, paraît-il, est très bonne.', 'There’s a new comedy that’s supposed to be very good.', 2, 'Belle phrase avec « dicen que ».', 'Nice sentence with “dicen que”.'),
        O('Me gustan las películas de acción.', 'J’aime les films d’action.', 'I like action films.', 2, 'Très bien : tu donnes tes goûts.', 'Very good: you share your taste.'),
        O('No quiero película.', 'Je ne veux pas de film.', 'I don’t want a film.', 0, 'C’est toi qui l’as invité au cinéma !', 'You’re the one who invited him to the cinema!') ] },
      { pnj: D('Dale. ¿Qué día te viene bien?', 'D’accord. Quel jour te convient ?', 'OK. Which day suits you?'), options: [
        O('El sábado por la tarde, ¿te parece?', 'Samedi après-midi, ça te va ?', 'Saturday afternoon, does that work for you?', 2, '« ¿Te parece? » pour proposer : parfait.', '“¿Te parece?” to suggest: perfect.'),
        O('Sábado.', 'Samedi.', 'Saturday.', 1, 'Correct mais court.', 'Correct but short.'),
        O('Ayer.', 'Hier.', 'Yesterday.', 0, 'On ne peut pas aller au cinéma hier !', 'You can’t go to the cinema yesterday!') ] },
      { pnj: D('Perfecto. ¿A qué hora y dónde nos vemos?', 'Parfait. On se voit à quelle heure et où ?', 'Perfect. What time and where shall we meet?'), options: [
        O('A las cinco en la entrada del centro comercial.', 'À cinq heures à l’entrée du centre commercial.', 'At five at the entrance of the shopping centre.', 2, 'Heure et lieu : tout est clair.', 'Time and place: all clear.'),
        O('Nos vemos allá a las cinco.', 'On se voit là-bas à cinq heures.', 'See you there at five.', 2, 'Naturel.', 'Natural.'),
        O('Es la una.', 'Il est une heure.', 'It’s one o’clock.', 0, 'Il demande l’heure du rendez-vous, pas l’heure actuelle.', 'He’s asking the meeting time, not the current time.') ] },
    ],
    fin: D('¡Chévere! Nos vemos el sábado. Yo compro las palomitas.', 'Super ! On se voit samedi. C’est moi qui achète le pop-corn.', 'Cool! See you Saturday. I’ll buy the popcorn.') });

  // ------------------------------------------------------------ B1
  sim({ id: 'maleta-barajas', niveau: 'B1', drapeau: '🇪🇸', decor: '🧳', voix: 'es-ES', lieu: 'Madrid-Barajas',
    titre: T('Signaler une valise perdue', 'Reporting a lost suitcase'), es: 'En el mostrador de equipajes',
    contexte: T('Tu arrives à l’aéroport de Madrid, mais ta valise n’est pas sur le tapis.', 'You land at Madrid airport, but your suitcase isn’t on the carousel.'),
    objectif: T('Décrire ta valise, donner tes coordonnées et savoir quand elle arrivera.', 'Describe your suitcase, give your details and find out when it will arrive.'),
    pnj: { nom: 'Carmen', emoji: '👩🏻‍💼', role: T('agente des bagages', 'baggage agent') },
    etapes: [
      { pnj: D('Buenas tardes. ¿En qué puedo ayudarle?', 'Bonjour. En quoi puis-je vous aider ?', 'Good afternoon. How can I help you?'), options: [
        O('Buenas tardes. Mi maleta no ha llegado. Venía en el vuelo de Montreal.', 'Bonjour. Ma valise n’est pas arrivée. J’étais sur le vol de Montréal.', 'Good afternoon. My suitcase hasn’t arrived. I was on the Montreal flight.', 2, 'Passé composé et imparfait bien employés.', 'Present perfect and imperfect used well.'),
        O('Maleta perdida.', 'Valise perdue.', 'Lost suitcase.', 1, 'Compréhensible, mais fais une phrase complète.', 'Understandable, but make a full sentence.'),
        O('Quiero otra maleta gratis.', 'Je veux une autre valise gratuite.', 'I want another free suitcase.', 0, 'Commence par expliquer le problème.', 'Start by explaining the problem.') ] },
      { pnj: D('Lo siento mucho. ¿Me puede describir la maleta?', 'Je suis vraiment désolée. Pouvez-vous me décrire la valise ?', 'I’m very sorry. Can you describe the suitcase?'), options: [
        O('Es una maleta grande, rígida, de color rojo, con una cinta verde en el asa.', 'C’est une grande valise rigide, rouge, avec un ruban vert sur la poignée.', 'It’s a large hard-shell suitcase, red, with a green ribbon on the handle.', 2, 'Description précise : couleur, taille, signe distinctif.', 'Precise description: colour, size, distinguishing mark.'),
        O('Es roja.', 'Elle est rouge.', 'It’s red.', 1, 'Ajoute des détails pour qu’on la retrouve plus vite.', 'Add details so they can find it faster.'),
        O('Tiene mi ropa.', 'Elle contient mes vêtements.', 'It has my clothes in it.', 1, 'Vrai… comme toutes les valises ! Décris son apparence.', 'True… like every suitcase! Describe what it looks like.') ] },
      { pnj: D('De acuerdo. ¿Dónde se aloja y cómo podemos contactarle?', 'D’accord. Où logez-vous et comment pouvons-nous vous joindre ?', 'All right. Where are you staying and how can we contact you?'), options: [
        O('Me alojo en el hotel Mayor, en la calle Atocha. Mi móvil es el que figura en la reserva.', 'Je loge à l’hôtel Mayor, rue Atocha. Mon portable est celui qui figure sur la réservation.', 'I’m staying at the Hotel Mayor on Calle Atocha. My mobile is the one on the booking.', 2, 'Très complet.', 'Very thorough.'),
        O('En un hotel del centro, le doy mi número de teléfono.', 'Dans un hôtel du centre, je vous donne mon numéro.', 'In a hotel downtown, I’ll give you my number.', 2, 'Clair.', 'Clear.'),
        O('No sé.', 'Je ne sais pas.', 'I don’t know.', 0, 'Sans adresse, ils ne peuvent pas te livrer la valise !', 'Without an address they can’t deliver your suitcase!') ] },
      { pnj: D('Según el sistema, la maleta se quedó en Montreal. Llegará en el vuelo de mañana y se la enviaremos al hotel.', 'D’après le système, la valise est restée à Montréal. Elle arrivera sur le vol de demain et nous vous l’enverrons à l’hôtel.', 'According to the system, the suitcase stayed in Montreal. It’ll come on tomorrow’s flight and we’ll send it to your hotel.'), options: [
        O('Muchas gracias. ¿Puedo comprar algunas cosas básicas y que me las reembolsen?', 'Merci beaucoup. Puis-je acheter quelques affaires de première nécessité et me faire rembourser ?', 'Thank you. Can I buy some basics and get reimbursed?', 2, 'Excellente question, avec le subjonctif « que me las reembolsen ».', 'Excellent question, with the subjunctive “que me las reembolsen”.'),
        O('Vale, gracias. ¿A qué hora más o menos?', 'D’accord, merci. Vers quelle heure ?', 'OK, thanks. Roughly what time?', 2, 'Pratique.', 'Practical.'),
        O('¡Es increíble! ¡Ustedes son unos inútiles!', 'C’est incroyable ! Vous êtes des incapables !', 'Unbelievable! You’re useless!', 0, 'La colère est compréhensible, mais l’agente n’y est pour rien.', 'Anger is understandable, but the agent isn’t to blame.') ] },
    ],
    fin: D('Por supuesto, guarde los tiques y preséntelos con este número de expediente. Disculpe las molestias.', 'Bien sûr, gardez les tickets et présentez-les avec ce numéro de dossier. Désolée pour le désagrément.', 'Of course, keep the receipts and submit them with this file number. Sorry for the inconvenience.') });

  sim({ id: 'queja-cancun', niveau: 'B1', drapeau: '🇲🇽', decor: '🏨', voix: 'es-MX', lieu: 'Cancún',
    titre: T('Se plaindre poliment à l’hôtel', 'Complaining politely at a hotel'), es: 'Una queja en recepción',
    contexte: T('Ta chambre d’hôtel à Cancún est bruyante et la climatisation ne marche pas. Tu descends à la réception.', 'Your hotel room in Cancún is noisy and the air conditioning doesn’t work. You go down to reception.'),
    objectif: T('Expliquer les problèmes poliment et obtenir une solution.', 'Explain the problems politely and get a solution.'),
    pnj: { nom: 'Sofía', emoji: '👩🏽‍💼', role: T('réceptionniste', 'receptionist') },
    etapes: [
      { pnj: D('Buenas noches, ¿en qué le puedo servir?', 'Bonsoir, que puis-je faire pour vous ?', 'Good evening, how may I help you?'), options: [
        O('Buenas noches. Disculpe, tengo un problema con mi habitación, la 214.', 'Bonsoir. Excusez-moi, j’ai un problème avec ma chambre, la 214.', 'Good evening. Excuse me, I have a problem with my room, 214.', 2, 'Poli et précis.', 'Polite and precise.'),
        O('Mi habitación es horrible.', 'Ma chambre est horrible.', 'My room is horrible.', 1, 'Un peu abrupt : commence par saluer et expliquer.', 'A bit abrupt: greet first and explain.'),
        O('Quiero hablar con el jefe ya.', 'Je veux parler au chef tout de suite.', 'I want to speak to the boss now.', 0, 'Laisse d’abord une chance à la réceptionniste.', 'Give the receptionist a chance first.') ] },
      { pnj: D('Lo siento. ¿Qué ocurre exactamente?', 'Je suis désolée. Que se passe-t-il exactement ?', 'I’m sorry. What exactly is the problem?'), options: [
        O('El aire acondicionado no funciona y hay mucho ruido de la discoteca de al lado.', 'La climatisation ne fonctionne pas et il y a beaucoup de bruit de la discothèque d’à côté.', 'The air conditioning doesn’t work and there’s a lot of noise from the club next door.', 2, 'Deux problèmes clairement exposés.', 'Two problems clearly stated.'),
        O('Hace calor y ruido.', 'Il fait chaud et bruit.', 'It’s hot and noise.', 1, 'On dit « hace calor » mais « hay ruido ».', 'We say “hace calor” but “hay ruido”.'),
        O('Nada.', 'Rien.', 'Nothing.', 0, 'Alors pourquoi es-tu venu ?', 'Then why did you come?') ] },
      { pnj: D('Puedo mandar a un técnico ahora mismo, pero tardará una hora.', 'Je peux envoyer un technicien tout de suite, mais il mettra une heure.', 'I can send a technician right away, but it’ll take an hour.'), options: [
        O('Preferiría que me cambiaran de habitación, si fuera posible. Mañana me levanto temprano.', 'Je préférerais que vous me changiez de chambre, si c’était possible. Demain je me lève tôt.', 'I’d rather move rooms, if possible. I’m getting up early tomorrow.', 2, 'Conditionnel + subjonctif imparfait : très poli et très B1+ !', 'Conditional + imperfect subjunctive: very polite!'),
        O('¿Me puede cambiar de habitación?', 'Vous pouvez me changer de chambre ?', 'Can you move me to another room?', 2, 'Simple et efficace.', 'Simple and effective.'),
        O('Una hora es demasiado. Me voy a otro hotel.', 'Une heure, c’est trop. Je vais dans un autre hôtel.', 'An hour is too long. I’m going to another hotel.', 1, 'Possible, mais il y a peut-être une meilleure solution.', 'Possible, but there may be a better solution.') ] },
      { pnj: D('Tengo una habitación libre con vista al mar en el piso siete. Es más tranquila.', 'J’ai une chambre libre avec vue sur la mer au septième étage. Elle est plus calme.', 'I have a free sea-view room on the seventh floor. It’s quieter.'), options: [
        O('¡Perfecto! Muchas gracias por su ayuda, es usted muy amable.', 'Parfait ! Merci beaucoup pour votre aide, vous êtes très aimable.', 'Perfect! Thank you very much for your help, you’re very kind.', 2, 'Excellent : la plainte est réglée avec élégance.', 'Excellent: complaint resolved gracefully.'),
        O('¿Tiene un costo adicional?', 'Y a-t-il un supplément ?', 'Is there an extra charge?', 2, 'Bonne précaution.', 'Good precaution.'),
        O('Bueno.', 'Bon.', 'OK.', 1, 'Un merci serait bienvenu !', 'A thank-you would be nice!') ] },
    ],
    fin: D('Sin costo adicional, por las molestias. Aquí tiene la nueva llave. ¡Que descanse!', 'Sans supplément, pour le désagrément. Voici la nouvelle clé. Reposez-vous bien !', 'No extra charge, for the inconvenience. Here’s the new key. Have a good rest!') });

  sim({ id: 'banco-panama', niveau: 'B1', drapeau: '🇵🇦', decor: '🏦', voix: 'es-PA', lieu: 'Ciudad de Panamá',
    titre: T('Ouvrir un compte bancaire', 'Opening a bank account'), es: 'Abrir una cuenta en el banco',
    contexte: T('Tu viens d’arriver à Panama pour un stage de six mois et tu veux ouvrir un compte.', 'You’ve just arrived in Panama for a six-month internship and want to open an account.'),
    objectif: T('Expliquer ta situation, demander les documents nécessaires et les frais.', 'Explain your situation, ask what documents are needed and the fees.'),
    pnj: { nom: 'Sr. Castillo', emoji: '👨🏽‍💼', role: T('conseiller bancaire', 'bank adviser') },
    etapes: [
      { pnj: D('Bienvenido. Tome asiento, por favor. ¿Qué trámite desea realizar?', 'Bienvenue. Asseyez-vous, je vous prie. Quelle démarche souhaitez-vous faire ?', 'Welcome. Please take a seat. What can I do for you?'), options: [
        O('Gracias. Quisiera abrir una cuenta. Voy a hacer unas prácticas aquí durante seis meses.', 'Merci. Je voudrais ouvrir un compte. Je vais faire un stage ici pendant six mois.', 'Thank you. I’d like to open an account. I’m doing an internship here for six months.', 2, '« Quisiera » : très poli. Et tu expliques ta situation.', '“Quisiera”: very polite. And you explain your situation.'),
        O('Una cuenta, por favor.', 'Un compte, s’il vous plaît.', 'An account, please.', 1, 'Clair mais minimal.', 'Clear but minimal.'),
        O('Quiero dinero.', 'Je veux de l’argent.', 'I want money.', 0, 'Un banquier risque de mal comprendre !', 'A banker might get the wrong idea!') ] },
      { pnj: D('Muy bien. ¿Tiene usted pasaporte y una carta de su empresa?', 'Très bien. Avez-vous votre passeport et une lettre de votre entreprise ?', 'Very good. Do you have your passport and a letter from your company?'), options: [
        O('Tengo el pasaporte, pero la carta todavía no me la han dado. ¿Es imprescindible?', 'J’ai mon passeport, mais on ne m’a pas encore donné la lettre. Est-ce indispensable ?', 'I have my passport, but they haven’t given me the letter yet. Is it essential?', 2, 'Pronoms et passé composé maîtrisés.', 'Pronouns and present perfect mastered.'),
        O('Sí, aquí tiene los dos.', 'Oui, voici les deux.', 'Yes, here are both.', 2, 'Parfait.', 'Perfect.'),
        O('No tengo nada.', 'Je n’ai rien.', 'I have nothing.', 1, 'Honnête… mais ce sera difficile d’ouvrir le compte.', 'Honest… but opening the account will be hard.') ] },
      { pnj: D('Sí, la necesitamos. Mientras tanto le explico: la cuenta de ahorro no tiene comisiones si mantiene un saldo mínimo de cien dólares.', 'Oui, nous en avons besoin. En attendant, je vous explique : le compte d’épargne n’a pas de frais si vous gardez un solde minimum de cent dollars.', 'Yes, we need it. Meanwhile, let me explain: the savings account has no fees if you keep a minimum balance of one hundred dollars.'), options: [
        O('Entendido. ¿Y la tarjeta de débito tiene algún costo?', 'Compris. Et la carte de débit a-t-elle un coût ?', 'Understood. And does the debit card cost anything?', 2, 'Bonne question de suivi.', 'Good follow-up question.'),
        O('¿Dólares? ¿No hay moneda panameña?', 'Des dollars ? Il n’y a pas de monnaie panaméenne ?', 'Dollars? Is there no Panamanian currency?', 2, 'Bonne remarque ! Le Panama utilise le dollar américain, à côté du balboa.', 'Good point! Panama uses the US dollar alongside the balboa.'),
        O('No me gustan los bancos.', 'Je n’aime pas les banques.', 'I don’t like banks.', 0, 'Alors pourquoi ouvrir un compte ?', 'Then why open an account?') ] },
      { pnj: D('La primera tarjeta es gratuita. Cuando tenga la carta, vuelva y lo terminamos en quince minutos.', 'La première carte est gratuite. Quand vous aurez la lettre, revenez et nous terminerons en quinze minutes.', 'The first card is free. When you have the letter, come back and we’ll finish in fifteen minutes.'), options: [
        O('Perfecto. Volveré en cuanto me la den. Muchas gracias por la información.', 'Parfait. Je reviendrai dès qu’on me la donnera. Merci beaucoup pour les informations.', 'Perfect. I’ll come back as soon as they give it to me. Thanks a lot for the information.', 2, '« En cuanto » + subjonctif : excellent !', '“En cuanto” + subjunctive: excellent!'),
        O('Vale, vuelvo cuando la tengo.', 'D’accord, je reviens quand je l’ai.', 'OK, I’ll come back when I have it.', 1, 'Pour le futur : « cuando la tenga » (subjonctif).', 'For the future: “cuando la tenga” (subjunctive).'),
        O('¿No puede hacerlo sin la carta?', 'Vous ne pouvez pas le faire sans la lettre ?', 'Can’t you do it without the letter?', 1, 'Il vient de dire que c’est obligatoire.', 'He just said it’s required.') ] },
    ],
    fin: D('Con mucho gusto. Lo esperamos. ¡Que le vaya muy bien en sus prácticas!', 'Avec plaisir. Nous vous attendons. Bon stage !', 'My pleasure. We’ll see you then. Good luck with your internship!') });

  // ------------------------------------------------------------ B2
  sim({ id: 'asamblea-costarica', niveau: 'B2', drapeau: '🇨🇷', decor: '🌳', voix: 'es-CR', lieu: 'San José',
    titre: T('Débattre en réunion de quartier', 'Debating at a neighbourhood meeting'), es: 'Una asamblea vecinal sobre un parque',
    contexte: T('La mairie veut transformer un parc du quartier en parking. Tu prends la parole à l’assemblée.', 'The council wants to turn a neighbourhood park into a car park. You speak at the meeting.'),
    objectif: T('Donner ton avis, argumenter et proposer une alternative.', 'Give your opinion, argue your case and suggest an alternative.'),
    pnj: { nom: 'Doña Mercedes', emoji: '👵🏽', role: T('présidente de l’association', 'association chair') },
    etapes: [
      { pnj: D('Tiene la palabra. ¿Qué opina del proyecto del parqueo?', 'Vous avez la parole. Que pensez-vous du projet de parking ?', 'You have the floor. What do you think of the car-park plan?'), options: [
        O('Gracias. Sinceramente, no creo que sea una buena idea eliminar el único espacio verde del barrio.', 'Merci. Sincèrement, je ne crois pas que ce soit une bonne idée de supprimer le seul espace vert du quartier.', 'Thank you. Honestly, I don’t think it’s a good idea to remove the neighbourhood’s only green space.', 2, '« No creo que + subjonctif » : parfait.', '“No creo que + subjunctive”: perfect.'),
        O('No creo que es buena idea.', 'Je ne crois pas que c’est une bonne idée.', 'I don’t think it’s a good idea.', 1, 'Après « no creo que » : subjonctif, « sea ».', 'After “no creo que”: subjunctive, “sea”.'),
        O('Me da igual.', 'Ça m’est égal.', 'I don’t care.', 0, 'Alors pourquoi prendre la parole ?', 'Then why take the floor?') ] },
      { pnj: D('Pero muchos vecinos dicen que no hay dónde estacionar.', 'Mais beaucoup de voisins disent qu’il n’y a nulle part où se garer.', 'But many neighbours say there’s nowhere to park.'), options: [
        O('Es cierto que es un problema; sin embargo, quitar el parque solo atraería más tráfico.', 'C’est vrai que c’est un problème ; cependant, supprimer le parc ne ferait qu’attirer plus de circulation.', 'It’s true it’s a problem; however, removing the park would only attract more traffic.', 2, 'Concession + objection : argumentation de niveau B2.', 'Concession + objection: B2-level argument.'),
        O('Que caminen.', 'Qu’ils marchent.', 'Let them walk.', 1, 'Un peu sec pour une assemblée.', 'A bit curt for a meeting.'),
        O('Yo no tengo carro, no es mi problema.', 'Je n’ai pas de voiture, ce n’est pas mon problème.', 'I don’t have a car, it’s not my problem.', 0, 'Peu convaincant face à tes voisins.', 'Not very convincing to your neighbours.') ] },
      { pnj: D('¿Y qué propone usted entonces?', 'Et que proposez-vous alors ?', 'So what do you propose?'), options: [
        O('Propongo que la municipalidad mejore el transporte público y que se use el terreno vacío de la avenida como parqueo.', 'Je propose que la mairie améliore les transports publics et qu’on utilise le terrain vide de l’avenue comme parking.', 'I propose that the council improve public transport and that the empty lot on the avenue be used as a car park.', 2, '« Proponer que + subjonctif » deux fois : bravo.', '“Proponer que + subjunctive” twice: well done.'),
        O('Hay que buscar otra solución.', 'Il faut chercher une autre solution.', 'We need to find another solution.', 1, 'Vrai, mais concrètement ?', 'True, but concretely?'),
        O('No sé, ustedes decidan.', 'Je ne sais pas, décidez, vous.', 'I don’t know, you decide.', 0, 'Une proposition rend ton opinion plus forte.', 'A proposal makes your opinion stronger.') ] },
      { pnj: D('Es una propuesta interesante. ¿Estaría dispuesto a presentarla ante el concejo municipal?', 'C’est une proposition intéressante. Seriez-vous prêt à la présenter au conseil municipal ?', 'That’s an interesting proposal. Would you be willing to present it to the town council?'), options: [
        O('Con mucho gusto, siempre y cuando otros vecinos me acompañen.', 'Avec grand plaisir, à condition que d’autres voisins m’accompagnent.', 'Gladly, as long as other neighbours come with me.', 2, '« Siempre y cuando » + subjonctif : très élégant.', '“Siempre y cuando” + subjunctive: very elegant.'),
        O('Sí, claro, cuente conmigo.', 'Oui, bien sûr, comptez sur moi.', 'Yes, of course, count me in.', 2, 'Engagé et naturel.', 'Committed and natural.'),
        O('Ni modo.', 'Pas question.', 'No way.', 1, 'Dommage, ton idée était bonne !', 'Shame, your idea was good!') ] },
    ],
    fin: D('¡Pura vida! Entonces lo anotamos en el acta. Gracias por su participación.', 'Parfait ! Alors nous le notons au procès-verbal. Merci de votre participation.', 'Great! We’ll put it in the minutes. Thank you for taking part.') });

  sim({ id: 'alquiler-buenosaires', niveau: 'B2', drapeau: '🇦🇷', decor: '🔑', voix: 'es-AR', lieu: 'Buenos Aires',
    titre: T('Négocier un loyer', 'Negotiating rent'), es: 'Negociar el alquiler de un departamento',
    contexte: T('Tu visites un appartement à Buenos Aires qui te plaît, mais le loyer est un peu au-dessus de ton budget.', 'You’re viewing a flat in Buenos Aires that you like, but the rent is a bit over your budget.'),
    objectif: T('Montrer ton intérêt, négocier le prix et les conditions.', 'Show interest, negotiate the price and the terms.'),
    pnj: { nom: 'Gustavo', emoji: '👨🏻‍🦳', role: T('propriétaire', 'landlord') },
    etapes: [
      { pnj: D('Bueno, ¿qué te parece el depto?', 'Alors, que penses-tu de l’appart ?', 'So, what do you think of the flat?'), options: [
        O('Me encanta, sobre todo la luz y el balcón. Lo que pasa es que el precio se me va un poco del presupuesto.', 'Je l’adore, surtout la lumière et le balcon. Le truc, c’est que le prix dépasse un peu mon budget.', 'I love it, especially the light and the balcony. The thing is, the price is a bit over my budget.', 2, 'Compliment puis objection : bonne stratégie.', 'Compliment then objection: good strategy.'),
        O('Es caro.', 'C’est cher.', 'It’s expensive.', 1, 'Direct : commence par ce qui te plaît.', 'Blunt: start with what you like.'),
        O('Es feo pero lo quiero.', 'Il est moche mais je le veux.', 'It’s ugly but I want it.', 0, 'Mauvaise façon de commencer une négociation !', 'Bad way to start a negotiation!') ] },
      { pnj: D('Mirá, el precio es el del mercado. Hay otras personas interesadas.', 'Écoute, le prix est celui du marché. Il y a d’autres personnes intéressées.', 'Look, the price is the market rate. Other people are interested.'), options: [
        O('Lo entiendo. Pero si firmara un contrato de dos años, ¿podría hacerme un descuento?', 'Je comprends. Mais si je signais un contrat de deux ans, pourriez-vous me faire une réduction ?', 'I understand. But if I signed a two-year contract, could you give me a discount?', 2, 'Hypothèse avec « si + subjonctif imparfait » : très B2.', 'Hypothesis with “si + imperfect subjunctive”: very B2.'),
        O('Entonces no lo quiero.', 'Alors je n’en veux pas.', 'Then I don’t want it.', 1, 'Tu abandonnes trop vite.', 'You’re giving up too quickly.'),
        O('Usted miente.', 'Vous mentez.', 'You’re lying.', 0, 'Insulter le propriétaire ne t’aidera pas.', 'Insulting the landlord won’t help.') ] },
      { pnj: D('Podría bajar un cinco por ciento, pero tendrías que pagar dos meses de depósito.', 'Je pourrais baisser de cinq pour cent, mais tu devrais payer deux mois de dépôt.', 'I could lower it by five per cent, but you’d have to pay two months’ deposit.'), options: [
        O('Me parece razonable. ¿Los gastos de expensas están incluidos?', 'Ça me semble raisonnable. Les charges sont-elles incluses ?', 'That seems reasonable. Are building charges included?', 2, '« Expensas » = charges de copropriété, mot très argentin.', '“Expensas” = building charges, a very Argentine word.'),
        O('¿Y si en lugar del depósito le pago tres meses por adelantado?', 'Et si, au lieu du dépôt, je vous payais trois mois d’avance ?', 'And what if instead of the deposit I paid three months in advance?', 2, 'Contre-proposition habile.', 'Clever counter-offer.'),
        O('No tengo dinero para nada.', 'Je n’ai d’argent pour rien.', 'I have no money for anything.', 0, 'Ça ne rassurera pas le propriétaire.', 'That won’t reassure the landlord.') ] },
      { pnj: D('Las expensas van aparte, son unos cincuenta mil por mes. ¿Cerramos trato?', 'Les charges sont en plus, environ cinquante mille par mois. On conclut ?', 'Charges are extra, about fifty thousand a month. Shall we close the deal?'), options: [
        O('Trato hecho, siempre que me lo deje todo por escrito en el contrato.', 'Marché conclu, à condition que tout soit écrit dans le contrat.', 'Deal, as long as everything is in writing in the contract.', 2, 'Prudent et précis : parfait.', 'Careful and precise: perfect.'),
        O('Dale, de acuerdo.', 'D’accord, ça marche.', 'OK, deal.', 2, '« Dale » : très porteño.', '“Dale”: very porteño.'),
        O('Lo tengo que pensar unos días.', 'Je dois y réfléchir quelques jours.', 'I need to think about it for a few days.', 1, 'Raisonnable, mais d’autres personnes sont intéressées…', 'Reasonable, but others are interested…') ] },
    ],
    fin: D('Perfecto, te mando el contrato por mail esta noche. ¡Bienvenido al barrio!', 'Parfait, je t’envoie le contrat par mail ce soir. Bienvenue dans le quartier !', 'Perfect, I’ll email you the contract tonight. Welcome to the neighbourhood!') });

  sim({ id: 'radio-asuncion', niveau: 'B2', drapeau: '🇵🇾', decor: '📻', voix: 'es-PY', lieu: 'Asunción',
    titre: T('Une interview à la radio', 'A radio interview'), es: 'Entrevista en una radio local',
    contexte: T('Tu fais du bénévolat dans une école d’Asunción. Une radio locale t’interviewe en direct.', 'You volunteer at a school in Asunción. A local radio station interviews you live.'),
    objectif: T('Présenter ton projet, raconter une anecdote et lancer un appel.', 'Present your project, tell an anecdote and make an appeal.'),
    pnj: { nom: 'Andrea', emoji: '👩🏻‍🎤', role: T('animatrice radio', 'radio host') },
    etapes: [
      { pnj: D('Buenas tardes, oyentes. Hoy nos acompaña un voluntario extranjero. ¡Bienvenido! Cuéntenos, ¿qué hace usted en Asunción?', 'Bonjour, chers auditeurs. Aujourd’hui, un bénévole étranger est avec nous. Bienvenue ! Racontez-nous, que faites-vous à Asunción ?', 'Good afternoon, listeners. Today we’re joined by a foreign volunteer. Welcome! Tell us, what are you doing in Asunción?'), options: [
        O('Muchas gracias por invitarme. Llevo cuatro meses colaborando en una escuela de Bañado Sur, donde damos clases de apoyo.', 'Merci beaucoup de m’avoir invité. Ça fait quatre mois que je collabore avec une école de Bañado Sur, où nous donnons du soutien scolaire.', 'Thanks for having me. I’ve been helping at a school in Bañado Sur for four months, where we give extra tuition.', 2, '« Llevar + durée + gérondif » : idéal à la radio.', '“Llevar + time + gerund”: ideal on air.'),
        O('Trabajo en una escuela.', 'Je travaille dans une école.', 'I work at a school.', 1, 'C’est la radio : développe un peu !', 'It’s radio: say a bit more!'),
        O('Hola mamá.', 'Salut maman.', 'Hi mum.', 1, 'Mignon… mais réponds à la question !', 'Cute… but answer the question!') ] },
      { pnj: D('¡Qué lindo! ¿Y qué es lo que más le ha sorprendido de Paraguay?', 'Comme c’est beau ! Et qu’est-ce qui vous a le plus surpris au Paraguay ?', 'How lovely! And what has surprised you most about Paraguay?'), options: [
        O('Lo que más me ha sorprendido es que casi todo el mundo hable guaraní además de español.', 'Ce qui m’a le plus surpris, c’est que presque tout le monde parle guarani en plus de l’espagnol.', 'What surprised me most is that almost everyone speaks Guaraní as well as Spanish.', 2, 'Phrase clivée + subjonctif après « que » de constat : niveau B2+.', 'Cleft sentence + subjunctive: B2+ level.'),
        O('El calor, ¡hace muchísimo calor!', 'La chaleur, il fait une chaleur énorme !', 'The heat, it’s incredibly hot!', 2, 'Spontané et vrai : il peut faire plus de 40 °C !', 'Spontaneous and true: it can top 40°C!'),
        O('Nada me sorprende.', 'Rien ne me surprend.', 'Nothing surprises me.', 0, 'Pas très engageant pour les auditeurs.', 'Not very engaging for listeners.') ] },
      { pnj: D('¿Nos puede contar alguna anécdota de la escuela?', 'Pouvez-vous nous raconter une anecdote de l’école ?', 'Can you tell us an anecdote from the school?'), options: [
        O('Claro. El primer día, mientras explicaba una lección, los niños empezaron a reírse: había escrito «embarazada» en vez de «avergonzada».', 'Bien sûr. Le premier jour, pendant que j’expliquais une leçon, les enfants ont commencé à rire : j’avais écrit « enceinte » au lieu de « gênée ».', 'Sure. On the first day, while I was explaining a lesson, the children started laughing: I’d written “pregnant” instead of “embarrassed”.', 2, 'Imparfait, passé simple et plus-que-parfait : récit parfait (et faux ami classique !).', 'Imperfect, preterite and pluperfect: a perfect story (and a classic false friend!).'),
        O('Los niños son simpáticos.', 'Les enfants sont sympathiques.', 'The children are nice.', 1, 'Ce n’est pas une anecdote.', 'That’s not an anecdote.'),
        O('No me acuerdo.', 'Je ne m’en souviens pas.', 'I don’t remember.', 0, 'Dommage, la radio aime les histoires !', 'Shame, radio loves stories!') ] },
      { pnj: D('¡Qué divertido! Para terminar, ¿quiere decirles algo a nuestros oyentes?', 'Trop drôle ! Pour finir, voulez-vous dire quelque chose à nos auditeurs ?', 'How funny! To finish, would you like to say something to our listeners?'), options: [
        O('Sí: si alguien quiere colaborar, aunque sea una hora a la semana, que se ponga en contacto con la escuela. ¡Toda ayuda suma!', 'Oui : si quelqu’un veut aider, ne serait-ce qu’une heure par semaine, qu’il contacte l’école. Toute aide compte !', 'Yes: if anyone wants to help, even just an hour a week, please get in touch with the school. Every bit helps!', 2, 'Appel clair, avec « aunque sea » et « que + subjonctif ».', 'Clear appeal, with “aunque sea” and “que + subjunctive”.'),
        O('Gracias a todos, chau.', 'Merci à tous, salut.', 'Thanks everyone, bye.', 1, 'Tu pouvais profiter de l’occasion pour lancer un appel.', 'You could have used the chance to make an appeal.'),
        O('No tengo nada que decir.', 'Je n’ai rien à dire.', 'I have nothing to say.', 0, 'Rate l’occasion !', 'Missed opportunity!') ] },
    ],
    fin: D('¡Aguyje, muchas gracias! Así se despide la radio. Hasta mañana, oyentes.', 'Aguyje (merci en guarani), merci beaucoup ! La radio vous dit au revoir. À demain, chers auditeurs.', 'Aguyje (thank you in Guaraní)! That’s all from the radio. See you tomorrow, listeners.') });

  // ------------------------------------------------------------ C1
  sim({ id: 'crisis-bogota', niveau: 'C1', drapeau: '🇨🇴', decor: '📉', voix: 'es-CO', lieu: 'Bogotá',
    titre: T('Gérer une crise en réunion', 'Handling a crisis in a meeting'), es: 'Una reunión de crisis en la empresa',
    contexte: T('Ton équipe à Bogotá a livré un projet en retard et le client est furieux. La directrice te demande des explications.', 'Your Bogotá team delivered a project late and the client is furious. The director asks you to explain.'),
    objectif: T('Assumer, expliquer sans te défausser, proposer un plan et rassurer.', 'Take responsibility, explain without passing the buck, propose a plan and reassure.'),
    pnj: { nom: 'Dra. Valencia', emoji: '👩🏾‍💼', role: T('directrice générale', 'managing director') },
    etapes: [
      { pnj: D('Bueno, el cliente amenaza con rescindir el contrato. ¿Qué pasó exactamente?', 'Bon, le client menace de résilier le contrat. Que s’est-il passé exactement ?', 'Right, the client is threatening to cancel the contract. What exactly happened?'), options: [
        O('Asumo mi parte de responsabilidad. Subestimamos la complejidad de la integración y no lo comunicamos a tiempo.', 'J’assume ma part de responsabilité. Nous avons sous-estimé la complexité de l’intégration et nous ne l’avons pas communiqué à temps.', 'I take my share of responsibility. We underestimated the integration’s complexity and didn’t flag it in time.', 2, 'Tu assumes et tu identifies la cause : attitude exemplaire.', 'You take ownership and name the cause: exemplary.'),
        O('Fue culpa del equipo técnico.', 'C’était la faute de l’équipe technique.', 'It was the tech team’s fault.', 1, 'Rejeter la faute affaiblit ta position.', 'Shifting blame weakens your position.'),
        O('No tengo ni idea.', 'Je n’en ai aucune idée.', 'I have no idea.', 0, 'Inacceptable pour la personne responsable.', 'Unacceptable from the person in charge.') ] },
      { pnj: D('Entiendo. Pero ¿por qué nadie me avisó antes?', 'Je comprends. Mais pourquoi personne ne m’a prévenue avant ?', 'I see. But why did nobody warn me earlier?'), options: [
        O('Confiábamos en poder recuperar el retraso, y en retrospectiva fue un error no haberlo escalado de inmediato.', 'Nous pensions pouvoir rattraper le retard ; avec le recul, ce fut une erreur de ne pas l’avoir signalé immédiatement.', 'We thought we could catch up; in hindsight, not escalating it straight away was a mistake.', 2, 'Infinitif passé et vocabulaire professionnel : niveau C1.', 'Perfect infinitive and business vocabulary: C1 level.'),
        O('Pensamos que no era importante.', 'Nous avons pensé que ce n’était pas important.', 'We thought it wasn’t important.', 1, 'Honnête, mais ça minimise le problème.', 'Honest, but it downplays the problem.'),
        O('Usted nunca está en la oficina.', 'Vous n’êtes jamais au bureau.', 'You’re never in the office.', 0, 'Attaquer ta directrice : très mauvaise idée.', 'Attacking your director: very bad idea.') ] },
      { pnj: D('¿Y qué propone para recuperar la confianza del cliente?', 'Et que proposez-vous pour regagner la confiance du client ?', 'And what do you propose to win back the client’s trust?'), options: [
        O('Propondría una reunión presencial esta semana, un calendario revisado con hitos semanales y una compensación en la próxima factura.', 'Je proposerais une réunion en personne cette semaine, un calendrier révisé avec des jalons hebdomadaires et une compensation sur la prochaine facture.', 'I’d suggest an in-person meeting this week, a revised timeline with weekly milestones and a credit on the next invoice.', 2, 'Plan concret en trois points.', 'Concrete three-point plan.'),
        O('Pedirle perdón.', 'Lui demander pardon.', 'Apologise to him.', 1, 'Nécessaire mais pas suffisant.', 'Necessary but not enough.'),
        O('Esperar a que se calme.', 'Attendre qu’il se calme.', 'Wait for him to calm down.', 0, 'Trop passif face à une menace de résiliation.', 'Too passive given the threat to cancel.') ] },
      { pnj: D('Me parece sensato. ¿Puedo contar con que esto no se repita?', 'Ça me paraît sensé. Puis-je compter sur le fait que ça ne se reproduise pas ?', 'That sounds sensible. Can I count on this not happening again?'), options: [
        O('Sin duda. A partir de ahora, cualquier desviación superior a tres días se la comunicaré de inmediato.', 'Sans aucun doute. Désormais, tout écart de plus de trois jours vous sera communiqué immédiatement.', 'Absolutely. From now on, any slip of more than three days I’ll report to you immediately.', 2, 'Engagement précis et mesurable.', 'Precise, measurable commitment.'),
        O('Haré lo posible.', 'Je ferai mon possible.', 'I’ll do my best.', 1, 'Un peu vague pour rassurer.', 'A bit vague to be reassuring.'),
        O('Nadie puede prometer eso.', 'Personne ne peut promettre ça.', 'Nobody can promise that.', 1, 'Lucide, mais pas rassurant.', 'Realistic, but not reassuring.') ] },
    ],
    fin: D('Bien. Prepare la propuesta para mañana a primera hora y la presentamos juntos.', 'Bien. Préparez la proposition pour demain à la première heure et nous la présenterons ensemble.', 'Good. Have the proposal ready first thing tomorrow and we’ll present it together.') });

  sim({ id: 'mediacion-madrid', niveau: 'C1', drapeau: '🇪🇸', decor: '🤝', voix: 'es-ES', lieu: 'Madrid',
    titre: T('Jouer le médiateur', 'Acting as mediator'), es: 'Mediar en un conflicto entre compañeros',
    contexte: T('Deux collègues de ton équipe ne se parlent plus. L’un d’eux, Íñigo, vient se confier à toi.', 'Two colleagues on your team aren’t speaking. One of them, Íñigo, comes to confide in you.'),
    objectif: T('Écouter, reformuler, nuancer et amener Íñigo à envisager une solution.', 'Listen, rephrase, add nuance and help Íñigo consider a solution.'),
    pnj: { nom: 'Íñigo', emoji: '🧑🏻‍💻', role: T('collègue', 'colleague') },
    etapes: [
      { pnj: D('Es que no aguanto más a Laura. Siempre se apropia de mis ideas en las reuniones.', 'Je n’en peux plus de Laura. Elle s’approprie toujours mes idées en réunion.', 'I can’t stand Laura any more. She always takes credit for my ideas in meetings.'), options: [
        O('Entiendo que te sientas frustrado. ¿Me puedes contar alguna situación concreta?', 'Je comprends que tu te sentes frustré. Tu peux me raconter une situation concrète ?', 'I understand you feel frustrated. Can you tell me about a specific situation?', 2, 'Empathie + question ouverte : base de la médiation.', 'Empathy + open question: the basis of mediation.'),
        O('Laura es así, no le hagas caso.', 'Laura est comme ça, ne fais pas attention.', 'Laura’s like that, ignore her.', 1, 'Tu minimises son ressenti.', 'You’re downplaying how he feels.'),
        O('Tienes razón, Laura es insoportable.', 'Tu as raison, Laura est insupportable.', 'You’re right, Laura is unbearable.', 0, 'Un médiateur ne prend pas parti.', 'A mediator doesn’t take sides.') ] },
      { pnj: D('El martes presentó como suya la propuesta del nuevo cliente, ¡y la había preparado yo!', 'Mardi, elle a présenté comme la sienne la proposition pour le nouveau client, alors que c’est moi qui l’avais préparée !', 'On Tuesday she presented the new client proposal as hers, and I was the one who prepared it!'), options: [
        O('O sea, que lo que te molesta no es tanto Laura como que no se reconozca tu trabajo, ¿no?', 'Autrement dit, ce qui te dérange, ce n’est pas tant Laura que le fait que ton travail ne soit pas reconnu, c’est ça ?', 'So what bothers you isn’t so much Laura as your work not being recognised, right?', 2, 'Reformulation fine avec « no tanto… como » et subjonctif.', 'Fine rephrasing with “no tanto… como” and subjunctive.'),
        O('Eso está muy mal.', 'C’est très mal.', 'That’s really bad.', 1, 'Juste, mais tu pourrais creuser.', 'Fair, but you could dig deeper.'),
        O('A lo mejor la propuesta era mala.', 'Peut-être que la proposition était mauvaise.', 'Maybe the proposal was bad.', 0, 'Hors sujet et blessant.', 'Off the point and hurtful.') ] },
      { pnj: D('Exacto. Pero si se lo digo, va a pensar que la estoy atacando.', 'Exactement. Mais si je le lui dis, elle va penser que je l’attaque.', 'Exactly. But if I tell her, she’ll think I’m attacking her.'), options: [
        O('Quizá podrías planteárselo desde cómo te sientes tú, sin acusarla: «Cuando pasó esto, me sentí ignorado».', 'Tu pourrais peut-être le lui présenter à partir de ce que tu ressens, sans l’accuser : « Quand c’est arrivé, je me suis senti ignoré ».', 'Maybe you could raise it from how you feel, without accusing her: “When that happened, I felt ignored”.', 2, 'Conseil nuancé au conditionnel, avec un exemple de formulation.', 'Nuanced advice in the conditional, with a sample phrasing.'),
        O('Pues díselo y ya está.', 'Ben dis-le-lui et voilà.', 'Just tell her and that’s it.', 1, 'Un peu simpliste pour un conflit installé.', 'A bit simplistic for an entrenched conflict.'),
        O('Mejor no digas nada nunca.', 'Mieux vaut ne jamais rien dire.', 'Better never say anything.', 0, 'Le conflit ne fera que grossir.', 'The conflict will only grow.') ] },
      { pnj: D('No lo había visto así. ¿Te importaría estar presente cuando hable con ella?', 'Je ne l’avais pas vu comme ça. Ça te dérangerait d’être présent quand je lui parlerai ?', 'I hadn’t seen it that way. Would you mind being there when I talk to her?'), options: [
        O('En absoluto, siempre que Laura esté de acuerdo. Lo importante es que os sintáis cómodos los dos.', 'Pas du tout, à condition que Laura soit d’accord. L’important, c’est que vous vous sentiez à l’aise tous les deux.', 'Not at all, as long as Laura agrees. What matters is that you both feel comfortable.', 2, 'Neutralité préservée et subjonctif maîtrisé.', 'Neutrality kept and subjunctive mastered.'),
        O('Vale, sin problema.', 'D’accord, pas de problème.', 'OK, no problem.', 1, 'Pense aussi à l’accord de Laura.', 'Think about Laura’s consent too.'),
        O('No, apáñatelas solo.', 'Non, débrouille-toi tout seul.', 'No, sort it out yourself.', 0, 'Pas très collégial.', 'Not very supportive.') ] },
    ],
    fin: D('Gracias, de verdad. Me quito un peso de encima. Mañana le propongo un café a Laura.', 'Merci, vraiment. Ça m’enlève un poids. Demain, je propose un café à Laura.', 'Thanks, really. That’s a weight off my shoulders. Tomorrow I’ll suggest a coffee with Laura.') });

  sim({ id: 'conferencia-sanjuan', niveau: 'C1', drapeau: '🇵🇷', decor: '🎤', voix: 'es-PR', lieu: 'San Juan',
    titre: T('Répondre aux questions après une conférence', 'Taking questions after a talk'), es: 'El turno de preguntas en un congreso',
    contexte: T('Tu viens de présenter tes recherches sur le tourisme durable à un congrès à San Juan de Porto Rico. Une chercheuse pose des questions pointues.', 'You’ve just presented your research on sustainable tourism at a conference in San Juan, Puerto Rico. A researcher asks probing questions.'),
    objectif: T('Remercier, défendre ta méthode, reconnaître une limite et ouvrir des perspectives.', 'Thank her, defend your method, acknowledge a limitation and open new avenues.'),
    pnj: { nom: 'Dra. Ortiz', emoji: '👩🏽‍🏫', role: T('chercheuse', 'researcher') },
    etapes: [
      { pnj: D('Enhorabuena por la ponencia. Me surge una duda: ¿no es la muestra de treinta hoteles demasiado reducida para generalizar?', 'Félicitations pour votre communication. J’ai un doute : l’échantillon de trente hôtels n’est-il pas trop réduit pour généraliser ?', 'Congratulations on your talk. I have a question: isn’t a sample of thirty hotels too small to generalise from?'), options: [
        O('Gracias por la pregunta, es muy pertinente. Efectivamente, no pretendemos generalizar, sino explorar tendencias que habrá que contrastar con una muestra más amplia.', 'Merci pour la question, elle est très pertinente. Effectivement, nous ne prétendons pas généraliser, mais explorer des tendances qu’il faudra confronter à un échantillon plus large.', 'Thank you, that’s a very relevant question. Indeed, we don’t claim to generalise, but to explore trends that will need testing on a larger sample.', 2, 'Tu valides, tu nuances avec « no… sino » : réponse académique modèle.', 'You acknowledge and nuance with “no… sino”: model academic answer.'),
        O('No, treinta es suficiente.', 'Non, trente c’est suffisant.', 'No, thirty is enough.', 1, 'Trop catégorique face à une objection légitime.', 'Too categorical for a legitimate objection.'),
        O('Eso no es importante.', 'Ce n’est pas important.', 'That doesn’t matter.', 0, 'Méprisant envers une collègue.', 'Dismissive towards a colleague.') ] },
      { pnj: D('Entiendo. ¿Y cómo controlaron el sesgo de los propios hoteles al responder la encuesta?', 'Je vois. Et comment avez-vous contrôlé le biais des hôtels eux-mêmes en répondant au questionnaire ?', 'I see. And how did you control for the hotels’ own bias when answering the survey?'), options: [
        O('Contrastamos sus respuestas con datos de consumo energético y con entrevistas a empleados, lo cual nos permitió detectar discrepancias.', 'Nous avons croisé leurs réponses avec des données de consommation d’énergie et des entretiens avec des employés, ce qui nous a permis de détecter des écarts.', 'We cross-checked their answers against energy-use data and staff interviews, which let us spot discrepancies.', 2, '« Lo cual » et triangulation des données : précis et rigoureux.', '“Lo cual” and data triangulation: precise and rigorous.'),
        O('Confiamos en que dijeran la verdad.', 'Nous avons fait confiance à leur honnêteté.', 'We trusted them to tell the truth.', 1, 'Une faiblesse méthodologique avouée sans parade.', 'A methodological weakness admitted with no counter.'),
        O('No hubo sesgo.', 'Il n’y a pas eu de biais.', 'There was no bias.', 0, 'Affirmation impossible à défendre.', 'An indefensible claim.') ] },
      { pnj: D('Muy interesante. ¿Qué limitaciones reconocería usted en su estudio?', 'Très intéressant. Quelles limites reconnaîtriez-vous à votre étude ?', 'Very interesting. What limitations would you acknowledge in your study?'), options: [
        O('Sin duda, la principal es que el trabajo de campo se realizó en temporada baja, lo que podría haber suavizado el impacto real del turismo.', 'Sans doute la principale est que le terrain a été fait en basse saison, ce qui pourrait avoir atténué l’impact réel du tourisme.', 'The main one is that fieldwork took place in the low season, which may have softened tourism’s real impact.', 2, 'Limite honnête, conditionnel passé de prudence : très C1.', 'Honest limitation, cautious conditional perfect: very C1.'),
        O('Ninguna importante.', 'Aucune importante.', 'None of importance.', 0, 'Tout travail a des limites : le dire renforce ta crédibilité.', 'All research has limits: saying so builds credibility.'),
        O('El tiempo, como siempre.', 'Le temps, comme toujours.', 'Time, as always.', 1, 'Vrai, mais trop vague.', 'True, but too vague.') ] },
      { pnj: D('Gracias por su franqueza. ¿Cómo piensa continuar la investigación?', 'Merci pour votre franchise. Comment comptez-vous poursuivre la recherche ?', 'Thank you for your candour. How do you plan to continue the research?'), options: [
        O('Nos gustaría ampliar el estudio al resto del Caribe hispano y, si le interesa, sería un placer contar con su colaboración.', 'Nous aimerions étendre l’étude au reste des Caraïbes hispanophones et, si cela vous intéresse, ce serait un plaisir de pouvoir collaborer avec vous.', 'We’d like to extend the study to the rest of the Spanish-speaking Caribbean and, if you’re interested, it would be a pleasure to work with you.', 2, 'Perspective claire et invitation élégante : brillant.', 'Clear outlook and an elegant invitation: brilliant.'),
        O('Seguiremos igual.', 'Nous continuerons pareil.', 'We’ll carry on the same way.', 1, 'Peu ambitieux après les remarques reçues.', 'Not very ambitious after the feedback.'),
        O('Ya veremos.', 'On verra.', 'We’ll see.', 0, 'Trop évasif pour un congrès.', 'Too evasive for a conference.') ] },
    ],
    fin: D('Será un placer. Le dejo mi tarjeta y seguimos conversando en la pausa del café.', 'Avec plaisir. Je vous laisse ma carte et nous continuons à en parler à la pause café.', 'With pleasure. Here’s my card; let’s keep talking at the coffee break.') });
})();
