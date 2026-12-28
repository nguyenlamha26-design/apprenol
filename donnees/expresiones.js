// =====================================================================
//  Expressions espagnoles (avec leur histoire) et « phrasal verbs » espagnols
//  (verbes à préposition, verbes pronominaux, périphrases, locutions verbales).
//
//  Expression : { n: niveau, c: catégorie, p: pays ('todos' = partout), es,
//                 lit: sens mot à mot, sens, eq: équivalent FR / EN,
//                 ex: [espagnol, français, english], cult: note culturelle }
//  Verbe      : { n, c, es, sens, ex: [es, fr, en], note }
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const EXP = [];
  const VER = [];
  const e = (o) => EXP.push(Object.assign({ p: 'todos' }, o));
  const v = (o) => VER.push(o);

  // ================================================================ COMIDA
  e({ n: 'A2', c: 'comida', es: 'Ser pan comido',
    lit: T('Être du pain mangé', 'To be eaten bread'), sens: T('Être très facile', 'To be very easy'), eq: T('C’est du gâteau', 'It’s a piece of cake'),
    ex: ['El examen fue pan comido.', 'L’examen, c’était du gâteau.', 'The exam was a piece of cake.'],
    cult: T('Le pain est au cœur de la table espagnole : on en mange à chaque repas. Quelque chose de « déjà mangé » ne demande plus aucun effort.', 'Bread is central to the Spanish table, eaten at every meal. Something “already eaten” takes no more effort.') });
  e({ n: 'A2', c: 'comida', es: 'Ponerse como un tomate',
    lit: T('Devenir comme une tomate', 'To turn like a tomato'), sens: T('Rougir de honte ou de timidité', 'To blush'), eq: T('Rougir comme une tomate', 'To go as red as a beetroot'),
    ex: ['Cuando le hablé, se puso como un tomate.', 'Quand je lui ai parlé, il est devenu rouge comme une tomate.', 'When I spoke to him he went bright red.'],
    cult: T('La tomate, venue d’Amérique au XVIᵉ siècle, est devenue un pilier de la cuisine espagnole : gazpacho, pan con tomate… et même la Tomatina de Buñol.', 'The tomato, brought from the Americas in the 16th century, became a pillar of Spanish cooking: gazpacho, pan con tomate… and even Buñol’s Tomatina.') });
  e({ n: 'A2', c: 'comida', es: 'Ser mi media naranja',
    lit: T('Être ma demi-orange', 'To be my half orange'), sens: T('L’âme sœur, le ou la partenaire idéal(e)', 'Soulmate, perfect partner'), eq: T('Ma moitié', 'My other half'),
    ex: ['Después de veinte años, sigue siendo mi media naranja.', 'Après vingt ans, c’est toujours ma moitié.', 'After twenty years, she’s still my other half.'],
    cult: T('L’image reprend le mythe de Platon : les humains, coupés en deux, cherchent leur autre moitié. L’Espagne, grand pays de l’orange, a choisi ce fruit.', 'It echoes Plato’s myth of humans split in two, seeking their other half. Spain, a great orange-growing country, chose that fruit.') });
  e({ n: 'B1', c: 'comida', es: 'Dar calabazas',
    lit: T('Donner des citrouilles', 'To give pumpkins'), sens: T('Repousser une déclaration amoureuse ; aussi : recaler à un examen', 'To turn someone down romantically; also to fail someone in an exam'), eq: T('Envoyer balader, mettre un râteau', 'To turn someone down'),
    ex: ['Le pidió salir y le dio calabazas.', 'Il lui a proposé de sortir et elle l’a envoyé balader.', 'He asked her out and she turned him down.'],
    cult: T('On raconte que, dans l’Antiquité et au Moyen Âge, la citrouille passait pour calmer les ardeurs amoureuses. Une jeune femme qui en offrait une à un prétendant lui signifiait un refus.', 'Tradition holds that in Antiquity and the Middle Ages pumpkin was thought to dampen desire, so a young woman offering one to a suitor was saying no.') });
  e({ n: 'B1', c: 'comida', es: 'Importar un pimiento',
    lit: T('Importer un poivron', 'To matter a pepper'), sens: T('N’avoir aucune importance', 'To not matter at all'), eq: T('S’en moquer comme de l’an quarante', 'To not give a damn'),
    ex: ['Me importa un pimiento lo que digan.', 'Je me fiche de ce qu’ils disent.', 'I couldn’t care less what they say.'],
    cult: T('Le poivron, bon marché et abondant, symbolise ce qui ne vaut rien. Variantes : « un pepino » (concombre), « un rábano » (radis).', 'Cheap and plentiful, the pepper stands for something worthless. Variants: “un pepino” (cucumber), “un rábano” (radish).') });
  e({ n: 'B1', c: 'comida', es: 'Ser más bueno que el pan',
    lit: T('Être plus bon que le pain', 'To be better than bread'), sens: T('Être d’une grande gentillesse', 'To be extremely kind'), eq: T('Être bon comme le pain', 'To have a heart of gold'),
    ex: ['Tu abuelo es más bueno que el pan.', 'Ton grand-père est bon comme le pain.', 'Your grandad has a heart of gold.'],
    cult: T('Comme en français, le pain représente ce qui est simple, nourrissant et indispensable.', 'As in French, bread stands for what is simple, nourishing and essential.') });
  e({ n: 'B2', c: 'comida', es: 'Ponerse las botas',
    lit: T('Mettre ses bottes', 'To put on one’s boots'), sens: T('Manger énormément ; aussi : profiter à fond', 'To eat a lot; also to make the most of something'), eq: T('S’en mettre plein la panse', 'To stuff oneself'),
    ex: ['En la boda nos pusimos las botas.', 'Au mariage, on s’en est mis plein la panse.', 'We stuffed ourselves at the wedding.'],
    cult: T('Autrefois, seuls les riches portaient des bottes ; « se mettre les bottes » voulait dire vivre comme un riche, et donc manger à volonté.', 'In the past only the wealthy wore boots; “putting on your boots” meant living like the rich, and so eating your fill.') });
  e({ n: 'B2', c: 'comida', es: 'Dar gato por liebre',
    lit: T('Donner du chat pour du lièvre', 'To give cat for hare'), sens: T('Tromper sur la qualité, rouler quelqu’un', 'To con someone, sell them something inferior'), eq: T('Rouler dans la farine', 'To sell a pig in a poke'),
    ex: ['Cuidado en ese mercado, que te dan gato por liebre.', 'Attention dans ce marché, ils te roulent.', 'Careful in that market, they’ll con you.'],
    cult: T('Dans les auberges du Siècle d’or, on soupçonnait les aubergistes de servir du chat à la place du lièvre. Les romans picaresques s’en moquent.', 'In Golden Age inns, innkeepers were suspected of serving cat instead of hare. Picaresque novels poke fun at it.') });
  e({ n: 'B1', c: 'comida', es: 'Estar como una sopa',
    lit: T('Être comme une soupe', 'To be like a soup'), sens: T('Être trempé', 'To be soaked'), eq: T('Être trempé comme une soupe', 'To be soaked to the skin'),
    ex: ['Llegué a casa como una sopa.', 'Je suis arrivé à la maison trempé jusqu’aux os.', 'I got home soaked to the skin.'],
    cult: T('La « sopa » désignait autrefois le pain trempé dans le bouillon, d’où l’image.', '“Sopa” used to mean bread soaked in broth, hence the image.') });

  // ================================================================ ANIMALES
  e({ n: 'A2', c: 'animales', es: 'Llevarse como el perro y el gato',
    lit: T('S’entendre comme le chien et le chat', 'To get on like dog and cat'), sens: T('Se disputer tout le temps', 'To be always fighting'), eq: T('Être comme chien et chat', 'To fight like cat and dog'),
    ex: ['Mis hermanos se llevan como el perro y el gato.', 'Mes frères sont comme chien et chat.', 'My brothers fight like cat and dog.'],
    cult: T('Expression partagée par de nombreuses langues européennes.', 'An expression shared by many European languages.') });
  e({ n: 'A2', c: 'animales', es: 'Ser un gallina',
    lit: T('Être une poule', 'To be a hen'), sens: T('Être peureux', 'To be a coward'), eq: T('Être une poule mouillée', 'To be chicken'),
    ex: ['No seas gallina y salta al agua.', 'Ne sois pas une poule mouillée et saute dans l’eau.', 'Don’t be chicken, jump in.'],
    cult: T('Attention : on dit « un gallina » au masculin pour un homme. Le contraire est « ser un gallito », un petit coq bagarreur.', 'Note: you say “un gallina” for a man. The opposite is “ser un gallito”, a cocky little rooster.') });
  e({ n: 'A2', c: 'animales', es: 'Ser la oveja negra',
    lit: T('Être la brebis noire', 'To be the black sheep'), sens: T('Être le membre différent ou mal vu d’un groupe', 'To be the odd one out of a group'), eq: T('Être le mouton noir', 'To be the black sheep'),
    ex: ['Siempre fui la oveja negra de la familia.', 'J’ai toujours été le mouton noir de la famille.', 'I was always the black sheep of the family.'],
    cult: T('La laine noire ne pouvait pas être teinte : les bergers la valaient moins. L’Espagne a longtemps vécu de la laine des moutons mérinos.', 'Black wool couldn’t be dyed, so shepherds valued it less. Spain long lived off the wool of its Merino sheep.') });
  e({ n: 'B1', c: 'animales', es: 'Estar como una cabra',
    lit: T('Être comme une chèvre', 'To be like a goat'), sens: T('Être un peu fou, imprévisible', 'To be a bit crazy'), eq: T('Être complètement toqué', 'To be nuts'),
    ex: ['Tu tío está como una cabra, pero es muy divertido.', 'Ton oncle est un peu toqué, mais il est très drôle.', 'Your uncle is nuts, but he’s great fun.'],
    cult: T('La chèvre saute de rocher en rocher sans prévenir : elle incarne le comportement imprévisible.', 'Goats leap from rock to rock without warning: they embody unpredictable behaviour.') });
  e({ n: 'B1', c: 'animales', es: 'Por si las moscas',
    lit: T('Au cas où les mouches', 'In case the flies'), sens: T('Par précaution', 'Just in case'), eq: T('Au cas où', 'Just in case'),
    ex: ['Llévate el paraguas, por si las moscas.', 'Prends le parapluie, au cas où.', 'Take the umbrella, just in case.'],
    cult: T('On couvrait autrefois les plats pour les protéger des mouches, même quand on n’en voyait pas.', 'People used to cover food to keep flies off, even when none were in sight.') });
  e({ n: 'B1', c: 'animales', es: 'A otra cosa, mariposa',
    lit: T('À autre chose, papillon', 'On to something else, butterfly'), sens: T('Passons à autre chose', 'Let’s move on'), eq: T('Passons à autre chose', 'Moving on'),
    ex: ['Bueno, ya está. ¡A otra cosa, mariposa!', 'Bon, c’est fait. Passons à autre chose !', 'Right, done. Moving on!'],
    cult: T('« Mariposa » n’est là que pour la rime, comme le papillon qui passe de fleur en fleur.', '“Mariposa” is only there to rhyme, like a butterfly flitting from flower to flower.') });
  e({ n: 'B2', c: 'animales', es: 'Ser perro viejo',
    lit: T('Être un vieux chien', 'To be an old dog'), sens: T('Être expérimenté et rusé', 'To be experienced and shrewd'), eq: T('Être un vieux briscard', 'To be an old hand'),
    ex: ['No intentes engañarlo: es perro viejo.', 'N’essaie pas de le tromper : c’est un vieux briscard.', 'Don’t try to fool him: he’s an old hand.'],
    cult: T('Le chien âgé connaît tous les tours et ne se laisse plus surprendre.', 'An old dog knows every trick and can’t be caught out.') });
  e({ n: 'B2', c: 'animales', es: 'En boca cerrada no entran moscas',
    lit: T('Dans une bouche fermée, les mouches n’entrent pas', 'Flies don’t enter a closed mouth'), sens: T('Mieux vaut se taire', 'Better to keep quiet'), eq: T('La parole est d’argent, le silence est d’or', 'Silence is golden'),
    ex: ['No digas nada en la reunión: en boca cerrada no entran moscas.', 'Ne dis rien à la réunion : le silence est d’or.', 'Say nothing at the meeting: silence is golden.'],
    cult: T('Un proverbe très ancien de la culture rurale espagnole, qui valorise la prudence.', 'A very old proverb from rural Spanish culture that praises caution.') });
  e({ n: 'C1', c: 'animales', es: 'Cría cuervos y te sacarán los ojos',
    lit: T('Élève des corbeaux et ils t’arracheront les yeux', 'Raise crows and they’ll peck your eyes out'), sens: T('Celui qu’on aide peut se retourner contre nous', 'Those you help may turn against you'), eq: T('Réchauffer un serpent dans son sein', 'To nurture a viper in one’s bosom'),
    ex: ['Le enseñé todo y ahora me quita los clientes. Cría cuervos…', 'Je lui ai tout appris et maintenant il me vole mes clients. J’ai réchauffé un serpent…', 'I taught him everything and now he steals my clients. I nurtured a viper…'],
    cult: T('On cite souvent seulement le début : « Cría cuervos… ». Tout le monde comprend la suite.', 'People often quote just the start: “Cría cuervos…”. Everyone knows the rest.') });

  // ================================================================ CUERPO
  e({ n: 'A2', c: 'cuerpo', es: 'Echar una mano',
    lit: T('Jeter une main', 'To throw a hand'), sens: T('Aider', 'To help'), eq: T('Donner un coup de main', 'To give a hand'),
    ex: ['¿Me echas una mano con la mudanza?', 'Tu me donnes un coup de main pour le déménagement ?', 'Can you give me a hand with the move?'],
    cult: T('Très utilisée au quotidien : demander de l’aide en Espagne se fait souvent avec cette formule légère.', 'Very common: asking for help in Spain is often done with this light phrase.') });
  e({ n: 'A2', c: 'cuerpo', es: 'Costar un ojo de la cara',
    lit: T('Coûter un œil du visage', 'To cost an eye from the face'), sens: T('Être très cher', 'To be very expensive'), eq: T('Coûter les yeux de la tête', 'To cost an arm and a leg'),
    ex: ['Este piso cuesta un ojo de la cara.', 'Cet appartement coûte les yeux de la tête.', 'This flat costs an arm and a leg.'],
    cult: T('On l’associe parfois au conquistador Diego de Almagro, qui perdit un œil au combat et aurait dit que la conquête lui avait coûté « un œil de la face ». Version populaire, pas prouvée.', 'It’s sometimes linked to conquistador Diego de Almagro, who lost an eye in battle and supposedly said the conquest cost him “an eye from his face”. A popular, unproven story.') });
  e({ n: 'B1', c: 'cuerpo', es: 'Tomar el pelo',
    lit: T('Prendre les cheveux', 'To take the hair'), sens: T('Se moquer gentiment, faire marcher', 'To tease, to pull someone’s leg'), eq: T('Faire marcher quelqu’un', 'To pull someone’s leg'),
    ex: ['¿Me estás tomando el pelo?', 'Tu te moques de moi ?', 'Are you pulling my leg?'],
    cult: T('Une des expressions les plus fréquentes : si quelqu’un rit de ta réaction, c’est qu’il te « tomaba el pelo ».', 'One of the most common idioms: if someone laughs at your reaction, they were “tomando el pelo”.') });
  e({ n: 'B1', c: 'cuerpo', es: 'Meter la pata',
    lit: T('Mettre la patte', 'To put the paw in'), sens: T('Faire une gaffe', 'To make a blunder'), eq: T('Mettre les pieds dans le plat', 'To put one’s foot in it'),
    ex: ['Metí la pata: le hablé de la fiesta sorpresa.', 'J’ai gaffé : je lui ai parlé de la fête surprise.', 'I put my foot in it: I told him about the surprise party.'],
    cult: T('Image de l’animal qui met la patte dans un piège.', 'The image of an animal putting its paw in a trap.') });
  e({ n: 'B1', c: 'cuerpo', es: 'Ser uña y carne',
    lit: T('Être ongle et chair', 'To be nail and flesh'), sens: T('Être inséparables', 'To be inseparable'), eq: T('Être comme les deux doigts de la main', 'To be as thick as thieves'),
    ex: ['Lucía y Marta son uña y carne desde el colegio.', 'Lucía et Marta sont inséparables depuis l’école.', 'Lucía and Marta have been inseparable since school.'],
    cult: T('L’ongle et la chair ne se séparent pas sans douleur : c’est l’amitié la plus étroite.', 'Nail and flesh can’t be parted without pain: the closest of friendships.') });
  e({ n: 'B1', c: 'cuerpo', es: 'Hablar por los codos',
    lit: T('Parler par les coudes', 'To talk through the elbows'), sens: T('Parler sans arrêt', 'To talk non-stop'), eq: T('Être un moulin à paroles', 'To talk the hind legs off a donkey'),
    ex: ['Mi vecina habla por los codos.', 'Ma voisine est un vrai moulin à paroles.', 'My neighbour talks non-stop.'],
    cult: T('Pour retenir l’attention, certains donnent des coups de coude à leur interlocuteur : ils parlent même avec les coudes !', 'Some people nudge you with their elbow to keep your attention: they even talk with their elbows!') });
  e({ n: 'B1', c: 'cuerpo', es: 'Estar hasta las narices',
    lit: T('Être jusqu’aux narines', 'To be up to the nostrils'), sens: T('En avoir assez', 'To be fed up'), eq: T('En avoir ras le bol', 'To be fed up to the back teeth'),
    ex: ['Estoy hasta las narices de este ruido.', 'J’en ai ras le bol de ce bruit.', 'I’m fed up with this noise.'],
    cult: T('L’image est celle d’un récipient plein à ras bord : un peu plus, et on se noie.', 'Picture a container filled to the brim: any more and you drown.') });
  e({ n: 'B2', c: 'cuerpo', es: 'No tener pelos en la lengua',
    lit: T('Ne pas avoir de poils sur la langue', 'To have no hairs on the tongue'), sens: T('Dire franchement ce qu’on pense', 'To speak one’s mind'), eq: T('Ne pas mâcher ses mots', 'To not mince one’s words'),
    ex: ['La nueva directora no tiene pelos en la lengua.', 'La nouvelle directrice ne mâche pas ses mots.', 'The new director doesn’t mince her words.'],
    cult: T('La franchise directe est assez valorisée en Espagne, bien plus que dans d’autres pays hispanophones où l’on préfère adoucir.', 'Bluntness is fairly valued in Spain, more than in other Spanish-speaking countries where people prefer to soften things.') });
  e({ n: 'B2', c: 'cuerpo', es: 'Ojos que no ven, corazón que no siente',
    lit: T('Yeux qui ne voient pas, cœur qui ne sent pas', 'Eyes that don’t see, heart that doesn’t feel'), sens: T('Ce qu’on ignore ne fait pas souffrir', 'What you don’t know can’t hurt you'), eq: T('Loin des yeux, loin du cœur', 'Out of sight, out of mind'),
    ex: ['No le digas que rompiste su taza: ojos que no ven…', 'Ne lui dis pas que tu as cassé sa tasse : ce qu’il ignore…', 'Don’t tell him you broke his mug: what he doesn’t know…'],
    cult: T('Proverbe très ancien, déjà cité au Siècle d’or.', 'A very old proverb, already quoted in the Golden Age.') });

  // ================================================================ HISTORIA
  e({ n: 'B2', c: 'historia', es: 'Estar en Babia',
    lit: T('Être à Babia', 'To be in Babia'), sens: T('Être distrait, dans la lune', 'To be daydreaming'), eq: T('Être dans la lune', 'To have one’s head in the clouds'),
    ex: ['Perdona, ¿qué decías? Estaba en Babia.', 'Pardon, tu disais ? J’étais dans la lune.', 'Sorry, what were you saying? I was miles away.'],
    cult: T('Babia est une vraie région de montagne, dans la province de León. Les rois de León y venaient se reposer, loin des affaires : quand le roi était « à Babia », il ne s’occupait de rien.', 'Babia is a real mountain area in León province. The kings of León went there to rest, far from state affairs: when the king was “in Babia”, he paid no attention to anything.') });
  e({ n: 'C1', c: 'historia', es: 'A buenas horas, mangas verdes',
    lit: T('À la bonne heure, manches vertes', 'At a fine hour, green sleeves'), sens: T('Trop tard pour servir à quelque chose', 'Too late to be of any use'), eq: T('C’est un peu tard !', 'Too little, too late!'),
    ex: ['¿Ahora me traes el paraguas? ¡A buenas horas, mangas verdes!', 'C’est maintenant que tu m’apportes le parapluie ? Un peu tard !', 'Now you bring me the umbrella? Too late!'],
    cult: T('La Santa Hermandad, milice créée au XVᵉ siècle par les Rois catholiques, portait des manches vertes. Elle avait la réputation d’arriver une fois les brigands partis.', 'The Santa Hermandad, a militia set up in the 15th century by the Catholic Monarchs, wore green sleeves. It was known for arriving after the bandits had gone.') });
  e({ n: 'C1', c: 'historia', es: 'Armarse la de San Quintín',
    lit: T('Se déclencher celle de Saint-Quentin', 'To break out the one of Saint-Quentin'), sens: T('Une énorme dispute, un grand chahut', 'A huge row, all hell breaking loose'), eq: T('Ça a bardé', 'All hell broke loose'),
    ex: ['Cuando se enteró, se armó la de San Quintín.', 'Quand il l’a appris, ça a bardé.', 'When he found out, all hell broke loose.'],
    cult: T('Allusion à la bataille de Saint-Quentin (1557), grande victoire espagnole contre la France sous Philippe II. Pour la célébrer, il fit construire l’Escurial.', 'A reference to the Battle of Saint-Quentin (1557), a major Spanish victory over France under Philip II, who built El Escorial to celebrate it.') });
  e({ n: 'B2', c: 'historia', es: 'Hacerse el sueco',
    lit: T('Faire le Suédois', 'To play the Swede'), sens: T('Faire semblant de ne pas comprendre', 'To pretend not to understand'), eq: T('Faire l’innocent, faire la sourde oreille', 'To play dumb'),
    ex: ['Le pedí el dinero y se hizo el sueco.', 'Je lui ai demandé l’argent et il a fait semblant de ne pas comprendre.', 'I asked him for the money and he played dumb.'],
    cult: T('Rien à voir avec la Suède ! On la rattache souvent au latin « soccus », la chaussure des comédiens, qui a donné « zueco » (sabot) : le « zueco » était un rustre qui ne comprenait rien.', 'Nothing to do with Sweden! It’s often traced to Latin “soccus”, the actors’ slipper, which became “zueco” (clog): a clog-wearer was a bumpkin who understood nothing.') });
  e({ n: 'B1', c: 'historia', es: 'Estar sin blanca',
    lit: T('Être sans blanche', 'To be without a “blanca”'), sens: T('N’avoir pas d’argent', 'To be broke'), eq: T('Être fauché', 'To be skint'),
    ex: ['No puedo salir este finde, estoy sin blanca.', 'Je ne peux pas sortir ce week-end, je suis fauché.', 'I can’t go out this weekend, I’m skint.'],
    cult: T('La « blanca » était une pièce de très faible valeur, en usage en Castille à la fin du Moyen Âge. Ne même pas en avoir une, c’était n’avoir rien.', 'The “blanca” was a very low-value coin used in Castile in the late Middle Ages. Not even having one meant having nothing.') });
  e({ n: 'B1', c: 'historia', es: 'Quien fue a Sevilla perdió su silla',
    lit: T('Qui est allé à Séville a perdu sa chaise', 'Who went to Seville lost his chair'), sens: T('Qui quitte sa place la perd', 'If you leave your place, you lose it'), eq: T('Qui va à la chasse perd sa place', 'Move your feet, lose your seat'),
    ex: ['Te levantaste y ahora me siento yo: quien fue a Sevilla…', 'Tu t’es levé, maintenant c’est moi qui m’assois : qui va à la chasse…', 'You got up, so now I’m sitting here: move your feet…'],
    cult: T('On l’explique par une querelle du XVᵉ siècle : un archevêque parti à Séville n’aurait pas pu récupérer son siège à Saint-Jacques-de-Compostelle à son retour.', 'It’s explained by a 15th-century quarrel: an archbishop who went to Seville couldn’t get his see in Santiago de Compostela back on his return.') });
  e({ n: 'C1', c: 'historia', es: 'Tener más cuento que Calleja',
    lit: T('Avoir plus de contes que Calleja', 'To have more tales than Calleja'), sens: T('Exagérer, inventer des excuses', 'To exaggerate, to spin stories'), eq: T('Raconter des salades', 'To be full of tall tales'),
    ex: ['No le creas, tiene más cuento que Calleja.', 'Ne le crois pas, il raconte des salades.', 'Don’t believe him, he’s full of tall tales.'],
    cult: T('Saturnino Calleja, éditeur madrilène de la fin du XIXᵉ siècle, a publié des milliers de contes pour enfants à petit prix. Son nom est resté synonyme d’histoires.', 'Saturnino Calleja, a Madrid publisher in the late 19th century, printed thousands of cheap children’s tales. His name became a byword for stories.') });
  e({ n: 'C1', c: 'historia', es: 'Ser más papista que el Papa',
    lit: T('Être plus papiste que le pape', 'To be more papist than the Pope'), sens: T('Être plus strict que celui qui fixe la règle', 'To be stricter than the rule-maker'), eq: T('Être plus royaliste que le roi', 'To be more Catholic than the Pope'),
    ex: ['El jefe permite llegar tarde, pero ella es más papista que el Papa.', 'Le chef tolère les retards, mais elle est plus royaliste que le roi.', 'The boss lets people come late, but she’s more Catholic than the Pope.'],
    cult: T('Le catholicisme a profondément marqué la langue espagnole, qui compte des dizaines d’expressions religieuses.', 'Catholicism has deeply shaped Spanish, which has dozens of religious expressions.') });
  e({ n: 'C1', c: 'historia', es: 'Donde Cristo perdió el gorro',
    lit: T('Là où le Christ a perdu son bonnet', 'Where Christ lost his cap'), sens: T('Très loin, au bout du monde', 'Very far away'), eq: T('Au diable vauvert, au fin fond de nulle part', 'In the middle of nowhere'),
    ex: ['Su casa está donde Cristo perdió el gorro.', 'Sa maison est au fin fond de nulle part.', 'His house is in the middle of nowhere.'],
    cult: T('Expression familière et humoristique, sans origine historique précise. Variante : « en el quinto pino » (au cinquième pin), d’après les pins qui bordaient une promenade de Madrid.', 'A jokey informal phrase with no precise origin. Variant: “en el quinto pino” (at the fifth pine), after the pines along a Madrid avenue.') });
  e({ n: 'B2', c: 'historia', es: 'Hacer su agosto',
    lit: T('Faire son août', 'To make one’s August'), sens: T('Faire de gros profits rapidement', 'To make a killing'), eq: T('Faire son beurre', 'To make hay while the sun shines'),
    ex: ['Con el calor, los heladeros hacen su agosto.', 'Avec la chaleur, les glaciers font leur beurre.', 'With the heat, ice-cream sellers are making a killing.'],
    cult: T('Août était le mois des moissons, celui où les paysans gagnaient l’argent de l’année.', 'August was harvest month, when farmers earned the year’s money.') });
  e({ n: 'C1', c: 'historia', es: 'Ser del año de la pera',
    lit: T('Être de l’année de la poire', 'To be from the year of the pear'), sens: T('Être très vieux, démodé', 'To be ancient, old-fashioned'), eq: T('Dater de Mathusalem', 'To be as old as the hills'),
    ex: ['Este móvil es del año de la pera.', 'Ce portable date de Mathusalem.', 'This phone is as old as the hills.'],
    cult: T('Une date imaginaire et lointaine, comme « del año la nana » ou « de cuando Franco era cabo ».', 'An imaginary distant date, like “del año la nana” or “de cuando Franco era cabo”.') });

  // ================================================================ VIDA COTIDIANA
  e({ n: 'A2', c: 'vida', es: 'Estar en las nubes',
    lit: T('Être dans les nuages', 'To be in the clouds'), sens: T('Être distrait', 'To be absent-minded'), eq: T('Être dans la lune', 'To have one’s head in the clouds'),
    ex: ['Hoy estás en las nubes, ¿qué te pasa?', 'Aujourd’hui tu es dans la lune, qu’est-ce qui t’arrive ?', 'You’re miles away today, what’s up?'],
    cult: T('Plus courante qu’« estar en Babia » chez les jeunes.', 'More common than “estar en Babia” among young people.') });
  e({ n: 'A2', c: 'vida', es: 'Quedarse en blanco',
    lit: T('Rester en blanc', 'To stay blank'), sens: T('Avoir un trou de mémoire', 'To go blank'), eq: T('Avoir un trou', 'To draw a blank'),
    ex: ['En el examen oral me quedé en blanco.', 'À l’oral, j’ai eu un trou.', 'I went blank in the oral exam.'],
    cult: T('Le blanc évoque la page vide.', 'White evokes an empty page.') });
  e({ n: 'A2', c: 'vida', es: 'Llover a cántaros',
    lit: T('Pleuvoir à cruches', 'To rain in jugs'), sens: T('Pleuvoir très fort', 'To pour'), eq: T('Pleuvoir des cordes', 'To rain cats and dogs'),
    ex: ['Llévate el paraguas, que llueve a cántaros.', 'Prends le parapluie, il pleut des cordes.', 'Take the umbrella, it’s pouring.'],
    cult: T('Le « cántaro » est la grande cruche en terre cuite qu’on utilisait pour porter l’eau.', 'A “cántaro” is the large clay jug once used to carry water.') });
  e({ n: 'A2', c: 'vida', es: 'Más vale tarde que nunca',
    lit: T('Mieux vaut tard que jamais', 'Better late than never'), sens: T('Il vaut mieux faire quelque chose en retard que pas du tout', 'Better late than never'), eq: T('Mieux vaut tard que jamais', 'Better late than never'),
    ex: ['Empezó a estudiar inglés a los 60: más vale tarde que nunca.', 'Il a commencé l’anglais à 60 ans : mieux vaut tard que jamais.', 'He started English at 60: better late than never.'],
    cult: T('Un proverbe identique dans beaucoup de langues : facile à retenir !', 'The same proverb exists in many languages: easy to remember!') });
  e({ n: 'A2', c: 'vida', es: 'Ser un rollo', p: 'espana',
    lit: T('Être un rouleau', 'To be a roll'), sens: T('Être ennuyeux', 'To be boring'), eq: T('Être barbant', 'To be a drag'),
    ex: ['La película fue un rollo.', 'Le film était barbant.', 'The film was a drag.'],
    cult: T('« Rollo » est un mot-valise de l’espagnol d’Espagne : « ¿De qué va el rollo? » (de quoi il s’agit ?), « buen rollo » (bonne ambiance).', '“Rollo” is a catch-all word in Spain: “¿De qué va el rollo?” (what’s it about?), “buen rollo” (good vibes).') });
  e({ n: 'A2', c: 'vida', es: 'Ir de tapas', p: 'espana',
    lit: T('Aller de tapas', 'To go of tapas'), sens: T('Aller de bar en bar en mangeant de petites portions', 'To go bar-hopping eating small dishes'), eq: T('Faire la tournée des bars à tapas', 'To go for tapas'),
    ex: ['¿Vamos de tapas por el centro esta noche?', 'On fait la tournée des bars à tapas ce soir dans le centre ?', 'Shall we go for tapas in town tonight?'],
    cult: T('La tradition dit que la « tapa » était une tranche de pain ou de jambon posée sur le verre pour le « tapar » (couvrir) des mouches. À Grenade ou León, elle est souvent offerte avec la boisson.', 'Tradition says the “tapa” was a slice of bread or ham laid on the glass to “tapar” (cover) it from flies. In Granada or León it often comes free with a drink.') });
  e({ n: 'B1', c: 'vida', es: 'Hacer puente', p: 'espana',
    lit: T('Faire pont', 'To make a bridge'), sens: T('Ne pas travailler le jour entre un férié et le week-end', 'To take the day off between a holiday and the weekend'), eq: T('Faire le pont', 'To take a long weekend'),
    ex: ['El jueves es fiesta, así que hacemos puente.', 'Jeudi est férié, donc on fait le pont.', 'Thursday’s a holiday, so we’re taking Friday off too.'],
    cult: T('Le « puente de diciembre » (6 et 8 décembre) est le plus célèbre : toute l’Espagne part en vacances.', 'The “December bridge” (6th and 8th) is the most famous: the whole of Spain goes on holiday.') });
  e({ n: 'B1', c: 'vida', es: 'Ponerse las pilas',
    lit: T('Se mettre les piles', 'To put one’s batteries in'), sens: T('Se mettre au travail, se réveiller', 'To get one’s act together'), eq: T('Se bouger, s’y mettre', 'To get cracking'),
    ex: ['Si quieres aprobar, ponte las pilas.', 'Si tu veux réussir, bouge-toi.', 'If you want to pass, get cracking.'],
    cult: T('Expression moderne : comme un appareil sans piles, la personne ne fonctionne pas.', 'A modern idiom: like a gadget without batteries, the person isn’t working.') });
  e({ n: 'B1', c: 'vida', es: 'Tirar la casa por la ventana',
    lit: T('Jeter la maison par la fenêtre', 'To throw the house out of the window'), sens: T('Dépenser sans compter', 'To spare no expense'), eq: T('Jeter l’argent par les fenêtres', 'To push the boat out'),
    ex: ['Para su boda tiraron la casa por la ventana.', 'Pour leur mariage, ils n’ont pas regardé à la dépense.', 'They pushed the boat out for their wedding.'],
    cult: T('Selon l’explication la plus répandue, les gagnants de la loterie jetaient leurs vieux meubles par la fenêtre pour en acheter des neufs. La « Lotería de Navidad » du 22 décembre reste un événement national.', 'The most common story is that lottery winners threw old furniture out of the window to buy new. The Christmas Lottery on 22 December is still a national event.') });
  e({ n: 'B1', c: 'vida', es: 'Consultarlo con la almohada',
    lit: T('Le consulter avec l’oreiller', 'To consult the pillow'), sens: T('Prendre le temps d’y réfléchir', 'To sleep on it'), eq: T('La nuit porte conseil', 'To sleep on it'),
    ex: ['No te contesto ahora, lo consultaré con la almohada.', 'Je ne te réponds pas maintenant, la nuit porte conseil.', 'I won’t answer now, I’ll sleep on it.'],
    cult: T('Même idée en français, en anglais et en espagnol : on décide mieux après une nuit.', 'Same idea in French, English and Spanish: decisions are better after a night’s sleep.') });
  e({ n: 'B1', c: 'vida', es: 'Al que madruga, Dios lo ayuda',
    lit: T('Celui qui se lève tôt, Dieu l’aide', 'God helps those who get up early'), sens: T('Il faut se lever tôt pour réussir', 'Early risers get ahead'), eq: T('L’avenir appartient à ceux qui se lèvent tôt', 'The early bird catches the worm'),
    ex: ['Me levanto a las seis: al que madruga, Dios lo ayuda.', 'Je me lève à six heures : l’avenir appartient à ceux qui se lèvent tôt.', 'I get up at six: the early bird catches the worm.'],
    cult: T('Les Espagnols aiment répondre avec humour : « No por mucho madrugar amanece más temprano » (se lever tôt ne fait pas lever le jour plus vite).', 'Spaniards like to reply: “No por mucho madrugar amanece más temprano” (getting up early won’t make the sun rise sooner).') });
  e({ n: 'B1', c: 'vida', es: 'Quedarse de piedra',
    lit: T('Rester de pierre', 'To be left made of stone'), sens: T('Être stupéfait', 'To be stunned'), eq: T('Rester bouche bée', 'To be gobsmacked'),
    ex: ['Cuando vi el precio, me quedé de piedra.', 'Quand j’ai vu le prix, je suis resté bouche bée.', 'When I saw the price I was gobsmacked.'],
    cult: T('Comme une statue : la surprise paralyse.', 'Like a statue: surprise freezes you.') });
  e({ n: 'B1', c: 'vida', es: 'Dar en el clavo',
    lit: T('Frapper sur le clou', 'To hit the nail'), sens: T('Trouver la bonne réponse', 'To get it exactly right'), eq: T('Mettre dans le mille', 'To hit the nail on the head'),
    ex: ['Has dado en el clavo: ese es el problema.', 'Tu as mis dans le mille : c’est ça, le problème.', 'You’ve hit the nail on the head: that’s the problem.'],
    cult: T('Même image qu’en anglais : frapper juste.', 'Same image as in English: striking right.') });
  e({ n: 'B2', c: 'vida', es: 'Irse por las ramas',
    lit: T('S’en aller par les branches', 'To go off along the branches'), sens: T('S’éloigner du sujet', 'To digress'), eq: T('Tourner autour du pot', 'To beat about the bush'),
    ex: ['No te vayas por las ramas y dime qué pasó.', 'Ne tourne pas autour du pot et dis-moi ce qui s’est passé.', 'Stop beating about the bush and tell me what happened.'],
    cult: T('On monte dans l’arbre par le tronc, mais on se perd dans les branches.', 'You climb a tree by the trunk but get lost in the branches.') });
  e({ n: 'B2', c: 'vida', es: 'Poner los puntos sobre las íes',
    lit: T('Mettre les points sur les i', 'To put the dots on the i’s'), sens: T('Clarifier les choses fermement', 'To make things crystal clear'), eq: T('Mettre les points sur les i', 'To dot the i’s and cross the t’s'),
    ex: ['En la reunión puse los puntos sobre las íes.', 'À la réunion, j’ai mis les points sur les i.', 'I made things crystal clear at the meeting.'],
    cult: T('Le point sur le « i » est apparu au Moyen Âge pour distinguer cette lettre dans l’écriture manuscrite.', 'The dot on the “i” appeared in the Middle Ages to make the letter stand out in handwriting.') });
  e({ n: 'B2', c: 'vida', es: 'Tener enchufe', p: 'espana',
    lit: T('Avoir une prise électrique', 'To have a plug'), sens: T('Être pistonné', 'To have connections'), eq: T('Avoir du piston', 'To have friends in high places'),
    ex: ['Consiguió el trabajo porque tiene enchufe.', 'Il a eu le poste parce qu’il est pistonné.', 'He got the job because he has connections.'],
    cult: T('Le « enchufado » est celui qui est « branché » sur le bon réseau. Le mot est très péjoratif en Espagne.', 'An “enchufado” is someone “plugged in” to the right network. The word is very pejorative in Spain.') });
  e({ n: 'B2', c: 'vida', es: 'No hay mal que por bien no venga',
    lit: T('Il n’y a pas de mal qui ne vienne pour un bien', 'There’s no bad that doesn’t come for good'), sens: T('Un malheur peut avoir du bon', 'Every cloud has a silver lining'), eq: T('À quelque chose malheur est bon', 'Every cloud has a silver lining'),
    ex: ['Perdí el tren y conocí a mi mujer en la estación: no hay mal que por bien no venga.', 'J’ai raté le train et j’ai rencontré ma femme à la gare : à quelque chose malheur est bon.', 'I missed the train and met my wife at the station: every cloud has a silver lining.'],
    cult: T('Un proverbe qui reflète un certain optimisme populaire face aux difficultés.', 'A proverb reflecting popular optimism in hard times.') });
  e({ n: 'B2', c: 'vida', es: 'Dime con quién andas y te diré quién eres',
    lit: T('Dis-moi avec qui tu marches et je te dirai qui tu es', 'Tell me who you walk with and I’ll tell you who you are'), sens: T('On juge quelqu’un à ses fréquentations', 'You’re judged by the company you keep'), eq: T('Dis-moi qui tu fréquentes, je te dirai qui tu es', 'Birds of a feather flock together'),
    ex: ['Cuidado con esos amigos: dime con quién andas…', 'Attention à ces amis : dis-moi qui tu fréquentes…', 'Careful with those friends: birds of a feather…'],
    cult: T('Cervantès le fait dire à Sancho Panza dans le Quichotte.', 'Cervantes has Sancho Panza say it in Don Quixote.') });
  e({ n: 'C1', c: 'vida', es: 'Estar en la luna de Valencia', p: 'espana',
    lit: T('Être dans la lune de Valence', 'To be in the moon of Valencia'), sens: T('Être distrait, déconnecté', 'To be miles away'), eq: T('Être dans la lune', 'To be away with the fairies'),
    ex: ['Te estoy hablando y tú en la luna de Valencia.', 'Je te parle et toi, tu es dans la lune.', 'I’m talking to you and you’re away with the fairies.'],
    cult: T('On raconte que Valence fermait ses portes la nuit : les retardataires restaient dehors, « sous la lune de Valence ».', 'The story goes that Valencia shut its gates at night: latecomers stayed outside “under the Valencian moon”.') });

  // ================================================================ REGIONALES
  e({ n: 'A1', c: 'regional', p: 'costarica', es: '¡Pura vida!',
    lit: T('Pure vie !', 'Pure life!'), sens: T('Tout va bien ; salut ; merci : formule à tout faire', 'All good; hi; thanks: an all-purpose phrase'), eq: T('Trop bien ! Ça roule !', 'All good!'),
    ex: ['¿Cómo estás? — ¡Pura vida!', 'Comment ça va ? — Super !', 'How are you? — All good!'],
    cult: T('Devise officieuse du Costa Rica, elle résume un art de vivre tranquille, proche de la nature. Les Costariciens sont appelés « ticos ».', 'Costa Rica’s unofficial motto, it sums up a relaxed, nature-loving way of life. Costa Ricans are called “ticos”.') });
  e({ n: 'A2', c: 'regional', p: 'mexico', es: '¡Qué padre!',
    lit: T('Quel père !', 'How father!'), sens: T('Génial !', 'Cool!'), eq: T('Trop bien !', 'Awesome!'),
    ex: ['¿Te vas a Cancún? ¡Qué padre!', 'Tu pars à Cancún ? Trop bien !', 'You’re going to Cancún? Awesome!'],
    cult: T('Au Mexique, « padre » = super, mais « madre » est souvent vulgaire. « Me vale madre » signifie « je m’en fiche » (familier).', 'In Mexico “padre” means great, but “madre” is often rude. “Me vale madre” means “I don’t care” (informal).') });
  e({ n: 'A2', c: 'regional', p: 'mexico', es: 'Ahorita',
    lit: T('Petit maintenant', 'Little now'), sens: T('Tout de suite… ou plus tard, selon le ton !', 'Right now… or later, depending on tone!'), eq: T('Tout de suite / tout à l’heure', 'In a sec / later'),
    ex: ['Ahorita lo hago, mamá.', 'Je le fais tout de suite, maman.', 'I’ll do it in a sec, Mum.'],
    cult: T('Le diminutif rend le temps élastique : « ahorita » peut vouloir dire dans une minute ou dans trois heures. Pour « vraiment maintenant », on dit « ahoritita » !', 'The diminutive makes time stretchy: “ahorita” can mean in a minute or in three hours. For “right now”, say “ahoritita”!') });
  e({ n: 'A2', c: 'regional', p: 'venezuela', es: '¡Qué chévere!',
    lit: T('Que c’est chévere !', 'How chévere!'), sens: T('Génial !', 'Great!'), eq: T('Super !', 'Cool!'),
    ex: ['La fiesta estuvo chévere.', 'La fête était super.', 'The party was great.'],
    cult: T('Très courant au Venezuela, en Colombie, au Pérou et dans les Caraïbes. Le mot viendrait d’Afrique de l’Ouest, apporté par les esclaves.', 'Very common in Venezuela, Colombia, Peru and the Caribbean. The word may come from West Africa, brought by enslaved people.') });
  e({ n: 'A2', c: 'regional', p: 'argentina', es: 'Ser buena onda',
    lit: T('Être bonne onde', 'To be good wave'), sens: T('Être sympa', 'To be nice, cool'), eq: T('Être sympa', 'To be a good sort'),
    ex: ['Tu primo es re buena onda.', 'Ton cousin est super sympa.', 'Your cousin is really nice.'],
    cult: T('« Onda » s’emploie au Mexique comme en Argentine : « ¿Qué onda? » (quoi de neuf ?). En Argentine, « re » renforce : « re lindo », « re bien ».', '“Onda” is used in Mexico and Argentina: “¿Qué onda?” (what’s up?). In Argentina “re” intensifies: “re lindo”, “re bien”.') });
  e({ n: 'B1', c: 'regional', p: 'mexico', es: '¡No manches!',
    lit: T('Ne tache pas !', 'Don’t stain!'), sens: T('Pas possible ! Arrête !', 'No way!'), eq: T('Sans blague !', 'No way!'),
    ex: ['¿Ganaste la lotería? ¡No manches!', 'Tu as gagné au loto ? Sans blague !', 'You won the lottery? No way!'],
    cult: T('Version polie d’une exclamation plus grossière. Très utilisée par les jeunes Mexicains.', 'A polite version of a ruder exclamation. Very common among young Mexicans.') });
  e({ n: 'B1', c: 'regional', p: 'chile', es: '¡Al tiro!',
    lit: T('Au tir !', 'At the shot!'), sens: T('Tout de suite', 'Right away'), eq: T('Illico', 'Straight away'),
    ex: ['Te llamo al tiro.', 'Je t’appelle tout de suite.', 'I’ll call you right away.'],
    cult: T('L’espagnol du Chili est réputé rapide et plein de mots locaux : « cachai » (tu piges ?), « pololo » (petit ami), « fome » (ennuyeux).', 'Chilean Spanish is known for speed and local words: “cachai” (get it?), “pololo” (boyfriend), “fome” (boring).') });
  e({ n: 'B1', c: 'regional', p: 'mexico', es: 'Estar crudo',
    lit: T('Être cru', 'To be raw'), sens: T('Avoir la gueule de bois', 'To be hungover'), eq: T('Avoir la gueule de bois', 'To be hungover'),
    ex: ['No grites, que estoy crudo.', 'Ne crie pas, j’ai la gueule de bois.', 'Don’t shout, I’m hungover.'],
    cult: T('Le remède mexicain : des « chilaquiles » ou un bouillon épicé. En Espagne, on dit « tener resaca » ; en Colombie, « tener guayabo ».', 'The Mexican cure: “chilaquiles” or spicy broth. In Spain it’s “tener resaca”; in Colombia, “tener guayabo”.') });
  e({ n: 'B2', c: 'regional', p: 'colombia', es: 'No dar papaya',
    lit: T('Ne pas donner de papaye', 'To not give papaya'), sens: T('Ne pas s’exposer, ne pas tenter les voleurs', 'To not make yourself an easy target'), eq: T('Ne pas tendre le bâton pour se faire battre', 'Don’t make yourself an easy target'),
    ex: ['Guarda el celular en el bolsillo, no des papaya.', 'Range ton portable dans ta poche, ne tente pas le diable.', 'Put your phone in your pocket, don’t make yourself a target.'],
    cult: T('Règle d’or de la culture urbaine colombienne : la papaye, fruit facile à cueillir, symbolise l’occasion offerte. Se dit aussi pour éviter le ridicule.', 'A golden rule of Colombian city life: papaya, an easy fruit to pick, stands for an opportunity handed over. Also used about avoiding ridicule.') });
  e({ n: 'B2', c: 'regional', p: 'argentina', es: 'Hacer una vaca',
    lit: T('Faire une vache', 'To make a cow'), sens: T('Faire une cagnotte entre amis', 'To pool money'), eq: T('Faire une cagnotte', 'To have a whip-round'),
    ex: ['Hagamos una vaca para el regalo de Sofi.', 'Faisons une cagnotte pour le cadeau de Sofi.', 'Let’s have a whip-round for Sofi’s present.'],
    cult: T('En Argentine, au Chili ou en Colombie, c’est une cagnotte. Attention : au Pérou, « hacer la vaca » veut dire sécher les cours !', 'In Argentina, Chile or Colombia it’s a whip-round. Careful: in Peru, “hacer la vaca” means skipping school!') });
  e({ n: 'B2', c: 'regional', p: 'argentina', es: 'Ser un chanta',
    lit: T('Être un « chanta »', 'To be a “chanta”'), sens: T('Être un baratineur, peu fiable', 'To be a con man, unreliable'), eq: T('Être un baratineur', 'To be a smooth talker'),
    ex: ['No le prestes plata, es un chanta.', 'Ne lui prête pas d’argent, c’est un baratineur.', 'Don’t lend him money, he’s a con man.'],
    cult: T('Mot du « lunfardo », l’argot de Buenos Aires né dans les ports au XIXᵉ siècle, plein d’emprunts à l’italien (« laburo » = travail, « mina » = fille).', 'A word from “lunfardo”, Buenos Aires slang born in the ports in the 19th century, full of Italian borrowings (“laburo” = work, “mina” = girl).') });

  // ================================================================ VERBES À PRÉPOSITION, PRONOMINAUX…
  // --- Le pronom change le sens
  v({ n: 'A2', c: 'pronominal', es: 'irse', sens: T('S’en aller, partir (≠ ir : aller)', 'To leave, go away (≠ ir: to go)'), ex: ['Me voy, ¡hasta mañana!', 'Je m’en vais, à demain !', 'I’m off, see you tomorrow!'], note: T('« Voy al cine » = je vais au cinéma ; « me voy » = je pars.', '“Voy al cine” = I’m going to the cinema; “me voy” = I’m leaving.') });
  v({ n: 'A2', c: 'pronominal', es: 'quedarse', sens: T('Rester (≠ quedar : avoir rendez-vous, rester en quantité)', 'To stay (≠ quedar: to meet up, to be left)'), ex: ['Hoy me quedo en casa.', 'Aujourd’hui je reste à la maison.', 'I’m staying in today.'], note: T('« ¿Queda pan? » = il reste du pain ? ; « me quedo » = je reste.', '“¿Queda pan?” = is there any bread left?; “me quedo” = I’m staying.') });
  v({ n: 'A2', c: 'pronominal', es: 'dormirse', sens: T('S’endormir (≠ dormir)', 'To fall asleep (≠ dormir: to sleep)'), ex: ['Me dormí viendo la película.', 'Je me suis endormi devant le film.', 'I fell asleep watching the film.'], note: T('Aussi : « se me durmió la pierna » (j’ai la jambe engourdie).', 'Also: “se me durmió la pierna” (my leg went to sleep).') });
  v({ n: 'A2', c: 'pronominal', es: 'llevarse bien / mal con', sens: T('S’entendre bien / mal avec', 'To get on well / badly with'), ex: ['Me llevo muy bien con mi suegra.', 'Je m’entends très bien avec ma belle-mère.', 'I get on really well with my mother-in-law.'], note: T('Sans « se », « llevar » = porter, emmener.', 'Without “se”, “llevar” = to carry, to take.') });
  v({ n: 'B1', c: 'pronominal', es: 'acordarse de', sens: T('Se souvenir de', 'To remember'), ex: ['¿Te acuerdas de mí?', 'Tu te souviens de moi ?', 'Do you remember me?'], note: T('N’oublie pas le « de » : « me acuerdo de ti ».', 'Don’t forget “de”: “me acuerdo de ti”.') });
  v({ n: 'B1', c: 'pronominal', es: 'darse cuenta de', sens: T('Se rendre compte de', 'To realise'), ex: ['No me di cuenta de la hora.', 'Je ne me suis pas rendu compte de l’heure.', 'I didn’t realise the time.'], note: T('Faux ami : « realizar » = réaliser un projet, pas « se rendre compte ».', 'False friend: “realizar” = to carry out, not “to realise”.') });
  v({ n: 'B1', c: 'pronominal', es: 'fijarse en', sens: T('Remarquer, faire attention à', 'To notice, pay attention to'), ex: ['¿Te has fijado en su vestido?', 'Tu as remarqué sa robe ?', 'Did you notice her dress?'], note: T('« ¡Fíjate! » = imagine-toi ! regarde !', '“¡Fíjate!” = imagine! look!') });
  v({ n: 'B1', c: 'pronominal', es: 'enterarse de', sens: T('Apprendre (une nouvelle), être au courant', 'To find out about'), ex: ['Me enteré de la noticia por la radio.', 'J’ai appris la nouvelle à la radio.', 'I found out about the news on the radio.'], note: T('« No me entero » (familier) = je ne comprends rien.', '“No me entero” (informal) = I don’t get it.') });
  v({ n: 'B1', c: 'pronominal', es: 'ponerse + adjectif', sens: T('Devenir (changement passager d’humeur ou d’état)', 'To become (temporary change)'), ex: ['Se puso nerviosa antes del examen.', 'Elle est devenue nerveuse avant l’examen.', 'She got nervous before the exam.'], note: T('Pour un changement durable : « volverse » (se volvió loco), « hacerse » (se hizo rico).', 'For a lasting change: “volverse” (se volvió loco), “hacerse” (se hizo rico).') });
  v({ n: 'B1', c: 'pronominal', es: 'quejarse de', sens: T('Se plaindre de', 'To complain about'), ex: ['Siempre se queja del tiempo.', 'Il se plaint toujours du temps.', 'He’s always complaining about the weather.'], note: T('Le nom : « la queja » (la plainte).', 'The noun: “la queja” (complaint).') });
  v({ n: 'B1', c: 'pronominal', es: 'despedirse de', sens: T('Dire au revoir à', 'To say goodbye to'), ex: ['Se fue sin despedirse de nadie.', 'Il est parti sans dire au revoir à personne.', 'He left without saying goodbye to anyone.'], note: T('Sans « se », « despedir » = licencier.', 'Without “se”, “despedir” = to fire.') });
  v({ n: 'B1', c: 'pronominal', es: 'parecerse a', sens: T('Ressembler à', 'To look like'), ex: ['Te pareces mucho a tu padre.', 'Tu ressembles beaucoup à ton père.', 'You look a lot like your father.'], note: T('« Parecer » sans « se » = sembler : « parece fácil ».', '“Parecer” without “se” = to seem: “parece fácil”.') });
  v({ n: 'B2', c: 'pronominal', es: 'atreverse a', sens: T('Oser', 'To dare'), ex: ['No me atrevo a decírselo.', 'Je n’ose pas le lui dire.', 'I don’t dare tell him.'], note: T('Toujours avec « a » + infinitif.', 'Always with “a” + infinitive.') });
  v({ n: 'B2', c: 'pronominal', es: 'arrepentirse de', sens: T('Regretter, se repentir de', 'To regret'), ex: ['No me arrepiento de nada.', 'Je ne regrette rien.', 'I regret nothing.'], note: T('Plus fort que « sentir » (« lo siento » = je suis désolé).', 'Stronger than “sentir” (“lo siento” = I’m sorry).') });
  v({ n: 'B2', c: 'pronominal', es: 'pasarse', sens: T('Exagérer, dépasser les bornes', 'To go too far'), ex: ['Te has pasado con la sal.', 'Tu as eu la main lourde sur le sel.', 'You overdid the salt.'], note: T('« ¡Te pasaste! » = tu as exagéré ! ; « pasarse por » = passer chez.', '“¡Te pasaste!” = you went too far!; “pasarse por” = to drop by.') });
  v({ n: 'B2', c: 'pronominal', es: 'apuntarse a', sens: T('S’inscrire à, être partant pour', 'To sign up for, to be up for'), ex: ['¿Vamos al cine? — ¡Me apunto!', 'On va au cinéma ? — Je suis partant !', 'Cinema? — Count me in!'], note: T('Très courant à l’oral : « ¿Te apuntas? » = tu viens ?', 'Very common in speech: “¿Te apuntas?” = are you in?') });

  // --- Verbe + préposition
  v({ n: 'A2', c: 'preposicion', es: 'quedar con', sens: T('Avoir rendez-vous avec, retrouver', 'To meet up with'), ex: ['He quedado con Ana a las ocho.', 'J’ai rendez-vous avec Ana à huit heures.', 'I’m meeting Ana at eight.'], note: T('« Quedar en » = se mettre d’accord sur : « quedamos en vernos el lunes ».', '“Quedar en” = to agree on: “quedamos en vernos el lunes”.') });
  v({ n: 'A2', c: 'preposicion', es: 'pensar en', sens: T('Penser à', 'To think about'), ex: ['Pienso mucho en ti.', 'Je pense beaucoup à toi.', 'I think about you a lot.'], note: T('« Pensar de » = avoir une opinion : « ¿qué piensas de él? ».', '“Pensar de” = to have an opinion: “¿qué piensas de él?”.') });
  v({ n: 'A2', c: 'preposicion', es: 'soñar con', sens: T('Rêver de', 'To dream of'), ex: ['Sueño con viajar a Patagonia.', 'Je rêve de voyager en Patagonie.', 'I dream of travelling to Patagonia.'], note: T('Piège : « con », pas « de ».', 'Trap: “con”, not “de”.') });
  v({ n: 'A2', c: 'preposicion', es: 'echar de menos', sens: T('Regretter l’absence de, manquer', 'To miss (someone)'), ex: ['Echo de menos a mi familia.', 'Ma famille me manque.', 'I miss my family.'], note: T('En Amérique latine on dit plutôt « extrañar » : « te extraño ».', 'In Latin America people prefer “extrañar”: “te extraño”.') });
  v({ n: 'A2', c: 'preposicion', es: 'tener ganas de', sens: T('Avoir envie de', 'To feel like'), ex: ['Tengo ganas de verte.', 'J’ai envie de te voir.', 'I can’t wait to see you.'], note: T('« ¡Qué ganas! » = j’ai trop hâte !', '“¡Qué ganas!” = I can’t wait!') });
  v({ n: 'A2', c: 'preposicion', es: 'caer bien / mal', sens: T('Plaire / déplaire (une personne)', 'To like / dislike (someone)'), ex: ['Tu novio me cae muy bien.', 'Ton copain me plaît bien (je le trouve sympa).', 'I really like your boyfriend.'], note: T('Construction comme « gustar » : « me cae bien » = je le trouve sympa.', 'Works like “gustar”: “me cae bien” = I like him.') });
  v({ n: 'B1', c: 'preposicion', es: 'contar con', sens: T('Compter sur', 'To count on'), ex: ['Puedes contar conmigo.', 'Tu peux compter sur moi.', 'You can count on me.'], note: T('Piège : « con », pas « sobre ».', 'Trap: “con”, not “sobre”.') });
  v({ n: 'B1', c: 'preposicion', es: 'depender de', sens: T('Dépendre de', 'To depend on'), ex: ['Depende del tiempo.', 'Ça dépend du temps.', 'It depends on the weather.'], note: T('« Depende » tout seul = ça dépend.', '“Depende” on its own = it depends.') });
  v({ n: 'B1', c: 'preposicion', es: 'tardar en', sens: T('Mettre du temps à', 'To take (time) to'), ex: ['¿Cuánto tardas en llegar?', 'Combien de temps tu mets pour arriver ?', 'How long does it take you to get here?'], note: T('« No tardes » = ne traîne pas.', '“No tardes” = don’t be long.') });
  v({ n: 'B1', c: 'preposicion', es: 'tratar de', sens: T('Essayer de ; parler de (un livre, un film)', 'To try to; to be about'), ex: ['Trata de llegar puntual. / ¿De qué trata la película?', 'Essaie d’arriver à l’heure. / De quoi parle le film ?', 'Try to be on time. / What’s the film about?'], note: T('« Se trata de » = il s’agit de.', '“Se trata de” = it’s about.') });
  v({ n: 'B1', c: 'preposicion', es: 'dar igual', sens: T('Être égal, ne pas importer', 'To not mind, not matter'), ex: ['Me da igual ir al cine o al teatro.', 'Ça m’est égal d’aller au cinéma ou au théâtre.', 'I don’t mind whether we go to the cinema or the theatre.'], note: T('Synonyme familier : « me da lo mismo ».', 'Informal synonym: “me da lo mismo”.') });
  v({ n: 'B1', c: 'preposicion', es: 'hacer falta', sens: T('Être nécessaire, manquer', 'To be needed'), ex: ['Me hace falta un descanso.', 'J’ai besoin d’une pause.', 'I need a break.'], note: T('« No hace falta » = ce n’est pas la peine.', '“No hace falta” = there’s no need.') });
  v({ n: 'B2', c: 'preposicion', es: 'dar con', sens: T('Trouver (après avoir cherché)', 'To come across, find'), ex: ['Por fin di con la solución.', 'J’ai enfin trouvé la solution.', 'I finally found the solution.'], note: T('Aussi : « dar con alguien » = tomber sur quelqu’un.', 'Also: “dar con alguien” = to run into someone.') });
  v({ n: 'B2', c: 'preposicion', es: 'acabar con', sens: T('En finir avec, détruire', 'To put an end to'), ex: ['Hay que acabar con la corrupción.', 'Il faut en finir avec la corruption.', 'We must put an end to corruption.'], note: T('« Acabar de » = venir de (voir périphrases).', '“Acabar de” = to have just (see periphrases).') });
  v({ n: 'B2', c: 'preposicion', es: 'salir con', sens: T('Sortir avec (en couple)', 'To go out with'), ex: ['Sale con un chico de Bilbao.', 'Elle sort avec un garçon de Bilbao.', 'She’s going out with a guy from Bilbao.'], note: T('« Salir de » = sortir d’un lieu.', '“Salir de” = to leave a place.') });
  v({ n: 'B2', c: 'preposicion', es: 'confiar en', sens: T('Faire confiance à', 'To trust'), ex: ['Confío plenamente en ti.', 'Je te fais entièrement confiance.', 'I trust you completely.'], note: T('Piège : « en », pas « a ».', 'Trap: “en”, not “a”.') });

  // --- Périphrases verbales
  v({ n: 'A2', c: 'perifrasis', es: 'acabar de + infinitif', sens: T('Venir de', 'To have just'), ex: ['Acabo de llegar.', 'Je viens d’arriver.', 'I’ve just arrived.'], note: T('Piège pour francophones : ne pas traduire par « venir de ».', 'Trap for French speakers: don’t translate as “venir de”.') });
  v({ n: 'A2', c: 'perifrasis', es: 'volver a + infinitif', sens: T('Refaire, faire de nouveau', 'To do again'), ex: ['Vuelve a llamarme mañana.', 'Rappelle-moi demain.', 'Call me again tomorrow.'], note: T('Remplace le préfixe « re- » du français.', 'Replaces the French “re-” prefix.') });
  v({ n: 'A2', c: 'perifrasis', es: 'dejar de + infinitif', sens: T('Arrêter de', 'To stop doing'), ex: ['He dejado de fumar.', 'J’ai arrêté de fumer.', 'I’ve stopped smoking.'], note: T('« No dejes de visitar el museo » = ne manque pas de visiter le musée.', '“No dejes de visitar el museo” = don’t miss the museum.') });
  v({ n: 'B1', c: 'perifrasis', es: 'ponerse a + infinitif', sens: T('Se mettre à', 'To start doing'), ex: ['Se puso a llover.', 'Il s’est mis à pleuvoir.', 'It started raining.'], note: T('Plus soudain que « empezar a ».', 'More sudden than “empezar a”.') });
  v({ n: 'B1', c: 'perifrasis', es: 'echarse a + infinitif', sens: T('Se mettre brusquement à (rire, pleurer, courir)', 'To burst out (laughing, crying)'), ex: ['Se echó a reír.', 'Il a éclaté de rire.', 'He burst out laughing.'], note: T('Surtout avec reír, llorar, correr, temblar.', 'Mostly with reír, llorar, correr, temblar.') });
  v({ n: 'B1', c: 'perifrasis', es: 'llevar + durée + gérondif', sens: T('Faire quelque chose depuis…', 'To have been doing for…'), ex: ['Llevo tres años estudiando español.', 'J’étudie l’espagnol depuis trois ans.', 'I’ve been studying Spanish for three years.'], note: T('Plus naturel que « hace tres años que estudio ».', 'More natural than “hace tres años que estudio”.') });
  v({ n: 'B1', c: 'perifrasis', es: 'seguir + gérondif', sens: T('Continuer à, toujours…', 'To still be doing'), ex: ['Sigue lloviendo.', 'Il pleut toujours.', 'It’s still raining.'], note: T('Négatif : « seguir sin » + infinitif (sigo sin entender).', 'Negative: “seguir sin” + infinitive (sigo sin entender).') });
  v({ n: 'B1', c: 'perifrasis', es: 'estar a punto de + infinitif', sens: T('Être sur le point de', 'To be about to'), ex: ['El tren está a punto de salir.', 'Le train est sur le point de partir.', 'The train is about to leave.'], note: T('« Estuve a punto de caerme » = j’ai failli tomber.', '“Estuve a punto de caerme” = I nearly fell.') });

  // --- Locutions verbales (les vrais « phrasal verbs »)
  v({ n: 'B2', c: 'locucion', es: 'sacar adelante', sens: T('Mener à bien, faire vivre (un projet, une famille)', 'To keep going, to see through'), ex: ['Sacó adelante a sus tres hijos sola.', 'Elle a élevé seule ses trois enfants.', 'She brought up her three kids on her own.'], note: T('« Salir adelante » = s’en sortir.', '“Salir adelante” = to pull through.') });
  v({ n: 'B2', c: 'locucion', es: 'llevar a cabo', sens: T('Réaliser, mener à terme', 'To carry out'), ex: ['Llevaron a cabo una investigación.', 'Ils ont mené une enquête.', 'They carried out an investigation.'], note: T('Registre plutôt formel, très fréquent dans la presse.', 'Fairly formal, very common in the press.') });
  v({ n: 'B2', c: 'locucion', es: 'venirse abajo', sens: T('S’effondrer (bâtiment, moral)', 'To collapse, fall apart'), ex: ['Al oír la noticia, se vino abajo.', 'En apprenant la nouvelle, il s’est effondré.', 'When he heard the news, he broke down.'], note: T('« Echar abajo » = démolir.', '“Echar abajo” = to knock down.') });
  v({ n: 'B2', c: 'locucion', es: 'echar a perder', sens: T('Gâcher, abîmer', 'To spoil, ruin'), ex: ['La lluvia echó a perder la fiesta.', 'La pluie a gâché la fête.', 'The rain spoilt the party.'], note: T('Pour la nourriture : « se echó a perder » = elle s’est abîmée.', 'For food: “se echó a perder” = it went off.') });
  v({ n: 'B2', c: 'locucion', es: 'dar marcha atrás', sens: T('Faire marche arrière, revenir sur sa décision', 'To back down'), ex: ['El gobierno dio marcha atrás.', 'Le gouvernement a fait marche arrière.', 'The government backed down.'], note: T('Sens propre : en voiture.', 'Literal meaning: reversing a car.') });
  v({ n: 'C1', c: 'locucion', es: 'salirse con la suya', sens: T('Arriver à ses fins', 'To get one’s own way'), ex: ['Siempre se sale con la suya.', 'Il arrive toujours à ses fins.', 'He always gets his own way.'], note: T('« La suya » = sa volonté à lui.', '“La suya” = his own will.') });
  v({ n: 'C1', c: 'locucion', es: 'dar largas', sens: T('Faire traîner, répondre évasivement', 'To stall, put off'), ex: ['Le pido el dinero y me da largas.', 'Je lui demande l’argent et il fait traîner.', 'I ask for the money and he keeps stalling.'], note: T('Très fréquent dans la vie professionnelle.', 'Very common at work.') });
  v({ n: 'C1', c: 'locucion', es: 'hacer la vista gorda', sens: T('Fermer les yeux sur quelque chose', 'To turn a blind eye'), ex: ['El profesor hizo la vista gorda.', 'Le professeur a fermé les yeux.', 'The teacher turned a blind eye.'], note: T('Littéralement : « faire la vue grosse ».', 'Literally: “to make the sight fat”.') });
  v({ n: 'C1', c: 'locucion', es: 'echar en cara', sens: T('Reprocher', 'To throw something in someone’s face'), ex: ['Siempre me echa en cara mis errores.', 'Il me reproche toujours mes erreurs.', 'He always throws my mistakes in my face.'], note: T('On reproche « algo a alguien » : « me echó en cara que llegara tarde ».', 'You reproach “algo a alguien”: “me echó en cara que llegara tarde”.') });

  window.EXPRESIONES = EXP;
  window.VERBOS_PREP = VER;
})();
