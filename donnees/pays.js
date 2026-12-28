// =====================================================================
//  Les pays où l'espagnol est langue officielle (et Porto Rico).
//  voix : code de langue pour la synthèse vocale (accent du pays si dispo).
//  ex   : expressions locales [espagnol, français, english]
// =====================================================================
(function () {
  const T = (fr, en) => ({ fr, en });
  const P = [];
  const pays = (o) => { o.expressions = o.ex.map(([es, fr, en]) => ({ es, fr, en })); delete o.ex; P.push(o); };

  pays({ id: 'espana', drapeau: '🇪🇸', es: 'España', nom: T('Espagne', 'Spain'), region: 'europa', capitale: 'Madrid', pop: '≈ 48 M', monnaie: 'euro', voix: 'es-ES',
    plat: T('Paella valencienne, tortilla de patatas, gazpacho', 'Valencian paella, Spanish omelette, gazpacho'),
    dato: T('On y parle aussi catalan, galicien et basque (euskera), langues co-officielles dans leurs régions. Le basque n’est apparenté à aucune autre langue connue.', 'Catalan, Galician and Basque (Euskera) are co-official in their regions. Basque is unrelated to any other known language.'),
    rasgos: T('Distinction z/c et s (« gracias » = gra-thias) au centre et au nord, vosotros pour le pluriel familier, j très raclé, emploi fréquent du passé composé.', 'z/c vs s distinction (“gracias” = gra-thias) in the centre and north, vosotros for informal plural, harsh j, frequent use of the present perfect.'),
    lieux: ['Alhambra (Granada)', 'Sagrada Familia (Barcelona)', 'Camino de Santiago', 'Museo del Prado (Madrid)', 'Mezquita de Córdoba'],
    ex: [['¡Qué guay!', 'Trop bien !', 'How cool!'], ['Vale', 'D’accord', 'OK'], ['Me mola', 'Ça me plaît', 'I like it'], ['Estar en el quinto pino', 'Être au bout du monde', 'To be in the middle of nowhere']] });

  pays({ id: 'mexico', drapeau: '🇲🇽', es: 'México', nom: T('Mexique', 'Mexico'), region: 'norte', capitale: 'Ciudad de México', pop: '≈ 130 M', monnaie: 'peso mexicano', voix: 'es-MX',
    plat: T('Mole poblano, tacos al pastor, chiles en nogada', 'Mole poblano, tacos al pastor, chiles en nogada'),
    dato: T('Premier pays hispanophone du monde. L’État reconnaît 68 langues autochtones ; du nahuatl viennent « chocolate », « tomate » et « aguacate ».', 'The world’s largest Spanish-speaking country. The state recognises 68 Indigenous languages; Nahuatl gave us “chocolate”, “tomato” and “avocado”.'),
    rasgos: T('Seseo, consonnes bien prononcées, diminutifs partout (ahorita, cafecito), « ¿Mande? » pour faire répéter poliment.', 'Seseo, clearly pronounced consonants, diminutives everywhere (ahorita, cafecito), “¿Mande?” to politely ask someone to repeat.'),
    lieux: ['Teotihuacán', 'Chichén Itzá', 'Oaxaca', 'Barrancas del Cobre', 'Coyoacán'],
    ex: [['¿Qué onda?', 'Quoi de neuf ?', 'What’s up?'], ['¡Qué padre!', 'Génial !', 'Awesome!'], ['Ahorita', 'Tout de suite… ou plus tard', 'Right now… or later'], ['¡No manches!', 'Sans blague !', 'No way!']] });

  pays({ id: 'guatemala', drapeau: '🇬🇹', es: 'Guatemala', nom: T('Guatemala', 'Guatemala'), region: 'centro', capitale: 'Ciudad de Guatemala', pop: '≈ 18 M', monnaie: 'quetzal', voix: 'es-GT',
    plat: T('Pepián (ragoût épicé), tamales, kak’ik', 'Pepián (spicy stew), tamales, kak’ik'),
    dato: T('Cœur du monde maya : on y parle une vingtaine de langues mayas. La monnaie porte le nom du quetzal, oiseau sacré.', 'Heart of the Maya world: around twenty Mayan languages are spoken. The currency is named after the sacred quetzal bird.'),
    rasgos: T('Voseo entre amis, r assibilé, nombreux mots d’origine maya.', 'Voseo among friends, sibilant r, many words of Mayan origin.'),
    lieux: ['Tikal', 'Lago de Atitlán', 'Antigua Guatemala', 'Chichicastenango'],
    ex: [['¡Qué chilero!', 'Trop bien !', 'How cool!'], ['Chapín', 'Guatémaltèque (familier)', 'Guatemalan (informal)'], ['Patojo', 'Gamin', 'Kid']] });

  pays({ id: 'honduras', drapeau: '🇭🇳', es: 'Honduras', nom: T('Honduras', 'Honduras'), region: 'centro', capitale: 'Tegucigalpa', pop: '≈ 10 M', monnaie: 'lempira', voix: 'es-HN',
    plat: T('Baleada (tortilla de farine, haricots, crème)', 'Baleada (flour tortilla, beans, cream)'),
    dato: T('Le site maya de Copán est célèbre pour ses stèles sculptées. Les Honduriens se surnomment « catrachos ».', 'The Maya site of Copán is famous for its carved stelae. Hondurans call themselves “catrachos”.'),
    rasgos: T('Voseo fréquent, s aspiré sur la côte caraïbe.', 'Frequent voseo, aspirated s on the Caribbean coast.'),
    lieux: ['Copán Ruinas', 'Islas de la Bahía (Roatán)', 'Lago de Yojoa'],
    ex: [['Catracho', 'Hondurien (familier)', 'Honduran (informal)'], ['¡Qué macizo!', 'Génial !', 'Great!'], ['Cipote', 'Enfant', 'Kid']] });

  pays({ id: 'salvador', drapeau: '🇸🇻', es: 'El Salvador', nom: T('Salvador', 'El Salvador'), region: 'centro', capitale: 'San Salvador', pop: '≈ 6,3 M', monnaie: 'dólar estadounidense', voix: 'es-SV',
    plat: T('Pupusas (galettes farcies) avec curtido', 'Pupusas (stuffed corn cakes) with curtido'),
    dato: T('Le plus petit pays d’Amérique centrale continentale, surnommé « pays des volcans ». Ses plages attirent les surfeurs du monde entier.', 'The smallest country in mainland Central America, nicknamed the “land of volcanoes”. Its beaches draw surfers from around the world.'),
    rasgos: T('Voseo, s souvent aspiré, vocabulaire d’origine nahuatl (pipil).', 'Voseo, often aspirated s, Nahuatl (Pipil) vocabulary.'),
    lieux: ['Ruta de las Flores', 'Joya de Cerén', 'El Tunco', 'Volcán de Santa Ana'],
    ex: [['Guanaco', 'Salvadorien (familier)', 'Salvadoran (informal)'], ['¡Qué chivo!', 'Trop bien !', 'Cool!'], ['Bicho', 'Enfant', 'Kid']] });

  pays({ id: 'nicaragua', drapeau: '🇳🇮', es: 'Nicaragua', nom: T('Nicaragua', 'Nicaragua'), region: 'centro', capitale: 'Managua', pop: '≈ 7 M', monnaie: 'córdoba', voix: 'es-NI',
    plat: T('Gallo pinto (riz et haricots), vigorón', 'Gallo pinto (rice and beans), vigorón'),
    dato: T('Le plus grand pays d’Amérique centrale. Son grand lac abrite des requins d’eau douce, et le poète Rubén Darío y a lancé le modernisme littéraire.', 'Central America’s largest country. Its great lake is home to freshwater sharks, and poet Rubén Darío launched literary modernism there.'),
    rasgos: T('Voseo généralisé, s aspiré, créoles anglais sur la côte caraïbe.', 'Widespread voseo, aspirated s, English creoles on the Caribbean coast.'),
    lieux: ['Granada', 'Isla de Ometepe', 'León', 'Corn Islands'],
    ex: [['Nica', 'Nicaraguayen', 'Nicaraguan'], ['¡Tuani!', 'Cool !', 'Cool!'], ['Chunche', 'Truc, machin', 'Thingy']] });

  pays({ id: 'costarica', drapeau: '🇨🇷', es: 'Costa Rica', nom: T('Costa Rica', 'Costa Rica'), region: 'centro', capitale: 'San José', pop: '≈ 5,2 M', monnaie: 'colón', voix: 'es-CR',
    plat: T('Casado (riz, haricots, plantain, viande), gallo pinto', 'Casado (rice, beans, plantain, meat), gallo pinto'),
    dato: T('Pays sans armée depuis 1948, avec environ 5 % de la biodiversité mondiale et une électricité presque entièrement renouvelable.', 'No army since 1948, about 5% of global biodiversity and almost entirely renewable electricity.'),
    rasgos: T('Usted même entre amis (« ustedeo »), r assibilé, « mae » à chaque phrase.', 'Usted even among friends (“ustedeo”), sibilant r, “mae” in every sentence.'),
    lieux: ['Volcán Arenal', 'Monteverde', 'Parque Nacional Manuel Antonio', 'Tortuguero'],
    ex: [['¡Pura vida!', 'Super ! / Salut ! / Merci ! (tout-terrain)', 'Great! / Hi! / Thanks! (all-purpose)'], ['Mae', 'Mec, pote', 'Dude'], ['Tuanis', 'Cool', 'Cool'], ['Brete', 'Boulot', 'Job']] });

  pays({ id: 'panama', drapeau: '🇵🇦', es: 'Panamá', nom: T('Panama', 'Panama'), region: 'centro', capitale: 'Ciudad de Panamá', pop: '≈ 4,5 M', monnaie: 'balboa (y dólar)', voix: 'es-PA',
    plat: T('Sancocho (soupe de poulet), patacones', 'Sancocho (chicken soup), patacones'),
    dato: T('Le canal relie l’Atlantique et le Pacifique depuis 1914. C’est l’un des rares endroits où l’on peut voir le soleil se lever sur le Pacifique.', 'The canal has linked the Atlantic and Pacific since 1914. It’s one of the few places where you can watch the sun rise over the Pacific.'),
    rasgos: T('s aspiré, « ch » adouci, argot avec des syllabes inversées (« xopá » = « pasó »).', 'Aspirated s, softened “ch”, slang with reversed syllables (“xopá” = “pasó”).'),
    lieux: ['Canal de Panamá', 'Casco Viejo', 'San Blas (Guna Yala)', 'Bocas del Toro'],
    ex: [['¿Qué xopá?', 'Quoi de neuf ?', 'What’s up?'], ['¡Chuleta!', 'Purée ! (surprise)', 'Wow! / Dang!'], ['Pelao', 'Gamin', 'Kid']] });

  pays({ id: 'cuba', drapeau: '🇨🇺', es: 'Cuba', nom: T('Cuba', 'Cuba'), region: 'caribe', capitale: 'La Habana', pop: '≈ 10 M', monnaie: 'peso cubano', voix: 'es-CU',
    plat: T('Ropa vieja, moros y cristianos, yuca con mojo', 'Ropa vieja, moros y cristianos, yuca con mojo'),
    dato: T('La plus grande île des Caraïbes, berceau du son, du mambo et du cha-cha-cha.', 'The largest Caribbean island, birthplace of son, mambo and cha-cha-cha.'),
    rasgos: T('s final aspiré ou avalé, l et r parfois confondus, débit rapide.', 'Final s aspirated or dropped, l and r sometimes merged, fast pace.'),
    lieux: ['La Habana Vieja', 'Trinidad', 'Valle de Viñales', 'Santiago de Cuba'],
    ex: [['¿Qué bolá?', 'Ça va ?', 'What’s up?'], ['Asere', 'Pote', 'Buddy'], ['Guagua', 'Bus', 'Bus'], ['La jama', 'La bouffe', 'Grub']] });

  pays({ id: 'dominicana', drapeau: '🇩🇴', es: 'República Dominicana', nom: T('République dominicaine', 'Dominican Republic'), region: 'caribe', capitale: 'Santo Domingo', pop: '≈ 11 M', monnaie: 'peso dominicano', voix: 'es-DO',
    plat: T('La bandera (riz, haricots rouges, viande), mangú', 'La bandera (rice, red beans, meat), mangú'),
    dato: T('Santo Domingo est la plus ancienne ville européenne des Amériques. Le merengue et la bachata sont inscrits au patrimoine immatériel de l’UNESCO.', 'Santo Domingo is the oldest European city in the Americas. Merengue and bachata are on UNESCO’s intangible heritage list.'),
    rasgos: T('s avalé, r final parfois prononcé i dans le Cibao, débit très rapide.', 'Dropped s, final r sometimes pronounced i in the Cibao, very fast speech.'),
    lieux: ['Zona Colonial', 'Punta Cana', 'Samaná', 'Pico Duarte'],
    ex: [['¿Qué lo que?', 'Quoi de neuf ?', 'What’s up?'], ['Un chin', 'Un tout petit peu', 'A tiny bit'], ['Vaina', 'Truc, affaire', 'Thing, stuff']] });

  pays({ id: 'puertorico', drapeau: '🇵🇷', es: 'Puerto Rico', nom: T('Porto Rico', 'Puerto Rico'), region: 'caribe', capitale: 'San Juan', pop: '≈ 3,2 M', monnaie: 'dólar estadounidense', voix: 'es-PR',
    plat: T('Mofongo (purée de plantain frit à l’ail)', 'Mofongo (mashed fried plantain with garlic)'),
    dato: T('Territoire associé aux États-Unis, avec l’espagnol et l’anglais comme langues officielles. Ses baies bioluminescentes brillent la nuit.', 'A US territory with Spanish and English as official languages. Its bioluminescent bays glow at night.'),
    rasgos: T('r final souvent prononcé l (« puelta »), nombreux anglicismes.', 'Final r often pronounced l (“puelta”), many anglicisms.'),
    lieux: ['Viejo San Juan', 'El Yunque', 'Bahía bioluminiscente de Vieques'],
    ex: [['¡Wepa!', 'Youpi !', 'Woohoo!'], ['Boricua', 'Portoricain', 'Puerto Rican'], ['Janguear', 'Sortir, traîner (de « hang out »)', 'To hang out']] });

  pays({ id: 'colombia', drapeau: '🇨🇴', es: 'Colombia', nom: T('Colombie', 'Colombia'), region: 'andes', capitale: 'Bogotá', pop: '≈ 52 M', monnaie: 'peso colombiano', voix: 'es-CO',
    plat: T('Bandeja paisa, ajiaco, arepas', 'Bandeja paisa, ajiaco, arepas'),
    dato: T('Le pays qui compte le plus d’espèces d’oiseaux au monde. Patrie de Gabriel García Márquez et de Shakira.', 'The country with the most bird species in the world. Home of Gabriel García Márquez and Shakira.'),
    rasgos: T('L’espagnol de Bogotá est réputé très clair ; usted même en famille ; accent chantant à Medellín, s aspiré sur la côte.', 'Bogotá Spanish is famously clear; usted even with family; sing-song accent in Medellín, aspirated s on the coast.'),
    lieux: ['Cartagena de Indias', 'Eje Cafetero', 'Ciudad Perdida', 'Caño Cristales'],
    ex: [['¡Qué chévere!', 'Génial !', 'Awesome!'], ['Parce / parcero', 'Pote', 'Buddy'], ['Bacano', 'Super', 'Cool'], ['¿Quiubo?', 'Salut, ça va ?', 'Hey, what’s up?']] });

  pays({ id: 'venezuela', drapeau: '🇻🇪', es: 'Venezuela', nom: T('Venezuela', 'Venezuela'), region: 'andes', capitale: 'Caracas', pop: '≈ 28 M', monnaie: 'bolívar', voix: 'es-VE',
    plat: T('Arepas, pabellón criollo, hallacas à Noël', 'Arepas, pabellón criollo, hallacas at Christmas'),
    dato: T('Le Salto Ángel, haut de 979 m, est la plus haute chute d’eau du monde. Sur le lac de Maracaibo, l’éclair du Catatumbo illumine le ciel presque toutes les nuits.', 'Angel Falls, at 979 m, is the world’s highest waterfall. Over Lake Maracaibo, Catatumbo lightning lights up the sky almost every night.'),
    rasgos: T('s aspiré, d entre voyelles avalé (« cansao »), intonation mélodique.', 'Aspirated s, dropped d between vowels (“cansao”), melodic intonation.'),
    lieux: ['Salto Ángel (Canaima)', 'Los Roques', 'Mérida', 'Médanos de Coro'],
    ex: [['Chamo / chama', 'Mec / fille', 'Dude / girl'], ['Pana', 'Ami', 'Friend'], ['¡Qué fino!', 'Trop bien !', 'Sweet!']] });

  pays({ id: 'ecuador', drapeau: '🇪🇨', es: 'Ecuador', nom: T('Équateur', 'Ecuador'), region: 'andes', capitale: 'Quito', pop: '≈ 18 M', monnaie: 'dólar estadounidense', voix: 'es-EC',
    plat: T('Encebollado (soupe de poisson), locro de papa, ceviche équatorien', 'Encebollado (fish soup), locro de papa, Ecuadorian ceviche'),
    dato: T('Le « chapeau de Panama » est en réalité équatorien : il est tressé en paille toquilla, savoir-faire inscrit à l’UNESCO. Le pays doit son nom à la ligne de l’équateur.', 'The “Panama hat” is actually Ecuadorian: it’s woven from toquilla straw, a UNESCO-listed craft. The country is named after the equator.'),
    rasgos: T('Dans les Andes, rythme posé et mots quechuas (achachay, ñaño) ; sur la côte, s aspiré.', 'In the Andes, measured pace and Quechua words (achachay, ñaño); on the coast, aspirated s.'),
    lieux: ['Islas Galápagos', 'Quito colonial', 'Cotopaxi', 'Otavalo', 'Amazonía'],
    ex: [['¡Qué bacán!', 'Génial !', 'Awesome!'], ['Ñaño / ñaña', 'Frère / sœur', 'Brother / sister'], ['¡Achachay!', 'Brrr, qu’il fait froid ! (quechua)', 'Brrr, it’s cold! (Quechua)']] });

  pays({ id: 'peru', drapeau: '🇵🇪', es: 'Perú', nom: T('Pérou', 'Peru'), region: 'andes', capitale: 'Lima', pop: '≈ 34 M', monnaie: 'sol', voix: 'es-PE',
    plat: T('Ceviche, lomo saltado, ají de gallina', 'Ceviche, lomo saltado, ají de gallina'),
    dato: T('On y cultive environ 3 000 variétés de pommes de terre. Le quechua et l’aymara sont langues co-officielles.', 'About 3,000 potato varieties are grown here. Quechua and Aymara are co-official languages.'),
    rasgos: T('Espagnol de Lima clair et posé, s bien prononcé ; influence quechua dans les Andes.', 'Clear, measured Lima Spanish with a strong s; Quechua influence in the Andes.'),
    lieux: ['Machu Picchu', 'Cusco', 'Lago Titicaca', 'Líneas de Nazca', 'Arequipa'],
    ex: [['Pata', 'Pote', 'Buddy'], ['Jato', 'Maison', 'House'], ['¡Asu!', 'Waouh !', 'Wow!'], ['Chamba', 'Boulot', 'Job']] });

  pays({ id: 'bolivia', drapeau: '🇧🇴', es: 'Bolivia', nom: T('Bolivie', 'Bolivia'), region: 'andes', capitale: 'Sucre / La Paz', pop: '≈ 12 M', monnaie: 'boliviano', voix: 'es-BO',
    plat: T('Salteñas (chaussons juteux), sopa de maní', 'Salteñas (juicy pastries), peanut soup'),
    dato: T('Deux capitales : Sucre (constitutionnelle) et La Paz (siège du gouvernement). Le salar d’Uyuni est le plus grand désert de sel du monde. La Constitution reconnaît 36 langues autochtones.', 'Two capitals: Sucre (constitutional) and La Paz (seat of government). The Uyuni salt flat is the world’s largest. The Constitution recognises 36 Indigenous languages.'),
    rasgos: T('Rythme posé, s bien marqué, nombreux mots quechuas et aymaras (wawa = bébé).', 'Measured pace, strong s, many Quechua and Aymara words (wawa = baby).'),
    lieux: ['Salar de Uyuni', 'Lago Titicaca (Isla del Sol)', 'Potosí', 'Sucre', 'Teleférico de La Paz'],
    ex: [['¡Qué macana!', 'Quelle poisse !', 'What a bummer!'], ['Wawa', 'Bébé', 'Baby'], ['Chango', 'Garçon', 'Boy']] });

  pays({ id: 'chile', drapeau: '🇨🇱', es: 'Chile', nom: T('Chili', 'Chile'), region: 'cono', capitale: 'Santiago', pop: '≈ 20 M', monnaie: 'peso chileno', voix: 'es-CL',
    plat: T('Empanadas de pino, pastel de choclo, completo', 'Empanadas de pino, pastel de choclo, completo'),
    dato: T('Environ 4 300 km de long pour moins de 200 km de large en moyenne. Deux prix Nobel de littérature : Gabriela Mistral et Pablo Neruda.', 'About 4,300 km long but under 200 km wide on average. Two Nobel laureates in literature: Gabriela Mistral and Pablo Neruda.'),
    rasgos: T('Débit rapide, s aspiré, conjugaison « vos » mêlée au tú (¿cómo estái?), beaucoup d’argot (cachai, al tiro).', 'Fast speech, aspirated s, “vos” endings mixed with tú (¿cómo estái?), lots of slang (cachai, al tiro).'),
    lieux: ['Torres del Paine', 'Desierto de Atacama', 'Valparaíso', 'Isla de Pascua (Rapa Nui)'],
    ex: [['¿Cachai?', 'Tu piges ?', 'Get it?'], ['Al tiro', 'Tout de suite', 'Right away'], ['Pololo / polola', 'Petit ami / petite amie', 'Boyfriend / girlfriend'], ['¡Bacán!', 'Génial !', 'Cool!']] });

  pays({ id: 'argentina', drapeau: '🇦🇷', es: 'Argentina', nom: T('Argentine', 'Argentina'), region: 'cono', capitale: 'Buenos Aires', pop: '≈ 46 M', monnaie: 'peso argentino', voix: 'es-AR',
    plat: T('Asado, empanadas, dulce de leche, alfajores', 'Asado, empanadas, dulce de leche, alfajores'),
    dato: T('L’Aconcagua (6 961 m) est le plus haut sommet des Amériques. Le glacier Perito Moreno avance encore de plusieurs mètres par jour en certains points.', 'Aconcagua (6,961 m) is the highest peak in the Americas. The Perito Moreno glacier still advances up to a couple of metres a day in places.'),
    rasgos: T('Voseo (vos sos, vos tenés), ll/y prononcés « ch/j » (calle = « cache »), intonation italienne, lunfardo.', 'Voseo (vos sos, vos tenés), ll/y pronounced “sh/zh” (calle = “ca-she”), Italian-like intonation, lunfardo slang.'),
    lieux: ['Buenos Aires', 'Cataratas del Iguazú', 'Glaciar Perito Moreno', 'Mendoza', 'Ushuaia'],
    ex: [['Che', 'Hé ! (pour interpeller)', 'Hey! (to call someone)'], ['¡Qué copado!', 'Trop bien !', 'So cool!'], ['Laburo', 'Boulot', 'Job'], ['Bondi', 'Bus', 'Bus']] });

  pays({ id: 'uruguay', drapeau: '🇺🇾', es: 'Uruguay', nom: T('Uruguay', 'Uruguay'), region: 'cono', capitale: 'Montevideo', pop: '≈ 3,4 M', monnaie: 'peso uruguayo', voix: 'es-UY',
    plat: T('Chivito (sandwich géant), asado, mate', 'Chivito (giant sandwich), asado, mate'),
    dato: T('Organisateur et vainqueur de la première Coupe du monde de football, en 1930. Les Uruguayens sont parmi les plus grands buveurs de maté au monde.', 'Host and winner of the first football World Cup in 1930. Uruguayans are among the world’s biggest mate drinkers.'),
    rasgos: T('Voseo comme en Argentine, ll/y en « ch », « ta » pour dire d’accord.', 'Voseo as in Argentina, ll/y as “sh”, “ta” for OK.'),
    lieux: ['Colonia del Sacramento', 'Punta del Este', 'Cabo Polonio', 'Rambla de Montevideo'],
    ex: [['¡Ta!', 'D’accord !', 'OK!'], ['Bo', 'Hé, toi', 'Hey, you'], ['Gurí / gurisa', 'Gamin / gamine (du guarani)', 'Kid (from Guaraní)']] });

  pays({ id: 'paraguay', drapeau: '🇵🇾', es: 'Paraguay', nom: T('Paraguay', 'Paraguay'), region: 'cono', capitale: 'Asunción', pop: '≈ 7 M', monnaie: 'guaraní', voix: 'es-PY',
    plat: T('Sopa paraguaya (un… gâteau de maïs et fromage !), chipa', 'Sopa paraguaya (a… corn and cheese cake!), chipa'),
    dato: T('Pays bilingue : la majorité de la population parle guarani. On y boit le tereré, un maté glacé aux herbes, inscrit au patrimoine de l’UNESCO.', 'A bilingual country: most people speak Guaraní. People drink tereré, iced herbal mate, listed by UNESCO.'),
    rasgos: T('Voseo, mélange avec le guarani (jopara), r assibilé.', 'Voseo, mixing with Guaraní (jopara), sibilant r.'),
    lieux: ['Asunción', 'Misiones jesuíticas de Trinidad', 'Represa de Itaipú', 'Chaco'],
    ex: [['Mba’éichapa?', 'Comment ça va ? (guarani)', 'How are you? (Guaraní)'], ['Tereré', 'Maté froid', 'Cold mate'], ['¡Nde!', 'Ah bon ! (surprise)', 'Really! (surprise)']] });

  pays({ id: 'guinea', drapeau: '🇬🇶', es: 'Guinea Ecuatorial', nom: T('Guinée équatoriale', 'Equatorial Guinea'), region: 'africa', capitale: 'Malabo', pop: '≈ 1,7 M', monnaie: 'franco CFA', voix: 'es-ES',
    plat: T('Pepesup (soupe pimentée de poisson ou de viande)', 'Pepesup (spicy fish or meat soup)'),
    dato: T('Seul pays d’Afrique où l’espagnol est langue officielle (avec le français et le portugais). Sa capitale, Malabo, est sur l’île de Bioko.', 'The only African country where Spanish is official (with French and Portuguese). Its capital, Malabo, is on Bioko Island.'),
    rasgos: T('Espagnol proche de celui d’Espagne, avec l’influence des langues bantoues comme le fang et le bubi.', 'Spanish close to Spain’s, influenced by Bantu languages such as Fang and Bubi.'),
    lieux: ['Malabo', 'Isla de Bioko', 'Bata', 'Parque Nacional de Monte Alén'],
    ex: [['Mbolo', 'Bonjour (en fang)', 'Hello (in Fang)'], ['Akiba', 'Merci (en fang)', 'Thank you (in Fang)']] });

  window.PAYS = P;
  window.REGIONS = { europa: T('Europe', 'Europe'), norte: T('Amérique du Nord', 'North America'), centro: T('Amérique centrale', 'Central America'), caribe: T('Caraïbes', 'Caribbean'), andes: T('Andes et nord de l’Amérique du Sud', 'Andes & northern South America'), cono: T('Cône Sud', 'Southern Cone'), africa: T('Afrique', 'Africa') };
})();
