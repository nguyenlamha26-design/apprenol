// =====================================================================
//  Conversations supplémentaires (3), A1 → C1. Même format que simulations.js.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const D = (es, fr, en) => ({ es, fr, en });
  const O = (es, fr, en, note, rfr, ren) => ({ es, fr, en, note, retour: T(rfr, ren) });
  const sim = (o) => window.SIMULATIONS.push(o);

  // ------------------------------------------------------------ A1
  sim({ id: 'panaderia-quito', niveau: 'A1', drapeau: '🇪🇨', decor: '🥖', voix: 'es-EC', lieu: 'Quito',
    titre: T('Acheter du pain', 'Buying bread'), es: 'En la panadería del barrio',
    contexte: T('C’est le matin à Quito. Tu entres dans la boulangerie au coin de ta rue.', 'It’s morning in Quito. You walk into the bakery on the corner of your street.'),
    objectif: T('Demander du pain, compter et payer.', 'Ask for bread, count and pay.'),
    pnj: { nom: 'Doña Rosa', emoji: '👩🏽‍🍳', role: T('boulangère', 'baker') },
    etapes: [
      { pnj: D('¡Buenos días, mijo! ¿Qué le doy?', 'Bonjour, mon petit ! Qu’est-ce que je vous donne ?', 'Good morning, dear! What can I get you?'), options: [
        O('Buenos días. Quiero pan, por favor.', 'Bonjour. Je voudrais du pain, s’il vous plaît.', 'Good morning. I’d like some bread, please.', 2, 'Parfait.', 'Perfect.'),
        O('Pan.', 'Pain.', 'Bread.', 1, 'Ajoute une salutation et « por favor ».', 'Add a greeting and “por favor”.'),
        O('Buenas noches.', 'Bonsoir.', 'Good evening.', 0, 'C’est le matin : « Buenos días ».', 'It’s morning: “Buenos días”.') ] },
      { pnj: D('¿Cuántos panes quiere? Tenemos pan de yuca y pan de leche.', 'Combien de pains voulez-vous ? Nous avons du pain de manioc et du pain au lait.', 'How many rolls do you want? We have cassava bread and milk bread.'), options: [
        O('Cuatro panes de yuca, por favor.', 'Quatre pains de manioc, s’il vous plaît.', 'Four cassava rolls, please.', 2, 'Nombre + produit : très clair.', 'Number + product: very clear.'),
        O('Quiero cuatro.', 'J’en veux quatre.', 'I want four.', 1, 'Quatre… de quel pain ?', 'Four… of which bread?'),
        O('Me gusta el azul.', 'J’aime le bleu.', 'I like blue.', 0, 'Hors sujet.', 'Off topic.') ] },
      { pnj: D('Aquí tiene. ¿Algo más?', 'Voici. Autre chose ?', 'Here you are. Anything else?'), options: [
        O('No, nada más, gracias. ¿Cuánto es?', 'Non, rien d’autre, merci. C’est combien ?', 'No, nothing else, thanks. How much is it?', 2, 'Très bien.', 'Very good.'),
        O('Sí, un café también.', 'Oui, un café aussi.', 'Yes, a coffee too.', 2, 'Possible si elle vend du café !', 'Fine if she sells coffee!'),
        O('No sé.', 'Je ne sais pas.', 'I don’t know.', 1, 'Décide-toi !', 'Make up your mind!') ] },
      { pnj: D('Son un dólar con veinte.', 'Ça fait un dollar vingt.', 'That’s one dollar twenty.'), options: [
        O('Aquí tiene. ¡Gracias, hasta mañana!', 'Voilà. Merci, à demain !', 'Here you are. Thanks, see you tomorrow!', 2, '¡Excelente! En Équateur, on paie en dollars.', 'Excellent! Ecuador uses the US dollar.'),
        O('¿Dólares? ¿No euros?', 'Des dollars ? Pas d’euros ?', 'Dollars? Not euros?', 1, 'L’Équateur utilise le dollar américain.', 'Ecuador uses the US dollar.'),
        O('Es muy caro, adiós.', 'C’est très cher, au revoir.', 'It’s very expensive, bye.', 0, 'Un dollar vingt, ce n’est pas cher !', 'One twenty isn’t expensive!') ] },
    ],
    fin: D('¡Hasta mañana, mijo! Que le vaya bien.', 'À demain, mon petit ! Bonne journée.', 'See you tomorrow, dear! Have a good day.') });

  sim({ id: 'familia-sanjose', niveau: 'A1', drapeau: '🇨🇷', decor: '🏡', voix: 'es-CR', lieu: 'San José',
    titre: T('Arriver dans une famille d’accueil', 'Meeting a host family'), es: 'Llegar a la familia anfitriona',
    contexte: T('Tu arrives au Costa Rica pour un séjour linguistique. La mère de ta famille d’accueil t’ouvre la porte.', 'You arrive in Costa Rica for a language stay. Your host mother opens the door.'),
    objectif: T('Te présenter, parler de tes goûts et poser une question sur la maison.', 'Introduce yourself, talk about what you like and ask about the house.'),
    pnj: { nom: 'Doña Ana', emoji: '👩🏽', role: T('mère d’accueil', 'host mother') },
    etapes: [
      { pnj: D('¡Hola! ¡Bienvenido! Yo soy Ana. ¿Cómo te llamás?', 'Salut ! Bienvenue ! Moi c’est Ana. Comment tu t’appelles ?', 'Hi! Welcome! I’m Ana. What’s your name?'), options: [
        O('Hola, Ana. Me llamo Tom. Mucho gusto.', 'Salut Ana. Je m’appelle Tom. Enchanté.', 'Hi Ana. My name is Tom. Nice to meet you.', 2, 'Parfait !', 'Perfect!'),
        O('Tom.', 'Tom.', 'Tom.', 1, 'Ajoute « me llamo » et « mucho gusto ».', 'Add “me llamo” and “mucho gusto”.'),
        O('Tengo hambre.', 'J’ai faim.', 'I’m hungry.', 0, 'Présente-toi d’abord !', 'Introduce yourself first!') ] },
      { pnj: D('¡Pura vida! ¿Qué te gusta hacer?', 'Super ! Qu’est-ce que tu aimes faire ?', 'Great! What do you like doing?'), options: [
        O('Me gusta mucho leer y nadar en el mar.', 'J’aime beaucoup lire et nager dans la mer.', 'I really like reading and swimming in the sea.', 2, '« Me gusta » + infinitif : bravo.', '“Me gusta” + infinitive: well done.'),
        O('Yo gusto leer.', 'Je plais lire. (incorrect)', 'I please read. (incorrect)', 1, 'On dit « Me gusta leer ».', 'Say “Me gusta leer”.'),
        O('Sí.', 'Oui.', 'Yes.', 0, 'Elle attend une activité.', 'She expects an activity.') ] },
      { pnj: D('Aquí la gente dice mucho «pura vida». Significa «todo bien». ¿Tenés preguntas?', 'Ici, les gens disent souvent « pura vida ». Ça veut dire « tout va bien ». Tu as des questions ?', 'People here say “pura vida” a lot. It means “all good”. Any questions?'), options: [
        O('Sí, ¿dónde está mi habitación?', 'Oui, où est ma chambre ?', 'Yes, where’s my room?', 2, 'Question utile.', 'Useful question.'),
        O('¿A qué hora es la cena?', 'À quelle heure est le dîner ?', 'What time is dinner?', 2, 'Très pratique.', 'Very practical.'),
        O('¿Cuántos años tienes tú?', 'Tu as quel âge ?', 'How old are you?', 1, 'Un peu indiscret avec ton hôtesse !', 'A bit personal for your host!') ] },
      { pnj: D('Tu cuarto está arriba, al lado del baño. La cena es a las siete.', 'Ta chambre est en haut, à côté de la salle de bains. Le dîner est à sept heures.', 'Your room is upstairs, next to the bathroom. Dinner is at seven.'), options: [
        O('Perfecto. ¡Muchas gracias, pura vida!', 'Parfait. Merci beaucoup, pura vida !', 'Perfect. Thanks a lot, pura vida!', 2, '¡Ya hablás como un tico!', 'You already sound like a Costa Rican!'),
        O('Gracias, señora.', 'Merci, madame.', 'Thank you, ma’am.', 2, 'Poli et correct.', 'Polite and correct.'),
        O('No me gusta arriba.', 'Je n’aime pas en haut.', 'I don’t like upstairs.', 0, 'Pas très aimable !', 'Not very kind!') ] },
    ],
    fin: D('¡Estás en tu casa! Descansá un rato.', 'Fais comme chez toi ! Repose-toi un peu.', 'Make yourself at home! Have a rest.') });

  // ------------------------------------------------------------ A2
  sim({ id: 'bici-valencia', niveau: 'A2', drapeau: '🇪🇸', decor: '🚲', voix: 'es-ES', lieu: 'Valencia',
    titre: T('Louer un vélo', 'Renting a bike'), es: 'Alquilar una bici en Valencia',
    contexte: T('Tu veux visiter Valence à vélo et le parc du Turia. Tu entres dans un magasin de location.', 'You want to see Valencia and the Turia park by bike. You walk into a rental shop.'),
    objectif: T('Louer un vélo pour la journée, demander le prix et un conseil d’itinéraire.', 'Rent a bike for the day, ask the price and get route advice.'),
    pnj: { nom: 'Jordi', emoji: '🧔🏻', role: T('loueur de vélos', 'bike-rental worker') },
    etapes: [
      { pnj: D('¡Hola! ¿Qué necesitas?', 'Salut ! De quoi as-tu besoin ?', 'Hi! What do you need?'), options: [
        O('Hola, quería alquilar una bici para todo el día.', 'Bonjour, je voulais louer un vélo pour toute la journée.', 'Hi, I’d like to rent a bike for the whole day.', 2, '« Quería » : forme polie très courante.', '“Quería”: a very common polite form.'),
        O('Una bici.', 'Un vélo.', 'A bike.', 1, 'Précise : pour combien de temps ?', 'Say for how long.'),
        O('Comprar bici.', 'Acheter vélo.', 'Buy bike.', 0, 'Tu veux louer (alquilar), pas acheter.', 'You want to rent (alquilar), not buy.') ] },
      { pnj: D('Muy bien. Son doce euros el día, con casco y candado. ¿Me dejas el pasaporte o el carné?', 'Très bien. C’est douze euros la journée, avec casque et antivol. Tu me laisses ton passeport ou ta carte d’identité ?', 'OK. It’s twelve euros a day, with helmet and lock. Can you leave your passport or ID card?'), options: [
        O('Sí, aquí tienes mi carné. ¿Puedo pagar con tarjeta?', 'Oui, voici ma carte d’identité. Je peux payer par carte ?', 'Yes, here’s my ID. Can I pay by card?', 2, 'Parfait.', 'Perfect.'),
        O('¿Por qué necesitas mi pasaporte?', 'Pourquoi as-tu besoin de mon passeport ?', 'Why do you need my passport?', 1, 'Question légitime : c’est une garantie.', 'Fair question: it’s a deposit.'),
        O('No tengo nada.', 'Je n’ai rien.', 'I have nothing.', 0, 'Sans pièce d’identité, pas de vélo !', 'No ID, no bike!') ] },
      { pnj: D('Claro. ¿Ya sabes por dónde ir?', 'Bien sûr. Tu sais déjà par où aller ?', 'Sure. Do you know where to go?'), options: [
        O('No mucho. ¿Qué ruta me recomiendas?', 'Pas trop. Quel itinéraire tu me conseilles ?', 'Not really. Which route do you recommend?', 2, 'Excellente question.', 'Great question.'),
        O('Quiero ir a la playa.', 'Je veux aller à la plage.', 'I want to go to the beach.', 2, 'Clair.', 'Clear.'),
        O('Sí, a Madrid.', 'Oui, à Madrid.', 'Yes, to Madrid.', 0, 'Madrid est à 350 km… à vélo ?', 'Madrid is 350 km away… by bike?') ] },
      { pnj: D('Sigue el jardín del Turia hasta la Ciudad de las Artes y luego ve a la playa de la Malvarrosa. Todo es llano.', 'Suis le jardin du Turia jusqu’à la Cité des Arts, puis va à la plage de la Malvarrosa. Tout est plat.', 'Follow the Turia gardens to the City of Arts, then head to Malvarrosa beach. It’s all flat.'), options: [
        O('¡Genial! ¿A qué hora tengo que devolver la bici?', 'Génial ! À quelle heure dois-je rendre le vélo ?', 'Great! What time do I have to bring the bike back?', 2, '« Tener que » + infinitif : très bien.', '“Tener que” + infinitive: very good.'),
        O('Vale, gracias, hasta luego.', 'D’accord, merci, à plus tard.', 'OK, thanks, see you later.', 2, 'Naturel.', 'Natural.'),
        O('No me gustan las bicis.', 'Je n’aime pas les vélos.', 'I don’t like bikes.', 0, 'Alors pourquoi en louer une ?', 'Then why rent one?') ] },
    ],
    fin: D('Antes de las ocho de la tarde. ¡Disfruta del paseo!', 'Avant huit heures du soir. Profite de la balade !', 'Before 8 pm. Enjoy the ride!') });

  sim({ id: 'correos-montevideo', niveau: 'A2', drapeau: '🇺🇾', decor: '📦', voix: 'es-UY', lieu: 'Montevideo',
    titre: T('Envoyer un colis', 'Sending a parcel'), es: 'En la oficina de correos',
    contexte: T('Tu veux envoyer un cadeau à ta famille en France depuis Montevideo.', 'You want to send a present to your family abroad from Montevideo.'),
    objectif: T('Expliquer ce que tu envoies, choisir le type d’envoi et payer.', 'Explain what you’re sending, choose the delivery type and pay.'),
    pnj: { nom: 'Martín', emoji: '👨🏻‍💼', role: T('employé de la poste', 'post office clerk') },
    etapes: [
      { pnj: D('Buenas, ¿qué precisás?', 'Bonjour, de quoi as-tu besoin ?', 'Hello, what do you need?'), options: [
        O('Buenas. Quiero mandar este paquete a Francia.', 'Bonjour. Je veux envoyer ce colis en France.', 'Hello. I want to send this parcel to France.', 2, 'Clair et complet.', 'Clear and complete.'),
        O('Francia.', 'France.', 'France.', 1, 'Fais une phrase.', 'Make a sentence.'),
        O('Quiero un sello de Uruguay para comer.', 'Je veux un timbre d’Uruguay à manger.', 'I want a Uruguayan stamp to eat.', 0, '¡Uy! Ça n’a pas de sens.', 'Oops! That makes no sense.') ] },
      { pnj: D('¿Qué hay adentro?', 'Qu’est-ce qu’il y a dedans ?', 'What’s inside?'), options: [
        O('Un libro, un poco de dulce de leche y una tarjeta.', 'Un livre, un peu de confiture de lait et une carte.', 'A book, some dulce de leche and a card.', 2, 'Précis : la douane le demande.', 'Precise: customs need to know.'),
        O('Cosas.', 'Des choses.', 'Things.', 1, 'Trop vague pour la douane.', 'Too vague for customs.'),
        O('No te importa.', 'Ça ne te regarde pas.', 'None of your business.', 0, 'Impoli, et il doit le savoir.', 'Rude, and he needs to know.') ] },
      { pnj: D('Tenés envío normal, que tarda tres semanas, o urgente, que tarda cinco días pero es más caro.', 'Tu as l’envoi normal, qui prend trois semaines, ou urgent, qui prend cinq jours mais coûte plus cher.', 'There’s standard delivery, three weeks, or express, five days but more expensive.'), options: [
        O('El normal está bien, no hay prisa. ¿Cuánto cuesta?', 'Le normal, ça va, il n’y a pas d’urgence. Combien ça coûte ?', 'Standard is fine, there’s no rush. How much is it?', 2, 'Choix argumenté.', 'Reasoned choice.'),
        O('Prefiero el urgente, es un regalo de cumpleaños.', 'Je préfère l’urgent, c’est un cadeau d’anniversaire.', 'I prefer express, it’s a birthday present.', 2, 'Bonne justification.', 'Good reason.'),
        O('El más rápido y el más barato.', 'Le plus rapide et le moins cher.', 'The fastest and the cheapest.', 1, 'Impossible d’avoir les deux !', 'You can’t have both!') ] },
      { pnj: D('Son ochocientos pesos. Completá este formulario con la dirección, por favor.', 'Ça fait huit cents pesos. Remplis ce formulaire avec l’adresse, s’il te plaît.', 'That’s eight hundred pesos. Please fill in this form with the address.'), options: [
        O('Claro. ¿Me prestás una lapicera?', 'Bien sûr. Tu me prêtes un stylo ?', 'Sure. Can I borrow a pen?', 2, '« Lapicera » = stylo au Río de la Plata.', '“Lapicera” = pen in the River Plate region.'),
        O('Vale, ¿escribo aquí?', 'D’accord, j’écris ici ?', 'OK, do I write here?', 2, 'Bien.', 'Good.'),
        O('No sé escribir.', 'Je ne sais pas écrire.', 'I can’t write.', 0, 'Vraiment ?', 'Really?') ] },
    ],
    fin: D('Tomá. Listo, tu paquete ya está en camino. ¡Que llegue bien!', 'Tiens. C’est bon, ton colis est en route. Pourvu qu’il arrive bien !', 'Here. Done, your parcel is on its way. Hope it arrives safely!') });

  // ------------------------------------------------------------ B1
  sim({ id: 'mecanico-mendoza', niveau: 'B1', drapeau: '🇦🇷', decor: '🔧', voix: 'es-AR', lieu: 'Mendoza',
    titre: T('Panne de voiture', 'Car breakdown'), es: 'En el taller mecánico',
    contexte: T('Ta voiture de location fait un bruit étrange sur la route des vignobles de Mendoza. Tu t’arrêtes dans un garage.', 'Your hire car is making a strange noise on Mendoza’s wine route. You stop at a garage.'),
    objectif: T('Décrire la panne, comprendre le diagnostic et négocier le délai.', 'Describe the problem, understand the diagnosis and agree a timeframe.'),
    pnj: { nom: 'Raúl', emoji: '👨🏽‍🔧', role: T('mécanicien', 'mechanic') },
    etapes: [
      { pnj: D('Buenas, ¿qué le pasa al auto?', 'Bonjour, qu’est-ce qu’elle a, la voiture ?', 'Hi, what’s wrong with the car?'), options: [
        O('Desde hace una hora hace un ruido raro cuando freno, y el volante tiembla.', 'Depuis une heure, elle fait un bruit bizarre quand je freine, et le volant tremble.', 'For the past hour it’s been making a weird noise when I brake, and the steering wheel shakes.', 2, 'Description précise avec « desde hace ».', 'Precise description with “desde hace”.'),
        O('Está rota.', 'Elle est cassée.', 'It’s broken.', 1, 'Trop vague pour un mécanicien.', 'Too vague for a mechanic.'),
        O('Quiero vino.', 'Je veux du vin.', 'I want wine.', 0, 'On est à Mendoza… mais d’abord la voiture !', 'This is Mendoza… but the car comes first!') ] },
      { pnj: D('Déjeme ver… Sí, las pastillas de freno están gastadas y uno de los discos está dañado.', 'Laissez-moi voir… Oui, les plaquettes de frein sont usées et l’un des disques est abîmé.', 'Let me see… Yes, the brake pads are worn and one of the discs is damaged.'), options: [
        O('¿Es peligroso seguir conduciendo así?', 'C’est dangereux de continuer à conduire comme ça ?', 'Is it dangerous to keep driving like this?', 2, 'Question essentielle.', 'Key question.'),
        O('¿Cuánto me va a costar arreglarlo?', 'Combien ça va me coûter de le réparer ?', 'How much will it cost me to fix it?', 2, 'Futur proche bien utilisé.', 'Near future used well.'),
        O('No le creo.', 'Je ne vous crois pas.', 'I don’t believe you.', 0, 'Méfiant… et impoli.', 'Suspicious… and rude.') ] },
      { pnj: D('Le recomiendo no manejar más. Tengo que pedir las piezas; estarán mañana al mediodía.', 'Je vous conseille de ne plus conduire. Je dois commander les pièces ; elles seront là demain à midi.', 'I’d advise you not to drive any more. I need to order the parts; they’ll be here tomorrow at noon.'), options: [
        O('Es que mañana tengo que devolver el auto. ¿No habría alguna forma de hacerlo hoy?', 'C’est que demain je dois rendre la voiture. N’y aurait-il pas un moyen de le faire aujourd’hui ?', 'The thing is I have to return the car tomorrow. Is there no way to do it today?', 2, 'Conditionnel poli pour négocier.', 'Polite conditional to negotiate.'),
        O('Bueno, vuelvo mañana.', 'Bon, je reviens demain.', 'OK, I’ll come back tomorrow.', 2, 'Raisonnable.', 'Reasonable.'),
        O('¡Mañana es imposible!', 'Demain, c’est impossible !', 'Tomorrow is impossible!', 1, 'Explique pourquoi, plutôt.', 'Explain why instead.') ] },
      { pnj: D('Puedo llamar a la empresa de alquiler; muchas veces mandan otro auto.', 'Je peux appeler l’agence de location ; souvent, ils envoient une autre voiture.', 'I can call the rental company; they often send another car.'), options: [
        O('Sería genial, muchísimas gracias. Mientras tanto, ¿hay algún lugar cerca donde pueda esperar?', 'Ce serait génial, merci infiniment. En attendant, y a-t-il un endroit près d’ici où je puisse attendre ?', 'That would be great, thanks so much. Meanwhile, is there somewhere nearby I can wait?', 2, 'Subjonctif après « algún lugar donde » : bravo.', 'Subjunctive after “algún lugar donde”: well done.'),
        O('Dale, gracias.', 'D’accord, merci.', 'OK, thanks.', 2, 'Naturel et argentin.', 'Natural and Argentine.'),
        O('Llame usted, yo me voy.', 'Appelez, vous ; moi, je m’en vais.', 'You call, I’m off.', 1, 'Un peu sec.', 'A bit curt.') ] },
    ],
    fin: D('Hay una bodega a dos cuadras. Vaya tranquilo, que yo le aviso.', 'Il y a une cave à vins à deux rues. Allez-y tranquillement, je vous préviens.', 'There’s a winery two blocks away. Go ahead, I’ll let you know.') });

  sim({ id: 'voluntariado-lima', niveau: 'B1', drapeau: '🇵🇪', decor: '🤲', voix: 'es-PE', lieu: 'Lima',
    titre: T('Entretien pour du bénévolat', 'Volunteering interview'), es: 'Entrevista para un voluntariado',
    contexte: T('Tu veux faire du bénévolat dans une association de Lima qui aide des enfants. La coordinatrice t’interroge.', 'You want to volunteer at a Lima charity helping children. The coordinator interviews you.'),
    objectif: T('Parler de ton expérience, de tes motivations et de tes disponibilités.', 'Talk about your experience, motivation and availability.'),
    pnj: { nom: 'Carla', emoji: '👩🏽‍💼', role: T('coordinatrice', 'coordinator') },
    etapes: [
      { pnj: D('Gracias por venir. ¿Por qué te interesa este voluntariado?', 'Merci d’être venu. Pourquoi ce bénévolat t’intéresse-t-il ?', 'Thanks for coming. Why are you interested in this volunteering?'), options: [
        O('Siempre me ha gustado trabajar con niños y quiero aportar algo durante mi estancia en Perú.', 'J’ai toujours aimé travailler avec des enfants et je veux apporter quelque chose pendant mon séjour au Pérou.', 'I’ve always enjoyed working with children and I want to contribute something during my stay in Peru.', 2, 'Motivation claire.', 'Clear motivation.'),
        O('Porque no tengo nada que hacer.', 'Parce que je n’ai rien à faire.', 'Because I have nothing to do.', 0, 'Honnête, mais pas motivant !', 'Honest, but not motivating!'),
        O('Me gustan los niños.', 'J’aime les enfants.', 'I like children.', 1, 'Bien, mais développe.', 'Good, but say more.') ] },
      { pnj: D('¿Tienes alguna experiencia previa?', 'As-tu une expérience préalable ?', 'Do you have any previous experience?'), options: [
        O('Sí, el año pasado fui monitor en un campamento de verano durante dos meses.', 'Oui, l’année dernière j’ai été animateur dans une colonie de vacances pendant deux mois.', 'Yes, last year I was a summer camp leader for two months.', 2, 'Passé simple et durée : parfait.', 'Preterite and duration: perfect.'),
        O('No, pero aprendo rápido y tengo mucha paciencia.', 'Non, mais j’apprends vite et j’ai beaucoup de patience.', 'No, but I learn quickly and I’m very patient.', 2, 'Tu transformes un manque en atout.', 'You turn a gap into a strength.'),
        O('No.', 'Non.', 'No.', 0, 'Développe un peu !', 'Say a bit more!') ] },
      { pnj: D('Muy bien. ¿Qué días podrías venir?', 'Très bien. Quels jours pourrais-tu venir ?', 'Good. Which days could you come?'), options: [
        O('Podría venir los lunes, miércoles y viernes por la tarde, porque por las mañanas tengo clase de español.', 'Je pourrais venir le lundi, le mercredi et le vendredi après-midi, car le matin j’ai cours d’espagnol.', 'I could come Monday, Wednesday and Friday afternoons, as I have Spanish class in the mornings.', 2, 'Conditionnel et justification.', 'Conditional and justification.'),
        O('Cuando quiera.', 'Quand vous voulez.', 'Whenever you like.', 1, 'Flexible, mais précise.', 'Flexible, but be specific.'),
        O('Los domingos a las tres de la mañana.', 'Le dimanche à trois heures du matin.', 'Sundays at 3 am.', 0, 'Les enfants dorment !', 'The kids are asleep!') ] },
      { pnj: D('Perfecto. ¿Tienes alguna pregunta para nosotros?', 'Parfait. As-tu une question pour nous ?', 'Perfect. Do you have any questions for us?'), options: [
        O('Sí, ¿qué tipo de actividades haría con los niños?', 'Oui, quel type d’activités ferais-je avec les enfants ?', 'Yes, what kind of activities would I do with the children?', 2, 'Question pertinente.', 'Relevant question.'),
        O('¿Me van a pagar?', 'Vous allez me payer ?', 'Are you going to pay me?', 0, 'C’est du bénévolat…', 'It’s volunteering…'),
        O('No, creo que está todo claro, gracias.', 'Non, je crois que tout est clair, merci.', 'No, I think it’s all clear, thanks.', 2, 'Correct.', 'Fine.') ] },
    ],
    fin: D('Apoyo escolar y talleres de arte. ¡Te esperamos el lunes!', 'Du soutien scolaire et des ateliers d’art. On t’attend lundi !', 'Homework help and art workshops. See you on Monday!') });

  // ------------------------------------------------------------ B2
  sim({ id: 'operadora-santiago', niveau: 'B2', drapeau: '🇨🇱', decor: '📞', voix: 'es-CL', lieu: 'Santiago',
    titre: T('Réclamation au téléphone', 'A complaint on the phone'), es: 'Reclamar a la compañía de internet',
    contexte: T('Ta connexion internet à Santiago est coupée depuis cinq jours et on t’a facturé un service que tu n’as pas demandé.', 'Your internet in Santiago has been down for five days and you’ve been billed for a service you didn’t order.'),
    objectif: T('Exposer les deux problèmes, refuser la facture et obtenir un geste commercial.', 'Explain both problems, dispute the bill and get compensation.'),
    pnj: { nom: 'Camila', emoji: '🎧', role: T('conseillère clientèle', 'customer service agent') },
    etapes: [
      { pnj: D('Buenas tardes, le atiende Camila. ¿En qué le puedo ayudar?', 'Bonjour, Camila à l’appareil. En quoi puis-je vous aider ?', 'Good afternoon, Camila speaking. How can I help?'), options: [
        O('Buenas tardes. Llevo cinco días sin internet y, para colmo, me han cobrado un servicio que no contraté.', 'Bonjour. Ça fait cinq jours que je n’ai pas internet et, pour couronner le tout, on m’a facturé un service que je n’ai pas souscrit.', 'Good afternoon. I’ve been without internet for five days and, to top it off, I’ve been charged for a service I didn’t sign up for.', 2, '« Llevar + durée » et « para colmo » : très naturel.', '“Llevar + time” and “para colmo”: very natural.'),
        O('Su empresa es un desastre.', 'Votre entreprise est un désastre.', 'Your company is a disaster.', 1, 'Compréhensible, mais expose d’abord les faits.', 'Understandable, but state the facts first.'),
        O('Hola, ¿cómo estás?', 'Salut, ça va ?', 'Hi, how are you?', 0, 'Va droit au problème.', 'Get to the problem.') ] },
      { pnj: D('Lamento las molestias. Veo que hubo una avería en su sector. Ya debería estar solucionada.', 'Je suis désolée pour la gêne. Je vois qu’il y a eu une panne dans votre secteur. Elle devrait déjà être réglée.', 'Sorry for the inconvenience. I see there was a fault in your area. It should be fixed by now.'), options: [
        O('Pues no lo está. He reiniciado el router varias veces y sigue sin funcionar.', 'Eh bien non. J’ai redémarré le routeur plusieurs fois et ça ne marche toujours pas.', 'Well, it isn’t. I’ve restarted the router several times and it still doesn’t work.', 2, '« Seguir sin » + infinitif : excellent.', '“Seguir sin” + infinitive: excellent.'),
        O('No funciona nada.', 'Rien ne marche.', 'Nothing works.', 1, 'Précise ce que tu as essayé.', 'Say what you’ve tried.'),
        O('Ah, entonces vale.', 'Ah, alors ça va.', 'Oh, OK then.', 0, 'Mais ça ne marche pas !', 'But it doesn’t work!') ] },
      { pnj: D('Le enviaré un técnico. Respecto al cobro, corresponde al servicio de televisión premium.', 'Je vais vous envoyer un technicien. Concernant le prélèvement, il correspond au service de télévision premium.', 'I’ll send a technician. As for the charge, it’s for the premium TV service.'), options: [
        O('Yo nunca solicité ese servicio, así que exijo que me lo anulen y me devuelvan el importe.', 'Je n’ai jamais demandé ce service, donc j’exige qu’on l’annule et qu’on me rembourse le montant.', 'I never requested that service, so I demand it be cancelled and the amount refunded.', 2, '« Exigir que » + subjonctif : ferme et correct.', '“Exigir que” + subjunctive: firm and correct.'),
        O('No quiero pagar eso.', 'Je ne veux pas payer ça.', 'I don’t want to pay that.', 1, 'Correct mais peu argumenté.', 'Fine but not argued.'),
        O('Bueno, lo pago.', 'Bon, je le paie.', 'OK, I’ll pay it.', 0, 'Tu ne l’as pas demandé !', 'You didn’t order it!') ] },
      { pnj: D('Tiene razón, no consta su autorización. Anulo el servicio y le reembolso el importe. ¿Algo más?', 'Vous avez raison, votre autorisation n’apparaît pas. J’annule le service et je vous rembourse. Autre chose ?', 'You’re right, there’s no record of your authorisation. I’ll cancel it and refund you. Anything else?'), options: [
        O('Sí: teniendo en cuenta los días sin servicio, ¿no correspondería algún descuento en la próxima factura?', 'Oui : compte tenu des jours sans service, une réduction sur la prochaine facture ne serait-elle pas justifiée ?', 'Yes: given the days without service, shouldn’t there be a discount on the next bill?', 2, 'Négociation habile et polie.', 'Skilful, polite negotiation.'),
        O('No, gracias, eso es todo.', 'Non merci, c’est tout.', 'No thanks, that’s all.', 2, 'Correct.', 'Fine.'),
        O('Quiero hablar con su jefe.', 'Je veux parler à votre chef.', 'I want to speak to your manager.', 1, 'Elle vient de résoudre ton problème !', 'She just solved your problem!') ] },
    ],
    fin: D('Le aplico un descuento proporcional. Disculpe nuevamente. ¡Que tenga buena tarde!', 'J’applique une réduction proportionnelle. Toutes nos excuses. Bonne fin de journée !', 'I’ll apply a proportional discount. Apologies again. Have a good afternoon!') });

  sim({ id: 'suegros-sevilla', niveau: 'B2', drapeau: '🇪🇸', decor: '🍷', voix: 'es-ES', lieu: 'Sevilla',
    titre: T('Dîner chez les beaux-parents', 'Dinner with the in-laws'), es: 'Cena con los padres de tu pareja',
    contexte: T('Tu dînes pour la première fois chez les parents de ton/ta partenaire, à Séville. Le père est un peu méfiant.', 'You’re having dinner for the first time with your partner’s parents in Seville. The father is a bit wary.'),
    objectif: T('Faire bonne impression, répondre avec tact et complimenter la cuisine.', 'Make a good impression, answer tactfully and compliment the cooking.'),
    pnj: { nom: 'Don Manuel', emoji: '👴🏻', role: T('futur beau-père', 'prospective father-in-law') },
    etapes: [
      { pnj: D('Así que tú eres el famoso extranjero del que tanto nos habla nuestra hija.', 'Alors c’est toi, le fameux étranger dont notre fille nous parle tant.', 'So you’re the famous foreigner our daughter talks about so much.'), options: [
        O('Espero que les haya hablado bien de mí. Muchas gracias por invitarme, tienen una casa preciosa.', 'J’espère qu’elle vous a dit du bien de moi. Merci beaucoup de m’avoir invité, vous avez une maison magnifique.', 'I hope she’s said good things about me. Thank you for inviting me, you have a lovely home.', 2, 'Humour + subjonctif passé + compliment.', 'Humour + perfect subjunctive + compliment.'),
        O('Sí, soy yo.', 'Oui, c’est moi.', 'Yes, that’s me.', 1, 'Un peu sec pour une première rencontre.', 'A bit curt for a first meeting.'),
        O('¿Famoso? No, no soy famoso.', 'Célèbre ? Non, je ne suis pas célèbre.', 'Famous? No, I’m not famous.', 1, 'Il plaisantait !', 'He was joking!') ] },
      { pnj: D('¿Y a qué te dedicas exactamente?', 'Et tu fais quoi dans la vie, exactement ?', 'And what exactly do you do?'), options: [
        O('Soy enfermero en un hospital. No es un trabajo fácil, pero me apasiona.', 'Je suis infirmier dans un hôpital. Ce n’est pas facile, mais ça me passionne.', 'I’m a nurse at a hospital. It’s not easy, but I love it.', 2, 'Clair, avec une touche personnelle.', 'Clear, with a personal touch.'),
        O('Trabajo.', 'Je travaille.', 'I work.', 0, 'Il veut en savoir plus !', 'He wants to know more!'),
        O('Eso es privado.', 'C’est privé.', 'That’s private.', 0, 'Mauvaise stratégie avec le beau-père.', 'Bad strategy with the father-in-law.') ] },
      { pnj: D('Mi mujer ha hecho su famoso rabo de toro. ¿Qué te parece?', 'Ma femme a fait sa fameuse queue de taureau. Qu’en penses-tu ?', 'My wife made her famous oxtail stew. What do you think?'), options: [
        O('Está buenísimo. Nunca había probado un guiso tan sabroso. ¿Me daría la receta?', 'C’est délicieux. Je n’avais jamais goûté un ragoût aussi savoureux. Vous me donneriez la recette ?', 'It’s delicious. I’ve never tasted such a tasty stew. Would you give me the recipe?', 2, 'Plus-que-parfait et demande polie : parfait.', 'Pluperfect and a polite request: perfect.'),
        O('Está bien.', 'C’est bien.', 'It’s fine.', 1, 'Un peu tiède pour un plat « fameux ».', 'Lukewarm for a “famous” dish.'),
        O('Soy vegetariano.', 'Je suis végétarien.', 'I’m vegetarian.', 1, 'Mieux vaut le prévenir avant le dîner !', 'Better to say so before dinner!') ] },
      { pnj: D('Ja, ja… Me caes bien. ¿Y pensáis quedaros a vivir en Sevilla?', 'Ha ha… Tu me plais bien. Et vous pensez rester vivre à Séville ?', 'Ha ha… I like you. And are you planning to stay in Seville?'), options: [
        O('De momento sí, aunque todavía no lo hemos decidido del todo. Lo que sí tenemos claro es que queremos estar cerca de la familia.', 'Pour l’instant oui, même si nous ne l’avons pas encore tout à fait décidé. Ce qui est sûr, c’est que nous voulons être près de la famille.', 'For now yes, though we haven’t fully decided yet. What we’re sure of is that we want to be close to family.', 2, 'Réponse nuancée et diplomatique.', 'Nuanced, diplomatic answer.'),
        O('No lo sé, pregúntele a su hija.', 'Je ne sais pas, demandez à votre fille.', 'I don’t know, ask your daughter.', 1, 'Tu esquives…', 'You’re dodging…'),
        O('No, Sevilla es demasiado calurosa.', 'Non, Séville est trop chaude.', 'No, Seville is too hot.', 1, 'Vrai en été… mais pas très diplomate.', 'True in summer… but not very diplomatic.') ] },
    ],
    fin: D('Bien dicho. Venga, ¡un brindis por la familia!', 'Bien dit. Allez, un toast à la famille !', 'Well said. Come on, a toast to the family!') });

  // ------------------------------------------------------------ C1
  sim({ id: 'proveedor-caracas', niveau: 'C1', drapeau: '🇻🇪', decor: '📑', voix: 'es-VE', lieu: 'Caracas',
    titre: T('Renégocier avec un fournisseur', 'Renegotiating with a supplier'), es: 'Renegociar un contrato con un proveedor',
    contexte: T('Ton fournisseur de café à Caracas annonce une hausse de prix de 20 %. Tu dois défendre les intérêts de ton entreprise sans rompre la relation.', 'Your coffee supplier in Caracas announces a 20% price rise. You must defend your company’s interests without breaking the relationship.'),
    objectif: T('Comprendre ses raisons, contre-proposer et conclure un accord gagnant-gagnant.', 'Understand his reasons, counter-offer and reach a win-win deal.'),
    pnj: { nom: 'Sr. Mendoza', emoji: '👨🏽‍💼', role: T('directeur commercial', 'sales director') },
    etapes: [
      { pnj: D('Le seré franco: con el alza de los costos de transporte, no nos queda más remedio que subir un veinte por ciento.', 'Je vais être franc : avec la hausse des coûts de transport, nous n’avons pas d’autre choix que d’augmenter de vingt pour cent.', 'I’ll be frank: with rising transport costs, we have no choice but to raise prices by twenty per cent.'), options: [
        O('Entiendo la situación, pero un aumento de esa magnitud pondría en riesgo nuestra rentabilidad. ¿Podríamos analizar los costos en detalle?', 'Je comprends la situation, mais une hausse de cette ampleur mettrait en péril notre rentabilité. Pourrions-nous analyser les coûts en détail ?', 'I understand, but an increase of that size would jeopardise our margins. Could we go through the costs in detail?', 2, 'Empathie + enjeu + proposition : posture C1.', 'Empathy + stakes + proposal: C1 stance.'),
        O('Es inaceptable.', 'C’est inacceptable.', 'That’s unacceptable.', 1, 'Ferme mais bloque la discussion.', 'Firm but shuts the conversation down.'),
        O('Vale, lo aceptamos.', 'D’accord, nous acceptons.', 'OK, we accept.', 0, 'Tu cèdes sans négocier.', 'You give in without negotiating.') ] },
      { pnj: D('Los números son estos. El flete marítimo se ha duplicado en un año.', 'Voici les chiffres. Le fret maritime a doublé en un an.', 'Here are the numbers. Sea freight has doubled in a year.'), options: [
        O('Si el transporte representa un tercio del precio, la subida justificada rondaría el diez por ciento, no el veinte.', 'Si le transport représente un tiers du prix, la hausse justifiée tournerait autour de dix pour cent, pas vingt.', 'If transport is a third of the price, a justified increase would be around ten per cent, not twenty.', 2, 'Argument chiffré et précis.', 'Precise, numbers-based argument.'),
        O('Los números no me interesan.', 'Les chiffres ne m’intéressent pas.', 'I’m not interested in numbers.', 0, 'Pourtant, c’est ton meilleur argument.', 'Yet they’re your best argument.'),
        O('Es mucho.', 'C’est beaucoup.', 'It’s a lot.', 1, 'Vague.', 'Vague.') ] },
      { pnj: D('Es un análisis justo. Aun así, necesitamos cierto margen.', 'C’est une analyse juste. Malgré tout, nous avons besoin d’une certaine marge.', 'That’s a fair analysis. Even so, we need some margin.'), options: [
        O('Le propongo un doce por ciento a cambio de un contrato a dos años y de aumentar nuestro volumen de compra.', 'Je vous propose douze pour cent en échange d’un contrat de deux ans et d’une hausse de notre volume d’achat.', 'I propose twelve per cent in exchange for a two-year contract and higher purchase volumes.', 2, 'Contrepartie claire : très professionnel.', 'Clear trade-off: very professional.'),
        O('Le doy un quince, y no se hable más.', 'Je vous donne quinze, et n’en parlons plus.', 'I’ll give you fifteen, and that’s the end of it.', 1, 'Un peu autoritaire.', 'A bit high-handed.'),
        O('Busquemos otro proveedor.', 'Cherchons un autre fournisseur.', 'Let’s find another supplier.', 0, 'Rupture prématurée.', 'Premature break-up.') ] },
      { pnj: D('Me parece razonable, siempre y cuando los pagos se hagan a treinta días.', 'Cela me paraît raisonnable, à condition que les paiements se fassent à trente jours.', 'That seems reasonable, provided payments are made within thirty days.'), options: [
        O('Trato hecho. Le haré llegar la propuesta por escrito para que la revise su departamento jurídico.', 'Marché conclu. Je vous ferai parvenir la proposition par écrit pour que votre service juridique l’examine.', 'Deal. I’ll send you the proposal in writing so your legal department can review it.', 2, '« Para que » + subjonctif et formalisation : impeccable.', '“Para que” + subjunctive and formalising it: flawless.'),
        O('De acuerdo.', 'D’accord.', 'Agreed.', 2, 'Correct.', 'Fine.'),
        O('Treinta días es imposible.', 'Trente jours, c’est impossible.', 'Thirty days is impossible.', 1, 'Si c’est vrai, contre-propose plutôt.', 'If so, counter-offer instead.') ] },
    ],
    fin: D('Excelente. Ha sido un placer negociar con usted. Seguimos en contacto.', 'Excellent. Ce fut un plaisir de négocier avec vous. Restons en contact.', 'Excellent. It’s been a pleasure negotiating with you. Let’s stay in touch.') });

  sim({ id: 'debate-tegucigalpa', niveau: 'C1', drapeau: '🇭🇳', decor: '📱', voix: 'es-HN', lieu: 'Tegucigalpa',
    titre: T('Débat télévisé : le portable à l’école', 'TV debate: phones at school'), es: 'Debate televisado sobre los móviles en las aulas',
    contexte: T('Tu es invité·e à un débat sur une chaîne hondurienne : faut-il interdire les téléphones portables dans les écoles ?', 'You’re a guest on a Honduran TV debate: should mobile phones be banned in schools?'),
    objectif: T('Défendre une position nuancée, répondre à une objection et conclure.', 'Defend a nuanced position, answer an objection and conclude.'),
    pnj: { nom: 'Lic. Paredes', emoji: '🎙️', role: T('présentateur', 'host') },
    etapes: [
      { pnj: D('Bienvenido. Varios países ya prohibieron el celular en las aulas. ¿Cuál es su postura?', 'Bienvenue. Plusieurs pays ont déjà interdit le portable en classe. Quelle est votre position ?', 'Welcome. Several countries have already banned phones in classrooms. What’s your position?'), options: [
        O('Más que prohibirlo sin más, abogaría por regular su uso: que esté guardado en clase, salvo cuando el docente lo considere útil.', 'Plutôt que de l’interdire purement et simplement, je plaiderais pour en réguler l’usage : qu’il soit rangé en classe, sauf quand l’enseignant le juge utile.', 'Rather than an outright ban, I’d argue for regulating its use: kept away in class, unless the teacher finds it useful.', 2, 'Position nuancée, conditionnel et subjonctif.', 'Nuanced stance, conditional and subjunctive.'),
        O('Hay que prohibirlo totalmente.', 'Il faut l’interdire totalement.', 'It must be banned completely.', 1, 'Position défendable mais peu nuancée.', 'Defensible but not nuanced.'),
        O('No tengo opinión.', 'Je n’ai pas d’avis.', 'I have no opinion.', 0, 'Dans un débat ?', 'In a debate?') ] },
      { pnj: D('Pero los estudios muestran que el celular reduce la concentración. ¿No es eso suficiente?', 'Mais les études montrent que le portable réduit la concentration. Cela ne suffit-il pas ?', 'But studies show phones reduce concentration. Isn’t that enough?'), options: [
        O('Sin duda es un dato preocupante; ahora bien, prohibir no enseña a usarlo con criterio, y esa es precisamente una competencia que la escuela debería desarrollar.', 'C’est sans doute une donnée préoccupante ; cela dit, interdire n’apprend pas à l’utiliser avec discernement, et c’est précisément une compétence que l’école devrait développer.', 'That’s certainly worrying; that said, banning doesn’t teach people to use it wisely, which is precisely a skill schools should develop.', 2, 'Concession + « ahora bien » + contre-argument.', 'Concession + “ahora bien” + counter-argument.'),
        O('Los estudios se equivocan.', 'Les études se trompent.', 'The studies are wrong.', 0, 'Nier les données affaiblit ta crédibilité.', 'Denying data hurts your credibility.'),
        O('Bueno, puede ser.', 'Bon, peut-être.', 'Well, maybe.', 1, 'Trop faible pour un débat.', 'Too weak for a debate.') ] },
      { pnj: D('Muchos padres dicen que necesitan localizar a sus hijos en todo momento.', 'Beaucoup de parents disent qu’ils ont besoin de joindre leurs enfants à tout moment.', 'Many parents say they need to reach their children at all times.'), options: [
        O('Es una preocupación legítima, que podría resolverse permitiendo el uso en los recreos o mediante la línea de la escuela.', 'C’est une préoccupation légitime, qui pourrait se résoudre en autorisant l’usage pendant les récréations ou via la ligne de l’école.', 'It’s a legitimate concern, which could be solved by allowing use at break time or via the school’s phone line.', 2, 'Tu reconnais et proposes une solution.', 'You acknowledge it and offer a solution.'),
        O('Los padres exageran.', 'Les parents exagèrent.', 'Parents exaggerate.', 0, 'Tu perds le public !', 'You’re losing the audience!'),
        O('Que llamen a la escuela.', 'Qu’ils appellent l’école.', 'Let them call the school.', 1, 'Idée juste mais formulée sèchement.', 'Fair idea, curtly put.') ] },
      { pnj: D('Nos queda un minuto. ¿Su conclusión?', 'Il nous reste une minute. Votre conclusion ?', 'We have one minute left. Your conclusion?'), options: [
        O('En definitiva, el problema no es tanto el aparato como el uso que hacemos de él. Educar en ese uso es, a mi juicio, más eficaz a largo plazo que cualquier prohibición.', 'En définitive, le problème n’est pas tant l’appareil que l’usage que nous en faisons. Éduquer à cet usage est, à mon avis, plus efficace à long terme que n’importe quelle interdiction.', 'Ultimately, the problem isn’t so much the device as how we use it. Teaching that use is, in my view, more effective in the long run than any ban.', 2, 'Conclusion structurée avec « no tanto… como ».', 'Structured conclusion with “no tanto… como”.'),
        O('Eso es todo, gracias.', 'C’est tout, merci.', 'That’s all, thanks.', 0, 'Occasion manquée.', 'Missed opportunity.'),
        O('Hay que pensarlo bien.', 'Il faut bien y réfléchir.', 'We need to think about it carefully.', 1, 'Un peu creux.', 'A bit empty.') ] },
    ],
    fin: D('Muchas gracias por sus aportes. Y a ustedes, queridos televidentes, ¿qué opinan? Escríbannos.', 'Merci beaucoup pour vos contributions. Et vous, chers téléspectateurs, qu’en pensez-vous ? Écrivez-nous.', 'Thank you for your contributions. And you, dear viewers, what do you think? Write to us.') });
})();
