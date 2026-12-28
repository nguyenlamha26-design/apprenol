// =====================================================================
//  Conversations supplémentaires (10), A1 → B1. Même format que simulations.js.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const D = (es, fr, en) => ({ es, fr, en });
  const O = (es, fr, en, note, rfr, ren) => ({ es, fr, en, note, retour: T(rfr, ren) });
  const sim = (o) => window.SIMULATIONS.push(o);

  // ------------------------------------------------------------ A1
  sim({ id: 'zapateria-leon', niveau: 'A1', drapeau: '🇲🇽', decor: '👟', voix: 'es-MX', lieu: 'León',
    titre: T('Acheter des chaussures', 'Buying shoes'), es: 'En la zapatería',
    contexte: T('Tu es à León, la capitale mexicaine de la chaussure. Tu cherches une paire confortable.', 'You’re in León, Mexico’s shoe capital. You’re looking for a comfortable pair.'),
    objectif: T('Dire ta pointure, choisir une couleur et payer.', 'Say your size, choose a colour and pay.'),
    pnj: { nom: 'Lupita', emoji: '👩🏽', role: T('vendeuse', 'shop assistant') },
    etapes: [
      { pnj: D('¡Buenas tardes! ¿Qué busca?', 'Bonjour ! Que cherchez-vous ?', 'Good afternoon! What are you looking for?'), options: [
        O('Busco unos zapatos cómodos para caminar.', 'Je cherche des chaussures confortables pour marcher.', 'I’m looking for comfortable walking shoes.', 2, 'Très clair.', 'Very clear.'),
        O('Buenas tardes. Quiero unos tenis, por favor.', 'Bonjour. Je voudrais des baskets, s’il vous plaît.', 'Good afternoon. I’d like some trainers, please.', 2, '« Tenis » : le mot mexicain pour baskets.', '“Tenis” is the Mexican word for trainers.'),
        O('Yo zapato.', 'Moi chaussure.', 'Me shoe.', 0, 'Il manque un verbe : « busco unos zapatos ».', 'A verb is missing: “busco unos zapatos”.') ] },
      { pnj: D('Claro. ¿Qué número usa?', 'Bien sûr. Quelle est votre pointure ?', 'Of course. What size do you take?'), options: [
        O('Uso el veintisiete.', 'Je fais du vingt-sept.', 'I take a twenty-seven.', 2, 'Au Mexique, la pointure est en centimètres.', 'In Mexico, sizes are in centimetres.'),
        O('No sé. En Europa uso el cuarenta y dos.', 'Je ne sais pas. En Europe, je fais du quarante-deux.', 'I don’t know. In Europe I take a forty-two.', 2, 'Bonne idée : la vendeuse peut convertir.', 'Good idea: she can convert it.'),
        O('Tengo veinte años.', 'J’ai vingt ans.', 'I’m twenty years old.', 0, 'Elle demande la pointure, pas l’âge.', 'She’s asking for your size, not your age.') ] },
      { pnj: D('Tenemos este modelo en negro y en café. ¿Cuál prefiere?', 'Nous avons ce modèle en noir et en marron. Lequel préférez-vous ?', 'We have this model in black and in brown. Which do you prefer?'), options: [
        O('Prefiero los negros. ¿Me los puedo probar?', 'Je préfère les noirs. Je peux les essayer ?', 'I prefer the black ones. Can I try them on?', 2, 'Parfait, et tu demandes à essayer.', 'Perfect, and you ask to try them on.'),
        O('Los café son muy bonitos.', 'Les marron sont très jolis.', 'The brown ones are very nice.', 2, '« Café » reste souvent invariable.', '“Café” as a colour often doesn’t change.'),
        O('No tomo café.', 'Je ne bois pas de café.', 'I don’t drink coffee.', 0, 'Ici, « café » est une couleur !', 'Here “café” is a colour!') ] },
      { pnj: D('Le quedan muy bien. Cuestan ochocientos pesos.', 'Ils vous vont très bien. Ils coûtent huit cents pesos.', 'They fit you very well. They’re eight hundred pesos.'), options: [
        O('Muy bien, me los llevo. ¿Puedo pagar con tarjeta?', 'Très bien, je les prends. Je peux payer par carte ?', 'Great, I’ll take them. Can I pay by card?', 2, '« Me los llevo » : la formule idéale pour acheter.', '“Me los llevo” is just what to say when buying.'),
        O('Es un poco caro. ¿Tiene otros más baratos?', 'C’est un peu cher. Vous en avez de moins chers ?', 'It’s a bit expensive. Do you have cheaper ones?', 2, 'Poli et utile.', 'Polite and useful.'),
        O('Ocho pesos, gracias.', 'Huit pesos, merci.', 'Eight pesos, thanks.', 0, '« Ochocientos », c’est 800.', '“Ochocientos” is 800.') ] },
    ],
    fin: D('¡Gracias por su compra! Que le vaya bien.', 'Merci pour votre achat ! Bonne journée.', 'Thank you for your purchase! Have a good day.') });

  sim({ id: 'cumple-nina-cuenca', niveau: 'A1', drapeau: '🇪🇸', decor: '🎂', voix: 'es-ES', lieu: 'Cuenca',
    titre: T('L’anniversaire de Lucía', 'Lucía’s birthday'), es: 'El cumpleaños de Lucía',
    contexte: T('Tu es invité à l’anniversaire de la petite Lucía. Elle t’ouvre la porte.', 'You’re invited to little Lucía’s birthday. She opens the door.'),
    objectif: T('Souhaiter un bon anniversaire, offrir un cadeau et parler de la famille.', 'Say happy birthday, give a present and talk about family.'),
    pnj: { nom: 'Lucía', emoji: '👧🏻', role: T('huit ans aujourd’hui', 'eight years old today') },
    etapes: [
      { pnj: D('¡Hola! ¡Hoy es mi cumpleaños!', 'Salut ! C’est mon anniversaire aujourd’hui !', 'Hi! It’s my birthday today!'), options: [
        O('¡Feliz cumpleaños, Lucía!', 'Joyeux anniversaire, Lucía !', 'Happy birthday, Lucía!', 2, 'La formule exacte.', 'Exactly the right phrase.'),
        O('¡Felicidades! ¿Cuántos años tienes?', 'Félicitations ! Tu as quel âge ?', 'Congratulations! How old are you?', 2, '« Felicidades » se dit aussi pour un anniversaire.', '“Felicidades” also works for birthdays.'),
        O('Buenas noches, señora.', 'Bonsoir, madame.', 'Good evening, madam.', 0, 'Trop formel pour une enfant !', 'Too formal for a child!') ] },
      { pnj: D('Tengo ocho años. ¿Ese regalo es para mí?', 'J’ai huit ans. Ce cadeau est pour moi ?', 'I’m eight. Is that present for me?'), options: [
        O('Sí, es para ti. ¡Ábrelo!', 'Oui, il est pour toi. Ouvre-le !', 'Yes, it’s for you. Open it!', 2, '« Para ti » : parfait.', '“Para ti”: perfect.'),
        O('Sí, claro. Es un libro de animales.', 'Oui, bien sûr. C’est un livre sur les animaux.', 'Yes, of course. It’s a book about animals.', 2, 'Tu gâches un peu la surprise, mais c’est juste.', 'You spoil the surprise a bit, but it’s correct.'),
        O('Es para tú.', 'C’est pour toi.', 'It’s for you.', 1, 'Après « para », on dit « ti ».', 'After “para”, use “ti”.') ] },
      { pnj: D('¡Me encanta! ¿Tú tienes hermanos?', 'J’adore ! Tu as des frères et sœurs ?', 'I love it! Do you have brothers or sisters?'), options: [
        O('Sí, tengo una hermana mayor.', 'Oui, j’ai une grande sœur.', 'Yes, I have an older sister.', 2, 'Très bien.', 'Very good.'),
        O('No, soy hijo único.', 'Non, je suis fils unique.', 'No, I’m an only child.', 2, 'Vocabulaire précis. Au féminin : « hija única ».', 'Precise vocabulary. Feminine: “hija única”.'),
        O('Sí, soy dos hermanos.', 'Oui, je suis deux frères.', 'Yes, I am two brothers.', 0, 'On dit « tengo dos hermanos ».', 'Say “tengo dos hermanos”.') ] },
      { pnj: D('Mira, mi madre trae la tarta. ¿Quieres un trozo?', 'Regarde, ma mère apporte le gâteau. Tu en veux un morceau ?', 'Look, my mum’s bringing the cake. Do you want a piece?'), options: [
        O('Sí, por favor. ¡Qué rica!', 'Oui, s’il te plaît. Quel délice !', 'Yes, please. How tasty!', 2, 'Poli et enthousiaste.', 'Polite and enthusiastic.'),
        O('Un trozo pequeño, gracias.', 'Un petit morceau, merci.', 'A small piece, thanks.', 2, 'Très naturel.', 'Very natural.'),
        O('No quiero nada.', 'Je ne veux rien.', 'I don’t want anything.', 1, 'Correct, mais un peu sec. Ajoute « gracias ».', 'Correct but a bit blunt. Add “gracias”.') ] },
    ],
    fin: D('¡Ahora vamos a jugar todos en el jardín!', 'Maintenant, on va tous jouer dans le jardin !', 'Now let’s all go and play in the garden!') });

  sim({ id: 'playa-varadero', niveau: 'A1', drapeau: '🇨🇺', decor: '🏖️', voix: 'es-CU', lieu: 'Varadero',
    titre: T('Une rencontre à la plage', 'Meeting someone at the beach'), es: 'En la playa',
    contexte: T('Tu es sur la plage de Varadero, à Cuba. Un garçon de ton âge te parle.', 'You’re on Varadero beach in Cuba. Someone your age starts talking to you.'),
    objectif: T('Te présenter, parler du temps et accepter une invitation.', 'Introduce yourself, talk about the weather and accept an invitation.'),
    pnj: { nom: 'Yasiel', emoji: '👦🏾', role: T('étudiant cubain', 'Cuban student') },
    etapes: [
      { pnj: D('¡Hola! ¡Qué calor hace hoy! ¿De dónde eres?', 'Salut ! Qu’il fait chaud aujourd’hui ! Tu viens d’où ?', 'Hi! It’s so hot today! Where are you from?'), options: [
        O('Hola. Soy de Francia, ¿y tú?', 'Salut. Je suis de France, et toi ?', 'Hi. I’m from France, and you?', 2, 'Tu renvoies la question : très bien.', 'You ask back: very good.'),
        O('Soy de Canadá. Allí hace mucho frío.', 'Je viens du Canada. Là-bas, il fait très froid.', 'I’m from Canada. It’s very cold there.', 2, 'Bon enchaînement sur le temps.', 'Nice link to the weather.'),
        O('Estoy de Francia.', 'Je suis de France.', 'I’m from France.', 1, 'L’origine se dit avec « ser » : « soy de ».', 'Origin takes “ser”: “soy de”.') ] },
      { pnj: D('Yo soy de La Habana. ¿Te gusta la playa?', 'Moi, je suis de La Havane. Tu aimes la plage ?', 'I’m from Havana. Do you like the beach?'), options: [
        O('Sí, me gusta mucho. El agua está muy buena.', 'Oui, j’aime beaucoup. L’eau est très bonne.', 'Yes, I like it a lot. The water is lovely.', 2, 'Excellent.', 'Excellent.'),
        O('Me encanta nadar, pero hoy hay muchas olas.', 'J’adore nager, mais aujourd’hui il y a beaucoup de vagues.', 'I love swimming, but there are lots of waves today.', 2, 'Belle phrase complète.', 'A lovely full sentence.'),
        O('Sí, yo gusto la playa.', 'Oui, j’aime la plage.', 'Yes, I like the beach.', 0, 'On dit « me gusta la playa ».', 'Say “me gusta la playa”.') ] },
      { pnj: D('Mis amigos y yo vamos a jugar al voleibol. ¿Quieres venir?', 'Mes amis et moi, on va jouer au volley. Tu veux venir ?', 'My friends and I are going to play volleyball. Do you want to come?'), options: [
        O('¡Claro que sí! Pero no juego muy bien.', 'Bien sûr ! Mais je ne joue pas très bien.', 'Of course! But I don’t play very well.', 2, 'Naturel et modeste.', 'Natural and modest.'),
        O('Gracias, pero ahora estoy cansado. ¿Más tarde?', 'Merci, mais là je suis fatigué. Plus tard ?', 'Thanks, but I’m tired now. Later?', 2, 'Un refus poli avec une autre proposition.', 'A polite refusal with another suggestion.'),
        O('No me gustas.', 'Tu ne me plais pas.', 'I don’t fancy you.', 0, 'Attention ! Pour le sport : « no me gusta ».', 'Careful! For the sport: “no me gusta”.') ] },
      { pnj: D('Perfecto. Después tomamos un jugo de mango. ¿A qué hora regresas al hotel?', 'Parfait. Après, on boit un jus de mangue. À quelle heure tu rentres à l’hôtel ?', 'Great. Afterwards we’ll have a mango juice. What time are you going back to the hotel?'), options: [
        O('A las seis y media.', 'À six heures et demie.', 'At half past six.', 2, '« A las » + heure : parfait.', '“A las” + time: perfect.'),
        O('Por la tarde, no tengo prisa.', 'Dans l’après-midi, je ne suis pas pressé.', 'In the afternoon, I’m in no hurry.', 2, 'Très bien.', 'Very good.'),
        O('Son las seis.', 'Il est six heures.', 'It’s six o’clock.', 1, 'Tu donnes l’heure qu’il est. Il faut « a las seis ».', 'That tells the current time. You need “a las seis”.') ] },
    ],
    fin: D('¡Dale, vamos! Te presento a mis amigos.', 'Allez, on y va ! Je te présente mes amis.', 'Come on, let’s go! I’ll introduce you to my friends.') });

  // ------------------------------------------------------------ A2
  sim({ id: 'cancha-futbol-montevideo', niveau: 'A2', drapeau: '🇺🇾', decor: '⚽', voix: 'es-UY', lieu: 'Montevideo',
    titre: T('Le match d’hier', 'Yesterday’s match'), es: 'El partido de ayer',
    contexte: T('Lundi matin, un collègue uruguayen te demande ce que tu as pensé du match d’hier.', 'Monday morning: a Uruguayan colleague asks what you thought of yesterday’s match.'),
    objectif: T('Raconter au passé, donner ton avis et organiser une sortie.', 'Talk about the past, give your opinion and plan an outing.'),
    pnj: { nom: 'Washington', emoji: '🧔🏻', role: T('collègue et grand supporter', 'colleague and big fan') },
    etapes: [
      { pnj: D('¡Buen día! ¿Viste el partido ayer?', 'Bonjour ! Tu as vu le match hier ?', 'Morning! Did you see the match yesterday?'), options: [
        O('Sí, lo vi en un bar con unos amigos.', 'Oui, je l’ai vu dans un bar avec des amis.', 'Yes, I watched it in a bar with some friends.', 2, 'Bon passé et bon pronom.', 'Good past tense and pronoun.'),
        O('No, no pude. Tuve que trabajar hasta tarde.', 'Non, je n’ai pas pu. J’ai dû travailler tard.', 'No, I couldn’t. I had to work late.', 2, 'Deux irréguliers bien maîtrisés.', 'Two irregulars handled well.'),
        O('Sí, lo veo mañana.', 'Oui, je le vois demain.', 'Yes, I’m seeing it tomorrow.', 0, 'Il parle d’hier.', 'He’s talking about yesterday.') ] },
      { pnj: D('¡Fue increíble! Perdíamos dos a cero y ganamos tres a dos. ¿Qué te pareció?', 'C’était incroyable ! On perdait deux à zéro et on a gagné trois à deux. Qu’est-ce que tu en as pensé ?', 'It was amazing! We were losing two–nil and won three–two. What did you think?'), options: [
        O('Me pareció muy emocionante, sobre todo el final.', 'J’ai trouvé ça très palpitant, surtout la fin.', 'I found it very exciting, especially the end.', 2, '« Me pareció » reprend bien sa question.', '“Me pareció” picks up his question well.'),
        O('El arquero jugó mejor que nadie.', 'Le gardien a joué mieux que personne.', 'The goalkeeper played better than anyone.', 2, '« Arquero » : le mot du Río de la Plata.', '“Arquero” is the River Plate word.'),
        O('Yo soy muy emocionante.', 'Je suis très palpitant.', 'I am very exciting.', 0, 'C’est le match qui est palpitant, pas toi !', 'The match is exciting, not you!') ] },
      { pnj: D('El sábado hay otro partido en el estadio. ¿Te gustaría venir?', 'Samedi, il y a un autre match au stade. Tu aimerais venir ?', 'There’s another match at the stadium on Saturday. Would you like to come?'), options: [
        O('¡Me encantaría! Nunca he ido a un estadio uruguayo.', 'J’adorerais ! Je ne suis jamais allé dans un stade uruguayen.', 'I’d love to! I’ve never been to a Uruguayan stadium.', 2, 'Enthousiaste et correct.', 'Enthusiastic and correct.'),
        O('Depende. ¿Cuánto cuestan las entradas?', 'Ça dépend. Combien coûtent les billets ?', 'It depends. How much are the tickets?', 2, 'Question pratique.', 'A practical question.'),
        O('Sí, me gustó ir.', 'Oui, ça m’a plu d’y aller.', 'Yes, I liked going.', 1, 'Pour accepter : « me gustaría ».', 'To accept: “me gustaría”.') ] },
      { pnj: D('Las compro yo. ¿Quedamos en la puerta principal a las cuatro?', 'C’est moi qui les achète. On se retrouve à l’entrée principale à quatre heures ?', 'I’ll buy them. Shall we meet at the main gate at four?'), options: [
        O('Dale. ¿Tengo que llevar algo?', 'Ça marche. Je dois apporter quelque chose ?', 'Sure. Do I have to bring anything?', 2, '« Dale » : tu parles comme un local !', '“Dale”: you sound like a local!'),
        O('Mejor a las tres y media, así tomamos algo antes.', 'Plutôt trois heures et demie, comme ça on boit un verre avant.', 'Better at half past three, so we can have a drink first.', 2, 'Bonne contre-proposition.', 'Good counter-suggestion.'),
        O('No sé qué es una puerta.', 'Je ne sais pas ce qu’est une porte.', 'I don’t know what a gate is.', 0, 'Difficile à croire…', 'Hard to believe…') ] },
    ],
    fin: D('¡Bárbaro! Traé una bufanda celeste, que hay que alentar.', 'Super ! Apporte une écharpe bleu ciel, il faut encourager l’équipe.', 'Great! Bring a sky-blue scarf, we’ve got to cheer.') });

  sim({ id: 'perdido-guanajuato', niveau: 'A2', drapeau: '🇲🇽', decor: '🏘️', voix: 'es-MX', lieu: 'Guanajuato',
    titre: T('Une clé oubliée', 'A forgotten key'), es: 'Me dejé las llaves dentro',
    contexte: T('Tu loues une chambre à Guanajuato. Tu es sorti sans les clés et la porte s’est refermée. Tu appelles la propriétaire.', 'You’re renting a room in Guanajuato. You went out without your keys and the door closed. You call the owner.'),
    objectif: T('Expliquer ce qui s’est passé et trouver une solution.', 'Explain what happened and find a solution.'),
    pnj: { nom: 'Doña Carmen', emoji: '👵🏽', role: T('propriétaire de la chambre', 'landlady') },
    etapes: [
      { pnj: D('¿Bueno? ¿Quién habla?', 'Allô ? Qui est à l’appareil ?', 'Hello? Who’s speaking?'), options: [
        O('Buenas noches, doña Carmen. Soy el inquilino del cuarto azul.', 'Bonsoir, doña Carmen. C’est le locataire de la chambre bleue.', 'Good evening, doña Carmen. It’s the tenant from the blue room.', 2, 'Tu te présentes clairement.', 'You introduce yourself clearly.'),
        O('Hola, perdone la hora. Tengo un problema.', 'Bonsoir, excusez-moi pour l’heure. J’ai un problème.', 'Hi, sorry it’s so late. I have a problem.', 2, 'S’excuser pour l’heure est délicat.', 'Apologising for the time is considerate.'),
        O('Bueno, ¿y qué?', 'Bon, et alors ?', 'Well, so what?', 0, 'Au Mexique, « ¿Bueno? » veut dire « Allô ? ».', 'In Mexico “¿Bueno?” means “Hello?” on the phone.') ] },
      { pnj: D('Ay, joven, ¿qué le pasó?', 'Oh, jeune homme, qu’est-ce qui vous est arrivé ?', 'Oh dear, what happened to you?'), options: [
        O('Salí a cenar y me dejé las llaves dentro.', 'Je suis sorti dîner et j’ai laissé les clés à l’intérieur.', 'I went out for dinner and left the keys inside.', 2, 'Récit clair au passé.', 'A clear account in the past.'),
        O('Estaba en la calle y la puerta se cerró con el viento.', 'J’étais dans la rue et la porte s’est refermée avec le vent.', 'I was in the street and the wind blew the door shut.', 2, 'Imparfait puis passé simple : bravo.', 'Imperfect then preterite: well done.'),
        O('Las llaves me dejaron.', 'Les clés m’ont quitté.', 'The keys left me.', 0, 'Pauvre de toi ! « Me dejé las llaves ».', 'Poor you! “Me dejé las llaves”.') ] },
      { pnj: D('No se preocupe. Mi hijo tiene una copia, pero vive un poco lejos.', 'Ne vous inquiétez pas. Mon fils a un double, mais il habite un peu loin.', 'Don’t worry. My son has a spare, but he lives a bit far away.'), options: [
        O('¿Puedo ir yo a buscarla? ¿Dónde vive?', 'Je peux aller la chercher moi-même ? Où habite-t-il ?', 'Can I go and get it myself? Where does he live?', 2, 'Tu proposes une solution.', 'You offer a solution.'),
        O('Muchas gracias. ¿Cuánto tiempo va a tardar?', 'Merci beaucoup. Combien de temps va-t-il mettre ?', 'Thank you so much. How long will he take?', 2, '« Tardar » : le verbe qu’il faut.', '“Tardar” is just the right verb.'),
        O('¡Quiero la llave ahora!', 'Je veux la clé maintenant !', 'I want the key now!', 0, 'Elle essaie de t’aider : reste aimable.', 'She’s trying to help you: be kind.') ] },
      { pnj: D('Llega en media hora. ¿Dónde lo va a esperar?', 'Il arrive dans une demi-heure. Où allez-vous l’attendre ?', 'He’ll be there in half an hour. Where will you wait for him?'), options: [
        O('Lo espero en el café de la esquina, que está abierto.', 'Je l’attends au café du coin, il est ouvert.', 'I’ll wait in the café on the corner, it’s open.', 2, 'Très précis.', 'Very precise.'),
        O('Aquí, delante de la puerta. Muchas gracias por todo.', 'Ici, devant la porte. Merci beaucoup pour tout.', 'Here, in front of the door. Thanks so much for everything.', 2, 'Poli jusqu’au bout.', 'Polite to the end.'),
        O('Lo esperé ayer.', 'Je l’ai attendu hier.', 'I waited for him yesterday.', 0, 'Il s’agit de tout à l’heure, pas d’hier.', 'It’s about later tonight, not yesterday.') ] },
    ],
    fin: D('Muy bien. Y mañana le hago una copia para que no le pase otra vez.', 'Très bien. Et demain je vous fais un double pour que ça ne se reproduise pas.', 'Fine. And tomorrow I’ll have a copy made so it doesn’t happen again.') });

  sim({ id: 'cocina-familia-arequipa', niveau: 'A2', drapeau: '🇵🇪', decor: '🍲', voix: 'es-PE', lieu: 'Arequipa',
    titre: T('Un allergique à table', 'An allergy at the table'), es: 'Soy alérgico a…',
    contexte: T('La famille d’une amie t’invite à déjeuner à Arequipa. Sa grand-mère cuisine et tu as une allergie.', 'A friend’s family invites you for lunch in Arequipa. Her grandmother is cooking and you have an allergy.'),
    objectif: T('Parler de ce que tu manges, signaler ton allergie et proposer ton aide.', 'Talk about what you eat, mention your allergy and offer to help.'),
    pnj: { nom: 'Mamá Rosa', emoji: '👵🏽', role: T('grand-mère et cuisinière', 'grandmother and cook') },
    etapes: [
      { pnj: D('Pasa, hijito, pasa. ¿Alguna vez has comido comida arequipeña?', 'Entre, mon petit, entre. Tu as déjà mangé de la cuisine d’Arequipa ?', 'Come in, dear, come in. Have you ever eaten food from Arequipa?'), options: [
        O('No, nunca, pero tengo muchas ganas de probarla.', 'Non, jamais, mais j’ai très envie d’y goûter.', 'No, never, but I’m really looking forward to trying it.', 2, 'Très bien : « tener ganas de ».', 'Very good: “tener ganas de”.'),
        O('Ayer comí rocoto relleno. ¡Picaba mucho!', 'Hier, j’ai mangé du piment farci. Ça piquait beaucoup !', 'Yesterday I had stuffed rocoto pepper. It was so spicy!', 2, 'Tu cites un plat local : elle sera ravie.', 'You mention a local dish: she’ll be delighted.'),
        O('No me gusta la comida.', 'Je n’aime pas la nourriture.', 'I don’t like food.', 0, 'Un mauvais début pour un déjeuner !', 'Not a great start for a lunch!') ] },
      { pnj: D('Hoy hago ocopa: papas con salsa de maní y queso. ¿Comes de todo?', 'Aujourd’hui, je fais une ocopa : pommes de terre avec une sauce aux cacahuètes et au fromage. Tu manges de tout ?', 'Today I’m making ocopa: potatoes with a peanut and cheese sauce. Do you eat everything?'), options: [
        O('Lo siento mucho, pero soy alérgico al maní.', 'Je suis vraiment désolé, mais je suis allergique aux cacahuètes.', 'I’m so sorry, but I’m allergic to peanuts.', 2, 'Essentiel et bien dit.', 'Essential, and well said.'),
        O('Casi todo, pero el maní me hace daño. ¿Lleva mucho?', 'Presque tout, mais les cacahuètes me rendent malade. Il y en a beaucoup ?', 'Almost everything, but peanuts make me ill. Is there a lot in it?', 2, 'Clair ; « me hace daño » est très courant.', 'Clear; “me hace daño” is very common.'),
        O('Sí, como de todo.', 'Oui, je mange de tout.', 'Yes, I eat everything.', 0, 'Dangereux : n’oublie pas ton allergie !', 'Dangerous: don’t forget your allergy!') ] },
      { pnj: D('¡Ay, menos mal que me lo dices! Entonces te preparo un plato aparte, sin salsa.', 'Oh, heureusement que tu me le dis ! Alors je te prépare une assiette à part, sans sauce.', 'Oh, good thing you told me! I’ll make you a separate plate, without sauce.'), options: [
        O('Muchas gracias. Siento darle tanto trabajo.', 'Merci beaucoup. Désolé de vous donner autant de travail.', 'Thank you so much. Sorry to give you so much work.', 2, 'Très délicat.', 'Very considerate.'),
        O('¡Qué amable! ¿La ayudo a pelar las papas?', 'Que c’est gentil ! Je vous aide à éplucher les pommes de terre ?', 'How kind! Shall I help you peel the potatoes?', 2, 'Proposer son aide fait toujours plaisir.', 'Offering to help always goes down well.'),
        O('Bueno, si no hay otra cosa…', 'Bon, s’il n’y a rien d’autre…', 'Well, if there’s nothing else…', 0, 'Cela peut la vexer.', 'That might hurt her feelings.') ] },
      { pnj: D('¿Qué tal está? ¿Te sirvo un poco más?', 'Alors, c’est bon ? Je t’en ressers un peu ?', 'How is it? Shall I give you some more?'), options: [
        O('Está riquísimo, pero ya no puedo más. ¡Gracias!', 'C’est délicieux, mais je n’en peux plus. Merci !', 'It’s delicious, but I’m full. Thank you!', 2, 'La façon idéale de refuser.', 'The ideal way to say no.'),
        O('Sí, un poquito más, por favor. ¿Me da la receta?', 'Oui, encore un petit peu, s’il vous plaît. Vous me donnez la recette ?', 'Yes, a little more, please. Will you give me the recipe?', 2, 'Le plus beau des compliments !', 'The best compliment of all!'),
        O('Es rico, soy lleno.', 'C’est bon, je suis plein.', 'It’s tasty, I’m full.', 1, 'Avec « estar » : « está rico, estoy lleno ».', 'With “estar”: “está rico, estoy lleno”.') ] },
    ],
    fin: D('Esta es tu casa. ¡Vuelve cuando quieras!', 'Tu es ici chez toi. Reviens quand tu veux !', 'This is your home. Come back whenever you like!') });

  // ------------------------------------------------------------ B1
  sim({ id: 'huerto-urbano-bogota', niveau: 'B1', drapeau: '🇨🇴', decor: '🌱', voix: 'es-CO', lieu: 'Bogotá',
    titre: T('Rejoindre un jardin partagé', 'Joining a community garden'), es: 'El huerto del barrio',
    contexte: T('Tu veux rejoindre le jardin partagé de ton quartier à Bogotá. Tu parles avec la coordinatrice.', 'You want to join your neighbourhood’s community garden in Bogotá. You talk to the coordinator.'),
    objectif: T('Expliquer ta motivation, poser des questions et t’engager.', 'Explain your motivation, ask questions and commit.'),
    pnj: { nom: 'Marcela', emoji: '👩🏽‍🌾', role: T('coordinatrice du jardin', 'garden coordinator') },
    etapes: [
      { pnj: D('¡Bienvenido! ¿Qué te trae por el huerto?', 'Bienvenue ! Qu’est-ce qui t’amène au jardin ?', 'Welcome! What brings you to the garden?'), options: [
        O('Me gustaría aprender a cultivar verduras y conocer a los vecinos.', 'J’aimerais apprendre à cultiver des légumes et rencontrer les voisins.', 'I’d like to learn to grow vegetables and get to know the neighbours.', 2, 'Deux bonnes raisons, bien formulées.', 'Two good reasons, well put.'),
        O('He visto el cartel en la calle y me ha dado curiosidad.', 'J’ai vu l’affiche dans la rue et ça m’a rendu curieux.', 'I saw the poster in the street and got curious.', 2, 'Naturel.', 'Natural.'),
        O('Me trajo el autobús.', 'C’est le bus qui m’a amené.', 'The bus brought me.', 1, 'Amusant, mais elle demande ta motivation.', 'Funny, but she’s asking about your motivation.') ] },
      { pnj: D('Qué bueno. ¿Tienes experiencia con las plantas?', 'Très bien. Tu as de l’expérience avec les plantes ?', 'Great. Do you have any experience with plants?'), options: [
        O('Muy poca: todas las plantas que he tenido se me han muerto.', 'Très peu : toutes les plantes que j’ai eues sont mortes.', 'Very little: every plant I’ve had has died on me.', 2, '« Se me han muerto » : tournure très espagnole.', '“Se me han muerto”: a very Spanish turn of phrase.'),
        O('Cuando era niño, ayudaba a mi abuelo en su jardín.', 'Quand j’étais enfant, j’aidais mon grand-père dans son jardin.', 'As a child I used to help my grandfather in his garden.', 2, 'Imparfait parfait pour l’habitude.', 'Perfect use of the imperfect for a habit.'),
        O('Sí, soy una planta.', 'Oui, je suis une plante.', 'Yes, I’m a plant.', 0, 'Hum… « tengo plantas », plutôt.', 'Hmm… “tengo plantas”, rather.') ] },
      { pnj: D('Aquí pedimos que cada persona venga al menos dos horas por semana. ¿Te parece posible?', 'Ici, nous demandons que chacun vienne au moins deux heures par semaine. Ça te semble possible ?', 'We ask everyone to come at least two hours a week. Does that seem possible?'), options: [
        O('Sí, siempre que pueda venir los fines de semana.', 'Oui, à condition que je puisse venir le week-end.', 'Yes, as long as I can come at weekends.', 2, '« Siempre que » + subjonctif : excellent.', '“Siempre que” + subjunctive: excellent.'),
        O('Creo que sí. ¿Y qué pasa si una semana no puedo?', 'Je crois que oui. Et si une semaine je ne peux pas ?', 'I think so. And what happens if I can’t make it one week?', 2, 'Honnête et prévoyant.', 'Honest and forward-thinking.'),
        O('Dos horas es demasiado, solo quiero los tomates.', 'Deux heures, c’est trop, je veux juste les tomates.', 'Two hours is too much, I just want the tomatoes.', 0, 'L’esprit du jardin, c’est le partage du travail.', 'The garden is about sharing the work.') ] },
      { pnj: D('No hay problema, nos organizamos en un grupo. Lo que cosechamos se reparte entre todos. ¿Tienes alguna otra duda?', 'Pas de souci, on s’organise dans un groupe. Ce qu’on récolte est partagé entre tous. Tu as d’autres questions ?', 'No problem, we organise ourselves in a group chat. What we harvest is shared among everyone. Any other questions?'), options: [
        O('¿Necesito traer mis propias herramientas?', 'Est-ce que je dois apporter mes propres outils ?', 'Do I need to bring my own tools?', 2, 'Bonne question pratique.', 'A good practical question.'),
        O('Sí: ¿se usan pesticidas o es todo ecológico?', 'Oui : vous utilisez des pesticides ou tout est bio ?', 'Yes: do you use pesticides or is it all organic?', 2, 'Question pertinente.', 'A relevant question.'),
        O('No dudo que hay dudas.', 'Je ne doute pas qu’il y a des doutes.', 'I don’t doubt there are doubts.', 0, 'Confus. « No, está todo claro » suffisait.', 'Confusing. “No, está todo claro” would do.') ] },
    ],
    fin: D('Aquí tienes unos guantes. ¡Empezamos por las lechugas!', 'Voici des gants. On commence par les laitues !', 'Here are some gloves. Let’s start with the lettuces!') });

  sim({ id: 'vuelo-cancelado-panama', niveau: 'B1', drapeau: '🇵🇦', decor: '🛫', voix: 'es-PA', lieu: 'Ciudad de Panamá',
    titre: T('Vol annulé', 'Cancelled flight'), es: 'Mi vuelo se ha cancelado',
    contexte: T('Ta correspondance à Panama est annulée à cause d’un orage. Tu dois être à Quito demain matin.', 'Your connection in Panama is cancelled because of a storm. You must be in Quito tomorrow morning.'),
    objectif: T('Obtenir un autre vol et une prise en charge.', 'Get another flight and assistance.'),
    pnj: { nom: 'Itzel', emoji: '👩🏽‍✈️', role: T('agente de la compagnie', 'airline agent') },
    etapes: [
      { pnj: D('Buenas noches. Lamento informarle de que su vuelo ha sido cancelado por mal tiempo.', 'Bonsoir. J’ai le regret de vous informer que votre vol a été annulé à cause du mauvais temps.', 'Good evening. I’m sorry to tell you your flight has been cancelled due to bad weather.'), options: [
        O('Entiendo, pero tengo que estar en Quito mañana a las diez. ¿Qué opciones hay?', 'Je comprends, mais je dois être à Quito demain à dix heures. Quelles sont les options ?', 'I understand, but I have to be in Quito at ten tomorrow. What are my options?', 2, 'Calme et orienté vers la solution.', 'Calm and solution-focused.'),
        O('¡Qué mala suerte! ¿Cuándo sale el próximo?', 'Pas de chance ! Quand part le prochain ?', 'What bad luck! When does the next one leave?', 2, 'Très naturel.', 'Very natural.'),
        O('Quiero que pare la tormenta.', 'Je veux que l’orage s’arrête.', 'I want the storm to stop.', 0, 'Le subjonctif est bon, mais elle n’y peut rien !', 'Nice subjunctive, but she can’t do that!') ] },
      { pnj: D('Hay un vuelo a las seis de la mañana, pero solo queda un asiento en el medio.', 'Il y a un vol à six heures du matin, mais il ne reste qu’un siège du milieu.', 'There’s a flight at six in the morning, but only a middle seat is left.'), options: [
        O('No me importa, resérvemelo, por favor.', 'Ça m’est égal, réservez-le-moi, s’il vous plaît.', 'I don’t mind, book it for me, please.', 2, 'Impératif + deux pronoms : bravo.', 'Imperative + two pronouns: well done.'),
        O('Con tal de llegar a tiempo, me vale cualquier asiento.', 'Du moment que j’arrive à l’heure, n’importe quel siège me va.', 'As long as I arrive on time, any seat will do.', 2, 'Belle structure avec « con tal de ».', 'Nice “con tal de” structure.'),
        O('Medio asiento es muy pequeño.', 'La moitié d’un siège, c’est très petit.', 'Half a seat is very small.', 0, '« En el medio » = au milieu.', '“En el medio” = in the middle.') ] },
      { pnj: D('Hecho. Ya tiene su nueva tarjeta de embarque. ¿Necesita algo más?', 'C’est fait. Voici votre nouvelle carte d’embarquement. Il vous faut autre chose ?', 'Done. Here’s your new boarding pass. Do you need anything else?'), options: [
        O('Sí. ¿La compañía se hace cargo del hotel y de la cena?', 'Oui. La compagnie prend-elle en charge l’hôtel et le dîner ?', 'Yes. Does the airline cover the hotel and dinner?', 2, '« Hacerse cargo de » : l’expression exacte.', '“Hacerse cargo de”: the exact phrase.'),
        O('¿Qué pasa con mi maleta? ¿Tengo que recogerla?', 'Et ma valise ? Je dois la récupérer ?', 'What about my suitcase? Do I have to collect it?', 2, 'Question très utile.', 'A very useful question.'),
        O('No, nada, duermo en el suelo.', 'Non, rien, je dors par terre.', 'No, nothing, I’ll sleep on the floor.', 1, 'Tu pourrais au moins demander un hôtel.', 'You could at least ask for a hotel.') ] },
      { pnj: D('Le damos un vale para el hotel y otro para la cena. El autobús sale de la puerta tres.', 'Nous vous donnons un bon pour l’hôtel et un autre pour le dîner. Le bus part de la porte trois.', 'Here’s a voucher for the hotel and one for dinner. The bus leaves from gate three.'), options: [
        O('Perfecto. ¿A qué hora debería estar de vuelta en el aeropuerto?', 'Parfait. À quelle heure devrais-je être de retour à l’aéroport ?', 'Perfect. What time should I be back at the airport?', 2, 'Conditionnel bien placé.', 'Well-placed conditional.'),
        O('Le agradezco mucho su ayuda. Ha sido muy amable.', 'Je vous remercie beaucoup pour votre aide. Vous avez été très aimable.', 'Thank you very much for your help. You’ve been very kind.', 2, 'Très courtois.', 'Very courteous.'),
        O('Vale, vale, vale.', 'D’accord, d’accord, d’accord.', 'OK, OK, OK.', 1, 'Jeu de mots involontaire : « un vale » est un bon.', 'Accidental pun: “un vale” is a voucher.') ] },
    ],
    fin: D('Le recomiendo que esté aquí a las cuatro. Descanse y buen viaje.', 'Je vous recommande d’être ici à quatre heures. Reposez-vous et bon voyage.', 'I recommend being here at four. Rest well and have a good trip.') });
})();
