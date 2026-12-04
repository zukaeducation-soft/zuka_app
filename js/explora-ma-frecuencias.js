// Preicfes · Matemáticas · mundo icf-ma-frecuencias: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Cada lección abre con su ambiente (la jornada electoral, la pista de atletismo, la sala de redacción), dice de dónde viene y,
// antes del cierre, a dónde lleva. Casi todo «Tu turno» se resuelve arrastrando sobre el dibujo.
{
  const R = Math.round;
  const clip = x => Math.max(0, Math.min(1, x));
  const COL = ['fa', 'fg', 'ff'];
  // Asa vertical (punta de una columna) y horizontal (marca sobre una barra o un riel), sobre la figura misma.
  const asaV = (k, x, base, u, max, paso = 1) => ({ k, min: 0, max, paso, cara: 'v', en: v => [x, base - v[k] * u], de: (px, y) => (base - y) / u });
  const asaH = (k, x0, w, y, min, max, paso) => ({ k, min, max, paso, cara: 'h', en: v => [x0 + (v[k] - min) / (max - min) * w, y], de: x => min + (x - x0) / w * (max - min) });
  const rayas = (K, x0, x1, base, u, max, cada) => {
    let h = '';
    for (let n = 0; n <= max; n += cada) h += K.l(x0, base - n * u, x1, base - n * u, n ? 'ls' : 'lm') + K.t(x0 - 6, base - n * u + 4, n, 's tm', 'end');
    return h;
  };
  const columnas = (K, vals, xs, base, u, nombres, w = 46) => vals.map((n, i) => K.r(xs[i] - w / 2, base - n * u, w, n * u, COL[i % 3], 2) + K.t(xs[i], base + 16, nombres[i], 's')).join('');
  // Barra del 100 % de x0 a x0 + w con su relleno hasta pc y rayas de 10 en 10.
  const cien = (K, x0, y, w, h, pc, cls = 'fa') => {
    let s = K.r(x0, y, w, h, 'fc', 4) + K.r(x0, y, w * clip(pc / 100), h, cls, 4);
    for (let n = 0; n <= 100; n += 10) s += K.l(x0 + w * n / 100, y + h, x0 + w * n / 100, y + h + (n % 50 ? 3 : 6), 'lm');
    return s + K.t(x0, y + h + 18, '0 %', 's tm', 'start') + K.t(x0 + w / 2, y + h + 18, '50 %', 's tm') + K.t(x0 + w, y + h + 18, '100 %', 's tm', 'end');
  };
  const gente = (K, n, marcados, x0, y0, por, d, cls = 'fA') => {
    let s = '';
    for (let i = 0; i < n; i++) s += K.c(x0 + (i % por) * d, y0 + Math.floor(i / por) * d, d * 0.34, i < marcados ? cls : 'fc');
    return s;
  };
  // Pasos con manijas de las explicaciones viejas que se arrastraban en una regla: ahora se arrastran sobre la barra.
  const sobreBarra = y => viejo => ({ ...viejo, alto: 150, manijas: viejo.manijas.map(m => ({ ...m, cara: 'h', en: v => [20 + 3 * v[m.k], y], de: x => (x - 20) / 3 })) });
  const haz = (texto, o, idea) => xpHaz('dibujo', texto, o, idea);
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  // Barras del 100 % con su marca (una por fila), columnas con la punta en la mano y un selector de casilla.
  const pctM = (texto, filas, metas, paso, pista, idea) => haz(texto, {
    dib: (v, K) => filas.map(([rot, k, cls], i) => K.t(20, 30 + 80 * i, rot, 's', 'start') + cien(K, 20, 38 + 80 * i, 300, 22, v[k], cls)).join(''),
    v: Object.fromEntries(filas.map(f => [f[1], 0])), metas, alto: 96 + 80 * (filas.length - 1), manijas: filas.map(([, k], i) => asaH(k, 20, 300, 49 + 80 * i, 0, 100, paso)),
    dice: v => filas.map(([rot, k]) => `${rot.split(':')[0]}: ${v[k]} %`).join(' · '), pista }, idea);
  const XS3 = { 1: [170], 2: [130, 230], 3: [110, 185, 260], 4: [95, 160, 225, 290] };
  const colM = (texto, nombres, cols, metas, max, u, paso, cada, pista, idea, arriba = () => '') => {
    const xs = XS3[cols.length], val = v => cols.map(c => (typeof c === 'string' ? v[c] : c));
    return haz(texto, {
      dib: (v, K) => arriba(v, K) + rayas(K, 60, 310, 176, u, max, cada) + columnas(K, val(v), xs, 176, u, nombres),
      v: Object.fromEntries(cols.filter(c => typeof c === 'string').map(c => [c, 0])), metas, alto: 200,
      manijas: cols.map((c, i) => (typeof c === 'string' ? asaV(c, xs[i], 176, u, max, paso) : null)).filter(Boolean),
      dice: v => `Columnas: ${val(v).join(', ')}.`, pista }, idea);
  };
  const elige = (texto, fondo, xs, y, meta, ini, rot, pista, idea, alto = 190) => haz(texto, {
    dib: (v, K) => fondo(v, K) + K.p([[xs[R(v.i)], y - 22], [xs[R(v.i)] - 6, y - 32], [xs[R(v.i)] + 6, y - 32]], 'fk'),
    v: { i: ini }, metas: { i: meta }, alto,
    manijas: [{ k: 'i', min: 0, max: xs.length - 1, paso: 1, cara: 'h', en: v => [xs[R(v.i)], y], de: x => { let b = 0; xs.forEach((q, j) => { if (Math.abs(q - x) < Math.abs(xs[b] - x)) b = j; }); return b; } }],
    dice: v => `La marca está en ${rot[R(v.i)]}.`, pista }, idea);
  const iconos = (K, xs, y) => {
    const [a, b, c, d] = xs;
    return K.r(a - 18, y - 10, 10, 20, 'fa', 1) + K.r(a - 5, y - 24, 10, 34, 'fg', 1) + K.r(a + 8, y - 4, 10, 14, 'ff', 1) +
      K.sec(b, y - 6, 18, 90, 210, 'fa') + K.sec(b, y - 6, 18, -30, 90, 'fg') + K.sec(b, y - 6, 18, 210, 330, 'ff') +
      K.pl([[c - 20, y + 6], [c - 8, y - 12], [c + 4, y - 4], [c + 18, y - 22]], 'la gr') +
      K.r(d - 20, y - 4, 10, 14, 'fa', 0) + K.r(d - 10, y - 20, 10, 30, 'fa', 0) + K.r(d, y - 12, 10, 22, 'fa', 0) + K.r(d + 10, y, 10, 10, 'fa', 0);
  };

  // ═════════════ 1 · Variables y frecuencias: la jornada electoral ═════════════
  const PAP = ['A', 'B', 'A', 'C', 'B', 'A', 'C', 'A', 'A', 'C'];
  const jornada = (v, K) => {
    let s = K.r(18, 20, 120, 70, 'fc', 8) + K.r(58, 16, 40, 5, 'fk', 2) + K.t(78, 106, 'la urna', 's tm');
    const n = R(v.k * 12);
    for (let i = 0; i < 12; i++) {
      const sale = i < n, x = sale ? 176 + (i % 6) * 22 : 30 + (i % 6) * 17, y = sale ? 30 + Math.floor(i / 6) * 16 : 34 + Math.floor(i / 6) * 22;
      s += K.r(x - 7, y - 5, 14, 10, COL[[0, 1, 0, 2, 0, 1, 0, 0, 2, 1, 0, 2][i]], 2);
    }
    s += K.f(v.t, K.t(176, 84, 'A 6 · B 3 · C 3', 's', 'start') + K.t(176, 100, 'frecuencia absoluta', 's tm', 'start'));
    s += K.f(v.b, cien(K, 20, 126, 300, 22, 0) + K.r(20, 126, 150, 22, 'fa', 4) + K.r(170, 126, 75, 22, 'fg', 0) + K.r(245, 126, 75, 22, 'ff', 4) + K.t(95, 141, '50 %', 's') + K.t(207, 141, '25 %', 's') + K.t(282, 141, '25 %', 's'));
    return s + K.f(v.c, K.t(170, 186, 'frecuencia relativa = parte ÷ total', 's ta'));
  };
  xpCambia('icf-ma-frecuencias-1', {
    '^': [
      mira('Día de elecciones en el colegio. La urna guarda las papeletas; contarlas y repartirlas es todo el tema de hoy.', jornada, { k: 0, t: 0, b: 0, c: 0 }, 196, [
        ['La urna de vidrio tiene 12 papeletas de tres colores: una por candidato.', {}],
        ['El jurado las saca una por una y las pone en filas.', { k: 1 }],
        ['Contar cuántas tiene cada uno da su frecuencia absoluta: 6, 3 y 3.', { k: 1, t: 1 }],
        ['La barra del 100 % es toda la urna: 6 de 12 ocupan la mitad.', { k: 1, t: 1, b: 1 }],
        ['Esa parte es la frecuencia relativa: la cantidad dividida entre el total.', { k: 1, t: 1, b: 1, c: 1 }],
      ], 'Contar da la frecuencia absoluta; dividir entre el total, la relativa.'),
      Object.assign(haz('En Porcentajes y cambios viste que una parte se mide contra su total. De 60 votantes, 15 votaron en blanco: corre la marca a ese porcentaje.', {
        dib: (v, K) => K.t(170, 20, '60 votantes · en blanco, marcados', 's tm') + gente(K, 60, 15, 26, 38, 20, 15) + cien(K, 20, 100, 300, 24, v.p),
        v: { p: 0 }, metas: { p: 25 }, alto: 170, manijas: [asaH('p', 20, 300, 112, 0, 100, 5)],
        lee: v => `$${v.p}\\,\\%$`, dice: v => `La marca está en ${v.p} %.`, pista: 'Mira qué parte de los 60 son los marcados: ¿cuántas veces cabe 15 en 60?' },
      '15 de 60 es la cuarta parte: el 25 %. Así se mide cualquier frecuencia relativa.'), { conecta: 'icf-ma-proporcion-2' }),
    ],
    'Respuestas anotadas: pizza': null,
    'Reparte cada variable': colM('Se preguntó a 12 estudiantes cuántos hermanos tienen: 1, 0, 2, 1, 1, 0, 2, 1, 0, 1, 1, 2. La variable toma los valores 0, 1 y 2. Sube cada columna.',
      ['0', '1', '2'], ['a', 'b', 'c'], { a: 3, b: 6, c: 3 }, 8, 16, 1, 2, 'Recorre la lista y cuenta cuántas veces sale cada valor de la variable.', 'Una variable cuantitativa toma valores; cada valor tiene su frecuencia: 3, 6 y 3.'),
    'El clima de 7 días': haz('La urna de un salón trae 10 papeletas: A, B, A, C, B, A, C, A, A, C. Sube cada columna hasta su frecuencia absoluta.', {
      dib: (v, K) => PAP.map((t, i) => K.r(28 + i * 29, 16, 24, 18, COL['ABC'.indexOf(t)], 3) + K.t(40 + i * 29, 30, t, 's')).join('') + rayas(K, 60, 310, 170, 14, 7, 1) + columnas(K, [v.a, v.b, v.c], [110, 185, 260], 170, 14, ['A', 'B', 'C']),
      v: { a: 0, b: 0, c: 0 }, metas: { a: 5, b: 2, c: 3 }, alto: 196, manijas: [asaV('a', 110, 170, 14, 7), asaV('b', 185, 170, 14, 7), asaV('c', 260, 170, 14, 7)],
      dice: v => `Columnas: ${v.a}, ${v.b} y ${v.c}.`, pista: 'Cuenta una letra cada vez. Las tres columnas deben sumar las 10 papeletas.' },
    'A tiene 5, B tiene 2 y C tiene 3: suman 10, el total de papeletas.'),
    'Escribe cada parte como **porcentaje**': haz('De 40 estudiantes, 14 llegan caminando (los marcados). Corre la marca a esa frecuencia relativa, en porcentaje.', {
      dib: (v, K) => gente(K, 40, 14, 40, 26, 10, 26) + cien(K, 20, 132, 300, 24, v.p, 'fg'),
      v: { p: 0 }, metas: { p: 35 }, alto: 196, manijas: [asaH('p', 20, 300, 144, 0, 100, 5)],
      lee: v => `$${v.p}\\,\\%$`, dice: v => `La marca está en ${v.p} %.`, pista: 'Cada estudiante es una parte de cuarenta: ¿cuánto vale uno solo en porcentaje?' },
    'Cada estudiante vale 2.5 %: 14 de 40 son el 35 %.'),
    'De 20 sillas de un bus': pctM('De 20 sillas de un bus, 17 van ocupadas. Corre la marca a esa frecuencia relativa, en porcentaje.', [['ocupadas: 17 de 20', 'p', 'fg']], { p: 85 }, 5,
      'Cada silla es una parte de veinte: piensa cuánto vale una sola en porcentaje.', '17 de 20 son 85 de cada 100: el 85 %.'),
    'De 20 personas, 3 toman té': sobreBarra(81),
    'Halla el **total** en cada caso': haz('Se sabe que 6 personas son el 30 % de una encuesta. Arrastra el tamaño de la encuesta hasta que esas 6 sean el 30 %.', {
      dib: (v, K) => { const n = R(v.n); return K.t(170, 18, `encuesta de ${n} personas`, 's tm') + gente(K, n, 6, 30, 36, 14, 20) + cien(K, 20, 150, 300, 18, 600 / n, 'fA') + K.l(110, 144, 110, 174, 'lg gr') + K.t(110, 140, '30 %', 's tg'); },
      v: { n: 40 }, metas: { n: 20 }, alto: 236, manijas: [asaH('n', 20, 300, 214, 5, 40, 1)],
      dice: v => `Con ${v.n} personas, las 6 son el ${R(600 / v.n * 10) / 10} %.`, pista: 'Si 30 % son 6, piensa cuántas personas son el 10 % y completa hasta el 100 %.' },
    'Si el 30 % son 6, el 10 % son 2 y el 100 % son 20.'),
    'Faltas a clase': colM('Faltas a clase en un curso: 0 faltas, 5 personas; 1 falta, 3; 2 faltas, 4. Sube la escalera de frecuencias acumuladas.',
      ['hasta 0', 'hasta 1', 'hasta 2'], ['a', 'b', 'c'], { a: 5, b: 8, c: 12 }, 14, 9, 1, 2, 'Cada escalón es el de antes más su propia fila; el último da el total del curso.', 'Acumulados 5, 8 y 12: el último es el total de personas.'),
    'Son 40 boletas': colM('Son 40 boletas: 12 rojas, el 45 % azules y el resto verdes. Sube las columnas de azules y verdes.',
      ['rojas', 'azules', 'verdes'], [12, 'b', 'c'], { b: 18, c: 10 }, 20, 6.5, 1, 5, 'Saca el porcentaje de las 40 boletas para las azules; las verdes son lo que falta para llegar a 40.', 'El 45 % de 40 son 18 azules; quedan 40 − 12 − 18 = 10 verdes.'),
    'De 20 frutas': pctM('De 20 frutas, 7 son peras, 8 son mangos y el resto, limas. Corre la marca a la frecuencia relativa de las limas.', [['limas: lo que falta de 20', 'p', 'ff']], { p: 25 }, 5,
      'Halla primero cuántas limas hay y después qué parte de las 20 frutas son.', 'Limas: 20 − 7 − 8 = 5, que son 5 de 20 = 25 %.'),
    'En 40 casas hay': haz('En 40 casas hay: ninguna bicicleta en 18, una en 14 y dos en 8. Sube la escalera de frecuencias acumuladas.', {
      dib: (v, K) => rayas(K, 60, 310, 176, 3.4, 40, 10) + columnas(K, [v.a, v.b, v.c], [110, 185, 260], 176, 3.4, ['hasta 0', 'hasta 1', 'hasta 2']),
      v: { a: 0, b: 0, c: 0 }, metas: { a: 18, b: 32, c: 40 }, alto: 200, manijas: [asaV('a', 110, 176, 3.4, 40, 2), asaV('b', 185, 176, 3.4, 40, 2), asaV('c', 260, 176, 3.4, 40, 2)],
      dice: v => `Escalones: ${v.a}, ${v.b} y ${v.c}.`, pista: 'Cada escalón guarda todo lo anterior y le suma su propia fila. El último es el total de casas.' },
    'Se acumula 18, luego 18 + 14 = 32 y al final 32 + 8 = 40, el total.'),
    '$': Object.assign(haz('Esto sirve en Promedio, mediana y moda: la mediana está donde la acumulada pasa la mitad. En las 40 casas, lleva la marca a ese valor.', {
      dib: (v, K) => rayas(K, 60, 310, 166, 3.2, 40, 10) + columnas(K, [18, 32, 40], [110, 185, 260], 166, 3.2, ['0', '1', '2']) + K.l(60, 166 - 20 * 3.2, 310, 166 - 20 * 3.2, 'lg d') + K.t(312, 166 - 20 * 3.2 - 4, 'mitad: 20', 's tg', 'end') + K.p([[110 + v.m * 75, 192], [104 + v.m * 75, 202], [116 + v.m * 75, 202]], 'fk'),
      v: { m: 2 }, metas: { m: 1 }, alto: 226, manijas: [{ k: 'm', min: 0, max: 2, paso: 1, cara: 'h', en: v => [110 + v.m * 75, 208], de: x => (x - 110) / 75 }],
      dice: v => `La marca está en ${v.m} bicicletas.`, pista: 'Busca la primera columna de la escalera que alcanza o pasa la línea de la mitad.' },
    'Hasta 0 van 18, menos de la mitad; hasta 1 van 32: la mediana es 1 bicicleta.'), { prepara: 'icf-ma-datos-2' }),
  });

  // ═════════════ 2 · Histogramas y líneas: la pista de atletismo ═════════════
  const pista = (v, K) => {
    let s = '';
    for (let c = 0; c < 4; c++) s += K.l(14, 26 + c * 14, 326, 26 + c * 14, 'ls');
    [0.9, 0.62, 0.78].forEach((q, i) => { const x = 20 + 290 * clip(v.k) * q; s += K.c(x, 33 + i * 14, 5, COL[i]); });
    s += K.f(v.t, K.t(170, 98, 'nueve tiempos, en segundos', 's tm'));
    const h = [2, 4, 3];
    s += K.f(v.h, K.l(60, 176, 300, 176, 'lm') + h.map((n, i) => K.r(60 + i * 80, 176 - n * 14, 80, n * 14, 'fa', 0) + K.t(60 + i * 80, 192, 40 + i * 10, 's tm')).join('') + K.t(300, 192, 70, 's tm'));
    return s + K.f(v.l, K.t(170, 214, 'barras pegadas: cada una, un tramo', 's ta'));
  };
  xpCambia('icf-ma-frecuencias-2', {
    '^': [
      mira('En la pista se miden tiempos y casi ninguno se repite. Por eso se agrupan en tramos.', pista, { k: 0, t: 0, h: 0, l: 0 }, 222, [
        ['Tres corredores salen en la pista; el cronómetro marca a cada uno.', {}],
        ['Llegan en tiempos distintos: casi ninguno se repite.', { k: 1 }],
        ['Con nueve tiempos así, contar repetidos no sirve.', { k: 1, t: 1 }],
        ['Se agrupan en tramos de 10 segundos y se cuenta cuántos caen en cada uno.', { k: 1, t: 1, h: 1 }],
        ['Esa gráfica de barras pegadas es el histograma.', { k: 1, t: 1, h: 1, l: 1 }],
      ], 'Muchas medidas distintas se agrupan en tramos; el histograma cuenta por tramo.'),
      Object.assign(haz('En Variables y frecuencias apilaste respuestas. Con medidas se apila por tramos: datos 4, 12, 15, 18, 19, 23 y 27. Sube la barra de cada tramo.', {
        dib: (v, K) => { const X = d => 50 + d * 8; let s = K.l(50, 60, 290, 60, 'lm'); [0, 10, 20, 30].forEach(d => { s += K.l(X(d), 54, X(d), 66, 'lm') + K.t(X(d), 80, d, 's tm'); }); [4, 12, 15, 18, 19, 23, 27].forEach(d => { s += K.c(X(d), 50, 3.6, 'fA'); }); return s + rayas(K, 50, 290, 200, 22, 5, 1) + [v.a, v.b, v.c].map((n, i) => K.r(X(i * 10), 200 - n * 22, 80, n * 22, 'fa', 0)).join(''); },
        v: { a: 0, b: 0, c: 0 }, metas: { a: 1, b: 4, c: 2 }, alto: 214, manijas: ['a', 'b', 'c'].map((k, i) => asaV(k, 90 + i * 80, 200, 22, 5)),
        dice: v => `Barras: ${v.a}, ${v.b} y ${v.c}.`, pista: 'Cuenta los puntos entre dos rayas vecinas: el borde de la izquierda entra.' },
      'De 0 a 10 hay 1 dato, de 10 a 20 hay 4 y de 20 a 30 hay 2.'), { conecta: 'icf-ma-frecuencias-1' }),
    ],
    'Ordena en tu cabeza 41': null,
    '¿En cuál intervalo se anota': elige('Una maleta de 50 kg se anota en un solo tramo. Lleva la marca al tramo donde va el 50.',
      (v, K) => { let h = K.l(20, 70, 320, 70, 'lm'); [30, 40, 50, 60, 70].forEach((q, i) => { h += K.l(20 + i * 75, 62, 20 + i * 75, 78, 'lm') + K.t(20 + i * 75, 96, q, 's tm'); }); ['[30, 40)', '[40, 50)', '[50, 60)', '[60, 70)'].forEach((t, i) => { h += K.t(57 + i * 75, 52, t, 's'); }); return h + K.c(170, 70, 5, 'fA'); },
      [57, 132, 207, 282], 150, 2, 0, ['[30, 40)', '[40, 50)', '[50, 60)', '[60, 70)'], 'El corchete incluye su borde; el paréntesis lo deja para el tramo siguiente.', 'El 50 abre el tramo [50, 60): el borde izquierdo entra.'),
    'Con los datos 2, 4, 11': colM('Con los datos 2, 4, 11, 13, 14, 19, 27 y 28, sube las barras de tramos de ancho 10.',
      ['[0, 10)', '[10, 20)', '[20, 30)'], ['a', 'b', 'c'], { a: 2, b: 4, c: 2 }, 6, 20, 1, 1, 'Busca los datos de cada tramo; el borde izquierdo entra.', 'Con ancho 10 hay 2, 4 y 2 datos: tres barras.'),
    'Deja el tramo más lleno con 4': v => ({ ...v, alto: 150, manijas: [{ k: 'w', min: 0, max: 2, paso: 1, cara: 'h', en: s => [26 + [3, 6, 12][R(s.w)] * 12, 30], de: x => { const d = (x - 26) / 12; return d < 4.5 ? 0 : d < 9 ? 1 : 2; } }] }),
    'El día 4 llegaron 15 clientes': v => ({ ...v, alto: 150, manijas: [{ k: ['d', 'n'], min: [1, 0], max: [5, 40], paso: [1, 5], cara: 'xy', en: s => [70 + (s.d - 1) * 60, 110 - s.n * 2.2], de: (x, y) => [(x - 70) / 60 + 1, (110 - y) / 2.2] }] }),
    'Encierra el tramo más largo': v => ({ ...v, alto: 190, manijas: ['a', 'b'].map(k => ({ k, min: 0, max: 5, paso: 1, cara: 'h', en: s => [45 + s[k] * 50, 165], de: x => (x - 45) / 50 })) }),
    'Una serie vale 8, 8, 5 y 9': elige('Una serie vale 8, 8, 5 y 9. Lleva la marca al único tramo que baja.',
      (v, K) => { const X = i => 60 + i * 80, Y = n => 130 - n * 10; let h = K.l(40, 130, 320, 130, 'lm'); h += K.pl([8, 8, 5, 9].map((n, i) => [X(i), Y(n)]), 'la gr'); [8, 8, 5, 9].forEach((n, i) => { h += K.c(X(i), Y(n), 4, 'fA') + K.t(X(i), Y(n) - 9, n, 's'); }); return h; },
      [100, 180, 260], 170, 1, 0, ['el tramo 1', 'el tramo 2', 'el tramo 3'], 'Compara en cada tramo el punto de llegada con el de salida.', 'De 8 a 5 baja; de 8 a 8 sigue igual; de 5 a 9 sube.'),
    'Un histograma usa los tramos': colM('Un histograma tiene 4 datos en [0, 5) y 6 en [5, 10). ¿Cuántos datos pueden ser menores que 3, como mucho? Sube esa columna.',
      ['en [0, 5)', 'en [5, 10)', 'menos de 3'], [4, 6, 'c'], { c: 4 }, 10, 12, 1, 2, 'Piensa qué datos podrían estar por debajo de 3 si todos los de un tramo quedaran a la izquierda.', 'Como mucho, los 4 del primer tramo; los de [5, 10) nunca son menores que 3.'),
    'Un histograma tiene barras de 3, 9 y 6': haz('Un histograma tiene barras de 3, 9 y 6 en [0, 5), [5, 10) y [10, 15). Sube la escalera de acumulados de cada tramo.', {
      dib: (v, K) => rayas(K, 50, 310, 176, 7, 20, 5) + [3, 9, 6].map((n, i) => K.r(56 + i * 88, 176 - n * 7, 34, n * 7, 'fc', 0)).join('') + [v.a, v.b, v.c].map((n, i) => K.r(92 + i * 88, 176 - n * 7, 34, n * 7, 'fg', 0) + K.t(90 + i * 88, 192, ['[0, 5)', '[5, 10)', '[10, 15)'][i], 's tm')).join(''),
      v: { a: 0, b: 0, c: 0 }, metas: { a: 3, b: 12, c: 18 }, alto: 204, manijas: ['a', 'b', 'c'].map((k, i) => asaV(k, 109 + i * 88, 176, 7, 20)),
      dice: v => `Acumulados: ${v.a}, ${v.b} y ${v.c}.`, pista: 'Cada escalón es la barra gris de su tramo más todo lo que venía antes.' },
    'Acumulados 3, 3 + 9 = 12 y 12 + 6 = 18: el último es el total.'),
    // Cuatro «sube la barra» seguidos: este se responde completando la cadena en casillas (el paso de la ampliación).
    // Y el de los datos sueltos se reparte con fichas: cada dato a su tramo, en vez de subir otra vez las barras.
    'Datos: 2, 7, 12, 4': xpHaz('fichas', 'Datos: 2, 7, 12, 4, 15, 10, 8 y 11. Reparte cada dato en su tramo de 5; el borde de la izquierda entra en el tramo.', {
      slots: [{ x: 87, y: 40, w: 158, h: 56, n: 3, et: '[0, 5)' }, { x: 253, y: 40, w: 158, h: 56, n: 3, et: '[5, 10)' }, { x: 87, y: 122, w: 158, h: 56, n: 3, et: '[10, 15)' }, { x: 253, y: 122, w: 158, h: 56, n: 3, et: '[15, 20)' }],
      fichas: ['2', '7', '12', '4', '15', '10', '8', '11'], meta: [['2', '4'], ['7', '8'], ['12', '10', '11'], ['15']], alto: 176,
      pista: 'Mira entre qué múltiplos de 5 queda cada dato. El 10 y el 15 son bordes: van en el tramo que empiezan.' },
    'En [0, 5) caen 2 y 4; en [5, 10), 7 y 8; en [10, 15), 10, 11 y 12; y en [15, 20), el 15: barras de 2, 2, 3 y 1.'),
    'Completa sin caer en los errores': colM('Un histograma tiene barras de 3, 5 y 2 en [0, 10), [10, 20) y [20, 30). Alguien dice que hay 30 datos. Sube la barra del total verdadero.',
      ['[0, 10)', '[10, 20)', '[20, 30)', 'total'], [3, 5, 2, 't'], { t: 10 }, 30, 4.5, 1, 5, 'El 30 es donde termina el último tramo, no cuántos datos hay. Suma las alturas.', 'El total es 3 + 5 + 2 = 10: la suma de las barras, no el último borde.'),
    'Un histograma muestra 7 encomiendas': haz('Un histograma muestra 7 encomiendas en [0, 4) kg, 11 en [4, 8) y 2 en [8, 12). Corre la marca al porcentaje que pesa menos de 8 kg.', {
      dib: (v, K) => rayas(K, 70, 290, 96, 6.5, 12, 4) + [7, 11, 2].map((n, i) => K.r(80 + i * 70, 96 - n * 6.5, 70, n * 6.5, i < 2 ? 'fa' : 'fc', 0) + K.t(80 + i * 70, 110, i * 4, 's tm')).join('') + cien(K, 20, 134, 300, 22, v.p, 'fg'),
      v: { p: 0 }, metas: { p: 90 }, alto: 196, manijas: [asaH('p', 20, 300, 145, 0, 100, 5)],
      lee: v => `$${v.p}\\,\\%$`, dice: v => `La marca está en ${v.p} %.`, pista: 'Junta las barras que pesan menos de 8 kg y compáralas con el total de encomiendas.' },
    'Menos de 8 kg son 7 + 11 = 18 de 20: el 90 %.'),
    '$': Object.assign(haz('En Percentiles y cajas se busca dónde cae la cuarta parte de los datos. Con las 20 encomiendas, lleva la marca al tramo donde cae la número 5.', {
      dib: (v, K) => rayas(K, 70, 290, 150, 6, 20, 5) + [7, 18, 20].map((n, i) => K.r(80 + i * 70, 150 - n * 6, 70, n * 6, 'fg', 0) + K.t(115 + i * 70, 150 - n * 6 - 4, n, 's')).join('') + K.l(70, 120, 290, 120, 'lf d') + K.t(292, 116, 'dato 5', 's tf', 'end') + K.p([[115 + v.t * 70, 162], [109 + v.t * 70, 172], [121 + v.t * 70, 172]], 'fk'),
      v: { t: 2 }, metas: { t: 0 }, alto: 200, manijas: [{ k: 't', min: 0, max: 2, paso: 1, cara: 'h', en: v => [115 + v.t * 70, 182], de: x => (x - 115) / 70 }],
      dice: v => `La marca está en el tramo ${['[0, 4)', '[4, 8)', '[8, 12)'][R(v.t)]}.`, pista: 'Las columnas son acumulados: busca la primera que ya llega a la línea del dato 5.' },
    'Hasta el primer tramo ya van 7 encomiendas: la número 5 pesa menos de 4 kg.'), { prepara: 'icf-ma-dispersion-2' }),
  });

  // ═════════════ 3 · Escoger y comparar gráficas: la sala de redacción ═════════════
  const sala = (v, K) => {
    let s = K.r(14, 10, 312, 34, 'fc', 6) + K.t(26, 32, '«Norte triplica a Sur»', 'b', 'start');
    const b = v.r > 0.5 ? 0 : 120, Y = q => 170 - (q - b) / (220 - b) * 110;
    s += K.l(60, 170, 300, 170, 'lm') + K.t(54, 174, b, 's tm', 'end');
    [[150, 'Sur'], [210, 'Norte']].forEach(([q, nm], i) => { s += K.r(100 + i * 100, Y(q), 60, 170 - Y(q), 'fa', 0) + K.t(130 + i * 100, 188, nm, 's'); });
    if (b) s += K.pl([[54, 164], [60, 160], [66, 168]], 'lf');
    s += K.f(v.o, K.t(316, 80, 'el eje', 's tf', 'end') + K.t(316, 96, 'empieza en 120', 's tf', 'end'));
    return s + K.f(v.r * v.c, K.t(170, 214, 'desde 0: Norte es 1.4 veces Sur', 's to'));
  };
  xpCambia('icf-ma-frecuencias-3', {
    '^': [
      mira('En la sala de redacción del periódico escolar, una gráfica puede decir la verdad o exagerarla.', sala, { o: 0, r: 0, c: 0 }, 222, [
        ['El titular dice que Norte triplica a Sur, y la gráfica parece darle la razón.', {}],
        ['Pero el eje no empieza en 0: empieza en 120.', { o: 1 }],
        ['Se repara el eje: desde 0, cada barra mide su dato completo.', { o: 1, r: 1 }],
        ['Ahora se ve la verdad: 210 frente a 150 es 1.4 veces, no 3.', { o: 1, r: 1, c: 1 }],
      ], 'Una gráfica honesta empieza sus barras en 0 y avanza lo mismo en cada raya.'),
      Object.assign(haz('En Razones y escalas un plano reduce todo por igual. Un eje es una escala: cada raya vale 10. La barra A vale 30; sube la barra B hasta 50.', {
        dib: (v, K) => rayas(K, 70, 300, 186, 2, 80, 10) + columnas(K, [30, v.b], [130, 230], 186, 2, ['A', 'B'], 56),
        v: { b: 0 }, metas: { b: 50 }, alto: 210, manijas: [asaV('b', 230, 186, 2, 80, 5)],
        dice: v => `B mide ${v.b}.`, pista: 'Lee la raya que dice el valor de B: la escala es la misma para las dos barras.' },
      'Con la misma escala, B sube 5 rayas y A solo 3.'), { conecta: 'icf-ma-proporcion-1' }),
    ],
    '¿Qué figura es?': null,
    'Escoge la figura para cada caso': elige('La temperatura de un día, hora por hora. Lleva la marca a la figura que muestra mejor ese cambio en el tiempo.',
      (v, K) => iconos(K, [55, 130, 205, 280], 70) + ['barras', 'circular', 'líneas', 'histograma'].map((t, i) => K.t(55 + i * 75, 110, t, 's tm')).join(''),
      [55, 130, 205, 280], 160, 2, 0, ['barras', 'circular', 'líneas', 'histograma'], 'Pregúntate qué quiere ver el lector: un cambio, una parte, una comparación o un reparto de medidas.', 'Un cambio en el tiempo se sigue con una gráfica de líneas.'),
    'El equipo rojo ganó 7 de 10': haz('El equipo rojo ganó 7 de 10 juegos y el azul, 12 de 30. Corre el corte de cada barra del 100 % a su porcentaje.', {
      dib: (v, K) => K.t(20, 30, 'rojo: 7 de 10', 's', 'start') + cien(K, 20, 38, 300, 22, v.r, 'ff') + K.t(20, 110, 'azul: 12 de 30', 's', 'start') + cien(K, 20, 118, 300, 22, v.a, 'fa'),
      v: { r: 0, a: 0 }, metas: { r: 70, a: 40 }, alto: 176, manijas: [asaH('r', 20, 300, 49, 0, 100, 5), asaH('a', 20, 300, 129, 0, 100, 5)],
      dice: v => `Rojo ${v.r} %, azul ${v.a} %.`, pista: 'Cada equipo se mide contra sus propios juegos, no contra los del otro.' },
    'Rojo gana el 70 % y azul el 40 %: azul ganó más juegos, pero una parte menor.'),
    'En el grupo M, 17 de 50': pctM('En el grupo M, 17 de 50 cantan; en el N, 21 de 25. Corre el corte de cada barra a su porcentaje.', [['M: 17 de 50', 'm', 'fa'], ['N: 21 de 25', 'n', 'fg']], { m: 34, n: 84 }, 2,
      'Cada grupo se mide contra su propio total: lleva cada uno a cien.', 'M: 17 de 50 = 34 %. N: 21 de 25 = 84 %.'),
    'El eje dice 0, ?, 40': haz('El eje dice 0, 40 y 80, con rayas igual de separadas y dos números borrados. Lleva la raya del 20 y la del 60 a su lugar.', {
      dib: (v, K) => { const X = q => 30 + q * 3.5; let s = K.l(30, 90, 310, 90, 'lm'); [0, 40, 80].forEach(q => { s += K.l(X(q), 82, X(q), 98, 'lm') + K.t(X(q), 116, q, 's'); }); return s + K.l(X(v.a), 84, X(v.a), 96, 'lg gr') + K.t(X(v.a), 70, 20, 's tg') + K.l(X(v.b), 84, X(v.b), 96, 'lg gr') + K.t(X(v.b), 70, 60, 's tg'); },
      v: { a: 5, b: 75 }, metas: { a: 20, b: 60 }, alto: 140, manijas: [asaH('a', 30, 280, 90, 0, 80, 5), asaH('b', 30, 280, 90, 0, 80, 5)],
      dice: v => `Rayas en ${v.a} y ${v.b}.`, pista: 'De 0 a 40 hay dos saltos iguales: la raya que falta va justo en la mitad.' },
    'Cada salto vale 20: las rayas van en 0, 20, 40, 60 y 80.'),
    'Un eje dice 0, ?, ?, 36': haz('Un eje tiene rayas igual de separadas: dice 0 y, en la tercera raya, 36. Lleva la raya del 12 y la del 48 a su lugar.', {
      dib: (v, K) => { const X = q => 30 + q * 5; let s = K.l(30, 90, 310, 90, 'lm'); [0, 36].forEach(q => { s += K.l(X(q), 82, X(q), 98, 'lm') + K.t(X(q), 116, q, 's'); }); return s + K.l(X(v.a), 84, X(v.a), 96, 'lg gr') + K.t(X(v.a), 70, 12, 's tg') + K.l(X(v.b), 84, X(v.b), 96, 'lg gr') + K.t(X(v.b), 70, 48, 's tg'); },
      v: { a: 4, b: 56 }, metas: { a: 12, b: 48 }, alto: 140, manijas: [asaH('a', 30, 280, 90, 0, 56, 4), asaH('b', 30, 280, 90, 0, 56, 4)],
      dice: v => `Rayas en ${v.a} y ${v.b}.`, pista: 'De 0 a la tercera raya hay tres saltos iguales: halla cuánto vale uno.' },
    'Tres saltos llegan a 36: cada uno vale 12, y la cuarta raya es 48.'),
    'En una tienda, 30 %': sobreBarra(75),
    'De 10 personas, 6 prefieren playa': sobreBarra(81),
    'El total es 40. Halla el ángulo': haz('En una encuesta de 40 personas, 14 van en bus. Abre el sector del bus en la gráfica circular.', {
      dib: (v, K) => { let s = K.c(170, 100, 74, 'fc'); for (let g = 0; g < 360; g += 9) { const [a, b] = K.at(170, 100, 74, 90 - g), [c, d] = K.at(170, 100, g % 90 ? 70 : 64, 90 - g); s += K.l(a, b, c, d, 'lm'); } return s + (v.g > 0 ? K.sec(170, 100, 74, 90 - v.g, 90, 'fa') : '') + K.l(170, 100, 170, 26, 'lm') + K.t(170, 196, `${v.g}°`, 's ta'); },
      v: { g: 0 }, metas: { g: 126 }, alto: 206, manijas: [{ k: 'g', min: 0, max: 351, paso: 9, cara: 'xy', en: v => XPK.at(170, 100, 74, 90 - v.g), de: (x, y) => { let g = Math.atan2(x - 170, 100 - y) * 180 / Math.PI; if (g < 0) g += 360; return g; } }],
      dice: v => `El sector mide ${v.g}°.`, pista: 'Cada persona toma la misma parte de la vuelta: reparte 360° entre las 40 personas.' },
    'Cada persona vale 9°: 14 personas son 126°.'),
    'En A, 40 % de 50': haz('En A, 40 % de 50 personas leen; en B, 10 % de 300. Sube cada columna hasta las personas que leen.', {
      dib: (v, K) => rayas(K, 70, 300, 180, 3.6, 40, 10) + columnas(K, [v.a, v.b], [130, 230], 180, 3.6, ['A', 'B'], 56),
      v: { a: 0, b: 0 }, metas: { a: 20, b: 30 }, alto: 206, manijas: [asaV('a', 130, 180, 3.6, 40, 5), asaV('b', 230, 180, 3.6, 40, 5)],
      dice: v => `A ${v.a} personas, B ${v.b}.`, pista: 'Saca cada porcentaje del tamaño de su propio grupo: así se pasa de partes a personas.' },
    'A: 40 % de 50 son 20. B: 10 % de 300 son 30. B tiene menor parte y más personas.'),
    'En C, 50 % de 20': colM('En C, 50 % de 20 personas votan sí; en D, 30 % de 100. Sube cada columna hasta las personas que votan sí.',
      ['C', 'D'], ['c', 'd'], { c: 10, d: 30 }, 40, 3.6, 5, 10, 'Saca cada porcentaje del tamaño de su propio grupo.', 'C: 10 personas; D: 30. La parte es mayor en C y las personas, en D.'),
    'En E, 12 de 48': pctM('En E, 12 de 48 usan casco; en F, 18 de 40. Corre el corte de cada barra a su porcentaje.', [['E: 12 de 48', 'e', 'fa'], ['F: 18 de 40', 'f', 'fg']], { e: 25, f: 45 }, 5,
      'Divide los que usan casco entre el total de su grupo.', 'E: 25 %; F: 45 %. F gana por 20 puntos porcentuales.'),
    'Revisa y completa': colM('Una gráfica dibujó la barra de 40 más baja que la de 30 porque su eje no avanzaba igual. Sube la barra de 40 a su altura honesta.',
      ['A: 30', 'B: 40'], [30, 'b'], { b: 40 }, 50, 3, 5, 10, 'Con un eje parejo, cada barra mide su dato: lee la raya que le corresponde.', 'En un eje honesto, 40 queda más alto que 30, en la proporción de los datos.'),
    'En el club A, 18 de 60': haz('En el club A, 18 de 60 socios nadan; en el B, 12 de 25. Corre el corte de cada barra del 100 % a la parte que nada.', {
      dib: (v, K) => K.t(20, 30, 'club A: 18 de 60', 's', 'start') + cien(K, 20, 38, 300, 22, v.a, 'fa') + K.t(20, 110, 'club B: 12 de 25', 's', 'start') + cien(K, 20, 118, 300, 22, v.b, 'fg'),
      v: { a: 0, b: 0 }, metas: { a: 30, b: 48 }, alto: 176, manijas: [asaH('a', 20, 300, 49, 0, 100, 2), asaH('b', 20, 300, 129, 0, 100, 2)],
      dice: v => `A ${v.a} %, B ${v.b} %.`, pista: 'Divide los que nadan entre los socios de su propio club.' },
    'A: 18 de 60 = 30 %. B: 12 de 25 = 48 %. Menos socios, pero mayor parte.'),
    '$': Object.assign(haz('En Muestras y conclusiones se juzga qué dice una encuesta. Si los 600 socios de A nadaran como su muestra de 60, ¿cuántos serían? Corre la marca.', {
      dib: (v, K) => { let s = K.t(170, 18, '600 socios: cada bloque, 20', 's tm'); for (let b = 0; b < 30; b++) { const x = 22 + (b % 10) * 30, y = 30 + Math.floor(b / 10) * 22, f = clip((v.n - b * 20) / 20); s += K.r(x, y, 26, 18, 'fc', 3) + (f > 0 ? K.r(x, y, 26 * f, 18, 'fa', 3) : ''); } return s + K.l(20, 120, 320, 120, 'lm') + K.t(20, 140, 0, 's tm') + K.t(320, 140, 600, 's tm'); },
      v: { n: 0 }, metas: { n: 180 }, alto: 150, manijas: [asaH('n', 20, 300, 120, 0, 600, 20)],
      dice: v => `Pintaste ${v.n} socios.`, pista: 'La muestra dice qué parte nada; esa misma parte se toma de los 600.' },
    'El 30 % de 600 son 180: la muestra se estira al grupo entero.'), { prepara: 'icf-ma-datos-3' }),
  });
  EXPLORA['icf-ma-frecuencias-1'].amplia.conecta = 'icf-ma-proporcion-2';   // con la ruta del hilo, Datos va después

  // Qué juego se practica al terminar cada capítulo (la ruta intercala explicación y ejercicios).
  EXPLORA['icf-ma-frecuencias-1'].practica = {
    'Paso a paso: apilar respuestas': ['arma-encuesta'], 'La parte del total: frecuencia relativa': ['urnas-gemelas'], 'Paso a paso: la barra del cien': ['escrutinio-urna'],
    'Paso a paso: hallar el total': ['voto-tardio'], 'Paso a paso: la escalera': ['torniquete'], 'Paso a paso: escribir la solución': ['completa-solucion'], 'Errores comunes con las frecuencias': ['caza-error'],
  };
  EXPLORA['icf-ma-frecuencias-2'].practica = {
    'Paso a paso: los bordes': ['dato-perdido'], 'Paso a paso: armar el histograma': ['funde-intervalos'], 'Paso a paso: escoger el ancho': ['ancho-justo'],
    'Paso a paso: encerrar una subida': ['lupa-tramos'], 'Más difícil: lo que el histograma calla': ['cota-histograma'], 'Paso a paso: escribir lo hallado': ['completa-solucion'], 'Errores comunes con intervalos': ['caza-error'],
  };
  EXPLORA['icf-ma-frecuencias-3'].practica = {
    'Paso a paso: de cantidades a porcentajes': ['estira-al-cien'], 'El eje debe ser justo': ['eje-cortado'], 'Paso a paso: la torta de tres partes': ['torta-al-reves'],
    'Paso a paso: la misma tabla en otra figura': ['bolsa-area'], 'Paso a paso: partes o personas': ['titular-personas'], 'Paso a paso: comparar y escribirlo': ['completa-solucion'], 'Errores comunes al graficar': ['caza-error'],
  };
}
