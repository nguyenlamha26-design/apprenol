// =====================================================================
//  Conversations supplémentaires (15), B2 → C1. Même format que simulations.js.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const D = (es, fr, en) => ({ es, fr, en });
  const O = (es, fr, en, note, rfr, ren) => ({ es, fr, en, note, retour: T(rfr, ren) });
  const sim = (o) => window.SIMULATIONS.push(o);

  // ------------------------------------------------------------ B2
  sim({ id: 'guion-serie-bogota', niveau: 'B2', drapeau: '🇨🇴', decor: '🎬', voix: 'es-CO', lieu: 'Bogotá',
    titre: T('Vendre une idée de série', 'Pitching a series'), es: 'Vender una serie',
    contexte: T('Tu as cinq minutes pour convaincre une productrice de Bogotá.', 'You have five minutes to win over a producer in Bogotá.'),
    objectif: T('Résumer une intrigue, défendre un choix, accepter un compromis.', 'Sum up a plot, defend a choice, accept a compromise.'),
    pnj: { nom: 'Catalina Rojas', emoji: '👩🏻‍💼', role: T('productrice', 'producer') },
    etapes: [
      { pnj: D('Tengo cinco minutos y otra serie de narcos sobre la mesa. Sorpréndame.', 'J’ai cinq minutes et encore une série sur les narcos sur ma table. Étonnez-moi.', 'I’ve got five minutes and yet another drug-lord series on my desk. Surprise me.'), options: [
        O('Una cartera descubre que lleva veinte años entregando cartas de una muerta.', 'Une factrice découvre qu’elle distribue depuis vingt ans les lettres d’une morte.', 'A postwoman finds out she’s been delivering a dead woman’s letters for twenty years.', 2, 'Une accroche en une phrase.', 'A one-line hook.'),
        O('No sale ni un solo narco. Es un misterio en un pueblo cuyos habitantes han dejado de dormir.', 'Il n’y a pas un seul narco. C’est un mystère dans un village dont les habitants ont cessé de dormir.', 'Not a single drug lord. It’s a mystery in a town whose people have stopped sleeping.', 2, '« Cuyos » bien placé, idée intrigante.', '“Cuyos” well placed, intriguing idea.'),
        O('Es la historia de un narco.', 'C’est l’histoire d’un narco.', 'It’s the story of a drug lord.', 0, 'Tu n’as pas écouté.', 'You weren’t listening.') ] },
      { pnj: D('Ajá. Ya me picó la curiosidad. ¿Y quién la vería?', 'Tiens. Vous piquez ma curiosité. Et qui la regarderait ?', 'Aha. Now I’m curious. And who’d watch it?'), options: [
        O('Quien haya crecido escuchando historias de su abuela, es decir, casi todo el mundo.', 'Quiconque a grandi en écoutant les histoires de sa grand-mère, autrement dit presque tout le monde.', 'Anyone who grew up on their grandmother’s stories: in other words, almost everyone.', 2, 'Réponse habile.', 'A deft answer.'),
        O('Un público joven, siempre que los capítulos no pasen de media hora.', 'Un public jeune, pourvu que les épisodes ne dépassent pas une demi-heure.', 'A young audience, as long as episodes stay under half an hour.', 2, 'Tu connais ton marché.', 'You know your market.'),
        O('Mi madre.', 'Ma mère.', 'My mother.', 1, 'Un début, mais l’audience est mince.', 'A start, but it’s a small audience.') ] },
      { pnj: D('Lo que me preocupa es el final. Así de triste, por muy bonito que sea, no vende.', 'Ce qui m’inquiète, c’est la fin. Aussi triste, si belle soit-elle, ça ne se vend pas.', 'What worries me is the ending. That sad, however beautiful, won’t sell.'), options: [
        O('Podría dejarlo abierto, de modo que cada cual decida si es triste.', 'Je pourrais la laisser ouverte, de façon que chacun décide si elle est triste.', 'I could leave it open so that each viewer decides whether it’s sad.', 2, 'Compromis intelligent.', 'A smart compromise.'),
        O('Entiendo la duda, pero si lo cambiamos, los siete capítulos anteriores pierden sentido.', 'Je comprends vos doutes, mais si nous la changeons, les sept épisodes précédents perdent leur sens.', 'I see your point, but if we change it the previous seven episodes make no sense.', 2, 'Ferme et argumenté.', 'Firm and reasoned.'),
        O('Pues pongo una boda.', 'Bon, je mets un mariage.', 'Fine, I’ll put in a wedding.', 1, 'Tu cèdes trop vite.', 'You give in too fast.') ] },
      { pnj: D('Me gusta que sepa lo que quiere. Mándeme el piloto antes del viernes.', 'J’aime que vous sachiez ce que vous voulez. Envoyez-moi le pilote avant vendredi.', 'I like that you know what you want. Send me the pilot before Friday.'), options: [
        O('Lo tendrá el jueves. ¿Prefiere que incluya un resumen de la temporada?', 'Vous l’aurez jeudi. Préférez-vous que j’y joigne un résumé de la saison ?', 'You’ll have it Thursday. Would you like me to include a season outline?', 2, 'Professionnel.', 'Professional.'),
        O('Ya está escrito; de hecho, lo llevo aquí.', 'Il est déjà écrit ; d’ailleurs, je l’ai ici.', 'It’s already written; in fact, I’ve got it here.', 2, 'Coup de théâtre !', 'A dramatic touch!'),
        O('Los viernes no trabajo.', 'Je ne travaille pas le vendredi.', 'I don’t work Fridays.', 0, 'La porte se referme.', 'The door closes.') ] },
    ],
    fin: D('Ha usado cuatro minutos y medio. Eso, en este oficio, vale oro.', 'Vous avez utilisé quatre minutes trente. Dans ce métier, ça vaut de l’or.', 'You took four and a half minutes. In this trade that’s worth gold.') });

  sim({ id: 'hija-emigrante-tegucigalpa', niveau: 'B2', drapeau: '🇭🇳', decor: '✈️', voix: 'es-HN', lieu: 'Tegucigalpa',
    titre: T('Annoncer un départ', 'Announcing you’re leaving'), es: 'Mamá, me voy',
    contexte: T('Tu vis chez ta mère adoptive hondurienne et tu as accepté un poste à l’étranger.', 'You live with your Honduran adoptive mother and have accepted a job abroad.'),
    objectif: T('Annoncer une nouvelle difficile avec délicatesse.', 'Break difficult news gently.'),
    pnj: { nom: 'Doña Mirna', emoji: '👩🏽‍🦱', role: T('mère', 'mother') },
    etapes: [
      { pnj: D('Te noto raro desde ayer. ¿Qué me estás escondiendo?', 'Je te trouve bizarre depuis hier. Que me caches-tu ?', 'You’ve been odd since yesterday. What are you hiding from me?'), options: [
        O('Nada malo, mamá. Pero quería que nos sentáramos a hablar con calma.', 'Rien de grave, maman. Mais je voulais que nous nous asseyions pour parler calmement.', 'Nothing bad, Mum. But I wanted us to sit down and talk calmly.', 2, 'Tu prépares le terrain avec douceur.', 'You gently prepare the ground.'),
        O('Hay algo que tendría que haberte contado la semana pasada.', 'Il y a quelque chose que j’aurais dû te raconter la semaine dernière.', 'There’s something I should have told you last week.', 2, 'Honnête.', 'Honest.'),
        O('Me voy del país. ¿Qué hay de cena?', 'Je quitte le pays. Qu’y a-t-il à dîner ?', 'I’m leaving the country. What’s for dinner?', 0, 'Délicatesse : zéro.', 'Tact: zero.') ] },
      { pnj: D('Ay, Dios. Dímelo de una vez, que me estás asustando.', 'Mon Dieu. Dis-le-moi tout de suite, tu me fais peur.', 'Oh Lord. Just tell me, you’re scaring me.'), options: [
        O('Me han ofrecido un trabajo en Vigo y he decidido aceptarlo.', 'On m’a proposé un travail à Vigo et j’ai décidé de l’accepter.', 'I’ve been offered a job in Vigo and I’ve decided to take it.', 2, 'Clair, sans détour.', 'Clear and straightforward.'),
        O('Es una buena noticia, aunque al principio no te lo parezca: me voy a España.', 'C’est une bonne nouvelle, même si au début ça ne t’en a pas l’air : je pars en Espagne.', 'It’s good news, even if it doesn’t seem so at first: I’m going to Spain.', 2, '« Aunque » + subjonctif, très fin.', '“Aunque” + subjunctive, very subtle.'),
        O('Adivina.', 'Devine.', 'Guess.', 1, 'Pas le moment de jouer.', 'Not the time for games.') ] },
      { pnj: D('¿Tan lejos? ¿Y quién me va a cambiar los focos? ¿Con quién voy a pelear por el café?', 'Si loin ? Et qui va me changer les ampoules ? Avec qui je vais me disputer pour le café ?', 'So far? Who’ll change my light bulbs? Who’ll I fight with over the coffee?'), options: [
        O('Seguiremos peleando, pero por videollamada. Todos los domingos, sin falta.', 'On continuera à se disputer, mais en appel vidéo. Tous les dimanches, sans faute.', 'We’ll go on fighting, but on video calls. Every Sunday, without fail.', 2, 'Humour et engagement.', 'Humour and commitment.'),
        O('Por más lejos que esté, esta siempre será mi casa.', 'Si loin que je sois, ce sera toujours ma maison.', 'However far away I am, this will always be my home.', 2, 'Elle retient ses larmes.', 'She’s holding back tears.'),
        O('Compra más focos.', 'Achète plus d’ampoules.', 'Buy more bulbs.', 0, 'Elle ne parlait pas des ampoules.', 'She wasn’t talking about the bulbs.') ] },
      { pnj: D('Yo también me fui de mi pueblo a los veinte, y mi mamá no me habló en un mes.', 'Moi aussi, je suis partie de mon village à vingt ans, et ma mère ne m’a pas parlé pendant un mois.', 'I left my village at twenty too, and my mum didn’t speak to me for a month.'), options: [
        O('¿Y qué te habría gustado que te dijera?', 'Et qu’aurais-tu aimé qu’elle te dise ?', 'And what would you have liked her to say?', 2, 'La question la plus juste.', 'The most perceptive question.'),
        O('Entonces entiendes mejor que nadie cómo me siento.', 'Alors tu comprends mieux que personne ce que je ressens.', 'Then you understand better than anyone how I feel.', 2, 'Empathie réciproque.', 'Mutual empathy.'),
        O('No seas como ella.', 'Ne sois pas comme elle.', 'Don’t be like her.', 1, 'Vrai peut-être, mais blessant.', 'True perhaps, but hurtful.') ] },
    ],
    fin: D('Que me sintiera orgullosa. Y lo estoy, hijo. Ahora ven, que te enseño a hacer baleadas, no vayas a morirte de hambre.', 'Qu’elle était fière. Et je le suis, mon enfant. Viens, je vais t’apprendre à faire des baleadas, que tu n’ailles pas mourir de faim.', 'That she was proud. And I am, my child. Now come, I’ll teach you to make baleadas so you don’t starve.') });

  sim({ id: 'robo-datos-santiago', niveau: 'B2', drapeau: '🇨🇱', decor: '🔒', voix: 'es-CL', lieu: 'Santiago de Chile',
    titre: T('Faux conseiller, vraie arnaque', 'Fake adviser, real scam'), es: 'Una llamada sospechosa',
    contexte: T('Un prétendu employé de ta banque t’appelle. Quelque chose cloche.', 'Someone claiming to be from your bank calls. Something’s off.'),
    objectif: T('Repérer la manipulation, ne rien révéler et raccrocher proprement.', 'Spot the manipulation, reveal nothing and hang up cleanly.'),
    pnj: { nom: '«Felipe, del banco»', emoji: '🕴️', role: T('faux conseiller', 'fake adviser') },
    etapes: [
      { pnj: D('Buenas tardes, le llamo del departamento de seguridad. Alguien está vaciando su cuenta en este momento.', 'Bonjour, je vous appelle du service de sécurité. Quelqu’un est en train de vider votre compte.', 'Good afternoon, I’m calling from the security department. Someone is emptying your account right now.'), options: [
        O('Qué curioso. ¿Y de qué banco dice que me llama?', 'Comme c’est curieux. Et de quelle banque dites-vous m’appeler ?', 'How curious. And which bank did you say you’re calling from?', 2, 'Tu renverses les rôles.', 'You turn the tables.'),
        O('Si es así, dígame su nombre completo y su número de empleado.', 'Si c’est le cas, donnez-moi votre nom complet et votre numéro d’employé.', 'If so, give me your full name and staff number.', 2, 'Bon réflexe.', 'Good instinct.'),
        O('¡Dios mío! ¿Qué clave necesita?', 'Mon Dieu ! De quel code avez-vous besoin ?', 'My God! Which code do you need?', 0, 'Exactement ce qu’il espère.', 'Exactly what he’s hoping for.') ] },
      { pnj: D('No hay tiempo para eso. Cada segundo que duda, pierde dinero. Solo necesito el código que le ha llegado por mensaje.', 'Pas le temps. Chaque seconde d’hésitation vous coûte de l’argent. J’ai juste besoin du code reçu par message.', 'There’s no time for that. Every second you hesitate, you lose money. I just need the code you got by text.'), options: [
        O('Tanta prisa me hace desconfiar. Mi banco jamás me pediría un código.', 'Tant de hâte me rend méfiant. Ma banque ne me demanderait jamais un code.', 'All this urgency makes me suspicious. My bank would never ask for a code.', 2, 'Fausse urgence repérée.', 'False urgency spotted.'),
        O('El mensaje dice textualmente que no lo comparta con nadie. ¿Usted es nadie?', 'Le message dit textuellement de ne le communiquer à personne. Vous êtes « personne » ?', 'The text says not to share it with anyone. Are you nobody?', 2, 'Humour imparable.', 'Unbeatable humour.'),
        O('Espere, que lo busco.', 'Attendez, je le cherche.', 'Hold on, I’ll find it.', 0, 'Raccroche !', 'Hang up!') ] },
      { pnj: D('Señor, si no colabora, tendré que bloquear su tarjeta y será responsabilidad suya.', 'Monsieur, si vous ne coopérez pas, je devrai bloquer votre carte, et ce sera votre responsabilité.', 'If you don’t cooperate I’ll have to block your card, and it’ll be your responsibility.'), options: [
        O('Hágalo, me parece perfecto. Es lo que haría un banco de verdad.', 'Faites-le, ça me va très bien. C’est ce que ferait une vraie banque.', 'Go ahead, that’s fine by me. It’s what a real bank would do.', 2, 'Échec et mat.', 'Checkmate.'),
        O('No me amenace. Voy a colgar y a llamar yo al número de mi tarjeta.', 'Ne me menacez pas. Je vais raccrocher et appeler moi-même le numéro inscrit sur ma carte.', 'Don’t threaten me. I’m hanging up and calling the number on my card myself.', 2, 'La seule bonne procédure.', 'The one right procedure.'),
        O('Perdone, no se enfade.', 'Pardon, ne vous fâchez pas.', 'Sorry, don’t be angry.', 1, 'Tu n’as pas à t’excuser devant un escroc.', 'You don’t owe a scammer an apology.') ] },
      { pnj: D('Se va a arrepentir…', 'Vous allez le regretter…', 'You’ll regret this…'), options: [
        O('Lo dudo. Esta conversación ya está denunciada. Buenas tardes.', 'J’en doute. Cette conversation est déjà signalée. Au revoir.', 'I doubt it. This call has already been reported. Good afternoon.', 2, 'Sortie parfaite.', 'A perfect exit.'),
        O('Quien debería arrepentirse es usted. Adiós.', 'C’est vous qui devriez regretter. Adieu.', 'You’re the one who should regret it. Goodbye.', 2, 'Digne et bref.', 'Dignified and brief.'),
        O('¿Me vuelve a llamar mañana?', 'Vous me rappelez demain ?', 'Will you call back tomorrow?', 0, 'Surtout pas !', 'Definitely not!') ] },
    ],
    fin: D('… (Ha colgado.)', '… (Il a raccroché.)', '… (He has hung up.)') });

  sim({ id: 'cambio-vida-vigo', niveau: 'B2', drapeau: '🇪🇸', decor: '🛋️', voix: 'es-ES', lieu: 'Vigo',
    titre: T('Décider de changer de vie', 'Deciding to change your life'), es: 'Cambiar de vida',
    contexte: T('Tu hésites à quitter un bon salaire pour ouvrir une boulangerie. Une coach t’écoute.', 'You’re wondering whether to give up a good salary to open a bakery. A coach is listening.'),
    objectif: T('Exprimer des regrets, des conditions et une décision.', 'Express regrets, conditions and a decision.'),
    pnj: { nom: 'Uxía', emoji: '👩🏻‍🦰', role: T('coach professionnelle', 'career coach') },
    etapes: [
      { pnj: D('Llevas tres sesiones hablando de pan y ninguna de tu trabajo. ¿Te habías dado cuenta?', 'En trois séances, tu as parlé de pain et jamais de ton travail. Tu t’en étais rendu compte ?', 'For three sessions you’ve talked about bread and never your job. Had you noticed?'), options: [
        O('Pues no, y ahora que lo dices, me da un poco de vértigo.', 'Eh bien non, et maintenant que tu le dis, ça me donne un peu le vertige.', 'No, and now you say it, it makes me a bit dizzy.', 2, 'Image parfaite.', 'A perfect image.'),
        O('Será que de lo otro no tengo nada bueno que contar.', 'C’est sans doute que je n’ai rien de bon à raconter sur l’autre.', 'I suppose I’ve nothing good to say about the other thing.', 2, 'Futur de supposition bien senti.', 'A well-judged future of supposition.'),
        O('Tengo hambre, eso es todo.', 'J’ai faim, c’est tout.', 'I’m hungry, that’s all.', 1, 'Drôle, mais tu esquives.', 'Funny, but you’re dodging.') ] },
      { pnj: D('¿Qué es lo peor que podría pasar si lo intentaras?', 'Quel est le pire qui pourrait arriver si tu essayais ?', 'What’s the worst that could happen if you tried?'), options: [
        O('Que me arruinara y tuviera que volver a pedir trabajo con cuarenta y tantos.', 'Que je me ruine et que je doive redemander du travail à quarante ans passés.', 'That I’d go broke and have to look for work again in my forties.', 2, 'Subjonctifs enchaînés, sincères.', 'Linked subjunctives, sincere.'),
        O('Lo peor sería que saliera mal; lo segundo peor, no haberlo intentado nunca.', 'Le pire serait que ça tourne mal ; juste après, ne jamais avoir essayé.', 'The worst would be failing; the second worst, never having tried.', 2, 'Tu réponds presque à ta question.', 'You’ve almost answered yourself.'),
        O('Que se queme el pan.', 'Que le pain brûle.', 'That the bread burns.', 1, 'Tu minimises.', 'You’re playing it down.') ] },
      { pnj: D('¿Y qué necesitarías para dar el paso sin saltar al vacío?', 'Et de quoi aurais-tu besoin pour franchir le pas sans sauter dans le vide ?', 'And what would you need to take the step without jumping into the void?'), options: [
        O('Ahorros para un año y que alguien me enseñara a llevar las cuentas.', 'Des économies pour un an et quelqu’un qui m’apprenne à tenir les comptes.', 'A year’s savings and someone to teach me to do the books.', 2, 'Lucide.', 'Clear-headed.'),
        O('Podría reducir la jornada y hornear los fines de semana, a ver qué tal.', 'Je pourrais réduire mon temps de travail et faire du pain le week-end, pour voir.', 'I could cut my hours and bake at weekends, to see how it goes.', 2, 'Solution progressive.', 'A gradual solution.'),
        O('Un paracaídas.', 'Un parachute.', 'A parachute.', 1, 'Joli jeu de mots ; et concrètement ?', 'Nice joke; and in practice?') ] },
      { pnj: D('Eso ya no suena a sueño, suena a plan. ¿Qué vas a hacer el lunes?', 'Ça ne ressemble plus à un rêve, ça ressemble à un plan. Que fais-tu lundi ?', 'That doesn’t sound like a dream any more; it sounds like a plan. What will you do on Monday?'), options: [
        O('Pedir cita con mi jefa, antes de que se me pasen las ganas.', 'Demander un rendez-vous à ma cheffe, avant que l’envie me passe.', 'Ask to see my boss before I lose my nerve.', 2, 'Action immédiate.', 'Immediate action.'),
        O('Apuntarme al curso de panadería que llevo dos años mirando.', 'M’inscrire à la formation de boulanger que je regarde depuis deux ans.', 'Sign up for the bakery course I’ve been eyeing for two years.', 2, 'Premier pas concret.', 'A concrete first step.'),
        O('Lo mismo que el domingo.', 'Comme dimanche.', 'Same as Sunday.', 0, 'On recommence à zéro ?', 'Back to square one?') ] },
    ],
    fin: D('Perfecto. Y tráeme una barra a la próxima sesión, que eso también cuenta como deberes.', 'Parfait. Et apporte-moi une baguette à la prochaine séance, ça compte aussi comme devoir.', 'Perfect. And bring me a loaf next session: that counts as homework too.') });

  // ------------------------------------------------------------ C1
  sim({ id: 'estatua-laplata', niveau: 'C1', drapeau: '🇦🇷', decor: '🏛️', voix: 'es-AR', lieu: 'La Plata',
    titre: T('Que faire d’une statue ?', 'What to do with a statue?'), es: '¿Qué hacemos con la estatua?',
    contexte: T('La ville veut retirer la statue d’un général controversé. Tu sièges à la commission.', 'The city wants to remove a controversial general’s statue. You sit on the committee.'),
    objectif: T('Nuancer, concéder et proposer une troisième voie.', 'Qualify, concede and propose a third way.'),
    pnj: { nom: 'Doctora Iraola', emoji: '👩🏼‍🏫', role: T('historienne', 'historian') },
    etapes: [
      { pnj: D('Le adelanto mi postura: retirarla sería borrar la historia de un plumazo.', 'Je vous annonce ma position : la retirer reviendrait à effacer l’histoire d’un trait de plume.', 'I’ll tell you where I stand: removing it would be wiping out history at a stroke.'), options: [
        O('Permítame disentir: una estatua no cuenta la historia, la condecora.', 'Permettez-moi de ne pas être d’accord : une statue ne raconte pas l’histoire, elle la décore.', 'Allow me to disagree: a statue doesn’t tell history, it decorates it.', 2, 'Formule ciselée.', 'A finely cut phrase.'),
        O('Comparto el temor, aunque me pregunto si dejarla tal cual no es también una forma de olvido.', 'Je partage votre crainte, mais je me demande si la laisser telle quelle n’est pas aussi une forme d’oubli.', 'I share your fear, though I wonder whether leaving it as it is isn’t also a kind of forgetting.', 2, 'Concession puis retournement.', 'Concession, then reversal.'),
        O('Las estatuas son feas.', 'Les statues sont laides.', 'Statues are ugly.', 0, 'Ce n’est pas le débat.', 'That isn’t the debate.') ] },
      { pnj: D('Touché. Pero ¿dónde ponemos el límite? Si aplicáramos la moral de hoy, no quedaría ni un prócer en pie.', 'Touché. Mais où fixer la limite ? Si nous appliquions la morale d’aujourd’hui, pas un grand homme ne resterait debout.', 'Touché. But where do we draw the line? If we applied today’s morals, not one national hero would be left standing.'), options: [
        O('No se trata de juzgarlo con los ojos de hoy: ya entonces hubo quien lo denunció.', 'Il ne s’agit pas de le juger avec les yeux d’aujourd’hui : à l’époque déjà, certains l’ont dénoncé.', 'It’s not about judging him by today’s eyes: people denounced him even then.', 2, 'Argument historique décisif.', 'A decisive historical argument.'),
        O('Quizá el criterio no sea quién fue, sino qué celebramos exactamente al ponerlo ahí arriba.', 'Le critère n’est peut-être pas qui il fut, mais ce que nous célébrons exactement en le mettant là-haut.', 'Perhaps the test isn’t who he was but what exactly we’re celebrating by putting him up there.', 2, '« No… sino » : précision remarquable.', '“No… sino”: remarkable precision.'),
        O('Que no quede ninguno, entonces.', 'Alors, qu’il n’en reste aucun.', 'Then let none remain.', 1, 'Radical ; il manque l’argument.', 'Radical; the argument is missing.') ] },
      { pnj: D('Concedido. ¿Y qué propone usted? Porque entre la grúa y la guirnalda tiene que haber algo.', 'Accordé. Et que proposez-vous ? Car entre la grue et la guirlande, il doit bien y avoir quelque chose.', 'Granted. And what do you suggest? Between the crane and the garland there must be something.'), options: [
        O('Bajarla del pedestal, dejarla a la altura de los ojos y rodearla de los nombres de sus víctimas.', 'La descendre du piédestal, la mettre à hauteur des yeux et l’entourer des noms de ses victimes.', 'Take it off the pedestal, place it at eye level and surround it with his victims’ names.', 2, 'Proposition forte et visuelle.', 'A strong, visual proposal.'),
        O('Trasladarla al museo, con una cartela que recoja también las voces discrepantes.', 'La transférer au musée, avec un cartel qui donne aussi la parole aux voix discordantes.', 'Move it to the museum with a label that also includes dissenting voices.', 2, 'Solution classique bien formulée.', 'A classic solution, well put.'),
        O('Pintarla de verde.', 'La peindre en vert.', 'Paint it green.', 1, 'Provocant, mais creux.', 'Provocative but hollow.') ] },
      { pnj: D('Lo del pedestal me seduce. Sabe que nos van a llover críticas de los dos lados.', 'L’idée du piédestal me séduit. Vous savez que les critiques vont pleuvoir des deux côtés.', 'The pedestal idea appeals to me. You know we’ll be criticised from both sides.'), options: [
        O('Buena señal: significaría que, por una vez, ambos bandos están mirando la misma estatua.', 'Bon signe : cela voudrait dire que, pour une fois, les deux camps regardent la même statue.', 'A good sign: it would mean that for once both camps are looking at the same statue.', 2, 'Élégant et optimiste.', 'Elegant and optimistic.'),
        O('Con tal de que se discuta con argumentos, daré las críticas por bien empleadas.', 'Pourvu qu’on débatte avec des arguments, je trouverai que ces critiques en valaient la peine.', 'As long as the debate is reasoned, I’ll consider the criticism worthwhile.', 2, '« Dar por bien empleado » : superbe.', '“Dar por bien empleado”: superb.'),
        O('Entonces mejor no hacemos nada.', 'Alors mieux vaut ne rien faire.', 'Then we’d better do nothing.', 0, 'Tout ça pour ça ?', 'All that for nothing?') ] },
    ],
    fin: D('Redacte la propuesta. Yo la firmo, y que tiemblen las palomas.', 'Rédigez la proposition. Je la signe, et gare aux pigeons.', 'Draft the proposal. I’ll sign it, and let the pigeons tremble.') });

  sim({ id: 'critica-teatro-montevideo', niveau: 'C1', drapeau: '🇺🇾', decor: '🎭', voix: 'es-UY', lieu: 'Montevideo',
    titre: T('Affronter un critique', 'Facing a critic'), es: 'Cara a cara con el crítico',
    contexte: T('Un critique a démoli ta mise en scène. Vous vous retrouvez au même bar.', 'A critic tore your production apart. You find yourselves in the same bar.'),
    objectif: T('Garder l’élégance, manier l’ironie, apprendre quelque chose.', 'Keep your elegance, handle irony, learn something.'),
    pnj: { nom: 'Aníbal Etcheverry', emoji: '🧔🏻‍♂️', role: T('critique de théâtre', 'theatre critic') },
    etapes: [
      { pnj: D('Vaya, el director de la obra que me hizo dormir. Siéntese, la primera la pago yo.', 'Tiens, le metteur en scène de la pièce qui m’a endormi. Asseyez-vous, la première est pour moi.', 'Well, the director of the play that sent me to sleep. Sit down, the first one’s on me.'), options: [
        O('Me alegra haber contribuido a su descanso. Un vermut, si es tan amable.', 'Je suis ravi d’avoir contribué à votre repos. Un vermouth, si vous voulez bien.', 'I’m glad to have contributed to your rest. A vermouth, if you’d be so kind.', 2, 'Ironie de haut vol.', 'First-class irony.'),
        O('Acepto la copa; la reseña todavía la estoy digiriendo.', 'J’accepte le verre ; la critique, je la digère encore.', 'I’ll take the drink; I’m still digesting the review.', 2, 'Élégant et honnête.', 'Elegant and honest.'),
        O('Usted no entiende de nada.', 'Vous n’y connaissez rien.', 'You don’t know anything.', 0, 'Il n’attendait que ça pour sa prochaine chronique.', 'Just what he wanted for his next column.') ] },
      { pnj: D('Buen humor, eso ya es más de lo que tenía el segundo acto. ¿Le dolió lo que escribí?', 'De l’humour : c’est déjà plus que n’en avait le deuxième acte. Ce que j’ai écrit vous a blessé ?', 'A sense of humour: more than your second act had. Did what I wrote hurt?'), options: [
        O('Me dolió que en parte tuviera razón. Lo de «pretencioso», en cambio, me pareció gratuito.', 'Ce qui m’a fait mal, c’est que vous ayez en partie raison. « Prétentieux », en revanche, m’a paru gratuit.', 'What hurt was that you were partly right. “Pretentious”, on the other hand, seemed gratuitous.', 2, 'Subjonctif, lucidité et riposte.', 'Subjunctive, lucidity and a riposte.'),
        O('Menos de lo que usted querría y más de lo que voy a admitir.', 'Moins que vous ne le voudriez et plus que je ne l’admettrai.', 'Less than you’d like and more than I’ll admit.', 2, 'Réplique de théâtre.', 'A line worthy of the stage.'),
        O('No la he leído.', 'Je ne l’ai pas lue.', 'I haven’t read it.', 1, 'Personne n’y croit.', 'Nobody believes that.') ] },
      { pnj: D('Le seré franco: vi un gran espectáculo enterrado bajo un montón de ocurrencias. Me irritó por eso, no por malo.', 'Je serai franc : j’ai vu un grand spectacle enseveli sous un tas de trouvailles. C’est pour ça qu’il m’a irrité, pas parce qu’il était mauvais.', 'I’ll be frank: I saw a great show buried under a heap of gimmicks. That’s why it annoyed me, not because it was bad.'), options: [
        O('¿Cuál quitaría primero? Y no me diga que el caballo.', 'Laquelle enlèveriez-vous d’abord ? Et ne me dites pas le cheval.', 'Which would you cut first? And don’t say the horse.', 2, 'Curiosité et autodérision.', 'Curiosity and self-mockery.'),
        O('De haberlo dicho así en el diario, le habría mandado flores.', 'Si vous l’aviez dit ainsi dans le journal, je vous aurais envoyé des fleurs.', 'Had you put it like that in the paper, I’d have sent you flowers.', 2, '« De haberlo dicho » : magistral.', '“De haberlo dicho”: masterful.'),
        O('Gracias, supongo.', 'Merci, j’imagine.', 'Thanks, I suppose.', 1, 'Tu laisses passer une belle ouverture.', 'You’re missing a real opening.') ] },
      { pnj: D('El caballo, precisamente. Sáquelo y vuelvo a verla el jueves. Pagando mi entrada.', 'Le cheval, justement. Retirez-le et je reviens la voir jeudi. En payant ma place.', 'The horse, precisely. Take it out and I’ll come back on Thursday. Paying for my seat.'), options: [
        O('Trato hecho. Pero si se queda despierto, me debe una rectificación.', 'Marché conclu. Mais si vous restez éveillé, vous me devez un rectificatif.', 'Deal. But if you stay awake, you owe me a correction.', 2, 'La boucle est bouclée.', 'It comes full circle.'),
        O('Lo pensaré. El caballo tiene contrato hasta el domingo.', 'J’y réfléchirai. Le cheval est sous contrat jusqu’à dimanche.', 'I’ll think about it. The horse is under contract until Sunday.', 2, 'Humour impeccable.', 'Impeccable humour.'),
        O('No venga.', 'Ne venez pas.', 'Don’t come.', 0, 'Tu gâches une belle soirée.', 'You’re spoiling a fine evening.') ] },
    ],
    fin: D('Hacía años que nadie me discutía sin gritar. Mozo, otra ronda: esta también la pago yo.', 'Cela faisait des années que personne ne me contredisait sans crier. Garçon, une autre tournée : celle-ci aussi est pour moi.', 'It’s been years since anyone argued with me without shouting. Waiter, another round: this one’s on me too.') });

  sim({ id: 'clausula-abogada-sanjose', niveau: 'C1', drapeau: '🇨🇷', decor: '📑', voix: 'es-CR', lieu: 'San José',
    titre: T('Relire un contrat d’édition musicale', 'Going through a music contract'), es: 'Leer la letra pequeña',
    contexte: T('Un label veut signer ton groupe. Ton avocate a souligné la moitié du contrat en rouge.', 'A label wants to sign your band. Your lawyer has underlined half the contract in red.'),
    objectif: T('Comprendre un langage juridique et hiérarchiser tes exigences.', 'Understand legal language and rank your demands.'),
    pnj: { nom: 'Licenciada Umaña', emoji: '👩🏽‍⚖️', role: T('avocate', 'lawyer') },
    etapes: [
      { pnj: D('Empecemos por lo grave: «El artista cede sus derechos por el tiempo que durare la explotación de la obra».', 'Commençons par le plus grave : « L’artiste cède ses droits pour la durée de l’exploitation de l’œuvre ».', 'Let’s start with the serious bit: “The artist assigns their rights for as long as the work may be exploited.”'), options: [
        O('Ese «durare» huele a siglo XVI. ¿Traducido quiere decir «para siempre»?', 'Ce « durare » sent le XVIe siècle. Traduit, ça veut dire « pour toujours » ?', 'That “durare” reeks of the 16th century. In plain terms, does it mean “forever”?', 2, 'Futur du subjonctif repéré !', 'Future subjunctive spotted!'),
        O('O sea, que mientras vendan un solo disco, no recuperamos nada.', 'Autrement dit, tant qu’ils vendront un seul disque, nous ne récupérerons rien.', 'In other words, as long as they sell a single record, we get nothing back.', 2, 'Reformulation limpide.', 'A crystal-clear paraphrase.'),
        O('Suena elegante, firmo.', 'Ça sonne bien, je signe.', 'Sounds elegant, I’ll sign.', 0, 'Pose ce stylo !', 'Put that pen down!') ] },
      { pnj: D('Exacto. Yo pediría un plazo de siete años. Ahora bien, no podemos pelear por todo: ¿qué es irrenunciable para ustedes?', 'Exactement. Je demanderais une durée de sept ans. Cela dit, on ne peut pas se battre sur tout : qu’est-ce qui est non négociable pour vous ?', 'Exactly. I’d ask for a seven-year term. That said, we can’t fight over everything: what’s non-negotiable for you?'), options: [
        O('Que nadie toque las letras sin nuestro consentimiento por escrito.', 'Que personne ne touche aux paroles sans notre accord écrit.', 'That no one touches the lyrics without our written consent.', 2, 'Exigence claire au subjonctif.', 'A clear demand in the subjunctive.'),
        O('El control sobre la publicidad: no quisiera oírme en un anuncio de detergente.', 'Le contrôle sur la publicité : je ne voudrais pas m’entendre dans une réclame de lessive.', 'Control over advertising: I’d hate to hear myself in a detergent ad.', 2, 'Image parlante.', 'A telling image.'),
        O('Todo.', 'Tout.', 'Everything.', 1, 'Tout défendre, c’est ne rien obtenir.', 'Defend everything and you’ll win nothing.') ] },
      { pnj: D('Anotado. Hay una trampa más fina: si incumplen un solo concierto, devuelven el anticipo íntegro, incluso por enfermedad.', 'C’est noté. Il y a un piège plus subtil : si vous manquez un seul concert, vous remboursez toute l’avance, même en cas de maladie.', 'Noted. There’s a subtler trap: miss a single concert and you return the full advance, even through illness.'), options: [
        O('Eso es abusivo. Exijamos que se exceptúen los casos de fuerza mayor.', 'C’est abusif. Exigeons que les cas de force majeure soient exceptés.', 'That’s unfair. Let’s demand an exception for force majeure.', 2, 'Vocabulaire juridique exact.', 'Exact legal vocabulary.'),
        O('¿No cabría fijar una penalización proporcional en lugar de la devolución total?', 'Ne pourrait-on pas fixer une pénalité proportionnelle plutôt qu’un remboursement total ?', 'Couldn’t we set a proportional penalty instead of full repayment?', 2, '« Cabría » : registre parfait.', '“Cabría”: the perfect register.'),
        O('Nunca nos enfermamos.', 'Nous ne tombons jamais malades.', 'We never get ill.', 0, 'On en reparle au premier rhume.', 'Famous last words.') ] },
      { pnj: D('Me gusta. Si aceptan esas tres cosas, yo firmaría. ¿Y si no aceptan?', 'Ça me plaît. S’ils acceptent ces trois points, je signerais. Et s’ils refusent ?', 'I like it. If they accept those three points, I’d sign. And if they don’t?'), options: [
        O('Entonces nos levantamos con educación y seguimos tocando en bares.', 'Alors nous nous levons poliment et continuons à jouer dans des bars.', 'Then we politely get up and go on playing in bars.', 2, 'Savoir partir, c’est négocier.', 'Being able to walk away is negotiating.'),
        O('Cedería en el plazo, pero no en las letras: es donde está el alma del grupo.', 'Je céderais sur la durée, mais pas sur les paroles : c’est là qu’est l’âme du groupe.', 'I’d give way on the term but not the lyrics: that’s where the band’s soul is.', 2, 'Priorités nettes.', 'Clear priorities.'),
        O('Lloro.', 'Je pleure.', 'I cry.', 1, 'Compréhensible, mais peu stratégique.', 'Understandable, but not strategic.') ] },
    ],
    fin: D('Así se negocia. Y recuerde: quien lee la letra pequeña acaba cantando más alto.', 'Voilà comment on négocie. Et rappelez-vous : qui lit les petites lignes finit par chanter plus fort.', 'That’s how you negotiate. And remember: those who read the small print end up singing louder.') });

  sim({ id: 'cuentos-malabo', niveau: 'C1', drapeau: '🇬🇶', decor: '🪘', voix: 'es-GQ', lieu: 'Malabo',
    titre: T('Traduire l’intraduisible', 'Translating the untranslatable'), es: 'Traducir lo intraducible',
    contexte: T('À Malabo, un conteur bubi hésite à te laisser publier en espagnol les récits de sa famille.', 'In Malabo, a Bubi storyteller hesitates to let you publish his family’s tales in Spanish.'),
    objectif: T('Gagner la confiance, reconnaître les risques, proposer un cadre juste.', 'Win trust, acknowledge risks, propose a fair framework.'),
    pnj: { nom: 'Don Anacleto Bokesa', emoji: '👴🏿', role: T('conteur', 'storyteller') },
    etapes: [
      { pnj: D('Han venido otros antes, con grabadoras. Se llevaron los cuentos y no volvieron ni a saludar.', 'D’autres sont venus avant, avec des magnétophones. Ils ont emporté les contes et ne sont même pas revenus dire bonjour.', 'Others came before with recorders. They took the tales and never even came back to say hello.'), options: [
        O('Entiendo su recelo, y no voy a pedirle nada hoy. Hoy solo he venido a escuchar.', 'Je comprends votre méfiance, et je ne vous demanderai rien aujourd’hui. Aujourd’hui, je suis seulement venu écouter.', 'I understand your wariness, and I won’t ask for anything today. Today I’ve only come to listen.', 2, 'Patience et respect.', 'Patience and respect.'),
        O('Lo que me cuenta me avergüenza, aunque no fuera yo. ¿Qué tendría que ser distinto esta vez?', 'Ce que vous me racontez me fait honte, même si ce n’était pas moi. Que faudrait-il de différent cette fois ?', 'What you tell me shames me, though it wasn’t me. What would have to be different this time?', 2, 'Excellente question.', 'An excellent question.'),
        O('Mi grabadora es mejor.', 'Mon magnétophone est meilleur.', 'My recorder is better.', 0, 'Tu n’as pas entendu l’essentiel.', 'You missed the point.') ] },
      { pnj: D('Un cuento de mi abuela no es un papel. Cambia según quién escucha, según llueva o no llueva. ¿Cómo va a meter eso en un libro?', 'Un conte de ma grand-mère n’est pas un papier. Il change selon qui écoute, selon qu’il pleut ou non. Comment allez-vous mettre cela dans un livre ?', 'My grandmother’s tale isn’t a piece of paper. It changes with who’s listening, with whether it rains. How will you put that in a book?'), options: [
        O('No podré, y convendría decirlo en la primera página: esto es una sombra del cuento, no el cuento.', 'Je n’y arriverai pas, et il faudrait le dire dès la première page : ceci est l’ombre du conte, pas le conte.', 'I won’t be able to, and the first page should say so: this is the tale’s shadow, not the tale.', 2, 'Humilité magnifique.', 'Magnificent humility.'),
        O('Quizá recogiendo varias versiones, con su fecha, su lluvia y su auditorio.', 'Peut-être en recueillant plusieurs versions, avec leur date, leur pluie et leur auditoire.', 'Perhaps by gathering several versions, each with its date, its rain and its audience.', 2, 'Solution poétique et rigoureuse.', 'A poetic, rigorous solution.'),
        O('Con una letra más grande.', 'En plus gros caractères.', 'In bigger print.', 0, 'Hors sujet.', 'Beside the point.') ] },
      { pnj: D('Eso ya me gusta más. Pero hay palabras en bubi que en español se quedan mudas.', 'Voilà qui me plaît davantage. Mais il y a des mots en bubi qui, en espagnol, restent muets.', 'Now that I like better. But there are Bubi words that fall silent in Spanish.'), options: [
        O('Pues dejémoslas en bubi, y que sea el lector quien haga el camino.', 'Alors laissons-les en bubi, et que ce soit au lecteur de faire le chemin.', 'Then let’s leave them in Bubi and let the reader make the journey.', 2, 'Position forte de traducteur.', 'A strong translator’s stance.'),
        O('Me gustaría que las eligiera usted: nadie sabe mejor cuáles no deben traducirse.', 'J’aimerais que ce soit vous qui les choisissiez : personne ne sait mieux lesquelles ne doivent pas être traduites.', 'I’d like you to choose them: no one knows better which should not be translated.', 2, 'Tu lui rends le pouvoir.', 'You give him back the power.'),
        O('Busco un sinónimo en internet.', 'Je chercherai un synonyme sur internet.', 'I’ll look up a synonym online.', 1, 'Il sourit, mais pas de joie.', 'He smiles, but not with joy.') ] },
      { pnj: D('¿Y el nombre de la cubierta? ¿Cuál sería?', 'Et le nom sur la couverture ? Ce serait lequel ?', 'And the name on the cover? Whose would it be?'), options: [
        O('El suyo y el de su abuela. El mío, si acaso, en letra pequeña: «traducido por».', 'Le vôtre et celui de votre grand-mère. Le mien, à la rigueur, en petits caractères : « traduit par ».', 'Yours and your grandmother’s. Mine, if at all, in small print: “translated by”.', 2, 'La réponse qu’il attendait.', 'The answer he was waiting for.'),
        O('Eso, y a quién van los beneficios, lo firmamos antes de grabar una sola palabra.', 'Cela, et la question des bénéfices, nous le signerons avant d’enregistrer un seul mot.', 'That, and who gets the proceeds, we’ll sign before recording a single word.', 2, 'La confiance passe par l’écrit.', 'Trust goes through paper.'),
        O('El mío, claro, lo escribo yo.', 'Le mien, bien sûr, c’est moi qui l’écris.', 'Mine, of course; I’m the one writing it.', 0, 'Il se lève et s’en va.', 'He gets up and leaves.') ] },
    ],
    fin: D('Entonces siéntese más cerca. Va a llover, y este cuento solo se cuenta con lluvia.', 'Alors asseyez-vous plus près. Il va pleuvoir, et ce conte ne se raconte que sous la pluie.', 'Then sit closer. It’s going to rain, and this tale is only told in the rain.') });
})();
