// =====================================================================
//  Conversations supplémentaires (6), A1 → C1. Même format que simulations.js.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const D = (es, fr, en) => ({ es, fr, en });
  const O = (es, fr, en, note, rfr, ren) => ({ es, fr, en, note, retour: T(rfr, ren) });
  const sim = (o) => window.SIMULATIONS.push(o);

  // ------------------------------------------------------------ A1
  sim({ id: 'fruteria-montevideo', niveau: 'A1', drapeau: '🇺🇾', decor: '🍎', voix: 'es-UY', lieu: 'Montevideo',
    titre: T('Acheter des fruits', 'Buying fruit'), es: 'En la feria del barrio',
    contexte: T('C’est dimanche à Montevideo. Tu vas à la « feria », le marché de rue du quartier.', 'It’s Sunday in Montevideo. You go to the “feria”, the neighbourhood street market.'),
    objectif: T('Acheter des pommes et des bananes, demander le prix et payer.', 'Buy apples and bananas, ask the price and pay.'),
    pnj: { nom: 'Doña Beatriz', emoji: '👵🏻', role: T('marchande de fruits', 'fruit seller') },
    etapes: [
      { pnj: D('¡Buen día, mi amor! ¿Qué vas a llevar?', 'Bonjour, mon chou ! Qu’est-ce que tu prends ?', 'Morning, love! What are you having?'), options: [
        O('Buen día. Un kilo de manzanas, por favor.', 'Bonjour. Un kilo de pommes, s’il vous plaît.', 'Good morning. A kilo of apples, please.', 2, 'Parfait.', 'Perfect.'),
        O('Hola. Quiero manzanas rojas.', 'Bonjour. Je veux des pommes rouges.', 'Hello. I want red apples.', 2, 'Très bien.', 'Very good.'),
        O('Yo soy manzana.', 'Je suis une pomme.', 'I am an apple.', 0, 'Dis plutôt « Quiero manzanas ».', 'Say “Quiero manzanas” instead.') ] },
      { pnj: D('Acá tenés. ¿Algo más?', 'Voilà. Autre chose ?', 'Here you go. Anything else?'), options: [
        O('Sí, también unas bananas.', 'Oui, aussi des bananes.', 'Yes, some bananas too.', 2, 'En Uruguay on dit « banana ».', 'In Uruguay they say “banana”.'),
        O('Sí. ¿Tiene naranjas?', 'Oui. Vous avez des oranges ?', 'Yes. Do you have oranges?', 2, 'Bonne question.', 'Good question.'),
        O('Más es grande.', 'Plus est grand.', 'More is big.', 0, 'Ce n’est pas une phrase claire.', 'That’s not a clear sentence.') ] },
      { pnj: D('Perfecto. ¿Querés una bolsa?', 'Parfait. Tu veux un sac ?', 'Great. Do you want a bag?'), options: [
        O('No, gracias. Tengo mi bolsa.', 'Non, merci. J’ai mon sac.', 'No, thanks. I have my bag.', 2, 'Très écologique !', 'Very eco-friendly!'),
        O('Sí, por favor.', 'Oui, s’il vous plaît.', 'Yes, please.', 2, 'Simple et poli.', 'Simple and polite.'),
        O('Sí, una bolsa de manzanas rojas grandes azules.', 'Oui, un sac de pommes rouges grandes bleues.', 'Yes, a bag of big red blue apples.', 0, 'Trop de couleurs !', 'Too many colours!') ] },
      { pnj: D('Son ciento veinte pesos.', 'Ça fait cent vingt pesos.', 'That’s a hundred and twenty pesos.'), options: [
        O('Aquí tiene. Muchas gracias.', 'Voilà. Merci beaucoup.', 'Here you are. Thank you very much.', 2, 'Parfait pour finir.', 'Perfect way to finish.'),
        O('¿Puedo pagar con tarjeta?', 'Je peux payer par carte ?', 'Can I pay by card?', 2, 'Question utile.', 'Useful question.'),
        O('¿Doce pesos?', 'Douze pesos ?', 'Twelve pesos?', 1, 'Non : « ciento veinte » = 120.', 'No: “ciento veinte” = 120.') ] },
    ],
    fin: D('¡Gracias a vos! Que tengas buen domingo.', 'Merci à toi ! Bon dimanche.', 'Thank you! Have a good Sunday.') });

  sim({ id: 'hostal-granada', niveau: 'A1', drapeau: '🇪🇸', decor: '🛏️', voix: 'es-ES', lieu: 'Granada',
    titre: T('Arriver à l’auberge', 'Arriving at the hostel'), es: 'En la recepción de un albergue',
    contexte: T('Tu arrives le soir dans une auberge de jeunesse à Grenade, avec ton sac à dos.', 'You arrive in the evening at a youth hostel in Granada with your rucksack.'),
    objectif: T('Donner ton nom, demander l’heure du petit-déjeuner et le mot de passe du wifi.', 'Give your name, ask what time breakfast is and the wifi password.'),
    pnj: { nom: 'Lola', emoji: '👩🏻', role: T('réceptionniste', 'receptionist') },
    etapes: [
      { pnj: D('¡Hola! Bienvenido. ¿Tienes reserva?', 'Salut ! Bienvenue. Tu as une réservation ?', 'Hi! Welcome. Do you have a booking?'), options: [
        O('Sí, a nombre de Paul Moreau.', 'Oui, au nom de Paul Moreau.', 'Yes, under the name Paul Moreau.', 2, 'Parfait.', 'Perfect.'),
        O('Hola. Sí, tengo una reserva para dos noches.', 'Bonjour. Oui, j’ai une réservation pour deux nuits.', 'Hello. Yes, I have a booking for two nights.', 2, 'Très bien.', 'Very good.'),
        O('Sí, tengo hambre.', 'Oui, j’ai faim.', 'Yes, I’m hungry.', 0, 'Elle parle de la réservation !', 'She’s asking about the booking!') ] },
      { pnj: D('Muy bien. Estás en la habitación seis, en el segundo piso. Aquí tienes la llave.', 'Très bien. Tu es dans la chambre six, au deuxième étage. Voici la clé.', 'Great. You’re in room six, on the second floor. Here’s the key.'), options: [
        O('Gracias. ¿A qué hora es el desayuno?', 'Merci. À quelle heure est le petit-déjeuner ?', 'Thanks. What time is breakfast?', 2, 'Question utile.', 'Useful question.'),
        O('¿Hay ascensor?', 'Il y a un ascenseur ?', 'Is there a lift?', 2, 'Bonne question avec un gros sac !', 'Good question with a big bag!'),
        O('¿Seis pisos?', 'Six étages ?', 'Six floors?', 1, 'Non : chambre six, deuxième étage.', 'No: room six, second floor.') ] },
      { pnj: D('El desayuno es de ocho a diez, en la cocina. ¿Algo más?', 'Le petit-déjeuner est de huit à dix heures, dans la cuisine. Autre chose ?', 'Breakfast is from eight to ten, in the kitchen. Anything else?'), options: [
        O('Sí. ¿Cuál es la contraseña del wifi?', 'Oui. Quel est le mot de passe du wifi ?', 'Yes. What’s the wifi password?', 2, 'Indispensable !', 'Essential!'),
        O('¿Dónde está el baño, por favor?', 'Où sont les toilettes, s’il te plaît ?', 'Where’s the bathroom, please?', 2, 'Très bien.', 'Very good.'),
        O('Desayuno a las once.', 'Je déjeune à onze heures.', 'I have breakfast at eleven.', 0, 'Trop tard : c’est de huit à dix !', 'Too late: it’s eight to ten!') ] },
      { pnj: D('La contraseña es «alhambra2024». ¡Que descanses!', 'Le mot de passe est « alhambra2024 ». Repose-toi bien !', 'The password is “alhambra2024”. Sleep well!'), options: [
        O('Muchas gracias. ¡Buenas noches!', 'Merci beaucoup. Bonne nuit !', 'Thank you very much. Good night!', 2, 'Parfait.', 'Perfect.'),
        O('Gracias. ¿Puedes escribirla, por favor?', 'Merci. Tu peux l’écrire, s’il te plaît ?', 'Thanks. Could you write it down, please?', 2, 'Malin !', 'Smart!'),
        O('¡Buenos días!', 'Bonjour !', 'Good morning!', 1, 'Le soir, on dit « Buenas noches ».', 'In the evening, say “Buenas noches”.') ] },
    ],
    fin: D('¡De nada! Mañana te cuento cómo ir a la Alhambra.', 'De rien ! Demain, je t’explique comment aller à l’Alhambra.', 'You’re welcome! Tomorrow I’ll tell you how to get to the Alhambra.') });

  // ------------------------------------------------------------ A2
  sim({ id: 'farmacia-lapaz', niveau: 'A2', drapeau: '🇧🇴', decor: '💊', voix: 'es-BO', lieu: 'La Paz',
    titre: T('À la pharmacie', 'At the chemist’s'), es: 'En una farmacia del centro',
    contexte: T('Tu es à La Paz, à 3 600 mètres d’altitude. Tu as mal à la tête et tu dors mal.', 'You’re in La Paz, 3,600 metres up. You have a headache and you’re sleeping badly.'),
    objectif: T('Expliquer tes symptômes et comprendre comment prendre le médicament.', 'Explain your symptoms and understand how to take the medicine.'),
    pnj: { nom: 'Don Rubén', emoji: '👨🏽‍⚕️', role: T('pharmacien', 'pharmacist') },
    etapes: [
      { pnj: D('Buenas tardes. ¿En qué le puedo ayudar?', 'Bonjour. Comment puis-je vous aider ?', 'Good afternoon. How can I help you?'), options: [
        O('Me duele mucho la cabeza desde ayer.', 'J’ai très mal à la tête depuis hier.', 'I’ve had a bad headache since yesterday.', 2, 'Très clair.', 'Very clear.'),
        O('Llegué hace dos días y me siento mal.', 'Je suis arrivé il y a deux jours et je ne me sens pas bien.', 'I arrived two days ago and I feel unwell.', 2, 'Très bien, avec le passé.', 'Very good, using the past.'),
        O('Mi cabeza es grande.', 'Ma tête est grande.', 'My head is big.', 0, 'Dis « me duele la cabeza ».', 'Say “me duele la cabeza”.') ] },
      { pnj: D('Seguro es el soroche, el mal de altura. ¿Tiene también náuseas o le cuesta dormir?', 'C’est sûrement le soroche, le mal d’altitude. Vous avez aussi des nausées ou du mal à dormir ?', 'It’s probably soroche, altitude sickness. Do you also feel sick or have trouble sleeping?'), options: [
        O('Sí, no puedo dormir bien por la noche.', 'Oui, je n’arrive pas à bien dormir la nuit.', 'Yes, I can’t sleep well at night.', 2, 'Précis.', 'Precise.'),
        O('Náuseas no, pero estoy muy cansado.', 'Pas de nausées, mais je suis très fatigué.', 'No nausea, but I’m very tired.', 2, 'Très bien.', 'Very good.'),
        O('Sí, tengo sueño mañana.', 'Oui, j’ai sommeil demain.', 'Yes, I’m sleepy tomorrow.', 0, '« Mañana » ne va pas ici.', '“Mañana” doesn’t fit here.') ] },
      { pnj: D('Le doy estas pastillas. Tome una cada ocho horas, con agua. Y beba mucho líquido.', 'Je vous donne ces comprimés. Prenez-en un toutes les huit heures, avec de l’eau. Et buvez beaucoup.', 'I’ll give you these tablets. Take one every eight hours, with water. And drink plenty of fluids.'), options: [
        O('¿Cada ocho horas? ¿Durante cuántos días?', 'Toutes les huit heures ? Pendant combien de jours ?', 'Every eight hours? For how many days?', 2, 'Très bonne question.', 'Very good question.'),
        O('Entendido. ¿Puedo tomar café?', 'Compris. Je peux boire du café ?', 'Understood. Can I drink coffee?', 2, 'Question utile.', 'Useful question.'),
        O('¿Ocho pastillas cada hora?', 'Huit comprimés toutes les heures ?', 'Eight tablets every hour?', 0, 'Attention ! Un comprimé toutes les huit heures.', 'Careful! One tablet every eight hours.') ] },
      { pnj: D('Tres días. Mejor sin café, y descanse. Son treinta bolivianos.', 'Trois jours. Plutôt pas de café, et reposez-vous. Ça fait trente bolivianos.', 'Three days. Better no coffee, and rest. That’s thirty bolivianos.'), options: [
        O('Aquí tiene. Muchas gracias por su ayuda.', 'Voilà. Merci beaucoup pour votre aide.', 'Here you are. Thank you very much for your help.', 2, 'Parfait.', 'Perfect.'),
        O('Gracias. ¿Me da también una botella de agua?', 'Merci. Vous me donnez aussi une bouteille d’eau ?', 'Thanks. Could I also have a bottle of water?', 2, 'Bonne idée !', 'Good idea!'),
        O('Treinta días, gracias.', 'Trente jours, merci.', 'Thirty days, thanks.', 1, 'Trente, c’est le prix ; c’est trois jours.', 'Thirty is the price; it’s three days.') ] },
    ],
    fin: D('Que se mejore. En dos o tres días se va a acostumbrar.', 'Bon rétablissement. Dans deux ou trois jours, vous serez habitué.', 'Get well soon. In two or three days you’ll get used to it.') });

  sim({ id: 'clase-baile-cali', niveau: 'A2', drapeau: '🇨🇴', decor: '💃', voix: 'es-CO', lieu: 'Cali',
    titre: T('S’inscrire à un cours de salsa', 'Signing up for a salsa class'), es: 'En una academia de salsa',
    contexte: T('Cali est la capitale mondiale de la salsa. Tu veux prendre des cours pendant ton séjour.', 'Cali is the world capital of salsa. You want to take classes during your stay.'),
    objectif: T('Dire ton niveau, choisir un horaire et demander le prix.', 'Say your level, choose a time and ask the price.'),
    pnj: { nom: 'Jhon', emoji: '🕺🏾', role: T('professeur de danse', 'dance teacher') },
    etapes: [
      { pnj: D('¡Hola, bienvenida! ¿Ya has bailado salsa alguna vez?', 'Salut, bienvenue ! Tu as déjà dansé la salsa ?', 'Hi, welcome! Have you ever danced salsa?'), options: [
        O('No, nunca. Soy principiante.', 'Non, jamais. Je suis débutante.', 'No, never. I’m a beginner.', 2, 'Clair et honnête.', 'Clear and honest.'),
        O('Sí, un poco, en Francia, pero bailo muy mal.', 'Oui, un peu, en France, mais je danse très mal.', 'Yes, a little, in France, but I dance very badly.', 2, 'Très bien.', 'Very good.'),
        O('Sí, mañana bailé.', 'Oui, demain j’ai dansé.', 'Yes, tomorrow I danced.', 0, '« Mañana » + passé, ça ne va pas.', '“Mañana” with the past doesn’t work.') ] },
      { pnj: D('No hay problema. Tenemos clases para principiantes por la mañana o por la noche. ¿Qué prefieres?', 'Pas de problème. Nous avons des cours pour débutants le matin ou le soir. Tu préfères quoi ?', 'No problem. We have beginner classes in the morning or the evening. Which do you prefer?'), options: [
        O('Prefiero por la noche, porque de día trabajo.', 'Je préfère le soir, parce que la journée je travaille.', 'I prefer the evening, because I work during the day.', 2, 'Tu justifies ton choix : bravo.', 'You explain your choice: well done.'),
        O('Por la mañana, si es posible.', 'Le matin, si possible.', 'In the morning, if possible.', 2, 'Très bien.', 'Very good.'),
        O('Prefiero la salsa de tomate.', 'Je préfère la sauce tomate.', 'I prefer tomato sauce.', 0, 'Ha ! Ici, la salsa est une danse.', 'Ha! Here, salsa is a dance.') ] },
      { pnj: D('Listo. Las clases de la noche son lunes, miércoles y viernes, de siete a ocho.', 'Ça marche. Les cours du soir sont lundi, mercredi et vendredi, de sept à huit heures.', 'Done. The evening classes are Monday, Wednesday and Friday, from seven to eight.'), options: [
        O('Perfecto. ¿Cuánto cuesta el mes?', 'Parfait. Combien coûte le mois ?', 'Perfect. How much is it per month?', 2, 'Question essentielle.', 'Essential question.'),
        O('¿Necesito llevar una pareja?', 'J’ai besoin d’amener un partenaire ?', 'Do I need to bring a partner?', 2, 'Bonne question.', 'Good question.'),
        O('¿El domingo también?', 'Le dimanche aussi ?', 'Sunday as well?', 1, 'Il a dit lundi, mercredi et vendredi.', 'He said Monday, Wednesday and Friday.') ] },
      { pnj: D('Son ciento cincuenta mil pesos al mes, y no necesitas pareja: aquí todos bailamos con todos.', 'C’est cent cinquante mille pesos par mois, et tu n’as pas besoin de partenaire : ici, tout le monde danse avec tout le monde.', 'It’s a hundred and fifty thousand pesos a month, and you don’t need a partner: here everyone dances with everyone.'), options: [
        O('¡Genial! Me apunto. ¿Empiezo hoy?', 'Génial ! Je m’inscris. Je commence aujourd’hui ?', 'Great! Count me in. Do I start today?', 2, '¡Qué ganas!', 'Keen!'),
        O('Muy bien. ¿Qué zapatos necesito?', 'Très bien. De quelles chaussures j’ai besoin ?', 'Very good. What shoes do I need?', 2, 'Question pratique.', 'Practical question.'),
        O('Es muy caro, no bailo.', 'C’est très cher, je ne danse pas.', 'It’s very expensive, I’m not dancing.', 1, 'Dommage ! Tu pourrais demander une réduction.', 'Shame! You could ask for a discount.') ] },
    ],
    fin: D('¡Hoy mismo! Ven con zapatos cómodos y muchas ganas de gozar.', 'Aujourd’hui même ! Viens avec des chaussures confortables et l’envie de t’amuser.', 'Today! Come with comfortable shoes and ready to have fun.') });

  // ------------------------------------------------------------ B1
  sim({ id: 'tienda-reclamacion-bogota', niveau: 'B1', drapeau: '🇨🇴', decor: '📱', voix: 'es-CO', lieu: 'Bogotá',
    titre: T('Rapporter un téléphone en panne', 'Returning a faulty phone'), es: 'En el servicio técnico de una tienda',
    contexte: T('Tu as acheté un téléphone il y a deux semaines. L’écran s’éteint tout seul.', 'You bought a phone two weeks ago. The screen keeps turning itself off.'),
    objectif: T('Expliquer le problème, montrer la facture et obtenir un échange.', 'Explain the problem, show the receipt and get a replacement.'),
    pnj: { nom: 'Natalia', emoji: '👩🏽‍💻', role: T('technicienne', 'technician') },
    etapes: [
      { pnj: D('Buenas, ¿en qué le colaboro?', 'Bonjour, en quoi puis-je vous aider ?', 'Hello, how can I help you?'), options: [
        O('Compré este celular hace dos semanas y la pantalla se apaga sola.', 'J’ai acheté ce portable il y a deux semaines et l’écran s’éteint tout seul.', 'I bought this phone two weeks ago and the screen turns off by itself.', 2, 'Clair et précis.', 'Clear and precise.'),
        O('Tengo un problema con un teléfono que compré aquí.', 'J’ai un problème avec un téléphone acheté ici.', 'I have a problem with a phone I bought here.', 2, 'Bonne introduction.', 'Good opening.'),
        O('Su teléfono es basura.', 'Votre téléphone est nul.', 'Your phone is rubbish.', 0, 'Trop agressif pour commencer.', 'Too aggressive to start with.') ] },
      { pnj: D('Qué pena. ¿Me muestra la factura, por favor? ¿Se le cayó o se mojó en algún momento?', 'Je suis désolée. Vous me montrez la facture, s’il vous plaît ? Il est tombé ou il a pris l’eau à un moment ?', 'Sorry about that. Can I see the receipt, please? Has it been dropped or got wet at any point?'), options: [
        O('Aquí tiene la factura. No, nunca se me ha caído y siempre lo llevo con funda.', 'Voici la facture. Non, il ne m’est jamais tombé et je le mets toujours dans une coque.', 'Here’s the receipt. No, I’ve never dropped it and it’s always in a case.', 2, 'Tu anticipes l’objection : très bien.', 'You anticipate the objection: very good.'),
        O('No, está como nuevo. Le pasa sobre todo cuando uso la cámara.', 'Non, il est comme neuf. Ça arrive surtout quand j’utilise l’appareil photo.', 'No, it’s like new. It happens mostly when I use the camera.', 2, 'Détail technique utile.', 'Useful technical detail.'),
        O('Sí, se me cayó al mar, pero no importa.', 'Oui, il est tombé dans la mer, mais peu importe.', 'Yes, it fell in the sea, but never mind.', 0, 'Ça annule la garantie !', 'That cancels the warranty!') ] },
      { pnj: D('Tiene garantía de un año. Podemos enviarlo a reparar; tarda unos diez días.', 'Il est garanti un an. Nous pouvons l’envoyer en réparation ; ça prend une dizaine de jours.', 'It has a one-year warranty. We can send it for repair; it takes about ten days.'), options: [
        O('Preferiría que me lo cambiaran por uno nuevo, ya que tiene solo dos semanas.', 'Je préférerais que vous me l’échangiez contre un neuf, puisqu’il n’a que deux semaines.', 'I’d prefer you to swap it for a new one, since it’s only two weeks old.', 2, 'Subjonctif imparfait poli : excellent.', 'Polite imperfect subjunctive: excellent.'),
        O('Diez días sin celular es mucho. ¿No hay otra opción?', 'Dix jours sans téléphone, c’est long. Il n’y a pas d’autre option ?', 'Ten days without a phone is a long time. Is there no other option?', 2, 'Tu négocies bien.', 'You negotiate well.'),
        O('Vale, diez años.', 'D’accord, dix ans.', 'OK, ten years.', 0, 'Dix jours, pas dix ans !', 'Ten days, not ten years!') ] },
      { pnj: D('Déjeme consultarlo… Listo: como es un defecto de fábrica en el primer mes, se lo cambiamos hoy mismo.', 'Laissez-moi vérifier… C’est bon : comme c’est un défaut de fabrication le premier mois, on vous l’échange aujourd’hui même.', 'Let me check… OK: as it’s a factory defect in the first month, we’ll swap it today.'), options: [
        O('¡Muchas gracias! Le agradezco mucho la ayuda.', 'Merci beaucoup ! Je vous remercie vraiment pour votre aide.', 'Thank you so much! I really appreciate your help.', 2, 'Parfait.', 'Perfect.'),
        O('Perfecto. ¿Me pasan los datos al nuevo teléfono?', 'Parfait. Vous transférez les données sur le nouveau téléphone ?', 'Perfect. Will you transfer the data to the new phone?', 2, 'Question pratique.', 'Practical question.'),
        O('¿Y por qué no lo dijo antes?', 'Et pourquoi vous ne l’avez pas dit avant ?', 'And why didn’t you say so before?', 1, 'Un peu sec, alors qu’elle t’aide.', 'A bit curt, when she’s helping you.') ] },
    ],
    fin: D('Con gusto. Firme aquí y en cinco minutos tiene su celular nuevo.', 'Avec plaisir. Signez ici et dans cinq minutes vous avez votre nouveau portable.', 'My pleasure. Sign here and in five minutes you’ll have your new phone.') });

  sim({ id: 'casa-rural-asturias', niveau: 'B1', drapeau: '🇪🇸', decor: '🏡', voix: 'es-ES', lieu: 'Asturias',
    titre: T('Réserver un gîte par téléphone', 'Booking a cottage by phone'), es: 'Llamada a una casa rural',
    contexte: T('Tu veux passer un long week-end dans les montagnes des Asturies avec des amis. Tu appelles un gîte.', 'You want to spend a long weekend in the Asturian mountains with friends. You call a cottage.'),
    objectif: T('Vérifier les disponibilités, poser des questions sur la maison et réserver.', 'Check availability, ask about the house and book.'),
    pnj: { nom: 'Manolo', emoji: '🧔🏻‍♂️', role: T('propriétaire', 'owner') },
    etapes: [
      { pnj: D('Casa rural El Hórreo, dígame.', 'Gîte El Hórreo, j’écoute.', 'El Hórreo cottage, hello.'), options: [
        O('Buenos días. Llamaba para saber si tienen la casa libre del 12 al 15 de mayo.', 'Bonjour. J’appelais pour savoir si la maison est libre du 12 au 15 mai.', 'Good morning. I was calling to find out if the house is free from 12 to 15 May.', 2, '« Llamaba para… » : très naturel.', '“Llamaba para…”: very natural.'),
        O('Hola, quería reservar la casa para un fin de semana largo.', 'Bonjour, je voudrais réserver la maison pour un long week-end.', 'Hello, I’d like to book the house for a long weekend.', 2, 'Très bien.', 'Very good.'),
        O('¿Quién es usted?', 'Qui êtes-vous ?', 'Who are you?', 0, 'C’est toi qui appelles !', 'You’re the one calling!') ] },
      { pnj: D('Déjeme mirar… Sí, está libre. ¿Cuántas personas serían?', 'Laissez-moi regarder… Oui, elle est libre. Vous seriez combien ?', 'Let me look… Yes, it’s free. How many people would it be?'), options: [
        O('Seríamos seis adultos. ¿Hay camas para todos?', 'Nous serions six adultes. Il y a des lits pour tout le monde ?', 'There’d be six adults. Are there beds for everyone?', 2, 'Conditionnel bien utilisé.', 'Conditional well used.'),
        O('Somos cinco y un perro. ¿Se admiten mascotas?', 'Nous sommes cinq plus un chien. Les animaux sont acceptés ?', 'There are five of us and a dog. Are pets allowed?', 2, 'Question importante.', 'Important question.'),
        O('Seis noches.', 'Six nuits.', 'Six nights.', 1, 'Il demande combien de personnes.', 'He’s asking how many people.') ] },
      { pnj: D('Perfecto, tiene tres habitaciones dobles. Hay chimenea, barbacoa y una ruta de senderismo que sale desde la puerta.', 'Parfait, il y a trois chambres doubles. Il y a une cheminée, un barbecue et un sentier de randonnée qui part de la porte.', 'Perfect, there are three double rooms. There’s a fireplace, a barbecue and a hiking trail starting from the door.'), options: [
        O('¡Suena estupendo! ¿Cuánto costaría en total?', 'Ça a l’air génial ! Combien ça coûterait au total ?', 'Sounds great! How much would it be in total?', 2, 'Bien.', 'Good.'),
        O('¿Hace falta llevar sábanas y toallas, o están incluidas?', 'Faut-il apporter draps et serviettes, ou sont-ils compris ?', 'Do we need to bring sheets and towels, or are they included?', 2, 'Question pratique.', 'Practical question.'),
        O('No me gusta caminar.', 'Je n’aime pas marcher.', 'I don’t like walking.', 1, 'Pas très utile pour réserver.', 'Not very useful for booking.') ] },
      { pnj: D('Son cuatrocientos cincuenta euros las tres noches, con ropa de cama incluida. Para reservar, le pido una señal del treinta por ciento.', 'C’est quatre cent cinquante euros les trois nuits, linge de lit compris. Pour réserver, je vous demande un acompte de trente pour cent.', 'It’s four hundred and fifty euros for the three nights, bedding included. To book, I’ll need a thirty per cent deposit.'), options: [
        O('De acuerdo. ¿Me manda los datos para hacer la transferencia?', 'D’accord. Vous m’envoyez les coordonnées pour faire le virement ?', 'Fine. Will you send me the details for the bank transfer?', 2, 'Parfait.', 'Perfect.'),
        O('Muy bien. ¿Y si tenemos que cancelar, nos devuelven la señal?', 'Très bien. Et si nous devons annuler, vous remboursez l’acompte ?', 'Very good. And if we have to cancel, is the deposit refunded?', 2, 'Prudent : très bien.', 'Sensible: very good.'),
        O('No pago nada antes.', 'Je ne paie rien avant.', 'I’m not paying anything in advance.', 0, 'Sans acompte, pas de réservation.', 'No deposit, no booking.') ] },
    ],
    fin: D('Le mando todo por correo. ¡Les va a encantar Asturias!', 'Je vous envoie tout par e-mail. Vous allez adorer les Asturies !', 'I’ll email you everything. You’re going to love Asturias!') });

  // ------------------------------------------------------------ B2
  sim({ id: 'tutoria-santiago', niveau: 'B2', drapeau: '🇨🇱', decor: '🏫', voix: 'es-CL', lieu: 'Santiago de Chile',
    titre: T('Rendez-vous avec le professeur principal', 'Parent-teacher meeting'), es: 'Reunión con el profesor jefe',
    contexte: T('Ta fille, en échange scolaire à Santiago, a de mauvaises notes. Son professeur principal veut te voir.', 'Your daughter, on a school exchange in Santiago, has poor marks. Her form teacher wants to see you.'),
    objectif: T('Comprendre le problème, expliquer la situation et décider d’un plan ensemble.', 'Understand the problem, explain the situation and agree on a plan together.'),
    pnj: { nom: 'Profesor Riquelme', emoji: '👨🏻‍🏫', role: T('professeur principal', 'form teacher') },
    etapes: [
      { pnj: D('Gracias por venir. Le quería comentar que Camille ha bajado bastante sus notas este semestre.', 'Merci d’être venu. Je voulais vous dire que les notes de Camille ont beaucoup baissé ce semestre.', 'Thanks for coming. I wanted to tell you that Camille’s marks have dropped quite a bit this term.'), options: [
        O('Le agradezco que me lo diga. ¿En qué asignaturas lo ha notado más?', 'Merci de me le dire. Dans quelles matières l’avez-vous le plus remarqué ?', 'Thank you for telling me. In which subjects have you noticed it most?', 2, 'Écoute active et question précise.', 'Active listening and a precise question.'),
        O('Ya me lo temía. En casa la noto desmotivada.', 'Je le craignais. À la maison, je la trouve démotivée.', 'I was afraid of that. At home she seems unmotivated.', 2, '« Me lo temía » : très naturel.', '“Me lo temía”: very natural.'),
        O('Eso es imposible, mi hija es perfecta.', 'C’est impossible, ma fille est parfaite.', 'That’s impossible, my daughter is perfect.', 0, 'Le déni ne mène nulle part.', 'Denial gets you nowhere.') ] },
      { pnj: D('Sobre todo en Historia y Lenguaje. Participa poco y a veces no entrega los trabajos.', 'Surtout en histoire et en langue. Elle participe peu et parfois elle ne rend pas ses devoirs.', 'Especially in History and Language. She participates little and sometimes doesn’t hand in assignments.'), options: [
        O('Es posible que le cueste el vocabulario académico; lleva solo cuatro meses aquí.', 'Il est possible que le vocabulaire scolaire lui pose problème ; elle n’est ici que depuis quatre mois.', 'It may be that academic vocabulary is hard for her; she’s only been here four months.', 2, 'Hypothèse au subjonctif, bien argumentée.', 'Hypothesis in the subjunctive, well argued.'),
        O('No sabía que no entregaba los trabajos. Hablaré con ella esta misma noche.', 'Je ne savais pas qu’elle ne rendait pas ses devoirs. Je lui en parlerai ce soir même.', 'I didn’t know she wasn’t handing in assignments. I’ll talk to her tonight.', 2, 'Réaction responsable.', 'Responsible reaction.'),
        O('La culpa es del colegio.', 'C’est la faute de l’école.', 'It’s the school’s fault.', 0, 'Accuser n’aide pas à trouver une solution.', 'Blaming doesn’t help find a solution.') ] },
      { pnj: D('Podríamos ofrecerle clases de apoyo los martes y que un compañero chileno la acompañe en los trabajos.', 'Nous pourrions lui proposer du soutien scolaire le mardi et qu’un camarade chilien l’accompagne pour les devoirs.', 'We could offer her extra classes on Tuesdays and have a Chilean classmate help her with assignments.'), options: [
        O('Me parece una idea excelente, siempre que ella esté de acuerdo.', 'Ça me paraît une excellente idée, à condition qu’elle soit d’accord.', 'That sounds like an excellent idea, as long as she agrees.', 2, '« Siempre que » + subjonctif : parfait.', '“Siempre que” + subjunctive: perfect.'),
        O('Sí, y por nuestra parte podemos revisar sus tareas en casa cada semana.', 'Oui, et de notre côté nous pouvons vérifier ses devoirs à la maison chaque semaine.', 'Yes, and on our side we can check her homework at home every week.', 2, 'Tu t’engages aussi : très bien.', 'You commit too: very good.'),
        O('No hace falta, ya aprobará algún día.', 'Pas besoin, elle réussira bien un jour.', 'No need, she’ll pass some day.', 0, 'Peu engagé.', 'Not very committed.') ] },
      { pnj: D('Perfecto. Nos volvemos a ver en un mes para evaluar cómo va.', 'Parfait. Nous nous revoyons dans un mois pour faire le point.', 'Perfect. Let’s meet again in a month to see how it’s going.'), options: [
        O('De acuerdo. Muchas gracias por su implicación, de verdad.', 'D’accord. Merci beaucoup pour votre implication, vraiment.', 'Agreed. Thank you very much for your commitment, really.', 2, 'Belle conclusion.', 'Nice conclusion.'),
        O('Perfecto. Si surge cualquier cosa antes, no dude en escribirme.', 'Parfait. S’il se passe quoi que ce soit avant, n’hésitez pas à m’écrire.', 'Perfect. If anything comes up before then, don’t hesitate to write to me.', 2, 'Très professionnel.', 'Very professional.'),
        O('Bueno, chao.', 'Bon, salut.', 'Well, bye.', 1, 'Un peu sec.', 'A bit curt.') ] },
    ],
    fin: D('Un gusto. Camille es una niña muy capaz; con apoyo, va a salir adelante.', 'Ravi de vous avoir rencontré. Camille est une élève très capable ; avec du soutien, elle va s’en sortir.', 'A pleasure. Camille is a very capable girl; with support, she’ll do fine.') });

  sim({ id: 'startup-montevideo', niveau: 'B2', drapeau: '🇺🇾', decor: '🚀', voix: 'es-UY', lieu: 'Montevideo',
    titre: T('Présenter son projet à une investisseuse', 'Pitching to an investor'), es: 'Presentación ante una inversora',
    contexte: T('Tu as créé une appli qui relie les petits producteurs aux restaurants. Tu as dix minutes avec une investisseuse.', 'You’ve built an app linking small farmers with restaurants. You have ten minutes with an investor.'),
    objectif: T('Présenter le projet, répondre aux doutes et obtenir un deuxième rendez-vous.', 'Present the project, answer doubts and get a second meeting.'),
    pnj: { nom: 'Valeria Sosa', emoji: '👩🏼‍💼', role: T('investisseuse', 'investor') },
    etapes: [
      { pnj: D('Tenés diez minutos. Contame qué problema resuelve tu proyecto.', 'Tu as dix minutes. Dis-moi quel problème ton projet résout.', 'You have ten minutes. Tell me what problem your project solves.'), options: [
        O('Los pequeños productores pierden hasta un treinta por ciento de su cosecha por no encontrar compradores a tiempo.', 'Les petits producteurs perdent jusqu’à trente pour cent de leur récolte faute de trouver des acheteurs à temps.', 'Small farmers lose up to thirty per cent of their harvest because they can’t find buyers in time.', 2, 'Tu commences par un chiffre fort.', 'You start with a strong figure.'),
        O('Conectamos directamente huertas y restaurantes, sin intermediarios, en menos de veinticuatro horas.', 'Nous relions directement les potagers et les restaurants, sans intermédiaires, en moins de vingt-quatre heures.', 'We connect farms directly with restaurants, with no middlemen, in under twenty-four hours.', 2, 'Proposition de valeur claire.', 'Clear value proposition.'),
        O('Es una app muy linda con muchos colores.', 'C’est une appli très jolie avec plein de couleurs.', 'It’s a very pretty app with lots of colours.', 0, 'Elle veut un problème, pas un design.', 'She wants a problem, not a design.') ] },
      { pnj: D('Ya existen plataformas parecidas. ¿Qué te diferencia de ellas?', 'Il existe déjà des plateformes similaires. Qu’est-ce qui te différencie d’elles ?', 'Similar platforms already exist. What sets you apart from them?'), options: [
        O('A diferencia de ellas, nosotros nos encargamos de la logística con una red de repartidores en bicicleta.', 'Contrairement à elles, nous gérons la logistique avec un réseau de livreurs à vélo.', 'Unlike them, we handle logistics with a network of bike couriers.', 2, '« A diferencia de » : connecteur précis.', '“A diferencia de”: precise connector.'),
        O('Nuestros clientes repiten: el ochenta por ciento de los restaurantes vuelve a pedir en el primer mes.', 'Nos clients reviennent : quatre-vingts pour cent des restaurants recommandent dans le premier mois.', 'Our customers come back: eighty per cent of restaurants reorder within the first month.', 2, 'Preuve concrète.', 'Concrete proof.'),
        O('No sé, no las conozco.', 'Je ne sais pas, je ne les connais pas.', 'I don’t know, I’m not familiar with them.', 0, 'Tu dois connaître tes concurrents !', 'You must know your competitors!') ] },
      { pnj: D('Interesante. ¿Y cuánto necesitás y para qué?', 'Intéressant. Et de combien as-tu besoin, et pour quoi faire ?', 'Interesting. And how much do you need, and what for?'), options: [
        O('Buscamos doscientos mil dólares para expandirnos a Canelones y Maldonado en un año.', 'Nous cherchons deux cent mille dollars pour nous étendre à Canelones et Maldonado en un an.', 'We’re looking for two hundred thousand dollars to expand to Canelones and Maldonado within a year.', 2, 'Montant et objectif précis.', 'Precise amount and goal.'),
        O('El cuarenta por ciento iría a tecnología y el resto a ampliar el equipo comercial.', 'Quarante pour cent iraient à la technologie et le reste à agrandir l’équipe commerciale.', 'Forty per cent would go to technology and the rest to growing the sales team.', 2, 'Répartition claire.', 'Clear breakdown.'),
        O('Lo más posible.', 'Le plus possible.', 'As much as possible.', 0, 'Pas sérieux face à une investisseuse.', 'Not serious in front of an investor.') ] },
      { pnj: D('Me gusta, aunque quisiera ver los números en detalle antes de decidir.', 'Ça me plaît, même si j’aimerais voir les chiffres en détail avant de décider.', 'I like it, although I’d want to see the numbers in detail before deciding.'), options: [
        O('Por supuesto. ¿Le parece que nos reunamos la semana que viene con el plan financiero completo?', 'Bien sûr. Ça vous irait qu’on se revoie la semaine prochaine avec le plan financier complet ?', 'Of course. Shall we meet next week with the full financial plan?', 2, 'Tu obtiens le rendez-vous : bravo.', 'You get the meeting: well done.'),
        O('Claro. Le envío hoy mismo las cuentas y las proyecciones a tres años.', 'Bien sûr. Je vous envoie aujourd’hui même les comptes et les projections à trois ans.', 'Of course. I’ll send you the accounts and three-year projections today.', 2, 'Réactif et professionnel.', 'Responsive and professional.'),
        O('No hay tiempo, decida ahora.', 'Pas le temps, décidez maintenant.', 'There’s no time, decide now.', 0, 'Mettre la pression fait fuir les investisseurs.', 'Pressure scares investors away.') ] },
    ],
    fin: D('Trato hecho. Si los números acompañan, hablamos de condiciones.', 'Marché conclu. Si les chiffres suivent, on parle des conditions.', 'Deal. If the numbers add up, we’ll talk terms.') });

  // ------------------------------------------------------------ C1
  sim({ id: 'museo-restitucion-lima', niveau: 'C1', drapeau: '🇵🇪', decor: '🏺', voix: 'es-PE', lieu: 'Lima',
    titre: T('Débat sur la restitution d’œuvres', 'Debate on returning artefacts'), es: 'Mesa redonda en un museo de Lima',
    contexte: T('Tu participes à une table ronde sur la restitution de pièces archéologiques péruviennes conservées dans des musées européens.', 'You’re on a panel about returning Peruvian archaeological pieces held in European museums.'),
    objectif: T('Défendre une position nuancée, répondre à un contradicteur et proposer une solution.', 'Defend a nuanced position, respond to a critic and propose a solution.'),
    pnj: { nom: 'Dr. Arturo Valdivia', emoji: '👨🏽‍🦳', role: T('archéologue et modérateur', 'archaeologist and moderator') },
    etapes: [
      { pnj: D('Usted ha trabajado en museos europeos. ¿Deberían devolverse las piezas al Perú?', 'Vous avez travaillé dans des musées européens. Les pièces devraient-elles être rendues au Pérou ?', 'You’ve worked in European museums. Should the pieces be returned to Peru?'), options: [
        O('En principio sí, sobre todo cuando consta que salieron del país de forma ilícita.', 'En principe oui, surtout quand il est établi qu’elles ont quitté le pays de façon illicite.', 'In principle yes, especially when it’s established that they left the country illegally.', 2, 'Position claire et nuancée.', 'Clear, nuanced position.'),
        O('Creo que la pregunta no es tanto si deben volver, sino en qué condiciones y con qué garantías.', 'Je crois que la question n’est pas tant de savoir si elles doivent revenir, mais à quelles conditions et avec quelles garanties.', 'I think the question is not so much whether they should return, but under what conditions and with what guarantees.', 2, 'Reformulation habile du débat.', 'Skilful reframing of the debate.'),
        O('No, allá están mejor cuidadas.', 'Non, là-bas elles sont mieux conservées.', 'No, they’re better looked after over there.', 1, 'Argument controversé, sans nuance.', 'Controversial argument, with no nuance.') ] },
      { pnj: D('Algunos colegas europeos sostienen que los museos universales permiten que millones de personas conozcan estas culturas.', 'Certains collègues européens soutiennent que les musées universels permettent à des millions de personnes de connaître ces cultures.', 'Some European colleagues argue that universal museums allow millions of people to learn about these cultures.'), options: [
        O('Ese argumento sería más convincente si esas mismas piezas no estuvieran guardadas en almacenes, lejos del público.', 'Cet argument serait plus convaincant si ces mêmes pièces n’étaient pas stockées dans des réserves, loin du public.', 'That argument would be more convincing if those very pieces weren’t kept in storage, away from the public.', 2, 'Réfutation fine au subjonctif.', 'Subtle rebuttal using the subjunctive.'),
        O('No niego su valor divulgativo, pero cabe preguntarse por qué el acceso siempre ha de ser en Londres o en París, y no en Lima.', 'Je ne nie pas leur valeur pédagogique, mais on peut se demander pourquoi l’accès doit toujours être à Londres ou à Paris, et non à Lima.', 'I don’t deny their educational value, but one might ask why access always has to be in London or Paris, and not Lima.', 2, 'Concession puis contre-argument.', 'Concession, then counter-argument.'),
        O('Eso es mentira.', 'C’est un mensonge.', 'That’s a lie.', 0, 'Trop brutal pour une table ronde.', 'Too blunt for a panel.') ] },
      { pnj: D('¿Y qué propuesta concreta haría usted?', 'Et quelle proposition concrète feriez-vous ?', 'And what concrete proposal would you make?'), options: [
        O('Inventarios compartidos y públicos, seguidos de devoluciones graduales acompañadas de préstamos de larga duración.', 'Des inventaires partagés et publics, suivis de restitutions progressives accompagnées de prêts de longue durée.', 'Shared, public inventories, followed by gradual returns combined with long-term loans.', 2, 'Proposition structurée.', 'Structured proposal.'),
        O('Comisiones mixtas, con presencia de las comunidades de origen, que decidan caso por caso.', 'Des commissions mixtes, avec la présence des communautés d’origine, qui décident au cas par cas.', 'Joint committees, including the communities of origin, deciding case by case.', 2, 'Inclusif et réaliste.', 'Inclusive and realistic.'),
        O('Que lo decida otro.', 'Que quelqu’un d’autre décide.', 'Let someone else decide.', 0, 'Tu esquives la question.', 'You’re dodging the question.') ] },
      { pnj: D('Para cerrar: ¿qué le diría al público joven que nos escucha?', 'Pour conclure : que diriez-vous au jeune public qui nous écoute ?', 'To close: what would you say to the young audience listening to us?'), options: [
        O('Que el patrimonio no es solo un objeto en una vitrina: es memoria, y la memoria también se reclama.', 'Que le patrimoine n’est pas qu’un objet dans une vitrine : c’est une mémoire, et la mémoire se revendique aussi.', 'That heritage isn’t just an object in a display case: it’s memory, and memory can be reclaimed too.', 2, 'Conclusion forte.', 'Strong conclusion.'),
        O('Que se interesen por su historia antes de que otros la cuenten por ellos.', 'Qu’ils s’intéressent à leur histoire avant que d’autres ne la racontent à leur place.', 'To take an interest in their history before others tell it for them.', 2, '« Antes de que » + subjonctif : parfait.', '“Antes de que” + subjunctive: perfect.'),
        O('Nada, gracias.', 'Rien, merci.', 'Nothing, thanks.', 0, 'Occasion manquée.', 'Missed opportunity.') ] },
    ],
    fin: D('Muchas gracias. Un aplauso para todos los participantes.', 'Merci beaucoup. Applaudissons tous les participants.', 'Thank you very much. A round of applause for all the participants.') });

  sim({ id: 'crisis-hotel-cancun', niveau: 'C1', drapeau: '🇲🇽', decor: '🌀', voix: 'es-MX', lieu: 'Cancún',
    titre: T('Gérer une crise avant un ouragan', 'Handling a crisis before a hurricane'), es: 'Reunión de emergencia en un hotel',
    contexte: T('Tu diriges un hôtel à Cancún. Un ouragan arrive dans 36 heures. Le directeur régional te demande ton plan.', 'You manage a hotel in Cancún. A hurricane will hit in 36 hours. The regional director asks for your plan.'),
    objectif: T('Présenter un plan clair, défendre une décision difficile et organiser la communication.', 'Present a clear plan, defend a difficult decision and organise communication.'),
    pnj: { nom: 'Lic. Ernesto Cárdenas', emoji: '👨🏽‍💼', role: T('directeur régional', 'regional director') },
    etapes: [
      { pnj: D('Protección Civil acaba de emitir alerta roja. ¿Cuál es tu plan?', 'La Protection civile vient d’émettre une alerte rouge. Quel est ton plan ?', 'Civil Protection has just issued a red alert. What’s your plan?'), options: [
        O('Primero, suspender las llegadas; segundo, trasladar a los huéspedes a los albergues oficiales de forma escalonada.', 'D’abord, suspendre les arrivées ; ensuite, transférer les clients vers les refuges officiels de façon échelonnée.', 'First, suspend arrivals; second, move guests to official shelters in stages.', 2, 'Plan structuré.', 'Structured plan.'),
        O('Propongo activar el protocolo de evacuación esta misma noche, antes de que colapsen las carreteras.', 'Je propose d’activer le protocole d’évacuation dès ce soir, avant que les routes ne soient saturées.', 'I propose activating the evacuation protocol tonight, before the roads get gridlocked.', 2, 'Décision anticipée, bien justifiée.', 'Early decision, well justified.'),
        O('Esperar a ver qué pasa.', 'Attendre de voir ce qui se passe.', 'Wait and see.', 0, 'Dangereux face à une alerte rouge.', 'Dangerous with a red alert.') ] },
      { pnj: D('Evacuar hoy nos costaría muchísimo. ¿No sería mejor esperar a mañana?', 'Évacuer aujourd’hui nous coûterait énormément. Ne vaudrait-il pas mieux attendre demain ?', 'Evacuating today would cost us a fortune. Wouldn’t it be better to wait until tomorrow?'), options: [
        O('Entiendo el impacto económico, pero si esperamos y algo sale mal, el coste humano y reputacional sería incalculable.', 'Je comprends l’impact économique, mais si nous attendons et que quelque chose tourne mal, le coût humain et pour notre réputation serait incalculable.', 'I understand the financial impact, but if we wait and something goes wrong, the human and reputational cost would be incalculable.', 2, 'Argument de poids, ton respectueux.', 'Weighty argument, respectful tone.'),
        O('Las aseguradoras cubren la evacuación preventiva; en cambio, no siempre cubren los daños por negligencia.', 'Les assureurs couvrent l’évacuation préventive ; en revanche, ils ne couvrent pas toujours les dommages dus à une négligence.', 'Insurers cover preventive evacuation; on the other hand, they don’t always cover damage due to negligence.', 2, 'Tu réponds sur son terrain : malin.', 'You answer on his terms: clever.'),
        O('Usted no entiende nada.', 'Vous ne comprenez rien.', 'You don’t understand anything.', 0, 'On ne parle pas ainsi à son supérieur.', 'That’s no way to speak to your boss.') ] },
      { pnj: D('De acuerdo. ¿Y cómo vamos a comunicarlo a los huéspedes sin provocar pánico?', 'D’accord. Et comment allons-nous l’annoncer aux clients sans provoquer de panique ?', 'All right. And how are we going to tell the guests without causing panic?'), options: [
        O('Con un mensaje único, en varios idiomas, que explique qué ocurre, qué deben hacer y a quién acudir.', 'Avec un message unique, en plusieurs langues, qui explique ce qui se passe, ce qu’ils doivent faire et à qui s’adresser.', 'With a single message, in several languages, explaining what’s happening, what to do and who to turn to.', 2, 'Communication de crise exemplaire.', 'Textbook crisis communication.'),
        O('Reuniremos a los huéspedes en el salón principal y el personal resolverá dudas en persona, con calma.', 'Nous réunirons les clients dans le salon principal et le personnel répondra aux questions en personne, avec calme.', 'We’ll gather guests in the main lounge and staff will answer questions in person, calmly.', 2, 'Approche humaine.', 'Human approach.'),
        O('No les diremos nada hasta el último momento.', 'Nous ne leur dirons rien jusqu’au dernier moment.', 'We won’t tell them anything until the last minute.', 0, 'Le silence crée la panique.', 'Silence creates panic.') ] },
      { pnj: D('Bien. Te doy luz verde. ¿Algo más que necesites de la dirección regional?', 'Bien. Je te donne le feu vert. Tu as besoin d’autre chose de la direction régionale ?', 'Good. You have the green light. Do you need anything else from regional management?'), options: [
        O('Sí: autobuses adicionales y que alguien de prensa centralice las declaraciones a los medios.', 'Oui : des bus supplémentaires et que quelqu’un de la communication centralise les déclarations aux médias.', 'Yes: extra buses and someone from press to centralise statements to the media.', 2, 'Demandes concrètes.', 'Concrete requests.'),
        O('Solo que mantengamos una línea directa abierta hasta que pase la tormenta.', 'Seulement que nous gardions une ligne directe ouverte jusqu’à ce que la tempête soit passée.', 'Only that we keep a direct line open until the storm has passed.', 2, '« Hasta que » + subjonctif : bien.', '“Hasta que” + subjunctive: good.'),
        O('No, me las arreglo solo.', 'Non, je me débrouille seul.', 'No, I’ll manage on my own.', 1, 'Refuser de l’aide en pleine crise, risqué.', 'Turning down help mid-crisis is risky.') ] },
    ],
    fin: D('Hecho. Mantenme informado cada dos horas. Y cuídate tú también.', 'C’est fait. Tiens-moi informé toutes les deux heures. Et prends soin de toi aussi.', 'Done. Keep me posted every two hours. And look after yourself too.') });
})();
