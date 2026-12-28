// =====================================================================
//  Scènes jouées après chaque leçon. Troupe : modules/nico.js (M.TROUPE).
//  E('id de la leçon', 'décor', 'deux personnages', titre fr, titre en, `répliques`)
//  Une réplique par ligne :
//    L Texte|traduction fr|translation en
//    L > bonne / mauvaise / mauvaise|fr|en            à toi de choisir
//    L > bonne / mauvaise / mauvaise|fr|en|pourquoi|why   explication imposée
// =====================================================================
(function () {
  const S = window.ESCENAS = window.ESCENAS || {};
  const E = window.ESCENA = (id, decor, qui, fr, en, texte) => {
    S[id] = {
      decor, qui: [...qui], titre: { fr, en },
      rep: texte.trim().split('\n').map((l) => {
        const [a, f, e, pf, pe] = l.trim().split('|'), q = a[0], reste = a.slice(2);
        const r = { qui: q, fr: f, en: e };
        if (reste.startsWith('> ')) { r.choix = reste.slice(2).split(' / '); r.es = r.choix[0]; } else r.es = reste;
        if (pf) r.pq = { fr: pf, en: pe };
        return r;
      }),
    };
  };

  // ------------------------------------------------------------------- A1
  E('a1-saludos', 'cafe', 'LM', 'Le café de quelqu’un d’autre', 'Somebody else’s coffee', `
L ¡Buenos días! ¿Cómo te llamas?|Bonjour ! Comment t’appelles-tu ?|Good morning! What’s your name?
M > Me llamo Mateo. ¿Y tú? / Mi llamo Mateo. ¿Y tú? / Me llama Mateo. ¿Y tú?|Je m’appelle Mateo. Et toi ?|My name is Mateo. And you?
L Soy Lucía. Encantada. ¿De dónde eres?|Je suis Lucía. Enchantée. Tu viens d’où ?|I’m Lucía. Nice to meet you. Where are you from?
M > Soy de México. / Soy en México. / Estoy de México.|Je viens du Mexique.|I’m from Mexico.
L Perfecto. Aquí tienes: un café para… Marta.|Parfait. Voilà : un café pour… Marta.|Perfect. Here you go: a coffee for… Marta.
M Mucho gusto. Hoy me llamo Marta.|Enchanté. Aujourd’hui, je m’appelle Marta.|Nice to meet you. Today my name is Marta.`);
  E('a1-pronunciacion', 'clase', 'CT', 'Le chien de Tomás', 'Tomás’s dog', `
C Tomás, ¿cómo se escribe «perro»?|Tomás, comment s’écrit « perro » ?|Tomás, how do you spell “perro”?
T > Pe, e, erre, erre, o. / Pe, e, ere, o. / Be, e, erre, erre, o.|P, e, double r, o.|P, e, double r, o.|Avec un seul r, c’est « pero » (mais). « perro » s’écrit avec p et deux r.|With one r it’s “pero” (but). “perro” is spelt with p and two r’s.
C ¡Muy bien! Y «pero», con una erre, ¿qué es?|Très bien ! Et « pero », avec un seul r, c’est quoi ?|Very good! And “pero”, with one r, what is it?
T Un perro pequeño.|Un petit chien.|A small dog.
C ¡No, Tomás! ¿Y qué letra tiene «niño»?|Mais non, Tomás ! Et quelle lettre a « niño » ?|No, Tomás! And what letter is in “niño”?
T > La eñe, como en «España». / La ene, como en «España». / La hache, como en «España».|Le ñ, comme dans « España ».|The ñ, as in “España”.`);
  E('a1-genero', 'tienda', 'SP', 'La, le, les', 'The right little word', `
S Buenas tardes. Quiero comprar una mesa.|Bonjour. Je veux acheter une table.|Good afternoon. I want to buy a table.
P > Tengo la mesa perfecta. / Tengo el mesa perfecta. / Tengo la mesa perfecto.|J’ai la table parfaite.|I have the perfect table.
S ¿Y los libros? ¿También son para vender?|Et les livres ? Ils sont aussi à vendre ?|And the books? Are they for sale too?
P Sí. Los libros, las sillas, el gato…|Oui. Les livres, les chaises, le chat…|Yes. The books, the chairs, the cat…
S > ¿El gato? ¡Es un problema! / ¿La gato? ¡Es un problema! / ¿El gato? ¡Es una problema!|Le chat ? C’est un problème !|The cat? That’s a problem!
P No, no: es un gato. El problema es mi suegra.|Non, non : c’est un chat. Le problème, c’est ma belle-mère.|No, no: it’s a cat. The problem is my mother-in-law.`);
  E('a1-ser-estar', 'casa', 'LD', 'Où est Diego ?', 'Where is Diego?', `
L Hola, Diego. ¿Dónde estás?|Salut, Diego. Où es-tu ?|Hi, Diego. Where are you?
D > Estoy en casa. / Soy en casa. / Hay en casa.|Je suis à la maison.|I’m at home.
L ¿Estás enfermo?|Tu es malade ?|Are you ill?
D > No, estoy cansado. / No, soy cansado. / No, tengo cansado.|Non, je suis fatigué.|No, I’m tired.
L Diego, son las seis y hoy es tu concierto.|Diego, il est six heures et ton concert est aujourd’hui.|Diego, it’s six o’clock and your concert is today.
D Entonces soy un músico… muy nervioso.|Alors je suis un musicien… très nerveux.|Then I’m a… very nervous musician.`);
  E('a1-presente', 'parque', 'VT', 'Un métier dangereux', 'A dangerous job', `
T Hola. ¿Usted trabaja aquí?|Bonjour. Vous travaillez ici ?|Hello. Do you work here?
V > No, trabajo en un hospital. / No, trabaja en un hospital. / No, trabajar en un hospital.|Non, je travaille dans un hôpital.|No, I work in a hospital.
T Yo también trabajo.|Moi aussi, je travaille.|I work too.
V ¿Tú? ¿Y qué haces?|Toi ? Et tu fais quoi ?|You? And what do you do?
T > Como los pasteles de mi abuela. / Come los pasteles de mi abuela. / Comes los pasteles de mi abuela.|Je mange les gâteaux de ma grand-mère.|I eat my grandmother’s cakes.
V Uf. Es un trabajo muy duro.|Ouf. C’est un travail très dur.|Phew. That’s a very hard job.`);
  E('a1-gustar', 'cocina', 'CM', 'Le plat de Doña Carmen', 'Doña Carmen’s dish', `
C ¿Te gusta el pescado, hijo?|Tu aimes le poisson, mon petit ?|Do you like fish, dear?
M > Sí, me gusta mucho. / Sí, yo gusto mucho. / Sí, me gusto mucho.|Oui, j’aime beaucoup.|Yes, I like it a lot.
C ¿Y las verduras?|Et les légumes ?|And vegetables?
M > También me gustan. / También me gusta. / También yo gusto.|Je les aime aussi.|I like them too.
C ¡Qué bien! Porque hoy solo hay chocolate.|Tant mieux ! Parce qu’aujourd’hui il n’y a que du chocolat.|Great! Because today there’s only chocolate.
M Doña Carmen, me encanta su cocina.|Doña Carmen, j’adore votre cuisine.|Doña Carmen, I love your cooking.`);
  E('a1-numeros', 'estacion', 'SP', 'Le train de trois heures', 'The three o’clock train', `
S Perdone, ¿qué hora es?|Pardon, quelle heure est-il ?|Excuse me, what time is it?
P > Son las tres menos cinco. / Es las tres menos cinco. / Son los tres menos cinco.|Il est trois heures moins cinq.|It’s five to three.
S ¡Qué bien! Mi tren sale a las tres.|Super ! Mon train part à trois heures.|Great! My train leaves at three.
P ¿A las tres de hoy?|Trois heures aujourd’hui ?|Three o’clock today?
S > Sí, el doce de mayo. / Sí, el doce mayo. / Sí, en doce de mayo.|Oui, le douze mai.|Yes, the twelfth of May.
P Hoy es trece, señorita. Pero hay café.|Aujourd’hui, on est le treize, mademoiselle. Mais il y a du café.|Today is the thirteenth, miss. But there’s coffee.`);
  E('a1-posesivos', 'casa', 'TC', 'À qui est ce gâteau ?', 'Whose cake is this?', `
C ¿De quién es este pastel?|À qui est ce gâteau ?|Whose cake is this?
T > Es mi pastel, abuela. / Es mis pastel, abuela. / Es mío pastel, abuela.|C’est mon gâteau, mamie.|It’s my cake, Grandma.
C ¿Y esa boca con chocolate?|Et cette bouche pleine de chocolat ?|And that mouth covered in chocolate?
T Esta boca es de mi hermano.|Cette bouche est à mon frère.|This mouth is my brother’s.
C Tú no tienes hermanos.|Tu n’as pas de frère.|You don’t have a brother.
T > Entonces es de nuestro gato. / Entonces es de nuestra gato. / Entonces es de nuestros gato.|Alors elle est à notre chat.|Then it’s our cat’s.`);
  E('a1-preguntas', 'calle', 'VD', 'Trop de questions', 'Too many questions', `
D Perdona, ¿dónde está el Café Ñ?|Pardon, où est le Café Ñ ?|Excuse me, where is Café Ñ?
V Cerca. ¿Por qué preguntas?|Tout près. Pourquoi tu demandes ?|Nearby. Why do you ask?
D > Porque tengo una cita. / Por qué tengo una cita. / Para que tengo una cita.|Parce que j’ai un rendez-vous.|Because I have a date.
V ¿Con quién? ¿A qué hora? ¿Cuántos años tiene?|Avec qui ? À quelle heure ? Quel âge a-t-elle ?|Who with? At what time? How old is she?
D > ¿Cómo te llamas? ¿Eres policía? / ¿Qué te llamas? ¿Eres policía? / ¿Quién te llamas? ¿Eres policía?|Comment tu t’appelles ? Tu es policière ?|What’s your name? Are you a police officer?
V Me llamo Valeria. Soy tu cita.|Je m’appelle Valeria. Ton rendez-vous, c’est moi.|My name is Valeria. I’m your date.`);
  E('a1-tener', 'noche', 'TL', 'Tomás ne dort pas', 'Tomás can’t sleep', `
T Lucía, tengo hambre.|Lucía, j’ai faim.|Lucía, I’m hungry.
L Son las once. ¿No tienes sueño?|Il est onze heures. Tu n’as pas sommeil ?|It’s eleven o’clock. Aren’t you sleepy?
T > No, tengo miedo. / No, soy miedo. / No, estoy miedo.|Non, j’ai peur.|No, I’m scared.
L ¿De qué tienes miedo?|De quoi as-tu peur ?|What are you scared of?
T De mi hambre. ¡Es muy grande!|De ma faim. Elle est énorme !|Of my hunger. It’s huge!
L > Tienes razón. Vamos a la cocina. / Eres razón. Vamos a la cocina. / Estás razón. Vamos a la cocina.|Tu as raison. Allons dans la cuisine.|You’re right. Let’s go to the kitchen.`);
  E('a1-hay', 'calle', 'SM', 'La pharmacie introuvable', 'The missing pharmacy', `
S Perdona, ¿hay una farmacia por aquí?|Pardon, il y a une pharmacie par ici ?|Excuse me, is there a pharmacy around here?
M > Sí, hay una en la plaza. / Sí, está una en la plaza. / Sí, es una en la plaza.|Oui, il y en a une sur la place.|Yes, there’s one in the square.
S ¿Y dónde está la plaza?|Et où est la place ?|And where is the square?
M > La plaza está al lado del museo. / La plaza hay al lado del museo. / La plaza es al lado del museo.|La place est à côté du musée.|The square is next to the museum.
S ¿Y el museo?|Et le musée ?|And the museum?
M Al lado de la farmacia.|À côté de la pharmacie.|Next to the pharmacy.`);
  E('a1-adjetivos', 'museo', 'CP', 'Un tableau original', 'An original painting', `
C ¡Qué cuadro tan bonito!|Quel joli tableau !|What a pretty painting!
P > Es una pintura muy moderna. / Es una pintura muy moderno. / Es una moderna pintura muy.|C’est une peinture très moderne.|It’s a very modern painting.
C Los colores son fantásticos: rojo, blanco…|Les couleurs sont fantastiques : du rouge, du blanc…|The colours are fantastic: red, white…
P > Sí, y las letras son grandes. / Sí, y las letras son grande. / Sí, y las letras es grandes.|Oui, et les lettres sont grandes.|Yes, and the letters are big.
C ¿Qué letras? A ver… «Salida».|Quelles lettres ? Voyons… « Sortie ».|What letters? Let’s see… “Exit”.
P Una obra simple, pero útil.|Une œuvre simple, mais utile.|A simple work, but a useful one.`);
  E('a1-lugar', 'casa', 'TP', 'Les lunettes de Don Pepe', 'Don Pepe’s glasses', `
P ¿Dónde están mis gafas?|Où sont mes lunettes ?|Where are my glasses?
T ¿Están debajo del sofá?|Elles sont sous le canapé ?|Are they under the sofa?
P > No, debajo del sofá está el gato. / No, debajo el sofá está el gato. / No, debajo de sofá está el gato.|Non, sous le canapé, il y a le chat.|No, the cat is under the sofa.
T ¿Encima de la mesa? ¿Detrás de la puerta?|Sur la table ? Derrière la porte ?|On the table? Behind the door?
P Tampoco. ¡Sin gafas no veo nada!|Non plus. Sans lunettes, je ne vois rien !|Not there either. I can’t see a thing without them!
T > Don Pepe, están en su cabeza. / Don Pepe, están a su cabeza. / Don Pepe, son en su cabeza.|Don Pepe, elles sont sur votre tête.|Don Pepe, they’re on your head.`);
  E('a1-frecuencia', 'parque', 'VD', 'Un grand sportif', 'A great sportsman', `
V ¿Haces deporte, Diego?|Tu fais du sport, Diego ?|Do you do any sport, Diego?
D > Sí, siempre corro por la mañana. / Sí, corro nunca por la mañana. / Sí, siempre correr por la mañana.|Oui, je cours toujours le matin.|Yes, I always run in the morning.
V ¿Todos los días?|Tous les jours ?|Every day?
D De lunes a viernes, detrás del autobús.|Du lundi au vendredi, derrière le bus.|Monday to Friday, after the bus.
V ¿Y los fines de semana?|Et le week-end ?|And at weekends?
D > Nunca corro: no hay autobús. / Corro nunca: no hay autobús. / Nunca no corro: no hay autobús.|Je ne cours jamais : il n’y a pas de bus.|I never run: there’s no bus.`);
  E('a1-ir-a', 'playa', 'ST', 'Le programme de la journée', 'The plan for the day', `
S ¡Por fin, la playa! ¿Qué vas a hacer?|Enfin, la plage ! Qu’est-ce que tu vas faire ?|The beach at last! What are you going to do?
T > Voy a nadar todo el día. / Voy nadar todo el día. / Voy a nado todo el día.|Je vais nager toute la journée.|I’m going to swim all day.
S Yo voy a leer. ¿Y después?|Moi, je vais lire. Et après ?|I’m going to read. And then?
T Después vamos a comer un helado enorme.|Ensuite, on va manger une énorme glace.|Then we’re going to eat a huge ice cream.
S Tomás, mira el cielo.|Tomás, regarde le ciel.|Tomás, look at the sky.
T > ¡Va a llover! ¡El helado, rápido! / ¡Va llover! ¡El helado, rápido! / ¡Vas a llover! ¡El helado, rápido!|Il va pleuvoir ! La glace, vite !|It’s going to rain! The ice cream, quick!`);
  E('a1-querer-poder', 'cafe', 'LP', 'Un café compliqué', 'A complicated coffee', `
L Hola, don Pepe. ¿Qué quiere tomar?|Bonjour, Don Pepe. Que voulez-vous prendre ?|Hello, Don Pepe. What would you like?
P > Quiero un café sin café. / Quero un café sin café. / Quiere un café sin café.|Je veux un café sans café.|I want a coffee without coffee.
L ¿Prefiere un té?|Vous préférez un thé ?|Would you prefer a tea?
P No. ¿Puede poner leche, sin leche?|Non. Vous pouvez mettre du lait, sans lait ?|No. Can you add milk, without milk?
L > Puedo darle un vaso de agua. / Podo darle un vaso de agua. / Puedo a darle un vaso de agua.|Je peux vous donner un verre d’eau.|I can give you a glass of water.
P ¡Perfecto! Pero caliente.|Parfait ! Mais chaude.|Perfect! But hot.`);
  E('a1-saber-conocer', 'fiesta', 'VM', 'La célébrité', 'The celebrity', `
V ¿Conoces a esa mujer?|Tu connais cette femme ?|Do you know that woman?
M > No la conozco, pero sé quién es. / No la sé, pero conozco quién es. / No la conoco, pero sé quién es.|Je ne la connais pas, mais je sais qui c’est.|I don’t know her, but I know who she is.|« conocer » (conozco) : une personne ; « saber » (sé) : une information.|“conocer” (conozco): a person; “saber” (sé): a piece of information.
V ¿Ah, sí? ¿Es famosa?|Ah oui ? Elle est célèbre ?|Oh yes? Is she famous?
M Mucho. Sabe cantar, bailar y cocinar.|Très. Elle sait chanter, danser et cuisiner.|Very. She can sing, dance and cook.
V ¿Y sabes su número de teléfono?|Et tu connais son numéro de téléphone ?|And do you know her phone number?
M > Sí, lo sé: es mi madre. / Sí, lo conozco: es mi madre. / Sí, lo sabo: es mi madre.|Oui, je le connais : c’est ma mère.|Yes, I do: she’s my mother.|Un numéro est une information : « saber ». « Je sais » se dit « sé ».|A number is information: “saber”. “I know” is “sé”.`);
  E('a1-tambien-tampoco', 'parque', 'LD', 'Âmes sœurs', 'Soulmates', `
L Me gustan los perros.|J’aime les chiens.|I like dogs.
D > A mí también. / A mí tampoco. / Yo también gusto.|Moi aussi.|Me too.
L No me gusta el fútbol.|Je n’aime pas le foot.|I don’t like football.
D > A mí tampoco. / A mí también. / Yo no tampoco.|Moi non plus.|Me neither.
L ¿Ya tienes novia?|Tu as déjà une petite amie ?|Do you already have a girlfriend?
D Todavía no. ¿Y tú?|Pas encore. Et toi ?|Not yet. And you?
L Yo ya tengo un perro. Es suficiente.|Moi, j’ai déjà un chien. Ça suffit.|I already have a dog. That’s enough.`);

  // ------------------------------------------------------------------- A2
  E('a2-irregulares', 'oficina', 'SP', 'Le collègue parfait', 'The perfect colleague', `
S Don Pepe, ¿a qué hora empieza la reunión?|Don Pepe, à quelle heure commence la réunion ?|Don Pepe, what time does the meeting start?
P > Empieza a las diez, pero yo duermo hasta las once. / Empeza a las diez, pero yo dormo hasta las once. / Empieza a las diez, pero yo dormo hasta las once.|Elle commence à dix heures, mais moi je dors jusqu’à onze heures.|It starts at ten, but I sleep until eleven.
S ¿Duerme en la oficina?|Vous dormez au bureau ?|You sleep in the office?
P Tengo una silla excelente.|J’ai une excellente chaise.|I have an excellent chair.
S ¿Y qué hace si viene el jefe?|Et que faites-vous si le chef arrive ?|And what do you do if the boss comes?
P > Cierro los ojos y digo que pienso. / Cerro los ojos y digo que penso. / Cierro los ojos y dico que pienso.|Je ferme les yeux et je dis que je réfléchis.|I close my eyes and say I’m thinking.`);
  E('a2-reflexivos', 'casa', 'CT', 'La salle de bains', 'The bathroom', `
C Tomás, ¿te lavas los dientes?|Tomás, tu te laves les dents ?|Tomás, are you brushing your teeth?
T > Sí, me lavo los dientes ahora. / Sí, lavo mis dientes ahora. / Sí, se lavo los dientes ahora.|Oui, je me lave les dents maintenant.|Yes, I’m brushing my teeth now.
C No oigo el agua.|Je n’entends pas l’eau.|I can’t hear the water.
T Es que me ducho en silencio.|C’est que je me douche en silence.|It’s because I shower in silence.
C ¿Te duchas o te lavas los dientes?|Tu te douches ou tu te laves les dents ?|Are you showering or brushing your teeth?
T > Me acuesto, abuela. ¡Buenas noches! / Acuesto, abuela. ¡Buenas noches! / Me acosto, abuela. ¡Buenas noches!|Je me couche, mamie. Bonne nuit !|I’m going to bed, Grandma. Good night!`);
  E('a2-indefinido', 'cafe', 'LM', 'Le week-end de Mateo', 'Mateo’s weekend', `
L ¿Qué hiciste ayer?|Qu’est-ce que tu as fait hier ?|What did you do yesterday?
M > Fui al cine con Sofía. / Iba al cine con Sofía ayer una vez. / Voy al cine con Sofía ayer.|Je suis allé au cinéma avec Sofía.|I went to the cinema with Sofía.|Une action terminée, à un moment précis (hier) : passé simple, « fui ».|A finished action at a set time (yesterday): preterite, “fui”.
L ¿Y qué película visteis?|Et quel film avez-vous vu ?|And what film did you see?
M No sé. Me dormí en los anuncios.|Je ne sais pas. Je me suis endormi pendant les pubs.|I don’t know. I fell asleep during the adverts.
L ¿Y qué dijo Sofía?|Et qu’a dit Sofía ?|And what did Sofía say?
M > No dijo nada: también durmió. / No deció nada: también durmió. / No dijo nada: también dormió.|Elle n’a rien dit : elle a dormi aussi.|She said nothing: she slept too.`);
  E('a2-imperfecto', 'parque', 'PC', 'Quand nous étions jeunes', 'When we were young', `
P Cuando era joven, venía aquí todos los días.|Quand j’étais jeune, je venais ici tous les jours.|When I was young, I used to come here every day.
C > Yo también. Me sentaba en ese banco. / Yo también. Me senté en ese banco todos los días. / Yo también. Me sento en ese banco.|Moi aussi. Je m’asseyais sur ce banc.|So did I. I used to sit on that bench.
P En ese banco había una chica muy guapa.|Sur ce banc, il y avait une très jolie fille.|There was a very pretty girl on that bench.
C ¿Y por qué nunca le hablaste?|Et pourquoi tu ne lui as jamais parlé ?|And why did you never talk to her?
P > Porque era muy tímido. / Porque fui muy tímido siempre. / Porque estaba muy tímido.|Parce que j’étais très timide.|Because I was very shy.|Une description dans le passé : imparfait de « ser », « era ».|Describing the past: imperfect of “ser”, “era”.
C Yo también, Pepe. Yo también.|Moi aussi, Pepe. Moi aussi.|So was I, Pepe. So was I.`);
  E('a2-futuro', 'fiesta', 'SN', 'La boule de cristal', 'The crystal ball', `
S Ñico, ¿cómo será mi futuro?|Ñico, comment sera mon avenir ?|Ñico, what will my future be like?
N > Viajarás mucho y tendrás suerte. / Viajarás mucho y tenerás suerte. / Viajas mucho y tendrá suerte.|Tu voyageras beaucoup et tu auras de la chance.|You’ll travel a lot and be lucky.
S ¿Y hablaré bien español?|Et je parlerai bien espagnol ?|And will I speak good Spanish?
N Lo hablarás perfectamente en 2027.|Tu le parleras parfaitement en 2027.|You’ll speak it perfectly in 2027.
S ¿De verdad? ¿Cómo lo sabes?|Vraiment ? Comment le sais-tu ?|Really? How do you know?
N > Porque estudiarás conmigo todos los días. / Porque estudiarías conmigo todos los días. / Porque estudiaré conmigo todos los días.|Parce que tu étudieras avec moi tous les jours.|Because you’ll study with me every day.`);
  E('a2-por-para', 'tienda', 'VP', 'Un cadeau pour qui ?', 'A present for whom?', `
P ¿Este regalo es para usted?|Ce cadeau est pour vous ?|Is this present for you?
V > No, es para mi hermana. / No, es por mi hermana. / No, es a mi hermana.|Non, il est pour ma sœur.|No, it’s for my sister.
P Muy bien. Son veinte euros por la caja.|Très bien. Ça fait vingt euros pour la boîte.|Very good. That’s twenty euros for the box.
V ¿Y qué hay dentro?|Et qu’est-ce qu’il y a dedans ?|And what’s inside?
P Nada. Por veinte euros, solo la caja.|Rien. Pour vingt euros, juste la boîte.|Nothing. For twenty euros, just the box.
V > Gracias por su sinceridad. / Gracias para su sinceridad. / Gracias de su sinceridad.|Merci pour votre sincérité.|Thank you for your honesty.`);
  E('a2-comparar', 'calle', 'TD', 'Plus fort que toi', 'Stronger than you', `
T Mi padre es más alto que tú.|Mon père est plus grand que toi.|My father is taller than you.
D > Y mi guitarra es más vieja que tú. / Y mi guitarra es más vieja de tú. / Y mi guitarra es tan vieja que tú.|Et ma guitare est plus vieille que toi.|And my guitar is older than you.
T Mi perro es el más inteligente del barrio.|Mon chien est le plus intelligent du quartier.|My dog is the cleverest in the neighbourhood.
D ¿Más inteligente que tu gato?|Plus intelligent que ton chat ?|Cleverer than your cat?
T > Mi gato es mejor: abre las puertas. / Mi gato es más bueno: abre las puertas. / Mi gato es más mejor: abre las puertas.|Mon chat est meilleur : il ouvre les portes.|My cat is better: he opens doors.
D Entonces tu gato es mejor que yo. Ayer me quedé fuera.|Alors ton chat est meilleur que moi. Hier, je suis resté dehors.|Then your cat is better than me. I got locked out yesterday.`);
  E('a2-gerundio', 'cocina', 'LM', 'Ça sent le brûlé', 'Something’s burning', `
L Mateo, ¿qué estás haciendo?|Mateo, qu’est-ce que tu es en train de faire ?|Mateo, what are you doing?
M > Estoy cocinando una paella. / Estoy cocinar una paella. / Soy cocinando una paella.|Je suis en train de cuisiner une paella.|I’m cooking a paella.
L ¿Y por qué estás leyendo el periódico?|Et pourquoi tu lis le journal ?|And why are you reading the newspaper?
M La paella se cocina sola.|La paella cuit toute seule.|Paella cooks itself.
L Mateo, está saliendo humo negro.|Mateo, il sort de la fumée noire.|Mateo, black smoke is coming out.
M > Entonces estoy pidiendo una pizza. / Entonces estoy pediendo una pizza. / Entonces estoy pedir una pizza.|Alors je suis en train de commander une pizza.|Then I’m ordering a pizza.`);
  E('a2-duracion', 'estacion', 'SC', 'Une longue attente', 'A long wait', `
S ¿Hace mucho que espera, señora?|Vous attendez depuis longtemps, madame ?|Have you been waiting long, madam?
C > Espero desde hace dos horas. / Espero desde dos horas. / Espero hace desde dos horas.|J’attends depuis deux heures.|I’ve been waiting for two hours.
S ¿Y desde cuándo vive en esta ciudad?|Et depuis quand vivez-vous dans cette ville ?|And since when have you lived in this city?
C > Vivo aquí desde 1975. / Vivo aquí desde hace 1975. / Vivo aquí hace 1975.|Je vis ici depuis 1975.|I’ve lived here since 1975.
S ¿Y el tren siempre llega tarde?|Et le train est toujours en retard ?|And is the train always late?
C No espero el tren. Espero a mi marido, que fue a comprar pan.|Je n’attends pas le train. J’attends mon mari, qui est allé acheter du pain.|I’m not waiting for the train. I’m waiting for my husband, who went to buy bread.`);
  E('a2-muy-mucho', 'cocina', 'CD', 'Encore une assiette', 'One more plate', `
C ¿Está buena la sopa?|La soupe est bonne ?|Is the soup good?
D > Está muy buena, doña Carmen. / Está mucho buena, doña Carmen. / Está muy bien buena, doña Carmen.|Elle est très bonne, Doña Carmen.|It’s very good, Doña Carmen.
C Entonces, ¡otro plato!|Alors, une autre assiette !|Then have another plate!
D Gracias, he comido mucho.|Merci, j’ai beaucoup mangé.|Thank you, I’ve eaten a lot.
C ¿Mucho? ¡Estás muy delgado!|Beaucoup ? Tu es très maigre !|A lot? You’re very thin!
D > Es verdad, tengo mucha hambre. / Es verdad, tengo muy hambre. / Es verdad, tengo mucho hambre.|C’est vrai, j’ai très faim.|It’s true, I’m very hungry.`);
  E('a2-contraste-pasado', 'noche', 'VT', 'Le monstre de la cuisine', 'The monster in the kitchen', `
T Anoche vi un monstruo.|Hier soir, j’ai vu un monstre.|Last night I saw a monster.
V ¿Sí? ¿Y qué hacías tú?|Ah oui ? Et toi, que faisais-tu ?|Really? And what were you doing?
T > Dormía cuando oí un ruido. / Dormí cuando oía un ruido. / Dormía cuando oía un ruido.|Je dormais quand j’ai entendu un bruit.|I was sleeping when I heard a noise.|L’action en cours à l’imparfait (dormía), l’événement qui l’interrompt au passé simple (oí).|The ongoing action in the imperfect (dormía), the interrupting event in the preterite (oí).
V ¿Y cómo era el monstruo?|Et comment était le monstre ?|And what was the monster like?
T > Era grande, tenía bigote y comía queso. / Fue grande, tuvo bigote y comió queso. / Es grande, tenía bigote y come queso.|Il était grand, il avait une moustache et il mangeait du fromage.|He was big, had a moustache and was eating cheese.|Pour décrire dans le passé : l’imparfait.|To describe in the past: the imperfect.
V Tomás, ese era don Pepe.|Tomás, ça, c’était Don Pepe.|Tomás, that was Don Pepe.`);
  E('a2-obligacion', 'oficina', 'SM', 'La liste des tâches', 'The to-do list', `
S Mateo, hay que terminar el informe hoy.|Mateo, il faut finir le rapport aujourd’hui.|Mateo, the report must be finished today.
M > Pero tengo que salir a las cinco. / Pero tengo de salir a las cinco. / Pero hay que salgo a las cinco.|Mais je dois partir à cinq heures.|But I have to leave at five.
S ¿Por qué?|Pourquoi ?|Why?
M Necesito descansar.|J’ai besoin de me reposer.|I need to rest.
S ¿Descansar de qué? ¡Has llegado a las cuatro!|Te reposer de quoi ? Tu es arrivé à quatre heures !|Rest from what? You got here at four!
M > No hay que exagerar. Eran las cuatro menos cinco. / No tiene que exagerar. Eran las cuatro menos cinco. / No hay de exagerar. Eran las cuatro menos cinco.|Il ne faut pas exagérer. Il était quatre heures moins cinq.|Let’s not exaggerate. It was five to four.|Obligation sans sujet précis : « hay que » + infinitif.|Obligation with no particular subject: “hay que” + infinitive.`);
  E('a2-a-personal', 'museo', 'VD', 'Je cherche quelqu’un', 'Looking for someone', `
V ¿Buscas algo?|Tu cherches quelque chose ?|Are you looking for something?
D > Busco a mi hermana. / Busco mi hermana. / Busco para mi hermana.|Je cherche ma sœur.|I’m looking for my sister.
V Yo busco un cuadro. ¿Has visto uno azul?|Moi, je cherche un tableau. Tu en as vu un bleu ?|I’m looking for a painting. Have you seen a blue one?
D No, pero he visto a tu profesor.|Non, mais j’ai vu ton professeur.|No, but I’ve seen your teacher.
V ¿Dónde?|Où ça ?|Where?
D > Allí, mirando el cuadro azul. / Allí, mirando al cuadro azul a él. / Allí, mirando a cuadro azul.|Là-bas, en train de regarder le tableau bleu.|Over there, looking at the blue painting.|« a » devant une personne, pas devant une chose.|Use “a” before a person, not before a thing.`);
  E('a2-soler', 'cafe', 'LP', 'Comme d’habitude', 'The usual', `
L ¿Qué suele desayunar, don Pepe?|Que prenez-vous d’habitude au petit-déjeuner, Don Pepe ?|What do you usually have for breakfast, Don Pepe?
P > Suelo tomar tostadas. / Solo tomar tostadas. / Suelo tomo tostadas.|D’habitude, je prends des tartines.|I usually have toast.
L Pues hoy no hay pan.|Eh bien, aujourd’hui, il n’y a pas de pain.|Well, there’s no bread today.
P ¿Y qué suelen hacer ustedes sin pan?|Et que faites-vous d’habitude sans pain ?|And what do you usually do without bread?
L > Solemos cerrar. / Suelemos cerrar. / Solemos cerramos.|D’habitude, on ferme.|We usually close.
P Entonces espero aquí hasta mañana.|Alors j’attends ici jusqu’à demain.|Then I’ll wait here until tomorrow.`);
  E('a2-parecer', 'tienda', 'SC', 'Le chapeau', 'The hat', `
S ¿Qué le parece este sombrero?|Que pensez-vous de ce chapeau ?|What do you think of this hat?
C > Me parece muy elegante. / Me parezco muy elegante. / Yo parece muy elegante.|Je le trouve très élégant.|I think it’s very elegant.
S ¿Y me queda bien?|Et il me va bien ?|And does it suit me?
C Te queda un poco grande.|Il est un peu grand pour toi.|It’s a bit big on you.
S > ¡Pero me encantan los colores! / ¡Pero me encanta los colores! / ¡Pero encanto los colores!|Mais j’adore les couleurs !|But I love the colours!
C Hija, es una lámpara.|Ma fille, c’est une lampe.|My dear, it’s a lamp.`);
  E('a2-pronombres-od', 'casa', 'TL', 'Les clés', 'The keys', `
L ¿Tienes las llaves?|Tu as les clés ?|Have you got the keys?
T > Sí, las tengo. / Sí, los tengo. / Sí, tengo las.|Oui, je les ai.|Yes, I have them.
L ¿Y dónde las tienes?|Et où sont-elles ?|And where are they?
T En la mochila.|Dans mon sac à dos.|In my backpack.
L ¿Y la mochila?|Et le sac ?|And the backpack?
T > La he dejado en casa. / Lo he dejado en casa. / He dejado la en casa.|Je l’ai laissé à la maison.|I left it at home.
L Tomás, la puerta está cerrada.|Tomás, la porte est fermée à clé.|Tomás, the door is locked.`);
  E('a2-acabar-volver', 'hospital', 'VP', 'Le régime de Don Pepe', 'Don Pepe’s diet', `
V Don Pepe, ¿ha dejado de comer dulces?|Don Pepe, avez-vous arrêté les sucreries ?|Don Pepe, have you stopped eating sweets?
P > Sí, doctora: dejé de comerlos el lunes. / Sí, doctora: dejé comerlos el lunes. / Sí, doctora: dejé a comerlos el lunes.|Oui, docteure : j’ai arrêté lundi.|Yes, doctor: I stopped on Monday.
V Muy bien. ¿Y cómo se siente?|Très bien. Et comment vous sentez-vous ?|Very good. And how do you feel?
P Triste. Por eso volví a empezar el martes.|Triste. C’est pourquoi j’ai recommencé mardi.|Sad. That’s why I started again on Tuesday.
V ¿Y qué tiene en el bolsillo?|Et qu’avez-vous dans la poche ?|And what’s in your pocket?
P > Nada. Acabo de terminarlo. / Nada. Acabo terminarlo. / Nada. Acabo a terminarlo.|Rien. Je viens de le finir.|Nothing. I’ve just finished it.`);
  E('a2-posesivos-tonicos', 'estacion', 'MS', 'Les deux valises', 'Two suitcases', `
S Perdona, esa maleta es mía.|Pardon, cette valise est à moi.|Excuse me, that suitcase is mine.
M > No, la tuya es la roja. / No, la tu es la roja. / No, el tuyo es la roja.|Non, la tienne, c’est la rouge.|No, yours is the red one.
S Las dos son rojas.|Les deux sont rouges.|They’re both red.
M En la mía hay un queso de tres kilos.|Dans la mienne, il y a un fromage de trois kilos.|Mine has a three-kilo cheese in it.
S > ¡Qué olor! Entonces es la tuya. / ¡Qué olor! Entonces es la tuyo. / ¡Qué olor! Entonces es tú.|Quelle odeur ! Alors c’est la tienne.|What a smell! Then it’s yours.
M El queso es nuestro, si quieres.|Le fromage est à nous deux, si tu veux.|The cheese is ours, if you like.`);
})();
