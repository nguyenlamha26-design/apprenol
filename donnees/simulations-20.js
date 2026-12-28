// Conversations 3D (5) : avion, aéroport, café, marché. Format : voir simulations-16.js.
(function () {
  const N = window.sim3d;

  // ------------------------------------------------------- avion
  N('avion-manta-3d', 'A1', '🇪🇸', '🧣', 'es-ES', 'Madrid – Lima', 'avion', 'J’ai froid|I’m cold', 'Tengo frío',
    'Vol de nuit. La climatisation est forte et tu veux dormir.|A night flight. The air conditioning is strong and you want to sleep.', 'Demander une couverture et de l’aide.|Ask for a blanket and some help.', 'Inés|👩🏻‍✈️|hôtesse de l’air|flight attendant', `
    V la manta|la couverture|blanket|🧣; el frío|le froid|cold|🥶; la almohada|l’oreiller|pillow|🛌; la luz|la lumière|light|💡; dormir|dormir|to sleep|😴; el baño|les toilettes|toilet|🚻
    P Buenas noches. ¿Está todo bien?|Bonsoir. Tout va bien ?|Good evening. Is everything all right?
    2 Tengo frío. ¿Tiene una manta?|J’ai froid. Vous avez une couverture ?|I’m cold. Do you have a blanket?|« Tengo frío » : avec tener.|“Tengo frío”: with tener.
    1 Estoy frío. Manta, por favor.|Je suis froid. Couverture, s’il vous plaît.|I am cold. Blanket, please.|On dit « tengo frío ».|Say “tengo frío”.
    0 Hace buen tiempo.|Il fait beau.|The weather is nice.|Dans l’avion ? Dis ce qu’il te faut.|On the plane? Say what you need.
    P Claro, aquí tiene. ¿Quiere también una almohada?|Bien sûr, voilà. Vous voulez aussi un oreiller ?|Of course, here you are. Would you like a pillow too?
    2 Sí, gracias. Quiero dormir un poco.|Oui, merci. Je veux dormir un peu.|Yes, thanks. I want to sleep a little.|« Quiero » + infinitif : parfait.|“Quiero” + infinitive: perfect.
    1 Sí. Yo dormir.|Oui. Moi dormir.|Yes. Me sleep.|« Quiero dormir ».|“Quiero dormir”.
    0 No, no como almohadas.|Non, je ne mange pas d’oreillers.|No, I don’t eat pillows.|« Almohada » = oreiller.|“Almohada” means pillow.
    P Muy bien. ¿Apago la luz?|Très bien. J’éteins la lumière ?|Very good. Shall I turn off the light?
    2 Sí, por favor. ¿Dónde está el baño?|Oui, s’il vous plaît. Où sont les toilettes ?|Yes, please. Where’s the toilet?|Deux phrases essentielles en voyage.|Two essential travel phrases.
    1 Sí. ¿Baño dónde?|Oui. Toilettes où ?|Yes. Toilet where?|« ¿Dónde está el baño? ».|“¿Dónde está el baño?”.
    0 Sí, y el avión también.|Oui, et l’avion aussi.|Yes, and the plane too.|Surtout pas l’avion !|Please, not the plane!
    P Al fondo, a la izquierda.|Au fond, à gauche.|At the back, on the left.
    2 Gracias. ¿Cuántas horas faltan?|Merci. Il reste combien d’heures ?|Thank you. How many hours are left?|« Faltar » pour le temps qui reste : bravo.|“Faltar” for time remaining: well done.
    1 Gracias. ¿Cuántas horas más?|Merci. Combien d’heures plus ?|Thanks. How many more hours?|Très clair ! « Faltan » est le verbe naturel.|Very clear! “Faltan” is the natural verb.
    0 La izquierda es mi amiga.|La gauche est mon amie.|The left is my friend.|C’est une direction !|It’s a direction!
    P Ocho horas. ¿Le despierto para el desayuno?|Huit heures. Je vous réveille pour le petit déjeuner ?|Eight hours. Shall I wake you for breakfast?
    2 Sí, por favor. ¡Buenas noches!|Oui, s’il vous plaît. Bonne nuit !|Yes, please. Good night!|Poli jusqu’au bout.|Polite to the end.
    1 Sí, despierto.|Oui, je réveille.|Yes, I wake.|« Sí, despiérteme » ou « sí, por favor ».|“Sí, despiérteme” or “sí, por favor”.
    0 No, despierte al piloto.|Non, réveillez le pilote.|No, wake the pilot.|Espérons qu’il ne dort pas !|Let’s hope he’s not asleep!
    F Buenas noches. Que descanse.|Bonne nuit. Reposez-vous bien.|Good night. Sleep well.`);

  N('avion-vecina-3d', 'A2', '🇲🇽', '💺', 'es-MX', 'Ciudad de México – Mérida', 'avion', 'Bavarder avec le steward|Chatting with the steward', 'Conversación en el aire',
    'Vol calme. Le steward est de Mérida et te donne des conseils.|A quiet flight. The steward is from Mérida and gives you tips.', 'Parler de ton voyage et demander des conseils.|Talk about your trip and ask for tips.', 'Emiliano|👨🏽‍✈️|steward|flight attendant', `
    V el vuelo|le vol|flight|🛫; aterrizar|atterrir|to land|🛬; el cenote|le cénote (puits d’eau douce)|cenote (natural pool)|💧; la hamaca|le hamac|hammock|🏝️; probar|goûter, essayer|to try, to taste|😋; el consejo|le conseil|advice|💡
    P ¿Es su primer viaje a Yucatán?|C’est votre premier voyage au Yucatán ?|Is this your first trip to Yucatán?
    2 Sí, voy a pasar dos semanas allí.|Oui, je vais y passer deux semaines.|Yes, I’m going to spend two weeks there.|« Pasar » + durée : très bien.|“Pasar” + length of time: very good.
    1 Sí, yo estoy dos semanas.|Oui, je suis deux semaines.|Yes, I am two weeks.|« Voy a estar dos semanas ».|“Voy a estar dos semanas”.
    0 Sí, mi primer viaje en bicicleta.|Oui, mon premier voyage à vélo.|Yes, my first trip by bicycle.|Tu es dans un avion !|You’re on a plane!
    P ¡Qué padre! Yo soy de Mérida. Tiene que ver los cenotes.|Génial ! Moi, je suis de Mérida. Vous devez voir les cénotes.|Great! I’m from Mérida. You have to see the cenotes.
    2 ¿Qué es un cenote?|Qu’est-ce qu’un cénote ?|What’s a cenote?|Demander un mot inconnu : le meilleur réflexe.|Asking about an unknown word: the best habit.
    1 ¿Cenote? No entiendo.|Cénote ? Je ne comprends pas.|Cenote? I don’t understand.|Bien. Va plus loin : « ¿qué es un cenote? ».|Good. Go further: “¿qué es un cenote?”.
    0 Mi padre también es de Mérida.|Mon père aussi est de Mérida.|My father is from Mérida too.|« ¡Qué padre! » = génial, au Mexique !|“¡Qué padre!” means how cool in Mexico!
    P Es una piscina natural, con agua dulce y fresca.|C’est une piscine naturelle, avec de l’eau douce et fraîche.|It’s a natural pool with cool fresh water.
    2 ¡Qué lindo! ¿Se puede nadar en todos?|Que c’est beau ! On peut nager dans tous ?|How lovely! Can you swim in all of them?|« Se puede » : impersonnel et naturel.|“Se puede”: impersonal and natural.
    1 ¿Yo puedo nadar todos?|Je peux nager tous ?|Can I swim all?|« ¿Puedo nadar en todos? ».|“¿Puedo nadar en todos?”.
    0 No me gusta el agua con azúcar.|Je n’aime pas l’eau sucrée.|I don’t like water with sugar.|« Agua dulce » = eau douce, pas sucrée.|“Agua dulce” is fresh water, not sweet.
    P En casi todos. Y pruebe la cochinita pibil.|Dans presque tous. Et goûtez la cochinita pibil.|In almost all of them. And try the cochinita pibil.
    2 Me la han recomendado mucho. ¿Pica?|On me l’a beaucoup recommandée. C’est piquant ?|People have recommended it a lot. Is it spicy?|« ¿Pica? » : question vitale au Mexique.|“¿Pica?”: a vital question in Mexico.
    1 Sí, amigos dicen buena. ¿Es picante?|Oui, amis disent bonne. C’est piquant ?|Yes, friends say good. Is it spicy?|Bien compris ! « Me la han recomendado ».|Well understood! “Me la han recomendado”.
    0 No quiero probar la ropa.|Je ne veux pas essayer les vêtements.|I don’t want to try on clothes.|« Probar » ici = goûter.|“Probar” here means to taste.
    P La carne no, la salsa sí. Ya vamos a aterrizar.|La viande, non ; la sauce, oui. Nous allons bientôt atterrir.|The meat isn’t, the sauce is. We’re about to land.
    2 Muchas gracias por los consejos.|Merci beaucoup pour les conseils.|Thank you very much for the tips.|Conclusion chaleureuse.|A warm ending.
    1 Gracias de consejos.|Merci de conseils.|Thanks of advice.|« Gracias por los consejos ».|“Gracias por los consejos”.
    0 Yo aterrizo en la salsa.|J’atterris dans la sauce.|I’m landing in the sauce.|Attention à la tache !|Mind the stain!
    F De nada. Abróchese el cinturón, ¡y bienvenido a Mérida!|De rien. Attachez votre ceinture, et bienvenue à Mérida !|You’re welcome. Fasten your seat belt, and welcome to Mérida!`);

  N('avion-miedo-3d', 'B1', '🇦🇷', '😰', 'es-AR', 'Buenos Aires – Ushuaia', 'avion', 'Peur en avion|Fear of flying', 'Miedo a volar',
    'L’avion tremble. Tu n’aimes pas ça du tout.|The plane is shaking. You don’t like it at all.', 'Exprimer ta peur et accepter de l’aide.|Express your fear and accept help.', 'Julieta|👩🏼‍✈️|cheffe de cabine|cabin manager', `
    V el miedo|la peur|fear|😨; la turbulencia|la turbulence|turbulence|🌪️; marearse|avoir la nausée, le vertige|to feel sick, dizzy|🤢; el ala|l’aile|wing|🪽; tranquilizarse|se calmer|to calm down|😌; el despegue|le décollage|take-off|🛫
    P Te veo pálido. ¿Te sentís bien?|Tu es tout pâle. Tu te sens bien ?|You look pale. Are you feeling all right?
    2 La verdad es que me da pánico volar.|À vrai dire, j’ai une peur bleue de l’avion.|The truth is, I’m terrified of flying.|« La verdad es que… » : ouverture sincère.|“La verdad es que…”: a sincere opening.
    1 Tengo miedo de avión.|J’ai peur d’avion.|I have fear of plane.|« Tengo miedo a volar » ou « me da miedo volar ».|“Tengo miedo a volar” or “me da miedo volar”.
    0 Siento el asiento.|Je sens le siège.|I feel the seat.|Dis-lui comment tu te sens, toi.|Tell her how you feel.
    P Es muy común. Estas turbulencias son normales por el viento del sur.|C’est très courant. Ces turbulences sont normales, à cause du vent du sud.|It’s very common. This turbulence is normal because of the southern wind.
    2 ¿Seguro que no es peligroso? Se mueve mucho el ala.|Vous êtes sûre que ce n’est pas dangereux ? L’aile bouge beaucoup.|Are you sure it’s not dangerous? The wing is moving a lot.|« ¿Seguro que…? » : demande de réassurance.|“¿Seguro que…?”: asking for reassurance.
    1 ¿No es peligro? El ala mueve.|Ce n’est pas danger ? L’aile bouge.|Not danger? The wing moves.|« ¿No es peligroso? El ala se mueve ».|“¿No es peligroso? El ala se mueve”.
    0 El viento del sur es mi vecino.|Le vent du sud est mon voisin.|The south wind is my neighbour.|Demande si c’est dangereux.|Ask whether it’s dangerous.
    P Segurísimo. Las alas se doblan justamente para no romperse.|Absolument sûre. Les ailes plient justement pour ne pas casser.|Absolutely. Wings bend precisely so they don’t break.
    2 Eso me tranquiliza un poco. ¿Qué hace usted cuando un pasajero tiene miedo?|Ça me calme un peu. Que faites-vous quand un passager a peur ?|That calms me a bit. What do you do when a passenger is scared?|Poursuivre la conversation aide vraiment !|Keeping the conversation going really helps!
    1 Bien. ¿Qué hago yo con miedo?|Bien. Je fais quoi avec peur ?|Good. What do I do with fear?|« ¿Qué puedo hacer para tranquilizarme? ».|“¿Qué puedo hacer para tranquilizarme?”.
    0 Entonces me doblo yo también.|Alors moi aussi, je me plie.|Then I’ll bend too.|Pas besoin, le siège suffit !|No need, the seat is enough!
    P Les propongo respirar conmigo: cuatro segundos adentro, seis afuera.|Je leur propose de respirer avec moi : quatre secondes à l’inspiration, six à l’expiration.|I suggest they breathe with me: four seconds in, six out.
    2 A ver… Uno, dos, tres, cuatro… Sí, funciona.|Voyons… Un, deux, trois, quatre… Oui, ça marche.|Let’s see… One, two, three, four… Yes, it works.|Tu joues le jeu : parfait.|You play along: perfect.
    1 Respiro. Un poco más bien.|Je respire. Un peu plus bien.|I breathe. A little more well.|« Un poco mejor ».|“Un poco mejor”.
    0 Afuera hace mucho frío para respirar.|Dehors, il fait trop froid pour respirer.|It’s too cold outside to breathe.|« Afuera » : l’air qui sort de toi !|“Afuera”: the air leaving your body!
    P ¿Viste? Mirá por la ventanilla: ya se ven las montañas.|Tu vois ? Regarde par le hublot : on voit déjà les montagnes.|See? Look out of the window: you can already see the mountains.
    2 ¡Qué maravilla! Casi se me olvida que tenía miedo.|Quelle merveille ! J’en oublierais presque que j’avais peur.|How wonderful! I almost forgot I was scared.|« Casi se me olvida » : très idiomatique.|“Casi se me olvida”: very idiomatic.
    1 Son bonitas. No miedo ahora.|Elles sont belles. Pas peur maintenant.|They’re pretty. No fear now.|« Ya no tengo miedo ».|“Ya no tengo miedo”.
    0 Cierro los ojos para ver mejor.|Je ferme les yeux pour mieux voir.|I close my eyes to see better.|Ouvre-les, c’est splendide !|Open them, it’s splendid!
    F Te lo dije. La próxima vez vas a pedir ventanilla.|Je te l’avais dit. La prochaine fois, tu demanderas le hublot.|I told you. Next time you’ll ask for the window seat.`);

  // ------------------------------------------------------- aéroport
  N('aeropuerto-control-3d', 'A2', '🇨🇴', '🛂', 'es-CO', 'Bogotá', 'aeropuerto', 'Contrôle des passeports|Passport control', 'Control de pasaportes',
    'Tu viens d’atterrir. L’agent te pose les questions habituelles.|You’ve just landed. The officer asks the usual questions.', 'Répondre clairement sur ton séjour.|Answer clearly about your stay.', 'Oficial Rojas|👨🏽‍✈️|agent d’immigration|immigration officer', `
    V el pasaporte|le passeport|passport|🛂; el motivo|le motif|reason|❓; quedarse|rester|to stay|🏨; el sello|le tampon, le timbre|stamp|📮; la dirección|l’adresse|address|📍; por turismo|pour le tourisme|for tourism|📸
    P Buenas tardes. Su pasaporte, por favor.|Bonjour. Votre passeport, s’il vous plaît.|Good afternoon. Your passport, please.
    2 Aquí lo tiene.|Le voici.|Here it is.|Court, poli, correct.|Short, polite, correct.
    1 Aquí mi pasaporte es.|Ici mon passeport est.|Here my passport is.|« Aquí tiene mi pasaporte ».|“Aquí tiene mi pasaporte”.
    0 Lo comí en el avión.|Je l’ai mangé dans l’avion.|I ate it on the plane.|Mauvaise blague pour l’immigration !|A bad joke for immigration!
    P ¿Cuál es el motivo de su viaje?|Quel est le motif de votre voyage ?|What’s the reason for your trip?
    2 Vengo por turismo y para practicar español.|Je viens pour le tourisme et pour pratiquer l’espagnol.|I’m here for tourism and to practise Spanish.|« Por » et « para » bien distingués !|“Por” and “para” used correctly!
    1 Vengo para turismo.|Je viens pour tourisme.|I come for tourism.|Fixe : « por turismo ».|Set phrase: “por turismo”.
    0 El motivo es azul.|Le motif est bleu.|The pattern is blue.|« Motivo » = la raison.|“Motivo” means the reason.
    P ¿Cuánto tiempo se va a quedar?|Combien de temps allez-vous rester ?|How long are you going to stay?
    2 Tres semanas. Me voy el quince de agosto.|Trois semaines. Je pars le quinze août.|Three weeks. I leave on the fifteenth of August.|Durée et date : réponse complète.|Length and date: a complete answer.
    1 Yo quedo tres semanas.|Je reste trois semaines.|I stay three weeks.|« Me quedo tres semanas ».|“Me quedo tres semanas”.
    0 Son las cuatro y media.|Il est quatre heures et demie.|It’s half past four.|Il demande la durée du séjour.|He’s asking how long you’ll stay.
    P ¿Dónde se va a alojar?|Où allez-vous loger ?|Where will you be staying?
    2 En un hotel del centro. Esta es la dirección.|Dans un hôtel du centre. Voici l’adresse.|At a hotel in the centre. This is the address.|Avoir l’adresse sous la main : malin.|Having the address ready: smart.
    1 En hotel en centro.|En hôtel en centre.|In hotel in centre.|« En un hotel del centro ».|“En un hotel del centro”.
    0 En el pasaporte.|Dans le passeport.|In the passport.|Un peu petit pour dormir !|A bit small to sleep in!
    P Perfecto. ¿Es su primera visita a Colombia?|Parfait. C’est votre première visite en Colombie ?|Perfect. Is this your first visit to Colombia?
    2 No, ya vine hace dos años y me encantó.|Non, je suis déjà venu il y a deux ans et j’ai adoré.|No, I came two years ago and loved it.|« Me encantó » : l’agent sourit enfin.|“Me encantó”: the officer finally smiles.
    1 No, dos años antes yo vengo.|Non, deux ans avant je viens.|No, two years before I come.|« Vine hace dos años ».|“Vine hace dos años”.
    0 Sí, es mi tercera primera visita.|Oui, c’est ma troisième première visite.|Yes, it’s my third first visit.|Il faut choisir !|You’ll have to choose!
    F Bienvenido de nuevo. Disfrute su estadía.|Bienvenue à nouveau. Profitez de votre séjour.|Welcome back. Enjoy your stay.`);

  N('aeropuerto-sobrepeso-3d', 'B1', '🇪🇸', '⚖️', 'es-ES', 'Málaga', 'aeropuerto', 'Valise trop lourde|Overweight suitcase', 'Exceso de equipaje',
    'Tu as acheté trop d’huile d’olive. La balance ne pardonne pas.|You bought too much olive oil. The scales are unforgiving.', 'Négocier et trouver une solution pour ta valise.|Negotiate and find a solution for your suitcase.', 'Noelia|👩🏽‍✈️|agente d’enregistrement|check-in agent', `
    V el exceso|l’excédent|excess|⚖️; la báscula|la balance|scales|⚖️; facturar|enregistrer (un bagage)|to check in (a bag)|🧳; el equipaje de mano|le bagage à main|hand luggage|👜; el recargo|le supplément|surcharge|💸; el aceite de oliva|l’huile d’olive|olive oil|🫒
    P Ponga la maleta en la báscula, por favor.|Mettez la valise sur la balance, s’il vous plaît.|Put the suitcase on the scales, please.
    2 Me temo que pesa un poco de más.|Je crains qu’elle ne pèse un peu trop.|I’m afraid it’s a little too heavy.|« Me temo que » : l’aveu élégant.|“Me temo que”: an elegant confession.
    1 Creo que es mucho pesada.|Je crois qu’elle est beaucoup lourde.|I think it is much heavy.|« Muy pesada », avec « muy ».|“Muy pesada”, with “muy”.
    0 No, no quiero pesarme.|Non, je ne veux pas me peser.|No, I don’t want to weigh myself.|Juste la valise, rassure-toi !|Just the suitcase, don’t worry!
    P Pues sí: veintisiete kilos. El máximo es veintitrés.|En effet : vingt-sept kilos. Le maximum est vingt-trois.|Indeed: twenty-seven kilos. The maximum is twenty-three.
    2 ¿Cuánto cuesta el recargo?|Combien coûte le supplément ?|How much is the surcharge?|Terme exact, question directe.|The exact term, a direct question.
    1 ¿Cuánto pago por cuatro kilos?|Combien je paie pour quatre kilos ?|How much do I pay for four kilos?|Très clair ! « El recargo » = le supplément.|Very clear! “El recargo” is the surcharge.
    0 Bájela a veintitrés, por favor.|Baissez-la à vingt-trois, s’il vous plaît.|Turn it down to twenty-three, please.|La balance n’obéit pas !|The scales won’t obey!
    P Doce euros por kilo: cuarenta y ocho en total.|Douze euros par kilo : quarante-huit au total.|Twelve euros a kilo: forty-eight in total.
    2 ¡Madre mía! ¿Y si paso algunas cosas al equipaje de mano?|Mon Dieu ! Et si je mets quelques affaires dans mon bagage à main ?|Goodness! What if I move some things to my hand luggage?|« ¿Y si…? » pour proposer : parfait.|“¿Y si…?” to suggest: perfect.
    1 Es caro. Pongo cosas en mochila.|C’est cher. Je mets choses dans sac.|It’s expensive. I put things in backpack.|Bonne idée. « ¿Puedo pasar cosas a la mochila? ».|Good idea. “¿Puedo pasar cosas a la mochila?”.
    0 Le pago con aceitunas.|Je vous paie en olives.|I’ll pay you in olives.|Tentant, mais non !|Tempting, but no!
    P Puede, pero el aceite no: los líquidos se facturan.|Vous pouvez, mais pas l’huile : les liquides vont en soute.|You can, but not the oil: liquids must be checked in.
    2 Entonces me pongo el abrigo y saco los libros.|Alors je mets mon manteau et je sors les livres.|Then I’ll put my coat on and take out the books.|L’astuce de tous les voyageurs !|Every traveller’s trick!
    1 Bien, yo llevo libros y abrigo encima.|Bien, je porte livres et manteau sur moi.|Good, I wear books and coat on me.|« Me pongo el abrigo » pour un vêtement.|“Me pongo el abrigo” for clothing.
    0 Pues me bebo el aceite.|Alors je bois l’huile.|Then I’ll drink the oil.|Deux litres ? Bon courage !|Two litres? Good luck!
    P A ver… ¡Veintitrés justos! Se nota que tiene práctica.|Voyons… Vingt-trois pile ! On voit que vous avez l’habitude.|Let’s see… Exactly twenty-three! I can tell you’ve done this before.
    2 ¡Uf, por los pelos! Gracias por su paciencia.|Ouf, c’était moins une ! Merci de votre patience.|Phew, just in time! Thank you for your patience.|« Por los pelos » : de justesse. Génial !|“Por los pelos”: by a hair’s breadth. Great!
    1 ¡Uf, casi no! Gracias.|Ouf, presque pas ! Merci.|Phew, almost not! Thanks.|L’expression : « ¡por los pelos! ».|The expression: “¡por los pelos!”.
    0 Sí, soy justo y bueno.|Oui, je suis juste et bon.|Yes, I’m fair and good.|« Justos » = exactement.|“Justos” means exactly.
    F ¡Buen vuelo! Y no se quite el abrigo hasta embarcar.|Bon vol ! Et n’enlevez pas votre manteau avant l’embarquement.|Have a good flight! And don’t take your coat off until you board.`);

  // ------------------------------------------------------- café
  N('cafe-desayuno-3d', 'A1', '🇪🇸', '🥐', 'es-ES', 'Salamanca', 'cafe', 'Petit déjeuner au bar|Breakfast at the bar', 'El desayuno',
    'Il est neuf heures. Le bar est plein d’étudiants.|It’s nine o’clock. The bar is full of students.', 'Commander un petit déjeuner complet.|Order a full breakfast.', 'Sergio|👨🏻|serveur|barman', `
    V el desayuno|le petit déjeuner|breakfast|🍳; la tostada|la tartine grillée|toast|🍞; el zumo|le jus (Espagne)|juice (Spain)|🧃; la mantequilla|le beurre|butter|🧈; la mermelada|la confiture|jam|🍓; la cuchara|la cuillère|spoon|🥄
    P ¡Buenos días! ¿Qué te pongo?|Bonjour ! Qu’est-ce que je te sers ?|Good morning! What can I get you?
    2 Un café con leche y una tostada, por favor.|Un café au lait et une tartine, s’il te plaît.|A white coffee and some toast, please.|Le petit déjeuner espagnol par excellence.|The classic Spanish breakfast.
    1 Quiero café leche y pan.|Je veux café lait et pain.|I want coffee milk and bread.|« Café con leche » et « una tostada ».|“Café con leche” and “una tostada”.
    0 Ponme un sombrero.|Mets-moi un chapeau.|Put a hat on me.|« ¿Qué te pongo? » = je te sers quoi ?|“¿Qué te pongo?” means what can I get you?
    P ¿La tostada con tomate o con mantequilla?|La tartine, avec de la tomate ou du beurre ?|Toast with tomato or butter?
    2 Con tomate y aceite.|Avec de la tomate et de l’huile.|With tomato and oil.|Goût local, très bon choix.|Local taste, very good choice.
    1 Tomate en la tostada.|Tomate dans la tartine.|Tomato in the toast.|Plus simple : « con tomate ».|Simpler: “con tomate”.
    0 Con mucho gusto.|Avec grand plaisir.|With pleasure.|Poli, mais il attend un choix !|Polite, but he’s waiting for a choice!
    P ¿Y un zumo de naranja?|Et un jus d’orange ?|And an orange juice?
    2 Sí, pequeño, por favor.|Oui, un petit, s’il te plaît.|Yes, a small one, please.|Parfait et concis.|Perfect and concise.
    1 Sí, uno poco.|Oui, un peu.|Yes, a little.|Pour la taille : « pequeño ».|For size: “pequeño”.
    0 No, mi color es el verde.|Non, ma couleur, c’est le vert.|No, my colour is green.|L’orange se boit, ici !|Orange is for drinking here!
    P Aquí tienes. ¿Necesitas algo más?|Voilà. Il te faut autre chose ?|Here you go. Do you need anything else?
    2 Sí, una cuchara, por favor.|Oui, une cuillère, s’il te plaît.|Yes, a spoon, please.|Mot très utile au café.|A very useful word in cafés.
    1 Sí, para el café… eso.|Oui, pour le café… ce truc.|Yes, for the coffee… that.|Bonne stratégie ! Le mot : « una cuchara ».|Good strategy! The word is “una cuchara”.
    0 Sí, una moto.|Oui, une moto.|Yes, a motorbike.|Pas au menu !|Not on the menu!
    P Toma. Son cuatro euros.|Tiens. Ça fait quatre euros.|Here. That’s four euros.
    2 Aquí tienes cinco. Quédate el cambio.|Voilà cinq. Garde la monnaie.|Here’s five. Keep the change.|Généreux et bien dit.|Generous and well said.
    1 Cinco. El cambio es tú.|Cinq. La monnaie est toi.|Five. The change is you.|« Quédate el cambio » = garde la monnaie.|“Quédate el cambio” means keep the change.
    0 Son las cuatro, sí.|Il est quatre heures, oui.|It’s four o’clock, yes.|Quatre euros, pas quatre heures !|Four euros, not four o’clock!
    F ¡Muchas gracias! ¡Que aproveche!|Merci beaucoup ! Bon appétit !|Thank you very much! Enjoy!`);

  N('cafe-trabajo-3d', 'A2', '🇨🇴', '💻', 'es-CO', 'Armenia', 'cafe', 'Travailler au café|Working in a café', 'Trabajar en el café',
    'Tu cherches un endroit calme avec du wifi pour l’après-midi.|You need a quiet place with wifi for the afternoon.', 'Demander le wifi, une prise et une boisson.|Ask for wifi, a socket and a drink.', 'Valentina|👩🏽|barista|barista', `
    V el enchufe|la prise électrique|socket|🔌; la clave|le mot de passe, la clé|password, key|🔑; cargar|charger|to charge|🔋; el ruido|le bruit|noise|🔊; tranquilo|calme, tranquille|quiet, calm|😌; la taza|la tasse|cup|☕
    P ¡Hola! Bienvenido. ¿Para llevar o para tomar aquí?|Bonjour ! Bienvenue. À emporter ou sur place ?|Hello! Welcome. To take away or have here?
    2 Para tomar aquí. ¿Tienen wifi?|Sur place. Vous avez du wifi ?|To have here. Do you have wifi?|Deux infos en deux phrases.|Two facts in two sentences.
    1 Aquí yo tomo. ¿Wifi?|Ici je prends. Wifi ?|Here I drink. Wifi?|« Para tomar aquí ».|“Para tomar aquí”.
    0 Para llevar a mi abuela.|Pour emmener ma grand-mère.|To take my grandmother.|« Para llevar » = à emporter.|“Para llevar” means takeaway.
    P Sí, la clave está en el tablero. ¿Qué le provoca?|Oui, le mot de passe est au tableau. Qu’est-ce qui vous ferait envie ?|Yes, the password is on the board. What do you fancy?
    2 Un café suave. ¿Cuál me recomienda?|Un café doux. Lequel me conseillez-vous ?|A mild coffee. Which one do you recommend?|« ¿Qué le provoca? » = de quoi avez-vous envie, en Colombie.|In Colombia “¿qué le provoca?” means what do you fancy?
    1 Café no fuerte. ¿Qué bueno?|Café pas fort. Quoi bon ?|Coffee not strong. What good?|« Un café suave, ¿cuál me recomienda? ».|“Un café suave, ¿cuál me recomienda?”.
    0 Usted me provoca un problema.|Vous me causez un problème.|You’re causing me a problem.|Ici, « provocar » = faire envie !|Here “provocar” means to fancy!
    P Uno del Quindío, lo cultiva mi tío. ¿Se sienta en la ventana?|Un du Quindío, c’est mon oncle qui le cultive. Vous vous installez à la fenêtre ?|One from Quindío, my uncle grows it. Will you sit by the window?
    2 Sí, si hay un enchufe. Tengo que cargar el portátil.|Oui, s’il y a une prise. Je dois charger mon ordinateur.|Yes, if there’s a socket. I need to charge my laptop.|Condition et besoin bien exprimés.|Condition and need well expressed.
    1 Sí. ¿Hay electricidad para computador?|Oui. Il y a électricité pour ordinateur ?|Yes. Is there electricity for computer?|Clair ! Le mot : « enchufe ».|Clear! The word is “enchufe”.
    0 No, la ventana está cerrada.|Non, la fenêtre est fermée.|No, the window is closed.|On s’assoit à côté, pas dehors !|You sit beside it, not outside!
    P Hay uno debajo de la mesa. ¿Le molesta la música?|Il y en a une sous la table. La musique vous dérange ?|There’s one under the table. Does the music bother you?
    2 Un poco. ¿Podría bajarla, por favor?|Un peu. Pourriez-vous la baisser, s’il vous plaît ?|A little. Could you turn it down, please?|Conditionnel poli et pronom : bravo.|Polite conditional and pronoun: well done.
    1 Sí, música menos.|Oui, musique moins.|Yes, music less.|« ¿Puede bajar la música? ».|“¿Puede bajar la música?”.
    0 Sí, la mesa canta mal.|Oui, la table chante mal.|Yes, the table sings badly.|C’est la musique, voyons !|It’s the music, come on!
    P Claro. Aquí está su café, y una galleta de la casa.|Bien sûr. Voici votre café, et un biscuit maison.|Of course. Here’s your coffee, and a biscuit on the house.
    2 ¡Qué amable! Huele delicioso.|Comme c’est gentil ! Ça sent délicieusement bon.|How kind! It smells delicious.|« Huele » : le verbe « oler », bien irrégulier.|“Huele”: the very irregular verb “oler”.
    1 Gracias. Tiene olor bueno.|Merci. Ça a odeur bonne.|Thanks. It has good smell.|« Huele bien » : plus court.|“Huele bien” is shorter.
    0 La casa no es una galleta.|La maison n’est pas un biscuit.|The house isn’t a biscuit.|« De la casa » = offert par le café.|“De la casa” means on the house.
    F Con mucho gusto. Que le rinda el trabajo.|Avec grand plaisir. Travaillez bien.|My pleasure. I hope you get lots done.`);

  N('cafe-reencuentro-3d', 'B1', '🇪🇸', '🤗', 'es-ES', 'San Sebastián', 'cafe', 'Dix ans plus tard|Ten years later', 'Diez años después',
    'Tu reconnais, derrière le comptoir, une amie de l’école.|Behind the counter, you recognise a friend from school.', 'Raconter ce que tu es devenu et garder le contact.|Say what you’ve been up to and stay in touch.', 'Amaia|👩🏻|ancienne camarade, patronne du café|old classmate, café owner', `
    V el reencuentro|les retrouvailles|reunion|🤗; cambiar de trabajo|changer de travail|to change jobs|💼; de repente|soudain|suddenly|⚡; mantener el contacto|garder le contact|to keep in touch|📱; el negocio|l’affaire, le commerce|business|🏪; echar de menos|regretter, manquer (Espagne)|to miss (Spain)|💭
    P Perdona… ¿No estudiaste en el colegio Aldapeta?|Pardon… Tu n’as pas étudié au collège Aldapeta ?|Excuse me… Didn’t you go to Aldapeta school?
    2 ¡Amaia! ¡No me lo puedo creer! ¡Cuánto tiempo!|Amaia ! Je n’y crois pas ! Ça fait si longtemps !|Amaia! I can’t believe it! It’s been so long!|Exclamations parfaites de retrouvailles.|Perfect reunion exclamations.
    1 ¡Sí! ¡Tú eres Amaia! ¡Mucho tiempo!|Oui ! Tu es Amaia ! Beaucoup temps !|Yes! You are Amaia! Much time!|L’expression : « ¡cuánto tiempo! ».|The expression: “¡cuánto tiempo!”.
    0 No, yo estudio en la cafetera.|Non, j’étudie dans la cafetière.|No, I study in the coffee machine.|Elle t’a reconnu, réagis !|She’s recognised you, react!
    P ¡Diez años! Cuéntame, ¿qué ha sido de tu vida?|Dix ans ! Raconte-moi, qu’es-tu devenu ?|Ten years! Tell me, what have you been up to?
    2 Viví en Berlín, cambié de trabajo y el año pasado volví.|J’ai vécu à Berlin, changé de travail, et l’an dernier je suis revenu.|I lived in Berlin, changed jobs and came back last year.|Trois passés simples : un vrai récit.|Three past tenses: a real story.
    1 Yo vivía Berlín y ahora aquí.|Je vivais Berlin et maintenant ici.|I was living Berlin and now here.|« Viví en Berlín y ahora vivo aquí ».|“Viví en Berlín y ahora vivo aquí”.
    0 Mi vida es una taza.|Ma vie est une tasse.|My life is a cup.|Poétique… raconte plutôt !|Poetic… but tell the story!
    P ¡Qué interesante! Yo dejé el banco y monté este café.|Très intéressant ! Moi, j’ai quitté la banque et monté ce café.|How interesting! I left the bank and set up this café.
    2 ¡Qué valiente! ¿Cómo se te ocurrió la idea?|Quel courage ! Comment t’est venue l’idée ?|How brave! How did you come up with the idea?|« ¿Cómo se te ocurrió? » : très idiomatique.|“¿Cómo se te ocurrió?”: very idiomatic.
    1 Bien. ¿Por qué hiciste café?|Bien. Pourquoi as-tu fait café ?|Good. Why did you make coffee?|« ¿Por qué abriste un café? ».|“¿Por qué abriste un café?”.
    0 Yo también dejo el banco del parque.|Moi aussi, je quitte le banc du parc.|I’m leaving the park bench too.|Joli jeu de mots : banc et banque !|Nice pun: bench and bank!
    P De repente, un lunes. Me di cuenta de que no era feliz.|Soudain, un lundi. Je me suis rendu compte que je n’étais pas heureuse.|Suddenly, one Monday. I realised I wasn’t happy.
    2 Te entiendo muy bien. A mí me pasó algo parecido.|Je te comprends très bien. Il m’est arrivé quelque chose de semblable.|I understand you very well. Something similar happened to me.|Empathie et structure impeccables.|Impeccable empathy and structure.
    1 Entiendo. Yo igual.|Je comprends. Moi pareil.|I understand. Me same.|Correct, mais bref. « A mí me pasó lo mismo ».|Correct but brief. “A mí me pasó lo mismo”.
    0 Los lunes está cerrado el museo.|Le lundi, le musée est fermé.|The museum is closed on Mondays.|Elle te confie quelque chose d’important !|She’s confiding something important!
    P Oye, no perdamos el contacto otra vez.|Écoute, ne nous perdons plus de vue.|Hey, let’s not lose touch again.
    2 Ni hablar. ¿Quedamos el sábado para cenar?|Pas question. On se retrouve samedi pour dîner ?|No way. Shall we meet for dinner on Saturday?|« Quedar » : se donner rendez-vous. Parfait.|“Quedar”: to arrange to meet. Perfect.
    1 Sí, vamos cenar sábado.|Oui, allons dîner samedi.|Yes, we go dinner Saturday.|« Vamos a cenar el sábado ».|“Vamos a cenar el sábado”.
    0 Yo no pierdo nada, tengo llaves.|Moi, je ne perds rien, j’ai des clés.|I don’t lose anything, I’ve got keys.|Propose-lui de vous revoir !|Suggest meeting again!
    F ¡Hecho! Y el café de hoy corre de mi cuenta.|C’est dit ! Et le café d’aujourd’hui est pour moi.|Done! And today’s coffee is on me.`);

  // ------------------------------------------------------- marché
  N('mercado-pescado-3d', 'A2', '🇪🇸', '🐟', 'es-ES', 'Cádiz', 'mercado', 'Chez le poissonnier|At the fish stall', 'En la pescadería',
    'Tu cuisines du poisson pour la première fois. La vendeuse connaît tous les secrets.|You’re cooking fish for the first time. The seller knows every secret.', 'Acheter le bon poisson et demander comment le cuisiner.|Buy the right fish and ask how to cook it.', 'La Lola|👵🏻|poissonnière|fishmonger', `
    V el pescado|le poisson (à manger)|fish (as food)|🐟; fresco|frais|fresh|❄️; las gambas|les crevettes|prawns|🦐; la espina|l’arête|fishbone|🦴; limpiar|nettoyer, vider|to clean|🧼; a la plancha|grillé, à la plancha|grilled|🍳
    P ¡Mira qué pescado, mi alma! Fresquísimo, de esta mañana.|Regarde-moi ce poisson, mon cœur ! Tout frais de ce matin.|Look at this fish, love! So fresh, from this morning.
    2 ¡Qué buena pinta! ¿Cuál tiene menos espinas?|Ça a l’air très bon ! Lequel a le moins d’arêtes ?|It looks great! Which one has the fewest bones?|« Buena pinta » : ça donne envie. Bravo !|“Buena pinta”: looks delicious. Well done!
    1 Es bonito. ¿Qué pescado no espinas?|C’est joli. Quel poisson pas arêtes ?|It’s pretty. Which fish no bones?|« ¿Cuál tiene menos espinas? ».|“¿Cuál tiene menos espinas?”.
    0 No tengo alma.|Je n’ai pas d’âme.|I have no soul.|« Mi alma » : un mot doux andalou !|“Mi alma” is an Andalusian term of endearment!
    P La lubina, que es muy fina. ¿Cuántos sois?|Le bar, il est très fin. Vous êtes combien ?|Sea bass, it’s very delicate. How many of you are there?
    2 Cuatro. ¿Con dos es suficiente?|Quatre. Deux, c’est assez ?|Four. Are two enough?|« ¿Es suficiente? » : bonne vérification.|“¿Es suficiente?”: a good check.
    1 Cuatro. ¿Dos lubina bien?|Quatre. Deux bar bien ?|Four. Two sea bass good?|Pluriel : « dos lubinas ».|Plural: “dos lubinas”.
    0 Somos de Francia y de Vietnam.|Nous sommes de France et du Vietnam.|We’re from France and Vietnam.|Elle demande le nombre !|She’s asking how many!
    P De sobra. ¿Te las limpio?|Largement. Je te les vide ?|Plenty. Shall I clean them for you?
    2 Sí, por favor, yo no sé hacerlo.|Oui, s’il vous plaît, je ne sais pas le faire.|Yes, please, I don’t know how to.|« No sé hacerlo » : honnête et juste.|“No sé hacerlo”: honest and correct.
    1 Sí, yo no puedo limpiar pescado.|Oui, je ne peux pas nettoyer poisson.|Yes, I can’t clean fish.|Pour le savoir-faire : « no sé ».|For know-how: “no sé”.
    0 No, ya se han duchado.|Non, ils se sont déjà douchés.|No, they’ve already had a shower.|« Limpiar » = vider le poisson !|“Limpiar” means to gut the fish!
    P Hechas. ¿Y cómo las vas a preparar?|C’est fait. Et comment vas-tu les préparer ?|Done. And how are you going to cook them?
    2 Pues no lo sé. ¿Usted cómo las hace?|Eh bien, je ne sais pas. Vous, comment les faites-vous ?|Well, I don’t know. How do you do them?|Demander à l’experte : excellente idée.|Asking the expert: an excellent idea.
    1 No sé. ¿Usted cocina cómo?|Je ne sais pas. Vous cuisinez comment ?|I don’t know. You cook how?|« ¿Cómo las cocina usted? ».|“¿Cómo las cocina usted?”.
    0 Con chocolate caliente.|Avec du chocolat chaud.|With hot chocolate.|Pauvre poisson !|Poor fish!
    P A la plancha, con ajo, limón y tres minutos por lado.|À la plancha, avec de l’ail, du citron et trois minutes par côté.|Grilled, with garlic, lemon and three minutes a side.
    2 Perfecto. Póngame también un puñado de gambas.|Parfait. Mettez-moi aussi une poignée de crevettes.|Perfect. Give me a handful of prawns too.|« Un puñado » : quantité à l’andalouse.|“Un puñado”: an Andalusian quantity.
    1 Bien. Quiero gambas poco.|Bien. Je veux crevettes peu.|Good. I want prawns little.|« Unas pocas gambas ».|“Unas pocas gambas”.
    0 ¿Tres horas por lado?|Trois heures par côté ?|Three hours a side?|Ce sera du charbon !|It’ll be charcoal!
    F ¡Eso es saber comer! Ya me contarás cómo te salen.|Voilà quelqu’un qui sait manger ! Tu me raconteras comment ça a donné.|Now that’s knowing how to eat! Tell me how they turn out.`);

  N('mercado-artesania-3d', 'B1', '🇬🇹', '🧵', 'es-GT', 'Chichicastenango', 'mercado', 'Marchander un tissu|Haggling over a textile', 'Regatear con respeto',
    'Un tissage magnifique t’attire. La vendeuse l’a fait à la main.|A beautiful weaving catches your eye. The seller made it by hand.', 'T’intéresser au travail et négocier avec respect.|Show interest in the work and negotiate respectfully.', 'Doña Tomasa|👩🏽|tisserande|weaver', `
    V el tejido|le tissage|weaving, fabric|🧵; hecho a mano|fait main|handmade|✋; regatear|marchander|to haggle|💬; la rebaja|le rabais|reduction|🏷️; el bordado|la broderie|embroidery|🪡; el telar|le métier à tisser|loom|🧶
    P Pase adelante, mire sin compromiso.|Entrez, regardez sans engagement.|Come in, have a look, no obligation.
    2 Gracias. ¿Este tejido lo hizo usted?|Merci. C’est vous qui avez fait ce tissage ?|Thank you. Did you make this weaving yourself?|S’intéresser à la personne d’abord : parfait.|Taking an interest in the person first: perfect.
    1 Gracias. ¿Usted hace esto?|Merci. Vous faites ceci ?|Thanks. You make this?|Au passé : « ¿lo hizo usted? ».|In the past: “¿lo hizo usted?”.
    0 No quiero casarme, gracias.|Je ne veux pas me marier, merci.|I don’t want to get married, thank you.|« Sin compromiso » = sans obligation d’achat.|“Sin compromiso” means no obligation to buy.
    P Sí, en telar de cintura. Me llevó dos meses.|Oui, au métier de ceinture. Il m’a pris deux mois.|Yes, on a backstrap loom. It took me two months.
    2 ¡Es una maravilla! ¿Qué significan estos pájaros?|C’est une merveille ! Que signifient ces oiseaux ?|It’s wonderful! What do these birds mean?|Belle curiosité culturelle.|Lovely cultural curiosity.
    1 Es bonita. ¿Qué es los pájaros?|C’est jolie. Quoi est les oiseaux ?|It’s pretty. What is the birds?|« ¿Qué significan los pájaros? ».|“¿Qué significan los pájaros?”.
    0 Mi cintura mide setenta.|Ma taille mesure soixante-dix.|My waist is seventy.|« Telar de cintura » : une technique maya.|“Telar de cintura” is a Maya technique.
    P La libertad, y los colores son de mi pueblo.|La liberté, et les couleurs sont celles de mon village.|Freedom, and the colours belong to my village.
    2 Me encanta. ¿Cuánto pide por él?|Je l’adore. Combien en demandez-vous ?|I love it. How much are you asking for it?|« ¿Cuánto pide? » ouvre la négociation.|“¿Cuánto pide?” opens the negotiation.
    1 Me gusta. ¿Precio?|J’aime. Prix ?|I like it. Price?|Un peu sec. « ¿Cuánto cuesta? ».|A bit abrupt. “¿Cuánto cuesta?”.
    0 ¿Los pájaros están en venta?|Les oiseaux sont à vendre ?|Are the birds for sale?|Avec le tissu, oui !|Along with the fabric, yes!
    P Seiscientos quetzales, y es un precio justo.|Six cents quetzals, et c’est un prix juste.|Six hundred quetzals, and it’s a fair price.
    2 Lo vale, pero mi presupuesto es de quinientos. ¿Sería posible?|Il les vaut, mais mon budget est de cinq cents. Serait-ce possible ?|It’s worth it, but my budget is five hundred. Would that be possible?|Reconnaître la valeur avant de négocier : respectueux.|Recognising its value before haggling: respectful.
    1 Es caro. Doy quinientos.|C’est cher. Je donne cinq cents.|It’s expensive. I give five hundred.|Dis d’abord que ça le vaut : « lo vale, pero… ».|First say it’s worth it: “lo vale, pero…”.
    0 Le doy veinte y una sonrisa.|Je vous donne vingt et un sourire.|I’ll give you twenty and a smile.|Deux mois de travail… un peu vexant !|Two months’ work… a bit insulting!
    P Por ser usted, quinientos cincuenta, y le regalo una pulsera.|Parce que c’est vous, cinq cent cinquante, et je vous offre un bracelet.|For you, five hundred and fifty, and I’ll throw in a bracelet.
    2 Trato hecho. Lo voy a cuidar mucho.|Marché conclu. J’en prendrai grand soin.|It’s a deal. I’ll take great care of it.|« Trato hecho » : la formule qui conclut.|“Trato hecho”: the phrase that seals it.
    1 Sí, compro. Gracias la pulsera.|Oui, j’achète. Merci le bracelet.|Yes, I buy. Thanks the bracelet.|« Gracias por la pulsera ».|“Gracias por la pulsera”.
    0 Quiero solo la pulsera gratis.|Je veux juste le bracelet gratuit.|I just want the free bracelet.|Pas très élégant !|Not very elegant!
    F Que le traiga alegría a su casa. Maltiox, como decimos aquí.|Qu’il apporte de la joie dans votre maison. Maltiox, comme on dit ici.|May it bring joy to your home. Maltiox, as we say here.`);
})();
