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
    'A: 25 fijos y 2 por GB': xpHaz('dibujo', 'A: **25 fijos** y **2 por GB**. B: **5 por GB**, sin fijo. Arrastra la raya al **último** GB en que B todavía es más barato.', {
      dib: compara(P9, g => 25 + 2 * g, g => 5 * g, 'g'), v: { g: 0 }, metas: { g: 8 }, alto: 204, manijas: [raya('g', P9)],
      lee: v => `$A = ${25 + 2 * v.g};\\; B = ${5 * v.g}$`, dice: () => 'B empieza abajo; busca hasta dónde le dura la ventaja.',
    }, 'El empate cae en $25 \\div 3 \\approx 8.3$ GB: con 8, B cobra 40 y A 41; con 9, ya gana A.'),
    'Comprar una impresora cuesta 240': xpHaz('dibujo', 'Valentina tiene el Fijo: **10 000** y **500 por GB**. Un plan nuevo no cobra fijo. Arrastra su recta para que los dos **empaten en 8 GB**.', {
      dib: (v, K) => plano(K, PA) + curva(K, fijo, PA, 'lg gr') + rotulo(K, fijo, PA, 'Fijo', 's tg') + K.l(X(8, 10), 44, X(8, 10), 176, 'lm d') + K.t(X(8, 10), 38, '8 GB', 's tm')
        + K.l(X(0, 10), Y(0, 24000), X(10, 10), Y(v.e, 24000), 'la gr'),
      v: { e: 5000 }, metas: { e: 17500 }, alto: 204,
      manijas: [{ k: 'e', min: 0, max: 24000, paso: 500, cara: 'v', en: v => [X(10, 10), Y(v.e, 24000)], de: (x, y) => (176 - y) / 144 * 24000 }],
      lee: v => `$${tmil(v.e)} \\div 10 = ${tmil(v.e / 10)} \\text{ por GB}$`, dice: () => 'Las dos rectas tienen que juntarse justo en la raya de 8 GB.',
    }, 'Con 8 GB el Fijo cobra 14 000, y $14\\,000 \\div 8 = 1\\,750$ por GB. Antes de 8 GB, gana el plan nuevo.'),
    '$': { ...xpHaz('dibujo', 'No todo crece en recta: unas bacterias se duplican cada hora. Otro cultivo empieza en **40** y suma **10** por hora. Arrastra a la **primera** hora en que ganan las bacterias.', {
      dib: compara(PB, h => 2 ** h, h => 40 + 10 * h, 'h'), v: { h: 0 }, metas: { h: 7 }, alto: 204, manijas: [raya('h', PB)],
      lee: v => `$2^{${v.h}} = ${2 ** v.h};\\; 40 + 10 \\cdot ${v.h} = ${40 + 10 * v.h}$`, dice: () => 'La curva A empieza abajo, pero cada hora se duplica.',
    }, 'En 6 horas: 64 contra 100; en 7: 128 contra 110. Lo que se duplica termina ganándole a cualquier recta.'), prepara: 'icf-ma-curvas-2' },
  });
}
