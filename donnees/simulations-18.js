// Conversations 3D (3) : plage, salle de sport, gare. Format : voir simulations-16.js.
(function () {
  const N = window.sim3d;

  N('playa-bandera-3d', 'B1', '🇨🇷', '🚩', 'es-CR', 'Puerto Viejo', 'playa', 'Drapeau rouge|Red flag', 'Bandera roja',
    'La mer est agitée et tes amis veulent se baigner. Tu parles au sauveteur.|The sea is rough and your friends want to swim. You talk to the lifeguard.', 'Comprendre le danger et trouver un endroit sûr.|Understand the danger and find a safe spot.', 'Keylor|👨🏽|sauveteur|lifeguard', `
    V el socorrista|le sauveteur|lifeguard|🛟; la bandera roja|le drapeau rouge|red flag|🚩; la corriente|le courant|current|🌀; bañarse|se baigner|to go swimming|🏊; peligroso|dangereux|dangerous|⚠️; la marea|la marée|tide|🌙
    P ¡Oiga! Hoy no se puede entrar al agua.|Hé ! Aujourd’hui, on ne peut pas entrer dans l’eau.|Hey! You can’t go in the water today.
    2 ¿Por qué? ¿Es por la bandera roja?|Pourquoi ? C’est à cause du drapeau rouge ?|Why? Is it because of the red flag?|« Por » exprime bien la cause.|“Por” expresses the cause well.
    1 ¿Por qué la bandera es rojo?|Pourquoi le drapeau est rouge ?|Why is the flag red?|Accord : « la bandera es roja ».|Agreement: “la bandera es roja”.
    0 Entonces entro con zapatos.|Alors j’entre avec des chaussures.|Then I’ll go in with shoes on.|L’interdiction vaut pour tout le monde !|The ban applies to everyone!
    P Sí. Hay una corriente muy fuerte que arrastra a la gente.|Oui. Il y a un courant très fort qui emporte les gens.|Yes. There’s a very strong current that drags people out.
    2 No lo sabía. ¿Qué hay que hacer si te arrastra?|Je ne le savais pas. Que faut-il faire s’il t’emporte ?|I didn’t know. What should you do if it drags you?|« Hay que » : la règle générale. Excellente question.|“Hay que” gives the general rule. Excellent question.
    1 No sabía. ¿Qué yo hago en corriente?|Je ne savais pas. Quoi je fais en courant ?|I didn’t know. What I do in current?|« ¿Qué hago si me arrastra la corriente? ».|“¿Qué hago si me arrastra la corriente?”.
    0 Mi casa también tiene corriente eléctrica.|Ma maison aussi a du courant électrique.|My house has electric current too.|Ici, c’est le courant de la mer.|This is the sea current.
    P No luche contra ella: nade en paralelo a la playa y pida ayuda.|Ne luttez pas contre lui : nagez parallèlement à la plage et appelez à l’aide.|Don’t fight it: swim parallel to the beach and call for help.
    2 Es bueno saberlo. ¿Y dónde podemos bañarnos sin peligro?|C’est bon à savoir. Et où pouvons-nous nous baigner sans danger ?|Good to know. And where can we swim safely?|« Bañarnos » s’accorde avec « podemos ».|“Bañarnos” agrees with “podemos”.
    1 Bien. ¿Dónde podemos bañarse?|Bien. Où pouvons-nous se baigner ?|Good. Where can we swim?|Avec « podemos » : « bañarnos ».|With “podemos”: “bañarnos”.
    0 Voy a luchar contra usted.|Je vais lutter contre vous.|I’m going to fight you.|Il veut te sauver la vie !|He wants to save your life!
    P Detrás de las rocas hay una poza tranquila, cuando baja la marea.|Derrière les rochers, il y a une piscine naturelle calme, quand la marée descend.|Behind the rocks there’s a calm rock pool, when the tide goes out.
    2 ¿Sabe a qué hora baja la marea?|Savez-vous à quelle heure la marée descend ?|Do you know what time the tide goes out?|Question indirecte bien construite.|A well-built indirect question.
    1 ¿Qué hora la marea?|Quelle heure la marée ?|What time the tide?|« ¿A qué hora baja la marea? ».|“¿A qué hora baja la marea?”.
    0 Yo no bajo de las rocas.|Je ne descends pas des rochers.|I’m not coming down from the rocks.|C’est la marée qui descend.|It’s the tide that goes down.
    P Como a las tres. Y no dejen a los niños solos.|Vers trois heures. Et ne laissez pas les enfants seuls.|Around three. And don’t leave children alone.
    2 Descuide, les aviso a mis amigos ahora mismo.|Soyez tranquille, je préviens mes amis tout de suite.|Don’t worry, I’ll tell my friends right now.|« Descuide » : rassurant et élégant.|“Descuide”: reassuring and elegant.
    1 Sí, digo mis amigos.|Oui, je dis mes amis.|Yes, I tell my friends.|« Se lo digo a mis amigos ».|“Se lo digo a mis amigos”.
    0 Los niños nos cuidan a nosotros.|Ce sont les enfants qui nous surveillent.|The children look after us.|Mieux vaut l’inverse !|Better the other way round!
    F ¡Pura vida! Gracias por hacer caso.|Pura vida ! Merci de m’écouter.|Pura vida! Thanks for listening.`);

  N('playa-helado-3d', 'A1', '🇨🇺', '🍦', 'es-CU', 'Trinidad', 'playa', 'Une glace face à la mer|Ice cream by the sea', 'Un helado frente al mar',
    'Une vendeuse passe avec sa glacière. Tu as chaud et soif.|A seller walks by with her cool box. You’re hot and thirsty.', 'Choisir un parfum, demander le prix et payer.|Choose a flavour, ask the price and pay.', 'Yanet|👩🏾|vendeuse de glaces|ice-cream seller', `
    V el helado|la glace|ice cream|🍦; el sabor|le parfum, le goût|flavour|👅; la fresa|la fraise|strawberry|🍓; el coco|la noix de coco|coconut|🥥; la sed|la soif|thirst|🥤; el cambio|la monnaie rendue|change|🪙
    P ¡Helados, helados fríos! ¿Quiere uno, mi amor?|Des glaces, des glaces bien froides ! Vous en voulez une, mon cœur ?|Ice cream, cold ice cream! Want one, my dear?
    2 Sí, por favor. ¿Qué sabores tiene?|Oui, s’il vous plaît. Quels parfums avez-vous ?|Yes, please. What flavours do you have?|« Sabores » : les parfums. « Mi amor » est amical à Cuba.|“Sabores” means flavours. “Mi amor” is just friendly in Cuba.
    1 Sí. ¿Qué helados son?|Oui. Quelles glaces sont ?|Yes. What ice creams are?|Demande : « ¿qué sabores tiene? ».|Ask: “¿qué sabores tiene?”.
    0 No soy tu amor.|Je ne suis pas ton amour.|I’m not your love.|À Cuba, c’est une façon gentille de parler.|In Cuba it’s just a friendly way of speaking.
    P Tengo de fresa, de coco y de mango.|J’ai fraise, noix de coco et mangue.|I have strawberry, coconut and mango.
    2 Uno de coco, por favor.|Une à la noix de coco, s’il vous plaît.|A coconut one, please.|« Uno de coco » : exactement ça.|“Uno de coco”: exactly.
    1 Coco helado uno.|Coco glace une.|Coconut ice cream one.|Ordre : « un helado de coco ».|Word order: “un helado de coco”.
    0 Un helado de pescado.|Une glace au poisson.|A fish ice cream.|Beurk ! Choisis fresa, coco ou mango.|Yuck! Choose fresa, coco or mango.
    P ¿Grande o pequeño?|Grande ou petite ?|Large or small?
    2 Grande, porque tengo mucho calor.|Grande, parce que j’ai très chaud.|Large, because I’m very hot.|« Tengo calor » pour toi, « hace calor » pour le temps.|“Tengo calor” for you, “hace calor” for the weather.
    1 Grande, porque soy caliente.|Grande, parce que je suis chaud.|Large, because I am hot.|Attention ! Dis « tengo calor ».|Careful! Say “tengo calor”.
    0 Pequeño, como un elefante.|Petite, comme un éléphant.|Small, like an elephant.|Les éléphants sont grands…|Elephants are large…
    P Aquí está. Son cien pesos.|La voici. C’est cent pesos.|Here it is. That’s a hundred pesos.
    2 Tome doscientos. ¿Tiene cambio?|Tenez, deux cents. Vous avez la monnaie ?|Here’s two hundred. Do you have change?|« ¿Tiene cambio? » : très utile au marché.|“¿Tiene cambio?” is very useful in markets.
    1 Yo tengo doscientos. ¿Cambio?|J’ai deux cents. Monnaie ?|I have two hundred. Change?|Compris. « Tome » pour donner.|Understood. “Tome” when handing over.
    0 Cien personas en la playa.|Cent personnes sur la plage.|A hundred people on the beach.|C’est le prix : cent pesos.|It’s the price: a hundred pesos.
    P Sí, cien de cambio. ¿Le gusta?|Oui, cent de monnaie. Ça vous plaît ?|Yes, a hundred change. Do you like it?
    2 ¡Me encanta! Está muy rico.|J’adore ! C’est très bon.|I love it! It’s delicious.|« Está rico » pour le goût, avec « estar ».|“Está rico” for taste, with “estar”.
    1 Sí, yo gusto mucho.|Oui, je plais beaucoup.|Yes, I please a lot.|« Me gusta mucho » !|“Me gusta mucho”!
    0 No, quiero mi cambio de ropa.|Non, je veux mes vêtements de rechange.|No, I want my change of clothes.|Ici, « cambio » = la monnaie.|Here “cambio” means money back.
    F ¡Qué bueno! Cómaselo rápido, que se derrite.|Tant mieux ! Mangez vite, elle fond.|Great! Eat it quickly, it’s melting.`);

  // ------------------------------------------------------- salle de sport
  N('gimnasio-inscripcion-3d', 'A1', '🇲🇽', '🏋️', 'es-MX', 'Monterrey', 'gimnasio', 'M’inscrire à la salle|Joining the gym', 'Quiero inscribirme',
    'Nouvelle année, nouvelles habitudes : tu visites la salle de sport du quartier.|New year, new habits: you visit the local gym.', 'Demander le prix et les horaires, puis t’inscrire.|Ask about prices and hours, then sign up.', 'Paco|👨🏽|entraîneur|trainer', `
    V el gimnasio|la salle de sport|gym|🏋️; el horario|l’horaire|opening hours|🕕; al mes|par mois|per month|📅; la pesa|l’haltère|dumbbell|🏋️; la ducha|la douche|shower|🚿; inscribirse|s’inscrire|to sign up|✍️
    P ¡Bienvenido! ¿Es tu primera vez aquí?|Bienvenue ! C’est ta première fois ici ?|Welcome! Is it your first time here?
    2 Sí. Quiero hacer ejercicio dos veces por semana.|Oui. Je veux faire du sport deux fois par semaine.|Yes. I want to work out twice a week.|« Dos veces por semana » : parfait.|“Dos veces por semana”: perfect.
    1 Sí. Quiero ejercicio dos semanas.|Oui. Je veux sport deux semaines.|Yes. I want exercise two weeks.|« Dos veces por semana » = deux fois par semaine.|“Dos veces por semana” means twice a week.
    0 No, es mi primera pizza.|Non, c’est ma première pizza.|No, it’s my first pizza.|La pizza, ce sera après le sport !|Pizza comes after the workout!
    P ¡Muy bien! Abrimos de seis a diez.|Très bien ! Nous ouvrons de six à vingt-deux heures.|Great! We’re open from six to ten.
    2 ¿También los domingos?|Aussi le dimanche ?|On Sundays too?|« Los domingos » : tous les dimanches.|“Los domingos” means every Sunday.
    1 ¿En domingo también?|En dimanche aussi ?|In Sunday too?|On dit « los domingos », sans « en ».|Say “los domingos”, without “en”.
    0 De seis a diez años.|De six à dix ans.|From six to ten years old.|Ce sont des heures, pas des années.|Those are hours, not years.
    P Sí, pero hasta las dos. ¿Quieres ver las máquinas?|Oui, mais jusqu’à deux heures. Tu veux voir les machines ?|Yes, but until two. Would you like to see the machines?
    2 Sí, y también las duchas.|Oui, et aussi les douches.|Yes, and the showers too.|Bonne idée de vérifier !|Good idea to check!
    1 Sí, y las duchos.|Oui, et les douches.|Yes, and the showers.|Féminin : « las duchas ».|Feminine: “las duchas”.
    0 Sí, me gusta la máquina de café.|Oui, j’aime la machine à café.|Yes, I like the coffee machine.|Il parle des machines de sport.|He means the exercise machines.
    P Claro. Cuesta quinientos pesos al mes.|Bien sûr. Ça coûte cinq cents pesos par mois.|Of course. It costs five hundred pesos a month.
    2 Está bien. ¿Cómo me inscribo?|C’est bon. Comment je m’inscris ?|That’s fine. How do I sign up?|« Inscribirse » bien conjugué.|“Inscribirse” well conjugated.
    1 Bien. Yo inscribir.|Bien. Moi inscrire.|Good. Me sign up.|« Me inscribo » ou « quiero inscribirme ».|“Me inscribo” or “quiero inscribirme”.
    0 Quinientos meses es mucho.|Cinq cents mois, c’est long.|Five hundred months is a lot.|Cinq cents pesos, un mois !|Five hundred pesos, one month!
    P Escribe tu nombre aquí. ¿Empezamos hoy?|Écris ton nom ici. On commence aujourd’hui ?|Write your name here. Shall we start today?
    2 Hoy no puedo. Mejor mañana.|Aujourd’hui, je ne peux pas. Plutôt demain.|I can’t today. Tomorrow is better.|« Mejor mañana » : simple et naturel.|“Mejor mañana”: simple and natural.
    1 No hoy. Yo mañana.|Pas aujourd’hui. Moi demain.|Not today. Me tomorrow.|« Hoy no puedo » est mieux.|“Hoy no puedo” is better.
    0 Mi nombre es hoy.|Mon nom est aujourd’hui.|My name is today.|Écris ton nom, puis choisis le jour.|Write your name, then choose the day.
    F ¡Perfecto! Trae agua y una toalla. ¡Hasta mañana!|Parfait ! Apporte de l’eau et une serviette. À demain !|Perfect! Bring water and a towel. See you tomorrow!`);

  N('gimnasio-ejercicio-3d', 'A2', '🇪🇸', '🤸', 'es-ES', 'Zaragoza', 'gimnasio', 'Suivre l’échauffement|Following the warm-up', 'El calentamiento',
    'Premier cours avec Bea. Elle donne beaucoup de consignes.|First class with Bea. She gives a lot of instructions.', 'Comprendre les consignes et dire ce qui te fait mal.|Understand the instructions and say what hurts.', 'Bea|👩🏻|coach sportive|fitness coach', `
    V el calentamiento|l’échauffement|warm-up|🔥; la rodilla|le genou|knee|🦵; el brazo|le bras|arm|💪; estirar|étirer|to stretch|🤸; respirar|respirer|to breathe|🌬️; las agujetas|les courbatures|sore muscles|😖
    P Vamos a calentar. ¿Tienes alguna lesión?|On va s’échauffer. Tu as une blessure ?|Let’s warm up. Do you have any injuries?
    2 Me duele un poco la rodilla derecha.|J’ai un peu mal au genou droit.|My right knee hurts a little.|« Me duele la rodilla » : la douleur est le sujet.|“Me duele la rodilla”: the painful part is the subject.
    1 Mi rodilla derecho duele.|Mon genou droit fait mal.|My right knee hurts.|« Me duele la rodilla derecha » (féminin).|“Me duele la rodilla derecha” (feminine).
    0 Sí, una lección de español.|Oui, une leçon d’espagnol.|Yes, a Spanish lesson.|« Lesión » = blessure ; « lección » = leçon.|“Lesión” is injury; “lección” is lesson.
    P Vale, no la fuerces. Levanta los brazos y respira.|D’accord, ne force pas dessus. Lève les bras et respire.|OK, don’t strain it. Raise your arms and breathe.
    2 ¿Cuánto tiempo tengo que aguantar?|Combien de temps dois-je tenir ?|How long do I have to hold it?|« Aguantar » : tenir bon. Bravo !|“Aguantar” means to hold on. Well done!
    1 ¿Cuánto es el tiempo?|Combien est le temps ?|How much is the time?|« ¿Cuánto tiempo? » suffit.|“¿Cuánto tiempo?” is enough.
    0 No puedo respirar los brazos.|Je ne peux pas respirer les bras.|I can’t breathe my arms.|Lève les bras, puis respire !|Raise your arms, then breathe!
    P Veinte segundos. Ahora dobla las piernas despacio.|Vingt secondes. Maintenant, plie les jambes doucement.|Twenty seconds. Now bend your legs slowly.
    2 ¿Lo estoy haciendo bien?|Est-ce que je le fais bien ?|Am I doing it right?|« Estar » + gérondif, avec le pronom devant.|“Estar” + gerund, with the pronoun in front.
    1 ¿Yo hago bueno?|Moi je fais bon ?|I do good?|« ¿Lo hago bien? » : avec « bien ».|“¿Lo hago bien?”: use “bien”.
    0 Mis piernas hablan despacio.|Mes jambes parlent lentement.|My legs speak slowly.|« Dobla » = plie.|“Dobla” means bend.
    P ¡Muy bien! Mantén la espalda recta.|Très bien ! Garde le dos droit.|Very good! Keep your back straight.
    2 Estoy cansado. ¿Podemos hacer una pausa?|Je suis fatigué. On peut faire une pause ?|I’m tired. Can we take a break?|Poli et clair. Au féminin : « cansada ».|Polite and clear. Feminine: “cansada”.
    1 Soy cansado. Pausa.|Je suis fatigant. Pause.|I am tiring. Break.|État passager : « estoy cansado ».|Temporary state: “estoy cansado”.
    0 La recta final es una calle.|La dernière ligne droite est une rue.|The home straight is a street.|« Recta » veut dire droite, ici.|“Recta” means straight here.
    P Claro, bebe agua. Mañana vas a tener agujetas.|Bien sûr, bois de l’eau. Demain, tu auras des courbatures.|Of course, drink some water. You’ll be sore tomorrow.
    2 ¿Qué puedo hacer para evitarlas?|Que puis-je faire pour les éviter ?|What can I do to avoid them?|« Para » + infinitif + pronom : très bien.|“Para” + infinitive + pronoun: very good.
    1 No quiero agujetas. ¿Qué hago?|Je ne veux pas de courbatures. Je fais quoi ?|I don’t want sore muscles. What do I do?|Correct ! « Evitar » enrichit la phrase.|Correct! “Evitar” makes it richer.
    0 No tengo agujas en casa.|Je n’ai pas d’aiguilles chez moi.|I don’t have needles at home.|« Agujetas » = courbatures, pas aiguilles !|“Agujetas” means sore muscles, not needles!
    F Estirar bien y dormir. ¡Buen trabajo!|Bien t’étirer et dormir. Bon travail !|Stretch well and sleep. Good job!`);

  N('gimnasio-baja-3d', 'B1', '🇪🇸', '📄', 'es-ES', 'Bilbao', 'gimnasio', 'Résilier mon abonnement|Cancelling my membership', 'Darse de baja',
    'Tu déménages. La salle veut te garder à tout prix.|You’re moving away. The gym wants to keep you at all costs.', 'Résilier poliment, sans te laisser convaincre.|Cancel politely without being talked out of it.', 'Iker|🧔🏻|responsable de la salle|gym manager', `
    V darse de baja|se désinscrire, résilier|to cancel membership|🚪; la cuota|la cotisation|fee|💶; el contrato|le contrat|contract|📄; mudarse|déménager|to move house|📦; con antelación|à l’avance|in advance|📆; el justificante|le justificatif|proof, receipt|🧾
    P Hola, ¿qué tal van los entrenamientos?|Bonjour, comment vont les entraînements ?|Hello, how’s the training going?
    2 Muy bien, pero vengo a darme de baja.|Très bien, mais je viens résilier mon abonnement.|Very well, but I’ve come to cancel my membership.|« Darse de baja » : l’expression exacte.|“Darse de baja”: the exact expression.
    1 Bien, pero quiero terminar gimnasio.|Bien, mais je veux finir gymnase.|Good, but I want to finish gym.|Compris. L’expression est « darme de baja ».|Understood. The expression is “darme de baja”.
    0 Bien, soy muy bajo.|Bien, je suis très petit.|Good, I’m very short.|« Baja » ici = résiliation.|“Baja” here means cancellation.
    P ¡Qué pena! ¿No estás contento con nosotros?|Quel dommage ! Tu n’es pas content de nous ?|What a shame! Aren’t you happy with us?
    2 Sí, mucho, pero me mudo a otra ciudad.|Si, beaucoup, mais je déménage dans une autre ville.|I am, very, but I’m moving to another city.|Raison claire, rien à négocier.|A clear reason, nothing to negotiate.
    1 Sí, pero cambio de casa ciudad.|Si, mais je change de maison ville.|Yes, but I change house city.|« Me mudo a otra ciudad ».|“Me mudo a otra ciudad”.
    0 La pena es una película.|La peine est un film.|Pain is a film.|« ¡Qué pena! » = quel dommage !|“¡Qué pena!” means what a shame!
    P Si te quedas seis meses, te bajo la cuota a la mitad.|Si tu restes six mois, je te baisse la cotisation de moitié.|If you stay six months, I’ll halve your fee.
    2 Te lo agradezco, pero ya no voy a vivir aquí.|Je t’en remercie, mais je ne vivrai plus ici.|I appreciate it, but I won’t be living here any more.|Refus ferme et aimable : bravo.|A firm, friendly refusal: well done.
    1 No, gracias, no vivo más.|Non merci, je ne vis plus.|No thanks, I live no more.|Attention, on croirait que tu meurs ! « Ya no vivo aquí ».|Careful, it sounds like you’re dying! “Ya no vivo aquí”.
    0 Vale, seis meses en la mitad de la calle.|D’accord, six mois au milieu de la rue.|OK, six months in the middle of the street.|« La mitad » = la moitié du prix.|“La mitad” means half the price.
    P Entiendo. El contrato pide avisar con quince días de antelación.|Je comprends. Le contrat demande de prévenir quinze jours à l’avance.|I see. The contract requires fifteen days’ notice.
    2 Lo sé, por eso vengo hoy. ¿Me cobraréis el mes que viene?|Je sais, c’est pour ça que je viens aujourd’hui. Vous me ferez payer le mois prochain ?|I know, that’s why I’ve come today. Will you charge me next month?|« Por eso » et le futur : très solide.|“Por eso” and the future: very solid.
    1 Sí, yo sé. ¿Pago próximo mes?|Oui, je sais. Je paie prochain mois ?|Yes, I know. I pay next month?|Il manque l’article : « el próximo mes ».|The article is missing: “el próximo mes”.
    0 Mi contrato tiene quince años.|Mon contrat a quinze ans.|My contract is fifteen years old.|Il s’agit de quinze jours de préavis.|It’s fifteen days’ notice.
    P No, este es el último. Firma aquí, por favor.|Non, c’est le dernier. Signe ici, s’il te plaît.|No, this is the last one. Sign here, please.
    2 ¿Me puedes dar un justificante de la baja?|Tu peux me donner un justificatif de résiliation ?|Can you give me proof of the cancellation?|Réflexe malin : garde toujours une preuve.|Smart move: always keep proof.
    1 Quiero papel de baja.|Je veux papier de résiliation.|I want paper of cancellation.|« ¿Me das un justificante? » sonne mieux.|“¿Me das un justificante?” sounds better.
    0 Firmo con una pesa.|Je signe avec un haltère.|I’ll sign with a dumbbell.|Un stylo suffira !|A pen will do!
    F Claro, te lo mando por correo. ¡Mucha suerte en tu nueva ciudad!|Bien sûr, je te l’envoie par courriel. Bonne chance dans ta nouvelle ville !|Of course, I’ll email it to you. Good luck in your new city!`);

  // ------------------------------------------------------- gare
  N('estacion-billete-3d', 'A1', '🇪🇸', '🎫', 'es-ES', 'Córdoba', 'estacion', 'Un billet pour Séville|A ticket to Seville', 'Un billete para Sevilla',
    'Tu es sur le quai et tu veux prendre le prochain train.|You’re on the platform and want to catch the next train.', 'Demander l’heure, la voie et acheter un billet.|Ask the time and platform and buy a ticket.', 'Manuel|👨🏻|employé de gare|station employee', `
    V el billete|le billet|ticket|🎫; la vía|la voie|track, platform|🛤️; ida y vuelta|aller-retour|return (ticket)|🔁; salir|partir, sortir|to leave|🚆; el andén|le quai|platform|🚉; la ventanilla|la fenêtre, le guichet|window|🪟
    P Buenos días. ¿Adónde va?|Bonjour. Où allez-vous ?|Good morning. Where are you going?
    2 Voy a Sevilla. ¿A qué hora sale el tren?|Je vais à Séville. À quelle heure part le train ?|I’m going to Seville. What time does the train leave?|« Voy a » + ville : parfait.|“Voy a” + city: perfect.
    1 Voy en Sevilla. ¿Qué hora tren?|Je vais en Séville. Quelle heure train ?|I go in Seville. What time train?|Destination : « voy a Sevilla ».|Destination: “voy a Sevilla”.
    0 Vengo del baño.|Je viens des toilettes.|I’ve come from the toilet.|« ¿Adónde va? » = où allez-vous ?|“¿Adónde va?” means where are you going?
    P A las diez y media. ¿Tiene billete?|À dix heures et demie. Vous avez un billet ?|At half past ten. Do you have a ticket?
    2 Todavía no. Quiero uno de ida y vuelta.|Pas encore. J’en voudrais un aller-retour.|Not yet. I’d like a return.|« Ida y vuelta » : aller-retour.|“Ida y vuelta” is a return ticket.
    1 No. Quiero ir y venir.|Non. Je veux aller et venir.|No. I want to go and come.|L’expression est « ida y vuelta ».|The expression is “ida y vuelta”.
    0 Sí, tengo un billete de cine.|Oui, j’ai un billet de cinéma.|Yes, I have a cinema ticket.|Il te faut un billet de train !|You need a train ticket!
    P Son treinta euros. ¿Ventanilla o pasillo?|Ça fait trente euros. Fenêtre ou couloir ?|That’s thirty euros. Window or aisle?
    2 Ventanilla, por favor.|Fenêtre, s’il vous plaît.|Window, please.|Simple et parfait.|Simple and perfect.
    1 La ventana.|La fenêtre.|The window.|Dans un train, on dit « ventanilla ».|On a train, it’s “ventanilla”.
    0 En el techo.|Sur le toit.|On the roof.|Un peu dangereux !|A bit dangerous!
    P Aquí tiene. El tren sale de la vía cuatro.|Voilà. Le train part de la voie quatre.|Here you are. The train leaves from platform four.
    2 ¿Dónde está la vía cuatro?|Où est la voie quatre ?|Where is platform four?|« ¿Dónde está…? » : la question reine.|“¿Dónde está…?”: the key question.
    1 ¿Dónde es la vía cuatro?|Où est la voie quatre ?|Where is platform four?|Pour un lieu : « ¿dónde está? ».|For a location: “¿dónde está?”.
    0 Tengo cuatro vías en casa.|J’ai quatre voies chez moi.|I have four platforms at home.|Quelle maison ! Demande où elle se trouve.|Some house! Ask where it is.
    P Aquí mismo. El tren llega en cinco minutos.|Juste ici. Le train arrive dans cinq minutes.|Right here. The train arrives in five minutes.
    2 ¡Qué bien! Muchas gracias.|Super ! Merci beaucoup.|Great! Thank you very much.|Poli et enthousiaste.|Polite and enthusiastic.
    1 Bien cinco. Gracias.|Bien cinq. Merci.|Good five. Thanks.|« ¡Qué bien! » suffit.|“¡Qué bien!” is enough.
    0 Adiós, me voy a pie.|Au revoir, je pars à pied.|Bye, I’m going on foot.|Et ton billet ?|What about your ticket?
    F ¡Buen viaje! Y cuidado con el andén.|Bon voyage ! Et attention au quai.|Have a good trip! And mind the platform.`);

  N('estacion-retraso-3d', 'A2', '🇦🇷', '⏰', 'es-AR', 'Rosario', 'estacion', 'Le train est en retard|The train is late', 'El tren viene con demora',
    'Tu as une correspondance dans une heure et le train n’arrive pas.|You have a connection in an hour and the train isn’t here.', 'Demander des nouvelles et trouver une autre solution.|Ask for news and find another solution.', 'Graciela|👩🏻|agente de gare|station agent', `
    V la demora|le retard (Amérique)|delay (Latin America)|⏰; la conexión|la correspondance|connection|🔀; el pasaje|le billet (Amérique)|ticket (Latin America)|🎫; el micro|l’autocar (Argentine)|coach (Argentina)|🚌; perder el tren|rater le train|to miss the train|🏃; devolver|rembourser, rendre|to refund, to return|💸
    P Atención: el tren a Buenos Aires viene con demora.|Attention : le train pour Buenos Aires a du retard.|Attention: the train to Buenos Aires is delayed.
    2 Disculpe, ¿cuánta demora tiene?|Excusez-moi, combien de retard a-t-il ?|Excuse me, how late is it?|« Cuánta » s’accorde avec « demora ».|“Cuánta” agrees with “demora”.
    1 Perdón, ¿cuánto demora?|Pardon, combien de retard ?|Sorry, how much delay?|Accord : « cuánta demora ».|Agreement: “cuánta demora”.
    0 Yo también soy de Buenos Aires.|Moi aussi, je suis de Buenos Aires.|I’m from Buenos Aires too.|Demande plutôt quand il arrive !|Better ask when it’s coming!
    P Unos cuarenta minutos, más o menos.|Environ quarante minutes, plus ou moins.|About forty minutes, more or less.
    2 ¡Uy! Voy a perder mi conexión a las seis.|Aïe ! Je vais rater ma correspondance de six heures.|Oh no! I’m going to miss my six o’clock connection.|« Perder » pour rater un train : exact.|“Perder” for missing a train: exactly.
    1 No tengo tiempo para conexión.|Je n’ai pas temps pour correspondance.|I don’t have time for connection.|« Voy a perder la conexión ».|“Voy a perder la conexión”.
    0 Cuarenta trenes son muchos.|Quarante trains, c’est beaucoup.|Forty trains is a lot.|Quarante minutes de retard !|Forty minutes late!
    P A ver… Hay un micro que sale en diez minutos.|Voyons… Il y a un autocar qui part dans dix minutes.|Let’s see… There’s a coach leaving in ten minutes.
    2 ¿Llega antes que el tren?|Il arrive avant le train ?|Does it get there before the train?|« Antes que » pour comparer : bien.|“Antes que” to compare: good.
    1 ¿El micro es más rápido del tren?|L’autocar est plus rapide du train ?|Is the coach faster of the train?|« Más rápido que el tren ».|“Más rápido que el tren”.
    0 No, no sé cantar con micro.|Non, je ne sais pas chanter au micro.|No, I can’t sing with a mic.|En Argentine, « micro » = autocar !|In Argentina, “micro” is a coach!
    P Sí, llega a las cinco y media. ¿Le cambio el pasaje?|Oui, il arrive à cinq heures et demie. Je vous change le billet ?|Yes, it gets in at half past five. Shall I change your ticket?
    2 Sí, por favor. ¿Tengo que pagar la diferencia?|Oui, s’il vous plaît. Je dois payer la différence ?|Yes, please. Do I have to pay the difference?|« Tener que » : parfait.|“Tener que”: perfect.
    1 Sí. ¿Pago más dinero yo?|Oui. Je paie plus d’argent moi ?|Yes. I pay more money?|Correct. « ¿Hay que pagar la diferencia? » est plus net.|Correct. “¿Hay que pagar la diferencia?” is neater.
    0 No cambio de opinión.|Je ne change pas d’avis.|I’m not changing my mind.|Elle parle du billet.|She means the ticket.
    P No, al contrario: le devolvemos una parte.|Non, au contraire : nous vous remboursons une partie.|No, quite the opposite: we’ll refund part of it.
    2 ¡Qué buena noticia! ¿De dónde sale el micro?|Quelle bonne nouvelle ! D’où part l’autocar ?|What good news! Where does the coach leave from?|La question suivante, au bon moment.|The next question, at the right time.
    1 Bueno. ¿Dónde está micro?|Bon. Où est autocar ?|Good. Where is coach?|Ajoute l’article : « el micro ».|Add the article: “el micro”.
    0 Le devuelvo el tren.|Je vous rends le train.|I’ll give you the train back.|Garde-le, il n’est même pas là !|Keep it, it’s not even here!
    F De la puerta tres, afuera. ¡Apúrese, que lo alcanza!|De la porte trois, dehors. Dépêchez-vous, vous l’aurez !|From gate three, outside. Hurry, you’ll make it!`);

  N('estacion-mochila-3d', 'B1', '🇪🇸', '🎒', 'es-ES', 'Vigo', 'estacion', 'Mon sac est resté dans le train|My bag is still on the train', 'Me he dejado la mochila en el tren',
    'Le train vient de repartir… avec ton sac à dos dedans.|The train has just left… with your backpack on it.', 'Décrire l’objet et organiser sa récupération.|Describe the item and arrange to get it back.', 'Uxía|👩🏼‍🦰|cheffe de gare|station manager', `
    V la mochila|le sac à dos|backpack|🎒; el vagón|la voiture (de train)|carriage|🚃; el asiento|le siège, la place|seat|💺; el bolsillo|la poche|pocket|👖; la cremallera|la fermeture éclair|zip|🤐; recuperar|récupérer|to get back|🤲
    P Le veo preocupado. ¿Ha pasado algo?|Vous avez l’air inquiet. Il s’est passé quelque chose ?|You look worried. Has something happened?
    2 Sí, me he dejado la mochila en el tren que acaba de salir.|Oui, j’ai laissé mon sac à dos dans le train qui vient de partir.|Yes, I’ve left my backpack on the train that has just left.|« Acaba de salir » : excellent.|“Acaba de salir”: excellent.
    1 Sí, mi mochila va en el tren sin mí.|Oui, mon sac va dans le train sans moi.|Yes, my backpack is travelling without me.|Drôle et clair ! « Me la he dejado en el tren ».|Funny and clear! “Me la he dejado en el tren”.
    0 Sí, el tren se ha dejado a mí.|Oui, le train s’est laissé à moi.|Yes, the train left itself to me.|Phrase à revoir : « me he dejado… ».|Rework it: “me he dejado…”.
    P Tranquilo. ¿En qué vagón iba?|Du calme. Dans quelle voiture étiez-vous ?|Don’t worry. Which carriage were you in?
    2 En el vagón cinco, asiento doce, junto a la ventanilla.|Dans la voiture cinq, place douze, côté fenêtre.|Carriage five, seat twelve, by the window.|Précis : c’est ce qu’il faut.|Precise: just what’s needed.
    1 Vagón cinco, creo que doce.|Voiture cinq, je crois que douze.|Carriage five, I think that twelve.|« Creo que el doce » ou « asiento doce, creo ».|“Creo que el doce” or “asiento doce, creo”.
    0 Iba muy deprisa.|J’allais très vite.|I was going very fast.|Elle demande le numéro de voiture.|She’s asking for the carriage number.
    P ¿Cómo es la mochila?|Comment est le sac ?|What’s the backpack like?
    2 Es azul marino, con una cremallera roja y un bolsillo delante.|Il est bleu marine, avec une fermeture rouge et une poche devant.|It’s navy blue, with a red zip and a pocket at the front.|Belle description, bien ordonnée.|A lovely, well-ordered description.
    1 Es azul y tiene rojo.|Il est bleu et a rouge.|It’s blue and has red.|Dis ce qui est rouge : « la cremallera ».|Say what is red: “la cremallera”.
    0 Es muy simpática.|Il est très sympathique.|It’s very friendly.|« ¿Cómo es? » : décris l’objet.|“¿Cómo es?”: describe the object.
    P ¿Lleva algo de valor dentro?|Y a-t-il quelque chose de valeur dedans ?|Is there anything valuable inside?
    2 El portátil y, lo peor, el pasaporte.|L’ordinateur portable et, le pire, le passeport.|My laptop and, worst of all, my passport.|« Lo peor » : le pire. Très naturel.|“Lo peor”: the worst thing. Very natural.
    1 Sí, computadora y pasaporte mío.|Oui, ordinateur et passeport mien.|Yes, computer and my passport.|« Mi pasaporte ». En Espagne : « el portátil ».|“Mi pasaporte”. In Spain: “el portátil”.
    0 Sí, soy muy valiente.|Oui, je suis très courageux.|Yes, I’m very brave.|« De valor » = de valeur, ici.|“De valor” means valuable here.
    P He avisado al revisor: ¡la tiene él! La bajará en Pontevedra.|J’ai prévenu le contrôleur : c’est lui qui l’a ! Il le déposera à Pontevedra.|I’ve told the conductor: he has it! He’ll drop it off at Pontevedra.
    2 ¡Qué alivio! ¿Cómo puedo ir a recogerla?|Quel soulagement ! Comment puis-je aller le chercher ?|What a relief! How can I go and pick it up?|« ¡Qué alivio! » : l’émotion juste.|“¡Qué alivio!”: just the right emotion.
    1 ¡Bien! ¿Yo voy a Pontevedra cómo?|Bien ! Je vais à Pontevedra comment ?|Good! I go to Pontevedra how?|Le mot interrogatif d’abord : « ¿cómo voy…? ».|Question word first: “¿cómo voy…?”.
    0 Que se la quede el revisor.|Que le contrôleur la garde.|Let the conductor keep it.|Avec ton passeport ?!|With your passport?!
    F Hay un tren en veinte minutos, y no le cobro el billete.|Il y a un train dans vingt minutes, et je ne vous fais pas payer le billet.|There’s a train in twenty minutes, and I won’t charge you for the ticket.`);

  N('estacion-despedida-3d', 'B1', '🇲🇽', '👋', 'es-MX', 'Guadalajara', 'estacion', 'Rencontre sur un banc|Meeting on a bench', 'Una charla en el andén',
    'Une vieille dame attend le même train que toi et engage la conversation.|An elderly lady is waiting for the same train and starts a conversation.', 'Bavarder, raconter ton voyage et proposer ton aide.|Chat, talk about your trip and offer help.', 'Doña Chela|👵🏽|voyageuse|traveller', `
    V el viaje|le voyage|trip|🧳; la nieta|la petite-fille|granddaughter|👧; extrañar|manquer, regretter (Amérique)|to miss (someone)|💭; el equipaje|les bagages|luggage|🧳; echar una mano|donner un coup de main|to lend a hand|🤝; el paisaje|le paysage|landscape|🏞️
    P ¿Está ocupado este asiento, joven?|Cette place est-elle prise, mon petit ?|Is this seat taken, dear?
    2 No, siéntese, por favor.|Non, asseyez-vous, je vous en prie.|No, please sit down.|« Siéntese » : impératif poli, impeccable.|“Siéntese”: polite imperative, flawless.
    1 No, siéntate.|Non, assieds-toi.|No, sit down.|Avec une dame âgée : « siéntese ».|With an elderly lady: “siéntese”.
    0 Estoy ocupado, llame más tarde.|Je suis occupé, rappelez plus tard.|I’m busy, call later.|Elle parle du siège !|She means the seat!
    P Gracias. Voy a conocer a mi primera nieta. ¿Y usted?|Merci. Je vais faire la connaissance de ma première petite-fille. Et vous ?|Thank you. I’m going to meet my first granddaughter. And you?
    2 ¡Felicidades! Yo estoy recorriendo México desde hace un mes.|Félicitations ! Moi, je parcours le Mexique depuis un mois.|Congratulations! I’ve been travelling around Mexico for a month.|« Desde hace un mes » avec le présent : exact.|“Desde hace un mes” with the present: spot on.
    1 ¡Felicidades! Yo viajo en México un mes.|Félicitations ! Je voyage au Mexique un mois.|Congratulations! I travel in Mexico one month.|Pour une durée en cours : « desde hace un mes ».|For an ongoing period: “desde hace un mes”.
    0 Yo no conozco a su nieta.|Je ne connais pas votre petite-fille.|I don’t know your granddaughter.|Félicite-la, puis parle de toi.|Congratulate her, then talk about yourself.
    P ¡Qué valiente! ¿Y no extraña a su familia?|Quel courage ! Et votre famille ne vous manque pas ?|How brave! Don’t you miss your family?
    2 A veces sí, pero los llamo todos los domingos.|Parfois oui, mais je les appelle tous les dimanches.|Sometimes, but I call them every Sunday.|Nuancé et touchant.|Nuanced and touching.
    1 Sí, extraño de mi familia.|Oui, je manque de ma famille.|Yes, I miss of my family.|« Extraño a mi familia ».|“Extraño a mi familia”.
    0 Mi familia es muy extraña.|Ma famille est très bizarre.|My family is very strange.|« Extrañar » = ressentir le manque.|“Extrañar” means to miss someone.
    P Hace bien. Lo que más me ha gustado de viajar es la gente.|Vous avez raison. Ce que j’ai le plus aimé dans les voyages, ce sont les gens.|Good for you. What I’ve liked most about travelling is the people.
    2 A mí también. Y los paisajes desde la ventanilla.|Moi aussi. Et les paysages par la fenêtre.|Me too. And the views from the window.|« A mí también » répond à « me ha gustado ».|“A mí también” answers “me ha gustado”.
    1 Yo también. Y paisajes.|Moi aussi. Et paysages.|Me too. And landscapes.|Après « me gusta » : « a mí también ».|After “me gusta”: “a mí también”.
    0 A mí me gusta el queso.|Moi, j’aime le fromage.|I like cheese.|Le fromage, d’accord, mais on parle de voyages.|Cheese, fine, but we’re talking about travel.
    P Ya viene el tren. ¡Ay, cómo pesa esta maleta!|Voilà le train. Oh, que cette valise est lourde !|Here comes the train. Oh, this suitcase is so heavy!
    2 Déjeme que le eche una mano con el equipaje.|Laissez-moi vous donner un coup de main avec les bagages.|Let me give you a hand with your luggage.|Expression et subjonctif : magnifique.|An idiom and the subjunctive: magnificent.
    1 Yo ayudo con su maleta.|J’aide avec votre valise.|I help with your suitcase.|Très gentil ! « Le ayudo con la maleta ».|Very kind! “Le ayudo con la maleta”.
    0 Pese la maleta en la farmacia.|Pesez la valise à la pharmacie.|Weigh the suitcase at the chemist’s.|Elle a besoin d’aide !|She needs help!
    F ¡Dios se lo pague! Siéntese conmigo y le enseño las fotos de la bebé.|Que Dieu vous le rende ! Asseyez-vous avec moi, je vous montrerai les photos du bébé.|Bless you! Sit with me and I’ll show you photos of the baby.`);
})();
