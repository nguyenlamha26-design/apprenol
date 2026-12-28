// =====================================================================
//  Conversations écrites pour la 3D (jouables aussi en mode classique).
//  N(id, niveau, drapeau, emoji, voix, ville, lieu 3D, titre, titre es, contexte, objectif, personnage, `répliques`)
//    P réplique du personnage|fr|en      F réplique de fin|fr|en
//    V mots à étudier avant la scène : es|fr|en|emoji; …
//    2 / 1 / 0 réponse notée|fr|en|retour fr|retour en
// =====================================================================
(function () {
  const T = (s) => { const [fr, en] = s.split('|'); return { fr, en }; };
  const N = (id, niveau, drapeau, decor, voix, lieu, lieu3d, titre, es, contexte, objectif, pnj, texte) => {
    const [nom, emoji, rfr, ren] = pnj.split('|'), etapes = []; let fin = null, mots;
    texte.trim().split('\n').forEach((l) => {
      const k = l.trim()[0], [e, fr, en, a, b] = l.trim().slice(2).split('|'), o = { es: e, fr, en };
      if (k === 'V') { mots = l.trim().slice(2).split(';').map((x) => { const [m, f, n, em] = x.trim().split('|'); return { es: m, fr: f, en: n, em }; }); return; }
      if (k === 'P') etapes.push({ pnj: o, options: [] }); else if (k === 'F') fin = o;
      else etapes[etapes.length - 1].options.push(Object.assign(o, { note: +k, retour: { fr: a, en: b } }));
    });
    window.SIMULATIONS.push({ id, niveau, drapeau, decor, voix, lieu, lieu3d, titre: T(titre), es, contexte: T(contexte), objectif: T(objectif), pnj: { nom, emoji, role: { fr: rfr, en: ren } }, etapes, fin, mots });
  };

  window.sim3d = N;

  // ------------------------------------------------------- boulangerie
  N('panaderia-madrid-3d', 'A1', '🇪🇸', '🥖', 'es-ES', 'Madrid', 'panaderia', 'Une baguette, s’il vous plaît|A baguette, please', 'En la panadería',
    'Il est huit heures. La boulangerie sent le pain chaud et c’est ton tour.|It’s eight o’clock. The bakery smells of warm bread and it’s your turn.', 'Saluer, acheter du pain et un croissant, puis payer.|Say hello, buy bread and a croissant, then pay.', 'Marta|👩‍🍳|boulangère|baker', `
    P ¡Buenos días! ¿Qué le pongo?|Bonjour ! Qu’est-ce que je vous sers ?|Good morning! What can I get you?
    2 Buenos días. Quiero una barra de pan, por favor.|Bonjour. Je voudrais une baguette, s’il vous plaît.|Good morning. I’d like a baguette, please.|Parfait. « Una barra de pan » est la baguette espagnole.|Perfect. “Una barra de pan” is a Spanish baguette.
    1 Hola. Pan.|Salut. Du pain.|Hi. Bread.|On te comprend, mais ajoute « por favor » et dis quel pain.|Understood, but add “por favor” and say which bread.
    0 Buenas noches. Soy una barra de pan.|Bonsoir. Je suis une baguette.|Good evening. I am a baguette.|Il est huit heures du matin, et « soy » veut dire « je suis » !|It’s eight in the morning, and “soy” means “I am”!
    P ¿La quiere normal o integral?|Vous la voulez classique ou complète ?|Would you like it white or wholemeal?
    2 Integral, por favor.|Complète, s’il vous plaît.|Wholemeal, please.|Court et poli : très naturel au comptoir.|Short and polite: very natural at the counter.
    1 Yo quiero el integral pan.|Je veux le complet pain.|I want the wholemeal bread.|En espagnol, l’adjectif suit le nom : « el pan integral ».|In Spanish the adjective follows the noun: “el pan integral”.
    0 Sí, me gusta el tren.|Oui, j’aime le train.|Yes, I like the train.|Elle te propose deux sortes de pain : normal ou integral.|She’s offering two kinds of bread: normal or integral.
    P Muy bien. ¿Algo más?|Très bien. Autre chose ?|Very good. Anything else?
    2 Sí, también dos cruasanes.|Oui, deux croissants aussi.|Yes, two croissants as well.|Très bien : « también » ajoute un article à ta commande.|Great: “también” adds an item to your order.
    1 Sí, dos cruasán.|Oui, deux croissant.|Yes, two croissant.|Au pluriel, on dit « dos cruasanes ».|In the plural: “dos cruasanes”.
    0 Sí, adiós.|Oui, au revoir.|Yes, goodbye.|Tu dis oui, puis tu pars ! Demande quelque chose, ou réponds « no, nada más ».|You say yes and then leave! Ask for something, or say “no, nada más”.
    P Aquí tiene. Son tres euros con cincuenta.|Voilà. Ça fait trois euros cinquante.|Here you are. That’s three euros fifty.
    2 ¿Puedo pagar con tarjeta?|Je peux payer par carte ?|Can I pay by card?|Bonne question : « ¿puedo…? » sert partout.|Good question: “¿puedo…?” is useful everywhere.
    1 Tarjeta, ¿sí?|Carte, oui ?|Card, yes?|Compréhensible. Phrase complète : « ¿Puedo pagar con tarjeta? ».|Understandable. Full sentence: “¿Puedo pagar con tarjeta?”.
    0 Tengo tres años.|J’ai trois ans.|I’m three years old.|« Años », c’est l’âge. Ici, il faut payer.|“Años” is for age. Here you need to pay.
    P Claro que sí. ¿Quiere una bolsa?|Bien sûr. Vous voulez un sac ?|Of course. Would you like a bag?
    2 No, gracias. Tengo una.|Non, merci. J’en ai un.|No, thank you. I have one.|Parfait : « una » remplace « una bolsa ».|Perfect: “una” replaces “una bolsa”.
    1 No bolsa.|Pas sac.|No bag.|Dis plutôt « no, gracias ».|Better: “no, gracias”.
    0 Sí, soy una bolsa.|Oui, je suis un sac.|Yes, I am a bag.|« Quiero una bolsa » = je veux un sac.|“Quiero una bolsa” = I want a bag.
    F ¡Gracias! Cuidado, el pan está caliente. ¡Hasta mañana!|Merci ! Attention, le pain est chaud. À demain !|Thank you! Careful, the bread is hot. See you tomorrow!`);

  N('panaderia-puebla-3d', 'A2', '🇲🇽', '🧁', 'es-MX', 'Puebla', 'panaderia', 'Plus de pain !|Out of bread!', 'Ya no hay pan',
    'Tu arrives tard et les étagères sont presque vides. Le boulanger attend la prochaine fournée.|You arrive late and the shelves are almost empty. The baker is waiting for the next batch.', 'Demander quand le pain sera prêt et choisir autre chose en attendant.|Ask when the bread will be ready and pick something else meanwhile.', 'Ramiro|👨‍🍳|boulanger|baker', `
    P Buenas tardes. Lo siento, ya no queda pan.|Bonjour. Désolé, il ne reste plus de pain.|Good afternoon. Sorry, there’s no bread left.
    2 ¿A qué hora sale el próximo?|À quelle heure sort le prochain ?|What time does the next batch come out?|Très naturel : le pain « sale » du four.|Very natural: bread “sale” (comes out) of the oven.
    1 ¿Cuándo hay pan otra vez?|Quand il y a du pain encore une fois ?|When there is bread again?|On comprend. « ¿Cuándo va a haber más pan? » est plus juste.|Understandable. “¿Cuándo va a haber más pan?” is more accurate.
    0 Entonces quiero tres panes ahora.|Alors je veux trois pains maintenant.|Then I want three loaves now.|Il vient de dire qu’il n’en reste plus : « ya no queda ».|He has just said there’s none left: “ya no queda”.
    P En quince minutos. ¿Quiere esperar?|Dans quinze minutes. Vous voulez attendre ?|In fifteen minutes. Would you like to wait?
    2 Sí, espero aquí. No tengo prisa.|Oui, j’attends ici. Je ne suis pas pressé.|Yes, I’ll wait here. I’m in no hurry.|« Tener prisa » : une expression très utile.|“Tener prisa” is a very useful expression.
    1 Sí, yo esperar.|Oui, moi attendre.|Yes, I to wait.|Conjugue le verbe : « espero ».|Conjugate the verb: “espero”.
    0 No, el pan espera.|Non, le pain attend.|No, the bread waits.|C’est toi qui attends : « espero ».|You’re the one waiting: “espero”.
    P Mientras tanto, ¿le gustaría probar algo dulce?|En attendant, vous aimeriez goûter quelque chose de sucré ?|Meanwhile, would you like to try something sweet?
    2 Con gusto. ¿Qué me recomienda?|Avec plaisir. Que me conseillez-vous ?|With pleasure. What do you recommend?|« Con gusto » est très courant au Mexique.|“Con gusto” is very common in Mexico.
    1 Sí, dame un dulce.|Oui, donne-moi un bonbon.|Yes, give me a sweet.|Il te vouvoie : « deme », et « un pan dulce » pour une viennoiserie.|He’s being formal: “deme”, and “un pan dulce” for a pastry.
    0 No me gustaría probar el zapato.|Je n’aimerais pas goûter la chaussure.|I wouldn’t like to try the shoe.|Amusant, mais il te propose une pâtisserie !|Funny, but he’s offering you a pastry!
    P Estas conchas son las más famosas. ¿De vainilla o de chocolate?|Ces conchas sont les plus connues. À la vanille ou au chocolat ?|These conchas are the most famous. Vanilla or chocolate?
    2 Deme una de cada una, por favor.|Donnez-m’en une de chaque, s’il vous plaît.|Give me one of each, please.|Excellent : « una de cada una » évite de choisir !|Excellent: “una de cada una” saves you from choosing!
    1 Chocolate y vainilla los dos.|Chocolat et vanille les deux.|Chocolate and vanilla the two.|Compréhensible. Essaie « una de cada una ».|Understandable. Try “una de cada una”.
    0 Son las tres.|Il est trois heures.|It’s three o’clock.|Il te demande un parfum, pas l’heure.|He’s asking for a flavour, not the time.
    P ¡Mire, ya salió el pan! ¿Cuántos quiere?|Regardez, le pain est sorti ! Vous en voulez combien ?|Look, the bread’s out! How many would you like?
    2 Cuatro bolillos bien calientes, por favor.|Quatre petits pains bien chauds, s’il vous plaît.|Four nice hot rolls, please.|« Bolillo » : le petit pain blanc du Mexique. Bravo !|“Bolillo”: Mexico’s white bread roll. Well done!
    1 Quiero cuatro.|J’en veux quatre.|I want four.|Correct. « Cuatro, por favor » passe encore mieux.|Correct. “Cuatro, por favor” sounds nicer.
    0 Quiero mucho.|J’aime beaucoup.|I love a lot.|Il demande combien : donne un nombre.|He’s asking how many: give a number.
    F Aquí tiene. Y la concha de chocolate va por mi cuenta, por esperar.|Voilà. Et la concha au chocolat, c’est pour moi, pour l’attente.|Here you are. And the chocolate concha is on me, for waiting.`);

  N('panaderia-buenosaires-3d', 'B1', '🇦🇷', '🎂', 'es-AR', 'Buenos Aires', 'panaderia', 'Le gâteau raté|The cake mix-up', 'La torta equivocada',
    'Tu viens chercher le gâteau d’anniversaire de ta grand-mère. Le prénom écrit dessus n’est pas le bon.|You’ve come to pick up your grandmother’s birthday cake. The name on it is wrong.', 'Expliquer l’erreur et trouver une solution avant 18 h.|Explain the mistake and find a solution before 6 p.m.', 'Graciela|👩‍🍳|pâtissière|pastry chef', `
    P ¡Hola! Acá está tu torta. ¿Qué te parece?|Bonjour ! Voilà ton gâteau. Qu’est-ce que tu en penses ?|Hi! Here’s your cake. What do you think?
    2 Es preciosa, pero hay un problema con el nombre.|Il est superbe, mais il y a un problème avec le prénom.|It’s gorgeous, but there’s a problem with the name.|Très diplomate : un compliment, puis le problème.|Very diplomatic: a compliment, then the problem.
    1 El nombre está mal.|Le prénom est faux.|The name is wrong.|Clair, mais un peu sec. Commence par un mot aimable.|Clear but a bit blunt. Start with something kind.
    0 Me parece que llueve.|Il me semble qu’il pleut.|I think it’s raining.|« ¿Qué te parece? » demande ton avis sur le gâteau.|“¿Qué te parece?” asks for your opinion of the cake.
    P ¿En serio? A ver… dice «Feliz cumpleaños, Roberto».|Sérieusement ? Voyons… il est écrit « Joyeux anniversaire, Roberto ».|Really? Let’s see… it says “Happy birthday, Roberto”.
    2 Sí, y mi abuela se llama Rosa. Lo pedí la semana pasada.|Oui, et ma grand-mère s’appelle Rosa. Je l’ai commandé la semaine dernière.|Yes, and my grandmother’s called Rosa. I ordered it last week.|Bon usage du passé simple « pedí » avec « la semana pasada ».|Good use of the preterite “pedí” with “la semana pasada”.
    1 Mi abuela no es Roberto.|Ma grand-mère n’est pas Roberto.|My grandmother isn’t Roberto.|C’est drôle et clair ! Ajoute son prénom : « se llama Rosa ».|Funny and clear! Add her name: “se llama Rosa”.
    0 Roberto está muy rico.|Roberto est très bon.|Roberto is delicious.|« Rico » pour un plat, pas pour Roberto !|“Rico” is for food, not for Roberto!
    P ¡Ay, qué vergüenza! Seguro que mezclamos los pedidos.|Oh, quelle honte ! On a sûrement mélangé les commandes.|Oh, how embarrassing! We must have mixed up the orders.
    2 No pasa nada. ¿Sería posible cambiarlo hoy?|Ce n’est pas grave. Serait-il possible de le changer aujourd’hui ?|No worries. Would it be possible to change it today?|Le conditionnel « sería » rend la demande très polie.|The conditional “sería” makes the request very polite.
    1 Tiene que cambiarlo hoy.|Vous devez le changer aujourd’hui.|You have to change it today.|Correct mais autoritaire. « ¿Podría cambiarlo? » est plus doux.|Correct but bossy. “¿Podría cambiarlo?” is softer.
    0 Sí, estoy embarazada también.|Oui, je suis enceinte aussi.|Yes, I’m pregnant too.|Faux ami ! « Vergüenza » = honte ; « embarazada » = enceinte.|False friend! “Vergüenza” = embarrassment; “embarazada” = pregnant.
    P Claro. Puedo escribir «Rosa» encima, pero necesito una hora.|Bien sûr. Je peux écrire « Rosa » par-dessus, mais il me faut une heure.|Of course. I can write “Rosa” over it, but I need an hour.
    2 Perfecto, siempre que esté lista antes de las seis.|Parfait, pourvu qu’il soit prêt avant six heures.|Perfect, as long as it’s ready before six.|Bravo : « siempre que » + subjonctif = pourvu que.|Well done: “siempre que” + subjunctive = as long as.
    1 Bueno, pero la fiesta es a las seis.|Bon, mais la fête est à six heures.|OK, but the party is at six.|Tout à fait correct. Précise ce que tu veux : « antes de las seis ».|Perfectly correct. Say what you need: “antes de las seis”.
    0 Una hora es una persona.|Une heure est une personne.|An hour is a person.|Réponds sur le délai : est-ce que ça te va ?|Answer about the time: does it suit you?
    P Va a estar lista a las cinco. Y te hago un descuento, ¿te parece?|Il sera prêt à cinq heures. Et je te fais une remise, ça te va ?|It’ll be ready at five. And I’ll give you a discount, all right?
    2 Muchísimas gracias, no hacía falta. Vuelvo a las cinco.|Merci infiniment, ce n’était pas nécessaire. Je reviens à cinq heures.|Thank you so much, you didn’t need to. I’ll be back at five.|« No hacía falta » : une formule très élégante.|“No hacía falta” is a very gracious phrase.
    1 Sí, quiero dinero.|Oui, je veux de l’argent.|Yes, I want money.|On te comprend, mais remercie : « gracias por el descuento ».|Understood, but say thank you: “gracias por el descuento”.
    0 No, quiero pagar más caro.|Non, je veux payer plus cher.|No, I want to pay more.|Un « descuento » fait baisser le prix : accepte !|A “descuento” lowers the price: take it!
    F ¡Genial! Y decile feliz cumpleaños a Rosa… ¡y a Roberto, si lo ves!|Super ! Et souhaite un joyeux anniversaire à Rosa… et à Roberto, si tu le vois !|Great! And wish Rosa a happy birthday… and Roberto, if you see him!`);

  // ------------------------------------------------------------- école
  N('escuela-valencia-3d', 'A1', '🇪🇸', '🏫', 'es-ES', 'Valencia', 'escuela', 'Le premier jour|The first day', 'El primer día de clase',
    'Tu entres dans la salle pour ton premier cours d’espagnol. La professeure t’accueille.|You walk into the classroom for your first Spanish class. The teacher welcomes you.', 'Te présenter et trouver ta place.|Introduce yourself and find your seat.', 'Elena|👩‍🏫|professeure|teacher', `
    P ¡Hola! Bienvenido a la clase. ¿Cómo te llamas?|Salut ! Bienvenue dans la classe. Comment t’appelles-tu ?|Hi! Welcome to the class. What’s your name?
    2 Hola, me llamo Alex. Encantado.|Salut, je m’appelle Alex. Enchanté.|Hi, my name is Alex. Nice to meet you.|Parfait. Au féminin, on dit « encantada ».|Perfect. A woman would say “encantada”.
    1 Yo Alex.|Moi Alex.|Me Alex.|On comprend ! La phrase complète : « me llamo Alex ».|Understood! The full sentence: “me llamo Alex”.
    0 Muy bien, ¿y tú?|Très bien, et toi ?|Very well, and you?|Elle demande ton nom, pas comment tu vas.|She’s asking your name, not how you are.
    P Mucho gusto, Alex. ¿De dónde eres?|Enchantée, Alex. D’où viens-tu ?|Nice to meet you, Alex. Where are you from?
    2 Soy de Canadá, de Montreal.|Je viens du Canada, de Montréal.|I’m from Canada, from Montreal.|Très bien : « soy de » + pays.|Great: “soy de” + country.
    1 Estoy de Canadá.|Je suis (état) du Canada.|I am (state) from Canada.|L’origine se dit avec « ser » : « soy de Canadá ».|Origin takes “ser”: “soy de Canadá”.
    0 Voy al supermercado.|Je vais au supermarché.|I’m going to the supermarket.|« ¿De dónde eres? » demande ton pays.|“¿De dónde eres?” asks for your country.
    P ¡Qué bien! ¿Y por qué estudias español?|Super ! Et pourquoi étudies-tu l’espagnol ?|Great! And why are you studying Spanish?
    2 Porque quiero viajar y hablar con la gente.|Parce que je veux voyager et parler avec les gens.|Because I want to travel and talk to people.|Excellente raison, et bon usage de « porque ».|Excellent reason, and good use of “porque”.
    1 Para viajar.|Pour voyager.|To travel.|Correct et naturel. Essaie d’ajouter une deuxième raison.|Correct and natural. Try adding a second reason.
    0 Por qué me gusta.|Pourquoi j’aime ça.|Why I like it.|Pour répondre : « porque », en un seul mot et sans accent.|To answer: “porque”, one word, no accent.
    P Perfecto. Abre el libro en la página diez, por favor.|Parfait. Ouvre le livre à la page dix, s’il te plaît.|Perfect. Open your book at page ten, please.
    2 Perdón, no tengo libro. ¿Puedo compartir?|Pardon, je n’ai pas de livre. Je peux partager ?|Sorry, I don’t have a book. Can I share?|Très utile en classe !|Very useful in class!
    1 No libro.|Pas livre.|No book.|Ajoute le verbe : « no tengo libro ».|Add the verb: “no tengo libro”.
    0 Sí, son las diez.|Oui, il est dix heures.|Yes, it’s ten o’clock.|« La página diez » : la page dix, pas l’heure.|“La página diez”: page ten, not the time.
    P Claro. Siéntate al lado de Yuki. ¿Tienes alguna pregunta?|Bien sûr. Assieds-toi à côté de Yuki. Tu as une question ?|Of course. Sit next to Yuki. Do you have any questions?
    2 Sí. ¿Cómo se dice «window» en español?|Oui. Comment dit-on « window » en espagnol ?|Yes. How do you say “window” in Spanish?|La question la plus utile de tout le cours !|The most useful question of the whole course!
    1 ¿Qué es «window»?|C’est quoi « window » ?|What is “window”?|Mieux : « ¿cómo se dice…? » = comment dit-on… ?|Better: “¿cómo se dice…?” = how do you say…?
    0 No, tengo una respuesta.|Non, j’ai une réponse.|No, I have an answer.|« Pregunta » = question. Pose-en une !|“Pregunta” = question. Ask one!
    F Se dice «ventana». ¡Muy buena pregunta, Alex! Empezamos.|On dit « ventana ». Très bonne question, Alex ! On commence.|It’s “ventana”. Very good question, Alex! Let’s begin.`);

  N('escuela-cuzco-3d', 'A2', '🇵🇪', '📚', 'es-PE', 'Cuzco', 'escuela', 'Le devoir oublié|The forgotten homework', 'Los deberes olvidados',
    'Tu n’as pas fait tes devoirs, et le professeur passe entre les tables.|You haven’t done your homework, and the teacher is walking between the desks.', 'T’excuser, expliquer ce qui s’est passé et obtenir un délai.|Apologise, explain what happened and get more time.', 'Julio|👨‍🏫|professeur|teacher', `
    P Buenos días. ¿Me das tu tarea, por favor?|Bonjour. Tu me donnes ton devoir, s’il te plaît ?|Good morning. Can I have your homework, please?
    2 Lo siento, profesor. No la hice.|Je suis désolé, professeur. Je ne l’ai pas fait.|I’m sorry, sir. I didn’t do it.|Honnête et correct : « la » remplace « la tarea ».|Honest and correct: “la” replaces “la tarea”.
    1 No tarea hoy.|Pas devoir aujourd’hui.|No homework today.|Fais une phrase : « No tengo la tarea ».|Make a sentence: “No tengo la tarea”.
    0 Sí, me das tu tarea.|Oui, tu me donnes ton devoir.|Yes, you give me your homework.|C’est toi l’élève ! « Le doy mi tarea ».|You’re the student! “Le doy mi tarea”.
    P Vaya. ¿Qué pasó?|Allons bon. Que s’est-il passé ?|Oh dear. What happened?
    2 Ayer estuve enfermo y dormí toda la tarde.|Hier, j’étais malade et j’ai dormi tout l’après-midi.|I was ill yesterday and slept all afternoon.|Bons passés simples : « estuve », « dormí ».|Good preterites: “estuve”, “dormí”.
    1 Ayer soy enfermo.|Hier, je suis malade.|Yesterday I am ill.|Au passé, et avec « estar » : « ayer estuve enfermo ».|In the past, and with “estar”: “ayer estuve enfermo”.
    0 Mañana estuve en la luna.|Demain, j’étais sur la lune.|Tomorrow I was on the moon.|« Mañana » = demain. Pour hier : « ayer ».|“Mañana” = tomorrow. For yesterday: “ayer”.
    P Entiendo. ¿Y ya te sientes mejor?|Je comprends. Et tu te sens mieux ?|I see. And do you feel better now?
    2 Sí, mucho mejor, gracias.|Oui, beaucoup mieux, merci.|Yes, much better, thanks.|Parfait : « mucho mejor ».|Perfect: “mucho mejor”.
    1 Sí, más bien.|Oui, plutôt.|Yes, rather.|« Mieux » se dit « mejor » ; « más bien » veut dire « plutôt ».|“Better” is “mejor”; “más bien” means “rather”.
    0 No me siento, estoy de pie.|Je ne m’assieds pas, je suis debout.|I’m not sitting, I’m standing.|Joli jeu de mots ! « Me siento » vient ici de « sentirse » : se sentir.|Nice pun! Here “me siento” is from “sentirse”: to feel.
    P Me alegro. ¿Cuándo puedes entregarla?|Tant mieux. Quand peux-tu le rendre ?|I’m glad. When can you hand it in?
    2 ¿Puedo entregarla el viernes?|Je peux le rendre vendredi ?|Can I hand it in on Friday?|Très bien : « el viernes » = vendredi, sans préposition.|Great: “el viernes” = on Friday, no preposition.
    1 En viernes.|En vendredi.|In Friday.|Pour un jour : « el viernes ».|For a day: “el viernes”.
    0 La entregué en 1998.|Je l’ai rendu en 1998.|I handed it in in 1998.|Il te faut une date à venir.|You need a future date.
    P De acuerdo, el viernes. Pero la próxima vez, avísame antes.|D’accord, vendredi. Mais la prochaine fois, préviens-moi avant.|All right, Friday. But next time, let me know in advance.
    2 Sí, profesor. Le voy a escribir un correo.|Oui, professeur. Je vous écrirai un mail.|Yes, sir. I’ll send you an email.|Bravo : futur proche et politesse.|Well done: near future and politeness.
    1 Vale, vale.|Ok, ok.|Okay, okay.|Un peu désinvolte avec un professeur.|A little casual with a teacher.
    0 No, avísame tú.|Non, préviens-moi, toi.|No, you let me know.|C’est à toi de prévenir !|It’s up to you to let him know!
    F Muy bien. Ahora, saca una hoja: ¡hay examen sorpresa!|Très bien. Maintenant, sors une feuille : interrogation surprise !|Very good. Now take out a sheet of paper: surprise test!`);

  N('escuela-bogota-3d', 'B1', '🇨🇴', '🎓', 'es-CO', 'Bogotá', 'escuela', 'Choisir sa voie|Choosing a path', 'Una charla sobre el futuro',
    'La conseillère de ton école t’aide à choisir des études. Elle veut connaître tes goûts.|Your school counsellor is helping you choose what to study. She wants to know what you like.', 'Parler de tes goûts, de tes doutes et de tes projets.|Talk about your interests, doubts and plans.', 'Patricia|👩‍🏫|conseillère d’orientation|careers adviser', `
    P Siéntate, por favor. ¿Ya sabes qué quieres estudiar?|Assieds-toi, je t’en prie. Tu sais déjà ce que tu veux étudier ?|Please, sit down. Do you already know what you want to study?
    2 Todavía no estoy seguro, pero me interesa la biología.|Je ne suis pas encore sûr, mais la biologie m’intéresse.|I’m not sure yet, but I’m interested in biology.|Très naturel : « me interesa » fonctionne comme « me gusta ».|Very natural: “me interesa” works like “me gusta”.
    1 Yo intereso biología.|Moi, j’intéresse biologie.|I interest biology.|Comme « gustar » : « me interesa la biología ».|Like “gustar”: “me interesa la biología”.
    0 Ya estudié el autobús.|J’ai déjà étudié l’autobus.|I already studied the bus.|Elle parle de tes études futures.|She’s asking about your future studies.
    P Interesante. ¿Qué es lo que más te gusta de la biología?|Intéressant. Qu’est-ce que tu préfères dans la biologie ?|Interesting. What do you like most about biology?
    2 Lo que más me gusta es trabajar al aire libre con animales.|Ce que je préfère, c’est travailler en plein air avec des animaux.|What I like most is working outdoors with animals.|Excellent : « lo que más me gusta es… » met en valeur ton idée.|Excellent: “lo que más me gusta es…” highlights your idea.
    1 Los animales y la naturaleza.|Les animaux et la nature.|Animals and nature.|Correct. Avec une phrase entière, tu serais plus convaincant.|Correct. A full sentence would be more convincing.
    0 Me gusta que no me gusta.|J’aime que je n’aime pas.|I like that I don’t like.|Cite quelque chose que tu aimes.|Name something you like.
    P ¿Y hay algo que te preocupe?|Et il y a quelque chose qui t’inquiète ?|And is there anything that worries you?
    2 Me preocupa que la universidad sea demasiado cara.|J’ai peur que l’université soit trop chère.|I’m worried that university might be too expensive.|Bravo : « me preocupa que » + subjonctif.|Well done: “me preocupa que” + subjunctive.
    1 Me preocupa que la universidad es cara.|J’ai peur que l’université est chère.|I’m worried that university is expensive.|Après « me preocupa que », il faut le subjonctif : « sea ».|After “me preocupa que” you need the subjunctive: “sea”.
    0 Sí, soy preocupado de profesión.|Oui, je suis inquiet de métier.|Yes, I’m a professional worrier.|Amusant ! Dis plutôt ce qui t’inquiète.|Funny! Say what worries you instead.
    P Hay becas para eso. Si pudieras trabajar en cualquier lugar, ¿adónde irías?|Il y a des bourses pour ça. Si tu pouvais travailler n’importe où, où irais-tu ?|There are scholarships for that. If you could work anywhere, where would you go?
    2 Si pudiera elegir, trabajaría en la Amazonía.|Si je pouvais choisir, je travaillerais en Amazonie.|If I could choose, I’d work in the Amazon.|Parfait : subjonctif imparfait, puis conditionnel.|Perfect: imperfect subjunctive, then conditional.
    1 Voy a la Amazonía.|Je vais en Amazonie.|I’m going to the Amazon.|C’est une hypothèse : « iría a la Amazonía ».|It’s hypothetical: “iría a la Amazonía”.
    0 A la cafetería, tengo hambre.|À la cafétéria, j’ai faim.|To the cafeteria, I’m hungry.|Elle parle de ton avenir, pas de ton déjeuner.|She means your future, not your lunch.
    P ¡Me encanta la idea! Te propongo visitar la facultad el jueves.|J’adore l’idée ! Je te propose de visiter la faculté jeudi.|I love the idea! I suggest you visit the faculty on Thursday.
    2 Me parece muy bien. ¿Tengo que inscribirme antes?|Ça me va très bien. Je dois m’inscrire avant ?|That sounds great. Do I have to sign up beforehand?|Bonne réaction, et une question utile.|Good reaction, and a useful question.
    1 Sí, está bien.|Oui, c’est bien.|Yes, that’s fine.|Correct. Montre ton enthousiasme : « me parece genial ».|Correct. Show some enthusiasm: “me parece genial”.
    0 No me inscribo en los jueves.|Je ne m’inscris pas aux jeudis.|I don’t enrol in Thursdays.|Elle propose une visite : accepte ou propose un autre jour.|She’s suggesting a visit: accept or suggest another day.
    F No, yo te inscribo. ¡Verás que todo se aclara poco a poco!|Non, c’est moi qui t’inscris. Tu verras, tout s’éclaircit petit à petit !|No, I’ll sign you up. You’ll see, everything becomes clearer little by little!`);

  // ------------------------------------------------------------ banque
  N('banco-sevilla-3d', 'A1', '🇪🇸', '🏦', 'es-ES', 'Sevilla', 'banco', 'Changer de l’argent|Changing money', 'Cambiar dinero',
    'Tu as des dollars et il te faut des euros. Le guichet est libre.|You have dollars and need euros. The counter is free.', 'Changer cent dollars et demander des petits billets.|Change a hundred dollars and ask for small notes.', 'Ignacio|👨‍💼|employé de banque|bank clerk', `
    P Buenos días. ¿En qué puedo ayudarle?|Bonjour. En quoi puis-je vous aider ?|Good morning. How can I help you?
    2 Buenos días. Quiero cambiar dinero, por favor.|Bonjour. Je voudrais changer de l’argent, s’il vous plaît.|Good morning. I’d like to change some money, please.|Parfait et poli.|Perfect and polite.
    1 Cambiar dólares.|Changer dollars.|Change dollars.|On comprend. Ajoute « quiero » et « por favor ».|Understood. Add “quiero” and “por favor”.
    0 Quiero un café con leche.|Je veux un café au lait.|I want a white coffee.|Tu es à la banque !|You’re at the bank!
    P Muy bien. ¿Cuánto quiere cambiar?|Très bien. Combien voulez-vous changer ?|Very well. How much would you like to change?
    2 Cien dólares a euros.|Cent dollars en euros.|A hundred dollars into euros.|Très clair : le montant, puis les deux monnaies.|Very clear: the amount, then both currencies.
    1 Un ciento dólares.|Un cent dollars.|A one hundred dollars.|« Cent » devant un nom : « cien dólares ».|“A hundred” before a noun: “cien dólares”.
    0 Son las cien.|Il est cent heures.|It’s a hundred o’clock.|« Son las… » sert pour l’heure.|“Son las…” is for the time.
    P ¿Me enseña su pasaporte, por favor?|Vous me montrez votre passeport, s’il vous plaît ?|May I see your passport, please?
    2 Sí, claro. Aquí tiene.|Oui, bien sûr. Le voici.|Yes, of course. Here you are.|« Aquí tiene » : la formule pour donner quelque chose.|“Aquí tiene”: what you say when handing something over.
    1 Sí, mi pasaporte.|Oui, mon passeport.|Yes, my passport.|Bien. Ajoute « aquí tiene ».|Good. Add “aquí tiene”.
    0 No, el pasaporte está de vacaciones.|Non, le passeport est en vacances.|No, my passport is on holiday.|Sans papiers, pas de change !|No ID, no exchange!
    P Gracias. Son noventa y dos euros. ¿Quiere billetes grandes o pequeños?|Merci. Ça fait quatre-vingt-douze euros. Vous voulez des grosses ou des petites coupures ?|Thank you. That’s ninety-two euros. Would you like large or small notes?
    2 Pequeños, por favor. De diez y de veinte.|Des petites, s’il vous plaît. De dix et de vingt.|Small, please. Tens and twenties.|Excellent : précis et naturel.|Excellent: precise and natural.
    1 Pequeñas, por favor.|Des petites, s’il vous plaît.|Small ones, please.|« Billete » est masculin : « pequeños ».|“Billete” is masculine: “pequeños”.
    0 Grandes zapatos.|De grandes chaussures.|Big shoes.|On parle de billets de banque.|We’re talking about banknotes.
    P Perfecto. Firme aquí, por favor.|Parfait. Signez ici, s’il vous plaît.|Perfect. Sign here, please.
    2 ¿Tiene un bolígrafo?|Vous avez un stylo ?|Do you have a pen?|Bonne question, bien construite !|Good question, well put!
    1 ¿Dónde? ¿Aquí?|Où ? Ici ?|Where? Here?|Tout à fait correct pour vérifier.|Perfectly fine for checking.
    0 No, yo soy cantante.|Non, je suis chanteur.|No, I’m a singer.|« Firmar » = signer.|“Firmar” = to sign.
    F Aquí tiene el bolígrafo… y su dinero. ¡Que tenga un buen día!|Voici le stylo… et votre argent. Bonne journée !|Here’s the pen… and your money. Have a nice day!`);

  N('banco-guayaquil-3d', 'A2', '🇪🇨', '💳', 'es-EC', 'Guayaquil', 'banco', 'La carte avalée|The swallowed card', 'El cajero se tragó mi tarjeta',
    'Le distributeur vient d’avaler ta carte. Tu entres dans l’agence.|The cash machine has just swallowed your card. You walk into the branch.', 'Expliquer le problème et obtenir une nouvelle carte.|Explain the problem and get a new card.', 'Verónica|👩‍💼|conseillère|adviser', `
    P Buenas tardes. ¿Qué le ha pasado?|Bonjour. Que vous est-il arrivé ?|Good afternoon. What’s happened?
    2 El cajero se tragó mi tarjeta.|Le distributeur a avalé ma carte.|The cash machine swallowed my card.|C’est exactement l’expression qu’on emploie !|That’s exactly how people say it!
    1 La máquina come mi tarjeta.|La machine mange ma carte.|The machine eats my card.|On comprend très bien ! Au passé : « se comió » ou « se tragó ».|Very clear! In the past: “se comió” or “se tragó”.
    0 Me comí la tarjeta.|J’ai mangé la carte.|I ate the card.|Toi, tu l’as mangée ? C’est le distributeur !|You ate it? It was the machine!
    P ¡Qué mala suerte! ¿Cuándo ocurrió?|Quelle malchance ! C’est arrivé quand ?|What bad luck! When did it happen?
    2 Hace cinco minutos, en el cajero de la entrada.|Il y a cinq minutes, au distributeur de l’entrée.|Five minutes ago, at the machine by the entrance.|Parfait : « hace » + durée = il y a.|Perfect: “hace” + time = ago.
    1 Cinco minutos antes.|Cinq minutes avant.|Five minutes before.|Pour « il y a » : « hace cinco minutos ».|For “ago”: “hace cinco minutos”.
    0 Dentro de dos años.|Dans deux ans.|In two years.|« Dentro de » parle du futur.|“Dentro de” is about the future.
    P ¿Tecleó mal la clave?|Vous avez mal tapé le code ?|Did you type the wrong PIN?
    2 Sí, me equivoqué tres veces.|Oui, je me suis trompé trois fois.|Yes, I got it wrong three times.|Très bien : « equivocarse » = se tromper.|Great: “equivocarse” = to make a mistake.
    1 Sí, tres veces mal.|Oui, trois fois mal.|Yes, three times wrong.|Clair. Avec le verbe : « me equivoqué ».|Clear. With the verb: “me equivoqué”.
    0 Mi clave es 1234.|Mon code est 1234.|My PIN is 1234.|Ne dis jamais ton code à personne, même à la banque !|Never tell anyone your PIN, not even the bank!
    P Entonces está bloqueada. Le pedimos una nueva. ¿Tiene su cédula?|Alors elle est bloquée. On vous en commande une nouvelle. Vous avez votre pièce d’identité ?|Then it’s blocked. We’ll order you a new one. Do you have your ID?
    2 Tengo mi pasaporte. ¿Sirve?|J’ai mon passeport. Ça convient ?|I have my passport. Will that do?|« ¿Sirve? » : court et très naturel.|“¿Sirve?”: short and very natural.
    1 No cédula, pasaporte.|Pas carte d’identité, passeport.|No ID card, passport.|Ajoute les verbes : « no tengo cédula, tengo pasaporte ».|Add the verbs: “no tengo cédula, tengo pasaporte”.
    0 Sí, me gusta la cédula.|Oui, j’aime la carte d’identité.|Yes, I like ID cards.|« Cédula » : la carte d’identité, dans plusieurs pays d’Amérique.|“Cédula” is the ID card in several American countries.
    P Sí, perfecto. La tarjeta llega en cinco días. ¿La enviamos a su casa?|Oui, parfait. La carte arrive dans cinq jours. On l’envoie chez vous ?|Yes, perfect. The card will arrive in five days. Shall we send it to your home?
    2 Prefiero recogerla aquí, si es posible.|Je préfère la récupérer ici, si possible.|I’d rather pick it up here, if possible.|Excellent : le pronom « la » est collé à l’infinitif.|Excellent: the pronoun “la” is attached to the infinitive.
    1 No, aquí.|Non, ici.|No, here.|Correct mais bref : « prefiero recogerla aquí ».|Correct but short: “prefiero recogerla aquí”.
    0 Sí, la casa llega en tarjeta.|Oui, la maison arrive par carte.|Yes, the house arrives by card.|C’est la carte qu’on envoie, pas la maison.|It’s the card being sent, not the house.
    F Muy bien. Le mando un mensaje cuando llegue. ¡Y elija una clave fácil de recordar!|Très bien. Je vous envoie un message quand elle arrivera. Et choisissez un code facile à retenir !|Very good. I’ll message you when it arrives. And choose a PIN that’s easy to remember!`);

  N('banco-montevideo-3d', 'B1', '🇺🇾', '💼', 'es-UY', 'Montevideo', 'banco', 'Un prêt pour un food truck|A loan for a food truck', 'Un préstamo para un sueño',
    'Tu veux ouvrir un camion à empanadas et tu as rendez-vous avec le conseiller en prêts.|You want to start an empanada truck and have an appointment with the loan adviser.', 'Présenter ton projet et négocier les conditions.|Present your project and negotiate the terms.', 'Gustavo|👨‍💼|conseiller en prêts|loan adviser', `
    P Adelante. Cuénteme, ¿para qué necesita el préstamo?|Entrez. Racontez-moi, pourquoi avez-vous besoin du prêt ?|Come in. Tell me, what do you need the loan for?
    2 Me gustaría abrir un camión de empanadas.|J’aimerais ouvrir un camion à empanadas.|I’d like to open an empanada truck.|Le conditionnel « me gustaría » convient parfaitement.|The conditional “me gustaría” fits perfectly.
    1 Quiero un camión.|Je veux un camion.|I want a truck.|Correct. Explique le projet : « para vender empanadas ».|Correct. Explain the project: “para vender empanadas”.
    0 Para comer hoy.|Pour manger aujourd’hui.|To eat today.|Un prêt pour déjeuner ? Parle de ton projet.|A loan for lunch? Talk about your project.
    P Suena rico. ¿Tiene experiencia en cocina?|Ça a l’air bon. Vous avez de l’expérience en cuisine ?|Sounds tasty. Do you have cooking experience?
    2 He trabajado seis años en un restaurante.|J’ai travaillé six ans dans un restaurant.|I’ve worked in a restaurant for six years.|Bonne réponse, précise et rassurante.|Good answer: precise and reassuring.
    1 Sí, cocino mucho en casa.|Oui, je cuisine beaucoup à la maison.|Yes, I cook a lot at home.|Correct, mais un banquier voudra de l’expérience professionnelle.|Correct, but a banker will want professional experience.
    0 Sí, sé abrir la nevera.|Oui, je sais ouvrir le frigo.|Yes, I know how to open the fridge.|Il faudra le convaincre un peu mieux !|You’ll have to convince him a bit better!
    P Bien. ¿Y qué haría si las ventas bajaran en invierno?|Bien. Et que feriez-vous si les ventes baissaient en hiver ?|Good. And what would you do if sales dropped in winter?
    2 Vendería sopas y trabajaría en eventos.|Je vendrais des soupes et je travaillerais dans des événements.|I’d sell soups and work at events.|Deux conditionnels et deux solutions : convaincant.|Two conditionals and two solutions: convincing.
    1 Vendo sopas.|Je vends des soupes.|I sell soups.|Réponds au conditionnel : « vendería sopas ».|Answer in the conditional: “vendería sopas”.
    0 Bajaría en el verano al sótano.|Je descendrais à la cave en été.|I’d go down to the basement in summer.|« Bajar » : ici, ce sont les ventes qui baissent.|“Bajar”: here it’s sales that go down.
    P Buena respuesta. Le ofrezco un interés del ocho por ciento.|Bonne réponse. Je vous propose un intérêt de huit pour cent.|Good answer. I can offer you eight per cent interest.
    2 Es un poco alto. ¿Habría alguna posibilidad de bajarlo?|C’est un peu élevé. Y aurait-il une possibilité de le baisser ?|That’s a bit high. Would there be any chance of lowering it?|Négociation polie et efficace.|Polite, effective negotiating.
    1 No, es muy caro.|Non, c’est très cher.|No, it’s very expensive.|Clair, mais ferme la discussion. Propose autre chose.|Clear, but it shuts the conversation down. Make a suggestion.
    0 A mí me interesa el fútbol.|Moi, c’est le foot qui m’intéresse.|I’m interested in football.|« Interés » a deux sens : ici, le coût du prêt.|“Interés” has two meanings: here, the cost of the loan.
    P Podría dejarlo en seis, siempre que devuelva el dinero en tres años.|Je pourrais descendre à six, à condition que vous remboursiez en trois ans.|I could go down to six, provided you repay the money in three years.
    2 Me parece justo. ¿Me lo puede dar por escrito?|Ça me paraît juste. Vous pouvez me le donner par écrit ?|That seems fair. Could you put that in writing?|Excellent réflexe : toujours demander un écrit.|Excellent reflex: always ask for it in writing.
    1 Sí, tres años está bien.|Oui, trois ans, c’est bien.|Yes, three years is fine.|Correct. Demande aussi les conditions par écrit.|Correct. Also ask for the terms in writing.
    0 Lo devuelvo en tres siglos.|Je le rends dans trois siècles.|I’ll pay it back in three centuries.|« Tres años », pas trois siècles !|“Tres años”, not three centuries!
    F Por supuesto. Le preparo los papeles… ¡y espero que me invite a la primera empanada!|Bien sûr. Je vous prépare les papiers… et j’espère que vous m’offrirez la première empanada !|Of course. I’ll prepare the papers… and I hope the first empanada is on you!`);

  // ----------------------------------------------------------- hôpital
  N('hospital-bilbao-3d', 'A1', '🇪🇸', '🏥', 'es-ES', 'Bilbao', 'hospital', 'J’ai mal au bras|My arm hurts', 'Me duele el brazo',
    'Tu es tombé à vélo. L’infirmière t’appelle à l’accueil.|You fell off your bike. The nurse calls you to the desk.', 'Dire où tu as mal et comprendre les consignes.|Say where it hurts and understand the instructions.', 'Itziar|👩‍⚕️|infirmière|nurse', `
    P Hola, buenos días. ¿Qué le pasa?|Bonjour. Qu’est-ce qui vous arrive ?|Hello, good morning. What’s the matter?
    2 Me duele mucho el brazo.|J’ai très mal au bras.|My arm hurts a lot.|Parfait : « me duele » + partie du corps avec article.|Perfect: “me duele” + body part with the article.
    1 Tengo mal en mi brazo.|J’ai mal à mon bras.|I have bad in my arm.|C’est calqué du français. En espagnol : « me duele el brazo ».|That’s word for word. In Spanish: “me duele el brazo”.
    0 No pasa nada, gracias.|Il ne se passe rien, merci.|Nothing’s the matter, thanks.|Tu es à l’hôpital : dis où tu as mal.|You’re in hospital: say where it hurts.
    P ¿Qué brazo? ¿El derecho o el izquierdo?|Quel bras ? Le droit ou le gauche ?|Which arm? The right or the left?
    2 El izquierdo, aquí.|Le gauche, ici.|The left, here.|Très clair, surtout avec le geste.|Very clear, especially with a gesture.
    1 Izquierda.|Gauche.|Left.|« Brazo » est masculin : « el izquierdo ».|“Brazo” is masculine: “el izquierdo”.
    0 Sí, los dos caballos.|Oui, les deux chevaux.|Yes, both horses.|Choisis : droit ou gauche.|Choose: right or left.
    P ¿Cómo se lo ha hecho?|Comment vous êtes-vous fait ça ?|How did you do it?
    2 Me he caído de la bicicleta.|Je suis tombé de vélo.|I fell off my bike.|Très bien : « caerse de » = tomber de.|Great: “caerse de” = to fall off.
    1 Yo caer bicicleta.|Moi tomber vélo.|I to fall bicycle.|Conjugue : « me he caído ».|Conjugate: “me he caído”.
    0 Lo he hecho con harina.|Je l’ai fait avec de la farine.|I made it with flour.|Elle demande comment c’est arrivé.|She’s asking how it happened.
    P Vaya. ¿Es alérgico a algún medicamento?|Aïe. Vous êtes allergique à un médicament ?|Oh dear. Are you allergic to any medicine?
    2 No, a ninguno.|Non, à aucun.|No, none.|Réponse exacte : « ninguno » renvoie à « medicamento ».|Exact answer: “ninguno” refers to “medicamento”.
    1 No alergia.|Pas allergie.|No allergy.|On comprend. « No soy alérgico a nada ».|Understood. “No soy alérgico a nada”.
    0 Sí, a los lunes.|Oui, aux lundis.|Yes, to Mondays.|Nous aussi ! Mais ici, la question est sérieuse.|So are we! But this question is a serious one.
    P Muy bien. Siéntese allí. El médico viene enseguida.|Très bien. Asseyez-vous là-bas. Le médecin arrive tout de suite.|Very good. Sit over there. The doctor will be right with you.
    2 Gracias. ¿Hay que esperar mucho?|Merci. Il faut attendre longtemps ?|Thank you. Is it a long wait?|Très naturel : « ¿hay que…? » = faut-il… ?|Very natural: “¿hay que…?” = does one have to…?
    1 Vale. ¿Mucho tiempo?|D’accord. Longtemps ?|OK. Long time?|Bien. Phrase complète : « ¿hay que esperar mucho? ».|Good. Full sentence: “¿hay que esperar mucho?”.
    0 No, me siento bien.|Non, je me sens bien.|No, I feel fine.|« Siéntese » = asseyez-vous.|“Siéntese” = sit down.
    F Solo diez minutos. ¡Y la próxima vez, con casco!|Dix minutes seulement. Et la prochaine fois, avec un casque !|Only ten minutes. And next time, wear a helmet!`);

  N('hospital-merida-3d', 'A2', '🇲🇽', '💊', 'es-MX', 'Mérida', 'hospital', 'Trop de tacos|Too many tacos', 'Demasiados tacos',
    'Tu as mal au ventre depuis hier soir. Le médecin te reçoit.|You’ve had a stomach ache since last night. The doctor sees you.', 'Décrire tes symptômes et comprendre le traitement.|Describe your symptoms and understand the treatment.', 'Doctor Canul|👨‍⚕️|médecin|doctor', `
    P Pase, por favor. ¿Qué síntomas tiene?|Entrez, je vous prie. Quels sont vos symptômes ?|Please come in. What are your symptoms?
    2 Me duele el estómago y tengo náuseas.|J’ai mal au ventre et j’ai des nausées.|My stomach hurts and I feel sick.|Deux symptômes, deux bonnes structures.|Two symptoms, two good structures.
    1 Mi estómago es malo.|Mon ventre est mauvais.|My stomach is bad.|Dis « me duele el estómago ».|Say “me duele el estómago”.
    0 Tengo tres hermanos.|J’ai trois frères.|I have three brothers.|Parle de ta santé.|Talk about your health.
    P ¿Desde cuándo se siente así?|Depuis quand vous sentez-vous comme ça ?|How long have you felt like this?
    2 Desde anoche, después de cenar.|Depuis hier soir, après le dîner.|Since last night, after dinner.|Parfait : « desde » + un moment précis.|Perfect: “desde” + a point in time.
    1 Desde ocho horas.|Depuis huit heures.|Since eight hours.|Avec une durée : « desde hace ocho horas ».|With a duration: “desde hace ocho horas”.
    0 Hasta el domingo.|Jusqu’à dimanche.|Until Sunday.|« Hasta » = jusqu’à. Il faut « desde ».|“Hasta” = until. You need “desde”.
    P ¿Qué cenó usted ayer?|Qu’avez-vous mangé hier soir ?|What did you have for dinner yesterday?
    2 Comí doce tacos muy picantes.|J’ai mangé douze tacos très piquants.|I ate twelve very spicy tacos.|Le passé simple est parfait. Les tacos, un peu moins.|Your preterite is perfect. The tacos, less so.
    1 Como tacos.|Je mange des tacos.|I eat tacos.|C’était hier : « comí tacos ».|It was yesterday: “comí tacos”.
    0 Nada, me comió un taco.|Rien, un taco m’a mangé.|Nothing, a taco ate me.|Presque ! « Me comí un taco » = j’ai mangé un taco.|Almost! “Me comí un taco” = I ate a taco.
    P ¡Doce! Con razón. ¿Tiene fiebre?|Douze ! Je comprends mieux. Vous avez de la fièvre ?|Twelve! No wonder. Do you have a fever?
    2 Creo que no, pero estoy muy cansado.|Je ne crois pas, mais je suis très fatigué.|I don’t think so, but I’m very tired.|Très bien : « creo que no » = je ne crois pas.|Great: “creo que no” = I don’t think so.
    1 No soy caliente.|Je ne suis pas chaud.|I’m not hot.|Attention, c’est une phrase ambiguë ! « No tengo fiebre ».|Careful, that’s ambiguous! “No tengo fiebre”.
    0 Sí, tengo fiesta.|Oui, j’ai une fête.|Yes, I have a party.|« Fiebre » (fièvre), pas « fiesta » (fête) !|“Fiebre” (fever), not “fiesta” (party)!
    P Tome este jarabe tres veces al día y beba mucha agua.|Prenez ce sirop trois fois par jour et buvez beaucoup d’eau.|Take this syrup three times a day and drink plenty of water.
    2 ¿Antes o después de las comidas?|Avant ou après les repas ?|Before or after meals?|La bonne question à poser à tout médecin.|The right question to ask any doctor.
    1 Tres veces, sí.|Trois fois, oui.|Three times, yes.|Bien, tu as compris la dose.|Good, you’ve understood the dose.
    0 ¿Puedo tomarlo con doce tacos?|Je peux le prendre avec douze tacos ?|Can I take it with twelve tacos?|Il risque de dire non…|He’s likely to say no…
    F Después. Y nada de chile hasta el lunes, ¿eh?|Après. Et pas de piment jusqu’à lundi, hein ?|After. And no chilli until Monday, all right?`);

  N('hospital-rosario-3d', 'B1', '🇦🇷', '👶', 'es-AR', 'Rosario', 'hospital', 'Une visite importante|An important visit', 'Una visita muy especial',
    'Ta sœur vient d’avoir un bébé. Les visites sont terminées, mais tu arrives de loin.|Your sister has just had a baby. Visiting hours are over, but you’ve come a long way.', 'Convaincre l’infirmier de te laisser entrer.|Persuade the nurse to let you in.', 'Nahuel|👨‍⚕️|infirmier|nurse', `
    P Buenas noches. Disculpá, el horario de visitas terminó a las ocho.|Bonsoir. Excuse-moi, les visites se terminaient à huit heures.|Good evening. Sorry, visiting hours ended at eight.
    2 Lo entiendo, pero mi hermana acaba de tener un bebé.|Je comprends, mais ma sœur vient d’avoir un bébé.|I understand, but my sister has just had a baby.|Très bien : « acaba de » + infinitif = vient de.|Great: “acaba de” + infinitive = has just.
    1 Mi hermana tiene un bebé ahora.|Ma sœur a un bébé maintenant.|My sister has a baby now.|Pour « vient d’avoir » : « acaba de tener ».|For “has just had”: “acaba de tener”.
    0 Entonces son las siete.|Alors il est sept heures.|Then it’s seven o’clock.|Mentir sur l’heure ne va pas aider…|Lying about the time won’t help…
    P ¡Felicitaciones! ¿Y no podés venir mañana?|Félicitations ! Et tu ne peux pas venir demain ?|Congratulations! And can’t you come tomorrow?
    2 Ojalá pudiera, pero mi tren sale a las seis de la mañana.|Si seulement je pouvais, mais mon train part à six heures du matin.|I wish I could, but my train leaves at six in the morning.|Superbe : « ojalá pudiera » exprime un regret.|Superb: “ojalá pudiera” expresses regret.
    1 No, mañana me voy.|Non, demain je pars.|No, I’m leaving tomorrow.|Correct et clair. Ajoute un détail pour convaincre.|Correct and clear. Add a detail to persuade him.
    0 Sí, puedo mañana y hoy no.|Oui, je peux demain et pas aujourd’hui.|Yes, I can tomorrow but not today.|Alors pourquoi insister ? Explique que c’est impossible demain.|Then why insist? Explain that tomorrow is impossible.
    P Uf, qué complicado. ¿Venís de muy lejos?|Aïe, c’est compliqué. Tu viens de très loin ?|Oh, that’s tricky. Have you come far?
    2 He viajado diez horas para conocer a mi sobrina.|J’ai voyagé dix heures pour rencontrer ma nièce.|I travelled ten hours to meet my niece.|« Conocer a » pour une première rencontre : parfait.|“Conocer a” for a first meeting: perfect.
    1 Sí, muy lejos.|Oui, très loin.|Yes, very far.|Bien. Avec un chiffre, tu toucheras davantage.|Good. A number would be more moving.
    0 No, vivo enfrente.|Non, j’habite en face.|No, I live across the street.|Là, tu perds toute chance d’entrer !|There goes any chance of getting in!
    P Bueno… Si te dejo pasar, ¿me prometés que no vas a hacer ruido?|Bon… Si je te laisse entrer, tu me promets de ne pas faire de bruit ?|Well… If I let you in, do you promise not to make any noise?
    2 Te lo prometo. Solo serán cinco minutos.|Je te le promets. Ce ne sera que cinq minutes.|I promise. It’ll only be five minutes.|Parfait : « te lo prometo », deux pronoms dans le bon ordre.|Perfect: “te lo prometo”, two pronouns in the right order.
    1 Sí, sí, prometo.|Oui, oui, je promets.|Yes, yes, I promise.|Bien. Plus naturel : « te lo prometo ».|Good. More natural: “te lo prometo”.
    0 ¿Puedo traer mi trompeta?|Je peux apporter ma trompette ?|Can I bring my trumpet?|Pas à la maternité !|Not on the maternity ward!
    P Dale. Habitación doce, al fondo. Lavate las manos antes.|D’accord. Chambre douze, au fond. Lave-toi les mains avant.|All right. Room twelve, at the end. Wash your hands first.
    2 No sabés cuánto te lo agradezco.|Tu n’imagines pas comme je te remercie.|You don’t know how grateful I am.|Très chaleureux, et avec le « vos » argentin !|Very warm, and with the Argentine “vos”!
    1 Gracias. ¿Dónde está el baño?|Merci. Où sont les toilettes ?|Thanks. Where’s the bathroom?|Utile pour se laver les mains !|Useful for washing your hands!
    0 Prefiero la habitación trece.|Je préfère la chambre treize.|I’d prefer room thirteen.|Ta sœur est dans la douze !|Your sister is in twelve!
    F De nada. Y apurate: tu sobrina recién se despertó y tiene muchas ganas de conocerte.|De rien. Et dépêche-toi : ta nièce vient de se réveiller et a très envie de te rencontrer.|You’re welcome. And hurry: your niece has just woken up and can’t wait to meet you.`);

  // ------------------------------------------------------------- avion
  N('avion-bebida-3d', 'A1', '🇪🇸', '✈️', 'es-ES', 'Vuelo a Tenerife', 'avion', 'Poulet ou pâtes ?|Chicken or pasta?', '¿Pollo o pasta?',
    'Tu es dans l’avion, près du hublot. L’hôtesse arrive avec le chariot.|You’re on the plane, by the window. The flight attendant arrives with the trolley.', 'Choisir un repas et une boisson, demander une couverture.|Choose a meal and a drink, ask for a blanket.', 'Noa|👩‍✈️|hôtesse de l’air|flight attendant', `
    P Buenas tardes. ¿Quiere pollo o pasta?|Bonjour. Vous voulez du poulet ou des pâtes ?|Good afternoon. Would you like chicken or pasta?
    2 Pasta, por favor.|Des pâtes, s’il vous plaît.|Pasta, please.|Court, poli, parfait.|Short, polite, perfect.
    1 Yo como la pasta.|Je mange les pâtes.|I eat the pasta.|Pour choisir, dis simplement « pasta, por favor ».|To choose, just say “pasta, por favor”.
    0 Sí.|Oui.|Yes.|Il faut choisir : « ¿… o …? » attend l’un des deux.|You have to choose: “¿… o …?” expects one of the two.
    P Aquí tiene. ¿Y para beber?|Voilà. Et pour boire ?|Here you are. And to drink?
    2 Agua sin gas, por favor.|De l’eau plate, s’il vous plaît.|Still water, please.|Très bien. L’eau pétillante : « agua con gas ».|Great. Sparkling water is “agua con gas”.
    1 Una agua.|Une eau.|A water.|On dit « un agua », ou « una botella de agua ».|It’s “un agua”, or “una botella de agua”.
    0 Bebo mañana.|Je bois demain.|I drink tomorrow.|Dis ce que tu veux boire maintenant.|Say what you want to drink now.
    P Muy bien. ¿Con hielo?|Très bien. Avec des glaçons ?|Very good. With ice?
    2 No, sin hielo, gracias.|Non, sans glaçons, merci.|No, without ice, thanks.|Parfait : « con » ou « sin ».|Perfect: “con” or “sin”.
    1 No hielo.|Pas glaçon.|No ice.|Ajoute « sin » : « sin hielo ».|Add “sin”: “sin hielo”.
    0 Sí, un helado grande.|Oui, une grande glace.|Yes, a big ice cream.|« Hielo » = glaçon ; « helado » = glace à manger.|“Hielo” = ice; “helado” = ice cream.
    P Perfecto. ¿Necesita algo más?|Parfait. Vous avez besoin d’autre chose ?|Perfect. Do you need anything else?
    2 Sí, tengo frío. ¿Me trae una manta?|Oui, j’ai froid. Vous m’apportez une couverture ?|Yes, I’m cold. Could you bring me a blanket?|Excellent : « tengo frío », puis une demande polie.|Excellent: “tengo frío”, then a polite request.
    1 Soy frío. Una manta.|Je suis froid. Une couverture.|I am cold. A blanket.|Pour les sensations : « tengo frío ».|For sensations: “tengo frío”.
    0 Sí, abra la ventana.|Oui, ouvrez la fenêtre.|Yes, open the window.|Surtout pas dans un avion !|Definitely not on a plane!
    P Ahora mismo se la traigo. ¿Es su primera vez en Tenerife?|Je vous l’apporte tout de suite. C’est votre première fois à Tenerife ?|I’ll bring it right away. Is it your first time in Tenerife?
    2 Sí, voy de vacaciones con mi familia.|Oui, je pars en vacances avec ma famille.|Yes, I’m going on holiday with my family.|Très bien : « ir de vacaciones ».|Great: “ir de vacaciones”.
    1 Sí, primera.|Oui, première.|Yes, first.|Correct. Tu peux raconter un peu plus !|Correct. You could say a little more!
    0 No, tengo una vaca.|Non, j’ai une vache.|No, I have a cow.|« Vacaciones » n’a rien à voir avec « vaca » !|“Vacaciones” has nothing to do with “vaca”!
    F ¡Le va a encantar! Mire por la ventana: ya se ve el Teide.|Vous allez adorer ! Regardez par le hublot : on voit déjà le Teide.|You’ll love it! Look out of the window: you can already see Mount Teide.`);

  N('avion-asiento-3d', 'A2', '🇨🇴', '💺', 'es-CO', 'Vuelo a Bogotá', 'avion', 'Ce siège est le mien|That’s my seat', 'Ese es mi asiento',
    'Tu montes dans l’avion et quelqu’un occupe déjà ta place. Le steward vient t’aider.|You board the plane and someone is already in your seat. The steward comes to help.', 'Expliquer le problème de siège et accepter un échange.|Explain the seat problem and agree to a swap.', 'Camilo|👨‍✈️|steward|flight attendant', `
    P Bienvenido a bordo. ¿Le puedo ayudar?|Bienvenue à bord. Je peux vous aider ?|Welcome aboard. Can I help you?
    2 Sí, hay alguien en mi asiento, el 12A.|Oui, il y a quelqu’un à ma place, le 12A.|Yes, there’s someone in my seat, 12A.|Très clair, avec le numéro.|Very clear, with the number.
    1 Una persona está en mi silla.|Une personne est sur ma chaise.|A person is on my chair.|En avion : « asiento ». « Silla » est une chaise.|On a plane: “asiento”. “Silla” is a chair.
    0 Sí, quiero conducir el avión.|Oui, je veux conduire l’avion.|Yes, I want to drive the plane.|Le pilote préfère que non.|The pilot would rather you didn’t.
    P Qué raro. ¿Me muestra su pase de abordar?|C’est étrange. Vous me montrez votre carte d’embarquement ?|How odd. May I see your boarding pass?
    2 Claro, lo tengo en el celular.|Bien sûr, je l’ai sur mon téléphone.|Sure, I have it on my phone.|« Celular » en Amérique latine, « móvil » en Espagne.|“Celular” in Latin America, “móvil” in Spain.
    1 Sí, es aquí.|Oui, c’est ici.|Yes, it is here.|Pour montrer : « aquí está » ou « aquí tiene ».|To show something: “aquí está” or “aquí tiene”.
    0 No, no me muestro.|Non, je ne me montre pas.|No, I won’t show myself.|Il veut voir ta carte d’embarquement.|He wants to see your boarding pass.
    P Tiene razón. La señora quiere sentarse junto a su hija. ¿Le importa cambiar?|Vous avez raison. La dame veut s’asseoir à côté de sa fille. Ça vous dérange de changer ?|You’re right. The lady wants to sit next to her daughter. Would you mind swapping?
    2 No me importa, si el otro asiento está en la ventana.|Ça ne me dérange pas, si l’autre siège est côté hublot.|I don’t mind, if the other seat is by the window.|Aimable, avec une condition raisonnable.|Kind, with a reasonable condition.
    1 Sí, me importa, pero está bien.|Si, ça me dérange, mais c’est d’accord.|Yes, I mind, but it’s fine.|Attention : « no me importa » = ça ne me dérange pas.|Careful: “no me importa” = I don’t mind.
    0 No tengo una hija.|Je n’ai pas de fille.|I don’t have a daughter.|Il te demande si tu acceptes de changer.|He’s asking if you’ll swap.
    P Es el 3F, en la ventana y con más espacio.|C’est le 3F, côté hublot et avec plus de place.|It’s 3F, by the window and with more room.
    2 ¡Perfecto! Entonces salgo ganando.|Parfait ! Alors j’y gagne.|Perfect! Then I come out ahead.|« Salir ganando » : une jolie expression.|“Salir ganando”: a nice expression.
    1 Bueno, más espacio es más bueno.|Bon, plus de place, c’est plus bon.|Good, more room is more good.|« Meilleur » se dit « mejor ».|“Better” is “mejor”.
    0 No, quiero menos espacio.|Non, je veux moins de place.|No, I want less room.|Relis l’offre : elle est très bonne !|Read the offer again: it’s a very good one!
    P ¿Lo ayudo a guardar la maleta?|Je vous aide à ranger la valise ?|Shall I help you put your case away?
    2 Sí, por favor. Pesa bastante.|Oui, s’il vous plaît. Elle est assez lourde.|Yes, please. It’s quite heavy.|Très naturel : « pesa » vient de « pesar ».|Very natural: “pesa” is from “pesar”.
    1 Sí, es mucho pesada.|Oui, elle est beaucoup lourde.|Yes, it is much heavy.|Devant un adjectif : « muy pesada ».|Before an adjective: “muy pesada”.
    0 No, la maleta se queda en casa.|Non, la valise reste à la maison.|No, the case is staying at home.|Elle est dans ta main !|It’s in your hand!
    F Listo. Muchas gracias por su amabilidad. ¡Le traigo un café especial!|Voilà. Merci beaucoup pour votre gentillesse. Je vous apporte un café spécial !|All done. Thank you so much for your kindness. I’ll bring you a special coffee!`);

  N('avion-retraso-3d', 'B1', '🇪🇸', '🛫', 'es-ES', 'Vuelo a México', 'avion', 'Je vais rater ma correspondance|I’m going to miss my connection', 'Voy a perder mi conexión',
    'L’avion a deux heures de retard et ta correspondance part bientôt.|The plane is two hours late and your connection leaves soon.', 'Expliquer ta situation et trouver une solution avec le chef de cabine.|Explain your situation and find a solution with the purser.', 'Andrés|👨‍✈️|chef de cabine|purser', `
    P Disculpe la espera. ¿Quería preguntarme algo?|Excusez l’attente. Vous vouliez me demander quelque chose ?|Sorry for the wait. Did you want to ask me something?
    2 Sí, me preocupa que pierda mi conexión a Lima.|Oui, j’ai peur de rater ma correspondance pour Lima.|Yes, I’m worried I might miss my connection to Lima.|Très bien : subjonctif « pierda » après « me preocupa que ». Ou plus simple : « me preocupa perder… ».|Great: subjunctive “pierda” after “me preocupa que”. Or more simply: “me preocupa perder…”.
    1 Sí, mi otro avión se va.|Oui, mon autre avion s’en va.|Yes, my other plane is leaving.|On comprend. Le mot juste : « conexión ».|Understandable. The right word: “conexión”.
    0 Sí, ¿cuántos pilotos caben?|Oui, combien de pilotes tiennent ici ?|Yes, how many pilots fit in here?|Parle plutôt de ta correspondance.|Talk about your connection instead.
    P Entiendo. ¿A qué hora sale el otro vuelo?|Je comprends. À quelle heure part l’autre vol ?|I see. What time does the other flight leave?
    2 A las nueve y media, y nosotros llegamos a las nueve.|À neuf heures et demie, et nous arrivons à neuf heures.|At half past nine, and we land at nine.|Deux horaires clairs : il comprend tout de suite.|Two clear times: he gets it straight away.
    1 Es a nueve y media.|C’est à neuf et demie.|It is at nine and a half.|Avec l’article : « a las nueve y media ».|With the article: “a las nueve y media”.
    0 Sale hace dos años.|Il part il y a deux ans.|It leaves two years ago.|« Hace » parle du passé.|“Hace” refers to the past.
    P Va muy justo. ¿Lleva equipaje facturado?|C’est très juste. Vous avez des bagages en soute ?|That’s very tight. Do you have checked luggage?
    2 No, solo llevo esta mochila.|Non, je n’ai que ce sac à dos.|No, I only have this backpack.|Bonne nouvelle, et bien dite !|Good news, and well said!
    1 No, solo mochila mía.|Non, seulement sac à dos à moi.|No, only backpack mine.|« Solo llevo mi mochila ».|“Solo llevo mi mochila”.
    0 Sí, llevo una factura.|Oui, j’ai une facture.|Yes, I have an invoice.|« Facturado » = enregistré ; « factura » = facture.|“Facturado” = checked in; “factura” = invoice.
    P Mejor. Puedo pedir que lo dejen salir primero.|Tant mieux. Je peux demander qu’on vous laisse sortir en premier.|Better. I can ask them to let you off first.
    2 Se lo agradecería muchísimo.|Je vous en serais très reconnaissant.|I’d be extremely grateful.|Conditionnel et superlatif : très élégant.|Conditional plus superlative: very elegant.
    1 Sí, quiero salir primero.|Oui, je veux sortir en premier.|Yes, I want to get off first.|Correct, mais remercie : « se lo agradezco ».|Correct, but say thank you: “se lo agradezco”.
    0 ¿Salir? ¿Ahora mismo?|Sortir ? Là, maintenant ?|Get off? Right now?|À l’atterrissage, pas à dix mille mètres !|After landing, not at ten thousand metres!
    P Y si no llegara a tiempo, la compañía le pagaría el hotel.|Et si vous n’arriviez pas à temps, la compagnie vous paierait l’hôtel.|And if you didn’t make it in time, the airline would pay for your hotel.
    2 Qué alivio. ¿A quién tendría que dirigirme?|Quel soulagement. À qui devrais-je m’adresser ?|What a relief. Who would I need to speak to?|Parfait : tu réagis, puis tu demandes la marche à suivre.|Perfect: you react, then ask what to do.
    1 ¿Dónde está el hotel?|Où est l’hôtel ?|Where is the hotel?|Question correcte ; demande d’abord à qui t’adresser.|Correct question; first ask who to speak to.
    0 No, prefiero dormir en el avión.|Non, je préfère dormir dans l’avion.|No, I’d rather sleep on the plane.|L’avion repart, lui !|The plane is leaving again!
    F Al mostrador de la compañía. Pero tranquilo: el piloto dice que estamos ganando tiempo.|Au comptoir de la compagnie. Mais rassurez-vous : le pilote dit qu’on rattrape du temps.|The airline desk. But don’t worry: the pilot says we’re making up time.`);
})();
