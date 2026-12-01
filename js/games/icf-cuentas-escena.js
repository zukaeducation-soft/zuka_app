// Preicfes · Matemáticas · mundo «Cuentas desde Cero» (spec 2026-12-01-preicfes-ma-cuentas): lo anterior a «Operar sin Miedo».
// Valor posicional, las cuatro operaciones por partes y múltiplos, divisores y primos. Ninguno dice el resultado mientras se
// responde; al comprobar, la escena ejecuta lo que armó el estudiante. Va después de conteo-escena.js y proposiciones-escena.js.
//   mc-bloques       params { c, d, u, et, metas, fichas, mira, ok }            (XG.cuenta: bloques de cien, de diez y sueltos)
//   mc-ruedas        params { meta, frase, n }                                  v { m?, c, d, u }
//   mc-ubica         params { min, max, paso, rotulos, meta }                   v { x }
//   mc-redondea      params { n, a, min, max }                                  v { r }  el redondeo de n a la unidad a
//   mc-canjea        params { c, d, u }                                         v { a, b }  canjes de unidades y de decenas
//   mc-vale          params { n, et, metas, fichas, mira, ok }                  (XG.renglones)
//   mc-mayores       params { ref, nums, ok }
//   mc-lanza-redondeo params { tiros: [{ q, n, a, lo, hi }] }
//   mc-areas         params { a, b, metas: [diez…, unidades, total], fichas, mira, ok }
//   mc-billetes      params { total, n }                                        v { d, u }  billetes de 10 y de 1 para cada uno
//   mc-resta         params { a, b, et, metas, fichas, mira, trampas?, ok }     (XG.cuenta)
//   mc-empaca        params { n, k, max, uno, paq }                             v { q }  paquetes llenos
//   mc-area-pedida   params { a, meta, max }                                    v { b }
//   mc-tabla         params { f, c, meta, ok }
//   mc-suma          params { a, b, metas: [llevaC, llevaD, C, D, U], fichas, mira, trampas?, ok }
//   mc-sube-reparto  params { tiros }                                           (XG.ascensor)
//   mc-rectangulos   params { n, anchos, ok }
//   mc-criba         params { nums, ok }
//   mc-cintas        params { a, b, max }                                       v { s }  largo del trozo
//   mc-primas        params { n, metas, fichas, ok }                            (en cualquier orden)
(() => {
  const R = Math.round, idx = (n, f) => Array.from({ length: n }, (_, i) => i).filter(f);
  const miles = n => String(R(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const primo = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };

  // ====================================================================================== 1 · valor posicional
  // Bloques: placas de 100 (10 × 10), barras de 10 y cubitos sueltos.
  XG.cuenta('mc-bloques', 70, (K, p) => {
    let h = '';
    for (let i = 0; i < p.c; i++) { const x = 12 + i * 50; h += K.r(x, 12, 44, 44, 'fa', 2); for (let j = 1; j < 10; j++) h += K.l(x + j * 4.4, 12, x + j * 4.4, 56, 'lr') + K.l(x, 12 + j * 4.4, x + 44, 12 + j * 4.4, 'lr'); }
    for (let i = 0; i < p.d; i++) { const x = 172 + i * 10; h += K.r(x, 12, 7, 44, 'fg', 1); for (let j = 1; j < 10; j++) h += K.l(x, 12 + j * 4.4, x + 7, 12 + j * 4.4, 'lr'); }
    for (let i = 0; i < p.u; i++) h += K.r(272 + (i % 4) * 15, 14 + Math.floor(i / 4) * 15, 10, 10, 'ff', 1);
    return h;
  });

  // Ruedas de cifras: en cada columna se sube o baja la perilla de 0 a 9.
  const COL = ['m', 'c', 'd', 'u'], NOM = { m: 'millar', c: 'centena', d: 'decena', u: 'unidad' }, PLU = { m: 'miles', c: 'centenas', d: 'decenas', u: 'unidades' };
  const POT = { m: 1000, c: 100, d: 10, u: 1 };
  const cols = p => COL.slice(4 - p.n), RX = (p, i) => 170 + (i - (p.n - 1) / 2) * 76, RY = v => 198 - v * 13.4;
  const valor = (v, p) => cols(p).reduce((s, k) => s + R(v[k]) * POT[k], 0);
  const digito = (n, k) => Math.floor(n / POT[k]) % 10;
  XG.figura('mc-ruedas', {
    ini: p => Object.fromEntries(cols(p).map(k => [k, 0])),
    manijas: p => cols(p).map((k, i) => ({ k, min: 0, max: 9, paso: 1, rot: v => String(R(v[k])), en: v => [RX(p, i), RY(v[k])], de: (x, y) => (198 - y) / 13.4 })),
    ok: (v, p) => valor(v, p) === p.meta, sol: p => Object.fromEntries(cols(p).map(k => [k, digito(p.meta, k)])),
    texto: p => `El número es ${miles(p.meta)}`, alto: () => 244, ms: 900, pie: 'Sube o baja cada perilla.',
    dib(v, K, p, f) {
      let h = '';
      cols(p).forEach((k, i) => {
        const x = RX(p, i);
        h += K.t(x, 16, NOM[k], 's tm') + K.l(x, RY(9), x, RY(0), 'lm');
        for (let d = 0; d <= 9; d++) h += K.l(x - 4, RY(d), x + 4, RY(d), 'lm');
        h += K.t(x - 24, RY(9) + 4, '9', 's tm') + K.t(x - 24, RY(0) + 4, '0', 's tm') + K.r(x - 22, 24, 44, 34, 'fc', 8) + K.t(x, 49, R(v[k]), 'B');
      });
      return h + K.f(f, K.t(170, 232, `se formó ${miles(valor(v, p))}`, valor(v, p) === p.meta ? 'to' : 'tg'));
    },
    lee: (v, p) => `$\\text{se formó ${miles(valor(v, p))}}$`,
    aviso: (v, p) => { const k = cols(p).find(q => R(v[q]) !== digito(p.meta, q)) || cols(p)[0]; return `Revisa las ${PLU[k]}: ¿cuántas dice la frase? Si no las nombra, ahí va un 0.`; },
    bien: (v, p) => `${miles(p.meta)}: ${cols(p).map(k => `${digito(p.meta, k)} en ${PLU[k]}`).join(', ')}.`,
  });

  // Ubicar un número en una recta que solo tiene escritos algunos rótulos.
  const UX = (n, p) => 26 + (n - p.min) / (p.max - p.min) * 288;
  XG.figura('mc-ubica', {
    ini: p => ({ x: p.min }), manijas: p => [{ k: 'x', min: p.min, max: p.max, paso: p.paso, r: 12, en: v => [UX(v.x, p), 96], de: x => p.min + (x - 26) / 288 * (p.max - p.min) }],
    ok: (v, p) => R(v.x) === p.meta, sol: p => ({ x: p.meta }), texto: p => `${miles(p.meta)} queda ${(p.meta - p.min) / p.paso} rayitas después de ${miles(p.min)}`, alto: () => 168, ms: 1100, pie: 'Arrastra el punto por la recta.',
    dib(v, K, p, f) {
      let h = K.t(170, 28, `Ubica el ${miles(p.meta)}`, 'ta') + K.l(18, 96, 322, 96, 'lm');
      for (let n = p.min; n <= p.max; n += p.paso) { const g = p.rotulos.includes(n); h += K.l(UX(n, p), 96 - (g ? 9 : 5), UX(n, p), 96 + (g ? 9 : 5), g ? '' : 'lm') + (g ? K.t(UX(n, p), 126, miles(n), 's') : ''); }
      if (f > 0) { const x = p.min + (v.x - p.min) * f; h += K.l(UX(p.min, p), 66, UX(x, p), 66, 'la gr'); }
      return h + K.f(2 * f - 1, K.t(Math.max(40, Math.min(300, UX(v.x, p))), 56, miles(v.x), R(v.x) === p.meta ? 'to' : 'tg')) + K.t(170, 154, `cada rayita vale lo mismo`, 's tm');
    },
    aviso: (v, p) => (v.x > p.meta ? 'Quedaste a la derecha. Halla cuánto vale cada rayita: divide el tramo entre sus rayitas.' : 'Quedaste a la izquierda. Halla cuánto vale cada rayita: divide el tramo entre sus rayitas.'),
    bien: (v, p) => `Cada rayita vale ${miles(p.paso)}: ${miles(p.meta)} está en su sitio.`,
  });

  // Redondear: entre qué dos marcas grandes está el número y cuál queda más cerca.
  const redondeo = p => R(p.n / p.a) * p.a, RDX = (n, p) => 34 + (n - p.min) / (p.max - p.min) * 272;
  XG.figura('mc-redondea', {
    ini: p => ({ r: p.min }), manijas: p => [{ k: 'r', min: p.min, max: p.max, paso: p.a, r: 12, en: v => [RDX(v.r, p), 152], de: x => p.min + (x - 34) / 272 * (p.max - p.min) }],
    ok: (v, p) => R(v.r) === redondeo(p), sol: p => ({ r: redondeo(p) }), texto: p => `${miles(p.n)} se redondea a ${miles(redondeo(p))}`, alto: () => 196, ms: 1200, pie: 'Arrastra el punto de abajo hasta la marca grande.',
    dib(v, K, p, f) {
      const y = 110, lo = Math.floor(p.n / p.a) * p.a, hi = lo + p.a, xn = RDX(p.n, p);
      let h = K.l(26, y, 314, y, 'lm');
      for (let n = p.min; n <= p.max + 1e-9; n += p.a / 10) h += K.l(RDX(n, p), y - 3, RDX(n, p), y + 3, 'ls');
      for (let n = p.min; n <= p.max; n += p.a) h += K.l(RDX(n, p), y - 8, RDX(n, p), y + 8) + K.t(RDX(n, p), y + 26, miles(n), 's');
      h += K.l(xn, 40, xn, y, 'lg') + K.c(xn, y, 4.5, 'fG') + K.t(Math.max(36, Math.min(304, xn)), 30, miles(p.n), 'tg');
      if (f > 0) h += K.l(RDX(lo, p), 66, RDX(lo, p) + (xn - RDX(lo, p)) * f, 66, 'la gr') + K.l(RDX(hi, p), 80, RDX(hi, p) - (RDX(hi, p) - xn) * f, 80, 'lf gr');
      return h + K.f(2 * f - 1, K.t(Math.max(60, RDX(lo, p) - 4), 60, `a ${p.n - lo}`, 's ta') + K.t(Math.min(290, RDX(hi, p) + 4), 74, `a ${hi - p.n}`, 's tf')) + K.t(170, 188, 'tu redondeo', 's tm');
    },
    aviso: (v, p) => { const lo = Math.floor(p.n / p.a) * p.a; return v.r !== lo && v.r !== lo + p.a ? `El ${miles(v.r)} no es vecino de ${miles(p.n)}: mira entre qué dos marcas grandes está.` : `De ${miles(p.n)} a ${miles(v.r)} hay ${Math.abs(p.n - v.r)}: la otra vecina queda más cerca.`; },
    bien: (v, p) => `${miles(p.n)} queda a ${Math.abs(p.n - redondeo(p))} de ${miles(redondeo(p))}: es su marca más cercana.`,
  });

  // Canjear: diez unidades por una decena y diez decenas por una centena.
  const queda = (v, p) => [p.c + R(v.b), p.d + R(v.a) - 10 * R(v.b), p.u - 10 * R(v.a)];
  const sinNegativos = p => v => queda(v, p).every(x => x >= 0);
  XG.figura('mc-canjea', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: p => [{ k: 'a', min: 0, max: 3, paso: 1, et: '10 unidades → 1 decena', limita: sinNegativos(p) }, { k: 'b', min: 0, max: 3, paso: 1, et: '10 decenas → 1 centena', limita: sinNegativos(p) }],
    ok: (v, p) => { const [, d, u] = queda(v, p); return d >= 0 && u >= 0 && d <= 9 && u <= 9; },
    sol: p => { const a = Math.floor(p.u / 10); return { a, b: Math.floor((p.d + a) / 10) }; },
    texto: p => { const a = Math.floor(p.u / 10), b = Math.floor((p.d + a) / 10), [c, d, u] = queda({ a, b }, p); return `${c} centenas, ${d} decenas y ${u} unidades: ${miles(100 * c + 10 * d + u)}`; },
    alto: () => 246, ms: 900, pie: 'Mueve los canjes hasta que ninguna columna pase de 9.',
    dib(v, K, p, f) {
      const q = queda(v, p);
      let h = '';
      ['centenas', 'decenas', 'unidades'].forEach((t, i) => {
        const x = 8 + i * 110;
        h += K.t(x + 52, 15, f >= 1 ? `${t}: ${q[i]}` : t, 's tm') + K.r(x, 22, 104, 108, 'fc', 8);
        for (let k = 0; k < q[i]; k++) h += K.c(x + 14 + (k % 5) * 19, 36 + Math.floor(k / 5) * 19, 7.5, ['fa', 'fg', 'ff'][i]);
      });
      return h;
    },
    aviso: (v, p) => (queda(v, p)[2] > 9 ? 'En las unidades quedan 10 o más: junta otras 10 y cámbialas por una decena.' : 'En las decenas quedan 10 o más: 10 decenas hacen una centena.'),
    bien: (v, p) => { const [c, d, u] = queda(v, p); return `Quedan ${c}, ${d} y ${u}: el número es ${miles(100 * c + 10 * d + u)}.`; },
  });

  XG.renglones('mc-vale', { w: 120, x: 250, y0: 78, fondo: (K, p) => K.t(170, 34, p.n, 'B ta') });

  const G3 = i => [62 + (i % 3) * 108, 62 + Math.floor(i / 3) * 56];
  XG.marca('mc-mayores', {
    sitios: p => p.nums.map((_, i) => ({ x: G3(i)[0], y: G3(i)[1], w: 96, h: 46 })), cara: (K, p, i) => K.t(G3(i)[0], G3(i)[1] + 6, miles(p.nums[i]), 'b'), alto: p => 34 + Math.ceil(p.nums.length / 3) * 56,
    fondo: (K, p) => K.t(170, 24, `¿Cuáles pasan de ${miles(p.ref)}?`, 'ta'), sol: p => idx(p.nums.length, i => p.nums[i] > p.ref), nombre: (p, i) => miles(p.nums[i]),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.nums[k] <= p.ref); return i < 0 ? 'Falta otro mayor: cuenta primero las cifras y luego compara de izquierda a derecha.' : `El ${miles(p.nums[i])} no pasa de ${miles(p.ref)}: compáralos cifra por cifra desde la izquierda.`; },
    bien: p => p.ok, texto: p => p.nums.filter(n => n > p.ref).map(miles).join('; '), pie: 'Toca todos los números mayores.',
  });

  // En movimiento: la bola salta desde el comienzo de la recta hasta el redondeo.
  XG.tiros('mc-lanza-redondeo', {
    perilla: t => ({ et: 'redondeo', min: 0, max: (t.hi - t.lo) / t.a, cara: v => t.lo + v * t.a, lee: v => miles(t.lo + v * t.a) }), meta: t => (R(t.n / t.a) * t.a - t.lo) / t.a, alto: 150, ms: 1400,
    dib(t, v, K, p, f) {
      const X = n => 28 + (n - t.lo) / (t.hi - t.lo) * 284, y = 104, meta = R(t.n / t.a) * t.a;
      let h = K.l(18, y, 322, y, 'lm');
      for (let n = t.lo; n <= t.hi; n += t.a) h += K.l(X(n), y - 6, X(n), y + 6) + K.t(X(n), y + 24, miles(n), 's tm');
      h += K.l(X(t.n), 30, X(t.n), y, 'lg d') + K.c(X(t.n), y, 4, 'fG') + K.t(Math.max(32, Math.min(308, X(t.n))), 22, miles(t.n), 'tg');
      if (v == null) return h + K.c(X(t.lo), y - 9, 8, 'fA');
      const fin = t.lo + v * t.a, x = t.lo + (fin - t.lo) * f;
      return h + K.c(X(x), y - 9 - 46 * Math.sin(Math.PI * f), 8, f >= 1 ? (fin === meta ? 'fo' : 'ff') : 'fA');
    },
    falla: (t, v) => { const x = t.lo + v * t.a, d = Math.abs(t.n - x); return d * 2 === t.a ? 'Justo en la mitad se redondea hacia arriba.' : `De ${miles(t.n)} a ${miles(x)} hay ${d}: hay una marca más cercana.`; },
    cuenta: t => `$${t.n} \\approx ${R(t.n / t.a) * t.a}$`, pie: 'Estira hasta el redondeo y suelta.',
  });

  // ====================================================================================== 2 · operar por partes
  // El rectángulo a × b partido en decenas y unidades de b: cada pedazo es un producto fácil.
  XG.rotula('mc-areas', {
    slots: () => [{ x: 132, y: 78, w: 84, h: 38 }, { x: 274, y: 78, w: 66, h: 38 }, { x: 214, y: 156, w: 96, h: 40 }], fichas: p => p.fichas, metas: p => p.metas, texto: p => `${p.metas[0]} + ${p.metas[1]} = ${p.metas[2]}`, alto: () => 184,
    fondo: (K, p) => { const d = p.b - p.b % 10; return K.t(132, 22, d, 'ta') + K.t(274, 22, p.b % 10, 'tg') + K.t(18, 83, p.a, 'b') + K.r(36, 34, 192, 88, 'fa', 3) + K.r(232, 34, 84, 88, 'fg', 3) + K.t(158, 162, `${p.a} × ${p.b} =`, 'b', 'end'); },
    aviso: avisa, bien: p => p.ok,
  });

  // Repartir dinero: billetes de 10 mil y de mil; los de 10 que sobran se cambian.
  const rotos = (v, p) => Math.max(0, Math.ceil((p.n * R(v.u) - p.total % 10) / 10));
  const alcanza = p => v => p.n * (10 * R(v.d) + R(v.u)) <= p.total && p.n * R(v.d) + rotos(v, p) <= Math.floor(p.total / 10);
  XG.figura('mc-billetes', {
    ini: () => ({ d: 0, u: 0 }),
    manijas: p => [{ k: 'd', min: 0, max: 5, paso: 1, et: 'billetes de 10 mil a cada uno', limita: alcanza(p) }, { k: 'u', min: 0, max: 9, paso: 1, et: 'billetes de mil a cada uno', limita: alcanza(p) }],
    ok: (v, p) => p.n * (10 * v.d + v.u) === p.total, sol: p => { const c = p.total / p.n; return { d: Math.floor(c / 10), u: c % 10 }; },
    texto: p => `$${p.total} \\div ${p.n} = ${p.total / p.n}$`, alto: () => 262, ms: 900, pie: 'Reparte con las dos perillas hasta que no sobre nada.',
    dib(v, K, p, f) {
      const d = R(v.d), u = R(v.u), k = rotos(v, p), diez = Math.max(0, Math.floor(p.total / 10) - p.n * d - k), uno = Math.max(0, p.total % 10 + 10 * k - p.n * u);
      let h = K.t(14, 14, 'sin repartir', 's tm', 'start');
      for (let i = 0; i < diez; i++) h += K.r(14 + i * 22, 22, 19, 18, 'fa', 3) + K.t(23.5 + i * 22, 35, '10', 's');
      for (let i = 0; i < uno; i++) h += K.r(14 + diez * 22 + 8 + i * 12, 22, 10, 18, 'fg', 2);
      if (!diez && !uno) h += K.t(170, 35, 'no sobra nada', 's to');
      const w = 320 / p.n;
      for (let j = 0; j < p.n; j++) {
        const x = 10 + j * w;
        h += K.r(x + 3, 50, w - 6, 94, 'fc', 8) + K.c(x + w / 2, 60, 6, 'fk');
        for (let i = 0; i < d; i++) h += K.r(x + 10, 71 + i * 14, 24, 11, 'fa', 2);
        for (let i = 0; i < u; i++) h += K.r(x + w - 38 + (i % 3) * 10, 71 + Math.floor(i / 3) * 14, 8, 11, 'fg', 1);
      }
      return h + K.f(f, K.t(170, 162, `a cada uno: ${10 * d + u} mil`, p.n * (10 * d + u) === p.total ? 'to' : 'tg'));
    },
    aviso: (v, p) => `Falta repartir ${p.total - p.n * (10 * v.d + v.u)} mil. Un billete de 10 que sobre se cambia por 10 de mil.`,
    bien: (v, p) => `Cada uno recibe ${p.total / p.n} mil: ${p.n} × ${p.total / p.n} = ${p.total}.`,
  });

  // Restar prestando: las cuatro casillas de la cuenta en columna.
  XG.cuenta('mc-resta', 112, (K, p) => {
    const [a, b] = [String(p.a), String(p.b)];
    return K.t(150, 18, 'D', 's tm') + K.t(192, 18, 'U', 's tm') + K.t(150, 42, a[0], 'b') + K.t(192, 42, a[1], 'b') + K.t(112, 70, '−', 'b') + K.t(150, 70, b[0], 'b') + K.t(192, 70, b[1], 'b') + K.l(100, 80, 214, 80) +
      K.t(89, 106, 'tras prestar, arriba', 's ta') + K.t(251, 106, 'resultado', 's tg') + K.l(170, 94, 170, 112, 'lm');
  });

  // Empacar: se escoge cuántos paquetes llenos salen; lo que no cabe queda suelto.
  XG.figura('mc-empaca', {
    ini: () => ({ q: 0 }), manijas: p => [{ k: 'q', min: 0, max: p.max, paso: 1, et: `número de ${p.paq}` }],
    ok: (v, p) => v.q === Math.floor(p.n / p.k), sol: p => ({ q: Math.floor(p.n / p.k) }), texto: p => `$${p.n} = ${p.k} \\cdot ${Math.floor(p.n / p.k)} + ${p.n % p.k}$`, alto: () => 226, ms: 900, pie: 'Mueve la cantidad de paquetes llenos.',
    dib(v, K, p, f) {
      const q = R(v.q), sueltos = Math.max(0, p.n - q * p.k), porFila = Math.ceil(p.k / 2);
      let h = '';
      for (let i = 0; i < q; i++) {
        const x = 12 + (i % 5) * 64, y = 8 + Math.floor(i / 5) * 40;
        h += K.r(x, y, 58, 34, 'fn', 6);
        for (let j = 0; j < p.k; j++) h += K.c(x + 29 + (j % porFila - (porFila - 1) / 2) * 12, y + 10 + Math.floor(j / porFila) * 14, 4.6, i * p.k + j < p.n ? 'fa' : 'fc d');
      }
      h += K.t(14, 102, f >= 1 ? `paquetes: ${q}; sin empacar: ${sueltos}` : 'sin empacar', f >= 1 ? (q === Math.floor(p.n / p.k) ? 'to' : 'tg') : 's tm', 'start');
      for (let i = 0; i < sueltos; i++) h += K.c(18 + (i % 16) * 20, 114 + Math.floor(i / 16) * 13, 4.6, 'fg');
      return h;
    },
    aviso: (v, p) => (v.q * p.k > p.n ? `No alcanza: ${v.q} ${p.paq} piden ${v.q * p.k} ${p.uno} y solo hay ${p.n}.` : `Quedan ${p.n - v.q * p.k} sin empacar: todavía alcanza para otro paquete.`),
    bien: (v, p) => `${v.q} ${p.paq} de ${p.k} son ${v.q * p.k} y sobran ${p.n - v.q * p.k}, menos de ${p.k}.`,
  });

  // El factor que falta: con las filas fijas, cuántas columnas dan el área pedida.
  XG.figura('mc-area-pedida', {
    ini: () => ({ b: 1 }), manijas: p => [{ k: 'b', min: 1, max: p.max, paso: 1, et: 'columnas' }],
    ok: (v, p) => p.a * v.b === p.meta, sol: p => ({ b: p.meta / p.a }), texto: p => `$${p.a} \\cdot ${p.meta / p.a} = ${p.meta}$`, alto: () => 214, ms: 900, pie: 'Mueve las columnas.',
    dib(v, K, p, f) {
      const b = R(v.b), s = Math.min(280 / p.max, 118 / p.a), x0 = 170 - p.max * s / 2;
      let h = K.t(170, 18, `${p.a} filas · la meta: ${p.meta} cuadritos`, 's ta');
      for (let i = 0; i < p.a; i++) for (let j = 0; j < p.max; j++) h += K.r(x0 + j * s + 1, 28 + i * s + 1, s - 2, s - 2, j < b ? (f >= 1 ? (p.a * b === p.meta ? 'fo' : 'ff') : 'fa') : 'fn d', 2);
      return h + K.f(f, K.t(170, 158, `${p.a} × ${b} = ${p.a * b}`, p.a * b === p.meta ? 'to' : 'tg'));
    },
    aviso: (v, p) => (p.a * v.b > p.meta ? `Así hay ${p.a * v.b} cuadritos: se pasa de ${p.meta}.` : `Así hay ${p.a * v.b} cuadritos: todavía no se llega a ${p.meta}.`),
    bien: (v, p) => `${p.a} × ${v.b} = ${p.meta}, y por eso ${p.meta} ÷ ${p.a} = ${v.b}.`,
  });

  // Un pedazo de las tablas: se tocan las casillas que dan el producto pedido.
  const TX = j => 100 + j * 50, TY = i => 66 + i * 46;
  XG.marca('mc-tabla', {
    sitios: p => p.f.flatMap((_, i) => p.c.map((__, j) => ({ x: TX(j), y: TY(i), w: 44, h: 40 }))), cara: (K, p, k, on) => K.t(TX(k % p.c.length), TY(Math.floor(k / p.c.length)) + 6, on ? '✓' : '·', 'b'),
    alto: p => TY(p.f.length - 1) + 28, nombre: (p, k) => `${p.f[Math.floor(k / p.c.length)]} por ${p.c[k % p.c.length]}`,
    fondo: (K, p) => K.t(48, 30, `da ${p.meta}`, 'ta') + p.c.map((c, j) => K.t(TX(j), 30, c, 'b tg')).join('') + p.f.map((n, i) => K.t(48, TY(i) + 6, n, 'b tg')).join('') + K.l(72, 14, 72, TY(p.f.length - 1) + 22, 'lm') + K.l(20, 40, 322, 40, 'lm'),
    sol: p => idx(p.f.length * p.c.length, k => p.f[Math.floor(k / p.c.length)] * p.c[k % p.c.length] === p.meta),
    aviso(on, p) { const m = p.c.length, k = on.findIndex((x, i) => x && p.f[Math.floor(i / m)] * p.c[i % m] !== p.meta); if (k < 0) return 'Falta otra casilla: revisa fila por fila.'; const a = p.f[Math.floor(k / m)], b = p.c[k % m]; return `${a} × ${b} da ${a * b}, no ${p.meta}.`; },
    bien: p => p.ok, texto: p => p.f.flatMap(a => p.c.filter(b => a * b === p.meta).map(b => `${a} × ${b}`)).join('; '), pie: 'Cruza fila y columna: toca las casillas que dan ese número.',
  });

  // Sumar llevando: lo que se lleva arriba y las tres cifras del resultado.
  const SX = [130, 190, 250];
  XG.rotula('mc-suma', {
    slots: () => [{ x: 190, y: 26, w: 38, h: 34 }, { x: 130, y: 26, w: 38, h: 34 }, { x: 130, y: 164, w: 44, h: 38 }, { x: 190, y: 164, w: 44, h: 38 }, { x: 250, y: 164, w: 44, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `$${p.a} + ${p.b} = ${p.a + p.b}$`, alto: () => 188, aviso: avisa, bien: p => p.ok,
    fondo: (K, p) => K.t(58, 31, 'se lleva', 's tm') + ['C', 'D', 'U'].map((t, i) => K.t(SX[i], 62, t, 's tm') + K.t(SX[i], 92, String(p.a)[i], 'b') + K.t(SX[i], 120, String(p.b)[i], 'b')).join('') + K.t(78, 120, '+', 'b') + K.l(64, 134, 278, 134),
  });

  XG.ascensor('mc-sube-reparto', 14, 1, ['Subió de más: haz la multiplicación para comprobar y verás que se pasa.', 'Le faltó: comprueba multiplicando; todavía queda por repartir.']);

  // ====================================================================================== 3 · múltiplos, divisores y primos
  const AX = i => [50 + (i % 4) * 80, 86 + Math.floor(i / 4) * 54];
  XG.marca('mc-rectangulos', {
    sitios: p => p.anchos.map((_, i) => ({ x: AX(i)[0], y: AX(i)[1], w: 70, h: 44 })), cara: (K, p, i) => K.t(AX(i)[0], AX(i)[1] + 6, `de a ${p.anchos[i]}`, 'b'), alto: p => 62 + Math.ceil(p.anchos.length / 4) * 54,
    fondo: (K, p) => K.t(170, 18, `${p.n} baldosas`, 'ta') + Array.from({ length: p.n }, (_, i) => { const f = Math.min(18, p.n - Math.floor(i / 18) * 18); return K.r(170 - f * 8.5 + (i % 18) * 17 + 1, 28 + Math.floor(i / 18) * 17, 15, 15, 'fa', 3); }).join(''),
    sol: p => idx(p.anchos.length, i => p.n % p.anchos[i] === 0), nombre: (p, i) => `filas de ${p.anchos[i]}`,
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.n % p.anchos[k]); if (i < 0) return 'Falta otro ancho que también llena el rectángulo sin sobrar.'; const w = p.anchos[i]; return `De a ${w} salen filas completas: ${Math.floor(p.n / w)}. Quedan baldosas sueltas: ${p.n % w}.`; },
    bien: p => p.ok, texto: p => p.anchos.filter(w => p.n % w === 0).map(w => `${p.n / w} filas de ${w}`).join('; '), pie: 'Toca todos los anchos con los que se arma un rectángulo completo.',
  });

  const CXY = i => [38 + (i % 5) * 66, 60 + Math.floor(i / 5) * 48];
  XG.marca('mc-criba', {
    sitios: p => p.nums.map((_, i) => ({ x: CXY(i)[0], y: CXY(i)[1], w: 58, h: 40 })), cara: (K, p, i) => K.t(CXY(i)[0], CXY(i)[1] + 6, p.nums[i], 'b'), alto: p => 36 + Math.ceil(p.nums.length / 5) * 48,
    fondo: K => K.t(170, 22, 'Ya se tacharon las tablas del 2 y del 3', 's ta'), sol: p => idx(p.nums.length, i => !primo(p.nums[i])), nombre: (p, i) => `número ${p.nums[i]}`,
    aviso(on, p) {
      const i = on.findIndex((x, k) => x && primo(p.nums[k]));
      if (i >= 0) return `El ${p.nums[i]} solo se divide exacto entre 1 y entre él mismo: es primo, se queda.`;
      return p.nums.some((n, k) => n === 1 && !on[k]) ? 'Piensa en el 1: ¿cuántos divisores tiene?' : 'Falta tachar uno: recorre las tablas del 5 y del 7.';
    },
    bien: p => p.ok, texto: p => p.nums.filter(n => !primo(n)).join(', '), pie: 'Toca los que todavía hay que tachar para que queden solo primos.',
  });

  // Dos cintas que se cortan en trozos iguales, los más largos posibles.
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  XG.figura('mc-cintas', {
    ini: () => ({ s: 1 }), manijas: p => [{ k: 's', min: 1, max: p.max, paso: 1, et: 'largo de cada trozo (cm)' }],
    ok: (v, p) => v.s === mcd(p.a, p.b), sol: p => ({ s: mcd(p.a, p.b) }), texto: p => `trozos de ${mcd(p.a, p.b)} cm`, alto: () => 208, ms: 1100, pie: 'Mueve el largo del trozo.',
    dib(v, K, p, f) {
      const s = R(v.s), u = 300 / Math.max(p.a, p.b);
      return [p.a, p.b].map((n, i) => {
        const y = 36 + i * 68, q = Math.floor(n / s), r = n % s;
        let h = K.t(20, y - 10, `cinta de ${n} cm`, 's tm', 'start');
        const hasta = f > 0 ? Math.ceil(f * q) : q;
        for (let j = 0; j < q; j++) h += K.r(20 + j * s * u + 0.8, y, s * u - 1.6, 26, j < hasta ? (i ? 'fg' : 'fa') : 'fc', 3);
        if (r) h += K.r(20 + q * s * u + 0.8, y, r * u - 1.6, 26, 'ff', 3);
        return h + K.f(2 * f - 1, K.t(320, y - 10, r ? `resto: ${r} cm` : `trozos: ${q}`, `s ${r ? 'tf' : 'to'}`, 'end'));
      }).join('');
    },
    aviso: (v, p) => (p.a % v.s ? `En la cinta de ${p.a} cm queda un resto de ${p.a % v.s} cm.` : p.b % v.s ? `En la cinta de ${p.b} cm queda un resto de ${p.b % v.s} cm.` : 'Las dos quedan exactas, pero se pueden cortar trozos más largos.'),
    bien: (v, p) => `${v.s} cm: salen ${p.a / v.s} y ${p.b / v.s} trozos, sin sobrar nada.`,
  });

  // Armar un número solo con factores primos, en cualquier orden.
  const producto = l => l.reduce((a, x) => a * +x, 1);
  const PX = (p, i) => 170 + (i - (p.metas.length - 1) / 2) * 70;
  XG.rotula('mc-primas', {
    slots: p => p.metas.map((_, i) => ({ x: PX(p, i), y: 92, w: 50, h: 40 })), fichas: p => p.fichas, metas: p => p.metas, texto: p => `$${p.n} = ${p.metas.join(' \\cdot ')}$`, alto: () => 124,
    fondo: (K, p) => K.t(170, 36, `${p.n} =`, 'B ta') + p.metas.slice(1).map((_, i) => K.t(PX(p, i) + 35, 99, '·', 'b')).join(''),
    juzga(q, p) {
      const v = q.map(l => l[0]);
      if (v.every(x => x != null && primo(+x)) && producto(v) === p.n) return v.map(() => true);
      const resto = [...p.metas];
      return v.map(x => { const i = resto.indexOf(x); if (i < 0) return false; resto.splice(i, 1); return true; });
    },
    aviso: (q, p) => { const v = q.map(l => l[0]), mala = v.find(x => !primo(+x)); return mala ? `El ${mala} no es primo: se puede partir en factores más pequeños.` : `Esas fichas multiplican ${producto(v)}, no ${p.n}.`; },
    bien: p => p.ok,
  });
})();
