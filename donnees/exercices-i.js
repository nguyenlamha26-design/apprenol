// =====================================================================
//  Exercices — série 5, nouveaux types (A1 → A2) : un exercice de chaque
//  nouveau type par leçon. Voir modules/exercices.js pour le format des types.
//  ch(phrase, fr, en, bon, …faux) · pa('es=fr=en' ou 'es=es') · tri(A, B, 'a|b', 'c|d')
//  er('… {faux>juste} …', fr, en) · tf(phrase, consigne, …réponses) · di(es, fr, en)
// =====================================================================
(function () {
  const X = window.EXOS = window.EXOS || {};
  const F = window.EXO_FORMES = {
    ch: (es, fr, en, ...choix) => ({ t: 'choix', es, fr, en, choix }),
    pa: (...p) => ({ t: 'paires', p: p.map((x) => x.split('=')) }),
    tri: (A, B, a, b) => ({ t: 'tri', cols: [A, B].map((c) => (c.includes('=') ? { fr: c.split('=')[0], en: c.split('=')[1] } : c)), a: a.split('|'), b: b.split('|') }),
    er: (es, fr, en) => ({ t: 'erreur', es, fr, en }),
    tf: (de, c, ...rep) => ({ t: 'transfo', de, c: { fr: c.split('=')[0], en: c.split('=')[1] }, rep }),
    di: (es, fr, en) => ({ t: 'dictee', es, fr, en }),
    plus: (id, ...liste) => { X[id] = (X[id] || []).concat(liste); },
  };
  const { ch, pa, tri, er, tf, di, plus } = F;
  const PL = 'Mets toute la phrase au pluriel.=Put the whole sentence in the plural.';
  const NEG = 'Mets à la forme négative.=Make it negative.';
  const FEM = 'Mets au féminin.=Make it feminine.';
  const PASSE = 'Mets au passé (pretérito indefinido).=Put it in the past (pretérito indefinido).';
  const IMP = 'Mets à l’imparfait.=Put it in the imperfect.';

  // ------------------------------------------------------------------ A1
  plus('a1-saludos',
    ch('—¿Cómo estás? —___, gracias.', '— Comment vas-tu ? — Bien, merci.', '—How are you? —Fine, thanks.', 'Bien', 'Bueno', 'Buenos'),
    pa('Buenos días=Bonjour (le matin)=Good morning', 'Buenas tardes=Bonjour (l’après-midi)=Good afternoon', 'Buenas noches=Bonsoir / bonne nuit=Good evening / good night', 'Hasta luego=À plus tard=See you later'),
    tri('Pour arriver=Arriving', 'Pour partir=Leaving', 'Hola|Buenos días|¿Qué tal?', 'Adiós|Hasta mañana|Nos vemos'),
    er('Yo me {llama>llamo} Carlos.', 'Je m’appelle Carlos.', 'My name is Carlos.'),
    tf('¿Cómo te llamas?', 'Passe au vouvoiement (usted).=Make it formal (usted).', '¿Cómo se llama?', '¿Cómo se llama usted?'),
    di('Mucho gusto, me llamo Ana.', 'Enchantée, je m’appelle Ana.', 'Nice to meet you, my name is Ana.'));
  plus('a1-pronunciacion',
    ch('La palabra «___» lleva tilde.', 'Le mot « café » porte un accent écrit.', 'The word “café” has a written accent.', 'café', 'casa', 'comer'),
    pa('ñ=niño', 'll=calle', 'rr=perro', 'ch=noche'),
    tri('Accent écrit=Written accent', 'Sans accent écrit=No written accent', 'árbol|jamón|médico', 'mesa|reloj|ciudad'),
    er('Mi hermano vive en una {habitacion>habitación} pequeña.', 'Mon frère vit dans une petite chambre.', 'My brother lives in a small room.'),
    tf('el avión', 'Mets au pluriel (attention à l’accent).=Make it plural (watch the accent).', 'los aviones'),
    di('El niño come jamón y queso.', 'L’enfant mange du jambon et du fromage.', 'The boy eats ham and cheese.'));
  plus('a1-genero',
    ch('___ agua está fría.', 'L’eau est froide.', 'The water is cold.', 'El', 'La', 'Los'),
    pa('el libro=los libros', 'la flor=las flores', 'el lápiz=los lápices', 'el país=los países'),
    tri('el', 'la', 'problema|día|mapa|coche', 'mano|foto|noche|canción'),
    er('{El>La} mano está sucia.', 'La main est sale.', 'The hand is dirty.'),
    tf('El niño es alto.', PL, 'Los niños son altos.'),
    di('Tengo una mesa y cuatro sillas.', 'J’ai une table et quatre chaises.', 'I have a table and four chairs.'));
  plus('a1-ser-estar',
    ch('Hoy ___ muy cansada.', 'Aujourd’hui, je suis très fatiguée.', 'I’m very tired today.', 'estoy', 'soy', 'hay'),
    pa('Soy=de Colombia', 'Estoy=en la cocina', 'Hay=tres sillas', 'Son=las cinco'),
    tri('ser', 'estar', 'médico|de Chile|alto', 'enfermo|en Madrid|contento'),
    er('Madrid {es>está} en el centro de España.', 'Madrid est au centre de l’Espagne.', 'Madrid is in the centre of Spain.'),
    tf('Mi hermano está cansado.', 'Remplace « mi hermano » par « mis hermanas ».=Replace “mi hermano” with “mis hermanas”.', 'Mis hermanas están cansadas.'),
    di('Mi madre es profesora y está en casa.', 'Ma mère est professeure et elle est à la maison.', 'My mother is a teacher and she’s at home.'));
  plus('a1-presente',
    ch('Nosotros ___ en un piso pequeño.', 'Nous vivons dans un petit appartement.', 'We live in a small flat.', 'vivimos', 'vivemos', 'viven'),
    pa('yo=trabajo', 'tú=trabajas', 'nosotros=trabajamos', 'ellos=trabajan'),
    tri('Verbes en -er=-er verbs', 'Verbes en -ir=-ir verbs', 'comemos|bebéis|leemos', 'vivimos|escribís|abrimos'),
    er('Mis padres {trabaja>trabajan} mucho.', 'Mes parents travaillent beaucoup.', 'My parents work a lot.'),
    tf('Yo como pan.', 'Remplace « yo » par « nosotros ».=Replace “yo” with “nosotros”.', 'Nosotros comemos pan.', 'Comemos pan.'),
    di('Estudio español todos los días.', 'J’étudie l’espagnol tous les jours.', 'I study Spanish every day.'));
  plus('a1-gustar',
    ch('A Pedro le ___ las naranjas.', 'Pedro aime les oranges.', 'Pedro likes oranges.', 'gustan', 'gusta', 'gusto'),
    pa('a mí=me gusta', 'a ti=te gusta', 'a ella=le gusta', 'a ellos=les gusta'),
    tri('me gusta', 'me gustan', 'el chocolate|bailar|la música', 'los gatos|las películas|los viajes'),
    er('A mí {gusta>me gusta} el café.', 'Moi, j’aime le café.', 'I like coffee.'),
    tf('Me gusta el libro.', 'Remplace « el libro » par « los libros ».=Replace “el libro” with “los libros”.', 'Me gustan los libros.'),
    di('A mi abuela le encantan las flores.', 'Ma grand-mère adore les fleurs.', 'My grandmother loves flowers.'));
  plus('a1-numeros',
    ch('Son las tres y ___.', 'Il est trois heures et demie.', 'It’s half past three.', 'media', 'medio', 'mitad'),
    pa('15=quince', '50=cincuenta', '500=quinientos', '5000=cinco mil'),
    tri('Jours=Days', 'Mois=Months', 'martes|jueves|sábado', 'marzo|julio|agosto'),
    er('{Es>Son} las nueve de la noche.', 'Il est neuf heures du soir.', 'It’s nine o’clock at night.'),
    tf('17:15', 'Écris l’heure : « Son las… »=Write the time: “Son las…”', 'Son las cinco y cuarto.', 'Son las cinco y cuarto de la tarde.', 'Son las cinco y quince.'),
    di('Mi cumpleaños es el doce de octubre.', 'Mon anniversaire est le douze octobre.', 'My birthday is on the twelfth of October.'));
  plus('a1-posesivos',
    ch('¿Es ___ coche, señora López?', 'C’est votre voiture, madame López ?', 'Is this your car, Mrs López?', 'su', 'tu', 'vuestro'),
    pa('yo=mi casa', 'tú=tu casa', 'nosotros=nuestra casa', 'ellos=su casa'),
    tri('Près de moi=Near me', 'Loin de nous=Far from us', 'este|esta|estos', 'aquel|aquella|aquellos'),
    er('{Mi>Mis} padres viven en Quito.', 'Mes parents vivent à Quito.', 'My parents live in Quito.'),
    tf('Este libro es interesante.', PL, 'Estos libros son interesantes.'),
    di('Esta es mi hermana y este es su novio.', 'Voici ma sœur et voici son copain.', 'This is my sister and this is her boyfriend.'));
  plus('a1-preguntas',
    ch('¿___ cuesta el billete?', 'Combien coûte le billet ?', 'How much is the ticket?', 'Cuánto', 'Cuál', 'Cómo'),
    pa('¿Quién es?=Es mi primo', '¿Dónde está?=En la oficina', '¿Cuándo sales?=A las ocho', '¿Cómo vas?=En metro'),
    tri('On répond par une personne=Answer is a person', 'On répond par un moment=Answer is a time', '¿Quién llama?|¿Con quién vives?|¿De quién es?', '¿Cuándo llega?|¿A qué hora comes?|¿Qué día es?'),
    er('¿{Que>Qué} haces esta tarde?', 'Que fais-tu cet après-midi ?', 'What are you doing this afternoon?'),
    tf('Vivo en Sevilla.', 'Trouve la question (tú) qui commence par « ¿Dónde…? ».=Find the question (tú) starting with “¿Dónde…?”.', '¿Dónde vives?', '¿Dónde vives tú?'),
    di('¿A qué hora empieza la película?', 'À quelle heure commence le film ?', 'What time does the film start?'));
  plus('a1-tener',
    ch('Quiero agua, tengo ___.', 'Je veux de l’eau, j’ai soif.', 'I want water, I’m thirsty.', 'sed', 'sueño', 'hambre'),
    pa('Tengo frío=J’ai froid=I’m cold', 'Tengo sueño=J’ai sommeil=I’m sleepy', 'Tengo prisa=Je suis pressé=I’m in a hurry', 'Tengo miedo=J’ai peur=I’m scared'),
    tri('tener', 'estar', 'hambre|calor|veinte años', 'cansado|enfermo|contento'),
    er('Mi hija {es>tiene} siete años.', 'Ma fille a sept ans.', 'My daughter is seven.'),
    tf('Tengo que trabajar.', 'Remplace « yo » par « ellos ».=Change “yo” to “ellos”.', 'Tienen que trabajar.', 'Ellos tienen que trabajar.'),
    di('Tenemos que salir a las siete.', 'Nous devons partir à sept heures.', 'We have to leave at seven.'));
  plus('a1-hay',
    ch('___ muchos museos en esta ciudad.', 'Il y a beaucoup de musées dans cette ville.', 'There are many museums in this city.', 'Hay', 'Están', 'Son'),
    pa('Hay=un gato en el jardín', 'El gato=está en el jardín', 'Los niños=están en el parque', 'No hay=nadie en la calle'),
    tri('hay', 'está', 'un banco|dos bares|mucha gente', 'mi casa|el museo|Lima'),
    er('Aquí {está>hay} una farmacia.', 'Il y a une pharmacie ici.', 'There’s a chemist here.'),
    tf('Hay un libro en la mesa.', 'Commence par « El libro… ».=Start with “El libro…”.', 'El libro está en la mesa.'),
    di('Hay una plaza y la iglesia está enfrente.', 'Il y a une place et l’église est en face.', 'There’s a square and the church is opposite.'));
  plus('a1-adjetivos',
    ch('Es una mujer ___.', 'C’est une femme travailleuse.', 'She’s a hard-working woman.', 'trabajadora', 'trabajador', 'trabajadores'),
    pa('alto=bajo', 'grande=pequeño', 'nuevo=viejo', 'barato=caro'),
    tri('Change au féminin=Changes in the feminine', 'Ne change pas=Doesn’t change', 'rojo|español|simpático', 'verde|inteligente|azul'),
    er('Mis zapatos son {negro>negros}.', 'Mes chaussures sont noires.', 'My shoes are black.'),
    tf('un chico alemán', FEM, 'una chica alemana'),
    di('Vivo en una casa vieja y tranquila.', 'Je vis dans une maison vieille et calme.', 'I live in a quiet old house.'));
  plus('a1-lugar',
    ch('El perro duerme ___ la cama.', 'Le chien dort sous le lit.', 'The dog sleeps under the bed.', 'debajo de', 'debajo', 'bajo de'),
    pa('encima=debajo', 'delante=detrás', 'dentro=fuera', 'cerca=lejos'),
    tri('Avec « de »=With “de”', 'Sans « de »=Without “de”', 'al lado|enfrente|a la derecha', 'en|sobre|entre'),
    er('El cine está al lado {de>del} hotel.', 'Le cinéma est à côté de l’hôtel.', 'The cinema is next to the hotel.'),
    tf('La silla está delante de la mesa.', 'Dis le contraire.=Say the opposite.', 'La silla está detrás de la mesa.'),
    di('El parque está cerca de mi casa.', 'Le parc est près de chez moi.', 'The park is near my house.'));
  plus('a1-frecuencia',
    ch('No voy ___ al teatro.', 'Je ne vais jamais au théâtre.', 'I never go to the theatre.', 'nunca', 'siempre', 'a menudo'),
    pa('siempre=toujours=always', 'a menudo=souvent=often', 'a veces=parfois=sometimes', 'casi nunca=presque jamais=hardly ever'),
    tri('Souvent=Often', 'Rarement=Rarely', 'todos los días|a menudo|cada mañana', 'casi nunca|una vez al año|raramente'),
    er('Voy al cine una {ves>vez} al mes.', 'Je vais au cinéma une fois par mois.', 'I go to the cinema once a month.'),
    tf('Nunca bebo café.', 'Commence par « No… ».=Start with “No…”.', 'No bebo nunca café.', 'No bebo café nunca.'),
    di('Los lunes siempre me levanto temprano.', 'Le lundi, je me lève toujours tôt.', 'On Mondays I always get up early.'));

  // ------------------------------------------------------------------ A2
  plus('a2-irregulares',
    ch('Los niños ___ con los abuelos.', 'Les enfants jouent avec les grands-parents.', 'The children play with their grandparents.', 'juegan', 'jugan', 'jogan'),
    pa('poder=puedo', 'pedir=pido', 'conocer=conozco', 'hacer=hago'),
    tri('e → ie', 'o → ue', 'pensar|querer|empezar', 'dormir|contar|volver'),
    er('Yo no {conoco>conozco} esta ciudad.', 'Je ne connais pas cette ville.', 'I don’t know this city.'),
    tf('Nosotros volvemos tarde.', 'Remplace « nosotros » par « yo ».=Replace “nosotros” with “yo”.', 'Yo vuelvo tarde.', 'Vuelvo tarde.'),
    di('Siempre pido lo mismo en este bar.', 'Je commande toujours la même chose dans ce bar.', 'I always order the same thing in this bar.'));
  plus('a2-reflexivos',
    ch('Mañana tengo que ___ temprano.', 'Demain, je dois me lever tôt.', 'I have to get up early tomorrow.', 'levantarme', 'levantarse', 'levanto'),
    pa('yo=me ducho', 'tú=te duchas', 'nosotros=nos duchamos', 'vosotros=os ducháis'),
    tri('Le matin=In the morning', 'Le soir=In the evening', 'despertarse|vestirse|peinarse', 'desnudarse|acostarse|dormirse'),
    er('Mis hermanos {me>se} levantan tarde.', 'Mes frères se lèvent tard.', 'My brothers get up late.'),
    tf('Me acuesto a las once.', 'Remplace « yo » par « nosotros ».=Change “yo” to “nosotros”.', 'Nos acostamos a las once.', 'Nosotros nos acostamos a las once.'),
    di('Me ducho, me visto y salgo de casa.', 'Je me douche, je m’habille et je sors de chez moi.', 'I shower, get dressed and leave the house.'));
  plus('a2-indefinido',
    ch('Anoche ___ una película muy buena.', 'Hier soir, j’ai vu un très bon film.', 'Last night I saw a very good film.', 'vi', 'veía', 'veo'),
    pa('tener=tuve', 'decir=dije', 'poner=puse', 'venir=vine'),
    tri('Présent=Present', 'Passé=Past', 'hablo|come|salen', 'hablé|comió|salieron'),
    er('El lunes {hací>hice} la compra.', 'Lundi, j’ai fait les courses.', 'On Monday I did the shopping.'),
    tf('Compro un regalo para Luis.', PASSE, 'Compré un regalo para Luis.'),
    di('La semana pasada estuvimos en Granada.', 'La semaine dernière, nous étions à Grenade.', 'Last week we were in Granada.'));
  plus('a2-imperfecto',
    ch('Antes mis tíos ___ una tienda.', 'Avant, mon oncle et ma tante avaient un magasin.', 'My aunt and uncle used to have a shop.', 'tenían', 'tuvieron', 'tienen'),
    pa('ser=era', 'ir=iba', 'ver=veía', 'hablar=hablaba'),
    tri('Imperfecto', 'Indefinido', 'cantaba|vivíamos|eran', 'canté|vivieron|fueron'),
    er('De niño yo {iva>iba} al río cada verano.', 'Enfant, j’allais à la rivière chaque été.', 'As a child I went to the river every summer.'),
    tf('Mi abuelo es pescador.', IMP, 'Mi abuelo era pescador.'),
    di('Cuando era pequeña, vivía cerca del mar.', 'Quand j’étais petite, je vivais près de la mer.', 'When I was little, I lived near the sea.'));
  plus('a2-futuro',
    ch('Esta noche ___ a cenar con mis primos.', 'Ce soir, je vais dîner avec mes cousins.', 'Tonight I’m going to have dinner with my cousins.', 'voy', 'iré', 'fui'),
    pa('tener=tendré', 'salir=saldré', 'hacer=haré', 'decir=diré'),
    tri('Futur régulier=Regular future', 'Futur irrégulier=Irregular future', 'comeré|viajaré|seré', 'podré|querré|vendré'),
    er('Mañana {teneré>tendré} más tiempo.', 'Demain, j’aurai plus de temps.', 'Tomorrow I’ll have more time.'),
    tf('Voy a hablar con ella.', 'Mets au futur simple.=Use the simple future.', 'Hablaré con ella.'),
    di('El sábado haremos una fiesta en el jardín.', 'Samedi, nous ferons une fête dans le jardin.', 'On Saturday we’ll have a party in the garden.'));
  plus('a2-por-para',
    ch('Salimos ___ Lima mañana por la mañana.', 'Nous partons pour Lima demain matin.', 'We leave for Lima tomorrow morning.', 'para', 'por', 'de'),
    pa('por la noche=le soir=at night', 'por ejemplo=par exemple=for example', 'para siempre=pour toujours=for ever', 'por fin=enfin=at last'),
    tri('por', 'para', 'Gracias ___ venir|Te llamo ___ teléfono|Paseo ___ el parque', 'Estudio ___ aprender|Es bueno ___ la salud|El trabajo es ___ el lunes'),
    er('Gracias {para>por} tu ayuda.', 'Merci pour ton aide.', 'Thanks for your help.'),
    tf('Este regalo es de mi madre.', 'Dis que le cadeau est destiné à ma mère.=Say the present is intended for my mother.', 'Este regalo es para mi madre.'),
    di('Trabajo por la mañana para pagar mis estudios.', 'Je travaille le matin pour payer mes études.', 'I work in the morning to pay for my studies.'));
  plus('a2-comparar',
    ch('Tengo ___ trabajo como tú.', 'J’ai autant de travail que toi.', 'I have as much work as you.', 'tanto', 'tan', 'más'),
    pa('bueno=mejor', 'malo=peor', 'grande=mayor', 'pequeño=menor'),
    tri('tan … como', 'tanto … como', 'alto|rápido|caro', 'dinero|frío|tiempo'),
    er('Mi prima es más joven {de>que} yo.', 'Ma cousine est plus jeune que moi.', 'My cousin is younger than me.'),
    tf('Ana es más alta que Luis.', 'Dis la même chose en commençant par « Luis… » avec « menos ».=Say the same starting with “Luis…” and using “menos”.', 'Luis es menos alto que Ana.'),
    di('Esta calle es la más bonita del barrio.', 'Cette rue est la plus jolie du quartier.', 'This street is the prettiest in the neighbourhood.'));
  plus('a2-gerundio',
    ch('Marta está ___ una carta.', 'Marta est en train d’écrire une lettre.', 'Marta is writing a letter.', 'escribiendo', 'escribir', 'escribida'),
    pa('leer=leyendo', 'decir=diciendo', 'dormir=durmiendo', 'ir=yendo'),
    tri('Gérondif régulier=Regular gerund', 'Gérondif irrégulier=Irregular gerund', 'hablando|comiendo|saliendo', 'pidiendo|oyendo|muriendo'),
    er('Los vecinos están {dormiendo>durmiendo}.', 'Les voisins sont en train de dormir.', 'The neighbours are sleeping.'),
    tf('Preparo la cena.', 'Dis que c’est en cours, avec « estar ».=Say it’s happening now, with “estar”.', 'Estoy preparando la cena.'),
    di('Los niños están jugando en el patio.', 'Les enfants jouent dans la cour.', 'The children are playing in the yard.'));
  plus('a2-duracion',
    ch('___ cinco años que no fumo.', 'Ça fait cinq ans que je ne fume pas.', 'I haven’t smoked for five years.', 'Hace', 'Desde', 'Llevo'),
    pa('desde=2015', 'desde hace=tres meses', 'hasta=mañana', 'durante=toda la clase'),
    tri('desde', 'desde hace', 'el lunes|enero|las ocho', 'dos días|un año|mucho tiempo'),
    er('Trabajo aquí {desde>desde hace} seis meses.', 'Je travaille ici depuis six mois.', 'I’ve worked here for six months.'),
    tf('Estudio francés desde hace un año.', 'Récris avec « llevar » + gérondif.=Rewrite with “llevar” + gerund.', 'Llevo un año estudiando francés.'),
    di('Llevamos dos horas esperando el tren.', 'Nous attendons le train depuis deux heures.', 'We’ve been waiting for the train for two hours.'));
  plus('a2-muy-mucho',
    ch('Tu hermano canta muy ___.', 'Ton frère chante très bien.', 'Your brother sings very well.', 'bien', 'bueno', 'buen'),
    pa('mucho=ruido', 'mucha=paciencia', 'muchos=problemas', 'muchas=ideas'),
    tri('muy', 'mucho', 'cansado|lejos|bien', 'calor|más|trabajo'),
    er('Hoy hace {muy>mucho} calor.', 'Aujourd’hui, il fait très chaud.', 'It’s very hot today.'),
    tf('Hay mucho ruido.', 'Remplace « ruido » par « personas ».=Replace “ruido” with “personas”.', 'Hay muchas personas.'),
    di('Este libro es muy bueno y tiene muchas fotos.', 'Ce livre est très bon et il a beaucoup de photos.', 'This book is very good and has lots of photos.'));
  plus('a2-contraste-pasado',
    ch('Cuando ___ a casa, no había nadie.', 'Quand je suis arrivé à la maison, il n’y avait personne.', 'When I got home, there was nobody there.', 'llegué', 'llegaba', 'llego'),
    pa('ayer=fui al mercado', 'siempre=iba al mercado', 'mientras=yo dormía', 'de repente=sonó el teléfono'),
    tri('Le décor=Background', 'L’action=Action', 'hacía sol|era tarde|yo leía', 'entró un hombre|sonó el timbre|grité'),
    er('Ayer {iba>fui} al dentista a las cinco.', 'Hier, je suis allé chez le dentiste à cinq heures.', 'Yesterday I went to the dentist at five.'),
    tf('Llueve y salgo sin paraguas.', 'Mets au passé : le décor à l’imparfait, l’action à l’indefinido.=Put in the past: background in the imperfect, action in the preterite.', 'Llovía y salí sin paraguas.'),
    di('Era de noche cuando llegamos al pueblo.', 'Il faisait nuit quand nous sommes arrivés au village.', 'It was night when we arrived in the village.'));
  plus('a2-obligacion',
    ch('En clase ___ que apagar el móvil.', 'En classe, il faut éteindre son portable.', 'In class you have to switch off your phone.', 'hay', 'tiene', 'debe'),
    pa('Hay que esperar=Il faut attendre=One has to wait', 'Tengo que esperar=Je dois attendre=I have to wait', 'No debes esperar=Tu ne dois pas attendre=You mustn’t wait', 'Necesito esperar=J’ai besoin d’attendre=I need to wait'),
    tri('Pour tout le monde=For everyone', 'Pour une personne précise=For someone in particular', 'hay que pagar|es necesario pagar|se debe pagar', 'tienes que pagar|debo pagar|Ana necesita pagar'),
    er('Tengo {de>que} llamar a mi jefa.', 'Je dois appeler ma cheffe.', 'I have to call my boss.'),
    tf('Debes estudiar más.', 'Dis la même chose avec « tener que ».=Say the same with “tener que”.', 'Tienes que estudiar más.'),
    di('Hay que llegar media hora antes.', 'Il faut arriver une demi-heure avant.', 'You have to arrive half an hour early.'));
  plus('a2-a-personal',
    ch('No conozco ___ nadie aquí.', 'Je ne connais personne ici.', 'I don’t know anybody here.', 'a', 'de', 'con'),
    pa('Busco a mi perro=Je cherche mon chien=I’m looking for my dog', 'Busco un perro=Je voudrais trouver un chien, n’importe lequel=I want to find a dog, any dog', 'Espero a Ana=J’attends Ana=I’m waiting for Ana', 'Espero el tren=J’attends le train=I’m waiting for the train'),
    tri('Avec « a »=With “a”', 'Sans « a »=Without “a”', 'mi madre|el médico|nuestra vecina', 'la televisión|un taxi|las llaves'),
    er('Visito {mis>a mis} tíos en Navidad.', 'Je rends visite à mon oncle et ma tante à Noël.', 'I visit my aunt and uncle at Christmas.'),
    tf('Veo el mar desde la ventana.', 'Remplace « el mar » par « el vecino ».=Replace “el mar” with “el vecino”.', 'Veo al vecino desde la ventana.'),
    di('Voy a llamar a mi abuela esta tarde.', 'Je vais appeler ma grand-mère cet après-midi.', 'I’m going to call my grandmother this afternoon.'));
  plus('a2-soler',
    ch('Los domingos ___ comer en familia.', 'Le dimanche, nous mangeons d’habitude en famille.', 'On Sundays we usually eat as a family.', 'solemos', 'suelemos', 'solimos'),
    pa('yo=suelo', 'tú=sueles', 'nosotros=solemos', 'ellos=suelen'),
    tri('Aujourd’hui=Nowadays', 'Autrefois=In the past', 'suelo nadar|suelen salir|solemos cocinar', 'solía nadar|solían salir|solíamos cocinar'),
    er('Mi vecina {sole>suele} pasear por la noche.', 'Ma voisine se promène d’habitude le soir.', 'My neighbour usually goes for a walk at night.'),
    tf('Normalmente ceno a las nueve.', 'Dis la même chose avec « soler ».=Say the same with “soler”.', 'Suelo cenar a las nueve.'),
    di('Antes solía correr por la playa.', 'Avant, j’avais l’habitude de courir sur la plage.', 'I used to run along the beach.'));
})();
