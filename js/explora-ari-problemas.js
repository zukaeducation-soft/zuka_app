// Aritmética · «Problemas del Día a Día» contado con historias (spec 2026-12-27-aritmetica-narrada): Plymouth y el buey que pesó la
// multitud (promedio), Venecia y las cuentas de los socios (repartos), Jobra y los 27 dólares (interés simple) y Katherine Johnson
// antes del vuelo de John Glenn (varios pasos). Cada lección va con xpNarra (js/explora-molde.js), que reparte los ejercicios de
// js/courses/aritmetica-problemas.js entre las ideas. Los ejemplos son propios: no repiten los de los ejercicios, la evaluación ni
// el gimnasio. Es el último mundo del curso: por eso enlaza con lecciones de todos los demás.
{
  const H = HIS, M = SIM.modelos, N = x => Math.round(x), cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), n2 = x => Math.round(x * 100) / 100;
  const mil = x => String(N(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), milT = x => mil(x).replace(/ /g, '\\,');
  const seq = n => Array.from({ length: Math.max(0, n) }, (_, i) => i), nada = { mandos: {}, calc: () => ({}), lee: () => '', dice: () => '' };
  // Una persona con nombre propio, para que el motor no la confunda con otra.
  const gente = (nom, x, y, s, o) => H.persona(x, y, s, o).replace('data-xk="persona"', `data-xk="${nom}"`);
  const tinta = (x, y, s, cls = '') => `<text class="xt tinta ${cls}" x="${n2(x)}" y="${n2(y)}" style="text-anchor:middle">${s}</text>`;
  const letrero = (x, y, w, s, cls = '') => H.r(x - w / 2, y - 16, w, 23, 'papel', 5) + tinta(x, y, s, cls);

  // ============================================================================================== ari-problemas-1 · el buey que pesó la multitud
  // Plymouth, 1906. 787 tarjetas, cada una con su peso; el promedio es el nivel parejo de todas.
  const buey = (x, y, s, nom = 'buey') => H.g(x, y, s, H.e(6, 1, 66, 5, 'sombra') + H.r(-40, -30, 11, 30, 'tronco', 3) + H.r(34, -30, 11, 30, 'tronco', 3)
    + H.p('M-60 -62 Q-70 -50 -66 -30', 'li grueso') + H.p('M-62 -64 Q-36 -74 6 -70 Q28 -78 46 -70 L52 -36 Q30 -20 -2 -22 Q-40 -18 -60 -32 Z', 'barro2') + H.p('M-62 -44 Q-20 -30 50 -44 L52 -36 Q30 -20 -2 -22 Q-40 -18 -60 -32 Z', 'velo')
    + H.p('M-34 -70 Q-12 -76 -6 -66 Q-10 -46 -26 -48 Q-42 -54 -34 -70 Z', 'papel') + H.r(-54, -32, 12, 32, 'barro2', 3) + H.r(20, -32, 12, 32, 'barro2', 3) + H.r(-54, -6, 12, 6, 'negro', 2) + H.r(20, -6, 12, 6, 'negro', 2)
    + H.p('M40 -74 Q56 -88 72 -80 L88 -58 Q88 -46 76 -46 L52 -50 Z', 'barro2') + H.e(82, -53, 9, 7, 'barro') + H.c(85, -54, 1.6, 'negro') + H.c(67, -69, 2.4, 'negro') + H.p('M54 -78 Q44 -84 40 -76 Q46 -70 55 -73 Z', 'barro2') + H.p('M58 -81 Q54 -96 68 -100 Q62 -90 67 -81 Z', 'papel'), 0, nom);
  const cordero = (x, y, s, nom) => H.g(x, y, s, H.r(-10, -8, 4, 8, 'negro', 1) + H.r(7, -8, 4, 8, 'negro', 1) + [[-9, -14, 8], [0, -17, 9], [9, -14, 8], [-4, -11, 8], [6, -10, 7]].map(q => H.c(...q, 'papel')).join('') + H.e(18, -18, 6, 5, 'gris2') + H.c(20, -19, 1.2, 'papel') + H.p('M13 -21 L8 -19 L13 -17 Z', 'gris2'), 0, nom);
  const gallina = (x, y, s, nom) => H.g(x, y, s, H.p('M-22 -2 Q-24 10 0 10 Q24 10 22 -2 Z', 'barro2') + H.p('M-20 -4 Q-26 -20 -20 -24 Q-10 -14 2 -14 L8 -26 Q14 -30 17 -24 L18 -6 Q10 2 -4 2 Q-16 2 -20 -4 Z', 'papel') + H.p('M9 -26 Q8 -32 12 -30 Q14 -34 16 -29 Q19 -31 18 -25 Z', 'rojo') + H.p('M17 -23 L24 -20 L17 -18 Z', 'oro') + H.c(14, -23, 1.4, 'negro') + H.p('M-8 -9 Q0 -3 8 -9 Q4 0 -4 -1 Z', 'gris'), 0, nom);
  const cinta = () => H.l(0, 8, 340, 8, 'li fino') + seq(17).map(i => H.p(`M${4 + i * 20} 8 H${18 + i * 20} L${11 + i * 20} 20 Z`, ['oro', 'rojo', 'azul', 'lima'][i % 4])).join('');

  const OPINA = [['950', 196], ['1 300', 238], ['1 120', 280], ['1 400', 322]];
  M['nr-pb-feria'] = {
    alto: 184, v: { t: 0, num: 0, g: 0, q: 0, med: 0, prom: 0, real: 0, mal: 0 }, ...nada,
    dib(v) {
      let s = H.noche(184) + H.suelo(146, 184) + cinta() + H.g(82, 164, 1, H.r(-74, -4, 148, 8, 'gris') + H.r(-74, 4, 148, 6, 'gris2'), 0, 'tarima') + buey(74, 160, 0.92);
      const pub = 1 - v.g;
      s += H.f(pub, OPINA.map(([p, x], i) => H.g(x, 180, 1, H.persona(0, 0, 0.84, { tela: i % 3 + 1, piel: i % 2 + 1, pelo: ['gorro', 'corto', 'largo', 'barba'][i], mano: [2, -34 - 52 * v.t] }) + H.f(v.t, H.r(-19, -98, 40, 24, 'papel', 4) + H.f(v.num, tinta(1, -81, p, 's'), `n${i}`), `tar${i}`), 0, `pub${i}`)).join(''), 'publico');
      s += H.f(v.g, gente('galton', 296, 180, 1.15, { tela: 3, pelo: 'barba', mano: [-20, -36] }) + H.g(232, 160, 1, seq(9).map(i => H.r(-24 + (i % 2) * 3, -4 - i * 5, 46, 4, i % 3 ? 'papel' : 'gris', 1)).join('') + H.t(0, 16, '787 tarjetas', 's hm'), 0, 'monton'), 'galton');
      s += H.f(v.q, H.t(170, 48, '¿cuánto pesa?', 'B ho'), 'duda');
      s += H.f(v.med, H.t(20, 44, 'la tarjeta del medio', 'hm', 'start') + H.t(320, 44, '1 208 libras', 'ha', 'end'), 'med');
      s += H.f(v.prom, H.t(232, 57, 'promedio', 's hm') + H.t(232, 88, '1 197', 'B hl'), 'prom');
      s += H.f(v.real, letrero(78, 178, 108, 'pesó 1 197', 'b'), 'real') + H.f(v.mal, H.t(304, 53, 'publicó', 's hm') + H.t(304, 84, '1 198', 'B hr'), 'mal');
      return s;
    },
  };
  // Dos montones de monedas de un penique: pasar de uno a otro no cambia lo que hay entre los dos.
  M['nr-pb-peniques'] = {
    alto: 180, v: { p: 0 },
    mandos: { p: { et: 'Monedas que pasan', min: 0, max: 9, paso: 1, cara: 'v', en: v => [122, 146 - (11 - v.p) * 10 - 12], de: (x, y) => 11 - (134 - y) / 10 } },
    calc: v => ({ a: 11 - v.p, b: 3 + v.p }),
    dib(v) {
      const pila = (x, k, nom) => seq(Math.ceil(k - 0.01)).map(i => H.g(x, 146 - i * 10, 1, H.r(-22, -9, 44, 9, 'barro2', 4) + H.r(-22, -9, 44, 4, 'barro', 3), 0, `${nom}${i}`)).join('');
      return H.noche(180) + H.suelo(146, 180) + gente('emma', 60, 170, 1.15, { tela: 2, pelo: 'largo', mano: [24, -34] }) + gente('tom', 282, 170, 1.15, { tela: 3, piel: 2, pelo: 'gorro', mano: [-24, -34] })
        + pila(122, 11 - v.p, 'a') + pila(220, 3 + v.p, 'b') + H.t(122, 166, N(11 - v.p), 'b ho') + H.t(220, 166, N(3 + v.p), 'b ho');
    },
    lee: (v, c) => `$${c.a} + ${c.b} = 14$`, dice: v => `Pasaron ${N(v.p)}. Entre los dos sigue habiendo 14 peniques.`,
  };
  // Torres: lo que dijo cada persona, en libras. La línea es el nivel parejo que se busca.
  const TY = q => 152 - q * 10.5, KS = ['a', 'b', 'c', 'd', 'e'];
  M['nr-pb-torres'] = {
    alto: 180, v: { n: 4, a: 2, b: 9, c: 7, d: 6, e: 0, lv: 0 },
    mandos: { lv: { et: 'El nivel', min: 1, max: 12, paso: 0.5, cara: 'v', en: v => [320, TY(v.lv)], de: (x, y) => (152 - y) / 10.5 } },
    calc(v) { const h = KS.slice(0, v.n).map(k => v[k]); return { so: h.reduce((s, q) => s + Math.max(0, q - v.lv), 0), fa: h.reduce((s, q) => s + Math.max(0, v.lv - q), 0) }; },
    dib(v) {
      const n = N(v.n), p = 288 / n, w = Math.min(44, p - 12);
      let s = H.noche(180) + H.suelo(152, 180);
      KS.slice(0, n).forEach((k, i) => {
        const x = 12 + p * (i + 0.5) - w / 2, q = v[k], c = v.lv > 0 ? Math.min(q, v.lv) : q;
        s += H.g(x, 0, 1, H.r(0, TY(c), w, c * 10.5, 'azul', 3) + (q > c + 0.01 ? H.r(0, TY(q), w, (q - c) * 10.5, 'fuego', 3) : '') + (v.lv > q + 0.01 ? H.r(0, TY(v.lv), w, (v.lv - q) * 10.5, 'velo2', 3) : '')
          + seq(Math.ceil(q) - 1).map(j => H.l(0, TY(j + 1), w, TY(j + 1), 'lin fino')).join('') + H.t(w / 2, 170, N(q), 'b'), 0, `torre${i}`);
      });
      return s + H.f(v.lv > 0 ? 1 : 0, H.l(8, TY(v.lv), 308, TY(v.lv), 'lil'), 'nivel');
    },
    lee: (v, c) => `$\\text{sobra } ${n2(c.so)} \\quad \\text{falta } ${n2(c.fa)}$`,
    dice: (v, c) => (c.so > c.fa ? 'A las altas todavía les sobra: el nivel puede subir.' : c.so < c.fa ? 'No alcanza para llenar los huecos: el nivel está muy arriba.' : 'Lo que sobra llena justo lo que falta.'),
  };
  // Corderos sobre columnas tan altas como su peso. s: se ve la suma.
  const CY = q => 160 - q * 1.6;
  M['nr-pb-corral'] = {
    alto: 184, v: { n: 5, a: 40, b: 40, c: 40, d: 40, e: 40, x: 0, r: '' }, ...nada,
    dib(v) {
      const p = 316 / 5, w = 46;
      return H.noche(184) + H.suelo(160, 184) + KS.map((k, i) => {
        const o = i < v.n ? 1 : i === N(v.n) ? 1 : 0, q = v[k], x = 12 + p * (i + 0.5);
        return q < 1 || !o ? '' : H.f(1, H.r(x - w / 2, CY(q), w, q * 1.6, i === 4 && v.x > 0.5 ? 'fuego' : 'azul', 4) + cordero(x - 4, CY(q), 1.05, `cor${i}`) + H.t(x, 176, N(q), 'b'), `col${i}`);
      }).join('') + H.t(170, 24, v.r, 'ho');
    },
  };
  // Romana: los corderos cuelgan a la izquierda y la pesa corre por el brazo marcado.
  M['nr-pb-romana'] = {
    alto: 184, v: { c: 50, tot: 210, n: 6 },
    mandos: { c: { et: 'La pesa', min: 0, max: 300, paso: 10, cara: 'h', en: v => { const a = cl((v.tot - v.c) * 0.0009, -0.1, 0.1), L = 14 + v.c * 0.7; return [92 + L * Math.cos(a), 62 - L * Math.sin(a) + 20]; }, de: x => (x - 106) / 0.7 } },
    calc: () => ({}),
    dib(v) {
      const a = cl((v.tot - v.c) * 0.0009, -0.1, 0.1), g = -a * 180 / Math.PI, yl = 62 + 44 * Math.sin(a), xl = 92 - 44 * Math.cos(a);
      let s = H.noche(184) + H.suelo(160, 184) + H.r(88, 24, 8, 138, 'tronco', 3) + H.r(66, 158, 52, 8, 'tronco', 3);
      s += H.g(92, 62, 1, H.r(-50, -4, 276, 8, 'gris', 4) + seq(7).map(i => H.l(14 + i * 35, -4, 14 + i * 35, -11) + H.t(14 + i * 35, -16, i * 50, 's hm')).join('') + H.c(0, 0, 6, 'oro'), g, 'brazo');
      s += H.g(xl, yl, 1, H.l(0, 0, -34, 62) + H.l(0, 0, 34, 62) + H.r(-40, 62, 80, 6, 'barro2', 2) + seq(N(v.n)).map(i => cordero(-26 + (i % 3) * 22, 62 - Math.floor(i / 3) * 19, 0.72, `rc${i}`)).join(''), 0, 'plato');
      const L = 14 + v.c * 0.7;
      return s + H.g(92 + L * Math.cos(a), 62 - L * Math.sin(a), 1, H.l(0, 0, 0, 12, 'li') + H.c(0, 20, 15, 'gris2'), 0, 'pesa') + H.t(228, 142, `marca ${N(v.c)} kilos`, 'b ho');
    },
    lee: v => `$\\text{suma} = ${N(v.c)}$`,
    dice: v => (v.c < v.tot ? 'El plato todavía cae: los corderos pesan más que eso.' : v.c > v.tot ? 'Ahora cae el brazo: marcaste de más.' : 'La romana queda quieta.'),
  };
  // Gallinas y los huevos de una semana, en columnas. m: la meta (el nivel que se quiere).
  const EY = q => 122 - q * 9.4;
  M['nr-pb-huevos'] = {
    alto: 184, v: { n: 4, a: 6, b: 3, c: 4, d: 0, e: 0, m: 0, q: 1, tope: 0 },
    mandos: { e: { et: 'Huevos de la quinta', min: 0, max: 10, paso: 1, cara: 'v', en: v => [317, EY(v.e) - 2], de: (x, y) => (120 - y) / 9.4 } },
    calc: v => ({ s: KS.slice(0, N(v.n)).reduce((t, k) => t + v[k], 0) }),
    dib(v) {
      const n = N(v.n), p = 290 / n;
      return H.noche(184) + H.suelo(150, 184) + KS.slice(0, n).map((k, i) => {
        const x = 10 + p * (i + 0.5);
        return H.f(1, gallina(x, 156, 1, `gal${i}`) + seq(Math.ceil(v[k] - 0.01)).map(j => H.g(x, EY(j) - 4, 1, H.e(0, 0, 7.6, 4.7, 'papel') + H.e(-2, -1.4, 2.4, 1.2, 'blanco'), 0, `h${i}-${j}`)).join('')
          + H.t(x, 180, v[k] > 0.5 ? N(v[k]) : '?', `b ${v[k] > 0.5 ? '' : 'ho'}`), `nido${i}`);
      }).join('') + H.f(v.m > 0 ? 1 - v.tope : 0, H.l(8, EY(v.m) + 1, 300, EY(v.m) + 1, 'lil pun') + H.t(10 + p, EY(v.m) - 5, `meta ${N(v.m)}`, 's hl'), 'meta') + H.f(v.tope, H.l(8, EY(7) + 1, 332, EY(7) + 1, 'lir pun') + H.t(330, EY(7) - 5, 'uno al día', 's hr', 'end'), 'tope');
    },
    lee: (v, c) => `$\\text{suma} = ${c.s}$`, dice: (v, c) => (v.e ? `Con ${N(v.e)}, las cinco promedian ${n2(c.s / 5)}.` : 'Sube la columna de la quinta gallina.'),
  };
  // Baja un cordero de 5: el bloque es lo que pesan los cuatro que quedan, ya nivelado.
  M['nr-pb-baja'] = {
    alto: 184, v: { w: 20, m: 38 },
    mandos: { w: { et: 'Peso del que baja', min: 10, max: 60, paso: 2, cara: 'v', en: v => [292, CY(v.w)], de: (x, y) => (160 - y) / 1.6 } },
    calc: v => ({ r: (200 - v.w) / 4 }),
    dib(v, K, c) {
      return H.noche(184) + H.suelo(160, 184) + H.r(20, CY(c.r), 184, c.r * 1.6, 'azul', 4) + [1, 2, 3].map(i => H.l(20 + i * 46, CY(c.r), 20 + i * 46, 160, 'lin')).join('') + seq(4).map(i => cordero(40 + i * 46, CY(c.r), 1, `q${i}`)).join('')
        + H.r(238, CY(v.w), 46, v.w * 1.6, 'fuego', 4) + cordero(257, CY(v.w), 1, 'sale') + H.l(12, CY(v.m), 212, CY(v.m), 'lil pun') + H.t(112, 176, 'los cuatro que quedan', 's hm') + H.t(262, 176, 'el que baja', 's hm') + H.t(112, 146, `promedio ${n2(c.r)}`, 'b');
    },
    lee: (v, c) => `$200 - ${N(v.w)} = ${200 - N(v.w)} \\quad \\tfrac{${200 - N(v.w)}}{4} = ${n2(c.r)}$`,
    dice: (v, c) => `Si pesaba ${N(v.w)} kilos, los cuatro promedian ${n2(c.r)}. Meta: ${v.m}.`,
  };
  // El jurado de la feria: el ancho es lo que pesa cada nota; el alto, la nota (de 0 a 10).
  const PY = q => 148 - q * 11, PX = p => 30 + p * 2.7;
  M['nr-pb-jurado'] = {
    alto: 184, v: { p: 70, x: 8, y: 5, fin: 0, meta: 0 },
    mandos: { p: { et: 'Lo que pesa la carne', min: 10, max: 90, paso: 10, cara: 'h', en: v => [PX(v.p), 126], de: x => (x - 30) / 2.7 } },
    calc: v => ({ f: (v.p * v.x + (100 - v.p) * v.y) / 100 }),
    dib(v, K, c) {
      return H.noche(184) + H.suelo(148, 184) + H.g(0, 0, 1, H.r(30, PY(v.x), v.p * 2.7, v.x * 11, 'fuego', 3) + H.t((30 + PX(v.p)) / 2, PY(v.x) - 8, N(v.x), 'b') + H.t(30, 168, `carne ${N(v.p)} %`, 'ho', 'start'), 0, 'carne')
        + H.g(0, 0, 1, H.r(PX(v.p), PY(v.y), 270 - v.p * 2.7, v.y * 11, 'azul', 3) + H.t((300 + PX(v.p)) / 2, PY(v.y) - 8, N(v.y), 'b') + H.t(300, 168, `estampa ${N(100 - v.p)} %`, 'ha', 'end'), 0, 'estampa')
        + H.f(v.fin, H.l(22, PY(c.f), 308, PY(c.f), 'lil') + H.t(334, PY(c.f) + 5, n2(c.f), 'b hl', 'end'), 'final') + H.f(v.meta ? 1 : 0, H.l(22, PY(v.meta), 308, PY(v.meta), 'lib pun') + H.t(300, PY(v.meta) - 6, `meta ${v.meta}`, 's', 'end'), 'meta');
    },
    lee: (v, c) => `$${v.x} \\cdot ${n2(v.p / 100)} + ${v.y} \\cdot ${n2(1 - v.p / 100)} = ${n2(c.f)}$`, dice: (v, c) => `La nota final va en ${n2(c.f)}.`,
  };
  // Dos grupos sobre un tablón: cada grupo carga según cuántas personas trae. El apoyo es el promedio de todos.
  const BX = q => 30 + (q - 950) / 300 * 280;
  M['nr-pb-tablon'] = {
    alto: 184, v: { x: 1100 },
    mandos: { x: { et: 'El apoyo', min: 1000, max: 1200, paso: 10, cara: 'h', en: v => [BX(v.x), 138], de: x => (x - 30) / 280 * 300 + 950 } },
    calc: v => ({ t: 15 * (1000 - v.x) + 5 * (1200 - v.x) }),
    dib(v, K, c) {
      const f = BX(v.x), g = cl(c.t * 0.004, -7, 7), cara = (x, y, i, t) => H.c(x, y - 11, 5, i % 2 ? 'piel2' : 'piel1') + H.p(`M${x - 7} ${y} Q${x - 7} ${y - 7} ${x} ${y - 7} Q${x + 7} ${y - 7} ${x + 7} ${y} Z`, t);
      const grupo = (q, k, col, t) => seq(k).map(i => cara(BX(q) - f + (i % col - (col - 1) / 2) * 15, -5 - Math.floor(i / col) * 18, i, t)).join('');
      return H.noche(184) + H.suelo(158, 184) + H.p(`M${f} 108 L${f - 17} 158 H${f + 17} Z`, 'oro') + H.g(f, 104, 1, H.r(22 - f, -4, 306, 8, 'barro2', 3) + grupo(1000, 15, 5, 'tela1') + grupo(1200, 5, 5, 'tela3'), g, 'tablon')
        + H.t(BX(1000), 22, '15 dicen 1 000', 's ha') + H.t(BX(1200) - 6, 22, '5 dicen 1 200', 's hl') + H.t(f, 176, mil(v.x), 'b ho');
    },
    lee: v => `$\\text{apoyo en } ${milT(v.x)}$`, dice: (v, c) => (c.t < 0 ? 'Se hunde el lado de los quince.' : c.t > 0 ? 'Se hunde el lado de los cinco.' : 'El tablón queda quieto.'),
  };
  // El pulso de cinco minutos de carrera, uno por corazón.
  const LY = q => 158 - (q - 80) * 1.7, LX = i => 44 + i * 60, PUL = [96, 112, 124, 128];
  M['nr-pb-pulso'] = {
    alto: 184, v: { z: 100 },
    mandos: { z: { et: 'El quinto minuto', min: 90, max: 150, paso: 5, cara: 'v', en: v => [LX(4) + 30, LY(v.z)], de: (x, y) => 80 + (158 - y) / 1.7 } },
    calc: v => ({ m: (460 + v.z) / 5 }),
    dib(v, K, c) {
      const co = (x, y, nom, cls) => H.g(x, y, 1, H.p('M0 11 Q-15 0 -10 -7 Q-5 -13 0 -5 Q5 -13 10 -7 Q15 0 0 11 Z', cls), 0, nom), P = [...PUL, v.z];
      return H.noche(184) + H.l(20, LY(120), 320, LY(120), 'lil pun') + H.t(22, LY(120) - 6, 'meta 120', 's hl', 'start') + H.p(`M${P.map((q, i) => `${LX(i)} ${n2(LY(q))}`).join(' L')}`, 'lir') + P.map((q, i) => co(LX(i), LY(q), `co${i}`, i === 4 ? 'fuego' : 'rojo') + H.t(LX(i), LY(q) + 27, N(q), i === 4 ? 'b ho' : 's')).join('') + H.t(170, 178, 'minuto 1, 2, 3, 4 y 5', 's hm');
    },
    lee: (v, c) => `$\\text{promedio} = ${n2(c.m)}$`, dice: (v, c) => `Con ${N(v.z)} latidos en el quinto, el promedio va en ${n2(c.m)}.`,
  };
  const pez = (x, y, rot, nom, cls) => H.g(x, y, 1, H.p('M-13 0 Q0 -9 14 0 Q0 9 -13 0 Z M-11 0 L-21 -7 V7 Z', cls) + H.c(8, -1.6, 1.4, 'negro'), rot, nom);
  M['nr-pb-v1'] = hisVueltas([
    () => H.suelo(150, 180) + H.c(270, 46, 20, 'oro') + H.p('M34 62 Q34 44 54 46 Q60 28 82 34 Q98 26 108 44 Q126 44 124 62 Z', 'gris') + seq(6).map(i => H.l(44 + i * 14, 72, 40 + i * 14, 84, 'lia fino')).join('') + [40, 62, 30, 74, 52, 44, 68, 36, 58, 50].map((h, i) => H.r(36 + i * 27, 150 - h * 0.7, 18, h * 0.7, 'azul', 2)).join('') + H.l(28, 114, 312, 114, 'lil'),
    () => [[-30, -14], [22, -24], [30, 12], [-14, 22], [6, -34], [-36, 10], [12, 28]].map(([a, b]) => H.c(214 + a, 66 + b, 2.6, 'oro')).join('') + H.c(214, 66, 7, 'faro') + H.c(214, 66, 4, 'blanco') + H.suelo(150, 180) + H.g(96, 128, 1, H.r(-44, -9, 78, 18, 'gris', 4) + H.r(30, -11, 10, 22, 'gris2', 3), -32, 'telescopio') + H.p('M92 132 L70 168 M98 132 L120 168', 'lig grueso') + gente('astro', 40, 172, 1.05, { tela: 2, pelo: 'gorro', mano: [18, -36] }),
    () => [0, 1, 2].map(i => H.r(20 + i * 30, 34 + i * 12, 70, 96, 'gris2', 8) + H.r(25 + i * 30, 41 + i * 12, 60, 78, 'hueco', 4) + seq(9).map(k => H.c(30 + i * 30 + (k * 17 + i * 11) % 50, 46 + i * 12 + (k * 23 + i * 7) % 66, 1.2, 'luz')).join('')).join('') + H.t(196, 92, '=', 'B ho') + H.r(222, 34, 86, 118, 'gris2', 10) + H.r(228, 42, 74, 98, 'agua2', 5) + H.c(282, 60, 9, 'luna') + H.p('M228 140 L252 96 L268 118 L282 104 L302 140 Z', 'piedra2'),
    () => [[70, 60, 12], [120, 44, 2], [112, 88, 8], [168, 70, 4], [66, 112, 0], [160, 118, 6], [216, 46, 9], [222, 96, 3], [272, 72, 6], [212, 142, 5], [118, 146, 10]].map(([x, y, a], i) => pez(x, y, a, `pez${i}`, i === 7 ? 'oro' : 'azul')).join('') + seq(6).map(i => H.c(300 - i * 9, 30 + i * 5, 2, 'brillo')).join(''),
  ]);

  xpNarra('ari-problemas-1', {
    historia: simMira('nr-pb-feria', 'Esta es la historia de un buey al que lo pesó **una multitud**, sin tocarlo.', {}, [
      ['Plymouth, Inglaterra, 1906. En la feria ganadera hay un buey enorme.', {}],
      ['Por seis peniques escribes en una tarjeta cuánto pesará su carne. Quien más se acerque gana.', { t: 1 }],
      ['Unos se pasan, otros se quedan cortos. Casi nadie le atina.', { num: 1 }],
      ['Francis Galton, de 84 años, estudia las tarjetas. Sirven 787, con pesos muy distintos entre sí.', { t: 0, num: 0, g: 1 }],
      ['¿Se puede sacar una sola respuesta de 787 tarjetas que no se ponen de acuerdo?', { q: 1 }],
    ], 'Muchos números, una pregunta: ¿cuál los **representa** a todos?'),
    recuerda: xpLazo('ari-operar-2', simHaz('nr-pb-peniques', 'Emma tiene **11** peniques y Tom, **3**. Que Emma le pase monedas hasta que queden **iguales**.',
      { hasta: (c, v) => v.p === 4, sol: { p: 4 }, predice: { q: '¿Cuántas le pasa?', ops: ['8', '4', '7'], bien: 1, porque: 'La diferencia es 8, pero cada moneda quita de un lado y pone en el otro: basta la mitad.' } }, 'Pasar de un lado a otro no cambia la **suma**: siguen siendo 14.')),
    ideas: [
      ['El nivel parejo', ['pb-nivela'],
        simMira('nr-pb-torres', 'Empieza con algo pequeño: cuatro personas adivinan cuántas libras pesa **una gallina**.', {}, [
          ['Dijeron 2, 9, 7 y 6. Cada torre es una respuesta.', {}],
          ['Emparéjalas. La de 9 le pasa 3 a la de 2.', { a: 5, b: 6 }],
          ['La de 7 le pasa 1. Todas quedan en 6.', { a: 6, c: 6 }],
          ['Ese nivel parejo se llama promedio.', { lv: 6 }, '$\\text{promedio} = 6$'],
          ['El atajo: juntar todo y repartir en partes iguales.', { a: 2, b: 9, c: 7 }, '$\\tfrac{2 + 9 + 7 + 6}{4} = \\tfrac{24}{4} = 6$'],
        ], '**Promedio**: el nivel parejo. Se suma todo y se divide entre cuántos son.'),
        simHaz('nr-pb-torres', 'Ahora son cinco respuestas: **3, 4, 12, 5 y 6**. Mueve la línea hasta que lo que sobra llene justo lo que falta.',
          { v: { n: 5, a: 3, b: 4, c: 12, d: 5, e: 6, lv: 2 }, hasta: (c, v) => v.lv === 6, sol: { lv: 6 }, predice: { q: '¿Dónde quedará el nivel?', ops: ['5', '6', '7.5'], bien: 1, porque: '7.5 es la mitad entre 3 y 12, pero solo hay una torre alta. 30 ÷ 5 = 6.' } }, 'El promedio cuenta **todas** las torres, no solo la más baja y la más alta.')],
      ['La suma escondida', ['pb-suma-total', 'pb-cual-promedio'],
        simMira('nr-pb-corral', 'En la feria también hay corderos. Alguien te dice solo esto: «los **cinco** promedian **40** kilos».', {}, [
          ['No sabes cuánto pesa cada uno. Imagina que todos pesan lo mismo.', {}],
          ['Son cinco columnas de 40. Entre todos hay 200 kilos.', { r: 'juntos: 200 kilos' }, '$5 \\cdot 40 = 200$'],
          ['De verdad pesaban 35, 48, 40, 32 y 45.', { a: 35, b: 48, c: 40, d: 32, e: 45 }],
          ['Súmalos: otra vez 200. El promedio guarda la suma.', { r: 'juntos: 200 kilos, igual' }, '$35 + 48 + 40 + 32 + 45 = 200$'],
        ], 'Promedio · cantidad = **suma** de todos.'),
        xpLazo('ari-operar-3', simHaz('nr-pb-romana', '**Seis** corderos promedian **35** kilos; el más pesado llega a 50. Corre la pesa hasta equilibrarlos.',
          { hasta: (c, v) => v.c === 210, sol: { c: 210 }, predice: { q: '¿Cuánto pesan juntos?', ops: ['300', '210', '260'], bien: 1, porque: '6 · 35 = 210. El de 50 ya está contado dentro del promedio.' } }, 'Con el promedio y la cantidad ya tienes el total: no hace falta más.'))],
      ['El dato que falta', ['pb-falta-dato'],
        simMira('nr-pb-huevos', 'Otro premio de la feria: cuatro gallinas que **promedien 5** huevos por semana. Falta contar la cuarta.', {}, [
          ['Las tres primeras pusieron 6, 3 y 4 huevos.', {}],
          ['Para promediar 5 entre cuatro, deben sumar 20.', { m: 5 }, '$4 \\cdot 5 = 20$'],
          ['Ya hay 13. Faltan 7.', { d: 7 }, '$20 - 13 = 7$'],
          ['¿Y para promediar 6? Harían falta 24 y a la cuarta le tocarían 11.', { m: 6, d: 11 }, '$24 - 13 = 11$'],
          ['Imposible: una gallina pone más o menos un huevo al día. Siete por semana.', { tope: 1 }],
        ], 'Lo que falta = lo que **debe sumar** todo menos lo que ya hay.'),
        simHaz('nr-pb-huevos', 'Cuatro gallinas pusieron **2, 5, 3 y 4**. Sube la quinta columna hasta que las cinco promedien **4**.',
          { v: { n: 5, a: 2, b: 5, c: 3, d: 4, e: 0, m: 4 }, hasta: (c, v) => v.e === 6, sol: { e: 6 }, predice: { q: '¿Cuántos debe poner la quinta?', ops: ['4', '5', '6'], bien: 2, porque: 'Con 4 no alcanza: tiene que tapar lo que les falta a las otras. 20 − 14 = 6.' } }, 'La última no pone el promedio: pone **lo que falta** para la suma.')],
      ['Alguien entra o sale', ['pb-entra-sale'],
        simMira('nr-pb-corral', 'Al corral entra **un cordero más**. ¿Se puede saber cuánto pesa sin subirlo a la romana?', { n: 3, a: 40, b: 40, c: 40, d: 0, e: 0 }, [
          ['Había tres y promediaban 40. Sumaban 120.', { r: 'antes: 120' }, '$3 \\cdot 40 = 120$'],
          ['Entra otro. Los cuatro promedian 45.', { n: 4, a: 45, b: 45, c: 45, d: 45, r: '' }],
          ['Ahora la suma es 180.', { r: 'después: 180' }, '$4 \\cdot 45 = 180$'],
          ['Los 60 kilos de diferencia los trajo el nuevo.', { a: 40, b: 40, c: 40, d: 60, r: 'el nuevo: 60' }, '$180 - 120 = 60$'],
        ], 'Pasa los dos promedios a **sumas**. La diferencia es quien entró o salió.'),
        simHaz('nr-pb-baja', 'Cinco corderos promediaban **40**. Baja uno y los que quedan promedian **38**. Encuentra su peso.',
          { hasta: (c, v) => v.w === 48, sol: { w: 48 }, predice: { q: '¿Cuánto pesaba?', ops: ['2', '42', '48'], bien: 2, porque: 'Antes: 5 · 40 = 200. Después: 4 · 38 = 152. Se fueron 48. Los promedios no se restan.' } }, 'Se restan las **sumas**, no los promedios.')],
      ['Cuando uno pesa más', ['pb-ponderado'],
        simMira('nr-pb-jurado', 'El jurado pone dos notas al buey: **carne** y **estampa**. No valen lo mismo.', {}, [
          ['El alto es la nota. El ancho, cuánto pesa: 70 % y 30 %.', {}],
          ['La carne aporta 8 por 0.70.', { x: 8.001 }, '$8 \\cdot 0.70 = 5.6$'],
          ['La estampa aporta 5 por 0.30.', { x: 8 }, '$5 \\cdot 0.30 = 1.5$'],
          ['La nota final suma los dos aportes.', { fin: 1 }, '$5.6 + 1.5 = 7.1$'],
          ['No es 6.5, la mitad. La nota ancha jala más.', {}],
        ], '**Ponderado**: cada nota por su peso en decimal, y se suman los aportes.'),
        xpLazo('alg-13', simHaz('nr-pb-jurado', 'Otro buey sacó **9** en carne y **4** en estampa. Mueve la frontera hasta que la nota final sea **8**.',
          { v: { p: 40, x: 9, y: 4, fin: 1, meta: 8 }, hasta: (c, v) => v.p === 80, sol: { p: 80 }, predice: { q: '¿Cuánto debe pesar la carne?', ops: ['50 %', '80 %', '90 %'], bien: 1, porque: 'Con 50 % da 6.5. Con 80 %: 9 · 0.80 + 4 · 0.20 = 7.2 + 0.8 = 8.' } }, 'Los pesos siempre suman 100 %: si uno crece, el otro baja.'))],
    ],
    aparece: simMira('nr-pb-v1', 'El promedio trabaja en silencio en muchos lugares.', {}, [
      ['El clima de tu ciudad es un promedio: junta el tiempo de unos treinta años.', {}],
      ['En astronomía se mide muchas veces la misma estrella y se promedia: unos errores tapan a otros.', { s: 1 }],
      ['De noche, tu celular toma varias fotos seguidas y las promedia. Así borra los puntitos.', { s: 2 }],
      ['Y en un cardumen, cada pez parece seguir el rumbo promedio de sus vecinos.', { s: 3 }],
    ], 'Promediar **borra** los errores que van para un lado y para el otro.'),
    error: simHaz('nr-pb-tablon', 'Error común: promediar promedios. **15** curiosos dijeron en promedio **1 000** libras y **5** expertos, **1 200**. Equilibra el tablón.',
      { v: { x: 1100 }, hasta: (c, v) => v.x === 1050, sol: { x: 1050 }, predice: { q: '¿Promedio de los veinte?', ops: ['1 100', '1 050', '1 150'], bien: 1, porque: '15 000 + 6 000 = 21 000, y 21 000 ÷ 20 = 1 050. El grupo grande jala más.' } }, 'Grupos distintos: junta las **sumas** y divide entre todas las personas.'),
    errorJuegos: ['pb-trampa-promedios'],
    problema: simHaz('nr-pb-pulso', 'Una corredora quiere **120** latidos por minuto en promedio. Lleva **96, 112, 124 y 128**. Sube el quinto corazón.',
      { hasta: (c, v) => v.z === 140, sol: { z: 140 }, predice: { q: '¿Cuántos en el quinto minuto?', ops: ['120', '125', '140'], bien: 2, porque: 'Deben sumar 5 · 120 = 600 y ya hay 460. Faltan 140.' } }, 'Empezó suave; el último minuto tiene que **compensar**.'),
    final: simMira('nr-pb-feria', 'De vuelta en **Plymouth**, con 787 tarjetas sobre la mesa.', { g: 1 }, [
      ['Galton mira primero la tarjeta que queda en la mitad: 1 208 libras.', { med: 1 }],
      ['Después suma las 787 y divide entre 787. El nivel parejo es 1 197.', { prom: 1 }, '$\\text{suma} \\div 787 = 1197$'],
      ['¿Y la carne del buey? Pesó 1 197 libras. Exacto.', { real: 1 }],
      ['Los que se pasaron taparon a los que se quedaron cortos.', { med: 0 }],
      ['Parece que Galton nunca lo supo: copió mal el peso y publicó 1 198.', { mal: 1 }],
    ], 'Nadie sabía la respuesta. El **promedio** de todos, sí.'),
    cierre: 'El promedio es el nivel parejo: suma entre cantidad. Por la cantidad, devuelve la suma.',
  });

  // ============================================================================================== ari-problemas-2 · el cofre de Venecia
  // Luca Pacioli, maestro de los hijos de un mercader. Los viajes, los socios y los cofres de los ejemplos son inventados.
  const ducados = (x, y, k, nom, w = 18) => H.g(x, y, 1, seq(k).map(i => H.r(-w / 2, -4 - i * 4, w, 4, i % 2 ? 'oro' : 'barro2', 1.5)).join(''), 0, nom);
  const DUENO = [['bianca', { tela: 1, pelo: 'largo' }], ['marco', { tela: 3, pelo: 'gorro', piel: 2 }], ['nina', { tela: 2, pelo: 'corto' }]], TELA = ['tela1', 'tela3', 'tela2'];
  const duena = (i, x, y, s) => gente(DUENO[i][0], x, y, s, DUENO[i][1]);
  // Cofre abierto por el frente, de x = 20 a x = 320.
  const cofre = dentro => H.r(14, 88, 312, 9, 'barro2', 3) + H.r(14, 97, 312, 50, 'barro', 3) + H.r(20, 99, 300, 44, 'hueco', 2) + dentro + H.r(160, 85, 20, 13, 'oro', 3);
  const palacio = (x, y, s, nom) => H.g(x, y, s, H.r(-46, -92, 92, 92, 'barro') + H.p('M-50 -92 H50 L44 -100 H-44 Z', 'rojo2') + seq(5).map(i => H.r(-44 + i * 19, -106, 8, 8, 'papel', 1)).join('')
    + [0, 1, 2, 3].map(i => H.p(`M${-40 + i * 21} -48 V-66 Q${-40 + i * 21} -76 ${-32 + i * 21} -82 Q${-24 + i * 21} -76 ${-24 + i * 21} -66 V-48 Z`, 'faro') + H.r(-41 + i * 21, -47, 18, 4, 'papel', 1)).join('')
    + [0, 1, 2].map(i => H.p(`M${-40 + i * 29} 0 V-20 Q${-40 + i * 29} -34 ${-29 + i * 29} -34 Q${-18 + i * 29} -34 ${-18 + i * 29} -20 V0 Z`, 'gris2')).join(''), 0, nom);
  const torre = (x, y, s) => H.g(x, y, s, H.r(-10, -104, 20, 104, 'rojo2') + H.r(-12, -112, 24, 10, 'papel', 1) + H.r(-9, -124, 18, 12, 'papel') + H.r(-6, -122, 4, 9, 'gris2') + H.r(2, -122, 4, 9, 'gris2') + H.p('M-10 -124 L0 -148 L10 -124 Z', 'verde'), 0, 'campanario');

  M['nr-pb-venecia'] = {
    alto: 184, v: { b: 0, bol: 0, cof: 0, q: 0, lib: 0, jue: 0, soc: 0, fal: 0 }, ...nada,
    dib(v) {
      const ciudad = 1 - v.lib;
      let s = H.noche(184, v.lib > 0.5 ? undefined : { luna: [316, 36] });
      s += H.f(ciudad, torre(112, 134, 0.78) + palacio(52, 134, 1, 'palacio'), 'ciudad') + H.f(ciudad, H.r(0, 134, 340, 50, 'agua2') + H.p('M0 142 Q20 138 40 142 T80 142 T120 142 T160 142 T200 142 T240 142 T280 142 T320 142 Q330 146 340 142', 'lia fino') + H.l(20, 166, 62, 166, 'lia fino') + H.l(96, 158, 130, 158, 'lia fino'), 'canal');
      s += H.f(ciudad, H.barco(196 + 60 * (1 - v.b), 146, 0.82), 'nave');
      s += H.f(ciudad, H.r(146, 160, 194, 24, 'piedra', 3) + gente('luca', 172, 178, 0.98, { tela: 3, pelo: 'corto', mano: [16, -40] }) + [['h1', 282, 1, 'corto'], ['h2', 304, 2, 'gorro'], ['h3', 326, 1, 'corto']].map(([n, x, t, pe], i) => gente(n, x, 178, 0.66, { tela: t, pelo: pe, piel: 1 + i % 2, mano: v.bol > 0.5 ? [-4, -76] : undefined })).join(''), 'muelle');
      s += H.f(v.bol * ciudad, [282, 304, 326].map((x, i) => H.g(x - 3, 125, 1, H.p('M-7 0 Q-10 -12 -3 -13 H3 Q10 -12 7 0 Z', 'oro') + H.l(-4, -13, 4, -13, 'lig'), 0, `bolsa${i}`)).join(''), 'bolsas');
      s += H.f(v.cof * ciudad, H.g(228, 178, 1, H.r(-26, -20, 52, 20, 'barro2', 3) + H.p('M-26 -22 Q-24 -40 0 -40 Q24 -40 26 -22 Z', 'barro') + H.p('M-22 -20 Q-10 -30 0 -24 Q10 -31 22 -20 Z', 'oro') + H.r(-4, -20, 8, 8, 'oro', 1), 0, 'cofrecito'), 'gana');
      s += H.f(v.q * ciudad, H.t(216, 40, '¿partes iguales?', 'b ho'), 'duda');
      // El libro de 1494 y el juego de pelota.
      s += H.f(v.lib, H.suelo(156, 184) + gente('fraile', 46, 178, 1.2, { tela: 3, pelo: 'corto', mano: [28, -34] }) + H.g(104, 156, 1.1, H.r(-40, -4, 80, 6, 'barro2', 2) + H.r(-34, 2, 5, 22, 'barro2') + H.r(29, 2, 5, 22, 'barro2') + H.g(0, -4, 1, H.p('M0 -2 Q-16 -12 -34 -6 V-32 Q-16 -38 0 -28 Q16 -38 34 -32 V-6 Q16 -12 0 -2 Z', 'papel') + H.l(0, -28, 0, -2, 'lin'), 0, 'pag'), 0, 'atril') + H.t(104, 100, '1494', 'b ho'), 'escribe');
      s += H.f(v.jue, H.r(174, 10, 156, 82, 'hueco', 6) + H.t(214, 28, 'rojos', 's hr') + H.t(290, 28, 'azules', 's ha') + H.t(214, 56, '50', 'B') + H.t(290, 56, '20', 'B') + H.t(252, 56, 'a 60', 's hm') + H.c(250, 168, 7, 'papel') + gente('rojo', 208, 176, 0.84, { tela: 1, pelo: 'corto', mano: [14, -44] }).replace(/hi tela1/g, 'hi rojo') + gente('azul', 296, 176, 0.84, { tela: 1, piel: 2, pelo: 'gorro', mano: [-14, -44] }), 'juego');
      s += H.f(v.soc, H.t(214, 82, '5 partes', 'ho') + H.t(290, 82, '2 partes', 'ho'), 'reparto');
      s += H.f(v.fal, H.t(214, 82, 'falta 1', 'hl') + H.t(290, 82, 'faltan 4', 'hl'), 'faltan');
      return s;
    },
  };
  // Dos montones de monedas; m: cuántas pone Marco. Las franjas marcan los grupos.
  M['nr-pb-socios'] = {
    alto: 180, v: { m: 3 },
    mandos: { m: { et: 'Monedas de Marco', min: 1, max: 24, paso: 1, cara: 'v', en: v => [216, 146 - v.m * 5 - 8], de: (x, y) => (138 - y) / 5 } },
    calc: () => ({}),
    dib(v) {
      const pila = (x, k, g, nom) => seq(k).map(i => H.r(x - 24, 146 - (i + 1) * 5, 48, 5, Math.floor(i / g) % 2 ? 'oro' : 'barro2', 2).replace('<rect', `<rect data-xk="${nom}${i}"`)).join('');
      return H.noche(180) + H.suelo(146, 180) + duena(0, 58, 172, 1.15) + duena(1, 284, 172, 1.15) + pila(124, 8, 2, 'mb') + pila(216, N(v.m), 5, 'mm') + H.t(124, 166, '8', 'b') + H.t(216, 166, N(v.m), 'b ho');
    },
    lee: v => `$8 \\text{ y } ${N(v.m)}$`,
    dice: v => `Hay ${Math.floor(v.m / 5)} ${Math.floor(v.m / 5) === 1 ? 'grupo' : 'grupos'} de 5${v.m % 5 ? ` y ${v.m % 5} ${v.m % 5 === 1 ? 'suelta' : 'sueltas'}` : ''}. Bianca tiene 4 grupos de 2.`,
  };
  // El cofre de tres: a, b, c son las partes; k: se ven los cortes; d: cada quien con lo suyo; r: lo que recibe.
  M['nr-pb-cofre3'] = {
    alto: 184, v: { a: 3, b: 4, c: 5, u: 6, k: 0, m: 0, d: 0, r: 0, ap: 0, si: 0, mal: 0 }, ...nada,
    dib(v) {
      const T = v.a + v.b + v.c, P = [v.a, v.b, v.c], w = 300 / T, ini = [0, v.a, v.a + v.b];
      const cel = P.map((p, i) => H.f(v.d, H.r(20 + ini[i] * w, 99, p * w, 44, TELA[i], 2), `lote${i}`)).join('') + seq(N(T)).map(i => ducados(20 + (i + 0.5) * w, 141, 6, `du${i}`, Math.min(18, w - 6))).join('')
        + H.f(v.k, seq(N(T) - 1).map(i => H.l(20 + (i + 1) * w, 99, 20 + (i + 1) * w, 143, 'lib fino')).join(''), 'cortes') + H.f(v.m, seq(N(T)).map(i => H.t(20 + (i + 0.5) * w, 112, N(v.u), 's')).join(''), 'cada');
      const X = P.map((p, i) => (1 - v.d) * [70, 170, 270][i] + v.d * (20 + (ini[i] + p / 2) * w));
      return H.noche(184) + H.suelo(147, 184) + cofre(cel) + P.map((p, i) => duena(i, X[i], 88, 0.86) + H.t(X[i] + 14, 40, N(p * (v.si > 0.5 ? v.ap : 1)), 'b ho', 'start') + H.f(v.r, H.t(X[i], 170, N(p * v.u), 'b'), `rec${i}`)).join('') + H.f(v.mal, [10, 20, 30].map((q, i) => H.t(X[i], 170, q, 'b hr')).join(''), 'mal');
    },
  };
  // El cofre de dos: se corre la división. p y q: las partes; T: ducados.
  const cofre2 = (nom, { T, p, q, paso, ini, et, rot = [`${p} partes`, `${q} partes`] }) => {
    M[`nr-pb-${nom}`] = {
      alto: 184, v: { x: ini },
      mandos: { x: { et, min: paso, max: T - paso, paso, cara: 'h', en: v => [20 + v.x / T * 300, 121], de: x => (x - 20) / 300 * T } },
      calc: v => ({ a: n2(v.x / p), b: n2((T - v.x) / q) }),
      dib(v) {
        const f = v.x / T * 300, A = cl(20 + f / 2, 46, 294), B = cl(20 + f + (300 - f) / 2, 66, 294), ax = Math.min(A, B - 60);
        return H.noche(184) + H.suelo(147, 184) + cofre(H.r(20, 99, f, 44, 'tela1', 2) + H.r(20 + f, 99, 300 - f, 44, 'tela3', 2) + seq(15).map(i => ducados(30 + i * 20, 141, 5, `du${i}`, 14)).join('') + H.l(20 + f, 97, 20 + f, 145, 'lib'))
          + duena(0, ax, 88, 0.86) + duena(1, B, 88, 0.86) + H.t(ax + 14, 40, rot[0], 's ho', 'start') + H.t(B + (B > 250 ? -14 : 14), 40, rot[1], 's ho', B > 250 ? 'end' : 'start') + H.t(Math.max(24, ax - 12), 170, N(v.x), 'b', 'start') + H.t(B, 170, N(T - v.x), 'b');
      },
      lee: (v, c) => `$\\tfrac{${N(v.x)}}{${p}} = ${c.a} \\quad \\tfrac{${N(T - v.x)}}{${q}} = ${c.b}$`,
      dice: (v, c) => (c.a < c.b ? 'Cada parte de Bianca vale menos que cada parte de Marco.' : c.a > c.b ? 'Ahora cada parte de Bianca vale más.' : 'Cada parte vale lo mismo.'),
    };
  };
  cofre2('cofre', { T: 63, p: 2, q: 5, paso: 3, ini: 33, et: 'Lo de Bianca' });
  cofre2('horas', { T: 64, p: 3, q: 5, paso: 4, ini: 48, et: 'Pago de Bianca', rot: ['9 horas', '15 horas'] });
  cofre2('revisa', { T: 96, p: 3, q: 5, paso: 3, ini: 30, et: 'Lo de Bianca' });
  // Nueve montones iguales: 2 de Bianca y 7 de Marco. u: lo que vale cada uno.
  M['nr-pb-montones'] = {
    alto: 184, v: { u: 2 },
    mandos: { u: { et: 'Cada montón', min: 1, max: 10, paso: 1, cara: 'v', en: v => [320, 146 - v.u * 9 - 4], de: (x, y) => (142 - y) / 9 } },
    calc: v => ({ m: 7 * v.u, t: 9 * v.u }),
    dib(v, K, c) {
      return H.noche(184) + H.suelo(146, 184) + seq(9).map(i => H.g((i < 2 ? 26 : 40) + i * 32, 146, 1, seq(N(v.u)).map(k => H.r(-12, -(k + 1) * 9, 24, 8.4, i < 2 ? 'tela1' : 'oro', 3)).join(''), 0, `mo${i}`)).join('')
        + H.l(12, 154, 72, 154, 'lia') + H.l(90, 154, 310, 154, 'lio') + H.t(42, 174, 'Bianca: ?', 'ha') + H.t(200, 174, `Marco: ${N(c.m)}`, 'b ho') + H.t(170, 26, 'a Marco le tocaron 42', 's hm');
    },
    lee: (v, c) => `$7 \\cdot ${N(v.u)} = ${c.m} \\quad 9 \\cdot ${N(v.u)} = ${c.t}$`, dice: (v, c) => `Si cada montón vale ${N(v.u)}, el cofre tenía ${N(c.t)}.`,
  };
  // Puertos: la base es el viaje en días; la altura, los sacos. El área es el trabajo de cada barco.
  const saco = (x, y, nom) => H.g(x, y, 1, H.p('M-7 0 Q-10 -9 -4 -11 L-2 -14 H2 L4 -11 Q10 -9 7 0 Z', 'papel'), 0, nom);
  const puertos = (v, da, db, T, u, kd, area) => {
    const x0 = 44, xa = x0 + da * kd, xb = xa + 34, e = xb + db * kd, h = q => q * u, bloque = (x, d, q, cls, nom) => H.g(0, 0, 1, H.r(x, 150 - h(q), d * kd, h(q), cls, 2) + (area ? seq(d - 1).map(i => H.l(x + (i + 1) * kd, 150 - h(q), x + (i + 1) * kd, 150, 'lin fino')).join('') : ''), 0, nom);
    return H.noche(184) + H.r(0, 150, 340, 34, 'agua2') + bloque(x0, da, v.a, 'azul', 'ba') + bloque(xb, db, T - v.a, 'oro', 'bb') + H.barco(x0 + da * kd / 2, 148 - h(v.a), 0.42).replace('data-xk="barco"', 'data-xk="nave1"') + H.barco(xb + db * kd / 2, 148 - h(T - v.a), 0.42).replace('data-xk="barco"', 'data-xk="nave2"')
      + H.t(x0 + da * kd / 2, 169, `${da} ${da === 1 ? 'día' : 'días'}`, 's') + H.t(xb + db * kd / 2, 169, `${db} días`, 's') + H.t(x0 - 6, 154 - h(v.a) / 2, N(v.a), 'b ha', 'end') + H.t(e + 6, 154 - h(T - v.a) / 2, N(T - v.a), 'b ho', 'start');
  };
  M['nr-pb-puertos'] = {
    alto: 184, v: { a: 15, s: 1, ar: 0, p: 0 }, ...nada,
    dib(v) { return puertos(v, 2, 3, 30, 4.4, 40, v.ar) + H.f(v.p, H.t(170, 26, '3 partes y 2 partes', 'b ho'), 'partes') + H.f(v.s, seq(5).map(i => saco(130 + i * 20, 30, `sa${i}`)).join('') + H.t(238, 28, '30', 'b', 'start'), 'sacos'); },
  };
  M['nr-pb-islas'] = {
    alto: 184, v: { a: 20 },
    mandos: { a: { et: 'Sacos al puerto cercano', min: 5, max: 41, paso: 1, cara: 'v', en: v => [20, 150 - v.a * 2.7], de: (x, y) => (150 - y) / 2.7 } },
    calc: v => ({ p: v.a, q: 4 * (45 - v.a) }),
    dib: v => puertos({ a: v.a }, 1, 4, 45, 2.7, 46, 1).replace(/<text[^>]*text-anchor:end[^>]*>[^<]*<\/text>/, '') + H.t(67, 146, N(v.a), 'b'),
    lee: (v, c) => `$${N(v.a)} \\cdot 1 = ${N(c.p)} \\quad ${45 - N(v.a)} \\cdot 4 = ${N(c.q)}$`,
    dice: (v, c) => (c.p < c.q ? 'El barco del puerto lejano trabaja más.' : c.p > c.q ? 'Ahora trabaja más el del puerto cercano.' : 'Los dos bloques tienen la misma área: igual trabajo.'),
  };
  // Un queso de 100 que se corta con el dedo.
  const QA = q => (q / 100 * 360 - 90) * Math.PI / 180;
  M['nr-pb-queso'] = {
    alto: 184, v: { x: 50 },
    mandos: { x: { et: 'La tajada de Bianca', min: 5, max: 95, paso: 5, cara: 'xy', en: v => [170 + 62 * Math.cos(QA(v.x)), 92 + 62 * Math.sin(QA(v.x))], de: (x, y) => { const g = (Math.atan2(y - 92, x - 170) * 180 / Math.PI + 450) % 360; return g / 3.6; } } },
    calc: v => ({ b: (100 - v.x) / 4 }),
    dib(v) {
      const a = QA(v.x), P = (r, t) => `${n2(170 + r * Math.cos(t))} ${n2(92 + r * Math.sin(t))}`, m = (QA(0) + a) / 2;
      return H.noche(184) + H.c(170, 96, 82, 'barro2') + H.c(170, 92, 80, 'oro') + H.p(`M170 92 L170 12 A80 80 0 ${v.x > 50 ? 1 : 0} 1 ${P(80, a)} Z`, 'tela1') + [[-30, 26, 6], [-50, -14, 5], [-14, 52, 4], [-38, 50, 4], [-58, 18, 3]].map(([x, y, r]) => H.c(170 + x, 92 + y, r, 'velo')).join('') + H.l(170, 92, 170, 12, 'lib') + H.l(170, 92, ...P(80, a).split(' ').map(Number), 'lib')
        + duena(0, 296, 120, 0.95) + duena(1, 40, 120, 0.95) + H.t(296, 144, '1 parte', 's ha') + H.t(296, 166, N(v.x), 'b') + H.t(40, 144, '4 partes', 's ho') + H.t(40, 166, N(100 - v.x), 'b') + H.f(0, H.t(170 + 40 * Math.cos(m), 92 + 40 * Math.sin(m), ''), 'nada');
    },
    lee: (v, c) => `$\\tfrac{${N(v.x)}}{1} = ${N(v.x)} \\quad \\tfrac{${N(100 - v.x)}}{4} = ${n2(c.b)}$`,
    dice: (v, c) => (v.x > c.b ? 'La parte de Bianca vale más que cada parte de Marco.' : v.x < c.b ? 'Ahora la parte de Bianca vale menos.' : 'Las cinco partes valen lo mismo.'),
  };
  // Un apartamento de dos cuartos, 10 y 14 m², y el arriendo en miles.
  M['nr-pb-arriendo'] = {
    alto: 184, v: { x: 480 },
    mandos: { x: { et: 'Lo que paga Leo', min: 80, max: 880, paso: 40, cara: 'h', en: v => [32 + v.x / 960 * 276, 150], de: x => (x - 32) / 276 * 960 } },
    calc: v => ({ a: v.x / 10, b: (960 - v.x) / 14 }),
    dib(v) {
      const cuarto = (x, c, cls, nom) => H.g(x, 20, 1, H.r(0, 0, c * 19, 38, cls) + seq(c - 1).map(i => H.l((i + 1) * 19, 0, (i + 1) * 19, 38, 'lin fino')).join('') + H.l(0, 19, c * 19, 19, 'lin fino'), 0, nom), f = v.x / 960 * 276;
      const cama = (x, y, cls, nom) => H.g(x, y, 1, H.r(-22, -9, 44, 18, 'papel', 3) + H.r(-8, -9, 30, 18, cls, 3) + H.r(-20, -6, 9, 12, 'gris', 2), 0, nom);
      return H.noche(184) + H.r(44, 14, 252, 50, 'gris', 3) + cuarto(50, 5, 'azul', 'cu1') + cuarto(157, 7, 'oro', 'cu2') + cama(98, 39, 'tela2', 'cama1') + cama(224, 39, 'tela3', 'cama2') + H.r(145, 34, 12, 14, 'papel') + H.t(98, 84, 'Leo: 10 m²', 'ha') + H.t(224, 84, 'Sara: 14 m²', 'ho')
        + H.r(32, 136, f, 28, 'azul', 3) + H.r(32 + f, 136, 276 - f, 28, 'oro', 3) + H.t(32, 124, `${mil(v.x)} mil`, 'b', 'start') + H.t(308, 124, `${mil(960 - v.x)} mil`, 'b', 'end');
    },
    lee: (v, c) => `$\\tfrac{${N(v.x)}}{10} = ${n2(c.a)} \\quad \\tfrac{${N(960 - v.x)}}{14} = ${n2(c.b)}$`,
    dice: (v, c) => (Math.abs(c.a - c.b) < 0.01 ? 'Cada metro cuesta lo mismo en los dos cuartos.' : c.a > c.b ? 'Leo paga más por cada metro.' : 'Sara paga más por cada metro.'),
  };
  M['nr-pb-v2'] = hisVueltas([
    () => seq(4).flatMap(f => seq(7 + f * 2).map(i => { const n = 7 + f * 2, a = Math.PI * (1 - i / (n - 1)), r = 46 + f * 20; return H.c(170 + r * Math.cos(a), 142 - r * Math.sin(a), 6.5, i / n < 0.5 ? 'azul' : i / n < 0.8 ? 'oro' : 'lima'); })).join('') + H.r(142, 128, 56, 22, 'barro2', 3) + H.l(170, 128, 170, 114, 'lib'),
    () => H.p('M170 118 Q118 82 132 54 Q148 32 170 56 Q192 32 208 54 Q222 82 170 118 Z', 'rojo') + H.p('M170 54 Q172 24 204 26', 'lir grueso') + H.p('M150 48 Q138 20 96 34', 'lir grueso') + H.p('M206 84 Q244 92 262 118', 'lir grueso') + H.p('M66 26 Q50 32 52 46 Q56 60 74 58 Q98 60 98 42 Q96 24 80 24 Q72 20 66 26 Z', 'luna') + H.p('M58 40 Q68 34 74 42 T92 40', 'lin fino') + H.t(76, 82, 'cerebro: 15 de 100', 's') + H.p('M262 114 Q250 122 254 138 Q262 152 274 142 Q266 132 276 122 Q272 110 262 114 Z', 'barro') + H.p('M302 114 Q314 122 310 138 Q302 152 290 142 Q298 132 288 122 Q292 110 302 114 Z', 'barro') + H.t(276, 170, 'riñones: 20 de 100', 's'),
    () => H.r(40, 22, 78, 136, 'gris2', 12) + H.r(46, 32, 66, 112, 'hueco', 5) + H.g(79, 78, 1, H.l(8, 16, 8, -20, 'lio grueso') + H.p('M8 -20 L-0 -20', 'lio') + H.p('M8 -20 Q22 -14 20 0', 'lio') + H.e(1, 18, 9, 7, 'oro'), 0, 'nota') + [[96, 'azul'], [58, 'oro'], [26, 'lima']].map(([w, c], i) => H.c(152, 46 + i * 42, 12, 'piel' + (1 + i % 2)) + H.r(174, 36 + i * 42, w * 1.4, 20, c, 4)).join(''),
    () => H.suelo(146, 180) + [0, 1, 2].map(i => H.casa(62 + i * 108, 146, 1.05).replace('data-xk="casa"', `data-xk="ca${i}"`)).join('') + [14, 30, 22].map((h, i) => H.p(`M${106 + i * 104} ${146 - h * 1.6} Q${98 + i * 104} ${158 - h * 1.6} ${98 + i * 104} ${168 - h * 1.6} A8 8 0 0 0 ${114 + i * 104} ${168 - h * 1.6} Q${114 + i * 104} ${158 - h * 1.6} ${106 + i * 104} ${146 - h * 1.6} Z`, 'agua')).join('') + H.r(20, 24, 300, 8, 'gris', 4) + [62, 170, 278].map(x => H.l(x, 32, x, 88, 'lia')).join(''),
  ]);

  xpNarra('ari-problemas-2', {
    historia: simMira('nr-pb-venecia', 'Vamos a **Venecia**, donde un cofre de monedas podía acabar con una amistad.', {}, [
      ['Hacia 1465, el joven Luca Pacioli enseña cuentas a los tres hijos de un mercader.', {}],
      ['Allí muchos viajes por mar se pagan entre varios. Cada socio pone lo que puede.', { bol: 1 }],
      ['El barco vuelve y vende todo. ¡Hubo ganancia!', { b: 1, cof: 1 }],
      ['Pero uno puso mucho, otro poco. ¿Partes iguales?', { q: 1 }],
    ], 'Repartir **igual** no siempre es repartir **justo**.'),
    recuerda: xpLazo('alg-12', simHaz('nr-pb-socios', 'Por cada **2** monedas de Bianca, Marco pone **5**. Bianca puso **8**. Arma el montón de Marco.',
      { hasta: (c, v) => v.m === 20, sol: { m: 20 }, predice: { q: '¿Cuántas pone Marco?', ops: ['11', '20', '16'], bien: 1, porque: '8 son 4 grupos de 2, y a Marco le van 4 grupos de 5. Sumar 3 daría 11 y rompería la razón.' } }, 'Una **razón** se mantiene multiplicando los dos lados por lo mismo.')),
    ideas: [
      ['Contar las partes', ['pb-bolsa-partes', 'pb-total-desde-parte'],
        simMira('nr-pb-cofre3', 'Imagina un cofre con **72 ducados** para tres socios. A Bianca le tocan **3** partes; a Marco, **4**; a Nina, **5**.', {}, [
          ['Primero, ¿cuántas partes hay en total? Doce.', { k: 1 }, '$3 + 4 + 5 = 12$'],
          ['Los 72 ducados caben en 12 montones iguales, de 6.', { m: 1 }, '$72 \\div 12 = 6$'],
          ['Ahora cada quien toma sus montones: 3, 4 y 5.', { d: 1 }],
          ['Salen 18, 24 y 30. Juntos vuelven a ser 72.', { r: 1 }, '$18 + 24 + 30 = 72$'],
        ], 'Suma las partes, divide el total entre esa **suma** y multiplica por cada parte.'),
        simHaz('nr-pb-cofre', 'Un cofre de **63** ducados: **2** partes para Bianca y **5** para Marco. Corre la división.',
          { hasta: (c, v) => v.x === 18, sol: { x: 18 }, predice: { q: '¿Cuánto le toca a Bianca?', ops: ['31', '21', '18'], bien: 2, porque: 'Son 2 + 5 = 7 partes, y 63 ÷ 7 = 9. A Bianca le van 2 · 9 = 18.' } }, 'Está bien repartido cuando cada parte **vale lo mismo**.'),
        simHaz('nr-pb-montones', 'Ahora no sabes el total. Bianca lleva **2** partes y Marco **7**. A Marco le tocaron **42**. Haz crecer los montones.',
          { hasta: (c, v) => v.u === 6, sol: { u: 6 }, predice: { q: '¿Cuánto había en el cofre?', ops: ['54', '44', '84'], bien: 0, porque: '42 ÷ 7 = 6 vale cada parte, y son 9 partes: 9 · 6 = 54.' } }, 'De una parte conocida sacas el valor de **un montón**, y de ahí el total.')],
      ['Lo que puso cada quien', ['pb-vaca-vuelto', 'pb-horas-cosecha'],
        simMira('nr-pb-cofre3', 'Casi nadie te dice «partes». Te dicen **cuánto puso** cada uno. Ganaron 90 ducados.', { a: 1, b: 2, c: 3, u: 15, ap: 40, si: 1 }, [
          ['Bianca puso 40 ducados; Marco, 80; Nina, 120.', {}],
          ['Divide los tres entre 40. Quedan 1, 2 y 3 partes.', { si: 0 }, '$40 : 80 : 120 = 1 : 2 : 3$'],
          ['Son 6 partes. Los 90 ducados dan 15 por parte.', { k: 1, m: 1 }, '$90 \\div 6 = 15$'],
          ['Reciben 15, 30 y 45. Quien puso el triple gana el triple.', { d: 1, r: 1 }],
        ], 'Los **aportes** son las partes. Simplifícalos y reparte igual que antes.'),
        xpLazo('ari-divisibilidad-4', simHaz('nr-pb-horas', 'También sirve con el tiempo. Bianca reparó el barco **9** horas y Marco **15**. Hay **64** ducados. Reparte.',
          { hasta: (c, v) => v.x === 24, sol: { x: 24 }, predice: { q: '¿Cuánto por las 9 horas?', ops: ['32', '24', '27'], bien: 1, porque: 'El MCD de 9 y 15 es 3: quedan 3 y 5 partes. 64 ÷ 8 = 8, y 3 · 8 = 24.' } }, 'Con el **MCD** las horas se vuelven partes pequeñas.'))],
      ['Repartir al revés', ['pb-faltas-partes', 'pb-fincas-camino'],
        simMira('nr-pb-puertos', 'Dos barcos llevan **30 sacos** de sal. Un puerto está a **2 días** y el otro a **3**. El trabajo debe ser igual.', {}, [
          ['Con 15 y 15, el que va lejos trabaja más: su bloque es más grande.', { ar: 1 }],
          ['Quien va más lejos lleva menos. Es al revés que antes.', { a: 17 }],
          ['Busca un número que 2 y 3 dividan: 6. Divídelo entre cada uno.', { s: 0, p: 1 }, '$6 \\div 2 = 3 \\quad 6 \\div 3 = 2$'],
          ['Son 5 partes de 6 sacos: 18 y 12.', { a: 18 }, '$30 \\div 5 = 6$'],
          ['Los bloques ya tienen la misma área.', { p: 0 }, '$18 \\cdot 2 = 12 \\cdot 3 = 36$'],
        ], 'Reparto **inverso**: a más distancia o más faltas, menos partes.'),
        simHaz('nr-pb-islas', 'Un puerto queda a **1** día y el otro a **4**. Hay **45** sacos. Sube el bloque azul hasta que los dos trabajen igual.',
          { hasta: (c, v) => v.a === 36, sol: { a: 36 }, predice: { q: '¿Cuántos van al puerto lejano?', ops: ['36', '9', '15'], bien: 1, porque: '4 ÷ 1 = 4 partes y 4 ÷ 4 = 1 parte. 45 ÷ 5 = 9: van 36 cerca y 9 lejos.' } }, 'Cuatro veces más lejos, **cuatro veces menos** sacos.'),
        xpLazo('ari-divisibilidad-5', xpHaz('casillas', 'Tres grumetes faltaron **1**, **2** y **5** días. Quien menos faltó recibe más. Parte de **10** y arma las partes.',
          { filas: [{ tex: '$\\text{faltó 1: } 10 \\div 1$', r: '10' }, { tex: '$\\text{faltó 2: } 10 \\div 2$', r: '5' }, { tex: '$\\text{faltó 5: } 10 \\div 5$', r: '2' }], fichas: ['2', '10', '1', '5'], pista: 'Divide 10 entre los días que faltó cada uno.' },
          'Sirve cualquier **múltiplo común** de los tres; el menor da las partes más pequeñas.'))],
      ['¿Quedó bien repartido?', ['pb-reparto-revisa'],
        simMira('nr-pb-cofre3', 'Alguien reparte **60** ducados en **1**, **4** y **7** partes. Entrega 10, 20 y 30. ¿Le crees?', { a: 1, b: 4, c: 7, u: 5, k: 1, mal: 1 }, [
          ['Primera prueba: ¿suman el total? 10, 20 y 30 suman 60. Pasa.', { d: 0.01 }, '$10 + 20 + 30 = 60$'],
          ['Segunda prueba: ¿cada parte vale lo mismo?', { d: 1 }, '$\\tfrac{10}{1} = 10 \\quad \\tfrac{20}{4} = 5$'],
          ['No pasa. Una parte vale 10 y otra 5.', { d: 0.99 }],
          ['Lo justo: 5 por parte. Reciben 5, 20 y 35.', { m: 1, r: 1, d: 1, mal: 0 }, '$5 + 20 + 35 = 60$'],
        ], 'Dos pruebas: la **suma** da el total y cada parte **vale lo mismo**.'),
        simHaz('nr-pb-revisa', 'Un escribano repartió **96** ducados en **3** y **5** partes: dio 30 y 66. La suma está bien. Corrige la división.',
          { hasta: (c, v) => v.x === 36, sol: { x: 36 }, predice: { q: '¿Cuánto era lo justo para Bianca?', ops: ['32', '48', '36'], bien: 2, porque: '32 sale de dividir entre 3 y olvidar las otras 5 partes. Son 8 partes de 12: 3 · 12 = 36.' } }, 'Que sume bien **no basta**: mira también cuánto vale cada parte.')],
    ],
    aparece: simMira('nr-pb-v2', 'Repartir según lo que toca pasa a cada rato, hasta dentro de ti.', {}, [
      ['En muchos países, las sillas del congreso se reparten según los votos.', {}],
      ['Tu corazón reparte la sangre: en reposo, el cerebro recibe cerca de 15 partes de cada 100.', { s: 1 }],
      ['Muchas plataformas de música reparten el dinero según cuánto suena cada artista.', { s: 2 }],
      ['Y el recibo del agua crece con los litros que gasta cada casa.', { s: 3 }],
    ], 'Cuando alguien usa, pone o necesita más, el reparto va por **partes**.'),
    error: simHaz('nr-pb-queso', 'Error común: ver **1** y **4** partes y dividir entre 4 un queso de **100** gramos. Corta bien la tajada de Bianca.',
      { hasta: (c, v) => v.x === 20, sol: { x: 20 }, predice: { q: '¿Cuánto mide la tajada de Bianca?', ops: ['20', '25', '50'], bien: 0, porque: 'Son 1 + 4 = 5 partes, no 4. 100 ÷ 5 = 20. Con 25 no alcanzaría para las otras cuatro.' } }, 'Se divide entre la **suma** de las partes, no entre la más grande.'),
    problema: simHaz('nr-pb-arriendo', 'Leo y Sara pagan **960 000** de arriendo. Sus cuartos miden **10** y **14** metros cuadrados. Reparte según el tamaño.',
      { hasta: (c, v) => v.x === 400, sol: { x: 400 }, predice: { q: '¿Cuánto paga Leo?', ops: ['480 000', '400 000', '560 000'], bien: 1, porque: 'Son 24 metros: cada uno cuesta 40 000. Leo tiene 10, paga 400 000.' } }, 'El precio de **un metro** reparte todo lo demás.'),
    final: simMira('nr-pb-venecia', 'Luca nunca dejó de pensar en **repartos justos**. Uno de ellos le ganó.', { lib: 1 }, [
      ['En 1494 publica un gran libro de cuentas. Trae este acertijo.', {}],
      ['Dos equipos juegan a 60 puntos por 10 ducados. El juego se corta 50 a 20.', { jue: 1 }],
      ['Él reparte como entre socios: 5 partes y 2 partes.', { soc: 1 }, '$50 : 20 = 5 : 2$'],
      ['En 1654, Pascal y Fermat miran otra cosa: cuánto le falta a cada uno para ganar.', { soc: 0, fal: 1 }],
      ['A uno le falta un tanto de 10; al otro, cuatro. Esa idea abrió el camino de la probabilidad.', { fal: 0.99 }],
    ], 'La cuenta de Luca estaba bien. Lo difícil es escoger **qué** hace justo el reparto.'),
    cierre: 'Suma las partes, halla cuánto vale una y multiplica. Luego comprueba las dos cosas.',
  });

  // ============================================================================================== ari-problemas-3 · 27 dólares
  // Jobra, Bangladés, 1976: 42 personas debían entre todas 27 dólares. Los préstamos de los ejemplos, en takas, son inventados.
  const banquito = (x, y, s, nom) => H.g(x, y, s, H.l(-13, -15, -8, 0, 'lio grueso') + H.l(13, -15, 8, 0, 'lio grueso') + H.l(-13, -15, 6, -1, 'lio') + H.l(13, -15, -6, -1, 'lio') + H.e(0, -16, 17, 6, 'barro2') + H.e(0, -18, 17, 5.5, 'barro') + H.l(-12, -18, 12, -18, 'lin fino') + H.l(-8, -21, 8, -15, 'lin fino') + H.l(8, -21, -8, -15, 'lin fino'), 0, nom);
  const bambu = (x, y, s, nom) => H.g(x, y, s, [-9, -3, 3, 9].map((k, i) => H.r(k - 2.5, -58 - (i % 2) * 7, 5, 58 + (i % 2) * 7, 'verde', 2) + [-14, -30, -46].map(j => H.l(k - 3, j, k + 3, j, 'lig fino')).join('')).join('') + H.r(-13, -26, 26, 4, 'barro2', 2), 0, nom);
  const choza = (x, y, s, nom) => H.g(x, y, s, H.r(-34, -38, 68, 38, 'barro') + H.r(-9, -28, 18, 28, 'gris2') + H.r(16, -28, 11, 11, 'gris2') + H.p('M-46 -34 Q-24 -70 0 -72 Q24 -70 46 -34 Q0 -44 -46 -34 Z', 'barro2') + [-28, -10, 10, 28].map(k => H.l(k * 0.5, -66 + Math.abs(k) * 0.3, k, -39, 'lin fino')).join(''), 0, nom);
  const palma = (x, y, s) => H.g(x, y, s, H.p('M-4 0 Q2 -40 -2 -78 L4 -78 Q8 -40 5 0 Z', 'barro2') + [[-34, -72], [-26, -96], [0, -108], [28, -96], [36, -72]].map(([a, b]) => H.p(`M1 -78 Q${a * 0.5 - 4} ${b - 6} ${a} ${b} Q${a * 0.55} ${b + 14} 1 -78 Z`, 'verde')).join(''), 0, 'palma');
  const monedas = (x, y, k, nom, r = 7) => H.g(x, y, 1, seq(k).map(i => H.e(0, -i * 4, r, r * 0.42, i % 2 ? 'oro' : 'barro2')).join(''), 0, nom);

  M['nr-pb-jobra'] = {
    alto: 184, v: { m: 0, dos: 0, l: 0, q: 0, sem: 0, da: 0, ban: 0, nob: 0 }, ...nada,
    dib(v) {
      let s = H.noche(184, { luna: [36, 34] }) + H.p('M0 150 Q60 118 130 138 T270 128 T340 140 V184 H0 Z', 'monte') + H.suelo(148, 184) + palma(26, 152, 0.8);
      s += H.f(1 - v.ban, choza(96, 154, 1, 'choza'), 'casa');
      s += gente('tejedora', 158, 176, 1.05, { tela: 1, piel: 2, pelo: 'largo', mano: [14, -26] }) + banquito(186, 176, 1, 'b1') + H.f(1 - v.m, bambu(122, 174, 0.7, 'mata'), 'mimbre');
      s += H.f(v.m, gente('comerciante', 300, 176, 1.1, { tela: 3, piel: 2, pelo: 'gorro', mano: [-22, -38] }) + bambu(256, 174, 0.8, 'atado') + H.t(258, 72, 'todo me lo', 's hr') + H.t(258, 88, 'vendes a mí', 's hr'), 'trato');
      s += H.f(v.dos, H.c(202, 128, 7, 'oro') + H.c(218, 128, 7, 'oro') + H.t(210, 112, 'al día', 's hm'), 'dos');
      s += H.f(v.l, gente('yunus', 306, 176, 1.12, { tela: 2, piel: 2, pelo: 'corto', mano: [-26, -36] }) + H.g(250, 58, 1, H.r(-26, 0, 54, 72, 'papel', 3) + tinta(1, 16, 'lista', 's') + seq(6).map(i => H.l(-18, 26 + i * 7, 20 - (i * 7) % 16, 26 + i * 7, 'lin fino')).join(''), 0, 'lista'), 'maestro');
      s += H.f(v.q, letrero(178, 44, 226, '42 personas: 27 dólares', 'b'), 'deuda');
      s += H.f(cl(2 * v.sem - 1), H.t(196, 22, 'en un año, al 10 % semanal', 's hm') + H.t(196, 48, '140 dólares', 'B hr'), 'anual');
      s += H.f(cl(2 * v.da - 1), H.t(196, 40, '27 dólares, sin interés', 'b hl') + monedas(226, 150, 4, 'mano'), 'regala');
      s += H.f(v.ban, H.g(96, 154, 1, H.r(-40, -44, 80, 44, 'papel') + H.p('M-46 -44 L0 -68 L46 -44 Z', 'gris') + [-30, -12, 6, 24].map(k => H.r(k, -40, 6, 38, 'gris')).join('') + tinta(0, -47, 'banco', 's'), 0, 'edificio'), 'grameen');
      s += H.f(v.nob, H.c(196, 46, 19, 'oro') + H.c(196, 46, 14, 'barro2') + H.p('M196 36 L199 43 L206 43 L200 48 L203 55 L196 51 L189 55 L192 48 L186 43 L193 43 Z', 'oro') + H.t(222, 51, '2006', 'b ho', 'start'), 'medalla');
      return s;
    },
  };
  // Fajos de 100 takas con 4 monedas de interés encima.
  M['nr-pb-fajos'] = {
    alto: 180, v: { c: 100 },
    mandos: { c: { et: 'Takas prestados', min: 100, max: 800, paso: 100, cara: 'h', en: v => [36 + v.c / 100 * 36, 128], de: x => (x - 36) / 36 * 100 } },
    calc: v => ({ i: v.c / 25 }),
    dib(v) {
      return H.noche(180) + H.suelo(148, 180) + seq(N(v.c / 100)).map(i => H.g(38 + i * 36, 148, 1, H.r(-15, -40, 30, 40, 'verde', 3) + H.r(-15, -25, 30, 9, 'papel') + tinta(0, -17, '100', 's') + seq(4).map(k => H.e(0, -46 - k * 6, 10, 4, k % 2 ? 'barro2' : 'oro')).join(''), 0, `fajo${i}`)).join('') + H.t(170, 28, 'cada 100 pagan 4', 'ho') + H.t(170, 170, `prestados: ${N(v.c)}`, 'b');
    },
    lee: (v, c) => `$${N(v.c)} \\cdot \\tfrac{4}{100} = ${N(c.i)}$`, dice: (v, c) => `Con ${N(v.c)} prestados se pagan ${N(c.i)} de interés.`,
  };
  // Escalera: azul, lo prestado; naranja, el interés que se junta mes a mes.
  const escalera = (v, C, I, n, u) => {
    const w = 290 / (n + 1), X = i => 24 + i * w, k = Math.floor(v.t + 0.15);
    return H.noche(184) + H.suelo(156, 184) + seq(n + 1).map(i => (i > k ? '' : H.g(X(i), 0, 1, H.r(0, 106, w - 6, 50, 'azul', 2) + seq(i).map(j => H.r(0, 106 - (j + 1) * u, w - 6, u - 1.2, 'fuego', 1.5)).join('') + H.t((w - 6) / 2, 172, i ? i : 'hoy', 's hm'), 0, `mes${i}`))).join('');
  };
  M['nr-pb-prestamo'] = {
    alto: 184, v: { t: 0, c: 1, i: 0, m: 0 }, ...nada,
    dib(v) {
      const w = 290 / 6, tope = 106 - Math.floor(v.t + 0.15) * 15;
      return escalera(v, 800, 40, 5, 15) + H.f(v.c, H.t(24 + (w - 6) / 2, 136, '800', 's'), 'cap') + H.f(v.i, H.t(24 + w + (w - 6) / 2, 84, '+ 40', 's ho'), 'paso') + H.f(v.m, H.t(24 + 4 * w + (w - 6) / 2, tope - 8, '960', 'b hl'), 'monto') + H.f(1, H.t(24, 30, `interés: ${N(v.t) * 40}`, 'ho', 'start'), 'cuenta');
    },
  };
  M['nr-pb-escala'] = {
    alto: 184, v: { t: 1 },
    mandos: { t: { et: 'Meses', min: 0, max: 8, paso: 1, cara: 'h', en: v => [24 + v.t * 290 / 9 + 13, 106 - v.t * 10 - 14], de: x => (x - 37) * 9 / 290 } },
    calc: v => ({ m: 600 + 30 * v.t }),
    dib: v => escalera(v, 600, 30, 8, 10) + H.t(24, 30, 'cada mes: + 30', 'ho', 'start') + H.t(24, 50, `debes ${600 + 30 * N(v.t)}`, 'b', 'start'),
    lee: (v, c) => `$600 + 30 \\cdot ${N(v.t)} = ${N(c.m)}$`, dice: (v, c) => N(v.t) === 0 ? 'Hoy debes 600: todavía no hay interés.' : `En el mes ${N(v.t)} debes ${N(c.m)}: 600 prestados y ${30 * N(v.t)} de interés.`,
  };
  // Rejilla del interés: cada columna, un mes; cada fila, un punto de la tasa. cel: lo que vale una casilla.
  const rejilla = (t, r, cel, num) => seq(Math.ceil(t - 0.01)).map(i => H.g(56 + i * 33, 0, 1, seq(Math.ceil(r - 0.01)).map(j => H.r(0, 148 - (j + 1) * 15, 31, 13.6, j % 2 ? 'oro' : 'fuego', 2) + (num ? tinta(15.5, 148 - (j + 1) * 15 + 11, cel, 's') : '')).join('') + H.t(15.5, 164, i + 1, 's hm'), 0, `mes${i}`)).join('');
  M['nr-pb-formula'] = {
    alto: 184, v: { t: 0, r: 4, a: 0, n: 0, g: 0 }, ...nada,
    dib(v) {
      const ficha = (x, tit, val, cls, on, nom) => H.f(on, H.r(x - 51, 14, 102, 42, 'hueco', 6) + H.t(x, 29, tit, `s ${cls}`) + H.t(x, 49, val, 'b'), nom);
      return H.noche(184) + H.suelo(148, 184) + ficha(58, 'capital', '2 000', 'ha', 1, 'fc') + ficha(170, 'tasa', '4 % al mes', 'ho', v.a, 'fr') + ficha(282, 'tiempo', '5 meses', 'hl', v.n, 'ft') + rejilla(v.t, v.r, 20, 1) + H.t(170, 180, 'meses', 's hm') + H.f(v.g, H.t(290, 124, '400', 'B ho'), 'total');
    },
  };
  M['nr-pb-meses'] = {
    alto: 184, v: { t: 2 },
    mandos: { t: { et: 'Meses', min: 1, max: 8, paso: 1, cara: 'h', en: v => [56 + v.t * 33, 104], de: x => (x - 56) / 33 } },
    calc: v => ({ i: 60 * v.t }),
    dib: (v, K, c) => H.noche(184) + H.suelo(148, 184) + rejilla(v.t, 2, 30, 1) + H.t(48, 140, '2 %', 's ho', 'end') + H.t(170, 180, 'meses', 's hm') + H.g(70, 92, 1, H.r(-26, -44, 52, 44, 'verde', 4) + H.r(-26, -28, 52, 11, 'papel') + tinta(0, -19, '3 000', 's'), 0, 'fajo') + H.t(150, 72, 'interés', 'hm', 'start') + H.t(216, 72, N(c.i), 'B ho', 'start'),
    lee: (v, c) => `$3\\,000 \\cdot 0.02 \\cdot ${N(v.t)} = ${N(c.i)}$`, dice: v => `Cada mes agrega 60. Van ${N(v.t)} ${N(v.t) === 1 ? 'mes' : 'meses'}.`,
  };
  M['nr-pb-tasa'] = {
    alto: 184, v: { r: 1 },
    mandos: { r: { et: 'Tasa mensual', min: 1, max: 8, paso: 1, cara: 'v', en: v => [272, 148 - v.r * 15 + 4], de: (x, y) => (152 - y) / 15 } },
    calc: v => ({ i: 120 * v.r }),
    dib: (v, K, c) => H.noche(184) + H.suelo(148, 184) + rejilla(6, v.r, 20, 1) + H.t(48, 146 - v.r * 7.5, `${N(v.r)} %`, 'b ho', 'end') + H.t(170, 180, 'meses', 's hm') + H.t(324, 24, 'cobraron 480', 's hr', 'end') + H.t(16, 24, `interés ${N(c.i)}`, 'b', 'start'),
    lee: (v, c) => `$2\\,000 \\cdot ${n2(v.r / 100)} \\cdot 6 = ${N(c.i)}$`, dice: (v, c) => (c.i < 480 ? 'Todavía no llega a los 480 que cobraron.' : c.i > 480 ? 'Pasa de 480: la tasa es menor.' : 'Con esa tasa el interés da justo 480.'),
  };
  M['nr-pb-falta'] = {
    alto: 184, v: { t: 0, r: 5, a: 1, b: 0, x: 0, y: 0 }, ...nada,
    dib(v) {
      return H.noche(184) + H.suelo(148, 184) + rejilla(v.t, v.r, 10, 1) + H.t(170, 180, 'meses', 's hm') + H.f(v.a, H.t(16, 26, 'recibió 1 000 · devolvió 1 150', 's', 'start'), 'uno') + H.f(v.b, H.t(16, 26, 'recibió 1 000 · devolvió 1 200 a los 5 meses', 's', 'start'), 'dos') + H.f(v.x, H.t(324, 50, '3 meses', 'b hl', 'end'), 'x') + H.f(v.y, H.t(324, 50, '4 % al mes', 'b hl', 'end'), 'y');
    },
  };
  // El año, en doce tajadas.
  const reloj12 = (cx, cy, r, t, por) => seq(12).map(i => { const a = i * Math.PI / 6 - Math.PI / 2, b = a + Math.PI / 6 - 0.04, P = (q, z) => `${n2(cx + q * Math.cos(z))} ${n2(cy + q * Math.sin(z))}`; return H.p(`M${P(r * 0.42, a)} L${P(r, a)} A${r} ${r} 0 0 1 ${P(r, b)} L${P(r * 0.42, b)} A${n2(r * 0.42)} ${n2(r * 0.42)} 0 0 0 ${P(r * 0.42, a)} Z`, i < t - 0.01 ? 'fuego' : 'gris2') + (por ? H.t(cx + r * 0.72 * Math.cos(a + 0.26), cy + r * 0.72 * Math.sin(a + 0.26) + 4, por, 's') : ''); }).join('');
  M['nr-pb-ano'] = {
    alto: 184, v: { t: 12, p: 0, n: 0, r: 0, i: 0 }, ...nada,
    dib(v) {
      return H.noche(184) + reloj12(96, 92, 78, v.t, v.p > 0.5 ? '2 %' : '') + H.t(96, 97, v.t > 11.5 ? '24 %' : `${N(v.t)} meses`, v.t > 11.5 ? 'b ho' : 's ho') + H.t(196, 40, '10 000 takas', 'ha', 'start') + H.t(196, 62, '24 % al año', 'ho', 'start') + H.f(v.p, H.t(196, 90, '2 % al mes', 'b ho', 'start'), 'mes') + H.f(v.r, H.t(196, 118, '5 meses: 10 %', 'b', 'start'), 'cinco') + H.f(v.i, H.t(196, 152, 'interés 1 000', 'b hl', 'start'), 'int');
    },
  };
  const RA = t => t * Math.PI / 6 - Math.PI / 2;
  M['nr-pb-giro'] = {
    alto: 184, v: { t: 1 },
    mandos: { t: { et: 'Meses que pasan', min: 1, max: 11, paso: 1, cara: 'xy', en: v => [96 + 78 * Math.cos(RA(v.t)), 92 + 78 * Math.sin(RA(v.t))], de: (x, y) => ((Math.atan2(y - 92, x - 96) * 180 / Math.PI + 450) % 360) / 30 } },
    calc: v => ({ p: 3 * v.t }),
    dib: v => H.noche(184) + reloj12(96, 92, 78, v.t, '') + H.t(96, 97, `${N(v.t)} ${N(v.t) === 1 ? 'mes' : 'meses'}`, 's ho') + H.t(200, 56, '36 % al año', 'ho', 'start') + H.t(200, 92, 'llevas', 'hm', 'start') + H.t(200, 120, `${3 * N(v.t)} %`, 'B', 'start') + H.t(200, 146, 'meta: 15 %', 'hl', 'start'),
    lee: (v, c) => `$\\tfrac{36}{12} \\cdot ${N(v.t)} = ${N(c.p)}\\,\\%$`, dice: (v, c) => `${N(v.t)} de 12 tajadas del año: ${N(c.p)} %.`,
  };
  // Simple (azul) y compuesto (azul y naranja), semana a semana, desde 100 takas al 10 %.
  const CO = t => 100 * 1.1 ** t, SY = q => 156 - q * 0.46;
  const semanas = (t, comp) => seq(11).map(i => (i > t + 0.15 ? '' : H.g(18 + i * 28, 0, 1, H.r(0, SY(100 + 10 * i), 22, (100 + 10 * i) * 0.46, 'azul', 2) + (comp > 0.01 && i > 1 ? H.r(0, SY(100 + 10 * i + (CO(i) - 100 - 10 * i) * comp), 22, (CO(i) - 100 - 10 * i) * comp * 0.46, 'fuego', 2) : '') + H.t(11, 172, i || 'hoy', 's hm'), 0, `sem${i}`))).join('');
  M['nr-pb-bola'] = {
    alto: 184, v: { t: 0, k: 0, a: 0, b: 0 }, ...nada,
    dib(v) {
      return H.noche(184) + H.suelo(156, 184) + semanas(v.t, v.k) + H.f(v.a, H.t(18, 34, `simple: ${100 + 10 * N(v.t)}`, 'b ha', 'start'), 'si') + H.f(v.b, H.t(18, 58, `compuesto: ${N(CO(N(v.t)))}`, 'b ho', 'start'), 'co');
    },
  };
  M['nr-pb-doble'] = {
    alto: 184, v: { t: 2 },
    mandos: { t: { et: 'Semanas', min: 0, max: 10, paso: 1, cara: 'h', en: v => [29 + v.t * 28, SY(CO(v.t)) - 14], de: x => (x - 29) / 28 } },
    calc: v => ({ m: CO(v.t) }),
    dib: (v, K, c) => H.noche(184) + H.suelo(156, 184) + semanas(v.t, 1) + H.l(14, SY(200), 326, SY(200), 'lil pun') + H.t(18, SY(200) - 6, 'el doble: 200', 's hl', 'start') + H.t(18, 34, `debes ${N(c.m)}`, 'b ho', 'start'),
    lee: (v, c) => `$100 \\cdot 1.1^{${N(v.t)}} = ${n2(c.m)}$`, dice: v => N(v.t) < 2 ? `Todavía va igual que con interés simple: ${100 + 10 * N(v.t)}.` : `Con interés simple irían ${100 + 10 * N(v.t)}. Lo naranja es interés del interés.`,
  };
  // El interés de un año, 288, repartido en doce cajas de 24.
  M['nr-pb-cajas'] = {
    alto: 184, v: { t: 12 },
    mandos: { t: { et: 'Meses que cobras', min: 1, max: 12, paso: 1, cara: 'h', en: v => [20 + v.t * 25, 110], de: x => (x - 20) / 25 } },
    calc: v => ({ i: 24 * v.t }),
    dib: (v, K, c) => H.noche(184) + H.suelo(146, 184) + H.r(16, 74, 308, 72, 'barro2', 4) + seq(12).map(i => H.g(20 + i * 25, 78, 1, H.r(1, 0, 23, 64, i < v.t ? 'fuego' : 'hueco', 2) + (i < v.t ? tinta(12.5, 20, '24', 's') : '') + H.t(12.5, 84, i + 1, 's hm'), 0, `caja${i}`)).join('') + H.t(20, 34, '1 200 al 24 % anual: 288 en el año', 's', 'start') + H.t(20, 60, `cobras ${N(c.i)}`, 'b ho', 'start'),
    lee: (v, c) => `$24 \\cdot ${N(v.t)} = ${N(c.i)}$`, dice: v => `${N(v.t)} de las 12 cajas del año.`,
  };
  // Dos ofertas para la misma bicicleta.
  const bici = (x, y, s) => H.g(x, y, s, H.p('M-22 -14 L-6 -34 L18 -34 L4 -14 Z M-6 -34 L4 -14 M18 -34 L24 -14 M16 -40 L20 -34 M16 -40 H26 M-6 -34 L-9 -41 M-14 -42 H-4', 'lia') + H.c(-22, -14, 13, 'velo') + H.c(24, -14, 13, 'velo') + H.p('M-35 -14 A13 13 0 1 0 -9 -14 A13 13 0 1 0 -35 -14 M11 -14 A13 13 0 1 0 37 -14 A13 13 0 1 0 11 -14', 'lib'), 0, 'bici');
  M['nr-pb-ofertas'] = {
    alto: 184, v: { r: 4 },
    mandos: { r: { et: 'Tasa mensual de la tienda', min: 0.5, max: 5, paso: 0.5, cara: 'v', en: v => [176, 150 - v.r * 22], de: (x, y) => (150 - y) / 22 } },
    calc: v => ({ i: 150 * v.r }),
    dib: (v, K, c) => H.noche(184) + H.suelo(150, 184) + bici(56, 150, 1.15) + H.t(56, 88, '1 500 000', 's') + H.r(130, 150 - v.r * 22, 56, v.r * 22, 'fuego', 3) + H.r(236, 95, 56, 55, 'azul', 3) + H.l(120, 95, 300, 95, 'lil pun') + H.t(158, 170, `tienda: ${v.r} %`, 's ho') + H.t(264, 170, 'banco: 30 % anual', 's ha') + tinta(158, 143, `${N(c.i)} mil`, 's') + tinta(264, 143, '375 mil', 's'),
    lee: v => `$${n2(v.r)}\\,\\% \\cdot 12 = ${n2(v.r * 12)}\\,\\% \\text{ al año}$`, dice: (v, c) => (c.i > 375 ? 'A esa tasa la tienda sale más cara.' : c.i < 375 ? 'A esa tasa la tienda sale más barata.' : 'Las dos cobran lo mismo en 10 meses.'),
  };
  M['nr-pb-v3'] = hisVueltas([
    () => H.suelo(150, 180) + H.p('M40 150 V60 Q40 34 62 34 Q84 34 84 60 V150 Z', 'gris2') + seq(9).map(i => H.l(48, 66 + i * 8, 76 - (i * 5) % 11, 66 + i * 8, 'li fino')).join('') + H.g(170, 150, 1, H.p('M-26 0 Q-32 -34 -12 -42 H12 Q32 -34 26 0 Z', 'barro') + H.p('M-14 -42 Q0 -56 14 -42 Z', 'oro') + H.t(0, -64, 'cebada: 33 %', 's ho'), 0, 'cebada') + H.g(272, 150, 1, seq(4).map(i => H.r(-22 + (i % 2) * 5, -10 - i * 10, 40, 9, i % 2 ? 'papel' : 'gris', 2)).join('') + H.t(0, -64, 'plata: 20 %', 's'), 0, 'plata'),
    () => H.suelo(150, 180) + gente('obrero', 74, 168, 1.3, { tela: 2, piel: 2, pelo: 'corto', mano: [20, -34] }) + H.p('M53 80 Q54 60 74 60 Q94 60 95 80 Z', 'oro') + H.r(48, 79, 52, 5, 'oro', 2) + H.g(214, 150, 1, H.r(-52, -86, 104, 86, 'papel', 4) + tinta(0, -66, 'cesantías', 's b') + H.l(-40, -56, 40, -56, 'lin') + tinta(0, -36, '12 % al año', 'b') + tinta(0, -14, 'interés simple', 's'), 0, 'hojaces'),
    () => H.suelo(150, 180) + H.g(170, 150, 1, H.r(-62, -122, 124, 122, 'papel', 3) + H.p('M-44 -104 L-56 -84 H-46 L-52 -66 L-32 -90 H-42 L-34 -104 Z', 'oro') + tinta(14, -88, 'factura de luz', 's') + seq(3).map(i => H.l(-44, -58 + i * 11, 44 - i * 8, -58 + i * 11, 'lin')).join('') + H.r(-46, -20, 92, 15, 'rojo', 2) + H.t(0, -8, 'vencida', 's'), -3, 'factura'),
    () => H.suelo(150, 180) + H.g(98, 92, 1, H.r(-56, -34, 112, 68, 'azul', 8) + H.r(-56, -20, 112, 13, 'gris2') + H.r(-44, 6, 20, 14, 'oro', 3) + H.l(-12, 16, 40, 16, 'li'), -8, 'tarjeta') + seq(7).map(i => H.r(186 + i * 19, 150 - 14 * 1.35 ** i, 15, 14 * 1.35 ** i, 'fuego', 2)).join(''),
  ]);

  xpNarra('ari-problemas-3', {
    historia: simMira('nr-pb-jobra', 'En una aldea, un préstamo **de menos de un dólar** tenía atrapada a una familia.', {}, [
      ['Jobra, Bangladés, 1976. Una mujer hace banquitos de bambú, muy bien hechos.', {}],
      ['No tiene para el bambú. Un comerciante le presta, pero debe venderle todo al precio que él diga.', { m: 1 }],
      ['Al final del día le quedan dos centavos de dólar.', { dos: 1 }],
      ['El profesor Muhammad Yunus recorre la aldea. Con una estudiante, hace una lista de quienes deben.', { m: 0, dos: 0, l: 1 }],
      ['Son 42 personas. Entre todas deben 27 dólares.', { q: 1 }],
    ], '¿Cuánto **cuesta** de verdad un dinero prestado?'),
    recuerda: xpLazo('alg-13', simHaz('nr-pb-fajos', 'Un préstamo cobra **4 %**: 4 takas por cada 100. Corre los fajos hasta que el interés sea **20**.',
      { hasta: (c, v) => v.c === 500, sol: { c: 500 }, predice: { q: '¿Cuánto fue el préstamo?', ops: ['80', '500', '400'], bien: 1, porque: 'Cada fajo de 100 paga 4. Para juntar 20 hacen falta 5 fajos: 500.' } }, 'El 4 % es **4 de cada 100**, aunque haya muchos cientos.')),
    ideas: [
      ['La escalera del interés', ['pb-escalera-interes', 'pb-cdt-anos'],
        simMira('nr-pb-prestamo', 'Te prestan **800 takas** al **5 % mensual**. Mira cómo crece la deuda.', {}, [
          ['Lo prestado se llama capital. Aquí son 800.', {}],
          ['La tasa dice cuánto se paga cada mes: 5 % de 800 son 40.', { t: 1, i: 1 }, '$800 \\cdot 0.05 = 40$'],
          ['Cada mes sube el mismo escalón. Eso es interés simple.', { t: 3, i: 0 }],
          ['En 4 meses van 160 de interés.', { t: 4 }, '$40 \\cdot 4 = 160$'],
          ['Devuelves todo junto: el monto.', { m: 1 }, '$800 + 160 = 960$'],
        ], '**Interés simple**: el mismo escalón cada período. Monto = capital + interés.'),
        simHaz('nr-pb-escala', 'Otra persona recibe **600** takas al **5 %** mensual. Avanza los meses hasta que deba **780**.',
          { hasta: (c, v) => v.t === 6, sol: { t: 6 }, predice: { q: '¿En qué mes debe 780?', ops: ['26', '6', '4'], bien: 1, porque: 'De 780 solo 180 son interés. A 30 por mes: 180 ÷ 30 = 6.' } }, 'Primero quita el **capital**: el resto es interés.')],
      ['Capital, tasa y tiempo', ['pb-formula-interes'],
        simMira('nr-pb-formula', 'La escalera cabe en **una sola cuenta**. Se arma con tres datos.', {}, [
          ['Capital: 2 000 takas.', {}],
          ['Tasa: 4 % mensual. Un mes cuesta 80.', { a: 1, t: 1 }, '$2\\,000 \\cdot 0.04 = 80$'],
          ['Tiempo: 5 meses. El mismo mes, cinco veces.', { n: 1, t: 5 }],
          ['Multiplicas los tres. La tasa va en decimal: 0.04, no 4.', { g: 1 }, '$I = 2\\,000 \\cdot 0.04 \\cdot 5 = 400$'],
        ], '$I = C \\cdot r \\cdot t$, con la tasa en **decimal**.'),
        xpLazo('ari-decimales-3', simHaz('nr-pb-meses', '**3 000** takas al **2 %** mensual. Estira el préstamo hasta los **7 meses**.',
          { hasta: (c, v) => v.t === 7, sol: { t: 7 }, predice: { q: '¿Cuánto interés se paga?', ops: ['420', '42 000', '60'], bien: 0, porque: '3 000 · 0.02 = 60 cada mes, y 60 · 7 = 420. Con 2 en vez de 0.02 daría 42 000.' } }, 'Si el interés sale enorme, revisa la **coma** de la tasa.'))],
      ['Meses con meses', ['pb-ano-en-meses'],
        simMira('nr-pb-ano', 'A veces la tasa viene **por año** y el préstamo dura **meses**. ¿Y entonces?', {}, [
          ['Un banco cobra 24 % por un año entero.', {}],
          ['El año tiene 12 meses: a cada uno le toca 2 %.', { p: 1 }, '$24 \\div 12 = 2$'],
          ['El préstamo dura 5 meses: solo 5 tajadas, 10 %.', { t: 5, r: 1 }, '$2 \\cdot 5 = 10$'],
          ['El 10 % de 10 000 es 1 000.', { i: 1 }, '$10\\,000 \\cdot 0.02 \\cdot 5 = 1\\,000$'],
        ], 'Tasa y tiempo en la **misma unidad**: la anual, entre 12, queda mensual.'),
        xpLazo('ari-medidas-3', simHaz('nr-pb-giro', 'Una tasa es del **36 % anual**. Gira el año hasta que lo cobrado sea **15 %**.',
          { hasta: (c, v) => v.t === 5, sol: { t: 5 }, predice: { q: '¿Cuántos meses pasan?', ops: ['15', '2', '5'], bien: 2, porque: '36 ÷ 12 = 3 % por mes, y 15 ÷ 3 = 5 meses.' } }, 'Parte el año en **meses** antes de contar.'))],
      ['El dato que esconden', ['pb-cuantos-meses', 'pb-cual-tasa'],
        simMira('nr-pb-falta', 'Muchos préstamos te dicen lo que pagas, pero **callan** el tiempo o la tasa.', {}, [
          ['Alguien recibe 1 000 al 5 % mensual y devuelve 1 150.', {}],
          ['El interés fue 150 y cada mes cuesta 50: tres meses.', { t: 3, x: 1 }, '$150 \\div 50 = 3$'],
          ['Otra persona recibe 1 000 y devuelve 1 200, a los 5 meses.', { t: 0, x: 0, a: 0, b: 1 }],
          ['Son 200 en 5 meses: 40 cada mes.', { t: 5, r: 4 }, '$200 \\div 5 = 40$'],
          ['Y 40 de 1 000 es 4 %.', { y: 1 }, '$40 \\div 1\\,000 = 0.04$'],
        ], 'Divide el interés entre lo que cuesta **un mes**, o entre los **meses**.'),
        simHaz('nr-pb-tasa', 'A un señor le prestaron **2 000** takas. En **6** meses le cobraron **480** de interés. Sube la tasa hasta descubrirla.',
          { hasta: (c, v) => v.r === 4, sol: { r: 4 }, predice: { q: '¿Cuál era la tasa mensual?', ops: ['24 %', '8 %', '4 %'], bien: 2, porque: '480 ÷ 6 = 80 por mes, y 80 de 2 000 es 4 %. El 24 % es de los seis meses juntos.' } }, 'Una tasa sin su **período** no dice nada.')],
      ['Interés sobre el interés', ['pb-simple-compuesto'],
        simMira('nr-pb-bola', 'Algunos prestamistas de aldea cobraban **10 % por semana**. Mira 100 takas.', {}, [
          ['Con interés simple, cada semana suma 10.', { t: 2, a: 1 }],
          ['Si no pagas, el interés puede sumarse a la deuda. Ahora el 10 % es de 110.', { k: 1, b: 1 }, '$110 \\cdot 0.10 = 11$'],
          ['Son 121, no 120. Parece poquito.', { t: 2.01 }],
          ['A las 10 semanas: 200 contra 259.', { t: 10 }],
        ], '**Compuesto**: el interés también cobra interés. La escalera se vuelve curva.'),
        xpLazo('alg-13d', simHaz('nr-pb-doble', '**100** takas al **10 %** semanal, compuesto. Avanza hasta la **primera** semana en que la deuda pase del doble.',
          { hasta: (c, v) => v.t === 8, sol: { t: 8 }, predice: { q: '¿Cuántas semanas?', ops: ['10', '8', '5'], bien: 1, porque: 'Con simple serían 10. Aquí cada semana multiplica por 1.1, y a la octava van 214.' } }, 'Cada semana **multiplica** en vez de sumar.'))],
    ],
    aparece: simMira('nr-pb-v3', 'El interés es más viejo que las monedas, y sigue en tu casa.', {}, [
      ['Hace unos 3 800 años, leyes de Mesopotamia ya le ponían tope: 33 % en cebada, 20 % en plata.', {}],
      ['En Colombia, las cesantías de un trabajador ganan 12 % al año, con interés simple.', { s: 1 }],
      ['Una factura vencida cobra interés de mora por cada día de retraso.', { s: 2 }],
      ['Y una tarjeta de crédito sin pagar puede crecer como la curva naranja.', { s: 3 }],
    ], 'Antes de firmar, busca tres datos: capital, **tasa** y tiempo.'),
    error: simHaz('nr-pb-cajas', 'Error común: **1 200** al **24 % anual** por **3 meses** no es 24 % tres veces. Deja solo lo que toca cobrar.',
      { hasta: (c, v) => v.t === 3, sol: { t: 3 }, predice: { q: '¿Cuánto interés es?', ops: ['864', '72', '288'], bien: 1, porque: 'El año entero son 288, o sea 24 por mes. Tres meses: 72. Con 864 cobrarías 3 años.' } }, 'La tasa es **anual** y el tiempo son meses: primero, a la misma unidad.'),
    problema: simHaz('nr-pb-ofertas', 'Una bicicleta a **10 meses**: el banco cobra **30 % anual** y la tienda, una tasa **mensual**. Baja la de la tienda hasta empatar.',
      { hasta: (c, v) => v.r === 2.5, sol: { r: 2.5 }, predice: { q: '¿Qué tasa mensual empata?', ops: ['3 %', '2.5 %', '1.5 %'], bien: 1, porque: '30 ÷ 12 = 2.5. Un 3 % mensual suena a poco y son 36 % al año.' } }, 'Para comparar dos créditos, pasa las tasas al **mismo período**.'),
    final: simMira('nr-pb-jobra', 'Vuelve a **Jobra**, con la lista de 27 dólares en la mano.', { l: 1 }, [
      ['Al 10 % por semana, 27 dólares cobran 2.70 cada semana. En un año, unos 140.', { sem: 1 }, '$27 \\cdot 0.10 \\cdot 52 = 140.4$'],
      ['Yunus los presta de su bolsillo a las 42 personas. Sin interés.', { sem: 0, da: 1 }],
      ['Años después funda un banco para gente sin garantías, con interés simple.', { da: 0, ban: 1 }],
      ['En 2006, el banco y él reciben el Nobel de la Paz.', { nob: 1 }],
    ], 'La deuda era pequeña. Lo que atrapaba eran las **condiciones**: la tasa y el precio que ponía otro.'),
    cierre: 'Interés simple: capital por tasa por tiempo, con tasa y tiempo en la misma unidad.',
  });

  // ============================================================================================== ari-problemas-4 · la cuenta que revisó Katherine Johnson
  // Friendship 7, 20 de febrero de 1962: 3 vueltas de 88.5 minutos, 4 h 55 min de vuelo, 2 h 17 min de conteo detenido.
  const capsula = (x, y, s, rot, nom) => H.g(x, y, s, H.p('M-13 10 L-6 -8 H6 L13 10 Z', 'gris2') + H.r(-5, -18, 10, 10, 'negro', 1) + H.p('M-14 10 Q0 17 14 10 Z', 'barro2') + H.r(-3.5, -3, 7, 6, 'faro', 1) + H.l(-10, 4, 10, 4, 'lin fino'), rot, nom);
  const cohete = (x, y, s, fuego) => H.g(x, y, s, (fuego > 0.02 ? H.p(`M-9 0 Q0 ${n2(20 + 34 * fuego)} 9 0 Z`, 'fuego') + H.p(`M-5 0 Q0 ${n2(12 + 18 * fuego)} 5 0 Z`, 'oro') : '') + H.r(-10, -92, 20, 92, 'gris') + H.r(-10, -92, 6, 92, 'papel') + H.r(-10, -46, 20, 4, 'gris2') + H.p('M-10 -14 L-17 0 H-10 Z M10 -14 L17 0 H10 Z', 'gris2') + H.p('M-10 -92 L-5 -108 H5 L10 -92 Z', 'negro') + H.r(-3, -118, 6, 10, 'negro') + H.l(0, -118, 0, -138, 'lir') + H.l(-4, -134, 4, -122, 'lir fino') + H.l(4, -134, -4, -122, 'lir fino'), 0, 'cohete');
  const calcula = (x, y, s) => H.g(x, y, s, H.p('M-22 0 L-18 -16 H18 L22 0 Z', 'gris2') + H.r(-18, -23, 36, 8, 'gris', 2) + seq(12).map(i => H.c(-13 + (i % 6) * 5.2, -11 + Math.floor(i / 6) * 6, 1.7, i % 5 ? 'papel' : 'oro')).join('') + H.l(22, -8, 29, -14, 'li'), 0, 'calculadora');

  M['nr-pb-langley'] = {
    alto: 184, v: { pc: 1, kj: 0, q: 0, ok: 0, sube: 0, mar: 0, m: 0 }, ...nada,
    dib(v) {
      const tierra = 1 - v.mar, y = 156 - 104 * v.sube;
      let s = H.noche(184, { luna: [186, 32] }) + H.f(tierra, H.suelo(152, 184), 'piso');
      s += H.f(tierra, H.g(300, 156, 1, H.r(-4, -118, 8, 118, 'rojo2') + seq(7).map(i => H.l(-4, -8 - i * 16, 4, -20 - i * 16, 'lin fino')).join('') + H.r(-26, -92, 24, 4, 'rojo2') + H.r(-52, 0, 62, 6, 'gris2'), 0, 'torre'), 'rampa');
      s += H.f(tierra, cohete(266, y, 1 - 0.7 * v.sube, v.sube > 0 ? Math.min(1, v.sube * 5) : 0), 'atlas');
      s += H.f(v.pc, [0, 1, 2].map(i => H.g(24 + i * 38, 156, 1, H.r(-17, -86, 34, 86, 'gris2', 3) + H.c(-7, -70, 6, 'negro') + H.c(8, -70, 6, 'negro') + H.c(-7, -70, 2, 'gris') + H.c(8, -70, 2, 'gris') + seq(9).map(k => H.r(-12 + (k % 3) * 9, -52 + Math.floor(k / 3) * 9, 6, 5, (k + i) % 3 ? 'verde' : 'fuego', 1)).join(''), 0, `armario${i}`)).join(''), 'maquina');
      s += H.f(v.kj, gente('katherine', 56, 178, 1.25, { tela: 2, piel: 2, pelo: 'largo', mano: [30, -34] }) + H.g(122, 178, 1, H.r(-46, -36, 104, 6, 'barro2', 2) + H.r(-40, -30, 6, 30, 'barro2') + H.r(46, -30, 6, 30, 'barro2') + calcula(-12, -36, 0.95) + seq(5).map(i => H.r(20 + (i % 2) * 2, -40 - i * 3, 32, 3, i % 2 ? 'gris' : 'papel')).join(''), 0, 'escritorio'), 'mesa');
      s += H.f(v.q, H.t(100, 40, '¿por dónde', 'b ho') + H.t(100, 62, 'empezar?', 'b ho'), 'duda');
      s += H.f(v.ok, H.r(72, 30, 94, 40, 'papel', 4) + H.p('M82 51 L90 60 L104 40', 'liv grueso') + tinta(134, 56, 'igual', 's b'), 'igual');
      s += H.f(v.mar, H.r(0, 120, 340, 64, 'agua2') + H.p('M0 130 Q20 125 40 130 T80 130 T120 130 T160 130 T200 130 T240 130 T280 130 Q310 125 340 130', 'lia fino') + H.g(108, 128, 1.2, H.p('M-34 -72 Q0 -112 34 -72 Q17 -80 0 -72 Q-17 -80 -34 -72 Z', 'fuego') + H.l(-34, -72, 0, -20) + H.l(34, -72, 0, -20) + H.l(0, -72, 0, -20), 0, 'paracaidas') + capsula(108, 126, 1.2, 0, 'cap') + H.g(276, 138, 1, H.p('M-46 -14 H46 L36 8 H-36 Z', 'gris2') + H.r(-20, -26, 40, 12, 'gris', 2) + H.r(-8, -38, 20, 12, 'papel', 2) + H.r(-18, -34, 7, 8, 'gris2', 1) + H.l(8, -38, 8, -54, 'li') + H.l(2, -48, 14, -48, 'li fino') + seq(4).map(i => H.c(-22 + i * 15, -5, 2, 'faro')).join(''), 0, 'rescate'), 'oceano');
      s += H.f(v.m, H.l(108, 156, 276, 156, 'lio') + H.l(108, 150, 108, 162, 'lio') + H.l(276, 150, 276, 162, 'lio') + H.t(192, 176, '64 km antes', 'b ho'), 'cuanto');
      return s;
    },
  };
  // Hojas sueltas y carpetas de cinco: la pila de la derecha se cuenta con el dedo.
  M['nr-pb-hojas'] = {
    alto: 180, v: { n: 4 },
    mandos: { n: { et: 'Hojas en total', min: 0, max: 30, paso: 1, cara: 'v', en: v => [308, 150 - v.n * 4 - 2], de: (x, y) => (148 - y) / 4 } },
    calc: () => ({}),
    dib(v) {
      return H.noche(180) + H.suelo(150, 180) + seq(7).map(i => H.g(34 + (i % 2) * 4, 146 - i * 9, 1, H.r(-20, -4, 40, 6, 'papel', 1), 0, `ho${i}`)).join('') + seq(3).map(i => H.g(102 + i * 48, 150, 1, H.r(-19, -52, 38, 52, 'azul', 3) + H.r(-15, -46, 32, 46, 'papel', 1) + H.r(-19, -40, 38, 40, 'azul', 3) + H.t(0, -16, '5', 'b'), 0, `carpeta${i}`)).join('')
        + H.t(36, 170, '7 sueltas', 's') + H.t(150, 170, '3 carpetas de 5', 's') + seq(N(v.n)).map(i => H.r(250, 150 - (i + 1) * 4, 40, 3.2, i % 5 === 4 ? 'gris' : 'papel').replace('<rect', `<rect data-xk="p${i}"`)).join('') + H.t(270, 170, N(v.n), 'b ho');
    },
    lee: v => `$\\text{tu pila: } ${N(v.n)}$`, dice: v => `Vas contando ${N(v.n)} ${N(v.n) === 1 ? 'hoja' : 'hojas'}.`,
  };
  // La hoja de datos del vuelo: lo que sirve se prende y lo que sobra se apaga.
  const DATOS = ['Despega a las 9:47', 'Da 3 vueltas', 'Cada vuelta: 88.5 minutos', 'Sube a unos 260 km'];
  M['nr-pb-datos'] = {
    alto: 184, v: { p: 0, s: 0, x: 0, r: 0 }, ...nada,
    dib(v) {
      return H.noche(184) + H.r(14, 12, 222, 160, 'papel', 5) + H.f(v.p, H.r(20, 123, 210, 45, 'oro', 4), 'marca') + tinta(125, 140, '¿Cuántos minutos pasa', 's b') + tinta(125, 162, 'dando vueltas?', 's b')
        + DATOS.map((d, i) => { const sirve = i === 1 || i === 2, y = 36 + i * 24; return H.g(0, 0, 1, (sirve ? H.f(v.s, H.r(20, y - 16, 210, 22, 'lima', 4), `lu${i}`) : '') + `<text class="xt tinta s" x="30" y="${y}" style="text-anchor:start">${d}</text>` + (!sirve ? H.f(v.x, H.l(28, y - 5, 34 + d.length * 6.6, y - 5, 'lir'), `no${i}`) : ''), 0, `dato${i}`); }).join('')
        + H.f(cl(1 - 2 * v.r), capsula(288, 96, 1.7, -14, 'nave'), 'deriva') + H.f(cl(2 * v.r - 1), H.t(288, 74, '3 · 88.5', 'b') + H.t(288, 104, '265.5', 'B hl') + H.t(288, 124, 'minutos', 's hm'), 'cuenta');
    },
  };
  // Un pasillo con cabezas: la fila crece o se acorta.
  M['nr-pb-sala'] = {
    alto: 170, v: { n: 26 },
    mandos: { n: { et: 'Personas en la sala', min: 5, max: 50, paso: 1, cara: 'h', en: v => [20 + v.n * 6, 98], de: x => (x - 20) / 6 } },
    calc: () => ({}),
    dib(v) {
      return H.noche(170) + H.suelo(124, 170) + H.r(108, 14, 124, 46, 'hueco', 5) + H.p('M114 44 Q134 14 154 38 T194 36 T226 30', 'lil') + H.r(28, 22, 58, 34, 'hueco', 4) + H.r(254, 22, 58, 34, 'hueco', 4) + seq(N(v.n)).map(i => H.g(23 + i * 6, 124, 1, H.r(-2.4, -14, 4.8, 14, ['tela1', 'tela2', 'tela3'][Math.floor(i / 5) % 3], 2) + H.c(0, -17, 2.7, i % 3 ? 'piel1' : 'piel2'), 0, `in${i}`)).join('') + [0, 10, 20, 30, 40, 50].map(k => H.l(20 + k * 6, 126, 20 + k * 6, 132, 'li') + H.t(20 + k * 6, 146, k, 's hm')).join('');
    },
    lee: v => `$\\text{en la sala: } ${N(v.n)}$`, dice: v => (v.n === 26 ? 'Así empieza la mañana: 26.' : v.n < 26 ? `Hay ${26 - N(v.n)} menos que al empezar.` : `Hay ${N(v.n) - 26} más que al empezar.`),
  };
  // Barras: la pequeña y la que lleva «tantas veces» o «tanto más».
  const caja = (x, y, w, cls, s, nom) => H.g(x, y, 1, H.r(0, 0, w, 32, cls, 3) + (s ? tinta(w / 2, 21, s, 'b') : ''), 0, nom);
  M['nr-pb-barras'] = {
    alto: 184, v: { ve: 1, c: 0, r: 0, ma: 0, q: 0, f: 0 }, ...nada,
    dib(v) {
      const w = 42, s = v.r > 0.5 ? '12' : '';
      return H.noche(184) + H.f(cl(2 * v.ve - 1), H.t(20, 46, 'agua', 'ha', 'start') + H.t(20, 112, 'comida: 5 veces', 'ho', 'start') + caja(20, 54, w, 'azul', s, 'ag') + (v.c > 0.02 ? seq(5).map(i => H.f(v.c, caja(20 + i * (w + 2), 120, w, 'oro', s, `co${i}`), `fco${i}`)).join('') : '') + H.t(320, 28, 'juntos: 72 kilos', 'b', 'end'), 'veces')
        + H.f(cl(2 * v.ma - 1), H.t(20, 46, 'guantes', 'ha', 'start') + H.t(20, 112, 'cámara', 'ho', 'start') + caja(20, 54, 96, 'azul', v.f > 0.5 ? '18' : '', 'gu') + caja(20, 120, 96, 'oro', v.f > 0.5 ? '18' : '', 'ca') + H.g(118 + 90 * v.q, 120 - 66 * v.q, 1, H.r(0, 0, 75, 32, 'fuego', 3) + tinta(37, 21, '14 más', 's b'), 0, 'resto') + H.t(320, 28, 'juntos: 50 kilos', 'b', 'end') + H.f(v.f, H.t(210, 142, '18 y 18 + 14 = 32', 'b hl', 'start').replace('x="210"', 'x="140"'), 'fin'), 'mas');
    },
  };
  M['nr-pb-veces'] = {
    alto: 184, v: { x: 3 },
    mandos: { x: { et: 'La barra pequeña', min: 1, max: 11, paso: 1, cara: 'h', en: v => [20 + v.x * 4.2, 62], de: x => (x - 20) / 4.2 } },
    calc: v => ({ t: 7 * v.x }),
    dib: (v, K, c) => H.noche(184) + H.t(20, 36, 'aire', 'ha', 'start') + H.t(20, 110, 'agua: 6 veces', 'ho', 'start') + H.r(20, 46, v.x * 4.2, 32, 'azul', 2) + seq(6).map(i => H.r(20 + i * v.x * 4.2, 120, v.x * 4.2 - 1.5, 32, 'oro', 2).replace('<rect', `<rect data-xk="ve${i}"`)).join('') + H.t(320, 36, `juntos: ${N(c.t)}`, 'b', 'end') + H.t(320, 58, 'deben ser 56', 's hl', 'end') + H.t(96, 68, N(v.x), 'b ha', 'start') + H.t(20, 174, N(6 * v.x), 'b ho', 'start'),
    lee: (v, c) => `$${N(v.x)} + 6 \\cdot ${N(v.x)} = ${N(c.t)}$`, dice: (v, c) => `Siete pedazos de ${N(v.x)} hacen ${N(c.t)} kilos.`,
  };
  M['nr-pb-mas'] = {
    alto: 184, v: { x: 12 },
    mandos: { x: { et: 'La barra pequeña', min: 5, max: 40, paso: 1, cara: 'h', en: v => [20 + v.x * 5.2, 62], de: x => (x - 20) / 5.2 } },
    calc: v => ({ t: 2 * v.x + 10 }),
    dib: (v, K, c) => H.noche(184) + H.t(20, 36, 'traje', 'ha', 'start') + H.t(20, 110, 'silla: 10 más', 'ho', 'start') + H.r(20, 46, v.x * 5.2, 32, 'azul', 2) + H.r(20, 120, v.x * 5.2, 32, 'oro', 2) + H.r(21 + v.x * 5.2, 120, 51, 32, 'fuego', 2) + tinta(46.5 + v.x * 5.2, 141, '10', 'b') + tinta(34, 68, N(v.x), 'b') + tinta(34, 141, N(v.x), 'b') + H.t(320, 28, `juntos: ${N(c.t)} · deben ser 64`, 's hl', 'end'),
    lee: (v, c) => `$${N(v.x)} + (${N(v.x)} + 10) = ${N(c.t)}$`, dice: (v, c) => `Uno pesa ${N(v.x)} y el otro ${N(v.x) + 10}. Juntos, ${N(c.t)}.`,
  };
  // La órbita: vueltas contadas y, abajo, los pasos del plan.
  M['nr-pb-orbita'] = {
    alto: 184, v: { t: 0, a: 0, b: 0, c: 0 }, ...nada,
    dib(v) {
      const g = v.t * 2 * Math.PI - Math.PI / 2, x = 82 + 66 * Math.cos(g), y = 92 + 66 * Math.sin(g), paso = (yy, n, tx, res, on, nom) => H.f(on, H.r(176, yy, 152, 42, 'hueco', 6) + H.t(186, yy + 17, `${n}. ${tx}`, 's hm', 'start') + H.t(186, yy + 35, res, 'b', 'start'), nom);
      return H.noche(184) + H.c(82, 92, 44, 'azul') + H.p('M58 66 Q72 54 86 64 Q88 78 74 82 Q70 98 60 90 Q50 78 58 66 Z M92 92 Q110 86 116 100 Q108 122 96 120 Q88 104 92 92 Z', 'verde') + H.p('M82 48 A44 44 0 0 1 82 136 A60 60 0 0 0 82 48 Z', 'velo') + H.p('M82 26 A66 66 0 1 1 81.9 26', 'li pun fino') + capsula(x, y, 0.72, g * 180 / Math.PI + 180, 'nave') + paso(14, 1, 'dando vueltas', '265.5 minutos', v.a, 'p1') + paso(66, 2, 'subir y bajar: 30', '295.5 minutos', v.b, 'p2') + paso(118, 3, 'a horas: ÷ 60', 'casi 5 horas', v.c, 'p3');
    },
  };
  // Kiosco: lo que se vende sube contra la línea de lo que costó. 60 cohetes, 2 000 cada uno.
  M['nr-pb-kiosco'] = {
    alto: 184, v: { n: 10 },
    mandos: { n: { et: 'Cohetes vendidos', min: 0, max: 60, paso: 5, cara: 'v', en: v => [306, 150 - v.n * 2], de: (x, y) => (150 - y) / 2 } },
    calc: v => ({ g: 2 * v.n - 90 }),
    dib(v, K, c) {
      const mini = (x, y, on, nom) => H.g(x, y, 1, H.p('M-4 0 V-10 L0 -17 L4 -10 V0 Z', on ? 'gris2' : 'papel') + H.p('M-4 -4 L-7 1 H-4 Z M4 -4 L7 1 H4 Z', on ? 'gris2' : 'rojo'), 0, nom);
      return H.noche(184) + H.suelo(150, 184) + H.r(12, 16, 178, 134, 'barro2', 4) + H.r(18, 22, 166, 122, 'hueco', 2) + [0, 1, 2].map(b => H.r(18, 60 + b * 40, 166, 3, 'barro').replace('<rect', `<rect data-xk="es${b}"`)).join('') + seq(30).map(i => mini(28 + (i % 10) * 16.2, 59 + Math.floor(i / 10) * 40, i < v.n / 2, `mi${i}`)).join('')
        + H.r(216, 150 - v.n * 2, 84, v.n * 2, c.g >= 0 ? 'lima' : 'oro', 2) + H.l(204, 60, 332, 60, 'lir pun') + H.t(204, 50, 'costó 90 mil', 's hr', 'start') + H.t(258, 170, `${2 * N(v.n)} mil`, 'b') + H.t(100, 170, `vendidos: ${N(v.n)}`, 'b');
    },
    lee: (v, c) => `$${N(v.n)} \\cdot 2\\,000 - 90\\,000 = ${c.g < 0 ? '-' : ''}${milT(Math.abs(c.g) * 1000)}$`,
    dice: (v, c) => (c.g < 0 ? `Todavía faltan ${-N(c.g)} mil para recuperar lo gastado.` : c.g > 0 ? `Ganancia: ${N(c.g)} mil.` : 'Ni gana ni pierde: recuperó lo gastado.'),
  };
  // Máquina de pasos, de ida y de vuelta.
  M['nr-pb-regreso'] = {
    alto: 184, v: { ida: 0, v1: 0, v2: 0, k: 0 }, ...nada,
    dib(v) {
      const caj = (x, y, s, cls, nom, on = 1) => H.f(on, H.r(x - 27, y - 22, 54, 44, 'hueco', 8) + H.t(x, y + 7, s, `B ${cls}`), nom), fl = (x1, x2, y, s, cls, on, nom) => { const d = Math.sign(x2 - x1); return H.f(on, H.l(x1, y, x2 - d * 6, y, cls === 'ha' ? 'lia' : 'lio') + H.p(`M${x2} ${y} L${x2 - d * 9} ${y - 5} V${y + 5} Z`, cls === 'ha' ? 'azul' : 'oro') + H.t((x1 + x2) / 2, y + (cls === 'ha' ? -9 : 20), s, `b ${cls}`), nom); };
      return H.noche(184) + caj(48, 92, v.v2 > 0.5 ? '7' : '?', v.v2 > 0.5 ? 'hl' : 'ho', 'ini') + caj(170, 92, v.v1 > 0.5 ? '13' : '', 'ho', 'med') + caj(292, 92, '52', '', 'fin', v.ida) + fl(62, 156, 56, '+ 6', 'ha', 1, 'f1') + fl(184, 278, 56, '· 4', 'ha', v.ida, 'f2') + fl(278, 184, 128, '÷ 4', 'ho', v.v1, 'g1') + fl(156, 62, 128, '− 6', 'ho', v.v2, 'g2') + H.f(v.k, H.t(170, 178, '7 + 6 = 13 y 13 · 4 = 52', 'hl'), 'prueba');
    },
  };
  // Línea del tiempo del conteo: el arranque se corre y la pausa (2 h 17 min) lo sigue. Minutos desde medianoche.
  const hora = m => `${Math.floor(m / 60)}:${String(N(m) % 60).padStart(2, '0')}`, TX = m => 20 + (m - 360) * 1.16;
  M['nr-pb-conteo'] = {
    alto: 184, v: { h: 390 },
    mandos: { h: { et: 'Hora sin pausas', min: 370, max: 490, paso: 10, cara: 'h', en: v => [TX(v.h), 130], de: x => (x - 20) / 1.16 + 360 } },
    calc: v => ({ d: v.h + 137 }),
    dib(v, K, c) {
      const r = (x, m, nom, et, cls) => H.g(x, 52, 1, H.c(0, 0, 28, 'gris2') + H.c(0, 0, 25, 'papel') + seq(12).map(i => H.l(21 * Math.sin(i * Math.PI / 6), -21 * Math.cos(i * Math.PI / 6), 24 * Math.sin(i * Math.PI / 6), -24 * Math.cos(i * Math.PI / 6), 'lin')).join('') + H.l(0, 0, 13 * Math.sin(m / 360 * Math.PI), -13 * Math.cos(m / 360 * Math.PI), 'lig grueso') + H.l(0, 0, 20 * Math.sin(m / 30 * Math.PI), -20 * Math.cos(m / 30 * Math.PI), 'lir'), 0, nom) + H.t(x + 38, 48, et, 's hm', 'start') + H.t(x + 38, 68, hora(m), `b ${cls}`, 'start');
      return H.noche(184) + r(40, v.h, 'rel1', 'sin pausas', 'ha') + r(206, c.d, 'rel2', 'despegue', 'ho') + H.l(14, 150, 326, 150) + [360, 420, 480, 540, 600].map(m => H.l(TX(m), 146, TX(m), 154) + H.t(TX(m), 172, `${m / 60}:00`, 's hm')).join('') + H.r(TX(v.h), 118, 137 * 1.16, 24, 'fuego', 3) + tinta(TX(v.h) + 90, 135, '2 h 17 min', 's b') + H.l(TX(587), 108, TX(587), 158, 'lil') + H.t(TX(587), 104, '9:47', 's hl');
    },
    lee: (v, c) => `$\\text{${hora(v.h)}} + \\text{2:17} = \\text{${hora(c.d)}}$`, dice: (v, c) => (c.d < 587 ? 'Despegaría antes de las 9:47.' : c.d > 587 ? 'Despegaría después de las 9:47.' : 'Cae justo en las 9:47.'),
  };
  // Recta de miles con tramos.
  const EX = q => 20 + q * 2.4;
  const ER = q => 20 + q * 3.7, COSTOS = [38.2, 21.9, 12.4];
  const tramos = (l, y, h, cls, nom) => l.reduce(([s, a], q, i) => [s + H.g(ER(a), y, 1, H.r(0, 0, q * 3.7 - 1.5, h, cls[i], 3) + tinta(q * 1.85, h / 2 + 5, Math.abs(q - COSTOS[i]) < Math.abs(q - N(COSTOS[i] / 10) * 10) ? COSTOS[i] : N(COSTOS[i] / 10) * 10, 's b'), 0, `${nom}${i}`), a + q], ['', 0])[0];
  M['nr-pb-redondo'] = {
    alto: 184, v: { a: 38.2, b: 21.9, c: 12.4, e: 0, x: 0, m: 0 }, ...nada,
    dib(v) {
      const l = [v.a, v.b, v.c];
      return H.noche(184) + H.f(cl(1 - 2 * v.m), tramos(l, 74, 34, ['azul', 'oro', 'lima'], 'tr') + H.l(20, 120, 320, 120) + seq(9).map(i => H.l(ER(i * 10), 116, ER(i * 10), 124)).join('') + [0, 40, 80].map(k => H.t(ER(k), 142, k ? `${k} mil` : '0', 's hm')).join('') + H.f(v.e, H.t(20, 58, 'más o menos 70 mil', 'b hl', 'start'), 'est') + H.f(v.x, H.t(20, 168, 'la cuenta exacta: 72 500', 'b', 'start'), 'exa'), 'recta')
        + H.f(cl(2 * v.m - 1), H.r(80, 34, 180, 118, 'gris2', 10) + H.r(94, 46, 152, 40, 'hueco', 4) + H.t(238, 74, '725 000', 'B hr', 'end') + seq(10).map(i => H.r(98 + (i % 5) * 30, 98 + Math.floor(i / 5) * 24, 24, 17, i === 4 || i === 9 ? 'oro' : 'papel', 3)).join('') + H.t(170, 174, '¿le crees?', 'b ho'), 'aparato');
    },
  };
  M['nr-pb-estima'] = {
    alto: 184, v: { x: 40 },
    mandos: { x: { et: 'Tu estimación', min: 0, max: 120, paso: 10, cara: 'h', en: v => [EX(v.x), 122], de: x => (x - 20) / 2.4 } },
    calc: () => ({}),
    dib: v => H.noche(184) + [['47 800', 62, 'azul'], ['21 300', 170, 'oro'], ['18 600', 278, 'lima']].map(([p, x, c], i) => H.g(x, 0, 1, H.r(-44, 18, 88, 44, 'papel', 5) + H.r(-44, 18, 88, 8, c, 3) + H.c(0, 22, 3, 'negro') + tinta(0, 50, p, 'b'), 0, `et${i}`)).join('') + H.r(20, 116, v.x * 2.4, 12, 'fuego', 3) + H.l(20, 140, 320, 140) + seq(13).map(i => H.l(EX(i * 10), 136, EX(i * 10), 144)).join('') + [0, 50, 100].map(k => H.t(EX(k), 162, k ? `${k} mil` : '0', 's hm')).join('') + H.t(EX(v.x), 98, N(v.x), 'b ho'),
    lee: v => `$\\text{más o menos } ${milT(v.x * 1000)}$`, dice: () => 'Lleva cada precio a la decena de mil más cercana y suma.',
  };
  // Un billete de 100 mil: lo que se gasta y lo que vuelve.
  M['nr-pb-vuelto'] = {
    alto: 184, v: { v: 90 },
    mandos: { v: { et: 'El vuelto', min: 6, max: 96, paso: 2, cara: 'h', en: v => [320 - v.v * 3, 118], de: x => (320 - x) / 3 } },
    calc: v => ({ g: 100 - v.v }),
    dib: (v, K, c) => H.noche(184) + [0, 1, 2].map(i => H.g(66 + i * 104, 40, 1, H.r(-44, -20, 88, 40, 'oro', 4) + H.l(22, -20, 22, 20, 'lin pun') + H.c(-44, 0, 5, 'hueco') + H.c(44, 0, 5, 'hueco') + tinta(-10, 6, '18 mil', 'b'), 0, `bol${i}`)).join('') + H.r(20, 92, 300, 52, 'verde', 5) + H.r(20, 92, c.g * 3, 52, 'fuego', 5) + H.c(290, 118, 15, 'velo') + H.t(20, 84, 'pagas con 100 mil', 's', 'start') + H.t(20, 168, `se gastan ${N(c.g)} mil`, 'ho', 'start') + H.t(320, 168, `vuelven ${N(v.v)} mil`, 'b hl', 'end'),
    lee: (v, c) => `$100\\,000 - ${milT(c.g * 1000)} = ${milT(v.v * 1000)}$`, dice: (v, c) => `Quedaría un gasto de ${N(c.g)} mil. Compáralo con las 3 boletas.`,
  };
  // El paseo: ida y vuelta con 80 000 pesos de gasolina. Un galón rinde 40 km y cuesta 16 000.
  M['nr-pb-paseo'] = {
    alto: 184, v: { d: 30 },
    mandos: { d: { et: 'Kilómetros de ida', min: 10, max: 140, paso: 10, cara: 'h', en: v => [40 + v.d * 1.95, 106], de: x => (x - 40) / 1.95 } },
    calc: v => ({ g: v.d / 20, p: v.d * 0.8 }),
    dib(v, K, c) {
      return H.noche(184) + H.p('M0 140 L60 92 L110 130 L170 78 L236 128 L286 96 L340 134 V184 H0 Z', 'monte') + H.suelo(138, 184) + H.casa(26, 140, 0.62) + H.r(0, 142, 340, 16, 'gris2') + H.l(0, 150, 340, 150, 'lio pun') + H.carro(40 + v.d * 1.95, 146, 0.72).replace(/<path[^>]*M40 -14[^>]*>/, '') + [0, 40, 80, 120].map(k => H.t(40 + k * 1.95, 176, k ? `${k} km` : '0', 's hm')).join('')
        + H.r(92, 14, 190, 20, 'hueco', 4) + H.r(92, 14, Math.min(190, c.p * 1.9), 20, c.p > 80 ? 'rojo' : 'lima', 4) + H.l(244, 9, 244, 39, 'lib') + H.t(84, 29, 'gasto', 's', 'end') + H.t(244, 54, 'tienes 80 mil', 's') + H.t(20, 54, `${N(c.p)} mil`, 'b ho', 'start');
    },
    lee: (v, c) => `$\\tfrac{2 \\cdot ${N(v.d)}}{40} \\cdot 16\\,000 = ${milT(c.p * 1000)}$`, dice: (v, c) => `Ida y vuelta son ${2 * N(v.d)} km: ${n2(c.g)} ${c.g === 1 ? 'galón' : 'galones'}.`,
  };
  M['nr-pb-v4'] = hisVueltas([
    () => H.r(0, 112, 340, 68, 'gris2') + H.p('M20 104 Q30 20 150 20 L190 20 Q310 20 320 104 Z', 'agua2') + H.l(170, 20, 170, 104, 'lig grueso') + [70, 118, 222, 270].map((x, i) => H.g(x, 142, 1, H.c(0, 0, 17, 'negro') + H.l(0, 0, 11 * Math.cos(i * 1.4), -11 * Math.abs(Math.sin(i * 1.4 + 0.5)), 'lil') + H.c(0, 0, 2.4, 'papel'), 0, `rj${i}`)).join('') + H.g(170, 140, 1, H.r(-24, -34, 48, 66, 'papel', 3) + [0, 1, 2, 3].map(i => H.p(`M-18 ${-20 + i * 14} L-14 ${-16 + i * 14} L-8 ${-25 + i * 14}`, 'liv') + H.l(-2, -20 + i * 14, 18, -20 + i * 14, 'lin')).join(''), 0, 'chequeo'),
    () => H.suelo(150, 180) + gente('enf1', 78, 158, 1.4, { tela: 2, pelo: 'largo', mano: [28, -40] }) + gente('enf2', 262, 158, 1.4, { tela: 3, piel: 2, pelo: 'corto', mano: [-28, -40] }) + H.g(170, 98, 1, H.r(-22, -44, 44, 60, 'vidrio', 8) + H.r(-12, -54, 24, 11, 'gris', 3) + H.r(-22, -14, 44, 30, 'agua', 6) + H.l(0, 16, 0, 44, 'lia') + H.p('M-10 -34 H10 M0 -44 V-24', 'lir grueso'), 0, 'suero'),
    () => H.suelo(150, 180) + [['6:15', 62, 'salir'], ['6:25', 170, 'bus'], ['7:00', 278, 'llegar']].map(([h, x, s], i) => H.g(x, 78, 1, H.r(-34, -22, 68, 40, 'hueco', 6) + H.t(0, 7, h, 'b ho') + H.t(0, 40, s, 's'), 0, `ho${i}`)).join('') + [[242, 206], [134, 98]].map(([a, b]) => H.l(a, 78, b + 6, 78, 'lil') + H.p(`M${b} 78 L${b + 9} 73 V83 Z`, 'lima')).join('') + H.t(224, 62, '35 min', 's hl') + H.t(116, 62, '10 min', 's hl') + H.r(140, 132, 62, 26, 'fuego', 5) + H.r(146, 137, 50, 9, 'agua') + H.c(154, 159, 5, 'negro') + H.c(188, 159, 5, 'negro'),
    () => H.suelo(150, 180) + H.r(70, 22, 200, 116, 'gris2', 8) + H.r(78, 30, 184, 100, 'hueco', 4) + H.r(150, 138, 40, 14, 'gris2') + [0, 1, 2, 3, 4].map(i => H.t(90, 50 + i * 18, i + 1, 's hm', 'start') + H.r(106 + (i % 3) * 12, 42 + i * 18, [96, 70, 84, 58, 90][i], 8, ['azul', 'oro', 'lima', 'azul', 'oro'][i], 3)).join(''),
  ]);

  xpNarra('ari-problemas-4', {
    historia: simMira('nr-pb-langley', 'Un astronauta se prepara para despegar. Pero antes pide ayuda a **una persona**, no a una máquina.', {}, [
      ['Estados Unidos, 1962. John Glenn va a dar vueltas a la Tierra. La ruta la calculó un computador.', {}],
      ['Los computadores son nuevos y a veces fallan. ¿Quién se fía?', { q: 0.01 }],
      ['Glenn pide que Katherine Johnson repita las cuentas a mano.', { pc: 0, q: 0, kj: 1 }],
      ['Son páginas y páginas de pasos. Un error, y la cápsula cae donde no es.', { kj: 0.99 }],
      ['¿Cómo se resuelve un problema tan largo sin perderse?', { q: 1 }],
    ], 'Un problema largo no se adivina: se **parte en pasos**.'),
    recuerda: xpLazo('ari-operar-5', simHaz('nr-pb-hojas', 'Sobre el escritorio hay **7** hojas sueltas y **3** carpetas de **5** hojas. Arma la pila con todas.',
      { hasta: (c, v) => v.n === 22, sol: { n: 22 }, predice: { q: '¿Cuántas hojas hay?', ops: ['22', '50', '15'], bien: 0, porque: 'Primero las carpetas: 3 · 5 = 15. Después 7 + 15 = 22. Con 10 · 5 = 50 inventas hojas.' } }, 'La **multiplicación** va antes que la suma: así lo cuenta la historia.')),
    ideas: [
      ['Leer antes de calcular', ['pb-bus-datos'],
        simMira('nr-pb-datos', 'El vuelo de Glenn trae muchos números. **No todos** sirven para cada pregunta.', {}, [
          ['Empieza por la pregunta: minutos dando vueltas.', { p: 1 }],
          ['¿Qué datos hablan de eso? Las 3 vueltas y los 88.5 minutos.', { s: 1 }],
          ['La hora y la altura sobran. Son ciertas, pero no ayudan.', { x: 1 }],
          ['Ahora sí, haz la cuenta con esos dos.', { r: 1 }, '$3 \\cdot 88.5 = 265.5$'],
        ], 'Primero la **pregunta**, luego los datos que la responden. Lo demás sobra.'),
        simHaz('nr-pb-sala', 'En la sala de control hay **26** personas y 3 pantallas. Salen **9** a desayunar y entran **14**. Mueve la fila como en la historia.',
          { hasta: (c, v) => v.n === 31, sol: { n: 31 }, predice: { q: '¿Cuántas quedan?', ops: ['49', '34', '31'], bien: 2, porque: '26 − 9 = 17 y 17 + 14 = 31. Las pantallas no son personas: sobran.' } }, 'Cada frase de la historia es **un paso**: salir resta, entrar suma.')],
      ['Dibujar barras', ['pb-barras-veces', 'pb-barras-mas'],
        simMira('nr-pb-barras', 'Cuando no conoces ninguna cantidad, **dibújala**. Imagina el equipaje de un vuelo.', {}, [
          ['Agua y comida pesan 72 kilos. La comida pesa 5 veces lo que el agua.', { c: 1 }],
          ['Son 6 pedazos iguales. Cada uno, 12: agua 12, comida 60.', { r: 1 }, '$72 \\div 6 = 12$'],
          ['Otra: guantes y cámara, 50 kilos. La cámara pesa 14 más.', { ve: 0, ma: 1 }],
          ['Quita esos 14 y quedan dos barras iguales.', { q: 1 }, '$50 - 14 = 36$'],
          ['Cada una, 18. La cámara, 32.', { f: 1 }, '$36 \\div 2 = 18$'],
        ], '«Veces»: cuenta **pedazos** iguales. «Más que»: quita lo que **sobra** y divide.'),
        simHaz('nr-pb-veces', 'El aire y el agua pesan **56** kilos. El agua pesa **6 veces** lo que el aire. Estira la barra azul.',
          { hasta: (c, v) => v.x === 8, sol: { x: 8 }, predice: { q: '¿Cuánto pesa el aire?', ops: ['9', '8', '50'], bien: 1, porque: 'Hay 6 pedazos de agua y 1 de aire: 7 en total. 56 ÷ 7 = 8.' } }, 'No olvides contar la **barra pequeña**.'),
        xpLazo('ari-operar-2', simHaz('nr-pb-mas', 'El traje y la silla pesan **64** kilos. La silla pesa **10 más**. Estira la barra azul hasta cuadrar.',
          { hasta: (c, v) => v.x === 27, sol: { x: 27 }, predice: { q: '¿Cuánto pesa el traje?', ops: ['32', '22', '27'], bien: 2, porque: '64 − 10 = 54 y 54 ÷ 2 = 27. Con 32 la silla pesaría lo mismo que el traje.' } }, '«10 más» **no** es la mitad más 10.'))],
      ['Un plan de varios pasos', ['pb-plan-tienda'],
        simMira('nr-pb-orbita', '¿Cuántas **horas** dura todo el vuelo? No sale en una sola cuenta.', {}, [
          ['Primero, lo que ya sabes: tres vueltas de 88.5 minutos.', { t: 0.9, a: 1 }],
          ['Eso no es la respuesta. Falta subir y bajar, unos 30 minutos.', { t: 1.8, b: 1 }, '$265.5 + 30 = 295.5$'],
          ['Y la pregunta pide horas: divide entre 60.', { t: 2.8, c: 1 }, '$295.5 \\div 60 \\approx 4.9$'],
          ['El vuelo real duró 4 horas y 55 minutos.', { t: 3 }],
        ], 'Cada paso responde una pregunta **pequeña** que hace falta para la grande.'),
        simHaz('nr-pb-kiosco', 'Un kiosco compra **3** cajas de 20 cohetes de juguete, a **30 000** la caja. Vende cada uno a **2 000**. Véndelos hasta recuperar lo gastado.',
          { hasta: (c, v) => v.n === 45, sol: { n: 45 }, predice: { q: '¿Con cuántos recupera el dinero?', ops: ['15', '45', '60'], bien: 1, porque: 'Gastó 3 · 30 000 = 90 000. Y 90 000 ÷ 2 000 = 45. Con 15 solo paga una caja.' } }, 'Ganancia = lo que **vende** menos lo que **costó**. Los otros 15 son ganancia.')],
      ['De atrás para adelante', ['pb-hacia-atras'],
        simMira('nr-pb-regreso', 'Katherine contaba que así hacía rutas: le decían dónde debía **caer** la cápsula y ella calculaba hacia atrás.', {}, [
          ['Pruébalo con un número secreto. Primero le suman 6.', {}],
          ['Luego lo multiplican por 4 y llega a 52.', { ida: 1 }],
          ['Devuélvete: lo último que se hizo se deshace primero.', { v1: 1 }, '$52 \\div 4 = 13$'],
          ['Y ahora se quitan los 6.', { v2: 1 }, '$13 - 6 = 7$'],
          ['Compruébalo hacia adelante: de 7 se llega otra vez a 52.', { k: 1 }],
        ], 'Desde el final, cada paso con su **contrario** y en orden **inverso**.'),
        xpLazo('ari-medidas-3', simHaz('nr-pb-conteo', 'El cohete despegó a las **9:47**, y antes el conteo se detuvo **2 h 17 min** en total. Corre la salida hasta donde estaría sin esas pausas.',
          { hasta: (c, v) => v.h === 450, sol: { h: 450 }, predice: { q: '¿A qué hora habría salido sin pausas?', ops: ['12:04', '7:30', '7:40'], bien: 1, porque: 'Se devuelve el reloj: 9:47 − 2:17 = 7:30. Sumando darías con las 12:04, más tarde.' } }, 'Sabías el **final**: la pausa se resta.'))],
      ['Estimar antes', ['pb-estima-mercado'],
        simMira('nr-pb-redondo', 'Tres repuestos cuestan **38 200**, **21 900** y **12 400** pesos. Antes de sumar, calcula a ojo.', {}, [
          ['Son números incómodos. Lleva cada uno a la decena de mil más cercana.', {}],
          ['Quedan 40, 20 y 10 mil. Más o menos 70 mil.', { a: 40, b: 20, c: 10, e: 1 }, '$40\\,000 + 20\\,000 + 10\\,000$'],
          ['La cuenta exacta da 72 500. Está cerca: se puede creer.', { a: 38.2, b: 21.9, c: 12.4, x: 1 }],
          ['¿Y si la calculadora dice 725 000? Hay un cero de más.', { m: 1 }],
        ], 'Una **estimación** no da la respuesta: te avisa cuando está mal.'),
        xpLazo('ari-operar-1', simHaz('nr-pb-estima', 'Tres precios: **47 800**, **21 300** y **18 600**. Lleva la barra a tu estimación, en decenas de mil.',
          { hasta: (c, v) => v.x === 90, sol: { x: 90 }, predice: { q: '¿Cuánto suman, más o menos?', ops: ['70 000', '90 000', '110 000'], bien: 1, porque: '50 + 20 + 20 = 90 mil. Con 70 mil cortaste cifras en vez de redondear.' } }, 'Redondear es ir al **más cercano**: 47 800 está junto a 50 000.'))],
    ],
    aparece: simMira('nr-pb-v4', 'Partir en pasos y revisar salva vidas todos los días.', {}, [
      ['En la cabina, los pilotos siguen una lista de pasos antes de despegar.', {}],
      ['En muchos hospitales, dos personas revisan por separado las medicinas delicadas.', { s: 1 }],
      ['Para llegar a las 7:00 cuentas hacia atrás a qué hora salir.', { s: 2 }],
      ['Y un programa de computador es eso: pasos pequeños, uno detrás de otro.', { s: 3 }],
    ], 'Quien parte bien un problema ya tiene **medio camino**.'),
    error: simHaz('nr-pb-vuelto', 'Error común: parar en la primera cuenta. Compras **3** boletas de **18 000** y pagas con **100 000**. Corre el corte hasta tu **vuelto**.',
      { hasta: (c, v) => v.v === 46, sol: { v: 46 }, predice: { q: '¿Cuánto te devuelven?', ops: ['54 000', '82 000', '46 000'], bien: 2, porque: '54 000 es lo que gastas, no el vuelto. Falta un paso: 100 000 − 54 000 = 46 000.' } }, 'Vuelve a la **pregunta** y comprueba: 54 000 de gasto y 46 000 de vuelto suman 100 000.'),
    errorJuegos: ['pb-revisa-respuesta'],
    problema: simHaz('nr-pb-paseo', 'Tienes **80 000** para gasolina. Un galón cuesta **16 000** y rinde **40 km**. Lleva el carro lo más lejos que puedas, contando el **regreso**.',
      { hasta: (c, v) => v.d === 100, sol: { d: 100 }, predice: { q: '¿Hasta dónde llegas?', ops: ['200 km', '100 km', '50 km'], bien: 1, porque: '80 000 ÷ 16 000 = 5 galones: 200 km. Pero hay que volver, así que 100 de ida.' } }, 'Dinero, galones, kilómetros y regreso: **cuatro** pasos cortos.'),
    final: simMira('nr-pb-langley', 'Katherine termina la última página. ¿Coincide con el **computador**?', { pc: 0, kj: 1 }, [
      ['Sus números y los de la máquina son los mismos. Glenn ya puede volar.', { ok: 1 }],
      ['El 20 de febrero de 1962 despega.', { ok: 0, sube: 1 }],
      ['Da tres vueltas y vuelve sano. Pero cae 64 kilómetros antes del punto previsto.', { kj: 0, mar: 1, m: 1 }],
      ['¿Una suma mala? No. Al planear la bajada faltó un dato: la cápsula ya pesaba menos.', { m: 0.99 }],
    ], 'La máquina hace la cuenta. Preguntar **qué falta** es trabajo de quien piensa.'),
    cierre: 'Lee la pregunta, haz un plan, calcula por pasos y comprueba en la historia.',
  });
}
