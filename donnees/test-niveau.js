// =====================================================================
//  Test de niveau : 10 questions par niveau, le test en tire 5 par palier
//  (modules/nivel.js), puis un texte à écrire (REDACCION_NIVEL).
//   c : choisir       [question, choix (le premier est le bon)]
//   t : écrire la forme [phrase à trou, réponses acceptées]
//   e : trouver l'erreur [phrase, rang du mot fautif (0…), correction]
//   l : lire          [texte, question, choix (le premier est le bon)]
//  Chaque question se termine par son explication, en français et en anglais.
// =====================================================================
(function () {
  const Q = window.TEST_NIVEAU = [];
  const c = (niv, q, choix, fr, en) => Q.push({ t: 'c', niv, q, choix: choix.split('|'), expl: { fr, en } });
  const t = (niv, q, rep, fr, en) => Q.push({ t: 't', niv, q, rep: rep.split('|'), expl: { fr, en } });
  const e = (niv, q, rang, juste, fr, en) => Q.push({ t: 'e', niv, q, rang, juste, expl: { fr, en } });
  const l = (niv, texte, q, choix, fr, en) => Q.push({ t: 'l', niv, texte, q, choix: choix.split('|'), expl: { fr, en } });

  // ------------------------------------------------------------------ A1
  c('A1', 'Hola, ¿cómo ___ llamas?', 'te|se|me|tu', '« Llamarse » avec tú : te llamas.', '“Llamarse” with tú: te llamas.');
  c('A1', 'Nosotros ___ de Canadá.', 'somos|estamos|son|hay', 'L’origine se dit avec « ser ».', 'Origin takes “ser”.');
  c('A1', 'Me ___ los gatos.', 'gustan|gusta|gusto|gustas', 'Le verbe s’accorde avec « los gatos », au pluriel.', 'The verb agrees with “los gatos”, plural.');
  c('A1', '¿Dónde ___ el baño, por favor?', 'está|es|hay|son', 'Situer une chose précise : « estar ».', 'Locating a specific thing: “estar”.');
  c('A1', 'En mi calle ___ dos farmacias.', 'hay|están|son|tienen', '« Hay » dit que quelque chose existe.', '“Hay” says that something exists.');
  t('A1', 'Mi hermana ___ en un hospital. (trabajar)', 'trabaja', 'Présent, ella : trabaja.', 'Present, ella: trabaja.');
  t('A1', 'Yo ___ veinte años. (tener)', 'tengo', 'Présent irrégulier : yo tengo.', 'Irregular present: yo tengo.');
  t('A1', 'Los niños ___ agua. (beber)', 'beben', 'Présent, ellos : beben.', 'Present, ellos: beben.');
  e('A1', 'Mi casa es grande y muy bonito', 6, 'bonita', '« Casa » est féminin : bonita.', '“Casa” is feminine: bonita.');
  l('A1', 'Me llamo Sara. Por la mañana trabajo en una tienda y por la tarde estudio en casa. Los domingos no trabajo: como con mis padres.', '¿Qué hace Sara los domingos?', 'Come con su familia|Trabaja en la tienda|Estudia en casa|Compra ropa', '« Como con mis padres » : elle mange avec ses parents.', '“Como con mis padres”: she eats with her parents.');

  // ------------------------------------------------------------------ A2
  t('A2', 'Ayer ___ al cine con mis amigos. (yo, ir)', 'fui', '« Ayer » appelle l’indefinido : fui.', '“Ayer” calls for the preterite: fui.');
  t('A2', 'El sábado pasado Marta ___ una tarta. (hacer)', 'hizo', 'Indefinido irrégulier : hizo.', 'Irregular preterite: hizo.');
  t('A2', 'De niño, yo ___ al fútbol todos los días. (jugar)', 'jugaba', 'Habitude passée : imparfait.', 'Past habit: imperfect.');
  t('A2', 'Voy a visitar a mi abuela. → Voy a ___. (con un pronombre)', 'visitarla', '« A mi abuela » devient « la », collé à l’infinitif.', '“A mi abuela” becomes “la”, attached to the infinitive.');
  c('A2', 'Cuando era pequeño, ___ en el campo.', 'vivía|viví|viviré|viva', 'Description dans le passé : imparfait.', 'Past description: imperfect.');
  c('A2', 'Este regalo es ___ ti.', 'para|por|a|de', 'Destinataire : « para ».', 'Recipient: “para”.');
  c('A2', '¿Conoces a mis primos? — Sí, ___ conozco.', 'los|les|se|lo', 'Complément direct masculin pluriel : los.', 'Masculine plural direct object: los.');
  c('A2', 'Madrid es ___ grande ___ Toledo.', 'más… que|más… de|tan… que|muy… que', 'Comparatif : más… que.', 'Comparative: más… que.');
  e('A2', 'Anoche vi a Pedro cuando salgo del trabajo', 5, 'salía', 'Récit au passé : « cuando salía ».', 'Past narration: “cuando salía”.');
  l('A2', 'Quería llamarte anoche desde la calle, pero me quedé sin batería. Cuando llegué a casa ya era muy tarde y pensé que estabas durmiendo.', '¿Por qué no llamó al llegar a casa?', 'Porque era muy tarde|Porque no tenía batería|Porque se durmió|Porque perdió el teléfono', 'La batterie explique l’appel manqué dans la rue ; à la maison, il était trop tard.', 'The battery explains the missed call in the street; at home it was too late.');

  // ------------------------------------------------------------------ B1
  t('B1', 'Quiero que tú ___ conmigo. (venir)', 'vengas', '« Querer que » + subjonctif.', '“Querer que” + subjunctive.');
  t('B1', 'Cuando ___ a casa esta noche, llámame. (tú, llegar)', 'llegues', '« Cuando » tourné vers le futur : subjonctif.', '“Cuando” about the future: subjunctive.');
  t('B1', 'No ___ tanto ruido, por favor. (tú, hacer)', 'hagas', 'Impératif négatif : no hagas.', 'Negative imperative: no hagas.');
  c('B1', '¿Le diste el libro a Juan? — Sí, ___ di.', 'se lo|le lo|lo le|se le', '« Le » devient « se » devant « lo ».', '“Le” becomes “se” before “lo”.');
  c('B1', 'Cuando llegamos, la película ya ___.', 'había empezado|ha empezado|empezaría|empiece', 'Action antérieure à une autre au passé : plus-que-parfait.', 'Action before another past action: past perfect.');
  c('B1', 'Aquí no hay nadie que ___ ayudarme.', 'pueda|puede|podrá|pudo', 'Après « no hay nadie que » : subjonctif.', 'After “no hay nadie que”: subjunctive.');
  c('B1', 'Dejé ___ fumar hace dos años.', 'de|a|por|en', '« Dejar de » + infinitif : arrêter de.', '“Dejar de” + infinitive: to stop doing.');
  c('B1', 'Perdí el autobús, ___ llegué tarde.', 'así que|aunque|porque|mientras', '« Así que » introduit la conséquence.', '“Así que” introduces the consequence.');
  e('B1', 'Es importante que todos llegan mañana a la hora', 4, 'lleguen', '« Es importante que » + subjonctif.', '“Es importante que” + subjunctive.');
  l('B1', 'Al principio, Elena no soportaba la ciudad: el ruido, las prisas, el metro lleno. Hoy, sin embargo, no la cambiaría por nada.', '¿Qué piensa Elena ahora?', 'Le gusta vivir en la ciudad|Quiere cambiar de ciudad|Echa de menos el silencio|No soporta el metro', '« No la cambiaría por nada » : elle ne l’échangerait pour rien au monde.', '“No la cambiaría por nada”: she wouldn’t trade it for anything.');

  // ------------------------------------------------------------------ B2
  t('B2', 'Si ___ más tiempo, viajaría por Sudamérica. (yo, tener)', 'tuviera|tuviese', 'Hypothèse irréelle : si + subjonctif imparfait.', 'Unreal condition: si + imperfect subjunctive.');
  t('B2', 'Me pidió que ___ la puerta. (yo, cerrar)', 'cerrara|cerrase', 'Demande au passé : subjonctif imparfait.', 'Past request: imperfect subjunctive.');
  t('B2', 'Llevo tres años ___ español. (estudiar)', 'estudiando', '« Llevar » + durée + gérondif.', '“Llevar” + time + gerund.');
  t('B2', '«Mañana iré a verte», me dijo. → Me dijo que al día siguiente ___ a verme.', 'iría|vendría|iba a ir|iba a venir', 'Discours rapporté : le futur devient conditionnel.', 'Reported speech: the future becomes conditional.');
  c('B2', 'No es que no ___ ir, es que no puedo.', 'quiera|quiero|querría|querré', '« No es que » + subjonctif.', '“No es que” + subjunctive.');
  c('B2', 'Habla como si lo ___ todo.', 'supiera|sabe|sepa|sabría', '« Como si » + subjonctif imparfait.', '“Como si” + imperfect subjunctive.');
  c('B2', 'El puente ___ por un ingeniero francés en 1890.', 'fue construido|estuvo construido|está construido|era construyendo', 'Voix passive avec « ser » + participe.', 'Passive voice with “ser” + participle.');
  c('B2', 'Te lo presto ___ me lo devuelvas mañana.', 'con tal de que|puesto que|a pesar de que|ya que', 'Condition : « con tal de que » + subjonctif.', 'Condition: “con tal de que” + subjunctive.');
  e('B2', 'Si lo habría sabido antes, te habría llamado', 2, 'hubiera', 'Après « si » irréel : hubiera, jamais le conditionnel.', 'After unreal “si”: hubiera, never the conditional.');
  l('B2', 'La empresa presume de flexibilidad, pero basta con pedir salir una hora antes para descubrir dónde acaba el discurso.', '¿Qué da a entender el autor?', 'Que la flexibilidad no es real|Que los horarios son buenos|Que los empleados salen pronto|Que el discurso fue largo', 'Ironie : dès qu’on demande un peu de souplesse, elle disparaît.', 'Irony: as soon as you ask for some flexibility, it vanishes.');

  // ------------------------------------------------------------------ C1
  t('C1', 'Por mucho que ___, no lo vas a convencer. (tú, insistir)', 'insistas', '« Por mucho que » + subjonctif quand l’issue est ouverte.', '“Por mucho que” + subjunctive when the outcome is open.');
  t('C1', '¡Ojalá me lo ___ dicho ayer! (tú, haber)', 'hubieras|hubieses', 'Regret : ojalá + subjonctif plus-que-parfait.', 'Regret: ojalá + past perfect subjunctive.');
  t('C1', 'Sea como ___, mañana lo sabremos. (ser)', 'sea|fuere', 'Tournure figée : « sea como sea ».', 'Set phrase: “sea como sea”.');
  c('C1', 'De ___ sabido, habría venido antes.', 'haberlo|haber|hubiera|habiendo', '« De haberlo sabido » = si lo hubiera sabido.', '“De haberlo sabido” = si lo hubiera sabido.');
  c('C1', 'Es una autora ___ novelas se han traducido a veinte idiomas.', 'cuyas|cuya|que sus|de las que', '« Cuyo » s’accorde avec la chose possédée : novelas.', '“Cuyo” agrees with the thing possessed: novelas.');
  c('C1', 'El proyecto se aprobó, ___ con varias condiciones.', 'si bien|sin embargo|por más|en cambio', '« Si bien » apporte une réserve dans la même phrase.', '“Si bien” adds a reservation within the same sentence.');
  c('C1', '«No tiene pelos en la lengua» significa que…', 'dice claramente lo que piensa|habla muy mal|guarda bien los secretos|no sabe qué decir', 'Ne pas mâcher ses mots.', 'To speak one’s mind bluntly.');
  c('C1', 'Apenas ___ la noticia, todos se marcharon.', 'se supo|se sabía|se sepa|se supiera', '« Apenas » + indefinido : à peine l’apprit-on que…', '“Apenas” + preterite: no sooner was it known than…');
  e('C1', 'Dudo de que habían leído el informe antes de firmarlo', 3, 'hubieran', '« Dudar de que » + subjonctif, ici au passé.', '“Dudar de que” + subjunctive, here in the past.');
  l('C1', 'Lejos de zanjar la polémica, las disculpas del ministro, tan medidas que parecían redactadas por un abogado, no hicieron sino avivarla.', '¿Qué efecto tuvieron las disculpas?', 'Empeoraron la polémica|Cerraron el asunto|Pasaron desapercibidas|Convencieron a los críticos', '« No hicieron sino avivarla » : elles n’ont fait que l’attiser.', '“No hicieron sino avivarla”: they only fuelled it.');

  // -------------------------------------- texte à écrire, selon le niveau atteint
  window.REDACCION_NIVEL = {
    A1: { mots: 25, sujets: [
      { es: 'Preséntate', fr: 'Présente-toi : qui tu es, où tu habites, ta famille et ce que tu aimes.', en: 'Introduce yourself: who you are, where you live, your family and what you like.' },
      { es: 'Un día normal', fr: 'Décris une journée normale : ce que tu fais le matin, l’après-midi et le soir.', en: 'Describe a normal day: what you do in the morning, afternoon and evening.' }] },
    A2: { mots: 45, sujets: [
      { es: 'Mi último viaje', fr: 'Raconte ton dernier voyage : où tu es allé·e, ce que tu as fait, comment c’était.', en: 'Tell about your last trip: where you went, what you did, what it was like.' },
      { es: 'Cuando era niño o niña', fr: 'Raconte ton enfance : tes habitudes, ton école et un souvenir précis.', en: 'Tell about your childhood: your habits, your school and one specific memory.' }] },
    B1: { mots: 70, sujets: [
      { es: 'Una decisión importante', fr: 'Raconte une décision importante, explique pourquoi tu l’as prise et ce que tu conseillerais à un ami.', en: 'Tell about an important decision, explain why you made it and what you would advise a friend.' },
      { es: 'Las redes sociales', fr: 'Les réseaux sociaux nous rapprochent-ils ? Donne ton avis, des raisons et un exemple.', en: 'Do social networks bring us closer? Give your opinion, reasons and an example.' }] },
    B2: { mots: 100, sujets: [
      { es: 'El teletrabajo', fr: 'Pour ou contre le télétravail ? Compare les arguments et dis ce que tu ferais si tu dirigeais une entreprise.', en: 'For or against remote work? Weigh the arguments and say what you would do if you ran a company.' },
      { es: 'Si pudiera volver atrás', fr: 'Si tu pouvais changer un moment de ton passé, lequel ? Explique ce qui aurait été différent.', en: 'If you could change one moment of your past, which one? Explain what would have been different.' }] },
    C1: { mots: 130, sujets: [
      { es: '¿Más libres con la tecnología?', fr: 'Jusqu’à quel point la technologie nous rend-elle plus libres ? Défends une thèse nuancée et réponds à une objection.', en: 'To what extent does technology make us freer? Defend a nuanced thesis and answer one objection.' },
      { es: 'Carta al director', fr: 'Écris à un journal pour réagir à une décision de ta ville que tu juges mauvaise, et propose une solution.', en: 'Write to a newspaper about a decision by your city that you find wrong, and suggest a solution.' }] },
  };
})();
