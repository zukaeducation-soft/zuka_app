// Preuniversitario · pu-ct-2 «Tablas y multiplicación» (Explora muy detallada, spec 2026-12-01-lecciones-detalladas): grupos iguales,
// filas por columnas, apoyos para las tablas, bloques y columnas, para quien casi no sabe nada. Los ejemplos no son los de los ejercicios.
{
  const R = Math.round, rango = n => Array.from({ length: Math.max(0, R(n)) }, (_, i) => i);
  // Rectángulo de v.f filas por v.c columnas de puntos; v.g resalta las primeras v.g filas con otro color.
  const rejilla = (v, K) => {
    const f = R(v.f), c = R(v.c), s = Math.min(26, 120 / Math.max(1, f), 280 / Math.max(1, c)), x0 = 170 - c * s / 2, y0 = 36;
    let h = K.t(170, 20, v.t || '', 'ta');
    for (let i = 0; i < f; i++) for (let j = 0; j < c; j++) h += K.c(x0 + (j + 0.5) * s, y0 + (i + 0.5) * s, s * 0.33, i < R(v.g || 0) ? 'fg' : 'fa');
    if (f && c) h += K.r(x0 - 4, y0 - 4, c * s + 8, f * s + 8, 'fn', 8);
    return h + K.t(170, 176, v.r || '', 'b') + K.t(170, 200, v.n || '', 's tm');
  };
  // Cuatro bloques de (v.a10 + v.a1) por (v.b10 + v.b1): cada uno aparece con su producto cuando v.k lo alcanza.
  const bloques = (v, K) => {
    const B = [[40, 38, 200, 82], [244, 38, 70, 82], [40, 124, 200, 46], [244, 124, 70, 46]];
    const t = [`${R(v.a10)} × ${R(v.b10)}`, `${R(v.a10)} × ${R(v.b1)}`, `${R(v.a1)} × ${R(v.b10)}`, `${R(v.a1)} × ${R(v.b1)}`];
    const p = [v.a10 * v.b10, v.a10 * v.b1, v.a1 * v.b10, v.a1 * v.b1].map(R), cl = ['fa', 'fg', 'fg', 'fa'];
    let h = K.t(170, 16, v.top || '', 'ta') + K.t(140, 32, R(v.b10), 's') + K.t(279, 32, R(v.b1), 's') + K.t(30, 84, R(v.a10), 's', 'end') + K.t(30, 152, R(v.a1), 's', 'end');
    B.forEach(([x, y, w, a], i) => { h += K.r(x, y, w, a, R(v.k) > i ? cl[i] : 'fc', 6) + K.t(x + w / 2, y + a / 2 - 2, t[i], 's') + K.f(R(v.k) - i, K.t(x + w / 2, y + a / 2 + 18, p[i], '')); });
    return h + K.t(170, 192, v.r || '', 'b tg');
  };
  // Multiplicación en columnas: a por b, con las filas parciales que se van mostrando.
  const colum = (a, b, p1, p2, tot) => (v, K) => {
    let h = K.t(170, 18, v.t || '', 'ta') + K.t(230, 48, a, 'B', 'end') + K.t(230, 80, `× ${b}`, 'B', 'end') + K.l(130, 92, 244, 92);
    h += K.f(v.k1, K.t(230, 120, p1, 'B', 'end')) + K.f(v.k2, K.t(230, 150, p2, 'B', 'end') + K.l(130, 160, 244, 160)) + K.f(v.k3, K.t(230, 188, tot, 'B to', 'end'));
    h += K.f(v.k1, K.t(255, 118, v.e1 || '', 's tm', 'start')) + K.f(v.k2, K.t(255, 148, v.e2 || '', 's tm', 'start'));
    return h + K.t(70, 60, v.n || '', 's tg');
  };
  const V = { f: 0, c: 0, g: 0, t: '', r: '', n: '' };
  const B0 = { a10: 10, a1: 6, b10: 10, b1: 2, k: 0, top: '16 × 12', r: '' };
  const C0 = { k1: 0, k2: 0, k3: 0, t: '', n: '', e1: '', e2: '' };

  xpLec('pu-ct-2', [
    ['Desde cero: grupos iguales',
      xpMira('dibujo', 'Empecemos desde cero: **multiplicar** es contar grupos iguales sin contar de uno en uno.', { dib: rejilla, v: V, alto: 210 }, [
        ['Un grupo de 5 puntos. Son 5.', { f: 1, c: 5, t: '1 grupo de 5', r: '5' }],
        ['Dos grupos iguales: 5 y 5. Son 10.', { f: 2, t: '2 grupos de 5', r: '5 + 5 = 10' }],
        ['Tres grupos: 5 y 5 y 5. Son 15.', { f: 3, t: '3 grupos de 5', r: '5 + 5 + 5 = 15' }],
        ['Escribimos 3 × 5. El signo × se lee «por».', { r: '3 × 5 = 15', n: '× quiere decir «por»' }],
        ['También se escribe con un punto en el medio: 3 · 5.', { n: '3 · 5 es lo mismo' }],
        ['Los números que se multiplican se llaman factores, y el resultado, producto.', { n: 'factores y producto' }],
      ], 'Multiplicar es sumar el mismo número varias veces: $3 \\cdot 5 = 5 + 5 + 5 = 15$.'),
      xpHaz('casillas', 'Cada suma se puede escribir corto. Pon el producto.',
        { filas: [{ tex: '$4 + 4 + 4$', r: '12' }, { tex: '$8 + 8 + 8 + 8$', r: '32' }], fichas: ['12', '32', '16', '14', '24'], pista: 'Cuenta cuántos grupos hay y de cuánto es cada uno.' },
        'Son 3 grupos de 4, que dan 12, y 4 grupos de 8, que dan 32.'),
      xpMira('dibujo', 'Dos casos especiales que conviene tener claros: multiplicar por **1** y por **0**.', { dib: rejilla, v: V, alto: 210 }, [
        ['Un solo grupo de 8 puntos: 1 × 8 es 8.', { f: 1, c: 8, t: 'un grupo', r: '1 × 8 = 8' }],
        ['Multiplicar por 1 no cambia el número: es tenerlo una sola vez.', { n: 'por 1 queda igual' }],
        ['Ocho grupos de un punto también son 8.', { f: 8, c: 1, t: 'ocho grupos de 1', r: '8 × 1 = 8' }],
        ['Cero grupos de 8 es no tener nada: da 0.', { f: 0, c: 8, t: 'ningún grupo', r: '0 × 8 = 0' }],
        ['Cualquier número por 0 es 0, por grande que sea.', { n: 'por 0 siempre da 0' }],
      ], 'Por 1 el número queda igual; por 0 el resultado siempre es 0.'),
      xpHaz('casillas', 'Pon cada producto.',
        { filas: [{ tex: '$1 \\cdot 19$', r: '19' }, { tex: '$57 \\cdot 0$', r: '0' }], fichas: ['19', '0', '20', '57', '1'], pista: 'Una vez algo es ese mismo número; ninguna vez es nada.' },
        '1 · 19 = 19 y 57 · 0 = 0.')],
    ['Filas por columnas',
      xpMira('dibujo', 'Los grupos puestos en orden forman un **rectángulo**: filas acostadas y columnas paradas.', { dib: rejilla, v: { f: 4, c: 5, g: 0, t: '', r: '', n: '' }, alto: 210 }, [
        ['Una fila es la línea acostada. Aquí hay 4 filas.', { g: 1, t: 'una fila', n: '4 filas' }],
        ['Cada fila tiene 5 puntos: son 5 columnas.', { g: 0, t: 'columnas', n: '5 columnas' }],
        ['Las casillas son filas por columnas: 4 × 5 = 20.', { r: '4 × 5 = 20', t: 'filas × columnas' }],
        ['Si lo giramos, quedan 5 filas de 4.', { f: 5, c: 4, t: 'girado', r: '5 × 4 = 20', n: '5 filas de 4' }],
        ['Son los mismos puntos: el orden de los factores no cambia el producto.', { r: '4 × 5 = 5 × 4', n: 'se puede cambiar el orden' }],
        ['Con eso, cada tabla que aprendes sirve para dos cuentas.', { n: 'la mitad del trabajo' }],
      ], 'Un rectángulo tiene filas × columnas casillas, y girarlo no cambia cuántas son.'),
      xpHaz('dibujo', 'Arma un rectángulo de **15** puntos con **3** filas.', {
        dib: (v, K) => rejilla({ f: v.f, c: v.c, t: 'filas × columnas', r: `${v.f} × ${v.c} = ${v.f * v.c}`, n: '' }, K), v: { f: 1, c: 1 }, metas: { f: 3, c: 5 }, alto: 296,
        manijas: [{ k: 'f', min: 1, max: 6, paso: 1, et: 'filas' }, { k: 'c', min: 1, max: 8, paso: 1, et: 'columnas' }], dice: v => `Llevas ${v.f * v.c} puntos.`, pista: 'Fija las filas que se piden y estira las columnas.' },
        '3 filas de 5 son 15 puntos.')],
    ['Las tablas sin sufrir: diez y cinco',
      xpMira('dibujo', 'Dos tablas son **fáciles** y sirven de apoyo: la del 10 y la del 5.', { dib: rejilla, v: { f: 3, c: 10, g: 0, t: '', r: '', n: '' }, alto: 210 }, [
        ['3 filas de 10 son 30: tres decenas.', { t: '3 × 10', r: '30' }],
        ['Por 10 es correr las cifras: 3 se vuelve 30 y 8 se vuelve 80.', { n: 'se agrega un cero' }],
        ['Por 5 es la mitad de por 10.', { c: 5, t: '3 × 5', r: '15', n: 'la mitad de 30' }],
        ['Y 9 filas son 10 filas menos una.', { f: 6, c: 9, g: 5, t: '9 por algo = 10 veces menos 1', r: '', n: 'diez menos una' }],
        ['Para 9 × 6: diez veces 6 es 60, quito un 6 y queda 54.', { r: '9 × 6 = 60 − 6 = 54', n: '' }],
      ], 'Por 10 se agrega un cero; por 5 es la mitad; por 9 es diez veces menos una vez.'),
      xpHaz('casillas', 'Usa los apoyos: diez, la mitad y diez menos uno.',
        { filas: [{ tex: '$5 \\cdot 14$', r: '70' }, { tex: '$9 \\cdot 4$', r: '36' }], fichas: ['70', '36', '140', '45', '40'], pista: 'Por cinco es la mitad de por diez. Por nueve, diez veces y quitar una.' },
        '5 · 14 es la mitad de 140, 70. 9 · 4 es 40 − 4 = 36.'),
      xpMira('dibujo', 'La tabla del **11** y la del **2** también son amigas.', { dib: rejilla, v: { f: 2, c: 7, g: 0, t: '', r: '', n: '' }, alto: 210 }, [
        ['Por 2 es el doble: dos filas de 7 son 14.', { t: 'el doble', r: '2 × 7 = 14' }],
        ['El doble de 9 es 18: dos filas de 9.', { c: 9, r: '2 × 9 = 18' }],
        ['Por 11 es diez veces más una vez.', { f: 3, c: 11, g: 3, t: 'once veces', n: 'diez veces y una más' }],
        ['3 × 11: diez veces 3 es 30, más otro 3, son 33.', { r: '3 × 11 = 33' }],
        ['Con dos cifras iguales en el resultado es fácil de recordar: 33.', { n: '33, 44, 55' }],
      ], 'Por 2 es doblar; por 11 es diez veces y una vez más.')],
    ['Paso a paso: una tabla desde otra',
      xpMira('dibujo', 'Si no te sabes un producto, sal de uno **vecino** y suma o dobla.', { dib: rejilla, v: { f: 5, c: 6, g: 5, t: '', r: '', n: '' }, alto: 210 }, [
        ['¿Cuánto es 6 × 6? Quizá sepas 5 × 6: son 30.', { t: '5 × 6', r: '30' }],
        ['Agregamos una fila más de 6.', { f: 6, g: 5, t: 'una fila más', r: '30 + 6' }],
        ['Entonces 6 × 6 es 36.', { r: '6 × 6 = 36' }],
        ['Otro truco: doblar. 2 filas de 4 son 8.', { f: 2, c: 4, g: 0, t: 'doblar', r: '2 × 4 = 8', n: '' }],
        ['4 filas son el doble: 16.', { f: 4, g: 2, r: '4 × 4 = 16', n: 'el doble de 8' }],
        ['Y 8 filas se obtienen doblando otra vez: 32.', { f: 8, g: 4, r: '8 × 4 = 32', n: 'el doble de 16' }],
      ], 'Un producto difícil sale de uno fácil: agrega una fila o dobla el resultado.'),
      xpHaz('casillas', 'Saca cada producto desde el de arriba.',
        { filas: [{ tex: '$9 \\cdot 5 = 45 \\;\\Rightarrow\\; 9 \\cdot 6$', r: '54' }, { tex: '$4 \\cdot 9 = 36 \\;\\Rightarrow\\; 8 \\cdot 9$', r: '72' }], fichas: ['54', '72', '51', '46', '40'], pista: 'La primera agrega un grupo de nueve; la segunda dobla.' },
        '45 + 9 = 54 y el doble de 36 es 72.')],
    ['Multiplicar por diez y por cien',
      xpMira('dibujo', 'Los productos grandes empiezan por saber qué pasa con los **ceros**.', { dib: (v, K) => K.t(170, 30, v.t || '', 'ta') + K.t(170, 82, v.a || '', 'B') + K.t(170, 128, v.b || '', 'B tg') + K.l(40, 146, 300, 146, 'lm') + K.t(170, 172, v.n || '', 's tm'), v: { t: '', a: '', b: '', n: '' }, alto: 190 }, [
        ['24 × 10 son 24 decenas, o sea 240.', { t: 'por 10', a: '24 × 10', b: '240' }],
        ['Por 100 son 24 centenas: 2 400.', { t: 'por 100', a: '24 × 100', b: '2 400' }],
        ['¿Y 3 × 40? Son 3 veces 4 decenas.', { t: 'con cero al final', a: '3 × 40', b: '12 decenas' }],
        ['12 decenas son 120. Se multiplica 3 × 4 y se pone el cero.', { b: '120', n: '3 × 4, y un cero' }],
        ['Con dos ceros igual: 20 × 30 es 6 y dos ceros, 600.', { t: 'dos ceros', a: '20 × 30', b: '600', n: '2 × 3, y dos ceros' }],
      ], 'Multiplica las cifras sin ceros y al final pon todos los ceros de los dos factores.'),
      xpHaz('casillas', 'Multiplica y cuenta los ceros.',
        { filas: [{ tex: '$30 \\cdot 7$', r: '210' }, { tex: '$40 \\cdot 50$', r: '2000' }], fichas: ['210', '2000', '21', '200', '2100'], pista: 'Haz el producto sin ceros y luego agrégalos todos.' },
        '3 · 7 = 21 y un cero: 210. 4 · 5 = 20 y dos ceros: 2000.')],
    ['Paso a paso: partir en bloques',
      xpMira('dibujo', 'Para 16 × 12 se parte cada número en **decenas y sueltas**: 10 + 6 y 10 + 2.', { dib: bloques, v: B0, alto: 205 }, [
        ['El rectángulo de 16 por 12 se corta en cuatro bloques.', {}],
        ['Primer bloque: 10 filas de 10 son 100.', { k: 1 }],
        ['Segundo: 10 filas de 2 son 20.', { k: 2 }],
        ['Tercero: 6 filas de 10 son 60.', { k: 3 }],
        ['Cuarto: 6 filas de 2 son 12.', { k: 4 }],
        ['Se suman los cuatro: 100 + 20 + 60 + 12 = 192.', { r: '16 × 12 = 192' }],
      ], 'Un producto grande es la suma de cuatro productos pequeños: uno por cada bloque.'),
      xpHaz('fichas', 'Parte $15 \\cdot 13$ en bloques: pon los cuatro productos y el total.', {
        slots: [{ x: 62, y: 38, w: 88, et: '10 × 10' }, { x: 170, y: 38, w: 88, et: '10 × 3' }, { x: 278, y: 38, w: 88, et: '5 × 10' }, { x: 100, y: 108, w: 88, et: '5 × 3' }, { x: 240, y: 108, w: 88, et: 'total' }],
        fichas: ['100', '30', '50', '15', '195', '8', '180'], meta: ['100', '30', '50', '15', '195'], alto: 150, pista: 'Cada bloque es un lado por el otro; el total junta los cuatro.' },
        '100 + 30 + 50 + 15 = 195.')],
    ['Paso a paso: por columnas',
      xpMira('dibujo', 'La forma escrita hace lo mismo que los bloques, **fila por fila**. Empecemos con 34 × 6.', { dib: colum(34, 6, 24, 180, 204), v: C0, alto: 205 }, [
        ['34 son 30 y 4. El 6 multiplica a cada parte.', { t: '34 × 6' }],
        ['Primero las sueltas: 6 × 4 = 24.', { k1: 1, e1: '6 × 4' }],
        ['Luego las decenas: 6 × 30 = 180.', { k2: 1, e2: '6 × 30' }],
        ['Se suman las dos filas: 24 + 180 = 204.', { k3: 1, n: 'total' }],
        ['En la forma corta se escribe 4 y se lleva 2 para las decenas.', { n: 'llevo 2' }],
      ], 'Cada cifra multiplica por separado y las filas se suman.'),
      xpMira('dibujo', 'Ahora con **dos cifras** abajo: 32 × 24. La cifra de las decenas vale diez veces más.', { dib: colum(32, 24, 128, 640, 768), v: C0, alto: 205 }, [
        ['32 × 24: el 24 son 4 sueltas y 2 decenas.', { t: '32 × 24' }],
        ['Primera fila: 32 por las 4 sueltas, que da 128.', { k1: 1, e1: '32 × 4' }],
        ['Segunda fila: 32 por 20, no por 2. Da 640.', { k2: 1, e2: '32 × 20' }],
        ['El cero de 640 viene de que ese 2 son dos decenas.', { n: 'es por veinte' }],
        ['Se suman las filas: 128 + 640 = 768.', { k3: 1, n: 'total' }],
      ], 'La segunda fila multiplica por las decenas: lleva un cero más.'),
      xpHaz('casillas', 'Multiplica por partes y suma.',
        { filas: [{ tex: '$47 \\cdot 3$', r: '141' }, { tex: '$21 \\cdot 32$', r: '672' }], fichas: ['141', '672', '121', '105', '641'], pista: 'En la segunda, una fila es por dos y la otra por treinta.' },
        '47 · 3 = 141; 21 · 32 = 42 + 630 = 672.')],
    ['Comprobar el tamaño',
      xpMira('dibujo', 'Antes de dar un producto, **estima**: redondea a números fáciles.', { dib: (v, K) => K.r(30, 44, 280, 128, 'fn', 12) + K.t(170, 28, v.t || '', 'ta') + K.t(170, 78, v.a || '', 'B') + K.t(170, 124, v.b || '', 'B tg') + K.t(170, 160, v.c || '', 'b to') + K.t(170, 184, v.n || '', 's tm'), v: { t: '', a: '', b: '', c: '', n: '' }, alto: 195 }, [
        ['Queremos saber si 19 × 21 da 399 o da 99.', { t: '¿399 o 99?', a: '19 × 21' }],
        ['19 es casi 20 y 21 es casi 20.', { b: '20 × 20' }],
        ['20 × 20 da 400. El resultado debe estar cerca.', { c: '400', n: 'estimación' }],
        ['99 está lejísimos: es imposible. 399 sí tiene sentido.', { t: 'es 399' }],
        ['Esta revisión toma segundos y atrapa errores grandes.', { n: 'redondea y compara' }],
      ], 'Redondea los factores, multiplica de cabeza y mira si tu resultado está cerca.'),
      xpHaz('casillas', 'Escoge el producto que tiene **sentido** para cada cuenta.',
        { filas: [{ tex: '$31 \\cdot 9$', r: '279' }, { tex: '$48 \\cdot 52$', r: '2496' }], fichas: ['279', '2496', '39', '249', '2796'], pista: 'Treinta por nueve ronda trescientos; cincuenta por cincuenta, dos mil quinientos.' },
        '31 · 9 está cerca de 270 y 48 · 52 cerca de 2500.'),
      xpMira('dibujo', 'También se estima cuando uno de los números es de **dos cifras** y el otro de una.', { dib: (v, K) => K.r(30, 44, 280, 128, 'fn', 12) + K.t(170, 28, v.t || '', 'ta') + K.t(170, 78, v.a || '', 'B') + K.t(170, 124, v.b || '', 'B tg') + K.t(170, 160, v.c || '', 'b to') + K.t(170, 184, v.n || '', 's tm'), v: { t: '', a: '', b: '', c: '', n: '' }, alto: 195 }, [
        ['En una finca hay 29 surcos con 8 matas cada uno.', { t: 'una historia', a: '29 × 8' }],
        ['29 es casi 30: se calcula 30 × 8.', { b: '30 × 8 = 240' }],
        ['Como 29 es una vez menos que 30, se quita un 8.', { c: '240 − 8', n: 'quitar un grupo' }],
        ['240 menos 8 son 232 matas.', { c: '232', n: 'resultado exacto' }],
        ['Redondear y corregir es una forma rápida de multiplicar.', { t: 'redondea y corrige' }],
      ], 'Multiplica por el número redondo y quita o agrega los grupos que sobran o faltan.')],
    ['Errores que quitan puntos',
      xpMira('dibujo', 'Antes del problema, los **tres errores** más comunes. Míralos para no caer.', {
        dib: (v, K) => {
          const fila = (y, mal, bien, f) => K.f(f, K.r(14, y - 22, 150, 34, 'ff', 8) + K.t(89, y, mal) + K.l(26, y - 5, 152, y - 5, 'lf') + K.r(176, y - 22, 150, 34, 'fo', 8) + K.t(251, y, bien));
          return K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(60, v.m1, v.b1, v.f1) + fila(112, v.m2, v.b2, v.f2) + fila(164, v.m3, v.b3, v.f3);
        }, v: { m1: '3 × 4 = 7', b1: '3 × 4 = 12', f1: 0, m2: '12 × 13 = 126', b2: '12 × 13 = 156', f2: 0, m3: '40 × 20 = 80', b3: '40 × 20 = 800', f3: 0 }, alto: 190 }, [
        ['Error 1: sumar en vez de multiplicar. Son 3 grupos de 4.', { f1: 1 }],
        ['Por eso 3 × 4 es 12 y no 7.', {}],
        ['Error 2: olvidar bloques. 12 × 13 tiene cuatro, no dos.', { f2: 1 }],
        ['100 + 30 + 20 + 6 da 156.', {}],
        ['Error 3: perder un cero. 4 × 2 da 8 y van dos ceros.', { f3: 1 }],
        ['Por eso 40 × 20 son 800.', {}],
      ], 'No confundas sumar con multiplicar, no saltes bloques y cuenta los ceros.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$6 \\cdot 5$', r: '30' }, { tex: '$14 \\cdot 11$', r: '154' }, { tex: '$50 \\cdot 30$', r: '1500' }], fichas: ['30', '154', '1500', '11', '140', '150'], pista: 'Cuenta grupos, parte en bloques y mira los ceros.' },
        '30, 154 y 1500.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En una bodega hay 18 estantes con 15 cajas cada uno. Ya salieron 5 estantes completos. Pon las cajas por estante usadas, los estantes que quedan y las cajas que quedan.', {
        slots: [{ x: 60, y: 58, w: 96, et: 'salieron' }, { x: 170, y: 58, w: 96, et: 'quedan estantes' }, { x: 280, y: 58, w: 96, et: 'quedan cajas' }], fichas: ['75', '13', '195', '270', '23', '85'], meta: ['75', '13', '195'], alto: 106, pista: 'Multiplica los estantes por las cajas de cada uno, primero los que salieron y luego los que quedan.' },
        'Salieron 5 · 15 = 75; quedan 18 − 5 = 13 estantes y 13 · 15 = 195 cajas.')],
  ], 'Filas por columnas: se apoya en tablas fáciles, se parte en bloques y se estima el tamaño.');

  xpDetalla('pu-ct-2', {
    practica: {
      'Filas por columnas': ['ct-estira-rectangulo', 'ct-todos-rectangulos'],
      'Paso a paso: una tabla desde otra': ['ct-tabla-huecos', 'ct-dobla-tabla'],
      'Paso a paso: partir en bloques': ['ct-bloques-producto'],
      'Paso a paso: por columnas': ['ct-producto-dos-cifras'],
      'Comprobar el tamaño': ['ct-lanza-tablas'],
      'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
  });
}
