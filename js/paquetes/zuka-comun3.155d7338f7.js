// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-det-icf-ma-base.js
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
;
//#archivo js/explora-det-icf-ma-curvas.js
// Lecciones muy detalladas del mundo «icf-ma-curvas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-datos.js
// Lecciones muy detalladas del mundo «icf-ma-datos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  // El rótulo de una casilla en TeX: el tanto por ciento, el «por», el «entre», el «menos» y la flecha salen del texto.
  const tx = t => `$\\text{${t.replace(/%/g, '\\%').replace(/·/g, '}\\cdot\\text{').replace(/÷/g, '}\\div\\text{').replace(/−/g, '}-\\text{').replace(/→/g, '}\\to\\text{')}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([t, r]) => ({ tex: tx(t), r })), fichas, pista }, idea);
  const toca = (texto, opciones, bien, pista, idea) =>
    xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, opciones.length), meta: [bien], paras: opciones.map(o => [o]), pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Renglones de una solución: [rótulo, cuenta, color]; aparecen de a uno (f = cuántos se ven).
  const tablero = filas => (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.r(10, 32, 320, filas.length * 40 + 4, 'fn d', 10);
    filas.forEach(([rot, cuenta, tono], i) => {
      const y = 38 + i * 40;
      h += K.f(clip(v.f - i), caja(K, 16, y, 96, 32, rot, 'fc', 's') + caja(K, 118, y, 206, 32, cuenta, tono || 'fa'));
    });
    return h + K.t(170, filas.length * 40 + 60, v.r, 'tg');
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h;
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), {});
  // Barras verticales: rayas cada o.st hasta o.hi; q = ver los cuartos entre rayas, esc = ver la escala, eje y ray resaltan.
  const Y0 = 168, H = 132;
  const barras = (v, K, o) => {
    const n = o.vals.length, w = 250 / n, Y = x => Y0 - x / o.hi * H;
    let h = '';
    for (let k = 0; k <= o.hi; k += o.st) {
      h += K.l(60, Y(k), 320, Y(k), v.ray > 0.5 ? 'la' : 'ls') + K.t(52, Y(k) + 4, k, 's tm', 'end');
      if (k < o.hi) for (let j = 1; j < 4; j++) h += K.f(v.q || 0, K.l(60, Y(k + o.st * j / 4), 320, Y(k + o.st * j / 4), 'lm d'));
    }
    o.vals.forEach((x, i) => { h += K.r(66 + i * w + 8, Y(x), w - 16, Y0 - Y(x), i === o.on ? 'fA' : 'fa', 3) + K.t(66 + (i + 0.5) * w, Y0 + 17, o.rot[i], 's'); });
    h += K.l(60, 30, 60, Y0, v.eje > 0.5 ? 'lg gr' : 'lm');
    h += K.f(v.esc || 0, K.l(314, Y(0), 314, Y(o.st), 'lg gr') + K.t(319, Y(o.st / 2) + 4, o.st, 's tg', 'start'));
    return h + (o.nota ? K.t(190, 20, o.nota, 'tg') : '');
  };
  const man = (k, i, n, hi, paso) => ({ k, min: 0, max: hi, paso, r: 10, en: v => [66 + (i + 0.5) * 250 / n, Y0 - v[k] / hi * H], de: (x, y) => (Y0 - y) / H * hi });

  // ============================================================================================ 1 · tablas y gráficas
  const signos = (v, K) => {
    let h = K.t(170, 24, v.t, 'ta');
    for (let k = 0; k < 3; k++) h += K.f(v.g, K.r(21 + k * 100, 53, 99, 34, 'fc', 8));
    for (let k = 0; k < 4; k++) h += K.f(v.d, K.r(21 + k * 75, 53, 74, 34, 'fc', 8));
    h += K.f(v.p, K.r(21, 53, 74, 34, 'fo', 8));
    for (let i = 0; i < 12; i++) h += K.f(i >= 8 ? 1 - 0.8 * v.s : 1, K.c(33 + i * 25, 70, i < 7 ? 11 : 7, i < 7 ? 'fg' : 'fa'));
    return h + K.t(170, 128, v.r, 'b') + K.t(170, 156, v.n, 's tm');
  };
  const huevos = (v, K) => barras(v, K, { vals: [v.a, v.b, v.c], hi: 40, st: 10, rot: ['lun', 'mar', 'mié'], on: v.on, nota: v.nota });
  const rutas = (v, K) => barras(v, K, { vals: [250, 550], hi: 600, st: 200, rot: ['ruta 1', 'ruta 2'], on: v.on, nota: v.nota });
  const mercado = (v, K) => barras(v, K, { vals: [v.p, v.a, v.c], hi: 400, st: 100, rot: ['panela', 'arroz', 'café'], on: v.on, nota: v.nota });
  const cambio = (v, K) => barras(v, K, { vals: [v.a, v.b], hi: v.hi, st: v.st, rot: ['antes', 'ahora'], on: 1, nota: v.nota });
  const curso = (v, K) => barras(v, K, { vals: [v.a, v.b, v.c], hi: 600, st: 200, rot: ['inicio', 'después', 'al final'], on: v.on, nota: v.nota });
  // Línea de cuatro datos; on = el tramo que se está mirando.
  const linea = vals => (v, K) => {
    const X = i => 82 + i * 74, Y = x => Y0 - x / 150 * H;
    let h = K.t(190, 20, v.nota, 'tg');
    for (let k = 0; k <= 150; k += 50) h += K.l(60, Y(k), 320, Y(k), 'ls') + K.t(52, Y(k) + 4, k, 's tm', 'end');
    for (let i = 0; i < 3; i++) h += K.l(X(i), Y(vals[i]), X(i + 1), Y(vals[i + 1]), v.on === i ? 'lf gr' : 'la gr');
    vals.forEach((x, i) => { h += K.c(X(i), Y(x), 5, 'fA') + K.t(X(i), Y(x) - 11, x, 's') + K.t(X(i), Y0 + 17, `mes ${i + 1}`, 's tm'); });
    for (let i = 0; i < 3; i++) h += K.f(v.on === i ? 1 : 0, K.t((X(i) + X(i + 1)) / 2, 197, `tramo ${i + 1}`, 's tf'));
    return h;
  };
  const vuelta = (v, K) => K.c(110, 104, 76, 'fc') + K.sec(110, 104, 76, 90 - v.g, 90, 'fA') + K.c(110, 104, 3, 'fk') + K.t(266, 96, `${ent(v.g)}°`, 'B ta') + K.t(266, 130, v.n, 's tm');

  xpDetalla('icf-ma-datos-1', {
    antes: [
      ['Desde cero: datos y signos',
        mira('Empecemos desde cero. Un **dato** es una información que se anota, casi siempre un número. Con datos se usan unos pocos **signos**.',
          signos, { s: 0, g: 0, d: 0, p: 0, t: '7 mangos grandes y 5 pequeños', r: '', n: '' }, 172, [
            ['Aquí hay dos datos: 7 mangos grandes y 5 pequeños, de distinto color.', {}],
            ['El + se lee «más» y junta. El = se lee «da»: 7 + 5 = 12.', { t: 'juntar', r: '7 + 5 = 12', n: '+ se lee «más»' }, '$7 + 5 = 12$'],
            ['El signo − se lee «menos» y quita. Si se venden 4, quedan 8.', { s: 1, t: 'quitar 4', r: '12 − 4 = 8', n: '− se lee «menos»' }, '$12 - 4 = 8$'],
            ['El punto · se lee «por». Tres grupos de 4 mangos vuelven a ser 12.', { s: 0, g: 1, t: '3 grupos de 4', r: '3 · 4 = 12', n: '· se lee «por»' }, '$3 \\cdot 4 = 12$'],
            ['El signo ÷ se lee «entre» y reparte: 12 entre 4 personas, 3 para cada una.', { g: 0, d: 1, t: 'repartir entre 4', r: '12 ÷ 4 = 3', n: '÷ se lee «entre»' }, '$12 \\div 4 = 3$'],
            ['La raya de fracción habla de partes: 3/12 son 3 mangos de los 12.', { d: 0, p: 1, t: 'una parte del total', r: '3/12: 3 de 12', n: 'también significa 3 ÷ 12' }, '$\\tfrac{3}{12} = 3 \\div 12$'],
          ], 'Más junta, menos quita, por repite, entre reparte y la fracción dice qué parte es.'),
        casillas('Calcula cada cuenta.', [['15 − 6', '9'], ['4 · 7', '28'], ['24 ÷ 6', '4']], ['9', '28', '4', '21', '11', '18'],
          'Menos quita, por repite grupos y entre reparte en partes iguales.', '15 − 6 = 9, 4 · 7 = 28 y 24 ÷ 6 = 4.')],
      ['Desde cero: qué es una gráfica',
        mira('Una **gráfica** es un dibujo que muestra datos. La más común es la de **barras**. Conozcamos sus partes.',
          huevos, { a: 0, b: 0, c: 0, on: -1, eje: 0, ray: 0, esc: 0, nota: 'huevos recogidos' }, 195, [
            ['Cada día se recogieron huevos. Cada dato se convierte en una barra.', { a: 20, b: 30, c: 10 }],
            ['La línea parada a la izquierda, con números, se llama eje. Funciona como una regla.', { eje: 1, nota: 'el eje' }],
            ['Las líneas acostadas son las rayas. Cada una tiene su número en el eje.', { eje: 0, ray: 1, nota: 'las rayas' }],
            ['Lo que vale el salto de una raya a la siguiente es la escala. Aquí es 10.', { ray: 0, esc: 1, nota: 'la escala: de 10 en 10' }],
            ['Debajo de cada barra está su nombre. La del lunes llega a la raya del 20.', { esc: 0, on: 0, nota: 'lunes: 20' }],
            ['Para leer una barra, sigue su punta hacia el eje. La del martes marca 30.', { on: 1, nota: 'martes: 30' }],
          ], 'Eje, rayas, escala y nombres: con esas cuatro partes se lee cualquier gráfica de barras.'),
        xpHaz('dibujo', 'En una finca recogieron **50** huevos el sábado y **30** el domingo. Sube cada barra hasta su dato.',
          { dib: (v, K) => barras(v, K, { vals: [v.a, v.b], hi: 60, st: 10, rot: ['sábado', 'domingo'], on: -1 }), v: { a: 10, b: 10 }, metas: { a: 50, b: 30 }, alto: 195,
            manijas: [man('a', 0, 2, 60, 10), man('b', 1, 2, 60, 10)], pista: 'Busca en el eje el número de cada dato y lleva la punta hasta esa raya.' },
          'La punta de cada barra queda frente a su número en el eje.')],
    ],
    luego: {
      'Primero, la escala': [['Paso a paso: leer entre las rayas',
        mira('Muchas barras **no** terminan en una raya. Para leerlas, parte el hueco entre dos rayas en **4 pedazos** iguales.',
          rutas, { q: 0, on: -1, nota: 'pasajeros en dos rutas' }, 195, [
            ['Primero la escala: estas rayas van de 200 en 200.', {}],
            ['Parte cada hueco en 4 pedazos. Cada pedazo vale 200 ÷ 4, o sea 50.', { q: 1, nota: 'cada pedazo vale 50' }, '$200 \\div 4 = 50$'],
            ['Un pedazo es un cuarto del hueco; dos son la mitad; tres, tres cuartos.', { nota: 'cuarto 50 · mitad 100' }],
            ['La ruta 1 pasa la raya del 200 en un pedazo: 200 + 50 = 250.', { on: 0, nota: 'ruta 1: 250' }, '$200 + 50 = 250$'],
            ['La ruta 2 pasa la raya del 400 en tres pedazos: 400 + 150 = 550.', { on: 1, nota: 'ruta 2: 550' }, '$400 + 150 = 550$'],
            ['El total es la suma de las barras ya leídas: 250 + 550 = 800.', { on: -1, nota: 'total: 800' }, '$250 + 550 = 800$'],
          ], 'Raya de abajo más los pedazos que sube la barra; el total se suma al final.'),
        xpHaz('dibujo', 'Aquí las rayas van de **12** en 12. Mueve el control hasta el valor de la barra.',
          { dib: (v, K) => barras({}, K, { vals: [33], hi: 48, st: 12, rot: ['barra'], on: 0, nota: `tu lectura: ${ent(v.x)}` }), v: { x: 0 }, metas: { x: 33 }, alto: 244,
            manijas: [{ k: 'x', min: 0, max: 48, paso: 1, et: 'tu lectura' }], pista: 'Divide 12 entre 4. Mira en qué raya empieza y cuántos pedazos sube.' },
          'La raya es 24 y sube tres cuartos de 12, que son 9: vale 33.')],
      ['Paso a paso: dibujar una tabla',
        mira('Ahora al revés: la **tabla** da los números y tú dibujas cada **barra** hasta donde le toca.',
          mercado, { p: 0, a: 0, c: 0, q: 0, on: -1, nota: 'libras: 250, 400 y 175' }, 195, [
            ['La tabla dice: panela 250, arroz 400 y café 175 libras vendidas.', {}],
            ['La escala va de 100 en 100. Un cuarto del hueco son 100 ÷ 4: 25.', { q: 1, nota: 'un cuarto vale 25' }, '$100 \\div 4 = 25$'],
            ['400 tiene raya propia: la barra del arroz llega justo hasta ella.', { a: 400, on: 1, nota: 'arroz: 400' }],
            ['250 es 200 más 50: la mitad del camino entre las rayas 200 y 300.', { p: 250, on: 0, nota: 'panela: 250' }, '$200 + 50 = 250$'],
            ['175 es 100 más 75: tres cuartos del camino entre 100 y 200.', { c: 175, on: 2, nota: 'café: 175' }, '$100 + 75 = 175$'],
            ['Al final compara cada punta con la tabla, una por una.', { on: -1, nota: 'revisa las tres' }],
          ], 'Para dibujar un dato, busca la raya anterior y sube lo que falta: cuarto, mitad o tres cuartos.'),
        xpHaz('dibujo', 'Pasa la tabla a la gráfica: lápices **50**, reglas **35** y borradores **80**.',
          { dib: (v, K) => barras(v, K, { vals: [v.a, v.b, v.c], hi: 80, st: 20, rot: ['lápices', 'reglas', 'borradores'], on: -1 }), v: { a: 10, b: 10, c: 10 }, metas: { a: 50, b: 35, c: 80 }, alto: 195,
            manijas: ['a', 'b', 'c'].map((k, i) => man(k, i, 3, 80, 5)), pista: 'Las rayas van de 20 en 20: la mitad de un hueco son 10 y un cuarto son 5.' },
          '50 va a la mitad entre 40 y 60; 35, a tres cuartos entre 20 y 40; 80, en la raya.')],
      ],
      'Cambio y porcentaje': [['Paso a paso: una barra que baja',
        mira('En una biblioteca había **80** libros prestados y la cifra **baja 35 %**. ¿Hasta dónde queda la barra nueva?',
          cambio, { a: 80, b: 80, hi: 100, st: 20, nota: '80, y baja 35 %' }, 195, [
            ['Lo de antes, 80, es el total: el 100 %.', {}],
            ['El 10 % se halla dividiendo entre 10: 80 ÷ 10 son 8.', { nota: '10 % de 80 = 8' }, '$80 \\div 10 = 8$'],
            ['El 30 % son tres de esos, 24. El 5 % es la mitad de 8: 4.', { nota: '30 % = 24 · 5 % = 4' }, '$3 \\cdot 8 = 24$'],
            ['Entonces el 35 % son 24 + 4: bajan 28 libros.', { nota: '35 % = 28' }, '$24 + 4 = 28$'],
            ['La barra nueva es lo de antes menos lo que bajó: 80 − 28 = 52.', { b: 52, nota: '80 − 28 = 52' }, '$80 - 28 = 52$'],
            ['No va en 28: eso es lo que se fue. La barra muestra lo que queda.', { nota: 'quedan 52, no 28' }],
          ], 'Si baja: halla el porcentaje de lo de antes y réstalo. La barra muestra lo que queda.'),
        xpHaz('dibujo', 'Un tanque tenía **150** litros y **bajó 20 %**. Arrastra la barra de «ahora» hasta donde queda.',
          { dib: (v, K) => cambio({ a: 150, b: v.b, hi: 160, st: 40, nota: '150, y baja 20 %' }, K), v: { b: 150 }, metas: { b: 120 }, alto: 195,
            manijas: [man('b', 1, 2, 160, 5)], pista: 'Saca el 10 % de 150, dóblalo y réstalo de lo que había.' },
          'El 20 % de 150 son 30 y 150 − 30 = 120 litros.')],
      ['Paso a paso: subir y volver',
        mira('Un curso virtual tenía **300** inscritos, pasó a **600** y volvió a **300**. Hallemos los **dos** porcentajes.',
          curso, { a: 300, b: 0, c: 0, on: -1, nota: 'dos cambios seguidos' }, 195, [
            ['Primer cambio: de 300 sube a 600. La diferencia es 300.', { b: 600, on: 1, nota: 'subió 300' }, '$600 - 300 = 300$'],
            ['El porcentaje compara esa diferencia con lo de antes de ese paso: 300.', { on: 0, nota: 'antes: 300' }],
            ['300 ÷ 300 es 1, y 1 por 100 son 100 %. Subió el 100 %.', { on: 1, nota: '+100 %' }, '$1 \\cdot 100 = 100$'],
            ['Segundo cambio: de 600 baja a 300. Ahora lo de antes es 600.', { c: 300, on: 1, nota: 'antes: 600' }],
            ['La diferencia es la misma, 300. Y 300 ÷ 600 es 0.5.', { on: 2, nota: 'bajó 300' }, '$300 \\div 600 = 0.5$'],
            ['0.5 por 100 son 50: bajó el 50 %. Igual diferencia, otro porcentaje.', { nota: '−50 %' }, '$0.5 \\cdot 100 = 50$'],
          ], 'Porcentaje de cambio: diferencia ÷ lo de antes · 100. En cada paso, lo de antes es otro.'),
        casillas('Un número pasa de **20** a **50** y después vuelve a **20**. Pon cada cambio.',
          [['20 → 50', '+150 %'], ['50 → 20', '−60 %']], ['+150 %', '−60 %', '+60 %', '−150 %', '+30 %', '−30 %'],
          'En los dos pasos la diferencia es la misma; cambia el número entre el que divides.', '30 ÷ 20 son 150 % de subida; 30 ÷ 50 son 60 % de bajada.')],
      ['Paso a paso: la línea que sube',
        mira('Una **gráfica de línea** une con rectas los datos de varios meses. Cada pedazo entre dos puntos es un **tramo**.',
          linea([50, 60, 90, 130]), { on: -1, nota: 'cuatro meses, tres tramos' }, 206, [
            ['Los puntos son los datos: 50, 60, 90 y 130 visitas.', {}],
            ['Tramo 1: de 50 a 60 sube 10. Sobre 50, eso es el 20 %.', { on: 0, nota: '10 sobre 50: 20 %' }, '$\\tfrac{10}{50} = 20\\,\\%$'],
            ['Tramo 2: de 60 a 90 sube 30. Sobre 60 es la mitad: 50 %.', { on: 1, nota: '30 sobre 60: 50 %' }, '$\\tfrac{30}{60} = 50\\,\\%$'],
            ['Tramo 3: de 90 a 130 sube 40, la subida más grande en unidades.', { on: 2, nota: 'sube 40' }],
            ['Pero 40 sobre 90 es casi 44 %: menos que el 50 % del tramo 2.', { nota: '40 sobre 90: casi 44 %' }, '$\\tfrac{40}{90} \\approx 44\\,\\%$'],
            ['En porcentaje gana el tramo 2. Divide cada subida entre su punto de partida.', { on: 1, nota: 'gana el tramo 2' }],
          ], 'El tramo más empinado en unidades no siempre es el que más creció en porcentaje.'),
        toca('Cuatro meses: **80, 120, 50 y 80** visitas. Toca el tramo que más **creció en porcentaje**.', ['De 80 a 120', 'De 120 a 50', 'De 50 a 80'], 2,
          'Solo sirven los tramos que suben. Divide cada subida entre el número donde empieza.', '40 sobre 80 es 50 %; 30 sobre 50 es 60 %: gana el último.')],
      ],
      'La torta': [['Paso a paso: de la tabla a la torta',
        mira('En una cafetería pidieron arroz **100** personas, pasta **70** y sopa **30**. ¿Qué porcentaje y qué sector le toca a la sopa?',
          tablero([['total', '100 + 70 + 30 = 200'], ['la parte', '30 ÷ 200 = 0.15'], ['porcentaje', '0.15 · 100 = 15 %', 'fg'], ['sector', '0.15 · 360 = 54°', 'fo']]),
          { f: 0, t: 'almuerzos: 100, 70 y 30', r: '' }, 232, [
            ['Primero el total: todas las personas juntas son 200.', { f: 1 }, '$100 + 70 + 30 = 200$'],
            ['La sopa es una parte: 30 de 200. Dividiendo sale 0.15.', { f: 2 }, '$\\tfrac{30}{200} = 0.15$'],
            ['Por 100 el punto pasa dos lugares: es el 15 %.', { f: 3 }, '$0.15 \\cdot 100 = 15$'],
            ['El sector es esa misma parte de la vuelta, que mide 360°.', { f: 4 }],
            ['Truco: 15 · 360 son 5 400; con dos lugares tras el punto quedan 54°.', { r: '5 400 con dos decimales: 54' }, '$0.15 \\cdot 360 = 54$'],
            ['No pongas 30°: 30 son personas y los grados salen de 360.', { r: 'personas no son grados' }],
          ], 'Total, parte ÷ total, por 100 para el porcentaje y por 360 para los grados.'),
        casillas('Votaron **54** por fútbol, **48** por baile y **18** por ajedrez. Halla el total y lo del **baile**.',
          [['total de votos', '120'], ['porcentaje del baile', '40 %'], ['sector del baile', '144°']], ['120', '40 %', '144°', '48 %', '48°', '100'],
          'Suma los tres. Después divide 48 entre ese total y saca esa parte de 360°.', '48 de 120 es 0.4: el 40 %, y 0.4 · 360 = 144°.')],
      ],
      'Más difícil: la forma y el punto de partida': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes al leer tablas y gráficas. Míralos despacio.',
          errores, cuatro([['cada raya vale 1', 'mirar el eje'], ['dividir entre «después»', 'dividir entre «antes»'], ['subió 15: es 15 %', '15 de 50: es 30 %'], ['45 personas son 45°', '45 de 180 son 90°']]), 196, [
            ['Error 1: suponer que cada raya vale 1. Lee los números del eje.', { f1: 1 }],
            ['Error 2: dividir el cambio entre el valor final. Va entre el de antes.', { f2: 1 }],
            ['«Variación porcentual» es el cambio en %: de 120 a 66 es −54 ÷ 120 = −45 %.', {}, '$\\tfrac{-54}{120} = -45\\,\\%$'],
            ['Error 3: tomar unidades como porcentaje. De 50 a 65 sube 15, que es 30 %.', { f3: 1 }, '$\\tfrac{15}{50} = 30\\,\\%$'],
            ['Error 4: creer que personas son grados. 45 de 180 son un cuarto: 90°.', { f4: 1 }, '$360 \\div 4 = 90$'],
            ['Antes de marcar, pregunta: ¿cuánto había antes? ¿Cuál es el total?', {}],
          ], 'Mira el eje, divide entre lo de antes y no confundas unidades, porcentajes ni grados.'),
        casillas('Datos: **300, 240 y 270**. Aparte: **42 de 120** personas van en bus. Pon cada resultado.',
          [['cambio de 240 a 270', '+12.5 %'], ['grados de 42 en 120', '126°']], ['+12.5 %', '126°', '+30 %', '+11.1 %', '42°', '−12.5 %'],
          'El cambio se divide entre el valor de partida. Los grados son esa parte de 360.', '30 ÷ 240 es 12.5 %, y 42 ÷ 120 = 0.35, que de 360 son 126°.')],
      ],
    },
    previo: {
      'Cambio y porcentaje': [['Antes: más, menos y casi',
        mira('Un **cambio** compara dos momentos: lo de **antes** y lo de **ahora**. Se escribe con un signo delante.',
          cambio, { a: 30, b: 30, hi: 40, st: 10, nota: 'antes y ahora: 30' }, 195, [
            ['Una cuerda para saltar vale 30 mil pesos, antes y ahora.', {}],
            ['Si sube a 39, el cambio se escribe +9: nueve de más.', { b: 39, nota: '+9' }, '$39 - 30 = 9$'],
            ['Si baja a 21, se escribe −9: nueve de menos.', { b: 21, nota: '−9' }, '$21 - 30 = -9$'],
            ['En porcentaje igual: −30 % quiere decir que bajó 30 de cada 100.', { nota: '−30 %' }, '$\\tfrac{9}{30} = 30\\,\\%$'],
            ['Y +30 % quiere decir que subió esa misma parte de lo de antes.', { b: 39, nota: '+30 %' }],
            ['El signo ≈ se lee «es casi»: 100 ÷ 3 sigue sin acabar, y es ≈ 33.', { nota: '≈ se lee «es casi»' }, '$100 \\div 3 \\approx 33$'],
            ['El punto separa lo entero de las partes: 0.5 es media unidad y 0.25, un cuarto.', { nota: '0.5 es la mitad' }, '$0.5 = \\tfrac{1}{2}$'],
          ], 'El signo + indica subida, el − bajada y ≈ un valor aproximado.'),
        casillas('Escribe cada cambio con su signo.', [['de 70 a 55', '−15'], ['de 45 a 63', '+18']], ['−15', '+18', '+15', '−18', '125'],
          'Resta los dos números y decide si subió o bajó.', 'De 70 a 55 baja 15; de 45 a 63 sube 18.')],
      ],
      'La torta': [['Antes: la vuelta y los grados',
        mira('Una **gráfica circular**, o **torta**, es un círculo partido en pedazos. Cada pedazo se llama **sector**.',
          vuelta, { g: 60, n: 'un sector' }, 200, [
            ['Un sector sale del centro, como una tajada de torta.', {}],
            ['Lo abierto que está se mide en grados. Su signo es una bolita: °.', { g: 120, n: 'grados: °' }],
            ['Si el sector se abre por completo, da la vuelta entera: 360°.', { g: 360, n: 'vuelta completa' }, '$\\text{vuelta} = 360^\\circ$'],
            ['Media vuelta es 360 entre 2: son 180°.', { g: 180, n: 'media vuelta' }, '$360 \\div 2 = 180$'],
            ['Un cuarto de vuelta es 360 entre 4: son 90°.', { g: 90, n: 'un cuarto' }, '$360 \\div 4 = 90$'],
            ['El círculo entero representa el total de los datos; cada sector, una parte.', { g: 135, n: 'una parte del total' }],
          ], 'La vuelta completa mide 360° y representa todo; un sector es una parte.'),
        casillas('Calcula cuántos grados mide cada pedazo.',
          [['vuelta ÷ 3', '120°'], ['vuelta ÷ 6', '60°'], ['tres cuartos de vuelta', '270°']], ['120°', '60°', '270°', '180°', '36°', '300°'],
          'La vuelta mide 360. Para tres cuartos, halla un cuarto y tómalo tres veces.', '360 ÷ 3 = 120, 360 ÷ 6 = 60 y 3 · 90 = 270.')],
      ],
    },
    practica: {
      'Paso a paso: leer entre las rayas': ['lee-escala'],
      'Paso a paso: dibujar una tabla': ['pasa-tabla'],
      'Paso a paso: una barra que baja': ['barra-baja'],
      'Paso a paso: subir y volver': ['ida-vuelta-porciento'],
      'Paso a paso: la línea que sube': ['mayor-tramo'],
      'Paso a paso: de la tabla a la torta': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Leer la escala, dibujar barras, medir cambios sobre lo de antes y repartir los 360° de la torta.',
  });

  // ============================================================================================ 2 · promedio, mediana y moda
  const noches = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    [8, 6, 10].forEach((d, i) => { h += caja(K, 30 + i * 100, 40, 80, 46, String(d), v.on === i ? 'fg' : 'fa', 'b') + K.t(70 + i * 100, 104, `noche ${i + 1}`, 's tm'); });
    return h + K.t(170, 136, v.r, 'b') + K.t(170, 164, v.n, 's tg');
  };
  // Barras con una línea movible l: en naranja lo que sobra por encima y punteado lo que falta por debajo.
  const nivel = (vals, hi, st, cuenta) => (v, K) => {
    const w = 250 / vals.length, Y = x => Y0 - x / hi * H;
    let h = barras({}, K, { vals, hi, st, rot: vals.map(String), on: -1 }), s = 0, f = 0;
    vals.forEach((x, i) => {
      const px = 74 + i * w, ancho = w - 16;
      if (x > v.l) { s += x - v.l; h += K.r(px, Y(x), ancho, Y(v.l) - Y(x), 'ff', 3); }
      else { f += v.l - x; h += K.r(px, Y(v.l), ancho, Y(x) - Y(v.l), 'fn d', 3); }
    });
    h += K.l(60, Y(v.l), 320, Y(v.l), 'lg gr');
    return h + (cuenta ? K.t(190, 20, `línea ${ent(v.l)}: sobra ${ent(s)}, falta ${ent(f)}`, 's tg') : K.t(190, 20, 'busca el nivel parejo', 's tm'));
  };
  // Tarjetas que se ordenan (o de 0 a 1), con h = datos resaltados desde la izquierda y x = parejas de las puntas tachadas.
  const tarjetas = datos => {
    const orden = datos.map((d, i) => [d, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(z => z[1]);
    const puesto = datos.map((_, i) => orden.indexOf(i)), n = datos.length, x0 = 170 - (n - 1) * 31;
    return (v, K) => {
      let h = K.t(170, 22, v.t, 'ta');
      datos.forEach((d, i) => {
        const x = x0 + 62 * K.lerp(i, puesto[i], v.o), medio = (v.x || 0) > 1.5 && puesto[i] === (n - 1) / 2;
        const menor = (v.h || 0) > 0.5 && puesto[i] < ent(v.h);
        h += caja(K, x - 26, 48, 52, 46, String(d), medio ? 'fo' : menor ? 'fg' : 'fa', 'b');
      });
      for (let k = 0; k < 2; k++) for (const p of [k, n - 1 - k]) h += K.f(clip((v.x || 0) - k), K.l(x0 + 62 * p - 24, 92, x0 + 62 * p + 24, 50, 'lf gr'));
      return h + K.t(170, 126, v.r, 'b') + K.t(170, 154, v.s, 's tg');
    };
  };
  const decimos = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    for (let i = 0; i < 10; i++) h += K.r(20 + i * 30, 40, 28, 34, 'fc', 4) + K.f(clip(v.k - i), K.r(20 + i * 30, 40, 28, 34, 'fA', 4));
    h += K.t(20, 94, '0 %', 's tm', 'start') + K.t(320, 94, '100 %', 's tm', 'end');
    return h + K.t(170, 124, v.r, 'b') + K.t(170, 152, v.s, 's tg');
  };

  xpDetalla('icf-ma-datos-2', {
    antes: [
      ['Desde cero: una lista de datos',
        mira('Empecemos desde cero. Un **dato** es un número que anota algo. Varios datos seguidos forman una **lista**.',
          noches, { on: -1, t: 'páginas leídas', r: '', n: '' }, 180, [
            ['Una niña anotó las páginas que leyó en tres noches: 8, 6 y 10.', {}],
            ['Cada número es un dato. El de la primera noche es 8.', { on: 0, r: 'un dato: 8' }],
            ['Contar no es sumar. Si contamos los datos, hay 3.', { on: -1, r: 'cuántos datos: 3' }],
            ['El signo + se lee «más» y junta: en total leyó 24 páginas.', { r: '8 + 6 + 10 = 24', n: '+ junta' }, '$8 + 6 + 10 = 24$'],
            ['El signo ÷ se lee «entre» y reparte: 24 entre 3 noches son 8.', { r: '24 ÷ 3 = 8', n: '÷ reparte' }, '$24 \\div 3 = 8$'],
            ['El punto · se lee «por» y comprueba: 3 noches de 8 son 24.', { r: '3 · 8 = 24', n: '· repite' }, '$3 \\cdot 8 = 24$'],
            ['La raya de fracción también divide: 24 sobre 3 vale lo mismo que 24 ÷ 3.', { r: '24/3 = 8', n: 'la raya también divide' }, '$\\tfrac{24}{3} = 8$'],
          ], 'Dato, lista, cuántos son y cuánto suman: con eso se calculan todos los resúmenes.'),
        casillas('En la lista **7, 5, 9 y 7**, completa.',
          [['cuántos datos hay', '4'], ['cuánto suman', '28'], ['suma ÷ cuántos son', '7']], ['4', '28', '7', '9', '5'],
          'Primero cuenta los números. Luego júntalos y al final reparte esa suma.', 'Son 4 datos, suman 28 y 28 ÷ 4 = 7.')],
    ],
    luego: {
      'Repartir parejo': [['Paso a paso: poner la línea',
        mira('El promedio se puede ver como una **línea** pareja: lo que **sobra** por encima alcanza justo para lo que **falta** abajo.',
          nivel([12, 4, 10, 6], 14, 2, true), { l: 3 }, 195, [
            ['Cuatro cestas tienen 12, 4, 10 y 6 naranjas. Busquemos la línea del promedio.', {}],
            ['En 6 sobran 10 naranjas y solo faltan 2. La línea está muy baja.', { l: 6 }],
            ['En 10 sobran 2, pero faltan 10. Ahora está muy alta.', { l: 10 }],
            ['En 8 sobran 4 y 2, y faltan 4 y 2. Quedan iguales.', { l: 8 }, '$4 + 2 = 4 + 2$'],
            ['La cuenta lo confirma: las cuatro cestas suman 32 naranjas.', {}, '$12 + 4 + 10 + 6 = 32$'],
            ['Y 32 entre 4 cestas son 8: ese es el promedio.', {}, '$32 \\div 4 = 8$'],
          ], 'La línea del promedio deja igual lo que sobra arriba y lo que falta abajo.'),
        xpHaz('dibujo', 'Las barras valen **2, 9, 4 y 13**. Arrastra la línea hasta el **promedio**.',
          { dib: nivel([2, 9, 4, 13], 14, 2, false), v: { l: 12 }, metas: { l: 7 }, alto: 195,
            manijas: [{ k: 'l', min: 1, max: 13, paso: 1, r: 10, en: v => [328, Y0 - v.l / 14 * H], de: (x, y) => (Y0 - y) / H * 14 }], pista: 'Suma las cuatro barras y reparte esa suma entre cuatro.' },
          '2 + 9 + 4 + 13 = 28 y 28 ÷ 4 = 7.')],
      ['Paso a paso: el dato que falta',
        mira('Hay tres datos, **11, 8 y 14**, y falta uno. Se quiere que el **promedio** de los cuatro sea **12**.',
          tablero([['deben sumar', '4 · 12 = 48'], ['ya hay', '11 + 8 + 14 = 33'], ['falta', '48 − 33 = 15', 'fg'], ['comprobar', '48 ÷ 4 = 12', 'fo']]),
          { f: 0, t: '11, 8, 14 y uno más', r: '' }, 232, [
            ['No conocemos el cuarto dato, pero sí el promedio que debe salir.', { r: 'meta: promedio 12' }],
            ['Promedio 12 con 4 datos significa que entre todos suman 4 veces 12.', { f: 1, r: 'el truco: pensar en la suma' }, '$4 \\cdot 12 = 48$'],
            ['Los tres datos que ya están suman 33.', { f: 2, r: '' }, '$11 + 8 + 14 = 33$'],
            ['Lo que falta es la diferencia entre 48 y 33: son 15.', { f: 3 }, '$48 - 33 = 15$'],
            ['Comprueba: con el 15 la suma es 48, y 48 entre 4 da 12.', { f: 4 }, '$33 + 15 = 48$'],
            ['El dato que falta no tiene que ser igual al promedio: aquí es mayor.', { r: 'falta 15, no 12' }],
          ], 'Dato que falta = promedio deseado · cuántos datos, menos lo que ya suman los otros.'),
        xpHaz('dibujo', 'Van **20, 14, 17 y 25** puntos y falta una partida. Mueve la última barra para que el **promedio** sea **18**.',
          { dib: (v, K) => barras({}, K, { vals: [20, 14, 17, 25, v.e], hi: 30, st: 5, rot: ['20', '14', '17', '25', '?'], on: 4, nota: 'meta: promedio 18' }) + K.l(60, Y0 - 18 / 30 * H, 320, Y0 - 18 / 30 * H, 'lg d'),
            v: { e: 5 }, metas: { e: 14 }, alto: 195, manijas: [man('e', 4, 5, 30, 1)], pista: 'Calcula cuánto deben sumar cinco datos y réstale lo que ya suman cuatro.' },
          '5 · 18 = 90 y ya hay 76: falta 14.')],
      ],
      'El del centro y el que más sale': [['Paso a paso: el centro de muchos',
        mira('Cinco barrios recogieron **38, 25, 41, 25 y 33** bolsas. Hallemos la **mediana** sin afán.',
          tarjetas([38, 25, 41, 25, 33]), { o: 0, x: 0, t: 'bolsas por barrio', r: '', s: '' }, 170, [
            ['Así, revueltos, el del medio todavía no dice nada.', {}],
            ['Se ordenan de menor a mayor. El 25 está dos veces y se escribe dos veces.', { o: 1, r: 'ordenados' }],
            ['Tacha uno de cada punta: el primero y el último.', { x: 1, r: 'una pareja menos' }],
            ['Tacha otra pareja de las puntas. Queda un solo dato en el medio.', { x: 2, r: 'queda el del centro' }],
            ['Ese es 33: la mediana, con dos datos a cada lado.', { r: 'mediana: 33' }, '$\\text{mediana} = 33$'],
            ['Sin ordenar, el del medio era 41, y estaría mal.', { s: 'primero ordenar' }],
            ['Con 7 datos es igual: se tachan 3 parejas y queda el cuarto.', { s: 'con 7 datos: el cuarto' }],
          ], 'Ordena sin saltarte los repetidos y toma el dato que deja la misma cantidad a cada lado.'),
        xpHaz('fichas', 'Ordena de menor a mayor **12, 7, 19, 7 y 15**, y pon abajo la **mediana**.',
          { slots: [...[0, 1, 2, 3, 4].map(i => ({ x: 36 + i * 67, y: 30, w: 60 })), { x: 170, y: 100, w: 90, et: 'mediana' }],
            fichas: ['12', '7', '19', '7', '15', '12', '19'], meta: ['7', '7', '12', '15', '19', '12'], alto: 160, pista: 'El menor se repite. La mediana es el tercero de la fila ya ordenada.' },
          'Ordenados: 7, 7, 12, 15, 19. El tercero, 12, es la mediana.')],
      ['Paso a paso: tres resúmenes',
        mira('Seis estudiantes tardan **9, 4, 12, 4, 13 y 6** minutos en llegar. Hallemos **promedio, mediana y moda**.',
          tablero([['promedio', '48 ÷ 6 = 8'], ['ordenados', '4, 4, 6, 9, 12, 13'], ['mediana', '(6 + 9) ÷ 2 = 7.5', 'fg'], ['moda', '4, sale dos veces', 'fo']]),
          { f: 0, t: '9, 4, 12, 4, 13, 6', r: '' }, 232, [
            ['Para el promedio, suma los seis: 48. Reparte entre 6 y da 8.', { f: 1 }, '$48 \\div 6 = 8$'],
            ['Para la mediana, primero se ordenan de menor a mayor.', { f: 2 }],
            ['Seis es un número par: en el centro quedan dos datos, 6 y 9.', { r: 'dos en el centro: 6 y 9' }],
            ['Los paréntesis ( ) dicen qué se hace primero: aquí, sumar 6 y 9.', { r: '6 + 9 = 15' }, '$6 + 9 = 15$'],
            ['Después se parte en dos: 15 ÷ 2 es 7.5. Esa es la mediana.', { f: 3, r: '15 ÷ 2 = 7.5' }, '$(6 + 9) \\div 2 = 7.5$'],
            ['La moda es el dato que más sale: el 4, dos veces.', { f: 4, r: 'tres respuestas distintas' }],
          ], 'Con cantidad par, la mediana está a mitad de camino entre los dos datos del centro.'),
        casillas('Datos: **10, 3, 5, 14, 3 y 7**. Completa.',
          [['promedio', '7'], ['mediana', '6'], ['moda', '3']], ['7', '6', '3', '42', '5', '14'],
          'Suma y divide; luego ordena y mira los dos del centro; al final busca el repetido.', 'Suman 42: promedio 7. Ordenados 3, 3, 5, 7, 10, 14: mediana 6 y moda 3.')],
      ],
      'El dato que jala y el que pesa': [['Paso a paso: qué cambia y qué no',
        mira('En la lista **4, 4, 4, 9, 14** el primer 4 se copió como **44**. Revisemos **uno por uno** qué resultados cambian.',
          tablero([['suma', 'era 35 y ahora 75', 'ff'], ['promedio', 'era 7 y ahora 15', 'ff'], ['mediana', 'era 4 y ahora 9', 'ff'], ['moda', 'era 4 y sigue 4', 'fo']]),
          { f: 0, t: 'un 4 se copió como 44', r: '' }, 232, [
            ['La lista nueva, ya ordenada, es 4, 4, 9, 14 y 44.', { r: 'ordenar la lista nueva' }],
            ['La suma usa todos los datos: pasa de 35 a 75. Cambia.', { f: 1, r: '' }, '$4 + 4 + 9 + 14 + 44 = 75$'],
            ['El promedio sale de la suma: de 7 pasa a 15. También cambia.', { f: 2 }, '$75 \\div 5 = 15$'],
            ['La mediana era 4. El dato saltó al otro lado del centro y ahora es 9.', { f: 3 }],
            ['La moda mira el repetido: el 4 todavía sale dos veces.', { f: 4 }],
            ['Si el dato cambiado sigue del mismo lado del centro, la mediana no se mueve.', { r: 'mira de qué lado queda' }],
          ], 'La suma y el promedio usan todos los datos; la mediana y la moda se revisan en la lista nueva.'),
        xpHaz('fichas', 'En **5, 8, 8, 11, 18** el 18 se copió como **38**. Pon el **promedio** y la **mediana** de la lista nueva.',
          { slots: [{ x: 110, y: 46, w: 90, et: 'promedio' }, { x: 230, y: 46, w: 90, et: 'mediana' }], fichas: ['14', '8', '10', '11', '70'], meta: ['14', '8'], alto: 96,
            pista: 'Suma otra vez los cinco datos. Para el centro, mira si el 38 cambió de lado.' },
          'Suman 70: promedio 14, antes era 10. La mediana sigue en 8.')],
      ],
      'Más difícil: juntar dos grupos': [['Paso a paso: escribir la solución',
        mira('Seis viajes duran **25, 40, 25, 30, 25 y 35** minutos. Escribamos la solución completa. «**Media**» es otro nombre del promedio.',
          tablero([['ordenados', '25, 25, 25, 30, 35, 40'], ['media', '180 ÷ 6 = 30'], ['mediana', '(25 + 30) ÷ 2 = 27.5', 'fg'], ['moda', '25, sale tres veces', 'fo']]),
          { f: 0, t: 'minutos de seis viajes', r: '' }, 232, [
            ['Primer renglón: la lista ordenada, de menor a mayor.', { f: 1 }],
            ['Segundo renglón: la suma es 180, y entre 6 viajes la media es 30.', { f: 2 }, '$180 \\div 6 = 30$'],
            ['El 3.º y el 4.º, o sea tercero y cuarto, están en el centro.', { r: 'centro: 25 y 30' }],
            ['La mediana es la mitad de su suma: 55 ÷ 2 = 27.5.', { f: 3, r: '' }, '$55 \\div 2 = 27.5$'],
            ['Si fueran 8 datos, los del centro serían el 4.º y el 5.º.', { r: 'con 8 datos: 4.º y 5.º' }],
            ['Último renglón: la moda es 25, porque sale tres veces.', { f: 4, r: '' }],
            ['La media, 30, quedó sobre la mediana: los viajes largos la jalan.', { r: 'media 30, mediana 27.5' }],
          ], 'Orden fijo: ordenar, hallar la media, ubicar el centro y buscar el repetido.'),
        casillas('Ya ordenados: **12, 12, 12, 14, 18, 20, 20, 28**. Completa.',
          [['suma', '136'], ['media', '17'], ['mediana', '16'], ['moda', '12']], ['136', '17', '16', '12', '14', '20'],
          'Son ocho datos: la mediana está entre el cuarto y el quinto.', '136 ÷ 8 = 17; (14 + 18) ÷ 2 = 16; el 12 sale tres veces.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con promedio, mediana y moda.',
          errores, cuatro([['mediana sin ordenar', 'ordenar primero'], ['no contar los ceros', 'el cero es un dato'], ['promediar promedios', 'sumar los totales'], ['aportes ÷ 3', 'aportes sumados']]), 196, [
            ['Error 1: tomar el del medio de una lista sin ordenar.', { f1: 1 }],
            ['Error 2: saltarse un dato que vale cero. También cuenta.', { f2: 1 }],
            ['Error 3: promediar los promedios de grupos con distinto tamaño.', { f3: 1 }],
            ['Error 4: dividir los aportes de una nota con pesos. Solo se suman.', { f4: 1 }],
            ['Notas 3.0, 4.0 y 4.4 con pesos 20, 30 y 50 %: aportan 0.6, 1.2 y 2.2.', {}, '$0.5 \\cdot 4.4 = 2.2$'],
            ['La definitiva es la suma de los aportes: 4.0.', {}, '$0.6 + 1.2 + 2.2 = 4.0$'],
            ['Dividida entre 3 daría cerca de 1.3, menor que todas las notas. Imposible.', {}],
          ], 'Con pesos que suman 100 %, la nota es la suma de los aportes y queda entre las notas.'),
        casillas('Un trabajo, **4.5**, vale el **60 %**; una exposición, **2.5**, vale el **40 %**.',
          [['aporte del trabajo', '2.7'], ['aporte de la exposición', '1.0'], ['nota definitiva', '3.7']], ['2.7', '1.0', '3.7', '3.5', '1.85', '7.0'],
          'Multiplica cada nota por su peso en decimal. Después junta los aportes.', '0.6 · 4.5 = 2.7 y 0.4 · 2.5 = 1.0: la nota es 3.7.')],
      ],
    },
    previo: {
      'El dato que jala y el que pesa': [['Antes: porcentajes y decimales',
        mira('Pronto habrá notas con **peso**. Repasemos: **%** significa «de cada cien» y se puede escribir con punto, como **decimal**.',
          decimos, { k: 0, t: 'una barra en 10 trozos', r: '', s: '' }, 170, [
            ['La barra entera es el 100 %. Cada trozo vale el 10 %.', { r: 'un trozo: 10 %' }],
            ['El 30 % son tres trozos: 30 de cada 100.', { k: 3, r: '30 %' }, '$30\\,\\% = \\tfrac{30}{100}$'],
            ['Como decimal se escribe 0.3: tres décimas, la misma parte.', { r: '30 % = 0.3' }, '$30\\,\\% = 0.3$'],
            ['El peso es cuánto vale algo en la nota. Aquí, un quiz que pesa 30 %.', { s: 'peso del quiz: 30 %' }],
            ['Si en el quiz sacas 4.0, multiplica: 3 · 40 son 120, con dos decimales 1.20.', { r: '0.3 · 4.0 = 1.2' }, '$0.3 \\cdot 4.0 = 1.2$'],
            ['Ese 1.2 es el aporte: lo que el quiz pone en la nota final.', { s: 'aporte del quiz: 1.2' }],
          ], 'El aporte de una nota es su peso, escrito como decimal, por la nota.'),
        casillas('Completa las tres cuentas.',
          [['20 % como decimal', '0.2'], ['0.2 · 4.5', '0.9'], ['0.5 · 3.0', '1.5']], ['0.2', '0.9', '1.5', '2.0', '9', '0.02'],
          'Un porcentaje se divide entre 100. Al multiplicar, cuenta los lugares tras el punto.', '20 % = 0.2; 0.2 · 4.5 = 0.9 y 0.5 · 3.0 = 1.5.')],
      ],
      'El del centro y el que más sale': [['Antes: poner en orden',
        mira('**Ordenar de menor a mayor** es poner primero el número más pequeño y de último el más grande.',
          tarjetas([14, 9, 21, 9]), { o: 0, h: 0, t: 'cuatro datos', r: '', s: '' }, 170, [
            ['Estos son los datos como llegaron: 14, 9, 21 y 9.', {}],
            ['Se busca el menor. Aquí es el 9.', { h: 1, r: 'el menor: 9' }],
            ['El 9 aparece dos veces: los dos van primero, uno al lado del otro.', { o: 1, h: 2, r: 'los dos 9 primero' }],
            ['De los que quedan va el 14, y de último el 21.', { h: 0, r: '9, 9, 14, 21' }],
            ['Cuenta al final: había 4 datos y en la fila deben quedar 4.', { s: 'ninguno se pierde' }],
          ], 'Al ordenar no se borra ni se junta ningún dato, aunque esté repetido.'),
        xpHaz('fichas', 'Ordena de menor a mayor **30, 18, 25 y 18**.',
          { slots: [0, 1, 2, 3].map(i => ({ x: 62 + i * 72, y: 34, w: 62 })), fichas: ['25', '18', '30', '18'], meta: ['18', '18', '25', '30'], alto: 70,
            pista: 'Empieza por el más pequeño. Si está repetido, van sus dos fichas.' },
          'Quedan 18, 18, 25 y 30: cuatro datos entraron y cuatro salen.')],
      ],
    },
    practica: {
      'Paso a paso: poner la línea': ['nivela-linea'],
      'Paso a paso: el dato que falta': ['dato-para-promedio'],
      'Paso a paso: el centro de muchos': ['ordena-centro'],
      'Paso a paso: tres resúmenes': ['centros-par'],
      'Paso a paso: qué cambia y qué no': ['dato-exagerado'],
      'Paso a paso: escribir la solución': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Repartir parejo, completar sumas, ordenar para el centro, ver qué cambia y sumar aportes con peso.',
  });

  // ============================================================================================ 3 · muestras y conclusiones
  const ventas = (v, K) => barras(v, K, { vals: [v.a, v.b], hi: 50, st: 10, rot: ['A', 'B'], on: v.on, nota: v.nota });
  // Dos barras que arrancan en el número p (el piso): lo que se dibuja de cada una es su dato menos el piso.
  const corte = (v, K) => {
    const a = v.a, b = v.b, alto = x => 100 * (x - v.p) / (b - v.p);
    let h = K.t(170, 20, v.t, 'ta') + K.l(60, 36, 60, 150, 'lm') + K.l(60, 150, 310, 150, 'lm') + K.t(52, 136, 'piso', 's tm', 'end') + K.t(52, 154, ent(v.p), 's tg', 'end');
    [[a, 90, 'A', 'fa'], [b, 210, 'B', 'fA']].forEach(([x, px, n, tono]) => {
      h += K.r(px, 150 - alto(x), 60, alto(x), tono, 3) + K.t(px + 30, 142 - alto(x), `${n}: ${x}`, 's') + K.t(px + 30, 169, `mide ${ent(x - v.p)}`, 's ta');
    });
    return h + K.t(170, 196, v.r, 'tg');
  };
  // Cuatro barras acostadas con su porcentaje y la línea de la meta.
  const meta = (v, K) => {
    let h = K.t(210, 22, 'meta: 70 %', 's tf');
    [['21 de 30', 70], ['26 de 40', 65], ['36 de 48', 75], ['17 de 25', 68]].forEach(([t, pc], i) => {
      const y = 36 + i * 36, f = clip(v.f - i);
      h += K.t(62, y + 17, t, 's', 'end') + K.r(70, y, 200, 24, 'fc', 4) + K.f(f, K.r(70, y, 2 * pc, 24, pc >= 70 ? 'fo' : 'ff', 4) + K.t(278, y + 17, `${pc} %`, 's', 'start'));
    });
    return h + K.l(210, 30, 210, 174, 'lg d') + K.t(170, 196, v.r, 'tg');
  };
  // Dos grupos de distinto tamaño con barras del mismo largo: x y y son los pintados de cada uno.
  const parte = (ta, tb, que) => (v, K) => {
    let h = '';
    [[ta, v.x, 30, 'A'], [tb, v.y, 102, 'B']].forEach(([tot, k, y, n]) => {
      h += K.t(20, y - 8, `grupo ${n}: ${tot} personas`, 's tm', 'start') + K.r(20, y, 300, 28, 'fc', 4) + K.r(20, y, 300 * k / tot, 28, n === 'A' ? 'fa' : 'fg', 4);
      h += K.t(320, y - 8, `${que}: ${ent(k)}`, 's', 'end');
    });
    return h + K.t(170, 160, v.r, 'b') + K.t(170, 186, v.s, 's tg');
  };
  const mezcla = (v, K) => {
    let h = K.t(20, 24, 'el municipio', 's tm', 'start') + K.t(20, 108, 'la muestra: 60 personas', 's tm', 'start'), x = 20;
    [[150, '50 %', 'centro', 'fa', 30], [105, '35 %', 'ladera', 'fg', 21], [45, '15 %', 'vereda', 'ff', 9]].forEach(([w, pc, n, tono, cuantos], i) => {
      h += caja(K, x, 32, w - 2, 32, pc, tono, 's') + K.t(x + w / 2, 82, n, 's');
      const g = v[`g${i + 1}`] || 0;
      h += K.r(x, 116, w - 2, 32, 'fn d', 8) + K.f(g, caja(K, x, 116, w - 2, 32, String(cuantos), tono, 'b'));
      x += w;
    });
    return h + K.t(170, 178, v.r, 'tg');
  };
  const cien = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    const n = ent(v.n);
    for (let i = 0; i < 100; i++) h += K.r(30 + (i % 10) * 13, 34 + Math.floor(i / 10) * 13, 11, 11, i < n ? 'fA' : 'fc', 2);
    return h + K.t(252, 68, v.a, 'b') + K.t(252, 106, v.b, 'b ta') + K.t(252, 144, v.c, 's tg') + K.t(170, 190, v.r, 's tm');
  };

  xpDetalla('icf-ma-datos-3', {
    antes: [
      ['Desde cero: signos para comparar',
        mira('Empecemos desde cero. **Comparar** es mirar dos cantidades y decir en qué se diferencian. Para eso hay unos signos.',
          ventas, { a: 30, b: 36, on: -1, nota: 'panes vendidos' }, 195, [
            ['El puesto A vendió 30 panes y el puesto B, 36.', {}],
            ['El signo − se lee «menos» y da la diferencia: 36 − 30 = 6.', { on: 1, nota: '36 − 30 = 6' }, '$36 - 30 = 6$'],
            ['El signo ÷ se lee «entre» y dice cuántas veces cabe uno en otro.', { nota: '36 ÷ 30 = 1.2' }, '$36 \\div 30 = 1.2$'],
            ['«El doble» es 2 veces, «el triple» 3 veces y «el cuádruple» 4 veces.', { on: -1, nota: 'veces: 2, 3, 4' }],
            ['El signo % es «de cada cien»: 6 de 30 es lo mismo que 20 de 100, el 20 %.', { on: 1, nota: '6 de 30 = 20 de 100' }, '$\\tfrac{6}{30} = \\tfrac{20}{100}$'],
            ['La raya de fracción 6/30 se lee «6 de 30» y también significa dividir.', { nota: '6/30 es 6 ÷ 30' }, '$\\tfrac{6}{30} = 6 \\div 30$'],
            ['Y el signo ≈ quiere decir «casi»: se usa cuando el número se redondea.', { nota: '≈ se lee «casi»' }],
          ], 'Menos da la diferencia, entre da las veces y el porcentaje compara sobre cien.'),
        casillas('Completa cada cuenta.',
          [['35 − 28', '7'], ['36 ÷ 12', '3'], ['el doble de 14', '28']], ['7', '3', '28', '63', '2', '42'],
          'Menos resta, entre cuenta cuántas veces cabe y el doble es dos veces.', '35 − 28 = 7, 36 ÷ 12 = 3 y 2 · 14 = 28.')],
      ['Desde cero: el eje y su piso',
        mira('En una gráfica de **barras**, la regla con números de la izquierda es el **eje**. El número donde empieza lo llamaremos **piso**.',
          ventas, { a: 0, b: 0, on: -1, eje: 0, ray: 0, nota: 'dos datos: 20 y 40' }, 195, [
            ['Cada dato es una barra: entre más alta, más cantidad.', { a: 20, b: 40 }],
            ['El eje es la línea parada. Aquí empieza en 0: ese es su piso.', { eje: 1, nota: 'piso: 0' }],
            ['Las líneas acostadas, las rayas, van de 10 en 10.', { eje: 0, ray: 1, nota: 'rayas de 10 en 10' }],
            ['Con piso 0, cada barra mide exactamente su dato: A mide 20.', { ray: 0, on: 0, nota: 'A mide 20' }],
            ['B mide 40: se ve el doble de alta, y de verdad es el doble.', { on: 1, nota: 'B es el doble de A' }, '$40 \\div 20 = 2$'],
          ], 'Con el eje desde cero, lo que se ve en las barras coincide con los números.'),
        xpHaz('dibujo', 'En una gráfica con piso 0, **A** vale **35** y **B** vale **70**. Sube las dos barras.',
          { dib: (v, K) => barras(v, K, { vals: [v.a, v.b], hi: 80, st: 20, rot: ['A', 'B'], on: -1 }), v: { a: 10, b: 10 }, metas: { a: 35, b: 70 }, alto: 195,
            manijas: [man('a', 0, 2, 80, 5), man('b', 1, 2, 80, 5)], pista: 'Las rayas van de 20 en 20. Mira entre cuáles cae cada número.' },
          '70 queda a la mitad entre 60 y 80, y mide el doble que 35.')],
    ],
    luego: {
      'El eje que engaña': [['Paso a paso: cortar el eje',
        mira('Una cancha se usó **90** horas y otra **96**. Subamos el **piso** hasta que B **parezca 4 veces** A.',
          corte, { a: 90, b: 96, p: 0, t: 'A: 90 horas, B: 96', r: '' }, 208, [
            ['Con piso 0, las dos barras se ven casi iguales.', {}],
            ['Lo que se dibuja de cada barra es su dato menos el piso.', { r: 'alto = dato − piso' }],
            ['Con piso 80, A mide 10 y B mide 16: B ya se nota más alta.', { p: 80, r: '16 no es 4 veces 10' }, '$96 - 80 = 16$'],
            ['Con piso 86, A mide 4 y B mide 10: son 2.5 veces.', { p: 86, r: '10 son 2.5 veces 4' }, '$10 \\div 4 = 2.5$'],
            ['Con piso 88, A mide 2 y B mide 8: B parece 4 veces A.', { p: 88, r: '8 son 4 veces 2' }, '$8 \\div 2 = 4$'],
            ['Los datos nunca cambiaron: la diferencia real sigue siendo 6.', { r: 'solo cambió el dibujo' }],
          ], 'Resta el piso a cada dato y compara esas alturas; prueba pisos hasta lograr las veces pedidas.'),
        xpHaz('dibujo', 'A vale **33** y B vale **45**. Mueve el **piso** hasta que B parezca **5 veces** más alta que A.',
          { dib: (v, K) => corte({ a: 33, b: 45, p: v.p, t: 'A: 33, B: 45', r: '' }, K), v: { p: 0 }, metas: { p: 30 }, alto: 250,
            manijas: [{ k: 'p', min: 0, max: 32, paso: 2, et: 'piso del eje' }], pista: 'Mira lo que mide cada barra: la de B debe ser cinco veces la de A.' },
          'Con piso 30, A mide 3 y B mide 15, que son cinco veces 3.')],
      ['Paso a paso: la diferencia de verdad',
        mira('Este dibujo arranca en **78**. Dos tiendas vendieron **80** y **92** camisetas. ¿Cuánto **más** vendió B?',
          corte, { a: 80, b: 92, p: 78, t: 'eje que empieza en 78', r: '' }, 208, [
            ['A mide 2 y B mide 14: en el dibujo B parece 7 veces A.', { r: 'el dibujo exagera' }],
            ['Para saber cuántas más, se restan los datos: 92 − 80 = 12.', { r: '12 camisetas más' }, '$92 - 80 = 12$'],
            ['Para el porcentaje, esas 12 se comparan con A, lo que vendió A.', { r: '12 sobre 80' }],
            ['12 ÷ 80 es 0.15, y por 100 son 15 %.', { r: '0.15 · 100 = 15' }, '$12 \\div 80 = 0.15$'],
            ['Con el piso en 0 se ve la verdad: B es apenas 15 % más alta.', { p: 0, t: 'eje que empieza en 0', r: 'B: 15 % más que A' }],
            ['«Cuánto más que A» se divide entre A, no entre B ni entre alturas.', { r: 'dividir entre A' }],
          ], 'Unidades de más: resta los datos. Porcentaje más que A: esa resta ÷ A · 100.'),
        casillas('Un eje empieza en 18. El puesto A vendió **20** y el B, **27**.',
          [['unidades que B vendió de más', '7'], ['porcentaje más que A', '35 %']], ['7', '35 %', '9', '26 %', '135 %', '350 %'],
          'Resta los datos, no las alturas del dibujo. Compara esa resta con lo de A.', '27 − 20 = 7 y 7 ÷ 20 = 0.35, es decir, 35 %.')],
      ],
      'Grupos de distinto tamaño': [['Paso a paso: los que llegan a la meta',
        mira('Cuatro equipos anotan aciertos. ¿Cuáles llegan al **70 % o más**? Calculamos el porcentaje de **cada uno**.',
          meta, { f: 0, r: '' }, 208, [
            ['«70 % o más» incluye el 70 justo: tocar la línea ya cuenta.', { r: '70 % también entra' }],
            ['21 de 30: 21 ÷ 30 es 0.7, o sea 70 %. Entra.', { f: 1, r: '21 ÷ 30 = 0.7: entra' }, '$21 \\div 30 = 0.7$'],
            ['26 de 40 son 0.65: es 65 %. Se queda corto.', { f: 2, r: '65 %: no llega' }, '$26 \\div 40 = 0.65$'],
            ['36 de 48 son 0.75: es 75 %. Entra.', { f: 3, r: '75 %: entra' }, '$36 \\div 48 = 0.75$'],
            ['En 17 de 25, multiplica arriba y abajo por 4: 68 de 100.', { f: 4, r: '68 %: no llega' }, '$\\tfrac{17}{25} = \\tfrac{68}{100}$'],
            ['Con 26 aciertos se pierde frente a 21: importa de cuántos intentos son.', { r: 'entran dos equipos' }],
          ], 'Halla el porcentaje de cada grupo y compáralo con la meta; «o más» incluye la meta.'),
        xpHaz('rejilla', 'Toca **todos** los grupos donde aprobaron el **40 % o más**.',
          { f: 2, c: 2, cw: 110, ch: 44, celda: i => ['9 de 20', '14 de 40', '10 de 25', '21 de 60'][i], unoAUno: true, meta: [0, 2], pista: 'Pasa cada pareja a porcentaje y compárala con 40; el 40 justo también entra.' },
          '9 de 20 es 45 % y 10 de 25 es 40 %. Los otros dos son 35 %.')],
      ['Paso a paso: la misma proporción',
        mira('En el grupo A, **14 de 35** van en bicicleta. En el B hay **60**. ¿Cuántos deben ir en bici para la **misma proporción**?',
          parte(35, 60, 'en bici'), { x: 0, y: 0, r: '', s: '' }, 200, [
            ['«Proporción» es qué parte del grupo es: misma proporción, mismo porcentaje.', { x: 14, r: 'A: 14 de 35' }],
            ['En A: 14 ÷ 35 es 0.4, o sea 40 %.', { r: '14 ÷ 35 = 0.4', s: '40 %' }, '$14 \\div 35 = 0.4$'],
            ['En B se saca ese 40 % de 60. El 10 % de 60 son 6.', { r: '10 % de 60 = 6' }, '$60 \\div 10 = 6$'],
            ['Cuatro veces 6 son 24: esos deben ir en bicicleta.', { y: 24, r: 'B: 24 de 60' }, '$4 \\cdot 6 = 24$'],
            ['Las dos barras quedan pintadas hasta el mismo punto.', { s: 'las dos van en 40 %' }],
            ['Trampa: sumar 25 porque B tiene 25 más daría 39, que es el 65 %.', { r: '39 de 60 no es 40 %' }],
          ], 'Saca el porcentaje del primer grupo y aplícalo al tamaño del segundo.'),
        xpHaz('dibujo', 'En el grupo A, **21 de 28** reciclan. En B hay **40**. Mueve hasta tener la **misma proporción**.',
          { dib: (v, K) => parte(28, 40, 'reciclan')({ x: 21, y: v.y, r: '', s: '' }, K), v: { y: 0 }, metas: { y: 30 }, alto: 238,
            manijas: [{ k: 'y', min: 0, max: 40, paso: 1, et: 'reciclan en B' }], pista: 'Piensa qué parte de 28 son 21 y toma esa misma parte de 40.' },
          '21 de 28 son tres cuartos, 75 %; tres cuartos de 40 son 30.')],
      ],
      'La muestra': [['Paso a paso: una muestra con la misma mezcla',
        mira('Un municipio tiene **50 %** de gente en el centro, **35 %** en la ladera y **15 %** en la vereda. Armemos una muestra de **60**.',
          mezcla, { g1: 0, g2: 0, g3: 0, r: '' }, 196, [
            ['La muestra debe tener la misma mezcla que el municipio.', { r: 'mismos porcentajes' }],
            ['Centro: el 50 % es la mitad de 60, o sea 30 personas.', { g1: 1, r: '60 ÷ 2 = 30' }, '$60 \\div 2 = 30$'],
            ['Ladera: el 10 % de 60 es 6, así que el 30 % son 18.', { r: '30 % = 3 · 6 = 18' }, '$3 \\cdot 6 = 18$'],
            ['Falta un 5 %, que es 3. La ladera lleva 18 + 3 = 21.', { g2: 1, r: '18 + 3 = 21' }, '$18 + 3 = 21$'],
            ['Vereda: 15 % es un 10 % más un 5 %: 6 + 3 = 9.', { g3: 1, r: '6 + 3 = 9' }, '$6 + 3 = 9$'],
            ['Comprueba: 30 + 21 + 9 son 60. Tomar 20 de cada zona estaría mal.', { r: '30 + 21 + 9 = 60' }, '$30 + 21 + 9 = 60$'],
          ], 'Aplica cada porcentaje de la población al tamaño de la muestra y revisa que sumen.'),
        casillas('Hay **70 %** en grado 10 y 11, **25 %** en 8 y 9, y **5 %** en otros. La muestra es de **80**.',
          [['70 % de 80', '56'], ['25 % de 80', '20'], ['5 % de 80', '4']], ['56', '20', '4', '70', '25', '5'],
          'El 10 % de 80 son 8; el 25 % es la cuarta parte.', '56 + 20 + 4 = 80: la misma mezcla.')],
      ],
      'Más difícil: lo que sí se concluye': [['Paso a paso: escribir la conclusión',
        mira('¿A la gente de un municipio le gusta leer? Preguntaron en un **club de lectura**: **36 de 40** dijeron que sí.',
          tablero([['como decimal', '36 ÷ 40 = 0.9'], ['porcentaje', '0.9 · 100 = 90 %'], ['de dónde', 'solo del club', 'ff'], ['¿para todos?', 'no se puede', 'ff']]),
          { f: 0, t: '36 de 40 en un club de lectura', r: '' }, 232, [
            ['Primero la cuenta: 36 de 40 como decimal es 0.9.', { f: 1 }, '$36 \\div 40 = 0.9$'],
            ['Multiplicado por 100 queda el porcentaje: 90 % de la muestra.', { f: 2 }, '$0.9 \\cdot 100 = 90$'],
            ['Después pregunta de dónde salió la muestra: solo del club.', { f: 3 }],
            ['Quien va a ese club ya disfruta leer: la muestra está sesgada, o sea cargada.', { r: 'sesgada: cargada a un lado' }],
            ['Entonces el 90 % no sirve para hablar de todo el municipio.', { f: 4, r: '' }],
            ['La cuenta puede estar bien y la conclusión mal: se revisan las dos.', { r: 'revisa cuenta y muestra' }],
          ], 'Primero se calcula el porcentaje; después se mira a quiénes se preguntó antes de generalizar.'),
        casillas('Preguntaron a **20** hinchas en un estadio si les gusta el fútbol: **19** dijeron que sí.',
          [['19 ÷ 20', '0.95'], ['en porcentaje', '95 %'], ['¿vale para toda la ciudad?', 'no']], ['0.95', '95 %', 'no', 'sí', '19 %', '0.19'],
          'Calcula primero. Luego piensa quiénes van a un estadio.', '95 % de esos hinchas; el estadio no representa a la ciudad.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con gráficas, grupos y encuestas.',
          errores, cuatro([['creerle a la altura', 'mirar los números'], ['comparar cantidades', 'comparar porcentajes'], ['grande: sirve siempre', 'que todos puedan salir'], ['inventar la causa', 'solo lo preguntado']]), 196, [
            ['Error 1: comparar alturas sin mirar dónde está el piso del eje.', { f1: 1 }],
            ['Error 2: comparar cantidades cuando los grupos tienen distinto tamaño.', { f2: 1 }],
            ['28 de 35 es 80 % y 33 de 60 es 55 %: gana 28, aunque 33 sea mayor.', {}, '$28 \\div 35 = 0.8$'],
            ['Error 3: creer que una muestra grande sirve aunque esté cargada.', { f3: 1 }],
            ['Error 4: sacar causas, o hablar de gente a la que no se preguntó.', { f4: 1 }],
            ['Antes de marcar: ¿qué porcentaje es?, ¿de quién habla?, ¿qué se preguntó?', {}],
          ], 'Números antes que dibujos, porcentajes entre grupos y conclusiones solo sobre lo preguntado.'),
        casillas('En el taller A aprobaron **31 de 50** y en el B, **17 de 20**. Compara.',
          [['porcentaje de A', '62 %'], ['porcentaje de B', '85 %'], ['taller con mejor resultado', 'B']], ['62 %', '85 %', 'A', 'B', '31 %', '17 %'],
          'Divide los aprobados de cada taller entre su propio total.', '31 ÷ 50 = 62 % y 17 ÷ 20 = 85 %: gana B con menos aprobados.')],
      ],
    },
    previo: {
      'Grupos de distinto tamaño': [['Antes: de la parte al porcentaje',
        mira('Para comparar grupos hay que saber convertir «**tantos de tantos**» en porcentaje. Hay dos caminos.',
          cien, { n: 0, t: '9 de 25', a: '', b: '', c: '', r: '' }, 204, [
            ['Tenemos 9 de 25. La meta es saber cuántos serían de cada 100.', { a: '9 de 25' }],
            ['Camino 1: 25 cabe 4 veces en 100. Multiplica arriba y abajo por 4.', { c: 'por 4' }, '$25 \\cdot 4 = 100$'],
            ['9 por 4 son 36: es 36 de 100, o sea 36 %.', { n: 36, b: '36 %', r: '9 de 25 = 36 de 100' }, '$\\tfrac{9}{25} = \\tfrac{36}{100}$'],
            ['Camino 2, para 7 de 20: divide 7 ÷ 20, que da 0.35.', { n: 0, t: '7 de 20', a: '7 ÷ 20', b: '0.35', c: '', r: '' }, '$7 \\div 20 = 0.35$'],
            ['Y por 100 son 35: pintas 35 cuadritos de 100.', { n: 35, b: '35 %', c: 'por 100', r: '7 de 20 = 35 %' }, '$0.35 \\cdot 100 = 35$'],
          ], 'Porcentaje = parte ÷ total · 100, o llevar la fracción a un total de 100.'),
        casillas('Convierte cada pareja en porcentaje.',
          [['13 de 20', '65 %'], ['11 de 50', '22 %'], ['6 de 8', '75 %']], ['65 %', '22 %', '75 %', '13 %', '11 %', '68 %'],
          'Divide la parte entre el total y multiplica por 100.', '13 ÷ 20 = 0.65, 11 ÷ 50 = 0.22 y 6 ÷ 8 = 0.75.')],
      ],
    },
    practica: {
      'Paso a paso: cortar el eje': ['sube-piso'],
      'Paso a paso: la diferencia de verdad': ['diferencia-real'],
      'Paso a paso: los que llegan a la meta': ['pasan-porciento'],
      'Paso a paso: la misma proporción': ['misma-proporcion'],
      'Paso a paso: una muestra con la misma mezcla': ['muestra-parecida'],
      'Paso a paso: escribir la conclusión': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Mirar el piso del eje, comparar porcentajes, armar muestras parecidas y concluir solo lo preguntado.',
  });
}
;
//#archivo js/explora-det-icf-ma-dispersion.js
// Lecciones muy detalladas del mundo «icf-ma-dispersion» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-ecuaciones.js
// Lecciones muy detalladas del mundo «icf-ma-ecuaciones» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-espacio.js
// Lecciones muy detalladas del mundo «icf-ma-espacio» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-finanzas.js
// Lecciones muy detalladas del mundo «icf-ma-finanzas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-forma.js
// Lecciones muy detalladas del mundo «icf-ma-forma» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-lineal.js
// Lecciones muy detalladas del mundo «icf-ma-lineal» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-medida.js
// Lecciones muy detalladas del mundo «icf-ma-medida» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios
// van intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const T = s => `$\\text{${s}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([tex, r]) => ({ tex, r })), fichas, pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h + K.t(170, 214, v.r || '', 'ta');
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), { r: '' });
  // Renglones sueltos en una columna, que aparecen de a uno (n = cuántos se ven); el último resalta.
  const columna = (K, x, y, lineas, n, dy = 28) => lineas.map((s, i) => K.f(clip(n - i), K.t(x, y + i * dy, s, i === lineas.length - 1 ? 'ta' : ''))).join('');
  // Rayas de una cuadrícula dentro de un rectángulo.
  const rayas = (K, x, y, a, b, u) => {
    let h = '';
    for (let i = 1; i < a; i++) h += K.l(x + i * u, y, x + i * u, y + b * u, 'ls');
    for (let j = 1; j < b; j++) h += K.l(x, y + j * u, x + a * u, y + j * u, 'ls');
    return h;
  };

  // ================================================================================================== 1 · perímetro y área
  const figuras = (v, K) => {
    let h = K.f(v.r, K.r(14, 56, 100, 64, 'fa', 2) + K.t(64, 146, 'rectángulo', 's tm'));
    h += K.f(v.c, K.r(134, 52, 68, 68, 'fg', 2) + K.t(168, 146, 'cuadrado', 's tm'));
    h += K.f(v.t, K.p([[222, 120], [326, 120], [286, 48]], 'fa') + K.t(274, 146, 'triángulo', 's tm') + K.c(286, 48, 4, 'fk'));
    h += K.f(v.b, K.l(222, 120, 326, 120, 'lg gr') + K.t(274, 166, 'base', 's tg'));
    h += K.f(v.h, K.l(286, 48, 286, 120, 'lf d') + K.pl([[286, 111], [295, 111], [295, 120]], 'lf') + K.t(286, 34, 'altura', 's tf'));
    return h + K.f(v.s, K.pl([[14, 56], [114, 56], [114, 120], [14, 120], [14, 56]], 'lf gr') + K.t(64, 34, 'borde', 's tf') + K.t(64, 93, 'superficie', 's'));
  };
  // Un rectángulo de 7 × 8 y un triángulo de base 16 y altura h, a la misma escala.
  const U1 = 9;
  const gemelas = (v, K) => {
    const y = 130, H = v.h * U1;
    let h = K.r(30, y - 8 * U1, 7 * U1, 8 * U1, 'fg', 2) + K.t(61, y + 18, '7', 's tg') + K.t(22, y - 31, '8', 's tg', 'end') + K.t(61, y - 30, '56', 'b');
    h += K.f(v.c, K.r(160, y - H, 16 * U1, H, 'fn d', 0));
    h += K.p([[160, y], [160 + 16 * U1, y], [232, y - H]], 'fa') + K.t(232, y + 18, '16', 's ta') + K.l(232, y - H, 232, y, 'lf d') + K.t(232, y - H - 7, v.et, 's tf');
    return h + K.t(170, 20, v.t, 'ta') + K.t(170, 178, v.r, 'tg');
  };
  // Un marco de varillas de 10 y 6 que se inclina hasta altura h.
  const marco = (v, K) => {
    const u = 18, b = 10 * u, L = 6 * u, H = v.h * u, s = Math.sqrt(Math.max(0, L * L - H * H)), x = 30, y = 150;
    let g = K.p([[x, y], [x + b, y], [x + b + s, y - H], [x + s, y - H]], 'fa');
    if (s > 1) g += K.f(v.c, K.p([[x, y], [x + s, y], [x + s, y - H]], 'fg') + K.p([[x + b, y], [x + b + s, y], [x + b + s, y - H]], 'fn d') + K.ar(x + s / 2, y + 28, x + b + s / 2, y + 28, 'lg'));
    g += K.l(x + s, y, x + s, y - H, 'lf d') + K.t(x + s + 7, y - H / 2 + 5, v.alt, 's tf', 'start');
    return g + K.t(x + b / 2, y + 18, 'base: 10', 's ta') + K.t(170, 20, v.t, 'ta') + K.t(170, 194, v.r, 'tg');
  };
  const trapecios = (v, K) => {
    let h = K.f(v.p, K.l(10, 60, 180, 60, 'lm d') + K.l(10, 120, 180, 120, 'lm d') + K.t(95, 30, 'paralelas', 's tm'));
    h += K.f(v.t, K.p([[20, 120], [170, 120], [130, 60], [50, 60]], 'fa') + K.t(95, 148, 'trapecio', 's ta'));
    h += K.f(v.b, K.l(20, 120, 170, 120, 'lg gr') + K.l(50, 60, 130, 60, 'lg gr') + K.t(95, 52, 'base', 's tg') + K.t(95, 111, 'base', 's tg'));
    h += K.f(v.m, K.t(95, 176, 'promedio de 8 y 4: 6', ''));
    h += K.f(v.r, K.p([[260, 44], [310, 94], [260, 144], [210, 94]], 'fg') + K.t(260, 166, 'rombo', 's tg'));
    return h + K.f(v.d, K.l(210, 94, 310, 94, 'lf') + K.l(260, 44, 260, 144, 'lf') + K.t(260, 190, 'dos diagonales', 's tf'));
  };
  // Trapecio de bases 15 y 9 y altura 4, con el rectángulo de base 12.
  const jardinera = (v, K) => {
    const u = 14, y = 128, H = 72, B = 15 * u, b = 9 * u, x = 170 - B / 2;
    let h = K.p([[x, y], [x + B, y], [170 + b / 2, y - H], [170 - b / 2, y - H]], 'fa') + K.t(170, y + 18, '15', 's ta') + K.t(170, y - H - 8, '9', 's ta') + K.t(x + B + 8, y - 30, '4', 's tm');
    h += K.f(v.m, K.r(170 - 6 * u, y - H, 12 * u, H, 'fg', 0) + K.t(170, y - H / 2 + 5, 'base 12', 'b'));
    return h + K.t(170, 20, v.t, 'ta') + K.t(170, 178, v.r, 'tg');
  };
  // Rombo de diagonales 10 y d dentro de su caja.
  const cometa = (v, K) => {
    const u = 11, cx = 90, cy = 96, a = 5 * u, b = v.d * u / 2;
    let h = K.f(v.c, K.r(cx - a, cy - b, 2 * a, 2 * b, 'fn d', 0));
    h += K.f(v.q, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => K.p([[cx + i * a, cy], [cx + i * a, cy + j * b], [cx, cy + j * b]], 'fg')).join(''));
    h += K.p([[cx - a, cy], [cx, cy - b], [cx + a, cy], [cx, cy + b]], 'fa') + K.l(cx - a, cy, cx + a, cy, 'lg') + K.t(cx, cy + 66, 'diagonal: 10', 's tg');
    h += K.f(v.e, K.l(cx, cy - b, cx, cy + b, 'lf') + K.t(cx, 24, v.et, 's tf'));
    return h + columna(K, 256, 54, ['área pedida: 45', 'caja: 2 · 45 = 90', '90 ÷ 10 = 9', 'diagonal: 9'], v.n, 32);
  };
  // Un triángulo con la base parada de 8 y el vértice libre a h de la base, a altura y.
  const parada = (v, K) => {
    const u = 18, x = 50, y0 = 170, vx = x + v.h * u, vy = y0 - v.y * u;
    let g = K.p([[x, y0], [x, y0 - 8 * u], [vx, vy]], 'fa') + K.l(x, y0, x, y0 - 8 * u, 'lg gr') + K.t(x - 8, y0 - 4 * u + 5, '8', 'b tg', 'end');
    g += K.f(v.d, K.l(x, vy, vx, vy, 'lf d') + K.t((x + vx) / 2, vy - 7, ent(v.h), 's tf')) + K.c(vx, vy, 4.5, 'fF');
    return g + columna(K, 260, 54, ['área pedida: 20', '2 · 20 = 40', '40 ÷ 8 = 5', 'altura: 5'], v.n, 32);
  };
  const corral = (v, K) => {
    const u = 13, x = 22, y = 34, w = 12 * u, a = 9 * u;
    let h = K.r(x, y, w, a, 'fa', 2) + K.t(x + w / 2, y - 9, '12 m', 's tm') + K.t(x + w / 2, y + a / 2 + 5, 'corral', '');
    h += K.t(x + w + 8, y + a / 2 + 5, '9 m', 's tm', 'start');
    h += K.f(v.v, K.pl([[x + 5 * u, y + a], [x, y + a], [x, y], [x + w, y], [x + w, y + a], [x + 7 * u, y + a]], 'lg gr'));
    h += K.f(v.p, K.l(x + 5 * u, y + a, x + 7 * u, y + a, 'lf d') + K.t(x + 6 * u, y + a + 19, 'puerta: 2 m', 's tf'));
    return h + columna(K, 274, 50, ['borde: 42', '42 − 2 = 40', '2 · 40 = 80', '80 · 3 = 240'], v.n, 32);
  };

  xpDetalla('icf-ma-medida-1', {
    antes: [
      ['Desde cero: figuras y sus partes',
        mira('Empecemos desde cero. Antes de medir, conozcamos las **figuras** y los **nombres** de sus partes.',
          figuras, { r: 0, c: 0, t: 0, b: 0, h: 0, s: 0 }, 186, [
            ['Un rectángulo tiene cuatro lados y cuatro esquinas rectas, como una hoja.', { r: 1 }],
            ['Un cuadrado es un rectángulo especial: sus cuatro lados miden lo mismo.', { c: 1 }],
            ['Un triángulo tiene tres lados y tres puntas, que se llaman vértices.', { t: 1 }],
            ['La base es el lado sobre el que se apoya la figura.', { b: 1 }],
            ['La altura va de la base a la punta de arriba, derecha, formando esquina recta.', { h: 1 }],
            ['El borde es la orilla; la superficie es todo lo que queda adentro.', { s: 1 }],
          ], 'Base y altura se miden en ángulo recto entre sí; borde es la orilla y superficie, lo de adentro.'),
        xpHaz('hoja', 'Un triángulo de cartón está parado sobre una mesa y piden su **altura**. Toca qué hay que medir.',
          { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El lado inclinado de la izquierda.'], ['Desde la mesa, en línea derecha, hasta la punta de arriba.'], ['Toda la orilla del cartón.']], pista: 'La altura no va torcida: piensa en cómo medirías cuánto sube desde la mesa.' },
          'La altura va derecha desde la base hasta la punta.')],
    ],
    previo: {
      'El promedio de las bases': [['Antes: trapecio y rombo',
        mira('Faltan dos figuras con nombre propio: el **trapecio** y el **rombo**. Y dos palabras: **paralelas** y **diagonal**.',
          trapecios, { p: 0, t: 0, b: 0, m: 0, r: 0, d: 0 }, 200, [
            ['Dos líneas paralelas van siempre a la misma distancia, como los rieles.', { p: 1 }],
            ['Un trapecio tiene cuatro lados, y dos de ellos son paralelos.', { t: 1 }],
            ['Esos dos lados paralelos son sus bases: casi siempre una es más larga.', { b: 1 }],
            ['El promedio de dos números está a mitad de camino: se suman y se parten en 2.', { m: 1 }, '$(8 + 4) \\div 2 = 6$'],
            ['Un rombo tiene los cuatro lados iguales, como una cometa pareja.', { r: 1 }],
            ['Sus diagonales son las dos líneas que van de punta a punta y se cruzan.', { d: 1 }],
          ], 'Trapecio: dos bases paralelas. Rombo: cuatro lados iguales y dos diagonales.'),
        casillas('Halla el **promedio** de cada pareja.',
          [[T('promedio de 18 y 4'), '11'], [T('promedio de 9 y 21'), '15']], ['11', '15', '22', '30', '7', '6'],
          'Suma los dos números y parte el resultado en dos.', '(18 + 4) ÷ 2 = 11 y (9 + 21) ÷ 2 = 15.')],
      ],
    },
    luego: {
      'Medio rectángulo': [['Paso a paso: igualar dos áreas',
        mira('Una ventana de **7 por 8** y un banderín en triángulo de base **16** deben cubrir lo **mismo**. ¿Qué altura lleva?',
          gemelas, { h: 2, c: 0, t: 'ventana y banderín', et: 'h = ?', r: '' }, 188, [
            ['La ventana mide 7 de base y 8 de alto: su área es 56.', {}, '$7 \\cdot 8 = 56$'],
            ['El banderín tiene base 16, y no sabemos su altura. Debe cubrir 56.', { r: 'meta: área 56' }],
            ['El triángulo es la mitad de su caja. La caja debe valer el doble: 112.', { c: 1, r: 'caja: 2 · 56 = 112' }, '$2 \\cdot 56 = 112$'],
            ['La caja mide base por altura: 112 repartido en una base de 16 da 7.', { h: 7, et: 'h = 7', r: '112 ÷ 16 = 7' }, '$112 \\div 16 = 7$'],
            ['Comprueba: 16 por 7 son 112, y la mitad es 56. Cubren lo mismo.', { r: '16 · 7 ÷ 2 = 56' }, '$\\tfrac{16 \\cdot 7}{2} = 56$'],
          ], 'Para igualar áreas: halla la que conoces, duplícala y reparte entre la base del triángulo.'),
        xpHaz('dibujo', 'Un rectángulo mide **6 por 5**. Mueve la altura del triángulo de base **20** hasta que cubra **lo mismo**.',
          { dib: (v, K) => K.r(30, 74, 54, 45, 'fg', 2) + K.t(57, 137, '6', 's tg') + K.t(22, 101, '5', 's tg', 'end') + K.p([[130, 119], [310, 119], [220, 119 - v.h * 9]], 'fa') + K.t(220, 137, '20', 's ta') + K.l(220, 119 - v.h * 9, 220, 119, 'lf d') + K.t(170, 20, `altura: ${ent(v.h)}`, 'ta'),
            v: { h: 1 }, metas: { h: 3 }, alto: 210, manijas: [{ k: 'h', min: 1, max: 8, paso: 1, et: 'altura' }], pista: 'Halla el área del rectángulo; la caja del triángulo debe valer el doble.' },
          '6 · 5 = 30 y 20 · 3 ÷ 2 = 30.')],
      ['Paso a paso: un marco que se acuesta',
        mira('Un marco hecho con dos varillas de **10** y dos de **6** se empuja de lado. ¿Qué pasa con su **área**?',
          marco, { h: 6, c: 0, alt: '6', t: 'marco derecho', r: 'área: 10 · 6 = 60' }, 204, [
            ['Derecho es un rectángulo: 10 de base por 6 de alto, área 60.', {}, '$10 \\cdot 6 = 60$'],
            ['Al empujarlo se aplasta. Las varillas miden igual, pero sube menos.', { h: 5, alt: '5', t: 'inclinado', r: 'las varillas no cambian' }],
            ['Se llama paralelogramo: sus lados de enfrente nunca se cruzan, aunque se alarguen.', { t: 'paralelogramo' }],
            ['Corta el triángulo de un lado y pégalo al otro: sale un rectángulo.', { c: 1, r: 'rectángulo de 10 por 5' }],
            ['Por eso el área es base por altura: 10 por 5 son 50. No uses el 6.', { r: 'área: 10 · 5 = 50' }, '$10 \\cdot 5 = 50$'],
            ['Para un área de 20, la altura debe ser 20 entre 10: apenas 2.', { h: 2, c: 0, alt: '2', r: '20 ÷ 10 = 2 de altura' }, '$20 \\div 10 = 2$'],
          ], 'En un marco inclinado el área es base por altura derecha, no por la varilla torcida.'),
        casillas('Otro marco tiene **base 9**. Completa.',
          [[T('altura para un área de 45'), '5'], [T('área con altura 2'), '18']], ['5', '18', '36', '7', '11'],
          'La base no cambia. Para la altura se divide; para el área se multiplica.', '45 ÷ 9 = 5 y 9 · 2 = 18.')],
      ],
      'El promedio de las bases': [['Paso a paso: del trapecio al rectángulo',
        mira('Una jardinera en trapecio tiene bases **15** y **9** y altura **4**. ¿Qué **rectángulo** de igual altura cubre lo mismo?',
          jardinera, { m: 0, t: 'jardinera', r: '' }, 188, [
            ['Las dos bases son las líneas paralelas: la de abajo 15 y la de arriba 9.', {}],
            ['La base del rectángulo es el promedio: primero se suman, dan 24.', { r: '15 + 9 = 24' }, '$15 + 9 = 24$'],
            ['Y la mitad de 24 es 12. Esa es la base que buscamos.', { m: 1, r: '24 ÷ 2 = 12' }, '$24 \\div 2 = 12$'],
            ['Las puntas que sobran abajo llenan los huecos de arriba.', { r: 'sobra y falta lo mismo' }],
            ['El rectángulo de 12 por 4 tiene área 48, igual que la jardinera.', { r: '12 · 4 = 48' }, '$12 \\cdot 4 = 48$'],
            ['Ojo: 24 no sirve como base. Falta partirlo en dos.', {}],
          ], 'La base del rectángulo gemelo es la suma de las bases del trapecio partida en dos.'),
        xpHaz('dibujo', 'Un trapecio tiene bases **17** y **5**. Estira el rectángulo, de la misma altura, hasta que cubra **lo mismo**.',
          { dib: (v, K) => K.p([[40, 90], [261, 90], [183, 40], [118, 40]], 'fg') + K.t(150, 108, '17', 's tg') + K.t(150, 32, '5', 's tg') + K.r(40, 114, v.w * 13, 50, 'fa', 2) + K.t(40 + v.w * 6.5, 145, ent(v.w), 'b'),
            v: { w: 3 }, metas: { w: 11 }, alto: 230, manijas: [{ k: 'w', min: 2, max: 18, paso: 1, et: 'base del rectángulo' }], pista: 'La base que buscas está a mitad de camino entre las dos bases.' },
          '(17 + 5) ÷ 2 = 11.')],
      ['Paso a paso: la diagonal que falta',
        mira('Una cometa en rombo tiene una diagonal de **10** y debe cubrir **45**. ¿Cuánto mide la **otra**?',
          cometa, { d: 6, c: 0, e: 0, q: 0, et: 'otra: ?', n: 0 }, 180, [
            ['Conocemos una diagonal, la acostada, y el área que se quiere.', { n: 1 }],
            ['El rombo cabe en una caja que mide lo mismo que sus dos diagonales.', { c: 1, e: 1 }],
            ['Ocupa justo la mitad: las cuatro esquinas pintadas suman otro tanto.', { q: 1 }],
            ['Entonces la caja vale el doble del área: 90.', { n: 2 }, '$2 \\cdot 45 = 90$'],
            ['Diez por la otra diagonal debe dar 90: la otra mide 9.', { d: 9, et: 'otra: 9', n: 3 }, '$90 \\div 10 = 9$'],
            ['Comprueba: 10 por 9 son 90 y la mitad es 45.', { n: 4 }, '$\\tfrac{10 \\cdot 9}{2} = 45$'],
          ], 'La diagonal que falta es el doble del área dividido entre la diagonal conocida.'),
        xpHaz('dibujo', 'Un rombo tiene una diagonal de **8**. Estira la otra hasta que el área sea **20**.',
          { dib: (v, K) => K.p([[130, 70], [170, 70 - v.d * 5], [210, 70], [170, 70 + v.d * 5]], 'fa') + K.l(130, 70, 210, 70, 'lg') + K.l(170, 70 - v.d * 5, 170, 70 + v.d * 5, 'lf') + K.t(238, 75, '8', 'tg') + K.t(60, 75, `otra: ${ent(v.d)}`, 'tf'),
            v: { d: 2 }, metas: { d: 5 }, alto: 200, manijas: [{ k: 'd', min: 2, max: 10, paso: 1, et: 'la otra diagonal' }], pista: 'Duplica el área para tener la caja y mira cuántas veces cabe el 8.' },
          '8 · 5 ÷ 2 = 20.')],
      ['Paso a paso: la base parada',
        mira('Un triángulo tiene la base **parada**, de **8**. ¿A cuánto de ella va el vértice para que el área sea **20**?',
          parada, { h: 2, y: 3, d: 0, n: 0 }, 186, [
            ['La base puede estar de pie. Aquí es el lado izquierdo y mide 8.', { n: 1 }],
            ['La altura es la distancia derecha de la base al vértice: ahora va acostada.', { d: 1 }],
            ['Subir o bajar el vértice no cambia esa distancia, ni el área.', { y: 6 }],
            ['Base por altura debe dar el doble del área, o sea 40.', { n: 2 }, '$2 \\cdot 20 = 40$'],
            ['40 entre 8 es 5: el vértice va a 5 cuadros de la base.', { h: 5, n: 3 }, '$40 \\div 8 = 5$'],
            ['La altura se cuenta desde la base, no desde el borde del dibujo.', { n: 4 }],
          ], 'Con la base parada, la altura se mide acostada: desde la base hasta el vértice.'),
        xpHaz('dibujo', 'La base parada mide **4**. Aleja el vértice hasta que el triángulo tenga área **18**.',
          { dib: (v, K) => K.p([[40, 40], [40, 120], [40 + v.h * 20, 80]], 'fa') + K.l(40, 40, 40, 120, 'lg gr') + K.t(30, 85, '4', 'b tg', 'end') + K.l(40, 80, 40 + v.h * 20, 80, 'lf d') + K.t(170, 20, `altura: ${ent(v.h)}`, 'ta'),
            v: { h: 2 }, metas: { h: 9 }, alto: 140, manijas: [{ k: 'h', min: 1, max: 12, paso: 1, en: v => [40 + v.h * 20, 80], de: x => (x - 40) / 20 }], pista: 'Duplica el área y repártela entre la base.' },
          '4 · 9 ÷ 2 = 18.')],
      ],
      'Más difícil: pasar unidades de área': [['Paso a paso: cercar y pagar',
        mira('Un corral de **12 m por 9 m** lleva **2 vueltas** de alambre, sin tapar una puerta de **2 m**. El metro vale **3 mil**.',
          corral, { v: 0, p: 0, n: 0 }, 180, [
            ['El alambre va por el borde, así que se trabaja con el perímetro.', {}],
            ['Los cuatro lados suman 12 + 9 + 12 + 9: son 42 metros.', { v: 1, p: 1, n: 1 }, '$12 + 9 + 12 + 9 = 42$'],
            ['En corto: 2 · (12 + 9). El paréntesis va primero, 21, y luego se duplica.', {}, '$2 \\cdot (12 + 9) = 2 \\cdot 21 = 42$'],
            ['La puerta no lleva alambre: cada vuelta usa 40 metros.', { n: 2 }, '$42 - 2 = 40$'],
            ['Son dos vueltas: 80 metros de alambre.', { n: 3 }, '$2 \\cdot 40 = 80$'],
            ['A 3 mil el metro, cuesta 240 mil pesos.', { n: 4 }, '$80 \\cdot 3 = 240$'],
          ], 'Perímetro, ajustes de la situación, número de vueltas y, de último, el precio.'),
        casillas('Un patio de **7 m por 5 m** se rodea con **4 vueltas** de cinta. Completa.',
          [[T('una vuelta en metros'), '24'], [T('cuatro vueltas'), '96']], ['24', '96', '35', '140', '12', '48'],
          'Rodear es sumar los cuatro lados. Después repite esa vuelta las veces pedidas.', '2 · (7 + 5) = 24 y 4 · 24 = 96 m.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con perímetros y áreas.',
          errores, cuatro([['área = sumar lados', 'área = base · altura'], ['triángulo: b · h', 'triángulo: b · h ÷ 2'], ['usar el lado torcido', 'usar la altura derecha'], ['lado 5 veces: área 5', 'lado 5 veces: área 25']]), 226, [
            ['Error 1: sumar los lados para el área. El área cuenta cuadros.', { f1: 1 }],
            ['Error 2: olvidar que el triángulo es solo la mitad de su caja.', { f2: 1 }],
            ['Error 3: usar un lado inclinado como altura. La altura va derecha.', { f3: 1 }],
            ['Error 4: creer que el área crece igual que los lados.', { f4: 1 }],
            ['Un cuadrado de lado 2 cubre 4; con lado 10 cubre 100: 25 veces más.', { r: '100 ÷ 4 = 25' }, '$100 \\div 4 = 25$'],
            ['Antes de calcular, pregunta: ¿se rodea o se cubre?', { r: '¿rodear o cubrir?' }],
          ], 'Distingue borde de superficie, usa la altura derecha y recuerda que al agrandar lados el área crece al cuadrado.'),
        casillas('Un cuadrado de lado **5** se agranda a lado **20**. Completa.',
          [[T('área de antes'), '25'], [T('área nueva'), '400'], [T('veces que creció'), '16']], ['25', '400', '16', '4', '100', '20'],
          'Halla las dos áreas, cada lado por sí mismo, y divide la nueva entre la de antes.', '25, 400 y 400 ÷ 25 = 16.')],
      ],
    },
    practica: {
      'Paso a paso: igualar dos áreas': ['misma-area'],
      'Paso a paso: un marco que se acuesta': ['inclina-marco'],
      'Paso a paso: del trapecio al rectángulo': ['trapecio-gemelo'],
      'Paso a paso: la diagonal que falta': ['rombo-diagonales'],
      'Paso a paso: la base parada': ['vertice-lejos'],
      'Paso a paso: cercar y pagar': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Rodear suma lados y cubrir cuenta cuadros; triángulo y rombo son medias cajas y el trapecio usa el promedio.',
  });

  // ======================================================================================= 2 · figuras compuestas y círculos
  const letras = (v, K) => {
    let h = K.r(30, 34, 108, 108, 'fa', 2) + K.t(84, 162, 'lado: l', 's ta') + K.f(v.s, K.t(84, 94, 'l = 6', 'B'));
    h += K.f(v.b, K.pl([[30, 34], [138, 34], [138, 142], [30, 142], [30, 34]], 'lg gr'));
    return h + columna(K, 250, 44, ['borde: 4 · l', '4 · 6 = 24', '4l es 4 · l', 'l² = 6 · 6 = 36', '≈ «es casi»'], v.n, 30);
  };
  const enPi = (v, K) => {
    const fila = (y, n, resta, tono) => { let h = ''; for (let i = 0; i < n; i++) h += caja(K, 20 + i * 38, y, 34, 30, 'π', i >= n - resta ? 'fn d' : tono, 'b'); return h; };
    let h = K.t(170, 20, v.t, 'ta') + K.f(v.a, fila(34, 6, 0, 'fa') + K.t(300, 55, '6π', 'b ta'));
    h += K.f(v.s, fila(76, 5, 0, 'fa') + K.t(300, 97, '5π', 'b ta') + fila(112, 2, 0, 'fg') + K.t(300, 133, '+ 2π', 'b tg'));
    return h + K.t(170, 170, v.r, 'b') + K.t(170, 196, v.u, 's tm');
  };
  const partes = (v, K) => {
    const c = [90, 96];
    let h = K.c(c[0], c[1], 66, 'fc') + K.f(v.d, K.c(c[0], c[1], 66, 'fa'));
    h += K.f(v.a, K.arc(c[0], c[1], 66, 0, 90, 'lg gr') + K.t(150, 32, 'arco', 's tg'));
    h += K.f(v.s, K.sec(c[0], c[1], 66, 0, 90, 'fg') + K.t(114, 80, 'sector', 's'));
    h += K.f(v.h, K.c(c[0], c[1], 32, 'fop') + K.c(c[0], c[1], 32, 'fn'));
    return h + K.c(c[0], c[1], 3, 'fk') + columna(K, 256, 50, ['disco: relleno', 'arco: borde', 'sector: tajada', 'vuelta: 360°', 'anillo: argolla'], v.n, 30);
  };
  const plaza = (v, K) => {
    const R = v.r * 7;
    return K.c(96, 100, R, 'fa') + K.l(96, 100, 96 + R, 100, 'lg gr') + K.c(96, 100, 3, 'fk') + K.t(96, 192, v.et, 'tg') +
      columna(K, 258, 52, ['área: 121π', 'r² = 121', '10 · 10 = 100', '11 · 11 = 121'], v.n, 32);
  };
  const arcos = (v, K) => K.c(96, 100, 72, 'fc') + K.sec(96, 100, 72, 0, v.a, 'fa') + K.arc(96, 100, 72, 0, v.a, 'lg gr') + K.l(96, 100, 168, 100, 'lm') + K.t(130, 118, 'r = 9', 's tm') + K.c(96, 100, 3, 'fk') +
    columna(K, 262, 46, ['borde: 18π', 'arco: 3π', '3 ÷ 18: un sexto', '360 ÷ 6 = 60', 'ángulo: 60°'], v.n, 30);
  const argolla = (v, K) => {
    const R = 7 * 11, r = v.r * 11;
    return K.c(96, 100, R, 'fa') + K.c(96, 100, r, 'fop') + K.c(96, 100, r, 'fn') + K.l(96, 100, 96, 100 - R, 'lg') + K.t(101, 36, '7', 's tg', 'start') + K.f(v.r, K.l(96, 100, 96 + r, 100, 'lf') + K.t(96 + r / 2, 116, v.et, 's tf')) +
      columna(K, 262, 46, ['disco: 49π', 'anillo: 24π', 'hueco: 25π', 'r² = 25', 'r = 5'], v.n, 30) + K.f(v.mal, K.t(262, 190, 'restar radios: no', 's tf'));
  };
  // Jardín de 12 × 6 con medio círculo en el extremo derecho.
  const jardin = (v, K) => {
    let h = K.sec(232, 88, 48, -90, 90, 'fg') + K.r(40, 40, 192, 96, 'fa', 0) + K.t(136, 32, '12', 's tm') + K.t(30, 93, '6', 's tm', 'end') + K.t(136, 154, '12', 's tm');
    h += K.f(v.s, K.pl([[232, 40], [40, 40], [40, 136], [232, 136]], 'lg gr'));
    h += K.f(v.n, K.l(232, 40, 232, 136, 'lf d') + K.t(224, 93, 'adentro', 's tf', 'end'));
    h += K.f(v.c, K.arc(232, 88, 48, -90, 90, 'lo gr') + K.t(305, 93, '3π', 'b to'));
    return h + K.t(170, 188, v.t, 'ta');
  };
  const tabla = (v, K) => {
    const u = 15, x = 20, y = 30, L = v.l * u, cx = x + 11 * u / 2, cy = y + 9 * u / 2;
    let h = K.r(x, y, 11 * u, 9 * u, 'fa', 2) + rayas(K, x, y, 11, 9, u) + K.t(cx, y - 8, '11', 's tm') + K.t(x + 11 * u + 8, cy + 5, '9', 's tm', 'start');
    h += K.f(v.q, K.r(cx - L / 2, cy - L / 2, L, L, 'ff', 2) + K.t(cx, cy + 5, v.et, 'b'));
    return h + columna(K, 270, 52, ['11 · 9 = 99', 'quedan 50', '99 − 50 = 49', 'lado: 7'], v.n, 32);
  };
  const patio = (v, K) => {
    let h = K.f(v.b, K.sec(160, 96, 56, -90, 90, 'fg')) + K.r(20, 40, 140, 112, 'fn', 0) + K.f(v.a, K.r(20, 40, 140, 112, 'fa', 0) + K.t(90, 101, '80', 'b'));
    h += K.t(90, 32, '10 m', 's tm') + K.t(90, 172, 'rectángulo', 's tm') + K.l(160, 40, 160, 152, 'lm d') + K.t(150, 76, '8', 's tm', 'end');
    h += K.f(v.c, K.l(160, 96, 216, 96, 'lf') + K.t(180, 89, '4', 's tf') + K.t(180, 124, '8π', 'b'));
    return h + columna(K, 280, 46, ['10 · 8 = 80', 'radio: 4', 'círculo: 16π', 'mitad: 8π', '80 + 8π'], v.n, 30);
  };

  xpDetalla('icf-ma-medida-2', {
    antes: [
      ['Desde cero: letras que guardan números',
        mira('Empecemos desde cero. En una **fórmula**, una **letra** guarda el puesto de un número.',
          letras, { s: 0, b: 0, n: 0 }, 180, [
            ['Llamemos l al lado de un cuadrado. La letra espera un número.', {}],
            ['Si el lado mide 6, escribimos l = 6 y usamos ese 6.', { s: 1 }],
            ['El borde son cuatro lados: 4 · l, que aquí es 24.', { b: 1, n: 2 }, '$4 \\cdot 6 = 24$'],
            ['Sin punto es lo mismo: 4l quiere decir 4 por l.', { n: 3 }],
            ['El 2 pequeño de l² se lee «al cuadrado»: l por l, o sea 36.', { n: 4 }, '$6^2 = 36$'],
            ['El signo ≈ se lee «es casi»: une un número con un valor cercano, como π ≈ 3.14.', { n: 5 }],
          ], 'Una fórmula es una receta: cambia cada letra por su número y haz la cuenta.'),
        casillas('Ahora la letra es **a = 7**. Completa.',
          [['$4a$', '28'], ['$a^2$', '49'], ['$2a$', '14']], ['28', '49', '14', '11', '47', '9'],
          'Cambia la letra por 7. Un número pegado a la letra multiplica; el 2 de arriba repite la letra.', '4 · 7 = 28, 7 · 7 = 49 y 2 · 7 = 14.')],
    ],
    previo: {
      'El círculo': [['Antes: contar en pi',
        mira('El número **π** es casi **3.14**. Muchas respuestas se dejan escritas con él, contando **cuántos π** hay.',
          enPi, { a: 0, s: 0, t: 'π es un número', r: '', u: '' }, 208, [
            ['π se lee «pi». No es una letra cualquiera: siempre vale casi 3.14.', {}],
            ['6π se lee «seis pi» y quiere decir 6 veces π.', { a: 1, r: '6π = 6 · π' }, '$6\\pi = 6 \\cdot \\pi$'],
            ['Para sumar se cuentan las π: cinco más dos son siete.', { s: 1, r: '5π + 2π = 7π' }, '$5\\pi + 2\\pi = 7\\pi$'],
            ['Para restar es igual: 20π menos 8π son 12π.', { r: '20π − 8π = 12π' }, '$20\\pi - 8\\pi = 12\\pi$'],
            ['Si piden un número, se cambia π por 3.14.', { r: '6π ≈ 18.84' }, '$6 \\cdot 3.14 = 18.84$'],
            ['Un número sin π no se junta con uno que tiene π: 10 + 3π se deja así.', { r: '10 + 3π queda así', u: 'son de distinta clase' }],
          ], 'Con π se cuenta como con cualquier objeto: se juntan solo las partes que lo llevan.'),
        casillas('Completa.',
          [['$9\\pi - 4\\pi$', '5π'], ['$3\\pi + 8\\pi$', '11π'], [T('10π, con π ≈ 3.14'), '31.4']], ['5π', '11π', '31.4', '13π', '5', '314'],
          'Suma o resta los números que acompañan a π. En la última, multiplica por 3.14.', '9 − 4 = 5, 3 + 8 = 11 y 10 · 3.14 = 31.4.')],
      ],
      'Partes y anillos': [['Antes: arco, sector y anillo',
        mira('Un círculo se puede partir. Cada parte tiene **nombre**: arco, sector y anillo.',
          partes, { d: 0, a: 0, s: 0, h: 0, n: 0 }, 190, [
            ['El disco es el círculo con todo lo de adentro: su superficie.', { d: 1, n: 1 }],
            ['Un arco es un pedazo del borde, una curva.', { a: 1, n: 2 }],
            ['Un sector es la tajada que va desde el centro hasta ese arco.', { s: 1, n: 3 }],
            ['El ángulo del centro dice cuánto se abre. La vuelta completa mide 360°.', { n: 4 }],
            ['Un anillo es un disco al que le quitaron otro más pequeño, del mismo centro.', { a: 0, s: 0, h: 1, n: 5 }],
          ], 'Arco es borde, sector es tajada y anillo es lo que queda entre dos círculos.'),
        casillas('Pon el nombre de cada cosa.',
          [[T('la corteza curva de una porción de pizza'), 'arco'], [T('la porción completa'), 'sector'], [T('una pista alrededor de un redondel de pasto'), 'anillo']], ['arco', 'sector', 'anillo', 'radio', 'diámetro'],
          'Piensa si es solo borde, una tajada desde el centro o una franja entre dos círculos.', 'La curva es un arco, la porción un sector y la pista un anillo.')],
      ],
    },
    luego: {
      'El círculo': [['Paso a paso: del área al radio',
        mira('Una plaza redonda ocupa **121π m²**. ¿Cuánto mide su **radio**?',
          plaza, { r: 4, n: 0, et: 'radio: ?' }, 204, [
            ['El área del círculo es π por el radio al cuadrado.', {}, '$\\text{área} = \\pi r^2$'],
            ['Aquí vale 121π. Las dos partes tienen π, así que r² debe ser 121.', { n: 2 }, '$r^2 = 121$'],
            ['Buscamos un número que por sí mismo dé 121. Con 10 falta.', { r: 10, n: 3, et: 'radio 10: 100π' }, '$10^2 = 100$'],
            ['Con 11 da justo 121: el radio es de 11 metros.', { r: 11, n: 4, et: 'radio 11: 121π' }, '$11^2 = 121$'],
            ['No partas 121 en dos: se busca la raíz, no la mitad.', {}, '$\\sqrt{121} = 11$'],
          ], 'Del área al radio: quita π y halla la raíz cuadrada de lo que queda.'),
        xpHaz('dibujo', 'Un tapete redondo ocupa **144π**. Mueve el **radio** hasta que sea el suyo.',
          { dib: (v, K) => K.c(170, 82, v.r * 5, 'fa') + K.l(170, 82, 170 + v.r * 5, 82, 'lg gr') + K.c(170, 82, 3, 'fk') + K.t(50, 30, `radio: ${ent(v.r)}`, 'ta'),
            v: { r: 3 }, metas: { r: 12 }, alto: 220, manijas: [{ k: 'r', min: 1, max: 15, paso: 1, et: 'radio' }], pista: 'El radio por sí mismo debe dar el número que acompaña a π.' },
          '12 · 12 = 144: el radio es 12.')],
      ],
      'Partes y anillos': [['Paso a paso: del arco al ángulo',
        mira('En un círculo de **radio 9** se quiere un arco que mida **3π**. ¿Cuántos **grados** hay que abrir?',
          arcos, { a: 0, n: 0 }, 190, [
            ['El borde completo mide 2 por π por el radio: 18π.', { n: 1 }, '$2\\pi \\cdot 9 = 18\\pi$'],
            ['El arco pedido es 3π, un pedazo de ese borde.', { n: 2 }],
            ['3 de 18 partes es lo mismo que 1 de 6: la sexta parte.', { n: 3 }, '$\\tfrac{3}{18} = \\tfrac{1}{6}$'],
            ['El ángulo es esa misma parte de la vuelta, que mide 360°.', {}],
            ['360 entre 6 son 60: se abre 60 grados.', { a: 60, n: 4 }, '$360 \\div 6 = 60$'],
            ['Con ese ángulo, el arco mide justo 3π.', { n: 5 }],
          ], 'Arco entre borde dice qué parte es; esa misma parte de 360° es el ángulo.'),
        xpHaz('dibujo', 'En un círculo de **radio 10**, abre el ángulo hasta que el arco mida **5π**.',
          { dib: (v, K) => K.c(170, 92, 72, 'fc') + K.sec(170, 92, 72, 0, v.a, 'fa') + K.arc(170, 92, 72, 0, v.a, 'lg gr') + K.c(170, 92, 3, 'fk') + K.t(50, 30, `${ent(v.a)}°`, 'B ta') + K.t(208, 110, 'r = 10', 's tm'),
            v: { a: 20 }, metas: { a: 90 }, alto: 230, manijas: [{ k: 'a', min: 10, max: 180, paso: 10, et: 'grados' }], pista: 'Halla el borde completo y mira qué parte de él es el arco.' },
          'El borde es 20π y 5π es la cuarta parte: 360 ÷ 4 = 90°.')],
      ['Paso a paso: el hueco de un anillo',
        mira('Un anillo tiene radio de afuera **7** y debe ocupar **24π**. ¿Qué **radio** tiene el hueco?',
          argolla, { r: 0, n: 0, mal: 0, et: '?' }, 200, [
            ['El disco completo, con radio 7, ocupa π por 7 al cuadrado.', { n: 1 }, '$\\pi \\cdot 7^2 = 49\\pi$'],
            ['De ese disco solo debe quedar un anillo de 24π.', { n: 2, r: 3 }],
            ['El hueco es lo que falta: 49π menos 24π son 25π.', { n: 3, r: 5 }, '$49\\pi - 24\\pi = 25\\pi$'],
            ['El hueco es un círculo: su radio al cuadrado vale 25.', { n: 4 }, '$r^2 = 25$'],
            ['Como 5 por 5 son 25, el radio del hueco es 5.', { n: 5, et: '5' }, '$\\sqrt{25} = 5$'],
            ['No restes radios: π por (7 − 5) al cuadrado da solo 4π, y el anillo mide 24π.', { mal: 1 }, '$49\\pi - 25\\pi = 24\\pi$'],
          ], 'Área del hueco = disco completo menos anillo; después se saca la raíz.'),
        xpHaz('dibujo', 'Un disco de **radio 10** debe quedar como anillo de **64π**. Ajusta el radio del **hueco**.',
          { dib: (v, K) => K.c(170, 82, 75, 'fa') + K.c(170, 82, v.r * 7.5, 'fop') + K.c(170, 82, v.r * 7.5, 'fn') + K.l(170, 82, 170 + v.r * 7.5, 82, 'lf') + K.c(170, 82, 3, 'fk') + K.t(44, 30, `hueco: ${ent(v.r)}`, 'tf'),
            v: { r: 1 }, metas: { r: 6 }, alto: 220, manijas: [{ k: 'r', min: 1, max: 9, paso: 1, et: 'radio del hueco' }], pista: 'Resta el anillo al disco completo: eso ocupa el hueco.' },
          '100π − 64π = 36π: el radio es 6.')],
      ],
      'Sumar piezas o quitar sobras': [['Paso a paso: el borde de una figura mixta',
        mira('Un jardín es un rectángulo de **12 por 6** con **medio círculo** en un extremo. ¿Cuánto mide su **borde**?',
          jardin, { s: 0, n: 0, c: 0, t: 'jardín' }, 200, [
            ['Borde es solo lo que se camina por fuera. Recorrámoslo.', {}],
            ['Dos lados largos y uno corto: 12 + 12 + 6 son 30.', { s: 1, t: 'rectos: 30' }, '$12 + 12 + 6 = 30$'],
            ['El otro lado corto quedó adentro: nadie camina por ahí.', { n: 1 }],
            ['La curva es medio círculo de diámetro 6. El círculo entero mide 6π.', { c: 1, t: 'círculo entero: 6π' }, '$\\pi \\cdot 6 = 6\\pi$'],
            ['La mitad es 3π: ese es el largo de la curva.', { t: 'curva: 3π' }, '$6\\pi \\div 2 = 3\\pi$'],
            ['El borde mide 30 + 3π. Son clases distintas: se deja así.', { t: 'borde: 30 + 3π' }, '$30 + 3\\pi$'],
          ], 'Recorre el borde: suma los lados rectos de afuera y la parte curva, sin la línea interna.'),
        casillas('Un tapete: rectángulo de **8** de largo y **3** de ancho, con medio círculo pegado al lado de **8**. Completa.',
          [[T('lados rectos de afuera'), '14'], [T('la curva'), '4π'], [T('borde'), '14 + 4π']], ['14', '4π', '14 + 4π', '22', '8π', '22 + 8π'],
          'El lado donde se apoya el medio círculo queda adentro. La curva es media vuelta.', '3 + 8 + 3 = 14 y 8π ÷ 2 = 4π.')],
      ['Paso a paso: el hueco cuadrado',
        mira('A una tabla de **11 por 9** se le abre un hueco **cuadrado** y deben quedar **50** cuadritos. ¿Qué **lado** tiene?',
          tabla, { q: 0, l: 3, n: 0, et: '?' }, 192, [
            ['La tabla completa tiene 11 por 9 cuadritos: 99.', { n: 1 }, '$11 \\cdot 9 = 99$'],
            ['Después del corte solo deben quedar 50.', { q: 1, n: 2 }],
            ['Lo que se quita es la diferencia: 99 menos 50, o sea 49.', { l: 5, n: 3 }, '$99 - 50 = 49$'],
            ['El hueco es un cuadrado: su área es lado por lado.', {}],
            ['Siete por siete es 49: el lado del hueco mide 7.', { l: 7, n: 4, et: '49' }, '$7 \\cdot 7 = 49$'],
            ['Comprueba: 99 menos 49 son 50.', {}, '$99 - 49 = 50$'],
          ], 'Hueco = total menos lo que queda; su lado es la raíz de esa área.'),
        xpHaz('dibujo', 'A una lámina de **12 por 10** se le abre un hueco cuadrado. Ajústalo hasta que queden **84** cuadritos.',
          { dib: (v, K) => K.r(98, 16, 144, 120, 'fa', 2) + rayas(K, 98, 16, 12, 10, 12) + K.r(170 - v.s * 6, 76 - v.s * 6, v.s * 12, v.s * 12, 'ff', 2) + K.t(52, 40, `lado: ${ent(v.s)}`, 'tf') + K.t(170, 154, '12', 's tm') + K.t(254, 80, '10', 's tm'),
            v: { s: 2 }, metas: { s: 6 }, alto: 214, manijas: [{ k: 's', min: 1, max: 9, paso: 1, et: 'lado del hueco' }], pista: 'Resta lo que debe quedar del total y busca un número que por sí mismo dé eso.' },
          '120 − 84 = 36: el lado es 6.')],
      ],
      'Más difícil: radio frente a diámetro': [['Paso a paso: rectángulo y medio círculo',
        mira('Un patio es un rectángulo de **10 por 8 m** con **medio círculo** sobre un lado de 8. ¿Cuál es su **área**?',
          patio, { a: 0, b: 0, c: 0, n: 0 }, 190, [
            ['La figura se parte en dos piezas conocidas.', { b: 1 }],
            ['El rectángulo cubre 10 por 8: 80 metros cuadrados.', { a: 1, n: 1 }, '$10 \\cdot 8 = 80$'],
            ['El lado de 8 es el diámetro del medio círculo: su radio es 4.', { c: 1, n: 2 }, '$8 \\div 2 = 4$'],
            ['El círculo entero ocuparía π por 4 al cuadrado: 16π.', { n: 3 }, '$\\pi \\cdot 4^2 = 16\\pi$'],
            ['Como es medio, se parte en dos: 8π.', { n: 4 }, '$16\\pi \\div 2 = 8\\pi$'],
            ['El área total es 80 + 8π metros cuadrados.', { n: 5 }, '$80 + 8\\pi$'],
          ], 'Parte la figura, halla el radio como la mitad del diámetro y suma las dos áreas.'),
        casillas('Un rectángulo de **15 por 12** lleva medio círculo sobre el lado de **12**. Completa.',
          [[T('radio'), '6'], [T('área del medio círculo'), '18π'], [T('área total'), '180 + 18π']], ['6', '18π', '180 + 18π', '12', '36π', '180 + 36π'],
          'El lado que toca la curva es el diámetro. Calcula el círculo entero y toma la mitad.', 'Radio 6, 36π ÷ 2 = 18π y el total 180 + 18π.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con círculos y figuras compuestas.',
          errores, cuatro([['área = 2πr', 'área = πr²'], ['radio = diámetro', 'radio = diámetro ÷ 2'], ['π · (8 − 6)²', '64π − 36π'], ['medio círculo = πr²', 'la mitad de πr²']]), 226, [
            ['Error 1: usar la fórmula del borde para el área.', { f1: 1 }],
            ['Error 2: meter el diámetro donde va el radio.', { f2: 1 }],
            ['Error 3: restar los radios en un anillo. Se restan las áreas.', { f3: 1 }],
            ['Error 4: olvidar que medio círculo es solo la mitad.', { f4: 1 }],
            ['Con radios 8 y 6, restar radios da 4π; restar áreas da 28π.', { r: '64π − 36π = 28π' }, '$64\\pi - 36\\pi = 28\\pi$'],
            ['Antes de calcular, mira si dieron radio o diámetro y si piden borde o área.', { r: '¿radio?, ¿borde o área?' }],
          ], 'Borde y área tienen fórmulas distintas, y ambas usan el radio con cuidado.'),
        casillas('Un disco tiene **diámetro 18**. Completa.',
          [[T('radio'), '9'], [T('área'), '81π'], [T('borde'), '18π']], ['9', '81π', '18π', '324π', '36π', '27'],
          'Parte el diámetro en dos. El área usa el radio al cuadrado; el borde, dos radios por π.', 'Radio 9, área 81π y borde 18π.')],
      ],
    },
    practica: {
      'Paso a paso: del área al radio': ['radio-area'],
      'Paso a paso: del arco al ángulo': ['arco-justo'],
      'Paso a paso: el borde de una figura mixta': ['borde-mixto'],
      'Paso a paso: el hueco cuadrado': ['marco-hueco'],
      'Paso a paso: el hueco de un anillo': ['anillo-justo'],
      'Paso a paso: rectángulo y medio círculo': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Contar en π, usar el radio, restar áreas y recorrer solo el borde de afuera.',
  });

  // ================================================================================================= 3 · volumen y capacidad
  const dimensiones = (v, K) => {
    let h = K.caja([110, 172], 18, 4, 3, v.c, 'fa');
    h += K.f(v.l, K.t(166, 170, 'largo', 's tg', 'start') + K.t(58, 170, 'ancho', 's tg', 'end'));
    h += K.f(clip(v.c - 1), K.t(184, 118, 'alto', 's tg', 'start'));
    h += K.f(v.t, `<ellipse class="xf fg" cx="276" cy="162" rx="30" ry="9"/>` + K.r(246, 112, 60, 50, 'fg', 0) + `<ellipse class="xf fg" cx="276" cy="112" rx="30" ry="9"/>` + K.t(276, 192, 'cilindro', 's tm'));
    return h + K.t(170, 22, v.s, 'ta') + K.t(170, 46, v.r, '');
  };
  const pilas = (v, K) => {
    const c = ent(v.c);
    return K.caja([140, 182], 14, 6, 4, c, 'fa') + K.t(260, 40, `capas: ${c}`, 'ta') + K.f(v.r, K.t(260, 80, '6 · 4 = 24', '')) + K.f(v.d, K.t(260, 120, '168 ÷ 24 = 7', 'tg')) + K.t(260, 160, `cubitos: ${24 * c}`, 'b');
  };
  const cil = (K, x, y, rx, H, tono) => `<ellipse class="xf ${tono}" cx="${x}" cy="${K.n(y)}" rx="${rx}" ry="12"/>` + K.r(x - rx, y - H, 2 * rx, H, tono, 0) + `<ellipse class="xf ${tono}" cx="${x}" cy="${K.n(y - H)}" rx="${rx}" ry="12"/>`;
  const tarro = (v, K) => cil(K, 90, 160, 50, v.h * 17, 'fa') + K.l(90, 160 - v.h * 17, 140, 160 - v.h * 17, 'lf') + K.t(90, 192, 'radio: 5', 's tf') + K.t(28, 165 - v.h * 8.5, v.et, 'b ta', 'end') +
    columna(K, 254, 48, ['volumen: 150π', 'base: 25π', '150 ÷ 25 = 6', 'altura: 6'], v.n, 32);
  const barquillos = (v, K) => {
    let h = K.p([[24, 40], [94, 40], [59, 160]], 'fg') + K.t(59, 184, 'cono', 's tm');
    h += K.r(124, 40, 70, 120, 'fn', 3) + K.r(124, 160 - v.n * 40, 70, v.n * 40, 'fa', 2) + K.t(159, 184, 'cilindro', 's tm') + K.t(159, 28, '15 cm', 's tm');
    for (let i = 1; i < 3; i++) h += K.l(124, 160 - i * 40, 194, 160 - i * 40, 'lm d');
    return h + columna(K, 268, 56, ['15 ÷ 3 = 5', 'un cono: 5 cm', 'dos: 10 cm'], v.k, 34) + K.f(v.m, K.t(268, 172, 'no es la mitad', 's tf'));
  };
  const piramide = (v, K) => {
    const o = [90, 176], u = 20, I = (x, y, z) => K.iso(o, u, x, y, z), alto = v.h * 16;
    const arriba = q => [q[0], q[1] - alto], c = I(2, 2, 0), P = [c[0], c[1] - alto];
    let h = K.p([I(0, 0, 0), I(4, 0, 0), I(4, 4, 0), I(0, 4, 0)], 'fc') + K.p([I(0, 0, 0), I(4, 0, 0), P], 'fa') + K.p([I(0, 0, 0), I(0, 4, 0), P], 'fg');
    h += K.f(v.p, K.p([I(0, 0, 0), I(4, 0, 0), I(4, 4, 0), I(0, 4, 0)].map(arriba), 'fn d') + [I(0, 0, 0), I(4, 0, 0), I(0, 4, 0)].map(q => K.l(q[0], q[1], q[0], q[1] - alto, 'lm d')).join(''));
    h += K.t(142, 184, '4', 's tm', 'start') + K.t(38, 184, '4', 's tm', 'end') + K.t(174, 150 - alto / 2, v.et, 's tf', 'start');
    return h + columna(K, 270, 48, ['volumen: 32', 'caja: 3 · 32 = 96', '96 ÷ 16 = 6', 'altura: 6'], v.n, 32);
  };
  const carton = (v, K) => {
    const I = (x, y, z) => K.iso([72, 150], 15, x, y, z);
    let h = K.p([I(0, 0, 0), I(6, 0, 0), I(6, 0, 4), I(0, 0, 4)], 'fc') + K.p([I(0, 0, 0), I(0, 3, 0), I(0, 3, 4), I(0, 0, 4)], 'fc') + K.p([I(0, 0, 4), I(6, 0, 4), I(6, 3, 4), I(0, 3, 4)], 'fc');
    h += K.f(v.a, K.p([I(0, 0, 4), I(6, 0, 4), I(6, 3, 4), I(0, 3, 4)], 'fa')) + K.f(v.b, K.p([I(0, 0, 0), I(6, 0, 0), I(6, 0, 4), I(0, 0, 4)], 'fg')) + K.f(v.c, K.p([I(0, 0, 0), I(0, 3, 0), I(0, 3, 4), I(0, 0, 4)], 'ff'));
    h += K.t(122, 152, '6', 's tm', 'start') + K.t(42, 164, '3', 's tm', 'end') + K.t(162, 90, '4', 's tm', 'start');
    return h + columna(K, 262, 44, ['tapa: 6 · 3 = 18', 'frente: 6 · 4 = 24', 'costado: 3 · 4 = 12', 'suma: 54', 'piel: 2 · 54 = 108'], v.n, 30);
  };
  const acuario = (v, K) => {
    let h = K.r(20, 40, 130, 120, 'fc', 3) + K.r(20, 160 - v.k * 24, 130, v.k * 24, 'fa', 2);
    for (let i = 1; i < 5; i++) h += K.l(20, 160 - i * 24, 150, 160 - i * 24, 'lm d');
    h += K.t(85, 180, '80 cm', 's tm') + K.t(158, 105, '60 cm', 's tm', 'start') + K.t(85, 26, 'fondo: 50 cm', 's tm');
    return h + columna(K, 270, 48, ['240 000 cm³', '240 000 ÷ 5', 'un quinto: 48 000', 'dos: 96 000', '96 litros'], v.n, 30);
  };

  // Cuatro sólidos con su nombre, que aparecen de a uno; p marca los que terminan en punta.
  const solidos = (v, K) => {
    const el = (x, y, rx, ry, cls) => `<ellipse class="xf ${cls}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
    let h = K.f(v.a, el(46, 120, 30, 9, 'fa') + K.p([[16, 120], [76, 120], [46, 50]], 'fa') + K.t(46, 152, 'cono', 's'));
    h += K.f(v.b, K.p([[96, 118], [140, 132], [128, 46]], 'fg') + K.p([[140, 132], [160, 108], [128, 46]], 'fa') + K.t(128, 152, 'pirámide', 's'));
    h += K.f(v.c, K.r(186, 62, 44, 66, 'fc', 2) + K.p([[186, 62], [204, 46], [248, 46], [230, 62]], 'fa') + K.p([[230, 62], [248, 46], [248, 112], [230, 128]], 'fg') + K.t(216, 152, 'prisma', 's'));
    h += K.f(v.d, K.c(298, 92, 30, 'fa') + el(298, 92, 30, 9, 'fn d') + K.t(298, 152, 'esfera', 's'));
    return h + K.f(v.p, K.c(46, 50, 5, 'fk') + K.c(128, 46, 5, 'fk') + K.t(170, 176, 'con punta: cono y pirámide', 's tf'));
  };

  xpDetalla('icf-ma-medida-3', {
    previo: {
      'La tercera parte': [['Antes: sólidos con punta',
        mira('Antes de llenar sólidos, sus nombres: **cono**, **pirámide**, **prisma** y **esfera**.',
          solidos, { a: 0, b: 0, c: 0, d: 0, p: 0 }, 188, [
            ['Un cono tiene base redonda y termina en punta.', { a: 1 }],
            ['Una pirámide tiene base plana y caras que se juntan arriba en punta.', { b: 1 }],
            ['Un prisma tiene dos bases iguales y paredes derechas, como una columna cuadrada.', { c: 1 }],
            ['Una esfera es redonda por todos lados y no tiene caras planas.', { d: 1 }],
            ['Terminan en punta el cono y la pirámide. El prisma y la esfera no.', { p: 1 }],
          ], 'Con punta: cono, de base redonda, y pirámide. Sin punta: prisma, de paredes derechas, y esfera.'),
        xpHaz('fichas', 'Pon el nombre de la forma de cada objeto.', { slots: [{ x: 60, y: 44, w: 100, et: 'un ladrillo' }, { x: 170, y: 44, w: 100, et: 'un balón' }, { x: 280, y: 44, w: 100, et: 'gorro de fiesta' }],
          fichas: ['cono', 'pirámide', 'esfera', 'prisma'], meta: ['prisma', 'esfera', 'cono'], alto: 96, pista: 'Fíjate en cuál termina en punta y cuál es redondo por todos lados.' },
          'Ladrillo: prisma. Balón: esfera. Gorro de fiesta: cono.')],
      ],
    },
    antes: [
      ['Desde cero: largo, ancho y alto',
        mira('Empecemos desde cero. Una hoja es **plana**, pero una caja ocupa **espacio**: tiene tres medidas.',
          dimensiones, { c: 0, l: 0, t: 0, s: 'una figura plana', r: '' }, 200, [
            ['Una superficie plana tiene dos medidas: largo y ancho. Cada lado plano de una caja se llama cara.', { l: 1 }],
            ['Una caja tiene además alto: son tres medidas en direcciones distintas.', { c: 3, s: 'una caja: tres medidas' }],
            ['Se mide en centímetros, cm, o en metros, m. Un metro son 100 cm.', { r: '1 m = 100 cm' }],
            ['El área cuenta cuadritos, en cm². Un 3 arriba, en cm³, habla de cubitos.', { r: 'cm² cuadritos, cm³ cubitos' }],
            ['El 3 pequeño en 5³ se lee «al cubo»: 5 · 5 · 5, que es 125.', { r: '5³ = 5 · 5 · 5 = 125' }, '$5^3 = 125$'],
            ['Y un tarro de tapas redondas y paredes derechas se llama cilindro.', { t: 1, r: '' }],
          ], 'Largo, ancho y alto dan el espacio; «al cubo» multiplica un número tres veces.'),
        casillas('Calcula cada cubo.',
          [['$2^3$', '8'], ['$10^3$', '1 000'], ['$1^3$', '1']], ['8', '1 000', '1', '6', '30', '3'],
          'Al cubo es multiplicar el número tres veces por sí mismo, no por 3.', '2 · 2 · 2 = 8, 10 · 10 · 10 = 1 000 y 1 · 1 · 1 = 1.')],
    ],
    luego: {
      'Por capas': [['Paso a paso: cuántas capas faltan',
        mira('Una caja tiene un fondo de **6 por 4** cubitos y debe llevar **168**. ¿Cuántas **capas** son?',
          pilas, { c: 1, r: 0, d: 0 }, 210, [
            ['La primera capa cubre el fondo.', {}],
            ['Esa capa tiene 6 por 4, o sea 24 cubitos.', { r: 1 }, '$6 \\cdot 4 = 24$'],
            ['Con dos capas hay 48 y con tres, 72. Cada capa suma 24.', { c: 3 }, '$3 \\cdot 24 = 72$'],
            ['En vez de contar de una en una, se pregunta cuántas veces cabe 24 en 168.', { d: 1 }],
            ['168 entre 24 es 7: la caja lleva siete capas.', { c: 7 }, '$168 \\div 24 = 7$'],
            ['Comprueba: 7 capas de 24 son 168.', {}, '$7 \\cdot 24 = 168$'],
          ], 'Capas = volumen pedido dividido entre los cubitos de una capa.'),
        casillas('Una caja tiene fondo de **5 por 5** cubitos y debe llevar **250**. Completa.',
          [[T('cubitos de una capa'), '25'], [T('capas'), '10']], ['25', '10', '5', '20', '275'],
          'Primero cuenta una capa. Después mira cuántas veces cabe en el total.', '5 · 5 = 25 y 250 ÷ 25 = 10.')],
      ['Paso a paso: la altura de un cilindro',
        mira('Un tarro de **radio 5** debe tener un volumen de **150π**. ¿Qué **altura** necesita?',
          tarro, { h: 2, n: 0, et: '?' }, 204, [
            ['En un cilindro, cada capa es un círculo: la base.', { n: 1 }],
            ['La base ocupa π por el radio al cuadrado: 25π.', { n: 2 }, '$\\pi \\cdot 5^2 = 25\\pi$'],
            ['El volumen es esa base repetida a lo alto: base por altura.', {}, '$\\text{base} \\cdot \\text{altura}$'],
            ['Se busca cuántas veces cabe 25 en 150: seis.', { h: 6, n: 3, et: '6' }, '$150 \\div 25 = 6$'],
            ['El tarro debe medir 6 de alto.', { n: 4 }],
            ['No uses 2π por el radio: eso mide el borde, no el área de la base.', {}],
          ], 'Altura = volumen dividido entre el área de la base redonda.'),
        xpHaz('dibujo', 'Un vaso de **radio 4** debe tener **80π** de volumen. Dale su **altura**.',
          { dib: (v, K) => cil(K, 170, 140, 52, v.h * 13, 'fa') + K.t(236, 145, 'radio 4', 's tf', 'start') + K.t(104, 145 - v.h * 6.5, ent(v.h), 'b ta', 'end'),
            v: { h: 1 }, metas: { h: 5 }, alto: 220, manijas: [{ k: 'h', min: 1, max: 9, paso: 1, et: 'altura' }], pista: 'Halla el área de la base redonda y mira cuántas veces cabe.' },
          'La base es 16π y 80 ÷ 16 = 5.')],
      ],
      'La tercera parte': [['Paso a paso: el agua de dos conos',
        mira('Un **cono** es como un barquillo: base redonda y una punta. Vaciemos **dos** conos en un cilindro de **15 cm** de alto.',
          barquillos, { n: 0, k: 0, m: 0 }, 194, [
            ['El cono y el cilindro tienen la misma base y la misma altura.', {}],
            ['Un cono lleno solo ocupa la tercera parte del cilindro.', { k: 1 }],
            ['Al vaciar uno, el agua sube un tercio de 15: llega a 5 cm.', { n: 1, k: 2 }, '$15 \\div 3 = 5$'],
            ['El segundo cono sube otros 5 cm: ya va en 10 cm.', { n: 2, k: 3 }, '$2 \\cdot 5 = 10$'],
            ['Son dos de las tres partes iguales: dos tercios.', {}, '$\\tfrac{2}{3} \\cdot 15 = 10$'],
            ['Cada cono sube un tercio, no la mitad: en la punta cabe muy poco.', { m: 1 }],
          ], 'Cada cono lleno sube el nivel un tercio de la altura del cilindro de igual base y altura.'),
        xpHaz('dibujo', 'Vacía **un** cono lleno en un cilindro de igual base y altura, **21 cm**. Marca el nivel del agua.',
          { dib: (v, K) => K.p([[70, 20], [140, 20], [105, 125]], 'fg') + K.t(105, 142, 'cono', 's tm') + K.r(200, 20, 70, 105, 'fn', 3) + K.r(200, 125 - v.n * 5, 70, v.n * 5, 'fa', 2) + K.t(235, 142, `${ent(v.n)} cm`, 's ta'),
            v: { n: 0 }, metas: { n: 7 }, alto: 200, manijas: [{ k: 'n', min: 0, max: 21, paso: 1, et: 'nivel del agua' }], pista: 'Piensa qué parte del cilindro llena un solo cono.' },
          '21 ÷ 3 = 7 cm.')],
      ['Paso a paso: la altura de una pirámide',
        mira('Una **pirámide** de base cuadrada de lado **4** debe tener volumen **32**. ¿Qué **altura** necesita?',
          piramide, { h: 3, p: 0, n: 0, et: '?' }, 204, [
            ['Una pirámide tiene una base y caras en triángulo que se juntan arriba.', {}],
            ['Su base es un cuadrado de 4 por 4: área 16. Queremos volumen 32.', { n: 1 }, '$4 \\cdot 4 = 16$'],
            ['La caja de igual base y altura guarda tres pirámides: 96.', { p: 1, n: 2 }, '$3 \\cdot 32 = 96$'],
            ['En la caja, base por altura es 96, y la base es 16.', {}, '$16 \\cdot \\text{alto} = 96$'],
            ['96 entre 16 es 6: ese es el alto.', { h: 6, n: 3, et: '6' }, '$96 \\div 16 = 6$'],
            ['Comprueba: un tercio de 16 por 6 es 32.', { n: 4 }, '$\\tfrac{1}{3} \\cdot 16 \\cdot 6 = 32$'],
          ], 'Triplica el volumen para tener la caja y divide entre el área de la base.'),
        casillas('Una pirámide de base cuadrada de lado **5** tiene volumen **100**. Completa.',
          [[T('área de la base'), '25'], [T('volumen de la caja'), '300'], [T('altura'), '12']], ['25', '300', '12', '4', '20', '100'],
          'La caja guarda tres veces la pirámide. Después reparte entre la base.', '25, 3 · 100 = 300 y 300 ÷ 25 = 12.')],
      ],
      'Piel y litros': [['Paso a paso: las caras de una caja',
        mira('Una caja mide **6** de largo, **3** de fondo y **4** de alto. Hallemos cada **cara** y toda la **piel**.',
          carton, { a: 0, b: 0, c: 0, n: 0 }, 190, [
            ['Una caja tiene seis caras, y cada cara es un rectángulo.', {}],
            ['La tapa usa el largo y el fondo: 6 por 3 son 18.', { a: 1, n: 1 }, '$6 \\cdot 3 = 18$'],
            ['El frente usa el largo y el alto: 6 por 4 son 24.', { b: 1, n: 2 }, '$6 \\cdot 4 = 24$'],
            ['El costado usa el fondo y el alto: 3 por 4 son 12.', { c: 1, n: 3 }, '$3 \\cdot 4 = 12$'],
            ['Las tres caras que se ven suman 54.', { n: 4 }, '$18 + 24 + 12 = 54$'],
            ['Cada una tiene su gemela al otro lado: la piel mide 108.', { n: 5 }, '$2 \\cdot 54 = 108$'],
          ], 'La piel de una caja es dos veces la suma de la tapa, el frente y el costado.'),
        casillas('Una caja mide **7** de largo, **2** de fondo y **3** de alto. Completa.',
          [[T('tapa'), '14'], [T('frente'), '21'], [T('costado'), '6'], [T('toda la piel'), '82']], ['14', '21', '6', '82', '41', '42'],
          'Cada cara usa dos medidas distintas. Al final recuerda que cada cara está dos veces.', '14, 21, 6 y 2 · 41 = 82.')],
      ],
      'Más difícil: pasar unidades de volumen': [['Paso a paso: un acuario a medio llenar',
        mira('Un acuario mide **80 cm** de largo, **50** de fondo y **60** de alto. Tiene agua en **dos quintas partes**.',
          acuario, { k: 0, n: 0 }, 196, [
            ['Primero el volumen total: largo por fondo por alto.', { n: 1 }, '$80 \\cdot 50 \\cdot 60 = 240\\,000$'],
            ['Un quinto es una de 5 partes iguales: se divide entre 5.', { n: 2 }],
            ['240 000 entre 5 da 48 000 centímetros cúbicos.', { k: 1, n: 3 }, '$240\\,000 \\div 5 = 48\\,000$'],
            ['Dos quintos son dos de esas partes: 96 000.', { k: 2, n: 4 }, '$2 \\cdot 48\\,000 = 96\\,000$'],
            ['Cada litro son 1 000 cm³: al dividir se quitan tres ceros.', { n: 5 }, '$96\\,000 \\div 1\\,000 = 96$'],
            ['El acuario tiene 96 litros de agua.', {}],
          ], 'Volumen total, la parte llena y de cm³ a litros dividiendo entre 1 000.'),
        casillas('Un tanque de vidrio de **40 por 20 por 30 cm** está lleno hasta la **mitad**. Completa.',
          [[T('volumen total en cm³'), '24 000'], [T('agua en cm³'), '12 000'], [T('agua en litros'), '12']], ['24 000', '12 000', '12', '120', '2 400', '48 000'],
          'Multiplica las tres medidas, toma la mitad y pasa a litros.', '24 000, la mitad 12 000 y 12 litros.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con volúmenes y capacidades.',
          errores, cuatro([['volumen = una cara', 'tres medidas'], ['cono = cilindro', 'cono = un tercio'], ['1 m³ = 100 litros', '1 m³ = 1 000 litros'], ['triple lado: triple', 'triple lado: 27 veces']]), 226, [
            ['Error 1: multiplicar solo dos medidas. Eso es un área.', { f1: 1 }],
            ['Error 2: olvidar el tercio en el cono y en la pirámide.', { f2: 1 }],
            ['Error 3: creer que un metro cúbico son 100 litros. Son 1 000.', { f3: 1 }],
            ['Error 4: creer que el volumen crece igual que los lados.', { f4: 1 }],
            ['Un cubo de lado 10 guarda 1 000; con lado 30 guarda 27 000.', { r: '27 000 ÷ 1 000 = 27' }, '$30^3 = 27\\,000$'],
            ['Antes de responder, mira la unidad pedida: m², m³ o litros.', { r: '¿m², m³ o litros?' }],
          ], 'Tres medidas, el tercio cuando hay punta y mucho cuidado con las unidades.'),
        casillas('Un cubo de lado **5** se agranda a lado **20**. Completa.',
          [[T('volumen de antes'), '125'], [T('volumen nuevo'), '8 000'], [T('veces que creció'), '64']], ['125', '8 000', '64', '4', '400', '15'],
          'Halla los dos volúmenes con las tres medidas y divide el nuevo entre el de antes.', '125, 8 000 y 8 000 ÷ 125 = 64.')],
      ],
    },
    practica: {
      'Paso a paso: cuántas capas faltan': ['capas-caja'],
      'Paso a paso: la altura de un cilindro': ['cilindro-altura'],
      'Paso a paso: el agua de dos conos': ['cono-agua'],
      'Paso a paso: la altura de una pirámide': ['piramide-altura'],
      'Paso a paso: las caras de una caja': ['caras-caja'],
      'Paso a paso: un acuario a medio llenar': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Base por altura, un tercio si hay punta, la piel cara por cara y las unidades siempre revisadas.',
  });
}
;
//#archivo js/explora-det-icf-ma-numeros.js
// Lecciones muy detalladas del mundo «icf-ma-numeros» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-potencias.js
// Lecciones muy detalladas del mundo «icf-ma-potencias» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios
// van intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const M = n => String(n).replace('-', '−');
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const T = s => `$\\text{${s}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([tex, r]) => ({ tex, r })), fichas, pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Renglones de una solución: [rótulo, cuenta, color]; aparecen de a uno (f = cuántos se ven).
  const tablero = filas => (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.r(10, 32, 320, filas.length * 40 + 4, 'fn d', 10);
    filas.forEach(([rot, cuenta, tono], i) => {
      const y = 38 + i * 40;
      h += K.f(clip(v.f - i), caja(K, 16, y, 96, 32, rot, 'fc', 's') + caja(K, 118, y, 206, 32, cuenta, tono || 'fa'));
    });
    return h + K.t(170, filas.length * 40 + 60, v.r, 'tg');
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h + K.t(170, 214, v.r || '', 'ta');
  };
  const cuatro = lista => lista.reduce((o, [m, b], i) => ({ ...o, [`m${i + 1}`]: m, [`b${i + 1}`]: b, [`f${i + 1}`]: 0 }), { r: '' });
  // Renglones sueltos en una columna, que aparecen de a uno (n = cuántos se ven).
  const columna = (K, x, y, lineas, n, dy = 28) => lineas.map((s, i) => K.f(clip(n - i), K.t(x, y + i * dy, s, i === lineas.length - 1 ? 'ta' : ''))).join('');

  // ============================================================================================ 1 · cuadrado y raíz cuadrada
  const patio = (v, K) => {
    let h = K.f(v.q, K.r(30, 22, 140, 140, 'fc', 2));
    for (let i = 0; i < 100; i++) h += K.f(v.g, K.r(31 + (i % 10) * 14, 23 + Math.floor(i / 10) * 14, 12, 12, 'fa', 2));
    h += K.f(v.l, K.cota(30, 172, 170, 172, 'lado: 10', 'tg'));
    h += K.f(v.a, K.t(256, 50, '10 filas de 10', 's tm') + K.t(256, 80, 'área: 100', 'b ta'));
    h += K.f(v.p, K.t(256, 116, '10 · 10 = 100', 'b tg'));
    return h + K.f(v.e, K.t(256, 148, '· se lee «por»', 's tm') + K.t(256, 168, '= se lee «da»', 's tm'));
  };
  // El cuadrado de lado 17 partido en 10 y 7.
  const partido = (v, K) => {
    let h = K.r(30, 24, 153, 153, 'fc', 2);
    h += K.f(v.c, K.l(120, 24, 120, 177, 'lg gr') + K.l(30, 114, 183, 114, 'lg gr') + K.t(75, 17, '10', 's tg') + K.t(151, 17, '7', 's tg') + K.t(17, 73, '10', 's tg') + K.t(17, 150, '7', 's tg'));
    h += K.f(v.a, K.r(32, 26, 86, 86, 'fa', 3) + K.t(75, 75, '100', 'b'));
    h += K.f(v.b, K.r(122, 26, 59, 86, 'fg', 3) + K.t(151, 75, '70', 'b') + K.r(32, 116, 86, 59, 'fg', 3) + K.t(75, 151, '70', 'b'));
    h += K.f(v.d, K.r(122, 116, 59, 59, 'ff', 3) + K.t(151, 151, '49', 'b'));
    return h + K.t(262, 50, '17 · 17', 'b ta') + K.f(v.s, K.t(262, 88, '100 + 70', '') + K.t(262, 112, '+ 70 + 49', '') + K.t(262, 150, '= 289', 'B tg'));
  };
  // Una recta de 0 a 30 donde se cuelgan resultados.
  const X30 = n => 20 + n * 10;
  const recta30 = K => {
    let h = K.l(20, 112, 320, 112, 'lm');
    for (let i = 0; i <= 30; i++) h += K.l(X30(i), i % 5 ? 109 : 105, X30(i), i % 5 ? 115 : 119, 'lm') + (i % 5 ? '' : K.t(X30(i), 136, i, 's tm'));
    return h;
  };
  const colgar = (v, K) => {
    const bandera = (n, y, s, f, linea, letra) => K.f(f, K.l(X30(n), y + 6, X30(n), 112, `${linea} d`) + K.t(X30(n), y, s, `s ${letra}`) + K.c(X30(n), 112, 5, 'fA'));
    return recta30(K) + bandera(25, 38, '5² = 25', v.a, 'la', 'ta') + bandera(2, 78, '√4 = 2', v.b, 'lg', 'tg') +
      bandera(17, 58, '√289 = 17', v.c, 'lf', 'tf') + K.f(v.d, K.t(170, 164, 'de izquierda a derecha: 2, 17, 25', 's tm'));
  };
  const signosPor = tablero([['iguales', '3 · 2 = 6', 'fo'], ['distintos', '3 · (−2) = −6', 'ff'], ['distintos', '(−3) · 2 = −6', 'ff'], ['iguales', '(−3) · (−2) = 6', 'fo']]);
  // (−2) repetido n veces; par = las parejas; out = el menos de afuera.
  const factores = (v, K) => {
    const n = Math.max(1, ent(v.n)), out = v.out > 0.5, x0 = 170 - (n * 70 - 12) / 2, dentro = (-2) ** n;
    let h = K.t(170, 28, `${out ? '−' : ''}(−2)${SUP(n)}`, 'B ta');
    for (let i = 0; i < n; i++) h += K.r(x0 + i * 70, 46, 58, 36, i < 2 * Math.floor(n / 2) && v.par > 0.5 ? 'fo' : 'fa', 8) + K.t(x0 + i * 70 + 29, 70, '−2', 'b');
    h += K.f(v.par * (n >= 2 ? 1 : 0), K.l(x0 + 29, 90, x0 + 99, 90, 'lo gr') + K.t(x0 + 64, 108, 'pareja: da +', 's to'));
    h += K.t(170, 134, `adentro: ${M(dentro)}`, '');
    return h + K.f(v.res, K.t(170, 162, `con el menos de afuera: ${M(-dentro)}`, 'tg'));
  };
  // Una regla entre dos enteros, partida en décimas; x = dónde va la bandera.
  const decimas = lo => (v, K) => {
    const X = t => 30 + (t - lo) * 280;
    let h = K.t(170, 20, v.t, 'ta') + K.l(30, 96, 310, 96, 'lm');
    for (let i = 0; i <= 10; i++) h += K.l(X(lo + i / 10), 90, X(lo + i / 10), 102, 'lm') + K.t(X(lo + i / 10), 120, i && i < 10 ? `${lo}.${i}` : lo + i / 10, 's tm');
    h += K.l(X(v.x), 52, X(v.x), 96, 'la') + K.p([[X(v.x), 52], [X(v.x) + 18, 59], [X(v.x), 66]], 'fA');
    return h + K.t(170, 150, v.r, 'tg') + K.t(170, 174, v.s, 's tm');
  };
  // Copias de la terraza de 4 m: k = cuántas se ven.
  const terraza = (v, K) => {
    let h = '';
    for (let i = 0; i < 25; i++) h += K.f(clip(v.k - i), K.r(24 + (i % 5) * 28, 24 + Math.floor(i / 5) * 28, 26, 26, i ? 'fa' : 'fg', 3));
    h += K.f(v.u, K.cota(24, 172, 50, 172, '', 'tg') + K.t(24, 192, '4 m', 's tg', 'start'));
    return h + K.t(250, 40, v.a, '') + K.t(250, 74, v.b, '') + K.t(250, 112, v.c, 'tg') + K.t(250, 150, v.d, 'b ta');
  };
  const cancha = (v, K) => {
    let h = K.r(30, 30, 126, 126, 'fa', 3) + K.t(93, 98, '576 m²', 'b');
    h += K.f(v.l, K.t(93, 22, '24 m', 's tg') + K.t(93, 174, '24 m', 's tg'));
    h += K.f(v.b, K.pl([[30, 30], [156, 30], [156, 156], [30, 156], [30, 30]], 'lg gr'));
    return h + columna(K, 254, 52, ['√576 = 24', '4 · 24 = 96 m', '96 · 5 = 480', '480 mil pesos'], v.n, 32);
  };

  xpDetalla('icf-ma-potencias-1', {
    antes: [
      ['Desde cero: los signos y el cuadrado',
        mira('Empecemos desde cero. Un **cuadrado** tiene cuatro lados iguales y esquinas rectas. Contemos las **baldosas** que lo llenan.',
          patio, { q: 0, g: 0, l: 0, a: 0, p: 0, e: 0 }, 200, [
            ['Esto es un cuadrado: cuatro lados iguales y las esquinas rectas.', { q: 1 }],
            ['Lo llenamos de baldosas iguales. Hay tantas filas como columnas.', { g: 1 }],
            ['El lado es lo que mide una orilla. Aquí caben 10 baldosas en cada orilla.', { l: 1 }],
            ['El área es cuántas baldosas lo cubren: 10 filas de 10 son 100.', { a: 1 }],
            ['En vez de sumar 10 diez veces, se multiplica: 10 · 10 = 100.', { p: 1 }, '$10 \\cdot 10 = 100$'],
            ['El punto se lee «por» y el signo igual se lee «da»: a los dos lados hay lo mismo.', { e: 1 }],
          ], 'El lado mide una orilla; el área cuenta las baldosas: en un cuadrado es lado · lado.'),
        casillas('Calcula cada cuenta.', [['$7 + 7 + 7$', '21'], ['$4 \\cdot 7$', '28'], [T('baldosas con lado 30'), '900']], ['21', '28', '900', '11', '60', '120'],
          'Repetir una suma es multiplicar. En un cuadrado se multiplica el lado por sí mismo.', '7 + 7 + 7 = 21, 4 · 7 = 28 y 30 · 30 = 900.')],
    ],
    previo: {
      'La raíz es el lado': [['Paso a paso: cuadrados grandes',
        mira('¿Cuánto es **17 · 17**? Se puede calcular partiendo el cuadrado en pedazos fáciles.',
          partido, { c: 0, a: 0, b: 0, d: 0, s: 0 }, 190, [
            ['Es un cuadrado de lado 17. De memoria es difícil, así que lo partimos.', {}],
            ['Cada lado se parte en 10 y 7. El cuadrado queda en cuatro pedazos.', { c: 1 }, '$17 = 10 + 7$'],
            ['El pedazo grande mide 10 por 10: tiene 100 cuadritos.', { a: 1 }, '$10 \\cdot 10 = 100$'],
            ['Los dos pedazos alargados miden 10 por 7: 70 cada uno.', { b: 1 }, '$10 \\cdot 7 = 70$'],
            ['El pedazo pequeño mide 7 por 7: son 49.', { d: 1 }, '$7 \\cdot 7 = 49$'],
            ['Se juntan los cuatro: 100 + 70 + 70 + 49 da 289.', { s: 1 }, '$17^2 = 289$'],
          ], 'Un cuadrado grande se calcula partiendo el lado en decenas y unidades y sumando los cuatro pedazos.'),
        casillas('Parte el lado 21 en **20 y 1**. Completa.',
          [['$20 \\cdot 20$', '400'], [T('los dos alargados juntos'), '40'], ['$21^2$', '441']], ['400', '40', '441', '20', '42', '421'],
          'Cada alargado mide 20 por 1. Al final no olvides el cuadrito de 1 por 1.', '400 + 20 + 20 + 1 = 441.')],
      ],
      'El signo y la potencia': [['Antes: multiplicar con signos',
        mira('Un número **negativo** lleva un signo − delante, como una deuda. Veamos qué signo sale al **multiplicar**.',
          signosPor, { f: 0, t: 'signo de un producto', r: '' }, 232, [
            ['Positivo por positivo da positivo: tres veces 2 son 6.', { f: 1 }, '$3 \\cdot 2 = 6$'],
            ['Tres veces una deuda de 2 es una deuda de 6: sale negativo.', { f: 2 }, '$3 \\cdot (-2) = -6$'],
            ['El orden no cambia nada: menos por más también da menos.', { f: 3 }, '$(-3) \\cdot 2 = -6$'],
            ['Menos por menos da más: es lo contrario de una deuda.', { f: 4 }, '$(-3) \\cdot (-2) = 6$'],
            ['Signos iguales dan positivo; signos distintos dan negativo.', { r: 'iguales +, distintos −' }],
          ], 'Al multiplicar, dos signos iguales dan positivo y dos signos distintos dan negativo.'),
        casillas('Calcula cada producto con su signo.',
          [['$(-5) \\cdot 3$', '−15'], ['$(-5) \\cdot (-4)$', '20'], ['$(-1) \\cdot (-9)$', '9']], ['−15', '20', '9', '15', '−20', '−9'],
          'Primero multiplica sin signos; luego mira si los dos signos son iguales o distintos.', '(−5) · 3 = −15, (−5) · (−4) = 20 y (−1) · (−9) = 9.')],
      ],
      'Raíces que no son exactas': [['Antes: números con punto',
        mira('Entre dos números enteros hay más números. Se escriben con un **punto**, como **1.5**.',
          decimas(1), { x: 1, t: 'entre 1 y 2', r: '', s: '' }, 188, [
            ['El espacio entre 1 y 2 se parte en 10 pedazos iguales: son las décimas.', {}],
            ['1.5 se lee «uno punto cinco»: un entero y cinco décimas.', { x: 1.5, r: '1.5: justo en la mitad' }],
            ['1.9 tiene nueve décimas: está muy cerca del 2.', { x: 1.9, r: '1.9: casi 2' }],
            ['Para multiplicar 1.2 · 1.2, primero olvida el punto: 12 · 12 es 144.', { r: 'sin puntos: 12 · 12 = 144', s: '' }, '$12 \\cdot 12 = 144$'],
            ['Cada factor tiene una cifra tras el punto, así que el resultado lleva dos.', { x: 1.44, r: '1.2 · 1.2 = 1.44', s: 'dos cifras tras el punto' }, '$1.2^2 = 1.44$'],
          ], 'Las décimas parten cada unidad en 10; al multiplicar se cuentan las cifras tras el punto de los dos factores.'),
        casillas('Calcula.',
          [['$1.5 \\cdot 1.5$', '2.25'], ['$0.5 \\cdot 0.5$', '0.25'], [T('la mitad del camino de 2 a 3'), '2.5']], ['2.25', '0.25', '2.5', '1.0', '22.5'],
          'Multiplica como si no hubiera punto y al final deja dos cifras detrás de él.', '1.5 · 1.5 = 2.25, 0.5 · 0.5 = 0.25 y la mitad de 2 a 3 es 2.5.')],
      ],
    },
    luego: {
      'La raíz es el lado': [['Paso a paso: buscar el lado probando',
        mira('Un auditorio **cuadrado** tiene **676** sillas. ¿Cuántas van en cada fila? Se prueba y se **ajusta**.',
          tablero([['lado 20', '20 · 20 = 400: corto', 'ff'], ['lado 30', '30 · 30 = 900: se pasa', 'ff'], ['lado 24', '24 · 24 = 576: corto', 'fg'], ['lado 26', '26 · 26 = 676: justo', 'fo']]),
          { f: 0, t: '676 sillas en cuadrado', r: '' }, 232, [
            ['Cuadrado quiere decir igual número de filas que de sillas por fila.', {}],
            ['Empieza con un número fácil: con 20 salen 400 sillas, faltan.', { f: 1 }, '$20^2 = 400$'],
            ['Con 30 salen 900: sobran. El lado está entre 20 y 30.', { f: 2 }, '$30^2 = 900$'],
            ['676 termina en 6, así que el lado termina en 4 o en 6. Probamos 24.', { f: 3 }, '$24^2 = 576$'],
            ['576 se queda corto. El siguiente candidato, 26, da justo 676.', { f: 4 }, '$26^2 = 676$'],
            ['El lado buscado es la raíz cuadrada: la raíz de 676 es 26.', { r: '√676 = 26' }, '$\\sqrt{676} = 26$'],
          ], 'Para hallar un lado: acorta con decenas, mira la última cifra y comprueba multiplicando.'),
        casillas('Un mosaico **cuadrado** tiene **484** piezas. Completa.',
          [['$20^2$', '400'], [T('piezas por lado'), '22']], ['400', '22', '24', '242', '40'],
          'Parte de 20 y sube. La última cifra del área te ayuda a elegir cómo termina el lado.', '22 · 22 = 484: van 22 piezas por lado.')],
      ['Paso a paso: colgar cuentas en la recta',
        mira('Una **recta numérica** es como una regla: cada marca es un número. Primero se **calcula** y luego se cuelga el resultado.',
          colgar, { a: 0, b: 0, c: 0, d: 0 }, 180, [
            ['Los números van en orden y crecen hacia la derecha.', {}],
            ['5² se lee «cinco al cuadrado»: 5 · 5 = 25. Va en la marca 25.', { a: 1 }, '$5^2 = 25$'],
            ['√4 pregunta qué número por sí mismo da 4. Es 2, y va en el 2.', { b: 1 }, '$\\sqrt{4} = 2$'],
            ['√289 es 17, porque 17 · 17 da 289. Se cuelga en el 17.', { c: 1 }, '$\\sqrt{289} = 17$'],
            ['Quedan en orden de menor a mayor: 2, 17 y 25.', { d: 1 }],
          ], 'Calcula cada potencia o raíz antes de colgarla: el dibujo no muestra el valor, tú lo hallas.'),
        xpHaz('dibujo', 'Lleva la bandera **A** al valor de $6^2 - 8$ y la **B** al de $\\sqrt{100} + 2$.',
          { dib: (v, K) => recta30(K) + K.l(X30(v.a), 62, X30(v.a), 112, 'la d') + K.l(X30(v.b), 90, X30(v.b), 112, 'lg d'),
            v: { a: 0, b: 0 }, metas: { a: 28, b: 12 }, alto: 150,
            manijas: [{ k: 'a', min: 0, max: 30, paso: 1, r: 12, rot: () => 'A', en: v => [X30(v.a), 50], de: x => (x - 20) / 10 },
              { k: 'b', min: 0, max: 30, paso: 1, r: 12, rot: () => 'B', en: v => [X30(v.b), 82], de: x => (x - 20) / 10 }],
            pista: 'Calcula primero la potencia o la raíz y después haz la resta o la suma. No multipliques por 2.' },
          '6² − 8 = 36 − 8 = 28 y √100 + 2 = 10 + 2 = 12.')],
      ],
      'El signo y la potencia': [['Paso a paso: exponente y menos',
        mira('El número pequeño de arriba es el **exponente**: cuántas veces se multiplica la **base**. Probemos con la base −2.',
          factores, { n: 3, par: 0, out: 0, res: 0 }, 180, [
            ['En (−2)³ la base es −2 y el exponente 3: el −2 se escribe tres veces.', { n: 3 }],
            ['Con exponente 1 hay un solo factor: queda −2.', { n: 1 }, '$(-2)^1 = -2$'],
            ['Con exponente 2, los dos menos forman pareja y dan positivo: 4.', { n: 2, par: 1 }, '$(-2)^2 = 4$'],
            ['Con 3, un menos queda sin pareja: 4 por −2 da −8.', { n: 3 }, '$(-2)^3 = -8$'],
            ['Un menos afuera del paréntesis actúa al final: cambia el signo de lo que salió.', { out: 1 }],
            ['Como adentro salió −8, con el menos de afuera queda 8.', { res: 1 }, '$-(-2)^3 = 8$'],
          ], 'Primero se resuelve la potencia del paréntesis; el menos de afuera cambia el signo al final.'),
        casillas('Calcula cada potencia. La base ahora es 5.',
          [['$(-5)^3$', '−125'], ['$-(-5)^3$', '125'], ['$(-5)^4$', '625']], ['−125', '125', '625', '−625', '−15', '−20'],
          'Cuenta los menos que quedan sin pareja adentro; el de afuera se aplica de último.', '(−5)³ = −125, −(−5)³ = 125 y (−5)⁴ = 625.')],
      ],
      'Raíces que no son exactas': [['Paso a paso: afinar con décimas',
        mira('¿Cuánto vale **√70**? Primero se encierra entre dos enteros y después se afina con **décimas**.',
          decimas(8), { x: 8, t: '8 · 8 = 64 y 9 · 9 = 81', r: '', s: '' }, 188, [
            ['64 se queda corto y 81 se pasa: la raíz de 70 está entre 8 y 9.', {}],
            ['El signo < se lee «es menor que»: 8 es menor que √70, y √70 que 9.', { r: '< se lee «menor que»' }, '$8 < \\sqrt{70} < 9$'],
            ['Probamos la mitad: 8.5 · 8.5 es 72.25, que se pasa de 70.', { x: 8.5, r: '8.5 · 8.5 = 72.25', s: 'se pasa' }, '$8.5^2 = 72.25$'],
            ['Bajamos a 8.3: su cuadrado es 68.89, que se queda corto.', { x: 8.3, r: '8.3 · 8.3 = 68.89', s: 'corto' }, '$8.3^2 = 68.89$'],
            ['Con 8.4 sale 70.56. Está a 0.56 de 70; el 68.89 estaba a 1.11.', { x: 8.4, r: '8.4 · 8.4 = 70.56', s: 'el más cercano' }, '$8.4^2 = 70.56$'],
            ['Gana 8.4. Se escribe con ≈, que se lee «es casi».', { r: '√70 ≈ 8.4' }, '$\\sqrt{70} \\approx 8.4$'],
          ], 'La mejor décima es aquella cuyo cuadrado queda más cerca del número, por encima o por debajo.'),
        casillas('Estima $\\sqrt{40}$ paso a paso.',
          [[T('entero de abajo'), '6'], [T('entero de arriba'), '7'], [T('mejor décima'), '6.3']], ['6', '7', '6.3', '6.8', '5', '20'],
          'Busca los dos cuadrados exactos que encierran a 40. Después prueba una décima y mira si falta o sobra.', '36 < 40 < 49, y 6.3 · 6.3 = 39.69 es lo más cerca de 40.')],
      ],
      'Si el lado crece': [['Paso a paso: del área al lado nuevo',
        mira('Una terraza cuadrada de **4 m** de lado se agranda hasta tener **25 veces** su área. ¿Cuánto medirá el lado?',
          terraza, { k: 1, u: 1, a: '', b: '', c: '', d: '' }, 200, [
            ['La terraza mide 4 por 4: son 16 metros cuadrados, que se escriben 16 m².', { a: 'área: 16 m²' }, '$4 \\cdot 4 = 16$'],
            ['25 veces su área son 25 terrazas como esa, puestas en cuadrado.', { k: 25, b: '25 copias' }],
            ['Caben 5 copias en cada orilla, porque 5 · 5 = 25.', { c: '√25 = 5' }, '$\\sqrt{25} = 5$'],
            ['El lado se multiplica por 5, no por 25: queda de 20 m.', { d: 'lado: 20 m' }, '$5 \\cdot 4 = 20$'],
            ['Comprueba: 20 · 20 son 400, igual que 25 veces 16.', { a: '20 · 20 = 400', b: '25 · 16 = 400' }, '$20^2 = 25 \\cdot 16$'],
          ], 'Si el área se multiplica por un número, el lado se multiplica por la raíz de ese número.'),
        casillas('Un cuadrado de **3 m** de lado se agranda a **49 veces** su área. Completa.',
          [[T('el lado se multiplica por'), '7'], [T('lado nuevo en metros'), '21']], ['7', '21', '49', '147', '24'],
          '¿Qué número al cuadrado da las veces que creció el área? Con ese número se multiplica el lado.', '√49 = 7 y 7 · 3 = 21 m.')],
      ],
      'Más difícil: dos números con el mismo cuadrado': [['Paso a paso: del área a la malla',
        mira('Una cancha **cuadrada** de **576 m²** se rodea con una vuelta de malla a **5 mil** pesos el metro. ¿Cuánto cuesta?',
          cancha, { l: 0, b: 0, n: 0 }, 190, [
            ['Nos dan el área, la superficie. La malla va por el borde.', {}],
            ['Primero el lado: la raíz de 576. Como 24 · 24 = 576, mide 24 m.', { l: 1, n: 1 }, '$\\sqrt{576} = 24$'],
            ['El borde completo se llama perímetro: son los cuatro lados.', { b: 1, n: 2 }, '$4 \\cdot 24 = 96$'],
            ['Cada metro cuesta 5 mil: 96 metros por 5 son 480 mil.', { n: 3 }, '$96 \\cdot 5 = 480$'],
            ['La respuesta es 480 mil pesos. Ojo: 576 entre 4 no es el lado.', { n: 4 }],
          ], 'Orden: del área al lado con la raíz, del lado al perímetro por 4 y de ahí a lo que pidan.'),
        casillas('Al revés: un marco **cuadrado** usa **100 cm** de listón en su borde. Completa.',
          [[T('un lado en cm'), '25'], [T('área en cm²'), '625']], ['25', '625', '50', '400', '10 000'],
          'El borde son cuatro lados iguales: reparte el listón. Después multiplica el lado por sí mismo.', '100 ÷ 4 = 25 cm y 25 · 25 = 625 cm².')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con cuadrados y raíces. Míralos despacio.',
          errores, cuatro([['40² = 80', '40² = 1 600'], ['√900 = 450', '√900 = 30'], ['−2² = 4', '−2² = −4'], ['borde = lado · lado', 'borde = 4 · lado']]), 226, [
            ['Error 1: multiplicar por 2. El cuadrado multiplica el número por sí mismo.', { f1: 1 }],
            ['Error 2: creer que la raíz es la mitad. Es el lado: 30 · 30 = 900.', { f2: 1 }],
            ['Error 3: sin paréntesis, el cuadrado no toma el menos.', { f3: 1 }, '$-2^2 = -4$'],
            ['Error 4: lado por lado es el área; el borde son cuatro lados.', { f4: 1 }],
            ['En una cuenta larga van primero potencias y raíces; luego sumas y restas.', { r: 'potencias y raíces primero' }],
            ['Por ejemplo, 2² más √900: primero 4 y 30, y después se suman.', { r: '2² + √900 = 4 + 30 = 34' }, '$2^2 + \\sqrt{900} = 34$'],
          ], 'Potencias y raíces antes que sumas y restas; y mira si el menos está dentro de un paréntesis.'),
        casillas('Calcula en orden.',
          [['$10^2 - \\sqrt{9}$', '97'], ['$\\sqrt{25} - 3^2$', '−4']], ['97', '−4', '14', '1', '17', '−1'],
          'Resuelve cada potencia y cada raíz por separado; al final haz la resta en el orden en que está.', '100 − 3 = 97 y 5 − 9 = −4.')],
      ],
    },
    practica: {
      'Paso a paso: buscar el lado probando': ['patio-cuadrado'],
      'Paso a paso: colgar cuentas en la recta': ['recta-muda'],
      'Paso a paso: exponente y menos': ['potencia-signo'],
      'Paso a paso: afinar con décimas': ['raiz-bandera'],
      'Paso a paso: del área al lado nuevo': ['cuadrado-justo'],
      'Paso a paso: del área a la malla': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Cuadrado y raíz van de ida y vuelta; el paréntesis decide el signo y el lado crece con la raíz de las veces.',
  });

  // ================================================================================================== 2 · potencias de diez
  const arranque = (v, K) => {
    let h = '';
    ['7', '70', '700'].forEach((s, i) => {
      h += K.f(v.k - i, caja(K, 22 + i * 112, 26, 72, 36, s, i ? 'fg' : 'fa', 'b'));
      if (i) h += K.f(v.k - i, K.ar(96 + (i - 1) * 112, 44, 132 + (i - 1) * 112, 44, 'lg') + K.t(114 + (i - 1) * 112, 22, '· 10', 's tg'));
    });
    for (let i = 0; i < 3; i++) h += K.f(v.c, caja(K, 62 + i * 64, 86, 48, 34, '10', 'fa', 'b') + (i ? K.t(54 + i * 64, 108, '·', 'b') : ''));
    h += K.f(v.c, K.t(294, 110, '= 10³', 'b ta'));
    h += K.f(v.e, K.t(170, 144, 'base: 10   exponente: 3', 'tg'));
    return h + K.f(v.d, K.t(170, 174, '0.5 es la mitad de 1', ''));
  };
  // Una lista que sube de a un paso: k = cuántos pasos se ven.
  const cadena = (filas, rot) => (v, K) => {
    let h = K.t(170, 18, v.t, 'ta');
    filas.forEach((s, i) => { h += K.f(clip(v.k - i + 1), K.t(104, 48 + i * 30, `${rot} ${i}`, 's tm', 'end') + caja(K, 118, 30 + i * 30, 104, 26, s, i === ent(v.k) ? 'fg' : 'fa')); });
    return h + K.t(170, 38 + filas.length * 30 + 14, v.r, 'tg');
  };
  const paso = (v, K) => {
    let h = K.t(170, 18, 'repartir entre diez', 'ta');
    ['600', '60', '6', '0.6', '0.06'].forEach((s, i) => { h += K.f(clip(v.k - i + 1), caja(K, 118, 30 + i * 30, 104, 26, s, i === ent(v.k) ? 'fg' : 'fa') + (i ? K.t(232, 33 + i * 30, '÷ 10', 's tm', 'start') : '')); });
    return h + K.t(170, 202, v.r, 'tg');
  };
  const redondeo = (v, K) => {
    let h = K.t(90, 20, 'número', 's tm') + K.t(250, 20, 'a una cifra', 's tm');
    [['3 180', '3 000', 30], ['27', '30', 74]].forEach(([a, b, y], i) => {
      h += caja(K, 40, y, 100, 34, a, 'fc', 'b') + K.f(v[`r${i + 1}`], K.ar(148, y + 17, 192, y + 17, 'la') + caja(K, 200, y, 100, 34, b, 'fa', 'b'));
    });
    return h + K.f(v.m, K.t(170, 136, 'cifras: 3 · 3 = 9', '') + K.t(170, 160, 'ceros: 3 + 1 = 4', 'tg')) + K.f(v.s, K.t(170, 190, '9 y cuatro ceros: 90 000', 'b ta'));
  };
  // Cifras quietas y el punto que se corre k lugares (k < 0 a la izquierda).
  const coma = (v, K) => {
    const [e, d = ''] = String(v.n).split('.'), W = 26, x0 = 170, y = 66, k = ent(v.k);
    let h = K.t(170, 22, v.t || '', 'b ta');
    for (let i = -5; i <= 4; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], x = x0 + (i - 0.5) * W;
      const cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i >= k));
      h += K.r(x - 11, y - 18, 22, 30, c != null ? 'fa' : 'fc d', 5);
      if (c != null) h += K.t(x, y + 4, c, 'b'); else if (cero) h += K.t(x, y + 4, '0', 'b tm');
    }
    return h + K.c(x0 + v.k * W, y + 10, 4.6, 'fA') + K.t(170, 108, v.r || '', 'tg');
  };
  // Las cifras en casillas; el punto salta de la posición `de` a la posición p, contando los lugares.
  const lugares = (v, K) => {
    const d = String(v.d), W = 30, x0 = 170 - d.length * W / 2, p = ent(v.p), de = ent(v.de), n = Math.abs(p - de), s = Math.sign(p - de);
    let h = K.t(170, 22, v.t, 'ta');
    [...d].forEach((c, i) => { h += caja(K, x0 + i * W + 2, 46, W - 4, 34, c, c === '0' ? 'fc' : 'fa', 'b'); });
    for (let j = 0; j < n; j++) { const x = x0 + (de + s * (j + 0.5)) * W; h += K.arc(x, 90, 15, 180, 360, 'lg') + K.t(x, 124, j + 1, 's tg'); }
    return h + K.c(x0 + v.p * W, 90, 5, 'fA') + K.t(170, 152, v.r, 'b') + K.t(170, 176, v.s, 's tm');
  };
  const peldanos = (lo, hi, b, tb) => (v, K) => {
    const X = e => 30 + (e - lo) / (hi - lo) * 280, y = 84, k = ent(v.k);
    let h = K.t(170, 20, v.t, 'ta') + K.l(X(lo), y, X(hi), y, 'lm');
    for (let e = lo; e <= hi; e++) h += K.l(X(e), y - 6, X(e), y + 6, 'lm') + K.t(X(e), y + 24, `10${SUP(e)}`, 's tm');
    for (let i = 0; i < k; i++) { const a = X(b + i), z = X(b + i + 1); h += K.arc((a + z) / 2, y, (z - a) / 2, 0, 180, 'la gr') + K.t((a + z) / 2, y - (z - a) / 2 - 6, '×10', 's ta'); }
    return h + K.f(v.u, K.c(X(b), y, 6, 'fg') + K.t(X(b), y + 44, tb, 's tg')) + K.c(X(b + v.k), y, 6, 'fA');
  };
  const tornillos = tablero([['la cuenta', '(8.4 · 10⁷) ÷ (2 · 10⁴)', 'fc'], ['números', '8.4 ÷ 2 = 4.2'], ['potencias', '10⁷ ÷ 10⁴ = 10³', 'fg'], ['juntos', '4.2 · 10³ = 4 200', 'fo']]);

  xpDetalla('icf-ma-potencias-2', {
    antes: [
      ['Desde cero: factores, ceros y el punto',
        mira('Empecemos desde cero. Los números que se **multiplican** se llaman **factores**. El 10 es un factor muy especial.',
          arranque, { k: 0, c: 0, e: 0, d: 0 }, 188, [
            ['Tenemos 7 monedas en una bolsa. Vamos a multiplicar por 10.', { k: 1 }],
            ['7 · 10 son diez bolsas iguales: 70. Se agrega un cero a la derecha.', { k: 2 }, '$7 \\cdot 10 = 70$'],
            ['Otra vez por 10: 70 pasa a 700, con otro cero más.', { k: 3 }, '$70 \\cdot 10 = 700$'],
            ['Cuando un factor se repite, hay una forma corta: 10 · 10 · 10 es 10³.', { c: 1 }, '$10 \\cdot 10 \\cdot 10 = 10^3$'],
            ['El 10 es la base y el 3 pequeño es el exponente: cuenta los factores.', { e: 1 }],
            ['El punto separa lo entero de las partes: 0.5 es media unidad.', { d: 1 }, '$0.5 + 0.5 = 1$'],
          ], 'En un número entero, cada «· 10» agrega un cero; el exponente cuenta cuántas veces se repite el factor.'),
        casillas('Completa.',
          [['$26 \\cdot 10$', '260'], ['$26 \\cdot 10 \\cdot 10$', '2 600'], [T('exponente de 10 · 10 · 10 · 10'), '4']], ['260', '2 600', '4', '36', '40', '3'],
          'Cada 10 que multiplica agrega un cero. El exponente cuenta cuántos dieces hay.', '26 · 10 = 260, 26 · 100 = 2 600 y hay 4 factores.')],
    ],
    previo: {
      'Hacia lo pequeño': [['Antes: dividir entre diez',
        mira('**Dividir entre 10** es repartir en 10 partes iguales. Hace lo contrario de multiplicar por 10.',
          paso, { k: 0, r: '' }, 214, [
            ['Empezamos con 600 y vamos a repartir entre 10 varias veces.', {}],
            ['600 entre 10 son 60: desaparece un cero.', { k: 1 }, '$600 \\div 10 = 60$'],
            ['60 entre 10 son 6. Ya no quedan ceros que quitar.', { k: 2 }, '$60 \\div 10 = 6$'],
            ['6 entre 10 es 0.6: el punto corre a la izquierda. Son seis décimas.', { k: 3, r: '0.6: seis décimas' }, '$6 \\div 10 = 0.6$'],
            ['Una vez más sale 0.06, que son seis centésimas.', { k: 4, r: '0.06: seis centésimas' }, '$0.6 \\div 10 = 0.06$'],
            ['Un exponente negativo es eso en corto: 10⁻¹ quiere decir 1 entre 10.', { r: '10⁻¹ = 1 ÷ 10' }, '$10^{-1} = 0.1$'],
          ], 'Dividir entre 10 corre el punto un lugar a la izquierda; multiplicar por 10, a la derecha.'),
        casillas('Completa.',
          [['$350 \\div 10$', '35'], ['$35 \\div 10$', '3.5'], ['$0.9 \\cdot 100$', '90']], ['35', '3.5', '90', '9', '0.35'],
          'Entre 10, el punto va un lugar a la izquierda; por 100, dos lugares a la derecha.', '350 ÷ 10 = 35, 35 ÷ 10 = 3.5 y 0.9 · 100 = 90.')],
      ],
    },
    luego: {
      'Desde cero: un uno con ceros': [['Paso a paso: la cadena que crece',
        mira('Un video tiene **3** vistas y cada día se multiplican por **10**. ¿En cuántos días llega a **30 000**?',
          cadena(['3', '30', '300', '3 000', '30 000'], 'día'), { k: 0, t: 'vistas del video', r: '' }, 204, [
            ['El día 0 es el comienzo: todavía hay solo 3 vistas.', {}],
            ['Pasa un día: 3 · 10 son 30 vistas.', { k: 1 }, '$3 \\cdot 10 = 30$'],
            ['El día 2 hay 300. Cada día agrega exactamente un cero.', { k: 2 }, '$30 \\cdot 10 = 300$'],
            ['Día 3: 3 000. Día 4: 30 000, que es la meta.', { k: 4 }, '$3\\,000 \\cdot 10 = 30\\,000$'],
            ['Se cuentan los días que pasaron, no los números de la lista: son 4.', { r: '4 días' }],
            ['En corto: 3 multiplicado cuatro veces por 10.', { r: '3 · 10⁴ = 30 000' }, '$3 \\cdot 10^4 = 30\\,000$'],
          ], 'Cuando algo se multiplica por 10 cada vez, los pasos son los ceros nuevos que aparecen.'),
        xpHaz('dibujo', 'Una página tiene **8** visitas y cada semana se multiplican por **10**. Pon las semanas para llegar a **8 000 000**.',
          { dib: (v, K) => K.t(170, 22, 'meta: 8 000 000', 'b tg') + caja(K, 80, 40, 180, 40, `8 · 10${SUP(ent(v.d))}`, 'fa', 'b') + K.t(170, 100, `semanas: ${ent(v.d)}`, 's tm'),
            v: { d: 0 }, metas: { d: 6 }, alto: 164, manijas: [{ k: 'd', min: 0, max: 8, paso: 1, et: 'semanas' }], pista: 'Compara cuántos ceros tiene la meta: cada semana pone uno.' },
          '8 · 10⁶ = 8 000 000: seis semanas.')],
      ],
      'Multiplicar potencias de diez': [['Paso a paso: estimar redondeando',
        mira('**Estimar** es hallar un valor cercano sin hacer la cuenta exacta. Estimemos **3 180 × 27**.',
          redondeo, { r1: 0, r2: 0, m: 0, s: 0 }, 204, [
            ['El signo × también quiere decir «por». Redondear es cambiar por un número cercano y fácil.', {}],
            ['En 3 180 la segunda cifra es 1, menor que 5: la primera se queda en 3.', { r1: 1 }],
            ['En 27 la segunda cifra es 7, de 5 para arriba: la primera sube a 3.', { r2: 1 }],
            ['Se multiplican las primeras cifras y se juntan todos los ceros.', { m: 1 }, '$3\\,000 \\cdot 30$'],
            ['Un 9 seguido de cuatro ceros: la estimación es 90 000.', { s: 1 }, '$3 \\cdot 3 \\cdot 10^{3+1} = 90\\,000$'],
            ['La cuenta exacta da 85 860. El signo ≈, «es casi», sirve para escribirlo.', {}, '$3\\,180 \\cdot 27 \\approx 90\\,000$'],
          ], 'Redondea cada número a una cifra, multiplica esas cifras y junta los ceros de los dos.'),
        casillas('Estima **6 800 × 11** redondeando cada número a una cifra.',
          [[T('6 800 redondeado'), '7 000'], [T('11 redondeado'), '10'], [T('estimación'), '70 000']], ['7 000', '10', '70 000', '6 000', '20', '7 000 000'],
          'Mira la segunda cifra de cada número para saber si la primera sube. Después junta los ceros.', '7 000 · 10 = 70 000.')],
      ],
      'Hacia lo pequeño': [['Paso a paso: por 0.1 y por 0.01',
        mira('Multiplicar por un número como **0.01** achica: el punto se corre a la **izquierda**.',
          coma, { n: '62.8', k: 0, t: '62.8 cm', r: '' }, 124, [
            ['0.1 es una décima y 0.01 es una centésima: partes de una unidad.', {}],
            ['Por 0.1, el punto corre un lugar a la izquierda: sale 6.28.', { k: -1, t: '62.8 · 0.1' }, '$62.8 \\cdot 0.1 = 6.28$'],
            ['Por 0.01 son dos lugares. Un cero adelante completa el número.', { k: -2, t: '62.8 · 0.01' }, '$62.8 \\cdot 0.01 = 0.628$'],
            ['Truco: corre tantos lugares como cifras hay tras el punto de 0.01.', { r: '0.01 tiene 2: corre 2' }],
            ['Sirve para unidades: un centímetro es 0.01 m, así que quedaron metros.', { r: 'eso mismo, en metros' }],
            ['Si faltan cifras se rellena con ceros: 4 · 0.01 da 0.04.', { n: '4', k: -2, t: '4 · 0.01', r: '0.04' }, '$4 \\cdot 0.01 = 0.04$'],
          ], 'Multiplicar por 0.1, 0.01 o 0.001 corre el punto 1, 2 o 3 lugares a la izquierda.'),
        xpHaz('dibujo', 'Corre el punto para calcular $3.6 \\cdot 0.0001$.',
          { dib: (v, K) => coma({ n: '3.6', k: v.k, t: '3.6 · 0.00<tspan>01</tspan>' }, K), v: { k: 0 }, metas: { k: -4 }, alto: 176,
            manijas: [{ k: 'k', min: -5, max: 3, paso: 1, et: '← corre el punto →' }], pista: 'Cuenta las cifras que hay detrás del punto en el segundo número.' },
          'Cuatro cifras tras el punto: corre cuatro lugares y queda 0.00036.')],
      ],
      'Notación científica': [['Paso a paso: contar los lugares',
        mira('Para el **exponente** se cuentan los lugares que salta el punto hasta quedar tras la **primera cifra** que no es cero.',
          lugares, { d: '7140000', de: 7, p: 7, t: '7 140 000', r: '', s: '' }, 190, [
            ['La notación científica pide un número entre 1 y 10: aquí 7.14.', { s: 'el punto está al final' }],
            ['El punto salta desde el final hasta quedar justo después del 7.', { p: 1, s: '' }],
            ['Son seis saltos, así que 7 140 000 es 7.14 por 10 a la 6.', { r: '7.14 · 10⁶', s: 'grande: exponente positivo' }, '$7\\,140\\,000 = 7.14 \\cdot 10^6$'],
            ['Ahora uno pequeño: cero, punto, cuatro ceros y después 47.', { d: '0000047', de: 1, p: 1, t: '0.0000<tspan>47</tspan>', r: '', s: '' }],
            ['El punto salta a la derecha hasta quedar después del 4: cinco saltos.', { p: 6 }],
            ['Como el número es menor que 1, el exponente va negativo.', { r: '4.7 · 10⁻⁵', s: 'pequeño: exponente negativo' }, '$4.7 \\cdot 10^{-5}$'],
          ], 'Los saltos dan el exponente: positivo si el número es 10 o más, negativo si es menor que 1.'),
        xpHaz('dibujo', 'Escribe **92 000 000** en notación científica: mueve el exponente.',
          { dib: (v, K) => K.t(170, 34, '92 000 000', 'B') + K.t(170, 80, `9.2 · 10${SUP(ent(v.e))}`, 'B ta'),
            v: { e: 0 }, metas: { e: 7 }, alto: 160, manijas: [{ k: 'e', min: -9, max: 9, paso: 1, et: 'exponente' }], pista: 'Cuenta cuántas cifras quedan detrás del 9 cuando se escribe el número completo.' },
          'El punto salta 7 lugares: 9.2 · 10⁷.')],
      ],
      'Cuántas veces más': [['Paso a paso: tamaños muy pequeños',
        mira('Un plato pequeño mide unos **0.1 m** y un virus, unos $10^{-7}$ m. ¿Cuántas **veces** más ancho es el plato?',
          peldanos(-8, 0, -7, 'virus'), { k: 0, u: 0, t: 'cada marca es una potencia' }, 150, [
            ['0.1 es una décima de metro: en potencias se escribe 10 a la −1.', { t: 'plato: 10⁻¹ m' }, '$0.1 = 10^{-1}$'],
            ['El virus está en 10 a la −7, mucho más a la izquierda.', { u: 1, t: 'virus: 10⁻⁷ m' }],
            ['Cada salto de una marca a la siguiente multiplica por 10.', { k: 1, t: 'un salto: diez veces' }],
            ['Desde el −7 hasta el −1 hay que dar 6 saltos.', { k: 6, t: '6 saltos' }, '$-1 - (-7) = 6$'],
            ['Seis saltos son 10 a la 6: el plato es un millón de veces más ancho.', { t: '10⁶: un millón de veces' }, '$10^{-1} \\div 10^{-7} = 10^6$'],
          ], 'Pasa los dos tamaños a potencias de diez y cuenta los saltos desde el menor hasta el mayor.'),
        xpHaz('dibujo', 'Una uña mide **0.01 m** de ancho y un puente, **1 000 m** de largo. Salta desde la uña hasta el puente.',
          { dib: (v, K) => peldanos(-3, 5, -2, 'uña')({ k: v.k, u: 1, t: 'puente: 1 000 m' }, K), v: { k: 0 }, metas: { k: 5 }, alto: 200,
            manijas: [{ k: 'k', min: 0, max: 7, paso: 1, et: 'saltos de × 10' }], pista: 'Escribe 1 000 como potencia de diez y busca esa marca.' },
          '1 000 = 10³; de −2 a 3 hay 5 saltos: 100 000 veces.')],
      ],
      'Más difícil: operar en notación científica': [['Paso a paso: dividir y repartir',
        mira('Una fábrica tiene $8.4 \\cdot 10^7$ tornillos y los empaca en cajas de $2 \\cdot 10^4$. ¿Cuántas **cajas** salen?',
          tornillos, { f: 0, t: 'tornillos entre cajas', r: '' }, 232, [
            ['Repartir es dividir: cuántas veces cabe una caja en el total.', { f: 1 }],
            ['Primero los números solos: 8.4 entre 2 da 4.2.', { f: 2 }, '$8.4 \\div 2 = 4.2$'],
            ['Después las potencias: siete dieces arriba y cuatro abajo.', { r: '7 dieces y 4 dieces' }],
            ['Cuatro se cancelan con cuatro y quedan 3 dieces arriba.', { f: 3, r: '7 − 4 = 3' }, '$10^7 \\div 10^4 = 10^3$'],
            ['Se juntan las dos partes: 4.2 por mil son 4 200 cajas.', { f: 4, r: '' }, '$4.2 \\cdot 10^3 = 4\\,200$'],
          ], 'Al dividir: números entre números y, en las potencias de diez, se restan los exponentes.'),
        casillas('Calcula $(9 \\cdot 10^8) \\div (3 \\cdot 10^2)$ por partes.',
          [[T('los números'), '3'], [T('exponente de 10'), '6'], [T('resultado'), '3 000 000']], ['3', '6', '3 000 000', '10', '4', '30 000'],
          'Divide primero los dos números; luego resta los exponentes.', '9 ÷ 3 = 3 y 8 − 2 = 6: son 3 · 10⁶.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con las potencias de diez.',
          errores, cuatro([['10³ = 30', '10³ = 1 000'], ['10² · 10⁵ = 10¹⁰', '10² · 10⁵ = 10⁷'], ['0.06 = 6 · 10²', '0.06 = 6 · 10⁻²'], ['36 · 10⁴ es científica', '3.6 · 10⁵ sí lo es']]), 226, [
            ['Error 1: multiplicar 10 por el exponente. Se multiplican varios dieces.', { f1: 1 }],
            ['Error 2: multiplicar los exponentes. Al juntar dieces, se suman.', { f2: 1 }],
            ['Error 3: olvidar el menos. Un número menor que 1 lleva exponente negativo.', { f3: 1 }],
            ['Error 4: dejar 36 adelante. Debe ir un número entre 1 y 10.', { f4: 1 }],
            ['Al bajar 36 a 3.6 se divide entre 10, y el exponente sube uno.', { r: 'baja el número, sube el exponente' }, '$36 \\cdot 10^4 = 3.6 \\cdot 10^5$'],
          ], 'Cuenta dieces, revisa el signo del exponente y deja adelante un número entre 1 y 10.'),
        casillas('Escribe cada resultado.',
          [['$10^4 \\cdot 10^5$', '10⁹'], ['$10^9 \\div 10^3$', '10⁶'], ['$52 \\cdot 10^2$', '5.2 · 10³']], ['10⁹', '10⁶', '5.2 · 10³', '10²⁰', '10³', '5.2 · 10¹'],
          'Al multiplicar se suman, al dividir se restan. En la última, achica el número y compensa con el exponente.', '4 + 5 = 9, 9 − 3 = 6 y 52 · 10² = 5.2 · 10³.')],
      ],
    },
    practica: {
      'Paso a paso: la cadena que crece': ['crece-factor'],
      'Paso a paso: estimar redondeando': ['estima-diez'],
      'Paso a paso: por 0.1 y por 0.01': ['corre-coma'],
      'Paso a paso: contar los lugares': ['coma-cientifica'],
      'Paso a paso: tamaños muy pequeños': ['saltos-de-diez'],
      'Paso a paso: dividir y repartir': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Los ceros y los saltos del punto dan el exponente: se suman al multiplicar y se restan al dividir.',
  });

  // En una explicación detallada cada dibujo lleva una figura: a la cuenta de la explicación de siempre se le pone su recuadro.
  {
    const L = EXPLORA['icf-ma-potencias-2'], p = L.pasos.find(q => q.tipo === 'muestra' && L.caps[q.cap] === 'Más difícil: operar en notación científica');
    const cuenta = p.en.dib;
    p.en = { ...p.en, dib: (v, K) => K.r(30, 8, 280, 134, 'fn d', 10) + cuenta(v, K) };
  }

  // ================================================================================================= 3 · el plano cartesiano
  const U = 15, PX = x => 170 + x * U, PY = y => 105 - y * U;
  const red = K => {
    let h = '';
    for (let i = -6; i <= 6; i++) h += K.l(PX(i), PY(-6), PX(i), PY(6), i ? 'lr' : 'lm') + K.l(PX(-6), PY(i), PX(6), PY(i), i ? 'lr' : 'lm');
    for (const i of [-4, -2, 2, 4]) h += K.t(PX(i), PY(0) + 13, M(i), 's tm') + K.t(PX(0) - 5, PY(i) + 4, M(i), 's tm', 'end');
    return h + K.t(PX(6) + 5, PY(0) + 4, 'x', 's tm', 'start') + K.t(PX(0) + 9, PY(6) + 9, 'y', 's tm', 'start');
  };
  // Un punto con su rótulo corrido (dx, dy).
  const punto = (K, x, y, s = '', dx = 8, dy = -7, a = 'start', tono = 'fa') => K.c(PX(x), PY(y), 4.5, tono) + (s ? K.t(PX(x) + dx, PY(y) + dy, s, 's ta', a) : '');
  const poli = (K, ps, tono) => K.p(ps.map(([x, y]) => [PX(x), PY(y)]), tono);
  const mapa = (texto, pinta, metas, pista, idea) => xpHaz('dibujo', texto, { dib: (v, K) => red(K) + pinta(K), v: { x: 0, y: 0 }, metas, alto: 210, pista,
    lee: v => `$(${v.x}, ${v.y})$`,
    manijas: [{ k: ['x', 'y'], min: [-6, -6], max: [6, 6], paso: 1, r: 9, en: v => [PX(v.x), PY(v.y)], de: (a, b) => [(a - 170) / U, (105 - b) / U] }] }, idea);

  const conSigno = (v, K) => {
    const X = t => 142 + t * 20, Y = t => 90 - t * 17;
    let h = K.l(X(-6), 56, X(6), 56, 'lm');
    for (let t = -6; t <= 6; t++) h += K.l(X(t), t ? 52 : 46, X(t), t ? 60 : 66, 'lm') + (!t || (t > 0 ? v.d : v.i) > 0.5 ? K.t(X(t), 82, M(t), t ? 's tm' : 's') : '');
    h += K.f(v.m, K.c(X(-4), 56, 6, 'fA') + K.ar(X(0), 36, X(-4), 36, 'lg') + K.t(X(-2), 24, '4 pasos', 's tg'));
    let w = K.l(308, Y(4), 308, Y(-4), 'lm');
    for (let t = -4; t <= 4; t++) w += K.l(304, Y(t), 312, Y(t), 'lm') + (t % 2 ? '' : K.t(298, Y(t) + 4, M(t), 's tm', 'end'));
    return h + K.f(v.v, w) + K.f(v.p, caja(K, 82, 112, 120, 36, '(5, 1)', 'fa', 'b') + K.t(142, 172, 'un par de números', 's tm'));
  };
  const parque = (v, K) => red(K) + K.l(PX(0), PY(0), PX(v.x), PY(0), 'la gr') + K.l(PX(v.x), PY(0), PX(v.x), PY(v.y), 'la gr') + K.c(PX(0), PY(0), 3.5, 'fF') +
    punto(K, v.x, v.y, ent(v.y) === 4 ? '(−5, 4)' : '', 0, -10, 'middle', 'fA') + K.f(v.o, punto(K, 4, -5, '(4, −5)', 8, 10, 'start', 'fg'));
  const desliza = (v, K) => {
    const base = [[1, 3], [3, 3], [1, 5]], ahora = base.map(([x, y]) => [x + v.dx, y + v.dy]);
    return red(K) + poli(K, base, 'fn d') + poli(K, ahora, 'fa') + punto(K, ahora[0][0], ahora[0][1], 'A', -9, 15, 'middle', 'fA');
  };
  const espejo = (v, K) => red(K) + K.f(v.m, K.l(PX(-6), PY(0), PX(6), PY(0), 'lg gr')) + poli(K, [[5, -3], [2, -3], [5, -1]], 'fa') + punto(K, 5, -3, 'A (5, −3)', 8, 13) +
    K.f(v.d, K.l(PX(5), PY(-3), PX(5), PY(0), 'lf gr') + K.t(PX(5) + 9, PY(-1.5) + 4, '3', 's tf', 'start')) +
    K.f(v.r, poli(K, [[5, 3], [2, 3], [5, 1]], 'fg') + K.l(PX(5), PY(0), PX(5), PY(3), 'lf gr') + K.t(PX(5) + 9, PY(1.5) + 4, '3', 's tf', 'start') + punto(K, 5, 3, '(5, 3)', 8, -5, 'start', 'fg'));
  const esquinas = (v, K) => red(K) + K.pl([[4, -3], [4, 2], [-1, 2]].map(([x, y]) => [PX(x), PY(y)]), 'la gr') + punto(K, 4, -3, 'A', 10, 14) + punto(K, 4, 2, 'B', 10, -7) + punto(K, -1, 2, 'C', -10, -7, 'end') +
    K.f(v.b, K.ar(PX(4) + 7, PY(1.7), PX(4) + 7, PY(-2.7), 'lg') + K.t(PX(4) + 16, PY(-1.6), 'bajan 5', 's tg', 'start')) +
    K.f(v.c, K.ar(PX(-1), PY(2), PX(-1), PY(-3), 'lg gr')) + K.f(v.d, punto(K, -1, -3, 'D', -10, 15, 'end', 'fg')) + K.f(v.e, K.l(PX(4), PY(-3), PX(-1), PY(-3), 'lf gr'));
  const paradas = (v, K) => red(K) + punto(K, -2, -4, '(−2, −4)', -8, 4, 'end') + punto(K, -2, 2, '(−2, 2)', -8, -5, 'end') +
    (v.d > 0.1 ? K.l(PX(-2), PY(-4), PX(-2), PY(-4 + v.d), 'lg gr') + K.t(PX(-2) - 12, PY(-2.4), ent(v.d), 'b tg', 'end') : '');
  const terreno = (v, K) => red(K) + poli(K, [[-4, -1], [2, -1], [2, 4], [-4, 4]], 'fa') +
    K.f(v.l, K.l(PX(-4), PY(4), PX(2), PY(4), 'lg gr') + K.t(PX(-3), PY(4) - 7, 'largo: 6', 's tg')) +
    K.f(v.a, K.l(PX(-4), PY(-1), PX(-4), PY(4), 'lf gr') + K.t(PX(-4) - 7, PY(1.5) - 6, 'ancho: 5', 's tf', 'end')) +
    K.f(v.s, K.t(PX(-2), PY(2) + 5, '30', 'B'));

  xpDetalla('icf-ma-potencias-3', {
    antes: [
      ['Desde cero: la recta con signo',
        mira('Empecemos desde cero. En una **recta** cada número tiene su sitio. El **signo** dice hacia qué lado del cero está.',
          conSigno, { d: 0, i: 0, m: 0, v: 0, p: 0 }, 186, [
            ['El cero es el punto de partida: desde ahí se cuentan los pasos.', {}],
            ['A la derecha van los positivos: 1, 2, 3 y así sucesivamente.', { d: 1 }],
            ['A la izquierda van los negativos: llevan un signo menos delante.', { i: 1 }],
            ['El −4 está a cuatro pasos del cero, hacia la izquierda.', { m: 1 }],
            ['En una recta parada, los positivos suben y los negativos bajan.', { v: 1 }],
            ['Un par son dos números entre paréntesis, separados por una coma.', { p: 1 }],
          ], 'El número dice cuántos pasos y el signo hacia dónde: derecha o arriba si es positivo.'),
        xpHaz('dibujo', 'Un submarino se mueve **5 pasos a la izquierda** del cero. Arrastra el punto a su número.',
          { dib: (v, K) => { const X = t => 170 + t * 24; let h = K.l(X(-6), 56, X(6), 56, 'lm'); for (let t = -6; t <= 6; t++) h += K.l(X(t), t ? 50 : 42, X(t), t ? 62 : 70, 'lm') + K.t(X(t), 90, M(t), t ? 's tm' : 's'); return h; },
            v: { x: 0 }, metas: { x: -5 }, alto: 110, manijas: [{ k: 'x', min: -6, max: 6, paso: 1, r: 9, en: v => [170 + v.x * 24, 56], de: x => (x - 170) / 24 }], pista: 'Sal del cero y cuenta los pasos hacia el lado de los negativos.' },
          'Cinco pasos a la izquierda del cero es −5.')],
    ],
    luego: {
      'Desde cero: dos números para un lugar': [['Paso a paso: ubicar con signos',
        mira('Un parque está en **(−5, 4)** en el mapa de un barrio. Cada cuadro es una cuadra. Lleguemos desde el **origen**.',
          parque, { x: 0, y: 0, o: 0 }, 210, [
            ['El origen es el cruce de los dos ejes: el punto (0, 0).', {}, '$(0, 0)$'],
            ['El primer número es la x, −5: cinco cuadras a la izquierda.', { x: -5 }],
            ['El segundo es la y, 4: cuatro cuadras hacia arriba.', { y: 4 }, '$(-5, 4)$'],
            ['El parque quedó arriba y a la izquierda, porque x es negativa e y positiva.', {}],
            ['Cambiando el orden, (4, −5), se llega a un lugar muy distinto.', { o: 1 }, '$(4, -5) \\neq (-5, 4)$'],
          ], 'Sal del origen: primero de lado según la x y después arriba o abajo según la y.'),
        mapa('La piscina del barrio está en $(2, -5)$. Arrastra el punto hasta ella.', () => '', { x: 2, y: -5 },
          'El primer número se camina de lado; el segundo, de alto. Su signo dice hacia dónde.', '2 a la derecha y 5 hacia abajo.')]],
      'Moverse en el plano': [['Paso a paso: deslizar una figura',
        mira('**Trasladar** es deslizar una figura sin girarla. Este triángulo se mueve **4 a la izquierda** y **5 hacia abajo**.',
          desliza, { dx: 0, dy: 0 }, 210, [
            ['Una de sus puntas se llama A y está en (1, 3).', {}, '$A = (1, 3)$'],
            ['Todas las puntas harán el mismo camino. Seguimos solo la punta A.', {}],
            ['Primero de lado: a la x de A se le restan 4 y queda −3.', { dx: -4 }, '$1 - 4 = -3$'],
            ['Después de alto: a la y se le restan 5 y queda −2.', { dy: -5 }, '$3 - 5 = -2$'],
            ['A quedó en (−3, −2). La figura tiene la misma forma y tamaño.', {}, '$(-3, -2)$'],
            ['Ojo: los pasos se cuentan desde donde estaba A, no desde el origen.', {}],
          ], 'En una traslación los pasos se suman o se restan a la x y a la y del punto de partida.'),
        mapa('El triángulo se mueve **6 a la derecha** y **3 hacia arriba**. Arrastra el punto suelto adonde queda **A**.',
          K => poli(K, [[-4, -1], [-2, -1], [-4, 1]], 'fa') + punto(K, -4, -1, 'A', -9, 15, 'middle', 'fA'), { x: 2, y: 2 },
          'Empieza a contar en A, no en el cruce de los ejes. Primero de lado y luego de alto.', '−4 + 6 = 2 y −1 + 3 = 2.')]],
      'Signos y reflejos': [['Paso a paso: el espejo acostado',
        mira('**Reflejar** es copiar una figura al otro lado de una línea, como en un espejo. Aquí el espejo es el **eje x**.',
          espejo, { m: 0, d: 0, r: 0 }, 210, [
            ['El triángulo está debajo del eje x. Su punta A está en (5, −3).', {}],
            ['El espejo será la línea acostada, que es el eje x.', { m: 1 }],
            ['A está 3 cuadros por debajo del espejo.', { d: 1 }],
            ['Su reflejo queda 3 cuadros por encima, justo al frente: en (5, 3).', { r: 1 }, '$(5, -3) \\to (5, 3)$'],
            ['La x no cambió, sigue en 5. La y pasó de −3 a 3.', {}],
            ['Con el eje y de espejo pasa al revés: cambia la x y se queda la y.', {}],
          ], 'En el eje x se conserva la x y cambia el signo de la y; en el eje y, al contrario.'),
        mapa('Arrastra el punto suelto al **reflejo** de **A** en el **eje x**, la línea resaltada.',
          K => K.l(PX(-6), PY(0), PX(6), PY(0), 'lg gr') + punto(K, -5, -2, 'A', -9, 15, 'middle', 'fA'), { x: -5, y: 2 },
          'El reflejo queda al otro lado de la línea resaltada, a la misma distancia y justo al frente.', 'La x sigue en −5 y la y pasa de −2 a 2.')]],
      'Las esquinas de un rectángulo': [['Paso a paso: la cuarta esquina',
        mira('**A, B y C** son tres esquinas seguidas de un rectángulo. Busquemos la cuarta, **D**, copiando un lado.',
          esquinas, { b: 0, c: 0, d: 0, e: 0 }, 210, [
            ['A está en (4, −3), B en (4, 2) y C en (−1, 2).', {}],
            ['De B hasta A se bajan 5 cuadros, sin moverse de lado.', { b: 1 }, '$2 - 5 = -3$'],
            ['El lado de enfrente es igual: desde C también se bajan 5.', { c: 1 }],
            ['Bajando 5 desde (−1, 2) se llega a D, en (−1, −3).', { d: 1 }, '$D = (-1, -3)$'],
            ['Fíjate: D tiene la x de C y la y de A.', {}],
            ['Comprueba: de A a D se caminan 5 de lado, igual que de B a C.', { e: 1 }],
          ], 'Los lados opuestos de un rectángulo son iguales: repite desde C el camino de B a A.'),
        mapa('A, B y C son tres esquinas seguidas. Arrastra el punto a la **cuarta esquina**.',
          K => K.pl([[5, 4], [-2, 4], [-2, 1]].map(([x, y]) => [PX(x), PY(y)]), 'la gr') + punto(K, 5, 4, 'A', 8, -7) + punto(K, -2, 4, 'B', -9, -7, 'end') + punto(K, -2, 1, 'C', -9, 14, 'end'),
          { x: 5, y: 1 }, 'Mira cuánto se camina de B a A y haz ese mismo camino desde C.', 'De B a A se avanza 7 a la derecha; desde C se llega a (5, 1).')]],
      'Distancia en una misma línea': [['Paso a paso: cruzar el cero',
        mira('Dos paradas están en **(−2, −4)** y **(−2, 2)**. ¿Cuántas cuadras hay de una a otra?',
          paradas, { d: 0 }, 210, [
            ['Las dos tienen la misma x, −2: están en una misma línea parada.', {}],
            ['Solo cambia la y: una en −4, abajo, y la otra en 2, arriba.', {}],
            ['Desde −4 hasta el cero hay 4 cuadras.', { d: 4 }, '$4$'],
            ['Del cero hasta el 2 hay 2 cuadras más: en total son 6.', { d: 6 }, '$4 + 2 = 6$'],
            ['La cuenta corta es el mayor menos el menor: 2 − (−4).', {}, '$2 - (-4) = 6$'],
            ['Restar un negativo es sumar. Y una distancia nunca es negativa.', {}],
          ], 'Resta el número menor al mayor; si uno es negativo y el otro positivo, los dos tramos se suman.'),
        xpHaz('dibujo', 'Mide la distancia de $(-6, -3)$ a $(5, -3)$: alarga la cinta.',
          { dib: (v, K) => red(K) + (v.d > 0.1 ? K.l(PX(-6), PY(-3), PX(-6 + v.d), PY(-3), 'lg gr') : '') + punto(K, -6, -3, '(−6, −3)', 0, 19, 'middle'),
            v: { d: 0 }, metas: { d: 11 }, alto: 250, manijas: [{ k: 'd', min: 0, max: 12, paso: 1, et: 'largo de la cinta' }], pista: 'Cuenta desde un punto hasta el cero y suma lo que falta hasta el otro.' },
          '6 hasta el cero y 5 más: 5 − (−6) = 11.')]],
      'Más difícil: por las calles y a mitad de camino': [['Paso a paso: el área de un terreno',
        mira('Un terreno tiene esquinas en **(−4, −1)**, **(2, −1)**, **(2, 4)** y **(−4, 4)**, en metros. ¿Cuál es su área?',
          terreno, { l: 0, a: 0, s: 0 }, 210, [
            ['El área es cuántos cuadritos cubre: en un rectángulo, largo por ancho.', {}],
            ['El largo va de x = −4 a x = 2: son 4 más 2, o sea 6.', { l: 1 }, '$2 - (-4) = 6$'],
            ['El ancho va de y = −1 a y = 4: son 1 más 4, o sea 5.', { a: 1 }, '$4 - (-1) = 5$'],
            ['Se multiplican las dos medidas: 6 por 5 son 30 cuadritos.', { s: 1 }, '$6 \\cdot 5 = 30$'],
            ['Cada cuadrito mide 1 m de lado, así que son 30 metros cuadrados.', {}, '$30 \\text{ m}^2$'],
            ['Quien resta sin signos, 4 − 2, saca 2 y mide un lado equivocado.', {}],
          ], 'Halla cada lado restando las x o las y con su signo y después multiplica largo por ancho.'),
        casillas('Otro terreno: $(-1, -3)$, $(6, -3)$, $(6, 5)$ y $(-1, 5)$, en metros. Completa.',
          [[T('largo'), '7'], [T('ancho'), '8'], [T('área en m²'), '56']], ['7', '8', '56', '5', '2', '15'],
          'Para el largo mira las x; para el ancho, las y. Si un lado cruza el cero, suma los dos tramos.', '6 − (−1) = 7, 5 − (−3) = 8 y 7 · 8 = 56.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes en el plano.',
          errores, cuatro([['(5, 1): 5 hacia arriba', '(5, 1): 5 de lado'], ['de −3 a 2 hay 1', 'de −3 a 2 hay 5'], ['mover desde (0, 0)', 'mover desde el punto'], ['espejo x: cambia x', 'espejo x: cambia y']]), 226, [
            ['Error 1: leer el primer número como altura. El primero va de lado.', { f1: 1 }],
            ['Error 2: restar sin signos. Entre −3 y 2 se suman los dos tramos.', { f2: 1 }],
            ['Error 3: contar una traslación desde el origen. Se cuenta desde el punto.', { f3: 1 }],
            ['Error 4: en el espejo del eje x, la x se queda y cambia la y.', { f4: 1 }],
            ['Antes de responder, haz la caminata con el dedo: de lado y luego de alto.', { r: 'primero x, después y' }],
          ], 'Primero x y después y; los pasos se cuentan desde el punto y con su signo.'),
        casillas('Completa.',
          [[T('distancia de x = −5 a x = 1'), '6'], [T('reflejo de (6, 1) en el eje x'), '(6, −1)'], [T('(1, 1) sube 3'), '(1, 4)']], ['6', '(6, −1)', '(1, 4)', '4', '(−6, 1)', '(4, 1)'],
          'Suma los dos tramos si cruzas el cero; el eje x cambia la y; subir cambia la y.', '1 − (−5) = 6; el reflejo es (6, −1) y al subir queda (1, 4).')],
      ],
    },
    practica: {
      'Paso a paso: ubicar con signos': ['ubica-punto'],
      'Paso a paso: deslizar una figura': ['traslada-punto'],
      'Paso a paso: el espejo acostado': ['refleja-punto'],
      'Paso a paso: la cuarta esquina': ['cuarto-vertice'],
      'Paso a paso: cruzar el cero': ['mide-tramo'],
      'Paso a paso: el área de un terreno': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Cada punto es un par: x de lado, y de alto. Con eso se mueven, reflejan, miden y encierran figuras.',
  });
}
;
//#archivo js/explora-det-icf-ma-proporcion.js
// Lecciones muy detalladas del mundo «icf-ma-proporcion» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para
// quien casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const dec = x => String(Math.round(x * 10) / 10);
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  // El rótulo de una casilla en TeX: el tanto por ciento, el «por» y el «entre» salen del texto.
  const tx = t => `$\\text{${t.replace(/%/g, '\\%').replace(/·/g, '}\\cdot\\text{').replace(/÷/g, '}\\div\\text{')}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([t, r]) => ({ tex: tx(t), r })), fichas, pista }, idea);
  const toca = (texto, opciones, bien, pista, idea) =>
    xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, opciones.length), meta: [bien], paras: opciones.map(o => [o]), pista }, idea);
  // Un casillero redondeado con su texto en el centro.
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Renglones de una solución: [rótulo, cuenta, color]; aparecen de a uno (f = cuántos se ven).
  const tablero = filas => (v, K) => {
    let h = K.t(170, 20, v.t, 'ta') + K.r(10, 32, 320, filas.length * 40 + 4, 'fn d', 10);
    filas.forEach(([rot, cuenta, tono], i) => {
      const y = 38 + i * 40;
      h += K.f(clip(v.f - i), caja(K, 16, y, 96, 32, rot, 'fc', 's') + caja(K, 118, y, 206, 32, cuenta, tono || 'fa'));
    });
    return h + K.t(170, filas.length * 40 + 60, v.r, 'tg');
  };
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 6, y, 160, 32, v[`m${i}`], 'ff', 's') + K.l(26, y + 28, 146, y + 28, 'lf') + caja(K, 174, y, 160, 32, v[`b${i}`], 'fo', 's'));
    }
    return h;
  };
  // Dos filas de cantidades en columnas; las de arriba aparecen según f y las de abajo según g.
  const tabla = (nx, ny, xs, ys) => (v, K) => {
    const w = 244 / xs.length;
    let h = K.t(170, 22, v.t, 'ta') + K.t(44, 63, nx, 's ta') + K.t(44, 107, ny, 's tg');
    xs.forEach((a, i) => {
      const x = 88 + i * w;
      h += K.r(x + 2, 40, w - 4, 36, 'fc', 6) + K.r(x + 2, 84, w - 4, 36, 'fc', 6);
      h += K.f(clip(v.f - i), caja(K, x + 2, 40, w - 4, 36, a, 'fa')) + (v.f - i < 0.5 ? K.t(x + w / 2, 63, '?', 'tm') : '');
      h += K.f(clip(v.g - i), caja(K, x + 2, 84, w - 4, 36, ys[i], 'fg')) + (v.g - i < 0.5 ? K.t(x + w / 2, 107, '?', 'tm') : '');
    });
    return h + K.t(170, 148, v.r, '') + K.t(170, 174, v.s, 'tg');
  };

  // ============================================================================================ 1 · razones y escalas
  const platos = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    [60, 170, 280].forEach((x, i) => { h += K.c(x, 130, 42, 'fn') + K.t(x, 187, `plato ${i + 1}`, 's tm'); });
    for (let i = 0; i < 12; i++) {
      const m = clip(v.m * 12 - i), k = i % 3, j = Math.floor(i / 3);
      const x = K.lerp(44 + i * 23, [60, 170, 280][k] - 13 + (j % 2) * 26, m), y = K.lerp(56, 117 + Math.floor(j / 2) * 26, m);
      h += K.c(x, y, 9, 'fg');
    }
    for (let i = 0; i < 4; i++) h += K.f(v.q, K.r(33 + i * 69, 43, 68, 26, 'fn', 8));
    return h + K.t(170, 212, v.r, 'b tg');
  };
  const grupitos = (v, K) => {
    const g = ent(v.g);
    let h = K.t(20, 24, '12 fichas azules', 's ta', 'start') + K.t(20, 86, '18 fichas doradas', 's tg', 'start');
    [[12, 44, 'fA'], [18, 106, 'fG']].forEach(([n, y, tono]) => {
      for (let i = 0; i < n; i++) h += K.c(30 + i * 16, y, 6, tono);
      for (let k = 0; k < g; k++) h += K.r(22 + k * (n / g) * 16 + 1, y - 12, (n / g) * 16 - 2, 24, 'fn', 8);
    });
    return h + K.t(170, 150, v.r, 'b') + K.t(170, 178, v.s, 'tg');
  };
  const punto = (v, K) => {
    let h = K.t(170, 24, v.t, 'ta');
    const d = String(v.d);
    for (let i = 0; i < 6; i++) h += caja(K, 52 + i * 40, 48, 36, 44, d[i], 'fc', 'b');
    h += K.c(50 + v.p * 40, 100, 6, 'fF') + K.t(50 + v.p * 40, 122, 'punto', 's tf');
    return h + K.t(170, 152, v.r, 'b tg') + K.t(170, 178, v.s, 's tm');
  };
  const jarras = lista => (v, K) => {
    let h = '';
    lista.forEach(([a, b, corto, igual], i) => {
      const x = 10 + i * 66, alto = 90 * a / (a + b);
      let j = K.r(x, 42, 56, 90, 'fa', 6) + K.r(x, 132 - alto, 56, alto, 'fg', 4) + K.t(x + 28, 150, `${a} : ${b}`, 's');
      if (i === 0) j += K.t(x + 28, 28, 'modelo', 's ta');
      j += K.f(clip(v.s - i), K.t(x + 28, 168, `= ${corto}`, 's tg') + (i ? K.t(x + 28, 30, igual ? '✓' : '✗', igual ? 'b to' : 'b tf') : ''));
      h += K.f(clip(v.f - i), j);
    });
    return h + K.t(170, 196, v.r, 's');
  };
  // Barra de partes iguales repartida según la razón r: p = ya partida, k = ver lo que vale cada parte, g1…g3 = total de cada
  // dueño (q = mostrar «¿?» mientras no se sabe), c = cortes marcados.
  const reparto = (r, nombres, vale) => (v, K) => {
    const n = r.reduce((a, b) => a + b, 0), w = 300 / n;
    let h = K.t(170, 16, v.t, 'ta'), acum = 0;
    if (v.p < 0.5) h += K.r(20, 48, 300, 40, 'fc', 5) + K.t(170, 73, v.todo, 'b');
    r.forEach((q, i) => {
      const x = 20 + acum * w, tono = ['fa', 'fg', 'ff'][i], cls = ['ta', 'tg', 'tf'][i], medio = x + q * w / 2;
      if (v.p > 0.5) {
        for (let j = 0; j < q; j++) h += K.r(x + j * w + 1, 48, w - 2, 40, tono, 3) + K.f(v.k, K.t(x + (j + 0.5) * w, 73, String(vale), 's'));
        h += K.l(x + 3, 98, x + q * w - 3, 98, ['la', 'lg', 'lf'][i]) + K.t(medio, 116, nombres[i], `s ${cls}`);
        const f = v[`g${i + 1}`] || 0;
        h += K.f(f, K.t(medio, 140, String(q * vale), `b ${cls}`)) + (f < 0.5 && v.q > 0.5 ? K.t(medio, 140, '¿?', 'tm') : '');
      }
      acum += q;
      if (i < r.length - 1) h += K.f(clip((v.c || 0) - i), K.l(20 + acum * w, 40, 20 + acum * w, 96, 'lf gr') + K.t(20 + acum * w, 36, `corte ${acum * vale}`, 's tf'));
    });
    return h + K.t(170, 170, v.r, 'tg');
  };
  const mapa = (v, K) => {
    let h = K.t(170, 18, v.t, 'ta') + K.r(20, 28, 300, 52, 'fc', 8) + K.l(60, 52, 280, 52, 'lg gr') + K.c(60, 52, 7, 'fA') + K.c(280, 52, 7, 'fG') + K.t(170, 71, '8 cm en el mapa', 's');
    [[v.a, 'fa'], [v.b, 'fg'], [v.c, 'fo']].forEach(([s, tono], i) => { h += K.f(clip(v.f - i), caja(K, 30, 90 + i * 38, 280, 31, s, tono)); });
    return h + K.t(170, 226, v.r, 's tm');
  };

  xpDetalla('icf-ma-proporcion-1', {
    antes: [
      ['Desde cero: repartir y dividir',
        mira('Empecemos desde cero. **Dividir** es repartir en partes iguales. Su signo es ÷ y se lee «entre» o «dividido».',
          platos, { m: 0, q: 0, t: '12 empanadas', r: '' }, 222, [
            ['Hay 12 empanadas y tres platos. Queremos que a cada plato le toque lo mismo.', {}],
            ['Se van poniendo de a una, un plato tras otro, hasta que no quede ninguna.', { m: 1, t: 'repartir en 3 platos' }],
            ['Cada plato recibe 4. Eso se escribe 12 ÷ 3 = 4.', { r: '12 ÷ 3 = 4' }, '$12 \\div 3 = 4$'],
            ['Se comprueba con «por», el signo ·: 3 platos de 4 son 12.', { r: '3 · 4 = 12' }, '$3 \\cdot 4 = 12$'],
            ['Dividir también pregunta cuántas veces cabe. En 12 caben cuatro grupos de 3.', { m: 0, q: 1, t: '¿cuántas veces cabe 3?', r: '4 veces' }],
          ], 'Dividir es repartir en partes iguales o contar cuántas veces cabe un número en otro.'),
        casillas('Hay 30 colores para repartir por igual entre 5 niños. Completa las dos cuentas.',
          [['colores para cada niño', '6'], ['los 5 niños juntan', '30']], ['6', '30', '25', '35', '5'],
          'Busca el número que, repetido 5 veces, llega a 30.', '30 ÷ 5 = 6, y se comprueba con 5 · 6 = 30.')],
      ['Grupos iguales con dos colores',
        mira('Con **dos** cantidades se pueden armar grupos iguales. El signo **:** las escribe juntas y se lee «a».',
          grupitos, { g: 0, r: '12 : 18', s: 'se lee «12 a 18»' }, 192, [
            ['Tienes 12 fichas azules y 18 doradas. Se escribe 12 : 18, en ese orden.', {}, '$12 : 18$'],
            ['Armemos 2 grupos iguales: cada uno lleva 6 azules y 9 doradas.', { g: 2, r: '6 : 9', s: 'dos grupos iguales' }, '$12 \\div 2 = 6$'],
            ['Con 6 grupos, en cada uno quedan 2 azules y 3 doradas.', { g: 6, r: '2 : 3', s: 'seis grupos iguales' }, '$18 \\div 6 = 3$'],
            ['Quiere decir lo mismo: por cada 2 azules hay 3 doradas.', { s: 'por cada 2 azules, 3 doradas' }, '$12 : 18 = 2 : 3$'],
            ['Eso es simplificar: dividir los dos números entre el mismo número.', { s: 'simplificar: dividir los dos' }],
            ['Como 2 y 3 ya no se dividen entre un mismo número, ahí se para.', { s: '2 : 3 es la forma más corta' }],
          ], 'Simplificar es dividir los dos números entre el mismo, hasta que no se pueda más.'),
        casillas('Simplifica cada pareja hasta la forma más corta.',
          [['20 : 35', '4 : 7'], ['21 : 14', '3 : 2'], ['16 : 4', '4 : 1']], ['4 : 7', '3 : 2', '4 : 1', '1 : 4', '7 : 4'],
          'Divide los dos entre el número más grande que sirva a ambos. No cambies el orden.', '20 : 35 entre 5, 21 : 14 entre 7 y 16 : 4 entre 4.')],
    ],
    previo: {
      'Desde cero: unidades de medida': [['Por 10, por 100 y por 1 000',
        mira('Antes de cambiar medidas: multiplicar por **10, 100 o 1 000** mueve el punto, que separa los enteros de los pedazos.',
          punto, { d: '004200', p: 3, t: 'el número 4.2', r: '4.2', s: 'los ceros de las puntas no cambian nada' }, 190, [
            ['En 4.2 hay 4 enteros y 2 décimas. Los ceros de las puntas sobran.', {}, '$4.2$'],
            ['Por 10, el punto pasa un lugar a la derecha: 42.', { p: 4, t: '4.2 · 10', r: '42', s: '' }, '$4.2 \\cdot 10 = 42$'],
            ['Por 100 son dos lugares, tantos como ceros: 420.', { p: 5, t: '4.2 · 100', r: '420' }, '$4.2 \\cdot 100 = 420$'],
            ['Dividir hace lo contrario. Miremos 6 700, con el punto al final.', { d: '006700', p: 6, t: 'el número 6 700', r: '6 700' }],
            ['Entre 100 el punto pasa dos lugares a la izquierda: 67.', { p: 4, t: '6 700 ÷ 100', r: '67' }, '$6\\,700 \\div 100 = 67$'],
            ['Entre 1 000 son tres lugares: queda 6.7.', { p: 3, t: '6 700 ÷ 1 000', r: '6.7' }, '$6\\,700 \\div 1\\,000 = 6.7$'],
          ], 'Multiplicar mueve el punto a la derecha y dividir, a la izquierda: tantos lugares como ceros.'),
        casillas('Mueve el punto y escribe cada resultado.',
          [['7.4 · 100', '740'], ['930 ÷ 100', '9.3'], ['5 100 ÷ 1 000', '5.1']], ['740', '74', '9.3', '93', '5.1', '51'],
          'Cuenta los ceros y decide hacia qué lado va el punto.', '7.4 · 100 = 740, 930 ÷ 100 = 9.3 y 5 100 ÷ 1 000 = 5.1.')]],
    },
    luego: {
      'Comparar dividiendo': [['Paso a paso: ¿saben igual?',
        mira('Una pintura lleva **6** de amarillo por **8** de azul. ¿Qué tarros dan el **mismo color**? Se simplifica y se compara.',
          jarras([[6, 8, '3 : 4', true], [9, 12, '3 : 4', true], [15, 20, '3 : 4', true], [7, 9, '7 : 9', false], [8, 6, '4 : 3', false]]),
          { f: 1, s: 0, r: 'primero amarillo, después azul' }, 208, [
            ['El modelo es 6 : 8. Dividiendo los dos entre 2 queda 3 : 4.', { s: 1 }, '$6 : 8 = 3 : 4$'],
            ['En 9 : 12 se divide entre 3 y sale 3 : 4. Mismo color.', { f: 2, s: 2 }, '$9 : 12 = 3 : 4$'],
            ['En 15 : 20 se divide entre 5. También es 3 : 4.', { f: 3, s: 3 }, '$15 : 20 = 3 : 4$'],
            ['7 : 9 es el modelo con 1 más en cada uno. El signo ≠ se lee «no es igual».', { f: 4, s: 4, r: 'sumar lo mismo cambia el color' }, '$7 : 9 \\ne 3 : 4$'],
            ['8 : 6 usa los mismos números al revés: da 4 : 3, otro color.', { f: 5, s: 5, r: 'el orden importa' }, '$8 : 6 = 4 : 3$'],
            ['Revisa todos los tarros: solo sirven los que dan 3 : 4.', { r: 'iguales: los que dan 3 : 4' }],
          ], 'Dos mezclas quedan iguales si al simplificarlas dan la misma razón y en el mismo orden.'),
        toca('Una mezcla va en razón **10 : 4**. Toca la que queda **igual**.', ['15 : 6', '12 : 6', '4 : 10', '13 : 7'], 0,
          'Simplifica el modelo y después cada opción. Cuida el orden.', '10 : 4 es 5 : 2, y 15 : 6 entre 3 también es 5 : 2.')]],
      'Partes iguales': [['Paso a paso: una mezcla completa',
        mira('Ahora piden una cantidad **total**. Una masa lleva **7** tazas de harina por cada **2** de azúcar y se necesitan **45** tazas.',
          reparto([7, 2], ['harina', 'azúcar'], 5), { p: 0, k: 0, g1: 0, g2: 0, q: 1, c: 0, t: '45 tazas en razón 7 : 2', todo: '45 tazas', r: '' }, 182, [
            ['El total es todo junto: harina más azúcar suman 45 tazas.', { r: 'total: 45' }],
            ['Un grupo tiene 7 y 2: son 9 partes iguales.', { p: 1, r: '7 + 2 = 9 partes' }, '$7 + 2 = 9$'],
            ['Las 45 tazas se reparten entre las 9 partes: cada una vale 5.', { k: 1, r: '45 ÷ 9 = 5' }, '$45 \\div 9 = 5$'],
            ['La harina tiene 7 partes: 7 · 5 son 35 tazas.', { g1: 1, r: '7 · 5 = 35' }, '$7 \\cdot 5 = 35$'],
            ['El azúcar tiene 2 partes: 2 · 5 son 10 tazas.', { g2: 1, r: '2 · 5 = 10' }, '$2 \\cdot 5 = 10$'],
            ['Comprueba: 35 y 10 suman 45. Si no diera el total, algo falló.', { r: '35 + 10 = 45' }, '$35 + 10 = 45$'],
          ], 'Suma los números de la razón, divide el total entre esa suma y multiplica por cada número.'),
        casillas('Una limonada lleva **6** vasos de agua por cada **5** de jugo y hacen falta **55** vasos.',
          [['partes iguales', '11'], ['vasos en una parte', '5'], ['vasos de agua', '30'], ['vasos de jugo', '25']], ['11', '5', '30', '25', '6', '9'],
          'Primero junta las partes. Después reparte los 55 vasos.', '6 + 5 = 11 partes de 5: 30 de agua y 25 de jugo.')],
      ['Paso a paso: tres partes y dos cortes',
        mira('Con **tres** partes es igual. Se reparten **90** minutos de radio en razón **2 : 3 : 4** y se marcan **dos cortes**.',
          reparto([2, 3, 4], ['música', 'noticias', 'charla'], 10), { p: 0, k: 0, g1: 0, g2: 0, g3: 0, q: 0, c: 0, t: '90 minutos en razón 2 : 3 : 4', todo: '90 minutos', r: '' }, 182, [
            ['La barra es todo el tiempo. Con 2 : 3 : 4 hay 9 partes.', { p: 1, r: '2 + 3 + 4 = 9' }, '$2 + 3 + 4 = 9$'],
            ['Cada parte vale 90 entre 9: son 10 minutos.', { k: 1, r: '90 ÷ 9 = 10' }, '$90 \\div 9 = 10$'],
            ['Los tres tramos miden 20, 30 y 40 minutos, en ese orden.', { g1: 1, g2: 1, g3: 1, r: 'tramos: 20, 30 y 40' }],
            ['Un corte es el punto donde acaba un tramo. El primero va en 20.', { c: 1, r: 'primer corte: 20' }],
            ['El segundo se cuenta desde el comienzo: 20 más 30 da 50.', { c: 2, r: '20 + 30 = 50' }, '$20 + 30 = 50$'],
            ['No va en 30. Y del 50 al 90 quedan los 40 del último.', { r: '90 − 50 = 40' }, '$90 - 50 = 40$'],
          ], 'Los cortes se miden desde el comienzo: el segundo es la suma de los dos primeros tramos.'),
        casillas('Se reparten **70** kilómetros de una carrera en razón **3 : 1 : 3**.',
          [['una parte', '10'], ['primer corte', '30'], ['segundo corte', '40']], ['10', '30', '40', '70', '7'],
          'Cuenta las partes. El segundo corte incluye lo que va antes de él.', '70 ÷ 7 = 10: tramos 30, 10 y 30; cortes en 30 y 40.')],
      ['Paso a paso: partir de una parte',
        mira('A veces no dan el total sino **lo de una persona**. Tres hermanas ahorran en razón **5 : 2 : 3** y Bea puso **14** mil.',
          reparto([5, 2, 3], ['Ana', 'Bea', 'Cami'], 7), { p: 1, k: 0, g1: 0, g2: 0, g3: 0, q: 1, c: 0, t: 'Ana, Bea y Cami: 5 : 2 : 3', todo: '', r: '' }, 182, [
            ['El orden manda: a Ana le tocan 5 partes, a Bea 2 y a Cami 3.', {}],
            ['Los 14 mil de Bea son solo sus 2 partes.', { g2: 1, r: 'Bea: 2 partes = 14' }],
            ['Por eso se divide entre 2, no entre 10. Cada parte vale 7.', { k: 1, r: '14 ÷ 2 = 7' }, '$14 \\div 2 = 7$'],
            ['Con el valor de una parte salen las demás. Ana: 5 · 7 = 35.', { g1: 1, r: '5 · 7 = 35' }, '$5 \\cdot 7 = 35$'],
            ['Cami: 3 · 7 = 21 mil pesos.', { g3: 1, r: '3 · 7 = 21' }, '$3 \\cdot 7 = 21$'],
            ['El total es la suma de las tres: 70 mil.', { r: '35 + 14 + 21 = 70' }, '$35 + 14 + 21 = 70$'],
          ], 'Si dan lo de uno, divídelo entre SU número de la razón; así sale cuánto vale una parte.'),
        casillas('Dani, Eli y Fer aportan en razón **2 : 3 : 4**. **Fer** puso **20** mil.',
          [['una parte', '5'], ['puso Dani', '10'], ['puso Eli', '15'], ['total', '45']], ['5', '10', '15', '45', '20', '9'],
          'Fer es la tercera persona: mira cuántas partes le tocan.', '20 ÷ 4 = 5: Dani 10, Eli 15 y en total 45 mil.')]],
      'La escala': [['Paso a paso: del mapa a los kilómetros',
        mira('Un mapa está a escala **1 : 25 000** y dos pueblos quedan a **8 cm**. Vamos de centímetros a kilómetros en tres pasos.',
          mapa, { f: 0, t: 'escala 1 : 25 000', a: '8 · 25 000 = 200 000 cm', b: '200 000 ÷ 100 = 2 000 m', c: '2 000 ÷ 1 000 = 2 km', r: '' }, 236, [
            ['1 : 25 000 dice que 1 cm del mapa son 25 000 cm de verdad.', { r: '1 cm → 25 000 cm' }],
            ['Son 8 cm, así que se repite 8 veces: 200 000 cm.', { f: 1, r: 'paso 1: multiplicar' }, '$8 \\cdot 25\\,000 = 200\\,000$'],
            ['Cada 100 cm hacen 1 metro. Se divide entre 100.', { f: 2, r: 'paso 2: a metros' }, '$200\\,000 \\div 100 = 2\\,000$'],
            ['Cada 1 000 metros hacen 1 kilómetro. Se divide entre 1 000.', { f: 3, r: 'paso 3: a kilómetros' }, '$2\\,000 \\div 1\\,000 = 2$'],
            ['La distancia real es 2 km. La flecha → quiere decir «equivale a».', { r: '8 cm → 2 km' }],
          ], 'Multiplica los centímetros por la escala, divide entre 100 para metros y entre 1 000 para kilómetros.'),
        casillas('Escala **1 : 40 000**. En el mapa hay **9 cm** entre dos fincas.',
          [['centímetros reales', '360 000'], ['metros', '3 600'], ['kilómetros', '3.6']], ['360 000', '36 000', '3 600', '360', '3.6', '36'],
          'Primero multiplica. Después divide dos veces, una por cada cambio de unidad.', '9 · 40 000 = 360 000 cm, que son 3 600 m o 3.6 km.')]],
      'Más difícil: la parte y el total': [['Paso a paso: escribir la solución',
        mira('Un reparto se puede **escribir en cuatro renglones**. Una pintura mezcla rojo y blanco en razón **4 : 5**: se quieren **63** litros.',
          tablero([['partes', '4 + 5 = 9'], ['una parte', '63 ÷ 9 = 7'], ['rojo', '4 · 7 = 28', 'ff'], ['blanco', '5 · 7 = 35', 'fg']]),
          { f: 0, t: 'rojo : blanco = 4 : 5, 63 litros', r: '' }, 232, [
            ['Primer renglón: cuántas partes iguales hay en total.', { f: 1 }, '$4 + 5 = 9$'],
            ['Segundo renglón: cuántos litros vale cada parte.', { f: 2 }, '$63 \\div 9 = 7$'],
            ['Tercer renglón: el rojo tiene 4 partes de 7 litros.', { f: 3 }, '$4 \\cdot 7 = 28$'],
            ['Cuarto renglón: el blanco tiene 5 partes de 7 litros.', { f: 4 }, '$5 \\cdot 7 = 35$'],
            ['Cada renglón usa uno anterior. Al final comprueba que la suma dé el total.', { r: '28 + 35 = 63' }, '$28 + 35 = 63$'],
          ], 'Orden fijo: contar partes, hallar una parte y multiplicar por lo de cada color.'),
        casillas('Naranja y verde van en razón **5 : 3** y se quieren **48** litros. Llena los renglones.',
          [['partes en total', '8'], ['una parte', '6'], ['naranja', '30'], ['verde', '18']], ['8', '6', '30', '18', '15', '16'],
          'Sigue el mismo orden de los cuatro renglones.', '5 + 3 = 8; 48 ÷ 8 = 6; naranja 30 y verde 18.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con razones y escalas. Revisa cada uno antes de seguir.',
          errores, { m1: '2 : 5 igual a 3 : 6', b1: '2 : 5 igual a 4 : 10', f1: 0, m2: '42 en 2 : 5, ÷ 2', b2: '42 en 2 : 5, ÷ 7', f2: 0, m3: '500 cm son 50 m', b3: '500 cm son 5 m', f3: 0, m4: 'escala: 3 + 200', b4: 'escala: 3 · 200', f4: 0 }, 196, [
            ['Error 1: sumar lo mismo a los dos. La razón se conserva al multiplicar.', { f1: 1 }, '$2 : 5 = 4 : 10$'],
            ['Error 2: dividir el total entre un solo número de la razón.', { f2: 1 }],
            ['Con 2 : 5 hay 7 partes, así que 42 se divide entre 7.', {}, '$42 \\div 7 = 6$'],
            ['Error 3: pasar mal de centímetros a metros. Se divide entre 100.', { f3: 1 }, '$500 \\div 100 = 5$'],
            ['Error 4: sumar la escala. En escala 1 : 200 cada centímetro se multiplica.', { f4: 1 }, '$3 \\cdot 200 = 600$'],
            ['Un truco: el resultado debe tener sentido. Una sala no mide kilómetros.', {}],
          ], 'Multiplica para conservar la razón, divide entre todas las partes y revisa las unidades.'),
        casillas('Resuelve sin caer en las trampas.',
          [['partes en 4 : 7', '11'], ['900 cm en metros', '9'], ['plano 1 : 100, 6 cm, en metros', '6']], ['11', '7', '9', '90', '6', '600'],
          'Para las partes, suma. Para las unidades, divide entre 100.', '4 + 7 = 11; 900 cm = 9 m; 6 · 100 = 600 cm = 6 m.')]],
    },
    practica: {
      'Paso a paso: ¿saben igual?': ['mismo-sabor'],
      'Paso a paso: una mezcla completa': ['mezcla-total'],
      'Paso a paso: tres partes y dos cortes': ['corta-reparto'],
      'Paso a paso: partir de una parte': ['una-parte'],
      'Paso a paso: del mapa a los kilómetros': ['escala-real'],
      'Paso a paso: escribir la solución': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Dividir y simplificar, comparar mezclas, repartir en partes, usar escalas y revisar unidades.',
  });

  // ============================================================================================ 2 · porcentajes y cambios
  const rejillaCien = (v, K) => {
    const k = ent(v.k);
    let h = '';
    for (let i = 0; i < 100; i++) h += K.r(16 + (i % 10) * 15, 14 + Math.floor(i / 10) * 15, 13, 13, i < k ? 'fA' : 'fc', 2);
    return h + K.t(250, 44, v.a, 'B ta') + K.t(250, 92, v.b, 'b') + K.t(250, 134, v.c, 's tg') + K.t(170, 190, v.r, 'tg');
  };
  // ¿Cuántas veces cabe? Tres enteros; p = ver cada uno partido en medios.
  const medios = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    for (let i = 0; i < 3; i++) {
      const x = 20 + i * 103;
      h += K.r(x, 40, 94, 38, 'fa', 5) + K.t(x + 47, 98, 'un entero', 's tm');
      if (v.p > 0.5) h += K.l(x + 47, 40, x + 47, 78, 'lg gr') + K.t(x + 24, 64, '0.5', 's') + K.t(x + 71, 64, '0.5', 's');
    }
    return h + caja(K, 30, 112, 280, 32, v.a, 'fc') + K.t(170, 172, v.r, 'tg');
  };
  // Barra del total partida en n trozos; k = porcentaje pintado; u = ver cuánto vale cada trozo.
  const tramos = (total, n) => (v, K) => {
    const w = 300 / n, k = Math.max(0, Math.min(100, v.k));
    let h = K.t(170, 24, v.t, 'ta') + K.r(20, 48, 300, 44, 'fc', 3) + K.r(20, 48, 3 * k, 44, 'fa', 3);
    for (let i = 1; i < n; i++) h += K.l(20 + i * w, 48, 20 + i * w, 92, 'lm');
    for (let i = 0; i < n; i++) h += K.f(v.u, K.t(20 + (i + 0.5) * w, 75, String(total / n), 's'));
    h += K.t(20, 112, '0 %', 's tm', 'start') + K.t(320, 112, '100 %', 's tm', 'end');
    return h + K.t(170, 140, v.r1, 'b') + K.t(170, 168, v.r2, 'tg');
  };
  const piezas = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta') + K.t(34, 62, '10 %', 's ta') + K.t(34, 122, '1 %', 's tg');
    for (let i = 0; i < 2; i++) h += K.r(66 + i * 92, 40, 82, 36, 'fn d', 8) + K.f(clip(v.a - i), caja(K, 66 + i * 92, 40, 82, 36, '70', 'fa', 'b'));
    for (let i = 0; i < 4; i++) h += K.r(66 + i * 66, 102, 56, 32, 'fn d', 8) + K.f(clip(v.b - i), caja(K, 66 + i * 66, 102, 56, 32, '7', 'fg'));
    return h + K.t(170, 164, v.r1, 'b') + K.t(170, 190, v.r2, 'tg');
  };
  const dosPrecios = (v, K) => {
    const s = v.s || 1.5;
    let h = K.t(170, 22, v.t, 'ta') + K.t(56, 59, 'antes', 's tm', 'end') + K.t(56, 107, 'ahora', 's tm', 'end');
    h += K.r(64, 40, v.a * s, 30, 'fa', 4) + K.t(72 + v.a * s, 60, String(ent(v.a)), '', 'start');
    h += K.r(64, 88, v.b * s, 30, 'fg', 4) + K.t(72 + v.b * s, 108, String(ent(v.b)), '', 'start');
    h += K.l(64 + v.a * s, 34, 64 + v.a * s, v.b < v.a ? 84 : 124, 'lm d');
    return h + K.t(170, 148, v.r1, 'b') + K.t(170, 176, v.r2, 'tg');
  };

  xpDetalla('icf-ma-proporcion-2', {
    antes: [
      ['Desde cero: partir en cien partes',
        mira('Empecemos desde cero. Un cuadrado partido en **100** cuadritos iguales. «**Por ciento**», signo **%**, quiere decir de cada cien.',
          rejillaCien, { k: 0, a: '', b: '', c: '', r: 'el cuadrado entero: 100 cuadritos' }, 204, [
            ['El cuadrado completo es el total. Pintarlo todo es el 100 %.', { k: 100, a: '100 %', b: '1', c: 'todo' }, '$100\\,\\% = 1$'],
            ['Si pintas 7 cuadritos de los 100, pintaste el 7 %.', { k: 7, a: '7 %', b: '0.07', c: '7 de 100', r: '7 de cada 100' }, '$7\\,\\% = \\tfrac{7}{100}$'],
            ['7/100 se lee «7 de 100»: arriba las partes tomadas y abajo, en cuántas se partió.', {}, '$\\tfrac{7}{100}$'],
            ['Como fracción es 7/100. Como decimal, 0.07: siete centésimas.', { r: '7/100 = 0.07' }, '$\\tfrac{7}{100} = 0.07$'],
            ['La mitad son 50 cuadritos: el 50 % es lo mismo que 1/2.', { k: 50, a: '50 %', b: '1/2', c: '0.50', r: '50/100 = 1/2' }, '$50\\,\\% = \\tfrac{1}{2}$'],
            ['Para simplificar 20/100 divide arriba y abajo entre 20: queda 1/5.', { k: 20, a: '20 %', b: '1/5', c: '0.20', r: '20/100 = 1/5' }, '$\\tfrac{20}{100} = \\tfrac{1}{5}$'],
          ], 'Un porcentaje dice cuántas partes de cien: es una fracción sobre 100 y también un decimal.'),
        casillas('Escribe cada porcentaje de la otra forma que se pide.',
          [['9 % como decimal', '0.09'], ['75 % como fracción', '3/4'], ['60 % como decimal', '0.60']], ['0.09', '0.9', '3/4', '7/5', '0.60', '6.0'],
          'Escribe primero el porcentaje sobre 100. Para la fracción, divide arriba y abajo.', '9/100 = 0.09, 75/100 = 3/4 y 60/100 = 0.60.')],
    ],
    previo: {
      'Del pedazo al total': [['Antes: dividir entre un decimal',
        mira('Pronto habrá que dividir entre un número con punto. Primero la idea: **¿cuántas veces cabe?**',
          medios, { p: 0, t: '3 ÷ 0.5', a: '¿cuántos 0.5 caben en 3?', r: '' }, 188, [
            ['El número 0.5 es medio entero. Preguntamos cuántos medios caben en 3.', {}],
            ['Cada entero tiene 2 medios, así que en 3 caben 6.', { p: 1, a: '3 ÷ 0.5 = 6', r: 'el resultado es mayor que 3' }, '$3 \\div 0.5 = 6$'],
            ['Truco: multiplica los dos números por 10. El resultado no cambia.', { a: '30 ÷ 5 = 6', r: 'ya no hay punto' }, '$30 \\div 5 = 6$'],
            ['Con dos cifras tras el punto se multiplica por 100. Mira 8 ÷ 0.25.', { a: '8 ÷ 0.25 = 800 ÷ 25', r: 'los dos por 100' }, '$8 \\div 0.25 = 800 \\div 25$'],
            ['800 ÷ 25 es 32, porque 32 · 25 vuelve a dar 800.', { a: '800 ÷ 25 = 32', r: '32 · 25 = 800' }, '$800 \\div 25 = 32$'],
          ], 'Para dividir entre un decimal, multiplica los dos números por 10 o por 100 hasta quitar el punto.'),
        casillas('Quita el punto y divide.',
          [['12 ÷ 0.4', '30'], ['7 ÷ 0.35', '20']], ['30', '3', '20', '2', '48'],
          'Multiplica los dos números por 10 o por 100, según las cifras tras el punto.', '120 ÷ 4 = 30 y 700 ÷ 35 = 20.')]],
      'Los cambios multiplican': [['Un cambio es un factor',
        mira('Un **factor** es un número que multiplica. Todo aumento o descuento se puede escribir como **un solo factor**.',
          dosPrecios, { a: 50, b: 50, t: 'un precio de 50 mil', r1: '', r2: '' }, 190, [
            ['El precio de antes es el 100 %, o sea el factor 1.', { r1: '100 % → 1' }],
            ['Si sube 30 %, pagas 130 %: el factor es 1.30.', { b: 65, t: 'sube 30 %', r1: '130 % → 1.30' }, '$100\\,\\% + 30\\,\\% = 130\\,\\%$'],
            ['Para 50 · 1.3 haz 50 · 13 = 650 y divide entre 10: son 65.', { r1: '50 · 13 = 650', r2: '650 ÷ 10 = 65' }, '$50 \\cdot 1.3 = 65$'],
            ['Si baja 30 %, pagas 70 %: el factor es 0.70.', { b: 35, t: 'baja 30 %', r1: '70 % → 0.70', r2: '' }, '$100\\,\\% - 30\\,\\% = 70\\,\\%$'],
            ['Entonces 50 · 0.7: haz 50 · 7 = 350 y divide entre 10.', { r1: '50 · 7 = 350', r2: '350 ÷ 10 = 35' }, '$50 \\cdot 0.7 = 35$'],
          ], 'Si sube, el factor es 1 más el porcentaje en decimal; si baja, 1 menos ese decimal.'),
        casillas('Escribe el factor que corresponde a cada cambio.',
          [['sube 8 %', '1.08'], ['baja 40 %', '0.60'], ['sube 55 %', '1.55']], ['1.08', '1.8', '0.60', '1.40', '1.55', '0.55'],
          'Piensa qué porcentaje del precio de antes terminas pagando.', '108 %, 60 % y 155 % se escriben 1.08, 0.60 y 1.55.')],
      ['Paso a paso: un precio que sube',
        mira('Una chaqueta de **60** mil **sube 15 %**. Hallemos hasta dónde se estira la barra del precio nuevo.',
          dosPrecios, { a: 60, b: 60, t: '60 mil, sube 15 %', r1: '', r2: '' }, 190, [
            ['El 10 % de 60 es 60 ÷ 10: son 6 mil.', { r1: '10 % de 60 = 6' }, '$60 \\div 10 = 6$'],
            ['El 5 % es la mitad de eso: 3 mil.', { r1: '5 % de 60 = 3' }, '$6 \\div 2 = 3$'],
            ['El 15 % junta los dos: 9 mil. Ese es el aumento.', { r1: 'aumento: 6 + 3 = 9' }, '$6 + 3 = 9$'],
            ['El precio nuevo es el de antes más el aumento: 69 mil.', { b: 69, r1: '60 + 9 = 69', r2: 'la barra pasa a 69' }, '$60 + 9 = 69$'],
            ['Con factor sale igual: 60 · 1.15 = 69.', { r2: '60 · 1.15 = 69' }, '$60 \\cdot 1.15 = 69$'],
            ['El 9 es solo el pedazo que se pasa. La barra nueva llega a 69.', { r1: 'no es 9: es 69' }],
          ], 'Precio nuevo: halla el aumento y súmalo al precio de antes, o multiplica por el factor.'),
        xpHaz('dibujo', 'Un morral de **140** mil **sube 25 %**. Estira la barra de «ahora» hasta el precio nuevo.',
          { dib: (v, K) => dosPrecios({ a: 140, b: v.b, s: 1.2, t: '140 mil, sube 25 %', r1: '', r2: '' }, K), v: { b: 140 }, metas: { b: 175 }, alto: 210,
            manijas: [{ k: 'b', min: 100, max: 180, paso: 5, et: 'precio nuevo' }], pista: 'El 25 % es la cuarta parte. Súmala al precio de antes.' },
          '140 ÷ 4 = 35 y 140 + 35 = 175 mil.')]],
    },
    luego: {
      'De cada cien': [['Paso a paso: arrastrar un porcentaje',
        mira('En un vivero hay **40** plantas y el **65 %** ya dio flor. ¿Hasta qué número se arrastra la barra?',
          tramos(40, 10), { k: 0, u: 0, t: '65 % de 40 plantas', r1: '', r2: '' }, 182, [
            ['La barra completa son las 40 plantas: el 100 %.', { r1: 'total: 40' }],
            ['Partida en 10 trozos, cada uno es el 10 % y vale 4.', { u: 1, r1: '10 % de 40 = 4' }, '$40 \\div 10 = 4$'],
            ['Seis trozos forman el 60 %: 6 · 4 = 24 plantas.', { k: 60, r1: '60 % = 24' }, '$6 \\cdot 4 = 24$'],
            ['Falta un 5 %: medio trozo, que vale 2 plantas.', { k: 65, r1: '5 % = 2' }, '$4 \\div 2 = 2$'],
            ['En total 24 + 2 = 26. La barra se arrastra hasta 26.', { r2: '65 % de 40 = 26' }, '$24 + 2 = 26$'],
            ['Revisa: 65 % pasa de la mitad, y 26 pasa de 20.', { r1: 'tiene sentido' }],
          ], 'Halla el 10 % y el 5 % del total; súmalos hasta completar el porcentaje pedido.'),
        xpHaz('dibujo', 'Hay **120** cajas y se vendió el **15 %**. Arrastra hasta **cuántas cajas** se vendieron.',
          { dib: (v, K) => tramos(120, 10)({ k: v.x / 1.2, u: 0, t: '15 % de 120 cajas', r1: `${ent(v.x)} cajas`, r2: '' }, K), v: { x: 0 }, metas: { x: 18 }, alto: 210,
            manijas: [{ k: 'x', min: 0, max: 60, paso: 2, et: 'cajas' }], pista: 'Calcula el 10 % de 120 y la mitad de eso.' },
          '10 % son 12 y 5 % son 6: en total 18 cajas.')],
      ['Paso a paso: armar con piezas',
        mira('Un porcentaje se arma con **piezas**: unas del **10 %** y otras del **1 %**. Hagamos el **24 %** de **700**.',
          piezas, { a: 0, b: 0, t: '24 % de 700', r1: '', r2: '' }, 204, [
            ['Una pieza del 10 % es el total entre 10: vale 70.', { a: 1, r1: '10 % = 700 ÷ 10 = 70' }, '$700 \\div 10 = 70$'],
            ['Una pieza del 1 % es el total entre 100: vale 7.', { b: 1, r1: '1 % = 700 ÷ 100 = 7' }, '$700 \\div 100 = 7$'],
            ['En 24 hay dos dieces: se toman dos piezas de 70.', { a: 2, r1: '20 % = 70 + 70 = 140' }, '$2 \\cdot 70 = 140$'],
            ['Y quedan cuatro unos: cuatro piezas de 7.', { b: 4, r1: '4 % = 4 · 7 = 28' }, '$4 \\cdot 7 = 28$'],
            ['Todo junto: 140 más 28 son 168.', { r2: '24 % de 700 = 168' }, '$140 + 28 = 168$'],
            ['Una pieza grande, como el 50 %, que vale 350, aquí se pasa.', { r1: '50 % = 350: demasiado' }],
          ], 'Separa el porcentaje en dieces y unos; cada diez es una pieza del 10 % y cada uno, del 1 %.'),
        xpHaz('fichas', 'Pon las **cuatro** piezas que arman el **13 %** de **900**.',
          { slots: [{ x: 170, y: 40, w: 240, h: 54, n: 4, et: 'cuatro piezas' }], fichas: ['450', '180', '90', '9', '9', '9'], meta: [['90', '9', '9', '9']], alto: 96, pista: 'En 13 hay un diez y tres unos. Mira cuánto vale cada uno.' },
          '90 es el 10 % y tres veces 9 es el 3 %: suman 117.')],
      ['Paso a paso: ¿qué porcentaje es?',
        mira('Ahora al revés: dan la **parte** y el **total**, y piden el porcentaje. En un club de **60** personas, **21** nadan.',
          tramos(60, 10), { k: 0, u: 0, t: '21 de 60 personas', r1: '', r2: '' }, 182, [
            ['El total, 60, es el 100 %. Cada décimo vale 6 personas.', { u: 1, r1: '10 % = 60 ÷ 10 = 6' }, '$60 \\div 10 = 6$'],
            ['Tres trozos son 18 personas: ya llevamos el 30 %.', { k: 30, r1: '30 % = 18 personas' }, '$3 \\cdot 6 = 18$'],
            ['Para 21 faltan 3: medio trozo, que es el 5 %.', { k: 35, r1: '3 personas = 5 %' }, '$21 - 18 = 3$'],
            ['Entonces las 21 personas son 30 % más 5 %: el 35 %.', { r2: '21 de 60 = 35 %' }, '$30 + 5 = 35$'],
            ['Otro camino: 21/60, dividiendo arriba y abajo entre 3, es 7/20.', { r1: '21/60 = 7/20' }, '$\\tfrac{21}{60} = \\tfrac{7}{20}$'],
            ['Multiplica arriba y abajo por 5: 35/100, o sea 35 %.', { r1: '7/20 = 35/100' }, '$\\tfrac{7}{20} = \\tfrac{35}{100}$'],
          ], 'Para hallar el porcentaje, cuenta cuántos 10 % y 5 % caben en la parte, o lleva la fracción a base 100.'),
        xpHaz('dibujo', 'De **120** pasajeros, **66** van sentados. Arrastra hasta el **porcentaje**.',
          { dib: (v, K) => tramos(120, 10)({ k: v.k, u: 1, t: '66 de 120 pasajeros', r1: `${ent(v.k)} %`, r2: '' }, K), v: { k: 0 }, metas: { k: 55 }, alto: 210,
            manijas: [{ k: 'k', min: 0, max: 100, paso: 5, et: 'porcentaje' }], pista: 'Cada trozo vale 12 pasajeros. Cuenta cuántos trozos caben en 66.' },
          'Cinco trozos son 60 y faltan 6, medio trozo: 55 %.')]],
      'Del pedazo al total': [['Paso a paso: hallar el total',
        mira('**42** sillas rojas son el **35 %** de las sillas de un teatro. ¿Cuántas sillas hay en **total**?',
          tramos(120, 20), { k: 0, u: 0, t: '42 sillas son el 35 %', r1: '', r2: '' }, 182, [
            ['Esta vez el total no se conoce. Solo sabes cuánto es el 35 %.', { k: 35, r1: '35 % = 42' }],
            ['Parte la barra en trozos de 5 %. El 35 % son siete trozos.', { r1: '35 ÷ 5 = 7 trozos' }, '$35 \\div 5 = 7$'],
            ['Los siete trozos valen 42, así que cada uno vale 6.', { u: 1, r1: '42 ÷ 7 = 6' }, '$42 \\div 7 = 6$'],
            ['La barra completa, el 100 %, tiene 20 trozos de 5 %.', { k: 100, r1: '100 ÷ 5 = 20 trozos' }, '$100 \\div 5 = 20$'],
            ['El total es 20 trozos de 6: 120 sillas.', { r2: '20 · 6 = 120' }, '$20 \\cdot 6 = 120$'],
            ['Comprueba: el 35 % de 120 es 36 más 6, o sea 42.', { k: 35, r1: '36 + 6 = 42' }, '$36 + 6 = 42$'],
          ], 'Halla cuánto vale el 5 % a partir de la parte y multiplica por 20 para tener el total.'),
        casillas('**22** niños son el **55 %** de un grupo. Halla el total.',
          [['trozos de 5 % en 55 %', '11'], ['niños en un trozo', '2'], ['total del grupo', '40']], ['11', '2', '40', '20', '55', '12'],
          'Divide 55 entre 5. Después reparte los 22 niños entre esos trozos.', '11 trozos de 2 niños; 20 trozos son 40 niños.')]],
      'Más difícil: el porcentaje de un porcentaje': [['Paso a paso: rebaja y envío',
        mira('Un ventilador vale **600** mil. Le hacen **10 %** de descuento y al precio rebajado le suman **5 %** de envío.',
          tablero([['descuento', '0.10 · 600 = 60'], ['rebajado', '600 − 60 = 540'], ['envío', '0.05 · 540 = 27'], ['se paga', '540 + 27 = 567', 'fo']]),
          { f: 0, t: '600 mil: baja 10 % y sube 5 %', r: '' }, 232, [
            ['Primero el descuento: 10 % de 600 son 60 mil.', { f: 1 }, '$0.10 \\cdot 600 = 60$'],
            ['El precio rebajado es lo de antes menos el descuento.', { f: 2 }, '$600 - 60 = 540$'],
            ['El envío se calcula sobre 540, no sobre 600. Son 27.', { f: 3 }, '$0.05 \\cdot 540 = 27$'],
            ['Se paga el precio rebajado más el envío: 567 mil.', { f: 4 }, '$540 + 27 = 567$'],
            ['Quitar solo un 5 % a 600 daría 570. No es lo mismo.', { r: '567, no 570' }, '$567 \\ne 570$'],
          ], 'En cambios seguidos, cada porcentaje se calcula sobre el valor que dejó el paso anterior.'),
        casillas('Un mueble de **400** mil tiene **25 %** de descuento; luego suman **10 %** de armado.',
          [['descuento', '100'], ['rebajado', '300'], ['armado', '30'], ['se paga', '330']], ['100', '300', '30', '330', '40', '340'],
          'El segundo porcentaje se saca del precio ya rebajado.', '400 − 100 = 300; el 10 % de 300 es 30: se pagan 330.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con porcentajes. Míralos despacio.',
          errores, { m1: '15 % de 80 es 65', b1: '15 % de 80 es 12', f1: 0, m2: '12 de 48 es 12 %', b2: '12 de 48 es 25 %', f2: 0, m3: 'total: 18 · 0.3', b3: 'total: 18 ÷ 0.3', f3: 0, m4: '+50, −50 %: 100', b4: '+50, −50 %: 75', f4: 0 }, 196, [
            ['Error 1: restar el porcentaje. El 15 % de 80 se multiplica: 12.', { f1: 1 }, '$0.15 \\cdot 80 = 12$'],
            ['Error 2: creer que la parte ya es el porcentaje. Compárala con el total.', { f2: 1 }, '$\\tfrac{12}{48} = \\tfrac{1}{4}$'],
            ['Error 3: multiplicar cuando 18 es el 30 % y se busca el total.', { f3: 1 }, '$18 \\div 0.3 = 60$'],
            ['Error 4: creer que subir y bajar lo mismo deja el precio igual.', { f4: 1 }],
            ['100 sube 50 % y queda en 150; la mitad de 150 es 75.', {}, '$150 \\cdot 0.5 = 75$'],
            ['Quedan 25 menos que al inicio: el precio final es 25 % menor.', {}, '$100 - 75 = 25$'],
          ], 'El porcentaje multiplica a su total; subir y bajar el mismo porcentaje deja un precio menor.'),
        casillas('Resuelve sin caer en las trampas.',
          [['25 % de 36', '9'], ['30 es el 60 %: total', '50'], ['100 sube 30 % y baja 30 %', '91']], ['9', '11', '50', '18', '91', '100'],
          'La segunda pide el total: divide. En la tercera, la bajada se saca del precio ya subido.', '9; 30 ÷ 0.6 = 50 y 130 · 0.7 = 91.')]],
    },
    practica: {
      'Paso a paso: arrastrar un porcentaje': ['parte-barra'],
      'Paso a paso: armar con piezas': ['piezas-diez'],
      'Paso a paso: ¿qué porcentaje es?': ['porcentaje-barra'],
      'Paso a paso: hallar el total': ['total-barra'],
      'Paso a paso: un precio que sube': ['precio-nuevo'],
      'Paso a paso: rebaja y envío': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'De cada cien, piezas del 10 % y del 1 %, hallar el total, factores y cambios uno tras otro.',
  });

  // ============================================================================================ 3 · regla de tres
  const unoymedio = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    for (let i = 0; i < 3; i++) h += K.r(26 + i * 96, 40, 92, 38, 'fc', 4) + K.t(72 + i * 96, 96, 'un entero', 's tm');
    h += K.f(v.p, K.r(28, 43, 140, 32, 'fa', 4) + K.t(98, 64, '1.5', 'b') + K.r(172, 43, 140, 32, 'fg', 4) + K.t(242, 64, '1.5', 'b'));
    return h + caja(K, 30, 112, 280, 32, v.a, 'fc') + K.t(170, 172, v.r, 'tg');
  };
  const trabajo = (v, K) => {
    const u = 16, a = v.a, b = v.b, y = 180;
    let h = K.t(170, 20, v.t, 'ta') + K.r(70, y - b * u, a * u, b * u, 'fa', 2);
    for (let i = 1; i < a - 0.02; i++) h += K.l(70 + i * u, y - b * u, 70 + i * u, y, 'lm');
    for (let j = 1; j < b - 0.02; j++) h += K.l(70, y - j * u, 70 + a * u, y - j * u, 'lm');
    h += K.t(62, y - b * u / 2 + 4, `${ent(b)} h`, 's tg', 'end') + K.t(70 + a * u / 2, 198, `${ent(a)} bombas`, 's ta');
    return h + K.t(170, 224, v.r, 'tg');
  };
  const equipo = (v, K) => {
    let h = '';
    for (let i = 0; i < 5; i++) h += K.f(clip(v.m - i), K.t(84, 61 + i * 29, `sastre ${i + 1}`, 's tm', 'end'));
    for (let j = 0; j < 5; j++) h += K.f(clip(v.h - j), K.t(115 + j * 45, 34, `hora ${j + 1}`, 's tm'));
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) h += K.f(clip(v.m - i) * clip(v.h - j), caja(K, 94 + j * 45, 44 + i * 29, 42, 25, v.p > 0.5 ? '3' : '', 'fa', 's'));
    return h + K.t(170, 214, v.r, 'tg');
  };
  const doble = (v, K) => {
    let h = K.t(90, 22, v.na, 'ta') + K.t(250, 22, v.nb, 'tg');
    h += caja(K, 30, 34, 120, 34, v.a1, 'fa', 'b') + caja(K, 190, 34, 120, 34, v.b1, 'fg', 'b');
    h += K.f(v.f, K.ar(70, 72, 70, 108, 'la gr') + K.t(80, 95, '× 2', 's ta', 'start') + K.ar(230, 72, 230, 108, 'lg gr') + K.t(240, 95, v.op, 's tg', 'start') + caja(K, 30, 112, 120, 34, v.a2, 'fa', 'b') + caja(K, 190, 112, 120, 34, v.b2, 'fg', 'b'));
    return h + K.t(170, 178, v.r, 'b');
  };
  const cruz = (v, K) => {
    let h = K.t(170, 20, v.t, 'ta');
    h += K.f(v.k, K.l(112, 66, 228, 100, 'la gr') + K.l(112, 100, 228, 66, 'lg gr'));
    h += caja(K, 62, 38, 50, 34, v.a, 'fa', 'b') + caja(K, 62, 94, 50, 34, v.b, 'fg', 'b') + caja(K, 228, 38, 50, 34, v.c, 'fg', 'b') + caja(K, 228, 94, 50, 34, v.d, 'fa', 'b');
    h += K.l(58, 83, 116, 83, 'lm') + K.l(224, 83, 282, 83, 'lm') + K.f(1 - v.k, K.t(170, 89, '=', 'B'));
    return h + K.t(170, 158, v.r1, 'b') + K.t(170, 186, v.r2, 'tg');
  };

  xpDetalla('icf-ma-proporcion-3', {
    antes: [
      ['Desde cero: dos cosas que cambian juntas',
        mira('Empecemos desde cero. Una **cantidad** es algo que se cuenta o se mide: empanadas, pesos, horas. Miremos dos que van juntas.',
          tabla('empanadas', 'pesos', ['1', '2', '3', '6'], ['2 000', '4 000', '6 000', '12 000']), { f: 1, g: 1, t: 'cuántas y cuánto pagas', r: '', s: '' }, 188, [
            ['Una empanada cuesta 2 000 pesos. Esa es una pareja de cantidades.', { r: '1 empanada → 2 000' }],
            ['Con 2 empanadas pagas dos veces 2 000: son 4 000.', { f: 2, g: 2, r: '2 · 2 000 = 4 000' }, '$2 \\cdot 2\\,000 = 4\\,000$'],
            ['El punto · significa «por». Tres empanadas son 3 · 2 000.', { f: 3, g: 3, r: '3 · 2 000 = 6 000' }, '$3 \\cdot 2\\,000 = 6\\,000$'],
            ['Con 6 empanadas pagas 12 000. Al cambiar una cantidad, cambia la otra.', { f: 4, g: 4, r: '6 · 2 000 = 12 000' }],
            ['Al revés, con ÷, «entre»: 12 000 ÷ 2 000 dice que alcanza para 6.', { r: '12 000 ÷ 2 000 = 6', s: '«por» multiplica, «entre» divide' }, '$12\\,000 \\div 2\\,000 = 6$'],
          ], 'Dos cantidades relacionadas forman parejas: al cambiar una, cambia la otra.'),
        casillas('Una arepa cuesta **1 500** pesos. Completa.',
          [['pagas por 4 arepas', '6 000'], ['arepas con 9 000 pesos', '6']], ['6 000', '4 500', '6', '9', '5 500'],
          'Para pagar, multiplica. Para saber cuántas alcanzan, divide.', '4 · 1 500 = 6 000 y 9 000 ÷ 1 500 = 6.')],
    ],
    previo: {
      'Así lo pregunta el examen': [['La letra x y la multiplicación en cruz',
        mira('Una **x** es el nombre de un número que aún no conoces. Con dos fracciones iguales se halla **multiplicando en cruz**.',
          cruz, { k: 0, t: '3 kilos cuestan 12 mil; ¿y 5?', a: '3', b: '5', c: '12', d: 'x', r1: '', r2: '' }, 200, [
            ['La raya de fracción separa arriba y abajo. 3 es a 5 como 12 es a x.', {}, '$\\tfrac{3}{5} = \\tfrac{12}{x}$'],
            ['Multiplica en cruz: 3 por x, que se escribe 3x, es igual a 5 por 12.', { k: 1, r1: '3 · x = 5 · 12' }, '$3 \\cdot x = 5 \\cdot 12$'],
            ['Queda 3 · x = 60. Si 3 veces x es 60, entonces x = 60 ÷ 3.', { r1: '3 · x = 60', r2: 'x = 60 ÷ 3 = 20' }, '$x = 20$'],
            ['Así se escribe una directa: las dos fracciones comparan en el mismo orden.', { r2: '5 kilos: 20 mil' }],
            ['En una inversa se igualan productos: 2 grifos en 9 horas, 3 grifos en x.', { k: 0, t: 'inversa: grifos y horas', a: '2', b: '3', c: 'x', d: '9', r1: '3 · x = 2 · 9', r2: '' }, '$3 \\cdot x = 2 \\cdot 9$'],
            ['En la inversa una fracción va al revés: 2/3 = x/9, no 2/3 = 9/x.', {}, '$\\tfrac{2}{3} = \\tfrac{x}{9}$'],
            ['Así x = 6 horas. Elegir mal el tipo daña toda la cuenta.', { k: 1, r2: 'x = 18 ÷ 3 = 6' }, '$18 \\div 3 = 6$'],
          ], 'La x es el dato que falta. En la inversa se voltea una fracción antes de multiplicar en cruz.'),
        casillas('Es una proporción **directa**: $\\tfrac{2}{7} = \\tfrac{6}{x}$.',
          [['7 · 6', '42'], ['valor de x', '21']], ['42', '12', '21', '84', '14'],
          'Multiplica en cruz y luego divide entre el número que acompaña a x.', '2 · x = 42, así que x = 21.')]],
    },
    luego: {
      'Desde cero: lo que vale uno': [['Paso a paso: el unitario con punto',
        mira('**4** kilos de mango cuestan **14** mil. ¿Cuánto valen **10** kilos? El valor de uno puede salir con **punto**.',
          tabla('kilos', 'miles', ['4', '1', '10'], ['14', '3.5', '35']), { f: 1, g: 1, t: 'mango a precio fijo', r: '', s: '' }, 188, [
            ['Lo que sabes: 4 kilos valen 14 mil.', { r: '4 kilos → 14 mil' }],
            ['Para un kilo se divide el precio entre 4.', { f: 2, r: '14 ÷ 4' }, '$14 \\div 4$'],
            ['4 cabe 3 veces en 14, y 3 · 4 es 12. Sobran 2.', { r: '14 = 12 + 2' }, '$14 - 12 = 2$'],
            ['Esos 2 son la mitad de 4: se escribe 3.5, tres mil quinientos.', { g: 2, r: '14 ÷ 4 = 3.5', s: 'un kilo: 3.5 mil' }, '$14 \\div 4 = 3.5$'],
            ['Diez kilos: 10 · 3.5, que mueve el punto un lugar. Son 35.', { f: 3, g: 3, r: '10 · 3.5 = 35', s: '10 kilos: 35 mil' }, '$10 \\cdot 3.5 = 35$'],
          ], 'Divide para hallar lo que vale uno, aunque salga con punto, y multiplica por lo que te piden.'),
        casillas('**8** litros de pintura cuestan **52** mil. Halla el precio de uno y el de **6**.',
          [['un litro, en miles', '6.5'], ['seis litros, en miles', '39']], ['6.5', '6', '39', '36', '312'],
          'En 52, el 8 cabe varias veces y sobra algo: mira qué parte de 8 es lo que sobra.', '52 ÷ 8 = 6.5 y 6 · 6.5 = 39 mil.')]],
      'Crecen juntas': [['Dividir entre un número con punto',
        mira('Para llenar tablas a veces se divide entre un número como **1.5**. Preguntemos cuántas veces cabe.',
          unoymedio, { p: 0, t: '3 ÷ 1.5', a: '¿cuántas veces cabe 1.5 en 3?', r: '' }, 188, [
            ['El número 1.5 es un entero y medio.', {}],
            ['En 3 enteros cabe exactamente dos veces: 1.5 más 1.5.', { p: 1, a: '3 ÷ 1.5 = 2', r: '1.5 + 1.5 = 3' }, '$3 \\div 1.5 = 2$'],
            ['Truco: multiplica los dos números por 10. El resultado no cambia.', { a: '30 ÷ 15 = 2', r: 'ya no hay punto' }, '$30 \\div 15 = 2$'],
            ['Otra cuenta: 18 ÷ 1.5 se convierte en 180 ÷ 15.', { a: '18 ÷ 1.5 = 180 ÷ 15', r: 'los dos por 10' }, '$18 \\div 1.5 = 180 \\div 15$'],
            ['Y 180 ÷ 15 es 12. Comprueba: 12 · 1.5 = 18.', { a: '180 ÷ 15 = 12', r: '12 · 1.5 = 18' }, '$180 \\div 15 = 12$'],
          ], 'Multiplica los dos números por 10 para quitar el punto y divide como siempre.'),
        casillas('Quita el punto y divide.',
          [['21 ÷ 3.5', '6'], ['12 ÷ 0.5', '24']], ['6', '60', '24', '7', '8'],
          'Multiplica los dos números por 10 antes de dividir.', '210 ÷ 35 = 6 y 120 ÷ 5 = 24.')],
      ['Paso a paso: llenar una tabla',
        mira('Las copias tienen **precio fijo**: 4 copias valen 6 mil. Hay que completar los **huecos** de una tabla.',
          tabla('copias', 'miles', ['4', '10', '12', '1'], ['6', '15', '18', '1.5']), { f: 1, g: 1, t: 'copias a precio fijo', r: '', s: '' }, 188, [
            ['La primera columna está completa: de ahí sale el valor de una.', { r: '6 ÷ 4 = 1.5' }, '$6 \\div 4 = 1.5$'],
            ['Falta el precio de 10 copias: se multiplica, 10 · 1.5 = 15.', { f: 2, g: 2, r: 'abajo falta: multiplica', s: '10 · 1.5 = 15' }, '$10 \\cdot 1.5 = 15$'],
            ['Ahora falta cuántas copias se pagan con 18 mil.', { g: 3, r: 'arriba falta: divide', s: '18 ÷ 1.5' }],
            ['Se divide: 18 ÷ 1.5 es 180 ÷ 15, o sea 12 copias.', { f: 3, s: '180 ÷ 15 = 12' }, '$18 \\div 1.5 = 12$'],
            ['La columna de una sola copia es justo el unitario: 1.5.', { f: 4, g: 4, r: 'una copia', s: '1 · 1.5 = 1.5' }],
            ['En cada columna, abajo dividido entre arriba da siempre 1.5.', { r: '15 ÷ 10 = 1.5', s: '18 ÷ 12 = 1.5' }],
          ], 'En una tabla directa: abajo es arriba por el unitario, y arriba es abajo entre el unitario.'),
        casillas('Los jugos tienen precio fijo: **2** jugos cuestan **7** mil.',
          [['un jugo, en miles', '3.5'], ['8 jugos, en miles', '28'], ['jugos con 35 mil', '10']], ['3.5', '5', '28', '56', '10', '12'],
          'Halla el unitario. Para hallar cuántos jugos, divide el dinero entre ese valor.', '7 ÷ 2 = 3.5; 8 · 3.5 = 28 y 35 ÷ 3.5 = 10.')]],
      'Una sube y la otra baja': [['Paso a paso: repartir el mismo trabajo',
        mira('**9** bombas llenan una piscina en **4** horas. El **trabajo total** se mide en horas de bomba y no cambia.',
          trabajo, { a: 9, b: 4, t: 'una piscina', r: '' }, 234, [
            ['Cada cuadrito es una bomba trabajando una hora.', {}],
            ['Son 9 columnas de 4: 36 horas de bomba en total.', { r: '9 · 4 = 36' }, '$9 \\cdot 4 = 36$'],
            ['Con 12 bombas los 36 cuadritos se acomodan más bajitos.', { a: 12, b: 3, r: '36 ÷ 12 = 3 horas' }, '$36 \\div 12 = 3$'],
            ['Con solo 6 bombas hay menos columnas y quedan más altas.', { a: 6, b: 6, r: '36 ÷ 6 = 6 horas' }, '$36 \\div 6 = 6$'],
            ['Menos bombas, más horas. Siempre se divide el total entre las bombas.', { r: 'el área sigue siendo 36' }],
          ], 'Inversa: multiplica la primera pareja para tener el total y divídelo entre la nueva cantidad.'),
        xpHaz('dibujo', '**7** obreros hacen un muro en **8** días. Mueve los días para **4** obreros.',
          { dib: (v, K) => K.t(170, 20, `4 obreros · ${ent(v.b)} días`, 'ta') + K.r(110, 175 - v.b * 9, 120, v.b * 9, 'fa', 3) + K.t(100, 179 - v.b * 4.5, `${ent(v.b)}`, 's tg', 'end') + K.t(170, 193, '4 obreros', 's ta'),
            v: { b: 2 }, metas: { b: 14 }, alto: 250, manijas: [{ k: 'b', min: 1, max: 16, paso: 1, et: 'días' }], pista: 'Halla primero cuántos días de obrero tiene el muro.' },
          '7 · 8 = 56 y 56 ÷ 4 = 14 días.')]],
      'Lo que hace uno en una hora': [['Paso a paso: del equipo a las horas',
        mira('**3** sastres cosen **36** camisas en **4** horas. ¿Cuántas horas necesitan **5** sastres para **75** camisas?',
          equipo, { m: 3, h: 4, p: 0, r: '36 camisas en total' }, 224, [
            ['Cada casilla es un sastre trabajando una hora.', {}],
            ['Son 3 filas por 4 horas: 12 casillas.', { r: '3 · 4 = 12 casillas' }, '$3 \\cdot 4 = 12$'],
            ['Las 36 camisas se reparten: cada casilla hace 3.', { p: 1, r: '36 ÷ 12 = 3' }, '$36 \\div 12 = 3$'],
            ['Con 5 sastres, en una hora salen 5 · 3 = 15 camisas.', { m: 5, h: 1, r: '5 · 3 = 15 por hora' }, '$5 \\cdot 3 = 15$'],
            ['Para 75 camisas: 75 ÷ 15 son 5 horas.', { h: 5, r: '75 ÷ 15 = 5 horas' }, '$75 \\div 15 = 5$'],
            ['Comprueba: 25 casillas de 3 camisas dan 75.', { r: '25 · 3 = 75' }, '$25 \\cdot 3 = 75$'],
          ], 'Primero lo de uno en una hora; luego lo del equipo nuevo en una hora; al final divide lo pedido.'),
        casillas('**4** recolectores llenan **60** cajas en **3** horas. Ahora trabajan **2** y deben llenar **70**.',
          [['cajas de uno en una hora', '5'], ['cajas de los 2 en una hora', '10'], ['horas para 70 cajas', '7']], ['5', '15', '10', '30', '7', '14'],
          'Cuenta primero las casillas, recolectores por horas, y reparte entre ellas las 60.', '60 ÷ 12 = 5; 2 · 5 = 10; 70 ÷ 10 = 7 horas.')]],
      'Más difícil: ¿directa o inversa?': [['Paso a paso: la prueba del doble',
        mira('Para saber el tipo, **duplica** la primera cantidad (× 2) y mira qué le pasa a la segunda.',
          doble, { f: 0, na: 'kilos de arroz', nb: 'pesos', a1: '3', b1: '9 000', a2: '6', b2: '18 000', op: '× 2', r: '' }, 192, [
            ['Tres kilos de arroz cuestan 9 000 pesos.', {}],
            ['Con el doble, 6 kilos, pagas 18 000: también el doble. Directa.', { f: 1, r: 'directa: las dos × 2' }],
            ['Ahora un grupo alquila una cancha: 5 amigos ponen 12 000 cada uno.', { f: 0, na: 'amigos', nb: 'cada uno pone', a1: '5', b1: '12 000', a2: '10', b2: '6 000', op: '÷ 2', r: '' }],
            ['Con 10 amigos cada uno pone la mitad. Eso es inversa.', { f: 1, r: 'inversa: una × 2, otra ÷ 2' }],
            ['Si lees 20 páginas diarias en vez de 10, tardas la mitad: inversa.', { na: 'páginas al día', nb: 'días', a1: '10', b1: '30', a2: '20', b2: '15', r: 'inversa' }],
            ['Edad y estatura: al doble de años no mides el doble. No es ninguna.', { f: 0, na: 'edad', nb: 'estatura', a1: '8 años', b1: '¿?', r: 'no es proporcional' }],
          ], 'Duplica una: si la otra se duplica, es directa; si queda en la mitad, es inversa.'),
        toca('Toca la pareja que es **inversa**.', ['Boletas compradas y dinero que pagas.', 'Camiones iguales y viajes de cada uno para mover la misma arena.', 'Baldosas puestas y piso cubierto.'], 1,
          'Duplica la primera cantidad de cada opción y mira la segunda.', 'Con el doble de camiones, cada uno hace la mitad de viajes.')],
      ['Paso a paso: resolver una inversa',
        mira('Una impresora de **20** hojas por minuto tarda **15** minutos en un trabajo. ¿Cuánto tarda una de **30**?',
          tablero([['producto', '20 · 15 = 300'], ['con 30', '300 ÷ 30 = 10', 'fg'], ['el tiempo', 'baja: de 15 a 10', 'fo']]),
          { f: 0, t: 'el mismo trabajo, otra impresora', r: '' }, 192, [
            ['Más hojas por minuto significa terminar antes: es inversa.', { r: 'inversa' }],
            ['Lo que no cambia es el producto: las hojas del trabajo.', { f: 1 }, '$20 \\cdot 15 = 300$'],
            ['Con la nueva impresora se divide ese total entre 30.', { f: 2 }, '$300 \\div 30 = 10$'],
            ['El tiempo baja de 15 a 10 minutos, como se esperaba.', { f: 3 }],
            ['Inversamente proporcional quiere decir justo esto: una sube y la otra baja.', { r: 'una sube, la otra baja' }],
          ], 'Inversa: halla el producto fijo, divídelo entre el dato nuevo y revisa si sube o baja.'),
        casillas('Una llave de **12** litros por minuto llena un tanque en **15** minutos. Otra echa **9**.',
          [['litros del tanque', '180'], ['minutos con la otra', '20'], ['el tiempo', 'sube']], ['180', '135', '20', '11', 'sube', 'baja'],
          'El tanque es el producto. Luego piensa: ¿con menos chorro tarda más o menos?', '12 · 15 = 180 y 180 ÷ 9 = 20: el tiempo sube.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con la regla de tres.',
          errores, { m1: '6 personas: 48 · 6', b1: '6 personas: 48 ÷ 6', f1: 0, m2: 'más gente: más días', b2: 'más gente: menos días', f2: 0, m3: '3 → 12, 5 → 14', b3: '3 → 12, 5 → 20', f3: 0, m4: 'doble edad y talla', b4: 'no es proporcional', f4: 0 }, 196, [
            ['Error 1: en un trabajo fijo, multiplicar al final en vez de dividir.', { f1: 1 }],
            ['Si son 48 días de trabajo y 6 personas, tardan 8 días.', {}, '$48 \\div 6 = 8$'],
            ['Error 2: olvidar el sentido. Más gente para lo mismo tarda menos.', { f2: 1 }],
            ['Error 3: sumar lo mismo a los dos. Primero halla lo de uno.', { f3: 1 }, '$12 \\div 3 \\cdot 5 = 20$'],
            ['Error 4: usar regla de tres en cosas que no son proporcionales.', { f4: 1 }],
            ['Antes de responder, pregúntate si el número debía subir o bajar.', {}],
          ], 'Decide el tipo, haz la operación que corresponde y revisa que el resultado tenga sentido.'),
        casillas('Resuelve sin caer en las trampas.',
          [['72 días de trabajo entre 8 personas', '9'], ['2 panes valen 3 000; 6 valen', '9 000'], ['10 pintan en 6 días; 20 pintan en', '3']], ['9', '576', '9 000', '7 000', '3', '12'],
          'En las de trabajo fijo, piensa si debe dar más o menos que antes.', '72 ÷ 8 = 9; 1 500 · 6 = 9 000; 60 ÷ 20 = 3 días.')]],
    },
    practica: {
      'Paso a paso: el unitario con punto': ['precio-unidad'],
      'Paso a paso: llenar una tabla': ['tabla-directa'],
      'Paso a paso: repartir el mismo trabajo': ['rectangulo-trabajo'],
      'Paso a paso: del equipo a las horas': ['cuadros-trabajo'],
      'Paso a paso: la prueba del doble': ['crece-o-baja'],
      'Paso a paso: resolver una inversa': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Lo que vale uno, tablas, trabajo fijo, equipos por horas, la prueba del doble y la x en cruz.',
  });

  // ============================================================================================ 4 · tasas
  // Una vía de D kilómetros con dos viajeros: pa y pb son el kilómetro en que va cada uno.
  const via = (D, na, nb) => (v, K) => {
    const X = k => 30 + Math.max(0, Math.min(D, k)) / D * 280;
    let h = K.t(170, 22, v.t, 'ta') + K.l(30, 96, 310, 96, 'lm') + K.t(30, 150, 'km 0', 's tm') + K.t(310, 150, `km ${D}`, 's tm');
    h += K.c(X(v.pa), 88, 8, 'fA') + K.t(X(v.pa), 66, `${na} ${ent(v.pa)}`, 's ta');
    h += K.c(X(v.pb), 104, 8, 'fG') + K.t(X(v.pb), 130, `${nb} ${ent(v.pb)}`, 's tg');
    return h + K.t(170, 178, v.r, 'b');
  };
  const moto = (v, K) => {
    const X = k => 30 + k / 150 * 280;
    let h = K.t(170, 24, v.t, 'ta') + K.l(30, 86, 310, 86, 'lm');
    for (let k = 0; k <= 150; k += 50) h += K.l(X(k), 80, X(k), 92, 'lm') + K.t(X(k), 112, `${k} km`, 's tm');
    h += K.l(X(0), 86, X(v.x), 86, 'la gr') + K.c(X(v.x), 70, 9, 'fA') + K.f(clip(v.x / 50), K.t(X(v.x), 52, `${dec(v.x / 50)} h`, 's ta'));
    return h + caja(K, 40, 128, 260, 32, v.a, 'fc') + K.t(170, 182, v.r, 'tg');
  };
  const cabe = (v, K) => {
    const u = 300 / 140;
    let h = K.t(170, 22, v.t, 'ta') + K.r(20, 40, 140 * u, 36, 'fc', 4);
    h += K.f(v.a, K.r(20, 40, 80 * u, 36, 'fa', 4) + K.t(20 + 40 * u, 63, 'un 80', 's'));
    for (let i = 0; i < 3; i++) h += K.f(v.c, K.r(20 + (80 + i * 20) * u, 40, 20 * u, 36, 'fg', 3) + K.t(20 + (90 + i * 20) * u, 63, '20', 's'));
    h += K.f(v.b * (1 - clip(v.c)), K.r(20 + 80 * u, 40, 60 * u, 36, 'fg', 3) + K.t(20 + 110 * u, 63, 'sobran 60', 's'));
    h += K.t(20, 96, '0', 's tm', 'start') + K.t(320, 96, '140', 's tm', 'end');
    return h + caja(K, 40, 108, 260, 32, v.m, 'fc') + K.t(170, 170, v.r, 'tg');
  };
  const viajes = (v, K) => {
    let h = K.t(130, 24, 'km', 's tm') + K.t(210, 24, 'km/h', 's tm') + K.t(290, 24, 'horas', 's tm');
    [['moto', ['125', '50', '2.5'], 0, v.a], ['a pie', ['14', '4', '3.5'], 2, v.b], ['bus', ['260', '65', '4'], 1, v.c]].forEach(([n, d, falta, ver], i) => {
      const y = 36 + i * 42;
      h += K.t(44, y + 22, n, 's');
      d.forEach((s, j) => { const hueco = j === falta && ver < 0.5; h += caja(K, 94 + j * 80, y, 72, 34, hueco ? '¿?' : s, j === falta ? (hueco ? 'fn d' : 'fo') : 'fc'); });
    });
    return h + K.t(170, 188, v.r, 'tg');
  };
  const media = (v, K) => {
    let h = K.t(170, 20, 'dos tramos iguales', 'ta') + K.r(20, 32, 149, 28, 'fa', 4) + K.r(171, 32, 149, 28, 'fg', 4) + K.t(94, 51, '180 km a 90', 's') + K.t(245, 51, '180 km a 45', 's');
    h += K.t(170, 84, 'el tiempo de cada tramo', 's tm') + K.r(20, 94, 300, 30, 'fn d', 4);
    h += K.f(v.a, K.r(20, 94, 99, 30, 'fa', 4) + K.t(69, 114, '2 h', 'b')) + K.f(v.b, K.r(121, 94, 199, 30, 'fg', 4) + K.t(220, 114, '4 h', 'b'));
    return h + K.t(170, 152, v.m, 'b') + K.t(170, 180, v.r, 'tg');
  };

  xpDetalla('icf-ma-proporcion-4', {
    antes: [
      ['Desde cero: distancia, tiempo y «por»',
        mira('Empecemos desde cero: la **distancia** es cuánto camino hay y el **tiempo**, cuánto se demora. Sigamos una moto.',
          moto, { x: 0, t: 'la moto sale', a: 'km: kilómetro   h: hora', r: '' }, 192, [
            ['La distancia se mide en kilómetros, km: unas diez cuadras cada uno.', {}],
            ['El tiempo se mide en horas, h. Aquí la moto avanza 50 km en una.', { x: 50, t: 'pasó 1 hora', a: '50 km en 1 h' }],
            ['Si sigue igual, en 2 horas lleva dos veces 50: son 100 km.', { x: 100, t: 'pasaron 2 horas', a: '2 · 50 = 100' }, '$2 \\cdot 50 = 100$'],
            ['En 3 horas lleva 150 km. Cada hora agrega lo mismo.', { x: 150, t: 'pasaron 3 horas', a: '3 · 50 = 150' }, '$3 \\cdot 50 = 150$'],
            ['Se escribe 50 km/h. La raya / se lee «por cada».', { a: '50 km/h', r: '50 kilómetros por cada hora' }],
            ['Esa rapidez se llama velocidad. Con más velocidad avanzas más en cada hora.', { r: 'velocidad: km por cada hora' }],
          ], 'La velocidad dice cuántos kilómetros se avanzan en cada hora; se escribe km/h.'),
        casillas('Una lancha va a **40 km/h**. ¿Cuánto lleva recorrido?',
          [['en 1 hora, en km', '40'], ['en 3 horas, en km', '120'], ['en 5 horas, en km', '200']], ['40', '43', '120', '200', '45'],
          'Cada hora suma otra vez la misma distancia.', '40, luego 3 · 40 = 120 y 5 · 40 = 200 km.')],
    ],
    previo: {
      'Distancia, velocidad y tiempo': [['Antes: divisiones que no son exactas',
        mira('Los tiempos no siempre salen enteros. Veamos **140 ÷ 80**: cuántas veces cabe 80 en 140.',
          cabe, { a: 0, b: 0, c: 0, t: '140 ÷ 80', m: '¿cuántas veces cabe 80?', r: '' }, 186, [
            ['El 80 cabe una vez completa dentro de 140.', { a: 1, m: 'una vez, y sobra' }],
            ['Sobran 60. No alcanzan para otro 80 entero.', { b: 1, m: '140 − 80 = 60' }, '$140 - 80 = 60$'],
            ['El 80 se parte en 4 cuartos de 20. En los 60 hay tres.', { c: 1, m: '60 son 3 cuartos de 80' }, '$60 \\div 20 = 3$'],
            ['Tres cuartos se escribe 0.75. El resultado es 1.75.', { m: '140 ÷ 80 = 1.75', r: '1 vez y 3 cuartos' }, '$140 \\div 80 = 1.75$'],
            ['Si fueran horas, 1.75 h es 1 hora y 45 minutos.', { r: '0.75 h son 45 minutos' }, '$\\tfrac{3}{4} \\text{ de } 60 = 45$'],
          ], 'Lo que sobra se escribe como parte del divisor: la mitad es .5, un cuarto .25 y tres cuartos .75.'),
        casillas('Divide y escribe lo que sobra como parte con punto.',
          [['90 ÷ 60', '1.5'], ['110 ÷ 40', '2.75']], ['1.5', '1.3', '2.75', '2.3', '2.5'],
          'Mira cuántas veces cabe completo y qué parte del divisor es lo que sobra.', '90 ÷ 60 es 1 y medio; 110 ÷ 40 es 2 y tres cuartos.')]],
    },
    luego: {
      'Distancia, velocidad y tiempo': [['Paso a paso: el dato que falta',
        mira('Un viaje tiene **distancia, velocidad y tiempo**. Con dos datos se halla el tercero, y la operación cambia.',
          viajes, { a: 0, b: 0, c: 0, r: 'tres viajes con un hueco' }, 196, [
            ['Distancia es velocidad por tiempo. A la moto le falta la distancia.', { r: 'moto: falta la distancia' }],
            ['Haz 50 · 2.5: dos veces 50 y media vez 50. Son 125 km.', { a: 1, r: '100 + 25 = 125' }, '$50 \\cdot 2.5 = 125$'],
            ['A quien va a pie le falta el tiempo: distancia entre velocidad.', { r: 'tiempo: 14 ÷ 4' }],
            ['El 4 cabe 3 veces en 14 y sobra la mitad de 4: 3.5 horas.', { b: 1, r: '14 ÷ 4 = 3.5' }, '$14 \\div 4 = 3.5$'],
            ['Al bus le falta la velocidad: distancia entre tiempo.', { r: 'velocidad: 260 ÷ 4' }],
            ['260 ÷ 4 son 65 km/h. Comprueba: 65 · 4 = 260.', { c: 1, r: '260 ÷ 4 = 65' }, '$260 \\div 4 = 65$'],
          ], 'Distancia: velocidad por tiempo. Tiempo: distancia entre velocidad. Velocidad: distancia entre tiempo.'),
        casillas('Completa el dato que falta en cada viaje.',
          [['80 km/h por 1.5 h: km', '120'], ['48 km a 12 km/h: horas', '4'], ['150 km en 2 h: km/h', '75']], ['120', '95', '4', '36', '75', '300'],
          'Fíjate en qué dato falta: uno se multiplica, los otros dos se dividen.', '80 · 1.5 = 120; 48 ÷ 12 = 4; 150 ÷ 2 = 75.')],
      ['Paso a paso: la velocidad media',
        mira('La **velocidad media** es **toda** la distancia entre **todo** el tiempo. Un viaje: 180 km a 90 km/h y 180 km a 45 km/h.',
          media, { a: 0, b: 0, m: '', r: '' }, 192, [
            ['Los dos tramos miden lo mismo, pero no duran lo mismo.', {}],
            ['Primero: 180 km a 90 por hora son 2 horas.', { a: 1, m: '180 ÷ 90 = 2' }, '$180 \\div 90 = 2$'],
            ['Segundo: 180 km a 45 por hora son 4 horas.', { b: 1, m: '180 ÷ 45 = 4' }, '$180 \\div 45 = 4$'],
            ['En total son 360 km y 6 horas.', { m: '360 km en 6 h' }, '$2 + 4 = 6$'],
            ['La velocidad media es 360 ÷ 6: 60 km/h.', { m: '360 ÷ 6 = 60', r: 'media: 60 km/h' }, '$360 \\div 6 = 60$'],
            ['La mitad entre 90 y 45 sería 67.5, y está mal: vas lento más rato.', { r: 'no es 67.5' }],
          ], 'Velocidad media: suma las distancias, suma los tiempos y divide una suma entre la otra.'),
        casillas('Dos tramos de **240** km: uno a **80** km/h y otro a **120** km/h.',
          [['horas del primero', '3'], ['horas del segundo', '2'], ['velocidad media', '96']], ['3', '2', '96', '100', '5', '4'],
          'Halla el tiempo de cada tramo. Después usa los 480 km completos.', '3 + 2 = 5 horas y 480 ÷ 5 = 96 km/h.')]],
      'Juntos o detrás': [['Paso a paso: dos que se acercan',
        mira('Dos buses salen al tiempo desde las dos puntas de una vía de **270 km**: uno a **50** y otro a **40** km/h.',
          via(270, 'bus A', 'bus B'), { pa: 0, pb: 270, t: 'salida', r: '' }, 190, [
            ['Al comienzo están separados por toda la vía: 270 km.', { r: 'distancia: 270 km' }],
            ['En 1 hora el bus A avanza 50 y el bus B avanza 40.', { pa: 50, pb: 230, t: 'pasó 1 hora' }],
            ['La separación bajó 90 km: las velocidades se suman.', { r: '50 + 40 = 90 por hora' }, '$50 + 40 = 90$'],
            ['A las 2 horas ya acortaron 180 km y faltan 90.', { pa: 100, pb: 190, t: 'pasaron 2 horas', r: '270 − 180 = 90' }, '$270 - 180 = 90$'],
            ['A las 3 horas se juntan: los dos van en el km 150.', { pa: 150, pb: 150, t: 'pasaron 3 horas', r: '¡se encuentran!' }],
            ['Directo: la vía entre lo que acortan cada hora.', { r: '270 ÷ 90 = 3 horas' }, '$270 \\div 90 = 3$'],
          ], 'De frente: suma las velocidades y divide la separación entre esa suma.'),
        xpHaz('dibujo', 'Vía de **350 km**: salen de frente a **60** y **40** km/h. Mueve el reloj hasta el **encuentro**.',
          { dib: (v, K) => via(350, 'A', 'B')({ pa: 60 * v.t, pb: 350 - 40 * v.t, t: `reloj: ${dec(v.t)} h`, r: '' }, K), v: { t: 0 }, metas: { t: 3.5 }, alto: 232,
            manijas: [{ k: 't', min: 0, max: 5, paso: 0.5, et: 'horas' }], pista: 'Suma las velocidades y reparte los 350 km.' },
          '60 + 40 = 100 por hora y 350 ÷ 100 = 3.5 horas.')],
      ['Paso a paso: uno persigue a otro',
        mira('Un camión lleva **50 km** de **ventaja** y va a **50** km/h. Un carro sale tras él a **70** km/h.',
          via(250, 'carro', 'camión'), { pa: 0, pb: 50, t: 'la ventaja es 50 km', r: '' }, 190, [
            ['Ventaja es lo que el de adelante ya tiene recorrido de más.', { r: '50 − 0 = 50 km' }],
            ['En 1 hora el carro avanza 70 y el camión 50.', { pa: 70, pb: 100, t: 'pasó 1 hora' }],
            ['Ahora los separan 30 km. Se descontaron 20: las velocidades se restan.', { r: '70 − 50 = 20 por hora' }, '$70 - 50 = 20$'],
            ['A las 2 horas solo quedan 10 km de diferencia.', { pa: 140, pb: 150, t: 'pasaron 2 horas', r: '150 − 140 = 10' }],
            ['Se necesitan 50 ÷ 20, que son 2.5 horas.', { pa: 175, pb: 175, t: 'a las 2.5 horas', r: '50 ÷ 20 = 2.5' }, '$50 \\div 20 = 2.5$'],
            ['Los dos están en el km 175: lo alcanzó.', { r: '70 · 2.5 = 175' }, '$70 \\cdot 2.5 = 175$'],
          ], 'Detrás: resta las velocidades y divide la ventaja entre esa resta.'),
        xpHaz('dibujo', 'Hay **120 km** de ventaja. El de adelante va a **65** km/h y el de atrás a **95**. Pon el reloj cuando **lo alcanza**.',
          { dib: (v, K) => via(600, 'atrás', 'adelante')({ pa: 95 * v.t, pb: 120 + 65 * v.t, t: `reloj: ${dec(v.t)} h`, r: '' }, K), v: { t: 0 }, metas: { t: 4 }, alto: 232,
            manijas: [{ k: 't', min: 0, max: 5, paso: 0.5, et: 'horas' }], pista: 'Calcula cuántos kilómetros descuenta cada hora.' },
          '95 − 65 = 30 por hora y 120 ÷ 30 = 4 horas.')],
      ['Paso a paso: salir más tarde',
        mira('Un camión sale a **50** km/h. **Tres horas después** sale un carro por la misma vía a **80** km/h.',
          via(450, 'carro', 'camión'), { pa: 0, pb: 0, t: 'sale el camión', r: '' }, 190, [
            ['Aquí no dan la ventaja: toca calcularla.', {}],
            ['Mientras el carro espera, el camión anda solo 3 horas.', { pb: 150, t: 'pasan 3 horas', r: '3 · 50 = 150 km' }, '$3 \\cdot 50 = 150$'],
            ['Esos 150 km son la ventaja cuando arranca el carro.', { t: 'sale el carro', r: 'ventaja: 150 km' }],
            ['Desde ahí se descuentan 30 km cada hora.', { r: '80 − 50 = 30' }, '$80 - 50 = 30$'],
            ['El carro tarda 150 ÷ 30: son 5 horas en alcanzarlo.', { pa: 400, pb: 400, t: '5 horas después', r: '150 ÷ 30 = 5' }, '$150 \\div 30 = 5$'],
            ['Ojo: son 5 horas del carro. El camión lleva 8 andando.', { r: '3 + 5 = 8' }, '$3 + 5 = 8$'],
          ], 'Primero halla la ventaja: velocidad del primero por las horas que salió antes. Luego divide entre la resta.'),
        casillas('Una bicicleta sale a **18** km/h. **3 horas después** sale una moto a **45** km/h.',
          [['ventaja, en km', '54'], ['descuenta cada hora', '27'], ['horas de la moto', '2']], ['54', '135', '27', '63', '2', '5'],
          'La ventaja sale de lo que avanzó la bicicleta sola.', '3 · 18 = 54; 45 − 18 = 27; 54 ÷ 27 = 2 horas.')]],
      'Más difícil: cambiar las dos unidades': [['Paso a paso: comprar con otra moneda',
        mira('El **euro** es una moneda de Europa. Supón que uno vale **4 500** pesos. ¿Con **300** euros alcanza para algo de **1 200 000**?',
          tablero([['en pesos', '300 · 4 500'], ['son', '1 350 000'], ['¿alcanza?', 'sí: es más', 'fo'], ['sobran', '150 000', 'fg']]),
          { f: 0, t: '1 euro → 4 500 pesos', r: '' }, 232, [
            ['La tasa de cambio dice cuántos pesos vale una moneda extranjera.', { r: 'tasa: pesos por cada euro' }],
            ['Para pasar a pesos se multiplica la cantidad por la tasa.', { f: 1 }, '$300 \\cdot 4\\,500$'],
            ['Haz 3 · 4 500 = 13 500 y agrega dos ceros.', { f: 2 }, '$300 \\cdot 4\\,500 = 1\\,350\\,000$'],
            ['Compara con el precio: 1 350 000 es más que 1 200 000.', { f: 3 }],
            ['Lo que sobra es la resta de los dos valores en pesos.', { f: 4, r: '1 350 000 − 1 200 000' }, '$1\\,350\\,000 - 1\\,200\\,000 = 150\\,000$'],
          ], 'Pasa todo a la misma moneda multiplicando por la tasa; después compara y resta.'),
        casillas('Supón que un dólar vale **4 100** pesos. Tienes **200** dólares y algo cuesta **700 000** pesos.',
          [['tus dólares en pesos', '820 000'], ['¿alcanza?', 'sí'], ['pesos que sobran', '120 000']], ['820 000', '82 000', 'sí', 'no', '120 000', '12 000'],
          'Primero multiplica por la tasa. Solo se comparan pesos con pesos.', '200 · 4 100 = 820 000, y sobran 120 000.')],
      ['Paso a paso: horas con minutos',
        mira('Un trote de **14** km dura **1 hora y 45 minutos**. ¿A qué velocidad media fue?',
          tablero([['minutos', '45 ÷ 60 = 0.75'], ['tiempo', '1 + 0.75 = 1.75'], ['sin punto', '1 400 ÷ 175'], ['velocidad', '8 km/h', 'fo']]),
          { f: 0, t: '14 km en 1 h 45 min', r: '' }, 232, [
            ['Antes de dividir, el tiempo debe quedar todo en horas.', { r: 'minutos → horas' }],
            ['45 minutos de los 60 de una hora son 0.75 horas.', { f: 1 }, '$45 \\div 60 = 0.75$'],
            ['Se suma la hora completa: el viaje duró 1.75 horas.', { f: 2 }, '$1 + 0.75 = 1.75$'],
            ['Para 14 ÷ 1.75 multiplica los dos números por 100.', { f: 3, r: 'los dos por 100' }, '$14 \\div 1.75 = 1\\,400 \\div 175$'],
            ['175 cabe 8 veces en 1 400: la velocidad es 8 km/h.', { f: 4, r: '8 · 175 = 1 400' }, '$1\\,400 \\div 175 = 8$'],
          ], 'Pasa los minutos a horas dividiendo entre 60, suma las horas y solo entonces divide.'),
        casillas('Una caminata de **9** km dura **2 horas y 15 minutos**.',
          [['15 min en horas', '0.25'], ['tiempo total en horas', '2.25'], ['velocidad en km/h', '4']], ['0.25', '0.15', '2.25', '2.15', '4', '5'],
          'Divide los minutos entre 60. Para la última cuenta, multiplica los dos números por 100.', '15 ÷ 60 = 0.25; 900 ÷ 225 = 4 km/h.')],
      ['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con tasas y velocidades.',
          errores, { m1: '30 min = 0.30 h', b1: '30 min = 0.5 h', f1: 0, m2: 'tiempo: vel. ÷ km', b2: 'tiempo: km ÷ vel.', f2: 0, m3: 'media: sumar y ÷ 2', b3: 'media: km ÷ horas', f3: 0, m4: 'de frente: restar', b4: 'de frente: sumar', f4: 0 }, 196, [
            ['Error 1: pegar los minutos tras el punto. Media hora es 0.5.', { f1: 1 }, '$30 \\div 60 = 0.5$'],
            ['Error 2: dividir al revés. El tiempo es distancia entre velocidad.', { f2: 1 }],
            ['Error 3: promediar las velocidades. Usa distancia total y tiempo total.', { f3: 1 }],
            ['Error 4: restar cuando van de frente. Se acercan sumando.', { f4: 1 }],
            ['Solo cuando uno persigue al otro las velocidades se restan.', {}],
            ['Revisa siempre las unidades: km/h pide el tiempo en horas, no en minutos.', {}],
          ], 'Minutos entre 60, tiempo es distancia entre velocidad, la media usa totales y de frente se suma.'),
        casillas('Resuelve sin caer en las trampas.',
          [['2 h 30 min en horas', '2.5'], ['de frente a 30 y 45: acercan', '75'], ['uno de 45 persigue a uno de 30: descuenta', '15']], ['2.5', '2.3', '75', '37', '15', '90'],
          'Piensa en cada caso si las velocidades ayudan juntas o una compite con la otra.', '2.5 horas; 30 + 45 = 75; 45 − 30 = 15.')]],
    },
    practica: {
      'Paso a paso: el dato que falta': ['tres-viajes'],
      'Paso a paso: la velocidad media': ['media-viaje'],
      'Paso a paso: dos que se acercan': ['reloj-encuentro'],
      'Paso a paso: uno persigue a otro': ['reloj-caza'],
      'Paso a paso: salir más tarde': ['sale-despues'],
      'Paso a paso: comprar con otra moneda': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Tasas, tiempos con punto, el dato que falta, velocidad media, encuentros, persecuciones y cambio de moneda.',
  });
}
;
//#archivo js/explora-det-icf-sc-economia.js
// Lecciones muy detalladas del mundo «icf-sc-economia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-fuentes.js
// Lecciones muy detalladas del mundo «icf-sc-fuentes» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-geografia.js
// Lecciones muy detalladas del mundo «icf-sc-geografia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-historia.js
// Lecciones muy detalladas del mundo «icf-sc-historia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-modelos.js
// Lecciones muy detalladas del mundo «icf-sc-modelos» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-mundo.js
// Lecciones muy detalladas del mundo «icf-sc-mundo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-participacion.js
// Lecciones muy detalladas del mundo «icf-sc-participacion» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-perspectivas.js
// Lecciones muy detalladas del mundo «icf-sc-perspectivas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-sc-sistemico.js
// Lecciones muy detalladas del mundo «icf-sc-sistemico» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-ag.js
// Lecciones muy detalladas del mundo «pu-ag» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-ap.js
// Lecciones muy detalladas del mundo «pu-ap» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-ar.js
// Lecciones muy detalladas del mundo «pu-ar» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-cd.js
// Lecciones muy detalladas del mundo «pu-cd» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-cj.js
// Lecciones muy detalladas del mundo «pu-cj» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-cm.js
// Lecciones muy detalladas del mundo «pu-cm» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// pu-cm-2 «Fracciones», pu-cm-3 «Decimales y porcentajes» y pu-cm-4 «Potencias, raíces y estimación», para quien casi no sabe
// nada: antes de cada ejercicio hay un ejemplo resuelto despacio, con números que no son los del ejercicio.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas comunes
  // Barra de ancho w cortada en d partes, con las primeras n llenas.
  const tira = (K, x, y, w, h, d, n, cls = 'fa') => {
    let s = '';
    for (let i = 0; i < d; i++) s += K.r(x + i * w / d, y, w / d, h, i < n ? cls : 'fn', 2);
    return s;
  };
  // Tres errores: a la izquierda lo que está mal y a la derecha lo que está bien.
  const errores = (v, K) => {
    const fila = (y, mal, bien, f) => K.f(f, K.r(14, y - 22, 150, 34, 'ff', 8) + K.t(89, y, mal) + K.r(176, y - 22, 150, 34, 'fo', 8) + K.t(251, y, bien));
    return K.l(14, 32, 326, 32, 'ls') + K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(64, v.m1, v.b1, v.f1) + fila(116, v.m2, v.b2, v.f2) + fila(168, v.m3, v.b3, v.f3);
  };
  // Recta de marcas 0..n con una ficha en v.p que salta desde v.de; `rot` escribe la marca donde cae.
  const salto = (K, X, y, de, p, rot) => {
    let h = '';
    if (Math.abs(p - de) > 0.4) {
      const pts = [];
      for (let i = 0; i <= 20; i++) pts.push([X(de + (p - de) * i / 20), y - 10 - Math.sin(Math.PI * i / 20) * 34]);
      h += K.pl(pts, 'lg') + K.c(X(de), y, 5, 'fn');
    }
    return h + K.c(X(p), y, 8, 'fo') + (rot ? K.t(X(p), y + 44, rot, 'to') : '');
  };

  // ======================================================================================================= pu-cm-2
  // Doce galletas repartidas en v.g platos (con v.u, mal repartidas).
  const platos = (v, K) => {
    const g = Math.max(1, R(v.g)), mal = R(v.u) === 1, n = mal ? [6, 3, 3] : Array(g).fill(12 / g), m = n.length, w = (320 - (m - 1) * 10) / m;
    let h = K.t(170, 24, v.t || '', 'ta');
    n.forEach((k, i) => {
      const x = 10 + i * (w + 10), cols = m === 1 ? 6 : k === 4 ? 2 : 3, filas = Math.ceil(k / cols);
      h += K.r(x, 40, w, 76, 'fn', 14);
      for (let j = 0; j < Math.floor(k); j++) h += K.c(x + w / 2 - (cols - 1) * 11 + (j % cols) * 22, 78 - (filas - 1) * 11 + Math.floor(j / cols) * 22, 8, mal ? 'ff' : 'fg');
      h += K.t(x + w / 2, 134, `${Math.floor(k)}`, 'b');
    });
    return h + K.t(170, 164, v.r || '', 'b tg');
  };
  // Tabla de 18 cm: los cortes disparejos (u = 0) se corren hasta quedar parejos (u = 1); v.n partes tomadas.
  const tabla = (v, K) => {
    const mal = [2, 7, 9, 14, 16], c = [0, ...mal.map((x, i) => x + v.u * (3 * (i + 1) - x)), 18], X = q => 30 + q * 280 / 18;
    let h = K.t(170, 24, v.t || '', 'ta');
    for (let i = 0; i < 6; i++) {
      h += K.r(X(c[i]), 46, X(c[i + 1]) - X(c[i]), 40, i < R(v.n) ? 'fa' : 'fn', 3);
      h += K.t((X(c[i]) + X(c[i + 1])) / 2, 106, `${R(c[i + 1] - c[i])}`, 's');
    }
    return h + K.cota(30, 120, 310, 120, 'toda la tabla: 18 cm') + K.t(170, 164, v.r || '', 'b tg');
  };
  // Múltiplos de 4 y de 6: el primero que se repite es 12.
  const multiplos = (v, K) => {
    let h = K.t(170, 22, v.t || '', 'ta');
    [[4, R(v.a), 36], [6, R(v.b), 82]].forEach(([k, n, y]) => {
      h += K.t(12, y + 20, `de ${k}`, 's tm', 'start');
      for (let i = 0; i < n; i++) h += K.r(55 + i * 44, y, 38, 30, R(v.m) && k * (i + 1) === 12 ? 'fg' : 'fa', 7) + K.t(74 + i * 44, y + 20, `${k * (i + 1)}`);
    });
    return h + K.t(95, 142, v.i || '', 'b') + K.t(245, 142, v.d || '', 'b') + K.t(170, 170, v.r || '', 's tm');
  };
  // Recta de 0.2 a 0.4 para meterse entre 1/4 y 1/3.
  const entre = (v, K) => {
    const X = q => 30 + (q - 0.2) * 1400, a = X(0.25), b = X(1 / 3), s = R(v.s);
    let h = K.t(170, 24, v.t || '', 'ta') + K.l(30, 90, 310, 90, 'lm') + K.l(a, 90, b, 90, 'lg gr');
    [[a, '1/4'], [b, '1/3']].forEach(([x, t]) => { h += K.l(x, 80, x, 100) + K.t(x, 70, t, 'b'); });
    if (s === 1) h += K.t(a, 122, '3/12', 's') + K.t(b, 122, '4/12', 's');
    if (s === 2) h += K.t(a, 122, '6/24', 's') + K.t(b, 122, '8/24', 's') + K.c(X(7 / 24), 90, 7, 'fo') + K.t(X(7 / 24), 122, '7/24', 'to');
    if (R(v.p)) h += K.c(X(2 / 7), 90, 7, 'fo') + K.t(X(2 / 7), 122, '2/7', 'to');
    return h + K.t(170, 158, v.r || '', 'b tg');
  };
  // Barra de 16 partes que se llena con pedazos hasta la marca de 13/16.
  const pedazosF = (v, K) => {
    const X = q => 26 + q * 18, a = R(v.a), b = R(v.b), c = R(v.c);
    let h = K.t(170, 20, v.t || '', 'ta') + tira(K, 26, 60, 288, 40, 16, 0);
    for (let i = 0; i < a; i++) h += K.r(X(i), 60, 18, 40, 'fa', 2);
    for (let i = 0; i < b; i++) h += K.r(X(8 + i), 60, 18, 40, 'fg', 2);
    for (let i = 0; i < c; i++) h += K.r(X(12 + i), 60, 18, 40, 'fo', 2);
    if (a === 8) h += K.t(X(4), 85, '1/2', 'b');
    if (b === 4) h += K.t(X(10), 85, '1/4', 'b');
    if (c === 1) h += K.t(X(12.5), 124, '1/16', 'to');
    return h + K.l(X(13), 48, X(13), 110, 'lf gr') + K.t(X(13), 40, '13/16', 'tf') + K.t(170, 156, v.r || '', 'b tg');
  };
  // Jarra antes (7/9) y ahora (1/3, que se corta en novenos con v.k = 3).
  const jarra = (v, K) => {
    const k = Math.max(1, R(v.k)), g = R(v.g);
    let h = K.t(40, 34, 'antes: 7/9', 's', 'start') + tira(K, 40, 42, 260, 30, 9, 7);
    if (g) for (let i = 3; i < 7; i++) h += K.r(40 + i * 260 / 9, 42, 260 / 9, 30, 'ff', 2);
    h += K.t(40, 98, k === 3 ? 'ahora: 3/9' : 'ahora: 1/3', 's', 'start') + tira(K, 40, 106, 260, 30, 3 * k, k, 'fg');
    return h + K.l(40 + 260 / 3, 36, 40 + 260 / 3, 142, 'lm d') + K.t(170, 168, v.r || '', 'b tg');
  };
  // Recta en doceavos, de 0 a 18/12.
  const doceavos = (v, K) => {
    const X = k => 22 + k * 16.4;
    let h = K.t(170, 22, v.t || '', 'ta') + K.l(22, 100, X(18), 100, 'lm');
    for (let k = 0; k <= 18; k++) h += K.l(X(k), 95, X(k), 105, k % 6 ? 'lm' : '');
    [[0, '0'], [6, '1/2'], [12, '1'], [18, '3/2']].forEach(([k, t]) => { h += K.t(X(k), 124, t, 's tm'); });
    return h + salto(K, X, 100, v.de, v.p, `${R(v.p)}/12`) + K.t(170, 176, v.r || '', 'b tg');
  };
  // Un grupo en 9 partes iguales: 4 de ellas son 24 personas.
  const grupo = (v, K) => {
    const val = R(v.val), X = i => 26 + i * 32;
    let h = K.t(170, 20, v.t || '', 'ta') + K.l(28, 58, 152, 58, 'lg') + K.l(28, 54, 28, 64, 'lg') + K.l(152, 54, 152, 64, 'lg') + K.t(90, 48, '24 personas', 'tg');
    for (let i = 0; i < 9; i++) {
      h += K.r(X(i), 68, 32, 38, i < 4 ? 'fa' : 'fn', 2);
      if (val === 2 || (val === 1 && i < 4)) h += K.t(X(i) + 16, 93, '6', 'b');
    }
    return h + K.cota(26, 116, 314, 116, val === 2 ? 'total: 54 personas' : '¿cuántas en total?') + K.t(170, 160, v.r || '', 'b tg');
  };
  // Terreno de 20 lotes: v.s columnas sembradas; v.m marca primero lo sembrado y después su cuarta parte.
  const terreno = (v, K) => {
    const s = R(v.s), m = R(v.m);
    let h = K.t(170, 22, v.t || '', 'ta');
    for (let f = 0; f < 4; f++) for (let c = 0; c < 5; c++) h += K.r(80 + c * 36 + 1, 34 + f * 28 + 1, 34, 26, c < s ? (m >= 2 && f === 3 ? 'fg' : 'fa') : 'fn', 4);
    if (m >= 1) h += K.l(79, 33, 224, 33, 'lg gr') + K.l(224, 33, 224, 147, 'lg gr') + K.l(224, 147, 79, 147, 'lg gr') + K.l(79, 147, 79, 33, 'lg gr');
    return h + K.t(170, 174, v.r || '', 'b tg');
  };
  // Producto de fracciones escrito en grande, con los números que se tachan (v.k).
  const tachar = (v, K) => {
    const m = R(v.m), k = R(v.k), res = R(v.res);
    const fr = (x, n, d, tn, td, cls = '') => K.t(x, 70, n, `b ${cls}`) + K.l(x - 14, 80, x + 14, 80) + K.t(x, 102, d, `b ${cls}`)
      + (tn ? K.l(x - 11, 72, x + 11, 54, 'lf gr') : '') + (td ? K.l(x - 11, 104, x + 11, 86, 'lf gr') : '');
    const op = (x, s) => K.t(x, 86, s, 'b');
    let h = K.t(170, 24, v.t || '', 'ta');
    if (m === 0) {
      h += fr(52, '2', '3', 0, k) + op(88, '·') + fr(124, '3', '7', k, 0);
      if (res >= 1) h += op(162, '=') + fr(200, '6', '21', 0, 0);
      if (res >= 2) h += op(240, '=') + fr(282, '2', '7', 0, 0, 'to');
    } else {
      h += fr(34, '3', '4', 0, k) + op(66, '·') + fr(98, '4', '5', k, k) + op(130, '·') + fr(162, '5', '9', k, 0);
      if (res >= 1) h += op(198, '=') + fr(232, '3', '9', 0, 0);
      if (res >= 2) h += op(268, '=') + fr(304, '1', '3', 0, 0, 'to');
    }
    return h + K.t(170, 142, v.r || '', 'tg');
  };
  // Coro de 20 personas: tres filas de la ciudad y una de veredas; en verde, quienes cantan en la tarde.
  const coro = (v, K) => {
    const a = R(v.a), b = R(v.b);
    let h = K.t(160, 22, v.t || '', 'ta');
    for (let f = 0; f < 4; f++) for (let c = 0; c < 5; c++) {
      const canta = f < 3 ? a && c < 2 : b && c < 3;
      h += K.r(60 + c * 40 + 1, 34 + f * 26 + 1, 38, 24, canta ? 'fo' : f < 3 ? 'fa' : 'fg', 4);
    }
    return h + K.t(300, 78, 'ciudad', 's ta') + K.t(300, 130, 'veredas', 's tg') + K.t(170, 166, v.r || '', 'b tg');
  };

  xpDetalla('pu-cm-2', {
    antes: [
      ['Desde cero: repartir en partes iguales',
        xpMira('dibujo', 'Empecemos desde cero. Antes de hablar de fracciones, veamos qué es **repartir** en partes iguales.', { dib: platos, v: { g: 1, u: 0, t: '', r: '' }, alto: 180 }, [
          ['Un entero es una cosa completa. Aquí, un paquete con 12 galletas.', { g: 1, t: 'el entero: 12 galletas' }],
          ['Repartir es separarlo en grupos. Entre 2 personas, cada una recibe 6.', { g: 2, t: 'entre 2 personas', r: '12 ÷ 2 = 6' }],
          ['El signo ÷ se lee «entre»: doce entre dos es igual a seis.', { r: '12 ÷ 2 = 6' }],
          ['Entre 3 personas, a cada una le tocan menos: 4 galletas.', { g: 3, t: 'entre 3 personas', r: '12 ÷ 3 = 4' }],
          ['El punto · significa «por». Al revés: 3 platos de 4 son 3 · 4 = 12.', { r: '3 · 4 = 12' }],
          ['Ojo: esto es repartir, pero no en partes iguales. A uno le tocaron 6 y a otros 3.', { u: 1, t: 'mal repartido', r: 'partes distintas' }],
        ], 'Repartir en partes iguales es dividir (÷): a todos les toca lo mismo.'),
        xpHaz('casillas', 'Reparte en partes iguales. ¿Cuánto le toca a cada uno?',
          { filas: [{ tex: '$18 \\div 3$', r: '6' }, { tex: '$28 \\div 4$', r: '7' }], fichas: ['6', '15', '7', '24', '9'], pista: 'Busca qué número, repetido 3 o 4 veces, da el total.' },
          '$18 \\div 3 = 6$ porque $3 \\cdot 6 = 18$, y $28 \\div 4 = 7$ porque $4 \\cdot 7 = 28$.'),
        xpMira('barras', 'Cada parte de un entero tiene **nombre**, según en cuántas partes iguales se corta. Escúchalos.', {}, [
          ['Cortado en 2 partes iguales, cada parte es un medio.', { barras: [{ n: 1, d: 2 }] }, '$\\tfrac12 \\text{: un medio}$'],
          ['Cortado en 3, cada parte es un tercio.', { barras: [{ n: 1, d: 3 }] }, '$\\tfrac13 \\text{: un tercio}$'],
          ['En 4, un cuarto. En 5, un quinto. En 6, un sexto.', { barras: [{ n: 1, d: 5 }] }, '$\\tfrac15 \\text{: un quinto}$'],
          ['Después vienen séptimo, octavo, noveno y décimo.', { barras: [{ n: 1, d: 10 }] }, '$\\tfrac{1}{10} \\text{: un décimo}$'],
          ['«Dos quintos»: arriba va el 2, las partes que tomas; abajo, el 5, en cuántas se cortó.', { barras: [{ n: 2, d: 5 }] }, '$\\tfrac25 \\text{: dos quintos}$'],
          ['Desde 11 partes se agrega «avos»: onceavos, doceavos, quinceavos.', { barras: [{ n: 5, d: 12 }] }, '$\\tfrac{5}{12} \\text{: cinco doceavos}$'],
        ], 'El nombre de la fracción dice cuántas partes se toman y en cuántas se cortó el entero.'),
        xpHaz('casillas', 'Escribe con números cada fracción que está en palabras.',
          { filas: [{ tex: '$\\text{dos tercios}$', r: '2/3' }, { tex: '$\\text{tres cuartos}$', r: '3/4' }, { tex: '$\\text{siete décimos}$', r: '7/10' }], fichas: ['2/3', '3/2', '3/4', '4/3', '7/10', '10/7'], pista: 'Primero va el número de partes que se toman; abajo, en cuántas se cortó.' },
          'Arriba, las partes que se toman; abajo, las partes en que se cortó el entero.')],
    ],
    previo: {
      'Comparar y sumar': [['Desde cero: el mismo denominador',
        xpMira('dibujo', 'Para juntar cuartos con sextos hace falta un corte que sirva a los dos. Para hallarlo usamos **múltiplos**.', { dib: multiplos, v: { a: 0, b: 0, m: 0, t: '', i: '', d: '', r: '' }, alto: 184 }, [
          ['Un múltiplo de 4 sale al multiplicar 4 por 1, por 2, por 3, y así.', { a: 6, t: 'múltiplos' }],
          ['Los múltiplos de 6 se hacen igual: 6, 12, 18, 24 y siguen.', { b: 6 }],
          ['El 12 aparece en las dos filas. Es el primer número que se repite.', { m: 1, r: 'el más pequeño que comparten: 12' }],
          ['Por eso cuartos y sextos se pueden convertir en doceavos.', { t: 'denominador común: 12' }],
          ['Un cuarto: abajo se pasó de 4 a 12, por 3. Arriba también por 3: 3/12.', { i: '1/4 = 3/12' }],
          ['Un sexto: de 6 a 12 es por 2. Arriba también por 2: 2/12.', { d: '1/6 = 2/12', r: 'ahora son pedazos del mismo tamaño' }],
        ], 'Denominador común: un número que sea múltiplo de los dos denominadores. Arriba se multiplica por lo mismo que abajo.'),
        xpHaz('casillas', '¿Cuál es el **denominador común más pequeño** de cada pareja?',
          { filas: [{ tex: '$\\tfrac13 \\text{ y } \\tfrac15$', r: '15' }, { tex: '$\\tfrac14 \\text{ y } \\tfrac{1}{10}$', r: '20' }], fichas: ['8', '15', '14', '20', '40'], pista: 'Escribe los múltiplos del número mayor y para en el primero que también sea del otro.' },
          'Para tercios y quintos sirve 15; para cuartos y décimos, 20.')]],
    },
    luego: {
      'Partes iguales': [['Paso a paso: cortar parejo',
        xpMira('dibujo', 'Una tabla de **18 cm** tiene que quedar cortada en sextos para tomar cinco. Pero alguien marcó mal los cortes.', { dib: tabla, v: { u: 0, n: 0, t: '', r: '' }, alto: 180 }, [
          ['Los números de abajo dicen cuánto mide cada pedazo, en centímetros.', { t: 'cortes disparejos' }],
          ['Unos miden 2 cm y otros 5 cm. Así ningún pedazo es un sexto.', { r: '2 no es igual a 5' }],
          ['Sextos son 6 partes iguales. Largo de cada una: 18 entre 6, que da 3.', { r: '18 ÷ 6 = 3 cm' }],
          ['Corremos los cortes a 3, 6, 9, 12 y 15 cm. Ahora todos miden 3.', { u: 1, t: 'cortes parejos' }],
          ['Ya podemos tomar cinco sextos: cinco pedazos de la tabla.', { n: 5, t: 'tomamos 5/6' }],
          ['Cinco pedazos de 3 cm son 15 cm. Quedó sin tomar un sexto.', { r: '5 · 3 = 15 cm' }],
        ], 'Primero largo total ÷ número de partes; después se toman las partes que dice el numerador.'),
        xpHaz('casillas', 'Una cuerda de **32 cm** se corta en octavos. ¿Cuánto mide un octavo? ¿Y tres octavos?',
          { filas: [{ tex: '$\\tfrac18$', r: '4 cm' }, { tex: '$\\tfrac38$', r: '12 cm' }], fichas: ['4 cm', '8 cm', '12 cm', '28 cm', '3 cm'], pista: 'Reparte los 32 cm en 8 partes iguales y luego junta tres.' },
          '$32 \\div 8 = 4$ cm cada octavo, y tres octavos son $3 \\cdot 4 = 12$ cm.')]],
      'Fracciones equivalentes': [['Paso a paso: hallar una gemela',
        xpMira('barras', 'Piden una fracción que mida lo mismo que **6/14** pero con **más** de 14 partes. Vamos en dos pasos.', {}, [
          ['Esta es 6/14: la barra cortada en 14 partes y 6 tomadas.', { barras: [{ n: 6, d: 14, label: '6/14' }] }, '$\\tfrac{6}{14}$'],
          ['Paso 1, simplificar: 6 y 14 se pueden dividir entre 2. Queda 3/7.', { barras: [{ n: 6, d: 14, label: '6/14' }, { n: 3, d: 7, label: '3/7' }] }, '$\\tfrac{6 \\div 2}{14 \\div 2} = \\tfrac37$'],
          ['Paso 2: multiplicamos arriba y abajo de 3/7 por 3. Sale 9/21.', { barras: [{ n: 3, d: 7, label: '3/7' }, { n: 9, d: 21, label: '9/21' }] }, '$\\tfrac{3 \\cdot 3}{7 \\cdot 3} = \\tfrac{9}{21}$'],
          ['9/21 tiene 21 partes, más de 14, y termina justo donde 6/14.', { barras: [{ n: 6, d: 14, label: '6/14' }, { n: 9, d: 21, label: '9/21' }] }, '$\\tfrac{6}{14} = \\tfrac{9}{21}$'],
          ['No es la única: por 4 sale 12/28, que también vale lo mismo.', { barras: [{ n: 3, d: 7, label: '3/7' }, { n: 9, d: 21, label: '9/21' }, { n: 12, d: 28, label: '12/28' }] }, '$\\tfrac37 = \\tfrac{9}{21} = \\tfrac{12}{28}$'],
        ], 'Simplifica y después multiplica arriba y abajo por el mismo número hasta tener las partes que te piden.'),
        xpHaz('casillas', 'Simplifica la primera. A la segunda escríbela con **27 partes**.',
          { filas: [{ tex: '$\\tfrac{10}{16}$', r: '5/8' }, { tex: '$\\tfrac29$', r: '6/27' }], fichas: ['5/8', '8/10', '6/27', '2/27', '20/27'], pista: 'En la segunda, mira por cuánto hay que multiplicar el 9 para llegar a 27.' },
          '$\\tfrac{10}{16} = \\tfrac58$ dividiendo entre 2, y $\\tfrac29 = \\tfrac{6}{27}$ multiplicando por 3.')]],
      'Comparar y sumar': [
        ['Paso a paso: meterse en medio',
          xpMira('dibujo', '¿Se puede hallar una fracción **entre** 1/4 y 1/3, o sea, mayor que 1/4 y menor que 1/3? Sí. Mira cómo.', { dib: entre, v: { s: 0, p: 0, t: 'buscamos una fracción en medio', r: '' }, alto: 174 }, [
            ['En la recta, lo amarillo es la zona entre un cuarto y un tercio.', {}],
            ['En doceavos son 3/12 y 4/12. Entre 3 y 4 no cabe otro número entero.', { s: 1 }],
            ['Probemos otro corte, séptimos. El candidato es 2/7.', { s: 0, p: 1, t: 'probemos con 2/7' }],
            ['Cruzado: 2 de arriba por 4 de abajo da 8; 1 por 7 da 7. Gana 2/7.', { r: '8 y 7: 2/7 es mayor que 1/4' }],
            ['Con 1/3: 2 · 3 = 6 para 2/7 y 1 · 7 = 7 para 1/3. Gana 1/3.', { r: '6 y 7: 2/7 es menor que 1/3' }],
            ['Otro camino: partes el doble de finas. Entre 6/24 y 8/24 está 7/24.', { s: 2, p: 0, t: 'otro camino: veinticuatroavos', r: 'hay muchas respuestas' }],
          ], 'Prueba una fracción y compárala en cruz con las dos; o usa un corte más fino y escoge una de en medio.'),
          xpHaz('casillas', 'Pon en cada pareja una fracción que caiga **en medio**. Compara en cruz.',
            { filas: [{ tex: '$\\tfrac15 \\text{ y } \\tfrac14$', r: '2/9' }, { tex: '$\\tfrac23 \\text{ y } \\tfrac34$', r: '5/7' }], fichas: ['1/6', '2/9', '5/7', '4/5', '5/8'], pista: 'Prueba una ficha: debe ganarle a la primera y perder con la segunda.' },
            '$\\tfrac15 < \\tfrac29 < \\tfrac14$ y $\\tfrac23 < \\tfrac57 < \\tfrac34$.')],
        ['Paso a paso: armar con pedazos',
          xpMira('dibujo', 'Hay pedazos sueltos: 1/2, 1/3, 1/4, 1/8 y 1/16. ¿Cuáles **tres** llenan justo **13/16** de la barra?', { dib: pedazosF, v: { a: 0, b: 0, c: 0, t: 'meta: llegar a la raya roja', r: '' }, alto: 172 }, [
            ['La barra está en 16 partes. La raya roja está en la parte 13.', {}],
            ['Pasamos cada pedazo a dieciseisavos: 1/2 son 8, 1/4 son 4 y 1/8 son 2.', { r: '1/2 = 8/16   1/4 = 4/16' }],
            ['El tercio no sirve: 16 no se reparte en 3 partes enteras. Se descarta.', { r: '1/3 no cabe exacto' }],
            ['Ponemos el medio: 8 partes. Faltan 5 para llegar a 13.', { a: 8, r: 'faltan 13 − 8 = 5' }],
            ['Agregamos un cuarto: 4 partes más y vamos en 12. Falta 1.', { b: 4, r: 'faltan 5 − 4 = 1' }],
            ['El último es 1/16. En total 8 + 4 + 1 = 13 partes. ¡Justo!', { c: 1, r: '8 + 4 + 1 = 13' }],
          ], 'Pasa todos los pedazos al mismo denominador y busca los que sumen exactamente lo que pide la meta.'),
          xpHaz('fichas', 'La barra está en **18 partes**. Pon **dos** pedazos que juntos lleguen justo a 11/18.',
            { slots: [{ x: 105, y: 100, w: 70 }, { x: 235, y: 100, w: 70 }], fichas: ['1/2', '1/3', '1/9', '1/6'], alto: 130,
              fondo: K => tira(K, 26, 30, 288, 34, 18, 0) + K.l(26 + 11 * 16, 20, 26 + 11 * 16, 72, 'lf gr') + K.t(26 + 11 * 16, 14, '11/18', 'tf') + K.t(170, 106, '+', 'b'),
              cumple: q => q.flat().sort().join() === '1/2,1/9', sol: ['1/2', '1/9'], pista: 'Convierte cada pedazo a partes de 18 y busca dos que sumen 11.' },
            '$\\tfrac12 + \\tfrac19 = \\tfrac{9}{18} + \\tfrac{2}{18} = \\tfrac{11}{18}$.')],
        ['Paso a paso: restar lo gastado',
          xpMira('dibujo', 'Una jarra estaba llena hasta **7/9** y ahora marca **1/3**. ¿Qué fracción se gastó? Se resta.', { dib: jarra, v: { k: 1, g: 0, r: '' }, alto: 182 }, [
            ['Arriba, cómo estaba la jarra. Abajo, cómo quedó.', {}],
            ['Lo gastado es lo de antes menos lo de ahora: 7/9 menos 1/3.', { r: '7/9 − 1/3 = ?' }],
            ['Para restar se necesitan pedazos iguales. Cada tercio se corta en 3.', { k: 3, r: '1/3 = 3/9' }],
            ['De 7 novenos quedaron 3. En naranja están los 4 que ya no están.', { g: 1, r: '7/9 − 3/9 = 4/9' }],
            ['Comprueba sumando: lo que queda, 3/9, más lo gastado, 4/9, da 7/9.', { r: '3/9 + 4/9 = 7/9' }],
            ['Error: restar arriba y abajo da 6/6, la jarra entera. Imposible gastar tanto.', { r: 'nunca se restan los de abajo' }],
          ], 'Para restar: el mismo denominador y se restan solo los numeradores. El denominador no cambia.'),
          xpHaz('casillas', 'Pasa a partes del mismo tamaño y resta.',
            { filas: [{ tex: '$\\tfrac{9}{10} - \\tfrac12$', r: '4/10' }, { tex: '$\\tfrac45 - \\tfrac12$', r: '3/10' }], fichas: ['4/10', '3/10', '8/8', '3/3', '13/10'], pista: 'En décimos: un medio son cinco décimos y cuatro quintos son ocho.' },
            '$\\tfrac{9}{10} - \\tfrac{5}{10} = \\tfrac{4}{10}$ y $\\tfrac{8}{10} - \\tfrac{5}{10} = \\tfrac{3}{10}$.')],
        ['Paso a paso: saltar en doceavos',
          xpMira('dibujo', 'En esta recta cada marca es **un doceavo**. Sumar es saltar a la derecha y restar, a la izquierda.', { dib: doceavos, v: { de: 0, p: 0, t: '12 marcas hacen 1 entero', r: '' }, alto: 190 }, [
            ['Con 12 marcas se llega al 1. Pasado el 1 hay más de un entero.', {}],
            ['Para 1/6 + 1/4, primero a doceavos: 1/6 es 2/12 y 1/4 es 3/12.', { de: 2, p: 2, t: '1/6 + 1/4', r: '1/6 = 2/12   1/4 = 3/12' }],
            ['La ficha sale de la marca 2 y salta 3 marcas a la derecha: cae en 5.', { p: 5, r: '2/12 + 3/12 = 5/12' }],
            ['Ahora 5/6 − 1/4. Salimos de 10/12 y retrocedemos 3 marcas.', { de: 10, p: 7, t: '5/6 − 1/4', r: '10/12 − 3/12 = 7/12' }],
            ['Y 2/3 + 3/4: salimos de 8/12 y avanzamos 9 marcas.', { de: 8, p: 17, t: '2/3 + 3/4', r: '8/12 + 9/12 = 17/12' }],
            ['17/12 pasa del 1: es un entero, 12/12, y 5 doceavos más. Es correcto.', { r: '17/12 = 12/12 + 5/12' }],
          ], 'Convierte a doceavos: la primera fracción dice dónde sales y la segunda cuántas marcas saltas.'),
          xpHaz('dibujo', 'La ficha sale de 1/4, que es la marca 3. Llévala al resultado de **1/4 + 5/6**.',
            { alto: 176, v: { k: 3 }, manijas: [{ k: 'k', min: 0, max: 18, et: 'marca donde cae' }], metas: { k: 13 },
              dib: (v, K) => {
                const X = k => 22 + k * 16.4; let h = K.l(22, 56, X(18), 56, 'lm') + K.t(170, 20, '1/4 + 5/6', 'b ta');
                for (let k = 0; k <= 18; k++) h += K.l(X(k), 51, X(k), 61, k % 6 ? 'lm' : '');
                [[0, '0'], [6, '1/2'], [12, '1'], [18, '3/2']].forEach(([k, t]) => { h += K.t(X(k), 78, t, 's tm'); });
                return h + K.c(X(v.k), 56, 8, 'fo') + K.t(170, 104, `estás en ${Math.round(v.k)}/12`, 'to');
              } },
            '$\\tfrac56 = \\tfrac{10}{12}$: desde 3 saltas 10 marcas y caes en $\\tfrac{13}{12}$.')]],
      'La fracción de una cantidad': [
        ['Paso a paso: de la parte al total',
          xpMira('dibujo', 'Ahora al revés: **24 personas** son **4/9** de un grupo. ¿Cuántas personas hay en todo el grupo?', { dib: grupo, v: { val: 0, t: '', r: '' }, alto: 172 }, [
            ['El denominador 9 dice que el grupo entero son 9 partes iguales.', { t: 'el entero: 9 partes' }],
            ['El numerador 4 dice que las 24 personas ocupan 4 de esas partes.', { t: '4 partes son 24' }],
            ['Entonces en una sola parte hay 24 entre 4: son 6 personas.', { val: 1, r: '24 ÷ 4 = 6' }],
            ['Todas las partes son iguales: en cada una de las 9 hay 6.', { val: 2, t: 'las 9 partes' }],
            ['El total son 9 partes de 6, o sea 54 personas.', { r: '9 · 6 = 54' }],
            ['Comprueba: 54 entre 9 es 6, y por 4 da 24. Cuadra.', { r: '4/9 de 54 = 24' }],
          ], 'Si conoces la parte: divídela entre el numerador para hallar una parte y multiplica por el denominador.'),
          xpHaz('casillas', '¿Cuál es el **total**? Primero halla cuánto vale una sola parte.',
            { filas: [{ tex: '$18 \\text{ son } \\tfrac27$', r: '63' }, { tex: '$40 \\text{ son } \\tfrac58$', r: '64' }], fichas: ['63', '25', '64', '36', '126'], pista: 'Divide la cantidad entre el número de arriba y multiplica por el de abajo.' },
            '$18 \\div 2 = 9$ y $9 \\cdot 7 = 63$; $40 \\div 5 = 8$ y $8 \\cdot 8 = 64$.')],
        ['Paso a paso: una parte de otra',
          xpMira('dibujo', 'Un terreno tiene 20 lotes. Se siembran **4/5** y **un cuarto de lo sembrado** es papa. ¿Dónde está la papa?', { dib: terreno, v: { s: 0, m: 0, t: '20 lotes iguales', r: '' }, alto: 186 }, [
            ['El terreno está en 5 columnas de 4 lotes cada una.', {}],
            ['Sembrar 4/5 es ocupar 4 de las 5 columnas: 16 lotes.', { s: 4, t: 'sembrado: 4/5', r: '16 lotes sembrados' }],
            ['La papa es un cuarto de lo sembrado. Miramos solo esos 16, no los 20.', { m: 1, t: 'miramos solo lo sembrado' }],
            ['Un cuarto de 16 es 16 entre 4: la papa ocupa 4 lotes.', { m: 2, t: 'papa: 1/4 de lo sembrado', r: '16 ÷ 4 = 4 lotes' }],
            ['Respecto a todo el terreno son 4 de 20: 4/20, o sea 1/5.', { r: '4/20 = 1/5 del terreno' }],
            ['Atajo: «de» es multiplicar. Arriba por arriba y abajo por abajo.', { t: '«de» quiere decir por', r: '1/4 · 4/5 = 4/20' }],
          ], 'Una parte **de** otra parte se multiplica: numerador por numerador y denominador por denominador.'),
          xpHaz('rejilla', 'En este terreno de 20 lotes se siembran 3/5. Marca **la mitad de lo sembrado**.',
            { f: 4, c: 5, cumple: c => c.filter(x => x === 1).length === 6, sol: [0, 1, 2, 5, 6, 7], lee: c => `$${c.filter(x => x === 1).length} \\text{ de } 20 \\text{ lotes}$`, lleno: c => c.filter(x => x === 1).length >= 6, pista: 'Primero cuenta cuántos lotes son 3/5 de 20 y después saca su mitad.' },
            '$\\tfrac35$ de 20 son 12 lotes y la mitad es 6: $\\tfrac12 \\cdot \\tfrac35 = \\tfrac{3}{10}$.')],
        ['Paso a paso: tachar al multiplicar',
          xpMira('dibujo', 'Al multiplicar fracciones hay un atajo para no hacer cuentas grandes: **tachar** lo que se repite arriba y abajo.', { dib: tachar, v: { m: 0, k: 0, res: 0, t: '', r: '' }, alto: 156 }, [
            ['Multiplicamos arriba por arriba y abajo por abajo: sale 6/21.', { res: 1, r: '2 · 3 = 6   3 · 7 = 21' }],
            ['6/21 se simplifica entre 3 y queda 2/7.', { res: 2 }],
            ['Ese 3 estaba abajo y arriba: se podía tachar desde el comienzo.', { k: 1, t: 'un 3 arriba y un 3 abajo', r: '3 ÷ 3 = 1' }],
            ['Ahora una cadena de tres fracciones. Busca números repetidos.', { m: 1, k: 0, res: 0, t: 'tres fracciones', r: '' }],
            ['El 4 está abajo y arriba, y el 5 también. Los tachamos.', { k: 1, t: 'se tachan los 4 y los 5' }],
            ['Solo quedan el 3 de arriba y el 9 de abajo: 3/9, que es 1/3.', { res: 2, r: 'quedó 3/9 = 1/3' }],
          ], 'En un producto, un número de arriba y el mismo de abajo se tachan: dividir los dos entre él no cambia el valor.'),
          xpHaz('casillas', 'Multiplica tachando lo que se repita.',
            { filas: [{ tex: '$\\tfrac56 \\cdot \\tfrac{6}{11}$', r: '5/11' }, { tex: '$\\tfrac47 \\cdot \\tfrac78$', r: '4/8' }], fichas: ['5/11', '4/8', '11/17', '11/15', '6/13'], pista: 'Tacha el número que está arriba en una y abajo en la otra, y mira lo que queda.' },
            'Se tachan los 6 y queda $\\tfrac{5}{11}$; se tachan los 7 y queda $\\tfrac48 = \\tfrac12$.')],
        ['Paso a paso: varios grupos',
          xpMira('dibujo', 'En un coro, **3/4** son de la ciudad. En la tarde cantan 2/5 de ellos y 3/5 de los demás. ¿Qué parte del coro canta?', { dib: coro, v: { a: 0, b: 0, t: 'coro de 20 cuadros', r: '' }, alto: 178 }, [
            ['Tres de las cuatro filas son de la ciudad: 3/4 del coro.', { r: 'ciudad: 3/4' }],
            ['«Los demás» es lo que falta para el entero: 1 − 3/4 = 1/4, de veredas.', { r: '4/4 − 3/4 = 1/4' }],
            ['De la ciudad cantan 2/5. Ese «de» es por: 2/5 · 3/4 = 6/20 del coro.', { a: 1, r: '2/5 · 3/4 = 6/20' }],
            ['De las veredas cantan 3/5: 3/5 · 1/4 = 3/20 del coro.', { b: 1, r: '3/5 · 1/4 = 3/20' }],
            ['Las dos ya son partes del coro entero, así que se pueden sumar.', { r: '6/20 + 3/20 = 9/20' }],
            ['No sumes 2/5 con 3/5: cada una habla de un grupo distinto.', { r: 'cada fracción, con su grupo' }],
          ], 'Pasa cada fracción a parte del total (multiplicando) y solo después suma. «Los demás» es 1 menos lo conocido.'),
          xpHaz('casillas', 'En un taller, 2/3 son mujeres. Usan gafas 1/2 de las mujeres y 1/4 de los hombres. ¿Qué parte del taller usa gafas?',
            { filas: [{ tex: '$\\text{mujeres con gafas}$', r: '1/3' }, { tex: '$\\text{hombres con gafas}$', r: '1/12' }, { tex: '$\\text{total con gafas}$', r: '5/12' }], fichas: ['1/3', '1/12', '5/12', '3/4', '1/4', '2/15'], pista: 'Los hombres son lo que falta para el entero. Multiplica cada fracción por su grupo y luego suma.' },
            'Mujeres $\\tfrac13$ y hombres $\\tfrac{1}{12}$. En total $\\tfrac{4}{12} + \\tfrac{1}{12} = \\tfrac{5}{12}$.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Se pinta **1/3** de una pared en la mañana y **2/9** en la tarde. Aquí están los errores más comunes.', { dib: errores, v: { m1: '1/3 + 2/9 = 3/12', b1: '3/9 + 2/9 = 5/9', f1: 0, m2: 'falta 5/9', b2: '1 − 5/9 = 4/9', f2: 0, m3: '1/2 + 4/5', b3: '1/2 · 4/5', f3: 0 }, alto: 192 }, [
            ['Error 1: sumar arriba con arriba y abajo con abajo.', { f1: 1 }],
            ['Bien: primero el mismo denominador. En novenos, 3/9 más 2/9 da 5/9.', {}],
            ['Error 2: responder lo pintado cuando preguntan lo que falta.', { f2: 1 }],
            ['La pared entera es 9/9. Falta 9/9 menos 5/9, o sea 4/9.', {}],
            ['Error 3: sumar cuando dice «de». La mitad de 4/5 se multiplica.', { f3: 1 }],
            ['Antes de operar pregunta: ¿junto pedazos, o saco una parte de una parte?', {}],
          ], 'Para sumar, mismo denominador. «Lo que falta» es 1 menos lo hecho. «De» es multiplicar.'),
          xpHaz('casillas', 'Resuelve sin caer en las trampas.',
            { filas: [{ tex: '$\\tfrac12 + \\tfrac38$', r: '7/8' }, { tex: '$1 - \\tfrac{3}{11}$', r: '8/11' }, { tex: '$\\tfrac13 \\text{ de } \\tfrac67$', r: '2/7' }], fichas: ['7/8', '4/10', '8/11', '3/11', '2/7', '7/10'], pista: 'En octavos para la primera; el 1 en onceavos para la segunda; multiplica en la tercera.' },
            '$\\tfrac48 + \\tfrac38 = \\tfrac78$, $\\tfrac{11}{11} - \\tfrac{3}{11} = \\tfrac{8}{11}$ y $\\tfrac13 \\cdot \\tfrac67 = \\tfrac27$.')]],
    },
    practica: {
      'Paso a paso: cortar parejo': ['corta-iguales'],
      'Paso a paso: hallar una gemela': ['fraccion-gemela'],
      'Paso a paso: meterse en medio': ['entre-fracciones'],
      'Paso a paso: armar con pedazos': ['piezas-exactas'],
      'Paso a paso: restar lo gastado': ['resta-falta'],
      'Paso a paso: saltar en doceavos': ['lanza-fraccion'],
      'Paso a paso: de la parte al total': ['total-escondido'],
      'Paso a paso: una parte de otra': ['parte-de-parte'],
      'Paso a paso: varios grupos': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
    cierre: 'Repartir, nombrar, igualar, comparar, sumar, restar, multiplicar fracciones y hallar la parte o el total.',
  });

  // ======================================================================================================= pu-cm-3
  // Cinco cifras en casillas y un punto decimal que se corre (v.p: cuántas cifras quedan a su izquierda).
  const punto = (v, K) => {
    const d = [0, 3, 5, 0, 0], p = R(v.p);
    let h = K.t(170, 30, v.t || '', 'ta');
    d.forEach((c, i) => {
      const sirve = i < p ? d.slice(0, i + 1).some(Boolean) || i === p - 1 : d.slice(i).some(Boolean);
      h += K.f(sirve ? 1 : 0.3, K.r(40 + i * 50, 48, 40, 48, sirve ? 'fa' : 'fn', 8) + K.t(60 + i * 50, 80, `${c}`, 'b'));
    });
    return h + K.c(35 + v.p * 50, 97, 5, 'fF') + K.t(170, 136, v.r || '', 'b tg');
  };
  // Sesenta sillas en 10 columnas: cada columna es el 10 %.
  const sillas = (v, K) => {
    const k = R(v.k);
    let h = K.t(170, 22, v.t || '', 'ta');
    for (let c = 0; c < 10; c++) for (let f = 0; f < 6; f++) h += K.r(30 + c * 28 + 2, 34 + f * 22 + 2, 24, 18, c * 6 + f < k ? (c * 6 + f < 18 ? 'fa' : 'fg') : 'fn', 4);
    return h + K.t(170, 188, v.r || '', 'b tg');
  };
  // Barra de 0 % a 100 % llena hasta v.p, con la fracción y el decimal escritos arriba.
  const idiomas = (v, K) => K.t(170, 28, v.f || '', 'b ta') + K.t(170, 56, v.d || '', 'b') + K.r(30, 74, 280, 32, 'fn', 6) + K.r(30, 74, 2.8 * v.p, 32, 'fa', 6)
    + [0, 25, 50, 75, 100].map(q => K.l(30 + 2.8 * q, 108, 30 + 2.8 * q, 116, 'lm')).join('') + K.t(30, 132, '0 %', 's tm') + K.t(170, 132, '50 %', 's tm') + K.t(310, 132, '100 %', 's tm')
    + K.t(170, 166, v.r || '', 'b tg');
  // Recta de 0 % a 100 % con marcas de 5 en 5.
  const marcas5 = (v, K) => {
    const X = k => 22 + k * 14.8;
    let h = K.t(170, 22, v.t || '', 'ta') + K.l(22, 100, X(20), 100, 'lm');
    for (let k = 0; k <= 20; k++) h += K.l(X(k), 95, X(k), 105, k % 10 ? 'lm' : '');
    [[0, '0 %'], [10, '50 %'], [20, '100 %']].forEach(([k, t]) => { h += K.t(X(k), 124, t, 's tm'); });
    return h + salto(K, X, 100, 0, v.p, `${R(v.p) * 5} %`) + K.t(170, 176, v.r || '', 'b tg');
  };
  // La parte (12 de 80 canciones) y debajo la barra de porcentaje.
  const cuanto = (v, K) => {
    const a = R(v.a);
    let h = K.t(30, 30, 'todo: 80 canciones', 's', 'start') + K.r(30, 40, 280, 30, 'fn', 5);
    if (a) h += K.r(30, 40, 42, 30, 'fa', 5) + K.t(30, 90, 'parte: 12 de salsa', 's ta', 'start');
    h += K.r(30, 104, 280, 28, 'fn', 5) + K.r(30, 104, 2.8 * v.p, 28, 'fg', 5) + K.t(30, 148, '0 %', 's tm') + K.t(310, 148, '100 %', 's tm');
    if (R(v.p) > 0) h += K.t(38 + 2.8 * v.p, 123, `${R(v.p)} %`, 'tg', 'start');
    return h + K.t(170, 174, v.r || '', 'b tg');
  };
  // Total de 300 que se llena con pedazos fáciles hasta el 61 %.
  const faciles = (v, K) => {
    const X = q => 30 + 2.8 * q;
    let h = K.t(30, 24, 'total: 300', 's', 'start') + K.r(30, 60, 280, 36, 'fn', 4) + K.r(30, 60, 2.8 * v.a, 36, 'fa', 3) + K.r(X(50), 60, 2.8 * v.b, 36, 'fg', 3) + K.r(X(60), 60, 2.8 * v.c, 36, 'fo', 3);
    if (R(v.a) === 50) h += K.t(X(25), 83, '150', 'b');
    if (R(v.b) === 10) h += K.t(X(55), 83, '30');
    return h + K.l(X(61), 48, X(61), 108, 'lf') + K.t(X(61), 40, '61 %', 'tf') + K.t(170, 134, v.r || '', 'b tg') + K.t(170, 160, v.n || '', 's tm');
  };
  // Diez partes de 10 %: las k que quedaron valen 56 mil.
  const morral = (v, K) => {
    const k = R(v.k), val = R(v.val), X = i => 30 + i * 28;
    let h = K.t(170, 20, v.t || '', 'ta');
    for (let i = 0; i < 10; i++) {
      h += K.r(X(i), 60, 28, 36, i < k ? 'fa' : 'fn', 2);
      if (val === 2 || (val === 1 && i < k)) h += K.t(X(i) + 14, 83, '8', 'b');
    }
    if (k === 7) h += K.l(32, 50, X(7) - 2, 50, 'lg') + K.t(128, 42, 'quedó: 56 mil', 'tg');
    return h + K.cota(30, 108, 310, 108, val === 2 ? 'antes: 80 mil' : 'antes: ¿cuánto?') + K.t(170, 156, v.r || '', 'b tg');
  };
  // Precio de antes y precio nuevo: lo que sobra hay que quitarlo del nuevo.
  const regreso = (v, K) => {
    const s = 280 / 250, n = v.n, q = R(v.q);
    let h = K.t(30, 34, 'antes: 100', 's', 'start') + K.r(30, 42, 100 * s, 28, 'fa', 4);
    h += K.t(30, 96, `ahora: ${R(n)}`, 's', 'start') + K.r(30, 104, Math.min(100, n) * s, 28, 'fa', 4);
    if (n > 100) h += K.r(30 + 100 * s, 104, (n - 100) * s, 28, q ? 'ff' : 'fg', 4);
    if (q && n > 140) h += K.t(30 + (100 + (n - 100) / 2) * s, 123, `sobran ${R(n - 100)}`, 's');
    return h + K.l(30 + 100 * s, 38, 30 + 100 * s, 138, 'lm d') + K.t(170, 168, v.r || '', 'b tg');
  };
  // Un precio que sube y baja; la raya marca los 100 del comienzo.
  const cambios = (v, K) => {
    const s = 280 / 150, q = R(v.q), p = v.p;
    let h = K.t(170, 22, v.t || '', 'ta') + K.r(30, 56, (q ? 90 : p) * s, 38, 'fa', 5);
    if (q) h += K.r(30 + 90 * s, 56, 60 * s, 38, 'ff', 5) + K.t(30 + 120 * s, 80, 'se va 60', 's');
    return h + K.l(30 + 100 * s, 46, 30 + 100 * s, 106, 'lg gr') + K.t(30 + 100 * s, 40, '100', 'tg') + K.t(30, 122, `precio: ${R(q ? 90 : p)}`, 'b', 'start') + K.t(170, 154, v.r || '', 'b tg');
  };
  // Porcentaje de un porcentaje: colegio, los del bus y, de esos, los que toman dos.
  const cascada = (v, K) => {
    const a = R(v.a), b = R(v.b);
    let h = K.t(30, 24, 'colegio: 600', 's', 'start') + K.r(30, 32, 280, 28, 'fn', 4);
    if (a) h += K.t(30, 80, a === 2 ? 'en bus: 420' : 'en bus: 70 %', 's ta', 'start') + K.r(30, 88, 196, 28, 'fa', 4);
    if (b) h += K.t(30, 136, b === 2 ? 'dos buses: 168' : 'dos buses: 40 % de esos', 's tg', 'start') + K.r(30, 144, 78.4, 28, 'fg', 4);
    return h + K.t(170, 196, v.r || '', 'b tg');
  };
  // Club: niños y adultos; de los adultos, la cuarta parte nada.
  const club = (v, K) => {
    const a = R(v.a), b = R(v.b);
    let h = K.t(170, 22, v.t || '', 'ta') + K.r(30, 36, 112, 34, 'fg', 4) + K.t(86, 58, 'niños 40 %', 's') + K.r(142, 36, 168, 34, a ? 'fa' : 'fn', 4) + K.t(226, 58, a ? 'adultos 60 %' : 'el resto', 's');
    h += K.r(30, 94, 280, 30, 'fn', 4);
    if (b) h += K.r(142, 94, 42, 30, 'fo', 4) + K.t(163, 142, 'nadan', 's to');
    return h + K.t(170, 172, v.r || '', 'b tg');
  };

  xpDetalla('pu-cm-3', {
    antes: [
      ['Desde cero: el punto decimal',
        xpMira('cien', 'Empecemos desde cero con los **decimales**: números con un punto, para escribir pedazos de un entero.', {}, [
          ['Un entero, como un litro de jugo, es esta cuadrícula completa.', { k: 100 }, '$1 \\text{ entero}$'],
          ['Está partida en 100 casillas. Una sola es un centésimo: 0.01.', { k: 1 }, '$\\tfrac{1}{100} = 0.01$'],
          ['Una fila de 10 casillas es un décimo del entero: 0.1.', { k: 10 }, '$\\tfrac{1}{10} = 0.1$'],
          ['En 0.07, el 7 está en el segundo lugar: son 7 casillas.', { k: 7 }, '$0.07 = \\tfrac{7}{100}$'],
          ['En 0.7, el 7 está en el primer lugar: son 7 filas, 70 casillas.', { k: 70 }, '$0.7 = \\tfrac{7}{10} = \\tfrac{70}{100}$'],
          ['Agregar un cero al final no cambia nada: 0.7 es igual a 0.70.', { k: 70 }, '$0.7 = 0.70$'],
        ], 'Primer lugar tras el punto: décimos; segundo: centésimos. $0.7 = 0.70$, pero $0.07$ es diez veces menor.'),
        xpHaz('cien', 'La cuadrícula es 1 entero. Pinta **0.09** de ella.', { meta: 9 }, '$0.09 = \\tfrac{9}{100}$: nueve casillas, menos que una fila.'),
        xpMira('dibujo', 'Un truco que usaremos todo el tiempo: **multiplicar o dividir por 10 y por 100** es correr el punto.', { dib: punto, v: { p: 2, t: '', r: '' }, alto: 152 }, [
          ['Este es 3.5: tres enteros y cinco décimos. Los ceros claros no cuentan.', { t: 'el número 3.5', r: '3.5' }],
          ['Por 10, el punto se corre un lugar a la derecha: queda 35.', { p: 3, t: 'por 10: un lugar a la derecha', r: '3.5 · 10 = 35' }],
          ['Por 100, se corre dos lugares desde donde estaba: queda 350.', { p: 4, t: 'por 100: dos lugares', r: '3.5 · 100 = 350' }],
          ['Dividir hace lo contrario. Partimos otra vez de 35.', { p: 3, t: 'partimos de 35', r: '35' }],
          ['Entre 100, el punto se corre dos lugares a la izquierda: 0.35.', { p: 1, t: 'entre 100: dos lugares', r: '35 ÷ 100 = 0.35' }],
        ], 'Por 10 o por 100: el punto va a la derecha, un lugar por cada cero. Al dividir, a la izquierda.'),
        xpHaz('casillas', 'Corre el punto y halla cada resultado.',
          { filas: [{ tex: '$0.8 \\cdot 100$', r: '80' }, { tex: '$6 \\div 100$', r: '0.06' }], fichas: ['80', '8', '0.06', '0.6', '800'], pista: 'Son dos lugares: a la derecha si multiplicas, a la izquierda si divides.' },
          '$0.8 \\cdot 100 = 80$ y $6 \\div 100 = 0.06$.')],
    ],
    luego: {
      'De cada 100': [['Paso a paso: cuando no son 100',
        xpMira('dibujo', 'En un auditorio hay **60 sillas**, no 100. ¿Cuántas son el **35 %**? Se arma con partes fáciles.', { dib: sillas, v: { k: 0, t: '60 sillas', r: '' }, alto: 198 }, [
          ['El signo % se lee «por ciento». Aquí no son 100 sillas, sino 60.', {}],
          ['Por eso 35 % no son 35 sillas: es una parte de las 60.', { r: '35 % no es 35 sillas' }],
          ['El 10 % es una de 10 partes iguales. 60 entre 10 son 6 sillas: una columna.', { k: 6, t: '10 %: una columna', r: '60 ÷ 10 = 6' }],
          ['El 30 % son tres veces el 10 %: tres columnas, 18 sillas.', { k: 18, t: '30 %: tres columnas', r: '3 · 6 = 18' }],
          ['El 5 % es la mitad del 10 %: media columna, 3 sillas.', { k: 21, t: 'y 5 % más: media columna', r: '6 ÷ 2 = 3' }],
          ['En total, 18 más 3: el 35 % de 60 son 21 sillas.', { t: '35 % de 60', r: '18 + 3 = 21' }],
        ], 'Halla el 10 % dividiendo entre 10; con él y con su mitad (5 %) se arman muchos porcentajes.'),
        xpHaz('rejilla', 'Ahora son **20 sillas**. Marca las que forman el **15 %**.',
          { f: 4, c: 5, cumple: c => c.filter(x => x === 1).length === 3, sol: [0, 1, 2], lee: c => `$${c.filter(x => x === 1).length} \\text{ de } 20 \\text{ sillas}$`, lleno: c => c.filter(x => x === 1).length >= 3, pista: 'Primero el 10 % de 20 y después la mitad de eso. Junta los dos.' },
          'El 10 % de 20 son 2 y el 5 % es 1: el 15 % son $2 + 1 = 3$ sillas.')]],
      'Fracción, decimal y porcentaje': [
        ['Paso a paso: los tres idiomas',
          xpMira('dibujo', 'Para saber en qué **porcentaje** va un número, se escribe «de cada 100». Con fracciones y con decimales.', { dib: idiomas, v: { p: 0, f: '', d: '', r: '' }, alto: 182 }, [
            ['Empecemos con 34/40. Primero simplifica entre 2: queda 17/20.', { f: '34/40 = 17/20' }],
            ['Se busca el 100 abajo: 20 · 5 = 100, y arriba 17 · 5 = 85.', { d: '17/20 = 85/100', p: 85 }],
            ['85 de cada 100 es el 85 %, y en decimal 0.85.', { r: '0.85 = 85 %' }],
            ['Un decimal con una cifra: 0.8 es igual a 0.80, o sea 80 %.', { f: '0.8 = 0.80', d: '80 centésimos', p: 80, r: '0.8 = 80 %' }],
            ['Cuidado: 0.08 son 8 centésimos. Es apenas el 8 %.', { f: '0.08', d: '8 centésimos', p: 8, r: '0.08 = 8 %' }],
            ['Regla: de decimal a porcentaje se multiplica por 100.', { r: '0.08 · 100 = 8' }],
          ], 'Fracción: llévala a denominador 100. Decimal: multiplícalo por 100. El resultado es el porcentaje.'),
          xpHaz('casillas', 'Escribe cada número como porcentaje.',
            { filas: [{ tex: '$\\tfrac{11}{20}$', r: '55 %' }, { tex: '$0.04$', r: '4 %' }, { tex: '$0.9$', r: '90 %' }], fichas: ['55 %', '11 %', '4 %', '40 %', '90 %', '9 %'], pista: 'Para 20, multiplica arriba y abajo por 5. Para los decimales, corre el punto dos lugares.' },
            '$\\tfrac{11}{20} = \\tfrac{55}{100}$, $0.04 = 4\\,\\%$ y $0.9 = 90\\,\\%$.')],
        ['Paso a paso: saltos de 5 en 5',
          xpMira('dibujo', 'En esta recta **cada marca vale 5 %**. Para ubicar un número: pásalo a porcentaje y cuenta marcas.', { dib: marcas5, v: { p: 0, t: 'cada marca: 5 %', r: '' }, alto: 190 }, [
            ['De 0 % a 100 % hay 20 marcas, porque 100 entre 5 es 20.', { r: '100 ÷ 5 = 20 marcas' }],
            ['¿Dónde va 7/10? Es 70 de cada 100: el 70 %.', { t: '7/10 = 70 %', r: '7/10 = 70/100' }],
            ['Contamos desde 0: 70 entre 5 son 14 marcas.', { p: 14, r: '70 ÷ 5 = 14 marcas' }],
            ['Ahora 6/24. Simplificada es 1/4, o sea 25 %: son 5 marcas.', { p: 5, t: '6/24 = 1/4 = 25 %', r: '25 ÷ 5 = 5 marcas' }],
            ['Y 0.95 es 95 %: 19 marcas, una antes del final.', { p: 19, t: '0.95 = 95 %', r: '95 ÷ 5 = 19 marcas' }],
          ], 'Primero pasa el número a porcentaje y después divídelo entre 5: esas son las marcas desde 0.'),
          xpHaz('dibujo', 'Cada marca vale 5 %. Lleva la ficha al porcentaje de **36/60**.',
            { alto: 170, v: { k: 0 }, manijas: [{ k: 'k', min: 0, max: 20, et: 'marcas desde 0' }], metas: { k: 12 },
              dib: (v, K) => {
                const X = k => 22 + k * 14.8; let h = K.t(170, 20, '36/60', 'b ta') + K.l(22, 52, X(20), 52, 'lm');
                for (let k = 0; k <= 20; k++) h += K.l(X(k), 47, X(k), 57, k % 10 ? 'lm' : '');
                return h + K.t(22, 76, '0 %', 's tm') + K.t(170, 76, '50 %', 's tm') + K.t(X(20), 76, '100 %', 's tm') + K.c(X(v.k), 52, 8, 'fo') + K.t(170, 100, `marca ${Math.round(v.k)}`, 'to');
              } },
            '$\\tfrac{36}{60} = \\tfrac{6}{10} = 60\\,\\%$, y $60 \\div 5 = 12$ marcas.')]],
      'El porcentaje de una cantidad': [
        ['Paso a paso: ¿qué porcentaje es?',
          xpMira('dibujo', 'En una lista de **80 canciones**, **12** son de salsa. ¿Qué **porcentaje** de la lista es salsa?', { dib: cuanto, v: { a: 0, p: 0, r: '' }, alto: 186 }, [
            ['El todo es lo completo: las 80 canciones.', {}],
            ['La parte es lo que se compara con el todo: las 12 de salsa.', { a: 1, r: '12 de 80' }],
            ['Se divide la parte entre el todo: 12 entre 80 da 0.15.', { r: '12 ÷ 80 = 0.15' }],
            ['El porcentaje sale multiplicando por 100: es el 15 %.', { p: 15, r: '0.15 · 100 = 15' }],
            ['Comprueba por partes: el 10 % de 80 son 8 y el 5 % son 4.', { r: '8 + 4 = 12' }],
            ['Otro camino: 12/80 simplificada es 3/20, y eso es 15 de cada 100.', { r: '12/80 = 3/20 = 15/100' }],
            ['Ojo: 12 es la cantidad de canciones; 15 % es el porcentaje.', { r: '12 canciones = 15 %' }],
          ], 'Porcentaje que es: parte ÷ todo, y el resultado por 100. La cantidad y el porcentaje son cosas distintas.'),
          xpHaz('casillas', '¿Qué porcentaje es? Divide la parte entre el todo.',
            { filas: [{ tex: '$21 \\text{ de } 35$', r: '60 %' }, { tex: '$9 \\text{ de } 36$', r: '25 %' }], fichas: ['60 %', '21 %', '25 %', '9 %', '14 %'], pista: 'Simplifica la fracción parte sobre todo y llévala a «de cada 100».' },
            '$21 \\div 35 = 0.6$, el $60\\,\\%$; $9 \\div 36 = 0.25$, el $25\\,\\%$.')],
        ['Paso a paso: armar con pedazos',
          xpMira('dibujo', 'Cualquier porcentaje se arma juntando **pedazos fáciles**. Vamos por el **61 %** de **300**.', { dib: faciles, v: { a: 0, b: 0, c: 0, r: '', n: '' }, alto: 174 }, [
            ['El 50 % es la mitad: 150. El 25 % es la cuarta parte: 75.', { r: '50 % = 150   25 % = 75' }],
            ['El 10 % es el total entre 10: 30. El 5 % es su mitad: 15.', { r: '10 % = 30   5 % = 15' }],
            ['El 1 % es el total entre 100: 3.', { r: '1 % = 3' }],
            ['Para 61 % empezamos con el 50 %, que son 150.', { a: 50, r: '150', n: 'van 50 %' }],
            ['Sumamos el 10 %, otros 30. Ya vamos en el 60 %.', { b: 10, r: '150 + 30', n: 'van 60 %' }],
            ['Falta el 1 %, que es 3. El 61 % de 300 son 183.', { c: 1, r: '150 + 30 + 3 = 183', n: '50 % + 10 % + 1 % = 61 %' }],
          ], 'Halla cuánto vale cada pedazo (50, 25, 10, 5, 1 %) y junta los que sumen el porcentaje pedido.'),
          xpHaz('fichas', 'El total es **500**. Pon **tres** cantidades que juntas sean el **16 %**.',
            { slots: [{ x: 70, y: 70, w: 66 }, { x: 170, y: 70, w: 66 }, { x: 270, y: 70, w: 66 }], fichas: ['250', '50', '25', '5', '100', '16'], alto: 110,
              fondo: K => K.t(170, 28, '16 % de 500', 'b ta') + K.t(120, 75, '+', 'b') + K.t(220, 75, '+', 'b'),
              cumple: q => q.flat().sort().join() === '25,5,50', sol: ['50', '25', '5'], pista: 'Calcula cuánto son el 10 %, el 5 % y el 1 % de 500.' },
            '$10\\,\\% + 5\\,\\% + 1\\,\\%$ son $50 + 25 + 5 = 80$, el $16\\,\\%$ de 500.')]],
      'Subir y bajar': [
        ['Paso a paso: el precio de antes',
          xpMira('dibujo', 'Un morral bajó el **30 %** y ahora cuesta **56 mil** pesos. ¿Cuánto costaba **antes**?', { dib: morral, v: { k: 10, val: 0, t: '', r: '' }, alto: 170 }, [
            ['El precio de antes es el 100 %. Lo partimos en 10 partes de 10 %.', { t: 'antes: 100 %' }],
            ['Bajó 30 %: se van 3 partes y quedan 7. Esas 7 valen 56 mil.', { k: 7, t: 'quedó el 70 %' }],
            ['Cada parte vale 56 entre 7: son 8 mil pesos.', { val: 1, r: '56 ÷ 7 = 8 mil' }],
            ['El precio de antes eran las 10 partes, cada una de 8 mil.', { val: 2, r: '10 · 8 = 80 mil' }],
            ['Atajo: lo que quedó se divide entre su decimal, 0.70.', { t: 'el atajo', r: '56 ÷ 0.70 = 80' }],
            ['Para dividir entre 0.70: divide entre 70 y multiplica por 100.', { t: 'dividir entre un decimal', r: '56 ÷ 70 · 100 = 80' }],
            ['Sumarle 30 % a 56 no sirve: ese 30 % era de los 80, no de los 56.', { r: '80 · 0.70 = 56' }],
          ], 'Precio de antes = precio rebajado ÷ la parte que quedó. Si bajó 30 %, quedó 70 %: se divide entre 0.70.'),
          xpHaz('casillas', 'Un gorro bajó 40 % y quedó en 30 mil. Una bufanda bajó 10 % y quedó en 54 mil. ¿Cuánto costaban **antes**, en miles?',
            { filas: [{ tex: '$\\text{gorro}$', r: '50' }, { tex: '$\\text{bufanda}$', r: '60' }], fichas: ['50', '42', '60', '59.4', '18'], pista: 'Primero di qué porcentaje quedó en cada caso y divide entre su decimal.' },
            '$30 \\div 0.60 = 50$ y $54 \\div 0.90 = 60$ mil.')],
        ['Paso a paso: deshacer un aumento',
          xpMira('dibujo', 'Si un precio sube, ¿qué **descuento** lo devuelve al de antes? No es el mismo porcentaje. Míralo con 100.', { dib: regreso, v: { n: 100, q: 0, r: '' }, alto: 182 }, [
            ['Imaginemos que algo costaba 100 y sube un 100 %: ahora cuesta 200.', { n: 200 }],
            ['Para volver a 100 hay que quitar los 100 que sobran.', { q: 1, r: 'quitar 100 de 200' }],
            ['100 de 200 es la mitad. El descuento es del 50 %, no del 100 %.', { r: '100 ÷ 200 = 0.50 = 50 %' }],
            ['Otro caso: sube 150 %, de 100 pasa a 250.', { n: 250, q: 0, r: '100 + 150 = 250' }],
            ['Sobran 150 y se quitan de 250: 150 entre 250 es 0.60.', { q: 1, r: '150 ÷ 250 = 0.60' }],
            ['El descuento es 60 %. Siempre se divide entre el precio nuevo.', { r: 'descuento: 60 %' }],
          ], 'Descuento que deshace = lo que sobra ÷ precio nuevo. Supón que costaba 100 y haz la cuenta.'),
          xpHaz('casillas', 'Algo costaba 100 y **bajó 75 %**: quedó en 25. ¿Cuánto le falta y qué porcentaje debe **subir** para volver?',
            { filas: [{ tex: '$\\text{le faltan}$', r: '75' }, { tex: '$\\text{debe subir}$', r: '300 %' }], fichas: ['75', '25', '300 %', '75 %', '25 %'], pista: 'Ahora el precio de partida es 25: compara lo que falta con 25.' },
            'Faltan 75, y $75 \\div 25 = 3$: hay que subir el $300\\,\\%$, tres veces lo que quedó.')],
        ['Paso a paso: dos cambios seguidos',
          xpMira('dibujo', 'Un precio de 100 **sube 50 %** y después **baja 40 %**. ¿Termina más caro o más barato?', { dib: cambios, v: { p: 100, q: 0, t: 'al comienzo: 100', r: '' }, alto: 170 }, [
            ['Partimos de 100 pesos, para que sea fácil leer el porcentaje.', {}],
            ['Sube 50 %: se agrega la mitad. Es multiplicar por 1.5.', { p: 150, t: 'sube 50 %', r: '100 · 1.5 = 150' }],
            ['Ahora baja 40 %, pero de 150, no de 100. El 40 % de 150 es 60.', { q: 1, t: 'baja 40 % de 150', r: '0.40 · 150 = 60' }],
            ['Quedan 90. Es lo mismo que multiplicar 150 por 0.6.', { p: 90, q: 0, t: 'resultado', r: '150 · 0.6 = 90' }],
            ['En una sola cuenta: de cada 100 pesos quedan 90.', { r: '100 · 1.5 · 0.6 = 90' }],
            ['Sumar 50 menos 40 daría 10 de más. Está mal: los factores se multiplican.', { r: '1.5 · 0.6 = 0.9' }],
          ], 'Cada cambio es un factor: subir 50 % es $\\times 1.5$ y bajar 40 % es $\\times 0.6$. Se multiplican.'),
          xpHaz('casillas', 'De cada 100 pesos, ¿cuántos quedan?',
            { filas: [{ tex: '$\\text{baja 50 \\% y sube 50 \\%}$', r: '75' }, { tex: '$\\text{sube 10 \\% y sube 10 \\%}$', r: '121' }], fichas: ['75', '100', '121', '120', '150'], pista: 'Haz el primer cambio y calcula el segundo sobre lo que quedó.' },
            '$100 \\cdot 0.5 \\cdot 1.5 = 75$ y $100 \\cdot 1.1 \\cdot 1.1 = 121$.')],
        ['Paso a paso: un porcentaje de otro',
          xpMira('dibujo', 'En un colegio de **600**, el **70 %** va en bus y el **40 % de ellos** toma dos buses. ¿Qué porcentaje del colegio es?', { dib: cascada, v: { a: 0, b: 0, r: '' }, alto: 208 }, [
            ['El primer total es el colegio entero: 600 estudiantes.', {}],
            ['El 70 % del colegio va en bus. Esa es una parte del total.', { a: 1, r: '0.70 · 600' }],
            ['Son 420 estudiantes en bus. Ellos son el segundo total.', { a: 2, r: '0.70 · 600 = 420' }],
            ['El 40 % que toma dos buses se saca de los 420: son 168.', { b: 2, r: '0.40 · 420 = 168' }],
            ['Respecto al colegio: 168 entre 600 da 0.28, el 28 %.', { r: '168 ÷ 600 = 0.28' }],
            ['Atajo: multiplicar los dos decimales da lo mismo.', { r: '0.70 · 0.40 = 0.28' }],
            ['Para multiplicarlos: 7 por 4 son 28 y se ponen dos decimales.', { r: '0.7 · 0.4 = 0.28' }],
          ], 'Cada porcentaje tiene su propio total: pregunta «¿de qué?». Un porcentaje de otro se multiplica.'),
          xpHaz('casillas', 'En una finca hay 200 aves: el 60 % son gallinas y el 25 % de las gallinas son negras.',
            { filas: [{ tex: '$\\text{gallinas}$', r: '120' }, { tex: '$\\text{gallinas negras}$', r: '30' }, { tex: '$\\text{negras del total}$', r: '15 %' }], fichas: ['120', '50', '30', '15 %', '25 %', '85 %'], pista: 'La segunda se saca de las gallinas; la última compara con las 200 aves.' },
            '$0.60 \\cdot 200 = 120$, $0.25 \\cdot 120 = 30$ y $30 \\div 200 = 15\\,\\%$.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Estos tres errores con porcentajes son muy comunes. Míralos despacio para no caer.', { dib: errores, v: { m1: '0.07 = 70 %', b1: '0.07 = 7 %', f1: 0, m2: '+20 − 20: igual', b2: '1.2·0.8 = 0.96', f2: 0, m3: '60 · 0.8 = 48', b3: '60 ÷ 1.2 = 50', f3: 0 }, alto: 192 }, [
            ['Error 1: leer 0.07 como 70 %. Son 7 centésimos: el 7 %.', { f1: 1 }],
            ['Error 2: creer que subir 20 % y bajar 20 % deja el precio igual.', { f2: 1 }],
            ['Queda en 0.96: se pierde un 4 %, porque la bajada fue de un precio mayor.', {}],
            ['Otro caso: algo subió 20 % y cuesta 60. Esos 60 son el 120 %.', {}],
            ['Error 3: quitarle 20 % a 60. Da 48, y 48 más su 20 % no es 60.', { f3: 1 }],
            ['Se divide entre 1.2, o sea 60 entre 12 y por 10: antes costaba 50.', {}],
          ], 'El valor de antes se halla dividiendo entre el factor, haya subido o bajado.'),
          xpHaz('casillas', 'A un bulto le quedan 12 kg de arroz, que son el 80 % de lo que traía. Completa.',
            { filas: [{ tex: '$\\text{el bulto traía}$', r: '15 kg' }, { tex: '$0.02$', r: '2 %' }], fichas: ['15 kg', '9.6 kg', '14.4 kg', '2 %', '20 %'], pista: 'Buscas el todo: ¿se multiplica o se divide? El resultado debe ser mayor que 12.' },
            '$12 \\div 0.80 = 15$ kg, y $0.02$ son 2 centésimas: $2\\,\\%$.')],
        ['Paso a paso: del pedazo al total',
          xpMira('dibujo', 'En un club, el **40 %** son niños y el resto, adultos. El **25 % de los adultos** nada: son **45** personas. ¿Cuántos socios hay?', { dib: club, v: { a: 0, b: 0, t: 'todo el club: 100 %', r: '' }, alto: 186 }, [
            ['«El resto» es lo que falta para el 100 %: 100 menos 40.', { a: 1, r: '100 % − 40 % = 60 %' }],
            ['Nada el 25 % de los adultos: una cuarta parte de ese 60 %.', { b: 1, r: '25 % de 60 %' }],
            ['Un porcentaje de otro se multiplica: da 0.15 del club.', { r: '0.25 · 0.60 = 0.15' }],
            ['Entonces el 15 % de todos los socios son las 45 personas.', { t: '15 % del club = 45', r: '15 % son 45' }],
            ['Conozco la parte y busco el todo: divido. Son 300 socios.', { r: '45 ÷ 0.15 = 300' }],
            ['Comprueba: de 300, el 60 % son 180 adultos y el 25 % de 180 es 45.', { r: '300 → 180 → 45' }],
          ], 'Encadena los porcentajes multiplicando para saber qué parte del total es; luego divide la cantidad entre esa parte.'),
          xpHaz('casillas', 'En un cine, el 70 % compra crispetas y el 50 % de ellos compra gaseosa: 84 personas compran las dos cosas.',
            { filas: [{ tex: '$\\text{parte del total}$', r: '35 %' }, { tex: '$\\text{personas en el cine}$', r: '240' }], fichas: ['35 %', '120 %', '240', '42', '168'], pista: 'Multiplica los dos porcentajes y después divide las 84 personas entre ese decimal.' },
            '$0.70 \\cdot 0.50 = 0.35$ y $84 \\div 0.35 = 240$ personas.')]],
    },
    practica: {
      'Paso a paso: cuando no son 100': ['rejilla-otra'],
      'Paso a paso: los tres idiomas': ['cuelga-porcientos'],
      'Paso a paso: saltos de 5 en 5': ['lanza-porciento'],
      'Paso a paso: ¿qué porcentaje es?': ['que-porcentaje'],
      'Paso a paso: armar con pedazos': ['pedazos-porciento'],
      'Paso a paso: el precio de antes': ['etiqueta-vieja'],
      'Paso a paso: deshacer un aumento': ['vuelta-al-precio'],
      'Paso a paso: dos cambios seguidos': ['factor-final'],
      'Paso a paso: un porcentaje de otro': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
    cierre: 'Decimales, de cada 100, las tres formas, partes y totales, subir, bajar, deshacer y encadenar porcentajes.',
  });

  // ======================================================================================================= pu-cm-4
  // v.k fichas «10» unidas con + (v.op = 0) o con · (v.op = 1).
  const unidas = (v, K) => {
    const k = Math.max(1, R(v.k)), x0 = 170 - (k * 56 + (k - 1) * 30) / 2;
    let h = K.t(170, 26, v.t || '', 'ta');
    for (let i = 0; i < k; i++) {
      h += K.r(x0 + i * 86, 46, 56, 44, R(v.op) ? 'fa' : 'fg', 9) + K.t(x0 + i * 86 + 28, 75, '10', 'b');
      if (i) h += K.t(x0 + i * 86 - 15, 75, R(v.op) ? '·' : '+', 'b');
    }
    return h + K.t(170, 128, v.r || '', 'b tg') + K.t(170, 154, v.n || '', 's tm');
  };
  // Un patio de 3 m de lado repetido k × k veces.
  const patios = (v, K) => {
    const k = Math.max(1, R(v.k));
    let h = K.t(170, 18, v.t || '', 'ta');
    for (let i = 0; i < k * k; i++) h += K.r(130 + (i % k) * 27, 30 + Math.floor(i / k) * 27, 27, 27, i ? 'fa' : 'fg', 2);
    return h + K.t(130 + k * 13.5, 48 + k * 27, `lado: ${3 * k} m`, 's') + K.t(58, 80, `${k * k}`, 'B') + K.t(58, 104, k === 1 ? 'patio de 9 m²' : 'patios de 9 m²', 's tm') + K.t(170, 205, v.r || '', 'b tg');
  };
  // v.a sietes arriba y v.b abajo; las primeras v.x parejas se cancelan.
  const cancela = (v, K) => {
    const a = R(v.a), b = R(v.b), x = R(v.x), x0 = 170 - (Math.max(a, b) * 42 - 8) / 2;
    let h = K.t(170, 20, v.t || '', 'ta');
    [[a, 34], [b, 94]].forEach(([n, y]) => {
      for (let i = 0; i < n; i++) {
        h += K.f(i < x ? 0.35 : 1, K.r(x0 + i * 42, y, 34, 32, 'fa', 7) + K.t(x0 + i * 42 + 17, y + 22, '7', 'b'));
        if (i < x) h += K.l(x0 + i * 42 + 5, y + 27, x0 + i * 42 + 29, y + 5, 'lf gr');
      }
    });
    return h + K.l(x0 - 8, 80, 340 - x0 + 8, 80) + K.t(170, 162, v.r || '', 'b tg');
  };
  // Recta de 5 a 8 con los cuadrados encima: para acorralar la raíz de 45.
  const acorrala = (v, K) => {
    const X = q => 30 + (q - 5) * 280 / 3;
    let h = K.t(170, 24, v.t || '', 'ta') + K.l(30, 96, 310, 96, 'lm');
    if (R(v.k)) h += K.l(X(6), 96, X(7), 96, 'lg gr');
    for (let i = 0; i <= 30; i++) h += K.l(X(5 + i / 10), i % 10 ? 93 : 88, X(5 + i / 10), i % 10 ? 99 : 104, 'lm');
    [5, 6, 7, 8].forEach(n => { h += K.t(X(n), 122, `${n}`) + K.t(X(n), 76, `${n * n}`, 's tg'); });
    if (v.p >= 5) h += K.c(X(v.p), 96, 7, 'fo') + K.t(X(v.p), 52, v.p.toFixed(1), 'to');
    return h + K.t(170, 154, v.r || '', 'b tg') + K.t(170, 176, 'arriba, en amarillo: n · n', 's tm');
  };
  // Recta de 0 a 1 con marcas cada 0.05.
  const decimal = (v, K) => {
    const X = q => 30 + q * 280;
    let h = K.t(170, 26, v.t || '', 'ta') + K.l(30, 94, 310, 94, 'lm');
    for (let i = 0; i <= 20; i++) h += K.l(X(i / 20), i % 10 ? 90 : 86, X(i / 20), i % 10 ? 98 : 102, 'lm');
    h += K.t(30, 122, '0') + K.t(170, 122, '0.5') + K.t(310, 122, '1');
    if (v.s) h += K.c(X(v.p), 94, 7, 'fo') + K.t(X(v.p), 68, v.s, 'to');
    return h + K.t(170, 156, v.r || '', 'b tg');
  };
  // Dos números que se redondean antes de multiplicar.
  const redondea = (v, K) => {
    const a = R(v.a), caja = (x, y, s, cls) => K.r(x, y, 100, 38, cls, 8) + K.t(x + 50, y + 26, s, 'b');
    let h = K.t(170, 20, v.t || '', 'ta') + caja(40, 32, v.x, 'fa') + K.t(170, 58, '·', 'b') + caja(200, 32, v.y, 'fa');
    if (a >= 1) h += K.ar(90, 74, 90, 96, 'lg') + caja(40, 100, v.i, 'fg');
    if (a >= 2) h += K.ar(250, 74, 250, 96, 'lg') + K.t(170, 126, '·', 'b') + caja(200, 100, v.d, 'fg');
    return h + K.t(170, 166, v.r || '', 'b tg') + K.t(170, 192, v.n || '', 's');
  };
  // Recta de 0 a 20 con la ficha que espera en el 6.
  const enteros = (v, K) => {
    const X = k => 20 + k * 15;
    let h = K.t(170, 22, v.t || '', 'ta') + K.l(20, 100, 320, 100, 'lm');
    for (let k = 0; k <= 20; k++) h += K.l(X(k), 96, X(k), 104, 'lm') + (k % 2 ? '' : K.t(X(k), 122, `${k}`, 's tm'));
    return h + salto(K, X, 100, 6, v.p) + K.t(170, 160, v.r || '', 'b tg');
  };
  // Cuatro doses y seis cincos que se emparejan.
  const parejas = (v, K) => {
    const x = R(v.x), s = R(v.s);
    let h = K.t(170, 20, v.t || '', 'ta');
    for (let i = 0; i < 4; i++) h += K.r(37 + i * 46, 34, 36, 32, i < x ? 'fo' : 'fa', 8) + K.t(55 + i * 46, 56, '2', 'b');
    for (let i = 0; i < 6; i++) h += K.r(37 + i * 46, 94, 36, 32, i < x ? 'fo' : s && i >= 4 ? 'ff' : 'fg', 8) + K.t(55 + i * 46, 116, '5', 'b');
    for (let i = 0; i < x; i++) h += K.l(55 + i * 46, 66, 55 + i * 46, 94, 'lg gr');
    return h + K.t(170, 156, v.r || '', 'b tg') + K.t(170, 180, v.n || '', 's tm');
  };
  // Un cuadrado: el área adentro y, con v.p, el borde resaltado.
  const borde = (v, K) => {
    const p = R(v.p);
    let h = K.t(170, 20, v.t || '', 'ta') + K.r(120, 50, 100, 100, 'fa', 2) + K.t(170, 106, v.a || '', 'b');
    if (p) h += [[120, 50, 220, 50], [220, 50, 220, 150], [220, 150, 120, 150], [120, 150, 120, 50]].map(l => K.l(...l, 'lg gr')).join('');
    if (v.l) h += K.t(170, 44, v.l, 's') + K.t(170, 166, v.l, 's') + K.t(112, 105, v.l, 's', 'end') + K.t(228, 105, v.l, 's', 'start');
    return h + K.t(170, 190, v.r || '', 'b tg');
  };

  xpDetalla('pu-cm-4', {
    antes: [
      ['Desde cero: sumar y multiplicar repetido',
        xpMira('dibujo', 'Empecemos desde cero. **Sumar** un número varias veces y **multiplicarlo** varias veces son cosas muy distintas.', { dib: unidas, v: { k: 2, op: 1, t: '', r: '', n: '' }, alto: 168 }, [
          ['El punto · significa «por». Cada número que se multiplica es un factor.', { t: 'dos factores', r: '10 · 10 = 100' }],
          ['Primero, sumar repetido: tres veces el diez, unidos con más.', { k: 3, op: 0, t: 'sumar repetido', r: '10 + 10 + 10 = 30' }],
          ['Eso se escribe corto: 3 · 10, tres veces diez.', { r: '3 · 10 = 30' }],
          ['Multiplicar repetido es otra cosa: los tres dieces unidos con «por».', { op: 1, t: 'multiplicar repetido', r: '10 · 10 · 10 = 1 000' }],
          ['Se escribe corto con un número pequeño arriba: es una potencia.', { r: '10³ = 1 000', n: '10 es la base; 3, el exponente' }],
          ['10³ se lee «diez a la tres». Da mil, no treinta.', { n: 'la base se repite; el exponente cuenta' }],
        ], 'Sumar repetido es multiplicar; multiplicar repetido es una potencia: base repetida tantas veces como diga el exponente.'),
        xpHaz('casillas', 'Mira bien el signo: una cuenta suma y la otra multiplica.',
          { filas: [{ tex: '$20 + 20$', r: '40' }, { tex: '$20^2$', r: '400' }], fichas: ['40', '22', '400', '200', '4'], pista: 'El exponente 2 dice: dos veintes unidos con «por».' },
          '$20 + 20 = 40$, pero $20^2 = 20 \\cdot 20 = 400$.')],
    ],
    luego: {
      'Multiplicar repetido': [['Paso a paso: rondas que multiplican',
        xpMira('potencia', 'Una noticia corre: en cada **ronda**, quien se acaba de enterar la cuenta a **6** personas nuevas.', { base: 6 }, [
          ['Al comienzo la sabe 1 sola persona. Todavía no hay rondas.', { base: 6, e: 0 }, '$6^0 = 1$'],
          ['Ronda 1: esa persona se la cuenta a 6. Hay 6 enterados nuevos.', { base: 6, e: 1 }, '$6^1 = 6$'],
          ['Ronda 2: cada uno de esos 6 la cuenta a otros 6. Son 36 nuevos.', { base: 6, e: 2 }, '$6 \\cdot 6 = 36$'],
          ['Ronda 3: los 36 la cuentan a 6 cada uno. Son 216 nuevos.', { base: 6, e: 3 }, '$6 \\cdot 6 \\cdot 6 = 216$'],
          ['El número de la ronda es el exponente: la ronda de los 216 es la 3.', { base: 6, e: 3 }, '$6^3 = 216$'],
          ['No es sumar: sumar 6 en cada ronda apenas llegaría a 18.', { base: 6, e: 3 }, '$6 + 6 + 6 = 18$'],
        ], 'En cada ronda se multiplica por lo mismo. Contar rondas es hallar el exponente.'),
        xpHaz('potencia', 'En un reto, cada persona invita a **4** nuevas por ronda. Arrastra hasta la ronda en que entran **256**.', { base: 4, meta: 4, max: 5 },
          '$4 \\cdot 4 \\cdot 4 \\cdot 4 = 256 = 4^4$: la cuarta ronda.')]],
      'Al cuadrado: un área': [['Paso a paso: veces el área',
        xpMira('dibujo', 'Un patio cuadrado mide **3 m** de lado. Quieren otro con **25 veces** esa área. ¿Cuánto debe medir el lado?', { dib: patios, v: { k: 1, t: '', r: '' }, alto: 214 }, [
          ['El área es lo que cubre el piso: 3 · 3 = 9 metros cuadrados, 9 m².', { k: 1, t: 'el patio de partida', r: '3 · 3 = 9 m²' }],
          ['Con el doble de lado caben 4 patios como el primero, no 2.', { k: 2, t: 'lado por 2', r: '2 · 2 = 4 veces' }],
          ['Con el triple de lado caben 9: el área crece al cuadrado.', { k: 3, t: 'lado por 3', r: '3 · 3 = 9 veces' }],
          ['Para 25 veces: ¿qué número multiplicado por sí mismo da 25? El 5.', { k: 3, t: 'queremos 25 veces', r: '5 · 5 = 25' }],
          ['El lado se multiplica por 5: 3 · 5 = 15 metros.', { k: 5, t: 'lado por 5', r: 'lado nuevo: 15 m' }],
          ['Comprueba: 15 · 15 = 225 m², que son 25 veces los 9 m².', { r: '15² = 225 = 25 · 9' }],
        ], 'Para que el área crezca 25 veces, el lado crece 5: el número que por sí mismo da las veces.'),
        xpHaz('casillas', 'Un tapete de 5 m de lado pasa a tener 4 veces el área. Otro de 4 m, 9 veces el área. ¿Cuánto mide cada lado nuevo?',
          { filas: [{ tex: '$\\text{el de 5 m}$', r: '10 m' }, { tex: '$\\text{el de 4 m}$', r: '12 m' }], fichas: ['10 m', '20 m', '12 m', '36 m', '13 m'], pista: 'Primero busca qué número por sí mismo da las veces; por ese se multiplica el lado.' },
          '$5 \\cdot 2 = 10$ m, porque $2 \\cdot 2 = 4$; y $4 \\cdot 3 = 12$ m, porque $3 \\cdot 3 = 9$.')]],
      'Contar factores': [
        ['Paso a paso: grupos y sueltos',
          xpMira('potencia', 'Ahora las dos leyes juntas: un grupo que **se repite** y después otra potencia que **se agrega**.', { base: 5 }, [
            ['Este grupo es 5 a la 3: tres cincos multiplicados.', { base: 5, grupos: [3] }, '$5^3$'],
            ['El exponente 2 por fuera dice: ese grupo completo, dos veces.', { base: 5, grupos: [3, 3] }, '$(5^3)^2$'],
            ['Después se multiplica por 5 a la 2: dos cincos más, sueltos.', { base: 5, grupos: [3, 3, 2] }, '$(5^3)^2 \\cdot 5^2$'],
            ['Juntos son 3 y 3 y 2: ocho cincos en total.', { base: 5, grupos: [3, 3, 2], junta: true }, '$(5^3)^2 \\cdot 5^2 = 5^8$'],
            ['En números: primero se multiplica el grupo y luego se suma el suelto.', { base: 5, grupos: [3, 3, 2], junta: true }, '$3 \\cdot 2 + 2 = 8$'],
            ['Sumar 3, 2 y 2 daría 7: está mal, porque el grupo se repite.', { base: 5, grupos: [3, 3, 2] }, '$3 + 2 + 2 \\neq 8$'],
            ['Y un número sin exponente tiene exponente 1: 5 es 5 a la 1.', { base: 5, grupos: [1] }, '$5 = 5^1$'],
          ], 'Multiplica el exponente de adentro por el de afuera y después suma el de la potencia suelta.'),
          xpHaz('casillas', 'Cuenta los factores y escribe cada resultado como una sola potencia.',
            { filas: [{ tex: '$(2^2)^3 \\cdot 2^3$', r: '2⁹' }, { tex: '$(7^3)^3 \\cdot 7$', r: '7¹⁰' }], fichas: ['2⁸', '2⁹', '7⁷', '7¹⁰', '7⁹'], pista: 'Multiplica los exponentes del paréntesis y suma el del factor suelto. Un 7 solo vale por uno.' },
            '$2 \\cdot 3 + 3 = 9$ y $3 \\cdot 3 + 1 = 10$.')],
        ['Paso a paso: la misma potencia',
          xpMira('potencia', 'Un mismo número se puede escribir como potencia de **bases distintas**. Veamos con el 81.', { base: 9 }, [
            ['81 es 9 · 9: dos factores 9, o sea 9 a la 2.', { base: 9, grupos: [1, 1] }, '$81 = 9^2$'],
            ['Cada 9 se puede partir en 3 · 3. Ahora hay dos grupos de dos treses.', { base: 3, grupos: [2, 2] }, '$9 = 3^2$'],
            ['En total son cuatro treses: 81 es 3 a la 4.', { base: 3, grupos: [2, 2], junta: true }, '$81 = 3^4$'],
            ['Al revés: 729 son seis treses multiplicados.', { base: 3, grupos: [2, 2, 2], junta: true }, '$729 = 3^6$'],
            ['Juntando los treses de dos en dos salen tres nueves.', { base: 9, grupos: [1, 1, 1], junta: true }, '$729 = 9^3$'],
            ['Con la base más grande hacen falta menos factores.', { base: 9, grupos: [1, 1, 1] }, '$9^3 = 3^6$'],
          ], 'Para cambiar de base, parte cada factor (o júntalos): $9 = 3^2$, así que $9^3 = 3^6$.'),
          xpHaz('casillas', 'Escribe **625** con las dos bases.',
            { filas: [{ tex: '$625 \\text{ con base } 25$', r: '25²' }, { tex: '$625 \\text{ con base } 5$', r: '5⁴' }], fichas: ['25²', '25⁴', '5²', '5⁴', '5⁵'], pista: '¿Cuántos 25 multiplicados dan 625? Y cada 25 son dos cincos.' },
            '$625 = 25 \\cdot 25 = 25^2$ y, como $25 = 5^2$, también es $5^4$.')],
        ['Paso a paso: dividir potencias',
          xpMira('dibujo', 'Falta dividir. La raya de una fracción significa **dividir**: arriba cinco sietes y abajo tres.', { dib: cancela, v: { a: 5, b: 3, x: 0, t: '7⁵ ÷ 7³', r: '' }, alto: 174 }, [
            ['Arriba está 7 a la 5 y abajo 7 a la 3, con todos sus factores.', {}],
            ['Un 7 de arriba dividido entre un 7 de abajo da 1: se cancelan.', { x: 1, r: '7 ÷ 7 = 1' }],
            ['Cancelamos las tres parejas que se pueden formar.', { x: 3 }],
            ['Arriba quedan 2 sietes: 7 a la 2. Se restaron los exponentes.', { r: '5 − 3 = 2, queda 7²' }],
            ['¿Y si arriba y abajo hay lo mismo? Todo se cancela y queda 1.', { a: 3, x: 3, t: '7³ ÷ 7³', r: '7³ ÷ 7³ = 1' }],
            ['Por eso 7 a la 0 vale 1: es restar 3 menos 3.', { r: '7⁰ = 1' }],
          ], 'Al dividir potencias de la misma base, los exponentes se restan. Si son iguales, el resultado es 1.'),
          xpHaz('casillas', 'Cancela factores y halla cada resultado.',
            { filas: [{ tex: '$\\dfrac{5^7}{5^4}$', r: '5³' }, { tex: '$\\dfrac{(2^3)^2}{2^6}$', r: '1' }], fichas: ['5³', '5¹¹', '1', '2¹', '0'], pista: 'Resuelve primero el grupo de arriba y después resta los exponentes.' },
            '$7 - 4 = 3$ factores quedan; y $(2^3)^2 = 2^6$, que entre $2^6$ da 1.')]],
      'Raíces': [
        ['Paso a paso: acorralar una raíz',
          xpMira('dibujo', '¿Cuánto mide el lado de un cuadrado de área **45**? Es la raíz de 45, que se escribe $\\sqrt{45}$. No es exacta.', { dib: acorrala, v: { k: 0, p: 0, t: 'buscamos √45', r: '' }, alto: 188 }, [
            ['En amarillo, encima de cada número, está su cuadrado.', {}],
            ['6 · 6 = 36 no alcanza y 7 · 7 = 49 se pasa: está entre 6 y 7.', { k: 1, r: '36 y 49 encierran al 45' }],
            ['De 45 a 49 faltan 4; de 36 a 45 hay 9. Está más cerca del 7.', { p: 6.5, r: 'va más allá de 6.5' }],
            ['Entre 6 y 7 hay décimas: 6.1, 6.2, 6.3… Probemos 6.7.', { p: 6.7, r: '6.7 · 6.7 = 44.89' }],
            ['44.89 es casi 45. El signo ≈ se lee «aproximadamente igual».', { r: '√45 ≈ 6.7' }],
            ['Para estimar una raíz: dos cuadrados vecinos y mirar de cuál está más cerca.', {}],
          ], 'Encierra el número entre dos cuadrados exactos y prueba décimas multiplicándolas por sí mismas.'),
          xpHaz('dibujo', 'Estima la raíz de **55**: mueve el punto a la décima cuyo cuadrado quede más cerca de 55.',
            { alto: 172, v: { k: 60 }, manijas: [{ k: 'k', min: 60, max: 90, et: 'tu estimación', rot: v => (v.k / 10).toFixed(1) }], metas: { k: 74 },
              dib: (v, K) => {
                const X = q => 30 + (q - 60) * 280 / 30; let h = K.t(170, 20, '¿√55?', 'b ta') + K.l(30, 66, 310, 66, 'lm');
                for (let i = 60; i <= 90; i++) h += K.l(X(i), i % 10 ? 63 : 58, X(i), i % 10 ? 69 : 74, 'lm');
                [6, 7, 8, 9].forEach(n => { h += K.t(X(n * 10), 92, `${n}`) + K.t(X(n * 10), 46, `${n * n}`, 's tg'); });
                return h + K.c(X(v.k), 66, 7, 'fo');
              } },
            '$7.4^2 = 54.76$, a un paso de 55; en cambio $7.5^2 = 56.25$.')],
        ['Paso a paso: con decimales',
          xpMira('dibujo', 'Potencias y raíces también se hacen con **decimales**. El cuidado está en el lugar del punto.', { dib: decimal, v: { p: 0, s: '', t: '', r: '' }, alto: 170 }, [
            ['Para 0.2 al cuadrado, multiplica primero sin el punto: 2 · 2 = 4.', { t: '0.2² = 0.2 · 0.2', r: '2 · 2 = 4' }],
            ['Cada factor tiene una cifra decimal; el resultado lleva dos: 0.04.', { p: 0.04, s: '0.04', r: '0.2 · 0.2 = 0.04' }],
            ['El cuadrado de 0.2 es más pequeño que 0.2: quedó más cerca del 0.', { r: '0.04 es menor que 0.2' }],
            ['La raíz de 0.64 pregunta: ¿qué número por sí mismo da 0.64?', { p: 0.64, s: '0.64', t: '√0.64', r: '? · ? = 0.64' }],
            ['8 · 8 = 64 y se necesitan dos decimales: 0.8 · 0.8 = 0.64.', { p: 0.8, s: '0.8', r: '√0.64 = 0.8' }],
            ['La raíz de un número entre 0 y 1 es más grande que el número.', { r: '0.8 es mayor que 0.64' }],
          ], 'Al cuadrado se duplican las cifras decimales; en la raíz se reducen a la mitad. Comprueba multiplicando.'),
          xpHaz('casillas', 'Cuida el punto decimal.',
            { filas: [{ tex: '$1.2^2$', r: '1.44' }, { tex: '$\\sqrt{0.01}$', r: '0.1' }], fichas: ['1.44', '2.4', '14.4', '0.1', '0.01'], pista: 'Haz la cuenta sin punto y luego cuenta las cifras decimales. En la raíz, comprueba multiplicando.' },
            '$1.2 \\cdot 1.2 = 1.44$ y $0.1 \\cdot 0.1 = 0.01$.')],
        ['Paso a paso: estimar un producto',
          xpMira('dibujo', '**Estimar** es calcular un valor aproximado, sin la cuenta exacta. Veamos con 387 por 22.', { dib: redondea, v: { a: 0, x: '387', y: '22', i: '', d: '', t: '', r: '', n: '' }, alto: 204 }, [
            ['Redondear es cambiar un número por uno cercano y cómodo: una cifra y ceros.', { t: 'redondear a una cifra' }],
            ['387 está más cerca de 400 que de 300: se redondea a 400.', { a: 1, i: '400' }],
            ['22 está más cerca de 20 que de 30: se redondea a 20.', { a: 2, d: '20' }],
            ['Multiplica las cifras, 4 · 2 = 8, y pon los ceros de los dos: tres.', { r: '400 · 20 = 8 000', n: 'cifras: 4 · 2   ceros: 2 + 1' }],
            ['10³ es un 1 con tres ceros. Entonces 8 000 se escribe 8 · 10³.', { r: '8 000 = 8 · 10³', n: '10³ = 1 000' }],
            ['Ojo: en 500 · 40, 5 · 4 = 20 trae otro cero: 20 000 = 2 · 10⁴.', { t: 'un cero extra', x: '512', y: '38', i: '500', d: '40', r: '500 · 40 = 20 000', n: '20 000 = 2 · 10⁴' }],
          ], 'Redondea a una cifra, multiplica las cifras y junta los ceros. El exponente del 10 dice cuántos ceros son.'),
          xpHaz('casillas', 'Redondea cada número a una cifra y estima.',
            { filas: [{ tex: '$296 \\cdot 31$', r: '9 · 10³' }, { tex: '$61 \\cdot 48$', r: '3 · 10³' }], fichas: ['9 · 10³', '9 · 10⁴', '3 · 10³', '3 · 10²', '6 · 10⁴'], pista: 'Escribe los dos redondeados, multiplica sus cifras y cuenta todos los ceros.' },
            '$300 \\cdot 30 = 9\\,000$ y $60 \\cdot 50 = 3\\,000$.')],
        ['Paso a paso: saltar al valor',
          xpMira('dibujo', 'Una ficha espera en el **6**. Hay que llevarla al valor de una potencia o de una raíz.', { dib: enteros, v: { p: 6, t: 'la ficha espera en 6', r: '' }, alto: 170 }, [
            ['Primero se calcula el valor; después se mira hacia qué lado queda.', {}],
            ['3 a la 2 es 3 · 3 = 9: queda a la derecha del 6.', { p: 9, t: '3²', r: '3 · 3 = 9' }],
            ['6 a la 0 vale 1, no 0 ni 6: queda a la izquierda.', { p: 1, t: '6⁰', r: '6⁰ = 1' }],
            ['La raíz de 100 es el número que por sí mismo da 100: 10.', { p: 10, t: '√100', r: '10 · 10 = 100' }],
            ['2 a la 3 es 2 · 2 · 2 = 8, no 2 · 3.', { p: 8, t: '2³', r: '2 · 2 · 2 = 8' }],
            ['Saberse cuadrados ayuda: 13 · 13 da 169 y 15 · 15 da 225.', { p: 13, t: '√169', r: '13 · 13 = 169' }],
          ], 'Potencia: multiplica la base tantas veces como diga el exponente (con 0, vale 1). Raíz: busca el lado.'),
          xpHaz('dibujo', 'La ficha espera en el 6. Llévala al valor de la raíz de **196**.',
            { alto: 166, v: { k: 6 }, manijas: [{ k: 'k', min: 0, max: 20, et: 'valor' }], metas: { k: 14 },
              dib: (v, K) => {
                const X = k => 20 + k * 15; let h = K.t(170, 20, '√196', 'b ta') + K.l(20, 52, 320, 52, 'lm');
                for (let k = 0; k <= 20; k++) h += K.l(X(k), 48, X(k), 56, 'lm') + (k % 2 ? '' : K.t(X(k), 76, `${k}`, 's tm'));
                return h + K.c(X(6), 52, 5, 'fn') + K.c(X(v.k), 52, 8, 'fo') + K.t(170, 100, `estás en ${Math.round(v.k)}`, 'to');
              } },
            '$14 \\cdot 14 = 196$, así que $\\sqrt{196} = 14$.')],
        ['Paso a paso: parejas de 2 y 5',
          xpMira('dibujo', '¿Cuántas **cifras** tiene $2^4 \\cdot 5^6$? Las cifras son los dígitos con que se escribe un número.', { dib: parejas, v: { x: 0, s: 0, t: 'cuatro doses y seis cincos', r: '', n: '' }, alto: 188 }, [
            ['No hay que calcular todo. En un producto se puede cambiar el orden.', {}],
            ['Un 2 con un 5 hacen 10, y multiplicar por 10 es agregar un cero.', { x: 1, r: '2 · 5 = 10' }],
            ['Con cuatro doses se arman cuatro parejas: cuatro dieces.', { x: 4, t: 'cuatro parejas', r: '10⁴ = 10 000' }],
            ['Sobran dos cincos sin pareja.', { s: 1, n: 'sobran: 5 · 5 = 25' }],
            ['Se multiplica lo que sobró por los dieces: 25 · 10 000.', { r: '25 · 10 000 = 250 000' }],
            ['250 000 se escribe con seis dígitos: tiene 6 cifras.', { n: '2 y 5, y detrás 4 ceros: 6 cifras' }],
          ], 'Junta cada 2 con un 5 para formar dieces; lo que sobre multiplica a un 1 con ceros.'),
          xpHaz('casillas', 'Ahora con $2^5 \\cdot 5^3$.',
            { filas: [{ tex: '$\\text{doses que sobran}$', r: '2' }, { tex: '$\\text{ceros de los dieces}$', r: '3' }, { tex: '$\\text{cifras del resultado}$', r: '4' }], fichas: ['2', '3', '4', '5', '8'], pista: 'Cuenta cuántas parejas se arman; calcula lo que sobra y pégale los ceros.' },
            'Tres parejas y sobran dos doses: $4 \\cdot 1\\,000 = 4\\,000$, de 4 cifras.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Los tres errores más comunes con potencias. Míralos antes de seguir.', { dib: errores, v: { m1: '10⁴ = 40', b1: '10⁴ = 10 000', f1: 0, m2: '(2³)² = 2⁵', b2: '(2³)² = 2⁶', f2: 0, m3: '8⁰ = 0', b3: '8⁰ = 1', f3: 0 }, alto: 192 }, [
            ['Error 1: multiplicar la base por el exponente.', { f1: 1 }],
            ['10 a la 4 son cuatro dieces multiplicados: diez mil, no cuarenta.', {}],
            ['Error 2: sumar los exponentes cuando es potencia de potencia.', { f2: 1 }],
            ['El grupo de tres doses está dos veces: se multiplica, son seis.', {}],
            ['Error 3: creer que con exponente 0 el resultado es 0.', { f3: 1 }],
            ['Ante la duda, escribe los factores uno por uno y cuéntalos.', {}],
          ], 'Potencia de potencia: los exponentes se multiplican. Misma base multiplicada: se suman. Exponente 0: da 1.'),
          xpHaz('casillas', 'Resuelve sin caer en las trampas.',
            { filas: [{ tex: '$(5^4)^2$', r: '5⁸' }, { tex: '$9^0$', r: '1' }, { tex: '$10^2$', r: '100' }], fichas: ['5⁶', '5⁸', '0', '1', '20', '100'], pista: 'Cuenta grupos iguales en la primera y factores en la última.' },
            '$4 \\cdot 2 = 8$ factores; $9^0 = 1$; y $10^2 = 10 \\cdot 10 = 100$.')],
        ['Paso a paso: del área al borde',
          xpMira('dibujo', 'El **perímetro** es la medida del borde: la suma de los cuatro lados. Hallémoslo conociendo solo el área.', { dib: borde, v: { p: 0, t: 'tapete cuadrado', a: '', l: '', r: '' }, alto: 198 }, [
            ['Este tapete cuadrado cubre 40 metros cuadrados de piso.', { a: '40 m²' }],
            ['El lado es la raíz del área. 40 está entre 36 y 49.', { l: '√40', r: 'el lado está entre 6 y 7' }],
            ['Probamos 6.3: por sí mismo da 39.69, muy cerca de 40.', { l: '≈ 6.3 m', r: '6.3 · 6.3 = 39.69' }],
            ['El borde son cuatro lados iguales.', { p: 1, t: 'el borde: cuatro lados' }],
            ['Cuatro por 6.3 son 25.2: el perímetro es cerca de 25 metros.', { r: '4 · 6.3 = 25.2 m' }],
            ['El área se mide en m² y es lo de adentro; el perímetro, en m, es el borde.', { r: 'área adentro, perímetro afuera' }],
          ], 'De área a perímetro en un cuadrado: saca la raíz para tener el lado y multiplícalo por 4.'),
          xpHaz('casillas', 'Un cuadrado tiene **20 m²** de área. Estima su lado y su perímetro.',
            { filas: [{ tex: '$\\text{lado}$', r: '4.5 m' }, { tex: '$\\text{perímetro}$', r: '18 m' }], fichas: ['4.5 m', '5 m', '10 m', '18 m', '80 m'], pista: 'Busca un número que por sí mismo dé casi 20 y luego suma los cuatro lados.' },
            '$4.5^2 = 20.25$, casi 20; el borde mide $4 \\cdot 4.5 = 18$ m.')]],
    },
    practica: {
      'Paso a paso: rondas que multiplican': ['crece-factor'],
      'Paso a paso: veces el área': ['cuadrado-justo'],
      'Paso a paso: grupos y sueltos': ['exponentes-justos'],
      'Paso a paso: la misma potencia': ['misma-potencia'],
      'Paso a paso: acorralar una raíz': ['raiz-bandera'],
      'Paso a paso: con decimales': ['cuelga-decimales'],
      'Paso a paso: estimar un producto': ['estima-diez'],
      'Paso a paso: saltar al valor': ['lanza-potencia'],
      'Paso a paso: parejas de 2 y 5': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
    cierre: 'Potencias, áreas, leyes contando factores, raíces, decimales, estimación y los errores que más se repiten.',
  });
}
;
//#archivo js/explora-det-pu-cn.js
// Lecciones muy detalladas del mundo «pu-cn» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-co.js
// Lecciones muy detalladas del mundo «pu-co» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-dt.js
// Lecciones muy detalladas del mundo «pu-dt» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-ec.js
// Lecciones muy detalladas del mundo «pu-ec» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-es.js
// Lecciones muy detalladas del mundo «pu-es» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-fu.js
// Lecciones muy detalladas del mundo «pu-fu» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-gr.js
// Lecciones muy detalladas del mundo «pu-gr» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-in.js
// Lecciones muy detalladas del mundo «pu-in» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-lf.js
// Lecciones muy detalladas del mundo «pu-lf» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-lo.js
// Lecciones muy detalladas del mundo «pu-lo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-nu.js
// Lecciones muy detalladas del mundo «pu-nu» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-op.js
// Lecciones muy detalladas del mundo «pu-op» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-pb.js
// Lecciones muy detalladas del mundo «pu-pb» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-pr.js
// Lecciones muy detalladas del mundo «pu-pr» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-rf.js
// Lecciones muy detalladas del mundo «pu-rf» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-se.js
// Lecciones muy detalladas del mundo «pu-se» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-pu-vo.js
// Lecciones muy detalladas del mundo «pu-vo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
;
//#archivo js/explora-det-icf-ma-cuentas.js
// Lecciones muy detalladas del mundo «icf-ma-cuentas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Es la
// base de todo: se supone que no se saben las tablas ni dividir. Cada signo se explica, antes de cada ejercicio hay un «Paso a paso»
// y los ejercicios van intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación.
{
  const R = Math.round, clip = x => Math.max(0, Math.min(1, x));
  const mil = n => String(R(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 8, y, 158, 32, v[`m${i}`], 'ff') + K.l(26, y + 28, 148, y + 28, 'lf') + caja(K, 174, y, 158, 32, v[`b${i}`], 'fo'));
    }
    return h;
  };
  // Casillas de la tabla de posiciones centradas.
  const posiciones = (K, rot, cifras, y, luz = -1, paso = 70) => rot.map((t, i) => {
    const x = 170 + (i - (rot.length - 1) / 2) * paso, w = paso - 8;
    return K.t(x, y - 8, t, i === luz ? 's tg' : 's tm') + K.r(x - w / 2, y, w, 46, i === luz ? 'fg' : 'fc', 8) + K.t(x, y + 32, cifras[i] ?? '', 'B');
  }).join('');
  // Recta de lo a hi con n marcas iguales.
  const rayas = (K, y, n, x0 = 24, x1 = 316) => K.l(x0 - 8, y, x1 + 8, y, 'lm') + Array.from({ length: n + 1 }, (_, i) => K.l(x0 + i * (x1 - x0) / n, y - 6, x0 + i * (x1 - x0) / n, y + 6, 'lm')).join('');

  // ============================================================================================ 1 · valor posicional
  const cifras = (v, K) => {
    let h = '';
    for (let i = 0; i < 6; i++) h += K.f(v.p, K.c(110 + i * 24, 30, 9, 'fg'));
    for (let i = 0; i < 10; i++) h += K.f(clip(v.k - i), K.r(11 + i * 32, 62, 30, 38, (v.z > 0.5 && (i === 0 || i === 9)) ? 'fg' : 'fa', 6) + K.t(26 + i * 32, 88, i, 'b'));
    h += K.f(v.n, K.t(170, 128, 'cada una es una cifra', 'ta'));
    return h + K.f(v.d, K.t(100, 172, '10', 'B tg') + K.t(214, 168, 'dos cifras juntas', 's tg'));
  };
  const bloques = (v, K) => {
    const c = R(v.c), d = R(v.d), u = R(v.u);
    let h = '';
    for (let i = 0; i < c; i++) { const x = 14 + i * 62; h += K.r(x, 14, 56, 56, 'fa', 2); for (let j = 1; j < 10; j++) h += K.l(x + j * 5.6, 14, x + j * 5.6, 70, 'lr') + K.l(x, 14 + j * 5.6, x + 56, 14 + j * 5.6, 'lr'); }
    for (let i = 0; i < d; i++) { const x = 150 + i * 14; h += K.r(x, 14, 9, 56, 'fg', 1); for (let j = 1; j < 10; j++) h += K.l(x, 14 + j * 5.6, x + 9, 14 + j * 5.6, 'lr'); }
    for (let i = 0; i < u; i++) h += K.r(228 + (i % 5) * 20, 18 + Math.floor(i / 5) * 20, 12, 12, 'ff', 1);
    h += ['centenas', 'decenas', 'unidades'].map((t, i) => K.t(72 + i * 98, 94, t, 's tm') + K.r(44 + i * 98, 104, 56, 40, 'fc', 8)).join('');
    h += (v.tc > 0.5 || v.t > 0.5 ? K.t(72, 132, c, 'B') : '') + (v.td > 0.5 || v.t > 0.5 ? K.t(170, 132, d, 'B') : '') + (v.tu > 0.5 || v.t > 0.5 ? K.t(268, 132, u, 'B') : '');
    return h + (v.tu > 0.5 || v.t > 0.5 ? K.t(170, 176, `el número: ${100 * c + 10 * d + u}`, 'b to') : '');
  };
  const dictado = (v, K) => K.f(v.a, K.t(170, 24, 'dos mil trescientos nueve', 'ta')) +
    posiciones(K, ['millar', 'centena', 'decena', 'unidad'], [v.m > 0.5 ? '2' : '', v.c > 0.5 ? '3' : '', v.d > 0.5 ? '0' : '', v.u > 0.5 ? '9' : ''], 64, v.u > 0.5 ? 3 : v.d > 0.5 ? 2 : v.c > 0.5 ? 1 : v.m > 0.5 ? 0 : -1) +
    K.f(v.u, K.t(170, 150, '2 309', 'B to'));
  const ruedas = (v, K) => posiciones(K, ['millar', 'centena', 'decena', 'unidad'], [R(v.m), R(v.c), R(v.d), R(v.u)], 18, -1, 70);
  const rectaIntro = (v, K) => {
    const X = i => 24 + i * 29.2, y = 92, esc = v.k > 5 ? 10 : 1;
    let h = K.f(v.a, rayas(K, y, 10) + Array.from({ length: 11 }, (_, i) => K.t(X(i), y + 24, i * esc, 's')).join(''));
    h += K.f(v.f, K.ar(200, 56, 314, 56, 'la gr') + K.t(257, 44, 'crece', 's ta'));
    h += K.f(clip(v.p), K.c(X(v.p), y, 7, 'fg') + K.t(X(v.p), y - 16, R(v.p) * esc, 'tg'));
    return h + K.f(v.s, K.cota(X(2), 134, X(3), 134, 'un espacio'));
  };
  const cuenta400 = (v, K) => {
    const X = i => 24 + i * 29.2, y = 100;
    let h = K.f(v.a, rayas(K, y, 10) + K.t(X(0), y + 26, '0', 's') + K.t(X(10), y + 26, '400', 's'));
    for (let i = 1; i <= 10; i++) h += K.f(clip(v.c - i + 1), K.t(X(i - 0.5), y + 26, i === 10 ? '' : i, 's tm'));
    h += K.f(v.v, K.t(170, 28, 'cada espacio vale 40', 'ta'));
    for (let i = 0; i < v.j - 0.02 && i < 7; i++) h += K.arc(X(i + 0.5), y, 14.6, 180, 180 - 180 * clip(v.j - i), 'la gr');
    h += K.f(clip(v.j), K.t(X(Math.min(7, v.j)), y - 26, 40 * R(v.j), 'tg'));
    return h + K.f(v.p, K.c(X(7), y, 7, 'fg') + K.t(170, 158, '7 espacios de 40: 280', 'b to'));
  };
  const linea600 = (v, K) => {
    const X = n => 24 + n * 292 / 600;
    return rayas(K, 90, 12) + K.t(X(0), 116, '0', 's') + K.t(X(600), 116, '600', 's') + K.t(170, 30, 'busca el 450', 'ta') + K.f(1, K.c(X(v.x), 90, 5, 'fg'));
  };
  const redondea2683 = (v, K) => {
    const X = m => 40 + (m - 2600) * 2.6, y = 100;
    let h = rayas(K, y, 10, 40, 300);
    h += K.f(v.a, K.c(X(2683), y, 6, 'fG') + K.t(X(2683), 72, '2 683', 'b tg'));
    h += K.f(v.b, K.t(40, 128, '2 600', 'ta') + K.t(300, 128, '2 700', 'ta'));
    h += K.f(v.m, K.l(X(2650), y - 10, X(2650), y + 10, 'lf gr') + K.t(X(2650), 148, 'mitad 2 650', 's tf'));
    h += K.f(v.d, K.l(X(2683) + 4, 86, X(2700), 86, 'la gr') + K.t(300, 46, 'cerca de 2 700', 's ta', 'end'));
    h += K.f(v.r, K.t(170, 178, '2 683 ≈ 2 700', 'b to'));
    return h + K.f(v.t, K.t(170, 24, 'a los miles: 2 683 ≈ 3 000', 's tg'));
  };
  const franja = (K, v, lo, hi, flag) => {
    const X = m => 40 + (m - lo) / (hi - lo) * 260;
    let h = rayas(K, 90, 8, 40, 300);
    for (let n = lo; n <= hi; n += 100) h += K.t(X(n), 114, mil(n), 's');
    return h + K.c(X(flag), 90, 5, 'fG') + K.t(X(flag), 66, mil(flag), 'tg') + K.l(X(v.r), 122, X(v.r), 134, 'la') + K.t(170, 24, 'tu redondeo va abajo', 's tm');
  };
  const canje = (v, K) => {
    const a = R(v.a), d = 5 + a, u = 34 - 10 * a;
    let h = K.t(90, 18, `decenas: ${d}`, 's tg') + K.t(250, 18, `sueltas: ${u}`, 's tf') + K.r(20, 28, 140, 140, 'fc', 8) + K.r(180, 28, 140, 140, 'fc', 8);
    for (let i = 0; i < d; i++) h += K.c(40 + (i % 5) * 25, 46 + Math.floor(i / 5) * 25, 9, 'fg');
    for (let i = 0; i < u; i++) h += K.c(200 + (i % 5) * 25, 42 + Math.floor(i / 5) * 18, 7, 'ff');
    return h + K.f(v.r, K.t(170, 194, 'siguen siendo 84', 'b to'));
  };
  const empaques = (v, K) => {
    const r = (y, f, t, n, tono) => K.f(f, caja(K, 16, y, 180, 32, t, tono) + K.t(262, y + 22, n, 'b'));
    let h = r(12, v.a, '3 cajas de mil', '3 000', 'fa') + r(52, v.b, '21 bolsas de cien', '2 100', 'fg') + r(92, v.c, '4 sueltas', '4', 'ff');
    h += K.f(v.t, K.l(220, 130, 306, 130) + K.t(262, 152, '5 104', 'B to'));
    return h + K.f(v.r, K.t(170, 188, '5 mil, 1 cien, 0 dieces y 4 unos', 's ta'));
  };

  xpDetalla('icf-ma-cuentas-1', {
    antes: [
      ['Desde cero: las diez cifras',
        xpMira('dibujo', 'Empecemos desde cero: ¿con qué se escriben los números? Con **diez signos** llamados cifras.', { dib: cifras, v: { p: 0, k: 0, n: 0, z: 0, d: 0 }, alto: 184 }, [
          ['Un número sirve para decir cuántos hay: cuántas frutas, cuántos pesos.', { p: 1 }],
          ['Para escribirlos usamos diez signos, del 0 al 9.', { k: 10 }],
          ['Cada uno de esos signos se llama cifra, o también dígito.', { n: 1 }],
          ['El 0 quiere decir que no hay nada y el 9 es la cifra más grande.', { z: 1 }],
          ['¿Y después del 9? Se acaban los signos: toca juntar dos cifras.', { d: 1 }, '$10$'],
        ], 'Con diez cifras, del 0 al 9, se escriben todos los números juntándolas en distintos lugares.'),
        xpHaz('casillas', 'Escribe la cifra de cada cantidad.', { filas: [{ tex: '$\\text{cuatro}$', r: '4' }, { tex: '$\\text{ninguno}$', r: '0' }, { tex: '$\\text{siete}$', r: '7' }], fichas: ['4', '0', '7', '1', '10'], pista: 'Si no hay nada, hay una cifra para eso.' },
          'Cuatro es 4, ninguno es 0 y siete es 7.')],
    ],
    luego: {
      'El lugar de cada cifra': [['Paso a paso: contar bloques',
        xpMira('dibujo', 'Los números se pueden armar con **bloques**: placas de cien, barras de diez y cubitos.', { dib: bloques, v: { c: 0, d: 0, u: 0, tc: 0, td: 0, tu: 0, t: 0 }, alto: 190 }, [
          ['En la mesa hay bloques de tres tamaños. Primero las placas de cien.', { c: 2 }],
          ['Cuento 2 placas: escribo 2 en las centenas.', { tc: 1 }],
          ['Luego las barras de diez: hay 4. Van en las decenas.', { d: 4, td: 1 }],
          ['Al final los cubitos sueltos: son 7. El número es 247.', { u: 7, tu: 1 }, '$247$'],
          ['Otra mesa: 1 placa, ninguna barra y 5 cubitos.', { c: 1, d: 0, u: 5 }],
          ['En las decenas va un 0: el número es 105 y no 15.', { t: 1 }, '$105$'],
        ], 'Cuenta cada tamaño por separado y escribe su cifra en su columna; si no hay, escribe 0.'),
        xpHaz('casillas', '¿Qué número forman estos bloques?', { filas: [{ tex: '$\\text{4 placas y 1 barra}$', r: '410' }, { tex: '$\\text{4 placas y 1 cubito}$', r: '401' }], fichas: ['410', '401', '41', '4 100', '14'], pista: 'Son tres columnas: la que no tiene bloques lleva 0.' },
          '410 no tiene cubitos y 401 no tiene barras.')]],
      'El cero guarda el puesto': [['Paso a paso: formar un número',
        xpMira('dibujo', 'Cuando un número se **dice en palabras**, se arma columna por columna.', { dib: dictado, v: { a: 0, m: 0, c: 0, d: 0, u: 0 }, alto: 162 }, [
          ['Me dictan «dos mil trescientos nueve». Lo parto en pedazos.', { a: 1 }],
          ['«Dos mil» son 2 millares: escribo 2 en esa columna.', { m: 1 }, '$2\\,000$'],
          ['«Trescientos» son 3 centenas.', { c: 1 }, '$300$'],
          ['Nadie nombró decenas: en esa columna pongo 0.', { d: 1 }, '$0$'],
          ['«Nueve» son 9 unidades. El número queda 2 309.', { u: 1 }, '$2\\,309$'],
        ], 'Cada pedazo de la frase llena una columna; las que no se nombran llevan 0.'),
        xpHaz('dibujo', 'Forma «cinco mil setecientos dos» moviendo las cuatro perillas.', { dib: ruedas, v: { m: 0, c: 0, d: 0, u: 0 }, metas: { m: 5, c: 7, d: 0, u: 2 }, alto: 250,
          manijas: [{ k: 'm', min: 0, max: 9, paso: 1, et: 'millar' }, { k: 'c', min: 0, max: 9, paso: 1, et: 'centena' }, { k: 'd', min: 0, max: 9, paso: 1, et: 'decena' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'unidad' }],
          lee: v => `$${v.m}\\,${v.c}${v.d}${v.u}$`, dice: v => (v.d ? 'La frase no nombra decenas.' : 'Revisa cada pedazo de la frase.') }, 'Cinco mil setecientos dos es 5 702: no hay decenas.')],
        ['Desde cero: la recta numérica',
          xpMira('dibujo', 'Una **recta numérica** pone los números en fila, a la misma distancia uno de otro.', { dib: rectaIntro, v: { a: 0, f: 0, k: 0, p: 0, s: 0 }, alto: 164 }, [
            ['Sobre una línea se ponen rayitas igual de separadas.', { a: 1 }],
            ['Empieza en 0 y los números crecen hacia la derecha.', { f: 1 }],
            ['A veces las rayitas no van de uno en uno: aquí van de diez en diez.', { k: 10 }],
            ['Mientras más a la derecha está un número, más grande es.', { p: 7 }, '$70$'],
            ['Entre dos rayitas hay un espacio, y todos valen lo mismo.', { s: 1 }],
          ], 'En la recta los números crecen hacia la derecha y todos los espacios valen igual.'),
          xpHaz('recta', 'Arrastra la ficha hasta el número 9.', { modo: 'llegar', min: 0, max: 12, desde: 2, meta: 9 }, 'El 9 está nueve espacios a la derecha del 0.')],
        ['Paso a paso: ubicar en la recta',
          xpMira('dibujo', 'Si solo hay **pocos números escritos**, primero se descubre cuánto vale cada espacio.', { dib: cuenta400, v: { a: 0, c: 0, v: 0, j: 0, p: 0 }, alto: 172 }, [
            ['Solo están escritos el 0 y el 400, con rayitas en medio.', { a: 1 }],
            ['Cuento los espacios del 0 al 400: son 10.', { c: 10 }],
            ['Diez espacios iguales hacen 400: cada uno vale 40, porque 10 veces 40 es 400.', { v: 1 }, '$10 \\cdot 40 = 400$'],
            ['Para ubicar el 280 avanzo de 40 en 40.', { j: 7 }, '$40, 80, 120, \\ldots, 280$'],
            ['Di 7 saltos desde el 0: ahí queda el 280.', { p: 1 }, '$7 \\cdot 40 = 280$'],
          ], 'Cuenta los espacios entre dos números escritos, averigua cuánto vale cada uno y salta desde ahí.'),
          xpHaz('dibujo', 'Hay 12 espacios iguales entre 0 y 600. Mueve el punto hasta el 450.', { dib: linea600, v: { x: 0 }, metas: { x: 450 }, alto: 190,
            manijas: [{ k: 'x', min: 0, max: 600, paso: 50, et: 'punto', r: 11, en: v => [24 + v.x * 292 / 600, 90], de: x => (x - 24) * 600 / 292 }],
            dice: v => (v.x > 450 ? 'Te pasaste: cada espacio vale 50.' : v.x < 450 ? 'Falta: cada espacio vale 50.' : 'Ahí está el 450.') }, '12 espacios hacen 600: cada uno vale 50 y 450 está a 9 espacios.')],
      ],
      'Redondear': [['Paso a paso: redondear en la recta',
        xpMira('dibujo', 'Para redondear a la **centena** se buscan las dos centenas que encierran el número.', { dib: redondea2683, v: { a: 0, b: 0, m: 0, d: 0, r: 0, t: 0 }, alto: 188 }, [
          ['Redondeemos 2 683 a la centena.', { a: 1 }],
          ['Lo encierran 2 600 y 2 700.', { b: 1 }],
          ['La mitad entre las dos es 2 650.', { m: 1 }, '$2\\,650$'],
          ['2 683 ya pasó la mitad: está más cerca de 2 700.', { d: 1 }],
          ['A la centena queda 2 700.', { r: 1 }, '$2\\,683 \\approx 2\\,700$'],
          ['A los miles las vecinas son 2 000 y 3 000: queda 3 000.', { t: 1 }, '$2\\,683 \\approx 3\\,000$'],
        ], 'La unidad a la que se redondea decide las dos vecinas; se escoge la más cercana.'),
        xpHaz('dibujo', 'Redondea 5 218 a la centena: mueve la bandera de abajo.', { dib: (v, K) => franja(K, v, 5000, 5400, 5218), v: { r: 5000 }, metas: { r: 5200 }, alto: 190,
          manijas: [{ k: 'r', min: 5000, max: 5400, paso: 100, et: 'redondeo', r: 11, en: v => [40 + (v.r - 5000) * 0.65, 146], de: x => 5000 + (x - 40) / 0.65 }],
          dice: v => (v.r === 5200 ? 'Esa es la centena más cercana.' : 'Mira cuál centena está más cerca de 5 218.') }, '5 218 está a 18 de 5 200 y a 82 de 5 300.')],
        ['Paso a paso: cambiar de a diez',
          xpMira('dibujo', 'Cuando hay **diez o más** en una columna, diez se **cambian** por uno de la siguiente.', { dib: canje, v: { a: 0, r: 0 }, alto: 204 }, [
            ['Hay 5 fichas de diez y 34 sueltas. Son demasiadas sueltas.', {}],
            ['Junto 10 sueltas y las cambio por una ficha de diez.', { a: 1 }],
            ['Repito: quedan 7 de diez y 14 sueltas. Aún hay diez o más.', { a: 2 }],
            ['Otro cambio: 8 de diez y 4 sueltas. Ya ninguna pasa de 9.', { a: 3 }, '$84$'],
            ['La cantidad no cambió: 50 más 34 también era 84.', { r: 1 }, '$50 + 34 = 84$'],
          ], 'Cambiar diez unidades por una decena no cambia la cantidad: solo la escribe bien.'),
          xpHaz('casillas', 'Cambia de a diez y escribe el número.', { filas: [{ tex: '$\\text{3 decenas y 25 unidades}$', r: '55' }, { tex: '$\\text{1 centena y 16 decenas}$', r: '260' }], fichas: ['55', '260', '325', '116', '45'], pista: 'Primero cambia cada grupo de diez y después escribe cada columna.' },
            '$30 + 25 = 55$ y $100 + 160 = 260$.')]],
      'Más difícil: miles y millones': [['Paso a paso: sumar empaques',
        xpMira('dibujo', 'Contar mercancía empacada es **sumar lo que aporta cada clase** de empaque.', { dib: empaques, v: { a: 0, b: 0, c: 0, t: 0, r: 0 }, alto: 198 }, [
          ['Tres cajas de mil tornillos son 3 000.', { a: 1 }, '$3 \\cdot 1\\,000$'],
          ['Veintiuna bolsas de cien son 2 100: veinte ya hacen 2 000.', { b: 1 }, '$21 \\cdot 100$'],
          ['Quedan 4 tornillos sueltos.', { c: 1 }],
          ['Se suma por lugares: 3 000 y 2 100 y 4.', { t: 1 }, '$3\\,000 + 2\\,100 + 4 = 5\\,104$'],
          ['En 5 104 hay 5 millares, 1 centena, 0 decenas y 4 unidades.', { r: 1 }],
        ], 'Calcula lo que aporta cada empaque y suma; si una columna pasa de 9, se convierte en la siguiente.'),
        xpHaz('fichas', 'Hay 2 cajas de mil, 15 bolsas de cien y 9 sueltas. Pon cada parte y el total.', { slots: fila('cajas', 'bolsas', 'total'), fichas: ['2 000', '1 500', '3 509', '150', '2 159', '200'], meta: ['2 000', '1 500', '3 509'], alto: 96, pista: 'Quince cienes son más que mil.' },
          '$2\\,000 + 1\\,500 + 9 = 3\\,509$.')],
        ['Errores comunes al escribir y redondear',
          xpMira('dibujo', 'Cuatro **errores comunes**. Míralos bien para no caer.', { dib: errores, v: { f1: 0, f2: 0, f3: 0, f4: 0, m1: 'mil cinco: 15', b1: 'mil cinco: 1 005', m2: '999 > 1 000', b2: '1 000 > 999', m3: '4 249 ≈ 4 300', b3: '4 249 ≈ 4 200', m4: '3 520 ≈ 3 000', b4: '3 520 ≈ 4 000' }, alto: 200 }, [
            ['Olvidar los ceros: «mil cinco» no es 15, es 1 005.', { f1: 1 }],
            ['Mirar solo la primera cifra: 1 000 gana porque tiene más cifras.', { f2: 1 }],
            ['4 249 no llega a la mitad, que es 4 250: se redondea hacia abajo.', { f3: 1 }],
            ['No siempre se baja: 3 520 ya pasó la mitad y sube a 4 000.', { f4: 1 }],
            ['La regla: halla la mitad y mira si el número ya la pasó.', { f1: 0.4, f2: 0.4 }],
          ], 'Escribe los ceros que guardan puesto, cuenta cifras al comparar y compara con la mitad al redondear.'),
          xpHaz('casillas', 'Redondea con cuidado a la **centena**.', { filas: [{ tex: '$8\\,349$', r: '8 300' }, { tex: '$8\\,350$', r: '8 400' }], fichas: ['8 300', '8 400', '8 000', '8 500'], pista: 'La mitad entre 8 300 y 8 400 es 8 350.' },
            '8 349 no llega a la mitad; 8 350 está justo en ella y sube.')]],
    },
    practica: {
      'Paso a paso: contar bloques': ['mc-bloques'], 'Paso a paso: formar un número': ['mc-ruedas'], 'Paso a paso: ubicar en la recta': ['mc-ubica'],
      'Paso a paso: redondear en la recta': ['mc-redondea'], 'Paso a paso: cambiar de a diez': ['mc-canjea'], 'Paso a paso: sumar empaques': ['completa-solucion'],
      'Errores comunes al escribir y redondear': ['caza-error'],
    },
  });

  // ============================================================================================ 2 · operar por partes
  const juntar = (v, K) => {
    const celda = i => [40 + (i % 5) * 24 + (i >= 10 ? 150 : 0), 40 + (Math.floor(i / 5) % 2) * 26];
    let h = K.r(26, 24, 126, 58, 'fc', 8) + K.r(176, 24, 126, 58, 'fc', 8);
    const n = R(v.a) + R(v.b);
    for (let i = 0; i < n; i++) { const quita = i >= n - R(v.q); const [x, y] = celda(i); h += K.c(x, y + 4, 9, quita ? 'fc d' : i < 8 ? 'fa' : i < 10 && v.t > 0.5 ? 'ff' : 'fg'); }
    h += K.t(170, 116, R(v.q) ? `quedan ${n - R(v.q)}` : R(v.b) ? `hay ${n}` : `hay ${n}`, 'b ta');
    return h + K.f(v.t, K.t(170, 144, '8 + 2 = 10 y 10 + 3 = 13', 's tf')) + K.f(v.n, K.t(170, 174, 'suma o total · diferencia', 's tg'));
  };
  const prestar = (v, K) => {
    let h = '';
    const rota = v.r > 0.5, quita = v.q > 0.5;
    for (let i = 0; i < 4; i++) {
      if (i === 3 && rota) continue;
      h += K.r(30 + i * 22, 14, 13, 90, quita && i === 2 ? 'fc d' : 'fg', 2);
    }
    const u = rota ? 11 : 1;
    for (let i = 0; i < u; i++) h += K.r(150 + (i % 4) * 30, 18 + Math.floor(i / 4) * 30, 16, 16, quita && i >= u - 7 ? 'fc d' : 'ff', 2);
    h += K.f(v.s, K.t(170, 134, '3 barras y 11 cubitos', 'ta'));
    return h + K.f(v.t, K.t(170, 168, '41 − 17 = 24', 'b to'));
  };
  const grupos = (v, K) => {
    const f = Math.max(1, R(v.f)), gira = v.g > 0.5, filas = gira ? 6 : f, cols = gira ? 3 : 6;
    let h = '';
    for (let i = 0; i < filas; i++) for (let j = 0; j < cols; j++) h += K.c(170 + (j - (cols - 1) / 2) * 24, 18 + i * 22, 8, 'fa');
    h += K.t(170, 164, gira ? '6 filas de 3: 18' : `${f} ${f === 1 ? 'fila' : 'filas'} de 6: ${6 * f}`, 'b ta');
    return h + K.t(170, 192, v.z > 0.5 ? '7 · 1 = 7 y 7 · 0 = 0' : v.p > 0.5 ? 'factores · factores = producto' : v.n > 0.5 ? '3 · 6 se lee «tres por seis»' : '', 's tg');
  };
  const tablaSiete = (v, K) => {
    let h = K.t(170, 16, 'la tabla del 7', 's tm');
    for (let i = 0; i < 10; i++) h += K.f(clip(v.k - i), K.r(13 + (i % 5) * 64, 26 + Math.floor(i / 5) * 34, 58, 28, 'fa', 8) + K.t(42 + (i % 5) * 64, 45 + Math.floor(i / 5) * 34, 7 * (i + 1), ''));
    const t = (f, y, s, c) => K.f(f, caja(K, 30, y, 280, 26, s, 'fc', c));
    return h + t(v.d, 100, '4 · 7 = 14 + 14 = 28', 's ta') + t(v.c, 130, '5 · 8 = 80 ÷ 2 = 40', 's tg') + t(v.n, 160, '9 · 6 = 60 − 6 = 54', 's tf') + t(v.z, 190, '34 · 100 = 3 400', 's to');
  };
  const rect = (v, K) => {
    const x0 = 46, w = 270, wd = 226;
    let h = K.f(v.a, K.r(x0, 40, w, 84, 'fc', 3) + K.t(28, 87, '9', 'b') + K.t(x0 + w / 2, 146, '9 estantes de 35 cajas', 's tm'));
    h += K.f(v.c, K.r(x0, 40, wd - 2, 84, 'fa', 3) + K.r(x0 + wd + 2, 40, w - wd - 2, 84, 'fg', 3) + K.t(x0 + wd / 2, 30, '30', 'ta') + K.t(x0 + wd + (w - wd) / 2, 30, '5', 'tg'));
    h += K.f(v.g, K.t(x0 + wd / 2, 90, '270', 'B')) + K.f(v.h, K.t(x0 + wd + (w - wd) / 2 + 1, 88, '45', 'b'));
    return h + K.f(v.t, K.t(170, 174, '270 + 45 = 315', 'b to'));
  };
  const billetes = (v, K) => {
    const d = R(v.d), c = R(v.c), u = R(v.u), diez = 7 - 3 * d - c, uno = 5 + 10 * c - 3 * u;
    let h = K.t(14, 14, 'sin repartir', 's tm', 'start');
    for (let i = 0; i < diez; i++) h += K.r(14 + i * 24, 22, 20, 20, 'fa', 3) + K.t(24 + i * 24, 36, '10', 's');
    for (let i = 0; i < uno; i++) h += K.r(20 + diez * 24 + i * 12, 22, 9, 20, 'fg', 2);
    if (!diez && !uno) h += K.t(170, 36, 'no sobra nada', 's to');
    for (let j = 0; j < 3; j++) {
      const x = 14 + j * 106;
      h += K.r(x, 54, 100, 116, 'fc', 10) + K.c(x + 50, 70, 8, 'fk');
      for (let i = 0; i < d; i++) h += K.r(x + 14, 86 + i * 20, 30, 15, 'fa', 3);
      for (let i = 0; i < u; i++) h += K.r(x + 54 + (i % 3) * 13, 86 + Math.floor(i / 3) * 20, 10, 15, 'fg', 2);
    }
    return h + K.f(v.t, K.t(170, 196, 'cada uno: 25 mil', 'b to'));
  };
  const sobra = (v, K) => {
    const k = R(v.k);
    let h = '';
    for (let i = 0; i < k; i++) { const x = 12 + (i % 5) * 64, y = 10 + Math.floor(i / 5) * 40; h += K.r(x, y, 58, 34, 'fn', 6) + [0, 1, 2, 3].map(j => K.c(x + 11 + j * 12, y + 17, 5, 'fa')).join(''); }
    const q = 33 - 4 * k;
    for (let i = 0; i < q; i++) h += K.c(18 + (i % 17) * 19, 108 + Math.floor(i / 17) * 20, 5, v.s > 0.5 ? 'fF' : 'fg');
    h += K.t(170, 160, k ? `${k} paquetes de 4: ${4 * k}` : '33 jugos', 'b ta');
    return h + K.f(v.r, K.t(170, 188, 'el resto es menor que 4', 's tg')) + K.f(v.s, K.t(300, 130, 'sobra 1', 's tf'));
  };
  const falta = (v, K) => {
    const b = R(v.b);
    let h = '';
    for (let i = 0; i < 5; i++) for (let j = 0; j < 8; j++) h += K.r(98 + j * 18, 20 + i * 18, 16, 16, j < b ? 'fa' : 'fn d', 2);
    h += K.t(80, 68, '5 filas', 's tm', 'end') + K.t(170, 134, b ? `5 · ${b} = ${5 * b}` : '5 · ? = 40', 'b ta');
    return h + K.f(v.t, K.t(170, 166, '40 ÷ 5 = 8', 'b to'));
  };
  const compraGrande = (v, K) => {
    const t = (f, y, s, tono, c = '') => K.f(f, caja(K, 30, y, 280, 28, s, tono, c));
    return t(v.a, 8, '14 gorras de 23 mil · pago 400', 'fc') + t(v.b, 44, '23 = 20 + 3', 'fa') + t(v.c, 80, '14 · 20 = 280  y  14 · 3 = 42', 'fg') + t(v.d, 116, 'costo: 280 + 42 = 322', 'fc', 'ta') + t(v.e, 152, 'devuelta: 400 − 322 = 78', 'fo', 'b');
  };

  xpDetalla('icf-ma-cuentas-2', {
    antes: [
      ['Desde cero: juntar y quitar',
        xpMira('dibujo', 'Empecemos desde cero. **Sumar** es juntar y **restar** es quitar. Los signos son + y −.', { dib: juntar, v: { a: 0, b: 0, t: 0, q: 0, n: 0 }, alto: 184 }, [
          ['Aquí hay 8 fichas. Sumar es juntarles más.', { a: 8 }],
          ['Llegan 5 y cuento hacia adelante: 9, 10, 11, 12, 13.', { b: 5 }, '$8 + 5 = 13$'],
          ['Un truco: completa 10 primero. A 8 le faltan 2 y quedan 3.', { t: 1 }, '$8 + 2 + 3 = 13$'],
          ['Restar es quitar. Ahora se van 6 de las 13.', { t: 0, q: 6 }, '$13 - 6 = 7$'],
          ['El resultado de sumar se llama suma; el de restar, diferencia.', { n: 1 }],
        ], 'Sumar junta y restar quita; completar 10 ayuda a sumar sin contar con los dedos.'),
        xpHaz('casillas', 'Suma y resta juntando o quitando.', { filas: [{ tex: '$7 + 6$', r: '13' }, { tex: '$15 - 8$', r: '7' }, { tex: '$9 + 9$', r: '18' }], fichas: ['13', '7', '18', '12', '8', '17'], pista: 'Para 7 + 6, primero llega a 10 y suma lo que falta.' },
          '$7 + 6 = 13$, $15 - 8 = 7$ y $9 + 9 = 18$.')],
    ],
    luego: {
      'Restar prestando': [['Paso a paso: prestar una decena',
        xpMira('dibujo', '**Prestar** es romper una barra de diez en diez cubitos para poder quitar.', { dib: prestar, v: { a: 0, r: 0, s: 0, q: 0, t: 0 }, alto: 182 }, [
          ['41 son 4 barras de diez y 1 cubito. Hay que quitar 17.', { a: 1 }],
          ['No hay 7 cubitos sueltos: rompo una barra en 10 cubitos.', { r: 1 }],
          ['Quedan 3 barras y 11 cubitos. Siguen siendo 41.', { s: 1 }, '$30 + 11 = 41$'],
          ['Quito 7 cubitos y 1 barra, que son los 17.', { q: 1 }],
          ['Quedan 2 barras y 4 cubitos: 41 − 17 = 24.', { t: 1 }, '$41 - 17 = 24$'],
        ], 'Prestar cambia una decena por diez unidades: la cantidad no cambia y ya se puede restar.'),
        xpHaz('fichas', 'En $95 - 49$, después de prestar, ¿qué queda arriba en cada columna?', { slots: fila('decenas', 'unidades'), fichas: ['8', '15', '9', '5', '14'], meta: ['8', '15'], alto: 96, pista: 'Quita una decena a las 9 y súmale diez unidades a las 5.' },
          'Arriba quedan 8 decenas y 15 unidades.')],
        ['Desde cero: qué es multiplicar',
          xpMira('dibujo', '**Multiplicar** es contar grupos iguales. El signo · o × se lee «por».', { dib: grupos, v: { f: 1, g: 0, n: 0, p: 0, z: 0 }, alto: 202 }, [
            ['Una fila tiene 6 puntos.', { f: 1 }, '$6$'],
            ['Con 3 filas iguales son 6 más 6 más 6.', { f: 3 }, '$6 + 6 + 6 = 18$'],
            ['Se escribe corto: 3 · 6. Se lee «tres por seis».', { n: 1 }, '$3 \\cdot 6 = 18$'],
            ['Si giro el dibujo hay 6 filas de 3: el mismo total.', { g: 1 }, '$3 \\cdot 6 = 6 \\cdot 3$'],
            ['Los números que se multiplican son factores; el resultado, producto.', { p: 1 }],
            ['Por 1 el número queda igual; por 0 queda 0, porque no hay grupos.', { z: 1 }, '$7 \\cdot 0 = 0$'],
          ], 'Multiplicar es repetir grupos iguales, y el orden de los factores no cambia el producto.'),
          xpHaz('casillas', 'Cuenta grupos iguales.', { filas: [{ tex: '$4 \\cdot 5$', r: '20' }, { tex: '$2 \\cdot 8$', r: '16' }, { tex: '$9 \\cdot 0$', r: '0' }], fichas: ['20', '16', '0', '9', '10', '18'], pista: '4 · 5 son cuatro grupos de 5.' },
            '$4 \\cdot 5 = 20$, $2 \\cdot 8 = 16$ y $9 \\cdot 0 = 0$.')],
        ['Las tablas sin adivinar',
          xpMira('dibujo', 'Las **tablas** no se adivinan: se arman sumando el mismo número, o con **atajos**.', { dib: tablaSiete, v: { k: 0, d: 0, c: 0, n: 0, z: 0 }, alto: 224 }, [
            ['La tabla del 7 se arma sumando 7 cada vez.', { k: 5 }, '$7, 14, 21, 28, 35$'],
            ['Sigue hasta 70: no hace falta saberla de golpe.', { k: 10 }, '$42, 49, 56, 63, 70$'],
            ['Por 4 es el doble del doble: 14 y 14.', { d: 1 }, '$4 \\cdot 7 = 28$'],
            ['Por 5 es la mitad de por 10.', { c: 1 }, '$5 \\cdot 8 = 40$'],
            ['Por 9 es por 10 y quitar una vez el número.', { n: 1 }, '$9 \\cdot 6 = 54$'],
            ['Por 10 o por 100 se agregan uno o dos ceros.', { z: 1 }, '$34 \\cdot 100 = 3\\,400$'],
          ], 'Una tabla se arma sumando; los atajos del 4, 5, 9 y 10 ahorran cuentas.'),
          xpHaz('rejilla', 'Toca las casillas que dan **24**: cruza cada fila con cada columna.', { f: 3, c: 3, filas: ['3', '4', '8'], cols: ['3', '6', '8'], rot: ['', '✓'], meta: [2, 4, 6], lleno: c => c.filter(x => x === 1).length >= 3, pista: 'Multiplica fila por columna en cada casilla.' },
            '$3 \\cdot 8$, $4 \\cdot 6$ y $8 \\cdot 3$ dan 24.'),
          xpHaz('casillas', 'Usa los atajos.', { filas: [{ tex: '$8 \\cdot 7$', r: '56' }, { tex: '$5 \\cdot 14$', r: '70' }, { tex: '$9 \\cdot 7$', r: '63' }], fichas: ['56', '70', '63', '54', '65', '72'], pista: '9 · 7 es 70 menos 7.' },
            '56, 70 y 63.')],
      ],
      'Multiplicar por partes': [['Paso a paso: partir un rectángulo',
        xpMira('dibujo', 'Un rectángulo de filas y columnas se **parte** para multiplicar con tablas fáciles.', { dib: rect, v: { a: 0, c: 0, g: 0, h: 0, t: 0 }, alto: 186 }, [
          ['Una bodega tiene 9 estantes con 35 cajas cada uno.', { a: 1 }, '$9 \\cdot 35$'],
          ['Parto el 35 en 30 y 5.', { c: 1 }, '$35 = 30 + 5$'],
          ['9 por 30: 9 por 3 son 27, y un cero.', { g: 1 }, '$9 \\cdot 30 = 270$'],
          ['9 por 5 son 45.', { h: 1 }, '$9 \\cdot 5 = 45$'],
          ['Juntos son 315 cajas.', { t: 1 }, '$270 + 45 = 315$'],
        ], 'Parte un factor en decenas y unidades; cada pedazo sale de una tabla.'),
        xpHaz('fichas', 'Calcula $6 \\cdot 73$ por partes.', { slots: fila('6 · 70', '6 · 3', 'total'), fichas: ['420', '18', '438', '42', '4 218', '423'], meta: ['420', '18', '438'], alto: 96, pista: '6 · 70 es 6 · 7 con un cero. Al final se suman las dos partes.' },
          '$420 + 18 = 438$.')]],
      'Dividir es repartir': [['Paso a paso: repartir billetes',
        xpMira('dibujo', 'Para repartir dinero se empieza por los **billetes grandes** y lo que sobre se **cambia**.', { dib: billetes, v: { d: 0, c: 0, u: 0, t: 0 }, alto: 204 }, [
          ['Tres amigos reparten 75 mil: 7 billetes de 10 y 5 de mil.', {}, '$75 \\div 3$'],
          ['Cada uno toma 2 billetes de 10: se usan 6.', { d: 2 }, '$3 \\cdot 20 = 60$'],
          ['Sobra 1 de 10: lo cambio por 10 billetes de mil.', { c: 1 }],
          ['Ahora hay 15 de mil: a cada uno le tocan 5.', { u: 5 }, '$15 \\div 3 = 5$'],
          ['Cada uno recibe 25 mil, porque 3 veces 25 son 75.', { t: 1 }, '$75 \\div 3 = 25$'],
        ], 'Reparte primero lo grande, cambia lo que sobre y comprueba multiplicando.'),
        xpHaz('casillas', 'Reparte 64 mil entre 4 personas.', { filas: [{ tex: '$\\text{billetes de 10 a cada una}$', r: '1' }, { tex: '$\\text{billetes de mil a cada una}$', r: '6' }, { tex: '$64 \\div 4$', r: '16' }], fichas: ['1', '6', '16', '2', '4', '24'], pista: 'De 6 billetes de 10 entre 4, cada quien toma uno y sobran dos para cambiar.' },
          'Un billete de 10 y 6 de mil: $64 \\div 4 = 16$.')],
        ['Paso a paso: lo que sobra',
          xpMira('dibujo', 'Para **empacar** se recorre la tabla hasta el último resultado **sin pasarse**.', { dib: sobra, v: { k: 0, s: 0, r: 0 }, alto: 196 }, [
            ['Hay 33 jugos y se empacan de a 4.', {}, '$33 \\div 4$'],
            ['Recorro la tabla del 4: 4, 8, 12, 16 y 20.', { k: 5 }, '$4 \\cdot 5 = 20$'],
            ['Sigo con 24, 28 y 32. Con 36 ya me paso.', { k: 8 }, '$4 \\cdot 8 = 32$'],
            ['Salen 8 paquetes llenos y sobra 1 jugo.', { s: 1 }, '$33 = 4 \\cdot 8 + 1$'],
            ['Lo que sobra siempre es menor que el tamaño del paquete.', { r: 1 }],
          ], 'El cociente es la última multiplicación que cabe; el residuo es lo que falta para el total.'),
          xpHaz('casillas', 'Pega 59 fotos de a 8 por hoja.', { filas: [{ tex: '$\\text{hojas llenas}$', r: '7' }, { tex: '$\\text{fotos que sobran}$', r: '3' }], fichas: ['7', '3', '8', '5', '2'], pista: 'Recorre la tabla del 8 sin pasarte de 59.' },
            '$59 = 8 \\cdot 7 + 3$.')],
        ['Paso a paso: el número que falta',
          xpMira('dibujo', 'A veces se sabe el total y las filas, y falta **un factor**. Eso es dividir.', { dib: falta, v: { b: 0, t: 0 }, alto: 178 }, [
            ['¿Cuántas columnas necesita un piso de 5 filas para 40 baldosas?', {}, '$5 \\cdot ? = 40$'],
            ['Con 4 columnas hay 20: faltan.', { b: 4 }, '$5 \\cdot 4 = 20$'],
            ['Con 6 hay 30: todavía faltan.', { b: 6 }, '$5 \\cdot 6 = 30$'],
            ['Con 8 columnas hay justo 40.', { b: 8 }, '$5 \\cdot 8 = 40$'],
            ['Por eso 40 entre 5 es 8: dividir es buscar el factor que falta.', { t: 1 }, '$40 \\div 5 = 8$'],
          ], 'Para dividir, busca en la tabla del divisor el factor que da el total.'),
          xpHaz('fichas', 'Pon el factor que falta en cada multiplicación.', { slots: fila('6 · ? = 54', '? · 4 = 28'), fichas: ['9', '7', '8', '6', '48'], meta: ['9', '7'], alto: 96, pista: 'Recorre la tabla del 6 hasta 54 y la del 4 hasta 28.' },
            '$6 \\cdot 9 = 54$ y $7 \\cdot 4 = 28$.')],
      ],
      'Más difícil: varias cuentas seguidas': [['Paso a paso: una compra grande',
        xpMira('dibujo', 'Con dos cifras en cada factor, se **parte** uno y luego se resta la **devuelta**.', { dib: compraGrande, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 188 }, [
          ['Se compran 14 gorras de 23 mil y se paga con 400 mil.', { a: 1 }],
          ['Parto el 23 en 20 y 3.', { b: 1 }, '$23 = 20 + 3$'],
          ['14 por 20 son 280 y 14 por 3 son 42.', { c: 1 }, '$14 \\cdot 3 = 42$'],
          ['El costo es la suma de las dos partes.', { d: 1 }, '$280 + 42 = 322$'],
          ['La devuelta es lo pagado menos el costo.', { e: 1 }, '$400 - 322 = 78$'],
        ], 'Parte, multiplica cada parte, suma para el costo y resta para la devuelta.'),
        xpHaz('fichas', '12 libros de 35 mil, pagados con 500 mil. Pon el costo y la devuelta.', { slots: fila('costo', 'devuelta'), fichas: ['420', '80', '370', '90', '47'], meta: ['420', '80'], alto: 96, pista: 'Parte el 12 en 10 y 2.' },
          '$35 \\cdot 10 + 35 \\cdot 2 = 420$ y $500 - 420 = 80$.')],
        ['Errores comunes en las cuentas',
          xpMira('dibujo', 'Cuatro **errores comunes** al operar. Todos se descubren **comprobando**.', { dib: errores, v: { f1: 0, f2: 0, f3: 0, f4: 0, m1: '52 − 38 = 26', b1: '52 − 38 = 14', m2: '47 + 36 = 713', b2: '47 + 36 = 83', m3: '6 · 40 = 24', b3: '6 · 40 = 240', m4: '84 ÷ 4 = 201', b4: '84 ÷ 4 = 21' }, alto: 200 }, [
            ['Restar 8 menos 2 en vez de prestar: 52 menos 38 es 14.', { f1: 1 }],
            ['Escribir el 13 completo en una columna: hay que llevar el 1.', { f2: 1 }],
            ['Olvidar el cero: 6 por 40 son 6 por 4 y un cero.', { f3: 1 }],
            ['Pegar los repartos: 20 y 1 se suman, dan 21.', { f4: 1 }],
            ['Comprueba: 14 más 38 da 52, y 21 por 4 da 84.', { f1: 0.4, f2: 0.4 }],
          ], 'Comprueba restas sumando y divisiones multiplicando: así aparecen los errores.'),
          xpHaz('casillas', 'Escoge el resultado correcto de cada cuenta.', { filas: [{ tex: '$73 - 46$', r: '27' }, { tex: '$68 \\div 2$', r: '34' }, { tex: '$58 + 29$', r: '87' }], fichas: ['27', '33', '34', '304', '87', '717'], pista: 'Comprueba cada una con la operación contraria.' },
            '$73 - 46 = 27$, $68 \\div 2 = 34$ y $58 + 29 = 87$.')]],
    },
    practica: {
      'Paso a paso: prestar una decena': ['mc-resta'], 'Paso a paso: partir un rectángulo': ['mc-areas'], 'Paso a paso: repartir billetes': ['mc-billetes'],
      'Paso a paso: lo que sobra': ['mc-empaca'], 'Paso a paso: el número que falta': ['mc-area-pedida'], 'Paso a paso: una compra grande': ['completa-solucion'],
      'Errores comunes en las cuentas': ['caza-error'],
    },
  });

  // ============================================================================================ 3 · múltiplos, divisores y primos
  const tapas = (v, K) => {
    const w = Math.max(1, R(v.w)), llenas = Math.floor(10 / w) * w, x0 = 170 - (w - 1) * 13;
    let h = '';
    for (let i = 0; i < 10; i++) h += K.c(x0 + (i % w) * 26, 22 + Math.floor(i / w) * 24, 9, i < llenas ? 'fa' : 'fF');
    h += K.t(170, 150, 10 % w ? `de a ${w}: sobra ${10 % w}` : `de a ${w}: filas completas`, 10 % w ? 'tf' : 'ta');
    return h + K.f(v.t, K.t(170, 176, '10 = 5 · 2', 'b to'));
  };
  const rect28 = (v, K) => {
    const f = Math.max(1, R(v.f)), c = Math.floor(28 / f), r = 28 - f * c, s = Math.min(18, 300 / c);
    let h = '';
    for (let i = 0; i < f; i++) for (let j = 0; j < c; j++) h += K.r(170 - c * s / 2 + j * s + 0.8, 14 + i * s + 0.8, s - 1.6, s - 1.6, 'fa', 2);
    for (let j = 0; j < r; j++) h += K.r(170 - c * s / 2 + j * s + 0.8, 14 + f * s + 6, s - 1.6, s - 1.6, 'ff', 2);
    h += K.t(170, 158, r ? `${f} filas: ${r === 1 ? 'sobra 1' : `sobran ${r}`}` : `${f} ${f === 1 ? 'fila' : 'filas'} de ${c}`, r ? 'tf' : 'ta');
    return h + K.f(v.l, K.t(170, 184, 'divisores: 1 2 4 7 14 28', 's tg'));
  };
  const conejos = (v, K) => {
    const X = n => 22 + n * 14.8, y = 96;
    let h = K.l(14, y, 326, y, 'lm');
    for (let n = 0; n <= 20; n += 2) h += K.l(X(n), y - 4, X(n), y + 4, 'lm') + (n % 4 === 0 || n === 10 ? K.t(X(n), y + 44, n, 's tm') : '');
    for (let i = 0; i < v.a - 0.02 && i < 5; i++) h += K.arc(X(4 * i + 2), y, 29.6, 180, 180 - 180 * clip(v.a - i), 'la gr');
    for (let i = 0; i < v.b - 0.02 && i < 2; i++) { const x1 = X(10 * i), x2 = X(10 * i + 10 * clip(v.b - i)); h += `<path class="xl lg gr" d="M${K.n(x1)} ${y} Q${K.n((x1 + x2) / 2)} ${y + 46} ${K.n(x2)} ${y}"/>`; }
    h += K.f(v.t, K.c(X(20), y, 8, 'fo') + K.t(300, 42, '¡20!', 'to'));
    return h + K.f(v.s, K.t(170, 172, '5 saltos de 4 y 2 de 10', 's ta'));
  };
  const reglas = (v, K) => {
    const t = (f, y, s, tono) => K.f(f, caja(K, 16, y, 308, 30, s, tono, 's'));
    return t(v.a, 6, 'entre 2: termina en 0, 2, 4, 6 u 8', 'fa') + t(v.b, 40, 'entre 5: en 0 o 5 · entre 10: en 0', 'fg') + t(v.c, 74, 'entre 3: suma las cifras', 'fc') +
      t(v.d, 108, '372: 3 + 7 + 2 = 12, está en la del 3', 'fo') + t(v.e, 142, 'entre 9: la suma en la tabla del 9', 'fc') + t(v.f, 176, 'entre 6: entre 2 y entre 3 a la vez', 'ff');
  };
  const criba = (v, K) => {
    let h = '';
    for (let n = 1; n <= 30; n++) {
      const x = 14 + ((n - 1) % 6) * 53, y = 8 + Math.floor((n - 1) / 6) * 32, primo = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29].includes(n);
      const fuera = (n === 1 && v.u > 0.5) || (v.b > 0.5 && n > 2 && n % 2 === 0) || (v.c > 0.5 && ((n > 3 && n % 3 === 0) || (n > 5 && n % 5 === 0)));
      h += K.f(v.a, K.r(x, y, 47, 28, fuera ? 'fn d' : v.t > 0.5 && primo ? 'fg' : 'fc', 6) + K.t(x + 23.5, y + 19, n, fuera ? 's tm' : 's'));
      if (fuera) h += K.l(x + 8, y + 22, x + 39, y + 6, 'lf');
    }
    return h + K.f(v.s, K.t(170, 190, 'hasta 50, revisa también la del 7', 's tg'));
  };
  const arbol = (v, K) => {
    const nodo = (x, y, n, tono) => K.c(x, y, 17, tono) + K.t(x, y + 5, n);
    const ro = (a, b, c, d) => K.l(a, b + 17, c, d - 17, 'lm');
    let h = nodo(170, 24, '90', 'fc') + K.f(v.a, ro(170, 24, 110, 74) + nodo(110, 74, '2', v.t > 0.5 ? 'fg' : 'fa'));
    h += K.f(v.b, ro(170, 24, 230, 74) + nodo(230, 74, '45', 'fc'));
    h += K.f(v.c, ro(230, 74, 185, 120) + ro(230, 74, 275, 120) + nodo(185, 120, '3', v.t > 0.5 ? 'fg' : 'fa') + nodo(275, 120, '15', 'fc') +
      ro(275, 120, 240, 166) + ro(275, 120, 310, 166) + nodo(240, 166, '3', v.t > 0.5 ? 'fg' : 'fa') + nodo(310, 166, '5', v.t > 0.5 ? 'fg' : 'fa'));
    return h + K.f(v.r, K.t(92, 172, '2 · 3 · 3 · 5 = 90', 'b to'));
  };
  const varillas = (v, K) => {
    const s = Math.max(1, R(v.s)), u = 12;
    const una = (n, y, tono) => {
      const q = Math.floor(n / s), r = n - q * s;
      let h = K.t(26, y - 8, `varilla de ${n} cm`, 's tm', 'start');
      for (let j = 0; j < q; j++) h += K.r(26 + j * s * u + 0.8, y, s * u - 1.6, 24, tono, 3);
      if (r) h += K.r(26 + q * s * u + 0.8, y, r * u - 1.6, 24, 'ff', 3);
      return h + K.t(314, y - 8, r ? `sobran ${r}` : `trozos: ${q}`, `s ${r ? 'tf' : 'to'}`, 'end');
    };
    return una(18, 30, 'fa') + una(24, 86, 'fg') + K.t(170, 136, `trozos de ${s} cm`, 'b ta') + K.f(v.t, K.t(170, 164, 'mcd de 18 y 24: 6', 'b to'));
  };
  const varillas2 = (v, K) => {
    const s = Math.max(1, R(v.s)), u = 9;
    const una = (n, y, tono) => {
      const q = Math.floor(n / s), r = n - q * s;
      let h = K.t(26, y - 8, `varilla de ${n} cm`, 's tm', 'start');
      for (let j = 0; j < q; j++) h += K.r(26 + j * s * u + 0.8, y, s * u - 1.6, 22, tono, 3);
      if (r) h += K.r(26 + q * s * u + 0.8, y, r * u - 1.6, 22, 'ff', 3);
      return h;
    };
    return una(20, 26, 'fa') + una(30, 78, 'fg') + K.t(170, 122, `trozos de ${s} cm`, 'ta');
  };
  const campanas = (v, K) => {
    const X = n => 26 + n * 10.4;
    const linea = (y, paso, k, tono, rot) => {
      let h = K.t(26, y - 24, rot, 's tm', 'start') + K.l(X(0), y, X(28), y, 'lm');
      for (let i = 1; i <= k; i++) h += K.c(X(paso * i), y, 6, tono) + K.t(X(paso * i), y + 22, paso * i, 's');
      return h;
    };
    return linea(46, 4, R(v.b), 'fa', 'cada 4 minutos') + linea(108, 14, R(v.c), 'fg', 'cada 14 minutos') + K.f(v.t, K.l(X(28), 46, X(28), 108, 'lo gr d') + K.t(170, 155, 'juntas a los 28 minutos', 'b to')) +
      K.f(v.r, K.t(170, 177, '7 campanadas y 2 campanadas', 's ta')) + K.f(v.a, K.t(314, 22, 'minutos', 's tm', 'end'));
  };

  xpDetalla('icf-ma-cuentas-3', {
    antes: [
      ['Desde cero: filas iguales',
        xpMira('dibujo', 'Empecemos desde cero: acomodar objetos en **filas del mismo largo**.', { dib: tapas, v: { w: 10, t: 0 }, alto: 184 }, [
          ['Toma 10 tapas y ponlas en una sola fila.', { w: 10 }],
          ['De a 5 quedan 2 filas completas: forman un rectángulo.', { w: 5 }],
          ['De a 3 queda 1 tapa suelta: no se arma el rectángulo.', { w: 3 }],
          ['De a 2 salen 5 filas completas. Se escribe como multiplicación.', { w: 2, t: 1 }, '$10 = 5 \\cdot 2$'],
          ['Cuando no sobra nada, el ancho de la fila es especial.', { w: 5 }],
        ], 'Si las filas quedan completas, el total se escribe como una multiplicación.'),
        xpHaz('casillas', 'Pon 14 tapas en filas de 4.', { filas: [{ tex: '$\\text{filas completas}$', r: '3' }, { tex: '$\\text{tapas sueltas}$', r: '2' }], fichas: ['3', '2', '4', '1', '0'], pista: 'Recorre la tabla del 4 sin pasarte de 14.' },
          '$14 = 4 \\cdot 3 + 2$.')],
    ],
    luego: {
      'Divisores: partir sin resto': [['Paso a paso: todos los rectángulos',
        xpMira('dibujo', 'Para hallar **todos los divisores** se prueba cada ancho, en orden, desde 1.', { dib: rect28, v: { f: 1, l: 0 }, alto: 194 }, [
          ['Con 28 baldosas, una sola fila de 28 sirve.', { f: 1 }, '$28 = 1 \\cdot 28$'],
          ['Dos filas de 14 también.', { f: 2 }, '$28 = 2 \\cdot 14$'],
          ['Con 3 filas queda una baldosa suelta: el 3 no sirve.', { f: 3 }, '$28 = 3 \\cdot 9 + 1$'],
          ['Cuatro filas de 7 sirven.', { f: 4 }, '$28 = 4 \\cdot 7$'],
          ['Con 5 y con 6 sobran baldosas.', { f: 5 }],
          ['Desde 7 se repiten parejas al revés: 7 · 4, 14 · 2 y 28 · 1.', { f: 7, l: 1 }],
        ], 'Prueba en orden; cada pareja que sirve da dos divisores a la vez.'),
        xpHaz('fichas', 'Completa las parejas de $32 = 1 \\cdot 32$.', { slots: fila('2 · …', '4 · …'), fichas: ['16', '8', '12', '4', '30'], meta: ['16', '8'], alto: 96, pista: '¿Cuánto hay que repetir el 2 para llegar a 32? ¿Y el 4?' },
          '$32 = 2 \\cdot 16 = 4 \\cdot 8$.')],
        ['Paso a paso: saltos que coinciden',
          xpMira('dibujo', 'Dos que saltan distinto **coinciden** en un número que es múltiplo de los dos.', { dib: conejos, v: { a: 0, b: 0, t: 0, s: 0 }, alto: 184 }, [
            ['Dos conejos salen del 0: uno salta de 4 en 4 y el otro de 10 en 10.', {}],
            ['El primero cae en 4, 8, 12, 16 y 20.', { a: 5 }, '$4, 8, 12, 16, 20$'],
            ['El segundo cae en 10 y en 20.', { b: 2 }, '$10, 20$'],
            ['La primera vez que coinciden es en el 20.', { t: 1 }, '$4 \\cdot 5 = 10 \\cdot 2 = 20$'],
            ['El primero dio 5 saltos y el segundo, 2.', { s: 1 }],
          ], 'La primera coincidencia es el primer número que está en las dos tablas.'),
          xpHaz('casillas', 'Uno salta de 6 en 6 y otro de 9 en 9. Completa la primera coincidencia.', { filas: [{ tex: '$\\text{primer lugar común}$', r: '18' }, { tex: '$\\text{saltos de 6}$', r: '3' }, { tex: '$\\text{saltos de 9}$', r: '2' }], fichas: ['18', '3', '2', '36', '6', '4'], pista: 'Escribe las dos tablas y busca el primero repetido.' },
            'Coinciden en 18: 3 saltos de 6 y 2 de 9.')],
        ['Reglas para saber sin dividir',
          xpMira('dibujo', 'Hay **reglas** para saber si una división es exacta mirando solo las **cifras**.', { dib: reglas, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 212 }, [
            ['Entre 2: el número termina en cifra par, como 0 o 8.', { a: 1 }],
            ['Entre 5 termina en 0 o en 5. Entre 10 termina en 0.', { b: 1 }],
            ['Para el 3 se suman las cifras del número.', { c: 1 }],
            ['Como 12 está en la tabla del 3, el 372 se divide entre 3.', { d: 1 }, '$3 + 7 + 2 = 12$'],
            ['Para el 9 es igual, pero la suma debe estar en la tabla del 9.', { e: 1 }],
            ['Para el 6 deben cumplirse las dos: la del 2 y la del 3.', { f: 1 }],
          ], 'La última cifra decide 2, 5 y 10; la suma de cifras, 3 y 9; el 6 pide la del 2 y la del 3.'),
          xpHaz('rejilla', 'Toca las casillas en las que la división es **exacta**.', { f: 2, c: 3, filas: ['135', '248'], cols: ['2', '3', '5'], rot: ['', '✓'], meta: [1, 2, 3], lleno: c => c.filter(x => x === 1).length >= 3, pista: 'Mira la última cifra y suma las cifras.' },
            '135 se divide entre 3 y 5; 248, entre 2.')],
      ],
      'Números primos': [['Paso a paso: tachar la criba',
        xpMira('dibujo', 'La **criba** encuentra primos tachando los múltiplos de cada primo pequeño.', { dib: criba, v: { a: 0, u: 0, b: 0, c: 0, t: 0, s: 0 }, alto: 200 }, [
          ['Para hallar los primos hasta 30, escribo los números en una tabla.', { a: 1 }],
          ['Tacho el 1: no es primo.', { u: 1 }],
          ['Tacho los múltiplos de 2, pero dejo el 2.', { b: 1 }],
          ['Tacho los de 3 y los de 5, dejando el 3 y el 5.', { c: 1 }],
          ['Quedan diez números: esos son los primos hasta 30.', { t: 1 }, '$2, 3, 5, 7, \\ldots, 29$'],
          ['Si llegas hasta 50, revisa también la tabla del 7.', { s: 1 }],
        ], 'Tacha el 1 y los múltiplos de 2, 3, 5 y 7, sin tachar esos primos: queda la lista.'),
        xpHaz('fichas', 'Entre 60 y 70 hay solo dos primos. Ponlos en la caja.', { slots: [{ x: 170, y: 40, w: 210, h: 56, n: 2, et: 'primos' }], fichas: ['61', '63', '65', '67', '69'], meta: [['61', '67']], alto: 96, pista: 'Descarta con las reglas del 3 y del 5; los pares no están.' },
          '63 y 69 son de la tabla del 3 y 65 termina en 5.')],
        ['Paso a paso: partir en primos',
          xpMira('dibujo', 'Todo número compuesto se escribe como **producto de primos**. Se parte hasta que no se pueda.', { dib: arbol, v: { a: 0, b: 0, c: 0, t: 0, r: 0 }, alto: 190 }, [
            ['Parto el 90 entre el primo más pequeño que sirva: el 2.', { a: 1 }],
            ['90 es 2 por 45. El 45 todavía se puede partir.', { b: 1 }, '$90 = 2 \\cdot 45$'],
            ['45 es 3 por 15, y 15 es 3 por 5.', { c: 1 }],
            ['Las puntas son 2, 3, 3 y 5: todas primas.', { t: 1 }],
            ['Se comprueba multiplicando las puntas.', { r: 1 }, '$2 \\cdot 3 \\cdot 3 \\cdot 5 = 90$'],
          ], 'Divide entre primos hasta que todas las puntas sean primas; su producto es el número.'),
          xpHaz('fichas', 'Escribe 50 como producto de tres primos.', { slots: fila('primo', 'primo', 'primo'), fichas: ['2', '5', '5', '10', '25'], meta: ['2', '5', '5'], sol: ['2', '5', '5'], cumple: q => q.map(l => l[0]).sort().join() === '2,5,5', alto: 96, pista: 'Divide 50 entre 2 y sigue partiendo lo que quede.' },
            '$50 = 2 \\cdot 5 \\cdot 5$.')],
      ],
      'Lo que comparten dos números': [['Paso a paso: el trozo más largo',
        xpMira('dibujo', 'Para cortar dos piezas en trozos iguales **lo más largos**, se busca un divisor común.', { dib: varillas, v: { s: 1, t: 0 }, alto: 176 }, [
          ['Hay varillas de 18 y 24 cm. De 1 cm sirve, pero son trocitos.', { s: 1 }],
          ['De 2 cm también sirve en las dos.', { s: 2 }],
          ['De 3 cm sirve y los trozos son más largos.', { s: 3 }],
          ['De 6 cm sirve en las dos.', { s: 6 }],
          ['De 8 cm sirve en la de 24, pero en la de 18 sobran 2.', { s: 8 }],
          ['El más largo que sirve en las dos es 6.', { s: 6, t: 1 }],
        ], 'El trozo más largo es el máximo común divisor de las dos medidas.'),
        xpHaz('dibujo', 'Varillas de 20 y 30 cm: mueve el largo hasta el trozo más grande que sirva en las dos.', { dib: varillas2, v: { s: 1 }, metas: { s: 10 }, alto: 190,
          manijas: [{ k: 's', min: 1, max: 20, paso: 1, et: 'largo del trozo' }], dice: v => (20 % v.s || 30 % v.s ? 'En alguna varilla sobra.' : v.s < 10 ? 'Sirve, pero hay uno más largo.' : 'Ese es el más largo.') }, 'El mayor divisor común de 20 y 30 es 10.')]],
      'Más difícil: ¿múltiplo o divisor?': [['Paso a paso: cuándo vuelven a coincidir',
        xpMira('dibujo', 'Si algo pasa cada cierto tiempo, vuelven a coincidir en un **múltiplo común**.', { dib: campanas, v: { a: 0, b: 0, c: 0, t: 0, r: 0 }, alto: 184 }, [
          ['Una campana suena cada 4 minutos y otra cada 14.', { a: 1 }],
          ['La primera suena a los 4, 8, 12, 16, 20, 24 y 28.', { b: 7 }],
          ['La segunda, a los 14 y a los 28.', { c: 2 }],
          ['El primer minuto en las dos listas es 28: ahí suenan juntas.', { t: 1 }, '$\\text{mcm}(4, 14) = 28$'],
          ['La primera habrá sonado 7 veces y la segunda, 2.', { r: 1 }, '$28 \\div 4 = 7$'],
        ], 'Escribe los múltiplos de cada tiempo; el primero repetido dice cuándo coinciden.'),
        xpHaz('casillas', 'Un faro parpadea cada 9 s y otro cada 15 s. Parten juntos.', { filas: [{ tex: '$\\text{segundos hasta coincidir}$', r: '45' }, { tex: '$\\text{veces el de 9 s}$', r: '5' }], fichas: ['45', '5', '135', '24', '3'], pista: 'Recorre la tabla del 15 y mira cuál está también en la del 9.' },
          'Coinciden a los 45 s: el de 9 s parpadeó 5 veces.')],
        ['Errores comunes con primos y divisores',
          xpMira('dibujo', 'Cuatro **errores comunes** con primos y divisores.', { dib: errores, v: { f1: 0, f2: 0, f3: 0, f4: 0, m1: '1 es primo', b1: '1 no es primo', m2: 'impar: es primo', b2: '35 = 5 · 7', m3: '9 es primo', b3: '9 = 3 · 3', m4: 'mcd(4, 6) = 12', b4: 'mcd(4, 6) = 2' }, alto: 200 }, [
            ['El 1 no es primo: solo tiene un divisor.', { f1: 1 }],
            ['Que un número sea impar no lo hace primo.', { f2: 1 }],
            ['Mira la tabla del 3: el 9 se parte en 3 filas de 3.', { f3: 1 }],
            ['El mcd divide a los dos: nunca es mayor que ellos.', { f4: 1 }],
            ['Antes de decir «primo», prueba con 2, 3, 5 y 7.', { f1: 0.4, f2: 0.4 }],
          ], 'Prueba divisores primos antes de decir primo; el mcd no pasa de los números.'),
          xpHaz('fichas', 'Separa los primos de los compuestos.', { slots: [{ x: 87, y: 44, w: 160, h: 56, n: 3, et: 'primos' }, { x: 253, y: 44, w: 160, h: 56, n: 3, et: 'compuestos' }], fichas: ['29', '33', '31', '39', '37', '45'], meta: [['29', '31', '37'], ['33', '39', '45']], alto: 100, pista: 'Suma las cifras para probar el 3 y mira la última para el 5.' },
            '29, 31 y 37 son primos; los otros tres son de la tabla del 3.')]],
    },
    practica: {
      'Paso a paso: todos los rectángulos': ['mc-rectangulos'], 'Paso a paso: saltos que coinciden': ['saltos-cada-una'], 'Paso a paso: tachar la criba': ['mc-criba'],
      'Paso a paso: partir en primos': ['mc-primas'], 'Paso a paso: el trozo más largo': ['mc-cintas'], 'Paso a paso: cuándo vuelven a coincidir': ['completa-solucion'],
      'Errores comunes con primos y divisores': ['caza-error'],
    },
  });
}
;
//#archivo js/explora-sim-icf-ma.js
// Preicfes · Matemáticas: simulaciones dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje, segunda entrega)
// en dos mundos donde la práctica era tocar un enunciado: finanzas y datos. Va después de explora-sim-icf-sc-2.js.

// --------------------------------------------------------------------------------------------- Finanzas: los dos intereses
xpSuma('icf-ma-finanzas-1', {
  'Compuesto: multiplica': [
    simHaz('interes', 'Pones 100 mil al 10 % anual. Avanza los **años** hasta el primero en que el compuesto pasa de 200 mil.',
      { v: { r: 10, t: 0 }, mueve: ['t'], hasta: (c, v) => v.t === 8, sol: { t: 8 },
        predice: { q: 'Al 10 %, el interés simple duplica la plata en 10 años. El compuesto lo hace…', ops: ['antes', 'también en 10 años', 'después'], bien: 0,
          porque: 'Cada año gana interés sobre lo ya ganado: crece cada vez más rápido.' } },
      'El simple suma lo mismo cada año; el compuesto multiplica, y por eso se despega con el tiempo.'),
  ],
  'Más difícil: ¿cuándo se duplica?': [
    simHaz('interes', 'Sube la **tasa** al 20 % y busca el primer **año** en que el compuesto pasa de 200 mil.',
      { v: { r: 10, t: 0 }, hasta: (c, v) => v.r === 20 && v.t === 4, sol: { r: 20, t: 4 } },
      'Con el doble de tasa, el compuesto se duplica en cerca de la mitad del tiempo.'),
  ],
});

// ------------------------------------------------------------------------------------------------ Datos: media y mediana
xpSuma('icf-ma-datos-2', {
  'El dato que jala y el que pesa': [
    simHaz('media', 'Cuatro datos están quietos. Sube el **quinto dato** hasta que la media llegue a **8**.',
      { v: { x: 8 }, hasta: c => simCasi(c.media, 8), sol: { x: 18 },
        predice: { q: 'Si un solo dato se dispara, ¿cuál se mueve más?', ops: ['la mediana', 'la media', 'las dos igual'], bien: 1,
          porque: 'La media reparte el dato lejano entre todos; la mediana solo mira al del centro.' } },
      'Un dato extremo jala la media; por eso, con datos muy desiguales, la mediana describe mejor al grupo.'),
  ],
});
