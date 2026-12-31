// Exercices — série 7 : cinq de plus pour les vingt leçons les plus récentes. Raccourcis : voir exercices-i.js.
(function () {
  const { ch, pa, er, tf, di, plus } = window.EXO_FORMES;
  const trou = (es, fr, en) => ({ t: 'trou', es, fr, en });
  const ordre = (es, fr, en) => ({ t: 'ordre', es, fr, en });
  const trad = (fr, en, ...rep) => ({ t: 'trad', src: { fr, en }, rep });

  plus('a1-ir-a',
    ch('El sábado ___ a jugar al tenis con mi primo. (nosotros)', 'Samedi, nous allons jouer au tennis avec mon cousin.', 'On Saturday we’re going to play tennis with my cousin.', 'vamos', 'vais', 'van'),
    trou('Hoy {voy} a hacer la maleta. (yo)', 'Aujourd’hui, je vais faire ma valise.', 'Today I’m going to pack my suitcase.'),
    ordre('Van a abrir una heladería nueva.', 'Ils vont ouvrir un nouveau glacier.', 'They’re going to open a new ice-cream shop.'),
    er('¿Vas a {vienes>venir} a la fiesta?', 'Tu vas venir à la fête ?', 'Are you going to come to the party?'),
    di('Esta noche va a nevar.', 'Cette nuit, il va neiger.', 'It’s going to snow tonight.'));

  plus('a1-querer-poder',
    ch('¿___ probar el helado de coco? (yo)', 'Je peux goûter la glace à la noix de coco ?', 'Can I try the coconut ice cream?', 'Puedo', 'Pueden', 'Podemos'),
    trou('Mis hijos {quieren} jugar en la nieve. (querer)', 'Mes enfants veulent jouer dans la neige.', 'My children want to play in the snow.'),
    ordre('No podemos salir porque hay mucho hielo.', 'Nous ne pouvons pas sortir parce qu’il y a beaucoup de glace.', 'We can’t go out because there’s a lot of ice.'),
    er('Mi abuela no {pode>puede} subir las escaleras.', 'Ma grand-mère ne peut pas monter l’escalier.', 'My grandmother can’t climb the stairs.'),
    trad('Nous voulons deux cafés. (querer)', 'We want two coffees. (querer)', 'Queremos dos cafés.', 'Nosotros queremos dos cafés.'));

  plus('a1-saber-conocer',
    ch('¿___ dónde está la parada del autobús? (tú)', 'Tu sais où est l’arrêt de bus ?', 'Do you know where the bus stop is?', 'Sabes', 'Conoces', 'Sé'),
    trou('Mi hermano {sabe} arreglar bicicletas. (saber / conocer)', 'Mon frère sait réparer les vélos.', 'My brother knows how to repair bicycles.'),
    ordre('Conozco a todos los vecinos de mi edificio.', 'Je connais tous les voisins de mon immeuble.', 'I know all the neighbours in my building.'),
    er('¿{Sabes>Conoces} esta heladería? Es muy buena.', 'Tu connais ce glacier ? Il est très bon.', 'Do you know this ice-cream shop? It’s very good.'),
    di('Sé jugar a las cartas, pero no conozco este juego.', 'Je sais jouer aux cartes, mais je ne connais pas ce jeu.', 'I can play cards, but I don’t know this game.'));

  plus('a1-tambien-tampoco',
    ch('—No me gusta la nieve. —A mí ___.', '— Je n’aime pas la neige. — Moi non plus.', '—I don’t like snow. —Neither do I.', 'tampoco', 'también', 'todavía'),
    trou('—Vivo en el tercer piso. —¡Yo {también}!', '— J’habite au troisième étage. — Moi aussi !', '—I live on the third floor. —Me too!'),
    ordre('Mi maleta todavía no está lista.', 'Ma valise n’est pas encore prête.', 'My suitcase isn’t ready yet.'),
    er('Mi hermano no juega y yo {también>tampoco}.', 'Mon frère ne joue pas et moi non plus.', 'My brother isn’t playing and neither am I.'),
    di('Ya no hay helado de limón.', 'Il n’y a plus de glace au citron.', 'There’s no lemon ice cream left.'));

  plus('a2-parecer',
    ch('A mis padres les ___ bien el precio.', 'Mes parents trouvent le prix correct.', 'My parents think the price is fine.', 'parece', 'parecen', 'parezco'),
    trou('¿Te {quedan} pilas para la linterna? (quedar)', 'Il te reste des piles pour la lampe de poche ?', 'Do you have any batteries left for the torch?'),
    ordre('A mi bici le falta una rueda.', 'Il manque une roue à mon vélo.', 'My bike is missing a wheel.'),
    er('Me {encanta>encantan} los cuentos para dormir.', 'J’adore les histoires du soir.', 'I love bedtime stories.'),
    di('Me duelen los pies de tanto caminar.', 'J’ai mal aux pieds à force de marcher.', 'My feet hurt from walking so much.'));

  plus('a2-pronombres-od',
    ch('—¿Has recogido el paquete? —Sí, ya ___ tengo.', '— Tu as récupéré le colis ? — Oui, je l’ai déjà.', '—Have you picked up the parcel? —Yes, I already have it.', 'lo', 'la', 'le'),
    trou('¿Las sábanas? {Las} doblamos entre los dos.', 'Les draps ? Nous les plions à deux.', 'The sheets? We fold them together.'),
    ordre('Voy a devolverlo mañana a la biblioteca.', 'Je vais le rendre demain à la bibliothèque.', 'I’m going to return it to the library tomorrow.'),
    er('La bici, {lo>la} dejo en el taller.', 'Le vélo, je le laisse à l’atelier.', 'The bike, I’m leaving it at the workshop.'),
    tf('Enciendo las velas.', 'Remplace « las velas » par un pronom.=Replace “las velas” with a pronoun.', 'Las enciendo.', 'Yo las enciendo.'));

  plus('a2-acabar-volver',
    ch('La lavadora acaba ___ terminar.', 'La machine à laver vient de finir.', 'The washing machine has just finished.', 'de', 'a', 'por'),
    trou('Mañana {vuelvo} a llamar al repartidor. (volver, yo)', 'Demain, je rappelle le livreur.', 'I’ll call the courier again tomorrow.'),
    ordre('El niño sigue leyendo debajo de la manta.', 'L’enfant continue de lire sous la couverture.', 'The child is still reading under the blanket.'),
    er('Se ha vuelto {de>a} salir la cadena.', 'La chaîne a encore sauté.', 'The chain has come off again.'),
    di('Dejó de llover y salimos en bici.', 'Il a cessé de pleuvoir et nous sommes sortis à vélo.', 'It stopped raining and we went out on our bikes.'));

  plus('a2-posesivos-tonicos',
    ch('Ese paquete no es ___, es del vecino. (nosotros)', 'Ce colis n’est pas à nous, il est au voisin.', 'That parcel isn’t ours, it’s the neighbour’s.', 'nuestro', 'nuestra', 'nosotros'),
    trou('Mi bici está rota. ¿Me prestas la {tuya}? (tú)', 'Mon vélo est cassé. Tu me prêtes le tien ?', 'My bike is broken. Will you lend me yours?'),
    ordre('Una vecina mía trabaja en la biblioteca.', 'Une de mes voisines travaille à la bibliothèque.', 'A neighbour of mine works at the library.'),
    er('Estos calcetines son {mi>míos}.', 'Ces chaussettes sont à moi.', 'These socks are mine.'),
    tf('Es mi maleta.', 'Dis-le avec un possessif tonique : « Esta maleta es… ».=Say it with a long possessive: “Esta maleta es…”.', 'Esta maleta es mía.', 'Esta maleta es la mía.'));

  plus('b1-ojala',
    ch('Ojalá el refugio ___ una familia para ese perro.', 'Pourvu que le refuge trouve une famille pour ce chien.', 'I hope the shelter finds a family for that dog.', 'encuentre', 'encuentra', 'encontrar'),
    trou('¡Que os {divirtáis} en el karaoke! (divertirse, vosotros)', 'Amusez-vous bien au karaoké !', 'Have fun at the karaoke!'),
    ordre('Ojalá me den el trabajo de verano.', 'Pourvu qu’on me donne l’emploi d’été.', 'I hope I get the summer job.'),
    er('Espero que el pan no se {quema>queme}.', 'J’espère que le pain ne va pas brûler.', 'I hope the bread doesn’t burn.'),
    di('Ojalá hubiera conocido a mi bisabuela.', 'J’aurais tant aimé connaître mon arrière-grand-mère.', 'I wish I had known my great-grandmother.'));

  plus('b1-para-que',
    ch('Tapa la masa para que no se ___.', 'Couvre la pâte pour qu’elle ne sèche pas.', 'Cover the dough so that it doesn’t dry out.', 'seque', 'seca', 'secar'),
    trou('Guarda las zapatillas antes de que el perro las {muerda}. (morder)', 'Range les pantoufles avant que le chien ne les morde.', 'Put the slippers away before the dog chews them.'),
    ordre('Bajaron la música para que el bebé durmiera.', 'Ils ont baissé la musique pour que le bébé dorme.', 'They turned the music down so that the baby could sleep.'),
    er('Calienta la voz antes de {cantes>cantar}.', 'Échauffe ta voix avant de chanter.', 'Warm up your voice before singing.'),
    tf('Te lo cuento. Así sabes la verdad.', 'Relie avec « para que ».=Join them with “para que”.', 'Te lo cuento para que sepas la verdad.'));

  plus('b1-aunque',
    ch('___ desafina un poco, canta con mucha alegría.', 'Même si elle chante un peu faux, elle chante avec beaucoup de joie.', 'Although she’s slightly out of tune, she sings very joyfully.', 'Aunque', 'Porque', 'Sin embargo'),
    trou('El perro es grande; sin {embargo}, es muy tranquilo.', 'Le chien est grand ; pourtant, il est très calme.', 'The dog is big; however, he’s very calm.'),
    ordre('A pesar del frío abrieron la heladería.', 'Malgré le froid, ils ont ouvert le glacier.', 'Despite the cold they opened the ice-cream shop.'),
    er('No era mi abuelo, {pero>sino} mi bisabuelo.', 'Ce n’était pas mon grand-père, mais mon arrière-grand-père.', 'It wasn’t my grandfather but my great-grandfather.'),
    di('Aunque sea un trabajo duro, me gusta.', 'Même si c’est un travail dur, il me plaît.', 'Even if it’s a hard job, I like it.'));

  plus('b1-se-accidental',
    ch('Se me ___ las gafas de la mano.', 'Mes lunettes m’ont glissé des mains.', 'My glasses slipped out of my hand.', 'cayeron', 'cayó', 'caí'),
    trou('A Lucía se le {quemó} el pan. (quemar)', 'Lucía a fait brûler le pain sans le vouloir.', 'Lucía accidentally burnt the bread.'),
    ordre('Se nos escapó el perro en el parque.', 'Le chien nous a échappé au parc.', 'Our dog got away from us in the park.'),
    er('A mis padres se {le>les} perdió la maleta.', 'Mes parents ont perdu leur valise.', 'My parents lost their suitcase.'),
    tf('Olvidé la letra de la canción.', 'Dis-le avec « se me… ».=Say it with “se me…”.', 'Se me olvidó la letra de la canción.'));

  plus('b2-reproches',
    ch('Podrías ___ dicho que el tatuaje dolía tanto.', 'Tu aurais pu dire que le tatouage faisait si mal.', 'You could have said the tattoo hurt so much.', 'haber', 'has', 'habiendo'),
    trou('No {deberías} haber echado leña al fuego. (deber, tú)', 'Tu n’aurais pas dû jeter de l’huile sur le feu.', 'You shouldn’t have added fuel to the fire.'),
    ordre('Tendríamos que haber pedido un certificado.', 'Nous aurions dû demander un certificat.', 'We should have asked for a certificate.'),
    er('De haber {sabía>sabido} que era falso, no lo compro.', 'Si j’avais su que c’était un faux, je ne l’achetais pas.', 'Had I known it was a fake, I wouldn’t have bought it.'),
    trad('Tu aurais dû l’écouter. (deber, a él)', 'You should have listened to him. (deber)', 'Deberías haberlo escuchado.', 'Lo deberías haber escuchado.', 'Deberías haberle escuchado.'));

  plus('b2-concesivas',
    ch('Por muy bonito que ___ el marco, el cuadro es una copia.', 'Aussi beau que soit le cadre, le tableau est une copie.', 'However beautiful the frame may be, the painting is a copy.', 'sea', 'es', 'será'),
    trou('Digas lo que {digas}, no voy a pujar más. (decir)', 'Quoi que tu dises, je n’enchérirai plus.', 'Whatever you say, I’m not going to bid any more.'),
    ordre('Por más que madrugamos, no vimos ningún buitre.', 'Nous avons eu beau nous lever tôt, nous n’avons vu aucun vautour.', 'However early we got up, we didn’t see a single vulture.'),
    er('Salió a escena, y eso {de>que} estaba enferma.', 'Elle est entrée en scène, et pourtant elle était malade.', 'She went on stage, even though she was ill.'),
    di('Cueste lo que cueste, haremos las paces.', 'Coûte que coûte, nous ferons la paix.', 'Whatever it takes, we’ll make peace.'));

  plus('b2-relativos-cuyo',
    ch('Compré una lámpara ___ dueño había sido marinero.', 'J’ai acheté une lampe dont le propriétaire avait été marin.', 'I bought a lamp whose owner had been a sailor.', 'cuyo', 'cuya', 'que su'),
    trou('Es un ave {cuyas} alas miden dos metros.', 'C’est un oiseau dont les ailes mesurent deux mètres.', 'It’s a bird whose wings measure two metres.'),
    ordre('El actor con el que improvisé era buenísimo.', 'L’acteur avec qui j’ai improvisé était excellent.', 'The actor I improvised with was brilliant.'),
    er('La subasta {en que la>en la que} participé fue emocionante.', 'L’enchère à laquelle j’ai participé était palpitante.', 'The auction I took part in was exciting.'),
    tf('Vi un pájaro. Su canto era extraño.', 'Relie les deux phrases avec « cuyo ».=Join the two sentences with “cuyo”.', 'Vi un pájaro cuyo canto era extraño.'));

  plus('b2-consecutivas',
    ch('El público rio ___ que no se oía a los actores.', 'Le public a tellement ri qu’on n’entendait pas les acteurs.', 'The audience laughed so much that you couldn’t hear the actors.', 'tanto', 'tan', 'tanta'),
    trou('Cuanto más {gritas}, menos te escucho. (gritar, tú)', 'Plus tu cries, moins je t’écoute.', 'The more you shout, the less I listen to you.'),
    ordre('Había tantas aves que no pude contarlas.', 'Il y avait tant d’oiseaux que je n’ai pas pu les compter.', 'There were so many birds that I couldn’t count them.'),
    er('La aguja era {tanto>tan} fina que no la noté.', 'L’aiguille était si fine que je ne l’ai pas sentie.', 'The needle was so fine that I didn’t feel it.'),
    di('Hablaron en frío, así que llegaron a un acuerdo.', 'Ils ont parlé calmement, alors ils sont arrivés à un accord.', 'They talked calmly, so they reached an agreement.'));

  plus('c1-adjetivo-posicion',
    ch('El orfebre me enseñó una pieza ___: la terminó ayer.', 'L’orfèvre m’a montré une pièce toute neuve : il l’a terminée hier.', 'The goldsmith showed me a brand-new piece: he finished it yesterday.', 'nueva', 'vieja', 'antigua'),
    trou('El {mismo} rey encargó la corona, en persona. (mismo)', 'Le roi lui-même a commandé la couronne, en personne.', 'The king himself commissioned the crown, in person.'),
    ordre('Una densa niebla cubría la entrada de la cueva.', 'Un épais brouillard couvrait l’entrée de la grotte.', 'A thick fog covered the entrance to the cave.'),
    er('Es un {bueno>buen} cartógrafo, pero mal navegante.', 'C’est un bon cartographe, mais un mauvais navigateur.', 'He’s a good cartographer but a poor navigator.'),
    pa('cierta noticia=une certaine nouvelle=a certain piece of news', 'una noticia cierta=une nouvelle vraie=a true piece of news', 'un simple mapa=un simple plan=a mere map', 'un mapa simple=un plan facile à lire=a map that is easy to read'));

  plus('c1-tiempos-narrativos',
    ch('Por poco se ___ la cuerda mientras bajábamos a la sima.', 'La corde a failli se rompre pendant que nous descendions dans le gouffre.', 'The rope nearly broke while we were going down into the chasm.', 'rompe', 'rompiera', 'romperá'),
    trou('En 1507, un mapa {llama} por primera vez «América» al nuevo continente. (llamar, presente histórico)', 'En 1507, une carte nomme pour la première fois « Amérique » le nouveau continent.', 'In 1507, a map calls the new continent “America” for the first time.'),
    ordre('El cuadro habría sido pintado por un discípulo.', 'Le tableau aurait été peint par un disciple.', 'The painting is said to have been painted by a pupil.'),
    er('Venía a {pidiera>pedirle} un consejo, si tiene un momento.', 'Je venais vous demander un conseil, si vous avez un moment.', 'I came to ask you for advice, if you have a moment.'),
    di('El río subterráneo crecía y nadie lo advertía.', 'La rivière souterraine montait et personne ne le remarquait.', 'The underground river was rising and nobody noticed.'));

  plus('c1-futuro-subjuntivo',
    ch('Sea quien ___ el autor, el lienzo es magnífico.', 'Quel qu’en soit l’auteur, la toile est magnifique.', 'Whoever the artist may be, the canvas is magnificent.', 'fuere', 'fue', 'era'),
    trou('Si alguien {hallare} un tesoro, dará cuenta al rey. (hallar, futuro de subjuntivo)', 'Si quelqu’un trouve un trésor, il en rendra compte au roi. (style ancien)', 'If anyone should find treasure, they shall report it to the king.'),
    ordre('Quien dañare la obra responderá ante la ley.', 'Quiconque endommagera l’œuvre en répondra devant la loi.', 'Whoever damages the work shall answer before the law.'),
    er('Hija, si {tuvieres>tienes} hambre, come algo.', 'Ma fille, si tu as faim, mange quelque chose. (espagnol d’aujourd’hui)', 'My girl, if you’re hungry, eat something. (present-day Spanish)'),
    di('Pase lo que pasare, cumpliremos lo pactado.', 'Quoi qu’il advienne, nous respecterons l’accord.', 'Come what may, we shall honour the agreement.'));

  plus('c1-dequeismo',
    ch('La restauradora se dio cuenta ___ había un dibujo debajo.', 'La restauratrice s’est rendu compte qu’il y avait un dessin en dessous.', 'The restorer realised that there was a drawing underneath.', 'de que', 'que', 'en que'),
    trou('Me informaron {de} que la cueva estaba cerrada.', 'On m’a informé que la grotte était fermée.', 'I was informed that the cave was closed.'),
    ordre('Estamos convencidos de que el mapa es auténtico.', 'Nous sommes convaincus que la carte est authentique.', 'We’re convinced that the map is authentic.'),
    er('Opino {de que>que} conviene actuar con cautela.', 'J’estime qu’il convient d’agir avec prudence.', 'I think it’s advisable to act with caution.'),
    di('Tengo la impresión de que exageras.', 'J’ai l’impression que tu exagères.', 'I have the feeling you’re exaggerating.'));
})();
