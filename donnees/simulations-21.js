// Conversations 3D (6) : hôtel, boutique, place, maison, bureau. Format : voir simulations-16.js.
(function () {
  const N = window.sim3d;

  // ------------------------------------------------------- hôtel
  N('hotel-llegada-3d', 'A1', '🇲🇽', '🛎️', 'es-MX', 'Guanajuato', 'hotel', 'Arriver à l’hôtel|Checking in', 'La llegada al hotel',
    'Tu arrives fatigué avec ta valise. Tu as une réservation.|You arrive tired with your suitcase. You have a booking.', 'Donner ton nom et demander les informations utiles.|Give your name and ask for useful information.', 'Marisol|👩🏽‍💼|réceptionniste|receptionist', `
    V la llave|la clé|key|🔑; la noche|la nuit|night|🌙; el desayuno|le petit déjeuner|breakfast|🍳; incluido|compris, inclus|included|✅; la maleta|la valise|suitcase|🧳; la recepción|la réception|reception|🛎️
    P Buenas tardes, bienvenido. ¿Tiene reservación?|Bonjour, bienvenue. Avez-vous une réservation ?|Good afternoon, welcome. Do you have a reservation?
    2 Sí, a nombre de Martin.|Oui, au nom de Martin.|Yes, in the name of Martin.|« A nombre de » : la formule exacte.|“A nombre de”: the exact phrase.
    1 Sí, mi reservación es Martin.|Oui, ma réservation est Martin.|Yes, my reservation is Martin.|« A nombre de Martin ».|“A nombre de Martin”.
    0 No, tengo hambre.|Non, j’ai faim.|No, I’m hungry.|D’abord la chambre, ensuite le dîner !|First the room, then dinner!
    P Aquí está. ¿Son tres noches?|La voici. C’est pour trois nuits ?|Here it is. Is it three nights?
    2 Sí, tres noches. ¿El desayuno está incluido?|Oui, trois nuits. Le petit déjeuner est compris ?|Yes, three nights. Is breakfast included?|Question importante et bien accordée.|An important question, well agreed.
    1 Sí. ¿Hay desayuno gratis?|Oui. Il y a petit déjeuner gratuit ?|Yes. Is there free breakfast?|Bien ! « Incluido » est plus courant à l’hôtel.|Good! “Incluido” is more usual in hotels.
    0 Buenas noches tres veces.|Bonne nuit trois fois.|Good night three times.|Elle compte les nuits !|She’s counting nights!
    P Sí, de siete a diez. Su habitación es la doce.|Oui, de sept à dix heures. Votre chambre est la douze.|Yes, from seven to ten. Your room is number twelve.
    2 ¿Está en el primer piso?|Elle est au premier étage ?|Is it on the first floor?|« Primer » devant un nom masculin : juste.|“Primer” before a masculine noun: correct.
    1 ¿Es en piso primero?|C’est en étage premier ?|Is it on floor first?|« En el primer piso ».|“En el primer piso”.
    0 Tengo doce habitaciones.|J’ai douze chambres.|I have twelve rooms.|Une seule suffira !|One will do!
    P Sí. Aquí tiene la llave. ¿Le ayudo con la maleta?|Oui. Voici la clé. Je vous aide avec la valise ?|Yes. Here’s the key. Shall I help you with your suitcase?
    2 Sí, gracias, pesa mucho.|Oui, merci, elle est très lourde.|Yes, thank you, it’s very heavy.|« Pesa mucho » : naturel et simple.|“Pesa mucho”: natural and simple.
    1 Sí, es mucho grande.|Oui, elle est beaucoup grande.|Yes, it is much big.|« Es muy grande ».|“Es muy grande”.
    0 No, la llave no pesa.|Non, la clé n’est pas lourde.|No, the key isn’t heavy.|Elle parle de la valise.|She means the suitcase.
    P Con gusto. ¿Necesita algo más?|Avec plaisir. Vous avez besoin d’autre chose ?|My pleasure. Do you need anything else?
    2 ¿Cuál es la clave del wifi?|Quel est le mot de passe du wifi ?|What’s the wifi password?|La question de tous les voyageurs.|Every traveller’s question.
    1 ¿Wifi cómo?|Wifi comment ?|Wifi how?|« ¿Cuál es la clave del wifi? ».|“¿Cuál es la clave del wifi?”.
    0 Sí, un caballo blanco.|Oui, un cheval blanc.|Yes, a white horse.|Le service d’étage a ses limites !|Room service has its limits!
    F Está en la tarjeta, junto a la llave. ¡Que descanse!|Il est sur la carte, avec la clé. Reposez-vous bien !|It’s on the card, with the key. Rest well!`);

  N('hotel-averia-3d', 'A2', '🇨🇺', '🚿', 'es-CU', 'La Habana', 'hotel', 'Pas d’eau chaude|No hot water', 'No hay agua caliente',
    'La douche est glacée et la climatisation fait du bruit.|The shower is freezing and the air conditioning is noisy.', 'Signaler les problèmes et obtenir une solution.|Report the problems and get a solution.', 'Osvaldo|👨🏾‍💼|réceptionniste|receptionist', `
    V la ducha|la douche|shower|🚿; el aire acondicionado|la climatisation|air conditioning|❄️; roto|cassé|broken|💔; funcionar|fonctionner|to work|⚙️; arreglar|réparer|to fix|🔧; la toalla|la serviette|towel|🧺
    P Buenos días. ¿Durmió bien?|Bonjour. Vous avez bien dormi ?|Good morning. Did you sleep well?
    2 No mucho. No hay agua caliente en la ducha.|Pas vraiment. Il n’y a pas d’eau chaude dans la douche.|Not really. There’s no hot water in the shower.|« No hay » + problème : direct et poli.|“No hay” + problem: direct and polite.
    1 No. La agua es fría.|Non. La eau est froide.|No. The water is cold.|On dit « el agua está fría ».|Say “el agua está fría”.
    0 Sí, dormí en la ducha.|Oui, j’ai dormi sous la douche.|Yes, I slept in the shower.|Aïe, ton dos !|Ouch, your back!
    P Ay, disculpe. ¿Hay algún otro problema?|Oh, pardon. Y a-t-il un autre problème ?|Oh, I’m sorry. Is there any other problem?
    2 Sí, el aire acondicionado hace mucho ruido.|Oui, la climatisation fait beaucoup de bruit.|Yes, the air conditioning is very noisy.|« Hacer ruido » : l’expression juste.|“Hacer ruido”: the right expression.
    1 Sí, el aire es ruido.|Oui, l’air est bruit.|Yes, the air is noise.|« El aire hace ruido ».|“El aire hace ruido”.
    0 Sí, el mar está muy lejos.|Oui, la mer est très loin.|Yes, the sea is too far.|Il ne peut pas la rapprocher !|He can’t move it closer!
    P Voy a llamar al técnico para que lo arregle.|Je vais appeler le technicien pour qu’il répare ça.|I’ll call the technician to fix it.
    2 ¿Cuánto va a tardar? Quiero ducharme.|Combien de temps ça va prendre ? Je veux me doucher.|How long will it take? I want to have a shower.|« Tardar » pour la durée : très bien.|“Tardar” for time taken: very good.
    1 ¿Cuándo viene técnico?|Quand vient technicien ?|When does technician come?|Ajoute l’article : « el técnico ».|Add the article: “el técnico”.
    0 Yo soy el técnico.|Je suis le technicien.|I am the technician.|Alors répare la douche !|Then fix the shower!
    P Una hora. Si quiere, puede cambiar de habitación.|Une heure. Si vous voulez, vous pouvez changer de chambre.|One hour. If you like, you can change rooms.
    2 Sí, prefiero cambiar. ¿Tiene una con vista al mar?|Oui, je préfère changer. Vous en avez une avec vue sur la mer ?|Yes, I’d rather change. Do you have one with a sea view?|Bien joué : qui ne tente rien n’a rien !|Well played: nothing ventured, nothing gained!
    1 Sí, cambio. Quiero ver mar.|Oui, je change. Je veux voir mer.|Yes, I change. I want see sea.|« Con vista al mar ».|“Con vista al mar”.
    0 No, prefiero cambiar de camisa.|Non, je préfère changer de chemise.|No, I’d rather change my shirt.|D’accord, mais la douche ?|Fine, but the shower?
    P Tiene suerte: hay una libre en el quinto piso.|Vous avez de la chance : il y en a une libre au cinquième étage.|You’re in luck: there’s one free on the fifth floor.
    2 ¡Estupendo! ¿Me da también unas toallas limpias?|Formidable ! Vous me donnez aussi des serviettes propres ?|Great! Could I also have some clean towels?|Demande simple et complète.|A simple, complete request.
    1 Muy bien. Y toallas nuevos.|Très bien. Et serviettes neufs.|Very good. And new towels.|Accord : « toallas nuevas » ou « limpias ».|Agreement: “toallas nuevas” or “limpias”.
    0 ¿El quinto elemento?|Le cinquième élément ?|The fifth element?|Le cinquième étage !|The fifth floor!
    F Enseguida se las suben. Y disculpe la molestia.|On vous les monte tout de suite. Et pardon pour le dérangement.|They’ll bring them right up. And sorry for the trouble.`);

  N('hotel-overbooking-3d', 'B2', '🇪🇸', '😤', 'es-ES', 'Palma', 'hotel', 'Hôtel complet malgré tout|Overbooked', 'Exceso de reservas',
    'Il est minuit. Tu as payé, mais il n’y a plus de chambre.|It’s midnight. You’ve paid, but there’s no room left.', 'Défendre tes droits avec fermeté et courtoisie.|Defend your rights firmly and politely.', 'Bernat|👨🏼‍💼|responsable de nuit|night manager', `
    V hacerse cargo de|prendre en charge|to take care of, to cover|🧾; el inconveniente|le désagrément|inconvenience|😕; la compensación|le dédommagement|compensation|💶; exigir|exiger|to demand|☝️; la hoja de reclamaciones|le formulaire de réclamation|complaints form|📝; el traslado|le transfert|transfer|🚕
    P Lamento comunicarle que no nos quedan habitaciones.|Je regrette de vous annoncer qu’il ne nous reste plus de chambre.|I’m sorry to tell you we have no rooms left.
    2 Tiene que haber un malentendido: la reserva está pagada desde marzo.|Il doit y avoir un malentendu : la réservation est payée depuis mars.|There must be a misunderstanding: the booking has been paid since March.|« Tiene que haber » : probabilité ferme mais polie.|“Tiene que haber”: firm yet polite probability.
    1 No es posible, yo pagué en marzo.|Ce n’est pas possible, j’ai payé en mars.|It’s not possible, I paid in March.|Correct. « Debe de haber un error » nuance davantage.|Correct. “Debe de haber un error” is more nuanced.
    0 Pues duermo en su cama.|Alors je dors dans votre lit.|Then I’ll sleep in your bed.|Reste ferme, mais courtois.|Stay firm, but polite.
    P Hemos tenido un exceso de reservas, algo excepcional.|Nous avons eu trop de réservations, c’est exceptionnel.|We were overbooked, which is exceptional.
    2 Comprendo, pero ustedes deberían hacerse cargo de la situación.|Je comprends, mais vous devriez prendre la situation en charge.|I understand, but you should take care of the situation.|Responsabilité clairement posée.|Responsibility clearly stated.
    1 Es su problema, no mi problema.|C’est votre problème, pas mon problème.|It’s your problem, not my problem.|Compréhensible, mais plus efficace au conditionnel.|Understandable, but the conditional works better.
    0 Yo también soy excepcional.|Moi aussi, je suis exceptionnel.|I’m exceptional too.|Sans doute, mais sans lit !|No doubt, but without a bed!
    P Le hemos buscado una habitación en otro hotel, a diez minutos.|Nous vous avons trouvé une chambre dans un autre hôtel, à dix minutes.|We’ve found you a room in another hotel, ten minutes away.
    2 ¿De la misma categoría, y con el traslado a su cargo?|De la même catégorie, et avec le transfert à vos frais ?|Of the same category, and with the transfer at your expense?|Deux conditions précises : négociation modèle.|Two precise conditions: a model negotiation.
    1 ¿Es bueno? ¿Quién paga el taxi?|Il est bien ? Qui paie le taxi ?|Is it good? Who pays the taxi?|Bonnes questions. « A su cargo » = à vos frais.|Good questions. “A su cargo” means at your expense.
    0 Diez minutos andando de espaldas.|Dix minutes en marchant à reculons.|Ten minutes walking backwards.|Demande plutôt qui paie le taxi !|Ask who pays for the taxi instead!
    P Superior, incluso, y el taxi lo pagamos nosotros.|Supérieure, même, et le taxi, c’est nous qui le payons.|Higher, in fact, and we’ll pay for the taxi.
    2 Se lo agradezco. Aun así, quisiera una compensación por las molestias.|Je vous en remercie. Malgré tout, j’aimerais un dédommagement pour le désagrément.|I appreciate it. Even so, I’d like compensation for the inconvenience.|« Aun así » : concéder sans céder.|“Aun así”: conceding without giving in.
    1 Gracias, pero quiero también dinero.|Merci, mais je veux aussi de l’argent.|Thanks, but I want money too.|Le mot juste : « una compensación ».|The right word: “una compensación”.
    0 Entonces quiero el hotel entero.|Alors je veux l’hôtel entier.|Then I want the whole hotel.|Un peu gourmand !|A bit greedy!
    P Le devolvemos la primera noche. ¿Le parece bien?|Nous vous remboursons la première nuit. Cela vous convient ?|We’ll refund the first night. Is that all right?
    2 De acuerdo, siempre que me lo confirme por escrito.|D’accord, à condition que vous me le confirmiez par écrit.|All right, as long as you confirm it in writing.|« Siempre que » + subjonctif : magistral.|“Siempre que” + subjunctive: masterful.
    1 Sí, pero escriba eso.|Oui, mais écrivez ça.|Yes, but write that.|« ¿Me lo confirma por escrito? ».|“¿Me lo confirma por escrito?”.
    0 No me parezco a nadie.|Je ne ressemble à personne.|I don’t look like anyone.|« ¿Le parece bien? » = ça vous va ?|“¿Le parece bien?” means is that OK?
    F Ahora mismo le imprimo el documento. Le ruego que nos disculpe.|Je vous imprime le document tout de suite. Je vous prie de nous excuser.|I’ll print the document right now. Please accept our apologies.`);

  // ------------------------------------------------------- boutique
  N('tienda-regalo-3d', 'A2', '🇵🇪', '🎁', 'es-PE', 'Cusco', 'tienda', 'Un cadeau pour maman|A present for Mum', 'Un regalo para mi madre',
    'Tu cherches un cadeau en laine d’alpaga avant de rentrer.|You’re looking for an alpaca wool present before going home.', 'Décrire la personne et choisir un cadeau.|Describe the person and choose a present.', 'Milagros|👩🏽|vendeuse|shop assistant', `
    V el regalo|le cadeau|present|🎁; la bufanda|l’écharpe|scarf|🧣; la lana|la laine|wool|🧶; suave|doux|soft|☁️; la talla|la taille (vêtement)|size|📏; envolver|emballer|to wrap|🎀
    P Bienvenido. ¿Busca algo en especial?|Bienvenue. Vous cherchez quelque chose en particulier ?|Welcome. Are you looking for anything special?
    2 Sí, un regalo para mi madre.|Oui, un cadeau pour ma mère.|Yes, a present for my mother.|Direct et clair.|Direct and clear.
    1 Sí, regalo por mi madre.|Oui, cadeau par ma mère.|Yes, present by my mother.|Destinataire : « para mi madre ».|For the recipient: “para mi madre”.
    0 Busco a mi madre.|Je cherche ma mère.|I’m looking for my mother.|Elle est perdue ? Il manque « un regalo » !|Is she lost? “Un regalo” is missing!
    P ¡Qué lindo! ¿Cómo es ella?|C’est mignon ! Comment est-elle ?|How sweet! What is she like?
    2 Es alta, elegante y siempre tiene frío.|Elle est grande, élégante et elle a toujours froid.|She’s tall, elegant and always cold.|« Es » pour le portrait, « tiene » pour le froid.|“Es” for the portrait, “tiene” for the cold.
    1 Ella es alto y elegante.|Elle est grand et élégante.|She is tall and elegant.|Accord : « alta ».|Agreement: “alta”.
    0 Está en la cocina.|Elle est à la cuisine.|She’s in the kitchen.|« ¿Cómo es? » demande une description.|“¿Cómo es?” asks for a description.
    P Entonces una bufanda. Toque, es lana de alpaca.|Alors une écharpe. Touchez, c’est de la laine d’alpaga.|Then a scarf. Feel it, it’s alpaca wool.
    2 ¡Qué suave! ¿La tiene en otro color?|Que c’est doux ! Vous l’avez dans une autre couleur ?|It’s so soft! Do you have it in another colour?|Le pronom « la » reprend « la bufanda ».|The pronoun “la” stands for “la bufanda”.
    1 Es suave mucho. ¿Otro color?|C’est doux beaucoup. Autre couleur ?|It’s soft much. Other colour?|« Es muy suave ».|“Es muy suave”.
    0 ¿Y dónde está el resto del animal?|Et où est le reste de l’animal ?|And where’s the rest of the animal?|Il court dans les Andes !|It’s running around the Andes!
    P En azul, en rojo y en gris.|En bleu, en rouge et en gris.|In blue, red and grey.
    2 Me llevo la azul. ¿Me la puede envolver?|Je prends la bleue. Vous pouvez me l’emballer ?|I’ll take the blue one. Could you wrap it for me?|« La azul » : sans répéter le nom.|“La azul”: no need to repeat the noun.
    1 Quiero azul. Con papel de regalo.|Je veux bleu. Avec papier cadeau.|I want blue. With gift paper.|Bien ! « Me llevo la azul ».|Good! “Me llevo la azul”.
    0 Todos los colores juntos.|Toutes les couleurs ensemble.|All the colours together.|Il faudrait en tricoter une exprès !|She’d have to knit one specially!
    P Claro. Son ochenta soles. ¿Quiere una tarjeta?|Bien sûr. C’est quatre-vingts soles. Vous voulez une carte ?|Of course. That’s eighty soles. Would you like a card?
    2 Sí, voy a escribir: «Para que no pases frío».|Oui, je vais écrire : « Pour que tu n’aies pas froid ».|Yes, I’m going to write: “So you don’t get cold”.|« Para que » + subjonctif, et quelle tendresse !|“Para que” + subjunctive, and so tender!
    1 Sí. Escribo: «No frío, mamá».|Oui. J’écris : « Pas froid, maman ».|Yes. I write: “No cold, Mum”.|Touchant ! « Para que no tengas frío ».|Touching! “Para que no tengas frío”.
    0 No, pago con ochenta tarjetas.|Non, je paie avec quatre-vingts cartes.|No, I’ll pay with eighty cards.|Ici, « tarjeta » = carte de vœux.|Here “tarjeta” is a greetings card.
    F ¡Ay, le va a encantar! Buen viaje.|Oh, elle va adorer ! Bon voyage.|Oh, she’ll love it! Have a good trip.`);

  N('tienda-devolucion-3d', 'B1', '🇪🇸', '👗', 'es-ES', 'Murcia', 'tienda', 'Rendre un article|Returning an item', 'Una devolución',
    'La veste achetée hier a un trou dans la manche.|The jacket you bought yesterday has a hole in the sleeve.', 'Demander un échange ou un remboursement.|Ask for an exchange or a refund.', 'Rubén|👨🏻|vendeur|shop assistant', `
    V la devolución|le retour, le remboursement|return, refund|↩️; el agujero|le trou|hole|🕳️; la manga|la manche|sleeve|🧥; el tique|le ticket de caisse|receipt|🧾; el vale|le bon d’achat|voucher|🎟️; el probador|la cabine d’essayage|fitting room|🚪
    P Hola, ¿en qué puedo ayudarte?|Bonjour, en quoi puis-je t’aider ?|Hello, how can I help you?
    2 Compré esta chaqueta ayer y tiene un agujero en la manga.|J’ai acheté cette veste hier et elle a un trou dans la manche.|I bought this jacket yesterday and it has a hole in the sleeve.|Les faits, dans l’ordre : très efficace.|The facts, in order: very effective.
    1 Esta chaqueta está mal. Hay un agujero.|Cette veste est mal. Il y a un trou.|This jacket is wrong. There is a hole.|Clair. Précise quand et où.|Clear. Say when and where.
    0 Mi chaqueta tiene hambre.|Ma veste a faim.|My jacket is hungry.|« Agujero » (trou), pas « hambre » !|“Agujero” (hole), not “hambre”!
    P Vaya, lo siento. ¿Tienes el tique?|Mince, désolé. Tu as le ticket ?|Oh dear, I’m sorry. Do you have the receipt?
    2 Sí, y todavía lleva la etiqueta puesta.|Oui, et elle a encore son étiquette.|Yes, and it still has the label on.|Argument imparable !|An unbeatable argument!
    1 Sí, tique y etiqueta es aquí.|Oui, ticket et étiquette est ici.|Yes, receipt and label is here.|« Están aquí », au pluriel.|“Están aquí”, plural.
    0 Sí, tengo un tic nervioso.|Oui, j’ai un tic nerveux.|Yes, I have a nervous tic.|« Tique » = ticket de caisse.|“Tique” means receipt.
    P Perfecto. ¿Prefieres otra igual o un vale?|Parfait. Tu préfères la même ou un bon d’achat ?|Perfect. Would you prefer the same one or a voucher?
    2 Preferiría que me devolvierais el dinero.|Je préférerais que vous me remboursiez.|I’d rather you gave me my money back.|Conditionnel + subjonctif imparfait : chapeau !|Conditional + past subjunctive: hats off!
    1 Prefiero dinero.|Je préfère argent.|I prefer money.|Compris. « Prefiero que me devuelvas el dinero ».|Understood. “Prefiero que me devuelvas el dinero”.
    0 Vale, vale, vale.|D’accord, d’accord, d’accord.|OK, OK, OK.|« Un vale » est un bon d’achat !|“Un vale” is a voucher!
    P No hay problema. ¿Seguro que no quieres probarte otra? Ha llegado una verde.|Pas de problème. Tu es sûr de ne pas vouloir en essayer une autre ? Il en est arrivé une verte.|No problem. Sure you don’t want to try another? A green one has come in.
    2 Bueno, me la pruebo. ¿Dónde está el probador?|Bon, je l’essaie. Où est la cabine ?|All right, I’ll try it on. Where’s the fitting room?|« Probarse » avec deux pronoms : bravo.|“Probarse” with two pronouns: well done.
    1 Sí, yo pruebo verde. ¿Dónde?|Oui, j’essaie verte. Où ?|Yes, I try green. Where?|« Me pruebo la verde ».|“Me pruebo la verde”.
    0 No, el verde no sabe a nada.|Non, le vert n’a goût de rien.|No, green tastes of nothing.|« Probarse » ici = essayer.|“Probarse” here means to try on.
    P Al fondo. ¿Qué tal te queda?|Au fond. Elle te va ?|At the back. How does it fit?
    2 Me queda genial. Al final me quedo con esta.|Elle me va super bien. Finalement, je garde celle-ci.|It fits great. I’ll keep this one after all.|« Me queda » / « me quedo con » : jeu réussi !|“Me queda” / “me quedo con”: nicely played!
    1 Está bien en mí. La compro.|Elle est bien sur moi. Je l’achète.|It’s good on me. I’ll buy it.|Bien. L’expression : « me queda bien ».|Good. The expression: “me queda bien”.
    0 Me quedan tres euros.|Il me reste trois euros.|I have three euros left.|Autre sens de « quedar » ! Ici : elle te va ?|Another meaning of “quedar”! Here: does it fit?
    F ¡Sabía que te gustaría! Y esta la he revisado yo mismo.|Je savais qu’elle te plairait ! Et celle-ci, je l’ai vérifiée moi-même.|I knew you’d like it! And I’ve checked this one myself.`);

  // ------------------------------------------------------- place
  N('calle-foto-3d', 'A1', '🇪🇨', '📷', 'es-EC', 'Quito', 'calle', 'Une photo, s’il vous plaît|A photo, please', '¿Me hace una foto?',
    'La place est magnifique. Tu voudrais une photo devant la fontaine.|The square is beautiful. You’d like a photo in front of the fountain.', 'Demander un service à un passant.|Ask a passer-by for a favour.', 'Fausto|👨🏽|passant|passer-by', `
    V la foto|la photo|photo|📷; la fuente|la fontaine|fountain|⛲; delante de|devant|in front of|🧍; la sonrisa|le sourire|smile|😊; la plaza|la place|square|🏛️; el botón|le bouton|button|🔘
    P Buenas tardes. ¿Necesita ayuda?|Bonjour. Vous avez besoin d’aide ?|Good afternoon. Do you need help?
    2 Sí, por favor. ¿Me puede tomar una foto?|Oui, s’il vous plaît. Pouvez-vous me prendre en photo ?|Yes, please. Can you take a photo of me?|« Tomar una foto » en Amérique, « hacer » en Espagne.|“Tomar una foto” in Latin America, “hacer” in Spain.
    1 Sí. Una foto yo.|Oui. Une photo moi.|Yes. A photo me.|« ¿Me toma una foto? ».|“¿Me toma una foto?”.
    0 No, soy una fuente.|Non, je suis une fontaine.|No, I am a fountain.|Quelle imagination !|What an imagination!
    P Claro. ¿Dónde se quiere poner?|Bien sûr. Où voulez-vous vous mettre ?|Of course. Where do you want to stand?
    2 Aquí, delante de la fuente.|Ici, devant la fontaine.|Here, in front of the fountain.|Préposition parfaite.|Perfect preposition.
    1 Aquí, delante la fuente.|Ici, devant la fontaine.|Here, in front the fountain.|Avec « de » : « delante de la fuente ».|With “de”: “delante de la fuente”.
    0 Dentro de la foto.|Dans la photo.|Inside the photo.|Logique ! Mais où sur la place ?|Logical! But where in the square?
    P ¿Qué botón toco?|J’appuie sur quel bouton ?|Which button do I press?
    2 Este, el botón blanco.|Celui-ci, le bouton blanc.|This one, the white button.|« Este » pour montrer : bien.|“Este” to point: good.
    1 Esta, el blanca.|Celle-ci, le blanche.|This, the white.|« Botón » est masculin : « este, el blanco ».|“Botón” is masculine: “este, el blanco”.
    0 No toque nada.|Ne touchez à rien.|Don’t touch anything.|Pas pratique pour la photo !|Not practical for a photo!
    P Listo. ¡Una sonrisa! Uno, dos, tres…|Prêt. Un sourire ! Un, deux, trois…|Ready. Smile! One, two, three…
    2 ¿Puede hacer otra, por favor?|Vous pouvez en faire une autre, s’il vous plaît ?|Can you take another one, please?|« Otra » : une autre, sans « una ».|“Otra”: another one, without “una”.
    1 ¿Una otra foto?|Une autre photo ?|An other photo?|Jamais « una otra » : juste « otra ».|Never “una otra”: just “otra”.
    0 Cuatro, cinco, seis.|Quatre, cinq, six.|Four, five, six.|Bravo pour les nombres !|Well done with the numbers!
    P Sí, claro. ¿Le gusta esta?|Oui, bien sûr. Celle-ci vous plaît ?|Yes, of course. Do you like this one?
    2 ¡Es perfecta! Muchas gracias, muy amable.|Elle est parfaite ! Merci beaucoup, c’est très gentil.|It’s perfect! Thank you very much, very kind.|« Muy amable » : merci tout en élégance.|“Muy amable”: an elegant thank you.
    1 Es perfecto. Gracias.|C’est parfait. Merci.|It’s perfect. Thanks.|« La foto » : « es perfecta ».|“La foto”: “es perfecta”.
    0 No, no me gusta la gente.|Non, je n’aime pas les gens.|No, I don’t like people.|Il voulait juste aider !|He just wanted to help!
    F De nada. Suba al mirador: ¡la vista es increíble!|De rien. Montez au belvédère : la vue est incroyable !|You’re welcome. Go up to the viewpoint: the view is incredible!`);

  N('calle-artista-3d', 'C1', '🇦🇷', '🎨', 'es-AR', 'Buenos Aires', 'calle', 'L’art de la rue|Street art', 'El arte de la calle',
    'Une peintre termine une fresque sur la place. Tu engages la discussion.|A painter is finishing a mural in the square. You start talking.', 'Débattre de l’art urbain avec finesse.|Discuss urban art with subtlety.', 'Renata|👩🏻|muraliste|muralist', `
    V el mural|la fresque murale|mural|🎨; efímero|éphémère|ephemeral|🍂; el lienzo|la toile|canvas|🖼️; apropiarse de|s’approprier|to appropriate|🤲; la huella|la trace, l’empreinte|mark, footprint|👣; por encargo|sur commande|commissioned|📜
    P Cuidado con la pintura fresca. ¿Te gusta o te incomoda?|Attention à la peinture fraîche. Ça te plaît ou ça te dérange ?|Mind the wet paint. Do you like it or does it unsettle you?
    2 Las dos cosas, y sospecho que esa era la intención.|Les deux, et je soupçonne que c’était l’intention.|Both, and I suspect that was the intention.|Réponse subtile, digne d’une critique.|A subtle answer, worthy of a critic.
    1 Me gusta, pero es raro.|J’aime, mais c’est bizarre.|I like it, but it’s strange.|Bien. Creuse : pourquoi « raro » ?|Good. Dig deeper: why “raro”?
    0 Me incomodan los zapatos.|Ce sont mes chaussures qui me gênent.|It’s my shoes that bother me.|Elle parle de son œuvre.|She means her work.
    P Exacto. Si nadie se detiene, el muro no dice nada.|Exact. Si personne ne s’arrête, le mur ne dit rien.|Exactly. If nobody stops, the wall says nothing.
    2 ¿Y no te duele que mañana puedan taparlo?|Et ça ne te fait pas mal qu’on puisse le recouvrir demain ?|Doesn’t it hurt that it could be painted over tomorrow?|« Doler que » + subjonctif : belle maîtrise.|“Doler que” + subjunctive: fine command.
    1 ¿Pero si mañana lo borran?|Mais si demain on l’efface ?|But if tomorrow they erase it?|Bonne idée. « ¿No te importa que lo borren? ».|Good idea. “¿No te importa que lo borren?”.
    0 Los muros no hablan español.|Les murs ne parlent pas espagnol.|Walls don’t speak Spanish.|C’est une métaphore !|It’s a metaphor!
    P Al contrario: lo efímero obliga a mirar ahora.|Au contraire : l’éphémère oblige à regarder maintenant.|On the contrary: the ephemeral forces you to look now.
    2 De ahí que se sienta tan vivo, a diferencia de un cuadro de museo.|D’où cette sensation de vie, contrairement à un tableau de musée.|Hence it feels so alive, unlike a museum painting.|« De ahí que » + subjonctif : niveau remarquable.|“De ahí que” + subjunctive: a remarkable level.
    1 Por eso es más vivo que en el museo.|C’est pour ça que c’est plus vivant qu’au musée.|That’s why it’s more alive than in a museum.|Très bien. « De ahí que » élève encore le registre.|Very good. “De ahí que” raises the register further.
    0 Yo miro ahora la hora.|Moi, je regarde l’heure.|I’m looking at the time now.|Reste encore un peu !|Stay a bit longer!
    P ¿Y si te digo que este me lo encargó el municipio?|Et si je te dis que celui-ci m’a été commandé par la mairie ?|And if I told you the council commissioned this one?
    2 Habría quien lo llamara contradicción; yo diría que depende de cuánta libertad te dejaron.|Certains y verraient une contradiction ; moi, je dirais que ça dépend de la liberté qu’on t’a laissée.|Some would call it a contradiction; I’d say it depends on how much freedom they gave you.|Nuance parfaite, sans juger.|Perfect nuance, without judging.
    1 Entonces no eres libre.|Alors tu n’es pas libre.|Then you’re not free.|Un peu tranché. Nuance avec « depende de… ».|A bit blunt. Add nuance with “depende de…”.
    0 El municipio pinta muy mal.|La mairie peint très mal.|The council paints very badly.|C’est elle qui a peint !|She’s the one who painted it!
    P Toda. Hasta me dejaron criticarlos a ellos, ahí, en la esquina.|Toute. Ils m’ont même laissée les critiquer, eux, là, dans le coin.|All of it. They even let me criticise them, there, in the corner.
    2 ¡Qué ironía! Aunque quizá así se apropien de la crítica.|Quelle ironie ! Quoique, ainsi, ils s’approprient peut-être la critique.|How ironic! Although perhaps that way they appropriate the criticism.|Argument final brillant.|A brilliant final argument.
    1 Es irónico. Ellos son inteligentes.|C’est ironique. Ils sont intelligents.|It’s ironic. They’re intelligent.|Bonne piste : développe avec « quizá… ».|Good lead: develop it with “quizá…”.
    0 No veo ninguna esquina redonda.|Je ne vois aucun coin rond.|I can’t see any round corner.|Regarde le détail de la fresque !|Look at the detail in the mural!
    F Me dejaste pensando. Agarrá un pincel: ese pedacito es tuyo.|Tu me fais réfléchir. Prends un pinceau : ce petit bout est à toi.|You’ve got me thinking. Grab a brush: that little bit is yours.`);

  // ------------------------------------------------------- maison
  N('casa-invitado-3d', 'A2', '🇪🇸', '🏡', 'es-ES', 'Granada', 'casa', 'Invité chez Paula|A guest at Paula’s', 'Invitado en casa de Paula',
    'Tu passes le week-end chez une amie. Elle te fait visiter.|You’re spending the weekend at a friend’s. She shows you around.', 'Être un invité poli et proposer ton aide.|Be a polite guest and offer to help.', 'Paula|👩🏼|amie|friend', `
    V el invitado|l’invité|guest|🚪; el salón|le salon|living room|🛋️; el sofá cama|le canapé-lit|sofa bed|🛏️; poner la mesa|mettre la table|to lay the table|🍽️; como en casa|comme chez soi|at home|🏡; el mando|la télécommande (Espagne)|remote control (Spain)|📺
    P ¡Pasa, pasa! Estás en tu casa.|Entre, entre ! Fais comme chez toi.|Come in, come in! Make yourself at home.
    2 ¡Gracias por invitarme! Te he traído unos dulces.|Merci de m’avoir invité ! Je t’ai apporté des douceurs.|Thanks for having me! I’ve brought you some sweets.|Remercier et offrir : l’invité idéal.|Thanking and giving: the ideal guest.
    1 Gracias por invitación. Dulces para ti.|Merci pour invitation. Bonbons pour toi.|Thanks for invitation. Sweets for you.|« Gracias por la invitación » ou « por invitarme ».|“Gracias por la invitación” or “por invitarme”.
    0 No, mi casa está en otra calle.|Non, ma maison est dans une autre rue.|No, my house is on another street.|« Estás en tu casa » : formule d’accueil !|“Estás en tu casa” is a welcoming phrase!
    P ¡Qué detalle! Mira, este es el salón. Dormirás en el sofá cama.|Quelle attention ! Regarde, voici le salon. Tu dormiras sur le canapé-lit.|How thoughtful! Look, this is the living room. You’ll sleep on the sofa bed.
    2 Parece muy cómodo. ¡Qué salón tan bonito!|Il a l’air très confortable. Quel joli salon !|It looks very comfortable. What a lovely living room!|« ¡Qué… tan…! » : exclamation réussie.|“¡Qué… tan…!”: a successful exclamation.
    1 Es cómodo. Salón bonito.|Il est confortable. Salon joli.|It’s comfortable. Nice living room.|« ¡Qué salón tan bonito! ».|“¡Qué salón tan bonito!”.
    0 Prefiero tu cama.|Je préfère ton lit.|I prefer your bed.|Un peu sans gêne !|A bit cheeky!
    P ¿Tienes hambre? Estoy preparando la cena.|Tu as faim ? Je prépare le dîner.|Are you hungry? I’m making dinner.
    2 Mucha. ¿Te ayudo en algo?|Très. Je t’aide à quelque chose ?|Very. Can I help with anything?|« Mucha », accordé avec « hambre ». Bravo !|“Mucha”, agreeing with “hambre”. Well done!
    1 Mucho. ¿Yo ayudo?|Beaucoup. J’aide ?|Much. I help?|« Hambre » est féminin : « mucha ».|“Hambre” is feminine: “mucha”.
    0 No, tengo veinte años.|Non, j’ai vingt ans.|No, I’m twenty.|« Hambre », pas « años » !|“Hambre”, not “años”!
    P Sí, pon la mesa, por favor. Los platos están arriba.|Oui, mets la table, s’il te plaît. Les assiettes sont en haut.|Yes, lay the table, please. The plates are up there.
    2 Vale. ¿Cuántos somos esta noche?|D’accord. On est combien ce soir ?|OK. How many of us are there tonight?|Question logique et naturelle.|A logical, natural question.
    1 Vale. ¿Cuántos platos yo pongo?|D’accord. Combien d’assiettes je mets ?|OK. How many plates do I put?|Très bien, même sans « yo » !|Very good, even without “yo”!
    0 ¿Dónde pongo la mesa? Pesa mucho.|Je mets la table où ? Elle est lourde.|Where do I put the table? It’s heavy.|« Poner la mesa » = mettre le couvert !|“Poner la mesa” means to set the table!
    P Cinco: vienen mis vecinos. Son muy graciosos.|Cinq : mes voisins viennent. Ils sont très drôles.|Five: my neighbours are coming. They’re very funny.
    2 ¡Qué bien! Tengo ganas de conocerlos.|Super ! J’ai hâte de les rencontrer.|Great! I’m looking forward to meeting them.|« Tener ganas de » : envie et enthousiasme.|“Tener ganas de”: desire and enthusiasm.
    1 Bien. Quiero saber ellos.|Bien. Je veux savoir eux.|Good. I want to know them.|Pour une personne : « conocerlos ».|For people: “conocerlos”.
    0 Entonces me voy al hotel.|Alors je vais à l’hôtel.|Then I’m going to the hotel.|Reste, ils sont drôles !|Stay, they’re funny!
    F ¡Ya llaman a la puerta! Abre tú, que yo tengo las manos llenas.|On frappe déjà ! Ouvre, toi, j’ai les mains pleines.|They’re at the door! You get it, my hands are full.`);

  N('casa-mudanza-3d', 'B1', '🇨🇱', '📦', 'es-CL', 'Concepción', 'casa', 'Jour de déménagement|Moving day', 'El día de la mudanza',
    'Des cartons partout. Ton frère t’aide à t’installer.|Boxes everywhere. Your brother is helping you move in.', 'Organiser la pièce et donner des consignes.|Organise the room and give instructions.', 'Benja|👨🏻|frère|brother', `
    V la mudanza|le déménagement|house move|🚚; la caja|le carton, la boîte|box|📦; el mueble|le meuble|piece of furniture|🪑; el rincón|le coin (d’une pièce)|corner|📐; colgar|accrocher, suspendre|to hang|🖼️; frágil|fragile|fragile|🥚
    P ¡Uf! Esta es la última caja. ¿Dónde la dejo?|Ouf ! C’est le dernier carton. Je le pose où ?|Phew! This is the last box. Where do I put it?
    2 Déjala en el rincón, y con cuidado, que es frágil.|Pose-le dans le coin, et doucement, c’est fragile.|Leave it in the corner, and carefully, it’s fragile.|Impératif + pronom, et « que » explicatif.|Imperative + pronoun, and an explanatory “que”.
    1 Pones allí. Es frágil.|Tu mets là. C’est fragile.|You put there. It’s fragile.|À l’impératif : « ponla allí ».|In the imperative: “ponla allí”.
    0 Déjala en la calle.|Laisse-le dans la rue.|Leave it in the street.|Après tout ce travail ?!|After all that work?!
    P Ya. ¿Y el sofá? Tapa la ventana.|D’accord. Et le canapé ? Il cache la fenêtre.|OK. And the sofa? It’s blocking the window.
    2 Tienes razón, movámoslo contra la pared.|Tu as raison, déplaçons-le contre le mur.|You’re right, let’s move it against the wall.|« Movámoslo » : subjonctif et pronom. Superbe !|“Movámoslo”: subjunctive and pronoun. Superb!
    1 Sí, vamos a mover en pared.|Oui, on va bouger dans mur.|Yes, let’s move in wall.|« Vamos a moverlo contra la pared ».|“Vamos a moverlo contra la pared”.
    0 Movamos la ventana.|Déplaçons la fenêtre.|Let’s move the window.|Plus difficile que le canapé !|Harder than the sofa!
    P ¡A la una, a las dos y a las tres! Mucho mejor.|Un, deux, trois ! Beaucoup mieux.|One, two, three! Much better.
    2 Ahora entra más luz. ¿Colgamos los cuadros?|Il y a plus de lumière maintenant. On accroche les tableaux ?|Now there’s more light. Shall we hang the pictures?|Le présent pour proposer : naturel.|The present tense for suggestions: natural.
    1 Hay más luz. Pongamos cuadros en pared.|Il y a plus de lumière. Mettons tableaux au mur.|There’s more light. Let’s put pictures on wall.|Bien ! Le verbe précis : « colgar ».|Good! The precise verb: “colgar”.
    0 ¿Ya son las tres?|Il est déjà trois heures ?|Is it three already?|Il comptait pour soulever !|He was counting to lift!
    P Primero comamos algo. ¿Dónde está la olla?|Mangeons d’abord quelque chose. Où est la casserole ?|Let’s eat something first. Where’s the pot?
    2 Ni idea, debe de estar en alguna de estas cajas.|Aucune idée, elle doit être dans un de ces cartons.|No idea, it must be in one of these boxes.|« Debe de » : supposition. Exact.|“Debe de”: a guess. Exactly.
    1 No sé. En una caja, creo.|Je ne sais pas. Dans un carton, je crois.|I don’t know. In a box, I think.|Correct ! « Debe de estar… » enrichit.|Correct! “Debe de estar…” makes it richer.
    0 La olla está casada.|La casserole est mariée.|The pot is married.|Et avec qui ?|To whom?
    P Entonces pidamos una pizza. Te la ganaste.|Alors commandons une pizza. Tu l’as méritée.|Then let’s order a pizza. You’ve earned it.
    2 Yo invito. Sin ti no habría terminado nunca.|C’est moi qui paie. Sans toi, je n’aurais jamais fini.|My treat. Without you I’d never have finished.|Conditionnel passé : quelle gratitude !|Past conditional: what gratitude!
    1 Yo pago. Tú ayudas mucho a mí.|Je paie. Tu aides beaucoup à moi.|I pay. You help much to me.|« Me has ayudado mucho ».|“Me has ayudado mucho”.
    0 No comas las cajas.|Ne mange pas les cartons.|Don’t eat the boxes.|La pizza arrive, patience !|The pizza’s coming, be patient!
    F Para eso están los hermanos. ¡Salud por tu nueva casa!|Les frères sont là pour ça. À ta nouvelle maison !|That’s what brothers are for. Cheers to your new home!`);

  // ------------------------------------------------------- bureau
  N('oficina-primer-dia-3d', 'A2', '🇵🇦', '💼', 'es-PA', 'Ciudad de Panamá', 'oficina', 'Premier jour au bureau|First day at the office', 'Mi primer día de trabajo',
    'Nouveau travail ! Ta collègue te montre ton bureau.|New job! Your colleague shows you your desk.', 'Te présenter et comprendre l’organisation.|Introduce yourself and understand how things work.', 'Yamileth|👩🏾‍💼|collègue|colleague', `
    V el compañero|le collègue, le camarade|colleague|🧑‍🤝‍🧑; la reunión|la réunion|meeting|📊; el escritorio|le bureau (meuble)|desk|🪑; el jefe|le chef|boss|👔; la impresora|l’imprimante|printer|🖨️; almorzar|déjeuner|to have lunch|🍲
    P ¡Hola! Tú debes ser la persona nueva. Soy Yamileth.|Bonjour ! Tu dois être la nouvelle personne. Je suis Yamileth.|Hi! You must be the new person. I’m Yamileth.
    2 Mucho gusto, Yamileth. Hoy es mi primer día.|Enchanté, Yamileth. C’est mon premier jour.|Nice to meet you, Yamileth. Today is my first day.|« Mucho gusto » + prénom : chaleureux.|“Mucho gusto” + name: warm.
    1 Hola. Yo primer día.|Salut. Moi premier jour.|Hi. Me first day.|« Es mi primer día ».|“Es mi primer día”.
    0 No, soy una persona vieja.|Non, je suis une personne âgée.|No, I’m an old person.|« Nueva » = qui vient d’arriver.|“Nueva” means newly arrived.
    P Este es tu escritorio. ¿Ya conoces al jefe?|Voici ton bureau. Tu connais déjà le chef ?|This is your desk. Have you met the boss yet?
    2 Todavía no. ¿Cómo es?|Pas encore. Il est comment ?|Not yet. What’s he like?|« Todavía no » : réponse idéale.|“Todavía no”: the ideal answer.
    1 No conozco. ¿Es bueno?|Je ne connais pas. Il est bon ?|I don’t know. Is he good?|« No lo conozco todavía ».|“No lo conozco todavía”.
    0 Sí, me lo comí ayer.|Oui, je l’ai mangé hier.|Yes, I ate him yesterday.|Le chef, pas le plat !|The boss, not the dish!
    P Exigente, pero muy justo. Hay reunión todos los lunes a las nueve.|Exigeant, mais très juste. Il y a réunion tous les lundis à neuf heures.|Demanding, but very fair. There’s a meeting every Monday at nine.
    2 Lo apunto. ¿Tengo que preparar algo?|Je le note. Je dois préparer quelque chose ?|I’ll write it down. Do I need to prepare anything?|« Lo apunto » : très professionnel.|“Lo apunto”: very professional.
    1 Yo escribo. ¿Preparo algo?|J’écris. Je prépare quelque chose ?|I write. Do I prepare something?|Bien ! « Lo apunto » est l’expression.|Good! “Lo apunto” is the expression.
    0 Los lunes no trabajo.|Le lundi, je ne travaille pas.|I don’t work on Mondays.|Mauvais début !|A bad start!
    P Solo tus ideas. La impresora está allí, pero a veces no funciona.|Juste tes idées. L’imprimante est là-bas, mais parfois elle ne marche pas.|Just your ideas. The printer’s over there, but sometimes it doesn’t work.
    2 ¡Como en todas partes! ¿Dónde almuerzan ustedes?|Comme partout ! Où déjeunez-vous ?|Same everywhere! Where do you all have lunch?|Humour et question sociale : bravo.|Humour and a social question: well done.
    1 Vale. ¿Dónde comer?|D’accord. Où manger ?|OK. Where to eat?|« ¿Dónde almuerzan? ».|“¿Dónde almuerzan?”.
    0 Yo tampoco funciono.|Moi non plus, je ne marche pas.|I don’t work either.|Prends un café d’abord !|Have a coffee first!
    P En una fonda aquí cerca. ¿Vienes con nosotros?|Dans une petite cantine tout près. Tu viens avec nous ?|At a little place nearby. Will you come with us?
    2 ¡Me encantaría! ¿A qué hora salen?|J’adorerais ! Vous partez à quelle heure ?|I’d love to! What time do you leave?|« Me encantaría » : accepter avec le sourire.|“Me encantaría”: accepting with a smile.
    1 Sí, yo vengo con ustedes.|Oui, je viens avec vous.|Yes, I come with you.|En espagnol, on dit « voy con ustedes ».|In Spanish it’s “voy con ustedes”.
    0 No, yo como impresoras.|Non, moi, je mange des imprimantes.|No, I eat printers.|Elle serait enfin utile !|At least it’d be useful!
    F A las doce y media. ¡Bienvenido al equipo!|À midi et demi. Bienvenue dans l’équipe !|At half past twelve. Welcome to the team!`);

  N('oficina-aumento-3d', 'C1', '🇲🇽', '📈', 'es-MX', 'Ciudad de México', 'oficina', 'Défendre un projet risqué|Defending a risky project', 'Defender un proyecto arriesgado',
    'La direction hésite à financer ton idée. Tu as cinq minutes.|Management is hesitating to fund your idea. You have five minutes.', 'Convaincre, anticiper les objections et obtenir un essai.|Persuade, anticipate objections and win a trial.', 'Licenciada Ochoa|👩🏻‍💼|directrice financière|finance director', `
    V el presupuesto|le budget, le devis|budget, quote|💰; la rentabilidad|la rentabilité|profitability|📈; la prueba piloto|l’essai pilote|pilot|🧪; a corto plazo|à court terme|in the short term|⏱️; asumir un riesgo|assumer un risque|to take a risk|🎲; respaldar|soutenir, appuyer|to back|🤝
    P Leí su propuesta. Es atractiva, pero no veo la rentabilidad.|J’ai lu votre proposition. Elle est attrayante, mais je ne vois pas la rentabilité.|I’ve read your proposal. It’s attractive, but I don’t see the profitability.
    2 Es comprensible: a corto plazo es modesta, pero a tres años cambia por completo.|C’est compréhensible : à court terme elle est modeste, mais à trois ans tout change.|That’s understandable: in the short term it’s modest, but over three years it changes completely.|Valider l’objection puis changer d’échelle : très fort.|Acknowledging the objection, then changing scale: very strong.
    1 Sí, al principio no hay mucho dinero, después sí.|Oui, au début il n’y a pas beaucoup d’argent, après si.|Yes, at first there isn’t much money, later there is.|L’idée est bonne ; précise « a corto / largo plazo ».|Good idea; specify “a corto / largo plazo”.
    0 La rentabilidad está en la página de los dibujos.|La rentabilité est sur la page des dessins.|The profitability is on the page with the drawings.|Il lui faut des chiffres !|She needs figures!
    P Tres años es mucho. ¿Qué pasa si el mercado se enfría?|Trois ans, c’est long. Que se passe-t-il si le marché se refroidit ?|Three years is a long time. What if the market cools?
    2 Aun en ese supuesto, los costos fijos serían mínimos, de modo que podríamos frenar a tiempo.|Même dans ce cas, les coûts fixes seraient minimes, si bien que nous pourrions freiner à temps.|Even then, fixed costs would be minimal, so we could stop in time.|Hypothèse, conséquence, solution : impeccable.|Hypothesis, consequence, solution: impeccable.
    1 Si el mercado baja, paramos el proyecto.|Si le marché baisse, on arrête le projet.|If the market drops, we stop the project.|Clair. Montre que les pertes seraient faibles.|Clear. Show that losses would be small.
    0 Compramos un abrigo.|On achète un manteau.|We buy a coat.|Le marché n’a pas froid à ce point !|The market isn’t that cold!
    P Me preocupa que el equipo no dé abasto.|Je crains que l’équipe ne suffise pas à la tâche.|I’m worried the team won’t cope.
    2 Lo he previsto: bastaría con reasignar a dos personas durante el primer trimestre.|Je l’ai prévu : il suffirait de réaffecter deux personnes au premier trimestre.|I’ve planned for that: it would be enough to reassign two people in the first quarter.|« Bastaría con » : solution sobre et précise.|“Bastaría con”: a sober, precise solution.
    1 Necesito dos personas más, solo.|J’ai besoin de deux personnes de plus, seulement.|I need two more people, only.|Bien. « Bastaría con dos personas » convainc mieux.|Good. “Bastaría con dos personas” is more convincing.
    0 El equipo ya no come tanto.|L’équipe ne mange plus autant.|The team doesn’t eat that much any more.|« Dar abasto » = suffire à la tâche.|“Dar abasto” means to cope with the workload.
    P Sigo sin estar del todo convencida.|Je ne suis toujours pas entièrement convaincue.|I’m still not entirely convinced.
    2 Entonces permítame proponerle una prueba piloto: tres meses y un presupuesto acotado.|Alors permettez-moi de vous proposer un essai pilote : trois mois et un budget limité.|Then let me suggest a pilot: three months and a limited budget.|Réduire le risque de l’autre : la clé.|Reducing the other side’s risk: the key.
    1 ¿Podemos probar tres meses?|On peut essayer trois mois ?|Can we try three months?|Très bonne idée, simple. Ajoute le budget.|A very good, simple idea. Add the budget.
    0 Pues convénzase usted sola.|Alors convainquez-vous toute seule.|Then convince yourself.|Tu étais si près du but !|You were so close!
    P Eso ya suena distinto. ¿Y con qué criterio decidiríamos si seguir?|Voilà qui sonne autrement. Et selon quel critère déciderions-nous de continuer ?|Now that sounds different. And on what basis would we decide to continue?
    2 Con uno muy claro: si no captamos cien clientes, yo misma cancelo el proyecto.|Selon un critère très clair : si nous n’attirons pas cent clients, j’annule le projet moi-même.|A very clear one: if we don’t win a hundred clients, I’ll cancel the project myself.|Engagement mesurable et courageux. Au masculin : « yo mismo ».|A measurable, brave commitment. Masculine: “yo mismo”.
    1 Si hay cien clientes, bien; si no, no.|S’il y a cent clients, bien ; sinon, non.|If there are a hundred clients, good; if not, no.|Efficace ! Une phrase complète sera plus solennelle.|Effective! A full sentence will be more formal.
    0 Con una moneda al aire.|À pile ou face.|By tossing a coin.|La finance n’aime pas le hasard !|Finance doesn’t like chance!
    F Me gusta que asuma el riesgo. Tiene mi respaldo: empezamos en enero.|J’aime que vous assumiez le risque. Vous avez mon soutien : on commence en janvier.|I like that you’re taking the risk. You have my backing: we start in January.`);
})();
