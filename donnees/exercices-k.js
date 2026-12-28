// =====================================================================
//  Exercices — série 6 (A1 → C1) : 40 exercices, 8 par niveau, dans les
//  types récents. Raccourcis ch, pa, tri… définis dans exercices-i.js.
// =====================================================================
(function () {
  const { ch, pa, tri, er, tf, di, plus } = window.EXO_FORMES;

  // ------------------------------------------------------------------ A1
  plus('a1-saludos', pa('¿Cómo te llamas?=Me llamo Eva', '¿Qué tal?=Muy bien, gracias', '¿De dónde eres?=Soy de Lima', '¡Hasta mañana!=¡Adiós!'));
  plus('a1-genero', er('Las {flor>flores} son para mi madre.', 'Les fleurs sont pour ma mère.', 'The flowers are for my mother.'));
  plus('a1-ser-estar', ch('La sopa ___ caliente.', 'La soupe est chaude.', 'The soup is hot.', 'está', 'es', 'son'));
  plus('a1-presente', tri('yo', 'ellos', 'bebo|escribo|canto', 'beben|escriben|cantan'));
  plus('a1-numeros', di('El tren sale a las diez menos cuarto.', 'Le train part à dix heures moins le quart.', 'The train leaves at a quarter to ten.'));
  plus('a1-preguntas', tf('Me llamo Rosa.', 'Trouve la question (tú) qui commence par « ¿Cómo…? ».=Find the question (tú) starting with “¿Cómo…?”.', '¿Cómo te llamas?', '¿Cómo te llamas tú?'));
  plus('a1-adjetivos', pa('limpio=sucio', 'joven=mayor', 'fácil=difícil', 'lleno=vacío'));
  plus('a1-lugar', ch('La lámpara está ___ la mesa.', 'La lampe est sur la table.', 'The lamp is on the table.', 'sobre', 'encima', 'entre'));

  // ------------------------------------------------------------------ A2
  plus('a2-irregulares', er('Ellos {volven>vuelven} a casa a las seis.', 'Ils rentrent à la maison à six heures.', 'They get home at six.'));
  plus('a2-reflexivos', tf('Los niños se lavan las manos.', 'Remplace « los niños » par « tú ».=Replace “los niños” with “tú”.', 'Te lavas las manos.', 'Tú te lavas las manos.'));
  plus('a2-indefinido', pa('yo=fui', 'tú=fuiste', 'él=fue', 'nosotros=fuimos'));
  plus('a2-imperfecto', ch('Mi abuela siempre ___ pan los domingos.', 'Ma grand-mère faisait toujours du pain le dimanche.', 'My grandmother always made bread on Sundays.', 'hacía', 'hizo', 'hace'));
  plus('a2-comparar', di('Mi casa es más pequeña que la tuya.', 'Ma maison est plus petite que la tienne.', 'My house is smaller than yours.'));
  plus('a2-por-para', er('Estudio {por>para} ser médico.', 'J’étudie pour être médecin.', 'I’m studying to be a doctor.'));
  plus('a2-gerundio', tri('Verbes en -ar=-ar verbs', 'Verbes en -er / -ir=-er / -ir verbs', 'bailando|cocinando|estudiando', 'corriendo|viviendo|bebiendo'));
  plus('a2-obligacion', ch('No ___ que venir si no quieres.', 'Tu n’es pas obligé de venir si tu ne veux pas.', 'You don’t have to come if you don’t want to.', 'tienes', 'debes', 'hay'));

  // ------------------------------------------------------------------ B1
  plus('b1-perfecto', er('Ya he {hacido>hecho} los deberes.', 'J’ai déjà fait mes devoirs.', 'I’ve already done my homework.'));
  plus('b1-subjuntivo', tf('Llueve mañana.', 'Commence par « No quiero que… ».=Start with “No quiero que…”.', 'No quiero que llueva mañana.'));
  plus('b1-pronombres', pa('Dame el libro=Dámelo', 'Dame la llave=Dámela', 'Dale el libro=Dáselo', 'Dale las llaves=Dáselas'));
  plus('b1-imperativo', ch('___ aquí, por favor, señor.', 'Asseyez-vous ici, s’il vous plaît, monsieur.', 'Sit here, please, sir.', 'Siéntese', 'Siéntate', 'Se siente'));
  plus('b1-relativos', di('La película que vimos ayer era muy larga.', 'Le film que nous avons vu hier était très long.', 'The film we saw yesterday was very long.'));
  plus('b1-indefinidos', tri('Avec une personne=With a person', 'Avec une chose=With a thing', 'alguien|nadie|quienquiera', 'algo|nada|cualquier cosa'));
  plus('b1-pluscuamperfecto', ch('Cuando llegué, ellos ya ___.', 'Quand je suis arrivé, ils étaient déjà partis.', 'When I arrived, they had already left.', 'se habían ido', 'se han ido', 'se irían'));
  plus('b1-preposiciones', er('Pienso {de>en} ti todos los días.', 'Je pense à toi tous les jours.', 'I think about you every day.'));

  // ------------------------------------------------------------------ B2
  plus('b2-si', er('Si lo {habría>hubiera/hubiese} sabido, no habría venido.', 'Si je l’avais su, je ne serais pas venu.', 'If I had known, I wouldn’t have come.'));
  plus('b2-estilo-indirecto', tf('«¿Tienes hambre?»', 'Rapporte la question : « Me preguntó si… ».=Report the question: “Me preguntó si…”.', 'Me preguntó si tenía hambre.'));
  plus('b2-pasiva', di('El puente fue construido por los romanos.', 'Le pont a été construit par les Romains.', 'The bridge was built by the Romans.'));
  plus('b2-conectores', tri('Ajouter=Adding', 'Opposer=Contrasting', 'además|asimismo|incluso', 'sin embargo|en cambio|no obstante'));
  plus('b2-perifrasis', pa('Se puso a llorar=il s’est mis à pleurer=he started crying', 'Dejó de llorar=il a arrêté de pleurer=he stopped crying', 'Volvió a llorar=il a pleuré de nouveau=he cried again', 'Siguió llorando=il a continué à pleurer=he kept crying'));
  plus('b2-preposiciones', ch('Se enamoró ___ su profesor de baile.', 'Elle est tombée amoureuse de son professeur de danse.', 'She fell in love with her dance teacher.', 'de', 'con', 'a'));
  plus('b2-temporales', er('Te lo diré antes de que te {vas>vayas}.', 'Je te le dirai avant que tu partes.', 'I’ll tell you before you leave.'));
  plus('b2-lo-neutro', ch('No sabes ___ difícil que fue convencerlo.', 'Tu ne sais pas à quel point il a été difficile de le convaincre.', 'You don’t know how hard it was to convince him.', 'lo', 'el', 'qué'));

  // ------------------------------------------------------------------ C1
  plus('c1-matices', tf('Aunque sea caro, lo compraré.', 'Récris avec « por muy… que ».=Rewrite with “por muy… que”.', 'Por muy caro que sea, lo compraré.'));
  plus('c1-variantes', pa('coche (España)=carro (Colombia)', 'gafas (España)=lentes (México)', 'autobús (España)=guagua (Cuba)', 'melocotón (España)=durazno (Argentina)'));
  plus('c1-modismos', ch('Me lo dijo sin pelos en la ___.', 'Il me l’a dit sans mâcher ses mots.', 'He told me straight out, without mincing his words.', 'lengua', 'boca', 'cabeza'));
  plus('c1-registro', tri('Familier=Informal', 'Soutenu=Formal', 'currar|la pasta|un rollo', 'laborar|el patrimonio|un inconveniente'));
  plus('c1-enfasis', er('Fue entonces {que>cuando} comprendí la verdad.', 'C’est alors que j’ai compris la vérité.', 'It was then that I understood the truth.'));
  plus('c1-nominalizacion', pa('escaso=la escasez', 'terco=la terquedad', 'amplio=la amplitud', 'sensato=la sensatez'));
  plus('c1-acentuacion', di('Aún no sé por qué lo hizo.', 'Je ne sais toujours pas pourquoi il l’a fait.', 'I still don’t know why he did it.'));
  plus('c1-gerundio-participio', ch('___ el discurso, el público se levantó.', 'Le discours terminé, le public s’est levé.', 'Once the speech was over, the audience stood up.', 'Acabado', 'Acabando', 'Acabada'));
})();
