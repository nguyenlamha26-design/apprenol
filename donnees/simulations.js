// =====================================================================
//  Simulations de conversation. Chaque étape : réplique du personnage
//  puis 3 réponses possibles notées 2 (naturel), 1 (compréhensible mais
//  maladroit) ou 0 (faux ou impoli : on recommence l'étape).
//  O(espagnol, français, english, note, retour fr, retour en)
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const D = (es, fr, en) => ({ es, fr, en });
  const O = (es, fr, en, note, rfr, ren) => ({ es, fr, en, note, retour: T(rfr, ren) });
  const S = [];
  const sim = (o) => S.push(o);

  // ------------------------------------------------------------ A1
  sim({ id: 'cafe-madrid', niveau: 'A1', drapeau: '🇪🇸', decor: '☕', voix: 'es-ES', lieu: 'Madrid',
    titre: T('Commander dans un café', 'Ordering in a café'), es: 'En una cafetería de Madrid',
    contexte: T('Il est 9 h, tu entres dans un café du quartier de Malasaña pour prendre ton petit-déjeuner.', 'It’s 9 a.m.; you walk into a café in the Malasaña district for breakfast.'),
    objectif: T('Commander une boisson et quelque chose à manger, puis payer.', 'Order a drink and something to eat, then pay.'),
    pnj: { nom: 'Javier', emoji: '🧑‍🍳', role: T('serveur', 'waiter') },
    etapes: [
      { pnj: D('¡Buenos días! ¿Qué te pongo?', 'Bonjour ! Qu’est-ce que je te sers ?', 'Good morning! What can I get you?'), options: [
        O('Buenos días. Un café con leche, por favor.', 'Bonjour. Un café au lait, s’il vous plaît.', 'Good morning. A white coffee, please.', 2, 'Parfait : salutation + commande + por favor.', 'Perfect: greeting + order + please.'),
        O('Café.', 'Café.', 'Coffee.', 1, 'On te comprend, mais c’est un peu sec. Ajoute « por favor ».', 'Understood, but a bit curt. Add “por favor”.'),
        O('Buenas noches, adiós.', 'Bonsoir, au revoir.', 'Good night, goodbye.', 0, 'Il est 9 h et tu viens d’arriver : « buenos días ».', 'It’s 9 a.m. and you just arrived: “buenos días”.') ] },
      { pnj: D('Muy bien. ¿Algo para comer? Tenemos tostadas, cruasanes y tortilla.', 'Très bien. Quelque chose à manger ? Nous avons des tartines grillées, des croissants et de l’omelette espagnole.', 'Great. Anything to eat? We have toast, croissants and Spanish omelette.'), options: [
        O('Sí, una tostada con tomate, por favor.', 'Oui, une tartine à la tomate, s’il vous plaît.', 'Yes, toast with tomato, please.', 2, '¡Muy bien! La tostada con tomate y aceite est un classique espagnol.', 'Great! Toast with tomato and olive oil is a Spanish classic.'),
        O('Quiero comer tortilla.', 'Je veux manger de l’omelette.', 'I want to eat omelette.', 1, 'Correct mais direct ; « Me pone un pincho de tortilla » est plus naturel.', 'Correct but blunt; “Me pone un pincho de tortilla” sounds more natural.'),
        O('Tengo diez años.', 'J’ai dix ans.', 'I’m ten years old.', 0, 'Hors sujet ! Choisis un aliment.', 'Off topic! Choose some food.') ] },
      { pnj: D('Aquí tienes. ¿Algo más?', 'Voilà. Autre chose ?', 'Here you are. Anything else?'), options: [
        O('No, gracias. ¿Cuánto es?', 'Non, merci. C’est combien ?', 'No, thanks. How much is it?', 2, 'Parfait pour demander l’addition au comptoir.', 'Perfect for asking the price at the counter.'),
        O('No. Dinero.', 'Non. Argent.', 'No. Money.', 1, 'Compréhensible, mais demande plutôt « ¿Cuánto es? ».', 'Understandable, but ask “¿Cuánto es?” instead.'),
        O('Sí, me llamo Pedro.', 'Oui, je m’appelle Pedro.', 'Yes, my name is Pedro.', 0, 'Il ne t’a pas demandé ton nom.', 'He didn’t ask your name.') ] },
      { pnj: D('Son cuatro euros con cincuenta.', 'Ça fait quatre euros cinquante.', 'That’s four fifty.'), options: [
        O('Aquí tiene. ¡Gracias, hasta luego!', 'Voilà. Merci, à plus tard !', 'Here you go. Thanks, see you!', 2, '¡Perfecto! Bonne conversation de bout en bout.', 'Perfect! A smooth conversation from start to finish.'),
        O('¿Puedo pagar con tarjeta?', 'Je peux payer par carte ?', 'Can I pay by card?', 2, 'Très utile : en Espagne, presque tout le monde accepte la carte.', 'Very useful: almost everywhere in Spain takes cards.'),
        O('Es muy caro, no pago.', 'C’est trop cher, je ne paie pas.', 'It’s too expensive, I’m not paying.', 0, 'Un peu impoli… 4,50 € pour un petit-déjeuner, c’est normal !', 'A bit rude… €4.50 for breakfast is normal!') ] },
    ],
    fin: D('¡Gracias a ti! ¡Que tengas un buen día!', 'Merci à toi ! Bonne journée !', 'Thank you! Have a good day!') });

  sim({ id: 'fiesta-mexico', niveau: 'A1', drapeau: '🇲🇽', decor: '🎉', voix: 'es-MX', lieu: 'Ciudad de México',
    titre: T('Faire connaissance à une fête', 'Meeting someone at a party'), es: 'Conocer a alguien en una fiesta',
    contexte: T('Tu es à l’anniversaire d’un ami à Mexico. Une personne vient te parler.', 'You’re at a friend’s birthday party in Mexico City. Someone comes to talk to you.'),
    objectif: T('Te présenter, dire d’où tu viens et parler de tes goûts.', 'Introduce yourself, say where you’re from and talk about your likes.'),
    pnj: { nom: 'Daniela', emoji: '👩🏽', role: T('amie de ton ami', 'friend of your friend') },
    etapes: [
      { pnj: D('¡Hola! Soy Daniela. ¿Cómo te llamas?', 'Salut ! Je suis Daniela. Comment tu t’appelles ?', 'Hi! I’m Daniela. What’s your name?'), options: [
        O('¡Hola, Daniela! Me llamo Alex. Mucho gusto.', 'Salut Daniela ! Je m’appelle Alex. Enchanté(e).', 'Hi Daniela! I’m Alex. Nice to meet you.', 2, 'Parfait et chaleureux.', 'Perfect and friendly.'),
        O('Alex.', 'Alex.', 'Alex.', 1, 'Correct mais froid. Ajoute « mucho gusto ».', 'Correct but cold. Add “mucho gusto”.'),
        O('Estoy bien, gracias.', 'Je vais bien, merci.', 'I’m fine, thanks.', 0, 'Elle demande ton nom, pas comment tu vas.', 'She asked your name, not how you are.') ] },
      { pnj: D('Mucho gusto, Alex. ¿De dónde eres?', 'Enchantée, Alex. D’où viens-tu ?', 'Nice to meet you, Alex. Where are you from?'), options: [
        O('Soy de Canadá, de Quebec. ¿Y tú?', 'Je viens du Canada, du Québec. Et toi ?', 'I’m from Canada, from Quebec. And you?', 2, 'Excellent, et tu relances la conversation avec « ¿Y tú? ».', 'Excellent, and you keep the conversation going with “¿Y tú?”.'),
        O('Estoy de Francia.', 'Je suis de France. (verbe incorrect)', 'I’m from France. (wrong verb)', 1, 'L’origine se dit avec SER : « Soy de Francia ».', 'Origin takes SER: “Soy de Francia”.'),
        O('Tengo veinticinco.', 'J’en ai vingt-cinq.', 'I’m twenty-five.', 0, 'Elle demande d’où tu viens.', 'She’s asking where you’re from.') ] },
      { pnj: D('Yo soy de aquí, de la Ciudad de México. ¿Y qué haces? ¿Estudias o trabajas?', 'Moi je suis d’ici, de Mexico. Et tu fais quoi ? Tu étudies ou tu travailles ?', 'I’m from here, Mexico City. What do you do? Study or work?'), options: [
        O('Trabajo en un hotel, pero también estudio español.', 'Je travaille dans un hôtel, mais j’étudie aussi l’espagnol.', 'I work in a hotel, but I also study Spanish.', 2, 'Très bien, phrase complète avec « pero » et « también ».', 'Very good, a full sentence with “pero” and “también”.'),
        O('Yo trabajar.', 'Moi travailler.', 'Me work.', 1, 'Conjugue le verbe : « trabajo ».', 'Conjugate the verb: “trabajo”.'),
        O('Me gusta el rojo.', 'J’aime le rouge.', 'I like red.', 0, 'Hors sujet.', 'Off topic.') ] },
      { pnj: D('¡Qué padre! ¿Y qué te gusta hacer en tu tiempo libre?', 'Trop bien ! Et qu’est-ce que tu aimes faire pendant ton temps libre ?', 'Cool! And what do you like doing in your free time?'), options: [
        O('Me gusta bailar y me encantan los tacos.', 'J’aime danser et j’adore les tacos.', 'I like dancing and I love tacos.', 2, '« Me encantan » au pluriel avec « los tacos » : bravo !', '“Me encantan” in the plural with “los tacos”: well done!'),
        O('Yo gusto la música.', 'Moi plaire la musique. (incorrect)', 'I please music. (incorrect)', 1, 'Avec gustar : « Me gusta la música ».', 'With gustar: “Me gusta la música”.'),
        O('No, gracias.', 'Non, merci.', 'No, thanks.', 0, 'Ce n’était pas une offre.', 'That wasn’t an offer.') ] },
      { pnj: D('¡A mí también me encanta bailar! ¿Bailamos?', 'Moi aussi j’adore danser ! On danse ?', 'I love dancing too! Shall we dance?'), options: [
        O('¡Claro, vamos!', 'Bien sûr, allons-y !', 'Sure, let’s go!', 2, '¡Qué padre! Conversation réussie.', 'Great! Conversation nailed.'),
        O('Ahorita no, gracias. Tengo hambre.', 'Pas tout de suite, merci. J’ai faim.', 'Not right now, thanks. I’m hungry.', 2, 'Refus poli et naturel, avec un « ahorita » très mexicain.', 'Polite, natural refusal with a very Mexican “ahorita”.'),
        O('Tú eres fea.', 'Tu es moche.', 'You’re ugly.', 0, '¡Uy! Très impoli. Recommence.', 'Yikes! Very rude. Try again.') ] },
    ],
    fin: D('¡Me cae muy bien tu amigo! Oye, pásame tu número y nos vemos otro día.', 'Ton ami est super sympa ! Donne-moi ton numéro et on se revoit un autre jour.', 'Your friend is really nice! Give me your number and let’s meet up another day.') });

  sim({ id: 'mercado-lima', niveau: 'A1', drapeau: '🇵🇪', decor: '🥭', voix: 'es-PE', lieu: 'Lima',
    titre: T('Acheter des fruits au marché', 'Buying fruit at the market'), es: 'En el mercado de Surquillo',
    contexte: T('Au marché de Surquillo, à Lima, tu veux acheter des fruits pour la semaine.', 'At Surquillo market in Lima, you want to buy fruit for the week.'),
    objectif: T('Demander les prix, choisir des quantités et payer.', 'Ask prices, choose quantities and pay.'),
    pnj: { nom: 'Doña Rosa', emoji: '👵🏽', role: T('marchande', 'stallholder') },
    etapes: [
      { pnj: D('¡Buenas, caserita! ¿Qué va a llevar hoy?', 'Bonjour, ma petite cliente ! Qu’est-ce que vous prenez aujourd’hui ?', 'Hello, dear! What are you taking today?'), options: [
        O('Buenas. ¿A cuánto están los mangos?', 'Bonjour. Combien coûtent les mangues ?', 'Hello. How much are the mangoes?', 2, '« ¿A cuánto está(n)…? » est l’expression parfaite au marché.', '“¿A cuánto está(n)…?” is the perfect market phrase.'),
        O('¿Cuánto mangos?', 'Combien mangues ?', 'How much mangoes?', 1, 'Dis plutôt « ¿Cuánto cuestan los mangos? ».', 'Say “¿Cuánto cuestan los mangos?” instead.'),
        O('No me gusta el mercado.', 'Je n’aime pas le marché.', 'I don’t like the market.', 0, 'Pas très aimable pour Doña Rosa…', 'Not very kind to Doña Rosa…') ] },
      { pnj: D('Están a cinco soles el kilo. Bien dulcecitos.', 'Elles sont à cinq soles le kilo. Bien sucrées.', 'Five soles a kilo. Nice and sweet.'), options: [
        O('Perfecto, deme dos kilos, por favor.', 'Parfait, donnez-m’en deux kilos, s’il vous plaît.', 'Great, give me two kilos, please.', 2, '« Deme » = donnez-moi (usted). Très naturel.', '“Deme” = give me (usted). Very natural.'),
        O('Quiero dos.', 'J’en veux deux.', 'I want two.', 1, 'Deux quoi ? Précise « dos kilos ».', 'Two what? Say “dos kilos”.'),
        O('Son las cinco.', 'Il est cinq heures.', 'It’s five o’clock.', 0, 'Ce n’est pas l’heure qu’elle t’a donnée, c’est le prix !', 'That’s not the time, it’s the price!') ] },
      { pnj: D('Aquí tiene. ¿Algo más? Tengo lúcuma y chirimoya, frutas peruanas.', 'Voilà. Autre chose ? J’ai de la lucuma et de la chérimole, des fruits péruviens.', 'Here you go. Anything else? I have lúcuma and cherimoya, Peruvian fruits.'), options: [
        O('¿Qué es la lúcuma? No la conozco.', 'C’est quoi, la lucuma ? Je ne connais pas.', 'What’s lúcuma? I don’t know it.', 2, 'Bonne curiosité ! La lucuma a un goût de caramel.', 'Good curiosity! Lúcuma tastes like caramel.'),
        O('Sí, una chirimoya también.', 'Oui, une chérimole aussi.', 'Yes, a cherimoya too.', 2, 'Parfait.', 'Perfect.'),
        O('Adiós.', 'Au revoir.', 'Bye.', 1, 'Tu n’as pas encore payé !', 'You haven’t paid yet!') ] },
      { pnj: D('Ya. Son trece soles en total, caserita.', 'Bien. Ça fait treize soles en tout.', 'OK. That’s thirteen soles in total.'), options: [
        O('Aquí tiene. ¡Muchas gracias, señora!', 'Voici. Merci beaucoup, madame !', 'Here you are. Thank you very much!', 2, 'Excellent. « Casero/a » = client(e) fidèle au Pérou.', 'Excellent. “Casero/a” = regular customer in Peru.'),
        O('¿Me hace una rebajita?', 'Vous me faites une petite réduction ?', 'Can you give me a little discount?', 2, 'Au marché, négocier gentiment se fait !', 'Haggling politely is fine at the market!'),
        O('Treinta soles, ¿no?', 'Trente soles, c’est ça ?', 'Thirty soles, right?', 0, 'Attention : trece = 13, treinta = 30.', 'Careful: trece = 13, treinta = 30.') ] },
    ],
    fin: D('Gracias a usted. ¡Vuelva pronto, caserita!', 'Merci à vous. Revenez vite !', 'Thank you. Come back soon!') });

  // ------------------------------------------------------------ A2
  sim({ id: 'hotel-buenosaires', niveau: 'A2', drapeau: '🇦🇷', decor: '🏨', voix: 'es-AR', lieu: 'Buenos Aires',
    titre: T('Arriver à l’hôtel', 'Checking into a hotel'), es: 'Check-in en un hotel de Palermo',
    contexte: T('Tu arrives à ton hôtel à Buenos Aires après un long vol. La réceptionniste utilise le « vos » argentin.', 'You arrive at your hotel in Buenos Aires after a long flight. The receptionist uses Argentine “vos”.'),
    objectif: T('Donner ta réservation, poser des questions sur le petit-déjeuner et le wifi.', 'Give your booking, ask about breakfast and wifi.'),
    pnj: { nom: 'Lucía', emoji: '💁🏻‍♀️', role: T('réceptionniste', 'receptionist') },
    etapes: [
      { pnj: D('¡Buenas tardes! Bienvenido. ¿Tenés una reserva?', 'Bonjour ! Bienvenue. Tu as une réservation ?', 'Good afternoon! Welcome. Do you have a booking?'), options: [
        O('Sí, tengo una reserva a nombre de Martin Dubois.', 'Oui, j’ai une réservation au nom de Martin Dubois.', 'Yes, I have a booking under the name Martin Dubois.', 2, '« A nombre de » = au nom de. Parfait.', '“A nombre de” = under the name of. Perfect.'),
        O('Sí, reserva.', 'Oui, réservation.', 'Yes, booking.', 1, 'Fais une phrase complète.', 'Use a full sentence.'),
        O('No entiendo «tenés».', 'Je ne comprends pas « tenés ».', 'I don’t understand “tenés”.', 1, 'Bonne question ! « Tenés » = tienes en voseo argentin.', 'Fair question! “Tenés” = tienes in Argentine voseo.') ] },
      { pnj: D('Perfecto. Una habitación doble por tres noches. ¿Me mostrás tu pasaporte?', 'Parfait. Une chambre double pour trois nuits. Tu me montres ton passeport ?', 'Perfect. A double room for three nights. Can you show me your passport?'), options: [
        O('Claro, aquí lo tiene.', 'Bien sûr, le voici.', 'Sure, here it is.', 2, '« Lo » remplace el pasaporte. Bravo.', '“Lo” replaces el pasaporte. Well done.'),
        O('Aquí está mi pasaporte.', 'Voici mon passeport.', 'Here is my passport.', 2, 'Parfait aussi.', 'Also perfect.'),
        O('No tengo hambre.', 'Je n’ai pas faim.', 'I’m not hungry.', 0, 'Elle demande ton passeport.', 'She’s asking for your passport.') ] },
      { pnj: D('Gracias. Tu habitación es la 304, en el tercer piso. ¿Querés saber algo más?', 'Merci. Ta chambre est la 304, au troisième étage. Tu veux savoir autre chose ?', 'Thanks. Your room is 304, on the third floor. Anything else you’d like to know?'), options: [
        O('Sí, ¿a qué hora es el desayuno?', 'Oui, à quelle heure est le petit-déjeuner ?', 'Yes, what time is breakfast?', 2, 'Question utile et bien formée.', 'Useful, well-formed question.'),
        O('¿Cuál es la contraseña del wifi?', 'Quel est le mot de passe du wifi ?', 'What’s the wifi password?', 2, 'Indispensable !', 'Essential!'),
        O('¿Dónde está el desayuno a qué hora?', 'Où est le petit-déjeuner à quelle heure ?', 'Where is breakfast at what time?', 1, 'Une question à la fois : « ¿A qué hora es el desayuno? ».', 'One question at a time: “¿A qué hora es el desayuno?”.') ] },
      { pnj: D('El desayuno es de siete a diez, con medialunas recién hechas. Y la clave del wifi está en la tarjeta.', 'Le petit-déjeuner est de sept à dix heures, avec des croissants tout frais. Et le code du wifi est sur la carte.', 'Breakfast is from seven to ten, with freshly made croissants. The wifi password is on the card.'), options: [
        O('Genial, muchas gracias. ¿Me recomendás un lugar para cenar?', 'Génial, merci beaucoup. Tu me recommandes un endroit pour dîner ?', 'Great, thanks a lot. Can you recommend somewhere for dinner?', 2, 'Tu utilises même le voseo (recomendás) : ¡bárbaro!', 'You even use voseo (recomendás): brilliant!'),
        O('Gracias. ¿Dónde está el ascensor?', 'Merci. Où est l’ascenseur ?', 'Thanks. Where’s the lift?', 2, 'Très bien.', 'Very good.'),
        O('¿Qué son medialunas? ¿Lunas?', 'C’est quoi, des « medialunas » ? Des lunes ?', 'What are medialunas? Moons?', 1, 'Medialuna = croissant en Argentine (demi-lune).', 'Medialuna = croissant in Argentina (half moon).') ] },
    ],
    fin: D('¡De nada! Que disfrutes Buenos Aires. Cualquier cosa, estoy acá.', 'De rien ! Profite bien de Buenos Aires. Au besoin, je suis là.', 'You’re welcome! Enjoy Buenos Aires. If you need anything, I’m here.') });

  sim({ id: 'direcciones-bogota', niveau: 'A2', drapeau: '🇨🇴', decor: '🗺️', voix: 'es-CO', lieu: 'Bogotá',
    titre: T('Demander son chemin', 'Asking for directions'), es: 'Pedir direcciones en La Candelaria',
    contexte: T('Tu es perdu(e) dans le quartier historique de La Candelaria et tu cherches le musée de l’Or.', 'You’re lost in the historic La Candelaria district looking for the Gold Museum.'),
    objectif: T('Aborder poliment quelqu’un, comprendre l’itinéraire et remercier.', 'Politely approach someone, understand the route and thank them.'),
    pnj: { nom: 'Andrés', emoji: '🧔🏽', role: T('passant', 'passer-by') },
    etapes: [
      { pnj: D('(Un señor camina con un tinto en la mano.)', '(Un monsieur marche avec un petit café à la main.)', '(A man walks by holding a small black coffee.)'), options: [
        O('Disculpe, señor. ¿Sabe dónde está el Museo del Oro?', 'Excusez-moi, monsieur. Savez-vous où se trouve le musée de l’Or ?', 'Excuse me, sir. Do you know where the Gold Museum is?', 2, 'Parfait : « disculpe » + usted, très bien vu en Colombie.', 'Perfect: “disculpe” + usted, very appropriate in Colombia.'),
        O('¡Oye! ¿Museo del Oro?', 'Hé ! Musée de l’Or ?', 'Hey! Gold Museum?', 1, 'Un peu brusque avec un inconnu ; préfère « disculpe ».', 'A bit abrupt with a stranger; prefer “disculpe”.'),
        O('¿Dónde es el Museo del Oro?', 'Où est le musée de l’Or ? (verbe incorrect)', 'Where is the Gold Museum? (wrong verb)', 1, 'Pour situer un lieu : ESTAR → « ¿Dónde está…? ».', 'To locate a place use ESTAR: “¿Dónde está…?”.') ] },
      { pnj: D('Claro que sí. Siga derecho por esta calle tres cuadras y luego gire a la izquierda en la Carrera Séptima.', 'Bien sûr. Continuez tout droit dans cette rue sur trois pâtés de maisons, puis tournez à gauche sur la Carrera Séptima.', 'Of course. Go straight along this street for three blocks, then turn left onto Carrera Séptima.'), options: [
        O('¿Tres cuadras y después a la izquierda?', 'Trois pâtés de maisons et ensuite à gauche ?', 'Three blocks and then left?', 2, 'Reformuler pour vérifier : excellente stratégie.', 'Repeating to check: excellent strategy.'),
        O('Perdón, ¿puede repetir más despacio?', 'Pardon, pouvez-vous répéter plus lentement ?', 'Sorry, could you repeat more slowly?', 2, 'Phrase indispensable pour tout apprenant !', 'An essential phrase for any learner!'),
        O('¿A la derecha?', 'À droite ?', 'To the right?', 1, 'Il a dit « izquierda » = gauche.', 'He said “izquierda” = left.') ] },
      { pnj: D('Exacto. El museo queda al frente del parque Santander. Son unos diez minutos caminando.', 'Exactement. Le musée se trouve en face du parc Santander. C’est à une dizaine de minutes à pied.', 'Exactly. The museum is opposite Santander Park. It’s about ten minutes on foot.'), options: [
        O('¡Muchas gracias, muy amable!', 'Merci beaucoup, vous êtes très aimable !', 'Thank you so much, very kind!', 2, 'Remerciement parfait.', 'Perfect thanks.'),
        O('¿Está lejos en taxi?', 'C’est loin en taxi ?', 'Is it far by taxi?', 1, 'Il vient de dire 10 minutes à pied.', 'He just said 10 minutes on foot.'),
        O('Bueno.', 'Bon.', 'OK.', 1, 'Un peu court : ajoute « gracias ».', 'A bit short: add “gracias”.') ] },
      { pnj: D('Con mucho gusto. ¡Que le vaya bien!', 'Avec plaisir. Bonne continuation !', 'My pleasure. All the best!'), options: [
        O('Igualmente, ¡chao!', 'Vous aussi, au revoir !', 'You too, bye!', 2, '« Con mucho gusto » est la réponse colombienne typique à « gracias ».', '“Con mucho gusto” is the typical Colombian reply to “gracias”.'),
        O('De nada.', 'De rien.', 'You’re welcome.', 0, 'C’est lui qui t’a aidé : on ne répond pas « de nada ».', 'He helped you: you don’t answer “de nada”.'),
        O('Gracias, igualmente.', 'Merci, vous aussi.', 'Thanks, you too.', 2, 'Très bien.', 'Very good.') ] },
    ],
    fin: D('(Diez minutos después, ves el Museo del Oro. ¡Lo lograste!)', '(Dix minutes plus tard, tu vois le musée de l’Or. Tu as réussi !)', '(Ten minutes later you see the Gold Museum. You made it!)') });

  sim({ id: 'farmacia-sevilla', niveau: 'A2', drapeau: '🇪🇸', decor: '💊', voix: 'es-ES', lieu: 'Sevilla',
    titre: T('À la pharmacie', 'At the pharmacy'), es: 'En una farmacia de Sevilla',
    contexte: T('Tu as mal à la gorge et un peu de fièvre depuis hier. Tu entres dans une pharmacie.', 'You’ve had a sore throat and a slight fever since yesterday. You go into a pharmacy.'),
    objectif: T('Décrire tes symptômes et comprendre la posologie.', 'Describe your symptoms and understand the dosage.'),
    pnj: { nom: 'Carmen', emoji: '👩🏻‍⚕️', role: T('pharmacienne', 'pharmacist') },
    etapes: [
      { pnj: D('Hola, buenas. ¿En qué le puedo ayudar?', 'Bonjour. En quoi puis-je vous aider ?', 'Hello. How can I help you?'), options: [
        O('Hola. Me duele mucho la garganta y tengo un poco de fiebre.', 'Bonjour. J’ai très mal à la gorge et un peu de fièvre.', 'Hello. My throat really hurts and I have a slight fever.', 2, '« Me duele » + partie du corps : parfait.', '“Me duele” + body part: perfect.'),
        O('Estoy garganta mal.', 'Je suis gorge mal.', 'I am throat bad.', 1, 'Dis « Me duele la garganta ».', 'Say “Me duele la garganta”.'),
        O('Quiero un helado de chocolate.', 'Je veux une glace au chocolat.', 'I want a chocolate ice cream.', 0, 'On est à la pharmacie !', 'This is a pharmacy!') ] },
      { pnj: D('Vaya. ¿Desde cuándo se encuentra así? ¿Es alérgico a algún medicamento?', 'Mince. Depuis quand êtes-vous comme ça ? Êtes-vous allergique à un médicament ?', 'Oh dear. Since when have you felt like this? Are you allergic to any medicine?'), options: [
        O('Desde ayer. No, no tengo alergias.', 'Depuis hier. Non, je n’ai pas d’allergies.', 'Since yesterday. No, I have no allergies.', 2, 'Tu réponds aux deux questions. Excellent.', 'You answered both questions. Excellent.'),
        O('Ayer.', 'Hier.', 'Yesterday.', 1, 'Et les allergies ? Réponds aux deux questions.', 'What about allergies? Answer both questions.'),
        O('Soy alérgico a la penicilina.', 'Je suis allergique à la pénicilline.', 'I’m allergic to penicillin.', 2, 'Information importante, bien formulée.', 'Important info, well put.') ] },
      { pnj: D('Le doy este ibuprofeno. Tome una pastilla cada ocho horas, siempre después de comer. Y beba mucha agua.', 'Je vous donne cet ibuprofène. Prenez un comprimé toutes les huit heures, toujours après avoir mangé. Et buvez beaucoup d’eau.', 'Here’s some ibuprofen. Take one tablet every eight hours, always after eating. And drink plenty of water.'), options: [
        O('¿Una cada ocho horas, después de comer? Vale.', 'Un toutes les huit heures, après avoir mangé ? D’accord.', 'One every eight hours, after eating? OK.', 2, 'Tu vérifies la posologie : très prudent.', 'You checked the dosage: very sensible.'),
        O('¿Antes de comer?', 'Avant de manger ?', 'Before eating?', 1, 'Elle a dit « después » = après.', 'She said “después” = after.'),
        O('¿Cuánto cuesta?', 'Combien ça coûte ?', 'How much is it?', 2, 'Question pratique, très bien.', 'Practical question, good.') ] },
      { pnj: D('Son seis euros. Si en tres días no mejora, vaya al médico.', 'Ça fait six euros. Si ça ne va pas mieux dans trois jours, allez chez le médecin.', 'That’s six euros. If you’re not better in three days, see a doctor.'), options: [
        O('Entendido. Muchas gracias por su ayuda.', 'Compris. Merci beaucoup pour votre aide.', 'Understood. Thank you for your help.', 2, 'Parfait.', 'Perfect.'),
        O('Vale, gracias, adiós.', 'D’accord, merci, au revoir.', 'OK, thanks, bye.', 2, 'Naturel en Espagne.', 'Natural in Spain.'),
        O('No voy al médico nunca.', 'Je ne vais jamais chez le médecin.', 'I never go to the doctor.', 1, 'Grammaticalement correct, mais pas très prudent…', 'Grammatically fine, but not very wise…') ] },
    ],
    fin: D('Que se mejore pronto.', 'Bon rétablissement.', 'Get well soon.') });

  sim({ id: 'tren-madrid', niveau: 'A2', drapeau: '🇪🇸', decor: '🚄', voix: 'es-ES', lieu: 'Madrid Atocha',
    titre: T('Acheter un billet de train', 'Buying a train ticket'), es: 'En la taquilla de la estación de Atocha',
    contexte: T('Tu veux aller de Madrid à Tolède pour la journée.', 'You want to go from Madrid to Toledo for the day.'),
    objectif: T('Acheter un aller-retour, choisir l’horaire et trouver le quai.', 'Buy a return ticket, choose the time and find the platform.'),
    pnj: { nom: 'Ramón', emoji: '🧑🏻‍💼', role: T('guichetier', 'ticket clerk') },
    etapes: [
      { pnj: D('Buenos días. Dígame.', 'Bonjour. Je vous écoute.', 'Good morning. How can I help?'), options: [
        O('Buenos días. Quería un billete de ida y vuelta a Toledo, por favor.', 'Bonjour. Je voudrais un billet aller-retour pour Tolède, s’il vous plaît.', 'Good morning. I’d like a return ticket to Toledo, please.', 2, '« Quería » (imparfait de politesse) : très naturel.', '“Quería” (polite imperfect): very natural.'),
        O('Un billete a Toledo.', 'Un billet pour Tolède.', 'A ticket to Toledo.', 1, 'Précise aller simple (ida) ou aller-retour (ida y vuelta).', 'Specify one-way (ida) or return (ida y vuelta).'),
        O('¿Dígame qué?', 'Vous dire quoi ?', 'Tell you what?', 0, '« Dígame » = je vous écoute. Dis ce que tu veux.', '“Dígame” = go ahead. Say what you need.') ] },
      { pnj: D('¿Para hoy? Hay trenes a las diez y cuarto y a las once y media. ¿Y la vuelta?', 'Pour aujourd’hui ? Il y a des trains à dix heures et quart et à onze heures et demie. Et le retour ?', 'For today? There are trains at 10:15 and 11:30. And the return?'), options: [
        O('El de las diez y cuarto, y la vuelta a las siete de la tarde.', 'Celui de dix heures et quart, et le retour à sept heures du soir.', 'The 10:15, and returning at 7 p.m.', 2, 'Parfait, heure bien exprimée.', 'Perfect, time well expressed.'),
        O('Diez quince.', 'Dix quinze.', 'Ten fifteen.', 1, 'Compréhensible ; et le retour ?', 'Understandable; what about the return?'),
        O('Mañana es lunes.', 'Demain, c’est lundi.', 'Tomorrow is Monday.', 0, 'Il demande l’horaire.', 'He’s asking about times.') ] },
      { pnj: D('Muy bien. Son veinticuatro euros en total. ¿Efectivo o tarjeta?', 'Très bien. Ça fait vingt-quatre euros en tout. Espèces ou carte ?', 'Fine. That’s 24 euros in total. Cash or card?'), options: [
        O('Con tarjeta, por favor.', 'Par carte, s’il vous plaît.', 'By card, please.', 2, 'Parfait.', 'Perfect.'),
        O('En efectivo. Aquí tiene.', 'En espèces. Voici.', 'Cash. Here you are.', 2, 'Parfait.', 'Perfect.'),
        O('¿Veinte y cuatro?', 'Vingt et quatre ?', 'Twenty and four?', 1, 'On dit « veinticuatro » en un seul mot.', 'It’s “veinticuatro”, one word.') ] },
      { pnj: D('Aquí tiene sus billetes. El tren sale del andén ocho. Llegue diez minutos antes por el control de equipaje.', 'Voici vos billets. Le train part du quai huit. Arrivez dix minutes avant pour le contrôle des bagages.', 'Here are your tickets. The train leaves from platform eight. Arrive ten minutes early for the baggage check.'), options: [
        O('Andén ocho. ¡Muchas gracias!', 'Quai huit. Merci beaucoup !', 'Platform eight. Thanks a lot!', 2, 'Tu répètes l’info clé : bien joué.', 'You repeated the key info: nicely done.'),
        O('¿Qué es «andén»?', 'C’est quoi, « andén » ?', 'What’s “andén”?', 2, 'Bonne question : andén = quai.', 'Good question: andén = platform.'),
        O('¿El tren sale a las ocho?', 'Le train part à huit heures ?', 'Does the train leave at eight?', 0, 'Non : « andén ocho » = quai 8, pas 8 h.', 'No: “andén ocho” = platform 8, not 8 o’clock.') ] },
    ],
    fin: D('A usted. ¡Buen viaje!', 'Merci à vous. Bon voyage !', 'Thank you. Have a good trip!') });

  // ------------------------------------------------------------ B1
  sim({ id: 'restaurante-santiago', niveau: 'B1', drapeau: '🇨🇱', decor: '🍽️', voix: 'es-CL', lieu: 'Santiago de Chile',
    titre: T('Réclamer poliment au restaurant', 'Complaining politely in a restaurant'), es: 'Un problema en el restaurante',
    contexte: T('Ton plat arrive froid et ce n’est pas ce que tu as commandé.', 'Your dish arrives cold, and it’s not what you ordered.'),
    objectif: T('Signaler le problème avec tact, trouver une solution et rester courtois.', 'Report the problem tactfully, find a solution and stay courteous.'),
    pnj: { nom: 'Matías', emoji: '🧑🏻', role: T('serveur', 'waiter') },
    etapes: [
      { pnj: D('Aquí está su pastel de choclo. ¡Que lo disfrute!', 'Voici votre pastel de choclo. Bon appétit !', 'Here’s your pastel de choclo. Enjoy!'), options: [
        O('Disculpe, creo que hay un error: yo había pedido una cazuela de vacuno.', 'Excusez-moi, je crois qu’il y a une erreur : j’avais commandé une cazuela de bœuf.', 'Excuse me, I think there’s a mistake: I had ordered a beef cazuela.', 2, 'Poli, précis, et un plus-que-parfait bien placé.', 'Polite, precise, and a well-placed past perfect.'),
        O('¡Esto no es mío! ¡Qué mal servicio!', 'Ce n’est pas à moi ! Quel mauvais service !', 'This isn’t mine! What bad service!', 0, 'Trop agressif ; commence par « disculpe ».', 'Too aggressive; start with “disculpe”.'),
        O('No pedí esto.', 'Je n’ai pas commandé ça.', 'I didn’t order this.', 1, 'Correct, mais un peu sec.', 'Correct, but a bit blunt.') ] },
      { pnj: D('¡Uy, perdone! Tiene toda la razón. Le traigo la cazuela al tiro.', 'Oh, pardon ! Vous avez tout à fait raison. Je vous apporte la cazuela tout de suite.', 'Oops, sorry! You’re quite right. I’ll bring the cazuela right away.'), options: [
        O('No se preocupe, gracias.', 'Ne vous inquiétez pas, merci.', 'Don’t worry, thanks.', 2, 'Impératif négatif de usted : bravo.', 'Negative usted imperative: well done.'),
        O('¿Al tiro? ¿Qué significa?', '« Al tiro » ? Ça veut dire quoi ?', '“Al tiro”? What does it mean?', 2, '« Al tiro » = tout de suite, très chilien.', '“Al tiro” = right away, very Chilean.'),
        O('Más rápido, por favor, tengo hambre.', 'Plus vite, s’il vous plaît, j’ai faim.', 'Faster, please, I’m hungry.', 1, 'Compréhensible, mais il vient de s’excuser.', 'Understandable, but he just apologised.') ] },
      { pnj: D('(Diez minutos después) Aquí tiene su cazuela. ¿Todo bien?', '(Dix minutes plus tard) Voici votre cazuela. Tout va bien ?', '(Ten minutes later) Here’s your cazuela. Everything OK?'), options: [
        O('Muchas gracias. Perdone que le moleste otra vez, pero la sopa está un poco fría.', 'Merci beaucoup. Pardon de vous déranger encore, mais la soupe est un peu froide.', 'Thank you. Sorry to bother you again, but the soup is a bit cold.', 2, '« Perdone que le moleste » + subjonctif : très élégant.', '“Perdone que le moleste” + subjunctive: very elegant.'),
        O('La sopa es fría.', 'La soupe est froide (de nature).', 'The soup is cold (by nature).', 1, 'Un état temporaire → ESTAR : « está fría ».', 'Temporary state → ESTAR: “está fría”.'),
        O('Odio este restaurante.', 'Je déteste ce restaurant.', 'I hate this restaurant.', 0, 'Reste courtois pour obtenir une solution.', 'Stay courteous to get a solution.') ] },
      { pnj: D('Lo siento muchísimo. La caliento enseguida y, para compensar, le invitamos al postre.', 'Je suis vraiment désolé. Je la réchauffe tout de suite et, pour compenser, le dessert est offert.', 'I’m so sorry. I’ll heat it up right away, and to make up for it, dessert is on us.'), options: [
        O('¡Qué amable! Muchas gracias, se lo agradezco.', 'C’est très aimable ! Merci beaucoup, je vous en suis reconnaissant.', 'How kind! Thank you so much, I appreciate it.', 2, '« Se lo agradezco » : remerciement soutenu. Parfait.', '“Se lo agradezco”: formal thanks. Perfect.'),
        O('Vale, pero quiero también un descuento.', 'D’accord, mais je veux aussi une réduction.', 'OK, but I also want a discount.', 1, 'Possible, mais un peu exigeant après le geste.', 'Possible, but a bit demanding after the gesture.'),
        O('No me gusta el postre.', 'Je n’aime pas le dessert.', 'I don’t like dessert.', 1, 'Tu peux décliner plus aimablement : « Muy amable, pero no hace falta ».', 'Decline more kindly: “Muy amable, pero no hace falta”.') ] },
    ],
    fin: D('Para nada. ¡Le recomiendo el mote con huesillo!', 'Avec plaisir. Je vous recommande le mote con huesillo !', 'Not at all. I recommend the mote con huesillo!') });

  sim({ id: 'medico-quito', niveau: 'B1', drapeau: '🇪🇨', decor: '🩺', voix: 'es-EC', lieu: 'Quito',
    titre: T('Consultation médicale', 'Doctor’s appointment'), es: 'En la consulta del médico',
    contexte: T('Depuis ton arrivée à Quito (2 850 m d’altitude), tu as mal à la tête et tu dors mal.', 'Since arriving in Quito (2,850 m altitude), you’ve had headaches and poor sleep.'),
    objectif: T('Expliquer tes symptômes avec précision et comprendre les conseils.', 'Explain your symptoms precisely and understand the advice.'),
    pnj: { nom: 'Dra. Paredes', emoji: '👩🏽‍⚕️', role: T('médecin', 'doctor') },
    etapes: [
      { pnj: D('Buenos días. Siéntese, por favor. Cuénteme, ¿qué le pasa?', 'Bonjour. Asseyez-vous, je vous en prie. Racontez-moi, qu’est-ce qui ne va pas ?', 'Good morning. Please sit down. Tell me, what’s wrong?'), options: [
        O('Desde que llegué hace tres días, tengo dolor de cabeza y me cuesta dormir.', 'Depuis mon arrivée il y a trois jours, j’ai mal à la tête et j’ai du mal à dormir.', 'Since I arrived three days ago I’ve had a headache and trouble sleeping.', 2, 'Précis : durée + symptômes + « me cuesta ».', 'Precise: duration + symptoms + “me cuesta”.'),
        O('Mi cabeza duele.', 'Ma tête fait mal.', 'My head hurts.', 1, 'Plus naturel : « Me duele la cabeza ».', 'More natural: “Me duele la cabeza”.'),
        O('Estoy de vacaciones.', 'Je suis en vacances.', 'I’m on holiday.', 1, 'Utile comme contexte, mais décris tes symptômes.', 'Useful context, but describe your symptoms.') ] },
      { pnj: D('¿Ha tenido también náuseas o cansancio? ¿Viene de un lugar a nivel del mar?', 'Avez-vous eu aussi des nausées ou de la fatigue ? Venez-vous d’un endroit au niveau de la mer ?', 'Have you also had nausea or tiredness? Do you come from somewhere at sea level?'), options: [
        O('Sí, me he sentido muy cansado y vengo de Montreal, que está casi a nivel del mar.', 'Oui, je me suis senti très fatigué et je viens de Montréal, qui est presque au niveau de la mer.', 'Yes, I’ve felt very tired and I’m from Montreal, which is almost at sea level.', 2, 'Pretérito perfecto + relative : excellent.', 'Present perfect + relative clause: excellent.'),
        O('Sí, cansado. Montreal.', 'Oui, fatigué. Montréal.', 'Yes, tired. Montreal.', 1, 'Fais des phrases complètes.', 'Use full sentences.'),
        O('No, nunca he estado en el mar.', 'Non, je n’ai jamais été à la mer.', 'No, I’ve never been to the sea.', 0, 'Elle te demande si ta ville est au niveau de la mer.', 'She’s asking if your city is at sea level.') ] },
      { pnj: D('Es el mal de altura, el soroche. Le recomiendo que beba mucha agua, que evite el alcohol y que no haga ejercicio intenso estos días.', 'C’est le mal de l’altitude, le soroche. Je vous recommande de boire beaucoup d’eau, d’éviter l’alcool et de ne pas faire d’exercice intense ces jours-ci.', 'It’s altitude sickness, soroche. I recommend you drink lots of water, avoid alcohol and don’t do intense exercise for now.'), options: [
        O('De acuerdo. ¿Puedo tomar algo para el dolor de cabeza?', 'D’accord. Puis-je prendre quelque chose contre le mal de tête ?', 'OK. Can I take something for the headache?', 2, 'Question pertinente.', 'Relevant question.'),
        O('¿Y el mate de coca sirve?', 'Et l’infusion de coca, ça aide ?', 'And does coca tea help?', 2, 'Très bonne question culturelle dans les Andes.', 'A great cultural question in the Andes.'),
        O('¿Es grave? ¿Me voy a morir?', 'C’est grave ? Je vais mourir ?', 'Is it serious? Am I going to die?', 1, 'Compréhensible, mais elle vient de dire que c’est le mal d’altitude.', 'Understandable, but she just said it’s altitude sickness.') ] },
      { pnj: D('Puede tomar paracetamol. En dos o tres días su cuerpo se acostumbrará. Si empeora, vuelva enseguida.', 'Vous pouvez prendre du paracétamol. Dans deux ou trois jours, votre corps s’habituera. Si ça empire, revenez tout de suite.', 'You can take paracetamol. Your body will adapt in two or three days. If it gets worse, come back right away.'), options: [
        O('Muy bien, doctora. Le agradezco mucho.', 'Très bien, docteure. Je vous remercie beaucoup.', 'Very well, doctor. Thank you very much.', 2, 'Registre parfait.', 'Perfect register.'),
        O('Gracias. ¿Cuánto le debo?', 'Merci. Combien je vous dois ?', 'Thanks. How much do I owe you?', 2, '« ¿Cuánto le debo? » : expression parfaite.', '“¿Cuánto le debo?”: perfect phrase.'),
        O('Chao, amiga.', 'Salut, copine.', 'Bye, buddy.', 1, 'Trop familier avec une médecin.', 'Too informal with a doctor.') ] },
    ],
    fin: D('Que se mejore. Y disfrute de Quito, ¡tiene un centro histórico precioso!', 'Bon rétablissement. Et profitez de Quito, son centre historique est magnifique !', 'Get well. And enjoy Quito — the historic centre is beautiful!') });

  sim({ id: 'piso-barcelona', niveau: 'B1', drapeau: '🇪🇸', decor: '🔑', voix: 'es-ES', lieu: 'Barcelona',
    titre: T('Appeler pour louer un appartement', 'Phoning about a flat to rent'), es: 'Llamada por un piso en alquiler',
    contexte: T('Tu as vu une annonce pour un appartement à Gràcia. Tu appelles la propriétaire.', 'You saw an ad for a flat in Gràcia. You call the landlady.'),
    objectif: T('Te présenter au téléphone, poser des questions précises et fixer une visite.', 'Introduce yourself on the phone, ask specific questions and set up a viewing.'),
    pnj: { nom: 'Montse', emoji: '👩🏼', role: T('propriétaire', 'landlady') },
    etapes: [
      { pnj: D('¿Sí? ¿Dígame?', 'Allô ? Oui ?', 'Hello? Yes?'), options: [
        O('Hola, buenas tardes. Le llamo por el anuncio del piso en Gràcia. ¿Sigue disponible?', 'Bonjour. Je vous appelle au sujet de l’annonce de l’appartement à Gràcia. Est-il toujours disponible ?', 'Hello, good afternoon. I’m calling about the ad for the flat in Gràcia. Is it still available?', 2, 'Ouverture téléphonique parfaite.', 'Perfect phone opener.'),
        O('Hola, ¿piso?', 'Bonjour, appartement ?', 'Hi, flat?', 1, 'Trop vague : explique pourquoi tu appelles.', 'Too vague: explain why you’re calling.'),
        O('¿Quién es usted?', 'Qui êtes-vous ?', 'Who are you?', 0, 'C’est toi qui appelles : présente-toi d’abord.', 'You’re the caller: introduce yourself first.') ] },
      { pnj: D('Sí, todavía está libre. Son ochocientos euros al mes, más gastos.', 'Oui, il est encore libre. C’est huit cents euros par mois, charges en plus.', 'Yes, it’s still free. It’s 800 euros a month, plus bills.'), options: [
        O('¿Qué incluyen los gastos, exactamente? ¿Y cuánto piden de fianza?', 'Que comprennent les charges, exactement ? Et combien demandez-vous de caution ?', 'What do the bills include exactly? And how much is the deposit?', 2, 'Questions précises et vocabulaire juste (fianza).', 'Precise questions and the right word (fianza).'),
        O('Es muy caro.', 'C’est très cher.', 'It’s very expensive.', 1, 'Possible, mais pose plutôt des questions utiles.', 'Possible, but ask useful questions instead.'),
        O('¿Ochenta euros? ¡Qué barato!', 'Quatre-vingts euros ? Pas cher !', 'Eighty euros? So cheap!', 0, 'Ochocientos = 800, pas 80.', 'Ochocientos = 800, not 80.') ] },
      { pnj: D('Agua, luz y comunidad, unos cien euros. La fianza son dos meses. ¿Tiene contrato de trabajo?', 'Eau, électricité et charges de copropriété, environ cent euros. La caution est de deux mois. Avez-vous un contrat de travail ?', 'Water, electricity and building fees, about 100 euros. The deposit is two months. Do you have a work contract?'), options: [
        O('Sí, trabajo como diseñadora desde hace un año, con contrato indefinido.', 'Oui, je travaille comme designer depuis un an, en CDI.', 'Yes, I’ve worked as a designer for a year on a permanent contract.', 2, '« Desde hace » + durée : parfait.', '“Desde hace” + duration: perfect.'),
        O('Sí, tengo trabajo.', 'Oui, j’ai un travail.', 'Yes, I have a job.', 1, 'Donne un peu plus de détails pour rassurer.', 'Give more detail to reassure her.'),
        O('¿Por qué le importa?', 'En quoi ça vous regarde ?', 'Why do you care?', 0, 'Question normale pour une location en Espagne.', 'A normal question for renting in Spain.') ] },
      { pnj: D('Perfecto. ¿Quiere venir a verlo? Mañana puedo a partir de las seis.', 'Parfait. Voulez-vous venir le voir ? Demain, je peux à partir de six heures.', 'Great. Would you like to see it? Tomorrow I’m free from six.'), options: [
        O('Sí, me vendría genial mañana a las seis y media. ¿Me da la dirección exacta?', 'Oui, demain à six heures et demie, ce serait parfait. Vous me donnez l’adresse exacte ?', 'Yes, tomorrow at half six would be great. Can you give me the exact address?', 2, '« Me vendría genial » : conditionnel naturel.', '“Me vendría genial”: natural conditional.'),
        O('Mañana sí.', 'Demain, oui.', 'Tomorrow, yes.', 1, 'Précise l’heure et demande l’adresse.', 'Give a time and ask for the address.'),
        O('No me gusta ver pisos.', 'Je n’aime pas visiter des appartements.', 'I don’t like viewing flats.', 0, 'Il faut bien le voir avant de signer !', 'You need to see it before signing!') ] },
    ],
    fin: D('Es la calle Verdi, número veinte, tercero segunda. ¡Hasta mañana!', 'C’est rue Verdi, numéro vingt, troisième étage, porte deux. À demain !', 'It’s Calle Verdi 20, third floor, door two. See you tomorrow!') });

  // ------------------------------------------------------------ B2
  sim({ id: 'entrevista-montevideo', niveau: 'B2', drapeau: '🇺🇾', decor: '💼', voix: 'es-UY', lieu: 'Montevideo',
    titre: T('Entretien d’embauche', 'Job interview'), es: 'Entrevista de trabajo en una agencia de turismo',
    contexte: T('Tu postules comme guide touristique bilingue dans une agence de Montevideo.', 'You’re applying to be a bilingual tour guide at a Montevideo agency.'),
    objectif: T('Te présenter, valoriser ton expérience, gérer une question délicate et poser une question.', 'Introduce yourself, highlight your experience, handle a tricky question and ask one.'),
    pnj: { nom: 'Sr. Ferreira', emoji: '👨🏻‍💼', role: T('directeur de l’agence', 'agency director') },
    etapes: [
      { pnj: D('Bienvenida. Para empezar, ¿por qué te interesa este puesto?', 'Bienvenue. Pour commencer, pourquoi ce poste t’intéresse-t-il ?', 'Welcome. To begin, why are you interested in this position?'), options: [
        O('Porque me apasiona compartir la cultura de un lugar, y este puesto me permitiría combinar los idiomas con el contacto con la gente.', 'Parce que j’adore faire découvrir la culture d’un lieu, et ce poste me permettrait de combiner les langues et le contact humain.', 'Because I love sharing a place’s culture, and this job would let me combine languages with meeting people.', 2, 'Motivation claire et conditionnel bien employé.', 'Clear motivation and well-used conditional.'),
        O('Porque necesito dinero.', 'Parce que j’ai besoin d’argent.', 'Because I need money.', 1, 'Honnête, mais pas convaincant en entretien.', 'Honest, but not convincing in an interview.'),
        O('No sé, me lo dijo mi madre.', 'Je ne sais pas, ma mère me l’a dit.', 'I don’t know, my mother told me to.', 0, 'Montre ta propre motivation.', 'Show your own motivation.') ] },
      { pnj: D('Interesante. ¿Qué experiencia tenés trabajando con grupos?', 'Intéressant. Quelle expérience as-tu du travail avec des groupes ?', 'Interesting. What experience do you have working with groups?'), options: [
        O('Llevo dos años organizando visitas para estudiantes extranjeros en mi universidad. Gestionaba grupos de hasta treinta personas.', 'Depuis deux ans, j’organise des visites pour des étudiants étrangers dans mon université. Je gérais des groupes allant jusqu’à trente personnes.', 'For two years I’ve organised tours for international students at my university. I managed groups of up to thirty people.', 2, '« Llevo + gérondif » et des chiffres concrets : excellent.', '“Llevo + gerund” and concrete numbers: excellent.'),
        O('Tengo mucha experiencia.', 'J’ai beaucoup d’expérience.', 'I have a lot of experience.', 1, 'Trop vague : donne un exemple concret.', 'Too vague: give a concrete example.'),
        O('Nunca trabajé, pero aprendo rápido.', 'Je n’ai jamais travaillé, mais j’apprends vite.', 'I’ve never worked, but I learn fast.', 1, 'Mieux vaut valoriser une expérience, même bénévole.', 'Better to highlight any experience, even volunteer work.') ] },
      { pnj: D('¿Y cuál dirías que es tu mayor defecto?', 'Et quel serait, selon toi, ton plus grand défaut ?', 'And what would you say is your biggest weakness?'), options: [
        O('A veces me cuesta delegar, aunque estoy aprendiendo a confiar más en el equipo para que el trabajo sea más eficaz.', 'J’ai parfois du mal à déléguer, même si j’apprends à faire davantage confiance à l’équipe pour que le travail soit plus efficace.', 'Sometimes I find it hard to delegate, though I’m learning to trust the team more so the work is more efficient.', 2, 'Défaut réel + progrès + « para que » + subjonctif.', 'Real weakness + progress + “para que” + subjunctive.'),
        O('No tengo defectos.', 'Je n’ai pas de défauts.', 'I have no weaknesses.', 0, 'Réponse peu crédible ; recommence.', 'Not credible; try again.'),
        O('Soy muy perfeccionista.', 'Je suis très perfectionniste.', 'I’m a perfectionist.', 1, 'Réponse cliché : illustre-la avec un exemple.', 'Cliché answer: back it up with an example.') ] },
      { pnj: D('Bien. ¿Tenés alguna pregunta para nosotros?', 'Bien. As-tu une question pour nous ?', 'Good. Do you have any questions for us?'), options: [
        O('Sí, me gustaría saber cómo es un día típico para un guía en temporada alta.', 'Oui, j’aimerais savoir à quoi ressemble une journée type pour un guide en haute saison.', 'Yes, I’d like to know what a typical day is like for a guide in high season.', 2, 'Question pertinente qui montre ton intérêt.', 'A relevant question that shows interest.'),
        O('¿Cuántas vacaciones hay?', 'Combien de vacances y a-t-il ?', 'How much holiday is there?', 1, 'Légitime, mais pas en premier.', 'Fair, but not as your first question.'),
        O('No, nada.', 'Non, rien.', 'No, nothing.', 1, 'Avoir une question montre ta motivation.', 'Having a question shows motivation.') ] },
    ],
    fin: D('Muy bien. Te escribimos la semana que viene. ¡Gracias por venir!', 'Très bien. Nous t’écrirons la semaine prochaine. Merci d’être venue !', 'Very good. We’ll write to you next week. Thanks for coming!') });

  sim({ id: 'vecinos-valencia', niveau: 'B2', drapeau: '🇪🇸', decor: '🏢', voix: 'es-ES', lieu: 'Valencia',
    titre: T('Réunion de copropriété', 'Residents’ meeting'), es: 'Reunión de la comunidad de vecinos',
    contexte: T('Un voisin veut interdire les vélos dans le hall. Toi, tu as besoin d’un endroit pour garer le tien.', 'A neighbour wants to ban bikes from the hallway. You need somewhere to park yours.'),
    objectif: T('Exprimer ton désaccord avec diplomatie et proposer un compromis.', 'Disagree diplomatically and propose a compromise.'),
    pnj: { nom: 'Don Vicente', emoji: '👴🏻', role: T('président de la copropriété', 'residents’ association chair') },
    etapes: [
      { pnj: D('Propongo prohibir las bicicletas en el portal. Ocupan espacio y ensucian. ¿Alguien quiere decir algo?', 'Je propose d’interdire les vélos dans le hall. Ils prennent de la place et salissent. Quelqu’un veut dire quelque chose ?', 'I propose banning bikes from the entrance hall. They take up space and make a mess. Anyone want to say something?'), options: [
        O('Entiendo su preocupación, Vicente, pero no creo que prohibirlas sea la mejor solución.', 'Je comprends votre inquiétude, Vicente, mais je ne crois pas que les interdire soit la meilleure solution.', 'I understand your concern, Vicente, but I don’t think banning them is the best solution.', 2, 'Empathie + désaccord + subjonctif après « no creo que ».', 'Empathy + disagreement + subjunctive after “no creo que”.'),
        O('¡Eso es una tontería!', 'C’est une bêtise !', 'That’s nonsense!', 0, 'Trop agressif en réunion.', 'Too aggressive for a meeting.'),
        O('No estoy de acuerdo.', 'Je ne suis pas d’accord.', 'I don’t agree.', 1, 'Clair mais abrupt ; nuance ton propos.', 'Clear but abrupt; soften it.') ] },
      { pnj: D('Pero es que el portal no es un garaje. Además, la señora Pilar casi se cae la semana pasada.', 'Mais le hall n’est pas un garage. En plus, Mme Pilar a failli tomber la semaine dernière.', 'But the hall isn’t a garage. Besides, Mrs Pilar nearly fell last week.'), options: [
        O('Tiene razón en que es un problema de seguridad. ¿Y si instaláramos un soporte en el patio interior?', 'Vous avez raison, c’est un problème de sécurité. Et si on installait un support dans la cour intérieure ?', 'You’re right that it’s a safety issue. What if we installed a rack in the inner courtyard?', 2, 'Concession + proposition avec « ¿y si + subj. imparfait? ».', 'Concession + proposal with “¿y si + imperfect subjunctive?”.'),
        O('Pilar debería mirar por dónde camina.', 'Pilar devrait regarder où elle marche.', 'Pilar should watch where she walks.', 0, 'Peu empathique ; reconnais le problème.', 'Not empathetic; acknowledge the problem.'),
        O('Yo uso la bici para ir al trabajo.', 'J’utilise le vélo pour aller au travail.', 'I use my bike to get to work.', 1, 'Argument valable, mais réponds aussi à la question de sécurité.', 'Valid point, but also address the safety issue.') ] },
      { pnj: D('Hmm… ¿Y quién pagaría ese soporte?', 'Hmm… Et qui paierait ce support ?', 'Hmm… And who would pay for this rack?'), options: [
        O('Podríamos repartir el coste entre los que tenemos bici. Yo misma me encargaría de pedir presupuestos.', 'Nous pourrions répartir le coût entre ceux qui ont un vélo. Je me chargerais moi-même de demander des devis.', 'We could split the cost among those of us with bikes. I’d take care of getting quotes myself.', 2, 'Solution concrète, conditionnel, engagement personnel.', 'Concrete solution, conditional, personal commitment.'),
        O('La comunidad, claro.', 'La copropriété, bien sûr.', 'The association, of course.', 1, 'Les autres voisins risquent de refuser : propose un partage.', 'Other neighbours may refuse: suggest sharing the cost.'),
        O('No sé, no es mi problema.', 'Je ne sais pas, ce n’est pas mon problème.', 'I don’t know, not my problem.', 0, 'C’est justement ton problème !', 'It’s exactly your problem!') ] },
      { pnj: D('Bueno, no me parece mala idea. ¿Lo votamos?', 'Bon, ça ne me semble pas une mauvaise idée. On vote ?', 'Well, it doesn’t seem a bad idea. Shall we vote?'), options: [
        O('Me parece perfecto. Gracias por escucharme, Vicente.', 'Ça me semble parfait. Merci de m’avoir écoutée, Vicente.', 'Sounds perfect. Thanks for hearing me out, Vicente.', 2, 'Conclusion cordiale : la négociation est réussie.', 'Cordial wrap-up: negotiation successful.'),
        O('Sí, votemos.', 'Oui, votons.', 'Yes, let’s vote.', 2, 'Impératif nosotros : parfait.', 'Nosotros imperative: perfect.'),
        O('He ganado.', 'J’ai gagné.', 'I won.', 1, 'Reste humble pour garder de bonnes relations.', 'Stay humble to keep good relations.') ] },
    ],
    fin: D('Aprobado por mayoría. Se instalará el soporte en el patio. Se levanta la sesión.', 'Approuvé à la majorité. Le support sera installé dans la cour. La séance est levée.', 'Approved by majority. The rack will be installed in the courtyard. Meeting adjourned.') });

  // ------------------------------------------------------------ C1
  sim({ id: 'propuesta-cdmx', niveau: 'C1', drapeau: '🇲🇽', decor: '🏛️', voix: 'es-MX', lieu: 'Ciudad de México',
    titre: T('Défendre un projet devant la mairie', 'Pitching a project to the city council'), es: 'Presentar un proyecto cultural ante la alcaldía',
    contexte: T('Ton association propose de transformer un terrain vague de la Roma en jardin communautaire avec des ateliers de lecture.', 'Your association proposes turning a vacant lot in Colonia Roma into a community garden with reading workshops.'),
    objectif: T('Argumenter avec nuance, répondre aux objections et conclure.', 'Argue with nuance, answer objections and close.'),
    pnj: { nom: 'Lic. Sánchez', emoji: '👩🏽‍💼', role: T('responsable culture de la mairie', 'council culture officer') },
    etapes: [
      { pnj: D('Tienen cinco minutos. ¿En qué consiste su propuesta?', 'Vous avez cinq minutes. En quoi consiste votre proposition ?', 'You have five minutes. What does your proposal involve?'), options: [
        O('Se trata de recuperar el predio abandonado de la calle Orizaba para convertirlo en un huerto comunitario que, a su vez, sirva de espacio de lectura para los vecinos.', 'Il s’agit de récupérer le terrain abandonné de la rue Orizaba pour le transformer en jardin potager communautaire qui serve aussi d’espace de lecture pour les habitants.', 'The idea is to reclaim the abandoned lot on Calle Orizaba and turn it into a community garden that also serves as a reading space for residents.', 2, '« Se trata de », « a su vez », relative au subjonctif : registre soutenu impeccable.', '“Se trata de”, “a su vez”, subjunctive relative: flawless formal register.'),
        O('Queremos hacer un jardín bonito.', 'Nous voulons faire un joli jardin.', 'We want to make a nice garden.', 1, 'Trop simple pour un C1 et pour convaincre.', 'Too simple for C1 and to convince.'),
        O('Ya les mandé un correo, léanlo.', 'Je vous ai déjà envoyé un courriel, lisez-le.', 'I already emailed you, read it.', 0, 'Peu respectueux : présente ton projet.', 'Disrespectful: present your project.') ] },
      { pnj: D('Suena bien, pero el presupuesto de este año ya está comprometido. ¿Por qué debería ser una prioridad?', 'Ça sonne bien, mais le budget de cette année est déjà engagé. Pourquoi devrait-ce être une priorité ?', 'Sounds nice, but this year’s budget is already committed. Why should this be a priority?'), options: [
        O('Entiendo la limitación. Ahora bien, el proyecto apenas requiere inversión pública: los vecinos aportarían la mano de obra y una fundación ya se ha comprometido a donar las semillas.', 'Je comprends la contrainte. Cela dit, le projet ne requiert presque pas d’investissement public : les habitants fourniraient la main-d’œuvre et une fondation s’est déjà engagée à donner les semences.', 'I understand the constraint. That said, the project needs almost no public money: residents would provide the labour and a foundation has already committed to donating seeds.', 2, 'Concession + « ahora bien » + arguments chiffrables.', 'Concession + “ahora bien” + concrete arguments.'),
        O('Porque es una buena idea.', 'Parce que c’est une bonne idée.', 'Because it’s a good idea.', 1, 'Argument circulaire ; réponds à l’objection budgétaire.', 'Circular; answer the budget objection.'),
        O('El presupuesto no es mi problema.', 'Le budget n’est pas mon problème.', 'The budget isn’t my problem.', 0, 'C’est l’objection principale : réponds-y.', 'It’s the main objection: address it.') ] },
      { pnj: D('¿Y qué garantías hay de que el espacio no vuelva a quedar abandonado en un año?', 'Et quelles garanties y a-t-il que l’espace ne soit pas à nouveau abandonné dans un an ?', 'And what guarantees are there that the space won’t be abandoned again in a year?'), options: [
        O('Es una inquietud legítima. Por eso proponemos un comité vecinal rotativo y un informe trimestral a la alcaldía; de no cumplirse los objetivos, el predio volvería a su gestión.', 'C’est une inquiétude légitime. C’est pourquoi nous proposons un comité de quartier tournant et un rapport trimestriel à la mairie ; si les objectifs n’étaient pas atteints, le terrain reviendrait à sa gestion.', 'A legitimate concern. That’s why we propose a rotating residents’ committee and quarterly reports to the council; should the goals not be met, the lot would return to council management.', 2, '« De no cumplirse » (condition avec de + infinitif) : très C1.', '“De no cumplirse” (condition with de + infinitive): very C1.'),
        O('Le prometo que no.', 'Je vous promets que non.', 'I promise it won’t.', 1, 'Une promesse ne suffit pas : propose un mécanisme.', 'A promise isn’t enough: propose a mechanism.'),
        O('Eso nunca pasa.', 'Ça n’arrive jamais.', 'That never happens.', 0, 'Peu crédible : le terrain est justement abandonné.', 'Not credible: the lot is abandoned right now.') ] },
      { pnj: D('Me ha convencido bastante. Mándeme el proyecto por escrito y lo presentaré en el próximo consejo.', 'Vous m’avez assez convaincue. Envoyez-moi le projet par écrit et je le présenterai au prochain conseil.', 'You’ve pretty much convinced me. Send me the project in writing and I’ll present it at the next council meeting.'), options: [
        O('Se lo agradezco enormemente. Se lo haré llegar antes del viernes, junto con las cartas de apoyo de los vecinos.', 'Je vous en suis extrêmement reconnaissante. Je vous le ferai parvenir avant vendredi, avec les lettres de soutien des habitants.', 'I’m extremely grateful. I’ll get it to you before Friday, along with residents’ letters of support.', 2, 'Clôture formelle, pronoms doubles (se lo) maîtrisés.', 'Formal close, double pronouns (se lo) mastered.'),
        O('¡Genial! Gracias.', 'Génial ! Merci.', 'Great! Thanks.', 1, 'Sympathique, mais un peu familier dans ce contexte.', 'Friendly, but a bit casual here.'),
        O('¿Y si no lo aprueban?', 'Et s’ils ne l’approuvent pas ?', 'And if they don’t approve it?', 1, 'Légitime, mais remercie d’abord.', 'Fair, but say thanks first.') ] },
    ],
    fin: D('Quedo en espera de su documentación. Ha sido un placer.', 'J’attends vos documents. Ce fut un plaisir.', 'I look forward to your documents. It’s been a pleasure.') });

  window.SIMULATIONS = S;
})();
