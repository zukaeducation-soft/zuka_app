// Lecciones muy detalladas del mundo «icf-cn-ecosistemas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Ecosistemas y Energía», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada tipo de cuenta y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
// Modelos de simulación nuevos (datos, como los de explora-simula-2.js): `ecosistemas-red`, `ecosistemas-bio`,
// `ecosistemas-carbono` y `ecosistemas-presa`. Los pasos `simula` entran con xpSuma, después de cada xpDetalla.
{
  const n = x => Math.round(x * 100) / 100;
  const fila = (...et) => et.map((e, i) => ({ x: Math.round(340 * (i + 0.5) / et.length), y: 46, w: Math.min(150, Math.floor(340 / et.length) - 6), et: e }));
  const P = (d, c) => `<path class="${c}" vector-effect="non-scaling-stroke" d="${d}"/>`;
  // Óvalo como trozo de trazado (los seres se dibujan solo con trazados, en su propio sistema, y se llevan a su sitio con `en`).
  const O = (x, y, rx, ry = rx) => `M${n(x - rx)} ${n(y)}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
  const en = (x, y, s, h, g = 1) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s * g)} ${n(s)})">${h}</g>`;
  const paso = (K, v, k, h) => K.f((v.k || 0) - k + 1, h);
  const pie = (K, v, y) => (v.t ? K.t(170, y, v.t, 's ta') : '');
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');

  // ------------------------------------------------------------------------------------------------- seres y cosas
  // Cada uno mira a la derecha y cabe en una caja de unos 44 × 34 alrededor de (0, 0).
  const B = {
    pasto: () => P('M-13 12Q-15 -2 -19 -9M-7 12Q-7 -6 -10 -14M0 12Q1 -9 0 -17M7 12Q9 -5 13 -12M13 12Q16 0 20 -5', 'xl lo gr') + P('M-18 12L20 12', 'xl lo'),
    mata: () => P('M0 14Q-1 2 0 -12', 'xl lo gr') + P('M0 4Q-12 2 -15 -7Q-4 -8 0 4Z', 'xf fo') + P('M0 -1Q12 -3 15 -12Q4 -13 0 -1Z', 'xf fo') + P('M0 -10Q-7 -14 -6 -21Q2 -18 0 -10Z', 'xf fo'),
    alga: () => P('M-8 13Q-14 4 -8 -3T-9 -16M0 13Q6 4 0 -4T1 -18M8 13Q3 6 9 0T8 -12', 'xl lo gr'),
    arbol: () => P('M-3 16L-2 0L2 0L3 16Z', 'xf fg') + P('M-10 3C-20 3 -21 -9 -13 -12C-13 -25 13 -25 13 -12C21 -9 20 3 10 3Z', 'xf fo'),
    grillo: () => P('M-6 2L-13 -8L-17 6M2 4L5 10M8 3L12 9', 'xl lg') + P(O(0, 1, 11, 5), 'xf fg') + P(O(12, -1, 4), 'xf fg') + P('M14 -4Q18 -12 22 -11M13 -5Q14 -13 18 -15', 'xl lg') + P(O(13.5, -2, 1), 'xf fk'),
    rana: () => P('M-10 6Q-18 4 -17 12L-9 11M10 6Q18 4 17 12L9 11', 'xl lo') + P(O(0, 3, 13, 8), 'xf fo') + P(O(-6, -5, 4) + O(6, -5, 4), 'xf fo') + P(O(-6, -5, 1.6) + O(6, -5, 1.6), 'xf fk') + P('M-5 5Q0 8 5 5', 'xl lo'),
    pez: (c = 'fa') => P('M17 0Q5 -11 -9 -2L-18 -9L-18 9L-9 2Q5 11 17 0Z', `xf ${c}`) + P('M3 -6L-4 -13L-7 -5Z', `xf ${c}`) + P(O(10, -2, 1.5), 'xf fk') + P('M5 -5Q2 0 5 5', 'xl lm'),
    garza: () => P('M-2 6L-4 20M3 6L5 20', 'xl lm') + P('M6 -2Q16 -12 9 -24', 'xl lm gr') + P(O(-1, 1, 11, 6), 'xf fz') + P('M-12 1L-20 6L-10 5Z', 'xf fz') + P(O(9, -25, 3.2), 'xf fz') + P('M11 -27L24 -23L11 -23Z', 'xf fg') + P(O(10, -26, 0.9), 'xf fk'),
    ave: (c = 'fz') => P('M-24 -5Q-11 -14 -2 -3Q9 -14 24 -5Q11 -1 3 5L0 13L-3 5Q-11 -1 -24 -5Z', `xf ${c}`) + P(O(0, -7, 4.2), `xf ${c}`) + P('M3 -8L9 -6L3 -5Z', 'xf fg'),
    culebra: () => P('M-20 8Q-14 -6 -7 4T7 4T17 -4', 'xl lf gr') + P(O(18, -5, 3), 'xf ff') + P('M21 -5L25 -7M21 -5L25 -3', 'xl lf'),
    raton: () => P('M-11 4Q-21 5 -23 -5', 'xl lm') + P(O(0, 2, 11, 7), 'xf fz') + P(O(11, 3, 5.5, 4.5), 'xf fz') + P(O(9, -4, 3.6), 'xf fz') + P(O(13, 2, 1), 'xf fk') + P('M-5 9L-5 12M5 9L5 12', 'xl lm'),
    cuy: () => P('M-7 7L-7 11M7 7L7 11', 'xl lg') + P(O(0, 1, 13, 8), 'xf fg') + P(O(11, -1, 6, 5.5), 'xf fg') + P(O(8, -6, 2.6, 2), 'xf fg') + P(O(14, -2, 1), 'xf fk'),
    chiguiro: () => P('M-9 7L-9 14M-3 8L-3 14M6 8L6 14M11 6L11 14', 'xl lg gr') + P(O(0, 0, 15, 9), 'xf fg') + P('M9 -8Q22 -12 23 -2Q22 4 12 3Z', 'xf fg') + P(O(12, -10, 2.2), 'xf fg') + P(O(17, -5, 1.1), 'xf fk'),
    hipo: () => P('M-10 7L-10 13M-3 8L-3 13M6 8L6 13M12 6L12 13', 'xl lm gr') + P(O(0, 0, 17, 10), 'xf fz') + P('M10 -9Q26 -11 27 -1Q26 7 13 5Z', 'xf fz') + P(O(11, -11, 2), 'xf fz') + P(O(16, -6, 1.1) + O(24, -4, 0.8), 'xf fk'),
    vaca: () => P('M-10 7L-10 16M-4 8L-4 16M6 8L6 16M11 7L11 16', 'xl lm gr') + P(O(0, 0, 15, 9), 'xf fc') + P('M11 -7L22 -9L24 -1L15 2Z', 'xf fc') + P(O(-4, -2, 4, 3) + O(5, 3, 3, 2), 'xf fz') + P('M14 -9L13 -13M19 -10L21 -14', 'xl lm') + P(O(20, -5, 1), 'xf fk'),
    hongo: () => P('M-4 13L-3 1L3 1L4 13Z', 'xf fc') + P('M-15 1Q0 -21 15 1Z', 'xf ff') + P(O(-5, -6, 1.6) + O(4, -9, 1.6) + O(6, -3, 1.4), 'xf fc'),
    bacteria: () => P('M-7 -3h14a3 3 0 0 1 0 6h-14a3 3 0 0 1 0 -6Z', 'xf fv') + P('M7 0q5 -4 9 0', 'xl lm'),
    hormiga: () => P('M-4 1L-8 7M0 1L0 8M4 1L8 7M6 -2L10 -7', 'xl lm') + P(O(-5, 0, 3) + O(0, 0, 2.4) + O(5, -1, 3), 'xf fk'),
    garrapata: () => P('M-5 -2L-11 -6M-6 1L-12 2M-5 3L-10 8M5 -2L11 -6M6 1L12 2M5 3L10 8', 'xl lf') + P(O(0, 1, 6, 5), 'xf ff') + P(O(0, -5, 2), 'xf ff'),
    abeja: () => P(O(-2, -7, 6, 3.4) + O(5, -7, 5, 3), 'xf fc') + P(O(0, 0, 9, 5.5), 'xf fg') + P('M-3 -5L-3 5M2 -5.4L2 5.4', 'xl lm') + P(O(7, -1, 1), 'xf fk'),
    flor: () => P('M0 4L0 18', 'xl lo gr') + P(O(0, -9, 4.5) + O(-7, -3, 4.5) + O(7, -3, 4.5) + O(-4, 5, 4.5) + O(4, 5, 4.5), 'xf ff') + P(O(0, -1, 3.6), 'xf fG'),
    sol: () => P(O(0, 0, 9), 'xf fG') + P('M0 -13L0 -18M0 13L0 18M-13 0L-18 0M13 0L18 0M-9 -9L-13 -13M9 -9L13 -13M-9 9L-13 13M9 9L13 13', 'xl lg'),
    nube: () => P('M-14 9C-22 9 -22 -2 -13 -3C-12 -14 6 -15 9 -5C19 -7 22 9 13 9Z', 'xf fc'),
    gota: () => P('M0 -12Q9 2 6 7A7 7 0 0 1 -6 7Q-9 2 0 -12Z', 'xf fa'),
    piedra: () => P('M-14 8Q-16 -4 -5 -8Q8 -11 14 0Q17 8 8 9Z', 'xf fz'),
    termo: () => P('M-3 -14a3 3 0 0 1 6 0L3 4a6 6 0 1 1 -6 0Z', 'xf fc') + P(O(0, 9, 3.6), 'xf fF') + P('M0 6L0 -6', 'xl lf gr'),
    hoja: () => P('M-22 0C-10 -17 12 -17 24 0C12 17 -10 17 -22 0Z', 'xf fo') + P('M-20 0L22 0M-6 0L2 -9M-6 0L2 9M6 0L13 -7M6 0L13 7', 'xl lo'),
    fuego: () => P('M0 -16Q10 -4 7 4A8 8 0 0 1 -8 4Q-10 -2 -4 -8Q-3 -2 0 -3Q2 -8 0 -16Z', 'xf fF'),
    persona: () => P(O(0, -12, 5), 'xf fa') + P('M-7 14L-6 -4Q0 -8 6 -4L7 14Z', 'xf fa'),
  };
  const ser = (K, x, y, tipo, nombre, s = 1, arg) => en(x, y, s, B[tipo](arg)) + (nombre ? K.t(x, y + 16 * s + 12, nombre, 's') : '');

  // ------------------------------------------------------------------------------------------------- modelos de simulación
  // Red trófica de un potrero. El mando quita una especie (0: ninguna) y cada una muestra el efecto directo: sube quien era su
  // comida, baja quien se la comía. [figura, nombre, x, y, lo que come, dónde va el rótulo]
  const RED = [
    ['pasto', 'pasto', 170, 156, [], [170, 184, 'middle']],
    ['grillo', 'grillo', 100, 112, [0], [74, 116, 'end']],
    ['raton', 'ratón', 246, 112, [0, 1], [270, 116, 'start']],
    ['rana', 'rana', 88, 60, [1], [62, 64, 'end']],
    ['culebra', 'culebra', 176, 66, [3, 2], [176, 42, 'middle']],
    ['ave', 'gavilán', 268, 24, [2, 4], [238, 18, 'end']],
  ];
  SIM.modelos['ecosistemas-red'] = {
    alto: 192, v: { q: 0 },
    mandos: { q: { min: 0, max: 5, paso: 1, et: 'Especie que desaparece (0: ninguna)' } },
    calc(v) {
      const e = RED.map((s, i) => (!v.q || i === v.q ? 0 : s[4].includes(v.q) ? -1 : RED[v.q][4].includes(i) ? 1 : 0));
      const lista = d => RED.filter((_, i) => e[i] === d).map(s => s[1]).join(' y ');
      return { e, sube: lista(1), baja: lista(-1), sin: v.q ? RED[v.q][1] : '' };
    },
    dib(v, K, c) {
      let h = '';
      RED.forEach(([, , x, y, come], i) => come.forEach(j => {
        const [, , x0, y0] = RED[j], d = Math.hypot(x - x0, y - y0), ux = (x - x0) / d, uy = (y - y0) / d, fuera = v.q && (i === v.q || j === v.q);
        h += K.ar(x0 + ux * 24, y0 + uy * 20, x - ux * 26, y - uy * 22, fuera ? 'ls d' : 'lm');
      }));
      RED.forEach(([fig, nom, x, y, , [tx, ty, a]], i) => {
        const fuera = v.q && i === v.q, e = c.e[i];
        h += fuera ? K.f(0.28, en(x, y, 0.85, B[fig]())) + K.l(x - 14, y - 12, x + 14, y + 12, 'lf') + K.l(x + 14, y - 12, x - 14, y + 12, 'lf') : en(x, y, 0.85, B[fig]());
        h += K.t(tx, ty, `${i ? `${i}·` : ''}${nom}${e > 0 ? ' ▲' : e < 0 ? ' ▼' : ''}`, `s${fuera ? ' tm' : e > 0 ? ' to' : e < 0 ? ' tf' : ''}`, a);
      });
      return h;
    },
    lee: () => '',
    dice: (v, c) => (!v.q ? 'Cada flecha va de la comida hacia quien se la come. Quita una especie con el mando.'
      : `Sin ${c.sin}: ${c.sube ? `más ${c.sube}` : 'nadie sube'}; ${c.baja ? `menos ${c.baja}` : 'nadie baja'}. Es el efecto directo.`),
  };

  // Bioacumulación: una sustancia que no se degrada ni se bota. En este modelo cada nivel concentra diez veces lo del anterior,
  // porque para hacer 1 kg de cuerpo se comen cerca de 10 kg del nivel de abajo: la energía se va, la sustancia se queda.
  const BIO = [['alga', 'algas'], ['pez', 'sardina'], ['pez', 'bagre'], ['ave', 'águila']];
  SIM.modelos['ecosistemas-bio'] = {
    alto: 172, v: { d: 2, n: 1 },
    mandos: { d: { min: 1, max: 5, paso: 1, et: 'Sustancia en las algas (mg en cada kg)' }, n: { min: 1, max: 4, paso: 1, et: 'Nivel que miras' } },
    calc: v => ({ conc: [0, 1, 2, 3].map(k => v.d * 10 ** k), mira: v.d * 10 ** (v.n - 1) }),
    dib(v, K, c) {
      let h = '';
      BIO.forEach(([fig, nom], k) => {
        const x = 50 + k * 80, aqui = k === v.n - 1, puntos = Math.min(36, Math.round([1, 3, 8, 20][k] * (0.6 + v.d * 0.2)));
        h += en(x, 24, k === 2 ? 1 : 0.8, B[fig](k === 2 ? 'fz' : k === 3 ? 'fg' : 'fa')) + K.t(x, 54, nom, `s${aqui ? '' : ' tm'}`) + K.r(x - 28, 62, 56, 56, aqui ? 'fa' : 'fc', 8);
        for (let j = 0; j < puntos; j++) { const q = (j * 7) % 36; h += K.c(x - 21 + (q % 6) * 8.4, 69 + Math.floor(q / 6) * 8.4, 2.4, 'fF'); }
        h += K.t(x, 136, `${mil(c.conc[k])} mg`, aqui ? 'ta' : 's tm');
        if (k) h += K.t(x - 40, 94, '×10', 's tf');
      });
      return h + K.t(170, 160, 'sustancia en cada kilo de cuerpo', 's tm');
    },
    lee: (v, c) => `$${v.d}${' \\times 10'.repeat(v.n - 1)} = ${mil(c.mira).replace(/ /g, '\\,')}\\ \\text{mg en cada kg}$`,
    dice: (v, c) => (v.n === 1 ? 'Las algas toman la sustancia del agua y no la botan. Sube de nivel y mira cada kilo.'
      : `Nivel ${v.n}: ${mil(c.mira)} mg en cada kilo. Comió muchos del nivel de abajo y guardó lo de todos.`),
  };

  // Ciclo del carbono: el mando lleva un átomo a uno de cuatro lugares y se encienden los caminos por los que puede salir de ahí.
  const CAR = { lugar: ['aire', 'pasto', 'cuy', 'suelo'], pos: [[206, 31], [40, 96], [300, 96], [214, 170]],
    via: [[0, 1, 140, 46, 84, 92, 'fotosíntesis', 72, 60, 'middle'], [1, 0, 96, 102, 150, 54, 'respiración', 96, 74, 'end'], [1, 2, 92, 118, 244, 118, 'lo comen', 214, 110, 'middle'],
      [1, 3, 76, 136, 118, 160, 'hojas caídas', 58, 164, 'middle'], [2, 0, 256, 94, 198, 50, 'respiración', 250, 66, 'start'], [2, 3, 262, 136, 226, 160, 'restos', 288, 164, 'middle'],
      [3, 0, 170, 148, 170, 54, 'descomponen y respiran', 178, 90, 'start']] };
  SIM.modelos['ecosistemas-carbono'] = {
    alto: 192, v: { l: 0 },
    mandos: { l: { min: 0, max: 3, paso: 1, et: 'Lugar donde está el átomo de carbono', rot: v => CAR.lugar[v.l] } },
    calc: v => ({ sale: CAR.via.filter(c => c[0] === v.l).map(c => CAR.lugar[c[1]]), entra: CAR.via.filter(c => c[1] === v.l).map(c => CAR.lugar[c[0]]) }),
    dib(v, K) {
      let h = K.r(118, 14, 104, 34, 'fc', 14) + K.t(162, 36, 'aire: CO₂', 's') + K.r(112, 152, 116, 34, 'fz', 8) + K.t(152, 174, 'suelo', 's') + en(184, 164, 0.6, B.hongo());
      h += en(64, 116, 1, B.pasto()) + K.t(64, 146, 'pasto', 's') + en(276, 116, 1, B.cuy()) + K.t(276, 146, 'cuy', 's');
      for (const [de, , x1, y1, x2, y2, nom, tx, ty, a] of CAR.via) h += de === v.l ? K.ar(x1, y1, x2, y2, 'la gr') + K.t(tx, ty, nom, 's ta', a) : K.ar(x1, y1, x2, y2, 'ls d');
      const [x, y] = CAR.pos[v.l];
      return h + K.c(x, y, 9, 'fA') + K.t(x, y + 4, 'C', 's tc');
    },
    lee: () => '',
    dice: v => ['En el aire, el carbono va dentro del CO₂. Solo la fotosíntesis lo saca de ahí.', 'En el pasto ya es azúcar. Puede volver al aire, ser comido o caer al suelo.',
      'En el cuy es parte de su cuerpo. Sale al respirar o queda en restos y excremento.', 'En el suelo, hongos y bacterias lo usan y, al respirar, lo devuelven al aire.'][v.l],
  };

  // Presa y depredador: ratones que crecen hasta el tope del lugar (100) y gavilanes que crían según cuánto comen.
  const presa = d => {
    let N = 40, G = d;
    const a = [], b = [];
    for (let t = 0; t <= 12; t++) {
      a.push(Math.round(N)); b.push(Math.round(G));
      const n1 = N + 0.8 * N * (1 - N / 100) - 0.03 * N * G, g1 = G + 0.012 * N * G - 0.45 * G;
      N = Math.max(0, n1); G = Math.max(0, g1);
    }
    return [a, b];
  };
  SIM.modelos['ecosistemas-presa'] = {
    alto: 182, v: { d: 4, a: 0 },
    mandos: { d: { min: 0, max: 10, paso: 2, et: 'Gavilanes que llegan al principio' }, a: { min: 0, max: 12, paso: 1, et: 'Año que miras' } },
    calc(v) {
      const [N, G] = presa(v.d);
      return { N, G, n: N[v.a], g: G[v.a], maxN: Math.max(...N), maxG: Math.max(...G) };
    },
    dib(v, K, c) {
      const X = t => 44 + t * 23, Y = q => 140 - q * 1.15;
      let h = K.l(44, 140, 324, 140, 'lm') + K.l(44, 140, 44, 18, 'lm') + K.l(44, Y(100), 324, Y(100), 'ls d') + K.t(320, Y(100) - 5, 'tope del lugar', 's tm', 'end');
      for (const q of [0, 50, 100]) h += K.t(38, Y(q) + 4, q, 's tm', 'end');
      for (const t of [0, 4, 8, 12]) h += K.t(X(t), 155, t, 's tm');
      h += K.l(X(v.a), 140, X(v.a), 24, 'lm d') + K.pl(c.N.map((q, t) => [X(t), Y(q)]), 'la gr') + K.pl(c.G.map((q, t) => [X(t), Y(q)]), 'lf gr');
      h += K.c(X(v.a), Y(c.n), 5, 'fA') + K.c(X(v.a), Y(c.g), 5, 'fF');
      return h + K.t(44, 176, `ratones: ${c.n}`, 's ta', 'start') + K.t(184, 176, `año ${v.a}`, 's tm') + K.t(324, 176, `gavilanes: ${c.g}`, 's tf', 'end');
    },
    lee: () => '',
    dice: (v, c) => (v.d === 0 ? 'Sin gavilanes, los ratones crecen hasta el tope que aguanta el lugar: 100.'
      : `Año ${v.a}: ${c.n} ratones y ${c.g} gavilanes. Lo máximo de ratones fue ${c.maxN}.`),
  };
  // En una explicación los números viajan de un valor a otro: cada modelo trabaja con el valor redondeado.
  for (const m of ['red', 'bio', 'carbono', 'presa']) {
    const M = SIM.modelos[`ecosistemas-${m}`], r = v => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typeof x === 'number' ? Math.round(x) : x]));
    for (const f of ['calc', 'dib', 'lee', 'dice']) { const g = M[f]; M[f] = (v, ...o) => g(r(v), ...o); }
  }
  const redMira = (texto, v, momentos, idea) => simMira('ecosistemas-red', texto, v, momentos, idea);

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Dos tableros «lo que se cree» y «lo que pasa»: el error dibujado como situación. k: 1 la creencia, 2 se tacha, 3 lo que pasa.
  const cree = (izq, der) => (v, K) => K.r(8, 26, 158, 124, 'fc', 12) + K.r(174, 26, 158, 124, 'fc', 12) + K.t(87, 18, 'lo que se cree', 's tf') + K.t(253, 18, 'lo que pasa', 's to')
    + paso(K, v, 1, izq(K)) + paso(K, v, 2, K.l(22, 40, 152, 136, 'lf') + K.l(152, 40, 22, 136, 'lf')) + paso(K, v, 3, der(K)) + pie(K, v, 172);
  // Crecer en porcentaje: dos barras, lo que subió y la división. v.a de dónde parte, v.b a dónde llega.
  const crece = (u, nomA, nomB) => (v, K) => {
    const e = 1.3, a = Math.round(v.a), b = Math.round(v.b), d = b - a, p = a ? Math.round(d / a * 1000) / 10 : 0;
    let h = K.l(30, 150, 310, 150, 'lm') + K.r(70, 150 - a * e, 60, a * e, 'fa', 5) + K.t(100, 144 - a * e, `${a} ${u}`, 's') + K.t(100, 166, nomA, 's tm');
    h += K.r(200, 150 - b * e, 60, b * e, 'fo', 5) + K.t(230, 144 - b * e, `${b} ${u}`, 's') + K.t(230, 166, nomB, 's tm');
    h += paso(K, v, 1, K.l(130, 150 - a * e, 268, 150 - a * e, 'lm d') + (d ? K.cota(272, 150 - b * e, 272, 150 - a * e, '', 'tf') : '') + K.t(304, 150 - (a + b) / 2 * e + 4, `${d > 0 ? '+' : ''}${d}`, 'tf'));
    h += paso(K, v, 2, K.t(170, 186, `${d} ÷ ${a} = ${n(d / a)}`, 's'));
    return h + paso(K, v, 3, K.t(170, 204, `creció ${p} %`, 'ta'));
  };

  // ================================================================================================ lección 1
  // Del individuo al ecosistema: v.z aleja la vista. v.mudo: no dice el nombre del nivel.
  const niveles = (v, K) => {
    const z = v.z || 0, k = Math.round(z), nom = ['individuo: una sola rana', 'población: las ranas de la charca', 'comunidad: todos los seres vivos', 'ecosistema: lo vivo + agua, luz y suelo'][k];
    let h = K.f(z - 2, P(O(170, 122, 138, 46), 'xf fa') + en(24, 46, 0.9, B.sol()) + en(308, 44, 0.9, B.nube()) + en(52, 160, 0.9, B.piedra()));
    h += K.f(z - 1, en(292, 104, 1.1, B.garza()) + en(44, 110, 1, B.mata()) + en(96, 150, 0.8, B.alga()) + en(236, 150, 0.9, B.pez()) + en(150, 156, 0.7, B.grillo()));
    h += K.f(z, en(108, 108, 0.75, B.rana()) + en(142, 86, 0.7, B.rana()) + en(214, 90, 0.7, B.rana()) + en(232, 118, 0.75, B.rana()));
    h += en(172, 112, z > 0.5 ? 0.8 : 1.4, B.rana());
    return h + (v.mudo ? '' : K.t(170, 16, nom, k === 3 ? 's ta' : 'ta'));
  };
  // Lo vivo y lo no vivo de la misma charca.
  const vivoNo = (v, K) => K.t(85, 20, 'bióticos: lo vivo', 's to') + K.t(255, 20, 'abióticos: lo no vivo', 's ta')
    + paso(K, v, 1, K.r(10, 28, 150, 124, 'fc', 12) + ser(K, 50, 58, 'rana', 'rana', 0.8) + ser(K, 120, 58, 'mata', 'planta', 0.8) + ser(K, 50, 112, 'hongo', 'hongo', 0.8) + ser(K, 120, 112, 'bacteria', 'bacteria', 1))
    + paso(K, v, 2, K.r(180, 28, 150, 124, 'fc', 12) + ser(K, 220, 58, 'sol', 'luz', 0.7) + ser(K, 290, 58, 'gota', 'agua', 0.8) + ser(K, 220, 112, 'termo', 'temperatura', 0.8) + ser(K, 290, 112, 'piedra', 'suelo', 0.8))
    + paso(K, v, 3, K.ar(182, 90, 158, 90, 'la gr') + K.ar(158, 100, 182, 100, 'lo gr')) + pie(K, v, 174);
  // Fotosíntesis y respiración, recordadas: la hoja guarda energía en azúcar; quien la usa suelta calor.
  const foto = (v, K) => en(34, 34, 1, B.sol()) + en(110, 100, 1.5, B.hoja()) + K.t(110, 144, 'hoja', 's')
    + paso(K, v, 1, K.ar(50, 48, 82, 80, 'lg gr') + K.t(84, 52, 'luz', 's tg') + K.ar(150, 40, 126, 76, 'lm') + K.t(160, 34, 'CO₂', 's') + K.ar(110, 178, 110, 152, 'la') + K.t(140, 176, 'agua', 's ta'))
    + paso(K, v, 2, K.ar(148, 100, 196, 100, 'lo gr') + K.t(172, 92, 'azúcar', 's to') + K.t(110, 16, 'fotosíntesis', 's to'))
    + paso(K, v, 3, en(238, 102, 1.3, B.grillo()) + K.t(250, 16, 'respiración', 's tf') + K.t(244, 132, 'usa el azúcar', 's'))
    + paso(K, v, 4, P('M262 84q6 -8 0 -16q-6 -8 0 -16M284 86q6 -8 0 -16q-6 -8 0 -16', 'xl lf') + K.t(300, 44, 'calor', 's tf')) + pie(K, v, 198);
  // Una cadena de río, armada eslabón por eslabón.
  const RIO = [['alga', 'algas', 'productor', 'fa'], ['pez', 'bocachico', 'primario', 'fa'], ['pez', 'bagre', 'secundario', 'fz'], ['ave', 'águila', 'terciario', 'fg']];
  const cadenaRio = (v, K) => RIO.map(([fig, nom, niv, c], i) => {
    const x = 46 + i * 83;
    return paso(K, v, i + 1, en(x, 60, i === 2 ? 1.05 : 0.85, B[fig](c)) + K.t(x, 96, nom, 's') + K.r(x - 36, 108, 72, 24, i ? 'fc' : 'fo', 8) + K.t(x, 124, niv, 's') + (i ? K.ar(x - 60, 60, x - 30, 60, 'lm') : ''));
  }).join('') + paso(K, v, 5, en(170, 160, 0.8, B.hongo()) + K.t(246, 166, 'descomponedores', 's tm') + K.l(46, 136, 46, 150, 'ls d') + K.l(295, 136, 295, 150, 'ls d') + K.l(46, 150, 150, 158, 'ls d') + K.l(295, 150, 290, 158, 'ls d')) + pie(K, v, 192);
  // A dónde van 100 kJ que come un grillo. v.c: lo que queda en su cuerpo; v.x muestra las tres partes.
  const reparto = (v, K) => {
    const c = Math.round(v.c ?? 10), tot = 60 + 30 + c, e = 2.4;
    let h = en(44, 34, 1.2, B.grillo()) + K.t(44, 64, 'come 100 kJ', 's') + K.r(50, 84, 240, 22, 'fn', 6) + K.t(170, 78, 'los 100 kJ de pasto que comió', 's tm');
    h += paso(K, v, 1, K.r(50, 84, 60 * e, 22, 'ff', 6) + K.t(50 + 30 * e, 100, '60', 's') + K.t(50 + 30 * e, 124, 'calor al respirar', 's tf'));
    h += paso(K, v, 2, K.r(50 + 60 * e, 84, 30 * e, 22, 'fz', 6) + K.t(50 + 75 * e, 100, '30', 's') + K.t(50 + 75 * e, 140, 'excremento', 's tm') + K.l(50 + 75 * e, 108, 50 + 75 * e, 128, 'ls'));
    h += paso(K, v, 3, K.r(50 + 90 * e, 84, Math.min(c, 60) * e, 22, 'fo', 6) + K.t(Math.min(318, 50 + 90 * e + c * e / 2 + 4), 124, `${c}`, 's to') + K.t(276, 162, 'queda en su cuerpo', 's to') + K.l(50 + 90 * e + 8, 128, 268, 150, 'ls'));
    if (v.suma) h += K.t(170, 180, `60 + 30 + ${c} = ${tot} kJ`, tot === 100 ? 'to' : 'tf');
    return h + pie(K, v, 186);
  };
  // La energía pasa y sale; la materia da la vuelta.
  const fluye = (v, K) => {
    const xs = [70, 150, 230];
    let h = en(26, 40, 0.9, B.sol()) + ser(K, 70, 74, 'pasto', '', 0.9) + ser(K, 150, 74, 'grillo', '', 0.9) + ser(K, 230, 74, 'rana', '', 0.9) + en(150, 150, 0.9, B.hongo()) + K.t(150, 178, 'descomponedores', 's tm');
    h += paso(K, v, 1, K.ar(40, 50, 54, 62, 'lg gr') + K.ar(94, 74, 126, 74, 'lg gr') + K.ar(174, 74, 206, 74, 'lg gr') + K.t(40, 20, 'energía', 's tg'));
    h += paso(K, v, 2, xs.map(x => P(`M${x} 52q5 -6 0 -12q-5 -6 0 -12`, 'xl lf') + K.ar(x, 30, x, 24, 'lf')).join('') + K.t(296, 30, 'sale: calor', 's tf'));
    h += paso(K, v, 3, K.ar(70, 92, 126, 142, 'la') + K.ar(230, 92, 174, 142, 'la') + K.ar(150, 92, 150, 130, 'la') + K.t(296, 120, 'materia', 's ta'));
    h += paso(K, v, 4, P('M128 156Q40 160 58 96', 'xl la gr') + K.ar(57, 100, 58, 94, 'la gr') + K.t(52, 168, 'vuelve', 's ta'));
    return h + pie(K, v, 196);
  };
  // Errores de la lección 1, como situación.
  const barraDe = (K, x, alto, tono, nom, val) => K.r(x - 16, 132 - alto, 32, alto, tono, 4) + K.t(x, 146, nom, 's tm') + K.t(x, 126 - alto, val, 's');
  const errToda = cree(K => barraDe(K, 52, 70, 'fo', 'pasto', '1 000') + barraDe(K, 122, 70, 'fg', 'águila', '1 000'),
    K => barraDe(K, 204, 70, 'fo', 'pasto', '1 000') + barraDe(K, 246, 7, 'fa', '1.º', '100') + barraDe(K, 280, 2, 'fz', '2.º', '10') + barraDe(K, 314, 1, 'fg', '3.º', '1'));
  const errFlecha = cree(K => en(46, 88, 1, B.grillo()) + en(126, 84, 0.9, B.rana()) + K.ar(104, 88, 72, 88, 'lf gr') + K.t(87, 132, 'hacia el comido', 's tf'),
    K => en(212, 88, 1, B.grillo()) + en(292, 84, 0.9, B.rana()) + K.ar(238, 88, 270, 88, 'lo gr') + K.t(253, 132, 'hacia quien come', 's to'));

  xpDetalla('icf-cn-ecosistemas-1', {
    antes: [
      ['Desde cero: del individuo al ecosistema',
        xpMira('dibujo', 'Antes de hablar de quién se come a quién, hay que saber **cómo se agrupan** los seres vivos. Piensa en una charca cerca de tu casa.', { dib: niveles, v: { z: 0 }, alto: 190 }, [
          ['En «Dentro de la Célula» viste lo más pequeño de un ser vivo. Ahora miramos hacia afuera.'],
          ['Un solo ser vivo es un individuo: esta rana, aquel árbol, tú.'],
          ['Todas las ranas de la misma clase que viven en la charca forman una población.', { z: 1 }],
          ['Las ranas, las garzas, los peces y las matas del lugar forman juntos la comunidad.', { z: 2 }],
          ['Si a la comunidad le sumas el agua, la luz y el suelo, tienes el ecosistema.', { z: 3 }],
          ['Cada palabra encierra a la anterior, como cajas una dentro de otra.'],
        ], 'Individuo: uno. Población: los de su clase en el lugar. Comunidad: todas las poblaciones. Ecosistema: comunidad más lo no vivo.'),
        xpHaz('dibujo', 'Aleja la **vista** hasta ver la **comunidad**: todos los seres vivos de la charca, sin contar todavía el agua ni la luz.', { dib: niveles, v: { z: 0, mudo: 1 }, alto: 240,
          manijas: [{ k: 'z', min: 0, max: 3, paso: 1, et: 'qué tan lejos miras' }], metas: { z: 2 }, pista: 'Deben verse seres vivos de varias clases, pero todavía no el sol ni el agua.' },
        'La comunidad son todas las poblaciones juntas: ranas, garza, peces, insectos y plantas.')],
      ['Lo vivo y lo no vivo',
        xpMira('dibujo', 'En un ecosistema hay dos clases de cosas. Los libros las llaman **factores bióticos** y **factores abióticos**: suena difícil y no lo es.', { dib: vivoNo, alto: 186 }, [
          ['«Bio» quiere decir vida. Lo biótico es todo lo que está vivo.', { k: 1 }],
          ['Ranas, plantas, hongos y bacterias: todos son factores bióticos.', { t: 'biótico = con vida' }],
          ['La «a» de adelante niega: abiótico es lo que no tiene vida.', { k: 2 }],
          ['La luz, el agua, la temperatura y el suelo son factores abióticos.', { t: 'abiótico = sin vida' }],
          ['Los dos se afectan: sin luz la planta no crece, y la planta le da sombra al suelo.', { k: 3, t: 'cada lado cambia al otro' }],
        ], 'Bióticos: los seres vivos. Abióticos: luz, agua, temperatura, suelo y aire. El ecosistema son los dos juntos.'),
        xpHaz('hoja', 'En un potrero hay todo esto. Pon al margen si es un factor **biótico** o **abiótico**.', { modo: 'margen', rotulos: ['biótico', 'abiótico'], meta: [1, 0, 1, 0],
          paras: [['La lluvia de la tarde'], ['Las lombrices del suelo'], ['El calor del mediodía'], ['El moho de un tronco']], pista: 'Pregunta de cada uno si nace, crece y muere.' },
        'Lombrices y moho están vivos: bióticos. La lluvia y el calor no: abióticos.')],
      ['De dónde sale la comida: recuerda la hoja',
        xpMira('dibujo', 'Todo ser vivo necesita **energía**. En «Dentro de la Célula» viste los dos procesos que la mueven; aquí los recordamos con un dibujo.', { dib: foto, alto: 204 }, [
          ['La hoja toma luz, agua y un gas del aire, el dióxido de carbono o CO₂.', { k: 1 }],
          ['Con eso fabrica azúcar: es la fotosíntesis. La energía de la luz queda guardada en el azúcar.', { k: 2 }],
          ['Quien come la hoja usa ese azúcar para moverse y crecer: es la respiración de sus células.', { k: 3 }],
          ['Al usar el azúcar, buena parte de la energía se escapa como calor.', { k: 4 }],
          ['Guarda esa idea: la energía entra como luz y termina saliendo como calor.', { t: 'entra luz, sale calor' }],
        ], 'La fotosíntesis guarda energía de la luz en azúcar; la respiración la saca para vivir y una parte sale como calor.'),
        xpHaz('fichas', 'Completa lo que hace cada proceso con la **energía**.', { slots: fila('la fotosíntesis la guarda en', 'al respirar, parte sale como'), fichas: ['azúcar', 'calor', 'luz', 'agua'], meta: ['azúcar', 'calor'], alto: 96,
          pista: 'Uno fabrica el alimento; el otro lo gasta y calienta el cuerpo.' },
        'Se guarda en azúcar y, al usarla, una parte sale como calor.')],
    ],
    luego: {
      'La cadena': [
        ['Paso a paso: armar una cadena y nombrar sus niveles',
          xpMira('dibujo', 'Vamos despacio con una cadena del río Magdalena. A cada escalón se le llama **nivel trófico**: «trófico» quiere decir «de la comida».', { dib: cadenaRio, alto: 198 }, [
            ['Primero busca quién fabrica su comida con luz: las algas. Es el productor.', { k: 1 }],
            ['El bocachico come algas. Quien come productores es consumidor primario.', { k: 2 }],
            ['El bagre come bocachicos. Quien come primarios es consumidor secundario.', { k: 3 }],
            ['El águila pescadora atrapa bagres: es consumidora terciaria.', { k: 4 }],
            ['Y cuando cualquiera muere, hongos y bacterias lo descomponen.', { k: 5 }],
            ['Truco: cuenta las flechas desde el productor. Una flecha, primario; dos, secundario.', { t: 'cuenta las flechas' }],
          ], 'Nivel trófico: el puesto en la cadena. Productor, y luego consumidor primario, secundario y terciario.'),
          xpHaz('fichas', 'Arma la cadena de un guayabo: cada uno se come al de su izquierda.', { slots: fila('productor', 'primario', 'secundario', 'terciario'), fichas: ['araña', 'guayaba', 'pájaro', 'mosca', 'hongo'],
            meta: ['guayaba', 'mosca', 'araña', 'pájaro'], alto: 96, pista: 'Empieza por quien no se come a nadie y sigue con quien se alimenta de la fruta.' },
          'Guayaba, mosca de la fruta, araña y pájaro. El hongo no va en la fila: descompone a todos.')],
      ],
      'La décima parte': [
        ['A dónde se va el resto de la energía',
          xpMira('dibujo', 'Si un grillo se come 100 kJ de pasto, ¿por qué a la rana que se lo come solo le tocan 10? Sigamos esos **100 kJ**. El kJ mide energía.', { dib: reparto, v: { c: 10 }, alto: 192 }, [
            ['El grillo salta, crece y mantiene su cuerpo andando: eso gasta energía.', { k: 0.5 }],
            ['Cerca de 60 de cada 100 se van como calor cuando sus células respiran.', { k: 1 }],
            ['Otros 30 ni siquiera los digiere: salen en el excremento.', { k: 2 }],
            ['Solo unos 10 quedan guardados en su cuerpo, como carne nueva.', { k: 3 }],
            ['La rana solo puede comerse lo que quedó en el cuerpo del grillo.', { t: 'a la rana le tocan esos 10' }],
            ['Además hay partes que nadie se come, como raíces, cáscaras y huesos.', { t: 'y hay partes que nadie come' }],
          ], 'De lo que come un animal, la mayor parte sale como calor o no se digiere; cerca del 10 % queda en su cuerpo.'),
          xpHaz('dibujo', 'Otro grillo comió 100 kJ. Gastó 60 en calor y botó 30. Ajusta lo que **queda en su cuerpo** para que la cuenta cierre.', { dib: reparto, v: { c: 40, k: 3, suma: 1 }, alto: 240,
            manijas: [{ k: 'c', min: 0, max: 60, paso: 5, et: 'queda en su cuerpo (kJ)' }], metas: { c: 10 }, pista: 'Las tres partes juntas tienen que dar exactamente lo que comió.' },
          '$100 - 60 - 30 = 10$ kJ: eso es todo lo que puede pasar al que se coma al grillo.')],
        ['La energía pasa, la materia vuelve',
          xpMira('dibujo', 'Hay dos cosas que viajan por la cadena y se portan distinto: la **energía** y la **materia**, que es de lo que están hechos los cuerpos.', { dib: fluye, alto: 202 }, [
            ['La energía entra con la luz del Sol y pasa de uno a otro con la comida.', { k: 1 }],
            ['En cada paso una parte sale como calor, y ese calor ya no regresa.', { k: 2 }],
            ['Por eso se dice que la energía fluye: va en una sola dirección.', { t: 'la energía fluye y se va' }],
            ['La materia de hojas, cuerpos y excrementos llega a los descomponedores.', { k: 3 }],
            ['Ellos la devuelven al suelo, y las plantas la toman otra vez.', { k: 4 }],
            ['Por eso se dice que la materia circula: los mismos átomos dan la vuelta.', { t: 'la materia circula y vuelve' }],
          ], 'La energía fluye en una dirección y sale como calor; la materia circula gracias a los descomponedores.'),
          xpHaz('hoja', 'Pon al margen si la frase habla de la **energía** o de la **materia**.', { modo: 'margen', rotulos: ['energía', 'materia'], meta: [0, 1, 0],
            paras: [['Sale como calor y no regresa'], ['Los hongos la devuelven al suelo'], ['Llega al potrero con la luz']], pista: 'Una de las dos da vueltas; la otra entra por un lado y sale por otro.' },
          'El calor y la luz son energía: pasa y se va. Lo que los hongos devuelven es materia.')],
      ],
      'Mover un eslabón': [
        ['De la cadena a la red',
          redMira('En la vida real casi nadie come una sola cosa. Varias cadenas cruzadas forman una **red trófica**. Mira esta de un potrero.', { q: 0 }, [
            ['Cada flecha sale de la comida y llega a quien se la come.'],
            ['El grillo solo come pasto: es consumidor primario.', ],
            ['El ratón come pasto y también grillos: ocupa dos niveles, primario y secundario.', ],
            ['Si desaparecen las ranas, a los grillos nadie los frena y aumentan.', { q: 3 }],
            ['Y la culebra pierde una comida, pero le quedan los ratones: baja menos.', ],
            ['Si falta el ratón, bajan dos cazadores a la vez: la culebra y el gavilán.', { q: 2 }],
          ], 'Red trófica: cadenas cruzadas. Un animal ocupa tantos niveles como clases de comida tenga.'),
          xpHaz('hoja', 'El ratón de la red come pasto y come grillos. Toca **los dos niveles** que ocupa.', { modo: 'toca', meta: [1, 2], paras: [['Productor'], ['Consumidor primario'], ['Consumidor secundario'], ['Descomponedor']],
            pista: 'Mira qué es cada una de sus comidas y súbele un escalón.' },
          'Al comer pasto es primario; al comer grillos, que ya son primarios, es secundario.')],
        ['Paso a paso: cuánto creció en porcentaje',
          xpMira('dibujo', 'Muchas gráficas de poblaciones preguntan dónde se creció **más en porcentaje**. No es lo mismo que crecer más en cantidad.', { dib: crece('', 'antes', 'después'), v: { a: 20, b: 30 }, alto: 212 }, [
            ['Un año había 20 venados y al siguiente 30. Primero resta: subió 10.', { k: 1 }],
            ['Ahora divide lo que subió entre lo que había al empezar.', { k: 2 }],
            ['Diez entre veinte da 0.5, que es lo mismo que 50 de cada 100.', { k: 3 }],
            ['Otro caso: de 60 a 75 suben 15, más venados que antes.', { a: 60, b: 75 }],
            ['Pero 15 entre 60 es apenas 25 %: creció más en cantidad y menos en porcentaje.', ],
          ], 'Porcentaje de crecimiento: lo que subió dividido entre lo que había al empezar.'),
          xpHaz('dibujo', 'Había 40 ranas. Sube la barra de **después** hasta que el crecimiento sea exactamente del 25 %.', { dib: crece('', 'antes', 'después'), v: { a: 40, b: 40, k: 3 }, alto: 262,
            manijas: [{ k: 'b', min: 40, max: 80, paso: 5, et: 'ranas después' }], metas: { b: 50 }, pista: 'Busca la cuarta parte de lo que había y súmasela.' },
          'La cuarta parte de 40 es 10: con 50 ranas, $10 \\div 40 = 0.25$.')],
      ],
      'Más difícil: comer en dos niveles': [
        ['Lo que no se degrada se acumula',
          simMira('ecosistemas-bio', 'Algunas sustancias, como el mercurio que deja la minería en los ríos, no se degradan ni salen del cuerpo. A eso se le llama **bioacumulación**.', { d: 2, n: 1 }, [
            ['Las algas toman un poco de la sustancia que hay en el agua.'],
            ['Una sardina come muchísimas algas en su vida y se queda con lo de todas.', { n: 2 }],
            ['El bagre come muchas sardinas: junta en su cuerpo lo que ellas juntaron.', { n: 3 }],
            ['Y el águila que come bagres termina con la mayor cantidad en cada kilo.', { n: 4 }],
            ['La energía se perdió en cada paso, pero la sustancia no: se fue concentrando.'],
            ['Por eso el daño aparece primero en lo más alto de la cadena.', { d: 3 }],
          ], 'Bioacumulación: lo que no se degrada ni se bota se concentra más en cada nivel; arriba hay más por kilo.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [
        ['Paso a paso: bajar por la pirámide',
          simMira('piramide', 'Si dibujas la energía de cada nivel como un piso, sale una **pirámide**. Hagamos una cuenta completa, despacio.', { E: 4000, n: 1 }, [
            ['Los productores de un potrero guardan 4 000 kJ. Es el piso de abajo.'],
            ['Al primer consumidor pasa la décima parte: divide entre 10 y quedan 400.', { n: 2 }],
            ['Otro paso, otra división entre 10: al secundario le llegan 40.', { n: 3 }],
            ['Y al terciario, apenas 4. Tres pasos, tres divisiones.', { n: 4 }],
            ['Antes de dividir, cuenta cuántos pasos hay entre los dos niveles de la pregunta.', { n: 3 }],
          ], 'Cuenta los pasos entre los dos niveles y divide entre 10 una vez por cada paso.'),
          xpHaz('fichas', 'Los productores guardan 7 000 kJ. Pon lo que llega a cada consumidor.', { slots: fila('primario', 'secundario', 'terciario'), fichas: ['7', '70', '700', '3 500', '6 990'], meta: ['700', '70', '7'], alto: 96,
            pista: 'En cada casilla cabe la décima parte de la casilla anterior.' },
          '$7\\,000 \\div 10 = 700$, luego 70 y luego 7.')],
        ['Errores comunes sobre cadenas y pirámides',
          xpMira('dibujo', 'Primer error, muy repetido: creer que al último de la cadena le llega **toda** la energía de las plantas.', { dib: errToda, alto: 180 }, [
            ['Se cree que lo que guardó el pasto llega completo hasta el águila.', { k: 1 }],
            ['No puede ser: cada animal del camino gastó casi todo en vivir.', { k: 2 }],
            ['De 1 000 pasan 100, luego 10 y al tercer consumidor le llega 1.', { k: 3 }],
            ['Por eso hay pocas águilas y muchísimo pasto: arriba casi no queda energía.', { t: 'arriba queda muy poca' }],
          ], 'Al último nivel le llega muy poca energía: por eso los grandes cazadores son escasos.'),
          xpMira('dibujo', 'Segundo error: dibujar la flecha **al revés**, apuntando al que es comido.', { dib: errFlecha, alto: 180 }, [
            ['Se cree que la flecha señala a la víctima, como una lanza.', { k: 1 }],
            ['Pero la flecha no dice quién ataca: dice hacia dónde va la energía.', { k: 2 }],
            ['La energía del grillo termina en la rana: la flecha va del grillo a la rana.', { k: 3 }],
            ['Léela siempre como «es comido por».', { t: 'grillo → rana: «es comido por»' }],
          ], 'La flecha va de la comida hacia quien come, porque muestra el camino de la energía.'),
          xpHaz('hoja', 'Toca la única frase **correcta**.', { modo: 'toca', meta: [2], paras: [['Los hongos son el último nivel: solo comen águilas'], ['El calor que pierde un animal vuelve a las plantas'], ['Un animal puede ocupar dos niveles a la vez'], ['Arriba hay menos animales porque son más débiles']],
            pista: 'Recuerda al ratón de la red y lo que comía.' },
          'Quien come de dos niveles ocupa dos niveles. Los hongos reciben de todos y el calor no vuelve.')],
      ],
    },
    practica: {
      'Paso a paso: armar una cadena y nombrar sus niveles': ['pista-tipo'],
      'La energía pasa, la materia vuelve': ['genero-o-cita'],
      'De la cadena a la red': ['ajusta-alcance'],
      'Paso a paso: cuánto creció en porcentaje': ['mayor-tramo'],
      'Más difícil: comer en dos niveles': ['descarta-prueba'],
      'Paso a paso: bajar por la pirámide': ['completa-solucion'],
      'Errores comunes sobre cadenas y pirámides': ['caza-error'],
    },
    cierre: 'La energía fluye y pierde cerca del 90 % en cada nivel; la materia circula, y lo que no se degrada se acumula hacia arriba.',
  });
  xpSuma('icf-cn-ecosistemas-1', {
    'De la cadena a la red': [
      simHaz('ecosistemas-red', 'Quita la **especie** que, al faltar, deja más grillos y menos comida para la culebra, sin que cambie el gavilán.',
        { hasta: c => c.e[1] === 1 && c.e[4] === -1 && c.e[5] === 0, sol: { q: 3 },
          predice: { q: 'Si se acaban las ranas, ¿qué les pasa primero a los grillos?', ops: ['Aumentan', 'Disminuyen', 'Siguen igual'], bien: 0, porque: 'Sin ranas nadie se come a los grillos: su número sube.' } },
        'Sin ranas suben los grillos y la culebra pierde una de sus comidas.'),
      simHaz('ecosistemas-red', 'Ahora quita la **especie** cuya falta deja con menos comida a la culebra y al gavilán al mismo tiempo.',
        { hasta: c => c.e[4] === -1 && c.e[5] === -1, sol: { q: 2 } },
        'El ratón alimenta a la culebra y al gavilán: sin él bajan los dos, y suben el pasto y los grillos.'),
    ],
    'Lo que no se degrada se acumula': [
      simHaz('ecosistemas-bio', 'Las algas tienen 2 mg en cada kilo. Sube de **nivel** hasta encontrar al primero que pasa de 100 mg en cada kilo.',
        { v: { d: 2, n: 1 }, mueve: ['n'], hasta: (c, v) => v.n === 3, sol: { n: 3 },
          predice: { q: '¿Quién tendrá más sustancia en cada kilo de su cuerpo?', ops: ['Las algas', 'La sardina', 'El águila'], bien: 2, porque: 'Cada nivel junta lo de todos los que se comió: arriba hay más.' } },
        'El bagre ya tiene 200 mg en cada kilo, cien veces lo de las algas.'),
      simHaz('ecosistemas-bio', 'Mira al águila. Baja la **sustancia de las algas** hasta que el águila no pase de 1 000 mg en cada kilo.',
        { v: { d: 4, n: 4 }, mueve: ['d'], hasta: c => c.mira <= 1000, sol: { d: 1 } },
        'Una diferencia pequeña abajo se multiplica por mil arriba: cuidar el agua protege a toda la cadena.'),
    ],
  });

  // ================================================================================================ lección 2
  // Los mismos átomos en una hoja, en una arepa y en tu cuerpo.
  const BOLAS = [[18, 62, 'C'], [45, 56, 'H'], [72, 64, 'O'], [30, 90, 'O'], [58, 94, 'C'], [76, 98, 'N']], TONO = { C: 'fz', H: 'fc', O: 'ff', N: 'fv' };
  const atomos = (v, K) => [['una hoja', 20], ['una arepa', 125], ['tu cuerpo', 230]].map(([nom, x], i) => paso(K, v, i + 1, K.r(x, 36, 90, 82, 'fn', 12) + K.t(x + 45, 28, nom, 's')
    + BOLAS.map(([bx, by, l]) => K.c(x + bx, by, 9, TONO[l]) + K.t(x + bx, by + 4, l, 's')).join(''))).join('')
    + paso(K, v, 4, K.ar(111, 77, 124, 77, 'la gr') + K.ar(216, 77, 229, 77, 'la gr')) + K.t(95, 142, 'C carbono · H hidrógeno', 's tm') + K.t(250, 142, 'O oxígeno · N nitrógeno', 's tm') + pie(K, v, 168);
  // El agua pasa por dentro de los seres vivos.
  const aguaViva = (v, K) => K.l(14, 150, 326, 150, 'lm') + P('M110 148L96 166M110 148L110 172M110 148L124 166', 'xl lg') + en(110, 98, 3.2, B.arbol())
    + paso(K, v, 1, en(60, 168, 0.6, B.gota()) + en(160, 168, 0.6, B.gota()) + K.ar(70, 168, 92, 166, 'la') + K.ar(150, 168, 128, 166, 'la') + K.t(60, 192, 'agua del suelo', 's ta'))
    + paso(K, v, 2, P('M92 24q6 -6 0 -12M110 22q6 -6 0 -12M128 24q6 -6 0 -12', 'xl la') + K.t(226, 26, 'transpiración: sale vapor', 's ta'))
    + paso(K, v, 3, en(256, 130, 1.2, B.vaca()) + K.ar(216, 168, 238, 152, 'la') + K.t(204, 184, 'bebe', 's ta') + P('M272 106q5 -6 0 -12q-5 -6 0 -12', 'xl la') + K.t(274, 70, 'aliento y sudor', 's ta'))
    + pie(K, v, 206);
  // Fotosíntesis y respiración, una frente a la otra.
  const frente = (v, K) => K.t(170, 20, 'fotosíntesis: toma CO₂', 's to') + en(170, 56, 1.1, B.hoja()) + K.t(170, 104, 'respiración: devuelve CO₂', 's tf') + en(170, 136, 1.3, B.cuy())
    + paso(K, v, 1, K.t(60, 52, 'CO₂ + agua', 's') + K.t(60, 68, '+ luz', 's tg') + K.ar(104, 56, 136, 56, 'lm'))
    + paso(K, v, 2, K.ar(204, 56, 236, 56, 'lm') + K.t(282, 52, 'azúcar', 's to') + K.t(282, 68, '+ oxígeno', 's'))
    + paso(K, v, 3, K.t(60, 132, 'azúcar', 's to') + K.t(60, 148, '+ oxígeno', 's') + K.ar(104, 136, 136, 136, 'lm'))
    + paso(K, v, 4, K.ar(204, 136, 236, 136, 'lm') + K.t(282, 132, 'CO₂ + agua', 's') + K.t(282, 148, '+ energía', 's tf')) + pie(K, v, 180);
  // Dónde queda guardado el carbono, y qué pasa al quemarlo.
  const guardado = (v, K) => K.r(118, 10, 104, 30, 'fc', 14) + K.t(170, 30, 'aire: CO₂', 's') + K.l(14, 112, 326, 112, 'lm')
    + paso(K, v, 1, en(64, 84, 1.7, B.arbol()) + K.t(64, 130, 'madera: décadas', 's'))
    + paso(K, v, 2, en(150, 106, 0.5, B.hoja()) + en(176, 108, 0.5, B.hoja()) + en(196, 106, 0.4, B.hoja()) + K.t(170, 130, 'suelo: años', 's'))
    + paso(K, v, 3, K.r(216, 138, 116, 30, 'fz', 6) + K.t(274, 158, 'carbón y petróleo', 's') + K.t(274, 184, 'millones de años', 's tm'))
    + paso(K, v, 4, en(280, 96, 1, B.fuego()) + K.ar(272, 74, 226, 40, 'lf gr') + K.t(302, 60, 'quemar', 's tf')) + pie(K, v, 204);
  // La raíz del fríjol y las bacterias que fijan el nitrógeno.
  const nodulos = (v, K) => en(90, 62, 1.8, B.mata()) + K.l(14, 100, 200, 100, 'lm') + P('M90 98Q88 120 76 140M90 104Q100 124 112 138M84 122Q70 126 62 134', 'xl lg gr')
    + K.c(80, 128, 5, 'fv') + K.c(104, 128, 5, 'fv') + K.c(66, 131, 4, 'fv') + K.t(90, 162, 'nódulos de la raíz', 's')
    + paso(K, v, 1, K.t(250, 20, 'aire: 78 % es nitrógeno', 's ta') + K.ar(196, 28, 132, 44, 'ls d') + K.t(178, 62, 'no lo puede usar', 's tf'))
    + paso(K, v, 2, K.l(109, 128, 222, 116, 'ls d') + K.c(264, 122, 42, 'fc') + en(252, 108, 1, B.bacteria()) + en(276, 126, 1, B.bacteria()) + en(250, 140, 1, B.bacteria()) + K.t(264, 180, 'bacterias fijadoras', 's'))
    + paso(K, v, 3, K.ar(264, 30, 264, 76, 'la gr') + K.t(300, 56, 'lo fijan', 's ta'))
    + paso(K, v, 4, K.ar(222, 112, 126, 98, 'lo gr') + K.t(176, 88, 'se lo dan a la mata', 's to')) + pie(K, v, 202);
  // Una prueba justa con tres materas. v.w: agua de la matera B; v.plan: todavía no han crecido.
  const prueba = (v, K) => {
    const k = v.k || 0, fin = k >= 3 && !v.plan, w = Math.round(v.w ?? 200);
    return [['A', 'sin abono', 1.2, 200, '12 cm'], ['B', 'con compost', 2, w, '20 cm'], ['C', 'abono químico', 2.2, 200, '22 cm']].map(([l, ab, s, agua, alt], i) => {
      const x = 70 + i * 100, e = fin ? s : 1.2;
      return paso(K, v, 1, en(x, 118 - 14 * e, e, B.mata()) + K.p([[x - 20, 118], [x + 20, 118], [x + 15, 140], [x - 15, 140]], 'fg') + K.t(x, 134, l, 's'))
        + paso(K, v, 2, K.t(x, 156, ab, 's tf')) + (fin ? K.t(x, 112 - 35 * e, alt, 's') : '') + paso(K, v, 4, K.t(x, 172, `${agua} mL de agua`, `s${agua === 200 ? ' ta' : ' tf'}`));
    }).join('') + paso(K, v, 5, K.r(34, 30, 72, 114, 'fn d', 10)) + pie(K, v, 16);
  };
  // La pila de compost: lo que falta no se destruyó, salió como gas. v.ini al empezar, v.q lo que queda, v.g el gas.
  const pila = (v, K) => {
    const ini = v.ini || 25, q = v.q || 16, g = Math.round(v.g ?? ini - q);
    let h = P('M20 130Q40 56 90 56Q140 56 160 130Z', 'xf fg') + K.t(90, 150, `al empezar: ${ini} kg`, 's');
    h += paso(K, v, 2, K.ar(166, 106, 194, 106, 'lm') + P('M200 130Q215 84 260 84Q305 84 320 130Z', 'xf fg') + K.t(260, 150, `quedan ${q} kg`, 's'));
    h += paso(K, v, 3, P('M240 78q5 -6 0 -12M280 78q5 -6 0 -12', 'xl lf') + en(258, 40, 1.7, B.nube()) + K.t(262, 46, `${g} kg`, 's') + K.t(176, 30, 'CO₂ y vapor', 's tf'));
    return h + (v.suma ? K.t(170, 174, `${q} + ${g} = ${q + g} kg`, q + g === ini ? 'to' : 'tf') : '');
  };
  const errSauce = cree(K => en(87, 80, 1.5, B.mata()) + K.p([[67, 102], [107, 102], [102, 124], [72, 124]], 'fg') + K.ar(87, 122, 87, 104, 'lf gr') + K.t(87, 142, 'masa: de la tierra', 's tf'),
    K => en(253, 80, 1.5, B.mata()) + K.p([[233, 102], [273, 102], [268, 124], [238, 124]], 'fg') + K.ar(196, 46, 232, 68, 'lo gr') + K.t(194, 40, 'CO₂', 's') + K.ar(318, 62, 276, 76, 'la gr') + K.t(314, 54, 'agua', 's ta') + K.t(253, 142, 'masa: del aire y el agua', 's to'));

  xpDetalla('icf-cn-ecosistemas-2', {
    antes: [
      ['Desde cero: de qué está hecho lo vivo',
        xpMira('dibujo', 'Ya viste que la energía pasa por la cadena y se va como calor. Ahora la otra pregunta: ¿de qué están **hechos** los cuerpos?', { dib: atomos, alto: 176 }, [
          ['Todo cuerpo está hecho de piezas diminutas llamadas átomos. Hay de varias clases.'],
          ['En una hoja abundan cuatro clases: carbono, hidrógeno, oxígeno y nitrógeno.', { k: 1 }],
          ['Una arepa, que viene del maíz, está hecha de las mismas cuatro.', { k: 2 }],
          ['Y tu cuerpo también: tomaste esos átomos de lo que comes, bebes y respiras.', { k: 3 }],
          ['Los átomos no se gastan ni salen de la nada: solo pasan de un lugar a otro.', { k: 4 }],
          ['A ese ir y venir de los átomos entre el aire, el suelo y los seres vivos se le llama ciclo.', { t: 'los mismos átomos, en otro lugar' }],
        ], 'La materia está hecha de átomos. No se crean ni se destruyen: pasan de un cuerpo a otro y dan vueltas en ciclos.'),
        xpHaz('hoja', 'Te comes un mango. Toca lo que pasa con sus **átomos**.', { modo: 'toca', meta: [1], paras: [['Se destruyen cuando los digieres'], ['Pasan a ser parte de tu cuerpo o salen de él'], ['Se vuelven energía y desaparecen']],
          pista: 'Un átomo no se gasta: piensa a dónde puede haber ido.' },
        'Los átomos del mango siguen existiendo: unos quedan en tu cuerpo y otros salen en el aliento, el sudor o el excremento.')],
    ],
    luego: {
      'Desde cero: la materia da vueltas': [
        ['El agua pasa por los seres vivos',
          xpMira('dibujo', 'El ciclo del agua no pasa solo por mares y nubes. Una parte del camino va **por dentro** de plantas y animales.', { dib: aguaViva, alto: 212 }, [
            ['Mira este árbol: por debajo del suelo tiene raíces.'],
            ['La raíz toma agua del suelo y el tronco la sube hasta las hojas.', { k: 1 }],
            ['Por las hojas sale como vapor. A eso se le llama transpiración.', { k: 2 }],
            ['Los animales beben agua y la devuelven en el sudor, la orina y el aliento.', { k: 3 }],
            ['Un árbol grande puede soltar al aire más de cien litros de agua en un día.', { t: 'más de 100 litros en un día' }],
            ['Por eso sobre las selvas se forman tantas nubes: el bosque ayuda a que llueva.', { t: 'el bosque ayuda a que llueva' }],
          ], 'Transpiración: el agua que las plantas toman por la raíz y sueltan como vapor por las hojas.'),
          xpHaz('hoja', 'Se tala una selva entera y queda pasto corto. Toca lo que más probablemente pasa con el **vapor de agua** del aire.', { modo: 'toca', meta: [0],
            paras: [['Hay menos, porque ya no transpiran tantos árboles'], ['Hay más, porque el suelo queda destapado'], ['Queda igual: el vapor solo sale del mar']], pista: 'Piensa cuánta agua soltaba cada árbol por sus hojas.' },
          'Menos árboles, menos transpiración: el aire recibe menos vapor y tiende a llover menos.')],
      ],
      'El carbono': [
        ['Fotosíntesis y respiración, frente a frente',
          xpMira('dibujo', 'En «Dentro de la Célula» viste estos dos procesos. Ponlos **uno frente al otro** y fíjate en qué entra y qué sale.', { dib: frente, alto: 188 }, [
            ['Arriba, una hoja. Abajo, un cuy. Cada uno hace un proceso distinto con el carbono.'],
            ['La fotosíntesis toma CO₂ del aire, agua y luz.', { k: 1 }],
            ['Y entrega azúcar y oxígeno. El carbono del aire quedó dentro del azúcar.', { k: 2 }],
            ['La respiración hace el camino contrario: gasta azúcar y oxígeno.', { k: 3 }],
            ['Y devuelve CO₂ y agua, además de la energía que el cuerpo necesita.', { k: 4 }],
            ['Todos los seres vivos respiran. Solo plantas, algas y algunas bacterias hacen fotosíntesis.', { t: 'una deshace lo que la otra hace' }],
          ], 'Fotosíntesis: saca CO₂ del aire y lo guarda en azúcar. Respiración: gasta el azúcar y devuelve CO₂.'),
          xpHaz('fichas', 'Pon el proceso que **toma** CO₂ del aire y el que lo **devuelve**.', { slots: fila('lo toma del aire', 'lo devuelve al aire'), fichas: ['respiración', 'fotosíntesis', 'evaporación', 'lluvia'], meta: ['fotosíntesis', 'respiración'], alto: 96,
            pista: 'Uno fabrica azúcar con ese gas; el otro lo suelta al gastarla.' },
          'La fotosíntesis lo toma y la respiración lo devuelve. Evaporación y lluvia son del ciclo del agua.')],
        ['Paso a paso: el viaje de un átomo de carbono',
          simMira('ecosistemas-carbono', 'Sigamos a **un solo átomo de carbono**, marcado con una C. Hoy está en el aire, dentro de una molécula de CO₂.', { l: 0 }, [
            ['Empieza en el aire. De ahí solo hay un camino de salida: la fotosíntesis.'],
            ['Una mata de pasto lo atrapa y lo deja dentro de un azúcar.', { l: 1 }],
            ['Desde el pasto tiene tres salidas: volver al aire, ser comido o caer con una hoja.'],
            ['Un cuy se come el pasto: ahora el átomo hace parte del cuerpo del cuy.', { l: 2 }],
            ['Cuando el cuy deja excremento o muere, el átomo llega al suelo.', { l: 3 }],
            ['Allí hongos y bacterias lo usan, respiran, y el átomo vuelve al aire como CO₂.', { l: 0 }],
          ], 'Un átomo de carbono entra a lo vivo por la fotosíntesis y vuelve al aire por la respiración de alguien.')],
        ['El carbono guardado',
          xpMira('dibujo', 'No todo el carbono vuelve pronto al aire. Una parte queda **guardada** por mucho tiempo, y eso cambia cuánto CO₂ hay arriba.', { dib: guardado, alto: 210 }, [
            ['Un árbol guarda carbono en su madera durante décadas.', { k: 1 }],
            ['Las hojas y raíces que caen lo dejan en el suelo por años.', { k: 2 }],
            ['Hace millones de años, restos de seres vivos quedaron enterrados y se volvieron carbón y petróleo.', { k: 3 }],
            ['Al quemarlos, ese carbono vuelve al aire en poco tiempo.', { k: 4 }],
            ['Sale mucho más rápido de lo que las plantas alcanzan a retirarlo.', { t: 'sale más rápido de lo que entra' }],
            ['Por eso aumenta el CO₂ del aire, un gas que retiene el calor del planeta.', { t: 'más CO₂ en el aire: más calor' }],
          ], 'Madera, suelo y combustibles guardan carbono. Quemar lo devuelve al aire mucho más rápido de lo que la fotosíntesis lo retira.'),
          xpHaz('hoja', 'Toca lo que devuelve carbono al aire **más rápido**.', { modo: 'toca', meta: [1], paras: [['Un bosque joven que crece'], ['Un incendio en ese bosque'], ['Las hojas que se pudren poco a poco']],
            pista: 'Compara cuánto se demora cada uno en soltar lo que tenía guardado.' },
          'El fuego suelta en horas el carbono que el bosque tardó décadas en guardar.')],
      ],
      'El nitrógeno': [
        ['Bacterias que fijan el nitrógeno',
          xpMira('dibujo', 'Miremos de cerca la raíz de una mata de fríjol. Allí está la puerta por donde el **nitrógeno** del aire entra a los seres vivos.', { dib: nodulos, alto: 208 }, [
            ['El nitrógeno hace falta para fabricar proteínas, de las que están hechos hojas y músculos.'],
            ['El aire tiene muchísimo: 78 de cada 100 partes. Pero la planta no puede tomarlo de ahí.', { k: 1 }],
            ['En las raíces del fríjol, la arveja y el trébol hay bolitas llamadas nódulos, llenas de bacterias.', { k: 2 }],
            ['Esas bacterias atrapan el nitrógeno del aire y lo dejan en una forma útil. Eso es fijarlo.', { k: 3 }],
            ['La mata lo recibe y a cambio les da azúcar. Ganan las dos.', { k: 4 }],
            ['Cuando plantas y animales mueren, los descomponedores devuelven ese nitrógeno al suelo.', { t: 'los restos lo devuelven al suelo' }],
          ], 'Bacterias fijadoras: viven en los nódulos de las leguminosas y vuelven útil el nitrógeno del aire.'),
          xpHaz('fichas', 'Ordena el camino de un átomo de **nitrógeno** hasta llegar a una vaca.', { slots: fila('1.º', '2.º', '3.º', '4.º'), fichas: ['trébol', 'vaca', 'aire', 'bacterias', 'sol'], meta: ['aire', 'bacterias', 'trébol', 'vaca'], alto: 96,
            pista: 'La planta no puede tomarlo sola: alguien tiene que prepararlo antes.' },
          'Aire, bacterias del nódulo, trébol y vaca. El sol da energía, pero no nitrógeno.')],
      ],
      'Más difícil: la planta hace las dos cosas': [
        ['Una prueba justa: control y variables',
          xpMira('dibujo', 'Para saber si el **compost** hace crecer más una mata, no basta con echarlo y mirar. Hay que armar una prueba justa.', { dib: prueba, alto: 182 }, [
            ['Se siembran tres matas iguales en tres materas iguales.', { k: 1 }],
            ['Lo único que se cambia a propósito es el abono. Es la variable que tú manejas.', { k: 2, t: 'se cambia: el abono' }],
            ['Lo que se mide al final es la altura. Es la variable que responde.', { k: 3, t: 'se mide: la altura' }],
            ['Todo lo demás se deja igual: agua, luz, matera y tierra. Son las constantes.', { k: 4, t: 'se deja igual: agua, luz y tierra' }],
            ['La matera sin abono es el control: muestra qué pasa cuando no se hace nada.', { k: 5, t: 'control: la que no recibe abono' }],
            ['Si la del compost supera al control y solo cambió el abono, la causa fue el compost.', { t: 'solo así se sabe la causa' }],
          ], 'Se cambia una sola variable, se mide otra y lo demás se deja igual. El control es el grupo sin tratamiento.'),
          xpHaz('dibujo', 'Alguien regó la matera B con 350 mL y las otras con 200. Ajusta el **agua de B** para que la prueba sea justa.', { dib: prueba, v: { k: 4, plan: 1, w: 350 }, alto: 232,
            manijas: [{ k: 'w', min: 50, max: 400, paso: 50, et: 'agua para la matera B (mL)' }], metas: { w: 200 },
            dice: v => (v.w === 200 ? 'Ahora solo cambia el abono: lo que pase con la altura se le puede atribuir.' : 'B recibe otra cantidad de agua: si crece distinto, no sabrás si fue el abono o el agua.'),
            pista: 'Entre una matera y otra solo puede cambiar lo que se quiere poner a prueba.' },
          'Con la misma agua en las tres, la única diferencia es el abono: esa es una prueba justa.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [
        ['Paso a paso: cuánto más creció, en porcentaje',
          xpMira('dibujo', 'Con los resultados de una prueba se pregunta **cuánto más** creció una mata que otra. Se compara contra la de referencia.', { dib: crece('cm', 'sin abono', 'con compost'), v: { a: 80, b: 100 }, alto: 212 }, [
            ['La mata sin abono midió 80 cm y la del compost 100. Primero resta: la diferencia es 20.', { k: 1 }],
            ['Divide esa diferencia entre la altura de la mata de referencia, la de 80.', { k: 2 }],
            ['Veinte entre ochenta da 0.25: la del compost creció 25 % más.', { k: 3 }],
            ['Otro par: 50 y 60. La diferencia es 10, y diez entre cincuenta da 0.2: un 20 % más.', { a: 50, b: 60 }],
            ['Ojo: siempre se divide entre la de referencia, no entre la más alta.'],
          ], 'Cuánto más, en porcentaje: la diferencia dividida entre el valor de referencia.'),
          xpHaz('dibujo', 'La mata A mide 40 cm. Sube la **mata B** hasta que sea exactamente 50 % más alta que A.', { dib: crece('cm', 'mata A', 'mata B'), v: { a: 40, b: 40, k: 3 }, alto: 262,
            manijas: [{ k: 'b', min: 40, max: 80, paso: 5, et: 'altura de la mata B (cm)' }], metas: { b: 60 }, pista: 'Busca la mitad de la altura de A y súmasela.' },
          'La mitad de 40 es 20: con 60 cm, $20 \\div 40 = 0.5$, o sea 50 % más.')],
        ['Errores comunes sobre los ciclos',
          xpMira('dibujo', 'Primer error: creer que una planta fabrica su cuerpo **con la tierra** de la matera.', { dib: errSauce, alto: 180 }, [
            ['Se cree que la mata se come la tierra y de ahí saca su tronco y sus hojas.', { k: 1 }],
            ['Hace siglos, alguien sembró un sauce en una matera y por cinco años solo le echó agua.', { k: 2 }],
            ['El árbol ganó cerca de 74 kilos y la tierra perdió apenas 57 gramos.', { t: 'árbol: +74 kg · tierra: −57 g' }],
            ['La madera se fabrica con el CO₂ del aire y con agua: eso es la fotosíntesis.', { k: 3 }],
            ['De la tierra toma poco: agua y sales, como las que traen el nitrógeno.', { t: 'de la tierra: agua y sales' }],
          ], 'Casi toda la masa de una planta viene del CO₂ del aire y del agua, no de la tierra.'),
          xpMira('dibujo', 'Segundo error: creer que lo que se pudre **desaparece**. Pesemos una pila de compost antes y después.', { dib: pila, alto: 184 }, [
            ['La pila de cáscaras y hojas pesa 25 kilos al empezar.', { k: 1 }],
            ['Semanas después pesa 16. Se cree que los 9 kilos que faltan se destruyeron.', { k: 2 }],
            ['No: hongos y bacterias respiraron, y esos 9 kilos salieron como CO₂ y vapor de agua.', { k: 3 }],
            ['Si pudieras pesar también esos gases, la suma daría los mismos 25.', { suma: 1 }],
          ], 'Lo que se descompone no se destruye: una parte sale al aire como CO₂ y vapor, y la masa total se conserva.'),
          xpHaz('dibujo', 'Otra pila pesaba 35 kg y quedó en 23. Ajusta el **gas que salió** para que no falte ni sobre materia.', { dib: pila, v: { ini: 35, q: 23, g: 4, k: 3, suma: 1 }, alto: 232,
            manijas: [{ k: 'g', min: 0, max: 20, paso: 1, et: 'CO₂ y vapor que salieron (kg)' }], metas: { g: 12 }, pista: 'Lo que queda más lo que salió tiene que dar lo que había.' },
          '$35 - 23 = 12$ kg salieron al aire: la materia cambió de lugar, no se destruyó.')],
      ],
    },
    practica: {
      'Fotosíntesis y respiración, frente a frente': ['genero-o-cita'],
      'Bacterias que fijan el nitrógeno': ['comprueba-apuesta'],
      'Demasiado': ['pasos-del-proceso'],
      'Más difícil: la planta hace las dos cosas': ['dice-deduce'],
      'Una prueba justa: control y variables': ['voz-de-la-fuente'],
      'Paso a paso: cuánto más creció, en porcentaje': ['completa-solucion'],
      'Errores comunes sobre los ciclos': ['caza-error'],
    },
    cierre: 'Los átomos no se crean ni se destruyen: agua, carbono y nitrógeno circulan, y una prueba justa cambia una sola cosa.',
  });
  xpSuma('icf-cn-ecosistemas-2', {
    'Paso a paso: el viaje de un átomo de carbono': [
      simHaz('ecosistemas-carbono', 'El átomo está en el aire. Llévalo al único **lugar** al que puede pasar directamente desde ahí.',
        { hasta: (c, v) => v.l === 1, sol: { l: 1 },
          predice: { q: '¿Qué proceso saca carbono del aire?', ops: ['La respiración', 'La fotosíntesis', 'La descomposición'], bien: 1, porque: 'Solo la fotosíntesis toma CO₂ del aire; las otras dos lo devuelven.' } },
        'Del aire solo se sale por la fotosíntesis: por eso las plantas son la puerta de entrada del carbono.'),
      simHaz('ecosistemas-carbono', 'Ahora deja el **átomo** en el lugar del que solo sale cuando hongos y bacterias respiran.',
        { v: { l: 1 }, hasta: (c, v) => v.l === 3, sol: { l: 3 } },
        'Del suelo vuelve al aire gracias a los descomponedores: sin ellos, el carbono se quedaría en los restos.'),
    ],
  });

  // ================================================================================================ lección 3
  // Un árbol y sus vecinos: varias relaciones a la vez.
  const vecinos = (v, K) => K.l(14, 148, 326, 148, 'lm') + en(170, 96, 3.2, B.arbol())
    + paso(K, v, 1, en(170, 44, 0.6, B.ave()) + K.t(256, 40, 'un ave anida', 's'))
    + paso(K, v, 2, en(96, 128, 1, B.flor()) + en(70, 104, 0.9, B.abeja()) + K.t(62, 84, 'una abeja visita', 's'))
    + paso(K, v, 3, en(250, 138, 0.9, B.culebra()) + en(304, 136, 0.6, B.rana()) + K.t(280, 116, 'una culebra caza', 's'))
    + paso(K, v, 4, K.t(170, 168, '+ le va mejor   − le va peor', 's ta') + K.t(170, 186, '0 le da igual', 's ta'));
  // Tres relaciones de vivir pegados.
  const tres = (v, K) => paso(K, v, 1, en(46, 62, 1.5, B.arbol()) + en(86, 72, 1, B.hormiga()) + K.t(60, 106, 'yarumo y hormigas', 's') + K.t(60, 128, '+  +', 'to') + K.t(60, 148, 'mutualismo', 's to'))
    + paso(K, v, 2, en(160, 70, 1.1, B.vaca()) + en(200, 62, 0.7, B.garza()) + K.t(172, 106, 'garcita y vaca', 's') + K.t(172, 128, '+  0', 'ta') + K.t(172, 148, 'comensalismo', 's ta'))
    + paso(K, v, 3, en(268, 70, 1.1, B.vaca()) + en(308, 58, 0.8, B.garrapata()) + K.t(282, 106, 'garrapata y res', 's') + K.t(282, 128, '+  −', 'tf') + K.t(282, 148, 'parasitismo', 's tf')) + pie(K, v, 174);
  // Competencia y depredación.
  const dos = (v, K) => K.l(170, 20, 170, 160, 'ls d')
    + paso(K, v, 1, en(46, 52, 0.85, B.ave('fz')) + en(134, 52, 0.85, B.ave('fg')) + en(90, 82, 0.8, B.raton()) + K.t(88, 112, 'gavilán, lechuza y ratón', 's') + K.t(88, 134, '−  −', 'tf') + K.t(88, 154, 'competencia', 's tf'))
    + paso(K, v, 2, en(222, 66, 1, B.culebra()) + en(292, 64, 0.9, B.rana()) + K.t(254, 112, 'culebra y rana', 's') + K.t(254, 134, '+  −', 'ta') + K.t(254, 154, 'depredación', 's ta')) + pie(K, v, 180);
  // Dos seres y lo que le pasa a cada uno: v.a y v.b valen −1, 0 o 1.
  const REL = { '1,1': 'mutualismo', '1,0': 'comensalismo', '0,1': 'comensalismo', '1,-1': 'parasitismo o depredación', '-1,1': 'parasitismo o depredación', '-1,-1': 'competencia',
    '0,0': 'no se afectan', '0,-1': 'uno pierde, al otro le da igual', '-1,0': 'uno pierde, al otro le da igual' };
  const signos = (nomA, figA, nomB, figB) => (v, K) => {
    const a = Math.round(v.a), b = Math.round(v.b), s = x => ['−', '0', '+'][x + 1], w = x => ['pierde', 'le da igual', 'gana'][x + 1], c = x => ['tf', 'tm', 'to'][x + 1];
    return K.t(170, 18, REL[`${a},${b}`], 'ta') + K.l(136, 62, 204, 62, 'lm') + en(90, 62, 1.5, figA()) + en(250, 62, 1.5, figB()) + K.t(90, 100, nomA, 's') + K.t(250, 100, nomB, 's')
      + K.t(90, 132, s(a), `B ${c(a)}`) + K.t(250, 132, s(b), `B ${c(b)}`) + K.t(90, 148, w(a), 's tm') + K.t(250, 148, w(b), 's tm');
  };
  const sig = (texto, nomA, figA, nomB, figB, metas, pista, idea) => xpHaz('dibujo', texto, { dib: signos(nomA, figA, nomB, figB), v: { a: 0, b: 0 }, alto: 250,
    manijas: [{ k: 'a', min: -1, max: 1, paso: 1, et: `qué le pasa a ${nomA}`, rot: v => ['−', '0', '+'][v.a + 1] }, { k: 'b', min: -1, max: 1, paso: 1, et: `qué le pasa a ${nomB}`, rot: v => ['−', '0', '+'][v.b + 1] }], metas, pista }, idea);
  // Una población que crece hasta su tope. v.a: el año.
  const TOPE = [10, 18, 31, 48, 66, 80, 90, 95, 98, 99, 100, 100, 100];
  const ejes = (K, rot) => {
    let h = K.l(44, 140, 324, 140, 'lm') + K.l(44, 140, 44, 18, 'lm') + K.l(44, 25, 324, 25, 'ls d') + K.t(320, 20, rot, 's tm', 'end');
    for (const q of [0, 50, 100]) h += K.t(38, 144 - q * 1.15, q, 's tm', 'end');
    for (const t of [0, 4, 8, 12]) h += K.t(44 + t * 23, 155, t, 's tm');
    return h;
  };
  const tope = (v, K) => {
    const a = Math.round(v.a || 0), X = t => 44 + t * 23, Y = q => 140 - q * 1.15;
    return ejes(K, 'capacidad de carga: 100') + en(292, 112, 1, B.chiguiro()) + K.pl(TOPE.slice(0, a + 1).map((q, t) => [X(t), Y(q)]), 'la gr') + K.c(X(a), Y(TOPE[a]), 5, 'fA')
      + K.t(184, 176, `año ${a}: ${TOPE[a]} chigüiros`, 's ta');
  };
  // Una invasora que crece mientras caen las de aquí. v.a: el año (0 a 8).
  const LEON = [4, 7, 14, 24, 40, 60, 78, 87, 90], LOCAL = LEON.map(x => Math.round(80 - 0.72 * x));
  const invade = (v, K) => {
    const a = Math.min(8, Math.round(v.a || 0)), X = t => 44 + t * 34.5, Y = q => 140 - q * 1.15;
    let h = K.l(44, 140, 324, 140, 'lm') + K.l(44, 140, 44, 18, 'lm') + en(84, 94, 0.9, B.pez('ff')) + P('M78 82L76 70M84 82L85 69M90 83L94 72', 'xl lf');
    for (const q of [0, 50, 100]) h += K.t(38, 144 - q * 1.15, q, 's tm', 'end');
    for (const t of [0, 2, 4, 6, 8]) h += K.t(X(t), 155, t, 's tm');
    h += K.pl(LOCAL.slice(0, a + 1).map((q, t) => [X(t), Y(q)]), 'la gr') + K.pl(LEON.slice(0, a + 1).map((q, t) => [X(t), Y(q)]), 'lf gr') + K.c(X(a), Y(LOCAL[a]), 5, 'fA') + K.c(X(a), Y(LEON[a]), 5, 'fF');
    return h + K.t(44, 176, `pez león: ${LEON[a]}`, 's tf', 'start') + K.t(184, 176, `año ${a}`, 's tm') + K.t(324, 176, `locales: ${LOCAL[a]}`, 's ta', 'end');
  };
  // Cuántos caben: 3 chigüiros por hectárea. v.h hectáreas; v.hay los que se contaron.
  const caben = (v, K) => {
    const h0 = Math.max(1, Math.round(v.h || 1));
    let h = K.t(170, 22, `${h0} ha × 3 = ${h0 * 3} chigüiros`, 'ta');
    for (let i = 0; i < 12; i++) {
      const x = 50 + (i % 6) * 40, y = 36 + Math.floor(i / 6) * 40;
      h += K.r(x + 2, y + 2, 36, 36, i < h0 ? 'fo' : 'fn d', 5);
      if (i < h0) h += K.c(x + 12, y + 14, 3.4, 'fG') + K.c(x + 27, y + 14, 3.4, 'fG') + K.c(x + 20, y + 27, 3.4, 'fG');
    }
    const hay = Math.round(v.hay || 0);
    return h + (hay ? K.t(170, 142, `hay ${hay}: sobran ${hay - h0 * 3}`, 'tf') : '');
  };
  const errEncima = cree(K => en(87, 86, 2.3, B.arbol()) + P('M70 82q-3 10 0 20M80 86q3 10 0 18M100 84q-3 12 0 22', 'xl lm') + K.t(87, 144, '«le chupa la savia»', 's tf'),
    K => en(253, 86, 2.3, B.arbol()) + P('M236 82q-3 10 0 20M246 86q3 10 0 18M266 84q-3 12 0 22', 'xl lm') + en(306, 44, 0.5, B.nube()) + K.ar(298, 54, 272, 78, 'la') + K.t(253, 144, 'solo se apoya en él', 's to'));

  xpDetalla('icf-cn-ecosistemas-3', {
    antes: [
      ['Desde cero: nadie vive solo',
        xpMira('dibujo', 'En la lección de cadenas viste una manera de relacionarse: comerse a otro. Hay más. Mira un solo **árbol** de un parque.', { dib: vecinos, alto: 196 }, [
          ['Un ave arma su nido entre las ramas.', { k: 1 }],
          ['Una abeja visita las flores que crecen a su sombra.', { k: 2 }],
          ['Y entre las raíces, una culebra espera a una rana.', { k: 3 }],
          ['Cada pareja es una relación distinta. A todas se les llama relaciones entre especies.'],
          ['Para entenderlas basta una pregunta: ¿a cada uno le va mejor, peor o igual?', { k: 4 }],
          ['Se anota con signos: más si gana, menos si pierde y cero si le da igual.'],
        ], 'Una relación entre especies se entiende mirando qué le pasa a cada una: gana (+), pierde (−) o le da igual (0).'),
        xpHaz('hoja', 'Un ave hace su nido en un árbol y al árbol no le pasa nada. Toca los **signos** de esa relación.', { modo: 'toca', meta: [1], paras: [['Ave +, árbol +'], ['Ave +, árbol 0'], ['Ave +, árbol −']],
          pista: 'Pregunta por separado qué gana el ave y qué gana o pierde el árbol.' },
        'El ave gana un lugar seguro y al árbol le da igual: más y cero.')],
    ],
    luego: {
      'Quién gana y quién pierde': [
        ['Vivir pegados: tres relaciones de cerca',
          xpMira('dibujo', 'Tres relaciones se parecen porque los dos viven **muy juntos**. Lo que cambia es qué le pasa a cada uno. Van tres casos de Colombia.', { dib: tres, alto: 182 }, [
            ['Las hormigas viven dentro del tronco hueco del yarumo y lo defienden de quien se lo quiera comer.', { k: 1 }],
            ['El árbol les da casa y comida; ellas lo protegen. Ganan los dos: mutualismo.', { t: 'ganan los dos' }],
            ['La garcita del ganado come los insectos que la vaca espanta al caminar.', { k: 2 }],
            ['La garcita gana y a la vaca le da igual: comensalismo.', { t: 'una gana, a la otra le da igual' }],
            ['La garrapata chupa sangre de la res: una gana y la otra pierde. Es parasitismo.', { k: 3 }],
            ['El parásito vive a costa del otro, pero casi nunca lo mata: lo necesita vivo.', { t: 'una gana, la otra pierde' }],
          ], 'Mutualismo: + y +. Comensalismo: + y 0. Parasitismo: + y −, sin matar a quien lo sostiene.'),
          sig('Una rémora viaja pegada a un tiburón y come lo que a él le sobra; al tiburón le da igual. Pon lo que le pasa a **cada uno**.', 'la rémora', () => B.pez('fa'), 'el tiburón', () => B.pez('fz'), { a: 1, b: 0 },
            'Uno consigue comida y transporte; el otro ni se entera.', 'La rémora gana y el tiburón ni gana ni pierde: comensalismo.'),
          sig('Una lombriz vive en el intestino de un niño y le quita parte de lo que come. Pon lo que le pasa a **cada uno**.', 'la lombriz', () => B.culebra(), 'el niño', () => B.persona(), { a: 1, b: -1 },
            'Uno se alimenta gracias al otro, y el otro queda con menos.', 'La lombriz gana y el niño pierde, sin que ella lo mate: parasitismo.')],
        ['Usar lo mismo o comerse: competencia y depredación',
          xpMira('dibujo', 'Faltan dos relaciones en las que **no** hace falta vivir pegados: en una se necesita lo mismo y en la otra uno se come al otro.', { dib: dos, alto: 188 }, [
            ['El gavilán caza de día y la lechuza de noche, pero los dos comen los mismos ratones.', { k: 1 }],
            ['Lo que atrapa uno ya no lo come el otro: los dos pierden. Es competencia.', { t: 'a cada uno le toca menos' }],
            ['Competir no es pelear: basta con necesitar lo mismo cuando no alcanza para todos.', { t: 'competir no es pelear' }],
            ['La culebra mata a la rana y se la come: una gana y la otra pierde. Es depredación.', { k: 2 }],
            ['En el parasitismo también uno gana y otro pierde, pero el parásito no mata a su víctima.', { t: 'el depredador mata; el parásito no' }],
          ], 'Competencia: − y −, por usar lo mismo. Depredación: + y −, y el depredador mata a su presa.'),
          sig('Dos matas crecen tan juntas que a ninguna le llega suficiente luz. Pon lo que le pasa a **cada una**.', 'una mata', () => B.mata(), 'la otra mata', () => B.mata(), { a: -1, b: -1 },
            'Las dos necesitan lo mismo y no alcanza para ambas.', 'Las dos pierden por usar la misma luz: competencia, aunque no se toquen.')],
      ],
      'Suben y bajan': [
        ['Paso a paso: leer las dos curvas',
          simMira('ecosistemas-presa', 'En esta gráfica van juntas dos poblaciones de una reserva. Aprendamos a **leerla** año por año.', { d: 4, a: 0 }, [
            ['La línea que empieza arriba son los ratones; la que empieza abajo, los gavilanes.'],
            ['Con pocos gavilanes, los ratones crecen: en el año 3 llegan a su punto más alto.', { a: 3 }],
            ['Con tanta comida, los gavilanes sacan adelante más crías y empiezan a subir.', { a: 5 }],
            ['Los gavilanes llegan a su pico en el año 8, cinco años después que los ratones.', { a: 8 }],
            ['Para entonces quedan pocos ratones, y los gavilanes empiezan a bajar por hambre.', { a: 10 }],
            ['Con menos gavilanes, los ratones vuelven a subir y el ciclo se repite.', { a: 12 }],
          ], 'El depredador sigue a la presa con retraso: primero sube la comida y después quien se la come.')],
      ],
      'El límite': [
        ['Por qué una población deja de crecer',
          xpMira('dibujo', 'Ninguna población crece para siempre. Soltemos 10 **chigüiros** en una sabana con pasto y agua, y contémoslos cada año.', { dib: tope, v: { a: 0 }, alto: 184 }, [
            ['Al principio hay comida para todos: cada año nacen más de los que mueren.', { a: 3 }],
            ['Entre más hay, más crías nacen: la curva se empina.', { a: 6 }],
            ['Pero el pasto, el agua y el espacio empiezan a no alcanzar. Nacen menos y mueren más.', { a: 9 }],
            ['La población se queda cerca de un número y ya no sube.', { a: 12 }],
            ['Ese número es la capacidad de carga: lo máximo que el lugar sostiene por mucho tiempo.'],
          ], 'Capacidad de carga: lo máximo que un lugar sostiene. La fijan la comida, el agua y el espacio.'),
          xpHaz('dibujo', 'Vuelve a empezar y avanza los **años** hasta el primero en que la población ya llegó a su tope.', { dib: tope, v: { a: 0 }, alto: 234,
            manijas: [{ k: 'a', min: 0, max: 12, paso: 1, et: 'año' }], metas: { a: 10 }, pista: 'Busca el primer año en que el número ya es igual al de la línea punteada.' },
          'En el año 10 llegan a 100 y de ahí no pasan: se acabó lo que el lugar puede dar.')],
        ['Una especie que llega de fuera',
          xpMira('dibujo', 'Una **especie invasora** es la que llega de otro lugar, casi siempre llevada por personas, y se multiplica sin control.', { dib: invade, v: { a: 0 }, alto: 184 }, [
            ['El pez león vivía en otros mares. Alguien lo soltó en el Caribe y hoy está en los arrecifes de Colombia.'],
            ['Aquí ningún animal lo reconoce como comida: no tiene depredadores que lo frenen.', { a: 2 }],
            ['Come peces pequeños sin parar, y los peces locales no saben huir de él.', { a: 5 }],
            ['Él se multiplica y los de aquí caen: los desplaza.', { a: 8 }],
            ['Pasó igual con los hipopótamos del río Magdalena: de 4 animales a más de 160.'],
            ['Invasora no es cualquier forastera: es la que crece sin freno y daña a las de aquí.'],
          ], 'Especie invasora: llega de fuera, no tiene quién la frene, crece rápido y desplaza a las especies locales.'),
          xpHaz('dibujo', 'Avanza los **años** hasta el primero en que ya hay más peces león que peces locales.', { dib: invade, v: { a: 0 }, alto: 234,
            manijas: [{ k: 'a', min: 0, max: 8, paso: 1, et: 'años desde que llegó' }], metas: { a: 5 }, pista: 'Compara los dos números de abajo en cada año.' },
          'En cinco años la invasora ya supera a las locales: por eso hay que actuar apenas aparece.')],
      ],
      'Más difícil: cuando una relación sostiene a otra': [
        ['Si falta una especie',
          redMira('Usa una red para predecir qué pasa si **falta una especie**. Empieza siempre por sus vecinos directos.', { q: 0 }, [
            ['Mira dos cosas: quién se la comía y a quién se comía ella.'],
            ['Sin gavilán, a ratones y culebras nadie los caza desde arriba: aumentan.', { q: 5 }],
            ['Pero no para siempre: más ratones comen más pasto, y cuando falte, bajarán.'],
            ['Sin grillos, la rana pierde su única comida: es la que más sufre.', { q: 1 }],
            ['El ratón también comía grillos, pero le queda el pasto: baja menos.'],
            ['Regla: quien pierde su única comida cae más que quien tiene otras.', { q: 0 }],
          ], 'Al faltar una especie, primero cambian quien se la comía y lo que ella comía; después el cambio sigue por la red.')],
      ],
    },
    previo: {
      'Así lo pregunta el examen': [
        ['Paso a paso: cuántos caben y cuántos sobran',
          xpMira('dibujo', 'La cuenta que más se pide con la capacidad de carga: **cuántos caben** en un terreno y cuántos sobran.', { dib: caben, v: { h: 1 }, alto: 156 }, [
            ['Una hectárea es como una manzana de ciudad. En una de sabana hay pasto para 3 chigüiros.'],
            ['Con 6 hectáreas caben seis veces más: 6 por 3 son 18.', { h: 6 }],
            ['La sabana completa tiene 12 hectáreas: su capacidad de carga es 36.', { h: 12 }],
            ['Hoy se cuentan 44 chigüiros. Sobran 44 menos 36: son 8.', { hay: 44 }],
            ['Si nada cambia, el pasto no alcanza y la población bajará hacia 36.'],
          ], 'Capacidad de carga del terreno: los que caben por hectárea por el número de hectáreas. Lo que pase de ahí, sobra.'),
          xpHaz('dibujo', 'Cada hectárea sostiene 3 chigüiros. Ajusta las **hectáreas** para que quepan justo 27.', { dib: caben, v: { h: 2 }, alto: 206,
            manijas: [{ k: 'h', min: 1, max: 12, paso: 1, et: 'hectáreas de sabana' }], metas: { h: 9 }, pista: 'Piensa cuántos grupos de 3 hacen falta.' },
          '$27 \\div 3 = 9$ hectáreas. Con menos terreno, parte de los 27 sobraría.')],
        ['Errores comunes sobre las relaciones',
          xpMira('dibujo', 'Primer error: creer que todo el que vive **encima de otro** le hace daño.', { dib: errEncima, alto: 180 }, [
            ['Las barbas de viejo cuelgan de las ramas. Se cree que le chupan la savia al árbol.', { k: 1 }],
            ['No tienen raíces dentro del árbol: toman el agua de la lluvia y del aire.', { k: 2 }],
            ['Solo usan la rama para estar altas y recibir luz. Al árbol le da igual.', { k: 3 }],
            ['Antes de decir «parásito», pregunta si el otro de verdad pierde algo.', { t: 'más y cero: comensalismo' }],
          ], 'Vivir sobre otro no es parasitarlo: si el otro no pierde nada, es comensalismo.'),
          simMira('ecosistemas-presa', 'Segundo error: creer que si se quitan los depredadores, a la presa le va **bien para siempre**.', { d: 6, a: 12 }, [
            ['Con gavilanes, los ratones suben y bajan sin llegar nunca al tope del lugar.'],
            ['Se cree que sin gavilanes los ratones vivirán tranquilos y sin límite.', { d: 0 }],
            ['Crecen, sí, pero solo hasta el tope: 100. Ahí los frena la falta de comida.', { a: 6 }],
            ['Ya no mueren cazados: mueren de hambre y enfermedad, y acaban con el pasto de todos.', { a: 12 }],
            ['El depredador no es el malo de la historia: mantiene a la presa lejos del hambre.'],
          ], 'Sin depredador, a la presa la frena el hambre. El depredador mantiene sana la población de su presa.'),
          xpHaz('hoja', 'Toca la única frase **correcta**.', { modo: 'toca', meta: [2], paras: [['Dos especies solo compiten si se pelean'], ['Un parásito mata rápido a quien lo sostiene'], ['Una invasora crece porque aquí nadie la frena'], ['Sin depredadores, una presa crece sin límite']],
            pista: 'Recuerda al pez león y por qué se multiplicó tanto.' },
          'A la invasora le faltan los enemigos de su lugar de origen: por eso crece sin freno.')],
      ],
    },
    practica: {
      'Vivir pegados: tres relaciones de cerca': ['pinta-tipos'],
      'Usar lo mismo o comerse: competencia y depredación': ['donde-mirar'],
      'Paso a paso: leer las dos curvas': ['ajusta-alcance'],
      'Una especie que llega de fuera': ['balanza-tesis'],
      'Si falta una especie': ['descarta-prueba'],
      'Paso a paso: cuántos caben y cuántos sobran': ['completa-solucion'],
      'Errores comunes sobre las relaciones': ['caza-error'],
    },
    cierre: 'Pregunta qué gana o pierde cada especie, mira el tope del lugar y sigue por la red el efecto de quien llega o de quien falta.',
  });
  xpSuma('icf-cn-ecosistemas-3', {
    'Paso a paso: leer las dos curvas': [
      simHaz('ecosistemas-presa', 'Llegaron 2 gavilanes. Mueve el **año** hasta el momento en que hay más gavilanes que nunca.',
        { v: { d: 2, a: 0 }, mueve: ['a'], hasta: c => c.g === c.maxG, sol: { a: 9 },
          predice: { q: 'Los ratones tienen su pico en el año 4. ¿Cuándo será el de los gavilanes?', ops: ['Antes', 'Ese mismo año', 'Después'], bien: 2, porque: 'Primero abunda la comida; las crías de gavilán llegan después.' } },
        'El pico de gavilanes llega en el año 9, cinco años después del de ratones: el depredador va con retraso.'),
      simHaz('ecosistemas-presa', 'Sin gavilanes hay 100 ratones. Sube los **gavilanes que llegan**, lo menos posible, hasta que los ratones nunca pasen de 70.',
        { v: { d: 0, a: 12 }, mueve: ['d'], hasta: (c, v) => v.d === 6, sol: { d: 6 } },
        'Con 6 gavilanes al comienzo, los ratones no pasan de 68: el depredador mantiene a la presa por debajo del tope.'),
    ],
    'Si falta una especie': [
      simHaz('ecosistemas-red', 'Quita al **gavilán** de la red y mira a sus vecinos.',
        { hasta: (c, v) => v.q === 5, sol: { q: 5 },
          predice: { q: 'Sin gavilanes, ¿qué les pasa primero a los ratones?', ops: ['Aumentan', 'Disminuyen', 'Siguen igual'], bien: 0, porque: 'Sin su cazador mueren menos ratones: la población sube.' } },
        'Sin gavilán suben el ratón y la culebra, sus dos presas.'),
      simHaz('ecosistemas-red', 'Ahora busca la **especie** cuya falta deja a la rana sin su única comida.',
        { hasta: (c, v) => v.q === 1, sol: { q: 1 } },
        'Sin grillos la rana no tiene qué comer; el ratón, que también los comía, todavía tiene el pasto.'),
    ],
  });
}
