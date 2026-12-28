// =====================================================================
//  Conversations supplémentaires (7), A1 → C1. Même format que simulations.js.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const D = (es, fr, en) => ({ es, fr, en });
  const O = (es, fr, en, note, rfr, ren) => ({ es, fr, en, note, retour: T(rfr, ren) });
  const sim = (o) => window.SIMULATIONS.push(o);

  // ------------------------------------------------------------ A1
  sim({ id: 'panaderia-oaxaca', niveau: 'A1', drapeau: '🇲🇽', decor: '🥐', voix: 'es-MX', lieu: 'Oaxaca',
    titre: T('Acheter du pain sucré', 'Buying sweet bread'), es: 'En la panadería del barrio',
    contexte: T('C’est le matin à Oaxaca. Tu entres dans une petite boulangerie qui vend du « pan dulce ».', 'It’s morning in Oaxaca. You walk into a small bakery that sells “pan dulce”.'),
    objectif: T('Choisir deux pains, demander le prix et payer.', 'Choose two pastries, ask the price and pay.'),
    pnj: { nom: 'Don Ernesto', emoji: '👨🏽‍🍳', role: T('boulanger', 'baker') },
    etapes: [
      { pnj: D('¡Buenos días, joven! ¿Qué le doy?', 'Bonjour, jeune homme ! Qu’est-ce que je vous donne ?', 'Good morning, young one! What can I get you?'), options: [
        O('Buenos días. ¿Qué es esto?', 'Bonjour. Qu’est-ce que c’est ?', 'Good morning. What’s this?', 2, 'Bonne façon de découvrir.', 'Good way to find out.'),
        O('Buenos días. Quiero dos conchas, por favor.', 'Bonjour. Je veux deux conchas, s’il vous plaît.', 'Good morning. Two conchas, please.', 2, 'Parfait : la concha est un pain sucré typique.', 'Perfect: the concha is a typical sweet bun.'),
        O('Buenas noches.', 'Bonsoir.', 'Good evening.', 0, 'C’est le matin : « Buenos días ».', 'It’s morning: “Buenos días”.') ] },
      { pnj: D('Es una concha, un pan dulce. Tengo de vainilla y de chocolate.', 'C’est une concha, un pain sucré. J’en ai à la vanille et au chocolat.', 'It’s a concha, a sweet bun. I have vanilla and chocolate.'), options: [
        O('Una de chocolate y una de vainilla.', 'Une au chocolat et une à la vanille.', 'One chocolate and one vanilla.', 2, 'Très bien.', 'Very good.'),
        O('Dos de chocolate, por favor.', 'Deux au chocolat, s’il vous plaît.', 'Two chocolate ones, please.', 2, 'Gourmand !', 'Sweet tooth!'),
        O('Chocolate es azul.', 'Le chocolat est bleu.', 'Chocolate is blue.', 0, 'Le chocolat n’est pas bleu !', 'Chocolate isn’t blue!') ] },
      { pnj: D('Aquí tiene. ¿Algo más? ¿Un café?', 'Voilà. Autre chose ? Un café ?', 'Here you go. Anything else? A coffee?'), options: [
        O('No, gracias. ¿Cuánto es?', 'Non, merci. C’est combien ?', 'No, thanks. How much is it?', 2, 'Parfait.', 'Perfect.'),
        O('Sí, un café de olla, por favor.', 'Oui, un café de olla, s’il vous plaît.', 'Yes, a café de olla, please.', 2, 'Le café de olla est à la cannelle. Excellent choix !', 'Café de olla has cinnamon. Great choice!'),
        O('Sí, tengo café.', 'Oui, j’ai du café.', 'Yes, I have coffee.', 1, 'Dis plutôt « Sí, un café, por favor ».', 'Say “Sí, un café, por favor” instead.') ] },
      { pnj: D('Son treinta y cinco pesos.', 'Ça fait trente-cinq pesos.', 'That’s thirty-five pesos.'), options: [
        O('Aquí tiene. ¡Gracias!', 'Voilà. Merci !', 'Here you are. Thanks!', 2, 'Parfait pour finir.', 'Perfect way to finish.'),
        O('¿Acepta tarjeta?', 'Vous acceptez la carte ?', 'Do you take cards?', 2, 'Question utile.', 'Useful question.'),
        O('¿Quince pesos?', 'Quinze pesos ?', 'Fifteen pesos?', 1, 'Non : « treinta y cinco » = 35.', 'No: “treinta y cinco” = 35.') ] },
    ],
    fin: D('¡Gracias a usted! Que le vaya bien. ¡Vuelva pronto!', 'Merci à vous ! Bonne journée. Revenez vite !', 'Thank you! Have a good day. Come back soon!') });

  sim({ id: 'parque-zaragoza', niveau: 'A1', drapeau: '🇪🇸', decor: '🐕', voix: 'es-ES', lieu: 'Zaragoza',
    titre: T('Une rencontre au parc', 'Meeting someone at the park'), es: 'En el parque con el perro',
    contexte: T('Tu promènes ton chien dans un parc de Saragosse. Une voisine s’approche avec le sien.', 'You’re walking your dog in a park in Zaragoza. A neighbour comes over with hers.'),
    objectif: T('Te présenter, parler des chiens et proposer de se revoir.', 'Introduce yourself, talk about the dogs and suggest meeting again.'),
    pnj: { nom: 'Pilar', emoji: '👩🏼', role: T('voisine', 'neighbour') },
    etapes: [
      { pnj: D('¡Hola! Qué perro tan bonito. ¿Cómo se llama?', 'Salut ! Quel joli chien. Comment il s’appelle ?', 'Hi! What a lovely dog. What’s his name?'), options: [
        O('Gracias. Se llama Max.', 'Merci. Il s’appelle Max.', 'Thanks. His name is Max.', 2, 'Parfait.', 'Perfect.'),
        O('Hola. Se llama Luna. ¿Y el tuyo?', 'Salut. Elle s’appelle Luna. Et le tien ?', 'Hi. Her name is Luna. And yours?', 2, 'Tu relances la conversation : bravo.', 'You keep the conversation going: well done.'),
        O('Me llamo perro.', 'Je m’appelle chien.', 'My name is dog.', 0, 'Elle demande le nom du chien !', 'She’s asking the dog’s name!') ] },
      { pnj: D('El mío es Toby. Tiene dos años. ¿Y el tuyo, cuántos años tiene?', 'Le mien, c’est Toby. Il a deux ans. Et le tien, il a quel âge ?', 'Mine is Toby. He’s two. How old is yours?'), options: [
        O('Tiene cinco años.', 'Il a cinq ans.', 'He’s five.', 2, 'Très bien.', 'Very good.'),
        O('Es un cachorro, tiene seis meses.', 'C’est un chiot, il a six mois.', 'He’s a puppy, six months old.', 2, 'Excellent vocabulaire.', 'Great vocabulary.'),
        O('Soy cinco años.', 'Je suis cinq ans.', 'I am five years.', 0, 'On dit « tiene cinco años » (avoir).', 'Use “tiene cinco años” (to have).') ] },
      { pnj: D('¡Qué majo! ¿Vives por aquí?', 'Il est adorable ! Tu habites dans le coin ?', 'How sweet! Do you live around here?'), options: [
        O('Sí, vivo en la calle de enfrente.', 'Oui, j’habite dans la rue d’en face.', 'Yes, I live on the street opposite.', 2, 'Parfait.', 'Perfect.'),
        O('Sí, soy nuevo en el barrio. Me llamo Hugo.', 'Oui, je suis nouveau dans le quartier. Je m’appelle Hugo.', 'Yes, I’m new in the area. I’m Hugo.', 2, 'Tu te présentes : très bien.', 'You introduce yourself: very good.'),
        O('Sí, vivo en el perro.', 'Oui, j’habite dans le chien.', 'Yes, I live in the dog.', 0, 'Ça n’a pas de sens !', 'That makes no sense!') ] },
      { pnj: D('Encantada. Yo vengo todas las tardes a las seis.', 'Enchantée. Moi, je viens tous les après-midi à six heures.', 'Nice to meet you. I come every afternoon at six.'), options: [
        O('¡Genial! Nos vemos mañana a las seis.', 'Super ! On se voit demain à six heures.', 'Great! See you tomorrow at six.', 2, 'Tu proposes de se revoir : objectif atteint.', 'You suggest meeting again: goal reached.'),
        O('Encantado. ¿Paseamos juntos mañana?', 'Enchanté. On se promène ensemble demain ?', 'Nice to meet you. Shall we walk together tomorrow?', 2, 'Très sympathique.', 'Very friendly.'),
        O('Adiós.', 'Au revoir.', 'Bye.', 1, 'Un peu sec : propose de la revoir !', 'A bit curt: suggest meeting again!') ] },
    ],
    fin: D('¡Perfecto! Hasta mañana, Hugo. ¡Y hasta mañana, perrito!', 'Parfait ! À demain, Hugo. Et à demain, petit chien !', 'Perfect! See you tomorrow, Hugo. And see you tomorrow, doggy!') });

  // ------------------------------------------------------------ A2
  sim({ id: 'tienda-moviles-quito', niveau: 'A2', drapeau: '🇪🇨', decor: '📱', voix: 'es-EC', lieu: 'Quito',
    titre: T('Acheter une carte SIM', 'Buying a SIM card'), es: 'En una tienda de telefonía',
    contexte: T('Tu viens d’arriver à Quito pour un mois. Tu as besoin d’une carte SIM locale.', 'You’ve just arrived in Quito for a month. You need a local SIM card.'),
    objectif: T('Choisir un forfait avec des données, donner ton passeport et vérifier que ça marche.', 'Choose a plan with data, show your passport and check it works.'),
    pnj: { nom: 'Andrés', emoji: '🧑🏽‍💼', role: T('vendeur', 'shop assistant') },
    etapes: [
      { pnj: D('Buenas tardes, ¿en qué le puedo ayudar?', 'Bonjour, en quoi puis-je vous aider ?', 'Good afternoon, how can I help you?'), options: [
        O('Buenas tardes. Necesito una tarjeta SIM para un mes.', 'Bonjour. J’ai besoin d’une carte SIM pour un mois.', 'Good afternoon. I need a SIM card for a month.', 2, 'Clair et précis.', 'Clear and precise.'),
        O('Hola. Quería una SIM con datos, por favor.', 'Bonjour. Je voudrais une SIM avec des données, s’il vous plaît.', 'Hello. I’d like a SIM with data, please.', 2, 'Très bien, « quería » est poli.', 'Very good, “quería” is polite.'),
        O('Quiero comprar un teléfono nuevo y caro.', 'Je veux acheter un téléphone neuf et cher.', 'I want to buy a new, expensive phone.', 1, 'Tu as seulement besoin d’une SIM !', 'You only need a SIM!') ] },
      { pnj: D('Tenemos un plan de quince dólares con diez gigas y llamadas ilimitadas. ¿Le parece bien?', 'Nous avons un forfait à quinze dollars avec dix gigas et les appels illimités. Ça vous convient ?', 'We have a fifteen-dollar plan with ten gigs and unlimited calls. Does that suit you?'), options: [
        O('Sí, perfecto. ¿Incluye llamadas internacionales?', 'Oui, parfait. Il inclut les appels internationaux ?', 'Yes, perfect. Does it include international calls?', 2, 'Bonne question.', 'Good question.'),
        O('¿Tiene algo con más datos?', 'Vous avez quelque chose avec plus de données ?', 'Do you have something with more data?', 2, 'Tu compares : très bien.', 'Comparing options: very good.'),
        O('No me gusta el color.', 'Je n’aime pas la couleur.', 'I don’t like the colour.', 0, 'Un forfait n’a pas de couleur !', 'A plan doesn’t have a colour!') ] },
      { pnj: D('Muy bien. Necesito su pasaporte para registrar la línea.', 'Très bien. J’ai besoin de votre passeport pour enregistrer la ligne.', 'Fine. I need your passport to register the line.'), options: [
        O('Claro, aquí tiene.', 'Bien sûr, le voici.', 'Of course, here you are.', 2, 'Parfait.', 'Perfect.'),
        O('Un momento, lo tengo en la mochila.', 'Un instant, je l’ai dans mon sac à dos.', 'One moment, it’s in my rucksack.', 2, 'Très naturel.', 'Very natural.'),
        O('No tengo nombre.', 'Je n’ai pas de nom.', 'I don’t have a name.', 0, 'Il demande ton passeport.', 'He’s asking for your passport.') ] },
      { pnj: D('Listo. Ya está activada. ¿Quiere probarla?', 'C’est fait. Elle est activée. Vous voulez l’essayer ?', 'Done. It’s activated. Would you like to try it?'), options: [
        O('Sí. Ya tengo internet. ¡Funciona!', 'Oui. J’ai internet. Ça marche !', 'Yes. I’ve got internet. It works!', 2, 'Objectif atteint.', 'Goal reached.'),
        O('Sí, ¿me ayuda a configurar los datos?', 'Oui, vous m’aidez à configurer les données ?', 'Yes, can you help me set up the data?', 2, 'Demande utile.', 'Useful request.'),
        O('Sí, tengo batería.', 'Oui, j’ai de la batterie.', 'Yes, I have battery.', 1, 'Ce n’est pas la question : teste internet !', 'Not the point: test the internet!') ] },
    ],
    fin: D('Perfecto. Son quince dólares. ¡Disfrute de Quito!', 'Parfait. Ça fait quinze dollars. Profitez de Quito !', 'Perfect. That’s fifteen dollars. Enjoy Quito!') });

  sim({ id: 'mercadillo-sanjuan', niveau: 'A2', drapeau: '🇵🇷', decor: '🛍️', voix: 'es-PR', lieu: 'San Juan',
    titre: T('Acheter un souvenir', 'Buying a souvenir'), es: 'En un puesto de artesanía',
    contexte: T('Tu te promènes dans le Vieux San Juan. Un artisan vend des masques colorés de Porto Rico.', 'You’re strolling through Old San Juan. A craftsman sells colourful Puerto Rican masks.'),
    objectif: T('Demander ce que c’est, négocier un peu le prix et l’acheter comme cadeau.', 'Ask what it is, haggle a little and buy it as a present.'),
    pnj: { nom: 'Wilfredo', emoji: '👨🏾‍🎨', role: T('artisan', 'craftsman') },
    etapes: [
      { pnj: D('¡Saludos! Mire, todo es hecho a mano. ¿Le interesa algo?', 'Salut ! Regardez, tout est fait main. Quelque chose vous intéresse ?', 'Hello! Look, it’s all handmade. Anything catch your eye?'), options: [
        O('¡Qué bonitos! ¿Qué son estas máscaras?', 'Qu’ils sont beaux ! Que sont ces masques ?', 'They’re beautiful! What are these masks?', 2, 'Bonne question pour commencer.', 'Good opening question.'),
        O('Busco un regalo para mi madre.', 'Je cherche un cadeau pour ma mère.', 'I’m looking for a present for my mother.', 2, 'Clair.', 'Clear.'),
        O('No, gracias, soy una máscara.', 'Non merci, je suis un masque.', 'No thanks, I am a mask.', 0, 'Phrase sans sens.', 'That sentence makes no sense.') ] },
      { pnj: D('Son caretas de vejigante, de las fiestas de Loíza. Están hechas de coco. Esta grande cuesta cuarenta dólares.', 'Ce sont des masques de vejigante, des fêtes de Loíza. Ils sont faits en noix de coco. Ce grand coûte quarante dollars.', 'They’re vejigante masks, from the Loíza festival. They’re made of coconut. This big one is forty dollars.'), options: [
        O('Es un poco caro. ¿Me lo deja en treinta?', 'C’est un peu cher. Vous me le laissez à trente ?', 'It’s a bit expensive. Would you do it for thirty?', 2, 'Tu négocies poliment.', 'You haggle politely.'),
        O('¿Tiene una más pequeña?', 'Vous en avez un plus petit ?', 'Do you have a smaller one?', 2, 'Bonne alternative.', 'Good alternative.'),
        O('¡Cuarenta dólares! ¡Es un robo!', 'Quarante dollars ! C’est du vol !', 'Forty dollars! That’s robbery!', 1, 'Un peu brusque avec un artisan.', 'A bit rude to a craftsman.') ] },
      { pnj: D('Bueno, por ser usted, se la dejo en treinta y cinco. ¿Trato hecho?', 'Bon, pour vous, je vous le fais à trente-cinq. Marché conclu ?', 'Well, for you, I’ll do it for thirty-five. Deal?'), options: [
        O('¡Trato hecho! Me la llevo.', 'Marché conclu ! Je le prends.', 'Deal! I’ll take it.', 2, 'Parfait.', 'Perfect.'),
        O('Vale. ¿Me la puede envolver para regalo?', 'D’accord. Vous pouvez faire un paquet cadeau ?', 'OK. Can you gift-wrap it?', 2, 'Excellente demande.', 'Great request.'),
        O('No, diez dólares.', 'Non, dix dollars.', 'No, ten dollars.', 0, 'Trop bas : c’est vexant pour l’artisan.', 'Too low: that’s insulting to the craftsman.') ] },
      { pnj: D('Aquí la tiene, bien envuelta. ¿Paga en efectivo?', 'La voici, bien emballée. Vous payez en espèces ?', 'Here it is, nicely wrapped. Paying cash?'), options: [
        O('Sí, aquí tiene treinta y cinco. ¡Muchas gracias!', 'Oui, voici trente-cinq. Merci beaucoup !', 'Yes, here’s thirty-five. Thank you very much!', 2, 'Parfait.', 'Perfect.'),
        O('Sí. ¡A mi madre le va a encantar!', 'Oui. Ma mère va adorer !', 'Yes. My mother is going to love it!', 2, 'Très gentil.', 'Very nice.'),
        O('Sí, pago con dinero de Monopoly.', 'Oui, je paie avec l’argent du Monopoly.', 'Yes, I’ll pay with Monopoly money.', 0, 'Ce n’est pas sérieux !', 'Not serious!') ] },
    ],
    fin: D('¡Gracias a usted! Que disfrute de la isla del encanto.', 'Merci à vous ! Profitez de l’île enchantée.', 'Thank you! Enjoy the Island of Enchantment.') });

  // ------------------------------------------------------------ B1
  sim({ id: 'vecino-ruido-cordoba', niveau: 'B1', drapeau: '🇦🇷', decor: '🔊', voix: 'es-AR', lieu: 'Córdoba',
    titre: T('Le voisin bruyant', 'The noisy neighbour'), es: 'Hablar con el vecino de arriba',
    contexte: T('Tu habites à Córdoba, en Argentine. Depuis une semaine, le voisin du dessus met la musique très fort tard le soir.', 'You live in Córdoba, Argentina. For a week, the upstairs neighbour has been playing loud music late at night.'),
    objectif: T('Expliquer le problème sans te fâcher et trouver un accord sur les horaires.', 'Explain the problem calmly and agree on quiet hours.'),
    pnj: { nom: 'Facundo', emoji: '🧔🏻', role: T('voisin du dessus', 'upstairs neighbour') },
    etapes: [
      { pnj: D('Hola, ¿qué tal? ¿Necesitás algo?', 'Salut, ça va ? Tu as besoin de quelque chose ?', 'Hi, how’s it going? Do you need something?'), options: [
        O('Hola, perdoná que te moleste. Quería hablar con vos de la música por la noche.', 'Salut, désolé de te déranger. Je voulais te parler de la musique le soir.', 'Hi, sorry to bother you. I wanted to talk to you about the music at night.', 2, 'Poli, et tu utilises le « vos » argentin !', 'Polite, and you used Argentine “vos”!'),
        O('Hola. Mirá, es que no puedo dormir por el ruido.', 'Salut. Écoute, c’est que je n’arrive pas à dormir à cause du bruit.', 'Hi. Look, I can’t sleep because of the noise.', 2, 'Direct mais correct.', 'Direct but fine.'),
        O('¡Tu música es horrible!', 'Ta musique est horrible !', 'Your music is awful!', 0, 'Ça risque de mal commencer…', 'That’s a bad way to start…') ] },
      { pnj: D('Uy, ¿en serio? No me di cuenta de que se escuchaba tanto. Es que trabajo de noche y me relaja.', 'Oh, sérieux ? Je ne m’étais pas rendu compte que ça s’entendait autant. C’est que je travaille de nuit et ça me détend.', 'Oh, really? I didn’t realise it was that loud. I work nights and it relaxes me.'), options: [
        O('Te entiendo, pero yo me levanto a las seis para trabajar.', 'Je te comprends, mais je me lève à six heures pour travailler.', 'I understand, but I get up at six for work.', 2, 'Tu montres de l’empathie et tu expliques.', 'You show empathy and explain.'),
        O('No pasa nada, pero se escucha hasta las dos de la mañana.', 'Ce n’est pas grave, mais on l’entend jusqu’à deux heures du matin.', 'No worries, but you can hear it until two in the morning.', 2, 'Factuel et calme.', 'Factual and calm.'),
        O('Me da igual tu trabajo.', 'Je me fiche de ton travail.', 'I don’t care about your job.', 0, 'Pas très diplomatique.', 'Not very diplomatic.') ] },
      { pnj: D('Tenés razón, perdón. ¿Qué te parece si la apago a las once?', 'Tu as raison, pardon. Qu’est-ce que tu dirais si je l’éteignais à onze heures ?', 'You’re right, sorry. How about I turn it off at eleven?'), options: [
        O('Me parece perfecto. Y si querés escucharla después, ¿podrías usar auriculares?', 'Ça me paraît parfait. Et si tu veux l’écouter après, tu pourrais utiliser un casque ?', 'Sounds perfect. And if you want to listen later, could you use headphones?', 2, 'Excellente proposition, avec le conditionnel.', 'Great suggestion, using the conditional.'),
        O('Genial, muchas gracias por entenderlo.', 'Génial, merci beaucoup de comprendre.', 'Great, thanks a lot for understanding.', 2, 'Très bien.', 'Very good.'),
        O('A las once es tarde, a las ocho.', 'Onze heures, c’est tard : huit heures.', 'Eleven is late, eight.', 1, 'Un peu exigeant : huit heures, c’est tôt.', 'A bit demanding: eight is early.') ] },
      { pnj: D('Dale, trato hecho. Y si alguna vez molesto, tocame el timbre sin problema.', 'D’accord, marché conclu. Et si un jour je dérange, sonne chez moi sans problème.', 'OK, deal. And if I’m ever too loud, just ring my bell.'), options: [
        O('Gracias, Facundo. Igualmente, si yo hago ruido, avisame.', 'Merci, Facundo. Pareil, si je fais du bruit, préviens-moi.', 'Thanks, Facundo. Likewise, if I’m noisy, let me know.', 2, 'Relation de voisinage réussie !', 'Good neighbourly relations!'),
        O('Perfecto. ¡Que tengas buena noche de trabajo!', 'Parfait. Bonne nuit de travail !', 'Perfect. Have a good night at work!', 2, 'Sympathique.', 'Friendly.'),
        O('Voy a llamar a la policía.', 'Je vais appeler la police.', 'I’m going to call the police.', 0, 'Il vient d’accepter ! Inutile.', 'He just agreed! No need.') ] },
    ],
    fin: D('¡Gracias a vos por decírmelo así, con buena onda! Nos vemos.', 'Merci à toi de me l’avoir dit comme ça, sympa ! À plus.', 'Thanks for telling me so nicely! See you.') });

  sim({ id: 'entrevista-ibiza', niveau: 'B1', drapeau: '🇪🇸', decor: '🏨', voix: 'es-ES', lieu: 'Ibiza',
    titre: T('Entretien pour un job d’été', 'Summer job interview'), es: 'Entrevista en un hotel de playa',
    contexte: T('Tu postules pour un job d’été à la réception d’un hôtel à Ibiza. La responsable te reçoit.', 'You’re applying for a summer job on reception at a hotel in Ibiza. The manager meets you.'),
    objectif: T('Parler de ton expérience, de tes langues et de tes disponibilités.', 'Talk about your experience, your languages and your availability.'),
    pnj: { nom: 'Marta', emoji: '👩🏻‍💼', role: T('responsable de la réception', 'front office manager') },
    etapes: [
      { pnj: D('Bienvenido. Cuéntame un poco sobre ti. ¿Has trabajado antes en hostelería?', 'Bienvenue. Parle-moi un peu de toi. Tu as déjà travaillé dans l’hôtellerie ?', 'Welcome. Tell me a bit about yourself. Have you worked in hospitality before?'), options: [
        O('Sí, el verano pasado trabajé de camarero en un hotel de Niza.', 'Oui, l’été dernier j’ai travaillé comme serveur dans un hôtel à Nice.', 'Yes, last summer I worked as a waiter at a hotel in Nice.', 2, 'Passé simple bien utilisé.', 'Good use of the preterite.'),
        O('No exactamente, pero he trabajado en una tienda y me encanta atender al público.', 'Pas exactement, mais j’ai travaillé dans un magasin et j’adore le contact avec le public.', 'Not exactly, but I’ve worked in a shop and I love dealing with customers.', 2, 'Tu valorises ton expérience.', 'You make the most of your experience.'),
        O('Sí, yo trabajo mañana.', 'Oui, je travaille demain.', 'Yes, I work tomorrow.', 0, 'Elle parle de ton expérience passée.', 'She’s asking about past experience.') ] },
      { pnj: D('Muy bien. Aquí tenemos muchos clientes extranjeros. ¿Qué idiomas hablas?', 'Très bien. Ici, nous avons beaucoup de clients étrangers. Quelles langues parles-tu ?', 'Good. We have lots of foreign guests here. Which languages do you speak?'), options: [
        O('Hablo francés, inglés con fluidez y un nivel intermedio de español.', 'Je parle français, anglais couramment et j’ai un niveau intermédiaire en espagnol.', 'I speak French, fluent English and intermediate Spanish.', 2, 'Précis et honnête.', 'Precise and honest.'),
        O('Francés e inglés. Y estoy mejorando mi español cada día.', 'Français et anglais. Et j’améliore mon espagnol chaque jour.', 'French and English. And I’m improving my Spanish every day.', 2, 'Bonne attitude.', 'Good attitude.'),
        O('Hablo todos los idiomas.', 'Je parle toutes les langues.', 'I speak every language.', 0, 'Peu crédible…', 'Not very believable…') ] },
      { pnj: D('Perfecto. ¿Qué harías si un cliente se queja de que su habitación no está lista?', 'Parfait. Que ferais-tu si un client se plaignait que sa chambre n’est pas prête ?', 'Perfect. What would you do if a guest complained their room wasn’t ready?'), options: [
        O('Me disculparía, le ofrecería algo de beber y le avisaría en cuanto estuviera lista.', 'Je m’excuserais, je lui offrirais à boire et je le préviendrais dès qu’elle serait prête.', 'I’d apologise, offer them a drink and let them know as soon as it was ready.', 2, 'Réponse professionnelle avec le conditionnel.', 'Professional answer using the conditional.'),
        O('Hablaría con el equipo de limpieza para saber cuánto tiempo falta.', 'Je parlerais avec l’équipe de ménage pour savoir combien de temps il reste.', 'I’d speak to housekeeping to find out how long it would take.', 2, 'Pragmatique.', 'Practical.'),
        O('Le diría que espere en la calle.', 'Je lui dirais d’attendre dans la rue.', 'I’d tell them to wait in the street.', 0, 'Pas très accueillant !', 'Not very welcoming!') ] },
      { pnj: D('Me gusta. Última pregunta: ¿qué disponibilidad tienes?', 'Ça me plaît. Dernière question : quelles sont tes disponibilités ?', 'I like that. Last question: when are you available?'), options: [
        O('Estoy disponible del uno de junio al quince de septiembre, y puedo hacer turnos de noche.', 'Je suis disponible du premier juin au quinze septembre, et je peux faire des services de nuit.', 'I’m available from 1 June to 15 September, and I can do night shifts.', 2, 'Clair et flexible.', 'Clear and flexible.'),
        O('Todo el verano. ¿Cuándo empezaría?', 'Tout l’été. Quand est-ce que je commencerais ?', 'All summer. When would I start?', 2, 'Bonne question en retour.', 'Good question back.'),
        O('Solo los domingos por la tarde.', 'Seulement le dimanche après-midi.', 'Only on Sunday afternoons.', 1, 'C’est un peu limité pour un job d’été.', 'Rather limited for a summer job.') ] },
    ],
    fin: D('Estupendo. Te llamaremos esta semana. ¡Mucha suerte!', 'Super. Nous t’appellerons cette semaine. Bonne chance !', 'Great. We’ll call you this week. Good luck!') });

  // ------------------------------------------------------------ B2
  sim({ id: 'placas-solares-murcia', niveau: 'B2', drapeau: '🇪🇸', decor: '☀️', voix: 'es-ES', lieu: 'Murcia',
    titre: T('Des panneaux solaires sur le toit', 'Solar panels on the roof'), es: 'Junta de la comunidad de vecinos',
    contexte: T('Tu vis dans un immeuble à Murcie. Tu proposes à la réunion des copropriétaires d’installer des panneaux solaires. Le président est sceptique.', 'You live in a block of flats in Murcia. At the owners’ meeting you propose installing solar panels. The chairman is sceptical.'),
    objectif: T('Présenter le projet, répondre aux objections sur le coût et obtenir un vote.', 'Present the project, answer objections about cost and get a vote.'),
    pnj: { nom: 'Don Ramón', emoji: '👴🏻', role: T('président de la copropriété', 'chairman of the owners’ association') },
    etapes: [
      { pnj: D('Bueno, a ver, ¿qué es eso de las placas solares? Yo no veo la necesidad.', 'Bon, voyons, c’est quoi cette histoire de panneaux solaires ? Moi, je n’en vois pas la nécessité.', 'Right, what’s all this about solar panels? I don’t see the need.'), options: [
        O('Con el sol que tenemos en Murcia, podríamos reducir la factura de luz de las zonas comunes casi a la mitad.', 'Avec le soleil qu’on a à Murcie, on pourrait réduire la facture d’électricité des parties communes presque de moitié.', 'With all the sun we get in Murcia, we could cut the communal electricity bill almost in half.', 2, 'Argument concret et local.', 'Concrete, local argument.'),
        O('Entiendo sus dudas. Permítame explicar las ventajas en dos minutos.', 'Je comprends vos doutes. Permettez-moi d’expliquer les avantages en deux minutes.', 'I understand your doubts. Let me explain the benefits in two minutes.', 2, 'Diplomate.', 'Diplomatic.'),
        O('Porque usted no sabe nada de energía.', 'Parce que vous n’y connaissez rien en énergie.', 'Because you know nothing about energy.', 0, 'Tu viens de perdre le président.', 'You’ve just lost the chairman.') ] },
      { pnj: D('Ya, pero eso costará un dineral. Aquí hay muchos jubilados que no pueden pagar derramas.', 'Oui, mais ça va coûter une fortune. Ici, il y a beaucoup de retraités qui ne peuvent pas payer de charges exceptionnelles.', 'Sure, but it’ll cost a fortune. There are many pensioners here who can’t pay extra levies.'), options: [
        O('Precisamente por eso: hay subvenciones que cubren hasta el cuarenta por ciento, y el resto se amortiza en unos seis años.', 'Justement : il existe des subventions qui couvrent jusqu’à quarante pour cent, et le reste s’amortit en environ six ans.', 'Exactly: there are grants covering up to forty percent, and the rest pays for itself in about six years.', 2, 'Tu réponds à l’objection avec des chiffres.', 'You answer the objection with figures.'),
        O('Podríamos pagarlo a plazos con el fondo de reserva, sin derrama.', 'On pourrait le payer en plusieurs fois avec le fonds de réserve, sans charge exceptionnelle.', 'We could pay in instalments from the reserve fund, with no extra levy.', 2, 'Solution pragmatique.', 'Practical solution.'),
        O('Pues que paguen, que es por su bien.', 'Eh bien qu’ils paient, c’est pour leur bien.', 'Well they’ll have to pay, it’s for their own good.', 0, 'Manque d’empathie.', 'Lacks empathy.') ] },
      { pnj: D('¿Y quién se encarga del mantenimiento? No quiero líos con el tejado.', 'Et qui s’occupe de l’entretien ? Je ne veux pas d’ennuis avec le toit.', 'And who handles maintenance? I don’t want trouble with the roof.'), options: [
        O('La empresa instaladora ofrece diez años de garantía y revisiones anuales incluidas.', 'L’entreprise d’installation offre dix ans de garantie et des révisions annuelles comprises.', 'The installer offers a ten-year warranty with annual inspections included.', 2, 'Rassurant.', 'Reassuring.'),
        O('He pedido tres presupuestos; podemos comparar las condiciones antes de decidir.', 'J’ai demandé trois devis ; on peut comparer les conditions avant de décider.', 'I’ve got three quotes; we can compare terms before deciding.', 2, 'Sérieux et transparent.', 'Serious and transparent.'),
        O('Nadie, las placas se arreglan solas.', 'Personne, les panneaux se réparent tout seuls.', 'Nobody, the panels fix themselves.', 0, 'Pas crédible.', 'Not credible.') ] },
      { pnj: D('Hmm… Me lo has puesto difícil para decir que no. ¿Qué propones exactamente?', 'Hum… Tu m’as rendu la tâche difficile pour dire non. Qu’est-ce que tu proposes exactement ?', 'Hmm… You’ve made it hard to say no. What exactly do you propose?'), options: [
        O('Que votemos hoy si encargamos un estudio técnico gratuito, y decidimos en la próxima junta.', 'Qu’on vote aujourd’hui pour commander une étude technique gratuite, et qu’on décide à la prochaine réunion.', 'That we vote today on commissioning a free technical study, and decide at the next meeting.', 2, 'Proposition prudente qui peut rallier tout le monde.', 'A cautious proposal everyone can back.'),
        O('Propongo someterlo a votación ahora mismo, con toda la información sobre la mesa.', 'Je propose de le soumettre au vote tout de suite, avec toutes les informations sur la table.', 'I propose putting it to a vote right now, with all the information on the table.', 2, 'Direct et clair.', 'Direct and clear.'),
        O('Que lo decida usted solo.', 'Que vous décidiez seul.', 'That you decide on your own.', 1, 'Une copropriété décide ensemble !', 'An owners’ association decides together!') ] },
    ],
    fin: D('Está bien. Votos a favor… ¡mayoría! Se aprueba el estudio. Buen trabajo, vecino.', 'Très bien. Votes pour… majorité ! L’étude est approuvée. Bon travail, voisin.', 'Very well. Votes in favour… majority! The study is approved. Good work, neighbour.') });

  sim({ id: 'reportaje-chiloe', niveau: 'B2', drapeau: '🇨🇱', decor: '🏝️', voix: 'es-CL', lieu: 'Chiloé',
    titre: T('Reportage sur le tourisme à Chiloé', 'Reporting on tourism in Chiloé'), es: 'Entrevista a una vecina de Castro',
    contexte: T('Tu écris un reportage sur l’île de Chiloé, au Chili. Tu interroges une habitante qui tient une petite pension dans une maison sur pilotis.', 'You’re writing a report on the island of Chiloé, in Chile. You interview a local woman who runs a guest house in a stilt house.'),
    objectif: T('Obtenir son avis sur les effets du tourisme : avantages, problèmes et solutions.', 'Get her views on the effects of tourism: benefits, problems and solutions.'),
    pnj: { nom: 'Rosa', emoji: '👩🏽', role: T('propriétaire d’une pension', 'guest house owner') },
    etapes: [
      { pnj: D('Pase, pase, está helado afuera. ¿Así que usted escribe para una revista?', 'Entrez, entrez, il fait glacial dehors. Alors vous écrivez pour un magazine ?', 'Come in, it’s freezing out. So you write for a magazine?'), options: [
        O('Sí, para una revista de viajes. Me gustaría saber cómo ha cambiado Castro con el turismo.', 'Oui, pour un magazine de voyage. J’aimerais savoir comment Castro a changé avec le tourisme.', 'Yes, a travel magazine. I’d like to know how Castro has changed with tourism.', 2, 'Tu poses le cadre clairement.', 'You set the scene clearly.'),
        O('Así es. Gracias por recibirme. ¿Le importa si grabo la conversación?', 'C’est ça. Merci de me recevoir. Ça vous dérange si j’enregistre ?', 'That’s right. Thanks for having me. Do you mind if I record?', 2, 'Professionnel et respectueux.', 'Professional and respectful.'),
        O('Sí. ¿Dónde está el wifi?', 'Oui. Où est le wifi ?', 'Yes. Where’s the wifi?', 0, 'Pas la priorité dans un entretien !', 'Not the priority in an interview!') ] },
      { pnj: D('Uf, ha cambiado harto. Antes venían cuatro mochileros; ahora llegan buses llenos en verano. A mí me ha permitido vivir de la pensión.', 'Ouf, ça a beaucoup changé. Avant, il venait quatre routards ; maintenant, des bus pleins arrivent en été. Ça m’a permis de vivre de ma pension.', 'Oh, it’s changed a lot. Before, a handful of backpackers came; now full coaches arrive in summer. It’s let me make a living from the guest house.'), options: [
        O('O sea que el impacto económico ha sido positivo. ¿Y hay algún aspecto que le preocupe?', 'Donc l’impact économique a été positif. Et y a-t-il un aspect qui vous inquiète ?', 'So the economic impact has been positive. Is there anything that worries you?', 2, 'Reformulation et relance : technique de journaliste.', 'Rephrasing and follow-up: good interviewing technique.'),
        O('¿Cree que los jóvenes se quedan más en la isla gracias al turismo?', 'Vous pensez que les jeunes restent davantage sur l’île grâce au tourisme ?', 'Do you think young people stay on the island more thanks to tourism?', 2, 'Question pertinente.', 'Relevant question.'),
        O('Qué bien. Bueno, adiós.', 'Très bien. Bon, au revoir.', 'Great. Well, bye.', 0, 'L’entretien vient à peine de commencer !', 'The interview has barely begun!') ] },
      { pnj: D('Me preocupa que los arriendos suban y que la gente de aquí ya no pueda pagar. Y la basura en las playas, también.', 'Ça m’inquiète que les loyers augmentent et que les gens d’ici ne puissent plus payer. Et les déchets sur les plages, aussi.', 'I’m worried rents are going up and local people can’t afford them. And the rubbish on the beaches, too.'), options: [
        O('¿Qué medidas cree que deberían tomar las autoridades para evitarlo?', 'Quelles mesures les autorités devraient-elles prendre, selon vous, pour l’éviter ?', 'What measures do you think the authorities should take to prevent it?', 2, 'Tu cherches des solutions : très bien.', 'You look for solutions: very good.'),
        O('Es un problema que he visto en otros destinos. ¿Los vecinos se están organizando?', 'C’est un problème que j’ai vu dans d’autres destinations. Les habitants s’organisent-ils ?', 'It’s a problem I’ve seen elsewhere. Are residents organising?', 2, 'Bonne mise en perspective.', 'Good perspective.'),
        O('Bueno, eso es culpa de los chilotes.', 'Bon, c’est la faute des Chilotes.', 'Well, that’s the locals’ fault.', 0, 'Jugement déplacé.', 'Inappropriate judgement.') ] },
      { pnj: D('Yo creo que hay que limitar las casas de alquiler turístico y cobrar una pequeña tasa al visitante para limpiar. ¿Va a poner eso en su artículo?', 'Je crois qu’il faut limiter les locations touristiques et faire payer une petite taxe aux visiteurs pour le nettoyage. Vous allez mettre ça dans votre article ?', 'I think we should limit holiday lets and charge visitors a small fee for cleaning. Will you put that in your article?'), options: [
        O('Por supuesto. Su testimonio refleja muy bien el dilema entre desarrollo y preservación.', 'Bien sûr. Votre témoignage illustre très bien le dilemme entre développement et préservation.', 'Of course. Your account captures the dilemma between development and preservation very well.', 2, 'Belle conclusion.', 'Lovely conclusion.'),
        O('Sí, y le enviaré el texto antes de publicarlo para que lo revise.', 'Oui, et je vous enverrai le texte avant publication pour que vous le relisiez.', 'Yes, and I’ll send you the text before publishing so you can check it.', 2, 'Éthique journalistique.', 'Journalistic ethics.'),
        O('No, solo voy a hablar de los paisajes.', 'Non, je vais seulement parler des paysages.', 'No, I’ll only talk about the scenery.', 1, 'Dommage, son point de vue est précieux.', 'Shame, her view is valuable.') ] },
    ],
    fin: D('¡Qué bueno! Ahora tómese un cafecito con milcao antes de irse, que hace frío.', 'Très bien ! Maintenant prenez un petit café avec un milcao avant de partir, il fait froid.', 'Great! Now have a coffee and a milcao before you go, it’s cold.') });

  // ------------------------------------------------------------ C1
  sim({ id: 'comite-etica-buenosaires', niveau: 'C1', drapeau: '🇦🇷', decor: '🧬', voix: 'es-AR', lieu: 'Buenos Aires',
    titre: T('Au comité d’éthique', 'At the ethics committee'), es: 'Deliberación sobre un ensayo clínico',
    contexte: T('Tu sièges au comité d’éthique d’un hôpital de Buenos Aires. Un laboratoire veut lancer un essai clinique sur des patients âgés. La présidente te demande ton avis.', 'You sit on the ethics committee of a Buenos Aires hospital. A drug company wants to run a clinical trial on elderly patients. The chair asks for your opinion.'),
    objectif: T('Analyser le protocole, soulever les problèmes de consentement et proposer des conditions.', 'Analyse the protocol, raise consent issues and propose conditions.'),
    pnj: { nom: 'Dra. Galván', emoji: '👩🏻‍⚕️', role: T('présidente du comité', 'committee chair') },
    etapes: [
      { pnj: D('Usted leyó el protocolo. ¿Cuál es su valoración general?', 'Vous avez lu le protocole. Quelle est votre évaluation générale ?', 'You’ve read the protocol. What’s your overall assessment?'), options: [
        O('El diseño es sólido desde el punto de vista científico, pero me inquietan varios aspectos relativos al consentimiento informado.', 'La conception est solide sur le plan scientifique, mais plusieurs aspects relatifs au consentement éclairé m’inquiètent.', 'The design is scientifically sound, but several aspects of informed consent concern me.', 2, 'Nuancé et structuré.', 'Nuanced and structured.'),
        O('Sin perjuicio de su interés terapéutico, considero que el protocolo, tal como está, no garantiza suficientemente la protección de los participantes.', 'Sans préjudice de son intérêt thérapeutique, je considère que le protocole, en l’état, ne garantit pas suffisamment la protection des participants.', 'Notwithstanding its therapeutic value, I believe the protocol, as it stands, doesn’t sufficiently protect participants.', 2, 'Registre soutenu impeccable.', 'Impeccable formal register.'),
        O('Está bien, firmemos y vamos a almorzar.', 'C’est bon, signons et allons déjeuner.', 'It’s fine, let’s sign and go to lunch.', 0, 'Un comité d’éthique exige plus de rigueur.', 'An ethics committee requires more rigour.') ] },
      { pnj: D('Precise, por favor. ¿Qué le preocupa del consentimiento?', 'Précisez, s’il vous plaît. Qu’est-ce qui vous préoccupe dans le consentement ?', 'Please be specific. What concerns you about consent?'), options: [
        O('Una parte de los pacientes presenta deterioro cognitivo leve; habría que prever una evaluación de su capacidad y, en su caso, el consentimiento de un representante legal.', 'Une partie des patients présente un léger déclin cognitif ; il faudrait prévoir une évaluation de leur capacité et, le cas échéant, le consentement d’un représentant légal.', 'Some patients have mild cognitive impairment; their capacity should be assessed and, where needed, a legal representative should consent.', 2, 'Argument précis et juridiquement fondé.', 'Precise, legally grounded argument.'),
        O('El formulario tiene doce páginas de jerga técnica; dudo que un paciente de ochenta años pueda comprender realmente a qué se compromete.', 'Le formulaire fait douze pages de jargon technique ; je doute qu’un patient de quatre-vingts ans puisse vraiment comprendre à quoi il s’engage.', 'The form is twelve pages of jargon; I doubt an eighty-year-old patient can truly understand what they’re agreeing to.', 2, 'Observation concrète et pertinente.', 'Concrete, relevant observation.'),
        O('Que los viejos no entienden nada.', 'Que les vieux ne comprennent rien.', 'That old people don’t understand anything.', 0, 'Formulation irrespectueuse et inexacte.', 'Disrespectful and inaccurate.') ] },
      { pnj: D('El laboratorio argumenta que retrasar el ensayo privaría a muchos pacientes de un tratamiento prometedor. ¿Qué responde?', 'Le laboratoire fait valoir que retarder l’essai priverait de nombreux patients d’un traitement prometteur. Que répondez-vous ?', 'The company argues that delaying the trial would deprive many patients of a promising treatment. Your response?'), options: [
        O('Es un argumento atendible, pero el beneficio potencial nunca justifica rebajar las garantías éticas; las modificaciones que propongo no requieren más de unas semanas.', 'C’est un argument recevable, mais le bénéfice potentiel ne justifie jamais d’abaisser les garanties éthiques ; les modifications que je propose ne demandent que quelques semaines.', 'It’s a fair point, but potential benefit never justifies lowering ethical safeguards; my proposed changes need only a few weeks.', 2, 'Tu concèdes puis tu réfutes : rhétorique C1.', 'Concede then rebut: C1 rhetoric.'),
        O('Precisamente porque el tratamiento es prometedor, conviene que los resultados sean inobjetables; un ensayo cuestionado éticamente podría invalidarse después.', 'Justement parce que le traitement est prometteur, il convient que les résultats soient irréprochables ; un essai contesté sur le plan éthique pourrait être invalidé ensuite.', 'Precisely because the treatment is promising, the results must be unimpeachable; an ethically contested trial could later be invalidated.', 2, 'Retournement habile de l’argument.', 'Clever reversal of the argument.'),
        O('No me importa lo que diga el laboratorio.', 'Je me fiche de ce que dit le laboratoire.', 'I don’t care what the company says.', 0, 'Il faut argumenter, pas rejeter.', 'You need to argue, not dismiss.') ] },
      { pnj: D('Bien. ¿Cuál sería entonces su recomendación formal al comité?', 'Bien. Quelle serait alors votre recommandation formelle au comité ?', 'Good. What would your formal recommendation to the committee be?'), options: [
        O('Propongo una aprobación condicionada: formulario simplificado, evaluación de capacidad, y un seguimiento independiente de los efectos adversos.', 'Je propose une approbation conditionnelle : formulaire simplifié, évaluation de la capacité, et un suivi indépendant des effets indésirables.', 'I propose conditional approval: a simplified form, capacity assessment and independent monitoring of adverse effects.', 2, 'Recommandation claire et équilibrée.', 'Clear, balanced recommendation.'),
        O('Recomiendo devolver el protocolo al promotor con nuestras observaciones y reexaminarlo en la próxima sesión.', 'Je recommande de renvoyer le protocole au promoteur avec nos observations et de le réexaminer à la prochaine séance.', 'I recommend returning the protocol to the sponsor with our comments and reviewing it at the next session.', 2, 'Position prudente et bien formulée.', 'Prudent, well-phrased position.'),
        O('Rechazarlo para siempre.', 'Le rejeter pour toujours.', 'Reject it forever.', 1, 'Trop radical : des corrections suffisent.', 'Too radical: corrections would suffice.') ] },
    ],
    fin: D('Muy bien argumentado. Que conste en acta su propuesta; la someteremos a votación.', 'Très bien argumenté. Que votre proposition figure au procès-verbal ; nous la soumettrons au vote.', 'Very well argued. Let your proposal be minuted; we’ll put it to a vote.') });

  sim({ id: 'agua-mineria-lapaz', niveau: 'C1', drapeau: '🇧🇴', decor: '💧', voix: 'es-BO', lieu: 'La Paz',
    titre: T('Négociation sur l’eau et la mine', 'Negotiating water and mining'), es: 'Mesa de diálogo sobre el agua',
    contexte: T('Tu es médiateur dans une table de dialogue à La Paz entre une communauté aymara et une entreprise minière qui veut agrandir une mine près d’un cours d’eau. Le porte-parole de la communauté prend la parole.', 'You’re mediating a dialogue in La Paz between an Aymara community and a mining company that wants to expand a mine near a river. The community spokesman speaks first.'),
    objectif: T('Reformuler les positions, faire émerger les intérêts communs et proposer un mécanisme de suivi.', 'Rephrase the positions, bring out shared interests and propose a monitoring mechanism.'),
    pnj: { nom: 'Don Felipe Mamani', emoji: '👨🏽', role: T('porte-parole de la communauté', 'community spokesman') },
    etapes: [
      { pnj: D('Hermano mediador, nuestra comunidad vive del agua de ese río. Si la mina se amplía, ¿quién nos garantiza que no la va a contaminar?', 'Frère médiateur, notre communauté vit de l’eau de cette rivière. Si la mine s’agrandit, qui nous garantit qu’elle ne va pas la polluer ?', 'Brother mediator, our community lives off that river’s water. If the mine expands, who guarantees it won’t pollute it?'), options: [
        O('Si le entiendo bien, su preocupación central no es la mina en sí, sino la calidad y la cantidad del agua de la que depende la comunidad.', 'Si je vous comprends bien, votre préoccupation centrale n’est pas la mine en soi, mais la qualité et la quantité de l’eau dont dépend la communauté.', 'If I understand correctly, your core concern isn’t the mine itself but the quality and quantity of water the community depends on.', 2, 'Reformulation qui distingue position et intérêt.', 'A rephrasing that separates position from interest.'),
        O('Su inquietud es totalmente legítima y será el eje de esta mesa de diálogo.', 'Votre inquiétude est tout à fait légitime et sera l’axe de cette table de dialogue.', 'Your concern is entirely legitimate and will be the focus of this dialogue.', 2, 'Tu valides sans prendre parti.', 'You validate without taking sides.'),
        O('La empresa dice que no pasa nada, así que tranquilo.', 'L’entreprise dit qu’il n’y a pas de problème, alors restez calme.', 'The company says it’s fine, so relax.', 0, 'Un médiateur doit rester neutre.', 'A mediator must stay neutral.') ] },
      { pnj: D('Exacto. Ya en los noventa otra empresa nos prometió lo mismo y los relaves mataron a las llamas. No confiamos.', 'Exactement. Déjà dans les années quatre-vingt-dix, une autre entreprise nous a promis la même chose et les résidus ont tué les lamas. Nous n’avons pas confiance.', 'Exactly. Back in the nineties another company promised the same and the tailings killed the llamas. We don’t trust them.'), options: [
        O('Esa experiencia explica la desconfianza, y cualquier acuerdo tendrá que incluir garantías verificables por la propia comunidad, no solo promesas.', 'Cette expérience explique la méfiance, et tout accord devra inclure des garanties vérifiables par la communauté elle-même, pas seulement des promesses.', 'That experience explains the mistrust, and any agreement must include guarantees the community itself can verify, not just promises.', 2, 'Tu transformes la méfiance en exigence constructive.', 'You turn mistrust into a constructive requirement.'),
        O('¿Qué tipo de garantía les permitiría recuperar cierta confianza?', 'Quel type de garantie vous permettrait de retrouver une certaine confiance ?', 'What kind of guarantee would let you regain some trust?', 2, 'Question ouverte orientée solution.', 'Open, solution-focused question.'),
        O('Eso fue hace mucho; hay que pasar página.', 'C’était il y a longtemps ; il faut tourner la page.', 'That was long ago; you need to move on.', 0, 'Tu minimises un traumatisme réel.', 'You’re dismissing real harm.') ] },
      { pnj: D('Queremos tomar muestras nosotros mismos, con técnicos de confianza, y que la empresa pague. Y si hay contaminación, que se pare todo.', 'Nous voulons prélever des échantillons nous-mêmes, avec des techniciens de confiance, et que l’entreprise paie. Et s’il y a pollution, que tout s’arrête.', 'We want to take samples ourselves, with trusted technicians, paid for by the company. And if there’s pollution, everything stops.'), options: [
        O('Propongo trasladar a la empresa la idea de un monitoreo ambiental participativo, financiado por ella pero gestionado por un comité mixto con la universidad.', 'Je propose de soumettre à l’entreprise l’idée d’une surveillance environnementale participative, financée par elle mais gérée par un comité mixte avec l’université.', 'I propose putting to the company the idea of participatory environmental monitoring, funded by them but run by a joint committee with the university.', 2, 'Mécanisme concret et équilibré.', 'Concrete, balanced mechanism.'),
        O('Es una propuesta razonable. Para que sea aceptable para ambas partes, convendría definir de antemano umbrales claros que activen la suspensión.', 'C’est une proposition raisonnable. Pour qu’elle soit acceptable par les deux parties, il conviendrait de définir à l’avance des seuils clairs qui déclenchent la suspension.', 'That’s reasonable. To make it acceptable to both sides, clear thresholds triggering suspension should be defined in advance.', 2, 'Tu rends la demande opérationnelle.', 'You make the demand workable.'),
        O('Eso es imposible, la empresa nunca aceptará.', 'C’est impossible, l’entreprise n’acceptera jamais.', 'That’s impossible, the company will never agree.', 0, 'Tu fermes la porte avant même de demander.', 'You shut the door before even asking.') ] },
      { pnj: D('Si la empresa acepta eso por escrito, la comunidad podría sentarse a hablar de la ampliación. Pero por escrito, ¿eh?', 'Si l’entreprise accepte ça par écrit, la communauté pourrait s’asseoir pour parler de l’agrandissement. Mais par écrit, hein ?', 'If the company agrees to that in writing, the community could sit down to discuss the expansion. But in writing, eh?'), options: [
        O('Entendido. Redactaré un acta con estos puntos para que ambas partes la revisen antes de la próxima sesión.', 'Entendu. Je rédigerai un procès-verbal avec ces points pour que les deux parties le relisent avant la prochaine séance.', 'Understood. I’ll draft minutes with these points for both parties to review before the next session.', 2, 'Clôture professionnelle.', 'Professional close.'),
        O('Desde luego. Un compromiso firmado y con seguimiento público es la mejor garantía para todos.', 'Bien sûr. Un engagement signé et suivi publiquement est la meilleure garantie pour tous.', 'Of course. A signed commitment with public follow-up is the best guarantee for everyone.', 2, 'Tu renforces la confiance.', 'You build trust.'),
        O('Con un apretón de manos basta.', 'Une poignée de main suffit.', 'A handshake is enough.', 1, 'Vu l’historique, l’écrit est indispensable.', 'Given the history, writing is essential.') ] },
    ],
    fin: D('Jallalla. Así sí podemos dialogar. Gracias por escucharnos de verdad.', 'Jallalla. Comme ça, oui, nous pouvons dialoguer. Merci de nous avoir vraiment écoutés.', 'Jallalla. Now we can talk. Thank you for truly listening to us.') });
})();
