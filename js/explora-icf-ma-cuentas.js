// Preicfes · Matemáticas · mundo «Cuentas desde Cero» (spec 2026-12-01-preicfes-ma-cuentas): explicación de cada lección, desde el
// valor de cada cifra hasta los primos, paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la
// escena (fichas, casillas y dibujos con perilla); solo la práctica del examen es A–D. Ejemplos propios, que no salen en los
// ejercicios (js/courses/preicfes-ma-cuentas.js). Las ampliaciones muy detalladas están en js/explora-det-icf-ma-cuentas.js.
{
  const R = Math.round, clip = x => Math.max(0, Math.min(1, x));
  const mil = n => String(R(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const ABCD = ['A', 'B', 'C', 'D'];
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);

  // Figuras de «Así lo pregunta el examen»: los datos del enunciado dibujados, sin la respuesta (n = momento de la muestra).
  // 1 · Cuatro columnas con lo que se nombra en cada una. n 1: la columna vacía se enciende; n 2: las cifras debajo.
  const figColumnas = (cant, vacia) => (K, n) => {
    const xs = [52, 128, 204, 280], rot = ['millares', 'centenas', 'decenas', 'unidades'];
    return cant.map((q, i) => {
      const x = xs[i], luz = n === 1 && i === vacia;
      let s = K.t(x, 16, rot[i], luz ? 's tg' : 's tm') + K.r(x - 34, 24, 68, 82, luz ? 'fg' : 'fc', 8);
      for (let j = 0; j < q; j++) {
        if (i === 0) s += K.r(x - 28 + (j % 3) * 20, 32 + Math.floor(j / 3) * 22, 16, 16, 'fA', 2);
        else if (i === 1) s += K.r(x - 27 + (j % 3) * 20, 34 + Math.floor(j / 3) * 22, 14, 14, 'fa', 2);
        else if (i === 2) s += K.r(x - 21 + (j % 5) * 9, 32 + Math.floor(j / 5) * 36, 6, 30, 'fg', 1);
        else s += K.r(x - 23 + (j % 3) * 18, 36 + Math.floor(j / 3) * 20, 10, 10, 'ff', 2);
      }
      s += q ? K.t(x, 124, `× ${q}`, 's') : K.t(x, 124, luz ? 'vacía' : '', 's tg');
      return s + (n >= 2 ? K.t(x, 148, q, 'b ta') : '');
    }).join('');
  };
  // 2 · Siete salones de 32 y los 15 que faltaron. n 1: los salones juntos (7 · 32); n 2: los ausentes; n 3: se quitan.
  const figSalones = (K, n) => {
    let s = K.t(170, 14, 'cada salón: 32 niños', 's tm');
    for (let i = 0; i < 7; i++) s += K.r(16 + i * 44, 22, 38, 38, n === 1 || n === 3 ? 'fg' : 'fc', 6) + K.t(35 + i * 44, 47, '32', 's');
    if (n === 1 || n === 3) s += K.l(16, 68, 318, 68, 'la') + K.t(170, 84, '7 salones', 's tg');
    for (let i = 0; i < 15; i++) {
      const x = 72 + i * 14;
      s += K.c(x, 102, 5, n >= 2 ? 'ff' : 'fc');
      if (n === 3) s += K.l(x - 5, 107, x + 5, 97, 'lf');
    }
    return s + K.t(170, 128, n === 3 ? 'faltaron 15: se quitan' : 'faltaron 15', n >= 2 ? 's tf' : 's tm');
  };
  // Seis viajes de 45 puestos y los 28 puestos vacíos del día.
  const figBuses = K => {
    let s = K.t(170, 14, '6 viajes · 45 puestos en cada uno', 's tm');
    for (let i = 0; i < 6; i++) { const x = 16 + i * 52; s += K.r(x, 24, 46, 30, 'fc', 6) + K.c(x + 11, 56, 4, 'fk') + K.c(x + 35, 56, 4, 'fk') + K.t(x + 23, 44, '45', 's'); }
    for (let i = 0; i < 28; i++) s += K.r(76 + (i % 14) * 14, 76 + Math.floor(i / 14) * 14, 9, 9, 'fz', 2);
    return s + K.t(170, 124, '28 puestos vacíos en total', 's tm');
  };
  // 3 · Dos buses salen juntos a las 6:00. n 1: todas sus pasadas; n 2: la primera vez que vuelven a coincidir.
  const figBuses812 = (K, n) => {
    const X = t => 40 + t * 5.5;
    let s = '';
    [[8, 44, 'fG', 'bus 1 · cada 8 min'], [12, 84, 'fF', 'bus 2 · cada 12 min']].forEach(([c, y, cls, et]) => {
      s += K.t(40, y - 14, et, 's tm', 'start') + K.l(X(0), y, X(48), y, 'ls');
      for (let t = 0; t <= (n ? 48 : 0); t += c) s += K.c(X(t), y, 5, cls);
    });
    s += K.l(X(0), 114, X(48), 114, 'lm');
    for (let t = 0; t <= 48; t += 4) s += K.l(X(t), 110, X(t), 118, 'lm');
    s += K.t(X(0), 134, '6:00', 's tm') + K.t(X(48), 134, '6:48', 's tm');
    return s + (n >= 2 ? K.l(X(24), 30, X(24), 114, 'la d') + K.t(X(24), 134, '6:24', 's ta') : '');
  };
  // Los 36 lápices y los 54 borradores, en filas de 30.
  const figEstuches = K => {
    let s = K.t(20, 14, '36 lápices', 's tm', 'start');
    for (let i = 0; i < 36; i++) s += K.r(20 + (i % 30) * 9.4, 22 + Math.floor(i / 30) * 28, 4, 22, 'fa', 1);
    s += K.t(20, 92, '54 borradores', 's tm', 'start');
    for (let i = 0; i < 54; i++) s += K.r(20 + (i % 30) * 9.4, 100 + Math.floor(i / 30) * 16, 7, 10, 'fg', 2);
    return s;
  };

  // =================================================================================================== 1 · valor posicional
  // Casillas de la tabla de posiciones, centradas: rótulos arriba, cifra dentro. luz: la columna encendida.
  const posiciones = (K, rot, cifras, y, luz = -1, paso = 70) => rot.map((t, i) => {
    const x = 170 + (i - (rot.length - 1) / 2) * paso, w = paso - 8;
    return K.t(x, y - 8, t, i === luz ? 's tg' : 's tm') + K.r(x - w / 2, y, w, 46, i === luz ? 'fg' : 'fc', 8) + K.t(x, y + 32, cifras[i] ?? '', 'B');
  }).join('');
  const lugar = (v, K) => {
    const f = R(v.f);
    const pie = ['', '3 centenas: 300', '5 decenas: 50', '2 unidades: 2'][f] || '';
    return posiciones(K, ['centenas', 'decenas', 'unidades'], v.a > 0.5 ? ['3', '5', '2'] : [], 36, f - 1) +
      K.t(170, 118, pie, 'tg') + K.f(v.s, K.t(170, 160, '300 + 50 + 2 = 352', 'b ta'));
  };
  const cero = (v, K) => posiciones(K, ['centenas', 'decenas', 'unidades'], v.a > 0.5 ? ['4', v.z > 0.5 ? '0' : '', '8'] : [], 36, v.f > 0.5 ? 0 : v.z > 0.5 ? 1 : -1) +
    K.f(v.q, K.r(96, 104, 148, 30, 'ff', 8) + K.t(170, 124, 'sin la columna: 48', '')) + K.f(v.z, K.t(170, 154, 'el número es 408', 'b ta')) +
    K.f(v.g, K.r(96, 166, 148, 30, 'fc', 8) + K.t(170, 186, '480 es otro número', 'tg'));
  const compara = (v, K) => {
    const X = i => 110 + i * 40, f = R(v.f), A = '2847', B = '2874';
    let h = ['UM', 'C', 'D', 'U'].map((t, i) => K.t(X(i), 20, t, 's tm')).join('');
    if (f) h += K.r(X(f - 1) - 17, 32, 34, 76, f === 3 ? 'fg' : 'fa', 6);
    h += K.f(v.a, [0, 1, 2, 3].map(i => K.t(X(i), 58, A[i], 'b') + K.t(X(i), 96, B[i], 'b')).join(''));
    return h + K.f(v.r, K.t(170, 136, '2 874 > 2 847', 'b to')) + K.f(v.m, K.r(98, 150, 144, 30, 'fc', 8) + K.t(170, 170, '1 000 > 999', 'ta'));
  };
  // Recta entre dos marcas grandes para redondear. d: distancias; r: resultado; t: el segundo caso.
  const redondeaEn = (n, lo, hi, res, extra) => (v, K) => {
    const X = m => 40 + (m - lo) / (hi - lo) * 260, y = 100, mitad = (lo + hi) / 2;
    let h = K.l(30, y, 310, y, 'lm');
    for (let i = 0; i <= 10; i++) h += K.l(X(lo + i * (hi - lo) / 10), y - 4, X(lo + i * (hi - lo) / 10), y + 4, 'lm');
    h += K.f(v.b, K.l(X(lo), y - 9, X(lo), y + 9, 'la gr') + K.l(X(hi), y - 9, X(hi), y + 9, 'la gr') + K.t(X(lo), 128, mil(lo), 'ta') + K.t(X(hi), 128, mil(hi), 'ta'));
    h += K.f(v.a, K.c(X(n), y, 6, 'fG') + K.t(X(n), 70, mil(n), 'b tg'));
    h += K.f(v.m, K.l(X(mitad), y - 9, X(mitad), y + 9, 'lf gr') + K.t(X(mitad), 148, `mitad ${mil(mitad)}`, 's tf'));
    h += K.f(v.d, K.l(X(lo), 84, X(n) - 4, 84, 'lf') + K.l(X(n) + 4, 84, X(hi), 84, 'la') + K.t((X(lo) + X(n)) / 2, 52, `a ${mil(n - lo)}`, 's tf') + K.t((X(n) + X(hi)) / 2, 52, `a ${mil(hi - n)}`, 's ta'));
    return h + K.f(v.r, K.t(170, 174, `${mil(n)} ≈ ${mil(res)}`, 'b to')) + K.f(v.t, K.t(170, 24, extra, 's tg'));
  };

  // Diez en uno: unidades, barra, placa y millar.
  const agrupa = (v, K) => {
    let h = '';
    for (let i = 0; i < 10; i++) h += K.f(clip(v.u - i), K.r(20 + i * 16, 16, 12, 12, 'ff', 2));
    h += K.t(190, 27, 'unidades', 's tm', 'start');
    let barra = K.r(20, 46, 156, 14, 'fg', 2);
    for (let i = 1; i < 10; i++) barra += K.l(20 + i * 15.6, 46, 20 + i * 15.6, 60, 'lr');
    h += K.f(v.b, barra + K.t(190, 58, '1 decena: 10', 's tg', 'start'));
    let placa = K.r(20, 74, 84, 84, 'fa', 3);
    for (let i = 1; i < 10; i++) placa += K.l(20 + i * 8.4, 74, 20 + i * 8.4, 158, 'lr') + K.l(20, 74 + i * 8.4, 104, 74 + i * 8.4, 'lr');
    h += K.f(v.p, placa + K.t(120, 102, '1 centena: 100', 'ta', 'start'));
    h += K.f(v.m, Array.from({ length: 10 }, (_, i) => K.r(20 + i * 15, 174, 12, 18, 'fa', 2)).join('') + K.t(190, 188, '1 millar: 1 000', 's ta', 'start'));
    return h + K.f(v.r, K.t(120, 140, 'siempre diez en uno', 's tg', 'start'));
  };
  // Siete columnas, hasta los millones, y los grupos de tres.
  const grandes = (v, K) => {
    const X = i => 38 + i * 44, D = '4206053', f = R(v.f);
    let h = ['Mill', 'CM', 'DM', 'UM', 'C', 'D', 'U'].map((t, i) => K.f(i > 3 ? 1 : i === 0 ? v.m : v.a, K.t(X(i), 38, t, 's tm'))).join('');
    D.split('').forEach((c, i) => {
      const g = i === 0 ? 1 : i < 4 ? 2 : 3;
      h += K.r(X(i) - 19, 50, 38, 42, f === g ? 'fg' : 'fc', 6) + K.f(v.g, K.t(X(i), 79, c, 'b'));
    });
    h += K.f(v.g, [[0, 0], [1, 3], [4, 6]].map(([a, b]) => K.l(X(a) - 17, 104, X(b) + 17, 104, 'la gr')).join(''));
    return h + K.t(170, 140, ['', 'cuatro millones', 'doscientos seis mil', 'cincuenta y tres'][f] || '', 'b ta');
  };

  xpLec('icf-ma-cuentas-1', [
    ['El lugar de cada cifra',
      xpMira('dibujo', 'En un número, cada cifra **vale según el lugar** que ocupa. Miremos el 352.', { dib: lugar, v: { a: 0, f: 0, s: 0 }, alto: 178 }, [
        ['Este número es 352. Tiene tres cifras, cada una en su casilla.', { a: 1 }, '$352$'],
        ['El 2 está a la derecha: son 2 unidades, dos cosas sueltas.', { f: 3 }, '$2 \\cdot 1 = 2$'],
        ['El 5 está en las decenas: son 5 grupos de diez, o sea 50.', { f: 2 }, '$5 \\cdot 10 = 50$'],
        ['El 3 está en las centenas: son 3 grupos de cien, o sea 300.', { f: 1 }, '$3 \\cdot 100 = 300$'],
        ['Juntos son 300 más 50 más 2. Eso es descomponer un número.', { f: 0, s: 1 }, '$352 = 300 + 50 + 2$'],
      ], 'Cada cifra vale según su lugar: unidades, decenas (grupos de diez) y centenas (grupos de cien).'),
      xpHaz('casillas', '¿Cuánto vale cada cifra de $847$?', { filas: [{ tex: '$\\text{el 8}$', r: '800' }, { tex: '$\\text{el 4}$', r: '40' }, { tex: '$\\text{el 7}$', r: '7' }], fichas: ['800', '40', '7', '8', '4', '70'], pista: 'Mira en qué columna está cada cifra: centenas, decenas o unidades.' },
        '$847 = 800 + 40 + 7$.'),
      xpHaz('fichas', 'Escribe «doscientos sesenta y nueve»: una cifra en cada columna.', { slots: fila('centenas', 'decenas', 'unidades'), fichas: ['2', '6', '9', '0', '200', '60'], meta: ['2', '6', '9'], alto: 96, pista: 'En cada columna cabe una sola cifra, no el valor completo.' },
        'Doscientos sesenta y nueve se escribe 269.')],
    ['El cero guarda el puesto',
      xpMira('dibujo', 'Cuando una columna queda **vacía**, se escribe un **0**. Sin él el número cambia.', { dib: cero, v: { a: 0, q: 0, z: 0, f: 0, g: 0 }, alto: 204 }, [
        ['Queremos 4 centenas y 8 unidades, sin ninguna decena.', { a: 1 }],
        ['Si se borra la columna vacía, queda 48: un número muy distinto.', { q: 1 }, '$48$'],
        ['El 0 se escribe para decir: aquí no hay decenas.', { q: 0, z: 1 }, '$408$'],
        ['Así el 4 se queda en las centenas y vale 400.', { f: 1 }, '$408 = 400 + 8$'],
        ['Cuidado: 480 es otro. Ahí el 8 está en las decenas.', { g: 1 }, '$480 \\ne 408$'],
      ], 'El 0 marca una columna vacía y mantiene a las demás cifras en su lugar.'),
      xpHaz('casillas', 'Escribe el número que forman.', { filas: [{ tex: '$\\text{7 centenas y 1 unidad}$', r: '701' }, { tex: '$\\text{7 centenas y 1 decena}$', r: '710' }], fichas: ['701', '710', '71', '7 001', '17'], pista: 'Hay tres columnas. La que no se nombra lleva 0.' },
        '701 tiene cero decenas y 710 tiene cero unidades.')],
    ['Comparar números',
      xpMira('dibujo', 'Para saber cuál es **mayor** se comparan las cifras **de izquierda a derecha**.', { dib: compara, v: { a: 0, f: 0, r: 0, m: 0 }, alto: 188 }, [
        ['¿Cuál es mayor, 2 847 o 2 874? Los dos tienen cuatro cifras.', { a: 1 }],
        ['Se empieza por la izquierda: miles contra miles. Empate en 2.', { f: 1 }],
        ['Centenas: 8 contra 8. Siguen empatados.', { f: 2 }],
        ['Decenas: 4 contra 7. Aquí se decide: gana el 7.', { f: 3 }, '$4 < 7$'],
        ['Entonces 2 874 es mayor. El signo > se lee «es mayor que».', { r: 1 }, '$2\\,874 > 2\\,847$'],
        ['Y si uno tiene más cifras, es mayor: 1 000 le gana a 999.', { m: 1 }, '$1\\,000 > 999$'],
      ], 'Gana el que tiene más cifras; con las mismas, la primera columna distinta, de izquierda a derecha.'),
      xpHaz('fichas', 'Ordena de menor a mayor: $5\\,900$, $599$ y $5\\,090$.', { slots: fila('menor', 'medio', 'mayor'), fichas: ['5 900', '599', '5 090', '509'], meta: ['599', '5 090', '5 900'], alto: 96, pista: 'Primero cuenta las cifras. Entre los de cuatro cifras, compara las centenas.' },
        '$599 < 5\\,090 < 5\\,900$.')],
    ['Redondear',
      xpMira('dibujo', '**Redondear** es cambiar un número por una marca cercana y sencilla, como una centena.', { dib: redondeaEn(368, 300, 400, 400, '350 ≈ 400: en la mitad se sube'), v: { a: 0, b: 0, m: 0, d: 0, r: 0, t: 0 }, alto: 186 }, [
        ['Tenemos 368 y queremos decir más o menos cuántos son.', { a: 1 }, '$368$'],
        ['Está entre 300 y 400: son las dos centenas que lo encierran.', { b: 1 }],
        ['La mitad del camino entre ellas es 350.', { m: 1 }, '$350$'],
        ['368 queda a 68 de 300 y a 32 de 400: está más cerca de 400.', { d: 1 }],
        ['Redondeado a la centena es 400. El signo ≈ se lee «aproximadamente».', { r: 1 }, '$368 \\approx 400$'],
        ['Si cae justo en la mitad, como 350, por acuerdo se sube.', { t: 1 }, '$350 \\approx 400$'],
      ], 'Busca las dos marcas que encierran el número y escoge la más cercana; en la mitad exacta, se sube.'),
      xpHaz('casillas', 'Redondea cada número a la **decena**.', { filas: [{ tex: '$84$', r: '80' }, { tex: '$126$', r: '130' }, { tex: '$355$', r: '360' }], fichas: ['80', '90', '130', '120', '360', '350'], pista: 'Las decenas vecinas terminan en 0. Mira si el número pasó la mitad, que termina en 5.' },
        '$84 \\approx 80$, $126 \\approx 130$ y $355 \\approx 360$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En una colecta hay 4 billetes de mil, 3 monedas de cien y 6 de un peso. Pon el total.', { slots: fila('total'), fichas: ['4 306', '436', '4 360', '4 036'], meta: ['4 306'], alto: 96, pista: 'Mil, cien y uno son columnas distintas. Falta una columna: ¿cuál lleva 0?' },
        '$4\\,000 + 300 + 6 = 4\\,306$ pesos.')],
  ], 'Cada cifra vale por su lugar; el cero guarda el puesto; se compara desde la izquierda y se redondea a la marca más cercana.');

  xpAmplia('icf-ma-cuentas-1', {
    conecta: null,
    desde: [
      ['Desde cero: contar de a diez',
        xpMira('dibujo', 'Para contar muchas cosas se hacen **grupos de diez**. Diez grupos forman uno más grande.', { dib: agrupa, v: { u: 0, b: 0, p: 0, m: 0, r: 0 }, alto: 200 }, [
          ['Contar piedritas de una en una cansa. Cada una es una unidad.', { u: 10 }, '$10 \\text{ unidades}$'],
          ['Diez sueltas se amarran en un grupo: eso es una decena.', { b: 1 }, '$10 \\text{ unidades} = 1 \\text{ decena}$'],
          ['Diez decenas juntas forman una placa: una centena, cien.', { p: 1 }, '$10 \\cdot 10 = 100$'],
          ['Y diez centenas juntas forman un millar: mil.', { m: 1 }, '$10 \\cdot 100 = 1\\,000$'],
          ['Siempre es igual: diez de un tamaño hacen uno del siguiente.', { r: 1 }],
        ], 'Diez unidades son una decena, diez decenas una centena y diez centenas un millar.'),
        xpHaz('casillas', 'Cambia de tamaño con grupos de diez.', { filas: [{ tex: '$\\text{30 unidades, en decenas}$', r: '3' }, { tex: '$\\text{5 centenas, en unidades}$', r: '500' }, { tex: '$\\text{2 millares, en centenas}$', r: '20' }], fichas: ['3', '500', '20', '300', '50', '200'], pista: 'Cada vez que pasas a un tamaño mayor, diez se vuelven uno; al revés, uno se vuelve diez.' },
          '30 unidades son 3 decenas; 5 centenas son 500; 2 millares son 20 centenas.')],
    ],
    despues: [
      ['Más difícil: miles y millones',
        xpMira('dibujo', 'Los lugares siguen creciendo. Para leer un número grande se parte en **grupos de tres**.', { dib: grandes, v: { a: 0, m: 0, g: 0, f: 0 }, alto: 164 }, [
          ['Después del millar vienen las decenas y las centenas de mil.', { a: 1 }],
          ['Y mil millares forman un millón.', { m: 1 }, '$1\\,000 \\cdot 1\\,000 = 1\\,000\\,000$'],
          ['Para leer, se agrupan las cifras de tres en tres desde la derecha.', { g: 1 }, '$4\\,206\\,053$'],
          ['El primer grupo es 4: se dice «cuatro millones».', { f: 1 }],
          ['El segundo es 206: «doscientos seis mil».', { f: 2 }],
          ['El último es 053: «cincuenta y tres». El número se lee todo seguido.', { f: 3 }],
        ], 'Se agrupa de a tres desde la derecha: millones, miles y unidades. El cero sigue guardando su puesto.'),
        xpHaz('casillas', 'Escribe con cifras.', { filas: [{ tex: '$\\text{dos millones ochenta mil}$', r: '2 080 000' }, { tex: '$\\text{novecientos mil quince}$', r: '900 015' }], fichas: ['2 080 000', '2 000 080', '900 015', '900 150', '2 800 000'], pista: 'Cada grupo después del primero tiene tres cifras. Rellena con ceros lo que no se nombra.' },
          '$2\\,080\\,000$ y $900\\,015$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una bodega guarda tornillos: 7 millares, 5 decenas y 2 unidades. ¿Cuántos tornillos son?', { letras: ABCD, paras: [['752'], ['7 520'], ['7 052'], ['70 052']], figura: { alto: 158, alt: 'Cuatro columnas: 7 cajas de mil, ninguna de cien, 5 de diez y 2 sueltos', dib: figColumnas([7, 0, 5, 2], 1) } }, [
        ['No se nombran centenas: esa columna va con 0.', { fig: 1 }, '$7\\,000 + 50 + 2$'],
        ['La A saltó el cero: 752 no tiene millares.', { luz: [0], nota: { 0: 'sin millares' } }],
        ['La B corre las cifras: pone el 5 en las centenas.', { luz: [1], nota: { 1: 'corrido' } }],
        ['La D agrega una columna que nadie pidió.', { luz: [3], nota: { 3: 'un cero de más' } }],
        ['La C acierta: 7 052.', { luz: [2], nota: { 2: 'correcta' }, fig: 2 }, '$7\\,052$'],
      ], 'Ubica cada cantidad en su columna y rellena con 0 las que no se nombran.'),
      xpHaz('hoja', 'Un vivero tiene 9 millares, 3 centenas y 4 unidades de plantas. Toca cuántas son.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['934'], ['9 304'], ['9 340'], ['93 004']], figura: { alto: 132, alt: 'Cuatro columnas: 9 cajas de mil, 3 de cien, ninguna de diez y 4 sueltas', dib: figColumnas([9, 3, 0, 4], 2) }, pista: 'Son cuatro columnas: millares, centenas, decenas y unidades. Una está vacía.' }, '$9\\,000 + 300 + 4 = 9\\,304$.')],
    cierre: 'El lugar manda: cada columna vale diez veces la de su derecha, y el cero guarda las que están vacías.',
  });

  // =================================================================================================== 2 · operar por partes
  const XC = [150, 192, 234];
  // Suma en columnas 357 + 285. s: 1 unidades, 2 decenas, 3 centenas, 4 resultado.
  const suma = (v, K) => {
    const s = R(v.s), col = s >= 1 && s <= 3 ? 3 - s : -1;
    let h = ['C', 'D', 'U'].map((t, i) => K.t(XC[i], 16, t, 's tm')).join('');
    if (col >= 0) h += K.r(XC[col] - 18, 46, 36, 100, 'fa', 6);
    h += K.f(v.a, '357'.split('').map((c, i) => K.t(XC[i], 72, c, 'b')).join('') + '285'.split('').map((c, i) => K.t(XC[i], 100, c, 'b')).join('') + K.t(108, 100, '+', 'b') + K.l(96, 112, 258, 112));
    h += (s >= 1 ? K.t(XC[1], 40, '1', 'tg') : '') + (s >= 2 ? K.t(XC[0], 40, '1', 'tg') : '');
    h += (s >= 1 ? K.t(XC[2], 138, '2', 'b ta') : '') + (s >= 2 ? K.t(XC[1], 138, '4', 'b ta') : '') + (s >= 3 ? K.t(XC[0], 138, '6', 'b ta') : '');
    return h + K.t(64, 40, s >= 1 ? 'llevo' : '', 's tm') + (s >= 4 ? K.t(170, 172, '357 + 285 = 642', 'b to') : '');
  };
  // Resta en columnas 524 − 268, prestando dos veces.
  const resta = (v, K) => {
    const s = R(v.s), col = s === 1 ? 2 : s === 2 || s === 3 ? 1 : s === 4 ? 0 : -1;
    let h = ['C', 'D', 'U'].map((t, i) => K.t(XC[i], 16, t, 's tm')).join('');
    if (col >= 0) h += K.r(XC[col] - 18, 46, 36, 100, s === 2 ? 'ff' : 'fa', 6);
    h += K.f(v.a, '524'.split('').map((c, i) => K.t(XC[i], 72, c, 'b')).join('') + '268'.split('').map((c, i) => K.t(XC[i], 100, c, 'b')).join('') + K.t(108, 100, '−', 'b') + K.l(96, 112, 258, 112));
    if (s >= 1) h += K.l(XC[1] - 8, 72, XC[1] + 8, 58, 'lf') + K.t(XC[2], 40, '14', 'tg') + K.t(XC[1], 40, s >= 3 ? '11' : '1', 'tg') + K.t(XC[2], 138, '6', 'b ta');
    if (s >= 3) h += K.l(XC[0] - 8, 72, XC[0] + 8, 58, 'lf') + K.t(XC[0], 40, '4', 'tg') + K.t(XC[1], 138, '5', 'b ta');
    if (s >= 4) h += K.t(XC[0], 138, '2', 'b ta');
    return h + (s >= 5 ? K.t(170, 174, '256 + 268 = 524', 'b to') : '');
  };
  // El rectángulo filas × columnas partido en decenas y unidades.
  const partes = (f, d, u) => (v, K) => {
    const w = 270, wd = Math.max(160, Math.min(226, w * d / (d + u))), x0 = 46;
    let h = K.f(v.a, K.r(x0, 40, w, 84, 'fc', 3) + K.t(28, 87, f, 'b') + K.t(x0 + w / 2, 146, `${f} filas de ${d + u}`, 's tm'));
    h += K.f(v.c, K.r(x0, 40, wd - 2, 84, 'fa', 3) + K.r(x0 + wd + 2, 40, w - wd - 2, 84, 'fg', 3) + K.t(x0 + wd / 2, 30, d, 'ta') + K.t(x0 + wd + (w - wd) / 2, 30, u, 'tg'));
    h += K.f(v.g, K.t(x0 + wd / 2, 90, f * d, 'B')) + K.f(v.h, K.t(x0 + wd + (w - wd) / 2 + 1, 88, f * u, 'b'));
    return h + K.f(v.t, K.t(170, 174, `${f * d} + ${f * u} = ${f * (d + u)}`, 'b to'));
  };
  // Repartir 23 dulces en 4 bolsas, ronda por ronda.
  const reparte = (v, K) => {
    const r = R(v.r), quedan = 23 - 4 * r;
    let h = K.t(14, 14, 'sin repartir', 's tm', 'start');
    for (let i = 0; i < quedan; i++) h += K.c(20 + i * 13.4, 30, 5, v.s > 0.5 ? 'fF' : 'fg');
    for (let j = 0; j < 4; j++) {
      const x = 20 + j * 78;
      h += K.r(x, 52, 66, 100, 'fc', 12) + K.t(x + 33, 170, `bolsa ${j + 1}`, 's tm');
      for (let i = 0; i < r; i++) h += K.c(x + 22 + (i % 2) * 22, 72 + Math.floor(i / 2) * 26, 8, 'fa');
    }
    return h + K.f(v.t, K.t(170, 194, '23 = 4 · 5 + 3', 'b to'));
  };
  // Alinear dos números por la derecha; m: mal alineados.
  const alinea = (v, K) => {
    const X = i => 150 + i * 40, corre = -40 * (v.m || 0);
    let h = ['C', 'D', 'U'].map((t, i) => K.t(X(i), 18, t, v.f > 0.5 ? 's ta' : 's tm')).join('');
    h += K.f(v.f, [0, 1, 2].map(i => K.r(X(i) - 17, 26, 34, 96, 'fn d', 6)).join(''));
    h += K.f(v.a, '305'.split('').map((c, i) => K.t(X(i), 56, c, 'b')).join(''));
    h += K.f(v.b, K.t(X(1) + corre, 96, '4', 'b tg') + K.t(X(2) + corre, 96, '2', 'b tg') + K.t(98, 96, '+', 'b') + K.l(86, 128, 258, 128));
    h += K.f(v.m, K.t(170, 164, 'mal puestos: se mezclan lugares', 's tf'));
    return h + K.f(v.t, '347'.split('').map((c, i) => K.t(X(i), 154, c, 'b to')).join(''));
  };
  const compra = (v, K) => {
    let h = [0, 1, 2].map(i => K.f(v.a, caja(K, 16 + i * 62, 14, 54, 34, '12', 'fa'))).join('') + K.f(v.a, caja(K, 214, 14, 108, 34, 'balón 25', 'fg'));
    h += K.f(v.b, caja(K, 30, 62, 150, 30, '3 · 12 = 36', 'fc', 'ta'));
    h += K.f(v.c, caja(K, 190, 62, 132, 30, '36 + 25 = 61', 'fc', 'tg'));
    h += K.f(v.d, caja(K, 90, 108, 160, 34, '100 − 61 = 39', 'fo', 'b'));
    return h + K.f(v.e, K.ar(105, 94, 130, 106, 'lm') + K.ar(255, 94, 220, 106, 'lm') + K.t(170, 170, 'un paso alimenta al siguiente', 's tm'));
  };

  xpLec('icf-ma-cuentas-2', [
    ['Sumar llevando',
      xpMira('dibujo', 'Para **sumar** en columnas se empieza por las unidades. Lo que pasa de 9 se **lleva** a la izquierda.', { dib: suma, v: { a: 0, s: 0 }, alto: 182 }, [
        ['Para sumar 357 y 285 se pone un número debajo del otro.', { a: 1 }, '$357 + 285$'],
        ['Unidades: 7 + 5 son 12. Escribo 2 y llevo 1 a las decenas.', { s: 1 }, '$7 + 5 = 12$'],
        ['Decenas: 5 + 8 y la que llevé son 14. Escribo 4 y llevo 1.', { s: 2 }, '$5 + 8 + 1 = 14$'],
        ['Centenas: 3 + 2 y la que llevé son 6.', { s: 3 }, '$3 + 2 + 1 = 6$'],
        ['El resultado es 642. Llevar es cambiar diez de un lugar por uno del siguiente.', { s: 4 }, '$642$'],
      ], 'Se suma de derecha a izquierda; si una columna llega a 10 o más, se lleva uno a la siguiente.'),
      xpHaz('casillas', 'Suma por columnas.', { filas: [{ tex: '$48 + 37$', r: '85' }, { tex: '$264 + 178$', r: '442' }], fichas: ['85', '442', '75', '332', '452', '715'], pista: 'Empieza por las unidades y no olvides sumar la que llevas.' },
        '$48 + 37 = 85$ y $264 + 178 = 442$.'),
      xpHaz('fichas', 'En $596 + 238$, empieza por las unidades: pon la cifra que se escribe y lo que se lleva.', { slots: fila('se escribe', 'se lleva'), fichas: ['4', '1', '14', '8'], meta: ['4', '1'], alto: 96, pista: 'Suma 6 y 8. De ese resultado, la última cifra se escribe y la otra se lleva.' },
        '$6 + 8 = 14$: se escribe 4 y se lleva 1.')],
    ['Restar prestando',
      xpMira('dibujo', 'Para **restar**, si arriba no alcanza, se **presta** uno de la columna de la izquierda: vale diez.', { dib: resta, v: { a: 0, s: 0 }, alto: 184 }, [
        ['Ahora 524 − 268. Se resta columna por columna, desde las unidades.', { a: 1 }, '$524 - 268$'],
        ['A 4 no se le quitan 8. Pido 1 decena: quedan 14 unidades.', { s: 1 }, '$14 - 8 = 6$'],
        ['Arriba queda 1 decena, y no alcanza para quitar 6.', { s: 2 }],
        ['Pido 1 centena, que son 10 decenas. Ahora 11 − 6 = 5.', { s: 3 }, '$11 - 6 = 5$'],
        ['Quedan 4 centenas: 4 − 2 = 2. El resultado es 256.', { s: 4 }, '$256$'],
        ['Se comprueba sumando: 256 + 268 vuelve a dar 524.', { s: 5 }, '$256 + 268 = 524$'],
      ], 'Si arriba no alcanza, presta uno de la izquierda: son diez de esta columna. Comprueba sumando.'),
      xpHaz('casillas', 'Resta y comprueba en tu cabeza sumando.', { filas: [{ tex: '$63 - 28$', r: '35' }, { tex: '$402 - 175$', r: '227' }], fichas: ['35', '227', '45', '373', '237', '335'], pista: 'Cuando prestas, la columna de la izquierda queda con uno menos.' },
        '$63 - 28 = 35$ y $402 - 175 = 227$.')],
    ['Multiplicar por partes',
      xpMira('dibujo', 'Un producto grande se calcula **por partes**: se separan las decenas de las unidades.', { dib: partes(6, 20, 4), v: { a: 0, c: 0, g: 0, h: 0, t: 0 }, alto: 186 }, [
        ['Son 6 filas de 24 cuadritos. ¿Cuántos hay en total?', { a: 1 }, '$6 \\cdot 24$'],
        ['Parto el 24 en 20 y 4: el rectángulo queda en dos pedazos.', { c: 1 }, '$24 = 20 + 4$'],
        ['El pedazo grande: 6 por 20 son 120.', { g: 1 }, '$6 \\cdot 20 = 120$'],
        ['El pedazo pequeño: 6 por 4 son 24.', { h: 1 }, '$6 \\cdot 4 = 24$'],
        ['Juntos, 120 + 24 = 144. Así se multiplica por partes.', { t: 1 }, '$6 \\cdot 24 = 144$'],
      ], 'Parte el número en decenas y unidades, multiplica cada parte y suma.'),
      xpHaz('fichas', 'Calcula $4 \\cdot 38$ por partes.', { slots: fila('4 · 30', '4 · 8', 'total'), fichas: ['120', '32', '152', '12', '1 232', '124'], meta: ['120', '32', '152'], alto: 96, pista: 'Multiplica 4 por 30 y 4 por 8, y después suma los dos resultados.' },
        '$120 + 32 = 152$.'),
      xpHaz('casillas', 'Por 10, por 100 y por decenas.', { filas: [{ tex: '$23 \\cdot 10$', r: '230' }, { tex: '$14 \\cdot 100$', r: '1 400' }, { tex: '$7 \\cdot 30$', r: '210' }], fichas: ['230', '1 400', '210', '2 300', '140', '73'], pista: 'Por 10 se agrega un cero. 7 · 30 es 7 · 3 con un cero.' },
        '$230$, $1\\,400$ y $210$.')],
    ['Dividir es repartir',
      xpMira('dibujo', '**Dividir** es repartir en partes iguales. Lo que no alcanza para otra ronda es el **residuo**.', { dib: reparte, v: { r: 0, s: 0, t: 0 }, alto: 204 }, [
        ['Dividir 23 entre 4 es repartir 23 dulces en 4 bolsas iguales.', {}, '$23 \\div 4$'],
        ['Doy uno a cada bolsa: en esta primera ronda salen 4 dulces.', { r: 1 }, '$4 \\cdot 1 = 4$'],
        ['Sigo hasta la quinta ronda: 20 repartidos, 5 en cada bolsa.', { r: 5 }, '$4 \\cdot 5 = 20$'],
        ['Quedan 3 y no alcanza otra ronda: ese es el residuo.', { s: 1 }, '$23 - 20 = 3$'],
        ['Se escribe 23 = 4 · 5 + 3. El 5 se llama cociente.', { t: 1 }, '$23 = 4 \\cdot 5 + 3$'],
      ], 'El cociente es lo que toca a cada parte; el residuo es lo que sobra y es menor que el divisor.'),
      xpHaz('fichas', 'Reparte 26 colores entre 3 niños, en partes iguales.', { slots: fila('a cada uno', 'sobran'), fichas: ['8', '2', '9', '1', '23'], meta: ['8', '2'], alto: 96, pista: 'Busca en la tabla del 3 el resultado más cercano a 26 sin pasarte.' },
        '$26 = 3 \\cdot 8 + 2$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un puesto recibe 4 cubetas de 36 huevos y 19 llegan rotos. Calcula los huevos que llegaron y los buenos.', { filas: [{ tex: '$4 \\cdot 36$', r: '144' }, { tex: '$144 - 19$', r: '125' }], fichas: ['144', '125', '124', '163', '135'], pista: 'Primero todos los huevos, por partes; después quita los rotos.' },
        'Llegaron 144 huevos y 125 están buenos.')],
  ], 'Se suma llevando, se resta prestando, se multiplica por partes y dividir es repartir mirando lo que sobra.');

  xpAmplia('icf-ma-cuentas-2', {
    conecta: 'icf-ma-cuentas-1',
    desde: [
      ['Desde cero: las columnas',
        xpMira('dibujo', 'Antes de operar, los números se **alinean**: cada lugar debajo del mismo lugar.', { dib: alinea, v: { a: 0, b: 0, f: 0, m: 0, t: 0 }, alto: 178 }, [
          ['Ya sabes que cada cifra vale según su lugar: 305 tiene 3 centenas.', { a: 1 }],
          ['Para sumarle 42, se escribe debajo, alineado por la derecha.', { b: 1 }],
          ['Unidades con unidades, decenas con decenas, centenas con centenas.', { f: 1 }],
          ['Si se corre a la izquierda, se suman decenas con centenas.', { m: 1 }],
          ['Bien puestos, columna por columna, 305 + 42 da 347.', { m: 0, t: 1 }, '$305 + 42 = 347$'],
        ], 'Antes de operar, alinea por la derecha: unidades con unidades y decenas con decenas.'),
        xpHaz('casillas', 'Alinea en tu cabeza y suma.', { filas: [{ tex: '$520 + 7$', r: '527' }, { tex: '$41 + 308$', r: '349' }], fichas: ['527', '349', '590', '718', '357'], pista: 'El número corto va debajo de las últimas cifras del largo.' },
          '$520 + 7 = 527$ y $41 + 308 = 349$.')],
    ],
    despues: [
      ['Más difícil: varias cuentas seguidas',
        xpMira('dibujo', 'Un problema puede pedir **varias operaciones**: se hace una a la vez, en orden.', { dib: compra, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 180 }, [
          ['Se compran 3 bolsas de 12 mil y un balón de 25 mil, con 100 mil.', { a: 1 }],
          ['Primero lo repetido: 3 por 12 son 36.', { b: 1 }, '$3 \\cdot 12 = 36$'],
          ['Luego se junta el balón: 36 + 25 = 61.', { c: 1 }, '$36 + 25 = 61$'],
          ['La devuelta es lo que se entrega menos el costo.', { d: 1 }, '$100 - 61 = 39$'],
          ['Cada paso usa el resultado del paso anterior.', { e: 1 }],
        ], 'Decide qué se repite, qué se junta y qué se quita; haz una operación a la vez.'),
        xpHaz('fichas', '5 cuadernos de 7 mil y un morral de 48 mil, con 100 mil. Pon los cuadernos, el costo y la devuelta.', { slots: fila('cuadernos', 'costo', 'devuelta'), fichas: ['35', '83', '17', '27', '55'], meta: ['35', '83', '17'], alto: 96, pista: 'Multiplica primero; suma el morral; resta el costo de 100.' },
          '$5 \\cdot 7 = 35$, $35 + 48 = 83$ y $100 - 83 = 17$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En una escuela hay 7 salones de 32 niños. Si hoy faltaron 15, ¿cuántos asistieron?', { letras: ABCD, paras: [['209'], ['224'], ['239'], ['54']], figura: { alto: 136, alt: 'Siete salones de 32 niños y quince niños que faltaron', dib: figSalones } }, [
        ['Primero cuántos son en total: 7 salones de 32 niños.', { fig: 1 }, '$7 \\cdot 32 = 224$'],
        ['La B se queda ahí: olvidó a los que faltaron.', { luz: [1], nota: { 1: 'a medias' }, fig: 2 }],
        ['La C suma los ausentes en vez de quitarlos.', { luz: [2], nota: { 2: 'sumó' } }],
        ['La D suma los tres números: no cuenta grupos iguales.', { luz: [3], nota: { 3: '7 + 32 + 15' } }],
        ['224 − 15 = 209. La A es la correcta.', { luz: [0], nota: { 0: 'correcta' }, fig: 3 }, '$224 - 15 = 209$'],
      ], 'Lee qué se repite y qué se quita; las opciones suelen ser pasos a medias.'),
      xpHaz('hoja', 'Un bus hace 6 viajes de 45 puestos y en total quedaron 28 puestos vacíos. Toca cuántas personas viajaron.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['270'], ['298'], ['242'], ['79']], figura: { alto: 132, alt: 'Seis viajes de bus de 45 puestos y 28 puestos vacíos en total', dib: figBuses }, pista: 'Primero todos los puestos de los 6 viajes; después quita los vacíos.' }, '$6 \\cdot 45 = 270$ y $270 - 28 = 242$.')],
    cierre: 'Alinea, opera por columnas o por partes, reparte mirando el residuo y comprueba con la operación contraria.',
  });

  // =================================================================================================== 3 · múltiplos, divisores y primos
  // Saltos de 5 sobre la recta de 0 a 35.
  const saltos5 = (v, K) => {
    const X = n => 20 + n * 300 / 35, y = 110;
    let h = K.l(12, y, 328, y, 'lm');
    for (let n = 0; n <= 35; n++) h += K.l(X(n), y - (n % 5 ? 3 : 6), X(n), y + (n % 5 ? 3 : 6), 'lm') + (n % 5 ? '' : K.t(X(n), y + 24, n, 's'));
    const k = v.k;
    for (let i = 0; i < k - 0.02 && i < 7; i++) h += K.arc((X(i * 5) + X(i * 5 + 5)) / 2, y, (X(5) - X(0)) / 2, 180, 180 - 180 * clip(k - i), 'la gr');
    h += K.c(X(Math.min(35, 5 * k)), y, 6, 'fA');
    h += K.f(v.n, K.t(170, 34, '5 · 4 = 20', 'b ta'));
    return h + K.f(v.m, K.c(X(23), y, 5, 'fF') + K.t(X(23), 62, 'el 23 no', 's tf') + K.l(X(23), 68, X(23), y - 8, 'lf d')) + K.t(170, 164, 'saltos de 5 en 5', 's tm');
  };
  // n puntos en filas de a w. Escribe qué sobra.
  const enFilas = (K, n, w, y0 = 18, paso = 22) => {
    const x0 = 170 - (Math.min(w, n) - 1) * paso / 2, llenas = Math.floor(n / w) * w;
    let h = '';
    for (let i = 0; i < n; i++) h += K.c(x0 + (i % w) * paso, y0 + Math.floor(i / w) * paso, 8, i < llenas ? 'fa' : 'fF');
    return h;
  };
  const doce = (v, K) => {
    const w = Math.max(1, R(v.w)), r = 12 % w;
    return enFilas(K, 12, w) + K.t(170, 142, r ? `de a ${w}: sobran ${r}` : `de a ${w}: filas completas`, r ? 'tf' : 'ta') + K.f(v.t, K.t(170, 168, 'divisores de 12: 1 2 3 4 6 12', 's tg'));
  };
  const primoDib = (v, K) => {
    const n = Math.max(1, R(v.n)), w = Math.max(1, Math.min(n, R(v.w)));
    return enFilas(K, n, w, 22) + K.t(170, 100, `${n} puntos de a ${w}`, 's tm') + K.f(v.t, K.t(170, 126, 'divisores de 7: 1 y 7', 'ta')) +
      K.f(v.p, K.r(100, 140, 140, 30, 'fg', 8) + K.t(170, 160, 'primo', 'b')) + K.f(v.u, K.t(170, 160, 'el 1: un solo divisor', 'tf'));
  };
  // Múltiplos de 4 y de 6; divisores de 12 y de 18.
  const comunes = (v, K) => {
    const fil = (y, rot, ns, cual, tono) => K.t(58, y + 5, rot, 's tm', 'end') + ns.map((n, i) => K.r(66 + i * 44, y - 13, 38, 26, n === cual ? tono : 'fc', 8) + K.t(85 + i * 44, y + 5, n, 's')).join('');
    let h = K.f(v.a, fil(24, 'de 4', [4, 8, 12, 16, 20, 24], v.m > 0.5 ? 12 : 0, 'fg')) + K.f(v.b, fil(56, 'de 6', [6, 12, 18, 24, 30, 36], v.m > 0.5 ? 12 : 0, 'fg'));
    h += K.f(v.m, K.t(170, 90, 'mcm: 12', 'tg'));
    h += K.f(v.d, fil(120, 'de 12', [1, 2, 3, 4, 6, 12], v.g > 0.5 ? 6 : 0, 'fa') + fil(152, 'de 18', [1, 2, 3, 6, 9, 18], v.g > 0.5 ? 6 : 0, 'fa'));
    return h + K.f(v.g, K.t(170, 186, 'mcd: 6', 'ta'));
  };
  // 20 o 22 repartidos en 5 grupos.
  const exacta = (v, K) => {
    const n = R(v.n), c = Math.floor(n / 5), r = n - 5 * c;
    let h = '';
    for (let j = 0; j < 5; j++) {
      const x = 14 + j * 64;
      h += K.r(x, 14, 56, 76, 'fc', 10);
      for (let i = 0; i < c; i++) h += K.c(x + 17 + (i % 2) * 22, 32 + Math.floor(i / 2) * 22, 7, 'fa');
    }
    h += K.t(14, 116, r ? 'sobran' : 'no sobra nada', r ? 's tf' : 's to', 'start');
    for (let i = 0; i < r; i++) h += K.c(86 + i * 22, 112, 7, 'fF');
    return h + K.f(v.e, K.t(170, 146, 'división exacta', 'b to')) + K.f(v.r, K.t(170, 170, 'residuo: lo que sobra', 's tg'));
  };
  const relacion = (v, K) => {
    let h = K.f(v.a, K.r(100, 12, 140, 42, 'fa', 10) + K.t(170, 40, '28 = 4 · 7', 'b'));
    h += K.f(v.m, caja(K, 20, 68, 300, 30, '28 es múltiplo de 4 y de 7', 'fc', 'ta'));
    h += K.f(v.d, caja(K, 20, 104, 300, 30, '4 y 7 son divisores de 28', 'fc', 'tg'));
    h += K.f(v.i, K.t(170, 160, 'múltiplos de 7: 7, 14, 21, 28, 35…', 's ta'));
    return h + K.f(v.f, K.t(170, 186, 'divisores de 28: 1, 2, 4, 7, 14, 28', 's tg'));
  };

  xpLec('icf-ma-cuentas-3', [
    ['Múltiplos: las tablas sin fin',
      xpMira('dibujo', 'Los **múltiplos** de un número son los lugares donde caes saltando de ese tamaño.', { dib: saltos5, v: { k: 0, n: 0, m: 0 }, alto: 178 }, [
        ['Salta de 5 en 5 desde el 0 sobre la recta.', { k: 1 }, '$5$'],
        ['Caes en 5, 10, 15 y 20: son múltiplos de 5.', { k: 4 }, '$5, 10, 15, 20$'],
        ['Son los resultados de la tabla del 5.', { n: 1 }, '$5 \\cdot 4 = 20$'],
        ['Y no se acaban: siguen 25, 30, 35 sin fin.', { k: 7 }],
        ['El 23 no es múltiplo de 5: ningún salto cae ahí.', { m: 1 }],
      ], 'Los múltiplos de un número son los resultados de su tabla; hay infinitos.'),
      xpHaz('casillas', 'Halla cada múltiplo con la tabla.', { filas: [{ tex: '$\\text{2.º múltiplo de 7}$', r: '14' }, { tex: '$\\text{5.º múltiplo de 9}$', r: '45' }, { tex: '$\\text{3.º múltiplo de 12}$', r: '36' }], fichas: ['14', '45', '36', '21', '54', '15'], pista: 'El 5.º múltiplo de un número es ese número por 5.' },
        '$7 \\cdot 2 = 14$, $9 \\cdot 5 = 45$ y $12 \\cdot 3 = 36$.')],
    ['Divisores: partir sin resto',
      xpMira('dibujo', 'Un **divisor** de un número es un tamaño de fila que lo acomoda **sin que sobre nada**.', { dib: doce, v: { w: 12, t: 0 }, alto: 180 }, [
        ['Con 12 puntos, una sola fila de 12 no deja nada suelto.', {}],
        ['De a 6 quedan dos filas completas.', { w: 6 }, '$12 = 6 \\cdot 2$'],
        ['De a 4 son tres filas completas.', { w: 4 }, '$12 = 4 \\cdot 3$'],
        ['De a 5 sobran 2: el 5 no es divisor de 12.', { w: 5 }, '$12 = 5 \\cdot 2 + 2$'],
        ['Los que sirven son 1, 2, 3, 4, 6 y 12.', { w: 3, t: 1 }, '$12 = 3 \\cdot 4$'],
      ], 'a es divisor de n si n dividido entre a no deja resto.'),
      xpHaz('fichas', 'Pon en la caja las **dos** fichas que son divisores de 15.', { slots: [{ x: 170, y: 40, w: 210, h: 56, n: 2, et: 'divisores de 15' }], fichas: ['5', '4', '3', '6', '10'], meta: [['3', '5']], alto: 96, pista: 'Un divisor de 15 aparece en una multiplicación que da 15.' },
        '$15 = 3 \\cdot 5$.')],
    ['Números primos',
      xpMira('dibujo', 'Un número **primo** solo se acomoda en una fila: tiene exactamente **dos divisores**.', { dib: primoDib, v: { n: 7, w: 1, t: 0, p: 0, u: 0 }, alto: 178 }, [
        ['Con 7 puntos solo salen una fila de 7 o 7 filas de 1.', { w: 7 }],
        ['Sus únicos divisores son el 1 y el 7.', { t: 1 }, '$7 = 1 \\cdot 7$'],
        ['Un número así se llama primo: tiene exactamente dos divisores.', { p: 1 }],
        ['El 8 se parte en 2 filas de 4: tiene más divisores. Es compuesto.', { n: 8, w: 4, t: 0, p: 0 }, '$8 = 2 \\cdot 4$'],
        ['El 1 tiene un solo divisor: no es primo ni compuesto.', { n: 1, w: 1, u: 1 }],
      ], 'Primo: exactamente dos divisores, 1 y él mismo. Compuesto: más de dos. El 1 no es ninguno.'),
      xpHaz('fichas', 'Separa los primos de los compuestos.', { slots: [{ x: 87, y: 44, w: 160, h: 56, n: 3, et: 'primos' }, { x: 253, y: 44, w: 160, h: 56, n: 3, et: 'compuestos' }], fichas: ['11', '15', '13', '21', '2', '27'], meta: [['11', '13', '2'], ['15', '21', '27']], alto: 100, pista: 'Si aparece en alguna tabla además de la del 1 y la suya, es compuesto.' },
        '2, 11 y 13 son primos; 15, 21 y 27 se parten.')],
    ['Lo que comparten dos números',
      xpMira('dibujo', 'Dos números pueden compartir múltiplos y divisores. Se buscan en sus **listas**.', { dib: comunes, v: { a: 0, b: 0, m: 0, d: 0, g: 0 }, alto: 196 }, [
        ['Escribo los múltiplos de 4: 4, 8, 12, 16, 20, 24.', { a: 1 }],
        ['Y los de 6: 6, 12, 18, 24, 30, 36.', { b: 1 }],
        ['El primero que comparten es 12: es el mínimo común múltiplo, mcm.', { m: 1 }, '$\\text{mcm}(4, 6) = 12$'],
        ['Ahora los divisores de 12 y los de 18.', { d: 1 }],
        ['El más grande que comparten es 6: máximo común divisor, mcd.', { g: 1 }, '$\\text{mcd}(12, 18) = 6$'],
      ], 'mcm: el primer múltiplo que comparten. mcd: el divisor más grande que comparten.'),
      xpHaz('casillas', 'Haz las dos listas en tu cabeza.', { filas: [{ tex: '$\\text{mcm}(3, 5)$', r: '15' }, { tex: '$\\text{mcd}(16, 24)$', r: '8' }], fichas: ['15', '8', '30', '4', '48'], pista: 'Para el mcm recorre múltiplos; para el mcd, divisores, empezando por el más grande.' },
        '$\\text{mcm}(3, 5) = 15$ y $\\text{mcd}(16, 24) = 8$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Con 24 rosas y 40 claveles se arman los más ramos iguales posibles, sin que sobre. Completa.', { filas: [{ tex: '$\\text{ramos}$', r: '8' }, { tex: '$\\text{rosas en cada uno}$', r: '3' }, { tex: '$\\text{claveles en cada uno}$', r: '5' }], fichas: ['8', '3', '5', '4', '6', '10'], pista: 'La cantidad de ramos debe dividir a 24 y a 40: busca la mayor.' },
        'mcd(24, 40) = 8 ramos, con 3 rosas y 5 claveles.')],
  ], 'Los múltiplos salen de las tablas, los divisores parten exacto, los primos solo se parten en una fila.');

  xpAmplia('icf-ma-cuentas-3', {
    conecta: 'icf-ma-cuentas-2',
    desde: [
      ['Desde cero: exacta o con resto',
        xpMira('dibujo', 'En la lección anterior repartiste. A veces **no sobra nada** y a veces sí.', { dib: exacta, v: { n: 0, e: 0, r: 0 }, alto: 180 }, [
          ['Reparte 20 entre 5 grupos: a cada uno le tocan 4.', { n: 20 }, '$20 \\div 5 = 4$'],
          ['No sobra nada: la división es exacta.', { e: 1 }, '$20 = 5 \\cdot 4 + 0$'],
          ['Con 22 sobran 2: ahora la división no es exacta.', { n: 22, e: 0 }, '$22 = 5 \\cdot 4 + 2$'],
          ['Lo que sobra es el residuo. Si es 0, el reparto es justo.', { r: 1 }],
        ], 'Una división es exacta cuando el residuo es 0.'),
        xpHaz('casillas', '¿Cuánto sobra en cada reparto?', { filas: [{ tex: '$\\text{resto de } 31 \\div 4$', r: '3' }, { tex: '$\\text{resto de } 45 \\div 9$', r: '0' }], fichas: ['3', '0', '1', '7', '5'], pista: 'Busca el múltiplo más cercano sin pasarte y resta.' },
          '$31 = 4 \\cdot 7 + 3$ y $45 = 9 \\cdot 5 + 0$.')],
    ],
    despues: [
      ['Más difícil: ¿múltiplo o divisor?',
        xpMira('dibujo', '**Múltiplo** y **divisor** son las dos caras de la misma multiplicación.', { dib: relacion, v: { a: 0, m: 0, d: 0, i: 0, f: 0 }, alto: 196 }, [
          ['Mira la cuenta 28 = 4 · 7. De ahí salen dos frases.', { a: 1 }],
          ['28 es múltiplo de 4 y de 7: está en sus tablas.', { m: 1 }],
          ['4 y 7 son divisores de 28: lo parten exacto.', { d: 1 }],
          ['Los múltiplos de un número son iguales o mayores y nunca se acaban.', { i: 1 }],
          ['Los divisores son pocos y nunca pasan del número.', { f: 1 }],
        ], 'Si a = b · c, entonces a es múltiplo de b y de c, y b y c son divisores de a.'),
        xpHaz('fichas', 'Con $45 = 5 \\cdot 9$, completa las dos frases.', { slots: [{ x: 90, y: 40, w: 112, et: '45 es … de 5' }, { x: 250, y: 40, w: 112, et: '9 es … de 45' }], fichas: ['múltiplo', 'divisor', 'resto'], meta: ['múltiplo', 'divisor'], alto: 96, pista: 'El grande es el que está en la tabla; el pequeño es el que lo parte.' },
          '45 es múltiplo de 5 y 9 es divisor de 45.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un bus pasa cada 8 minutos y otro cada 12. Si pasan juntos a las 6:00, ¿cuándo coinciden de nuevo?', { letras: ABCD, paras: [['6:20'], ['6:24'], ['6:04'], ['7:36']], figura: { alto: 146, alt: 'Dos buses salen juntos a las 6:00; uno pasa cada 8 minutos y el otro cada 12', dib: figBuses812 } }, [
        ['Se busca el primer múltiplo que comparten 8 y 12.', { fig: 1 }, '$8, 16, 24$'],
        ['La A suma 8 y 12: sumar no encuentra coincidencias.', { luz: [0], nota: { 0: '8 + 12' } }],
        ['La C usa el divisor común, 4: ahí no pasa ningún bus.', { luz: [2], nota: { 2: 'es el mcd' } }],
        ['La D usa 8 · 12 = 96 minutos: coinciden, pero ya lo habían hecho.', { luz: [3], nota: { 3: 'no es la primera' } }],
        ['El primero común es 24: la B.', { luz: [1], nota: { 1: 'correcta' }, fig: 2 }, '$\\text{mcm}(8, 12) = 24$'],
      ], '«Cuándo vuelven a coincidir» pide un múltiplo común; «los grupos más grandes», un divisor común.'),
      xpHaz('hoja', 'Con 36 lápices y 54 borradores se arman estuches iguales sin que sobre. Toca el mayor número de estuches.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['6'], ['18'], ['108'], ['90']], figura: { alto: 132, alt: 'Treinta y seis lápices y cincuenta y cuatro borradores', dib: figEstuches }, pista: 'El número de estuches debe partir exacto a 36 y a 54. Busca el más grande.' }, 'mcd(36, 54) = 18 estuches.')],
    cierre: 'Múltiplos para coincidir, divisores para repartir sin sobras y primos como ladrillos de todos los números.',
  });
}
