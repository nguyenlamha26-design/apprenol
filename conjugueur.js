// =====================================================================
//  Conjugueur espagnol : règles régulières, verbes à diphtongue,
//  changements orthographiques, irréguliers et verbes pronominaux.
//
//  Ajouter un verbe : V('infinitif', 'traduction fr', 'translation en', { options })
//    d    : changement de radical  'ie' (pensar) · 'ue' (volver, jugar) · 'i' (pedir)
//    yo   : 1re personne du présent irrégulière (tengo)
//    zc   : conozco, conduzco          y : construir (construyo)
//    h    : leer, creer, caer (leyó, leído)   acc : 'í' (envío) ou 'ú' (continúo)
//    pret : radical du passé simple fort (tuv-)   fut : radical du futur (tendr-)
//    part : participe   ger : gérondif   imp : impératif « tú »
//    f    : formes complètes imposées { presente: [...], indefinido: [...], ... }
//    niv  : niveau où le verbe devient utile (A1 par défaut)
// =====================================================================
(function () {
  'use strict';

  const PERS = ['yo', 'tú', 'él / ella / usted', 'nosotros / as', 'vosotros / as', 'ellos / ellas / ustedes'];
  const PRON_REFL = ['me', 'te', 'se', 'nos', 'os', 'se'];

  const VERBES = [];
  const V = (inf, fr, en, o) => VERBES.push({ inf, fr, en, o: o || {} });

  // ------------------------------------------------ verbes (≈ 130)
  // A1 — essentiels
  V('ser', 'être (identité)', 'to be (identity)', { f: {
    presente: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
    indefinido: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imperfecto: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'],
    subjuntivo: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'] }, imp: 'sé', freq: 1 });
  V('estar', 'être (état, lieu)', 'to be (state, place)', { f: {
    presente: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
    subjuntivo: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'] }, pret: 'estuv', imp: 'está', freq: 1 });
  V('tener', 'avoir', 'to have', { d: 'ie', yo: 'tengo', pret: 'tuv', fut: 'tendr', imp: 'ten', freq: 1 });
  V('haber', 'avoir (auxiliaire), y avoir', 'to have (auxiliary), there to be', { f: {
    presente: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'],
    subjuntivo: ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'],
    imperativo: ['—', '—', '—', '—', '—', '—'] }, pret: 'hub', fut: 'habr', niv: 'A2' });
  V('ir', 'aller', 'to go', { f: {
    presente: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
    indefinido: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imperfecto: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
    subjuntivo: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'] }, imp: 've', impNos: 'vamos', ger: 'yendo', freq: 1 });
  V('hacer', 'faire', 'to do, to make', { yo: 'hago', pret: 'hic', fut: 'har', part: 'hecho', imp: 'haz', freq: 1 });
  V('poder', 'pouvoir', 'can, to be able to', { d: 'ue', pret: 'pud', fut: 'podr', ger: 'pudiendo', freq: 1 });
  V('decir', 'dire', 'to say, to tell', { d: 'i', yo: 'digo', pret: 'dij', fut: 'dir', part: 'dicho', imp: 'di', freq: 1 });
  V('querer', 'vouloir, aimer', 'to want, to love', { d: 'ie', pret: 'quis', fut: 'querr', freq: 1 });
  V('saber', 'savoir', 'to know (facts)', { f: { subjuntivo: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'] }, yo: 'sé', pret: 'sup', fut: 'sabr', freq: 1 });
  V('venir', 'venir', 'to come', { d: 'ie', yo: 'vengo', pret: 'vin', fut: 'vendr', imp: 'ven', freq: 1 });
  V('poner', 'mettre', 'to put', { yo: 'pongo', pret: 'pus', fut: 'pondr', part: 'puesto', imp: 'pon', freq: 1 });
  V('salir', 'sortir', 'to go out, to leave', { yo: 'salgo', fut: 'saldr', imp: 'sal', freq: 1 });
  V('dar', 'donner', 'to give', { f: {
    presente: ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
    indefinido: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'],
    subjuntivo: ['dé', 'des', 'dé', 'demos', 'deis', 'den'] }, freq: 1 });
  V('ver', 'voir', 'to see', { f: {
    presente: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
    indefinido: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
    imperfecto: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'] }, part: 'visto', freq: 1 });
  V('hablar', 'parler', 'to speak', { freq: 1 });
  V('comer', 'manger', 'to eat', { freq: 1 });
  V('vivir', 'vivre, habiter', 'to live', { freq: 1 });
  V('trabajar', 'travailler', 'to work', { freq: 1 });
  V('estudiar', 'étudier', 'to study', { freq: 1 });
  V('beber', 'boire', 'to drink');
  V('escribir', 'écrire', 'to write', { part: 'escrito', freq: 1 });
  V('leer', 'lire', 'to read', { h: true, freq: 1 });
  V('llamarse', 's’appeler', 'to be called', { freq: 1 });
  V('llamar', 'appeler', 'to call');
  V('gustar', 'plaire', 'to like (to please)', { freq: 1 });
  V('comprar', 'acheter', 'to buy');
  V('mirar', 'regarder', 'to look at, to watch');
  V('escuchar', 'écouter', 'to listen');
  V('abrir', 'ouvrir', 'to open', { part: 'abierto' });
  V('cerrar', 'fermer', 'to close', { d: 'ie' });
  V('aprender', 'apprendre', 'to learn', { freq: 1 });
  V('comprender', 'comprendre', 'to understand');
  V('entender', 'comprendre', 'to understand', { d: 'ie' });
  V('necesitar', 'avoir besoin de', 'to need');
  V('tomar', 'prendre', 'to take, to drink');
  V('llegar', 'arriver', 'to arrive', { freq: 1 });
  V('pasar', 'passer', 'to pass, to happen');
  V('viajar', 'voyager', 'to travel');
  V('bailar', 'danser', 'to dance');
  V('cantar', 'chanter', 'to sing');
  V('cocinar', 'cuisiner', 'to cook');
  V('caminar', 'marcher', 'to walk');
  V('preguntar', 'demander (une question)', 'to ask');
  V('contestar', 'répondre', 'to answer');
  V('ayudar', 'aider', 'to help');
  V('esperar', 'attendre, espérer', 'to wait, to hope');
  V('pensar', 'penser', 'to think', { d: 'ie', freq: 1 });
  V('empezar', 'commencer', 'to begin', { d: 'ie' });
  V('preferir', 'préférer', 'to prefer', { d: 'ie' });
  V('volver', 'revenir, retourner', 'to come back', { d: 'ue', part: 'vuelto', freq: 1 });
  V('dormir', 'dormir', 'to sleep', { d: 'ue' });
  V('jugar', 'jouer', 'to play', { d: 'ue' });
  V('pedir', 'demander, commander', 'to ask for, to order', { d: 'i' });
  V('levantarse', 'se lever', 'to get up');
  V('ducharse', 'se doucher', 'to shower');
  V('acostarse', 'se coucher', 'to go to bed', { d: 'ue' });
  V('despertarse', 'se réveiller', 'to wake up', { d: 'ie' });
  V('conocer', 'connaître', 'to know (people, places)', { zc: true, freq: 1 });
  V('buscar', 'chercher', 'to look for');
  V('pagar', 'payer', 'to pay');
  V('encontrar', 'trouver', 'to find', { d: 'ue' });
  V('costar', 'coûter', 'to cost', { d: 'ue' });
  V('usar', 'utiliser', 'to use');
  V('ganar', 'gagner', 'to win, to earn');
  V('vender', 'vendre', 'to sell');
  V('correr', 'courir', 'to run');
  V('nadar', 'nager', 'to swim');
  V('creer', 'croire', 'to believe', { h: true });
  V('traer', 'apporter', 'to bring', { yo: 'traigo', pret: 'traj', part: 'traído', ger: 'trayendo' });
  V('oír', 'entendre', 'to hear', { f: {
    presente: ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'],
    indefinido: ['oí', 'oíste', 'oyó', 'oímos', 'oísteis', 'oyeron'],
    subjuntivo: ['oiga', 'oigas', 'oiga', 'oigamos', 'oigáis', 'oigan'] }, fut: 'oir', part: 'oído', ger: 'oyendo', imp: 'oye' });
  // A2
  V('recordar', 'se souvenir', 'to remember', { d: 'ue', niv: 'A2' });
  V('perder', 'perdre', 'to lose', { d: 'ie', niv: 'A2' });
  V('sentir', 'sentir, regretter', 'to feel, to be sorry', { d: 'ie', niv: 'A2' });
  V('sentirse', 'se sentir', 'to feel (oneself)', { d: 'ie', niv: 'A2' });
  V('vestirse', 's’habiller', 'to get dressed', { d: 'i', niv: 'A2' });
  V('servir', 'servir', 'to serve', { d: 'i', niv: 'A2' });
  V('repetir', 'répéter', 'to repeat', { d: 'i', niv: 'A2' });
  V('seguir', 'suivre, continuer', 'to follow, to keep on', { d: 'i', niv: 'A2' });
  V('elegir', 'choisir', 'to choose', { d: 'i', niv: 'A2' });
  V('coger', 'prendre, attraper', 'to take, to catch', { niv: 'A2' });
  V('mostrar', 'montrer', 'to show', { d: 'ue', niv: 'A2' });
  V('morir', 'mourir', 'to die', { d: 'ue', part: 'muerto', niv: 'A2' });
  V('caer', 'tomber', 'to fall', { yo: 'caigo', h: true, niv: 'A2' });
  V('conducir', 'conduire', 'to drive', { zc: true, pret: 'conduj', niv: 'A2' });
  V('traducir', 'traduire', 'to translate', { zc: true, pret: 'traduj', niv: 'A2' });
  V('ofrecer', 'offrir', 'to offer', { zc: true, niv: 'A2' });
  V('parecer', 'sembler', 'to seem', { zc: true, niv: 'A2' });
  V('construir', 'construire', 'to build', { y: true, niv: 'A2' });
  V('enviar', 'envoyer', 'to send', { acc: 'í', niv: 'A2' });
  V('almorzar', 'déjeuner', 'to have lunch', { d: 'ue', niv: 'A2' });
  V('divertirse', 's’amuser', 'to have fun', { d: 'ie', niv: 'A2' });
  V('quedarse', 'rester', 'to stay', { niv: 'A2' });
  V('irse', 's’en aller', 'to leave', { niv: 'A2', f: {
    presente: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
    indefinido: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imperfecto: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
    subjuntivo: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'],
    imperativo: ['—', 'vete', 'váyase', 'vámonos', 'idos', 'váyanse'] }, ger: 'yendo' });
  V('sentarse', 's’asseoir', 'to sit down', { d: 'ie', niv: 'A2' });
  V('casarse', 'se marier', 'to get married', { niv: 'A2' });
  V('nacer', 'naître', 'to be born', { zc: true, niv: 'A2' });
  V('romper', 'casser', 'to break', { part: 'roto', niv: 'A2' });
  V('descubrir', 'découvrir', 'to discover', { part: 'descubierto', niv: 'A2' });
  V('terminar', 'terminer', 'to finish', { niv: 'A2' });
  V('olvidar', 'oublier', 'to forget', { niv: 'A2' });
  V('mudarse', 'déménager', 'to move (house)', { niv: 'A2' });
  V('alquilar', 'louer', 'to rent', { niv: 'A2' });
  V('reservar', 'réserver', 'to book', { niv: 'A2' });
  V('probar', 'goûter, essayer', 'to taste, to try', { d: 'ue', niv: 'A2' });
  V('soñar', 'rêver', 'to dream', { d: 'ue', niv: 'A2' });
  V('llover', 'pleuvoir', 'to rain', { d: 'ue', niv: 'A2' });
  V('devolver', 'rendre', 'to give back', { d: 'ue', part: 'devuelto', niv: 'A2' });
  // B1
  V('conseguir', 'obtenir, réussir à', 'to get, to manage to', { d: 'i', niv: 'B1' });
  V('sugerir', 'suggérer', 'to suggest', { d: 'ie', niv: 'B1' });
  V('obtener', 'obtenir', 'to obtain', { d: 'ie', yo: 'obtengo', pret: 'obtuv', fut: 'obtendr', imp: 'obtén', niv: 'B1' });
  V('mantener', 'maintenir', 'to maintain', { d: 'ie', yo: 'mantengo', pret: 'mantuv', fut: 'mantendr', imp: 'mantén', niv: 'B1' });
  V('proponer', 'proposer', 'to propose', { yo: 'propongo', pret: 'propus', fut: 'propondr', part: 'propuesto', imp: 'propón', niv: 'B1' });
  V('suponer', 'supposer', 'to suppose', { yo: 'supongo', pret: 'supus', fut: 'supondr', part: 'supuesto', imp: 'supón', niv: 'B1' });
  V('producir', 'produire', 'to produce', { zc: true, pret: 'produj', niv: 'B1' });
  V('crecer', 'grandir', 'to grow', { zc: true, niv: 'B1' });
  V('agradecer', 'remercier', 'to thank', { zc: true, niv: 'B1' });
  V('resolver', 'résoudre', 'to solve', { d: 'ue', part: 'resuelto', niv: 'B1' });
  V('incluir', 'inclure', 'to include', { y: true, niv: 'B1' });
  V('destruir', 'détruire', 'to destroy', { y: true, niv: 'B1' });
  V('continuar', 'continuer', 'to continue', { acc: 'ú', niv: 'B1' });
  V('reunirse', 'se réunir', 'to meet, to gather', { acc: 'ú', niv: 'B1' });
  V('andar', 'marcher, aller', 'to walk, to go', { pret: 'anduv', niv: 'B1' });
  V('caber', 'tenir (dans)', 'to fit', { yo: 'quepo', pret: 'cup', fut: 'cabr', niv: 'B1' });
  V('valer', 'valoir', 'to be worth', { yo: 'valgo', fut: 'valdr', niv: 'B1' });
  V('cubrir', 'couvrir', 'to cover', { part: 'cubierto', niv: 'B1' });
  V('imprimir', 'imprimer', 'to print', { niv: 'B1' });
  V('preocuparse', 's’inquiéter', 'to worry', { niv: 'B1' });
  V('darse cuenta', 'se rendre compte', 'to realize', { niv: 'B1', alias: 'dar' });
  V('convertirse', 'devenir (se transformer)', 'to become', { d: 'ie', niv: 'B1' });
  V('ponerse', 'se mettre, devenir', 'to put on, to become', { yo: 'pongo', pret: 'pus', fut: 'pondr', part: 'puesto', imp: 'pon', niv: 'B1' });
  V('hacerse', 'devenir', 'to become', { yo: 'hago', pret: 'hic', fut: 'har', part: 'hecho', imp: 'haz', niv: 'B1' });
  V('quejarse', 'se plaindre', 'to complain', { niv: 'B1' });
  V('atreverse', 'oser', 'to dare', { niv: 'B1' });
  V('lograr', 'réussir à', 'to achieve', { niv: 'B1' });
  V('exigir', 'exiger', 'to demand', { niv: 'B1' });
  V('proteger', 'protéger', 'to protect', { niv: 'B1' });
  V('convencer', 'convaincre', 'to convince', { niv: 'B1' });
  V('averiguar', 'découvrir, vérifier', 'to find out', { niv: 'B2' });
  // B2 / C1
  V('satisfacer', 'satisfaire', 'to satisfy', { yo: 'satisfago', pret: 'satisfic', fut: 'satisfar', part: 'satisfecho', imp: 'satisfaz', niv: 'B2' });
  V('prever', 'prévoir', 'to foresee', { niv: 'B2', f: {
    presente: ['preveo', 'prevés', 'prevé', 'prevemos', 'prevéis', 'prevén'],
    indefinido: ['preví', 'previste', 'previó', 'previmos', 'previsteis', 'previeron'],
    imperfecto: ['preveía', 'preveías', 'preveía', 'preveíamos', 'preveíais', 'preveían'] }, part: 'previsto' });
  V('deshacer', 'défaire', 'to undo', { yo: 'deshago', pret: 'deshic', fut: 'deshar', part: 'deshecho', imp: 'deshaz', niv: 'B2' });
  V('disponer', 'disposer', 'to arrange, to have available', { yo: 'dispongo', pret: 'dispus', fut: 'dispondr', part: 'dispuesto', imp: 'dispón', niv: 'B2' });
  V('contradecir', 'contredire', 'to contradict', { d: 'i', yo: 'contradigo', pret: 'contradij', fut: 'contradir', part: 'contradicho', imp: 'contradice', niv: 'C1' });
  V('maldecir', 'maudire', 'to curse', { d: 'i', yo: 'maldigo', pret: 'maldij', part: 'maldecido', imp: 'maldice', niv: 'C1' });
  V('bendecir', 'bénir', 'to bless', { d: 'i', yo: 'bendigo', pret: 'bendij', part: 'bendecido', imp: 'bendice', niv: 'C1' });
  V('erguir', 'dresser', 'to raise, to straighten', { niv: 'C1', f: {
    presente: ['yergo', 'yergues', 'yergue', 'erguimos', 'erguís', 'yerguen'],
    indefinido: ['erguí', 'erguiste', 'irguió', 'erguimos', 'erguisteis', 'irguieron'],
    subjuntivo: ['yerga', 'yergas', 'yerga', 'irgamos', 'irgáis', 'yergan'] }, ger: 'irguiendo', imp: 'yergue' });
  V('asir', 'saisir', 'to seize', { yo: 'asgo', niv: 'C1' });
  V('yacer', 'gésir', 'to lie (buried)', { yo: 'yazco', niv: 'C1' });
  V('abolir', 'abolir', 'to abolish', { niv: 'C1' });
  V('soler', 'avoir l’habitude de', 'to usually do', { d: 'ue', niv: 'B2' });
  V('advertir', 'avertir', 'to warn', { d: 'ie', niv: 'B2' });
  V('arrepentirse', 'se repentir, regretter', 'to regret', { d: 'ie', niv: 'B2' });
  V('distinguir', 'distinguer', 'to distinguish', { niv: 'B2' });
  V('reducir', 'réduire', 'to reduce', { zc: true, pret: 'reduj', niv: 'B2' });
  V('huir', 'fuir', 'to flee', { y: true, niv: 'B2', f: { presente: ['huyo', 'huyes', 'huye', 'huimos', 'huis', 'huyen'], indefinido: ['hui', 'huiste', 'huyó', 'huimos', 'huisteis', 'huyeron'] } });
  V('reír', 'rire', 'to laugh', { niv: 'B2', f: {
    presente: ['río', 'ríes', 'ríe', 'reímos', 'reís', 'ríen'],
    indefinido: ['reí', 'reíste', 'rio', 'reímos', 'reísteis', 'rieron'],
    subjuntivo: ['ría', 'rías', 'ría', 'riamos', 'riais', 'rían'] }, fut: 'reir', part: 'reído', ger: 'riendo', imp: 'ríe' });
  V('enfrentarse', 'affronter', 'to face', { niv: 'B2' });
  V('comprometerse', 's’engager', 'to commit oneself', { niv: 'B2' });

  // --------------------------------------------------------- temps
  const TEMPS = [
    { id: 'presente', es: 'Presente', fr: 'Présent', en: 'Present', niv: 'A1', mode: 'ind',
      usage: { fr: 'Actions habituelles, vérités générales, état actuel ; aussi le futur proche quand le contexte l’indique.', en: 'Habits, general truths, current states; also near future when context makes it clear.' },
      ex: 'Todos los días como con mi familia.' },
    { id: 'perfecto', es: 'Pretérito perfecto', fr: 'Passé composé', en: 'Present perfect', niv: 'A2', mode: 'ind',
      usage: { fr: 'Passé lié au présent : aujourd’hui, cette semaine, déjà, jamais, encore. En Espagne surtout ; en Amérique on emploie plus l’indefinido.', en: 'Past connected to now: today, this week, already, ever, yet. Mostly in Spain; Latin America prefers the preterite.' },
      ex: 'Hoy he visitado el Museo del Prado.' },
    { id: 'indefinido', es: 'Pretérito indefinido', fr: 'Passé simple (passé ponctuel)', en: 'Preterite', niv: 'A2', mode: 'ind',
      usage: { fr: 'Action terminée à un moment précis du passé : ayer, el año pasado, en 1992. Équivaut souvent au passé composé français.', en: 'Completed action at a specific past time: ayer, last year, in 1992.' },
      ex: 'Ayer fuimos a la playa y comimos paella.' },
    { id: 'imperfecto', es: 'Pretérito imperfecto', fr: 'Imparfait', en: 'Imperfect', niv: 'A2', mode: 'ind',
      usage: { fr: 'Description, habitude ou action en cours dans le passé (cadre de l’histoire).', en: 'Description, habits and ongoing actions in the past (the background of a story).' },
      ex: 'Cuando era niña, vivía en Sevilla.' },
    { id: 'pluscuamperfecto', es: 'Pluscuamperfecto', fr: 'Plus-que-parfait', en: 'Past perfect', niv: 'B1', mode: 'ind',
      usage: { fr: 'Action antérieure à une autre action passée.', en: 'An action that happened before another past action.' },
      ex: 'Cuando llegué, el tren ya había salido.' },
    { id: 'futuro', es: 'Futuro simple', fr: 'Futur', en: 'Future', niv: 'A2', mode: 'ind',
      usage: { fr: 'Projets, prédictions, et supposition sur le présent (¿Dónde estará?).', en: 'Plans, predictions, and guesses about the present (¿Dónde estará? = Where can he be?).' },
      ex: 'El año que viene viajaré a Perú.' },
    { id: 'condicional', es: 'Condicional', fr: 'Conditionnel', en: 'Conditional', niv: 'B1', mode: 'ind',
      usage: { fr: 'Politesse, conseil, hypothèse ; supposition sur le passé.', en: 'Politeness, advice, hypotheses; guesses about the past.' },
      ex: 'Yo que tú, hablaría con ella. ¿Podrías ayudarme?' },
    { id: 'subjuntivo', es: 'Presente de subjuntivo', fr: 'Subjonctif présent', en: 'Present subjunctive', niv: 'B1', mode: 'subj',
      usage: { fr: 'Après souhait, émotion, doute, conseil (quiero que, ojalá, es importante que) et après cuando + futur.', en: 'After wishes, emotions, doubt, advice (quiero que, ojalá) and after cuando + future.' },
      ex: 'Ojalá que haga buen tiempo mañana.' },
    { id: 'subjImperfecto', es: 'Imperfecto de subjuntivo', fr: 'Subjonctif imparfait', en: 'Imperfect subjunctive', niv: 'B2', mode: 'subj',
      usage: { fr: 'Hypothèse irréelle (si tuviera…), subjonctif dans un contexte passé (quería que vinieras).', en: 'Unreal conditions (si tuviera…), subjunctive in a past context (quería que vinieras).' },
      ex: 'Si tuviera más tiempo, aprendería a bailar tango.' },
    { id: 'imperativo', es: 'Imperativo afirmativo', fr: 'Impératif affirmatif', en: 'Affirmative imperative', niv: 'A2', mode: 'imp',
      usage: { fr: 'Ordres, instructions, invitations. Les pronoms se collent à la fin : ¡Siéntate!', en: 'Commands, instructions, invitations. Pronouns attach at the end: ¡Siéntate!' },
      ex: 'Abre la ventana, por favor.' },
    { id: 'imperativoNeg', es: 'Imperativo negativo', fr: 'Impératif négatif', en: 'Negative imperative', niv: 'B1', mode: 'imp',
      usage: { fr: 'No + subjonctif présent. Les pronoms se placent avant le verbe : No te preocupes.', en: 'No + present subjunctive. Pronouns go before the verb: No te preocupes.' },
      ex: 'No hables tan rápido, por favor.' },
  ];
  const AUX = {
    perfecto: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'],
    pluscuamperfecto: ['había', 'habías', 'había', 'habíamos', 'habíais', 'habían'],
  };

  // --------------------------------------------------------- outils
  const ACC = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
  const DEACC = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' };
  const dernier = (s, c, r) => { const i = s.lastIndexOf(c); return i < 0 ? null : s.slice(0, i) + r + s.slice(i + 1); };
  const changer = (s, d) => {
    if (d === 'ie') return dernier(s, 'e', 'ie') || s;
    if (d === 'i') return dernier(s, 'e', 'i') || s;
    if (d === 'ue') return dernier(s, 'o', 'ue') || dernier(s, 'u', 'ue') || s;
    return s;
  };
  // Verbes en -ir à diphtongue : e → i, o → u (sintió, durmió).
  const changerFaible = (s, d) => (d === 'ue' ? dernier(s, 'o', 'u') || s : dernier(s, 'e', 'i') || s);
  const accentuerDernier = (s, a) => dernier(s, DEACC[a], a) || s;
  // Orthographe devant e (verbes en -ar) : c → qu, g → gu, z → c.
  const orthoE = (s) => s.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/z$/, 'c');

  function analyser(infBrut) {
    const entree = VERBES.find((v) => v.inf === infBrut);
    let inf = infBrut.split(' ')[0];
    const suite = infBrut.includes(' ') ? infBrut.slice(infBrut.indexOf(' ')) : '';
    const refl = /(ar|er|ir|ír)se$/.test(inf);
    if (refl) inf = inf.slice(0, -2);
    const cl = inf.endsWith('ar') ? 'ar' : inf.endsWith('er') ? 'er' : 'ir';
    let o = entree ? entree.o : {};
    if (o.alias) { const b = VERBES.find((x) => x.inf === o.alias); if (b) o = Object.assign({}, b.o, o); }
    return { inf0: inf, st: inf.slice(0, -2), cl, refl, suite, o, entree };
  }

  function presente(v) {
    if (v.o.f && v.o.f.presente) return v.o.f.presente.slice();
    const E = { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] }[v.cl];
    return E.map((e, i) => {
      const bota = [0, 1, 2, 5].includes(i);
      let s = v.st;
      if (bota && v.o.d) s = changer(s, v.o.d);
      if (bota && v.o.acc) s = accentuerDernier(s, v.o.acc);
      if (bota && v.o.y) s += 'y';
      if (i === 0) {
        if (v.o.yo) return v.o.yo;
        if (v.o.zc) return s.slice(0, -1) + 'zco';
        if (/g(er|ir)$/.test(v.inf0)) return s.slice(0, -1) + 'jo';
        if (/guir$/.test(v.inf0)) return s.slice(0, -1) + 'o';
        if (/[^aeiou]cer$/.test(v.inf0)) return s.slice(0, -1) + 'zo';
      }
      return s + e;
    });
  }

  function indefinido(v) {
    if (v.o.f && v.o.f.indefinido) return v.o.f.indefinido.slice();
    if (v.o.pret) {
      const s = v.o.pret; const j = /j$/.test(s);
      return [s + 'e', s + 'iste', (/c$/.test(s) ? s.slice(0, -1) + 'z' : s) + 'o', s + 'imos', s + 'isteis', s + (j ? 'eron' : 'ieron')];
    }
    const st = v.st;
    if (v.cl === 'ar') {
      let yo = st.replace(/c$/, 'qu').replace(/z$/, 'c');
      yo = /gu$/.test(st) ? st.slice(0, -1) + 'ü' : yo.replace(/g$/, 'gu');
      return [yo + 'é', st + 'aste', st + 'ó', st + 'amos', st + 'asteis', st + 'aron'];
    }
    if (v.o.h) return [st + 'í', st + 'íste', st + 'yó', st + 'ímos', st + 'ísteis', st + 'yeron'];
    if (v.o.y) return [st + 'í', st + 'iste', st + 'yó', st + 'imos', st + 'isteis', st + 'yeron'];
    const s3 = v.cl === 'ir' && v.o.d ? changerFaible(st, v.o.d) : st;
    return [st + 'í', st + 'iste', s3 + 'ió', st + 'imos', st + 'isteis', s3 + 'ieron'];
  }

  function imperfecto(v) {
    if (v.o.f && v.o.f.imperfecto) return v.o.f.imperfecto.slice();
    const E = v.cl === 'ar' ? ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'] : ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'];
    return E.map((e) => v.st + e);
  }

  function radicalFutur(v) { return v.o.fut || v.inf0; }
  const futuro = (v) => ['é', 'ás', 'á', 'emos', 'éis', 'án'].map((e) => radicalFutur(v) + e);
  const condicional = (v) => ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'].map((e) => radicalFutur(v) + e);

  function participio(v) {
    if (v.o.part) return v.o.part;
    if (v.cl === 'ar') return v.st + 'ado';
    return v.st + (v.o.h || /[aeo]$/.test(v.st) ? 'ído' : 'ido');
  }
  function gerundio(v) {
    if (v.o.ger) return v.o.ger;
    if (v.cl === 'ar') return v.st + 'ando';
    if (v.o.h || v.o.y || /[aeo]$/.test(v.st)) return v.st + 'yendo';
    if (v.cl === 'ir' && v.o.d) return changerFaible(v.st, v.o.d) + 'iendo';
    return v.st + 'iendo';
  }

  function subjuntivo(v) {
    if (v.o.f && v.o.f.subjuntivo) return v.o.f.subjuntivo.slice();
    const pres = presente(v);
    const E = v.cl === 'ar' ? ['e', 'es', 'e', 'emos', 'éis', 'en'] : ['a', 'as', 'a', 'amos', 'áis', 'an'];
    const sYo = pres[0].replace(/o$/, '');
    const orthoIR = (s) => (/guir$/.test(v.inf0) ? s.replace(/gu$/, 'g') : /g(er|ir)$/.test(v.inf0) ? s.replace(/g$/, 'j') : /[^aeiou]cer$/.test(v.inf0) ? s.replace(/c$/, 'z') : s);
    return E.map((e, i) => {
      const bota = [0, 1, 2, 5].includes(i);
      let s;
      if (bota || v.o.yo || v.o.zc || v.o.y) s = sYo;
      else if (v.o.d) s = v.cl === 'ir' ? orthoIR(changerFaible(v.st, v.o.d)) : orthoIR(v.st);
      else if (v.o.acc) s = v.st;
      else s = sYo;
      if (v.cl === 'ar') s = /gu$/.test(v.st) && s.endsWith('gu') ? s.slice(0, -1) + 'ü' : orthoE(s);
      return s + e;
    });
  }

  function subjImperfecto(v) {
    const ell = indefinido(v)[5];
    const r = ell.replace(/ron$/, '');
    return ['ra', 'ras', 'ra', 'ramos', 'rais', 'ran'].map((e, i) => {
      if (i !== 3) return r + e;
      const k = r.length - 1;
      return r.slice(0, k) + (ACC[r[k]] || r[k]) + e;
    });
  }

  // ------------------------------------------------- accent des enclitiques
  // Repère les noyaux vocaliques (approximation suffisante pour l'impératif).
  function noyaux(m) {
    const s = m.toLowerCase().replace(/(?<=[qg])u(?=[eiéí])/g, '_');
    const res = []; const re = /[aeiouáéíóúü]+/g; let x;
    while ((x = re.exec(s))) {
      // Deux voyelles fortes de suite = deux syllabes (le-a, ve-o).
      let txt = x[0], deb = x.index;
      const parts = txt.split(/(?<=[aeoáéó])(?=[aeoáéó])/);
      parts.forEach((p) => { res.push({ deb, fin: deb + p.length, txt: p }); deb += p.length; });
    }
    return res;
  }
  function syllabeTonique(m) {
    const n = noyaux(m);
    const idx = n.findIndex((g) => /[áéíóú]/.test(g.txt));
    if (idx >= 0) return { idx, n };
    const parDefaut = /[aeiouns]$/.test(m) ? n.length - 2 : n.length - 1;
    return { idx: Math.max(0, parDefaut), n };
  }
  function avecEnclitique(forme, pron) {
    const { idx } = syllabeTonique(forme);
    const mot = forme + pron;
    const n = noyaux(mot);
    const defaut = /[aeiouns]$/.test(mot) ? n.length - 2 : n.length - 1;
    if (/[áéíóú]/.test(forme) || idx === defaut) return mot;
    const g = n[idx];
    let pos = g.txt.search(/[aeo]/);
    if (pos < 0) pos = g.txt.length - 1;
    const p = g.deb + pos;
    return mot.slice(0, p) + (ACC[mot[p]] || mot[p]) + mot.slice(p + 1);
  }

  function imperativo(v, neg) {
    const sub = subjuntivo(v);
    if (neg) {
      return sub.map((f, i) => (i === 0 ? '—' : 'no ' + (v.refl ? PRON_REFL[i] + ' ' : '') + f));
    }
    if (v.o.f && v.o.f.imperativo) return v.o.f.imperativo.slice();
    const tu = v.o.imp || presente(v)[2];
    const vos = v.inf0.replace(/r$/, 'd');
    const nos = v.o.impNos || sub[3];
    const formes = ['—', tu, sub[2], nos, vos, sub[5]];
    if (!v.refl) return formes;
    return formes.map((f, i) => {
      if (i === 0) return f;
      if (i === 3) return avecEnclitique(f, '').replace(/s$/, '') + 'nos';
      if (i === 4) return v.cl === 'ir' ? f.replace(/id$/, 'íos') : f.replace(/d$/, 'os');
      return avecEnclitique(f, PRON_REFL[i]);
    });
  }

  // Dernière correction : « levantémos » doit garder l'accent écrit avant d'ôter le s.
  function nosReflexif(f) {
    const base = f; // ex. levantemos
    const { idx, n } = syllabeTonique(base);
    const g = n[idx]; let pos = g.txt.search(/[aeo]/); if (pos < 0) pos = g.txt.length - 1;
    const p = g.deb + pos;
    const acc = base.slice(0, p) + (ACC[base[p]] || base[p]) + base.slice(p + 1);
    return acc.replace(/s$/, '') + 'nos';
  }

  // ----------------------------------------------------- API principale
  function conjuguer(infBrut, temps) {
    const v = analyser(infBrut);
    const pr = (formes) => (v.refl ? formes.map((f, i) => PRON_REFL[i] + ' ' + f) : formes);
    const fin = (formes) => formes.map((f) => (f === '—' ? f : f + v.suite));
    let r;
    switch (temps) {
      case 'presente': r = pr(presente(v)); break;
      case 'indefinido': r = pr(indefinido(v)); break;
      case 'imperfecto': r = pr(imperfecto(v)); break;
      case 'futuro': r = pr(futuro(v)); break;
      case 'condicional': r = pr(condicional(v)); break;
      case 'subjuntivo': r = pr(subjuntivo(v)); break;
      case 'subjImperfecto': r = pr(subjImperfecto(v)); break;
      case 'perfecto': case 'pluscuamperfecto': {
        const p = participio(v);
        r = pr(AUX[temps].map((a) => a + ' ' + p)); break;
      }
      case 'imperativo': {
        r = imperativo(v, false);
        if (v.refl && !(v.o.f && v.o.f.imperativo)) r[3] = nosReflexif(subjuntivo(v)[3]);
        break;
      }
      case 'imperativoNeg': r = imperativo(v, true); break;
      default: r = [];
    }
    return fin(r);
  }

  // Formes « régulières » pour repérer les irrégularités à surligner.
  function reguliere(infBrut, temps) {
    const v = analyser(infBrut);
    const nu = { inf0: v.inf0, st: v.st, cl: v.cl, refl: false, suite: '', o: {} };
    const t = { presente, indefinido, imperfecto, futuro, condicional, subjuntivo, subjImperfecto }[temps];
    return t ? t(nu) : null;
  }

  function infos(infBrut) {
    const v = analyser(infBrut);
    return { participio: participio(v), gerundio: gerundio(v), refl: v.refl, groupe: v.cl, entree: v.entree };
  }

  // Index inverse : « tengo » → tener, presente, yo.
  let index = null;
  function retrouver(forme) {
    if (!index) {
      index = new Map();
      VERBES.forEach((vb) => TEMPS.forEach((t) => conjuguer(vb.inf, t.id).forEach((f, i) => {
        if (f === '—') return;
        const nue = f.replace(/^no /, '').replace(/^(me|te|se|nos|os) /, '');
        [f, nue, nue.split(' ').pop()].forEach((k) => {
          const c = k.toLowerCase();
          if (!index.has(c)) index.set(c, []);
          const l = index.get(c);
          if (!l.some((x) => x.inf === vb.inf && x.temps === t.id && x.p === i)) l.push({ inf: vb.inf, temps: t.id, p: i });
        });
      })));
    }
    return index.get(String(forme).toLowerCase().trim()) || [];
  }

  function verbeDuJour(j, niv) {
    const ordre = ['A1', 'A2', 'B1', 'B2', 'C1'];
    const l = VERBES.filter((v) => ordre.indexOf(v.o.niv || 'A1') <= ordre.indexOf(niv || 'A1'));
    return l[(j * 13) % l.length];
  }

  window.CONJ = { PERS, VERBES, TEMPS, conjuguer, reguliere, infos, retrouver, verbeDuJour, analyser };
})();
