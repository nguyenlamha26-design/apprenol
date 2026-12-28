// =====================================================================
//  Vocabulaire : thèmes supplémentaires (4) — A1, A2, B1. Format : 'espagnol|français|english|emoji'
// =====================================================================
(function () {
  const theme = window.vocTheme;

  // ------------------------------------------------------------ A1
  theme('playa', '🏖️', 'A1', 'En la playa', 'À la plage', 'At the beach', `
    la arena|le sable|sand|🏝️
    la ola|la vague|wave|🌊
    la orilla|le bord de l’eau|shore|🌊
    la toalla de playa|la serviette de plage|beach towel|🧺
    la sombrilla|le parasol|beach umbrella|⛱️
    el traje de baño|le maillot de bain|swimsuit|🩱
    el bañador|le maillot de bain (homme)|swimming trunks|🩳
    las chanclas|les tongs|flip-flops|🩴
    tomar el sol|bronzer|to sunbathe|☀️
    la pala|la pelle|spade|⛏️
    la concha|le coquillage|shell|🐚
    la gaviota|la mouette|seagull|🕊️
    el socorrista|le maître-nageur|lifeguard|🛟
    el flotador|la bouée|rubber ring|🛟
    la tabla de surf|la planche de surf|surfboard|🏄
    el helado de agua|l’esquimau glacé|ice lolly|🍧
    el chiringuito|la buvette de plage|beach bar|🍹
    el barco|le bateau|boat|⛵
    el bronceado|le bronzage|tan|🤎
  `);

  theme('cumpleanos', '🎂', 'A1', 'El cumpleaños', 'L’anniversaire', 'The birthday', `
    ¡Feliz cumpleaños!|Joyeux anniversaire !|Happy birthday!|🥳
    cumplir años|avoir son anniversaire|to have a birthday|🎉
    ¿Cuántos años tienes?|Quel âge as-tu ?|How old are you?|❓
    soplar las velas|souffler les bougies|to blow out the candles|💨
    pedir un deseo|faire un vœu|to make a wish|🌠
    envolver|emballer|to wrap|🎀
    abrir un regalo|ouvrir un cadeau|to open a present|📦
    los caramelos|les bonbons|sweets|🍬
    el gorro de fiesta|le chapeau de fête|party hat|🥳
    la sorpresa|la surprise|surprise|😮
    la fiesta sorpresa|la fête surprise|surprise party|🤫
    las patatas fritas|les chips|crisps|🍟
    los amigos|les amis|friends|👫
    la edad|l’âge|age|🔢
    menor|plus jeune|younger|👶
    el mes que viene|le mois prochain|next month|📅
    gracias por venir|merci d’être venu|thanks for coming|🙏
    la foto de grupo|la photo de groupe|group photo|📸
  `);

  theme('mascotas', '🐶', 'A1', 'Las mascotas', 'Les animaux de compagnie', 'Pets', `
    la mascota|l’animal de compagnie|pet|🐾
    el perrito|le petit chien|puppy, little dog|🐶
    el gatito|le chaton|kitten|🐱
    la pecera|l’aquarium (bocal)|fish bowl|🫙
    la jaula|la cage|cage|🪤
    la correa|la laisse|lead, leash|🦮
    la cama del perro|le panier du chien|dog bed|🛏️
    el comedero|la gamelle|food bowl|🥣
    el pienso|les croquettes|pet food|🦴
    el hueso|l’os|bone|🦴
    pasear al perro|promener le chien|to walk the dog|🚶
    dar de comer|donner à manger|to feed|🍽️
    ladrar|aboyer|to bark|🗣️
    maullar|miauler|to meow|🐈
    morder|mordre|to bite|🦷
    acariciar|caresser|to stroke|🤲
    la cola|la queue|tail|〰️
    la pata|la patte|paw|🐾
    los bigotes|les moustaches (d’animal)|whiskers|🐱
    cariñoso|affectueux|affectionate|💕
    juguetón|joueur|playful|🎾
    cuidar|prendre soin de|to look after|🤗
  `);

  theme('bano', '🛁', 'A1', 'El cuarto de baño', 'La salle de bain', 'The bathroom', `
    la ducha|la douche|shower|🚿
    el cepillo|la brosse|brush|🪮
    la esponja|l’éponge|sponge|🧽
    el agua caliente|l’eau chaude|hot water|♨️
    el agua fría|l’eau froide|cold water|🧊
    la alfombrilla|le tapis de bain|bath mat|🟫
    la cortina de ducha|le rideau de douche|shower curtain|🚿
    el cesto de la ropa|le panier à linge|laundry basket|🧺
    mojado|mouillé|wet|💧
  `);

  theme('supermercado', '🛒', 'A1', 'En el supermercado', 'Au supermarché', 'At the supermarket', `
    la lista de la compra|la liste de courses|shopping list|📝
    hacer la compra|faire les courses|to do the shopping|🛍️
    el ticket|le ticket de caisse|receipt|🧾
    un kilo de|un kilo de|a kilo of|⚖️
    medio kilo|un demi-kilo|half a kilo|⚖️
    una docena de huevos|une douzaine d’œufs|a dozen eggs|🥚
    una botella de|une bouteille de|a bottle of|🍾
    una lata de|une boîte (conserve) de|a can of|🥫
    un paquete de|un paquet de|a packet of|📦
    un litro de leche|un litre de lait|a litre of milk|🥛
    los congelados|les surgelés|frozen food|🧊
    los lácteos|les produits laitiers|dairy products|🧀
    pagar con tarjeta|payer par carte|to pay by card|💳
    ¿Dónde está…?|Où se trouve… ?|Where is…?|❓
  `);

  theme('palabras-frecuentes', '🔤', 'A1', 'Palabras muy frecuentes', 'Mots très fréquents', 'High-frequency words', `
    a menudo|souvent|often|🔁
    tampoco|non plus|neither|➖
    bastante|assez|quite, enough|👌
    demasiado|trop|too much|🚨
    si|si (condition)|if|❔
    algo|quelque chose|something|📦
    nada|rien|nothing|⭕
    alguien|quelqu’un|someone|🧑
    nadie|personne|nobody|👻
  `);

  // ------------------------------------------------------------ A2
  theme('camping', '⛺', 'A2', 'De camping', 'En camping', 'Camping', `
    montar la tienda|monter la tente|to pitch the tent|🔨
    la esterilla|le tapis de sol|sleeping mat|🟩
    el hornillo|le réchaud|camping stove|🔥
    encender el fuego|allumer le feu|to light the fire|🪵
    la leña|le bois de chauffage|firewood|🪵
    la caravana|la caravane|caravan|🚐
    la autocaravana|le camping-car|motorhome|🚐
    la parcela|l’emplacement|pitch|📐
    las duchas comunes|les douches communes|shared showers|🚿
    las estrellas|les étoiles|stars|⭐
    la navaja|le couteau de poche|penknife|🔪
    las cerillas|les allumettes|matches|🔥
    al aire libre|en plein air|outdoors|🌳
  `);

  theme('peluqueria', '💇', 'A2', 'En la peluquería', 'Chez le coiffeur', 'At the hairdresser’s', `
    la barbería|le barbier|barber’s|💈
    pedir cita|prendre rendez-vous|to make an appointment|📅
    el corte de pelo|la coupe de cheveux|haircut|💇
    las puntas|les pointes|ends|✂️
    la raya|la raie|parting|〰️
    el pelo corto|les cheveux courts|short hair|👦
    el pelo largo|les cheveux longs|long hair|👩
    el pelo rizado|les cheveux bouclés|curly hair|🌀
    el pelo liso|les cheveux raides|straight hair|➖
    el pelo ondulado|les cheveux ondulés|wavy hair|〰️
    el tinte|la teinture|hair dye|🧴
    las mechas|les mèches|highlights|✨
    la maquinilla|la tondeuse|clippers|🪒
    lavar y secar|shampooing et brushing|wash and blow-dry|💨
    la laca|la laque|hairspray|🧴
    la gomina|le gel coiffant|hair gel|🧴
    el moño|le chignon|bun|👩‍🦰
    las canas|les cheveux blancs|grey hairs|🤍
    un poco más corto|un peu plus court|a bit shorter|📏
    ¿Cuánto le corto?|Je vous coupe combien ?|How much shall I cut?|✂️
    Me queda bien|Ça me va bien|It suits me|😊
  `);

  theme('gimnasio', '🏋️', 'A2', 'En el gimnasio', 'À la salle de sport', 'At the gym', `
    apuntarse|s’inscrire|to sign up|✍️
    la cuota mensual|l’abonnement mensuel|monthly fee|💳
    el entrenador personal|le coach personnel|personal trainer|🧑‍🏫
    la cinta de correr|le tapis de course|treadmill|🏃
    la bicicleta estática|le vélo d’appartement|exercise bike|🚴
    las pesas|les haltères|weights|🏋️
    levantar pesas|soulever des poids|to lift weights|💪
    la máquina|la machine|machine|⚙️
    la colchoneta|le tapis (de gym)|mat|🟦
    hacer abdominales|faire des abdos|to do sit-ups|🔥
    hacer flexiones|faire des pompes|to do press-ups|💪
    la sentadilla|le squat|squat|🦵
    estirar|s’étirer|to stretch|🤸
    la clase de yoga|le cours de yoga|yoga class|🧘
    el pilates|le Pilates|Pilates|🧘‍♀️
    el spinning|le spinning|spinning|🚴‍♀️
    la piscina cubierta|la piscine couverte|indoor pool|🏊
    sudar|transpirer|to sweat|💦
    en forma|en forme|fit|💪
    ponerse en forma|se mettre en forme|to get fit|📈
    las agujetas|les courbatures|stiffness (after exercise)|🥴
    la rutina de ejercicios|le programme d’exercices|workout routine|📋
    la repetición|la répétition|rep|🔁
    la botella de agua|la bouteille d’eau|water bottle|💧
    la ropa deportiva|la tenue de sport|sportswear|👟
  `);

  theme('boda', '💒', 'A2', 'Una boda', 'Un mariage', 'A wedding', `
    los novios|les mariés|the bride and groom|💑
    prometerse|se fiancer|to get engaged|💍
    la alianza|l’alliance|wedding ring|💍
    el vestido de novia|la robe de mariée|wedding dress|👗
    el traje|le costume|suit|🤵
    la ceremonia|la cérémonie|ceremony|⛪
    el banquete|le banquet|wedding reception|🍽️
    el padrino|le parrain, le témoin|best man|🤵
    la madrina|la marraine, la témoin|matron of honour|👩
    los testigos|les témoins|witnesses|✍️
    el ramo de flores|le bouquet de fleurs|bouquet|💐
    la tarta nupcial|la pièce montée|wedding cake|🎂
    el brindis|le toast|toast|🥂
    ¡Vivan los novios!|Vive les mariés !|Long live the newlyweds!|🎉
    la luna de miel|la lune de miel|honeymoon|🌙
    la lista de bodas|la liste de mariage|wedding list|📝
    el primer baile|la première danse|first dance|💃
    el invitado de boda|l’invité au mariage|wedding guest|🧑‍🤝‍🧑
    el aniversario|l’anniversaire de mariage|anniversary|🗓️
    el marido|le mari|husband|👨
    la mujer|la femme (épouse)|wife|👩
    emocionarse|être ému|to be moved|🥹
  `);

  theme('mudanza', '📦', 'A2', 'La mudanza', 'Le déménagement', 'Moving house', `
    la caja de cartón|le carton|cardboard box|📦
    embalar|emballer|to pack|📦
    desembalar|déballer|to unpack|📤
    el camión de mudanzas|le camion de déménagement|removal van|🚚
    la empresa de mudanzas|l’entreprise de déménagement|removal company|🏢
    cargar|charger|to load|⬆️
    pesado|lourd|heavy|🏋️
    ligero|léger|light|🪶
    frágil|fragile|fragile|⚠️
    los muebles|les meubles|furniture|🛋️
    el colchón|le matelas|mattress|🛏️
    la nueva dirección|la nouvelle adresse|new address|📬
    el piso nuevo|le nouvel appartement|new flat|🏢
    el vecino nuevo|le nouveau voisin|new neighbour|👋
    las llaves|les clés|keys|🔑
    el portal|l’entrée de l’immeuble|entrance hall|🚪
    tirar|jeter|to throw away|🗑️
    regalar|donner (offrir)|to give away|🎁
    decorar|décorer|to decorate|🖼️
    pintar las paredes|peindre les murs|to paint the walls|🖌️
    instalarse|s’installer|to settle in|🏡
    la fiesta de inauguración|la pendaison de crémaillère|housewarming party|🎉
  `);

  theme('redes-a2', '📲', 'A2', 'Redes sociales', 'Réseaux sociaux', 'Social media', `
    las redes sociales|les réseaux sociaux|social media|📲
    la publicación|la publication|post|📝
    el me gusta|le j’aime|like|👍
    dar me gusta|liker|to like (a post)|❤️
    comentar|commenter|to comment|💬
    dejar de seguir|se désabonner|to unfollow|➖
    la historia|la story|story|⭕
    el vídeo corto|la vidéo courte|short video|🎬
    subir una foto|mettre une photo en ligne|to upload a photo|📷
    etiquetar|identifier (taguer)|to tag|🏷️
    el mensaje directo|le message privé|direct message|✉️
    el chat de grupo|la discussion de groupe|group chat|👨‍👩‍👧
    el emoji|l’émoji|emoji|😀
    bloquear|bloquer|to block|⛔
    privado|privé|private|🔐
    el selfi|le selfie|selfie|🤳
  `);

  // ------------------------------------------------------------ B1
  theme('voluntariado', '🤲', 'B1', 'El voluntariado', 'Le bénévolat', 'Volunteering', `
    el voluntariado|le bénévolat|volunteering|🤲
    la asociación|l’association|association|🤝
    sin ánimo de lucro|à but non lucratif|non-profit|💚
    ayudar a los demás|aider les autres|to help others|🫶
    el banco de alimentos|la banque alimentaire|food bank|🥫
    el comedor social|la soupe populaire|soup kitchen|🍲
    recaudar fondos|collecter des fonds|to raise funds|💰
    la donación|le don|donation|🎁
    donar|faire un don|to donate|💝
    la recogida de ropa|la collecte de vêtements|clothing drive|👕
    la campaña solidaria|la campagne de solidarité|charity campaign|📣
    solidario|solidaire|caring, supportive|🤝
    el refugio de animales|le refuge pour animaux|animal shelter|🐕
    acompañar a personas mayores|accompagner des personnes âgées|to keep elderly people company|👵
    dar clases de apoyo|donner des cours de soutien|to tutor|📚
    la limpieza de playas|le nettoyage des plages|beach clean-up|🏖️
    plantar árboles|planter des arbres|to plant trees|🌳
    comprometerse|s’engager|to commit oneself|✊
    dedicar tiempo|consacrer du temps|to devote time|⏰
    la experiencia enriquecedora|l’expérience enrichissante|rewarding experience|🌟
    el coordinador|le coordinateur|coordinator|🧑‍💼
    la causa|la cause|cause|🎗️
    la ayuda humanitaria|l’aide humanitaire|humanitarian aid|📦
    el desastre natural|la catastrophe naturelle|natural disaster|🌪️
    los damnificados|les sinistrés|disaster victims|🏚️
    apuntarse como voluntario|s’inscrire comme bénévole|to sign up as a volunteer|✍️
    marcar la diferencia|faire la différence|to make a difference|✨
    el centro cívico|le centre communautaire|community centre|🏛️
  `);

  theme('seguros', '🛡️', 'B1', 'Seguros y garantías', 'Assurances et garanties', 'Insurance and warranties', `
    asegurar|assurer|to insure|📝
    la aseguradora|la compagnie d’assurance|insurance company|🏢
    la póliza|la police d’assurance|policy|📄
    el asegurado|l’assuré|policyholder|👤
    la prima|la prime|premium|💶
    a todo riesgo|tous risques|fully comprehensive|🚗
    a terceros|au tiers|third-party|🚙
    el seguro de hogar|l’assurance habitation|home insurance|🏠
    el seguro de vida|l’assurance vie|life insurance|❤️
    el siniestro|le sinistre|claim, incident|💥
    dar un parte|déclarer un sinistre|to file a claim|📋
    la indemnización|l’indemnisation|compensation|💰
    el peritaje|l’expertise|assessment|🔍
    el perito|l’expert|loss adjuster|🕵️
    la franquicia|la franchise|excess|💸
    los daños|les dégâts|damage|🔨
    estar en garantía|être sous garantie|to be under warranty|📆
    la letra pequeña|les petites lignes|small print|🔎
    las condiciones|les conditions|terms|📜
    cubrir|couvrir|to cover|☂️
    la reclamación|la réclamation|complaint, claim|📮
    el agente de seguros|l’agent d’assurance|insurance agent|🧑‍💼
  `);

  theme('fotografia', '📷', 'B1', 'La fotografía', 'La photographie', 'Photography', `
    la fotografía|la photographie|photography|📷
    la cámara réflex|l’appareil reflex|DSLR camera|📸
    el zoom|le zoom|zoom|🔍
    el trípode|le trépied|tripod|📐
    el flash|le flash|flash|⚡
    enfocar|faire la mise au point|to focus|🎯
    desenfocado|flou|out of focus|🌫️
    la nitidez|la netteté|sharpness|🔪
    la luz natural|la lumière naturelle|natural light|☀️
    la sombra|l’ombre|shadow|🌑
    el contraluz|le contre-jour|backlight|🌅
    sobreexpuesto|surexposé|overexposed|⬜
    el encuadre|le cadrage|framing|🖼️
    encuadrar|cadrer|to frame|🔲
    el primer plano|le gros plan|close-up|🔎
    el plano general|le plan d’ensemble|long shot|🏞️
    en blanco y negro|en noir et blanc|black and white|⚫
    en color|en couleur|in colour|🌈
    la tarjeta de memoria|la carte mémoire|memory card|💾
    retocar|retoucher|to retouch|🖌️
    el filtro|le filtre|filter|🎨
    recortar|recadrer|to crop|✂️
    revelar|développer|to develop|🧪
    el carrete|la pellicule|roll of film|🎞️
    imprimir|imprimer|to print|🖨️
    la exposición fotográfica|l’exposition de photos|photo exhibition|🏛️
    posar|poser|to pose|🧍
    ¡Patata!|Souriez ! (cheese)|Say cheese!|😁
    el fotógrafo aficionado|le photographe amateur|amateur photographer|🙋
  `);

  theme('emprendimiento', '💡', 'B1', 'Emprender', 'Entreprendre', 'Starting a business', `
    la idea de negocio|l’idée d’entreprise|business idea|💡
    montar un negocio|monter une affaire|to set up a business|🏗️
    darse de alta|s’enregistrer (officiellement)|to register|📝
    el plan de negocio|le plan d’affaires|business plan|📊
    el estudio de mercado|l’étude de marché|market research|🔎
    el cliente potencial|le client potentiel|potential customer|🎯
    el socio|l’associé|partner|🤝
    la inversión inicial|l’investissement initial|start-up investment|💶
    los gastos|les dépenses|expenses|📉
    los ingresos|les revenus|income|📈
    los beneficios|les bénéfices|profits|💰
    las pérdidas|les pertes|losses|📉
    rentable|rentable|profitable|✅
    el local|le local commercial|premises|🏪
    el alquiler del local|le loyer du local|rent for the premises|🔑
    el producto|le produit|product|📦
    el servicio|le service|service|🛎️
    el logotipo|le logo|logo|🎨
    la tienda en línea|la boutique en ligne|online shop|🛒
    fijar el precio|fixer le prix|to set the price|🏷️
    arriesgarse|prendre des risques|to take a risk|🎲
    el fracaso|l’échec|failure|💥
    salir adelante|s’en sortir, réussir|to get ahead|💪
  `);

  theme('mayores', '👵', 'B1', 'Personas mayores y cuidados', 'Personnes âgées et soins', 'Older people and care', `
    la tercera edad|le troisième âge|old age|👵
    la persona mayor|la personne âgée|older person|🧓
    la pensión|la pension de retraite|pension|💶
    la residencia de ancianos|la maison de retraite|care home|🏡
    el centro de día|le centre de jour|day centre|🏢
    el cuidador|l’aidant, le soignant|carer|🤲
    cuidar de|s’occuper de|to take care of|🫶
    la dependencia|la dépendance|dependency|♿
    la silla de ruedas|le fauteuil roulant|wheelchair|♿
    el andador|le déambulateur|walking frame|🦽
    los audífonos|les appareils auditifs|hearing aids|🦻
    la dentadura postiza|le dentier|dentures|🦷
    la memoria|la mémoire|memory|🧠
    olvidarse de|oublier|to forget|❓
    acompañar|accompagner|to keep company|🤝
    los nietos|les petits-enfants|grandchildren|👧
    los abuelos|les grands-parents|grandparents|👴
    la experiencia de vida|l’expérience de vie|life experience|📖
    contar historias|raconter des histoires|to tell stories|🗨️
    la medicación|les médicaments|medication|💊
    la caída|la chute|fall|⬇️
    la teleasistencia|la téléassistance|personal alarm service|📟
    la ayuda a domicilio|l’aide à domicile|home help|🏠
    envejecer|vieillir|to get old|⏳
    activo|actif|active|🚶‍♀️
    las actividades de ocio|les activités de loisirs|leisure activities|🎲
    la paciencia|la patience|patience|🕰️
    el respeto|le respect|respect|🙏
  `);

  theme('agricultura', '🚜', 'B1', 'La agricultura', 'L’agriculture', 'Farming', `
    la agricultura|l’agriculture|agriculture|🌾
    el campo de trigo|le champ de blé|wheat field|🌾
    cultivar|cultiver|to grow|🪴
    el cultivo|la culture|crop|🌽
    la cosecha|la récolte|harvest|🧺
    el riego|l’irrigation|irrigation|🚿
    el arado|la charrue|plough|⛏️
    el abono|l’engrais|fertiliser|💩
    el pesticida|le pesticide|pesticide|☠️
    ecológico|biologique|organic|🌿
    el invernadero|la serre|greenhouse|🏠
    la plaga|le fléau, les nuisibles|pest, plague|🦗
    el ganado|le bétail|livestock|🐄
    ordeñar|traire|to milk|🥛
    el pastor|le berger|shepherd|🧑‍🌾
    el establo|l’étable|stable, barn|🛖
    el viñedo|le vignoble|vineyard|🍇
    la vendimia|les vendanges|grape harvest|🍷
    el olivar|l’oliveraie|olive grove|🫒
    la cooperativa|la coopérative|cooperative|🤝
    el mercado agrícola|le marché agricole|farmers’ market|🧺
    rural|rural|rural|🏞️
  `);
})();
