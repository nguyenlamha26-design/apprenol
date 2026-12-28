// =====================================================================
//  Test de niveau : 4 questions par niveau, de la plus facile à la plus difficile.
//  [niveau, question, [choix], index de la bonne réponse]
// =====================================================================
window.TEST_NIVEAU = [
  ['A1', 'Hola, ¿cómo ___ llamas?', ['te', 'se', 'me'], 0],
  ['A1', 'Nosotros ___ de Canadá.', ['estamos', 'somos', 'son'], 1],
  ['A1', 'Me ___ los gatos.', ['gusta', 'gustan', 'gusto'], 1],
  ['A1', '¿Dónde ___ el baño, por favor?', ['es', 'hay', 'está'], 2],
  ['A2', 'Ayer ___ al cine con mis amigos.', ['voy', 'fui', 'iba'], 1],
  ['A2', 'Cuando era pequeño, ___ en el campo.', ['viví', 'vivía', 'viviré'], 1],
  ['A2', 'Este regalo es ___ ti.', ['por', 'para', 'a'], 1],
  ['A2', 'Mañana ___ a llover.', ['va', 'vas', 'ir'], 0],
  ['B1', 'Quiero que tú ___ conmigo.', ['vienes', 'vengas', 'vendrás'], 1],
  ['B1', 'Esta mañana ___ un café con Ana. (España)', ['he tomado', 'tomaba', 'tomaré'], 0],
  ['B1', '¿Le diste el libro a Juan? — Sí, ___ di.', ['le lo', 'se lo', 'lo le'], 1],
  ['B1', 'Cuando ___ a casa, llámame.', ['llegas', 'llegarás', 'llegues'], 2],
  ['B2', 'Si ___ más tiempo, viajaría por Sudamérica.', ['tendría', 'tuviera', 'tengo'], 1],
  ['B2', 'No creo que ___ razón.', ['tiene', 'tenga', 'tendrá'], 1],
  ['B2', 'Me pidió que ___ la puerta.', ['cierre', 'cerrara', 'cerraba'], 1],
  ['B2', 'Llevo tres años ___ español.', ['estudiar', 'estudiado', 'estudiando'], 2],
  ['C1', 'Por mucho que ___, no lo vas a convencer.', ['insistes', 'insistas', 'insistirás'], 1],
  ['C1', 'El hecho de que no ___ nada no significa que esté de acuerdo.', ['dice', 'diga', 'dijo'], 1],
  ['C1', '«Estoy constipado» significa…', ['Tengo un resfriado', 'Tengo problemas digestivos', 'Estoy avergonzado'], 0],
  ['C1', 'De ___ sabido, habría venido antes.', ['haber', 'haberlo', 'hubiera'], 1],
].map(([niv, q, choix, bon]) => ({ niv, q, choix, bon }));
