// Aritmética · mundo «Decimales» contado con historias (spec 2026-12-27-aritmetica-narrada): la centésima de Michael Phelps (Pekín,
// 2008), el gas escondido de Lord Rayleigh (1894), los animalitos de Antonie van Leeuwenhoek (Delft, 1676) y la película «Potencias
// de diez» de Charles y Ray Eames (1977). Los ocho ejercicios de cada lección están en js/courses/aritmetica-decimales.js.
// Las escenas son modelos SIM «nr-de-…»: las de historia, con el kit HIS (siempre de noche); las de cuentas, con XPK.
{
  const H = HIS, M = SIM.modelos, R = Math.round;
  const c01 = x => Math.max(0, Math.min(1, x)), veces = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const sg = x => { const [e, d] = String(Math.round(x * 1e8) / 1e8).split('.'); return (e.length > 4 ? e.replace(/\B(?=(\d{3})+$)/g, '\u00a0') : e) + (d ? `.${d}` : ''); };   // 0.30000000000000004 → 0.3 y 95000 → 95 000
  const ti = (x, y, s, cls = '', a = 'middle') => `<text class="xt tinta ${cls}" x="${Math.round(x * 100) / 100}" y="${Math.round(y * 100) / 100}" style="text-anchor:${a}">${s}</text>`;   // letra oscura, sobre papel
  const relato = (alto, v, dib) => ({ alto, v, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '', dib });

  // ================================================================================== 1 · la centésima de Pekín (Phelps, 2008)
  // Nadador de mariposa visto desde arriba, que va hacia la derecha; (x, y) es la punta de los dedos.
  const nadador = (x, y, s, gorro, xk) => H.g(x, y, s, H.e(-112, 0, 12, 7, 'brillo') + H.e(-98, -8, 7, 4, 'brillo') + H.e(-98, 8, 7, 4, 'brillo') + H.p('M-68 -4 L-102 -3 M-68 4 L-102 3', 'pierna')
    + H.p('M-34 -9 L-16 -8 L-2 -3 M-34 9 L-16 8 L-2 3', 'pierna') + H.p('M-74 -6 Q-52 -13 -36 -12 Q-28 0 -36 12 Q-52 13 -74 6 Z', 'piel1') + H.p('M-74 6 Q-52 13 -36 12 Q-31 6 -31 1 Q-52 4 -74 1 Z', 'velo')
    + H.p('M-90 -7 L-68 -8 V8 L-90 7 Z', 'pelo') + H.c(-27, 0, 8, gorro) + H.c(-25, -3, 2.6, 'brillo'), 0, xk);
  const medalla = (x, y, cls, xk) => H.g(x, y, 1, H.p('M-10 -34 L-3 -8 H3 L10 -34 H4 L0 -20 L-4 -34 Z', 'azul') + H.c(0, 6, 15, cls) + H.c(0, 6, 10, 'velo') + H.c(-5, 1, 3, 'brillo'), 0, xk);
  M['nr-de-pool'] = relato(184, { a: 120, b: 138, t: 0, rio: 0, m: 3 }, v => {
    let s = H.r(0, 0, 340, 184, 'cielo', 14) + H.f(1 - v.rio, H.r(0, 50, 322, 134, 'agua', 0) + [58, 116, 175].map(y => H.l(4, y, 304, y, 'lir') + H.l(4, y, 304, y, 'lib pun')).join('')
      + H.r(318, 46, 22, 138, 'piedra') + H.r(308, 66, 10, 42, 'oro', 2) + H.r(308, 125, 10, 42, 'oro', 2), 'agua');
    s += H.f(1 - v.rio, nadador(v.a, 87, 0.95, 'papel', 'phelps') + nadador(v.b, 146, 0.95, 'rojo', 'cavic') + H.t(12, 74, 'Phelps', 's', 'start') + H.t(12, 133, 'Čavić', 's', 'start'), 'dos');
    s += H.r(56, 8, 228, 34, 'negro', 6) + H.f(v.rio > 0.5 ? 0 : 1 - v.t, H.t(170, 31, 'Pekín 2008 · 100 m mariposa', 's hm'), 'tit') + H.f(v.rio > 0.5 ? 0 : v.t, H.t(112, 32, '50.58', 'b ho') + H.t(170, 32, '·', 'b hm') + H.t(228, 32, '50.59', 'b hr'), 'tiempos') + H.f(v.rio > 0.5 ? 1 : 0, H.t(170, 31, 'Río 2016 · tres medallas de plata', 's ho'), 'tit2');
    return s + H.f(v.rio > 0.5 ? 1 : 0, [['Phelps', 66], ['le Clos', 170], ['Cseh', 274]].map(([t, x], i) => H.f(c01(v.m - i), medalla(x, 96, 'gris', `plata${i}`) + H.t(x, 140, t, 's') + H.t(x, 162, '51.14', 'b ho'), `podio${i}`)).join(''), 'rio');
  });

  // El 1 viaja por la tabla de posiciones; arriba, algo que mide eso de ancho.
  const PX = [36, 84, 132, 196, 244, 292], CASAS = ['centenas', 'decenas', 'unidades', 'décimas', 'centésimas', 'milésimas'];
  const VALE = ['100', '10', '1', '0.1', '0.01', '0.001'], COSA = ['ida y vuelta en la piscina', 'un bus grande', 'un paso largo', 'el ancho de una mano', 'el ancho del meñique', 'el grosor de una tarjeta'];
  const mano = xk => H.g(0, 0, 1, H.r(-24, -34, 48, 40, 'piel1', 12) + [-18, -6, 6, 18].map((x, i) => H.r(x - 5.4, [-60, -66, -64, -56][i], 10.8, 34, 'piel1', 5)).join('') + H.p('M22 -20 Q40 -26 40 -40 Q34 -48 28 -38 L18 -28 Z', 'piel1') + H.p('M-14 -18 Q0 -10 14 -20', 'lin'), 0, xk);
  const OBJ = [
    () => H.r(-70, -52, 140, 48, 'agua', 4) + [-40, -28, -16].map(y => H.l(-68, y, 68, y, 'lib pun')).join('') + H.p('M-50 -46 H48 M40 -51 L50 -46 L40 -41 M50 -10 H-48 M-40 -15 L-50 -10 L-40 -5', 'lio fino'),
    () => H.e(0, 0, 66, 4, 'sombra') + H.r(-64, -46, 128, 40, 'oro', 8) + [-54, -34, -14, 6].map(x => H.r(x, -40, 16, 14, 'vidrio', 3)).join('') + H.r(30, -40, 28, 18, 'vidrio', 3) + H.r(-64, -20, 128, 5, 'rojo2') + [-36, 36].map(x => H.c(x, -6, 9, 'pelo') + H.c(x, -6, 4, 'gris')).join(''),
    () => H.e(0, 0, 46, 4, 'sombra') + H.p('M0 -34 L22 -16 L38 -2 M0 -34 L-18 -18 L-38 -2', 'pierna') + H.p('M-9 -32 Q-9 -58 0 -59 Q10 -58 9 -32 Z', 'tela1') + H.c(0, -68, 8, 'piel1') + H.p('M-8 -69 Q-8 -79 1 -78 Q10 -77 8 -68 Q2 -73 -8 -69 Z', 'pelo') + H.p('M4 -52 L18 -44 L22 -52 M-4 -52 L-16 -40', 'pierna'),
    () => H.g(0, -6, 0.98, mano('m')),
    () => H.r(-13, -66, 26, 72, 'piel1', 12) + H.p('M-8 -46 V-54 Q-8 -62 0 -62 Q8 -62 8 -54 V-46 Q0 -42 -8 -46 Z', 'papel') + H.p('M-8 -26 Q0 -22 8 -26 M-8 -21 Q0 -17 8 -21', 'lin') + H.r(6, -58, 5, 60, 'velo', 3),
    () => H.r(-54, -20, 108, 7, 'azul', 1) + H.r(-54, -14, 108, 2, 'velo') + H.p('M-60 6 Q-40 -4 -30 -10 L-22 -12', 'pierna') + H.p('M-60 -44 Q-40 -30 -30 -24 L-22 -22', 'pierna'),
  ];
  M['nr-de-uno'] = {
    alto: 178, v: { k: 0 },
    mandos: { k: { et: 'En qué casilla va el 1', min: 0, max: 5, paso: 1, cara: 'h', en: v => [PX[Math.floor(v.k)] + (PX[Math.ceil(v.k)] - PX[Math.floor(v.k)]) * (v.k % 1), 89], de: x => PX.reduce((m, q, i) => (Math.abs(q - x) < Math.abs(PX[m] - x) ? i : m), 0) } },
    calc: v => ({ k: R(v.k) }),
    dib(v, K, c) {
      const x = M['nr-de-uno'].mandos.k.en(v)[0];
      let s = H.noche(178) + OBJ.map((q, i) => H.f(1 - Math.abs(v.k - i) * 2.2, H.g(170, 76, 0.92, q(), 0, `obj${i}`), `cosa${i}`)).join('');
      s += CASAS.map((t, i) => H.r(PX[i] - 20, 102, 40, 44, i === c.k ? 'gris' : 'gris2', 6) + (i !== c.k && ((i > c.k && i <= 2) || (i < c.k && i >= 2)) ? H.t(PX[i], 139, '0', 'B') : '') + H.t(PX[i], i % 2 ? 174 : 160, t, `s ${i === c.k ? 'ho' : 'hm'}`)).join('') + H.c(164, 142, 3.6, 'oro');
      return s + ti(x, 139, '1', 'B');
    },
    lee: (v, c) => `$${VALE[c.k]}\\ \\text{m}$`, dice: (v, c) => `El 1 en las ${CASAS[c.k]} vale ${VALE[c.k]} m: ${COSA[c.k]}.`,
  };

  // Un segundo como un cuadrado de 100 cuadritos, y el cronómetro al lado.
  const U = 15, QX = 18, QY = 12;
  const cien = (K, c, on = 'fa', suelto = 'fg') => veces(100).map(i => { const col = Math.floor(i / 10), lv = i % 10; return K.r(QX + col * U + 0.7, QY + (9 - lv) * U + 0.7, U - 1.4, U - 1.4, i < c ? (col < Math.floor(c / 10) ? on : suelto) : 'fc', 2); }).join('');
  const reloj = (K, x, y, r, f) => K.r(x - 4, y - r - 10, 8, 8, 'fz', 2) + K.c(x, y, r, 'fc') + K.sec(x, y, r - 5, 90, 90 - 359.9 * c01(f), 'fa') + veces(12).map(i => { const a = i * 30, p = K.at(x, y, r - 1, a), q = K.at(x, y, r - 5, a); return K.l(p[0], p[1], q[0], q[1], 'lm'); }).join('') + K.c(x, y, 2.6, 'fk');
  const enCien = c => { const q = Math.min(9, Math.floor(c / 10 + 1e-9)); return [QX + q * U + U / 2, QY + 10 * U - (c - q * 10) * U]; };
  const deCien = (x, y) => Math.max(0, Math.min(9, Math.floor((x - QX) / U))) * 10 + Math.max(0, Math.min(10, R((QY + 10 * U - y) / U)));
  M['nr-de-segundo'] = {
    alto: 176, v: { c: 0 },
    mandos: { c: { et: 'Cuadritos pintados', min: 0, max: 100, paso: 1, cara: 'xy', en: v => enCien(v.c), de: deCien } },
    calc: v => ({ d: Math.floor(R(v.c) / 10), s: R(v.c) % 10 }),
    dib: (v, K, c) => cien(K, R(v.c)) + reloj(K, 258, 62, 36, v.c / 100) + K.t(258, 128, `${c.d} ${c.d === 1 ? 'columna' : 'columnas'}`, 'ta') + K.t(258, 150, `${c.s} ${c.s === 1 ? 'suelto' : 'sueltos'}`, 'tg'),
    lee: v => `$${(R(v.c) / 100).toFixed(2)}\\ \\text{s}$`,
    dice: (v, c) => `${c.d} ${c.d === 1 ? 'décima' : 'décimas'} y ${c.s} ${c.s === 1 ? 'centésima' : 'centésimas'}: ${R(v.c)} de los 100 cuadritos.`,
  };

  // El tablero con sus casillas: −1 es una casilla apagada.
  const TX = [44, 100, 172, 234, 296], TN = ['decenas', 'unidades', 'décimas', 'centésimas', 'milésimas'];
  M['nr-de-tablero'] = relato(170, { a: 5, b: 0, d: -1, c: -1, m: -1, on: -1, q: 0 }, v => {
    const d = [v.a, v.b, v.d, v.c, v.m].map(R), on = R(v.on), q = ['Phelps, 2008', 'Larsson, 1972 (y 4 minutos)', 'McKee, 1972 (y 4 minutos)', 'cinco milésimas'][R(v.q)];
    return H.noche(170) + H.r(10, 34, 320, 82, 'negro', 10) + H.t(170, 22, q, 'ho') + d.map((n, i) => H.r(TX[i] - 23, 46, 46, 58, i === on ? 'gris2' : 'cielo', 8) + H.f(n >= 0 ? 1 : 0, H.t(TX[i], 85, Math.max(0, n), `B ${i === on ? 'ho' : 'ha'}`), `n${i}`) + H.t(TX[i], i % 2 ? 153 : 136, TN[i], `s ${i === on ? 'ho' : 'hm'}`)).join('') + H.c(136, 98, 4.4, 'oro');
  });

  // Una recta de un segundo y, debajo, la lupa sobre una décima. a: qué décima; k: rayita de la lupa.
  M['nr-de-lupa'] = {
    alto: 178, v: { s: 50, a: 5, k: 0, z: 1, p: 0 },
    mandos: { k: { et: 'Dónde va el punto', min: 0, max: 10, paso: 1, cara: 'h', en: v => [40 + v.k * 26, 126], de: x => (x - 40) / 26 } },
    calc: v => ({ x: (R(v.s * 100) + v.a * 10 + R(v.k)) / 100 }),
    dib(v, K) {
      const X = t => 34 + t * 27.2, i = v.a, dos = K.c(X(i + 0.8), 34, 4.5, 'fA') + K.c(X(i + 0.9), 34, 4.5, 'fF');
      let s = K.l(X(0), 34, X(10), 34, 'gr') + veces(11).map(j => K.l(X(j), j % 5 ? 28 : 24, X(j), j % 5 ? 40 : 44, 'lm')).join('') + K.t(X(0), 62, v.s, 'ta') + K.t(X(10), 62, v.s + 1, 'ta') + K.f(v.p, dos);
      s += K.f(v.z, K.p([[X(i), 46], [X(i + 1), 46], [326, 82], [14, 82]], 'fa sn') + K.r(14, 82, 312, 90, 'fc', 14) + K.l(40, 126, 300, 126, 'gr') + veces(11).map(j => K.l(40 + j * 26, j % 5 ? 119 : 115, 40 + j * 26, j % 5 ? 133 : 137, 'lm')).join('')
        + K.t(44, 160, `${v.s}.${i}0`, 'ta') + K.t(296, 160, `${v.s}.${i + 1}0`, 'ta') + K.f(v.p, K.c(248, 126, 7, 'fA') + K.c(274, 126, 7, 'fF') + K.t(236, 104, 'Phelps', 's ta') + K.t(286, 104, 'Čavić', 's tf')));
      return s;
    },
    lee: (v, c) => (v.p ? '' : `$${c.x.toFixed(2)}$`), dice: (v, c) => `${R(v.k)} ${R(v.k) === 1 ? 'rayita' : 'rayitas'} después de ${v.s}.${v.a}0: el punto marca ${c.x.toFixed(2)}.`,
  };

  // Dos manos junto a la regla: cada centímetro, 10 rayitas. (x, y) es la punta del dedo.
  const RX = t => 18 + t * 38;
  const dedo = (x, y, tela, xk) => H.g(x, y, 1, H.r(Math.max(-150, 1 - x), -11, Math.max(8, Math.min(92, x - 59)), 24, tela, 4) + H.r(-66, -13, 40, 28, 'piel1', 10) + H.r(-34, -7, 34, 12, 'piel1', 6) + H.p('M-9 -5 H-3 Q0 -1 -3 3 H-9 Z', 'papel') + H.r(-40, 5, 20, 9, 'piel3', 4), 0, xk);
  M['nr-de-regla'] = {
    alto: 176, v: { a: 3.4, b: 5.3, f: 1, r: 1, g: 1 },
    mandos: { b: { et: 'Dónde llega el dedo de Phelps', min: 1, max: 8, paso: 0.1, cara: 'h', en: v => [RX(v.b) - 34, 96], de: x => (x + 34 - 18) / 38 } },
    calc: v => ({ d: R((v.b - v.a) * 10) / 10 }),
    dib: v => H.r(0, 0, 340, 176, 'agua2', 14) + H.f(v.f, dedo(RX(v.a), 48, 'rojo2', 'mc') + H.l(RX(v.a), 52, RX(v.a), 122, 'lib pun'), 'uno') + H.f(v.g, dedo(RX(v.b), 96, 'azul', 'mp') + H.l(RX(v.b), 100, RX(v.b), 122, 'lib pun'), 'otro')
      + H.r(8, 122, 324, 46, 'oro', 4) + veces(81).map(i => H.l(RX(i / 10), 122, RX(i / 10), i % 10 ? (i % 5 ? 129 : 134) : 139, 'lig fino')).join('') + veces(9).map(i => ti(RX(i), 156, i, '')).join(''),
    lee: (v, c) => `$${v.b.toFixed(1)} - ${v.a.toFixed(1)} = ${c.d.toFixed(1)}\\ \\text{cm}$`, dice: (v, c) => (c.d < 0 ? 'Todavía va atrás del dedo de Čavić.' : `Entre los dos dedos hay ${R(c.d * 10)} rayitas: ${c.d.toFixed(1)} cm.`),
  };

  // Dos tiras de centésimas para comparar. e: entero de adelante; cero: ya se completó con ceros.
  const BX = c => 20 + c * 4.7;
  M['nr-de-tiras'] = {
    alto: 166, v: { a: 40, b: 39, e: 50, cero: 1, na: 'Crocker', nb: 'Schooling', ta: '4', fin: 0 },
    mandos: { b: { et: 'Cuántas centésimas', min: 0, max: 60, paso: 1, cara: 'h', en: v => [BX(v.b), 122], de: x => (x - 20) / 4.7 } },
    calc: v => ({ b: R(v.b) }),
    dib(v, K) {
      const tira = (y, n, cls) => K.r(20, y, 282, 30, 'fc', 4) + veces(6).map(i => { const w = Math.max(0, Math.min(10, n - i * 10)); return w > 0.05 ? K.r(BX(i * 10) + 0.8, y + 1, w * 4.7 - 1.6, 28, cls, 3) : ''; }).join('');
      const A = `${v.e}.${v.cero > 0.5 ? String(v.a).padStart(2, '0') : v.ta}`;
      return K.t(20, 24, v.na, 's tm', 'start') + K.t(302, 24, A, 'b ta', 'end') + tira(34, v.a, 'fa') + K.t(20, 98, v.nb, 's tm', 'start') + K.t(302, 98, `${v.e}.${String(R(v.b)).padStart(2, '0')}`, 'b tg', 'end') + tira(107, v.b, 'fg') + K.f(v.fin, K.l(BX(v.a), 30, BX(v.a), 148, 'lo d'));
    },
    lee: (v, c) => `$${v.e}.${String(c.b).padStart(2, '0')} ${c.b === v.a ? '=' : c.b < v.a ? '<' : '>'} ${v.e}.${v.ta}$`,
    dice: (v, c) => `${c.b} ${c.b === 1 ? 'centésima' : 'centésimas'} contra ${v.a}: ${c.b === v.a ? 'miden lo mismo' : c.b < v.a ? 'la de abajo es menor' : 'la de abajo es mayor'}.`,
  };

  // Del disparo al salto: una recta de 0 a 1 con marcas de 0.05 y el nadador en el poyete.
  M['nr-de-salida'] = {
    alto: 166, v: { k: 0 },
    mandos: { k: { et: 'Cuándo salta', min: 0, max: 20, paso: 1, cara: 'h', en: v => [30 + v.k * 14, 122], de: x => (x - 30) / 14 } },
    calc: v => ({ t: R(v.k) * 5 / 100 }),
    dib: v => H.noche(166) + H.r(150, 74, 190, 24, 'agua', 0) + H.r(96, 60, 54, 38, 'piedra', 2) + H.r(110, 52, 36, 9, 'papel', 2)
      + H.g(134, 52, 0.82, H.p('M-6 -26 L6 -14 L0 0 M-6 -26 L-14 -12 L-10 0', 'pierna') + H.p('M-12 -22 Q-8 -42 14 -42 Q20 -36 14 -30 L-2 -20 Z', 'piel1') + H.r(-14, -28, 14, 9, 'pelo', 4) + H.p('M12 -36 L20 -20 L18 -4', 'pierna') + H.c(22, -40, 8, 'papel'), v.k * 0.9, 'salta')
      + H.g(44, 80, 1, H.p('M-14 -10 H14 V-2 H0 L-4 12 H-12 L-10 -2 H-14 Z', 'gris') + H.c(20, -7, 4 + 0.2 * v.k, 'fuego'), 0, 'pistola') + H.l(30, 122, 310, 122, 'lib') + veces(21).map(i => H.l(30 + i * 14, i % 10 ? 117 : 113, 30 + i * 14, i % 10 ? 127 : 131, 'li')).join('') + H.t(30, 154, '0', 'hm') + H.t(170, 154, '0.5', 'hm') + H.t(310, 154, '1', 'hm'),
    lee: (v, c) => `$${c.t.toFixed(2)}\\ \\text{s}$`, dice: (v, c) => `${R(v.k)} ${R(v.k) === 1 ? 'marca' : 'marcas'} de 0.05: van ${c.t.toFixed(2)} segundos desde el disparo.`,
  };

  // Redondear: el número es una bola en una loma entre dos marcas y rueda a la más cercana.
  const LY = k => 100 - 52 * Math.sin(Math.PI * k / 10), LX = k => 34 + k * 27.2;
  M['nr-de-loma'] = {
    alto: 160, v: { e: 31.98, u: 3, k: 1, cae: 0, mano: 0, luz: 1 },
    mandos: { k: { et: 'Dónde está el número', min: 0, max: 10, paso: 1, cara: 'h', en: v => [LX(v.k), LY(v.k) - 12], de: x => (x - 34) / 27.2 } },
    calc: v => { const p = 10 ** v.u, n = R(v.e * p) + R(v.k); return { n: (n / p).toFixed(v.u), r: ((R(v.e * p) + (R(v.k) >= 5 ? 10 : 0)) / p).toFixed(v.u - 1), sube: R(v.k) >= 5 }; },
    dib(v, K, c) {
      const ini = (v.e).toFixed(v.u - 1), fin = (v.e + 10 / 10 ** v.u).toFixed(v.u - 1), k = v.k + ((v.k >= 4.99 ? 10 : 0) - v.k) * v.cae, pts = veces(41).map(i => [LX(i / 4), LY(i / 4)]);
      return K.p([[LX(0), 118], ...pts, [LX(10), 118]], 'fc') + K.pl(pts, 'gr') + K.l(LX(5), LY(5), LX(5), 118, 'lm d') + veces(11).map(i => K.l(LX(i), 118, LX(i), i % 5 ? 124 : 129, 'lm')).join('') + K.l(LX(0), 118, LX(10), 118, 'lm')
        + K.t(46, 150, ini, `b ${v.luz && !c.sube ? 'to' : 'tm'}`) + K.t(294, 150, fin, `b ${v.luz && c.sube ? 'to' : 'tm'}`) + K.t(170, 146, 'la mitad', 's tm') + (v.mano ? '' : K.c(LX(k), LY(k) - 10, 10, 'fA'));
    },
    lee: (v, c) => `$${c.n} \\approx ${c.r}$`, dice: (v, c) => (c.sube ? `${R(v.k) === 9 ? 'Le falta 1 rayita' : `Le faltan ${10 - R(v.k)} rayitas`} para la marca de arriba: sube a ${c.r}.` : `Está a ${R(v.k)} ${R(v.k) === 1 ? 'rayita' : 'rayitas'} de la marca de abajo: baja a ${c.r}.`),
  };

  // Salto triple de Londres 2012: la huella en la arena. c: centímetros desde 14.70 m.
  const SX = c => 35 + c * 9;
  const bandera = (x, y, t, m, cls, xk) => H.g(x, 122, 1, H.l(0, 0, 0, y - 122, 'lib fino') + H.p(`M0 ${y - 122} L16 ${y - 116} L0 ${y - 110} Z`, cls), 0, xk) + H.t(x, y - 18, t, 's') + H.t(x, y - 4, m, 's ho');
  M['nr-de-arena'] = {
    alto: 172, v: { c: 0 },
    mandos: { c: { et: 'Dónde cae Caterine', min: 0, max: 30, paso: 1, cara: 'h', en: v => [SX(v.c), 122], de: x => (x - 35) / 9 } },
    calc: v => ({ m: (14.7 + R(v.c) / 100).toFixed(2), p: R(v.c) > 28 ? 'oro' : R(v.c) > 9 ? 'plata' : 'bronce' }),
    dib: v => H.noche(172) + H.suelo(104, 172, 'barro') + H.r(0, 104, 340, 4, 'barro2') + bandera(SX(9), 52, 'Saladukha', '14.79', 'azul', 'b1') + bandera(SX(28), 52, 'Rypakova', '14.98', 'oro', 'b2')
      + H.g(SX(v.c), 108, 0.78, H.p('M0 0 L-16 -16 L-30 -10 M-2 4 L-18 -10 L-30 -8', 'pierna') + H.p('M-40 -8 Q-42 -36 -30 -38 Q-20 -34 -22 -8 Z', 'oro') + H.p('M-28 -32 L-12 -30 L0 -22', 'pierna') + H.c(-28, -47, 8, 'piel2') + H.p('M-36 -47 Q-37 -58 -28 -57 Q-19 -56 -20 -49 Q-28 -53 -36 -47 Z', 'pelo'), 0, 'caterine')
      + veces(31).map(i => H.l(SX(i), 134, SX(i), i % 10 ? 140 : 146, 'lig fino')).join('') + [0, 10, 20, 30].map(i => ti(SX(i) + (i ? i === 30 ? -8 : 0 : 8), 162, (14.7 + i / 100).toFixed(2), 's')).join(''),
    lee: (v, c) => `$${c.m}\\ \\text{m}$`, dice: (v, c) => `Con ${c.m} m, la medalla sería de ${c.p}.`,
  };

  const vista = (x, y, s, cuerpo, xk) => H.g(x, y, s, cuerpo, 0, xk);
  M['nr-de-v1'] = hisVueltas([
    () => vista(210, 92, 1.25, H.e(0, 0, 30, 36, 'pelo') + H.e(0, -34, 7, 6, 'piel1') + H.e(-32, 0, 6, 10, 'piel1') + H.e(32, 0, 6, 10, 'piel1') + H.p('M-14 -26 Q0 -10 14 -26', 'lin'), 'cabeza') + H.r(24, 74, 26, 36, 'gris', 4) + H.p('M50 80 L68 66 V118 L50 104 Z', 'gris2')
      + [86, 104, 122].map((x, i) => H.p(`M${x} ${74 - i * 6} Q${x + 12 + i * 2} 92 ${x} ${110 + i * 6}`, 'lia')).join('') + H.t(148, 160, 'llega primero', 's ho') + H.t(272, 160, 'llega después', 's hm'),
    () => vista(176, 88, 1.5, H.p('M-22 -4 Q-54 -38 -48 -44 Q-24 -42 -6 -10 Z', 'ala') + H.p('M-16 -8 Q-20 -46 -10 -50 Q6 -36 2 -8 Z', 'ala') + H.p('M22 -8 Q30 -20 40 -14 Q46 -9 40 -4 Q34 4 22 12 Q0 24 -26 14 L-52 26 L-44 10 Q-20 -6 22 -8 Z', 'verde') + H.p('M34 -2 Q24 8 6 16 Q18 2 30 -4 Z', 'rojo') + H.p('M44 -10 L78 -14', 'lig') + H.c(37, -11, 2.2, 'negro') + H.c(36.4, -11.6, 0.8, 'blanco'), 'colibri') + vista(312, 70, 1, H.e(0, -9, 7, 9, 'rojo') + H.e(9, 0, 9, 7, 'rojo') + H.e(0, 9, 7, 9, 'rojo') + H.c(-2, 0, 6, 'oro') + H.p('M4 8 Q10 40 0 90', 'liv'), 'flor'),
    () => vista(170, 92, 1.1, H.r(-104, -22, 176, 44, 'papel', 20) + H.r(-88, -14, 74, 28, 'verde', 5) + H.c(10, 0, 9, 'azul') + H.p('M72 -10 L100 -5 Q108 0 100 5 L72 10 Z', 'gris') + H.r(-100, 10, 168, 8, 'velo', 4), 'termo') + ti(114, 99, '37.4', 'b'),
  ]);

  xpNarra('ari-decimales-1', {
    historia: simMira('nr-de-pool', 'Esta es la historia de una medalla de oro que se ganó por **casi nada**.', {}, [
      ['Pekín, 16 de agosto de 2008. Final de los 100 metros mariposa: ida y vuelta en la piscina.', {}],
      ['A mitad de camino, Michael Phelps va de séptimo. Adelante nada Milorad Čavić.', { a: 168, b: 214 }],
      ['Llega la pared. Čavić se desliza con los brazos estirados; Phelps da media brazada más.', { a: 268, b: 290 }],
      ['Los dos tocan casi juntos. A simple vista, muchos juraron que ganó Čavić.', { a: 306, b: 305 }],
      ['El tablero dijo otra cosa: 50.58 contra 50.59. ¿Qué tan poco es esa diferencia?', { t: 1 }],
    ], 'El oro se decidió en la **segunda cifra** después del punto.'),
    recuerda: xpLazo('ari-operar-1', simHaz('nr-de-uno', 'Cada casilla vale **diez veces menos** que la de su izquierda. Baja el 1 desde los 100 m de la carrera hasta **un metro**.',
      { v: { k: 0 }, hasta: c => c.k === 2, sol: { k: 2 }, predice: { q: '¿Cuántas casillas baja?', ops: ['Una', 'Dos', 'Cien'], bien: 1, porque: 'Entre 10 da 10 m y otra vez entre 10 da 1 m. ¿Y si seguimos bajando?' } }, 'A la derecha del 1 todavía caben más casillas: ahí empiezan los decimales.')),
    ideas: [
      ['Partir un segundo', ['de-cuadrado-cien'],
        simMira('nr-de-segundo', 'Para ver esa diferencia hay que **partir un segundo**. El cuadrado completo es 1 segundo.', { c: 0 }, [
          ['Un segundo entero: lo que tardas en decir «mil uno».', { c: 100 }, '$1\\ \\text{s}$'],
          ['Pártelo en 10 columnas iguales. Cada una es una **décima**.', { c: 10 }, '$0.1$'],
          ['Parte cada columna en 10: salen 100 cuadritos. Uno solo es una **centésima**.', { c: 1 }, '$0.01$'],
          ['Un parpadeo dura cerca de dos décimas: veinte cuadritos.', { c: 20 }, '$0.2 = 0.20$'],
          ['Y Phelps ganó por esto: un cuadrito.', { c: 1 }, '$50.58 \\quad 50.59$'],
        ], 'Una **décima** es 0.1; una **centésima**, 0.01.'),
        simHaz('nr-de-segundo', 'Phelps tardó 50 segundos enteros y un pedazo. Pinta ese pedazo: **0.58**.',
          { v: { c: 0 }, hasta: (c, v) => v.c === 58, sol: { c: 58 }, predice: { q: '¿Cuántas columnas se llenan?', ops: ['58', '8', '5'], bien: 2, porque: 'El 5 cuenta décimas: 5 columnas. El 8 cuenta centésimas: 8 cuadritos sueltos.' } }, '0.58 son 5 décimas y 8 centésimas: 58 cuadritos de 100.')],
      ['Cada cifra, su casilla', ['de-tabla-posicion'],
        simMira('nr-de-tablero', 'En el tablero, el **lugar** de una cifra dice cuánto vale. El punto separa enteros y partes.', {}, [
          ['A la izquierda del punto van los segundos enteros: 50.', { on: 1 }],
          ['A la derecha, primero las décimas y después las centésimas.', { d: 5, c: 8, on: 3 }, '$50.58$'],
          ['Múnich, 1972: otra final se midió partiendo la centésima en diez. Son las **milésimas**.', { a: 3, b: 1, d: 9, c: 8, m: 1, on: 4, q: 1 }, '$31.981$'],
          ['Se lee «31 enteros y 983 milésimas»: solo dos milésimas más que el ganador.', { m: 3, q: 2 }, '$31.983$'],
          ['Una casilla vacía lleva 0 para que las demás no se corran.', { a: 0, b: 0, d: 0, c: 0, m: 5, q: 3 }, '$0.005$'],
        ], 'Después del punto: décimas, centésimas, milésimas. La casilla vacía lleva **0**.'),
        simHaz('nr-de-uno', 'Sigue bajando el 1: pasa el punto y llévalo hasta que valga **una milésima** de metro.',
          { v: { k: 2 }, hasta: c => c.k === 5, sol: { k: 5 }, predice: { q: '¿Cómo se escribirá?', ops: ['0.01', '0.001', '0.0001'], bien: 1, porque: 'La milésima es la tercera casilla después del punto; las otras dos llevan 0.' } }, 'Un metro tiene 1000 milésimas: son los milímetros de la regla.'),
        xpHaz('casillas', 'Escribe con cifras **ocho enteros y treinta y dos milésimas**. ¿Qué va en cada casilla?',
          { filas: [{ tex: '$\\text{décimas}$', r: '0' }, { tex: '$\\text{centésimas}$', r: '3' }, { tex: '$\\text{milésimas}$', r: '2' }], fichas: ['3', '2', '0', '8'], pista: 'La última cifra del 32 tiene que quedar en las milésimas, la tercera casilla.' }, '32 milésimas ocupan tres casillas: 8.032.')],
      ['La lupa y la regla', ['regla-mide', 'de-zoom-recta'],
        simMira('nr-de-lupa', 'En una recta, Phelps y Čavić parecen **el mismo punto**. Hace falta una lupa.', { z: 0, p: 0 }, [
          ['La recta va de 50 a 51 segundos. Cada rayita es una décima.', {}],
          ['Los dos caen entre 50.5 y 50.6. Así no se distinguen.', { p: 1 }],
          ['La lupa abre ese tramo y lo parte otra vez en 10: ahora cada rayita es una centésima.', { z: 1 }],
          ['Phelps queda 8 rayitas después de 50.50, y Čavić, 9.', {}, '$50.58 < 50.59$'],
          ['Otra lupa daría milésimas. Cada lupa agrega una cifra.', {}],
        ], 'Cada **lupa** agrega una cifra al número.'),
        simHaz('nr-de-lupa', 'La lupa abre ahora de 51.1 a 51.2. Pon el tiempo del bronce, Andrew Lauterstein: **51.12**.',
          { v: { s: 51, a: 1, k: 0, z: 1, p: 0 }, hasta: (c, v) => v.k === 2, sol: { k: 2 }, predice: { q: '¿Cuántas rayitas después de 51.10?', ops: ['12', '2', '1'], bien: 1, porque: 'Cada rayita es una centésima: de 51.10 a 51.12 van dos.' } }, 'El cuarto llegó en 51.13. ¡El bronce también se ganó por una centésima!'),
        simMira('nr-de-regla', 'Una **regla** es una recta de verdad. Midamos la distancia entre dos dedos.', { a: 3.4, b: 5.3, f: 0, g: 0 }, [
          ['Cada número es un centímetro, partido en 10 rayitas: los milímetros.', {}],
          ['Este dedo está 4 rayitas después del 3.', { f: 1 }, '$3.4\\ \\text{cm}$'],
          ['El otro, 3 rayitas después del 5.', { g: 1 }, '$5.3\\ \\text{cm}$'],
          ['Ninguno está en el cero. La distancia es donde termina menos donde empieza.', {}, '$5.3 - 3.4 = 1.9$'],
          ['Casi dos centímetros: eso avanzaba Phelps en una centésima de segundo.', { b: 5.4 }],
        ], 'Largo = **final** menos **inicio**.'),
        simHaz('nr-de-regla', 'Ahora un dedo está en 3.7 cm. Mueve el de Phelps hasta que vaya **2.0 cm** adelante.',
          { v: { a: 3.7, b: 2.5 }, hasta: c => c.d === 2, sol: { b: 5.7 }, predice: { q: '¿En qué marca queda?', ops: ['En 2.0', 'En 3.9', 'En 5.7'], bien: 2, porque: 'La regla no empieza en el dedo: hay que contar 2 cm desde 3.7.' } }, 'Lo que se lee en la regla es el lugar; el largo es la diferencia.')],
      ['Cuál es menor', ['cuelga-decimales', 'de-compara-decimales'],
        simMira('nr-de-tiras', 'En la piscina gana el tiempo **menor**. Ian Crocker nadó una vez en 50.4 y Joseph Schooling, en 50.39.', { a: 0, b: 0, cero: 0 }, [
          ['¿Quién fue más rápido? El 39 parece mucho más que el 4.', { a: 40 }],
          ['Pero 4 son décimas y 39 son centésimas: pedazos de distinto tamaño.', { b: 39 }],
          ['Un 0 al final no cambia nada: 50.4 es lo mismo que 50.40.', { cero: 1 }, '$50.4 = 50.40$'],
          ['Ahora sí: 40 centésimas contra 39. Schooling, por una sola.', { fin: 1 }, '$50.39 < 50.40$'],
          ['El signo abre la boca hacia el mayor y apunta al menor.', {}, '$50.40 > 50.39$'],
        ], 'Para comparar, completa con **ceros** hasta tener las mismas cifras después del punto.'),
        xpLazo('ari-fracciones-2', simHaz('nr-de-tiras', 'Dos fracciones distintas pueden valer igual: $\\tfrac{4}{10} = \\tfrac{?}{100}$. Alarga la tira de abajo hasta **igualar** 0.4.',
          { v: { a: 40, b: 4, e: 0, cero: 0, na: '4 décimas', nb: 'centésimas' }, hasta: c => c.b === 40, sol: { b: 40 }, predice: { q: '¿Cuántas centésimas hacen falta?', ops: ['4', '40', '400'], bien: 1, porque: 'Cada décima tiene 10 centésimas: 4 décimas son 40. Por eso 0.4 = 0.40.' } }, '0.4 y 0.40 son dos nombres de la misma cantidad; 0.04 es diez veces menor.')),
        xpLazo('ari-operar-4', simHaz('nr-de-salida', 'Suena el disparo y un nadador tarda **0.8 s** en saltar. Cada marca vale 0.05. Márcalo.',
          { hasta: (c, v) => v.k === 16, sol: { k: 16 }, predice: { q: '¿Cuántas marcas son?', ops: ['8', '16', '80'], bien: 1, porque: '0.8 son 80 centésimas, y 80 entre 5 da 16 marcas.' } }, 'Escrito como 0.80 se ve cuántas marcas de 5 centésimas caben.'))],
      ['Redondear', ['de-redondea-marca'],
        simMira('nr-de-loma', '**Redondear** es cambiar un número por la marca más cercana. Piensa en una bola sobre una loma.', { k: 1 }, [
          ['En 1972 ganó el que marcó 31.981. Está a una rayita de 31.98.', {}],
          ['Si solo se escriben centésimas, rueda hasta ahí.', { cae: 1 }, '$31.981 \\approx 31.98$'],
          ['El segundo, con 31.983, rueda al mismo lugar: habrían empatado.', { k: 3, cae: 1 }, '$31.983 \\approx 31.98$'],
          ['Justo en la mitad, la costumbre es subir.', { k: 5, cae: 0 }, '$31.985 \\approx 31.99$'],
          ['Atajo: mira la cifra que sigue. De 5 en adelante, sube.', { k: 8 }, '$31.988 \\approx 31.99$'],
        ], 'Mira la cifra que sigue: de 0 a 4 baja, de 5 a 9 **sube**. El signo ≈ dice «casi igual».'),
        xpLazo('ari-operar-1', simHaz('nr-de-loma', 'Ahora **a las décimas**, entre 51.1 y 51.2. Busca el tiempo más lento que todavía redondea a **51.1**.',
          { v: { e: 51.1, u: 2, k: 9, mano: 1, luz: 1 }, hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: '¿Cuál será?', ops: ['51.15', '51.11', '51.14'], bien: 2, porque: 'En 51.15 está la mitad y ya sube. El último que baja es 51.14.' } }, 'Guarda ese 51.14: va a volver al final de la historia.'))],
    ],
    aparece: simMira('nr-de-v1', 'Partir en décimas, centésimas y milésimas pasa también **dentro de tu cabeza**.', {}, [
      ['Un sonido llega a un oído antes que al otro, por menos de una milésima de segundo.', {}, '$0.0006\\ \\text{s}$'],
      ['Con esa diferencia, tu cerebro sabe de qué lado viene.', {}],
      ['Un colibrí sube y baja las alas en unas dos centésimas. Colombia es el país con más especies.', { s: 1 }, '$0.02\\ \\text{s}$'],
      ['Y en un termómetro, unas décimas separan estar bien de tener fiebre.', { s: 2 }, '$37.4 < 38$'],
    ], 'Donde algo se mide con cuidado, aparecen decimales.'),
    error: simHaz('nr-de-tiras', 'Error común: creer que 0.25 le gana a 0.3 «porque 25 es más que 3». Busca lo **mínimo** en centésimas que sí pasa de 0.3.',
      { v: { a: 30, b: 25, e: 0, cero: 0, ta: '3', na: '3 décimas', nb: 'centésimas' }, hasta: c => c.b === 31, sol: { b: 31 }, predice: { q: '¿Cuál es?', ops: ['0.26', '0.31', '0.4'], bien: 1, porque: '0.3 son 30 centésimas: 26 no alcanza y 31 es la primera que pasa.' } }, 'Más cifras no es más grande: primero iguala las cifras después del punto.'),
    problema: simHaz('nr-de-arena', 'Londres, 2012: en salto triple gana quien llega **más lejos**. La colombiana Caterine Ibargüen saltó **14.8 m**. Pon su marca.',
      { hasta: (c, v) => v.c === 10, sol: { c: 10 }, predice: { q: '¿Qué medalla ganó?', ops: ['Oro', 'Plata', 'Bronce'], bien: 1, porque: '14.80 pasa a 14.79 por una centésima de metro: un centímetro.' } }, '14.8 = 14.80, y 14.80 > 14.79. Cuatro años después, en Río, ganó el oro.'),
    final: simMira('nr-de-pool', 'Vuelve a **Pekín**. Ya sabes qué tan poco es la diferencia.', { a: 306, b: 303, t: 1 }, [
      ['Entre 50.58 y 50.59 hay una centésima: un cuadrito de los cien de un segundo.', {}, '$0.01\\ \\text{s}$'],
      ['En ese cuadrito, un nadador así avanza unos dos centímetros: el ancho de un pulgar.', { b: 296 }],
      ['Río, 2016, la misma prueba. Phelps llega segundo, con 51.14.', { rio: 1, m: 1 }, '$51.14\\ \\text{s}$'],
      ['Otros dos marcan 51.14. Como la natación ya no usa milésimas, reparten tres platas.', { rio: 1, m: 3 }, '$51.14 = 51.14 = 51.14$'],
      ['Una centésima da un oro. Y si nadie la saca, tres personas comparten el podio.', { rio: 0, a: 306, b: 303 }],
    ], 'Una cifra más puede decidir una medalla; una cifra menos, volverla un empate.'),
    cierre: 'Después del punto van décimas, centésimas y milésimas; para comparar, se completa con ceros.',
  });

  // ================================================================================== 2 · el gas escondido (Rayleigh, 1892–1894)
  // Balanza de dos platos: `a` es la inclinación en grados (positiva: baja la izquierda). Cada carga se dibuja con su base en (0, 0).
  const balanza = (cx, y, a, izq, der) => {
    const g = a * Math.PI / 180, L = 92, p = s => [cx + s * L * Math.cos(g), y - s * L * Math.sin(g)];
    const plato = (q, cosa, xk) => H.g(q[0], q[1] + 74, 1, H.l(0, -74, -30, 0, 'lig fino') + H.l(0, -74, 30, 0, 'lig fino') + cosa + H.p('M-34 0 H34 Q28 9 0 9 Q-28 9 -34 0 Z', 'oro'), 0, xk);
    const A = p(-1), B = p(1);
    return H.r(cx - 3, y, 6, 96, 'barro2') + H.p(`M${cx - 26} ${y + 104} Q${cx} ${y + 84} ${cx + 26} ${y + 104} Z`, 'barro2') + plato(A, izq, 'plato1') + plato(B, der, 'plato2')
      + H.p(`M${A[0]} ${A[1]} L${B[0]} ${B[1]}`, 'lio grueso') + H.c(cx, y, 5, 'oro');
  };
  const globo = (cls, lleno) => H.r(-4, -58, 8, 14, 'gris') + H.c(0, -24, 22, 'vidrio') + H.c(0, -24, 19.5, 'cielo') + H.c(0, -24, 19.5 * c01(lleno), cls) + H.e(-8, -32, 4, 7, 'brillo');
  M['nr-de-rayleigh'] = relato(184, { a: 0, l: 0, k: 0, n: 0, fin: 0, b: 0, cav: 0 }, v => H.noche(184) + H.suelo(150, 184, 'barro') + H.r(0, 150, 340, 5, 'barro2')
    + H.f(1 - v.fin, balanza(176, 44, v.a, globo('azul', v.l), globo('lima', v.k)) + H.f(v.l, ti(84, 172, 'del aire', 's') + H.t(84, 20, '2.3102 g', 'b ha')) + H.f(v.k, ti(264, 172, 'de compuestos', 's') + H.t(268, 20, '2.2990 g', 'b hl')), 'pesan')
    + H.persona(24, 152, 0.92, { tela: 3, pelo: 'corto', mano: [18, -44] })
    + H.f(v.n * (1 - v.fin), H.r(132, 108, 88, 46, 'papel', 3) + [118, 126, 134].map(y => H.l(140, y, 212, y, 'lin fino')).join('') + ti(176, 148, '¿por qué?', 's'), 'carta')
    + H.f(v.fin, H.persona(312, 152, 0.92, { tela: 1, pelo: 'barba', mano: [-18, -40] }).replace('data-xk="persona"', 'data-xk="ramsay"') + H.r(92, 104, 156, 18, 'vidrio', 9) + H.r(128, 106, 64, 14, 'gris', 6) + H.r(244, 100, 4, 50, 'gris2') + H.r(92, 100, 4, 50, 'gris2')
      + H.p('M150 148 Q142 134 156 124 Q156 134 166 128 Q178 140 168 148 Z', 'fuego') + H.r(150, 146, 20, 5, 'gris2') + H.f(v.b, H.t(20, 30, v.cav > 0.5 ? '1785 · Cavendish' : '1894 · Rayleigh y Ramsay', 's hm', 'start') + H.r(146, 34, 48, 58, 'vidrio', 12) + H.r(146, 70, 48, 22, 'agua', 8) + H.c(170, 56, 9 - 4 * v.cav, 'oro') + H.c(167, 53, 2, 'brillo') + H.t(206, 60, v.cav > 0.5 ? '¿qué es?' : 'argón', 'b ho', 'start')), 'horno'));

  // La balanza con pesas de una décima: d pesas en el plato de la derecha, que ya tiene dos de un gramo.
  M['nr-de-pesas'] = {
    alto: 184, v: { d: 0, m: 23 },
    mandos: { d: { et: 'Pesas de una décima', min: 0, max: 6, paso: 1, cara: 'h', en: v => [70 + v.d * 38, 166], de: x => (x - 70) / 38 } },
    calc: v => ({ t: 20 + R(v.d), dif: v.m - 20 - v.d }),
    dib: (v, K, c) => H.noche(184) + balanza(170, 34, Math.max(-7, Math.min(7, c.dif * 2)), globo('azul', 1), [-18, 0].map((x, i) => H.r(x, -24, 16, 24, 'gris', 3) + ti(x + 8, -8, '1', 's b')).join('') + veces(6).map(i => H.r(18, -8 - i * 8, 12, 7 * c01(v.d - i), 'oro', 2)).join(''))
      + H.t(78, 20, `${(v.m / 10).toFixed(1)} g`, 'b ha') + H.r(30, 152, 280, 28, 'barro2', 6) + veces(6).map(i => H.f(1 - c01(v.d - i), H.r(83 + i * 38, 160, 12, 12, 'oro', 2))).join('') + H.t(306, 146, 'pesas de 0.1 g', 's ho', 'end'),
    lee: (v, c) => `$${(c.t / 10).toFixed(1)}\\ \\text{g}$`, dice: (v, c) => `2 gramos y ${R(v.d)} ${R(v.d) === 1 ? 'décima' : 'décimas'}: ${c.t < v.m ? 'todavía pesa más el globo' : c.t > v.m ? 'ahora pesan más las pesas' : 'la balanza quedó quieta'}.`,
  };

  // Cuenta en columnas. k: columnas que el renglón de abajo está corrido; z: ceros que completan; r: cifras del resultado, desde la derecha;
  // up: lo que se escribe arriba al llevar o pedir prestado, por columnas («0:3 -1:11»).
  const CX = p => 148 - p * 44, lugares = s => { const [e, d = ''] = s.split('.'); return [...[...e].map((x, i) => [e.length - 1 - i, x]), ...[...d].map((x, i) => [-1 - i, x])]; };
  M['nr-de-columnas'] = {
    alto: 190, v: { a: '12.5', b: '3.75', op: 1, k: 0, z: 0, r: 0, up: '', t: 0, auto: 1 },
    mandos: { k: { et: 'Corre el renglón de abajo', min: -1, max: 1, paso: 1, cara: 'h', en: v => [CX(0) + 22 + v.k * 44, 118], de: x => (x - CX(0) - 22) / 44 } },
    calc: v => { const n = Math.max(...[v.a, v.b].map(s => (s.split('.')[1] || '').length)); return { n, res: (Number(v.a) + v.op * Number(v.b)).toFixed(n), ok: Math.abs(v.k) < 0.5 }; },
    dib(v, K, c) {
      const fila = (s, y, dx, cls) => lugares(s).map(([p, d]) => K.r(CX(p) - 18 + dx, y - 19, 36, 38, cls, 6) + K.t(CX(p) + dx, y + 8, d, 'B')).join('') + K.c(CX(0) + 22 + dx, y + 15, 3.6, 'fO') + K.c(CX(0) + 22 + dx, y + 15, 3.6, 'fG');
      const ceros = (s, y, dx) => { const f = (s.split('.')[1] || '').length; return veces(c.n - f).map(i => K.r(CX(-f - 1 - i) - 18 + dx, y - 19, 36, 38, 'fo', 6) + K.t(CX(-f - 1 - i) + dx, y + 8, '0', 'B to')).join(''); };
      const q = lugares(c.res).reverse(), nr = v.auto ? (c.ok ? q.length : 0) : v.r;
      return K.f(v.t, String(v.up).split(' ').filter(Boolean).map(m => { const [p, d] = m.split(':'); return K.t(CX(+p), 21, d, 'b tf'); }).join('')) + fila(v.a, 48, 0, 'fa') + K.f(v.z, ceros(v.a, 48, 0)) + K.t(56, 100, v.op > 0 ? '+' : '−', 'B') + fila(v.b, 92, v.k * 44, 'fg') + K.f(v.z, ceros(v.b, 92, v.k * 44))
        + K.l(40, 138, 300, 138, 'gr') + q.map(([p, d], i) => K.f(c01(nr - i), K.t(CX(p), 170, d, 'B to'))).join('') + K.f(c01(nr - c.n + 1), K.c(CX(0) + 22, 170, 3.6, 'fO'));
    },
    lee: (v, c) => `$${v.a} ${v.op > 0 ? '+' : '-'} ${v.b}${c.ok ? ` = ${c.res}` : ''}$`,
    dice: (v, c) => (c.ok ? 'Los puntos están en la misma línea: cada cifra suma con una de su tamaño.' : `El punto de abajo está ${Math.abs(R(v.k))} ${Math.abs(R(v.k)) === 1 ? 'columna' : 'columnas'} a la ${v.k < 0 ? 'izquierda' : 'derecha'} del de arriba.`),
  };

  // Tiras de 10 décimas: cada tira llena es un entero. a: décimas que había; b: las que se agregan.
  const DX = i => 20 + i * 28, TY = r => 14 + r * 42;
  M['nr-de-decimas'] = {
    alto: 156, v: { a: 17, b: 0, u: 0 },
    mandos: { b: { et: 'Décimas que agregas', min: 0, max: 12, paso: 1, cara: 'xy', en: v => { const n = v.a + v.b, r = Math.max(0, Math.ceil(n / 10 - 1e-9) - 1); return [DX(n - r * 10), TY(r) + 16]; }, de: (x, y, v) => Math.max(0, Math.min(2, R((y - 30) / 42))) * 10 + Math.max(1, R((x - 20) / 28)) - v.a } },
    calc: v => ({ n: R(v.a + v.b), ent: Math.floor(R(v.a + v.b) / 10), res: R(v.a + v.b) % 10 }),
    dib: (v, K, c) => veces(3).map(r => K.r(18, TY(r) - 2, 284, 36, 'fc', 5) + veces(10).map(i => { const k = r * 10 + i, on = c01(v.a + v.b - k); return on > 0.02 ? K.r(DX(i) + 1, TY(r) + 1, 26 * on, 30, k < v.a ? 'fA' : 'fG', 3) : ''; }).join('') + K.t(320, TY(r) + 22, c.n >= (r + 1) * 10 ? '1' : '', 'b to')).join('') + K.t(160, 150, `${c.ent} ${v.u ? 'décima' : 'entero'}${c.ent === 1 ? '' : 's'} y ${c.res} ${v.u ? 'centésima' : 'décima'}${c.res === 1 ? '' : 's'}`, 'tm'),
    lee: (v, c) => `$${(v.a / 10).toFixed(1)} + ${(R(v.b) / 10).toFixed(1)} = ${(c.n / 10).toFixed(1)}$`, dice: (v, c) => `${c.n} décimas: ${c.ent} ${c.ent === 1 ? 'tira llena' : 'tiras llenas'} y ${c.res} ${c.res === 1 ? 'suelta' : 'sueltas'}.`,
  };

  // Probeta: había a, se echa t y hay que llegar a la marca m.
  M['nr-de-probeta'] = {
    alto: 184, v: { a: 1.25, t: 0, m: 2.1, max: 2.5 },
    mandos: { t: { et: 'Cuánto agregas', min: 0, max: 4, paso: 0.05, cara: 'v', limita: v => ({ t: Math.min(v.t, Math.floor((v.max - v.a) * 20 + 1e-6) / 20) }), en: v => [170, Math.max(18, 160 - (v.a + v.t) / v.max * 136)], de: (x, y, v) => (160 - y) / 136 * v.max - v.a } },
    calc: v => ({ n: R((v.a + Math.min(v.t, v.max - v.a)) * 100) / 100, t: R(Math.min(v.t, v.max - v.a) * 100) / 100 }),
    dib(v, K, c) {
      const Y = q => 160 - q / v.max * 136, u = v.max > 3 ? 1 : 0.5, t = Math.min(v.t, v.max - v.a);
      return H.noche(184) + H.suelo(164, 184, 'barro') + H.e(170, 168, 62, 6, 'sombra') + H.r(130, 10, 80, 154, 'vidrio', 8) + H.r(134, 14, 72, 146, 'cielo', 4) + H.r(134, Y(v.a), 72, 160 - Y(v.a), 'agua') + H.r(134, Y(v.a + t), 72, Y(v.a) - Y(v.a + t), 'lima') + H.r(116, 160, 108, 8, 'gris', 3) + H.r(138, 18, 6, 138, 'brillo', 3)
        + veces(Math.round(v.max / u) + 1).map(i => (i ? H.l(206, Y(i * u), 192, Y(i * u), 'lib fino') + H.t(216, Y(i * u) + 4, sg(i * u), 's hm', 'start') : '')).join('') + H.l(122, Y(v.m), 218, Y(v.m), 'lio pun') + H.t(116, Y(v.m) + 5, sg(v.m), 'b ho', 'end') + H.t(116, Y(v.a) + 5, sg(v.a), 'b ha', 'end');
    },
    lee: (v, c) => `$${sg(v.a)} + ${c.t.toFixed(2)} = ${c.n.toFixed(2)}$`, dice: (v, c) => (Math.abs(c.n - v.m) < 1e-6 ? `Llegó a la marca: agregaste ${sg(c.t)}.` : c.n < v.m ? `Agregaste ${sg(c.t)}. Todavía no llega a ${sg(v.m)}.` : `Agregaste ${sg(c.t)}: ya se pasó de ${sg(v.m)}.`),
  };

  // La vuelta, contando hacia arriba: del precio p, un salto s hasta una parada y otro hasta el billete m.
  M['nr-de-vuelta'] = {
    alto: 176, v: { p: 13.65, m: 20, s: 0, uno: 1, dos: 1 },
    mandos: { s: { et: 'Hasta dónde llega el primer salto', min: 0, max: 2, paso: 0.05, cara: 'h', en: v => { const lo = Math.floor(v.p); return [28 + (v.p + v.s - lo) * 284 / (v.m - lo), 128]; }, de: (x, y, v) => { const lo = Math.floor(v.p); return (x - 28) * (v.m - lo) / 284 + lo - v.p; } } },
    calc: v => { const s = R(v.s * 100) / 100; return { s, u: R((v.p + s) * 100) / 100, q: R((v.m - v.p - s) * 100) / 100 }; },
    dib(v, K, c) {
      const lo = Math.floor(v.p), W = 284 / (v.m - lo), X = q => 28 + (q - lo) * W, u = v.p + v.s, arco = (a, b, h, cls) => K.pl(veces(17).map(i => [X(a + (b - a) * i / 16), 122 - h * Math.sin(Math.PI * i / 16) * 0.55]), cls);
      return H.g(66, 40, 1, H.p('M-46 -20 H28 L46 0 L28 20 H-46 Z', 'oro') + H.c(34, 0, 4, 'cielo') + ti(-10, 6, sg(v.p), 'b'), 0, 'precio') + H.g(276, 40, 1, H.r(-46, -22, 92, 44, 'verde', 5) + H.c(0, 0, 15, 'velo2') + H.t(0, 6, sg(v.m), 'b') + H.r(-41, -17, 82, 34, 'velo', 3), 0, 'billete')
        + K.l(X(lo), 128, X(v.m), 128, 'gr') + veces(v.m - lo + 1).map(i => K.l(X(lo + i), 121, X(lo + i), 135, 'lm') + K.t(X(lo + i), 154, lo + i, 's tm')).join('') + K.f(v.uno, arco(v.p, u, 40, 'lg') + (c.s > 0.001 ? K.t(X((v.p + u) / 2), 90, `+${sg(c.s)}`, 'b tg') : '')) + K.f(v.dos, arco(u, v.m, 58, 'lo') + K.t(X((u + v.m) / 2) + 10, 84, `+${sg(c.q)}`, 'b to')) + K.c(X(v.p), 128, 5, 'fA');
    },
    lee: (v, c) => `$${sg(c.s)} + ${sg(c.q)}${Math.abs(c.u - R(c.u)) < 1e-6 ? ` = ${sg(R((c.s + c.q) * 100) / 100)}` : ''}$`, dice: (v, c) => `Paras en ${sg(c.u)}: un salto de ${sg(c.s)} y otro de ${sg(c.q)}.`,
  };

  // Tres compras en fila contra la plata que llevas. r: 0 el precio de verdad, 1 redondeado; e: lo que estimas.
  const GX = q => 18 + q * 12.6;
  M['nr-de-canasta'] = {
    alto: 184, v: { a: 5.9, b: 3.95, c: 8.1, r: 0, e: 0, tope: 20, mano: 0 },
    mandos: { e: { et: 'Tu estimación', min: 0, max: 24, paso: 1, cara: 'h', en: v => [GX(v.e), 150], de: x => (x - 18) / 12.6 } },
    calc: v => ({ red: R(v.a) + R(v.b) + R(v.c), ex: R((v.a + v.b + v.c) * 100) / 100 }),
    dib(v, K, c) {
      const q = [v.a, v.b, v.c].map(x => x + (R(x) - x) * v.r), ini = [0, q[0], q[0] + q[1]], col = ['azul', 'papel', 'oro'];
      return H.noche(184) + H.r(20, 68, 300, 6, 'barro2') + H.g(74, 68, 1, H.p('M-34 0 Q-38 -26 -14 -28 Q0 -34 14 -28 Q38 -26 34 0 Z', 'barro') + H.p('M-16 -26 L-10 -14 M-2 -29 L4 -16 M12 -27 L18 -15', 'lin fino'), 0, 'pan') + H.g(170, 68, 1, H.p('M-15 0 V-34 L-8 -46 H8 L15 -34 V0 Z', 'papel') + H.r(-15, -24, 30, 14, 'azul') + H.l(-15, -34, 15, -34, 'lin fino'), 0, 'leche')
        + H.g(266, 68, 1, H.p('M-34 0 V-18 L30 -32 Q36 -22 34 0 Z', 'oro') + H.c(-10, -9, 4, 'barro2') + H.c(12, -15, 5, 'barro2') + H.c(24, -6, 3, 'barro2'), 0, 'queso')
        + q.map((x, i) => H.r(GX(ini[i]) + 1, 97, x * 12.6 - 2, 32, col[i], 4) + ti(GX(ini[i] + x / 2), 118, v.r > 0.5 ? R(x) : sg([v.a, v.b, v.c][i]), x < 4.5 && v.r < 0.5 ? 's' : 'b')).join('') + H.l(GX(v.tope), 92, GX(v.tope), 136, 'liv') + H.t(GX(v.tope), 88, `llevas ${v.tope}`, 's hl')
        + (v.mano ? H.l(GX(0), 150, GX(24), 150, 'lib') + veces(25).map(i => H.l(GX(i), i % 5 ? 146 : 143, GX(i), i % 5 ? 154 : 157, 'li')).join('') + veces(5).map(i => H.t(GX(i * 5), 178, i * 5, 's hm')).join('') : '');
    },
    lee: v => `$\\approx ${R(v.e)}$`, dice: (v, c) => (R(v.e) === c.red ? `Esa es la estimación. La cuenta exacta da ${c.ex.toFixed(2)}: muy cerca.` : `Estimas ${R(v.e)} mil. Compara con el final de los bloques.`),
  };

  M['nr-de-maleta'] = {
    alto: 184, v: { x: 0 },
    mandos: { x: { et: 'Cuánto más metes', min: 0, max: 1.6, paso: 0.1, cara: 'h', en: v => [30 + (0.4 + v.x) * 140, 146], de: x => (x - 30) / 140 - 0.4 } },
    calc: v => ({ x: R(v.x * 10) / 10, t: R((9.4 + v.x) * 10) / 10 }),
    dib: (v, K, c) => H.noche(184) + H.r(96, 14, 116, 78, 'azul', 10) + H.p('M132 14 V4 H176 V14', 'lig') + H.r(110, 14, 6, 78, 'velo') + H.r(192, 14, 6, 78, 'velo') + H.t(154, 36, 'maleta 2.35', 's') + H.t(154, 56, 'ropa 5.8', 's') + H.t(154, 76, 'zapatos 1.25', 's') + H.r(82, 94, 144, 10, 'gris', 4) + H.r(236, 58, 84, 44, 'negro', 6)
      + H.t(278, 88, c.t.toFixed(1), `B ${c.t > 10 ? 'hr' : 'ho'}`) + H.f(c01(v.x / 0.2), H.g(48, 104, 1, H.r(-22, -16 - v.x * 22, 44, 16 + v.x * 22, 'lima', 5) + H.r(-22, -8, 44, 3, 'velo'), 0, 'extra')) + H.l(30, 146, 310, 146, 'lib') + veces(21).map(i => H.l(30 + i * 14, i % 10 ? 141 : 137, 30 + i * 14, i % 10 ? 151 : 155, 'li')).join('') + [9, 10, 11].map((n, i) => H.t(30 + i * 140, 176, n, n === 10 ? 'ho' : 's hm')).join('') + H.l(170, 122, 170, 137, 'lio pun') + H.t(170, 118, 'límite', 's ho'),
    lee: (v, c) => `$9.4 + ${c.x.toFixed(1)} = ${c.t.toFixed(1)}\\ \\text{kg}$`, dice: (v, c) => (c.t < 10 ? `Van ${c.t.toFixed(1)} kg: todavía cabe algo más.` : c.t > 10 ? `Van ${c.t.toFixed(1)} kg: se pasó del límite.` : 'Justo en el límite de 10 kg.'),
  };

  M['nr-de-v2'] = hisVueltas([
    () => H.suelo(140, 180, 'tierra2') + [56, 132, 208, 284].map((x, i) => H.corredor(x, 142, 0.72).replace(/data-xk="[^"]*"/, `data-xk="corre${i}"`)).join('') + [94, 170, 246].map(x => H.t(x, 100, '+', 'B ho')).join('') + H.t(170, 32, 'cuatro tiempos, una suma', 's'),
    () => H.g(104, 88, 1, H.p('M-34 34 Q-40 -34 6 -40 Q34 -36 32 -10 L42 6 L30 10 Q32 26 12 26 L12 40 Z', 'piel2') + H.p('M-34 34 Q-46 -44 8 -46 Q30 -44 30 -28 Q-6 -30 -10 6 Q-14 26 -20 40 Z', 'pelo') + H.c(18, -8, 2.6, 'negro'), 0, 'cara') + H.p('M260 74 H164 M178 64 L162 74 L178 84', 'lia') + H.p('M156 112 H252 M238 102 L254 112 L238 122', 'lio') + H.t(208, 55, 'entra 20.9', 's ha') + H.t(206, 142, 'sale 16', 's ho'),
    () => H.r(112, 8, 116, 164, 'papel', 3) + ti(170, 34, 'TIENDA', 'b') + [['Arroz', '4.2'], ['Huevos', '9.75']].map(([a, b], i) => ti(126, 62 + i * 24, a, 's', 'start') + ti(214, 62 + i * 24, b, 's', 'end')).join('') + H.l(124, 100, 216, 100, 'lin fino') + ti(126, 122, 'Total', '', 'start') + ti(214, 122, '13.95', '', 'end') + ti(126, 150, 'Vuelta', 's', 'start') + ti(214, 150, '6.05', 's', 'end'),
  ]);

  xpNarra('ari-decimales-2', {
    historia: simMira('nr-de-rayleigh', 'Esta es la historia de un gas que nadie veía y que apareció **en una resta**.', {}, [
      ['Inglaterra, década de 1890. Lord Rayleigh pesa gases con un cuidado enorme, en un globo de vidrio.', {}],
      ['Llena el globo con nitrógeno sacado del aire: 2.3102 gramos.', { l: 1, a: 5 }],
      ['Lo llena con nitrógeno sacado de compuestos químicos: 2.2990. ¡Debía pesar lo mismo!', { k: 1, a: 2 }],
      ['Repite, cambia los aparatos y vuelve a pesar. La diferencia sigue ahí.', { a: 2.6 }],
      ['Escribe a una revista pidiendo ideas. ¿Qué se escondía en esa resta?', { n: 1 }],
    ], 'Para hacer esa resta hay que saber **dónde va cada cifra**.'),
    recuerda: xpLazo('ari-operar-2', simHaz('nr-de-pesas', 'Se suman unidades con unidades. El globo pesa **2.3 g** y ya hay dos pesas de un gramo: agrega pesas de una **décima**.',
      { hasta: (c, v) => v.d === 3, sol: { d: 3 }, predice: { q: '¿Cuántas pesas de 0.1 faltan?', ops: ['3', '23', '30'], bien: 0, porque: 'El 2 son gramos y el 3, décimas: tres pesas de 0.1.' } }, 'Se juntan pedazos del **mismo tamaño**: gramos con gramos, décimas con décimas.')),
    ideas: [
      ['Punto bajo punto', ['de-alinea-puntos'],
        simMira('nr-de-columnas', 'Con dos pesas en el plato, 2.3 g y 0.15 g, ¿cuánto hay? La regla es **punto debajo de punto**.', { a: '2.3', b: '0.15', k: -1, auto: 0 }, [
          ['Mal puestas: el 5 son centésimas y quedó debajo de las décimas.', {}],
          ['Corre el renglón hasta que los dos puntos queden en la misma línea.', { k: 0 }],
          ['El hueco de arriba se llena con 0, porque 2.3 y 2.30 valen lo mismo.', { z: 1 }, '$2.3 = 2.30$'],
          ['Suma cada columna de derecha a izquierda, y baja el punto derecho.', { r: 3 }, '$2.30 + 0.15 = 2.45$'],
        ], '**Punto debajo de punto**, y los huecos se llenan con 0.'),
        simHaz('nr-de-columnas', 'Ahora 12.5 + 3.75. Corre el renglón de abajo hasta que los **puntos** queden en línea.',
          { v: { a: '12.5', b: '3.75', k: -1 }, hasta: (c, v) => v.k === 0, sol: { k: 0 }, predice: { q: '¿Debajo de qué cifra queda el 3?', ops: ['Del 1', 'Del 2', 'Del 5'], bien: 1, porque: 'El 2 y el 3 son unidades, y van en la misma columna.' } }, 'No se alinean por la derecha, como los enteros: manda el punto.')],
      ['Llevar', ['de-balanza-bolsas'],
        simMira('nr-de-decimas', 'Cada tira tiene 10 **décimas**: cuando se llena, es un entero.', { a: 18, b: 0 }, [
          ['Un frasco pesa 1.8 gramos: una tira llena y 8 décimas.', {}, '$1.8$'],
          ['Le agregas 0.7: siete décimas más.', { b: 7 }, '$1.8 + 0.7$'],
          ['8 y 7 son 15 décimas. Diez de ellas completan otra tira.', {}],
          ['Eso es **llevar**: 1 pasa a los enteros y quedan 5 décimas.', {}, '$1.8 + 0.7 = 2.5$'],
          ['Con centésimas pasa igual: 10 centésimas llevan 1 décima.', { a: 6, b: 4, u: 1 }, '$0.06 + 0.04 = 0.10$'],
        ], 'Diez de una casilla son **una** de la casilla de la izquierda.'),
        simHaz('nr-de-decimas', 'Suma **1.7 + 0.6**: agrega seis décimas a la fila.',
          { v: { a: 17, b: 0 }, hasta: (c, v) => v.b === 6, sol: { b: 6 }, predice: { q: '¿Cuánto da?', ops: ['1.13', '2.3', '2.4'], bien: 1, porque: '7 y 6 son 13 décimas: un entero más y 3 décimas. 13 no cabe en una casilla.' } }, '1.7 + 0.6 = 2.3. Si vas a juntar varias bolsas, suma de a una.')],
      ['Pedir prestado', ['de-columnas-cero', 'de-jarra-falta'],
        simMira('nr-de-columnas', 'En un frasco había 4.2 y se gastaron 1.65. **Restar** también va punto debajo de punto.', { a: '4.2', b: '1.65', op: -1, k: 0, auto: 0 }, [
          ['El hueco se llena con 0. Pero a 0 no se le pueden quitar 5.', { z: 1 }],
          ['Se cambia una décima por 10 centésimas: queda 1 décima.', { t: 1, up: '-1:1 -2:10' }, '$10 - 5 = 5$'],
          ['A 1 no se le quitan 6: se cambia un entero por 10 décimas.', { r: 1, up: '0:3 -1:11 -2:10' }, '$11 - 6 = 5$'],
          ['Quedan 3 enteros menos 1. Baja el punto.', { r: 3 }, '$4.20 - 1.65 = 2.55$'],
          ['Comprueba sumando: lo que quedó más lo que gastaste da lo que había.', {}, '$2.55 + 1.65 = 4.20$'],
        ], 'Si no alcanza, cambia uno de la casilla vecina por **diez**. Comprueba sumando.'),
        xpLazo('ari-decimales-1', simHaz('nr-de-probeta', 'Hay **1.25** y la marca está en **2.1**, que es 2.10. Sube el nivel hasta la marca.',
          { v: { a: 1.25, t: 0, m: 2.1, max: 2.5 }, hasta: c => Math.abs(c.n - 2.1) < 1e-6, sol: { t: 0.85 }, predice: { q: '¿Cuánto falta?', ops: ['1.15', '0.85', '0.95'], bien: 1, porque: 'Faltan 0.75 para llegar a 2 y 0.10 más para 2.10.' } }, '«Cuánto falta» es una resta: $2.10 - 1.25 = 0.85$.'))],
      ['La vuelta', ['de-vuelta-saltos', 'de-tiquete-tienda'],
        simMira('nr-de-vuelta', 'En la tienda no restan en columnas: dan la vuelta **contando hacia arriba**.', { s: 0, uno: 0, dos: 0 }, [
          ['Compras algo de 13.65 mil pesos y pagas con un billete de 20 mil.', {}],
          ['Primer salto: hasta el entero siguiente, 14.', { s: 0.35, uno: 1 }, '$0.35$'],
          ['Segundo salto: de 14 hasta 20.', { dos: 1 }, '$6$'],
          ['La vuelta es la suma de los dos saltos: 6 mil 350 pesos.', {}, '$0.35 + 6 = 6.35$'],
        ], 'La vuelta: sube al **entero siguiente** y de ahí al billete. Si son varias cosas, primero súmalas.'),
        simHaz('nr-de-vuelta', 'Algo cuesta **4.55** mil y pagas con 10. Lleva el primer salto a la parada que hace **fácil** la cuenta.',
          { v: { p: 4.55, m: 10, s: 0.2 }, hasta: c => Math.abs(c.u - 5) < 1e-6, sol: { s: 0.45 }, predice: { q: '¿Cuánto te devuelven?', ops: ['6.45', '5.55', '5.45'], bien: 2, porque: '0.45 para llegar a 5 y 5 más para llegar a 10.' } }, 'Precio más vuelta da el billete: 4.55 + 5.45 = 10.')],
      ['Estimar', ['de-alcanza-plata'],
        simMira('nr-de-canasta', 'Antes de pagar conviene **estimar**: una cuenta rápida con números redondos.', {}, [
          ['Pan, leche y queso: 5.9, 3.95 y 8.1 mil. Llevas 20 mil. ¿Alcanza?', {}],
          ['Redondea cada precio al entero más cercano.', { r: 1 }, '$6 + 4 + 8 = 18$'],
          ['Queda lejos de 20: alcanza, y no hizo falta lápiz.', {}, '$18 < 20$'],
          ['Con otros precios, la estimación da 20 justos. ¿Y ahora?', { b: 6.4, c: 7.85 }, '$6 + 6 + 8 = 20$'],
          ['Tan cerca del tope hay que hacer la cuenta exacta: no alcanza.', { r: 0 }, '$5.9 + 6.4 + 7.85 = 20.15$'],
        ], '**Estima** para saber si alcanza; si queda cerca del tope, haz la cuenta exacta.'),
        xpLazo('ari-operar-1', simHaz('nr-de-canasta', 'Redondea cada precio al entero: 7.1, 2.95 y 4.05. Pon tu **estimación** del total.',
          { v: { a: 7.1, b: 2.95, c: 4.05, e: 0, mano: 1, tope: 20 }, hasta: (c, v) => v.e === 14, sol: { e: 14 }, predice: { q: '¿Cuánto es, más o menos?', ops: ['13', '14', '16'], bien: 1, porque: '7 + 3 + 4 = 14. El 2.95 sube a 3: le falta muy poco.' } }, 'La cuenta exacta da 14.10: la estimación avisa si te equivocaste de punto.'))],
    ],
    aparece: simMira('nr-de-v2', 'Sumar y restar decimales pasa **mientras respiras**.', {}, [
      ['En una carrera de relevos, el tiempo del equipo es la suma de cuatro tiempos.', {}],
      ['De cada 100 partes de aire que respiras, 20.9 son oxígeno. Al soplar salen unas 16.', { s: 1 }, '$20.9 - 16 = 4.9$'],
      ['Esa diferencia se quedó en tu cuerpo.', {}],
      ['Y cada tiquete trae las dos: suma para el total y resta para la vuelta.', { s: 2 }, '$20 - 13.95 = 6.05$'],
    ], 'Total: se **suma**. Diferencia, lo que falta o la vuelta: se **resta**.'),
    error: simHaz('nr-de-probeta', 'Error común: decir que de 1.8 a 5 faltan 4.2, «porque 5 menos 1 es 4». **Llena** hasta 5 y mira.',
      { v: { a: 1.8, t: 0, m: 5, max: 5.5 }, hasta: c => Math.abs(c.n - 5) < 1e-6, sol: { t: 3.2 }, predice: { q: '¿Cuánto falta de verdad?', ops: ['4.2', '3.8', '3.2'], bien: 2, porque: 'De 1.8 a 2 van 0.2, y de 2 a 5 van 3. Con 4.2 llegarías a 6.' } }, 'Un entero también tiene decimales: 5 es 5.0. Y sumar de vuelta descubre el error.'),
    problema: simHaz('nr-de-maleta', 'Una aerolínea deja llevar **10 kg**. Tu maleta pesa 2.35, la ropa 5.8 y los zapatos 1.25. ¿Cuánto más **cabe**?',
      { hasta: c => c.t === 10, sol: { x: 0.6 }, predice: { q: '¿Cuánto más puedes meter?', ops: ['0.6 kg', '1.6 kg', '0.4 kg'], bien: 0, porque: '2.35 + 5.80 + 1.25 = 9.40, y de 9.4 a 10 faltan 0.6.' } }, 'Primero se suma lo que hay y después se resta del límite.'),
    final: simMira('nr-de-rayleigh', 'Vuelve al laboratorio. La **resta** de Rayleigh ya la puedes hacer.', { l: 1, k: 1, a: 2.6 }, [
      ['Punto debajo de punto: sobra poco más de una centésima de gramo.', {}, '$2.3102 - 2.2990 = 0.0112$'],
      ['William Ramsay lo ayuda: con magnesio caliente le quita al aire todo el nitrógeno.', { fin: 1 }],
      ['Queda un poco de gas que no se junta con nada. Lo llaman argón, «perezoso» en griego.', { b: 1 }],
      ['Henry Cavendish había visto esa burbujita un siglo antes, y casi nadie le hizo caso.', { cav: 1 }],
      ['En 1904 los dos ganan el Nobel. Casi 1 de cada 100 partes del aire que respiras es argón.', { cav: 0, fin: 1, l: 0.5 }],
    ], 'No botó unas milésimas «que no importaban», y ahí había un gas entero.'),
    cierre: 'Punto debajo de punto, huecos con 0, y estimar antes para saber si el resultado tiene sentido.',
  });

  // ================================================================================== 3 · los animalitos de la gota (Leeuwenhoek, 1676)
  const animalito = (x, y, s, rot, xk, cls = 'verde') => H.g(x, y, s, veces(9).map(i => { const a = i * 40 * Math.PI / 180; return H.l(24 * Math.cos(a), 11 * Math.sin(a), 31 * Math.cos(a) - 3, 17 * Math.sin(a), 'liv fino'); }).join('') + H.e(0, 0, 26, 12, cls) + H.c(-6, 1, 5, 'velo') + H.c(9, -3, 2.6, 'brillo') + H.e(-2, -6, 14, 2.4, 'brillo'), rot, xk);
  const NADAN = [[-28, -26, 20], [22, -34, -30], [36, 4, 70], [-6, 2, 10], [-40, 14, -50], [14, 34, 160], [-20, 40, 35], [4, -14, 100]];
  const lente = (x, y, r, cuerpo, xk) => H.g(x, y, 1, H.c(0, 0, r + 6, 'barro2') + H.c(0, 0, r, 'agua') + cuerpo, 0, xk);
  M['nr-de-delft'] = relato(184, { z: 0, n: 0, w: 0, arena: 0, carta: 0, mucho: 0 }, v => H.noche(184) + H.suelo(154, 184, 'barro') + H.r(0, 154, 340, 5, 'barro2')
    + H.persona(62, 158, 1.45, { tela: 2, pelo: 'largo', mano: [24, -48] }) + H.g(98, 88, 1, H.r(-5, -14, 10, 28, 'oro', 3) + H.c(0, -4, 2.6, 'agua') + H.l(5, 0, 14, 0, 'lig fino'), 0, 'aparato')
    + H.f(1 - v.z, H.r(168, 60, 156, 6, 'barro2') + [['rojo2', 190], ['azul', 228], ['lima', 266], ['oro', 304]].map(([c, x], i) => H.g(x, 60, 1, H.r(-15, -34, 30, 34, c, 4) + H.e(0, -34, 15, 5, 'velo') + H.l(-15, -12, 15, -12, 'li fino'), 0, `rollo${i}`)).join('') + H.r(150, 128, 176, 7, 'barro2') + H.g(236, 128, 1, H.p('M-17 -40 H17 V-5 Q17 0 12 0 H-12 Q-17 0 -17 -5 Z', 'vidrio') + H.r(-14, -26, 28, 23, 'agua', 3) + [[-8, -8], [0, -6], [8, -9], [-4, -13], [5, -15]].map(([a, b]) => H.c(a, b, 2.8 * v.w, 'negro')).join(''), 0, 'frasco') + H.t(236, 148, 'pimienta en agua', 's'), 'tienda')
    + H.f(v.z, lente(236, 82, 66, [[-44, 34], [48, 30], [30, -46]].map(([a, b]) => H.c(a, b, 5, 'negro')).join(''), 'lente') + NADAN.map(([a, b, g], i) => H.f(c01(v.n - i), animalito(236 + a, 82 + b, 0.44, g + v.n * 9, `a${i}`), `nada${i}`)).join(''), 'vista')
    + H.f(v.arena, H.g(236, 82, 1, H.p('M-34 6 L-24 -22 L4 -32 L30 -18 L36 10 L14 32 L-18 28 Z', 'oro') + H.p('M-24 -22 L-6 -6 L4 -32 M-6 -6 L36 10 M-6 -6 L-18 28', 'lin fino'), 0, 'grano') + ti(236, 172, 'un grano de arena', 's'), 'arena')
    + H.f(v.carta, H.r(150, 26, 168, 104, 'papel', 4) + [44, 56, 68].map(y => H.l(164, y, 304, y, 'lin fino')).join('') + ti(234, 98, v.mucho > 0.5 ? '1 000 000' : '2 730 000', 'B') + ti(234, 118, 'en una sola gota', 's'), 'carta'));

  // Las cifras quietas y el punto que corre. i: después de qué cifra va el punto; i0: dónde estaba. Arriba, lo que se ve en la lente,
  // o los dos factores de una multiplicación (fa, fb).
  const LXi = (s, i) => 170 - (s.length - 1) * 24 + i * 48, vale = (s, i) => Number(`${s.slice(0, i + 1)}.${s.slice(i + 1) || 0}`);
  M['nr-de-punto'] = {
    alto: 184, v: { s: '002500', i0: 0, i: 0, cosa: 'bicho', fa: '', fb: '', dec: 0 },
    mandos: { i: { et: 'Dónde va el punto', min: 0, max: 5, paso: 1, cara: 'h', limita: v => v.i <= v.s.length - 1, en: v => [LXi(v.s, v.i) + 24, 164], de: (x, y, v) => (x - 24 - LXi(v.s, 0)) / 48 } },
    calc: v => { const i = R(v.i); return { i, n: vale(v.s, i), n0: vale(v.s, v.i0), k: i - v.i0 }; },
    dib(v, K, c) {
      const u = [...v.s].findIndex(d => d !== '0'), f = [...v.s].findLastIndex(d => d !== '0'), q = 0.13 * 1.72 ** v.i;
      const cosa = { bicho: () => animalito(170, 48, q, -14, 'animal'), pelo: () => H.g(170, 48, 1, H.p('M-34 -20 Q0 6 34 18', 'lin').replace('<path', `<path style="stroke-width:${Math.round(q * 260) / 10}"`), 0, 'pelo'), globulo: () => H.g(170, 48, 1, H.c(0, 0, 34 * q, 'rojo') + H.c(0, 0, 14 * q, 'rojo2'), 0, 'globulo') }[v.cosa];
      return H.noche(184) + (cosa ? lente(170, 48, 40, '', 'lente') + cosa() : [[v.fa, 92], [v.fb, 248]].map(([t, x], j) => H.r(x - 52, 22, 104, 46, j ? 'oro' : 'azul', 8) + ti(x, 54, t, 'B') + H.f(v.dec, H.t(x, 88, `decimales: ${t.split('.')[1]?.length || 0}`, 's ho'))).join('') + H.t(170, 54, '×', 'B'))
        + [...v.s].map((d, i) => { const on = i >= Math.min(u, c.i) && i <= Math.max(f, c.i); return H.r(LXi(v.s, i) - 19, 104, 38, 42, on ? 'papel' : 'gris2', 6) + (on ? ti(LXi(v.s, i), 134, d, 'B') : ''); }).join('') + H.c(LXi(v.s, v.i) + 24, 143, 4.4, 'oro');
    },
    lee: (v, c) => (v.fa ? `$${v.fa} \\times ${v.fb} ${c.n === R(Number(v.fa) * Number(v.fb) * 1e6) / 1e6 ? '=' : '\\neq'} ${sg(c.n)}$` : c.k ? `$${sg(c.n0)} ${c.k > 0 ? '\\times' : '\\div'} ${10 ** Math.abs(c.k)} = ${sg(c.n)}$` : `$${sg(c.n)}$`),
    dice: (v, c) => (v.fa ? `Con el punto ahí, el resultado sería ${sg(c.n)}.` : c.k ? `El punto corrió ${Math.abs(c.k)} ${Math.abs(c.k) === 1 ? 'lugar' : 'lugares'} a la ${c.k > 0 ? 'derecha: es más grande' : 'izquierda: es más pequeño'}.` : `El punto está donde empezó: ${sg(c.n0)}.`),
  };

  // Granos en fila junto a una regla de milímetros. d: lo que mide cada uno; m: la medida a la que hay que llegar.
  const MX = t => 20 + t * 60;
  M['nr-de-granos'] = {
    alto: 176, v: { d: 0.6, n: 1, m: 2.4, guia: 1 },
    mandos: { n: { et: 'Cuántos granos en fila', min: 0, max: 7, paso: 1, cara: 'h', limita: v => ({ n: Math.min(v.n, Math.floor(5 / v.d + 1e-9)) }), en: v => [Math.min(334, MX(v.n * v.d)), 46], de: (x, y, v) => (x - 20) / 60 / v.d } },
    calc: v => ({ n: R(v.n), t: R(R(v.n) * v.d * 100) / 100 }),
    dib: v => H.noche(176) + H.f(v.guia, H.l(MX(v.m), 26, MX(v.m), 124, 'lil pun') + H.t(MX(v.m), 20, sg(v.m), 'b hl')) + H.l(MX(v.n * v.d), 46, MX(v.n * v.d), 124, 'lib pun')
      + veces(8).map(i => { const q = c01(v.n - i), w = v.d * 60; return q > 0.02 ? H.g(MX((i + 0.5) * v.d), 100, q, H.p(`M${-w / 2} 4 L${-w * 0.32} -16 L${w * 0.1} -20 L${w / 2} -6 L${w * 0.42} 14 L${-w * 0.1} 20 Z`, i % 2 ? 'oro' : 'barro') + H.p(`M${-w * 0.32} -16 L${-w * 0.04} -2 L${w * 0.1} -20 M${-w * 0.04} -2 L${w * 0.42} 14`, 'lin fino'), 0, `grano${i}`) : ''; }).join('')
      + H.r(8, 124, 324, 44, 'papel', 4) + veces(51).map(i => H.l(MX(i / 10), 124, MX(i / 10), i % 10 ? (i % 5 ? 131 : 135) : 140, 'lig fino')).join('') + veces(6).map(i => ti(MX(i), 158, i, 's')).join(''),
    lee: (v, c) => `$${c.n} \\times ${sg(v.d)} = ${c.t.toFixed(1)}\\ \\text{mm}$`, dice: (v, c) => `${c.n} ${c.n === 1 ? 'grano' : 'granos'} de ${sg(v.d)} mm en fila ${c.n === 1 ? 'mide' : 'miden'} ${c.t.toFixed(1)} mm.`,
  };

  // El cuadrado de 1 por 1, partido en 100: w décimas de ancho por h de alto.
  const AX = 74, AY = 10, AU = 15;
  M['nr-de-area'] = {
    alto: 184, v: { w: 1, h: 1 },
    mandos: { w: { et: 'Ancho', min: 1, max: 10, paso: 1, cara: 'h', en: v => [AX + v.w * AU, AY + 162], de: x => (x - AX) / AU }, h: { et: 'Alto', min: 1, max: 10, paso: 1, cara: 'v', en: v => [AX - 14, AY + 150 - v.h * AU], de: (x, y) => (AY + 150 - y) / AU } },
    calc: v => ({ w: R(v.w), h: R(v.h), n: R(v.w) * R(v.h) }),
    dib: (v, K, c) => veces(100).map(i => { const a = i % 10, b = Math.floor(i / 10), on = c01(v.w - a) * c01(v.h - b); return K.r(AX + a * AU + 0.7, AY + (9 - b) * AU + 0.7, AU - 1.4, AU - 1.4, 'fc', 2) + (on > 0.05 ? K.r(AX + a * AU + 0.7, AY + (9 - b) * AU + 0.7, (AU - 1.4) * on, AU - 1.4, 'fA', 2) : ''); }).join('') + K.r(AX, AY, 150, 150, 'fo')
      + K.t(AX - 30, AY + 156 - v.h * AU, (c.h / 10).toFixed(1), 'b tg', 'end') + K.t(AX + v.w * AU + 20, AY + 170, (c.w / 10).toFixed(1), 'b tg', 'start') + K.t(284, 70, c.n, 'B ta') + K.t(284, 92, 'de 100', 's tm'),
    lee: (v, c) => `$${(c.w / 10).toFixed(1)} \\times ${(c.h / 10).toFixed(1)} = ${(c.n / 100).toFixed(2)}$`, dice: (v, c) => `${c.w} ${c.w === 1 ? 'columna' : 'columnas'} por ${c.h} ${c.h === 1 ? 'fila' : 'filas'}: ${c.n} de los 100 cuadritos.`,
  };

  // Repartir n décimas en d frascos. t: 0 sin repartir, 1 repartidas.
  M['nr-de-reparte'] = {
    alto: 184, v: { n: 24, d: 2, t: 1 },
    mandos: { d: { et: 'Cuántos frascos', min: 2, max: 8, paso: 1, cara: 'h', en: v => [41 + (v.d - 2) * 43, 170], de: x => (x - 41) / 43 + 2 } },
    calc: v => ({ d: R(v.d), c: Math.floor(v.n / R(v.d)), s: v.n % R(v.d) }),
    dib(v, K, c) {
      const fx = j => 170 + (j - (c.d - 1) / 2) * (300 / c.d);
      return H.noche(184) + H.r(10, 148, 320, 6, 'barro2') + veces(c.d).map(j => H.g(fx(j), 148, 1, H.p('M-15 -72 H15 V-6 Q15 0 9 0 H-9 Q-15 0 -15 -6 Z', 'vidrio') + H.p('M-12 -69 H12 V-7 Q12 -3 8 -3 H-8 Q-12 -3 -12 -7 Z', 'cielo') + H.r(-17, -76, 34, 5, 'gris', 2), 0, `frasco${j}`)).join('')
        + veces(v.n).map(i => { const j = Math.floor(i / c.c), k = i % c.c, a = [79 + (i % 14) * 14, 16 + Math.floor(i / 14) * 15], b = j < c.d ? [fx(j) - 5.5 + (k % 2) * 11, 139 - Math.floor(k / 2) * 10.4] : a; return H.r(a[0] + (b[0] - a[0]) * v.t - 4.6, a[1] + (b[1] - a[1]) * v.t - 4.6, 9.2, 9.2, 'azul', 2); }).join('') + H.l(41, 170, 299, 170, 'li pun');
    },
    lee: (v, c) => `$${(v.n / 10).toFixed(1)} \\div ${c.d} ${v.n * 10 % c.d ? '\\approx' : '='} ${c.s ? (v.n / 10 / c.d).toFixed(2) : (c.c / 10).toFixed(1)}$`, dice: (v, c) => `${v.n} décimas en ${c.d} frascos: ${c.c} en cada uno${c.s ? ` y ${c.s === 1 ? 'sobra 1' : `sobran ${c.s}`}` : ''}.`,
  };

  // Una división con sus dos números: los puntos corren juntos.
  const VX = i => 92 + i * 50;
  M['nr-de-pareja'] = {
    alto: 190, v: { a: '01500', b: '00300', k: 0 },
    mandos: { k: { et: 'Cuántos lugares corren', min: 0, max: 3, paso: 1, cara: 'h', en: v => [VX(1 + v.k) + 25, 158], de: x => (x - 25 - VX(1)) / 50 } },
    calc: v => { const k = R(v.k), a = vale(v.a, 1 + k), b = vale(v.b, 1 + k); return { k, a, b, q: R(a / b * 1000) / 1000, ent: Number.isInteger(b) }; },
    dib(v, K, c) {
      const fila = (s, y, cls) => { const u = [...s].findIndex(d => d !== '0'), f = [...s].findLastIndex(d => d !== '0'); return [...s].map((d, i) => { const on = i >= Math.min(u, 1 + c.k) && i <= Math.max(f, 1 + c.k); return K.r(VX(i) - 19, y - 21, 38, 42, on ? cls : 'fc', 6) + (on ? K.t(VX(i), y + 9, d, 'B') : ''); }).join('') + K.c(VX(1 + v.k) + 25, y + 18, 4.4, 'fO'); };
      return fila(v.a, 36, 'fa') + K.t(40, 122, '÷', 'B') + fila(v.b, 112, 'fg') + K.l(VX(1 + v.k) + 25, 62, VX(1 + v.k) + 25, 122, 'lo d') + K.t(314, 82, c.k ? `× ${10 ** c.k}` : '', 's to', 'end');
    },
    lee: (v, c) => `$${sg(c.a)} \\div ${sg(c.b)}${c.ent ? ` = ${sg(c.q)}` : ''}$`, dice: (v, c) => (c.k ? `Los dos corrieron ${c.k} ${c.k === 1 ? 'lugar' : 'lugares'}. ${c.ent ? 'El de abajo ya es entero.' : 'El de abajo todavía no es entero.'}` : 'Corre el punto de abajo: el de arriba lo acompaña.'),
  };

  // Una oruga de 6 que se multiplica por f.
  const OX = t => 24 + t * 24;
  M['nr-de-oruga'] = {
    alto: 170, v: { f: 10 },
    mandos: { f: { et: 'Por cuánto se multiplica', min: 1, max: 20, paso: 1, cara: 'h', en: v => [OX(v.f * 0.6), 134], de: x => (x - 24) / 24 / 0.6 } },
    calc: v => ({ f: R(v.f) / 10, t: R(R(v.f) * 6) / 10 }),
    dib(v) {
      const oruga = (y, L, cls, xk) => { const w = L * 24, r = Math.min(13, Math.max(4, w / 7)), n = Math.max(2, Math.round(w / (r * 1.5))); return H.g(24, y, 1, veces(n).map(i => H.c(r + (w - 2 * r) * i / (n - 1), i % 2 ? 1 : -1, r, i % 2 ? cls : 'verde')).join('') + H.c(w - r + r * 0.3, -r * 0.3, r * 0.22, 'negro') + H.p(`M${w - r} ${-r} Q${w - r * 0.6} ${-r * 1.7} ${w - r * 0.2} ${-r * 1.6}`, 'liv'), 0, xk); };
      return H.noche(170) + H.t(24, 24, 'antes: 6', 's hm', 'start') + oruga(48, 6, 'hoja', 'antes') + H.l(OX(6), 28, OX(6), 134, 'lio pun') + H.l(OX(0), 134, OX(12), 134, 'lib') + veces(13).map(i => H.l(OX(i), 130, OX(i), 138, 'li') + (i % 2 ? '' : H.t(OX(i), 156, i, 's hm'))).join('') + oruga(112, v.f * 0.6, 'lima', 'ahora');
    },
    lee: (v, c) => `$6 \\times ${sg(c.f)} = ${sg(c.t)}$`, dice: (v, c) => (c.f < 1 ? `Por ${sg(c.f)}: queda en ${sg(c.t)}, más corta que antes.` : c.f > 1 ? `Por ${sg(c.f)}: crece hasta ${sg(c.t)}.` : 'Por 1: queda exactamente igual, en 6.'),
  };

  M['nr-de-v3'] = hisVueltas([
    () => H.g(110, 88, 1.5, H.p('M0 34 C-46 4 -38 -34 -14 -32 Q-2 -30 0 -18 Q2 -30 14 -32 C38 -34 46 4 0 34 Z', 'rojo') + H.p('M-22 -22 Q-30 -12 -24 0', 'lib'), 0, 'corazon') + H.p('M186 92 H214 L222 70 L234 116 L246 56 L256 92 H320', 'lio') + H.t(252, 150, '1.2 latidos por segundo', 's'),
    () => H.g(170, 146, 1, veces(12).map(i => H.r(-80 + (i % 3) * 2, -10 - i * 9, 160, 7.6, i % 2 ? 'papel' : 'gris', 1)).join('') + H.r(-94, -2, 188, 6, 'barro2'), 0, 'resma') + H.p('M272 36 V144 M264 44 L272 34 L280 44 M264 136 L272 146 L280 136', 'lia') + H.t(292, 94, '50', 'b ha', 'start') + H.t(292, 110, 'mm', 's hm', 'start'),
    () => H.r(76, 116, 188, 34, 'gris', 6) + H.r(132, 124, 76, 18, 'negro', 3) + H.t(170, 138, '2.5', 's ho') + H.p('M90 108 H250 L238 116 H102 Z', 'gris2') + [[128, 88], [160, 84], [194, 88], [146, 64], [178, 62]].map(([x, y], i) => H.g(x, y, 1, H.c(0, 0, 19, i % 2 ? 'rojo' : 'rojo2') + H.c(-6, -7, 4, 'brillo') + H.p('M-6 -17 L0 -22 L6 -17 L0 -14 Z', 'verde'), 0, `tomate${i}`)).join(''),
  ]);

  xpNarra('ari-decimales-3', {
    historia: simMira('nr-de-delft', 'Esta es la historia de un vendedor de telas que descubrió un mundo **en una gota**.', {}, [
      ['Delft, Países Bajos. Antonie van Leeuwenhoek vende telas y fabrica lentes diminutas.', {}],
      ['Quiere saber por qué pica la pimienta, y la deja semanas en agua.', { w: 1 }],
      ['En 1676 mira una gota. ¡Está llena de animalitos que nadan!', { z: 1, n: 8 }],
      ['Lo escribe a Londres. Pero ¿cuánto miden? Ninguna regla alcanza.', { n: 7.2 }],
      ['Su idea: compararlos con un grano de arena. Y, con eso, multiplicar y dividir.', { n: 0, arena: 1 }],
    ], 'Para medir lo muy pequeño, se **multiplica** y se **divide** con decimales.'),
    recuerda: xpLazo('ari-operar-3', simHaz('nr-de-granos', 'Multiplicar es repetir. Cada grano de arena mide **0.6 mm**: ponlos en fila hasta medir 2.4 mm.',
      { hasta: (c, v) => v.n === 4, sol: { n: 4 }, predice: { q: '¿Cuántos granos son?', ops: ['4', '3', '24'], bien: 0, porque: '4 veces 6 décimas son 24 décimas: 2 enteros y 4 décimas.' } }, '4 × 0.6 = 2.4: se multiplican las **décimas**, como cualquier cosa que se cuenta.')),
    ideas: [
      ['Corre el punto', ['corre-coma', 'de-cuentas-iguales'],
        simMira('nr-de-punto', 'Una lente que agranda 10 veces **corre el punto** un lugar a la derecha.', {}, [
          ['Un animalito mide 0.025 milímetros. A simple vista no se ve.', {}, '$0.025$'],
          ['Diez veces más grande: cada cifra vale diez veces más.', { i: 1 }, '$0.025 \\times 10 = 0.25$'],
          ['Por 100, el punto corre dos lugares.', { i: 2 }, '$0.025 \\times 100 = 2.5$'],
          ['Por 10 000, cuatro. Donde no hay cifra, se pone un 0.', { i: 4 }, '$0.025 \\times 10\\,000 = 250$'],
          ['Dividir hace lo contrario: corre el punto a la izquierda.', { i: 2 }, '$250 \\div 100 = 2.5$'],
        ], '× corre a la **derecha**; ÷, a la **izquierda**.'),
        simHaz('nr-de-punto', 'Un cabello mide **0.08 mm** de grueso. Corre el punto para ver cuánto medirá en una lente que agranda **100 veces**.',
          { v: { s: '008000', i0: 0, i: 0, cosa: 'pelo' }, hasta: (c, v) => v.i === 2, sol: { i: 2 }, predice: { q: '¿Cuánto se verá?', ops: ['0.8 mm', '8 mm', '800 mm'], bien: 1, porque: '100 tiene dos ceros: dos lugares a la derecha.' } }, '0.08 × 100 = 8: el punto quedó al final y ya no se escribe.'),
        xpLazo('ari-fracciones-4', simHaz('nr-de-punto', 'Multiplicar por 0.01 es tomar **la centésima parte**. Corre el punto y calcula 3.4 × **0.01**.',
          { v: { s: '003400', i0: 2, i: 2, cosa: 'bicho' }, hasta: (c, v) => v.i === 0, sol: { i: 0 }, predice: { q: '¿Cuánto da?', ops: ['0.034', '340', '0.34'], bien: 0, porque: 'La centésima parte es dividir entre 100: dos lugares a la izquierda.' } }, '× 0.1 es lo mismo que ÷ 10, y × 0.01 lo mismo que ÷ 100.'))],
      ['Decimal por decimal', ['de-area-decimal'],
        simMira('nr-de-area', 'El cuadrado mide **1 por 1** milímetro y tiene 100 cuadritos. Un pedazo de él es una multiplicación.', { w: 10, h: 10 }, [
          ['El cuadrado entero: 100 cuadritos de 100.', {}, '$1 \\times 1 = 1$'],
          ['Toma solo 0.7 del ancho: siete columnas.', { w: 7 }, '$0.7$'],
          ['Y de ahí, 0.3 del alto: tres filas.', { h: 3 }, '$0.7 \\times 0.3$'],
          ['Quedan 7 por 3 cuadritos, y cada uno es una centésima.', {}, '$0.7 \\times 0.3 = 0.21$'],
          ['0.21 es menos que 0.7: tomaste apenas un pedazo de un pedazo.', {}, '$0.21 < 0.7$'],
        ], 'Décimas por décimas dan **centésimas**.'),
        xpLazo('ari-fracciones-4', simHaz('nr-de-area', 'Como $\\tfrac{9}{10}$ de $\\tfrac{5}{10}$. Arma el rectángulo de **0.9** de ancho por **0.5** de alto.',
          { hasta: c => c.w === 9 && c.h === 5, sol: { w: 9, h: 5 }, predice: { q: '¿Cuántos cuadritos cubre?', ops: ['14', '45', '4.5'], bien: 1, porque: '9 columnas por 5 filas: 45 centésimas, es decir 0.45.' } }, '0.9 × 0.5 = 0.45: se multiplica 9 por 5, y son centésimas.'))],
      ['Dónde va el punto', ['de-punto-producto'],
        simMira('nr-de-punto', 'Para multiplicar no hay que alinear puntos. Primero, **olvídalos**; al final, ponlos.', { s: '029400', i0: 3, i: 3, cosa: '', fa: '2.1', fb: '1.4' }, [
          ['Sin puntos, la cuenta es de enteros.', {}, '$21 \\times 14 = 294$'],
          ['Cuenta las cifras después del punto: una en 2.1 y una en 1.4. Son dos.', { dec: 1 }],
          ['El resultado lleva dos: corre el punto dos lugares desde el final.', { i: 1 }, '$2.1 \\times 1.4 = 2.94$'],
          ['Comprueba estimando: 2 por 1.5 es 3. Sí, 2.94 suena bien.', {}, '$2 \\times 1.5 = 3$'],
        ], 'Multiplica sin puntos y deja **tantos decimales** como los dos juntos.'),
        simHaz('nr-de-punto', 'Sin puntos, 32 × 15 = 480. Pon el **punto** en 3.2 × 0.15.',
          { v: { s: '048000', i0: 3, i: 3, cosa: '', fa: '3.2', fb: '0.15' }, hasta: (c, v) => v.i === 0, sol: { i: 0 }, predice: { q: '¿Cuánto da?', ops: ['4.8', '48', '0.48'], bien: 2, porque: 'Una cifra más dos cifras: tres lugares. 0.480 es lo mismo que 0.48.' } }, 'Cuenta los lugares antes de borrar el 0 del final.')],
      ['Dividir', ['de-corre-los-dos'],
        simMira('nr-de-reparte', '**Repartir** un decimal es repartir sus décimas. Hay 2.8 mililitros de agua de pimienta para 4 frascos.', { n: 28, d: 4, t: 0 }, [
          ['2.8 son 28 décimas: cada cuadrito es una.', {}, '$2.8$'],
          ['Ve repartiéndolas entre los cuatro frascos.', { t: 0.5 }, '$28 \\div 4$'],
          ['Listo: 28 entre 4 da 7.', { t: 1 }, '$28 \\div 4 = 7$'],
          ['Tocan 7 décimas en cada frasco.', {}, '$2.8 \\div 4 = 0.7$'],
          ['Escrita, la cuenta es 28 entre 4 y el punto sube derecho. Comprueba: 4 por 0.7 es 2.8.', {}, '$4 \\times 0.7 = 2.8$'],
        ], 'Entre un entero: sube el **punto** derecho.'),
        simHaz('nr-de-reparte', 'Ahora hay **2.4 mililitros**. ¿En cuántos frascos toca repartir para que cada uno tenga **0.4**?',
          { v: { n: 24, d: 2, t: 1 }, hasta: (c, v) => v.d === 6, sol: { d: 6 }, predice: { q: '¿Cuántos frascos?', ops: ['4', '6', '8'], bien: 1, porque: '24 décimas, de 4 en 4: salen 6 frascos.' } }, '2.4 ÷ 6 = 0.4, y también 2.4 ÷ 0.4 = 6.'),
        simMira('nr-de-pareja', '¿Y si el que divide es un decimal? Se corren **los dos puntos** a la vez.', { a: '00600', b: '00050', k: 0 }, [
          ['¿Cuántas veces cabe 0.05 en 0.6? Así cuesta verlo.', {}, '$0.6 \\div 0.05$'],
          ['Mira los dos en una lente que agranda 10 veces.', { k: 1 }, '$6 \\div 0.5$'],
          ['Otras 10 veces: el de abajo ya es entero.', { k: 2 }, '$60 \\div 5 = 12$'],
          ['Los dos crecieron igual, así que cabe el mismo número de veces.', {}, '$0.6 \\div 0.05 = 12$'],
        ], 'Entre un decimal: corre los **dos** puntos.'),
        xpLazo('ari-fracciones-2', simHaz('nr-de-pareja', 'Igual que en las fracciones equivalentes. Corre los puntos de **5.4 ÷ 0.09** hasta que abajo quede un **entero**.',
          { v: { a: '05400', b: '00090', k: 0 }, hasta: (c, v) => v.k === 2, sol: { k: 2 }, predice: { q: '¿Cuánto da la división?', ops: ['6', '0.6', '60'], bien: 2, porque: 'Dos lugares los dos: 540 entre 9 es 60.' } }, 'Si a 5.4 le faltan cifras, se completa con un 0: 540.'))],
      ['¿Crece o se achica?', ['de-cuantas-caben', 'de-agranda-achica'],
        simMira('nr-de-granos', 'Dividir también pregunta **cuántas veces cabe**. Y a veces el resultado sorprende.', { d: 0.7, n: 0, m: 2.1 }, [
          ['¿Cuántos granos de 0.7 mm caben en 2.1 mm?', {}, '$2.1 \\div 0.7$'],
          ['Caben tres: llegan a 0.7, a 1.4 y a 2.1.', { n: 3 }, '$2.1 \\div 0.7 = 3$'],
          ['¡Dio más que 2.1! Es que cada grano mide menos de 1.', {}, '$3 > 2.1$'],
          ['Si fueran más finos cabrían más todavía: de 0.3 mm caben siete.', { d: 0.3, n: 7 }, '$2.1 \\div 0.3 = 7$'],
        ], 'Entre **menos de 1**, el resultado crece.'),
        simHaz('nr-de-granos', '¿Cuántos granos de **0.8 mm** caben en **4 mm**? Ponlos en fila.',
          { v: { d: 0.8, n: 0, m: 4 }, hasta: (c, v) => v.n === 5, sol: { n: 5 }, predice: { q: '¿Cuántos caben?', ops: ['5', '2', '3.2'], bien: 0, porque: '4 son 40 décimas, y 40 entre 8 es 5.' } }, '4 ÷ 0.8 = 5, más que 4. Se comprueba: 5 × 0.8 = 4.'),
        simHaz('nr-de-oruga', 'Al multiplicar pasa al revés. La oruga mide 6 en la foto: multiplícala para que quede de **3**.',
          { hasta: (c, v) => v.f === 5, sol: { f: 5 }, predice: { q: '¿Por qué número hay que multiplicar?', ops: ['Menor que 1', 'Por 1', 'Mayor que 1'], bien: 0, porque: 'Por 0.5 queda la mitad. Multiplicar no siempre agranda.' } }, 'Por menos de 1, **se achica**; por más de 1, crece.')],
    ],
    aparece: simMira('nr-de-v3', 'Tu **corazón** también multiplica decimales.', {}, [
      ['Si late 1.2 veces por segundo, en un minuto late 72.', {}, '$1.2 \\times 60 = 72$'],
      ['Una hoja de papel tiene unos 0.1 mm de grueso. Y 500 hojas, unos 5 centímetros.', { s: 1 }, '$0.1 \\times 500 = 50\\ \\text{mm}$'],
      ['En la plaza: 2.5 kilos de tomate a 3.2 mil el kilo.', { s: 2 }, '$2.5 \\times 3.2 = 8$'],
      ['Y si pagaste 8 mil por 2.5 kilos, dividir te dice el precio del kilo.', {}, '$8 \\div 2.5 = 3.2$'],
    ], '**Por** cada uno: se multiplica. **Cuánto toca** o cuántas caben: se divide.'),
    error: simHaz('nr-de-area', 'Error común: decir que 0.3 × 0.2 es 0.6. Arma **0.3** de ancho por **0.2** de alto y cuenta los cuadritos.',
      { hasta: c => c.w === 3 && c.h === 2, sol: { w: 3, h: 2 }, predice: { q: '¿Cuánto da de verdad?', ops: ['0.6', '0.06', '6'], bien: 1, porque: 'Son 6 cuadritos de 100: 6 centésimas. 0.6 serían sesenta.' } }, '6 centésimas necesitan dos casillas después del punto: 0.06.'),
    problema: simHaz('nr-de-punto', 'En una foto que agranda 400 veces, un glóbulo rojo mide 3 mm. 3 ÷ 4 = **0.75**; falta dividir **entre 100**.',
      { v: { s: '000750', i0: 2, i: 2, cosa: 'globulo' }, hasta: (c, v) => v.i === 0, sol: { i: 0 }, predice: { q: '¿Cuánto mide de verdad, en mm?', ops: ['0.075', '75', '0.0075'], bien: 2, porque: 'Dos lugares a la izquierda, y ceros en los huecos.' } }, 'Un glóbulo rojo mide 0.0075 mm. En un milímetro caben más de 130.'),
    final: simMira('nr-de-delft', 'Vuelve a la gota. Leeuwenhoek **multiplicó** hasta saber cuántos había.', { z: 1, n: 8 }, [
      ['Comparó cada animalito con un grano de arena, y el grano con la gota.', { n: 0, arena: 1 }],
      ['La cuenta le dio más de dos millones y medio en una sola gota.', { arena: 0, n: 8, carta: 1 }],
      ['Le pareció tan increíble que publicó mucho menos: «un millón».', { mucho: 1 }],
      ['En Londres dudaron, hasta que en 1677 Robert Hooke repitió el experimento y también los vio.', { carta: 0, n: 7.4 }],
      ['Eran microbios. Un vendedor de telas los había medido sin regla.', { n: 8 }],
    ], 'Lo que ninguna regla mide, se alcanza multiplicando y dividiendo.'),
    cierre: 'Estima antes de poner el punto: por menos de 1 se achica, entre menos de 1 crece.',
  });

  // ================================================================================== 4 · la película de los ceros (Charles y Ray Eames, 1977)
  // Cada cuadro de la película, centrado en 0,0 y de unos 130 de alto.
  const acostada = (x, y, cls, pelo) => H.r(x - 9, y + 26, 7, 28, 'gris2', 3) + H.r(x + 2, y + 26, 7, 28, 'gris2', 3) + H.r(x - 17, y + 4, 6, 24, cls, 3) + H.r(x + 11, y + 4, 6, 24, cls, 3) + H.r(x - 12, y - 1, 24, 32, cls, 8) + H.c(x, y - 12, 10, pelo) + H.c(x, y - 9, 7, 'piel2');
  const CUADROS = [
    () => H.c(0, 0, 60, 'velo') + [[0, 0], [15, 5], [-13, 8], [4, -15], [-9, -11], [9, 17], [-5, 19]].map(([x, y], i) => H.c(x, y, 11, i % 2 ? 'rojo' : 'azul') + H.c(x - 3, y - 4, 2.6, 'brillo')).join(''),
    () => H.c(0, 0, 58, 'piel1') + H.c(4, 4, 24, 'tela2') + H.c(8, 8, 9, 'rojo2') + [[-34, -18], [-30, 26], [28, -36], [40, 14], [6, 42]].map(([x, y]) => H.e(x, y, 7, 4, 'barro2')).join('') + H.c(0, 0, 58, 'lio'),
    () => H.p('M-34 60 L-30 4 Q-34 -34 -24 -36 Q-18 -36 -17 -8 L-13 -8 Q-13 -54 -5 -54 Q3 -54 3 -8 L7 -8 Q9 -50 16 -49 Q23 -47 21 -4 L25 -2 Q30 -30 36 -27 Q41 -24 36 6 L30 60 Z', 'piel2') + H.p('M-22 14 Q0 4 26 16 M-24 28 Q-4 20 6 46', 'lib fino'),
    () => H.r(-62, -62, 124, 124, 'hoja') + H.r(-48, -50, 96, 100, 'rojo', 3) + veces(5).map(i => H.r(-48 + i * 20, -50, 8, 100, 'velo')).join('') + acostada(-24, -10, 'tela1', 'pelo') + acostada(12, -8, 'tela3', 'barro2') + H.c(34, -30, 9, 'blanco') + H.c(34, -30, 5, 'oro') + H.r(28, 22, 16, 20, 'barro', 3),
    () => H.r(-62, -62, 124, 124, 'verde') + H.p('M-62 34 Q-10 20 62 44 V62 H-62 Z', 'agua') + H.p('M-62 -10 Q0 -26 62 0', 'lig grueso') + [[-40, -40], [-14, -46], [22, -40], [44, -28], [-46, 10], [34, 18], [-20, 16]].map(([x, y]) => H.c(x, y, 9, 'hoja2')).join('') + H.r(-3, -4, 6, 7, 'rojo'),
    () => H.g(0, 0, 1, H.c(0, 0, 56, 'agua') + H.p('M-36 -34 Q-16 -48 -4 -34 Q4 -20 -10 -12 Q-14 4 -26 -6 Q-42 -14 -36 -34 Z M2 6 Q20 0 22 16 Q18 40 6 44 Q-4 24 2 6 Z M22 -36 Q42 -30 44 -12 Q32 -8 24 -18 Z', 'hoja') + H.p('M-48 -22 Q-10 -34 40 -26 M-54 6 Q0 -4 52 10 M-44 30 Q0 22 40 34', 'lib fino') + H.e(-18, -28, 20, 12, 'velo'), 0, 'mundo'),
    () => H.g(0, 0, 1, H.c(0, 0, 13, 'luz'), 0, 'nucleo') + H.p(veces(2).map(b => veces(26).map(i => { const a = i * 0.24 + b * Math.PI, r = 8 + i * 2; return `${i ? 'L' : 'M'}${Math.round(r * Math.cos(a) * 10) / 10} ${Math.round(r * Math.sin(a) * 8) / 10}`; }).join(' ')).join(' '), 'lib grueso') + [[-40, 24], [36, -30], [48, 20], [-30, -36], [10, 42]].map(([x, y]) => H.c(x, y, 1.8, 'luz')).join(''),
  ];
  const ROTULOS = ['un núcleo: 0.00000000000001 m', 'una célula: 0.00001 m', 'una mano: 0.1 m', 'la manta: 1 m', 'el parque: 100 m', 'la Tierra: 10 000 000 m', 'una galaxia: un 1 y 21 ceros'];
  M['nr-de-eames'] = relato(184, { i: 3, cam: 0 }, v => H.noche(184) + CUADROS.map((f, k) => H.f(c01(1.15 - Math.abs(k - v.i) * 1.4), H.g(170, 80, 0.98 * 2.4 ** (k - v.i), f(), 0, `cuadro${k}`), `f${k}`)).join('')
    + H.r(104, 14, 132, 132, 'lib') + ['M104 28 V14 H118', 'M222 14 H236 V28', 'M236 132 V146 H222', 'M118 146 H104 V132'].map(d => H.p(d, 'lio grueso')).join('') + H.t(170, 170, ROTULOS[Math.max(0, Math.min(6, R(v.i)))], 's')
    + H.f(v.cam, H.g(48, 128, 1, H.r(-22, -26, 38, 24, 'negro', 4) + H.c(-10, -34, 9, 'gris2') + H.c(8, -34, 9, 'gris2') + H.c(-10, -34, 3, 'gris') + H.c(8, -34, 3, 'gris') + H.p('M16 -20 L28 -26 V-4 L16 -10 Z', 'gris') + H.p('M-4 -2 L-20 30 M-4 -2 L12 30 M-4 -2 V28', 'lig'), 0, 'camara'), 'cam'));

  // El cuadrado de 100. Con p = 'a/b', cada parte son 100/b cuadritos (las partes se turnan de tono).
  const cuadro100 = (K, n, tam) => veces(100).map(i => { const x = AX + Math.floor(i / 10) * AU, y = AY + (9 - i % 10) * AU, on = c01(n - i), par = Math.floor(i / tam) % 2; return K.r(x + 0.7, y + 0.7, AU - 1.4, AU - 1.4, 'fc', 2) + (par ? K.f(0.16, K.r(x + 0.7, y + 0.7, AU - 1.4, AU - 1.4, 'fk', 2)) : '') + (on > 0.05 ? K.r(x + 0.7, y + 0.7, AU - 1.4, (AU - 1.4) * on, par ? 'fG' : 'fA', 2) : ''); }).join('') + K.r(AX, AY, 150, 150, 'fo');
  M['nr-de-centesimas'] = {
    alto: 186, v: { b: '20', a: 1, n: 0 },
    mandos: { a: { et: 'Cuántas partes', min: 0, max: 25, paso: 1, cara: 'h', limita: v => ({ a: Math.min(v.a, +v.b) }), en: v => [AX + 150 * Math.min(1, v.a / v.b), AY + 162], de: (x, y, v) => (x - AX) / 150 * v.b } },
    calc: v => ({ a: R(v.a), n: R(R(v.a) * 100 / v.b) }),
    dib: (v, K, c) => cuadro100(K, v.a * 100 / v.b, 100 / v.b) + K.t(284, 70, c.n, 'B ta') + K.t(284, 92, 'de 100', 's tm') + K.t(38, 74, c.a, 'b') + K.l(26, 82, 50, 82, 'ls') + K.t(38, 100, v.b, 'b'),
    lee: (v, c) => `$\\dfrac{${c.a}}{${v.b}} = \\dfrac{${c.n}}{100} = ${(c.n / 100).toFixed(2)}$`, dice: (v, c) => `Cada parte son ${100 / v.b} cuadritos. ${c.a} ${c.a === 1 ? 'parte' : 'partes'}: ${c.n} de 100.`,
  };
  M['nr-de-simplifica'] = {
    alto: 172, v: { n: 16, g: 1 },
    mandos: { g: { et: 'Cuadritos por grupo', min: 1, max: 10, paso: 1, cara: 'v', en: v => [AX - 16, AY + 150 - v.g * AU], de: (x, y) => (AY + 150 - y) / AU } },
    calc: v => { const g = R(v.g); return { g, ok: v.n % g === 0 && 100 % g === 0 }; },
    dib: (v, K, c) => cuadro100(K, v.n, c.g) + K.l(AX - 16, AY + 150, AX - 16, AY + 150 - v.g * AU, 'lo') + K.t(284, 70, c.ok ? v.n / c.g : '?', 'B ta') + K.t(284, 92, c.ok ? `de ${100 / c.g}` : 'no cuadra', c.ok ? 'b tm' : 's to'),
    lee: (v, c) => `$0.${v.n} = \\dfrac{${v.n}}{100}${c.ok && c.g > 1 ? ` = \\dfrac{${v.n / c.g}}{${100 / c.g}}` : ''}$`, dice: (v, c) => (c.g === 1 ? 'De uno en uno: 16 de 100.' : c.ok ? `En grupos de ${c.g}: ${v.n / c.g} grupos de ${100 / c.g}. Cuadra.` : `En grupos de ${c.g} sobran cuadritos.`),
  };

  // La división como una ronda: lo que sobra en cada paso es un punto del círculo. n: cuántas cifras van.
  const ronda = p => { const [a, b] = p.split('/').map(Number), res = [a], cif = []; let r = a, ini = -1; for (let i = 0; i < 9; i++) { if (!r) break; cif.push(Math.floor(r * 10 / b)); r = r * 10 % b; const ya = res.indexOf(r); if (ini < 0 && r && ya >= 0) { ini = ya; res.fin = i + 1; } res.push(r); } return { a, b, res, cif, ini, fin: res.fin || 0 }; };
  M['nr-de-ronda'] = {
    alto: 184, v: { p: '1/3', n: 0 },
    mandos: { n: { et: 'Cuántas cifras', min: 0, max: 8, paso: 1, cara: 'h', limita: v => ({ n: Math.min(v.n, ronda(v.p).cif.length) }), en: v => [177 + v.n * 19, 114], de: x => (x - 177) / 19 } },
    calc: v => { const q = ronda(v.p), n = Math.min(R(v.n), q.cif.length); return { ...q, n, sobra: q.res[n], cierra: q.ini >= 0 && n >= q.fin }; },
    dib(v, K, c) {
      const P = r => [74 + 56 * Math.sin(r * 2 * Math.PI / c.b), 80 - 56 * Math.cos(r * 2 * Math.PI / c.b)], k = Math.min(Math.floor(v.n + 1e-6), c.cif.length), q = k < c.cif.length ? v.n - k : 0, A = P(c.res[k]), B = P(c.res[Math.min(k + 1, c.cif.length)]), yo = [A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q];
      return K.c(74, 80, 56, 'fn') + veces(k).map(i => { const a = P(c.res[i]), b = P(c.res[i + 1]); return c.res[i] === c.res[i + 1] ? K.c(a[0], a[1], 17, 'lo') : K.l(...a, ...b, c.ini >= 0 && i >= c.ini && c.cierra ? 'lo' : 'la'); }).join('') + (q > 0.02 ? K.l(...A, ...yo, 'la d') : '')
        + veces(c.b).map(r => K.c(...P(r), 11, 'fc') + (r ? '' : K.c(...P(r), 11, 'fg')) + K.t(P(r)[0], P(r)[1] + 4.5, r, 's')).join('') + K.c(...yo, 13, 'fo') + K.t(74, 170, 'lo que sobra', 's tm')
        + K.t(167, 76, '0.', 'b', 'end') + c.cif.slice(0, 8).map((d, i) => (i < c.n ? K.r(169 + i * 19, 58, 17, 26, c.cierra && i >= c.ini && i < c.fin ? 'fg' : 'fa', 3) + K.t(177.5 + i * 19, 76, d, 'b') : K.r(169 + i * 19, 58, 17, 26, 'fc', 3))).join('') + (c.cierra ? K.l(170 + c.ini * 19, 49, 185 + (c.fin - 1) * 19, 49, 'lg') : '') + K.l(177, 114, 329, 114, 'gr');
    },
    lee(v, c) { const s = c.cif.join(''), f = `\\dfrac{${c.a}}{${c.b}} = `; return `$${f}${c.cierra ? `0.${s.slice(0, c.ini)}\\overline{${s.slice(c.ini, c.fin)}}` : !c.sobra ? `0.${s}` : `0.${s.slice(0, c.n)}\\ldots`}$`; },
    dice: (v, c) => (!c.n ? `Hay ${c.a} para repartir entre ${c.b}: hacen falta décimas.` : !c.sobra ? 'Sobra 0: se acabó la división.' : c.cierra ? 'Volvió a sobrar lo mismo que antes: las cifras se repiten.' : `Sobra ${c.sobra}: sigue bajando un 0.`),
  };

  // Un número de abajo, sus primos y si el decimal acaba.
  const mcd = (a, b) => (b ? mcd(b, a % b) : a), primos = n => { const r = []; for (let p = 2; n > 1; p++) while (n % p === 0) { r.push(p); n /= p; } return r; };
  M['nr-de-acaba'] = {
    alto: 184, v: { a: 3, d: 16 },
    mandos: { d: { et: 'El número de abajo', min: 4, max: 16, paso: 1, cara: 'h', en: v => [26 + (v.d - 4) * 24, 154], de: x => (x - 26) / 24 + 4 } },
    calc(v) { const d = R(v.d), g = mcd(v.a, d), n = v.a / g, b = d / g, f = primos(b); return { d, g, n, b, f, ok: f.every(p => p === 2 || p === 5), q: v.a / d }; },
    dib: (v, K, c) => { const fr = (x, a, b, cls) => K.t(x, 44, a, `B ${cls}`) + K.l(x - 18, 54, x + 18, 54, 'ls') + K.t(x, 82, b, `B ${cls}`); return fr(48, v.a, c.d, '') + (c.g > 1 ? K.t(98, 62, '=', 'B') + fr(142, c.n, c.b, 'tg') + K.t(98, 100, `entre ${c.g}`, 's tm') : '')
      + K.t(256, 26, c.f.length ? `${c.b} está hecho de` : `${c.b}: entero`, 's tm') + c.f.map((p, i) => { const x = 256 + (i - (c.f.length - 1) / 2) * 36, ok = p === 2 || p === 5; return K.r(x - 16, 38, 32, 34, ok ? 'fa' : 'fg', 6) + K.t(x, 61, p, 'b'); }).join('') + K.t(256, 100, c.ok ? 'acaba' : 'se repite', `b ${c.ok ? 'ta' : 'tg'}`)
      + K.l(26, 154, 314, 154, 'gr') + veces(13).map(i => K.t(26 + i * 24, 180, i + 4, 's tm')).join(''); },
    lee: (v, c) => `$\\dfrac{${v.a}}{${c.d}}${c.g > 1 ? ` = ${c.b === 1 ? c.n : `\\dfrac{${c.n}}{${c.b}}`}` : ''}${c.b === 1 ? '' : c.ok ? ` = ${sg(c.q)}` : ` = ${String(c.q).slice(0, 7)}\\ldots`}$`, dice: (v, c) => (c.b === 1 ? 'Al simplificar queda un entero.' : c.ok ? `Abajo ${c.f.length === 1 ? 'hay un' : 'hay solo'} ${[...new Set(c.f)].join(' y ')}: el decimal acaba.` : `Abajo hay un ${c.f.find(p => p !== 2 && p !== 5)}: el decimal se repite sin fin.`),
  };

  // La regla de las potencias de diez, con algo de cada tamaño.
  const TAM = {
    '-5': ['Un glóbulo rojo', () => H.c(0, 0, 40, 'rojo') + H.c(0, 0, 17, 'rojo2') + H.e(-16, -20, 12, 6, 'brillo')],
    '-4': ['Un grano de polen', () => veces(14).map(i => { const a = i * Math.PI / 7; return H.p(`M${30 * Math.cos(a - 0.14)} ${30 * Math.sin(a - 0.14)} L${44 * Math.cos(a)} ${44 * Math.sin(a)} L${30 * Math.cos(a + 0.14)} ${30 * Math.sin(a + 0.14)} Z`, 'barro'); }).join('') + H.c(0, 0, 33, 'oro') + [[-12, -10], [10, -14], [14, 10], [-8, 14]].map(([x, y]) => H.c(x, y, 5, 'barro')).join('')],
    '-3': ['La cabeza de un alfiler', () => H.r(-3, 4, 6, 46, 'gris') + H.c(0, -10, 24, 'rojo') + H.e(-8, -18, 8, 5, 'brillo')],
    '-2': ['Un fríjol', () => H.p('M-38 6 Q-40 -26 -8 -24 Q4 -14 16 -24 Q42 -24 38 6 Q30 32 0 30 Q-32 30 -38 6 Z', 'rojo2') + H.e(4, -14, 8, 4, 'papel') + H.e(-20, -6, 9, 5, 'brillo')],
    '-1': ['Una mariposa', () => H.p('M0 0 Q-20 -48 -46 -36 Q-52 -8 0 4 Q52 -8 46 -36 Q20 -48 0 0 Z', 'azul') + H.p('M0 4 Q-42 4 -34 32 Q-14 42 0 8 Q14 42 34 32 Q42 4 0 4 Z', 'lima') + H.e(0, 4, 4, 20, 'negro') + H.p('M-1 -14 Q-6 -30 -14 -32 M1 -14 Q6 -30 14 -32', 'lib fino')],
    0: ['Una niña pequeña', () => H.persona(0, 44, 1.18, { tela: 1, pelo: 'largo', mano: [20, -40] })],
    1: ['Un bus', () => H.r(-54, -24, 108, 46, 'oro', 6) + veces(5).map(i => H.r(-47 + i * 20, -16, 15, 16, 'vidrio', 2)).join('') + H.r(-54, 8, 108, 5, 'rojo') + H.c(-30, 24, 10, 'negro') + H.c(30, 24, 10, 'negro') + H.c(-30, 24, 4, 'gris') + H.c(30, 24, 4, 'gris')],
    2: ['Una cancha de fútbol', () => H.r(-56, -34, 112, 68, 'hoja', 2) + veces(4).map(i => H.r(-56 + i * 28, -34, 14, 68, 'velo')).join('') + H.p('M0 -34 V34 M-56 -14 H-40 V14 H-56 M56 -14 H40 V14 H56', 'lib') + H.c(0, 0, 11, 'lib')],
    3: ['Un cerro', () => H.p('M-62 40 L-22 -24 L-8 -6 L12 -38 L62 40 Z', 'monte') + H.p('M12 -38 L0 -18 L10 -22 L18 -14 L25 -18 Z', 'nieve') + [[-40, 34], [-20, 36], [30, 35]].map(([x, y]) => H.c(x, y, 5, 'hoja2')).join('')],
  };
  const EX = e => 36 + (e + 5) * 33.5;
  M['nr-de-escala'] = {
    alto: 184, v: { e: 0 },
    mandos: { e: { et: 'El exponente', min: -5, max: 3, paso: 1, cara: 'h', en: v => [EX(v.e), 148], de: x => (x - 36) / 33.5 - 5 } },
    calc: v => ({ e: R(v.e), n: (10 ** R(v.e)).toFixed(Math.max(0, -R(v.e))) }),
    dib: (v, K, c) => H.noche(184) + Object.keys(TAM).map(k => { const d = +k - v.e; return Math.abs(d) < 0.75 ? H.f(c01(1.3 - Math.abs(d) * 2), H.g(170, 66, 1.12 * 2 ** d, TAM[k][1](), 0, `cosa${k}`), `ve${k}`) : ''; }).join('') + H.l(EX(-5), 148, EX(3), 148, 'lib') + veces(9).map(i => H.l(EX(i - 5), 144, EX(i - 5), 152, 'lib') + H.t(EX(i - 5), 176, String(i - 5).replace('-', '−'), `s ${i - 5 === c.e ? 'ho' : 'hm'}`)).join(''),
    lee: (v, c) => `$10^{${c.e}} = ${sg(c.n)}\\ \\text{m}$`, dice: (v, c) => `${TAM[c.e][0]}: cerca de ${sg(c.n)} ${c.e > 0 ? 'metros' : c.e ? 'de metro' : 'metro'}.`,
  };

  // Un número y su punto: cuántos lugares corre es el exponente.
  M['nr-de-cientifica'] = {
    alto: 168, v: { s: '150000000', i0: 8, i: 8 },
    mandos: { i: { et: 'Dónde va el punto', min: 0, max: 8, paso: 1, cara: 'h', limita: v => v.i <= v.s.length - 1, en: v => { const w = Math.min(44, 304 / v.s.length); return [Math.min(334, 170 + (v.i + 1 - v.s.length / 2) * w), 136]; }, de: (x, y, v) => (x - 170) / Math.min(44, 304 / v.s.length) - 1 + v.s.length / 2 } },
    calc: v => { const i = R(v.i), m = vale(v.s, i); return { i, m, e: R(v.i0) - i, ok: m >= 1 && m < 10, n: vale(v.s, v.i0) }; },
    dib(v, K, c) {
      const w = Math.min(44, 304 / v.s.length), X = i => 170 + (i + 0.5 - v.s.length / 2) * w, P = i => X(i) + w / 2, u = [...v.s].findIndex(d => d !== '0'), f = [...v.s].findLastIndex(d => d !== '0'), s = Math.sign(v.i - v.i0), k = Math.abs(v.i - v.i0);
      return veces(Math.ceil(k - 1e-6)).map(j => { const a = P(v.i0 + s * j), b = P(v.i0 + s * Math.min(j + 1, k)); return K.pl(veces(9).map(t => [a + (b - a) * t / 8, 58 - 18 * Math.sin(Math.PI * t / 8)]), 'lo'); }).join('') + K.t(170, 24, c.e ? `${Math.abs(c.e)} ${Math.abs(c.e) === 1 ? 'salto' : 'saltos'}` : '', 'b to')
        + [...v.s].map((d, i) => { const on = i >= Math.min(u, c.i) && i <= Math.max(f, c.i); return K.r(X(i) - w / 2 + 2, 66, w - 4, 44, on ? (c.ok && i === c.i ? 'fg' : 'fa') : 'fc', 5) + (on ? K.t(X(i), 96, d, w > 38 ? 'B' : 'b') : K.t(X(i), 96, d, 's tm')); }).join('') + K.c(P(v.i), 108, 4.4, 'fO');
    },
    lee: (v, c) => `$${sg(c.n)} = ${sg(c.m)}${c.e ? ` \\times 10^{${c.e}}` : ''}$`, dice: (v, c) => (c.ok ? `Queda una sola cifra antes del punto${c.e ? `, y el exponente es ${sg(c.e)}` : ''}.` : c.m >= 10 ? 'Todavía hay más de una cifra antes del punto.' : 'Antes del punto hay un 0: todavía no.'),
  };

  // Dos torres de pisos ×10. La de la izquierda es fija.
  M['nr-de-torre'] = {
    alto: 190, v: { m0: '', e0: 0, m: '1', e: 0, pot: 1 },
    mandos: { e: { et: 'Pisos de ×10', min: 0, max: 6, paso: 1, cara: 'v', en: v => [v.m0 ? 300 : 236, 140 - v.e * 19], de: (x, y) => (140 - y) / 19 } },
    calc: v => ({ e: R(v.e), n: R(v.m * 10 ** R(v.e) * 10) / 10 }),
    dib(v, K, c) {
      const torre = (x, m, e, n, on) => veces(6).map(i => { const q = c01(e - i); return q > 0.03 ? K.r(x - 34, 140 - (i + q) * 19 + 1, 68, 17 * q, on ? 'fa' : 'fg', 3) + (q > 0.8 ? K.t(x, 140 - i * 19 - 5, '×10', 's') : '') : ''; }).join('') + K.r(x - 34, 141, 68, 24, 'fo', 4) + K.t(x, 159, m, 'b') + K.t(x, 184, sg(n), 'b tm');
      return (v.m0 ? torre(92, v.m0, v.e0, R(v.m0 * 10 ** v.e0), 0) : '') + torre(v.m0 ? 240 : 170, v.m, v.e, c.n, 1) + K.l(v.m0 ? 300 : 236, 140, v.m0 ? 300 : 236, 26, 'gr');
    },
    lee: (v, c) => (v.pot ? `$${v.m} \\times 10^{${c.e}} = ${sg(c.n)}$` : `$${v.m}${' \\times 10'.repeat(c.e)}${c.e ? ` = ${sg(c.n)}` : ''}$`), dice: (v, c) => `${c.e} ${c.e === 1 ? 'piso' : 'pisos'} de ×10: el punto corre ${c.e} ${c.e === 1 ? 'lugar' : 'lugares'}.`,
  };

  const calculadora = t => H.r(108, 12, 124, 156, 'gris2', 10) + H.r(118, 24, 104, 34, 'vidrio', 4) + ti(214, 47, t, 'b', 'end') + veces(16).map(i => H.r(118 + (i % 4) * 27, 70 + Math.floor(i / 4) * 23, 23, 17, i % 4 === 3 ? 'oro' : 'gris', 4)).join('');
  M['nr-de-v4'] = hisVueltas([
    () => calculadora('0.3333333'),
    () => H.g(170, 164, 1, H.p('M-46 -130 H46 L40 -6 Q40 0 32 0 H-32 Q-40 0 -40 -6 Z', 'vidrio') + H.p('M-42 -126 H42 L36 -8 Q36 -4 31 -4 H-31 Q-36 -4 -36 -8 Z', 'cielo') + H.p('M-37.5 -31.5 H37.5 L36 -8 Q36 -4 31 -4 H-31 Q-36 -4 -36 -8 Z', 'blanco') + H.p('M46 -110 Q84 -108 76 -66 Q70 -34 42 -34', 'lib grueso'), 0, 'jarra') + [[0.25, '¼'], [0.5, '½'], [0.75, '¾'], [1, '1 L']].map(([t, s]) => H.l(110, 164 - t * 126, 128, 164 - t * 126, 'lio') + H.t(102, 168 - t * 126, s, 'b ho', 'end')).join(''),
    () => H.p('M0 22 A68 68 0 0 1 0 158 Z', 'oro') + H.p('M0 38 A52 52 0 0 1 0 142 Z', 'luz') + H.c(300, 90, 7, 'azul') + H.p('M92 90 H286 M104 82 L92 90 L104 98 M274 82 L286 90 L274 98', 'lia') + H.t(190, 74, '150 000 000 km', 'b') + H.t(300, 114, 'Tierra', 's'),
    () => calculadora('1.5E8'),
  ]);

  xpNarra('ari-decimales-4', {
    historia: simMira('nr-de-eames', 'Esta es la historia de una película en la que **solo cambian los ceros**.', {}, [
      ['Estados Unidos, 1977. Los diseñadores Charles y Ray Eames filman un picnic, en un cuadro de 1 metro.', { cam: 1 }],
      ['La cámara se aleja: cada diez segundos, el cuadro es diez veces más ancho.', { i: 4, cam: 0 }],
      ['Aparece la Tierra entera. Después, galaxias.', { i: 5 }],
      ['Luego regresa y entra en la mano de quien duerme en la manta.', { i: 2 }],
      ['Llega a una célula, y más adentro. ¿Cómo escribir tamaños tan distintos?', { i: 1 }],
    ], 'Hay números con **demasiados ceros**: hace falta otra manera de escribirlos.'),
    recuerda: xpLazo('ari-decimales-3', simHaz('nr-de-torre', 'Por 10, el punto corre un lugar. El cuadro empieza en **1 metro**: pon pisos de ×10 hasta que mida 1000.',
      { v: { pot: 0 }, hasta: (c, v) => v.e === 3, sol: { e: 3 }, predice: { q: '¿Cuántas veces hay que multiplicar?', ops: ['100', '3', '4'], bien: 1, porque: '1000 tiene tres ceros: 10 × 10 × 10.' } }, 'La película avanza así: **cada salto, un cero**.')),
    ideas: [
      ['De fracción a decimal', ['de-amplifica-cien', 'fraccion-decimal'],
        simMira('nr-de-centesimas', 'Una fracción y un decimal pueden ser **el mismo número** escrito de dos maneras.', {}, [
          ['El cuadrado está partido en 20 partes, y cada una son 5 cuadritos.', {}, '$\\tfrac{1}{20} = \\tfrac{5}{100}$'],
          ['Toma tres partes: 15 cuadritos de 100.', { a: 3 }, '$\\tfrac{3}{20} = \\tfrac{15}{100}$'],
          ['Quince centésimas se escriben 0.15.', {}, '$\\tfrac{3}{20} = 0.15$'],
          ['Con quintos: cada uno son 20 cuadritos. Cuatro quintos, 80.', { b: '5', a: 4 }, '$\\tfrac{4}{5} = 0.80 = 0.8$'],
        ], 'Lleva el de abajo a **10, 100 o 1000**.'),
        simHaz('nr-de-centesimas', 'Ahora hay **25 partes**. Toma $\\tfrac{13}{25}$ y mira qué decimal es.',
          { v: { b: '25', a: 2 }, hasta: (c, v) => v.a === 13, sol: { a: 13 }, predice: { q: '¿Qué decimal es?', ops: ['0.13', '1.325', '0.52'], bien: 2, porque: 'Cada parte son 4 cuadritos: 13 por 4 es 52, de 100.' } }, 'Arriba y abajo se multiplican por lo mismo: aquí, por 4.'),
        simMira('nr-de-ronda', '¿Y si no ves cómo llegar a 100? La fracción es una **división**: divide.', { p: '5/8' }, [
          ['5 entre 8 no alcanza. Cámbialo por 50 décimas.', {}, '$5 \\div 8$'],
          ['50 entre 8: van 6 décimas y sobran 2.', { n: 1 }, '$0.6\\ldots$'],
          ['20 centésimas entre 8: van 2 y sobran 4.', { n: 2 }, '$0.62\\ldots$'],
          ['40 entre 8: van 5 y sobra 0. Se acabó.', { n: 3 }, '$\\tfrac{5}{8} = 0.625$'],
        ], 'O **divide** el de arriba entre el de abajo.'),
        xpLazo('ari-fracciones-2', simHaz('nr-de-simplifica', 'De vuelta: 0.16 son 16 de 100. Agrúpalos en el **grupo más grande** que cuadre arriba y abajo.',
          { hasta: (c, v) => v.g === 4, sol: { g: 4 }, predice: { q: '¿Qué fracción queda?', ops: ['4/25', '1/16', '8/25'], bien: 0, porque: 'De 4 en 4 salen 4 grupos de 25. Con 8 ya no cuadra el 100.' } }, 'De decimal a fracción: escribe sobre 10, 100 o 1000 y **simplifica**.'))],
      ['Sin fin', ['de-sombrero-periodo'],
        simMira('nr-de-ronda', 'Algunas divisiones **nunca terminan**, porque vuelve a sobrar lo mismo.', { p: '1/3' }, [
          ['10 entre 3: van 3 y sobra 1. ¡Lo mismo que al empezar!', { n: 1 }, '$0.3\\ldots$'],
          ['Así que otra vez 3, y otra. No acaba nunca.', { n: 6 }, '$0.333333\\ldots$'],
          ['Se pone una raya sobre lo que se repite: el **período**.', {}, '$\\tfrac{1}{3} = 0.\\overline{3}$'],
          ['Con un sexto, el 1 sale una vez y el 6 se repite. La raya va solo sobre el 6.', { p: '1/6', n: 6 }, '$\\tfrac{1}{6} = 0.1\\overline{6}$'],
        ], 'La raya cubre **solo** las cifras que se repiten.'),
        simHaz('nr-de-ronda', 'Divide **1 entre 7** cifra por cifra. Para cuando vuelva a sobrar 1, como al empezar.',
          { v: { p: '1/7', n: 0 }, hasta: (c, v) => v.n === 6, sol: { n: 6 }, predice: { q: '¿Cuántas cifras salen antes de repetir?', ops: ['1', '6', '10'], bien: 1, porque: 'Al dividir entre 7 solo pueden sobrar 1, 2, 3, 4, 5 o 6.' } }, 'Como lo que sobra tiene pocas opciones, tarde o temprano **se repite**.')],
      ['¿Acaba o se repite?', ['de-acaba-repite'],
        simMira('nr-de-acaba', 'Se puede saber **sin dividir**: basta mirar de qué primos está hecho el de abajo.', { a: 3, d: 16 }, [
          ['10, 100 y 1000 están hechos solo de 2 y de 5.', {}, '$10 = 2 \\times 5$'],
          ['16 es 2 · 2 · 2 · 2. Con cuatro 5 se lleva a 10 000: acaba.', {}, '$16 \\times 625 = 10\\,000$'],
          ['14 tiene un 7. Ningún 10, 100 o 1000 se parte en 7: se repite.', { d: 14 }, '$14 = 2 \\times 7$'],
          ['Pero simplifica primero: 3 de 15 es 1 de 5, y acaba.', { d: 15 }, '$\\tfrac{3}{15} = \\tfrac{1}{5} = 0.2$'],
        ], 'Simplifica: si abajo solo hay **2 y 5**, acaba.'),
        xpLazo('ari-divisibilidad-3', simHaz('nr-de-acaba', 'Lleva el de abajo hasta **12** y mira sus primos.',
          { v: { a: 3, d: 16 }, hasta: (c, v) => v.d === 12, sol: { d: 12 }, predice: { q: '¿Qué pasa con tres doceavos?', ops: ['Acaba', 'Se repite', 'Es un entero'], bien: 0, porque: '12 tiene un 3, pero se va al simplificar: queda 1 de 4.' } }, 'Tres doceavos es un cuarto: 0.25.'))],
      ['Potencias de diez', ['saltos-de-diez'],
        simMira('nr-de-escala', 'La película cabe en una regla: el **exponente** cuenta los saltos de 10.', {}, [
          ['En el centro, 1 metro. Cero saltos.', {}, '$10^{0} = 1$'],
          ['Un salto a la derecha: diez veces más. Un bus.', { e: 1 }, '$10^{1} = 10$'],
          ['Dos saltos: una cancha. Dos ceros.', { e: 2 }, '$10^{2} = 100$'],
          ['A la izquierda se divide: dos saltos, la centésima parte. Un fríjol.', { e: -2 }, '$10^{-2} = 0.01$'],
          ['El menos no es una deuda: dice que es pequeño.', { e: -5 }, '$10^{-5} = 0.00001$'],
        ], 'Exponente negativo: **entre 0 y 1**.'),
        xpLazo('ari-signos-1', simHaz('nr-de-escala', 'La cabeza de un alfiler mide **0.001 metros**. Búscala en la regla.',
          { hasta: (c, v) => v.e === -3, sol: { e: -3 }, predice: { q: '¿Qué exponente es?', ops: ['−2', '3', '−3'], bien: 2, porque: 'De 1 a 0.001 el punto corre tres lugares hacia lo pequeño.' } }, '0.001 = $10^{-3}$. Cuenta **lugares**, no ceros.'))],
      ['Notación científica', ['de-exponente-diez', 'de-arma-cientifica'],
        simMira('nr-de-cientifica', 'Un número corto por una potencia de diez: eso es la **notación científica**.', {}, [
          ['De la Tierra al Sol hay unos 150 000 000 de kilómetros.', {}],
          ['Corre el punto hasta que quede una sola cifra antes: 1.5.', { i: 0 }],
          ['Fueron 8 saltos. Ese es el exponente.', {}, '$1.5 \\times 10^{8}$'],
          ['Con algo pequeño, los saltos van al otro lado y el exponente es negativo.', { s: '00025', i0: 0, i: 3 }, '$0.0025 = 2.5 \\times 10^{-3}$'],
        ], '**Una** cifra (no 0) antes del punto; los saltos son el exponente.'),
        xpLazo('ari-decimales-3', simHaz('nr-de-cientifica', 'Un glóbulo rojo mide **0.0000075 metros**. Corre el punto hasta la forma científica.',
          { v: { s: '00000075', i0: 0, i: 0 }, hasta: c => c.ok, sol: { i: 6 }, predice: { q: '¿Cómo se escribe?', ops: ['75 × 10⁻⁷', '7.5 × 10⁻⁶', '7.5 × 10⁶'], bien: 1, porque: 'Seis saltos, y negativo porque es pequeño. 75 tiene dos cifras.' } }, 'Seis saltos hasta pasar el 7: el exponente es −6.')),
        simMira('nr-de-torre', 'Para comparar, mira primero **el exponente**: son los pisos de ×10.', { m0: '9.5', e0: 4, m: '1.2', e: 0 }, [
          ['9.5 con cuatro pisos.', {}, '$9.5 \\times 10^{4}$'],
          ['1.2 parece poca cosa… pero tiene seis pisos.', { e: 6 }, '$1.2 \\times 10^{6}$'],
          ['Gana el de más pisos: un millón doscientos mil contra noventa y cinco mil.', {}, '$1.2 \\times 10^{6} > 9.5 \\times 10^{4}$'],
          ['Con los mismos pisos, decide el número de abajo.', { e: 4 }, '$1.2 \\times 10^{4} < 9.5 \\times 10^{4}$'],
        ], 'Compara primero el **exponente**.'),
        simHaz('nr-de-torre', 'La Tierra mide de ancho $1.3 \\times 10^{4}$ km. Júpiter, unos **140 000 km**: sube sus pisos.',
          { v: { m0: '1.3', e0: 4, m: '1.4', e: 0 }, hasta: (c, v) => v.e === 5, sol: { e: 5 }, predice: { q: '¿Qué exponente lleva Júpiter?', ops: ['4', '6', '5'], bien: 2, porque: 'De 1.4 a ciento cuarenta mil, el punto corre 5 lugares.' } }, 'Un piso más: Júpiter es unas **once veces** más ancho que la Tierra.')],
    ],
    aparece: simMira('nr-de-v4', 'Prueba en una **calculadora**: 1 ÷ 3.', {}, [
      ['La pantalla se llena de 3 y se corta. El número de verdad sigue sin fin.', {}, '$\\tfrac{1}{3} = 0.\\overline{3}$'],
      ['En la cocina, un cuarto de litro es 0.25 litros.', { s: 1 }, '$\\tfrac{1}{4} = 0.25$'],
      ['En astronomía, casi todo se escribe con potencias de diez.', { s: 2 }, '$1.5 \\times 10^{8}\\ \\text{km}$'],
      ['Y si una calculadora muestra 1.5E8, te está diciendo eso mismo.', { s: 3 }, '$1.5 \\times 10^{8}$'],
    ], 'Fracción, decimal o potencia de diez: elige la que se **lea mejor**.'),
    error: simHaz('nr-de-cientifica', 'Error común: escribir 0.0005 como $5 \\times 10^{-3}$, «porque tiene tres ceros». Corre el **punto** y cuenta los saltos.',
      { v: { s: '00005', i0: 0, i: 0 }, hasta: c => c.ok, sol: { i: 4 }, predice: { q: '¿Cuál es el exponente?', ops: ['−3', '−4', '4'], bien: 1, porque: 'Tres saltos sobre los ceros y uno más para pasar el 5.' } }, 'Se cuentan los **saltos** del punto, no los ceros.'),
    problema: simHaz('nr-de-cientifica', 'La Luna está a unos **384 000 km**. Una nave necesita ese número en notación científica: corre el punto.',
      { v: { s: '384000', i0: 5, i: 5 }, hasta: c => c.ok, sol: { i: 0 }, predice: { q: '¿Cómo queda?', ops: ['3.84 × 10⁵', '38.4 × 10⁴', '3.84 × 10³'], bien: 0, porque: 'Una sola cifra antes del punto, y cinco saltos.' } }, '38.4 × 10⁴ vale lo mismo, pero no es la forma científica.'),
    final: simMira('nr-de-eames', 'Vuelve al picnic. Ahora puedes escribir **todos** sus tamaños.', { i: 3 }, [
      ['La manta: 1 metro.', {}, '$10^{0}$'],
      ['La Tierra mide poco más de diez millones de metros.', { i: 5 }, '$10^{7}$'],
      ['El viaje hacia afuera termina mucho más allá de las galaxias vecinas.', { i: 6 }, '$10^{24}$'],
      ['Y hacia adentro, en un protón, dentro de un átomo de esa mano.', { i: 0 }, '$10^{-16}$'],
      ['Cuarenta saltos de diez, en unos nueve minutos. La llamaron «Potencias de diez».', { i: 3 }],
    ], 'Todo lo que conocemos cabe en unos **cuarenta saltos** de diez.'),
    cierre: 'Cambia un número de vestido sin cambiar cuánto vale: fracción, decimal o potencia de diez.',
  });
}
