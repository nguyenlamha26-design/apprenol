// =====================================================================
//  Suite des expressions (68) et des « phrasal verbs » espagnols (49).
//  Une expression par bloc : « niveau catégorie pays | expression », puis une
//  ligne par champ : mot à mot, sens, équivalent, exemple, culture.
//  Dans une ligne : français ^ English ^ tiếng Việt (l'exemple commence par l'espagnol).
// =====================================================================
(function () {
  const T = (l) => { const [fr, en, vi] = l.split(' ^ '); return { fr, en, vi }; };
  const blocs = (s) => s.trim().split(/\n\s*\n/).map((b) => b.split('\n').map((l) => l.trim()));
  const tete = (l) => { const [a, es] = l.split(' | '); return [...a.split(' '), es]; };

  blocs(`
A2 comida todos | Ser de chuparse los dedos
Être à se lécher les doigts ^ To be finger-licking ^ Ngon đến mức mút ngón tay
Être délicieux ^ To be delicious ^ Rất ngon
S’en lécher les babines ^ Finger-licking good ^ Ngon hết sảy
La paella de mi abuela es de chuparse los dedos. ^ La paella de ma grand-mère est à s’en lécher les doigts. ^ My grandmother’s paella is finger-licking good. ^ Món paella của bà tôi ngon hết sảy.
Avec les fruits de mer, le jambon ou les churros, on mange souvent avec les doigts : l’image est restée pour tout ce qui est bon. ^ Seafood, ham and churros are often eaten with the fingers: the image stuck for anything tasty. ^ Hải sản, giăm bông hay churros thường được ăn bằng tay: hình ảnh này dùng cho mọi món ngon.

B1 comida todos | Estar en su salsa
Être dans sa sauce ^ To be in one’s sauce ^ Ở trong nước sốt của mình
Être parfaitement à l’aise ^ To be completely at ease ^ Hoàn toàn thoải mái, đúng sở trường
Être dans son élément ^ To be in one’s element ^ Như cá gặp nước
Cuando habla de música, Leo está en su salsa. ^ Quand il parle de musique, Leo est dans son élément. ^ When he talks about music, Leo is in his element. ^ Khi nói về âm nhạc, Leo như cá gặp nước.
Beaucoup de plats espagnols cuisent dans leur propre jus : chaque ingrédient y donne le meilleur de lui-même. ^ Many Spanish dishes cook in their own juices, where each ingredient is at its best. ^ Nhiều món Tây Ban Nha được nấu trong chính nước của nó: nguyên liệu nào cũng ngon nhất ở đó.

B2 comida todos | Pedir peras al olmo
Demander des poires à l’orme ^ To ask the elm tree for pears ^ Đòi cây du ra quả lê
Demander l’impossible ^ To ask for the impossible ^ Đòi hỏi điều không thể
Demander la lune ^ You can’t get blood from a stone ^ Mò trăng đáy nước
Que él llegue puntual es pedir peras al olmo. ^ Qu’il arrive à l’heure, c’est demander la lune. ^ Expecting him to be on time is asking for the impossible. ^ Mong anh ta đến đúng giờ là đòi hỏi điều không thể.
Un proverbe déjà présent dans Don Quichotte. L’orme ne donne aucun fruit comestible comme la poire. ^ A saying already found in Don Quixote. The elm bears no pear-like fruit. ^ Câu tục ngữ này đã có trong Don Quijote. Cây du không cho loại quả nào giống quả lê.

B2 comida espana | Nos van a dar las uvas
Les raisins vont nous être donnés ^ They’re going to give us the grapes ^ Người ta sắp phát nho cho mình
C’est beaucoup trop long, on va y passer la nuit ^ This is taking forever ^ Lâu quá, đợi mãi chưa xong
On y sera encore à Noël ^ We’ll be here till Christmas ^ Đợi đến mùa quýt
Date prisa, que nos van a dar las uvas. ^ Dépêche-toi, on y sera encore demain. ^ Hurry up, we’ll be here all night. ^ Nhanh lên, không thì đợi đến mùa quýt.
Le 31 décembre, les Espagnols mangent douze raisins au rythme des douze coups de minuit. « Attendre les raisins », c’est attendre la fin de l’année ! ^ On 31 December Spaniards eat twelve grapes with the twelve strokes of midnight. “Waiting for the grapes” means waiting until year’s end! ^ Đêm 31 tháng 12, người Tây Ban Nha ăn mười hai quả nho theo mười hai tiếng chuông. “Đợi đến lúc ăn nho” là đợi đến tận cuối năm!

B1 comida espana | Venderse como churros
Se vendre comme des churros ^ To sell like churros ^ Bán chạy như churros
Se vendre très vite et en quantité ^ To sell very fast ^ Bán rất chạy
Se vendre comme des petits pains ^ To sell like hot cakes ^ Đắt như tôm tươi
Las entradas se vendieron como churros. ^ Les places sont parties comme des petits pains. ^ The tickets sold like hot cakes. ^ Vé bán chạy như tôm tươi.
Les churros, beignets longs et striés, se mangent chauds avec un chocolat épais, au petit-déjeuner ou en rentrant de fête. ^ Churros, long ridged fritters, are eaten hot with thick chocolate, at breakfast or after a night out. ^ Churros là loại bánh rán dài, có rãnh, ăn nóng với sô cô la đặc vào bữa sáng hoặc sau một đêm đi chơi.

B2 comida espana | Cortar el bacalao
Couper la morue ^ To cut the cod ^ Cắt cá tuyết
Être celui ou celle qui décide ^ To be the one in charge ^ Là người quyết định
Mener la barque ^ To call the shots ^ Nắm quyền sinh quyền sát
En esta empresa, la que corta el bacalao es Elena. ^ Dans cette entreprise, celle qui décide, c’est Elena. ^ In this company, Elena calls the shots. ^ Ở công ty này, Elena là người quyết định.
La morue salée fut longtemps un aliment de base, surtout pendant le Carême. Celui qui la découpait distribuait les parts : c’est l’explication la plus courante. ^ Salt cod was long a staple, especially in Lent. Whoever cut it shared out the portions: that’s the usual explanation. ^ Cá tuyết muối từng là món chính, nhất là trong Mùa Chay. Ai cắt cá thì người đó chia phần: đó là cách giải thích phổ biến nhất.

B2 comida todos | Sacar las castañas del fuego
Sortir les marrons du feu ^ To take the chestnuts out of the fire ^ Lấy hạt dẻ ra khỏi lửa
Résoudre les problèmes de quelqu’un d’autre ^ To solve someone else’s problems ^ Giải quyết rắc rối thay người khác
Tirer quelqu’un d’affaire ^ To pull someone’s chestnuts out of the fire ^ Gỡ rối hộ người khác
Siempre le saco las castañas del fuego a mi hermano. ^ C’est toujours moi qui tire mon frère d’affaire. ^ I’m always getting my brother out of trouble. ^ Lúc nào tôi cũng phải gỡ rối cho em trai.
L’image vient d’une vieille fable où un singe se sert de la patte d’un chat pour prendre des marrons brûlants. En automne, les marchands de marrons sont encore dans les rues d’Espagne. ^ It comes from an old fable in which a monkey uses a cat’s paw to grab hot chestnuts. In autumn, chestnut sellers still line Spanish streets. ^ Hình ảnh này đến từ một truyện ngụ ngôn cổ: con khỉ dùng chân mèo để khều hạt dẻ nóng. Mùa thu, người bán hạt dẻ rang vẫn đứng trên phố Tây Ban Nha.

B1 comida espana | Tener mal café
Avoir un mauvais café ^ To have bad coffee ^ Có cà phê dở
Avoir mauvais caractère ou être de mauvaise humeur ^ To be bad-tempered ^ Khó tính, cáu kỉnh
Être mal luné ^ To be in a foul mood ^ Khó ở
Hoy no le hables, tiene mal café. ^ Ne lui parle pas aujourd’hui, il est mal luné. ^ Don’t talk to him today, he’s in a foul mood. ^ Hôm nay đừng nói chuyện với anh ấy, anh ấy đang khó ở.
Une façon familière mais correcte de dire « tener mala leche », plus grossier. Le café rythme la journée : solo, cortado, con leche… ^ An informal but polite way to say the ruder “tener mala leche”. Coffee sets the pace of the day: solo, cortado, con leche… ^ Cách nói thân mật nhưng lịch sự hơn câu “tener mala leche” vốn thô hơn. Cà phê là nhịp của cả ngày: solo, cortado, con leche…

B1 comida todos | Contigo, pan y cebolla
Avec toi, du pain et de l’oignon ^ With you, bread and onion ^ Với em, bánh mì và hành tây
Peu importe la pauvreté si l’on est ensemble ^ Being together matters more than money ^ Nghèo cũng được, miễn là bên nhau
Vivre d’amour et d’eau fraîche ^ To live on love alone ^ Một túp lều tranh, hai trái tim vàng
No tenemos dinero, pero contigo, pan y cebolla. ^ On n’a pas d’argent, mais avec toi, je vivrais d’amour et d’eau fraîche. ^ We have no money, but with you, love is enough. ^ Mình không có tiền, nhưng một túp lều tranh hai trái tim vàng.
Le pain et l’oignon étaient le repas des plus pauvres. C’est aussi le titre d’une comédie de Manuel Eduardo de Gorostiza (1833). ^ Bread and onion was poor people’s food. It’s also the title of a comedy by Manuel Eduardo de Gorostiza (1833). ^ Bánh mì và hành tây là bữa ăn của người nghèo. Đây cũng là tên một vở hài kịch của Manuel Eduardo de Gorostiza (1833).

C1 comida todos | No estar el horno para bollos
Le four n’est pas prêt pour les brioches ^ The oven isn’t ready for buns ^ Lò chưa sẵn sàng để nướng bánh
Ce n’est pas le bon moment ^ It’s not the right time ^ Không phải lúc
Ce n’est pas le moment ^ Now’s not the time ^ Trời đang bão, đừng thả diều
No le pidas un aumento: no está el horno para bollos. ^ Ne lui demande pas d’augmentation, ce n’est vraiment pas le moment. ^ Don’t ask for a raise, now’s not the time. ^ Đừng xin tăng lương: không phải lúc đâu.
Un four trop chaud ou trop froid gâche les brioches : on attend la bonne température, et le bon moment. ^ An oven that’s too hot or too cold ruins buns: you wait for the right heat, and the right moment. ^ Lò quá nóng hay quá nguội đều làm hỏng bánh: phải đợi đúng nhiệt độ và đúng lúc.

B2 comida todos | Descubrir el pastel
Découvrir le gâteau ^ To uncover the cake ^ Phát hiện ra cái bánh
Révéler ou découvrir un secret ^ To let out or discover a secret ^ Làm lộ hoặc phát hiện bí mật
Découvrir le pot aux roses ^ To let the cat out of the bag ^ Lộ tẩy
Era una sorpresa, pero Pablo descubrió el pastel. ^ C’était une surprise, mais Pablo a vendu la mèche. ^ It was a surprise, but Pablo let the cat out of the bag. ^ Đó là bất ngờ, nhưng Pablo đã làm lộ.
Autrefois, « pastel » désignait surtout une tourte à la viande : il fallait l’ouvrir pour savoir ce qu’il y avait dedans. ^ “Pastel” used to mean mainly a meat pie: you had to open it to find out what was inside. ^ Ngày xưa “pastel” chủ yếu là bánh nhân thịt: phải mở ra mới biết bên trong có gì.

A2 animales todos | Tener memoria de elefante
Avoir une mémoire d’éléphant ^ To have an elephant’s memory ^ Có trí nhớ của voi
Se souvenir de tout ^ To remember everything ^ Nhớ rất tốt
Avoir une mémoire d’éléphant ^ To have a memory like an elephant ^ Trí nhớ siêu phàm
Mi profesora tiene memoria de elefante. ^ Ma professeure a une mémoire d’éléphant. ^ My teacher has a memory like an elephant. ^ Cô giáo tôi có trí nhớ siêu phàm.
Le contraire existe aussi : « tener memoria de pez », avoir une mémoire de poisson. ^ The opposite exists too: “tener memoria de pez”, to have a fish’s memory. ^ Ngược lại là “tener memoria de pez”: trí nhớ của cá, tức là não cá vàng.

A2 animales todos | Aburrirse como una ostra
S’ennuyer comme une huître ^ To be as bored as an oyster ^ Chán như con hàu
S’ennuyer énormément ^ To be extremely bored ^ Rất chán
S’ennuyer comme un rat mort ^ To be bored stiff ^ Chán như con gián
En la reunión me aburrí como una ostra. ^ À la réunion, je me suis ennuyé à mourir. ^ I was bored stiff in the meeting. ^ Trong cuộc họp tôi chán như con gián.
L’huître vit fermée et accrochée à son rocher : difficile d’imaginer une vie moins mouvementée. ^ An oyster lives shut and stuck to its rock: it’s hard to picture a duller life. ^ Con hàu sống khép kín, bám chặt vào đá: khó có cuộc sống nào tẻ nhạt hơn.

A2 animales todos | Dormir como un lirón
Dormir comme un loir ^ To sleep like a dormouse ^ Ngủ như chuột sóc
Dormir profondément et longtemps ^ To sleep deeply and long ^ Ngủ say và lâu
Dormir comme un loir ^ To sleep like a log ^ Ngủ say như chết
El domingo dormí como un lirón. ^ Dimanche, j’ai dormi comme un loir. ^ On Sunday I slept like a log. ^ Chủ nhật tôi ngủ say như chết.
Le loir hiberne plusieurs mois par an. On dit aussi « dormir como un tronco », comme un tronc. ^ The dormouse hibernates for months. People also say “dormir como un tronco”, like a trunk. ^ Chuột sóc ngủ đông nhiều tháng. Cũng có thể nói “dormir como un tronco”: ngủ như khúc gỗ.

B1 animales todos | Matar dos pájaros de un tiro
Tuer deux oiseaux d’un seul tir ^ To kill two birds with one shot ^ Bắn một phát trúng hai con chim
Obtenir deux résultats en une seule action ^ To achieve two things at once ^ Làm một việc được hai kết quả
Faire d’une pierre deux coups ^ To kill two birds with one stone ^ Một mũi tên trúng hai đích
Voy al centro y te compro el libro: así mato dos pájaros de un tiro. ^ Je vais en ville et je t’achète le livre : je fais d’une pierre deux coups. ^ I’m going into town and I’ll buy your book: two birds with one stone. ^ Tôi vào trung tâm và mua sách cho bạn: một mũi tên trúng hai đích.
Une image de chasse partagée par de nombreuses langues, du français au vietnamien. ^ A hunting image shared by many languages, from English to Vietnamese. ^ Hình ảnh săn bắn có trong nhiều ngôn ngữ, kể cả tiếng Việt.

B2 animales todos | Buscarle tres pies al gato
Chercher trois pattes au chat ^ To look for three feet on the cat ^ Tìm ba chân của con mèo
Compliquer inutilement les choses ^ To complicate things needlessly ^ Làm phức tạp chuyện đơn giản
Chercher midi à quatorze heures ^ To split hairs ^ Vẽ rắn thêm chân
Es fácil, no le busques tres pies al gato. ^ C’est facile, ne cherche pas midi à quatorze heures. ^ It’s easy, don’t overcomplicate it. ^ Dễ mà, đừng vẽ rắn thêm chân.
À l’origine on disait « cinco pies » : chercher cinq pattes à un chat, qui n’en a que quatre. Don Quichotte emploie déjà la version avec « tres ». ^ It was originally “cinco pies”: looking for five feet on a four-footed cat. Don Quixote already uses the “tres” version. ^ Ban đầu người ta nói “cinco pies”: tìm năm chân của con mèo vốn chỉ có bốn. Trong Don Quijote đã có bản “tres”.

B1 animales todos | Haber gato encerrado
Il y a un chat enfermé ^ There’s a cat shut in ^ Có con mèo bị nhốt
Il y a quelque chose de louche ^ Something fishy is going on ^ Có gì đó mờ ám
Il y a anguille sous roche ^ I smell a rat ^ Có uẩn khúc
Es demasiado barato: aquí hay gato encerrado. ^ C’est trop bon marché : il y a anguille sous roche. ^ It’s too cheap: I smell a rat. ^ Rẻ quá: chắc có gì mờ ám.
Au Siècle d’or, « gato » était aussi le nom d’une bourse, souvent en peau de chat, que l’on cachait avec son argent dedans. ^ In the Golden Age “gato” also meant a purse, often of cat skin, hidden away with one’s money inside. ^ Vào Thế kỷ Vàng, “gato” còn là tên chiếc túi tiền, thường bằng da mèo, mà người ta giấu kỹ.

B1 animales todos | Coger el toro por los cuernos
Prendre le taureau par les cornes ^ To take the bull by the horns ^ Nắm sừng con bò tót
Affronter un problème directement ^ To face a problem head-on ^ Đối mặt trực tiếp với vấn đề
Prendre le taureau par les cornes ^ To take the bull by the horns ^ Đương đầu với khó khăn
Cogió el toro por los cuernos y habló con su jefa. ^ Il a pris le taureau par les cornes et a parlé à sa cheffe. ^ He took the bull by the horns and talked to his boss. ^ Anh ấy đã đương đầu với khó khăn và nói chuyện với sếp.
Au Mexique, en Argentine et ailleurs en Amérique, dis « agarrar » ou « tomar » : « coger » y est souvent vulgaire. ^ In Mexico, Argentina and elsewhere in the Americas say “agarrar” or “tomar”: “coger” is often vulgar there. ^ Ở Mexico, Argentina và nhiều nước châu Mỹ, hãy nói “agarrar” hoặc “tomar”: “coger” ở đó thường là từ thô tục.

B1 animales todos | Perro ladrador, poco mordedor
Chien aboyeur, peu mordeur ^ A barking dog, little biter ^ Chó hay sủa thì ít cắn
Qui menace beaucoup agit peu ^ Those who threaten most do least ^ Kẻ hay dọa thì ít khi làm
Chien qui aboie ne mord pas ^ His bark is worse than his bite ^ Chó sủa là chó không cắn
Grita mucho, pero perro ladrador, poco mordedor. ^ Il crie beaucoup, mais chien qui aboie ne mord pas. ^ He shouts a lot, but his bark is worse than his bite. ^ Ông ấy hay quát, nhưng chó sủa là chó không cắn.
La rime en « -dor » aide à le retenir, comme dans beaucoup de proverbes espagnols. ^ The “-dor” rhyme makes it memorable, like many Spanish proverbs. ^ Vần “-dor” giúp dễ nhớ, giống nhiều câu tục ngữ Tây Ban Nha.

B2 animales todos | Tener la mosca detrás de la oreja
Avoir la mouche derrière l’oreille ^ To have the fly behind one’s ear ^ Có con ruồi sau tai
Se méfier, avoir un soupçon ^ To be suspicious ^ Nghi ngờ
Avoir la puce à l’oreille ^ To smell something fishy ^ Bán tín bán nghi
No contesta mis mensajes y tengo la mosca detrás de la oreja. ^ Il ne répond pas à mes messages, ça me met la puce à l’oreille. ^ He isn’t answering my messages and I’m getting suspicious. ^ Anh ấy không trả lời tin nhắn nên tôi bắt đầu nghi ngờ.
Le français met une puce, l’espagnol une mouche : dans les deux cas, impossible d’être tranquille ! ^ French puts a flea there, Spanish a fly: either way, you can’t relax! ^ Người Pháp nói con bọ chét, người Tây Ban Nha nói con ruồi: đằng nào cũng không yên được!

B2 animales todos | Ver los toros desde la barrera
Voir les taureaux depuis la barrière ^ To watch the bulls from the barrier ^ Xem bò tót từ sau hàng rào
Observer sans prendre de risque ^ To watch without taking any risk ^ Đứng ngoài quan sát, không mạo hiểm
Rester spectateur ^ To sit on the fence ^ Tọa sơn quan hổ đấu
Es fácil criticar viendo los toros desde la barrera. ^ C’est facile de critiquer quand on reste spectateur. ^ It’s easy to criticise from the sidelines. ^ Đứng ngoài mà chê thì dễ lắm.
La « barrera » est la palissade en bois de l’arène. La corrida, très discutée aujourd’hui, a laissé des dizaines d’expressions. ^ The “barrera” is the wooden fence round the bullring. Bullfighting, much disputed today, left dozens of idioms. ^ “Barrera” là hàng rào gỗ quanh đấu trường. Đấu bò, ngày nay gây nhiều tranh cãi, đã để lại hàng chục thành ngữ.

B1 animales todos | A caballo regalado, no le mires el diente
À cheval offert, ne regarde pas la dent ^ Don’t look at a gift horse’s teeth ^ Ngựa được tặng thì đừng xem răng
On ne critique pas un cadeau ^ Don’t criticise a gift ^ Đừng chê quà tặng
À cheval donné, on ne regarde pas les dents ^ Don’t look a gift horse in the mouth ^ Của cho không bằng cách cho
El color no me gusta, pero a caballo regalado… ^ La couleur ne me plaît pas, mais à cheval donné… ^ I don’t like the colour, but never look a gift horse in the mouth. ^ Tôi không thích màu này, nhưng quà tặng thì không nên chê.
On connaît l’âge d’un cheval à ses dents : les regarder, c’est vérifier la valeur du cadeau. Les Espagnols ne citent souvent que le début. ^ A horse’s teeth show its age: checking them means checking the gift’s value. Spaniards often quote only the first half. ^ Xem răng là biết tuổi ngựa: nhìn răng nghĩa là kiểm tra giá trị món quà. Người ta thường chỉ nói nửa đầu câu.

A2 cuerpo todos | No pegar ojo
Ne pas coller l’œil ^ Not to stick an eye ^ Không dán được mắt
Ne pas dormir du tout ^ To not sleep at all ^ Không ngủ được chút nào
Ne pas fermer l’œil ^ To not sleep a wink ^ Thức trắng đêm
Con este calor no he pegado ojo. ^ Avec cette chaleur, je n’ai pas fermé l’œil. ^ With this heat I didn’t sleep a wink. ^ Nóng thế này tôi thức trắng đêm.
Très utile en été : à Séville ou à Cordoue, les nuits « tropicales » dépassent 20 °C. ^ Very handy in summer: in Seville or Córdoba, “tropical” nights stay above 20 °C. ^ Rất hữu ích vào mùa hè: ở Sevilla hay Córdoba, ban đêm vẫn trên 20 °C.

A2 cuerpo todos | Levantarse con el pie izquierdo
Se lever du pied gauche ^ To get up with the left foot ^ Dậy bằng chân trái
Commencer mal sa journée ^ To start the day badly ^ Khởi đầu ngày không may
Se lever du pied gauche ^ To get out of bed on the wrong side ^ Bước chân trái ra khỏi giường
Hoy me he levantado con el pie izquierdo: todo me sale mal. ^ Je me suis levé du pied gauche : tout va de travers. ^ I got out of bed on the wrong side today: everything’s going wrong. ^ Hôm nay tôi ra đường gặp vận xui: việc gì cũng hỏng.
La gauche portait déjà malheur chez les Romains. À l’inverse, « entrar con buen pie », c’est bien commencer. ^ The left was already unlucky for the Romans. Conversely, “entrar con buen pie” is to start well. ^ Người La Mã đã coi bên trái là xui. Ngược lại, “entrar con buen pie” là khởi đầu suôn sẻ.

A2 cuerpo todos | Echar un ojo
Jeter un œil ^ To throw an eye ^ Ném một con mắt
Regarder rapidement ou surveiller ^ To have a quick look or keep an eye on ^ Nhìn qua hoặc trông chừng
Jeter un œil ^ To keep an eye on ^ Để mắt đến
¿Me echas un ojo a la maleta, por favor? ^ Tu peux surveiller ma valise, s’il te plaît ? ^ Could you keep an eye on my suitcase, please? ^ Bạn để mắt đến va li giúp mình nhé?
Une phrase à connaître à la gare ou à la plage. « Echar » sert dans des dizaines d’expressions : una mano, una siesta, de menos… ^ One to know at the station or beach. “Echar” appears in dozens of phrases: una mano, una siesta, de menos… ^ Câu nên biết khi ở nhà ga hay bãi biển. “Echar” có trong hàng chục cụm từ: una mano, una siesta, de menos…

B1 cuerpo todos | Tener buena mano
Avoir une bonne main ^ To have a good hand ^ Có bàn tay tốt
Être doué pour quelque chose ^ To be good at something ^ Khéo, có năng khiếu
Avoir le coup de main ^ To have a knack for ^ Mát tay
Tienes buena mano con las plantas. ^ Tu as la main verte. ^ You have green fingers. ^ Bạn trồng cây mát tay thật.
Avec « para » ou « con » : buena mano para la cocina, buena mano con los niños. ^ With “para” or “con”: buena mano para la cocina, buena mano con los niños. ^ Đi với “para” hoặc “con”: buena mano para la cocina, buena mano con los niños.

B1 cuerpo todos | Ponerse los pelos de punta
Les poils se mettent en pointe ^ To have one’s hairs stand on end ^ Lông dựng đứng lên
Avoir très peur ou être très ému ^ To be very scared or moved ^ Rất sợ hoặc xúc động mạnh
Avoir la chair de poule ^ To have one’s hair stand on end ^ Nổi da gà
Con esa canción se me ponen los pelos de punta. ^ Cette chanson me donne la chair de poule. ^ That song gives me goosebumps. ^ Bài hát đó làm tôi nổi da gà.
On dit aussi « tener la piel de gallina ». Un grand chanteur de flamenco peut provoquer cet effet, qu’on relie au « duende ». ^ People also say “tener la piel de gallina”. A great flamenco singer can do this to you: it’s linked to “duende”. ^ Cũng nói “tener la piel de gallina”. Một giọng flamenco hay có thể làm bạn như vậy, điều người ta gọi là “duende”.

B1 cuerpo todos | Hacerse la boca agua
La bouche se fait eau ^ To have one’s mouth turn to water ^ Miệng hóa thành nước
Avoir très envie d’un plat ^ To crave some food ^ Rất thèm ăn
Avoir l’eau à la bouche ^ To make one’s mouth water ^ Thèm chảy nước miếng
Se me hace la boca agua con ese jamón. ^ Ce jambon me met l’eau à la bouche. ^ That ham makes my mouth water. ^ Nhìn giăm bông đó tôi thèm chảy nước miếng.
La construction est comme « gustar » : se me hace, se te hace, se nos hace la boca agua. ^ It works like “gustar”: se me hace, se te hace, se nos hace la boca agua. ^ Cấu trúc giống “gustar”: se me hace, se te hace, se nos hace la boca agua.

B1 cuerpo todos | Con el corazón en la mano
Avec le cœur dans la main ^ With one’s heart in one’s hand ^ Với trái tim trên tay
Avec une totale sincérité ^ With complete sincerity ^ Hoàn toàn chân thành
À cœur ouvert ^ With one’s hand on one’s heart ^ Thật lòng
Te lo digo con el corazón en la mano. ^ Je te le dis à cœur ouvert. ^ I’m telling you this from the heart. ^ Tôi nói thật lòng với bạn.
Attention au faux ami : en français, « avoir le cœur sur la main » veut dire être généreux. ^ In Spanish it’s about honesty; the near-identical French phrase is about generosity instead. ^ Trong tiếng Tây Ban Nha câu này nói về sự thành thật, không phải lòng hào phóng như câu gần giống trong tiếng Pháp.

B1 cuerpo todos | No tener ni pies ni cabeza
N’avoir ni pieds ni tête ^ To have neither feet nor head ^ Không có chân cũng không có đầu
N’avoir aucun sens ^ To make no sense ^ Vô nghĩa, vô lý
N’avoir ni queue ni tête ^ To make neither head nor tail ^ Chẳng đầu chẳng đuôi
Esta historia no tiene ni pies ni cabeza. ^ Cette histoire n’a ni queue ni tête. ^ This story makes no sense at all. ^ Câu chuyện này chẳng đầu chẳng đuôi.
La même image existe dans plusieurs langues, avec la queue ou les pieds selon les pays. ^ Several languages share the image, with a tail or feet depending on the country. ^ Nhiều ngôn ngữ có cùng hình ảnh, nơi dùng đuôi, nơi dùng chân.

B2 cuerpo todos | Estar con el agua al cuello
Être avec l’eau au cou ^ To be with water up to the neck ^ Nước ngập đến cổ
Être dans une situation très difficile ^ To be in serious trouble ^ Trong tình thế rất khó khăn
Avoir la corde au cou ^ To be in deep water ^ Nước ngập đến cổ
Con tantas deudas, están con el agua al cuello. ^ Avec toutes ces dettes, ils ont la corde au cou. ^ With so many debts, they’re in deep water. ^ Nợ nhiều như vậy, họ ngập đến cổ rồi.
On l’emploie surtout pour l’argent ou les délais. ^ Mostly used about money or deadlines. ^ Chủ yếu dùng cho chuyện tiền bạc hoặc hạn chót.

B2 cuerpo todos | Dar la cara
Donner le visage ^ To give one’s face ^ Đưa mặt ra
Assumer ses responsabilités ^ To face up to things ^ Dám chịu trách nhiệm
Assumer ^ To face the music ^ Dám làm dám chịu
Cometió un error, pero dio la cara. ^ Il a fait une erreur, mais il l’a assumée. ^ He made a mistake, but he faced up to it. ^ Anh ấy mắc lỗi nhưng dám làm dám chịu.
« Dar la cara por alguien », c’est prendre sa défense publiquement. ^ “Dar la cara por alguien” means standing up for someone publicly. ^ “Dar la cara por alguien” là công khai đứng ra bảo vệ ai đó.

B1 cuerpo espana | Tener mucha cara
Avoir beaucoup de visage ^ To have a lot of face ^ Có nhiều mặt
Être effronté, profiter des autres ^ To be cheeky, take advantage ^ Trơ trẽn, lợi dụng người khác
Avoir du culot ^ To have a nerve ^ Mặt dày
¡Qué cara tienes! Nunca pagas el café. ^ Tu as du culot ! Tu ne paies jamais le café. ^ You’ve got a nerve! You never pay for coffee. ^ Mặt dày thật! Chẳng bao giờ trả tiền cà phê.
Plus fort encore : « tener más cara que espalda », avoir plus de visage que de dos. L’effronté est « un caradura ». ^ Stronger still: “tener más cara que espalda”, more face than back. Such a person is “un caradura”. ^ Mạnh hơn nữa: “tener más cara que espalda” (mặt to hơn lưng). Người như vậy gọi là “un caradura”.

B2 cuerpo espana | Hincar los codos
Planter les coudes ^ To dig in one’s elbows ^ Chống khuỷu tay xuống
Étudier très dur ^ To study very hard ^ Học rất chăm
Bûcher ^ To hit the books ^ Dùi mài kinh sử
Mañana hay examen, así que toca hincar los codos. ^ Demain il y a un examen, alors il faut bûcher. ^ There’s an exam tomorrow, so it’s time to hit the books. ^ Mai thi rồi nên phải dùi mài kinh sử.
On imagine l’élève penché sur ses livres, les coudes sur la table. Les bibliothèques espagnoles ouvrent parfois toute la nuit en période d’examens. ^ Picture a student bent over books, elbows on the table. Spanish libraries sometimes open all night at exam time. ^ Hãy hình dung học trò cúi xuống sách, khuỷu tay chống lên bàn. Vào mùa thi, một số thư viện Tây Ban Nha mở cửa suốt đêm.

C1 historia todos | Pasar las de Caín
Passer celles de Caïn ^ To go through Cain’s troubles ^ Chịu những nỗi khổ của Cain
Souffrir beaucoup, traverser de grandes difficultés ^ To suffer great hardship ^ Chịu nhiều khổ cực
En voir de toutes les couleurs ^ To go through hell ^ Khổ trăm bề
Pasamos las de Caín para encontrar piso. ^ On en a vu de toutes les couleurs pour trouver un appartement. ^ We went through hell to find a flat. ^ Chúng tôi khổ trăm bề mới tìm được căn hộ.
Dans la Bible, Caïn est condamné à errer après le meurtre de son frère Abel. ^ In the Bible, Cain is condemned to wander after murdering his brother Abel. ^ Trong Kinh Thánh, Cain phải lang thang sau khi giết em trai Abel.

C1 historia espana | Poner una pica en Flandes
Mettre une pique en Flandre ^ To put a pike in Flanders ^ Cắm một ngọn giáo ở Flandes
Réussir quelque chose de très difficile ^ To pull off something very difficult ^ Làm được việc rất khó
Réussir un tour de force ^ To pull off a real feat ^ Lấp biển vá trời
Conseguir esa entrevista fue poner una pica en Flandes. ^ Obtenir cet entretien, c’était un tour de force. ^ Getting that interview was a real feat. ^ Có được buổi phỏng vấn đó là cả một kỳ công.
Aux XVIᵉ et XVIIᵉ siècles, l’Espagne se battait en Flandre. Y envoyer un seul soldat armé d’une pique coûtait très cher et demandait un long voyage. ^ In the 16th and 17th centuries Spain was at war in Flanders. Sending a single pikeman there was costly and meant a long journey. ^ Thế kỷ 16 và 17, Tây Ban Nha đánh trận ở Flandes. Đưa được một người lính cầm giáo đến đó rất tốn kém và phải đi rất xa.

C1 historia espana | Las cuentas del Gran Capitán
Les comptes du Grand Capitaine ^ The Great Captain’s accounts ^ Sổ sách của Đại Tướng quân
Des dépenses exagérées et sans justificatif ^ Inflated, unjustified expenses ^ Những khoản chi vô lý, không giải trình
Des comptes d’apothicaire ^ Creative accounting ^ Kê khống
Esta factura parece las cuentas del Gran Capitán. ^ Cette facture, c’est n’importe quoi. ^ This invoice looks completely made up. ^ Hóa đơn này trông như kê khống.
La légende raconte que Gonzalo Fernández de Córdoba, à qui le roi Ferdinand demandait des comptes, répondit par une liste insolente : des millions en pioches, en pelles et en cloches usées à fêter ses victoires. ^ Legend says that when King Ferdinand asked Gonzalo Fernández de Córdoba for his accounts, he sent an insolent list: millions for picks, shovels and bells worn out celebrating his victories. ^ Tương truyền khi vua Fernando đòi sổ sách, Gonzalo Fernández de Córdoba gửi một danh sách ngạo nghễ: hàng triệu cho cuốc, xẻng và những quả chuông mòn vì mừng chiến thắng.

B2 historia espana | Más se perdió en Cuba
On a perdu davantage à Cuba ^ More was lost in Cuba ^ Ở Cuba còn mất nhiều hơn
Ce n’est pas si grave ^ It’s not that serious ^ Không đến nỗi nào
Plaie d’argent n’est pas mortelle ^ Worse things happen at sea ^ Còn người còn của
¿Has roto el vaso? Tranquilo, más se perdió en Cuba. ^ Tu as cassé le verre ? Ce n’est pas grave, il y a pire. ^ You broke the glass? Don’t worry, worse things happen at sea. ^ Bạn làm vỡ cốc à? Không sao, còn người còn của.
En 1898, l’Espagne perd Cuba, Porto Rico et les Philippines : un choc national. On ajoute parfois « y volvieron cantando » (et ils sont revenus en chantant). ^ In 1898 Spain lost Cuba, Puerto Rico and the Philippines: a national shock. Some add “y volvieron cantando” (and they came back singing). ^ Năm 1898, Tây Ban Nha mất Cuba, Puerto Rico và Philippines: một cú sốc cho cả nước. Có người thêm “y volvieron cantando” (và họ vừa về vừa hát).

B1 historia todos | Llorar como una Magdalena
Pleurer comme une Madeleine ^ To cry like a Magdalene ^ Khóc như Mađalêna
Pleurer énormément ^ To cry one’s eyes out ^ Khóc rất nhiều
Pleurer comme une madeleine ^ To cry one’s eyes out ^ Khóc như mưa
Vi la película y lloré como una Magdalena. ^ J’ai vu le film et j’ai pleuré comme une madeleine. ^ I watched the film and cried my eyes out. ^ Tôi xem phim và khóc như mưa.
Marie-Madeleine pleure aux pieds de Jésus dans l’Évangile. Rien à voir avec les « magdalenas », les petits gâteaux du petit-déjeuner ! ^ In the Gospels Mary Magdalene weeps at Jesus’ feet. Nothing to do with “magdalenas”, the breakfast cakes! ^ Trong Phúc Âm, Maria Mađalêna khóc dưới chân Chúa Giêsu. Không liên quan đến “magdalenas”, loại bánh nhỏ ăn sáng!

B1 historia todos | Ser un donjuán
Être un don Juan ^ To be a Don Juan ^ Là một Don Juan
Être un séducteur ^ To be a womaniser ^ Kẻ chuyên tán gái
Être un don Juan ^ To be a ladies’ man ^ Sở Khanh
Cuidado con Raúl, que es un donjuán. ^ Méfie-toi de Raúl, c’est un don Juan. ^ Watch out for Raúl, he’s a ladies’ man. ^ Cẩn thận với Raúl, anh ta là một Sở Khanh.
Don Juan naît à Séville dans « El burlador de Sevilla » (XVIIᵉ siècle), attribué à Tirso de Molina. À la Toussaint, on joue encore le « Don Juan Tenorio » de Zorrilla. ^ Don Juan was born in Seville in “El burlador de Sevilla” (17th century), attributed to Tirso de Molina. Zorrilla’s “Don Juan Tenorio” is still staged around All Saints’ Day. ^ Don Juan ra đời ở Sevilla trong vở “El burlador de Sevilla” (thế kỷ 17), được cho là của Tirso de Molina. Đến lễ Các Thánh, người ta vẫn diễn “Don Juan Tenorio” của Zorrilla.

B1 historia todos | Luchar contra molinos de viento
Lutter contre des moulins à vent ^ To fight windmills ^ Đánh nhau với cối xay gió
Combattre des ennemis imaginaires ou perdre d’avance ^ To fight imaginary enemies ^ Chống lại kẻ thù tưởng tượng
Se battre contre des moulins à vent ^ To tilt at windmills ^ Đánh nhau với cối xay gió
Discutir con él es luchar contra molinos de viento. ^ Discuter avec lui, c’est se battre contre des moulins. ^ Arguing with him is like tilting at windmills. ^ Cãi với ông ấy như đánh nhau với cối xay gió.
Dans Don Quichotte (1605), le chevalier prend des moulins pour des géants. On en voit encore à Consuegra et à Campo de Criptana, dans la Manche. ^ In Don Quixote (1605) the knight mistakes windmills for giants. You can still see some in Consuegra and Campo de Criptana, in La Mancha. ^ Trong Don Quijote (1605), hiệp sĩ tưởng cối xay gió là người khổng lồ. Ngày nay vẫn còn cối xay ở Consuegra và Campo de Criptana, vùng La Mancha.

B2 historia todos | Valer un Potosí
Valoir un Potosí ^ To be worth a Potosí ^ Đáng giá cả một Potosí
Valoir une fortune ^ To be worth a fortune ^ Đáng giá cả gia tài
Valoir son pesant d’or ^ To be worth its weight in gold ^ Quý như vàng
Este cuadro vale un Potosí. ^ Ce tableau vaut une fortune. ^ This painting is worth a fortune. ^ Bức tranh này đáng giá cả gia tài.
Potosí, en Bolivie, abritait la plus grande mine d’argent de l’Empire espagnol. Sa richesse a coûté la vie à d’innombrables travailleurs indigènes et africains. ^ Potosí, in Bolivia, had the Spanish Empire’s greatest silver mine. Its wealth cost the lives of countless Indigenous and African workers. ^ Potosí ở Bolivia có mỏ bạc lớn nhất của Đế quốc Tây Ban Nha. Sự giàu có ấy đã lấy đi mạng sống của vô số lao động bản địa và châu Phi.

B1 historia espana | No se ganó Zamora en una hora
Zamora n’a pas été prise en une heure ^ Zamora wasn’t won in an hour ^ Không thể chiếm Zamora trong một giờ
Les grandes choses demandent du temps ^ Great things take time ^ Việc lớn cần thời gian
Paris ne s’est pas fait en un jour ^ Rome wasn’t built in a day ^ Thành Rome không xây trong một ngày
Paciencia con el español: no se ganó Zamora en una hora. ^ Patience avec l’espagnol : Paris ne s’est pas fait en un jour. ^ Be patient with Spanish: Rome wasn’t built in a day. ^ Hãy kiên nhẫn với tiếng Tây Ban Nha: thành Rome không xây trong một ngày.
En 1072, le roi Sanche II de Castille assiégea Zamora pendant des mois, sans la prendre : il fut assassiné devant ses murs. ^ In 1072 King Sancho II of Castile besieged Zamora for months without taking it: he was murdered outside its walls. ^ Năm 1072, vua Sancho II xứ Castilla vây Zamora nhiều tháng mà không chiếm được: ông bị ám sát trước tường thành.

C1 historia espana | Estar entre Pinto y Valdemoro
Être entre Pinto et Valdemoro ^ To be between Pinto and Valdemoro ^ Ở giữa Pinto và Valdemoro
Hésiter, être entre deux situations ^ To be undecided, in between ^ Phân vân, lưng chừng
Être entre deux eaux ^ To be betwixt and between ^ Nửa nọ nửa kia
No sé si aceptar: estoy entre Pinto y Valdemoro. ^ Je ne sais pas si je dois accepter : j’hésite. ^ I don’t know whether to accept: I’m in two minds. ^ Tôi không biết có nên nhận không: đang phân vân.
Pinto et Valdemoro sont deux villes voisines au sud de Madrid. Plusieurs légendes circulent, dont celle d’un ivrogne qui sautait par-dessus le ruisseau qui les séparait. ^ Pinto and Valdemoro are neighbouring towns south of Madrid. Several legends exist, including a drunk who kept jumping over the stream between them. ^ Pinto và Valdemoro là hai thị trấn cạnh nhau ở phía nam Madrid. Có nhiều giai thoại, trong đó có chuyện một người say cứ nhảy qua con suối ngăn đôi hai nơi.

A2 vida todos | Estar hecho polvo
Être fait poussière ^ To be made dust ^ Biến thành bụi
Être épuisé ou très triste ^ To be exhausted or very down ^ Kiệt sức hoặc rất buồn
Être en miettes ^ To be shattered ^ Mệt rã rời
Después del trabajo estoy hecha polvo. ^ Après le travail, je suis épuisée. ^ After work I’m shattered. ^ Sau giờ làm tôi mệt rã rời.
Accorde toujours : hecho, hecha, hechos, hechas. ^ Always make it agree: hecho, hecha, hechos, hechas. ^ Luôn chia theo giống và số: hecho, hecha, hechos, hechas.

B1 vida todos | Ser la gota que colma el vaso
Être la goutte qui remplit le verre ^ To be the drop that fills the glass ^ Là giọt nước làm đầy cốc
Le petit problème de trop ^ One problem too many ^ Chuyện nhỏ cuối cùng khiến ta hết chịu nổi
La goutte d’eau qui fait déborder le vase ^ The last straw ^ Giọt nước tràn ly
Llegó tarde otra vez y fue la gota que colmó el vaso. ^ Il est encore arrivé en retard, et ça a été la goutte d’eau. ^ He was late again and that was the last straw. ^ Anh ta lại đến muộn, và đó là giọt nước tràn ly.
En Amérique latine on entend aussi « la gota que derramó el vaso ». ^ In Latin America you also hear “la gota que derramó el vaso”. ^ Ở Mỹ Latinh cũng nói “la gota que derramó el vaso”.

B1 vida todos | Ir al grano
Aller au grain ^ To go to the grain ^ Đi vào hạt
Aller à l’essentiel ^ To get to the point ^ Đi thẳng vào vấn đề
Aller droit au but ^ To cut to the chase ^ Nói thẳng vào chuyện chính
No tengo mucho tiempo, así que voy al grano. ^ Je n’ai pas beaucoup de temps, alors je vais droit au but. ^ I haven’t much time, so I’ll get to the point. ^ Tôi không có nhiều thời gian nên nói thẳng luôn.
On sépare le bon grain de la paille : « meter paja », mettre de la paille, c’est au contraire remplir un texte de choses inutiles. ^ Grain is separated from straw: “meter paja”, adding straw, means padding a text with waffle. ^ Người ta tách hạt khỏi rơm: ngược lại, “meter paja” (nhét rơm) là viết dài dòng cho đủ chữ.

B1 vida todos | Echar leña al fuego
Jeter du bois au feu ^ To throw firewood on the fire ^ Ném củi vào lửa
Aggraver un conflit ^ To make a conflict worse ^ Làm mâu thuẫn tệ hơn
Jeter de l’huile sur le feu ^ To add fuel to the fire ^ Đổ thêm dầu vào lửa
Cállate, no eches más leña al fuego. ^ Tais-toi, ne jette pas d’huile sur le feu. ^ Be quiet, don’t add fuel to the fire. ^ Im đi, đừng đổ thêm dầu vào lửa.
Le français et le vietnamien préfèrent l’huile, l’espagnol le bois. ^ English uses fuel, French and Vietnamese use oil, Spanish uses wood. ^ Tiếng Việt và tiếng Pháp dùng dầu, tiếng Tây Ban Nha dùng củi.

B2 vida todos | Tener la sartén por el mango
Tenir la poêle par le manche ^ To hold the pan by the handle ^ Cầm chảo đằng cán
Contrôler la situation ^ To be in control ^ Kiểm soát tình hình
Tenir les rênes ^ To have the upper hand ^ Nắm đằng chuôi
En la negociación, ellos tienen la sartén por el mango. ^ Dans la négociation, ce sont eux qui tiennent les rênes. ^ In the negotiation, they have the upper hand. ^ Trong cuộc đàm phán, họ nắm đằng chuôi.
En Espagne on dit « la sartén » ; dans plusieurs pays d’Amérique, le mot est masculin : « el sartén ». ^ Spain says “la sartén”; in several Latin American countries it’s masculine: “el sartén”. ^ Ở Tây Ban Nha nói “la sartén”; ở nhiều nước châu Mỹ từ này là giống đực: “el sartén”.

B2 vida espana | Dar la vuelta a la tortilla
Retourner l’omelette ^ To flip the omelette ^ Lật món trứng tráng
Inverser complètement une situation ^ To turn a situation around ^ Đảo ngược tình thế
Renverser la vapeur ^ To turn the tables ^ Lật ngược thế cờ
Perdían 2-0, pero le dieron la vuelta a la tortilla. ^ Ils perdaient 2-0, mais ils ont renversé la situation. ^ They were losing 2-0, but they turned it around. ^ Họ thua 2-0 nhưng đã lật ngược thế cờ.
Retourner la tortilla de patatas avec une assiette est le moment délicat de la recette ! Autre grand débat : avec ou sans oignon. ^ Flipping a Spanish omelette with a plate is the tricky moment! The other big debate: with or without onion. ^ Dùng đĩa để lật tortilla khoai tây là lúc khó nhất! Một cuộc tranh cãi lớn khác: có hành hay không hành.

A2 vida espana | Pasarlo bomba
Le passer bombe ^ To pass it bomb ^ Trải qua như bom
S’amuser énormément ^ To have a great time ^ Vui hết cỡ
S’éclater ^ To have a blast ^ Vui nổ trời
En la fiesta lo pasamos bomba. ^ À la fête, on s’est éclatés. ^ We had a blast at the party. ^ Ở bữa tiệc chúng tôi vui nổ trời.
Variantes : « pasarlo pipa », « pasarlo en grande ». En Amérique latine on dit plutôt « pasarla bien » : avec « la ». ^ Variants: “pasarlo pipa”, “pasarlo en grande”. Latin America prefers “pasarla bien”, with “la”. ^ Cách khác: “pasarlo pipa”, “pasarlo en grande”. Ở Mỹ Latinh thường nói “pasarla bien”, dùng “la”.

B1 vida todos | De tal palo, tal astilla
De tel bâton, telle écharde ^ From such a stick, such a splinter ^ Gậy nào thì dằm nấy
Les enfants ressemblent à leurs parents ^ Children take after their parents ^ Con giống cha mẹ
Tel père, tel fils ^ A chip off the old block ^ Cha nào con nấy
Pinta tan bien como su madre: de tal palo, tal astilla. ^ Elle peint aussi bien que sa mère : telle mère, telle fille. ^ She paints as well as her mother: a chip off the old block. ^ Cô ấy vẽ đẹp như mẹ: mẹ nào con nấy.
Se dit pour les qualités comme pour les défauts. ^ Used for good qualities and faults alike. ^ Dùng cho cả ưu điểm lẫn khuyết điểm.

B2 vida todos | Salir de Guatemala y entrar en Guatepeor
Sortir de Guatemala et entrer dans Guatepire ^ To leave Guatemala and enter Guate-worse ^ Ra khỏi Guatemala lại vào Guatepeor
Aller de mal en pis ^ To go from bad to worse ^ Từ tệ thành tệ hơn
Tomber de Charybde en Scylla ^ Out of the frying pan into the fire ^ Tránh vỏ dưa gặp vỏ dừa
Cambié de trabajo y salí de Guatemala para entrar en Guatepeor. ^ J’ai changé de travail et c’est encore pire. ^ I changed jobs: out of the frying pan into the fire. ^ Tôi đổi việc và đúng là tránh vỏ dưa gặp vỏ dừa.
Un simple jeu de mots : « mala » (mauvaise) devient « peor » (pire). Le nom du Guatemala viendrait en réalité d’un mot nahuatl évoquant une terre d’arbres. ^ Just wordplay: “mala” (bad) becomes “peor” (worse). The name Guatemala is in fact usually traced to a Nahuatl word for a land of trees. ^ Chỉ là chơi chữ: “mala” (xấu) thành “peor” (tệ hơn). Thật ra tên Guatemala thường được cho là từ một từ Nahuatl chỉ vùng đất nhiều cây.

B1 vida espana | Tocarle a uno el gordo
Le gros nous touche ^ To have the fat one touch you ^ Được “ông béo” chạm vào
Gagner le gros lot ; avoir beaucoup de chance ^ To win the jackpot; to be very lucky ^ Trúng giải độc đắc; rất may mắn
Décrocher le gros lot ^ To hit the jackpot ^ Trúng độc đắc
Con este trabajo me ha tocado el gordo. ^ Avec ce travail, j’ai décroché le gros lot. ^ With this job I’ve hit the jackpot. ^ Có việc này đúng là tôi trúng độc đắc.
« El Gordo » est le premier prix de la loterie de Noël, tirée le 22 décembre. Les numéros sont chantés par les élèves du collège San Ildefonso de Madrid. ^ “El Gordo” is the top prize in the Christmas Lottery, drawn on 22 December. Pupils of Madrid’s San Ildefonso school sing the numbers. ^ “El Gordo” là giải nhất xổ số Giáng sinh, quay ngày 22 tháng 12. Học sinh trường San Ildefonso ở Madrid hát các con số.

B1 vida todos | Ahogarse en un vaso de agua
Se noyer dans un verre d’eau ^ To drown in a glass of water ^ Chết đuối trong cốc nước
Se laisser dépasser par un petit problème ^ To be overwhelmed by a small problem ^ Rối lên vì chuyện nhỏ
Se noyer dans un verre d’eau ^ To make a mountain out of a molehill ^ Chuyện bé xé ra to
Tranquila, no te ahogues en un vaso de agua. ^ Du calme, ne te noie pas dans un verre d’eau. ^ Calm down, don’t make a mountain out of a molehill. ^ Bình tĩnh, đừng chuyện bé xé ra to.
Une façon affectueuse de rassurer un ami trop inquiet. ^ An affectionate way to reassure a friend who worries too much. ^ Cách nói trìu mến để trấn an người bạn hay lo.

B1 vida todos | A lo hecho, pecho
À ce qui est fait, poitrine ^ To what’s done, chest ^ Việc đã làm thì ưỡn ngực ra
Il faut assumer ce qu’on a fait ^ You must accept what you’ve done ^ Đã làm thì phải chịu
Quand le vin est tiré, il faut le boire ^ What’s done is done ^ Đã trót thì phải trét
Gasté todo el dinero… A lo hecho, pecho. ^ J’ai dépensé tout l’argent… Ce qui est fait est fait. ^ I spent all the money… What’s done is done. ^ Tôi tiêu hết tiền rồi… Đã làm thì phải chịu.
Mettre la poitrine en avant, c’est faire face avec courage. La rime le rend facile à retenir. ^ Sticking out your chest means facing things bravely. The rhyme makes it easy to remember. ^ Ưỡn ngực là can đảm đối mặt. Câu có vần nên rất dễ nhớ.

A2 vida todos | Ni fu ni fa
Ni fou ni fa ^ Neither fu nor fa ^ Không fu cũng không fa
Ni bien ni mal, indifférent ^ Neither good nor bad ^ Không hay cũng không dở
Bof ^ So-so ^ Bình thường, tàm tạm
¿Te gustó el restaurante? — Ni fu ni fa. ^ Tu as aimé le restaurant ? — Bof. ^ Did you like the restaurant? — It was so-so. ^ Bạn thích nhà hàng đó không? — Tàm tạm.
Deux sons sans signification : ils disent très bien qu’on n’a pas d’avis. ^ Two meaningless sounds that neatly say you have no strong feelings. ^ Hai âm vô nghĩa, nói rất đúng rằng ta chẳng có cảm xúc gì đặc biệt.

A2 regional mexico | ¡Órale!
Allez ! ^ Come on! ^ Nào!
D’accord ; allez ; ça alors : tout dépend du ton ^ OK; come on; wow, depending on tone ^ Được; nào; ồ: tùy giọng nói
Allez, d’accord ! ^ All right! ^ Được luôn!
¿Vamos por unos tacos? — ¡Órale! ^ On va manger des tacos ? — Allez ! ^ Shall we go for tacos? — You’re on! ^ Đi ăn taco không? — Đi luôn!
Le mot vient de « ahora ». Avec « ándale » et « híjole », il fait partie des exclamations les plus mexicaines. ^ It comes from “ahora”. With “ándale” and “híjole” it’s one of the most Mexican exclamations. ^ Từ này đến từ “ahora”. Cùng với “ándale” và “híjole”, đây là những câu cảm thán rất Mexico.

A2 regional mexico | Echarle ganas
Y mettre de l’envie ^ To put desire into it ^ Bỏ thêm ham muốn vào
Faire de son mieux, s’appliquer ^ To put effort in ^ Cố gắng hết sức
Mettre du cœur à l’ouvrage ^ To give it your all ^ Cố lên
Échale ganas y vas a pasar el examen. ^ Donne tout et tu auras ton examen. ^ Give it your all and you’ll pass the exam. ^ Cố lên, bạn sẽ đỗ kỳ thi.
« ¡Échale ganas! » est l’encouragement mexicain par excellence, à l’école, au travail ou au stade. ^ “¡Échale ganas!” is the Mexican word of encouragement, at school, at work or at the stadium. ^ “¡Échale ganas!” là câu cổ vũ đặc trưng của người Mexico, ở trường, chỗ làm hay sân vận động.

B2 regional mexico | Dar el avión
Donner l’avion ^ To give the plane ^ Đưa máy bay
Faire semblant d’écouter, dire oui à tout ^ To nod along without listening ^ Gật gù cho qua, giả vờ nghe
Dire oui oui sans écouter ^ To fob someone off ^ Ừ cho xong
Le conté mi problema y me dio el avión. ^ Je lui ai raconté mon problème et il m’a dit oui oui sans écouter. ^ I told him my problem and he just nodded along. ^ Tôi kể chuyện của mình mà anh ấy ừ cho xong.
Une phrase très courante au Mexique ; ailleurs, on risque de chercher l’avion ! ^ Very common in Mexico; elsewhere people may look for the plane! ^ Rất phổ biến ở Mexico; ở nơi khác người ta có thể đi tìm máy bay thật!

B1 regional argentina | Estar en el horno
Être dans le four ^ To be in the oven ^ Ở trong lò nướng
Être dans une situation très difficile ^ To be in big trouble ^ Gặp rắc rối to
Être cuit ^ To be toast ^ Toi đời
Si no llega el colectivo, estamos en el horno. ^ Si le bus n’arrive pas, on est cuits. ^ If the bus doesn’t come, we’re toast. ^ Nếu xe buýt không đến thì toi đời.
Les plus dramatiques ajoutent « con papas », avec des pommes de terre, comme le plat du dimanche. « Colectivo » est le bus en Argentine. ^ The more dramatic add “con papas”, with potatoes, like a Sunday roast. “Colectivo” is a bus in Argentina. ^ Ai thích nói quá thì thêm “con papas” (với khoai tây), như món nướng Chủ nhật. “Colectivo” là xe buýt ở Argentina.

B1 regional argentina | Tener fiaca
Avoir la fiaca ^ To have fiaca ^ Có “fiaca”
Avoir la flemme ^ To feel lazy ^ Lười
Avoir la flemme ^ I can’t be bothered ^ Lười chảy thây
Hoy tengo fiaca, me quedo en la cama. ^ Aujourd’hui j’ai la flemme, je reste au lit. ^ I feel lazy today, I’m staying in bed. ^ Hôm nay tôi lười, nằm trên giường thôi.
Encore un mot du lunfardo, venu de l’italien « fiacca » (fatigue). « La fiaca » est aussi une pièce de Ricardo Talesnik (1967) sur un employé qui refuse de se lever. ^ Another lunfardo word, from Italian “fiacca” (weariness). “La fiaca” is also a 1967 play by Ricardo Talesnik about an employee who refuses to get up. ^ Lại một từ lunfardo, gốc tiếng Ý “fiacca” (mệt mỏi). “La fiaca” cũng là vở kịch năm 1967 của Ricardo Talesnik về một nhân viên không chịu dậy.

A2 regional colombia | ¡Qué bacano!
Comme c’est bacano ! ^ How bacano! ^ Thật “bacano”!
Super, génial ^ Great, cool ^ Tuyệt, hay quá
Trop bien ! ^ Awesome! ^ Đã quá!
¡Qué bacano tu concierto! ^ Ton concert était super ! ^ Your gig was awesome! ^ Buổi diễn của bạn hay quá!
Très colombien ; « una nota » veut dire à peu près la même chose. « Bacán » s’entend aussi au Pérou, au Chili et en Équateur. ^ Very Colombian; “una nota” means much the same. “Bacán” is also heard in Peru, Chile and Ecuador. ^ Rất Colombia; “una nota” cũng có nghĩa gần giống. “Bacán” còn được dùng ở Peru, Chile và Ecuador.

B1 regional peru | Ser patas
Être pattes ^ To be paws ^ Là những cái chân
Être très amis ^ To be close friends ^ Là bạn thân
Être potes ^ To be mates ^ Là chiến hữu
Somos patas desde el colegio. ^ On est potes depuis l’école. ^ We’ve been mates since school. ^ Bọn mình là chiến hữu từ thời đi học.
Au Pérou, « mi pata » est mon pote. À chacun son mot : « parce » en Colombie, « pana » au Venezuela, « cuate » au Mexique, « tío » en Espagne. ^ In Peru “mi pata” is my mate. Everyone has a word: “parce” in Colombia, “pana” in Venezuela, “cuate” in Mexico, “tío” in Spain. ^ Ở Peru “mi pata” là bạn tôi. Mỗi nơi một từ: “parce” ở Colombia, “pana” ở Venezuela, “cuate” ở Mexico, “tío” ở Tây Ban Nha.

A2 regional cuba | ¿Qué bolá?
Quelle bolá ? ^ What bolá? ^ “Bolá” gì thế?
Salut, quoi de neuf ? ^ Hi, what’s up? ^ Chào, có gì mới không?
Quoi de neuf ? ^ What’s up? ^ Sao rồi?
¿Qué bolá, asere? ^ Quoi de neuf, mon pote ? ^ What’s up, mate? ^ Sao rồi bạn hiền?
Le salut informel des Cubains. « Asere » (ami) viendrait des langues d’Afrique de l’Ouest, très présentes dans la culture de l’île. ^ The informal Cuban greeting. “Asere” (friend) is thought to come from West African languages, a strong presence in the island’s culture. ^ Lời chào thân mật của người Cuba. “Asere” (bạn) được cho là từ các ngôn ngữ Tây Phi, vốn in dấu đậm trong văn hóa đảo quốc này.

B1 regional chile | Andar pato
Aller canard ^ To go about duck ^ Đi như vịt
Ne pas avoir d’argent ^ To have no money ^ Không có tiền
Être fauché ^ To be broke ^ Viêm màng túi
No puedo salir, ando pato. ^ Je ne peux pas sortir, je suis fauché. ^ I can’t go out, I’m broke. ^ Tôi không đi chơi được, viêm màng túi rồi.
Au Chili, « una luca » vaut mille pesos. En Espagne, on dirait « estar sin blanca » ou « estar pelado ». ^ In Chile “una luca” is a thousand pesos. Spain says “estar sin blanca” or “estar pelado”. ^ Ở Chile, “una luca” là một nghìn peso. Ở Tây Ban Nha nói “estar sin blanca” hoặc “estar pelado”.

A1 regional puertorico | ¡Wepa!
Wepa ! ^ Wepa! ^ Wepa!
Un cri de joie ou de fierté ^ A shout of joy or pride ^ Tiếng reo vui hoặc tự hào
Youpi ! ^ Woohoo! ^ Hú hú!
¡Wepa! ¡Ganamos el partido! ^ Youpi ! On a gagné le match ! ^ Woohoo! We won the match! ^ Hú hú! Mình thắng trận rồi!
On l’entend dans les fêtes, la salsa et les défilés portoricains, jusqu’à New York. ^ You hear it at Puerto Rican parties, in salsa and at parades, all the way to New York. ^ Bạn sẽ nghe thấy ở tiệc tùng, trong nhạc salsa và các cuộc diễu hành của người Puerto Rico, đến tận New York.

B1 regional ecuador | Estar chuchaqui
Être chuchaqui ^ To be chuchaqui ^ Bị “chuchaqui”
Avoir la gueule de bois ^ To be hungover ^ Mệt vì say rượu hôm trước
Avoir la gueule de bois ^ To be hungover ^ Vật vờ sau cơn say
Estoy chuchaqui, necesito un encebollado. ^ J’ai la gueule de bois, il me faut un encebollado. ^ I’m hungover, I need an encebollado. ^ Tôi còn mệt vì rượu, cần một bát encebollado.
Un mot venu du quichua, la langue des Andes équatoriennes. L’« encebollado », soupe de thon, manioc et oignon, passe pour le meilleur remède. ^ A word from Kichwa, the language of the Ecuadorian Andes. “Encebollado”, a tuna, cassava and onion soup, is said to be the best cure. ^ Từ gốc Kichwa, ngôn ngữ vùng Andes của Ecuador. “Encebollado”, món súp cá ngừ, sắn và hành, được coi là bài thuốc hay nhất.
`).forEach((b) => {
    const [n, c, p, es] = tete(b[0]), ex = b[4].split(' ^ ');
    window.EXPRESIONES.push({ n, c, p, es, lit: T(b[1]), sens: T(b[2]), eq: T(b[3]), ex, cult: T(b[5]) });
  });

  // ---------------------------------------------------------------- VERBES
  blocs(`
B1 pronominal | encontrarse con
Tomber sur, rencontrer par hasard ^ To run into, bump into ^ Tình cờ gặp
Ayer me encontré con tu hermana en el metro. ^ Hier je suis tombé sur ta sœur dans le métro. ^ Yesterday I bumped into your sister on the metro. ^ Hôm qua tôi tình cờ gặp chị bạn trên tàu điện ngầm.
« Encontrar » = trouver ; « encontrarse bien / mal » = se sentir bien / mal. ^ “Encontrar” = to find; “encontrarse bien / mal” = to feel well / ill. ^ “Encontrar” = tìm thấy; “encontrarse bien / mal” = thấy khỏe / mệt.

B1 pronominal | volverse + adjectif
Devenir (changement profond, souvent durable) ^ To become (deep, often lasting change) ^ Trở nên (thay đổi sâu, thường lâu dài)
Con los años se ha vuelto más tranquilo. ^ Avec l’âge, il est devenu plus calme. ^ He’s become calmer over the years. ^ Theo năm tháng, ông ấy trở nên điềm tĩnh hơn.
« Volver » sans « se » = revenir. ^ “Volver” without “se” = to come back. ^ “Volver” không có “se” = quay về.

B1 pronominal | hacerse + nom
Devenir (métier, idée, âge : par choix ou avec le temps) ^ To become (job, belief, age: by choice or over time) ^ Trở thành (nghề, tín ngưỡng, tuổi tác: do chọn hoặc theo thời gian)
Se hizo médica a los treinta años. ^ Elle est devenue médecin à trente ans. ^ She became a doctor at thirty. ^ Cô ấy trở thành bác sĩ năm ba mươi tuổi.
« Se hace tarde » = il se fait tard. ^ “Se hace tarde” = it’s getting late. ^ “Se hace tarde” = muộn rồi.

A2 pronominal | caerse
Tomber (par accident) ^ To fall over ^ Bị ngã
Me caí de la bici. ^ Je suis tombé de vélo. ^ I fell off my bike. ^ Tôi bị ngã xe đạp.
« Se me cayó el vaso » = j’ai fait tomber le verre (sans le vouloir). ^ “Se me cayó el vaso” = I dropped the glass (by accident). ^ “Se me cayó el vaso” = tôi lỡ làm rơi cốc.

B1 pronominal | olvidarse de
Oublier ^ To forget ^ Quên
No te olvides de llamar a tu madre. ^ N’oublie pas d’appeler ta mère. ^ Don’t forget to call your mother. ^ Đừng quên gọi cho mẹ nhé.
Trois façons : « olvidé la cita », « me olvidé de la cita », « se me olvidó la cita ». ^ Three ways: “olvidé la cita”, “me olvidé de la cita”, “se me olvidó la cita”. ^ Ba cách nói: “olvidé la cita”, “me olvidé de la cita”, “se me olvidó la cita”.

B1 pronominal | reírse de
Rire de, se moquer de ^ To laugh at ^ Cười, chế giễu
No te rías de mí. ^ Ne te moque pas de moi. ^ Don’t laugh at me. ^ Đừng cười tôi.
« Reírse con alguien » = rire avec quelqu’un : beaucoup plus gentil ! ^ “Reírse con alguien” = to laugh with someone: much nicer! ^ “Reírse con alguien” = cười cùng ai đó: dễ thương hơn nhiều!

A2 pronominal | enfadarse con
Se fâcher contre ^ To get angry with ^ Giận ai
Se enfadó conmigo por llegar tarde. ^ Il s’est fâché contre moi parce que j’étais en retard. ^ He got angry with me for being late. ^ Anh ấy giận tôi vì tôi đến muộn.
En Amérique latine : « enojarse con ». ^ In Latin America: “enojarse con”. ^ Ở Mỹ Latinh: “enojarse con”.

A2 pronominal | casarse con
Se marier avec ^ To marry ^ Kết hôn với
Se casa con Marta en junio. ^ Il se marie avec Marta en juin. ^ He’s marrying Marta in June. ^ Anh ấy cưới Marta vào tháng Sáu.
« Estar casado con » = être marié avec. ^ “Estar casado con” = to be married to. ^ “Estar casado con” = đã kết hôn với.

A2 pronominal | enamorarse de
Tomber amoureux de ^ To fall in love with ^ Yêu, phải lòng
Me enamoré de esta ciudad. ^ Je suis tombé amoureux de cette ville. ^ I fell in love with this city. ^ Tôi đã phải lòng thành phố này.
Piège : « de », pas « con ». ^ Trap: “de”, not “con”. ^ Bẫy: dùng “de”, không dùng “con”.

B1 pronominal | acostumbrarse a
S’habituer à ^ To get used to ^ Quen với
No me acostumbro a cenar tan tarde. ^ Je ne m’habitue pas à dîner si tard. ^ I can’t get used to having dinner so late. ^ Tôi không quen ăn tối muộn như vậy.
En Espagne, on dîne souvent vers 21 h ou 22 h ! ^ In Spain people often have dinner around 9 or 10 p.m.! ^ Ở Tây Ban Nha người ta thường ăn tối lúc 21 hoặc 22 giờ!

A2 pronominal | dedicarse a
Faire (comme métier), se consacrer à ^ To do for a living, devote oneself to ^ Làm nghề, chuyên tâm vào
¿A qué te dedicas? ^ Tu fais quoi dans la vie ? ^ What do you do for a living? ^ Bạn làm nghề gì?
La question la plus naturelle pour demander le métier de quelqu’un. ^ The most natural way to ask about someone’s job. ^ Cách tự nhiên nhất để hỏi nghề nghiệp.

B2 pronominal | negarse a
Refuser de ^ To refuse to ^ Từ chối làm gì
Se negó a firmar el contrato. ^ Elle a refusé de signer le contrat. ^ She refused to sign the contract. ^ Cô ấy từ chối ký hợp đồng.
« Negar » sans « se » = nier. ^ “Negar” without “se” = to deny. ^ “Negar” không có “se” = phủ nhận.

B2 pronominal | empeñarse en
S’obstiner à ^ To insist on, be set on ^ Khăng khăng, quyết làm bằng được
Se empeña en hacerlo todo solo. ^ Il s’obstine à tout faire seul. ^ He insists on doing everything alone. ^ Anh ấy cứ khăng khăng tự làm tất cả.
« Empeñar » sans « se » = mettre en gage un objet. ^ “Empeñar” without “se” = to pawn something. ^ “Empeñar” không có “se” = cầm đồ.

A2 pronominal | darse prisa
Se dépêcher ^ To hurry up ^ Nhanh lên, vội
¡Date prisa, que perdemos el tren! ^ Dépêche-toi, on va rater le train ! ^ Hurry up, we’ll miss the train! ^ Nhanh lên, lỡ tàu bây giờ!
En Amérique latine, on dit plutôt « apurarse » : « ¡apúrate! ». ^ Latin America prefers “apurarse”: “¡apúrate!”. ^ Ở Mỹ Latinh thường nói “apurarse”: “¡apúrate!”.

B2 pronominal | meterse en
Se mêler de, se fourrer dans ^ To get involved in, get into ^ Xen vào, dính vào
No te metas en mis asuntos. ^ Ne te mêle pas de mes affaires. ^ Don’t meddle in my business. ^ Đừng xen vào chuyện của tôi.
« Meterse con alguien » = embêter, provoquer quelqu’un. ^ “Meterse con alguien” = to pick on someone. ^ “Meterse con alguien” = trêu chọc, gây sự với ai.

B1 preposicion | creer en
Croire en ^ To believe in ^ Tin vào
No creo en la suerte. ^ Je ne crois pas à la chance. ^ I don’t believe in luck. ^ Tôi không tin vào vận may.
« Creer que » = penser que : « creo que sí ». ^ “Creer que” = to think that: “creo que sí”. ^ “Creer que” = nghĩ rằng: “creo que sí”.

B1 preposicion | insistir en
Insister pour, sur ^ To insist on ^ Nài nỉ, nhất quyết
Insistió en pagar la cena. ^ Il a insisté pour payer le dîner. ^ He insisted on paying for dinner. ^ Anh ấy nhất quyết trả tiền bữa tối.
Suivi de « en que » + subjonctif : « insiste en que vayas ». ^ Followed by “en que” + subjunctive: “insiste en que vayas”. ^ Theo sau là “en que” + giả định: “insiste en que vayas”.

B2 preposicion | consistir en
Consister en, à ^ To consist of ^ Bao gồm, cốt ở
El juego consiste en adivinar palabras. ^ Le jeu consiste à deviner des mots. ^ The game consists of guessing words. ^ Trò chơi là đoán từ.
Piège : toujours « en », jamais « de ». ^ Trap: always “en”, never “de”. ^ Bẫy: luôn dùng “en”, không bao giờ dùng “de”.

B1 preposicion | pasar por
Passer par, passer chercher ^ To go through, drop by ^ Đi ngang qua, ghé qua
Paso por tu casa a las nueve. ^ Je passe chez toi à neuf heures. ^ I’ll drop by your place at nine. ^ Chín giờ tôi ghé qua nhà bạn.
« Pasar por un mal momento » = traverser une mauvaise période. ^ “Pasar por un mal momento” = to go through a bad time. ^ “Pasar por un mal momento” = trải qua giai đoạn khó khăn.

B2 preposicion | pasar de
Se ficher de (familier) ^ To not care about (informal) ^ Mặc kệ (thân mật)
Paso de discutir con él. ^ Je n’ai aucune envie de discuter avec lui. ^ I can’t be bothered arguing with him. ^ Tôi chẳng buồn cãi với anh ta.
Surtout en Espagne. « Paso » tout seul = très peu pour moi. ^ Mainly in Spain. “Paso” on its own = count me out. ^ Chủ yếu ở Tây Ban Nha. “Paso” đứng một mình = cho tôi xin kiếu.

B1 preposicion | ir a por
Aller chercher ^ To go and get ^ Đi lấy, đi mua
Voy a por el pan. ^ Je vais chercher le pain. ^ I’m going to get the bread. ^ Tôi đi mua bánh mì.
En Amérique latine : « voy por el pan », sans « a ». ^ In Latin America: “voy por el pan”, without “a”. ^ Ở Mỹ Latinh: “voy por el pan”, không có “a”.

B1 preposicion | dar a
Donner sur (vue) ^ To look onto (view) ^ Nhìn ra (hướng)
La habitación da al mar. ^ La chambre donne sur la mer. ^ The room looks out onto the sea. ^ Căn phòng nhìn ra biển.
Utile à l’hôtel : « ¿da a la calle o al patio? ». ^ Handy at a hotel: “¿da a la calle o al patio?”. ^ Hữu ích ở khách sạn: “¿da a la calle o al patio?”.

C1 preposicion | dar por + participe
Considérer comme ^ To consider as ^ Coi như đã
Doy por terminada la reunión. ^ Je considère que la réunion est terminée. ^ I declare the meeting over. ^ Tôi xin coi như cuộc họp kết thúc.
Le participe s’accorde : « doy por perdidas las llaves ». « Dar por sentado » = tenir pour acquis. ^ The participle agrees: “doy por perdidas las llaves”. “Dar por sentado” = to take for granted. ^ Phân từ phải hòa hợp: “doy por perdidas las llaves”. “Dar por sentado” = coi là đương nhiên.

B1 preposicion | oler a
Sentir (une odeur) ^ To smell of ^ Có mùi
¡Qué bien huele a café! ^ Qu’est-ce que ça sent bon le café ! ^ It smells wonderfully of coffee! ^ Mùi cà phê thơm quá!
« Me huele mal » = ça me paraît louche. ^ “Me huele mal” = it seems fishy to me. ^ “Me huele mal” = tôi thấy có gì đáng ngờ.

B1 preposicion | saber a
Avoir un goût de ^ To taste of ^ Có vị
Este helado sabe a limón. ^ Cette glace a un goût de citron. ^ This ice cream tastes of lemon. ^ Kem này có vị chanh.
« Me supo a poco » = j’en aurais voulu plus. ^ “Me supo a poco” = I wanted more. ^ “Me supo a poco” = tôi thấy chưa đã.

B2 preposicion | coincidir con
Être d’accord avec ; tomber en même temps que ^ To agree with; to coincide with ^ Trùng với; đồng ý với
Mi cumpleaños coincide con la fiesta del pueblo. ^ Mon anniversaire tombe en même temps que la fête du village. ^ My birthday coincides with the village fair. ^ Sinh nhật tôi trùng với lễ hội của làng.
« Coincidimos en el ascensor » = on s’est croisés dans l’ascenseur. ^ “Coincidimos en el ascensor” = we ran into each other in the lift. ^ “Coincidimos en el ascensor” = chúng tôi gặp nhau trong thang máy.

C1 preposicion | aspirar a
Aspirer à, viser ^ To aspire to ^ Khao khát, nhắm tới
Aspira a dirigir la empresa. ^ Elle aspire à diriger l’entreprise. ^ She aspires to run the company. ^ Cô ấy khao khát điều hành công ty.
« Aspirar » sans « a » = inspirer de l’air ou passer l’aspirateur. ^ “Aspirar” without “a” = to breathe in or to vacuum. ^ “Aspirar” không có “a” = hít vào hoặc hút bụi.

C1 preposicion | carecer de
Manquer de, ne pas avoir ^ To lack ^ Thiếu, không có
El pueblo carece de hospital. ^ Le village n’a pas d’hôpital. ^ The village has no hospital. ^ Ngôi làng không có bệnh viện.
Registre soutenu ; à l’oral on dit « no tener ». ^ Formal; in speech people say “no tener”. ^ Văn phong trang trọng; khi nói người ta dùng “no tener”.

B1 preposicion | tener que ver con
Avoir un rapport avec ^ To have to do with ^ Có liên quan đến
Eso no tiene nada que ver conmigo. ^ Ça n’a rien à voir avec moi. ^ That has nothing to do with me. ^ Chuyện đó không liên quan gì đến tôi.
« ¡Nada que ver! » = rien à voir ! ^ “¡Nada que ver!” = not at all! ^ “¡Nada que ver!” = chẳng liên quan gì!

B1 preposicion | estar harto de
En avoir marre de ^ To be fed up with ^ Chán ngấy
Estoy harta de esperar. ^ J’en ai marre d’attendre. ^ I’m fed up with waiting. ^ Tôi chán ngấy việc chờ đợi rồi.
Accorde : harto, harta, hartos, hartas. ^ Make it agree: harto, harta, hartos, hartas. ^ Phải hòa hợp: harto, harta, hartos, hartas.

A2 perifrasis | ir a + infinitif
Aller faire (futur proche) ^ To be going to ^ Sắp, sẽ
Voy a estudiar esta noche. ^ Je vais étudier ce soir. ^ I’m going to study tonight. ^ Tối nay tôi sẽ học bài.
N’oublie pas le « a » : « voy a comer », jamais « voy comer ». ^ Don’t forget “a”: “voy a comer”, never “voy comer”. ^ Đừng quên “a”: “voy a comer”, không bao giờ là “voy comer”.

A2 perifrasis | tener que + infinitif
Devoir (obligation personnelle) ^ To have to ^ Phải
Tengo que irme ya. ^ Je dois partir maintenant. ^ I have to go now. ^ Tôi phải đi bây giờ.
Toujours « que », jamais « de ». ^ Always “que”, never “de”. ^ Luôn là “que”, không bao giờ là “de”.

A2 perifrasis | hay que + infinitif
Il faut (en général) ^ One must (in general) ^ Cần phải (nói chung)
Hay que beber mucha agua. ^ Il faut boire beaucoup d’eau. ^ You need to drink plenty of water. ^ Cần uống nhiều nước.
Impersonnel : on ne dit pas qui. Au passé : « había que » ou « hubo que ». ^ Impersonal: no subject. In the past: “había que” or “hubo que”. ^ Vô nhân xưng: không nói ai. Quá khứ: “había que” hoặc “hubo que”.

B1 perifrasis | soler + infinitif
Avoir l’habitude de ^ To usually do ^ Thường hay
Suelo desayunar a las ocho. ^ D’habitude, je prends mon petit-déjeuner à huit heures. ^ I usually have breakfast at eight. ^ Tôi thường ăn sáng lúc tám giờ.
Au passé : « solía » = j’avais l’habitude de. ^ In the past: “solía” = I used to. ^ Quá khứ: “solía” = ngày trước tôi thường.

B2 perifrasis | deber de + infinitif
Devoir (supposition) ^ Must (guess) ^ Chắc là (phỏng đoán)
Deben de ser las diez. ^ Il doit être dix heures. ^ It must be about ten. ^ Chắc khoảng mười giờ rồi.
« Deber » sans « de » = obligation : « debes estudiar ». ^ “Deber” without “de” = obligation: “debes estudiar”. ^ “Deber” không có “de” = nghĩa vụ: “debes estudiar”.

B2 perifrasis | ir + gérondif
Faire peu à peu ^ To do gradually ^ Dần dần
Voy entendiendo mejor a los nativos. ^ Je comprends de mieux en mieux les natifs. ^ I’m gradually understanding native speakers better. ^ Tôi dần dần hiểu người bản xứ hơn.
« Ve preparando la mesa » = commence à mettre la table. ^ “Ve preparando la mesa” = start setting the table. ^ “Ve preparando la mesa” = dọn bàn dần đi.

C1 perifrasis | andar + gérondif
Passer son temps à, être en train de (ici et là) ^ To go around doing ^ Cứ đi làm gì đó khắp nơi
Anda diciendo que te conoce. ^ Il raconte partout qu’il te connaît. ^ He’s going around saying he knows you. ^ Anh ta đi khắp nơi nói là quen bạn.
Souvent un peu critique. Très fréquent au Mexique. ^ Often slightly critical. Very common in Mexico. ^ Thường hơi có ý chê. Rất phổ biến ở Mexico.

B2 perifrasis | llegar a + infinitif
Finir par, aller jusqu’à ^ To manage to, go as far as ^ Đạt đến mức, rốt cuộc được
Llegó a ser presidenta. ^ Elle est devenue présidente. ^ She went on to become president. ^ Bà ấy đã trở thành tổng thống.
« Si lo llego a saber… » = si j’avais su… ^ “Si lo llego a saber…” = if I’d known… ^ “Si lo llego a saber…” = nếu mà tôi biết…

B1 perifrasis | acabar + gérondif
Finir par ^ To end up doing ^ Cuối cùng thì
Acabamos cenando en casa. ^ On a fini par dîner à la maison. ^ We ended up having dinner at home. ^ Cuối cùng chúng tôi ăn tối ở nhà.
Aussi avec « terminar » : « terminó llorando ». Ne confonds pas avec « acabar de ». ^ Also with “terminar”: “terminó llorando”. Don’t confuse with “acabar de”. ^ Cũng dùng với “terminar”: “terminó llorando”. Đừng nhầm với “acabar de”.

B1 locucion | tener en cuenta
Tenir compte de ^ To take into account ^ Tính đến, lưu ý
Ten en cuenta que los lunes cierran. ^ Tiens compte du fait que c’est fermé le lundi. ^ Bear in mind they’re closed on Mondays. ^ Lưu ý là thứ Hai họ đóng cửa.
Aussi « tomar en cuenta », surtout en Amérique latine. ^ Also “tomar en cuenta”, especially in Latin America. ^ Cũng có “tomar en cuenta”, nhất là ở Mỹ Latinh.

A2 locucion | echar la siesta
Faire la sieste ^ To take a nap ^ Ngủ trưa
Después de comer echo la siesta. ^ Après le déjeuner, je fais la sieste. ^ After lunch I take a nap. ^ Ăn trưa xong tôi ngủ trưa.
Le mot « siesta » vient du latin « sexta », la sixième heure, vers midi. ^ “Siesta” comes from Latin “sexta”, the sixth hour, around noon. ^ “Siesta” từ tiếng Latinh “sexta”, giờ thứ sáu, khoảng giữa trưa.

B1 locucion | echar la culpa
Rejeter la faute sur ^ To blame ^ Đổ lỗi
Siempre me echas la culpa a mí. ^ Tu rejettes toujours la faute sur moi. ^ You always blame me. ^ Bạn lúc nào cũng đổ lỗi cho tôi.
« Tener la culpa » = être responsable : « no tengo la culpa ». ^ “Tener la culpa” = to be at fault: “no tengo la culpa”. ^ “Tener la culpa” = có lỗi: “no tengo la culpa”.

B2 locucion | poner en marcha
Mettre en route, lancer ^ To start up, launch ^ Khởi động, triển khai
Han puesto en marcha un nuevo proyecto. ^ Ils ont lancé un nouveau projet. ^ They’ve launched a new project. ^ Họ đã triển khai một dự án mới.
Pour une machine, un projet ou une voiture. ^ For a machine, a project or a car. ^ Dùng cho máy móc, dự án hoặc xe hơi.

C1 locucion | caer en la cuenta
Comprendre tout à coup ^ To suddenly realise ^ Chợt hiểu ra
De pronto caí en la cuenta de mi error. ^ Tout à coup, j’ai compris mon erreur. ^ It suddenly dawned on me that I was wrong. ^ Bỗng nhiên tôi chợt hiểu ra lỗi của mình.
Plus soudain que « darse cuenta ». Familier : « ¡ya caigo! » = j’y suis ! ^ More sudden than “darse cuenta”. Informal: “¡ya caigo!” = I get it! ^ Đột ngột hơn “darse cuenta”. Thân mật: “¡ya caigo!” = à, hiểu rồi!

A2 locucion | pasarlo bien
Bien s’amuser ^ To have a good time ^ Vui vẻ
¡Que lo pases bien! ^ Amuse-toi bien ! ^ Have a good time! ^ Đi chơi vui nhé!
En Amérique latine : « pasarla bien » (¡que la pases bien!). ^ In Latin America: “pasarla bien” (¡que la pases bien!). ^ Ở Mỹ Latinh: “pasarla bien” (¡que la pases bien!).

B1 locucion | hacer caso
Écouter, obéir à ^ To pay attention to, obey ^ Nghe lời, để ý đến
Hazme caso y descansa. ^ Écoute-moi et repose-toi. ^ Listen to me and get some rest. ^ Nghe tôi, nghỉ ngơi đi.
« ¡Ni caso! » = n’y fais pas attention ! ^ “¡Ni caso!” = take no notice! ^ “¡Ni caso!” = kệ đi, đừng để ý!

B1 locucion | tomarse en serio
Prendre au sérieux ^ To take seriously ^ Xem trọng, làm nghiêm túc
Se toma muy en serio su trabajo. ^ Il prend son travail très au sérieux. ^ He takes his job very seriously. ^ Anh ấy làm việc rất nghiêm túc.
« ¿En serio? » tout seul = vraiment ? sérieusement ? ^ “¿En serio?” on its own = really? seriously? ^ “¿En serio?” đứng một mình = thật à? nghiêm túc đấy chứ?

B2 locucion | estar al tanto de
Être au courant de ^ To be up to date with ^ Nắm được tin tức về
¿Estás al tanto de la noticia? ^ Tu es au courant de la nouvelle ? ^ Have you heard the news? ^ Bạn biết tin chưa?
« Poner al tanto » = mettre au courant. ^ “Poner al tanto” = to bring up to speed. ^ “Poner al tanto” = báo cho ai biết tình hình.

C1 locucion | poner de manifiesto
Mettre en évidence ^ To highlight, reveal ^ Làm nổi bật, cho thấy rõ
El informe pone de manifiesto varios errores. ^ Le rapport met en évidence plusieurs erreurs. ^ The report highlights several errors. ^ Báo cáo cho thấy rõ nhiều sai sót.
Très utile dans une rédaction ou un exposé de niveau C1. ^ Very useful in a C1 essay or presentation. ^ Rất hữu ích trong bài viết hoặc bài thuyết trình trình độ C1.
`).forEach((b) => {
    const [n, c, es] = tete(b[0]);
    window.VERBOS_PREP.push({ n, c, es, sens: T(b[1]), ex: b[2].split(' ^ '), note: T(b[3]) });
  });
})();
