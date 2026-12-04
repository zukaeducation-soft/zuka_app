// Preicfes · Matemáticas · mundo icf-ma-finanzas: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Lección 1: Mateo y su abuela ahorran (simple contra compuesto); lección 2: la tienda de doña Rosa (descuentos, IVA, cuotas).
(() => {
  const K = XPK, n2 = x => Math.round(x * 100) / 100;
  const N = x => String(n2(x)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');   // en TeX
  const P = x => String(n2(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');     // en pantalla
  const igual = (a, b) => Math.abs(a - b) < 1e-6;

  // ── Lección 1 ───────────────────────────────────────────────────────────────────────────────────────────────────────
  // La recta del ahorro de Mateo (viene de las funciones lineales): 200 mil al 10 % simple.
  const rX = n => 46 + n * 44, rY = s => 170 - (s - 180) * 0.75;
  const recta = v => {
    let h = K.l(40, 170, 320, 170, 'lm') + K.l(46, 176, 46, 22, 'lm');
    for (let n = 0; n <= 6; n++) h += K.t(rX(n), 188, n, 's tm');
    h += K.t(326, 205, 'años', 's tm', 'end') + K.t(52, 30, 'saldo (mil)', 's tm', 'start');
    const m = (v.s - 200) / 5;
    h += K.l(rX(0), rY(200), rX(6), rY(200 + 6 * m), 'la d');
    h += K.c(rX(0), rY(200), 5, 'fg') + K.t(rX(0) + 10, rY(200) + 16, '200', 's tm', 'start');
    h += K.c(rX(1), rY(230), 5, 'fg') + K.t(rX(1) + 4, rY(230) - 10, '230', 's tm', 'start');
    return h;
  };

  // El frasco de un año: capital abajo, interés encima.
  const fY = s => 170 - (s - 360) * 1.3;
  const frasco = v => {
    let h = K.r(126, 30, 88, 142, 'fc', 14) + K.r(130, fY(400), 80, 170 - fY(400), 'fa', 4);
    if (v.s > 400) h += K.r(130, fY(v.s), 80, fY(400) - fY(v.s), 'fg', 4);
    h += K.t(170, (fY(400) + 170) / 2 + 5, '400', 'b') + K.l(226, fY(400), 250, fY(400), 'lm');
    h += K.t(256, fY(400) + 5, 'capital', 's tm', 'start') + K.t(256, fY(v.s) + 5, v.s > 400 ? 'interés' : '', 's tm', 'start');
    return h + K.t(60, 60, '5 %', 'b tg') + K.t(60, 80, 'anual', 's tm');
  };

  // La torre del préstamo: cada mes se le pone encima el interés de un mes (sin rayas: se calcula).
  const tY = s => 150 - (s - 150) * 1.2;
  const torre = v => {
    let h = K.r(140, 150, 60, 36, 'fa', 3) + K.t(170, 173, '150', 'b');
    if (v.s > 150) h += K.r(140, tY(v.s), 60, 150 - tY(v.s), 'fg', 3);
    for (let s = 160; s <= 240; s += 20) h += K.l(214, tY(s), 222, tY(s), 'lm') + K.t(228, tY(s) + 4, s, 's tm', 'start');
    h += K.r(52, 150 - 9 * 1.2, 40, 9 * 1.2, 'fg', 2) + K.t(72, 166, '1 mes', 's tm');
    return h + K.t(72, 182, '6 % de 150', 's tm');
  };

  // Dos años compuestos: el año 2 gana sobre lo del año 1.
  const bY = s => 180 - (s - 900) * 0.35;
  const barras = v => {
    let h = K.l(16, bY(1000), 300, bY(1000), 'lm d');
    [[24, 1000, 'año 0'], [120, v.a, 'año 1'], [226, v.b, 'año 2']].forEach(([x, s, et]) => {
      h += K.r(x, bY(s), 60, 180 - bY(s), x === 24 ? 'fa' : 'fg', 4) + K.t(x + 30, 196, et, 's tm');
      if (x > 24) h += K.t(x + 30, bY(s) - 18, P(s), 's b');
    });
    return h + K.t(54, bY(1000) - 8, '1 000', 's b');
  };

  // ¿Cuándo se duplica al 15 %? Las dos banderas van dejando su rastro.
  const dX = n => 70 + n * 25, dY = m => 175 - (m - 1) * 95;
  const doble = v => {
    let h = K.l(64, 175, 328, 175, 'lm') + K.l(70, 181, 70, 34, 'lm') + K.l(70, dY(2), 328, dY(2), 'la d') + K.t(318, dY(2) - 6, 'doble', 's tg', 'end');
    for (let n = 0; n <= 10; n += 2) h += K.t(dX(n), 189, n, 's tm');
    const sp = [], cp = [];
    for (let n = 0; n <= v.s; n++) sp.push([dX(n), dY(1 + 0.15 * n)]);
    for (let n = 0; n <= v.c; n++) cp.push([dX(n), dY(Math.pow(1.15, n))]);
    h += K.pl(sp, 'lm') + K.pl(cp, 'lg');
    sp.forEach(q => { h += K.c(q[0], q[1], 3, 'fa'); });
    cp.forEach(q => { h += K.c(q[0], q[1], 3, 'fg'); });
    h += K.l(dX(v.s), 200, dX(v.s), sp.at(-1)[1], 'lm d') + K.l(dX(v.c), 16, dX(v.c), cp.at(-1)[1], 'lm d');
    return h + K.t(8, 204, 'simple', 's tm', 'start') + K.t(8, 20, 'compuesto', 's tg', 'start');
  };

  // Mateo contra su abuela: el tiempo corre y las dos barras crecen.
  const cX = n => 40 + (n - 1) * 29, cY = s => 150 - (s - 100) * 0.8;
  const carrera = v => {
    const m = 100 + 12 * v.n, a = 100 * Math.pow(1.1, v.n);
    let h = K.l(40, 186, 301, 186, 'lm');
    for (let n = 1; n <= 10; n++) h += K.l(cX(n), 182, cX(n), 190, 'lm');
    h += K.r(80, cY(m), 70, 160 - cY(m), 'fa', 4) + K.r(190, cY(a), 70, 160 - cY(a), 'fg', 4);
    h += K.t(115, cY(m) - 8, P(m), 's b') + K.t(225, cY(a) - 8, P(a), 's b');
    h += K.t(115, 176, 'Mateo', 's tm') + K.t(225, 176, 'abuela', 's tm');
    return h + K.t(326, 208, `año ${v.n}`, 's tm', 'end');
  };

  // «Así lo pregunta el examen»: la tabla del saldo como barras, periodo por periodo. n = 0: solo el arranque y los huecos;
  // 1: se marca el arranque; 2: la trampa de sumar siempre lo mismo; 3: multiplicar por el mismo factor.
  const tabla = (C, r, per, rot) => (K2, n) => {
    const f = 1 + r / 100, top = C * f ** 3, y0 = 150, y = s => y0 - 80 * (s - 0.4 * C) / (top - 0.4 * C);
    let h = K2.l(16, y0, 330, y0, 'lm') + K2.t(10, 16, rot, 's tm', 'start');
    h += K2.r(30, y(C), 50, y0 - y(C), 'fa', 4) + K2.t(55, y(C) - 8, P(C), 'b');
    if (n === 1) h += K2.t(55, y(C) - 30, 'arranca aquí', 's ta');
    for (let i = 1; i <= 3; i++) {
      const x = 30 + i * 80, s = n === 2 ? C + C * r / 100 * i : C * f ** i;
      h += n < 2 ? K2.r(x, y(top), 50, y0 - y(top), 'fn', 4) + K2.t(x + 25, (y(top) + y0) / 2 + 6, '?', 'b tm')
        : K2.r(x, y(s), 50, y0 - y(s), n === 2 ? 'ff' : 'fg', 4) + K2.t(x + 25, y(s) - 8, P(s), n === 2 ? 'b tf' : 'b tg');
    }
    for (let i = 0; i <= 3; i++) h += K2.t(55 + i * 80, y0 + 18, `${per} ${i}`, 's tm');
    if (n === 2) h += K2.t(330, 34, `¿sumar ${P(C * r / 100)} cada ${per}?`, 's tf', 'end');
    if (n === 3) h += K2.t(330, 34, `× ${P(f)} cada ${per}`, 's tg', 'end');
    return h;
  };
  const conFig = (p, figura, figs) => ({ ...p, en: { ...p.en, figura }, momentos: p.momentos.map((m, i) => (figs[i] ? { ...m, fig: figs[i] } : m)) });

  xpCambia('icf-ma-finanzas-1', {
    '¿Qué tabla muestra el saldo': p => conFig(p, { alto: 180, alt: 'Barras del saldo: 100 mil en el año 0 y los años 1, 2 y 3 por llenar.', dib: tabla(100, 10, 'año', '100 mil al 10 % anual compuesto') }, { 1: 1, 3: 2, 4: 3 }),
    'Una deuda de 50 mil crece': p => ({ ...p, figura: { alto: 180, alt: 'Barras de la deuda: 50 mil en el mes 0 y los meses 1, 2 y 3 por llenar.', dib: tabla(50, 20, 'mes', '50 mil al 20 % mensual compuesto') } }),
    'Antes de las fórmulas: el **interés**': p => ({ ...p, texto: 'Mateo y su abuela ahorran, cada uno a su manera. Para entenderlos: el **interés** es lo que se paga por usar plata ajena, un **porcentaje** de ella.' }),
    '^': xpHaz('dibujo', 'Mateo ahorra **200** mil al **15 %** anual simple: cada año suma lo mismo, como un plan fijo. Sube el punto del año 5 hasta que la línea pase por el año 1.', {
      conecta: 'icf-ma-lineal-2', dib: recta, v: { s: 200 }, alto: 212,
      manijas: [{ k: 's', min: 200, max: 380, paso: 10, cara: 'v', en: v => [rX(5), rY(v.s)], de: (x, y) => 180 + (170 - y) / 0.75 }],
      metas: { s: 350 }, lee: v => `\\text{año } 5:\\ ${v.s}\\text{ mil}`,
      dice: v => (v.s === 350 ? 'La línea pasa por los dos puntos: sube 30 cada año.' : v.s < 350 ? 'La línea queda por debajo del año 1.' : 'La línea pasa por encima del año 1.'),
      pista: 'En un año subió 30; en cinco años sube cinco veces eso.' },
    'El interés simple es una recta: el capital es donde arranca y el interés de un año, la pendiente.'),
    'Se ahorran 300 mil al 5 % anual': xpHaz('dibujo', 'Se ahorran **400** mil al **5 %** anual. Sube el nivel del frasco hasta lo que hay al final del primer año.', {
      dib: frasco, v: { s: 400 }, alto: 190,
      manijas: [{ k: 's', min: 400, max: 460, paso: 5, cara: 'v', en: v => [170, fY(v.s)], de: (x, y) => 360 + (170 - y) / 1.3 }],
      metas: { s: 420 }, lee: v => `400 + ${v.s - 400} = ${v.s}`,
      dice: v => (v.s === 420 ? 'Eso: el 5 % de 400 son 20.' : v.s === 405 ? 'Ese 5 es la tasa, no el interés: el 5 % de 400 es más.' : v.s > 420 ? 'Te pasaste del 5 %.' : ''),
      pista: 'El 5 % de 400 es cinco veces el 1 % de 400.' },
    'Un año de interés: el capital más su porcentaje.'),
    'Se prestan 150 mil al 6 % mensual': xpHaz('dibujo', 'Se prestan **150** mil al **6 %** mensual simple. El bloque de la izquierda es un mes de interés: sube la torre hasta lo que se debe al **mes 5**.', {
      dib: torre, v: { s: 150 }, alto: 200,
      manijas: [{ k: 's', min: 150, max: 240, paso: 3, cara: 'v', en: v => [170, tY(v.s)], de: (x, y) => 150 + (150 - y) / 1.2 }],
      metas: { s: 195 }, lee: v => `150 + ${v.s - 150} = ${v.s}`,
      dice: v => (v.s === 195 ? 'Cinco meses de 9: se deben 195.' : v.s === 180 ? 'Sumaste 6 por mes: el 6 % de 150 es más que 6.' : v.s === 159 ? 'Eso es un solo mes.' : ''),
      pista: 'Saca el 6 % de 150 y ponlo cinco veces encima.' },
    'Con simple, el interés de cada mes es el mismo: se multiplica por los meses.'),
    'Se ponen 1 000 al 10 % anual compuesto': xpHaz('dibujo', 'Se ponen **1 000** mil al **10 %** anual compuesto. Sube las barras de los años 1 y 2.', {
      dib: barras, v: { a: 1000, b: 1000 }, alto: 205,
      manijas: [{ k: 'a', min: 1000, max: 1300, paso: 10, cara: 'v', en: v => [150, bY(v.a)], de: (x, y) => 900 + (180 - y) / 0.35 },
        { k: 'b', min: 1000, max: 1300, paso: 10, cara: 'v', en: v => [256, bY(v.b)], de: (x, y) => 900 + (180 - y) / 0.35 }],
      cumple: v => v.a === 1100 && v.b === 1210, sol: { a: 1100, b: 1210 },
      lee: v => `${N(1000)} \\to ${N(v.a)} \\to ${N(v.b)}`,
      dice: v => (v.a === 1100 && v.b === 1200 ? 'Sumaste 100 otra vez: el año 2 gana el 10 % de 1 100.' : v.a === 1100 && v.b === 1210 ? 'Eso: el interés del año 1 también gana interés.' : ''),
      pista: 'El año 2 gana el 10 % de lo que había al terminar el año 1.' },
    'Con compuesto, cada año se multiplica por lo mismo: 1.1 y otra vez 1.1.'),
    'Al 15 % anual, pon el primer año': xpHaz('dibujo', 'Al **15 %** anual, corre cada bandera al primer año en que su ahorro pasa la raya del doble. La curva que se dispara es la **exponencial** que viene después.', {
      prepara: 'icf-ma-curvas-2', dib: doble, v: { s: 1, c: 1 }, alto: 218,
      manijas: [{ k: 's', min: 1, max: 10, paso: 1, cara: 'h', en: v => [dX(v.s), 200], de: x => (x - 70) / 25 },
        { k: 'c', min: 1, max: 10, paso: 1, cara: 'h', en: v => [dX(v.c), 16], de: x => (x - 70) / 25 }],
      cumple: v => v.s === 7 && v.c === 5, sol: { s: 7, c: 5 },
      lee: v => `1 + 0.15 \\cdot ${v.s} = ${n2(1 + 0.15 * v.s)}\\qquad 1.15^{${v.c}} \\approx ${n2(Math.pow(1.15, v.c))}`,
      dice: v => (v.s === 7 && v.c === 5 ? 'El compuesto llega en 5 años; el simple tarda 7.' : v.c === 4 ? 'En el año 4 el compuesto aún no llega al doble.' : v.s === 6 ? 'En el año 6 el simple tiene 1.9 veces: no alcanza.' : ''),
      pista: 'Cada bandera va donde su punto cruza la raya por primera vez, no después.' },
    'El compuesto se duplica antes: su curva crece cada vez más rápido.'),
    'A: 100 mil al 12 % anual simple': xpHaz('dibujo', 'Mateo pone **100** mil al **12 %** simple y su abuela, **100** mil al **10 %** compuesto. Corre el tiempo al primer año en que la abuela tiene más.', {
      dib: carrera, v: { n: 1 }, alto: 212,
      manijas: [{ k: 'n', min: 1, max: 10, paso: 1, cara: 'h', en: v => [cX(v.n), 186], de: x => 1 + (x - 40) / 29 }],
      metas: { n: 5 }, lee: v => `100 + 12 \\cdot ${v.n} = ${100 + 12 * v.n}\\qquad 100 \\cdot 1.1^{${v.n}} \\approx ${n2(100 * Math.pow(1.1, v.n))}`,
      dice: v => (v.n < 5 ? 'Mateo va adelante: su tasa es mayor.' : v.n === 5 ? 'Año 5: la abuela pasa, 161.05 contra 160.' : 'La abuela ya iba adelante desde antes.'),
      pista: 'Avanza año por año y compara los dos saldos.' },
    'Una tasa menor, compuesta, termina ganándole a una mayor simple.'),
  });

  // ── Lección 2 ───────────────────────────────────────────────────────────────────────────────────────────────────────
  // El cuaderno de doña Rosa (viene de porcentajes): 40 mil con 30 % de rebaja.
  const eX = p => 40 + p * 6.5;
  const etiqueta = v => {
    let h = K.r(40, 56, 260, 28, 'fc', 6) + K.r(40, 56, eX(v.p) - 40, 28, 'fg', 6);
    for (let p = 0; p <= 40; p += 10) h += K.l(eX(p), 92, eX(p), 100, 'lm') + K.t(eX(p), 116, p, 's tm');
    return h + K.t(40, 40, 'cuaderno · 40 mil · 30 % menos', 's tm', 'start') + K.t(300, 138, 'mil', 's tm', 'end');
  };

  // Las agujas de los multiplicadores: debajo de 1 baja el precio, encima lo sube.
  const mY = m => 180 - (m - 0.8) * 500;
  const agujas = v => {
    let h = K.l(60, mY(1), 290, mY(1), 'la d') + K.t(296, mY(1) + 4, '1', 's tg', 'start');
    for (const m of [0.8, 0.9, 1.1]) h += K.l(60, mY(m), 290, mY(m), 'lm') + K.t(296, mY(m) + 4, m, 's tm', 'start');
    [[110, v.d, '−15 %'], [230, v.a, '+8 %']].forEach(([x, m, et]) => { h += K.l(x, mY(1), x, mY(m), 'lg') + K.t(x, 196, et, 's b'); });
    return h + K.t(30, mY(1) - 6, 'igual', 's tm', 'start');
  };

  // La base y su impuesto encima, contra la raya de lo pagado.
  const iY = s => 175 - (s - 350) * 0.55;
  const impuesto = v => {
    let h = K.r(120, iY(v.b), 60, 175 - iY(v.b), 'fa', 3) + K.r(120, iY(1.1 * v.b), 60, iY(v.b) - iY(1.1 * v.b), 'fo', 3);
    h += K.l(90, iY(550), 280, iY(550), 'la d') + K.t(280, iY(550) - 6, '550 pagado', 's tg', 'end');
    return h + K.t(210, iY(v.b) - (iY(v.b) - iY(1.1 * v.b)) / 2 + 4, '10 %', 's tm', 'start') + K.t(210, iY(v.b) + 16, 'base', 's tm', 'start');
  };

  // Cien cuadritos: el primer 10 % ya se fue; el segundo se saca de lo que quedó.
  const rejilla = v => {
    let h = '';
    for (let c = 0; c < 10; c++) for (let f = 0; f < 10; f++) {
      const k = (c - 1) * 10 + f, cls = c === 0 ? 'mal' : k < v.q ? 'fg' : 'rastro';
      h += K.r(40 + c * 18, 10 + f * 18, 16, 16, cls, 2);
    }
    h += K.l(280, 10, 280, 190, 'lm');
    for (const q of [70, 80, 90]) h += K.t(296, 14 + (90 - q) * 9, `${q} %`, 's tm', 'start');
    return h;
  };

  // Los tenis: precio, con descuento, con IVA.
  const pY = s => 185 - (s - 100) * 1.1;
  const tenis = v => {
    let h = '';
    [[30, 200, 'precio'], [130, v.p, 'con 25 % menos'], [230, v.f, 'con IVA']].forEach(([x, s, et]) => {
      h += K.r(x, pY(s), 50, 185 - pY(s), x === 30 ? 'fa' : 'fg', 4) + K.t(x + 25, 200, et, 's tm');
      h += K.t(x + 25, pY(s) - 18, P(s), 's b');
    });
    return h;
  };

  // El carro que pierde el 20 % cada año: la curva baja cada vez menos (la raya punteada es «restar lo mismo»).
  const vX = n => 50 + n * 64, vY = s => 175 - (s - 450) * 0.28;
  const carro = v => {
    let h = K.l(44, 175, 326, 175, 'lm') + K.l(50, 181, 50, 14, 'lm');
    for (let n = 0; n <= 4; n++) h += K.t(vX(n), 193, n, 's tm');
    h += K.l(vX(0), vY(1000), vX(2.5), vY(500), 'lm d') + K.t(vX(2.5) + 8, vY(500) + 4, 'si restara lo mismo', 's tm', 'start');
    h += K.pl([[vX(0), vY(1000)], [vX(1), vY(800)], [vX(2), vY(v.s)]], 'lg');
    h += K.c(vX(0), vY(1000), 5, 'fg') + K.t(vX(0) + 10, vY(1000) + 4, '1 000', 's tm', 'start');
    h += K.c(vX(1), vY(800), 5, 'fg') + K.t(vX(1) + 10, vY(800) - 8, '800', 's tm', 'start');
    return h + K.t(326, 208, 'años', 's tm', 'end');
  };

  // «Así lo pregunta el examen»: el total con IVA partido en la base y su 19 %. n = 1: la cuenta buena (595 ÷ 1.19);
  // 2: además, la trampa de sacar el 19 % de lo que ya trae IVA.
  const celular = (K2, n) => {
    const B = 260 / 1.19;
    let h = K2.t(10, 16, 'celular: 595 mil con IVA del 19 %', 's tm', 'start') + K2.l(40, 42, 300, 42, 'lm') + K2.l(40, 37, 40, 47, 'lm') + K2.l(300, 37, 300, 47, 'lm');
    h += K2.t(170, 36, '595 con IVA', 's tm') + K2.r(40, 52, B, 36, 'fa', 3) + K2.r(40 + B, 52, 260 - B, 36, 'fo', 3);
    h += K2.t(40 + B / 2, 76, n ? '500' : '?', 'b') + K2.t(40 + B + (260 - B) / 2, 75, n ? '95' : '19 %', 's');
    h += K2.t(40 + B / 2, 106, 'sin IVA (100 %)', 's tm') + K2.t(300, 106, 'IVA', 's tm', 'end');
    if (n === 1) h += K2.t(170, 136, '100 % + 19 % = 119 %', 's tg');
    if (n === 2) h += K2.r(40, 118, 260, 28, 'fc', 3) + K2.r(300 - 0.19 * 260, 118, 0.19 * 260, 28, 'ff', 3) + K2.t(46, 137, 'así no: 19 % de 595', 's tf', 'start');
    return h;
  };
  // La deuda y la cuota del «Tu turno»: solo los datos del enunciado.
  const deuda = K2 => K2.t(10, 16, '2 % mensual sobre lo que se debe', 's tm', 'start') + K2.t(40, 36, 'deuda', 's tm', 'start') +
    K2.r(40, 42, 250, 32, 'fa', 3) + K2.t(165, 64, '500 mil', 'b') + K2.r(40, 88, 40, 24, 'fg', 3) + K2.t(90, 105, 'cuota: 80 mil', 's tm', 'start');

  xpCambia('icf-ma-finanzas-2', {
    'Un celular cuesta 595 mil': p => conFig(p, { alto: 150, alt: 'Barra del total de 595 mil partida en el precio sin IVA y el IVA del 19 %.', dib: celular }, { 0: 1, 2: 2 }),
    'Un descuento quita un pedazo del precio': p => ({ ...p, texto: 'En la tienda de doña Rosa los precios cambian: un descuento quita un pedazo y un impuesto lo agrega. Todo se resume en un **multiplicador**.' }),
    '^': xpHaz('dibujo', 'Doña Rosa rebaja **30 %** un cuaderno de **40** mil. Como en porcentajes, lo que queda es el 70 %: corre la etiqueta hasta el precio nuevo.', {
      conecta: 'icf-ma-proporcion-2', dib: etiqueta, v: { p: 40 }, alto: 150,
      manijas: [{ k: 'p', min: 0, max: 40, paso: 1, cara: 'h', en: v => [eX(v.p), 70], de: x => (x - 40) / 6.5 }],
      metas: { p: 28 }, lee: v => `${v.p}\\text{ mil} = ${n2(v.p / 40 * 100)}\\,\\%\\text{ de } 40`,
      dice: v => (v.p === 28 ? 'Queda el 70 %: 0.7 · 40 = 28.' : v.p === 12 ? 'Ese es el descuento, el 30 % de 40: no lo que se paga.' : ''),
      pista: 'El 10 % de 40 es 4; el 70 % es siete veces eso.' },
    'Rebajar un 30 % es pagar el 70 %: multiplicar por 0.7.'),
    'Pon el multiplicador de un descuento del 15 %': xpHaz('dibujo', 'Corre cada aguja a su **multiplicador**: la de un descuento del **15 %** y la de un aumento del **8 %**. La raya de 1 deja el precio igual.', {
      dib: agujas, v: { d: 1, a: 1 }, alto: 205,
      manijas: [{ k: 'd', min: 0.8, max: 1.1, paso: 0.01, cara: 'v', en: v => [110, mY(v.d)], de: (x, y) => 0.8 + (180 - y) / 500 },
        { k: 'a', min: 0.8, max: 1.1, paso: 0.01, cara: 'v', en: v => [230, mY(v.a)], de: (x, y) => 0.8 + (180 - y) / 500 }],
      cumple: v => igual(v.d, 0.85) && igual(v.a, 1.08), sol: { d: 0.85, a: 1.08 },
      lee: v => `\\times ${n2(v.d)}\\qquad \\times ${n2(v.a)}`,
      dice: v => (igual(v.d, 0.85) && igual(v.a, 1.08) ? 'Quitar 15 % deja 0.85; sumar 8 % da 1.08.' : igual(v.d, 1.15) ? 'Un descuento no puede pasar de 1.' : ''),
      pista: 'Pregúntate qué parte del precio queda o se paga, escrita como decimal.' },
    'Descuento: multiplicador menor que 1. Aumento: mayor que 1.'),
    'Con un impuesto del 10 % se pagan 550 mil': xpHaz('dibujo', 'Con un impuesto del **10 %** se pagan **550** mil. Mueve la base: encima va su 10 %. Busca la base que con su impuesto llega justo a la raya.', {
      dib: impuesto, v: { b: 400 }, alto: 190,
      manijas: [{ k: 'b', min: 400, max: 560, paso: 5, cara: 'v', en: v => [150, iY(v.b)], de: (x, y) => 350 + (175 - y) / 0.55 }],
      metas: { b: 500 }, lee: v => `${v.b} + 0.1 \\cdot ${v.b} = ${n2(1.1 * v.b)}`,
      dice: v => (v.b === 500 ? 'Base 500 y su 10 %: justo 550.' : v.b === 495 ? 'Quitaste el 10 % de 550: con su impuesto da 544.5.' : ''),
      pista: 'El impuesto se saca de la base, no de lo pagado: base por 1.1 debe dar 550.' },
    'Para volver al precio sin impuesto se divide entre el multiplicador.'),
    '10 % de descuento y después otro 10 %': xpHaz('dibujo', 'Una prenda tiene **10 %** de descuento y después otro **10 %**. La primera columna ya se fue: baja la aguja hasta lo que queda al final.', {
      dib: rejilla, v: { q: 90 }, alto: 200,
      manijas: [{ k: 'q', min: 70, max: 90, paso: 1, cara: 'v', en: v => [280, 10 + (90 - v.q) * 9], de: (x, y) => 90 - (y - 10) / 9 }],
      metas: { q: 81 }, lee: v => `\\text{queda } ${v.q}\\,\\%`,
      dice: v => (v.q === 81 ? 'Queda 0.9 · 0.9 = 0.81: un descuento total de 19 %.' : v.q === 80 ? 'Quitaste 10 y 10: el segundo 10 % es de 90, o sea 9.' : ''),
      pista: 'El segundo descuento se saca de los cuadritos que quedaron, no de los cien.' },
    'Dos descuentos seguidos se multiplican; no se suman.'),
    'Unos tenis de 200 mil tienen 25 % de descuento': xpHaz('dibujo', 'Unos tenis de **200** mil tienen **25 %** de descuento y luego IVA del **19 %**. Sube las barras: el precio con descuento y el que se paga.', {
      dib: tenis, v: { p: 200, f: 200 }, alto: 210,
      manijas: [{ k: 'p', min: 100, max: 240, paso: 5, cara: 'v', en: v => [155, pY(v.p)], de: (x, y) => 100 + (185 - y) / 1.1 },
        { k: 'f', min: 140, max: 240, paso: 0.5, cara: 'v', en: v => [255, pY(v.f)], de: (x, y) => 100 + (185 - y) / 1.1 }],
      cumple: v => v.p === 150 && igual(v.f, 178.5), sol: { p: 150, f: 178.5 },
      lee: v => `200 \\to ${n2(v.p)} \\to ${n2(v.f)}`,
      dice: v => (v.p === 150 && igual(v.f, 178.5) ? 'Eso: 200 · 0.75 · 1.19.' : v.p === 150 && igual(v.f, 169) ? 'Sumaste 19 mil: el IVA es el 19 % de 150.' : ''),
      pista: 'Primero el descuento; el IVA se calcula sobre el precio ya rebajado.' },
    'Descuento e IVA son multiplicadores: el orden no cambia el total.'),
    'Se deben 500 mil al 2 % mensual': p => [{ ...p, figura: { alto: 120, alt: 'Barra de la deuda de 500 mil y, debajo, la cuota de 80 mil.', dib: deuda } }, xpHaz('dibujo', 'Un carro de **1 000** mil pierde el **20 %** de su valor cada año. Pon el punto del año 2. La curva que baja cada vez menos es la **exponencial** que viene después.', {
      prepara: 'icf-ma-curvas-2', dib: carro, v: { s: 1000 }, alto: 214,
      manijas: [{ k: 's', min: 500, max: 1000, paso: 10, cara: 'v', en: v => [vX(2), vY(v.s)], de: (x, y) => 450 + (175 - y) / 0.28 }],
      metas: { s: 640 }, lee: v => `\\text{año } 2:\\ ${v.s}\\text{ mil}`,
      dice: v => (v.s === 640 ? 'Eso: 800 · 0.8 = 640. Baja cada vez menos.' : v.s === 600 ? 'Eso sería restar 200 otra vez: el año 2 pierde el 20 % de 800.' : ''),
      pista: 'El segundo año pierde el 20 % de lo que valía al empezarlo.' },
    'Perder un porcentaje fijo cada año es multiplicar por lo mismo: la curva baja cada vez menos.')],
    'Una moto vale 4 000 mil': p => ({ ...p, texto: p.texto.replace('Una moto vale 4 000 mil.', 'Doña Rosa quiere una moto de 4 000 mil.') }),
  });
})();
