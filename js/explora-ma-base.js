// Preicfes · Matemáticas · mundo icf-ma-base: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Una puesta en escena por lección: 1 · Mateo maneja el ascensor de un edificio con sótanos; 2 · Rosa reparte en su cocina;
// 3 · doña Lucía pesa y cobra en su tienda; 4 · Tomás arregla cuentas y máquinas en su taller.
(() => {
  const sg = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const tex = x => String(Math.round(x * 100) / 100);

  // ------------------------------------------------------------------ 1 · el edificio de Mateo (los enteros son pisos)
  // El edificio va del sótano −6 al piso 8; el ascensor está en v.p (puede quedar a medio piso).
  const PY = f => 22 + (8 - f) * 12;
  const edificio = meta => (v, K) => {
    let h = K.r(60, PY(0) + 2, 220, PY(-6) - PY(0) + 6, 'fz', 0) + K.l(50, PY(0) + 2, 290, PY(0) + 2, 'gr');
    h += K.r(146, PY(8) - 12, 52, PY(-6) - PY(8) + 16, 'fc', 3);
    for (let f = -6; f <= 8; f++) h += K.l(136, PY(f), 208, PY(f), 'ls') + K.t(130, PY(f) + 4, sg(f), `s ${f ? 'tm' : 'ta'}`, 'end');
    h += K.t(292, PY(0) - 4, 'calle', 's tm', 'end') + K.t(274, PY(-6) - 4, 'sótanos', 's tm', 'end');
    if (meta != null) h += K.l(208, PY(meta), 230, PY(meta), 'lg d') + K.t(234, PY(meta) - 4, meta === Math.round(meta) ? 'aquí' : 'medio piso', 's tg', 'start');
    return h + K.l(172, PY(8) - 12, 172, PY(v.p) - 11, 'lm') + K.r(150, PY(v.p) - 11, 44, 11, 'fA', 2);
  };
  const asc = { k: 'p', min: -6, max: 8, paso: 1, cara: 'v', en: v => [172, PY(v.p) - 6], de: (x, y) => 8 - (y + 6 - 22) / 12 };

  // Termómetros de pueblos: cada mercurio se arrastra.
  const TY = t => 112 - t * 10;
  const pueblos = nombres => (v, K) => {
    let h = K.l(40, TY(0), 300, TY(0), 'lm d') + K.t(36, TY(0) + 4, '0', 's ta', 'end');
    for (let t = -8; t <= 8; t += 4) if (t) h += K.t(36, TY(t) + 4, sg(t), 's tm', 'end');
    nombres.forEach((n, i) => {
      const x = 90 + i * 80, t = v['abc'[i]], fondo = TY(-8) + 6;
      h += K.r(x - 6, TY(8) - 6, 12, fondo - TY(8) + 6, 'fc', 6) + K.c(x, fondo + 6, 9, t < 0 ? 'fG' : 'fA');
      h += K.r(x - 3, Math.min(TY(t), fondo), 6, Math.max(0, fondo - TY(t)), t < 0 ? 'fG' : 'fA', 3);
      h += K.t(x, 230, n, 's ta');
    });
    return h;
  };
  // Saldos o temperaturas tras cada cambio: tres barras; la primera es fija y las otras dos se arrastran.
  const cambios = (ini, et, u) => (v, K) => {
    const Y = q => 112 - q * u, val = [ini, v.x, v.y];
    let h = K.l(30, Y(0), 316, Y(0), 'lm') + K.t(26, Y(0) + 4, '0', 's ta', 'end');
    val.forEach((q, i) => {
      const x = 70 + i * 100;
      h += K.r(x - 20, Math.min(Y(0), Y(q)), 40, Math.abs(Y(q) - Y(0)), q < 0 ? 'fg' : 'fa', 2);
      if (!i) h += K.t(x, q < 0 ? Y(q) + 16 : Y(q) - 6, sg(q), 's');
      h += K.t(x, 214, et[i], 's tm');
    });
    return h;
  };
  const barra = (k, i, u, min, max) => ({ k, min, max, paso: 1, rot: v => sg(v[k]), en: v => [70 + i * 100, 112 - v[k] * u], de: (x, y) => (112 - y) / u });

  // Una deuda que crece igual cada semana: saltos de −3 en una recta.
  const RX = q => 40 + (q + 15) * 15;
  const deuda = (v, K) => {
    let h = K.l(RX(-15), 130, RX(3), 130, 'lm');
    for (let q = -15; q <= 3; q++) h += K.l(RX(q), 126, RX(q), 134, 'lm') + (q % 3 ? '' : K.t(RX(q), 154, sg(q), `s ${q ? 'tm' : 'ta'}`));
    for (let i = 0; i < v.n; i++) h += K.arc((RX(-3 * i) + RX(-3 * i - 3)) / 2, 130, 22.5, 0, 180, 'la') + K.t((RX(-3 * i) + RX(-3 * i - 3)) / 2, 100, '−3', 's tg');
    return h + K.t(RX(-12), 66, 'debe 12 mil', 's tg') + K.l(RX(-12), 74, RX(-12), 122, 'lg d') + K.t(170, 190, `${v.n} ${v.n === 1 ? 'semana' : 'semanas'} de deber 3 mil`, 's ta');
  };

  // Tres cartas a las que se les cambia el signo: arriba +, abajo −.
  const cartas = ns => (v, K) => {
    let h = K.t(170, 22, 'arriba: +   ·   abajo: −', 's tm');
    ns.forEach((n, i) => {
      const x = 90 + i * 80, s = v['abc'[i]];
      h += K.l(x, 64, x, 136, 'ls') + K.r(x - 24, 82, 48, 36, s < 0 ? 'fg' : 'fa', 6) + K.t(x, 107, sg(s * n), 'b');
    });
    return h;
  };
  const signo = (k, i) => ({ k, min: -1, max: 1, paso: 2, cara: 'v', en: v => [90 + i * 80, 100 - v[k] * 36], de: (x, y) => (100 - y) / 36 });

  xpCambia('icf-ma-base-1', {
    '^': xpHaz('dibujo', 'En **Operar por partes** partías una cuenta en pedazos. Mateo cruza la calle igual: de −3 sube 8, primero hasta el 0 y luego lo que falta. **Lleva el ascensor**.',
      { conecta: 'icf-ma-cuentas-2', dib: edificio(5), v: { p: -3 }, metas: { p: 5 }, alto: 210, manijas: [asc], lee: v => `$-3 + 8$`, dice: v => (v.p === 0 ? 'Ya llegó a la calle: subió 3. Faltan los otros.' : '') },
      'Cruzar el cero se hace por partes: −3 + 8 es subir 3 hasta el 0 y luego 5 más. Queda en 5.'),
    'Escribe el número que le toca a cada situación': xpHaz('dibujo', 'Mateo debe dejar una caja en el **segundo sótano**, dos pisos bajo la calle. **Lleva el ascensor** a ese piso.',
      { dib: edificio(null), v: { p: 3 }, metas: { p: -2 }, alto: 210, manijas: [asc], dice: v => (v.p > 0 ? 'Ese piso está sobre la calle.' : '') },
      'Bajo la calle los pisos llevan signo menos: el segundo sótano es el −2.'),
    'En tres pueblos hace': xpHaz('dibujo', 'En Arcabuco hace 3 °C, en Cerrito −1 °C y en Mongua −7 °C. **Pon cada mercurio** en su temperatura.',
      { dib: pueblos(['Arcabuco', 'Cerrito', 'Mongua']), v: { a: 0, b: 0, c: 0 }, metas: { a: 3, b: -1, c: -7 }, alto: 238,
        manijas: ['a', 'b', 'c'].map((k, i) => ({ k, min: -8, max: 8, paso: 1, cara: 'v', en: v => [90 + i * 80, TY(v[k])], de: (x, y) => (112 - y) / 10 })) },
      'El más frío es el que queda más abajo: −7 es menor que −1, aunque 7 sea mayor que 1.'),
    'Amanece a −8 °C': xpHaz('dibujo', 'Amanece a −8 °C, sube 11 grados y después baja 9. **Arrastra cada barra** a la temperatura que queda tras su cambio.',
      { dib: cambios(-8, ['amanece', 'sube 11', 'baja 9'], 6.5), v: { x: 0, y: 0 }, metas: { x: 3, y: -6 }, alto: 224,
        manijas: [barra('x', 1, 6.5, -10, 10), barra('y', 2, 6.5, -10, 10)],
        dice: v => (v.x === 3 && v.y === -9 ? 'La última barra sale de la anterior, no del cero.' : v.x === 11 ? 'Sube 11 desde −8, no desde el cero.' : '') },
      'Un cambio a la vez: −8 + 11 = 3 y 3 − 9 = −6.'),
    'Cada cuenta dice de cuánto es el grupo': xpHaz('dibujo', 'Cada semana Mateo queda debiendo **3 mil** más: es sumar −3. **Arrastra las semanas** hasta deber 12 mil.',
      { dib: deuda, v: { n: 0 }, metas: { n: 4 }, alto: 200, manijas: [{ k: 'n', min: 0, max: 5, paso: 1, cara: 'h', en: v => [RX(-3 * v.n), 130], de: x => -((x - 40) / 15 - 15) / 3 }],
        lee: v => `$${v.n} \\cdot (-3) = ${-3 * v.n}$` },
      'Repetir una deuda es multiplicar: 4 · (−3) = −12.'),
    'Con los números $-2$, $3$ y $-7$': xpHaz('dibujo', 'Con 2, 3 y 6, **sube o baja cada carta** para cambiar su signo: el **producto** debe quedar positivo y la **suma**, negativa.',
      { dib: cartas([2, 3, 6]), v: { a: 1, b: 1, c: 1 }, cumple: v => v.a * v.b * v.c > 0 && 2 * v.a + 3 * v.b + 6 * v.c < 0, sol: { a: 1, b: -1, c: -1 }, alto: 170,
        manijas: [signo('a', 0), signo('b', 1), signo('c', 2)],
        dice: v => { const n = [v.a, v.b, v.c].filter(s => s < 0).length; return n % 2 ? 'Con una cantidad impar de signos menos, el producto es negativo.' : n === 2 && 2 * v.a + 3 * v.b + 6 * v.c >= 0 ? 'El producto ya es positivo; la suma aún no baja de cero.' : ''; } },
      'Dos signos menos dejan el producto positivo; si esos dos pesan más, la suma queda negativa.'),
    'Hay 15 mil. Se paga un recibo de 24 mil': xpHaz('dibujo', 'Mateo tiene 15 mil. Paga un recibo de 24 mil y después le llegan 20 mil. **Arrastra cada barra** al saldo que queda.',
      { dib: cambios(15, ['tiene', 'paga 24', 'recibe 20'], 5.5), v: { x: 0, y: 0 }, metas: { x: -9, y: 11 }, alto: 224,
        manijas: [barra('x', 1, 5.5, -12, 15), barra('y', 2, 5.5, -12, 15)],
        dice: v => (v.x === 9 ? 'Pagó más de lo que tenía: el saldo queda bajo el cero.' : '') },
      'Pagar más de lo que hay deja una deuda: 15 − 24 = −9. Y −9 + 20 = 11.'),
    '$': xpHaz('dibujo', 'A veces el ascensor se para **entre dos pisos**. Ese medio piso es un número con pedazos: una fracción, la próxima lección. **Déjalo** entre el 1 y el 2.',
      { prepara: 'icf-ma-base-2', dib: edificio(1.5), v: { p: 0 }, metas: { p: 1.5 }, alto: 210, manijas: [{ ...asc, paso: 0.5 }], lee: v => `$${tex(v.p)}$` },
      'Entre dos enteros caben pedazos: medio piso más arriba del 1 es 1.5.'),
  });

  // ------------------------------------------------------------------ 2 · la cocina de Rosa (repartir en partes iguales)
  const platos = (v, K) => {
    let h = K.t(170, 22, '12 galletas en platos iguales', 's ta');
    const cada = Math.floor(12 / v.n), sobra = 12 - cada * v.n;
    for (let i = 0; i < v.n; i++) {
      const x = 170 + (i - (v.n - 1) / 2) * 52;
      h += K.c(x, 86, 22, 'fc') + K.c(x, 86, 16, 'fz');
      for (let j = 0; j < cada; j++) h += K.c(x - 8 + (j % 3) * 8, 78 + Math.floor(j / 3) * 8, 3.5, 'fG');
    }
    if (sobra) h += K.t(170, 128, `sobran ${sobra}`, 's tf');
    return h + K.t(170, 184, `${v.n} ${v.n === 1 ? 'plato' : 'platos'}`, 's ta');
  };
  // Una cinta con dos cortes que se arrastran.
  const CX = c => 40 + c * 14;
  const cinta = (v, K) => {
    let h = K.r(CX(0), 70, CX(18) - CX(0), 24, 'fg', 3);
    for (let c = 0; c <= 18; c++) h += K.l(CX(c), 100, CX(c), 100 + (c % 6 ? 3 : 8), 'lm') + (c % 6 ? '' : K.t(CX(c), 124, `${c}`, 's tm'));
    [v.a, v.b].forEach(c => { h += K.l(CX(c), 60, CX(c), 104, 'la gr'); });
    [v.a, v.b - v.a, 18 - v.b].forEach((q, i) => { const x0 = [0, v.a, v.b][i]; if (q > 0) h += K.t(CX(x0 + q / 2), 87, `${q}`, 's'); });
    return h + K.t(170, 156, 'centímetros', 's tm');
  };
  // Dos barras: arriba 3/5 fija; abajo, cortada en décimos.
  const decimos = (v, K) => {
    let h = K.r(40, 40, 260, 30, 'fc', 3) + K.r(40, 40, 260 * 3 / 5, 30, 'fa', 3);
    for (let i = 1; i < 5; i++) h += K.l(40 + i * 52, 40, 40 + i * 52, 70, 'lm');
    h += K.r(40, 110, 260, 30, 'fc', 3) + K.r(40, 110, 26 * v.k, 30, 'fg', 3);
    for (let i = 1; i < 10; i++) h += K.l(40 + i * 26, 110, 40 + i * 26, 140, 'lm');
    return h + K.t(170, 30, 'tres quintos', 's ta') + K.t(170, 168, `${v.k} décimos`, 's tg');
  };
  // Dos tiras de baldosas, de 4 cm y de 6 cm, que deben terminar juntas.
  const TX = c => 30 + c * 11;
  const tiras = (v, K) => {
    let h = '';
    for (let i = 0; i < v.a; i++) h += K.r(TX(4 * i) + 1, 60, 42, 26, 'fa', 3);
    for (let i = 0; i < v.b; i++) h += K.r(TX(6 * i) + 1, 120, 64, 26, 'fg', 3);
    h += K.t(24, 78, '4', 's ta', 'end') + K.t(24, 138, '6', 's ta', 'end');
    const fa = 4 * v.a, fb = 6 * v.b;
    h += K.l(TX(fa), 50, TX(fa), 96, 'lm d') + K.l(TX(fb), 110, TX(fb), 156, 'lm d');
    return h + K.t(170, 186, fa === fb ? `las dos terminan en ${fa} cm` : `${fa} cm y ${fb} cm`, `s ${fa === fb ? 'to' : 'tm'}`);
  };
  // La báscula de un cuarto de kilo: una barra de 0 a 1 kg en centésimas.
  const BX = k => 40 + k * 2.6;
  const bolsa = (v, K) => {
    let h = K.r(BX(0), 70, 260, 26, 'fc', 3) + K.r(BX(0), 70, 2.6 * v.k, 26, 'fg', 3);
    for (let k = 0; k <= 100; k += 25) h += K.l(BX(k), 100, BX(k), 108, 'lm') + K.t(BX(k), 126, k === 100 ? '1 kg' : k ? `${k / 100}` : '0', 's tm');
    return h + K.t(170, 50, `la báscula marca ${(v.k / 100).toFixed(2)} kg`, 's ta');
  };

  xpCambia('icf-ma-base-2', {
    'Haz cada reparto': xpHaz('dibujo', 'Rosa reparte **12 galletas** en platos iguales, sin que sobre ninguna. **Arrastra cuántos platos** pone para que cada uno reciba 3.',
      { dib: platos, v: { n: 1 }, metas: { n: 4 }, alto: 194, manijas: [{ k: 'n', min: 1, max: 6, paso: 1, cara: 'h', en: v => [40 + (v.n - 1) * 52, 156], de: x => 1 + (x - 40) / 52 }],
        lee: v => `$12 \\div ${v.n}$`, dice: v => (v.n === 3 ? 'Así cada plato recibe 4, no 3.' : '') },
      'Repartir es dividir: 12 galletas en 4 platos son 3 por plato, porque 4 · 3 = 12.'),
    'Una cinta de **21 cm**': xpHaz('dibujo', 'Rosa parte una cinta de **18 cm** en **tercios**. **Arrastra los dos cortes** para que las tres partes queden iguales.',
      { dib: cinta, v: { a: 3, b: 9 }, metas: { a: 6, b: 12 }, alto: 168,
        manijas: [{ k: 'a', min: 1, max: 17, paso: 1, cara: 'h', en: v => [CX(v.a), 50], de: x => (x - 40) / 14, limita: v => v.a < v.b },
          { k: 'b', min: 1, max: 17, paso: 1, cara: 'h', en: v => [CX(v.b), 50], de: x => (x - 40) / 14, limita: v => v.a < v.b }] },
      'Un tercio de 18 son 6 cm: los cortes van en 6 y en 12.'),
    'Busca la fracción equivalente que pide cada renglón': xpHaz('dibujo', 'La barra de abajo está cortada en **décimos**. **Arrastra** hasta tomar lo mismo que los tres quintos de arriba.',
      { dib: decimos, v: { k: 1 }, metas: { k: 6 }, alto: 180, manijas: [{ k: 'k', min: 0, max: 10, paso: 1, cara: 'h', en: v => [40 + 26 * v.k, 125], de: x => (x - 40) / 26 }],
        lee: v => `$\\tfrac{${v.k}}{10}$`, dice: v => (v.k === 3 ? 'Tres décimos son más cortos que tres quintos.' : '') },
      'Cada quinto se partió en dos décimos: tres quintos son seis décimos.'),
    'Pon el **primer** número de partes': xpHaz('dibujo', 'En **Múltiplos, divisores y primos** buscabas un número de dos tablas. Una tira de baldosas de 4 cm y otra de 6 cm deben **terminar juntas**. Alárgalas.',
      { conecta: 'icf-ma-cuentas-3', dib: tiras, v: { a: 1, b: 1 }, cumple: v => 4 * v.a === 6 * v.b, sol: { a: 3, b: 2 }, alto: 196,
        manijas: [{ k: 'a', min: 1, max: 6, paso: 1, cara: 'h', en: v => [TX(4 * v.a), 73], de: x => (x - 30) / 44 },
          { k: 'b', min: 1, max: 4, paso: 1, cara: 'h', en: v => [TX(6 * v.b), 133], de: x => (x - 30) / 66 }] },
      'El primer múltiplo común de 4 y 6 es 12: ese pedazo sirve para cuartos y sextos a la vez.'),
    '$': xpHaz('dibujo', 'En la próxima lección las fracciones se escriben con **punto**: un cuarto de kilo es 0.25 kg. **Llena la bolsa** hasta un cuarto de kilo.',
      { prepara: 'icf-ma-base-3', dib: bolsa, v: { k: 0 }, metas: { k: 25 }, alto: 150, manijas: [{ k: 'k', min: 0, max: 100, paso: 5, cara: 'h', en: v => [BX(v.k), 83], de: x => (x - 40) / 2.6 }] },
      'Un cuarto es 25 de cada 100: 0.25.'),
  });

  // ------------------------------------------------------------------ 3 · la tienda de doña Lucía (punto y factor)
  // Media barra de chocolate en una regla de 0 a 1 por décimas (conecta con las fracciones).
  const RX3 = d => 40 + d * 26;
  const media = (v, K) => {
    let h = K.r(RX3(0), 60, 260, 30, 'fc', 3) + K.r(RX3(0), 60, 26 * v.d, 30, 'fg', 3);
    for (let d = 1; d < 10; d++) h += K.l(RX3(d), 60, RX3(d), 90, 'lm');
    for (let d = 0; d <= 10; d += 5) h += K.t(RX3(d), 116, d === 10 ? '1' : d ? '0.5' : '0', 's tm');
    return h + K.t(170, 40, 'una barra partida en décimos', 's ta') + K.t(170, 150, `${v.d} ${v.d === 1 ? 'décimo' : 'décimos'} = ${tex(v.d / 10)}`, 's tg');
  };
  // Un precio que sube y baja: tres barras en pesos de cada 100 (las dos últimas se arrastran).
  const SX = q => 40 + q * 1.7;
  const dosCambios = et => (v, K) => {
    let h = '';
    [[100, 'antes'], [v.x, et[0]], [v.y, et[1]]].forEach(([q, t], i) => {
      const y = 36 + i * 52;
      h += K.t(40, y - 6, t, 's tm', 'start') + K.r(40, y, q * 1.7, 22, i ? 'fg' : 'fa', 3) + K.t(SX(q) + 20, y + 16, `${q}`, 's', 'start');
    });
    return h + K.l(SX(100), 24, SX(100), 170, 'lm d');
  };
  // Volver al precio de antes: la barra de antes se estira; la de ahora es fija (las dos en miles, desde 3 000).
  const antes = (v, K) => K.t(30, 40, 'antes', 's tm', 'start') + K.r(30, 46, (v.a - 3000) * 0.07, 24, 'fa', 3) + K.t(30 + (v.a - 3000) * 0.07 + 18, 63, `${v.a}`, 's', 'start')
    + K.t(30, 108, 'después de subir 25 %', 's tm', 'start') + K.r(30, 114, 2000 * 0.07, 24, 'fg', 3) + K.t(30 + 2000 * 0.07 + 6, 131, '5000', 's', 'start')
    + K.t(170, 180, `${v.a} · 1.25 = ${tex(v.a * 1.25)}`, 's ta');
  // Un aumento: la barra del precio y, debajo, el trozo que se le pega, a otra escala (en miles).
  const aumento = (v, K) => {
    let h = K.t(30, 34, 'precio: 2 500 mil', 's tm', 'start') + K.r(30, 40, 250, 22, 'fa', 3) + K.r(280, 40, v.a * 0.1, 22, 'fg', 2);
    h += K.t(60, 96, 'el aumento, de cerca (en miles)', 's tm', 'start') + K.r(60, 104, v.a, 22, 'fg', 3) + K.l(60, 130, 260, 130, 'lm');
    for (let k = 0; k <= 200; k += 25) h += K.l(60 + k, 130, 60 + k, 134 + (k % 50 ? 0 : 3), 'lm') + (k % 50 ? '' : K.t(60 + k, 150, `${k}`, 's tm'));
    return h + K.t(170, 176, `nuevo precio: ${2500 + v.a} mil`, 's ta');
  };
  // Lo que se paga de cada 100 con descuento (prepara la lección de porcentajes).
  const paga = (v, K) => {
    let h = '';
    for (let k = 1; k <= 100; k++) { const x = 70 + ((k - 1) % 20) * 10, y = 24 + Math.floor((k - 1) / 20) * 10; h += K.r(x, y, 8.4, 8.4, k <= v.k ? 'fg' : 'fc', 1.5); }
    return h + K.t(170, 118, `se pagan ${v.k} de cada 100`, 's ta') + K.t(170, 136, `factor ${tex(v.k / 100)}`, 's tg');
  };

  xpCambia('icf-ma-base-3', {
    'Escribe cada cantidad como número decimal': xpHaz('dibujo', 'En **Fracciones con barras** partías en partes iguales. Doña Lucía vende media barra de chocolate: en décimos, **arrastra** hasta la mitad.',
      { conecta: 'icf-ma-base-2', dib: media, v: { d: 0 }, metas: { d: 5 }, alto: 166, manijas: [{ k: 'd', min: 0, max: 10, paso: 1, cara: 'h', en: v => [RX3(v.d), 75], de: x => (x - 40) / 26 }] },
      'Una mitad son cinco décimos: 0.5. Un decimal es una fracción de 10, 100 o 1 000.'),
    'Un lápiz cuesta 1.8 mil': viejo => ({ ...viejo, texto: viejo.texto.replace('Corre el punto', '**Arrastra el punto**'),
      manijas: viejo.manijas.map(m => ({ k: m.k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [170 + v.k * 26, 76], de: x => (x - 170) / 26 })) }),
    'el **factor** que baja': viejo => ({ ...viejo, texto: viejo.texto.replace('Mueve la barra', 'Arrastra la punta de la barra'),
      manijas: viejo.manijas.map(m => ({ k: m.k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [70 + v.b * 1.4, 91], de: x => (x - 70) / 1.4 })) }),
    'sube 40 %': xpHaz('dibujo', 'Un precio de 100 **sube 40 %** y después **baja 50 %**. **Arrastra cada barra** a lo que vale tras su cambio.',
      { dib: dosCambios(['sube 40 %', 'baja 50 %']), v: { x: 100, y: 100 }, metas: { x: 140, y: 70 }, alto: 180,
        manijas: [{ k: 'x', min: 0, max: 150, paso: 5, cara: 'h', en: v => [SX(v.x), 99], de: x => (x - 40) / 1.7 }, { k: 'y', min: 0, max: 150, paso: 5, cara: 'h', en: v => [SX(v.y), 151], de: x => (x - 40) / 1.7 }],
        dice: v => (v.x === 140 && v.y === 90 ? 'El 50 % se saca de 140, no de 100.' : v.y === 50 ? 'Así bajaría desde 100; el precio ya había subido.' : '') },
      'El segundo cambio se saca del precio ya subido: 140 · 0.5 = 70. No vuelve a 100.'),
    'Tras subir 25 %, un pasaje quedó en 5 000': xpHaz('dibujo', 'Tras subir 25 %, un pasaje quedó en 5 000. **Estira la barra** del precio de antes.',
      { dib: antes, v: { a: 3500 }, metas: { a: 4000 }, alto: 194, manijas: [{ k: 'a', min: 3000, max: 6000, paso: 250, cara: 'h', en: v => [30 + (v.a - 3000) * 0.07, 58], de: x => 3000 + (x - 30) / 0.07 }],
        dice: v => (v.a === 3750 ? 'Quitarle 25 % a 5 000 no devuelve el precio de antes.' : '') },
      'Para volver se divide entre el factor: 5 000 ÷ 1.25 = 4 000.'),
    'Un computador de 2 500 000 sube 4 %': xpHaz('dibujo', 'Un computador de 2 500 000 sube 4 %. **Estira el trozo** del aumento, que se ve de cerca y en miles.',
      { dib: aumento, v: { a: 25 }, metas: { a: 100 }, alto: 188, manijas: [{ k: 'a', min: 0, max: 200, paso: 25, cara: 'h', en: v => [60 + v.a, 115], de: x => x - 60 }],
        lee: v => `$\\tfrac{${v.a}}{2\\,500} = ${tex(v.a / 2500)}$`, dice: v => (v.a === 25 ? 'Eso es el 1 %: falta.' : v.a === 40 ? 'Eso es 4 mil: el 4 % se saca de 2 500 mil.' : '') },
      'El 4 % de 2 500 000 es 100 000: el precio nuevo es 2 600 000, o sea, 2 500 000 · 1.04.'),
    '$': xpHaz('dibujo', 'En **Porcentajes y cambios** usarás mucho el factor. Una camisa tiene 20 % de descuento: **pinta** lo que se paga de cada 100.',
      { prepara: 'icf-ma-proporcion-2', dib: paga, v: { k: 0 }, metas: { k: 80 }, alto: 146,
        manijas: [{ k: 'k', min: 0, max: 100, paso: 5, cara: 'h', en: v => [70 + v.k * 2, 90], de: x => (x - 70) / 2 }],
        dice: v => (v.k === 20 ? 'Eso es lo que se descuenta, no lo que se paga.' : '') },
      'Con 20 % de descuento se paga el 80 %: se multiplica por 0.8.'),
  });

  // ------------------------------------------------------------------ 4 · el taller de Tomás (orden y despeje)
  // Las cuatro operaciones con 12 y 4: se arrastra el resultado de cada una.
  const CY = q => 150 - q * 2.6;
  const cuatro = ops => (v, K) => {
    let h = K.l(20, CY(0), 320, CY(0), 'lm');
    ops.forEach((t, i) => {
      const x = 55 + i * 77, q = v['abcd'[i]];
      h += K.r(x - 22, CY(q), 44, CY(0) - CY(q), 'fa', 3) + K.t(x, 178, t, 's ta');
    });
    return h;
  };
  // C = 3 + 2h con h = 4: se estira el recibo hasta lo que se paga.
  const recibo = (v, K) => {
    let h = K.t(170, 22, 'C = 3 + 2h  con h = 4 horas', 'ta') + K.r(40, 50, v.c * 10, 24, 'fa', 3) + K.l(40, 80, 320, 80, 'lm');
    for (let k = 0; k <= 28; k++) h += K.l(40 + k * 10, 80, 40 + k * 10, 84 + (k % 5 ? 0 : 4), 'lm') + (k % 10 ? '' : K.t(40 + k * 10, 102, `${k}`, 's tm'));
    return h + K.t(40, 126, `se paga ${v.c} mil`, 's ta', 'start');
  };
  // El paréntesis en dos lugares: 6 + 2 · 5 − 1 con el paréntesis que se arrastra.
  const NX = i => 60 + i * 74, NUM = [6, 2, 5, 1], OPS = ['+', '·', '−'];
  const vale = (ns, os) => { const n = [...ns], o = [...os]; for (let i = 0; i < o.length;) if (o[i] === '·') { n.splice(i, 2, n[i] * n[i + 1]); o.splice(i, 1); } else i++; return o.reduce((a, op, i) => (op === '+' ? a + n[i + 1] : a - n[i + 1]), n[0]); };
  const conPar = (l, r) => vale([...NUM.slice(0, l), vale(NUM.slice(l, r + 1), OPS.slice(l, r)), ...NUM.slice(r + 1)], [...OPS.slice(0, l), ...OPS.slice(r)]);
  const parent = (v, K) => {
    let h = K.r(20, 60, 300, 44, 'fc', 8);
    NUM.forEach((n, i) => { h += K.t(NX(i), 90, `${n}`, 'b') + (i < 3 ? K.t(NX(i) + 37, 90, OPS[i], 'b tm') : ''); });
    return h + K.t(NX(v.l) - 22, 92, '(', 'b ta') + K.t(NX(v.r) + 22, 92, ')', 'b ta') + K.t(170, 160, `da ${conPar(v.l, v.r)}`, 's tm');
  };
  // Balanza que se resuelve quitando lo mismo de los dos lados.
  const term = (a, b) => [a ? (a === 1 ? 'x' : `${a}x`) : '', b ? `${b}` : ''].filter(Boolean).join(' + ') || '0';
  const quita = (v, K) => {
    let h = K.p([[160, 132], [180, 132], [170, 92]], 'fz') + K.l(60, 86, 280, 86, 'la gr');
    h += K.r(22, 96, 96, 30, 'fc', 8) + K.t(70, 117, term(4 - v.x, 3 - v.n), 'b') + K.r(222, 96, 96, 30, 'fc', 8) + K.t(270, 117, term(1 - v.x, 18 - v.n), 'b');
    return h + K.t(70, 180, `quitar ${v.x ? 'x' : 'nada'}`, 's ta') + K.t(265, 180, `quitar ${v.n}`, 's ta');
  };
  // La cuenta de un taller: lo fijo y lo repetido.
  const taller = (v, K) => {
    let h = K.r(30, 50, 40 * 3.2, 26, 'fz', 3) + K.t(30, 42, 'revisión 40', 's tm', 'start');
    for (let i = 0; i < v.p; i++) h += K.r(158 + i * 19.2, 50, 17.2, 26, 'fa', 2);
    h += K.l(30 + 76 * 3.2, 40, 30 + 76 * 3.2, 90, 'lg d') + K.t(30 + 76 * 3.2, 104, '76', 's tg');
    return h + K.t(170, 136, `${v.p} ${v.p === 1 ? 'pieza' : 'piezas'}: 40 + 6 · ${v.p} = ${40 + 6 * v.p}`, 's ta');
  };
  // El gimnasio: matrícula y meses (el problema final).
  const gym = (v, K) => {
    let h = K.r(30, 60, 28, 26, 'fz', 3) + K.t(30, 52, 'matrícula 20', 's tm', 'start');
    for (let i = 0; i < v.m; i++) h += K.r(58 + i * 42, 60, 40, 26, 'fa', 2);
    h += K.l(268, 50, 268, 100, 'lg d') + K.t(268, 116, 'pagó 170', 's tg');
    return h + K.t(170, 150, `${v.m} ${v.m === 1 ? 'mes' : 'meses'}: 20 + 30 · ${v.m} = ${20 + 30 * v.m}`, 's ta');
  };
  // Prepara las ecuaciones: una balanza con x en los dos lados que se deja derecha moviendo x.
  const dos = (v, K) => {
    const a = 3 * v.x + 2, b = v.x + 10, g = Math.sign(a - b) * 8;
    let h = K.p([[160, 132], [180, 132], [170, 92]], 'fz') + K.l(60, 86 + g, 280, 86 - g, 'la gr');
    h += K.r(22, 96 + g, 96, 30, 'fc', 8) + K.t(70, 117 + g, '3x + 2', 'b') + K.r(222, 96 - g, 96, 30, 'fc', 8) + K.t(270, 117 - g, 'x + 10', 'b');
    return h + K.t(170, 30, `x = ${v.x}: ${a} y ${b}`, `s ${a === b ? 'to' : 'tm'}`);
  };
  // Los deslizadores viejos de los pasos 12 y 14 pasan a una regla dibujada que se arrastra (misma posición).
  const regla = (viejo, max) => {
    const y = (viejo.alto || 200) - 20, X = x => 34 + x * 272 / max;
    return { ...viejo, dib: (v, K) => { let h = viejo.dib(v, K) + K.l(34, y, 306, y, 'lm'); for (let k = 0; k <= max; k++) h += K.l(X(k), y - 4, X(k), y + 4, 'lm'); return h; },
      manijas: viejo.manijas.map(m => ({ k: m.k, min: m.min, max: m.max, paso: m.paso, rot: v => `${v[m.k]}`, en: v => [X(v[m.k]), y], de: x => (x - 34) * max / 272 })) };
  };

  xpCambia('icf-ma-base-4', {
    'Calcula cada cuenta según su signo': xpHaz('dibujo', 'En **Decimales y el porcentaje** multiplicabas por un factor. Tomás repasa los cuatro signos con 12 y 4: **sube cada barra** a su resultado.',
      { conecta: 'icf-ma-base-3', dib: cuatro(['12 + 4', '12 − 4', '12 · 4', '12 ÷ 4']), v: { a: 0, b: 0, c: 0, d: 0 }, metas: { a: 16, b: 8, c: 48, d: 3 }, alto: 190,
        manijas: ['a', 'b', 'c', 'd'].map((k, i) => ({ k, min: 0, max: i === 2 ? 50 : 30, paso: 1, rot: v => `${v[k]}`, en: v => [55 + i * 77, CY(v[k])], de: (x, y) => (150 - y) / 2.6 })) },
      'Cada signo pide algo distinto: juntar, quitar, repetir o repartir.'),
    'Reemplaza en $C = 3 + 2h$': xpHaz('dibujo', 'Un parqueadero cobra $C = 3 + 2h$ mil por h horas. Alguien se quedó **4 horas**: **estira el recibo** hasta lo que paga.',
      { dib: recibo, v: { c: 3 }, metas: { c: 11 }, alto: 140, manijas: [{ k: 'c', min: 0, max: 28, paso: 1, cara: 'h', en: v => [40 + 10 * v.c, 62], de: x => (x - 40) / 10 }],
        dice: v => (v.c === 20 ? 'Eso es (3 + 2) · 4: la multiplicación va antes que la suma.' : v.c === 8 ? 'Eso es 2 · 4; faltan los 3 fijos.' : '') },
      'Reemplazar es poner 4 en lugar de h: 3 + 2 · 4 = 3 + 8 = 11. La multiplicación va primero.'),
    'Los mismos números con el paréntesis en dos lugares': xpHaz('dibujo', 'Con $6 + 2 \\cdot 5 - 1$, **mueve los paréntesis** para que la cuenta dé 39.',
      { dib: parent, v: { l: 0, r: 3 }, cumple: v => v.l < v.r && conPar(v.l, v.r) === 39, sol: { l: 0, r: 1 }, alto: 170,
        manijas: [{ k: 'l', min: 0, max: 3, paso: 1, cara: 'h', en: v => [NX(v.l) - 22, 128], de: x => (x + 22 - 60) / 74, limita: v => v.l < v.r },
          { k: 'r', min: 0, max: 3, paso: 1, cara: 'h', en: v => [NX(v.r) + 22, 36], de: x => (x - 22 - 60) / 74, limita: v => v.l < v.r }] },
      'Sin paréntesis da 15; con (6 + 2) · 5 − 1 da 39. El paréntesis cambia qué se hace primero.'),
    'Resuelve $4x + 3 = x + 18$': xpHaz('dibujo', 'Resuelve $4x + 3 = x + 18$: **quita lo mismo** de los dos platos hasta dejar las x de un lado y los números del otro.',
      { dib: quita, v: { x: 0, n: 0 }, metas: { x: 1, n: 3 }, alto: 190,
        manijas: [{ k: 'x', min: 0, max: 1, paso: 1, cara: 'h', en: v => [40 + v.x * 60, 152], de: x => (x - 40) / 60 }, { k: 'n', min: 0, max: 3, paso: 1, cara: 'h', en: v => [220 + v.n * 30, 152], de: x => (x - 220) / 30 }],
        dice: v => (v.x && v.n === 3 ? '' : v.n === 3 ? 'Los números ya están de un lado; falta la x de la derecha.' : '') },
      'Sin la x de la derecha y sin el 3: 3x = 15, así que x = 5.'),
    'Un taller cobra 40 000': xpHaz('dibujo', 'Un taller cobra 40 000 por revisar y 6 000 por cada pieza. La cuenta fue de 76 000. **Agrega piezas** hasta la cuenta.',
      { dib: taller, v: { p: 1 }, metas: { p: 6 }, alto: 150, manijas: [{ k: 'p', min: 0, max: 8, paso: 1, cara: 'h', en: v => [158 + v.p * 19.2, 63], de: x => (x - 158) / 19.2 }] },
      'Lo fijo se quita primero: 76 − 40 = 36, y 36 ÷ 6 = 6 piezas.'),
    'Un gimnasio cobra 20 mil de matrícula': xpHaz('dibujo', 'Un gimnasio cobra 20 mil de matrícula y 30 mil por mes. Alguien pagó 170 mil. **Agrega meses** hasta lo que pagó.',
      { dib: gym, v: { m: 1 }, metas: { m: 5 }, alto: 166, manijas: [{ k: 'm', min: 0, max: 6, paso: 1, cara: 'h', en: v => [58 + v.m * 42, 73], de: x => (x - 58) / 42 }] },
      '170 − 20 = 150 y 150 ÷ 30 = 5 meses.'),
    'El parqueadero cobró **21** mil': viejo => ({ ...regla(viejo, 12), texto: viejo.texto.replace('Mueve las horas', '**Arrastra las horas**') }),
    'La máquina hace **× 6**': viejo => ({ ...regla(viejo, 12), texto: viejo.texto.replace('Mueve la perilla', '**Arrastra la perilla**') }),
    '$': xpHaz('dibujo', 'En **Ecuaciones** la x estará a los dos lados de la balanza. **Mueve x** hasta que $3x + 2$ pese lo mismo que $x + 10$.',
      { prepara: 'icf-ma-ecuaciones-1', dib: dos, v: { x: 0 }, metas: { x: 4 }, alto: 170, manijas: [{ k: 'x', min: 0, max: 8, paso: 1, cara: 'h', en: v => [40 + v.x * 32, 152], de: x => (x - 40) / 32 }] },
      'Con x = 4 los dos lados valen 14: eso es resolver una ecuación.'),
  });

  // Los juegos nuevos de cada lección (js/games/ma-base.js) van después del capítulo que practican; la zona de examen sigue igual.
  const practica = (id, juegos) => {
    const L = EXPLORA[id];
    L.practica = { ...L.practica, ...juegos };
  };
  practica('icf-ma-base-1', {
    'Paso a paso: ubicar en la recta': ['ciudad-mas-fria'], 'Paso a paso: varios cambios seguidos': [], 'Restar es al revés': ['extracto-roto'],
    'Paso a paso: armar un viaje': ['ascensor-ordenes'], 'Paso a paso: elegir salto y veces': ['tanque-del-pasado'],
    'Paso a paso: producto y suma': ['caja-fuerte-signos'],
  });
  practica('icf-ma-base-2', {
    'Paso a paso: cortar en partes iguales': [], 'Paso a paso: hallar el pedazo común': ['pizza-para-dos'], 'Paso a paso: simplificar y agrandar': ['jarras-iguales'],
    'Paso a paso: una fracción en medio': ['cucharadas-exactas'], 'Paso a paso: restar pedazos': ['jarra-completa'],
    'Paso a paso: la parte de una parte': ['bandeja-galletas'],
  });
  practica('icf-ma-base-3', {
    'Paso a paso: decimales en la recta': ['pesas-decimales'], 'Paso a paso: hacia dónde y cuánto': ['bascula-dos-pantallas'],
    'Paso a paso: 10 %, 5 % y 1 %': ['sala-y-cien'], 'Paso a paso: armar un porcentaje': [], 'Más difícil: volver al precio de antes': ['arriendo-de-antes'],
    'Paso a paso: dos cambios seguidos': ['descuento-que-devuelve'],
  });
  practica('icf-ma-base-4', {
    'Paso a paso: dónde va el paréntesis': ['parentesis-movil'], 'Paso a paso: de palabras a letras': ['dos-calculadoras'],
    'Paso a paso: deshacer una máquina': ['maquina-ajusta'], 'Paso a paso: ¿sigue derecha?': ['balanza-del-taller'],
    'Paso a paso: despejar por renglones': ['torre-de-capas'],
  });
})();
