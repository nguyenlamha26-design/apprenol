// Conversations 3D (7) : dix scènes sur les thèmes de vocab-plus-37.js. Format : voir simulations-16.js.
(function () {
  const N = window.sim3d;

  N('calle-helado-3d', 'A1', '🇪🇸', '🍦', 'es-ES', 'Valencia', 'calle', 'Deux boules, s’il vous plaît|Two scoops, please', 'Dos bolas, por favor',
    'Il fait très chaud. Une marchande vend des glaces artisanales sur la place.|It’s very hot. A woman is selling home-made ice cream in the square.', 'Choisir tes parfums, demander à goûter et payer.|Choose your flavours, ask for a taste and pay.', 'Amparo|👩|marchande de glaces|ice-cream seller', `
    V el helado|la glace (dessert)|ice cream|🍦; fresa|bourgeois, snob (Mexique)|posh, preppy (Mexico)|🍓; el limón|le citron|lemon|🍋; el coco|la noix de coco|coconut|🥥; la cucharita|la petite cuillère|the small spoon|🥄; la servilleta|la serviette de table|napkin|🧻
    P ¡Hola! ¿Qué te pongo?|Salut ! Qu’est-ce que je te sers ?|Hi! What can I get you?
    2 Un helado de dos bolas, por favor.|Une glace à deux boules, s’il vous plaît.|A two-scoop ice cream, please.|Parfait : « un helado de dos bolas ».|Perfect: “un helado de dos bolas”.
    1 Dos helado, por favor.|Deux glace, s’il vous plaît.|Two ice cream, please.|Au pluriel : « dos helados ». Pour deux boules : « dos bolas ».|Plural: “dos helados”. For two scoops: “dos bolas”.
    0 Tengo dos años.|J’ai deux ans.|I’m two years old.|Elle te demande ce que tu veux, pas ton âge !|She’s asking what you want, not your age!
    P Muy bien. ¿De qué sabores?|Très bien. Quels parfums ?|Very good. Which flavours?
    2 De fresa y de limón.|Fraise et citron.|Strawberry and lemon.|« De » + le parfum : très naturel.|“De” + the flavour: very natural.
    1 Fresa y limones.|Fraise et citrons.|Strawberry and lemons.|Le parfum reste au singulier : « de limón ».|The flavour stays singular: “de limón”.
    0 De jamón y queso.|Jambon et fromage.|Ham and cheese.|Ça, c’est un sandwich !|That’s a sandwich!
    P También tengo coco. Está muy rico.|J’ai aussi noix de coco. C’est très bon.|I’ve also got coconut. It’s delicious.
    2 ¿Puedo probar un poco con la cucharita?|Je peux goûter un peu avec la petite cuillère ?|Can I try a little with the small spoon?|« ¿Puedo probar…? » : la bonne question chez un glacier.|“¿Puedo probar…?”: the right question at an ice-cream stall.
    1 ¿Probar yo?|Goûter moi ?|Try me?|Conjugue « poder » : « ¿Puedo probar? ».|Conjugate “poder”: “¿Puedo probar?”.
    0 No, el coco es un perro.|Non, le coco est un chien.|No, the coconut is a dog.|« El coco », c’est la noix de coco.|“El coco” is a coconut.
    P Claro, toma. ¿Cucurucho o vaso?|Bien sûr, tiens. Cornet ou pot ?|Sure, here. Cone or cup?
    2 En cucurucho. ¿Cuánto es?|En cornet. C’est combien ?|In a cone. How much is it?|Tu réponds et tu demandes le prix : très bien.|You answer and ask the price: very good.
    1 Cucurucho. ¿Cuánto dinero?|Cornet. Combien d’argent ?|Cone. How much money?|On te comprend. Plus naturel : « ¿Cuánto es? ».|Understood. More natural: “¿Cuánto es?”.
    0 En la mochila, gracias.|Dans le sac à dos, merci.|In the backpack, thanks.|Une glace dans un sac à dos ? Choisis cornet ou pot.|Ice cream in a backpack? Choose a cone or a cup.
    P Son tres euros. ¡Cuidado, que gotea!|Ça fait trois euros. Attention, ça goutte !|That’s three euros. Careful, it’s dripping!
    2 Aquí tiene. ¿Me da una servilleta, por favor?|Voilà. Vous me donnez une serviette, s’il vous plaît ?|Here you are. Can you give me a napkin, please?|« ¿Me da…? » : simple et poli.|“¿Me da…?”: simple and polite.
    1 Toma. Quiero servilleta.|Tiens. Je veux serviette.|Here. I want napkin.|Ajoute « una » et « por favor ».|Add “una” and “por favor”.
    0 Son las tres.|Il est trois heures.|It’s three o’clock.|« Tres euros », c’est le prix, pas l’heure.|“Tres euros” is the price, not the time.
    F Toma dos. ¡Que lo disfrutes!|Prends-en deux. Régale-toi !|Take two. Enjoy it!`);

  N('casa-maleta-3d', 'A1', '🇲🇽', '🧳', 'es-MX', 'Mérida', 'casa', 'Où est mon passeport ?|Where’s my passport?', '¿Dónde está mi pasaporte?',
    'Vous partez en voyage demain. Ton amie Renata t’aide à faire ta valise.|You’re both going on a trip tomorrow. Your friend Renata is helping you pack.', 'Dire ce que tu emportes, où sont les choses et à quelle heure vous partez.|Say what you’re taking, where things are and what time you’re leaving.', 'Renata|👩🏽|amie|friend', `
    V la maleta|la valise|suitcase|🧳; el pasaporte|le passeport|passport|🛂; la mochila|le sac à dos|backpack|🎒; el cargador|le chargeur|charger|🔌; los zapatos|les chaussures|shoes|👞; la chaqueta|la veste|jacket|🧥
    P Mañana salimos de viaje. ¿Está lista tu maleta?|Demain, on part en voyage. Ta valise est prête ?|We’re off on our trip tomorrow. Is your suitcase ready?
    2 Todavía no. ¿Me ayudas?|Pas encore. Tu m’aides ?|Not yet. Will you help me?|« Todavía no » = pas encore. Excellent.|“Todavía no” = not yet. Excellent.
    1 No está listo.|Il n’est pas prêt.|It isn’t ready.|« La maleta » est féminin : « no está lista ».|“La maleta” is feminine: “no está lista”.
    0 Sí, soy una maleta.|Oui, je suis une valise.|Yes, I am a suitcase.|« Tengo la maleta lista », plutôt !|Rather “Tengo la maleta lista”!
    P ¡Claro! ¿Qué ropa llevas?|Bien sûr ! Quels vêtements emportes-tu ?|Of course! What clothes are you taking?
    2 Llevo dos camisetas, una chaqueta y unos zapatos.|J’emporte deux t-shirts, une veste et des chaussures.|I’m taking two T-shirts, a jacket and some shoes.|Liste claire, avec les bons articles.|A clear list, with the right articles.
    1 Llevo dos camiseta y chaqueta.|J’emporte deux t-shirt et veste.|I’m taking two T-shirt and jacket.|Au pluriel : « dos camisetas », et « una chaqueta ».|Plural: “dos camisetas”, and “una chaqueta”.
    0 Llevo tres hermanos.|J’emporte trois frères.|I’m taking three brothers.|Ils ne tiennent pas dans la valise ! Parle de vêtements.|They won’t fit in the suitcase! Talk about clothes.
    P Perfecto. ¿Y dónde está tu pasaporte?|Parfait. Et où est ton passeport ?|Perfect. And where’s your passport?
    2 Está en la mochila, con el cargador.|Il est dans le sac à dos, avec le chargeur.|It’s in the backpack, with the charger.|« Estar » pour situer un objet : bravo.|“Estar” to say where something is: well done.
    1 Es en la mochila.|Il est dans le sac à dos.|It is in the backpack.|Pour le lieu : « está », pas « es ».|For location: “está”, not “es”.
    0 Mi pasaporte tiene hambre.|Mon passeport a faim.|My passport is hungry.|Dis où il est : « está en… ».|Say where it is: “está en…”.
    P Bien. Hay que levantarse temprano, ¿no?|Bien. Il faut se lever tôt, non ?|Good. We have to get up early, don’t we?
    2 Sí, el autobús sale a las seis.|Oui, le bus part à six heures.|Yes, the bus leaves at six.|« Sale a las seis » : l’heure est parfaite.|“Sale a las seis”: the time is perfect.
    1 Sí, el autobús sale en seis.|Oui, le bus part en six.|Yes, the bus leaves in six.|Pour l’heure : « a las seis ».|For the time: “a las seis”.
    0 No, el autobús es azul.|Non, le bus est bleu.|No, the bus is blue.|Elle parle de l’heure du départ.|She’s talking about the departure time.
    P ¡A las seis! Entonces, a dormir ya.|À six heures ! Alors, au lit maintenant.|At six! Then it’s bedtime now.
    2 Buenas noches. Hasta mañana, Renata.|Bonne nuit. À demain, Renata.|Good night. See you tomorrow, Renata.|Parfait pour finir la soirée.|Perfect to end the evening.
    1 Buenos noches.|Bonne nuit.|Good night.|« Noche » est féminin : « buenas noches ».|“Noche” is feminine: “buenas noches”.
    0 Buenos días.|Bonjour.|Good morning.|C’est le soir : « buenas noches ».|It’s evening: “buenas noches”.
    F ¡Hasta mañana! No olvides los boletos.|À demain ! N’oublie pas les billets.|See you tomorrow! Don’t forget the tickets.`);

  N('casa-apagon-3d', 'A2', '🇦🇷', '🕯️', 'es-AR', 'Rosario', 'casa', 'Plus de lumière !|Lights out!', '¡Se cortó la luz!',
    'Un orage éclate et le courant est coupé. Ton voisin frappe à ta porte.|A storm breaks and the power goes out. Your neighbour knocks at your door.', 'Expliquer ce qui s’est passé, prêter quelque chose et proposer d’attendre ensemble.|Explain what happened, lend something and suggest waiting together.', 'Don Raúl|👴|voisin|neighbour', `
    V la vela|la bougie|candle|🕯️; la linterna|la lampe torche|torch|🔦; la oscuridad|l’obscurité|darkness|🌑; el rayo|la foudre|lightning bolt|⚡; el trueno|le tonnerre|thunder|🔊; la nevera|le frigo|fridge|🧊
    P Perdón por molestar. ¿Vos también estás sin luz?|Pardon de déranger. Toi aussi, tu es sans courant ?|Sorry to bother you. Is your power out too?
    2 Sí, se cortó hace diez minutos.|Oui, ça a coupé il y a dix minutes.|Yes, it went off ten minutes ago.|« Hace » + durée, avec le passé : parfait.|“Hace” + a length of time, with the past: perfect.
    1 Sí, se corta desde diez minutos.|Oui, ça coupe depuis dix minutes.|Yes, it cuts off since ten minutes.|Dis « se cortó hace diez minutos ».|Say “se cortó hace diez minutos”.
    0 No, peso sesenta kilos.|Non, je pèse soixante kilos.|No, I weigh sixty kilos.|« La luz », ici, c’est l’électricité.|Here “la luz” means the electricity.
    P Creo que cayó un rayo muy cerca.|Je crois que la foudre est tombée tout près.|I think lightning struck very close by.
    2 Sí, primero vi la luz y después oí el trueno.|Oui, d’abord j’ai vu la lumière, puis j’ai entendu le tonnerre.|Yes, first I saw the light and then I heard the thunder.|« Primero… después » avec deux passés : récit très clair.|“Primero… después” with two past tenses: a very clear story.
    1 Sí, yo veía la luz y oía el trueno una vez.|Oui, je voyais la lumière et j’entendais le tonnerre une fois.|Yes, I was seeing the light and hearing the thunder once.|Action unique et finie : « vi » et « oí ».|A single, finished action: “vi” and “oí”.
    0 Sí, el rayo es mi primo.|Oui, la foudre est mon cousin.|Yes, the lightning is my cousin.|« El rayo », c’est la foudre.|“El rayo” is lightning.
    P No encuentro nada en la oscuridad. ¿Tenés una linterna?|Je ne trouve rien dans le noir. Tu as une lampe de poche ?|I can’t find anything in the dark. Do you have a torch?
    2 Tengo dos. Le presto una y también le doy una vela.|J’en ai deux. Je vous en prête une et je vous donne aussi une bougie.|I have two. I’ll lend you one and give you a candle as well.|« Le presto », « le doy » : le pronom est au bon endroit.|“Le presto”, “le doy”: the pronoun is in the right place.
    1 Tengo dos. Presto usted una.|J’en ai deux. Je prête vous une.|I have two. I lend you one.|Il faut le pronom devant : « le presto una ».|The pronoun goes first: “le presto una”.
    0 No, la linterna está en la sopa.|Non, la lampe est dans la soupe.|No, the torch is in the soup.|Propose-lui plutôt de l’aide !|Offer him some help instead!
    P Sos muy amable. ¿Y la comida de la heladera?|Tu es bien aimable. Et la nourriture du frigo ?|That’s very kind of you. And the food in the fridge?
    2 Si no abrimos la nevera, aguanta varias horas.|Si on n’ouvre pas le frigo, elle tient plusieurs heures.|If we don’t open the fridge, it’ll keep for several hours.|« Si » + présent : parfait. En Argentine, on dit aussi « heladera ».|“Si” + present: perfect. In Argentina people also say “heladera”.
    1 No abrir la nevera.|Ne pas ouvrir le frigo.|Not open the fridge.|Compris ! Au vouvoiement : « no abra la nevera ».|Understood! Politely: “no abra la nevera”.
    0 La nevera tiene frío.|Le frigo a froid.|The fridge feels cold.|C’est son travail ! Il s’inquiète pour la nourriture.|That’s its job! He’s worried about the food.
    P Tenés razón. ¿Esperamos juntos? Traigo unas facturas.|Tu as raison. On attend ensemble ? J’apporte des viennoiseries.|You’re right. Shall we wait together? I’ll bring some pastries.
    2 ¡Buena idea! Yo preparo el mate y contamos historias.|Bonne idée ! Je prépare le maté et on raconte des histoires.|Good idea! I’ll make the mate and we’ll tell stories.|Chaleureux. En Argentine, « facturas » = viennoiseries.|Warm. In Argentina, “facturas” are pastries.
    1 Bueno, ven aquí.|Bon, viens ici.|OK, come here.|Avec un voisin âgé, « pase, por favor » est plus poli.|With an older neighbour, “pase, por favor” is more polite.
    0 No pago más facturas.|Je ne paie plus de factures.|I’m not paying any more bills.|Ici, « facturas » se mange !|Here “facturas” are something you eat!
    F ¡Qué linda noche, al final! Mirá, ya volvió la luz.|Quelle belle soirée, finalement ! Regarde, le courant est revenu.|What a lovely evening after all! Look, the power’s back.`);

  N('tienda-bici-3d', 'A2', '🇨🇴', '🚲', 'es-CO', 'Bogotá', 'tienda', 'Un pneu crevé|A flat tyre', 'Se me pinchó la llanta',
    'Dimanche, jour de « ciclovía » à Bogotá. Ton vélo est en panne et tu entres dans un magasin de vélos.|It’s Sunday, “ciclovía” day in Bogotá. Your bike has broken down and you walk into a bike shop.', 'Expliquer la panne, demander le prix et l’heure.|Explain the problem, ask about the price and the time.', 'Wilson|👨🏽‍🔧|mécanicien vélo|bike mechanic', `
    V la rueda|la roue|wheel|🛞; la cadena|la chaîne|chain|⛓️; el freno|le frein|brake|🛑; el casco|le casque|helmet|⛑️; el taller|l’atelier|the workshop|🔧; arreglar|réparer|to fix|🛠️
    P Buenos días. ¿En qué le puedo ayudar?|Bonjour. En quoi puis-je vous aider ?|Good morning. How can I help you?
    2 Se me pinchó una rueda. ¿La puede arreglar?|J’ai crevé un pneu. Vous pouvez le réparer ?|I’ve got a flat tyre. Can you repair it?|« Se me pinchó » : la tournure exacte pour un accident.|“Se me pinchó”: the exact phrasing for a mishap.
    1 Mi rueda está mal.|Ma roue va mal.|My wheel is bad.|Compris. Plus précis : « se me pinchó una rueda ».|Understood. More precise: “se me pinchó una rueda”.
    0 Quiero dos ruedas fritas.|Je veux deux roues frites.|I want two fried wheels.|Ici, on répare, on ne cuisine pas !|They repair things here, they don’t cook!
    P Claro. ¿Tiene otro problema la bicicleta?|Bien sûr. Le vélo a un autre problème ?|Sure. Is anything else wrong with the bike?
    2 Sí, la cadena se sale y el freno hace ruido.|Oui, la chaîne saute et le frein fait du bruit.|Yes, the chain comes off and the brake makes a noise.|Deux problèmes, deux phrases courtes : idéal.|Two problems, two short sentences: ideal.
    1 Sí, cadena no bien.|Oui, chaîne pas bien.|Yes, chain not good.|Ajoute l’article et le verbe : « la cadena no va bien ».|Add the article and verb: “la cadena no va bien”.
    0 Sí, está triste.|Oui, il est triste.|Yes, it’s sad.|Il parle d’un problème mécanique.|He means a mechanical problem.
    P Lo reviso todo. Son treinta mil pesos.|Je vérifie tout. Ça fait trente mille pesos.|I’ll check everything. That’s thirty thousand pesos.
    2 Está bien. ¿Cuánto tarda?|D’accord. Ça prend combien de temps ?|That’s fine. How long will it take?|« ¿Cuánto tarda? » : court et exact.|“¿Cuánto tarda?”: short and exact.
    1 Bien. ¿Cuánto tiempo es?|Bien. C’est combien de temps ?|OK. How much time is it?|Avec une réparation, on dit « ¿cuánto tarda? ».|For a repair, say “¿cuánto tarda?”.
    0 Tengo treinta mil años.|J’ai trente mille ans.|I’m thirty thousand years old.|C’est le prix !|That’s the price!
    P Una hora, más o menos. Hoy hay mucha gente en el taller.|Une heure, à peu près. Il y a beaucoup de monde à l’atelier aujourd’hui.|An hour, more or less. The workshop is busy today.
    2 Entonces doy una vuelta y vuelvo a las once.|Alors je vais faire un tour et je reviens à onze heures.|Then I’ll go for a walk and come back at eleven.|« Dar una vuelta » : expression très courante.|“Dar una vuelta” is a very common expression.
    1 Bien, yo volver después.|Bien, moi revenir après.|OK, I come back later.|Conjugue : « vuelvo después ».|Conjugate: “vuelvo después”.
    0 Mi taller tiene hambre.|Mon atelier a faim.|My workshop is hungry.|Dis-lui quand tu reviens.|Tell him when you’ll be back.
    P Perfecto. ¿No tiene casco?|Parfait. Vous n’avez pas de casque ?|Perfect. Don’t you have a helmet?
    2 No, lo dejé en casa. ¿Tiene alguno barato?|Non, je l’ai laissé à la maison. Vous en avez un pas cher ?|No, I left it at home. Do you have a cheap one?|« Lo dejé » et « alguno » : deux pronoms bien choisis.|“Lo dejé” and “alguno”: two well-chosen pronouns.
    1 No, está a casa.|Non, il est à maison.|No, it’s to home.|« Está en casa » : on emploie « en ».|“Está en casa”: use “en”.
    0 No, estoy casado.|Non, je suis marié.|No, I’m married.|« Casco » = casque, « casado » = marié !|“Casco” = helmet, “casado” = married!
    F Tengo uno en oferta. Se lo muestro cuando vuelva. ¡Con mucho gusto!|J’en ai un en promotion. Je vous le montre à votre retour. Avec plaisir !|I have one on offer. I’ll show you when you get back. My pleasure!`);

  N('oficina-verano-3d', 'B1', '🇪🇸', '🏕️', 'es-ES', 'Santander', 'oficina', 'Un emploi pour l’été|A job for the summer', 'Un trabajo para el verano',
    'Une école de surf cherche des moniteurs pour ses colonies. Tu passes un entretien.|A surf school is looking for counsellors for its summer camps. You’re at the interview.', 'Parler de ton expérience, donner un exemple et poser une question sur les conditions.|Talk about your experience, give an example and ask about the conditions.', 'Begoña|👩🏻‍💼|responsable des colonies|camp manager', `
    V el campamento|la colonie, le camp|the camp|🏕️; el sueldo|le salaire|salary|💰; el turno|le service, le tour|shift, turn|🔄; la experiencia|l’expérience|the experience|⭐; el uniforme|l’uniforme|uniform|👔; el examen|l’examen|exam|📝
    P Cuéntame, ¿por qué quieres trabajar en un campamento?|Raconte-moi, pourquoi veux-tu travailler en colonie ?|Tell me, why do you want to work at a camp?
    2 Porque me encanta estar con niños y quiero pagarme los estudios.|Parce que j’adore être avec des enfants et que je veux payer mes études.|Because I love being with children and I want to pay for my studies.|Une raison personnelle et une raison pratique : convaincant.|A personal reason and a practical one: convincing.
    1 Porque necesito dinero.|Parce que j’ai besoin d’argent.|Because I need money.|Honnête, mais ajoute ce qui t’attire dans ce travail.|Honest, but add what attracts you to the job.
    0 Porque los niños no hablan.|Parce que les enfants ne parlent pas.|Because children don’t talk.|Tu n’as pas rencontré beaucoup d’enfants !|You haven’t met many children!
    P ¿Tienes experiencia con grupos de niños?|As-tu de l’expérience avec des groupes d’enfants ?|Do you have any experience with groups of children?
    2 Sí, el año pasado fui monitor en mi barrio y lo repetiría.|Oui, l’an dernier j’ai été moniteur dans mon quartier et je recommencerais.|Yes, last year I was a counsellor in my neighbourhood and I’d do it again.|Passé daté au « indefinido », puis conditionnel : bravo.|A dated past in the “indefinido”, then the conditional: well done.
    1 Sí, el año pasado he sido monitor.|Oui, l’an dernier j’ai été moniteur.|Yes, last year I have been a counsellor.|Avec « el año pasado » : « fui monitor ».|With “el año pasado”: “fui monitor”.
    0 No, trabajo con los codos.|Non, je travaille avec les coudes.|No, I work with my elbows.|Parle de ton expérience, même petite.|Talk about your experience, even if it’s small.
    P ¿Y qué harías si un niño quisiera volver a su casa?|Et que ferais-tu si un enfant voulait rentrer chez lui ?|And what would you do if a child wanted to go home?
    2 Lo escucharía con calma y le propondría una actividad tranquila.|Je l’écouterais calmement et je lui proposerais une activité tranquille.|I’d listen to him calmly and suggest a quiet activity.|Conditionnel et pronoms « lo / le » impeccables.|Conditional and the pronouns “lo / le” are flawless.
    1 Le digo que no llora.|Je lui dis qu’il ne pleure pas.|I tell him he isn’t crying.|Après « decir que » pour un ordre : « que no llore ». Et montre un peu d’écoute.|After “decir que” for a command: “que no llore”. And show some empathy.
    0 Me iría yo a mi casa.|C’est moi qui rentrerais chez moi.|I’d go home myself.|Le moniteur doit rester !|The counsellor has to stay!
    P Muy buena respuesta. ¿Tienes alguna pregunta?|Très bonne réponse. As-tu des questions ?|Very good answer. Do you have any questions?
    2 Sí, me gustaría saber cuál es el sueldo y cómo son los turnos.|Oui, j’aimerais savoir quel est le salaire et comment sont les horaires.|Yes, I’d like to know what the pay is and how the shifts work.|Question indirecte polie : très professionnel.|A polite indirect question: very professional.
    1 ¿Cuánto me pagas?|Combien tu me paies ?|How much do you pay me?|Un peu direct. « ¿Cuál es el sueldo? » passe mieux.|A bit direct. “¿Cuál es el sueldo?” sounds better.
    0 ¿Hay niños en el campamento?|Y a-t-il des enfants dans la colonie ?|Are there children at the camp?|Il y en a cinquante ! Pose une question sur les conditions.|There are fifty of them! Ask about the conditions.
    P Mil doscientos al mes, con comida y uniforme. ¿Cuándo podrías empezar?|Mille deux cents par mois, repas et uniforme compris. Quand pourrais-tu commencer ?|Twelve hundred a month, with meals and uniform. When could you start?
    2 En cuanto termine los exámenes, a finales de junio.|Dès que j’aurai fini mes examens, fin juin.|As soon as I finish my exams, at the end of June.|« En cuanto » + subjonctif pour le futur : excellent.|“En cuanto” + subjunctive for the future: excellent.
    1 Cuando termino los exámenes.|Quand je finis mes examens.|When I finish my exams.|Pour le futur : « cuando termine ».|For the future: “cuando termine”.
    0 Empecé ayer.|J’ai commencé hier.|I started yesterday.|Quel enthousiasme, mais elle ne t’a pas encore engagé !|Such enthusiasm, but she hasn’t hired you yet!
    F Encaja perfectamente. ¡Bienvenido al equipo! Trae crema para el sol.|C’est parfait. Bienvenue dans l’équipe ! Apporte de la crème solaire.|That fits perfectly. Welcome to the team! Bring some sun cream.`);

  N('calle-perro-3d', 'B1', '🇨🇱', '🐶', 'es-CL', 'Valparaíso', 'calle', 'Un chien cherche une famille|A dog looking for a family', 'Un perro busca familia',
    'Un refuge organise une journée d’adoption sur la place. Un chien noir te regarde.|A shelter is holding an adoption day in the square. A black dog is looking at you.', 'Poser les bonnes questions et montrer que tu peux t’occuper d’un chien.|Ask the right questions and show that you can look after a dog.', 'Antonia|👩🏻|bénévole du refuge|shelter volunteer', `
    V la carretera|la route|road|🛣️; la correa|la laisse|lead, leash|🦮; la compañía|la compagnie|company, companionship|👫; abandonar|abandonner|to abandon|💔; cariñoso|affectueux|affectionate|💕; el paseo|la promenade|the walk|🚶
    P Hola, veo que te gusta Copito. Lo encontramos en la carretera.|Salut, je vois que Copito te plaît. On l’a trouvé sur la route.|Hi, I see you like Copito. We found him on the road.
    2 Pobrecito. ¿Lo habían abandonado?|Le pauvre. On l’avait abandonné ?|Poor thing. Had he been abandoned?|Plus-que-parfait bien placé, avant l’autre action.|Well-placed pluperfect, before the other action.
    1 ¿Alguien abandona el perro?|Quelqu’un abandonne le chien ?|Does somebody abandon the dog?|C’est passé : « ¿lo habían abandonado? ».|It’s in the past: “¿lo habían abandonado?”.
    0 ¿Y conducía él?|Et c’est lui qui conduisait ?|And was he driving?|Un chien au volant ? Demande plutôt son histoire.|A dog at the wheel? Ask about his story instead.
    P Creemos que sí. Al principio no se fiaba de nadie.|Nous pensons que oui. Au début, il ne faisait confiance à personne.|We think so. At first he didn’t trust anyone.
    2 ¿Y ahora es cariñoso con la gente?|Et maintenant, il est affectueux avec les gens ?|And is he affectionate with people now?|Bonne question, et « ser cariñoso con » est juste.|A good question, and “ser cariñoso con” is right.
    1 ¿Y ahora está bueno?|Et maintenant, il est bon ?|And now he is good?|Attention : « es bueno » = gentil ; « está bueno » = délicieux !|Careful: “es bueno” = kind; “está bueno” = tasty!
    0 Yo tampoco tengo carretera.|Moi non plus, je n’ai pas de route.|I don’t have a road either.|Elle te parle du caractère du chien.|She’s telling you about the dog’s character.
    P Muchísimo. Pero necesita compañía. ¿Vives solo?|Énormément. Mais il a besoin de compagnie. Tu vis seul ?|Very much so. But he needs company. Do you live alone?
    2 No, vivo con mi hermana, así que siempre habrá alguien en casa.|Non, je vis avec ma sœur, donc il y aura toujours quelqu’un à la maison.|No, I live with my sister, so there will always be somebody at home.|Tu rassures la bénévole avec « así que » + futur.|You reassure her with “así que” + future.
    1 No, vivo con hermana.|Non, je vis avec sœur.|No, I live with sister.|Ajoute « mi hermana », et explique qui restera avec lui.|Say “mi hermana”, and explain who will stay with him.
    0 Sí, y trabajo quince horas al día.|Oui, et je travaille quinze heures par jour.|Yes, and I work fifteen hours a day.|Pauvre Copito, toujours seul !|Poor Copito, always alone!
    P Me alegro. ¿Qué harás con él durante las vacaciones?|Tant mieux. Que feras-tu de lui pendant les vacances ?|I’m glad. What will you do with him during the holidays?
    2 Me lo llevaré, y si no puedo, lo cuidará mi hermana.|Je l’emmènerai, et si je ne peux pas, ma sœur s’en occupera.|I’ll take him with me, and if I can’t, my sister will look after him.|Tu as un plan A et un plan B : elle sourit.|You have a plan A and a plan B: she smiles.
    1 Él viene conmigo si puedo.|Il vient avec moi si je peux.|He comes with me if I can.|Bien ! Prévois aussi l’autre cas : « si no, … ».|Good! Plan for the other case too: “si no, …”.
    0 Lo dejaré en la carretera.|Je le laisserai sur la route.|I’ll leave him on the road.|Surtout pas ! C’est son histoire qu’il faut éviter.|Definitely not! That’s exactly what must not happen again.
    P Entonces, ¿quieres dar un paseo con él antes de decidir?|Alors, tu veux faire une promenade avec lui avant de décider ?|So, would you like to take him for a walk before deciding?
    2 Me encantaría. ¿Me dejas la correa?|J’adorerais. Tu me passes la laisse ?|I’d love to. Can I have the lead?|« Me encantaría » : enthousiaste et poli.|“Me encantaría”: enthusiastic and polite.
    1 Sí, quiero caminar el perro.|Oui, je veux marcher le chien.|Yes, I want to walk the dog.|On dit « pasear al perro » ou « sacar al perro ».|Say “pasear al perro” or “sacar al perro”.
    0 No, que vaya en taxi.|Non, qu’il prenne un taxi.|No, let him take a taxi.|Il a surtout besoin d’une promenade.|What he really needs is a walk.
    F Toma. Mira cómo mueve la cola: creo que él ya te eligió a ti.|Tiens. Regarde comme il remue la queue : je crois qu’il t’a déjà choisi.|Here. Look at him wagging his tail: I think he’s already chosen you.`);

  N('mercado-rastro-3d', 'B2', '🇪🇸', '🏺', 'es-ES', 'Madrid', 'mercado', 'Une vraie antiquité ?|A genuine antique?', '¿Antigüedad o imitación?',
    'Dimanche matin aux puces. Un vendeur jure que sa lampe a cent ans. Tu as un doute.|Sunday morning at the flea market. A seller swears his lamp is a hundred years old. You have doubts.', 'Exprimer ton doute avec tact, faire baisser le prix et obtenir une garantie.|Express your doubt tactfully, bring the price down and get a guarantee.', 'Fermín|👨🏻|brocanteur|antiques seller', `
    V la lámpara|la lampe|lamp|💡; la ganga|l’aubaine|bargain|🎯; el certificado|le certificat|certificate|📜; el anticuario|l’antiquaire|the antique dealer|🧐; la falsificación|le faux|forgery|🎭; corazón|mon cœur|sweetheart|💓
    P Fíjese en esta lámpara: cien años y como nueva. Una ganga.|Regardez cette lampe : cent ans et comme neuve. Une affaire.|Look at this lamp: a hundred years old and as good as new. A bargain.
    2 Es preciosa, aunque me extraña que esté tan bien conservada.|Elle est superbe, mais je m’étonne qu’elle soit si bien conservée.|It’s beautiful, although I’m surprised it’s so well preserved.|« Me extraña que » + subjonctif : un doute tout en finesse.|“Me extraña que” + subjunctive: a very delicate way to doubt.
    1 Me extraña que está tan nueva.|Je m’étonne qu’elle est si neuve.|I’m surprised that it is so new.|Il faut le subjonctif : « que esté ».|You need the subjunctive: “que esté”.
    0 Usted también está como nuevo.|Vous aussi, vous êtes comme neuf.|You’re as good as new too.|Le compliment est drôle, mais parle de la lampe.|A funny compliment, but talk about the lamp.
    P Es que mi abuelo la cuidaba como oro en paño.|C’est que mon grand-père la gardait comme la prunelle de ses yeux.|Well, my grandfather treasured it.
    2 No lo dudo, pero ¿tiene algún documento que lo acredite?|Je n’en doute pas, mais avez-vous un document qui l’atteste ?|I don’t doubt it, but do you have any document to prove it?|Relative au subjonctif, car le document est incertain : parfait.|A relative clause in the subjunctive, as the document is uncertain: perfect.
    1 ¿Tiene un papel que dice eso?|Vous avez un papier qui dit ça ?|Do you have a paper that says that?|Document incertain : « que diga eso ».|An uncertain document: “que diga eso”.
    0 Pues que venga su abuelo a venderla.|Alors, que votre grand-père vienne la vendre.|Then let your grandfather come and sell it.|Un peu brusque. Demande plutôt une preuve.|A bit abrupt. Ask for some proof instead.
    P Papeles, papeles… Aquí se compra con el corazón. Son ciento veinte.|Des papiers, des papiers… Ici, on achète avec le cœur. C’est cent vingt.|Papers, papers… Here you buy with your heart. It’s a hundred and twenty.
    2 Sin certificado, no pagaría más de sesenta.|Sans certificat, je ne paierais pas plus de soixante.|Without a certificate, I wouldn’t pay more than sixty.|Le conditionnel rend l’offre ferme mais courtoise.|The conditional makes the offer firm but courteous.
    1 Es muy caro. Sesenta.|C’est très cher. Soixante.|It’s very expensive. Sixty.|Efficace ! Justifie ton prix pour mieux négocier.|Effective! Justify your price to bargain better.
    0 Le doy doscientos.|Je vous en donne deux cents.|I’ll give you two hundred.|En négociant, on baisse le prix, on ne le monte pas !|When you bargain, the price goes down, not up!
    P ¡Sesenta! Me arruina usted. Déjelo en noventa y no se hable más.|Soixante ! Vous me ruinez. Mettons quatre-vingt-dix et n’en parlons plus.|Sixty! You’re ruining me. Call it ninety and we’ll say no more.
    2 Ochenta, siempre que me deje devolverla si resulta ser una falsificación.|Quatre-vingts, à condition de pouvoir la rendre si c’est un faux.|Eighty, provided I can return it if it turns out to be a fake.|« Siempre que » + subjonctif : une condition en or.|“Siempre que” + subjunctive: a golden condition.
    1 Ochenta, pero si es falsa, la devuelvo.|Quatre-vingts, mais si elle est fausse, je la rends.|Eighty, but if it’s fake, I’ll return it.|Très clair. « Siempre que me deje… » serait plus diplomate.|Very clear. “Siempre que me deje…” would be more tactful.
    0 Hecho, noventa y cinco.|Marché conclu, quatre-vingt-quinze.|Done, ninety-five.|Il demandait quatre-vingt-dix !|He was asking for ninety!
    P Es usted duro de pelar. ¿Y quién va a decir si es falsa?|Vous êtes coriace. Et qui va dire si elle est fausse ?|You’re a tough one. And who’s going to say whether it’s a fake?
    2 Un anticuario de confianza. Así los dos nos quedamos tranquilos.|Un antiquaire de confiance. Comme ça, nous serons tranquilles tous les deux.|An antique dealer we trust. That way we can both relax.|Solution neutre et bénéfice pour les deux : habile.|A neutral solution that benefits both: clever.
    1 Yo lo sé bien.|Moi, je le sais bien.|I know it well.|Il faut une personne neutre : un antiquaire, par exemple.|You need someone neutral: an antique dealer, for instance.
    0 La lámpara misma.|La lampe elle-même.|The lamp itself.|Seulement si un génie en sort !|Only if a genie comes out!
    F Trato hecho: ochenta y se la envuelvo. Hacía tiempo que no disfrutaba tanto regateando.|Marché conclu : quatre-vingts et je vous l’emballe. Ça faisait longtemps que je n’avais pas autant aimé marchander.|It’s a deal: eighty, and I’ll wrap it for you. I haven’t enjoyed haggling this much in ages.`);

  N('oficina-mediacion-3d', 'B2', '🇨🇴', '🤝', 'es-CO', 'Medellín', 'oficina', 'Le mérite des autres|Taking the credit', '¿De quién fue la idea?',
    'Un collègue a présenté ton idée comme la sienne. Il vient te voir après la réunion.|A colleague presented your idea as his own. He comes to see you after the meeting.', 'Dire ce qui te gêne sans attaquer, l’écouter et trouver un accord.|Say what bothers you without attacking, listen and find an agreement.', 'Mauricio|👨🏽‍💼|collègue|colleague', `
    V el malentendido|le malentendu|misunderstanding|❓; el mérito|le mérite|the credit, merit|🏅; la reunión|la réunion|meeting|📊; el equipo|l’équipe|team|👥; el rencor|la rancune|grudge|😠; el correo|la poste|post office|📮
    P Te noto serio desde la reunión. ¿Pasa algo?|Je te trouve sérieux depuis la réunion. Il y a un problème ?|You’ve seemed serious since the meeting. Is something wrong?
    2 Sí, me molestó que no dijeras que la idea era mía.|Oui, ça m’a gêné que tu ne dises pas que l’idée était de moi.|Yes, it bothered me that you didn’t say the idea was mine.|Tu parles de ton ressenti, avec le subjonctif imparfait : excellent.|You speak about how you feel, with the imperfect subjunctive: excellent.
    1 Me molestó que no dices la verdad.|Ça m’a gêné que tu ne dis pas la vérité.|It bothered me that you don’t tell the truth.|Verbe au passé + subjonctif : « que no dijeras ».|Past verb + subjunctive: “que no dijeras”.
    0 Nada. Eres un ladrón.|Rien. Tu es un voleur.|Nothing. You’re a thief.|L’accusation ferme la discussion. Dis plutôt ce que tu ressens.|An accusation ends the discussion. Say how you feel instead.
    P Hombre, dije «hemos pensado». Creí que quedaba claro.|Enfin, j’ai dit « nous avons pensé ». Je croyais que c’était clair.|Come on, I said “we thought”. I believed it was clear.
    2 Entiendo que fuera un malentendido, pero nadie supo quién lo propuso.|Je comprends que ce soit un malentendu, mais personne n’a su qui l’avait proposé.|I understand it may have been a misunderstanding, but nobody knew who suggested it.|Tu reconnais son point de vue, puis tu maintiens le tien.|You acknowledge his view, then hold on to yours.
    1 No quedaba nada claro.|Ce n’était pas clair du tout.|It wasn’t clear at all.|Vrai, mais reconnais d’abord son intention.|True, but acknowledge his intention first.
    0 «Hemos» es un verbo.|« Hemos » est un verbe.|“Hemos” is a verb.|La grammaire attendra !|Grammar can wait!
    P Tienes razón, debí mencionarte. Me puse nervioso delante de la jefa.|Tu as raison, j’aurais dû te citer. J’étais nerveux devant la chef.|You’re right, I should have mentioned you. I got nervous in front of the boss.
    2 Te agradezco que lo reconozcas. A todos nos ha pasado.|Merci de le reconnaître. Ça nous est arrivé à tous.|I appreciate you admitting it. It’s happened to all of us.|Tu détends l’atmosphère : « agradecer que » + subjonctif.|You ease the tension: “agradecer que” + subjunctive.
    1 Gracias por decir.|Merci de dire.|Thanks for saying.|Complète : « gracias por decirlo ».|Complete it: “gracias por decirlo”.
    0 Los nervios se compran en la farmacia.|Les nerfs s’achètent en pharmacie.|You can buy nerves at the chemist’s.|Il vient de s’excuser : accueille ses excuses.|He has just apologised: accept it graciously.
    P ¿Cómo lo arreglamos? No quiero que me guardes rencor.|Comment arrange-t-on ça ? Je ne veux pas que tu m’en veuilles.|How do we fix it? I don’t want you to hold a grudge.
    2 Bastaría con que lo aclararas por correo al equipo.|Il suffirait que tu le précises par courriel à l’équipe.|It would be enough for you to clear it up in an email to the team.|Demande concrète et mesurée : « bastaría con que » + subjonctif.|A concrete, measured request: “bastaría con que” + subjunctive.
    1 Escribe un correo a todos.|Écris un courriel à tout le monde.|Write an email to everyone.|Bonne solution. Au conditionnel, elle passera mieux.|A good solution. It will go down better in the conditional.
    0 Regálame tu sueldo.|Offre-moi ton salaire.|Give me your salary.|Une réparation un peu chère ! Reste raisonnable.|A rather expensive remedy! Be reasonable.
    P Hecho, lo escribo ahora mismo. ¿Y para la próxima vez?|C’est fait, je l’écris tout de suite. Et pour la prochaine fois ?|Done, I’ll write it right now. And next time?
    2 Presentemos juntos: así el mérito será del equipo.|Présentons ensemble : ainsi, le mérite reviendra à l’équipe.|Let’s present together: that way the credit goes to the team.|Tu transformes le conflit en collaboration. Bravo !|You turn the conflict into teamwork. Bravo!
    1 La próxima vez hablo yo.|La prochaine fois, c’est moi qui parle.|Next time I’ll do the talking.|Juste, mais une solution à deux durera plus longtemps.|Fair, but a shared solution will last longer.
    0 No habrá próxima vez.|Il n’y aura pas de prochaine fois.|There won’t be a next time.|Ça ressemble à une menace ! Propose quelque chose.|That sounds like a threat! Suggest something.
    F Me gusta. Y gracias por decírmelo de frente. ¿Un tinto?|Ça me plaît. Et merci de me l’avoir dit en face. Un petit café ?|I like it. And thanks for telling me to my face. Coffee?`);

  N('cafe-restauradora-3d', 'C1', '🇪🇸', '🖼️', 'es-ES', 'Sevilla', 'cafe', 'Sous le vernis|Beneath the varnish', 'Debajo del barniz',
    'Une restauratrice du musée hésite : faut-il effacer un repeint du dix-neuvième siècle ? Elle veut ton avis.|A museum restorer is torn: should she remove a nineteenth-century overpainting? She wants your opinion.', 'Peser les deux positions, nuancer et proposer une voie prudente.|Weigh up both positions, qualify your view and suggest a cautious way forward.', 'Rocío|👩🏻‍🎨|restauratrice d’art|art restorer', `
    V el barniz|le vernis|varnish|🖌️; el lienzo|la toile|canvas|🖼️; el informe|le rapport|report|📑; el repinte posterior|le repeint ultérieur|the later overpainting|🖌️; la huella|l’empreinte|footprint|🐾; el público|le public|audience|👥
    P Bajo el barniz ha aparecido otra mano: un repinte del siglo diecinueve.|Sous le vernis, une autre main est apparue : un repeint du dix-neuvième siècle.|Another hand has appeared beneath the varnish: a nineteenth-century overpainting.
    2 Imagino el dilema: eliminarlo supondría borrar parte de su historia.|J’imagine le dilemme : le retirer reviendrait à effacer une part de son histoire.|I can imagine the dilemma: removing it would mean erasing part of its history.|« Suponer » + infinitif au conditionnel : tu vas droit au cœur du débat.|“Suponer” + infinitive in the conditional: straight to the heart of the debate.
    1 Es un problema grande, ¿no?|C’est un gros problème, non ?|It’s a big problem, isn’t it?|Correct, mais nomme le dilemme : authenticité ou histoire ?|Correct, but name the dilemma: authenticity or history?
    0 ¿Y la otra mano era de cera?|Et l’autre main était en cire ?|And was the other hand made of wax?|« Otra mano », ici, c’est un autre peintre.|Here “otra mano” means another painter.
    P Exacto. Mis colegas quieren recuperar el original a toda costa.|Exactement. Mes collègues veulent retrouver l’original à tout prix.|Exactly. My colleagues want to recover the original at all costs.
    2 Lo comprendo, si bien «el original» quizá ya no exista como tal.|Je le comprends, même si « l’original » n’existe peut-être plus en tant que tel.|I understand that, although “the original” may no longer exist as such.|« Si bien » nuance avec élégance, et « quizá » appelle le subjonctif.|“Si bien” adds an elegant nuance, and “quizá” calls for the subjunctive.
    1 Pero a lo mejor no exista ya.|Mais peut-être qu’il n’existe plus.|But maybe it no longer exists.|« A lo mejor » prend l’indicatif : « ya no existe ».|“A lo mejor” takes the indicative: “ya no existe”.
    0 La costa está muy lejos de Sevilla.|La côte est très loin de Séville.|The coast is a long way from Seville.|« A toda costa » = à tout prix, rien à voir avec la mer.|“A toda costa” = at all costs, nothing to do with the sea.
    P Interesante. ¿Dejarías entonces el lienzo tal como está?|Intéressant. Laisserais-tu donc la toile telle quelle ?|Interesting. So would you leave the canvas as it is?
    2 No necesariamente: retiraría solo lo que ponga en peligro la capa pictórica.|Pas forcément : je ne retirerais que ce qui met en danger la couche picturale.|Not necessarily: I’d remove only what endangers the paint layer.|Position nuancée et relative au subjonctif : remarquable.|A nuanced position and a relative clause in the subjunctive: remarkable.
    1 Sí, no hay que tocar nada.|Oui, il ne faut rien toucher.|Yes, nothing should be touched.|Position claire, mais trop absolue. Et si le vernis abîme la toile ?|A clear position, but too absolute. What if the varnish is damaging the canvas?
    0 Lo pintaría todo de azul.|Je peindrais tout en bleu.|I’d paint it all blue.|Rocío pâlit. Rappelle-toi les interventions malheureuses !|Rocío turns pale. Remember those ill-judged interventions!
    P ¿Y cómo se lo explicamos al público, que espera ver colores nuevos?|Et comment l’expliquer au public, qui s’attend à voir des couleurs neuves ?|And how do we explain it to the public, who expect to see fresh colours?
    2 Mostrando el proceso: que la huella del tiempo forme parte de la visita.|En montrant le processus : que l’empreinte du temps fasse partie de la visite.|By showing the process: let the mark of time be part of the visit.|Gérondif de moyen, puis souhait au subjonctif : très beau.|A gerund of means, then a wish in the subjunctive: beautiful.
    1 Con un cartel que explica todo.|Avec un panneau qui explique tout.|With a sign that explains everything.|Bonne idée. Le panneau n’existe pas encore : « que lo explique ».|Good idea. The sign doesn’t exist yet: “que lo explique”.
    0 Con gafas de sol.|Avec des lunettes de soleil.|With sunglasses.|Drôle, mais le musée attend un argument.|Funny, but the museum is expecting an argument.
    P Me has convencido a medias. ¿Y si nos equivocamos?|Tu m’as à moitié convaincue. Et si on se trompe ?|You’ve half convinced me. And what if we’re wrong?
    2 De ahí la importancia de que todo sea reversible y quede documentado.|D’où l’importance que tout soit réversible et documenté.|Hence the importance of everything being reversible and documented.|« De ahí la importancia de que » + subjonctif : registre d’expert.|“De ahí la importancia de que” + subjunctive: expert register.
    1 Se puede volver atrás, creo.|On peut revenir en arrière, je crois.|We can go back, I think.|L’idée est bonne ; le mot juste est « reversible ».|The idea is right; the exact word is “reversible”.
    0 Echamos la culpa al becario.|On accuse le stagiaire.|We blame the intern.|Classique, mais peu éthique !|A classic, but not very ethical!
    F Reversible y documentado. Eso irá en la primera línea de mi informe.|Réversible et documenté. Ce sera la première ligne de mon rapport.|Reversible and documented. That will be the first line of my report.`);

  N('tienda-orfebre-3d', 'C1', '🇲🇽', '💍', 'es-MX', 'Taxco', 'tienda', 'La bague de ma grand-mère|My grandmother’s ring', 'El anillo de mi abuela',
    'Tu as hérité d’une bague trop abîmée pour être portée. Un orfèvre propose de la refondre. Tu hésites.|You’ve inherited a ring too damaged to wear. A goldsmith offers to melt it down. You’re torn.', 'Exprimer ton attachement, poser tes conditions et passer une commande précise.|Express your attachment, set your conditions and place a precise order.', 'Don Eusebio|👴🏽|orfèvre|goldsmith', `
    V el anillo|la bague|ring|💍; la plata|l’argent (Amérique)|money (Latin America)|💵; el cajón|le tiroir|drawer|🗄️; engastar una piedra|sertir une pierre|to set a stone|💍; el diseño|le dessin, la conception|the design|✏️; la herencia|l’héritage|inheritance|💰
    P El metal está muy gastado. Lo más sensato sería fundirlo.|Le métal est très usé. Le plus raisonnable serait de le fondre.|The metal is very worn. The most sensible thing would be to melt it down.
    2 Me cuesta aceptarlo; por muy gastado que esté, era de mi abuela.|J’ai du mal à l’accepter ; tout usé qu’il est, il était à ma grand-mère.|I find it hard to accept; however worn it may be, it was my grandmother’s.|« Por muy… que » + subjonctif : l’émotion et la grammaire y sont.|“Por muy… que” + subjunctive: both feeling and grammar are there.
    1 No quiero, porque es de mi abuela.|Je ne veux pas, parce qu’il est à ma grand-mère.|I don’t want to, because it’s my grandmother’s.|Clair. Avec « por muy gastado que esté », tu réponds aussi à son argument.|Clear. With “por muy gastado que esté” you also answer his point.
    0 Pues fúndase usted.|Eh bien, fondez vous-même.|Well, melt yourself down.|Aïe. Il voulait seulement t’aider !|Ouch. He only wanted to help!
    P Lo entiendo. Pero un anillo guardado en un cajón tampoco honra a nadie.|Je comprends. Mais une bague rangée dans un tiroir n’honore personne non plus.|I understand. But a ring kept in a drawer honours nobody either.
    2 Visto así, no le falta razón. ¿Se conservaría algo del original?|Vu comme ça, vous n’avez pas tort. Resterait-il quelque chose de l’original ?|Put like that, you have a point. Would anything of the original be kept?|« No le falta razón » : une concession très élégante.|“No le falta razón”: a very elegant concession.
    1 Sí, tiene razón. ¿Queda algo?|Oui, vous avez raison. Il reste quelque chose ?|Yes, you’re right. Is anything left?|Bien. Précise : « ¿se conservaría algo del original? ».|Good. Be precise: “¿se conservaría algo del original?”.
    0 Mi cajón no es honrado.|Mon tiroir n’est pas honnête.|My drawer isn’t honest.|« Honrar » = honorer ; « honrado » = honnête.|“Honrar” = to honour; “honrado” = honest.
    P Podría engastar la misma piedra en una pieza nueva.|Je pourrais sertir la même pierre dans une pièce nouvelle.|I could set the same stone in a new piece.
    2 Me convence, siempre y cuando se aproveche también la plata.|Ça me convainc, pourvu que l’argent soit réutilisé lui aussi.|That appeals to me, provided the silver is reused as well.|« Siempre y cuando » + subjonctif : condition ferme et courtoise.|“Siempre y cuando” + subjunctive: a firm, courteous condition.
    1 Bien, pero use también la plata.|Bien, mais utilisez aussi l’argent.|Fine, but use the silver too.|Correct. « Siempre y cuando… » élève le registre.|Correct. “Siempre y cuando…” raises the register.
    0 No, prefiero piedras del río.|Non, je préfère des pierres de rivière.|No, I prefer stones from the river.|Et la pierre de ta grand-mère ?|What about your grandmother’s stone?
    P Trato hecho. ¿Quiere un diseño moderno o algo más clásico?|Marché conclu. Voulez-vous un dessin moderne ou plus classique ?|It’s a deal. Would you like a modern design or something more classic?
    2 Algo sobrio, que recuerde al antiguo sin llegar a imitarlo.|Quelque chose de sobre, qui rappelle l’ancien sans aller jusqu’à l’imiter.|Something understated that recalls the old one without actually imitating it.|Commande précise, au subjonctif : l’orfèvre prend déjà son crayon.|A precise brief, in the subjunctive: he’s already picking up his pencil.
    1 Un diseño simple, como el viejo.|Un dessin simple, comme l’ancien.|A simple design, like the old one.|Clair. « Sobrio » serait plus précis pour un bijou.|Clear. “Sobrio” would be more precise for jewellery.
    0 Uno con ruedas.|Un avec des roues.|One with wheels.|Pour une bague, c’est ambitieux !|Ambitious for a ring!
    P Hermoso encargo. ¿Le grabo algo por dentro?|Belle commande. Je vous grave quelque chose à l’intérieur ?|A lovely commission. Shall I engrave something inside?
    2 Sus iniciales y las mías, para que la herencia siga su curso.|Ses initiales et les miennes, pour que l’héritage suive son cours.|Her initials and mine, so that the legacy lives on.|« Para que » + subjonctif, et une image touchante.|“Para que” + subjunctive, and a touching image.
    1 El nombre de mi abuela.|Le nom de ma grand-mère.|My grandmother’s name.|Simple et beau. Tu peux ajouter pourquoi.|Simple and beautiful. You could add why.
    0 El precio, para no olvidarlo.|Le prix, pour ne pas l’oublier.|The price, so I don’t forget it.|Ta grand-mère lève les yeux au ciel !|Your grandmother is rolling her eyes!
    F Así se hará. Vuelva en dos semanas; el oficio no entiende de prisas.|Ce sera fait. Revenez dans deux semaines ; le métier ne connaît pas la hâte.|It shall be done. Come back in two weeks; the craft can’t be rushed.`);
})();
