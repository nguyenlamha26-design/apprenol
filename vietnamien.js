// =====================================================================
//  Vietnamien : troisième langue d'appui du site. Les textes (donnees/vi/)
//  ne sont chargés que pour les personnes qui choisissent cette langue.
//   - window.VI        : dictionnaire « texte anglais → vietnamien »
//   - window.VI_VOC    : mots du vocabulaire, dans l'ordre de chaque thème
//   - window.VI_EXP / VI_VER : expressions et verbes à préposition
//   - window.VI_PETITS : petits mots (fiches au survol)
//  Un texte sans traduction s'affiche en anglais, avec une note en haut de page.
// =====================================================================
(function () {
  'use strict';
  const FICHIERS = ['interface', 'expresiones', 'vocab-a1', 'vocab-a2', 'vocab-b1', 'vocab-b2', 'vocab-c1', 'petits', 'tableaux', 'textes', 'textes-a2', 'textes-b1', 'textes-b2', 'textes-c1', 'nuevo-1'];
  let promesse = null;

  // Tableaux des leçons : la colonne française disparaît, l'anglaise devient vietnamienne.
  M.tableauLecon = (tab) => {
    if (M.lg() !== 'vi') return tab;
    const t = tab.tete, ote = t.map((h, i) => (h === 'Français' && t[i + 1] === 'English') || h === 'Veut dire');
    const ligne = (l) => l.filter((_, i) => !ote[i]).map((c) => VI_TAB[c] || c);
    return { tete: ligne(t), lignes: tab.lignes.map(ligne) };
  };
  M.viPret = false;
  M.chargerVi = () => promesse || (promesse = Promise.all(FICHIERS.map((f) => new Promise((ok, ko) => {
    const s = document.createElement('script');
    s.src = `donnees/vi/${f}.js`; s.async = false; s.onload = ok; s.onerror = () => ko(new Error(f));
    document.head.appendChild(s);
  }))).then(poser).catch((e) => { promesse = null; throw e; }));

  // Pose le vietnamien sur les mots et les expressions ; le reste se lit dans le dictionnaire.
  function poser() {
    const themes = new Map(VOCAB.map((t) => [t.id, t]));
    (window.VI_VOC || []).forEach((bloc) => bloc.trim().split('\n').forEach((l) => {
      const k = l.indexOf(':'), t = themes.get(l.slice(0, k).trim()), mots = l.slice(k + 1).trim().split('|');
      if (t && t.mots.length === mots.length) t.mots.forEach((m, i) => { m.vi = mots[i].trim(); });
    }));
    const met = (o, v) => { if (o && v) o.vi = v; };
    EXPRESIONES.forEach((x) => { const v = VI_EXP[x.es]; if (!v) return; met(x.lit, v[0]); met(x.sens, v[1]); met(x.eq, v[2]); if (v[3]) x.ex[3] = v[3]; met(x.cult, v[4]); });
    VERBOS_PREP.forEach((x) => { const v = VI_VER[x.es]; if (!v) return; met(x.sens, v[0]); if (v[1]) x.ex[3] = v[1]; met(x.note, v[2]); });
    M.viPret = true;
  }

  // Phrases fabriquées par Ñico et par le correcteur : on reconnaît leur modèle anglais.
  const PERS = (s) => s.split(' or ').join(' hoặc ');
  const T = (s) => (window.VI && VI[s]) || ({ present: 'hiện tại', future: 'tương lai' }[s]) || s;
  const MOTIFS = [
    [/^“(.+)” keeps its accent when it asks/, (a) => `“${a}” giữ dấu khi dùng để hỏi hoặc cảm thán.`],
    [/^“(.+)” is spelt with ñ\.$/, (a) => `“${a}” viết với ñ.`],
    [/^“(.+)” has no written accent\.$/, (a) => `“${a}” viết không dấu.`],
    [/^“(.+)”: the accent splits/, (a) => `“${a}”: dấu tách í hoặc ú khỏi nguyên âm bên cạnh, hai âm được đọc riêng.`],
    [/^“(.+)” has a written accent\.$/, (a) => `“${a}” có dấu viết.`],
    [/^“(.+)”: the stress is on the last syllable/, (a) => `“${a}”: nhấn âm tiết cuối và từ kết thúc bằng nguyên âm, n hoặc s, nên phải có dấu.`],
    [/^“(.+)”: the stress is on the second-to-last/, (a) => `“${a}”: nhấn âm tiết áp chót và từ kết thúc bằng phụ âm khác n hoặc s, nên phải có dấu.`],
    [/^“(.+)”: the stress falls three/, (a) => `“${a}”: nhấn từ âm tiết thứ ba tính từ cuối trở lên, luôn có dấu.`],
    [/^The verb agrees with the thing, not the person: .* Here: “(.+)”\.$/, (a) => `Động từ hòa hợp với vật, không phải với người: me gusta el café, me gustan los libros. Ở đây: “${a}”.`],
    [/^“(.+?)” goes with (.+?)\. With (.+), “(.+)” becomes “(.+)”\.$/, (u, p, q, v, b) => `“${u}” đi với ${PERS(p)}. Với ${PERS(q)}, “${v}” thành “${b}”.`],
    [/^“(.+?)” is in the (.+?)\. You need the (.+?) of “(.+)”: “(.+)”\.$/, (u, a, c, v, b) => `“${u}” ở thì ${T(a)}. Cần ${T(c)} của “${v}”: “${b}”.`],
    [/^“(.+?)” must be conjugated: (.+), (.+?) → “(.+)”\.$/, (u, p, c, b) => `Phải chia động từ “${u}”: ${PERS(p)}, ${T(c)} → “${b}”.`],
    [/^Here the verb stays in the infinitive: “(.+)”\.$/, (b) => `Ở đây động từ giữ nguyên mẫu: “${b}”.`],
    [/^You need the gerund of “(.+)”: “(.+)”\.$/, (v, b) => `Cần danh động từ của “${v}”: “${b}”.`],
    [/^You need the past participle of “(.+)”: “(.+)”\.$/, (v, b) => `Cần phân từ của “${v}”: “${b}”.`],
    [/^You need the verb “(.+?)” \((.+)\), not “(.+)”\.$/, (v, s, u) => `Cần động từ “${v}” (${T(s)}), không phải “${u}”.`],
    [/^Agreement: the noun is (masculine|feminine)( plural)?, so “(.+)”\.$/, (g, p, b) => `Hòa hợp: danh từ là ${T(g)}${p ? ' số nhiều' : ''}, nên “${b}”.`],
    [/^Agreement: you need the (plural|singular), “(.+)”\.$/, (n, b) => `Hòa hợp: cần ${n === 'plural' ? 'số nhiều' : 'số ít'}, “${b}”.`],
    [/^The plural ending is missing: “(.+)”\.$/, (b) => `Thiếu đuôi số nhiều: “${b}”.`],
    [/^Here it is singular: “(.+)”\.$/, (b) => `Ở đây là số ít: “${b}”.`],
    [/^Watch the ending: “(.+)”, not “(.+)”\.$/, (b, u) => `Chú ý phần đuôi: “${b}”, không phải “${u}”.`],
    [/^Spelling: “(.+)”, not “(.+)”\.$/, (b, u) => `Chính tả: “${b}”, không phải “${u}”.`],
    [/^The expected word is “(.+)”, not “(.+)”\.$/, (b, u) => `Từ cần điền là “${b}”, không phải “${u}”.`],
    [/^“(.+)” is missing\.$/, (b) => `Thiếu “${b}”.`],
    [/^“(.+)” shouldn’t be there\.$/, (u) => `Thừa “${u}”.`],
    [/^The verb must agree with “(.+)”\.$/, (b) => `Động từ phải hòa hợp với “${b}”.`],
    [/^“(.+)” is (masculine|feminine)\.$/, (s, g) => `“${s}” là ${T(g)}.`],
    [/^The adjective must agree with “(.+)”\.$/, (s) => `Tính từ phải hòa hợp với “${s}”.`],
    [/^A sentence ending in “(.+)” opens with “(.+)”\.$/, (f, o) => `Câu kết thúc bằng “${f}” phải mở đầu bằng “${o}”.`],
    [/^I’m (.+), nice to meet you\.$/, (n) => `Tôi là ${n}, rất vui được gặp bạn.`],
    [/^Nice to meet you\. I’m (.+)\.$/, (n) => `Rất vui được gặp bạn. Tôi là ${n}.`],
    [/^“(.+)” calls for a past tense\.$/, (s) => `“${s}” cần một thì quá khứ.`],
  ];

  // Vietnamien d'un objet { fr, en }, ou null.
  M.viDe = (o) => {
    if (o.vi) return o.vi;
    const en = o.en || o.fr; if (!en) return '';
    const d = window.VI && VI[en]; if (d) return d;
    for (const [re, f] of MOTIFS) { const m = re.exec(en); if (m) return f(...m.slice(1)); }
    manque();
    return null;
  };

  // Note discrète : une partie de la page n'est pas encore traduite.
  let attente = 0;
  const note = () => {
    let n = document.getElementById('note-vi');
    if (!n) { n = document.createElement('p'); n.id = 'note-vi'; n.className = 'note-vi doux petit'; n.lang = 'vi'; n.textContent = 'Phần này chưa dịch hết sang tiếng Việt, chỗ còn thiếu tạm hiển thị bằng tiếng Anh.'; const c = document.getElementById('contenu'); c.parentElement.insertBefore(n, c); }
    return n;
  };
  function manque() { if (attente || M.lg() !== 'vi') return; attente = setTimeout(() => { note().hidden = false; }, 0); }
  M.viNouvellePage = () => { clearTimeout(attente); attente = 0; const n = document.getElementById('note-vi'); if (n) n.hidden = true; };
})();
