// =====================================================================
//  Conversations supplémentaires (14), A1 → B1. Même format que simulations.js.
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const D = (es, fr, en) => ({ es, fr, en });
  const O = (es, fr, en, note, rfr, ren) => ({ es, fr, en, note, retour: T(rfr, ren) });
  const sim = (o) => window.SIMULATIONS.push(o);

  // ------------------------------------------------------------ A1
  sim({ id: 'jugos-caracas', niveau: 'A1', drapeau: '🇻🇪', decor: '🥤', voix: 'es-VE', lieu: 'Caracas',
    titre: T('Un jus de fruits frais', 'A fresh fruit juice'), es: 'Un jugo natural',
    contexte: T('Il fait très chaud à Caracas. Tu t’arrêtes devant un stand de jus.', 'It’s very hot in Caracas. You stop at a juice stand.'),
    objectif: T('Choisir un fruit, la taille et payer.', 'Choose a fruit, a size and pay.'),
    pnj: { nom: 'Yuleisy', emoji: '👩🏽', role: T('vendeuse de jus', 'juice seller') },
    etapes: [
      { pnj: D('¡Hola, mi amor! ¿Qué jugo quieres?', 'Bonjour, mon chou ! Quel jus veux-tu ?', 'Hello, love! Which juice do you want?'), options: [
        O('Quiero un jugo de mango, por favor.', 'Je veux un jus de mangue, s’il te plaît.', 'I want a mango juice, please.', 2, 'Simple et parfait.', 'Simple and perfect.'),
        O('¿Qué frutas tienes hoy?', 'Quels fruits as-tu aujourd’hui ?', 'What fruit do you have today?', 2, 'Bonne question.', 'Good question.'),
        O('Yo soy un mango.', 'Je suis une mangue.', 'I am a mango.', 0, 'Pour demander : « quiero ».', 'To ask for something: “quiero”.') ] },
      { pnj: D('Tengo mango, piña y parchita. ¿Grande o pequeño?', 'J’ai mangue, ananas et fruit de la passion. Grand ou petit ?', 'I’ve got mango, pineapple and passion fruit. Large or small?'), options: [
        O('Grande, tengo mucha sed.', 'Grand, j’ai très soif.', 'Large, I’m very thirsty.', 2, '« Tener sed » : bravo.', '“Tener sed”: well done.'),
        O('Uno pequeño de piña.', 'Un petit à l’ananas.', 'A small pineapple one.', 2, 'Court et clair.', 'Short and clear.'),
        O('Soy mucha sed.', 'Je suis beaucoup soif.', 'I am much thirst.', 0, 'On dit « tengo sed ».', 'Say “tengo sed”.') ] },
      { pnj: D('¿Con azúcar y con hielo?', 'Avec du sucre et des glaçons ?', 'With sugar and ice?'), options: [
        O('Sin azúcar y con mucho hielo.', 'Sans sucre et avec beaucoup de glaçons.', 'No sugar and lots of ice.', 2, '« Sin » et « con » : très bien.', '“Sin” and “con”: very good.'),
        O('Un poco de azúcar, gracias.', 'Un peu de sucre, merci.', 'A little sugar, thanks.', 2, 'Naturel.', 'Natural.'),
        O('Con frío.', 'Avec froid.', 'With cold.', 1, 'Compris, mais « con hielo » est le mot juste.', 'Understood, but “con hielo” is the right phrase.') ] },
      { pnj: D('Aquí está. ¿Te gusta?', 'Voilà. Ça te plaît ?', 'Here it is. Do you like it?'), options: [
        O('¡Está buenísimo! ¿Cuánto es?', 'C’est délicieux ! C’est combien ?', 'It’s delicious! How much is it?', 2, 'Compliment et prix : complet.', 'Compliment and price: complete.'),
        O('Sí, me gusta mucho.', 'Oui, ça me plaît beaucoup.', 'Yes, I like it a lot.', 2, 'Parfait.', 'Perfect.'),
        O('Sí, me gusto.', 'Oui, je me plais.', 'Yes, I like myself.', 0, 'Tant mieux ! Mais dis « me gusta ».', 'Good for you! But say “me gusta”.') ] },
    ],
    fin: D('¡Qué bueno! Vuelve mañana, tengo guanábana.', 'Super ! Reviens demain, j’aurai du corossol.', 'Great! Come back tomorrow, I’ll have soursop.') });

  sim({ id: 'primer-dia-clase-panama', niveau: 'A1', drapeau: '🇵🇦', decor: '🎒', voix: 'es-PA', lieu: 'Ciudad de Panamá',
    titre: T('Premier jour de classe', 'First day of class'), es: 'El primer día de clase',
    contexte: T('C’est ton premier jour dans une école de langues. Ton voisin de table te parle.', 'It’s your first day at a language school. The person next to you starts talking.'),
    objectif: T('Te présenter et parler de tes langues et projets.', 'Introduce yourself and talk about languages and plans.'),
    pnj: { nom: 'Kenji', emoji: '👨🏻', role: T('étudiant japonais', 'Japanese student') },
    etapes: [
      { pnj: D('Hola, ¿está libre esta silla?', 'Bonjour, cette chaise est libre ?', 'Hi, is this chair free?'), options: [
        O('Sí, está libre. Me llamo Sam, ¿y tú?', 'Oui, elle est libre. Je m’appelle Sam, et toi ?', 'Yes, it’s free. I’m Sam, and you?', 2, 'Accueillant.', 'Welcoming.'),
        O('Sí, claro. Siéntate.', 'Oui, bien sûr. Assieds-toi.', 'Yes, of course. Sit down.', 2, 'Très naturel.', 'Very natural.'),
        O('La silla es marrón.', 'La chaise est marron.', 'The chair is brown.', 0, 'Il demande si elle est libre.', 'He’s asking if it’s free.') ] },
      { pnj: D('Soy Kenji, soy de Osaka. ¿Hablas muchas lenguas?', 'Je suis Kenji, d’Osaka. Tu parles beaucoup de langues ?', 'I’m Kenji, from Osaka. Do you speak many languages?'), options: [
        O('Hablo francés, inglés y un poco de español.', 'Je parle français, anglais et un peu espagnol.', 'I speak French, English and a little Spanish.', 2, 'Belle liste !', 'Nice list!'),
        O('Solo dos, pero quiero aprender más.', 'Seulement deux, mais je veux en apprendre plus.', 'Only two, but I want to learn more.', 2, 'Très bien construit.', 'Very well built.'),
        O('Sí, tengo una lengua.', 'Oui, j’ai une langue.', 'Yes, I have a tongue.', 1, 'Correct, mais il ne parle pas de ta bouche !', 'True, but he doesn’t mean your mouth!') ] },
      { pnj: D('¿Por qué estudias español?', 'Pourquoi étudies-tu l’espagnol ?', 'Why are you studying Spanish?'), options: [
        O('Porque voy a viajar por América del Sur.', 'Parce que je vais voyager en Amérique du Sud.', 'Because I’m going to travel around South America.', 2, '« Porque » + « voy a » : parfait.', '“Porque” + “voy a”: perfect.'),
        O('Porque me gusta la música latina.', 'Parce que j’aime la musique latine.', 'Because I like Latin music.', 2, 'Bonne raison.', 'Good reason.'),
        O('¿Por qué no?', 'Pourquoi pas ?', 'Why not?', 1, 'Drôle, mais la conversation s’arrête vite.', 'Funny, but it ends the conversation.') ] },
      { pnj: D('¡Yo también! Ahora viene la profesora. ¿Comemos juntos después?', 'Moi aussi ! La prof arrive. On mange ensemble après ?', 'Me too! The teacher’s coming. Shall we eat together afterwards?'), options: [
        O('¡Buena idea! ¿Dónde quieres comer?', 'Bonne idée ! Où veux-tu manger ?', 'Good idea! Where do you want to eat?', 2, 'Enthousiaste.', 'Enthusiastic.'),
        O('Hoy no puedo, pero mañana sí.', 'Aujourd’hui je ne peux pas, mais demain oui.', 'I can’t today, but tomorrow I can.', 2, 'Refus aimable.', 'A friendly refusal.'),
        O('Yo tampoco.', 'Moi non plus.', 'Me neither.', 0, '« Tampoco » répond à une phrase négative.', '“Tampoco” answers a negative sentence.') ] },
    ],
    fin: D('¡Perfecto! Silencio, que empieza la clase.', 'Parfait ! Chut, le cours commence.', 'Perfect! Shh, class is starting.') });

  sim({ id: 'juguetes-madrid', niveau: 'A1', drapeau: '🇪🇸', decor: '🧸', voix: 'es-ES', lieu: 'Madrid',
    titre: T('Un cadeau pour un enfant', 'A present for a child'), es: 'En la juguetería',
    contexte: T('Tu cherches un cadeau pour ta nièce de cinq ans.', 'You’re looking for a present for your five-year-old niece.'),
    objectif: T('Décrire l’enfant, choisir et demander un paquet cadeau.', 'Describe the child, choose and ask for gift wrapping.'),
    pnj: { nom: 'Paco', emoji: '👨🏼‍🦳', role: T('vendeur de jouets', 'toy seller') },
    etapes: [
      { pnj: D('Buenas tardes. ¿Busca algo?', 'Bonjour. Vous cherchez quelque chose ?', 'Good afternoon. Are you looking for something?'), options: [
        O('Sí, un regalo para mi sobrina.', 'Oui, un cadeau pour ma nièce.', 'Yes, a present for my niece.', 2, 'Très clair.', 'Very clear.'),
        O('Busco un juguete para una niña.', 'Je cherche un jouet pour une petite fille.', 'I’m looking for a toy for a little girl.', 2, 'Parfait : pas de préposition après « buscar ».', 'Perfect: no preposition after “buscar”.'),
        O('Busco por un juguete.', 'Je cherche pour un jouet.', 'I’m looking for a toy.', 1, 'On dit « busco un juguete », sans « por ».', 'Say “busco un juguete”, without “por”.') ] },
      { pnj: D('¿Cuántos años tiene y qué le gusta?', 'Quel âge a-t-elle et qu’aime-t-elle ?', 'How old is she and what does she like?'), options: [
        O('Tiene cinco años y le gustan los animales.', 'Elle a cinq ans et elle aime les animaux.', 'She’s five and she likes animals.', 2, 'Deux réponses, zéro faute.', 'Two answers, no mistakes.'),
        O('Cinco. Le gusta mucho dibujar.', 'Cinq. Elle aime beaucoup dessiner.', 'Five. She loves drawing.', 2, 'Très naturel.', 'Very natural.'),
        O('Es cinco años.', 'Elle est cinq ans.', 'She is five years.', 0, 'L’âge s’exprime avec « tener ».', 'Age uses “tener”.') ] },
      { pnj: D('Mire: este dinosaurio cuesta doce euros y esta caja de pinturas, nueve.', 'Regardez : ce dinosaure coûte douze euros et cette boîte de peinture, neuf.', 'Look: this dinosaur is twelve euros and this paint box is nine.'), options: [
        O('Prefiero el dinosaurio. Es muy bonito.', 'Je préfère le dinosaure. Il est très joli.', 'I prefer the dinosaur. It’s lovely.', 2, 'Choix clair.', 'A clear choice.'),
        O('Me llevo las dos cosas.', 'Je prends les deux.', 'I’ll take both.', 2, 'Tante ou oncle en or !', 'What a generous relative!'),
        O('Es demasiado pequeño para mí.', 'Il est trop petit pour moi.', 'It’s too small for me.', 1, 'C’est pour ta nièce, non ?', 'It’s for your niece, isn’t it?') ] },
      { pnj: D('Muy bien. ¿Se lo envuelvo para regalo?', 'Très bien. Je vous fais un paquet cadeau ?', 'Very good. Shall I gift-wrap it?'), options: [
        O('Sí, por favor, con papel azul.', 'Oui, s’il vous plaît, avec du papier bleu.', 'Yes please, in blue paper.', 2, 'Précis.', 'Precise.'),
        O('Sí, gracias. ¿Puedo cambiarlo si no le gusta?', 'Oui, merci. Je peux l’échanger s’il ne lui plaît pas ?', 'Yes, thanks. Can I exchange it if she doesn’t like it?', 2, 'Prudent et bien dit.', 'Careful and well put.'),
        O('No, me lo como aquí.', 'Non, je le mange ici.', 'No, I’ll eat it here.', 0, 'Ce n’est pas un restaurant !', 'This isn’t a restaurant!') ] },
    ],
    fin: D('Aquí tiene. ¡Seguro que le encanta!', 'Voilà. Je suis sûr qu’elle va adorer !', 'Here you are. I’m sure she’ll love it!') });

  sim({ id: 'llamada-abuela-sucre', niveau: 'A1', drapeau: '🇧🇴', decor: '📱', voix: 'es-BO', lieu: 'Sucre',
    titre: T('Un appel vidéo avec grand-mère', 'A video call with Grandma'), es: 'Videollamada con la abuela',
    contexte: T('La grand-mère de ta famille d’accueil t’appelle. Tu es seul à la maison.', 'Your host family’s grandmother is calling. You’re home alone.'),
    objectif: T('Dire ce que chacun fait et prendre un message.', 'Say what everyone is doing and take a message.'),
    pnj: { nom: 'Doña Filomena', emoji: '👵🏽', role: T('grand-mère', 'grandmother') },
    etapes: [
      { pnj: D('¿Aló? ¿Quién habla? No te veo bien.', 'Allô ? Qui est-ce ? Je ne te vois pas bien.', 'Hello? Who’s this? I can’t see you well.'), options: [
        O('Hola, doña Filomena. Soy Alex, el estudiante.', 'Bonjour, doña Filomena. C’est Alex, l’étudiant.', 'Hello, doña Filomena. It’s Alex, the student.', 2, 'Poli et clair.', 'Polite and clear.'),
        O('Buenas tardes. ¿Me ve ahora?', 'Bonjour. Vous me voyez maintenant ?', 'Good afternoon. Can you see me now?', 2, 'Utile et respectueux.', 'Useful and respectful.'),
        O('Habla tú.', 'Parle, toi.', 'You talk.', 0, 'Un peu sec pour une grand-mère !', 'A bit curt for a grandmother!') ] },
      { pnj: D('¡Ah, Alex! ¿Dónde están todos?', 'Ah, Alex ! Où sont-ils tous ?', 'Ah, Alex! Where is everyone?'), options: [
        O('Marta está trabajando y los niños están en la escuela.', 'Marta travaille et les enfants sont à l’école.', 'Marta is working and the children are at school.', 2, 'Très complet.', 'Very complete.'),
        O('No están en casa. Vuelven a las seis.', 'Ils ne sont pas à la maison. Ils rentrent à six heures.', 'They’re not home. They’ll be back at six.', 2, 'L’information utile.', 'The useful information.'),
        O('Son en la escuela.', 'Ils sont à l’école.', 'They are at school.', 1, 'Pour le lieu : « están ».', 'For places: “están”.') ] },
      { pnj: D('¿Y tú? ¿Ya comiste, hijito? Estás muy flaco.', 'Et toi ? Tu as déjà mangé, mon petit ? Tu es bien maigre.', 'And you? Have you eaten, dear? You look very thin.'), options: [
        O('Sí, señora, comí sopa de maní. ¡Muy rica!', 'Oui, madame, j’ai mangé de la soupe de cacahuètes. Délicieuse !', 'Yes, I had peanut soup. Delicious!', 2, 'Elle va t’adorer.', 'She’ll adore you.'),
        O('Todavía no. Voy a cocinar ahora.', 'Pas encore. Je vais cuisiner maintenant.', 'Not yet. I’m going to cook now.', 2, '« Todavía no » : très bien.', '“Todavía no”: very good.'),
        O('Usted también está flaca.', 'Vous aussi, vous êtes maigre.', 'You’re thin too.', 0, 'Évite ce genre de remarque !', 'Best avoid that kind of remark!') ] },
      { pnj: D('Dile a Marta que voy el domingo. Llevo empanadas.', 'Dis à Marta que je viens dimanche. J’apporte des empanadas.', 'Tell Marta I’m coming on Sunday. I’m bringing empanadas.'), options: [
        O('Muy bien: el domingo, con empanadas. ¡Se lo digo!', 'Très bien : dimanche, avec des empanadas. Je le lui dis !', 'Right: Sunday, with empanadas. I’ll tell her!', 2, 'Répéter le message : excellent réflexe.', 'Repeating the message: excellent habit.'),
        O('¿A qué hora llega usted?', 'À quelle heure arrivez-vous ?', 'What time are you arriving?', 2, 'Bonne question.', 'Good question.'),
        O('No me gusta el domingo.', 'Je n’aime pas le dimanche.', 'I don’t like Sundays.', 0, 'Adieu, les empanadas…', 'Goodbye, empanadas…') ] },
    ],
    fin: D('Eres un ángel. ¡Un beso, y come más!', 'Tu es un ange. Un baiser, et mange davantage !', 'You’re an angel. A kiss, and eat more!') });

  // ------------------------------------------------------------ A2
  sim({ id: 'fisio-guayaquil', niveau: 'A2', drapeau: '🇪🇨', decor: '🦵', voix: 'es-EC', lieu: 'Guayaquil',
    titre: T('Chez le kinésithérapeute', 'At the physiotherapist’s'), es: 'En el fisioterapeuta',
    contexte: T('Tu t’es fait mal au genou en courant.', 'You hurt your knee while running.'),
    objectif: T('Décrire la douleur, raconter l’accident, comprendre les conseils.', 'Describe the pain, tell what happened, understand advice.'),
    pnj: { nom: 'Ricardo', emoji: '👨🏽‍⚕️', role: T('kinésithérapeute', 'physiotherapist') },
    etapes: [
      { pnj: D('Pase, pase. Veo que cojea. ¿Qué le duele?', 'Entrez, entrez. Je vois que vous boitez. Où avez-vous mal ?', 'Come in. I see you’re limping. What hurts?'), options: [
        O('Me duele la rodilla derecha, sobre todo al bajar escaleras.', 'J’ai mal au genou droit, surtout en descendant les escaliers.', 'My right knee hurts, especially going downstairs.', 2, 'Très précis.', 'Very precise.'),
        O('Me duelen las dos rodillas, pero más la derecha.', 'J’ai mal aux deux genoux, mais plus au droit.', 'Both knees hurt, but the right one more.', 2, 'Bon accord au pluriel.', 'Good plural agreement.'),
        O('Duelo la rodilla.', 'Je deuil le genou.', 'I grief the knee.', 0, '« Doler » fonctionne comme « gustar » : me duele.', '“Doler” works like “gustar”: me duele.') ] },
      { pnj: D('¿Cómo ocurrió?', 'Comment est-ce arrivé ?', 'How did it happen?'), options: [
        O('Estaba corriendo por el malecón y tropecé con una piedra.', 'Je courais sur le front de mer et j’ai trébuché sur une pierre.', 'I was running along the seafront and tripped on a stone.', 2, 'Décor puis accident : parfait.', 'Background then accident: perfect.'),
        O('No me caí. Empezó a doler poco a poco.', 'Je ne suis pas tombé. Ça a commencé à faire mal peu à peu.', 'I didn’t fall. It started hurting little by little.', 2, 'Information utile.', 'Useful information.'),
        O('Ocurre mañana.', 'Ça arrive demain.', 'It happens tomorrow.', 0, 'Un accident prévu d’avance ?', 'An accident planned in advance?') ] },
      { pnj: D('No parece grave. Tiene que descansar una semana y ponerse hielo.', 'Ça n’a pas l’air grave. Vous devez vous reposer une semaine et mettre de la glace.', 'It doesn’t look serious. You need to rest for a week and use ice.'), options: [
        O('¿Cuántas veces al día me pongo hielo?', 'Combien de fois par jour dois-je mettre de la glace ?', 'How many times a day should I use ice?', 2, 'Question pratique.', 'A practical question.'),
        O('¿Y puedo nadar mientras tanto?', 'Et puis-je nager en attendant ?', 'And can I swim in the meantime?', 2, 'Bonne alternative.', 'A good alternative.'),
        O('Prefiero correr diez kilómetros mañana.', 'Je préfère courir dix kilomètres demain.', 'I’d rather run ten kilometres tomorrow.', 0, 'Ton genou n’est pas d’accord.', 'Your knee disagrees.') ] },
      { pnj: D('Tres veces al día. Y haga estos ejercicios. ¿Le parece difícil?', 'Trois fois par jour. Et faites ces exercices. Ça vous paraît difficile ?', 'Three times a day. And do these exercises. Does it seem difficult?'), options: [
        O('No, me parece fácil. ¿Cuándo vuelvo?', 'Non, ça me paraît facile. Quand est-ce que je reviens ?', 'No, it seems easy. When do I come back?', 2, '« Me parece » : très bien.', '“Me parece”: very good.'),
        O('Un poco. ¿Me lo puede enseñar otra vez?', 'Un peu. Vous pouvez me le montrer encore une fois ?', 'A little. Can you show me again?', 2, 'Honnête, pronoms bien placés.', 'Honest, with well-placed pronouns.'),
        O('Yo parezco difícil.', 'J’ai l’air difficile.', 'I look difficult.', 1, 'Tu voulais dire « me parece difícil ».', 'You meant “me parece difícil”.') ] },
    ],
    fin: D('Nos vemos en diez días. ¡Y nada de maratones!', 'On se revoit dans dix jours. Et pas de marathon !', 'See you in ten days. And no marathons!') });

  sim({ id: 'llaves-cordoba', niveau: 'A2', drapeau: '🇦🇷', decor: '🔐', voix: 'es-AR', lieu: 'Córdoba (Argentina)',
    titre: T('Enfermé dehors', 'Locked out'), es: 'Me quedé afuera',
    contexte: T('Tu as claqué la porte, les clés sont dedans. Tu appelles un serrurier.', 'You slammed the door with the keys inside. You call a locksmith.'),
    objectif: T('Expliquer le problème, donner l’adresse, négocier le délai et le prix.', 'Explain the problem, give the address, discuss time and price.'),
    pnj: { nom: 'Omar', emoji: '👨🏻‍🔧', role: T('serrurier', 'locksmith') },
    etapes: [
      { pnj: D('Cerrajería Omar, buenas noches. ¿Qué pasó?', 'Serrurerie Omar, bonsoir. Que s’est-il passé ?', 'Omar’s Locksmiths, good evening. What happened?'), options: [
        O('Salí a tirar la basura y se me cerró la puerta.', 'Je suis sorti jeter les poubelles et la porte s’est refermée.', 'I went out to take the rubbish and the door shut behind me.', 2, '« Se me cerró » : comme un natif.', '“Se me cerró”: like a native.'),
        O('Me dejé las llaves dentro de casa.', 'J’ai laissé les clés à l’intérieur.', 'I left my keys inside.', 2, 'Clair et court.', 'Short and clear.'),
        O('La llave me dejó.', 'La clé m’a quitté.', 'The key left me.', 1, 'Poétique ! Mais c’est toi qui l’as laissée.', 'Poetic! But you left it.') ] },
      { pnj: D('Tranquilo. ¿Está cerrada con llave o solo golpeada?', 'Pas de panique. Elle est fermée à clé ou seulement claquée ?', 'Don’t worry. Is it locked or just slammed shut?'), options: [
        O('Solo está cerrada, no eché la llave.', 'Elle est seulement claquée, je n’ai pas fermé à clé.', 'It’s just shut, I didn’t lock it.', 2, 'Information précieuse.', 'Valuable information.'),
        O('Creo que solo se cerró de golpe.', 'Je crois qu’elle a juste claqué.', 'I think it just slammed shut.', 2, 'Très bien.', 'Very good.'),
        O('Está abierta.', 'Elle est ouverte.', 'It’s open.', 0, 'Alors, pourquoi appelles-tu ?', 'Then why are you calling?') ] },
      { pnj: D('Bien. ¿Dónde vivís? Estoy a unos veinte minutos.', 'Bien. Où habites-tu ? Je suis à une vingtaine de minutes.', 'Right. Where do you live? I’m about twenty minutes away.'), options: [
        O('En Nueva Córdoba, calle Obispo Trejo 850, tercer piso.', 'À Nueva Córdoba, 850 rue Obispo Trejo, troisième étage.', 'In Nueva Córdoba, 850 Obispo Trejo Street, third floor.', 2, 'Adresse complète.', 'Full address.'),
        O('Obispo Trejo 850. ¿No puede venir antes? Estoy en pijama.', '850 Obispo Trejo. Vous ne pouvez pas venir plus tôt ? Je suis en pyjama.', '850 Obispo Trejo. Can’t you come sooner? I’m in my pyjamas.', 2, 'Un bon argument !', 'A good argument!'),
        O('Vivo contento.', 'Je vis content.', 'I live happily.', 0, 'Il demande l’adresse.', 'He wants the address.') ] },
      { pnj: D('Dale, salgo ahora. Son treinta mil pesos, ¿te parece?', 'D’accord, je pars maintenant. C’est trente mille pesos, ça te va ?', 'OK, I’m leaving now. It’s thirty thousand pesos, all right?'), options: [
        O('De acuerdo, pero la billetera también está adentro. Le pago cuando abra.', 'D’accord, mais mon portefeuille est aussi à l’intérieur. Je vous paie quand vous aurez ouvert.', 'Fine, but my wallet’s inside too. I’ll pay you once it’s open.', 2, 'Logique, avec un subjonctif.', 'Logical, with a subjunctive.'),
        O('Me parece un poco caro. ¿Es por la hora?', 'Je trouve ça un peu cher. C’est à cause de l’heure ?', 'It seems a bit expensive. Is it because of the time?', 2, 'Tu négocies poliment.', 'You negotiate politely.'),
        O('No tengo casa.', 'Je n’ai pas de maison.', 'I don’t have a house.', 0, 'Techniquement, si…', 'Technically, you do…') ] },
    ],
    fin: D('Perfecto. Y un consejo: dejale una copia a un vecino.', 'Parfait. Et un conseil : laisse un double à un voisin.', 'Great. And a tip: leave a spare with a neighbour.') });

  sim({ id: 'cocina-tortilla-zaragoza', niveau: 'A2', drapeau: '🇪🇸', decor: '🥚', voix: 'es-ES', lieu: 'Zaragoza',
    titre: T('Apprendre la tortilla', 'Learning to make tortilla'), es: 'La tortilla de patatas',
    contexte: T('Ton colocataire t’apprend à faire une omelette espagnole. Attention, sujet sensible : l’oignon.', 'Your flatmate teaches you to make a Spanish omelette. Careful, a touchy subject: onion.'),
    objectif: T('Suivre une recette et utiliser les pronoms.', 'Follow a recipe and use pronouns.'),
    pnj: { nom: 'Chema', emoji: '👨🏻‍🍳', role: T('colocataire', 'flatmate') },
    etapes: [
      { pnj: D('A ver, chef. Primero, las patatas. ¿Las pelas tú o las pelo yo?', 'Voyons, chef. D’abord, les pommes de terre. Tu les épluches ou je le fais ?', 'Right, chef. First, the potatoes. Will you peel them or shall I?'), options: [
        O('Las pelo yo. ¿Las corto finas?', 'Je les épluche. Je les coupe finement ?', 'I’ll peel them. Shall I slice them thinly?', 2, 'Pronoms impeccables.', 'Impeccable pronouns.'),
        O('Pélalas tú, que yo bato los huevos.', 'Épluche-les, moi je bats les œufs.', 'You peel them, I’ll beat the eggs.', 2, 'Impératif + pronom : bravo.', 'Command + pronoun: well done.'),
        O('Lo pelo.', 'Je l’épluche.', 'I’ll peel it.', 1, 'Las patatas → « las pelo ».', 'Las patatas → “las pelo”.') ] },
      { pnj: D('Eso es. Ahora se fríen despacio. Y la gran pregunta: ¿con cebolla o sin cebolla?', 'C’est ça. Maintenant, on les fait frire doucement. Et la grande question : avec ou sans oignon ?', 'That’s it. Now they fry slowly. And the big question: with or without onion?'), options: [
        O('Con cebolla, por supuesto. Está más jugosa.', 'Avec oignon, bien sûr. Elle est plus moelleuse.', 'With onion, of course. It’s juicier.', 2, 'Tu as choisi ton camp.', 'You’ve picked your side.'),
        O('Sin cebolla. ¿Te enfadas?', 'Sans oignon. Tu te fâches ?', 'No onion. Are you cross?', 2, 'Courageux et drôle.', 'Brave and funny.'),
        O('Con chocolate.', 'Avec du chocolat.', 'With chocolate.', 0, 'Toute l’Espagne vient de crier.', 'The whole of Spain just screamed.') ] },
      { pnj: D('¡Así se habla! Mezcla todo y échalo en la sartén. ¿Está caliente el aceite?', 'Bien dit ! Mélange tout et verse-le dans la poêle. L’huile est chaude ?', 'That’s the spirit! Mix it all and tip it into the pan. Is the oil hot?'), options: [
        O('Sí, ya está. ¿Cuánto tiempo la dejo?', 'Oui, c’est bon. Combien de temps je la laisse ?', 'Yes, it’s ready. How long do I leave it?', 2, 'Bonne question.', 'Good question.'),
        O('Todavía no. Espero un minuto más.', 'Pas encore. J’attends une minute de plus.', 'Not yet. I’ll wait another minute.', 2, 'Prudent.', 'Careful.'),
        O('El aceite tiene calor.', 'L’huile a chaud.', 'The oil feels hot.', 1, 'Une chose « está caliente » ; une personne « tiene calor ».', 'Things “están calientes”; people “tienen calor”.') ] },
      { pnj: D('Llega el momento más peligroso: darle la vuelta con un plato.', 'Voici le moment le plus dangereux : la retourner avec une assiette.', 'Now for the most dangerous moment: flipping it with a plate.'), options: [
        O('¡Ay! Se me ha caído un trozo. ¿Se puede arreglar?', 'Aïe ! J’en ai fait tomber un morceau. C’est rattrapable ?', 'Oops! I’ve dropped a piece. Can it be saved?', 2, '« Se me ha caído » : parfait.', '“Se me ha caído”: perfect.'),
        O('Hazlo tú la primera vez y yo te miro.', 'Fais-le la première fois et je te regarde.', 'You do it the first time and I’ll watch.', 2, 'Sage décision.', 'A wise decision.'),
        O('Voy a dar una vuelta por el parque.', 'Je vais faire un tour au parc.', 'I’m going for a walk in the park.', 1, '« Dar una vuelta », c’est se promener. Ici : « darle la vuelta ».', '“Dar una vuelta” is to go for a walk. Here: “darle la vuelta”.') ] },
    ],
    fin: D('¡Perfecta! Bueno, casi. Pero la mejor tortilla es la que haces tú.', 'Parfaite ! Enfin, presque. Mais la meilleure tortilla est celle qu’on fait soi-même.', 'Perfect! Well, almost. But the best tortilla is the one you make yourself.') });

  sim({ id: 'barco-ometepe', niveau: 'A2', drapeau: '🇳🇮', decor: '⛴️', voix: 'es-NI', lieu: 'Ometepe',
    titre: T('Le dernier ferry', 'The last ferry'), es: 'El último ferry',
    contexte: T('Tu veux rejoindre l’île d’Ometepe, sur le lac Nicaragua, mais le vent se lève.', 'You want to reach Ometepe island on Lake Nicaragua, but the wind is rising.'),
    objectif: T('Demander les horaires, gérer un imprévu, trouver une solution.', 'Ask about times, handle a hitch, find a solution.'),
    pnj: { nom: 'Doña Socorro', emoji: '👩🏽‍🦱', role: T('guichetière du port', 'ticket seller at the port') },
    etapes: [
      { pnj: D('Buenas. Si va para la isla, le aviso: hay mucho viento.', 'Bonjour. Si vous allez sur l’île, je vous préviens : il y a beaucoup de vent.', 'Hello. If you’re going to the island, I should warn you: it’s very windy.'), options: [
        O('¿Va a salir el ferry de las cuatro?', 'Le ferry de quatre heures va-t-il partir ?', 'Is the four o’clock ferry going to leave?', 2, 'Droit au but.', 'Straight to the point.'),
        O('Gracias por avisarme. ¿Es peligroso?', 'Merci de me prévenir. C’est dangereux ?', 'Thanks for telling me. Is it dangerous?', 2, 'Poli et prudent.', 'Polite and careful.'),
        O('Yo tengo mucho viento.', 'J’ai beaucoup de vent.', 'I have a lot of wind.', 0, 'On dit « hay viento » : il y a du vent.', 'Say “hay viento”: there is wind.') ] },
      { pnj: D('Lo acaban de cancelar. El próximo sale mañana a las siete.', 'On vient de l’annuler. Le prochain part demain à sept heures.', 'They’ve just cancelled it. The next one leaves tomorrow at seven.'), options: [
        O('¡Qué pena! Tenía una reserva en un hostal de la isla.', 'Quel dommage ! J’avais une réservation dans une auberge de l’île.', 'What a pity! I had a booking at a hostel on the island.', 2, 'Tu expliques bien le problème.', 'You explain the problem well.'),
        O('¿Sabe si hay otro barco más pequeño?', 'Savez-vous s’il y a un autre bateau, plus petit ?', 'Do you know if there’s another, smaller boat?', 2, 'Construction parfaite.', 'Perfect structure.'),
        O('Acabo de cancelar.', 'Je viens d’annuler.', 'I’ve just cancelled.', 1, 'Ce n’est pas toi qui annules.', 'You’re not the one cancelling.') ] },
      { pnj: D('Hoy no sale nadie, amor. Pero mi prima alquila cuartos aquí cerca, baratos.', 'Personne ne part aujourd’hui, mon cœur. Mais ma cousine loue des chambres tout près, pas chères.', 'Nobody’s sailing today, dear. But my cousin rents rooms nearby, cheap.'), options: [
        O('¡Qué bien! ¿Cuánto cuesta una noche?', 'Super ! Combien coûte une nuit ?', 'Great! How much is a night?', 2, 'Pratique.', 'Practical.'),
        O('Primero tengo que llamar al hostal. ¿Me presta un teléfono?', 'Je dois d’abord appeler l’auberge. Vous me prêtez un téléphone ?', 'First I have to call the hostel. Can you lend me a phone?', 2, 'Bonne organisation.', 'Well organised.'),
        O('No quiero a su prima.', 'Je n’aime pas votre cousine.', 'I don’t love your cousin.', 0, 'Elle te propose une chambre, pas un mariage !', 'She’s offering a room, not a marriage!') ] },
      { pnj: D('Diez dólares, con desayuno. Y el atardecer se ve mejor desde aquí que desde la isla.', 'Dix dollars, petit-déjeuner compris. Et le coucher de soleil se voit mieux d’ici que de l’île.', 'Ten dollars with breakfast. And the sunset is better from here than from the island.'), options: [
        O('Me ha convencido. ¿Me guarda un billete para mañana?', 'Vous m’avez convaincu. Vous me gardez un billet pour demain ?', 'You’ve convinced me. Will you keep me a ticket for tomorrow?', 2, 'Tout est réglé.', 'All sorted.'),
        O('Entonces ha sido una suerte perder el ferry.', 'Alors c’est une chance d’avoir raté le ferry.', 'Then it was lucky I missed the ferry.', 2, 'Belle philosophie.', 'A lovely outlook.'),
        O('El sol es malo.', 'Le soleil est mauvais.', 'The sun is bad.', 0, 'Dommage pour un coucher de soleil…', 'A shame about the sunset…') ] },
    ],
    fin: D('Siéntese ahí, junto a los volcanes. En diez minutos empieza el espectáculo.', 'Asseyez-vous là, face aux volcans. Dans dix minutes, le spectacle commence.', 'Sit over there, by the volcanoes. The show starts in ten minutes.') });

  // ------------------------------------------------------------ B1
  sim({ id: 'ruido-fiesta-granada', niveau: 'B1', drapeau: '🇪🇸', decor: '🎶', voix: 'es-ES', lieu: 'Granada',
    titre: T('S’excuser auprès d’un voisin', 'Apologising to a neighbour'), es: 'Pedir perdón al vecino',
    contexte: T('Hier, ta fête a duré jusqu’à quatre heures. Le voisin du dessous ouvre sa porte.', 'Your party went on until four last night. The downstairs neighbour opens the door.'),
    objectif: T('Reconnaître ta faute, écouter et réparer.', 'Admit your fault, listen and make amends.'),
    pnj: { nom: 'Don Fermín', emoji: '👴🏻', role: T('voisin fatigué', 'tired neighbour') },
    etapes: [
      { pnj: D('Ah, es usted. Llevo despierto desde las dos de la mañana.', 'Ah, c’est vous. Je suis réveillé depuis deux heures du matin.', 'Oh, it’s you. I’ve been awake since two in the morning.'), options: [
        O('Lo siento muchísimo. No nos dimos cuenta de que hacíamos tanto ruido.', 'Je suis vraiment désolé. Nous ne nous sommes pas rendu compte que nous faisions autant de bruit.', 'I’m so sorry. We didn’t realise we were making so much noise.', 2, '« Darse cuenta de que » : parfait.', '“Darse cuenta de que”: perfect.'),
        O('Venía precisamente a pedirle perdón.', 'Je venais justement vous demander pardon.', 'I was just coming to apologise.', 2, 'Imparfait de politesse élégant.', 'An elegant polite imperfect.'),
        O('Pues duerma ahora.', 'Eh bien, dormez maintenant.', 'Well, sleep now.', 0, 'Tu viens de déclarer la guerre.', 'You’ve just declared war.') ] },
      { pnj: D('Mire, no me importa que haga una fiesta. Me molesta que no avise.', 'Écoutez, ça ne me dérange pas que vous fassiez une fête. Ce qui me gêne, c’est que vous ne préveniez pas.', 'Look, I don’t mind you having a party. What bothers me is that you don’t warn me.'), options: [
        O('Tiene toda la razón. La próxima vez le avisaré con tiempo.', 'Vous avez entièrement raison. La prochaine fois, je vous préviendrai à l’avance.', 'You’re quite right. Next time I’ll let you know in advance.', 2, 'Promesse concrète.', 'A concrete promise.'),
        O('Tendría que haberle dejado una nota. Ha sido un error mío.', 'J’aurais dû vous laisser un mot. C’est mon erreur.', 'I should have left you a note. It was my mistake.', 2, 'Tu assumes, et bien.', 'You own up, and well.'),
        O('Se me olvidó que usted existe.', 'J’ai oublié que vous existez.', 'I forgot you exist.', 0, 'Grammaire parfaite, diplomatie nulle.', 'Perfect grammar, zero diplomacy.') ] },
      { pnj: D('Bueno, bueno. Yo también fui joven. En este piso bailábamos hasta que salía el sol.', 'Bon, bon. Moi aussi, j’ai été jeune. Dans cet appartement, on dansait jusqu’au lever du soleil.', 'Well, well. I was young once too. In this flat we used to dance till sunrise.'), options: [
        O('¿De verdad? ¿Y qué música ponían?', 'Vraiment ? Et quelle musique passiez-vous ?', 'Really? What music did you play?', 2, 'La curiosité désarme.', 'Curiosity is disarming.'),
        O('Entonces la próxima vez tiene que subir usted.', 'Alors la prochaine fois, il faut que vous montiez.', 'Then next time you must come up.', 2, 'Invitation parfaite.', 'A perfect invitation.'),
        O('No me lo creo.', 'Je n’y crois pas.', 'I don’t believe it.', 1, 'Un peu maladroit.', 'A bit clumsy.') ] },
      { pnj: D('Pasodobles y boleros. Mi mujer era la reina de la casa… Hace tiempo que no suena música aquí.', 'Des paso doble et des boléros. Ma femme était la reine de la maison… Il y a longtemps qu’on n’entend plus de musique ici.', 'Paso dobles and boleros. My wife was queen of the house… There’s been no music here for a long time.'), options: [
        O('Le traigo un trozo de tarta y me enseña esos discos, si le apetece.', 'Je vous apporte une part de gâteau et vous me montrez ces disques, si vous voulez.', 'I’ll bring you a slice of cake and you can show me those records, if you like.', 2, 'La réconciliation est faite.', 'You’ve made up.'),
        O('Me encantaría que me contara más.', 'J’aimerais beaucoup que vous m’en racontiez plus.', 'I’d love you to tell me more.', 2, 'Subjonctif imparfait et chaleur humaine.', 'Imperfect subjunctive and human warmth.'),
        O('Vale, adiós.', 'D’accord, au revoir.', 'OK, bye.', 1, 'Tu rates un beau moment.', 'You miss a lovely moment.') ] },
    ],
    fin: D('Suba el volumen, hombre, que hoy es sábado. Pero solo hasta las doce, ¿eh?', 'Montez le son, allez, c’est samedi. Mais seulement jusqu’à minuit, hein ?', 'Turn it up, it’s Saturday. But only till midnight, eh?') });

  sim({ id: 'tatuaje-guadalajara', niveau: 'B1', drapeau: '🇲🇽', decor: '🖋️', voix: 'es-MX', lieu: 'Guadalajara',
    titre: T('Un premier tatouage', 'A first tattoo'), es: 'El primer tatuaje',
    contexte: T('Tu entres dans un studio de tatouage, décidé… ou presque.', 'You walk into a tattoo studio, determined… or almost.'),
    objectif: T('Expliquer ton idée, tes doutes et poser des questions de santé.', 'Explain your idea, your doubts and ask health questions.'),
    pnj: { nom: 'Ximena', emoji: '👩🏽‍🎤', role: T('tatoueuse', 'tattoo artist') },
    etapes: [
      { pnj: D('¡Quihubo! ¿Ya sabes lo que quieres o vienes a ver?', 'Salut ! Tu sais déjà ce que tu veux ou tu viens regarder ?', 'Hey! Do you know what you want or are you just looking?'), options: [
        O('Quiero algo pequeño que me recuerde a mi abuelo.', 'Je veux quelque chose de petit qui me rappelle mon grand-père.', 'I want something small that reminds me of my grandfather.', 2, 'Relative au subjonctif : bravo.', 'A subjunctive relative: well done.'),
        O('Tengo una idea, pero todavía no estoy seguro de que sea buena.', 'J’ai une idée, mais je ne suis pas encore sûr qu’elle soit bonne.', 'I’ve an idea, but I’m not sure yet it’s good.', 2, 'Doute + subjonctif : parfait.', 'Doubt + subjunctive: perfect.'),
        O('Lo que tú quieras, me da igual.', 'Ce que tu veux, ça m’est égal.', 'Whatever you like, I don’t mind.', 1, 'Grammaire juste… mais c’est pour la vie !', 'Good grammar… but it’s for life!') ] },
      { pnj: D('Qué bonito. ¿Y qué le gustaba a tu abuelo?', 'C’est joli. Et qu’aimait ton grand-père ?', 'That’s lovely. And what did your grandfather like?'), options: [
        O('Era relojero. Había pensado en unas manecillas a las cinco y diez.', 'Il était horloger. J’avais pensé à des aiguilles sur cinq heures dix.', 'He was a watchmaker. I’d thought of clock hands at ten past five.', 2, 'Idée précise et touchante.', 'A precise, touching idea.'),
        O('Le encantaban los pájaros; siempre silbaba como ellos.', 'Il adorait les oiseaux ; il sifflait toujours comme eux.', 'He loved birds; he was always whistling like them.', 2, 'Belle description à l’imparfait.', 'A fine description in the imperfect.'),
        O('Le gustó el fútbol ayer.', 'Il a aimé le football hier.', 'He liked football yesterday.', 0, 'Pour ses goûts passés : « le gustaba ».', 'For past tastes: “le gustaba”.') ] },
      { pnj: D('Me encanta. En la muñeca quedaría perfecto. ¿Tienes alguna alergia o tomas medicamentos?', 'J’adore. Sur le poignet, ce serait parfait. Tu as une allergie ou tu prends des médicaments ?', 'I love it. It’d be perfect on the wrist. Any allergies or medication?'), options: [
        O('Que yo sepa, no. ¿Las agujas son desechables?', 'Pas que je sache. Les aiguilles sont jetables ?', 'Not that I know of. Are the needles disposable?', 2, '« Que yo sepa » : très idiomatique.', '“Que yo sepa”: very idiomatic.'),
        O('Soy alérgico al látex. ¿Es un problema?', 'Je suis allergique au latex. C’est un problème ?', 'I’m allergic to latex. Is that a problem?', 2, 'Information essentielle.', 'Essential information.'),
        O('Soy alérgico a los tatuajes.', 'Je suis allergique aux tatouages.', 'I’m allergic to tattoos.', 0, 'Alors, demi-tour !', 'Then turn round!') ] },
      { pnj: D('Sin problema. Va a doler un poquito. ¿Lo hacemos hoy o lo piensas unos días?', 'Pas de problème. Ça va faire un peu mal. On le fait aujourd’hui ou tu y réfléchis quelques jours ?', 'No problem. It’ll hurt a bit. Shall we do it today or do you want a few days to think?'), options: [
        O('Prefiero pensarlo una semana. ¿Me guardas el dibujo?', 'Je préfère y réfléchir une semaine. Tu me gardes le dessin ?', 'I’d rather think about it for a week. Will you keep the design?', 2, 'Mûr et clair.', 'Mature and clear.'),
        O('Hoy, antes de que me arrepienta.', 'Aujourd’hui, avant que je le regrette.', 'Today, before I change my mind.', 2, '« Antes de que » + subjonctif : excellent.', '“Antes de que” + subjunctive: excellent.'),
        O('Hazlo mañana sin mí.', 'Fais-le demain sans moi.', 'Do it tomorrow without me.', 0, 'Difficile sans ton poignet.', 'Tricky without your wrist.') ] },
    ],
    fin: D('Me late. Un tatuaje bien pensado nunca pasa de moda.', 'Ça me plaît. Un tatouage bien réfléchi ne se démode jamais.', 'I like that. A well-thought-out tattoo never goes out of style.') });

  sim({ id: 'boda-perdida-trujillo', niveau: 'B1', drapeau: '🇵🇪', decor: '💒', voix: 'es-PE', lieu: 'Trujillo (Perú)',
    titre: T('La mauvaise noce', 'The wrong wedding'), es: 'La boda equivocada',
    contexte: T('Tu es assis à une table de mariage… mais tu ne reconnais personne.', 'You’re sitting at a wedding table… but you don’t recognise anyone.'),
    objectif: T('Comprendre le quiproquo et t’en sortir avec humour.', 'Work out the mix-up and get out of it with humour.'),
    pnj: { nom: 'Tía Charo', emoji: '👩🏽‍🦳', role: T('tante de la mariée', 'the bride’s aunt') },
    etapes: [
      { pnj: D('¡Qué alegría! Tú debes de ser el primo que vive en Canadá.', 'Quelle joie ! Tu dois être le cousin qui vit au Canada.', 'What a joy! You must be the cousin who lives in Canada.'), options: [
        O('Creo que se confunde. Yo soy compañero de trabajo del novio, de Luis.', 'Je crois que vous faites erreur. Je suis un collègue du marié, Luis.', 'I think you’re mistaken. I’m a colleague of the groom, Luis.', 2, 'Clair et poli.', 'Clear and polite.'),
        O('No, pero me encantaría serlo. ¿Usted es la madre de la novia?', 'Non, mais j’aimerais bien l’être. Vous êtes la mère de la mariée ?', 'No, but I’d love to be. Are you the bride’s mother?', 2, 'Charmant.', 'Charming.'),
        O('Sí, soy Canadá.', 'Oui, je suis le Canada.', 'Yes, I am Canada.', 0, 'Un pays entier à table ?', 'A whole country at the table?') ] },
      { pnj: D('¿Luis? El novio se llama Gonzalo, hijito.', 'Luis ? Le marié s’appelle Gonzalo, mon petit.', 'Luis? The groom’s called Gonzalo, dear.'), options: [
        O('¡Ay, no! Me parece que me he equivocado de boda.', 'Oh non ! Je crois que je me suis trompé de mariage.', 'Oh no! I think I’m at the wrong wedding.', 2, '« Equivocarse de » : parfait.', '“Equivocarse de”: perfect.'),
        O('Entonces… ¿este no es el salón Los Jardines?', 'Alors… ce n’est pas la salle Los Jardines ?', 'So… this isn’t the Los Jardines hall?', 2, 'Tu vérifies les faits.', 'You check the facts.'),
        O('Luis ha cambiado de nombre.', 'Luis a changé de nom.', 'Luis has changed his name.', 1, 'Peu probable, mais bien construit.', 'Unlikely, but well built.') ] },
      { pnj: D('¡Jajaja! Los Jardines está en la otra cuadra. ¡Y tú ya te comiste el ceviche!', 'Ha ha ! Los Jardines est au pâté de maisons d’à côté. Et tu as déjà mangé le ceviche !', 'Haha! Los Jardines is on the next block. And you’ve already eaten the ceviche!'), options: [
        O('¡Qué vergüenza! Es que estaba buenísimo. ¿Cómo puedo compensarlo?', 'Quelle honte ! C’est qu’il était délicieux. Comment me faire pardonner ?', 'How embarrassing! It was just so good. How can I make it up to you?', 2, 'Humilité et compliment.', 'Humility and a compliment.'),
        O('Con razón no conocía a nadie. Les pido mil disculpas.', 'Pas étonnant que je ne connaisse personne. Mille excuses.', 'No wonder I didn’t know anyone. A thousand apologies.', 2, '« Con razón » : très naturel.', '“Con razón”: very natural.'),
        O('Quiero otro.', 'J’en veux un autre.', 'I want another.', 1, 'Tu ne manques pas d’air !', 'You’ve got a nerve!') ] },
      { pnj: D('Nada de disculpas. Pero antes de irte, tienes que bailar conmigo una marinera.', 'Pas d’excuses. Mais avant de partir, tu dois danser une marinera avec moi.', 'No apologies. But before you go you have to dance a marinera with me.'), options: [
        O('Trato hecho, aunque le advierto que bailo fatal.', 'Marché conclu, mais je vous préviens que je danse très mal.', 'It’s a deal, though I warn you I’m a terrible dancer.', 2, '« Aunque » bien placé.', '“Aunque” well placed.'),
        O('Con mucho gusto. Y brindo por Gonzalo, aunque no lo conozca.', 'Avec plaisir. Et je trinque à Gonzalo, même si je ne le connais pas.', 'With pleasure. And I’ll toast Gonzalo, even if I don’t know him.', 2, 'Tu as gagné toute la famille.', 'You’ve won the whole family over.'),
        O('No bailo con desconocidas.', 'Je ne danse pas avec des inconnues.', 'I don’t dance with strangers.', 0, 'Après avoir mangé leur ceviche ?', 'After eating their ceviche?') ] },
    ],
    fin: D('¡Eso! Y a la próxima boda de la familia, estás invitado de verdad.', 'Voilà ! Et au prochain mariage de la famille, tu seras vraiment invité.', 'That’s it! And you’re properly invited to the next family wedding.') });

  sim({ id: 'taller-reparacion-encarnacion', niveau: 'B1', drapeau: '🇵🇾', decor: '♻️', voix: 'es-PY', lieu: 'Encarnación',
    titre: T('Un projet pour le quartier', 'A project for the neighbourhood'), es: 'Un proyecto para el barrio',
    contexte: T('Tu proposes à la présidente du quartier de créer un atelier de réparation gratuit.', 'You suggest to the head of the neighbourhood council that they set up a free repair workshop.'),
    objectif: T('Convaincre, répondre aux objections et fixer une première étape.', 'Persuade, answer objections and set a first step.'),
    pnj: { nom: 'Ña Blanca', emoji: '👩🏻‍🦳', role: T('présidente du quartier', 'neighbourhood council head') },
    etapes: [
      { pnj: D('Contame tu idea, pero cortita, que tengo reunión a las seis.', 'Raconte-moi ton idée, mais vite, j’ai une réunion à six heures.', 'Tell me your idea, but keep it short, I’ve a meeting at six.'), options: [
        O('Un taller donde los vecinos reparen sus cosas en vez de tirarlas.', 'Un atelier où les voisins répareraient leurs affaires au lieu de les jeter.', 'A workshop where neighbours can mend things instead of throwing them away.', 2, 'Une phrase, une idée.', 'One sentence, one idea.'),
        O('Quiero que abramos el local un sábado al mes para arreglar aparatos rotos.', 'Je voudrais que nous ouvrions le local un samedi par mois pour réparer des appareils cassés.', 'I’d like us to open the hall one Saturday a month to fix broken appliances.', 2, 'Concret et au subjonctif.', 'Concrete, and in the subjunctive.'),
        O('Es una idea muy larga.', 'C’est une très longue idée.', 'It’s a very long idea.', 0, 'Elle a dit : court !', 'She said: short!') ] },
      { pnj: D('Suena lindo. ¿Pero quién va a reparar? Yo no sé ni cambiar un foco.', 'Ça a l’air bien. Mais qui va réparer ? Je ne sais même pas changer une ampoule.', 'Sounds nice. But who’ll do the mending? I can’t even change a bulb.'), options: [
        O('He hablado con dos jubilados que eran electricistas y están encantados.', 'J’ai parlé à deux retraités qui étaient électriciens et ils sont ravis.', 'I’ve spoken to two retired electricians and they’re delighted.', 2, 'Argument solide.', 'A solid argument.'),
        O('Cada uno enseña lo que sabe. Usted, por ejemplo, cose muy bien.', 'Chacun enseigne ce qu’il sait. Vous, par exemple, vous cousez très bien.', 'Everyone teaches what they know. You, for instance, sew beautifully.', 2, 'Habile compliment.', 'A clever compliment.'),
        O('No conozco cambiar un foco tampoco.', 'Je ne connais pas changer une ampoule non plus.', 'I don’t know to change a bulb either.', 1, 'Une compétence : « no sé cambiar… ».', 'A skill: “no sé cambiar…”.') ] },
      { pnj: D('Mirá vos… ¿Y la plata? El barrio no tiene ni para pintura.', 'Tiens donc… Et l’argent ? Le quartier n’a même pas de quoi acheter de la peinture.', 'Well, well… And the money? The neighbourhood can’t even afford paint.'), options: [
        O('Casi no hace falta: pediremos herramientas prestadas y piezas usadas.', 'Il n’en faut presque pas : nous emprunterons des outils et récupérerons des pièces.', 'We hardly need any: we’ll borrow tools and use second-hand parts.', 2, 'Tu as pensé à tout.', 'You’ve thought of everything.'),
        O('Podríamos poner una caja para que cada uno deje lo que quiera.', 'Nous pourrions mettre une caisse pour que chacun laisse ce qu’il veut.', 'We could put out a box so everyone can leave what they like.', 2, '« Para que » + subjonctif.', '“Para que” + subjunctive.'),
        O('Usted paga.', 'Vous payez.', 'You pay.', 0, 'Elle regarde déjà sa montre.', 'She’s already checking her watch.') ] },
      { pnj: D('Me estás convenciendo. ¿Por dónde empezamos?', 'Tu es en train de me convaincre. Par où commence-t-on ?', 'You’re winning me over. Where do we start?'), options: [
        O('Hagamos una prueba el mes que viene; si funciona, seguimos.', 'Faisons un essai le mois prochain ; si ça marche, on continue.', 'Let’s do a trial next month; if it works, we’ll carry on.', 2, 'Raisonnable et motivant.', 'Sensible and motivating.'),
        O('Si le parece, lo presento yo en la reunión de hoy.', 'Si vous voulez, je le présente à la réunion d’aujourd’hui.', 'If you like, I’ll present it at today’s meeting.', 2, 'Quelle initiative !', 'What initiative!'),
        O('Por el final.', 'Par la fin.', 'At the end.', 1, 'Amusant, mais elle attend un plan.', 'Funny, but she wants a plan.') ] },
    ],
    fin: D('¡Listo! Venite a la reunión. Yo llevo esa tostadora rota que me espera hace dos años.', 'C’est parti ! Viens à la réunion. Et j’apporterai le grille-pain cassé qui m’obsède depuis deux ans.', 'Done! Come to the meeting. And I’ve got a broken toaster that’s been on my mind for two years.') });
})();
