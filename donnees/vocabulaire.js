// =====================================================================
//  Vocabulaire par thèmes. Une ligne par mot : 'espagnol|français|english|emoji'
//  Pour un nom, mettre l'article (el / la) : il sert à montrer le genre.
// =====================================================================
(function () {
  const TH = [];
  const theme = (id, emoji, niveau, es, fr, en, lignes) => TH.push({
    id, emoji, niveau, es, nom: { fr, en },
    mots: lignes.trim().split('\n').map((l) => { const [e, f, n, em] = l.trim().split('|'); return { es: e, fr: f, en: n, em: em || '' }; }),
  });

  theme('saludos', '👋', 'A1', 'Saludos y cortesía', 'Salutations et politesse', 'Greetings and courtesy', `
    hola|salut, bonjour|hello|👋
    buenos días|bonjour (matin)|good morning|🌅
    buenas tardes|bon après-midi|good afternoon|🌇
    buenas noches|bonsoir, bonne nuit|good night|🌙
    adiós|au revoir|goodbye|🚪
    hasta luego|à plus tard|see you later|👋
    por favor|s’il te plaît|please|🙏
    gracias|merci|thank you|💐
    de nada|de rien|you’re welcome|😊
    perdón|pardon|sorry|😅
    lo siento|je suis désolé|I’m sorry|😔
    sí|oui|yes|✅
    no|non|no|❌
    encantado|enchanté|nice to meet you|🤝
    ¿qué tal?|ça va ?|how’s it going?|🙂
    bienvenido|bienvenue|welcome|🎉
    el señor|monsieur|Mr., sir|🎩
    la señora|madame|Mrs., madam|👒
    el amigo|l’ami|friend|🧑‍🤝‍🧑
    la cita|le rendez-vous|appointment, date|📅`);

  theme('familia', '👨‍👩‍👧', 'A1', 'La familia', 'La famille', 'Family', `
    la madre|la mère|mother|👩
    el padre|le père|father|👨
    los padres|les parents|parents|👪
    el hermano|le frère|brother|👦
    la hermana|la sœur|sister|👧
    el hijo|le fils|son|👶
    la hija|la fille|daughter|👧
    el abuelo|le grand-père|grandfather|👴
    la abuela|la grand-mère|grandmother|👵
    el tío|l’oncle|uncle|🧔
    la tía|la tante|aunt|👩‍🦰
    el primo|le cousin|cousin|🧒
    el sobrino|le neveu|nephew|👦
    el esposo|le mari|husband|🤵
    la esposa|l’épouse|wife|👰
    el novio|le petit ami, le fiancé|boyfriend|💑
    la novia|la petite amie, la fiancée|girlfriend|💑
    el nieto|le petit-fils|grandson|🧒
    el suegro|le beau-père|father-in-law|👨‍🦳
    el bebé|le bébé|baby|🍼`);

  theme('comida', '🥘', 'A1', 'La comida y la bebida', 'Nourriture et boissons', 'Food and drink', `
    el pan|le pain|bread|🍞
    el agua|l’eau|water|💧
    la leche|le lait|milk|🥛
    el queso|le fromage|cheese|🧀
    el huevo|l’œuf|egg|🥚
    la carne|la viande|meat|🥩
    el pollo|le poulet|chicken|🍗
    el pescado|le poisson (plat)|fish (food)|🐟
    el arroz|le riz|rice|🍚
    la fruta|le fruit|fruit|🍎
    la manzana|la pomme|apple|🍎
    la naranja|l’orange|orange|🍊
    el plátano|la banane|banana|🍌
    la verdura|les légumes|vegetables|🥦
    el tomate|la tomate|tomato|🍅
    la patata|la pomme de terre|potato|🥔
    el café|le café|coffee|☕
    el vino|le vin|wine|🍷
    la cerveza|la bière|beer|🍺
    el azúcar|le sucre|sugar|🍬
    la sal|le sel|salt|🧂
    el desayuno|le petit-déjeuner|breakfast|🥐
    la comida|le déjeuner, la nourriture|lunch, food|🍽️
    la cena|le dîner|dinner|🌮`);

  theme('casa', '🏠', 'A1', 'La casa', 'La maison', 'The house', `
    la casa|la maison|house|🏠
    el piso|l’appartement, l’étage|flat, floor|🏢
    la habitación|la chambre, la pièce|room|🛏️
    la cocina|la cuisine|kitchen|🍳
    el baño|la salle de bain|bathroom|🛁
    el salón|le salon|living room|🛋️
    la cama|le lit|bed|🛏️
    la mesa|la table|table|🪑
    la silla|la chaise|chair|🪑
    la puerta|la porte|door|🚪
    la ventana|la fenêtre|window|🪟
    la llave|la clé|key|🔑
    el sofá|le canapé|sofa|🛋️
    la nevera|le frigo|fridge|🧊
    el espejo|le miroir|mirror|🪞
    la lámpara|la lampe|lamp|💡
    el jardín|le jardin|garden|🌷
    la escalera|l’escalier|stairs|🪜
    el techo|le plafond, le toit|ceiling, roof|🏚️
    el vecino|le voisin|neighbour|🏘️`);

  theme('ropa', '👗', 'A1', 'La ropa', 'Les vêtements', 'Clothes', `
    la camisa|la chemise|shirt|👔
    la camiseta|le t-shirt|T-shirt|👕
    el pantalón|le pantalon|trousers|👖
    la falda|la jupe|skirt|👗
    el vestido|la robe|dress|👗
    los zapatos|les chaussures|shoes|👞
    las zapatillas|les baskets|trainers|👟
    el abrigo|le manteau|coat|🧥
    la chaqueta|la veste|jacket|🧥
    el jersey|le pull|jumper|🧶
    el sombrero|le chapeau|hat|👒
    la gorra|la casquette|cap|🧢
    la bufanda|l’écharpe|scarf|🧣
    los calcetines|les chaussettes|socks|🧦
    el bolso|le sac à main|handbag|👜
    las gafas|les lunettes|glasses|👓
    la talla|la taille|size|📏
    el probador|la cabine d’essayage|fitting room|🪞
    barato|bon marché|cheap|🏷️
    caro|cher|expensive|💸`);

  theme('cuerpo', '🩺', 'A2', 'El cuerpo y la salud', 'Corps et santé', 'Body and health', `
    la cabeza|la tête|head|🧠
    el ojo|l’œil|eye|👁️
    la nariz|le nez|nose|👃
    la boca|la bouche|mouth|👄
    el diente|la dent|tooth|🦷
    la oreja|l’oreille|ear|👂
    el brazo|le bras|arm|💪
    la mano|la main|hand|✋
    la pierna|la jambe|leg|🦵
    el pie|le pied|foot|🦶
    la espalda|le dos|back|🔙
    el estómago|l’estomac|stomach|🫃
    el corazón|le cœur|heart|❤️
    el médico|le médecin|doctor|🧑‍⚕️
    la farmacia|la pharmacie|pharmacy|💊
    la fiebre|la fièvre|fever|🤒
    el dolor|la douleur|pain|🤕
    la tos|la toux|cough|😷
    la receta|l’ordonnance, la recette|prescription, recipe|📝
    el hospital|l’hôpital|hospital|🏥`);

  theme('ciudad', '🏙️', 'A1', 'La ciudad y el transporte', 'Ville et transports', 'City and transport', `
    la calle|la rue|street|🛣️
    la plaza|la place|square|⛲
    el barrio|le quartier|neighbourhood|🏘️
    el mercado|le marché|market|🧺
    la tienda|le magasin|shop|🏪
    el banco|la banque, le banc|bank, bench|🏦
    la iglesia|l’église|church|⛪
    el museo|le musée|museum|🏛️
    el parque|le parc|park|🌳
    el ayuntamiento|la mairie|town hall|🏛️
    el metro|le métro|underground|🚇
    el autobús|le bus|bus|🚌
    el tren|le train|train|🚆
    el coche|la voiture|car|🚗
    la bicicleta|le vélo|bicycle|🚲
    la estación|la gare|station|🚉
    la parada|l’arrêt|stop|🚏
    el semáforo|le feu de circulation|traffic light|🚦
    a la derecha|à droite|on the right|➡️
    a la izquierda|à gauche|on the left|⬅️
    todo recto|tout droit|straight on|⬆️
    la esquina|le coin|corner|📐`);

  theme('viajes', '🧳', 'A2', 'Los viajes', 'Les voyages', 'Travel', `
    el viaje|le voyage|trip|🗺️
    el aeropuerto|l’aéroport|airport|🛫
    el avión|l’avion|plane|✈️
    el vuelo|le vol|flight|🛩️
    el billete|le billet|ticket|🎫
    el pasaporte|le passeport|passport|🛂
    la maleta|la valise|suitcase|🧳
    la mochila|le sac à dos|backpack|🎒
    el hotel|l’hôtel|hotel|🏨
    la reserva|la réservation|booking|📋
    el alojamiento|l’hébergement|accommodation|🛌
    la playa|la plage|beach|🏖️
    la montaña|la montagne|mountain|⛰️
    el mapa|la carte|map|🗺️
    el turista|le touriste|tourist|📸
    la aduana|la douane|customs|🛃
    el equipaje|les bagages|luggage|🧳
    la llegada|l’arrivée|arrival|🛬
    la salida|le départ, la sortie|departure, exit|🛫
    el recuerdo|le souvenir|souvenir, memory|🎁`);

  theme('trabajo', '💼', 'A2', 'El trabajo y las profesiones', 'Travail et métiers', 'Work and jobs', `
    el trabajo|le travail|work, job|💼
    la empresa|l’entreprise|company|🏢
    la oficina|le bureau|office|🗄️
    el jefe|le chef, le patron|boss|🧑‍💼
    el compañero|le collègue|colleague|🤝
    el sueldo|le salaire|salary|💰
    la reunión|la réunion|meeting|📊
    el horario|l’horaire|schedule|🕘
    el profesor|le professeur|teacher|🧑‍🏫
    el enfermero|l’infirmier|nurse|🧑‍⚕️
    el abogado|l’avocat|lawyer|⚖️
    el cocinero|le cuisinier|cook|🧑‍🍳
    el camarero|le serveur|waiter|🍽️
    el ingeniero|l’ingénieur|engineer|🛠️
    el agricultor|l’agriculteur|farmer|🧑‍🌾
    el periodista|le journaliste|journalist|📰
    el currículum|le CV|CV, résumé|📄
    la entrevista|l’entretien|interview|🎙️
    el paro|le chômage|unemployment|📉
    jubilarse|prendre sa retraite|to retire|🏖️`);

  theme('naturaleza', '🌿', 'A2', 'La naturaleza y el tiempo', 'Nature et météo', 'Nature and weather', `
    el sol|le soleil|sun|☀️
    la lluvia|la pluie|rain|🌧️
    la nieve|la neige|snow|❄️
    el viento|le vent|wind|🌬️
    la nube|le nuage|cloud|☁️
    la tormenta|l’orage|storm|⛈️
    hace calor|il fait chaud|it’s hot|🥵
    hace frío|il fait froid|it’s cold|🥶
    el árbol|l’arbre|tree|🌳
    la flor|la fleur|flower|🌸
    el río|la rivière, le fleuve|river|🏞️
    el mar|la mer|sea|🌊
    el lago|le lac|lake|🛶
    el bosque|la forêt|forest|🌲
    la selva|la jungle|jungle, rainforest|🌴
    el desierto|le désert|desert|🏜️
    el volcán|le volcan|volcano|🌋
    la isla|l’île|island|🏝️
    la primavera|le printemps|spring|🌷
    el otoño|l’automne|autumn|🍂`);

  theme('animales', '🦙', 'A1', 'Los animales', 'Les animaux', 'Animals', `
    el perro|le chien|dog|🐶
    el gato|le chat|cat|🐱
    el pájaro|l’oiseau|bird|🐦
    el caballo|le cheval|horse|🐴
    la vaca|la vache|cow|🐄
    el cerdo|le cochon|pig|🐷
    la oveja|le mouton|sheep|🐑
    el pez|le poisson (vivant)|fish (alive)|🐠
    la llama|le lama|llama|🦙
    el cóndor|le condor|condor|🦅
    la tortuga|la tortue|turtle|🐢
    el mono|le singe|monkey|🐒
    el jaguar|le jaguar|jaguar|🐆
    la serpiente|le serpent|snake|🐍
    el oso|l’ours|bear|🐻
    la ballena|la baleine|whale|🐋
    el toro|le taureau|bull|🐂
    el ratón|la souris|mouse|🐭
    la mariposa|le papillon|butterfly|🦋
    el loro|le perroquet|parrot|🦜`);

  theme('ocio', '⚽', 'A2', 'El ocio y los deportes', 'Loisirs et sports', 'Leisure and sports', `
    el fútbol|le football|football, soccer|⚽
    el baloncesto|le basket|basketball|🏀
    nadar|nager|to swim|🏊
    correr|courir|to run|🏃
    bailar|danser|to dance|💃
    cantar|chanter|to sing|🎤
    el cine|le cinéma|cinema|🎬
    la película|le film|film|🎞️
    la música|la musique|music|🎵
    el concierto|le concert|concert|🎸
    el libro|le livre|book|📖
    el partido|le match|match, game|🏟️
    el equipo|l’équipe|team|👥
    ganar|gagner|to win|🏆
    perder|perdre|to lose|😞
    el juego|le jeu|game|🎲
    la fiesta|la fête|party|🎉
    pasear|se promener|to go for a walk|🚶
    el fin de semana|le week-end|weekend|📆
    el tiempo libre|le temps libre|free time|🕊️`);

  theme('emociones', '😊', 'A2', 'Emociones y carácter', 'Émotions et caractère', 'Emotions and personality', `
    feliz|heureux|happy|😄
    triste|triste|sad|😢
    contento|content|pleased|😊
    enfadado|fâché|angry|😠
    cansado|fatigué|tired|😴
    nervioso|nerveux|nervous|😬
    tranquilo|calme|calm|😌
    preocupado|inquiet|worried|😟
    sorprendido|surpris|surprised|😮
    aburrido|qui s’ennuie, ennuyeux|bored, boring|🥱
    simpático|sympathique|nice|🤗
    antipático|antipathique|unfriendly|😒
    tímido|timide|shy|🙈
    divertido|amusant|fun|🤪
    trabajador|travailleur|hard-working|💪
    perezoso|paresseux|lazy|🦥
    orgulloso|fier|proud|🦚
    celoso|jaloux|jealous|😤
    la alegría|la joie|joy|🌈
    el miedo|la peur|fear|😱`);

  theme('tecnologia', '💻', 'B1', 'La tecnología', 'La technologie', 'Technology', `
    el ordenador|l’ordinateur (Esp.)|computer (Spain)|💻
    la computadora|l’ordinateur (Amér.)|computer (L. Am.)|🖥️
    el móvil|le portable (Esp.)|mobile phone (Spain)|📱
    el celular|le portable (Amér.)|cell phone (L. Am.)|📱
    la pantalla|l’écran|screen|🖥️
    el teclado|le clavier|keyboard|⌨️
    el ratón|la souris|mouse|🖱️
    la contraseña|le mot de passe|password|🔒
    el correo electrónico|le courriel|email|📧
    la red social|le réseau social|social network|🌐
    descargar|télécharger|to download|⬇️
    subir|téléverser, monter|to upload, to go up|⬆️
    la aplicación|l’application|app|📲
    el archivo|le fichier|file|📁
    guardar|enregistrer, garder|to save, to keep|💾
    borrar|effacer|to delete|🗑️
    el enlace|le lien|link|🔗
    la batería|la batterie|battery|🔋
    el cargador|le chargeur|charger|🔌
    la inteligencia artificial|l’intelligence artificielle|artificial intelligence|🤖`);

  theme('estudios', '🎓', 'A2', 'Los estudios', 'Les études', 'Studies', `
    la escuela|l’école|school|🏫
    el colegio|l’école, le collège|school|🏫
    la universidad|l’université|university|🎓
    el estudiante|l’étudiant|student|🧑‍🎓
    la clase|le cours, la classe|class|📚
    el examen|l’examen|exam|📝
    aprobar|réussir (un examen)|to pass|✅
    suspender|échouer (Esp.)|to fail (Spain)|❌
    los deberes|les devoirs|homework|📓
    la nota|la note|grade, mark|💯
    la asignatura|la matière|subject|📐
    la beca|la bourse|scholarship|💶
    el título|le diplôme|degree|📜
    la biblioteca|la bibliothèque|library|🏛️
    el cuaderno|le cahier|notebook|📒
    el bolígrafo|le stylo|pen|🖊️
    la pizarra|le tableau|board|🧑‍🏫
    la carrera|les études (cursus)|degree course|🏃
    el máster|le master|master’s degree|🎓
    matricularse|s’inscrire|to enrol|🗂️`);

  theme('medioambiente', '♻️', 'B1', 'El medio ambiente', 'L’environnement', 'The environment', `
    el medio ambiente|l’environnement|environment|🌍
    el cambio climático|le changement climatique|climate change|🌡️
    la contaminación|la pollution|pollution|🏭
    el reciclaje|le recyclage|recycling|♻️
    la basura|les déchets|rubbish|🗑️
    la sequía|la sécheresse|drought|🏜️
    el incendio|l’incendie|fire|🔥
    la inundación|l’inondation|flood|🌊
    la energía renovable|l’énergie renouvelable|renewable energy|🔆
    el plástico|le plastique|plastic|🧴
    ahorrar|économiser|to save|💡
    proteger|protéger|to protect|🛡️
    la especie|l’espèce|species|🐾
    en peligro de extinción|en voie d’extinction|endangered|⚠️
    la deforestación|la déforestation|deforestation|🪓
    el glaciar|le glacier|glacier|🧊
    sostenible|durable|sustainable|🌱
    la huella de carbono|l’empreinte carbone|carbon footprint|👣
    el agua potable|l’eau potable|drinking water|🚰
    la biodiversidad|la biodiversité|biodiversity|🦋`);

  theme('sociedad', '🏛️', 'B2', 'Sociedad y política', 'Société et politique', 'Society and politics', `
    el gobierno|le gouvernement|government|🏛️
    las elecciones|les élections|elections|🗳️
    el voto|le vote|vote|✉️
    el ciudadano|le citoyen|citizen|🧑
    la ley|la loi|law|📜
    los derechos|les droits|rights|⚖️
    la igualdad|l’égalité|equality|🟰
    la desigualdad|l’inégalité|inequality|📊
    la manifestación|la manifestation|demonstration|📣
    la huelga|la grève|strike|✊
    la inmigración|l’immigration|immigration|🧳
    la pobreza|la pauvreté|poverty|🥣
    la vivienda|le logement|housing|🏘️
    el impuesto|l’impôt|tax|💶
    la encuesta|le sondage, l’enquête|survey, poll|📋
    el desarrollo|le développement|development|📈
    la libertad de prensa|la liberté de la presse|press freedom|📰
    la corrupción|la corruption|corruption|💰
    el bienestar|le bien-être|well-being|🌼
    la convivencia|le vivre-ensemble|coexistence|🤝`);

  theme('abstracto', '🧠', 'C1', 'Ideas y matices', 'Idées et nuances', 'Ideas and nuance', `
    el planteamiento|l’approche, la façon de poser|approach|🧭
    el matiz|la nuance|nuance|🎨
    la trayectoria|le parcours|career, track record|📈
    el reto|le défi|challenge|🏔️
    el alcance|la portée|scope, reach|🔭
    la pauta|la ligne directrice|guideline|📏
    el auge|l’essor|boom, rise|🚀
    el desafío|le défi|challenge|⚔️
    la índole|la nature, le genre|nature, kind|🔖
    el entorno|l’environnement, le milieu|surroundings|🏞️
    la vigencia|la validité, l’actualité|validity, currency|⏳
    el sesgo|le biais|bias|↗️
    el ámbito|le domaine|field, sphere|🌐
    la brecha|le fossé, l’écart|gap|🕳️
    el hito|le jalon, l’étape clé|milestone|🚩
    la falacia|le sophisme|fallacy|🪤
    paulatino|progressif|gradual|🐢
    ineludible|incontournable|unavoidable|🚧
    a raíz de|à la suite de|as a result of|🌱
    en aras de|dans l’intérêt de, au nom de|for the sake of|⚖️`);

  window.VOCAB = TH;
  // Les fichiers vocab-a1.js … vocab-c1.js ajoutent leurs thèmes avec cette fonction.
  window.vocTheme = theme;
})();
