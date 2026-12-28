// =====================================================================
//  Conversations supplémentaires (4), A1 → C1. Même format que simulations.js.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const D = (es, fr, en) => ({ es, fr, en });
  const O = (es, fr, en, note, rfr, ren) => ({ es, fr, en, note, retour: T(rfr, ren) });
  const sim = (o) => window.SIMULATIONS.push(o);

  // ------------------------------------------------------------ A1
  sim({ id: 'museo-bogota', niveau: 'A1', drapeau: '🇨🇴', decor: '🏛️', voix: 'es-CO', lieu: 'Bogotá',
    titre: T('Acheter un billet au musée', 'Buying a museum ticket'), es: 'En la taquilla del Museo del Oro',
    contexte: T('Tu visites Bogotá et tu veux voir le célèbre Musée de l’Or.', 'You’re visiting Bogotá and want to see the famous Gold Museum.'),
    objectif: T('Acheter un billet, demander l’horaire et où se trouve le vestiaire.', 'Buy a ticket, ask about opening hours and where the cloakroom is.'),
    pnj: { nom: 'Andrés', emoji: '🧑🏽‍💼', role: T('guichetier', 'ticket clerk') },
    etapes: [
      { pnj: D('¡Buenas tardes! Bienvenido al Museo del Oro. ¿En qué le puedo ayudar?', 'Bonjour ! Bienvenue au Musée de l’Or. Comment puis-je vous aider ?', 'Good afternoon! Welcome to the Gold Museum. How can I help you?'), options: [
        O('Buenas tardes. Una entrada, por favor.', 'Bonjour. Une entrée, s’il vous plaît.', 'Good afternoon. One ticket, please.', 2, 'Clair et poli.', 'Clear and polite.'),
        O('Hola. ¿Cuánto cuesta la entrada?', 'Bonjour. Combien coûte l’entrée ?', 'Hello. How much is a ticket?', 2, 'Très bonne question.', 'Very good question.'),
        O('Quiero oro.', 'Je veux de l’or.', 'I want gold.', 0, 'Tu ne vas pas acheter de l’or !', 'You’re not buying gold!') ] },
      { pnj: D('La entrada general cuesta cinco mil pesos. Para estudiantes es gratis. ¿Usted es estudiante?', 'L’entrée générale coûte cinq mille pesos. Pour les étudiants, c’est gratuit. Vous êtes étudiant ?', 'General admission is five thousand pesos. It’s free for students. Are you a student?'), options: [
        O('Sí, soy estudiante. Aquí está mi carné.', 'Oui, je suis étudiant. Voici ma carte.', 'Yes, I’m a student. Here’s my card.', 2, '¡Perfecto! Tu as bien présenté ta carte.', 'Perfect! You showed your card.'),
        O('No, no soy estudiante. Una entrada general, por favor.', 'Non, je ne suis pas étudiant. Une entrée générale, s’il vous plaît.', 'No, I’m not a student. One general ticket, please.', 2, 'Très bien.', 'Very good.'),
        O('Sí, tengo veinte.', 'Oui, j’en ai vingt.', 'Yes, I have twenty.', 0, 'Il demande si tu es étudiant.', 'He asked if you’re a student.') ] },
      { pnj: D('Muy bien. Aquí tiene su entrada. ¿Tiene alguna pregunta?', 'Très bien. Voici votre billet. Avez-vous une question ?', 'Very good. Here’s your ticket. Any questions?'), options: [
        O('Sí. ¿A qué hora cierra el museo?', 'Oui. À quelle heure ferme le musée ?', 'Yes. What time does the museum close?', 2, 'Question utile.', 'Useful question.'),
        O('¿Dónde está el guardarropa? Tengo una mochila grande.', 'Où est le vestiaire ? J’ai un grand sac à dos.', 'Where is the cloakroom? I have a big rucksack.', 2, 'Excellent : « dónde está ».', 'Excellent: “dónde está”.'),
        O('¿Qué hora es museo?', 'Quelle heure est musée ?', 'What time is museum?', 1, 'Dis plutôt : « ¿A qué hora cierra el museo? »', 'Say instead: “¿A qué hora cierra el museo?”') ] },
      { pnj: D('Cerramos a las siete. El guardarropa está al lado de la escalera, a la derecha.', 'Nous fermons à sept heures. Le vestiaire est à côté de l’escalier, à droite.', 'We close at seven. The cloakroom is next to the stairs, on the right.'), options: [
        O('Muchas gracias. ¡Hasta luego!', 'Merci beaucoup. À plus tard !', 'Thank you very much. See you later!', 2, '¡Que disfrutes del museo!', 'Enjoy the museum!'),
        O('¿A la izquierda?', 'À gauche ?', 'On the left?', 1, 'Non : « a la derecha » = à droite.', 'No: “a la derecha” = on the right.'),
        O('Adiós, cerramos a las siete.', 'Au revoir, nous fermons à sept heures.', 'Bye, we close at seven.', 0, 'C’est lui qui ferme, pas toi !', 'He closes, not you!') ] },
    ],
    fin: D('¡Con mucho gusto! Disfrute la visita.', 'Avec plaisir ! Bonne visite.', 'My pleasure! Enjoy your visit.') });

  sim({ id: 'gimnasio-madrid', niveau: 'A1', drapeau: '🇪🇸', decor: '🏋️', voix: 'es-ES', lieu: 'Madrid',
    titre: T('S’inscrire à la salle de sport', 'Joining the gym'), es: 'En la recepción del gimnasio',
    contexte: T('Tu viens d’arriver à Madrid et tu veux t’inscrire dans une salle de sport du quartier.', 'You’ve just arrived in Madrid and want to join a local gym.'),
    objectif: T('Donner ton nom, choisir un abonnement et demander les cours.', 'Give your name, choose a membership and ask about classes.'),
    pnj: { nom: 'Lucía', emoji: '👩🏻', role: T('réceptionniste', 'receptionist') },
    etapes: [
      { pnj: D('¡Hola! ¿Quieres apuntarte al gimnasio?', 'Salut ! Tu veux t’inscrire à la salle ?', 'Hi! Do you want to join the gym?'), options: [
        O('Sí, quiero apuntarme, por favor.', 'Oui, je veux m’inscrire, s’il te plaît.', 'Yes, I’d like to sign up, please.', 2, 'Parfait.', 'Perfect.'),
        O('Sí. ¿Cuánto cuesta al mes?', 'Oui. Combien ça coûte par mois ?', 'Yes. How much is it a month?', 2, 'Bonne question.', 'Good question.'),
        O('No, gracias, me gusta el gimnasio.', 'Non merci, j’aime la salle.', 'No thanks, I like the gym.', 0, 'Contradictoire !', 'That’s contradictory!') ] },
      { pnj: D('Muy bien. ¿Cómo te llamas y cuántos años tienes?', 'Très bien. Comment tu t’appelles et quel âge as-tu ?', 'Great. What’s your name and how old are you?'), options: [
        O('Me llamo Sam y tengo veintiocho años.', 'Je m’appelle Sam et j’ai vingt-huit ans.', 'My name is Sam and I’m twenty-eight.', 2, 'Tener + años : très bien.', 'Tener + años: very good.'),
        O('Soy Sam. Soy veintiocho años.', 'Je suis Sam. Je suis vingt-huit ans.', 'I’m Sam. I am twenty-eight years.', 1, 'L’âge se dit avec « tener » : tengo veintiocho años.', 'Age uses “tener”: tengo veintiocho años.'),
        O('Me llamo gimnasio.', 'Je m’appelle salle de sport.', 'My name is gym.', 0, 'Donne ton vrai prénom !', 'Give your real name!') ] },
      { pnj: D('Tenemos dos opciones: treinta euros al mes o trescientos euros al año.', 'Nous avons deux options : trente euros par mois ou trois cents euros par an.', 'We have two options: thirty euros a month or three hundred euros a year.'), options: [
        O('Prefiero pagar al mes, por favor.', 'Je préfère payer au mois, s’il te plaît.', 'I’d rather pay monthly, please.', 2, 'Clair.', 'Clear.'),
        O('Al año es más barato, ¿no? Prefiero el año.', 'À l’année, c’est moins cher, non ? Je préfère l’année.', 'Yearly is cheaper, isn’t it? I’ll take the year.', 2, 'Bien calculé !', 'Well worked out!'),
        O('Treinta años.', 'Trente ans.', 'Thirty years.', 0, 'Il s’agit d’euros, pas d’années.', 'It’s euros, not years.') ] },
      { pnj: D('Perfecto. ¿Quieres saber algo más?', 'Parfait. Tu veux savoir autre chose ?', 'Perfect. Anything else you’d like to know?'), options: [
        O('Sí. ¿Hay clases de yoga por la tarde?', 'Oui. Il y a des cours de yoga l’après-midi ?', 'Yes. Are there yoga classes in the afternoon?', 2, '« Hay » pour demander si ça existe : très bien.', '“Hay” to ask if something exists: very good.'),
        O('¿Dónde están los vestuarios?', 'Où sont les vestiaires ?', 'Where are the changing rooms?', 2, 'Très utile.', 'Very useful.'),
        O('¿Están clases de yoga?', 'Sont des cours de yoga ?', 'Are yoga classes?', 1, 'Pour l’existence : « ¿Hay clases…? »', 'For existence: “¿Hay clases…?”') ] },
    ],
    fin: D('Sí, los martes y jueves a las siete. ¡Bienvenido!', 'Oui, le mardi et le jeudi à sept heures. Bienvenue !', 'Yes, Tuesdays and Thursdays at seven. Welcome!') });

  // ------------------------------------------------------------ A2
  sim({ id: 'peluqueria-buenosaires', niveau: 'A2', drapeau: '🇦🇷', decor: '💇', voix: 'es-AR', lieu: 'Buenos Aires',
    titre: T('Chez le coiffeur', 'At the hairdresser’s'), es: 'Cortarse el pelo en Palermo',
    contexte: T('Tu as rendez-vous dans un salon de coiffure du quartier de Palermo. Le coiffeur parle avec le « vos » argentin.', 'You have an appointment at a hair salon in Palermo. The hairdresser uses Argentine “vos”.'),
    objectif: T('Expliquer la coupe que tu veux et réagir au résultat.', 'Explain the haircut you want and react to the result.'),
    pnj: { nom: 'Facundo', emoji: '🧔🏻', role: T('coiffeur', 'hairdresser') },
    etapes: [
      { pnj: D('¡Hola! Sentate acá. ¿Qué te querés hacer hoy?', 'Salut ! Assieds-toi ici. Qu’est-ce que tu veux te faire aujourd’hui ?', 'Hi! Sit here. What would you like done today?'), options: [
        O('Quiero cortarme el pelo, pero no mucho. Solo las puntas.', 'Je veux me faire couper les cheveux, mais pas beaucoup. Juste les pointes.', 'I’d like a haircut, but not much. Just the ends.', 2, 'Précis, parfait.', 'Precise, perfect.'),
        O('Cortar pelo corto, mucho.', 'Couper cheveux court, beaucoup.', 'Cut hair short, a lot.', 1, 'Compréhensible ; essaie : « Lo quiero bastante corto ».', 'Understandable; try: “Lo quiero bastante corto”.'),
        O('Quiero un café.', 'Je veux un café.', 'I want a coffee.', 0, 'Tu es chez le coiffeur !', 'You’re at the hairdresser’s!') ] },
      { pnj: D('Dale. ¿Y el flequillo? ¿Lo dejo largo o lo corto?', 'D’accord. Et la frange ? Je la laisse longue ou je la coupe ?', 'OK. And the fringe? Shall I leave it long or cut it?'), options: [
        O('Córtalo un poco, que me molesta en los ojos.', 'Coupe-la un peu, elle me gêne pour les yeux.', 'Cut it a little, it gets in my eyes.', 2, 'Très bien : impératif + raison.', 'Very good: imperative + reason.'),
        O('Déjalo como está, por favor.', 'Laisse-la comme elle est, s’il te plaît.', 'Leave it as it is, please.', 2, 'Clair.', 'Clear.'),
        O('Sí.', 'Oui.', 'Yes.', 1, 'Oui à quoi ? Il t’a proposé deux options.', 'Yes to what? He gave you two options.') ] },
      { pnj: D('Listo. Mirate en el espejo. ¿Qué te parece?', 'Voilà. Regarde-toi dans le miroir. Qu’en penses-tu ?', 'Done. Look in the mirror. What do you think?'), options: [
        O('¡Me encanta! Me queda muy bien.', 'J’adore ! Ça me va très bien.', 'I love it! It really suits me.', 2, '« Quedar bien » : parfait.', '“Quedar bien”: perfect.'),
        O('Está bien, pero un poco más corto atrás, por favor.', 'C’est bien, mais un peu plus court derrière, s’il te plaît.', 'It’s nice, but a bit shorter at the back, please.', 2, 'Demande polie et précise.', 'Polite, precise request.'),
        O('Es feo.', 'C’est moche.', 'It’s ugly.', 0, 'Très direct… sois plus diplomate.', 'Very blunt… be more tactful.') ] },
      { pnj: D('Bárbaro. Son ocho mil pesos. ¿Pagás en efectivo o con tarjeta?', 'Génial. Ça fait huit mille pesos. Tu paies en espèces ou par carte ?', 'Great. That’s eight thousand pesos. Cash or card?'), options: [
        O('Con tarjeta, por favor. ¡Muchas gracias, Facundo!', 'Par carte, s’il te plaît. Merci beaucoup, Facundo !', 'By card, please. Thanks a lot, Facundo!', 2, 'Parfait.', 'Perfect.'),
        O('En efectivo. Aquí tienes.', 'En espèces. Voilà.', 'Cash. Here you go.', 2, 'Très bien.', 'Very good.'),
        O('¿Ocho pesos?', 'Huit pesos ?', 'Eight pesos?', 1, 'Huit MILLE pesos (« ocho mil »).', 'Eight THOUSAND pesos (“ocho mil”).') ] },
    ],
    fin: D('¡Gracias a vos! Volvé cuando quieras.', 'Merci à toi ! Reviens quand tu veux.', 'Thank you! Come back any time.') });

  sim({ id: 'coche-tenerife', niveau: 'A2', drapeau: '🇪🇸', decor: '🚗', voix: 'es-ES', lieu: 'Tenerife',
    titre: T('Louer une voiture', 'Renting a car'), es: 'Alquilar un coche en el aeropuerto',
    contexte: T('Tu arrives à l’aéroport de Tenerife et tu veux louer une petite voiture pour une semaine.', 'You land at Tenerife airport and want to rent a small car for a week.'),
    objectif: T('Réserver la voiture, comprendre l’assurance et le carburant.', 'Book the car and understand the insurance and fuel policy.'),
    pnj: { nom: 'Carmelo', emoji: '👨🏽', role: T('agent de location', 'rental agent') },
    etapes: [
      { pnj: D('Buenos días. ¿Tiene una reserva?', 'Bonjour. Vous avez une réservation ?', 'Good morning. Do you have a booking?'), options: [
        O('No, no tengo reserva. ¿Tienen un coche pequeño para una semana?', 'Non, je n’ai pas de réservation. Vous avez une petite voiture pour une semaine ?', 'No, I don’t. Do you have a small car for a week?', 2, 'Clair et complet.', 'Clear and complete.'),
        O('Sí, a nombre de García.', 'Oui, au nom de García.', 'Yes, under the name García.', 2, '« A nombre de » : très naturel.', '“A nombre de”: very natural.'),
        O('Reserva coche.', 'Réservation voiture.', 'Booking car.', 1, 'Fais une phrase : « Quiero alquilar un coche ».', 'Make a sentence: “Quiero alquilar un coche”.') ] },
      { pnj: D('Tenemos un utilitario por doscientos euros la semana, con seguro básico. ¿Quiere el seguro a todo riesgo?', 'Nous avons une citadine à deux cents euros la semaine, avec l’assurance de base. Vous voulez l’assurance tous risques ?', 'We have a small car for two hundred euros a week with basic insurance. Would you like fully comprehensive cover?'), options: [
        O('¿Cuánto cuesta el seguro a todo riesgo?', 'Combien coûte l’assurance tous risques ?', 'How much is the fully comprehensive insurance?', 2, 'Bonne question avant de décider.', 'Good question before deciding.'),
        O('No, gracias, con el seguro básico es suficiente.', 'Non merci, l’assurance de base suffit.', 'No thanks, basic insurance is enough.', 2, 'Clair.', 'Clear.'),
        O('No entiendo. ¿Puede hablar más despacio?', 'Je ne comprends pas. Vous pouvez parler plus lentement ?', 'I don’t understand. Could you speak more slowly?', 1, 'Utile si besoin !', 'Useful if needed!') ] },
      { pnj: D('Son cincuenta euros más. El coche se entrega con el depósito lleno y hay que devolverlo lleno.', 'C’est cinquante euros de plus. La voiture est remise avec le plein et il faut la rendre avec le plein.', 'It’s fifty euros extra. The car comes with a full tank and must be returned full.'), options: [
        O('Vale, lo devolveré con el depósito lleno. ¿Dónde hay una gasolinera?', 'D’accord, je la rendrai avec le plein. Où y a-t-il une station-service ?', 'OK, I’ll return it full. Where is there a petrol station?', 2, 'Futur + question pratique : excellent.', 'Future + practical question: excellent.'),
        O('Vale, entendido.', 'D’accord, compris.', 'OK, understood.', 2, 'Bien.', 'Good.'),
        O('¿El depósito está vacío?', 'Le réservoir est vide ?', 'Is the tank empty?', 1, 'Non : « lleno » = plein.', 'No: “lleno” = full.') ] },
      { pnj: D('Hay una a dos kilómetros. Necesito su carné de conducir y una tarjeta de crédito.', 'Il y en a une à deux kilomètres. J’ai besoin de votre permis de conduire et d’une carte de crédit.', 'There’s one two kilometres away. I need your driving licence and a credit card.'), options: [
        O('Aquí tiene mi carné y mi tarjeta.', 'Voici mon permis et ma carte.', 'Here’s my licence and my card.', 2, 'Parfait.', 'Perfect.'),
        O('Solo tengo tarjeta de débito. ¿Es un problema?', 'Je n’ai qu’une carte de débit. C’est un problème ?', 'I only have a debit card. Is that a problem?', 2, 'Question réaliste et bien formulée.', 'Realistic, well-phrased question.'),
        O('No conduzco.', 'Je ne conduis pas.', 'I don’t drive.', 0, 'Alors pourquoi louer une voiture ?', 'Then why rent a car?') ] },
    ],
    fin: D('Todo listo. Aquí tiene las llaves. ¡Buen viaje por la isla!', 'Tout est prêt. Voici les clés. Bon voyage sur l’île !', 'All set. Here are the keys. Enjoy the island!') });

  // ------------------------------------------------------------ B1
  sim({ id: 'paquete-santiago', niveau: 'B1', drapeau: '🇨🇱', decor: '📦', voix: 'es-CL', lieu: 'Santiago',
    titre: T('Un colis perdu', 'A lost parcel'), es: 'Reclamar un paquete que no llegó',
    contexte: T('Tu attends depuis dix jours un colis commandé en ligne. Le suivi indique « livré », mais tu n’as rien reçu. Tu appelles le service client.', 'You’ve been waiting ten days for an online order. Tracking says “delivered”, but you got nothing. You call customer service.'),
    objectif: T('Expliquer le problème, donner les informations et obtenir une solution.', 'Explain the problem, give the details and get a solution.'),
    pnj: { nom: 'Javiera', emoji: '👩🏻‍💻', role: T('service client', 'customer service') },
    etapes: [
      { pnj: D('Buenas tardes, le habla Javiera. ¿En qué la puedo ayudar?', 'Bonjour, ici Javiera. Comment puis-je vous aider ?', 'Good afternoon, Javiera speaking. How can I help?'), options: [
        O('Hola, llamo porque el seguimiento dice que mi paquete fue entregado, pero no lo he recibido.', 'Bonjour, j’appelle parce que le suivi indique que mon colis a été livré, mais je ne l’ai pas reçu.', 'Hello, I’m calling because tracking says my parcel was delivered, but I haven’t received it.', 2, 'Problème clair, temps bien choisis.', 'Clear problem, well-chosen tenses.'),
        O('Mi paquete no está.', 'Mon colis n’est pas là.', 'My parcel isn’t here.', 1, 'Donne plus de contexte.', 'Give more context.'),
        O('Quiero comprar un paquete.', 'Je veux acheter un colis.', 'I want to buy a parcel.', 0, 'Ce n’est pas ton problème.', 'That’s not your issue.') ] },
      { pnj: D('Lo siento mucho. ¿Me podría dar el número de seguimiento?', 'Je suis vraiment désolée. Pourriez-vous me donner le numéro de suivi ?', 'I’m very sorry. Could you give me the tracking number?'), options: [
        O('Claro, es el CL-4587-21. Lo pedí el día tres.', 'Bien sûr, c’est le CL-4587-21. Je l’ai commandé le trois.', 'Of course, it’s CL-4587-21. I ordered it on the third.', 2, 'Précis.', 'Precise.'),
        O('No lo tengo aquí, pero tengo el número de pedido.', 'Je ne l’ai pas ici, mais j’ai le numéro de commande.', 'I don’t have it here, but I have the order number.', 2, 'Bonne alternative.', 'Good alternative.'),
        O('¿Qué es un número?', 'Qu’est-ce qu’un numéro ?', 'What’s a number?', 0, 'Tu le sais bien !', 'You know that!') ] },
      { pnj: D('Según el sistema, el repartidor lo dejó en conserjería el martes. ¿Preguntó allí?', 'D’après le système, le livreur l’a laissé à la conciergerie mardi. Vous avez demandé là-bas ?', 'According to the system, the driver left it with the concierge on Tuesday. Did you ask there?'), options: [
        O('Sí, ya pregunté y el conserje me dijo que no había recibido nada.', 'Oui, j’ai déjà demandé et le concierge m’a dit qu’il n’avait rien reçu.', 'Yes, I already asked and the concierge said he hadn’t received anything.', 2, 'Discours rapporté + plus-que-parfait : excellent.', 'Reported speech + pluperfect: excellent.'),
        O('No, no pregunté. Voy a preguntar y la vuelvo a llamar.', 'Non, je n’ai pas demandé. Je vais demander et je vous rappelle.', 'No, I didn’t. I’ll ask and call you back.', 1, 'Raisonnable, mais vérifie d’abord avant d’appeler !', 'Reasonable, but check before calling!'),
        O('El conserje es mi amigo.', 'Le concierge est mon ami.', 'The concierge is my friend.', 0, 'Ça ne répond pas à la question.', 'That doesn’t answer the question.') ] },
      { pnj: D('Entiendo. Voy a abrir una reclamación. Podemos reenviarle el pedido o devolverle el dinero. ¿Qué prefiere?', 'Je comprends. Je vais ouvrir une réclamation. Nous pouvons vous renvoyer la commande ou vous rembourser. Que préférez-vous ?', 'I see. I’ll open a claim. We can resend the order or refund you. Which would you prefer?'), options: [
        O('Preferiría que me lo reenviaran, por favor. ¿Cuánto tardaría?', 'Je préférerais que vous me le renvoyiez, s’il vous plaît. Combien de temps cela prendrait-il ?', 'I’d rather you resent it, please. How long would it take?', 2, 'Conditionnel + subjonctif imparfait : très poli.', 'Conditional + imperfect subjunctive: very polite.'),
        O('Quiero que me devuelvan el dinero.', 'Je veux que vous me remboursiez.', 'I want a refund.', 2, 'Subjonctif correct.', 'Correct subjunctive.'),
        O('Quiero que me devuelven el dinero.', 'Je veux que vous me remboursez.', 'I want that you refund me.', 1, 'Après « quiero que » : subjonctif (devuelvan).', 'After “quiero que”: subjunctive (devuelvan).') ] },
    ],
    fin: D('Listo, le llegará un correo de confirmación. Disculpe las molestias.', 'C’est fait, vous recevrez un courriel de confirmation. Excusez-nous pour la gêne.', 'Done, you’ll receive a confirmation email. Sorry for the inconvenience.') });

  sim({ id: 'reforma-valencia', niveau: 'B1', drapeau: '🇪🇸', decor: '🛠️', voix: 'es-ES', lieu: 'Valencia',
    titre: T('Un devis pour des travaux', 'A quote for building work'), es: 'Pedir presupuesto para reformar la cocina',
    contexte: T('Tu veux rénover la cuisine de ton appartement à Valence. Un entrepreneur vient voir les lieux.', 'You want to renovate the kitchen in your Valencia flat. A builder comes to look.'),
    objectif: T('Décrire les travaux, négocier le délai et demander un devis écrit.', 'Describe the work, negotiate the timeline and ask for a written quote.'),
    pnj: { nom: 'Vicente', emoji: '👷🏻‍♂️', role: T('entrepreneur', 'builder') },
    etapes: [
      { pnj: D('Bueno, a ver esta cocina. ¿Qué tenía pensado hacer?', 'Bon, voyons cette cuisine. Qu’aviez-vous pensé faire ?', 'Right, let’s see this kitchen. What did you have in mind?'), options: [
        O('Me gustaría cambiar los azulejos y los muebles, y si es posible, tirar este tabique.', 'J’aimerais changer le carrelage et les meubles, et si possible abattre cette cloison.', 'I’d like to change the tiles and units, and if possible knock down this wall.', 2, 'Conditionnel poli + vocabulaire précis.', 'Polite conditional + precise vocabulary.'),
        O('Todo nuevo.', 'Tout neuf.', 'All new.', 1, 'Trop vague pour un devis.', 'Too vague for a quote.'),
        O('Me gusta mucho la cocina.', 'J’aime beaucoup la cuisine.', 'I really like cooking / the kitchen.', 0, 'Ambigu et hors sujet.', 'Ambiguous and off topic.') ] },
      { pnj: D('El tabique se puede tirar, no es de carga. Pero habría que cambiar también la instalación eléctrica, que es muy antigua.', 'On peut abattre la cloison, elle n’est pas porteuse. Mais il faudrait aussi changer l’installation électrique, qui est très ancienne.', 'The wall can come down, it’s not load-bearing. But the wiring would need replacing too; it’s very old.'), options: [
        O('Si es necesario por seguridad, de acuerdo. ¿Eso encarecería mucho la obra?', 'Si c’est nécessaire pour la sécurité, d’accord. Est-ce que ça rendrait les travaux beaucoup plus chers ?', 'If it’s needed for safety, fine. Would that make the job much more expensive?', 2, 'Réaction raisonnable + question sur le coût.', 'Reasonable reaction + cost question.'),
        O('¿Está seguro de que es necesario? Me gustaría que me lo explicara.', 'Vous êtes sûr que c’est nécessaire ? J’aimerais que vous me l’expliquiez.', 'Are you sure it’s necessary? I’d like you to explain.', 2, 'Prudent et bien formulé.', 'Cautious and well phrased.'),
        O('No, la electricidad no.', 'Non, pas l’électricité.', 'No, not the electrics.', 1, 'Refus sans argument : risqué.', 'Refusing without a reason: risky.') ] },
      { pnj: D('Calculo unas tres semanas de obra. Podría empezar dentro de un mes.', 'Je compte environ trois semaines de travaux. Je pourrais commencer dans un mois.', 'I reckon about three weeks of work. I could start in a month.'), options: [
        O('¿No podría empezar antes? Es que en un mes llegan mis padres de visita.', 'Vous ne pourriez pas commencer plus tôt ? C’est que dans un mois, mes parents viennent me voir.', 'Couldn’t you start sooner? My parents are visiting in a month.', 2, '« Es que » pour justifier : très naturel.', '“Es que” to justify: very natural.'),
        O('Perfecto, me viene bien.', 'Parfait, ça me convient.', 'Perfect, that suits me.', 2, 'Clair.', 'Clear.'),
        O('Tres semanas es mucho, adiós.', 'Trois semaines, c’est beaucoup, au revoir.', 'Three weeks is a lot, goodbye.', 0, 'Négocie au lieu de partir !', 'Negotiate instead of leaving!') ] },
      { pnj: D('Veré qué puedo hacer. Le paso el presupuesto esta semana.', 'Je verrai ce que je peux faire. Je vous envoie le devis cette semaine.', 'I’ll see what I can do. I’ll send you the quote this week.'), options: [
        O('Muy bien. ¿Me lo puede mandar por escrito, con el detalle de materiales y mano de obra?', 'Très bien. Vous pouvez me l’envoyer par écrit, avec le détail des matériaux et de la main-d’œuvre ?', 'Great. Could you send it in writing, with materials and labour itemised?', 2, 'Réflexe professionnel.', 'Professional reflex.'),
        O('Gracias. Espero que no sea muy caro.', 'Merci. J’espère que ce ne sera pas trop cher.', 'Thanks. I hope it won’t be too expensive.', 2, 'Esperar que + subjonctif : bien.', 'Esperar que + subjunctive: good.'),
        O('Gracias. Espero que no es muy caro.', 'Merci. J’espère que ce n’est pas trop cher.', 'Thanks. I hope it isn’t too expensive.', 1, 'Après « espero que » : subjonctif (sea).', 'After “espero que”: subjunctive (sea).') ] },
    ],
    fin: D('Hecho. Le llamo el viernes y lo hablamos.', 'Entendu. Je vous appelle vendredi et on en parle.', 'Deal. I’ll call you on Friday and we’ll talk.') });

  // ------------------------------------------------------------ B2
  sim({ id: 'seguro-bilbao', niveau: 'B2', drapeau: '🇪🇸', decor: '🛡️', voix: 'es-ES', lieu: 'Bilbao',
    titre: T('Déclarer un dégât des eaux', 'Reporting water damage'), es: 'Dar un parte al seguro de hogar',
    contexte: T('Une fuite dans l’appartement du dessus a abîmé ton plafond et ton ordinateur. Tu appelles ton assurance habitation.', 'A leak from the flat upstairs has damaged your ceiling and your computer. You call your home insurer.'),
    objectif: T('Décrire le sinistre, vérifier la couverture et organiser l’expertise.', 'Describe the incident, check the cover and arrange the assessment.'),
    pnj: { nom: 'Iñaki', emoji: '👨🏻‍💼', role: T('gestionnaire de sinistres', 'claims handler') },
    etapes: [
      { pnj: D('Seguros Norte, buenos días. Dígame.', 'Seguros Norte, bonjour. Je vous écoute.', 'Seguros Norte, good morning. Go ahead.'), options: [
        O('Buenos días. Quería dar un parte: anoche hubo una fuga en el piso de arriba y se me ha estropeado el techo del salón.', 'Bonjour. Je voulais déclarer un sinistre : hier soir il y a eu une fuite à l’étage du dessus et le plafond de mon salon est abîmé.', 'Good morning. I’d like to make a claim: last night there was a leak upstairs and my living-room ceiling is damaged.', 2, 'Vocabulaire juste et « se me ha estropeado » : très naturel.', 'Accurate vocabulary and “se me ha estropeado”: very natural.'),
        O('Hay agua en mi casa.', 'Il y a de l’eau chez moi.', 'There’s water in my house.', 1, 'Trop vague pour un dossier.', 'Too vague for a claim.'),
        O('Quiero cambiar de seguro.', 'Je veux changer d’assurance.', 'I want to switch insurer.', 0, 'Pas maintenant !', 'Not now!') ] },
      { pnj: D('Vaya, lo siento. ¿Ha habido otros daños, aparte del techo?', 'Oh, je suis désolé. Y a-t-il eu d’autres dégâts, à part le plafond ?', 'Oh dear, I’m sorry. Was anything else damaged apart from the ceiling?'), options: [
        O('Sí, el agua cayó sobre mi ordenador portátil y ya no se enciende. Además, la pared tiene manchas de humedad.', 'Oui, l’eau est tombée sur mon ordinateur portable et il ne s’allume plus. En plus, le mur a des taches d’humidité.', 'Yes, water fell on my laptop and it won’t turn on. Also, the wall has damp stains.', 2, 'Inventaire précis.', 'Precise list.'),
        O('Creo que no, pero no estoy seguro de que el ordenador funcione bien.', 'Je ne crois pas, mais je ne suis pas sûr que l’ordinateur fonctionne bien.', 'I don’t think so, but I’m not sure the computer works properly.', 2, 'Subjonctif après le doute : bien.', 'Subjunctive after doubt: good.'),
        O('No sé, no lo he mirado.', 'Je ne sais pas, je n’ai pas regardé.', 'I don’t know, I haven’t looked.', 1, 'Vérifie avant d’appeler.', 'Check before calling.') ] },
      { pnj: D('Su póliza cubre los daños por agua, pero los aparatos electrónicos tienen una franquicia de ciento cincuenta euros.', 'Votre contrat couvre les dégâts des eaux, mais les appareils électroniques ont une franchise de cent cinquante euros.', 'Your policy covers water damage, but electronic devices carry a €150 excess.'), options: [
        O('Entiendo. ¿Y no debería hacerse cargo el seguro del vecino, ya que la fuga venía de su piso?', 'Je comprends. Et ce ne serait pas à l’assurance du voisin de prendre en charge, puisque la fuite venait de chez lui ?', 'I see. Shouldn’t the neighbour’s insurance pay, since the leak came from their flat?', 2, 'Argument pertinent et bien construit.', 'Relevant, well-built argument.'),
        O('Vale, lo acepto. ¿Qué tengo que hacer ahora?', 'D’accord, j’accepte. Que dois-je faire maintenant ?', 'OK, fine. What do I need to do now?', 2, 'Pragmatique.', 'Pragmatic.'),
        O('¡Eso es un robo!', 'C’est du vol !', 'That’s daylight robbery!', 0, 'L’agressivité ne t’aidera pas.', 'Aggression won’t help.') ] },
      { pnj: D('Buena pregunta: lo tramitaremos entre compañías. Mandaremos un perito. ¿Cuándo le vendría bien?', 'Bonne question : nous réglerons ça entre compagnies. Nous enverrons un expert. Quand cela vous arrangerait-il ?', 'Good point: we’ll handle it between insurers. We’ll send an assessor. When would suit you?'), options: [
        O('Cuanto antes, mejor. Mañana por la tarde estoy en casa. Mientras tanto, ¿saco fotos de los daños?', 'Le plus tôt sera le mieux. Demain après-midi je suis chez moi. En attendant, je prends des photos des dégâts ?', 'The sooner the better. I’m home tomorrow afternoon. Meanwhile, should I photograph the damage?', 2, 'Excellent réflexe.', 'Excellent instinct.'),
        O('Cuando quiera, no tengo prisa.', 'Quand vous voulez, je ne suis pas pressé.', 'Whenever, I’m in no hurry.', 1, 'Avec de l’humidité, mieux vaut ne pas attendre.', 'With damp, better not to wait.'),
        O('Cuando venga, le abro.', 'Quand il viendra, je lui ouvre.', 'When he comes, I’ll let him in.', 1, 'Correct, mais propose une date !', 'Correct, but suggest a date!') ] },
    ],
    fin: D('Sí, fotos y facturas, todo ayuda. Le confirmo la cita por SMS. Que tenga buen día.', 'Oui, photos et factures, tout aide. Je vous confirme le rendez-vous par SMS. Bonne journée.', 'Yes, photos and receipts all help. I’ll confirm the appointment by text. Have a good day.') });

  sim({ id: 'ia-montevideo', niveau: 'B2', drapeau: '🇺🇾', decor: '🤖', voix: 'es-UY', lieu: 'Montevideo',
    titre: T('L’IA au bureau : réunion d’équipe', 'AI at work: team meeting'), es: 'Debatir el uso de la inteligencia artificial en la oficina',
    contexte: T('Ta cheffe propose d’utiliser un assistant d’IA pour répondre aux clients. Elle te demande ton avis en réunion.', 'Your manager proposes using an AI assistant to answer customers. She asks your opinion in a meeting.'),
    objectif: T('Donner un avis nuancé, poser des conditions et proposer un essai.', 'Give a nuanced view, set conditions and propose a trial.'),
    pnj: { nom: 'Valentina', emoji: '👩🏼‍💼', role: T('cheffe d’équipe', 'team leader') },
    etapes: [
      { pnj: D('Bueno, ¿qué opinás de usar un asistente virtual para atender a los clientes?', 'Bon, que penses-tu d’utiliser un assistant virtuel pour répondre aux clients ?', 'So, what do you think about using a virtual assistant for customer service?'), options: [
        O('Me parece una buena idea para las preguntas frecuentes, aunque no creo que pueda sustituir a una persona en los casos complejos.', 'Ça me semble une bonne idée pour les questions fréquentes, même si je ne crois pas qu’il puisse remplacer une personne dans les cas complexes.', 'It seems good for FAQs, although I don’t think it can replace a person in complex cases.', 2, 'Avis nuancé + subjonctif après « no creo que ».', 'Nuanced view + subjunctive after “no creo que”.'),
        O('Es fantástico, hay que usarlo para todo.', 'C’est fantastique, il faut l’utiliser pour tout.', 'It’s fantastic, we should use it for everything.', 1, 'Enthousiaste mais sans nuance.', 'Enthusiastic but unnuanced.'),
        O('No creo que es útil.', 'Je ne crois pas que c’est utile.', 'I don’t think it’s useful.', 1, '« No creo que » + subjonctif : sea.', '“No creo que” + subjunctive: sea.') ] },
      { pnj: D('¿Y qué riesgos ves?', 'Et quels risques vois-tu ?', 'And what risks do you see?'), options: [
        O('Sobre todo, que dé información incorrecta con mucha seguridad. Y habría que cuidar la privacidad de los datos de los clientes.', 'Surtout qu’il donne des informations fausses avec beaucoup d’assurance. Et il faudrait protéger la confidentialité des données des clients.', 'Mainly that it gives wrong information confidently. And we’d need to protect customer data privacy.', 2, 'Deux risques précis, bien formulés.', 'Two precise, well-phrased risks.'),
        O('Que nos quite el trabajo a todos.', 'Qu’il nous prenne notre travail à tous.', 'That it takes all our jobs.', 1, 'Inquiétude légitime, mais développe.', 'Fair worry, but develop it.'),
        O('Ninguno.', 'Aucun.', 'None.', 0, 'Peu crédible.', 'Hardly credible.') ] },
      { pnj: D('Tenés razón. ¿Cómo lo organizarías vos, entonces?', 'Tu as raison. Comment tu l’organiserais, alors ?', 'You’re right. How would you organise it, then?'), options: [
        O('Propondría una prueba de un mes: que el asistente prepare las respuestas y que una persona las revise antes de enviarlas.', 'Je proposerais un essai d’un mois : que l’assistant prépare les réponses et qu’une personne les relise avant de les envoyer.', 'I’d propose a one-month trial: the assistant drafts replies and a person checks them before sending.', 2, 'Proposition concrète, subjonctif bien employé.', 'Concrete proposal, subjunctive well used.'),
        O('Lo usaría solo fuera del horario de oficina, para que los clientes tengan una primera respuesta.', 'Je l’utiliserais seulement en dehors des heures de bureau, pour que les clients aient une première réponse.', 'I’d only use it out of hours, so customers get a first reply.', 2, '« Para que » + subjonctif : très bien.', '“Para que” + subjunctive: very good.'),
        O('No sé, decidí vos.', 'Je ne sais pas, décide, toi.', 'I don’t know, you decide.', 0, 'Elle te demande ton avis.', 'She’s asking for your view.') ] },
      { pnj: D('Me gusta. ¿Y cómo sabríamos si funciona?', 'Ça me plaît. Et comment saurions-nous si ça marche ?', 'I like it. And how would we know if it works?'), options: [
        O('Podríamos medir el tiempo de respuesta y la satisfacción de los clientes, y compararlo con el mes anterior.', 'Nous pourrions mesurer le temps de réponse et la satisfaction des clients, et comparer avec le mois précédent.', 'We could measure response time and customer satisfaction and compare with the previous month.', 2, 'Critères mesurables : très professionnel.', 'Measurable criteria: very professional.'),
        O('Preguntando al equipo si está contento.', 'En demandant à l’équipe si elle est contente.', 'By asking the team if they’re happy.', 1, 'Utile, mais incomplet : et les clients ?', 'Useful but incomplete: what about customers?'),
        O('Si funciona, funciona.', 'Si ça marche, ça marche.', 'If it works, it works.', 0, 'Pas d’indicateur.', 'No indicator.') ] },
    ],
    fin: D('Perfecto. Preparame una propuesta por escrito y la presentamos el lunes.', 'Parfait. Prépare-moi une proposition écrite et on la présente lundi.', 'Perfect. Write me up a proposal and we’ll present it on Monday.') });

  // ------------------------------------------------------------ C1
  sim({ id: 'aranceles-lima', niveau: 'C1', drapeau: '🇵🇪', decor: '🌐', voix: 'es-PE', lieu: 'Lima',
    titre: T('Négociation commerciale', 'Trade negotiation'), es: 'Negociar un acuerdo de exportación',
    contexte: T('Tu représentes une coopérative de café qui veut exporter vers le Pérou. Une représentante du ministère du Commerce t’explique les nouveaux droits de douane.', 'You represent a coffee cooperative wanting to export to Peru. A trade ministry official explains the new tariffs.'),
    objectif: T('Défendre ta position, proposer des contreparties et obtenir un engagement écrit.', 'Defend your position, offer concessions and secure a written commitment.'),
    pnj: { nom: 'Dra. Quispe', emoji: '👩🏽‍💼', role: T('directrice du commerce extérieur', 'director of foreign trade') },
    etapes: [
      { pnj: D('Como sabe, a partir de enero se aplicará un arancel del doce por ciento a las importaciones de café tostado.', 'Comme vous le savez, à partir de janvier, un droit de douane de douze pour cent s’appliquera aux importations de café torréfié.', 'As you know, from January a 12% tariff will apply to roasted coffee imports.'), options: [
        O('Somos conscientes de ello. No obstante, cabe recordar que nuestra cooperativa trabaja con comercio justo y genera empleo local en la distribución.', 'Nous en sommes conscients. Néanmoins, il convient de rappeler que notre coopérative pratique le commerce équitable et crée des emplois locaux dans la distribution.', 'We’re aware of that. Nevertheless, it’s worth recalling that our cooperative works with fair trade and creates local distribution jobs.', 2, 'Marqueurs soutenus (no obstante, cabe recordar) : registre C1.', 'Formal markers (no obstante, cabe recordar): C1 register.'),
        O('Doce por ciento es demasiado.', 'Douze pour cent, c’est trop.', 'Twelve per cent is too much.', 1, 'Juste, mais sans argument.', 'Fair, but no argument.'),
        O('Entonces no exportamos.', 'Alors nous n’exportons pas.', 'Then we won’t export.', 0, 'Tu fermes la négociation.', 'You close the negotiation.') ] },
      { pnj: D('Entiendo, pero el arancel busca proteger a los productores nacionales, que atraviesan una situación delicada.', 'Je comprends, mais ce droit de douane vise à protéger les producteurs nationaux, qui traversent une situation délicate.', 'I understand, but the tariff aims to protect domestic producers, who are going through a difficult time.'), options: [
        O('Precisamente por eso, proponemos importar solo café verde y tostarlo aquí, en alianza con tostadores peruanos. Así el valor añadido se quedaría en el país.', 'C’est précisément pour cela que nous proposons d’importer seulement du café vert et de le torréfier ici, en partenariat avec des torréfacteurs péruviens. Ainsi, la valeur ajoutée resterait dans le pays.', 'That’s exactly why we propose importing only green coffee and roasting it here with Peruvian roasters. That way the added value would stay in the country.', 2, 'Contre-proposition gagnant-gagnant.', 'Win-win counter-proposal.'),
        O('Comprendo su postura, aunque dudo que un arancel sea la medida más eficaz a largo plazo.', 'Je comprends votre position, même si je doute qu’un droit de douane soit la mesure la plus efficace à long terme.', 'I understand your position, although I doubt a tariff is the most effective long-term measure.', 2, 'Concession + doute au subjonctif.', 'Concession + doubt with subjunctive.'),
        O('Los productores nacionales no son mi problema.', 'Les producteurs nationaux ne sont pas mon problème.', 'Domestic producers aren’t my problem.', 0, 'Maladroit face à une représentante de l’État.', 'Clumsy in front of a government official.') ] },
      { pnj: D('Es una propuesta interesante. Tendríamos que estudiar si el café verde queda exento.', 'C’est une proposition intéressante. Il faudrait étudier si le café vert est exonéré.', 'That’s an interesting proposal. We’d have to look at whether green coffee is exempt.'), options: [
        O('Si quedara exento, estaríamos dispuestos a comprometernos a contratar personal local y a compartir formación técnica.', 'S’il était exonéré, nous serions disposés à nous engager à embaucher du personnel local et à partager une formation technique.', 'If it were exempt, we’d be willing to commit to hiring local staff and sharing technical training.', 2, 'Hypothèse (si + subj. imparfait) + engagement concret.', 'Hypothesis (si + imperfect subj.) + concrete commitment.'),
        O('Le agradecería que nos diera una respuesta antes de fin de mes.', 'Je vous serais reconnaissant de nous donner une réponse avant la fin du mois.', 'I’d be grateful for an answer before the end of the month.', 2, 'Formule de politesse soutenue.', 'Formal politeness.'),
        O('Si queda exento, estaremos contentos.', 'S’il est exonéré, nous serons contents.', 'If it’s exempt, we’ll be happy.', 1, 'Correct, mais n’offre rien en échange.', 'Correct, but offers nothing in return.') ] },
      { pnj: D('Lo trasladaré al viceministro. ¿Podrían enviarnos una propuesta formal con cifras?', 'Je transmettrai au vice-ministre. Pourriez-vous nous envoyer une proposition formelle chiffrée ?', 'I’ll pass it on to the vice-minister. Could you send us a formal proposal with figures?'), options: [
        O('Por supuesto. Se la haremos llegar en un plazo de diez días, con el volumen previsto, el número de empleos y el calendario de implantación.', 'Bien sûr. Nous vous la ferons parvenir dans un délai de dix jours, avec le volume prévu, le nombre d’emplois et le calendrier de mise en œuvre.', 'Of course. We’ll get it to you within ten days, with projected volume, number of jobs and implementation timeline.', 2, 'Engagement précis et professionnel.', 'Precise, professional commitment.'),
        O('Sí, se la mando mañana.', 'Oui, je vous l’envoie demain.', 'Yes, I’ll send it tomorrow.', 1, 'Rapide… mais réaliste ?', 'Quick… but realistic?'),
        O('No hace falta, ya lo hemos hablado.', 'Ce n’est pas nécessaire, nous en avons déjà parlé.', 'No need, we’ve already discussed it.', 0, 'Sans écrit, rien n’avance.', 'Without paperwork, nothing moves.') ] },
    ],
    fin: D('Quedo a la espera, entonces. Ha sido una reunión muy productiva.', 'J’attends donc votre document. Cette réunion a été très productive.', 'I’ll look out for it, then. It’s been a very productive meeting.') });

  sim({ id: 'etica-barcelona', niveau: 'C1', drapeau: '🇪🇸', decor: '⚖️', voix: 'es-ES', lieu: 'Barcelona',
    titre: T('Comité d’éthique', 'Ethics committee'), es: 'Debate en un comité de bioética',
    contexte: T('Tu fais partie du comité d’éthique d’un hôpital de Barcelone. On examine un projet de recherche qui utiliserait les données génétiques des patients.', 'You sit on a Barcelona hospital’s ethics committee. You’re reviewing a research project that would use patients’ genetic data.'),
    objectif: T('Argumenter avec nuance, poser des garanties et formuler un avis.', 'Argue with nuance, set safeguards and give an opinion.'),
    pnj: { nom: 'Dr. Puig', emoji: '👨🏻‍⚕️', role: T('président du comité', 'committee chair') },
    etapes: [
      { pnj: D('El proyecto propone analizar el genoma de diez mil pacientes para identificar predisposiciones a enfermedades raras. ¿Cuál es su valoración inicial?', 'Le projet propose d’analyser le génome de dix mille patients pour identifier des prédispositions à des maladies rares. Quelle est votre première évaluation ?', 'The project proposes analysing ten thousand patients’ genomes to identify predispositions to rare diseases. What is your initial assessment?'), options: [
        O('El potencial científico es indudable; ahora bien, me preocupa que el consentimiento informado no contemple el uso de los datos en estudios futuros.', 'Le potentiel scientifique est indéniable ; cela dit, je crains que le consentement éclairé ne prévoie pas l’usage des données dans de futures études.', 'The scientific potential is undeniable; that said, I’m concerned the informed consent doesn’t cover future use of the data.', 2, 'Concession + réserve précise (ahora bien, me preocupa que + subj.).', 'Concession + precise reservation (ahora bien, me preocupa que + subj.).'),
        O('Me parece muy bien, adelante.', 'Ça me semble très bien, allez-y.', 'Looks fine, go ahead.', 1, 'Un comité d’éthique doit examiner, pas seulement approuver.', 'An ethics committee must scrutinise, not just approve.'),
        O('La genética es peligrosa.', 'La génétique est dangereuse.', 'Genetics is dangerous.', 0, 'Généralisation sans argument.', 'Sweeping, unsupported claim.') ] },
      { pnj: D('Los investigadores alegan que pedir un nuevo consentimiento para cada estudio haría el proyecto inviable.', 'Les chercheurs font valoir que demander un nouveau consentement pour chaque étude rendrait le projet irréalisable.', 'The researchers argue that asking for fresh consent for every study would make the project unworkable.'), options: [
        O('Lo entiendo, pero existe la figura del consentimiento amplio, siempre y cuando el paciente pueda revocarlo en cualquier momento y sea informado de los nuevos usos.', 'Je le comprends, mais il existe le consentement élargi, à condition que le patient puisse le révoquer à tout moment et soit informé des nouveaux usages.', 'I understand, but broad consent exists, provided the patient can withdraw at any time and is told about new uses.', 2, '« Siempre y cuando » + subjonctif : solution équilibrée.', '“Siempre y cuando” + subjunctive: balanced solution.'),
        O('Entonces que no lo hagan.', 'Alors qu’ils ne le fassent pas.', 'Then they shouldn’t do it.', 0, 'Pas constructif.', 'Not constructive.'),
        O('Tienen razón, el consentimiento es un trámite.', 'Ils ont raison, le consentement est une formalité.', 'They’re right, consent is a formality.', 0, 'Le consentement est un droit, pas une formalité.', 'Consent is a right, not a formality.') ] },
      { pnj: D('¿Y qué hay de la confidencialidad? Los datos genéticos permiten identificar a familiares que no han dado su consentimiento.', 'Et la confidentialité ? Les données génétiques permettent d’identifier des proches qui n’ont pas donné leur consentement.', 'And confidentiality? Genetic data can identify relatives who haven’t consented.'), options: [
        O('Es el punto más delicado. Exigiría una seudonimización rigurosa, un acceso restringido y que ningún dato saliera de la Unión Europea.', 'C’est le point le plus délicat. J’exigerais une pseudonymisation rigoureuse, un accès restreint et qu’aucune donnée ne sorte de l’Union européenne.', 'That’s the most sensitive point. I’d require rigorous pseudonymisation, restricted access and no data leaving the EU.', 2, 'Garanties concrètes, subjonctif imparfait bien amené.', 'Concrete safeguards, imperfect subjunctive well used.'),
        O('Bastaría con quitar los nombres.', 'Il suffirait d’enlever les noms.', 'Removing names would be enough.', 1, 'Insuffisant : l’ADN reste identifiant.', 'Insufficient: DNA itself identifies people.'),
        O('Eso no es asunto nuestro.', 'Ce n’est pas notre affaire.', 'That’s not our business.', 0, 'C’est exactement le rôle du comité.', 'That’s exactly the committee’s job.') ] },
      { pnj: D('Bien. ¿Cuál sería, entonces, su dictamen?', 'Bien. Quel serait donc votre avis ?', 'Good. What would your ruling be, then?'), options: [
        O('Un dictamen favorable condicionado: que se revise el consentimiento y se refuercen las medidas de protección antes de iniciar el estudio.', 'Un avis favorable sous conditions : que le consentement soit revu et les mesures de protection renforcées avant de commencer l’étude.', 'A conditional favourable opinion: consent revised and protection measures strengthened before the study starts.', 2, 'Conclusion nuancée et opérationnelle.', 'Nuanced, actionable conclusion.'),
        O('Desfavorable hasta que presenten un plan de protección de datos convincente.', 'Défavorable tant qu’ils ne présentent pas un plan de protection des données convaincant.', 'Unfavourable until they present a convincing data protection plan.', 2, 'Position ferme et justifiée, « hasta que » + subjonctif.', 'Firm, justified stance, “hasta que” + subjunctive.'),
        O('No sé, lo que decida la mayoría.', 'Je ne sais pas, ce que décidera la majorité.', 'I don’t know, whatever the majority decides.', 0, 'On attend ton avis argumenté.', 'Your reasoned view is expected.') ] },
    ],
    fin: D('Muy bien argumentado. Lo recogeremos así en el acta.', 'Très bien argumenté. Nous le consignerons ainsi au procès-verbal.', 'Very well argued. We’ll record it that way in the minutes.') });
})();
