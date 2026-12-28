// Conversations 3D (4) : boulangerie, école, banque, hôpital. Format : voir simulations-16.js.
(function () {
  const N = window.sim3d;

  // ------------------------------------------------------- boulangerie
  N('panaderia-tarta-3d', 'A2', '🇪🇸', '🎂', 'es-ES', 'Oviedo', 'panaderia', 'Commander un gâteau|Ordering a cake', 'Encargar una tarta',
    'Ta sœur fête ses trente ans samedi. Tu commandes le gâteau.|Your sister turns thirty on Saturday. You order the cake.', 'Choisir le gâteau, le message et l’heure de retrait.|Choose the cake, the message and the pick-up time.', 'Covadonga|👩🏼‍🍳|pâtissière|pastry chef', `
    V la tarta|le gâteau, la tarte|cake|🎂; encargar|commander (à l’avance)|to order (in advance)|📝; la nata|la crème (Espagne)|cream (Spain)|🍦; la capa|la couche|layer|🍰; recoger|passer prendre|to pick up|🛍️; la vela|la bougie|candle|🕯️
    P Hola, buenas. ¿Qué desea?|Bonjour. Que désirez-vous ?|Hello. What would you like?
    2 Quiero encargar una tarta de cumpleaños para el sábado.|Je voudrais commander un gâteau d’anniversaire pour samedi.|I’d like to order a birthday cake for Saturday.|« Encargar » : commander à l’avance. Parfait.|“Encargar”: to order in advance. Perfect.
    1 Quiero una tarta cumpleaños en sábado.|Je veux un gâteau anniversaire en samedi.|I want a birthday cake in Saturday.|« Una tarta de cumpleaños para el sábado ».|“Una tarta de cumpleaños para el sábado”.
    0 Cumplo una tarta.|J’ai un gâteau de plus.|I’m turning one cake.|On « cumple » des années, pas des gâteaux !|You “cumples” years, not cakes!
    P ¡Qué bien! ¿Para cuántas personas?|Super ! Pour combien de personnes ?|Lovely! For how many people?
    2 Para doce, más o menos.|Pour douze, à peu près.|For twelve, more or less.|« Más o menos » : pratique pour estimer.|“Más o menos” is handy for estimates.
    1 Somos doce personas comen.|Nous sommes douze personnes mangent.|We are twelve people eat.|Plus simple : « para doce ».|Simpler: “para doce”.
    0 Para una persona con doce bocas.|Pour une personne avec douze bouches.|For one person with twelve mouths.|Un monstre gourmand ?|A greedy monster?
    P ¿La prefiere de chocolate o de nata con fresas?|Vous le préférez au chocolat ou à la crème et aux fraises ?|Would you prefer chocolate, or cream and strawberries?
    2 A mi hermana le gusta más el chocolate.|Ma sœur préfère le chocolat.|My sister prefers chocolate.|« A mi hermana le gusta más » : très bien construit.|“A mi hermana le gusta más”: very well built.
    1 Mi hermana gusta chocolate.|Ma sœur plaît chocolat.|My sister pleases chocolate.|« A mi hermana le gusta el chocolate ».|“A mi hermana le gusta el chocolate”.
    0 Prefiero nadar con fresas.|Je préfère nager avec des fraises.|I’d rather swim with strawberries.|« Nata », pas « nada » !|“Nata”, not “nada”!
    P Muy bien, dos capas de chocolate. ¿Escribo algo encima?|Très bien, deux couches de chocolat. J’écris quelque chose dessus ?|Very good, two layers of chocolate. Shall I write something on top?
    2 Sí: «Felices treinta, Clara».|Oui : « Joyeux trente ans, Clara ».|Yes: “Happy thirtieth, Clara”.|Chaleureux et court : idéal sur un gâteau.|Warm and short: ideal on a cake.
    1 Sí: «Bueno cumpleaños, Clara».|Oui : « Bon anniversaire, Clara ».|Yes: “Good birthday, Clara”.|On dit « feliz cumpleaños ».|Say “feliz cumpleaños”.
    0 Sí, la lista de la compra.|Oui, la liste des courses.|Yes, the shopping list.|Original, mais peu festif !|Original, but not very festive!
    P Precioso. ¿A qué hora la viene a recoger?|Très joli. À quelle heure passez-vous le prendre ?|Lovely. What time will you pick it up?
    2 A las cinco. ¿Tengo que pagar algo ahora?|À cinq heures. Dois-je payer quelque chose maintenant ?|At five. Do I have to pay something now?|Tu anticipes l’acompte : très bien.|You’re thinking ahead to the deposit: very good.
    1 Son las cinco. ¿Pago?|Il est cinq heures. Je paie ?|It’s five. I pay?|Rendez-vous : « a las cinco ».|For an appointment: “a las cinco”.
    0 No la recojo, es muy pesada.|Je ne le ramasse pas, il est trop lourd.|I won’t pick it up, it’s too heavy.|« Recoger » = passer prendre.|“Recoger” means to collect.
    F No, paga el sábado. ¡Le regalo las velas!|Non, vous paierez samedi. Je vous offre les bougies !|No, pay on Saturday. The candles are a gift!`);

  N('panaderia-oficio-3d', 'B1', '🇨🇱', '👨‍🍳', 'es-CL', 'Chillán', 'panaderia', 'Un matin d’apprenti|An apprentice’s morning', 'Aprendiz de panadero',
    'Il est cinq heures du matin. Le patron t’apprend à faire le pain.|It’s five in the morning. The boss is teaching you to make bread.', 'Suivre les étapes et poser des questions.|Follow the steps and ask questions.', 'Don Lucho|👴🏻|maître boulanger|master baker', `
    V la harina|la farine|flour|🌾; la masa|la pâte|dough|🫓; amasar|pétrir|to knead|👐; la levadura|la levure|yeast|🫧; el horno|le four|oven|🔥; la corteza|la croûte|crust|🥖
    P Llegaste temprano, así me gusta. ¿Has amasado alguna vez?|Tu es arrivé tôt, c’est bien. Tu as déjà pétri ?|You’re early, I like that. Have you ever kneaded?
    2 Solo una vez, con mi abuela, cuando era niño.|Une seule fois, avec ma grand-mère, quand j’étais petit.|Just once, with my grandmother, when I was a child.|« Cuando era niño » : l’imparfait du souvenir. Au féminin : « niña ».|“Cuando era niño”: the imperfect for memories. Feminine: “niña”.
    1 Una vez, cuando fui niño con abuela.|Une fois, quand je fus enfant avec grand-mère.|Once, when I was child with grandma.|Pour décrire l’enfance : « cuando era niño ».|To describe childhood: “cuando era niño”.
    0 Sí, soy una masa.|Oui, je suis une pâte.|Yes, I’m a dough.|Tu vas la pétrir, pas l’être !|You’re going to knead it, not be it!
    P Buena escuela. Mezcla la harina, el agua y la levadura.|Bonne école. Mélange la farine, l’eau et la levure.|A good school. Mix the flour, water and yeast.
    2 ¿Cuánta agua echo? La masa está muy seca.|Combien d’eau je mets ? La pâte est très sèche.|How much water do I add? The dough is very dry.|Observation et question : un vrai apprenti.|Observation and question: a true apprentice.
    1 ¿Cuánto agua? Es seco.|Combien d’eau ? C’est sec.|How much water? It is dry.|« Agua » est féminin : « ¿cuánta agua? ».|“Agua” is feminine: “¿cuánta agua?”.
    0 ¿Mezclo también las llaves?|Je mélange aussi les clés ?|Do I mix in the keys too?|« Levadura », pas « llaves » !|“Levadura”, not “llaves”!
    P Un poco más, de a poquito. Ahora amasa sin miedo.|Un peu plus, petit à petit. Maintenant, pétris sans peur.|A bit more, little by little. Now knead without fear.
    2 ¿Hasta que quede lisa?|Jusqu’à ce qu’elle soit lisse ?|Until it’s smooth?|« Hasta que » + subjonctif : bravo !|“Hasta que” + subjunctive: well done!
    1 ¿Hasta la masa es lisa?|Jusqu’à la pâte est lisse ?|Until the dough is smooth?|« Hasta que esté lisa ».|“Hasta que esté lisa”.
    0 Me da miedo el pan.|Le pain me fait peur.|I’m scared of bread.|Courage, il ne mord pas !|Courage, it doesn’t bite!
    P Exacto. Ahora hay que dejarla descansar una hora.|Exact. Maintenant, il faut la laisser reposer une heure.|Exactly. Now we have to let it rest for an hour.
    2 Mientras tanto, ¿enciendo el horno?|En attendant, j’allume le four ?|Meanwhile, shall I turn on the oven?|Tu prends l’initiative : parfait.|You take the initiative: perfect.
    1 ¿Y yo qué hago? ¿Horno?|Et moi, je fais quoi ? Four ?|And what do I do? Oven?|« ¿Enciendo el horno? » est plus clair.|“¿Enciendo el horno?” is clearer.
    0 Yo también descanso una hora.|Moi aussi, je me repose une heure.|I’ll rest for an hour too.|Tentant, mais il y a du travail !|Tempting, but there’s work to do!
    P Sí, bien caliente, para que la corteza quede crujiente.|Oui, bien chaud, pour que la croûte soit croustillante.|Yes, nice and hot, so the crust turns out crispy.
    2 Ahora entiendo por qué su pan es el mejor del barrio.|Je comprends maintenant pourquoi votre pain est le meilleur du quartier.|Now I understand why your bread is the best in the neighbourhood.|Un compliment sincère et bien tourné.|A sincere, well-turned compliment.
    1 Su pan es más mejor.|Votre pain est plus meilleur.|Your bread is more better.|« Mejor » suffit, sans « más ».|“Mejor” is enough, without “más”.
    0 No me gusta el ruido de la corteza.|Je n’aime pas le bruit de la croûte.|I don’t like the noise of the crust.|Le croustillant, c’est le meilleur !|Crunch is the best part!
    F ¡Ja! El secreto es la paciencia. Mañana, a la misma hora.|Ha ! Le secret, c’est la patience. Demain, à la même heure.|Ha! The secret is patience. Tomorrow, same time.`);

  // ------------------------------------------------------- école
  N('escuela-material-3d', 'A1', '🇨🇴', '✏️', 'es-CO', 'Cali', 'escuela', 'Où est mon cahier ?|Where’s my notebook?', '¿Dónde está mi cuaderno?',
    'La classe commence et tu as oublié tes affaires.|Class is starting and you’ve forgotten your things.', 'Demander et emprunter du matériel scolaire.|Ask for and borrow school supplies.', 'Profe Lina|👩🏽‍🏫|professeure|teacher', `
    V el cuaderno|le cahier|notebook|📓; el lápiz|le crayon|pencil|✏️; el borrador|la gomme (Amérique)|eraser|🧽; la tarea|les devoirs|homework|📝; el pizarrón|le tableau (Amérique)|board|🟩; prestar|prêter|to lend|🤲
    P Buenos días. Abran el cuaderno, por favor.|Bonjour. Ouvrez le cahier, s’il vous plaît.|Good morning. Open your notebooks, please.
    2 Profe, no tengo mi cuaderno.|Madame, je n’ai pas mon cahier.|Miss, I don’t have my notebook.|« Profe » : affectueux et courant.|“Profe”: friendly and common.
    1 Profe, no cuaderno.|Madame, pas cahier.|Miss, no notebook.|Ajoute « tengo ».|Add “tengo”.
    0 Profe, soy un cuaderno.|Madame, je suis un cahier.|Miss, I am a notebook.|« Tengo » = j’ai ; « soy » = je suis.|“Tengo” is I have; “soy” is I am.
    P No importa. ¿Dónde está?|Ce n’est pas grave. Où est-il ?|Never mind. Where is it?
    2 Está en mi casa, en la mesa.|Il est chez moi, sur la table.|It’s at home, on the table.|« Está en » pour situer : parfait.|“Está en” for location: perfect.
    1 Es en mi casa.|C’est dans ma maison.|It is in my house.|Pour un lieu, utilise « está ».|For location, use “está”.
    0 Está muy cansado.|Il est très fatigué.|It’s very tired.|Un cahier fatigué ? Dis où il est !|A tired notebook? Say where it is!
    P Toma esta hoja. ¿Tienes lápiz?|Prends cette feuille. Tu as un crayon ?|Take this sheet. Do you have a pencil?
    2 No. ¿Me presta uno, por favor?|Non. Vous m’en prêtez un, s’il vous plaît ?|No. Could you lend me one, please?|« ¿Me presta…? » : phrase clé pour emprunter.|“¿Me presta…?”: the key phrase for borrowing.
    1 No. Dame lápiz.|Non. Donne-moi crayon.|No. Give me pencil.|Plus poli : « ¿me presta un lápiz? ».|More polite: “¿me presta un lápiz?”.
    0 Sí, tengo un elefante.|Oui, j’ai un éléphant.|Yes, I have an elephant.|Difficile d’écrire avec !|Hard to write with!
    P Claro. Escribe la fecha: hoy es lunes.|Bien sûr. Écris la date : aujourd’hui, c’est lundi.|Of course. Write the date: today is Monday.
    2 ¿Cómo se escribe «miércoles»?|Comment s’écrit « miércoles » ?|How do you spell “miércoles”?|« ¿Cómo se escribe…? » : à garder toujours en tête.|“¿Cómo se escribe…?”: always keep it in mind.
    1 ¿Cómo escribo miércoles palabra?|Comment j’écris mercredi mot ?|How do I write Wednesday word?|Plus naturel : « ¿cómo se escribe? ».|More natural: “¿cómo se escribe?”.
    0 Hoy es verano lunes.|Aujourd’hui, c’est été lundi.|Today is summer Monday.|Juste le jour et la date.|Just the day and the date.
    P Miércoles: con acento en la e. ¿Alguna otra pregunta?|Miércoles : avec un accent sur le e. Une autre question ?|Miércoles: with an accent on the e. Any other questions?
    2 Sí. ¿Hay tarea para mañana?|Oui. Il y a des devoirs pour demain ?|Yes. Is there homework for tomorrow?|Tes camarades te regardent de travers, mais c’est juste !|Your classmates are glaring at you, but it’s correct!
    1 ¿Tarea mañana?|Devoirs demain ?|Homework tomorrow?|Compris. Avec « hay » : « ¿hay tarea? ».|Understood. With “hay”: “¿hay tarea?”.
    0 No, ya terminé la escuela.|Non, j’ai déjà fini l’école.|No, I’ve already finished school.|La classe vient de commencer !|Class has just begun!
    F Sí, pero poquita. ¡Y mañana trae tu cuaderno!|Oui, mais très peu. Et demain, apporte ton cahier !|Yes, but just a little. And bring your notebook tomorrow!`);

  N('escuela-examen-3d', 'A2', '🇪🇸', '📝', 'es-ES', 'Alicante', 'escuela', 'Après l’examen|After the exam', 'Después del examen',
    'Tu viens de rendre ta copie. Ton camarade veut tout savoir.|You’ve just handed in your paper. Your classmate wants to know everything.', 'Raconter comment s’est passé l’examen.|Say how the exam went.', 'Hugo|👦🏻|camarade de classe|classmate', `
    V el examen|l’examen|exam|📝; aprobar|réussir (un examen)|to pass|✅; suspender|échouer (Espagne)|to fail (Spain)|❌; la nota|la note|mark, grade|💯; los nervios|le trac, les nerfs|nerves|😬; repasar|réviser|to revise|📚
    P ¡Por fin! ¿Qué tal te ha salido?|Enfin ! Comment ça s’est passé ?|At last! How did it go?
    2 Bastante bien, pero la última pregunta era difícil.|Assez bien, mais la dernière question était difficile.|Quite well, but the last question was hard.|Nuance et imparfait descriptif : très bien.|Nuance and a descriptive imperfect: very good.
    1 Bien, pero última pregunta fue mucho difícil.|Bien, mais dernière question fut beaucoup difficile.|Good, but last question was much difficult.|« La última pregunta era muy difícil ».|“La última pregunta era muy difícil”.
    0 He salido por la puerta.|Je suis sorti par la porte.|I came out through the door.|« ¿Qué tal te ha salido? » = ça a marché ?|“¿Qué tal te ha salido?” means how did it go?
    P A mí también me ha costado. ¿Qué has puesto?|Pour moi aussi, c’était dur. Tu as mis quoi ?|I found it hard too. What did you put?
    2 He escrito sobre mi último viaje.|J’ai écrit sur mon dernier voyage.|I wrote about my last trip.|Passé composé régulier d’Espagne, participe irrégulier juste.|The present perfect used in Spain, with the right irregular participle.
    1 He escribido mi viaje.|J’ai écrivu mon voyage.|I have writed my trip.|Participe irrégulier : « escrito ».|Irregular participle: “escrito”.
    0 He puesto la mesa.|J’ai mis la table.|I laid the table.|Il parle de ta réponse !|He means your answer!
    P ¡Buena idea! Yo tenía muchos nervios.|Bonne idée ! Moi, j’avais le trac.|Good idea! I was really nervous.
    2 Yo también, casi no he dormido esta noche.|Moi aussi, je n’ai presque pas dormi cette nuit.|Me too, I hardly slept last night.|« Casi no » : presque pas. Naturel.|“Casi no”: hardly. Natural.
    1 Yo también, no duermo nada ayer.|Moi aussi, je ne dors rien hier.|Me too, I sleep nothing yesterday.|Au passé : « no he dormido nada ».|In the past: “no he dormido nada”.
    0 Los nervios están en la mochila.|Les nerfs sont dans le sac.|The nerves are in the backpack.|Range-les bien, alors !|Pack them away, then!
    P ¿Crees que vamos a aprobar?|Tu crois qu’on va réussir ?|Do you think we’ll pass?
    2 Creo que sí. Hemos repasado muchísimo.|Je crois que oui. On a énormément révisé.|I think so. We revised a lot.|« Creo que sí » : la réponse modèle.|“Creo que sí”: the model answer.
    1 Sí creo.|Oui crois.|Yes think.|L’expression : « creo que sí ».|The expression: “creo que sí”.
    0 No creo en los fantasmas.|Je ne crois pas aux fantômes.|I don’t believe in ghosts.|Moi non plus, mais l’examen existe !|Neither do I, but the exam is real!
    P Pues vamos a celebrarlo. ¿Un helado?|Alors allons fêter ça. Une glace ?|Then let’s celebrate. Ice cream?
    2 ¡Venga! Pero esta vez invito yo.|Allez ! Mais cette fois, c’est moi qui invite.|Come on! But this time it’s on me.|« Invito yo » : le pronom après insiste.|“Invito yo”: the pronoun after adds emphasis.
    1 Sí, yo pago el tuyo.|Oui, je paie la tienne.|Yes, I’ll pay for yours.|Correct ! « Invito yo » est plus idiomatique.|Correct! “Invito yo” is more idiomatic.
    0 Celebro que no hay helado.|Je me réjouis qu’il n’y ait pas de glace.|I’m glad there’s no ice cream.|Dommage, il fait si chaud !|A pity, it’s so hot!
    F ¡Trato hecho! Y prohibido hablar de gramática.|Marché conclu ! Et interdit de parler de grammaire.|Deal! And no talking about grammar.`);

  N('escuela-debate-3d', 'B2', '🇺🇾', '📱', 'es-UY', 'Montevideo', 'escuela', 'Téléphones en classe|Phones in class', 'Celulares en el aula',
    'Le lycée veut interdire les téléphones. Tu représentes les élèves.|The school wants to ban phones. You represent the students.', 'Argumenter, concéder et proposer un compromis.|Argue, concede and propose a compromise.', 'Washington|👨🏻‍🏫|proviseur|headteacher', `
    V prohibir|interdire|to ban|🚫; el aula|la salle de classe|classroom|🏫; distraerse|se distraire|to get distracted|😵; la medida|la mesure|measure|📏; el acuerdo|l’accord|agreement|🤝; a condición de que|à condition que|on condition that|📌
    P Pasá, sentate. Sé que no están de acuerdo con la medida.|Entre, assieds-toi. Je sais que vous n’êtes pas d’accord avec la mesure.|Come in, sit down. I know you disagree with the measure.
    2 Entendemos la preocupación, pero prohibirlos del todo nos parece excesivo.|Nous comprenons l’inquiétude, mais les interdire totalement nous semble excessif.|We understand the concern, but banning them completely seems excessive.|Concéder avant de contester : bonne stratégie.|Conceding before objecting: good strategy.
    1 Prohibir todo es demasiado, pensamos.|Tout interdire, c’est trop, pensons-nous.|Banning everything is too much, we think.|Clair. Ajoute une concession : « entendemos… pero… ».|Clear. Add a concession: “entendemos… pero…”.
    0 Mi celular está de acuerdo con usted.|Mon téléphone est d’accord avec vous.|My phone agrees with you.|Il te faut des arguments !|You need arguments!
    P Los profesores se quejan de que los alumnos se distraen.|Les professeurs se plaignent que les élèves se distraient.|Teachers complain that students get distracted.
    2 Es cierto, aunque también se usan para buscar información.|C’est vrai, même s’ils servent aussi à chercher des informations.|That’s true, although they’re also used to look things up.|« Aunque » oppose avec élégance.|“Aunque” contrasts elegantly.
    1 Sí, pero celulares son útiles para informaciones.|Oui, mais téléphones sont utiles pour informations.|Yes, but phones are useful for informations.|« Los celulares son útiles para buscar información ».|“Los celulares son útiles para buscar información”.
    0 Los profesores también se quejan del café.|Les professeurs se plaignent aussi du café.|Teachers complain about the coffee too.|Vrai peut-être, mais hors sujet.|Maybe true, but off topic.
    P ¿Y qué proponés vos, concretamente?|Et que proposes-tu, concrètement ?|And what do you propose, concretely?
    2 Que se guarden en una caja y se usen solo cuando el profesor lo pida.|Qu’on les range dans une boîte et qu’on ne les utilise que quand le professeur le demande.|That they be kept in a box and used only when the teacher asks.|Trois subjonctifs bien placés !|Three well-placed subjunctives!
    1 Propongo que los celulares están en una caja.|Je propose que les téléphones sont dans une boîte.|I propose that phones are in a box.|Après « propongo que » : « estén ».|After “propongo que”: “estén”.
    0 Propongo más recreo.|Je propose plus de récréation.|I propose more break time.|Populaire, mais ça ne règle rien.|Popular, but it solves nothing.
    P No está mal. ¿Y si alguien no cumple?|Pas mal. Et si quelqu’un ne respecte pas la règle ?|Not bad. And if someone breaks the rule?
    2 Lo perdería por ese día; así cada uno se haría responsable.|Il en serait privé pour la journée ; ainsi, chacun serait responsable.|They’d lose it for the day; that way everyone would be responsible.|Conditionnel d’hypothèse : très convaincant.|Hypothetical conditional: very convincing.
    1 Entonces él no tiene celular un día.|Alors il n’a pas de téléphone un jour.|Then he has no phone one day.|Bien. Au conditionnel : « se quedaría sin celular ».|Good. In the conditional: “se quedaría sin celular”.
    0 Le regalamos otro.|On lui en offre un autre.|We give them another one.|Étrange punition !|A strange punishment!
    P Podría aceptarlo, a condición de que lo evaluemos en junio.|Je pourrais l’accepter, à condition qu’on l’évalue en juin.|I could accept that, on condition that we review it in June.
    2 Nos parece justo. ¿Lo dejamos por escrito?|Cela nous semble juste. On le met par écrit ?|That seems fair. Shall we put it in writing?|Conclure par écrit : digne d’un négociateur.|Closing in writing: worthy of a negotiator.
    1 Sí, justo. Escribimos.|Oui, juste. Écrivons.|Yes, fair. We write.|« ¿Lo ponemos por escrito? » est plus complet.|“¿Lo ponemos por escrito?” is more complete.
    0 En junio hace frío.|En juin, il fait froid.|It’s cold in June.|Exact en Uruguay, mais réponds à l’offre !|True in Uruguay, but answer the offer!
    F Dale. Así da gusto discutir. Avisales a tus compañeros.|D’accord. C’est un plaisir de débattre ainsi. Préviens tes camarades.|All right. It’s a pleasure to debate like this. Tell your classmates.`);

  // ------------------------------------------------------- banque
  N('banco-cajero-3d', 'A2', '🇲🇽', '💳', 'es-MX', 'Oaxaca', 'banco', 'Le distributeur a avalé ma carte|The cash machine kept my card', 'El cajero se tragó mi tarjeta',
    'Tu retirais de l’argent quand le distributeur a gardé ta carte.|You were taking out money when the machine kept your card.', 'Expliquer le problème et récupérer ta carte.|Explain the problem and get your card back.', 'Itzel|👩🏽‍💼|conseillère|bank clerk', `
    V el cajero automático|le distributeur|cash machine|🏧; la tarjeta|la carte|card|💳; tragarse|avaler|to swallow|😮; retirar dinero|retirer de l’argent|to withdraw money|💵; la contraseña|le code, le mot de passe|PIN, password|🔐; bloquear|bloquer|to block|⛔
    P Buenas tardes. Dígame, ¿en qué le ayudo?|Bonjour. Dites-moi, en quoi puis-je vous aider ?|Good afternoon. How can I help you?
    2 El cajero se tragó mi tarjeta.|Le distributeur a avalé ma carte.|The cash machine swallowed my card.|« Se tragó » : exactement ce que disent les gens.|“Se tragó”: exactly what people say.
    1 El cajero come mi tarjeta.|Le distributeur mange ma carte.|The machine eats my card.|Amusant et clair ! Au passé : « se tragó ».|Funny and clear! In the past: “se tragó”.
    0 El cajero es muy guapo.|Le caissier est très beau.|The cashier is very handsome.|Il s’agit du distributeur…|It’s about the cash machine…
    P Qué pena. ¿Cuándo pasó?|C’est embêtant. Quand est-ce arrivé ?|I’m sorry. When did it happen?
    2 Hace cinco minutos, mientras retiraba dinero.|Il y a cinq minutes, pendant que je retirais de l’argent.|Five minutes ago, while I was taking out money.|« Hace » + durée et imparfait : parfait.|“Hace” + time and the imperfect: perfect.
    1 Cinco minutos antes, yo saco dinero.|Cinq minutes avant, je sors argent.|Five minutes before, I take money.|« Hace cinco minutos ».|“Hace cinco minutos”.
    0 Mañana por la noche.|Demain soir.|Tomorrow night.|Ça s’est déjà passé !|It’s already happened!
    P ¿Escribió mal la contraseña?|Vous vous êtes trompé de code ?|Did you enter the wrong PIN?
    2 Sí, me equivoqué tres veces.|Oui, je me suis trompé trois fois.|Yes, I got it wrong three times.|« Equivocarse » au passé : très bien.|“Equivocarse” in the past: very good.
    1 Sí, tres veces mal.|Oui, trois fois mal.|Yes, three times wrong.|Avec un verbe : « me equivoqué ».|With a verb: “me equivoqué”.
    0 Mi contraseña es 1234.|Mon code est 1234.|My PIN is 1234.|Ne donne jamais ton code, même à la banque !|Never give your PIN, not even to the bank!
    P Por eso se bloqueó. ¿Trae su pasaporte?|C’est pour ça qu’elle s’est bloquée. Vous avez votre passeport ?|That’s why it was blocked. Do you have your passport?
    2 Sí, aquí lo tiene.|Oui, le voici.|Yes, here it is.|Le pronom « lo » remplace « el pasaporte ».|The pronoun “lo” replaces “el pasaporte”.
    1 Sí, aquí está la pasaporte.|Oui, voilà la passeport.|Yes, here is the passport.|Masculin : « el pasaporte ».|Masculine: “el pasaporte”.
    0 No, el pasaporte me trae a mí.|Non, c’est le passeport qui m’amène.|No, the passport brings me.|« ¿Trae…? » = avez-vous sur vous… ?|“¿Trae…?” means do you have… with you?
    P Gracias. Aquí está su tarjeta, ya funciona.|Merci. Voici votre carte, elle marche déjà.|Thank you. Here’s your card, it works now.
    2 ¡Qué alivio! Voy a memorizar bien el número.|Quel soulagement ! Je vais bien mémoriser le code.|What a relief! I’m going to memorise the number properly.|Futur proche et bonne résolution.|Near future and a good resolution.
    1 Bien. Memorizo mañana.|Bien. Je mémorise demain.|Good. I memorise tomorrow.|Mieux vaut aujourd’hui !|Better do it today!
    0 Voy a escribir el número en la tarjeta.|Je vais écrire le code sur la carte.|I’ll write the number on the card.|Surtout pas !|Definitely not!
    F Eso es lo más seguro. ¡Que tenga buen día!|C’est le plus sûr. Bonne journée !|That’s the safest thing. Have a good day!`);

  N('banco-prestamo-3d', 'B2', '🇨🇴', '🏠', 'es-CO', 'Medellín', 'banco', 'Demander un prêt|Asking for a loan', 'Pedir un préstamo',
    'Tu veux ouvrir un petit café et il te manque de l’argent.|You want to open a small café and you’re short of money.', 'Présenter ton projet et négocier les conditions.|Present your project and negotiate terms.', 'Doctor Restrepo|👨🏼‍💼|directeur d’agence|branch manager', `
    V el préstamo|le prêt|loan|💰; los intereses|les intérêts|interest|📈; el plazo|le délai, la durée|term, deadline|📆; los ingresos|les revenus|income|💵; el aval|la garantie|guarantee|🛡️; la cuota mensual|la mensualité|monthly payment|🗓️
    P Siga, por favor. Cuénteme de su proyecto.|Entrez, je vous en prie. Parlez-moi de votre projet.|Come in, please. Tell me about your project.
    2 Quisiera abrir un café especializado y necesito financiar los equipos.|J’aimerais ouvrir un café spécialisé et j’ai besoin de financer l’équipement.|I’d like to open a speciality café and I need to finance the equipment.|« Quisiera » et un besoin précis : professionnel.|“Quisiera” and a precise need: professional.
    1 Quiero abrir café y no tengo dinero.|Je veux ouvrir café et je n’ai pas d’argent.|I want to open café and I have no money.|Honnête ! « Necesito financiación para… » rassure plus.|Honest! “Necesito financiación para…” is more reassuring.
    0 Mi proyecto es seguir la calle.|Mon projet est de suivre la rue.|My project is to follow the street.|En Colombie, « siga » = entrez !|In Colombia, “siga” means come in!
    P ¿De cuánto estaríamos hablando?|De combien parlerions-nous ?|How much would we be talking about?
    2 De unos treinta millones de pesos, a devolver en cuatro años.|D’environ trente millions de pesos, remboursables en quatre ans.|Around thirty million pesos, to be repaid over four years.|Montant et durée d’un coup : très clair.|Amount and term in one go: very clear.
    1 Treinta millones, cuatro años pago.|Trente millions, quatre ans je paie.|Thirty million, four years I pay.|« A devolver en cuatro años ».|“A devolver en cuatro años”.
    0 De todo lo que tenga en la caja fuerte.|De tout ce que vous avez dans le coffre.|Everything you have in the safe.|On dirait un hold-up !|That sounds like a robbery!
    P ¿Y cómo piensa garantizar el pago?|Et comment comptez-vous garantir le paiement ?|And how do you plan to guarantee payment?
    2 Tengo ahorros, y mi hermano estaría dispuesto a ser mi aval.|J’ai des économies, et mon frère serait prêt à se porter garant.|I have savings, and my brother would be willing to act as guarantor.|« Estar dispuesto a » : solide.|“Estar dispuesto a”: solid.
    1 Mi hermano paga si yo no.|Mon frère paie si moi non.|My brother pays if I don’t.|L’idée y est. Le mot juste : « aval ».|The idea is there. The right word: “aval”.
    0 Con una promesa y un café.|Avec une promesse et un café.|With a promise and a coffee.|Charmant, mais la banque veut plus.|Charming, but the bank wants more.
    P Le ofrecemos un interés del catorce por ciento anual.|Nous vous proposons un intérêt de quatorze pour cent par an.|We can offer you fourteen per cent annual interest.
    2 Otra entidad me ofrece el doce. ¿Podrían igualarlo?|Un autre établissement me propose douze. Pourriez-vous vous aligner ?|Another bank offers me twelve. Could you match it?|Faire jouer la concurrence : excellent.|Playing the competition: excellent.
    1 Es mucho. Quiero doce.|C’est beaucoup. Je veux douze.|It’s a lot. I want twelve.|Justifie : « otro banco me ofrece el doce ».|Justify it: “otro banco me ofrece el doce”.
    0 No me interesa el interés.|L’intérêt ne m’intéresse pas.|I’m not interested in interest.|Joli jeu de mots, mais il coûte cher !|Nice pun, but it’s costly!
    P Podríamos dejarlo en doce y medio si abre la cuenta con nosotros.|Nous pourrions le fixer à douze et demi si vous ouvrez le compte chez nous.|We could set it at twelve and a half if you open the account with us.
    2 Me parece razonable. ¿Hay alguna penalización por pago anticipado?|Cela me semble raisonnable. Y a-t-il une pénalité en cas de remboursement anticipé ?|That seems reasonable. Is there any penalty for early repayment?|La question que tout bon emprunteur pose.|The question every good borrower asks.
    1 Bien. ¿Puedo pagar antes sin problema?|Bien. Je peux payer avant sans problème ?|Good. Can I pay earlier without a problem?|Très bien ! « Pago anticipado » est le terme exact.|Very good! “Pago anticipado” is the exact term.
    0 Prefiero doce y tres cuartos.|Je préfère douze trois quarts.|I’d prefer twelve and three quarters.|C’est plus cher !|That’s more expensive!
    F Ninguna. Le preparo los documentos, y resérveme una mesa en su café.|Aucune. Je vous prépare les documents, et réservez-moi une table dans votre café.|None. I’ll prepare the documents, and save me a table in your café.`);

  // ------------------------------------------------------- hôpital
  N('hospital-visita-3d', 'A1', '🇵🇾', '💐', 'es-PY', 'Asunción', 'hospital', 'Rendre visite à un ami|Visiting a friend', 'Una visita',
    'Ton ami Ramón est à l’hôpital. Tu arrives avec des fleurs.|Your friend Ramón is in hospital. You arrive with flowers.', 'Demander la chambre et les heures de visite.|Ask for the room and visiting hours.', 'Lourdes|👩🏽‍⚕️|infirmière à l’accueil|nurse at reception', `
    V la visita|la visite|visit|💐; la habitación|la chambre|room|🛏️; el piso|l’étage|floor|🏢; el ascensor|l’ascenseur|lift|🛗; el enfermero|l’infirmier|nurse|🧑‍⚕️; la flor|la fleur|flower|🌸
    P Buenas tardes. ¿A quién busca?|Bonjour. Qui cherchez-vous ?|Good afternoon. Who are you looking for?
    2 Busco a mi amigo Ramón Duarte.|Je cherche mon ami Ramón Duarte.|I’m looking for my friend Ramón Duarte.|Avec une personne : « busco a ». Bravo !|With a person: “busco a”. Well done!
    1 Busco mi amigo Ramón.|Je cherche mon ami Ramón.|I look for my friend Ramón.|Ajoute « a » : « busco a mi amigo ».|Add “a”: “busco a mi amigo”.
    0 Busco mis zapatos.|Je cherche mes chaussures.|I’m looking for my shoes.|« ¿A quién? » demande une personne.|“¿A quién?” asks about a person.
    P Un momento… Está en la habitación doscientos cinco.|Un instant… Il est dans la chambre deux cent cinq.|One moment… He’s in room two hundred and five.
    2 ¿En qué piso está?|À quel étage est-ce ?|What floor is that on?|« Piso » : étage. Bonne question.|“Piso” means floor. Good question.
    1 ¿Qué piso es la habitación?|Quel étage est la chambre ?|What floor is the room?|« ¿En qué piso está? ».|“¿En qué piso está?”.
    0 Tengo doscientos cinco años.|J’ai deux cent cinq ans.|I’m two hundred and five years old.|Félicitations ! Mais c’est la chambre.|Congratulations! But that’s the room.
    P En el segundo. El ascensor está a la derecha.|Au deuxième. L’ascenseur est à droite.|On the second. The lift is on the right.
    2 Gracias. ¿Hasta qué hora son las visitas?|Merci. Les visites, c’est jusqu’à quelle heure ?|Thank you. What time do visits end?|« ¿Hasta qué hora? » : parfait.|“¿Hasta qué hora?”: perfect.
    1 Gracias. ¿Cuándo termina visita?|Merci. Quand finit visite ?|Thanks. When does visit end?|Avec l’article : « la visita ».|With the article: “la visita”.
    0 Yo siempre tengo la derecha.|J’ai toujours la droite.|I always have the right.|« A la derecha » : c’est une direction.|“A la derecha” is a direction.
    P Hasta las siete. ¿Son para él las flores?|Jusqu’à sept heures. Les fleurs sont pour lui ?|Until seven. Are the flowers for him?
    2 Sí, ¿puedo llevarlas a la habitación?|Oui, je peux les apporter dans la chambre ?|Yes, can I take them to the room?|« ¿Puedo…? » + pronom « las » : bravo.|“¿Puedo…?” + pronoun “las”: well done.
    1 Sí, flores para Ramón. ¿Sí?|Oui, fleurs pour Ramón. Oui ?|Yes, flowers for Ramón. Yes?|Demande : « ¿puedo llevarlas? ».|Ask: “¿puedo llevarlas?”.
    0 No, son para comer.|Non, elles sont à manger.|No, they’re to eat.|Les fleurs sont pour Ramón !|The flowers are for Ramón!
    P Sí, claro. Él está mucho mejor hoy.|Oui, bien sûr. Il va beaucoup mieux aujourd’hui.|Yes, of course. He’s much better today.
    2 ¡Qué buena noticia! Muchas gracias.|Quelle bonne nouvelle ! Merci beaucoup.|What good news! Thank you very much.|« ¡Qué buena noticia! » : à retenir.|“¡Qué buena noticia!”: one to remember.
    1 Es buena. Gracias.|C’est bonne. Merci.|Is good. Thanks.|« ¡Qué bien! » ou « ¡qué buena noticia! ».|“¡Qué bien!” or “¡qué buena noticia!”.
    0 Yo soy mejor que él.|Je suis meilleur que lui.|I’m better than him.|« Está mejor » = il va mieux.|“Está mejor” means he feels better.
    F De nada. Hable bajito, por favor, que hay gente durmiendo.|De rien. Parlez doucement, s’il vous plaît, des gens dorment.|You’re welcome. Please speak softly, people are sleeping.`);

  N('hospital-tobillo-3d', 'A2', '🇪🇨', '🦶', 'es-EC', 'Cuenca', 'hospital', 'Une cheville tordue|A twisted ankle', 'Me torcí el tobillo',
    'Tu es tombé en randonnée dans les Andes. Ta cheville est gonflée.|You fell while hiking in the Andes. Your ankle is swollen.', 'Raconter l’accident et comprendre les conseils.|Explain the accident and understand the advice.', 'Doctora Vélez|👩🏻‍⚕️|médecin|doctor', `
    V el tobillo|la cheville|ankle|🦶; hinchado|gonflé|swollen|🎈; la radiografía|la radiographie|X-ray|🩻; el hielo|la glace|ice|🧊; la venda|le bandage|bandage|🩹; las muletas|les béquilles|crutches|🩼
    P A ver, ¿qué le pasó?|Voyons, que vous est-il arrivé ?|Let’s see, what happened to you?
    2 Me caí en la montaña y me torcí el tobillo.|Je suis tombé en montagne et je me suis tordu la cheville.|I fell in the mountains and twisted my ankle.|Deux verbes pronominaux au passé : parfait.|Two reflexive verbs in the past: perfect.
    1 Caí y mi tobillo está torcido.|Je tombai et ma cheville est tordue.|I fell and my ankle is twisted.|Bien compris. « Me caí » est plus naturel.|Well understood. “Me caí” is more natural.
    0 La montaña me pasó por encima.|La montagne m’est passée dessus.|The mountain ran over me.|C’est plutôt l’inverse !|Rather the other way round!
    P Está bastante hinchado. ¿Le duele si aprieto aquí?|C’est assez gonflé. Ça fait mal si j’appuie ici ?|It’s quite swollen. Does it hurt if I press here?
    2 ¡Ay! Sí, ahí me duele mucho.|Aïe ! Oui, là, ça me fait très mal.|Ouch! Yes, it really hurts there.|« Me duele » et le bon cri : ¡ay!|“Me duele” and the right cry: ¡ay!
    1 Sí, tengo dolor en este.|Oui, j’ai douleur dans celui-ci.|Yes, I have pain in this.|« Me duele ahí » est plus simple.|“Me duele ahí” is simpler.
    0 No, me gusta.|Non, j’aime bien.|No, I like it.|Vraiment ? Dis-lui si ça fait mal.|Really? Tell her if it hurts.
    P Vamos a hacer una radiografía. ¿Puede caminar?|On va faire une radio. Vous pouvez marcher ?|We’ll do an X-ray. Can you walk?
    2 Muy poco. No puedo apoyar el pie.|Très peu. Je ne peux pas poser le pied.|Very little. I can’t put weight on my foot.|« Apoyar el pie » : description précise.|“Apoyar el pie”: a precise description.
    1 Camino poco, pie malo.|Je marche peu, pied mauvais.|I walk little, bad foot.|« No puedo apoyar el pie ».|“No puedo apoyar el pie”.
    0 Sí, camino hasta Quito.|Oui, je marche jusqu’à Quito.|Yes, I’ll walk to Quito.|C’est à 450 kilomètres !|That’s 450 kilometres away!
    P Buenas noticias: no hay fractura. Póngase hielo y una venda.|Bonnes nouvelles : pas de fracture. Mettez de la glace et un bandage.|Good news: no fracture. Put on some ice and a bandage.
    2 ¿Cuántos días tengo que descansar?|Combien de jours dois-je me reposer ?|How many days do I have to rest?|« Tener que » + bonne question.|“Tener que” + a good question.
    1 ¿Yo descanso cuánto?|Moi je me repose combien ?|I rest how much?|« ¿Cuántos días tengo que descansar? ».|“¿Cuántos días tengo que descansar?”.
    0 Prefiero el helado de limón.|Je préfère la glace au citron.|I prefer lemon ice cream.|« Hielo » = glaçons ; « helado » = crème glacée.|“Hielo” is ice; “helado” is ice cream.
    P Una semana, con muletas. Y nada de montañas.|Une semaine, avec des béquilles. Et pas de montagne.|One week, with crutches. And no mountains.
    2 De acuerdo, entonces visitaré los museos.|D’accord, alors je visiterai les musées.|All right, then I’ll visit the museums.|Toujours positif, et au futur !|Always positive, and in the future tense!
    1 Bien, voy museos.|Bien, je vais musées.|Good, I go museums.|« Voy a los museos ».|“Voy a los museos”.
    0 ¿Puedo correr con las muletas?|Je peux courir avec les béquilles ?|Can I run with the crutches?|Repos, elle a dit !|Rest, she said!
    F ¡Buena idea! Cuenca tiene muchos. Que se mejore.|Bonne idée ! Cuenca en a beaucoup. Bon rétablissement.|Good idea! Cuenca has plenty. Get well soon.`);

  N('hospital-operacion-3d', 'B2', '🇪🇸', '🩺', 'es-ES', 'Santander', 'hospital', 'Avant l’opération|Before the operation', 'Antes de la operación',
    'Ton père doit être opéré demain. Tu veux comprendre et le rassurer.|Your father is having surgery tomorrow. You want to understand and reassure him.', 'Poser des questions précises au chirurgien.|Ask the surgeon precise questions.', 'Doctor Arce|👨🏻‍⚕️|chirurgien|surgeon', `
    V la operación|l’opération|operation|🏥; el riesgo|le risque|risk|⚠️; la anestesia|l’anesthésie|anaesthesia|💉; en ayunas|à jeun|on an empty stomach|🚫🍽️; el alta|la sortie (de l’hôpital)|discharge|🏠; la recuperación|la convalescence|recovery|🌱
    P Buenos días. Usted es familiar del paciente, ¿verdad?|Bonjour. Vous êtes de la famille du patient, n’est-ce pas ?|Good morning. You’re a relative of the patient, aren’t you?
    2 Así es. Quería saber en qué consiste exactamente la operación.|C’est exact. Je voulais savoir en quoi consiste exactement l’opération.|That’s right. I wanted to know exactly what the operation involves.|« Quería saber » adoucit ; « en qué consiste » précise.|“Quería saber” softens; “en qué consiste” is precise.
    1 Sí. ¿Qué hacen a mi padre?|Oui. Que faites-vous à mon père ?|Yes. What do you do to my father?|N’oublie pas le pronom : « ¿qué le van a hacer? ».|Don’t forget the pronoun: “¿qué le van a hacer?”.
    0 Sí, somos muy familiares.|Oui, nous sommes très familiers.|Yes, we’re very familiar.|« Familiar » = membre de la famille.|“Familiar” means a relative here.
    P Vamos a repararle una hernia. Dura menos de una hora.|Nous allons lui réparer une hernie. Ça dure moins d’une heure.|We’re going to repair a hernia. It takes less than an hour.
    2 ¿Qué riesgos hay, teniendo en cuenta su edad?|Quels sont les risques, compte tenu de son âge ?|What are the risks, given his age?|« Teniendo en cuenta » : registre soutenu.|“Teniendo en cuenta”: a formal register.
    1 ¿Es peligroso porque es viejo?|C’est dangereux parce qu’il est vieux ?|Is it dangerous because he’s old?|Plus délicat : « por su edad ».|More tactful: “por su edad”.
    0 ¿Una hora de qué día?|Une heure de quel jour ?|An hour of which day?|Demande plutôt les risques.|Ask about the risks instead.
    P Son mínimos. Usamos anestesia local y está sano.|Ils sont minimes. Nous utilisons une anesthésie locale et il est en bonne santé.|They’re minimal. We use local anaesthesia and he’s healthy.
    2 Me tranquiliza. ¿Debe venir en ayunas?|Ça me rassure. Doit-il venir à jeun ?|That’s reassuring. Should he come on an empty stomach?|Terme médical exact.|The exact medical term.
    1 Bien. ¿Él puede comer antes?|Bien. Il peut manger avant ?|Good. Can he eat before?|Très bien ! « En ayunas » = à jeun.|Very good! “En ayunas” means fasting.
    0 ¿La anestesia local es de aquí?|L’anesthésie locale est d’ici ?|Is the local anaesthesia from round here?|« Local » : seulement une zone du corps !|“Local”: just one area of the body!
    P Sí, desde medianoche. Si todo va bien, le daremos el alta por la tarde.|Oui, dès minuit. Si tout va bien, il sortira dans l’après-midi.|Yes, from midnight. If all goes well, he’ll be discharged in the afternoon.
    2 ¿Y qué cuidados necesitará cuando esté en casa?|Et de quels soins aura-t-il besoin quand il sera à la maison ?|And what care will he need once he’s home?|« Cuando esté » : subjonctif pour le futur. Bravo !|“Cuando esté”: subjunctive for the future. Well done!
    1 ¿Qué hacemos cuando está en casa?|On fait quoi quand il est à la maison ?|What do we do when he is home?|Futur : « cuando esté en casa ».|Future: “cuando esté en casa”.
    0 ¿Más alta que mi hermana?|Plus grande que ma sœur ?|Taller than my sister?|« El alta » = l’autorisation de sortir.|“El alta” means the discharge.
    P Reposo y nada de cargar peso durante un mes.|Du repos et rien de lourd à porter pendant un mes.|Rest, and no heavy lifting for a month.
    2 Me encargaré de que lo cumpla, aunque proteste.|Je veillerai à ce qu’il respecte cela, même s’il proteste.|I’ll make sure he sticks to it, even if he complains.|Deux subjonctifs et de l’humour : superbe.|Two subjunctives and humour: superb.
    1 Yo digo a él, pero él protesta.|Je dis à lui, mais il proteste.|I tell him, but he complains.|« Se lo diré, pero va a protestar ».|“Se lo diré, pero va a protestar”.
    0 Mi padre pesa ochenta kilos.|Mon père pèse quatre-vingts kilos.|My father weighs eighty kilos.|C’est lui qui ne doit rien porter !|He’s the one who mustn’t lift!
    F ¡Todos protestan! Esté tranquilo, está en buenas manos.|Ils protestent tous ! Soyez tranquille, il est entre de bonnes mains.|They all complain! Don’t worry, he’s in good hands.`);
})();
