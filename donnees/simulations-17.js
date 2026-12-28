// Conversations 3D (2) : pharmacie, restaurant, plage. Format : voir simulations-16.js.
(function () {
  const N = window.sim3d;

  // ------------------------------------------------------- pharmacie
  N('farmacia-malaga-3d', 'A1', '🇪🇸', '🤧', 'es-ES', 'Málaga', 'farmacia', 'J’ai un rhume|I have a cold', 'Tengo un resfriado',
    'Tu tousses depuis hier. Tu entres dans la pharmacie du quartier.|You’ve been coughing since yesterday. You go into the local chemist’s.', 'Dire ce que tu as et acheter un sirop.|Say what’s wrong and buy some syrup.', 'Carmen|👩‍⚕️|pharmacienne|pharmacist', `
    V el resfriado|le rhume|cold|🤧; la tos|la toux|cough|😮‍💨; el jarabe|le sirop|syrup|🍯; la cucharada|la cuillerée|spoonful|🥄; la fiebre|la fièvre|fever|🌡️; los pañuelos|les mouchoirs|tissues|🧻
    P Buenos días. ¿Qué le pasa?|Bonjour. Qu’est-ce qui vous arrive ?|Good morning. What’s the matter?
    2 Tengo un resfriado y mucha tos.|J’ai un rhume et je tousse beaucoup.|I have a cold and a bad cough.|Bien : avec « tener », on dit tengo tos, tengo fiebre.|Good: with “tener”, say tengo tos, tengo fiebre.
    1 Soy resfriado y tos.|Je suis rhume et toux.|I am cold and cough.|On comprend. Pour une maladie, c’est « tengo un resfriado ».|Understandable. For an illness, say “tengo un resfriado”.
    0 Pasa el autobús.|Le bus passe.|The bus goes by.|« ¿Qué le pasa? » veut dire « qu’avez-vous ? ».|“¿Qué le pasa?” means “what’s wrong?”.
    P ¿Tiene fiebre?|Vous avez de la fièvre ?|Do you have a fever?
    2 No, no tengo fiebre.|Non, je n’ai pas de fièvre.|No, I don’t have a fever.|Parfait : deux « no », un pour répondre, un pour nier.|Perfect: two “no”, one to answer, one to negate.
    1 No fiebre.|Pas fièvre.|No fever.|Ajoute le verbe : « no tengo fiebre ».|Add the verb: “no tengo fiebre”.
    0 Sí, tengo dos gatos.|Oui, j’ai deux chats.|Yes, I have two cats.|Elle parle de ta température !|She’s asking about your temperature!
    P Este jarabe es muy bueno para la tos.|Ce sirop est très bon pour la toux.|This syrup is very good for a cough.
    2 ¿Cuántas veces al día?|Combien de fois par jour ?|How many times a day?|La bonne question à la pharmacie !|The right question at the chemist’s!
    1 ¿Cuándo tomo?|Quand je prends ?|When I take?|Compréhensible. Plus précis : « ¿Cuántas veces al día? ».|Understandable. More precise: “¿Cuántas veces al día?”.
    0 No me gusta la playa.|Je n’aime pas la plage.|I don’t like the beach.|Demande plutôt comment prendre le sirop.|Ask how to take the syrup instead.
    P Una cucharada, tres veces al día.|Une cuillerée, trois fois par jour.|One spoonful, three times a day.
    2 Muy bien. También quiero unos pañuelos.|Très bien. Je voudrais aussi des mouchoirs.|Very well. I’d like some tissues too.|« Unos pañuelos » : des mouchoirs. Très bien.|“Unos pañuelos” means some tissues. Very good.
    1 Bien. Y pañuelo.|Bien. Et mouchoir.|Good. And tissue.|Mets le pluriel : « unos pañuelos ».|Use the plural: “unos pañuelos”.
    0 Tres cucharas de sopa, gracias.|Trois cuillères de soupe, merci.|Three spoons of soup, thanks.|C’est du sirop, pas de la soupe !|It’s syrup, not soup!
    P Son ocho euros. ¿Necesita algo más?|Ça fait huit euros. Il vous faut autre chose ?|That’s eight euros. Do you need anything else?
    2 No, nada más. Aquí tiene.|Non, rien d’autre. Voilà.|No, nothing else. Here you are.|Très naturel : « aquí tiene » en tendant l’argent.|Very natural: “aquí tiene” as you hand over the money.
    1 No más. Toma.|Pas plus. Tiens.|No more. Take it.|Avec « usted », dis « aquí tiene ».|With “usted”, say “aquí tiene”.
    0 Sí, necesito ocho años.|Oui, j’ai besoin de huit ans.|Yes, I need eight years.|« Euros », pas « años » !|“Euros”, not “años”!
    F Gracias. Descanse y beba mucha agua. ¡Que se mejore!|Merci. Reposez-vous et buvez beaucoup d’eau. Bon rétablissement !|Thank you. Rest and drink plenty of water. Get well soon!`);

  N('farmacia-cartagena-3d', 'A2', '🇨🇴', '🧴', 'es-CO', 'Cartagena', 'farmacia', 'Coup de soleil|Sunburn', 'Una quemadura de sol',
    'Tu as passé la journée à la plage sans crème. Ton dos est tout rouge.|You spent the day at the beach without sun cream. Your back is bright red.', 'Expliquer le problème et demander comment te soigner.|Explain the problem and ask how to treat it.', 'Yeison|👨🏽‍⚕️|pharmacien|pharmacist', `
    V la quemadura|la brûlure|burn|🔥; la espalda|le dos|back|🧍; el protector solar|la crème solaire|sunscreen|🧴; la piel|la peau|skin|🖐️; la sombra|l’ombre|shade|⛱️; echarse crema|se mettre de la crème|to put cream on|🧴
    P Buenas. ¡Uy, está muy rojo! ¿Qué le pasó?|Bonjour. Oh là là, c’est tout rouge ! Que vous est-il arrivé ?|Hello. Ouch, that’s very red! What happened?
    2 Me quemé la espalda en la playa.|Je me suis brûlé le dos à la plage.|I burned my back at the beach.|Parfait : « me quemé la espalda », avec l’article, sans possessif.|Perfect: “me quemé la espalda”, with the article, no possessive.
    1 Quemé mi espalda en playa.|J’ai brûlé mon dos en plage.|I burned my back in beach.|En espagnol : « me quemé la espalda ».|In Spanish: “me quemé la espalda”.
    0 Mañana voy a pintar la casa de rojo.|Demain, je vais peindre la maison en rouge.|Tomorrow I’m going to paint the house red.|Le rouge, c’est ta peau !|What’s red is your skin!
    P ¿Se echó protector solar?|Vous avez mis de la crème solaire ?|Did you put sunscreen on?
    2 No, se me olvidó en el hotel.|Non, je l’ai oubliée à l’hôtel.|No, I forgot it at the hotel.|Excellent ! « Se me olvidó » : une tournure très espagnole.|Excellent! “Se me olvidó” is a very Spanish turn of phrase.
    1 No, yo olvidar en hotel.|Non, moi oublier en hôtel.|No, I forget in hotel.|Au passé : « lo olvidé » ou « se me olvidó ».|In the past: “lo olvidé” or “se me olvidó”.
    0 Sí, me eché una siesta en la crema.|Oui, j’ai fait une sieste dans la crème.|Yes, I had a nap in the cream.|Drôle, mais la question porte sur la crème.|Funny, but the question is about the cream.
    P Esta crema con aloe calma la piel.|Cette crème à l’aloès calme la peau.|This aloe cream soothes the skin.
    2 ¿Cada cuánto me la tengo que echar?|Tous les combien dois-je la mettre ?|How often do I have to put it on?|« ¿Cada cuánto…? » demande la fréquence.|“¿Cada cuánto…?” asks about frequency.
    1 ¿Cuántas horas la crema?|Combien d’heures la crème ?|How many hours the cream?|Essaie : « ¿Cada cuánto me la echo? ».|Try: “¿Cada cuánto me la echo?”.
    0 ¿Se come con arroz?|Ça se mange avec du riz ?|Do you eat it with rice?|Surtout pas !|Definitely not!
    P Cada seis horas. Y nada de sol por tres días.|Toutes les six heures. Et pas de soleil pendant trois jours.|Every six hours. And no sun for three days.
    2 Entonces me quedaré en la sombra.|Alors je resterai à l’ombre.|Then I’ll stay in the shade.|« Quedarse » au futur : bravo.|“Quedarse” in the future: well done.
    1 Entonces yo en sombra.|Alors moi à l’ombre.|Then me in shade.|Ajoute un verbe : « me quedo en la sombra ».|Add a verb: “me quedo en la sombra”.
    0 Perfecto, vuelvo a la playa ahora mismo.|Parfait, je retourne à la plage tout de suite.|Perfect, I’m going back to the beach right now.|Il vient de te l’interdire !|He has just told you not to!
    P ¿Se lleva también un protector solar?|Vous prenez aussi une crème solaire ?|Will you take some sunscreen as well?
    2 Sí, el más fuerte que tenga.|Oui, la plus forte que vous ayez.|Yes, the strongest you have.|« Que tenga » : le subjonctif, comme un natif !|“Que tenga”: the subjunctive, like a native!
    1 Sí, uno mucho fuerte.|Oui, un beaucoup fort.|Yes, a much strong one.|Devant un adjectif, on dit « muy » : « muy fuerte ».|Before an adjective, use “muy”: “muy fuerte”.
    0 No, prefiero quemarme otra vez.|Non, je préfère me brûler encore.|No, I’d rather burn again.|Ta peau n’est pas d’accord !|Your skin disagrees!
    F Listo. Tome mucha agua y cuídese, que el sol de aquí no perdona.|Voilà. Buvez beaucoup d’eau et prenez soin de vous : ici, le soleil ne pardonne pas.|All set. Drink lots of water and take care: the sun here is unforgiving.`);

  N('farmacia-mendoza-3d', 'B1', '🇦🇷', '💊', 'es-AR', 'Mendoza', 'farmacia', 'Sans ordonnance|Without a prescription', 'Sin receta',
    'Tu as une allergie et ton traitement est resté chez toi, à l’étranger.|You have an allergy and your medicine is back home, abroad.', 'Expliquer ton allergie et trouver une solution sans ordonnance.|Explain your allergy and find a solution without a prescription.', 'Silvina|👩|pharmacienne|pharmacist', `
    V la receta|l’ordonnance (aussi : la recette)|prescription (also: recipe)|📄; la alergia|l’allergie|allergy|🤧; el polen|le pollen|pollen|🌼; el antihistamínico|l’antihistaminique|antihistamine|💊; dar sueño|donner sommeil|to make sleepy|😴; el prospecto|la notice|leaflet|📃
    P Hola, ¿en qué te puedo ayudar?|Bonjour, en quoi puis-je t’aider ?|Hi, how can I help you?
    2 Soy alérgico al polen y me dejé las pastillas en casa.|Je suis allergique au pollen et j’ai laissé mes comprimés chez moi.|I’m allergic to pollen and I left my tablets at home.|Clair et complet. Au féminin : « alérgica ».|Clear and complete. Feminine: “alérgica”.
    1 Tengo alergia de polen y no pastillas.|J’ai allergie de pollen et pas comprimés.|I have allergy of pollen and no tablets.|On dit « alergia al polen ».|Say “alergia al polen”.
    0 El polen tiene alergia de mí.|Le pollen est allergique à moi.|Pollen is allergic to me.|C’est l’inverse, malheureusement !|It’s the other way round, unfortunately!
    P Uh, qué macana. ¿Tenés la receta?|Ah, quelle tuile. Tu as l’ordonnance ?|Oh, what a pain. Do you have the prescription?
    2 No, pero me acuerdo del nombre del medicamento.|Non, mais je me souviens du nom du médicament.|No, but I remember the name of the medicine.|« Acordarse de » : très bien.|“Acordarse de”: very good.
    1 No receta, pero recuerdo de nombre.|Pas d’ordonnance, mais je me rappelle du nom.|No prescription, but I remember of name.|« Recordar » est sans « de » : « recuerdo el nombre ».|“Recordar” takes no “de”: “recuerdo el nombre”.
    0 Sí, la receta de las empanadas.|Oui, la recette des empanadas.|Yes, the empanada recipe.|« Receta » a deux sens : ici, c’est l’ordonnance.|“Receta” has two meanings: here it’s a prescription.
    P Ese se vende con receta, pero hay un antihistamínico de venta libre.|Celui-là se vend sur ordonnance, mais il y a un antihistaminique en vente libre.|That one needs a prescription, but there’s an over-the-counter antihistamine.
    2 ¿Da sueño? Es que tengo que manejar.|Ça donne sommeil ? C’est que je dois conduire.|Does it make you sleepy? The thing is, I have to drive.|« Es que… » introduit bien ta raison. « Manejar » : conduire, en Argentine.|“Es que…” introduces your reason well. “Manejar” is “to drive” in Argentina.
    1 ¿Yo duermo con esto? Conduzco.|Je dors avec ça ? Je conduis.|I sleep with this? I drive.|Compris. Plus juste : « ¿Da sueño? ».|Understood. More accurate: “¿Da sueño?”.
    0 Qué bien, me encanta la libertad.|Super, j’adore la liberté.|Great, I love freedom.|« De venta libre » = sans ordonnance.|“De venta libre” means over the counter.
    P Un poco. Si vas a manejar, tomalo a la noche.|Un peu. Si tu dois conduire, prends-le le soir.|A little. If you’re going to drive, take it at night.
    2 De acuerdo. ¿Puede tener otros efectos secundarios?|D’accord. Il peut avoir d’autres effets secondaires ?|All right. Can it have any other side effects?|Vocabulaire précis : « efectos secundarios ».|Precise vocabulary: “efectos secundarios”.
    1 Vale. ¿Hay otros problemas del pastilla?|D’accord. Il y a d’autres problèmes du comprimé ?|OK. Are there other problems of the tablet?|« De la pastilla », ou mieux : « efectos secundarios ».|“De la pastilla”, or better: “efectos secundarios”.
    0 Entonces manejo dormido.|Alors je conduis en dormant.|Then I’ll drive asleep.|Dangereux ! Prends-le le soir.|Dangerous! Take it at night.
    P A veces la boca seca. Está todo en el prospecto.|Parfois la bouche sèche. Tout est dans la notice.|Sometimes a dry mouth. It’s all in the leaflet.
    2 Perfecto, me lo llevo. Si no mejoro, iré al médico.|Parfait, je le prends. Si ça ne va pas mieux, j’irai chez le médecin.|Perfect, I’ll take it. If I don’t get better, I’ll see a doctor.|Une vraie condition : « si no mejoro, iré ».|A real condition: “si no mejoro, iré”.
    1 Bien, lo llevo. Si no mejorar, médico.|Bien, je le prends. Si pas mieux, médecin.|Good, I take it. If not better, doctor.|Conjugue : « si no mejoro ».|Conjugate: “si no mejoro”.
    0 No sé leer la boca seca.|Je ne sais pas lire la bouche sèche.|I can’t read the dry mouth.|C’est la notice qu’on lit !|It’s the leaflet you read!
    F Dale. Que te mejores, y disfrutá de Mendoza.|Allez. Remets-toi bien et profite de Mendoza.|Great. Get well, and enjoy Mendoza.`);

  N('farmacia-guardia-3d', 'A2', '🇲🇽', '👶', 'es-MX', 'Morelia', 'farmacia', 'Pharmacie de garde|The all-night chemist', 'La farmacia de guardia',
    'Il est deux heures du matin. Le bébé de tes amis a de la fièvre et tu cherches un thermomètre.|It’s two in the morning. Your friends’ baby has a fever and you need a thermometer.', 'Expliquer l’urgence et acheter ce qu’il faut.|Explain the emergency and buy what’s needed.', 'Don Beto|👴🏽|pharmacien|pharmacist', `
    V el termómetro|le thermomètre|thermometer|🌡️; el bebé|le bébé|baby|👶; el grado|le degré|degree|🌡️; las gotas|les gouttes|drops|💧; pesar|peser|to weigh|⚖️; el pediatra|le pédiatre|paediatrician|🩺
    P Buenas noches. ¿Es una urgencia?|Bonsoir. C’est une urgence ?|Good evening. Is it an emergency?
    2 Sí, el bebé de mis amigos tiene fiebre.|Oui, le bébé de mes amis a de la fièvre.|Yes, my friends’ baby has a fever.|« El bebé de mis amigos » : l’ordre est parfait.|“El bebé de mis amigos”: perfect word order.
    1 Sí, mis amigos bebé fiebre.|Oui, mes amis bébé fièvre.|Yes, my friends baby fever.|Relie les mots : « el bebé de mis amigos tiene fiebre ».|Link the words: “el bebé de mis amigos tiene fiebre”.
    0 No, solo quiero platicar.|Non, je veux juste bavarder.|No, I just want to chat.|À deux heures du matin, dis plutôt pourquoi tu viens.|At two in the morning, better say why you’re here.
    P Pobrecito. ¿Cuántos grados tiene?|Pauvre petit. Combien a-t-il ?|Poor thing. What’s his temperature?
    2 No sabemos. Necesitamos un termómetro.|On ne sait pas. Il nous faut un thermomètre.|We don’t know. We need a thermometer.|Bien : le « nous » se lit dans le verbe.|Good: “we” is shown by the verb.
    1 No sé. Quiero una termómetro.|Je ne sais pas. Je veux une thermomètre.|I don’t know. I want a thermometer.|Masculin : « un termómetro ».|It’s masculine: “un termómetro”.
    0 Tiene seis grados en la escuela.|Il a six degrés à l’école.|He has six degrees at school.|Les degrés de fièvre : 38, 39…|Fever degrees: 38, 39…
    P Aquí está. ¿Cuánto pesa el bebé?|Le voici. Combien pèse le bébé ?|Here it is. How much does the baby weigh?
    2 Pesa unos ocho kilos.|Il pèse environ huit kilos.|He weighs about eight kilos.|« Unos ocho » = environ huit.|“Unos ocho” means about eight.
    1 Es ocho kilos.|Il est huit kilos.|He is eight kilos.|On utilise « pesar » : « pesa ocho kilos ».|Use “pesar”: “pesa ocho kilos”.
    0 Pesa ocho pesos.|Il pèse huit pesos.|He weighs eight pesos.|« Pesos », c’est l’argent ; « kilos », le poids.|“Pesos” is money; “kilos” is weight.
    P Estas gotas bajan la fiebre. La dosis está en la caja.|Ces gouttes font baisser la fièvre. La dose est sur la boîte.|These drops bring down a fever. The dose is on the box.
    2 ¿Y si la fiebre no baja?|Et si la fièvre ne baisse pas ?|And if the fever doesn’t go down?|Question utile, et très bien formée.|A useful question, very well formed.
    1 ¿Y si fiebre es alta mucho?|Et si fièvre est haute beaucoup ?|And if fever is high much?|« Si la fiebre es muy alta » ou « si no baja ».|“Si la fiebre es muy alta” or “si no baja”.
    0 ¿La caja también es para el bebé?|La boîte aussi est pour le bébé ?|Is the box for the baby too?|Seulement les gouttes !|Just the drops!
    P Entonces llamen al pediatra o vayan a urgencias.|Alors appelez le pédiatre ou allez aux urgences.|Then call the paediatrician or go to A&E.
    2 Entendido. Muchas gracias por su ayuda.|Compris. Merci beaucoup pour votre aide.|Understood. Thank you very much for your help.|« Gracias por » + nom : parfait.|“Gracias por” + noun: perfect.
    1 Entiendo. Gracias para ayuda.|Je comprends. Merci pour aide.|I understand. Thanks for help.|On dit « gracias por ».|Say “gracias por”.
    0 Buenos días, hasta el año pasado.|Bonjour, à l’année dernière.|Good morning, see you last year.|On ne peut pas revenir dans le passé !|You can’t go back in time!
    F De nada, joven. Que se alivie pronto el chiquito.|De rien. Que le petit guérisse vite.|You’re welcome. I hope the little one gets better soon.`);

  // ------------------------------------------------------- restaurant
  N('restaurante-valencia-3d', 'A1', '🇪🇸', '🥘', 'es-ES', 'Valencia', 'restaurante', 'Une table pour deux|A table for two', 'Una mesa para dos',
    'Samedi midi, le restaurant est presque plein. Le serveur t’accueille.|Saturday lunchtime, the restaurant is almost full. The waiter greets you.', 'Demander une table et commander le menu du jour.|Ask for a table and order the set menu.', 'Toni|👨🏻|serveur|waiter', `
    V la mesa|la table|table|🍽️; el primer plato|l’entrée|starter|🥗; el segundo plato|le plat principal|main course|🍛; el postre|le dessert|dessert|🍮; la cuenta|l’addition|bill|🧾; el agua sin gas|l’eau plate|still water|💧
    P ¡Hola! ¿Cuántos son?|Bonjour ! Vous êtes combien ?|Hello! How many are you?
    2 Somos dos. ¿Hay una mesa libre?|Nous sommes deux. Il y a une table libre ?|There are two of us. Is there a free table?|« Somos dos » : exactement ce qu’il faut dire.|“Somos dos”: exactly what to say.
    1 Dos personas mesa.|Deux personnes table.|Two people table.|Phrase complète : « una mesa para dos, por favor ».|Full sentence: “una mesa para dos, por favor”.
    0 Son las dos.|Il est deux heures.|It’s two o’clock.|Ça, c’est l’heure ! Dis « somos dos ».|That’s the time! Say “somos dos”.
    P Sí, esta de aquí. ¿Quieren el menú del día?|Oui, celle-ci. Vous voulez le menu du jour ?|Yes, this one. Would you like the set menu?
    2 Sí. ¿Qué hay de primero?|Oui. Qu’y a-t-il en entrée ?|Yes. What is there for starters?|« De primero » : l’entrée, en Espagne.|“De primero” is the starter in Spain.
    1 Sí. ¿Qué es primer?|Oui. Quoi est premier ?|Yes. What is first?|On dit « ¿qué hay de primero? ».|Say “¿qué hay de primero?”.
    0 No, hoy es sábado.|Non, aujourd’hui c’est samedi.|No, today is Saturday.|Le « menú del día », c’est le menu du jour.|The “menú del día” is the set lunch.
    P Hay gazpacho o ensalada. Y de segundo, paella.|Il y a du gaspacho ou de la salade. Et ensuite, de la paella.|There’s gazpacho or salad. And for the main course, paella.
    2 Para mí, gazpacho y después la paella.|Pour moi, un gaspacho, puis la paella.|For me, gazpacho and then the paella.|« Para mí » : la formule simple pour commander.|“Para mí”: the simple way to order.
    1 Yo como gazpacho y paella.|Moi, je mange gaspacho et paella.|I eat gazpacho and paella.|Pour commander : « para mí… » ou « quiero… ».|To order: “para mí…” or “quiero…”.
    0 Soy vegetariano de paella.|Je suis végétarien de paella.|I’m a vegetarian of paella.|Choisis : gazpacho ou ensalada ?|Choose: gazpacho or ensalada?
    P Muy bien. ¿Y para beber?|Très bien. Et à boire ?|Very good. And to drink?
    2 Agua sin gas, por favor.|De l’eau plate, s’il vous plaît.|Still water, please.|« Sin gas » : plate ; « con gas » : gazeuse.|“Sin gas” is still; “con gas” is sparkling.
    1 Agua no gas.|Eau pas gaz.|Water no gas.|« Sin » veut dire « sans » : « agua sin gas ».|“Sin” means “without”: “agua sin gas”.
    0 Un tenedor frío.|Une fourchette froide.|A cold fork.|Une fourchette ne se boit pas !|You can’t drink a fork!
    P ¿Todo bien? ¿Quieren postre?|Tout va bien ? Vous voulez un dessert ?|Everything all right? Would you like dessert?
    2 Todo muy rico. Un flan y la cuenta, por favor.|Tout est très bon. Un flan et l’addition, s’il vous plaît.|Everything’s delicious. A flan and the bill, please.|Un compliment et une commande : parfait.|A compliment and an order: perfect.
    1 Bueno. Flan y cuenta.|Bon. Flan et addition.|Good. Flan and bill.|Ajoute les articles et « por favor ».|Add the articles and “por favor”.
    0 Sí, quiero la mesa.|Oui, je veux la table.|Yes, I want the table.|La table reste ici ! Il te propose un dessert.|The table stays here! He’s offering dessert.
    F Enseguida se lo traigo. ¡Me alegro de que les guste!|Je vous l’apporte tout de suite. Je suis content que ça vous plaise !|I’ll bring it right away. I’m glad you like it!`);

  N('restaurante-alergia-3d', 'A2', '🇵🇪', '🥜', 'es-PE', 'Arequipa', 'restaurante', 'Attention aux noix|Careful with nuts', 'Soy alérgico a los frutos secos',
    'Tu es allergique aux fruits à coque. Tu veux goûter la cuisine d’Arequipa sans risque.|You’re allergic to nuts. You want to try Arequipa’s food safely.', 'Prévenir de ton allergie et choisir un plat sûr.|Mention your allergy and choose a safe dish.', 'Rosa|👩🏽|serveuse|waitress', `
    V los frutos secos|les fruits à coque|nuts|🥜; la nuez|la noix|walnut|🌰; la salsa|la sauce|sauce|🥣; picante|piquant, épicé|spicy|🌶️; el ingrediente|l’ingrédient|ingredient|🧂; el queso|le fromage|cheese|🧀
    P Bienvenidos. ¿Ya saben qué van a pedir?|Bienvenue. Vous savez déjà ce que vous allez commander ?|Welcome. Do you know what you’re going to order?
    2 Todavía no. Soy alérgico a los frutos secos.|Pas encore. Je suis allergique aux fruits à coque.|Not yet. I’m allergic to nuts.|Dis-le dès le début : très bien. Au féminin : « alérgica ».|Say it right away: very good. Feminine: “alérgica”.
    1 No. No puedo los frutos secos.|Non. Je ne peux pas les fruits à coque.|No. I can’t the nuts.|Il manque « comer » : « no puedo comer… ».|“Comer” is missing: “no puedo comer…”.
    0 Sí, quiero un plato seco.|Oui, je veux une assiette sèche.|Yes, I want a dry plate.|« Frutos secos » = noix, amandes…|“Frutos secos” means nuts.
    P Gracias por avisar. La ocopa lleva nueces.|Merci de prévenir. L’ocopa contient des noix.|Thanks for telling me. The ocopa has walnuts in it.
    2 Entonces no puedo comerla. ¿Qué lleva el rocoto relleno?|Alors je ne peux pas en manger. Que contient le rocoto farci ?|Then I can’t eat it. What’s in the stuffed rocoto?|« Llevar » pour les ingrédients : bravo !|“Llevar” for ingredients: well done!
    1 Entonces no. ¿Qué hay dentro rocoto?|Alors non. Quoi dedans rocoto ?|Then no. What’s inside rocoto?|« ¿Qué lleva el rocoto? » est plus naturel.|“¿Qué lleva el rocoto?” is more natural.
    0 Qué rico, me llevo las nueces.|Miam, j’emporte les noix.|Yummy, I’ll take the walnuts away.|Attention, tu y es allergique !|Careful, you’re allergic to them!
    P Carne, queso y un ají bastante picante.|De la viande, du fromage et un piment assez fort.|Meat, cheese and quite a hot chilli.
    2 ¿Me lo puede preparar menos picante?|Vous pouvez me le préparer moins épicé ?|Could you make it less spicy for me?|Demande polie et pronoms bien placés.|A polite request with well-placed pronouns.
    1 Quiero no mucho picante.|Je veux pas beaucoup épicé.|I want not much spicy.|Dis : « poco picante, por favor ».|Say: “poco picante, por favor”.
    0 No me gusta picar la puerta.|Je n’aime pas piquer la porte.|I don’t like to chop the door.|Elle parle du piment.|She’s talking about the chilli.
    P Claro, le aviso al cocinero. ¿Y de tomar?|Bien sûr, je préviens le cuisinier. Et à boire ?|Of course, I’ll tell the cook. And to drink?
    2 Una chicha morada, por favor.|Une chicha morada, s’il vous plaît.|A chicha morada, please.|Une boisson péruvienne au maïs violet, sans alcool.|A Peruvian drink made from purple corn, alcohol-free.
    1 Tomo chicha.|Je bois chicha.|I drink chicha.|Compris. Ajoute « una… por favor ».|Understood. Add “una… por favor”.
    0 Voy a tomar el autobús.|Je vais prendre le bus.|I’m going to take the bus.|Ici, « tomar » veut dire boire.|Here “tomar” means to drink.
    P Aquí está todo, sin nueces. ¡Buen provecho!|Voilà le tout, sans noix. Bon appétit !|Here’s everything, no walnuts. Enjoy your meal!
    2 Muchas gracias por tener cuidado.|Merci beaucoup d’avoir fait attention.|Thank you very much for being careful.|« Gracias por » + infinitif : excellent.|“Gracias por” + infinitive: excellent.
    1 Gracias por cuidado.|Merci pour attention.|Thanks for care.|« Gracias por tener cuidado ».|“Gracias por tener cuidado”.
    0 Yo no aprovecho nada.|Moi, je ne profite de rien.|I don’t make the most of anything.|« ¡Buen provecho! » = bon appétit. Réponds « gracias ».|“¡Buen provecho!” means enjoy your meal. Reply “gracias”.
    F Con gusto. Si necesita algo, me llama.|Avec plaisir. Si vous avez besoin de quelque chose, appelez-moi.|My pleasure. If you need anything, just call me.`);

  N('restaurante-error-3d', 'B1', '🇨🇱', '🧾', 'es-CL', 'Valparaíso', 'restaurante', 'Une erreur dans l’addition|A mistake on the bill', 'Un error en la cuenta',
    'Le repas était très bon, mais l’addition compte un plat que tu n’as pas commandé.|The meal was very good, but the bill includes a dish you didn’t order.', 'Signaler l’erreur calmement et régler l’addition.|Point out the mistake calmly and settle the bill.', 'Matías|🧔🏻|serveur|waiter', `
    V el error|l’erreur|mistake|❌; cobrar|faire payer, encaisser|to charge|💳; la propina|le pourboire|tip|🪙; los mariscos|les fruits de mer|seafood|🦐; el descuento|la réduction|discount|🏷️; por separado|séparément|separately|➗
    P ¿Cómo estuvo todo? Aquí les dejo la cuenta.|Comment c’était ? Je vous laisse l’addition.|How was everything? Here’s the bill.
    2 Todo estuvo riquísimo, pero creo que hay un error.|Tout était délicieux, mais je crois qu’il y a une erreur.|Everything was delicious, but I think there’s a mistake.|Compliment d’abord, problème ensuite : diplomate !|Compliment first, problem second: diplomatic!
    1 Bueno, pero la cuenta es mal.|Bon, mais l’addition est mal.|Good, but the bill is bad.|« La cuenta está mal » : avec « estar ».|“La cuenta está mal”: with “estar”.
    0 Cuénteme un cuento.|Racontez-moi une histoire.|Tell me a story.|« Cuenta » = addition ; « cuento » = conte.|“Cuenta” is the bill; “cuento” is a tale.
    P ¿Ah, sí? ¿Qué pasó?|Ah bon ? Que s’est-il passé ?|Oh, really? What happened?
    2 Nos cobraron unos mariscos que no pedimos.|On nous a compté des fruits de mer que nous n’avons pas commandés.|We were charged for seafood we didn’t order.|Relative bien construite : « que no pedimos ».|Well-built relative clause: “que no pedimos”.
    1 Hay mariscos, pero no mariscos.|Il y a fruits de mer, mais pas fruits de mer.|There’s seafood, but no seafood.|Précise : « no pedimos mariscos ».|Be precise: “no pedimos mariscos”.
    0 Los mariscos se fueron al mar.|Les fruits de mer sont partis à la mer.|The seafood went back to the sea.|Joli, mais explique l’erreur.|Lovely, but explain the mistake.
    P Tiene razón, es de la otra mesa. Qué vergüenza.|Vous avez raison, c’est l’autre table. J’ai honte.|You’re right, that’s the other table’s. How embarrassing.
    2 No se preocupe, le puede pasar a cualquiera.|Ne vous en faites pas, ça peut arriver à tout le monde.|Don’t worry, it could happen to anyone.|Phrase idéale pour détendre l’atmosphère.|The ideal phrase to ease the mood.
    1 No problema, es normal.|Pas problème, c’est normal.|No problem, it’s normal.|« No hay problema » ou « no pasa nada ».|“No hay problema” or “no pasa nada”.
    0 Sí, usted es una vergüenza.|Oui, vous êtes une honte.|Yes, you’re a disgrace.|Trop dur : il s’excuse !|Too harsh: he’s apologising!
    P Gracias. Les hago un descuento en el postre. ¿Pagan juntos?|Merci. Je vous fais une réduction sur le dessert. Vous payez ensemble ?|Thank you. I’ll give you a discount on the dessert. Are you paying together?
    2 Mejor por separado, si no es molestia.|Plutôt séparément, si ça ne vous dérange pas.|Separately, if it’s no trouble.|« Si no es molestia » : très courtois.|“Si no es molestia”: very courteous.
    1 No, separados pagamos.|Non, séparés nous payons.|No, separated we pay.|« Pagamos por separado ».|“Pagamos por separado”.
    0 Pagamos con el postre.|On paie avec le dessert.|We’ll pay with the dessert.|Il faut de l’argent ou une carte.|You need cash or a card.
    P Perfecto. ¿Desean incluir la propina?|Parfait. Souhaitez-vous inclure le pourboire ?|Perfect. Would you like to include the tip?
    2 Sí, incluya el diez por ciento, por favor.|Oui, ajoutez dix pour cent, s’il vous plaît.|Yes, please include ten per cent.|Au Chili, 10 % est l’usage. Et l’impératif est juste.|In Chile, 10% is usual. And the imperative is right.
    1 Sí, propina diez.|Oui, pourboire dix.|Yes, tip ten.|« El diez por ciento » : dix pour cent.|“El diez por ciento”: ten per cent.
    0 No, la propina es para el perro.|Non, le pourboire est pour le chien.|No, the tip is for the dog.|La « propina » est pour le serveur !|The “propina” is for the waiter!
    F Muchas gracias por su comprensión. ¡Vuelvan cuando quieran!|Merci beaucoup de votre compréhension. Revenez quand vous voulez !|Thank you for your understanding. Come back any time!`);

  N('restaurante-cita-3d', 'B1', '🇩🇴', '🕯️', 'es-DO', 'Santo Domingo', 'restaurante', 'Une réservation perdue|A lost reservation', 'La reserva perdida',
    'C’est l’anniversaire de ta meilleure amie. Le restaurant ne trouve pas ta réservation.|It’s your best friend’s birthday. The restaurant can’t find your booking.', 'Garder ton calme et négocier une table.|Stay calm and negotiate a table.', 'Altagracia|👩🏾|responsable de salle|floor manager', `
    V la reserva|la réservation|booking|📒; a nombre de|au nom de|in the name of|🪪; la terraza|la terrasse|terrace|🌿; la vela|la bougie|candle|🕯️; el pastel|le gâteau|cake|🎂; la sorpresa|la surprise|surprise|🎁
    P Buenas noches. ¿Tienen reserva?|Bonsoir. Vous avez une réservation ?|Good evening. Do you have a booking?
    2 Sí, para cuatro, a nombre de Lin, a las ocho.|Oui, pour quatre, au nom de Lin, à huit heures.|Yes, for four, in the name of Lin, at eight.|Nombre, nom, heure : tout y est.|Number, name, time: all there.
    1 Sí, cuatro, Lin, ocho.|Oui, quatre, Lin, huit.|Yes, four, Lin, eight.|Relie : « para cuatro, a nombre de Lin ».|Link it: “para cuatro, a nombre de Lin”.
    0 Reservo mi opinión.|Je réserve mon opinion.|I reserve my opinion.|Elle parle de la table !|She means the table!
    P Qué raro, no la encuentro en el sistema.|C’est bizarre, je ne la trouve pas dans le système.|How odd, I can’t find it in the system.
    2 Llamé el martes y me la confirmaron por teléfono.|J’ai appelé mardi et on me l’a confirmée par téléphone.|I called on Tuesday and it was confirmed over the phone.|Deux passés simples bien employés.|Two past tenses used well.
    1 Yo llamaba martes y dicen sí.|J’appelais mardi et ils disent oui.|I was calling Tuesday and they say yes.|Action finie : « llamé el martes y me dijeron que sí ».|Finished action: “llamé el martes y me dijeron que sí”.
    0 El sistema solar tiene ocho planetas.|Le système solaire a huit planètes.|The solar system has eight planets.|Exact, mais ça ne trouve pas ta table.|True, but it won’t find your table.
    P Lo lamento. Esta noche estamos llenos adentro.|Je suis désolée. Ce soir, nous sommes complets à l’intérieur.|I’m sorry. We’re full inside tonight.
    2 ¿No habría alguna mesa en la terraza?|N’y aurait-il pas une table en terrasse ?|Wouldn’t there be a table on the terrace?|Conditionnel poli : très efficace.|Polite conditional: very effective.
    1 ¿Y afuera hay mesa?|Et dehors il y a table ?|And outside there’s table?|Bonne idée. Ajoute « alguna mesa ».|Good idea. Add “alguna mesa”.
    0 Pues comemos en la cocina de pie.|Alors on mange debout à la cuisine.|Then we’ll eat standing in the kitchen.|Propose plutôt une autre table.|Suggest another table instead.
    P Déjeme ver… Sí, se desocupa una en quince minutos.|Laissez-moi voir… Oui, une se libère dans quinze minutes.|Let me see… Yes, one will be free in fifteen minutes.
    2 Perfecto. Es que es el cumpleaños de mi amiga.|Parfait. C’est que c’est l’anniversaire de mon amie.|Perfect. You see, it’s my friend’s birthday.|« Es que… » glisse l’information avec douceur.|“Es que…” gently slips in the information.
    1 Bien. Mi amiga tiene cumpleaños.|Bien. Mon amie a anniversaire.|Good. My friend has birthday.|« Es el cumpleaños de mi amiga ».|“Es el cumpleaños de mi amiga”.
    0 Quince minutos es mi edad.|Quinze minutes, c’est mon âge.|Fifteen minutes is my age.|L’âge se compte en années !|Age is counted in years!
    P ¡Ay, qué lindo! ¿Quiere que le traigamos un pastel con velas?|Oh, comme c’est mignon ! Voulez-vous qu’on apporte un gâteau avec des bougies ?|Oh, how lovely! Shall we bring a cake with candles?
    2 ¡Sería genial! Pero que sea una sorpresa.|Ce serait génial ! Mais que ce soit une surprise.|That would be great! But let it be a surprise.|Conditionnel et subjonctif dans la même réplique !|Conditional and subjunctive in one line!
    1 Sí, pero ella no sabe.|Oui, mais elle ne sait pas.|Yes, but she doesn’t know.|Bien. « Que sea una sorpresa » est plus idiomatique.|Good. “Que sea una sorpresa” is more idiomatic.
    0 No, las velas son para los barcos.|Non, les voiles sont pour les bateaux.|No, sails are for boats.|« Vela » veut aussi dire bougie !|“Vela” also means candle!
    F Cuente con eso. Y disculpe otra vez, la casa invita al pastel.|Comptez dessus. Et pardon encore : le gâteau est offert par la maison.|Count on it. And sorry again: the cake is on the house.`);

  // ------------------------------------------------------- plage
  N('playa-sombrilla-3d', 'A1', '🇪🇸', '⛱️', 'es-ES', 'Almería', 'playa', 'Louer un parasol|Renting a beach umbrella', 'Alquilar una sombrilla',
    'Il fait trente-cinq degrés. Tu cherches de l’ombre au bord de la mer.|It’s thirty-five degrees. You want some shade by the sea.', 'Louer un parasol et une chaise longue.|Rent an umbrella and a sun lounger.', 'Nico|👦🏼|loueur de parasols|umbrella attendant', `
    V la sombrilla|le parasol|beach umbrella|⛱️; la tumbona|la chaise longue|sun lounger|🏖️; alquilar|louer|to rent|🔑; el calor|la chaleur|heat|🥵; la orilla|le rivage|shore|🌊; todo el día|toute la journée|all day|☀️
    P ¡Hola! Qué calor, ¿verdad?|Salut ! Quelle chaleur, hein ?|Hi! Hot, isn’t it?
    2 Sí, hace mucho calor. Quiero alquilar una sombrilla.|Oui, il fait très chaud. Je voudrais louer un parasol.|Yes, it’s very hot. I’d like to rent an umbrella.|« Hace calor » pour la météo : parfait.|“Hace calor” for the weather: perfect.
    1 Sí, es calor. Una sombrilla.|Oui, c’est chaleur. Un parasol.|Yes, it is heat. An umbrella.|Avec le temps qu’il fait : « hace calor ».|For the weather: “hace calor”.
    0 No, está nevando.|Non, il neige.|No, it’s snowing.|Trente-cinq degrés… la neige attendra !|Thirty-five degrees… snow can wait!
    P Muy bien. ¿Para cuántas horas?|Très bien. Pour combien d’heures ?|Very good. For how many hours?
    2 Para todo el día. ¿Cuánto cuesta?|Pour toute la journée. Combien ça coûte ?|For the whole day. How much is it?|Durée puis prix : efficace.|Length then price: efficient.
    1 Todo día. ¿Cuánto?|Tout jour. Combien ?|All day. How much?|« Todo el día », avec l’article.|“Todo el día”, with the article.
    0 Son las cinco horas.|C’est les cinq heures.|It’s the five hours.|Il demande la durée, pas l’heure.|He’s asking how long, not what time.
    P Diez euros. Con tumbona, quince.|Dix euros. Avec une chaise longue, quinze.|Ten euros. With a lounger, fifteen.
    2 Con tumbona, por favor.|Avec la chaise longue, s’il te plaît.|With the lounger, please.|Court et parfait.|Short and perfect.
    1 Quiero con la quince.|Je veux avec la quinze.|I want with the fifteen.|« Con tumbona », ou « la de quince ».|“Con tumbona”, or “la de quince”.
    0 Quince tumbonas, por favor.|Quinze chaises longues, s’il te plaît.|Fifteen loungers, please.|Tu attends des amis ? Quinze, c’est le prix !|Expecting friends? Fifteen is the price!
    P ¿La quiere aquí o cerca de la orilla?|Vous le voulez ici ou près de l’eau ?|Would you like it here or near the water?
    2 Cerca de la orilla, me gusta ver el mar.|Près de l’eau, j’aime voir la mer.|Near the water, I like to see the sea.|« Me gusta » + infinitif : bravo.|“Me gusta” + infinitive: well done.
    1 Cerca el mar.|Près la mer.|Near the sea.|N’oublie pas « de » : « cerca del mar ».|Don’t forget “de”: “cerca del mar”.
    0 Dentro del mar.|Dans la mer.|In the sea.|Le parasol va flotter !|The umbrella will float away!
    P Perfecto. Cuidado, la arena quema.|Parfait. Attention, le sable brûle.|Perfect. Careful, the sand is burning hot.
    2 Gracias, me pongo las chanclas.|Merci, je mets mes tongs.|Thanks, I’ll put my flip-flops on.|« Ponerse » + vêtement : très bien.|“Ponerse” + clothing: very good.
    1 Gracias, yo pongo zapato playa.|Merci, je mets chaussure plage.|Thanks, I put beach shoe.|« Me pongo las chanclas » (tongs).|“Me pongo las chanclas” (flip-flops).
    0 Sí, la arena está rica.|Oui, le sable est bon.|Yes, the sand is tasty.|On ne mange pas le sable !|We don’t eat sand!
    F ¡Eso es! Si necesita algo, estoy al lado de la palmera.|C’est ça ! Si besoin, je suis à côté du palmier.|That’s it! If you need anything, I’m next to the palm tree.`);

  N('playa-surf-3d', 'A2', '🇵🇪', '🏄', 'es-PE', 'Máncora', 'playa', 'Première leçon de surf|First surf lesson', 'Mi primera clase de surf',
    'Tu n’as jamais surfé. La monitrice t’attend sur le sable.|You’ve never surfed. The instructor is waiting on the sand.', 'Parler de ton expérience et comprendre les consignes.|Talk about your experience and understand the instructions.', 'Kiara|👩🏽|monitrice de surf|surf instructor', `
    V la ola|la vague|wave|🌊; la tabla|la planche|board|🏄; nadar|nager|to swim|🏊; ponerse de pie|se mettre debout|to stand up|🧍; el equilibrio|l’équilibre|balance|⚖️; caerse|tomber|to fall|💦
    P ¡Hola! ¿Has hecho surf alguna vez?|Salut ! Tu as déjà fait du surf ?|Hi! Have you ever surfed?
    2 No, nunca. Es mi primera vez.|Non, jamais. C’est ma première fois.|No, never. It’s my first time.|« Nunca » et « primera vez » : parfait.|“Nunca” and “primera vez”: perfect.
    1 No, yo no hago nunca antes.|Non, je ne fais jamais avant.|No, I never do before.|Au passé : « no, nunca lo he hecho ».|In the past: “no, nunca lo he hecho”.
    0 Sí, navego por internet.|Oui, je surfe sur Internet.|Yes, I surf the internet.|Ce n’est pas la même vague !|Not the same wave!
    P ¡Genial! ¿Sabes nadar bien?|Génial ! Tu sais bien nager ?|Great! Can you swim well?
    2 Sí, sé nadar, pero me da miedo la ola grande.|Oui, je sais nager, mais les grandes vagues me font peur.|Yes, I can swim, but big waves scare me.|« Sé nadar » : savoir-faire = saber. Et « me da miedo » !|“Sé nadar”: for skills use saber. And “me da miedo”!
    1 Sí, puedo nadar poco.|Oui, je peux nager peu.|Yes, I can swim little.|Pour une compétence : « sé nadar un poco ».|For a skill: “sé nadar un poco”.
    0 No, pero sé cocinar bien.|Non, mais je sais bien cuisiner.|No, but I can cook well.|Pour le surf, mieux vaut savoir nager !|For surfing, swimming helps more!
    P Tranquilo, hoy las olas son chicas. Primero, acuéstate en la tabla.|Du calme, aujourd’hui les vagues sont petites. D’abord, allonge-toi sur la planche.|Relax, the waves are small today. First, lie down on the board.
    2 ¿Así? ¿Dónde pongo las manos?|Comme ça ? Où je mets les mains ?|Like this? Where do I put my hands?|Questions simples, très naturelles.|Simple, very natural questions.
    1 ¿Dónde mis manos?|Où mes mains ?|Where my hands?|Ajoute « pongo » : « ¿dónde pongo las manos? ».|Add “pongo”: “¿dónde pongo las manos?”.
    0 Buenas noches, tengo sueño.|Bonne nuit, j’ai sommeil.|Good night, I’m sleepy.|On s’allonge, mais pour surfer !|You’re lying down, but to surf!
    P Al lado del pecho. Luego, ponte de pie rápido.|À côté de la poitrine. Ensuite, mets-toi debout vite.|Next to your chest. Then stand up quickly.
    2 Uf, me caí. ¿Lo intento otra vez?|Ouf, je suis tombé. J’essaie encore ?|Phew, I fell. Shall I try again?|« Me caí » et de la motivation : bravo !|“Me caí”, and motivation too: well done!
    1 Yo caer. ¿Otra?|Moi tomber. Encore ?|Me fall. Again?|Au passé : « me caí ».|In the past: “me caí”.
    0 Mi pie se llama Carlos.|Mon pied s’appelle Carlos.|My foot is called Carlos.|« Ponte de pie » = lève-toi.|“Ponte de pie” means stand up.
    P ¡Claro! Mira al frente, no a los pies. Eso ayuda al equilibrio.|Bien sûr ! Regarde devant, pas tes pieds. Ça aide à l’équilibre.|Of course! Look ahead, not at your feet. It helps your balance.
    2 ¡Mira, lo logré! ¡Qué divertido!|Regarde, j’ai réussi ! C’est trop bien !|Look, I did it! What fun!|« Lo logré » : la joie de réussir.|“Lo logré”: the joy of success.
    1 ¡Yo puedo! Es divertido mucho.|Je peux ! C’est amusant beaucoup.|I can! It’s fun much.|« ¡Es muy divertido! ».|“¡Es muy divertido!”.
    0 Miro el frío.|Je regarde le froid.|I’m looking at the cold.|« Al frente » = devant toi.|“Al frente” means ahead of you.
    F ¡Bravazo! Mañana te enseño a girar.|Bravo ! Demain, je t’apprends à tourner.|Awesome! Tomorrow I’ll teach you to turn.`);
})();
