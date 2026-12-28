// =====================================================================
//  Monde 3D des conversations (three.js, tout est construit en code).
//    const w = await M.mundo3d(boite, { lieu, pnj, id })   → null sans WebGL
//    w.parler(secondes) · w.taire() · w.jeSuis(secondes) · w.geste('hola'|'si'|'no'|'da'|'piensa')
//    w.explorer(oui) · w.montrer('el pan') · w.objets · w.direction([dx, dz])  (déplacements)
//    w.evenement() · w.surMot = ({es,fr,en}, x, y) => {} · w.fermer()
//  Ajouter un lieu : une fonction dans LIEUX qui pose le décor autour du
//  personnage (x = 0, z = -0.95) ; le comptoir se trouve vers z = 0.
// =====================================================================
(function () {
  'use strict';
  const URL3 = 'https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.min.js';
  let chargement = null;
  const charger = () => chargement || (chargement = new Promise((ok, ko) => {
    if (window.THREE) return ok(window.THREE);
    const s = document.createElement('script'); s.src = URL3;
    s.onload = () => ok(window.THREE); s.onerror = () => { chargement = null; ko(new Error('three')); };
    document.head.appendChild(s);
  }));

  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.codePointAt(0)) >>> 0, 7);

  // ------------------------------------------------------- boîte à outils
  function outils(T) {
    const O = {}, mats = {};
    O.mat = (c, r = 0.75, o) => {
      const k = c + '|' + r + (o ? JSON.stringify(o) : '');
      return mats[k] || (mats[k] = new T.MeshStandardMaterial(Object.assign({ color: c, roughness: r }, o)));
    };
    O.pose = (m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); return m; };
    const maille = (g, c, r, o) => { const m = new T.Mesh(g, c && c.isMaterial ? c : O.mat(c, r, o)); m.castShadow = true; m.receiveShadow = true; return m; };
    O.maille = maille;
    // Pavé aux arêtes rondes, posé sur sa base (y = bas).
    const pavés = {};
    O.pave = (l, h, p, c, x = 0, y = 0, z = 0, r = 0.03, rug) => {
      const k = [l, h, p, r].join(); let g = pavés[k];
      if (!g) {
        r = Math.min(r, l / 2, h / 2, p / 2);
        g = pavés[k] = new T.BoxGeometry(2, 2, 2, 6, 6, 6);
        const P = g.attributes.position, N = g.attributes.normal, d = [l / 2, h / 2, p / 2], v = [0, 0, 0], n = new T.Vector3();
        for (let i = 0; i < P.count; i++) {
          const u = [P.getX(i), P.getY(i), P.getZ(i)];
          for (let a = 0; a < 3; a++) { const s = Math.sign(u[a]), q = Math.abs(u[a]); v[a] = q < 0.2 ? 0 : s * (d[a] - r * (1 - q) * 1.5); }
          const c0 = v.map((q, a) => Math.max(-(d[a] - r), Math.min(d[a] - r, q)));
          n.set(v[0] - c0[0], v[1] - c0[1], v[2] - c0[2]); if (n.lengthSq() < 1e-12) n.set(u[0], u[1], u[2]); n.normalize();
          P.setXYZ(i, c0[0] + n.x * r, c0[1] + n.y * r + d[1], c0[2] + n.z * r); N.setXYZ(i, n.x, n.y, n.z);
        }
      }
      return O.pose(maille(g, c, rug), x, y, z);
    };
    O.cyl = (r1, r2, h, c, x = 0, y = 0, z = 0, rug, n = 28) => O.pose(maille(new T.CylinderGeometry(r1, r2, h, n), c, rug), x, y + h / 2, z);
    O.boule = (r, c, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rug) => { const m = O.pose(maille(new T.SphereGeometry(r, 28, 20), c, rug), x, y, z); m.scale.set(sx, sy, sz); return m; };
    O.gelule = (r, h, c, x = 0, y = 0, z = 0, rug) => O.pose(maille(new T.CapsuleGeometry(r, h, 8, 18), c, rug), x, y, z);
    O.tour = (pts, c, x = 0, y = 0, z = 0, rug) => O.pose(maille(new T.LatheGeometry(pts.map(([a, b]) => new T.Vector2(a, b)), 32), c, rug), x, y, z);
    O.groupe = (...e) => { const g = new T.Group(); e.forEach((x) => x && g.add(x)); return g; };
    // Dessin sur une texture.
    O.toile = (l, h, dessin) => {
      const c = document.createElement('canvas'); c.width = l; c.height = h; const x = c.getContext('2d'); dessin(x, l, h);
      const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.redessiner = (f) => { f(x, l, h); t.needsUpdate = true; }; return t;
    };
    O.carreaux = (c1, c2, joint, n, rx, ry) => {
      const t = O.toile(256, 256, (x) => { const s = 256 / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { x.fillStyle = (i + j) % 2 ? c1 : c2; x.fillRect(i * s, j * s, s, s); x.strokeStyle = joint; x.lineWidth = 2; x.strokeRect(i * s, j * s, s, s); } });
      t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); return t;
    };
    O.planches = (c1, c2, c3, rx, ry) => {
      const t = O.toile(256, 256, (x) => { [c1, c2, c1, c3].forEach((c, i) => { x.fillStyle = c; x.fillRect(0, i * 64, 256, 64); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(0, i * 64, 256, 2); x.fillRect((i * 90 + 40) % 256, i * 64, 2, 64); x.fillStyle = 'rgba(0,0,0,.05)'; for (let k = 0; k < 5; k++) x.fillRect(0, i * 64 + 8 + k * 11, 256, 1.5); }); });
      t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); return t;
    };
    O.panneau = (l, h, tex, x, y, z, ry = 0) => { const m = O.pose(new T.Mesh(new T.PlaneGeometry(l, h), new T.MeshStandardMaterial({ map: tex, roughness: 0.8 })), x, y, z); m.rotation.y = ry; m.receiveShadow = true; return m; };
    // Écriteau : lignes de texte centrées, avec cadre arrondi.
    O.ecriteau = (l, h, lignes, fond, encre, x, y, z, ry = 0, police = 'Georgia, serif', bord) => {
      const px = 340, dessin = (tt) => (c, L, H) => {
        c.fillStyle = fond; c.fillRect(0, 0, L, H);
        if (bord) { c.strokeStyle = bord; c.lineWidth = Math.min(L, H) * 0.05; c.strokeRect(c.lineWidth, c.lineWidth, L - 2 * c.lineWidth, H - 2 * c.lineWidth); }
        c.fillStyle = encre; c.textAlign = 'center'; c.textBaseline = 'middle';
        tt.forEach((s, i) => { let t = H / (tt.length + 0.7) * 0.8; c.font = `700 ${t}px ${police}`; const w = c.measureText(s).width; if (w > L * 0.88) { t *= L * 0.88 / w; c.font = `700 ${t}px ${police}`; } c.fillText(s, L / 2, H * (i + 0.85) / (tt.length + 0.7)); });
      };
      const tex = O.toile(Math.round(l * px), Math.round(h * px), dessin(lignes));
      const m = O.panneau(l, h, tex, x, y, z, ry); m.ecrire = (tt) => tex.redessiner(dessin(tt)); return m;
    };
    // Donne un nom espagnol à un objet : on le touche pour l'entendre.
    O.nom = (m, txt) => { const [es, fr, en] = txt.split('|'); m.userData.mot = { es, fr, en }; return m; };
    O.vider = (scene) => scene.traverse((x) => { if (x.geometry) x.geometry.dispose(); const m = x.material; if (m) { if (m.map) m.map.dispose(); m.dispose(); } });
    return O;
  }

  // ----------------------------------------------------------- personnages
  const PEAUX = { '🏻': 0xf6cfae, '🏼': 0xeeb990, '🏽': 0xcf9365, '🏾': 0x9c6240, '🏿': 0x6b4029 };
  const CHEVEUX = [0x2b1a14, 0x4a2c1c, 0x6e4122, 0x1c1717, 0x8a5226];
  function portrait(pnj, id, lieu) {
    const e = pnj.emoji || '', h = hash(pnj.nom + id);
    const ton = (e.match(/🏻|🏼|🏽|🏾|🏿/) || [])[0];
    const femme = M.perfilVoz(pnj).g === 'f';               // même règle que la voix (modules/voz.js)
    return {
      femme, peau: PEAUX[ton] || [0xeeb990, 0xcf9365, 0xdba57a][h % 3], age: /👵|👴|🦳/.test(e), enfant: /👧|👦/.test(e),
      barbe: /🧔/.test(e) || (!femme && !/👦/.test(e) && h % 4 === 1), chauve: /🦳/.test(e) && !femme,
      cheveux: /👵|👴|🦳/.test(e) ? 0xd9d6d2 : /🦰/.test(e) ? 0xb4532a : CHEVEUX[(h >>> 3) % CHEVEUX.length],
      coiffure: femme ? ['chignon', 'carre', 'queue', 'long'][(h >>> 5) % 4] : ['court', 'meche', 'boucle'][(h >>> 5) % 3],
      tenue: { panaderia: 'boulanger', hospital: 'blouse', banco: 'costume', avion: 'equipage', aeropuerto: 'equipage', escuela: 'prof', cafe: 'tablier', mercado: 'tablier', hotel: 'costume', oficina: 'costume', tienda: 'polo', farmacia: 'blouse', restaurante: 'tablier', gimnasio: 'polo', estacion: 'equipage' }[lieu] || 'civil',
      teinte: [0xc8553d, 0x2f7f86, 0x7a5ba8, 0xb4476b, 0x3f7d4f][(h >>> 7) % 5], lunettes: (h >>> 9) % 4 === 0,
    };
  }

  function personnage(T, O, p, deDos) {
    const g = new T.Group(), peau = O.mat(p.peau, 0.62), P = {};
    const T1 = { boulanger: [0xfdf7ec, 0x5a4636], blouse: [0xffffff, 0x3c8f93], costume: [0x33476b, 0x2a3142], equipage: [0x1f3a66, 0x1b2a45], prof: [p.teinte, 0x4a3f55], tablier: [0xf4ead7, 0x4a4038], polo: [p.teinte, 0x39414f], civil: [p.teinte, 0x3a4a63], joueur: [0xe9a63a, 0x35506e] }[p.tenue];
    const haut = O.mat(T1[0], 0.82), bas = O.mat(T1[1], 0.85);
    // Jambes et chaussures
    P.j = [-1, 1].map((s) => { const h = O.pose(new T.Group(), s * 0.105, 0.69, 0), k = O.pose(new T.Group(), 0, -0.3, 0); h.add(O.gelule(0.087, 0.2, bas, 0, -0.14, 0), k); k.add(O.gelule(0.081, 0.2, bas, 0, -0.13, 0), O.boule(0.1, 0x3a2b26, s * 0.005, -0.33, 0.045, 0.95, 0.6, 1.45)); g.add(h); return { h, k }; });
    // Tronc arrondi
    const tronc = P.tronc = O.pose(new T.Group(), 0, 0.72, 0); g.add(tronc);
    const large = p.femme ? 0.92 : 1.02;
    const buste = O.tour([[0, -0.1], [0.17, -0.1], [0.225, -0.05], [0.235, 0.05], [0.21, 0.2], [0.225, 0.34], [0.215, 0.44], [0.15, 0.53], [0.075, 0.57], [0, 0.575]], haut); buste.scale.set(large, 1, 0.78); tronc.add(buste);
    tronc.add(O.cyl(0.072, 0.082, 0.14, peau, 0, 0.54, 0));
    if (p.tenue === 'boulanger' || p.tenue === 'tablier') {
      const c = p.tenue === 'boulanger' ? 0x9c4a2f : 0x3f7d4f;
      const t = O.tour([[0.238, -0.12], [0.247, 0.05], [0.222, 0.2], [0.23, 0.31]], O.mat(c, 0.85, { side: 2 })); t.geometry = new T.LatheGeometry([[0.24, -0.16], [0.25, 0.05], [0.225, 0.2], [0.236, 0.32]].map(([a, b]) => new T.Vector2(a, b)), 24, -1.05, 2.1); t.scale.set(large, 1, 0.8); tronc.add(t);
      [-1, 1].forEach((s) => { const b = O.pave(0.035, 0.24, 0.012, c, s * 0.11, 0.3, 0.172, 0.006); b.rotation.x = -0.22; tronc.add(b); });
    }
    if (p.tenue === 'blouse') { const v = O.maille(new T.ConeGeometry(0.075, 0.2, 3), 0x3fa6a0, 0.8); v.position.set(0, 0.42, 0.143); v.rotation.set(-0.3, Math.PI, Math.PI); v.scale.z = 0.4; tronc.add(v); const c = O.pave(0.012, 0.5, 0.01, 0xc9d6da, 0, -0.06, 0.185, 0.004); tronc.add(c); const col = O.maille(new T.TorusGeometry(0.115, 0.014, 8, 24, 4.2), 0x44525c, 0.4); col.position.set(0, 0.46, 0.05); col.rotation.set(1.1, 0, 2.62); tronc.add(col, O.cyl(0.028, 0.028, 0.012, 0xb9c4cb, 0.1, 0.27, 0.185)); }
    if (p.tenue === 'costume' || p.tenue === 'equipage') {
      const v = O.maille(new T.ConeGeometry(0.075, 0.26, 3), 0xffffff, 0.8); v.position.set(0, 0.4, 0.15); v.rotation.set(-0.2, Math.PI, Math.PI); v.scale.z = 0.4; tronc.add(v);
      const c = O.pave(0.034, 0.2, 0.014, p.tenue === 'equipage' ? 0xd4483b : 0x8e2f3f, 0, 0.27, 0.183, 0.006); c.rotation.x = -0.06; tronc.add(c, O.pave(0.075, 0.022, 0.012, 0xe9c25a, 0.115, 0.35, 0.155, 0.005));
    }
    if (p.tenue === 'joueur') tronc.add(O.pave(0.3, 0.36, 0.15, 0x3f7d7a, 0, 0.08, -0.21, 0.06), O.pave(0.2, 0.15, 0.05, 0x336865, 0, 0.12, -0.3, 0.025));
    // Bras : épaule → coude → main
    const bras = (s) => {
      const e = O.pose(new T.Group(), s * 0.232 * large, 0.4, 0), c = O.pose(new T.Group(), 0, -0.235, 0);
      e.add(O.boule(0.072, haut), O.gelule(0.066, 0.17, haut, 0, -0.115, 0)); e.add(c);
      const nu = /boulanger|polo|civil|tablier|joueur/.test(p.tenue);
      c.add(O.gelule(nu ? 0.05 : 0.06, 0.16, nu ? peau : haut, 0, -0.09, 0), O.boule(0.062, peau, 0, -0.225, 0.005, 0.9, 1.1, 0.75));
      
      tronc.add(e); return { e, c };
    };
    P.g = bras(-1); P.d = bras(1);
    // Tête
    const tete = P.tete = O.pose(new T.Group(), 0, 0.63, 0); tronc.add(tete);
    const crane = O.boule(0.215, peau, 0, 0.19, 0, 0.95, 1.05, 0.95); tete.add(crane, O.boule(0.17, peau, 0, 0.1, 0.035, 1, 0.86, 0.95));
    [-1, 1].forEach((s) => tete.add(O.boule(0.045, peau, s * 0.203, 0.165, 0, 0.55, 1, 0.8)));
    const ch = O.mat(p.cheveux, 0.7);
    const calotte = (a) => { const m = O.maille(new T.SphereGeometry(0.232, 32, 20, 0, Math.PI * 2, 0, a), O.mat(p.cheveux, 0.7, { side: 2 })); m.position.set(0, 0.2, -0.012); m.scale.set(0.97, 1.05, 0.98); return m; };
    if (!p.chauve) {
      const c = calotte(1.72); c.rotation.x = -0.52; tete.add(c);
      if (p.femme) {
        // Mèches de chaque côté du front
        const m1 = O.boule(0.13, ch, -0.085, 0.34, 0.125, 1.05, 0.5, 0.62), m2 = O.boule(0.11, ch, 0.11, 0.345, 0.115, 0.95, 0.5, 0.62); m1.rotation.z = 0.5; m2.rotation.z = -0.55; tete.add(m1, m2);
        if (p.coiffure === 'chignon') tete.add(O.boule(0.095, ch, 0, 0.45, -0.1), O.boule(0.17, ch, 0, 0.17, -0.1, 1.12, 1, 0.75));
        if (p.coiffure === 'carre') tete.add(O.boule(0.2, ch, 0, 0.12, -0.075, 1.16, 1.02, 0.8), O.boule(0.075, ch, -0.198, 0.1, 0.02, 0.7, 1.7, 1), O.boule(0.075, ch, 0.198, 0.1, 0.02, 0.7, 1.7, 1));
        if (p.coiffure === 'queue') { const q = O.gelule(0.066, 0.24, ch, 0, 0.12, -0.285); q.rotation.x = 0.25; P.queue = q; tete.add(q, O.boule(0.05, 0xd4483b, 0, 0.27, -0.235), O.boule(0.17, ch, 0, 0.17, -0.09, 1.1, 1, 0.75)); }
        if (p.coiffure === 'long') tete.add(O.boule(0.21, ch, 0, 0.0, -0.1, 1.08, 1.5, 0.62), O.gelule(0.05, 0.24, ch, -0.198, 0.04, 0.005), O.gelule(0.05, 0.24, ch, 0.198, 0.04, 0.005));
      } else {
        tete.add(O.boule(0.17, ch, 0, 0.17, -0.09, 1.13, 1, 0.75));
        if (p.tenue === 'equipage') { /* la casquette couvre le dessus */ }
        else if (p.coiffure === 'boucle') for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2; tete.add(O.boule(0.075, ch, Math.cos(a) * 0.145, 0.385 + (i % 2) * 0.02, Math.sin(a) * 0.12 - 0.01)); }
        else { const m = O.boule(0.13, ch, p.coiffure === 'meche' ? 0.05 : 0, 0.385, 0.085, 1.25, 0.52, 0.85); m.rotation.z = p.coiffure === 'meche' ? -0.25 : 0; tete.add(m); }
      }
    } else tete.add(O.boule(0.17, ch, 0, 0.13, -0.075, 1.2, 0.8, 0.85));
    if (!deDos) {
      P.yeux = [-1, 1].map((s) => { const o = O.pose(new T.Group(), s * 0.077, 0.195, 0.188); const noir = O.boule(0.0275, 0x2a1b18, 0, 0, 0, 0.92, 1.3, 0.5, 0.25); o.add(noir, O.boule(0.0085, O.mat(0xffffff, 0.3, { emissive: 0xffffff, emissiveIntensity: 0.6 }), 0.009, 0.014, 0.0135)); if (p.femme) { const c = O.maille(new T.TorusGeometry(0.03, 0.0045, 6, 14, 2.2), 0x2a1b18); c.position.set(0, 0.004, 0.004); c.rotation.z = 0.47; o.add(c); } o.rotation.y = s * 0.3; tete.add(o); return o; });
      P.sourcils = [-1, 1].map((s) => { const b = O.gelule(0.0085, 0.046, O.mat(p.age ? 0xb5b0aa : new T.Color(p.cheveux).multiplyScalar(0.8).getHex(), 0.8), s * 0.08, 0.262, 0.193); b.rotation.set(0, s * 0.3, Math.PI / 2 - s * 0.12); b.userData.s = s; tete.add(b); return b; });
      tete.add(O.boule(0.027, O.mat(new T.Color(p.peau).lerp(new T.Color(0xe08a6a), 0.28).getHex(), 0.6), 0, 0.135, 0.213, 1, 0.85, 0.8));
      [-1, 1].forEach((s) => { const j = O.boule(0.036, new T.MeshStandardMaterial({ color: 0xe9745f, transparent: true, opacity: p.peau < 0xa00000 ? 0.18 : 0.32, roughness: 0.9 }), s * 0.124, 0.12, 0.166, 1.1, 0.75, 0.3); j.rotation.y = s * 0.6; j.castShadow = false; tete.add(j); });
      // Bouche : un sourire au repos, une bouche ouverte qui s'anime en parlant.
      const s = P.sourire = O.maille(new T.TorusGeometry(0.047, 0.0075, 8, 20, 2.2), p.femme ? 0xb5443c : 0x8d4437, 0.6); s.position.set(0, 0.105, 0.196); s.rotation.set(0.18, 0, Math.PI + 0.47); tete.add(s);
      const b = P.bouche = O.pose(new T.Group(), 0, 0.066, 0.196); b.add(O.boule(0.04, 0x6d1f24, 0, 0, 0, 1, 0.8, 0.32, 0.5), O.boule(0.022, 0xe0726c, 0, -0.014, 0.0065, 1, 0.5, 0.3)); b.visible = false; tete.add(b);
      if (p.barbe) { const bb = O.maille(new T.SphereGeometry(0.19, 28, 18, 0, Math.PI * 2, 1.66, 1.48), ch); bb.position.set(0, 0.125, 0.018); bb.rotation.x = 0.42; bb.scale.set(1.0, 0.98, 0.98); tete.add(bb, O.gelule(0.011, 0.06, ch, 0, 0.112, 0.21)); tete.children[tete.children.length - 1].rotation.z = Math.PI / 2; }
      if (p.lunettes || p.age) { [-1, 1].forEach((k) => { const l = O.maille(new T.TorusGeometry(0.05, 0.0062, 8, 24), 0x4a2c1c, 0.4); l.position.set(k * 0.078, 0.192, 0.209); l.rotation.y = k * 0.24; tete.add(l); }); const pt = O.gelule(0.005, 0.03, 0x4a2c1c, 0, 0.198, 0.223); pt.rotation.z = Math.PI / 2; tete.add(pt); }
    }
    if (p.tenue === 'boulanger') { const t = O.groupe(O.cyl(0.17, 0.165, 0.085, 0xffffff, 0, 0.355, -0.03), O.boule(0.19, 0xffffff, 0, 0.475, -0.035, 1.12, 0.52, 1.08), O.boule(0.11, 0xffffff, -0.11, 0.505, 0.02, 1, 0.62, 1), O.boule(0.11, 0xffffff, 0.1, 0.51, -0.05, 1, 0.62, 1)); t.rotation.x = -0.09; tete.add(t); }
    if (p.tenue === 'equipage') { const c = p.femme ? O.groupe(O.cyl(0.125, 0.15, 0.075, 0x1f3a66, 0.03, 0.395, -0.03)) : O.groupe(O.cyl(0.215, 0.185, 0.07, 0x1f3a66, 0, 0.385, -0.01), O.cyl(0.188, 0.19, 0.04, 0x16294a, 0, 0.35, -0.01), O.boule(0.13, 0x111820, 0, 0.352, 0.16, 1.15, 0.12, 0.8)); c.add(O.boule(0.022, 0xe9c25a, 0.02, 0.385, p.femme ? 0.108 : 0.185)); tete.add(c); }
    if (p.enfant) g.scale.setScalar(0.76);
    return { g, P };
  }

  // ---------------------------------------------------------------- lieux
  // Pièce fermée : sol, mur du fond, murs de côté.
  function piece(O, L, { sol, mur, bas, plinthe = 0xffffff, l = 8.4, p = 7, h = 3.5, z = -2.7, solRug = 0.55 }) {
    const { T } = L, s = new T.Mesh(new T.PlaneGeometry(l, p + 3), new T.MeshStandardMaterial({ map: sol, roughness: solRug })); s.rotation.x = -Math.PI / 2; s.position.set(0, 0, z + (p + 3) / 2); s.receiveShadow = true; L.add(s);
    const m = O.mat(mur, 0.92);
    [[0, z, 0, l], [-l / 2, z + p / 2, Math.PI / 2, p], [l / 2, z + p / 2, -Math.PI / 2, p]].forEach(([x, zz, ry, w]) => {
      const pl = O.pose(new T.Mesh(new T.PlaneGeometry(w, h), m), x, h / 2, zz); pl.rotation.y = ry; pl.receiveShadow = true; L.add(pl);
      if (bas != null) { const b = O.pave(w, 1, 0.05, bas, x, 0, zz, 0.01); b.rotation.y = ry; L.add(b); const f = O.pave(w, 0.06, 0.09, plinthe, x, 0.98, zz, 0.015); f.rotation.y = ry; L.add(f); }
    });
    L.fond(mur);
  }
  const comptoir = (O, L, { l = 3.1, h = 0.92, corps, dessus, liseré, z = 0, mot }) => {
    const g = O.groupe(O.pave(l, h, 0.62, corps, 0, 0, z, 0.05), O.pave(l + 0.14, 0.07, 0.76, dessus, 0, h, z, 0.03, 0.4), O.pave(l + 0.04, 0.09, 0.66, liseré, 0, 0, z, 0.02));
    const n = Math.round(l / 0.62); for (let i = 0; i < n; i++) g.add(O.pave(l / n - 0.12, h - 0.34, 0.03, liseré, -l / 2 + (i + 0.5) * l / n, 0.18, z + 0.31, 0.014));
    L.add(O.nom(g, mot || 'el mostrador|le comptoir|counter')); L.surface = h + 0.07; return g;
  };
  const lampe = (O, L, x, z, c, y = 2.55) => { const g = O.groupe(O.cyl(0.008, 0.008, 3.5 - y, 0x3a3330, x, y + 0.2, z), O.tour([[0.03, 0.24], [0.08, 0.22], [0.19, 0.08], [0.215, 0], [0.2, 0.005], [0.17, 0.08], [0.06, 0.2]], O.mat(c, 0.45, { side: 2 }), x, y, z), O.boule(0.062, O.mat(0xfff2cf, 0.5, { emissive: 0xffdf9a, emissiveIntensity: 1.5 }), x, y + 0.05, z)); g.traverse((m) => { m.castShadow = false; }); L.add(O.nom(g, 'la lámpara|la lampe|lamp')); L.lumiere(0xffd9a0, 1.7, x, y - 0.1, z); };
  const plante = (O, L, x, z, e = 1, pot = 0xc76f4a, y = 0) => { const g = O.groupe(O.tour([[0, 0], [0.13, 0], [0.18, 0.3], [0.2, 0.3], [0.2, 0.34], [0.15, 0.34], [0, 0.3]], pot)); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.1 + (i % 3) * 0.055, f = O.boule(0.13, [0x3f8a55, 0x56a066, 0x2f7348][i % 3], Math.cos(a) * r, 0.52 + i * 0.05, Math.sin(a) * r, 0.42, 1.45, 0.24); f.rotation.set(Math.sin(a) * 0.55, -a, -Math.cos(a) * 0.55); g.add(f); } O.pose(g, x, y, z); g.scale.setScalar(e); L.add(O.nom(g, 'la planta|la plante|plant')); };
  const fenetre = (O, L, x, y, z, l, h, ry = 0, cadre = 0xffffff) => { const { T } = L, ciel = O.toile(256, 256, (c) => { const d = c.createLinearGradient(0, 0, 0, 256); d.addColorStop(0, '#8fd0ee'); d.addColorStop(0.7, '#e6f6fb'); c.fillStyle = d; c.fillRect(0, 0, 256, 256); c.fillStyle = '#fff'; [[60, 70, 24], [90, 62, 32], [122, 74, 22], [190, 120, 20], [212, 112, 25]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); }); c.fillStyle = '#7cb886'; c.beginPath(); c.ellipse(60, 262, 120, 44, 0, 0, 7); c.fill(); c.fillStyle = '#8fc795'; c.beginPath(); c.ellipse(210, 266, 110, 50, 0, 0, 7); c.fill(); });
    const v = O.pose(new T.Mesh(new T.PlaneGeometry(l, h), new T.MeshBasicMaterial({ map: ciel })), 0, 0, 0.012), g = O.groupe(v, O.pave(l + 0.14, 0.08, 0.1, cadre, 0, h / 2, 0, 0.02), O.pave(l + 0.24, 0.08, 0.2, cadre, 0, -h / 2 - 0.08, 0.04, 0.02), O.pave(0.08, h + 0.08, 0.1, cadre, -l / 2 - 0.02, -h / 2 - 0.04, 0, 0.02), O.pave(0.08, h + 0.08, 0.1, cadre, l / 2 + 0.02, -h / 2 - 0.04, 0, 0.02), O.pave(0.045, h, 0.05, cadre, 0, -h / 2, 0.01, 0.01), O.pave(l, 0.045, 0.05, cadre, 0, 0, 0.01, 0.01)); O.pose(g, x, y, z); g.rotation.y = ry; L.add(O.nom(g, 'la ventana|la fenêtre|window')); };
  const horloge = (O, L, x, y, z) => { const { T } = L, tex = O.toile(256, 256, (c) => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, 256, 256); c.translate(128, 128); c.fillStyle = '#33404f'; for (let i = 0; i < 12; i++) { c.save(); c.rotate(i * Math.PI / 6); c.fillRect(-4, -112, 8, i % 3 ? 14 : 26); c.restore(); } c.save(); c.rotate(-1.05); c.fillRect(-6, -62, 12, 70); c.restore(); c.save(); c.rotate(0.95); c.fillRect(-4, -92, 8, 100); c.restore(); c.fillStyle = '#d4483b'; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.fill(); }); const f = O.pose(new T.Mesh(new T.CircleGeometry(0.2, 40), new T.MeshStandardMaterial({ map: tex })), 0, 0, 0.04), a = O.maille(new T.TorusGeometry(0.205, 0.028, 12, 40), 0x33404f, 0.4); a.position.z = 0.03; L.add(O.nom(O.pose(O.groupe(f, a), x, y, z), 'el reloj|l’horloge|clock')); };
  const ordi = (O, L, x, y, z, ry = 0) => { const g = O.groupe(O.pave(0.46, 0.3, 0.035, 0x2f3a48, 0, 0.13, 0, 0.018), O.pave(0.05, 0.14, 0.04, 0x8b97a3, 0, 0, 0.0, 0.01), O.pave(0.2, 0.02, 0.15, 0x8b97a3, 0, 0, 0, 0.01), O.boule(0.022, 0x9fd8cf, 0, 0.28, 0.018, 1, 1, 0.3)); O.pose(g, x, y, z); g.rotation.y = ry; L.add(O.nom(g, 'el ordenador, la computadora|l’ordinateur|computer')); return g; };
  const chaise = (O, L, x, z, c, ry = 0, pied = 0x8b97a3) => { const g = O.groupe(O.pave(0.44, 0.06, 0.42, c, 0, 0.44, 0, 0.03), O.pave(0.44, 0.4, 0.05, c, 0, 0.58, -0.2, 0.03)); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(O.cyl(0.016, 0.016, b < 0 ? 0.75 : 0.45, pied, a * 0.18, 0, b * 0.17))); O.pose(g, x, 0, z); g.rotation.y = ry; L.add(O.nom(g, 'la silla|la chaise|chair')); return g; };
  const livres = (O, x, y, z, n, L0 = 0.6) => { const g = new O.G(), C = [0xd4483b, 0x2f7f86, 0xe9b44c, 0x7a5ba8, 0x3f7d4f, 0x33476b, 0xe88f6a]; let a = 0, i = 0; while (a < L0) { const e = 0.035 + (i * 7 % 5) * 0.006, h = 0.2 + (i * 5 % 4) * 0.022; g.add(O.pave(e, h, 0.15, C[(i + n) % 7], a, 0, 0, 0.006)); a += e + 0.004; i++; } return O.nom(O.pose(g, x, y, z), 'los libros|les livres|books'); };
  const etagere = (O, L, x, y, z, l, c = 0xb98253) => { const g = O.groupe(O.pave(l, 0.045, 0.34, c, 0, 0, 0, 0.012), O.pave(0.04, 0.14, 0.26, c, -l / 2 + 0.18, -0.13, 0, 0.01), O.pave(0.04, 0.14, 0.26, c, l / 2 - 0.18, -0.13, 0, 0.01)); L.add(O.pose(g, x, y, z)); };
  const baguette = (O, l = 0.55) => { const g = O.groupe(); const b = O.gelule(0.045, l, 0xd99a50, 0, 0, 0, 0.7); g.add(b); for (let i = -2; i <= 2; i++) { const e = O.gelule(0.011, 0.055, 0xf3d3a0, 0.004, i * l / 5.5, 0.041); e.rotation.z = 0.75; g.add(e); } return g; };
  const miche = (O, c = 0xc98842) => O.groupe(O.boule(0.13, c, 0, 0.075, 0, 1.15, 0.68, 0.95, 0.75), ...[-1, 0, 1].map((i) => { const e = O.gelule(0.009, 0.1, 0xf0cf9c, i * 0.055, 0.158 - Math.abs(i) * 0.009, 0); e.rotation.x = Math.PI / 2; return e; }));
  const croissant = (O) => { const g = O.groupe(); for (let i = -3; i <= 3; i++) { const a = i * 0.36; g.add(O.boule(0.045 - Math.abs(i) * 0.007, i % 2 ? 0xd08a3e : 0xe0a052, Math.sin(a) * 0.1, 0.035, -Math.cos(a) * 0.1 + 0.08, 1, 0.95, 1.05, 0.55)); } return g; };
  const tasse = (O, c = 0xffffff) => { const a = O.pose(O.maille(new O.T.TorusGeometry(0.026, 0.008, 8, 16), c, 0.35), 0.05, 0.045, 0); return O.nom(O.groupe(O.cyl(0.075, 0.06, 0.012, c, 0, 0, 0, 0.35), O.tour([[0, 0.012], [0.028, 0.012], [0.046, 0.05], [0.05, 0.085], [0.045, 0.085], [0.04, 0.07], [0, 0.07]], c, 0, 0, 0, 0.35), O.cyl(0.041, 0.041, 0.004, 0x5a3520, 0, 0.069, 0), a), 'la taza|la tasse|cup'); };
  const maisons = (O, L, z, larg = 9) => { const C = [0xe8a14c, 0xd9705a, 0x5f9ea0, 0xf0cf7a, 0x9a86bd, 0xe39a86]; let x = -larg, i = 0; while (x < larg) { const l = 1.7 + (i * 3 % 3) * 0.25, h = 2.9 + (i * 5 % 4) * 0.38, c = C[i % 6], g = O.groupe(O.pave(l, h, 0.6, c, 0, 0, 0, 0.03), O.pave(l + 0.1, 0.12, 0.75, 0xfff4e2, 0, h, 0, 0.03), O.pave(l + 0.02, 0.28, 0.64, 0x6b4a3a, 0, 0, 0, 0.02)); g.add(O.nom(O.groupe(O.pave(0.52, 1.25, 0.06, 0x5a3a2a, i % 2 ? -0.35 : 0.35, 0, 0.3, 0.02), O.boule(0.025, 0xe9c25a, i % 2 ? -0.2 : 0.5, 0.6, 0.34)), 'la puerta|la porte|door')); [[-0.42, 1.95], [0.42, 1.95]].forEach(([a, b]) => g.add(O.pave(0.46, 0.66, 0.05, 0xfff4e2, a, b - 0.33, 0.29, 0.02), O.pave(0.34, 0.54, 0.05, 0x5f8296, a, b - 0.27, 0.305, 0.01), O.pave(0.6, 0.05, 0.22, 0x6b4a3a, a, b - 0.42, 0.38, 0.01), O.boule(0.07, 0xd4483b, a - 0.13, b - 0.33, 0.42), O.boule(0.08, 0x3f8a55, a, b - 0.335, 0.42), O.boule(0.07, 0xe9a0b4, a + 0.13, b - 0.33, 0.42))); L.add(O.nom(O.pose(g, x + l / 2, 0, z), 'la casa|la maison|house')); x += l + 0.02; i++; } };
  const arbre = (O, L, x, z, e = 1) => { const g = O.groupe(O.cyl(0.07, 0.11, 1.3, 0x7a5236), O.boule(0.55, 0x4f9a5c, 0, 1.75, 0), O.boule(0.42, 0x5fab68, -0.38, 1.5, 0.12), O.boule(0.44, 0x468d54, 0.38, 1.55, -0.08), O.boule(0.36, 0x6cb873, 0.08, 2.15, 0.08)); O.pose(g, x, 0, z); g.scale.setScalar(e); L.add(O.nom(g, 'el árbol|l’arbre|tree')); };
  const caisse = (O, L, x, z) => { const y = L.surface, g = O.groupe(O.pave(0.3, 0.1, 0.28, 0x3f4a57, 0, 0, 0, 0.02), O.pave(0.26, 0.2, 0.04, 0x2f3a48, 0, 0.11, 0.03, 0.02), O.pave(0.1, 0.04, 0.16, 0x232b35, 0.28, 0, 0.08, 0.015)); g.children[1].rotation.x = 0.35; O.pose(g, x, y, z); g.rotation.y = Math.PI; L.add(O.nom(g, 'la caja|la caisse|till')); };

  const LIEUX = {
    panaderia(O, L) {
      piece(O, L, { sol: O.carreaux('#efe3cc', '#d9b48c', '#c8a885', 2, 8, 9), mur: 0xf7ecd6, bas: 0x4f8268, plinthe: 0xf7ecd6 });
      comptoir(O, L, { corps: 0x4f8268, dessus: 0xe2b57e, liseré: 0x3f6b55 });
      L.add(O.pave(3, 0.5, 0.06, 0x3f6b55, 0, 2.6, -2.66, 0.03), O.ecriteau(2.86, 0.38, ['P A N A D E R Í A'], '#3f6b55', '#ffe9bf', 0, 2.85, -2.62));
      [1.35, 1.85, 2.35].forEach((y, r) => { etagere(O, L, 0, y, -2.5, 3.5);
        for (let i = 0; i < 7; i++) { const x = -1.5 + i * 0.5; if (r === 0) L.add(O.nom(O.pose(miche(O, i % 2 ? 0xc98842 : 0xa9672f), x, y + 0.045, -2.48), 'el pan|le pain|bread'));
          else if (r === 1) { const b = O.nom(O.pose(baguette(O, 0.36), x, y + 0.27, -2.52), 'la barra de pan|la baguette|baguette'); b.rotation.x = -0.12; L.add(b); L.pain.push(b); } else L.add(O.nom(O.pose(croissant(O), x, y + 0.045, -2.45), 'el cruasán|le croissant|croissant')); } });
      // Vitrine
      const v = O.groupe(O.pave(1.25, 0.03, 0.44, 0xf7ecd6, 0, 0, 0, 0.01)), verre = new L.T.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.17, roughness: 0.05 }); v.add(O.pave(1.25, 0.34, 0.44, verre, 0, 0.03, 0, 0.03)); v.children[1].castShadow = false;
      for (let i = 0; i < 4; i++) v.add(O.nom(O.pose(croissant(O), -0.42 + i * 0.27, 0.035, 0.08), 'el cruasán|le croissant|croissant'), O.nom(O.groupe(O.cyl(0.062, 0.045, 0.06, [0xe88f9f, 0xf3d77c, 0x9a6b4a, 0xb7d8a8][i], -0.42 + i * 0.27, 0.035, -0.1), O.boule(0.058, 0xfff4e6, -0.42 + i * 0.27, 0.11, -0.1, 1, 0.7, 1), O.boule(0.018, 0xd4483b, -0.42 + i * 0.27, 0.16, -0.1)), 'el pastelito|le petit gâteau|small cake'));
      L.add(O.pose(v, 0.92, L.surface, 0));
      caisse(O, L, -1.15, -0.05); L.add(O.ecriteau(0.34, 0.2, ['Pan 1,50 €'], '#2e4038', '#ffe9bf', -0.52, L.surface + 0.11, 0.24));
      const pa = O.nom(O.groupe(O.tour([[0, 0], [0.16, 0], [0.2, 0.42], [0.185, 0.42], [0.15, 0.03]], O.mat(0xb98253, 0.95, { side: 2 }))), 'la cesta|le panier|basket'); for (let i = 0; i < 6; i++) { const b = baguette(O, 0.5); O.pose(b, Math.cos(i) * 0.08, 0.52, Math.sin(i) * 0.08); b.rotation.set(Math.sin(i * 2) * 0.16, i, Math.cos(i * 2) * 0.16); pa.add(b); } L.add(O.pose(pa, 1.95, 0, 0.35));
      const f = O.nom(O.groupe(O.pave(1, 1.7, 0.7, 0x54606c, 0, 0, 0, 0.05), O.pave(0.76, 0.42, 0.04, O.mat(0x2c1a14, 0.4, { emissive: 0xff7a2a, emissiveIntensity: 0.55 }), 0, 0.98, 0.35, 0.02), O.pave(0.76, 0.42, 0.04, O.mat(0x2c1a14, 0.4, { emissive: 0xff7a2a, emissiveIntensity: 0.55 }), 0, 0.4, 0.35, 0.02), O.pave(0.7, 0.035, 0.05, 0xd7dde2, 0, 1.45, 0.38, 0.015), O.pave(0.7, 0.035, 0.05, 0xd7dde2, 0, 0.86, 0.38, 0.015)), 'el horno|le four|oven'); L.add(O.pose(f, -2.75, 0, -2.25));
      fenetre(O, L, -4.17, 1.9, 0, 1.9, 1.5, Math.PI / 2); [-1.75, 1.75].forEach((x) => lampe(O, L, x, -0.25, 0x3f6b55)); plante(O, L, 3.1, -1.9, 1.15);
      L.objet = () => { const s = O.groupe(O.pave(0.17, 0.3, 0.12, 0xd8b083, 0, 0, 0, 0.012)); [-0.03, 0.035].forEach((x, i) => { const b = baguette(O, 0.36); O.pose(b, x, 0.33 + i * 0.03, 0); b.rotation.z = -x * 4; s.add(b); }); return O.nom(s, 'la bolsa de pan|le sac de pain|bag of bread'); };
      L.evts = [['El horno pita: ¡pan recién hecho!', 'Le four sonne : du pain tout frais !', 'The oven beeps: freshly baked bread!'], ['Se acabaron las barras. Sale otra hornada.', 'Plus de baguettes. Une autre fournée arrive.', 'No baguettes left. Another batch is coming.']];
    },
    escuela(O, L) {
      piece(O, L, { sol: O.planches('#c99a68', '#c08f5e', '#d2a573', 4, 5), mur: 0xeaf1ec, bas: 0x8fb8b4 });
      L.add(O.nom(O.pave(3.7, 1.55, 0.07, 0xa06d43, 0, 1.12, -2.67, 0.03), 'la pizarra|le tableau|blackboard'), O.nom(O.ecriteau(3.5, 1.35, ['¡Bienvenidos!', 'yo soy · tú eres', 'él es · ella es', ''], '#2f5d4d', '#fdfbea', 0, 1.9, -2.62, 0, '"Comic Sans MS", "Segoe Print", cursive'), 'la pizarra|le tableau|blackboard'), O.pave(3.5, 0.04, 0.12, 0xa06d43, 0, 1.12, -2.58, 0.01));
      L.add(O.nom(O.groupe(O.pave(1.9, 0.06, 0.75, 0xd9a066, 0, 0.74, 0, 0.02), O.pave(1.76, 0.5, 0.04, 0xc48b52, 0, 0.24, 0.3, 0.01), O.pave(0.06, 0.74, 0.65, 0xa06d43, -0.85, 0, 0, 0.01), O.pave(0.06, 0.74, 0.65, 0xa06d43, 0.85, 0, 0, 0.01)), 'el escritorio|le bureau|desk')); L.surface = 0.8;
      L.add(O.pose(livres(O, 0, 0, 0, 2, 0.3), 0.42, 0.8, -0.12)); const po = O.nom(O.groupe(O.boule(0.075, 0xd4483b, 0, 0.07, 0, 1, 0.94, 1, 0.35), O.cyl(0.006, 0.008, 0.05, 0x5a3a2a, 0, 0.13, 0), O.boule(0.026, 0x4f9a5c, 0.028, 0.165, 0, 1.3, 0.4, 0.7)), 'la manzana|la pomme|apple'); L.add(O.pose(po, -0.6, 0.8, 0.05));
      const gl = O.nom(O.groupe(O.cyl(0.09, 0.11, 0.025, 0xa06d43), O.cyl(0.012, 0.012, 0.08, 0xa06d43, 0, 0.02, 0), O.boule(0.13, 0x5aa6cf, 0, 0.23, 0, 1, 1, 1, 0.4)), 'el globo terráqueo|le globe|globe'); [[0.08, 0.27, 0.07], [-0.06, 0.2, 0.09], [0.02, 0.16, -0.1], [-0.09, 0.28, 0.01]].forEach(([a, b, c]) => gl.add(O.boule(0.055, 0x6cb873, a, b, c, 1, 1.1, 0.8))); L.add(O.pose(gl, 0.72, 0.8, 0.12)); L.tourne = gl.children;
      [[-2.35, 1.25], [2.35, 1.25], [2.35, -0.1], [-2.35, -0.1]].forEach(([x, z], i) => { L.add(O.nom(O.groupe(O.pose(O.pave(0.86, 0.05, 0.52, 0xe6b67c, 0, 0.68, 0, 0.02), x, 0.68, z), O.cyl(0.02, 0.02, 0.68, 0x5f7d8c, x - 0.36, 0, z), O.cyl(0.02, 0.02, 0.68, 0x5f7d8c, x + 0.36, 0, z)), 'el pupitre|la table d’élève|school desk')); chaise(O, L, x, z + 0.48, [0x5a9bb0, 0xe0805f, 0xe9b44c, 0x7fae74][i], Math.PI); L.add(O.nom(O.pave(0.24, 0.02, 0.32, [0xd4483b, 0x2f7f86, 0x7a5ba8, 0xe9b44c][i], x, 0.73, z, 0.006), 'el cuaderno|le cahier|notebook')); });
      fenetre(O, L, -4.17, 1.95, -0.6, 1.7, 1.4, Math.PI / 2); fenetre(O, L, -4.17, 1.95, 1.7, 1.7, 1.4, Math.PI / 2); horloge(O, L, 2.45, 2.65, -2.68);
      const bi = O.groupe(O.pave(1.2, 1.5, 0.05, 0xa06d43, 0, 0, -0.15, 0.02), ...[0, 0.5, 1, 1.47].map((y) => O.pave(1.2, 0.04, 0.32, 0xb98253, 0, y, 0, 0.01)), livres(O, -0.5, 0.54, 0.02, 1, 0.9), livres(O, -0.5, 1.04, 0.02, 4, 0.75), livres(O, -0.5, 0.04, 0.02, 3, 0.95)); L.add(O.pose(bi, 3.1, 0, -2.42)); plante(O, L, -3.05, -2.2, 1.05, 0xe9b44c);
      [['A a', '#ffe2a8'], ['Ñ ñ', '#ffc3b5'], ['¿ ?', '#bfe3dc']].forEach(([s, c], i) => L.add(O.ecriteau(0.36, 0.36, [s], c, '#33404f', -2.95, 2.75 - i * 0.44, -2.67)));
      L.objet = () => O.nom(O.groupe(O.pave(0.24, 0.05, 0.32, 0xd4483b, 0, 0, 0, 0.012), O.pave(0.225, 0.036, 0.31, 0xffffff, 0.012, 0.007, 0, 0.004)), 'el libro|le livre|book');
      L.evts = [['Suena el timbre: cinco minutos más.', 'La sonnerie retentit : encore cinq minutes.', 'The bell rings: five more minutes.'], ['Una alumna levanta la mano.', 'Une élève lève la main.', 'A student raises her hand.']];
    },
    banco(O, L) {
      piece(O, L, { sol: O.carreaux('#e7e4de', '#dcd8d0', '#c7c2b8', 2, 6, 7), mur: 0xe6ecf1, bas: 0x33537a, solRug: 0.25 });
      comptoir(O, L, { corps: 0x33537a, dessus: 0xf4f1ea, liseré: 0x27415f, h: 0.94 });
      L.add(O.pave(2.7, 0.58, 0.07, 0x27415f, 0, 2.42, -2.65, 0.05), O.ecriteau(2.5, 0.42, ['BANCO DEL SOL'], '#27415f', '#ffdf8f', 0, 2.71, -2.6, 0, 'Trebuchet MS, sans-serif'));
      L.ecran = O.ecriteau(0.95, 0.5, ['TURNO', 'B 27'], '#15202e', '#ffb648', -1.95, 2.3, -2.6, 0, 'Consolas, monospace'); L.add(O.pave(1.05, 0.6, 0.06, 0x2f3a48, -1.95, 2.0, -2.66, 0.03), O.nom(L.ecran, 'el turno|le numéro d’appel|your turn')); L.texteEcran = ['TURNO', 'B 28'];
      L.add(O.pave(1.02, 1.0, 0.06, 0x2f3a48, 2.0, 1.55, -2.66, 0.03), O.nom(O.ecriteau(0.92, 0.9, ['CAMBIO', 'USD  0,92', 'GBP  1,17', 'MXN  0,05'], '#15202e', '#8fe3c0', 2.0, 2.05, -2.6, 0, 'Consolas, monospace'), 'el cambio|le change|exchange rate'));
      const verre = new L.T.MeshStandardMaterial({ color: 0xcfe8f5, transparent: true, opacity: 0.16, roughness: 0.05 }); [-1.02, 1.02].forEach((x) => { const v = O.pave(0.98, 0.72, 0.025, verre, x, L.surface, 0.12, 0.01); v.castShadow = false; L.add(v); }); [-1.52, -0.52, 0.52, 1.52].forEach((x) => L.add(O.cyl(0.016, 0.016, 0.76, 0xe0b04c, x, L.surface, 0.12, 0.3)));
      ordi(O, L, -0.78, L.surface, -0.16, Math.PI - 0.5); const c = O.nom(O.groupe(), 'las monedas|les pièces|coins'); [[0, 6], [0.075, 4], [0.03, 2]].forEach(([x, n], i) => { for (let k = 0; k < n; k++) c.add(O.cyl(0.034, 0.034, 0.011, k % 2 ? 0xe9c25a : 0xd9ae43, x, k * 0.012, i === 2 ? 0.07 : 0, 0.3)); }); L.add(O.pose(c, 0.66, L.surface, 0.24));
      const coffre = O.nom(O.groupe(O.pave(1.05, 1.25, 0.6, 0x6d7a88, 0, 0, 0, 0.05), O.pave(0.86, 1.02, 0.05, 0x8794a2, 0, 0.11, 0.3, 0.03), O.cyl(0.14, 0.14, 0.05, 0x4a5663, 0, 0, 0)), 'la caja fuerte|le coffre-fort|safe'); coffre.children[2].rotation.x = Math.PI / 2; coffre.children[2].position.set(0, 0.62, 0.36); for (let i = 0; i < 3; i++) { const b = O.gelule(0.014, 0.3, 0xe0b04c, 0, 0.62, 0.4); b.rotation.z = i * Math.PI / 3; coffre.add(b); } L.add(O.pose(coffre, 3.05, 0, -2.25)); plante(O, L, -3.35, -2.1, 1.35, 0x27415f);
      [[-2.3, 1.1], [2.3, 1.1]].forEach(([x, z]) => L.add(O.cyl(0.13, 0.15, 0.03, 0xe0b04c, x, 0, z, 0.3), O.cyl(0.024, 0.024, 0.95, 0xe0b04c, x, 0, z, 0.3), O.boule(0.045, 0xe0b04c, x, 0.98, z, 1, 1, 1, 0.3))); [-1, 1].forEach((s) => { const r = new L.T.CatmullRomCurve3([[2.3, 0.88, 1.1], [2.9, 0.62, 0.9], [3.6, 0.88, 0.7]].map(([a, b, d]) => new L.T.Vector3(s * a, b, d))); L.add(O.maille(new L.T.TubeGeometry(r, 20, 0.024, 8), 0xa03244)); });
      [-1.1, 1.1].forEach((x) => lampe(O, L, x, -0.35, 0xe0b04c, 2.75)); fenetre(O, L, -4.17, 1.95, 0.4, 1.8, 1.6, Math.PI / 2, 0x27415f);
      L.objet = () => { const g = O.groupe(); for (let i = 0; i < 4; i++) { const b = O.pave(0.24, 0.007, 0.12, i % 2 ? 0x8fcf9f : 0xf0b8a0, i * 0.012, i * 0.009, i * 0.006, 0.002); b.rotation.y = i * 0.13; g.add(b); } return O.nom(g, 'los billetes|les billets|banknotes'); };
      L.evts = [['La pantalla cambia: turno B 28.', 'L’écran change : numéro B 28.', 'The screen changes: number B 28.'], ['La fila avanza poco a poco.', 'La file avance petit à petit.', 'The queue moves slowly.']];
    },
    hospital(O, L) {
      piece(O, L, { sol: O.carreaux('#eef5f4', '#d8eae7', '#c4dad6', 2, 7, 8), mur: 0xf4faf9, bas: 0x8ccac3, solRug: 0.3 });
      comptoir(O, L, { corps: 0xf4faf9, dessus: 0x5fb0a8, liseré: 0x8ccac3 });
      L.add(O.pave(2.5, 0.55, 0.06, 0x3c8f93, 0, 2.5, -2.66, 0.05), O.ecriteau(2.3, 0.4, ['HOSPITAL · URGENCIAS'], '#3c8f93', '#ffffff', 0, 2.775, -2.61, 0, 'Trebuchet MS, sans-serif'));
      const croix = O.nom(O.groupe(O.pave(0.52, 0.16, 0.07, 0xe0554a, 0, 0.18, 0, 0.03), O.pave(0.16, 0.52, 0.07, 0xe0554a, 0, 0, 0, 0.03)), 'la cruz|la croix|cross'); L.add(O.pose(croix, 1.75, 2.45, -2.63));
      L.ecran = O.ecriteau(0.95, 0.5, ['Consulta 3', 'A 14'], '#0f3a3c', '#a8f0e4', -1.95, 2.45, -2.6, 0, 'Trebuchet MS, sans-serif'); L.add(O.pave(1.05, 0.6, 0.06, 0x2f4a4c, -1.95, 2.15, -2.66, 0.03), L.ecran); L.texteEcran = ['Consulta 3', 'A 15'];
      ordi(O, L, -0.8, L.surface, -0.12, Math.PI - 0.5); [0, 1].forEach((i) => L.add(O.nom(O.groupe(O.cyl(0.042, 0.042, 0.12, [0xf0a04b, 0x7fb7d9][i], 0.75 + i * 0.13, L.surface, 0.12), O.cyl(0.044, 0.044, 0.035, 0xffffff, 0.75 + i * 0.13, L.surface + 0.12, 0.12)), 'las pastillas|les comprimés|pills')));
      const ar = O.groupe(O.pave(1.5, 1.35, 0.4, 0xffffff, 0, 0, 0, 0.03)); [-0.37, 0.37].forEach((x) => ar.add(O.pave(0.66, 1.2, 0.03, 0xbfe3dc, x, 0.08, 0.2, 0.02), O.cyl(0.013, 0.013, 0.14, 0x7f8f96, x - Math.sign(x) * 0.26, 0.62, 0.23))); L.add(O.pose(ar, 0.1, 0, -2.44));
      [-0.4, -0.15, 0.1, 0.35, 0.6].forEach((x, i) => L.add(O.nom(O.groupe(O.pave(0.17, 0.18 + i % 2 * 0.05, 0.11, [0xe0554a, 0x5fb0a8, 0xf0c34b, 0x7fb7d9, 0x9a86bd][i], x, 1.35, -2.42, 0.01), O.pave(0.1, 0.05, 0.115, 0xffffff, x, 1.42, -2.42, 0.005)), 'el medicamento|le médicament|medicine')));
      // Lit et rideau
      const lit = O.nom(O.groupe(O.pave(0.95, 0.12, 1.9, 0xd7e3e6, 0, 0.42, 0, 0.03), O.pave(0.9, 0.16, 1.82, 0xffffff, 0, 0.54, 0, 0.07), O.pave(0.62, 0.13, 0.36, 0xe8f4f6, 0, 0.69, -0.64, 0.06), O.pave(0.94, 0.09, 1.05, 0x8ccac3, 0, 0.65, 0.36, 0.04), O.pave(0.95, 0.5, 0.05, 0xa9bcc2, 0, 0.5, -0.94, 0.02)), 'la cama|le lit|bed'); [[-0.4, -0.8], [0.4, -0.8], [-0.4, 0.8], [0.4, 0.8]].forEach(([x, z]) => lit.add(O.cyl(0.022, 0.022, 0.42, 0xa9bcc2, x, 0, z), O.boule(0.045, 0x4a5663, x, 0.045, z))); L.add(O.pose(lit, 3.05, 0, -1.5)); for (let i = 0; i < 6; i++) L.add(O.gelule(0.075, 1.75, i % 2 ? 0xa8d8d2 : 0xbfe3dc, 2.35, 1.35, -2.5 + i * 0.13));
      [-2.9, -2.4].forEach((x) => chaise(O, L, x, -2.15, 0x5fb0a8)); plante(O, L, -3.6, -1.9, 1.1, 0xffffff); horloge(O, L, 2.75, 2.75, -2.68); fenetre(O, L, -4.17, 1.95, 0.4, 1.8, 1.5, Math.PI / 2);
      L.objet = () => O.nom(O.groupe(O.cyl(0.055, 0.055, 0.16, 0xa9592f, 0, 0, 0, 0.3), O.cyl(0.03, 0.03, 0.045, 0xffffff, 0, 0.16, 0), O.cyl(0.0565, 0.0565, 0.08, 0xfdf7ec, 0, 0.04, 0)), 'el jarabe|le sirop|syrup');
      L.evts = [['Llaman al paciente A 15.', 'On appelle le patient A 15.', 'Patient A 15 is called.'], ['Llega una ambulancia.', 'Une ambulance arrive.', 'An ambulance arrives.']];
    },
    avion(O, L) {
      const { T } = L; L.fond(0xdfe9f0);
      const sol = new T.Mesh(new T.PlaneGeometry(5, 14), new T.MeshStandardMaterial({ color: 0x4b6a8a, roughness: 0.95 })); sol.rotation.x = -Math.PI / 2; sol.position.z = -1; sol.receiveShadow = true; L.add(sol, O.pave(0.72, 0.012, 13, 0x6d8dab, 0, 0, -1, 0.004));
      const coque = new T.Mesh(new T.CylinderGeometry(2.25, 2.25, 14, 48, 1, true), new T.MeshStandardMaterial({ color: 0xf5f8fa, roughness: 0.7, side: T.BackSide })); coque.rotation.x = Math.PI / 2; coque.position.set(0, 0.95, -1); coque.receiveShadow = true; L.add(coque);
      const ciel = new T.MeshBasicMaterial({ color: 0xa9dcf5 }); for (let i = 0; i < 9; i++) [-1, 1].forEach((s) => { const z = -5.4 + i * 1.0, c = O.maille(new T.TorusGeometry(0.17, 0.035, 10, 28), 0xffffff); c.scale.y = 1.32; const v = new T.Mesh(new T.CircleGeometry(0.17, 28), ciel); v.scale.y = 1.32; const n = O.boule(0.07, new T.MeshBasicMaterial({ color: 0xffffff }), 0.05, -0.12, 0.005, 1.2, 0.5, 0.05); const g = O.nom(O.groupe(v, c, n), 'la ventanilla|le hublot|window'); O.pose(g, s * 2.17, 1.35, z); g.rotation.y = -s * Math.PI / 2; g.rotation.order = 'YXZ'; g.rotation.x = 0.17; L.add(g); });
      [-1, 1].forEach((s) => { for (let i = 0; i < 7; i++) { const b = O.nom(O.groupe(O.pave(0.95, 0.42, 1.2, 0xe4ecf1, 0, 0, 0, 0.12), O.pave(0.03, 0.05, 0.22, 0x9fb2c0, -s * 0.48, 0.08, 0, 0.012)), 'el portaequipajes|le coffre à bagages|overhead locker'); O.pose(b, s * 1.4, 2.12, -5.6 + i * 1.25); b.rotation.z = -s * 0.18; L.add(b); } const li = O.pave(0.05, 0.03, 12, O.mat(0xfff6df, 0.5, { emissive: 0xfff0cc, emissiveIntensity: 1.2 }), s * 0.72, 2.62, -1, 0.01); li.castShadow = false; L.add(li); });
      const siege = (x, z) => { const g = O.groupe(O.pave(0.52, 0.16, 0.5, 0x2f5f95, 0, 0.36, 0.0, 0.06), O.pave(0.52, 0.82, 0.13, 0x2f5f95, 0, 0.42, 0.27, 0.06), O.pave(0.4, 0.2, 0.15, 0xf3f6f8, 0, 1.03, 0.265, 0.05), O.pave(0.06, 0.24, 0.42, 0x22456e, -0.28, 0.4, 0, 0.025), O.pave(0.06, 0.24, 0.42, 0x22456e, 0.28, 0.4, 0, 0.025), O.pave(0.42, 0.36, 0.34, 0x33404f, 0, 0, 0.03, 0.03)); L.add(O.nom(O.pose(g, x, 0, z), 'el asiento|le siège|seat')); };
      [-4.6, -3.6, -2.6, -1.6, -0.5].forEach((z) => [-1.62, -1.02, 1.02, 1.62].forEach((x) => siege(x, z))); [[1.02, 0.6], [1.62, 0.6], [-1.62, 0.6], [-1.02, 0.6]].forEach(([x, z]) => siege(x, z));
      L.add(O.pave(4.4, 3.4, 0.1, 0xe4ecf1, 0, 0, -6.1, 0.02), O.nom(O.pave(0.8, 2, 0.06, 0x9fb2c0, 0, 0, -6.03, 0.03), 'la puerta|la porte|door'));
      L.ecran = O.ecriteau(0.66, 0.26, ['TENERIFE'], '#1f3a66', '#ffffff', 0, 2.36, -1.9, 0, 'Trebuchet MS, sans-serif'); L.add(O.pave(0.74, 0.34, 0.06, 0xe4ecf1, 0, 2.19, -1.95, 0.03), O.nom(L.ecran, 'la señal|le panneau|sign')); L.texteEcran = ['CINTURONES'];
      // Chariot
      const ch = O.nom(O.groupe(O.pave(0.56, 0.84, 0.5, 0xc9d4db, 0, 0.09, 0, 0.03, 0.35), O.pave(0.6, 0.05, 0.54, 0x8ea2b0, 0, 0.93, 0, 0.02, 0.35), O.pave(0.46, 0.34, 0.02, 0xdbe4e9, 0, 0.52, 0.255, 0.01), O.pave(0.46, 0.34, 0.02, 0xdbe4e9, 0, 0.14, 0.255, 0.01), O.pave(0.2, 0.03, 0.03, 0x6d8090, 0, 0.78, 0.27, 0.01)), 'el carrito|le chariot|trolley'); [[-0.2, -0.18], [0.2, -0.18], [-0.2, 0.18], [0.2, 0.18]].forEach(([x, z]) => ch.add(O.boule(0.05, 0x33404f, x, 0.05, z))); L.add(ch); L.surface = 0.98;
      L.add(O.nom(O.groupe(O.cyl(0.036, 0.036, 0.17, 0x9fd3ea, -0.19, 0.98, -0.08, 0.2), O.cyl(0.016, 0.016, 0.05, 0x2f7f86, -0.19, 1.15, -0.08)), 'la botella de agua|la bouteille d’eau|bottle of water'), O.nom(O.cyl(0.036, 0.036, 0.18, 0xf0a04b, -0.09, 0.98, -0.14), 'el zumo, el jugo|le jus|juice'), O.nom(O.groupe(...[0, 1, 2].map((i) => O.cyl(0.032, 0.024, 0.07, 0xffffff, 0.18, 0.98 + i * 0.022, -0.12))), 'los vasos|les verres|cups'));
      L.pnj = [0, -0.62]; L.bornes = [-0.72, 0.72, -5.7, 2.4]; L.joueur = [-1.02, 1.35]; L.assis = true; L.cam = [0.62, 1.66, 3.15, 0, 1.2, -0.7]; L.lumiere(0xfff3da, 2.4, 0, 2.3, 0.6);
      L.objet = () => O.nom(O.groupe(O.pave(0.3, 0.02, 0.21, 0x6d8090, 0, 0, 0, 0.008), O.pave(0.15, 0.045, 0.13, 0xf4ead7, -0.055, 0.02, 0, 0.01), O.boule(0.05, 0xe3b04c, -0.055, 0.062, 0, 1.2, 0.35, 1), O.cyl(0.03, 0.024, 0.075, 0x9fd3ea, 0.095, 0.02, -0.04, 0.2)), 'la bandeja|le plateau|tray');
      L.evts = [['Se enciende la señal del cinturón.', 'Le signal « ceintures » s’allume.', 'The seat belt sign comes on.'], ['El avión se mueve: hay turbulencias.', 'L’avion bouge : il y a des turbulences.', 'The plane shakes: there’s turbulence.']];
    },
    aeropuerto(O, L) {
      piece(O, L, { sol: O.carreaux('#dfe6ea', '#d2dbe1', '#bfcbd3', 2, 6, 7), mur: 0xeaf2f7, l: 9.4, solRug: 0.2 }); fenetre(O, L, 0, 1.75, -2.68, 7.6, 2.5, 0, 0x5b7488);
      comptoir(O, L, { corps: 0xf5f8fa, dessus: 0x2f5f95, liseré: 0x8fb4d6, l: 2.5 }); ordi(O, L, -0.75, L.surface, -0.12, Math.PI - 0.45);
      const ta = O.toile(512, 220, (c) => { c.fillStyle = '#fdfdfd'; c.beginPath(); c.moveTo(20, 118); c.quadraticCurveTo(60, 92, 130, 92); c.lineTo(400, 92); c.lineTo(448, 26); c.lineTo(486, 26); c.lineTo(470, 104); c.lineTo(500, 118); c.quadraticCurveTo(300, 156, 110, 150); c.quadraticCurveTo(30, 146, 20, 118); c.fill(); c.fillStyle = '#d4483b'; c.beginPath(); c.moveTo(412, 86); c.lineTo(448, 26); c.lineTo(486, 26); c.lineTo(473, 90); c.fill(); c.fillStyle = '#5b9cc4'; for (let i = 0; i < 13; i++) { c.beginPath(); c.arc(138 + i * 20, 112, 5.5, 0, 7); c.fill(); } c.beginPath(); c.moveTo(52, 104); c.lineTo(86, 98); c.lineTo(86, 112); c.lineTo(46, 113); c.fill(); c.fillStyle = '#c3d0da'; c.beginPath(); c.moveTo(220, 130); c.lineTo(290, 130); c.lineTo(372, 204); c.lineTo(338, 204); c.fill(); c.fillStyle = '#8fa3b2'; c.beginPath(); c.ellipse(262, 164, 28, 12, 0, 0, 7); c.fill(); });
      const av = O.nom(O.pose(new L.T.Mesh(new L.T.PlaneGeometry(2.2, 0.945), new L.T.MeshBasicMaterial({ map: ta, transparent: true })), 2.0, 1.55, -2.6), 'el avión|l’avion|plane'); L.add(av);
      L.add(O.pave(3, 0.72, 0.09, 0x1c2836, 0, 2.3, -1.75, 0.03)); L.ecran = O.ecriteau(2.86, 0.6, ['IB 204  LIMA      10:45', 'LA 511  QUITO    11:20'], '#1c2836', '#ffcf5a', 0, 2.66, -1.7, 0, 'Consolas, monospace'); L.add(O.nom(L.ecran, 'las salidas|les départs|departures')); L.texteEcran = ['IB 204  LIMA   EMBARQUE', 'LA 511  QUITO    11:20'];
      const val = (x, z, c, e = 1) => { const g = O.nom(O.groupe(O.pave(0.42, 0.62, 0.25, c, 0, 0.06, 0, 0.06), ...[-0.12, 0, 0.12].map((k) => O.pave(0.03, 0.5, 0.26, 0x000000, k, 0.12, 0, 0.008)), O.cyl(0.011, 0.011, 0.3, 0x7f8f96, -0.09, 0.66, -0.08), O.cyl(0.011, 0.011, 0.3, 0x7f8f96, 0.09, 0.66, -0.08), O.pave(0.22, 0.035, 0.035, 0x33404f, 0, 0.95, -0.08, 0.012)), 'la maleta|la valise|suitcase'); g.children.slice(1, 4).forEach((m) => { m.material = O.mat(new L.T.Color(c).multiplyScalar(0.8).getHex()); }); g.scale.setScalar(e); L.add(O.pose(g, x, 0, z)); }; val(1.65, 0.55, 0xe0805f); val(2.2, 0.35, 0x5a9bb0, 0.85); val(-0.45, 1.6, 0xe9b44c, 0.8);
      [-3.2, -2.65].forEach((x) => chaise(O, L, x, -1.7, 0x2f5f95)); plante(O, L, 3.5, -1.8, 1.3, 0xffffff);
      L.objet = () => O.nom(O.groupe(O.pave(0.3, 0.008, 0.12, 0xffffff, 0, 0, 0, 0.003), O.pave(0.3, 0.0085, 0.03, 0x2f5f95, 0, 0.001, -0.045, 0.003)), 'la tarjeta de embarque|la carte d’embarquement|boarding pass');
      L.evts = [['Última llamada para el vuelo a Lima.', 'Dernier appel pour le vol de Lima.', 'Last call for the flight to Lima.'], ['Cambia la puerta de embarque.', 'La porte d’embarquement change.', 'The boarding gate changes.']];
    },
    cafe(O, L) {
      piece(O, L, { sol: O.planches('#9a6b48', '#8d6040', '#a67651', 4, 5), mur: 0xf3dfc4, bas: 0xa94b38, plinthe: 0xf3dfc4 }); comptoir(O, L, { corps: 0x7b4a32, dessus: 0xe8d3b4, liseré: 0x5f3826, h: 0.95, mot: 'la barra|le comptoir|bar' });
      L.add(O.pave(1.75, 1.15, 0.06, 0x5f3826, -1.15, 1.75, -2.66, 0.03), O.nom(O.ecriteau(1.6, 1.0, ['MENÚ', 'Café  1,40', 'Tostada  2,00', 'Zumo  2,50'], '#2c2a2b', '#ffe9bf', -1.15, 2.325, -2.61), 'el menú, la carta|la carte|menu')); [1.45, 1.95, 2.45].forEach((y, r) => { etagere(O, L, 1.15, y, -2.5, 1.9, 0x7b4a32); for (let i = 0; i < 6; i++) { const x = 0.4 + i * 0.3; if (r === 1) { const t = tasse(O, [0xffffff, 0xe9b44c, 0x5a9bb0][i % 3]); L.add(O.pose(t, x, y + 0.045, -2.45)); } else L.add(O.nom(O.groupe(O.cyl(0.05, 0.05, 0.2, [0x3f7d4f, 0xa03244, 0xc98842][(i + r) % 3], x, y + 0.045, -2.48, 0.25), O.cyl(0.018, 0.03, 0.09, [0x3f7d4f, 0xa03244, 0xc98842][(i + r) % 3], x, y + 0.245, -2.48, 0.25)), 'la botella|la bouteille|bottle')); } });
      const mc = O.nom(O.groupe(O.pave(0.62, 0.42, 0.36, 0xb8c0c6, 0, 0, 0, 0.05, 0.25), O.pave(0.66, 0.08, 0.4, 0xa94b38, 0, 0.42, 0, 0.03), O.pave(0.52, 0.2, 0.05, 0x33404f, 0, 0.08, -0.17, 0.01)), 'la cafetera|la machine à café|coffee machine'); L.add(O.pose(mc, 1.05, L.surface, -0.08)); L.add(O.pose(tasse(O), 0.98, L.surface + 0.5, -0.05), O.pose(tasse(O, 0xe9b44c), 1.17, L.surface + 0.5, -0.05)); caisse(O, L, -1.15, -0.05);
      [[-2.55, 1.0], [2.65, 0.7]].forEach(([x, z]) => { L.add(O.nom(O.groupe(O.cyl(0.42, 0.42, 0.045, 0xe8d3b4, x, 0.72, z), O.cyl(0.03, 0.03, 0.72, 0x3a2b26, x, 0, z), O.cyl(0.22, 0.24, 0.03, 0x3a2b26, x, 0, z)), 'la mesa|la table|table'), O.pose(tasse(O), x, 0.765, z)); chaise(O, L, x - 0.62, z, 0xa94b38, Math.PI / 2, 0x3a2b26); chaise(O, L, x + 0.62, z, 0xa94b38, -Math.PI / 2, 0x3a2b26); });
      [-1.1, 0, 1.1].forEach((x) => lampe(O, L, x, -0.25, 0xe9b44c)); plante(O, L, -3.5, -2, 1.2); fenetre(O, L, -4.17, 1.95, 0.6, 1.9, 1.5, Math.PI / 2, 0x7b4a32);
      L.objet = () => { const g = O.groupe(O.cyl(0.13, 0.13, 0.012, 0xffffff, 0, 0, 0, 0.3), O.pose(tasse(O), 0, 0.012, 0)); return O.nom(g, 'el café|le café|coffee'); };
      L.evts = [['Alguien pide un café con leche.', 'Quelqu’un commande un café au lait.', 'Someone orders a white coffee.'], ['Se libera una mesa junto a la ventana.', 'Une table se libère près de la fenêtre.', 'A table by the window becomes free.']];
    },
    mercado(O, L) {
      dehors(O, L); maisons(O, L, -4.6); L.passant = -3.1; const bois = 0xb98253;
      const et = O.groupe(O.pave(3.3, 0.8, 0.8, bois, 0, 0, 0, 0.03)); for (let i = 0; i < 7; i++) et.add(O.pave(0.42, 0.7, 0.03, i % 2 ? 0xa9723f : 0xc48b52, -1.38 + i * 0.46, 0.05, 0.4, 0.01)); L.add(O.nom(et, 'el puesto|l’étal|stall')); L.surface = 0.84;
      [-1.62, 1.62].forEach((x) => [-0.35, 0.36].forEach((z) => L.add(O.cyl(0.032, 0.032, 2.5, 0x8a5a34, x, 0, z)))); for (let i = 0; i < 10; i++) { const b = O.pave(0.35, 0.035, 1.3, i % 2 ? 0xfdf4e3 : 0xd4483b, -1.575 + i * 0.35, 2.5, 0.12, 0.01); b.rotation.x = 0.2; const f = O.boule(0.175, i % 2 ? 0xfdf4e3 : 0xd4483b, -1.575 + i * 0.35, 2.4, 0.75, 1, 0.7, 0.12); L.add(b, f); }
      const F = [['las naranjas|les oranges|oranges', 0xf0903a], ['los tomates|les tomates|tomatoes', 0xd8402f], ['los limones|les citrons|lemons', 0xf2d24a], ['los aguacates|les avocats|avocados', 0x3f6b3a], ['las manzanas|les pommes|apples', 0xb9d25a]]; F.forEach(([m, c], i) => { const x = -1.28 + i * 0.64; if (i === 2) return; const g = O.groupe(O.pave(0.54, 0.14, 0.5, 0xd9a066, 0, 0, 0, 0.02)); for (let k = 0; k < 13; k++) g.add(O.boule(0.068, c, -0.18 + (k % 4) * 0.12, 0.16 + (k > 8 ? 0.08 : 0), -0.16 + Math.floor(k / 4) % 3 * 0.15, 1, i === 3 ? 1.25 : 1, 1, 0.5)); const o = O.pose(O.nom(g, m), x, 0.8, 0.06); o.rotation.x = 0.16; L.add(o); });
      const bal = O.nom(O.groupe(O.pave(0.24, 0.12, 0.2, 0xd4483b, 0, 0, 0, 0.03), O.cyl(0.15, 0.08, 0.04, 0xc9d4db, 0, 0.14, 0, 0.3)), 'la balanza|la balance|scales'); L.add(O.pose(bal, 0.24, L.surface - 0.03, 0.1));
      [[-2.6, 0.4, 0xe9b44c], [2.6, 0.2, 0x7a5ba8]].forEach(([x, z, c]) => { const s = O.nom(O.groupe(O.tour([[0, 0], [0.24, 0], [0.29, 0.36], [0.27, 0.36], [0, 0.3]], 0xc79a63)), 'la cesta|le panier|basket'); for (let k = 0; k < 10; k++) s.add(O.boule(0.085, c, Math.cos(k * 2.4) * 0.14, 0.36 + k * 0.012, Math.sin(k * 2.4) * 0.14)); L.add(O.pose(s, x, 0, z)); }); arbre(O, L, -3.4, -2.2, 1.1); arbre(O, L, 3.5, -2.4, 1.2);
      L.objet = () => { const g = O.groupe(O.tour([[0, 0], [0.1, 0], [0.14, 0.2], [0.13, 0.2], [0, 0.03]], O.mat(0xd8b083, 0.95, { side: 2 }))); [[0, 0.2, 0, 0xd8402f], [0.06, 0.2, 0.05, 0xf0903a], [-0.06, 0.21, 0.03, 0x3f6b3a]].forEach(([a, b, c, d]) => g.add(O.boule(0.055, d, a, b, c))); return O.nom(g, 'la bolsa de la compra|le sac de courses|shopping bag'); };
      L.evts = [['¡Oferta! Dos kilos por el precio de uno.', 'Promo ! Deux kilos pour le prix d’un.', 'Special offer! Two kilos for the price of one.'], ['Pasa un vendedor de flores.', 'Un vendeur de fleurs passe.', 'A flower seller walks by.']];
    },
    hotel(O, L) {
      piece(O, L, { sol: O.carreaux('#e9d9bf', '#b9533f', '#d5bf9d', 2, 6, 7), mur: 0xf6e3c8, bas: 0x7a3b48, plinthe: 0xe0b04c, solRug: 0.3 }); comptoir(O, L, { corps: 0x7a3b48, dessus: 0xf4ead7, liseré: 0x5f2c38, h: 0.95, mot: 'la recepción|la réception|reception' });
      L.add(O.pave(2.5, 0.5, 0.06, 0x5f2c38, 0, 2.68, -2.66, 0.04), O.ecriteau(2.36, 0.36, ['RECEPCIÓN'], '#5f2c38', '#ffdf8f', 0, 2.93, -2.62)); const cl = O.groupe(O.pave(1.9, 0.98, 0.09, 0xa06d43, 0, 0, 0, 0.02)); for (let i = 0; i < 18; i++) { const x = -0.78 + (i % 6) * 0.312, y = 0.72 - Math.floor(i / 6) * 0.3; cl.add(O.pave(0.26, 0.24, 0.03, 0x7a4d2c, x, y, 0.04, 0.01)); if (i % 5) cl.add(O.boule(0.028, 0xe9c25a, x, y + 0.15, 0.075, 1, 1, 0.4, 0.3), O.pave(0.014, 0.09, 0.012, 0xe9c25a, x, y + 0.045, 0.07, 0.003)); } L.add(O.nom(O.pose(cl, 0, 1.55, -2.62), 'las llaves|les clés|keys'));
      ordi(O, L, -0.82, L.surface, -0.12, Math.PI - 0.5); L.add(O.nom(O.groupe(O.cyl(0.075, 0.085, 0.02, 0x3a2b26, 0.62, L.surface, 0.18), O.boule(0.065, 0xe9c25a, 0.62, L.surface + 0.02, 0.18, 1, 0.8, 1, 0.25), O.boule(0.014, 0xe9c25a, 0.62, L.surface + 0.08, 0.18)), 'el timbre|la sonnette|bell')); plante(O, L, 1.2, -0.1, 0.42, 0xffffff, L.surface);
      const so = O.nom(O.groupe(O.pave(1.5, 0.36, 0.7, 0x2f7f86, 0, 0.12, 0, 0.1), O.pave(1.5, 0.55, 0.22, 0x2f7f86, 0, 0.38, -0.26, 0.1), O.pave(0.2, 0.46, 0.7, 0x27696f, -0.74, 0.12, 0, 0.08), O.pave(0.2, 0.46, 0.7, 0x27696f, 0.74, 0.12, 0, 0.08), O.pave(0.36, 0.34, 0.12, 0xe9b44c, 0.36, 0.48, -0.08, 0.06)), 'el sofá|le canapé|sofa'); L.add(O.pose(so, 3.05, 0, -1.9)); so.rotation.y = -0.25; plante(O, L, -3.4, -2.1, 1.35, 0xe0b04c); horloge(O, L, 1.85, 2.55, -2.68); [-1.1, 1.1].forEach((x) => lampe(O, L, x, -0.35, 0xe0b04c, 2.7)); fenetre(O, L, -4.17, 1.95, 0.4, 1.8, 1.6, Math.PI / 2, 0x5f2c38);
      L.objet = () => O.nom(O.groupe(O.pave(0.09, 0.02, 0.18, 0x7a3b48, 0, 0, 0, 0.008), O.pose(O.maille(new L.T.TorusGeometry(0.032, 0.008, 8, 20), 0xe9c25a, 0.3), 0, 0.012, -0.12), O.pave(0.014, 0.012, 0.12, 0xe9c25a, 0, 0.004, -0.2, 0.003)), 'la llave|la clé|key'); L.evts = [['Llega un grupo de turistas.', 'Un groupe de touristes arrive.', 'A group of tourists arrives.'], ['Suena el teléfono de la recepción.', 'Le téléphone de la réception sonne.', 'The reception phone rings.']];
    },
    tienda(O, L) {
      piece(O, L, { sol: O.planches('#d8b58a', '#cfa97c', '#e0c098', 4, 5), mur: 0xfbeee6, bas: 0xe39a86 }); comptoir(O, L, { corps: 0xe39a86, dessus: 0xfdf7ec, liseré: 0xc9745f }); L.add(O.pave(2.1, 0.5, 0.06, 0xc9745f, 0, 2.45, -2.66, 0.05), O.ecriteau(1.95, 0.36, ['LA TIENDA'], '#c9745f', '#fff7e8', 0, 2.7, -2.61));
      [1.4, 1.95].forEach((y, r) => { etagere(O, L, 0, y, -2.5, 3.6); for (let i = 0; i < 8; i++) { const x = -1.55 + i * 0.44, c = [0x5a9bb0, 0xe9b44c, 0x7a5ba8, 0x7fae74, 0xd4483b][(i * 2 + r) % 5]; L.add(O.nom(O.groupe(O.pave(0.3, 0.2 + (i % 3) * 0.05, 0.24, c, x, y + 0.045, -2.48, 0.02), O.pave(0.305, 0.05, 0.245, 0xfdf7ec, x, y + 0.12, -2.48, 0.01)), 'la caja|la boîte|box')); } });
      const po = O.groupe(O.cyl(0.022, 0.022, 1.5, 0x8b97a3, -0.62, 0, 0), O.cyl(0.022, 0.022, 1.5, 0x8b97a3, 0.62, 0, 0)); const ba = O.gelule(0.018, 1.24, 0x8b97a3, 0, 1.5, 0); ba.rotation.z = Math.PI / 2; po.add(ba); for (let i = 0; i < 7; i++) { const c = [0xd4483b, 0x2f7f86, 0xe9b44c, 0x7a5ba8, 0xfdf7ec, 0x3f7d4f, 0xe88f9f][i]; po.add(O.nom(O.groupe(O.pave(0.09, 0.55, 0.38, c, -0.48 + i * 0.16, 0.85, 0, 0.035), O.pave(0.08, 0.16, 0.6, c, -0.48 + i * 0.16, 1.22, 0, 0.035)), 'la ropa|les vêtements|clothes')); } L.add(O.pose(po, -2.75, 0, -1.4)); const mi = O.nom(O.groupe(O.pave(0.72, 1.75, 0.06, 0xa06d43, 0, 0, 0, 0.04), O.pave(0.6, 1.62, 0.02, O.mat(0xcfe6ee, 0.08, { metalness: 0.4 }), 0, 0.065, 0.03, 0.01)), 'el espejo|le miroir|mirror'); L.add(O.pose(mi, 2.9, 0, -2.4)); mi.rotation.y = -0.3; caisse(O, L, -1.05, -0.05); plante(O, L, 1.2, -0.05, 0.42, 0x5a9bb0, L.surface); [-1.6, 1.6].forEach((x) => lampe(O, L, x, -0.25, 0xc9745f)); fenetre(O, L, 4.17, 1.95, 0.4, 1.8, 1.6, -Math.PI / 2);
      L.objet = () => O.nom(O.groupe(O.pave(0.26, 0.28, 0.12, 0x5a9bb0, 0, 0, 0, 0.012), O.pose(O.maille(new L.T.TorusGeometry(0.055, 0.007, 8, 20, Math.PI), 0xfdf7ec), 0, 0.28, 0)), 'la bolsa|le sac|bag'); L.evts = [['¡Rebajas! Todo al veinte por ciento.', 'Soldes ! Tout à moins vingt pour cent.', 'Sale! Twenty per cent off everything.'], ['Entra otro cliente en la tienda.', 'Un autre client entre dans la boutique.', 'Another customer enters the shop.']];
    },
    oficina(O, L) {
      piece(O, L, { sol: O.planches('#b89a80', '#ae8f75', '#c2a58b', 4, 5), mur: 0xe7ebef }); fenetre(O, L, 0, 1.85, -2.68, 3.2, 1.6, 0, 0x5b6b7c);
      L.add(O.nom(O.groupe(O.pave(2.3, 0.06, 0.85, 0xe2c39b, 0, 0.76, 0, 0.025), O.pave(2.1, 0.45, 0.04, 0xd3b083, 0, 0.3, 0.32, 0.01), O.pave(0.07, 0.76, 0.75, 0x5b6b7c, -1.05, 0, 0, 0.01), O.pave(0.07, 0.76, 0.75, 0x5b6b7c, 1.05, 0, 0, 0.01)), 'el escritorio|le bureau|desk')); L.surface = 0.82; ordi(O, L, -0.72, 0.82, -0.05, Math.PI - 0.55); L.add(O.pose(tasse(O, 0xe9b44c), 0.66, 0.82, 0.12)); const fe = O.nom(O.groupe(...[0, 1, 2].map((i) => { const p = O.pave(0.21, 0.004, 0.29, 0xffffff, i * 0.012, i * 0.005, 0, 0.001); p.rotation.y = i * 0.14; return p; })), 'los documentos|les documents|documents'); L.add(O.pose(fe, 0.32, 0.82, 0.12));
      const bi = O.groupe(O.pave(1.3, 1.9, 0.05, 0x5b6b7c, 0, 0, -0.16, 0.02), ...[0, 0.47, 0.94, 1.41, 1.87].map((y) => O.pave(1.3, 0.04, 0.34, 0x6d7f92, 0, y, 0, 0.01)), livres(O, -0.55, 0.51, 0.02, 1, 1), livres(O, -0.55, 0.98, 0.02, 4, 0.6), livres(O, -0.55, 1.45, 0.02, 2, 0.9)); L.add(O.pose(bi, 2.95, 0, -2.42)); L.add(O.pave(1.1, 0.8, 0.04, 0xffffff, -2.75, 1.55, -2.67, 0.02), O.nom(O.ecriteau(1, 0.7, ['▁ ▃ ▅ ▇', 'Plan 2027'], '#ffffff', '#2f7f86', -2.75, 1.95, -2.63, 0, 'Trebuchet MS, sans-serif'), 'la gráfica|le graphique|chart')); chaise(O, L, 1.35, 1.15, 0x2f7f86, -2.5); plante(O, L, -3.5, -2.0, 1.3, 0xffffff); [-0.7, 0.7].forEach((x) => lampe(O, L, x, -0.2, 0x2f7f86, 2.75)); horloge(O, L, 2.05, 2.8, -2.68);
      L.objet = () => O.nom(O.groupe(O.pave(0.24, 0.02, 0.32, 0x2f7f86, 0, 0, 0, 0.006), O.pave(0.2, 0.006, 0.27, 0xffffff, 0, 0.018, 0.01, 0.002)), 'la carpeta|le dossier|folder'); L.evts = [['Llega un mensaje urgente.', 'Un message urgent arrive.', 'An urgent message arrives.'], ['La reunión empieza en diez minutos.', 'La réunion commence dans dix minutes.', 'The meeting starts in ten minutes.']];
    },
    calle(O, L) {
      dehors(O, L); maisons(O, L, -4.6); L.passant = -3.3; L.pnj = [0.15, -0.45]; L.surface = 0;
      const fu = O.nom(O.groupe(O.cyl(0.95, 1.05, 0.38, 0xd8cdbb), O.cyl(0.84, 0.84, 0.02, 0x7fc4dd, 0, 0.36, 0, 0.1), O.cyl(0.1, 0.16, 0.8, 0xd8cdbb, 0, 0.3, 0), O.cyl(0.42, 0.14, 0.14, 0xd8cdbb, 0, 1.05, 0), O.cyl(0.37, 0.37, 0.02, 0x7fc4dd, 0, 1.18, 0, 0.1), O.boule(0.09, 0xd8cdbb, 0, 1.28, 0)), 'la fuente|la fontaine|fountain'); L.add(O.pose(fu, -2.0, 0, -2.0)); arbre(O, L, 2.9, -2.3, 1.2); arbre(O, L, -3.9, -1.0, 1.1);
      const bn = O.nom(O.groupe(...[0, 1, 2].map((i) => O.pave(1.4, 0.04, 0.12, 0xb0713f, 0, 0.44, -0.14 + i * 0.14, 0.012)), O.pave(1.4, 0.13, 0.04, 0xb0713f, 0, 0.62, -0.24, 0.012), O.pave(1.4, 0.13, 0.04, 0xb0713f, 0, 0.8, -0.26, 0.012), O.pave(0.05, 0.92, 0.42, 0x33404f, -0.58, 0, -0.04, 0.012), O.pave(0.05, 0.92, 0.42, 0x33404f, 0.58, 0, -0.04, 0.012)), 'el banco|le banc|bench'); bn.children.slice(5).forEach((m) => { m.scale.set(1, 0.5, 1); }); L.add(O.pose(bn, 1.95, 0, -1.35)); bn.rotation.y = -0.35; const fa = O.nom(O.groupe(O.cyl(0.035, 0.055, 2.3, 0x33404f), O.boule(0.13, O.mat(0xfff2cf, 0.4, { emissive: 0xffdf9a, emissiveIntensity: 0.6 }), 0, 2.42, 0), O.cyl(0.03, 0.16, 0.12, 0x33404f, 0, 2.52, 0)), 'la farola|le réverbère|street lamp'); L.add(O.pose(fa, -0.95, 0, -1.7));
      L.evts = [['Pasa una bicicleta por la plaza.', 'Un vélo traverse la place.', 'A bicycle crosses the square.'], ['Suenan las campanas de la iglesia.', 'Les cloches de l’église sonnent.', 'The church bells ring.']];
    },
    casa(O, L) {
      piece(O, L, { sol: O.planches('#c08f5e', '#b58453', '#cb9b6a', 4, 5), mur: 0xf5e2c9, bas: null }); L.pnj = [0.15, -0.6]; L.surface = 0;
      const ta = O.maille(new L.T.CylinderGeometry(1.75, 1.75, 0.02, 48), 0xc9745f, 0.95); ta.position.set(0.2, 0.01, -0.3); ta.castShadow = false; const ta2 = O.maille(new L.T.CylinderGeometry(1.35, 1.35, 0.024, 48), 0xf0cf9c, 0.95); ta2.position.copy(ta.position); ta2.castShadow = false; L.add(O.nom(O.groupe(ta, ta2), 'la alfombra|le tapis|rug'));
      const so = O.nom(O.groupe(O.pave(2.1, 0.38, 0.8, 0x5a8f7b, 0, 0.12, 0, 0.12), O.pave(2.1, 0.62, 0.26, 0x5a8f7b, 0, 0.38, -0.3, 0.12), O.pave(0.24, 0.5, 0.8, 0x4b7a68, -1.02, 0.12, 0, 0.1), O.pave(0.24, 0.5, 0.8, 0x4b7a68, 1.02, 0.12, 0, 0.1), O.pave(0.4, 0.38, 0.14, 0xe9b44c, -0.62, 0.5, -0.08, 0.07), O.pave(0.4, 0.38, 0.14, 0xd9705a, 0.6, 0.5, -0.08, 0.07)), 'el sofá|le canapé|sofa'); L.add(O.pose(so, -1.3, 0, -2.1)); fenetre(O, L, 1.25, 1.95, -2.68, 1.6, 1.5);
      [['#5f9ea0', '#f0cf7a', -1.85], ['#d9705a', '#fdf4e3', -0.85]].forEach(([a, b, x]) => { const t = O.toile(160, 200, (c) => { c.fillStyle = a; c.fillRect(0, 0, 160, 200); c.fillStyle = b; c.beginPath(); c.arc(100, 70, 32, 0, 7); c.fill(); c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.moveTo(0, 200); c.lineTo(50, 105); c.lineTo(95, 160); c.lineTo(125, 125); c.lineTo(160, 200); c.fill(); }); L.add(O.nom(O.groupe(O.pave(0.7, 0.86, 0.05, 0x7a5236, x, 1.62, -2.68, 0.015), O.panneau(0.6, 0.76, t, x, 2.05, -2.65)), 'el cuadro|le tableau (peinture)|picture')); });
      const lp = O.nom(O.groupe(O.cyl(0.15, 0.17, 0.03, 0x3a2b26), O.cyl(0.014, 0.014, 1.4, 0x3a2b26), O.cyl(0.14, 0.23, 0.28, O.mat(0xfff0cf, 0.7, { emissive: 0xffd890, emissiveIntensity: 0.7 }), 0, 1.36, 0)), 'la lámpara|la lampe|lamp'); L.add(O.pose(lp, 0.15, 0, -2.3)); L.lumiere(0xffd9a0, 1.6, 0.15, 1.6, -1.9); L.add(O.nom(O.groupe(O.cyl(0.4, 0.4, 0.045, 0xa06d43, 2.35, 0.55, -1.0), O.cyl(0.035, 0.035, 0.55, 0x7a4d2c, 2.35, 0, -1.0), O.cyl(0.2, 0.22, 0.03, 0x7a4d2c, 2.35, 0, -1.0)), 'la mesa|la table|table'), O.pose(tasse(O), 2.25, 0.595, -0.95), O.pose(tasse(O, 0xe9b44c), 2.45, 0.595, -1.08)); plante(O, L, 3.3, -2.1, 1.3); const bi = O.groupe(O.pave(1.3, 0.04, 0.3, 0xa06d43, 0, 0, 0, 0.01), livres(O, -0.55, 0.04, 0, 2, 0.8)); L.add(O.pose(bi, 3.1, 1.75, -2.52)); fenetre(O, L, -4.17, 1.9, 0, 1.6, 1.5, Math.PI / 2);
      L.evts = [['Llaman a la puerta.', 'On frappe à la porte.', 'Someone knocks at the door.'], ['Huele a comida recién hecha.', 'Ça sent bon le repas tout juste prêt.', 'It smells of freshly cooked food.']];
    },
    farmacia(O, L) {
      piece(O, L, { sol: O.carreaux('#f2f6f0', '#dcebdc', '#c6d9c8', 2, 7, 8), mur: 0xf6fbf4, bas: 0x6fb98a, solRug: 0.3 }); comptoir(O, L, { corps: 0xffffff, dessus: 0x3f9a63, liseré: 0x8fcfa6 });
      L.add(O.pave(2.2, 0.5, 0.06, 0x2f7d4e, 0, 2.62, -2.66, 0.05), O.ecriteau(2.05, 0.36, ['FARMACIA'], '#2f7d4e', '#ffffff', 0, 2.87, -2.62, 0, 'Trebuchet MS, sans-serif'));
      const vert = O.mat(0x35b56a, 0.4, { emissive: 0x2fd274, emissiveIntensity: 0.55 }); [-1.6, 1.6].forEach((x) => L.add(O.nom(O.pose(O.groupe(O.pave(0.44, 0.15, 0.07, vert, 0, 0.145, 0, 0.02), O.pave(0.15, 0.44, 0.07, vert, 0, 0, 0, 0.02)), x, 2.66, -2.63), 'la cruz verde|la croix verte|green cross')));
      [1.4, 1.85, 2.3].forEach((y, r) => { etagere(O, L, 0, y, -2.5, 3.7, 0xe6efe6); for (let i = 0; i < 10; i++) { const x = -1.62 + i * 0.36, c = [0xe0554a, 0x5fb0a8, 0xf0c34b, 0x7fb7d9, 0x9a86bd][(i * 3 + r) % 5];
        L.add((i + r) % 3 ? O.nom(O.groupe(O.pave(0.2, 0.2 + (i % 3) * 0.04, 0.13, c, x, y + 0.045, -2.47, 0.01), O.pave(0.205, 0.05, 0.135, 0xffffff, x, y + 0.12, -2.47, 0.005)), 'el medicamento|le médicament|medicine') : O.nom(O.groupe(O.cyl(0.055, 0.055, 0.17, c, x, y + 0.045, -2.47, 0.35), O.cyl(0.035, 0.035, 0.05, 0xffffff, x, y + 0.215, -2.47)), 'el frasco|le flacon|bottle')); } });
      caisse(O, L, -1.1, -0.05); const te = O.nom(O.groupe(O.gelule(0.016, 0.2, 0xffffff), O.boule(0.022, 0xe0554a, 0, -0.12, 0)), 'el termómetro|le thermomètre|thermometer'); te.rotation.z = 1.3; L.add(O.pose(te, 0.72, L.surface + 0.025, 0.18));
      L.add(O.nom(O.groupe(O.pave(0.3, 0.13, 0.17, 0xffffff, 1.08, L.surface, 0.02, 0.02), O.pave(0.09, 0.03, 0.01, 0xe0554a, 1.08, L.surface + 0.05, 0.106, 0.004), O.pave(0.03, 0.09, 0.01, 0xe0554a, 1.08, L.surface + 0.02, 0.106, 0.004)), 'las tiritas, las curitas|les pansements|plasters'));
      const ba = O.nom(O.groupe(O.pave(0.44, 0.08, 0.5, 0x4a5663, 0, 0, 0, 0.03), O.pave(0.09, 1.3, 0.09, 0xe4ecf1, 0, 0.06, -0.18, 0.03), O.cyl(0.16, 0.16, 0.06, 0xffffff, 0, 0, 0), O.cyl(0.012, 0.012, 0.03, 0xe0554a, 0, 0, 0)), 'la báscula|la balance, le pèse-personne|scales'); ba.children[2].rotation.x = ba.children[3].rotation.x = Math.PI / 2; ba.children[2].position.set(0, 1.42, -0.14); ba.children[3].position.set(0, 1.42, -0.1); L.add(O.pose(ba, 2.85, 0, -1.7));
      const pr = O.groupe(...[0.1, 0.62, 1.14].map((y) => O.pave(0.95, 0.04, 0.4, 0xe6efe6, 0, y, 0, 0.01)), O.pave(0.95, 1.6, 0.04, 0x8fcfa6, 0, 0, -0.2, 0.02)); for (let i = 0; i < 12; i++) pr.add(O.nom(O.groupe(O.cyl(0.045, 0.05, 0.22, [0xf3c14b, 0xf0a04b, 0x7fc4dd][Math.floor(i / 4)], -0.34 + (i % 4) * 0.22, 0.14 + Math.floor(i / 4) * 0.52, 0), O.cyl(0.025, 0.03, 0.05, 0xffffff, -0.34 + (i % 4) * 0.22, 0.36 + Math.floor(i / 4) * 0.52, 0)), 'la crema solar|la crème solaire|sun cream')); L.add(O.pose(pr, -3.0, 0, -1.9)); pr.rotation.y = 0.3;
      plante(O, L, 3.5, -2.1, 1.1, 0xffffff); fenetre(O, L, -4.17, 1.95, 0.7, 1.8, 1.5, Math.PI / 2); chaise(O, L, 2.9, 0.4, 0x6fb98a, -1.2);
      L.objet = () => O.nom(O.groupe(O.pave(0.17, 0.24, 0.1, 0xffffff, 0, 0, 0, 0.01), O.pave(0.09, 0.028, 0.004, 0x35b56a, 0, 0.13, 0.051, 0.002), O.pave(0.028, 0.09, 0.004, 0x35b56a, 0, 0.1, 0.051, 0.002)), 'la bolsita de la farmacia|le sachet de la pharmacie|pharmacy bag');
      L.evts = [['La cruz verde se enciende: la farmacia está de guardia.', 'La croix verte s’allume : la pharmacie est de garde.', 'The green cross lights up: the pharmacy is on duty.'], ['Llega un repartidor con cajas de medicinas.', 'Un livreur arrive avec des cartons de médicaments.', 'A courier arrives with boxes of medicine.']];
    },
    restaurante(O, L) {
      piece(O, L, { sol: O.carreaux('#c9764f', '#bd6b45', '#a85c3a', 2, 7, 8), mur: 0xfaf0dc, bas: 0x2f6f8f, plinthe: 0xf0cf7a }); L.pnj = [0.1, -0.75]; L.surface = 0;
      L.add(O.pave(2.9, 1.25, 0.08, 0x7b4a32, 0, 1.15, -2.67, 0.03), O.pave(2.6, 0.95, 0.04, O.mat(0x3a2b26, 0.8, { emissive: 0xff9a4a, emissiveIntensity: 0.25 }), 0, 1.3, -2.63, 0.02), O.nom(O.pave(3, 0.07, 0.42, 0xe8d3b4, 0, 1.12, -2.48, 0.02), 'la cocina|la cuisine|kitchen'));
      [-1, -0.45, 0.9].forEach((x, i) => { const s = O.nom(O.groupe(O.cyl(0.15 - i * 0.02, 0.14, 0.17, [0xb8c0c6, 0xc8553d, 0xb8c0c6][i], 0, 0, 0, 0.3), O.cyl(0.155 - i * 0.02, 0.155, 0.02, 0x8b97a3, 0, 0.17, 0, 0.3), O.boule(0.02, 0x3a2b26, 0, 0.2, 0)), 'la olla|la marmite|pot'); L.add(O.pose(s, x, 1.19, -2.48)); });
      const po = O.nom(O.groupe(O.cyl(0.24, 0.2, 0.045, 0x2f3a48, 0, 0, 0, 0.4), O.cyl(0.215, 0.215, 0.012, 0xe9b03c, 0, 0.038, 0)), 'la paella|la paella|paella'); for (let i = 0; i < 9; i++) po.add(O.boule(0.025, [0xe0654a, 0x4f9a5c, 0x2a2430][i % 3], Math.cos(i * 2.4) * 0.13, 0.055, Math.sin(i * 2.4) * 0.13, 1.3, 0.6, 0.8)); L.add(O.pose(po, 0.3, 1.19, -2.42));
      L.add(O.pave(2.3, 0.44, 0.06, 0x2f6f8f, 0, 2.62, -2.66, 0.05), O.ecriteau(2.15, 0.32, ['Casa Lola'], '#2f6f8f', '#ffe9bf', 0, 2.84, -2.62));
      const table = (x, z, n) => { const nappe = O.nom(O.groupe(O.cyl(0.56, 0.6, 0.3, 0xfffaf0, 0, 0.45, 0), O.cyl(0.57, 0.57, 0.02, [0xd4483b, 0x2f7f86, 0xe9b44c][n % 3], 0, 0.75, 0), O.cyl(0.05, 0.05, 0.5, 0x5f3826), O.cyl(0.25, 0.28, 0.03, 0x5f3826)), 'la mesa|la table|table'); L.add(O.pose(nappe, x, 0, z)); const y = 0.77;
        [[-0.3, 0.05], [0.3, -0.05]].forEach(([a, b]) => L.add(O.nom(O.cyl(0.13, 0.09, 0.015, 0xffffff, x + a, y, z + b, 0.3), 'el plato|l’assiette|plate'), O.nom(O.groupe(O.pave(0.012, 0.006, 0.17, 0xc9d4db, x + a - 0.16, y, z + b, 0.002), O.pave(0.03, 0.007, 0.05, 0xc9d4db, x + a - 0.16, y, z + b - 0.09, 0.002)), 'el tenedor|la fourchette|fork'), O.nom(O.pave(0.014, 0.006, 0.2, 0xdfe7ec, x + a + 0.16, y, z + b, 0.002), 'el cuchillo|le couteau|knife')));
        L.add(O.nom(O.tour([[0, 0], [0.035, 0], [0.006, 0.01], [0.006, 0.09], [0.04, 0.13], [0.038, 0.19]], O.mat(0xcfe8f5, 0.1, { transparent: true, opacity: 0.55, side: 2 }), x + 0.05, y, z + 0.2), 'la copa|le verre à pied|wine glass'), O.nom(O.groupe(O.cyl(0.028, 0.035, 0.09, 0xe8d3b4, x, y, z), O.boule(0.045, 0xd4483b, x, y + 0.13, z), O.boule(0.03, 0x4f9a5c, x + 0.03, y + 0.1, z)), 'la flor|la fleur|flower')); };
      table(-2.6, -0.3, 0); table(2.55, -0.5, 1); table(1.95, 1.45, 2); [[-3.35, -0.3, 1], [-1.85, -0.3, -1], [1.8, -0.5, 1], [3.3, -0.5, -1]].forEach(([x, z, s]) => chaise(O, L, x, z, 0xb98253, s * Math.PI / 2, 0x7a4d2c));
      const vi = O.groupe(O.pave(0.9, 1.9, 0.05, 0x7b4a32, 0, 0, -0.15, 0.02), ...[0, 0.6, 1.2, 1.86].map((y) => O.pave(0.9, 0.04, 0.32, 0x8d5a3c, 0, y, 0, 0.01))); for (let i = 0; i < 12; i++) { const c = [0x5a1f2a, 0x3f5d34, 0x5a1f2a, 0xc9a24a][i % 4], x = -0.33 + (i % 4) * 0.22, y = 0.04 + Math.floor(i / 4) * 0.6; vi.add(O.nom(O.groupe(O.cyl(0.05, 0.05, 0.27, c, x, y, 0, 0.25), O.cyl(0.017, 0.035, 0.12, c, x, y + 0.27, 0, 0.25), O.pave(0.07, 0.1, 0.104, 0xfaf0dc, x, y + 0.08, 0, 0.004)), 'la botella de vino|la bouteille de vin|bottle of wine')); } L.add(O.pose(vi, 2.7, 0, -2.42)); plante(O, L, -3.5, -2.1, 1.25, 0x2f6f8f);
      L.add(O.pave(0.9, 1.1, 0.04, 0x5f3826, -2.35, 1.45, -2.67, 0.02), O.nom(O.ecriteau(0.8, 1.0, ['MENÚ DEL DÍA', 'Gazpacho', 'Paella', 'Flan', '14 €'], '#2c2a2b', '#ffe9bf', -2.35, 2.0, -2.62), 'el menú del día|le menu du jour|set menu')); [-1.4, 1.4].forEach((x) => lampe(O, L, x, -0.6, 0xc8553d, 2.6)); fenetre(O, L, -4.17, 1.95, 0.7, 1.8, 1.5, Math.PI / 2, 0x7b4a32);
      L.objet = () => null;
      L.evts = [['Sale una paella de la cocina.', 'Une paella sort de la cuisine.', 'A paella comes out of the kitchen.'], ['En la mesa de al lado cantan «Cumpleaños feliz».', 'À la table d’à côté, on chante « Joyeux anniversaire ».', 'At the next table they’re singing “Happy Birthday”.']];
    },
    playa(O, L) {
      const { T } = L; L.fond(0xaee3f7, true); L.pnj = [0.15, -0.6]; L.surface = 0; L.passant = -2.7;
      const sable = O.toile(256, 256, (c) => { c.fillStyle = '#f3dba6'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 500; i++) { c.fillStyle = i % 2 ? 'rgba(190,145,80,.22)' : 'rgba(255,248,225,.5)'; c.fillRect((i * 73) % 256, (i * 151) % 256, 2, 2); } }); sable.wrapS = sable.wrapT = T.RepeatWrapping; sable.repeat.set(8, 6);
      const s = new T.Mesh(new T.PlaneGeometry(28, 12), new T.MeshStandardMaterial({ map: sable, roughness: 1 })); s.rotation.x = -Math.PI / 2; s.position.z = 2.2; s.receiveShadow = true; L.add(s);
      const mer = O.pave(30, 0.02, 16, 0x2f9fc0, 0, 0.015, -11.4, 0.005, 0.15), ecume = O.pave(30, 0.02, 0.28, 0xffffff, 0, 0.022, -3.45, 0.005), peu = O.pave(30, 0.02, 1.7, 0x7fd3dc, 0, 0.019, -4.3, 0.005, 0.15); [mer, ecume, peu].forEach((m) => { m.castShadow = false; }); L.add(O.nom(O.groupe(mer, peu), 'el mar|la mer|sea'), O.nom(ecume, 'la ola|la vague|wave')); L.vague = ecume;
      [[-4, 5.2, -13], [3.4, 5.8, -14], [0.5, 6.6, -15]].forEach(([x, y, z]) => { const n = O.groupe(...[[0, 0, 0.7], [0.75, -0.1, 0.5], [-0.72, -0.1, 0.48]].map(([a, b, r]) => O.boule(r, new T.MeshBasicMaterial({ color: 0xffffff }), a, b, 0, 1.1, 0.75, 0.5))); n.traverse((m) => { m.castShadow = false; }); O.pose(n, x, y, z); L.nuages.push(n); L.add(n); });
      const voile = O.groupe(O.pave(1.5, 0.24, 0.4, 0xd4483b, 0, 0, 0, 0.12), O.cyl(0.025, 0.025, 1.7, 0x7a4d2c, 0, 0.2, 0)), toile = O.maille(new T.ConeGeometry(0.62, 1.35, 3), 0xffffff); toile.scale.z = 0.08; toile.position.set(0.2, 1.05, 0.02); voile.add(toile); L.add(O.nom(O.pose(voile, -3.2, 0.02, -8), 'el velero|le voilier|sailing boat'));
      const parasol = (x, z, c) => { const g = O.groupe(O.cyl(0.025, 0.025, 2.1, 0xfaf0dc)); for (let i = 0; i < 8; i++) { const q = O.maille(new T.ConeGeometry(1.0, 0.42, 6, 1, true, i * Math.PI / 4, Math.PI / 4), O.mat(i % 2 ? 0xfffaf0 : c, 0.8, { side: 2 })); q.position.y = 2.05; g.add(q); } g.rotation.z = 0.1; L.add(O.nom(O.pose(g, x, 0, z), 'la sombrilla|le parasol|beach umbrella')); }; parasol(-2.6, -1.2, 0xd4483b); parasol(2.9, -1.5, 0x2f7f86);
      const chl = (x, z, c) => { const g = O.groupe(O.pave(0.62, 0.07, 1.2, c, 0, 0.27, 0.1, 0.03), O.pave(0.62, 0.07, 0.7, c, 0, 0, 0, 0.03)); g.children[1].rotation.x = -1.0; g.children[1].position.set(0, 0.52, -0.62); [[-0.26, -0.35], [0.26, -0.35], [-0.26, 0.6], [0.26, 0.6]].forEach(([a, b]) => g.add(O.cyl(0.02, 0.02, 0.28, 0xffffff, a, 0, b))); L.add(O.nom(O.pose(g, x, 0, z), 'la tumbona|la chaise longue|sun lounger')); }; chl(-2.6, -0.3, 0xfffaf0); chl(2.9, -0.6, 0xe9b44c);
      L.add(O.nom(O.groupe(O.pave(0.85, 0.018, 1.5, 0x5a9bb0, 2.2, 0, 1.1, 0.008), ...[-0.45, 0, 0.45].map((k) => O.pave(0.85, 0.02, 0.12, 0xfffaf0, 2.2, 0, 1.1 + k, 0.005))), 'la toalla|la serviette|towel'));
      const bal = O.nom(O.groupe(O.boule(0.21, 0xfffaf0, 0, 0.21, 0), ...[0, 1, 2].map((i) => { const t = O.maille(new T.SphereGeometry(0.213, 24, 16, i * 2.1, 0.95), [0xd4483b, 0x2f7f86, 0xe9b44c][i], 0.5); t.position.y = 0.21; return t; })), 'la pelota|le ballon|ball'); L.add(O.pose(bal, -1.75, 0, 0.9));
      L.add(O.nom(O.pose(O.groupe(O.tour([[0, 0], [0.09, 0], [0.12, 0.2], [0.11, 0.2], [0, 0.17]], 0xd4483b), O.boule(0.09, 0xf0cf8e, 0, 0.17, 0, 1, 0.6, 1)), 1.15, 0, -1.4), 'el cubo|le seau|bucket'), O.nom(O.pose(O.groupe(O.cyl(0.24, 0.3, 0.2, 0xe8c98c), O.cyl(0.13, 0.16, 0.2, 0xe8c98c, 0, 0.2, 0), O.cyl(0.006, 0.006, 0.2, 0x7a4d2c, 0, 0.4, 0), O.pave(0.11, 0.07, 0.006, 0xd4483b, 0.055, 0.52, 0, 0.002)), 1.55, 0, -1.75), 'el castillo de arena|le château de sable|sandcastle'));
      const palm = (x, z, e) => { const g = O.groupe(); for (let i = 0; i < 7; i++) g.add(O.cyl(0.07, 0.09, 0.42, i % 2 ? 0x9a6b42 : 0x8a5d38, Math.sin(i * 0.25) * 0.22, i * 0.38, 0)); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, f = O.boule(0.75, i % 2 ? 0x4f9a5c : 0x3f8a4c, 0.22 + Math.cos(a) * 0.62, 2.72, Math.sin(a) * 0.62, 1, 0.07, 0.24); f.rotation.set(0, -a, 0); f.rotateZ(-0.38); g.add(f); } g.add(O.boule(0.1, 0x6b4a2f, 0.3, 2.55, 0.12), O.boule(0.1, 0x6b4a2f, 0.12, 2.52, 0.14)); g.scale.setScalar(e); L.add(O.nom(O.pose(g, x, 0, z), 'la palmera|le palmier|palm tree')); }; palm(-3.9, -2.3, 1.15); palm(4.0, -2.6, 1.05);
      const ga = O.groupe(O.boule(0.09, 0xffffff, 0, 0, 0, 1.6, 0.8, 0.8), O.boule(0.055, 0xffffff, 0.15, 0.07, 0), O.boule(0.02, 0xf0a04b, 0.21, 0.065, 0, 1.8, 0.7, 0.7)); [-1, 1].forEach((k) => { const a = O.boule(0.17, 0xc3ccd3, 0, 0.05, k * 0.18, 0.4, 0.1, 1.1); a.rotation.x = -k * 0.3; ga.add(a); }); L.add(O.nom(O.pose(ga, 1.5, 2.45, -2.4), 'la gaviota|la mouette|seagull')); L.vole = ga;
      L.evts = [['Llega una ola grande.', 'Une grande vague arrive.', 'A big wave comes in.'], ['Pasa un vendedor de helados.', 'Un vendeur de glaces passe.', 'An ice-cream seller walks by.']];
    },
    gimnasio(O, L) {
      piece(O, L, { sol: O.planches('#d9b98c', '#cfae80', '#e2c59b', 4, 5), mur: 0xe9edf2, bas: 0x3a4a63, plinthe: 0xe9b44c }); L.pnj = [0.1, -0.7]; L.surface = 0;
      L.add(O.nom(O.groupe(O.pave(3.5, 1.4, 0.05, 0x33404f, 0, 1.12, -2.67, 0.02), O.pave(3.38, 1.28, 0.02, O.mat(0xcfe0ea, 0.1, { metalness: 0.35 }), 0, 1.18, -2.64, 0.01)), 'el espejo|le miroir|mirror'), O.pave(2.3, 0.4, 0.05, 0xd4483b, 0, 2.6, -2.66, 0.04), O.ecriteau(2.2, 0.3, ['GIMNASIO VITAL'], '#d4483b', '#ffffff', 0, 2.8, -2.62, 0, 'Trebuchet MS, sans-serif'));
      const halt = (l, r, c) => { const b = O.gelule(0.016, l, 0xb8c0c6, 0, 0, 0, 0.3), g = O.groupe(b); b.rotation.z = Math.PI / 2; [-1, 1].forEach((s) => { const d = O.cyl(r, r, 0.09, c, 0, 0, 0, 0.5); d.rotation.z = Math.PI / 2; d.position.set(s * l / 2, 0, 0); g.add(d); }); return g; };
      const ra = O.groupe(O.pave(1.9, 0.05, 0.36, 0x3a4a63, 0, 0.38, 0, 0.015), O.pave(1.9, 0.05, 0.36, 0x3a4a63, 0, 0.78, 0, 0.015), O.pave(0.06, 0.9, 0.36, 0x2a3142, -0.95, 0, 0, 0.015), O.pave(0.06, 0.9, 0.36, 0x2a3142, 0.95, 0, 0, 0.015)); for (let i = 0; i < 10; i++) { const h = halt(0.2, 0.055 + (i % 5) * 0.007, [0xd4483b, 0x2f7f86, 0xe9b44c, 0x7a5ba8, 0x3f7d4f][i % 5]); h.rotation.y = Math.PI / 2; ra.add(O.nom(O.pose(h, -0.72 + (i % 5) * 0.36, i < 5 ? 0.5 : 0.9, 0), 'la pesa, la mancuerna|l’haltère|dumbbell')); } L.add(O.pose(ra, 0.1, 0, -2.4));
      const ta = O.nom(O.groupe(O.pave(0.72, 0.16, 1.6, 0x33404f, 0, 0, 0, 0.04), O.pave(0.52, 0.02, 1.4, 0x15181d, 0, 0.155, 0.04, 0.005), O.pave(0.05, 1.15, 0.06, 0xb8c0c6, -0.33, 0.1, -0.68, 0.015), O.pave(0.05, 1.15, 0.06, 0xb8c0c6, 0.33, 0.1, -0.68, 0.015), O.pave(0.72, 0.3, 0.06, 0x2f3a48, 0, 1.2, -0.68, 0.02), O.pave(0.4, 0.18, 0.01, O.mat(0x7fe0c0, 0.4, { emissive: 0x4fd0a0, emissiveIntensity: 0.5 }), 0, 1.26, -0.645, 0.004)), 'la cinta de correr|le tapis de course|treadmill'); L.add(O.pose(ta, -2.9, 0, -1.3)); ta.rotation.y = 0.5;
      const roue = (z, r) => { const t = O.maille(new L.T.TorusGeometry(r, 0.035, 10, 30), 0x33404f, 0.4); t.position.set(0, 0.3, z); t.rotation.y = Math.PI / 2; return t; }, ve = O.nom(O.groupe(roue(0.42, 0.24), O.pave(0.5, 0.05, 0.12, 0x33404f, 0, 0, 0.42, 0.015), O.pave(0.42, 0.05, 0.12, 0x33404f, 0, 0, -0.4, 0.015), O.pave(0.09, 0.07, 0.9, 0xd4483b, 0, 0.32, 0, 0.03), O.cyl(0.03, 0.03, 0.6, 0xb8c0c6, 0, 0.3, -0.3), O.pave(0.2, 0.06, 0.28, 0x15181d, 0, 0.88, -0.32, 0.03), O.cyl(0.03, 0.03, 0.72, 0xb8c0c6, 0, 0.3, 0.32), O.pave(0.5, 0.04, 0.05, 0x15181d, 0, 1.0, 0.34, 0.015)), 'la bicicleta estática|le vélo d’appartement|exercise bike'); L.add(O.pose(ve, 2.9, 0, -1.4)); ve.rotation.y = -0.6;
      [[2.05, 1.2, 0x7a5ba8], [-2.5, 1.1, 0x2f7f86]].forEach(([x, z, c]) => L.add(O.nom(O.pave(0.7, 0.022, 1.7, c, x, 0, z, 0.008), 'la esterilla|le tapis de sol|exercise mat'))); L.add(O.nom(O.boule(0.32, 0xe9b44c, 1.75, 0.32, -1.55, 1, 0.96, 1, 0.4), 'la pelota|le ballon|ball'));
      const bn = O.nom(O.groupe(O.pave(0.4, 0.1, 1.15, 0x15181d, 0, 0.4, 0, 0.04), O.pave(0.3, 0.4, 0.06, 0x8b97a3, 0, 0, 0.42, 0.015), O.pave(0.3, 0.4, 0.06, 0x8b97a3, 0, 0, -0.42, 0.015)), 'el banco|le banc|bench'); L.add(O.pose(bn, -1.55, 0, -1.7)); L.add(O.nom(O.groupe(O.cyl(0.04, 0.04, 0.2, 0x5aa6cf, 3.55, 0, 0.3, 0.25), O.cyl(0.022, 0.03, 0.05, 0xffffff, 3.55, 0.2, 0.3)), 'la botella de agua|la bouteille d’eau|bottle of water'));
      horloge(O, L, 2.6, 2.7, -2.68); fenetre(O, L, -4.17, 1.95, 0.5, 2, 1.5, Math.PI / 2, 0x3a4a63); plante(O, L, 3.6, -2.2, 1.1, 0xe9b44c);
      L.objet = () => null; L.evts = [['Empieza la clase de zumba en la sala dos.', 'Le cours de zumba commence dans la salle deux.', 'The zumba class is starting in room two.'], ['Ponen la música más alta.', 'On monte le volume de la musique.', 'They turn the music up.']];
    },
    estacion(O, L) {
      const { T } = L; L.fond(0xcfe8f3, true); L.pnj = [0.15, -0.55]; L.surface = 0; L.passant = -1.75; L.bornes = [-3.9, 3.9, -1.75, 2.5];
      const sol = new T.Mesh(new T.PlaneGeometry(26, 9), new T.MeshStandardMaterial({ map: O.carreaux('#d9d6cf', '#cfcbc2', '#b9b4a9', 4, 9, 4), roughness: 0.6 })); sol.rotation.x = -Math.PI / 2; sol.position.z = 2.35; sol.receiveShadow = true; L.add(sol, O.pave(26, 0.015, 0.2, 0xe9b44c, 0, 0, -1.95, 0.005), O.pave(26, 0.02, 3, 0x6d675f, 0, -0.45, -3.7, 0.005), O.pave(26, 0.45, 0.06, 0xa9a49a, 0, -0.45, -2.16, 0.01));
      const tr = O.groupe(); for (let v = -1; v <= 1; v++) { const c = O.groupe(O.pave(5.5, 2.35, 1.5, 0xf4f6f8, 0, 0.02, 0, 0.16, 0.35), O.pave(5.52, 0.3, 1.52, 0x8e2f6b, 0, 0.5, 0, 0.05), O.pave(5.3, 0.3, 1.3, 0x3a424d, 0, -0.28, 0, 0.05)); for (let i = 0; i < 5; i++) if (i !== 2) c.add(O.nom(O.pave(0.72, 0.62, 0.04, 0x7fb9d6, -2.05 + i * 1.02, 1.2, 0.75, 0.05, 0.15), 'la ventanilla|la fenêtre (du train)|window')); c.add(O.nom(O.groupe(O.pave(0.86, 1.95, 0.05, 0xd9dfe4, 0, 0.06, 0.76, 0.05), O.pave(0.02, 1.85, 0.06, 0x8b97a3, 0, 0.1, 0.765, 0.004), O.pave(0.24, 0.5, 0.055, 0x7fb9d6, -0.2, 1.2, 0.765, 0.03), O.pave(0.24, 0.5, 0.055, 0x7fb9d6, 0.2, 1.2, 0.765, 0.03)), 'la puerta|la porte|door')); tr.add(O.pose(c, v * 5.6, 0, 0)); } L.add(O.nom(O.pose(tr, 0, 0.05, -3.2), 'el tren|le train|train')); L.train = tr;
      [-3.4, 3.4].forEach((x) => L.add(O.cyl(0.07, 0.09, 3.2, 0x4a6a5c, x, 0, -1.5), O.pave(0.9, 0.08, 0.1, 0x4a6a5c, x, 3.1, -1.5, 0.02))); L.add(O.pave(9, 0.09, 2.6, 0x5f8272, 0, 3.2, -1.1, 0.03));
      L.add(O.pave(2.5, 0.66, 0.1, 0x1c2836, -0.1, 2.06, -1.35, 0.03)); L.ecran = O.ecriteau(2.38, 0.55, ['AVE 03112  SEVILLA  10:30  VÍA 4', 'ALVIA 04087  BILBAO  10:45  VÍA 2'], '#1c2836', '#ffcf5a', -0.1, 2.39, -1.29, 0, 'Consolas, monospace'); L.add(O.nom(L.ecran, 'el panel de salidas|le panneau des départs|departure board')); L.texteEcran = ['AVE 03112  SEVILLA  +10 MIN', 'ALVIA 04087  BILBAO  10:45  VÍA 2']; horloge(O, L, 1.75, 2.42, -1.35);
      L.add(O.nom(O.groupe(O.cyl(0.03, 0.03, 2.1, 0x4a6a5c, -2.35, 0, -1.45), O.ecriteau(0.62, 0.4, ['Vía 4'], '#2f5f95', '#ffffff', -2.35, 2.15, -1.4, 0, 'Trebuchet MS, sans-serif')), 'la vía|la voie|platform, track'));
      const bn = O.nom(O.groupe(...[0, 1, 2].map((i) => O.pave(1.5, 0.04, 0.13, 0xb0713f, 0, 0.44, -0.15 + i * 0.15, 0.012)), O.pave(1.5, 0.14, 0.04, 0xb0713f, 0, 0.66, -0.25, 0.012), O.pave(0.06, 0.46, 0.42, 0x33404f, -0.6, 0, 0, 0.012), O.pave(0.06, 0.46, 0.42, 0x33404f, 0.6, 0, 0, 0.012)), 'el banco|le banc|bench'); L.add(O.pose(bn, 2.35, 0, -1.15));
      const ma = O.nom(O.groupe(O.pave(0.7, 1.55, 0.45, 0x8e2f6b, 0, 0, 0, 0.05), O.pave(0.46, 0.34, 0.02, O.mat(0x9fe0f0, 0.3, { emissive: 0x6fc8e0, emissiveIntensity: 0.4 }), 0, 1.02, 0.225, 0.01), O.pave(0.3, 0.05, 0.03, 0x232b35, 0, 0.55, 0.22, 0.01), O.pave(0.12, 0.18, 0.03, 0x232b35, 0.18, 0.72, 0.22, 0.01)), 'la máquina de billetes|le distributeur de billets|ticket machine'); L.add(O.pose(ma, -3.25, 0, -0.5)); ma.rotation.y = 0.55;
      const val = (x, z, c, e) => { const g = O.nom(O.groupe(O.pave(0.42, 0.62, 0.25, c, 0, 0.06, 0, 0.06), O.cyl(0.011, 0.011, 0.3, 0x7f8f96, -0.09, 0.66, -0.08), O.cyl(0.011, 0.011, 0.3, 0x7f8f96, 0.09, 0.66, -0.08), O.pave(0.22, 0.035, 0.035, 0x33404f, 0, 0.95, -0.08, 0.012)), 'la maleta|la valise|suitcase'); g.scale.setScalar(e); L.add(O.pose(g, x, 0, z)); }; val(1.45, -0.95, 0xe9b44c, 0.85); val(3.35, -0.6, 0x5a9bb0, 1);
      L.add(O.nom(O.groupe(O.cyl(0.17, 0.15, 0.6, 0x4a6a5c, 3.5, 0, 0.7), O.cyl(0.175, 0.175, 0.05, 0x33404f, 3.5, 0.6, 0.7)), 'la papelera|la poubelle|bin'));
      L.objet = () => null; L.evts = [['El tren de Sevilla lleva diez minutos de retraso.', 'Le train de Séville a dix minutes de retard.', 'The Seville train is running ten minutes late.'], ['Atención: el tren de Bilbao sale de la vía dos.', 'Attention : le train de Bilbao part de la voie deux.', 'Attention: the Bilbao train leaves from platform two.']];
    },
  };
  function dehors(O, L) {
    const { T } = L; L.fond(0xbfe6f5, true); const t = O.carreaux('#e4cfae', '#dcc4a0', '#cbb18b', 4, 9, 9), s = new T.Mesh(new T.PlaneGeometry(26, 20), new T.MeshStandardMaterial({ map: t, roughness: 0.95 })); s.rotation.x = -Math.PI / 2; s.position.z = 1; s.receiveShadow = true; L.add(s);
    [[-4, 5.2, -9], [3.4, 5.8, -10], [0, 6.6, -11]].forEach(([x, y, z], i) => { const n = O.groupe(...[[0, 0, 0.6], [0.65, -0.1, 0.45], [-0.62, -0.1, 0.42], [0.2, 0.3, 0.42]].map(([a, b, r]) => O.boule(r, new T.MeshBasicMaterial({ color: 0xffffff }), a, b, 0, 1.1, 0.75, 0.5))); n.traverse((m) => { m.castShadow = false; }); O.pose(n, x, y, z); L.nuages.push(n); L.add(O.nom(n, 'la nube|le nuage|cloud')); });
  }
  M.LIEUX3D = { ids: Object.keys(LIEUX) };

  // ---------------------------------------------------------------- monde
  M.mundo3d = async (boite, { lieu, pnj, id, anime = true, moi = 'm' }) => {
    let T; try { T = await charger(); } catch (e) { return null; }
    if (!boite.isConnected) return null;
    let rendu; try { rendu = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power' }); } catch (e) { return null; }
    // calme : réglage du système (caméra et décor immobiles) ; fige : personnages immobiles, au choix de l’utilisateur.
    const calme = matchMedia('(prefers-reduced-motion: reduce)').matches; let fige = !anime;
    rendu.shadowMap.enabled = true; rendu.shadowMap.type = T.PCFSoftShadowMap; rendu.toneMapping = T.ACESFilmicToneMapping; rendu.toneMappingExposure = 1.32;
    boite.appendChild(rendu.domElement);
    const O = outils(T); O.T = T; O.G = T.Group;
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, 0.1, 60);
    const L = { T, add: (...x) => scene.add(...x), pain: [], nuages: [], pnj: [0, -0.8], joueur: [-1.12, 1.45], cam: [0.42, 1.8, 4.0, 0, 1.3, -0.8], surface: 1,
      fond: (c, ext) => { scene.background = new T.Color(c); L.ext = ext; }, lumiere: (c, i, x, y, z) => { const l = new T.PointLight(c, i, 5, 1.6); l.position.set(x, y, z); scene.add(l); } };
    (LIEUX[lieu] || LIEUX.casa)(O, L);
    scene.add(new T.HemisphereLight(0xffffff, 0xe6cdb0, L.ext ? 1.9 : 1.75));
    const sol = new T.DirectionalLight(0xfff0d8, L.ext ? 2.5 : 1.75); sol.position.set(3.2, 5.4, 4.0); sol.target.position.set(0, 0.7, -0.6); sol.castShadow = true; sol.shadow.mapSize.set(1536, 1536); sol.shadow.radius = 5; sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.05; Object.assign(sol.shadow.camera, { left: -4.6, right: 4.6, top: 4, bottom: -3.6, near: 0.5, far: 16 }); scene.add(sol, sol.target);

    const A = personnage(T, O, portrait(pnj, id, lieu)); O.pose(A.g, L.pnj[0], L.surface > 0.9 ? 0.06 : 0, L.pnj[1]); A.g.scale.multiplyScalar(1.1); scene.add(A.g);
    const B = personnage(T, O, { femme: moi === 'f', peau: 0xe3ab80, cheveux: 0x3a241a, coiffure: moi === 'f' ? 'queue' : 'boucle', tenue: 'joueur' }, true); O.pose(B.g, L.joueur[0], L.assis ? -0.42 : 0, L.joueur[1]); B.g.rotation.y = Math.PI - 0.38; scene.add(B.g); if (L.assis) B.g.rotation.y = Math.PI - 0.25; let geste = null;


    // ------------------------------------------------------ déplacements
    // Le sol est découpé en cases ; tout objet posé au sol bloque les siennes.
    const bornes = L.bornes || [-3.85, 3.85, -2.4, 2.5], PAS = 0.16, NX = Math.ceil((bornes[1] - bornes[0]) / PAS) + 1, NZ = Math.ceil((bornes[3] - bornes[2]) / PAS) + 1, plein = new Uint8Array(NX * NZ);
    const cx = (i) => bornes[0] + (i % NX) * PAS, cz = (i) => bornes[2] + Math.floor(i / NX) * PAS;
    const caseDe = (x, z) => Math.max(0, Math.min(NX - 1, Math.round((x - bornes[0]) / PAS))) + NX * Math.max(0, Math.min(NZ - 1, Math.round((z - bornes[2]) / PAS)));
    const objets = [];
    function mesurer() {
      scene.updateMatrixWorld(true); const b = new T.Box3(), vus = new Map();
      scene.traverse((m) => {
        if (m.isMesh) {
          b.setFromObject(m); const l = b.max.x - b.min.x, p = b.max.z - b.min.z;
          if (b.min.y < 1.3 && b.max.y > 0.13 && !(l > 4.4 && p > 3)) for (let i = 0; i < plein.length; i++) { const x = cx(i), z = cz(i); if (x > b.min.x - 0.22 && x < b.max.x + 0.22 && z > b.min.z - 0.22 && z < b.max.z + 0.22) plein[i] = 1; }
        }
        if (m.userData.mot) {
          b.setFromObject(m); const c = b.getCenter(new T.Vector3()); if (c.y > 3.4 || Math.abs(c.x) > 4.6) return;
          const o = { mot: m.userData.mot, obj: m, x: c.x, y: c.y, z: b.max.z, haut: b.max.y, note: Math.abs(c.x) - c.z * 0.4 }, d = vus.get(o.mot.es); if (!d || o.note < d.note) vus.set(o.mot.es, o);
        }
      });
      objets.push(...vus.values());
    }
    mesurer();
    const inonder = (x, z, autre) => {
      const d = new Float32Array(plein.length).fill(1e9), p = new Int32Array(plein.length).fill(-1), clos = (i) => plein[i] || (autre && Math.hypot(cx(i) - autre.x, cz(i) - autre.z) < 0.46);
      let s = caseDe(x, z); if (clos(s)) { let m = 1e9; for (let i = 0; i < plein.length; i++) if (!clos(i)) { const e = Math.hypot(cx(i) - x, cz(i) - z); if (e < m) { m = e; s = i; } } }
      d[s] = 0; const ouverts = [s];
      while (ouverts.length) {
        let k = 0; for (let j = 1; j < ouverts.length; j++) if (d[ouverts[j]] < d[ouverts[k]]) k = j;
        const i = ouverts[k]; ouverts[k] = ouverts[ouverts.length - 1]; ouverts.pop(); const ix = i % NX, iz = Math.floor(i / NX);
        for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) {
          const X = ix + a, Z = iz + c, j = X + Z * NX; if ((!a && !c) || X < 0 || Z < 0 || X >= NX || Z >= NZ || clos(j) || (a && c && (clos(ix + a + iz * NX) || clos(ix + (iz + c) * NX)))) continue;
          const n = d[i] + (a && c ? 1.414 : 1) * PAS; if (n < d[j] - 1e-6) { if (d[j] > 1e8) ouverts.push(j); d[j] = n; p[j] = i; }
        }
      }
      return { d, p, clos };
    };
    const chemin = (x0, z0, x1, z1, autre, exact) => {
      const { d, p, clos } = inonder(x0, z0, autre); let but = -1, m = 1e9;
      for (let i = 0; i < d.length; i++) if (d[i] < 1e8) { const e = Math.hypot(cx(i) - x1, cz(i) - z1) + d[i] * 0.02; if (e < m) { m = e; but = i; } }
      if (but < 0) return []; const pts = []; for (let i = but; i >= 0; i = p[i]) pts.unshift([cx(i), cz(i)]);
      const libre = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.07); for (let i = 1; i < n; i++) if (clos(caseDe(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n))) return false; return true; };
      const r = []; let a = 0; while (a < pts.length - 1) { let b = pts.length - 1; while (b > a + 1 && !libre(pts[a], pts[b])) b--; r.push(pts[b]); a = b; }
      if (exact) r.push([x1, z1]); return r;
    };
    const acteur = (X, repos) => ({ g: X.g, P: X.P, repos, route: [], fin: null, regard: null, m: 0, pas: 0, allure: 1.3, dir: null });
    const a1 = acteur(A, 0), b1 = acteur(B, B.g.rotation.y), chez = { x: L.pnj[0], z: L.pnj[1] };
    const aller = (a, x, z, o = {}) => {
      const autre = a === a1 ? B.g.position : A.g.position; a.route = chemin(a.g.position.x, a.g.position.z, x, z, L.assis && mode === 'conv' ? null : autre, o.exact); a.regard = o.regard || null; a.fin = o.fin || null; a.allure = o.allure || 1.3;
      if (fige && a.route.length) { const f = a.route.pop(); a.g.position.x = f[0]; a.g.position.z = f[1]; a.route = []; }
      if (!a.route.length) { const f = a.fin; a.fin = null; if (f) f(); }
    };
    const avancer = (a, dt, f) => {
      const g = a.g.position; let bouge = false, vise = a.regard ? Math.atan2(a.regard.x - g.x, a.regard.z - g.z) : a.repos;
      if (a.dir) {
        const s = 1.9 * dt, x = g.x + a.dir[0] * s, z = g.z + a.dir[1] * s, ok = (X, Z) => X > bornes[0] && X < bornes[1] && Z > bornes[2] && Z < bornes[3] && (!plein[caseDe(X, Z)] || plein[caseDe(g.x, g.z)]) && (Math.hypot(X - A.g.position.x, Z - A.g.position.z) > 0.42 || Math.hypot(g.x - A.g.position.x, g.z - A.g.position.z) < 0.42);
        if (ok(x, z)) { g.x = x; g.z = z; } else if (ok(x, g.z)) g.x = x; else if (ok(g.x, z)) g.z = z; bouge = true; vise = a.repos = Math.atan2(a.dir[0], a.dir[1]); a.regard = null; a.pas += s * 5;
      } else if (a.route.length) {
        const [x, z] = a.route[0], dx = x - g.x, dz = z - g.z, d = Math.hypot(dx, dz), s = a.allure * dt; bouge = true; if (d > 0.01) vise = Math.atan2(dx, dz); a.pas += s * 5;
        if (d <= s + 0.005) { g.x = x; g.z = z; a.route.shift(); if (!a.route.length) { const q = a.fin; a.fin = null; if (q) q(); } } else { g.x += dx / d * s; g.z += dz / d * s; }
      }
      let e = (vise - a.g.rotation.y) % (Math.PI * 2); if (e > Math.PI) e -= Math.PI * 2; if (e < -Math.PI) e += Math.PI * 2; a.g.rotation.y += e * (fige ? 1 : Math.min(1, f * 0.9));
      a.m += ((bouge ? 1 : 0) - a.m) * f; if (a.m < 0.002) a.m = 0;
      a.P.j.forEach((j, i) => { const u = a.pas + i * Math.PI; j.h.rotation.x = Math.sin(u) * 0.55 * a.m; j.k.rotation.x = Math.max(0, -Math.cos(u)) * 0.85 * a.m; }); a.P.tronc.position.y = 0.72 + Math.abs(Math.cos(a.pas)) * 0.022 * a.m;
    };
    // Petites tâches : une nouvelle tâche annule les suites de la précédente.
    let mode = 'conv', tache = 0, enBalade = false, prochain = 5, attentes = []; const dans = (s, f) => { const k = tache; attentes.push({ s, f: () => { if (k === tache) f(); } }); };
    const rentrer = (fin) => { aller(a1, chez.x, chez.z, { exact: true, fin: () => { enBalade = false; prochain = 6 + Math.random() * 5; if (fin) fin(); } }); };
    const zone = (() => { const { d } = inonder(chez.x, chez.z), r = []; for (let i = 0; i < d.length; i++) { const e = Math.hypot(cx(i) - chez.x, cz(i) - chez.z); if (d[i] < 2.6 && e > 0.6 && e < 2 && cz(i) <= chez.z + 0.12) r.push([cx(i), cz(i)]); } return r; })();
    const voisin = (x, z) => objets.filter((o) => o.z < z + 0.1).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0] || { x, z: z - 1 };
    const balade = (fin) => {
      if (!zone.length || fige) { if (fin) fin(); return false; }
      tache++; enBalade = !fin; const [x, z] = zone[Math.floor(Math.random() * zone.length)];
      aller(a1, x, z, { regard: voisin(x, z), allure: 1.15, fin: () => { geste = { n: 'ordena', t: 0 }; dans(1.7, () => rentrer(fin)); } }); return true;
    };
    // Repères dorés au-dessus des objets à découvrir.
    const reperes = objets.map((o) => { const m = new T.Mesh(new T.SphereGeometry(0.062, 16, 12), new T.MeshBasicMaterial({ color: 0xffc83d, depthTest: false, transparent: true })), h = new T.Mesh(new T.SphereGeometry(0.17, 8, 6), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); m.add(h); m.position.set(o.mot.es === 'la ola' ? 1.3 : o.x, Math.min(o.haut + 0.16, 2.6), o.z); m.userData.mot = o.mot; m.userData.y = m.position.y; m.visible = false; m.renderOrder = 5; o.repere = m; scene.add(m); return m; });
    const anneau = new T.Mesh(new T.RingGeometry(0.13, 0.19, 32), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })); anneau.rotation.x = -Math.PI / 2; anneau.position.y = 0.03; scene.add(anneau);
    const passant = L.passant != null ? personnage(T, O, portrait({ nom: 'Lola' + id, emoji: hash(id) % 2 ? '👩' : '👨' }, id + 'p', 'calle')) : null, p1 = passant && acteur(passant, 0); if (passant) { O.pose(passant.g, -7, 0, L.passant); passant.P.bouche.visible = false; scene.add(passant.g); }

    // --------------------------------------------------- cadrage et boucle
    let larg = 0, haut = 0; const cible = new T.Vector3(L.cam[3], L.cam[4], L.cam[5]), base = new T.Vector3(L.cam[0], L.cam[1], L.cam[2]);
    const cadrer = () => {
      larg = boite.clientWidth; haut = boite.clientHeight; if (!larg || !haut) return;
      rendu.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75)); rendu.setSize(larg, haut, false); cam.aspect = larg / haut;
      cam.fov = cam.aspect > 1.5 ? 40 : cam.aspect > 1 ? 42 : 48;
      // En grand, les cartes couvrent la gauche et le bas : on décale le personnage vers le haut et la droite.
      const m = boite.dataset.marges ? JSON.parse(boite.dataset.marges) : [0, 0]; cam.setViewOffset(larg, haut, -larg * m[0], haut * m[1], larg, haut); cam.updateProjectionMatrix();
      xPoste = L.joueur[0] + (L.assis ? 0 : Math.max(0, 1.5 - cam.aspect) * 0.75); if (!L.assis && mode === 'conv' && !b1.route.length && temps > 0.2) B.g.position.x = xPoste;
    };
    const camP = base.clone(), camC = cible.clone(), tmp = new T.Vector3(); let temps = 0, xPoste = L.joueur[0];
    const obs = new ResizeObserver(cadrer); obs.observe(boite); cadrer();
    let vivant = true, tParle = 0, tMoi = 0, libre = true, clin = 1.5, t0 = performance.now(), souris = [0, 0], objet = null, evt = 0;
    const lisser = (o, k, v, f) => { o[k] += (v - o[k]) * f; };
    const bouger = (e) => { const r = boite.getBoundingClientRect(); souris = [(e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5]; };
    boite.addEventListener('pointermove', bouger);
    const GESTES = { hola: 2.1, si: 1.3, no: 1.4, da: 2.0, piensa: 1.9, ordena: 1.7, muestra: 2.6 };
    function image(t) {
      if (!vivant) return; if (!boite.isConnected) { w.fermer(); return; }
      requestAnimationFrame(image); if (document.hidden) { t0 = t; return; }
      const dt = Math.min(0.05, Math.max(0, (t - t0) / 1000)); t0 = t; temps += dt; const f = 1 - Math.exp(-dt * 9), P = A.P;
      tParle = Math.max(0, tParle - dt); tMoi = Math.max(0, tMoi - dt); if (geste) { geste.t += dt; if (geste.t > GESTES[geste.n]) geste = null; }
      attentes = attentes.filter((a) => { a.s -= dt; if (a.s > 0) return true; a.f(); return false; });
      if (mode === 'conv' && libre && !enBalade && !geste && !tParle && !a1.route.length && temps > 3) { prochain -= dt; if (prochain < 0) balade(); }
      if (mode === 'explo') a1.repos = a1.route.length ? a1.repos : Math.atan2(B.g.position.x - A.g.position.x, B.g.position.z - A.g.position.z);
      avancer(a1, dt, f); avancer(b1, dt, f);
      if (passant && !fige) { const g = passant.g.position; if (!p1.dir2) { p1.dir2 = 1; p1.pause = 4; } if (p1.pause > 0) p1.pause -= dt; else { g.x += p1.dir2 * dt * 0.85; p1.pas += dt * 4.3; p1.m = 1; passant.g.rotation.y = p1.dir2 * Math.PI / 2; p1.P.j.forEach((j, i) => { const u = p1.pas + i * Math.PI; j.h.rotation.x = Math.sin(u) * 0.5; j.k.rotation.x = Math.max(0, -Math.cos(u)) * 0.8; }); p1.P.d.e.rotation.x = Math.sin(p1.pas) * 0.5; p1.P.g.e.rotation.x = -Math.sin(p1.pas) * 0.5; if (Math.abs(g.x) > 7.2) { g.x = 7.1 * p1.dir2; p1.dir2 *= -1; p1.pause = 6; } } }
      const n = geste && geste.n, q = geste ? geste.t : 0, k = geste ? Math.sin(Math.min(1, q / GESTES[n]) * Math.PI) : 0, ente = Math.min(1, k * 2.2);
      // Bras au repos (mains sur le comptoir ou le long du corps), puis gestes
      const pose = L.surface > 0.5 ? [0.42, -0.95] : [0.06, -0.3]; const bal = fige ? 0 : Math.sin(temps * 1.6) * 0.02;
      let dx = -pose[0], dz = 0.12 + bal, dc = pose[1], gx = -pose[0], gz = -0.12 - bal, gc = pose[1], tx = 0, ty = 0, tz = 0;
      if (tParle > 0 && !n && !fige) { dx -= 0.22 + Math.sin(temps * 3.1) * 0.16; dc -= 0.3 + Math.sin(temps * 4.2) * 0.2; gx -= Math.max(0, Math.sin(temps * 1.9)) * 0.18; tz = Math.sin(temps * 2.1) * 0.035; tx = Math.sin(temps * 3.7) * 0.025; }
      if (a1.m > 0.25 && (!n || n === 'ordena')) { const u = Math.sin(a1.pas) * 0.5 * a1.m; dx = -0.1 + u; gx = -0.1 - u; dc = gc = -0.35; dz = 0.12; gz = -0.12; }
      if (n === 'ordena' && a1.m < 0.25) { dx = (-1.75 + Math.sin(q * 5) * 0.22) * ente; gx = (-1.6 - Math.sin(q * 5) * 0.22) * ente; dc = gc = -0.5; tx = -0.12 * ente; }
      if (n === 'muestra') { dx = -1.5 * ente; dz = 0.3 * ente + 0.12; dc = -0.12; }
      if (n === 'hola') { dx = -0.3 * ente; dz = 2.45 * ente + 0.12; dc = -0.35 * ente; P.d.c.rotation.z = Math.sin(q * 11) * 0.38 * ente; tz = -0.07 * ente; } else lisser(P.d.c.rotation, 'z', 0, f);
      if (n === 'si') tx = Math.sin(q * 10.5) * 0.17 * k; if (n === 'no') ty = Math.sin(q * 11) * 0.26 * k;
      if (n === 'da') { dx = -1.15 * ente - 0.3; dc = -0.35; gx = -0.95 * ente - 0.3; gc = -0.45; tx = 0.12 * ente; }
      if (n === 'piensa') { dx = -1.05 * ente - 0.2; dz = -0.42 * ente; dc = -2.0 * ente - 0.3; tz = 0.15 * ente; ty = 0.14 * ente; tx = -0.06 * ente; }
      const F = Math.min(1, f * 1.4); lisser(P.d.e.rotation, 'x', dx, F); lisser(P.d.e.rotation, 'z', dz, F); lisser(P.d.c.rotation, 'x', dc, F); lisser(P.g.e.rotation, 'x', gx, F); lisser(P.g.e.rotation, 'z', gz, F); lisser(P.g.c.rotation, 'x', gc, F);
      lisser(P.tete.rotation, 'x', tx + (calme ? 0 : souris[1] * 0.08), F); lisser(P.tete.rotation, 'y', ty + 0.06 + (calme ? 0 : souris[0] * 0.18), F); lisser(P.tete.rotation, 'z', tz, F);
      if (!fige) { P.tronc.scale.y = 1 + Math.sin(temps * 1.9) * 0.006; P.tronc.rotation.y = Math.sin(temps * 0.7) * 0.03; }
      // Yeux, sourcils, bouche
      clin -= dt; const ferme = clin < 0.13 ? Math.abs(clin - 0.065) / 0.065 : 1; if (clin < 0) clin = 2 + (Math.sin(temps * 7) + 1) * 1.8; P.yeux.forEach((y) => { y.scale.y = fige ? 1 : Math.max(0.08, ferme); });
      const leve = n === 'piensa' ? 0.02 : tParle > 0 ? Math.max(0, Math.sin(temps * 2.3)) * 0.01 : 0; P.sourcils.forEach((b) => lisser(b.position, 'y', 0.262 + leve, F));
      const parle = tParle > 0; P.bouche.visible = parle; P.sourire.visible = !parle; if (parle) { const o = fige ? 0.6 : 0.28 + Math.abs(Math.sin(temps * 9.3) * Math.sin(temps * 5.1 + 1)) * 0.9; P.bouche.scale.set(1.08 - o * 0.25, o, 1); }
      // Joueur
      const m = tMoi > 0 && !fige; lisser(B.P.tete.rotation, 'x', m ? Math.sin(temps * 5) * 0.06 : 0, F); lisser(B.P.tete.rotation, 'y', 0.05, F); const ub = Math.sin(b1.pas) * 0.5 * b1.m; lisser(B.P.d.e.rotation, 'x', m ? -0.75 - Math.sin(temps * 3.6) * 0.2 : -0.05 + ub, F); lisser(B.P.d.c.rotation, 'x', m ? -0.9 : -0.18, F); lisser(B.P.g.e.rotation, 'x', -0.05 - ub, F); lisser(B.P.g.c.rotation, 'x', -0.18, F); B.P.d.e.rotation.z = 0.12; B.P.g.e.rotation.z = -0.12;
      if (objet) { objet.t += dt; const u = Math.min(1, objet.t / 0.55), s = 1 + 2.7 * Math.pow(u - 1, 3) + 1.7 * Math.pow(u - 1, 2); objet.g.scale.setScalar(Math.max(0.001, s)); }
      L.pain.forEach((b, i) => { if (b.userData.v != null) { b.userData.v = Math.min(1, b.userData.v + dt * 1.6); b.scale.setScalar(Math.max(0.001, Math.min(1, b.userData.v * 1.8 - i * 0.1))); } });
      if (L.vague && !calme) { L.vague.position.z = -3.45 + Math.sin(temps * 0.8) * 0.22; } if (L.vole && !calme) { L.vole.position.x = 1.5 + Math.sin(temps * 0.5) * 1.6; L.vole.position.y = 2.45 + Math.sin(temps * 1.3) * 0.08; L.vole.rotation.y = Math.cos(temps * 0.5) > 0 ? 0 : Math.PI; }
      if (L.train) L.train.position.x = calme ? 0 : 15 * Math.pow(Math.max(0, 1 - temps / 5), 3);
      reperes.forEach((r, i) => { if (r.visible && !calme) r.position.y = r.userData.y + Math.sin(temps * 2.6 + i) * 0.035; r.scale.setScalar(r.userData.vif > 0 ? 1.5 + Math.sin(temps * 9) * 0.5 : 1); if (r.userData.vif > 0) { r.userData.vif -= dt; if (r.userData.vif <= 0 && !r.userData.explo) r.visible = false; } });
      if (anneau.material.opacity > 0) { anneau.material.opacity = Math.max(0, anneau.material.opacity - dt * 1.1); anneau.scale.setScalar(1.6 - anneau.material.opacity * 0.6); }
      if (!calme) L.nuages.forEach((g, i) => { g.position.x += dt * (0.05 + i * 0.02); if (g.position.x > 9) g.position.x = -9; });
      // Caméra : petit travelling d'arrivée, puis légère parallaxe
      const arr = calme ? 0 : Math.pow(Math.max(0, 1 - temps / 1.6), 3), sec = tSec > 0 && !calme ? (tSec -= dt, Math.sin(temps * 38) * 0.012) : 0;
      const cz1 = mode === 'explo', px = B.g.position.x, pz = B.g.position.z, vc = calme ? 1 : 1 - Math.exp(-dt * 3.2);
      camP.lerp(cz1 ? tmp.set(px * (L.assis ? 0.3 : 0.65) + 0.25, L.assis ? 1.95 : 2.4, L.assis ? pz + 3 : Math.max(pz + 4, 4.1)) : base, vc);
      // En promenade, la caméra se tourne vers l’objet que le personnage montre.
      if (foyer && (foyer.t -= dt) <= 0) foyer = null; if (foyer && cz1) { camP.x += (foyer.o.x * 0.55 - camP.x) * vc; camC.lerp(tmp.set(foyer.o.x, Math.min(foyer.o.haut, 2) * 0.5 + 0.6, foyer.o.z), vc); } else camC.lerp(cz1 ? tmp.set(px * 0.85, 1.2, L.assis ? pz - 1.2 : -0.6) : cible, vc);
      cam.position.set(camP.x + (calme ? 0 : souris[0] * 0.28) + arr * 0.8, camP.y - (calme ? 0 : souris[1] * 0.12) + arr * 0.5 + sec, camP.z + arr * 2.2); cam.lookAt(camC); rendu.render(scene, cam);
    }
    let tSec = 0, foyer = null;

    // ------------------------------------------------- toucher un objet
    const rayon = new T.Raycaster(), pt = new T.Vector2(); let bas = null;
    const viser = (e) => { const r = boite.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); rayon.setFromCamera(pt, cam); };
    const trouver = (e) => { viser(e); const l = boite.clientWidth / 2, h = boite.clientHeight / 2; let pres = null, dm = 22;
      reperes.forEach((m) => { if (!m.visible) return; const v = tmp.copy(m.position).project(cam), d = Math.hypot((v.x - pt.x) * l, (v.y - pt.y) * h); if (v.z < 1 && d < dm) { dm = d; pres = m; } }); if (pres) return pres; const x = rayon.intersectObjects(scene.children.filter((c) => c.visible && c !== anneau), true)[0]; let o = x && x.object; while (o && !o.userData.mot && o !== A.g) o = o.parent; return o; };
    const surEcran = (x, y, z) => { const v = tmp.set(x, y, z).project(cam); return [(v.x + 1) / 2 * boite.clientWidth, (1 - v.y) / 2 * boite.clientHeight]; };
    const versObjet = (o, fin) => aller(b1, o.x, o.z + 0.25, { regard: { x: o.x, z: o.z - 0.05 }, allure: 2.1, fin });
    rendu.domElement.addEventListener('pointerdown', (e) => { bas = [e.clientX, e.clientY]; });
    rendu.domElement.addEventListener('click', (e) => {
      if (bas && Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) > 8) return; const o = trouver(e), r = boite.getBoundingClientRect();
      if (mode !== 'explo') { if (o && o.userData.mot && w.surMot) w.surMot(o.userData.mot, e.clientX - r.left, e.clientY - r.top); return; }
      if (o === A.g) { aller(b1, chez.x - 0.5, chez.z + 1.2, { regard: { x: A.g.position.x, z: A.g.position.z }, allure: 2.1, fin: () => { if (w.surPnj) w.surPnj(); } }); return; }
      if (o) { const c = objets.find((x) => x.mot.es === o.userData.mot.es); if (!c) return; if (w.surTouche) w.surTouche(c.mot); foyer = null; versObjet(c, () => { if (w.surMot && mode === 'explo') w.surMot(c.mot, ...surEcran(c.x, Math.min(c.haut, 2.4), c.z)); }); return; }
      const d = rayon.ray.direction, q = rayon.ray.origin; if (d.y > -0.02) return; const k = -q.y / d.y, x = q.x + d.x * k, z = q.z + d.z * k; anneau.position.set(x, 0.03, z); anneau.material.opacity = 1; aller(b1, x, z, { allure: 2.1, fin: () => { b1.repos = b1.g.rotation.y; } });
    });

    const w = {
      surMot: null, scene, cam, rendu, L,
      parler: (s) => { tParle = s; if (enBalade) { tache++; if (geste && geste.n === 'ordena') geste = null; rentrer(); } }, taire: () => { tParle = 0; }, jeSuis: (s) => { tMoi = s; },
      geste: (n) => { geste = { n, t: 0 }; }, libre: (v) => { libre = v; }, animer: (v) => { fige = !v; if (fige) [a1, b1].forEach((a) => { if (a.route.length) { const z = a.route.pop(), q = a.fin; a.g.position.x = z[0]; a.g.position.z = z[1]; a.route = []; a.fin = null; if (q) q(); } }); },
      objets, position: () => ({ pnj: [A.g.position.x, A.g.position.z], joueur: [B.g.position.x, B.g.position.z], mode, marche: a1.m, enBalade }),
      // Exploration : le joueur se promène (toucher le sol ou un objet, flèches du clavier).
      explorer: (oui) => {
        if ((mode === 'explo') === oui) return; mode = oui ? 'explo' : 'conv'; tache++; geste = null; b1.dir = null;
        reperes.forEach((r) => { r.visible = r.userData.explo = oui; });
        if (oui) { if (L.assis) B.g.position.set(0.1, 0, 1.75); b1.repos = Math.PI; rentrer(); } else {
          a1.repos = 0; rentrer(); const pl = () => { b1.repos = Math.PI - (L.assis ? 0.25 : 0.38); if (L.assis) B.g.position.set(L.joueur[0], -0.42, L.joueur[1]); };
          if (L.assis) { b1.route = []; pl(); } else aller(b1, xPoste, L.joueur[1], { exact: true, allure: 2.4, fin: pl }); }
      },
      direction: (d) => { if (mode !== 'explo') return; if (d) { b1.route = []; b1.fin = null; } else if (b1.dir) b1.repos = b1.g.rotation.y; b1.dir = d; },
      vu: (es, oui = false) => { const o = objets.find((x) => x.mot.es === es); if (o) o.repere.visible = o.repere.userData.explo = oui; },
      // Le personnage va montrer un objet du décor ; faux si le mot n'est pas dans la pièce.
      montrer: (es) => {
        const nu = (x) => x.toLowerCase().replace(/^(el|la|los|las|un|una) /, '').trim(), c = nu(es), o = objets.find((x) => x.mot.es.split(',').some((y) => nu(y) === c)); if (!o) return false;
        o.repere.visible = true; o.repere.userData.vif = 4; foyer = { o, t: 5 }; tache++; enBalade = true; const dx = A.g.position.x - o.x, dz = A.g.position.z - o.z, n = Math.hypot(dx, dz) || 1, r = Math.min(n, 0.9);
        aller(a1, o.x + dx / n * r, o.z + dz / n * r, { regard: { x: o.x, z: o.z }, allure: 1.6, fin: () => { geste = { n: 'muestra', t: 0 }; dans(2.6, () => rentrer()); } }); return true;
      },
      donner: () => { if (objet || !L.objet || mode === 'explo') return; balade(() => {
        if (objet) return; const g = L.objet(); if (!g) { w.geste('da'); return; } O.pose(g, 0.22, L.surface + 0.004, 0.16); if (lieu === 'mercado') g.position.set(-0.04, L.surface, 0.16); scene.add(g); objet = { g, t: 0 }; g.scale.setScalar(0.001); w.geste('da'); }); },
      evenement: () => { const l = L.evts || []; if (!l.length) return null; const e = l[evt++ % l.length]; if (L.ecran && L.texteEcran) L.ecran.ecrire(L.texteEcran); L.pain.forEach((b) => { b.userData.v = 0; }); if (lieu === 'avion') tSec = 1.8; return { es: e[0], fr: e[1], en: e[2] }; },
      recadrer: cadrer,
      fermer: () => { if (!vivant) return; vivant = false; obs.disconnect(); boite.removeEventListener('pointermove', bouger); O.vider(scene); rendu.dispose(); rendu.forceContextLoss(); rendu.domElement.remove(); },
    };
    // Le joueur entre dans la pièce.
    if (!L.assis && !fige) { B.g.position.set(xPoste + 0.5, 0, 2.5); B.g.rotation.y = Math.PI; aller(b1, xPoste, L.joueur[1], { exact: true, allure: 1.2 }); }
    requestAnimationFrame(image);
    return w;
  };
})();
