// =====================================================================
//  Mot à mot : prononciation (API) et sens de chaque mot espagnol.
//    M.pronunciar(mot, voix)   → 'ˈbweno' (es-ES : θ ; Amérique : s ; Río de la Plata : ʃ)
//    M.decouper(phrase)        → [{ m: 'por favor', av: '¿', ap: ',' }, …] mots et locutions
//    M.sens(mot)               → { fr, en, base } ou null
//    M.motsHTML(phrase, voix)  → mots cliquables, prononciation dessous
//  Le sens vient des petits mots ci-dessous, du vocabulaire et du conjugueur.
// =====================================================================
(function () {
  'use strict';

  // ------------------------------------------------------- prononciation
  const ATONES = new Set('para como pero cuando donde desde sobre entre porque aunque nuestro nuestra nuestros nuestras hasta contra'.split(' '));
  const V = 'aeiou', NUE = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' };
  const MOTS_X = { méxico: 'méjico', mexicano: 'mejicano', mexicana: 'mejicana', oaxaca: 'uajaca', oaxaqueño: 'uajaqueño', texas: 'tejas' };
  function unMot(mot, voix) {
    const am = voix && !/es-ES|es-GQ/.test(voix), plata = /es-(AR|UY)/.test(voix || '');
    const s = MOTS_X[mot] || mot, P = [];           // P : { p: son, v: voyelle, g: semi-voyelle, t: accent écrit }
    const son = (p, o) => P.push(Object.assign({ p }, o));
    const c = plata ? 'ʃ' : 'ʝ', ce = am ? 's' : 'θ';
    for (let i = 0; i < s.length; i++) {
      const x = s[i], y = s[i + 1] || '', av = P.length ? P[P.length - 1] : null, douce = !av || /[mnɲ]/.test(av.p);
      if (/[aeouiáéíóúü]/.test(x)) { const b = NUE[x] || (x === 'ü' ? 'u' : x); son(b, { v: true, t: !!NUE[x] }); continue; }
      if (x === 'c' && y === 'h') { son('tʃ'); i++; }
      else if (x === 'c') son(/[eiéí]/.test(y) ? ce : 'k');
      else if (x === 'q') { son('k'); if (y === 'u') i++; }
      else if (x === 'g' && /[eiéí]/.test(y)) son('x');
      else if (x === 'g') { son(douce ? 'g' : 'ɣ'); if (y === 'u' && /[eiéí]/.test(s[i + 2] || '')) i++; }
      else if (x === 'j') son('x');
      else if (x === 'l' && y === 'l') { son(c); i++; }
      else if (x === 'r' && y === 'r') { son('r'); i++; }
      else if (x === 'r') son(!av || /[nls]/.test(av.p) ? 'r' : 'ɾ');
      else if (x === 'b' || x === 'v') son(douce ? 'b' : 'β');
      else if (x === 'd') son(douce || (av && av.p === 'l') ? 'd' : 'ð');
      else if (x === 'z') son(ce);
      else if (x === 'ñ') son('ɲ');
      else if (x === 'y') { if (!y || !/[aeouáéóú]/.test(y)) son('i', { v: true }); else son(c); }
      else if (x === 'x') { if (!av) son('s'); else { son('k'); son('s'); } }
      else if (x === 'w') son('w', { g: true });
      else if (x !== 'h' && /[a-z]/.test(x)) son(x === 'n' && /[pbv]/.test(y) ? 'm' : x);
    }
    // Diphtongues : i, u sans accent à côté d'une voyelle deviennent semi-voyelles.
    P.forEach((z, i) => {
      if (!z.v || z.t || !/[iu]/.test(z.p)) return;
      const a = P[i - 1], b = P[i + 1];
      if (b && b.v && !b.g) { z.g = true; z.v = false; z.p = z.p === 'i' ? 'j' : 'w'; } else if (a && a.v && !a.t0) { z.g = true; z.v = false; z.f = true; z.p = z.p === 'i' ? 'i̯' : 'u̯'; }
    });
    const N = P.map((z, i) => (z.v ? i : -1)).filter((i) => i >= 0);
    if (N.length < 2 || ATONES.has(mot)) return P.map((z) => z.p).join('');
    let k = N.findIndex((i) => P[i].t);
    if (k < 0) k = /[aeiouns]$/.test(s) ? N.length - 2 : N.length - 1;
    // Début de la syllabe accentuée : attaque maximale permise en espagnol.
    let d = N[k]; while (d > 0 && P[d - 1].g && !P[d - 1].f) d--;
    if (d > 0 && !P[d - 1].v && !P[d - 1].g) { d--; if (d > 0 && /^[ɾl]$/.test(P[d].p) && /^(?:[pkfgɣbβ]|t|d|ð)$/.test(P[d - 1].p) && !(P[d].p === 'l' && /[tdð]/.test(P[d - 1].p))) d--; }
    return P.map((z, i) => (i === d ? 'ˈ' : '') + z.p).join('');
  }
  M.pronunciar = (txt, voix) => txt.toLowerCase().split(/[\s-]+/).map((m) => unMot(m.replace(/[^\p{L}]/gu, ''), voix)).filter(Boolean).join(' ');

  // --------------------------------------------------------- petits mots
  const PETITS = {};
  `el|le|the;la|la (devant un verbe : la, elle)|the (before a verb: it, her);los|les|the, them;las|les|the, them;lo|le, cela|it, him;un|un|a, one;una|une|a, one;unos|des, quelques|some;unas|des, quelques|some
  de|de|of, from;del|du (de + el)|of the;a|à (devant une personne : rien en français)|to;al|au (a + el)|to the;en|en, dans, sur|in, on;con|avec|with;sin|sans|without;por|par, pour|for, by, through;para|pour|for, in order to;desde|depuis|from, since;hasta|jusqu’à|until, up to;entre|entre|between;sobre|sur, au sujet de|on, about;hacia|vers|towards;según|selon|according to;contra|contre|against;durante|pendant|during;ante|devant, face à|before, facing;tras|après, derrière|after, behind;bajo|sous|under
  y|et|and;e|et (devant un son i)|and;o|ou|or;u|ou (devant un son o)|or;ni|ni|nor;pero|mais|but;sino|mais plutôt|but rather;que|que, qui|that, which;si|si|if;porque|parce que|because;aunque|même si, bien que|although;cuando|quand|when;como|comme|as, like;donde|où|where;mientras|pendant que|while;pues|eh bien, donc|well, so;entonces|alors|then, so;así|ainsi, comme ça|like this, so
  qué|que, quel, quoi|what, which;quién|qui|who;quiénes|qui|who;quien|qui|who;quienes|ceux qui|those who;cómo|comment|how;cuándo|quand|when;dónde|où|where;adónde|où (direction)|where to;cuál|lequel, quel|which;cuáles|lesquels, quels|which ones;cuánto|combien|how much;cuánta|combien de|how much;cuántos|combien de|how many;cuántas|combien de|how many
  yo|je, moi|I;tú|tu, toi|you;vos|tu, toi (Argentine, Uruguay…)|you (Argentina, Uruguay…);él|il, lui|he, him;ella|elle|she, her;usted|vous (une personne)|you (formal);ustedes|vous (plusieurs)|you (plural);nosotros|nous|we;nosotras|nous (féminin)|we (feminine);vosotros|vous (plusieurs amis, Espagne)|you (plural, Spain);ellos|ils, eux|they, them;ellas|elles|they, them;me|me|me, myself;te|te|you, yourself;se|se, lui (devant lo, la)|himself, herself, to him;nos|nous|us;os|vous (Espagne)|you (plural, Spain);le|lui, vous|him, her, you;les|leur, vous|them, you;mí|moi|me;ti|toi|you;conmigo|avec moi|with me;contigo|avec toi|with you
  mi|mon, ma|my;mis|mes|my;tu|ton, ta|your;tus|tes|your;su|son, sa, votre|his, her, your;sus|ses, vos|his, her, your;nuestro|notre|our;nuestra|notre|our;nuestros|nos|our;nuestras|nos|our;vuestro|votre|your;vuestra|votre|your;mío|à moi, mien|mine;mía|à moi, mienne|mine;tuyo|à toi, tien|yours;tuya|à toi, tienne|yours;suyo|à lui, à vous|his, yours;suya|à elle, à vous|hers, yours
  este|ce, cet (ici)|this;esta|cette (ici)|this;estos|ces (ici)|these;estas|ces (ici)|these;esto|ceci|this;ese|ce, cet (là)|that;esa|cette (là)|that;esos|ces (là)|those;esas|ces (là)|those;eso|cela, ça|that;aquel|ce… là-bas|that (over there);aquella|cette… là-bas|that (over there);aquí|ici|here;acá|ici|here;ahí|là|there;allí|là-bas|over there;allá|là-bas|over there
  no|non, ne… pas|no, not;sí|oui, si|yes;también|aussi|also, too;tampoco|non plus|neither;ya|déjà, maintenant|already, now;todavía|encore|still, yet;aún|encore|still, yet;muy|très|very;más|plus|more;menos|moins|less;mucho|beaucoup|a lot, much;mucha|beaucoup de|a lot of;muchos|beaucoup de|many;muchas|beaucoup de|many;poco|peu|little;poca|peu de|little;pocos|peu de|few;pocas|peu de|few;tan|si, aussi|so, as;tanto|autant, tant|so much;tanta|autant de|so much;tantos|autant de|so many;tantas|autant de|so many;bastante|assez|quite, enough;demasiado|trop|too, too much;solo|seulement, seul|only, alone;sólo|seulement|only;casi|presque|almost;bien|bien|well;mal|mal|badly;mejor|mieux, meilleur|better;peor|pire|worse;mejores|meilleurs|best, better;siempre|toujours|always;nunca|jamais|never;jamás|jamais|never;ahora|maintenant|now;luego|ensuite, plus tard|then, later;después|après, ensuite|after, later;antes|avant|before;hoy|aujourd’hui|today;ayer|hier|yesterday;mañana|demain, matin|tomorrow, morning;anoche|hier soir|last night;pronto|bientôt, tôt|soon;tarde|tard, après-midi|late, afternoon;cerca|près|near;lejos|loin|far;dentro|dedans, dans|inside;fuera|dehors|outside;además|en plus|besides
  algo|quelque chose|something;alguien|quelqu’un|someone;alguno|un, quelqu’un|some, any;alguna|une, quelque|some, any;algún|un, quelque|some, any;algunos|quelques|some;algunas|quelques|some;nada|rien|nothing;nadie|personne|nobody;ningún|aucun|no, none;ninguno|aucun|none;ninguna|aucune|none;otro|un autre|another;otra|une autre|another;otros|d’autres|others;otras|d’autres|others;todo|tout|everything, all;toda|toute|all, whole;todos|tous|all;todas|toutes|all;cada|chaque|each;mismo|même|same;misma|même|same;mismos|mêmes|same;cualquier|n’importe quel|any;cualquiera|n’importe lequel|anyone, any;ambos|les deux|both;varios|plusieurs|several;varias|plusieurs|several;tal|tel|such;tales|tels|such;demás|autres|rest, others;cuyo|dont le|whose;cuya|dont la|whose
  uno|un|one;dos|deux|two;tres|trois|three;cuatro|quatre|four;cinco|cinq|five;seis|six|six;siete|sept|seven;ocho|huit|eight;nueve|neuf|nine;diez|dix|ten;once|onze|eleven;doce|douze|twelve;trece|treize|thirteen;catorce|quatorze|fourteen;quince|quinze|fifteen;veinte|vingt|twenty;treinta|trente|thirty;cuarenta|quarante|forty;cincuenta|cinquante|fifty;cien|cent|a hundred;ciento|cent|a hundred;mil|mille|a thousand;primer|premier|first;primero|premier, d’abord|first;primera|première|first;segundo|deuxième, seconde|second;segunda|deuxième|second;tercer|troisième|third;tercero|troisième|third;tercera|troisième|third;medio|demi, moyen|half;media|demie|half
  hay|il y a|there is, there are;buen|bon|good;bueno|bon|good;buena|bonne|good;buenos|bons|good;buenas|bonnes, bonjour|good, hello;gran|grand|great;mal|mal|badly;malo|mauvais|bad;mala|mauvaise|bad;don|monsieur (devant un prénom)|Mr (before a first name);doña|madame (devant un prénom)|Mrs (before a first name);señor|monsieur|sir, Mr;señora|madame|madam, Mrs;señorita|mademoiselle|miss;vale|d’accord|okay;claro|bien sûr, clair|of course, clear;oiga|excusez-moi, écoutez|excuse me, listen;oye|dis, écoute|hey, listen;ay|oh là là, aïe|oh, ouch;che|dis donc (Argentine)|hey (Argentina);ojalá|pourvu que, j’espère|hopefully;adelante|allez-y, entrez|go ahead, come in;quizás|peut-être|maybe;quizá|peut-être|maybe;etc|etc.|etc.
  por favor|s’il vous plaît, s’il te plaît|please;buenos días|bonjour|good morning;buenas tardes|bonjour, bonsoir (après-midi)|good afternoon;buenas noches|bonsoir, bonne nuit|good evening, good night;de nada|de rien|you’re welcome;muchas gracias|merci beaucoup|thank you very much;hasta luego|à plus tard|see you later;hasta mañana|à demain|see you tomorrow;por supuesto|bien sûr|of course;desde luego|bien sûr|of course;de acuerdo|d’accord|agreed, okay;por ejemplo|par exemple|for example;por eso|c’est pourquoi|that’s why;por qué|pourquoi|why;sin embargo|cependant|however;así que|donc|so;a veces|parfois|sometimes;de verdad|vraiment|really;en efectivo|en espèces|in cash;con tarjeta|par carte|by card;ahora mismo|tout de suite|right now;otra vez|encore une fois|again;a partir de|à partir de|from;antes de|avant de|before;después de|après|after;cerca de|près de|near;lejos de|loin de|far from;al lado de|à côté de|next to;dentro de|dans|inside, within;encima de|sur, au-dessus de|on top of;debajo de|sous|under;delante de|devant|in front of;detrás de|derrière|behind;desde hace|depuis (durée)|for (duration);tal vez|peut-être|maybe;a lo mejor|peut-être|maybe;qué tal|comment ça va, comment est|how are things;lo siento|je suis désolé|I’m sorry;me gustaría|j’aimerais|I would like;más o menos|plus ou moins|more or less;por aquí|par ici|this way, around here;por fin|enfin|at last;en cuanto|dès que|as soon as;en cambio|en revanche|on the other hand;hay que|il faut|one must;tener que|devoir|to have to;tengo que|je dois|I have to;tiene que|il, elle doit ; vous devez|has to, you have to;tienes que|tu dois|you have to;es decir|c’est-à-dire|that is to say;para que|pour que|so that;ya que|puisque|since;a pesar de|malgré|in spite of;sobre todo|surtout|above all;todo el mundo|tout le monde|everybody;un poco|un peu|a little;un momento|un instant|one moment`
    .split(/[;\n]/).forEach((l) => { const [m, fr, en] = l.trim().split('|'); if (en) PETITS[m] = { fr, en, get vi() { return (window.VI_PETITS || {})[m]; } }; });

  // ------------------------------------------------ dictionnaire (à la demande)
  let D = null, LOC = null, FORMES = null;
  const sansArt = (s) => s.toLowerCase().replace(/[¿?¡!.,;:()«»"]/g, '').replace(/^(?:el\/la|el|la|los|las|un|una)\s+/, '').trim();
  function preparer() {
    if (D) return;
    D = new Map(); LOC = new Map();
    const mettre = (cle, o) => { const c = cle.includes(' ') ? LOC : D; if (!c.has(cle)) c.set(cle, o); };
    Object.keys(PETITS).forEach((m) => mettre(m, PETITS[m]));
    Object.keys((window.GLOSA || {})).forEach((m) => mettre(m, window.GLOSA[m]));
    VOCAB.forEach((th) => th.mots.forEach((m) => {
      const o = { fr: m.fr, en: m.en, get vi() { return m.vi; } }, b = sansArt(m.es);
      if (!b || b.split(' ').length > 4) return;
      b.split('/').length === 2 && !b.includes(' ') ? b.split('/').forEach((x) => x.length > 2 && mettre(x, o)) : mettre(b, o);
    }));
    // Formes conjuguées des verbes du vocabulaire absents du conjugueur.
    FORMES = new Map();
    const connus = new Set(CONJ.VERBES.map((v) => v.inf));
    D.forEach((o, inf) => {
      if (!/^\p{L}{2,}[aeií]r(?:se)?$/u.test(inf) || connus.has(inf) || !/^to /.test(o.en || '')) return;
      try {
        ['presente', 'indefinido', 'imperfecto', 'futuro', 'condicional', 'subjuntivo', 'imperativo'].forEach((tps) => CONJ.conjuguer(inf, tps).forEach((f) => { const k = f.split(' ').pop(); if (k.length > 2 && !FORMES.has(k)) FORMES.set(k, inf); }));
        const i = CONJ.infos(inf); [i.gerundio, i.participio].forEach((f) => { const k = f.split(' ').pop(); if (!FORMES.has(k)) FORMES.set(k, inf); });
      } catch (e) { /* verbe défectif */ }
    });
  }
  const verbe = (inf) => { const v = CONJ.VERBES.find((x) => x.inf === inf || x.inf === inf + 'se'); return v ? { fr: v.fr, en: v.en, base: v.inf } : D.has(inf) ? Object.assign({ base: inf }, D.get(inf)) : null; };
  const nonFinis = () => { if (!nonFinis.m) { nonFinis.m = new Map(); CONJ.VERBES.forEach((v) => { const i = CONJ.infos(v.inf); [i.gerundio, i.participio].forEach((f) => nonFinis.m.set(f.split(' ').pop(), v.inf)); }); } return nonFinis.m; };

  M.sens = (brut) => {
    preparer();
    const m = brut.toLowerCase().replace(/[^\p{L}\s-]/gu, '').trim();
    if (!m) return null;
    if (LOC.has(m)) return LOC.get(m);
    const avec = (b, o) => Object.assign({ base: b }, o);
    if (PETITS[m]) return PETITS[m];
    const conj = CONJ.retrouver(m)[0];
    if (D.has(m) && !(conj && /^(?:quiero|pago|vino)$/.test(m))) return D.get(m);
    if (conj) return verbe(conj.inf);
    if (nonFinis().has(m)) return verbe(nonFinis().get(m));
    if (FORMES.has(m)) return verbe(FORMES.get(m));
    // Pluriel, féminin, diminutif, adverbe
    const essais = [];
    if (/ces$/.test(m)) essais.push(m.replace(/ces$/, 'z'));
    if (/iones$/.test(m)) essais.push(m.replace(/ones$/, 'ón'));
    if (/[aeiou]nes$/.test(m)) essais.push(m.replace(/([aeiou])nes$/, (_, v) => ({ a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' }[v] + 'n')));
    if (/es$/.test(m)) essais.push(m.slice(0, -2));
    if (/s$/.test(m)) essais.push(m.slice(0, -1));
    const sing = m.replace(/s$/, '');
    if (/a$/.test(sing)) essais.push(sing.replace(/a$/, 'o'), sing.replace(/a$/, ''));
    if (/mente$/.test(m)) essais.push(m.replace(/mente$/, ''), m.replace(/amente$/, 'o'));
    const p = sing.match(/^(.+?)(?:c)?it([oa])$/); if (p) essais.push(p[1] + p[2], p[1], p[1].replace(/qu$/, 'c') + p[2], p[1] + 'e');
    const sup = sing.match(/^(.+?)ísim[oa]$/); if (sup) essais.push(sup[1] + 'o', sup[1], sup[1] + 'e', sup[1].replace(/qu$/, 'c') + 'o');
    for (const b of essais) { if (D.has(b)) return avec(b, D.get(b)); if (nonFinis().has(b)) return verbe(nonFinis().get(b)); if (FORMES.has(b)) return verbe(FORMES.get(b)); }
    // Pronoms collés : ayudarle, dígame, pagándolo
    const q = m.match(/^(.{2,}?)((?:me|te|se|nos|os|le|les)?(?:me|te|se|nos|os|lo|la|los|las|le|les))$/);
    if (q) for (const r of [q[1], M.sansAccents(q[1]), q[1] + 's']) { const v = /[aei]r$/.test(r) && verbe(r) || (CONJ.retrouver(r)[0] && verbe(CONJ.retrouver(r)[0].inf)) || (nonFinis().has(r) && verbe(nonFinis().get(r))) || (FORMES.has(r) && verbe(FORMES.get(r))); if (v) return v; }
    return null;
  };

  // Regroupe les locutions connues (quatre mots au plus) et sépare la ponctuation.
  M.decouper = (phrase) => {
    preparer();
    const bruts = phrase.split(/\s+/).filter(Boolean).map((x) => { const r = x.match(/^([^\p{L}\d]*)(.*?)([^\p{L}\d]*)$/u); return { av: r[1], m: r[2], ap: r[3] }; });
    const sortie = [];
    for (let i = 0; i < bruts.length; i++) {
      let n = Math.min(4, bruts.length - i);
      for (; n > 1; n--) {
        const g = bruts.slice(i, i + n);
        if (g.slice(0, -1).every((x) => !x.ap) && g.slice(1).every((x) => !x.av) && LOC.has(g.map((x) => x.m).join(' ').toLowerCase())) break;
      }
      const g = bruts.slice(i, i + n);
      sortie.push({ av: g[0].av, m: g.map((x) => x.m).join(' '), ap: g[n - 1].ap }); i += n - 1;
    }
    return sortie;
  };
  M.motsHTML = (phrase, voix) => M.decouper(phrase).map((x) => (x.m
    ? `<span class="mm">${M.esc(x.av)}<button type="button" class="mm-mot" data-mot="${M.esc(x.m)}" data-voix="${voix}"><b>${M.esc(x.m)}</b><i lang="es-fonipa">${M.esc(/\d/.test(x.m) ? '' : M.pronunciar(x.m, voix))}</i></button>${M.esc(x.ap)}</span>` : `<span>${M.esc(x.av + x.ap)}</span>`)).join(' ');
})();
