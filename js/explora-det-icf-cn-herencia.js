// Lecciones muy detalladas del mundo «icf-cn-herencia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Herencia y Evolución», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
// Trae cuatro modelos de simulación propios: `herencia-flores`, `herencia-ligada`, `herencia-divide` y `herencia-poblacion`.
{
  const { el, aro, via } = OGX;
  const R = x => Math.round(x * 100) / 100;
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));
  const pie = (v, K, y) => (v.t ? K.t(170, y, v.t, 's ta') : '');

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Cromosoma sencillo (bastón) o ya copiado (dos bastones cruzados, en X).
  const baston = (K, x, y, h, cls) => K.r(x - 3, y - h / 2, 6, h, cls, 3);
  const doble = (K, x, y, h, cls) => K.l(x - 4, y - h / 2, x + 4, y + h / 2, `${cls} gr`) + K.l(x + 4, y - h / 2, x - 4, y + h / 2, `${cls} gr`);
  // Cromosomas dentro de una célula redonda: n bastones o n equis, en una fila centrada.
  const nucleoCon = (K, x, y, r, n, dup, par) => {
    let h = K.c(x, y, r, 'fc') + aro(x, y, r, r, 'lm');
    const paso = Math.min(9, (r * 1.5) / Math.max(1, n)), alto = Math.min(16, r * 0.8);
    for (let i = 0; i < n; i++) {
      const cx = x + (i - (n - 1) / 2) * paso, tono = par ? (i % 2 ? 'v' : 'a') : 'a';
      h += dup ? doble(K, cx, y, alto, `l${tono === 'v' ? 'g' : 'a'}`) : baston(K, cx, y, alto, `f${tono === 'v' ? 'G' : 'A'}`);
    }
    return h;
  };
  // Flor de cinco pétalos con su tallo.
  const flor = (K, x, y, cls, s = 1) => K.l(x, y + 8 * s, x, y + 34 * s, 'lo gr') + el(x + 7 * s, y + 24 * s, 7 * s, 3 * s, 'fo')
    + [0, 72, 144, 216, 288].map(g => { const [px, py] = K.at(x, y, 9 * s, g + 90); return K.c(px, py, 7 * s, cls) + aro(px, py, 7 * s, 7 * s, 'lm'); }).join('') + K.c(x, y, 4.5 * s, 'fG');
  // Tomate con su cáliz.
  const tomate = (K, x, y, r, cls) => K.c(x, y, r, cls) + aro(x, y, r, r, 'lm') + K.p([[x - r * 0.45, y - r * 0.85], [x, y - r * 0.55], [x + r * 0.45, y - r * 0.85], [x, y - r * 1.2]], 'fo');
  // Saltamontes de perfil.
  const salta = (K, x, y, cls, s = 1) => el(x, y, 9 * s, 3.6 * s, cls) + aro(x, y, 9 * s, 3.6 * s, 'lm') + K.c(x + 9 * s, y - 1.5 * s, 2.8 * s, cls) + aro(x + 9 * s, y - 1.5 * s, 2.8 * s, 2.8 * s, 'lm')
    + K.pl([[x - 3 * s, y], [x - 8 * s, y - 8 * s], [x - 12 * s, y + 5 * s]], 'lm') + K.l(x + 3 * s, y + 3 * s, x + 5 * s, y + 7 * s, 'lm');
  // Ave pequeña que caza.
  const ave = (K, x, y) => el(x, y, 13, 8, 'fv') + K.c(x + 12, y - 7, 6, 'fv') + K.p([[x + 17, y - 8], [x + 26, y - 5], [x + 17, y - 3]], 'fG') + K.c(x + 13.5, y - 8.5, 1.3, 'fk')
    + K.p([[x - 11, y - 3], [x - 24, y - 9], [x - 22, y + 3]], 'fv') + K.l(x - 2, y + 8, x - 2, y + 15, 'lm') + K.l(x + 4, y + 8, x + 4, y + 15, 'lm');
  // Caracol: concha en espiral y cuerpo.
  const caracol = (K, x, y, r, cls) => el(x + r * 0.5, y + r * 0.9, r * 1.5, r * 0.36, 'fc') + aro(x + r * 0.5, y + r * 0.9, r * 1.5, r * 0.36, 'lm') + K.l(x + r * 1.7, y + r * 0.7, x + r * 2.1, y - r * 0.1, 'lm')
    + K.c(x, y, r, cls) + aro(x, y, r, r, 'lm') + aro(x, y, r * 0.55, r * 0.55, 'lm') + K.c(x, y, r * 0.16, 'fk');
  // Liebre sentada.
  const liebre = (K, x, y, cls) => el(x, y, 15, 10, cls) + aro(x, y, 15, 10, 'lm') + K.c(x + 14, y - 9, 7, cls) + aro(x + 14, y - 9, 7, 7, 'lm') + el(x + 11, y - 22, 2.6, 8, cls) + aro(x + 11, y - 22, 2.6, 8, 'lm')
    + el(x + 17, y - 22, 2.6, 8, cls) + aro(x + 17, y - 22, 2.6, 8, 'lm') + K.c(x - 15, y + 2, 3.5, 'fc') + K.c(x + 16, y - 10, 1.2, 'fk');
  // Pez, con patas si hace falta, y anfibio.
  const pez = (K, x, y, patas) => el(x, y, 20, 7, 'fa') + aro(x, y, 20, 7, 'lm') + K.p([[x - 19, y], [x - 30, y - 7], [x - 30, y + 7]], 'fa') + K.c(x + 13, y - 2, 1.3, 'fk')
    + (patas ? K.pl([[x + 8, y + 6], [x + 10, y + 12], [x + 15, y + 12]], 'la gr') + K.pl([[x - 8, y + 6], [x - 6, y + 12], [x - 1, y + 12]], 'la gr') : K.p([[x + 4, y + 6], [x + 10, y + 12], [x, y + 11]], 'fa'));
  const anfibio = (K, x, y) => el(x, y, 18, 6, 'fo') + aro(x, y, 18, 6, 'lm') + K.c(x + 18, y - 2, 6, 'fo') + aro(x + 18, y - 2, 6, 6, 'lm') + K.c(x + 20, y - 4, 1.3, 'fk') + K.pl([[x - 17, y], [x - 30, y + 3]], 'lo gr')
    + [[-10, 1], [8, 1], [-10, -1], [8, -1]].map(([dx, s]) => K.pl([[x + dx, y + 4 * s], [x + dx + 3, y + 11 * s], [x + dx + 8, y + 11 * s]], 'lo gr')).join('');
  // Lo que se cree frente a lo que pasa: cuatro situaciones dibujadas, que aparecen de una en una (v.k).
  const casos = lista => (v, K) => lista.map(([cree, pasa, dib], i) => {
    const x0 = 6 + (i % 2) * 166, y0 = 6 + Math.floor(i / 2) * 108, cx = x0 + 81;
    return K.f((v.k || 0) - i, K.r(x0, y0, 162, 102, 'fn', 10) + K.t(cx, y0 + 19, cree, 's tf') + K.l(cx - cree.length * 3.1, y0 + 15, cx + cree.length * 3.1, y0 + 15, 'lf') + dib(K, cx, y0 + 52) + K.t(cx, y0 + 92, pasa, 's to'));
  }).join('') + (v.e ? K.t(170, 234, v.e, 's ta') : '');
  // Fila de casillas con letras (una tira de ADN).
  const tira = (K, letras, y, x0 = 26, w = 24, marca = []) => [...letras].map((c, i) => K.r(x0 + i * w, y, w - 3, 26, marca.includes(i) ? 'ff' : 'fc', 5) + K.t(x0 + i * w + (w - 3) / 2, y + 18, c, marca.includes(i) ? 'tf' : '')).join('');
  // Puntos en rejilla: los primeros n1 de una clase y el resto de otra.
  const puntos = (K, x0, y0, n1, n2, c1, c2, cols = 10, d = 13) => Array.from({ length: n1 + n2 }, (_, i) => K.c(x0 + (i % cols) * d, y0 + Math.floor(i / cols) * d, 4.6, i < n1 ? c1 : c2)).join('');

  // ------------------------------------------------------------------------------------------------- simulaciones propias
  // Entre un momento y otro la escena pasa por valores intermedios: los mandos se leen redondeados.
  const ent = v => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typeof x === 'number' ? Math.round(x) : x]));
  // Dominancia incompleta: flores RR rojas, RB rosadas y BB blancas.
  const GF = ['RR', 'RB', 'BB'], CF = { RR: 'fF', RB: 'ff', BB: 'fc' }, NF = { RR: 'roja', RB: 'rosada', BB: 'blanca' };
  SIM.modelos['herencia-flores'] = {
    alto: 176, v: { a: 0, b: 2 },
    mandos: { a: { min: 0, max: 2, paso: 1, et: 'Planta 1', rot: v => `${GF[v.a]} · ${NF[GF[v.a]]}` }, b: { min: 0, max: 2, paso: 1, et: 'Planta 2', rot: v => `${GF[v.b]} · ${NF[GF[v.b]]}` } },
    calc(v0) {
      const v = ent(v0), hijos = [...GF[v.a]].flatMap(x => [...GF[v.b]].map(y => (x === 'B' && y === 'R' ? 'RB' : x + y)));
      const n = g => hijos.filter(h => h === g).length, roja = n('RR'), rosada = n('RB'), blanca = n('BB');
      return { hijos, roja, rosada, blanca, colores: [roja, rosada, blanca].filter(Boolean).length };
    },
    dib(v0, K, c) {
      const v = ent(v0), x0 = 62, y0 = 40, w = 64, hh = 62, A = [...GF[v.a]], B = [...GF[v.b]];
      let h = K.t(x0 - 34, y0 + hh + 5, 'P1', 's tm') + K.t(x0 + w, 12, 'P2', 's tm');
      B.forEach((g, j) => { h += K.t(x0 + (j + 0.5) * w, y0 - 8, g, 'b'); });
      A.forEach((g, i) => { h += K.t(x0 - 14, y0 + (i + 0.5) * hh + 6, g, 'b'); });
      c.hijos.forEach((g, k) => { const i = Math.floor(k / 2), j = k % 2, cx = x0 + (j + 0.5) * w, cy = y0 + i * hh; h += K.r(x0 + j * w + 2, cy + 2, w - 4, hh - 4, 'fn', 8) + flor(K, cx - 12, cy + 20, CF[g], 0.8) + K.t(cx + 14, cy + 36, g, ''); });
      [['RR', c.roja], ['RB', c.rosada], ['BB', c.blanca]].forEach(([g, q], i) => { const y = 40 + i * 46; h += K.c(226, y, 9, CF[g]) + aro(226, y, 9, 9, 'lm') + K.t(242, y + 5, `${NF[g]}: ${q} de 4`, 's', 'start'); });
      return h;
    },
    lee: (v, c) => `$\\text{${GF[v.a]}} \\times \\text{${GF[v.b]}}$ · rojas $\\tfrac{${c.roja}}{4}$ · rosadas $\\tfrac{${c.rosada}}{4}$ · blancas $\\tfrac{${c.blanca}}{4}$`,
    dice: (v, c) => (c.colores === 3 ? 'Salen los tres colores: 1 roja, 2 rosadas y 1 blanca de cada 4.' : c.colores === 1 ? `Todas las hijas salen iguales: ${NF[c.hijos[0]]}s.`
      : `Salen dos colores: la mitad ${NF[c.hijos[0]]}s y la mitad ${NF[c.hijos[3]]}s.`),
  };

  // Herencia ligada al X: la madre tiene dos X y el padre un X y un Y. D ve bien; d, daltonismo.
  const MA = ['DD', 'Dd', 'dd'], PA = ['D', 'd'], NM = ['ve bien', 'portadora', 'daltónica'], NP = ['ve bien', 'daltónico'];
  const equis = (K, x, y, a) => K.t(x, y, 'X', 'b') + K.c(x + 11, y - 12, 7, a === 'd' ? 'ff' : 'fo') + K.t(x + 11, y - 8, a, 's');
  const ye = (K, x, y) => K.t(x, y, 'Y', 'b tm');
  SIM.modelos['herencia-ligada'] = {
    alto: 196, v: { m: 1, p: 0 },
    mandos: { m: { min: 0, max: 2, paso: 1, et: 'Madre', rot: v => NM[v.m] }, p: { min: 0, max: 1, paso: 1, et: 'Padre', rot: v => NP[v.p] } },
    calc(v0) {
      const v = ent(v0), hijas = [...MA[v.m]].map(x => (x + PA[v.p] === 'dD' ? 'Dd' : x + PA[v.p])), hijos = [...MA[v.m]];
      return { hijas, hijos, hijasDal: hijas.filter(g => g === 'dd').length, hijasPort: hijas.filter(g => g === 'Dd').length, hijosDal: hijos.filter(g => g === 'd').length };
    },
    dib(v0, K, c) {
      const v = ent(v0);
      let h = K.t(96, 14, 'madre', 's tm') + equis(K, 80, 44, MA[v.m][0]) + equis(K, 112, 44, MA[v.m][1]) + K.t(244, 14, 'padre', 's tm') + equis(K, 228, 44, PA[v.p]) + ye(K, 260, 44);
      h += K.l(20, 62, 320, 62, 'lm d') + K.t(88, 80, 'hijas', 's tm') + K.t(252, 80, 'hijos', 's tm');
      c.hijas.forEach((g, i) => { const x = 50 + i * 76, mal = g === 'dd', por = g === 'Dd'; h += K.r(x - 34, 88, 68, 86, mal ? 'ff' : por ? 'fg' : 'fc', 9) + equis(K, x - 14, 128, g[0]) + equis(K, x + 12, 128, g[1]) + K.t(x, 162, mal ? 'daltónica' : por ? 'portadora' : 've bien', 's'); });
      c.hijos.forEach((g, i) => { const x = 214 + i * 76, mal = g === 'd'; h += K.r(x - 34, 88, 68, 86, mal ? 'ff' : 'fc', 9) + equis(K, x - 14, 128, g) + ye(K, x + 14, 128) + K.t(x, 162, mal ? 'daltónico' : 've bien', 's'); });
      return h;
    },
    lee: (v, c) => `hijas daltónicas $\\tfrac{${c.hijasDal}}{2}$ · hijas portadoras $\\tfrac{${c.hijasPort}}{2}$ · hijos daltónicos $\\tfrac{${c.hijosDal}}{2}$`,
    dice: (v, c) => (c.hijasDal ? `Hay hijas daltónicas: recibieron una d de la madre y otra del padre.` : c.hijosDal === 2 ? 'Todos los hijos varones salen daltónicos: la madre solo tiene X con d.'
      : c.hijosDal === 1 ? 'La mitad de los hijos varones sale daltónica: depende de cuál X les dé la madre.' : c.hijasPort ? 'Nadie es daltónico, pero las hijas quedan portadoras por el X del padre.' : 'Nadie recibe una d: ni hijas ni hijos son daltónicos.'),
  };

  // Mitosis y meiosis lado a lado: cuántas células hay y cuántos cromosomas lleva cada una en cada etapa.
  const ETAPA = ['inicio', 'copia del ADN', '1.ª división', 'final'];
  SIM.modelos['herencia-divide'] = {
    alto: 172, v: { n: 4, e: 0 },
    mandos: { n: { min: 2, max: 8, paso: 2, et: 'Cromosomas de la célula inicial' }, e: { min: 0, max: 3, paso: 1, et: 'Etapa', rot: v => ETAPA[v.e] } },
    calc(v0) {
      const v = ent(v0);
      return { mit: { cel: v.e < 2 ? 1 : 2, crom: v.n, dup: v.e === 1 }, mei: { cel: v.e < 2 ? 1 : v.e === 2 ? 2 : 4, crom: v.e < 2 ? v.n : v.n / 2, dup: v.e === 1 || v.e === 2 } };
    },
    dib(v, K, c) {
      const lado = (cx, nombre, q) => {
        const r = q.cel === 1 ? 34 : q.cel === 2 ? 26 : 17, sep = q.cel === 2 ? 60 : 39;
        let h = K.t(cx, 16, nombre, 's tm');
        for (let i = 0; i < q.cel; i++) h += nucleoCon(K, cx + (i - (q.cel - 1) / 2) * sep, 76, r, q.crom, q.dup, true);
        return h + K.t(cx, 136, `${q.cel} ${q.cel === 1 ? 'célula' : 'células'}`, 's') + K.t(cx, 156, `${q.crom} cromosomas${q.cel > 1 ? ' c/u' : ''}${q.dup ? ', dobles' : ''}`, 's ta');
      };
      return lado(86, 'mitosis', c.mit) + K.l(170, 8, 170, 164, 'lm d') + lado(254, 'meiosis', c.mei);
    },
    lee: (v, c) => `mitosis: $${c.mit.cel}$ de $${c.mit.crom}$ · meiosis: $${c.mei.cel}$ de $${c.mei.crom}$`,
    dice: (v, c) => (v.e === 0 ? `Las dos empiezan igual: una célula con ${v.n} cromosomas.` : v.e === 1 ? 'Las dos copian su ADN: cada cromosoma queda doble, en forma de X.'
      : v.e === 2 ? `La mitosis ya terminó: 2 células de ${v.n}. La meiosis separó los pares: 2 de ${v.n / 2}.` : `Mitosis: 2 células de ${v.n}. Meiosis: 4 gametos de ${v.n / 2}, la mitad.`),
  };

  // Una población de 20 saltamontes, 4 pardos y 16 verdes, que cambia por generaciones según el pasto y las aves.
  const SITIO = Array.from({ length: 20 }, (_, i) => [34 + (i % 5) * 42 + ((i * 7) % 3) * 5, 28 + Math.floor(i / 5) * 28 + ((i * 5) % 4) * 3]);
  SIM.modelos['herencia-poblacion'] = {
    alto: 160, v: { f: 0, d: 0, g: 0 },
    mandos: { f: { min: 0, max: 1, paso: 1, et: 'Pasto', rot: v => (v.f ? 'seco, pardo' : 'verde') }, d: { min: 0, max: 1, paso: 1, et: 'Aves que cazan', rot: v => (v.d ? 'hay' : 'no hay') }, g: { min: 0, max: 6, paso: 1, et: 'Generaciones' } },
    calc(v0) {
      const v = ent(v0);
      let p = 0.2;
      for (let i = 0; i < v.g; i++) if (v.d) p = v.f ? 2 * p / (2 * p + 1 - p) : p / (p + 2 * (1 - p));
      const par = Math.round(20 * p);
      return { par, ver: 20 - par, pct: Math.round(par * 5) };
    },
    dib(v0, K, c) {
      const v = ent(v0);
      let h = K.r(10, 10, 226, 122, v.f ? 'fg' : 'fo', 12);
      SITIO.forEach(([x, y], i) => { h += salta(K, x, y, (i * 7) % 20 < c.par ? 'fg' : 'fo', 0.85); });
      if (v.d) h += ave(K, 196, 26);
      return h + K.t(124, 150, `generación ${v.g} · pasto ${v.f ? 'seco' : 'verde'}`, 's tm') + VV.num(290, 50, c.par, '', 'tg') + K.t(290, 68, 'pardos', 's tm') + VV.num(290, 108, c.ver, '', 'to') + K.t(290, 126, 'verdes', 's tm');
    },
    lee: (v, c) => `pardos $\\tfrac{${c.par}}{20} = ${c.pct}\\,\\%$ · verdes $\\tfrac{${c.ver}}{20} = ${100 - c.pct}\\,\\%$`,
    dice: (v, c) => (!v.d ? 'Sin aves ningún color tiene ventaja: la proporción se queda como estaba.' : !v.g ? 'Hay aves, pero todavía no ha pasado ninguna generación.'
      : v.f ? `En pasto seco el pardo se esconde mejor: ya son ${c.par} de 20.` : `En pasto verde el pardo se ve más: quedan ${c.par} de 20.`),
  };

  // ------------------------------------------------------------------------------------------------- escenas, lección 1
  // De la persona al gen: cinco pasos de acercamiento.
  const zoom = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.c(34, 46, 9, 'fa') + K.r(22, 58, 24, 34, 'fa', 9) + K.t(34, 116, 'tú', 's'));
    h += K.f(k - 1, K.ar(54, 66, 76, 66, 'lm') + K.c(104, 66, 24, 'fc') + aro(104, 66, 24, 24, 'lm') + K.c(104, 66, 9, 'fv') + K.t(104, 116, 'célula', 's'));
    h += K.f(k - 2, K.ar(132, 66, 150, 66, 'lm') + K.c(176, 66, 22, 'fv') + via('M164 62 C170 50 176 78 182 64 C186 56 190 70 188 74', 'xl la') + K.t(176, 116, 'núcleo', 's'));
    h += K.f(k - 3, K.ar(202, 66, 220, 66, 'lm') + doble(K, 244, 66, 40, 'la') + K.t(244, 116, 'cromosoma', 's'));
    h += K.f(k - 4, K.ar(262, 66, 278, 66, 'lm') + K.l(294, 44, 294, 88, 'lm') + K.l(318, 44, 318, 88, 'lm') + [48, 56, 64, 72, 80].map((y, i) => K.l(294, y, 318, y, i === 1 || i === 2 ? 'lf gr' : 'lm')).join('') + K.t(306, 116, 'gen', 's tf'));
    return h + pie(v, K, 150);
  };
  // La receta del pigmento: C funciona, c está dañada. Tres plantas de tomate.
  const tarjetas = (K, x, y, g) => [...g].map((a, i) => K.r(x - 24 + i * 26, y, 22, 26, a === 'C' ? 'fo' : 'fc', 5) + K.t(x - 13 + i * 26, y + 18, a, a === 'C' ? '' : 'tm')).join('');
  const receta = (v, K) => [['CC', 60], ['Cc', 170], ['cc', 280]].map(([g, x], i) => K.f((v.k || 0) - i, tomate(K, x, 50, 24, g === 'cc' ? 'fG' : 'fF') + tarjetas(K, x, 86, g) + K.t(x, 132, g === 'cc' ? 'amarillo' : 'rojo', 's'))).join('') + pie(v, K, 158);
  const unaMata = (v, K) => { const g = ['CC', 'Cc', 'cc'][Math.round(v.n)]; return tomate(K, 110, 60, 34, g === 'cc' ? 'fG' : 'fF') + tarjetas(K, 230, 34, g) + K.t(230, 82, `genotipo: ${g}`, 's') + K.t(230, 102, `recetas buenas: ${2 - Math.round(v.n)}`, 's tm') + K.t(110, 122, g === 'cc' ? 'amarillo' : 'rojo', 'ta'); };
  // Tres pares de cromosomas con sus alelos: homocigotos y heterocigoto.
  const pares = (v, K) => [['CC', 60, 'a', 'homocigoto', 'dominante'], ['cc', 280, 'b', 'homocigoto', 'recesivo'], ['Cc', 170, 'c', 'heterocigoto', 'un alelo de cada uno']].map(([g, x, f, n1, n2]) => K.f(v[f],
    [...g].map((a, i) => { const cx = x - 12 + i * 24; return baston(K, cx, 60, 62, 'fc') + aro(cx, 60, 3, 31, 'lm') + K.r(cx - 5, 50, 10, 14, a === 'C' ? 'fF' : 'fG', 3) + K.t(cx, 108, a, 'b'); }).join('') + K.t(x, 130, n1, 's') + K.t(x, 146, n2, 's tm'))).join('') + pie(v, K, 172);
  // El cuadro de Punnett que se arma paso a paso: maíz morado (P) o amarillo (pp).
  const arma = (g1, g2) => (v, K) => {
    const k = v.k || 0, x0 = 122, y0 = 58, w = 62, hh = 46, orden = (a, b) => (a < b ? a + b : b + a);
    let h = K.f(k, K.t(170, 20, `${g1} × ${g2}`, 'b'));
    h += K.f(k - 1, [...g1].map((a, j) => K.c(x0 + (j + 0.5) * w, y0 - 16, 11, 'fa') + K.t(x0 + (j + 0.5) * w, y0 - 11, a, '')).join(''));
    h += K.f(k - 2, [...g2].map((a, i) => K.c(x0 - 18, y0 + (i + 0.5) * hh, 11, 'fg') + K.t(x0 - 18, y0 + (i + 0.5) * hh + 5, a, '')).join(''));
    [...g2].forEach((b, i) => [...g1].forEach((a, j) => { const g = orden(a, b), mor = g.includes('P'); h += K.r(x0 + j * w + 2, y0 + i * hh + 2, w - 4, hh - 4, k >= 4 ? (mor ? 'fv' : 'fG') : 'fn', 8) + K.f(k - 3, K.t(x0 + (j + 0.5) * w, y0 + (i + 0.5) * hh + 6, g, 'b')); }));
    return h + pie(v, K, 174);
  };
  // Dos plantas, roja y blanca, y su hija rosada.
  const rosadas = (v, K) => K.f(v.k, flor(K, 90, 36, 'fF', 1.2) + K.t(90, 96, 'RR · roja', 's') + flor(K, 250, 36, 'fc', 1.2) + K.t(250, 96, 'BB · blanca', 's') + K.t(170, 50, '×', 'b tm'))
    + K.f((v.k || 0) - 1, K.ar(110, 104, 150, 124, 'lm') + K.ar(230, 104, 190, 124, 'lm') + flor(K, 170, 136, 'ff', 1.2) + K.t(170, 196, 'RB · rosada', 's tf')) + pie(v, K, 216);
  // Glóbulos rojos con sus marcas: grupos A, B, AB y O.
  const globulo = (K, x, y, a, b) => {
    let h = K.c(x, y, 26, 'fF') + aro(x, y, 26, 26, 'lm') + el(x, y, 12, 9, 'ff');
    [30, 150, 270].forEach(g => { const [px, py] = K.at(x, y, 31, g); if (a) h += K.p([[px, py - 6], [px - 5, py + 4], [px + 5, py + 4]], 'fA'); });
    [90, 210, 330].forEach(g => { const [px, py] = K.at(x, y, 31, g); if (b) h += K.r(px - 4.5, py - 4.5, 9, 9, 'fG', 2); });
    return h;
  };
  const sangre = (v, K) => [['grupo A', 1, 0], ['grupo B', 0, 1], ['grupo AB', 1, 1], ['grupo O', 0, 0]].map(([n, a, b], i) => K.f((v.k || 0) - i, globulo(K, 46 + i * 83, 58, a, b) + K.t(46 + i * 83, 118, n, 's'))).join('')
    + K.p([[30, 138], [25, 148], [35, 148]], 'fA') + K.t(42, 148, 'marca A', 's tm', 'start') + K.r(196, 139, 9, 9, 'fG', 2) + K.t(212, 148, 'marca B', 's tm', 'start') + pie(v, K, 174);
  // Los cromosomas sexuales: la madre da X; el padre, X o Y.
  const sexo = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.r(46, 10, 96, 46, 'fa', 10) + K.t(94, 28, 'madre', 's') + K.t(94, 48, 'X X', 'b') + K.r(198, 10, 96, 46, 'fg', 10) + K.t(246, 28, 'padre', 's') + K.t(246, 48, 'X Y', 'b'));
    h += K.f(k - 1, K.ar(78, 58, 68, 82, 'lm') + K.ar(110, 58, 120, 82, 'lm') + K.c(64, 98, 14, 'fa') + K.t(64, 104, 'X', '') + K.c(124, 98, 14, 'fa') + K.t(124, 104, 'X', '') + K.t(94, 128, 'óvulos', 's tm'));
    h += K.f(k - 2, K.ar(230, 58, 220, 82, 'lm') + K.ar(262, 58, 272, 82, 'lm') + K.c(216, 98, 14, 'fg') + K.t(216, 104, 'X', '') + K.c(276, 98, 14, 'fg') + K.t(276, 104, 'Y', '') + K.t(246, 128, 'espermatozoides', 's tm'));
    h += K.f(k - 3, K.r(60, 142, 100, 40, 'fc', 10) + K.t(110, 160, 'X + X', '') + K.t(110, 176, 'niña', 's ta'));
    h += K.f(k - 4, K.r(180, 142, 100, 40, 'fc', 10) + K.t(230, 160, 'X + Y', '') + K.t(230, 176, 'niño', 's tg'));
    return h + pie(v, K, 202);
  };
  // El gen de ver colores va en el X: portadora, daltónico y daltónica.
  const ligada = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, equis(K, 40, 38, 'D') + K.t(66, 34, 'X: lleva el gen de ver colores', 's', 'start')) + K.f(k - 1, ye(K, 40, 70) + K.t(66, 66, 'Y: no tiene ese gen', 's tm', 'start'));
    h += K.f(k - 2, K.r(14, 88, 100, 84, 'fg', 10) + equis(K, 46, 128, 'D') + equis(K, 76, 128, 'd') + K.t(64, 150, 'mujer', 's tm') + K.t(64, 166, 'portadora', 's'));
    h += K.f(k - 3, K.r(120, 88, 100, 84, 'ff', 10) + equis(K, 152, 128, 'd') + ye(K, 186, 128) + K.t(170, 150, 'hombre', 's tm') + K.t(170, 166, 'daltónico', 's'));
    h += K.f(k - 4, K.r(226, 88, 100, 84, 'ff', 10) + equis(K, 258, 128, 'd') + equis(K, 288, 128, 'd') + K.t(276, 150, 'mujer', 's tm') + K.t(276, 166, 'daltónica', 's'));
    return h + pie(v, K, 190);
  };
  const gente = (K, x, y, n, raro) => Array.from({ length: n }, (_, i) => K.c(x - (n - 1) * 7 + i * 14, y, 5.5, i === raro ? 'fF' : 'fc')).join('');
  const errores1 = casos([
    ['dominante = más común', 'puede ser muy raro', (K, x, y) => gente(K, x, y, 9, 4) + K.t(x, y + 22, 'seis dedos: 1 entre miles', 's tm')],
    ['el hijo sale igual', 'Aa × Aa puede dar aa', (K, x, y) => tomate(K, x - 46, y, 11, 'fF') + tomate(K, x - 18, y, 11, 'fF') + K.ar(x, y, x + 22, y, 'lm') + tomate(K, x + 42, y, 11, 'fG')],
    ['de 4 hijos, 1 exacto', 'es probabilidad, no cuota', (K, x, y) => [0, 1, 2, 3].map(i => tomate(K, x - 39 + i * 26, y, 10, 'fF')).join('')],
    ['papá da el X al hijo', 'al hijo le da el Y', (K, x, y) => K.t(x - 40, y + 6, 'X Y', 'b') + K.ar(x - 14, y, x + 14, y, 'lg') + K.c(x + 34, y, 15, 'fg') + K.t(x + 34, y + 6, 'Y', 'b')],
  ]);

  // ================================================================================================== 1 · genes y cruces
  xpDetalla('icf-cn-herencia-1', {
    antes: [
      ['Desde cero: del ADN al gen',
        xpMira('dibujo', 'Te pareces a tus padres porque heredaste sus **instrucciones**. Vamos a buscarlas, de lo grande a lo pequeño.', { dib: zoom, v: { k: 1, t: '' }, alto: 162 }, [
          ['En «Célula y Organismos» viste que el ADN guarda las instrucciones del cuerpo.', { k: 2 }],
          ['Casi todas tus células tienen un núcleo, y ahí adentro está el ADN.', { k: 3 }],
          ['El ADN es larguísimo: va enrollado en paquetes llamados cromosomas.', { k: 4 }],
          ['Un gen es un trozo de ese ADN con la instrucción para un rasgo.', { k: 5 }],
          ['Tienes 46 cromosomas: 23 vinieron de tu madre y 23 de tu padre.', { t: '46 = 23 + 23' }],
          ['Por eso de cada gen tienes dos copias: una de cada progenitor.', { t: 'dos copias de cada gen' }],
        ], 'Célula, núcleo, cromosoma, gen: de cada gen tienes dos copias, una de la madre y otra del padre.'),
        xpHaz('fichas', 'Ordena del más **grande** al más **pequeño**.', { slots: fila('el más grande', 'en medio', 'el más pequeño'), fichas: ['gen', 'núcleo', 'cromosoma', 'tejido'], meta: ['núcleo', 'cromosoma', 'gen'], alto: 96, pista: 'El gen es un trozo de ADN, y el ADN va enrollado dentro de algo que está en el núcleo.' }, 'El núcleo guarda los cromosomas y cada cromosoma lleva muchos genes.')],
    ],
    luego: {
      'Desde cero: qué se hereda': [['Dominante y recesivo: cuál se nota',
        xpMira('dibujo', 'Un mismo gen puede venir en **versiones** distintas, los alelos. ¿Cuál de las dos se nota?', { dib: receta, v: { k: 0, t: '' }, alto: 170 }, [
          ['Imagina que el gen del color del tomate es una receta para fabricar pigmento rojo.', { k: 1 }],
          ['El alelo C es la receta que funciona. El alelo c está dañado: no fabrica nada.', { t: 'C: funciona · c: no funciona' }],
          ['Con una sola receta buena alcanza: la mata Cc también da tomates rojos.', { k: 2, t: '' }],
          ['Solo la mata cc, sin ninguna receta buena, da tomates amarillos.', { k: 3 }],
          ['Dominante es el alelo que se nota con una sola copia. Recesivo, el que necesita dos.', { t: 'dominante: basta una copia' }],
          ['Dominante no significa más común: un alelo dominante puede ser muy raro.', { t: 'dominante no es «el más frecuente»' }],
        ], 'Dominante: se nota con una copia. Recesivo: solo se nota con dos. Dominante no es «más común».'),
        xpHaz('dibujo', 'Cambia cuántos alelos **c** tiene la mata hasta que el tomate salga **amarillo**.', { dib: unaMata, v: { n: 0 }, metas: { n: 2 }, alto: 190,
          manijas: [{ k: 'n', min: 0, max: 2, paso: 1, et: 'alelos c, la receta dañada', rot: v => ['CC', 'Cc', 'cc'][Math.round(v.n)] }], pista: 'Mientras quede una receta buena, el pigmento rojo se sigue fabricando.' }, 'El rasgo recesivo solo aparece cuando los dos alelos son recesivos: cc.')]],
      'Dos alelos': [['Homocigoto y heterocigoto',
        xpMira('dibujo', 'Dos palabras largas que solo dicen si los dos alelos son **iguales** o **distintos**.', { dib: pares, v: { a: 0, b: 0, c: 0, t: '' }, alto: 184 }, [
          ['Cada cromosoma del par lleva su copia del gen: son los dos alelos.', { a: 1 }],
          ['Si los dos alelos son iguales, el individuo es homocigoto. Homo significa igual.', { t: 'CC: dos iguales' }],
          ['También es homocigoto el que tiene dos recesivos: cc.', { b: 1, t: '' }],
          ['Si los alelos son distintos, es heterocigoto. Hetero significa diferente.', { c: 1 }],
          ['El heterocigoto muestra el rasgo dominante, pero guarda escondido el recesivo.', { t: 'Cc: se ve rojo y guarda una c' }],
          ['Las letras son el genotipo. Lo que se ve, como el color, es el fenotipo.', { t: 'genotipo: letras · fenotipo: aspecto' }],
        ], 'Homocigoto: dos alelos iguales (CC o cc). Heterocigoto: dos distintos (Cc).'),
        xpHaz('casillas', 'Un gen tiene los alelos **G** y **g**. Pon el genotipo que corresponde a cada nombre.', { filas: [{ tex: 'Homocigoto dominante', r: 'GG' }, { tex: 'Heterocigoto', r: 'Gg' }, { tex: 'Homocigoto recesivo', r: 'gg' }], fichas: ['Gg', 'gg', 'GG', 'G', 'g'], pista: 'Homo es «igual» y hetero es «diferente». La mayúscula es el alelo dominante.' }, 'GG y gg son homocigotos; Gg es heterocigoto.')]],
      'Lo que se espera': [['Ni dominante ni recesivo: mezcla y codominancia',
        xpMira('dibujo', 'No siempre un alelo tapa al otro. A veces el heterocigoto sale con un aspecto **intermedio**.', { dib: rosadas, v: { k: 0, t: '' }, alto: 226 }, [
          ['En la flor boca de dragón, una planta roja se cruza con una blanca.', { k: 1 }],
          ['La roja es RR y la blanca es BB: cada una solo puede dar un tipo de alelo.', { t: 'RR × BB' }],
          ['Todas las hijas son RB y salen rosadas: un color a medio camino.', { k: 2, t: '' }],
          ['Se llama dominancia incompleta: ningún alelo domina y el heterocigoto queda intermedio.', { t: 'dominancia incompleta' }],
          ['Aquí cada genotipo tiene su propio aspecto: el rosado delata al heterocigoto.', { t: 'RR roja · RB rosada · BB blanca' }],
        ], 'Dominancia incompleta: el heterocigoto muestra un rasgo intermedio, como la flor rosada.'),
        simHaz('herencia-flores', 'Cruza dos plantas para que entre las hijas salgan flores de los **tres colores**.', { v: { a: 0, b: 2 }, hasta: c => c.colores === 3, sol: { a: 1, b: 1 },
          predice: { q: 'Si cruzas dos plantas rosadas, RB × RB, las hijas…', ops: ['salen de tres colores', 'salen todas rosadas', 'salen rojas y blancas'], bien: 0, porque: 'Cada rosada puede dar R o B: se esperan 1 roja, 2 rosadas y 1 blanca.' } },
          'Dos rosadas dan 1 roja, 2 rosadas y 1 blanca: proporción 1 : 2 : 1.'),
        xpMira('dibujo', 'Otro caso: los dos alelos se muestran **completos a la vez**. Pasa con los grupos de sangre.', { dib: sangre, v: { k: 0, t: '' }, alto: 186 }, [
          ['Los glóbulos rojos de la sangre pueden llevar marcas en su superficie.', { k: 1 }],
          ['El alelo A pone la marca A. El alelo B pone la marca B.', { k: 2 }],
          ['Quien hereda A de un progenitor y B del otro tiene las dos marcas: grupo AB.', { k: 3 }],
          ['Eso es codominancia: los dos alelos se muestran completos, sin mezclarse.', { t: 'codominancia: se ven los dos' }],
          ['El alelo O no pone ninguna marca y es recesivo: solo se nota en quien es OO.', { k: 4, t: '' }],
          ['Por eso AO es grupo A, BO es grupo B y solo OO es grupo O.', { t: 'AO → A · BO → B · OO → O' }],
        ], 'Codominancia: se expresan los dos alelos a la vez, como en el grupo de sangre AB.'),
        xpHaz('casillas', 'Pon el **grupo de sangre** de una persona con cada pareja de alelos.', { filas: [{ tex: 'Alelos A y B', r: 'AB' }, { tex: 'Alelos B y O', r: 'B' }, { tex: 'Alelos O y O', r: 'O' }], fichas: ['B', 'O', 'AB', 'A', 'BO'], pista: 'A y B se muestran siempre. O es recesivo: solo se nota cuando no hay nada más.' }, 'A con B da AB; B con O da B; solo O con O da O.')],
      ['Cromosomas sexuales: XX y XY',
        xpMira('dibujo', 'Un par de cromosomas es especial: decide si nace una **niña** o un **niño**.', { dib: sexo, v: { k: 0, t: '' }, alto: 212 }, [
          ['De los 23 pares de cromosomas, uno decide el sexo: los cromosomas sexuales.', { k: 1 }],
          ['Las mujeres tienen dos cromosomas X. Los hombres, un X y un Y, más pequeño.', { t: 'mujer: XX · hombre: XY' }],
          ['La madre solo tiene X: todos sus óvulos llevan un X.', { k: 2, t: '' }],
          ['El padre reparte: la mitad de sus espermatozoides lleva X y la otra mitad, Y.', { k: 3 }],
          ['Si el espermatozoide trae X, nace una niña. Si trae Y, nace un niño.', { k: 5 }],
          ['Conclusión: el X de todo varón viene de su madre; el padre le dio el Y.', { t: 'varón: X de mamá, Y de papá' }],
        ], 'Mujer XX, hombre XY. El varón recibe siempre el X de la madre y el Y del padre.'),
        xpHaz('fichas', 'Nació un **niño**. ¿Qué cromosoma sexual le dio cada progenitor?', { slots: fila('de la madre', 'del padre'), fichas: ['Y', 'X', 'XX', 'XY'], meta: ['X', 'Y'], alto: 96, pista: 'La madre no tiene Y para dar. Y cada progenitor entrega uno solo.' }, 'La madre le dio un X y el padre el Y: por eso es XY.')],
      ['Herencia ligada al X: la portadora',
        xpMira('dibujo', 'Algunos genes viajan en el cromosoma **X**. Por eso ciertos rasgos se ven más en hombres.', { dib: ligada, v: { k: 0, t: '' }, alto: 200 }, [
          ['Un gen que sirve para distinguir colores está en el cromosoma X.', { k: 1 }],
          ['El Y es pequeño y no tiene ese gen. Eso cambia las cuentas entre hombres y mujeres.', { k: 2 }],
          ['El alelo d, recesivo, causa daltonismo: confundir el rojo con el verde.', { t: 'D: ve bien · d: daltonismo' }],
          ['Una mujer con un D y un d ve bien, pero lleva el alelo escondido: es portadora.', { k: 3, t: '' }],
          ['Un hombre tiene un solo X. Si trae d, no hay otro alelo que lo tape: es daltónico.', { k: 4 }],
          ['Una mujer solo es daltónica si sus dos X traen d. Por eso es menos común en ellas.', { k: 5 }],
        ], 'Portadora: mujer sana con un alelo recesivo en un X. Al hombre le basta un X con d.'),
        simMira('herencia-ligada', 'Paso a paso: madre **portadora** y padre que ve bien. Mira a las hijas y a los hijos por separado.', { m: 0, p: 0 }, [
          ['Empieza con una madre sin ningún d y un padre que ve bien: nadie es daltónico.', {}],
          ['Ahora la madre es portadora: tiene un X con D y otro con d.', { m: 1 }],
          ['Cada hija recibe el X del padre, que trae D. Ninguna hija es daltónica.', {}],
          ['Cada hijo recibe el Y del padre y un X de la madre: la mitad sale daltónica.', {}],
          ['Padre daltónico y madre sin d: él pasa su X solo a las hijas, que quedan portadoras.', { m: 0, p: 1 }],
          ['Ese padre no le pasa el daltonismo a ningún hijo varón: a ellos les da el Y.', {}],
        ], 'En lo ligado al X, el hijo varón depende solo del X de la madre.'),
        simHaz('herencia-ligada', 'Elige una madre y un padre para que pueda nacer una **hija daltónica**.', { v: { m: 0, p: 0 }, hasta: c => c.hijasDal >= 1, sol: { m: 1, p: 1 },
          predice: { q: 'Para que una hija sea daltónica, el alelo d le debe llegar…', ops: ['de los dos progenitores', 'solo de la madre', 'solo del padre'], bien: 0, porque: 'La hija necesita d en sus dos X: uno se lo da la madre y el otro, el padre.' } },
          'Una hija daltónica necesita un padre daltónico y una madre al menos portadora.')]],
      'Más difícil: el cruce de prueba': [['Errores comunes: lo que se cree y lo que pasa',
        xpMira('dibujo', 'Cuatro ideas equivocadas sobre la herencia, cada una frente a **lo que de verdad pasa**.', { dib: errores1, v: { k: 0, e: '' }, alto: 244 }, [
          ['Creencia: el rasgo dominante es el que más gente tiene. No: tener seis dedos es dominante y rarísimo.', { k: 1 }],
          ['Creencia: dos padres con el rasgo dominante no tienen hijos recesivos. Sí pueden, si ambos son Aa.', { k: 2 }],
          ['Creencia: si se espera 1 de cada 4, en cuatro hijos sale uno exacto. No: es una probabilidad.', { k: 3 }],
          ['Creencia: un padre daltónico se lo pasa a su hijo varón. No: al varón le entrega el Y.', { k: 4 }],
          ['Antes de marcar, pregúntate qué alelos tiene cada uno y cuál entrega.', { e: '¿qué alelos tiene? ¿cuál entrega?' }],
        ], 'Dominante no es frecuente, dos Aa pueden tener un aa y el padre da el Y al varón.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un alelo dominante puede ser poco común'], ['El padre le da su X al hijo varón'], ['Dos heterocigotos pueden tener un hijo recesivo'], ['El fenotipo son las letras del genotipo']], pista: 'Piensa en qué entrega cada progenitor y en qué significa «dominante».' }, 'Dominante no es común, y de Aa × Aa puede salir un aa.')]],
    },
    previo: {
      'El cuadro': [['Paso a paso: armar el cuadro',
        xpMira('dibujo', 'El **cuadro de Punnett** es una tabla para ver qué hijos pueden salir de un cruce. Se arma en orden.', { dib: arma('Pp', 'Pp'), v: { k: 0, t: '' }, alto: 186 }, [
          ['En este maíz, el alelo P da granos morados y es dominante. El amarillo es pp.', { k: 1 }],
          ['Cada progenitor entrega uno solo de sus dos alelos a cada hijo.', { k: 2 }],
          ['Arriba van los alelos que puede dar el primero; a la izquierda, los del segundo.', { k: 3 }],
          ['Cada casilla junta el alelo de su columna con el de su fila.', { k: 4 }],
          ['Tres casillas tienen al menos una P: granos morados. Una es pp: amarillo.', { k: 5, t: '3 morados : 1 amarillo' }],
          ['Es la proporción 3 a 1: tres cuartos dominantes y un cuarto recesivo.', { t: '3 : 1 → 75 % y 25 %' }],
        ], 'Heterocigoto por heterocigoto: 3 dominantes por cada recesivo.'),
        xpMira('dibujo', 'Otro cruce muy preguntado: un **heterocigoto** con un **homocigoto recesivo**.', { dib: arma('Pp', 'pp'), v: { k: 0, t: '' }, alto: 186 }, [
          ['Ahora se cruza un maíz Pp con uno amarillo, pp.', { k: 1 }],
          ['El primero puede dar P o p. El segundo solo tiene p para dar.', { k: 3 }],
          ['Se llena igual que antes: columna con fila.', { k: 4 }],
          ['Dos casillas quedan Pp, moradas, y dos quedan pp, amarillas.', { k: 5, t: '2 morados : 2 amarillos' }],
          ['Es la proporción 1 a 1: mitad y mitad.', { t: '1 : 1 → 50 % y 50 %' }],
        ], 'Heterocigoto por recesivo: mitad dominantes y mitad recesivos.'),
        simHaz('punnett', 'Elige dos progenitores para que **todos** los hijos salgan heterocigotos, Aa.', { v: { a: 1, b: 1 }, hasta: c => c.hijos.every(g => g === 'Aa'), sol: { a: 0, b: 2 } },
          'De AA × aa todos salen Aa: uno solo da A y el otro solo da a.')]],
    },
    practica: {
      'Dos alelos': ['genero-o-cita'],
      'Homocigoto y heterocigoto': ['pista-tipo'],
      'El cuadro': ['lee-escala'],
      'Lo que se espera': ['descarta-prueba'],
      'Herencia ligada al X: la portadora': ['dice-deduce'],
      'Más difícil: el cruce de prueba': ['completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
    cierre: 'Dos alelos por gen, uno de cada progenitor: el cuadro dice qué hijos se esperan y en qué proporción.',
  });

  // ------------------------------------------------------------------------------------------------- escenas, lección 2
  const cuatroFormas = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, el(44, 50, 14, 8, 'fg') + aro(44, 50, 14, 8, 'lm') + K.ar(64, 50, 80, 50, 'lm') + el(98, 50, 12, 7, 'fg') + aro(98, 50, 12, 7, 'lm') + el(128, 50, 12, 7, 'fg') + aro(128, 50, 12, 7, 'lm') + K.t(88, 88, 'bipartición: bacteria', 's'));
    h += K.f(k - 1, K.c(244, 52, 17, 'fG') + aro(244, 52, 17, 17, 'lm') + K.c(264, 38, 9, 'fG') + aro(264, 38, 9, 9, 'lm') + K.t(252, 88, 'gemación: levadura', 's'));
    h += K.f(k - 2, K.l(48, 146, 48, 124, 'lo gr') + el(40, 122, 9, 5, 'fo') + el(57, 118, 9, 5, 'fo') + via('M48 146 C70 134 96 158 120 146', 'xl lo') + K.l(120, 146, 120, 132, 'lo gr') + el(114, 130, 6, 3.5, 'fo') + el(127, 128, 6, 3.5, 'fo')
      + K.l(20, 148, 150, 148, 'lm') + K.t(88, 176, 'estolón: fresa', 's'));
    h += K.f(k - 3, el(214, 138, 22, 7, 'fv') + aro(214, 138, 22, 7, 'lm') + K.l(214, 124, 214, 152, 'lf d') + K.ar(242, 138, 256, 138, 'lm') + el(284, 128, 16, 6, 'fv') + aro(284, 128, 16, 6, 'lm') + el(284, 148, 16, 6, 'fv') + aro(284, 148, 16, 6, 'lm')
      + K.t(252, 176, 'fragmentos: planaria', 's'));
    return h + pie(v, K, 200);
  };
  const colonia = (v, K) => { const n = 2 ** Math.round(v.t / 20); return Array.from({ length: n }, (_, i) => el(22 + (i % 16) * 19.6, 22 + Math.floor(i / 16) * 20, 7, 4, 'fg')).join('') + K.t(170, 124, `${n} ${n === 1 ? 'bacteria' : 'bacterias'}`, 'b ta'); };
  const esperma = (K, x, y) => el(x, y, 7, 4.5, 'fa') + via(`M${x - 7} ${y} C${x - 14} ${y - 7} ${x - 20} ${y + 7} ${x - 28} ${y}`, 'xl la');
  const fecunda = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.c(46, 60, 24, 'fg') + aro(46, 60, 24, 24, 'lm') + K.c(46, 60, 8, 'fG') + K.t(46, 106, 'óvulo', 's'));
    h += K.f(k - 1, esperma(K, 120, 60) + K.t(112, 106, 'espermatozoide', 's'));
    h += K.f(k - 2, K.ar(132, 60, 160, 60, 'lm') + K.t(146, 46, 'se unen', 's tm'));
    h += K.f(k - 3, K.c(190, 60, 24, 'fg') + aro(190, 60, 24, 24, 'lm') + K.c(184, 60, 7, 'fG') + K.c(197, 60, 6, 'fA') + K.t(190, 106, 'cigoto', 's ta'));
    h += K.f(k - 4, K.ar(220, 60, 244, 60, 'lm') + [[-10, -10], [10, -10], [-10, 10], [10, 10], [0, 0]].map(([dx, dy]) => K.c(282 + dx, 60 + dy, 11, 'fg') + aro(282 + dx, 60 + dy, 11, 11, 'lm')).join('') + K.t(282, 106, 'embrión', 's'));
    return h + pie(v, K, 136);
  };
  const bola = (K, x, y, n, cls) => K.c(x, y, 19, cls) + K.t(x, y + 5, n, '');
  const mitad = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, bola(K, 50, 44, 24, 'fa') + K.t(84, 49, '+', 'b tm') + bola(K, 118, 44, 24, 'fg') + K.t(66, 82, 'si llevaran todo', 's tm'));
    h += K.f(k - 1, K.ar(142, 44, 170, 44, 'lm') + bola(K, 196, 44, 48, 'ff') + K.ar(220, 44, 248, 44, 'lm') + bola(K, 274, 44, 96, 'ff') + K.t(236, 82, 'se duplica cada vez', 's tf'));
    h += K.f(k - 2, bola(K, 50, 128, 12, 'fa') + K.t(84, 133, '+', 'b tm') + bola(K, 118, 128, 12, 'fg') + K.t(84, 166, 'gametos: la mitad', 's tm'));
    h += K.f(k - 3, K.ar(142, 128, 170, 128, 'lm') + bola(K, 196, 128, 24, 'fo') + K.t(240, 166, 'cigoto: completo', 's to'));
    return h + pie(v, K, 192);
  };
  const rana = (v, K) => { const g = Math.round(v.g); return K.c(70, 62, 30, 'fg') + aro(70, 62, 30, 30, 'lm') + K.t(70, 68, g, 'b') + K.t(70, 112, 'óvulo', 's') + K.t(124, 68, '+', 'b tm') + esperma(K, 176, 44) + K.t(166, 76, g, 'b') + K.t(166, 112, 'espermatozoide', 's')
    + K.ar(216, 62, 240, 62, 'lm') + K.c(282, 62, 30, 'fo') + aro(282, 62, 30, 30, 'lm') + K.t(282, 68, 2 * g, 'b') + K.t(282, 112, 'cigoto', 's') + K.t(170, 138, 'la rana necesita 26', 's tm'); };
  // Mitosis o meiosis en cuatro cuadros, con una célula de 6 cromosomas.
  const etapas = tipo => (v, K) => {
    const mei = tipo === 'mei', xs = [46, 128, 212, 294], nom = mei ? ['1 · inicio', '2 · copia', '3 · pares', '4 · gametos'] : ['1 · inicio', '2 · copia', '3 · separa', '4 · dos hijas'];
    const cuenta = mei ? ['6', '6 dobles', '3 dobles c/u', '3 cada una'] : ['6', '6 dobles', '6 dobles', '6 cada una'];
    const cel = [
      x => nucleoCon(K, x, 62, 32, 6, false, true),
      x => nucleoCon(K, x, 62, 32, 6, true, true),
      x => (mei ? nucleoCon(K, x, 40, 19, 3, true, false) + nucleoCon(K, x, 84, 19, 3, true, false) : nucleoCon(K, x, 62, 32, 6, true, true) + K.l(x - 32, 62, x + 32, 62, 'lf d') + K.ar(x, 50, x, 34, 'lf') + K.ar(x, 74, x, 90, 'lf')),
      x => (mei ? [[-17, 42], [17, 42], [-17, 82], [17, 82]].map(([dx, y]) => nucleoCon(K, x + dx, y, 15, 3, false, false)).join('') : nucleoCon(K, x, 40, 19, 6, false, true) + nucleoCon(K, x, 84, 19, 6, false, true)),
    ];
    return xs.map((x, i) => K.f((v.k || 0) - i, cel[i](x) + K.t(x, 122, nom[i], 's') + K.t(x, 138, cuenta[i], 's ta') + (i ? K.ar(x - 48, 62, x - 38, 62, 'lm') : ''))).join('') + pie(v, K, 164);
  };
  const baraja = (v, K) => {
    const k = v.k || 0, g = (x, largo, corto) => K.c(x, 122, 22, 'fc') + aro(x, 122, 22, 22, 'lm') + baston(K, x - 6, 122, 26, largo) + baston(K, x + 7, 124, 14, corto);
    let h = K.f(k, K.c(170, 44, 30, 'fc') + aro(170, 44, 30, 30, 'lm') + baston(K, 152, 44, 30, 'fA') + baston(K, 162, 44, 30, 'fG') + baston(K, 178, 46, 16, 'fA') + baston(K, 188, 46, 16, 'fG') + K.t(248, 40, 'azul: de la madre', 's ta') + K.t(250, 58, 'dorado: del padre', 's tg'));
    h += K.f(k - 1, g(50, 'fA', 'fA') + g(130, 'fA', 'fG') + g(210, 'fG', 'fA') + g(290, 'fG', 'fG') + [50, 130, 210, 290].map(x => K.ar(170 + (x - 170) * 0.2, 78, 170 + (x - 170) * 0.8, 96, 'lm')).join(''));
    return h + pie(v, K, 172);
  };
  const combos = (v, K) => { const p = Math.round(v.p); return Array.from({ length: p }, (_, i) => baston(K, 170 + (i - (p - 1) / 2) * 34 - 6, 40, 34, 'fA') + baston(K, 170 + (i - (p - 1) / 2) * 34 + 6, 40, 34, 'fG')).join('')
    + K.t(170, 86, Array(p).fill(2).join(' × '), 's tm') + K.t(170, 118, `${2 ** p} gametos distintos`, 'b ta'); };
  const mata = (K, x, alto) => K.r(x - 11, 96, 22, 18, 'fg', 3) + K.l(x, 96, x, 96 - alto, 'lo gr') + el(x - 6, 96 - alto * 0.6, 6, 3, 'fo') + el(x + 6, 96 - alto * 0.85, 6, 3, 'fo');
  const experimento = (v, K) => {
    const k = v.k || 0, medido = k >= 4;
    let h = K.f(k, K.t(86, 18, 'grupo 1', 's tm') + K.t(254, 18, 'grupo 2', 's tm') + [50, 86, 122].map(x => mata(K, x, medido ? 30 : 18)).join('') + [218, 254, 290].map(x => mata(K, x, medido ? 52 : 18)).join('') + K.l(170, 10, 170, 150, 'lm d'));
    h += K.f(k - 1, K.r(204, 122, 100, 22, 'ff', 8) + K.t(254, 138, 'con abono', 's'));
    h += K.f(k - 2, K.r(36, 122, 100, 22, 'fc', 8) + K.t(86, 138, 'sin abono: control', 's'));
    h += K.f(k - 3, K.l(316, 44, 316, 96, 'la') + K.l(311, 44, 321, 44, 'la') + K.l(311, 96, 321, 96, 'la') + K.t(86, 54, 'altura: 30 cm', 's ta') + K.t(254, 34, 'altura: 52 cm', 's ta'));
    h += K.f(k - 4, K.t(170, 166, 'igual: agua, luz, maceta y tierra', 's tg'));
    return h + pie(v, K, 186);
  };
  const crece = (v, K) => {
    const k = v.k || 0, B = [[10, 70, 'hora 0'], [15, 170, 'hora 1'], [21, 270, 'hora 2']];
    let h = K.l(20, 140, 320, 140, 'lm') + B.map(([q, x, n], i) => K.f(k - i, K.r(x - 25, 140 - q * 5, 50, q * 5, i ? 'fa' : 'fc', 5) + K.t(x, 132 - q * 5, `${q} mil`, 's') + K.t(x, 158, n, 's tm'))).join('');
    h += K.f(v.a, K.ar(98, 76, 142, 62, 'lf') + K.t(118, 54, '+5 mil', 's tf')) + K.f(k - 2, K.ar(198, 50, 242, 36, 'lf') + K.t(218, 28, '+6 mil', 's tf'));
    return h + pie(v, K, 182);
  };
  const cultivo = (v, K) => { const q = R(20 * (1 + v.p / 100)); return K.l(30, 112, 310, 112, 'lm') + K.r(70, 112 - 40, 60, 40, 'fc', 5) + K.t(100, 64, '20', '') + K.t(100, 130, 'antes', 's tm') + K.r(200, 112 - q * 2, 60, q * 2, 'fa', 5) + K.t(230, 104 - q * 2, q, 'ta')
    + K.t(230, 130, 'después', 's tm') + K.l(190, 112 - 50, 270, 112 - 50, 'lf d') + K.t(296, 112 - 46, '25', 's tf') + K.t(170, 152, `20 + ${Math.round(v.p)} % = ${q}`, 's'); };
  const errores2 = casos([
    ['la mitosis hace gametos', 'los hace la meiosis', (K, x, y) => nucleoCon(K, x - 44, y, 13, 2, false, false) + K.ar(x - 26, y, x - 10, y, 'lm') + [0, 1, 2, 3].map(i => nucleoCon(K, x + 4 + i * 17, y, 7.5, 1, false, false)).join('')],
    ['el cigoto tiene la mitad', 'tiene el número completo', (K, x, y) => K.t(x, y + 7, '12 + 12 = 24', 'b')],
    ['sin pareja: siempre peor', 'rápida si nada cambia', (K, x, y) => el(x - 50, y, 10, 6, 'fg') + K.ar(x - 34, y, x - 18, y, 'lm') + [0, 1, 2, 3, 4, 5].map(i => el(x - 4 + (i % 3) * 22, y - 9 + Math.floor(i / 3) * 18, 9, 5, 'fg')).join('')],
    ['hermanos: mismo ADN', 'cada gameto es distinto', (K, x, y) => K.c(x - 22, y, 13, 'fa') + K.c(x + 22, y, 13, 'fg') + K.t(x, y + 6, '≠', 'b tm')],
  ]);

  // ================================================================================================== 2 · reproducción
  xpDetalla('icf-cn-herencia-2', {
    luego: {
      'Desde cero: copiar o mezclar': [['Formas de copiarse sin pareja',
        xpMira('dibujo', 'Muchos seres vivos se reproducen **solos**. Hay varias maneras de hacerlo y todas dan copias.', { dib: cuatroFormas, v: { k: 0, t: '' }, alto: 210 }, [
          ['En la reproducción asexual un solo progenitor hace copias de sí mismo.', { t: 'un solo progenitor' }],
          ['Una bacteria crece, copia su ADN y se parte en dos: bipartición.', { k: 1, t: '' }],
          ['A la levadura le sale un brote que crece y se suelta: gemación.', { k: 2 }],
          ['La fresa echa un tallo rastrero, el estolón, y de él nace otra mata.', { k: 3 }],
          ['A la planaria, un gusano plano, le crece el cuerpo completo desde un pedazo.', { k: 4 }],
          ['En todos los casos los hijos son clones: tienen el mismo ADN del progenitor.', { t: 'clones: el mismo ADN' }],
        ], 'Asexual: un progenitor, hijos idénticos a él (clones). Es rápida y no necesita pareja.'),
        xpHaz('dibujo', 'Una bacteria se parte en dos cada **20 minutos**. Mueve el tiempo hasta que haya **16**.', { dib: colonia, v: { t: 0 }, metas: { t: 80 }, alto: 196,
          manijas: [{ k: 't', min: 0, max: 120, paso: 20, et: 'tiempo (min)' }], pista: 'Cada 20 minutos la cantidad se multiplica por 2.' }, '1, 2, 4, 8, 16: cuatro divisiones, 80 minutos.')]],
      'Uno o dos progenitores': [['Gametos, fecundación y cigoto',
        xpMira('dibujo', 'En la reproducción sexual se **juntan** dos células, una de cada progenitor. Cada cosa tiene su nombre.', { dib: fecunda, v: { k: 0, t: '' }, alto: 148 }, [
          ['Cada progenitor aporta una célula especial para reproducirse: un gameto.', { k: 1 }],
          ['El gameto de la hembra es el óvulo, grande. El del macho es el espermatozoide, con cola.', { k: 2 }],
          ['Cuando un espermatozoide entra al óvulo, sus núcleos se unen: eso es la fecundación.', { k: 3 }],
          ['La célula que resulta se llama cigoto: es la primera célula del nuevo ser.', { k: 4 }],
          ['El cigoto se divide una y otra vez y forma un embrión.', { k: 5 }],
          ['En las plantas con flor pasa igual: el polen lleva el gameto masculino hasta el óvulo.', { t: 'polen + óvulo → semilla' }],
        ], 'Gametos: óvulo y espermatozoide. Fecundación: se unen. Cigoto: la primera célula del hijo.'),
        xpHaz('casillas', 'Ponle su nombre a cada cosa.', { filas: [{ tex: 'La unión de los dos gametos', r: 'fecundación' }, { tex: 'La primera célula del hijo', r: 'cigoto' }, { tex: 'El gameto de la hembra', r: 'óvulo' }], fichas: ['cigoto', 'óvulo', 'fecundación', 'embrión', 'clon'], pista: 'Una palabra nombra un suceso, otra una célula que resulta y otra una célula que se aporta.' }, 'Óvulo y espermatozoide se unen en la fecundación y forman el cigoto.')],
      ['Por qué los gametos llevan la mitad',
        xpMira('dibujo', 'Las células del tomate tienen **24** cromosomas. ¿Cuántos debe llevar cada gameto?', { dib: mitad, v: { k: 0, t: '' }, alto: 202 }, [
          ['Supón que cada gameto llevara los 24 cromosomas completos.', { k: 1 }],
          ['El cigoto tendría 48, el doble. Y sus hijos, 96. El número se dispararía.', { k: 2 }],
          ['Por eso cada gameto lleva solo la mitad: 12, uno de cada par.', { k: 3 }],
          ['Al unirse, 12 más 12 vuelven a dar 24: el número de la especie se mantiene.', { k: 4 }],
          ['Regla: gameto, la mitad. Cigoto y células del cuerpo, el número completo.', { t: 'gameto: mitad · cuerpo: completo' }],
        ], 'Los gametos llevan la mitad de cromosomas; al unirse, el cigoto recupera el número completo.'),
        xpHaz('dibujo', 'Las células del cuerpo de una rana tienen **26** cromosomas. Pon cuántos lleva cada gameto.', { dib: rana, v: { g: 26 }, metas: { g: 13 }, alto: 200,
          manijas: [{ k: 'g', min: 1, max: 26, paso: 1, et: 'cromosomas en cada gameto' }], pista: 'Los dos gametos juntos deben sumar lo que tiene una célula del cuerpo.' }, '$13 + 13 = 26$: cada gameto lleva la mitad.')]],
      'Dos divisiones': [['Paso a paso: la mitosis',
        xpMira('dibujo', 'La **mitosis** es la división con la que el cuerpo crece y se repara. Síguela con una célula de 6 cromosomas.', { dib: etapas('mit'), v: { k: 0, t: '' }, alto: 174 }, [
          ['Así cicatriza una herida y así crece un niño: células que se dividen por mitosis.', { k: 1 }],
          ['Esta célula tiene 6 cromosomas. Antes de dividirse copia cada uno.', { k: 2 }],
          ['Cada cromosoma queda doble, con forma de X: dos copias idénticas pegadas.', { t: '6 cromosomas dobles' }],
          ['Los cromosomas se alinean en el centro y las copias se separan hacia lados opuestos.', { k: 3, t: '' }],
          ['La célula se parte. Cada hija recibe una copia de cada cromosoma: 6 y 6.', { k: 4 }],
          ['Resultado: dos células idénticas a la original, con el mismo número de cromosomas.', { t: '2 células · el mismo número' }],
        ], 'Mitosis: una copia y una división. Dos células idénticas con el mismo número de cromosomas.'),
        xpHaz('casillas', 'Una célula de **14** cromosomas hace **mitosis**.', { filas: [{ tex: 'Células que resultan', r: '2' }, { tex: 'Cromosomas en cada una', r: '14' }], fichas: ['14', '2', '7', '4', '28'], pista: 'La mitosis hace copias fieles: no cambia el número de cromosomas.' }, 'Salen 2 células y cada una conserva los 14 cromosomas.')],
      ['Paso a paso: la meiosis',
        xpMira('dibujo', 'La **meiosis** fabrica los gametos. Empieza igual que la mitosis, pero divide **dos veces**.', { dib: etapas('mei'), v: { k: 0, t: '' }, alto: 174 }, [
          ['La meiosis solo ocurre en los órganos reproductores, donde se forman los gametos.', { k: 1 }],
          ['Empieza igual: la célula de 6 cromosomas copia cada uno.', { k: 2 }],
          ['Primera división: se separan los pares. Cada célula se queda con uno de cada par.', { k: 3 }],
          ['Ya tienen 3 cromosomas, la mitad, aunque todavía dobles.', { t: '3 cromosomas dobles' }],
          ['Segunda división: ahora sí se separan las copias, como en la mitosis.', { k: 4, t: '' }],
          ['Resultado: cuatro células con la mitad de cromosomas y distintas entre sí.', { t: '4 gametos · la mitad' }],
        ], 'Meiosis: una copia y dos divisiones. Cuatro células con la mitad de cromosomas.'),
        simHaz('herencia-divide', 'Lleva las dos divisiones hasta el **final** y logra que cada gameto quede con **3** cromosomas.', { v: { n: 4, e: 0 }, hasta: (c, v) => v.e === 3 && c.mei.crom === 3, sol: { n: 6, e: 3 },
          predice: { q: 'Comparada con la célula inicial, cada célula final de la meiosis tiene…', ops: ['la mitad de cromosomas', 'los mismos cromosomas', 'el doble de cromosomas'], bien: 0, porque: 'La meiosis copia una vez y divide dos: cada gameto queda con la mitad.' } },
          'De una célula de 6: la mitosis da 2 de 6 y la meiosis da 4 de 3.')],
      ['Barajar: por qué cada gameto es distinto',
        xpMira('dibujo', 'La meiosis no solo reduce: también **baraja**. Míralo con una célula de solo 2 pares.', { dib: baraja, v: { k: 0, t: '' }, alto: 182 }, [
          ['De cada par, un cromosoma te llegó de tu madre y el otro de tu padre.', { k: 1 }],
          ['En la meiosis cada par se reparte al azar, sin importar de quién vino.', { k: 2 }],
          ['Con solo 2 pares ya salen 4 gametos distintos.', { t: '2 pares → 4 combinaciones' }],
          ['Cada par más duplica las posibilidades: con 3 pares son 8; con 4, 16.', { t: '2 × 2 × 2 × …' }],
          ['Con 23 pares hay más de 8 millones de gametos distintos por persona.', { t: '23 pares → 8 388 608' }],
          ['Además, los cromosomas del par intercambian trozos antes de separarse: más variedad.', { t: 'y además intercambian trozos' }],
        ], 'Cada par se reparte al azar: por eso dos hermanos no reciben la misma combinación.'),
        xpHaz('dibujo', 'Cada par duplica las combinaciones. Mueve los pares hasta que haya **32** gametos distintos.', { dib: combos, v: { p: 1 }, metas: { p: 5 }, alto: 190,
          manijas: [{ k: 'p', min: 1, max: 8, paso: 1, et: 'pares de cromosomas' }], pista: 'Ve duplicando: 2, 4, 8… y cuenta cuántas veces duplicaste.' }, '$2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$: cinco pares.')]],
      'El seguro de la variedad': [['Paso a paso: leer un experimento',
        xpMira('dibujo', 'Muchas preguntas describen un **experimento**. Aprende a reconocer sus cuatro piezas.', { dib: experimento, v: { k: 0, t: '' }, alto: 196 }, [
          ['Para saber si un abono hace crecer más unas matas clonadas, se arman dos grupos.', { k: 1 }],
          ['A un grupo se le pone abono. Eso es lo que se cambia a propósito.', { k: 2 }],
          ['El otro grupo no recibe abono: es el control, sirve para comparar.', { k: 3 }],
          ['Después de un mes se mide la altura: eso es lo que se observa.', { k: 4 }],
          ['Todo lo demás debe ser igual en los dos: agua, luz, maceta y tierra.', { k: 5 }],
          ['Si solo cambió el abono, la diferencia de altura se debe al abono.', { t: 'una sola cosa cambia' }],
        ], 'Un experimento: lo que se cambia, lo que se mide, el control y lo que se deja igual.'),
        xpHaz('casillas', 'Se prueba si la **música** hace germinar más rápido unos fríjoles.', { filas: [{ tex: 'Lo que se cambia', r: 'la música' }, { tex: 'Lo que se mide', r: 'días en germinar' }, { tex: 'Lo que se deja igual', r: 'el agua' }], fichas: ['el agua', 'días en germinar', 'la música', 'el precio'], pista: 'Lo que se cambia es lo que se quiere probar; lo que se mide es el resultado.' }, 'Se cambia la música, se miden los días y el agua se deja igual.')],
      ['Paso a paso: crecer en porcentaje',
        xpMira('dibujo', '¿En qué tramo **creció más rápido** una colonia? Se compara cada aumento con lo que había antes.', { dib: crece, v: { k: 0, a: 0, t: '' }, alto: 192 }, [
          ['Una colonia tenía 10 mil bacterias y una hora después tiene 15 mil.', { k: 2 }],
          ['Aumentó 5 mil. Para el porcentaje se compara ese aumento con lo que había antes.', { a: 1 }],
          ['Cinco entre diez es 0.5, o sea, 50 %.', { t: '5 ÷ 10 = 0.50 → 50 %' }],
          ['En la hora siguiente pasa de 15 mil a 21 mil: aumentó 6 mil.', { k: 3, t: '' }],
          ['Seis entre quince es 0.4: creció 40 %. Más bacterias, pero menor porcentaje.', { t: '6 ÷ 15 = 0.40 → 40 %' }],
          ['Siempre se divide entre el valor de antes, no entre el de después.', { t: 'aumento ÷ lo de antes' }],
        ], 'Porcentaje de crecimiento: el aumento dividido entre el valor de antes.'),
        xpHaz('dibujo', 'Un cultivo pasó de **20** a **25** levaduras. Pon el porcentaje en que creció.', { dib: cultivo, v: { p: 0 }, metas: { p: 25 }, alto: 206,
          manijas: [{ k: 'p', min: 0, max: 100, paso: 5, et: 'creció (%)' }], pista: 'Halla cuánto aumentó y compáralo con lo que había al comienzo.' }, 'Aumentó 5 y $5 \\div 20 = 0.25$: creció 25 %.')]],
      'Más difícil: contar cromosomas en cada paso': [['Errores comunes: lo que se cree y lo que pasa',
        xpMira('dibujo', 'Cuatro confusiones típicas sobre la reproducción, cada una frente a **lo que de verdad pasa**.', { dib: errores2, v: { k: 0, e: '' }, alto: 244 }, [
          ['Creencia: la mitosis fabrica óvulos y espermatozoides. No: los gametos salen de la meiosis.', { k: 1 }],
          ['Creencia: el cigoto tiene la mitad de cromosomas. No: junta dos mitades y queda completo.', { k: 2 }],
          ['Creencia: reproducirse sin pareja siempre es peor. No: es rápida y sirve si el ambiente no cambia.', { k: 3 }],
          ['Creencia: dos hermanos reciben el mismo ADN. No: cada gameto lleva una combinación distinta.', { k: 4 }],
          ['Pregunta siempre: cuántos progenitores, qué división y cuántos cromosomas quedan.', { e: '¿cuántos progenitores? ¿qué división?' }],
        ], 'Mitosis: crecer y reparar. Meiosis: gametos con la mitad. El cigoto vuelve al número completo.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La meiosis produce cuatro células'], ['La mitosis reduce los cromosomas a la mitad'], ['El cigoto tiene el número completo'], ['Los clones son muy distintos entre sí']], pista: 'Recuerda qué división reduce el número y qué pasa cuando dos gametos se juntan.' }, 'La meiosis da cuatro células y el cigoto recupera el número completo.')]],
    },
    practica: {
      'Uno o dos progenitores': ['pinta-tipos'],
      'Paso a paso: la meiosis': ['genero-o-cita'],
      'El seguro de la variedad': ['dice-deduce'],
      'Paso a paso: leer un experimento': ['voz-de-la-fuente'],
      'Paso a paso: crecer en porcentaje': ['mayor-tramo'],
      'Más difícil: contar cromosomas en cada paso': ['completa-solucion'],
      'Errores comunes: lo que se cree y lo que pasa': ['caza-error'],
    },
    cierre: 'Asexual: copias rápidas. Sexual: gametos con la mitad que se unen en un cigoto y dan variedad.',
  });

  // ------------------------------------------------------------------------------------------------- escenas, lección 3
  const variacion = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, [[36, 10, 'fg'], [96, 15, 'ff'], [160, 11, 'fv'], [218, 17, 'fg'], [284, 12, 'fo']].map(([x, r, c]) => caracol(K, x, 48 - r * 0.9 + 12, r, c)).join(''));
    h += K.f(k - 1, caracol(K, 214, 122, 14, 'ff') + K.ar(246, 124, 262, 124, 'lm') + caracol(K, 280, 128, 8, 'ff') + K.t(250, 162, 'color: sí se hereda', 's to'));
    h += K.f(k - 2, caracol(K, 66, 122, 14, 'fg') + K.pl([[58, 110], [64, 118], [59, 124], [66, 132]], 'lf gr') + K.t(84, 162, 'concha rota: no se hereda', 's tf'));
    return h + pie(v, K, 188);
  };
  const mutacion = (v, K) => {
    const k = v.k || 0, o = 'ATGCCATG', c = k >= 3 ? 'ATGCTATG' : o;
    return K.t(170, 18, 'ADN original', 's tm') + tira(K, o, 26, 36, 34) + K.f(k - 1, K.ar(170, 58, 170, 72, 'lm') + K.t(206, 70, 'copia', 's tm') + tira(K, c, 80, 36, 34, k >= 3 ? [4] : [])) + pie(v, K, 136);
  };
  const lupa = (v, K) => { const x = Math.round(v.x), o = 'GATTCAGC', c = 'GATTCTGC', cx = 36 + (x - 1) * 34 + 15.5; return K.t(170, 14, 'original', 's tm') + tira(K, o, 20, 36, 34) + K.t(170, 68, 'copia', 's tm') + tira(K, c, 74, 36, 34)
    + K.r(cx - 18, 16, 36, 88, 'fn', 8) + K.l(cx + 14, 104, cx + 24, 116, 'la gr') + K.t(170, 136, `posición ${x}: ${o[x - 1]} arriba, ${c[x - 1]} abajo`, 's ta'); };
  const cuatro = (v, K) => {
    const k = v.k || 0, caja = (i, titulo, dib) => { const x0 = 6 + (i % 2) * 166, y0 = 6 + Math.floor(i / 2) * 100; return K.f(k - i, K.r(x0, y0, 162, 94, 'fn', 10) + K.t(x0 + 81, y0 + 20, titulo, 's ta') + dib(x0 + 81, y0 + 56)); };
    return caja(0, '1 · hay variación', (x, y) => salta(K, x - 48, y, 'fo') + salta(K, x - 16, y, 'fg') + salta(K, x + 16, y, 'fo') + salta(K, x + 48, y, 'fo'))
      + caja(1, '2 · se hereda', (x, y) => salta(K, x - 40, y, 'fg', 1.2) + K.ar(x - 18, y, x, y, 'lm') + salta(K, x + 20, y - 10, 'fg', 0.7) + salta(K, x + 20, y + 10, 'fg', 0.7) + salta(K, x + 48, y, 'fg', 0.7))
      + caja(2, '3 · nacen de sobra', (x, y) => Array.from({ length: 12 }, (_, i) => salta(K, x - 55 + (i % 6) * 22, y - 8 + Math.floor(i / 6) * 18, i % 4 === 1 ? 'fg' : 'fo', 0.6)).join(''))
      + caja(3, '4 · unos sobreviven más', (x, y) => K.r(x - 72, y - 16, 144, 34, 'fg', 8) + salta(K, x - 46, y, 'fg') + salta(K, x - 10, y, 'fg') + salta(K, x + 28, y, 'fo') + K.l(x + 18, y - 9, x + 42, y + 9, 'lf gr') + K.l(x + 42, y - 9, x + 18, y + 9, 'lf gr'))
      + pie(v, K, 222);
  };
  const adapta = (v, K) => {
    const k = v.k || 0, lado = (x, cls, nombre, m) => K.r(x - 78, 26, 156, 104, cls, 12) + K.t(x, 18, nombre, 's tm') + liebre(K, x - 38, 86, 'fc') + liebre(K, x + 34, 86, 'fg')
      + K.f(m, K.t(x - 36, 122, cls === 'fc' ? 'se esconde' : 'se ve', `s ${cls === 'fc' ? 'to' : 'tf'}`) + K.t(x + 38, 122, cls === 'fc' ? 'se ve' : 'se esconde', `s ${cls === 'fc' ? 'tf' : 'to'}`));
    return K.f(k, lado(88, 'fc', 'nieve', k - 1)) + K.f(k - 2, lado(252, 'fg', 'bosque sin nieve', k - 3)) + pie(v, K, 152);
  };
  const arbolito = (K, x, y) => K.pl([[x, y + 18], [x, y], [x - 26, y - 18]], 'lm gr') + K.pl([[x, y], [x + 26, y - 18]], 'lm gr') + K.c(x, y + 18, 4, 'fM') + K.c(x - 26, y - 18, 5, 'fA') + K.c(x + 26, y - 18, 5, 'fG');
  const errores3 = casos([
    ['un individuo evoluciona', 'cambia la población', (K, x, y) => salta(K, x - 46, y, 'fo', 1.2) + K.ar(x - 24, y, x - 6, y, 'lm') + [0, 1, 2, 3, 4, 5].map(i => salta(K, x + 12 + (i % 3) * 22, y - 8 + Math.floor(i / 3) * 16, i < 4 ? 'fg' : 'fo', 0.6)).join('')],
    ['muta porque lo necesita', 'la variación ya estaba', (K, x, y) => salta(K, x - 44, y, 'fo') + salta(K, x - 12, y, 'fg') + salta(K, x + 20, y, 'fo') + salta(K, x + 50, y, 'fo') + aro(x - 11, y - 1, 17, 11, 'lf d')],
    ['evolucionar es mejorar', 'no hay meta ni perfección', (K, x, y) => K.ar(x - 50, y + 10, x - 14, y - 12, 'lm') + K.t(x + 30, y + 6, 'meta', 's tf') + K.l(x + 12, y + 2, x + 48, y + 2, 'lf')],
    ['venimos del chimpancé', 'un antepasado en común', (K, x, y) => arbolito(K, x, y)],
  ]);
  const artificial = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.r(8, 24, 150, 96, 'fo', 12) + salta(K, 40, 70, 'fo') + salta(K, 80, 94, 'fg') + salta(K, 112, 62, 'fo') + ave(K, 112, 44) + K.t(83, 16, 'natural', 's tm') + K.t(83, 138, 'escoge: el ambiente', 's'));
    h += K.f(k - 1, K.t(252, 16, 'artificial', 's tm') + tomate(K, 206, 48, 7, 'fF') + tomate(K, 248, 46, 10, 'fF') + tomate(K, 296, 44, 14, 'fF') + K.t(252, 138, 'escoge: una persona', 's'));
    h += K.f(k - 2, aro(296, 43, 19, 19, 'lf d') + K.ar(296, 64, 270, 82, 'lf'));
    h += K.f(k - 3, tomate(K, 206, 100, 12, 'fF') + tomate(K, 250, 100, 14, 'fF') + tomate(K, 298, 100, 15, 'fF'));
    return h + pie(v, K, 164);
  };
  const capasRoca = (K, k) => [['fc', 20], ['fg', 54], ['ff', 88], ['fv', 122]].map(([c, y]) => K.r(40, y, 190, 34, c, 4)).join('') + K.f(k, pez(K, 138, 138, false)) + K.f(k - 1, pez(K, 138, 102, true)) + K.f(k - 2, anfibio(K, 134, 70));
  const capas = (v, K) => capasRoca(K, v.k || 0) + K.f(v.f, K.ar(262, 150, 262, 28, 'lm') + K.t(290, 34, 'reciente', 's tm') + K.t(290, 152, 'antiguo', 's tm')) + pie(v, K, 178);
  // Tres extremidades con los mismos huesos: brazo, aleta y ala.
  const extremidad = (K, x, forma, h) => {
    const [l1, l2, sep, dedos] = { brazo: [34, 34, 5, 12], aleta: [16, 22, 8, 34], ala: [22, 40, 4, 50] }[forma], c1 = h ? 'fA' : 'fc', c2 = h ? 'fG' : 'fc', c3 = h ? 'lf' : 'lm';
    let s = K.r(x - 5, 20, 10, l1, c1, 5) + K.r(x - sep - 3, 22 + l1, 6, l2, c2, 3) + K.r(x + sep - 3, 22 + l1, 6, l2, c2, 3);
    for (let i = 0; i < 5; i++) s += K.l(x + (i - 2) * 3, 24 + l1 + l2, x + (i - 2) * (forma === 'brazo' ? 4 : forma === 'aleta' ? 5 : 11), 24 + l1 + l2 + dedos * (forma === 'ala' && i === 0 ? 0.3 : 1), `${c3} gr`);
    return s;
  };
  const huesos = (v, K) => [['brazo', 60, 'persona'], ['aleta', 170, 'ballena'], ['ala', 280, 'murciélago']].map(([f, x, n], i) => K.f((v.k || 0) - i, extremidad(K, x, f, v.h) + K.t(x, 156, n, 's'))).join('') + pie(v, K, 180);
  const SEC = ['GATTCAGCTA', 'GATTCAGCTT', 'GTTTCGGCAT'];
  const dif = (a, b) => [...a].map((c, i) => (c === b[i] ? -1 : i)).filter(i => i >= 0);
  const adn = (v, K) => SEC.map((s, i) => K.f((v.k || 0) - i, K.t(12, 40 + i * 40, `${'ABC'[i]}`, 'b', 'start') + tira(K, s, 22 + i * 40, 36, 27, v.d && i ? dif(SEC[0], s) : [])
    + (v.n && i ? K.t(322, 40 + i * 40, dif(SEC[0], s).length, 'b tf') : ''))).join('') + pie(v, K, 164);
  const SEQ = ['ATGGCATTCAGA', 'ATGGCTTTCAGC', 'TTGACATGCTGG'];
  const cuentaAdn = (v, K) => { const b = Math.round(v.b), c = Math.round(v.c); return SEQ.map((s, i) => K.t(10, 36 + i * 32, i + 1, '', 'start') + tira(K, s, 18 + i * 32, 30, 25)).join('')
    + K.t(170, 122, b === c ? 'pon cuántas letras cambian en cada una' : `más cercana a la 1: la especie ${b < c ? 2 : 3}`, 's ta'); };
  const antesDespues = (v, K) => {
    const k = v.k || 0;
    let h = K.f(k, K.t(78, 16, 'antes', 's tm') + puntos(K, 20, 30, 10, 40, 'fF', 'fc') + K.f(v.a, K.t(78, 108, '10 de 50 = 20 %', 's')));
    h += K.f(k - 1, K.ar(152, 56, 180, 56, 'lm') + K.t(254, 16, 'después', 's tm') + puntos(K, 196, 30, 8, 12, 'fF', 'fc') + K.f(v.b, K.t(254, 108, '8 de 20 = 40 %', 's')));
    return h + K.c(96, 132, 4.6, 'fF') + K.t(106, 136, 'rayado', 's tm', 'start') + K.c(196, 132, 4.6, 'fc') + K.t(206, 136, 'liso', 's tm', 'start') + pie(v, K, 162);
  };
  const ranasPct = (v, K) => puntos(K, 68, 24, 6, 18, 'fG', 'fo', 12, 18) + K.c(96, 76, 4.6, 'fG') + K.t(106, 80, 'cafés: 6', 's tm', 'start') + K.c(196, 76, 4.6, 'fo') + K.t(206, 80, 'verdes: 18', 's tm', 'start')
    + K.t(170, 112, `${Math.round(v.p)} % de 24 = ${R(24 * v.p / 100)} ranas`, 'ta');

  // ================================================================================================== 3 · selección natural
  xpDetalla('icf-cn-herencia-3', {
    luego: {
      'Desde cero: una población que cambia': [['Variación: nadie es igual a nadie',
        xpMira('dibujo', 'Todo empieza con algo sencillo: dentro de una misma especie **no hay dos iguales**.', { dib: variacion, v: { k: 0, t: '' }, alto: 198 }, [
          ['Mira un grupo de caracoles de la misma especie: ninguno es idéntico a otro.', { k: 1 }],
          ['Cambia el color de la concha, el tamaño, el grosor. Eso es la variación.', { t: 'variación: diferencias en el grupo' }],
          ['Parte de esa variación viene en los genes y pasa de padres a hijos.', { k: 2, t: '' }],
          ['Otra parte se adquiere en la vida, como una concha rota. Esa no se hereda.', { k: 3 }],
          ['Para la evolución solo cuenta la variación heredable: la que va en el ADN.', { t: 'solo cuenta lo heredable' }],
        ], 'Variación: diferencias entre individuos de una especie. Solo importa la que se hereda.'),
        xpHaz('hoja', 'Decide si cada diferencia **se hereda** o no.', { modo: 'margen', rotulos: ['se hereda', 'no se hereda'], meta: [1, 0], paras: [['Un perro con una cicatriz en la pata'], ['Un perro con el pelo rizado de nacimiento']], pista: 'Lo que le pasó al cuerpo durante la vida no cambia el ADN que va a los hijos.' }, 'La cicatriz no pasa a las crías; el pelo rizado de nacimiento va en los genes.')],
      ['Mutación: un cambio en el ADN',
        xpMira('dibujo', '¿De dónde salen los alelos **nuevos**? De errores al copiar el ADN.', { dib: mutacion, v: { k: 1, t: '' }, alto: 148 }, [
          ['Antes de dividirse, la célula copia su ADN letra por letra.', { k: 2 }],
          ['Casi siempre la copia sale perfecta. A veces se cuela un error.', { k: 3 }],
          ['Ese cambio en el ADN se llama mutación. Ocurre al azar, no porque haga falta.', { t: 'mutación: cambio al azar' }],
          ['Muchas mutaciones no cambian nada, algunas dañan y unas pocas ayudan.', { t: 'neutras · dañinas · útiles' }],
          ['Solo se hereda la mutación que queda en un óvulo o un espermatozoide.', { t: 'se hereda si va en un gameto' }],
          ['Las mutaciones son la fuente de los alelos nuevos: sin ellas no habría variación.', { t: 'mutación → alelo nuevo' }],
        ], 'Mutación: cambio al azar en el ADN. Es el origen de los alelos nuevos.'),
        xpHaz('dibujo', 'Compara letra por letra y lleva la lupa hasta la **mutación** de la copia.', { dib: lupa, v: { x: 1 }, metas: { x: 6 }, alto: 206,
          manijas: [{ k: 'x', min: 1, max: 8, paso: 1, et: 'posición de la lupa' }], pista: 'Avanza casilla por casilla: busca dónde la letra de arriba y la de abajo no coinciden.' }, 'En la posición 6 la A quedó copiada como T: esa es la mutación.')]],
      'La población cambia': [['Paso a paso: los cuatro pasos de la selección',
        xpMira('dibujo', 'La **selección natural** no es magia: son cuatro pasos que se repiten en cada generación.', { dib: cuatro, v: { k: 0, t: '' }, alto: 232 }, [
          ['Primero: en la población hay variación. Unos saltamontes son verdes y otros pardos.', { k: 1 }],
          ['Segundo: esa variación es heredable. Los hijos se parecen a sus padres.', { k: 2 }],
          ['Tercero: nacen más crías de las que el ambiente puede sostener. No todas sobreviven.', { k: 3 }],
          ['Cuarto: quienes tienen un rasgo que ayuda en ese ambiente sobreviven y se reproducen más.', { k: 4 }],
          ['Así, generación tras generación, ese rasgo se vuelve más común en la población.', { t: 'el rasgo útil se vuelve común' }],
          ['Nadie escoge: el ambiente filtra lo que ya existía.', { t: 'el ambiente filtra' }],
        ], 'Variación, herencia, más crías de las que caben y supervivencia desigual: eso es selección natural.'),
        simHaz('herencia-poblacion', 'De 20 saltamontes, 4 son pardos. Cambia el ambiente hasta que los **pardos** sean **16 o más**.', { v: { f: 0, d: 0, g: 0 }, hasta: c => c.par >= 16, sol: { f: 1, d: 1, g: 4 },
          predice: { q: 'Si no hay aves que se los coman, al pasar las generaciones los pardos…', ops: ['siguen siendo pocos', 'se vuelven mayoría', 'desaparecen'], bien: 0, porque: 'Sin un filtro ningún color tiene ventaja. Con aves y pasto seco, el pardo se esconde mejor.' } },
          'Con pasto seco y aves, los pardos sobreviven más y en pocas generaciones son mayoría.')]],
      'Al azar y escogido': [['Adaptación: sirve aquí, no en todas partes',
        xpMira('dibujo', 'Una **adaptación** no es buena en sí misma: es buena **para un ambiente**.', { dib: adapta, v: { k: 0, t: '' }, alto: 162 }, [
          ['Una adaptación es un rasgo heredable que ayuda a sobrevivir en un ambiente concreto.', { k: 1 }],
          ['En la nieve, la liebre blanca casi no se ve. La parda queda al descubierto.', { k: 2 }],
          ['Ahora lleva las mismas liebres a un bosque sin nieve.', { k: 3 }],
          ['Aquí la blanca es la que resalta y la parda es la que se esconde.', { k: 4 }],
          ['Ningún rasgo es mejor en todas partes: depende del ambiente.', { t: 'depende del ambiente' }],
          ['Si el ambiente cambia, lo que antes ayudaba puede volverse una desventaja.', { t: 'si el ambiente cambia, cambia la ventaja' }],
        ], 'Adaptación: rasgo heredable que ayuda en un ambiente. Si el ambiente cambia, puede dejar de servir.'),
        simHaz('herencia-poblacion', 'El pasto está **verde** y hay aves. Avanza las generaciones hasta que quede **1 pardo o menos**.', { v: { f: 0, d: 1, g: 0 }, mueve: ['g'], hasta: c => c.par <= 1, sol: { g: 2 },
          predice: { q: 'En pasto verde y con aves, los saltamontes pardos…', ops: ['van quedando menos', 'van quedando más', 'no cambian'], bien: 0, porque: 'Sobre el pasto verde el pardo se ve más: las aves se lo comen primero.' } },
          'El mismo color pardo que ayuda en pasto seco estorba en pasto verde.')],
      ['Errores comunes: la evolución no tiene propósito',
        xpMira('dibujo', 'Las cuatro ideas equivocadas que más se cuelan en las opciones, frente a **lo que de verdad pasa**.', { dib: errores3, v: { k: 0, e: '' }, alto: 244 }, [
          ['Creencia: un animal evoluciona durante su vida. No: el individuo no cambia sus genes; cambia la población.', { k: 1 }],
          ['Creencia: las mutaciones aparecen porque hacen falta. No: la variación ya estaba antes del cambio.', { k: 2 }],
          ['Creencia: evolucionar es volverse mejor. No: no hay meta; solo queda lo que funciona aquí y ahora.', { k: 3 }],
          ['Creencia: los humanos venimos del chimpancé. No: los dos venimos de un antepasado común.', { k: 4 }],
          ['Ojo con frases como «para poder» o «con el fin de»: la evolución no planea.', { e: 'la evolución no planea' }],
        ], 'Evoluciona la población, no el individuo; la variación ya existía y no hay propósito.'),
        xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La población cambia a lo largo de generaciones'], ['El insecto mutó para resistir el veneno'], ['Los resistentes ya existían antes del veneno'], ['Evolucionar siempre es mejorar']], pista: 'Desconfía de las frases donde un ser vivo cambia «para» lograr algo.' }, 'Cambia la población, y los resistentes ya estaban antes del veneno.')],
      ['Natural o artificial: quién escoge',
        xpMira('dibujo', 'El mismo mecanismo puede tener **dos filtros** distintos: el ambiente o una persona.', { dib: artificial, v: { k: 0, t: '' }, alto: 174 }, [
          ['En la selección natural quien filtra es el ambiente: depredadores, clima, comida.', { k: 1 }],
          ['En la selección artificial quien escoge es una persona, según lo que le conviene.', { k: 2 }],
          ['Un agricultor guarda semillas solo de sus tomates más grandes y las siembra.', { k: 3 }],
          ['Tras muchas cosechas, casi todos sus tomates son grandes.', { k: 4 }],
          ['Así se obtuvieron las razas de perros, las vacas lecheras y el maíz de mazorca grande.', { t: 'perros, vacas lecheras, maíz' }],
          ['El mecanismo es el mismo: variación heredable y unos que dejan más hijos.', { t: 'mismo mecanismo, distinto filtro' }],
        ], 'Natural: filtra el ambiente. Artificial: escoge una persona qué individuos se reproducen.'),
        xpHaz('fichas', '¿Quién **escoge** a los que se reproducen en cada caso?', { slots: fila('cría de gallinas', 'ranas y garzas'), fichas: ['el azar', 'ambiente', 'personas', 'nadie'], meta: ['personas', 'ambiente'], alto: 96, pista: 'En uno hay alguien que decide a propósito; en el otro, un depredador que caza lo que ve.' }, 'En la cría escogen las personas; entre ranas y garzas filtra el ambiente.')]],
      'Las pruebas': [['Paso a paso: leer las capas de roca',
        xpMira('dibujo', 'Las rocas guardan la historia de la vida **en orden**: hay que saber leerlas.', { dib: capas, v: { k: 0, f: 0, t: '' }, alto: 188 }, [
          ['Un fósil es el resto o la huella de un ser vivo, conservado en la roca.', { t: 'fósil: resto en la roca' }],
          ['Las capas se depositan una sobre otra: la de abajo es la más antigua.', { f: 1, t: '' }],
          ['En la capa más honda hay peces con aletas.', { k: 1 }],
          ['Más arriba aparece un pez cuyas aletas ya tienen huesos de pata.', { k: 2 }],
          ['Y más arriba, un anfibio con cuatro patas completas.', { k: 3 }],
          ['Las capas muestran el orden del cambio, con formas intermedias entre un grupo y otro.', { t: 'de abajo hacia arriba: el cambio' }],
        ], 'En las capas de roca, lo de abajo es más antiguo; los fósiles intermedios muestran el cambio.'),
        xpHaz('fichas', 'Pon cada fósil en su capa: **abajo** va el más antiguo.', { slots: [{ x: 216, y: 28, w: 168, h: 36, et: 'arriba', ex: -150, ey: 5 }, { x: 216, y: 74, w: 168, h: 36, et: 'en medio', ex: -150, ey: 5 }, { x: 216, y: 120, w: 168, h: 36, et: 'abajo', ex: -150, ey: 5 }],
          fichas: ['reptil con plumas', 'ave', 'reptil'], meta: ['ave', 'reptil con plumas', 'reptil'], alto: 146, pista: 'La forma intermedia va entre el grupo del que viene y el grupo al que se parece.' }, 'Reptil abajo, reptil con plumas en medio y ave arriba: la forma intermedia queda entre los dos.')],
      ['Huesos y ADN: medir el parentesco',
        xpMira('dibujo', 'Segunda prueba: **comparar cuerpos**. Fíjate en los huesos, no en la forma de afuera.', { dib: huesos, v: { k: 0, h: 0, t: '' }, alto: 190 }, [
          ['Compara el brazo de una persona, la aleta de una ballena y el ala de un murciélago.', { k: 3 }],
          ['Por fuera no se parecen y sirven para cosas distintas.', { t: 'agarrar · nadar · volar' }],
          ['Por dentro tienen los mismos huesos en el mismo orden: uno, luego dos, luego los dedos.', { h: 1, t: '' }],
          ['Eso se explica si los tres heredaron ese esqueleto de un antepasado común.', { t: 'mismo plan: antepasado común' }],
          ['Son estructuras homólogas: mismo origen, aunque hoy tengan usos distintos.', { t: 'homólogas: mismo origen' }],
        ], 'Estructuras homólogas: mismos huesos con usos distintos. Señalan un antepasado común.'),
        xpMira('dibujo', 'Tercera prueba: **comparar el ADN**. Entre más parecido, más cercano el parentesco.', { dib: adn, v: { k: 0, d: 0, n: 0, t: '' }, alto: 174 }, [
          ['El ADN también guarda la historia. Se compara el mismo gen en tres especies.', { k: 3 }],
          ['Se marcan las letras distintas respecto a la especie A.', { d: 1 }],
          ['Entre A y B solo cambia una letra. Entre A y C cambian cuatro.', { n: 1 }],
          ['Menos diferencias: se separaron hace menos tiempo y son parientes más cercanos.', { t: 'menos diferencias: más cercanas' }],
          ['Fósiles, huesos y ADN son pruebas independientes y cuentan la misma historia.', { t: 'tres pruebas, una historia' }],
        ], 'Entre menos diferencias en el ADN, más reciente el antepasado común de dos especies.'),
        xpHaz('dibujo', 'Cuenta cuántas letras de las especies **2** y **3** son distintas de las de la especie **1**.', { dib: cuentaAdn, v: { b: 0, c: 0 }, metas: { b: dif(SEQ[0], SEQ[1]).length, c: dif(SEQ[0], SEQ[2]).length }, alto: 232,
          manijas: [{ k: 'b', min: 0, max: 8, paso: 1, et: 'letras distintas en la especie 2' }, { k: 'c', min: 0, max: 8, paso: 1, et: 'letras distintas en la especie 3' }], pista: 'Recorre cada fila casilla por casilla comparándola con la primera.' }, 'La especie 2 difiere en menos letras: es la pariente más cercana de la 1.')]],
      'Más difícil: leer la gráfica del cambio': [['Paso a paso: el porcentaje antes y después',
        xpMira('dibujo', 'Para saber si un rasgo **se volvió más común**, se compara su porcentaje antes y después.', { dib: antesDespues, v: { k: 0, a: 0, b: 0, t: '' }, alto: 172 }, [
          ['En una playa hay 50 caracoles: 10 son rayados y 40 son lisos.', { k: 1 }],
          ['Los rayados son 10 de 50. Diez entre cincuenta es 0.2: el 20 %.', { a: 1 }],
          ['Llegan aves que ven mejor a los lisos. Quedan 8 rayados y 12 lisos.', { k: 2 }],
          ['Ahora el total es 20. Ocho entre veinte es 0.4: el 40 %.', { b: 1 }],
          ['Hay menos rayados que antes, pero son una parte mayor del grupo.', { t: 'menos individuos, mayor porcentaje' }],
          ['El porcentaje siempre se saca con el total de ese momento.', { t: 'parte ÷ total de ese momento' }],
        ], 'Porcentaje de un rasgo: los que lo tienen entre el total de ese momento.'),
        xpHaz('dibujo', 'Después de la sequía quedaron **6** ranas cafés y **18** verdes. Pon el porcentaje de cafés.', { dib: ranasPct, v: { p: 0 }, metas: { p: 25 }, alto: 176,
          manijas: [{ k: 'p', min: 0, max: 100, paso: 5, et: 'ranas cafés (%)' }], pista: 'Primero suma para saber cuántas ranas hay en total.' }, '$6 \\div 24 = 0.25$: las cafés son el 25 %.')]],
    },
    practica: {
      'Paso a paso: los cuatro pasos de la selección': ['pasos-del-proceso'],
      'Adaptación: sirve aquí, no en todas partes': ['descarta-prueba'],
      'Errores comunes: la evolución no tiene propósito': ['genero-o-cita'],
      'Huesos y ADN: medir el parentesco': ['pista-tipo'],
      'Más difícil: leer la gráfica del cambio': ['lee-escala'],
      'Paso a paso: el porcentaje antes y después': ['completa-solucion'],
      'Así lo pregunta el examen': ['caza-error'],
    },
    cierre: 'La variación heredable ya existe; el ambiente filtra y, con las generaciones, cambia la población.',
  });

  // Las simulaciones que añade este archivo son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA, js/explora-simula.js).
  for (const id of ['icf-cn-herencia-1', 'icf-cn-herencia-2', 'icf-cn-herencia-3']) {
    const n = EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
    if (n) XP_SUMA[id] = (XP_SUMA[id] || 0) + n;
  }
}
