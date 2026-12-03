// Preicfes · Matemáticas · mundo icf-ma-potencias: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`). Tres ambientes:
//   1 · Cuadrado y raíz: el taller de baldosas (pilas, patios que se enchapan, semilla de pasto que alcanza o no).
//   2 · Potencias de diez: el microscopio y el telescopio (una lente que salta de × 10 en × 10, vasos que se diluyen).
//   3 · El plano cartesiano: la ciudad en cuadrícula (un dron que se programa, un taxi con taxímetro, un lago que refleja).
// Nada dice la respuesta mientras se arma: lo que se ve es lo que el estudiante construye; los números que faltan salen al
// comprobar o al correr la escena.
const MAPOT = (() => {
  const r2 = x => Math.round(x * 100) / 100;
  const N = x => String(r2(x)).replace('-', '−');
  const T = x => String(r2(x));                                         // en TeX
  const SUP = n => [...String(Math.round(n))].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = f => 1 - (1 - f) * (1 - f);
  const arrastra = t => [['drag', t, { tile: '●', slot: 'ahí' }]];
  // Escribe las cifras D por diez a la X, sin errores de coma flotante: escribe('72', -5) = '0.00072'.
  const escribe = (D, X) => {
    D = String(D).replace(/^0+(?=\d)/, '');
    X = Math.round(X);
    if (X >= 0) return mil(D + '0'.repeat(X));
    const pos = D.length + X;
    const s = pos > 0 ? `${D.slice(0, pos)}.${D.slice(pos)}` : `0.${'0'.repeat(-pos)}${D}`;
    const [e, d] = s.replace(/0+$/, '').replace(/\.$/, '').split('.');
    return mil(e) + (d ? `.${d}` : '');
  };

  // ================================================================== 1 · Cuadrado y raíz cuadrada: el taller de baldosas
  // Una pila de baldosas: lajas apiladas en un huacal; `n` cuántas quedan, `tope` cuántas había.
  const pila = (K, x, yb, n, tope) => {
    const capas = Math.ceil(Math.max(0, Math.min(n, tope)) / Math.max(1, tope) * 14);
    let s = K.pl([[x - 4, yb - 112], [x - 4, yb], [x + 78, yb], [x + 78, yb - 112]], 'lm');
    for (let i = 0; i < capas; i++) s += K.r(x + 1 + (i % 2) * 2, yb - 7 - i * 7, 70, 5.5, 'fg', 1.5);
    return s + K.t(x + 37, yb - 124, mil(Math.max(0, Math.round(n))), 'b') + K.t(x + 37, yb + 16, 'baldosas', 's tm');
  };
  // Cuadrícula fina dentro de un cuadrado de lado s (en celdas de u píxeles).
  const rejilla = (K, x0, y0, s, u, cls = 'ls') => {
    let h = '';
    for (let i = 1; i < s; i++) h += K.l(x0 + i * u, y0, x0 + i * u, y0 + s * u, cls) + K.l(x0, y0 + i * u, x0 + s * u, y0 + i * u, cls);
    return h;
  };

  // 1 · El patio que se enchapa: con una pila de n baldosas, el patio cuadrado más grande que queda completo. Al lanzar, las
  // baldosas vuelan de la pila al patio fila por fila: sobran o faltan. La raíz no exacta queda entre dos cuadrados.
  const PB = { x0: 116, y0: 18, L: 196 };
  const pbLogra = (v, p) => v.s * v.s <= p.n && (v.s + 1) * (v.s + 1) > p.n;
  XG.ensayo('patio-baldosas', {
    guia: arrastra('Arrastra la esquina del patio y toca ▶: las baldosas salen de la pila y lo enchapan.'),
    pie: 'Arrastra la esquina del patio y lanza las baldosas.', alto: () => 240, ms: 2200, intentos: 3,
    lanza: () => [54, 36],
    ini: p => ({ s: p.min }),
    asas: p => { const u = PB.L / p.max; return [{ k: 's', min: p.min, max: p.max, paso: 1, cara: XG.asa.xy, en: v => [PB.x0 + v.s * u, PB.y0 + v.s * u], de: (x, y) => ((x - PB.x0) + (y - PB.y0)) / 2 / u }]; },
    logra: pbLogra,
    resultado: (v, p) => {
      const a = v.s * v.s;
      if (a > p.n) return `Con lado ${N(v.s)} hacían falta ${mil(a)} baldosas: faltaron ${N(a - p.n)}.`;
      if (!pbLogra(v, p)) return `Con lado ${N(v.s)} sobraron ${N(p.n - a)}: alcanzaba para un patio más grande.`;
      return `Con lado ${N(v.s)} el patio quedó completo y sobraron ${N(p.n - a)}.`;
    },
    sol: p => ({ s: Math.floor(Math.sqrt(p.n)) }),
    texto: p => `lado ${Math.floor(Math.sqrt(p.n))}`,
    aviso: (v, p) => `Busca dos cuadrados seguidos: uno que no pase de ${mil(p.n)} y el siguiente, que ya se pasa.`,
    bien: (v, p) => `${v.s} · ${v.s} = ${v.s * v.s} no pasa de ${mil(p.n)}, y con lado ${v.s + 1} harían falta ${(v.s + 1) * (v.s + 1)}: faltarían ${(v.s + 1) * (v.s + 1) - p.n}.`,
    lee: v => `$${T(v.s)}^2 = ${T(v.s * v.s)}$`,
    dib(v, K, p, t, mem) {
      const u = PB.L / p.max, s = Math.round(v.s), a = s * s, pon = Math.min(p.n, a), k = t > 0 ? Math.floor(pon * Math.min(1, t * 1.15)) : 0;
      let h = K.r(PB.x0, PB.y0, PB.L, PB.L, 'fn d', 2);
      mem.rastros.forEach(r => { const q = Math.round(r.v.s) * u; h += K.r(PB.x0, PB.y0, q, q, 'fn d rastro', 1) + K.t(PB.x0 + q + 4, PB.y0 + q + 4, Math.round(r.v.s), 's tm rastro', 'start'); });
      for (let q = 0; q < k; q++) h += K.r(PB.x0 + (q % s) * u + 1, PB.y0 + Math.floor(q / s) * u + 1, u - 2, u - 2, 'fg', 2);
      if (t >= 1 && a > p.n) for (let q = p.n; q < a; q++) h += K.r(PB.x0 + (q % s) * u + 1.5, PB.y0 + Math.floor(q / s) * u + 1.5, u - 3, u - 3, 'mal', 2);
      h += rejilla(K, PB.x0, PB.y0, s, u) + K.r(PB.x0, PB.y0, s * u, s * u, 'fn', 2);
      h += pila(K, 18, 214, p.n - k, p.n);
      if (t >= 1) h += K.t(PB.x0 + PB.L / 2, PB.y0 + PB.L + 18, a > p.n ? `faltan ${a - p.n}` : `sobran ${p.n - a}`, a > p.n ? 's tf' : 's tg');
      return h;
    },
  });

  // 2 · El contraejemplo: «si dos números tienen el mismo cuadrado, son el mismo número». Dos puntos, uno en cada recta; al
  // comprobar crece el cuadrado de cada uno.
  const CC = { ya: 90, yb: 180 };
  const ccX = (p, k) => 34 + (k - p.min) / (p.max - p.min) * 272;
  const recta = (K, p, y, et) => {
    let s = K.l(30, y, 310, y, 'lm') + K.t(14, y + 5, et, 'b ta');
    for (let k = p.min; k <= p.max; k++) s += K.l(ccX(p, k), y - 5, ccX(p, k), y + 5, 'lm') + K.t(ccX(p, k), y + 21, N(k), 's tm');
    return s;
  };
  const cuadroSobre = (K, x, y, k, f, u = 8) => {
    const l = Math.abs(k) * u * f;
    return l < 0.5 ? '' : K.r(x - l / 2, y - 10 - l, l, l, k < 0 ? 'ff' : 'fa', 2) + (f >= 1 ? K.t(x + l / 2 + 6, y - 14, `${N(k)}² = ${N(k * k)}`, 's tg', 'start') : '');
  };
  XG.tacto('contra-cuadrado', {
    guia: arrastra('Arrastra los dos puntos hasta que la afirmación falle.'),
    pie: 'Mueve los dos puntos hasta que la afirmación falle.', alto: () => 214,
    ini: () => ({ a: 2, b: 2 }),
    asas: p => [['a', CC.ya], ['b', CC.yb]].map(([k, y]) => ({ k, min: p.min, max: p.max, paso: 1, cara: XG.asa.h, en: v => [ccX(p, v[k]), y], de: x => p.min + (x - 34) / 272 * (p.max - p.min) })),
    ok: v => v.a * v.a === v.b * v.b && v.a !== v.b,
    sol: () => ({ a: 3, b: -3 }), texto: () => 'un número y su opuesto, como 3 y −3',
    vivo: v => `$a = ${T(v.a)}$, $b = ${T(v.b)}$`,
    dib(v, K, p, f) {
      let s = K.t(170, 22, '¿el mismo cuadrado y dos números distintos?', 's tm') + recta(K, p, CC.ya, 'a') + recta(K, p, CC.yb, 'b');
      if (f > 0) s += cuadroSobre(K, ccX(p, v.a), CC.ya, v.a, ease(f)) + cuadroSobre(K, ccX(p, v.b), CC.yb, v.b, ease(f));
      return s + K.c(ccX(p, v.a), CC.ya, 6, 'fA') + K.c(ccX(p, v.b), CC.yb, 6, 'fA');
    },
    aviso: v => (v.a === v.b ? 'Así los dos son el mismo número y la afirmación se cumple: busca dos números distintos con el mismo cuadrado.'
      : `${N(v.a)}² = ${N(v.a * v.a)} y ${N(v.b)}² = ${N(v.b * v.b)}: no tienen el mismo cuadrado, así que no la contradicen.`),
    bien: v => `${N(v.a)}² y ${N(v.b)}² dan ${N(v.a * v.a)}, pero ${N(v.a)} y ${N(v.b)} son distintos: un número y su opuesto tienen el mismo cuadrado.`,
    lee: v => `$(${T(v.a)})^2 = (${T(v.b)})^2 = ${T(v.a * v.a)}$`,
  });

  // 3 · Dos patios con dos condiciones: entre los dos usan justo la pila y el grande tiene `dif` baldosas más de lado.
  const DP = { b0: 206, xa: 24, xb: 186, u: 8 };
  const dpSol = p => { for (let a = 1; a <= p.max; a++) if (a * a + (a + p.dif) ** 2 === p.total) return { a, b: a + p.dif }; return { a: 1, b: 1 }; };
  XG.tacto('dos-patios', {
    guia: arrastra('Arrastra la esquina de cada patio: los dos crecen por separado.'),
    pie: 'Arrastra la esquina de cada patio.', alto: () => 228,
    ini: () => ({ a: 3, b: 4 }),
    asas: p => [['a', DP.xa], ['b', DP.xb]].map(([k, x0]) => ({ k, min: 1, max: p.max, paso: 1, cara: XG.asa.xy, en: v => [x0 + v[k] * DP.u, DP.b0 - v[k] * DP.u], de: (x, y) => ((x - x0) + (DP.b0 - y)) / 2 / DP.u })),
    ok: (v, p) => v.a * v.a + v.b * v.b === p.total && v.b - v.a === p.dif,
    sol: dpSol, texto: p => `lados ${dpSol(p).a} y ${dpSol(p).b}`,
    vivo: v => `lados $${T(v.a)}$ y $${T(v.b)}$`,
    dib(v, K, p, f) {
      let s = K.t(170, 22, `${mil(p.total)} baldosas en total`, 's tm') + K.l(14, DP.b0, 326, DP.b0, 'lm');
      [['a', DP.xa, 'chico'], ['b', DP.xb, 'grande']].forEach(([k, x0, et]) => {
        const n = Math.round(v[k]), l = v[k] * DP.u;
        s += K.r(x0, DP.b0 - l, l, l, 'fg', 1) + rejilla(K, x0, DP.b0 - l, n, DP.u) + K.t(x0 + 64, DP.b0 + 16, et, 's tm');
        if (f > 0) s += K.f(f, K.t(x0 + l / 2, DP.b0 - l / 2 + 6, N(v[k] * v[k]), 'b'));
      });
      return s + K.f(f, K.t(170, 44, `${N(v.a * v.a)} + ${N(v.b * v.b)} = ${N(v.a * v.a + v.b * v.b)}`, 'ta'));
    },
    aviso: (v, p) => (v.b - v.a !== p.dif ? `El grande debe tener ${p.dif} baldosas más de lado que el chico: ahora le lleva ${N(v.b - v.a)}.`
      : `Con lados ${N(v.a)} y ${N(v.b)} se usan ${N(v.a * v.a)} + ${N(v.b * v.b)} = ${N(v.a * v.a + v.b * v.b)} baldosas, no ${mil(p.total)}.`),
    bien: (v, p) => `${v.a}² + ${v.b}² = ${v.a * v.a} + ${v.b * v.b} = ${mil(p.total)}, y el grande le lleva ${p.dif} de lado al chico.`,
    lee: v => `$${T(v.a)}^2 + ${T(v.b)}^2 = ${T(v.a * v.a + v.b * v.b)}$`,
  });

  // 4 · La semilla de pasto: alcanza para n m². El jardín cuadrado más grande, en décimas de metro, que queda sembrado entero.
  const RS = { x0: 40, y0: 18, u: 20, ry: 214 };
  const t10 = s => Math.round(s * 10);
  const rsLogra = (v, p) => t10(v.s) ** 2 <= p.n * 100 && (t10(v.s) + 1) ** 2 > p.n * 100;
  const rsSol = p => { let t = Math.floor(Math.sqrt(p.n * 100)); while (t * t > p.n * 100) t--; return { s: t / 10 }; };
  XG.ensayo('raiz-semillas', {
    guia: arrastra('Arrastra el borde del jardín sobre la regla y toca ▶: la semilla se riega.'),
    pie: 'Arrastra el lado del jardín sobre la regla y riega la semilla.', alto: () => 244, ms: 2000, intentos: 3,
    lanza: () => [292, 210],
    ini: p => ({ s: p.min }),
    asas: p => [{ k: 's', min: p.min, max: p.max, paso: 0.1, cara: XG.asa.h, en: v => [RS.x0 + v.s * RS.u, RS.ry], de: x => (x - RS.x0) / RS.u }],
    logra: rsLogra,
    resultado: (v, p) => {
      const a = r2(v.s * v.s);
      if (a > p.n) return `Con lado ${N(v.s)} m el jardín pide ${N(a)} m²: faltó semilla.`;
      if (!rsLogra(v, p)) return `Con lado ${N(v.s)} m sobraron ${N(p.n - a)} m² de semilla: cabía un jardín más grande.`;
      return `Con lado ${N(v.s)} m se siembran ${N(a)} m² y sobra muy poco.`;
    },
    sol: rsSol, texto: p => `lado ${N(rsSol(p).s)} m`,
    aviso: (v, p) => `Encierra la raíz de ${p.n} entre dos enteros, prueba el punto medio y afina de décima en décima.`,
    bien: (v, p) => `${N(v.s)} · ${N(v.s)} = ${N(v.s * v.s)} no pasa de ${p.n}; con ${N(v.s + 0.1)} serían ${N((v.s + 0.1) ** 2)}, que ya se pasa.`,
    lee: v => `$${T(v.s)}^2 = ${T(v.s * v.s)}$`,
    dib(v, K, p, t, mem) {
      const { x0, y0, u, ry } = RS, L = v.s * u, a = v.s * v.s, sembrado = Math.min(p.n, a) * Math.min(1, t * 1.1), alto = a ? sembrado / a * L : 0;
      let h = '';
      mem.rastros.forEach(r => { h += K.r(x0, y0, r.v.s * u, r.v.s * u, 'fn d rastro', 1); });
      h += K.r(x0, y0, L, L, 'fc', 2);
      if (t > 0) h += K.r(x0, y0, L, alto, 'su', 2);
      if (t >= 1 && a > p.n) h += K.r(x0, y0 + alto, L, L - alto, 'mal', 2) + K.t(x0 + L / 2, y0 + alto + (L - alto) / 2 + 5, `faltan ${N(a - p.n)} m²`, 's tf');
      for (let m = 1; m < v.s; m++) h += K.l(x0 + m * u, y0, x0 + m * u, y0 + L, 'lr') + K.l(x0, y0 + m * u, x0 + L, y0 + m * u, 'lr');
      // La regla en metros.
      h += K.l(x0, ry, x0 + 9 * u, ry, 'lm');
      for (let m = 0; m <= 9; m++) h += K.l(x0 + m * u, ry - 5, x0 + m * u, ry + 5, 'lm') + K.t(x0 + m * u, ry + 20, m, 's tm');
      for (let m = 0.5; m < 9; m += 1) h += K.l(x0 + m * u, ry - 2, x0 + m * u, ry + 2, 'lm');
      h += K.t(x0 + 9 * u + 6, ry + 20, 'm', 's tm', 'start');
      // La bolsa de semilla.
      const queda = Math.max(0, p.n - sembrado), bx = 244;
      h += K.p([[bx, 72], [bx + 72, 72], [bx + 64, 168], [bx + 8, 168]], 'fc') + K.r(bx + 10, 168 - 92 * queda / p.n, 52, 92 * queda / p.n, 'su', 2);
      h += K.t(bx + 36, 60, 'semilla', 's tm') + K.t(bx + 36, 188, `${N(queda)} m²`, 's');
      return h;
    },
  });

  // 5 · Reacomodar el piso: las baldosas de un rectángulo se vuelven un cuadrado. Al comprobar, vuelan a su sitio.
  const RB = { rx: 18, ry: 40, rc: 5, sx: 186, sy: 30, sc: 8 };
  XG.tacto('reacomoda-baldosas', {
    guia: arrastra('Arrastra la esquina del cuadrado: al comprobar, las baldosas del rectángulo vuelan a él.'),
    pie: 'Arrastra la esquina del piso cuadrado.', alto: () => 196, vive: true, ms: 1800,
    ini: () => ({ s: 4 }),
    asas: p => [{ k: 's', min: 1, max: p.max, paso: 1, cara: XG.asa.xy, en: v => [RB.sx + v.s * RB.sc, RB.sy + v.s * RB.sc], de: (x, y) => ((x - RB.sx) + (y - RB.sy)) / 2 / RB.sc }],
    ok: (v, p) => v.s * v.s === p.a * p.b,
    sol: p => ({ s: Math.round(Math.sqrt(p.a * p.b)) }), texto: p => `lado ${Math.round(Math.sqrt(p.a * p.b))}`,
    vivo: v => `lado $${T(v.s)}$`,
    dib(v, K, p, f, mem) {
      const s = Math.max(1, Math.round(v.s)), n = p.a * p.b, e = ease(f), rel = mem.reloj || 0;
      let h = K.t(RB.rx + p.b * RB.rc / 2, RB.ry - 12, `${p.a} filas de ${p.b}`, 's tm');
      h += K.r(RB.sx, RB.sy, s * RB.sc, s * RB.sc, 'fc', 2) + rejilla(K, RB.sx, RB.sy, s, RB.sc);
      for (let q = 0; q < n; q++) {
        const x1 = RB.rx + (q % p.b) * RB.rc, y1 = RB.ry + Math.floor(q / p.b) * RB.rc, dentro = q < s * s;
        const x2 = dentro ? RB.sx + (q % s) * RB.sc : 20 + ((q - s * s) % 30) * 5, y2 = dentro ? RB.sy + Math.floor(q / s) * RB.sc : 120 + Math.floor((q - s * s) / 30) * 5;
        const x = x1 + (x2 - x1) * e, y = y1 + (y2 - y1) * e, w = RB.rc - 1 + (dentro ? (RB.sc - RB.rc) * e : 0);
        const op = f > 0 ? 1 : 0.72 + 0.28 * Math.sin(rel * 2.2 - (q % p.b) * 0.35);
        h += K.f(op, K.r(x + 0.5, y + 0.5, w, w, 'fg', 1));
      }
      if (f >= 1 && s * s > n) for (let q = n; q < s * s; q++) h += K.r(RB.sx + (q % s) * RB.sc + 1, RB.sy + Math.floor(q / s) * RB.sc + 1, RB.sc - 2, RB.sc - 2, 'mal', 1);
      if (f >= 1 && s * s < n) h += K.t(170, 182, `quedan ${n - s * s} por fuera`, 's tf');
      return h + K.r(RB.sx, RB.sy, s * RB.sc, s * RB.sc, 'fn', 2);
    },
    aviso: (v, p) => (v.s * v.s < p.a * p.b ? `Con lado ${N(v.s)} caben ${N(v.s * v.s)} baldosas y quedan ${N(p.a * p.b - v.s * v.s)} por fuera.`
      : `Con lado ${N(v.s)} hacen falta ${N(v.s * v.s)} baldosas y solo hay ${p.a * p.b}.`),
    bien: (v, p) => `${p.a} · ${p.b} = ${p.a * p.b} baldosas, y ${v.s} · ${v.s} = ${p.a * p.b}: el mismo piso, ahora cuadrado.`,
    lee: (v, p) => `$\\sqrt{${p.a} \\cdot ${p.b}} = \\sqrt{${p.a * p.b}} = ${T(v.s)}$`,
  });

  // 6 · El contraejemplo de los números pequeños: «al elevar al cuadrado, el número siempre crece». Al comprobar, el lado y el
  // área se estiran en dos barras, una junto a la otra.
  const SC = { o: [40, 196], u: 60, bu: 30 };
  XG.tacto('siempre-crece', {
    guia: arrastra('Arrastra la esquina del cuadrado hasta que la afirmación falle.'),
    pie: 'Arrastra la esquina del cuadrado.', alto: () => 262,
    ini: () => ({ x: 2 }),
    asas: p => [{ k: 'x', min: p.min, max: p.max, paso: p.paso, cara: XG.asa.xy, en: v => [SC.o[0] + v.x * SC.u, SC.o[1] - v.x * SC.u], de: (x, y) => ((x - SC.o[0]) + (SC.o[1] - y)) / 2 / SC.u }],
    ok: v => v.x * v.x <= v.x + 1e-9,
    sol: () => ({ x: 0.5 }), texto: () => 'un número entre 0 y 1, como 0.5',
    vivo: v => `lado $${T(v.x)}$`,
    dib(v, K, p, f) {
      const [ox, oy] = SC.o, { u, bu } = SC, l = v.x * u;
      let s = '';
      for (let i = 0; i <= 3; i++) s += K.l(ox + i * u, oy, ox + i * u, oy - 3 * u, 'ls') + K.l(ox, oy - i * u, ox + 3 * u, oy - i * u, 'ls') + K.t(ox + i * u, oy + 16, i, 's tm') + (i ? K.t(ox - 8, oy - i * u + 4, i, 's tm', 'end') : '');
      s += K.r(ox, oy - l, l, l, 'fa', 2) + K.r(ox + 3 * u + 14, 40, 26, 26, 'fc', 2) + K.t(ox + 3 * u + 46, 50, 'un cuadrito', 's tm', 'start') + K.t(ox + 3 * u + 46, 64, 'de 1 por 1', 's tm', 'start');
      if (f > 0) {
        const e = ease(f), y1 = oy + 34, y2 = oy + 54;
        s += K.l(ox, y1, ox + v.x * bu, y1, 'la gr') + K.t(ox - 6, y1 + 4, 'lado', 's tm', 'end') + K.f(e, K.t(ox + v.x * bu + 6, y1 + 4, N(v.x), 's ta', 'start'));
        s += K.l(ox, y2, ox + v.x * v.x * bu * e, y2, 'lg gr') + K.t(ox - 6, y2 + 4, 'área', 's tm', 'end') + K.f(e, K.t(ox + v.x * v.x * bu * e + 6, y2 + 4, N(v.x * v.x), 's tg', 'start'));
      }
      return s;
    },
    aviso: v => `${N(v.x)}² = ${N(v.x * v.x)}, que es mayor que ${N(v.x)}: con ese número la afirmación se cumple.`,
    bien: v => `${N(v.x)}² = ${N(v.x * v.x)}, que no es mayor que ${N(v.x)}: entre 0 y 1, elevar al cuadrado no hace crecer.`,
    lee: v => `$${T(v.x)}^2 = ${T(v.x * v.x)}$`,
  });

  // 7 · En movimiento: se estira el lado de una baldosa y, al soltar, el área nueva se llena con copias de la vieja.
  const AB = { x0: 30, b0: 206, u: 14 };
  const veces = t => (t.d === 1 ? `${t.n} veces` : `la ${t.d === 4 ? 'cuarta' : t.d === 9 ? 'novena' : `1/${t.d}`} parte`);
  XG.suelta('ampliar-baldosa', {
    guia: [['fling', 'Estira el lado de la baldosa y suelta: el área nueva se llena con copias de la vieja.', {}]],
    alto: 236, ms: 1500, pie: 'Estira el lado y suelta.',
    asa: t => ({ min: 1, max: 14, paso: 1, ini: t.l, cara: XG.asa.h, en: x => [AB.x0 + x * AB.u, AB.b0 + 12], de: px => (px - AB.x0) / AB.u }),
    meta: t => t.l * Math.sqrt(t.n / t.d),
    dib(t, x, K, p, f) {
      const { x0, b0, u } = AB, L = x * u, l = t.l * u, k = x / t.l;
      let s = K.t(326, 26, `área: ${veces(t)}`, 'b ta', 'end') + K.l(14, b0, 326, b0, 'lm');
      s += K.r(x0, b0 - L, L, L, f > 0 ? 'fc' : 'fn', 2);
      if (f > 0) {
        for (let i = 0; i < Math.ceil(k); i++) for (let j = 0; j < Math.ceil(k); j++) {
          const w = Math.min(l, L - i * l), hh = Math.min(l, L - j * l), q = i * 7 + j;
          if (w > 0.5 && hh > 0.5) s += K.f(lim(f * 2.4 - q * 0.06, 0, 1), K.r(x0 + i * l + 1, b0 - j * l - hh + 1, w - 2, hh - 2, 'fg', 2));
        }
        if (f >= 1) s += K.t(x0 + L + 8, b0 - L / 2, `× ${N(k * k)}`, `b ${Math.abs(k * k - t.n / t.d) < 1e-9 ? 'to' : 'tf'}`, 'start');
      }
      s += K.r(x0, b0 - l, l, l, 'fa d', 1) + K.t(x0 + l / 2, b0 - l - 6, 'antes', 's tm');
      return s + K.r(x0, b0 - L, L, L, 'fn', 2) + (f ? '' : K.t(lim(x0 + L + 18, 40, 300), b0 - 8, `lado ${x}`, 's ta', 'start'));
    },
    falla: (t, x) => `Con lado ${x} el área queda × ${N((x / t.l) ** 2)}, no ${veces(t)}: el área cambia con el lado al cuadrado.`,
    cuenta: t => { const k = Math.sqrt(t.n / t.d), kt = t.d === 1 ? T(k) : `\\tfrac{1}{${Math.round(Math.sqrt(t.d))}}`; return `$\\sqrt{${t.d === 1 ? t.n : `\\tfrac{1}{${t.d}}`}} = ${kt}$: lado $${t.l} \\cdot ${kt} = ${T(t.l * k)}$`; },
  });

  // ================================================================= 2 · Potencias de diez: el microscopio y el telescopio
  // La lente: un círculo con el cuerpo del aparato alrededor (anillo opaco).
  const lente = (K, cx, cy, R) => `<path class="xf fop" fill-rule="evenodd" d="M${cx - R - 64} ${cy} a${R + 64} ${R + 64} 0 1 0 ${2 * R + 128} 0 a${R + 64} ${R + 64} 0 1 0 ${-2 * R - 128} 0 Z M${cx - R} ${cy} a${R} ${R} 0 1 0 ${2 * R} 0 a${R} ${R} 0 1 0 ${-2 * R} 0 Z"/>`
    + `<circle class="xl la" cx="${cx}" cy="${cy}" r="${R}" style="stroke-width:4"/><circle class="xl lm" cx="${cx}" cy="${cy}" r="${R + 9}"/>`;
  // Una célula: membrana, citoplasma y núcleo; con diámetro D. Si es diminuta, un puntito.
  const celula = (K, x, y, D, cls = 'fA') => (D < 3 ? K.c(x, y, 1.6, cls) : K.c(x, y, D / 2, cls === 'fA' ? 'fa' : 'fg') + K.c(x + D * 0.12, y - D * 0.08, D * 0.16, cls));

  // 1 · El zoom que salta: la vista mide 10^−j m. Se elige cuántos saltos de ÷ 10 y se lanza: la lente baja salto a salto y
  // se ve si el objeto cabe entero y la llena, si se sale o si queda como un puntito.
  const ZM = { cx: 150, cy: 106, R: 84, dx: 308, dy0: 26, dp: 19 };
  const zFrac = (p, j) => p.m * 10 ** (p.e + j);   // qué parte del ancho de la vista ocupa el objeto
  const zLogra = (v, p) => zFrac(p, v.j) >= 0.1 - 1e-12 && zFrac(p, v.j) < 1;
  XG.ensayo('zoom-de-diez', {
    guia: arrastra('Sube o baja la perilla del zoom y toca ▶: la lente salta de diez en diez.'),
    pie: 'Mueve la perilla del zoom y lanza.', alto: () => 236, ms: 2600, vive: true, intentos: 3,
    lanza: () => [42, 210],
    ini: () => ({ j: 0 }),
    asas: p => [{ k: 'j', min: 0, max: p.max, paso: 1, cara: XG.asa.v, inv: true, en: v => [ZM.dx, ZM.dy0 + v.j * ZM.dp], de: (x, y) => (y - ZM.dy0) / ZM.dp }],
    logra: zLogra,
    resultado: (v, p) => { const r = zFrac(p, v.j), w = `Con ${N(v.j)} saltos la vista mide 10${SUP(-v.j)} m`; return r >= 1 ? `${w}: ${p.obj} no cabe entero.` : r < 0.1 ? `${w}: ${p.obj} se ve como un puntito.` : `${w}: ${p.obj} la llena.`; },
    sol: p => ({ j: -(p.e + 1) }), texto: p => `${-(p.e + 1)} saltos: una vista de 10${SUP(p.e + 1)} m`,
    aviso: (v, p) => `${p.txt} es ${p.m} · 10${SUP(p.e)} m. Cabe entero en la primera potencia de diez que es más grande que él.`,
    bien: (v, p) => `${p.m} · 10${SUP(p.e)} m cabe en una vista de 10${SUP(p.e + 1)} m y ocupa ${p.m} de sus diez partes.`,
    lee: v => `$\\text{vista: } 10^{${-Math.round(v.j)}}\\ \\text{m}$`,
    dib(v, K, p, t, mem) {
      const { cx, cy, R, dx, dy0, dp } = ZM, jv = t > 0 ? v.j * ease(t) : 0, r = p.m * 10 ** (p.e + jv), D = 2 * R * 0.9 * r, rel = mem.reloj || 0;
      let h = K.c(cx, cy, R, 'fc');
      // Motas que flotan en la lente (la escena vive) y anillos que pasan al saltar.
      for (let i = 0; i < 9; i++) { const a = i * 2.1 + rel * 0.35, rr = 18 + (i * 23) % 60; h += K.c(cx + rr * Math.cos(a), cy + rr * Math.sin(a * 1.3), 1.6 + (i % 3), 'fM'); }
      if (t > 0 && t < 1) { const fr = (v.j * ease(t)) % 1; h += `<circle class="xl lr" cx="${cx}" cy="${cy}" r="${K.n(R * (1 - fr))}"/>`; }
      if (t > 0) h += celula(K, cx, cy, Math.min(D, 3 * R), 'fA');
      h += lente(K, cx, cy, R);
      h += K.l(cx - R, cy + R + 16, cx + R, cy + R + 16, 'lm') + K.l(cx - R, cy + R + 11, cx - R, cy + R + 21, 'lm') + K.l(cx + R, cy + R + 11, cx + R, cy + R + 21, 'lm');
      h += K.t(cx, cy + R + 34, `la vista mide 10${SUP(Math.round(-jv))} m`, 's');
      // La perilla del zoom, con sus saltos.
      h += K.l(dx, dy0, dx, dy0 + p.max * dp, 'lm gr') + K.t(dx, dy0 - 12, 'zoom', 's tm');
      for (let j = 0; j <= p.max; j++) h += K.l(dx - 6, dy0 + j * dp, dx + 6, dy0 + j * dp, 'lm') + K.t(dx - 12, dy0 + j * dp + 4, `10${SUP(-j)}`, 's tm', 'end');
      mem.rastros.forEach(q => { const y = dy0 + q.v.j * dp; h += K.l(dx + 9, y - 4, dx + 17, y + 4, 'lf') + K.l(dx + 17, y - 4, dx + 9, y + 4, 'lf'); });
      if (t >= 1) h += K.t(cx, 14, zLogra(v, p) ? 'cabe entero y llena la vista' : r >= 1 ? 'no cabe: se sale' : 'apenas un puntito', `s ${zLogra(v, p) ? 'to' : 'tf'}`);
      return h;
    },
  });

  // 2 · El rótulo de la muestra: se corre el punto entre las cifras y se sube o baja el exponente. Dos condiciones a la vez:
  // el número de adelante entre 1 y 10, y el mismo valor de la muestra.
  const RM = { x0: 52, w: 32, y: 96, ex: 300, ey0: 24, ep: 10 };
  const rmMant = (p, q) => escribe(p.dig, q - p.dig.length);
  XG.tacto('rotula-muestra', {
    guia: arrastra('Corre el punto entre las cifras y sube o baja el exponente.'),
    pie: 'Arrastra el punto y el exponente.', alto: () => 214,
    ini: p => ({ q: p.dig.length, k: 0 }),
    asas: p => [
      { k: 'q', min: 0, max: p.dig.length + 2, paso: 1, cara: XG.asa.h, en: v => [RM.x0 + v.q * RM.w, RM.y + 34], de: x => (x - RM.x0) / RM.w },
      { k: 'k', min: p.lo, max: p.hi, paso: 1, cara: XG.asa.v, en: v => [RM.ex, RM.ey0 + (p.hi - v.k) * RM.ep], de: (x, y) => p.hi - (y - RM.ey0) / RM.ep },
    ],
    ok: (v, p) => v.q === 1 && v.q - p.dig.length + v.k === p.E,
    sol: p => ({ q: 1, k: p.E + p.dig.length - 1 }), texto: p => `${rmMant(p, 1)} · 10${SUP(p.E + p.dig.length - 1)}`,
    vivo: (v, p) => `$${rmMant(p, Math.round(v.q)).replace(/ /g, '\\,')} \\cdot 10^{${Math.round(v.k)}}$`,
    dib(v, K, p, f) {
      const q = Math.round(v.q), k = Math.round(v.k), n = p.dig.length;
      let s = K.t(20, 30, `muestra: ${p.txt}`, 'b ta', 'start');
      for (let i = 0; i < n + 2; i++) {
        const x = RM.x0 + i * RM.w + 3, c = i < n ? p.dig[i] : i < q ? '0' : '';
        s += K.r(x, RM.y - 24, RM.w - 6, 36, i < n ? 'fg' : c ? 'fc' : 'fc d', 5) + (c ? K.t(x + (RM.w - 6) / 2, RM.y + 2, c, `b${i < n ? '' : ' tm'}`) : '');
      }
      s += K.c(RM.x0 + q * RM.w, RM.y + 8, 4.5, 'fA');
      s += K.t(232, RM.y + 2, '· 10', 'b', 'end') + K.t(236, RM.y - 12, N(k), 'b ta', 'start');
      s += K.l(RM.ex, RM.ey0, RM.ex, RM.ey0 + (p.hi - p.lo) * RM.ep, 'lm') + K.t(RM.ex, RM.ey0 - 10, 'exponente', 's tm');
      for (let e = p.lo; e <= p.hi; e += 2) s += K.l(RM.ex + 5, RM.ey0 + (p.hi - e) * RM.ep, RM.ex + 10, RM.ey0 + (p.hi - e) * RM.ep, 'lm') + K.t(RM.ex + 14, RM.ey0 + (p.hi - e) * RM.ep + 4, N(e), 's tm', 'start');
      if (f > 0) {
        const igual = q - n + k === p.E;
        s += K.f(f, K.t(20, 176, `= ${escribe(p.dig, q - n + k)}`, `b ${igual ? 'to' : 'tf'}`, 'start') + K.t(20, 198, igual ? (q === 1 ? 'el mismo número, bien escrito' : 'el mismo número, pero no está entre 1 y 10') : 'otro número', 's tm', 'start'));
      }
      return s;
    },
    aviso: (v, p) => (v.q !== 1 ? `Con el punto ahí, el número de adelante es ${rmMant(p, v.q)}: tiene que quedar entre 1 y 10.`
      : `Así escribiste ${escribe(p.dig, v.q - p.dig.length + v.k)}, no ${p.txt.replace(/ m$/, '')}: el exponente dice cuántos lugares corre el punto.`),
    bien: (v, p) => `${rmMant(p, 1)} · 10${SUP(v.k)} = ${escribe(p.dig, p.E)}: el punto corre ${Math.abs(v.k)} lugares${v.k < 0 ? ' a la izquierda' : ' a la derecha'}.`,
    lee: (v, p) => `$${rmMant(p, 1)} \\cdot 10^{${v.k}}$`,
  });

  // 3 · Diluir: cada vaso recibe un poco del anterior y agua, y queda diez veces más claro. Se arma la fila de vasos y se vierte.
  const DG = { x0: 26, w: 32, y0: 120, y1: 172 };
  const dgVaso = (K, x, cls) => K.p([[x - 12, DG.y0], [x + 12, DG.y0], [x + 9, DG.y1], [x - 9, DG.y1]], cls);
  XG.ensayo('diluye-gotas', {
    guia: arrastra('Arrastra el último vaso para poner más o menos vasos y toca ▶: el colorante se diluye.'),
    pie: 'Arrastra el último vaso de la fila y vierte.', alto: () => 212, ms: 2400, intentos: 3,
    lanza: () => [312, 40],
    ini: () => ({ j: 1 }),
    asas: p => [{ k: 'j', min: 1, max: p.max, paso: 1, cara: XG.asa.h, en: v => [DG.x0 + v.j * DG.w, DG.y0 - 16], de: x => (x - DG.x0) / DG.w }],
    logra: (v, p) => p.c[1] - v.j === p.meta[1],
    resultado: (v, p) => { const e = p.c[1] - Math.round(v.j); return `Tras ${N(v.j)} diluciones quedó ${escribe(p.c[0], e)} ${p.u}${e > p.meta[1] ? ': todavía muy concentrado.' : e < p.meta[1] ? ': demasiado diluido.' : ', justo.'}`; },
    sol: p => ({ j: p.c[1] - p.meta[1] }), texto: p => `${p.c[1] - p.meta[1]} diluciones`,
    aviso: (v, p) => `Cada vaso divide entre 10: cuenta cuántos lugares corre el punto de ${escribe(p.c[0], p.c[1])} a ${escribe(p.meta[0], p.meta[1])}.`,
    bien: (v, p) => `${escribe(p.c[0], p.c[1])} ÷ 10${SUP(v.j)} = ${escribe(p.meta[0], p.meta[1])}: ${v.j} saltos de ÷ 10.`,
    lee: (v, p) => `$${p.c[0]} \\cdot 10^{${p.c[1]}} \\div 10^{${v.j}} = ${p.c[0]} \\cdot 10^{${p.c[1] - v.j}}$`,
    dib(v, K, p, t) {
      const j = Math.round(v.j), va = t > 0 ? t * j : 0;
      let h = K.t(150, 30, `meta: ${escribe(p.meta[0], p.meta[1])} ${p.u}`, 'b ta') + K.l(8, DG.y1 + 2, 332, DG.y1 + 2, 'lm');
      for (let i = 0; i <= p.max; i++) {
        const x = DG.x0 + i * DG.w, en = i <= j;
        if (en && (i === 0 || va >= i)) h += K.f(Math.max(0.07, 0.9 * 0.6 ** i), K.p([[x - 11, DG.y0 + 12], [x + 11, DG.y0 + 12], [x + 8.5, DG.y1 - 1], [x - 8.5, DG.y1 - 1]], 'fA sn'));
        h += dgVaso(K, x, en ? 'fn' : 'fn d');
      }
      if (t > 0 && t < 1) { const i = Math.floor(va), fr = va - i, xa = DG.x0 + i * DG.w, xb = xa + DG.w; h += K.c(xa + (xb - xa) * fr, DG.y0 - 20 * Math.sin(Math.PI * fr), 3.4, 'fA'); }
      h += K.t(DG.x0 - 12, DG.y1 + 18, escribe(p.c[0], p.c[1]), 's tm', 'start');
      if (t >= 1) h += K.t(lim(DG.x0 + j * DG.w, 60, 290), DG.y1 + 34, `${escribe(p.c[0], p.c[1] - j)} ${p.u}`, `s ${p.c[1] - j === p.meta[1] ? 'to' : 'tf'}`);
      return h;
    },
  });

  // 4 · La regla de tamaños del museo: tres cosas colgadas en la potencia de diez equivocada. Se cuelga cada una de la suya
  // (su orden de magnitud: el exponente de su notación científica).
  const RT = { y: 200, x0: 30, w: 280 };
  const rtX = (p, e) => RT.x0 + (e - p.lo) / (p.hi - p.lo) * RT.w;
  XG.tacto('regla-de-tamanos', {
    guia: arrastra('Arrastra el hilo de cada cartel hasta la potencia de diez donde va.'),
    pie: 'Arrastra el hilo de cada cartel sobre la regla.', alto: () => 236,
    ini: p => Object.fromEntries(p.cosas.map((c, i) => [`e${i}`, c.ini])),
    asas: p => p.cosas.map((c, i) => ({ k: `e${i}`, min: p.lo, max: p.hi, paso: 1, cara: XG.asa.h, en: v => [rtX(p, v[`e${i}`]), 52 + i * 56], de: x => p.lo + (x - RT.x0) / RT.w * (p.hi - p.lo) })),
    ok: (v, p) => p.cosas.every((c, i) => v[`e${i}`] === c.e),
    sol: p => Object.fromEntries(p.cosas.map((c, i) => [`e${i}`, c.e])), texto: p => p.cosas.map(c => `${c.t}: 10${SUP(c.e)}`).join('; '),
    dib(v, K, p, f) {
      let s = K.l(RT.x0 - 6, RT.y, RT.x0 + RT.w + 6, RT.y, 'la gr') + K.t(RT.x0 + RT.w, RT.y + 32, 'metros', 's tm', 'end');
      for (let e = p.lo; e <= p.hi; e++) s += K.l(rtX(p, e), RT.y - 6, rtX(p, e), RT.y + 6, 'la') + (e % 2 ? '' : K.t(rtX(p, e), RT.y + 20, `10${SUP(e)}`, 's tm'));
      p.cosas.forEach((c, i) => {
        const x = rtX(p, v[`e${i}`]), y = 8 + i * 56, cx = lim(x, 64, 276);
        s += K.l(x, y + 30, x, RT.y, 'lm d') + K.r(cx - 58, y, 116, 30, i === 0 ? 'fg' : 'fc', 6) + K.t(cx, y + 13, c.t, 's') + K.t(cx, y + 26, c.txt, 's tm');
        if (f > 0) s += K.f(f, K.t(cx > 200 ? cx - 64 : cx + 64, y + 22, `${c.m} · 10${SUP(c.e)}`, `s ${v[`e${i}`] === c.e ? 'to' : 'tf'}`, cx > 200 ? 'end' : 'start'));
      });
      return s;
    },
    aviso: (v, p) => { const c = p.cosas.find((q, i) => v[`e${i}`] !== q.e); return `${c.t} (${c.txt}) no va ahí: escríbelo como un número entre 1 y 10 por una potencia de diez y mira el exponente.`; },
    bien: (v, p) => `${p.cosas.map(c => `${c.txt} = ${c.m} · 10${SUP(c.e)}`).join('; ')}.`,
  });

  // 5 · La pila de hojas: varias resmas de hojas muy delgadas. Se sube la pila hasta la altura que tiene (en centímetros).
  const PH = { x0: 96, w: 132, b0: 222, u: 5, rx: 58 };
  const phAlto = p => p.resmas * p.hojas * p.g[0] * 10 ** p.g[1] * 100;   // en cm
  XG.tacto('pila-de-hojas', {
    guia: arrastra('Arrastra la hoja de arriba: la pila sube o baja junto a la regla.'),
    pie: 'Arrastra la hoja de arriba de la pila.', alto: () => 240, vive: true,
    ini: () => ({ h: 10 }),
    asas: p => [{ k: 'h', min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [PH.x0 + PH.w / 2, PH.b0 - v.h * PH.u - 6], de: (x, y) => (PH.b0 - y - 6) / PH.u }],
    ok: (v, p) => Math.abs(v.h - phAlto(p)) < 1e-9,
    sol: p => ({ h: Math.round(phAlto(p)) }), texto: p => `${N(phAlto(p))} cm`,
    dib(v, K, p, f, mem) {
      const { x0, w, b0, u, rx } = PH, top = b0 - v.h * u, rel = mem.reloj || 0, una = phAlto(p) / p.resmas;
      let s = K.l(rx, b0, rx, b0 - p.max * u, 'lm');
      for (let c = 0; c <= p.max; c++) s += K.l(rx - (c % 5 ? 3 : 7), b0 - c * u, rx, b0 - c * u, 'lm') + (c % 10 ? '' : K.t(rx - 10, b0 - c * u + 4, c, 's tm', 'end'));
      s += K.t(rx - 10, b0 - p.max * u - 10, 'cm', 's tm', 'end');
      s += K.r(x0, top, w, v.h * u, 'fc', 2);
      for (let y = b0 - 3; y > top + 2; y -= 3) s += K.l(x0 + 2, y, x0 + w - 2, y, 'ls');
      const ola = Math.sin(rel * 2.6) * 2.5;
      s += `<path class="xl lm" d="M${x0} ${K.n(top)} Q${x0 + w / 2} ${K.n(top - 4 - ola)} ${x0 + w} ${K.n(top + ola * 0.4)}"/>`;
      if (f > 0) for (let r = 1; r < p.resmas; r++) s += K.f(f, K.l(x0 - 6, b0 - r * una * u, x0 + w + 6, b0 - r * una * u, 'lg'));
      s += K.r(244, 40, 88, 82, 'fc', 8) + K.t(288, 60, `${p.resmas} resmas`, 's') + K.t(288, 78, `de ${p.hojas} hojas`, 's') + K.t(288, 102, `hoja: 10${SUP(p.g[1])} m`, 's ta');
      return s + K.f(f, K.t(288, 150, `${N(una)} cm cada resma`, 's tg') + K.t(288, 170, `${N(phAlto(p))} cm en total`, 's to'));
    },
    aviso: (v, p) => `Con ${N(v.h)} cm cada resma mediría ${N(v.h / p.resmas)} cm. Calcula una resma: ${p.hojas} hojas por el grosor de una, y pásalo a centímetros.`,
    bien: (v, p) => { const n = p.resmas * p.hojas, m = r2(phAlto(p) / 100); return `${p.resmas} · ${p.hojas} = ${mil(n)} hojas; ${mil(n)} · 10${SUP(p.g[1])} m = ${N(m)} m = ${N(phAlto(p))} cm.`; },
    lee: (v, p) => `$${p.resmas} \\cdot ${p.hojas}\\ \\text{hojas: } ${T(v.h)}\\ \\text{cm}$`,
  });

  // 6 · La regla de Ana: cree que al multiplicar potencias de diez los exponentes se multiplican. Casi siempre falla; hay que
  // encontrar los exponentes con que acierta de casualidad. Cada potencia es un tren de ceros.
  const RA = { x0: 26, w: 22, ya: 62, yb: 122 };
  const tren = (K, x0, y, ceros, cls, tope = 11) => {
    let s = K.r(x0, y - 14, RA.w - 3, 24, 'fg', 4) + K.t(x0 + (RA.w - 3) / 2, y + 3, '1', 's');
    for (let i = 1; i <= Math.min(ceros, tope); i++) s += K.r(x0 + i * RA.w, y - 14, RA.w - 3, 24, cls, 4) + K.t(x0 + i * RA.w + (RA.w - 3) / 2, y + 3, '0', 's');
    return s + (ceros > tope ? K.t(x0 + (tope + 1) * RA.w - 2, y + 26, `${ceros} ceros`, 's tm', 'end') : '');
  };
  XG.tacto('regla-de-ana', {
    guia: arrastra('Arrastra el final de cada tren para ponerle o quitarle ceros.'),
    pie: 'Arrastra el final de cada tren de ceros.', alto: () => 244,
    ini: () => ({ a: 3, b: 1 }),
    asas: p => [['a', RA.ya], ['b', RA.yb]].map(([k, y]) => ({ k, min: 1, max: p.max, paso: 1, cara: XG.asa.h, en: v => [RA.x0 + 40 + (v[k] + 1) * RA.w + 8, y + 24], de: x => (x - 8 - 40 - RA.x0) / RA.w - 1 })),
    ok: v => v.a + v.b === v.a * v.b,
    sol: () => ({ a: 2, b: 2 }), texto: () => '10² · 10²: 2 + 2 = 2 · 2',
    vivo: v => `$10^{${T(v.a)}} \\cdot 10^{${T(v.b)}}$`,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b);
      let s = K.t(RA.x0, RA.ya + 4, `10${SUP(a)}`, 'b ta', 'start') + tren(K, RA.x0 + 40, RA.ya, a, 'fc') + K.t(RA.x0, RA.yb + 4, `10${SUP(b)}`, 'b ta', 'start') + tren(K, RA.x0 + 40, RA.yb, b, 'fc');
      if (f > 0) s += K.f(f, K.t(RA.x0, 186, 'bien', 's to', 'start') + tren(K, RA.x0 + 40, 182, a + b, 'fo') + K.t(RA.x0, 222, 'Ana', 's tf', 'start') + tren(K, RA.x0 + 40, 218, a * b, a * b === a + b ? 'fo' : 'ff'));
      return s;
    },
    aviso: v => `Con 10${SUP(v.a)} · 10${SUP(v.b)} salen ${N(v.a + v.b)} ceros y Ana diría ${N(v.a * v.b)}: aquí su regla falla. Busca exponentes que sumados y multiplicados den igual.`,
    bien: () => '2 + 2 = 4 y 2 · 2 = 4: coinciden de casualidad. Con cualquier otro par la regla de Ana falla: los exponentes se suman.',
    lee: v => `$${T(v.a)} + ${T(v.b)} = ${T(v.a + v.b)}$ y $${T(v.a)} \\cdot ${T(v.b)} = ${T(v.a * v.b)}$`,
  });

  // 7 · En movimiento: el telescopio. Se saca el tubo, un tramo por cada × 10; al soltar, la vista se abre salto a salto.
  const TS = { x0: 30, y: 206, w: 27, vx: 40, vy: 18, vw: 260, vh: 150 };
  XG.suelta('telescopio-saltos', {
    guia: [['fling', 'Saca el tubo del telescopio, un tramo por cada × 10, y suelta: la vista se abre.', {}]],
    alto: 236, ms: 1800, pie: 'Saca el tubo y suelta.',
    asa: () => ({ min: 0, max: 9, paso: 1, ini: 0, cara: XG.asa.h, en: x => [TS.x0 + 24 + x * TS.w, TS.y], de: px => (px - TS.x0 - 24) / TS.w }),
    meta: t => t.b - t.a,
    dib(t, x, K, p, f) {
      const { vx, vy, vw, vh } = TS, e = t.a + x * (f > 0 ? ease(f) : 0), cx = vx + vw / 2, cy = vy + vh / 2, B = vh * 0.9 * 10 ** (t.b - e);
      let s = K.r(vx, vy, vw, vh, 'fc', 12);
      if (f > 0) {
        s += B > vh * 1.6 ? K.r(vx + 2, vy + 2, vw - 4, vh - 4, 'fa', 10) + K.t(cx, cy + 5, `${t.tb}: no cabe`, 's') : celula(K, cx, cy, B, 'fG') + (B > 30 ? K.t(cx, Math.min(vy + vh - 8, cy + B / 2 + 14), t.tb, 's tg') : '');
        s += K.c(vx + 18, vy + vh - 18, Math.max(1.4, 14 * 10 ** (t.a - e)), 'fA');
      } else s += K.c(cx, cy, 14, 'fA') + K.t(cx, cy + 32, t.ta, 's ta');
      s += K.t(vx + vw - 8, vy + vh - 8, `vista: 10${SUP(Math.round(e))} m`, 's tm', 'end');
      // El telescopio: la base y un tramo por cada salto.
      s += K.r(TS.x0 - 6, TS.y - 13, 30, 26, 'fz', 4);
      for (let i = 0; i < x; i++) s += K.r(TS.x0 + 24 + i * TS.w, TS.y - 10 + i * 0.5, TS.w - 2, 20 - i, 'fc', 3);
      return s + (f ? '' : K.t(lim(TS.x0 + 24 + x * TS.w + 20, 40, 300), TS.y + 26, `${x} × 10`, 's ta'));
    },
    falla: (t, x) => `Con ${x} saltos la vista mide 10${SUP(t.a + x)} m: ${x < t.b - t.a ? `${t.tb} todavía no cabe` : `${t.tb} se ve muy pequeño`}.`,
    cuenta: t => `$10^{${t.b}} \\div 10^{${t.a}} = 10^{${t.b} - (${t.a})} = 10^{${t.b - t.a}}$`,
  });

  // ===================================================================== 3 · El plano cartesiano: la ciudad en cuadrícula
  // La ciudad: manzanas entre las calles, dos avenidas que son los ejes y la plaza en el origen.
  const geo = (cx, cy, u, n) => ({ cx, cy, u, n, X: x => cx + x * u, Y: y => cy - y * u, dx: px => (px - cx) / u, dy: py => (cy - py) / u });
  const ciudad = (K, g, marca = 2) => {
    const { X, Y, n, u } = g;
    let s = '';
    for (let i = -n; i < n; i++) for (let j = -n; j < n; j++) s += K.r(X(i) + 2.5, Y(j + 1) + 2.5, u - 5, u - 5, 'fc', 3);
    s += K.l(X(-n) - 4, Y(0), X(n) + 4, Y(0), 'la') + K.l(X(0), Y(-n) - 4, X(0), Y(n) + 4, 'la');
    for (let k = -n; k <= n; k++) if (k && k % marca === 0) s += K.t(X(k), Y(0) + 14, N(k), 's tm') + K.t(X(0) - 6, Y(k) + 4, N(k), 's tm', 'end');
    return s + K.t(X(n) + 4, Y(0) - 6, 'x', 's ta', 'start') + K.t(X(0) + 6, Y(n) - 2, 'y', 's ta', 'start');
  };
  const casa = (K, x, y, cls = 'fg') => K.p([[x - 7, y + 6], [x - 7, y - 2], [x, y - 9], [x + 7, y - 2], [x + 7, y + 6]], cls);
  const dron = (K, x, y) => K.l(x - 8, y - 8, x + 8, y + 8, 'lm gr') + K.l(x - 8, y + 8, x + 8, y - 8, 'lm gr') + [[-8, -8], [8, -8], [-8, 8], [8, 8]].map(([a, b]) => K.c(x + a, y + b, 4, 'fc')).join('') + K.c(x, y, 5, 'fA');
  const par = (x, y) => `(${N(x)}, ${N(y)})`;
  const xyAsa = (g, kx, ky) => ({ k: [kx, ky], min: [-g.n, -g.n], max: [g.n, g.n], paso: [1, 1], cara: XG.asa.xy, en: v => [g.X(v[kx]), g.Y(v[ky])], de: (px, py) => [g.dx(px), g.dy(py)] });

  // 1 · El dron programado: dos perillas del tablero dicen las coordenadas; al lanzar, el dron vuela primero de lado y después
  // de alto. Las casas no tienen nombre: la de la entrega solo la describe el enunciado.
  const DR = geo(170, 118, 20, 5), DRP = { y1: 250, y2: 278 };
  const drLogra = (v, p) => v.x === p.meta[0] && v.y === p.meta[1];
  XG.ensayo('dron-programa', {
    guia: arrastra('Mueve las dos perillas del tablero y toca ▶: el dron vuela de lado y después de alto.'),
    pie: 'Programa las coordenadas con las perillas y lanza el dron.', alto: () => 300, ms: 2400, intentos: 3,
    lanza: () => [314, 264],
    ini: () => ({ x: 0, y: 0 }),
    asas: () => [['x', DRP.y1], ['y', DRP.y2]].map(([k, y]) => ({ k, min: -5, max: 5, paso: 1, cara: XG.asa.h, teclaH: true, en: v => [DR.X(v[k]), y], de: px => DR.dx(px) })),
    logra: drLogra,
    resultado: (v, p) => { const hay = p.casas.some(c => c[0] === v.x && c[1] === v.y); return `El dron llegó a ${par(v.x, v.y)}: ${drLogra(v, p) ? 'es la casa de la entrega.' : hay ? 'es otra casa.' : 'ahí no hay casa.'}`; },
    sol: p => ({ x: p.meta[0], y: p.meta[1] }), texto: p => par(...p.meta),
    aviso: (v, p) => p.mira, bien: (v, p) => p.ok,
    lee: v => `$(${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, t, mem) {
      const g = DR;
      let s = ciudad(K, g);
      p.casas.forEach(([x, y]) => { s += casa(K, g.X(x), g.Y(y), t >= 1 && x === v.x && y === v.y ? (drLogra(v, p) ? 'fo' : 'ff') : 'fg'); });
      s += K.c(g.X(0), g.Y(0), 6, 'fk');
      const ruta = (q, f) => { const a = Math.min(1, f * 2), b = Math.max(0, f * 2 - 1); return [[g.X(0), g.Y(0)], [g.X(q.x * a), g.Y(0)], [g.X(q.x * a), g.Y(q.y * b)]]; };
      mem.rastros.forEach(r => { s += K.pl(ruta(r.v, 1), 'lm d rastro') + K.c(g.X(r.v.x), g.Y(r.v.y), 4, 'fM rastro'); });
      if (t > 0) { const R = ruta(v, t); s += K.pl(R, 'la gr') + dron(K, R[2][0], R[2][1]); } else s += dron(K, g.X(0), g.Y(0));
      // El tablero del dron.
      s += K.r(8, 232, 290, 62, 'fc', 10);
      [['x', DRP.y1], ['y', DRP.y2]].forEach(([k, y]) => {
        s += K.l(g.X(-5), y, g.X(5), y, 'lm') + K.t(22, y + 5, k, 'b ta', 'start');
        for (let i = -5; i <= 5; i++) s += K.l(g.X(i), y - 3, g.X(i), y + 3, 'lm');
        s += K.t(g.X(-5) - 6, y + 4, '−5', 's tm', 'end') + K.t(g.X(5) + 6, y + 4, '5', 's tm', 'start');
      });
      return s;
    },
  });

  // 2 · El lote con condiciones: una esquina fija y la opuesta se arrastra. Largo, área y lado del eje: tres condiciones.
  const LT = geo(170, 140, 20, 6);
  XG.tacto('lote-esquinas', {
    guia: arrastra('Arrastra la esquina suelta: el lote se estira desde la esquina fija.'),
    pie: 'Arrastra la esquina suelta del lote.', alto: () => 290,
    ini: () => ({ x: 0, y: 0 }),
    asas: () => [xyAsa(LT, 'x', 'y')],
    ok: (v, p) => Math.abs(v.x - p.A[0]) === p.w && Math.abs(v.y - p.A[1]) * p.w === p.area && Math.max(v.y, p.A[1]) <= 0,
    sol: p => ({ x: p.A[0] + p.w, y: p.A[1] - p.area / p.w }), texto: p => par(p.A[0] + p.w, p.A[1] - p.area / p.w),
    dib(v, K, p, f) {
      const g = LT, [ax, ay] = p.A, x1 = Math.min(ax, v.x), x2 = Math.max(ax, v.x), y1 = Math.min(ay, v.y), y2 = Math.max(ay, v.y);
      let s = ciudad(K, g) + K.r(g.X(x1), g.Y(y2), (x2 - x1) * g.u, (y2 - y1) * g.u, 'fa', 2);
      [[ax, ay], [v.x, ay], [ax, v.y], [v.x, v.y]].forEach(([x, y]) => { s += K.c(g.X(x), g.Y(y), 3.5, 'fk'); });
      s += K.c(g.X(ax), g.Y(ay), 6, 'fG') + K.t(g.X(ax) - 8, g.Y(ay) - 8, 'A', 'b tg', 'end');
      if (f > 0) s += K.f(f, K.t((g.X(x1) + g.X(x2)) / 2, g.Y(y2) - 8, N(x2 - x1), 'b ta') + K.t(g.X(x2) + 8, (g.Y(y1) + g.Y(y2)) / 2 + 5, N(y2 - y1), 'b ta', 'start') + K.t(170, 282, `área ${N((x2 - x1) * (y2 - y1))}`, 's tg'));
      return s;
    },
    aviso: (v, p) => { const w = Math.abs(v.x - p.A[0]), h = Math.abs(v.y - p.A[1]); return `Tu lote mide ${N(w)} de oriente a occidente y ${N(h)} de alto: área ${N(w * h)}${Math.max(v.y, p.A[1]) > 0 ? ', y se sube por encima del eje x' : ''}.`; },
    bien: (v, p) => `De ${N(p.A[0])} a ${N(v.x)} hay ${p.w} cuadras; ${p.area} ÷ ${p.w} = ${p.area / p.w} de alto, hacia abajo: la esquina queda en ${par(v.x, v.y)}.`,
    lee: v => `$(${T(v.x)}, ${T(v.y)})$`,
  });

  // 3 · Repara la copia: un triángulo se trasladó, pero la esquina C' quedó mal puesta. Se arrastra a su sitio.
  const RP = geo(170, 132, 20, 6);
  const rpC = p => [p.T[2][0] + p.v[0], p.T[2][1] + p.v[1]];
  XG.tacto('repara-traslado', {
    guia: arrastra('Arrastra la esquina mal puesta de la copia hasta su lugar.'),
    pie: 'Arrastra la esquina mal puesta de la copia.', alto: () => 266,
    ini: p => ({ x: p.mal[0], y: p.mal[1] }),
    asas: () => [xyAsa(RP, 'x', 'y')],
    ok: (v, p) => v.x === rpC(p)[0] && v.y === rpC(p)[1],
    sol: p => ({ x: rpC(p)[0], y: rpC(p)[1] }), texto: p => par(...rpC(p)),
    dib(v, K, p, f) {
      const g = RP, P = q => [g.X(q[0]), g.Y(q[1])], A2 = [p.T[0][0] + p.v[0], p.T[0][1] + p.v[1]], B2 = [p.T[1][0] + p.v[0], p.T[1][1] + p.v[1]];
      let s = ciudad(K, g) + K.p(p.T.map(P), 'fg d') + K.p([A2, B2, [v.x, v.y]].map(P), 'fa');
      ['A', 'B', 'C'].forEach((et, i) => { const [x, y] = P(p.T[i]); s += K.t(x + (i === 1 ? 8 : -8), y - 8, et, 's tg', i === 1 ? 'start' : 'end'); });
      [[A2, 'A′'], [B2, 'B′'], [[v.x, v.y], 'C′']].forEach(([q, et], i) => { const [x, y] = P(q); s += K.t(x + (i === 1 ? 8 : -8), y + 16, et, 's ta', i === 1 ? 'start' : 'end'); });
      if (f > 0) [[p.T[0], A2], [p.T[1], B2], [p.T[2], [v.x, v.y]]].forEach(([a, b], i) => { const [x1, y1] = P(a), [x2, y2] = P(b); s += K.f(f, K.ar(x1, y1, x1 + (x2 - x1) * ease(f), y1 + (y2 - y1) * ease(f), i < 2 ? 'lg' : 'la')); });
      return s;
    },
    aviso: (v, p) => `Así C caminó ${N(v.x - p.T[2][0])} de lado y ${N(v.y - p.T[2][1])} de alto, y A y B caminaron otra cosa. En una traslación todo se mueve igual.`,
    bien: (v, p) => `Todo se movió ${N(p.v[0])} de lado y ${N(p.v[1])} de alto: C′ = ${par(...rpC(p))}.`,
    lee: v => `$C' = (${T(v.x)}, ${T(v.y)})$`,
  });

  // 4 · El doble espejo: una cometa se refleja en el lago (eje x) y ese reflejo en la pared de vidrio (eje y). Se ve la última
  // imagen y se reconstruye dónde estaba la cometa.
  const DE = geo(170, 132, 20, 6);
  const refleja = (q, eje) => (eje === 'x' ? [q[0], -q[1]] : [-q[0], q[1]]);
  const final = (q, p) => p.orden.reduce(refleja, q);
  const deSol = p => [...p.orden].reverse().reduce(refleja, p.Q);
  const cometa = (K, x, y, cls) => K.p([[x, y - 11], [x + 7, y], [x, y + 11], [x - 7, y]], cls) + K.l(x, y + 11, x - 4, y + 20, 'lm');
  XG.tacto('doble-espejo', {
    guia: arrastra('Arrastra la cometa: al comprobar se refleja en el lago y en el vidrio.'),
    pie: 'Arrastra la cometa hasta donde estaba.', alto: () => 266,
    ini: p => ({ x: p.Q[0], y: p.Q[1] }),
    asas: () => [xyAsa(DE, 'x', 'y')],
    ok: (v, p) => { const q = final([v.x, v.y], p); return q[0] === p.Q[0] && q[1] === p.Q[1]; },
    sol: p => ({ x: deSol(p)[0], y: deSol(p)[1] }), texto: p => par(...deSol(p)),
    dib(v, K, p, f) {
      const g = DE, P = q => [g.X(q[0]), g.Y(q[1])];
      let s = ciudad(K, g) + K.r(g.X(-g.n) - 4, g.Y(0) - 3, 2 * g.n * g.u + 8, 6, 'fa', 3) + K.r(g.X(0) - 3, g.Y(g.n) - 4, 6, 2 * g.n * g.u + 8, 'fv', 3);
      s += K.t(g.X(-g.n) + 2, g.Y(0) - 8, 'lago', 's ta', 'start') + K.t(g.X(0) + 8, g.Y(-g.n) + 2, 'vidrio', 's ta', 'start');
      const [qx, qy] = P(p.Q);
      s += cometa(K, qx, qy, 'fn d') + K.t(qx + (qx > 230 ? -10 : 10), qy - 12, 'la última imagen', 's tm', qx > 230 ? 'end' : 'start');
      if (f > 0) {
        const a = [v.x, v.y], b = refleja(a, p.orden[0]), c = refleja(b, p.orden[1]), f1 = lim(f * 2, 0, 1), f2 = lim(f * 2 - 1, 0, 1);
        const [ax, ay] = P(a), [bx, by] = P(b), [cx, cy] = P(c), ok = c[0] === p.Q[0] && c[1] === p.Q[1];
        s += K.l(ax, ay, ax + (bx - ax) * f1, ay + (by - ay) * f1, 'lm d') + K.f(f1, cometa(K, bx, by, 'fg'));
        if (f2 > 0) s += K.l(bx, by, bx + (cx - bx) * f2, by + (cy - by) * f2, 'lm d') + K.f(f2, cometa(K, cx, cy, ok ? 'fo' : 'ff'));
      }
      return s + cometa(K, g.X(v.x), g.Y(v.y), 'fA');
    },
    aviso: (v, p) => `Desde ${par(v.x, v.y)} la cometa terminaría en ${par(...final([v.x, v.y], p))}: cada espejo cambia el signo de una coordenada.`,
    bien: (v, p) => `${par(v.x, v.y)} pasa a ${par(...refleja([v.x, v.y], p.orden[0]))} en el ${p.orden[0] === 'x' ? 'lago' : 'vidrio'} y a ${par(...final([v.x, v.y], p))} en el ${p.orden[1] === 'x' ? 'lago' : 'vidrio'}: los dos signos cambian.`,
    lee: v => `$(${T(v.x)}, ${T(v.y)})$`,
  });

  // 5 · El punto de encuentro: dos amigos caminan hacia la bandera, a la misma velocidad. Si uno llega primero, espera; si
  // llegan a la vez pero dan un rodeo, tampoco. Se logra cuando se encuentran a mitad del camino recto.
  const PE = geo(160, 140, 19, 6);
  const largo = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const mitad = p => [(p.A[0] + p.B[0]) / 2, (p.A[1] + p.B[1]) / 2];
  const persona = (K, x, y, cls) => K.c(x, y - 9, 4.5, cls) + K.l(x, y - 4, x, y + 6, 'la') + K.l(x - 5, y + 13, x, y + 6, 'la') + K.l(x + 5, y + 13, x, y + 6, 'la');
  const peLogra = (v, p) => v.x === mitad(p)[0] && v.y === mitad(p)[1];
  XG.ensayo('punto-de-encuentro', {
    guia: arrastra('Arrastra la bandera y toca ▶: los dos caminan hacia ella a la misma velocidad.'),
    pie: 'Pon la bandera y haz que caminen.', alto: () => 286, ms: 2600, intentos: 3,
    lanza: () => [314, 262],
    ini: p => ({ x: p.F[0], y: p.F[1] }),
    asas: () => [xyAsa(PE, 'x', 'y')],
    logra: peLogra,
    resultado: (v, p) => {
      const F = [v.x, v.y], da = largo(p.A, F), db = largo(p.B, F);
      if (Math.abs(da - db) > 1e-9) return `${da < db ? p.na : p.nb} llegó primero y esperó: la bandera le quedó más cerca.`;
      if (!peLogra(v, p)) return 'Llegaron a la vez, pero cada uno dio un rodeo: la bandera no está en el camino recto.';
      return `Se encontraron justo en la bandera, en ${par(v.x, v.y)}.`;
    },
    sol: p => ({ x: mitad(p)[0], y: mitad(p)[1] }), texto: p => par(...mitad(p)),
    aviso: (v, p) => `A mitad de camino: promedia las x de ${p.na} y ${p.nb} y, aparte, sus y.`,
    bien: (v, p) => `x: (${N(p.A[0])} + ${N(p.B[0])}) ÷ 2 = ${N(v.x)}; y: (${N(p.A[1])} + ${N(p.B[1])}) ÷ 2 = ${N(v.y)}.`,
    lee: v => `$(${T(v.x)}, ${T(v.y)})$`,
    dib(v, K, p, t, mem) {
      const g = PE, F = [v.x, v.y], P = q => [g.X(q[0]), g.Y(q[1])], da = largo(p.A, F), db = largo(p.B, F), lado = Math.max(da, db) || 1;
      let s = ciudad(K, g);
      mem.rastros.forEach(r => { const [x, y] = P([r.v.x, r.v.y]); s += K.l(x, y, x, y - 18, 'lm rastro') + K.p([[x, y - 18], [x + 10, y - 14], [x, y - 10]], 'fM rastro'); });
      const [fx, fy] = P(F);
      s += K.l(fx, fy, fx, fy - 20, 'la gr') + K.p([[fx, fy - 20], [fx + 13, fy - 15], [fx, fy - 10]], 'fG');
      const anda = (O, d) => { const k = t > 0 ? Math.min(1, t * lado / (d || 1)) : 0; return [O[0] + (F[0] - O[0]) * k, O[1] + (F[1] - O[1]) * k]; };
      const a = anda(p.A, da), b = anda(p.B, db);
      if (t > 0) s += K.l(...P(p.A), ...P(a), 'la d') + K.l(...P(p.B), ...P(b), 'lg d');
      s += K.t(g.X(p.A[0]) - 8, g.Y(p.A[1]) + 18, p.na, 's ta', 'end') + K.t(g.X(p.B[0]) + 8, g.Y(p.B[1]) - 12, p.nb, 's tg', 'start');
      return s + persona(K, ...P(a), 'fA') + persona(K, ...P(b), 'fG');
    },
  });

  // 6 · La pista del tesoro: tres condiciones sobre el punto (signo, distancias a los ejes y distancia por las calles).
  const PT = geo(170, 136, 20, 6);
  XG.tacto('pista-del-tesoro', {
    guia: arrastra('Arrastra el cofre hasta un lugar que cumpla las tres pistas.'),
    pie: 'Arrastra el cofre.', alto: () => 274,
    ini: () => ({ x: 3, y: 3 }),
    asas: () => [xyAsa(PT, 'x', 'y')],
    ok: v => v.x < 0 && Math.abs(v.y) === 2 * Math.abs(v.x) && Math.abs(v.x) + Math.abs(v.y) === 6,
    sol: () => ({ x: -2, y: 4 }), texto: () => '(−2, 4) o (−2, −4)',
    dib(v, K, p, f) {
      const g = PT, x = g.X(v.x), y = g.Y(v.y);
      let s = ciudad(K, g) + K.c(g.X(0), g.Y(0), 6, 'fk');
      if (f > 0) s += K.f(f, K.pl([[g.X(0), g.Y(0)], [x, g.Y(0)], [x, y]], 'lg gr') + K.t((g.X(0) + x) / 2, g.Y(0) + (v.y > 0 ? 16 : -8), N(Math.abs(v.x)), 'b tg') + K.t(x + (v.x < 0 ? -8 : 8), (g.Y(0) + y) / 2 + 5, N(Math.abs(v.y)), 'b tg', v.x < 0 ? 'end' : 'start'));
      return s + K.r(x - 9, y - 7, 18, 13, 'fG', 3) + K.l(x - 9, y - 1, x + 9, y - 1, 'lm');
    },
    aviso: v => (v.x >= 0 ? 'La primera pista pide x negativa: el cofre va a la izquierda del eje y.'
      : Math.abs(v.y) !== 2 * Math.abs(v.x) ? `Está a ${N(Math.abs(v.x))} del eje y y a ${N(Math.abs(v.y))} del eje x: no es el doble.`
        : `Por las calles está a ${N(Math.abs(v.x) + Math.abs(v.y))} cuadras de la plaza, no a 6.`),
    bien: v => `x = ${N(v.x)} es negativa, ${N(Math.abs(v.y))} es el doble de ${N(Math.abs(v.x))} y ${N(Math.abs(v.x))} + ${N(Math.abs(v.y))} = 6 cuadras.`,
    lee: v => `$|${T(v.x)}| + |${T(v.y)}| = ${T(Math.abs(v.x) + Math.abs(v.y))}$`,
  });

  // 7 · En movimiento: el taxi. Se gira el taxímetro hasta las cuadras del viaje y, al soltar, el taxi recorre la ciudad: de
  // lado y después de alto. Se queda corto o se pasa si la cuenta no cruzó bien el cero.
  const TX = geo(170, 118, 20, 5), TXO = { x0: 44, w: 256, y: 254, max: 16 };
  const txMeta = t => Math.abs(t.B[0] - t.A[0]) + Math.abs(t.B[1] - t.A[1]);
  const txRuta = (t, d) => {
    const dx = t.B[0] - t.A[0], dy = t.B[1] - t.A[1], sx = Math.sign(dx), sy = Math.sign(dy) || 1;
    const a = Math.min(d, Math.abs(dx)), b = d - a, pts = [t.A, [t.A[0] + sx * a, t.A[1]]];
    if (b > 0) pts.push(dy || !dx ? [t.A[0] + sx * a, t.A[1] + sy * b] : [t.A[0] + sx * (a + b), t.A[1]]);
    return pts.map(([x, y]) => [lim(x, -5.6, 5.6), lim(y, -5.6, 5.6)]);
  };
  XG.suelta('taxi-odometro', {
    guia: [['fling', 'Gira el taxímetro hasta las cuadras del viaje y suelta: el taxi arranca.', {}]],
    alto: 290, ms: 2000, pie: 'Marca las cuadras en el taxímetro y suelta.',
    asa: () => ({ min: 0, max: TXO.max, paso: 1, ini: 0, cara: XG.asa.h, en: x => [TXO.x0 + x / TXO.max * TXO.w, TXO.y], de: px => (px - TXO.x0) / TXO.w * TXO.max }),
    meta: txMeta,
    dib(t, x, K, p, f) {
      const g = TX, P = q => [g.X(q[0]), g.Y(q[1])], d = x * (f > 0 ? ease(f) : 0), R = txRuta(t, d), fin = R[R.length - 1];
      let s = ciudad(K, g) + K.c(...P(t.A), 6, 'fk') + casa(K, ...P(t.B), f >= 1 && x === txMeta(t) ? 'fo' : 'fg');
      if (f > 0) s += K.pl(R.map(P), 'la gr');
      const [cx, cy] = P(fin);
      s += K.r(cx - 9, cy - 6, 18, 12, 'fG', 3) + K.c(cx - 5, cy + 6, 2.5, 'fk') + K.c(cx + 5, cy + 6, 2.5, 'fk');
      // El taxímetro.
      s += K.r(16, TXO.y - 24, 308, 50, 'fc', 10) + K.l(TXO.x0, TXO.y, TXO.x0 + TXO.w, TXO.y, 'lm');
      for (let i = 0; i <= TXO.max; i++) s += K.l(TXO.x0 + i / TXO.max * TXO.w, TXO.y - (i % 4 ? 3 : 6), TXO.x0 + i / TXO.max * TXO.w, TXO.y + (i % 4 ? 3 : 6), 'lm') + (i % 4 ? '' : K.t(TXO.x0 + i / TXO.max * TXO.w, TXO.y + 19, i, 's tm'));
      return s + K.t(318, TXO.y - 10, 'cuadras', 's tm', 'end');
    },
    falla: (t, x) => `Con ${x} cuadras el taxi ${x < txMeta(t) ? 'se queda corto' : 'se pasa'}: cuenta el tramo de lado y el de alto, pasando por el cero.`,
    cuenta: t => `$|${t.B[0]} - (${t.A[0]})| + |${t.B[1]} - (${t.A[1]})| = ${Math.abs(t.B[0] - t.A[0])} + ${Math.abs(t.B[1] - t.A[1])} = ${txMeta(t)}$`,
  });

  return { N, T, SUP, mil, escribe, geo, ciudad, casa, rejilla, celula, lente };
})();
