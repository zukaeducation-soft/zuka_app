// Lecciones muy detalladas del mundo «icf-ma-base» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mn = x => String(ent(x)).replace('-', '−');
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Recta de enteros: de lo a hi, entre x = 20 y x = 320, a la altura y. `cada`: cada cuántos se escribe el número.
  const px = (n, lo, hi) => 20 + (n - lo) / (hi - lo) * 300;
  const recta = (K, lo, hi, y, cada = 1) => {
    let h = K.l(12, y, 328, y, 'lm');
    for (let n = lo; n <= hi; n++) {
      const grande = n % cada === 0;
      h += K.l(px(n, lo, hi), y - (grande ? 5 : 3), px(n, lo, hi), y + (grande ? 5 : 3), n ? 'lm' : 'la gr');
      if (grande) h += K.t(px(n, lo, hi), y + 22, mn(n), n ? 's tm' : 's ta');
    }
    return h;
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 8, y, 158, 32, v[`m${i}`], 'ff') + K.l(26, y + 28, 148, y + 28, 'lf') + caja(K, 174, y, 158, 32, v[`b${i}`], 'fo'));
    }
    return h;
  };

  // ============================================================================================ 1 · enteros: deber y tener
  const fila = (v, K) => {
    const y = 104, X = n => px(n, -8, 8);
    let h = K.t(170, 28, v.t, 'ta') + K.l(12, y, 328, y, 'lm');
    for (let n = -8; n <= 8; n++) {
      h += K.l(X(n), y - 5, X(n), y + 5, 'lm');
      const f = n > 0 ? v.p : n < 0 ? v.n : v.z;
      h += K.f(f, K.t(X(n), y + 22, mn(n), n > 0 ? 's ta' : n < 0 ? 's tf' : 's'));
    }
    for (let n = 1; n <= 4; n++) h += K.f(clip(v.p * 4 - n + 1), K.c(X(n), y, 5, 'fA'));
    h += K.f(v.d, K.c(X(-2), y, 6, 'fF') + K.ar(X(-2), 62, X(-2), y - 11, 'lf') + K.t(X(-2), 54, 'debes 2', 's tf'));
    return h + K.f(v.w, K.t(260, y + 48, 'positivos', 'ta') + K.t(80, y + 48, 'negativos', 'tf')) + K.t(170, 182, v.r, 'tg');
  };
  const ubica = (v, K) => {
    const y = 108, X = n => px(n, -8, 8), x = v.x;
    let h = K.t(170, 26, v.t, 'ta') + K.l(12, y, 328, y, 'lm');
    for (let n = -8; n <= 8; n++) h += K.l(X(n), y - 5, X(n), y + 5, n ? 'lm' : 'la gr');
    h += K.t(X(0), y + 22, '0', 's') + K.t(X(2), y + 22, '2', 's');
    h += K.f(v.c, K.l(X(0), y - 16, X(1), y - 16, 'lg gr') + K.l(X(1), y - 16, X(2), y - 16, 'la gr') + K.t(X(1), y - 28, '2 pasos', 's tg'));
    h += K.f(v.a, K.ar(X(0), y - 26, X(x), y - 26, 'lg gr') + K.t(X(x / 2), y - 36, `${Math.abs(ent(x))} rayitas`, 's tg'));
    h += K.f(v.m, K.c(X(-x), y, 6, 'fG') + K.t(X(-x), y + 40, 'opuesto', 's tg') + K.l(X(0), 56, X(0), y - 8, 'lm d'));
    h += K.f(v.q, K.c(X(x), y, 6, 'fA') + K.t(X(x), y + 40, mn(x), 'ta'));
    return h + K.t(170, 180, v.r, 'tg');
  };
  const termo = (v, K) => {
    const Y = t => 102 - t * 9, x = v.x;
    let h = K.r(48, 18, 14, 164, 'fc', 7) + K.r(51, Y(x), 8, 182 - Y(x), x < 0 ? 'fF' : 'fA', 3) + K.c(55, 188, 12, x < 0 ? 'fF' : 'fA');
    for (let t = -8; t <= 8; t += 4) h += K.l(62, Y(t), 69, Y(t), t ? 'lm' : 'la') + K.t(40, Y(t) + 4, mn(t), t ? 's tm' : 's ta', 'end');
    h += K.t(76, Y(x) + 5, `${mn(x)} °C`, 'ta', 'start');
    return h + K.t(238, 52, v.a, 'ta') + K.t(238, 100, v.b, '') + K.t(238, 148, v.c, 'tg');
  };
  const signosDos = (v, K) => {
    const y = 114, X = n => px(n, -8, 8), x = v.x;
    return K.t(170, 34, v.t, 'b ta') + recta(K, -8, 8, y) + K.c(X(0), y, 5, 'fc') +
      K.ar(X(0), y - 28, X(x), y - 28, x < 0 ? 'lf gr' : 'la gr') + K.c(X(x), y, 6, x < 0 ? 'fF' : 'fA') + K.t(170, 174, v.r, 'b tg');
  };
  const viaje = (v, K) => {
    const y = 128, X = n => px(n, -8, 8), x = v.x;
    let h = K.t(170, 18, v.t, 'ta');
    [[v.c1, v.u1, 62], [v.c2, v.u2, 170], [v.c3, v.u3, 278]].forEach(([s, u, cx]) => { h += K.f(v.k, caja(K, cx - 50, 30, 100, 30, s, u > 0.5 ? 'fg' : 'fc', 's')); });
    h += recta(K, -8, 8, y) + K.c(X(-2), y, 10, 'fn d') + K.c(X(6), y, 5, 'fg');
    h += K.ar(X(6), y - 26, X(x), y - 26, 'la gr') + (Math.abs(x - 6) > 0.5 ? K.t(X((6 + x) / 2), y - 36, mn(x - 6), 'ta') : '');
    return h + K.c(X(x), y, 6, 'fA') + K.t(170, 182, v.r, 'tg');
  };
  const grupos = (v, K) => {
    let h = '';
    const g = ent(v.g), n = 5;
    for (let i = 0; i < g; i++) {
      h += K.r(88, 12 + i * 34, n * 32 + 8, 28, 'fn', 8) + K.t(76, 31 + i * 34, `${i + 1}`, 's tm', 'end');
      for (let j = 0; j < n; j++) h += K.c(108 + j * 32, 26 + i * 34, 9, v.neg > 0.5 ? 'ff' : 'fa') + K.t(108 + j * 32, 30 + i * 34, v.neg > 0.5 ? '−' : '+', 's');
    }
    return h + K.t(170, 168, v.t, 'ta') + K.t(170, 194, v.r, 'b');
  };
  const volteo = (v, K) => {
    const y = 124, X = n => px(n, -15, 15), s = 1 - 2 * clip(v.g), a = v.a, n = v.n;
    let h = K.t(170, 22, v.t, 'ta') + recta(K, -15, 15, y, 5) + K.c(X(-15), y, 11, 'fn d');
    for (let i = 0; i < n - 0.02 && i < 5; i++) {
      const p = X(a * i * s), q = X(a * (i + clip(n - i)) * s);
      h += `<path class="xl ${s < 0 ? 'la' : 'lg'} gr" d="M${K.n(p)} ${y} Q${K.n((p + q) / 2)} ${K.n(y - 52 * Math.abs(s) - 4)} ${K.n(q)} ${y}"/>`;
    }
    h += K.f(clip(n), K.t(170, 58, `salto ${mn(a)} · veces ${mn(ent(n) * (v.g > 0.5 ? -1 : 1))}`, 's'));
    return h + K.c(X(0), y, 5, 'fc') + K.c(X(a * n * s), y, 6, 'fA') + K.t(170, 180, v.r, 'b tg');
  };
  const dosPreguntas = (v, K) => {
    const val = [2, 3, 6], neg = [v.a, v.b, v.c].map(a => a > 0.5), con = val.map((n, i) => (neg[i] ? -n : n));
    const prod = con.reduce((a, b) => a * b, 1), suma = con.reduce((a, b) => a + b, 0);
    let h = '';
    con.forEach((n, i) => { const x = 80 + i * 90; h += caja(K, x - 30, 10, 60, 42, mn(n), neg[i] ? 'ff' : 'fa', 'b'); });
    h += K.r(20, 68, 142, 70, prod < 0 ? 'ff' : 'fa', 10) + K.t(91, 90, 'producto', 's tm') + K.t(91, 123, mn(prod), 'B');
    h += K.r(178, 68, 142, 70, suma < 0 ? 'ff' : 'fa', 10) + K.t(249, 90, 'suma', 's tm') + K.t(249, 123, mn(suma), 'B');
    return h + K.t(170, 168, v.t, 'tg');
  };
  const banco = (v, K) => {
    const y = 112, X = n => px(n, -20, 30), x = v.x;
    let h = K.t(170, 22, v.t, 'ta') + K.t(170, 52, v.op, 'b') + K.r(20, y - 7, X(0) - 20, 14, 'ff sn', 3) + K.l(12, y, 328, y, 'lm');
    for (let n = -20; n <= 30; n += 10) h += K.l(X(n), y - 6, X(n), y + 6, n ? 'lm' : 'la gr') + K.t(X(n), y + 23, mn(n), n ? 's tm' : 's ta');
    h += K.ar(X(v.de), y - 22, X(x), y - 22, x < v.de ? 'lf gr' : 'la gr') + K.c(X(v.de), y, 4, 'fg') + K.c(X(x), y, 7, x < 0 ? 'fF' : 'fA');
    return h + K.f(v.rojo, K.t(X(-10), y + 42, 'en rojo', 's tf')) + K.t(170, 180, v.r, 'b tg');
  };

  xpDetalla('icf-ma-base-1', {
    antes: [
      ['Desde cero: contar hacia los dos lados',
        xpMira('dibujo', 'Empecemos desde cero: los números en **fila**. Esa fila se llama **recta numérica**.',
          { dib: fila, v: { p: 0, z: 0, n: 0, d: 0, w: 0, t: 'una fila de números', r: '' }, alto: 192 }, [
            ['Para contar cosas usamos 1, 2, 3, 4. Van en fila, cada uno a un paso del anterior.', { p: 1, t: 'para contar' }],
            ['Antes del 1 va el 0. El cero quiere decir que no hay nada.', { z: 1, t: 'el cero: nada', r: '0 pesos: no tienes ni debes' }],
            ['Si no tienes plata y además debes 2 mil, estás por debajo de la nada.', { d: 1, t: 'deber es menos que nada', r: '' }],
            ['La fila sigue a la izquierda: −1, −2, −3. El signo − se lee «menos».', { n: 1, r: '−2 se lee «menos dos»' }, '$-2$'],
            ['A la derecha del 0 están los positivos. A la izquierda, los negativos.', { d: 0, w: 1, t: 'dos lados', r: '' }],
            ['Todos estos números sin pedazos, con el 0 incluido, se llaman enteros.', { t: 'los números enteros', r: '… −2, −1, 0, 1, 2 …' }],
          ], 'La recta tiene el 0 en medio: positivos a la derecha y negativos, con signo −, a la izquierda.'),
        xpHaz('casillas', 'Escribe el número que le toca a cada situación. El 0 es no tener nada, o el nivel del mar.',
          { filas: [{ tex: '$\\text{tener 9 mil}$', r: '9' }, { tex: '$\\text{deber 8 mil}$', r: '−8' }, { tex: '$\\text{7 m bajo el mar}$', r: '−7' }], fichas: ['9', '−9', '8', '−8', '7', '−7'], pista: 'Lo que se tiene es positivo; lo que se debe o está debajo lleva signo menos.' },
          'Tener o estar arriba es positivo; deber o estar debajo es negativo.')],
    ],
    previo: {
      'Repetir deudas': [['Desde cero: qué es multiplicar',
        xpMira('dibujo', 'Antes de seguir: ¿qué es **multiplicar**? Es contar grupos iguales sin contar de uno en uno.',
          { dib: grupos, v: { g: 1, neg: 0, t: '1 grupo de 5', r: '5' }, alto: 204 }, [
            ['Aquí hay un grupo de 5 monedas. Son 5.', {}, '$5$'],
            ['Con 2 grupos iguales son 5 más 5: diez monedas.', { g: 2, t: '2 grupos de 5', r: '5 + 5 = 10' }, '$5 + 5 = 10$'],
            ['Con 4 grupos son 5 + 5 + 5 + 5. Eso se escribe corto: 5 · 4.', { g: 4, t: '4 grupos de 5', r: '5 · 4 = 20' }, '$5 \\cdot 4 = 20$'],
            ['El punto · y el signo × quieren decir lo mismo: «por».', { t: '5 · 4 se lee «cinco por cuatro»' }, '$5 \\cdot 4 = 5 \\times 4$'],
            ['Los números que se multiplican se llaman factores. El resultado se llama producto.', { t: 'factores: 5 y 4', r: 'producto: 20' }, '$5 \\cdot 4 = 20$'],
            ['Si cada moneda fuera una deuda de mil, 4 grupos de −5 darían −20.', { neg: 1, t: '4 grupos de deudas', r: '(−5) · 4 = −20' }, '$(-5) \\cdot 4 = -20$'],
          ], 'Multiplicar es repetir grupos iguales. Los números que se multiplican son factores y el resultado, producto.'),
        xpHaz('casillas', 'Cada cuenta dice de cuánto es el grupo y cuántos grupos hay. Pon cada producto.',
          { filas: [{ tex: '$6 \\cdot 3$', r: '18' }, { tex: '$(-7) \\cdot 2$', r: '−14' }], fichas: ['18', '9', '−14', '14', '−5'], pista: 'La primera es 6 tres veces. La segunda son dos deudas de 7.' },
          'Repetir algo positivo da positivo; repetir una deuda da una deuda más grande.')]],
    },
    luego: {
      'Desde cero: deber y tener': [['Paso a paso: ubicar en la recta',
        xpMira('dibujo', 'A veces la recta trae **pocos números escritos** y toca contar rayitas. Vamos despacio.',
          { dib: ubica, v: { x: 0, c: 0, a: 0, m: 0, q: 0, t: 'solo están el 0 y el 2', r: '' }, alto: 192 }, [
            ['Del 0 al 2 hay dos pasos iguales: entonces cada rayita vale 1.', { c: 1, r: 'cada rayita vale 1' }],
            ['Para ubicar −7, sal del 0 y cuenta 7 rayitas hacia la izquierda.', { c: 0, a: 1, q: 1, x: -7, t: 'ubicar −7', r: 'siete a la izquierda' }, '$-7$'],
            ['¿Y qué es −(−7)? Un menos delante de un paréntesis pide el opuesto.', { a: 0, t: '−(−7): el opuesto de −7', r: '' }, '$-(-7)$'],
            ['El opuesto está a la misma distancia del 0, pero al otro lado.', { m: 1, r: 'misma distancia, otro lado' }],
            ['El opuesto de −7 queda 7 pasos a la derecha. Así que −(−7) es 7.', { r: '−(−7) = 7' }, '$-(-7) = 7$'],
            ['Igual con −(5): el opuesto de 5 está al otro lado. Es −5.', { x: 5, t: '−(5): el opuesto de 5', r: '−(5) = −5' }, '$-(5) = -5$'],
          ], 'Cuenta rayitas desde el 0. Un menos delante de un paréntesis cambia el número al otro lado del 0.'),
        xpHaz('recta', 'Arrastra la ficha al lugar de $-(-8)$, es decir, al opuesto de $-8$.', { modo: 'llegar', min: -8, max: 8, desde: -3, meta: 8 },
          'El opuesto de $-8$ está ocho pasos a la derecha del 0: es $8$.')]],
      'Subir y bajar': [['Paso a paso: varios cambios seguidos',
        xpMira('dibujo', 'Ahora **dos cambios**, uno tras otro. «Subir» es sumar y «bajar» es restar. El signo °C se lee «grados».',
          { dib: termo, v: { x: 1, a: 'al empezar: 1 °C', b: '', c: '' }, alto: 210 }, [
            ['Al empezar, el termómetro marca 1 grado. Ese es el punto de partida.', {}, '$1$'],
            ['Primer cambio: baja 6. Bajar es restar, así que escribimos 1 − 6.', { b: 'baja 6: 1 − 6' }, '$1 - 6$'],
            ['Del 1 al 0 hay un paso. Quedan 5 pasos más bajo cero: llegamos a −5.', { x: -5, b: '1 − 6 = −5' }, '$1 - 6 = -5$'],
            ['Segundo cambio: sube 3. Ojo: ahora se sale de −5, no de 1.', { c: 'sube 3: −5 + 3' }, '$-5 + 3$'],
            ['Tres pasos hacia arriba desde −5 son −4, −3 y −2.', { x: -2, c: '−5 + 3 = −2' }, '$-5 + 3 = -2$'],
            ['Al final marca 2 grados bajo cero. Se hace un cambio a la vez, en orden.', { a: 'al final: −2 °C' }, '$1 - 6 + 3 = -2$'],
          ], 'Cada cambio parte de donde quedó el anterior: subir suma y bajar resta, pasando por el cero.'),
        xpHaz('casillas', 'Amanece a −8 °C, sube 11 grados y después baja 9. Pon la temperatura que queda tras cada cambio.',
          { filas: [{ tex: '$\\text{al subir 11}$', r: '3' }, { tex: '$\\text{al bajar 9}$', r: '−6' }], fichas: ['3', '−3', '−6', '6', '19', '2'], pista: 'Primero sube desde −8. El segundo cambio parte del resultado del primero.' },
          '$-8 + 11 = 3$ y después $3 - 9 = -6$ grados.')]],
      'Restar es al revés': [['Desde cero: dos signos juntos',
        xpMira('dibujo', 'A veces salen **dos signos seguidos**, como $-(-3)$. El paréntesis solo los separa. Veamos los cuatro casos.',
          { dib: signosDos, v: { x: 0, t: 'dos signos', r: '' }, alto: 190 }, [
            ['Sumar un positivo, + (+3): son 3 pasos a la derecha, igual que + 3.', { x: 3, t: '+ (+3)', r: 'es + 3' }, '$+(+3) = +3$'],
            ['Sumar un negativo, + (−3): agregas una deuda. Vas 3 pasos a la izquierda.', { x: -3, t: '+ (−3)', r: 'es − 3' }, '$+(-3) = -3$'],
            ['Restar un positivo, − (+3): te quitan plata. También vas a la izquierda.', { t: '− (+3)', r: 'es − 3' }, '$-(+3) = -3$'],
            ['Restar un negativo, − (−3): te quitan una deuda. Vas a la derecha.', { x: 3, t: '− (−3)', r: 'es + 3' }, '$-(-3) = +3$'],
            ['El truco: si los dos signos son iguales queda +. Si son distintos queda −.', { t: 'iguales +, distintos −', r: '' }],
          ], 'Dos signos iguales juntos dan +; dos signos distintos dan −. Así queda un solo movimiento.'),
        xpHaz('casillas', 'Cambia cada pareja de signos por **un solo** signo.',
          { filas: [{ tex: '$+\\,(-9)$', r: '− 9' }, { tex: '$-\\,(-5)$', r: '+ 5' }, { tex: '$-\\,(+8)$', r: '− 8' }], fichas: ['+ 9', '− 9', '+ 5', '− 5', '− 8', '+ 8'], pista: 'Mira si los dos signos son iguales o distintos.' },
          'Distintos dan menos; iguales dan más.')],
      ['Paso a paso: armar un viaje',
        xpMira('dibujo', 'El **saldo** es lo que tienes o debes. Reto: pasar de un saldo de 6 a uno de −2 usando **dos tarjetas**.',
          { dib: viaje, v: { x: 6, k: 0, c1: '+ (−5)', c2: '− (−1)', c3: '− 3', u1: 0, u2: 0, u3: 0, t: 'salir de 6, llegar a −2', r: '' }, alto: 192 }, [
            ['Primero mira cuánto falta: de 6 a −2 hay 8 pasos hacia la izquierda.', { r: 'hay que bajar 8' }, '$6 \\to -2$'],
            ['Traduce cada tarjeta a un solo signo: + (−5) es − 5 y − (−1) es + 1.', { k: 1, r: 'valen −5, +1 y −3' }],
            ['Busca dos tarjetas que juntas bajen 8: la de −5 y la de −3.', { u1: 1, u3: 1, r: '−5 y −3 bajan 8' }, '$-5 - 3 = -8$'],
            ['Pruébalo. Desde el 6 bajas 5 y quedas en 1.', { x: 1, r: '6 − 5 = 1' }, '$6 - 5 = 1$'],
            ['Bajas 3 más y llegas a −2. Esa era la meta.', { x: -2, r: '1 − 3 = −2: llegaste' }, '$1 - 3 = -2$'],
            ['Con −5 y +1 solo bajarías 4 y caerías en 2. Esa pareja no sirve.', { x: 2, u3: 0, u2: 1, r: '6 − 5 + 1 = 2: no es' }, '$6 - 5 + 1 = 2$'],
          ], 'Mira cuánto hay que subir o bajar, convierte cada tarjeta a un signo y busca la pareja que lo logra.'),
        xpHaz('fichas', 'Quieres ir de $7$ a $-1$. Pon en la caja las **dos** tarjetas que juntas te llevan.',
          { slots: [{ x: 170, y: 40, w: 210, h: 56, n: 2, et: 'dos tarjetas' }], fichas: ['− 6', '+ (−2)', '− (−5)', '+ 4', '− 3'], meta: [['− 6', '+ (−2)']], alto: 96, pista: 'De 7 a −1 hay que bajar 8. Escribe primero cuánto sube o baja cada tarjeta.' },
          '$7 - 6 + (-2) = -1$: entre las dos bajan 8.')]],
      'Repetir deudas': [['Paso a paso: elegir salto y veces',
        xpMira('dibujo', 'Reto: caer en **−15** con saltos iguales y con las **veces negativas**. ¿De cuánto debe ser cada salto?',
          { dib: volteo, v: { a: 5, n: 0, g: 0, t: 'la meta es −15', r: '' }, alto: 194 }, [
            ['Veces negativas significa: armas la cadena y después la volteas en el 0.', { t: 'veces negativas: voltear' }],
            ['Probemos salto 5 y veces −3. Primero van tres saltos de 5, hasta 15.', { n: 3, r: '5 · 3 = 15' }, '$5 \\cdot 3 = 15$'],
            ['Como las veces son negativas, la cadena se voltea y cae en −15.', { g: 1, r: '5 · (−3) = −15' }, '$5 \\cdot (-3) = -15$'],
            ['Con salto −5 la cadena va a la izquierda y, al voltearla, cae en 15.', { a: -5, r: '(−5) · (−3) = 15: no' }, '$(-5) \\cdot (-3) = 15$'],
            ['Regla: con veces negativas, para caer en un negativo el salto es positivo.', { a: 5, r: 'salto positivo' }],
            ['También sirve salto 3 y veces −5. Busca dos números que multiplicados den 15.', { a: 3, n: 5, r: '3 · (−5) también da −15' }, '$3 \\cdot (-5) = -15$'],
          ], 'Signos distintos dan producto negativo. Busca dos números que multiplicados den la cantidad y reparte los signos.'),
        xpHaz('saltos', 'Cada salto mide $7$. Mueve la punta hasta el aro, en $-14$.', { a: 7, min: -15, max: 15, meta: -14 },
          '$7 \\cdot (-2) = -14$: dos saltos de 7, volteados.')],
      ['Paso a paso: producto y suma',
        xpMira('dibujo', 'Con 2, 3 y 6 miramos el **producto** (multiplicarlos) y la **suma** (juntarlos). Queremos producto positivo y suma negativa.',
          { dib: dosPreguntas, v: { a: 0, b: 0, c: 0, t: 'todos positivos' }, alto: 184 }, [
            ['Con los tres positivos: el producto es 36 y la suma es 11.', {}, '$2 \\cdot 3 \\cdot 6 = 36$'],
            ['Con un solo menos, el producto sale negativo. Para que sea positivo van cero o dos.', { b: 1, t: 'un menos: producto negativo' }],
            ['Para una suma negativa, las deudas deben pesar más: menos al 3 y al 6.', { c: 1, t: 'menos a los grandes' }],
            ['Para sumar junta lo bueno, 2, y las deudas, 9. Ganan las deudas.', { t: '2 − 9 = −7' }, '$2 + (-3) + (-6) = -7$'],
            ['El producto tiene dos menos, un número par: queda en 36. Se cumplen las dos.', { t: 'las dos se cumplen' }, '$2 \\cdot (-3) \\cdot (-6) = 36$'],
            ['Si los menos van en el 2 y el 3, la suma da 1: ya no es negativa.', { a: 1, c: 0, t: 'así no: la suma es positiva' }, '$-2 - 3 + 6 = 1$'],
          ], 'El producto mira cuántos signos menos hay; la suma mira qué pesa más, lo positivo o las deudas.'),
        xpHaz('casillas', 'Con los números $-2$, $3$ y $-7$, pon el producto y la suma.',
          { filas: [{ tex: '$\\text{producto}$', r: '42' }, { tex: '$\\text{suma}$', r: '−6' }], fichas: ['42', '−42', '−6', '6', '12', '−12'], pista: 'Para el producto cuenta los menos. Para la suma junta las deudas y compáralas con el 3.' },
          'Producto: $(-2) \\cdot 3 \\cdot (-7) = 42$. Suma: $3 - 9 = -6$.')]],
      'Más difícil: la distancia entre dos números': [['Paso a paso: una cuenta de banco',
        xpMira('dibujo', 'En un problema de plata, el **saldo** es lo que hay en la cuenta. Pagar resta y recibir suma.',
          { dib: banco, v: { x: 20, de: 20, rojo: 0, t: 'saldo al empezar', op: '', r: '20 mil' }, alto: 192 }, [
            ['La cuenta empieza con 20 mil pesos a favor.', {}, '$20$'],
            ['Se paga un recibo de 32 mil, más de lo que hay: 20 − 32 = −12.', { x: -12, t: 'recibo: sale plata', op: '20 − 32', r: '−12 mil' }, '$20 - 32 = -12$'],
            ['Un saldo negativo se llama «estar en rojo»: le debes 12 mil al banco.', { rojo: 1, t: 'estar en rojo' }],
            ['El banco cobra 3 mil más por eso. Otra resta, desde −12.', { de: -12, x: -15, t: 'cobro del banco', op: '−12 − 3', r: '−15 mil' }, '$-12 - 3 = -15$'],
            ['Llega un pago de 40 mil. Entra plata: se suma desde −15.', { de: -15, x: 25, t: 'pago: entra plata', op: '−15 + 40', r: '25 mil' }, '$-15 + 40 = 25$'],
            ['El saldo final es 25 mil, positivo: queda plata a favor.', { t: 'saldo final: a favor' }, '$20 - 32 - 3 + 40 = 25$'],
          ], 'Escribe con signo menos lo que sale y con más lo que entra, y haz un movimiento a la vez.'),
        xpHaz('casillas', 'Hay 15 mil. Se paga un recibo de 24 mil, cobran 2 mil y luego llegan 20 mil. Pon el saldo tras cada paso.',
          { filas: [{ tex: '$\\text{recibo}$', r: '−9' }, { tex: '$\\text{cobro}$', r: '−11' }, { tex: '$\\text{llegada}$', r: '9' }], fichas: ['−9', '9', '−11', '11', '−13', '31'], pista: 'Cada paso parte del saldo que dejó el anterior.' },
          '$15 - 24 = -9$, luego $-9 - 2 = -11$ y al final $-11 + 20 = 9$.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Mira los **cuatro errores** más comunes con signos. Conocerlos es la mejor forma de no caer.',
          { dib: errores, v: { m1: '−9 + 4 = −13', b1: '−9 + 4 = −5', f1: 0, m2: '−5 − 6 = 1', b2: '−5 − 6 = −11', f2: 0, m3: '3 − (−2) = 1', b3: '3 + 2 = 5', f3: 0, m4: '(−4)·(−2) = −8', b4: '(−4)·(−2) = 8', f4: 0 }, alto: 196 }, [
            ['Error 1: sumar los números sin mirar el signo.', { f1: 1 }],
            ['Subir 4 desde −9 acerca al cero: queda en −5, no en −13.', {}, '$-9 + 4 = -5$'],
            ['Error 2: bajar y que el resultado suba. Desde −5, bajar 6 llega a −11.', { f2: 1 }, '$-5 - 6 = -11$'],
            ['Error 3: restar un negativo como si fuera restar normal.', { f3: 1 }],
            ['Quitar una deuda hace subir: 3 − (−2) es 3 + 2.', {}, '$3 - (-2) = 5$'],
            ['Error 4: en un producto, dos signos menos dan positivo.', { f4: 1 }, '$(-4) \\cdot (-2) = 8$'],
          ], 'Subir acerca al cero desde abajo, bajar aleja, restar un negativo sube y menos por menos da más.'),
        xpHaz('casillas', 'Resuelve sin caer en las trampas.',
          { filas: [{ tex: '$-14 + 6$', r: '−8' }, { tex: '$-7 - 9$', r: '−16' }, { tex: '$(-3) \\cdot (-6)$', r: '18' }], fichas: ['−8', '−20', '−16', '2', '18', '−18'], pista: 'Piensa en la recta: ¿hacia qué lado se mueve? En el producto, cuenta los menos.' },
          '$-14 + 6 = -8$, $-7 - 9 = -16$ y dos menos dan $18$.')]],
    },
    practica: {
      'Paso a paso: ubicar en la recta': ['recta-muda'],
      'Paso a paso: varios cambios seguidos': ['termometro-cambio'],
      'Paso a paso: armar un viaje': ['arma-viaje'],
      'Paso a paso: elegir salto y veces': ['taller-saltos'],
      'Paso a paso: producto y suma': ['signos-condiciones'],
      'Paso a paso: una cuenta de banco': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'La recta y los signos, subir y bajar, dos signos juntos, multiplicar, producto y suma, y la plata paso a paso.',
  });

  // ============================================================================================ 2 · fracciones con barras
  const repartir = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    [60, 170, 280].forEach(x => { h += K.f(v.p, K.c(x, 128, 44, 'fn')); });
    for (let i = 0; i < 12; i++) {
      const m = clip(v.m * 12 - i), k = i % 3, j = Math.floor(i / 3);
      const x = K.lerp(95 + (i % 6) * 30, [60, 170, 280][k] - 13 + (j % 2) * 26, m), y = K.lerp(42 + Math.floor(i / 6) * 26, 115 + Math.floor(j / 2) * 26, m);
      h += K.c(x, y, 10, 'fg');
    }
    return h + K.t(170, 196, v.r, 'b tg');
  };
  const cinta = (v, K) => {
    const X = cm => 20 + cm * 15, c = ent(v.c), k = ent(v.k);
    let h = K.t(170, 30, v.t, 'ta') + K.r(20, 60, 300, 38, 'fc', 4) + K.r(20, 60, 60 * v.k, 38, 'fa', 4);
    for (let i = 1; i <= c && i <= 4; i++) h += K.l(X(4 * i), 52, X(4 * i), 106, 'lg gr') + K.t(X(4 * i), 122, `${4 * i}`, 's tg');
    h += K.t(20, 122, '0', 's tm') + K.t(328, 122, '20 cm', 's tm', 'end');
    if (c >= 4) for (let i = 0; i < 5; i++) h += K.t(X(4 * i + 2), 84, '4 cm', i < k ? 's ta' : 's tm');
    return h + K.t(170, 158, v.r, 'b');
  };
  const simplifica = (v, K) => {
    const n = ent(v.n);
    let h = K.t(170, 24, v.t, 'ta') + K.r(30, 46, 280, 46, 'fc', 3) + K.r(30, 46, 120, 46, 'fa', 3);
    for (let i = 1; i < n; i++) h += K.l(30 + 280 * i / n, 46, 30 + 280 * i / n, 92, 'lm');
    h += K.l(150, 38, 150, 100, 'la d') + K.t(90, 116, 'lo pintado', 's ta');
    return h + K.t(170, 150, v.fr, 'B ta') + K.t(170, 180, v.r, 'tg');
  };
  const comun = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    [[40, 2 / 5, 5, 'fa', v.f1], [92, 1 / 3, 3, 'fg', v.f2]].forEach(([y, f, n, tono, fr]) => {
      h += K.r(20, y, 240, 30, 'fc', 3) + K.r(20, y, 240 * f, 30, tono, 3);
      for (let i = 1; i < n; i++) h += K.f(1 - v.d, K.l(20 + 240 * i / n, y, 20 + 240 * i / n, y + 30, ''));
      for (let i = 1; i < 15; i++) h += K.f(v.d, K.l(20 + 16 * i, y, 20 + 16 * i, y + 30, 'lm'));
      h += K.t(300, y + 21, fr, 'b');
    });
    return h + K.t(170, 154, v.l1, 's ta') + K.t(170, 176, v.l2, 's tg');
  };
  const enMedio = (v, K) => {
    const X = u => 20 + 300 * u, y = 102;
    let h = K.t(170, 24, v.t, 'ta') + K.l(20, y, 320, y, 'lm') + K.l(20, y - 9, 20, y + 9, '') + K.l(320, y - 9, 320, y + 9, '') + K.t(20, y + 26, '0', 's tm') + K.t(320, y + 26, '1', 's tm');
    for (let i = 1; i < 6; i++) h += K.f(v.s, K.l(X(i / 6), y - 8, X(i / 6), y + 8, 'lm'));
    for (let i = 1; i < 12; i += 2) h += K.f(v.d, K.l(X(i / 12), y - 5, X(i / 12), y + 5, 'lm'));
    h += K.c(X(1 / 2), y, 5, 'fA') + K.c(X(2 / 3), y, 5, 'fA') + K.l(X(1 / 2), 76, X(1 / 2), y - 6, 'la d') + K.l(X(2 / 3), 76, X(2 / 3), y - 6, 'la d');
    h += K.t(X(1 / 2) - 6, 68, v.l1, 'ta') + K.t(X(2 / 3) + 6, 68, v.l2, 'ta');
    h += K.f(v.p, K.c(X(7 / 12), y, 6, 'fG') + K.l(X(7 / 12), y + 8, X(7 / 12), y + 24, 'lg') + K.t(X(7 / 12), y + 42, '7/12', 'b tg'));
    return h + K.t(170, 178, v.r, '');
  };
  const tanque = (v, K) => {
    const Y = u => 188 - 168 * u;
    let h = K.r(40, 20, 72, 168, 'fc', 6) + K.r(40, Y(v.h), 72, 168 * v.h, 'fa', 6);
    for (let i = 1; i < 12; i++) h += K.f(v.d, K.l(40, Y(i / 12), 112, Y(i / 12), 'lm'));
    h += K.f(v.u, K.r(38, Y(5 / 6), 76, 168 * (5 / 6 - 1 / 4), 'fg d', 4));
    h += K.t(120, Y(5 / 6) + 4, '5/6', 's ta', 'start') + K.t(120, Y(1 / 4) + 4, '1/4', 's tm', 'start');
    return h + K.t(244, 56, v.a, 'ta') + K.t(244, 104, v.b, '') + K.t(244, 152, v.c, 'tg');
  };
  const huerta = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    for (let f = 0; f < 3; f++) for (let c = 0; c < 5; c++) {
      h += K.r(61 + c * 44, 35 + f * 30, 42, 28, 'fc', 4);
      if (c < 3) h += K.f(v.a, K.r(61 + c * 44, 35 + f * 30, 42, 28, 'fa', 4));
      if (c < 3 && f === 0) h += K.f(v.b, K.r(61 + c * 44, 35 + f * 30, 42, 28, 'fG', 4));
    }
    return h + K.t(170, 150, v.r1, '') + K.t(170, 178, v.r2, 'b tg');
  };
  const sueldo = (v, K) => {
    let h = K.t(170, 18, 'sueldo: 900 mil', 'ta') + K.r(20, 50, 300, 40, 'fc', 3);
    [[v.a, 20, 100, 'fa', 'transporte', '300 mil'], [v.b, 120, 60, 'fg', 'mercado', '180 mil'], [v.c, 180, 140, 'fo', 'queda', '420 mil']].forEach(([f, x, w, tono, n, val]) => {
      h += K.f(f, K.r(x, 50, w, 40, tono, 3) + K.t(x + w / 2, 40, n, 's') + K.t(x + w / 2, 110, val, 's'));
    });
    return h + K.t(170, 148, v.r1, '') + K.t(170, 176, v.r2, 'tg');
  };

  xpDetalla('icf-ma-base-2', {
    antes: [
      ['Desde cero: repartir en partes iguales',
        xpMira('dibujo', 'Empecemos desde cero con una idea que las fracciones usan todo el tiempo: **repartir** en partes iguales.',
          { dib: repartir, v: { p: 0, m: 0, t: '12 arepas', r: '' }, alto: 206 }, [
            ['Aquí hay 12 arepas. Cada círculo es una arepa completa.', {}, '$12$'],
            ['Queremos dárselas a 3 personas, todas con la misma cantidad.', { p: 1, t: '3 platos iguales' }],
            ['Se entregan de a una, por turnos, hasta que no quede ninguna.', { m: 1, t: 'repartiendo por turnos' }],
            ['Cada plato queda con 4. Eso se escribe 12 ÷ 3 = 4.', { r: '12 ÷ 3 = 4' }, '$12 \\div 3 = 4$'],
            ['El signo ÷ se lee «dividido entre». Dividir es repartir en partes iguales.', { t: '÷ es «dividido entre»' }],
            ['Para comprobar: 3 platos de 4 son 3 · 4, que vuelve a dar 12.', { r: '3 · 4 = 12' }, '$3 \\cdot 4 = 12$'],
          ], 'Dividir es repartir en partes iguales: el total entre el número de partes dice cuánto vale cada una.'),
        xpHaz('casillas', 'Haz cada reparto: cuánto le toca a cada parte.',
          { filas: [{ tex: '$20 \\div 4$', r: '5' }, { tex: '$18 \\div 6$', r: '3' }, { tex: '$35 \\div 5$', r: '7' }], fichas: ['5', '16', '3', '12', '7', '30'], pista: 'Piensa: ¿cuántas veces cabe el segundo número en el primero?' },
          '$20 \\div 4 = 5$, porque $4 \\cdot 5 = 20$.')],
    ],
    luego: {
      'Desde cero: qué es una fracción': [['Paso a paso: cortar en partes iguales',
        xpMira('dibujo', 'Partamos una cinta de **20 cm** en 5 partes iguales. El signo cm se lee «centímetros» y mide largos.',
          { dib: cinta, v: { c: 0, k: 0, t: 'una cinta de 20 cm', r: '' }, alto: 172 }, [
            ['Según las partes se llaman: medios son 2, tercios 3, cuartos 4 y quintos 5.', { t: 'la queremos en quintos' }],
            ['Primero, cuánto mide cada parte: se reparten 20 cm entre 5.', { r: '20 ÷ 5 = 4 cm cada parte' }, '$20 \\div 5 = 4$'],
            ['El primer corte va a 4 cm de la punta, donde termina la primera parte.', { c: 1, r: 'primer corte: 4 cm' }],
            ['Los demás cortes se hallan sumando de a 4: 8, 12 y 16.', { c: 4, r: 'cortes: 4, 8, 12 y 16' }, '$4, \\; 8, \\; 12, \\; 16$'],
            ['Son 4 cortes para 5 partes: siempre hay un corte menos que partes.', { t: '5 partes iguales' }],
            ['Tres quintos son tres de esas partes: 4 + 4 + 4 son 12 cm.', { k: 3, r: '3/5 de la cinta = 12 cm' }, '$3 \\cdot 4 = 12$'],
          ], 'Divide el largo entre las partes: esa es la medida de cada una. Los cortes van sumando esa medida.'),
        xpHaz('fichas', 'Una cinta de **21 cm** se parte en **tercios**. Pon en qué centímetro va cada corte.',
          { slots: [{ x: 100, y: 28, w: 80, et: 'primer corte' }, { x: 240, y: 28, w: 80, et: 'segundo corte' }], fichas: ['3 cm', '7 cm', '10 cm', '14 cm', '18 cm'], meta: ['7 cm', '14 cm'], alto: 84, pista: 'Primero halla cuánto mide un tercio: reparte 21 entre 3.' },
          '$21 \\div 3 = 7$: los cortes van en 7 y en 14 cm.')]],
      'La misma cantidad': [['Paso a paso: simplificar y agrandar',
        xpMira('dibujo', 'Fracciones que valen lo mismo se llaman **equivalentes**. Reto: una igual a 6/14, pero con **más de 14** partes.',
          { dib: simplifica, v: { n: 14, fr: '6/14', t: 'seis de catorce partes', r: '' }, alto: 194 }, [
            ['Primero simplifica: dividir arriba y abajo entre el mismo número.', { r: 'simplificar: usar menos partes' }],
            ['6 y 14 se dividen entre 2. Queda 3/7: lo pintado no cambia.', { n: 7, fr: '3/7', t: 'pedazos más grandes', r: '6 ÷ 2 = 3 y 14 ÷ 2 = 7' }, '$\\tfrac{6}{14} = \\tfrac37$'],
            ['Ya no se puede más: ningún número mayor que 1 divide a 3 y a 7.', { r: '3/7 es la más sencilla' }],
            ['Ahora agranda: multiplica arriba y abajo por 3. Queda 9/21.', { n: 21, fr: '9/21', t: 'pedazos más pequeños', r: '3 · 3 = 9 y 7 · 3 = 21' }, '$\\tfrac37 = \\tfrac{9}{21}$'],
            ['9/21 mide igual que 6/14 y tiene más de 14 partes: sirve.', { r: 'sirve: 21 es más que 14' }, '$\\tfrac{6}{14} = \\tfrac{9}{21}$'],
          ], 'Simplifica primero y después multiplica arriba y abajo por un mismo número hasta tener las partes que piden.'),
        xpHaz('casillas', 'Busca la fracción equivalente que pide cada renglón.',
          { filas: [{ tex: '$\\tfrac{8}{14} \\text{ más sencilla}$', r: '4/7' }, { tex: '$\\tfrac56 \\text{ en 18 partes}$', r: '15/18' }], fichas: ['4/7', '2/3', '15/18', '5/18', '6/7', '17/18'], pista: 'En la primera divide arriba y abajo. En la segunda mira por cuánto se multiplica el 6 para dar 18.' },
          '$\\tfrac{8}{14}$ entre 2 es $\\tfrac47$; $\\tfrac56$ por 3 es $\\tfrac{15}{18}$.')]],
      'Pedazos del mismo tamaño': [['Paso a paso: hallar el pedazo común',
        xpMira('dibujo', '¿En qué pedazos hay que cortar? Se busca un número de partes que **sirva para las dos** fracciones.',
          { dib: comun, v: { d: 0, f1: '2/5', f2: '1/3', t: '¿cuál es mayor: 2/5 o 1/3?', l1: '', l2: '' }, alto: 190 }, [
            ['Cuenta de 5 en 5: 5, 10, 15. Esos cortes sirven para los quintos.', { l1: 'de 5 en 5: 5, 10, 15' }],
            ['Cuenta de 3 en 3: 3, 6, 9, 12, 15. Esos sirven para los tercios.', { l2: 'de 3 en 3: 3, 6, 9, 12, 15' }],
            ['El primer número que sale en las dos listas es 15: cortamos en quinceavos.', { d: 1, t: 'las dos en quinceavos' }, '$15$'],
            ['Cada quinto se vuelve 3 quinceavos. Entonces 2/5 son 6/15.', { f1: '6/15' }, '$\\tfrac25 = \\tfrac{6}{15}$'],
            ['Cada tercio se vuelve 5 quinceavos. Entonces 1/3 son 5/15.', { f2: '5/15' }, '$\\tfrac13 = \\tfrac{5}{15}$'],
            ['Con pedazos iguales se cuenta: 6 es más que 5, así que 2/5 es mayor.', { t: '2/5 es mayor que 1/3' }, '$\\tfrac{6}{15} > \\tfrac{5}{15}$'],
          ], 'El pedazo común es el primer número que sale al contar de a un denominador y de a el otro.'),
        xpHaz('casillas', 'Pon el **primer** número de partes que sirve para las dos clases de pedazos.',
          { filas: [{ tex: '$\\text{sextos y novenos}$', r: '18' }, { tex: '$\\text{medios y quintos}$', r: '10' }], fichas: ['18', '24', '10', '7', '20', '9'], pista: 'Cuenta de a uno y de a otro hasta que un número se repita.' },
          'De 6 en 6 y de 9 en 9, el primero que coincide es 18.')],
      ['Paso a paso: una fracción en medio',
        xpMira('dibujo', 'Reto: encontrar una fracción que quede **entre** 1/2 y 2/3. En la recta se ve muy bien.',
          { dib: enMedio, v: { s: 0, d: 0, p: 0, l1: '1/2', l2: '2/3', t: '¿qué hay entre 1/2 y 2/3?', r: '' }, alto: 192 }, [
            ['Pasamos las dos a sextos: 1/2 son 3/6 y 2/3 son 4/6.', { s: 1, l1: '3/6', l2: '4/6' }, '$\\tfrac36 \\text{ y } \\tfrac46$'],
            ['Entre 3 y 4 sextos no cabe ningún sexto: son vecinos.', { r: 'vecinos: no hay sitio' }],
            ['Cortamos cada sexto en dos y salen doceavos: 6/12 y 8/12.', { d: 1, l1: '6/12', l2: '8/12', r: 'ahora son doceavos' }, '$\\tfrac{6}{12} \\text{ y } \\tfrac{8}{12}$'],
            ['Entre 6 y 8 está el 7: la fracción 7/12 queda en medio.', { p: 1, r: 'entre 6 y 8 está el 7' }, '$\\tfrac{6}{12} < \\tfrac{7}{12} < \\tfrac{8}{12}$'],
            ['Regla: si quedan vecinas, usa el doble de partes y vuelve a mirar.', { r: 'vecinas: doble de partes' }],
          ], 'Pasa las dos a pedazos del mismo tamaño; si son vecinas, corta más fino hasta que quepa una en medio.'),
        xpHaz('barras', 'Corta la barra en **octavos** y toma una fracción que quede entre $\\tfrac14$ y $\\tfrac12$.', { meta: [3, 8], d: 4, cortar: true, dpide: 8 },
          'En octavos, $\\tfrac14 = \\tfrac28$ y $\\tfrac12 = \\tfrac48$: en medio queda $\\tfrac38$.')],
      ['Paso a paso: restar pedazos',
        xpMira('dibujo', '**Restar** fracciones es ver cuánto salió. Un tanque estaba lleno hasta 5/6 y después de usarlo quedó en 1/4.',
          { dib: tanque, v: { h: 5 / 6, d: 0, u: 0, a: 'antes: 5/6', b: '', c: '' }, alto: 200 }, [
            ['Al principio el agua llega a 5/6 de la altura del tanque.', {}, '$\\tfrac56$'],
            ['Después de usar agua, el nivel baja y queda en 1/4.', { h: 0.25, u: 1, b: 'quedó: 1/4' }, '$\\tfrac14$'],
            ['Lo usado es lo de antes menos lo que quedó: 5/6 − 1/4.', { c: 'usado: ¿cuánto?' }, '$\\tfrac56 - \\tfrac14$'],
            ['Sextos y cuartos no miden igual. Pasamos los dos a doceavos.', { d: 1, a: 'antes: 10/12', b: 'quedó: 3/12' }, '$\\tfrac56 = \\tfrac{10}{12}, \\; \\tfrac14 = \\tfrac{3}{12}$'],
            ['Se restan los de arriba: 10 − 3 = 7. El 12 de abajo no cambia.', { c: 'usado: 7/12' }, '$\\tfrac{10}{12} - \\tfrac{3}{12} = \\tfrac{7}{12}$'],
            ['Comprueba juntando: 7/12 usados más 3/12 que quedan son 10/12.', {}, '$\\tfrac{7}{12} + \\tfrac{3}{12} = \\tfrac{10}{12}$'],
          ], 'Para restar, pasa a pedazos del mismo tamaño y resta solo los de arriba; el de abajo no cambia.'),
        xpHaz('barras', 'Una jarra estaba llena hasta $\\tfrac23$ y quedó en $\\tfrac16$. Corta la barra y marca la parte que se sirvió.', { meta: [1, 2], d: 3, cortar: true },
          '$\\tfrac46 - \\tfrac16 = \\tfrac36$, que es la mitad de la jarra.')]],
      'La fracción de una cantidad': [['Paso a paso: la parte de una parte',
        xpMira('dibujo', 'Ahora una fracción **de otra** fracción, en un terreno. Las flores ocupan 3/5 y un tercio de las flores son rosas.',
          { dib: huerta, v: { a: 0, b: 0, t: 'terreno: 15 casillas iguales', r1: '', r2: '' }, alto: 192 }, [
            ['El terreno tiene 5 columnas y 3 filas: 15 casillas iguales.', {}, '$5 \\cdot 3 = 15$'],
            ['Las flores ocupan 3/5: son 3 de las 5 columnas, o sea 9 casillas.', { a: 1, r1: 'flores: 3 columnas, 9 casillas' }, '$\\tfrac35 \\text{ de } 15 = 9$'],
            ['Las rosas son un tercio de las flores. Ojo: de las flores, no del terreno.', { r1: 'rosas: 1/3 de las flores' }],
            ['La zona de flores tiene 3 filas iguales. Un tercio es una fila.', { b: 1, r1: 'una fila de las flores' }],
            ['Las rosas son 3 casillas de 15: eso es 1/5 de todo el terreno.', { r2: '3/15 = 1/5 del terreno' }, '$\\tfrac{3}{15} = \\tfrac15$'],
            ['Atajo: se multiplica arriba con arriba y abajo con abajo.', { r2: '1/3 · 3/5 = 3/15' }, '$\\tfrac13 \\cdot \\tfrac35 = \\tfrac{3}{15}$'],
          ], 'La parte de una parte se saca de la primera zona, no del total. En números, las fracciones se multiplican.'),
        xpHaz('rejilla', 'Hay 20 casillas. Se siembran $\\tfrac45$ y, **de lo sembrado**, $\\tfrac14$ es cilantro. Pinta las casillas de cilantro.',
          { f: 4, c: 5, cumple: c => c.filter(x => x === 1).length === 4, sol: [0, 1, 2, 3], lee: c => `$\\text{pintadas: } ${c.filter(x => x === 1).length}$`, pista: 'Primero halla cuántas casillas se sembraron; después toma la cuarta parte de esas.' },
          'Sembradas: $\\tfrac45 \\text{ de } 20 = 16$. Cilantro: $\\tfrac14 \\text{ de } 16 = 4$.')]],
      'Más difícil: la parte de lo que quedó': [['Paso a paso: dos gastos del total',
        xpMira('dibujo', 'Hay que **leer bien** de qué se saca cada fracción. Aquí las dos se sacan del sueldo completo.',
          { dib: sueldo, v: { a: 0, b: 0, c: 0, r1: '1/3 y 1/5, las dos del sueldo', r2: '' }, alto: 190 }, [
            ['De 900 mil, un tercio va a transporte y un quinto del sueldo, a mercado.', {}],
            ['Un tercio: 900 repartido entre 3 da 300 mil.', { a: 1, r2: '900 ÷ 3 = 300' }, '$900 \\div 3 = 300$'],
            ['Un quinto: 900 repartido entre 5 da 180 mil.', { b: 1, r2: '900 ÷ 5 = 180' }, '$900 \\div 5 = 180$'],
            ['Si fueran dos quintos, serían dos de esas partes: 360 mil.', { r2: 'dos quintos: 2 · 180 = 360' }, '$2 \\cdot 180 = 360$'],
            ['Lo que queda es el sueldo menos los dos gastos: 420 mil.', { c: 1, r1: 'queda lo demás', r2: '900 − 300 − 180 = 420' }, '$900 - 300 - 180 = 420$'],
            ['Si dijera «un quinto de lo que queda» tras el transporte, sería de 600.', { r1: 'otra pregunta, otra cuenta', r2: '600 ÷ 5 = 120' }, '$600 \\div 5 = 120$'],
          ], '«Del sueldo» se saca del total; «de lo que queda» se saca de lo que sobró. Lee eso antes de calcular.'),
        xpHaz('casillas', 'De 800 mil, $\\tfrac{3}{10}$ del total son arriendo y $\\tfrac18$ del total, servicios. Pon cada valor y lo que queda.',
          { filas: [{ tex: '$\\text{arriendo}$', r: '240 mil' }, { tex: '$\\text{servicios}$', r: '100 mil' }, { tex: '$\\text{queda}$', r: '460 mil' }], fichas: ['240 mil', '80 mil', '100 mil', '70 mil', '460 mil', '560 mil'], pista: 'Divide el total entre el número de abajo y multiplica por el de arriba.' },
          '$800 \\div 10 \\cdot 3 = 240$, $800 \\div 8 = 100$ y quedan $460$ mil.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Mira los **cuatro errores** más comunes con fracciones, para que no te pasen.',
          { dib: errores, v: { m1: '1/5 + 2/5 = 3/10', b1: '1/5 + 2/5 = 3/5', f1: 0, m2: '1/8 más que 1/3', b2: '1/3 más que 1/8', f2: 0, m3: '1/2 + 2/5 = 3/7', b3: '5/10 + 4/10', f3: 0, m4: '2/3 = 4/5', b4: '2/3 = 4/6', f4: 0 }, alto: 196 }, [
            ['Error 1: al sumar pedazos iguales, sumar también los de abajo.', { f1: 1 }],
            ['Un quinto más dos quintos son tres quintos. El pedazo sigue igual.', {}, '$\\tfrac15 + \\tfrac25 = \\tfrac35$'],
            ['Error 2: creer que 1/8 es mayor porque 8 es mayor que 3.', { f2: 1 }],
            ['Partir en más partes deja pedazos más pequeños.', {}, '$\\tfrac18 < \\tfrac13$'],
            ['Error 3: sumar pedazos de distinto tamaño. Primero van a décimos: 9/10.', { f3: 1 }, '$\\tfrac{5}{10} + \\tfrac{4}{10} = \\tfrac{9}{10}$'],
            ['Error 4: sumar 2 arriba y abajo. Para no cambiar el valor se multiplica.', { f4: 1 }, '$\\tfrac{2 \\cdot 2}{3 \\cdot 2} = \\tfrac46$'],
          ], 'Pedazos iguales antes de sumar; abajo no se suma; y para una equivalente se multiplica o divide, nunca se suma.'),
        xpHaz('casillas', 'Suma sin caer en las trampas.',
          { filas: [{ tex: '$\\tfrac27 + \\tfrac37$', r: '5/7' }, { tex: '$\\tfrac14 + \\tfrac25$', r: '13/20' }], fichas: ['5/7', '5/14', '13/20', '3/9', '3/20', '6/7'], pista: 'En la segunda, pasa primero las dos a veinteavos.' },
          '$\\tfrac27 + \\tfrac37 = \\tfrac57$ y $\\tfrac{5}{20} + \\tfrac{8}{20} = \\tfrac{13}{20}$.')]],
    },
    practica: {
      'Paso a paso: cortar en partes iguales': ['corta-iguales'],
      'Paso a paso: simplificar y agrandar': ['fraccion-gemela'],
      'Paso a paso: una fracción en medio': ['entre-fracciones'],
      'Paso a paso: restar pedazos': ['resta-falta'],
      'Paso a paso: la parte de una parte': ['parte-de-parte'],
      'Paso a paso: dos gastos del total': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Repartir, cortar en iguales, equivalentes, pedazo común, sumar y restar, parte de una parte y leer de qué se saca.',
  });

  // ============================================================================== 3 · decimales y el porcentaje como factor
  const decimas = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta') + K.r(20, 38, 300, 34, 'fc', 4) + K.r(20, 38, 30 * v.k, 34, 'fa', 4);
    for (let i = 1; i < 10; i++) h += K.f(v.c, K.l(20 + 30 * i, 38, 20 + 30 * i, 72, ''));
    let b = K.r(20, 88, 300, 34, 'fc', 4) + K.r(20, 88, 30 * v.k2, 34, 'fg', 4);
    for (let i = 1; i < 10; i++) b += K.l(20 + 30 * i, 88, 20 + 30 * i, 122, '');
    return h + K.f(v.s, b) + K.t(170, 168, v.n, 'B ta');
  };
  const rectaDec = (v, K) => {
    const X = u => 20 + 300 * u, y = 100;
    let h = K.t(170, 26, v.t, 'ta') + K.l(20, y, 320, y, 'lm');
    for (let i = 0; i <= 20; i++) { const g = i % 2 ? 5 : 9; h += K.l(X(i / 20), y - g, X(i / 20), y + g, 'lm'); }
    h += K.t(20, y + 28, '0', 's tm') + K.t(170, y + 28, '0.5', 's tm') + K.t(320, y + 28, '1', 's tm');
    h += K.f(v.q, K.ar(20, y - 18, X(v.x), y - 18, 'la gr') + K.c(X(v.x), y, 6, 'fA') + K.t(Math.max(46, Math.min(294, X(v.x))), 64, v.l, 'b ta'));
    return h + K.t(170, 172, v.r, 'tg');
  };
  const punto = (v, K) => {
    const d = String(v.d), W = 34, x0 = 170 - d.length * W / 2, p = ent(v.p);
    let h = K.t(170, 28, v.t, 'b ta');
    for (let i = 0; i < d.length; i++) {
      const sobra = i < p - 1 && /^0+$/.test(d.slice(0, i + 1));
      h += K.r(x0 + i * W + 3, 52, 28, 38, sobra ? 'fc d' : 'fa', 6) + K.t(x0 + i * W + 17, 78, d[i], sobra ? 'b tm' : 'b');
    }
    return h + K.c(x0 + v.p * W, 100, 5, 'fG') + K.t(x0 + v.p * W, 122, 'punto', 's tg') + K.t(170, 154, v.r, 'b tg');
  };
  const bloques = (v, K) => {
    const k = ent(v.k);
    let h = K.t(170, 28, v.t, 'ta');
    for (let i = 0; i < 10; i++) h += K.r(21 + 30 * i, 52, 28, 42, i < k ? 'fa' : 'fc', 4);
    h += K.f(v.h, K.r(21 + 30 * k, 52, 14, 42, 'fg', 3));
    for (let i = 0; i < 10; i++) h += K.t(35 + 30 * i, 112, '8', i < k ? 's ta' : 's tm');
    return h + K.t(170, 144, v.r1, '') + K.t(170, 174, v.r2, 'b tg');
  };
  const armar = (v, K) => {
    let h = '';
    [[v.a, 60, '25 %', '100', 'fa'], [v.b, 170, '10 %', '40', 'fg'], [v.c, 280, '1 %', '4', 'fo']].forEach(([f, x, p, n, tono]) => {
      h += K.f(f, K.r(x - 46, 20, 92, 64, tono, 10) + K.t(x, 43, p, '') + K.t(x, 72, n, 'b'));
    });
    h += K.r(20, 108, 300, 26, 'fc', 4) + K.f(v.a, K.r(20, 108, 75, 26, 'fa', 3)) + K.f(v.b, K.r(95, 108, 30, 26, 'fg', 3)) + K.f(v.c, K.r(125, 108, 4, 26, 'fo', 1));
    return h + K.t(20, 152, '0', 's tm', 'start') + K.t(320, 152, 'total: 400', 's tm', 'end') + K.t(170, 180, v.r, 'b tg');
  };
  const cambios = (v, K) => {
    const fil = (y, rot, n, tono) => K.t(72, y + 19, rot, 's', 'end') + K.r(80, y, n * 1.6, 28, tono, 4) + K.t(88 + n * 1.6, y + 19, `${ent(n)}`, 's', 'start');
    return fil(18, 'antes', 100, 'fa') + K.f(v.a, fil(58, 'sube 30 %', 100 + 30 * v.s, 'fg')) + K.f(v.b, fil(98, 'baja 20 %', 130 - 26 * v.u, 'fo')) +
      K.t(170, 154, v.t, 'ta') + K.t(170, 180, v.r, 'b tg');
  };
  const sube = (v, K) => {
    let h = K.t(170, 18, v.t, 'ta') + K.r(20, 54, 240, 38, 'fa', 4) + K.t(140, 78, '900 000', '');
    h += K.f(v.e, K.r(260, 54, 19.2, 38, 'fg', 3) + K.t(284, 44, '+ 72 000', 's tg'));
    h += K.f(v.f, K.t(140, 110, '100 %', 's ta') + K.t(276, 110, '8 %', 's tg'));
    return h + K.t(170, 142, v.r1, '') + K.t(170, 174, v.r2, 'b tg');
  };

  xpDetalla('icf-ma-base-3', {
    antes: [
      ['Desde cero: el punto y las décimas',
        xpMira('dibujo', 'Empecemos desde cero. Un número **decimal** sirve para escribir enteros y pedazos, usando un **punto**.',
          { dib: decimas, v: { c: 0, k: 0, s: 0, k2: 4, t: 'un entero', n: '1' }, alto: 186 }, [
            ['Un entero es una cosa completa. Piensa en una barra de chocolate.', { k: 10 }, '$1$'],
            ['La partimos en 10 trozos iguales. Cada trozo es una décima.', { c: 1, k: 1, t: 'una décima: 1 de 10', n: '1/10' }, '$\\tfrac{1}{10}$'],
            ['Una décima se escribe 0.1: cero enteros, punto y una décima.', { n: '0.1' }, '$\\tfrac{1}{10} = 0.1$'],
            ['Si tomas siete trozos son siete décimas, y se escribe 0.7.', { k: 7, t: 'siete décimas', n: '0.7' }, '$\\tfrac{7}{10} = 0.7$'],
            ['Una barra entera y cuatro décimas de otra se escribe 1.4.', { k: 10, s: 1, t: '1 entero y 4 décimas', n: '1.4' }, '$1 + \\tfrac{4}{10} = 1.4$'],
            ['El punto separa: a la izquierda van los enteros y a la derecha los pedazos.', { t: 'enteros . pedazos' }],
            ['En muchos cuadernos se usa coma, 1,4. Aquí escribimos punto: 1.4.', { t: 'coma o punto: lo mismo' }],
          ], 'A la izquierda del punto van los enteros; la primera cifra a la derecha cuenta décimas.'),
        xpHaz('casillas', 'Escribe cada cantidad como número decimal.',
          { filas: [{ tex: '$\\tfrac{9}{10}$', r: '0.9' }, { tex: '$\\text{2 enteros y 6 décimas}$', r: '2.6' }], fichas: ['0.9', '9.1', '2.6', '0.26', '6.2', '0.09'], pista: 'Los enteros van antes del punto y las décimas justo después.' },
          '$\\tfrac{9}{10} = 0.9$ y dos enteros con seis décimas son $2.6$.')],
    ],
    luego: {
      'Desde cero: décimas y centésimas': [['Paso a paso: decimales en la recta',
        xpMira('dibujo', 'Ubiquemos decimales en una **recta de 0 a 1**. Cada rayita vale 0.05, es decir, cinco centésimas.',
          { dib: rectaDec, v: { x: 0, q: 0, l: '', t: 'cada rayita vale 0.05', r: '' }, alto: 188 }, [
            ['De 0 a 1 hay 20 pasos iguales y cada uno vale 5 centésimas.', { r: '20 pasos de 5 centésimas' }],
            ['0.15 son 15 centésimas. Como 15 ÷ 5 = 3, son 3 rayitas.', { q: 1, x: 0.15, l: '0.15', r: '15 ÷ 5 = 3 rayitas' }, '$15 \\div 5 = 3$'],
            ['0.2 es lo mismo que 0.20, veinte centésimas: 4 rayitas desde el 0.', { x: 0.2, l: '0.2', r: '20 ÷ 5 = 4 rayitas' }, '$0.2 = 0.20$'],
            ['No lo confundas con 0.02: son solo 2 centésimas, casi pegado al 0.', { x: 0.02, l: '0.02', r: 'ni siquiera una rayita' }, '$0.02 < 0.2$'],
            ['Una fracción también cabe: 7/20 son 35 centésimas, 7 rayitas.', { x: 0.35, l: '7/20', r: '35 ÷ 5 = 7 rayitas' }, '$\\tfrac{7}{20} = \\tfrac{35}{100}$'],
            ['Y 9/10 son 90 centésimas: 18 rayitas, muy cerca del 1.', { x: 0.9, l: '9/10', r: '90 ÷ 5 = 18 rayitas' }, '$\\tfrac{9}{10} = 0.90$'],
          ], 'Para ubicar un número, pásalo a centésimas y divide entre 5: así sabes cuántas rayitas hay desde el 0.'),
        xpHaz('dibujo', 'Arrastra el punto por la recta hasta **0.65**. Cada rayita vale 0.05.',
          { dib: (v, K) => rectaDec({ x: v.x, q: 0, l: '', t: 'busca 0.65', r: '' }, K), v: { x: 0 }, metas: { x: 0.65 }, alto: 188,
            manijas: [{ k: 'x', min: 0, max: 1, paso: 0.05, en: v => [20 + 300 * v.x, 100], de: x => (x - 20) / 300 }], dice: v => `Llevas ${Math.round(v.x * 20)} rayitas desde el 0.` },
          '$65 \\div 5 = 13$ rayitas: un poco más allá de la mitad.')]],
      'Correr el punto': [['Paso a paso: hacia dónde y cuánto',
        xpMira('dibujo', 'Dos preguntas bastan para correr el punto: **hacia qué lado** y **cuántos lugares**. Mira cada cifra en su casilla.',
          { dib: punto, v: { d: '0048', p: 1, t: '0.0<tspan>48</tspan> × 100', r: '' }, alto: 168 }, [
            ['Primera pregunta: ¿crece o se achica? Por 100 el número crece.', { r: 'crece' }, '$0.048 \\times 100$'],
            ['Si crece, el punto va a la derecha; si se achica, a la izquierda.', { r: 'va a la derecha' }],
            ['Segunda pregunta: ¿cuántos lugares? Tantos como ceros: el 100 tiene dos.', { r: 'dos lugares' }],
            ['El punto salta dos casillas a la derecha. Los ceros de adelante sobran: 4.8.', { p: 3, r: '= 4.8' }, '$0.048 \\times 100 = 4.8$'],
            ['Otro: 7 por 0.01 se achica. El 7 se puede escribir 007.', { d: '007', p: 3, t: '7 × 0.01', r: 'a la izquierda' }, '$7 \\times 0.01$'],
            ['Corre dos lugares a la izquierda y se rellena con ceros: 0.07.', { p: 1, r: '= 0.07' }, '$7 \\times 0.01 = 0.07$'],
          ], 'Por más de 1 el punto va a la derecha; por 0.1 o 0.01, a la izquierda. Si faltan casillas, se ponen ceros.'),
        xpHaz('casillas', 'Corre el punto: primero decide el lado y después cuenta los lugares.',
          { filas: [{ tex: '$0.093 \\times 100$', r: '9.3' }, { tex: '$64 \\times 0.01$', r: '0.64' }, { tex: '$5.2 \\times 1000$', r: '5200' }], fichas: ['9.3', '0.93', '0.64', '6400', '5200', '520'], pista: 'Por 100 son dos lugares, por 1000 son tres y por 0.01 son dos hacia la izquierda.' },
          '$0.093 \\to 9.3$, $64 \\to 0.64$ y $5.2 \\to 5200$.')]],
      'De cada cien': [['Paso a paso: 10 %, 5 % y 1 %',
        xpMira('dibujo', 'El signo **%** se lee «por ciento»: de cada 100. Con tres piezas fáciles se saca casi cualquier porcentaje de 80 sillas.',
          { dib: bloques, v: { k: 0, h: 0, t: '80 sillas en 10 bloques de 8', r1: '', r2: '' }, alto: 188 }, [
            ['El 10 % es una de 10 partes iguales: 80 ÷ 10 = 8 sillas.', { k: 1, r1: '10 % de 80', r2: '80 ÷ 10 = 8' }, '$10\\,\\% \\text{ de } 80 = 8$'],
            ['El 5 % es la mitad del 10 %: son 4 sillas, medio bloque.', { k: 0, h: 1, r1: '5 %: la mitad del 10 %', r2: '8 ÷ 2 = 4' }, '$5\\,\\% \\text{ de } 80 = 4$'],
            ['Para el 45 % se toman cuatro veces el 10 % y una vez el 5 %.', { k: 4, h: 1, r1: '45 %: cuatro de 10 % y una de 5 %', r2: '' }, '$45 = 4 \\cdot 10 + 5$'],
            ['Cuatro bloques son 32 y medio bloque son 4: en total 36 sillas.', { r2: '32 + 4 = 36 sillas' }, '$4 \\cdot 8 + 4 = 36$'],
            ['El 1 % es una de 100 partes: 80 ÷ 100 = 0.8.', { r1: '1 % de 80', r2: '80 ÷ 100 = 0.8' }, '$1\\,\\% \\text{ de } 80 = 0.8$'],
            ['Por el otro camino sale igual: 45 % es 0.45 y 0.45 · 80 = 36.', { r1: 'comprobación', r2: '0.45 · 80 = 36' }, '$0.45 \\cdot 80 = 36$'],
          ], 'El 10 % es dividir entre 10, el 5 % es su mitad y el 1 % es dividir entre 100. Con ellos se arman los demás.'),
        xpHaz('rejilla', 'En un salón de **40** sillas está ocupado el **25 %**. Pinta las sillas ocupadas.',
          { f: 4, c: 10, cumple: c => c.filter(x => x === 1).length === 10, sol: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], lee: c => `$\\text{pintadas: } ${c.filter(x => x === 1).length}$`, pista: 'Halla el 10 % y el 5 % de 40 y júntalos hasta completar 25 %.' },
          '$10\\,\\%$ son 4 sillas y $5\\,\\%$ son 2: $4 + 4 + 2 = 10$.')],
      ['Paso a paso: armar un porcentaje',
        xpMira('dibujo', 'Un porcentaje se puede **armar con pedazos**. Para el 36 % de 400 juntamos 25 %, 10 % y 1 %.',
          { dib: armar, v: { a: 0, b: 0, c: 0, r: '36 % = 25 % + 10 % + 1 %' }, alto: 192 }, [
            ['Se escogen porcentajes fáciles que juntos den 36 por ciento.', {}, '$25 + 10 + 1 = 36$'],
            ['El 25 % es la cuarta parte: 400 ÷ 4 = 100.', { a: 1, r: '25 %: 400 ÷ 4 = 100' }, '$400 \\div 4 = 100$'],
            ['El 10 % de 400 se halla dividiendo entre 10: son 40.', { b: 1, r: '10 %: 400 ÷ 10 = 40' }, '$400 \\div 10 = 40$'],
            ['El 1 % de 400 se halla dividiendo entre 100: son 4.', { c: 1, r: '1 %: 400 ÷ 100 = 4' }, '$400 \\div 100 = 4$'],
            ['Se juntan las tres cantidades: 100 + 40 + 4 = 144.', { r: '36 % de 400 = 144' }, '$100 + 40 + 4 = 144$'],
            ['50 % es la mitad. El 20 % dobla al 10 % y el 2 % dobla al 1 %.', { r: '20 % de 400: 80   y   2 %: 8' }, '$20\\,\\% = 2 \\cdot 10\\,\\%$'],
          ], 'Calcula el 1 % y el 10 % del total; con ellos, la mitad y el cuarto armas cualquier porcentaje.'),
        xpHaz('fichas', 'El total es **600**. Pon las **tres** cartas que juntas son el **16 %**.',
          { slots: [{ x: 170, y: 40, w: 220, h: 54, n: 3, et: 'tres cartas' }], fichas: ['60', '300', '30', '120', '6', '12'], meta: [['60', '30', '6']], alto: 96, pista: 'Parte el 16 % en 10 %, 5 % y 1 %.' },
          '$60 + 30 + 6 = 96$, que es el $16\\,\\%$ de 600.')]],
      'El porcentaje como factor': [['Paso a paso: dos cambios seguidos',
        xpMira('dibujo', 'Un **factor** es el número por el que se multiplica. ¿Qué pasa si un precio **sube** y después **baja**?',
          { dib: cambios, v: { a: 0, s: 0, b: 0, u: 0, t: 'empezamos con 100', r: '' }, alto: 190 }, [
            ['Con un precio de 100, el resultado se lee directo como porcentaje.', {}, '$100$'],
            ['Sube 30 %: se multiplica por 1.3 y queda en 130.', { a: 1, s: 1, t: 'factor 1.3', r: '100 · 1.3 = 130' }, '$100 \\cdot 1.3 = 130$'],
            ['Ahora baja 20 %. Ese 20 % se saca de 130, no de 100.', { b: 1, t: 'factor 0.8, sobre 130', r: '' }, '$130 \\cdot 0.8$'],
            ['Para 130 · 0.8 haz 130 · 8 = 1 040 y corre un lugar: 104.', { u: 1, r: '130 · 0.8 = 104' }, '$130 \\cdot 0.8 = 104$'],
            ['Los dos factores se pueden juntar: 1.3 · 0.8 = 1.04.', { t: 'los dos factores juntos', r: '1.3 · 0.8 = 1.04' }, '$1.3 \\cdot 0.8 = 1.04$'],
            ['No sirve restar los porcentajes: 30 − 20 daría 110, y es falso.', { t: 'no se restan', r: 'quedan 104, no 110' }, '$104 \\neq 110$'],
          ], 'Cada cambio es un factor y actúa sobre el valor que dejó el anterior: se multiplican, no se suman ni restan.'),
        xpHaz('casillas', 'Un precio de 100 **sube 40 %** y después **baja 50 %**. Pon cuánto vale tras cada cambio.',
          { filas: [{ tex: '$\\text{al subir}$', r: '140' }, { tex: '$\\text{al bajar}$', r: '70' }], fichas: ['140', '60', '70', '90', '40', '50'], pista: 'Primero multiplica 100 por el factor de subida; el segundo factor va sobre ese resultado.' },
          '$100 \\cdot 1.4 = 140$ y $140 \\cdot 0.5 = 70$.')]],
      'Más difícil: volver al precio de antes': [['Paso a paso: calcular un aumento',
        xpMira('dibujo', 'Un **aumento** es lo que se le suma a un precio. Hagamos las cuentas de una bicicleta de 900 000 que sube 8 %.',
          { dib: sube, v: { e: 0, f: 0, t: 'precio de antes', r1: '', r2: '' }, alto: 190 }, [
            ['El precio de antes es el entero, el 100 % de la bicicleta.', {}, '$900\\,000$'],
            ['Primero el 8 % como decimal: el punto corre dos lugares a la izquierda.', { t: '8 % = 0.08', r1: '8 % = 0.08' }, '$8\\,\\% = 0.08$'],
            ['El aumento es 0.08 · 900 000. Piensa en 8 · 9 000 = 72 000.', { e: 1, r1: 'aumento: 0.08 · 900 000', r2: '72 000' }, '$0.08 \\cdot 900\\,000 = 72\\,000$'],
            ['El precio nuevo es el de antes más el aumento: 972 000.', { t: 'precio nuevo', r1: '900 000 + 72 000', r2: '972 000' }, '$900\\,000 + 72\\,000 = 972\\,000$'],
            ['En un solo paso se multiplica por 1.08: el 1 es lo de antes.', { f: 1, r1: '900 000 · 1.08' }, '$900\\,000 \\cdot 1.08 = 972\\,000$'],
            ['Los dos caminos dan igual. Uno sirve para comprobar el otro.', { t: 'dos caminos, un resultado' }],
          ], 'Aumento: porcentaje como decimal por el precio. Precio nuevo: precio más aumento, o precio por 1 más el decimal.'),
        xpHaz('casillas', 'Un computador de 2 500 000 sube 4 %. Completa las cuentas.',
          { filas: [{ tex: '$4\\,\\% \\text{ como decimal}$', r: '0.04' }, { tex: '$\\text{aumento}$', r: '100 000' }, { tex: '$\\text{factor}$', r: '1.04' }, { tex: '$\\text{precio nuevo}$', r: '2 600 000' }], fichas: ['0.04', '0.4', '100 000', '10 000', '1.04', '1.4', '2 600 000'], pista: 'Con una sola cifra el porcentaje lleva un cero después del punto.' },
          '$0.04 \\cdot 2\\,500\\,000 = 100\\,000$ y el precio queda en $2\\,600\\,000$.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Estos son los **cuatro errores** más comunes con porcentajes. Revisa siempre si tu resultado tiene sentido.',
          { dib: errores, v: { m1: '7 % = 0.7', b1: '7 % = 0.07', f1: 0, m2: '600 · 0.9 = 5400', b2: '600 · 0.9 = 540', f2: 0, m3: '40 000 − 10', b3: '40 000 · 0.9', f3: 0, m4: '+10 y −10: 100', b4: 'quedan 99', f4: 0 }, alto: 196 }, [
            ['Error 1: poner mal el punto. El 7 % es 7 centésimas.', { f1: 1 }, '$7\\,\\% = 0.07$'],
            ['Error 2: multiplicar por menos de 1 y que el número crezca.', { f2: 1 }],
            ['Piensa 6 · 90 = 540. Tiene que dar menos que 600.', {}, '$600 \\cdot 0.9 = 540$'],
            ['Error 3: restar el porcentaje como si fueran pesos.', { f3: 1 }],
            ['Un descuento del 10 % es pagar el 90 %: quedan 36 000.', {}, '$40\\,000 \\cdot 0.9 = 36\\,000$'],
            ['Error 4: creer que subir 10 % y bajar 10 % deja todo igual.', { f4: 1 }],
            ['De 100 pasas a 110, y el 10 % de 110 es 11: quedan 99.', {}, '$110 \\cdot 0.9 = 99$'],
          ], 'El porcentaje es un decimal de centésimas; bajar siempre achica; y subir y bajar lo mismo no se cancela.'),
        xpHaz('casillas', 'Resuelve sin caer en las trampas.',
          { filas: [{ tex: '$700 \\cdot 0.6$', r: '420' }, { tex: '$3\\,\\% \\text{ como decimal}$', r: '0.03' }, { tex: '$600 \\text{ menos el } 5\\,\\%$', r: '570' }], fichas: ['420', '4200', '0.03', '0.3', '570', '595'], pista: 'Por menos de 1 el número se achica. Quitar el 5 % es quedarse con el 95 %.' },
          '$700 \\cdot 0.6 = 420$, $3\\,\\% = 0.03$ y $600 \\cdot 0.95 = 570$.')]],
    },
    practica: {
      'Paso a paso: decimales en la recta': ['cuelga-decimales'],
      'Paso a paso: hacia dónde y cuánto': ['corre-coma'],
      'Paso a paso: 10 %, 5 % y 1 %': ['rejilla-otra'],
      'Paso a paso: armar un porcentaje': ['pedazos-porciento'],
      'Paso a paso: dos cambios seguidos': ['factor-final'],
      'Paso a paso: calcular un aumento': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Décimas y centésimas, correr el punto, porcentajes por piezas, factores seguidos, aumentos y volver atrás.',
  });

  // ================================================================================= 4 · orden de operaciones y despeje
  const signos = (v, K) => {
    const f = ent(v.f), c = ent(v.c), a = ent(v.a), q = ent(v.q);
    let h = K.t(170, 28, v.t, 'b ta');
    for (let i = 0; i < f; i++) for (let j = 0; j < c; j++) {
      const k = i * c + j, fuera = k >= f * c - q;
      h += K.c(170 - (c - 1) * 15 + j * 30, 54 + i * 26, 10, fuera ? 'fc d' : k < a ? 'fa' : 'fg');
    }
    return h + K.t(170, 192, v.r, 'b tg');
  };
  const parentesis = (v, K) => {
    const X = i => 50 + 40 * i, s = ['3', '+', '5', '·', '4', '−', '2'];
    let h = K.t(170, 28, v.t, 'ta') + K.f(v.p, K.r(X(v.a) - 19, 58, X(v.b) - X(v.a) + 38, 44, 'fa', 10));
    s.forEach((t, i) => { h += K.t(X(i), 87, t, 'b'); });
    h += K.f(v.p, K.t(X(v.a) - 14, 86, '(', 'b ta') + K.t(X(v.b) + 14, 86, ')', 'b ta'));
    return h + K.t(170, 136, v.r, '') + K.t(170, 170, v.s, 'b tg');
  };
  const cadenaX = (v, K) => {
    const F = [['Pedro', 'x', '1'], ['Rosa', 'x + 7', '8'], ['Tomás', '2(x + 7)', '16'], ['Uma', '2(x + 7) − 5', '11']];
    let h = '';
    F.forEach(([n, e, val], i) => {
      const y = 10 + i * 42;
      h += K.f(clip(v.n - i), caja(K, 14, y, 84, 32, n, 'fc') + caja(K, 108, y, 154, 32, e, i % 2 ? 'fg' : 'fa', 'b') + K.f(v.p, K.t(304, y + 22, `= ${val}`, 'b to')));
    });
    return h + K.f(v.p, K.t(304, 192, 'si x = 1', 's to')) + K.f(v.w, K.t(138, 192, '2x + 7 dobla solo la x', 's tf'));
  };
  const maquina = (v, K) => {
    const y = 64;
    return K.t(170, 18, v.t, 'ta') + K.c(34, y, 22, 'fc') + K.t(34, y + 6, v.e, 'b ta') + K.t(34, y + 40, 'entra', 's tm') +
      K.l(56, y, 84, y, 'lm') + caja(K, 84, y - 22, 66, 44, v.m1, 'fa', 'b') + K.l(150, y, 180, y, 'lm') + caja(K, 180, y - 22, 66, 44, v.m2, 'fg', 'b') +
      K.l(246, y, 280, y, 'lm') + K.c(302, y, 22, 'fc') + K.t(302, y + 6, v.s, 'b tg') + K.t(302, y + 40, 'sale', 's tm') + K.t(170, 132, v.r, 'b');
  };
  const balanza = (v, K) => {
    const g = (v.g || 0) * 14, yl = 78 + g, yr = 78 - g;
    return K.t(170, 24, v.t, 'ta') + K.p([[154, 142], [186, 142], [170, 82]], 'fa') + K.l(70, yl, 270, yr, 'la gr') +
      K.l(70, yl, 70, yl + 10, 'lm') + caja(K, 18, yl + 10, 104, 32, v.L, 'fc', 'b') + K.l(270, yr, 270, yr + 10, 'lm') + caja(K, 218, yr + 10, 104, 32, v.R, 'fc', 'b') +
      K.t(170, 170, Math.abs(v.g || 0) > 0.5 ? 'se inclinó' : 'derecha', Math.abs(v.g || 0) > 0.5 ? 'tf' : 'to');
  };
  const renglones = (v, K) => {
    const R = [['7x − 4 = 3x + 20', ''], ['4x − 4 = 20', '− 3x'], ['4x = 24', '+ 4'], ['x = 6', '÷ 4']];
    let h = '';
    R.forEach(([e, op], i) => {
      const y = 14 + i * 42;
      h += K.f(clip(v.n - i), caja(K, 40, y, 188, 30, e, i === 3 ? 'fo' : 'fa', 'b'));
      if (i) h += K.f(clip(v.o - i + 1), caja(K, 252, y - 6, 70, 30, op, 'fg', 'b'));
    });
    return h + K.t(287, 24, 'se hace', 's tm') + K.t(170, 198, v.k, 'tg');
  };
  const plan = (v, K) => {
    let h = K.r(20, 40, 300, 32, 'fc', 3) + K.f(v.a, K.r(20, 40, 204.5, 32, 'fa', 3) + K.t(122, 30, 'fijo: 15 000', 's ta'));
    for (let i = 0; i < 14; i++) h += K.f(v.b, K.r(224.5 + i * 6.8, 40, 5.8, 32, 'fg', 1));
    h += K.f(v.b, K.t(272, 30, '500 · g', 's tg')) + K.cota(20, 82, 320, 82, 'total: 22 000');
    return h + K.t(170, 128, v.l1, '') + K.t(170, 156, v.l2, 'ta') + K.t(170, 184, v.l3, 'b tg');
  };

  xpDetalla('icf-ma-base-4', {
    antes: [
      ['Desde cero: los signos de una cuenta',
        xpMira('dibujo', 'Empecemos desde cero: antes de las letras, hay que saber qué pide cada **signo** de una cuenta.',
          { dib: signos, v: { f: 1, c: 6, a: 4, q: 0, t: '4 + 2', r: '6' }, alto: 204 }, [
            ['El signo + junta: 4 bolitas y 2 bolitas son 6.', {}, '$4 + 2 = 6$'],
            ['El signo − quita: de 6 se van 5 y queda 1.', { a: 6, q: 5, t: '6 − 5', r: '1' }, '$6 - 5 = 1$'],
            ['El punto · significa «por», igual que ×: 3 filas de 4 son 12.', { f: 3, c: 4, a: 12, q: 0, t: '3 · 4', r: '12' }, '$3 \\cdot 4 = 12$'],
            ['El signo ÷ reparte: 12 en 2 filas iguales son 6 en cada una.', { f: 2, c: 6, t: '12 ÷ 2', r: '6 en cada fila' }, '$12 \\div 2 = 6$'],
            ['El paréntesis ( ) encierra lo que se hace primero.', { f: 3, c: 4, a: 8, t: '(2 + 1) · 4', r: '3 · 4 = 12' }, '$(2 + 1) \\cdot 4 = 12$'],
            ['El numerito de arriba es una potencia: 5² es 5 · 5.', { f: 5, c: 5, a: 25, t: '5²', r: '5 · 5 = 25' }, '$5^2 = 25$'],
            ['Una raya de fracción, como 10/2, también quiere decir dividir.', { f: 2, c: 5, a: 10, t: '10/2', r: '10 ÷ 2 = 5' }, '$\\tfrac{10}{2} = 5$'],
          ], 'Más junta, menos quita, el punto repite, ÷ reparte, el paréntesis manda y la potencia repite un producto.'),
        xpHaz('casillas', 'Calcula cada cuenta según su signo.',
          { filas: [{ tex: '$7 \\cdot 3$', r: '21' }, { tex: '$36 \\div 4$', r: '9' }, { tex: '$6^2$', r: '36' }], fichas: ['21', '10', '9', '32', '36', '12'], pista: 'La potencia no es multiplicar por 2: es multiplicar el 6 por sí mismo.' },
          '$7 \\cdot 3 = 21$, $36 \\div 4 = 9$ y $6^2 = 6 \\cdot 6 = 36$.')],
    ],
    luego: {
      'La cuenta por capas': [['Paso a paso: dónde va el paréntesis',
        xpMira('dibujo', 'Con los mismos números, mover el **paréntesis** cambia el resultado. Reto: que 3 + 5 · 4 − 2 dé **30**.',
          { dib: parentesis, v: { p: 0, a: 0, b: 2, t: 'sin paréntesis', r: '', s: '' }, alto: 186 }, [
            ['Sin paréntesis va primero 5 · 4 = 20. Luego 3 + 20 − 2.', { r: '3 + 20 − 2' }, '$3 + 5 \\cdot 4 - 2$'],
            ['Eso da 21 y queremos 30. Hay que cambiar qué se hace primero.', { s: '= 21, no es 30' }, '$= 21$'],
            ['Probamos encerrar 3 + 5. Adentro da 8.', { p: 1, t: 'primer intento', r: '8 · 4 − 2', s: '' }, '$(3 + 5) \\cdot 4 - 2$'],
            ['Sigue 8 · 4 = 32 y 32 − 2 = 30. Ese paréntesis sirve.', { s: '32 − 2 = 30: sirve' }, '$32 - 2 = 30$'],
            ['Probemos encerrar 4 − 2: adentro da 2 y queda 3 + 5 · 2.', { a: 4, b: 6, t: 'otro intento', r: '3 + 5 · 2', s: '' }, '$3 + 5 \\cdot (4 - 2)$'],
            ['Eso da 13: no sirve. Prueba cada lugar y haz la cuenta completa.', { s: '3 + 10 = 13: no' }, '$3 + 10 = 13$'],
          ], 'El paréntesis se resuelve primero: prueba dónde ponerlo y haz la cuenta capa por capa hasta el final.'),
        xpHaz('casillas', 'Los mismos números con el paréntesis en dos lugares. Pon cada resultado.',
          { filas: [{ tex: '$(1 + 5) \\cdot 3 - 2$', r: '16' }, { tex: '$1 + 5 \\cdot (3 - 2)$', r: '6' }], fichas: ['16', '6', '14', '4', '8', '12'], pista: 'Primero lo de adentro del paréntesis, luego el producto y al final sumas y restas.' },
          '$6 \\cdot 3 - 2 = 16$ y $1 + 5 \\cdot 1 = 6$.')],
      ['Paso a paso: de palabras a letras',
        xpMira('dibujo', 'Una **expresión** es una cuenta escrita con letras. Con una sola, la x, se escribe lo que tienen cuatro personas.',
          { dib: cadenaX, v: { n: 0, p: 0, w: 0 }, alto: 204 }, [
            ['Pedro tiene x láminas. No sabemos cuántas, así que usamos una letra.', { n: 1 }, '$x$'],
            ['Rosa tiene 7 más que Pedro: a la x se le suma 7.', { n: 2 }, '$x + 7$'],
            ['Tomás tiene el doble de Rosa. Doble es 2 veces; triple, 3 veces.', { n: 3 }, '$2(x + 7)$'],
            ['Un número pegado a un paréntesis o a una letra multiplica: 2x es 2 · x.', { n: 3 }, '$2x = 2 \\cdot x$'],
            ['El paréntesis dice que se dobla todo lo de Rosa, no solo la x.', { w: 1 }, '$2(x + 7) \\neq 2x + 7$'],
            ['Uma tiene 5 menos que Tomás: a todo lo de Tomás se le quitan 5.', { n: 4, w: 0 }, '$2(x + 7) - 5$'],
            ['Prueba con x = 1: Rosa tiene 8, Tomás 16 y Uma 11.', { p: 1 }, '$2 \\cdot 8 - 5 = 11$'],
          ], 'Escribe en orden: cada persona parte de la expresión anterior; si se multiplica todo, va entre paréntesis.'),
        xpHaz('fichas', 'Gael tiene **x** pesos. Hugo, 2 menos que Gael. Iris, el cuádruple (4 veces) de Hugo. Pon lo de cada uno.',
          { slots: [{ x: 90, y: 28, w: 110, et: 'Hugo' }, { x: 250, y: 28, w: 110, et: 'Iris' }], fichas: ['x − 2', '2 − x', '4(x − 2)', '4x − 2', 'x + 2'], meta: ['x − 2', '4(x − 2)'], alto: 84, pista: 'Primero lo de Hugo. Para Iris, multiplica por 4 todo lo de Hugo.' },
          'Hugo: $x - 2$. Iris: $4(x - 2)$, con paréntesis.')]],
      'La máquina al revés': [['Paso a paso: deshacer una máquina',
        xpMira('dibujo', 'Cada operación tiene una **contraria** que la deshace. Esta máquina multiplica por 4 y suma 6. Salió 38.',
          { dib: maquina, v: { e: '?', s: '38', m1: '× 4', m2: '+ 6', t: '¿qué número entró?', r: '' }, alto: 150 }, [
            ['Deshacer es ir de atrás hacia adelante. Lo último fue sumar 6.', { t: 'empezamos por el final' }],
            ['Lo contrario de sumar 6 es restar 6: 38 − 6 = 32.', { r: '38 − 6 = 32' }, '$38 - 6 = 32$'],
            ['Lo contrario de multiplicar por 4 es dividir entre 4: salen 8.', { e: '8', r: '32 ÷ 4 = 8' }, '$32 \\div 4 = 8$'],
            ['Comprueba hacia adelante: 8 · 4 = 32 y 32 + 6 = 38.', { t: 'comprobación', r: '8 · 4 + 6 = 38' }, '$8 \\cdot 4 + 6 = 38$'],
            ['Si la máquina resta, se deshace sumando. En esta salió 19: 19 + 2 = 21.', { e: '?', s: '19', m1: '× 3', m2: '− 2', t: 'otra máquina', r: '19 + 2 = 21' }, '$19 + 2 = 21$'],
            ['Después se divide entre 3: 21 ÷ 3 = 7. Entró el 7.', { e: '7', r: '21 ÷ 3 = 7' }, '$21 \\div 3 = 7$'],
          ], 'Deshaz en orden inverso: lo contrario de sumar es restar y lo contrario de multiplicar es dividir.'),
        xpHaz('dibujo', 'La máquina hace **× 6** y después **+ 1**. Salió **31**. Mueve la perilla hasta el número que entró.',
          { dib: (v, K) => maquina({ e: `${Math.round(v.x)}`, s: '31', m1: '× 6', m2: '+ 1', t: 'salió 31', r: '' }, K), v: { x: 0 }, metas: { x: 5 }, alto: 184,
            manijas: [{ k: 'x', min: 0, max: 12, paso: 1, et: 'lo que entra' }], dice: () => 'Deshaz: primero el + 1 y después el × 6.' },
          '$31 - 1 = 30$ y $30 \\div 6 = 5$.')]],
      'La balanza': [['Paso a paso: ¿sigue derecha?',
        xpMira('dibujo', 'El signo **=** dice que los dos lados valen lo mismo. Veamos qué cambios respetan esa igualdad y cuáles no.',
          { dib: balanza, v: { L: '3x + 5', R: 'x + 11', g: 0, t: 'una balanza nivelada' }, alto: 184 }, [
            ['Quita x de cada lado: quedan 2x + 5 y 11. Sigue nivelada.', { L: '2x + 5', R: '11', t: 'quitar x a los dos' }, '$2x + 5 = 11$'],
            ['Pon 2 en cada lado: quedan 2x + 7 y 13. Sigue nivelada.', { L: '2x + 7', R: '13', t: 'poner 2 a los dos' }, '$2x + 7 = 13$'],
            ['Duplica cada lado, todo lo de cada plato: 4x + 14 y 26.', { L: '4x + 14', R: '26', t: 'por 2 a los dos' }, '$4x + 14 = 26$'],
            ['Quita 4 solo a la izquierda: ese plato queda más liviano y sube.', { L: '4x + 10', g: -1, t: 'quitar 4 a un solo lado' }, '$4x + 10 \\neq 26$'],
            ['Quita 14 a la izquierda y 26 a la derecha: quitaste distinto, se inclina.', { L: '4x', R: '0', g: 1, t: 'quitar cantidades distintas' }, '$4x \\neq 0$'],
            ['La pregunta clave: ¿se hizo exactamente lo mismo a los dos platos?', { L: '4x + 14', R: '26', g: 0, t: 'lo mismo a los dos' }, '$4x + 14 = 26$'],
          ], 'Sumar, restar, multiplicar o dividir mantiene la igualdad solo si se hace exactamente igual en los dos lados.'),
        xpHaz('fichas', 'La balanza está nivelada. Clasifica cada cambio. «−2 y −6» quita 2 a un lado y 6 al otro.',
          { slots: [{ x: 85, y: 76, w: 154, h: 132, n: 3, et: 'sigue nivelada' }, { x: 255, y: 76, w: 154, h: 132, n: 3, et: 'se inclina' }], fichas: ['+3 a ambos', '−5 izquierda', '÷2 a ambos', '+1 derecha', '−x a ambos', '−2 y −6'], meta: [['+3 a ambos', '÷2 a ambos', '−x a ambos'], ['−5 izquierda', '+1 derecha', '−2 y −6']], alto: 172, pista: 'Si el cambio no es idéntico en los dos lados, la balanza se inclina.' },
          'Solo lo que se hace igual a los dos lados la deja nivelada.')],
      ['Paso a paso: despejar por renglones',
        xpMira('dibujo', 'Una **ecuación** es una igualdad con una letra. **Despejar** es dejar esa letra sola en un lado.',
          { dib: renglones, v: { n: 1, o: 0, k: 'hay x en los dos lados' }, alto: 210 }, [
            ['Primero junta las x: se quitan 3x de los dos lados.', { o: 1, k: '7x − 3x = 4x' }, '$7x - 3x = 4x$'],
            ['Queda 4x − 4 = 20. A la derecha ya no hay x.', { n: 2, k: 'las x quedaron de un solo lado' }, '$4x - 4 = 20$'],
            ['Ahora el número suelto: el − 4 se deshace sumando 4 a los dos.', { o: 2, k: '20 + 4 = 24' }, '$4x - 4 + 4 = 20 + 4$'],
            ['Queda 4x = 24: cuatro veces x vale 24.', { n: 3, k: '4x quiere decir 4 · x' }, '$4x = 24$'],
            ['El 4 multiplica, así que se divide entre 4 a los dos lados.', { o: 3, n: 4, k: '24 ÷ 4 = 6' }, '$x = 6$'],
            ['Comprueba en la primera: con x = 6 los dos lados dan 38.', { k: '7·6 − 4 = 38 y 3·6 + 20 = 38' }, '$38 = 38$'],
          ], 'Junta las x, quita el número suelto y reparte: cada paso se hace a los dos lados y al final se comprueba.'),
        xpHaz('fichas', 'Despeja $5x - 2 = 2x + 19$: arrastra cada renglón a su paso.',
          { slots: [{ x: 220, y: 22, w: 140, h: 36, et: 'quitar 2x', ex: -130, ey: 5 }, { x: 220, y: 66, w: 140, h: 36, et: 'sumar 2', ex: -130, ey: 5 }, { x: 220, y: 110, w: 140, h: 36, et: 'entre 3', ex: -130, ey: 5 }], fichas: ['3x − 2 = 19', '3x = 21', 'x = 7', '7x − 2 = 19', '3x = 17', 'x = 18'], meta: ['3x − 2 = 19', '3x = 21', 'x = 7'], alto: 132, pista: 'A 5x se le quitan 2x. El −2 se deshace sumando y el 3 que multiplica, dividiendo.' },
          '$3x - 2 = 19$, luego $3x = 21$ y por último $x = 7$.')]],
      'Más difícil: del español a la ecuación': [['Paso a paso: lo fijo y lo repetido',
        xpMira('dibujo', 'Un **cargo fijo** se paga una sola vez. Un plan cobra 15 000 fijos y 500 por cada giga extra. Se pagaron 22 000.',
          { dib: plan, v: { a: 0, b: 0, l1: '¿cuántos gigas extra fueron?', l2: '', l3: '' }, alto: 198 }, [
            ['Lo fijo son 15 000: se paga una vez, uses lo que uses.', { a: 1, l1: 'lo fijo: una sola vez' }, '$15\\,000$'],
            ['Cada giga cuesta 500. Con g gigas son 500 · g, escrito 500g.', { b: 1, l1: 'lo repetido: 500 por cada giga' }, '$500g$'],
            ['La ecuación junta las dos partes y las iguala al total pagado.', { l2: '15 000 + 500g = 22 000' }, '$15\\,000 + 500g = 22\\,000$'],
            ['Quita lo fijo a los dos lados: 22 000 − 15 000 = 7 000.', { l1: 'quitar lo fijo', l2: '500g = 7 000' }, '$500g = 7\\,000$'],
            ['Reparte entre 500. Es igual que 70 ÷ 5: son 14 gigas.', { l1: 'repartir entre 500', l3: 'g = 14' }, '$g = 7\\,000 \\div 500 = 14$'],
            ['Comprobación: 15 000 + 500 · 14 da otra vez 22 000.', { l1: 'comprobación', l2: '15 000 + 7 000 = 22 000' }, '$15\\,000 + 500 \\cdot 14 = 22\\,000$'],
          ], 'Escribe fijo más precio por cantidad igual al total; quita lo fijo, reparte y comprueba.'),
        xpHaz('casillas', 'Un taller cobra 40 000 por revisar y 6 000 por cada pieza. La cuenta fue de 76 000. Completa.',
          { filas: [{ tex: '$\\text{solo las piezas}$', r: '36 000' }, { tex: '$\\text{número de piezas}$', r: '6' }], fichas: ['36 000', '116 000', '6', '12', '46 000', '19'], pista: 'Quita primero lo de la revisión y reparte entre lo que vale una pieza.' },
          '$76\\,000 - 40\\,000 = 36\\,000$ y $36\\,000 \\div 6\\,000 = 6$.')],
      ['Errores que quitan puntos',
        xpMira('dibujo', 'Antes de terminar, los **cuatro errores** más comunes con operaciones y ecuaciones.',
          { dib: errores, v: { m1: '12 − 2·4 = 40', b1: '12 − 8 = 4', f1: 0, m2: '2(x+5) = 2x+5', b2: '2(x+5) = 2x+10', f2: 0, m3: '3x = 18, x = 15', b3: 'x = 18 ÷ 3 = 6', f3: 0, m4: '−4 a un lado', b4: '−4 a los dos', f4: 0 }, alto: 196 }, [
            ['Error 1: restar antes de multiplicar. Primero va 2 · 4.', { f1: 1 }, '$12 - 2 \\cdot 4 = 4$'],
            ['El 2 solo multiplica al 4, no a la resta 12 − 2.', {}],
            ['Error 2: multiplicar el paréntesis a medias.', { f2: 1 }],
            ['El 2 reparte a los dos de adentro: a la x y al 5.', {}, '$2(x + 5) = 2x + 10$'],
            ['Error 3: restar el número que multiplica. Lo contrario es dividir.', { f3: 1 }, '$x = 18 \\div 3 = 6$'],
            ['Error 4: cambiar un solo lado. La igualdad se rompe.', { f4: 1 }],
          ], 'Multiplica antes de restar, reparte a todo el paréntesis, deshaz el producto dividiendo y cambia los dos lados.'),
        xpHaz('capas', 'Resuelve en orden: toca cada operación cuando le toque.', { expr: '30 - 4 * ( 2 + 3 )' },
          'Paréntesis $5$, producto $20$ y al final $30 - 20 = 10$.')]],
    },
    practica: {
      'Paso a paso: dónde va el paréntesis': ['parentesis-justo'],
      'Paso a paso: de palabras a letras': ['misma-x'],
      'Paso a paso: deshacer una máquina': ['maquina-formula'],
      'Paso a paso: ¿sigue derecha?': ['sigue-equilibrada'],
      'Paso a paso: despejar por renglones': ['pasos-despeje'],
      'Paso a paso: lo fijo y lo repetido': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Signos, letras, orden por capas, paréntesis, expresiones, máquinas al revés, balanza, despeje y problemas.',
  });
}
