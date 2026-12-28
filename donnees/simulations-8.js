// =====================================================================
//  Conversations supplémentaires (8), A1 → B1. Même format que simulations.js.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const D = (es, fr, en) => ({ es, fr, en });
  const O = (es, fr, en, note, rfr, ren) => ({ es, fr, en, note, retour: T(rfr, ren) });
  const sim = (o) => window.SIMULATIONS.push(o);

  // ------------------------------------------------------------ A1
  sim({ id: 'floristeria-medellin', niveau: 'A1', drapeau: '🇨🇴', decor: '💐', voix: 'es-CO', lieu: 'Medellín',
    titre: T('Des fleurs pour maman', 'Flowers for Mum'), es: 'En la floristería',
    contexte: T('C’est l’anniversaire de ta mère. Tu entres chez un fleuriste de Medellín, la « ville de l’éternel printemps ».', 'It’s your mother’s birthday. You walk into a florist in Medellín, the “city of eternal spring”.'),
    objectif: T('Choisir des fleurs, une couleur et payer.', 'Choose some flowers and a colour, and pay.'),
    pnj: { nom: 'Doña Gloria', emoji: '👩🏽‍🌾', role: T('fleuriste', 'florist') },
    etapes: [
      { pnj: D('¡Buenas tardes! ¿En qué le puedo ayudar?', 'Bonjour ! En quoi puis-je vous aider ?', 'Good afternoon! How can I help you?'), options: [
        O('Buenas tardes. Quiero unas flores para mi mamá.', 'Bonjour. Je veux des fleurs pour ma maman.', 'Good afternoon. I want some flowers for my mum.', 2, 'Parfait.', 'Perfect.'),
        O('Hola. ¿Tiene rosas?', 'Bonjour. Vous avez des roses ?', 'Hello. Do you have roses?', 2, 'Question claire.', 'Clear question.'),
        O('Quiero un perro.', 'Je veux un chien.', 'I want a dog.', 0, 'Tu es chez un fleuriste !', 'You’re at a florist’s!') ] },
      { pnj: D('¡Qué lindo! Tengo rosas, girasoles y orquídeas. ¿Cuáles le gustan?', 'Comme c’est gentil ! J’ai des roses, des tournesols et des orchidées. Lesquelles vous plaisent ?', 'How lovely! I have roses, sunflowers and orchids. Which do you like?'), options: [
        O('Me gustan las orquídeas.', 'J’aime les orchidées.', 'I like the orchids.', 2, 'L’orchidée est la fleur nationale de Colombie !', 'The orchid is Colombia’s national flower!'),
        O('Las rosas, por favor.', 'Les roses, s’il vous plaît.', 'The roses, please.', 2, 'Très bien.', 'Very good.'),
        O('Me gusta el girasoles.', 'J’aime le tournesols.', 'I like the sunflowers (wrong).', 1, 'Pluriel : « Me gustan los girasoles ».', 'Plural: “Me gustan los girasoles”.') ] },
      { pnj: D('Muy bien. ¿De qué color? Hay rojas, blancas y amarillas.', 'Très bien. De quelle couleur ? Il y en a des rouges, des blanches et des jaunes.', 'Very good. What colour? There are red, white and yellow ones.'), options: [
        O('Blancas, por favor. A mi mamá le gusta el blanco.', 'Blanches, s’il vous plaît. Ma maman aime le blanc.', 'White, please. My mum likes white.', 2, 'Excellent.', 'Excellent.'),
        O('Rojas y amarillas.', 'Rouges et jaunes.', 'Red and yellow.', 2, 'Joli mélange.', 'Nice mix.'),
        O('Verde mesa.', 'Vert table.', 'Green table.', 0, 'Choisis parmi les couleurs proposées.', 'Choose one of the colours offered.') ] },
      { pnj: D('Aquí tiene. Son cuarenta mil pesos.', 'Voilà. Ça fait quarante mille pesos.', 'Here you are. That’s forty thousand pesos.'), options: [
        O('Aquí tiene. ¡Muchas gracias!', 'Voilà. Merci beaucoup !', 'Here you go. Thank you very much!', 2, 'Parfait.', 'Perfect.'),
        O('¿Puedo pagar con tarjeta?', 'Je peux payer par carte ?', 'Can I pay by card?', 2, 'Question utile.', 'Useful question.'),
        O('¿Cuatro pesos?', 'Quatre pesos ?', 'Four pesos?', 1, 'Non : « cuarenta mil » = 40 000.', 'No: “cuarenta mil” = 40,000.') ] },
    ],
    fin: D('¡Con mucho gusto! Feliz cumpleaños para su mamá.', 'Avec plaisir ! Bon anniversaire à votre maman.', 'My pleasure! Happy birthday to your mum.') });

  sim({ id: 'cafeteria-habana', niveau: 'A1', drapeau: '🇨🇺', decor: '☕', voix: 'es-CU', lieu: 'La Habana',
    titre: T('Petit-déjeuner à La Havane', 'Breakfast in Havana'), es: 'Desayuno en una cafetería',
    contexte: T('Tu entres dans une petite cafétéria de La Havane pour prendre ton petit-déjeuner.', 'You walk into a little café in Havana for breakfast.'),
    objectif: T('Commander une boisson et quelque chose à manger, puis demander l’addition.', 'Order a drink and something to eat, then ask for the bill.'),
    pnj: { nom: 'Yaneisy', emoji: '👩🏾', role: T('serveuse', 'waitress') },
    etapes: [
      { pnj: D('¡Buenos días, mi amor! ¿Qué te traigo?', 'Bonjour, mon chou ! Qu’est-ce que je t’apporte ?', 'Good morning, love! What can I bring you?'), options: [
        O('Buenos días. Un café con leche, por favor.', 'Bonjour. Un café au lait, s’il vous plaît.', 'Good morning. A white coffee, please.', 2, 'Parfait.', 'Perfect.'),
        O('Buenos días. ¿Qué hay para desayunar?', 'Bonjour. Qu’est-ce qu’il y a pour le petit-déjeuner ?', 'Good morning. What is there for breakfast?', 2, 'Bonne question.', 'Good question.'),
        O('Buenas noches, un mojito.', 'Bonsoir, un mojito.', 'Good evening, a mojito.', 0, 'C’est le matin, et c’est le petit-déjeuner !', 'It’s morning, and it’s breakfast!') ] },
      { pnj: D('Tenemos pan con mantequilla, tortilla y fruta: mango y papaya.', 'Nous avons du pain beurré, de l’omelette et des fruits : mangue et papaye.', 'We have bread and butter, omelette and fruit: mango and papaya.'), options: [
        O('Una tortilla y fruta, por favor.', 'Une omelette et des fruits, s’il vous plaît.', 'An omelette and fruit, please.', 2, 'Très bien.', 'Very good.'),
        O('Pan con mantequilla y un poco de mango.', 'Du pain beurré et un peu de mangue.', 'Bread and butter and a bit of mango.', 2, 'Délicieux.', 'Delicious.'),
        O('Yo soy papaya.', 'Je suis papaye.', 'I am papaya.', 0, 'Dis plutôt « Quiero papaya ».', 'Say “Quiero papaya” instead.') ] },
      { pnj: D('Aquí tienes. ¿Quieres azúcar para el café?', 'Voilà. Tu veux du sucre pour le café ?', 'Here you go. Do you want sugar in your coffee?'), options: [
        O('Sí, un poco, gracias.', 'Oui, un peu, merci.', 'Yes, a little, thanks.', 2, 'Parfait.', 'Perfect.'),
        O('No, gracias. Sin azúcar.', 'Non, merci. Sans sucre.', 'No, thanks. No sugar.', 2, 'Très bien.', 'Very good.'),
        O('Sí, el azúcar es grande.', 'Oui, le sucre est grand.', 'Yes, the sugar is big.', 1, 'Réponds simplement « Sí, gracias ».', 'Just answer “Sí, gracias”.') ] },
      { pnj: D('¿Todo bien? ¿Algo más?', 'Tout va bien ? Autre chose ?', 'Everything OK? Anything else?'), options: [
        O('Todo muy rico. La cuenta, por favor.', 'Tout est délicieux. L’addition, s’il vous plaît.', 'It’s all delicious. The bill, please.', 2, 'Parfait pour finir.', 'Perfect way to finish.'),
        O('No, gracias. ¿Cuánto es?', 'Non, merci. C’est combien ?', 'No, thanks. How much is it?', 2, 'Très bien.', 'Very good.'),
        O('Sí, la cuenta es azul.', 'Oui, l’addition est bleue.', 'Yes, the bill is blue.', 0, 'Ça n’a pas de sens.', 'That makes no sense.') ] },
    ],
    fin: D('¡Gracias a ti! Vuelve mañana, que aquí te esperamos.', 'Merci à toi ! Reviens demain, on t’attend.', 'Thank you! Come back tomorrow, we’ll be waiting.') });

  sim({ id: 'escuela-xela', niveau: 'A1', drapeau: '🇬🇹', decor: '🏫', voix: 'es-GT', lieu: 'Quetzaltenango',
    titre: T('Premier jour à l’école de langues', 'First day at language school'), es: 'Primer día en la escuela',
    contexte: T('Tu commences un cours d’espagnol à Quetzaltenango (Xela). La directrice t’accueille.', 'You’re starting a Spanish course in Quetzaltenango (Xela). The director welcomes you.'),
    objectif: T('Te présenter, dire d’où tu viens et demander l’horaire.', 'Introduce yourself, say where you’re from and ask about the timetable.'),
    pnj: { nom: 'Profesora Lucía', emoji: '👩🏽‍🏫', role: T('directrice de l’école', 'school director') },
    etapes: [
      { pnj: D('¡Bienvenido a la escuela! ¿Cómo te llamas?', 'Bienvenue à l’école ! Comment tu t’appelles ?', 'Welcome to the school! What’s your name?'), options: [
        O('Me llamo Sam. Mucho gusto.', 'Je m’appelle Sam. Enchanté.', 'My name is Sam. Nice to meet you.', 2, 'Parfait.', 'Perfect.'),
        O('Hola, soy Emma. Encantada.', 'Bonjour, je suis Emma. Enchantée.', 'Hi, I’m Emma. Pleased to meet you.', 2, 'Très bien.', 'Very good.'),
        O('Tengo veinte.', 'J’ai vingt.', 'I have twenty.', 0, 'Elle demande ton prénom.', 'She’s asking your name.') ] },
      { pnj: D('Mucho gusto. ¿De dónde eres?', 'Enchantée. D’où viens-tu ?', 'Nice to meet you. Where are you from?'), options: [
        O('Soy de Francia, de Lyon.', 'Je suis de France, de Lyon.', 'I’m from France, from Lyon.', 2, 'Parfait.', 'Perfect.'),
        O('Soy canadiense. Vivo en Montreal.', 'Je suis canadien. J’habite à Montréal.', 'I’m Canadian. I live in Montreal.', 2, 'Très bien.', 'Very good.'),
        O('Estoy de Francia.', 'Je suis (estar) de France.', 'I am (estar) from France.', 1, 'Pour l’origine, on utilise « ser » : « Soy de Francia ».', 'For origin use “ser”: “Soy de Francia”.') ] },
      { pnj: D('¡Qué bien! ¿Hablas un poco de español?', 'Super ! Tu parles un peu espagnol ?', 'Great! Do you speak a little Spanish?'), options: [
        O('Sí, un poco. Quiero aprender más.', 'Oui, un peu. Je veux apprendre davantage.', 'Yes, a little. I want to learn more.', 2, 'Parfait.', 'Perfect.'),
        O('Hablo muy poco, pero estudio mucho.', 'Je parle très peu, mais j’étudie beaucoup.', 'I speak very little, but I study a lot.', 2, 'Très bonne attitude.', 'Great attitude.'),
        O('No, hablo español muy mucho.', 'Non, je parle espagnol très beaucoup.', 'No, I speak Spanish very much (wrong).', 0, '« muy mucho » n’existe pas, et la réponse se contredit.', '“muy mucho” doesn’t exist, and the answer contradicts itself.') ] },
      { pnj: D('Perfecto. Las clases son de lunes a viernes. ¿Tienes alguna pregunta?', 'Parfait. Les cours ont lieu du lundi au vendredi. Tu as une question ?', 'Perfect. Classes are Monday to Friday. Any questions?'), options: [
        O('Sí. ¿A qué hora empieza la clase?', 'Oui. À quelle heure commence le cours ?', 'Yes. What time does the class start?', 2, 'Question essentielle.', 'Essential question.'),
        O('¿Dónde está mi aula?', 'Où est ma salle de classe ?', 'Where is my classroom?', 2, 'Très utile.', 'Very useful.'),
        O('¿Cómo te llamas?', 'Comment tu t’appelles ?', 'What’s your name?', 1, 'Elle s’est déjà présentée : demande plutôt l’horaire.', 'She already introduced herself: ask about the timetable instead.') ] },
    ],
    fin: D('Las clases empiezan a las ocho, en el aula tres. ¡Bienvenido a Xela!', 'Les cours commencent à huit heures, dans la salle trois. Bienvenue à Xela !', 'Classes start at eight, in room three. Welcome to Xela!') });

  sim({ id: 'kiosco-asuncion', niveau: 'A1', drapeau: '🇵🇾', decor: '🏪', voix: 'es-PY', lieu: 'Asunción',
    titre: T('Au kiosque', 'At the kiosk'), es: 'En el kiosco de la esquina',
    contexte: T('Il fait très chaud à Asunción. Tu t’arrêtes à un kiosque pour acheter à boire.', 'It’s very hot in Asunción. You stop at a kiosk to buy a drink.'),
    objectif: T('Acheter de l’eau et un snack, et demander le chemin de la place.', 'Buy water and a snack, and ask the way to the square.'),
    pnj: { nom: 'Don Ramón', emoji: '👴🏽', role: T('marchand', 'shopkeeper') },
    etapes: [
      { pnj: D('¡Buenas! ¡Qué calor hace hoy! ¿Qué vas a llevar?', 'Bonjour ! Qu’il fait chaud aujourd’hui ! Qu’est-ce que tu prends ?', 'Hi there! It’s so hot today! What will you have?'), options: [
        O('¡Sí, mucho calor! Una botella de agua fría, por favor.', 'Oui, très chaud ! Une bouteille d’eau fraîche, s’il vous plaît.', 'Yes, very hot! A bottle of cold water, please.', 2, 'Parfait.', 'Perfect.'),
        O('Buenas. ¿Tiene agua?', 'Bonjour. Vous avez de l’eau ?', 'Hi. Do you have water?', 2, 'Très bien.', 'Very good.'),
        O('Tengo frío.', 'J’ai froid.', 'I’m cold.', 0, 'Il fait très chaud !', 'It’s very hot!') ] },
      { pnj: D('Acá tenés. ¿Algo para comer? Tengo chipa, recién hecha.', 'Voilà. Quelque chose à manger ? J’ai de la chipa, toute fraîche.', 'Here you go. Something to eat? I’ve got chipa, freshly made.'), options: [
        O('¿Qué es la chipa?', 'Qu’est-ce que la chipa ?', 'What’s chipa?', 2, 'Bonne curiosité.', 'Good curiosity.'),
        O('Sí, una chipa, por favor.', 'Oui, une chipa, s’il vous plaît.', 'Yes, one chipa, please.', 2, 'Bon choix : un petit pain au fromage typique.', 'Good choice: a typical cheese bread.'),
        O('No como agua.', 'Je ne mange pas d’eau.', 'I don’t eat water.', 0, 'Il te propose de la chipa, pas de l’eau.', 'He’s offering chipa, not water.') ] },
      { pnj: D('Es un pancito de queso, muy típico de Paraguay. Son diez mil guaraníes en total.', 'C’est un petit pain au fromage, très typique du Paraguay. Ça fait dix mille guaranis en tout.', 'It’s a little cheese bread, very typical of Paraguay. That’s ten thousand guaraníes in total.'), options: [
        O('Aquí tiene. Gracias.', 'Voilà. Merci.', 'Here you are. Thanks.', 2, 'Parfait.', 'Perfect.'),
        O('Perfecto, aquí tiene diez mil.', 'Parfait, voici dix mille.', 'Great, here’s ten thousand.', 2, 'Très bien.', 'Very good.'),
        O('¿Diez guaraníes?', 'Dix guaranis ?', 'Ten guaraníes?', 1, 'Non : « diez mil » = 10 000.', 'No: “diez mil” = 10,000.') ] },
      { pnj: D('Gracias a vos. ¿Necesitás algo más?', 'Merci à toi. Tu as besoin d’autre chose ?', 'Thank you. Do you need anything else?'), options: [
        O('Sí. ¿Dónde está la plaza de los Héroes?', 'Oui. Où est la place des Héros ?', 'Yes. Where is the Plaza de los Héroes?', 2, 'Question bien formulée.', 'Well-phrased question.'),
        O('¿La plaza está cerca?', 'La place est près d’ici ?', 'Is the square close?', 2, 'Très bien.', 'Very good.'),
        O('¿Dónde es la plaza?', 'Où est (ser) la place ?', 'Where is (ser) the square?', 1, 'Pour situer, on dit « ¿Dónde está…? ».', 'To locate, say “¿Dónde está…?”.') ] },
    ],
    fin: D('Está a dos cuadras, todo recto. ¡Que te vaya bien!', 'C’est à deux rues, tout droit. Bonne journée !', 'It’s two blocks away, straight ahead. Take care!') });

  // ------------------------------------------------------------ A2
  sim({ id: 'dentista-caracas', niveau: 'A2', drapeau: '🇻🇪', decor: '🦷', voix: 'es-VE', lieu: 'Caracas',
    titre: T('Rendez-vous chez le dentiste', 'Booking the dentist'), es: 'Pedir cita en el dentista',
    contexte: T('Depuis hier, tu as mal à une dent. Tu appelles un cabinet dentaire de Caracas.', 'Since yesterday you’ve had toothache. You call a dental practice in Caracas.'),
    objectif: T('Expliquer le problème et obtenir un rendez-vous rapidement.', 'Explain the problem and get an appointment quickly.'),
    pnj: { nom: 'Mariela', emoji: '👩🏻‍💼', role: T('réceptionniste', 'receptionist') },
    etapes: [
      { pnj: D('Clínica Dental Sonrisa, buenos días. ¿En qué la puedo ayudar?', 'Clinique dentaire Sourire, bonjour. En quoi puis-je vous aider ?', 'Sonrisa Dental Clinic, good morning. How can I help you?'), options: [
        O('Buenos días. Me duele mucho una muela desde ayer.', 'Bonjour. J’ai très mal à une molaire depuis hier.', 'Good morning. I’ve had bad toothache in a molar since yesterday.', 2, 'Clair et précis.', 'Clear and precise.'),
        O('Buenos días. Quería pedir una cita, es urgente.', 'Bonjour. Je voulais prendre rendez-vous, c’est urgent.', 'Good morning. I’d like an appointment, it’s urgent.', 2, 'Très bien, poli et direct.', 'Very good, polite and direct.'),
        O('Me gusta el dentista.', 'J’aime le dentiste.', 'I like the dentist.', 0, 'Explique ton problème.', 'Explain your problem.') ] },
      { pnj: D('Lo siento. ¿Desde cuándo le duele? ¿Tiene fiebre o la cara hinchada?', 'Je suis désolée. Depuis quand avez-vous mal ? Avez-vous de la fièvre ou le visage gonflé ?', 'I’m sorry. How long has it hurt? Do you have a fever or a swollen face?'), options: [
        O('Desde ayer por la noche. No tengo fiebre, pero está un poco hinchada.', 'Depuis hier soir. Je n’ai pas de fièvre, mais c’est un peu gonflé.', 'Since last night. No fever, but it’s a bit swollen.', 2, 'Réponse complète.', 'Complete answer.'),
        O('Me empezó a doler ayer, cuando comí algo frío.', 'Ça a commencé à me faire mal hier, quand j’ai mangé quelque chose de froid.', 'It started hurting yesterday when I ate something cold.', 2, 'Bon usage du passé.', 'Good use of the past.'),
        O('Me duele desde mañana.', 'J’ai mal depuis demain.', 'It’s hurt since tomorrow.', 0, '« Mañana » est dans le futur ! Dis « desde ayer ».', '“Mañana” is in the future! Say “desde ayer”.') ] },
      { pnj: D('Tenemos un hueco mañana a las diez o el jueves a las cuatro.', 'Nous avons une place demain à dix heures ou jeudi à seize heures.', 'We have a slot tomorrow at ten or on Thursday at four.'), options: [
        O('Mañana a las diez, por favor. No puedo esperar.', 'Demain à dix heures, s’il vous plaît. Je ne peux pas attendre.', 'Tomorrow at ten, please. I can’t wait.', 2, 'Logique, vu la douleur.', 'Makes sense given the pain.'),
        O('¿No hay nada hoy? Me duele mucho.', 'Il n’y a rien aujourd’hui ? J’ai très mal.', 'Is there nothing today? It really hurts.', 2, 'Tu insistes poliment : bien.', 'You insist politely: good.'),
        O('El jueves que viene del año pasado.', 'Le jeudi prochain de l’année dernière.', 'Next Thursday of last year.', 0, 'Ça n’a pas de sens.', 'That makes no sense.') ] },
      { pnj: D('Perfecto. ¿Me da su nombre y un número de teléfono?', 'Parfait. Vous me donnez votre nom et un numéro de téléphone ?', 'Perfect. Can I have your name and a phone number?'), options: [
        O('Claro. Me llamo Julia Martin, y mi número es el 0412 555 1234.', 'Bien sûr. Je m’appelle Julia Martin, et mon numéro est le 0412 555 1234.', 'Sure. I’m Julia Martin and my number is 0412 555 1234.', 2, 'Parfait.', 'Perfect.'),
        O('Sí, mi nombre es Pablo Durand. ¿Le deletreo el apellido?', 'Oui, je m’appelle Pablo Durand. Je vous épelle le nom ?', 'Yes, my name is Pablo Durand. Shall I spell the surname?', 2, 'Très prévenant.', 'Very thoughtful.'),
        O('No tengo nombre.', 'Je n’ai pas de nom.', 'I don’t have a name.', 0, 'Donne ton nom pour confirmer.', 'Give your name to confirm.') ] },
    ],
    fin: D('Listo, queda anotado. Mientras tanto, puede tomar un analgésico. ¡Que se mejore!', 'C’est noté. En attendant, vous pouvez prendre un antidouleur. Bon rétablissement !', 'All set, it’s booked. Meanwhile you can take a painkiller. Get well soon!') });

  sim({ id: 'checkin-santiago', niveau: 'A2', drapeau: '🇨🇱', decor: '✈️', voix: 'es-CL', lieu: 'Santiago de Chile',
    titre: T('L’enregistrement à l’aéroport', 'Airport check-in'), es: 'En el mostrador de facturación',
    contexte: T('Tu prends l’avion à Santiago pour Punta Arenas, en Patagonie. Tu arrives au comptoir d’enregistrement.', 'You’re flying from Santiago to Punta Arenas, in Patagonia. You reach the check-in desk.'),
    objectif: T('Enregistrer ta valise, choisir ta place et demander la porte d’embarquement.', 'Check in your suitcase, choose your seat and ask for the gate.'),
    pnj: { nom: 'Rodrigo', emoji: '👨🏻‍✈️', role: T('agent de la compagnie', 'airline agent') },
    etapes: [
      { pnj: D('Buenas tardes. Su pasaporte y su reserva, por favor.', 'Bonjour. Votre passeport et votre réservation, s’il vous plaît.', 'Good afternoon. Your passport and booking, please.'), options: [
        O('Aquí tiene. Voy a Punta Arenas.', 'Voilà. Je vais à Punta Arenas.', 'Here you are. I’m going to Punta Arenas.', 2, 'Parfait.', 'Perfect.'),
        O('Buenas tardes. Tome, tengo la reserva en el móvil.', 'Bonjour. Tenez, j’ai la réservation sur mon portable.', 'Good afternoon. Here, I have the booking on my phone.', 2, 'Très bien.', 'Very good.'),
        O('No, gracias.', 'Non, merci.', 'No, thanks.', 0, 'Tu dois donner ton passeport.', 'You need to hand over your passport.') ] },
      { pnj: D('Gracias. ¿Va a facturar alguna maleta?', 'Merci. Vous allez enregistrer une valise ?', 'Thanks. Are you checking a suitcase?'), options: [
        O('Sí, esta maleta. La de mano la llevo conmigo.', 'Oui, cette valise. Le bagage à main, je le garde avec moi.', 'Yes, this suitcase. I’ll keep my hand luggage with me.', 2, 'Précis.', 'Precise.'),
        O('Sí, una. ¿Cuántos kilos puedo llevar?', 'Oui, une. Combien de kilos je peux emporter ?', 'Yes, one. How many kilos can I take?', 2, 'Question utile.', 'Useful question.'),
        O('Sí, facturo la comida.', 'Oui, j’enregistre la nourriture.', 'Yes, I’m checking the food.', 0, 'On enregistre une valise, pas la nourriture.', 'You check a suitcase, not food.') ] },
      { pnj: D('Pesa veintidós kilos, está bien. ¿Prefiere ventana o pasillo?', 'Elle pèse vingt-deux kilos, c’est bon. Vous préférez hublot ou couloir ?', 'It weighs twenty-two kilos, that’s fine. Window or aisle?'), options: [
        O('Ventana, por favor. Quiero ver las montañas.', 'Hublot, s’il vous plaît. Je veux voir les montagnes.', 'Window, please. I want to see the mountains.', 2, 'Bon choix : la vue sur les Andes est magnifique.', 'Good choice: the view of the Andes is stunning.'),
        O('Pasillo, por favor. Es más cómodo para mí.', 'Couloir, s’il vous plaît. C’est plus pratique pour moi.', 'Aisle, please. It’s more comfortable for me.', 2, 'Très bien.', 'Very good.'),
        O('Prefiero la cocina.', 'Je préfère la cuisine.', 'I prefer the kitchen.', 0, 'Choisis entre hublot et couloir.', 'Choose between window and aisle.') ] },
      { pnj: D('Listo. Aquí tiene su tarjeta de embarque. Asiento 14A.', 'C’est fait. Voici votre carte d’embarquement. Siège 14A.', 'Done. Here’s your boarding pass. Seat 14A.'), options: [
        O('Gracias. ¿Cuál es la puerta de embarque?', 'Merci. Quelle est la porte d’embarquement ?', 'Thanks. Which gate is it?', 2, 'Question essentielle.', 'Essential question.'),
        O('Perfecto. ¿A qué hora empieza el embarque?', 'Parfait. À quelle heure commence l’embarquement ?', 'Perfect. What time does boarding start?', 2, 'Très utile.', 'Very useful.'),
        O('¿Dónde es el avión?', 'Où est (ser) l’avion ?', 'Where is (ser) the plane?', 1, 'On dit « ¿Dónde está…? », et demande plutôt la porte.', 'Say “¿Dónde está…?”, and ask for the gate instead.') ] },
    ],
    fin: D('Puerta 18. El embarque empieza a las cinco y media. ¡Buen viaje!', 'Porte 18. L’embarquement commence à dix-sept heures trente. Bon voyage !', 'Gate 18. Boarding starts at half past five. Have a good flight!') });

  sim({ id: 'ferreteria-rosario', niveau: 'A2', drapeau: '🇦🇷', decor: '🔧', voix: 'es-AR', lieu: 'Rosario',
    titre: T('Un robinet qui fuit', 'A leaking tap'), es: 'En la ferretería',
    contexte: T('Le robinet de ta cuisine fuit. Tu vas à la quincaillerie du quartier, à Rosario.', 'Your kitchen tap is leaking. You go to the local hardware shop in Rosario.'),
    objectif: T('Expliquer le problème, acheter ce qu’il faut et demander comment faire.', 'Explain the problem, buy what you need and ask how to fix it.'),
    pnj: { nom: 'Don Héctor', emoji: '👨🏼‍🔧', role: T('quincaillier', 'hardware seller') },
    etapes: [
      { pnj: D('¡Buenas! ¿Qué andás buscando?', 'Salut ! Qu’est-ce que tu cherches ?', 'Hi there! What are you looking for?'), options: [
        O('Buenas. La canilla de mi cocina pierde agua.', 'Bonjour. Le robinet de ma cuisine fuit.', 'Hi. My kitchen tap is leaking.', 2, 'Bravo : « canilla » est le mot argentin pour robinet.', 'Well done: “canilla” is the Argentine word for tap.'),
        O('Hola. Tengo un problema con el grifo de la cocina.', 'Bonjour. J’ai un problème avec le robinet de la cuisine.', 'Hello. I have a problem with the kitchen tap.', 2, 'Très bien (en Argentine on dit plutôt « canilla »).', 'Very good (in Argentina they say “canilla”).'),
        O('Busco un helado.', 'Je cherche une glace.', 'I’m looking for an ice cream.', 0, 'Tu es dans une quincaillerie !', 'You’re in a hardware shop!') ] },
      { pnj: D('Ah, seguro es el cuerito, la goma de adentro. ¿Desde cuándo gotea?', 'Ah, c’est sûrement le joint, le caoutchouc à l’intérieur. Depuis quand ça goutte ?', 'Ah, it’s probably the washer, the rubber inside. How long has it been dripping?'), options: [
        O('Empezó la semana pasada y cada día gotea más.', 'Ça a commencé la semaine dernière et chaque jour ça goutte davantage.', 'It started last week and drips more every day.', 2, 'Très bonne description.', 'Very good description.'),
        O('Desde hace tres días, sobre todo por la noche.', 'Depuis trois jours, surtout la nuit.', 'For three days, especially at night.', 2, 'Précis.', 'Precise.'),
        O('Gotea desde el año que viene.', 'Ça goutte depuis l’année prochaine.', 'It’s dripped since next year.', 0, 'Incohérent : utilise le passé.', 'Inconsistent: use the past.') ] },
      { pnj: D('Bueno, te doy dos cueritos y una llave inglesa chica. ¿Tenés herramientas en casa?', 'Bon, je te donne deux joints et une petite clé à molette. Tu as des outils chez toi ?', 'OK, I’ll give you two washers and a small adjustable spanner. Do you have tools at home?'), options: [
        O('Tengo un destornillador, pero no tengo llave inglesa.', 'J’ai un tournevis, mais pas de clé à molette.', 'I have a screwdriver, but no spanner.', 2, 'Clair.', 'Clear.'),
        O('No, nada. Es la primera vez que hago esto.', 'Non, rien. C’est la première fois que je fais ça.', 'No, nothing. It’s the first time I’ve done this.', 2, 'Honnête : il va t’expliquer.', 'Honest: he’ll explain.'),
        O('Sí, tengo un martillo para la canilla.', 'Oui, j’ai un marteau pour le robinet.', 'Yes, I have a hammer for the tap.', 1, 'Un marteau n’est pas l’outil idéal ici !', 'A hammer isn’t the right tool here!') ] },
      { pnj: D('Primero cerrá la llave de paso del agua. Después desarmás la canilla y cambiás el cuerito.', 'D’abord, ferme le robinet d’arrivée d’eau. Ensuite, tu démontes le robinet et tu changes le joint.', 'First turn off the water at the stopcock. Then take the tap apart and change the washer.'), options: [
        O('Entendido. Primero cierro el agua y después cambio la goma. ¿Cuánto es?', 'Compris. D’abord je coupe l’eau, puis je change le caoutchouc. C’est combien ?', 'Got it. First I turn off the water, then I change the rubber. How much is it?', 2, 'Tu reformules et tu paies : parfait.', 'You recap and pay: perfect.'),
        O('Muchas gracias por la explicación. ¿Y si no funciona?', 'Merci beaucoup pour l’explication. Et si ça ne marche pas ?', 'Thanks a lot for explaining. And if it doesn’t work?', 2, 'Bonne question.', 'Good question.'),
        O('¿Cierro la canilla con el martillo?', 'Je ferme le robinet avec le marteau ?', 'Do I close the tap with the hammer?', 0, 'Non, il faut couper l’arrivée d’eau.', 'No, you need to turn off the water supply.') ] },
    ],
    fin: D('Son tres mil pesos. Y si no te sale, volvé y te ayudo. ¡Suerte!', 'Ça fait trois mille pesos. Et si tu n’y arrives pas, reviens et je t’aide. Bonne chance !', 'That’s three thousand pesos. And if you can’t manage, come back and I’ll help. Good luck!') });

  sim({ id: 'receta-puebla', niveau: 'A2', drapeau: '🇲🇽', decor: '🍫', voix: 'es-MX', lieu: 'Puebla',
    titre: T('La recette de la grand-mère', 'Grandma’s recipe'), es: 'Cocinando mole con la abuela',
    contexte: T('Tu es invité chez une famille de Puebla. La grand-mère te propose de l’aider à préparer le mole.', 'You’re a guest of a family in Puebla. The grandmother invites you to help her make mole.'),
    objectif: T('Poser des questions sur la recette et raconter ce que tu cuisines chez toi.', 'Ask about the recipe and talk about what you cook at home.'),
    pnj: { nom: 'Doña Carmen', emoji: '👵🏽', role: T('grand-mère de la famille', 'family grandmother') },
    etapes: [
      { pnj: D('Ven, mijo, ayúdame. Hoy vamos a hacer mole poblano. ¿Lo has probado alguna vez?', 'Viens, mon petit, aide-moi. Aujourd’hui, on va faire du mole poblano. Tu en as déjà goûté ?', 'Come, dear, help me. Today we’re making mole poblano. Have you ever tried it?'), options: [
        O('Sí, lo probé ayer en un restaurante y me encantó.', 'Oui, j’en ai goûté hier dans un restaurant et j’ai adoré.', 'Yes, I tried it yesterday at a restaurant and loved it.', 2, 'Bon usage du passé simple.', 'Good use of the preterite.'),
        O('No, nunca. ¿Qué lleva?', 'Non, jamais. Qu’est-ce qu’il y a dedans ?', 'No, never. What goes in it?', 2, 'Bonne question.', 'Good question.'),
        O('Sí, mañana lo probé.', 'Oui, je l’ai goûté demain.', 'Yes, I tried it tomorrow.', 0, 'Incohérent : « mañana » avec un passé.', 'Inconsistent: “mañana” with a past tense.') ] },
      { pnj: D('Lleva chiles, chocolate, especias, pan, cacahuates… ¡más de veinte ingredientes!', 'Il y a des piments, du chocolat, des épices, du pain, des cacahuètes… plus de vingt ingrédients !', 'It has chillies, chocolate, spices, bread, peanuts… more than twenty ingredients!'), options: [
        O('¿Chocolate con chile? ¡Qué interesante! ¿Es picante?', 'Du chocolat avec du piment ? Comme c’est intéressant ! C’est épicé ?', 'Chocolate with chilli? How interesting! Is it spicy?', 2, 'Belle réaction.', 'Nice reaction.'),
        O('¡Cuántos ingredientes! ¿Quién le enseñó la receta?', 'Que d’ingrédients ! Qui vous a appris la recette ?', 'So many ingredients! Who taught you the recipe?', 2, 'Très bonne question.', 'Very good question.'),
        O('Yo no como ingredientes.', 'Je ne mange pas d’ingrédients.', 'I don’t eat ingredients.', 0, 'Ça n’a pas de sens.', 'That makes no sense.') ] },
      { pnj: D('Me la enseñó mi mamá cuando yo era niña. Cocinábamos juntas todos los domingos. ¿Y tú? ¿Qué cocinas en tu país?', 'C’est ma maman qui me l’a apprise quand j’étais petite. On cuisinait ensemble tous les dimanches. Et toi ? Qu’est-ce que tu cuisines dans ton pays ?', 'My mother taught me when I was a girl. We cooked together every Sunday. And you? What do you cook in your country?'), options: [
        O('Mi abuela hacía una sopa de verduras muy rica. Ahora la hago yo.', 'Ma grand-mère faisait une très bonne soupe de légumes. Maintenant, c’est moi qui la fais.', 'My grandmother used to make a delicious vegetable soup. Now I make it.', 2, 'Excellent usage de l’imparfait.', 'Excellent use of the imperfect.'),
        O('Cocino muchas crepes. Es un plato típico de mi región.', 'Je cuisine beaucoup de crêpes. C’est un plat typique de ma région.', 'I cook lots of crêpes. It’s a typical dish from my region.', 2, 'Très bien.', 'Very good.'),
        O('Cuando era niño cociné todos los días.', 'Quand j’étais enfant, j’ai cuisiné tous les jours.', 'When I was a child, I cooked (preterite) every day.', 1, 'Habitude au passé : « cocinaba » (imparfait).', 'Past habit: “cocinaba” (imperfect).') ] },
      { pnj: D('¡Qué bonito! Ahora mueve la salsa despacito para que no se pegue.', 'Comme c’est joli ! Maintenant, remue la sauce doucement pour qu’elle n’attache pas.', 'How lovely! Now stir the sauce slowly so it doesn’t stick.'), options: [
        O('Así, ¿despacito? Huele delicioso.', 'Comme ça, doucement ? Ça sent délicieusement bon.', 'Like this, slowly? It smells delicious.', 2, 'Parfait.', 'Perfect.'),
        O('Claro. ¿Cuánto tiempo tiene que cocinarse?', 'Bien sûr. Combien de temps ça doit cuire ?', 'Sure. How long does it need to cook?', 2, 'Question pratique.', 'Practical question.'),
        O('No, prefiero dormir.', 'Non, je préfère dormir.', 'No, I’d rather sleep.', 0, 'Pas très poli envers la grand-mère !', 'Not very polite to Grandma!') ] },
    ],
    fin: D('Muy bien, mijo. Una hora más y comemos. ¡Ya eres parte de la familia!', 'Très bien, mon petit. Encore une heure et on mange. Tu fais déjà partie de la famille !', 'Very good, dear. One more hour and we eat. You’re already part of the family!') });

  // ------------------------------------------------------------ B1
  sim({ id: 'urgencias-valencia', niveau: 'B1', drapeau: '🇪🇸', decor: '🚑', voix: 'es-ES', lieu: 'Valencia',
    titre: T('Aux urgences', 'At A&E'), es: 'En urgencias',
    contexte: T('Tu t’es tordu la cheville en courant sur la plage de la Malvarrosa. Tu arrives aux urgences d’un hôpital de Valence.', 'You twisted your ankle running on Malvarrosa beach. You arrive at A&E in a Valencia hospital.'),
    objectif: T('Expliquer ce qui s’est passé, décrire la douleur et comprendre le traitement.', 'Explain what happened, describe the pain and understand the treatment.'),
    pnj: { nom: 'Doctora Ferrer', emoji: '👩🏻‍⚕️', role: T('médecin urgentiste', 'A&E doctor') },
    etapes: [
      { pnj: D('Buenas tardes. Cuénteme, ¿qué le ha pasado?', 'Bonjour. Racontez-moi, que vous est-il arrivé ?', 'Good afternoon. Tell me, what happened?'), options: [
        O('Estaba corriendo por la playa y me torcí el tobillo con una piedra.', 'Je courais sur la plage et je me suis tordu la cheville sur une pierre.', 'I was running on the beach and twisted my ankle on a stone.', 2, 'Parfait contraste imparfait / passé simple.', 'Perfect imperfect / preterite contrast.'),
        O('Me he caído hace una hora y no puedo apoyar el pie.', 'Je suis tombé il y a une heure et je ne peux pas poser le pied.', 'I fell an hour ago and can’t put weight on my foot.', 2, 'Clair et utile.', 'Clear and useful.'),
        O('Me duele el tobillo mañana.', 'J’ai mal à la cheville demain.', 'My ankle hurts tomorrow.', 0, 'Incohérent : raconte ce qui s’est passé.', 'Inconsistent: say what happened.') ] },
      { pnj: D('Vamos a ver… ¿Le duele si le toco aquí? ¿Es un dolor fuerte o más bien leve?', 'Voyons voir… Ça vous fait mal si je touche ici ? C’est une douleur forte ou plutôt légère ?', 'Let’s see… Does it hurt if I touch here? Is the pain strong or quite mild?'), options: [
        O('¡Ay, sí! Ahí me duele mucho. Es un dolor agudo.', 'Aïe, oui ! Là, j’ai très mal. C’est une douleur aiguë.', 'Ouch, yes! It really hurts there. It’s a sharp pain.', 2, 'Précis.', 'Precise.'),
        O('Un poco. Me duele más cuando intento mover el pie.', 'Un peu. J’ai plus mal quand j’essaie de bouger le pied.', 'A little. It hurts more when I try to move my foot.', 2, 'Très bonne description.', 'Very good description.'),
        O('No me duele nada, pero no puedo andar porque me duele.', 'Je n’ai pas mal du tout, mais je ne peux pas marcher parce que j’ai mal.', 'It doesn’t hurt at all, but I can’t walk because it hurts.', 0, 'Contradictoire.', 'Contradictory.') ] },
      { pnj: D('Vamos a hacerle una radiografía para descartar una fractura. ¿Es usted alérgico a algún medicamento?', 'Nous allons vous faire une radio pour écarter une fracture. Êtes-vous allergique à un médicament ?', 'We’ll do an X-ray to rule out a fracture. Are you allergic to any medication?'), options: [
        O('Que yo sepa, no. Pero soy alérgico al polen.', 'Pas à ma connaissance. Mais je suis allergique au pollen.', 'Not that I know of. But I’m allergic to pollen.', 2, 'Excellent : « que yo sepa ».', 'Excellent: “que yo sepa”.'),
        O('Sí, a la penicilina. Es importante que lo sepa.', 'Oui, à la pénicilline. Il est important que vous le sachiez.', 'Yes, to penicillin. It’s important that you know.', 2, 'Bon usage du subjonctif.', 'Good use of the subjunctive.'),
        O('Sí, soy alérgico a las radiografías de playa.', 'Oui, je suis allergique aux radios de plage.', 'Yes, I’m allergic to beach X-rays.', 0, 'Ça n’a pas de sens.', 'That makes no sense.') ] },
      { pnj: D('Buenas noticias: no está roto, es un esguince. Tendrá que llevar una venda, poner hielo y no apoyar el pie durante una semana.', 'Bonne nouvelle : ce n’est pas cassé, c’est une entorse. Vous devrez porter un bandage, mettre de la glace et ne pas poser le pied pendant une semaine.', 'Good news: it’s not broken, it’s a sprain. You’ll need a bandage, ice and no weight on it for a week.'), options: [
        O('¡Qué alivio! ¿Cada cuánto tengo que poner el hielo?', 'Quel soulagement ! Tous les combien dois-je mettre la glace ?', 'What a relief! How often should I ice it?', 2, 'Bonne question de suivi.', 'Good follow-up question.'),
        O('Entendido. ¿Me puede dar un justificante para el trabajo?', 'Compris. Vous pouvez me donner un certificat pour le travail ?', 'Understood. Can you give me a note for work?', 2, 'Très pratique.', 'Very practical.'),
        O('Perfecto, mañana corro una maratón.', 'Parfait, demain je cours un marathon.', 'Great, tomorrow I’m running a marathon.', 1, 'Mauvaise idée : une semaine sans poser le pied !', 'Bad idea: a week without putting weight on it!') ] },
    ],
    fin: D('Hielo veinte minutos cada tres horas. Y aquí tiene el informe. ¡Que se mejore!', 'De la glace vingt minutes toutes les trois heures. Et voici le compte rendu. Bon rétablissement !', 'Ice for twenty minutes every three hours. And here’s the report. Get well soon!') });

  sim({ id: 'guardaparques-tayrona', niveau: 'B1', drapeau: '🇨🇴', decor: '🌴', voix: 'es-CO', lieu: 'Parque Tayrona',
    titre: T('À l’entrée du parc Tayrona', 'At the Tayrona park entrance'), es: 'Con el guardaparques',
    contexte: T('Tu arrives au parc national Tayrona, sur la côte caraïbe. Un garde forestier vérifie les entrées et explique les règles.', 'You arrive at Tayrona National Park on the Caribbean coast. A ranger checks visitors in and explains the rules.'),
    objectif: T('Comprendre les règles, demander conseil pour la randonnée et réagir à une interdiction.', 'Understand the rules, ask for hiking advice and respond to a ban.'),
    pnj: { nom: 'Wilmer', emoji: '👨🏾‍🌾', role: T('garde forestier', 'park ranger') },
    etapes: [
      { pnj: D('Bienvenido al Tayrona. Antes de entrar, tengo que revisar su mochila. No se permiten bolsas de plástico.', 'Bienvenue au Tayrona. Avant d’entrer, je dois vérifier votre sac. Les sacs en plastique ne sont pas autorisés.', 'Welcome to Tayrona. Before you go in I have to check your backpack. Plastic bags aren’t allowed.'), options: [
        O('Claro, revísela. Llevo una botella reutilizable y un poco de comida.', 'Bien sûr, vérifiez-le. J’ai une bouteille réutilisable et un peu de nourriture.', 'Of course, check it. I have a reusable bottle and some food.', 2, 'Coopératif et précis.', 'Cooperative and precise.'),
        O('Uy, tengo una bolsa de plástico. ¿Qué hago con ella?', 'Oh, j’ai un sac en plastique. Qu’est-ce que j’en fais ?', 'Oops, I have a plastic bag. What do I do with it?', 2, 'Honnête et pratique.', 'Honest and practical.'),
        O('No quiero que mire nada, es mi mochila.', 'Je ne veux pas que vous regardiez quoi que ce soit, c’est mon sac.', 'I don’t want you looking at anything, it’s my bag.', 0, 'C’est la règle du parc.', 'It’s the park’s rule.') ] },
      { pnj: D('No se preocupe, la puede dejar aquí y la recoge a la salida. ¿Qué ruta piensa hacer?', 'Ne vous inquiétez pas, vous pouvez le laisser ici et le récupérer à la sortie. Quel itinéraire comptez-vous faire ?', 'Don’t worry, you can leave it here and collect it on the way out. Which route are you planning?'), options: [
        O('Quería ir hasta el Cabo San Juan. ¿Cuánto se tarda a pie?', 'Je voulais aller jusqu’au Cabo San Juan. Combien de temps ça prend à pied ?', 'I wanted to go to Cabo San Juan. How long does it take on foot?', 2, 'Question utile, conditionnel de politesse.', 'Useful question, polite past.'),
        O('No lo sé todavía. ¿Qué me recomienda para un día?', 'Je ne sais pas encore. Que me recommandez-vous pour une journée ?', 'I don’t know yet. What do you recommend for one day?', 2, 'Bonne idée de demander conseil.', 'Good idea to ask for advice.'),
        O('Voy a nadar desde aquí hasta Venezuela.', 'Je vais nager d’ici jusqu’au Venezuela.', 'I’m going to swim from here to Venezuela.', 0, 'Pas sérieux.', 'Not serious.') ] },
      { pnj: D('Unas dos horas y media. Pero ojo: en algunas playas está prohibido bañarse porque hay corrientes muy fuertes.', 'Environ deux heures et demie. Mais attention : sur certaines plages, la baignade est interdite à cause de courants très forts.', 'About two and a half hours. But watch out: swimming is banned on some beaches because of very strong currents.'), options: [
        O('Gracias por avisarme. ¿Cómo sé en qué playas se puede nadar?', 'Merci de me prévenir. Comment je sais sur quelles plages on peut nager ?', 'Thanks for the warning. How do I know which beaches are safe?', 2, 'Très bonne réaction.', 'Very good response.'),
        O('Vaya, qué pena. Pero entiendo que es por seguridad.', 'Zut, dommage. Mais je comprends que c’est pour la sécurité.', 'Oh, what a shame. But I understand it’s for safety.', 2, 'Réaction mûre.', 'Mature reaction.'),
        O('Da igual, yo nado muy bien y me bañaré donde quiera.', 'Peu importe, je nage très bien et je me baignerai où je veux.', 'Whatever, I’m a great swimmer and I’ll swim where I like.', 0, 'Dangereux et irrespectueux.', 'Dangerous and disrespectful.') ] },
      { pnj: D('Hay banderas rojas donde está prohibido. Y le pido que no deje basura ni dé de comer a los monos.', 'Il y a des drapeaux rouges là où c’est interdit. Et je vous demande de ne pas laisser de déchets ni de nourrir les singes.', 'There are red flags where it’s forbidden. And please don’t leave rubbish or feed the monkeys.'), options: [
        O('Por supuesto. Me llevaré toda mi basura de vuelta.', 'Bien sûr. Je remporterai tous mes déchets.', 'Of course. I’ll take all my rubbish back with me.', 2, 'Parfait, futur bien employé.', 'Perfect, good use of the future.'),
        O('Entendido. ¿A qué hora tengo que salir del parque?', 'Compris. À quelle heure dois-je sortir du parc ?', 'Understood. What time do I have to leave the park?', 2, 'Question pratique.', 'Practical question.'),
        O('Solo un poco de pan a los monos, ¿no?', 'Juste un peu de pain aux singes, non ?', 'Just a bit of bread for the monkeys, right?', 1, 'Il vient de dire que c’est interdit.', 'He’s just said it’s forbidden.') ] },
    ],
    fin: D('Muchas gracias por respetar el parque. La última salida es a las cinco. ¡Disfrute!', 'Merci beaucoup de respecter le parc. La dernière sortie est à dix-sept heures. Profitez bien !', 'Thank you for respecting the park. The last exit is at five. Enjoy!') });
})();
