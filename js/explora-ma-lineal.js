// Preicfes · Matemáticas · mundo icf-ma-lineal: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Puesta en escena: lineal-1 el agua (la muestra), lineal-2 el taxi de noche de Don Elkin, lineal-3 Valentina y su plan de celular.
{
  const X = (x, xm) => 52 + x / xm * 256, Y = (y, ym) => 176 - y / ym * 144;
  const r2 = x => Math.round(x * 100) / 100;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');       // en pantalla: 10 000
  const tmil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, '\\,');    // en TeX: 10\,000
  // Plano de 0 a xm y de 0 a ym, con rayas cada sx y cada sy.
  const plano = (K, o) => {
    let s = '';
    for (let i = 0; i <= o.xm + 1e-9; i += o.sx) s += K.l(X(i, o.xm), 32, X(i, o.xm), 176, i ? 'ls' : 'lm') + K.t(X(i, o.xm), 192, mil(i), 's tm');
    for (let k = 0; k <= o.ym + 1e-9; k += o.sy) s += K.l(52, Y(k, o.ym), 308, Y(k, o.ym), k ? 'ls' : 'lm') + (k ? K.t(46, Y(k, o.ym) + 4, mil(k), 's tm', 'end') : '');
    if (o.ex) s += K.t(308, 170, o.ex, 's tg', 'end');
    if (o.ey) s += K.t(58, 26, o.ey, 's ta', 'start');
    return s;
  };
  // Curva y = f(x) de 0 a xm, cortada donde se sale del plano.
  const curva = (K, f, o, cls) => {
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const x = o.xm * i / 60, y = f(x);
      if (y > o.ym || y < 0) { if (pts.length) break; continue; }
      pts.push([X(x, o.xm), Y(y, o.ym)]);
    }
    return pts.length > 1 ? K.pl(pts, cls) : '';
  };
  // Raya vertical que se arrastra de lado (para comparar dos planes en un mismo valor).
  const raya = (k, o) => ({ k, min: 0, max: o.xm, paso: 1, cara: 'h', en: v => [X(v[k], o.xm), 44], de: x => (x - 52) / 256 * o.xm });
  const cursor = (K, x, o, fs) => K.l(X(x, o.xm), 44, X(x, o.xm), 176, 'lm d') + fs.map(([f, c]) => (f(x) <= o.ym ? K.c(X(x, o.xm), Y(f(x), o.ym), 5, c) : '')).join('');
  const rotulo = (K, f, o, t, cls) => { let x = o.xm; while (f(x) > o.ym && x > 0) x -= o.xm / 60; return K.t(Math.min(X(x, o.xm) + 4, 300), Y(f(x), o.ym) - 6, t, cls, 'start'); };
  // «Así lo pregunta el examen»: la figura del problema (escena `hoja`, figura.dib(K, n)). Un depósito que empieza lleno hasta
  // `nivel` (de `cap`) y pierde `sale` por unidad; a la derecha, las unidades 0, 1 y 2. Con `vals`, n dibuja la idea de un momento:
  // 1 el signo (baja), 2 el punto de partida, 3 el cambio parejo, 4 los tres valores.
  const deposito = (K, o, n = 0) => {
    const y0 = 160, h = 124, lv = y0 - o.nivel / o.cap * h, cx = [208, 254, 300], cy = y => y0 - y / o.cap * h, pila = o.forma === 'pila';
    let s = pila ? K.r(54, 26, 32, 10, 'fz', 3) + K.r(30, 36, 80, 124, 'fz', 10) + K.r(36, lv, 68, y0 - 6 - lv, 'fa', 6)
      : K.r(30, 30, 80, 130, 'fz', 6) + K.r(32, lv, 76, y0 - 2 - lv, 'fa', 4) + K.r(64, 160, 12, 8, 'fz', 2);
    s += K.l(110, lv, 122, lv, 'lm') + K.t(126, lv + 4, o.rot, 's ta', 'start');
    s += K.ar(150, 112, 150, 140, n === 1 ? 'lf gr' : 'lm') + K.t(150, 158, o.sale, `s ${n === 1 ? 'tf' : 'tm'}`) + K.t(150, 174, `cada ${o.ud}`, `s ${n === 1 ? 'tf' : 'tm'}`);
    s += K.l(186, y0, 322, y0, 'lm') + cx.map((x, i) => K.t(x, y0 + 16, i, 's tm')).join('') + K.t(322, y0 + 32, o.uds, 's tm', 'end');
    const v = o.vals || [];
    if (n === 1) s += K.ar(cx[0], cy(o.nivel) + 4, cx[2], cy(o.nivel) + 40, 'lf d') + K.t(cx[2], cy(o.nivel) - 2, 'baja', 's tf', 'end');
    if (n === 2) s += K.c(cx[0], cy(v[0]), 6, 'fG') + K.t(cx[0] + 10, cy(v[0]) - 8, `empieza en ${v[0]}`, 's tg', 'start');
    if (n === 3) s += [0, 1].map(i => K.t((cx[i] + cx[i + 1]) / 2, y0 - 30, `−${o.paso}`, 's ta')).join('') + K.t(254, 40, 'cada vez lo mismo', 's tm');
    if (n === 4) s += v.map((y, i) => K.r(cx[i] - 12, cy(y), 24, y0 - cy(y), 'fg', 3) + K.t(cx[i], cy(y) - 6, y, 's tg')).join('');
    else s += cx.map((x, i) => (n === 2 && !i ? '' : K.t(x, y0 - 30, '?', 'b tm'))).join('');
    return s;
  };
  // El recibo de la lavandería: arriba lo que dice el aviso; abajo, con n, lo que cobraría cada opción por 2 kilos.
  const LAV = [null,
    ['A', [[6000, 'fg', 'kilo 1'], [6000, 'fg', 'kilo 2'], [2500, 'fa']], 'tf'],
    ['C', [[8500, 'fc', 'kilo 1'], [8500, 'fc', 'kilo 2']], 'tf'],
    ['D', [[6000, 'fg'], [2500, 'fa']], 'tf'],
    ['B', [[6000, 'fg'], [2500, 'fa', 'kilo 1'], [2500, 'fa', 'kilo 2']], 'to']];
  const lavanderia = (K, n = 0) => {
    const u = 17, x0 = 24;
    let s = K.t(x0, 22, 'el servicio, una vez', 's tm', 'start') + K.r(x0, 30, 6 * u, 26, 'fg', 4) + K.t(x0 + 3 * u, 48, '6 000', 's')
      + K.t(x0 + 130, 22, 'por cada kilo', 's tm', 'start') + K.r(x0 + 130, 30, 2.5 * u, 26, 'fa', 4) + K.t(x0 + 130 + 1.25 * u, 48, '2 500', 's')
      + K.t(316, 48, '× k kilos', 's tm', 'end');
    if (!n) return s + K.t(170, 110, 'C = ?', 'b tm');
    const [op, bl, cl] = LAV[n], tot = bl.reduce((a, b) => a + b[0], 0);
    s += K.t(x0, 92, `opción ${op} con 2 kilos`, 's tm', 'start') + K.t(316, 92, `= ${mil(tot)}`, `s ${cl}`, 'end');
    let x = x0;
    bl.forEach(([w, c, et]) => { s += K.r(x, 100, w / 1000 * u - 2, 26, c, 4) + K.t(x + w / 2000 * u, 118, mil(w), 's') + (et ? K.t(x + w / 2000 * u, 142, et, 's tm') : ''); x += w / 1000 * u; });
    if (n === 3) s += K.t(170, 142, 'con 1 kilo o con 10, lo mismo', 's tf');
    return s;
  };
  // Los dos planes de Ana: las rectas y la raya de sus 30 minutos; con n, los cobros en 30 (1) y el empate en 40 (2).
  const PE = { xm: 60, ym: 60000, sx: 10, sy: 15000, ex: 'minutos', ey: 'pesos' };
  const planA = x => 20000 + 500 * x, planB = x => 1000 * x;
  const planesAna = (K, n = 0) => {
    let s = plano(K, PE) + curva(K, planA, PE, 'la gr') + K.t(X(60, 60) - 4, Y(planA(60), 60000) + 16, 'A', 's ta', 'end') + curva(K, planB, PE, 'lg gr') + K.t(X(56, 60) - 6, Y(planB(56), 60000), 'B', 's tg', 'end');
    s += K.l(X(30, 60), 40, X(30, 60), 176, 'lm d') + K.t(X(30, 60), 36, 'Ana: 30 min', 's tm');
    if (n === 1) s += K.c(X(30, 60), Y(planA(30), 60000), 5, 'fa') + K.t(X(30, 60) - 8, Y(planA(30), 60000) - 6, '35 000', 's ta', 'end')
      + K.c(X(30, 60), Y(planB(30), 60000), 5, 'fG') + K.t(X(30, 60) + 8, Y(planB(30), 60000) + 14, '30 000', 's tg', 'start');
    if (n === 2) s += K.c(X(40, 60), Y(40000, 60000), 7, 'fF') + K.t(X(40, 60) + 10, Y(40000, 60000) + 16, 'empate en 40', 's tf', 'start');
    return s;
  };
  // Los dos talleres de Luis: lo que dice cada aviso y las 5 horas que necesita (sin rectas: no se delata cuál cobra menos).
  const talleres = K => {
    let s = '';
    [['TALLER X', 'fijo: 30 000', '10 000 por hora', 14], ['TALLER Y', 'sin fijo', '18 000 por hora', 176]].forEach(([n, a, b, x]) => {
      s += K.r(x, 12, 150, 66, 'fc', 8) + K.r(x, 12, 150, 22, 'fz', 8) + K.t(x + 75, 28, n, 's tc') + K.t(x + 12, 52, a, 's', 'start') + K.t(x + 12, 70, b, 's tm', 'start');
    });
    const hx = h => 30 + h * 35;
    s += K.r(hx(0), 112, hx(5) - hx(0), 16, 'fa', 8) + K.t((hx(0) + hx(5)) / 2, 104, 'Luis: 5 horas', 's ta') + K.l(hx(0), 138, hx(8), 138, 'lm');
    for (let h = 0; h <= 8; h++) s += K.l(hx(h), 134, hx(h), 142, 'lm') + K.t(hx(h), 158, h, 's tm');
    return s + K.t(hx(8), 176, 'horas', 's tm', 'end');
  };

  // ───────────────────────────────────────────────────────────────── lineal-1: el agua (la muestra; solo el hilo)
  const balde = (v, K) => {
    const h = 13.6, lv = 176 - v.l * h;
    let s = K.l(150, 20, 150, 34, 'lm') + K.l(150, 20, 196, 20, 'lm') + K.t(204, 24, '21 L en 3 min', 's tg', 'start');
    s += K.r(110, 40, 120, 136, 'fz', 6) + (v.l > 0 ? K.r(112, lv, 116, 174 - lv, 'fa', 4) : '');
    for (let k = 0; k <= 10; k++) s += K.l(230, 176 - k * h, 238, 176 - k * h, 'lm') + (k % 2 ? '' : K.t(244, 180 - k * h, k, 's tm', 'start'));
    return s + K.t(170, 196, 'en 1 minuto', 's tm');
  };
  const P1 = { xm: 8, ym: 60, sx: 2, sy: 15, ex: 'minutos', ey: 'litros' };
  const tanque = (v, K) => plano(K, P1) + K.l(X(0, 8), Y(v.b, 60), X(8, 8), Y(v.b + 40, 60), 'la gr') + K.c(X(3, 8), Y(27, 60), 6, 'fG') + K.t(X(3, 8) + 10, Y(27, 60) + 16, '(3, 27)', 's tg', 'start');

  xpCambia('icf-ma-lineal-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de **tasas**: una llave echa **21 litros en 3 minutos**. Arrastra el nivel del balde hasta lo que entra en **1 minuto**.', {
      dib: balde, v: { l: 0 }, metas: { l: 7 }, alto: 204,
      manijas: [{ k: 'l', min: 0, max: 10, paso: 1, cara: 'v', en: v => [170, 176 - v.l * 13.6], de: (x, y) => (176 - y) / 13.6 }],
      lee: v => `$${v.l} \\cdot 3 = ${v.l * 3} \\text{ litros}$`, dice: () => 'Lo que entra en un minuto, tres veces, tiene que dar lo de tres minutos.',
    }, 'La tasa es lo de cada minuto: $21 \\div 3 = 7$ litros por minuto. En una gráfica, esa tasa será la pendiente.'), conecta: 'icf-ma-proporcion-4' },
    '$': { ...xpHaz('dibujo', 'Un tanque tiene **27 litros** en el minuto **3** y sube **5 por minuto**. Arrastra el punto del minuto **0**: con ese punto de partida empieza la lección que sigue.', {
      dib: tanque, v: { b: 0 }, metas: { b: 12 }, alto: 204,
      manijas: [{ k: 'b', min: 0, max: 30, paso: 1, cara: 'v', en: v => [X(0, 8), Y(v.b, 60)], de: (x, y) => (176 - y) / 144 * 60 }],
      lee: v => `$${v.b} + 5 \\cdot 3 = ${v.b + 15}$`, dice: () => 'La recta tiene que pasar por el punto del minuto 3.',
    }, 'Devolverse 3 minutos de 5 litros: $27 - 15 = 12$. Ese punto de partida es lo fijo de una ecuación.'), prepara: 'icf-ma-lineal-2' },
    'Un tanque tiene 50 litros y pierde': v => ({ ...v, momentos: v.momentos.map((m, i) => ({ ...m, fig: i })),
      en: { ...v.en, figura: { alto: 200, alt: 'Un tanque con 50 litros que pierde 5 litros cada minuto, y los minutos 0, 1 y 2 por llenar',
        dib: (K, n) => deposito(K, { cap: 60, nivel: 50, rot: '50 L', sale: '−5 L', ud: 'minuto', uds: 'minutos', paso: 5, vals: [50, 45, 40] }, n) } } }),
    'Un celular tiene 90 %': v => ({ ...v, figura: { alto: 200, alt: 'Una batería al 90 % que pierde 4 % cada hora, y las horas 0, 1 y 2 por llenar',
      dib: K => deposito(K, { forma: 'pila', cap: 100, nivel: 90, rot: '90 %', sale: '−4 %', ud: 'hora', uds: 'horas' }) } }),
  });

  // ───────────────────────────────────────────────────────────────── lineal-2: el taxi de noche de Don Elkin
  const TX = k => 40 + k * 32;
  const taxi = (v, K) => {
    let s = K.l(22, 160, 318, 160, 'lm');
    for (let k = 0; k <= 8; k++) s += K.l(TX(k), 156, TX(k), 164, 'lm') + K.t(TX(k), 182, k, 's tm');
    s += K.t(318, 198, 'km', 's tm', 'end');
    const x = TX(v.k);
    s += K.r(x - 21, 132, 42, 18, 'fa', 5) + K.r(x - 11, 121, 22, 13, 'fa', 4) + K.c(x - 12, 152, 5, 'fz') + K.c(x + 12, 152, 5, 'fz');
    if (v.e) s += K.r(108, 22, 124, 46, 'fz', 8) + K.t(170, 54, mil(v.b + v.m * v.k), 'ta') + K.t(170, 84, 'taxímetro', 's tm');
    if (v.f) s += K.t(TX(0) + 6, 112, 'banderazo', 's tg', 'start');
    return s;
  };
  const T0 = { k: 0, b: 3600, m: 800, e: 0, f: 0 };
  const barra = (v, K) => {   // 5 + 4x = 41 con cajas
    const s0 = 5, x0 = 30;
    let s = K.r(x0, 80, 5 * s0, 40, 'fz', 4) + K.t(x0 + 12.5, 106, '5', 's');
    for (let i = 0; i < 4; i++) s += K.r(x0 + 25 + i * v.x * s0, 80, v.x * s0, 40, 'fa', 4) + (v.x >= 3 ? K.t(x0 + 25 + (i + 0.5) * v.x * s0, 106, 'x', 's') : '');
    s += K.l(x0 + 41 * s0, 60, x0 + 41 * s0, 140, 'lg d') + K.t(x0 + 41 * s0, 54, '41', 's tg');
    return s;
  };
  const fotos = (v, K) => {
    const s0 = 280 / 240, x0 = 30;
    let s = K.r(x0, 80, 96 * s0, 40, 'fz', 4) + K.t(x0 + 48 * s0, 106, '96', 's');
    for (let i = 0; i < v.d; i++) s += K.r(x0 + (96 + 12 * i) * s0, 80, 12 * s0, 40, 'fa', 2);
    s += K.l(x0 + 180 * s0, 60, x0 + 180 * s0, 140, 'lg d') + K.t(x0 + 180 * s0, 54, '180 fotos', 's tg');
    return s + K.t(x0 + 48 * s0, 146, 'hoy', 's tm') + (v.d ? K.t(x0 + (96 + 6 * v.d) * s0, 146, `${v.d} días`, 's tm') : '');
  };
  const P2 = { xm: 8, ym: 24, sx: 2, sy: 6, ex: 'unidades', ey: 'cobro' };
  const P3 = { xm: 10, ym: 14000, sx: 2, sy: 3500, ex: 'km', ey: 'pesos' };
  const P4 = { xm: 16, ym: 280000, sx: 4, sy: 70000, ex: 'meses', ey: 'pesos' };

  xpCambia('icf-ma-lineal-2', {
    '^': { ...xpHaz('dibujo', 'En **plantear ecuaciones** resolviste cosas como **5 + 4x = 41**. Arrastra el tamaño de las cajas **x** hasta que la barra mida 41.', {
      dib: barra, v: { x: 2 }, metas: { x: 9 }, alto: 160,
      manijas: [{ k: 'x', min: 1, max: 12, paso: 1, cara: 'h', en: v => [30 + (5 + 4 * v.x) * 5, 100], de: x => ((x - 30) / 5 - 5) / 4 }],
      lee: v => `$5 + 4 \\cdot ${v.x} = ${5 + 4 * v.x}$`, dice: () => 'El 5 no cambia: solo crecen las cuatro cajas.',
    }, 'Se quita lo que está solo y se reparte: $36 \\div 4 = 9$. Así se resuelven también los cobros de esta lección.'), conecta: 'icf-ma-ecuaciones-1' },
    'muchos cobros son': xpMira('dibujo', 'Empecemos por la idea, en el taxi de **Don Elkin**: muchos cobros son **un fijo más algo por cada unidad**.', { dib: taxi, v: { ...T0 }, alto: 204 }, [
      ['Don Elkin maneja un taxi de noche. Antes de arrancar, el taxímetro ya marca 3 600.', { e: 1 }],
      ['Eso es el banderazo: se paga apenas uno se sube, aunque el taxi no avance.', { f: 1 }],
      ['Después, cada kilómetro suma 800. Con 1 km marca 4 400; con 2, 5 200.', { k: 2 }],
      ['La sorpresa: el banderazo no se repite. Se cobra una sola vez por viaje.', { k: 4 }],
      ['La regla queda así: un fijo más 800 por cada kilómetro.', { k: 4 }, '$C = 3\\,600 + 800k$'],
    ], 'Un cobro lineal es un fijo, que se paga una vez, más lo mismo por cada unidad.'),
    'Una pizzería cobra 18': xpHaz('dibujo', 'Con esa tarifa, arrastra el taxi de Don Elkin hasta donde el taxímetro marca **7 600**.', {
      dib: taxi, v: { ...T0, e: 1 }, metas: { k: 5 }, alto: 204,
      manijas: [{ k: 'k', min: 0, max: 8, paso: 1, cara: 'h', en: v => [TX(v.k), 141], de: x => (x - 40) / 32 }],
      lee: v => `$3\\,600 + 800 \\cdot ${v.k} = ${tmil(3600 + 800 * v.k)}$`, dice: v => `El taxi va en el kilómetro ${v.k}.`,
    }, 'Sin el banderazo quedan 4 000, y $4\\,000 \\div 800 = 5$ kilómetros.'),
    'Arma la recta de **8 fijos': xpHaz('dibujo', 'Arma la recta de **8 fijos y 1.5 por cada uno**: arrastra dónde empieza y dónde va en **8** unidades.', {
      dib: (v, K) => plano(K, P2) + K.l(X(0, 8), Y(v.b, 24), X(8, 8), Y(v.e, 24), 'la gr'), v: { b: 2, e: 6 }, metas: { b: 8, e: 20 }, alto: 204,
      manijas: [
        { k: 'b', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(0, 8), Y(v.b, 24)], de: (x, y) => (176 - y) / 144 * 24 },
        { k: 'e', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(8, 8), Y(v.e, 24)], de: (x, y) => (176 - y) / 144 * 24 },
      ],
      lee: v => `$(${v.e} - ${v.b}) \\div 8 = ${r2((v.e - v.b) / 8)} \\text{ por cada uno}$`, dice: () => 'Lo fijo es la altura en 0; lo de cada uno, cuánto sube por paso.',
    }, 'Empieza en 8 y en 8 pasos sube $8 \\cdot 1.5 = 12$: termina en 20.'),
    'Un celular tiene 96 fotos': xpHaz('dibujo', 'Un celular tiene **96 fotos** y toma **12 por día**. Arrastra los días hasta que haya **180** fotos.', {
      dib: fotos, v: { d: 0 }, metas: { d: 7 }, alto: 160,
      manijas: [{ k: 'd', min: 0, max: 12, paso: 1, cara: 'h', en: v => [30 + (96 + 12 * v.d) * 280 / 240, 100], de: x => ((x - 30) * 240 / 280 - 96) / 12 }],
      lee: v => `$96 + 12 \\cdot ${v.d} = ${96 + 12 * v.d}$`, dice: () => 'Las 96 de hoy no se mueven: solo crecen los días.',
    }, 'Faltan $180 - 96 = 84$ fotos, y $84 \\div 12 = 7$ días.'),
    'Por 3 clases se pagan 44': xpHaz('dibujo', 'Don Elkin cambió la tarifa. Un viaje de **3 km** costó **5 900** y uno de **8 km**, **9 400**. Arrastra el cobro en **0 km** y en **10 km**.', {
      dib: (v, K) => plano(K, P3) + K.l(X(0, 10), Y(v.b, 14000), X(10, 10), Y(v.e, 14000), 'la gr')
        + K.c(X(3, 10), Y(5900, 14000), 6, 'fG') + K.c(X(8, 10), Y(9400, 14000), 6, 'fG'),
      v: { b: 2000, e: 6000 }, metas: { b: 3800, e: 10800 }, alto: 204,
      manijas: [
        { k: 'b', min: 0, max: 14000, paso: 200, cara: 'v', en: v => [X(0, 10), Y(v.b, 14000)], de: (x, y) => (176 - y) / 144 * 14000 },
        { k: 'e', min: 0, max: 14000, paso: 200, cara: 'v', en: v => [X(10, 10), Y(v.e, 14000)], de: (x, y) => (176 - y) / 144 * 14000 },
      ],
      lee: v => `$(${tmil(v.e)} - ${tmil(v.b)}) \\div 10 = ${tmil((v.e - v.b) / 10)} \\text{ por km}$`, dice: () => 'La recta tiene que pasar por los dos recibos.',
    }, 'De 3 a 8 km subió 3 500: 700 por km. El banderazo nuevo: $5\\,900 - 2\\,100 = 3\\,800$.'),
    '$': { ...xpHaz('dibujo', 'Laura abre una cuenta con **200 000** y cada mes le pagan **4 000** de interés, siempre lo mismo. Arrastra los meses hasta que tenga **240 000**.', {
      dib: (v, K) => plano(K, P4) + K.l(X(0, 16), Y(200000, 280000), X(16, 16), Y(264000, 280000), 'la gr') + K.l(52, Y(240000, 280000), 308, Y(240000, 280000), 'lg d'),
      v: { m: 0 }, metas: { m: 10 }, alto: 204,
      manijas: [{ k: 'm', min: 0, max: 16, paso: 1, cara: 'h', en: v => [X(v.m, 16), Y(200000 + 4000 * v.m, 280000)], de: x => (x - 52) / 256 * 16 }],
      lee: v => `$200\\,000 + 4\\,000 \\cdot ${v.m} = ${tmil(200000 + 4000 * v.m)}$`, dice: v => `Van ${v.m} meses.`,
    }, 'Faltan 40 000, y $40\\,000 \\div 4\\,000 = 10$ meses. El interés simple también es una recta.'), prepara: 'icf-ma-finanzas-1' },
    'Una lavandería cobra 6 000': v => ({ ...v, momentos: v.momentos.map((m, i) => ({ ...m, fig: [0, 0, 1, 2, 3, 4][i] })),
      en: { ...v.en, figura: { alto: 152, alt: 'El aviso de la lavandería: 6 000 una vez por el servicio y 2 500 por cada kilo', dib: (K, n) => lavanderia(K, n) } } }),
    'Un tanque tiene 800 litros': v => ({ ...v, figura: { alto: 200, alt: 'Un tanque con 800 litros al que se le sacan 25 litros cada día, y los días 0, 1 y 2 por llenar',
      dib: K => deposito(K, { cap: 1000, nivel: 800, rot: '800 L', sale: '−25 L', ud: 'día', uds: 'días' }) } }),
  });

  // ───────────────────────────────────────────────────────────────── lineal-3: Valentina elige plan de celular
  const P5 = { xm: 8, ym: 12, sx: 2, sy: 3, ex: 'x', ey: 'y' };
  const P6 = { xm: 8, ym: 20000, sx: 1, sy: 5000, ex: 'GB', ey: 'pesos' };
  const libre = x => 2500 * x, fijo = x => 10000 + 500 * x;
  const valentina = (v, K) => {
    let s = plano(K, P6);
    if (v.a) s += curva(K, libre, P6, 'la gr') + rotulo(K, libre, P6, 'Libre', 's ta');
    if (v.b) s += curva(K, fijo, P6, 'lg gr') + rotulo(K, fijo, P6, 'Fijo', 's tg');
    if (v.cur) s += cursor(K, v.x, P6, [[libre, 'fa'], [fijo, 'fG']]);
    if (v.cruce) s += K.c(X(5, 8), Y(12500, 20000), 8, 'fG') + K.t(X(5, 8), Y(12500, 20000) - 14, 'empate', 's tg');
    return s;
  };
  const compara = (o, fa, fb, k) => (v, K) => plano(K, o) + curva(K, fa, o, 'la gr') + rotulo(K, fa, o, 'A', 's ta') + curva(K, fb, o, 'lg gr') + rotulo(K, fb, o, 'B', 's tg') + cursor(K, v[k], o, [[fa, 'fa'], [fb, 'fG']]);
  const P7 = { xm: 8, ym: 50, sx: 1, sy: 10, ex: 'días', ey: 'costo' };
  const P8 = { xm: 10, ym: 70, sx: 1, sy: 10, ex: 'clases', ey: 'costo' };
  const P9 = { xm: 12, ym: 70, sx: 2, sy: 10, ex: 'GB', ey: 'costo' };
  const PA = { xm: 10, ym: 24000, sx: 2, sy: 6000, ex: 'GB', ey: 'pesos' };
  const PB = { xm: 8, ym: 250, sx: 1, sy: 50, ex: 'horas', ey: 'cantidad' };

  xpCambia('icf-ma-lineal-3', {
    '^': { ...xpHaz('dibujo', 'En **sistemas** resolviste dos ecuaciones a la vez: **y = 2x + 1** y **y = 10 − x**. Arrastra el punto hasta donde las dos rectas se cruzan.', {
      dib: (v, K) => plano(K, P5) + curva(K, x => 2 * x + 1, P5, 'la gr') + curva(K, x => 10 - x, P5, 'lg gr') + K.c(X(v.px, 8), Y(v.py, 12), 6, 'fG'),
      v: { px: 1, py: 1 }, metas: { px: 3, py: 7 }, alto: 204,
      manijas: [{ k: ['px', 'py'], min: [0, 0], max: [8, 12], paso: [1, 1], r: 10, en: v => [X(v.px, 8), Y(v.py, 12)], de: (x, y) => [(x - 52) / 256 * 8, (176 - y) / 144 * 12] }],
      lee: v => `$2 \\cdot ${v.px} + 1 = ${2 * v.px + 1};\\; 10 - ${v.px} = ${10 - v.px}$`, dice: () => 'El cruce cumple las dos ecuaciones al mismo tiempo.',
    }, 'En (3, 7) las dos dan 7. Comparar dos planes es lo mismo: buscar dónde se cruzan.'), conecta: 'icf-ma-ecuaciones-3' },
    'dos planes empatan': xpMira('dibujo', 'Empecemos por la idea, con **Valentina**: dos planes empatan **en el cruce** de sus rectas.', { dib: valentina, v: { a: 0, b: 0, x: 0, cur: 0, cruce: 0 }, alto: 204 }, [
      ['Valentina va a comprar un plan de celular y duda entre dos.', {}],
      ['El Libre no cobra fijo, pero cada GB vale 2 500.', { a: 1 }],
      ['El Fijo cobra 10 000 al mes y cada GB, solo 500.', { b: 1 }],
      ['Con pocos GB gana el Libre: arranca desde cero.', { cur: 1, x: 2 }],
      ['Pero el Fijo sube más despacio y lo alcanza: 2 000 menos por cada GB.', { x: 4 }],
      ['En 5 GB cuestan lo mismo, 12 500: ese cruce es el empate.', { x: 5, cruce: 1 }],
      ['La sorpresa: el mejor plan no existe solo; depende de cuánto use ella.', { x: 7 }],
    ], 'El cruce de las dos rectas es el empate; a cada lado gana un plan distinto.'),
    'A: 3 fijos y 5 por día': xpHaz('dibujo', 'A: **3 fijos** y **5 por día**. B: **15 fijos** y **2 por día**. Arrastra la raya hasta el día en que cuestan **lo mismo**.', {
      dib: compara(P7, d => 3 + 5 * d, d => 15 + 2 * d, 'd'), v: { d: 0 }, metas: { d: 4 }, alto: 204, manijas: [raya('d', P7)],
      lee: v => `$A = ${3 + 5 * v.d};\\; B = ${15 + 2 * v.d}$`, dice: () => 'Mira cuál de los dos puntos queda más arriba.',
    }, 'B empieza 12 más caro y A lo alcanza 3 por día: $12 \\div 3 = 4$ días.'),
    'A: 6 por clase': xpHaz('dibujo', 'A: **6 por clase**. B: **30 fijos** y **1 por clase**. Arrastra la raya a la **primera** clase en que B ya sale **más barato**.', {
      dib: compara(P8, c => 6 * c, c => 30 + c, 'c'), v: { c: 0 }, metas: { c: 7 }, alto: 204, manijas: [raya('c', P8)],
      lee: v => `$A = ${6 * v.c};\\; B = ${30 + v.c}$`, dice: () => 'Empatar no es ganar: B tiene que quedar por debajo.',
    }, 'Empatan en 6 clases (36 y 36). Desde la séptima, B queda abajo: 37 contra 42.'),
    'A: 25 fijos y 2 por GB': xpHaz('fichas', 'Valentina usará **6 GB**. A: **25 fijos** y **2 por GB**. B: **5 por GB**, sin fijo. Pon lo que cobra cada plan con sus 6 GB y cuál le conviene.', {
      slots: ['A con 6 GB', 'B con 6 GB', 'conviene'].map((et, i) => ({ x: 85 * (i + 1), y: 46, w: 80, et })), fichas: ['37', '30', 'B', 'A', '162'], meta: ['37', '30', 'B'], alto: 96,
      pista: 'Calcula los dos cobros con los 6 GB que usará: el fijo se paga una sola vez.',
    }, 'A: $25 + 2 \\cdot 6 = 37$; B: $5 \\cdot 6 = 30$. Con 6 GB le conviene B; con 9 GB o más, ya ganaría A.'),
    'Comprar una impresora cuesta 240': xpHaz('dibujo', 'Valentina tiene el Fijo: **10 000** y **500 por GB**. Un plan nuevo no cobra fijo. Arrastra su recta para que los dos **empaten en 8 GB**.', {
      dib: (v, K) => plano(K, PA) + curva(K, fijo, PA, 'lg gr') + rotulo(K, fijo, PA, 'Fijo', 's tg') + K.l(X(8, 10), 44, X(8, 10), 176, 'lm d') + K.t(X(8, 10), 38, '8 GB', 's tm')
        + K.l(X(0, 10), Y(0, 24000), X(10, 10), Y(v.e, 24000), 'la gr'),
      v: { e: 5000 }, metas: { e: 17500 }, alto: 204,
      manijas: [{ k: 'e', min: 0, max: 24000, paso: 500, cara: 'v', en: v => [X(10, 10), Y(v.e, 24000)], de: (x, y) => (176 - y) / 144 * 24000 }],
      lee: v => `$${tmil(v.e)} \\div 10 = ${tmil(v.e / 10)} \\text{ por GB}$`, dice: () => 'Las dos rectas tienen que juntarse justo en la raya de 8 GB.',
    }, 'Con 8 GB el Fijo cobra 14 000, y $14\\,000 \\div 8 = 1\\,750$ por GB. Antes de 8 GB, gana el plan nuevo.'),
    '$': { ...xpHaz('dibujo', 'Unas bacterias empiezan en **1** y se duplican cada hora; otro cultivo empieza en **40** y suma **10** por hora. Arrastra a la **primera** hora en que ganan las bacterias.', {
      dib: compara(PB, h => 2 ** h, h => 40 + 10 * h, 'h'), v: { h: 0 }, metas: { h: 7 }, alto: 204, manijas: [raya('h', PB)],
      lee: v => `$2^{${v.h}} = ${2 ** v.h};\\; 40 + 10 \\cdot ${v.h} = ${40 + 10 * v.h}$`, dice: () => 'La curva A empieza abajo, pero cada hora se duplica.',
    }, 'En 6 horas: 64 contra 100; en 7: 128 contra 110. Lo que se duplica termina ganándole a cualquier recta.'), prepara: 'icf-ma-curvas-2' },
    'Plan A: 20 000 fijos': v => ({ ...v, momentos: v.momentos.map((m, i) => ({ ...m, fig: [0, 1, 1, 1, 2, 1][i] })),
      en: { ...v.en, figura: { alto: 200, alt: 'Las rectas de los planes A y B, con una raya en los 30 minutos que habla Ana', dib: (K, n) => planesAna(K, n) } } }),
    'Taller X: 30 000': v => ({ ...v, figura: { alto: 184, alt: 'Los avisos de los talleres X y Y, y las 5 horas que necesita Luis', dib: K => talleres(K) } }),
  });
}
