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
        xpHaz('hoja', 'Marta pasó a esta gráfica la tabla: lápices **50**, reglas **35** y borradores **80**. Una barra quedó **mal** dibujada. Tócala.',
          { modo: 'toca', figura: { alto: 195, alt: 'Gráfica de barras con rayas de 20 en 20: lápices, reglas y borradores.', dib: K => barras({}, K, { vals: [50, 30, 80], hi: 80, st: 20, rot: ['lápices', 'reglas', 'borradores'], on: -1 }) },
            letras: ['A', 'B', 'C'], meta: [1], paras: [['La barra de los lápices.'], ['La barra de las reglas.'], ['La barra de los borradores.']], pista: 'Las rayas van de 20 en 20: la mitad de un hueco son 10 y un cuarto son 5. Compara cada punta con la tabla.' },
          'Reglas quedó en 30, a la mitad del hueco; 35 va a tres cuartos entre 20 y 40.')],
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
        casillas('Un tanque tenía **150** litros y **bajó 20 %**. Completa la cuenta hasta lo que queda.',
          [['10 % de 150', '15'], ['20 % de 150', '30'], ['quedan en el tanque', '120']], ['15', '30', '120', '130', '180', '20'],
          'Saca el 10 % de 150, dóblalo y réstalo de lo que había.', 'El 20 % de 150 son 30 y 150 − 30 = 120 litros: la barra muestra lo que queda, no lo que se fue.')],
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
        xpHaz('hoja', 'Así puso alguien la línea del promedio de **2, 9, 4 y 13**, y lo que sobra no llena lo que falta. Toca el paso que tiene el error.',
          { modo: 'toca', figura: { alto: 195, alt: 'Barras de 2, 9, 4 y 13 con una línea en 8: arriba sobran 6 y abajo faltan 10.', dib: K => nivel([2, 9, 4, 13], 14, 2, true)({ l: 8 }, K) },
            letras: ['A', 'B', 'C'], meta: [0], paras: [['Juntas, las barras suman 2 + 9 + 4 + 13 = 32.'], ['Son 4 barras, así que la suma se reparte entre 4.'], ['El promedio es 32 ÷ 4 = 8: la línea va en 8.']], pista: 'Rehaz cada paso con tu propia cuenta y compáralo con el que está escrito.' },
          'La suma es 28, no 32. Con 28 ÷ 4 = 7, lo que sobra arriba llena justo lo que falta abajo.')],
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
        casillas('Van **20, 14, 17 y 25** puntos y falta una partida. ¿Cuánto debe sacar para que el **promedio** de las cinco sea **18**? Completa.',
          [['lo que deben sumar las 5', '90'], ['lo que ya suman las 4', '76'], ['la última partida', '14']], ['90', '76', '14', '18', '72', '16'],
          'Calcula cuánto deben sumar cinco datos y réstale lo que ya suman cuatro.', '5 · 18 = 90 y ya hay 76: falta 14.')],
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
// Lecciones muy detalladas del mundo «icf-ma-finanzas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Se
// supone que no se sabe casi nada de porcentajes ni de créditos: primero el porcentaje de una cantidad de plata, luego capital,
// tasa, período e interés (y, en la lección 2, contado, crédito y cuota); después de cada idea, un «Paso a paso» con cada cuenta
// escrita y un «Tu turno» sobre el dibujo, y un capítulo de errores comunes donde el error se ve en la escena. Los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios y de la explicación que ya estaba.
// Ojo: explora-ma-finanzas.js (que carga después) cambia pasos por su texto y mete un paso tras la primera explicación ('^'):
// ninguna frase de aquí repite las claves que busca, y la primera explicación de cada lección presenta a quien sale en ese paso.
{
  const lim = x => Math.max(0, Math.min(1, x)), R = Math.round, n2 = x => Math.round(x * 100) / 100;
  const P = x => String(n2(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');      // en pantalla: 80 000
  const N = x => String(n2(x)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');    // en TeX: 80\,000
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const haz = (texto, o, idea) => xpHaz('dibujo', texto, o, idea);
  // Casilleros en fila para los pasos de fichas (completar la cuenta o devolverse del resultado al dato).
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const asaV = (k, x, y0, u, min, max, paso, base = 0) => ({ k, min, max, paso, cara: 'v', en: v => [x, y0 - (v[k] - base) * u], de: (px, y) => base + (y0 - y) / u });
  const asaH = (k, y, x0, u, min, max, paso, base = 0) => ({ k, min, max, paso, cara: 'h', en: v => [x0 + (v[k] - base) * u, y], de: px => base + (px - x0) / u });

  // El porcentaje de una cantidad, en pedazos: la barra es el 100 % partida en diez; abajo, cada pedazo con su cuenta.
  const piezas = (total, fin) => (v, K) => {
    const d = total / 10, u = total / 100, m = total / 20;
    let h = K.t(170, 22, `${P(total)} pesos = 100 %`, 'ta');
    for (let i = 0; i < 10; i++) h += K.r(20 + 30 * i, 34, 28, 30, 'fc', 3);
    h += K.f(v.a, K.r(20, 34, 28, 30, 'fa', 3) + K.t(34, 54, '10 %', 's'));
    h += K.f(v.b, K.l(23, 30, 23, 68, 'lg gr'));
    h += K.f(v.c, K.r(50, 34, 14, 30, 'fg', 3));
    h += K.f(v.d, K.cota(20, 76, 64, 76, '15 %', 'tg'));
    const fila = (f, y, et, cuenta, nota, cls = 'ta') => K.f(f, K.t(22, y, et, `b ${cls}`, 'start') + K.t(84, y, cuenta, 's', 'start') + K.t(326, y, nota, 's tm', 'end'));
    h += fila(v.a, 116, '10 %', `${P(total)} → ${P(d)}`, 'corre el punto');
    h += fila(v.b, 140, '1 %', `${P(d)} → ${P(u)}`, 'otra vez');
    h += fila(v.c, 164, '5 %', `${P(d)} ÷ 2 = ${P(m)}`, 'mitad del 10 %', 'tg');
    h += fila(v.d, 188, '15 %', `${P(d)} + ${P(m)} = ${P(d + m)}`, '10 % y 5 %', 'tg');
    return h + fila(v.e, 212, fin[0], fin[1], fin[2], 'to');
  };

  // ============================================================================================ 1 · interés simple y compuesto
  // Arma el 12 % con bloques de 10 % y de 1 %.
  const arma = (v, K) => {
    const tot = 35000 * v.a + 3500 * v.b;
    let h = K.l(40, 170, 300, 170, 'lm') + K.t(170, 22, `${P(tot)} pesos`, 'b ta') + K.t(170, 40, `${R(v.a * 10 + v.b)} % de 350 000`, 's tm');
    for (let i = 0; i < v.a; i++) h += K.r(70, 146 - 24 * i, 60, 23, 'fa', 3) + K.t(100, 162 - 24 * i, '35 000', 's');
    for (let i = 0; i < v.b; i++) h += K.r(210, 158 - 12 * i, 60, 11, 'fg', 2);
    return h + K.t(100, 190, 'bloques de 10 %', 's tm') + K.t(240, 190, 'bloques de 1 %', 's tm') + K.t(240, 205, '3 500 cada uno', 's tm');
  };
  // Capital, tasa, período e interés: 750 000 pesos al 4 % mensual durante 3 meses.
  const periodo = (v, K) => {
    let h = K.f(v.c, K.r(14, 60, 92, 56, 'fa', 4) + K.t(60, 93, '750 000', 'b') + K.t(60, 134, 'capital', 's ta'));
    h += K.f(v.t, VV.chip(220, 26, 'tasa: 4 % mensual', 'fg'));
    h += K.f(v.p, K.t(220, 54, 'período: 1 mes', 's tm'));
    for (let i = 0; i < 3; i++) {
      const x = 128 + i * 66;
      h += K.f(lim(v.n - i), K.r(x, 66, 58, 44, 'fc', 4) + K.t(x + 29, 80, `mes ${i + 1}`, 's tm') + K.c(x + 29, 98, 9, 'fG') + K.t(x + 29, 126, '30 000', 's tg'));
    }
    h += K.f(v.s, K.cota(128, 146, 320, 146, 'interés: 90 000', 'tg'));
    return h + K.f(v.f, K.t(170, 196, 'se devuelven 840 000', 'b to'));
  };
  // Interés simple con cada cuenta: 360 000 al 3 % mensual, 8 meses.
  const simple = (v, K) => {
    let h = K.f(v.d, K.r(14, 60, 96, 70, 'fa', 4) + K.t(62, 99, '360 000', 'b') + K.t(62, 150, '3 % mensual', 's tm') + K.t(62, 168, '8 meses', 's tm'));
    h += K.f(v.u, K.t(220, 22, '1 % = 3 600', 's tm'));
    h += K.f(v.m, K.t(220, 42, '3 % = 10 800 por mes', 's tg'));
    for (let i = 0; i < 8; i++) h += K.f(lim(v.n - i), K.r(126 + (i % 4) * 50, 58 + Math.floor(i / 4) * 40, 46, 34, 'fg', 3) + K.t(149 + (i % 4) * 50, 80 + Math.floor(i / 4) * 40, '10 800', 's'));
    h += K.f(lim(v.n - 7), K.cota(126, 150, 322, 150, '8 · 10 800 = 86 400', 'tg'));
    return h + K.f(v.f, K.t(170, 196, 'total: 446 400 pesos', 'b to') + K.l(30, 182, 310, 182, 'lm'));
  };
  // Compuesto año por año: 600 000 al 5 % anual. Lo de antes (azul) y lo nuevo (oro).
  const SAL = [600000, 630000, 661500, 694575], cY = s => 180 - (s - 560000) * 0.0012;
  const comp = (v, K) => {
    let h = K.l(16, 180, 324, 180, 'lm') + K.t(18, 198, 'cortada en 560 000', 's tm', 'start');
    SAL.forEach((s, i) => {
      const x = 30 + i * 78, prev = i ? SAL[i - 1] : s;
      h += K.f(i ? lim(v.k - i + 1) : 1, K.r(x, cY(prev), 56, 180 - cY(prev), 'fa', 3) + (i ? K.r(x, cY(s), 56, cY(prev) - cY(s), 'fg', 3) : '') +
        K.t(x + 28, cY(s) - 8, P(s), 's b') + K.t(x + 28, 172, i ? `año ${i}` : 'hoy', 's tm'));
    });
    h += K.f(v.i, K.t(186, cY(661500) + 24, '+31 500', 's tg') + K.t(108, cY(630000) + 24, '+30 000', 's tg') + K.l(30, cY(600000), 324, cY(600000), 'la d'));
    return h + K.f(v.f, VV.chip(118, 26, '· 1.05 cada año', 'fg'));
  };
  // Dos años compuestos al 25 %.
  const bY = s => 190 - (s - 1000) * 0.15;
  const veinticinco = (v, K) => {
    let h = K.l(16, 190, 324, 190, 'lm') + K.t(18, 206, 'miles de pesos, cortada en 1 000', 's tm', 'start');
    [[40, 1200, 'hoy'], [140, v.a, 'año 1'], [240, v.b, 'año 2']].forEach(([x, s, et]) => {
      h += K.r(x, bY(s), 60, 190 - bY(s), x === 40 ? 'fa' : 'fg', 4) + K.t(x + 30, 182, et, 's tm') + K.t(x + 30, bY(s) - 18, P(s), 's b');
    });
    return h;
  };
  // La tasa y el período: 2 400 000 al 1.5 % mensual durante 2 años.
  const tasa = (v, K) => {
    let h = K.f(v.d, K.t(170, 20, '2 400 000 al 1.5 % mensual', 'ta') + K.t(170, 40, 'durante 2 años', 's tm'));
    for (let i = 0; i < 24; i++) {
      const x = 22 + (i % 12) * 25, y = 56 + Math.floor(i / 12) * 34;
      h += K.r(x, y, 22, 28, 'fc', 3) + K.f(lim(v.n - i), K.r(x, y, 22, 28, 'fa', 3) + K.t(x + 11, y + 19, i + 1, 's'));
    }
    h += K.f(v.p, K.t(170, 144, '24 · 1.5 % = 36 %', 'b tg'));
    h += K.f(v.i, K.t(170, 168, 'interés: 864 000 pesos', 's to'));
    return h + K.f(v.x, K.l(22, 70, 72, 70, 'lf gr') + K.t(170, 194, 'con 2 en vez de 24: solo 3 %', 's tf'));
  };
  // La cinta de los trimestres sobre un plazo de 30 meses.
  const cinta = (v, K) => {
    const X = m => 30 + m * 8;
    let h = K.l(X(0), 140, X(36), 140, 'lm');
    for (let m = 0; m <= 36; m += 3) h += K.l(X(m), 136, X(m), 144, 'lm');
    [[0, '0'], [12, '1 año'], [24, '2 años']].forEach(([m, t]) => { h += K.t(X(m), 162, t, 's tm'); });
    h += K.l(X(30), 40, X(30), 150, 'lf d') + K.t(X(30), 34, 'fin del plazo', 's tf');
    for (let i = 0; i < v.n; i++) h += K.r(X(3 * i) + 1, 90, 22, 30, 'fg', 3) + K.t(X(3 * i) + 12, 110, '4', 's');
    return h + K.t(170, 196, `${v.n} trimestres: ${4 * v.n} %`, 'b ta');
  };
  // Errores: la barra que crece igual (así no) y la que crece cada vez más (así sí). 2 000 000 al 20 % compuesto.
  const MAL = [2000, 2400, 2800, 3200], BIEN = [2000, 2400, 2880, 3456], eY = s => 172 - (s - 1600) * 0.07;
  const errores = (v, K) => {
    let h = K.l(16, 172, 324, 172, 'lm') + K.t(18, 204, 'miles de pesos', 's tm', 'start') + K.t(110, 20, 'así no', 's tf') + K.t(230, 20, 'así sí', 's to');
    for (let i = 0; i < 4; i++) {
      const x = 34 + i * 76, ver = i ? lim(v.k - i + 1) : 1;
      h += K.t(x + 27, 188, i ? `año ${i}` : 'hoy', 's tm');
      h += K.f(ver * (i < 2 ? 1 : v.w), K.r(x, eY(MAL[i]), 26, 172 - eY(MAL[i]), 'ff d', 2) + (i ? K.t(x + 13, eY(MAL[i]) - 6, `+${MAL[i] - MAL[i - 1]}`, 's tf') : ''));
      h += K.f(ver * (i < 2 ? 1 : v.r), K.r(x + 28, eY(BIEN[i]), 26, 172 - eY(BIEN[i]), 'fo', 2) + (i ? K.t(x + 41, eY(BIEN[i]) - 18, `+${BIEN[i] - BIEN[i - 1]}`, 's to') : ''));
    }
    h += K.f(lim(v.k - 2) * v.r, K.l(262, eY(3200), 262, eY(3456), 'lf gr') + K.t(320, eY(3330), '256', 's tf', 'end'));
    return h + K.f(v.e, VV.chip(170, 46, 'por 1.2, no por 20', 'ff'));
  };
  // La barra de Laura (gris, rayada) y la buena: 3 000 000 al 10 % compuesto.
  const lY = s => 190 - (s - 2800) * 0.15;
  const laura = (v, K) => {
    let h = K.l(16, 190, 324, 190, 'lm') + K.t(18, 206, 'miles de pesos, cortada en 2 800', 's tm', 'start');
    h += K.r(30, lY(3000), 60, 190 - lY(3000), 'fa', 3) + K.t(60, lY(3000) - 8, '3 000', 's b') + K.t(60, 182, 'hoy', 's tm');
    h += K.r(120, lY(3300), 60, 190 - lY(3300), 'fg', 3) + K.t(150, lY(3300) - 8, '3 300', 's b') + K.t(150, 182, 'año 1', 's tm');
    h += K.r(212, lY(3600), 44, 190 - lY(3600), 'fn d', 3) + K.t(234, lY(3600) - 8, 'Laura', 's tm');
    return h + K.r(262, lY(v.b), 56, 190 - lY(v.b), 'fg', 3) + K.t(290, lY(v.b) - 22, P(v.b), 's b') + K.t(262, 182, 'año 2', 's tm');
  };

  xpDetalla('icf-ma-finanzas-1', {
    antes: [
      ['Desde cero: el porcentaje de una cantidad',
        mira('Mateo quiere ahorrar. Antes, lo básico: sacar el **porcentaje** de una cantidad de plata, por ejemplo de 80 000 pesos.', piezas(80000, ['12 %', '8 000 + 800 + 800 = 9 600', '10 % y dos de 1 %']), { a: 0, b: 0, c: 0, d: 0, e: 0 }, 222, [
          ['Mateo tiene 80 000 pesos: esa cantidad completa es el 100 %.', {}],
          ['El 10 % es una de diez partes iguales: se corre el punto un lugar a la izquierda.', { a: 1 }, '$80\\,000 \\div 10 = 8\\,000$'],
          ['El 1 % es la décima parte del 10 %: otra vez se corre el punto.', { b: 1 }, '$8\\,000 \\div 10 = 800$'],
          ['El 5 % es la mitad del 10 %.', { c: 1 }, '$8\\,000 \\div 2 = 4\\,000$'],
          ['Para el 15 % se juntan dos pedazos: el 10 % y el 5 %.', { d: 1 }, '$8\\,000 + 4\\,000 = 12\\,000$'],
          ['Y el 12 % es el 10 % más dos veces el 1 %.', { e: 1 }, '$8\\,000 + 800 + 800 = 9\\,600$'],
        ], 'El 10 % se saca corriendo el punto; el 1 %, otra vez; los demás porcentajes se arman con esos pedazos.'),
        haz('Arma el **12 %** de **350 000** pesos: sube la pila de bloques de 10 % y la de bloques de 1 %.', {
          dib: arma, v: { a: 0, b: 0 }, alto: 214, metas: { a: 1, b: 2 },
          manijas: [asaV('a', 100, 170, 24, 0, 3, 1), asaV('b', 240, 170, 12, 0, 9, 1)],
          lee: v => `$${v.a} \\cdot 35\\,000 + ${v.b} \\cdot 3\\,500 = ${N(35000 * v.a + 3500 * v.b)}$`,
          dice: v => (v.a === 1 && v.b === 2 ? 'Eso: 10 % más 2 % son 42 000 pesos.' : v.a * 10 + v.b > 12 ? 'Te pasaste del 12 %.' : v.a === 0 ? 'Empieza por el 10 %: corre el punto en 350 000.' : ''),
          pista: 'Un bloque grande es el 10 %; cada bloque chico, el 1 %. Junta los que sumen 12 %.' },
        '12 % = 10 % + 1 % + 1 %: 35 000 + 3 500 + 3 500 = 42 000 pesos.')],
      ['Desde cero: período y tiempo',
        mira('Cuatro palabras que salen siempre: **capital**, **tasa**, **período** e **interés**. Velas con plata de verdad, en pesos.', periodo, { c: 0, t: 0, p: 0, n: 0, s: 0, f: 0 }, 206, [
          ['Se prestan 750 000 pesos: esa plata prestada es el capital.', { c: 1 }],
          ['La tasa dice 4 % mensual: cada mes se cobra el 4 % del capital.', { t: 1 }, '$4 \\cdot 7\\,500 = 30\\,000$'],
          ['El período es el mes: la unidad de tiempo en que se cobra la tasa.', { p: 1 }],
          ['El préstamo dura 3 meses: caben tres períodos.', { n: 3 }],
          ['El interés total junta los tres pedazos.', { s: 1 }, '$3 \\cdot 30\\,000 = 90\\,000$'],
          ['Al final se devuelve el capital más el interés.', { f: 1 }, '$750\\,000 + 90\\,000 = 840\\,000$'],
        ], 'La tasa viene con su período; el interés de un período se repite tantas veces como períodos quepan.'),
        xpHaz('fichas', 'Se prestan **900 000** pesos al **1 %** mensual durante **7** meses. Pon el interés de **un mes**, el **interés total** y lo que se **devuelve** al final.', {
          slots: fila('un mes', 'interés total', 'se devuelve'), fichas: ['9 000', '63 000', '963 000', '90 000', '630 000', '909 000'],
          meta: ['9 000', '63 000', '963 000'], alto: 96,
          pista: 'El 1 % se saca corriendo el punto dos lugares. Luego cuenta los meses y no olvides el capital.' },
        '1 % de 900 000 = 9 000 por mes; en 7 meses, 63 000 pesos; se devuelven 963 000.')],
    ],
    luego: {
      'Simple: suma lo mismo': [['Paso a paso: el interés simple, cuenta por cuenta',
        mira('Un ejemplo completo con **cada cuenta escrita**. Así se ordena cualquier problema de interés simple.', simple, { d: 0, u: 0, m: 0, n: 0, f: 0 }, 206, [
          ['Datos: 360 000 pesos al 3 % mensual simple durante 8 meses.', { d: 1 }],
          ['Primero el 1 %: se corre el punto dos lugares.', { u: 1 }, '$360\\,000 \\div 100 = 3\\,600$'],
          ['El 3 % son tres veces eso: es el interés de un mes.', { m: 1 }, '$3 \\cdot 3\\,600 = 10\\,800$'],
          ['Con interés simple cada mes cobra lo mismo: ocho bloques iguales.', { n: 8 }, '$8 \\cdot 10\\,800 = 86\\,400$'],
          ['Lo que se paga al final es capital más interés.', { f: 1 }, '$360\\,000 + 86\\,400 = 446\\,400$'],
        ], 'Interés simple: el interés de un período por el número de períodos; al final, capital más interés.'),
        xpHaz('fichas', 'Un préstamo de **650 000** pesos al **2 %** mensual simple cobró **52 000** pesos de interés. Pon el interés de **un mes** y cuántos **meses** duró.', {
          slots: fila('un mes', 'meses'), fichas: ['13 000', '4', '1 300', '40', '26 000', '2'],
          meta: ['13 000', '4'], alto: 96,
          pista: 'El 1 % de 650 000 se saca corriendo el punto; el 2 % es el doble. Luego mira cuántas veces cabe en 52 000.' },
        '2 % de 650 000 = 13 000 al mes; 52 000 ÷ 13 000 = 4 meses.')]],
      'Compuesto: multiplica': [['Paso a paso: el compuesto, año por año',
        mira('Ahora el compuesto, **año por año**: cada año se saca el porcentaje de **lo que ya hay**.', comp, { k: 0, i: 0, f: 0 }, 206, [
          ['Se ahorran 600 000 pesos al 5 % anual compuesto.', {}],
          ['Año 1: el 5 % de 600 000 son 30 000. Quedan 630 000.', { k: 1 }, '$600\\,000 \\cdot 1.05 = 630\\,000$'],
          ['Año 2: el 5 % se saca de 630 000, no de 600 000.', { k: 2 }, '$630\\,000 \\cdot 1.05 = 661\\,500$'],
          ['Por eso el interés del año 2 es 31 500: un poco más que el del año 1.', { i: 1 }],
          ['Año 3: otra vez por 1.05, sobre lo que ya hay.', { k: 3 }, '$661\\,500 \\cdot 1.05 = 694\\,575$'],
          ['En corto: 600 000 por 1.05 tres veces.', { f: 1 }, '$600\\,000 \\cdot 1.05^3 = 694\\,575$'],
        ], 'Compuesto: cada año se multiplica por 1 más la tasa; el interés crece porque la base crece.'),
        haz('Se ahorran **1 200 000** pesos al **25 %** anual compuesto. Sube la barra del año 1 y después la del año 2.', {
          dib: veinticinco, v: { a: 1200, b: 1200 }, alto: 214,
          manijas: [asaV('a', 170, 190, 0.15, 1200, 2000, 25, 1000), asaV('b', 270, 190, 0.15, 1200, 2000, 25, 1000)],
          cumple: v => v.a === 1500 && v.b === 1875, sol: { a: 1500, b: 1875 },
          lee: v => `$1\\,200\\,000 \\to ${N(v.a * 1000)} \\to ${N(v.b * 1000)}$`,
          dice: v => (v.a === 1500 && v.b === 1875 ? 'Eso: el año 2 gana 375 000, más que el año 1.' : v.a === 1500 && v.b === 1800 ? 'Sumaste 300 000 otra vez: el año 2 gana el 25 % de 1 500 000.' : v.a === 1200 ? 'El 25 % es la cuarta parte: empieza por el año 1.' : ''),
          pista: 'El año 2 saca la cuarta parte de lo que había al cerrar el año 1, no de lo de hoy.' },
        '1 200 000 · 1.25 = 1 500 000 y 1 500 000 · 1.25 = 1 875 000 pesos.')]],
      'El mismo periodo': [['Paso a paso: tasa y período',
        mira('Antes de multiplicar, **pasa el tiempo a los períodos de la tasa**. Mira un crédito a dos años con tasa mensual.', tasa, { d: 0, n: 0, p: 0, i: 0, x: 0 }, 204, [
          ['Un crédito de 2 400 000 pesos cobra 1.5 % mensual simple durante 2 años.', { d: 1 }],
          ['La tasa es mensual, así que el tiempo se cuenta en meses.', { n: 12 }],
          ['Dos años son 24 meses: caben 24 períodos.', { n: 24 }, '$2 \\cdot 12 = 24$'],
          ['Cada mes suma 1.5 %: en total, 36 %.', { p: 1 }, '$24 \\cdot 1.5\\,\\% = 36\\,\\%$'],
          ['Y el 36 % de 2 400 000 es el interés.', { i: 1 }, '$0.36 \\cdot 2\\,400\\,000 = 864\\,000$'],
          ['Usar 2 en vez de 24 daría solo 3 %: un error enorme.', { x: 1 }],
        ], 'Cuenta cuántos períodos de la tasa caben en el tiempo; luego multiplica.'),
        haz('Un crédito cobra **4 %** trimestral simple durante **2 años y medio**. Corre la cinta hasta cubrir ese tiempo en **trimestres**.', {
          dib: cinta, v: { n: 1 }, alto: 206, metas: { n: 10 },
          manijas: [{ k: 'n', min: 1, max: 12, paso: 1, cara: 'h', en: v => [30 + 24 * v.n, 105], de: x => (x - 30) / 24 }],
          lee: v => `$${v.n} \\cdot 4\\,\\% = ${4 * v.n}\\,\\%$`,
          dice: v => (v.n === 10 ? 'Diez trimestres: en total se cobra el 40 %.' : v.n === 2 || v.n === 3 ? 'Eso son años: la tasa cuenta trimestres.' : v.n < 10 ? 'La cinta aún no llega al final del plazo.' : 'Te pasaste del plazo.'),
          pista: 'Un trimestre son 3 meses. Pasa los 2 años y medio a meses primero.' },
        '2 años y medio = 30 meses = 10 trimestres: 10 · 4 % = 40 %.')]],
      'Más difícil: ¿cuándo se duplica?': [['Errores comunes con el interés',
        mira('Dos **errores comunes**. Míralos en la escena: la barra que crece igual y la que crece cada vez más.', errores, { k: 0, w: 0, r: 0, e: 0 }, 214, [
          ['Error típico: tratar el compuesto como si sumara siempre lo mismo.', {}],
          ['Con 2 000 000 al 20 % compuesto, el año 1 da igual en las dos cuentas.', { k: 1 }, '$2\\,000\\,000 \\cdot 1.2 = 2\\,400\\,000$'],
          ['Así no: sumar otra vez 400 000, como si fuera simple.', { k: 2, w: 1 }],
          ['Así sí: el 20 % de 2 400 000, que son 480 000.', { r: 1 }, '$2\\,400\\,000 \\cdot 1.2 = 2\\,880\\,000$'],
          ['Al año 3 la brecha ya es de 256 000 pesos, y sigue creciendo.', { k: 3 }, '$3\\,456\\,000 - 3\\,200\\,000 = 256\\,000$'],
          ['Otro error: multiplicar por 20 y no por 0.20.', { e: 1 }, '$20\\,\\% = 0.20$'],
        ], 'En compuesto cada año gana sobre el saldo nuevo, y el porcentaje se escribe como decimal.'),
        haz('Laura calculó **3 000 000** de pesos al **10 %** anual compuesto sumando 300 000 cada año. Su barra del año 2 va rayada: sube la buena.', {
          dib: laura, v: { b: 3000 }, alto: 214, metas: { b: 3630 },
          manijas: [asaV('b', 290, 190, 0.15, 3000, 3900, 30, 2800)],
          lee: v => `$${N(v.b * 1000)} - 3\\,300\\,000 = ${N((v.b - 3300) * 1000)}$`,
          dice: v => (v.b === 3630 ? 'Eso: 330 000 de interés en el año 2, no 300 000.' : v.b === 3600 ? 'Esa es la cuenta de Laura: el año 2 gana el 10 % de 3 300 000.' : v.b === 3000 ? 'El año 2 parte de lo que había al cerrar el año 1.' : ''),
          pista: 'Saca el 10 % del saldo del año 1 y súmaselo.' },
        'Año 2: 3 300 000 · 1.1 = 3 630 000 pesos; Laura se quedó corta en 30 000.')]],
    },
    practica: {
      'Paso a paso: el compuesto, año por año': ['base-del-interes', 'libreta-borrosa'],
      'Paso a paso: tasa y período': ['calendario-tasas'],
      'Más difícil: ¿cuándo se duplica?': ['semilla-doble'],
      'Errores comunes con el interés': ['cruce-alcancias'],
      'Así lo pregunta el examen': ['completa-solucion', 'caza-error'],
    },
  });

  // ============================================================================================ 2 · descuentos, IVA y cuotas
  // Una chaqueta de 120 000 con 15 % de descuento: la tijera corta la barra.
  const tijera = (v, K) => {
    const X = m => 20 + m * 2.5;
    let h = K.r(X(0), 50, X(v.p) - X(0), 40, 'fa', 3) + K.r(X(v.p), 50, X(120) - X(v.p), 40, 'ff', 3);
    h += K.t(X(0), 40, '0', 's tm') + K.t(X(120), 40, '120 000', 's tm', 'end');
    h += K.t((X(0) + X(v.p)) / 2, 116, `se paga ${P(v.p * 1000)}`, 's ta') + (v.p < 116 ? K.t((X(v.p) + X(120)) / 2, 140, `${P((120 - v.p) * 1000)}`, 's tf') : '');
    for (let m = 0; m <= 120; m += 12) h += K.l(X(m), 94, X(m), 100, 'lm');
    return h + K.t(170, 180, 'cada raya: 10 %', 's tm');
  };
  // Contado o crédito: una nevera de 1 800 000 o 12 cuotas de 175 000.
  const credito = (v, K) => {
    const u = 0.13;
    let h = K.f(v.a, K.t(20, 30, 'de contado', 's tm', 'start') + K.r(20, 38, 1800 * u, 30, 'fa', 3) + K.t(20 + 900 * u, 58, '1 800 000', 's'));
    h += K.f(lim(v.n), K.t(20, 98, 'a crédito', 's tm', 'start'));
    for (let i = 0; i < 12; i++) h += K.f(lim(v.n - i), K.r(20 + i * 175 * u, 106, 175 * u - 1.5, 30, 'fg', 2) + K.l(20 + (i + 0.5) * 175 * u, 140, 20 + (i + 0.5) * 175 * u, 146, 'lm'));
    h += K.f(lim(v.n - 11), K.t(170, 166, '12 cuotas de 175 000 = 2 100 000', 's tg'));
    h += K.f(v.d, K.l(20 + 1800 * u, 30, 20 + 1800 * u, 140, 'lf d') + K.cota(20 + 1800 * u, 186, 20 + 2100 * u, 186, '300 000', 'tf'));
    return h + K.f(v.e, VV.chip(110, 196, 'el precio del crédito', 'ff'));
  };
  // La bicicleta: el total a crédito, con una raya cada cuota de 150 000.
  const bici = (v, K) => {
    const X = m => 20 + m * 0.18;
    let h = K.t(20, 30, 'contado', 's tm', 'start') + K.r(X(0), 38, X(1100) - X(0), 30, 'fa', 3) + K.t(X(550), 58, '1 100 000', 's');
    h += K.t(20, 108, 'crédito', 's tm', 'start') + K.r(X(0), 116, X(v.t) - X(0), 30, 'fg', 3);
    for (let m = 150; m < v.t; m += 150) h += K.l(X(m), 116, X(m), 146, 'lm');
    h += K.l(X(1100), 30, X(1100), 156, 'la d');
    return h + K.t(170, 182, `${P(v.t * 1000)} pesos`, 'b tg') + K.t(170, 200, 'cada raya: una cuota', 's tm');
  };
  // Quitar el IVA: el total es el 119 %.
  const iva = (v, K) => {
    const u = 0.3;
    let h = K.f(v.a, K.t(170, 22, 'total con IVA: 833 000', 'b ta') + K.l(20, 30, 20 + 833 * u, 30, 'lm') + K.l(20 + 833 * u, 26, 20 + 833 * u, 34, 'lm'));
    h += K.f(v.b, K.r(20, 44, 700 * u, 34, 'fa', 3) + K.r(20 + 700 * u, 44, 133 * u, 34, 'fg', 3) + K.t(20 + 350 * u, 66, '100 %', 's') + K.t(20 + 766.5 * u, 66, '19 %', 's'));
    h += K.f(v.c, VV.flecha(250, 100, 90, 100, 'la gr', { fluye: true }) + K.t(170, 92, '÷ 1.19', 'ta') + K.t(20 + 350 * u, 126, 'base: 700 000', 'b ta'));
    h += K.f(v.d, K.t(20 + 766.5 * u, 126, 'IVA: 133 000', 's tg'));
    return h + K.f(v.e, VV.flecha(90, 156, 250, 156, 'lg gr', { fluye: true }) + K.t(170, 148, '· 1.19', 'tg') + K.t(170, 184, '700 000 · 1.19 = 833 000', 's to'));
  };
  // Descuento sobre el precio actual: 160 000, 25 % y luego 10 %.
  const actual = (v, K) => {
    const u = 1.8, fila = (y, total, queda, et) => K.r(20, y, queda * u, 28, 'fa', 3) + K.r(20 + queda * u, y, (total - queda) * u, 28, 'ff d', 3) + K.t(20 + queda * u / 2, y + 19, et, 's');
    let h = K.f(v.a, K.r(20, 30, 160 * u, 28, 'fa', 3) + K.t(164, 49, '160 000', 's') + K.t(20, 22, 'precio', 's tm', 'start'));
    h += K.f(v.b, fila(80, 160, 120, '120 000') + K.t(20, 72, 'menos 25 %: 40 000', 's tf', 'start'));
    h += K.f(v.c, K.l(20 + 120 * u, 66, 20 + 120 * u, 166, 'la d') + K.t(20, 122, '10 % de 120 000, no de 160 000', 's ta', 'start'));
    h += K.f(v.d, fila(130, 120, 108, '108 000'));
    return h + K.f(v.e, K.t(170, 190, 'rebaja total: 52 000, un 32.5 %', 'b to'));
  };
  // La cuota mes a mes: deuda de 1 500 000 al 2 % con abono fijo de 500 000.
  const cuota = (v, K) => {
    const u = 0.16, D = [1500, 1000, 500], I = [30, 20, 10];
    let h = K.t(20, 22, 'deuda', 's tm', 'start') + K.t(230, 22, 'cuota', 's tm', 'start');
    for (let m = 0; m < 3; m++) {
      const y = 34 + m * 50;
      h += K.f(m ? lim(v.k - m) : 1, K.r(20, y, D[m] * u, 24, 'fa', 3) + K.t(20 + D[m] * u / 2, y + 17, P(D[m] * 1000), 's') + K.t(20, y + 38, `mes ${m + 1}`, 's tm', 'start'));
      h += K.f(lim(v.k - m), K.r(230, y, I[m] * 1.2, 24, 'ff', 2) + K.r(230 + I[m] * 1.2, y, 50, 24, 'fg', 2) + K.t(320, y + 38, `${I[m]} 000 + 500 000`, 's', 'end'));
    }
    h += K.f(v.d, VV.flecha(250, 64, 200, 84, 'lg', { fluye: true }));
    return h + K.f(v.e, K.t(170, 196, 'la cuota baja porque la deuda baja', 's to'));
  };
  // La cuota del mes 2: abono fijo de 200 000 abajo e interés encima.
  const cuota2 = (v, K) => {
    let h = K.l(20, 190, 320, 190, 'lm') + K.t(20, 206, 'miles de pesos', 's tm', 'start');
    h += K.r(60, 150, 70, 40, 'fg', 3) + K.r(60, 150 - 24 * 3, 70, 24 * 3, 'ff', 3) + K.t(95, 70, '224', 's b') + K.t(95, 176, 'mes 1', 's tm');
    h += K.r(200, 150, 70, 40, 'fg', 3) + K.t(235, 174, 'abono', 's') + K.r(200, 150 - (v.c - 200) * 3, 70, (v.c - 200) * 3, 'ff', 3);
    return h + K.t(235, 140 - (v.c - 200) * 3, `${v.c}`, 's b') + K.t(300, 186, 'mes 2', 's tm', 'end');
  };
  // Errores: sumar descuentos (así no) contra multiplicarlos (así sí). 100 000 con 30 % y luego 10 %.
  const errPrecio = (v, K) => {
    const u = 2.8;
    let h = K.f(v.a, K.r(20, 26, 100 * u, 26, 'fc', 3) + K.t(170, 44, '100 000', 's') + K.t(20, 18, 'precio', 's tm', 'start'));
    h += K.f(v.w, K.r(20, 82, 60 * u, 26, 'ff d', 3) + K.t(20 + 30 * u, 100, '60 000', 's') + K.t(20, 74, 'así no: 30 + 10 = 40 %', 's tf', 'start'));
    h += K.f(v.r, K.r(20, 138, 70 * u, 26, 'fc', 3) + K.r(20, 138, 63 * u, 26, 'fo', 3) + K.t(20 + 31.5 * u, 156, '63 000', 's') + K.t(20, 130, 'así sí: 10 % de 70 000', 's to', 'start'));
    h += K.f(v.g, K.l(20 + 60 * u, 76, 20 + 60 * u, 170, 'lf d') + K.l(20 + 63 * u, 132, 20 + 63 * u, 170, 'lg d') + K.t(230, 190, 'diferencia: 3 000', 's tf'));
    return h + K.f(v.s, VV.chip(260, 112, '1.1 · 0.9 = 0.99', 'ff'));
  };
  // Sube 20 % y baja 20 %: la raya gris es el precio de antes.
  const subeBaja = (v, K) => {
    const X = m => 20 + (m - 250) * 1.6;
    let h = K.r(X(250), 50, X(v.p) - X(250), 34, 'fa', 3) + K.l(X(v.p), 40, X(v.p), 96, 'lg gr') + K.l(X(350), 30, X(350), 120, 'lm d') + K.t(X(350), 136, 'antes: 350 000', 's tm');
    for (let m = 250; m <= 430; m += 20) h += K.l(X(m), 88, X(m), 94, 'lm');
    return h + K.t(18, 44, 'cortada en 250 000', 's tm', 'start') + K.t(170, 170, `final: ${P(v.p * 1000)}`, 'b ta');
  };

  xpDetalla('icf-ma-finanzas-2', {
    antes: [
      ['Desde cero: el porcentaje de un precio',
        mira('En la tienda de doña Rosa todo se mide en porcentajes. Primero lo básico: sacar el **porcentaje** de un precio.', piezas(64000, ['paga', '64 000 − 9 600 = 54 400', 'con 15 % menos']), { a: 0, b: 0, c: 0, d: 0, e: 0 }, 222, [
          ['Unos audífonos cuestan 64 000 pesos: ese precio es el 100 %.', {}],
          ['El 10 %: se corre el punto un lugar a la izquierda.', { a: 1 }, '$64\\,000 \\div 10 = 6\\,400$'],
          ['El 1 % sale de correr el punto otra vez.', { b: 1 }, '$6\\,400 \\div 10 = 640$'],
          ['El 5 % es la mitad del 10 %.', { c: 1 }, '$6\\,400 \\div 2 = 3\\,200$'],
          ['El 15 % junta el 10 % y el 5 %.', { d: 1 }, '$6\\,400 + 3\\,200 = 9\\,600$'],
          ['Con un descuento del 15 % se pagan 54 400 pesos.', { e: 1 }, '$64\\,000 - 9\\,600 = 54\\,400$'],
        ], 'El 10 % se saca corriendo el punto; el 1 %, otra vez; los demás porcentajes se arman con esos pedazos.'),
        haz('Una chaqueta de **120 000** pesos tiene **15 %** de descuento. Corre la tijera hasta el precio que se paga.', {
          dib: tijera, v: { p: 120 }, alto: 192, metas: { p: 102 },
          manijas: [asaH('p', 70, 20, 2.5, 80, 120, 1)],
          lee: v => `$120\\,000 - ${N((120 - v.p) * 1000)} = ${N(v.p * 1000)}$`,
          dice: v => (v.p === 102 ? 'Eso: 18 000 de descuento, se pagan 102 000.' : v.p === 105 ? 'Restaste 15 000: el 15 % de 120 000 es más.' : v.p === 108 ? 'Eso es un descuento del 10 %; falta el 5 %.' : v.p === 120 ? 'Saca el 10 % y el 5 % de 120 000.' : ''),
          pista: 'Corre el punto para el 10 % y toma la mitad para el 5 %.' },
        '10 % = 12 000 y 5 % = 6 000: el descuento es 18 000 y se pagan 102 000.')],
      ['Desde cero: contado, crédito y cuota',
        mira('Dos maneras de pagar: **de contado**, todo hoy, o **a crédito**, en **cuotas**. Compáralas con una nevera.', credito, { a: 0, n: 0, d: 0, e: 0 }, 210, [
          ['Una nevera cuesta 1 800 000 pesos. De contado se paga todo hoy.', { a: 1 }],
          ['A crédito se paga por partes iguales, una cada mes: cada parte es una cuota.', { n: 4 }],
          ['Aquí son 12 cuotas de 175 000 pesos.', { n: 12 }, '$12 \\cdot 175\\,000 = 2\\,100\\,000$'],
          ['A crédito se paga más: la diferencia es el interés del crédito.', { d: 1 }, '$2\\,100\\,000 - 1\\,800\\,000 = 300\\,000$'],
          ['Ese extra es lo que cuesta no pagar todo de una vez.', { e: 1 }],
        ], 'Cuota: cada pago del crédito. Total a crédito = número de cuotas por su valor; lo que pasa del contado es interés.'),
        haz('Una bicicleta vale **1 100 000** pesos de contado o **8** cuotas de **150 000**. Corre la barra del crédito hasta lo que se paga en total.', {
          dib: bici, v: { t: 600 }, alto: 210, metas: { t: 1200 },
          manijas: [asaH('t', 131, 20, 0.18, 600, 1600, 50)],
          lee: v => `$${N(v.t * 1000)} \\div 150\\,000 = ${n2(v.t / 150)}\\text{ cuotas}$`,
          dice: v => (v.t === 1200 ? 'Eso: a crédito se pagan 100 000 pesos más.' : v.t === 1100 ? 'Ese es el precio de contado; el crédito suma 8 cuotas.' : v.t === 600 ? 'Multiplica el valor de la cuota por el número de cuotas.' : ''),
          pista: 'Cada raya de la barra es una cuota: cuenta hasta tener las que dice el plan.' },
        '8 · 150 000 = 1 200 000: el crédito cuesta 100 000 pesos más que el contado.')],
    ],
    luego: {
      'El IVA': [['Paso a paso: quitar el IVA de un recibo',
        mira('Paso a paso con **cada cuenta**: de un total que **ya trae IVA** se saca el precio sin IVA.', iva, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 196, [
          ['Un recibo dice: total con IVA del 19 %, 833 000 pesos.', { a: 1 }],
          ['Ese total es el 119 %: el precio base más su 19 %.', { b: 1 }],
          ['Para volver a la base se divide entre 1.19.', { c: 1 }, '$833\\,000 \\div 1.19 = 700\\,000$'],
          ['El IVA es lo que sobra del total.', { d: 1 }, '$833\\,000 - 700\\,000 = 133\\,000$'],
          ['Se comprueba al revés: 700 000 por 1.19 da 833 000.', { e: 1 }, '$700\\,000 \\cdot 1.19 = 833\\,000$'],
        ], 'Total con IVA ÷ 1.19 = base; el IVA es el total menos la base. Se comprueba multiplicando.'),
        xpHaz('fichas', 'Un recibo con IVA del **19 %** suma **952 000** pesos. Pon entre qué número se **divide** el total, el precio **sin IVA** y el **IVA**.', {
          slots: fila('se divide entre', 'sin IVA', 'IVA'), fichas: ['1.19', '800 000', '152 000', '0.19', '771 120', '180 880'],
          meta: ['1.19', '800 000', '152 000'], alto: 96,
          pista: 'El total es el 119 % de la base: el 19 % se sacó de la base, no del total.' },
        '952 000 ÷ 1.19 = 800 000 pesos; el IVA es 152 000. Quitar el 19 % del total daría 771 120, que se queda corto.')]],
      'Descuento sobre descuento': [['Paso a paso: un descuento sobre el precio actual',
        mira('Cada descuento se calcula sobre el **precio actual**, el que quedó después del anterior. Con cada cuenta escrita:', actual, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 200, [
          ['Unos zapatos de 160 000 pesos tienen 25 % de descuento.', { a: 1 }],
          ['El 25 % es la cuarta parte: 40 000. Quedan 120 000.', { b: 1 }, '$160\\,000 \\cdot 0.75 = 120\\,000$'],
          ['Luego viene otro 10 %: se saca del precio actual, 120 000.', { c: 1 }],
          ['El 10 % de 120 000 son 12 000: quedan 108 000.', { d: 1 }, '$120\\,000 \\cdot 0.9 = 108\\,000$'],
          ['En total se rebajan 52 000: un 32.5 %, no un 35 %.', { e: 1 }, '$0.75 \\cdot 0.9 = 0.675$'],
        ], 'El segundo descuento se saca de lo que quedó: se multiplican las partes que quedan.'),
        xpHaz('fichas', 'Un morral bajó **20 %** y luego **30 %** sobre lo que quedaba: quedó en **28 000** pesos. Pon el precio tras la **primera** rebaja y el de **antes**.', {
          slots: fila('tras el 20 %', 'de antes'), fichas: ['40 000', '50 000', '36 400', '56 000', '33 600', '45 500'],
          meta: ['40 000', '50 000'], alto: 96,
          pista: 'Devuélvete un descuento a la vez: los 28 000 son el 70 % de lo que había tras el primero.' },
        '28 000 ÷ 0.7 = 40 000 y 40 000 ÷ 0.8 = 50 000 pesos: sumar 20 % y 30 % no sirve para devolverse.')]],
      'La cuota': [['Paso a paso: la cuota, mes a mes',
        mira('Un crédito con **abono fijo**, mes a mes: la cuota es el interés de lo que se debe **más** el abono.', cuota, { k: 0, d: 0, e: 0 }, 206, [
          ['Se deben 1 500 000 pesos al 2 % mensual, con un abono fijo de 500 000.', {}],
          ['Mes 1: el 2 % de 1 500 000 son 30 000. La cuota es 530 000.', { k: 1 }, '$30\\,000 + 500\\,000 = 530\\,000$'],
          ['Solo el abono baja la deuda: quedan 1 000 000.', { d: 1 }, '$1\\,500\\,000 - 500\\,000 = 1\\,000\\,000$'],
          ['Mes 2: el interés se saca de lo que se debe ahora, 20 000.', { k: 2 }, '$0.02 \\cdot 1\\,000\\,000 = 20\\,000$'],
          ['Mes 3: 10 000 de interés, y con ese abono la deuda se acaba.', { k: 3 }, '$10\\,000 + 500\\,000 = 510\\,000$'],
          ['Cada cuota es menor porque la deuda va bajando.', { e: 1 }],
        ], 'Cuota = interés sobre la deuda de ese mes + abono; solo el abono baja la deuda.'),
        haz('Se deben **800 000** pesos al **3 %** mensual, con abono fijo de **200 000**. Sube la cuota del **mes 2**.', {
          dib: cuota2, v: { c: 200 }, alto: 214, metas: { c: 218 },
          manijas: [asaV('c', 235, 150, 3, 200, 240, 2, 200)],
          lee: v => `$${N(v.c * 1000)} = 200\\,000 + ${N((v.c - 200) * 1000)}$`,
          dice: v => (v.c === 218 ? 'Eso: el mes 2 cobra el 3 % de 600 000.' : v.c === 224 ? 'Ese es el interés del mes 1: la deuda ya bajó.' : v.c === 200 ? 'Primero mira cuánto se debe al empezar el mes 2.' : ''),
          pista: 'Al empezar el mes 2 ya se abonó una vez: el interés se saca de esa deuda.' },
        'Mes 2: se deben 600 000; el interés es 18 000 y la cuota, 218 000 pesos.')]],
      'Más difícil: descuento e IVA juntos': [['Errores comunes con los precios',
        mira('Dos **errores comunes** con los precios. En la escena se ve la barra de quien suma los porcentajes y la de quien no.', errPrecio, { a: 0, w: 0, r: 0, g: 0, s: 0 }, 200, [
          ['Error común: sumar dos descuentos seguidos.', {}],
          ['Una camisa de 100 000 pesos tiene 30 % y luego 10 % de descuento.', { a: 1 }],
          ['Así no: 30 + 10 = 40 %, y se pagarían 60 000.', { w: 1 }],
          ['Así sí: tras el 30 % quedan 70 000, y el 10 % es de 70 000.', { r: 1 }, '$70\\,000 \\cdot 0.9 = 63\\,000$'],
          ['La diferencia se ve: el descuento real es del 37 %, no del 40 %.', { g: 1 }, '$0.7 \\cdot 0.9 = 0.63$'],
          ['Otro error: subir 10 % y bajar 10 % no devuelve el precio.', { s: 1 }, '$1.1 \\cdot 0.9 = 0.99$'],
        ], 'Los porcentajes seguidos se multiplican; cada uno se saca del precio que hay en ese momento.'),
        haz('Un artículo de **350 000** pesos sube **20 %** y después baja **20 %**. La raya punteada es el precio de antes: corre la aguja al precio final.', {
          dib: subeBaja, v: { p: 300 }, alto: 186, metas: { p: 336 },
          manijas: [asaH('p', 67, 20, 1.6, 300, 430, 2, 250)],
          lee: v => `$${N(v.p * 1000)} \\div 350\\,000 = ${n2(v.p / 350)}$`,
          dice: v => (v.p === 336 ? 'Eso: 350 000, luego 420 000 y al final 336 000.' : v.p === 350 ? 'No vuelve al precio de antes: la bajada es el 20 % de 420 000.' : v.p === 420 ? 'Ese es el precio tras la subida; falta la bajada.' : v.p === 300 ? 'Sube el 20 % y luego baja el 20 % de lo que quedó.' : ''),
          pista: 'Multiplica por 1.2 y después por 0.8.' },
        '350 000 · 1.2 = 420 000 y 420 000 · 0.8 = 336 000: queda por debajo.')]],
    },
    practica: {
      'Desde cero: el multiplicador': ['lleva-paga'],
      'Paso a paso: quitar el IVA de un recibo': ['devuelve-iva'],
      'Paso a paso: un descuento sobre el precio actual': ['tijera-doble'],
      'Paso a paso: la cuota, mes a mes': ['plan-de-cuotas'],
      'Más difícil: descuento e IVA juntos': ['cajas-gemelas'],
      'Así lo pregunta el examen': ['completa-solucion', 'caza-error'],
    },
  });
}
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
//#archivo js/explora-ari-conjuntos.js
// Aritmética · «Conjuntos» (spec 2026-12-03-aritmetica-revision): la explicación de cada lección, desde cero, con los ejercicios
// intercalados (`practica`). Valeria («Vale») organiza su mochila, la tienda, la cancha y las encuestas del colegio. Los ejemplos
// son propios: no repiten los de los ejercicios, la evaluación, el gimnasio ni los videos. Reemplaza las explicaciones viejas de
// alg-0a, alg-0b y alg-0c (este archivo carga después).
{
  const N = x => Math.round(x);
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const cl = x => Math.max(0, Math.min(1, x));
  const sl = (k, min, max, et) => ({ k, min, max, paso: 1, et });
  const mira = (dib, texto, v, momentos, idea, alto = 200) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const ancho = t => Math.max(30, String(t).length * 7 + 16);
  // Ficha con su rótulo. cls: relleno; tc: color de la letra.
  const chip = (K, x, y, t, cls = 'fc', tc = '') => { const w = ancho(t); return K.r(x - w / 2, y - 12, w, 24, cls, 12) + K.t(x, y + 4, t, `s ${tc}`); };
  const pie = (K, v, y) => K.t(170, 20, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');
  // Vale: cabeza, pelo, cuerpo y cara. cara 1 = feliz, 0 = pensando.
  const vale = (K, x, y, cara = 1) => K.p([[x - 13, y + 44], [x + 13, y + 44], [x + 9, y + 16], [x - 9, y + 16]], 'fa') +
    K.c(x, y, 12, 'fc') + K.arc(x, y, 13, 20, 160, 'la gr') + K.c(x - 4, y - 1, 1.6, 'fk') + K.c(x + 4, y - 1, 1.6, 'fk') +
    (cara ? K.arc(x, y + 2, 5, 200, 340, 'la') : K.l(x - 4, y + 6, x + 4, y + 5, 'la'));
  const amigo = (K, x, y, cara = 1) => K.p([[x - 13, y + 44], [x + 13, y + 44], [x + 9, y + 16], [x - 9, y + 16]], 'fg') +
    K.c(x, y, 12, 'fc') + K.l(x - 10, y - 8, x + 10, y - 8, 'la gr') + K.c(x - 4, y - 1, 1.6, 'fk') + K.c(x + 4, y - 1, 1.6, 'fk') +
    (cara ? K.arc(x, y + 2, 5, 200, 340, 'la') : K.l(x - 4, y + 6, x + 4, y + 5, 'la'));
  const membrana = (K, x, y, rx, ry, nombre, cls = 'fa') => `<ellipse class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" rx="${rx}" ry="${ry}"/>` +
    K.t(x - rx + 14, y - ry + 14, nombre, 'b ta');
  const elipse = (K, x, y, rx, ry, cls = 'fn') => `<ellipse class="xf ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" rx="${rx}" ry="${ry}"/>`;

  // ------------------------------------------------------------------------------------------------- escenas
  // Mesa y membrana: los objetos pasan uno por uno; los que cumplen entran. cfg { items: [[t, entra]], nombre }. v { m, t, r }
  const mesa = cfg => (v, K) => {
    const n = cfg.items.length, m = v.m || 0;
    let h = pie(K, v, 192) + membrana(K, 214, 80, 108, 46, cfg.nombre) + vale(K, 46, 64, 1) + K.l(14, 138, 326, 138, 'ls gr');
    let dentro = 0;
    cfg.items.forEach(([t, si], i) => {
      const x0 = 34 + i * (272 / Math.max(1, n - 1)), y0 = 158, p = cl(m - i);
      if (si) {
        const j = dentro++, x1 = 214 + ((j % 3) - 1) * 64, y1 = 70 + Math.floor(j / 3) * 28;
        h += chip(K, K.lerp(x0, x1, p), K.lerp(y0, y1, p), t, p > 0.95 ? 'fg' : 'fc');
      } else h += chip(K, x0, y0, t, 'fc d', p > 0.95 ? 'tm' : '') + (p > 0.95 ? K.t(x0, y0 - 18, '✗', 's tf') : '');
    });
    return h;
  };
  // Dos amigos hacen la lista de una regla: si coinciden, la regla define un conjunto. cfg [{ regla, a, b }]. v { c, f, t, r }
  const jueces = cfg => (v, K) => {
    const c = cfg[Math.max(0, Math.min(cfg.length - 1, N(v.c)))], f = cl(v.f), igual = c.a.join() === c.b.join();
    let h = pie(K, v, 194) + K.t(170, 46, `«${c.regla}»`, 'b ta') + vale(K, 40, 74, igual || f < 0.9 ? 1 : 0) + amigo(K, 300, 74, igual || f < 0.9 ? 1 : 0);
    h += K.f(f, K.r(70, 62, 86, 104, 'fc', 8) + c.a.map((t, i) => K.t(113, 82 + i * 20, t, 's')).join('') +
      K.r(184, 62, 86, 104, 'fc', 8) + c.b.map((t, i) => K.t(227, 82 + i * 20, t, 's')).join(''));
    if (f > 0.95) h += igual ? K.t(170, 182, '✓ las listas coinciden', 's to') : K.t(170, 182, '✗ las listas no coinciden', 's tf');
    return h;
  };
  // La puerta del conjunto: un visitante llega, entra si pertenece y rebota si no. cfg { nombre, dentro, visitas: [[t, si]] }. v { k, f, t, r }
  const puerta = cfg => (v, K) => {
    const k = Math.max(0, Math.min(cfg.visitas.length - 1, N(v.k))), [t, si] = cfg.visitas[k], f = cl(v.f);
    let h = pie(K, v, 194) + membrana(K, 130, 98, 112, 62, cfg.nombre);
    cfg.dentro.forEach((e, i) => { h += chip(K, 74 + (i % 4) * 38, 80 + Math.floor(i / 4) * 34, e, 'fg'); });
    h += K.r(250, 66, 6, 64, 'fz', 2) + K.t(253, 58, 'puerta', 's tm');
    const x = si ? K.lerp(312, 212, f) : 312 - 50 * Math.sin(f * Math.PI);
    h += chip(K, x, 98, t, si && f > 0.95 ? 'fg' : 'fc');
    if (f > 0.95) h += K.t(296, 150, si ? `${t} ∈ ${cfg.nombre}` : `${t} ∉ ${cfg.nombre}`, `b ${si ? 'to' : 'tf'}`);
    return h;
  };
  // Una fila de números y las llaves que se llenan con los que cumplen. cfg { de, a, cumple(x), regla, puerta }. v { k, t, r }
  const fila = cfg => (v, K) => {
    const xs = rango(cfg.a - cfg.de + 1).map(i => cfg.de + i), si = xs.filter(cfg.cumple), k = v.k || 0, w = 300 / xs.length;
    let h = pie(K, v, 194);
    if (cfg.puerta) h += K.r(126, 92, 88, 26, 'fz', 6) + K.t(170, 110, cfg.puerta, 's') + vale(K, 46, 52, 1) + K.t(46, 118, 'Vale revisa', 's tm');
    else h += vale(K, 28, 48, 1) + K.l(14, 132, 326, 132, 'ls');
    const puestos = si.filter((_, i) => i < Math.floor(k + 1e-6));
    h += K.t(170, cfg.puerta ? 70 : 74, `{ ${puestos.join(', ')}${puestos.length ? ' ' : ''}}`, 'B ta');
    xs.forEach((x, i) => {
      const j = si.indexOf(x), p = j >= 0 ? cl(k - j) : 0, cx = 20 + (i + 0.5) * w;
      h += K.r(cx - w / 2 + 2, 140, w - 4, 26, j >= 0 && p > 0.95 ? 'fg' : 'fc', 6) + K.t(cx, 158, x, 's');
      if (j >= 0 && p > 0.05 && p < 0.95) h += K.ar(cx, 136, 170, cfg.puerta ? 82 : 86, 'lg');
    });
    return h;
  };
  // Lista en el celular y conjunto al lado. cfg { pasos: [[lista…]], orden }. v { k, t, r }
  const lista = cfg => (v, K) => {
    const L = cfg.pasos[Math.max(0, Math.min(cfg.pasos.length - 1, N(v.k)))], set = cfg.orden.filter(c => L.includes(c));
    let h = pie(K, v, 194) + K.r(30, 34, 108, 146, 'fz', 14) + K.r(38, 46, 92, 118, 'fc', 6) + K.c(84, 172, 4, 'fn');
    L.forEach((c, i) => { h += K.t(84, 64 + i * 20, `${i + 1}. ${c}`, 's'); });
    h += membrana(K, 246, 104, 82, 58, 'P');
    set.forEach((c, i) => { h += chip(K, 246 + ((i % 2) ? 32 : -32), 92 + Math.floor(i / 2) * 32, c, 'fg'); });
    return h + K.t(246, 34, `n(P) = ${set.length}`, 'b to');
  };
  // Pizarra de errores: cada renglón, lo mal hecho tachado y al lado lo bien hecho. cfg [[mal, bien]]. v { k, t, r }
  const pizarra = cfg => (v, K) => {
    const k = v.k || 0;
    let h = pie(K, v, 194) + K.r(14, 32, 312, 142, 'fz', 8) + K.t(96, 50, 'así no', 's tf') + K.t(254, 50, 'así sí', 's to');
    cfg.forEach(([mal, bien], i) => {
      const y = 76 + i * 28, f = cl(k - i);
      h += K.f(f, K.t(96, y, mal, 's') + K.l(96 - mal.length * 3.2, y - 4, 96 + mal.length * 3.2, y - 4, 'lf') + K.ar(166, y - 4, 186, y - 4, 'lm') + K.t(254, y, bien, 's to'));
    });
    return h;
  };
  // Tres cajas: vacía, con un elemento y con una caja vacía adentro. v { k, t, r }
  const cajas = (v, K) => {
    const k = v.k || 0, caja = (x, f, adentro, et, nota) => K.f(f, K.p([[x - 38, 82], [x + 38, 82], [x + 32, 146], [x - 32, 146]], 'fc') +
      K.l(x - 44, 82, x + 44, 82, 'la gr') + adentro + K.t(x, 168, et, 'b ta') + K.t(x, 50, nota, 's tm'));
    return pie(K, v, 194) +
      caja(62, cl(k), '', '{ } = ∅', 'vacío') +
      caja(170, cl(k - 1), K.c(170, 122, 14, 'fG') + K.t(170, 126, '☀', 's'), '{Sol}', 'unitario') +
      caja(278, cl(k - 2), K.p([[262, 108], [294, 108], [290, 140], [266, 140]], 'fz') + K.l(258, 108, 298, 108, 'la'), '{∅}', 'una caja vacía');
  };
  // Finito, infinito y universal. v { k, u, t, r }
  const infinito = (v, K) => {
    const k = v.k || 0, u = cl(v.u);
    let h = pie(K, v, 194) + K.f(u, K.r(10, 30, 320, 146, 'fn ls', 10) + K.t(24, 48, 'U', 'b tg'));
    h += K.f(cl(k), K.p([[34, 96], [134, 96], [124, 144], [44, 144]], 'fc') + rango(4).map(i => K.c(56 + i * 20, 118, 8, 'fg')).join('') + K.t(84, 164, 'finito: 4', 's'));
    h += K.f(cl(k - 1), K.l(160, 120, 322, 120, 'la') + rango(7).map(i => K.c(170 + i * 22, 120, 5, i < Math.min(7, 2 + (k - 1) * 3) ? 'fG' : 'fc')).join('') +
      K.t(318, 108, '…', 'b') + K.t(240, 164, 'infinito: no se acaba', 's'));
    return h;
  };
  // Estante: un conjunto chico entra en el grande; otro deja una pata afuera. cfg { B, A, C }. v { s, c, t, r }
  const estante = cfg => (v, K) => {
    const s = cl(v.s), c = cl(v.c);
    let h = pie(K, v, 194) + membrana(K, 196, 104, 124, 66, 'B');
    cfg.B.forEach((e, i) => { if (!cfg.A.includes(e)) h += chip(K, 150 + (i % 2) * 96, 70 + Math.floor(i / 2) * 64, e, 'fc'); });
    const ax = K.lerp(-60, 196, s);
    if (s > 0.01) h += elipse(K, ax, 104, 54, 34, 'fg') + K.t(ax - 34, 84, 'A', 's tg') + cfg.A.map((e, i) => chip(K, ax + (i ? 24 : -24), 106, e, 'fc')).join('');
    if (c > 0.01) {
      const cx = K.lerp(380, 290, c);
      h += elipse(K, cx, 154, 52, 24, 'ff') + K.t(cx + 40, 136, 'C', 's tf') + chip(K, cx - 22, 156, cfg.C[0], 'fc') + chip(K, cx + 24, 156, cfg.C[1], c > 0.95 ? 'ff' : 'fc');
    }
    return h;
  };
  // Dos palabras, dos conjuntos: flechas de ida y vuelta. v { k, t, r }
  const espejo = (v, K) => {
    const k = v.k || 0, A = ['s', 'a', 'l'];
    let h = pie(K, v, 194) + K.t(84, 46, 'SALA', 'b') + K.t(256, 46, 'ALAS', 'b');
    h += membrana(K, 84, 108, 66, 46, 'A') + membrana(K, 256, 108, 66, 46, 'B');
    A.forEach((e, i) => { h += K.f(cl(k), chip(K, 60 + i * 24, 112, e, 'fg') + chip(K, 232 + i * 24, 112, e, 'fg')); });
    h += K.f(cl(k - 1), K.ar(152, 92, 188, 92, 'lo') + K.t(170, 84, 'A ⊆ B', 's to'));
    h += K.f(cl(k - 2), K.ar(188, 128, 152, 128, 'lo') + K.t(170, 146, 'B ⊆ A', 's to'));
    h += K.f(cl(k - 3), K.t(170, 172, 'A = B', 'B to'));
    return h;
  };
  // Árbol de decisiones: cada topping va o no va. v { k, t, r }
  const arbol = (v, K) => {
    const k = v.k || 0, top = ['c', 'f', 'n'], X = (L, i) => 20 + (i + 0.5) * 300 / 2 ** L, Y = L => 40 + L * 38;
    let h = pie(K, v, 194);
    const et = (L, i) => { const s = top.filter((_, j) => j < L && !((i >> (L - 1 - j)) & 1)).join(''); return s || '∅'; };
    for (let L = 0; L <= 3; L++) {
      const f = L ? cl(k - L + 1) : 1;
      for (const i of rango(2 ** L)) {
        if (L) h += K.f(f, K.l(X(L - 1, i >> 1), Y(L - 1) + 10, X(L, i), Y(L) - 10, i & 1 ? 'lm d' : 'lg'));
        h += K.f(f, chip(K, X(L, i), Y(L), et(L, i), L === 3 ? 'fg' : 'fc'));
      }
      if (L) h += K.f(f, K.t(326, Y(L) + 4, `${2 ** L}`, 's tm', 'end'));
    }
    return h;
  };
  // Diagrama de Venn de dos conjuntos con zonas que se pintan. cfg { na, nb, els: [[t, z]] } con z en a, i, b, o.
  // v { k: fichas que ya entraron, op: zonas pintadas ('a i b o' en cualquier combinación), t, r }
  const venn = cfg => (v, K) => {
    const x1 = 138, x2 = 202, y0 = 100, R = 64, d = x2 - x1, hh = Math.sqrt(R * R - d * d / 4), xm = (x1 + x2) / 2;
    const P = `${K.n(xm)} ${K.n(y0 - hh)}`, Q = `${K.n(xm)} ${K.n(y0 + hh)}`, path = (dd, c) => `<path class="xf ${c}" d="${dd}"/>`;
    const Z = { i: `M${P} A${R} ${R} 0 0 1 ${Q} A${R} ${R} 0 0 1 ${P}Z`, a: `M${P} A${R} ${R} 0 1 0 ${Q} A${R} ${R} 0 0 1 ${P}Z`, b: `M${P} A${R} ${R} 0 1 1 ${Q} A${R} ${R} 0 0 0 ${P}Z` };
    const op = (v.op || '').split(' ').filter(Boolean);
    let h = pie(K, v, 194) + K.r(12, 28, 316, 146, op.includes('o') ? 'fg' : 'fc', 8) + K.t(24, 166, 'U', 's tm', 'start');
    if (op.includes('o')) h += K.c(x1, y0, R, 'fop') + K.c(x2, y0, R, 'fop');
    for (const z of ['a', 'i', 'b']) if (op.includes(z)) h += path(Z[z], 'fg');
    h += K.arc(x1, y0, R, 0, 360, 'la') + K.arc(x2, y0, R, 0, 360, 'la') + K.t(40, 50, cfg.na, 's ta', 'start') + K.t(300, 50, cfg.nb, 's ta', 'end');
    const lugar = { a: [x1 - 34, y0], i: [xm, y0], b: [x2 + 34, y0], o: [292, 150] }, cuenta = { a: 0, i: 0, b: 0, o: 0 }, tot = { a: 0, i: 0, b: 0, o: 0 };
    cfg.els.forEach(([, z]) => { tot[z]++; });
    cfg.els.forEach(([t, z], i) => {
      const j = cuenta[z]++, [x, y] = lugar[z], yy = z === 'o' ? y - j * 26 : y + (j - (tot[z] - 1) / 2) * 26;
      h += K.f(cl((v.k || 0) - i), chip(K, z === 'o' ? x - j * 0 : x, yy, t, 'fc'));
    });
    return h;
  };
  // Venn de tres conjuntos: ocho zonas. cfg { na, nb, nc, els: [[t, zona 0–7]] }. v { k, z, t, r }
  const venn3 = cfg => (v, K) => {
    const A = [134, 86], B = [206, 86], C = [170, 142], R = 54;
    const lugar = [[300, 44], [100, 66], [240, 66], [170, 62], [170, 178], [132, 128], [208, 128], [170, 106]];
    let h = pie(K, v, 214) + K.r(12, 28, 316, 168, 'fc', 8) + K.t(22, 190, 'U', 's tm', 'start');
    h += elipse(K, A[0], A[1], R, R, 'fa') + elipse(K, B[0], B[1], R, R, 'fg') + elipse(K, C[0], C[1], R, R, 'fo');
    h += K.t(56, 44, cfg.na, 's ta') + K.t(286, 98, cfg.nb, 's tg') + K.t(250, 186, cfg.nc, 's to');
    cfg.els.forEach(([t, z], i) => { h += K.f(cl((v.k || 0) - i), chip(K, lugar[z][0], lugar[z][1], t, 'fc')); });
    h += K.f(cl(v.z), lugar.map(([x, y], i) => (cfg.els.some(([, z]) => z === i) ? '' : K.c(x, y, 9, 'fG') + K.t(x, y + 4, i + 1, 's'))).join(''));
    return h;
  };

  // ============================================================================================= 1 · qué es un conjunto
  const mochila = mesa({ nombre: 'M', items: [['cuaderno', 1], ['balón', 0], ['lápiz', 1], ['gorra', 0], ['regla', 1], ['borrador', 1]] });
  xpLec('alg-0a', [
    ['Desde cero: juntar cosas',
      mira(mochila, 'Vale empaca su **mochila** para el colegio. Mira cómo nace un conjunto.', { m: 0, t: 'la mesa de Vale', r: '' }, [
        ['En la mesa hay seis cosas. Vale solo empaca las que usa en clase.', { t: 'útiles de clase' }],
        ['El cuaderno sirve en clase: entra a la mochila M.', { m: 1, r: 'cuaderno: adentro' }],
        ['El balón no es un útil de clase: se queda en la mesa.', { m: 2, r: 'balón: afuera' }],
        ['Lápiz adentro, gorra afuera, regla y borrador adentro.', { m: 6, r: 'cuatro adentro' }],
        ['Lo que quedó adentro es un conjunto: una colección de cosas que cumplen algo.', { t: 'el conjunto M', r: 'M = {cuaderno, lápiz, regla, borrador}' }],
        ['Cada cosa que está adentro se llama elemento del conjunto.', { t: 'cuatro elementos' }],
      ], 'Conjunto: una colección de cosas. Cada una de ellas es un elemento.'),
      mira(mesa({ nombre: 'F', items: [['rosa', 1], ['tulipán', 1], ['piedra', 0], ['girasol', 1], ['hoja', 0]] }), 'Otra colección, ahora en el jardín del colegio: **flores**.', { m: 0, t: 'el jardín', r: '' }, [
        ['Vale arma el conjunto F de las flores que ve en el jardín.', { t: 'flores del jardín' }],
        ['Rosa y tulipán son flores: entran.', { m: 2, r: 'rosa, tulipán' }],
        ['La piedra no es una flor: se queda afuera, aunque esté en el jardín.', { m: 3, r: 'piedra: afuera' }],
        ['El girasol entra. La hoja es de una planta, pero no es una flor.', { m: 5, r: 'F = {rosa, tulipán, girasol}' }],
        ['Un conjunto se nombra con mayúscula y se escribe entre llaves.', { t: 'mayúscula y llaves' }],
      ], 'Los conjuntos se nombran con mayúsculas y sus elementos van entre llaves.'),
      xpHaz('conjunto', 'Arma el conjunto E de las cosas que sirven **para escribir**. Arrastra solo esas.',
        { nombre: 'E', items: ['lápiz', 'balón', 'esfero', 'gorra', 'marcador'], meta: ['lápiz', 'esfero', 'marcador'], pista: 'Pregúntale a cada cosa: ¿con esto se puede escribir?' }, 'En E quedaron las tres cosas con las que se escribe.')],
    ['¿Está bien definido?',
      mira(jueces([
        { regla: 'las notas musicales', a: ['do re mi', 'fa sol', 'la si'], b: ['do re mi', 'fa sol', 'la si'] },
        { regla: 'las comidas deliciosas', a: ['arepa', 'sancocho', 'mango'], b: ['pizza', 'arroz', 'helado'] },
        { regla: 'meses que empiezan por J', a: ['junio', 'julio'], b: ['junio', 'julio'] }]),
      'No toda colección sirve. Para ser conjunto, **cualquiera** debe poder decidir qué entra.', { c: 0, f: 0, t: '', r: '' }, [
        ['Vale y Tomás escriben por separado la lista de las notas musicales.', { f: 1, t: 'cada uno hace su lista' }],
        ['Las dos listas son iguales: la regla está bien definida.', { r: 'sí es un conjunto' }],
        ['Ahora la regla es «las comidas deliciosas». Cada uno escribe lo suyo.', { c: 1, f: 0, r: '' }],
        ['Salen listas distintas: «deliciosas» depende del gusto de cada quien.', { f: 1, r: 'no está bien definido' }],
        ['Con «meses que empiezan por J» vuelven a coincidir: junio y julio.', { c: 2, r: 'sí es un conjunto' }],
        ['Truco: si la regla usa opiniones como bonito, mejor o rico, no sirve.', { t: 'sin opiniones' }],
      ], 'Bien definido: dos personas cualesquiera harían la misma lista.'),
      xpHaz('conjunto', 'Arrastra a la membrana solo las reglas que **sí** forman un conjunto bien definido.',
        { nombre: 'B', items: ['ríos de Colombia', 'frutas sabrosas', 'letras de SOL', 'días calurosos'], meta: ['ríos de Colombia', 'letras de SOL'], pista: '¿Dos personas harían la misma lista, o depende de quién opine?' }, 'Las reglas sin opiniones definen un conjunto.')],
    ['Pertenecer o no pertenecer',
      mira(puerta({ nombre: 'N', dentro: ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'], visitas: [['sol', 1], ['mar', 0], ['re', 1], ['pan', 0]] }),
        'Para decir si algo está en un conjunto hay dos símbolos: $\\in$ y $\\notin$.', { k: 0, f: 0, t: 'N: las notas musicales', r: '' }, [
          ['N tiene siete elementos: las notas musicales. La puerta deja entrar solo a ellas.', { t: 'siete notas adentro' }],
          ['Llega sol. Es una nota: entra. Se escribe sol ∈ N.', { f: 1, r: 'se lee: sol pertenece a N' }],
          ['Llega mar. No es una nota: rebota. Se escribe mar ∉ N.', { k: 1, f: 0, r: '' }],
          ['La raya sobre el símbolo significa «no»: mar no pertenece a N.', { f: 1, r: 'se lee: mar no pertenece a N' }],
          ['Primero va el elemento y después el conjunto: re ∈ N, nunca N ∈ re.', { k: 2, f: 1, r: 'elemento ∈ conjunto' }],
        ], '∈ se lee «pertenece a»; ∉, «no pertenece a». Primero el elemento, luego el conjunto.'),
      xpHaz('casillas', 'Con N, el conjunto de las notas musicales, pon $\\in$ o $\\notin$ en cada renglón.',
        { filas: [{ tex: '$\\text{fa}\\ \\square\\ N$', r: '∈' }, { tex: '$\\text{ma}\\ \\square\\ N$', r: '∉' }, { tex: '$\\text{la}\\ \\square\\ N$', r: '∈' }], fichas: ['∈', '∉', '∈', '∉'], pista: 'Recita do, re, mi, fa, sol, la, si y mira si aparece.' }, 'fa y la son notas; ma no lo es.')],
    ['Por extensión: uno por uno',
      mira(fila({ de: 1, a: 10, cumple: x => x % 2 === 1 }), 'Escribir **por extensión** es nombrar los elementos uno por uno, entre llaves.', { k: 0, t: 'impares menores que 10', r: '' }, [
        ['Queremos el conjunto de los números impares menores que 10.', { t: 'del 1 al 10' }],
        ['El 1 es impar: entra a las llaves.', { k: 1, r: 'primero el 1' }],
        ['El 2 es par, no entra. Siguen el 3 y el 5.', { k: 3, r: '1, 3, 5' }],
        ['Luego el 7 y el 9. El 10 es par y además no es menor que 10.', { k: 5, r: 'I = {1, 3, 5, 7, 9}' }],
        ['Las comas separan los elementos. Las llaves abren y cierran el conjunto.', { t: 'comas y llaves' }],
        ['Por extensión se ve todo de un vistazo, pero solo sirve si hay pocos.', { t: 'útil con pocos elementos' }],
      ], 'Por extensión: los elementos uno por uno, separados por comas y entre llaves.'),
      xpHaz('conjunto', 'Escribe por extensión D, el conjunto de los **divisores de 12**: arrastra adentro los que dividen exacto a 12.',
        { nombre: 'D', items: ['1', '2', '3', '4', '5', '6', '8', '12'], meta: ['1', '2', '3', '4', '6', '12'], pista: 'Prueba cada número: ¿12 entre ese número da exacto?' }, 'D = {1, 2, 3, 4, 6, 12}.')],
    ['Por comprensión: la regla',
      mira(fila({ de: 1, a: 12, cumple: x => x % 3 === 0, puerta: 'múltiplo de 3' }), 'Escribir **por comprensión** es dar la regla que cumplen los elementos, sin nombrarlos.', { k: 0, t: '', r: '' }, [
        ['Vale es la portera. Su regla: dejar pasar los múltiplos de 3.', { t: 'la regla de la portera' }],
        ['Pasa el 3. El 1 y el 2 no cumplen y se quedan.', { k: 1, r: 'el 3 pasa' }],
        ['Luego pasan el 6, el 9 y el 12.', { k: 4, r: 'cuatro pasaron' }],
        ['Por comprensión se escribe la regla: {x : x es múltiplo de 3, x ≤ 12}.', { r: '{x : x es múltiplo de 3}' }],
        ['Los dos puntos se leen «tal que»: los x tales que x es múltiplo de 3.', { t: 'dos puntos: tal que' }],
        ['Así se describen hasta conjuntos enormes con una sola frase.', { t: 'una regla, muchos elementos' }],
      ], 'Por comprensión: {x : regla}. Los dos puntos se leen «tal que».'),
      xpHaz('casillas', 'Cada regla escrita por comprensión, con su conjunto **por extensión**.',
        { filas: [{ tex: '$\\{x : x \\text{ es vocal de LUNA}\\}$', r: '{u, a}' }, { tex: '$\\{x : x \\text{ es cifra de } 525\\}$', r: '{5, 2}' }], fichas: ['{u, a}', '{5, 2}', '{l, u, n, a}', '{5}'], pista: 'Haz la lista de lo que cumple la regla y escribe cada cosa una vez.' }, 'Vocales de LUNA: u y a. Cifras de 525: 5 y 2.')],
    ['Sin repetidos y sin orden',
      mira(lista({ orden: ['Sol', 'Mar', 'Río'], pasos: [[], ['Sol'], ['Sol', 'Mar'], ['Sol', 'Mar', 'Río'], ['Sol', 'Mar', 'Río', 'Mar'], ['Río', 'Mar', 'Mar', 'Sol']] }),
        'Vale arma una lista de canciones. El conjunto P guarda **qué** canciones hay, no cuántas veces ni en qué orden.', { k: 0, t: '', r: '' }, [
          ['Agrega Sol, después Mar y después Río.', { k: 3, t: 'tres canciones', r: 'P = {Sol, Mar, Río}' }],
          ['Por error agrega Mar otra vez. La lista ya tiene cuatro renglones.', { k: 4, t: 'Mar repetida' }],
          ['Pero el conjunto no cambia: Mar ya estaba. En un conjunto nada se repite.', { r: 'P sigue con tres' }],
          ['Ahora pone el modo aleatorio y el orden de la lista cambia.', { k: 5, t: 'otro orden' }],
          ['El conjunto sigue igual: {Río, Mar, Sol} = {Sol, Mar, Río}.', { r: 'el orden no importa' }],
          ['n(P) es el cardinal: cuántos elementos distintos tiene P. Aquí, 3.', { t: 'el cardinal', r: 'n(P) = 3' }],
        ], 'En un conjunto nada se repite y el orden no importa. n(A) cuenta los distintos.'),
      xpHaz('conjunto', 'Mete en G **todas** las letras de GUAYABA, una por una. Mira cómo se funden las repetidas.',
        { nombre: 'G', items: ['g', 'u', 'a', 'y', 'a', 'b', 'a'], meta: ['g', 'u', 'a', 'y', 'b'], cardinal: true, pista: 'Arrastra las siete fichas; las letras iguales quedan como una sola.' }, 'GUAYABA tiene 7 letras pero n(G) = 5.')],
    ['Errores comunes',
      mira(pizarra([['N ∈ sol', 'sol ∈ N'], ['{p, a, p, a}', '{p, a}'], ['{a} ∈ {a, e}', 'a ∈ {a, e}'], ['las niñas lindas', 'las niñas del curso']]),
        'Cuatro tropiezos típicos con conjuntos. Míralos una vez para **no caer**.', { k: 0, t: 'la pizarra de Vale', r: '' }, [
          ['Error 1: poner el conjunto antes del elemento. Se escribe sol ∈ N.', { k: 1, r: 'primero el elemento' }],
          ['Error 2: repetir elementos. {p, a, p, a} es el mismo conjunto que {p, a}.', { k: 2, r: 'nada se repite' }],
          ['Error 3: confundir a con {a}. La letra a es elemento; {a} es un conjunto.', { k: 3, r: 'a no es lo mismo que {a}' }],
          ['Error 4: reglas con opiniones. «Lindas» no está bien definido.', { k: 4, r: 'reglas sin opiniones' }],
          ['Antes de responder, revisa: ¿regla clara?, ¿sin repetidos?, ¿símbolo bien puesto?', { t: 'tres preguntas' }],
        ], 'Revisa: regla sin opiniones, nada repetido y el elemento antes del ∈.'),
      xpHaz('casillas', 'Escribe cada conjunto **sin repetir** elementos.',
        { filas: [{ tex: '$\\{m, i, m, i\\}$', r: '{m, i}' }, { tex: '$\\{4, 1, 4, 4\\}$', r: '{1, 4}' }], fichas: ['{m, i}', '{1, 4}', '{m, i, m}', '{4, 4}'], pista: 'Cada elemento distinto va una sola vez.' }, 'Lo repetido sobra: {m, i} y {1, 4}.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En la heladería, Vale anota los sabores pedidos: fresa, mora, fresa, coco, mora, fresa, limón. ¿Cuántos elementos tiene S, el **conjunto** de sabores?',
        { dib: (v, K) => ['fresa', 'mora', 'fresa', 'coco', 'mora', 'fresa', 'limón'].map((s, i) => K.p([[30 + i * 46, 96], [52 + i * 46, 96], [41 + i * 46, 128]], 'fg') +
          K.c(41 + i * 46, 86, 13, 'fc') + K.t(41 + i * 46, 150, s, 's')).join('') + K.t(170, 40, `n(S) = ${N(v.k)}`, 'B ta'), v: { k: 0 }, alto: 220,
        manijas: [sl('k', 0, 8, 'elementos de S')], metas: { k: 4 }, pista: 'Los sabores repetidos cuentan una sola vez en el conjunto.' }, 'S = {fresa, mora, coco, limón}: n(S) = 4.')],
  ], 'Un conjunto es una colección bien definida, sin repetidos ni orden; se escribe por extensión o por comprensión.');

  // ============================================================================================= 2 · tipos y relaciones
  xpLec('alg-0b', [
    ['Desde cero: cajas vacías y llenas',
      mira(cajas, 'Los conjuntos son como **cajas**. Hay cajas vacías, cajas con una sola cosa y cajas con muchas.', { k: 0, t: '', r: '' }, [
        ['Una caja sin nada es el conjunto vacío. Se escribe ∅ o { }.', { k: 1, t: 'el conjunto vacío', r: 'n(∅) = 0' }],
        ['Ejemplo: los perros que hablan español. No hay ninguno: es vacío.', { r: '{x : x es perro que habla} = ∅' }],
        ['Una caja con un solo elemento es un conjunto unitario.', { k: 2, t: 'conjunto unitario', r: 'n = 1' }],
        ['La estrella de nuestro sistema solar es una sola: el Sol.', { r: '{Sol}' }],
        ['Cuidado: una caja que tiene adentro una caja vacía no está vacía.', { k: 3, t: 'la trampa', r: '{∅} tiene un elemento' }],
        ['Resumen: ∅ no tiene nada; {Sol} y {∅} tienen un elemento cada uno.', { t: 'tres cajas', r: '0, 1 y 1 elementos' }],
      ], 'Vacío: ningún elemento. Unitario: exactamente uno. {∅} tiene un elemento.'),
      xpHaz('casillas', '¿Cuántos elementos tiene cada conjunto?',
        { filas: [{ tex: '$\\text{semanas con 8 días}$', r: '0' }, { tex: '$\\text{el número par que es primo}$', r: '1' }], fichas: ['0', '1', '2', '8'], pista: '¿Existe algo que cumpla? ¿Cuántos cumplen?' }, 'No hay semanas de 8 días; el único par primo es el 2.')],
    ['Finito, infinito y universal',
      mira(infinito, 'Unos conjuntos se terminan de contar y otros no. Y todos viven dentro de un **universo**.', { k: 0, u: 0, t: '', r: '' }, [
        ['La canasta tiene 4 naranjas: se cuentan y se acaba. Es un conjunto finito.', { k: 1, t: 'finito', r: 'n = 4' }],
        ['Los números naturales 1, 2, 3… nunca se acaban: es un conjunto infinito.', { k: 2, t: 'infinito', r: 'ℕ = {1, 2, 3, …}' }],
        ['Los puntos suspensivos dicen «y así sigue sin parar».', { k: 3, r: 'los tres puntos: sigue' }],
        ['Ojo: los granos de arena de una playa son muchísimos, pero se acaban: finito.', { r: 'muchos no es infinito' }],
        ['El universal U es el conjunto de todo aquello de lo que se habla.', { u: 1, t: 'el universo U' }],
        ['Si hablamos de números, U pueden ser todos los naturales.', { r: 'U lo encierra todo' }],
      ], 'Finito: se termina de contar. Infinito: nunca. U: todo aquello de lo que se habla.'),
      xpHaz('casillas', '¿Finito o infinito?',
        { filas: [{ tex: '$\\text{letras del alfabeto}$', r: 'finito' }, { tex: '$\\text{múltiplos de 10}$', r: 'infinito' }, { tex: '$\\text{gotas de agua del mar}$', r: 'finito' }], fichas: ['finito', 'infinito', 'finito', 'infinito', 'finito'], pista: 'Pregunta si, con tiempo suficiente, se termina de contar.' }, 'Muchísimos no es infinito: las gotas del mar se acaban.')],
    ['Subconjunto: caber adentro',
      mira(estante({ B: ['leche', 'queso', 'yogur', 'kumis'], A: ['queso', 'yogur'], C: ['kumis', 'pan'] }), 'En la tienda, el estante B tiene los **lácteos**. Mira qué conjuntos caben en él.', { s: 0, c: 0, t: '', r: '' }, [
          ['B es el conjunto de los lácteos: leche, queso, yogur y kumis.', { t: 'B: lácteos' }],
          ['A tiene queso y yogur. Los dos están en B.', { s: 1, t: 'A cabe entero en B', r: 'A ⊆ B' }],
          ['A es subconjunto de B: todo elemento de A también está en B.', { r: 'se lee: A está contenido en B' }],
          ['C tiene kumis y pan. El kumis está en B, pero el pan no.', { c: 1, t: 'C deja algo afuera' }],
          ['Basta un elemento afuera para que no quepa: C no es subconjunto de B.', { r: 'C ⊄ B' }],
          ['Pertenecer es para elementos (∈); estar contenido, para conjuntos (⊆).', { t: '∈ elemento, ⊆ conjunto' }],
        ], 'A ⊆ B: todo elemento de A está en B. Uno solo afuera basta para que A ⊄ B.'),
      xpHaz('casillas', 'Con $B = \\{2, 3, 5, 7\\}$, pon $\\subseteq$ o $\\not\\subset$.',
        { filas: [{ tex: '$\\{2, 7\\}\\ \\square\\ B$', r: '⊆' }, { tex: '$\\{1, 2\\}\\ \\square\\ B$', r: '⊄' }, { tex: '$\\{5\\}\\ \\square\\ B$', r: '⊆' }], fichas: ['⊆', '⊄', '⊆', '⊄'], pista: 'Revisa cada elemento: si alguno no está en B, no cabe.' }, 'El 1 no está en B; los demás sí caben.')],
    ['Iguales y subconjunto propio',
      mira(espejo, 'Dos conjuntos son **iguales** cuando tienen exactamente los mismos elementos.', { k: 0, t: '', r: '' }, [
        ['A son las letras de SALA y B las de ALAS. Las dos dan s, a y l.', { k: 1, t: 'mismas letras', r: '{s, a, l}' }],
        ['Todo elemento de A está en B: A ⊆ B.', { k: 2, r: 'de ida' }],
        ['Y todo elemento de B está en A: B ⊆ A.', { k: 3, r: 'de vuelta' }],
        ['Cuando caben de ida y de vuelta, son iguales: A = B.', { k: 4, r: 'iguales' }],
        ['{a, l} cabe en A pero no es igual: es un subconjunto propio, {a, l} ⊂ A.', { t: 'subconjunto propio', r: '{a, l} ⊂ A' }],
        ['El vacío es subconjunto de cualquier conjunto: no tiene nada que se salga.', { t: 'el vacío cabe siempre', r: '∅ ⊆ A' }],
      ], 'Iguales: A ⊆ B y B ⊆ A. Propio: contenido pero distinto. ∅ está en todos.'),
      xpHaz('casillas', '¿Los dos conjuntos de letras son iguales? Pon $=$ o $\\neq$.',
        { filas: [{ tex: '$\\text{letras de ROSA y de OSAR}$', r: '=' }, { tex: '$\\text{letras de NIÑO y de NIÑA}$', r: '≠' }], fichas: ['=', '≠', '=', '≠'], pista: 'Escribe las letras de cada palabra sin repetir y compáralas.' }, 'ROSA y OSAR: {r, o, s, a}. NIÑO tiene o; NIÑA, a.')],
    ['Todos los subconjuntos',
      mira(arbol, 'Vale prepara copas de helado con **chispas** (c), **fresas** (f) y **nueces** (n). ¿Cuántas copas distintas hay?', { k: 0, t: '', r: '' }, [
        ['Empezamos sin nada: la copa sola es el vacío.', { t: 'una opción', r: '∅' }],
        ['Las chispas van o no van: dos caminos.', { k: 1, t: 'chispas: sí o no', r: '2 opciones' }],
        ['Con las fresas, cada camino se parte otra vez en dos.', { k: 2, t: 'fresas: sí o no', r: '2 · 2 = 4' }],
        ['Con las nueces se vuelve a duplicar: ocho copas.', { k: 3, t: 'nueces: sí o no', r: '2 · 2 · 2 = 8' }],
        ['Cada copa es un subconjunto de {c, f, n}. Con n elementos hay 2ⁿ subconjuntos.', { r: '2³ = 8 subconjuntos' }],
        ['Juntos forman el conjunto de partes: incluye a ∅ y a {c, f, n}.', { t: 'el conjunto de partes' }],
      ], 'Cada elemento va o no va: con n elementos hay 2ⁿ subconjuntos.'),
      xpHaz('casillas', '¿Cuántos subconjuntos tiene cada conjunto?',
        { filas: [{ tex: '$\\{x\\}$', r: '2' }, { tex: '$\\{1, 2, 3, 4, 5, 6\\}$', r: '64' }], fichas: ['2', '64', '1', '12', '36'], pista: 'Multiplica 2 por sí mismo tantas veces como elementos haya.' }, '2¹ = 2 y 2⁶ = 64.')],
    ['Disjuntos',
      mira(venn({ na: 'natación', nb: 'fútbol', els: [['lunes', 'a'], ['miércoles', 'a'], ['martes', 'b'], ['jueves', 'b'], ['domingo', 'o']] }),
        'Dos conjuntos son **disjuntos** cuando no comparten ningún elemento.', { k: 0, op: '', t: 'la semana de Vale', r: '' }, [
          ['Vale nada los lunes y miércoles. Juega fútbol los martes y jueves.', { k: 4, t: 'dos horarios' }],
          ['Ningún día está en los dos: el cruce queda vacío.', { op: 'i', r: 'N ∩ F = ∅' }],
          ['Por eso N y F son disjuntos. Sus círculos podrían dibujarse separados.', { op: '', r: 'disjuntos' }],
          ['El domingo no está en ninguno: queda afuera de los círculos, dentro de U.', { k: 5, r: 'domingo: descanso' }],
          ['Si Vale nadara también los martes, ya compartirían un día y no serían disjuntos.', { t: 'un día en común lo cambia' }],
          ['En el Venn de dos disjuntos, el cruce siempre queda sin nada que poner.', { op: 'i', t: 'cruce vacío', r: 'disjuntos: A ∩ B = ∅' }],
        ], 'Disjuntos: no comparten ningún elemento; su cruce es vacío.'),
      xpHaz('casillas', '¿Son disjuntos o se cruzan?',
        { filas: [{ tex: '$\\{1, 3, 5\\}\\text{ y }\\{2, 4\\}$', r: 'disjuntos' }, { tex: '$\\{a, b\\}\\text{ y }\\{b, c\\}$', r: 'se cruzan' }], fichas: ['disjuntos', 'se cruzan', 'disjuntos', 'se cruzan'], pista: 'Busca algún elemento que esté en los dos.' }, 'La b está en los dos; el otro par no comparte nada.')],
    ['Errores comunes',
      mira(pizarra([['n({∅}) = 0', 'n({∅}) = 1'], ['3 ⊆ {1, 3}', '3 ∈ {1, 3}'], ['{1} ∈ {1, 3}', '{1} ⊆ {1, 3}'], ['{a, b}: 3 partes', '{a, b}: 4 partes']]),
        'Los tropiezos de esta lección casi siempre son de **símbolos**. Repásalos.', { k: 0, t: '', r: '' }, [
          ['Error 1: creer que {∅} es vacío. Es una caja con algo adentro: un elemento.', { k: 1, r: 'n({∅}) = 1' }],
          ['Error 2: usar ⊆ con un elemento suelto. El 3 pertenece: 3 ∈ {1, 3}.', { k: 2, r: 'elemento con ∈' }],
          ['Error 3: usar ∈ con un conjunto. {1} está contenido: {1} ⊆ {1, 3}.', { k: 3, r: 'conjunto con ⊆' }],
          ['Error 4: olvidar el vacío o el conjunto completo al contar subconjuntos.', { k: 4, r: '∅, {a}, {b} y {a, b}' }],
          ['Pregunta clave: ¿a la izquierda hay un elemento o un conjunto?', { t: 'mira la izquierda' }],
        ], 'Elemento con ∈, conjunto con ⊆. {∅} tiene un elemento. ∅ y A también son partes de A.'),
      xpHaz('casillas', '¿Cuántos elementos tiene cada uno?',
        { filas: [{ tex: '$\\varnothing$', r: '0' }, { tex: '$\\{\\varnothing\\}$', r: '1' }, { tex: '$\\{\\varnothing, \\{1\\}\\}$', r: '2' }], fichas: ['0', '1', '2', '3'], pista: 'Cuenta lo que hay dentro de las llaves de afuera: cada caja cuenta como un elemento.' }, 'El vacío no tiene nada; las cajas de adentro cuentan como elementos.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un subconjunto **propio** de A es uno que cabe en A pero no es A. ¿Cuántos subconjuntos propios tiene $A = \\{r, s, t, u\\}$?',
        { dib: (v, K) => ['r', 's', 't', 'u'].map((e, i) => chip(K, 110 + i * 40, 84, e, 'fg')).join('') + membrana(K, 170, 84, 112, 40, 'A') +
          K.t(170, 160, `propios: ${N(v.k)}`, 'B ta'), v: { k: 0 }, alto: 220,
        manijas: [sl('k', 0, 20, 'subconjuntos propios')], metas: { k: 15 }, pista: 'Cuenta primero todos los subconjuntos y quita el que es igual a A.' }, '2⁴ = 16 subconjuntos; sin A mismo quedan 15.')],
  ], 'Vacío, unitario, finito e infinito; A ⊆ B si todo A está en B; con n elementos hay 2ⁿ subconjuntos.');

  // ============================================================================================= 3 · operaciones
  const clases = { na: 'Ana', nb: 'Juan', els: [['arte', 'a'], ['inglés', 'a'], ['música', 'i'], ['historia', 'i'], ['química', 'b'], ['física', 'o']] };
  xpLec('alg-0c', [
    ['Desde cero: dos círculos en una caja',
      mira(venn(clases), 'Ana y Juan dicen qué clases les gustan. Un **diagrama de Venn** lo muestra todo de una vez.', { k: 0, op: '', t: 'U: las clases del colegio', r: '' }, [
        ['El rectángulo es U: todas las clases del colegio. Cada círculo es un gusto.', { t: 'un círculo por persona' }],
        ['A Ana le gustan arte e inglés, y a Juan no: van en la parte de Ana sola.', { k: 2, r: 'solo Ana' }],
        ['Música e historia les gustan a los dos: van en el cruce de los círculos.', { k: 4, r: 'a los dos' }],
        ['Química solo le gusta a Juan. Física, a ninguno: queda afuera, dentro de U.', { k: 6, r: 'solo Juan; ninguno' }],
        ['Dos círculos parten la caja en cuatro zonas: solo A, ambos, solo B y ninguno.', { t: 'cuatro zonas' }],
      ], 'El diagrama de Venn: U es la caja, cada conjunto un círculo, y lo común va en el cruce.'),
      xpHaz('casillas', 'A cada caso, la zona del diagrama donde va.',
        { filas: [{ tex: '$\\text{está en A y en B}$', r: 'el cruce' }, { tex: '$\\text{solo está en B}$', r: 'solo B' }, { tex: '$\\text{no está en A ni en B}$', r: 'afuera' }], fichas: ['el cruce', 'solo B', 'afuera', 'solo A'], pista: 'Haz dos preguntas: ¿está en A? ¿está en B?' }, 'Las dos respuestas deciden la zona.')],
    ['Unión e intersección',
      mira(venn({ na: 'tienda 1', nb: 'tienda 2', els: [['arroz', 'a'], ['panela', 'a'], ['leche', 'i'], ['huevos', 'i'], ['café', 'b'], ['sal', 'o']] }),
        'Vale compara lo que venden dos tiendas del barrio. Dos operaciones nacen de ahí: **unión** e **intersección**.', { k: 6, op: '', t: '', r: '' }, [
          ['La unión A ∪ B junta todo lo que está en A o en B.', { op: 'a i b', t: 'A ∪ B: en A o en B' }],
          ['Se pinta todo lo de los dos círculos: arroz, panela, leche, huevos y café.', { r: 'A ∪ B tiene 5 elementos' }],
          ['La intersección A ∩ B deja solo lo que está en A y en B a la vez.', { op: 'i', t: 'A ∩ B: en A y en B' }],
          ['Se pinta solo el cruce: leche y huevos.', { r: 'A ∩ B = {leche, huevos}' }],
          ['Truco: ∪ parece una taza que recoge todo; ∩ es la parte de arriba, lo común.', { op: '', t: '∪ recoge, ∩ comparte' }],
          ['La sal no está en ninguna de las dos: no entra ni en la unión.', { t: 'la sal queda afuera' }],
        ], 'Unión ∪: en A o en B. Intersección ∩: en A y en B a la vez.'),
      xpHaz('conjunto', 'A son los pares hasta 12: {2, 4, 6, 8, 10, 12}. B, los múltiplos de 3 hasta 12: {3, 6, 9, 12}. Mete en C lo de $A \\cap B$.',
        { nombre: 'C', items: ['2', '6', '9', '12', '4', '3'], meta: ['6', '12'], pista: 'Solo entra lo que esté en las dos listas.' }, 'A ∩ B = {6, 12}.')],
    ['Diferencia: lo de uno solo',
      mira(venn({ na: 'Vale', nb: 'Tomás', els: [['ajedrez', 'a'], ['parqués', 'a'], ['dominó', 'i'], ['uno', 'b'], ['jenga', 'b']] }),
        'Vale y Tomás tienen juegos de mesa. ¿Cuáles tiene Vale que Tomás **no** tiene? Eso es la **diferencia**.', { k: 5, op: '', t: '', r: '' }, [
          ['A − B es lo que está en A pero no en B: la luna de A sin el cruce.', { op: 'a', t: 'A − B' }],
          ['Vale tiene ajedrez y parqués que Tomás no tiene.', { r: 'A − B = {ajedrez, parqués}' }],
          ['El dominó lo tienen los dos, así que no entra en la diferencia.', { t: 'lo común se quita' }],
          ['Al revés, B − A es lo de Tomás que Vale no tiene: uno y jenga.', { op: 'b', t: 'B − A', r: 'B − A = {uno, jenga}' }],
          ['A − B y B − A no son iguales: en la diferencia el orden importa.', { r: 'A − B ≠ B − A' }],
        ], 'A − B: lo de A que no está en B. El orden importa.'),
      xpHaz('casillas', 'Con $A = \\{m, a, r\\}$ y $B = \\{r, i, o\\}$:',
        { filas: [{ tex: '$A - B$', r: '{m, a}' }, { tex: '$B - A$', r: '{i, o}' }], fichas: ['{m, a}', '{i, o}', '{r}', '{m, a, i, o}'], pista: 'Al primero quítale lo que comparte con el segundo.' }, 'La r es común: se quita en las dos.')],
    ['Complemento: lo que falta',
      mira(venn({ na: 'colegio', nb: 'natación', els: [['lun', 'a'], ['mar', 'a'], ['jue', 'a'], ['mié', 'i'], ['vie', 'i'], ['sáb', 'b'], ['dom', 'o']] }),
        'El **complemento** de A es todo lo de U que no está en A. Por eso depende de quién sea U.', { k: 7, op: '', t: 'U: los días de la semana', r: '' }, [
          ['U son los siete días. A son los días de colegio, de lunes a viernes.', { op: 'a i', t: 'A: días de colegio' }],
          ['El complemento A′ son los días de U que no son de colegio.', { op: 'b o', t: 'A′: lo que falta' }],
          ['Quedan el sábado y el domingo.', { r: 'A′ = {sáb, dom}' }],
          ['A y A′ juntos forman todo U, y no comparten nada.', { op: 'a i b o', r: 'A ∪ A′ = U' }],
          ['Si U fueran solo los días de lunes a viernes, A′ sería vacío.', { op: '', t: 'sin U no hay complemento' }],
        ], 'A′: lo de U que no está en A. Depende del universo.'),
      xpHaz('conjunto', 'U = {1, 2, …, 8} y A son los primos: {2, 3, 5, 7}. Mete en P los elementos de $A\'$.',
        { nombre: 'P', items: ['1', '2', '3', '4', '5', '6', '7', '8'], meta: ['1', '4', '6', '8'], pista: 'Recorre U y deja por fuera los que están en A.' }, 'A′ = {1, 4, 6, 8}.')],
    ['Diferencia simétrica',
      mira(venn({ na: 'Ana', nb: 'Juan', els: [['L', 'a'], ['M', 'a'], ['P', 'i'], ['Q', 'i'], ['R', 'b'], ['S', 'b']] }),
        'Ana y Juan coleccionan láminas. Quieren cambiarse las que el otro **no** tiene: eso es la **diferencia simétrica**.', { k: 6, op: '', t: 'láminas de un álbum', r: '' }, [
          ['Ana tiene L, M, P y Q. Juan tiene P, Q, R y S.', { t: 'dos colecciones' }],
          ['Las que tienen los dos, P y Q, no sirven para cambiar.', { op: 'i', r: 'P y Q: repetidas' }],
          ['Sirven las que están en una sola colección: L, M, R y S.', { op: 'a b', r: 'A △ B = {L, M, R, S}' }],
          ['A △ B es estar en uno o en otro, pero no en los dos.', { t: 'A △ B: uno solo' }],
          ['Se arma juntando las dos diferencias: (A − B) ∪ (B − A).', { r: '(A − B) ∪ (B − A)' }],
        ], 'A △ B: en uno o en otro, pero no en los dos. Es (A − B) ∪ (B − A).'),
      xpHaz('casillas', 'Con $A = \\{1, 2, 3\\}$ y $B = \\{2, 3, 4, 5\\}$:',
        { filas: [{ tex: '$A \\triangle B$', r: '{1, 4, 5}' }, { tex: '$A \\cap B$', r: '{2, 3}' }], fichas: ['{1, 4, 5}', '{2, 3}', '{1, 2, 3, 4, 5}', '{4, 5}'], pista: 'Primero encuentra lo común; la simétrica es todo lo demás de los dos.' }, 'Común: 2 y 3. Lo de uno solo: 1, 4 y 5.')],
    ['Tres conjuntos',
      mira(venn3({ na: 'canta', nb: 'baila', nc: 'actúa', els: [['Lía', 1], ['Pablo', 2], ['Eva', 4], ['Tito', 3], ['Rosa', 7], ['Iván', 0]] }),
        'Con **tres** círculos el diagrama tiene más zonas. Vale ordena a los artistas de la feria del colegio.', { k: 0, z: 0, t: '', r: '' }, [
          ['Lía solo canta, Pablo solo baila y Eva solo actúa.', { k: 3, r: 'una cosa cada uno' }],
          ['Tito canta y baila, pero no actúa: va en el cruce de dos círculos.', { k: 4, r: 'dos cosas' }],
          ['Rosa hace las tres cosas: va en el centro, donde se cruzan los tres.', { k: 5, r: 'las tres' }],
          ['Iván no hace ninguna: afuera de los círculos, dentro de U.', { k: 6, r: 'ninguna' }],
          ['Los puntos marcan las zonas que quedaron vacías. En total hay 8 zonas.', { z: 1, r: '8 zonas' }],
          ['Para ubicar algo, hazle tres preguntas: ¿está en A? ¿en B? ¿en C?', { t: 'tres preguntas' }],
        ], 'Tres conjuntos dan 8 zonas; tres preguntas de sí o no dicen dónde va cada cosa.', 220),
      xpHaz('casillas', '¿Cuántas zonas tiene el diagrama, contando la de afuera?',
        { filas: [{ tex: '$\\text{con 2 conjuntos}$', r: '4' }, { tex: '$\\text{con 3 conjuntos}$', r: '8' }], fichas: ['4', '8', '3', '6', '9'], pista: 'Cada conjunto nuevo responde una pregunta más de sí o no.' }, '2² = 4 y 2³ = 8 zonas.')],
    ['Contar sin repetir',
      mira(venn({ na: 'bailaron', nb: 'cantaron', els: [['10', 'a'], ['4', 'i'], ['8', 'b'], ['3', 'o']] }),
        'En una fiesta de 25 invitados, 14 bailaron, 12 cantaron y 4 hicieron las dos cosas. ¿Cuántos hicieron **algo**?', { k: 0, op: '', t: '25 invitados', r: '' }, [
          ['Empieza por el cruce: 4 bailaron y cantaron.', { k: 2, op: 'i', r: 'cruce: 4' }],
          ['De los 14 que bailaron, 4 ya están en el cruce: solo bailaron 10.', { op: 'a', r: '14 − 4 = 10' }],
          ['De los 12 que cantaron, solo cantaron 12 − 4 = 8.', { k: 3, op: 'b', r: '12 − 4 = 8' }],
          ['Hicieron algo 10 + 4 + 8 = 22. Si sumas 14 + 12 = 26, cuentas dos veces a los 4.', { op: 'a i b', r: '14 + 12 − 4 = 22' }],
          ['Los que no hicieron nada: 25 − 22 = 3.', { k: 4, op: 'o', r: 'ninguno: 3' }],
          ['Regla: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).', { op: '', t: 'lo común se resta una vez' }],
        ], 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B): lo común se resta una vez.'),
      xpHaz('casillas', 'Usa la regla para contar.',
        { filas: [{ tex: '$n(A) = 9,\\ n(B) = 7,\\ n(A \\cap B) = 2:\\ n(A \\cup B)$', r: '14' }, { tex: '$n(A \\cup B) = 20,\\ n(A) = 12,\\ n(B) = 11:\\ n(A \\cap B)$', r: '3' }], fichas: ['14', '3', '16', '18', '23'], pista: 'Suma los dos grupos y quita lo común; en la segunda, lo que la suma se pasa es el cruce.' }, '9 + 7 − 2 = 14 y 12 + 11 − 20 = 3.')],
    ['Errores comunes',
      mira(pizarra([['∪ es «y»', '∪ es «o»'], ['A − B = B − A', 'A − B ≠ B − A'], ['n(A ∪ B) = 14 + 12', 'restar lo común'], ['A′ sin decir U', 'A′ dentro de U']]),
        'Los errores típicos con operaciones. Uno de ellos cuesta muchos puntos en los exámenes: **sumar sin restar**.', { k: 0, t: '', r: '' }, [
          ['Error 1: confundir ∪ con ∩. Unión es «o»: basta estar en uno.', { k: 1, r: 'unión: o; intersección: y' }],
          ['Error 2: creer que A − B es lo mismo que B − A. El orden importa.', { k: 2, r: 'el orden importa' }],
          ['Error 3: sumar dos grupos que se cruzan sin restar lo común.', { k: 3, r: 'lo común se resta una vez' }],
          ['Error 4: hablar de complemento sin saber cuál es el universo U.', { k: 4, r: 'primero U' }],
          ['Antes de operar, dibuja el Venn: las zonas no se equivocan.', { t: 'dibuja primero' }],
        ], 'Unión es «o», intersección es «y»; la diferencia tiene orden; al contar, resta lo común.'),
      xpHaz('casillas', 'Con $A = \\{1, 2\\}$ y $B = \\{2, 3\\}$:',
        { filas: [{ tex: '$A - B$', r: '{1}' }, { tex: '$B - A$', r: '{3}' }, { tex: '$A \\cap B$', r: '{2}' }], fichas: ['{1}', '{3}', '{2}', '{1, 3}'], pista: 'Ubica cada número en su zona del diagrama.' }, 'El 2 es común; el 1 es solo de A y el 3, solo de B.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En un grupo de **45** estudiantes, 30 leen en el bus, 19 oyen música y 7 hacen las dos cosas. ¿Cuántos **no** hacen ninguna?',
        { dib: (v, K) => venn({ na: 'leen', nb: 'música', els: [['30 en total', 'a'], ['7', 'i'], ['19 en total', 'b']] })({ k: 3, op: '', t: '45 estudiantes', r: `ninguna: ${N(v.k)}` }, K), v: { k: 0 }, alto: 250,
        manijas: [sl('k', 0, 15, 'no hacen ninguna')], metas: { k: 3 }, pista: 'Cuenta primero cuántos hacen algo, sin contar dos veces el cruce.' }, '30 + 19 − 7 = 42 hacen algo; 45 − 42 = 3 no hacen nada.')],
  ], 'Unión, intersección, diferencia, complemento y simétrica son zonas del Venn; al contar, lo común se resta una vez.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('alg-0a', {
    '¿Está bien definido?': ['cj-bien-definido'], 'Pertenecer o no pertenecer': ['cj-lonchera', 'cj-pertenece'], 'Por extensión: uno por uno': ['cj-extension'],
    'Por comprensión: la regla': ['cj-traduce', 'cj-regla'], 'Sin repetidos y sin orden': ['cj-sin-repetir'], 'Ahora sí, un problema': ['cj-tiro-cardinal'],
  });
  reparte('alg-0b', {
    'Finito, infinito y universal': ['cj-cuantos'], 'Subconjunto: caber adentro': ['cj-camisetas', 'cj-cabe-en'], 'Iguales y subconjunto propio': ['cj-gemelo', 'cj-simbolos'],
    'Todos los subconjuntos': ['cj-arma-partes'], 'Disjuntos': ['cj-traslapa'], 'Ahora sí, un problema': ['cj-tiro-partes'],
  });
  reparte('alg-0c', {
    'Unión e intersección': ['cj-jugos'], 'Diferencia: lo de uno solo': ['cj-opera'], 'Complemento: lo que falta': ['cj-casilleros'], 'Diferencia simétrica': ['cj-elige-op'],
    'Tres conjuntos': ['cj-tres-zonas'], 'Contar sin repetir': ['cj-encuesta', 'cj-zonas-tienda'], 'Ahora sí, un problema': ['cj-tiro-union'],
  });
}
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
  // El 0 que faltaba en 572 («cinco mil setecientos dos»): se corre entre las columnas y la escena escribe el número que queda.
  const ceroFalta = (v, K) => {
    const z = R(v.z), d = ['5', '7', '2']; d.splice(z, 0, '0');
    return posiciones(K, ['millar', 'centena', 'decena', 'unidad'], d, 26, z, 70) + K.t(65 + z * 70, 128, 'el 0', 's tg') +
      K.t(170, 154, z ? `queda escrito ${mil(Number(d.join('')))}` : 'queda escrito 0572', 'ta');
  };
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
        xpHaz('dibujo', 'Para «cinco mil setecientos dos» alguien escribió 572: le faltó el 0. Lleva el 0 a la columna donde va.', { dib: ceroFalta, v: { z: 3 }, metas: { z: 2 }, alto: 166,
          manijas: [{ k: 'z', min: 0, max: 3, paso: 1, r: 13, cara: 'h', en: v => [65 + v.z * 70, 96], de: x => (x - 65) / 70 }],
          dice: v => (v.z === 2 ? 'Sin decenas: el 0 guarda ese puesto.' : v.z === 3 ? 'Así hay 2 decenas, y la frase no nombra decenas.' : v.z === 1 ? 'Así no quedan setecientos.' : 'Un número no empieza en 0.') }, 'Cinco mil setecientos dos es 5 702: no hay decenas.')],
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
//#archivo js/explora-det-icf-ma-frecuencias.js
// Lecciones muy detalladas del mundo «icf-ma-frecuencias» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Se
// supone que no se sabe nada de tablas ni de gráficas: cada palabra y cada signo se explica, antes de cada ejercicio hay un «Paso a
// paso» y los ejercicios van intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la
// explicación. Usa las piezas de dibujo FRX (js/explora-icf-ma-frecuencias.js).
{
  const { N, clip, fila, caja, chips, tabla, rayas, barras, histo, cien, torta, linea } = FRX, R = Math.round;
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([t, r]) => ({ tex: t, r })), fichas, pista }, idea);
  const T = t => `$\\text{${t.replace(/%/g, '\\%')}}$`;   // en TeX, el % suelto es un comentario
  // Cuatro errores comunes: a la izquierda lo que está mal y a la derecha lo correcto; aparecen de a uno (f1…f4).
  const errores = (v, K) => {
    let h = K.t(87, 18, 'así no', 's tf') + K.t(253, 18, 'así sí', 's to');
    for (let i = 1; i <= 4; i++) {
      const y = 28 + (i - 1) * 42;
      h += K.f(v[`f${i}`], caja(K, 8, y, 158, 32, v[`m${i}`], 'ff') + K.l(26, y + 28, 148, y + 28, 'lf') + caja(K, 174, y, 158, 32, v[`b${i}`], 'fo'));
    }
    return h;
  };
  // Manija de la punta de una barra: i-ésima de las que empiezan en x0, separadas `paso`.
  const man = (k, x, base, u, max, paso = 1) => ({ k, min: 0, max, paso, r: 11, en: v => [x, base - v[k] * u], de: (px, y) => (base - y) / u });

  // ============================================================================================ 1 · variables y frecuencias
  const numeros = (v, K) => {
    let h = K.f(v.c, K.t(60, 24, 'se cuenta', 's ta') + [0, 1, 2].map(i => K.c(36 + i * 24, 48, 9, 'fa')).join('') + K.t(60, 80, '3 gatos', 's') + K.t(60, 100, '0, 1, 2, 3…', 's tm'));
    h += K.f(v.m, K.t(180, 24, 'se mide', 's tg') + K.r(140, 40, 80, 16, 'fg', 4) + [0, 1, 2, 3, 4].map(i => K.l(140 + i * 20, 40, 140 + i * 20, 50)).join('') + K.t(180, 80, '3.7 metros', 's') + K.t(180, 100, 'admite coma', 's tm'));
    h += K.f(v.n, K.t(288, 24, 'solo nombra', 's tf') + K.r(258, 32, 60, 40, 'ff', 8) + K.t(288, 58, '47', 'b') + K.t(288, 90, 'ruta 47', 's') + K.t(288, 108, 'cualitativa', 's tf'));
    h += K.f(v.r, K.l(14, 124, 232, 124, 'la gr') + K.t(122, 146, 'cuantitativas', 'ta'));
    return h + K.f(v.d, K.t(60, 172, 'discreta', 's ta') + K.t(180, 172, 'continua', 's tg'));
  };
  const VIAJES = ['metro', 'moto', 'metro', 'a pie', 'moto', 'metro', 'metro', 'moto', 'a pie', 'metro', 'moto', 'metro'];
  const columnas = (v, K) => {
    const cats = ['metro', 'moto', 'a pie'], usadas = R(v.k);
    let h = chips(K, VIAJES, 4, 6, 50, i => (i < usadas ? 'fc d' : 'fc')) + rayas(K, 50, 310, 172, 16, 6, 1);
    cats.forEach((c, j) => { const n = VIAJES.slice(0, usadas).filter(x => x === c).length; h += K.r(76 + j * 80, 172 - n * 16, 48, n * 16, ['fa', 'fg', 'ff'][j], 0) + K.t(100 + j * 80, 190, c, 's'); });
    return h + K.f(v.t, K.t(170, 70, '6 + 4 + 2 = 12', 'to'));
  };
  const partes = (v, K) => {
    let h = '';
    for (let i = 0; i < 20; i++) h += K.r(25 + i % 10 * 29, 34 + Math.floor(i / 10) * 32, 26, 28, i < v.k - 0.01 ? 'fg' : 'fc', 4);
    h += K.f(v.a, K.t(170, 22, '5 de 20 cuadros', 's tg'));
    h += K.f(v.f, K.t(60, 126, '5/20', 'b ta') + K.t(60, 148, 'fracción', 's tm'));
    h += K.f(v.d, K.t(170, 126, '0.25', 'b ta') + K.t(170, 148, '5 ÷ 20', 's tm'));
    h += K.f(v.p, K.t(280, 126, '25 %', 'b ta') + K.t(280, 148, '25 de cada 100', 's tm'));
    return h + K.f(v.t, K.t(170, 182, 'tres formas de decir la misma parte', 's'));
  };
  const tablaBebida = (v, K) => {
    const a = v.a > 0.5, b = v.b > 0.5, c = v.c > 0.5, d = v.d > 0.5;
    return tabla(K, [60, 170, 275], 22, [['bebida', 'cuántos', 'relativa'], ['agua', '11', a ? '44 %' : '?'], ['avena', b ? '5' : '?', '20 %'], ['leche', c ? '9' : '?', d ? '36 %' : '?'], ['total', '25', '100 %']], 30,
      (r, k) => (r === 1 && k === 2 && a ? 'fg' : r === 2 && k === 1 && b ? 'fg' : r === 3 && ((k === 1 && c) || (k === 2 && d)) ? 'fo' : '')) +
      K.t(170, 184, d ? '9 ÷ 25 = 0.36' : c ? '25 − 11 − 5 = 9' : b ? '0.20 · 25 = 5' : a ? '11 ÷ 25 = 0.44' : 'faltan datos', 'ta');
  };
  const barraMusica = (v, K) => {
    const pc = [16, 44, 40], nom = ['salsa', 'cumbia', 'rock'];
    let h = K.t(170, 18, '25 personas: salsa 4, cumbia 11, rock 10', 's');
    h += K.r(20, 54, 300, 36, 'fc', 5);
    for (let n = 0; n <= 100; n += 10) h += K.l(20 + 3 * n, 94, 20 + 3 * n, 100, 'lm');
    h += [0, 50, 100].map(n => K.t(20 + 3 * n, 118, `${n} %`, 's tm')).join('');
    let a = 0;
    pc.forEach((n, i) => { h += K.f(clip(v.k - i), K.r(20 + 3 * a, 54, 3 * n, 36, ['fa', 'fg', 'ff'][i], 3) + K.t(20 + 3 * a + 1.5 * n, 77, `${n} %`, 's') + K.t(20 + 3 * a + 1.5 * n, 44, nom[i], 's tm')); a += n; });
    h += K.f(v.u, K.l(68, 54, 68, 136, 'la gr') + K.t(68, 152, 'corte en 16', 's ta'));
    h += K.f(v.s, K.l(200, 54, 200, 136, 'lg gr') + K.t(200, 152, 'corte en 60', 's tg'));
    return h + K.f(v.t, K.t(170, 180, '16 + 44 = 60', 'b to'));
  };
  const todo = (v, K) => {
    let h = K.t(170, 18, '6 respuestas son el 30 %', 'ta') + K.r(20, 42, 300, 32, 'fc', 5);
    for (let i = 0; i < 10; i++) h += K.f(clip(v.k - i), K.r(20 + i * 30, 42, 30, 32, i < 3 && v.k <= 3.01 ? 'fg' : i < 3 ? 'fg' : 'fa', 2));
    for (let i = 0; i < 10; i++) h += K.f(clip(v.n - i), K.t(35 + i * 30, 63, 2, 's'));
    h += K.f(v.a, K.t(65, 96, '30 %: 6', 's tg')) + K.f(v.b, K.t(170, 120, 'cada 10 %: 6 ÷ 3 = 2', 's'));
    return h + K.f(v.t, K.t(170, 156, 'el 100 %: 10 · 2 = 20', 'b to') + K.t(170, 180, 'respondieron 20 personas', 's tm'));
  };
  const escalera = (v, K) => {
    const f = [6, 2, 7, 3], ac = [6, 8, 15, 18];
    let h = tabla(K, [60, 130, 190, 250, 308], 20, [['viajes', 1, 2, 3, 4], ['personas', ...f]], 24) + rayas(K, 50, 330, 176, 6, 18, 3);
    ac.forEach((n, i) => {
      const q = clip(v.k - i), viejo = i ? ac[i - 1] : 0;
      h += K.f(q, K.r(106 + i * 60, 176 - viejo * 6, 48, viejo * 6, 'fa', 0) + K.r(106 + i * 60, 176 - n * 6, 48, f[i] * 6, 'fg', 0) + K.t(130 + i * 60, 171 - n * 6, n, 's') + K.t(130 + i * 60, 192, `hasta ${i + 1}`, 's tm'));
    });
    return h + K.f(v.t, K.t(100, 78, 'azul: lo anterior', 's ta') + K.t(100, 96, 'oro: lo nuevo', 's tg'));
  };
  const motos = (v, K) => {
    const q = R(v.q), ac = [7, 15, 21, 25];
    const luz = i => (q === 1 ? (i <= 1 ? 'fg' : 'fc') : q === 2 ? (i > 1 ? 'ff' : 'fc') : q === 3 ? (i === 1 ? 'fa' : 'fc') : q === 4 ? (i >= 1 ? 'fo' : 'fc') : 'fc');
    let h = K.t(170, 18, 'motos por casa, en 25 casas', 's tm') + K.t(18, 54, 'casas con', 's tm', 'start');
    h += ['0', '1', '2', '3'].map((t, i) => K.t(122 + i * 58, 54, t, 'b') + K.r(98 + i * 58, 68, 48, 34, luz(i), 6) + K.t(122 + i * 58, 90, [7, 8, 6, 4][i], 's') + K.t(122 + i * 58, 126, ac[i], 'ta')).join('');
    h += K.t(18, 90, 'cuántas', 's tm', 'start') + K.t(18, 126, 'acumulada', 's tm', 'start');
    return h + K.t(170, 160, ['', 'como máximo 1: 15', 'más de 1: 25 − 15 = 10', 'exactamente 1: 15 − 7 = 8', 'al menos 1: 25 − 7 = 18'][q] || 'cuatro frases distintas', 'b') + K.t(170, 186, ['', 'incluye 0 y 1', 'no incluye el 1', 'solo la fila del 1', 'incluye 1, 2 y 3'][q] || '', 's tm');
  };
  const bus = (v, K) => {
    let h = K.f(v.a, K.t(170, 20, '30 estudiantes', 'b ta') + caja(K, 14, 34, 100, 32, 'bus: 9', 'fa') + caja(K, 120, 34, 100, 32, 'a pie: 15', 'fg') + caja(K, 226, 34, 100, 32, 'bici: ?', 'fc'));
    h += K.f(v.b, caja(K, 40, 78, 260, 30, 'bici: 30 − 9 − 15 = 6', 'fc', ''));
    h += K.f(v.c, caja(K, 40, 114, 260, 30, 'relativa: 6 ÷ 30 = 0.2', 'fc', ''));
    h += K.f(v.d, caja(K, 40, 150, 260, 30, 'porcentaje: 20 %', 'fo', ''));
    return h + K.f(v.e, K.t(170, 200, 'cada renglón usa el anterior', 's tm'));
  };

  xpDetalla('icf-ma-frecuencias-1', {
    previo: {
      'La parte del total: frecuencia relativa': [['Desde cero: partes de un total',
        mira('Antes de seguir: ¿cómo se nombra una **parte** de algo? Con una fracción, un decimal o un porcentaje.', partes, { k: 0, a: 0, f: 0, d: 0, p: 0, t: 0 }, 194, [
          ['Hay 20 cuadros iguales y pinto 5 de ellos.', { k: 5, a: 1 }],
          ['La fracción dice cuántos pinté, sobre cuántos hay: 5 de 20.', { f: 1 }, '$\\tfrac{5}{20}$'],
          ['Si hago la división 5 entre 20, obtengo el decimal 0.25.', { d: 1 }, '$5 \\div 20 = 0.25$'],
          ['El signo % se lee «por ciento»: de cada cien. 0.25 es 25 %.', { p: 1 }, '$0.25 = 25\\,\\%$'],
          ['Las tres formas dicen lo mismo: la cuarta parte.', { t: 1 }],
        ], 'Parte ÷ total da el decimal; multiplicado por 100 es el porcentaje.'),
        casillas('Escribe cada parte como **porcentaje**.', [[T('7 de 10'), '70 %'], [T('1 de 5'), '20 %'], [T('3 de 4'), '75 %']], ['70 %', '20 %', '75 %', '7 %', '15 %', '34 %'],
          'Divide la parte entre el total y piensa cuántos serían de cada cien.', '7 de 10 es 70 %; 1 de 5, 20 %; y 3 de 4, 75 %.')]],
    },
    luego: {
      'Qué es una variable': [['Paso a paso: contar, medir o nombrar',
        mira('Que haya un número **no basta**: pregunta si el número **cuenta**, **mide** o solo **nombra**.', numeros, { c: 0, m: 0, n: 0, r: 0, d: 0 }, 186, [
          ['La cantidad de gatos se cuenta: 0, 1, 2, 3.', { c: 1 }],
          ['El largo de un salón se mide y puede llevar decimales.', { m: 1 }, '$3.7 \\text{ m}$'],
          ['El 47 de una ruta de bus es su nombre: no cuenta nada.', { n: 1 }],
          ['Contar y medir dan cantidades: son variables cuantitativas.', { r: 1, n: 0.4 }],
          ['La que se cuenta se llama discreta; la que se mide, continua.', { d: 1 }],
        ], 'Prueba: si sumar o promediar las respuestas tiene sentido, es cuantitativa.'),
        casillas('¿Qué hace el número o la respuesta en cada caso?', [[T('goles de un partido'), 'se cuenta'], [T('lo que dura una canción'), 'se mide'], [T('número en la camiseta'), 'solo nombra']], ['solo nombra', 'se cuenta', 'se mide', 'se reparte'],
          'Pregúntate si tendría sentido sumar dos de esas respuestas.', 'Los goles se cuentan, la duración se mide y la camiseta solo identifica.')]],
      'Contar: frecuencia absoluta': [['Paso a paso: apilar respuestas',
        mira('Para contar sin perderte, **apila**: cada respuesta de la lista sube un cuadro a su columna.', columnas, { k: 0, t: 0 }, 196, [
          ['Doce personas dijeron cómo llegan al trabajo.', {}],
          ['Tomo las primeras cuatro y cada una sube su columna.', { k: 4 }],
          ['Marco las que ya usé para no contarlas dos veces.', { k: 8 }],
          ['Al acabar la lista, las columnas muestran las frecuencias.', { k: 12 }],
          ['Compruebo: las tres alturas suman las 12 respuestas.', { t: 1 }, '$6 + 4 + 2 = 12$'],
        ], 'Una respuesta, un cuadro. Al final las columnas deben sumar el total de datos.'),
        xpHaz('dibujo', 'Respuestas: rojo, verde, rojo, azul, verde, rojo, azul, rojo, rojo. Sube cada columna.', { dib: (v, K) => rayas(K, 50, 310, 150, 18, 6, 1) + barras(K, [v.a, v.b, v.c], { base: 150, u: 18, x0: 100, paso: 80, w: 48, nombres: ['rojo', 'verde', 'azul'], cls: i => ['fa', 'fg', 'ff'][i] }),
          v: { a: 0, b: 0, c: 0 }, metas: { a: 5, b: 2, c: 2 }, alto: 180, manijas: [man('a', 100, 150, 18, 6), man('b', 180, 150, 18, 6), man('c', 260, 150, 18, 6)], pista: 'Cuenta un color cada vez. Las tres columnas deben sumar nueve.' },
          'Rojo 5, verde 2 y azul 2: suman 9.')]],
      'La parte del total: frecuencia relativa': [['Paso a paso: la tabla completa',
        mira('Una **tabla de frecuencias** reúne cada respuesta, su cantidad y su parte. Completemos una.', tablaBebida, { a: 0, b: 0, c: 0, d: 0 }, 196, [
          ['A 25 personas se les preguntó su bebida; faltan datos.', {}],
          ['Para la relativa del agua divido su cantidad entre 25.', { a: 1 }, '$11 \\div 25 = 44\\,\\%$'],
          ['Para la cantidad de avena saco el 20 % de 25.', { b: 1 }, '$0.20 \\cdot 25 = 5$'],
          ['La leche es lo que falta para llegar al total.', { c: 1 }, '$25 - 11 - 5 = 9$'],
          ['Y su relativa se calcula igual que las otras.', { d: 1 }, '$9 \\div 25 = 36\\,\\%$'],
        ], 'Absoluta a relativa: dividir. Relativa a absoluta: multiplicar. La que falta: restar del total.'),
        casillas('En 50 respuestas, 27 dijeron «sí» y las demás «no». Completa la tabla.', [[T('relativa de sí'), '54 %'], [T('cantidad de no'), '23'], [T('relativa de no'), '46 %']], ['54 %', '23', '46 %', '27 %', '77', '23 %'],
          'Divide entre el total para la relativa y resta del total para la cantidad que falta.', '27 de 50 es 54 %; quedan 23, que son el 46 %.')],
      ['Paso a paso: la barra del cien',
        mira('La **barra del 100 %** es todo el grupo. Cada respuesta ocupa un pedazo igual a su porcentaje.', barraMusica, { k: 0, u: 0, s: 0, t: 0 }, 192, [
          ['La barra completa representa a las 25 personas.', {}],
          ['Salsa es 4 de 25: ocupa el 16 % del largo.', { k: 1 }, '$4 \\div 25 = 16\\,\\%$'],
          ['Cumbia y rock siguen, uno a continuación del otro.', { k: 3 }],
          ['El primer corte queda donde termina la salsa.', { u: 1 }],
          ['El segundo no es 44: se suma salsa más cumbia.', { s: 1, t: 1 }, '$16 + 44 = 60$'],
        ], 'Cada corte se pone en la suma de los porcentajes que quedan a su izquierda.'),
        xpHaz('dibujo', 'De 20 personas, 3 toman té, 12 café y 5 agua. Pon los dos cortes, en ese orden.', { dib: (v, K) => K.t(170, 26, 'té · café · agua', 's') + cien(K, 66, [v.a, Math.max(0, v.b - v.a), 100 - v.b], {}) + [0, 50, 100].map(n => K.t(20 + 3 * n, 118, `${n} %`, 's tm')).join(''),
          v: { a: 40, b: 50 }, metas: { a: 15, b: 75 }, alto: 232, manijas: [{ k: 'a', min: 0, max: 100, paso: 5, et: 'primer corte (%)' }, { k: 'b', min: 0, max: 100, paso: 5, et: 'segundo corte (%)' }], pista: 'Halla el porcentaje de té; para el segundo corte súmale el de café.' },
          'Té es 15 % y café 60 %: los cortes van en 15 y en 75.')],
      ['Paso a paso: hallar el total',
        mira('A veces se conoce una **parte y su porcentaje**, y falta saber **cuántos** son en total.', todo, { k: 0, n: 0, a: 0, b: 0, t: 0 }, 192, [
          ['Sé que 6 personas son el 30 % de las encuestadas.', {}],
          ['Parto la barra en diez pedazos de 10 % cada uno.', { k: 3, a: 1 }],
          ['Tres pedazos guardan 6 personas: cada uno guarda 2.', { n: 3, b: 1 }, '$6 \\div 3 = 2$'],
          ['Todos los pedazos guardan lo mismo, también los que faltan.', { k: 10, n: 10 }],
          ['El total son diez pedazos de 2: 20 personas.', { t: 1 }, '$10 \\cdot 2 = 20$'],
        ], 'Halla cuánto vale un pedazo pequeño del porcentaje y multiplícalo hasta llegar al 100 %.'),
        casillas('Halla el **total** en cada caso.', [[T('5 son el 10 %'), '50'], [T('7 son el 20 %'), '35'], [T('12 son el 40 %'), '30']], ['50', '35', '30', '70', '15', '48'],
          'Averigua cuánto es el 10 % o el 20 % y repítelo hasta completar cien.', 'Totales: 50, 35 y 30.')]],
      'Sumar hacia adelante: frecuencia acumulada': [['Paso a paso: la escalera',
        mira('Los acumulados forman una **escalera**: cada escalón es el anterior **más** su propia fila.', escalera, { k: 0, t: 0 }, 200, [
          ['La tabla cuenta cuántas veces por semana va la gente al mercado.', {}],
          ['El primer escalón es solo su fila: 6 personas.', { k: 1 }, '$6$'],
          ['El segundo guarda esas 6 y le pone 2 encima.', { k: 2, t: 1 }, '$6 + 2 = 8$'],
          ['El tercero arranca en 8 y sube 7.', { k: 3 }, '$8 + 7 = 15$'],
          ['El último llega a 18, que son todas las personas.', { k: 4 }, '$15 + 3 = 18$'],
        ], 'Un acumulado nunca baja. El último es el total.'),
        xpHaz('dibujo', 'Las filas tienen 2, 5 y 4 datos. Sube los tres escalones acumulados.', { dib: (v, K) => rayas(K, 50, 310, 160, 11, 12, 2) + barras(K, [v.a, v.b, v.c], { base: 160, u: 11, x0: 100, paso: 80, w: 48, nombres: ['fila 1', 'fila 2', 'fila 3'], num: i => [v.a, v.b, v.c][i] }),
          v: { a: 0, b: 0, c: 0 }, metas: { a: 2, b: 7, c: 11 }, alto: 190, manijas: [man('a', 100, 160, 11, 12), man('b', 180, 160, 11, 12), man('c', 260, 160, 11, 12)], pista: 'Cada escalón suma su fila a lo que ya tenía el de antes.' },
          'Escalones de 2, 7 y 11.')],
      ['Paso a paso: preguntar a la acumulada',
        mira('Las palabras importan: **como máximo**, **más de**, **exactamente** y **al menos** piden pedazos distintos.', motos, { q: 0 }, 196, [
          ['Abajo está la acumulada: cuenta desde 0 hasta cada columna.', {}],
          ['«Como máximo 1» es hasta 1: se lee directo.', { q: 1 }],
          ['«Más de 1» es lo que queda después: se resta del total.', { q: 2 }, '$25 - 15 = 10$'],
          ['«Exactamente 1» es una sola columna: se restan dos acumulados.', { q: 3 }, '$15 - 7 = 8$'],
          ['«Al menos 1» es 1 o más: se quita solo la de 0.', { q: 4 }, '$25 - 7 = 18$'],
        ], 'Como máximo: hasta ahí. Más de: lo que sobra. Exactamente: una resta. Al menos: incluye ese valor.'),
        casillas('Para los valores 0, 1 y 2 los acumulados son 5, 13 y 21. Completa.', [[T('más de 0'), '16'], [T('exactamente 2'), '8'], [T('menos de 2'), '13']], ['16', '8', '13', '5', '21', '18'],
          'Decide qué columnas entran en cada frase antes de restar.', 'Más de 0: $21 - 5 = 16$. Exactamente 2: $21 - 13 = 8$. Menos de 2: 13.')]],
      'Más difícil: completar lo que falta': [['Paso a paso: escribir la solución',
        mira('Una **solución** se escribe en renglones: cada uno halla un dato y lo usa el siguiente.', bus, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 210, [
          ['De 30 estudiantes, 9 van en bus, 15 a pie y el resto en bici.', { a: 1 }],
          ['Primero la frecuencia que falta, restando del total.', { b: 1 }, '$30 - 9 - 15 = 6$'],
          ['Luego su frecuencia relativa, dividiendo entre el total.', { c: 1 }, '$6 \\div 30 = 0.2$'],
          ['Por último se escribe como porcentaje.', { d: 1 }, '$0.2 = 20\\,\\%$'],
          ['Revisa que cada renglón use un número que ya conoces.', { e: 1 }],
        ], 'Cantidad que falta, luego dividir entre el total, luego pasar a porcentaje.'),
        casillas('De 20 frutas, 7 son peras, 8 son mangos y el resto, limas.', [[T('limas'), '5'], [T('relativa de las limas'), '0.25'], [T('en porcentaje'), '25 %']], ['5', '0.25', '25 %', '0.5', '5 %', '15'],
          'Resta del total, divide entre 20 y pasa a porcentaje.', 'Son 5 limas: $5 \\div 20 = 0.25 = 25\\,\\%$.')],
      ['Errores comunes con las frecuencias',
        mira('Cuatro **errores comunes**. Míralos despacio para no caer en ellos.', errores, { f1: 0, f2: 0, f3: 0, f4: 0, m1: '7 de 50 es 7 %', b1: '7 de 50 es 14 %', m2: 'relativa: 50 ÷ 10', b2: 'relativa: 10 ÷ 50', m3: 'acumular colores', b3: 'acumular con orden', m4: 'último: 12 de 9', b4: 'último: el total' }, 200, [
          ['La cantidad no es el porcentaje: primero se divide.', { f1: 1 }, '$7 \\div 50 = 14\\,\\%$'],
          ['Se divide la parte entre el total, no al revés.', { f2: 1 }],
          ['Los colores no tienen orden: acumularlos no dice nada.', { f3: 1 }],
          ['Ningún acumulado puede pasar del total de datos.', { f4: 1 }],
          ['Revisa siempre: sumas igual al total y partes que dan 100 %.', { f1: 0.4, f2: 0.4 }],
        ], 'Parte entre total, acumular solo con orden y el último acumulado igual al total.'),
        casillas('En 9 días llovió 3. Los otros no. Completa con cuidado.', [[T('días sin lluvia'), '6'], [T('acumulado al final'), '9'], [T('la parte con lluvia'), '3/9']], ['6', '9', '3/9', '12', '9/3', '3 %'],
          'La parte se escribe con lo que cuentas arriba y el total abajo.', 'Sin lluvia 6, en total 9 días, y la parte con lluvia es 3 de 9.')]],
    },
    practica: {
      'Paso a paso: contar, medir o nombrar': ['fr-cuantitativas'], 'Paso a paso: apilar respuestas': ['fr-apila'], 'Paso a paso: la tabla completa': ['fr-tabla'],
      'Paso a paso: la barra del cien': ['fr-corta'], 'Paso a paso: hallar el total': ['fr-muestra'], 'Paso a paso: escribir la solución': ['completa-solucion'], 'Errores comunes con las frecuencias': ['caza-error'],
    },
  });

  // ============================================================================================ 2 · histogramas y líneas
  const borde = (v, K) => {
    const X = n => 30 + (n - 55) * 14;
    let h = K.l(16, 92, 324, 92, 'lm');
    for (let n = 55; n <= 75; n += 5) h += K.l(X(n), 86, X(n), 98, 'lm') + K.t(X(n), 116, n, 's');
    h += K.f(v.t, K.r(X(60), 58, X(70) - X(60), 18, 'fa', 4) + K.t(X(65), 44, '[60, 70)', 'ta'));
    h += K.f(v.a, K.c(X(59), 92, 6, 'fF') + K.t(X(59), 140, '59 no', 's tf'));
    h += K.f(v.b, K.c(X(60), 92, 6, 'fo') + K.t(X(60) + 8, 160, '60 sí', 's to'));
    h += K.f(v.c, K.c(X(65), 92, 6, 'fo') + K.t(X(65), 140, '65 sí', 's to'));
    return h + K.f(v.d, K.c(X(70), 92, 6, 'fF') + K.t(X(70), 160, '70 no', 's tf'));
  };
  const EDAD = ['21', '34', '27', '40', '38', '22', '29', '31', '45', '26'];
  const armar = (v, K) => {
    const k = R(v.k), grupo = n => (n < 30 ? 0 : n < 40 ? 1 : 2);
    const alt = [0, 1, 2].map(g => EDAD.filter((d, i) => grupo(+d) === g && g < k).length);
    return chips(K, EDAD, 4, 10, 29, i => (grupo(+EDAD[i]) === k - 1 ? 'fg' : 'fc')) + rayas(K, 50, 310, 170, 20, 5, 1) + histo(K, alt, { x0: 62, w: 80, base: 170, u: 20, desde: 20, ancho: 10 }) + K.f(v.t, K.t(250, 66, '5 + 3 + 2 = 10', 'to'));
  };
  const PTS = [2, 3, 7, 9, 12, 13, 14, 18, 21, 26];
  const probar = (v, K) => {
    const w = [5, 10, 15][R(v.w)], n = 30 / w, c = Array.from({ length: n }, (_, i) => PTS.filter(d => d >= i * w && d < (i + 1) * w).length), X = d => 26 + d * 9.6;
    let h = K.t(170, 16, `ancho ${w}`, 'ta') + K.l(16, 160, 324, 160, 'lm');
    for (let d = 0; d <= 30; d += 5) h += K.t(X(d), 192, d, 's tm');
    h += PTS.map(d => K.c(X(d) + 2, 172, 3.2, 'fG')).join('');
    h += c.map((q, i) => K.r(X(i * w) + 1, 150 - q * 14, w * 9.6 - 2, q * 14, q === Math.max(...c) ? 'fg' : 'fa', 2) + K.t(X(i * w + w / 2), 145 - q * 14, q, 's')).join('');
    return h + K.f(v.m, K.t(170, 34, `el más lleno tiene ${Math.max(...c)}`, 's tg'));
  };
  const puntos = (v, K) => {
    const X = i => 70 + i * 60, Y = n => 160 - n * 3;
    let h = K.l(46, 160, 320, 160, 'lm') + K.l(46, 20, 46, 160, 'lm');
    for (let n = 10; n <= 40; n += 10) h += K.f(v.y, K.l(46, Y(n), 320, Y(n), 'ls') + K.t(38, Y(n) + 4, n, 's tm', 'end'));
    h += [1, 2, 3, 4, 5].map((d, i) => K.f(v.x, K.t(X(i), 180, d, 's'))).join('') + K.f(v.x, K.t(180, 198, 'día', 's tm')) + K.f(v.y, K.t(16, 14, 'clientes', 's tm', 'start'));
    h += K.f(v.g, K.l(X(2), 160, X(2), Y(30), 'lg d') + K.l(46, Y(30), X(2), Y(30), 'lg d'));
    return h + K.f(v.p, K.c(X(2), Y(30), 6, 'fG') + K.t(X(2) + 54, Y(30) - 10, 'día 3: 30', 's tg'));
  };
  const serie = (v, K) => {
    const vals = [40, 20, 30, 10], X = i => 110 + i * 62, Y = n => 176 - n * 2.5;
    let h = tabla(K, [60, 110, 172, 234, 296], 18, [['día', 1, 2, 3, 4], ['panes', ...vals]], 24, (r, c) => (c === R(v.k) && c ? 'fg' : ''));
    return h + rayas(K, 74, 320, 176, 2.5, 40, 10) + linea(K, vals, X, Y, { hasta: v.k, num: false }) + [1, 2, 3, 4].map((d, i) => K.t(X(i), 194, d, 's tm')).join('');
  };
  const subida = (v, K) => {
    const vals = [12, 9, 14, 18, 17, 20], X = i => 40 + i * 52, Y = n => 150 - (n - 5) * 7;
    let h = K.l(20, 160, 320, 160, 'lm') + linea(K, vals, X, Y, {}) + vals.map((_, i) => K.t(X(i), 178, i + 1, 's tm')).join('');
    h += K.f(v.a, K.pl([[X(1), Y(9)], [X(2), Y(14)]], 'lg gr') + K.t(X(1), Y(9) + 18, 'empieza', 's tg'));
    h += K.f(v.b, K.pl([[X(2), Y(14)], [X(3), Y(18)]], 'lg gr'));
    h += K.f(v.c, K.pl([[X(3), Y(18)], [X(4), Y(17)]], 'lf gr') + K.t(X(4), Y(17) + 22, 'cae', 's tf'));
    return h + K.f(v.d, K.l(X(1), 192, X(3), 192, 'lo gr') + K.t(X(2), 207, 'sin parar: 2 a 4', 's to'));
  };
  const formas = (v, K) => {
    const vals = [30, 26, 26, 31, 22], X = i => 50 + i * 60, Y = n => 150 - (n - 15) * 6, q = R(v.q);
    let h = K.l(20, 160, 320, 160, 'lm') + linea(K, vals, X, Y, {}) + vals.map((_, i) => K.t(X(i), 178, i + 1, 's tm')).join('');
    if (q) h += K.pl([[X(q - 1), Y(vals[q - 1])], [X(q), Y(vals[q])]], vals[q] < vals[q - 1] ? 'lf gr' : vals[q] > vals[q - 1] ? 'lo gr' : 'lg gr');
    return h + K.t(170, 200, ['mira un tramo a la vez', '1 a 2: baja', '2 a 3: igual', '3 a 4: sube', '4 a 5: baja'][q] || '', 'ta');
  };
  const vuelta = (v, K) => {
    let h = rayas(K, 40, 190, 164, 16, 8, 1) + histo(K, [5, 8, 2], { x0: 46, w: 46, base: 164, u: 16, desde: 0, ancho: 20, cls: i => (R(v.f) === i + 1 ? 'fg' : 'fa') });
    h += K.t(270, 24, 'tramo y datos', 's tm');
    ['[0, 20): 5', '[20, 40): 8', '[40, 60): 2'].forEach((t, i) => { h += K.f(clip(v.k - i), caja(K, 214, 36 + i * 34, 112, 28, t, R(v.f) === i + 1 ? 'fg' : 'fc')); });
    return h + K.f(v.t, caja(K, 214, 146, 112, 28, 'total: 15', 'fo')) + K.f(v.u, K.t(170, 206, '20 min o más: 8 + 2 = 10', 'ta'));
  };
  const escrito = (v, K) => {
    let h = K.f(v.a, K.t(170, 20, '40 personas y tres tramos', 'b ta') + caja(K, 14, 34, 100, 32, '[0, 5): 14', 'fa') + caja(K, 120, 34, 100, 32, '[5, 10): 16', 'fg') + caja(K, 226, 34, 100, 32, '[10, 15): ?', 'fc'));
    h += K.f(v.b, caja(K, 30, 78, 280, 30, 'último: 40 − 14 − 16 = 10', 'fc', ''));
    h += K.f(v.c, caja(K, 30, 114, 280, 30, 'menos de 10: 14 + 16 = 30', 'fc', ''));
    h += K.f(v.d, caja(K, 30, 150, 280, 30, 'su parte: 30 ÷ 40 = 75 %', 'fo', ''));
    return h + K.f(v.e, K.t(170, 200, 'cada tramo mide 5', 's tm'));
  };

  xpDetalla('icf-ma-frecuencias-2', {
    luego: {
      'Intervalos: agrupar medidas': [['Paso a paso: los bordes',
        mira('El error está en los **bordes**. Revisemos despacio quién entra en **[60, 70)**.', borde, { t: 0, a: 0, b: 0, c: 0, d: 0 }, 172, [
          ['El intervalo va desde 60 hasta antes de 70.', { t: 1 }, '$[60, 70)$'],
          ['59 es menor que 60: queda por fuera.', { a: 1 }],
          ['60 está en el borde del corchete: entra.', { b: 1 }],
          ['65 está entre los dos bordes: entra sin duda.', { c: 1 }],
          ['70 está junto al paréntesis: pasa al intervalo siguiente.', { d: 1 }, '$[70, 80)$'],
        ], 'Entra el número igual al borde del corchete y todos los mayores que sean menores que el otro borde.'),
        xpHaz('fichas', 'Para el intervalo [5, 15), reparte los cuatro números.', { slots: [{ x: 87, y: 52, w: 158, h: 60, n: 2, et: 'entra' }, { x: 253, y: 52, w: 158, h: 60, n: 2, et: 'no entra' }], fichas: ['5', '15', '14', '4'], meta: [['5', '14'], ['15', '4']], alto: 104, pista: 'El borde del corchete entra y el del paréntesis no.' },
          'Entran 5 y 14. Quedan fuera 4 y 15.')]],
      'El histograma': [['Paso a paso: armar el histograma',
        mira('Para armarlo, toma **un intervalo a la vez**, busca sus datos en la lista y sube su barra.', armar, { k: 0, t: 0 }, 196, [
          ['Estas son las edades de 10 personas de un coro.', {}],
          ['De 20 a menos de 30 hay cinco edades.', { k: 1 }, '$21, 27, 22, 29, 26$'],
          ['De 30 a menos de 40 aparecen tres.', { k: 2 }, '$34, 38, 31$'],
          ['De 40 a menos de 50 quedan dos.', { k: 3 }, '$40, 45$'],
          ['Las barras suman las 10 personas: no se perdió ningún dato.', { t: 1 }],
        ], 'Cada dato va a un solo tramo; al final las alturas suman la cantidad de datos.'),
        xpHaz('dibujo', 'Datos: 2, 7, 12, 4, 15, 10, 8 y 11. Sube la barra de cada tramo de 5.', { dib: (v, K) => rayas(K, 40, 310, 150, 22, 5, 1) + histo(K, [v.a, v.b, v.c, v.d], { x0: 48, w: 64, base: 150, u: 22, ancho: 5 }),
          v: { a: 0, b: 0, c: 0, d: 0 }, metas: { a: 2, b: 2, c: 3, d: 1 }, alto: 182, manijas: ['a', 'b', 'c', 'd'].map((k, i) => man(k, 80 + i * 64, 150, 22, 5)), pista: 'Busca en la lista los datos de cada tramo; el borde izquierdo entra.' },
          'Las barras miden 2, 2, 3 y 1.')]],
      'Cambiar el ancho': [['Paso a paso: escoger el ancho',
        mira('Probemos **tres anchos** con los mismos 10 datos y miremos el intervalo **más lleno**.', probar, { w: 0, m: 0 }, 200, [
          ['Cada punto de abajo es un dato entre 0 y 30.', {}],
          ['Con ancho 5, el tramo más lleno reúne 3 datos.', { m: 1 }],
          ['Con ancho 10 cada tramo abarca más: el más lleno tiene 4.', { w: 1 }],
          ['Con ancho 15 quedan dos tramos y uno junta 7.', { w: 2 }],
          ['Para lograr una cantidad exacta se prueba cada ancho y se cuenta.', { w: 1.01 }],
        ], 'Entre más ancho el tramo, más datos puede reunir. Se comprueba contando.'),
        xpHaz('dibujo', 'Datos: 1, 2, 4, 7, 8, 9, 10, 14, 17 y 22. Deja el tramo más lleno con 4.', { dib: (v, K) => { const w = [3, 6, 12][R(v.w)], X = d => 26 + d * 12; let h = K.t(170, 20, `ancho ${w}`, 'ta') + K.l(16, 90, 324, 90, 'lm'); for (let d = 0; d <= 24; d += w) h += K.l(X(d), 40, X(d), 98, 'lm d'); h += [0, 6, 12, 18, 24].map(d => K.t(X(d), 118, d, 's tm')).join(''); return h + [1, 2, 4, 7, 8, 9, 10, 14, 17, 22].map(d => K.c(X(d) + 2, 80, 3.5, 'fG')).join(''); },
          v: { w: 0 }, metas: { w: 1 }, alto: 180, manijas: [{ k: 'w', min: 0, max: 2, paso: 1, et: 'ancho: 3, 6 o 12' }], pista: 'Cuenta los puntos que quedan entre dos cortes vecinos.' },
          'Con ancho 6, el tramo de 6 a menos de 12 reúne 4 datos.')],
      ['Desde cero: puntos en el tiempo',
        mira('En una gráfica de líneas cada **punto** une dos cosas: **cuándo** (abajo) y **cuánto** (arriba).', puntos, { x: 0, y: 0, g: 0, p: 0 }, 206, [
          ['La línea acostada marca el tiempo: aquí, los días.', { x: 1 }],
          ['La línea parada marca la cantidad: aquí, los clientes.', { y: 1 }],
          ['Para el día 3 subo desde su marca.', { g: 1 }],
          ['Me detengo a la altura de 30: ahí va el punto.', { p: 1 }],
          ['Leer es el camino contrario: del punto a cada eje.', { g: 0.4 }],
        ], 'Un punto dice un momento y una cantidad: se ubica con los dos ejes.'),
        xpHaz('dibujo', 'El día 4 llegaron 15 clientes. Mueve el punto a su **día** y a su **altura**.', { dib: (v, K) => { const X = d => 70 + (d - 1) * 60, Y = n => 110 - n * 2.2; let h = K.l(46, 110, 320, 110, 'lm') + K.l(46, 14, 46, 110, 'lm'); for (let n = 10; n <= 40; n += 10) h += K.l(46, Y(n), 320, Y(n), 'ls') + K.t(38, Y(n) + 4, n, 's tm', 'end'); for (let d = 1; d <= 5; d++) h += K.t(X(d), 128, d, 's'); return h + K.c(X(v.d), Y(v.n), 6, 'fG') + K.l(X(v.d), 110, X(v.d), Y(v.n), 'lg d'); },
          v: { d: 1, n: 35 }, metas: { d: 4, n: 15 }, alto: 232, manijas: [{ k: 'd', min: 1, max: 5, paso: 1, et: 'día' }, { k: 'n', min: 0, max: 40, paso: 5, et: 'clientes' }], pista: 'Abajo se escoge cuándo ocurrió; a la izquierda se lee cuántos fueron.' },
          'El punto queda sobre el día 4, a la altura de 15.')]],
      'La gráfica de líneas': [['Paso a paso: dibujar la serie',
        mira('Para dibujar una serie se pone **un punto por cada dato** de la tabla, en orden, y se unen.', serie, { k: 0 }, 200, [
          ['La tabla anota los panes que sobraron en cuatro días.', {}],
          ['Día 1: subo hasta 40 y pongo el punto.', { k: 1 }],
          ['Día 2: ahora el punto queda en 20, más abajo.', { k: 2 }],
          ['Día 3: sube hasta 30 y lo uno con el anterior.', { k: 3 }],
          ['Día 4: baja a 10 y la serie queda completa.', { k: 4 }],
        ], 'Un dato, un punto; se unen en el orden del tiempo.'),
        xpHaz('dibujo', 'Dibuja la serie 25, 15 y 35: sube cada punto.', { dib: (v, K) => rayas(K, 60, 310, 160, 3, 40, 10) + linea(K, [v.a, v.b, v.c], i => 100 + i * 90, n => 160 - n * 3, { num: false }) + [1, 2, 3].map((d, i) => K.t(100 + i * 90, 180, d, 's tm')).join(''),
          v: { a: 0, b: 0, c: 0 }, metas: { a: 25, b: 15, c: 35 }, alto: 192, manijas: ['a', 'b', 'c'].map((k, i) => man(k, 100 + i * 90, 160, 3, 40, 5)), pista: 'Las rayas van de 10 en 10: el 5 queda a medio camino.' },
          'Los puntos quedan en 25, 15 y 35.')],
      ['Paso a paso: encerrar una subida',
        mira('**Subir sin parar** significa que cada punto queda **más alto** que el anterior. Busquemos ese tramo.', subida, { a: 0, b: 0, c: 0, d: 0 }, 214, [
          ['La línea sube y baja a lo largo de seis días.', {}],
          ['Después del día 2 empieza a subir.', { a: 1 }],
          ['Sigue subiendo hasta el día 4.', { b: 1 }],
          ['Del 4 al 5 cae: allí se acaba la racha.', { c: 1 }],
          ['La subida más larga sin parar va del día 2 al 4.', { d: 1 }],
        ], 'La racha llega hasta el último punto antes de que la línea deje de subir.'),
        xpHaz('dibujo', 'Encierra el tramo más largo en que la línea sube sin parar.', { dib: (v, K) => { const vals = [25, 28, 33, 30, 26, 29], X = i => 45 + i * 50, Y = n => 120 - (n - 20) * 6; return K.l(20, 130, 320, 130, 'lm') + linea(K, vals, X, Y, {}) + vals.map((_, i) => K.t(X(i), 148, i + 1, 's tm')).join('') + K.l(X(v.a), 165, X(v.b), 165, 'lg gr') + K.t(170, 13, `de ${R(v.a) + 1} a ${R(v.b) + 1}`, 's tg'); },
          v: { a: 3, b: 4 }, metas: { a: 0, b: 2 }, alto: 250, manijas: [{ k: 'a', min: 0, max: 5, paso: 1, et: 'desde el día', rot: v => `${R(v.a) + 1}` }, { k: 'b', min: 0, max: 5, paso: 1, et: 'hasta el día', rot: v => `${R(v.b) + 1}` }], pista: 'Cuenta cuántos pasos seguidos hacia arriba tiene cada racha.' },
          'Sube dos pasos seguidos: del día 1 al día 3.')],
      ['Paso a paso: subir, bajar o seguir',
        mira('Un **tramo** es el pedazo entre dos puntos vecinos. Puede subir, bajar o quedar **plano**.', formas, { q: 0 }, 210, [
          ['Cinco puntos forman cuatro tramos.', {}],
          ['El primero termina más abajo de donde empieza: baja.', { q: 1 }, '$30 \\to 26$'],
          ['El segundo va de 26 a 26: ni sube ni baja.', { q: 2 }, '$26 \\to 26$'],
          ['El tercero termina más arriba: sube.', { q: 3 }, '$26 \\to 31$'],
          ['El cuarto vuelve a bajar, y con más fuerza.', { q: 4 }, '$31 \\to 22$'],
        ], 'Compara el final del tramo con su comienzo; si son iguales, no cambió.'),
        casillas('Una serie vale 8, 8, 5 y 9. ¿Qué hace cada tramo?', [[T('de 8 a 8'), 'plano'], [T('de 8 a 5'), 'baja'], [T('de 5 a 9'), 'sube']], ['plano', 'baja', 'sube', 'salta'],
          'Mira si el segundo número es mayor, menor o igual.', 'Plano, baja y sube.')]],
      'Más difícil: lo que el histograma calla': [['Paso a paso: volver a la tabla',
        mira('De un histograma se puede **reconstruir la tabla**: cada barra es un renglón.', vuelta, { f: 0, k: 0, t: 0, u: 0 }, 214, [
          ['Los tramos miden 20 minutos y las barras tienen su altura.', {}],
          ['La primera barra llega a 5: primer renglón.', { f: 1, k: 1 }],
          ['La segunda llega a 8 y la tercera a 2.', { f: 2, k: 3 }],
          ['El total es la suma de las alturas.', { f: 0, t: 1 }, '$5 + 8 + 2 = 15$'],
          ['Una pregunta como «20 o más» suma las barras que sirven.', { u: 1 }, '$8 + 2 = 10$'],
        ], 'Altura es frecuencia; el total y las preguntas salen sumando barras completas.'),
        casillas('Un histograma tiene barras de 3, 9 y 6 en [0, 5), [5, 10) y [10, 15).', [[T('total'), '18'], [T('menos de 10'), '12'], [T('5 o más'), '15']], ['18', '12', '15', '9', '14', '30'],
          'Decide qué barras cumplen y suma solo esas.', 'Total 18; menos de 10 son 12; de 5 en adelante son 15.')],
      ['Paso a paso: escribir lo hallado',
        mira('Resolver es encadenar: lo que **falta**, lo que se **junta** y qué **parte** representa.', escrito, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 210, [
          ['De 40 personas se conocen dos barras.', { a: 1 }],
          ['La tercera es lo que falta para el total.', { b: 1 }, '$40 - 14 - 16 = 10$'],
          ['«Menos de 10» junta los dos primeros tramos.', { c: 1 }, '$14 + 16 = 30$'],
          ['Su parte se halla dividiendo entre las 40.', { d: 1 }, '$30 \\div 40 = 75\\,\\%$'],
          ['Y el ancho es la resta de dos bordes vecinos.', { e: 1 }, '$10 - 5 = 5$'],
        ], 'Restar para completar, sumar para juntar y dividir para hallar la parte.'),
        casillas('Son 20 datos: 6 en [0, 4), 9 en [4, 8) y el resto en [8, 12).', [[T('el resto'), '5'], [T('de 4 o más'), '14'], [T('ancho del tramo'), '4']], ['5', '14', '4', '15', '8', '12'],
          'Primero completa la tabla; luego suma lo que se pide.', 'El resto son 5; de 4 o más, $9 + 5 = 14$; y el ancho es 4.')],
      ['Errores comunes con intervalos',
        mira('Cuatro **errores comunes** al leer intervalos y gráficas.', errores, { f1: 0, f2: 0, f3: 0, f4: 0, m1: '30 en [20, 30)', b1: '30 en [30, 40)', m2: 'barras separadas', b2: 'barras pegadas', m3: 'sumar los bordes', b3: 'sumar alturas', m4: 'dato exacto: sí', b4: 'solo su tramo' }, 200, [
          ['El borde del paréntesis nunca entra en ese tramo.', { f1: 1 }],
          ['En un histograma no se dejan huecos entre tramos seguidos.', { f2: 1 }],
          ['Los números de abajo son bordes; los datos se cuentan arriba.', { f3: 1 }],
          ['Una barra no revela cuánto vale cada dato.', { f4: 1 }],
          ['Antes de responder, señala qué barras usa la pregunta.', { f1: 0.4, f2: 0.4 }],
        ], 'Cuida el borde, pega las barras, suma alturas y no inventes datos exactos.'),
        casillas('Completa sin caer en los errores.', [[T('tramo que recibe el 8'), '[8, 10)'], [T('alturas 4 y 3: total'), '7'], [T('hueco entre barras'), 'ninguno']], ['[8, 10)', '7', 'ninguno', '[6, 8)', '14', 'uno'],
          'El número del borde va con su corchete y el total sale de las alturas.', 'El 8 abre [8, 10); son 7 datos y no hay huecos.')]],
    },
    practica: {
      'Paso a paso: los bordes': ['fr-intervalo'], 'Paso a paso: armar el histograma': ['fr-histograma'], 'Paso a paso: escoger el ancho': ['fr-ancho'],
      'Paso a paso: dibujar la serie': ['fr-linea'], 'Paso a paso: encerrar una subida': ['fr-corchete'], 'Paso a paso: escribir lo hallado': ['completa-solucion'], 'Errores comunes con intervalos': ['caza-error'],
    },
  });

  // ============================================================================================ 3 · escoger y comparar gráficas
  const decidir = (v, K) => {
    const q = R(v.q), op = [['¿cambia con el tiempo?', 'líneas'], ['¿son partes de un todo?', 'circular'], ['¿son medidas en tramos?', 'histograma'], ['¿comparo categorías?', 'barras']];
    let h = K.t(170, 18, 'cuatro preguntas para decidir', 's tm');
    op.forEach(([p, g], i) => { const y = 30 + i * 40; h += caja(K, 14, y, 196, 32, p, q === i + 1 ? 'fg' : 'fc') + K.f(clip(v.k - i), K.ar(214, y + 16, 236, y + 16, 'lm') + caja(K, 240, y, 86, 32, g, 'fa')); });
    return h + K.f(v.t, K.t(170, 206, 'la pregunta escoge la figura', 's to'));
  };
  const pasar = (v, K) => {
    let h = K.t(90, 20, 'curso rojo', 's ta') + K.t(250, 20, 'curso azul', 's tg') + K.t(90, 42, '28 de 80', 'b') + K.t(250, 42, '18 de 25', 'b');
    h += K.f(v.a, K.t(90, 70, '28 ÷ 80 = 0.35', 's')) + K.f(v.b, K.t(250, 70, '18 ÷ 25 = 0.72', 's'));
    h += K.f(v.c, cien(K, 84, [35, 65], { x0: 20, w: 140, cls: ['fa', 'fc'], rot: i => (i ? '' : '35 %') }) + cien(K, 84, [72, 28], { x0: 180, w: 140, cls: ['fg', 'fc'], rot: i => (i ? '' : '72 %') }));
    h += K.f(v.d, K.t(170, 144, '28 es más que 18…', 's tm'));
    return h + K.f(v.e, K.t(170, 170, 'pero 72 % es más que 35 %', 'to'));
  };
  const puntosP = (v, K) => {
    const X = n => 30 + n * 2.8;
    let h = K.t(30, 20, 'antes: 35 %', 's ta', 'start') + K.r(X(0), 28, X(35) - X(0), 22, 'fa', 4) + K.t(30, 76, 'otro grupo: 72 %', 's tg', 'start') + K.r(X(0), 84, X(72) - X(0), 22, 'fg', 4);
    h += K.f(v.a, K.l(X(35), 28, X(35), 126, 'lm d') + K.l(X(72), 84, X(72), 126, 'lm d'));
    h += K.f(v.b, K.l(X(35), 122, X(35) + (X(72) - X(35)) * clip(v.b), 122, 'lf gr') + K.t(X(53.5), 144, '72 − 35 = 37', 'tf'));
    h += K.f(v.c, K.t(170, 170, '37 puntos porcentuales', 'b to'));
    return h + K.f(v.d, K.t(170, 194, 'no se dice «37 por ciento más»', 's tm'));
  };
  const ejeNuevo = (v, K) => {
    const Y = k => 164 - k * 32;
    let h = K.l(90, 20, 90, 164);
    for (let k = 0; k <= 4; k++) h += K.l(86, Y(k), 300, Y(k), k ? 'ls' : 'lm') + (k % 2 === 0 ? K.t(70, Y(k) + 4, k * 40, '') : K.f(v.h, K.t(70, Y(k) + 4, k * 40, 'to')) + K.f(1 - v.h, K.t(70, Y(k) + 4, '?', 'tg')));
    h += K.f(v.a, K.arc(112, (Y(0) + Y(2)) / 2, 32, 90, -90, 'lg gr') + K.t(176, Y(1) - 6, 'dos saltos: 80', 's tg'));
    h += K.f(v.s, K.t(240, Y(2) - 8, 'cada salto: 40', 's ta'));
    return h + K.f(v.f, K.t(190, 192, '0, 40, 80, 120, 160', 'b to'));
  };
  const apilar = (v, K) => {
    let h = K.t(170, 18, 'curso 1: lee 4, juega 10, dibuja 6', 's') + K.r(20, 34, 300, 34, 'fc', 5);
    h += K.f(v.a, cien(K, 34, [20], { h: 34, rot: () => '20 %' }));
    h += K.f(v.b, K.r(80, 34, 150, 34, 'fg', 3) + K.t(155, 56, '50 %', 's')) + K.f(v.c, K.r(230, 34, 90, 34, 'ff', 3) + K.t(275, 56, '30 %', 's'));
    h += K.f(v.d, K.l(80, 34, 80, 88, 'gr') + K.t(80, 104, 'corte 20', 's ta') + K.l(230, 34, 230, 88, 'gr') + K.t(230, 104, 'corte 70', 's tg'));
    h += K.f(v.e, K.t(170, 128, 'curso 2: 50 % lee, 20 % juega', 's') + cien(K, 140, [50, 20, 30], { h: 30, rot: i => `${[50, 20, 30][i]} %` }));
    return h + K.f(v.e, K.t(170, 194, 'se comparan pedazo a pedazo', 's tm'));
  };
  const pastel = (v, K) => {
    const q = R(v.q), pc = [25, 50, 25];
    let h = K.t(170, 16, 'mercado 20, aseo 10, bus 10', 's');
    for (let i = 0, a = 0; i < 3; a += pc[i], i++) h += K.f(clip(v.k - i), K.sec(96, 106, 66, 90 - (a + pc[i]) * 3.6, 90 - a * 3.6, ['fa', 'fg', 'ff'][[1, 0, 2][i]]));
    h += K.c(96, 106, 66, 'fn');
    const t = ['aseo: 10 de 40', 'mercado: 20 de 40', 'bus: 10 de 40'], g = ['360 ÷ 4 = 90°', '360 ÷ 2 = 180°', '360 ÷ 4 = 90°'];
    for (let i = 0; i < 3; i++) h += K.f(clip(v.k - i), K.t(184, 56 + i * 46, t[i], q === i + 1 ? 's tg' : 's', 'start') + K.t(184, 74 + i * 46, g[i], q === i + 1 ? 's tg' : 's ta', 'start'));
    return h + K.f(v.t, K.t(170, 198, '90 + 180 + 90 = 360', 'to'));
  };
  const mismas = (v, K) => {
    let h = K.t(170, 18, 'tabla: X 5, Y 15, Z 30', 'ta');
    h += K.f(v.a, K.l(16, 130, 116, 130, 'lm') + barras(K, [5, 15, 30], { base: 130, u: 2.6, x0: 36, paso: 30, w: 22, cls: i => ['fa', 'fg', 'ff'][i], nombres: ['X', 'Y', 'Z'], num: i => [5, 15, 30][i] }));
    h += K.f(v.b, K.t(232, 46, 'total 50', 's tm') + K.t(232, 68, 'X 10 %  Y 30 %  Z 60 %', 's'));
    h += K.f(v.c, cien(K, 82, [10, 30, 60], { x0: 140, w: 184, h: 28, rot: i => `${[10, 30, 60][i]}` }));
    h += K.f(v.d, torta(K, 232, 156, 34, [10, 30, 60], {}));
    return h + K.f(v.e, K.t(90, 180, 'mismos datos,', 's to') + K.t(90, 198, 'tres dibujos', 's to'));
  };
  const frases = (v, K) => {
    let h = K.t(20, 18, 'taller A: 40 personas', 's', 'start') + cien(K, 26, [25, 75], { cls: ['fa', 'fc'], rot: i => (i ? '' : '25 %') });
    h += K.t(20, 80, 'taller B: 120 personas', 's', 'start') + cien(K, 88, [15, 85], { cls: ['fg', 'fc'], rot: i => (i ? '' : '15 %') });
    h += K.f(v.a, caja(K, 20, 128, 148, 26, 'A: 10 personas', 'fa')) + K.f(v.b, caja(K, 174, 128, 148, 26, 'B: 18 personas', 'fg'));
    h += K.f(v.c, K.t(170, 176, 'parte mayor en A: cierto', 's to')) + K.f(v.d, K.t(170, 196, 'más personas en A: falso', 's tf'));
    return h;
  };
  const feria = (v, K) => {
    let h = K.f(v.a, caja(K, 20, 14, 144, 34, 'C: 14 de 40', 'fa', '') + caja(K, 176, 14, 144, 34, 'D: 15 de 25', 'fg', ''));
    h += K.f(v.b, caja(K, 40, 62, 260, 30, 'C: 14 ÷ 40 = 35 %', 'fc', ''));
    h += K.f(v.c, caja(K, 40, 98, 260, 30, 'D: 15 ÷ 25 = 60 %', 'fc', ''));
    h += K.f(v.d, caja(K, 40, 134, 260, 30, 'mayor parte: D', 'fc', ''));
    return h + K.f(v.e, caja(K, 40, 170, 260, 30, '60 − 35 = 25 puntos', 'fo', ''));
  };

  xpDetalla('icf-ma-frecuencias-3', {
    luego: {
      'Una pregunta, una gráfica': [['Paso a paso: escoger la gráfica',
        mira('Para escoger, hazle a la información **cuatro preguntas**. La que responda «sí» señala la figura.', decidir, { q: 0, k: 0, t: 0 }, 214, [
          ['Si interesa un cambio a lo largo del tiempo, líneas.', { q: 1, k: 1 }],
          ['Si son pedazos que juntos completan un total, circular.', { q: 2, k: 2 }],
          ['Si son medidas agrupadas en intervalos, histograma.', { q: 3, k: 3 }],
          ['Si se comparan cantidades de categorías, barras.', { q: 4, k: 4 }],
          ['Una misma tabla puede admitir otra figura, pero una se lee mejor.', { q: 0, t: 1 }],
        ], 'Tiempo: líneas. Partes: circular. Tramos de medida: histograma. Categorías: barras.'),
        casillas('Escoge la figura para cada caso.', [[T('peso de una cría cada semana'), 'líneas'], [T('masas en tramos de 10 g'), 'histograma'], [T('pasaje en siete ciudades'), 'barras']], ['barras', 'líneas', 'histograma', 'circular'],
          'Fíjate en si hay tiempo, tramos de medida o categorías.', 'Líneas para el tiempo, histograma para los tramos y barras para las ciudades.')]],
      'Grupos de distinto tamaño': [['Paso a paso: de cantidades a porcentajes',
        mira('Cambiar **cantidades por porcentajes** es medir a los dos grupos con la misma regla: de cada cien.', pasar, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 184, [
          ['Dos cursos dicen cuántos traen botella de agua.', {}],
          ['En el rojo divido 28 entre sus 80 estudiantes.', { a: 1 }, '$28 \\div 80 = 35\\,\\%$'],
          ['En el azul divido 18 entre sus 25.', { b: 1 }, '$18 \\div 25 = 72\\,\\%$'],
          ['Ahora las dos barras miden lo mismo: el 100 %.', { c: 1 }],
          ['El rojo tiene más botellas, pero el azul una parte mayor.', { d: 1, e: 1 }],
        ], 'Cada grupo se divide entre su propio total; luego se comparan los porcentajes.'),
        casillas('En el grupo M, 17 de 50 cantan; en el N, 21 de 25.', [[T('porcentaje de M'), '34 %'], [T('porcentaje de N'), '84 %'], [T('parte mayor'), 'N']], ['34 %', '84 %', 'N', 'M', '17 %', '21 %'],
          'No compares 17 con 21 todavía: primero divide cada uno entre su total.', 'M: $17 \\div 50 = 34\\,\\%$. N: $21 \\div 25 = 84\\,\\%$.')],
      ['Paso a paso: puntos porcentuales',
        mira('La resta de dos porcentajes se mide en **puntos porcentuales**.', puntosP, { a: 0, b: 0, c: 0, d: 0 }, 204, [
          ['Un grupo llega a 35 % y el otro a 72 %.', {}],
          ['Marco dónde termina cada porcentaje.', { a: 1 }],
          ['La distancia entre las marcas sale restando.', { b: 1 }, '$72 - 35 = 37$'],
          ['Se dice que hay 37 puntos porcentuales de diferencia.', { c: 1 }],
          ['«37 % más» sería otra cuenta: por eso se dice «puntos».', { d: 1 }],
        ], 'Puntos porcentuales: un porcentaje menos el otro. Primero calcula cada uno con su total.'),
        casillas('En P aprueban 9 de 10; en Q, 31 de 50.', [[T('porcentaje de P'), '90 %'], [T('porcentaje de Q'), '62 %'], [T('puntos de diferencia'), '28']], ['90 %', '62 %', '28', '22', '31 %', '9 %'],
          'Saca los dos porcentajes y solo entonces réstalos.', '$90 - 62 = 28$ puntos porcentuales.')]],
      'El eje debe ser justo': [['Paso a paso: completar el eje',
        mira('Si faltan números en un eje, se halla **cuánto vale cada salto** entre dos rayas.', ejeNuevo, { a: 0, s: 0, h: 0, f: 0 }, 200, [
          ['El eje muestra 0, un hueco, 80, otro hueco y 160.', {}],
          ['Del 0 al 80 hay dos saltos, no uno.', { a: 1 }],
          ['80 repartido en dos saltos da 40 en cada uno.', { s: 1 }, '$80 \\div 2 = 40$'],
          ['Los huecos se llenan sumando 40 a la raya de abajo.', { h: 1 }, '$0 + 40, \\; 80 + 40$'],
          ['Reviso: de una raya a otra siempre hay 40.', { f: 1 }],
        ], 'Salto = diferencia entre dos números escritos ÷ cantidad de saltos que los separan.'),
        casillas('Un eje dice 0, ?, ?, 36 y ?, con rayas igual de separadas.', [[T('segunda raya'), '12'], [T('tercera raya'), '24'], [T('quinta raya'), '48']], ['12', '24', '48', '18', '9', '46'],
          'Cuenta los saltos que hay desde el 0 hasta el 36.', 'Son tres saltos de 12: 0, 12, 24, 36 y 48.')]],
      'Barras apiladas': [['Paso a paso: apilar dos grupos',
        mira('Para apilar, convierte cada parte en **porcentaje** y pon los pedazos **uno tras otro**.', apilar, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 204, [
          ['El curso 1 tiene 20 estudiantes. Leen 4: el 20 %.', { a: 1 }, '$4 \\div 20 = 20\\,\\%$'],
          ['Juegan 10: ocupan la mitad de la barra.', { b: 1 }, '$10 \\div 20 = 50\\,\\%$'],
          ['Dibujan 6: llenan el 30 % que queda.', { c: 1 }, '$6 \\div 20 = 30\\,\\%$'],
          ['Los cortes van en las sumas: 20 y 70.', { d: 1 }, '$20 + 50 = 70$'],
          ['Con otra barra debajo, los grupos se comparan de un vistazo.', { e: 1 }],
        ], 'Cada barra usa el total de su grupo; el segundo corte suma los dos primeros porcentajes.'),
        xpHaz('dibujo', 'De 10 personas, 6 prefieren playa, 3 campo y 1 ciudad. Pon los dos cortes.', { dib: (v, K) => K.t(170, 26, 'playa · campo · ciudad', 's') + cien(K, 66, [v.a, Math.max(0, v.b - v.a), 100 - v.b], {}) + [0, 50, 100].map(n => K.t(20 + 3 * n, 118, `${n} %`, 's tm')).join(''),
          v: { a: 30, b: 70 }, metas: { a: 60, b: 90 }, alto: 232, manijas: [{ k: 'a', min: 0, max: 100, paso: 5, et: 'primer corte (%)' }, { k: 'b', min: 0, max: 100, paso: 5, et: 'segundo corte (%)' }], pista: 'Cada persona es una décima parte. El segundo corte junta playa y campo.' },
          'Playa es 60 % y con campo llega a 90 %.')],
      ['Paso a paso: la torta de tres partes',
        mira('En la circular, cada gasto toma de los **360°** la misma parte que toma del total.', pastel, { q: 0, k: 0, t: 0 }, 208, [
          ['El total es 40 mil y la vuelta completa mide 360°.', {}],
          ['Aseo es la cuarta parte: le tocan 90 grados.', { q: 1, k: 1 }],
          ['Mercado es la mitad: media vuelta.', { q: 2, k: 2 }],
          ['Bus es otra cuarta parte: 90 grados más.', { q: 3, k: 3 }],
          ['Los tres ángulos completan la vuelta.', { q: 0, t: 1 }, '$90 + 180 + 90 = 360$'],
        ], 'Parte ÷ total, y esa fracción de 360° es el ángulo del sector.'),
        casillas('El total es 40. Halla el ángulo de cada parte.', [[T('una parte de 5'), '45°'], [T('una parte de 25'), '225°'], [T('una parte de 8'), '72°']], ['45°', '225°', '72°', '25°', '200°', '8°'],
          'Divide la parte entre 40 y toma esa fracción de 360.', '$5/40$ de 360 son 45°; $25/40$, 225°; y $8/40$, 72°.')],
      ['Paso a paso: la misma tabla en otra figura',
        mira('Una tabla se puede dibujar de **varias maneras**. Para reconocerlas, calcula sus partes.', mismas, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 206, [
          ['La tabla tiene tres cantidades: 5, 15 y 30.', {}],
          ['En barras se escriben las cantidades tal cual.', { a: 1 }],
          ['El total es 50: saco el porcentaje de cada una.', { b: 1 }, '$5 \\div 50 = 10\\,\\%$'],
          ['La apilada y la circular usan esos porcentajes.', { c: 1, d: 1 }],
          ['Las tres figuras cuentan exactamente lo mismo.', { e: 1 }],
        ], 'Dos figuras muestran los mismos datos si mantienen las mismas partes en las mismas categorías.'),
        casillas('Una tabla dice X 6, Y 3 y Z 11. ¿Qué porcentaje es cada una?', [[T('X'), '30 %'], [T('Y'), '15 %'], [T('Z'), '55 %']], ['30 %', '15 %', '55 %', '6 %', '11 %', '60 %'],
          'Suma las tres cantidades para hallar el total.', 'El total es 20: 30 %, 15 % y 55 %.')]],
      'Más difícil: qué sostiene la figura': [['Paso a paso: partes o personas',
        mira('Revisa cada frase: si habla de **partes**, usa el porcentaje; si habla de **personas**, usa el total.', frases, { a: 0, b: 0, c: 0, d: 0 }, 204, [
          ['Dos talleres dicen qué parte llega en bicicleta.', {}],
          ['En A es el 25 % de 40 personas: son 10.', { a: 1 }, '$0.25 \\cdot 40 = 10$'],
          ['En B es el 15 % de 120: son 18.', { b: 1 }, '$0.15 \\cdot 120 = 18$'],
          ['«La parte es mayor en A» es cierto: 25 supera a 15.', { c: 1 }],
          ['«Hay más ciclistas en A» es falso: 10 es menos que 18.', { d: 1 }],
        ], 'Una figura en porcentajes sostiene frases sobre partes; con los totales, también sobre personas.'),
        casillas('En C, 50 % de 20 personas votan sí; en D, 30 % de 100. Responde.', [[T('sí en C'), '10'], [T('sí en D'), '30'], [T('juntos, sí de 120'), '40']], ['10', '30', '40', '80', '50', '15'],
          'Convierte cada porcentaje en personas y solo después suma.', 'Son 10 y 30: en total 40 de 120, que no es el promedio de 50 % y 30 %.')],
      ['Paso a paso: comparar y escribirlo',
        mira('Una comparación completa tiene **dos porcentajes**, quién gana y por cuántos **puntos**.', feria, { a: 0, b: 0, c: 0, d: 0, e: 0 }, 210, [
          ['Dos jornadas cuentan cuántos puestos venden flores.', { a: 1 }],
          ['Primero el porcentaje de la jornada C.', { b: 1 }, '$14 \\div 40 = 35\\,\\%$'],
          ['Luego el de la jornada D.', { c: 1 }, '$15 \\div 25 = 60\\,\\%$'],
          ['Se compara: la parte mayor es la de D.', { d: 1 }],
          ['Y la distancia se da en puntos porcentuales.', { e: 1 }, '$60 - 35 = 25$'],
        ], 'Dos divisiones, una comparación y una resta de porcentajes.'),
        casillas('En E, 12 de 48 usan casco; en F, 18 de 40.', [[T('porcentaje de E'), '25 %'], [T('porcentaje de F'), '45 %'], [T('puntos que las separan'), '20']], ['25 %', '45 %', '20', '6', '12 %', '18 %'],
          'Cada porcentaje con su total; la diferencia es una resta.', '25 % y 45 %: los separan 20 puntos.')],
      ['Errores comunes al graficar',
        mira('Cuatro **errores comunes** que cambian lo que una gráfica parece decir.', errores, { f1: 0, f2: 0, f3: 0, f4: 0, m1: 'comparar 20 y 30', b1: 'comparar partes', m2: 'barras desde 50', b2: 'barras desde 0', m3: '0, 10, 20, 50', b3: '0, 10, 20, 30', m4: 'torta que da 120 %', b4: 'torta: 100 %' }, 200, [
          ['Con grupos distintos, las cantidades solas no deciden la parte.', { f1: 1 }],
          ['Cortar el eje de las barras exagera las diferencias.', { f2: 1 }],
          ['Rayas iguales con saltos distintos deforman las alturas.', { f3: 1 }],
          ['Los sectores de un círculo deben sumar el 100 %.', { f4: 1 }],
          ['Antes de creerle a una gráfica, lee el eje y los totales.', { f1: 0.4, f2: 0.4 }],
        ], 'Revisa totales, el cero del eje, los saltos y que las partes sumen 100 %.'),
        casillas('Revisa y completa.', [[T('45 + 35 + ? = 100'), '20 %'], [T('eje 0, ?, 18, 27'), '9'], [T('eje 0, 35, ?, 105'), '70']], ['20 %', '9', '70', '10', '30 %', '40'],
          'Las partes suman cien y el eje avanza de a lo mismo.', 'Falta el 20 %, y en los ejes van el 9 y el 70.')]],
    },
    practica: {
      'Paso a paso: escoger la gráfica': ['fr-elige'], 'Paso a paso: de cantidades a porcentajes': ['fr-porcientos'], 'Paso a paso: completar el eje': ['fr-eje'],
      'Paso a paso: apilar dos grupos': ['fr-apilada'], 'Paso a paso: partes o personas': ['fr-sostiene'], 'Paso a paso: comparar y escribirlo': ['completa-solucion'], 'Errores comunes al graficar': ['caza-error'],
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
;
//#archivo js/explora-ma-cuentas.js
// Preicfes · Matemáticas · mundo icf-ma-cuentas: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Tres puestas en escena: el puesto de huevos de doña Rosa (valor posicional), el taller de Mateo, que arregla una sumadora
// vieja (operar por partes), y la relojería de don Elías (múltiplos, divisores y primos). Cada una empieza con un problema del
// personaje, tiene su sorpresa a mitad de camino y vuelve al principio antes del cierre.
(() => {
  const R = Math.round, n = x => R(x);
  const mil = x => String(R(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const huevo = (K, x, y) => `<ellipse class="xf ff" cx="${K.n(x)}" cy="${K.n(y)}" rx="4.5" ry="6"/>`;
  // Cajas de cien, cubetas de diez y huevos sueltos: la pila de doña Rosa, cada cosa en su columna.
  const huevos = (K, cuantos, x, y) => {
    const c = Math.floor(cuantos / 100), d = Math.floor(cuantos / 10) % 10, u = cuantos % 10;
    let s = K.t(x + 40, y - 8, 'cajas · 100', 's tm') + K.t(x + 140, y - 8, 'cubetas · 10', 's tm') + K.t(x + 240, y - 8, 'huevos · 1', 's tm');
    for (let i = 0; i < c; i++) s += K.r(x + 10 + (i % 3) * 22, y + Math.floor(i / 3) * 22, 18, 18, 'fa', 3);
    for (let i = 0; i < d; i++) s += K.r(x + 106 + (i % 5) * 14, y + Math.floor(i / 5) * 34, 10, 30, 'fg', 2);
    for (let i = 0; i < u; i++) s += huevo(K, x + 214 + (i % 5) * 12, y + 8 + Math.floor(i / 5) * 16);
    return s;
  };
  // Perillas de cifras (millares, centenas, decenas, unidades) que suben y bajan; cada una lleva una sola cifra.
  const XS4 = [70, 135, 200, 265], Y0 = 160, PH = 11, NOMBRE = { m: 'UM', c: 'C', d: 'D', u: 'U' };
  const perillas = (K, v, ks) => ks.map((k, i) => {
    const x = XS4[i + 4 - ks.length];
    return K.l(x, Y0, x, Y0 - 9 * PH, 'lm') + K.r(x - 20, 14, 40, 34, 'fz', 6) + K.t(x, 38, n(v[k]), 'B') + K.t(x, Y0 + 26, NOMBRE[k], 's tm');
  }).join('');
  const manijasCifra = ks => ks.map((k, i) => ({ k, min: 0, max: 9, paso: 1, cara: 'v', r: 11, en: v => [XS4[i + 4 - ks.length], Y0 - v[k] * PH], de: (x, y) => (Y0 - y) / PH }));
  const valor = (v, ks) => ks.reduce((a, k) => a * 10 + n(v[k]), 0);
  const rielX = (mn, mx) => ({ en: x => 40 + (x - mn) / (mx - mn) * 260, de: px => mn + (px - 40) / 260 * (mx - mn) });
  const asaH = (k, mn, mx, y, et) => { const r = rielX(mn, mx); return { k, min: mn, max: mx, paso: 1, et, r: 11, cara: 'h', en: v => [r.en(v[k]), y], de: x => r.de(x) }; };

  // ================================================================ icf-ma-cuentas-1 · el puesto de huevos de doña Rosa
  xpCambia('icf-ma-cuentas-1', {
    'Cambia de tamaño con grupos de diez.': xpHaz('dibujo', 'Doña Rosa empaca **10 huevos** por cubeta y **10 cubetas** por caja. Lleva el contador hasta los huevos de **1 caja y 3 cubetas**.', {
      dib: (v, K) => huevos(K, n(v.h), 20, 34) + K.t(170, 150, `${n(v.h)} huevos`, 'b ta'), v: { h: 0 }, metas: { h: 130 }, alto: 200,
      manijas: [{ ...asaH('h', 0, 200, 178, 'huevos'), paso: 10 }],
      dice: v => (v.h === 130 ? 'Una caja y tres cubetas: 130 huevos.' : 'Cada cubeta son diez huevos; una caja, cien.') }, 'Diez de un tamaño hacen uno del siguiente: 1 caja y 3 cubetas son 130 huevos.'),
    'doscientos sesenta y nueve': null,
    '¿Qué número forman estos bloques?': xpHaz('dibujo', 'En el ábaco de doña Rosa hay que mostrar **6 centenas y 15 unidades**. Ninguna varilla puede tener más de 9 cuentas: sube las cuentas.', {
      dib: (v, K) => perillas(K, v, ['c', 'd', 'u']) + K.t(170, 208, `${valor(v, ['c', 'd', 'u'])}`, 'b ta'), v: { c: 0, d: 0, u: 0 }, metas: { c: 6, d: 1, u: 5 }, alto: 218,
      manijas: manijasCifra(['c', 'd', 'u']),
      dice: v => (valor(v, ['c', 'd', 'u']) === 615 ? 'Diez de las quince unidades hacen una decena: 615.' : 'Quince unidades no caben en una varilla: diez hacen una decena.') }, '6 centenas y 15 unidades son 6 centenas, 1 decena y 5 unidades: 615.'),
    'Escribe el número que forman.': xpHaz('dibujo', 'Doña Rosa anota **4 centenas y 7 unidades** de huevos, sin decenas. Ponlo en las perillas: la columna vacía también se escribe.', {
      dib: (v, K) => perillas(K, v, ['c', 'd', 'u']) + K.t(170, 208, `${valor(v, ['c', 'd', 'u'])}`, 'b ta'), v: { c: 0, d: 0, u: 0 }, metas: { c: 4, d: 0, u: 7 }, alto: 218,
      manijas: manijasCifra(['c', 'd', 'u']),
      dice: v => (valor(v, ['c', 'd', 'u']) === 407 ? 'El 0 guarda el puesto de las decenas: 407.' : 'Cada cantidad va en su columna.') }, 'Sin decenas se escribe un 0 en su lugar: 4 centenas y 7 unidades son 407.'),
    'Redondea cada número a la **decena**.': xpHaz('dibujo', 'Un paquete pesa **63 gramos** y la etiqueta lleva la **decena** más cercana. Mueve la etiqueta a esa decena.', {
      dib: (v, K) => { const X = q => 40 + (q - 40) / 50 * 260; let s = K.l(40, 100, 300, 100, 'lm'); for (let q = 40; q <= 90; q += 10) s += K.l(X(q), 94, X(q), 106, 'lm') + K.t(X(q), 124, q, 's tm'); for (let q = 41; q < 90; q++) if (q % 10) s += K.l(X(q), 97, X(q), 103, 'lm'); return s + K.c(X(63), 100, 5, 'fA') + K.t(X(63), 84, '63', 's ta'); },
      v: { r: 90 }, metas: { r: 60 }, alto: 190,
      manijas: [{ k: 'r', min: 40, max: 90, paso: 10, et: 'etiqueta', r: 11, cara: 'h', en: v => [40 + (v.r - 40) / 50 * 260, 156], de: x => 40 + (x - 40) / 260 * 50 }],
      dice: v => (v.r === 60 ? '63 está a 3 de 60 y a 7 de 70.' : 'Mira cuál decena queda más cerca del punto.') }, 'Redondear a la decena es escoger la decena más cercana: 63 queda en 60.'),
    'Cambia de a diez y escribe el número.': xpHaz('dibujo', 'Llegaron **3 cubetas** y **27 huevos** sueltos. Canjea diez sueltos por una cubeta hasta que los sueltos no pasen de 9.', {
      dib: (v, K) => {
        const k = n(v.k), d = 3 + k, u = 27 - 10 * k;
        let s = K.t(80, 24, 'cubetas', 's tm') + K.t(240, 24, 'sueltos', 's tm');
        for (let i = 0; i < d; i++) s += K.r(30 + i * 14, 40, 10, 30, 'fg', 2);
        for (let i = 0; i < u; i++) s += huevo(K, 190 + (i % 9) * 12, 46 + Math.floor(i / 9) * 16);
        return s + K.t(170, 130, `${d} cubetas y ${u} sueltos`, u > 9 ? 's tf' : 's ta');
      }, v: { k: 0 }, metas: { k: 2 }, alto: 200,
      manijas: [asaH('k', 0, 2, 172, 'canjes')],
      dice: v => (v.k === 2 ? 'Cinco cubetas y siete sueltos: 57.' : 'Todavía hay diez o más sueltos.') }, 'Canjear no cambia la cantidad: 3 cubetas y 27 sueltos son 5 cubetas y 7 sueltos, 57.'),
    'Hay 2 cajas de mil, 15 bolsas de cien y 9 sueltas.': xpHaz('dibujo', 'En la bodega hay **2 cajas de mil**, **15 bolsas de cien** y **9 sueltas**. Pon el total con las cuatro perillas: cada una lleva una sola cifra.', {
      dib: (v, K) => perillas(K, v, ['m', 'c', 'd', 'u']) + K.t(170, 208, mil(valor(v, ['m', 'c', 'd', 'u'])), 'b ta'), v: { m: 0, c: 0, d: 0, u: 0 }, metas: { m: 3, c: 5, d: 0, u: 9 }, alto: 218,
      manijas: manijasCifra(['m', 'c', 'd', 'u']),
      dice: v => (valor(v, ['m', 'c', 'd', 'u']) === 3509 ? 'Diez bolsas de cien hacen otro mil: 3 509.' : 'Quince bolsas de cien son mil quinientos.') }, '2 000 + 1 500 + 9 = 3 509: diez bolsas de cien forman otro millar.'),
    'En una colecta hay 4 billetes de mil': xpHaz('dibujo', 'En una colecta hay **4 billetes de mil**, **3 monedas de cien** y **6 de un peso**. Pon el total con las perillas.', {
      dib: (v, K) => perillas(K, v, ['m', 'c', 'd', 'u']) + K.t(170, 208, mil(valor(v, ['m', 'c', 'd', 'u'])), 'b ta'), v: { m: 0, c: 0, d: 0, u: 0 }, metas: { m: 4, c: 3, d: 0, u: 6 }, alto: 218,
      manijas: manijasCifra(['m', 'c', 'd', 'u']),
      dice: v => (valor(v, ['m', 'c', 'd', 'u']) === 4306 ? 'Sin decenas: el cero guarda el puesto.' : 'Cada clase de billete o moneda va en su columna.') }, 'Cuatro millares, tres centenas, ninguna decena y seis unidades: 4 306.'),
    '$': xpHaz('dibujo', 'Doña Rosa ya escribe bien sus cuentas. Mañana vende **2 cubetas y 7 huevos** a cada uno de **3 clientes**: para eso se opera por partes, lo que viene.', {
      dib: (v, K) => huevos(K, n(v.h), 20, 34) + K.t(170, 150, `${n(v.h)} huevos para 3 clientes`, 'b ta'), v: { h: 0 }, metas: { h: 81 }, alto: 200, prepara: 'icf-ma-cuentas-2',
      manijas: [asaH('h', 0, 120, 178, 'huevos')],
      dice: v => (v.h === 81 ? '6 cubetas y 21 huevos: 81, sumando por partes.' : 'Junta las cubetas por un lado y los huevos por otro.') }, '3 veces 27: 6 cubetas y 21 huevos, que son 8 cubetas y 1 huevo, 81.'),
  });

  // ================================================================ icf-ma-cuentas-2 · el taller de Mateo y la sumadora vieja
  const colX = [110, 170, 230], cif = (x, k) => Math.floor(x / 10 ** k) % 10;
  xpCambia('icf-ma-cuentas-2', {
    'Suma y resta juntando o quitando.': xpHaz('dibujo', 'Mateo tenía **8 tornillos** en el banco y le traen **5** más. Lleva el contador hasta los que tiene ahora.', {
      dib: (v, K) => { let s = ''; for (let i = 0; i < 8; i++) s += K.c(40 + i * 18, 50, 7, 'fA'); for (let i = 0; i < 5; i++) s += K.c(40 + (8 + i) * 18, 50, 7, 'fg'); return s + K.t(170, 100, `${n(v.t)} tornillos`, 'b ta'); },
      v: { t: 0 }, metas: { t: 13 }, alto: 190,
      manijas: [asaH('t', 0, 20, 150, 'tornillos')],
      dice: v => (v.t === 13 ? 'Juntar es sumar: 8 + 5 = 13.' : 'Cuenta los de los dos colores.') }, 'Sumar es juntar: $8 + 5 = 13$.'),
    'Alinea en tu cabeza y suma.': xpHaz('dibujo', 'La sumadora escribe $205 + 43$ si cada cifra va debajo de su lugar. Pon el total con las perillas.', {
      dib: (v, K) => perillas(K, v, ['c', 'd', 'u']) + K.t(170, 208, `205 + 43 = ${valor(v, ['c', 'd', 'u'])}`, 'b ta'), v: { c: 0, d: 0, u: 0 }, metas: { c: 2, d: 4, u: 8 }, alto: 218,
      manijas: manijasCifra(['c', 'd', 'u']),
      dice: v => (valor(v, ['c', 'd', 'u']) === 248 ? 'Unidades con unidades y decenas con decenas: 248.' : 'El 43 no tiene centenas: su 4 va en las decenas.') }, 'Alinear es poner unidades bajo unidades: $205 + 43 = 248$.'),
    'En $596 + 238$, empieza por las unidades': xpHaz('dibujo', 'Mateo arregla una sumadora vieja. En $596 + 238$, pon cada palanca en lo que se lleva: la máquina escribe con lo que le llega.', {
      dib: (v, K) => {
        const k1 = n(v.k1), k2 = n(v.k2), u = 6 + 8, d = 9 + 3 + k1, c = 5 + 2 + k2;
        let s = '';
        [[596, 40], [238, 76]].forEach(([q, y]) => colX.forEach((x, j) => { s += K.t(x, y, cif(q, 2 - j), 'B'); }));
        s += K.t(70, 76, '+', 'B') + K.l(80, 88, 260, 88, 'la gr');
        s += K.t(colX[0], 120, c, 'b ta') + K.t(colX[1], 120, d % 10, 'b ta') + K.t(colX[2], 120, u % 10, 'b ta');
        return s + [200, 140].map(x => K.l(x, 186, x, 156, 'lm') + K.t(x, 204, 'lleva', 's tm')).join('');
      }, v: { k1: 0, k2: 0 }, metas: { k1: 1, k2: 1 }, alto: 212,
      manijas: [['k1', 200], ['k2', 140]].map(([k, x]) => ({ k, min: 0, max: 1, paso: 1, cara: 'v', r: 11, en: v => [x, 186 - v[k] * 30], de: (px, y) => (186 - y) / 30 })),
      dice: v => (v.k1 === 1 && v.k2 === 1 ? '6 + 8 = 14 lleva 1; 9 + 3 + 1 = 13 lleva 1: 834.' : 'Mira cada columna: ¿pasa de 9?') }, 'Se lleva 1 cuando una columna pasa de 9: $596 + 238 = 834$.'),
    'Resta y comprueba en tu cabeza sumando.': xpHaz('dibujo', 'Para $52 - 17$, busca el número que, sumándole 17, vuelve a dar 52. Así se comprueba una resta.', {
      dib: (v, K) => { const r = n(v.r), x = r + 17; return K.r(40, 50, r * 4, 26, 'fg', 3) + K.r(40 + r * 4, 50, 17 * 4, 26, 'fa', 3) + K.l(40 + 52 * 4, 40, 40 + 52 * 4, 86, 'la d') + K.t(40 + 52 * 4, 32, '52', 's tm') + K.t(170, 116, `${r} + 17 = ${x}`, x === 52 ? 'b to' : 'b ta'); },
      v: { r: 20 }, metas: { r: 35 }, alto: 190,
      manijas: [asaH('r', 20, 45, 156, 'resultado')],
      dice: v => (v.r === 35 ? '35 + 17 = 52: la resta está bien.' : 'Ajusta hasta que la barra llegue justo a 52.') }, 'Restar y sumar se deshacen: $52 - 17 = 35$ porque $35 + 17 = 52$.'),
    'En $95 - 49$, después de prestar': xpHaz('dibujo', 'En $95 - 49$ hay que quitar 9 cubitos y solo hay 5. Rompe barras de diez en cubitos, **las justas**, para poder quitar.', {
      dib: (v, K) => {
        const r = n(v.r), b = 9 - r, u = 5 + 10 * r;
        let s = K.t(70, 24, 'barras', 's tm') + K.t(240, 24, 'cubitos', 's tm');
        for (let i = 0; i < b; i++) s += K.r(20 + i * 12, 36, 8, 30, 'fg', 2);
        for (let i = 0; i < u; i++) s += K.r(180 + (i % 10) * 12, 40 + Math.floor(i / 10) * 12, 9, 9, 'ff', 2);
        return s + K.t(170, 128, `${b} barras y ${u} cubitos`, u >= 9 && u - 9 <= 9 ? 's ta' : 's tf');
      }, v: { r: 0 }, metas: { r: 1 }, alto: 200,
      manijas: [asaH('r', 0, 2, 172, 'barras rotas')],
      dice: v => (v.r === 1 ? 'Con una barra rota: 8 − 4 = 4 y 15 − 9 = 6. Da 46.' : v.r > 1 ? 'Rompiste de más: quedan más de 9 cubitos.' : 'Así no alcanzan los cubitos.') }, 'Prestar es romper una barra: 9 barras y 5 cubitos son 8 barras y 15 cubitos.'),
    'Cuenta grupos iguales.': xpHaz('dibujo', 'En la lección anterior armaste grupos de diez. Multiplicar también es contar grupos iguales: arma filas de **6** tornillos hasta tener **24**.', {
      dib: (v, K) => { const f = n(v.f); let s = ''; for (let i = 0; i < f; i++) for (let j = 0; j < 6; j++) s += K.c(90 + j * 26, 30 + i * 24, 8, 'fA'); return s + K.t(170, 190, `${f} filas de 6 = ${6 * f}`, 'b ta'); },
      v: { f: 1 }, metas: { f: 4 }, alto: 210, conecta: 'icf-ma-cuentas-1',
      manijas: [{ k: 'f', min: 1, max: 6, paso: 1, cara: 'v', r: 11, en: v => [270, 30 + (v.f - 1) * 24], de: (x, y) => 1 + (y - 30) / 24 }],
      dice: v => (v.f === 4 ? '4 filas de 6 son 24.' : 'Cuenta de 6 en 6.') }, 'Contar filas iguales es multiplicar: $4 \\cdot 6 = 24$.'),
    'Usa los atajos.': null,
    'Por 10, por 100 y por decenas.': null,
    'Calcula $6 \\cdot 73$ por partes.': xpHaz('dibujo', 'Ahora $6 \\cdot 73$: mueve la tijera y parte el rectángulo de 6 filas en dos pedazos que salgan de tablas fáciles.', {
      dib: (v, K) => {
        const c = n(v.c), w = 3.5, fa = q => q <= 9 || q % 10 === 0;
        return K.r(30, 40, c * w, 50, 'fg', 2) + K.r(30 + c * w + 6, 40, (73 - c) * w, 50, 'fg', 2)
          + K.t(30 + c * w / 2, 110, `6 · ${c}`, fa(c) ? 's to' : 's tf') + K.t(36 + c * w + (73 - c) * w / 2, 128, `6 · ${73 - c}`, fa(73 - c) ? 's to' : 's tf');
      }, v: { c: 36 }, cumple: v => [3, 70].includes(n(v.c)), sol: { c: 70 }, alto: 190,
      manijas: [{ k: 'c', min: 1, max: 72, paso: 1, cara: 'h', r: 11, en: v => [33 + v.c * 3.5, 24], de: x => (x - 33) / 3.5 }],
      dice: v => ([3, 70].includes(v.c) ? '6 · 70 = 420 y 6 · 3 = 18: 438.' : 'Corta en decenas justas.') }, '$6 \\cdot 73 = 6 \\cdot 70 + 6 \\cdot 3 = 438$.'),
    'Reparte 26 colores entre 3 niños': xpHaz('dibujo', 'Reparte **26 colores** entre **3 niños**, igual para todos y lo más que se pueda. Mueve lo que recibe cada uno.', {
      dib: (v, K) => {
        const c = n(v.c), quedan = 26 - 3 * c;
        let s = '';
        [70, 170, 270].forEach(x => { s += K.c(x, 30, 12, 'fc'); for (let i = 0; i < c; i++) s += K.r(x - 18 + (i % 4) * 10, 52 + Math.floor(i / 4) * 18, 6, 14, 'fA', 1); });
        return s + K.t(170, 146, quedan < 0 ? 'no alcanza' : `sobran ${quedan}`, quedan < 0 ? 's tf' : 's ta');
      }, v: { c: 0 }, metas: { c: 8 }, alto: 200,
      manijas: [asaH('c', 0, 10, 176, 'a cada uno')],
      dice: v => (v.c === 8 ? '8 a cada uno y sobran 2: el residuo.' : 3 * v.c > 26 ? 'No alcanzan los colores.' : 'Todavía alcanza para otra vuelta.') }, '$26 = 3 \\cdot 8 + 2$: a cada niño 8 y sobran 2.'),
    'Pega 59 fotos de a 8 por hoja.': xpHaz('dibujo', 'Mateo pega **59 fotos** en un álbum, **8 por hoja**. Pon las hojas que quedan **llenas**.', {
      dib: (v, K) => { const h = n(v.h), llenas = Math.min(h, 7); let s = ''; for (let i = 0; i < h; i++) { const en = Math.max(0, Math.min(8, 59 - 8 * i)); s += K.r(20 + i * 36, 40, 30, 44, en === 8 ? 'fg' : 'mal', 4) + K.t(35 + i * 36, 68, en, 's'); } return s + K.t(170, 120, h > 7 ? 'una hoja no se llena' : `${llenas} hojas llenas · quedan ${59 - 8 * llenas} fotos`, h > 7 ? 's tf' : 's ta'); },
      v: { h: 1 }, metas: { h: 7 }, alto: 190,
      manijas: [asaH('h', 1, 8, 160, 'hojas')],
      dice: v => (v.h === 7 ? '8 · 7 = 56 y quedan 3: 7 hojas llenas.' : v.h > 7 ? 'Esa hoja ya no se llena.' : 'Aún alcanza para otra hoja llena.') }, 'Empacar es recorrer la tabla sin pasarse: $8 \\cdot 7 = 56 \\le 59$.'),
    'Pon el factor que falta en cada multiplicación.': xpHaz('dibujo', 'Un piso tiene **7 filas** y **56 baldosas** en total. Corre el borde hasta las columnas que tiene: es el factor que falta.', {
      dib: (v, K) => { const c = n(v.c); let s = ''; for (let i = 0; i < 7; i++) for (let j = 0; j < c; j++) s += K.r(40 + j * 22, 20 + i * 18, 18, 14, 'fg', 2); return s + K.t(170, 180, `7 · ${c} = ${7 * c}`, 7 * c === 56 ? 'b to' : 'b ta'); },
      v: { c: 1 }, metas: { c: 8 }, alto: 196,
      manijas: [{ k: 'c', min: 1, max: 10, paso: 1, cara: 'h', r: 11, en: v => [40 + v.c * 22 + 8, 150], de: x => (x - 48) / 22 }],
      dice: v => (v.c === 8 ? '7 · 8 = 56: faltaba el 8.' : 'Cuenta las baldosas que dan las filas completas.') }, 'Buscar el factor que falta es dividir: $56 \\div 7 = 8$.'),
    'Un puesto recibe 4 cubetas de 36 huevos': xpHaz('dibujo', 'Un puesto recibe **4 cubetas de 36 huevos** y **19** llegan rotos. Lleva el contador hasta los huevos **buenos**.', {
      dib: (v, K) => { let s = ''; for (let i = 0; i < 4; i++) s += K.r(30 + i * 72, 30, 60, 50, 'fc', 6) + K.t(60 + i * 72, 60, '36', 's'); return s + K.t(170, 116, `buenos: ${n(v.b)}`, 'b ta'); },
      v: { b: 100 }, metas: { b: 125 }, alto: 200,
      manijas: [asaH('b', 100, 150, 166, 'buenos')],
      dice: v => (v.b === 125 ? '4 · 36 = 144 y 144 − 19 = 125.' : 'Primero cuenta todos; después quita los rotos.') }, 'Una cuenta a la vez: $4 \\cdot 36 = 144$ y $144 - 19 = 125$.'),
    '$': xpHaz('dibujo', 'La sumadora de Mateo ya suma, resta y reparte. Lo que viene: cuándo un reparto no deja sobrante. Mete 24 tornillos en bolsas de más de 5, sin que sobre.', {
      dib: (v, K) => { const k = n(v.k), q = Math.floor(24 / k), r = 24 % k; let s = ''; for (let i = 0; i < q; i++) s += K.r(20 + (i % 12) * 25, 30 + Math.floor(i / 12) * 40, 20, 30, 'fg', 4) + K.t(30 + (i % 12) * 25, 50 + Math.floor(i / 12) * 40, k, 's'); return s + K.t(170, 140, r ? `sobran ${r}` : 'no sobra nada', r ? 's tf' : 's to'); },
      v: { k: 5 }, cumple: v => 24 % v.k === 0 && v.k > 5, sol: { k: 6 }, alto: 200, prepara: 'icf-ma-cuentas-3',
      manijas: [asaH('k', 1, 8, 178, 'por bolsa')],
      dice: v => (24 % v.k === 0 ? (v.k > 5 ? 'Exacto: es un divisor de 24.' : 'Exacto, pero busca bolsas de más de 5.') : `Sobran ${24 % v.k}.`) }, 'Los tamaños que reparten sin sobrante son los divisores: la próxima lección.'),
  });

  // ================================================================ icf-ma-cuentas-3 · la relojería de don Elías
  const r60 = rielX(1, 60);
  const coinciden = (K, a, b, hasta, X, t) => {
    let s = '';
    [[a, 50, 'fG'], [b, 90, 'fF']].forEach(([c, y, cls]) => { s += K.l(X(0), y, X(hasta), y, 'ls') + K.t(X(0) - 8, y + 4, c, 's tm', 'end'); for (let q = c; q <= hasta; q += c) s += K.c(X(q), y, 5, cls); });
    return s + K.l(X(t), 30, X(t), 110, 'la d') + K.t(X(t), 128, n(t), 's ta');
  };
  xpCambia('icf-ma-cuentas-3', {
    '¿Cuánto sobra en cada reparto?': xpHaz('dibujo', 'En la lección anterior repartiste y a veces sobraba. Don Elías guarda **18 tornillos** en filas iguales de **más de 5**, sin que sobre ninguno.', {
      dib: (v, K) => { const w = n(v.w), r = 18 % w; let s = ''; for (let i = 0; i < 18; i++) s += K.c(40 + (i % w) * 24, 40 + Math.floor(i / w) * 24, 8, r && i >= 18 - r ? 'mal' : 'fA'); return s + K.t(170, 208, r ? `sobran ${r}` : `${18 / w} filas de ${w}`, r ? 's tf' : 's ta'); },
      v: { w: 4 }, cumple: v => 18 % v.w === 0 && v.w > 5, sol: { w: 6 }, alto: 206, conecta: 'icf-ma-cuentas-2',
      manijas: [{ k: 'w', min: 2, max: 9, paso: 1, cara: 'h', r: 11, en: v => [40 + (v.w - 1) * 24, 16], de: x => 1 + (x - 40) / 24 }],
      dice: v => (18 % v.w ? 'Queda una fila incompleta.' : v.w > 5 ? 'No sobra ninguno.' : 'Exacto, pero las filas deben ser de más de 5.') }, 'Un ancho que no deja sobrante es un divisor: 6 divide a 18.'),
    'Halla cada múltiplo con la tabla.': xpHaz('dibujo', 'El segundero de don Elías salta de **7 en 7**. ¿Cuántos saltos necesita para caer en el **56**?', {
      dib: (v, K) => {
        const k = n(v.k), X = q => 20 + q * 4.2;
        let s = K.l(20, 120, 320, 120, 'lm');
        for (let q = 0; q <= 70; q += 7) s += K.l(X(q), 116, X(q), 124, 'lm') + K.t(X(q), 140, q, 's tm');
        for (let i = 0; i < k; i++) s += `<path class="xl la" d="M${K.n(X(7 * i))} 116 Q${K.n(X(7 * i + 3.5))} 80 ${K.n(X(7 * i + 7))} 116" fill="none"/>`;
        return s + K.t(170, 40, `${k} saltos: ${7 * k}`, 'b ta');
      }, v: { k: 1 }, metas: { k: 8 }, alto: 200,
      manijas: [{ k: 'k', min: 1, max: 10, paso: 1, cara: 'h', r: 11, en: v => [20 + v.k * 29.4, 172], de: x => (x - 20) / 29.4 }],
      dice: v => (v.k === 8 ? '7 · 8 = 56: el 56 es múltiplo de 7.' : 'Cada salto suma 7.') }, 'Los múltiplos de 7 son los lugares donde cae saltando de 7 en 7.'),
    'Uno salta de 6 en 6 y otro de 9 en 9.': xpHaz('dibujo', 'Dos péndulos marcan cada **6** y cada **9** segundos y empiezan juntos. Lleva el cursor al primer segundo en que vuelven a marcar juntos.', {
      dib: (v, K) => coinciden(K, 6, 9, 40, q => 30 + q * 7, v.t), v: { t: 1 }, metas: { t: 18 }, alto: 190,
      manijas: [{ k: 't', min: 1, max: 40, paso: 1, cara: 'h', r: 11, en: v => [30 + v.t * 7, 162], de: x => (x - 30) / 7 }],
      dice: v => (v.t === 18 ? '18 está en las dos tablas: la primera coincidencia.' : v.t % 6 === 0 && v.t % 9 === 0 ? 'Coinciden, pero antes ya lo habían hecho.' : 'Busca un punto de los dos colores.') }, 'La primera coincidencia de dos tablas es el mínimo común múltiplo.'),
    'Entre 60 y 70 hay solo dos primos.': xpHaz('dibujo', 'Don Elías busca el **mayor primo** entre 60 y 70. Pasa el puntero: la criba tacha lo que tiene divisores.', {
      dib: (v, K) => { const p = n(v.p); let s = ''; for (let q = 60; q <= 70; q++) { const x = 30 + (q - 60) * 28, pr = [61, 67].includes(q), t = q <= p; s += K.r(x - 12, 50, 24, 24, t && !pr ? 'fn' : 'fc', 4) + K.t(x, 67, q, 's'); if (t && !pr) s += K.l(x - 9, 71, x + 9, 53, 'lf'); } return s; },
      v: { p: 60 }, metas: { p: 67 }, alto: 170,
      manijas: [{ k: 'p', min: 60, max: 70, paso: 1, cara: 'h', r: 11, en: v => [30 + (v.p - 60) * 28, 120], de: x => 60 + (x - 30) / 28 }],
      dice: v => (v.p === 67 ? '67 no se tacha: no tiene divisores entre 2 y 8.' : [61].includes(v.p) ? 'Ese es primo, pero hay uno mayor.' : 'Ese tiene divisores: lo tacha la criba.') }, 'Entre 60 y 70 solo 61 y 67 son primos; el mayor es 67.'),
    'Escribe 50 como producto de tres primos.': xpHaz('dibujo', 'Parte **50** con un **primo mayor que 2** que lo divida exacto. Mueve el divisor.', {
      dib: (v, K) => { const p = n(v.p), ok = 50 % p === 0; return K.t(170, 60, ok ? `50 = ${p} · ${50 / p}` : `${p} no divide a 50`, ok ? 'b ta' : 's tf') + K.t(170, 100, '50 = 2 · 5 · 5 cuando ya no se puede partir más', 's tm'); },
      v: { p: 2 }, metas: { p: 5 }, alto: 170,
      manijas: [asaH('p', 2, 10, 140, 'divisor')],
      dice: v => (v.p === 5 ? '50 = 5 · 10 = 5 · 2 · 5: tres primos.' : 50 % v.p ? 'Sobra algo.' : v.p === 2 ? 'El 2 sirve, pero se pide mayor que 2.' : 'Divide, pero no es primo.') }, 'Partir en primos: $50 = 2 \\cdot 5 \\cdot 5$.'),
    'Haz las dos listas en tu cabeza.': xpHaz('dibujo', 'Las listas de **4** y de **10** se cruzan. Lleva el cursor al primer número que está en las dos.', {
      dib: (v, K) => coinciden(K, 4, 10, 40, q => 30 + q * 7, v.t), v: { t: 1 }, metas: { t: 20 }, alto: 190,
      manijas: [{ k: 't', min: 1, max: 40, paso: 1, cara: 'h', r: 11, en: v => [30 + v.t * 7, 162], de: x => (x - 30) / 7 }],
      dice: v => (v.t === 20 ? '20 está en la lista del 4 y en la del 10.' : 'Busca un punto de los dos colores.') }, 'El primer número de las dos listas es el mínimo común múltiplo: 20.'),
    'Varillas de 20 y 30 cm': xpHaz('dibujo', 'Don Elías corta varillas de **20** y **30 cm** en trozos iguales, sin sobrante y lo más largos posible. Estira la plantilla.', {
      dib: (v, K) => {
        const L = n(v.L), u = 9;
        let s = '';
        [[20, 40], [30, 90]].forEach(([q, y]) => { s += K.r(20, y, q * u, 18, 'fg', 3); for (let k = L; k < q; k += L) s += K.l(20 + k * u, y - 3, 20 + k * u, y + 21, 'la'); if (q % L) s += K.r(20 + (q - q % L) * u, y, (q % L) * u, 18, 'mal', 2); });
        return s + K.r(20, 140, L * u, 12, 'fa', 3) + K.t(20 + L * u / 2, 176, `${L} cm`, 's ta');
      }, v: { L: 1 }, metas: { L: 10 }, alto: 200,
      manijas: [{ k: 'L', min: 1, max: 20, paso: 1, cara: 'h', r: 11, en: v => [20 + v.L * 9, 146], de: x => (x - 20) / 9 }],
      dice: v => (v.L === 10 ? '10 cabe exacto en 20 y en 30: el más largo.' : 20 % v.L || 30 % v.L ? 'Sobra un pedazo.' : 'Sin sobrante, pero puede ser más largo.') }, 'El trozo más largo que cabe en las dos es el máximo común divisor.'),
    'Con $45 = 5 \\cdot 9$, completa las dos frases.': xpHaz('dibujo', '45 está en la tabla del 9. Acomoda las **45 fichas en filas de 9**: ¿cuántas filas salen?', {
      dib: (v, K) => { const f = n(v.f); let s = ''; for (let i = 0; i < f; i++) for (let j = 0; j < 9; j++) s += K.c(40 + j * 24, 20 + i * 22, 8, i * 9 + j < 45 ? 'fA' : 'mal'); return s + K.t(170, 176, f * 9 === 45 ? '45 = 5 · 9: 9 es divisor de 45 y 45 es múltiplo de 9' : `${f} filas de 9 = ${f * 9}`, f * 9 === 45 ? 's to' : 's ta'); },
      v: { f: 1 }, metas: { f: 5 }, alto: 200,
      manijas: [{ k: 'f', min: 1, max: 6, paso: 1, cara: 'v', r: 11, en: v => [280, 20 + (v.f - 1) * 22], de: (x, y) => 1 + (y - 20) / 22 }],
      dice: v => (v.f === 5 ? 'Cinco filas exactas: múltiplo y divisor a la vez.' : 'Cuenta de 9 en 9 hasta 45.') }, 'Si $45 = 5 \\cdot 9$, 45 es múltiplo de 9 y 9 es divisor de 45.'),
    'Un faro parpadea cada 9 s y otro cada 15 s.': xpHaz('dibujo', 'Dos relojes de pared dan campanada cada **9** y cada **15** minutos y sonaron juntos. Lleva el cursor a la próxima vez que suenan juntos.', {
      dib: (v, K) => coinciden(K, 9, 15, 60, r60.en, v.t), v: { t: 1 }, metas: { t: 45 }, alto: 190,
      manijas: [asaH('t', 1, 60, 162)],
      dice: v => (v.t === 45 ? '45 es el primer múltiplo de 9 y de 15.' : 'Busca un punto de los dos colores.') }, 'La sorpresa: mcm(9, 15) = 45 y no 9 · 15, porque comparten el 3.'),
    'Con 24 rosas y 40 claveles': xpHaz('dibujo', 'Con **24 rosas** y **40 claveles** se arman los más ramos iguales posibles, sin que sobre ninguna flor. ¿Cuántos ramos?', {
      dib: (v, K) => { const r = n(v.r), mal = 24 % r || 40 % r; let s = ''; for (let i = 0; i < r; i++) s += K.c(30 + (i % 12) * 25, 40 + Math.floor(i / 12) * 30, 9, 'fc'); return s + K.t(170, 130, mal ? 'sobran flores' : `${24 / r} rosas y ${40 / r} claveles por ramo`, mal ? 's tf' : 's ta'); },
      v: { r: 1 }, metas: { r: 8 }, alto: 200,
      manijas: [asaH('r', 1, 12, 172, 'ramos')],
      dice: v => (v.r === 8 ? '8 divide a 24 y a 40: el máximo común divisor.' : 24 % v.r || 40 % v.r ? 'Así sobran flores.' : 'Sin sobrante, pero caben más ramos.') }, 'MCD(24, 40) = 8: 8 ramos de 3 rosas y 5 claveles.'),
    '$': xpHaz('dibujo', 'Lo que viene son las fracciones: con un divisor común, $\\tfrac{18}{24}$ se simplifica. Don Elías busca el mayor que divide a los dos.', {
      dib: (v, K) => { const d = n(v.d), ok = 18 % d === 0 && 24 % d === 0; return K.t(170, 60, ok ? `18 ÷ ${d} = ${18 / d}   ·   24 ÷ ${d} = ${24 / d}` : `${d} no divide a los dos`, ok ? 'b ta' : 's tf') + K.t(170, 110, 'divisor común', 's tm'); },
      v: { d: 1 }, metas: { d: 6 }, alto: 190, prepara: 'icf-ma-base-2',
      manijas: [asaH('d', 1, 12, 150, 'divisor')],
      dice: v => (v.d === 6 ? '18/24 = 3/4.' : 18 % v.d || 24 % v.d ? 'No divide a los dos.' : 'Sirve, pero hay uno mayor.') }, 'Simplificar una fracción es dividir arriba y abajo por un divisor común.'),
  });

  // Los juegos nuevos, cada uno después del capítulo que practica; la zona de examen sigue cerrando la lección.
  EXPLORA['icf-ma-cuentas-1'].practica = {
    'El lugar de cada cifra': ['abaco-cinco-cuentas'], 'Comparar números': ['tarjetas-cerca'], 'Paso a paso: redondear en la recta': ['valles-redondeo'],
    'Paso a paso: cambiar de a diez': ['maquina-canje'], 'Más difícil: miles y millones': ['cajas-de-diez'], 'Paso a paso: sumar empaques': ['completa-solucion'],
    'Errores comunes al escribir y redondear': ['caza-error'],
  };
  EXPLORA['icf-ma-cuentas-2'].practica = {
    'Sumar llevando': ['sumadora-engranes'], 'Paso a paso: prestar una decena': ['rompe-barras'], 'Paso a paso: partir un rectángulo': ['tijera-por-partes'],
    'Paso a paso: repartir billetes': ['reparte-billetes'], 'Paso a paso: el número que falta': ['mesa-banquete'], 'Paso a paso: una compra grande': ['completa-solucion'],
    'Errores comunes en las cuentas': ['caza-error'],
  };
  EXPLORA['icf-ma-cuentas-3'].practica = {
    'Paso a paso: todos los rectángulos': ['patio-rectangulos'], 'Paso a paso: saltos que coinciden': ['engranajes-coinciden'], 'Reglas para saber sin dividir': ['candado-divisible'],
    'Paso a paso: tachar la criba': ['tamiz-primos'], 'Paso a paso: el trozo más largo': ['corta-tablas'], 'Paso a paso: cuándo vuelven a coincidir': ['completa-solucion'],
    'Errores comunes con primos y divisores': ['caza-error'],
  };
})();
;
//#archivo js/explora-ma-base.js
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
    'Ahora sales de $1$': xpHaz('fichas', 'Sales de $1$ y llegas a $-5$. Pon en la caja lo que **sumaste**.',
      { slots: [{ x: 170, y: 28, w: 110, et: 'sumaste' }], fichas: ['−6', '6', '−4', '4', '−5'], meta: ['−6'], alto: 84, pista: 'Cuenta los pasos de 1 a −5 y mira hacia qué lado caminaste.' },
      'De 1 a −5 se baja 6: $1 + (-6) = -5$. Bajar es sumar un negativo.'),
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
    'De un viaje de 28 km': xpHaz('fichas', 'De un viaje de 28 km ya recorriste tres cuartos. Pon cuánto es **un cuarto** y cuánto **llevas**.',
      { slots: [{ x: 100, y: 28, w: 90, et: 'un cuarto' }, { x: 240, y: 28, w: 90, et: 'llevas' }], fichas: ['7 km', '21 km', '4 km', '12 km', '14 km'], meta: ['7 km', '21 km'], alto: 84, pista: 'Primero reparte el viaje en 4 partes iguales; después toma tres de ellas.' },
      '$28 \\div 4 = 7$ km es un cuarto, y tres cuartos son $3 \\cdot 7 = 21$ km.'),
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
    'el **factor** que baja': xpHaz('cien', 'Un precio se multiplicó por **0.65**. **Pinta** lo que se sigue pagando de cada 100 y mira cuánto bajó.', { meta: 65 },
      'Multiplicar por 0.65 es pagar 65 de cada 100: el precio bajó 35 %.'),
    'sube 40 %': xpHaz('dibujo', 'Un precio de 100 **sube 40 %** y después **baja 50 %**. **Arrastra cada barra** a lo que vale tras su cambio.',
      { dib: dosCambios(['sube 40 %', 'baja 50 %']), v: { x: 100, y: 100 }, metas: { x: 140, y: 70 }, alto: 180,
        manijas: [{ k: 'x', min: 0, max: 150, paso: 5, cara: 'h', en: v => [SX(v.x), 99], de: x => (x - 40) / 1.7 }, { k: 'y', min: 0, max: 150, paso: 5, cara: 'h', en: v => [SX(v.y), 151], de: x => (x - 40) / 1.7 }],
        dice: v => (v.x === 140 && v.y === 90 ? 'El 50 % se saca de 140, no de 100.' : v.y === 50 ? 'Así bajaría desde 100; el precio ya había subido.' : '') },
      'El segundo cambio se saca del precio ya subido: 140 · 0.5 = 70. No vuelve a 100.'),
    'Tras subir 25 %, un pasaje quedó en 5 000': xpHaz('dibujo', 'Tras subir 25 %, un pasaje quedó en 5 000. **Estira la barra** del precio de antes.',
      { dib: antes, v: { a: 3500 }, metas: { a: 4000 }, alto: 194, manijas: [{ k: 'a', min: 3000, max: 6000, paso: 250, cara: 'h', en: v => [30 + (v.a - 3000) * 0.07, 58], de: x => 3000 + (x - 30) / 0.07 }],
        dice: v => (v.a === 3750 ? 'Quitarle 25 % a 5 000 no devuelve el precio de antes.' : '') },
      'Para volver se divide entre el factor: 5 000 ÷ 1.25 = 4 000.'),
    'Un computador de 2 500 000 sube 4 %': xpHaz('cien', 'Un computador de 2 500 000 sube 4 %. **Pinta** el 4 % y mira de cuánto es el aumento.', { meta: 4, total: 2500000 },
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
;
//#archivo js/explora-ma-proporcion.js
// Preicfes · Matemáticas · mundo icf-ma-proporcion: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos. Cuatro puestas en escena:
// 1 · la mesa del cartógrafo (grupos, recetas, cintas, planos y la baldosa que se agranda), 2 · la tienda (cuadrícula de cien, piezas,
// factores y el ahorro que crece), 3 · la obra (cuadernos, jugos, máquinas, llaves y la recta del precio), 4 · la carretera (lancha,
// cambio de moneda, tramos, persecución, minutos y la gráfica distancia–tiempo).
const PRX = (() => {
  const texMil = x => simMil(x).replace(/ /g, '\\,');
  const ejes = (K, x0, y0, w, h, ex, ey) => K.l(x0, y0, x0 + w, y0, 'lm') + K.l(x0, y0, x0, y0 - h, 'lm') + K.t(x0 + w, y0 + 16, ex, 's tm', 'end') + K.t(x0 + 4, y0 - h - 4, ey, 's tm', 'start');
  return { texMil, ejes };
})();

// ═══════════════════════════════════════════════════════ Lección 1 · la mesa del cartógrafo ═══════════════════════════════════
SIM.modelos['pr-grupos'] = {
  alto: 140, v: { a: 12, b: 18, g: 1 },
  mandos: { g: { min: 1, max: 6, paso: 1, et: 'Tamaño de cada grupo' } },
  calc: v => ({ ok: v.a % v.g === 0 && v.b % v.g === 0 }),
  dib(v, K, c) {
    let h = K.t(170, 18, 'grupos iguales en las dos filas', 's tm');
    [[v.a, 52, 'fA'], [v.b, 104, 'fG']].forEach(([n, y, cls]) => {
      const llenos = Math.floor(n / v.g);
      for (let q = 0; q < llenos; q++) h += K.r(26 + q * v.g * 16 - 7, y - 11, v.g * 16 - 2, 22, 'fc', 6);
      for (let i = 0; i < n; i++) h += K.c(26 + i * 16, y, 5, i < llenos * v.g ? cls : 'fM');
    });
    return h + K.t(170, 134, c.ok ? `${v.a / v.g} : ${v.b / v.g}` : 'sobran puntos', c.ok ? 'ta' : 'tf');
  },
  lee: (v, c) => (c.ok ? `$${v.a} : ${v.b} = ${v.a / v.g} : ${v.b / v.g}$` : `$${v.a} \\div ${v.g}$ o $${v.b} \\div ${v.g}$ no da exacto`),
  dice: (v, c) => (v.g === 6 ? 'Grupos de 6 caben exactos en las dos: 12 : 18 = 2 : 3, la forma más corta.'
    : c.ok ? `Grupos de ${v.g} caben exactos: queda ${v.a / v.g} : ${v.b / v.g}. ¿Sirve un grupo más grande?` : `Con grupos de ${v.g} sobran puntos: ese tamaño no parte las dos filas.`),
};

SIM.modelos['pr-receta'] = {
  alto: 140, v: { k: 1 },
  mandos: { k: { min: 1, max: 5, paso: 1, et: 'Veces la receta' } },
  calc: v => ({ ha: 2 * v.k, le: 3 * v.k }),
  dib(v, K, c) {
    let h = K.t(12, 46, 'harina', 's', 'start') + K.t(12, 96, 'leche', 's', 'start');
    for (let i = 0; i < c.ha; i++) h += K.r(64 + i * 17, 32, 13, 20, 'fz', 3);
    for (let i = 0; i < c.le; i++) h += K.r(64 + i * 17, 82, 13, 20, 'fg', 3);
    return h + K.t(170, 128, `diferencia ${c.le - c.ha} · razón ${c.ha} : ${c.le}`, 's tm');
  },
  lee: (v, c) => `$${c.ha} : ${c.le} = 2 : 3$`,
  dice: (v, c) => `${c.ha} de harina y ${c.le} de leche: la leche lleva ${c.le - c.ha} más, pero la razón sigue en 2 : 3.`,
};

SIM.modelos['pr-cinta'] = {
  alto: 130, v: { m: 0 },
  mandos: { m: { min: 0, max: 5, paso: 0.5, et: 'Metros de cinta' } },
  calc: v => ({ cm: Math.round(v.m * 100) }),
  dib(v, K, c) {
    let h = K.r(26, 54, 56 * v.m, 22, 'fg', 2) + K.l(26, 54, 306, 54, 'lm') + K.l(26, 76, 306, 76, 'lm');
    for (let k = 0; k <= 50; k++) h += K.l(26 + k * 5.6, 54, 26 + k * 5.6, k % 10 === 0 ? 70 : k % 5 === 0 ? 64 : 59, 'lm');
    for (let m = 0; m <= 5; m++) h += K.t(26 + m * 56, 94, `${m} m`, 's tm') + K.t(26 + m * 56, 44, `${m * 100}`, 's tm');
    return h + K.t(26, 18, 'centímetros', 's tm', 'start') + K.t(26 + 56 * v.m, 118, `${simV(v.m)} m`, 's ta');
  },
  lee: (v, c) => `$${simX(v.m)}\\ \\text{m} = ${c.cm}\\ \\text{cm}$`,
  dice: (v, c) => `${simV(v.m)} m de cinta son ${c.cm} cm: cada metro tiene 100 cm.`,
};

SIM.modelos['pr-reparto'] = {
  alto: 140, v: { a: 1, b: 4, T: 60, c: 0 },
  mandos: { c: { min: 0, max: 100, paso: 1, et: 'Dónde va el corte' } },
  calc: v => { const parte = v.T / (v.a + v.b); return { parte, meta: v.a * parte, sale: v.c > v.T }; },
  dib(v, K, c) {
    const X = n => 30 + Math.min(n, v.T) / v.T * 280;
    let h = K.r(30, 58, X(v.c) - 30, 28, 'fA', 3) + K.r(X(v.c), 58, 310 - X(v.c), 28, 'fG', 3);
    for (let i = 1; i < v.a + v.b; i++) h += K.l(30 + i * 280 / (v.a + v.b), 52, 30 + i * 280 / (v.a + v.b), 92, 'lm d');
    h += K.l(X(v.c), 44, X(v.c), 100, 'la gr') + K.t(30, 40, `${Math.min(v.c, v.T)}`, 's ta', 'start') + K.t(310, 40, `${Math.max(0, v.T - v.c)}`, 's tg', 'end');
    return h + K.t(170, 124, `${v.T} en razón ${v.a} : ${v.b}: los trazos marcan ${v.a + v.b} partes`, 's tm');
  },
  lee: (v, c) => `$${Math.min(v.c, v.T)} : ${Math.max(0, v.T - v.c)}$${v.c === c.meta ? ` $= ${v.a} : ${v.b}$` : ''}`,
  dice: (v, c) => (c.sale ? `El corte se salió: la barra solo tiene ${v.T}.` : v.c === c.meta ? `Una parte vale ${c.parte}: ${v.a} ${v.a === 1 ? 'parte es' : 'partes son'} ${c.meta} y ${v.b} partes son ${v.T - c.meta}.`
    : `Queda ${v.c} : ${v.T - v.c}; a la izquierda van ${v.a} de las ${v.a + v.b} partes iguales.`),
};

SIM.modelos['pr-plano'] = {
  alto: 160, v: { esc: 50, real: 200, cm: 0 },
  mandos: { cm: { min: 0, max: 8, paso: 0.5, et: 'Alto de la puerta en el plano (cm)' } },
  calc: v => ({ m: v.cm * v.esc / 100 }),
  dib(v, K, c) {
    let h = K.r(16, 12, 180, 140, 'fc', 4);
    for (let y = 148; y > 14; y -= 16) h += K.l(16, y, 196, y, 'lr');
    h += K.r(84, 148 - v.cm * 16, 40, v.cm * 16, 'fz', 1) + K.t(24, 28, `plano 1 : ${v.esc}`, 's tm', 'start');
    h += K.t(270, 24, 'de verdad', 's tm') + K.r(252, 148 - v.real / 100 * 56, 36, v.real / 100 * 56, 'fG', 2) + K.c(306, 148 - 92, 7, 'fA') + K.r(300, 148 - 84, 12, 84, 'fA', 4);
    return h + K.t(270, 158, `${simV(v.real / 100)} m`, 's tg');
  },
  lee: (v, c) => `$${simX(v.cm)} \\cdot ${v.esc} = ${simX(v.cm * v.esc)}\\ \\text{cm} = ${simX(c.m)}\\ \\text{m}$`,
  dice: (v, c) => `En el plano mide ${simV(v.cm)} cm; de verdad serían ${simV(c.m)} m. La puerta mide ${simV(v.real / 100)} m.`,
};

SIM.modelos['pr-maqueta'] = {
  alto: 150, v: { k: 1 },
  mandos: { k: { min: 1, max: 4, paso: 1, et: 'Veces que crece cada lado' } },
  calc: v => ({ area: v.k * v.k }),
  dib(v, K, c) {
    let h = K.r(24, 60, 24, 24, 'fg', 2) + K.t(36, 104, 'baldosa', 's tm');
    for (let i = 0; i < v.k; i++) for (let j = 0; j < v.k; j++) h += K.r(130 + i * 24, 18 + j * 24, 23, 23, i === 0 && j === 0 ? 'fg' : 'fa', 2);
    return h + K.t(250, 60, `lado × ${v.k}`, 's ta', 'start') + K.t(250, 82, `área × ${c.area}`, 's tg', 'start') + K.t(178, 140, c.area === 1 ? 'cabe 1 baldosa' : `caben ${c.area} baldosas`, 's tm');
  },
  lee: (v, c) => `$\\text{lado} \\cdot ${v.k} \\;\\Rightarrow\\; \\text{área} \\cdot ${v.k}^2 = ${c.area}$`,
  dice: (v, c) => (v.k === 1 ? 'Lado por 1: la baldosa grande es igual a la pequeña.' : `El lado creció ${v.k} veces y caben ${v.k} filas de ${v.k}: el área creció ${c.area} veces.`),
};

// ═══════════════════════════════════════════════════════ Lección 2 · la tienda ═══════════════════════════════════════════════
SIM.modelos['pr-cien'] = {
  alto: 140, v: { p: 0 },
  mandos: { p: { min: 0, max: 100, paso: 5, et: 'Cuadritos pintados de cada cien' } },
  calc: v => ({ d: v.p / 100 }),
  dib(v, K, c) {
    let h = '';
    for (let k = 0; k < 100; k++) h += K.r(24 + (k % 10) * 12, 14 + Math.floor(k / 10) * 12, 11, 11, k < v.p ? 'fg' : 'fc', 1);
    return h + K.t(240, 44, `${v.p} %`, 'ta') + K.t(240, 74, `${v.p}/100`, 's') + K.t(240, 104, simV(c.d), 's tg');
  },
  lee: (v, c) => `$${v.p}\\% = \\tfrac{${v.p}}{100} = ${simX(c.d)}$`,
  dice: (v, c) => `${v.p} de cada 100 cuadritos: como decimal, ${simV(c.d)}.`,
};

SIM.modelos['pr-piezas'] = {
  alto: 130, v: { T: 900, d: 0, u: 0 },
  mandos: { d: { min: 0, max: 9, paso: 1, et: 'Piezas del 10 %' }, u: { min: 0, max: 9, paso: 1, et: 'Piezas del 1 %' } },
  calc: v => ({ pct: 10 * v.d + v.u, val: (10 * v.d + v.u) * v.T / 100 }),
  dib(v, K, c) {
    let h = K.r(30, 34, 280, 26, 'fc', 3);
    for (let i = 0; i < v.d; i++) h += K.r(30 + i * 28, 34, 27, 26, 'fA', 2);
    for (let i = 0; i < v.u; i++) h += K.r(30 + v.d * 28 + i * 2.8, 34, 2.4, 26, 'fG', 0);
    return h + K.t(30, 24, `${v.T} en total`, 's tm', 'start') + K.t(30, 88, `una del 10 % = ${v.T / 10}`, 's ta', 'start') + K.t(30, 110, `una del 1 % = ${v.T / 100}`, 's tg', 'start') + K.t(310, 99, `${c.pct} % = ${simV(c.val)}`, 's', 'end');
  },
  lee: (v, c) => `$${v.d} \\cdot ${v.T / 10} + ${v.u} \\cdot ${v.T / 100} = ${simX(c.val)}$`,
  dice: (v, c) => `${v.d} piezas del 10 % y ${v.u} del 1 %: el ${c.pct} % de ${v.T} es ${simV(c.val)}.`,
};

SIM.modelos['pr-total'] = {
  alto: 130, v: { parte: 9, pct: 30, T: 10 },
  mandos: { T: { min: 10, max: 60, paso: 1, et: 'Total que supones' } },
  calc: v => ({ sale: v.pct * v.T / 100 }),
  dib(v, K, c) {
    let h = '';
    for (let i = 0; i < 10; i++) h += K.r(30 + i * 28, 44, 27, 28, i < v.pct / 10 ? 'fg' : 'fc', 2);
    h += K.t(30 + v.pct / 10 * 14, 36, `${v.pct} % = ${simV(c.sale)}`, 's ta') + K.t(310, 36, `total ${v.T}`, 's tm', 'end');
    return h + K.r(100, 96, 140, 26, 'fz', 6) + K.t(170, 114, `${v.parte} son el ${v.pct} %`, 's');
  },
  lee: (v, c) => `$\\tfrac{${v.pct}}{100} \\cdot ${v.T} = ${simX(c.sale)}$`,
  dice: (v, c) => (simCasi(c.sale, v.parte) ? `El ${v.pct} % de ${v.T} es ${v.parte}: el 10 % vale ${simV(v.parte * 10 / v.pct)} y el total, 10 veces eso.` : `Si el total fuera ${v.T}, el ${v.pct} % sería ${simV(c.sale)}, no ${v.parte}.`),
};

SIM.modelos['pr-factor'] = {
  alto: 120, v: { P: 50, f: 1 },
  mandos: { f: { min: 0.5, max: 1.5, paso: 0.05, et: 'Factor que multiplica el precio' } },
  calc: v => ({ n: v.P * v.f, cambio: Math.round(Math.abs(1 - v.f) * 100) }),
  dib(v, K, c) {
    return K.t(20, 26, 'antes', 's tm', 'start') + K.r(80, 12, v.P * 3.2, 22, 'fg', 3) + K.t(86 + v.P * 3.2, 28, `${v.P}`, 's', 'start')
      + K.t(20, 76, 'ahora', 's tm', 'start') + K.r(80, 62, c.n * 3.2, 22, 'fA', 3) + K.t(Math.min(300, 86 + c.n * 3.2), 78, simV(c.n), 's', c.n * 3.2 > 214 ? 'end' : 'start') + K.t(170, 112, `× ${simV(v.f)}`, 'ta');
  },
  lee: (v, c) => `$${v.P} \\cdot ${simX(v.f)} = ${simX(c.n)}$`,
  dice: (v, c) => (simCasi(v.f, 1) ? 'Por 1 el precio no cambia.' : `× ${simV(v.f)}: el precio ${v.f < 1 ? 'baja' : 'sube'} ${c.cambio} % y queda en ${simV(c.n)} mil.`),
};

SIM.modelos['pr-cortes'] = {
  alto: 150, v: { N: 400, a: 25, b: 40, o: 0 },
  mandos: { o: { min: 0, max: 100, paso: 5, et: 'Los de once que juegan fútbol' } },
  calc: v => { const F = v.N * v.a / 100; return { F, pct: v.o / F * 100, meta: F * v.b / 100 }; },
  dib(v, K, c) {
    const w = v.a / 100 * 280;
    let h = K.t(30, 22, `colegio: ${v.N}`, 's tm', 'start') + K.r(30, 30, 280, 22, 'fc', 3) + K.r(30, 30, w, 22, 'fA', 3) + K.t(30 + w / 2, 46, `${c.F}`, 's');
    h += K.l(30, 52, 30, 92, 'lm d') + K.l(30 + w, 52, 310, 92, 'lm d') + K.t(310, 82, 'los de fútbol, en grande', 's tm', 'end');
    h += K.r(30, 94, 280, 24, 'fA', 3) + K.r(30, 94, Math.min(1, v.o / c.F) * 280, 24, 'fG', 3);
    return h + K.t(170, 140, `${v.o} de ${c.F}: el ${simV(c.pct)} %`, 's');
  },
  lee: (v, c) => `$\\tfrac{${v.o}}{${c.F}} = ${simX(c.pct)}\\%$`,
  dice: (v, c) => (v.o === c.meta ? `El ${v.b} % de los ${c.F} de fútbol son ${c.meta}: se saca del grupo, no del colegio.` : `${v.o} de los ${c.F} de fútbol son el ${simV(c.pct)} %; deben ser el ${v.b} %.`),
};

SIM.modelos['pr-ahorro'] = {
  alto: 160, v: { C: 100, r: 10, n: 0 },
  mandos: { n: { min: 0, max: 5, paso: 1, et: 'Años que pasan' } },
  calc: v => ({ S: v.C * (1 + v.r / 100) ** v.n }),
  dib(v, K, c) {
    let h = K.l(26, 140, 320, 140, 'lm');
    for (let k = 0; k <= v.n; k++) {
      const s = v.C * (1 + v.r / 100) ** k, hh = s * 0.75;
      h += K.r(40 + k * 52, 140 - hh, 32, hh, k === v.n ? 'fg' : 'fa', 3) + K.t(56 + k * 52, 136 - hh, simV(Math.round(s * 10) / 10), 's tm') + K.t(56 + k * 52, 156, `año ${k}`, 's tm');
    }
    return h;
  },
  lee: (v, c) => `$${v.C} \\cdot ${simX(1 + v.r / 100)}^{${v.n}} = ${simX(c.S)}$`,
  dice: (v, c) => (v.n === 0 ? `Hoy hay ${v.C}: mueve los años y mira cuánto crece.` : `En ${v.n} años hay ${simV(c.S)}: un ${simV((c.S / v.C - 1) * 100)} % más. Cada año se gana sobre lo ganado.`),
};

// ═══════════════════════════════════════════════════════ Lección 3 · la obra ═════════════════════════════════════════════════
SIM.modelos['pr-unitario'] = {
  alto: 140, v: { k: 6, P: 21000, n: 1 },
  mandos: { n: { min: 1, max: 10, paso: 1, et: 'Cuadernos' } },
  calc: v => ({ u: v.P / v.k, tot: v.P / v.k * v.n }),
  dib(v, K, c) {
    let h = K.t(20, 22, `${v.k} cuadernos cuestan ${simMil(v.P)}`, 's tm', 'start');
    for (let i = 0; i < v.n; i++) h += K.r(20 + i * 30, 40, 24, 40, i < v.k ? 'fa' : 'fg', 3) + K.l(24 + i * 30, 48, 40 + i * 30, 48, 'lm');
    return h + K.r(90, 98, 160, 30, 'fz', 6) + K.t(170, 118, `${simMil(c.tot)} pesos`, 's');
  },
  lee: (v, c) => `$${v.n} \\cdot ${PRX.texMil(c.u)} = ${PRX.texMil(c.tot)}$`,
  dice: (v, c) => `Uno vale ${simMil(v.P)} ÷ ${v.k} = ${simMil(c.u)}: ${v.n} cuestan ${simMil(c.tot)} pesos.`,
};

SIM.modelos['pr-tabla'] = {
  alto: 160, v: { j: 2, P: 7, n: 0 },
  mandos: { n: { min: 0, max: 10, paso: 1, et: 'Jugos' } },
  calc: v => ({ u: v.P / v.j, tot: v.P / v.j * v.n }),
  dib(v, K, c) {
    const X = n => 40 + n * 26, Y = p => 140 - p * 3.4;
    let h = PRX.ejes(K, 40, 140, 280, 126, 'jugos', 'mil');
    for (let n = 1; n <= 10; n++) h += K.c(X(n), Y(n * c.u), 2.5, n <= v.n ? 'fA' : 'fM');
    h += K.l(X(0), Y(0), X(v.n), Y(c.tot), 'la') + K.l(X(v.n), 140, X(v.n), Y(c.tot), 'lm d');
    return h + K.t(X(v.n), Y(c.tot) - 8, simV(c.tot), 's ta');
  },
  lee: (v, c) => `$${v.n} \\cdot ${simX(c.u)} = ${simX(c.tot)}$`,
  dice: (v, c) => `Un jugo vale ${v.P} ÷ ${v.j} = ${simV(c.u)} mil: ${v.n} jugos valen ${simV(c.tot)} mil.`,
};

SIM.modelos['pr-maquinas'] = {
  alto: 150, v: { u: 5, m: 1, h: 1 },
  mandos: { m: { min: 1, max: 6, paso: 1, et: 'Máquinas' }, h: { min: 1, max: 8, paso: 1, et: 'Horas' } },
  calc: v => ({ p: v.m * v.h * v.u }),
  dib(v, K, c) {
    let h = '';
    for (let i = 0; i < v.m; i++) h += K.r(20 + i * 50, 24, 40, 34, 'fz', 5) + K.c(40 + i * 50, 41, 9, 'fc');
    h += K.t(20, 82, `${v.h} h`, 's tm', 'start') + K.r(30, 96, 280, 18, 'fc', 3) + K.r(30, 96, c.p / 240 * 280, 18, 'fg', 3);
    return h + K.l(30 + 120 / 240 * 280, 90, 30 + 120 / 240 * 280, 120, 'lf d') + K.t(170, 140, `${c.p} piezas`, 's');
  },
  lee: (v, c) => `$${v.m} \\cdot ${v.h} \\cdot ${v.u} = ${c.p}$`,
  dice: (v, c) => `${v.m} máquinas en ${v.h} horas sacan ${c.p} piezas; una máquina saca ${v.u} por hora.`,
};

SIM.modelos['pr-inversa'] = {
  alto: 150, v: { W: 180, q: 6 },
  mandos: { q: { min: 3, max: 30, paso: 3, et: 'Litros por minuto de la llave' } },
  calc: v => ({ t: v.W / v.q }),
  dib(v, K, c) {
    const w = v.q * 8, hh = c.t * 2;
    return K.l(40, 144, 320, 144, 'lm') + K.l(40, 144, 40, 18, 'lm') + K.r(40, 144 - hh, w, hh, 'ag2', 0) + K.t(40 + w / 2, 140 - hh, `${simV(c.t)} min`, 's ta')
      + K.t(316, 136, 'litros por minuto', 's tm', 'end') + K.t(320, 30, `área = ${v.W}`, 's tg', 'end');
  },
  lee: (v, c) => `$${v.q} \\cdot ${simX(c.t)} = ${v.W}$`,
  dice: (v, c) => `A ${v.q} litros por minuto tarda ${simV(c.t)} min: el producto siempre da ${v.W}.`,
};

SIM.modelos['pr-recta'] = {
  alto: 150, v: { u: 1 },
  mandos: { u: { min: 1, max: 6, paso: 1, et: 'Precio de un kilo (mil)' } },
  calc: v => ({ fin: 5 * v.u }),
  dib(v, K, c) {
    const X = k => 40 + k * 52, Y = p => 136 - p * 3.9;
    let h = PRX.ejes(K, 40, 136, 280, 124, 'kilos', 'mil');
    for (let k = 1; k <= 5; k++) h += K.c(X(k), Y(k * v.u), 3, 'fA') + K.t(X(k), 150, k, 's tm');
    return h + K.l(X(0), Y(0), X(5), Y(c.fin), 'la gr') + K.t(X(5), Y(c.fin) - 8, `${c.fin}`, 's ta');
  },
  lee: v => `$\\text{precio} = ${v.u} \\cdot \\text{kilos}$`,
  dice: v => `Cada kilo suma ${v.u} mil: la recta sale del cero y sube ${v.u} por cada paso.`,
};

// ═══════════════════════════════════════════════════════ Lección 4 · la carretera ═══════════════════════════════════════════
SIM.modelos['pr-viaje'] = {
  alto: 120, v: { vel: 40, t: 0 },
  mandos: { t: { min: 0, max: 4, paso: 0.25, et: 'Horas de viaje' } },
  calc: v => ({ d: v.vel * v.t }),
  dib(v, K, c) {
    const X = km => 20 + km / 160 * 300;
    let h = K.r(14, 44, 312, 30, 'ag', 4);
    for (let k = 0; k <= 160; k += 20) h += K.l(X(k), 78, X(k), 84, 'lm') + K.t(X(k), 98, k, 's tm');
    return h + K.p([[X(c.d) - 16, 54], [X(c.d) + 12, 54], [X(c.d) + 18, 46], [X(c.d) - 10, 46]], 'fA') + K.t(170, 114, 'kilómetros', 's tm') + K.t(320, 26, `${v.vel} km/h`, 's tg', 'end');
  },
  lee: (v, c) => `$${v.vel} \\cdot ${simX(v.t)} = ${simX(c.d)}\\ \\text{km}$`,
  dice: (v, c) => `En ${simV(v.t)} h a ${v.vel} km/h la lancha lleva ${simV(c.d)} km.`,
};

SIM.modelos['pr-cambio'] = {
  alto: 140, v: { tasa: 4000, d: 0 },
  mandos: { d: { min: 0, max: 60, paso: 5, et: 'Dólares' } },
  calc: v => ({ p: v.d * v.tasa }),
  dib(v, K, c) {
    let h = K.t(20, 22, `1 dólar = ${simMil(v.tasa)} pesos`, 's tm', 'start');
    for (let i = 0; i < v.d / 5; i++) h += K.r(24 + i * 22, 44, 18, 40, 'fa', 2);
    return h + K.r(70, 100, 200, 30, 'fz', 6) + K.t(170, 120, `${simMil(c.p)} pesos`, 's');
  },
  lee: (v, c) => `$${v.d} \\cdot ${PRX.texMil(v.tasa)} = ${PRX.texMil(c.p)}$`,
  dice: (v, c) => `${v.d} dólares son ${simMil(c.p)} pesos: cada dólar vale ${simMil(v.tasa)}.`,
};

SIM.modelos['pr-media'] = {
  alto: 140, v: { d: 240, v1: 80, v2: 40 },
  mandos: { v2: { min: 20, max: 120, paso: 10, et: 'Velocidad del segundo tramo (km/h)' } },
  calc: v => { const t1 = v.d / v.v1, t2 = v.d / v.v2; return { t1, t2, m: 2 * v.d / (t1 + t2) }; },
  dib(v, K, c) {
    return K.t(20, 22, 'horas de cada tramo', 's tm', 'start') + K.r(60, 34, c.t1 * 20, 22, 'fA', 3) + K.t(24, 50, `${v.v1}`, 's', 'start')
      + K.r(60, 66, c.t2 * 20, 22, 'fG', 3) + K.t(24, 82, `${v.v2}`, 's', 'start') + K.t(66 + c.t1 * 20, 50, `${simV(c.t1)} h`, 's tm', 'start')
      + K.t(Math.min(300, 66 + c.t2 * 20), 82, `${simV(c.t2)} h`, 's tm', c.t2 * 20 > 230 ? 'end' : 'start') + K.t(170, 124, `media: ${simV(c.m)} km/h`, 's ta');
  },
  lee: (v, c) => `$\\dfrac{${2 * v.d}}{${simX(c.t1)} + ${simX(c.t2)}} = ${simX(c.m)}$`,
  dice: (v, c) => (v.v2 === v.v1 ? `Los dos tramos a ${v.v1}: la media es ${v.v1} km/h.` : `Tramo 2 en ${simV(c.t2)} h: media de ${simV(c.m)} km/h, no el promedio ${simV((v.v1 + v.v2) / 2)}.`),
};

SIM.modelos['pr-alcance'] = {
  alto: 130, v: { vent: 75, va: 40, vb: 65, t: 0 },
  mandos: { t: { min: 0, max: 6, paso: 0.5, et: 'Horas' } },
  calc: v => { const a = v.vent + v.va * v.t, b = v.vb * v.t; return { a, b, gap: a - b }; },
  dib(v, K, c) {
    const X = km => 20 + Math.min(km, 400) / 400 * 300;
    let h = K.r(14, 40, 312, 50, 'fz', 4) + K.l(20, 65, 320, 65, 'ls d');
    h += K.r(X(c.a) - 12, 46, 24, 12, 'fG', 3) + K.r(X(c.b) - 12, 72, 24, 12, 'fA', 3);
    for (let k = 0; k <= 400; k += 100) h += K.t(X(k), 108, k, 's tm');
    return h + K.t(20, 26, `adelante: ${v.va} km/h`, 's tg', 'start') + K.t(320, 26, `atrás: ${v.vb} km/h`, 's ta', 'end');
  },
  lee: (v, c) => `$${v.vent} - ${v.vb - v.va} \\cdot ${simX(v.t)} = ${simX(c.gap)}$`,
  dice: (v, c) => (simCasi(c.gap, 0) ? `A las ${simV(v.t)} h lo alcanza: ${v.vent} km entre ${v.vb - v.va} por hora.` : c.gap > 0 ? `A las ${simV(v.t)} h le faltan ${simV(c.gap)} km: descuenta ${v.vb - v.va} por hora.` : `Ya lo pasó: va ${simV(-c.gap)} km adelante.`),
};

SIM.modelos['pr-minutos'] = {
  alto: 130, v: { km: 9, h: 2, m: 0 },
  mandos: { m: { min: 0, max: 55, paso: 5, et: 'Minutos de más' } },
  calc: v => { const dec = v.h + v.m / 60; return { dec, vel: v.km / dec }; },
  dib(v, K, c) {
    const a = (90 - v.m * 6) * Math.PI / 180;
    let h = K.c(70, 64, 46, 'fc');
    for (let k = 0; k < 12; k++) { const b = (90 - k * 30) * Math.PI / 180; h += K.l(70 + 40 * Math.cos(b), 64 - 40 * Math.sin(b), 70 + 46 * Math.cos(b), 64 - 46 * Math.sin(b), 'lm'); }
    h += K.sec(70, 64, 34, 90 - v.m * 6, 90, 'ag') + K.l(70, 64, 70 + 38 * Math.cos(a), 64 - 38 * Math.sin(a), 'la gr') + K.c(70, 64, 3, 'fk');
    return h + K.t(220, 44, `${v.h} h ${v.m} min`, 's') + K.t(220, 72, `= ${simV(c.dec)} h`, 's ta') + K.t(220, 104, `${simV(c.vel)} km/h`, 's tg');
  },
  lee: (v, c) => `$${v.h} + \\tfrac{${v.m}}{60} = ${simX(c.dec)}\\ \\text{h}$`,
  dice: (v, c) => `${v.h} h ${v.m} min son ${simV(c.dec)} h: ${v.km} km en ese tiempo dan ${simV(c.vel)} km/h.`,
};

SIM.modelos['pr-grafica'] = {
  alto: 150, v: { vel: 20 },
  mandos: { vel: { min: 20, max: 100, paso: 10, et: 'Velocidad (km/h)' } },
  calc: v => ({ fin: 4 * v.vel }),
  dib(v, K, c) {
    const X = h => 40 + h * 65, Y = km => 136 - km * 0.3;
    let h = PRX.ejes(K, 40, 136, 280, 124, 'horas', 'km');
    for (let k = 1; k <= 4; k++) h += K.l(X(k), 136, X(k), 140, 'lm') + K.t(X(k), 150, k, 's tm');
    return h + K.l(X(0), Y(0), X(4), Y(c.fin), 'la gr') + K.t(X(4) - 4, Y(c.fin) - 6, `${c.fin} km`, 's ta', 'end');
  },
  lee: v => `$\\text{pendiente} = ${v.vel}\\ \\text{km/h}$`,
  dice: v => `A ${v.vel} km/h la recta sube ${v.vel} km por cada hora: más rápido, más empinada.`,
};

// La persecución en la gráfica distancia–tiempo: el camión sale con ventaja y el carro del cero; se cruzan donde lo alcanza.
SIM.modelos['pr-persigue'] = {
  alto: 170, v: { vent: 30, va: 40, vb: 20, T: 3, c: 1, a: 1, m: 1, x: 1, s: 0 },
  mandos: { vb: { min: 20, max: 100, paso: 5, et: 'Velocidad del carro (km/h)' } },
  calc: v => { const km = v.vent + v.va * v.T; return { km, t: v.vb > v.va ? v.vent / (v.vb - v.va) : Infinity, junto: simCasi(v.vb * v.T, km) }; },
  dib(v, K, c) {
    const X = h => 40 + h * 66, Y = km => 146 - km / 300 * 128, fin = Math.min(4, 300 / v.vb);
    let h = PRX.ejes(K, 40, 146, 280, 132, 'horas', 'km');
    for (let k = 1; k <= 4; k++) h += K.l(X(k), 146, X(k), 150, 'lm') + (k < 4 ? K.t(X(k), 162, k, 's tm') : '');   // el 4 queda bajo el rótulo «horas»
    for (let km = 100; km <= 300; km += 100) h += K.l(36, Y(km), 40, Y(km), 'lm') + K.t(34, Y(km) + 4, km, 's tm', 'end');
    if (v.c) h += K.l(X(0), Y(v.vent), X(4), Y(v.vent + 4 * v.va), 'lg gr') + K.t(X(0) + 6, Y(v.vent + v.va * 0.7) - 15, 'camión', 's tg', 'start');
    if (v.m) h += K.l(X(v.T), 146, X(v.T), Y(c.km), 'lm d') + K.c(X(v.T), Y(c.km), 4, 'fG') + K.t(X(v.T) - 8, Y(c.km) - 8, `${c.km} km`, 's tg', 'end');
    if (v.a) h += K.l(X(0), Y(0), X(fin), Y(v.vb * fin), 'la gr') + K.t(X(fin) - 4, Y(v.vb * fin) + 17, v.s ? `carro: ${v.vb} km/h` : 'carro', 's ta', 'end');
    if (v.x && c.t <= 4) h += K.c(X(c.t), Y(v.vb * c.t), 6, 'fo') + K.t(X(c.t), Y(v.vb * c.t) - 12, 'lo alcanza', 's to');
    return h;
  },
  lee: (v, c) => `$${v.vent} + ${v.va} \\cdot ${v.T} = ${c.km}$, carro: $${v.vb} \\cdot ${v.T} = ${v.vb * v.T}$`,
  dice: (v, c) => (c.junto ? `A las ${v.T} h los dos están en el km ${c.km}: las rectas se cruzan ahí.`
    : v.vb * v.T < c.km ? `A las ${v.T} h el carro va en ${v.vb * v.T} km y el camión en ${c.km}: le falta.` : `A las ${v.T} h el carro ya va en ${v.vb * v.T} km: lo pasó antes de esa hora.`),
};

// Dos llaves a la vez: el tanque partido en cuadritos; cada hora A llena los suyos y B los suyos, y se suman.
const prMcd = (a, b) => (b ? prMcd(b, a % b) : a);
SIM.modelos['pr-llaves'] = {
  alto: 160, v: { a: 10, b: 15, h: 0, s: 1, f: 0 },
  mandos: { h: { min: 0, max: 8, paso: 1, et: 'Horas abiertas las dos' } },
  calc: v => { const N = v.a * v.b / prMcd(v.a, v.b), pa = N / v.a, pb = N / v.b, echan = (pa + pb) * v.h; return { N, pa, pb, echan, llenos: Math.min(N, echan) }; },
  dib(v, K, c) {
    const cols = c.N <= 12 ? c.N : 10, filas = Math.ceil(c.N / cols), u = Math.min(26, 220 / cols), x0 = 170 - cols * u / 2, base = 132;
    let h = K.t(20, 18, `A sola: ${v.a} h`, 's ta', 'start') + K.t(320, 18, `B sola: ${v.b} h`, 's tg', 'end');
    if (!v.s) h += K.r(x0, base - filas * u, cols * u, filas * u, 'fc', 3);
    else for (let i = 0; i < c.N; i++) {
      const hora = i % (c.pa + c.pb), cls = i >= c.llenos ? 'fc' : hora < c.pa ? 'fA' : 'fG';
      h += K.r(x0 + (i % cols) * u, base - (Math.floor(i / cols) + 1) * u, u - 2, u - 2, cls, 2);
    }
    if (v.f) h += K.t(170, 38, `juntas: ${c.N / (c.pa + c.pb)} h, no ${v.a + v.b} h`, 's to');
    return h + K.t(170, 152, v.s ? `${Math.round(v.h)} h: ${Math.round(c.llenos)} de ${c.N} cuadritos${c.echan > c.N ? ', se rebosa' : ''}` : 'el tanque', 's');
  },
  lee: (v, c) => `$\\tfrac{1}{${v.a}} + \\tfrac{1}{${v.b}} = \\tfrac{${c.pa}}{${c.N}} + \\tfrac{${c.pb}}{${c.N}} = \\tfrac{${c.pa + c.pb}}{${c.N}}$`,
  dice: (v, c) => (v.h === 0 ? `Cada hora A llena ${c.pa} de ${c.N} cuadritos y B, ${c.pb}. Pasa las horas.`
    : c.echan > c.N ? `En ${v.h} h echarían ${c.echan} cuadritos y el tanque tiene ${c.N}: se rebosó.`
      : c.echan === c.N ? `En ${v.h} h llenan los ${c.N} cuadritos: el tanque entero.` : `En ${v.h} h llevan ${c.llenos} de ${c.N} cuadritos: falta.`),
};

// La pintura de una pared ampliada: la pequeña (2 cuadros) gasta 1 tarro; la grande se mide por cuántas pequeñas caben.
const prPared = (v0, K) => {
  const v = { ...v0, w: Math.round(v0.w), h: Math.round(v0.h) };
  const u = 20, cols = 2 * v.w, x0 = 120, base = 140;
  let h = K.t(46, 22, 'pequeña', 's tm') + K.t(46, base + 18, '1 tarro', 's tg');
  for (let i = 0; i < 2; i++) h += K.r(26 + i * u, base - u, u - 2, u - 2, 'fa', 2);
  for (let i = 0; i < cols; i++) for (let j = 0; j < v.h; j++) h += K.r(x0 + i * u, base - (j + 1) * u, u - 2, u - 2, (Math.floor(i / 2) + j * v.w) % 2 ? 'fA' : 'fa', 2);
  h += K.t(x0 + cols * u / 2, 22, 'grande', 's tm') + K.t(x0 + cols * u / 2, base + 18, `ancho × ${v.w}`, 's ta') + K.t(x0 + cols * u + 8, base - v.h * u / 2 + 4, `alto × ${v.h}`, 's ta', 'start');
  if (v.t) { for (let k = 0; k < v.w * v.h; k++) h += K.r(278 + (k % 2) * 22, 34 + Math.floor(k / 2) * 26, 16, 20, 'fG', 3); h += K.t(298, 104, `${v.w * v.h} tarros`, 's tg'); }
  return h;
};

// Un capítulo nuevo detrás de otro de una lección ya detallada: los pasos de los capítulos siguientes corren un número.
const prCapitulo = (id, tras, titulo, pasos) => {
  const L = EXPLORA[id], c = L ? L.caps.indexOf(tras) : -1;
  if (c < 0) return void XP_CAMBIA_FALLA.push(`${id} no tiene el capítulo «${tras}»`);
  L.caps.splice(c + 1, 0, titulo);
  L.pasos = L.pasos.map(p => (p.cap > c ? { ...p, cap: p.cap + 1 } : p));
  const fin = L.pasos.reduce((k, p, i) => (p.cap === c ? i : k), -1);
  L.pasos.splice(fin + 1, 0, ...pasos.map(p => ({ ...p, cap: c + 1 })));
  if (XP_DETALLE[id]) XP_DETALLE[id] = L.caps.length;
};

// ═══════════════════════════════════════════════════════ los cambios a cada explicación ══════════════════════════════════════
xpCambia('icf-ma-proporcion-1', {
  'Simplifica cada pareja': {
    ...simHaz('pr-grupos', 'En **Fracciones con barras** viste que 12/18 y 2/3 son la misma barra. Aquí igual: busca el grupo más grande que parte **12 : 18** exacto.', { mueve: ['g'], hasta: (c, v) => v.g === 6, sol: { g: 6 } }, 'Una razón se simplifica partiendo las dos cantidades en grupos iguales, como una fracción.'),
    conecta: 'icf-ma-base-2' },
  'En un salón hay 12 niñas': simHaz('pr-receta', 'Una receta lleva **2** tazas de harina por **3** de leche. Hazla para **8** tazas de harina y mira qué cambia y qué no.',
    { mueve: ['k'], hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: 'Si multiplicas la receta, ¿qué se mantiene igual?', ops: ['La diferencia entre leche y harina', 'La razón harina : leche', 'Las dos cosas'], bien: 1, porque: 'La diferencia creció de 1 a 4 tazas; la razón siguió en 2 : 3.' } },
    'Multiplicar las dos cantidades cambia la diferencia, pero conserva la razón.'),
  'Mueve el punto y escribe': simHaz('pr-cinta', 'Multiplicar por 100 corre el punto dos lugares. Estira la cinta hasta **2.5 m** y mira los centímetros.', { mueve: ['m'], hasta: (c, v) => v.m === 2.5, sol: { m: 2.5 } }, 'Por 10, por 100 o por 1 000: el punto corre a la derecha tantos lugares como ceros.'),
  'Pasa **3.5 m**': simHaz('pr-cinta', 'El cartógrafo mide con una cinta. Estírala hasta que marque **350 cm** y mira cuántos metros son.', { mueve: ['m'], hasta: (c, v) => v.m === 3.5, sol: { m: 3.5 } }, 'Un metro tiene 100 cm: de metros a centímetros se multiplica por 100.'),
  'Reparte 60 en razón 1 : 4': simHaz('pr-reparto', 'Reparte **60** en razón **1 : 4**: pon el corte de la barra.', { v: { a: 1, b: 4, T: 60, c: 0 }, mueve: ['c'], hasta: (c, v) => v.c === 12, sol: { c: 12 } }, 'Para repartir en razón a : b se cuentan a + b partes iguales y se halla cuánto vale una.'),
  'Una limonada lleva **6** vasos': simHaz('pr-reparto', 'Una limonada lleva **6** vasos de agua por cada **5** de jugo y hacen falta **55** vasos. Corta: agua a la izquierda.', { v: { a: 6, b: 5, T: 55, c: 0 }, mueve: ['c'], hasta: (c, v) => v.c === 30, sol: { c: 30 },
    predice: { q: 'Con 55 vasos en razón 6 : 5, cada parte vale…', ops: ['5 vasos', '11 vasos', '6 vasos'], bien: 0, porque: 'Son 6 + 5 = 11 partes iguales: 55 ÷ 11 = 5 vasos cada una, y el agua lleva 6 partes.' } }, 'Con el total se cuentan las partes: 55 entre 11 partes da 5 por parte.'),
  'Se reparten **70** kilómetros': simHaz('pr-reparto', 'Con tres partes el primer corte separa una de las otras dos. Reparte **70** en **2 : 3 : 5**: la primera contra las demás va **2 : 8**.', { v: { a: 2, b: 8, T: 70, c: 0 }, mueve: ['c'], hasta: (c, v) => v.c === 14, sol: { c: 14 },
    predice: { q: 'Para repartir 70 en razón 2 : 3 : 5, una parte vale…', ops: ['7', '35', '10'], bien: 0, porque: 'Son 2 + 3 + 5 = 10 partes iguales: cada una vale 70 ÷ 10 = 7.' } }, 'Con tres partes se cuentan todas (2 + 3 + 5 = 10) y cada corte cae en múltiplos de una parte.'),
  '**Fer** puso **20** mil': simHaz('pr-receta', 'La receta va **2** de harina por **3** de leche. Ya echaste **10** tazas de harina: multiplica la receta hasta igualarlas y lee la leche.', { mueve: ['k'], hasta: (c, v) => v.k === 5, sol: { k: 5 } }, 'Si conoces una parte, cuentas cuántas veces cabe su número de la razón y multiplicas las otras.'),
  'Plano 1 : 50': simHaz('pr-plano', 'Plano a escala **1 : 50**. Una puerta mide **2 m** de alto: dibújala con su altura en el plano.', { mueve: ['cm'], hasta: (c, v) => v.cm === 4, sol: { cm: 4 } }, 'En escala 1 : 50, cada centímetro del plano son 50 cm de verdad: medio metro.'),
  'Escala **1 : 40 000**': simHaz('pr-plano', 'Otro plano, ahora a escala **1 : 25**. La misma puerta de **2 m**: dibújala con su altura en este plano.', { v: { esc: 25, real: 200, cm: 0 }, mueve: ['cm'], hasta: (c, v) => v.cm === 8, sol: { cm: 8 } }, 'Medida real = medida del dibujo × la escala; al revés se divide: 200 ÷ 25 = 8 cm.'),
  'Resuelve sin caer en las trampas': simHaz('pr-reparto', 'La trampa: dividir entre uno de los números. Reparte **45** en razón **4 : 5**, sin dividir entre 4 ni entre 5.', { v: { a: 4, b: 5, T: 45, c: 0 }, mueve: ['c'], hasta: (c, v) => v.c === 20, sol: { c: 20 }, predice: { q: 'Para repartir 45 en razón 4 : 5, primero…', ops: ['45 ÷ 4', '45 ÷ 9', '45 ÷ 5'], bien: 1, porque: 'Son 4 + 5 = 9 partes iguales: cada una vale 5.' } }, 'En un reparto se divide entre la suma de las partes, nunca entre una sola.'),
  $: { ...simHaz('pr-maqueta', 'Lo que sigue: en **Cuadrado y raíz** el área crece con el cuadrado. Triplica el lado de la baldosa y mira cuántas veces crece su área.',
    { mueve: ['k'], hasta: (c, v) => v.k === 3, sol: { k: 3 }, predice: { q: 'Si cada lado de una baldosa se triplica, su área…', ops: ['se triplica', 'se multiplica por 9', 'crece 3 unidades'], bien: 1, porque: 'Caben 3 filas de 3 baldosas: el área se multiplica por 3 × 3 = 9.' } },
    'Si cada medida se multiplica por k, el área se multiplica por k · k.'), prepara: 'icf-ma-potencias-1' },
});

xpCambia('icf-ma-proporcion-2', {
  'Escribe el **40 %**': { ...simHaz('pr-cien', 'En **Decimales y el porcentaje como factor** el 40 % ya era 0.4. Pinta el **40 %** de la cuadrícula y mira sus tres escrituras.', { mueve: ['p'], hasta: (c, v) => v.p === 40, sol: { p: 40 } }, 'Un porcentaje es una razón contra 100: 40 % = 40/100 = 0.4.'), conecta: 'icf-ma-base-3' },
  'Pon las **cuatro** piezas': simHaz('pr-piezas', 'Arma el **13 %** de **900** con piezas del 10 % y del 1 %.', { mueve: ['d', 'u'], hasta: c => c.pct === 13, sol: { d: 1, u: 3 } }, 'El 10 % y el 1 % se sacan corriendo el punto; con ellos se arma cualquier porcentaje.'),
  'Nueve son el 30 %': simHaz('pr-total', '**9** son el **30 %** de un grupo. Mueve el total hasta que su 30 % sea justo 9.', { mueve: ['T'], hasta: (c, v) => v.T === 30, sol: { T: 30 } }, 'Si 9 son el 30 %, el 10 % es 3 y el total, 10 veces 3.'),
  '**22** niños son el **55 %**': simHaz('pr-total', '**18** son el **45 %** de un grupo. Mueve el total hasta que su 45 % sea justo 18.', { v: { parte: 18, pct: 45, T: 10 }, mueve: ['T'], hasta: (c, v) => v.T === 40, sol: { T: 40 } }, 'Para el total, la parte se divide entre el porcentaje escrito como decimal: 18 ÷ 0.45 = 40.'),
  'Escribe el factor que corresponde': simHaz('pr-factor', 'Una camisa de **50** mil **baja 20 %**. Busca el factor que deja el precio nuevo.',
    { mueve: ['f'], hasta: (c, v) => simCasi(v.f, 0.8), sol: { f: 0.8 }, predice: { q: 'Bajar 20 % es multiplicar por…', ops: ['0.2', '0.8', '1.2'], bien: 1, porque: 'Queda el 80 % del precio: el factor es 0.8, no 0.2.' } },
    'Bajar un porcentaje es multiplicar por 1 menos ese porcentaje; subirlo, por 1 más.'),
  'En un colegio de 400': simHaz('pr-cortes', 'En un colegio de **400**, el **25 %** juega fútbol y, de esos, el **40 %** es de once. Pon cuántos son de once.',
    { mueve: ['o'], hasta: (c, v) => v.o === 40, sol: { o: 40 }, predice: { q: 'El 40 %, ¿de quiénes se saca?', ops: ['De los 400 del colegio', 'De los que juegan fútbol', 'De los que no juegan fútbol'], bien: 1, porque: 'Se saca del grupo de fútbol: el 40 % de 100 son 40, no 160.' } },
    'Un porcentaje de un porcentaje se saca del grupo que quedó, no del total.'),
  'Un mueble de **400** mil': simHaz('pr-factor', 'Ya rebajado, un pedido queda en **60** mil y el envío le suma **15 %**. Busca el factor que da el precio final.', { v: { P: 60, f: 1 }, mueve: ['f'], hasta: (c, v) => simCasi(v.f, 1.15), sol: { f: 1.15 } }, 'Cada cambio se aplica sobre el precio que dejó el anterior: el envío multiplica el rebajado por 1.15.'),
  'Resuelve sin caer en las trampas': simHaz('pr-cortes', 'La trampa: sacar el segundo porcentaje del total. En un colegio de **200**, la mitad juega fútbol y de esos el **30 %** es de once.', { v: { N: 200, a: 50, b: 30, o: 0 }, mueve: ['o'], hasta: (c, v) => v.o === 30, sol: { o: 30 } }, 'El 30 % se saca de los 100 que juegan, no de los 200: son 30.'),
  $: { ...simHaz('pr-ahorro', 'Lo que sigue: en **finanzas** el interés de cada año se gana sobre lo ya ganado. Mueve los años de un ahorro al **10 %** hasta dos.',
    { mueve: ['n'], hasta: (c, v) => v.n === 2, sol: { n: 2 }, predice: { q: 'Con 10 % cada año, en dos años el ahorro crece…', ops: ['20 %', '21 %', '19 %'], bien: 1, porque: 'El segundo 10 % se saca de 110: crece 21 %.' } },
    'Dos aumentos seguidos se multiplican: 1.1 · 1.1 = 1.21.'), prepara: 'icf-ma-finanzas-1' },
});

xpCambia('icf-ma-proporcion-3', {
  '6 cuadernos cuestan 21 000': { ...simHaz('pr-unitario', 'Como en **Razones y escalas**, todo sale de cuánto vale **una** parte. **6** cuadernos cuestan **21 000**: lleva la pila a **10**.',
    { mueve: ['n'], hasta: (c, v) => v.n === 10, sol: { n: 10 }, predice: { q: 'Si 6 cuadernos cuestan 21 000, 10 cuestan…', ops: ['25 000: son 4 más', '35 000', 'Más de 40 000'], bien: 1, porque: 'Uno vale 3 500 y 10 valen 35 000: se multiplica, no se suma la diferencia.' } },
    'En una directa se halla lo que vale uno y se multiplica.'), conecta: 'icf-ma-proporcion-1' },
  '**8** litros de pintura': simHaz('pr-unitario', '**4** cuadernos cuestan **10 000**. Uno sale con punto en miles: lleva la pila a **6**.', { v: { k: 4, P: 10000, n: 1 }, mueve: ['n'], hasta: (c, v) => v.n === 6, sol: { n: 6 } }, 'El valor de uno puede tener punto: 2.5 mil son 2 500 pesos.'),
  '3 boletas cuestan 24 mil': simHaz('pr-tabla', '**3** jugos cuestan **12** mil. Mueve los jugos hasta **7** y mira la recta.', { v: { j: 3, P: 12, n: 0 }, mueve: ['n'], hasta: (c, v) => v.n === 7, sol: { n: 7 } }, 'Si una crece, la otra crece en la misma razón: el doble de jugos, el doble de precio.'),
  'Los jugos tienen precio fijo': simHaz('pr-tabla', '**2** jugos cuestan **7** mil. Mueve los jugos hasta los que se pagan con **21** mil.', { mueve: ['n'], hasta: (c, v) => v.n === 6, sol: { n: 6 } }, 'Con precio fijo, cada jugo suma lo mismo: los puntos quedan en una recta que sale del cero.'),
  '5 vacas en 2 días': simHaz('pr-maquinas', 'Una máquina saca **5** piezas por hora. Con **3** máquinas, ¿cuántas horas para **120** piezas?', { mueve: ['m', 'h'], hasta: (c, v) => v.m === 3 && c.p === 120, sol: { m: 3, h: 8 } }, 'Con tres cantidades se baja a lo que hace una máquina en una hora.'),
  '**4** recolectores llenan': simHaz('pr-maquinas', 'Una máquina saca **4** piezas por hora. Pon **5** máquinas y busca las horas para **120** piezas.', { v: { u: 4, m: 1, h: 1 }, mueve: ['m', 'h'], hasta: (c, v) => v.m === 5 && c.p === 120, sol: { m: 5, h: 6 } }, 'Del equipo se baja a uno en una hora y de ahí se sube al tiempo pedido.'),
  'Una llave de **12** litros por minuto': simHaz('pr-inversa', 'Un tanque de **180** litros. Busca la llave que lo llena en **10** minutos.',
    { mueve: ['q'], hasta: (c, v) => v.q === 18, sol: { q: 18 }, predice: { q: 'Si la llave echa el doble de litros por minuto, el tiempo…', ops: ['se duplica', 'se vuelve la mitad', 'no cambia'], bien: 1, porque: 'El producto no cambia: el doble de caudal, la mitad de tiempo.' } },
    'En una inversa el producto no cambia: el rectángulo cambia de forma, no de área.'),
  'Resuelve sin caer en las trampas': simHaz('pr-inversa', 'La trampa: tratar una inversa como directa. Un tanque de **240** litros: busca la llave que lo llena en **20** minutos.', { v: { W: 240, q: 6 }, mueve: ['q'], hasta: (c, v) => v.q === 12, sol: { q: 12 }, predice: { q: 'Con 6 L/min tarda 40 min. Con 12 L/min tardará…', ops: ['80 min', '20 min', '46 min'], bien: 1, porque: 'Es inversa: el doble de caudal, la mitad de tiempo.' } }, 'Antes de la cuenta se pregunta: si una sube, ¿la otra sube o baja?'),
  'Es una proporción **directa**': simHaz('pr-tabla', '**5** jugos cuestan **20** mil. Mueve los jugos hasta **8**: es la x de la regla de tres.', { v: { j: 5, P: 20, n: 0 }, mueve: ['n'], hasta: (c, v) => v.n === 8, sol: { n: 8 } }, 'En la directa, x = 8 · 20 ÷ 5: se multiplica en cruz y se divide por el que queda.'),
  $: { ...simHaz('pr-recta', 'Lo que sigue: en **Pendiente**, una directa es una recta que sale del cero y su inclinación es el valor de uno. Sube el precio del kilo a **4** mil.',
    { mueve: ['u'], hasta: (c, v) => v.u === 4, sol: { u: 4 }, predice: { q: 'Si el kilo sube de precio, la recta de precios…', ops: ['se empina más', 'se corre hacia arriba sin girar', 'no cambia'], bien: 0, porque: 'Sigue saliendo del cero, pero cada kilo suma más: se empina.' } },
    'El valor de uno es la inclinación de la recta de una proporción directa.'), prepara: 'icf-ma-lineal-1' },
});

xpCambia('icf-ma-proporcion-4', {
  'Una lancha va a **40 km/h**': { ...simHaz('pr-viaje', 'Como en la **Regla de tres**, distancia y tiempo son directas si la velocidad no cambia. Mueve el reloj hasta que la lancha lleve **100 km**.',
    { mueve: ['t'], hasta: (c, v) => v.t === 2.5, sol: { t: 2.5 } }, 'Distancia = velocidad × tiempo: a 40 km/h, cada hora suma 40 km.'), conecta: 'icf-ma-proporcion-3' },
  'Un ciclista hace 36 km': simHaz('pr-viaje', 'Una tasa dice cuánto por cada uno. La lancha lenta va a **20** km por cada hora: mueve el reloj hasta que lleve **30 km**.', { v: { vel: 20, t: 0 }, mueve: ['t'], hasta: (c, v) => v.t === 1.5, sol: { t: 1.5 } }, 'Una tasa compara dos magnitudes distintas: kilómetros por cada hora, pesos por cada kilo.'),
  '40 dólares son 160 000': simHaz('pr-cambio', '**40** dólares son **160 000** pesos. ¿Cuántos dólares son **100 000** pesos? Mueve la pila de billetes.', { mueve: ['d'], hasta: (c, v) => v.d === 25, sol: { d: 25 } }, 'Primero la tasa, lo que vale un dólar; luego se divide o se multiplica por ella.'),
  'Un bus recorre 100 km a 80': simHaz('pr-viaje', 'Ahora va a **60** km/h. Mueve el reloj hasta que lleve **150 km** y mira el tiempo con punto.', { v: { vel: 60, t: 0 }, mueve: ['t'], hasta: (c, v) => v.t === 2.5, sol: { t: 2.5 } }, 'Tiempo = distancia ÷ velocidad: 150 ÷ 60 = 2.5 h, que son 2 horas y media.'),
  'Dos tramos de **240** km': simHaz('pr-media', 'Dos tramos de **240** km: el primero a **80** km/h. Pon el segundo a **120** y mira la velocidad media.',
    { mueve: ['v2'], hasta: (c, v) => v.v2 === 120, sol: { v2: 120 }, predice: { q: '¿La velocidad media será el promedio de 80 y 120?', ops: ['Sí, 100 km/h', 'No, menos de 100', 'No, más de 100'], bien: 1, porque: 'Se pasa más tiempo en el tramo lento: la media es 96 km/h.' } },
    'La velocidad media es toda la distancia entre todo el tiempo.'),
  'Uno va a 40 y otro lo sigue a 65': simHaz('pr-alcance', 'Uno va a **40** km/h con **75** km de ventaja y otro lo sigue a **65**. Mueve el reloj hasta el alcance.',
    { mueve: ['t'], hasta: c => simCasi(c.gap, 0), sol: { t: 3 }, predice: { q: 'Cada hora, el de atrás descuenta…', ops: ['65 km', '25 km', '105 km'], bien: 1, porque: 'Detrás, las velocidades se restan: 65 − 40 = 25 km por hora.' } },
    'Para alcanzar, la ventaja se divide entre la diferencia de velocidades.'),
  'Una bicicleta sale a **18** km/h': simHaz('pr-alcance', 'Un camión sale a **20** km/h y, cuando ya lleva **30** km, sale una moto a **50**. Mueve el reloj hasta que lo alcance.', { v: { vent: 30, va: 20, vb: 50, t: 0 }, mueve: ['t'], hasta: c => simCasi(c.gap, 0), sol: { t: 1 } }, 'Salir más tarde es dar ventaja: los kilómetros que ya lleva el primero se descuentan con la diferencia.'),
  'Una llave echa 12 litros por minuto': simHaz('pr-minutos', 'Una caminata de **6** km dura 1 hora y unos minutos. Pon **30** minutos y mira la hora con punto y la velocidad en km/h.', { v: { km: 6, h: 1, m: 0 }, mueve: ['m'], hasta: (c, v) => v.m === 30, sol: { m: 30 } }, 'Antes de dividir, las dos unidades deben casar: 30 minutos son 0.5 h.'),
  'Supón que un dólar vale **4 100**': simHaz('pr-cambio', 'Si un dólar vale **3 800** pesos, ¿cuántos dólares compras con **57 000**? Mueve la pila de billetes.', { v: { tasa: 3800, d: 0 }, mueve: ['d'], hasta: (c, v) => v.d === 15, sol: { d: 15 } }, 'De pesos a dólares se divide entre la tasa; de dólares a pesos se multiplica.'),
  'Una caminata de **9** km': simHaz('pr-minutos', 'Una caminata de **9** km dura 2 horas y 15 minutos. Pon los minutos y mira la hora con punto y la velocidad.', { mueve: ['m'], hasta: (c, v) => v.m === 15, sol: { m: 15 } }, '15 minutos son un cuarto de hora: 0.25, no 0.15.'),
  'Resuelve sin caer en las trampas': simHaz('pr-media', 'La trampa: promediar velocidades. Dos tramos de **90** km: el primero a **40** km/h. Pon el segundo a **120**.', { v: { d: 90, v1: 40, v2: 40 }, mueve: ['v2'], hasta: (c, v) => v.v2 === 120, sol: { v2: 120 }, predice: { q: '¿La media será 80, el promedio de 40 y 120?', ops: ['Sí, 80 km/h', 'No, menos de 80', 'No, más de 80'], bien: 1, porque: 'El tramo lento dura 2.25 h y el rápido 0.75 h: la media es 60.' } }, 'La velocidad media se saca con la distancia total y el tiempo total.'),
  $: { ...simHaz('pr-grafica', 'Lo que sigue: en **Pendiente** la velocidad es la inclinación de la recta distancia–tiempo. Sube la velocidad a **80** km/h.',
    { mueve: ['vel'], hasta: (c, v) => v.vel === 80, sol: { vel: 80 }, predice: { q: 'Un carro más rápido deja en la gráfica una recta…', ops: ['más empinada', 'más plana', 'igual'], bien: 0, porque: 'En cada hora sube más kilómetros: la recta se empina.' } },
    'La velocidad es la pendiente de la recta distancia–tiempo.'), prepara: 'icf-ma-lineal-1' },
});

// Lo que los ejercicios piden y la explicación aún no enseñaba en su sitio: el área al ampliar (maqueta-pintura), la persecución
// en la gráfica (grafica-persecucion) y sumar lo que llena cada llave en una hora (llaves-juntas y la evaluación).
prCapitulo('icf-ma-proporcion-1', 'Paso a paso: del mapa a los kilómetros', 'Escala y área', [
  xpMira('dibujo', 'Cuando un dibujo se amplía, ¿cuánta **pintura** más gasta? La pintura cubre el **área**, y el área no crece igual que el lado.',
    { dib: prPared, v: { w: 1, h: 1, t: 0 }, alto: 170 }, [
      ['Una pared pequeña de dos cuadros se pinta con un tarro. Vamos a copiarla en grande.', {}],
      ['Si solo el ancho crece al doble, caben dos paredes pequeñas: dos tarros.', { w: 2 }],
      ['Pero en una ampliación crecen las dos medidas: el doble de ancho y el doble de alto.', { h: 2 }],
      ['Ahora caben dos filas de dos paredes pequeñas: son cuatro, no dos.', { t: 1 }, '$2 \\cdot 2 = 4$'],
      ['La pintura cubre el área, así que crece dos por dos: cuatro tarros.', {}, '$1 \\cdot 2^2 = 4$'],
    ], 'Si cada medida se multiplica por k, el área (y la pintura que la cubre) se multiplica por k · k.'),
  simHaz('pr-maqueta', '**Tu turno.** Una baldosa se amplía hasta que su **área** es **16** veces mayor. Mueve cuántas veces crece cada lado.',
    { mueve: ['k'], hasta: (c, v) => v.k === 4, sol: { k: 4 }, predice: { q: 'Para que el área crezca 16 veces, cada lado crece…', ops: ['16 veces', '8 veces', '4 veces'], bien: 2, porque: 'Caben 4 filas de 4 baldosas: el lado crece 4 veces y el área 4 · 4 = 16.' } },
    'Área 16 veces mayor: el lado crece 4 veces, porque 4 · 4 = 16.'),
]);
xpCambia('icf-ma-proporcion-4', {
  'Hay **120 km** de ventaja': viejo => [viejo,
    simMira('pr-persigue', 'La persecución también se **dibuja**: el tiempo va abajo, los kilómetros a la izquierda y cada vehículo es una **recta**.',
      { vent: 30, va: 40, vb: 50, T: 3, c: 0, a: 0, m: 0, x: 0, s: 0 }, [
        ['El tiempo va abajo, en horas, y la distancia a la izquierda, en kilómetros.', {}],
        ['El camión lleva 30 km de ventaja: su recta arranca en el 30 y sube 40 por hora.', { c: 1 }],
        ['A las 3 horas el camión va en 30 más 3 por 40: 150 km.', { m: 1 }, '$30 + 3 \\cdot 40 = 150$'],
        ['El carro sale del cero. Para alcanzarlo a las 3 h, su recta debe llegar a ese punto.', { a: 1 }],
        ['Donde las dos rectas se cruzan, los dos están en el mismo kilómetro a la misma hora.', { x: 1 }],
        ['La inclinación del carro es su velocidad: 150 entre 3, 50 km por cada hora.', { s: 1 }, '$150 \\div 3 = 50$'],
      ], 'En la gráfica distancia–tiempo, alcanzar es cruzarse; la velocidad es lo que sube la recta en una hora.'),
    simHaz('pr-persigue', '**Tu turno.** Un camión lleva **40 km** de ventaja a **50** km/h. Sube la velocidad del carro hasta que su recta corte la del camión a las **2** h.',
      { v: { vent: 40, va: 50, vb: 20, T: 2, c: 1, a: 1, m: 1, x: 1, s: 1 }, mueve: ['vb'], hasta: c => c.junto, sol: { vb: 70 } },
      'La recta del carro pasa por el punto del camión: 40 + 2 · 50 = 140 km, y 140 ÷ 2 = 70 km/h.')],
});
prCapitulo('icf-ma-proporcion-4', 'Paso a paso: salir más tarde', 'Trabajar juntas: sumar lo de una hora', [
  simMira('pr-llaves', 'Dos llaves llenan un tanque. Para saber cuánto tardan **juntas** no se suman las horas: se suma la **parte** del tanque que llena cada una en **una hora**.',
    { a: 10, b: 15, h: 0, s: 0, f: 0 }, [
      ['La llave A sola llena el tanque en 10 horas y la B sola, en 15. ¿Y abiertas las dos?', {}],
      ['Partimos el tanque en 30 cuadritos iguales, porque 30 se divide entre 10 y entre 15.', { s: 1 }],
      ['En una hora A llena la décima parte, 3 cuadritos, y B la quinceava parte, 2.', { h: 1 }, '$30 \\div 10 = 3,\\ 30 \\div 15 = 2$'],
      ['Juntas, en una hora llenan 3 más 2: 5 de 30, la sexta parte del tanque.', {}, '$\\tfrac{1}{10} + \\tfrac{1}{15} = \\tfrac{5}{30} = \\tfrac{1}{6}$'],
      ['Cada hora suman otros 5 cuadritos. A las 6 horas hay 30: el tanque está lleno.', { h: 6 }, '$30 \\div 5 = 6$'],
      ['Juntas tardan 6 horas, menos que la más rápida sola. Se suman las partes, no las horas.', { f: 1 }],
    ], 'Juntas llenan en una hora la suma de lo que llena cada una; el tanque entero tarda 1 entre esa suma.'),
  simHaz('pr-llaves', '**Tu turno.** Una llave sola llena un tanque en **3** horas y otra en **6**. Pasa las horas hasta que, abiertas las dos, quede lleno.',
    { v: { a: 3, b: 6, h: 0, s: 1, f: 0 }, mueve: ['h'], hasta: (c, v) => v.h === 2, sol: { h: 2 },
      predice: { q: 'Abiertas las dos, ¿cuánto tardan?', ops: ['9 horas: 3 + 6', 'Menos de 3 horas', '4.5 horas: el promedio'], bien: 1, porque: 'En una hora llenan 1/3 + 1/6 = 1/2 del tanque: tardan 2 horas.' } },
    'En una hora llenan $\\tfrac13 + \\tfrac16 = \\tfrac12$ del tanque: el tanque entero, en 2 horas.'),
]);

// «Así lo pregunta el examen»: la figura del problema en la hoja (figura.dib(K, n)), con las piezas de las escenas del mundo. Muestra
// los datos del enunciado; en la muestra, `fig` en un momento resalta el dato del que habla. En «Tu turno» no delata la opción.
const PRF = (() => {
  const gente = (K, x, y, cls = 'fA') => K.c(x, y - 15, 4, cls) + K.r(x - 4, y - 10, 8, 10, cls, 3);
  const carro = (K, x, y, cls = 'fA') => K.r(x - 15, y - 9, 30, 10, cls, 3) + K.r(x - 8, y - 15, 16, 7, cls, 3) + K.c(x - 8, y + 2, 3.5, 'fk') + K.c(x + 8, y + 2, 3.5, 'fk');
  const bandera = (K, x, y, cls = 'fG') => K.l(x, y, x, y - 26, '') + K.p([[x, y - 26], [x + 15, y - 21], [x, y - 15]], cls);
  const regla = (K, X, y, n) => { let s = K.l(X(0), y, X(n), y, 'lm'); for (let c = 0; c <= n; c++) s += K.l(X(c), y - 6, X(c), y, 'lm') + K.t(X(c), y + 15, c, 's tm'); return s + K.t(X(n) + 10, y + 15, 'cm', 's tm', 'start'); };
  // Lección 1, muestra: dos parques en el mapa, la regla y la escala. 1 · un centímetro del mapa; 2 · la escalera de unidades.
  const mapa = (K, n) => {
    const X = c => 52 + c * 38;
    let s = K.r(8, 6, 324, 122, 'fc', 6) + K.pl([[184, 8], [174, 40], [190, 70], [182, 90]], 'la d') + K.t(22, 28, 'escala 1 : 20 000', 's ta', 'start');
    s += K.l(X(0), 70, X(6), 70, 'lm d') + [0, 6].map(c => K.c(X(c), 70, 9, 'fG') + K.t(X(c), 52, 'parque', 's tg')).join('');
    s += regla(K, X, 104, 6);
    if (n === 1) s += K.l(X(0), 99, X(1), 99, 'la gr') + K.t(170, 150, '1 cm del mapa = 20 000 cm de verdad', 's ta');
    if (n === 2) s += K.t(60, 154, 'cm', 's ta') + K.ar(76, 150, 150, 150, 'lm') + K.t(113, 142, '÷ 100', 's tm') + K.t(170, 154, 'm', 's ta')
      + K.ar(184, 150, 262, 150, 'lm') + K.t(223, 142, '÷ 1 000', 's tm') + K.t(280, 154, 'km', 's ta');
    return s;
  };
  // Lección 1, «Tu turno»: el plano de una pieza a escala 1 : 200 y la pared que mide 4.5 cm en la regla.
  const plano = K => {
    const X = c => 40 + c * 40;
    let s = K.r(X(0), 30, X(4.5) - X(0), 70, 'fc', 0) + K.pl([[X(0), 30], [X(4.5), 30], [X(4.5), 100], [X(0), 100], [X(0), 30]], 'gr');
    s += K.l(X(0), 100, X(4.5), 100, 'la gr') + K.t((X(0) + X(4.5)) / 2, 90, '4.5 cm', 's ta') + K.t(236, 26, 'plano 1 : 200', 's tm', 'start');
    return s + regla(K, X, 124, 5);
  };
  // Lección 2: tres barras de precio (o de salario). n = 1 · los valores de verdad; 2 · lo que daría sumar los porcentajes.
  const barras = (K, filas, vals, n) => {
    const x0 = 40, w = x => x * 2.2;
    let s = '';
    filas.forEach((et, i) => {
      const y = 28 + i * 42;
      s += K.t(x0, y - 6, et, 's tm', 'start');
      if (!i || (n && vals)) s += K.r(x0, y, w(i ? vals[i] : 100), 20, i ? 'fa' : 'fG', 3) + (vals && n ? K.t(x0 + w(i ? vals[i] : 100) + 6, y + 15, `${simMil(vals[i] * 1000)}`, 's', 'start') : '');
      else s += K.r(x0, y, w(100), 20, 'fc', 3) + K.t(x0 + w(50), y + 15, '?', 's tm');
    });
    if (n === 2) s += K.l(x0 + w(50), 68, x0 + w(50), 92, 'lf d') + K.l(x0 + w(50), 110, x0 + w(50), 134, 'lf d') +K.t(x0 + w(50), 150, 'si se sumaran: 50 000', 's tf');
    return s;
  };
  // Lección 3, muestra: 4 pintores en 6 horas y 8 pintores en ? horas. 1 · las 12 horas de Sofía; 2 · el mismo trabajo, en 3 horas.
  const pintores = (K, n) => {
    const u = 13, x0 = 140, celdas = (y, k, cls) => Array.from({ length: k }, (_, i) => K.r(x0 + i * u, y, u - 2, 14, cls, 2)).join('');
    let s = K.t(20, 22, '4 pintores', 's tm', 'start') + K.t(20, 80, '8 pintores', 's tm', 'start');
    for (let i = 0; i < 4; i++) s += gente(K, 26 + i * 14, 58);
    for (let i = 0; i < 8; i++) s += gente(K, 26 + i * 14, 116, 'fG');
    s += celdas(44, 6, 'fg') + K.t(x0 + 6 * u + 4, 55, '6 h', 's ta', 'start');
    if (n === 1) s += celdas(102, 12, 'fc') + K.t(x0 + 12 * u + 4, 113, '12 h', 's tf', 'start') + K.t(170, 146, 'con más pintores, ¿más horas?', 's tf');
    else if (n === 2) s += celdas(102, 3, 'fg') + K.t(x0 + 3 * u + 4, 113, '3 h', 's to', 'start') + K.t(170, 146, '4 · 6 = 24 = 8 · 3', 's ta');
    else s += K.t(x0 + 4, 113, '? h', 's tm', 'start');
    return s;
  };
  // Lección 3, «Tu turno»: el mismo camino a 60 km/h en 3 horas y a 90 km/h en ? horas.
  const camino = K => [[50, 'fA', '60 km/h · 3 h'], [112, 'fG', '90 km/h · ? h']].map(([y, cls, et]) =>
    K.t(30, y - 24, et, 's tm', 'start') + K.r(24, y - 4, 286, 16, 'fz', 4) + K.l(30, y + 4, 304, y + 4, 'ls d') + carro(K, 46, y + 2, cls) + bandera(K, 312, y + 12)).join('');
  // Lección 4, muestra: el bus de A a B a 60 km/h, que sale a las 6:00. 1 · lo que no se sabe: cuántos km hay.
  const bus = (K, n) => {
    let s = K.r(30, 70, 280, 24, 'fz', 4) + K.l(36, 82, 304, 82, 'ls d') + K.c(30, 82, 7, 'fG') + K.c(310, 82, 7, 'fG') + K.t(30, 112, 'A', 's') + K.t(310, 112, 'B', 's');
    s += carro(K, 66, 84, 'fA') + K.t(66, 60, '60 km/h', 's ta') + K.c(170, 34, 13, 'fc') + K.l(170, 34, 170, 43, 'la') + K.l(170, 34, 170, 24, 'lm') + K.c(170, 34, 1.6, 'fk') + K.t(190, 38, 'sale a las 6:00', 's tm', 'start');
    if (n === 1) s += K.cota(30, 126, 310, 126, '¿cuántos km hay de A a B?', 'tf');
    return s;
  };
  // Lección 4, «Tu turno»: 500 000 pesos de un lado y los dólares que se reciben del otro.
  const billetes = K => {
    let s = '';
    for (let i = 0; i < 6; i++) s += K.r(34, 92 - i * 10, 84, 9, 'fg', 2);
    for (let i = 0; i < 3; i++) s += K.r(226, 92 - i * 10, 76, 9, 'fc', 2);
    return s + K.t(76, 120, '500 000 pesos', 's tg') + K.ar(132, 70, 208, 70, 'lm') + K.t(264, 52, '?', 'b tm') + K.t(264, 120, '¿cuántos dólares?', 's ta');
  };
  return { mapa, plano, barras, pintores, camino, bus, billetes };
})();
// Pone la figura en la muestra (en `en`) y marca los momentos que la redibujan; en «Tu turno», en el paso.
const prFig = (figura, fig = {}) => viejo => (viejo.tipo === 'muestra'
  ? { ...viejo, en: { ...viejo.en, figura }, momentos: viejo.momentos.map((m, i) => (fig[i] ? { ...m, fig: fig[i] } : m)) }
  : { ...viejo, figura });
xpCambia('icf-ma-proporcion-1', {
  'dos parques quedan a 6 cm': prFig({ alto: 164, alt: 'Mapa con dos parques a 6 cm en la regla y la escala 1 : 20 000.', dib: PRF.mapa }, { 0: 1, 3: 2 }),
  'una pared mide 4.5 cm': prFig({ alto: 148, alt: 'Plano a escala 1 : 200 con una pared que mide 4.5 cm en la regla.', dib: PRF.plano }),
});
xpCambia('icf-ma-proporcion-2', {
  'Pedro dice que en total': prFig({ alto: 158, alt: 'El precio, el precio después de rebajar 30 % y después de rebajar otro 20 %.',
    dib: (K, n) => PRF.barras(K, ['precio', 'después de − 30 %', 'después de − 20 % del rebajado'], [100, 70, 56], n) }, { 1: 1, 3: 2, 5: 1 }),
  'Juan dice que en total': prFig({ alto: 130, alt: 'El salario, después de subir 10 % un año y después de subir otro 10 %.',
    dib: K => PRF.barras(K, ['salario', 'año 1: + 10 %', 'año 2: + 10 % más'], null, 0) }),
});
xpCambia('icf-ma-proporcion-3', {
  'Sofía calcula para 8': prFig({ alto: 156, alt: 'Cuatro pintores tardan 6 horas; ocho pintores, ? horas.', dib: PRF.pintores }, { 1: 1, 4: 2 }),
  'Leo calcula a 90': prFig({ alto: 136, alt: 'El mismo camino a 60 km/h en 3 horas y a 90 km/h en ? horas.', dib: PRF.camino }),
});
xpCambia('icf-ma-proporcion-4', {
  'cuánto tarda un bus de A a B': prFig({ alto: 152, alt: 'Un bus en la vía de A a B, a 60 km/h, que sale a las 6:00.', dib: PRF.bus }, { 1: 1 }),
  'cuántos dólares se reciben por 500 000': prFig({ alto: 132, alt: 'Billetes de 500 000 pesos y una pila de dólares que no se sabe.', dib: PRF.billetes }),
});

// Los ejercicios nuevos, cada uno detrás del capítulo que lo prepara.
EXPLORA['icf-ma-proporcion-1'].practica = {
  'Paso a paso: ¿saben igual?': ['jarra-sabor'], 'Paso a paso: partir de una parte': ['foto-marco'],
  'Paso a paso: del mapa a los kilómetros': ['pueblo-mapa', 'plano-repara'], 'Escala y área': ['maqueta-pintura'],
  'Paso a paso: escribir la solución': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
};
EXPLORA['icf-ma-proporcion-2'].practica = {
  'Paso a paso: hallar el total': ['salon-sillas'], 'Paso a paso: un precio que sube': ['etiqueta-lista'], 'Los cambios multiplican': ['dos-rebajas'],
  'Más difícil: el porcentaje de un porcentaje': ['salario-canasta'], 'Paso a paso: rebaja y envío': ['factura-cadena', 'completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
};
EXPLORA['icf-ma-proporcion-3'].practica = {
  'Paso a paso: el unitario con punto': ['bascula-mango'], 'Paso a paso: repartir el mismo trabajo': ['despensa-expedicion'], 'Paso a paso: del equipo a las horas': ['hornos-pan'],
  'Paso a paso: la prueba del doble': ['prueba-doble'], 'Paso a paso: resolver una inversa': ['cuadrilla-plazo', 'completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
};
EXPLORA['icf-ma-proporcion-4'].practica = {
  'Paso a paso: la velocidad media': ['media-carrera'], 'Paso a paso: dos que se acercan': ['bandera-encuentro'], 'Paso a paso: uno persigue a otro': ['grafica-persecucion'],
  'Paso a paso: salir más tarde': ['salida-justa'], 'Paso a paso: comprar con otra moneda': ['balanza-divisas', 'completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
};
;
//#archivo js/explora-ma-potencias.js
// Preicfes · Matemáticas · mundo icf-ma-potencias: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos: las fichas y casillas
// pasan a ser dibujos que se arrastran (el patio que crece, la bandera sobre la recta, el tren de ceros, la marca del exponente),
// y cada lección dice de dónde viene y a dónde lleva (conecta / prepara).
(() => {
  const SP = n => [...String(Math.round(n))].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const V = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const ML = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');

  // Cambia el paso cuyo texto (sin «Tu turno.») empieza así; `vez` elige entre pasos que empiezan igual. Conserva su capítulo y
  // su «Tu turno.».
  const cambia = (id, lista) => {
    const L = EXPLORA[id]; if (!L) return void XP_CAMBIA_FALLA.push(`${id} no tiene explicación`); const turno = '**Tu turno.** ', sin = p => (p.texto || '').replace(turno, '');
    for (const [ini, nuevo, vez = 0] of lista) {
      const hay = L.pasos.map((p, k) => (p.tipo !== 'muestra' && sin(p).startsWith(ini) ? k : -1)).filter(k => k >= 0);
      if (hay.length <= vez) { XP_CAMBIA_FALLA.push(`cambia: «${ini}» no está en ${id}`); continue; }
      const viejo = L.pasos[hay[vez]], q = { ...nuevo, cap: viejo.cap };
      if ((viejo.texto || '').startsWith(turno) && !q.texto.startsWith(turno)) q.texto = turno + q.texto;
      L.pasos.splice(hay[vez], 1, q);
    }
    XP_CAMBIA[id] = (XP_CAMBIA[id] || 0) + 1;
  };

  // ── Piezas ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
  // Un cuadrado que crece desde su esquina de arriba a la izquierda; se arrastra la esquina opuesta.
  const cuadro = (texto, o, idea) => {
    const { meta, max, u, x0 = 96, y0 = 18, min = 1, paso = 1, ref = 0, dice, pista } = o, malla = o.malla ?? (u >= 6), H = y0 + max * u + 26;
    return xpHaz('dibujo', texto, {
      dib: (v, K) => {
        const L = v.s * u;
        let h = (o.extra ? o.extra(K) : '') + K.r(x0, y0, max * u, max * u, 'fc d', 2);
        if (ref) h += K.r(x0, y0, ref * u, ref * u, 'fa d', 1);
        h += K.r(x0, y0, L, L, 'fg', 2);
        if (malla) { const n = Math.round(v.s / paso); for (let i = 1; i < n; i++) h += K.l(x0 + i * paso * u, y0, x0 + i * paso * u, y0 + L, 'ls') + K.l(x0, y0 + i * paso * u, x0 + L, y0 + i * paso * u, 'ls'); }
        return h + K.r(x0, y0, L, L, 'fn', 2) + K.t(x0 + L / 2, y0 + L + 18, `lado ${V(v.s)}`, 's ta');
      },
      v: { s: min }, metas: { s: meta }, alto: H, pista,
      manijas: [{ k: 's', min, max, paso, cara: 'xy', en: v => [x0 + v.s * u, y0 + v.s * u], de: (x, y) => ((x - x0) + (y - y0)) / 2 / u }],
      dice,
    }, idea);
  };
  // Banderas sobre una recta: una por clave, cada una a su altura.
  const banderas = (texto, o, idea) => {
    const { lo, hi, paso, ks, metas, cumple, sol, et, cada = paso, pista, dice } = o, X = x => 30 + (x - lo) / (hi - lo) * 280, yr = 46 + ks.length * 40;
    return xpHaz('dibujo', texto, {
      dib: (v, K) => {
        let h = K.l(22, yr, 318, yr, 'la gr');
        for (let x = lo; x <= hi + 1e-9; x += paso) {
          const m = Math.abs(Math.round((x - lo) / cada) * cada - (x - lo)) < 1e-9;
          h += K.l(X(x), yr - (m ? 6 : 3), X(x), yr + (m ? 6 : 3), 'la') + (m ? K.t(X(x), yr + 22, V(x), 's tm') : '');
        }
        ks.forEach((k, i) => { const y = 34 + i * 40; h += K.l(X(v[k]), y + 12, X(v[k]), yr, i ? 'lg d' : 'la d') + K.t(X(v[k]) + (X(v[k]) > 280 ? -18 : 18), y + 5, et[i], `b ${i ? 'tg' : 'ta'}`, X(v[k]) > 280 ? 'end' : 'start'); });
        return h;
      },
      v: Object.fromEntries(ks.map(k => [k, o.ini ?? lo])), ...(cumple ? { cumple, sol } : { metas }), alto: yr + 40, pista,
      manijas: ks.map((k, i) => ({ k, min: lo, max: hi, paso, cara: 'h', en: v => [X(v[k]), 34 + i * 40], de: x => lo + (x - 30) / 280 * (hi - lo) })),
      dice,
    }, idea);
  };
  // Un tren: la primera cifra y después ceros; se arrastra el final para poner o quitar ceros.
  const tren = (texto, o, idea) => {
    const { cifra = '1', meta, max = 10, cab = '', pista, dice } = o, w = 25, x0 = 34, y = 92;
    return xpHaz('dibujo', texto, {
      dib: (v, K) => {
        let h = cab ? K.t(170, 30, cab, 'b tm') : '';
        h += K.r(x0, y - 16, w - 4, 30, 'fG', 5) + K.t(x0 + (w - 4) / 2, y + 5, cifra, 'b');
        for (let i = 1; i <= v.n; i++) h += K.r(x0 + i * w, y - 16, w - 4, 30, 'fg', 5) + K.t(x0 + i * w + (w - 4) / 2, y + 5, '0', 'b');
        return h + K.t(170, y + 66, `${cifra} · 10${SP(v.n)}`, 's ta');
      },
      v: { n: 0 }, metas: { n: meta }, alto: 180, pista,
      manijas: [{ k: 'n', min: 0, max, paso: 1, cara: 'h', en: v => [x0 + (v.n + 1) * w + 8, y + 28], de: x => (x - 8 - x0) / w - 1 }],
      dice: dice || (v => `${cifra} con ${v.n} ceros: ${ML(+cifra * 10 ** v.n)}.`),
    }, idea);
  };
  // Una regla de exponentes de diez con una marca que se arrastra.
  const regla = (texto, o, idea) => {
    const { lo, hi, meta, cab, ini = 0, pista, dice } = o, X = e => 30 + (e - lo) / (hi - lo) * 280, y = 104;
    return xpHaz('dibujo', texto, {
      dib: (v, K) => {
        let h = K.t(170, 30, cab, 'b ta') + K.l(24, y, 316, y, 'la gr');
        for (let e = lo; e <= hi; e++) h += K.l(X(e), y - 5, X(e), y + 5, 'la') + ((e - lo) % 2 ? '' : K.t(X(e), y + 24, `10${SP(e)}`, 's tm'));
        return h + K.p([[X(v.e), y - 8], [X(v.e) - 7, y - 22], [X(v.e) + 7, y - 22]], 'fA');
      },
      v: { e: ini }, metas: { e: meta }, alto: 150, pista,
      manijas: [{ k: 'e', min: lo, max: hi, paso: 1, cara: 'h', en: v => [X(v.e), y - 40], de: x => lo + (x - 30) / 280 * (hi - lo) }],
      dice,
    }, idea);
  };

  // ── Lección 1 · Cuadrado y raíz cuadrada: el taller de baldosas ──────────────────────────────────────────────────────────
  const P1 = 'icf-ma-potencias-1';
  cambia(P1, [
    ['Pon el valor de cada cuadrado.', cuadro('Un tapete **cuadrado** está tejido con **64** cuadritos. Arrastra la esquina hasta que el tapete tenga justo esos cuadritos.',
      { meta: 8, max: 12, u: 16, pista: 'Busca el número que multiplicado por sí mismo da 64.', dice: v => `${v.s} · ${v.s} = ${v.s * v.s} cuadritos.` },
      'El lado es 8, porque 8 · 8 = 64: el área de un cuadrado es su lado al cuadrado.')],
    ['Un mosaico **cuadrado** tiene **484** piezas', cuadro('Un mosaico **cuadrado** tiene **484** piezas. Arrastra la esquina hasta el lado justo: termina en 2 o en 8.',
      { meta: 22, max: 26, u: 7, pista: 'Parte de 20 · 20 = 400 y sube de uno en uno.', dice: v => `${v.s} · ${v.s} = ${v.s * v.s} piezas.` },
      '22 · 22 = 484: van 22 piezas por lado.')],
    ['Pon el valor de cada potencia.', banderas('Lleva la bandera **A** al valor de $(-7)^2$ y la **B** al de $-7^2$.',
      { lo: -56, hi: 56, paso: 7, cada: 14, ini: 0, ks: ['a', 'b'], et: ['A', 'B'], metas: { a: 49, b: -49 }, pista: 'Mira si el menos está dentro del paréntesis: solo entonces se multiplica dos veces.' },
      '(−7)² = 49, porque el menos va dentro; −7² = −49, porque el cuadrado solo toma el 7.')],
    ['Calcula.', cuadro('Una baldosa de **1 m** de lado se parte en cien cuadritos. Arrastra la esquina hasta cubrir **0.49 m²**.',
      { meta: 0.7, max: 1, min: 0.1, paso: 0.1, u: 180, pista: 'Busca el número con punto que multiplicado por sí mismo da 0.49.', dice: v => `${V(v.s)} · ${V(v.s)} = ${V(v.s * v.s)} m².` },
      '0.7 · 0.7 = 0.49: un número con punto al cuadrado puede dar menos que él mismo.')],
    ['Estima $\\sqrt{40}$ paso a paso.', banderas('Pon la bandera donde va $\\sqrt{40}$, en décimas: el número que al cuadrado se acerca más a 40 **sin pasarse**.',
      { lo: 5, hi: 7, paso: 0.1, cada: 0.5, ini: 5, ks: ['r'], et: ['√40'], metas: { r: 6.3 }, pista: '36 y 49 encierran a 40. Prueba décimas después del 6.', dice: v => `${V(v.r)}² = ${V(v.r * v.r)}` },
      '6.3² = 39.69 y 6.4² = 40.96: √40 vale casi 6.3.')],
    ['Un cuadrado de **3 m** de lado se agranda a **49 veces**', cuadro('Un cuadrado de **3 m** de lado se agranda hasta tener **49 veces** su área. Arrastra la esquina hasta el lado nuevo.',
      { meta: 21, max: 30, u: 6, ref: 3, malla: false, pista: 'Si el área se multiplica por 49, el lado se multiplica por la raíz de 49.', dice: v => `El área quedó × ${V((v.s / 3) ** 2)}.` },
      '√49 = 7: el lado pasa de 3 a 21 m, y el área, de 9 a 441 m².')],
    ['Pon los **dos** números que al cuadrado dan **100**', banderas('Lleva las banderas **A** y **B** a los **dos** números distintos que al cuadrado dan **100**.',
      { lo: -12, hi: 12, paso: 1, cada: 4, ini: 0, ks: ['a', 'b'], et: ['A', 'B'], cumple: v => v.a * v.a === 100 && v.b * v.b === 100 && v.a !== v.b, sol: { a: 10, b: -10 }, pista: 'Uno es positivo; el otro está al otro lado del cero, igual de lejos.' },
      '10 · 10 = 100 y (−10) · (−10) = 100: dos números con el mismo cuadrado.')],
    ['Al revés: un marco **cuadrado** usa **100 cm**', cuadro('Al revés: un marco **cuadrado** usa **100 cm** de moldura en total. Arrastra la esquina hasta el lado justo.',
      { meta: 25, max: 30, u: 6, malla: false, pista: 'La moldura recorre los cuatro lados: reparte en cuatro partes iguales.', dice: v => `Lado ${v.s}: el marco usa ${4 * v.s} cm.` },
      '100 ÷ 4 = 25 cm por lado; el área sería 625 cm², pero aquí se pedía el borde.')],
  ]);
  xpCambia(P1, {
    '^': { ...cuadro('Ya usaste escalas: en un plano **1 : 100**, un patio cuadrado dibujado de **4 cm** de lado mide en la realidad 400 cm. Arrastra la esquina del patio real, en metros.',
      { meta: 4, max: 8, u: 22, x0: 120, extra: K => K.t(56, 30, 'plano 1 : 100', 's tm') + K.r(36, 44, 40, 40, 'fa', 1) + K.l(46, 44, 46, 84, 'ls') + K.l(56, 44, 56, 84, 'ls') + K.l(66, 44, 66, 84, 'ls') + K.l(36, 54, 76, 54, 'ls') + K.l(36, 64, 76, 64, 'ls') + K.l(36, 74, 76, 74, 'ls') + K.t(56, 102, '4 cm', 's ta') + K.ar(84, 64, 112, 64, 'lm'), pista: 'Cada centímetro del dibujo son cien de la realidad: pásalo a metros.', dice: v => `Lado ${v.s} m: el patio tiene ${v.s * v.s} m².` },
      'El patio real mide 4 m de lado y 4 · 4 = 16 m²: el área es el lado al cuadrado.'), conecta: 'icf-ma-proporcion-1' },
    '$': { ...cuadro('Lo que viene: los ceros. Un cuadrado de lado **10** tiene $10^2$ cuadritos y uno de lado 100, $100^2 = 10\\,000$. Arrastra hasta el lado de 100 cuadritos.',
      { meta: 10, max: 12, u: 15, pista: 'Diez por diez: un uno con dos ceros.', dice: v => `${v.s}² = ${v.s * v.s}` },
      '10² = 100: dos ceros. En la próxima lección los ceros se cuentan con potencias de diez.'), prepara: 'icf-ma-potencias-2' },
  });
  EXPLORA[P1].practica = {
    'Paso a paso: buscar el lado probando': ['patio-baldosas'], 'Paso a paso: colgar cuentas en la recta': ['reacomoda-baldosas'],
    'Paso a paso: exponente y menos': ['contra-cuadrado'], 'Paso a paso: afinar con décimas': ['raiz-semillas'],
    'Paso a paso: del área al lado nuevo': ['dos-patios'], 'Paso a paso: del área a la malla': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };

  // ── Lección 2 · Potencias de diez: el microscopio y el telescopio ────────────────────────────────────────────────────────
  const P2 = 'icf-ma-potencias-2';
  cambia(P2, [
    ['Junta los ceros', tren('Junta los ceros de $10^2 \\cdot 10^4$: arrastra el final del tren hasta tener el producto.',
      { meta: 6, cab: '10² · 10⁴', pista: 'Cuenta los ceros de cada factor y júntalos en un solo tren.' }, '10² · 10⁴ = 10⁶: dos ceros y cuatro ceros son seis.')],
    ['Estima **6 800 × 11**', tren('Estima **6 800 × 11**: redondea cada número a una cifra y arrastra el tren hasta la estimación.',
      { cifra: '7', meta: 4, cab: '6 800 × 11 ≈ ?', pista: '6 800 se redondea a 7 000 y 11 a 10: junta sus ceros.' }, '7 000 · 10 = 70 000 = 7 · 10⁴.')],
    ['Multiplica $(2 \\cdot 10^4) \\cdot (4 \\cdot 10^6)$', regla('Multiplica $(2 \\cdot 10^4) \\cdot (4 \\cdot 10^6)$: los números dan 8. Lleva la marca al exponente de la potencia de diez.',
      { lo: 0, hi: 14, meta: 10, cab: '(2 · 10⁴) · (4 · 10⁶) = 8 · 10^?', pista: 'Al multiplicar potencias de diez, los exponentes se suman.', dice: v => `8 · 10${SP(v.e)}` }, '4 + 6 = 10: el producto es 8 · 10¹⁰.')],
    ['Calcula $(9 \\cdot 10^8) \\div (3 \\cdot 10^2)$', regla('Divide $(9 \\cdot 10^8) \\div (3 \\cdot 10^2)$: los números dan 3. Lleva la marca al exponente que queda.',
      { lo: 0, hi: 12, meta: 6, cab: '(9 · 10⁸) ÷ (3 · 10²) = 3 · 10^?', pista: 'Al dividir potencias de diez, los exponentes se restan.', dice: v => `3 · 10${SP(v.e)}` }, '8 − 2 = 6: el cociente es 3 · 10⁶.')],
  ]);
  xpCambia(P2, {
    '^': { ...tren('Del cuadrado a los ceros: un cuadrado de lado **100** tiene $100 \\cdot 100$ cuadritos. Arrastra el final del tren hasta ese número.',
      { meta: 4, cab: '100 · 100', pista: 'Cien tiene dos ceros y se multiplica por otro cien.' }, '100 · 100 = 10 000: un uno con cuatro ceros, 10⁴.'), conecta: 'icf-ma-potencias-1' },
    '$': { ...regla('Lo que sigue: en notación científica **0.003** es 3 por una potencia de diez. Lleva la marca a su exponente: con él se comparan números muy pequeños.',
      { lo: -8, hi: 4, meta: -3, cab: '0.003 = 3 · 10^?', pista: 'Cuenta cuántos lugares corre el punto hasta dejar el 3 adelante.', dice: v => `3 · 10${SP(v.e)}` }, '0.003 = 3 · 10⁻³: el punto corre tres lugares.'), prepara: 'icf-ma-numeros-1' },
  });
  EXPLORA[P2].practica = {
    'Paso a paso: por 0.1 y por 0.01': ['diluye-gotas', 'pila-de-hojas'], 'Paso a paso: contar los lugares': ['rotula-muestra', 'regla-de-tamanos'],
    'Paso a paso: tamaños muy pequeños': ['zoom-de-diez'], 'Paso a paso: dividir y repartir': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };

  // ── Lección 3 · El plano cartesiano: la ciudad en cuadrícula ─────────────────────────────────────────────────────────────
  const P3 = 'icf-ma-potencias-3';
  const PX = x => 170 + x * 22, PY = y => 150 - y * 17;
  // Dos «Tu turno» de arrastrar el punto pasan a pregunta inversa: el punto ya está en el mapa y se escriben sus coordenadas
  // con fichas, en el orden (x, y). Mapa de −6 a 6 como el de la explicación detallada.
  const QX = x => 170 + x * 15, QY = y => 105 - y * 15, MN = n => String(n).replace('-', '−');
  const mapaPar = pinta => K => {
    let h = '';
    for (let i = -6; i <= 6; i++) h += K.l(QX(i), QY(-6), QX(i), QY(6), i ? 'lr' : 'lm') + K.l(QX(-6), QY(i), QX(6), QY(i), i ? 'lr' : 'lm');
    for (const i of [-4, -2, 2, 4]) h += K.t(QX(i), QY(0) + 13, MN(i), 's tm') + K.t(QX(0) - 5, QY(i) + 4, MN(i), 's tm', 'end');
    h += K.t(QX(6) + 5, QY(0) + 4, 'x', 's tm', 'start') + K.t(QX(0) + 9, QY(6) + 9, 'y', 's tm', 'start');
    return h + pinta(K) + K.t(100, 232, '(', 'B') + K.t(170, 236, ',', 'B') + K.t(240, 232, ')', 'B');
  };
  const pto = (K, x, y, s, dx, dy, a = 'start') => K.c(QX(x), QY(y), 4.5, 'fa') + K.t(QX(x) + dx, QY(y) + dy, s, 's ta', a);
  const par = (texto, pinta, fichas, meta, pista, idea) => xpHaz('fichas', texto, { slots: [{ x: 135, y: 224, w: 56 }, { x: 205, y: 224, w: 56 }], fichas, meta, alto: 250, pista, fondo: mapaPar(pinta) }, idea);
  cambia(P3, [
    ['La piscina del barrio está en $(2, -5)$', par('La **piscina** del barrio está marcada en el mapa. Pon sus coordenadas: primero la x, después la y.',
      K => pto(K, 2, -5, 'piscina', 8, 4), ['2', '−5', '5', '−2'], ['2', '−5'],
      'El primer número dice cuánto se camina de lado desde el origen; el segundo, de alto. Abajo es negativo.',
      '2 a la derecha y 5 hacia abajo: la piscina está en (2, −5).')],
    ['A, B y C son tres esquinas seguidas. Arrastra', par('A, B y C son tres esquinas seguidas de un rectángulo. Completa las coordenadas de la cuarta esquina, **D**.',
      K => K.pl([[5, 4], [-2, 4], [-2, 1]].map(([x, y]) => [QX(x), QY(y)]), 'la gr') + pto(K, 5, 4, 'A', 8, -7) + pto(K, -2, 4, 'B', -9, -7, 'end') + pto(K, -2, 1, 'C', -9, 14, 'end'),
      ['5', '1', '−2', '4'], ['5', '1'],
      'Desde C se repite el camino de B a A. D se queda en la misma línea parada que A y en la misma acostada que C.',
      'De B a A se avanzan 7 a la derecha; desde C se llega a D = (5, 1): la x de A y la y de C.')],
  ]);
  xpCambia(P3, {
    '^': { ...banderas('Como con los exponentes en una regla, aquí también se cuentan saltos: desde **−2**, da **5** pasos a la derecha sobre el eje x.',
      { lo: -6, hi: 6, paso: 1, cada: 2, ini: -2, ks: ['x'], et: ['aquí'], metas: { x: 3 }, pista: 'Cuenta de uno en uno desde el −2, pasando por el cero.' },
      'De −2, cinco pasos a la derecha llegan a 3: dos hasta el cero y tres más.'), conecta: 'icf-ma-potencias-2' },
    '$': { ...xpHaz('dibujo', 'Lo que viene: los puntos **(0, 1)** y **(1, 3)** suben 2 por cada paso a la derecha. Arrastra el punto de x = 2 hasta la altura que sigue.', {
      dib: (v, K) => {
        let h = '';
        for (let i = -1; i <= 3; i++) h += K.l(PX(i), PY(-1), PX(i), PY(7), 'ls');
        for (let j = -1; j <= 7; j++) h += K.l(PX(-1), PY(j), PX(3), PY(j), 'ls') + (j % 2 ? '' : K.t(PX(0) - 8, PY(j) + 4, j, 's tm', 'end'));
        h += K.l(PX(-1), PY(0), PX(3), PY(0), 'la') + K.l(PX(0), PY(-1), PX(0), PY(7), 'la');
        h += K.c(PX(0), PY(1), 5, 'fG') + K.c(PX(1), PY(3), 5, 'fG') + K.l(PX(2), PY(0), PX(2), PY(v.y), 'lm d');
        return h + K.t(PX(2), PY(0) + 16, '2', 's tm');
      },
      v: { y: 0 }, metas: { y: 5 }, alto: 176, pista: 'Repite el mismo salto: un paso a la derecha, dos hacia arriba.',
      manijas: [{ k: 'y', min: -1, max: 7, paso: 1, cara: 'v', en: v => [PX(2), PY(v.y)], de: (x, y) => (150 - y) / 17 }],
      dice: v => `(2, ${V(v.y)})`,
    }, 'Sube 2 por cada paso: en x = 2 llega a 5. Esa subida pareja es la pendiente de una función lineal.'), prepara: 'icf-ma-lineal-1' },
  });
  EXPLORA[P3].practica = {
    'Paso a paso: ubicar con signos': ['dron-programa'], 'Paso a paso: deslizar una figura': ['repara-traslado'],
    'Paso a paso: el espejo acostado': ['doble-espejo'], 'Paso a paso: la cuarta esquina': ['lote-esquinas'],
    'Paso a paso: el área de un terreno': ['punto-de-encuentro', 'completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };
})();
;
//#archivo js/explora-ma-numeros.js
// Preicfes · Matemáticas · mundo icf-ma-numeros: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Tres puestas en escena: la curadora del museo de escalas (fracciones, decimales y potencias de diez), la encuestadora de la
// feria de clubes (conjuntos y diagramas) y la pelota que baja por la escalera (sucesiones y límites).
(() => {
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = e => (e < 0 ? '⁻' : '') + String(Math.abs(e)).split('').map(d => SUP[+d]).join('');
  const rail = (K, x0, x1, y, n) => {
    let s = K.l(x0, y, x1, y, 'lm gr');
    for (let i = 0; i <= n; i++) { const x = x0 + i / n * (x1 - x0); s += K.l(x, y - 3, x, y + 3, 'lm'); }
    return s;
  };
  const primer = (txt, conecta) => old => ({ ...old, conecta, momentos: old.momentos.map((m, i) => (i ? m : { ...m, dice: txt })) });
  // «Así lo pregunta el examen»: la figura del problema va en la hoja (en `en` de la muestra o en el paso «Tu turno»);
  // `fig` en un momento la redibuja con ese n.
  const conFigura = (figura, figs = {}) => old => (old.tipo === 'muestra'
    ? { ...old, en: { ...old.en, figura }, momentos: old.momentos.map((m, i) => (figs[i] ? { ...m, fig: figs[i] } : m)) }
    : { ...old, figura });

  // ═════════════ Lección 1 · el museo de escalas ═════════════
  // La regla del museo: de lo diminuto a lo enorme, cada raya es una potencia de diez.
  const MUSEO = [['virus', -7], ['hormiga', -3], ['persona', 0], ['montaña', 3], ['país', 6]];
  const reglaMuseo = (v, K) => {
    const x = e => 30 + (e + 8) / 15 * 280;
    let s = K.r(20, 54, 300, 22, 'fc', 11);
    for (let e = -8; e <= 7; e++) s += K.l(x(e), 59, x(e), 71, 'lm') + (e % 2 === 0 ? K.t(x(e), 96, `10${sup(e)}`, 's tm') : '');
    MUSEO.slice(0, v.k).forEach(([n, e], i) => { s += K.c(x(e), 65, 6, 'fA') + K.t(x(e), 40 - (i % 2) * 14, n, 's ta'); });
    if (v.t) s += K.t(170, 128, v.t, 's tg');
    return s;
  };
  const barra8 = (v, K) => {
    let s = K.t(30, 30, 'una barra en 8 pedazos iguales', 's tm', 'start') + K.r(30, 40, 280, 40, 'fc', 4) + K.r(30, 40, v.n * 35, 40, 'fa', 4);
    for (let i = 1; i < 8; i++) s += K.l(30 + i * 35, 40, 30 + i * 35, 80, 'lm');
    return s + K.t(170, 126, `${v.n}/8`, 'b ta');
  };
  const cien = (v, K) => {
    let s = '';
    for (let i = 0; i < 100; i++) s += K.r(110 + (i % 10) * 12 + 0.5, 14 + Math.floor(i / 10) * 12 + 0.5, 11, 11, i < v.s * 5 ? 'fa' : 'fc', 1);
    for (let r = 1; r < 20; r++) if (r % 2) s += K.l(110 + 60, 14 + Math.floor(r / 2) * 12, 110 + 60, 26 + Math.floor(r / 2) * 12, 'lm');
    return s + rail(K, 30, 310, 170, 20) + K.t(30, 156, 'franjas de 5 casillas', 's tm', 'start');
  };
  const dosBarras = (v, K) => {
    const X = q => 40 + q * 270;
    let s = K.t(20, 46, '1/3', 'b tg', 'start') + K.t(20, 96, '1/4', 'b ta', 'start');
    s += K.r(40, 26, 270, 30, 'fc', 4) + K.r(40, 26, 90, 30, 'fg', 4) + K.r(40, 76, 270, 30, 'fc', 4) + K.r(40, 76, 67.5, 30, 'fa', 4);
    for (let i = 1; i < v.k; i++) s += K.l(X(i / v.k), 26, X(i / v.k), 106, 'lr');
    return s + rail(K, 38, 302, 150, 22) + K.t(170, 136, `${v.k} partes`, 's tm');
  };
  const coma = (v, K) => {
    const dig = '40000', x0 = 85;
    let s = K.t(170, 24, 'una vuelta a la Tierra: unos 40 000 km', 's tm');
    dig.split('').forEach((d, i) => { s += K.r(x0 + i * 34, 40, 30, 34, 'fa', 6) + K.t(x0 + i * 34 + 15, 63, d, 'b'); });
    const cx = x0 + v.c * 34 - 2;
    return s + K.l(cx, 80, cx, 88, 'lf') + K.c(cx, 78, 4.5, 'fF');
  };
  // La figura del examen: dos tamaños en la regla del museo (de 10⁻⁷ a 10⁻¹ m). a y b: [nombre, corto, número, exponente];
  // n = 1 los números de adelante, 2 las potencias, 3 olvidar la potencia, 4 dividir al revés, 5 la respuesta.
  const escalaFig = (a, b) => (K, n) => {
    const X = q => 30 + (q + 7) / 6 * 280, lg = o => o[3] + Math.log10(o[2]), xa = X(lg(a)), xb = X(lg(b));
    const fmt = q => String(Number(q.toPrecision(4)));
    let s = K.t(90, 16, `${a[1]}: ${a[2]} · 10${sup(a[3])} m`, 's ta') + K.t(250, 16, `${b[1]}: ${b[2]} · 10${sup(b[3])} m`, 's tg');
    s += K.r(24, 66, 292, 14, 'fc', 7);
    for (let e = -7; e <= -1; e++) s += K.l(X(e), 62, X(e), 84, 'lm') + K.t(X(e), 100, `10${sup(e)}`, 's tm');
    s += K.l(xa, 56, xa, 66, 'lm') + K.t(xa, 52, a[0], 's ta') + K.c(xa, 73, 6, 'fa');
    s += K.l(xb, 42, xb, 66, 'lm') + K.t(xb, 38, b[0], 's tg') + K.c(xb, 73, 6, 'fg');
    const veces = b[2] / a[2], pot = b[3] - a[3];
    if (n === 1) s += K.t(170, 136, `adelante: ${b[2]} ÷ ${a[2]} = ${fmt(veces)}`, 's ta');
    if (n === 2) s += K.l(X(a[3]), 112, X(b[3]), 112, 'lg gr') + K.l(X(a[3]), 107, X(a[3]), 117, 'lg') + K.l(X(b[3]), 107, X(b[3]), 117, 'lg')
      + K.t(170, 136, `potencias: 10${sup(b[3])} ÷ 10${sup(a[3])} = 10${sup(pot)}`, 's tg');
    if (n === 3) { const xg = X(lg(a) + Math.log10(veces)); s += K.c(xg, 73, 5, 'ff') + K.ar(xa, 112, xg, 112, 'lf') + K.t(170, 136, `solo × ${fmt(veces)}: no alcanza al ${b[1]}`, 's tf'); }
    if (n === 4) s += K.ar(xb, 112, xa, 112, 'lf') + K.t(170, 136, `al revés: ${a[2]} · 10${sup(a[3])} ÷ (${b[2]} · 10${sup(b[3])}) = ${fmt(1 / (veces * 10 ** pot))}`, 's tf');
    if (n === 5) s += K.ar(xa, 112, xb, 112, 'lo') + K.t(170, 136, `× ${fmt(veces)} y × 10${sup(pot)}: ${fmt(veces * 10 ** pot)} veces`, 's to');
    return s;
  };

  xpCambia('icf-ma-numeros-1', {
    '^': xpMira('dibujo', 'La curadora del **museo de escalas** ordena sus piezas en una regla donde cada raya es diez veces la anterior.', { dib: reglaMuseo, v: { k: 0, t: '' }, alto: 146 }, [
      ['En «Potencias de diez» viste que cada cero de más multiplica por diez: esa es la regla del museo.', {}],
      ['Un virus mide cerca de una diezmillonésima de metro: va muy a la izquierda.', { k: 1, t: 'virus: 10⁻⁷ m' }],
      ['Una hormiga, unas milésimas; una persona, cerca de un metro.', { k: 3, t: 'hormiga: 10⁻³ · persona: 10⁰' }],
      ['Una montaña, miles de metros; un país, millones.', { k: 5, t: 'montaña: 10³ · país: 10⁶' }],
      ['Con fracciones, decimales y potencias de diez, todo cabe en la misma regla.', { t: 'de lo diminuto a lo enorme' }],
    ], 'Cada raya de la regla es una potencia de diez: diez veces la anterior.'),
    'Una barra está partida en 8 pedazos': xpHaz('dibujo', 'La barra está partida en **8** pedazos iguales. Arrastra el borde de lo pintado hasta que la barra muestre **0.625**.', {
      dib: barra8, v: { n: 0 }, alto: 140, metas: { n: 5 },
      manijas: [{ k: 'n', min: 0, max: 8, paso: 1, cara: 'h', en: v => [30 + v.n * 35, 96], de: x => (x - 30) / 35 }],
      lee: v => `$\\tfrac{${v.n}}{8} = ${v.n} \\div 8 = ${v.n / 8}$`, dice: v => (v.n ? `${v.n} de 8 pedazos: divide ${v.n} entre 8.` : 'Arrastra el borde: cada pedazo es un octavo.'),
    }, '$\\tfrac{5}{8} = 5 \\div 8 = 0.625$: la raya de la fracción es una división.'),
    'Pon 9/20 como decimal': xpHaz('dibujo', 'La cuadrícula de 100 casillas está partida en **20** franjas de 5. Pinta las franjas de **3/20** y mira qué porcentaje es.', {
      dib: cien, v: { s: 0 }, alto: 186, metas: { s: 3 },
      manijas: [{ k: 's', min: 0, max: 20, paso: 1, cara: 'h', en: v => [30 + v.s * 14, 170], de: x => (x - 30) / 14 }],
      lee: v => `$\\tfrac{${v.s}}{20} = \\tfrac{${v.s * 5}}{100} = ${v.s * 5}\\,\\%$`, dice: v => `${v.s} franjas de 20 son ${v.s * 5} casillas de 100.`,
    }, '$\\tfrac{3}{20} = \\tfrac{15}{100} = 0.15 = 15\\,\\%$: amplificar a 100 da el porcentaje.'),
    'Pon 1/4 + 1/6': xpHaz('dibujo', 'Para sumar **1/3 + 1/4** hay que cortar las dos barras en partes del mismo tamaño. Corre los cortes hasta que los dos bordes caigan en una raya.', {
      dib: dosBarras, v: { k: 2 }, alto: 168, cumple: v => v.k % 12 === 0, sol: { k: 12 },
      manijas: [{ k: 'k', min: 2, max: 24, paso: 1, cara: 'h', en: v => [38 + (v.k - 2) * 12, 150], de: x => (x - 38) / 12 + 2 }],
      lee: v => (v.k % 12 ? `$${v.k}$ partes` : `$\\tfrac13 + \\tfrac14 = \\tfrac{${v.k / 3}}{${v.k}} + \\tfrac{${v.k / 4}}{${v.k}} = \\tfrac{${7 * v.k / 12}}{${v.k}}$`),
      dice: v => (v.k % 12 ? 'Algún borde aún queda entre dos rayas.' : 'Los dos bordes caen en una raya: ya se pueden sumar.'),
    }, '$\\tfrac13 + \\tfrac14 = \\tfrac{4}{12} + \\tfrac{3}{12} = \\tfrac{7}{12}$: partes del mismo tamaño.'),
    'Pon el exponente de 950 000': xpHaz('dibujo', 'Corre la coma de **40 000** hasta que adelante quede un número entre 1 y 10, y mira cómo sube el exponente.', {
      dib: coma, v: { c: 5 }, alto: 120, metas: { c: 1 },
      manijas: [{ k: 'c', min: 1, max: 5, paso: 1, cara: 'h', en: v => [85 + v.c * 34 - 2, 104], de: x => (x - 85 + 2) / 34 }],
      lee: v => `$40\\,000 = ${(40000 / 10 ** (5 - v.c)).toString()} \\cdot 10^{${5 - v.c}}$`,
      dice: v => `La coma corrió ${5 - v.c} lugares a la izquierda.`,
    }, '$40\\,000 = 4 \\cdot 10^4$: cada lugar a la izquierda sube el exponente en uno.'),
    'Una célula mide': conFigura({ alto: 148, alt: 'Una regla de potencias de diez con la célula entre 10⁻⁵ y 10⁻⁴ m y el grano de arena entre 10⁻⁴ y 10⁻³ m.', dib: escalaFig(['célula', 'célula', 2, -5], ['grano de arena', 'grano', 5, -4]) }, { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 }),
    'Un glóbulo rojo mide': conFigura({ alto: 148, alt: 'Una regla de potencias de diez con el glóbulo rojo entre 10⁻⁶ y 10⁻⁵ m y la hormiga entre 10⁻³ y 10⁻² m.', dib: escalaFig(['glóbulo rojo', 'glóbulo', 8, -6], ['hormiga', 'hormiga', 4, -3]) }),
    '$': xpMira('dibujo', 'La curadora cerró la sala: cada pieza quedó en su potencia. En la escalera del museo esas fracciones vuelven, cada vez más pequeñas.', { dib: reglaMuseo, v: { k: 5, t: '' }, alto: 146 }, [
      ['Fracción, decimal o potencia: el mismo número se puede escribir de varias formas.', { t: 'mismo número, otra forma' }],
      ['Para comparar, todo a decimal; para lo enorme o lo diminuto, potencias de diez.', { t: 'comparar: a decimal' }],
      ['En «Sucesiones y sus límites», una pelota que rebota a la mitad deja alturas cada vez menores.', { t: '8, 4, 2, …' }],
      ['Esas alturas son fracciones que se acercan a cero sin llegar nunca.', { k: 1, t: 'se acercan a cero' }],
    ], 'Las fracciones de hoy son los pasos de las sucesiones de mañana.'),
  });
  { const L = EXPLORA['icf-ma-numeros-1']; L.pasos[1].conecta = 'icf-ma-potencias-2'; L.pasos[L.pasos.length - 2].prepara = 'icf-ma-numeros-3'; }

  // ═════════════ Lección 2 · la feria de los clubes ═════════════
  const vennCuenta = (v, K) => {
    let s = K.r(20, 10, 300, 128, 'fn', 8) + K.c(130, 74, 54, 'fa') + K.c(210, 74, 54, 'fg');
    s += K.t(78, 30, 'dibujo: 14', 's ta') + K.t(262, 30, 'robótica: 11', 's tg');
    const i = Math.round(v.i);
    s += K.t(104, 80, 14 - i, 'b') + K.t(170, 80, i, 'b') + K.t(236, 80, 11 - i, 'b');
    return s + rail(K, 40, 304, 172, 11) + K.t(40, 158, 'los de los dos', 's tm', 'start');
  };
  const OPS = ['P ∪ Q', 'P ∩ Q', 'P − Q', 'Q − P'];
  const LET = [['a', 'p', 112, 64], ['o', 'p', 112, 96], ['e', 'pq', 170, 80], ['i', 'q', 228, 80]];
  const enOp = (op, z) => [z !== '', z === 'pq', z === 'p', z === 'q'][op];
  const vennOp = (v, K) => {
    let s = K.r(20, 10, 300, 128, 'fn', 8) + K.c(140, 80, 54, 'fn la') + K.c(200, 80, 54, 'fn lg') + K.t(84, 32, 'P', 'b ta') + K.t(256, 32, 'Q', 'b tg');
    LET.forEach(([l, z, x, y]) => { const on = enOp(v.op, z); s += K.c(x, y, 12, on ? 'fA' : 'fc') + K.t(x, y + 5, l, on ? 'b' : 's tm'); });
    s += rail(K, 60, 280, 172, 3);
    OPS.forEach((o, i) => { s += K.t(60 + i * 220 / 3, 196, o, v.op === i ? 's ta' : 's tm'); });
    return s;
  };
  const franjas = (v, K) => {
    const u = 6, x0 = 20, X = q => x0 + q * u;
    let s = K.t(X(0), 30, 'cine: 28', 's ta', 'start') + K.r(X(0), 36, 28 * u, 24, 'fa', 4);
    s += K.t(X(v.o), 82, 'teatro: 22', 's tg', 'start') + K.r(X(v.o), 88, 22 * u, 24, 'fg', 4);
    const cub = Math.max(28, v.o + 22);
    return s + K.l(X(0), 126, X(cub), 126, 'lf gr') + K.t(X(cub), 120, `cubierto: ${cub}`, 's tm', 'end');
  };
  const TP = { C: [150, 84, 62], r: 24 };
  const tpPos = v => [54 + 16 * v.i, 26 + 8 * v.j];
  const tpDentro = v => { const [x, y] = tpPos(v); return Math.hypot(x - TP.C[0], y - TP.C[1]) + TP.r <= TP.C[2]; };
  const teatro = (v, K) => {
    const [x, y] = tpPos(v);
    let s = K.r(20, 10, 300, 150, 'fn', 8) + K.c(TP.C[0], TP.C[1], TP.C[2], 'fn lg') + K.t(250, 40, 'cantan', 's tg');
    return s + K.c(x, y, TP.r, 'fa') + K.t(x, y + 4, 'teatro', 's');
  };

  xpCambia('icf-ma-numeros-2', {
    'Un **conjunto** es una colección bien definida': primer('En «Múltiplos, divisores y primos» listaste los múltiplos de un número: esa lista ya era un conjunto.', 'icf-ma-cuentas-3'),
    'De 30: 18 en A': xpHaz('dibujo', 'La encuestadora de la feria anota: **14** se apuntan a dibujo, **11** a robótica y **19** a alguno. Corre el número del centro hasta que todo cuadre.', {
      dib: vennCuenta, v: { i: 0 }, alto: 186, metas: { i: 6 },
      manijas: [{ k: 'i', min: 0, max: 11, paso: 1, cara: 'h', en: v => [40 + v.i * 24, 172], de: x => (x - 40) / 24 }],
      lee: v => `$${14 - v.i} + ${v.i} + ${11 - v.i} = ${25 - v.i}$`, dice: v => `Adentro hay ${25 - v.i} personas y deben ser 19.`,
    }, '$14 + 11 - 19 = 6$ están en los dos: al sumar los clubes, esos se cuentan dos veces.'),
    'P = {a, e, o}': xpHaz('dibujo', 'P = {a, e, o} y Q = {e, i}. Corre la perilla de la operación hasta que se iluminen **solo a y o**.', {
      dib: vennOp, v: { op: 0 }, alto: 206, metas: { op: 2 },
      manijas: [{ k: 'op', min: 0, max: 3, paso: 1, cara: 'h', en: v => [60 + v.op * 220 / 3, 172], de: x => (x - 60) / (220 / 3) }],
      lee: v => `$${OPS[v.op].replace('∪', '\\cup').replace('∩', '\\cap').replace('−', '-')}$`, dice: v => `${OPS[v.op]} ilumina ${LET.filter(([, z]) => enOp(v.op, z)).map(q => q[0]).join(', ') || 'nada'}.`,
    }, '$P - Q = \\{a, o\\}$: los de P que no están en Q.'),
    'En alguno hay 40': xpHaz('dibujo', 'Dos listas: **28** van al cine y **22** al teatro; en alguna de las dos hay **41**. Corre la franja del teatro hasta que lo cubierto sea 41.', {
      dib: franjas, v: { o: 28 }, alto: 150, metas: { o: 19 },
      manijas: [{ k: 'o', min: 0, max: 28, paso: 1, cara: 'h', en: v => [20 + (v.o + 11) * 6, 100], de: x => (x - 20) / 6 - 11 }],
      lee: v => `$28 + 22 - ${28 + 22 - Math.max(28, v.o + 22)} = ${Math.max(28, v.o + 22)}$`, dice: v => `Montadas: ${28 + 22 - Math.max(28, v.o + 22)} personas están en las dos listas.`,
    }, '$28 + 22 - 41 = 9$: lo que se monta es lo que se contó dos veces.'),
    'De 50 personas, 30 leen': xpHaz('dibujo', '**Todos** los que hacen teatro también cantan, y hay quien canta sin hacer teatro. Arrastra el círculo de teatro hasta que el dibujo lo diga.', {
      dib: teatro, v: { i: 0, j: 0 }, alto: 170, cumple: tpDentro, sol: { i: 6, j: 7 },
      manijas: [{ k: ['i', 'j'], min: [0, 0], max: [12, 16], paso: [1, 1], cara: 'xy', en: v => tpPos(v), de: (x, y) => [(x - 54) / 16, (y - 26) / 8] }],
      dice: v => (tpDentro(v) ? 'Nadie de teatro queda fuera de canto.' : 'Hay gente de teatro que no canta: así no.'),
    }, '«Todos los de teatro cantan»: el círculo de teatro va entero dentro del de canto.'),
    '$': xpMira('dibujo', 'La encuestadora cierra la feria con el diagrama lleno. Cada zona es un grupo que se puede contar sin repetir.', { dib: vennCuenta, v: { i: 0 }, alto: 186 }, [
      ['Del centro hacia afuera: primero los de los dos, luego los de un solo club.', { i: 3 }],
      ['La unión suma los dos grupos y quita una vez a los repetidos.', { i: 6 }, '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$'],
      ['En «Probabilidad simple», cada zona dividida entre el total es la probabilidad de caer en ella.', {}],
      ['Un diagrama bien lleno es la mitad de un problema de probabilidad.', {}],
    ], 'Contar sin repetir prepara la probabilidad: casos de la zona entre el total.'),
  });
  { const L = EXPLORA['icf-ma-numeros-2']; L.pasos[L.pasos.length - 2].prepara = 'icf-ma-azar-3'; }

  // ═════════════ Lección 3 · la escalera de los rebotes ═════════════
  const cuadros = (v, K) => {
    const s0 = Math.min(18, 260 / v.n), x0 = 170 - v.n * s0 / 2, y = 84;
    let s = '';
    for (let i = 0; i <= v.n; i++) s += K.l(x0 + i * s0, y - s0, x0 + i * s0, y, 'la gr');
    s += K.l(x0, y, x0 + v.n * s0, y, 'la gr') + K.l(x0, y - s0, x0 + v.n * s0, y - s0, 'la gr');
    return s + K.t(170, 116, `figura ${v.n}: ${1 + 3 * v.n} palillos`, 's ta') + rail(K, 40, 300, 150, 13);
  };
  const escalon = (v, K) => {
    let s = K.l(20, 150, 320, 150, 'lm gr');
    for (let n = 1; n <= 6; n++) { const h = 9 + (n - 1) * v.d, x = 30 + (n - 1) * 44; s += K.r(x, 150 - h * 3.4, 34, h * 3.4, n === 6 ? 'fg' : 'fa', 2) + K.t(x + 17, 166, n, 's tm'); }
    if (v.u) s += K.l(47, 150 - 9 * 3.4, 30 + 5 * 44 + 17, 150 - (9 + 5 * v.d) * 3.4, 'la d');   // las puntas en línea recta
    return s + K.t(30 + 5 * 44 + 17, 150 - (9 + 5 * v.d) * 3.4 - 6, Math.round(9 + 5 * v.d), 'b tg') + rail(K, 40, 300, 192, 5);
  };
  // Las figuras del examen. La tira: n = 0 solo la tira; 1 los tres primeros dobleces; 2 resalta el tercero; 3 sigue
  // achicándose hacia cero.
  const tiraFig = (K, n) => {
    const x0 = 140, u = 85, ET = ['sin doblar', '1 doblez', '2 dobleces', '3 dobleces', '4 dobleces'];
    let s = '';
    const filas = n === 0 ? 1 : n === 3 ? 5 : 4;
    for (let k = 0; k < filas; k++) {
      const y = 14 + k * 22, L = 2 / 2 ** k, on = n === 2 && k === 3;
      s += K.t(14, y + 11, n === 0 ? 'la tira: 2 m' : `${ET[k]}: ${L} m`, on ? 's tg' : 's ta', 'start') + K.r(x0, y, L * u, 14, on ? 'fg' : 'fa', 3);
    }
    if (n === 0) s += K.l(x0 + u, 8, x0 + u, 36, 'lf d') + K.t(170, 66, 'se dobla por la mitad, una y otra vez', 's tm');
    if (n === 2) s += K.t(170, 128, 'tras el tercer doblez: 0.25 m, no 0.5 m', 's tg');
    if (n === 3) s += K.t(170, 136, 'cada doblez, la mitad: se acerca a 0', 's to');
    return s;
  };
  const tanqueFig = K => K.r(40, 18, 90, 104, 'fa', 6) + K.l(34, 70, 136, 70, 'lf d') + K.ar(85, 124, 85, 140, 'la')
    + K.t(150, 46, 'hoy: 80 litros', 'b ta', 'start') + K.t(150, 76, 'cada semana se va', 's tm', 'start') + K.t(150, 94, 'la mitad de lo que hay', 's tm', 'start');
  const ronda = (v, K) => {
    let s = K.l(20, 140, 320, 140, 'lm gr');
    for (let n = 1; n <= 4; n++) { const q = 5 * v.r ** (n - 1), h = Math.min(110, q * 1.6), x = 50 + (n - 1) * 66; s += K.r(x, 140 - h, 40, h, n === 4 ? 'fg' : 'fa', 3) + K.t(x + 20, 132 - h, q, 's') + K.t(x + 20, 156, `ronda ${n}`, 's tm'); }
    return s + rail(K, 40, 300, 186, 4);
  };
  const pilas = (v, K) => {
    const t = k => 2 + 4 * (k - 1), S = 2 * v.n * v.n;
    let s = K.l(20, 150, 320, 150, 'lm gr');
    for (let k = 1; k <= 9; k++) { const h = t(k) * 3.4, x = 24 + (k - 1) * 32; s += K.r(x, 150 - h, 24, h, k <= v.n ? 'fa' : 'fc', 2) + K.t(x + 12, 166, t(k), 's tm'); }
    return s + K.t(310, 30, `suma de ${v.n}: ${S}`, 's ta', 'end') + rail(K, 40, 300, 196, 8);
  };

  xpCambia('icf-ma-numeros-3', {
    'Una **sucesión** es una lista en orden': primer('En «Potencias de diez» multiplicaste por diez una y otra vez: 10, 100, 1 000. Eso ya era una sucesión.', 'icf-ma-potencias-2'),
    'Con la regla 1 + 3n': xpHaz('dibujo', 'Con la regla 1 + 3n, arrastra hasta la figura que usa **31** palillos.', {
      dib: cuadros, v: { n: 1 }, alto: 166, metas: { n: 10 },
      manijas: [{ k: 'n', min: 1, max: 14, paso: 1, cara: 'h', en: v => [40 + (v.n - 1) * 20, 150], de: x => (x - 40) / 20 + 1 }],
      lee: v => `$1 + 3 \\cdot ${v.n} = ${1 + 3 * v.n}$`, dice: v => `La figura ${v.n} usa ${1 + 3 * v.n} palillos.`,
    }, '$1 + 3 \\cdot 10 = 31$: para el lugar n basta reemplazar n en la regla.'),
    '9, 13, 17…': xpHaz('dibujo', 'Una escalera empieza en **9** bloques y sube de a lo mismo. Arrastra el salto hasta que el escalón **6** tenga **29**.', {
      dib: escalon, v: { d: 1 }, alto: 206, metas: { d: 4 },
      manijas: [{ k: 'd', min: 1, max: 6, paso: 1, cara: 'h', en: v => [40 + (v.d - 1) * 52, 192], de: x => (x - 40) / 52 + 1 }],
      lee: v => `$9 + 5 \\cdot ${v.d} = ${9 + 5 * v.d}$`, dice: v => `Del escalón 1 al 6 hay cinco saltos de ${v.d}.`,
    }, 'Del 1 al 6 hay cinco saltos: $9 + 5 \\cdot 4 = 29$.'),
    '2, 10, 50…': xpHaz('dibujo', 'Un mensaje lo reciben **5** personas y cada una lo reenvía al mismo número. Arrastra el multiplicador hasta que en la ronda **4** lo reciban **40**.', {
      dib: ronda, v: { r: 1 }, alto: 200, metas: { r: 2 },
      manijas: [{ k: 'r', min: 1, max: 5, paso: 1, cara: 'h', en: v => [40 + (v.r - 1) * 65, 186], de: x => (x - 40) / 65 + 1 }],
      lee: v => `$5 \\cdot ${v.r}^3 = ${5 * v.r ** 3}$`, dice: v => `Se multiplica por ${v.r} en cada ronda.`,
    }, 'De la ronda 1 a la 4 hay tres multiplicaciones: $5 \\cdot 2^3 = 40$.'),
    'Una tira de papel de 2 m': conFigura({ alto: 146, alt: 'Una tira de papel de 2 m que se dobla por la mitad una y otra vez.', dib: tiraFig }, { 0: 1, 1: 2, 2: 1, 3: 3 }),
    'Un tanque pierde la mitad': conFigura({ alto: 144, alt: 'Un tanque lleno con 80 litros; cada semana se va la mitad de lo que hay.', dib: tanqueFig }),
    '2, 6, 10, 14…': xpHaz('dibujo', 'En la sucesión 2, 6, 10, 14… arrastra cuántos términos sumar hasta que la suma llegue a **72**.', {
      dib: pilas, v: { n: 1 }, alto: 210, metas: { n: 6 },
      manijas: [{ k: 'n', min: 1, max: 9, paso: 1, cara: 'h', en: v => [40 + (v.n - 1) * 32.5, 196], de: x => (x - 40) / 32.5 + 1 }],
      lee: v => `$S_{${v.n}} = ${2 * v.n * v.n}$`, dice: v => `Se suman los primeros ${v.n} términos.`,
    }, 'El término 6 es 22 y la suma de seis es $\\tfrac{6 \\cdot (2 + 22)}{2} = 72$: el término no es la suma.'),
    '$': xpMira('dibujo', 'La pelota llegó al pie de la escalera. Sus escalones sumaban de a lo mismo: dibujados, quedan en línea recta.', { dib: escalon, v: { d: 2, u: 0 }, alto: 206 }, [
      ['Una sucesión aritmética sube lo mismo en cada paso.', { d: 4 }],
      ['Si se unen las puntas de los escalones, queda una recta.', { u: 1 }],
      ['En «Pendiente como razón de cambio», ese salto fijo es la pendiente de la recta.', {}],
      ['Y el primer escalón dice desde dónde arranca.', {}],
    ], 'Aritmética = recta: el salto es la pendiente.'),
  });
  { const L = EXPLORA['icf-ma-numeros-3']; L.pasos[L.pasos.length - 2].prepara = 'icf-ma-lineal-1'; }
})();
;
//#archivo js/explora-ma-ecuaciones.js
// Preicfes · Matemáticas · mundo icf-ma-ecuaciones: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos. Una puesta en escena por
// lección: 1 Rosa y su balanza en la plaza, 2 el taller de don Efra, 3 Nidia y los faros del puerto de noche, 4 Julián en la zona de carga.
(() => {
  const sig = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const expr = (A, B) => { const a = A ? `${A === 1 ? '' : A}x` : ''; return a && B ? `${a} + ${B}` : a || `${B}`; };

  // ───────────────────────────────────────── piezas comunes
  // Balanza de platos derecha o inclinada (th en grados, positivo = baja la izquierda).
  const balanza = (K, th, iz, de, o = {}) => {
    const cx = 170, by = o.by || 50, L = 92, py = o.py || 186, w = 112, r = th * Math.PI / 180, dx = L * Math.cos(r), dy = L * Math.sin(r);
    const pl = [cx - dx, py + dy], pr = [cx + dx, py - dy];
    let s = K.p([[cx - 30, py + 26], [cx + 30, py + 26], [cx + 6, by + 8], [cx - 6, by + 8]], 'fz');
    [[[cx - dx, by + dy], pl], [[cx + dx, by - dy], pr]].forEach(([E, P]) => { s += K.l(E[0], E[1], P[0] - w / 2 + 8, P[1], 'lm') + K.l(E[0], E[1], P[0] + w / 2 - 8, P[1], 'lm'); });
    s += K.l(cx - dx, by + dy, cx + dx, by - dy, 'gr') + K.c(cx, by, 6, 'fk');
    s += (iz ? iz(pl[0], pl[1]) : '') + (de ? de(pr[0], pr[1]) : '');
    return s + K.r(pl[0] - w / 2, pl[1], w, 6, 'fz', 3) + K.r(pr[0] - w / 2, pr[1], w, 6, 'fz', 3);
  };
  // Pila de cajas (16 de alto) a la izquierda del centro del plato y de pesas (8 de alto) a la derecha; las `qc`/`qp` de arriba, quitadas.
  const pila = (K, x, y, nc, np, qc = 0, qp = 0, et = '?') => {
    let s = '';
    for (let i = 0; i < nc; i++) s += i >= nc - qc ? K.r(x - 34, y - (i + 1) * 16, 22, 15, 'fn d', 3) : K.r(x - 34, y - (i + 1) * 16, 22, 15, 'fa', 3) + K.t(x - 23, y - i * 16 - 4, et, 's');
    for (let j = 0; j < np; j++) s += K.r(x + 12, y - (j + 1) * 8, 22, 7, j >= np - qp ? 'fn d' : 'fg', 2);
    return s;
  };
  const rejilla = (K, x0, y0, u, n, m = n) => {
    let s = '';
    for (let i = 0; i <= n; i++) s += K.l(x0 + i * u, y0, x0 + i * u, y0 - m * u, 'ls') + (i % 2 ? '' : K.t(x0 + i * u, y0 + 14, i, 's tm'));
    for (let j = 0; j <= m; j++) s += K.l(x0, y0 - j * u, x0 + n * u, y0 - j * u, 'ls') + (j % 2 || !j ? '' : K.t(x0 - 6, y0 - j * u + 4, j, 's tm', 'end'));
    return s;
  };
  const lancha = (K, x, y, cls = 'fA') => K.p([[x - 11, y - 2], [x + 11, y - 2], [x + 6, y + 6], [x - 6, y + 6]], cls) + K.l(x, y - 2, x, y - 13, 'la');
  const faro = (K, x, y, et) => K.p([[x - 7, y + 40], [x + 7, y + 40], [x + 4, y + 8], [x - 4, y + 8]], 'fc') + K.r(x - 6, y, 12, 8, 'fG', 2) + K.t(x, y + 54, et, 's tg');
  const cuadro = (K, x, y, w, cls = 'fa') => K.r(x, y, w, w, cls, 2);

  // ───────────────────────────────────────── lección 1 · Rosa y la balanza de la plaza
  const plaza = (v, K) => {
    let s = '';
    if (v.s > 0.01) s += K.f(v.s, [3, 5, 7, 9].map((n, i) => K.c(60 + i * 46, 30, 15, 'fc') + K.t(60 + i * 46, 35, n, 's')).join('') + K.c(244, 30, 15, 'fA') + K.t(244, 35, v.b < 0.5 ? '11' : '?', 's') + K.t(300, 35, 'regla: +2', 's tm'));
    if (v.b > 0.01) {
      const et = v.q > 0.9 ? '7' : '?';
      s += K.f(v.b, balanza(K, 0, (x, y) => pila(K, x, y, 1, 2, 0, 0, et), (x, y) => pila(K, x, y, 0, 9), { by: 76, py: 186 }));
    }
    return s + K.f(v.q, K.t(170, 226, 'caja + 2 = 9, así que la caja guarda 7', 's ta'));
  };
  const B1 = { py: 196 };
  const rosaQuita = (v, K) => {
    const et = v.c === 4 && v.p === 2 ? '6' : '?';
    const s = balanza(K, 0, (x, y) => pila(K, x, y, 6, 2, v.c, v.p, et), (x, y) => pila(K, x, y, 4, 14, v.c, v.p, et), { by: 46, py: B1.py });
    return s + K.t(170, 226, `quedan ${expr(6 - v.c, 2 - v.p)} = ${expr(4 - v.c, 14 - v.p)}`, 's ta');
  };
  const U5 = 44;   // la barra de Iris; un año mide 4
  const barras5 = (v, K) => {
    let s = K.t(18, 38, 'Iris', 's tm', 'start') + K.r(64, 24, U5, 20, 'fa', 3) + K.t(64 + U5 / 2, 38, 'x', 's');
    s += K.t(18, 88, 'tío', 's tm', 'start');
    for (let i = 0; i < v.k; i++) s += K.r(64 + i * U5, 74, U5 - 1, 20, 'fa', 3) + K.t(64 + i * U5 + U5 / 2, 88, 'x', 's');
    if (v.r) s += K.r(64 + v.k * U5 - v.r * 4, 70, v.r * 4, 28, 'ff d', 2) + K.t(64 + v.k * U5 - v.r * 2, 64, `−${v.r}`, 's tf');
    const junt = (1 + v.k) * U5 - v.r * 4;
    s += K.t(18, 158, 'juntos', 's tm', 'start') + K.r(64, 144, junt, 20, 'fg', 3) + K.l(64 + 39 * 4, 136, 64 + 39 * 4, 172, 'lg gr d') + K.t(64 + 39 * 4, 188, '39 años', 's tg');
    return s;
  };
  const columnas7 = (v, K) => {
    let s = K.l(30, 200, 240, 200, 'lm gr');
    [v.n - 1, v.n, v.n + 1].forEach((h, i) => { const x = 116 + (i - 1) * 54; s += K.r(x - 20, 200 - h * 4, 40, h * 4, i === 1 ? 'fa' : 'fg', 3) + K.t(x, 216, sig(h), 's'); });
    const tot = 3 * v.n, y63 = 200 - 63 * 2.2;
    s += K.r(280, y63, 26, 63 * 2.2, 'fn d', 3) + K.r(280, 200 - Math.min(tot, 80) * 2.2, 26, Math.min(tot, 80) * 2.2, tot === 63 ? 'fo' : 'fc', 3);
    return s + K.l(272, y63, 314, y63, 'lg gr') + K.t(293, y63 - 8, '63', 's tg') + K.t(293, 216, 'suman', 's tm');
  };
  const T12 = { x0: 40, y0: 200, u: 6 };
  const terreno = (v, K) => {
    const { x0, y0, u } = T12, X = x0 + v.l * u, Y = y0 - v.a * u;
    let s = K.r(x0, Y, v.l * u, v.a * u, 'su', 2) + K.pl([[x0, Y], [X, Y], [X, y0], [x0, y0], [x0, Y]], 'lg gr');
    s += K.t(x0 + v.l * u / 2, y0 + 16, `largo ${v.l} m`, 's tm') + K.t(x0 - 6, y0 - v.a * u / 2 + 4, `${v.a}`, 's tm', 'end');
    return s + K.t(322, 22, `alambre: ${2 * (v.a + v.l)} de 76 m`, 's ta', 'end');
  };

  xpCambia('icf-ma-ecuaciones-1', {
    '^': { ...xpMira('dibujo', 'En la ruta venías de las sucesiones, donde una regla daba cada término. Ahora el camino va al revés, y empieza en la plaza de mercado.',
      { dib: plaza, v: { s: 0, b: 0, q: 0 }, alto: 236 }, [
        ['En las sucesiones conocías la regla y hallabas el término: 3, 5, 7, 9… el siguiente es 11.', { s: 1 }],
        ['Hoy la pregunta se voltea: se conoce el resultado y se busca el número escondido.', { s: 0.35 }],
        ['Rosa vende panela en la plaza. En un plato pone una caja cerrada y 2 pesas; en el otro, 9 pesas.', { b: 1 }],
        ['La balanza queda derecha. Sorpresa: sin abrir la caja ya se sabe que guarda 7 kilos.', { q: 1 }],
      ], 'Una ecuación pregunta por un número escondido; la balanza derecha dice cuánto vale.'), conecta: 'icf-ma-numeros-3' },
    '$6x + 2 = 4x + 14$': xpHaz('dibujo', '$6x + 2 = 4x + 14$ en la balanza de Rosa. Quita **lo mismo de los dos platos** hasta dejar las cajas solas en un lado y las pesas en el otro.',
      { dib: rosaQuita, v: { c: 0, p: 0 }, metas: { c: 4, p: 2 }, alto: 236, manijas: [
        { k: 'c', min: 0, max: 4, paso: 1, cara: 'v', en: v => [55, B1.py - (6 - v.c) * 16 - 2], de: (x, y) => 6 - (B1.py - 2 - y) / 16 },
        { k: 'p', min: 0, max: 2, paso: 1, cara: 'v', en: v => [285, B1.py - (14 - v.p) * 8 - 2], de: (x, y) => 14 - (B1.py - 2 - y) / 8 }],
        lee: v => `$${expr(6 - v.c, 2 - v.p)} = ${expr(4 - v.c, 14 - v.p)}$`, dice: v => `Quitaste ${v.c} cajas y ${v.p} pesas de cada plato.` },
      'Quitar lo mismo de los dos lados no tuerce la balanza: $2x = 12$, así que $x = 6$.'),
    'Iris tiene x años': xpHaz('dibujo', 'Iris tiene x años y su tío, **el triple menos 5**. Arma la barra del tío: copias de la de Iris y el corte de los años que sobran.',
      { dib: barras5, v: { k: 1, r: 0 }, metas: { k: 3, r: 5 }, alto: 200, manijas: [
        { k: 'k', min: 1, max: 4, paso: 1, cara: 'h', en: v => [64 + v.k * U5, 84], de: x => (x - 64) / U5 },
        { k: 'r', min: 0, max: 8, paso: 1, cara: 'h', en: v => [64 + v.k * U5 - v.r * 4, 116], de: (x, y, v) => (64 + v.k * U5 - x) / 4 }],
        lee: v => `$\\text{tío} = ${v.k === 1 ? '' : v.k}x${v.r ? ` - ${v.r}` : ''}$`, dice: v => `La barra del tío: ${v.k} ${v.k === 1 ? 'copia' : 'copias'} de la de Iris${v.r ? ` menos ${v.r} años` : ''}.` },
      'El triple menos 5 es $3x - 5$; con Iris suman $4x - 5 = 39$: Iris tiene 11 y el tío 28.'),
    'Tres números seguidos suman 63': xpHaz('dibujo', 'Tres números **seguidos** suman 63. Sube la columna del medio: las otras la siguen, una con uno menos y otra con uno más.',
      { dib: columnas7, v: { n: 10 }, metas: { n: 21 }, alto: 226, manijas: [{ k: 'n', min: 10, max: 30, paso: 1, cara: 'v', en: v => [116, 200 - v.n * 4], de: (x, y) => (200 - y) / 4 }],
        lee: v => `$${v.n - 1} + ${v.n} + ${v.n + 1} = ${3 * v.n}$`, dice: v => `Los tres suman ${3 * v.n}.` },
      'Lo que le falta al de abajo le sobra al de arriba: el del medio es $63 \\div 3 = 21$; son 20, 21 y 22.'),
    'Un terreno es 8 m más largo': { ...xpHaz('dibujo', 'Rosa cerca un terreno 8 m más largo que ancho con 76 m de alambre. Arrastra la esquina. Pasar de la situación a la ecuación, lo que sigue en la ruta, empieza así.',
      { dib: terreno, v: { a: 10, l: 10 }, cumple: v => v.l === v.a + 8 && 2 * (v.a + v.l) === 76, sol: { a: 15, l: 23 }, alto: 226, manijas: [
        { k: ['l', 'a'], min: [1, 1], max: [45, 25], paso: [1, 1], cara: 'xy', en: v => [T12.x0 + v.l * T12.u, T12.y0 - v.a * T12.u], de: (x, y) => [(x - T12.x0) / T12.u, (T12.y0 - y) / T12.u] }],
        lee: v => `$2(${v.a} + ${v.l}) = ${2 * (v.a + v.l)}$`, dice: v => `Ancho ${v.a} m y largo ${v.l} m.` },
      'Ancho $a$ y largo $a + 8$: la mitad de la cerca es $2a + 8 = 38$, así que $a = 15$ y el largo, 23.'), prepara: 'icf-ma-lineal-2' },
  });

  // ───────────────────────────────────────── lección 2 · el taller de don Efra
  const taller = (v, K) => {
    let s = K.f(v.a, cuadro(K, 30, 40, 54) + K.t(57, 72, 'x²', 'b') + K.r(100, 40, 14, 54, 'fg', 2) + K.t(107, 110, 'x', 's tm') + cuadro(K, 128, 80, 14, 'ff') + K.t(135, 110, '1', 's tm'));
    s += K.f(v.b, K.t(30, 132, 'x²: cuadrado · x: barra · 1: cuadrito', 's tm', 'start'));
    if (v.c > 0.01) {
      let g = cuadro(K, 170, 40, 40) + cuadro(K, 214, 40, 40);
      for (let i = 0; i < 3; i++) g += K.r(258 + i * 14, 40, 10, 40, 'fg', 2);
      g += cuadro(K, 302, 66, 12, 'ff');
      s += K.f(v.c, g + K.t(240, 100, '2x² + 3x + 1', 'b ta'));
    }
    if (v.d > 0.01) {
      const g = cuadro(K, 214, 150, 40) + K.r(170, 150, 10, 40, 'fg', 2) + cuadro(K, 186, 176, 12, 'ff') + K.r(258, 150, 10, 40, 'fg', 2) + cuadro(K, 272, 150, 40) + K.r(316, 150, 10, 40, 'fg', 2);
      s += K.f(v.d, g + K.t(240, 212, 'otro orden, la misma expresión', 's tg'));
    }
    return s;
  };
  const bandeja3 = (v, K) => {
    let s = K.t(170, 18, '9x + 4 − 6x + 2', 's ta');
    for (let i = 0; i < 9; i++) s += K.r(20 + i * 12, 28, 8, 34, 'fa', 2);
    for (let j = 0; j < 4; j++) s += cuadro(K, 134 + (j % 2) * 12, 30 + Math.floor(j / 2) * 14, 9, 'fg');
    for (let i = 0; i < 6; i++) s += K.r(170 + i * 12, 28, 8, 34, 'ff', 2);
    s += K.t(204, 76, 'se quitan', 's tf');
    for (let j = 0; j < 2; j++) s += cuadro(K, 248 + j * 12, 40, 9, 'fg');
    s += K.l(14, 98, 326, 98, 'ls') + K.t(326, 114, 'bandeja', 's tm', 'end');
    for (let i = 0; i < v.n; i++) s += K.r(40 + i * 14, 132, 8, 34, 'fa', 2);
    for (let j = 0; j < v.m; j++) s += cuadro(K, 40 + j * 14, 190, 10, 'fg');
    return s + K.t(26, 154, 'x', 's ta', 'end') + K.t(26, 200, '1', 's tg', 'end');
  };
  const R5 = { x0: 40, y0: 24, X: 70, u: 10 };
  const rect5 = (v, K) => {
    const { x0, y0, X, u } = R5, R = x0 + X, B = y0 + X;
    let s = cuadro(K, x0, y0, X) + K.t(x0 + X / 2, y0 + X / 2 + 6, 'x²', 'b');
    for (let i = 0; i < v.a; i++) s += K.r(R + i * u, y0, u, X, 'fg', 0);
    for (let j = 0; j < v.b; j++) s += K.r(x0, B + j * u, X, u, 'fg', 0);
    for (let i = 0; i < v.a; i++) for (let j = 0; j < v.b; j++) s += K.r(R + i * u, B + j * u, u, u, 'ff', 0);
    return s + K.t(326, 200, 'debe dar', 's tm', 'end') + K.t(326, 220, 'x² + 11x + 24', 'b ta', 'end');
  };
  const filas7 = (v, K) => {
    const na = Math.floor(14 / v.h), nb = Math.floor(35 / v.h), ra = 14 % v.h, rb = 35 % v.h;
    let s = K.t(170, 16, '14x + 35', 's ta');
    for (let r = 0; r < v.h; r++) {
      const y = 28 + r * 14;
      for (let i = 0; i < na; i++) s += K.r(34 + i * 6, y + 1, 4, 11, 'fa', 1);
      for (let j = 0; j < nb; j++) s += K.r(34 + na * 6 + 6 + j * 5.5, y + 4, 4, 4, 'fg', 1);
    }
    s += K.l(26, 28, 26, 28 + v.h * 14, 'la gr');
    s += K.r(120, 186, 206, 32, 'ff d', 6) + K.t(128, 180, 'sobra', 's tf', 'start');
    for (let i = 0; i < ra; i++) s += K.r(126 + i * 6, 192, 4, 11, 'fa', 1);
    for (let j = 0; j < rb; j++) s += K.r(126 + ra * 6 + 6 + (j % 24) * 7, 194 + Math.floor(j / 24) * 8, 4, 4, 'fg', 1);
    return s;
  };
  const X9 = n => 30 + (n + 5) * 28;
  const recta9 = (v, K) => {
    let s = K.l(18, 200, 322, 200, 'lm gr');
    for (let n = -5; n <= 5; n++) s += K.l(X9(n), 195, X9(n), 205, 'lm') + K.t(X9(n), 222, sig(n), 's tm');
    const val = 2 * v.x * v.x, h = val * 2.6, y18 = 186 - 18 * 2.6;
    s += K.r(X9(v.x) - 12, 186 - h, 24, h, val === 18 ? 'fo' : 'fa', 3) + K.l(20, y18, 320, y18, 'lg d') + K.t(320, y18 - 6, '18', 's tg', 'end');
    return s + K.t(X9(v.x), 180 - h, `${val}`, 's ta');
  };
  const maquina = (v, K) => {
    let s = K.f(v.a, K.r(30, 30, 110, 54, 'fz', 10) + K.r(38, 38, 94, 38, 'fc', 8) + K.t(85, 62, '3x + 2', 'b'));
    s += K.f(v.b, [[1, 5], [2, 8], [3, 11]].map(([e, o], i) => K.t(160, 44 + i * 18, `entra ${e} → sale ${o}`, 's ta', 'start')).join(''));
    if (v.c > 0.01) {
      const X = e => 60 + e * 50, Y = o => 214 - o * 7;
      let g = K.l(50, 214, 300, 214, 'lm') + K.l(50, 214, 50, 104, 'lm');
      [[1, 5], [2, 8], [3, 11], [4, 14]].forEach(([e, o]) => { g += K.c(X(e), Y(o), 5, 'fA') + K.t(X(e), 230, e, 's tm'); });
      s += K.f(v.c, g) + K.f(v.d, K.l(X(0), Y(2), X(4.6), Y(15.8), 'la gr d') + K.t(318, 132, 'una recta', 's ta', 'end'));
    }
    return s;
  };

  xpCambia('icf-ma-ecuaciones-2', {
    '^': { ...xpMira('dibujo', 'En la lección de plantear ecuaciones la letra era una caja con un número adentro. En el taller de don Efra las letras son piezas que se cortan y se juntan.',
      { dib: taller, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 226 }, [
        ['En la plaza, la letra era una caja cerrada. En el taller de don Efra, las letras son piezas de lámina.', { a: 1 }],
        ['Un cuadrado de lado x es x²; una barra de x por 1 es x; un cuadrito es 1.', { b: 1 }],
        ['Con piezas se arma 2x² + 3x + 1: dos cuadrados, tres barras y un cuadrito.', { c: 1 }],
        ['La sorpresa: un montón revuelto es la misma expresión. Solo importa cuántas piezas hay de cada clase.', { d: 1 }],
      ], 'Una expresión es un montón de piezas: lo que cuenta es cuántas hay de cada clase.'), conecta: 'icf-ma-ecuaciones-1' },
    'Junta $9x + 4 - 6x + 2$': xpHaz('dibujo', 'Junta $9x + 4 - 6x + 2$: pon en la bandeja las barras y los cuadritos que quedan.',
      { dib: bandeja3, v: { n: 0, m: 0 }, metas: { n: 3, m: 6 }, alto: 214, manijas: [
        { k: 'n', min: 0, max: 12, paso: 1, cara: 'h', en: v => [46 + v.n * 14, 150], de: x => (x - 46) / 14 },
        { k: 'm', min: 0, max: 9, paso: 1, cara: 'h', en: v => [46 + v.m * 14, 196], de: x => (x - 46) / 14 }],
        lee: v => `$${v.n}x + ${v.m}$`, dice: v => `En la bandeja: ${v.n} barras y ${v.m} cuadritos.` },
      'Barras con barras y cuadritos con cuadritos: $9x - 6x = 3x$ y $4 + 2 = 6$.'),
    '(x + 3)(x + 8)': xpHaz('dibujo', 'Estira las dos franjas hasta que el rectángulo tenga área $x^2 + 11x + 24$.',
      { dib: rect5, v: { a: 0, b: 0 }, cumple: v => v.a + v.b === 11 && v.a * v.b === 24, sol: { a: 3, b: 8 }, alto: 230, manijas: [
        { k: 'a', min: 0, max: 10, paso: 1, cara: 'h', en: v => [R5.x0 + R5.X + v.a * R5.u, R5.y0 + R5.X / 2], de: x => (x - R5.x0 - R5.X) / R5.u },
        { k: 'b', min: 0, max: 10, paso: 1, cara: 'v', en: v => [R5.x0 + R5.X / 2, R5.y0 + R5.X + v.b * R5.u], de: (x, y) => (y - R5.y0 - R5.X) / R5.u }],
        lee: v => `$(x + ${v.a})(x + ${v.b}) = x^2 + ${v.a + v.b}x + ${v.a * v.b}$`, dice: v => `Barras: ${v.a + v.b}; cuadritos en la esquina: ${v.a * v.b}.` },
      'Las franjas juntas dan $11x$ y la esquina 24: el rectángulo es $(x + 3)(x + 8)$.'),
    '14x + 35': xpHaz('dibujo', 'En $14x + 35$ arma filas iguales sin que sobre nada, con el **mayor** número de filas.',
      { dib: filas7, v: { h: 1 }, metas: { h: 7 }, alto: 226, manijas: [{ k: 'h', min: 1, max: 10, paso: 1, cara: 'v', en: v => [16, 28 + v.h * 14], de: (x, y) => (y - 28) / 14 }],
        lee: v => `$${v.h}$ filas`, dice: v => `${v.h} ${v.h === 1 ? 'fila' : 'filas'}; ${14 % v.h || 35 % v.h ? 'algo sobra' : 'no sobra nada'}.` },
      'Siete filas de $2x + 5$: el factor común es 7 y $14x + 35 = 7(2x + 5)$.'),
    'Con $x = -3$': xpHaz('dibujo', 'Mueve x hasta el valor **negativo** con el que $2x^2$ vale 18. Ojo: primero se eleva al cuadrado y después se multiplica.',
      { dib: recta9, v: { x: 1 }, metas: { x: -3 }, alto: 232, manijas: [{ k: 'x', min: -5, max: 5, paso: 1, cara: 'h', en: v => [X9(v.x), 200], de: x => (x - 30) / 28 - 5 }],
        lee: v => `$2 \\cdot (${v.x})^2 = 2 \\cdot ${v.x * v.x} = ${2 * v.x * v.x}$`, dice: v => `Con x = ${sig(v.x)}, 2x² vale ${2 * v.x * v.x}.` },
      '$(-3)^2 = 9$, que es positivo; por 2 da 18. Con negativos, el paréntesis manda.'),
    '$': { ...xpMira('dibujo', 'Para cerrar el taller: una expresión es una máquina que convierte un número en otro. Mira qué dibujan sus parejas: con eso empieza la función lineal.',
      { dib: maquina, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 240 }, [
        ['Don Efra arma una máquina que cobra 2 mil fijos y 3 mil por hora: su expresión es 3x + 2.', { a: 1 }],
        ['Entra 1, sale 5; entra 2, sale 8; entra 3, sale 11. Cada hora suma lo mismo.', { b: 1 }],
        ['Si cada pareja se dibuja como un punto, quedan en fila.', { c: 1 }],
        ['Esa fila es una recta: de la situación a su ecuación es lo que sigue en la ruta.', { d: 1 }],
      ], 'Una expresión como 3x + 2 es una regla: da una salida por cada entrada, y sus parejas forman una recta.'), prepara: 'icf-ma-lineal-2' },
  });

  // ───────────────────────────────────────── lección 3 · Nidia y los faros del puerto
  const P0 = { x0: 40, y0: 214, u: 16 };
  const puerto = (v, K) => {
    const X = x => P0.x0 + x * P0.u, Y = y => P0.y0 - y * P0.u;
    let s = K.f(0.4 + 0.6 * v.a, rejilla(K, P0.x0, P0.y0, P0.u, 10) + faro(K, 300, 20, 'faro 1') + faro(K, 300, 120, 'faro 2'));
    if (v.b > 0.01) s += K.f(v.b, K.l(X(0), Y(10), X(10), Y(0), 'la') + [[1, 9], [4, 6], [7, 3]].map(([a, b]) => K.c(X(a), Y(b), 4, 'fc')).join('') + K.t(X(0) + 6, Y(10) + 4, 'x + y = 10', 's ta', 'start'));
    if (v.c > 0.01) s += K.f(v.c, K.l(X(4), Y(0), X(10), Y(6), 'lg') + [[5, 1], [6, 2], [8, 4]].map(([a, b]) => K.c(X(a), Y(b), 4, 'fc')).join('') + K.t(X(10) - 4, Y(6) - 8, 'x = y + 4', 's tg', 'end'));
    if (v.d > 0.01) s += K.f(v.d, lancha(K, X(7), Y(3)) + K.t(X(7) + 14, Y(3) + 4, '(7, 3)', 'b ta', 'start'));
    return s;
  };
  const G1 = { x0: 40, y0: 230, u: 18 };
  const pista1 = (v, K) => {
    const X = x => G1.x0 + x * G1.u, Y = y => G1.y0 - y * G1.u;
    let s = rejilla(K, G1.x0, G1.y0, G1.u, 12, 12);
    s += K.l(X(0), Y(12), X(12), Y(0), 'la') + K.t(X(1), Y(12) + 4, 'suman 12', 's ta', 'start');
    return s + K.l(X(0), Y(0), X(12), Y(6), 'lg') + K.t(X(12), Y(6) - 8, 'el primero, doble', 's tg', 'end');
  };
  const RT = { xs: [258, 308], y0: 200, y1: 80, max: 8 };
  const tinto = (K, x, y) => K.r(x, y + 4, 14, 16, 'fa', 3) + K.l(x + 14, y + 9, x + 18, y + 13, 'la');
  const pan = (K, x, y) => K.r(x, y + 8, 22, 12, 'fg', 6);
  const recibos3 = (v, K) => {
    let s = '';
    [[2, 1, 11], [2, 4, 20]].forEach(([a, b, t], k) => {
      const y = 24 + k * 64;
      s += K.r(10, y - 6, 232, 40, 'fc', 6);
      for (let i = 0; i < a; i++) s += tinto(K, 18 + i * 24, y);
      for (let j = 0; j < b; j++) s += pan(K, 68 + j * 28, y);
      s += K.t(234, y + 20, `${t}`, 'b', 'end');
    });
    [['t', 0, 'tinto'], ['p', 1, 'pan']].forEach(([k, i, et]) => {
      const x = RT.xs[i], y = RT.y0 - v[k] / RT.max * (RT.y0 - RT.y1);
      s += K.l(x, RT.y1 - 10, x, RT.y0, 'ls') + K.r(x - 18, y + 14, 36, 20, 'fc', 4) + K.t(x, y + 28, v[k], 's ta') + K.t(x, RT.y0 + 18, et, 's tm');
    });
    return s;
  };
  const boletas = (v, K) => {
    let s = '';
    for (let i = 0; i < 16; i++) { const x = 34 + i * 17, ocho = i < v.k; s += K.r(x + 1, 60, 15, 30, ocho ? 'fa' : 'fg', 3) + K.t(x + 8.5, 80, ocho ? '8' : '3', 's'); }
    const dx = 34 + v.k * 17;
    s += K.l(dx, 50, dx, 98, 'lf gr') + K.t(dx - 4, 44, 'de 8', 's tm', 'end') + K.t(dx + 4, 44, 'de 3', 's tm', 'start');
    const tot = 8 * v.k + 3 * (16 - v.k), W = 260, sx = W / 128;
    s += K.r(40, 150, W, 14, 'fc', 4) + K.r(40, 150, tot * sx, 14, tot === 78 ? 'fo' : 'fA', 4) + K.l(40 + 78 * sx, 142, 40 + 78 * sx, 172, 'lg gr') + K.t(40 + 78 * sx, 186, '78 mil', 's tg');
    return s;
  };
  const hermanos = (v, K) => {
    let s = K.l(60, 210, 280, 210, 'lm gr');
    for (let y = 0; y <= 40; y += 10) s += K.l(60, 210 - y * 4, 280, 210 - y * 4, 'ls') + K.t(54, 214 - y * 4, y, 's tm', 'end');
    [['m', 120, 'menor', 'fg'], ['M', 220, 'mayor', 'fa']].forEach(([k, x, et, cls]) => { s += K.r(x - 24, 210 - v[k] * 4, 48, v[k] * 4, cls, 3) + K.t(x, 226, et, 's tm') + K.t(x + 30, 214 - v[k] * 4, v[k], 's', 'start'); });
    return s;
  };
  const planes = (v, K) => {
    const X = h => 50 + h * 26, Y = c => 210 - c * 4.2;
    let s = K.l(50, 210, 320, 210, 'lm') + K.l(50, 210, 50, 30, 'lm');
    for (let h = 0; h <= 10; h += 2) s += K.t(X(h), 226, h, 's tm');
    s += K.f(v.a, K.t(60, 28, 'lancha A: 10 + 2h · lancha B: 4h', 's ta', 'start'));
    if (v.b > 0.01) s += K.f(v.b, K.l(X(0), Y(10), X(10), Y(30), 'la gr') + K.l(X(0), Y(0), X(10), Y(40), 'lg gr') + K.t(X(10), Y(30) + 16, 'A', 's ta') + K.t(X(10) - 10, Y(40) + 4, 'B', 's tg', 'end'));
    if (v.c > 0.01) s += K.f(v.c, K.c(X(5), Y(20), 7, 'fA') + K.t(X(5) + 10, Y(20) + 20, '(5, 20)', 'b ta', 'start'));
    if (v.d > 0.01) s += K.f(v.d, K.r(X(0), 196, X(5) - X(0), 8, 'fg', 2) + K.r(X(5), 196, X(10) - X(5), 8, 'fa', 2) + K.t(X(2.5), 190, 'conviene B', 's tm') + K.t(X(7.5), 190, 'conviene A', 's tm'));
    return s;
  };

  xpCambia('icf-ma-ecuaciones-3', {
    '^': { ...xpMira('dibujo', 'Venías de las expresiones algebraicas: cada una era una regla. En el puerto de Nidia, de noche, hay dos reglas a la vez, una por cada faro.',
      { dib: puerto, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 236 }, [
        ['Nidia cuida el puerto de noche. Cada faro alumbra solo las lanchas que cumplen su pista.', { a: 1 }],
        ['Faro 1: x y y suman 10. Hay muchas lanchas que lo cumplen: (1, 9), (4, 6), (7, 3)…', { b: 1 }],
        ['Faro 2: x es 4 más que y. También hay muchas: (5, 1), (6, 2), (8, 4)…', { c: 1 }],
        ['Sorpresa: una sola lancha está en las dos rectas, la de (7, 3). Hallarla es resolver un sistema.', { d: 1 }],
      ], 'Un sistema son dos pistas al mismo tiempo; la solución es el punto que cumple las dos.'), conecta: 'icf-ma-ecuaciones-2' },
    'Dos números suman 12': xpHaz('dibujo', 'Dos números suman 12 y el primero es el doble del segundo. Lleva la lancha al punto que cumple las dos pistas.',
      { dib: pista1, v: { x: 2, y: 2 }, metas: { x: 8, y: 4 }, alto: 248, manijas: [
        { k: ['x', 'y'], min: [0, 0], max: [12, 12], paso: [1, 1], cara: 'xy', en: v => [G1.x0 + v.x * G1.u, G1.y0 - v.y * G1.u], de: (x, y) => [(x - G1.x0) / G1.u, (G1.y0 - y) / G1.u] }],
        lee: v => `$(${v.x}, ${v.y})$`, dice: v => `En (${v.x}, ${v.y}): suman ${v.x + v.y} y el primero ${v.x === 2 * v.y ? 'sí' : 'no'} es el doble.` },
      'En (8, 4): $8 + 4 = 12$ y 8 es el doble de 4. Es el cruce de las dos rectas.'),
    'Dos tintos y un pan valen 11': xpHaz('dibujo', 'Dos tintos y un pan valen 11; dos tintos y cuatro panes, 20. Cuelga el precio del tinto y el del pan.',
      { dib: recibos3, v: { t: 0, p: 0 }, metas: { t: 4, p: 3 }, alto: 226, manijas: [['t', 0], ['p', 1]].map(([k, i]) => ({ k, min: 0, max: RT.max, paso: 1, cara: 'v', en: v => [RT.xs[i], RT.y0 - v[k] / RT.max * (RT.y0 - RT.y1)], de: (x, y) => (RT.y0 - y) / (RT.y0 - RT.y1) * RT.max })),
        lee: v => `$2 \\cdot ${v.t} + ${v.p} = ${2 * v.t + v.p}, \\quad 2 \\cdot ${v.t} + 4 \\cdot ${v.p} = ${2 * v.t + 4 * v.p}$`, dice: v => `Con esos precios, los recibos dan ${2 * v.t + v.p} y ${2 * v.t + 4 * v.p}.` },
      'Los tintos se repiten: 3 panes más cuestan 9 más, 3 cada pan. Entonces cada tinto vale 4.'),
    'Hay 16 boletas': xpHaz('dibujo', 'Hay 16 boletas de 3 y de 8 mil que suman 78 mil. Mueve la divisoria: a su izquierda quedan las de 8.',
      { dib: boletas, v: { k: 0 }, metas: { k: 6 }, alto: 200, manijas: [{ k: 'k', min: 0, max: 16, paso: 1, cara: 'h', en: v => [34 + v.k * 17, 112], de: x => (x - 34) / 17 }],
        lee: v => `$${v.k} \\cdot 8 + ${16 - v.k} \\cdot 3 = ${8 * v.k + 3 * (16 - v.k)}$`, dice: v => `${v.k} de 8 y ${16 - v.k} de 3: suman ${8 * v.k + 3 * (16 - v.k)} mil.` },
      'Todas de 3 sumarían 48; faltan 30 y cada cambio a 8 suma 5: son 6 de 8 y 10 de 3.'),
    'Dos hermanos tienen juntos 52': xpHaz('dibujo', 'Dos hermanos tienen juntos 52 años y se llevan 8. Sube las dos barras hasta sus edades.',
      { dib: hermanos, v: { m: 10, M: 10 }, metas: { m: 22, M: 30 }, alto: 234, manijas: [['m', 120], ['M', 220]].map(([k, x]) => ({ k, min: 0, max: 40, paso: 1, cara: 'v', en: v => [x, 210 - v[k] * 4], de: (px, py) => (210 - py) / 4 })),
        lee: v => `$${v.m} + ${v.M} = ${v.m + v.M}, \\quad ${v.M} - ${v.m} = ${v.M - v.m}$`, dice: v => `Suman ${v.m + v.M} y se llevan ${v.M - v.m}.` },
      'Sin los 8 de ventaja quedan 44, dos veces el menor: 22 y 30.'),
    '$': { ...xpMira('dibujo', 'Para cerrar la noche en el puerto: dos planes de alquiler también son un sistema. El cruce de sus rectas dice desde cuándo conviene cada uno.',
      { dib: planes, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 236 }, [
        ['Nidia compara dos lanchas de alquiler: la A cobra 10 fijos y 2 por hora; la B, 4 por hora sin fijo.', { a: 1 }],
        ['Cada plan es una recta: lo que cuesta según las horas.', { b: 1 }],
        ['Se cruzan en 5 horas, donde las dos cobran 20: ese punto es la solución del sistema.', { c: 1 }],
        ['Antes de 5 horas conviene la B; después, la A. Comparar planes así es lo que sigue en la ruta.', { d: 1 }],
      ], 'El cruce de dos planes es la solución de su sistema: ahí cuestan lo mismo, y a cada lado gana uno.'), prepara: 'icf-ma-lineal-3' },
  });

  // ───────────────────────────────────────── lección 4 · Julián en la zona de carga
  const cabina = (K, x, piso, n, hc, cls = 'fg') => {
    let s = K.r(x, piso - 150, 100, 154, 'fc', 4) + K.c(x + 18, piso - 52, 7, 'fz') + K.r(x + 11, piso - 44, 14, 40, 'fz', 4);
    for (let i = 0; i < n; i++) s += K.r(x + 44, piso - (i + 1) * hc, 48, hc - 1, cls, 1);
    return s;
  };
  const carga = (v, K) => {
    let s = K.f(v.a * (1 - v.b), balanza(K, 0, (x, y) => pila(K, x, y, 1, 0, 0, 0, 'x'), (x, y) => pila(K, x, y, 0, 6), { by: 40, py: 110 }) + K.t(170, 150, 'una balanza: un solo valor', 's tm'));
    s += K.f(v.b, cabina(K, 40, 214, Math.round(v.n), 14) + K.t(160, 40, 'máximo 300 kg', 's tg', 'start') + K.t(160, 60, 'cajas de 40 kg', 's tm', 'start'));
    s += K.f(v.c, [1, 2, 3, 4, 5, 6, 7].map(n => K.c(160 + (n - 1) * 22, 100, 8, 'fo') + K.t(160 + (n - 1) * 22, 104, n, 's')).join('') + K.t(160, 128, 'todas suben', 's to', 'start'));
    s += K.f(v.d, K.c(160 + 7 * 22, 100, 8, 'ff') + K.t(160 + 7 * 22, 104, '8', 's') + K.t(160, 152, '7 · 40 = 280: sube', 's ta', 'start') + K.t(160, 172, '8 · 40 = 320: pita', 's tf', 'start'));
    return s;
  };
  const XR = n => 30 + (n + 6) * 280 / 12;
  const rayo5 = (v, K) => {
    let s = K.t(170, 26, '−3x &lt; 12', 'b');
    const x = XR(v.b);
    s += K.r(v.d ? x : 24, 103, v.d ? 316 - x : x - 24, 14, 'fa', 2) + K.l(18, 110, 322, 110, 'lm');
    for (let n = -6; n <= 6; n++) s += K.l(XR(n), 105, XR(n), 115, 'lm') + K.t(XR(n), 136, sig(n), 's tm');
    s += K.c(x, 110, 8, v.e ? 'fA' : 'fc') + K.l(x, 100, x, 80 - v.e * 22, 'ls d');
    return s + K.ar(170, 170, v.d ? 286 : 54, 170, 'la gr') + K.t(170, 194, v.d ? 'hacia los mayores' : 'hacia los menores', 's tm');
  };
  const S7 = 2.2;
  const presupuesto = (v, K) => {
    const tot = 28 + 9 * v.n, tope = 30 + 100 * S7;
    let s = K.r(30, 90, 28 * S7, 26, 'fz', 3) + K.t(30 + 14 * S7, 108, 'entrada', 's');
    for (let i = 0; i < v.n; i++) s += K.r(30 + (28 + 9 * i) * S7 + 1, 90, 9 * S7 - 2, 26, 30 + (28 + 9 * (i + 1)) * S7 > tope + 0.5 ? 'ff' : 'fg', 3);
    s += K.l(tope, 72, tope, 134, 'lg gr') + K.t(tope, 62, '100 mil', 's tg');
    return s + K.t(170, 172, `gasto: ${tot} mil`, tot > 100 ? 's tf' : 's ta');
  };
  const buses9 = (v, K) => {
    let s = K.t(20, 26, '200 personas · 45 por bus', 's tm', 'start') + K.l(10, 124, 330, 124, 'lm');
    for (let i = 0; i < v.n; i++) { const x = 18 + i * 38, lleno = Math.max(0, Math.min(1, (200 - i * 45) / 45)); s += K.r(x, 78, 32, 38, 'fc', 5) + K.r(x + 2, 114 - 34 * lleno, 28, 34 * lleno, 'fa', 3) + K.c(x + 7, 119, 3.5, 'fz') + K.c(x + 25, 119, 3.5, 'fz'); }
    const faltan = 200 - 45 * v.n;
    return s + K.t(170, 176, faltan > 0 ? `quedan ${faltan} sin puesto` : `sobran ${-faltan} puestos`, faltan > 0 ? 's tf' : 's ta');
  };
  const ascensor12 = (v, K) => {
    const kg = 140 + 25 * v.n;
    let s = cabina(K, 40, 214, v.n, 6, kg > 500 ? 'ff' : 'fg') + K.c(40 + 34, 214 - 52, 7, 'fz') + K.r(40 + 27, 214 - 44, 14, 40, 'fz', 4);
    s += K.t(170, 40, 'máximo 500 kg', 's tg', 'start') + K.t(170, 60, 'dos personas de 70 kg', 's tm', 'start') + K.t(170, 80, 'cajas de 25 kg', 's tm', 'start');
    return s + K.t(170, 110, `pesa ${kg} kg`, kg > 500 ? 's tf' : 's ta', 'start');
  };

  xpCambia('icf-ma-ecuaciones-4', {
    '^': { ...xpMira('dibujo', 'En la lección de plantear ecuaciones, la balanza buscaba un solo número. En la zona de carga de Julián lo que importa es otra cosa: un límite.',
      { dib: carga, v: { a: 0, b: 0, c: 0, d: 0, n: 0 }, alto: 226 }, [
        ['En la balanza de la plaza se buscaba el único peso que la dejaba derecha.', { a: 1 }],
        ['Julián maneja desde afuera un montacargas que sube solo las cajas y aguanta como máximo 300 kg.', { b: 1, n: 7 }],
        ['Con cajas de 40 kg sube con 1, con 2… hasta con 7: no hay una respuesta, hay muchas.', { c: 1 }],
        ['Sorpresa: con 7 cajas son 280 kg y sube; con 8 serían 320 y pita. El límite queda entre las dos.', { d: 1 }],
      ], 'Una desigualdad no busca un número: dice hasta dónde se puede llegar.'), conecta: 'icf-ma-ecuaciones-1' },
    '-3x < 12': xpHaz('dibujo', 'Pinta los números que cumplen $-3x < 12$: mueve el borde, la flecha y el aro (lleno entra, hueco no).',
      { dib: rayo5, v: { b: 0, d: 0, e: 1 }, metas: { b: -4, d: 1, e: 0 }, alto: 206, manijas: [
        { k: 'b', min: -6, max: 6, paso: 1, cara: 'h', en: v => [XR(v.b), 110], de: x => (x - 30) * 12 / 280 - 6 },
        { k: 'd', min: 0, max: 1, paso: 1, cara: 'h', en: v => [v.d ? 300 : 40, 170], de: x => (x - 40) / 260 },
        { k: 'e', min: 0, max: 1, paso: 1, cara: 'v', en: v => [XR(v.b), 80 - v.e * 22], de: (x, y) => (80 - y) / 22 }],
        lee: v => `$x ${v.d ? (v.e ? '\\ge' : '>') : (v.e ? '\\le' : '<')} ${v.b}$`, dice: v => `Borde en ${sig(v.b)}, hacia los ${v.d ? 'mayores' : 'menores'}, ${v.e ? 'con' : 'sin'} el borde.` },
      'Al dividir entre $-3$ el signo se voltea: $x > -4$, y el $-4$ no entra.'),
    'Con 100 mil se pagan 28': xpHaz('dibujo', 'Con 100 mil se pagan 28 de entrada y 9 por juego. Llena la barra con la mayor cantidad de juegos que alcanza.',
      { dib: presupuesto, v: { n: 0 }, metas: { n: 8 }, alto: 190, manijas: [{ k: 'n', min: 0, max: 12, paso: 1, cara: 'h', en: v => [30 + (28 + 9 * v.n) * S7, 103], de: x => ((x - 30) / S7 - 28) / 9 }],
        lee: v => `$28 + 9 \\cdot ${v.n} = ${28 + 9 * v.n} ${28 + 9 * v.n <= 100 ? '\\le' : '>'} 100$`, dice: v => `${v.n} ${v.n === 1 ? 'juego' : 'juegos'}.` },
      '$28 + 9 \\cdot 8 = 100$: con 8 juegos se gasta justo todo. «Como máximo» deja entrar el borde.'),
    'Un bus lleva 45': xpHaz('dibujo', 'Un bus lleva 45 personas y van 200 al paseo. Pon los buses que hacen falta para que nadie se quede.',
      { dib: buses9, v: { n: 1 }, metas: { n: 5 }, alto: 190, manijas: [{ k: 'n', min: 1, max: 8, paso: 1, cara: 'h', en: v => [18 + v.n * 38 - 3, 142], de: x => (x + 3 - 18) / 38 }],
        lee: v => `$${v.n} \\cdot 45 = ${45 * v.n}$`, dice: v => `${v.n} ${v.n === 1 ? 'bus' : 'buses'}.` },
      '$200 \\div 45 \\approx 4.4$: con 4 buses quedan 20 personas, así que hacen falta 5. Aquí se redondea hacia arriba.'),
    'Un ascensor aguanta 500 kg': { ...xpHaz('dibujo', 'Julián y un compañero (70 kg cada uno) suben cajas de 25 kg en un ascensor de 500 kg. Carga el máximo: comparar planes, lo que sigue, usa estos límites.',
      { dib: ascensor12, v: { n: 0 }, metas: { n: 14 }, alto: 226, manijas: [{ k: 'n', min: 0, max: 20, paso: 1, cara: 'v', en: v => [108, 210 - v.n * 6], de: (x, y) => (210 - y) / 6 }],
        lee: v => `$140 + 25 \\cdot ${v.n} = ${140 + 25 * v.n}$`, dice: v => `${v.n} ${v.n === 1 ? 'caja' : 'cajas'}.` },
      'Quedan $500 - 140 = 360$ kg y $360 \\div 25 = 14.4$: caben 14 cajas; la parte decimal no completa otra.'), prepara: 'icf-ma-lineal-3' },
  });

  // ───────────────────────────────────────── «Así lo pregunta el examen»: la figura del problema sobre la hoja
  // La muestra lleva `en.figura` y algunos momentos `fig` (redibujan con ese n); el «Tu turno» lleva `figura` con los datos
  // del enunciado y nada que delate la opción. Las preguntas, opciones y claves siguen en js/explora-icf-ma-7-pasos.js.
  const conFig = (figura, fig) => viejo => ({ ...viejo, en: { ...viejo.en, figura }, momentos: viejo.momentos.map((m, i) => (fig[i] != null ? { ...m, fig: fig[i] } : m)) });
  const turnoFig = figura => viejo => ({ ...viejo, figura });
  const libreta = (K, x, y, et) => K.r(x, y, 26, 38, 'fa', 3) + K.l(x + 5, y + 3, x + 5, y + 35, 'lm') + K.t(x + 15, y + 24, et, 's');

  // 1 · Lina: un estuche una vez y c cuadernos repetidos.
  const lina = (K, n) => {
    let s = K.r(18, 40, 84, 36, 'fg', 8) + K.l(26, 49, 94, 49, 'lm') + K.t(60, 68, '6 mil', 's') + K.t(60, 94, 'un estuche', 's tm');
    [128, 162, 196].forEach(x => { s += libreta(K, x, 38, '4'); });
    s += K.t(240, 62, '…', 'b') + K.t(190, 94, 'c cuadernos de 4 mil', 's tm');
    s += K.r(262, 38, 68, 42, 'fc', 6) + K.t(296, 55, 'total', 's tm') + K.t(296, 72, '30 mil', 's ta');
    if (n >= 1) s += K.t(60, 114, 'una sola vez', 's tg') + K.t(190, 114, 'se repite c veces', 's ta');
    if (n >= 2) s += K.r(18, 124, 60, 22, 'fg', 3) + K.t(48, 140, '6', 's') + K.r(80, 124, 240, 22, 'fa', 3) + K.t(200, 140, '4 · c', 's');
    return s;
  };
  // 1 · Tu turno: la moto en el taller y su cuenta.
  const moto = K => {
    let s = K.c(40, 92, 15, 'fz') + K.c(112, 92, 15, 'fz') + K.c(40, 92, 5, 'fc') + K.c(112, 92, 5, 'fc');
    s += K.p([[40, 92], [62, 66], [100, 66], [112, 92]], 'fa') + K.r(56, 58, 32, 8, 'fz', 4) + K.l(100, 66, 108, 50, 'la') + K.l(102, 50, 116, 50, 'la');
    s += K.r(150, 10, 180, 104, 'fc', 6);
    [['revisión', '15 mil', 32], ['cada repuesto', '9 mil', 54], ['repuestos', 'r', 76]].forEach(([a, b, y], i) => { s += K.t(162, y, a, i === 2 ? 's tm' : 's', 'start') + K.t(320, y, b, i === 2 ? 's ta' : 's', 'end'); });
    return s + K.l(162, 86, 320, 86, 'lm') + K.t(162, 104, 'total', 's', 'start') + K.t(320, 104, '51 mil', 's ta', 'end');
  };

  // 2 · El rectángulo de ancho x y largo «el doble más 4»; cada momento resalta lo que mide una opción.
  const R2 = { x0: 90, y0: 34, w: 160, h: 56 };
  const marco2 = (K, n) => {
    const { x0, y0, w, h } = R2, X = x0 + w, Y = y0 + h, larg = n === 5 ? '6' : n >= 1 ? '2x + 4' : 'el doble del ancho, más 4', anch = n === 5 ? '1' : 'x';
    let s = n === 3 ? K.r(x0, y0, w, h, 'su', 2) + K.t(x0 + w / 2, y0 + h / 2 + 5, 'área', 's ta') : '';
    s += K.pl([[x0, y0], [X, y0], [X, Y], [x0, Y], [x0, y0]], 'lm');
    const lado = { arr: [x0, y0, X, y0], izq: [x0, y0, x0, Y], aba: [x0, Y, X, Y], der: [X, y0, X, Y] };
    const luz = n === 2 ? ['arr', 'izq'] : n === 4 || n === 5 ? ['arr', 'izq', 'aba', 'der'] : n === 6 ? ['arr', 'aba'] : [];
    luz.forEach(k => { const [a, b, c, d] = lado[k]; s += K.l(a, b, c, d, 'la gr'); });
    s += K.t(x0 + w / 2, y0 - 9, larg, n >= 1 ? 's ta' : 's') + K.t(x0 - 9, y0 + h / 2 + 4, anch, 's', 'end');
    if (n >= 4) s += K.t(x0 + w / 2, Y + 18, larg, 's ta') + K.t(X + 9, y0 + h / 2 + 4, anch, 's', 'start');
    const pie = { 2: 'un ancho y un largo: medio borde', 6: 'solo los dos largos', 4: 'x + (2x + 4) + x + (2x + 4)', 5: '1 + 6 + 1 + 6 = 14' }[n];
    return s + (pie ? K.t(170, 136, pie, n === 6 ? 's tf' : 's ta') : '');
  };
  // 2 · Tu turno: la huerta, con sus medidas tal como las dice el enunciado.
  const huerta = K => K.r(96, 34, 150, 52, 'fc', 2) + K.pl([[96, 34], [246, 34], [246, 86], [96, 86], [96, 34]], 'lm') +
    K.t(171, 24, 'largo: el triple del ancho, menos 2', 's') + K.t(87, 64, 'x', 's', 'end') + K.t(171, 106, 'huerta', 's tm');

  // 3 · Dos compras de arepas y gaseosas; los totales a la derecha de cada una.
  const arepa = (K, x, y, et = '') => K.c(x, y, 10, 'fg') + (et ? K.t(x, y + 4, et, 's') : '');
  const gaseosa = (K, x, y, et = '') => K.r(x - 6, y - 12, 12, 26, 'fa', 3) + K.r(x - 3, y - 17, 6, 6, 'fa', 1) + (et ? K.t(x, y + 26, et, 's ta') : '');
  const compras = (K, n) => {
    let s = K.t(170, 14, 'a: precio de la arepa · g: precio de la gaseosa', 's tm');
    [[2, 3, 13, 'a', '2a + 3g'], [1, 2, 8, 'b', 'a + 2g']].forEach(([na, ng, t, , ec], k) => {
      const y = 28 + k * 54;
      s += K.r(10, y, 192, 44, 'fc', 6) + (n === 1 ? K.r(132, y + 8, 66, 28, 'su', 4) : '');
      for (let i = 0; i < na; i++) s += arepa(K, 32 + i * 26, y + 22, n >= 3 ? '2' : '');
      for (let j = 0; j < ng; j++) s += gaseosa(K, 84 + j * 18, y + 22, '');
      s += K.t(194, y + 29, `${t} mil`, 'b', 'end');
      if (n >= 2) s += K.t(212, y + 27, `${ec} = ${t}`, 's ta', 'start');
      if (n >= 3) s += K.t(84 + (ng - 1) * 9, y + 42, `g = 3`, 's ta');
    });
    return s + (n === 1 ? K.t(170, 140, 'cada compra con su propio total', 's tg') : '');
  };
  // 3 · Tu turno: nueve cosas sin abrir y los dos precios.
  const bolsa9 = K => {
    let s = '';
    for (let i = 0; i < 9; i++) s += K.r(14 + i * 22, 26, 20, 28, 'fn d', 4) + K.t(24 + i * 22, 45, '?', 's tm');
    s += K.t(112, 74, '9 cosas', 's tm');
    s += K.arc(234, 34, 8, 0, 360, 'la') + K.t(256, 39, 'manilla 2 mil', 's', 'start');
    s += K.c(232, 66, 6, 'fa') + K.r(236, 64, 12, 4, 'fa', 1) + K.t(256, 71, 'llavero 1 mil', 's', 'start');
    return s + K.t(170, 104, 'pagaron 14 mil en total', 's ta');
  };

  // 4 · La regla de estaturas de 100 a 200 cm; la banda y los aros salen con la explicación.
  const H4 = h => 30 + (h - 100) * 2.8;
  const estatura = (K, n) => {
    let s = K.t(170, 18, 'estatura en centímetros', 's tm');
    if (n === 3) s += K.r(H4(100), 64, H4(120) - H4(100), 12, 'ff d', 2) + K.r(H4(190), 64, H4(200) - H4(190), 12, 'ff d', 2);
    if (n === 1 || n === 2) s += K.r(H4(120), 64, H4(190) - H4(120), 12, 'fa', 2);
    s += K.l(20, 70, 320, 70, 'lm');
    for (let h = 100; h <= 200; h += 10) s += K.l(H4(h), 65, H4(h), 75, 'lm') + (h % 20 || h === 120 ? '' : K.t(H4(h), 94, h, 's tm'));
    s += K.t(H4(120), 48, '120', 's tg') + K.t(H4(190), 48, '190', 's tg') + K.l(H4(120), 52, H4(120), 62, 'lg') + K.l(H4(190), 52, H4(190), 62, 'lg');
    if (n === 1 || n === 2) s += K.c(H4(120), 70, 7, 'fA') + K.c(H4(190), 70, 7, n === 2 ? 'ff' : 'fc');
    const pie = { 1: '120 entra · 190 no entra', 2: 'con 190 justos no se sube', 3: 'los que no pueden subir' }[n];
    return s + (pie ? K.t(170, 116, pie, n === 1 ? 's ta' : 's tf') : '');
  };
  // 4 · Tu turno: la recta de las edades con los dos bordes del enunciado, sin decir cuál entra.
  const E4 = e => 30 + (e - 8) * 23;
  const edades = K => {
    let s = K.t(170, 18, 'edad en años', 's tm') + K.l(20, 60, 320, 60, 'lm');
    for (let e = 8; e <= 20; e++) s += K.l(E4(e), 55, E4(e), 65, 'lm') + (e === 12 || e === 17 ? '' : K.t(E4(e), 84, e, 's tm'));
    [12, 17].forEach(e => { s += K.l(E4(e), 34, E4(e), 66, 'lg d') + K.t(E4(e), 84, e, 's tg'); });
    return s + K.t(E4(12), 30, 'más de 12', 's tg', 'end') + K.t(E4(17), 30, 'como máximo 17', 's tg', 'start');
  };

  xpCambia('icf-ma-ecuaciones-1', {
    'Lina pagó 30 mil': conFig({ alto: 156, alt: 'Un estuche de 6 mil, varios cuadernos de 4 mil y un total de 30 mil.', dib: lina }, { 1: 1, 4: 2 }),
    'revisar la moto': turnoFig({ alto: 120, alt: 'Una moto y la cuenta del taller: revisión 15 mil, cada repuesto 9 mil, r repuestos, total 51 mil.', dib: moto }),
  });
  xpCambia('icf-ma-ecuaciones-2', {
    'el largo es el doble del ancho más 4': conFig({ alto: 146, alt: 'Un rectángulo de ancho x cuyo largo es el doble del ancho más 4.', dib: marco2 }, { 0: 1, 1: 2, 2: 3, 3: 6, 4: 4, 5: 5 }),
    'Una huerta mide x de ancho': turnoFig({ alto: 116, alt: 'Una huerta rectangular de ancho x; el largo es el triple del ancho menos 2.', dib: huerta }),
  });
  xpCambia('icf-ma-ecuaciones-3', {
    'Dos arepas y tres gaseosas': conFig({ alto: 150, alt: 'Dos compras: dos arepas y tres gaseosas por 13 mil; una arepa y dos gaseosas por 8 mil.', dib: compras }, { 1: 1, 4: 2, 5: 3 }),
    'manillas (m)': turnoFig({ alto: 114, alt: 'Nueve cosas sin abrir, manillas de 2 mil y llaveros de 1 mil, pagadas con 14 mil.', dib: bolsa9 }),
  });
  xpCambia('icf-ma-ecuaciones-4', {
    'medir **al menos** 120 cm': conFig({ alto: 126, alt: 'Una regla de estaturas de 100 a 200 cm con marcas en 120 y en 190.', dib: estatura }, { 1: 1, 3: 2, 4: 3, 5: 1 }),
    'Una tarifa es para quienes': turnoFig({ alto: 96, alt: 'Una recta de edades de 8 a 20 años con marcas en 12 y en 17.', dib: edades }),
  });
})();
;
//#archivo js/explora-ma-lineal.js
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
;
//#archivo js/explora-ma-finanzas.js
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
;
//#archivo js/explora-ma-medida.js
// Preicfes · Matemáticas · mundo icf-ma-medida: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Tres puestas en escena: el jardín de Doña Rosa (perímetro y área), la pista y la plaza (círculos) y los tanques (volumen).
(() => {
  const N = x => Math.round(x * 100) / 100;
  const GR = Math.PI / 180;
  // Las manijas viejas eran reglas debajo del dibujo: ahora se toman sobre la figura misma.
  const mano = (cara, en, de) => viejo => ({ ...viejo, manijas: viejo.manijas.map(m => ({ ...m, cara, en, de })) });
  const angulo = (cx, cy) => (x, y) => { let g = Math.atan2(cy - y, x - cx) / GR; if (g < 0) g += 360; return g > 345 ? 360 : g; };
  const marco = (K, x, y, w, h, cls = 'lg gr') => K.pl([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], cls);
  const rejilla = (K, x, y, a, b, u) => { let s = ''; for (let i = 1; i < a; i++) s += K.l(x + i * u, y, x + i * u, y + b * u, 'ls'); for (let j = 1; j < b; j++) s += K.l(x, y + j * u, x + a * u, y + j * u, 'ls'); return s; };
  const isoX = (o, u, a) => o[0] + a * u * 0.866;

  // ======================================================================================= Perímetro y área: el jardín
  xpCambia('icf-ma-medida-1', {
    '^': xpHaz('dibujo', 'Como en las potencias: un cuadrado de n baldosas por lado tiene n · n baldosas. Agranda el patio hasta que tenga **81 baldosas**.', {
      conecta: 'icf-ma-potencias-1',
      dib: (v, K) => { const u = 14, x = 60, y = 200 - v.n * u; return K.r(x, y, v.n * u, v.n * u, 'su', 2) + rejilla(K, x, y, v.n, v.n, u) + marco(K, x, y, v.n * u, v.n * u) + K.t(x + v.n * u / 2, 218, `${v.n} por lado`, 's tg') + K.t(266, 60, `${v.n * v.n} baldosas`, 'ta'); },
      v: { n: 3 }, metas: { n: 9 }, alto: 232,
      manijas: [{ k: 'n', min: 1, max: 10, paso: 1, cara: 'xy', en: v => [60 + v.n * 14, 200 - v.n * 14], de: (x, y) => ((x - 60) + (200 - y)) / 28 }],
      lee: v => `$${v.n}^2 = ${v.n * v.n}$`, dice: () => 'Cuenta las baldosas de un lado y multiplica.', pista: 'Busca el número que multiplicado por sí mismo da las baldosas.',
    }, 'El área de un cuadrado es su lado al cuadrado: por eso se dice «metros cuadrados».'),
    'Una cancha mide 12 m por 7 m': xpHaz('dibujo', 'Una cancha tiene **30 m** de borde y **56 m²** de superficie. Arrastra su esquina hasta que cumpla las dos cosas.', {
      dib: (v, K) => { const u = 14, x = 40, y0 = 196, W = v.w * u, H = v.h * u; return K.l(x, y0, x + 12 * u + 6, y0, 'lm') + K.l(x, y0, x, y0 - 9 * u - 6, 'lm') + K.r(x, y0 - H, W, H, 'su', 2) + rejilla(K, x, y0 - H, v.w, v.h, u) + marco(K, x, y0 - H, W, H) + K.t(x + W / 2, y0 + 16, `${v.w} m`, 's tg') + K.t(x - 6, y0 - H / 2 + 4, `${v.h} m`, 's tg', 'end') + K.r(230, 20, 100, 44, 'fc', 6) + K.t(280, 37, `borde ${2 * (v.w + v.h)}`, 's tg') + K.t(280, 55, `superficie ${v.w * v.h}`, 's ta'); },
      v: { w: 3, h: 2 }, cumple: v => v.w + v.h === 15 && v.w * v.h === 56, sol: { w: 8, h: 7 }, alto: 226,
      manijas: [{ k: ['w', 'h'], min: [1, 1], max: [12, 9], paso: [1, 1], cara: 'xy', en: v => [40 + v.w * 14, 196 - v.h * 14], de: (x, y) => [(x - 40) / 14, (196 - y) / 14] }],
      lee: v => `$2(${v.w} + ${v.h}) = ${2 * (v.w + v.h)}$ y $${v.w} \\cdot ${v.h} = ${v.w * v.h}$`,
      dice: v => (2 * (v.w + v.h) === 30 ? 'El borde ya da; ahora mira la superficie.' : 'El borde suma los cuatro lados.'), pista: 'Con 30 de borde, largo más ancho dan la mitad. Entre esos pares, busca el que cubre 56.',
    }, 'El borde suma los cuatro lados; la superficie es largo por ancho. Con el mismo borde se puede cubrir más o menos.'),
    'La base mide 10. Mueve la altura': mano('v', v => [132, 160 - 18 * v.h], (x, y) => (160 - y) / 18),
    'Un rectángulo mide **6 por 5**': mano('v', v => [220, 119 - 9 * v.h], (x, y) => (119 - y) / 9),
    'Un trapecio tiene bases **17** y **5**': mano('h', v => [40 + 13 * v.w, 139], x => (x - 40) / 13),
    'Un rombo tiene una diagonal de **8**': mano('v', v => [170, 70 - 5 * v.d], (x, y) => (70 - y) / 5),
    'Un patio de **7 m por 5 m** se rodea': xpHaz('dibujo', 'Un patio tiene **7 m** de frente. Se rodea con **4 vueltas** de cinta y se gastan **96 m**. Arrastra el fondo hasta que la cuenta cierre.', {
      dib: (v, K) => { const u = 14, x = 50, y0 = 200, W = 7 * u, H = v.h * u; let s = K.r(x, y0 - H, W, H, 'su', 2); for (let k = 0; k < 4; k++) s += marco(K, x - 4 - 4 * k, y0 - H - 4 - 4 * k, W + 8 + 8 * k, H + 8 + 8 * k, k ? 'la' : 'lg gr'); return s + K.t(x + W / 2, y0 + 30, '7 m', 's tg') + K.t(x + W + 26, y0 - H / 2 + 4, `${v.h} m`, 's tg', 'start') + K.r(214, 24, 116, 44, 'fc', 6) + K.t(272, 41, `una vuelta ${2 * (7 + v.h)}`, 's tg') + K.t(272, 59, `cuatro: ${8 * (7 + v.h)}`, 's ta'); },
      v: { h: 2 }, metas: { h: 5 }, alto: 236,
      manijas: [{ k: 'h', min: 1, max: 10, paso: 1, cara: 'v', en: v => [99, 200 - v.h * 14], de: (x, y) => (200 - y) / 14 }],
      lee: v => `$4 \\cdot 2(7 + ${v.h}) = ${8 * (7 + v.h)}$`, dice: () => 'Primero una vuelta; luego, por cuatro.', pista: 'Reparte la cinta entre las vueltas: así sabes lo que mide una.',
    }, 'Para cercar con varias vueltas: el borde de una vuelta por el número de vueltas.'),
    'Un cuadrado de lado **5** se agranda a lado **20**': xpHaz('dibujo', 'Un cuadrado de lado **2** se agranda, con la misma forma, hasta cubrir **16 veces** su área. Arrastra la esquina.', {
      dib: (v, K) => { const u = 16, x = 40, y0 = 204, S = v.s * u; return K.r(x, y0 - S, S, S, 'fa', 2) + rejilla(K, x, y0 - S, v.s, v.s, u) + K.r(x, y0 - 2 * u, 2 * u, 2 * u, 'fg', 2) + K.t(x + S / 2, y0 + 16, `lado ${v.s}`, 's ta') + K.r(222, 24, 108, 44, 'fc', 6) + K.t(276, 41, `lado ×${N(v.s / 2)}`, 's tg') + K.t(276, 59, `área ×${N(v.s * v.s / 4)}`, 's ta'); },
      v: { s: 3 }, metas: { s: 8 }, alto: 226,
      manijas: [{ k: 's', min: 2, max: 10, paso: 1, cara: 'xy', en: v => [40 + v.s * 16, 204 - v.s * 16], de: (x, y) => ((x - 40) + (204 - y)) / 32 }],
      lee: v => `$${N(v.s / 2)} \\cdot ${N(v.s / 2)} = ${N(v.s * v.s / 4)}$`, dice: () => 'Mira cuántas veces cabe el cuadrado viejo.', pista: 'Si el lado se multiplica por un número, el área se multiplica por ese número dos veces.',
    }, 'Si el lado se multiplica por k, el área se multiplica por k · k: lado doble, área cuádruple.'),
    '$': xpHaz('dibujo', 'Esto sirve para Pitágoras: el cuadrado del lado largo cubre lo mismo que los otros dos juntos. Agranda el cuadrado grande hasta que cubra **9 + 16**.', {
      prepara: 'icf-ma-forma-2',
      dib: (v, K) => { const u = 13, S = v.s * u; return K.r(24, 200 - 3 * u, 3 * u, 3 * u, 'fg', 2) + rejilla(K, 24, 200 - 3 * u, 3, 3, u) + K.r(76, 200 - 4 * u, 4 * u, 4 * u, 'fG', 2) + rejilla(K, 76, 200 - 4 * u, 4, 4, u) + K.t(43, 216, '9', 's tg') + K.t(102, 216, '16', 's tg') + K.r(160, 200 - S, S, S, 'su', 2) + rejilla(K, 160, 200 - S, v.s, v.s, u) + marco(K, 160, 200 - S, S, S) + K.t(160 + S / 2, 216, `${v.s * v.s}`, 's ta'); },
      v: { s: 2 }, metas: { s: 5 }, alto: 226,
      manijas: [{ k: 's', min: 1, max: 8, paso: 1, cara: 'xy', en: v => [160 + v.s * 13, 200 - v.s * 13], de: (x, y) => ((x - 160) + (200 - y)) / 26 }],
      lee: v => `$${v.s}^2 = ${v.s * v.s}$`, dice: () => 'Suma las dos áreas pequeñas.', pista: 'Junta los cuadritos de los dos cuadrados y busca el lado que los cubre.',
    }, 'Las áreas de cuadrados se suman: así se prueba Pitágoras en la lección de triángulos.'),
  });
  EXPLORA['icf-ma-medida-1'].practica = {
    'Borde y superficie': ['huerta-doble'], 'Paso a paso: igualar dos áreas': ['estaca-camino'], 'Paso a paso: un marco que se acuesta': ['corral-rio'],
    'Paso a paso: la diagonal que falta': ['cometa-liston'], 'Más difícil: pasar unidades de área': ['baldosa-patio'],
    'Paso a paso: cercar y pagar': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };

  // ========================================================================== Figuras compuestas y círculos: la pista
  xpCambia('icf-ma-medida-2', {
    '^': xpHaz('dibujo', 'Del cuadrado al círculo: un círculo de **radio 4** cabe justo dentro de un cuadrado. Agranda el cuadrado hasta que lo encierre sin cortarlo.', {
      conecta: 'icf-ma-medida-1',
      dib: (v, K) => { const h = v.s * 5; return K.r(170 - h, 110 - h, 2 * h, 2 * h, 'su', 2) + marco(K, 170 - h, 110 - h, 2 * h, 2 * h) + K.c(170, 110, 40, 'fa') + K.l(170, 110, 210, 110, 'lf') + K.t(190, 104, '4', 's tf') + K.t(24, 30, `lado ${v.s}`, 's tg', 'start') + K.t(24, 48, `cuadrado ${v.s * v.s}`, 's tg', 'start'); },
      v: { s: 4 }, metas: { s: 8 }, alto: 226,
      manijas: [{ k: 's', min: 2, max: 12, paso: 1, cara: 'xy', en: v => [170 + v.s * 5, 110 + v.s * 5], de: (x, y) => ((x - 170) + (y - 110)) / 10 }],
      lee: v => `$${v.s}^2 = ${v.s * v.s}$ y $\\pi \\cdot 4^2 = 16\\pi \\approx 50.3$`, dice: () => 'El círculo toca los cuatro lados.', pista: 'De un lado al otro del círculo hay dos radios.',
    }, 'Un círculo de radio r cabe en un cuadrado de lado 2r y cubre algo más de sus tres cuartas partes.'),
    'Una rueda tiene **radio** 20 cm': xpHaz('dibujo', 'Una rueda avanza **10π cm** en una vuelta. Arrastra su radio hasta que el borde, desenrollado, mida eso.', {
      dib: (v, K) => { const L = 2 * v.r * 5.5 * Math.PI, m = 10 * 5.5 * Math.PI; return K.c(100, 96, v.r * 9, 'fc') + K.l(100, 96, 100 + v.r * 9, 96, 'lg gr') + K.c(100, 96, 3, 'fk') + K.t(100 + v.r * 4.5, 90, `r = ${v.r}`, 's tg') + K.l(30, 206, 30 + L, 206, 'la gr') + K.l(30 + m, 196, 30 + m, 216, 'lf d') + K.t(30 + m, 190, '10π', 's tf') + K.t(30, 228, `borde ${2 * v.r}π`, 's ta', 'start'); },
      v: { r: 2 }, metas: { r: 5 }, alto: 236,
      manijas: [{ k: 'r', min: 1, max: 8, paso: 1, cara: 'h', en: v => [100 + v.r * 9, 96], de: x => (x - 100) / 9 }],
      lee: v => `$2\\pi \\cdot ${v.r} = ${2 * v.r}\\pi$`, dice: () => 'Una vuelta desenrolla todo el borde.', pista: 'El borde es dos veces π por el radio.',
    }, 'Una vuelta de rueda avanza su borde: dos veces π por el radio, o π por el diámetro.'),
    'Un disco tiene **diámetro** 10': xpHaz('dibujo', 'Un arco de medio círculo mide **3π**. Estira el ancho de la media rueda, su diámetro, hasta que el arco mida eso.', {
      dib: (v, K) => { const R = v.d * 5.5; return K.sec(170, 176, R, 0, 180, 'fa') + K.arc(170, 176, R, 0, 180, 'lg gr') + K.l(170 - R, 176, 170 + R, 176, 'lf') + K.t(170, 196, `diámetro ${v.d}`, 's tf') + K.t(170, 30, `arco ${N(v.d / 2)}π`, 'ta'); },
      v: { d: 2 }, metas: { d: 6 }, alto: 214,
      manijas: [{ k: 'd', min: 2, max: 12, paso: 2, cara: 'h', en: v => [170 + v.d * 5.5, 176], de: x => (x - 170) / 5.5 }],
      lee: v => `$\\pi \\cdot ${N(v.d / 2)} = ${N(v.d / 2)}\\pi$`, dice: () => 'Media vuelta es la mitad del borde.', pista: 'Media vuelta mide π por el radio, y el radio es la mitad del diámetro.',
    }, 'El borde entero es π por el diámetro; medio círculo, la mitad de eso.'),
    'Un tapete redondo ocupa **144π**': mano('h', v => [170 + 5 * v.r, 82], x => (x - 170) / 5),
    'El círculo mide $36\\pi$. Abre el sector': mano('xy', v => [170 + 72 * Math.cos(v.a * GR), 92 - 72 * Math.sin(v.a * GR)], angulo(170, 92)),
    'En un círculo de **radio 10**, abre': mano('xy', v => [170 + 72 * Math.cos(v.a * GR), 92 - 72 * Math.sin(v.a * GR)], (x, y) => { let g = Math.atan2(92 - y, x - 170) / GR; if (g < -90) g += 360; return g; }),
    'Un disco de **radio 10** debe quedar como anillo': mano('h', v => [170 + 7.5 * v.r, 82], x => (x - 170) / 7.5),
    'A una placa de 9 por 6': xpHaz('dibujo', 'A una placa de **9 por 6** se le corta un cuadrado en una esquina y deben quedar **45** cuadros. Arrastra el corte.', {
      dib: (v, K) => { const u = 18, x = 60, y = 40, c = v.s * u; return K.r(x, y, 9 * u, 6 * u, 'fa', 2) + rejilla(K, x, y, 9, 6, u) + K.r(x + 9 * u - c, y, c, c, 'fop', 0) + K.r(x + 9 * u - c, y, c, c, 'fn d', 0) + K.t(x + 4.5 * u, y + 6 * u + 18, '9', 's tm') + K.t(x - 8, y + 3 * u + 4, '6', 's tm', 'end') + K.t(170, 196, `quedan ${54 - v.s * v.s}`, 'ta'); },
      v: { s: 1 }, metas: { s: 3 }, alto: 214,
      manijas: [{ k: 's', min: 1, max: 5, paso: 1, cara: 'xy', en: v => [222 - v.s * 18, 40 + v.s * 18], de: (x, y) => ((222 - x) + (y - 40)) / 36 }],
      lee: v => `$54 - ${v.s}^2 = ${54 - v.s * v.s}$`, dice: () => 'Lo que queda es la placa menos el corte.', pista: 'Mira cuánto hay que quitar y busca el cuadrado que mide eso.',
    }, 'Una figura con un mordisco es la figura completa menos lo que se quitó.'),
    'A una lámina de **12 por 10**': mano('xy', v => [170 + 6 * v.s, 76 + 6 * v.s], (x, y) => ((x - 170) + (y - 76)) / 12),
    'Un tapete redondo mide **4 m de diámetro**': xpHaz('dibujo', 'Un tapete redondo debe cubrir **9π m²**. Arrastra su borde: la medida que ves es el **diámetro**.', {
      dib: (v, K) => { const R = v.d * 6; return K.c(150, 108, R, 'fa') + K.l(150 - R, 108, 150 + R, 108, 'lf gr') + K.t(150, 100, `diámetro ${v.d}`, 's tf') + K.t(280, 40, `radio ${N(v.d / 2)}`, 's tg') + K.t(280, 60, `área ${N(v.d * v.d / 4)}π`, 's ta'); },
      v: { d: 2 }, metas: { d: 6 }, alto: 216,
      manijas: [{ k: 'd', min: 2, max: 14, paso: 2, cara: 'h', en: v => [150 + v.d * 6, 108], de: x => (x - 150) / 6 }],
      lee: v => `$\\pi \\cdot ${N(v.d / 2)}^2 = ${N(v.d * v.d / 4)}\\pi$`, dice: () => 'La fórmula del área usa el radio.', pista: 'Primero parte el diámetro en dos; esa mitad, al cuadrado, va con π.',
    }, 'El área pide el radio: si te dan el diámetro, pártelo en dos antes de elevar al cuadrado.'),
    'Un jardín redondo de radio 4 m lleva alrededor': xpHaz('dibujo', 'Un jardín redondo de **radio 4 m** lleva alrededor un camino que cubre **9π m²**. Arrastra el borde de afuera del camino.', {
      dib: (v, K) => K.c(170, 116, v.R * 10, 'fz') + K.c(170, 116, 40, 'su') + K.l(170, 116, 170 + v.R * 10, 116, 'lg d') + K.t(170 + v.R * 5 + 20, 110, `R = ${v.R}`, 's tg') + K.t(170, 120, 'jardín', 's tm') + K.t(20, 226, `camino ${v.R * v.R - 16}π`, 's ta', 'start'),
      v: { R: 8 }, metas: { R: 5 }, alto: 236,
      manijas: [{ k: 'R', min: 5, max: 10, paso: 1, cara: 'h', en: v => [170 + v.R * 10, 116], de: x => (x - 170) / 10 }],
      lee: v => `$\\pi \\cdot ${v.R}^2 - \\pi \\cdot 4^2 = ${v.R * v.R - 16}\\pi$`, dice: () => 'El camino es el círculo grande menos el jardín.', pista: 'Suma el camino y el jardín: eso cubre el círculo grande.',
    }, 'Un camino alrededor es un anillo: círculo de afuera menos círculo de adentro.'),
    '$': xpHaz('dibujo', 'En la siguiente lección se miden ángulos: un cuarto de vuelta es un ángulo recto, de **90°**. Abre el sector hasta que sea un cuarto del círculo.', {
      prepara: 'icf-ma-forma-1',
      dib: (v, K) => K.c(170, 112, 80, 'fc') + K.sec(170, 112, 80, 0, v.a, 'fa') + K.l(90, 112, 250, 112, 'ls') + K.l(170, 32, 170, 192, 'ls') + K.c(170, 112, 3, 'fk') + K.t(20, 30, `${v.a}°`, 'B ta', 'start') + K.t(20, 50, `${N(v.a / 3.6)} % de la vuelta`, 's tm', 'start'),
      v: { a: 210 }, metas: { a: 90 }, alto: 214,
      manijas: [{ k: 'a', min: 30, max: 330, paso: 30, cara: 'xy', en: v => [170 + 80 * Math.cos(v.a * GR), 112 - 80 * Math.sin(v.a * GR)], de: angulo(170, 112) }],
      lee: v => `$\\tfrac{${v.a}}{360}$ de vuelta`, dice: () => 'Las rayas parten el círculo en cuatro.', pista: 'Una vuelta entera son 360°: busca la cuarta parte.',
    }, 'Un ángulo es una parte de la vuelta: la vuelta entera son 360° y un cuarto son 90°.'),
  });
  EXPLORA['icf-ma-medida-2'].practica = {
    'El círculo': ['pista-escalonada'], 'Partes y anillos': ['cabra-cuerda'], 'Paso a paso: del arco al ángulo': ['aspersor-sector'],
    'Paso a paso: el hueco de un anillo': ['plaza-fuente'], 'Paso a paso: el borde de una figura mixta': ['marco-ventana'],
    'Paso a paso: rectángulo y medio círculo': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };

  // =========================================================================== Volumen y capacidad: tanques y cajas
  xpCambia('icf-ma-medida-3', {
    '^': xpHaz('dibujo', 'Del círculo al cilindro: la base de un tarro es un círculo. Si esa base mide **9π**, arrastra su borde hasta el radio que tiene.', {
      conecta: 'icf-ma-medida-2',
      dib: (v, K) => `<ellipse class="xf fa" cx="170" cy="150" rx="${v.r * 20}" ry="${v.r * 7}"/>` + K.l(170, 150, 170 + v.r * 20, 150, 'lg gr') + K.c(170, 150, 3, 'fk') + K.t(170 + v.r * 10, 144, `r = ${v.r}`, 's tg') + K.t(170, 40, `base ${v.r * v.r}π`, 'ta'),
      v: { r: 1 }, metas: { r: 3 }, alto: 214,
      manijas: [{ k: 'r', min: 1, max: 7, paso: 1, cara: 'h', en: v => [170 + v.r * 20, 150], de: x => (x - 170) / 20 }],
      lee: v => `$\\pi \\cdot ${v.r}^2 = ${v.r * v.r}\\pi$`, dice: () => 'Es el área de un círculo.', pista: 'El número que acompaña a π es el radio por sí mismo.',
    }, 'Un cilindro es una pila de círculos: su base es π r², como en la lección de círculos.'),
    'Calcula cada cubo': xpHaz('dibujo', 'Un cubo se arma con **64 cubitos**. Arrastra su esquina hasta que tenga la arista justa.', {
      dib: (v, K) => K.caja([150, 214], 14, v.a, v.a, v.a, 'fa') + K.t(286, 40, `${v.a * v.a * v.a} cubitos`, 'ta'),
      v: { a: 2 }, metas: { a: 4 }, alto: 226,
      manijas: [{ k: 'a', min: 1, max: 6, paso: 1, cara: 'h', en: v => [isoX([150, 214], 14, v.a), 214 - v.a * 14 * 0.4], de: x => (x - 150) / (14 * 0.866) }],
      lee: v => `$${v.a} \\cdot ${v.a} \\cdot ${v.a} = ${v.a ** 3}$`, dice: () => 'Largo, ancho y alto son iguales.', pista: 'Busca un número que, multiplicado tres veces por sí mismo, dé los cubitos.',
    }, 'Un cubo de arista a guarda a · a · a cubitos: a al cubo.'),
    'Un cartón de leche': xpHaz('dibujo', 'Un cartón tiene base de **10 cm por 10 cm** y debe guardar **2 litros**, que son 2 000 cm³. Sube su altura.', {
      dib: (v, K) => { const H = v.h * 4; return K.r(140, 210 - H, 60, H, 'fc', 2) + K.r(140, 210 - H, 60, H, 'ag2', 2) + K.p([[140, 210 - H], [170, 196 - H], [200, 210 - H]], 'fz') + K.t(170, 226, '10 por 10', 's tm') + K.t(210, 210 - H / 2, `${v.h} cm`, 's tg', 'start') + K.r(232, 24, 98, 44, 'fc', 6) + K.t(281, 41, `${100 * v.h} cm³`, 's ta') + K.t(281, 59, `${N(v.h / 10)} litros`, 's tg'); },
      v: { h: 5 }, metas: { h: 20 }, alto: 236,
      manijas: [{ k: 'h', min: 5, max: 40, paso: 5, cara: 'v', en: v => [170, 210 - v.h * 4], de: (x, y) => (210 - y) / 4 }],
      lee: v => `$100 \\cdot ${v.h} = ${100 * v.h}$ cm³`, dice: () => 'Cada centímetro de alto guarda una capa de cien.', pista: 'Un litro son mil centímetros cúbicos; reparte entre la base.',
    }, 'Un litro es un cubo de 10 cm de lado: mil centímetros cúbicos.'),
    'Cada capa es de 4 por 3. Apila': mano('v', v => [178.66, 142 - 20 * v.c], (x, y) => (142 - y) / 20),
    // Pregunta inversa: las capas ya están puestas; lo que falta es el fondo.
    'Una caja tiene fondo de **5 por 5**': xpHaz('dibujo', 'Una caja de **4 capas** debe llevar **120** cubitos y su fondo tiene **5** de frente. Arrastra el fondo hacia atrás hasta que quepan.', {
      dib: (v, K) => K.caja([200, 220], 10, 5, v.b, 4, 'fa') + K.t(24, 40, `${20 * v.b} cubitos`, 'ta', 'start') + K.t(24, 60, `fondo 5 por ${v.b}`, 's tg', 'start'),
      v: { b: 2 }, metas: { b: 6 }, alto: 232,
      manijas: [{ k: 'b', min: 1, max: 9, paso: 1, cara: 'h', en: v => XPK.iso([200, 220], 10, 0, v.b, 0), de: x => (200 - x) / (10 * 0.866) }],
      lee: v => `$5 \\cdot ${v.b} \\cdot 4 = ${20 * v.b}$`, dice: () => 'Cada fila del fondo, en las 4 capas, suma veinte.', pista: 'Reparte los cubitos entre las capas: eso es una capa. Luego mira cuántas filas de 5 tiene.',
    }, 'Si faltan el largo o el ancho, se reparte el volumen entre lo que sí se sabe: aquí, 120 entre 4 capas y entre 5.'),
    // Pregunta inversa: la altura está dada; se busca el radio (otro mando del mismo vaso).
    'Un vaso de **radio 4** debe tener': xpHaz('dibujo', 'Un vaso de **5 de alto** debe tener **80π** de volumen. Arrastra el borde de su base hasta el **radio** que necesita.', {
      dib: (v, K) => { const R = v.r * 13, yb = 176, H = 65, yt = yb - H, el = (y, cls) => `<ellipse class="xf ${cls}" cx="150" cy="${y}" rx="${R}" ry="${N(R * 0.3)}"/>`; return el(yb, 'fa') + K.r(150 - R, yt, 2 * R, H, 'fc', 0) + el(yt, 'fc') + K.l(150 - R, yt, 150 - R, yb, 'lm') + K.l(150 + R, yt, 150 + R, yb, 'lm') + K.l(150, yb, 150 + R, yb, 'lg gr') + K.t(150 + R / 2, yb + 20, `r = ${v.r}`, 's tg') + K.t(150 - R - 8, yt + H / 2 + 4, 'alto 5', 's tm', 'end') + K.r(240, 20, 90, 44, 'fc', 6) + K.t(285, 37, `base ${v.r * v.r}π`, 's tg') + K.t(285, 55, `vaso ${5 * v.r * v.r}π`, 's ta'); },
      v: { r: 1 }, metas: { r: 4 }, alto: 214,
      manijas: [{ k: 'r', min: 1, max: 6, paso: 1, cara: 'h', en: v => [150 + v.r * 13, 176], de: x => (x - 150) / 13 }],
      lee: v => `$\\pi \\cdot ${v.r}^2 \\cdot 5 = ${5 * v.r * v.r}\\pi$`, dice: () => 'Primero piensa cuánto debe medir la base.', pista: 'Reparte el volumen entre la altura: eso mide la base. Después busca el radio que al cuadrado da ese número.',
    }, 'Volumen entre altura da la base; y de la base, π r², sale el radio.'),
    'Vacía **un** cono lleno en un cilindro': mano('v', v => [235, 125 - 5 * v.n], (x, y) => (125 - y) / 5),
    'Una pirámide de base cuadrada de lado **5**': xpHaz('dibujo', 'Una pirámide de base cuadrada de lado **6** debe tener volumen **84**. Sube su punta.', {
      dib: (v, K) => { const H = v.h * 15; return K.r(128, 210 - H, 84, H, 'fn d', 0) + K.p([[128, 210], [212, 210], [170, 210 - H]], 'fa') + K.t(170, 226, 'lado 6', 's tm') + K.t(220, 214 - H / 2, `${v.h}`, 's tg', 'start') + K.r(238, 24, 92, 44, 'fc', 6) + K.t(284, 41, `caja ${36 * v.h}`, 's tm') + K.t(284, 59, `pirámide ${12 * v.h}`, 's ta'); },
      v: { h: 2 }, metas: { h: 7 }, alto: 236,
      manijas: [{ k: 'h', min: 1, max: 12, paso: 1, cara: 'v', en: v => [170, 210 - v.h * 15], de: (x, y) => (210 - y) / 15 }],
      lee: v => `$\\tfrac{36 \\cdot ${v.h}}{3} = ${12 * v.h}$`, dice: () => 'La pirámide es la tercera parte de su caja.', pista: 'La caja de la misma base y altura vale el triple de la pirámide.',
    }, 'Pirámide: área de la base por altura, entre tres.'),
    'Una caja mide **7** de largo, **2** de fondo': xpHaz('dibujo', 'Una caja mide **5** de largo y **4** de fondo, y para forrarla entera se usan **94** cuadros. Sube su altura.', {
      dib: (v, K) => K.caja([150, 220], 12, 5, 4, v.h, 'fa') + K.r(234, 24, 96, 44, 'fc', 6) + K.t(282, 41, 'tapas 40', 's tm') + K.t(282, 59, `piel ${40 + 18 * v.h}`, 's ta'),
      v: { h: 1 }, metas: { h: 3 }, alto: 232,
      manijas: [{ k: 'h', min: 1, max: 8, paso: 1, cara: 'v', en: v => [isoX([150, 220], 12, 5), 196 - v.h * 12], de: (x, y) => (196 - y) / 12 }],
      lee: v => `$2(20 + ${5 * v.h} + ${4 * v.h}) = ${40 + 18 * v.h}$`, dice: () => 'Dos tapas de 5 por 4 y cuatro costados.', pista: 'Las tapas no cambian; cada cuadro de altura agrega una franja alrededor.',
    }, 'Piel de una caja: dos tapas y cuatro costados, cara por cara.'),
    'Un tanque de vidrio de **40 por 20 por 30 cm**': xpHaz('dibujo', 'Un acuario tiene fondo de **50 por 30 cm**. Se le echan **30 litros**. Arrastra el nivel hasta donde llega el agua.', {
      dib: (v, K) => K.r(95, 210 - v.h * 4, 150, v.h * 4, 'ag2', 0) + K.pl([[95, 50], [95, 210], [245, 210], [245, 50]], 'gr') + K.t(170, 226, '50 por 30 cm', 's tm') + K.t(252, 214 - v.h * 4, `${v.h} cm`, 's tg', 'start') + K.t(20, 36, `${N(1.5 * v.h)} litros`, 'ta', 'start'),
      v: { h: 5 }, metas: { h: 20 }, alto: 236,
      manijas: [{ k: 'h', min: 5, max: 40, paso: 5, cara: 'v', en: v => [170, 210 - v.h * 4], de: (x, y) => (210 - y) / 4 }],
      lee: v => `$50 \\cdot 30 \\cdot ${v.h} = ${1500 * v.h}$ cm³`, dice: () => 'Cada centímetro de agua es una capa de 50 por 30.', pista: 'Pasa los litros a centímetros cúbicos y repártelos en el fondo.',
    }, 'Altura del agua: el volumen repartido en el fondo, con las unidades iguales.'),
    'A una caja de 2 por 3 por 5': xpHaz('dibujo', 'Una caja de **2 por 3 por 5** se agranda con la misma forma hasta guardar **8 veces** lo de antes. Arrastra la escala.', {
      dib: (v, K) => K.caja([150, 222], 8, 2 * v.k, 3 * v.k, 5 * v.k, 'fa', false) + K.t(20, 36, `medidas ×${N(v.k)}`, 's tg', 'start') + K.t(20, 56, `guarda ${N(30 * v.k ** 3)}`, 'ta', 'start'),
      v: { k: 1 }, metas: { k: 2 }, alto: 236,
      manijas: [{ k: 'k', min: 1, max: 3, paso: 0.5, cara: 'v', en: v => [isoX([150, 222], 8, 2 * v.k), 222 - 46.4 * v.k], de: (x, y) => (222 - y) / 46.4 }],
      lee: v => `$30 \\cdot ${N(v.k)}^3 = ${N(30 * v.k ** 3)}$`, dice: () => 'Antes guardaba 30.', pista: 'Las tres medidas crecen a la vez: el volumen se multiplica por la escala tres veces.',
    }, 'Si cada medida se multiplica por k, el volumen se multiplica por k · k · k.'),
    '$': xpHaz('dibujo', 'Después se arman sólidos con plantillas. Esta tiene un fondo de **4 por 3** y se dobla en caja abierta que debe guardar **24**. Sube las solapas.', {
      prepara: 'icf-ma-espacio-2',
      dib: (v, K) => { const u = 20, x = 130, y = 100, h = v.h * u; return K.r(x, y, 4 * u, 3 * u, 'fa', 0) + K.r(x, y - h, 4 * u, h, 'fg', 0) + K.r(x, y + 3 * u, 4 * u, h, 'fg', 0) + K.r(x - h, y, h, 3 * u, 'fg', 0) + K.r(x + 4 * u, y, h, 3 * u, 'fg', 0) + rejilla(K, x, y, 4, 3, u) + K.t(x + 2 * u, y + 1.5 * u + 5, 'fondo', 's tm') + K.t(20, 30, `alto ${v.h}`, 's tg', 'start') + K.t(20, 50, `guarda ${12 * v.h}`, 'ta', 'start'); },
      v: { h: 1 }, metas: { h: 2 }, alto: 226,
      manijas: [{ k: 'h', min: 1, max: 4, paso: 1, cara: 'v', en: v => [170, 100 - v.h * 20], de: (x, y) => (100 - y) / 20 }],
      lee: v => `$4 \\cdot 3 \\cdot ${v.h} = ${12 * v.h}$`, dice: () => 'Las solapas serán las paredes.', pista: 'La altura de la caja es lo que miden las solapas.',
    }, 'Una plantilla doblada es una caja: el fondo es la base y las solapas dan la altura.'),
  });
  EXPLORA['icf-ma-medida-3'].practica = {
    'Por capas': ['caja-esquinas'], 'Paso a paso: la altura de un cilindro': ['grifo-alarma'], 'Paso a paso: el agua de dos conos': ['conos-vaso'],
    'Paso a paso: las caras de una caja': ['forra-caja'], 'Más difícil: pasar unidades de volumen': ['piedra-pecera'],
    'Paso a paso: un acuario a medio llenar': ['completa-solucion'], 'Errores que quitan puntos': ['caza-error'],
  };
})();
;
//#archivo js/explora-ma-forma.js
// Preicfes · Matemáticas · mundo icf-ma-forma: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
//   forma-1 «El taller de Iván»: de la tajada de pizza (círculos) a girar una bandera (rotaciones); los ángulos se abren
//     tomando el rayo, el triángulo se cierra girando su lado y la tercera varilla se estira hasta que ya no cierra.
//   forma-2 (la muestra de Pitágoras): del área del cuadrado a la distancia en coordenadas.
//   forma-3 «La ciudad de las sombras»: de la escala de un plano a la homotecia; la foto, la copia y las paralelas, en la mano.
//   forma-4 «El farero»: de las sombras semejantes a la rueda que gira (periódicas); rampas y triángulos que se estiran.
(() => {
  const R = g => g * Math.PI / 180;
  const giro = (O, x, y) => Math.atan2(O[1] - y, x - O[0]) * 180 / Math.PI;
  const g360 = (O, x, y) => { const g = giro(O, x, y); return g < 0 ? g + 360 : g; };
  const corta = (x, a, b) => Math.max(a, Math.min(b, x));
  const N = x => String(Math.round(x * 10) / 10);
  const grueso = (K, P, Q, cls, w) => `<line class="xl ${cls}" x1="${K.n(P[0])}" y1="${K.n(P[1])}" x2="${K.n(Q[0])}" y2="${K.n(Q[1])}" style="stroke-width:${w}"/>`;

  // ── forma-1 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  // La tajada de pizza: un sector de la vuelta que se abre tomando su borde.
  const PZ = [170, 108];
  const pizza = (v, K) => `<circle class="xf fo" cx="${PZ[0]}" cy="${PZ[1]}" r="74"/><circle class="xl lm" cx="${PZ[0]}" cy="${PZ[1]}" r="74"/>`
    + K.sec(PZ[0], PZ[1], 74, 0, v.g, 'fg') + K.l(PZ[0], PZ[1], PZ[0] + 74, PZ[1], 'la') + K.l(PZ[0], PZ[1], ...K.at(PZ[0], PZ[1], 74, v.g), 'la')
    + K.t(PZ[0], 212, `${v.g}° de 360°`, 'ta');
  // Un ángulo con un rayo fijo a la derecha y otro que se toma por la punta.
  const AV = [86, 176];
  const abre = (v, K) => K.l(AV[0], AV[1], 316, AV[1], 'la') + K.l(AV[0], AV[1], ...K.at(AV[0], AV[1], 130, v.g), 'la')
    + K.sec(AV[0], AV[1], 30, 0, v.g, 'fg') + K.t(...K.at(AV[0], AV[1], 50, v.g / 2), `${v.g}°`, 's tg') + K.c(AV[0], AV[1], 4, 'fk');
  const deAbre = (x, y) => { const g = giro(AV, x, y); return g < 0 ? (g < -90 ? 180 : 0) : g; };
  // Dos vecinos sobre una recta: se toma el rayo; el vecino de la izquierda es lo que falta.
  const VC = [170, 170];
  const vecinos = (v, K) => K.l(24, VC[1], 316, VC[1], 'la') + K.l(VC[0], VC[1], ...K.at(VC[0], VC[1], 120, v.g), 'la')
    + K.sec(VC[0], VC[1], 28, 0, v.g, 'fa') + K.sec(VC[0], VC[1], 40, v.g, 180, 'fg') + K.t(...K.at(VC[0], VC[1], 62, (v.g + 180) / 2), `${180 - v.g}°`, 's tg')
    + K.t(...K.at(VC[0], VC[1], 46, v.g / 2), `${v.g}°`, 's ta') + K.c(VC[0], VC[1], 4, 'fk');
  const deVec = (x, y) => { const g = giro(VC, x, y); return g < 0 ? (g < -90 ? 180 : 0) : g; };
  // Triángulo con 35° fijos en A: el lado de B gira y el tercer ángulo sale solo.
  const TA = [56, 196], TB = [256, 196];
  const tercero = v => { const ta = Math.tan(R(35)), tb = Math.tan(R(v.b)), x = TA[0] + (TB[0] - TA[0]) * tb / (ta + tb); return [x, TA[1] - (x - TA[0]) * ta]; };
  const tri35 = (v, K) => {
    const C = tercero(v);
    return K.l(14, TA[1], 326, TA[1], 'lm') + K.p([TA, TB, C], 'fa') + K.ang(TA, TB, C, 26, '35°', 'fg', 's tg') + K.ang(TB, TA, C, 26, `${v.b}°`, 'fg', 's tg')
      + K.ang(C, TA, TB, 16, '', 'ff') + K.t(C[0], C[1] - 10, `${145 - v.b}°`, 's to');
  };
  // Tres varillas: 8 desde A, 3 desde B y la tercera de base, que se estira por su punta.
  const VA = [34, 186], VU = 20;
  const varillas = (v, K) => {
    const B = [VA[0] + v.x * VU, VA[1]], a = 8, b = 3;
    let s = K.l(14, VA[1], 326, VA[1], 'lm') + grueso(K, VA, B, 'lf', 6);
    if (v.x > a - b && v.x < a + b) {
      const cx = (a * a - b * b + v.x * v.x) / (2 * v.x), h = Math.sqrt(Math.max(0, a * a - cx * cx)), C = [VA[0] + cx * VU, VA[1] - h * VU];
      s += K.p([VA, B, C], 'fa') + K.l(VA[0], VA[1], C[0], C[1], 'la') + K.l(B[0], B[1], C[0], C[1], 'lg') + K.c(C[0], C[1], 5, 'fG');
    } else {
      const corto = v.x <= a - b, P = K.at(VA[0], VA[1], a * VU, corto ? 70 : 2), Q = K.at(B[0], B[1], b * VU, corto ? 110 : 178);
      s += K.l(VA[0], VA[1], P[0], P[1], 'la') + K.l(B[0], B[1], Q[0], Q[1], 'lg') + K.t(170, 20, corto ? 'no se alcanzan' : 'quedan acostadas', 's tf');
    }
    return s + K.t(VA[0] + 30, VA[1] - 40, '8', 's ta') + K.t(B[0] - 4, VA[1] - 28, '3', 's tg') + K.t((VA[0] + B[0]) / 2, VA[1] + 20, v.x, 's tf');
  };
  // La bandera que gira sobre su clavo (con la de antes, quieta y punteada).
  const BD = [170, 136];
  const bandera = (v, K) => {
    const d = 90 - v.g, T = K.at(BD[0], BD[1], 90, d), tip = K.at(T[0], T[1], 50, d - 90 - 16), low = K.at(BD[0], BD[1], 62, d);
    return K.l(BD[0], BD[1], BD[0], BD[1] - 90, 'lm d') + K.p([[BD[0], BD[1] - 90], [BD[0] + 48, BD[1] - 76], [BD[0], BD[1] - 62]], 'fn')
      + grueso(K, BD, T, 'la', 4) + K.p([T, tip, low], 'fg') + K.sec(BD[0], BD[1], 26, d, 90, 'fa') + K.c(BD[0], BD[1], 5, 'fk') + K.t(BD[0], 236, `giró ${v.g}°`, 'ta');
  };

  xpCambia('icf-ma-forma-1', {
    '^': { ...xpHaz('dibujo', 'Una tajada de pizza es una parte de la **vuelta** entera. Iván abre una hasta **un cuarto de vuelta**: tómala por el borde.', {
      dib: pizza, v: { g: 30 }, metas: { g: 90 }, alto: 226,
      manijas: [{ k: 'g', min: 15, max: 345, paso: 15, cara: 'xy', en: v => XPK.at(PZ[0], PZ[1], 74, v.g), de: (x, y) => g360(PZ, x, y) }] },
    'Un cuarto de vuelta son 360 ÷ 4 = 90°: el ángulo recto, la esquina de un cuaderno.'), conecta: 'icf-ma-medida-2' },
    'Abre el ángulo hasta **135°**': viejo => ({ ...viejo, dib: abre, v: { g: 30 }, alto: 220,
      manijas: [{ k: 'g', min: 0, max: 180, paso: 15, cara: 'xy', en: v => XPK.at(AV[0], AV[1], 70, v.g), de: deAbre }] }),
    'Empecemos por la idea: dos ángulos vecinos': viejo => ({ ...viejo, texto: 'En el taller de Iván las tablas giran sobre un clavo. Empecemos por la idea: dos ángulos vecinos sobre una recta completan **180°**.' }),
    'Gira el rayo hasta que el vecino mida': viejo => ({ ...viejo, dib: vecinos, alto: 220,
      manijas: [{ k: 'g', min: 15, max: 165, paso: 15, cara: 'xy', en: v => XPK.at(VC[0], VC[1], 120, v.g), de: deVec }] }),
    'dos ángulos miden 35° y 85°': xpHaz('dibujo', 'Un triángulo tiene 35° en A. Gira el lado de la derecha hasta que el ángulo en B mida **85°** y mira cuánto le queda a la punta.', {
      dib: tri35, v: { b: 40 }, metas: { b: 85 }, alto: 220,
      manijas: [{ k: 'b', min: 20, max: 95, paso: 5, cara: 'xy', en: v => XPK.at(TB[0], TB[1], 64, 180 - v.b), de: (x, y) => 180 - giro(TB, x, y) }],
      lee: v => `$180^\\circ - 35^\\circ - ${v.b}^\\circ = ${145 - v.b}^\\circ$` },
    'A la punta le quedan 180 − 35 − 85 = 60°; su exterior vale 35 + 85 = 120°: la suma de los dos lejanos.'),
    'Tercera idea: un lado no puede': viejo => ({ ...viejo, texto: 'La sorpresa del taller: tres varillas no siempre cierran. Tercera idea: un lado no puede ser tan largo como **los otros dos juntos**.' }),
    'Dos lados miden 8 y 3': xpHaz('dibujo', 'Iván tiene varillas de 8 y 3. Estira la tercera hasta la **más larga** (entera) con la que el triángulo todavía cierra.', {
      dib: varillas, v: { x: 4 }, metas: { x: 10 }, alto: 214,
      manijas: [{ k: 'x', min: 1, max: 14, paso: 1, cara: 'h', en: v => [VA[0] + v.x * VU, VA[1]], de: x => (x - VA[0]) / VU }],
      lee: v => `tercera: $${v.x}$ frente a $8 + 3 = 11$` },
    'Debe ser menor que 8 + 3 = 11: la más larga es 10. Y la más corta, 6, porque debe pasar de 8 − 3 = 5.'),
    '$': { ...xpHaz('dibujo', 'Iván cierra el taller girando la bandera de la puerta. Lo que sigue es **rotar** figuras: gírala **un cuarto de vuelta** sobre su clavo.', {
      dib: bandera, v: { g: 0 }, metas: { g: 90 }, alto: 248,
      manijas: [{ k: 'g', min: 0, max: 180, paso: 15, cara: 'xy', en: v => XPK.at(BD[0], BD[1], 90, 90 - v.g), de: (x, y) => corta(90 - giro(BD, x, y), 0, 180) }] },
    'Girar un cuarto de vuelta es rotar 90°: la bandera no cambia de forma ni de tamaño, solo de dirección.'), prepara: 'icf-ma-espacio-1' },
  });

  // ── forma-2 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const CU = [96, 210], CQ = 18;
  const baldosas = (v, K) => {
    let s = '';
    for (let i = 0; i < v.n; i++) for (let j = 0; j < v.n; j++) s += K.r(CU[0] + i * CQ, CU[1] - (j + 1) * CQ, CQ, CQ, 'fg', 0);
    return s + K.r(CU[0], CU[1] - v.n * CQ, v.n * CQ, v.n * CQ, 'fn', 0) + K.t(CU[0] + v.n * CQ / 2, CU[1] + 18, `lado ${v.n}`, 's tm');
  };
  const PO = [60, 214], PU = 20;
  const plano = (v, K) => {
    let s = '';
    for (let i = 0; i <= 12; i++) s += K.l(PO[0] + i * PU, PO[1], PO[0] + i * PU, PO[1] - 9 * PU, 'lr');
    for (let j = 0; j <= 9; j++) s += K.l(PO[0], PO[1] - j * PU, PO[0] + 12 * PU, PO[1] - j * PU, 'lr');
    const P = [PO[0] + v.x * PU, PO[1] - v.y * PU];
    return s + K.l(PO[0], PO[1], PO[0] + 12 * PU, PO[1], 'la') + K.l(PO[0], PO[1], PO[0], PO[1] - 9 * PU, 'la') + K.p([PO, [P[0], PO[1]], P], 'fa')
      + K.l(PO[0], PO[1], P[0], P[1], 'lg') + K.c(PO[0], PO[1], 4, 'fk') + K.t(PO[0] - 8, PO[1] + 14, 'O', 's', 'end')
      + K.t((PO[0] + P[0]) / 2, PO[1] + 16, v.x, 's tm') + K.t(P[0] + 8, (P[1] + PO[1]) / 2, v.y, 's tm', 'start');
  };
  xpCambia('icf-ma-forma-2', {
    '^': { ...xpHaz('dibujo', 'En la lección de **perímetro y área** viste que un cuadrado cubre su lado por sí mismo. Estira este hasta que tenga **36** baldosas.', {
      dib: baldosas, v: { n: 2 }, metas: { n: 6 }, alto: 236,
      manijas: [{ k: 'n', min: 1, max: 10, paso: 1, cara: 'xy', en: v => [CU[0] + v.n * CQ, CU[1] - v.n * CQ], de: (x, y) => ((x - CU[0]) + (CU[1] - y)) / (2 * CQ) }],
      lee: v => `$${v.n} \\cdot ${v.n} = ${v.n * v.n}$` },
    'Lado 6: 6 · 6 = 36 baldosas. Eso es 6², y la raíz de 36 es 6.'), conecta: 'icf-ma-medida-1' },
    '$': { ...xpHaz('dibujo', 'Lo que sigue son las **coordenadas**: la distancia entre dos puntos es una hipotenusa. Lleva el punto a **10** del origen, sin ir por los ejes.', {
      dib: plano, v: { x: 2, y: 2 }, cumple: v => v.x * v.x + v.y * v.y === 100 && v.x > 0 && v.y > 0, sol: { x: 6, y: 8 }, alto: 236,
      manijas: [{ k: ['x', 'y'], min: [0, 0], max: [12, 9], paso: 1, cara: 'xy', en: v => [PO[0] + v.x * PU, PO[1] - v.y * PU], de: (x, y) => [(x - PO[0]) / PU, (PO[1] - y) / PU] }],
      lee: v => `$\\sqrt{${v.x}^2 + ${v.y}^2} \\approx ${N(Math.hypot(v.x, v.y))}$` },
    'Con 6 y 8: √(36 + 64) = √100 = 10. En el plano, Pitágoras mide distancias.'), prepara: 'icf-ma-espacio-3' },
  });

  // ── forma-3 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  // La pared en el plano: cada centímetro son 2 m.
  const MP = [40, 140], MC = 22;
  const pared = (v, K) => {
    let s = '';
    for (let i = 0; i <= 12; i++) s += K.l(MP[0] + i * MC, MP[1] + 14, MP[0] + i * MC, MP[1] + (i % 2 ? 20 : 24), 'lm') + (i % 2 ? '' : K.t(MP[0] + i * MC, MP[1] + 38, i, 's tm'));
    return s + K.l(MP[0], MP[1] + 14, MP[0] + 12 * MC, MP[1] + 14, 'lm') + K.t(MP[0], MP[1] + 58, 'centímetros del plano', 's tm', 'start')
      + grueso(K, MP, [MP[0] + v.L * MC, MP[1]], 'lg', 9) + K.t(170, 44, '1 cm del plano = 2 m de verdad', 'ta');
  };
  // La foto que se amplía por la esquina: el ancho ya es 5.
  const FO = [40, 226], FU = 20;
  const foto = (v, K) => K.r(FO[0], FO[1] - 3 * FU, 2 * FU, 3 * FU, 'fg', 2) + K.t(FO[0] + FU, FO[1] + 16, '2 × 3', 's tg')
    + K.r(FO[0] + 70, FO[1] - v.h * FU, v.w * FU, v.h * FU, 'fa', 2) + K.l(FO[0] + 70, FO[1], FO[0] + 70 + v.w * FU, FO[1] - v.h * FU, 'lm d')
    + K.t(FO[0] + 70 + v.w * FU / 2, FO[1] + 16, `ancho ${v.w}`, 's ta') + K.t(FO[0] + 64, FO[1] - v.h * FU / 2, `alto ${v.h}`, 's ta', 'end');
  // La copia de un triángulo de 5, 7 y 9 (base 9): se estira por su esquina.
  const SU = 6.2, SO = [24, 214], sx = 57 / 18, sh = Math.sqrt(25 - sx * sx);
  const copia = (v, K) => {
    const k = v.k, A = SO, B = [SO[0] + 9 * k * SU, SO[1]], C = [SO[0] + sx * k * SU, SO[1] - sh * k * SU], a0 = [230, 62];
    const pa = [a0, [a0[0] + 9 * SU, a0[1]], [a0[0] + sx * SU, a0[1] - sh * SU]];
    return K.p(pa, 'fg') + K.t(a0[0] + 4.5 * SU, a0[1] + 14, '9', 's tg') + K.t(a0[0] + 4, a0[1] - 14, '5', 's tg', 'end') + K.t(a0[0] + 46, a0[1] - 14, '7', 's tg', 'start')
      + K.p([A, B, C], 'fa') + K.t((A[0] + B[0]) / 2, A[1] + 16, N(9 * k), 's ta') + K.t((A[0] + C[0]) / 2 - 8, (A[1] + C[1]) / 2, N(5 * k), 's ta', 'end')
      + K.t((B[0] + C[0]) / 2 + 8, (B[1] + C[1]) / 2, N(7 * k), 's ta', 'start');
  };
  // Tales: dos rectas desde O; la segunda raya se corre hasta quedar paralela a la primera.
  const TO = [22, 210], d1 = 4, d2 = 38, TU = 9.4;
  const sobre = (d, t) => XPK.at(TO[0], TO[1], t * TU, d);
  const tales = (v, K) => {
    const P1 = sobre(d1, 3), P2 = sobre(d1, 15), Q1 = sobre(d2, 5), Q2 = sobre(d2, v.s);
    const r = (d, t, dx, dy) => { const P = sobre(d, t); return [P[0] + dx, P[1] + dy]; };
    return K.l(TO[0], TO[1], ...sobre(d1, 31), 'la') + K.l(TO[0], TO[1], ...sobre(d2, 30), 'la') + K.l(P1[0], P1[1], Q1[0], Q1[1], 'lg') + K.l(P2[0], P2[1], Q2[0], Q2[1], v.s === 25 ? 'lo' : 'lf')
      + K.t(...r(d1, 1.5, 0, 16), '3', 's tm') + K.t(...r(d1, 9, 0, 16), '12', 's tm') + K.t(...r(d2, 2.5, -10, -6), '5', 's tm', 'end')
      + K.c(P1[0], P1[1], 3, 'fk') + K.c(P2[0], P2[1], 3, 'fk') + K.c(Q1[0], Q1[1], 3, 'fk');
  };
  // La homotecia: desde el centro, la figura se aleja y crece.
  const HO = [36, 196], HF = [[70, 176], [96, 176], [70, 152]];
  const homo = (v, K) => {
    const im = HF.map(([x, y]) => [HO[0] + (x - HO[0]) * v.k, HO[1] + (y - HO[1]) * v.k]);
    return im.map(P => K.l(HO[0], HO[1], P[0], P[1], 'lm d')).join('') + K.p(HF, 'fg') + K.p(im, 'fa') + K.c(HO[0], HO[1], 5, 'fk') + K.t(HO[0], HO[1] + 18, 'centro', 's tm');
  };
  xpCambia('icf-ma-forma-3', {
    '^': { ...xpHaz('dibujo', 'En la lección de **escalas** viste que un plano achica todo por el mismo número. Luna mira un plano: estira la pared hasta que represente **8 m**.', {
      dib: pared, v: { L: 1 }, metas: { L: 4 }, alto: 220,
      manijas: [{ k: 'L', min: 0.5, max: 12, paso: 0.5, cara: 'h', en: v => [MP[0] + v.L * MC, MP[1]], de: x => (x - MP[0]) / MC }],
      lee: v => `$${v.L}$ cm en el plano` },
    'Cada centímetro son 2 m: 8 m caben en 8 ÷ 2 = 4 cm. La escala multiplica todas las medidas por el mismo número.'), conecta: 'icf-ma-proporcion-1' },
    'Amplía la foto de 2 por 3': viejo => ({ ...viejo, dib: foto, alto: 250,
      manijas: [{ k: 'h', min: 1, max: 9, paso: 0.5, cara: 'v', en: v => [FO[0] + 70 + v.w * FU, FO[1] - v.h * FU], de: (x, y) => (FO[1] - y) / FU }] }),
    'Empecemos por la idea: en figuras': viejo => ({ ...viejo, texto: 'Luna, la fotógrafa, recorre la ciudad de las sombras. Empecemos por la idea: en figuras **semejantes** todo crece por el mismo número.' }),
    'Dos triángulos son semejantes: 5, 7 y 9': xpHaz('dibujo', 'Un triángulo mide 5, 7 y 9. Estira su copia hasta que el lado de 5 mida **20** y mira qué les pasa a los otros dos.', {
      dib: copia, v: { k: 1.5 }, metas: { k: 4 }, alto: 232,
      manijas: [{ k: 'k', min: 1, max: 5, paso: 0.5, cara: 'h', en: v => [SO[0] + 9 * v.k * SU, SO[1]], de: x => (x - SO[0]) / (9 * SU) }] },
    'Todo creció por 4: el de 7 mide 28 y el de 9 mide 36.'),
    'Segunda idea: las **paralelas**': viejo => ({ ...viejo, texto: 'Luna estira cuerdas entre repisas paralelas. Segunda idea: las **paralelas** parten dos rectas en la misma razón.' }),
    'Los trozos de una recta miden 3 y 12': xpHaz('dibujo', 'En una recta los trozos miden 3 y 12; en la otra, el primero mide 5. Corre el punto hasta que las dos rayas queden **paralelas**.', {
      dib: tales, v: { s: 12 }, metas: { s: 25 }, alto: 226,
      manijas: [{ k: 's', min: 7, max: 30, paso: 1, cara: 'xy', en: v => sobre(d2, v.s), de: (x, y) => ((x - TO[0]) * Math.cos(R(d2)) + (TO[1] - y) * Math.sin(R(d2))) / TU }],
      lee: v => `segundo trozo: $${v.s - 5}$` },
    'El segundo trozo es 12 ÷ 3 = 4 veces el primero en las dos rectas: 5 · 4 = 20.'),
    '$': { ...xpHaz('dibujo', 'Lo que sigue es la **homotecia**: agrandar una figura desde un punto, como la linterna de Luna. Aleja la figura hasta que quede del **triple**.', {
      dib: homo, v: { k: 1.5 }, metas: { k: 3 }, alto: 216,
      manijas: [{ k: 'k', min: 1, max: 4, paso: 0.5, cara: 'xy', en: v => [HO[0] + (HF[1][0] - HO[0]) * v.k, HO[1] + (HF[1][1] - HO[1]) * v.k], de: x => (x - HO[0]) / (HF[1][0] - HO[0]) }] },
    'Desde el centro, cada punto queda tres veces más lejos: la figura crece sin deformarse. Eso es una homotecia.'), prepara: 'icf-ma-espacio-1' },
  });

  // ── forma-4 ────────────────────────────────────────────────────────────────────────────────────────────────────────────
  const SY = 206, SX = 52, SUu = 14;
  const poste = (v, K) => {
    const top = [SX, SY - v.h * SUu], fin = SX + 1.5 * v.h * SUu;
    return K.c(312, 30, 11, 'fG') + K.l(14, SY, 326, SY, 'la gr') + grueso(K, [SX, SY], [fin, SY], 'lm', 7)
      + K.l(top[0], top[1], fin, SY, 'lg d') + grueso(K, [SX, SY], top, 'la', 5) + K.t(170, 30, 'sombra ÷ altura = 1.5', 'ta');
  };
  const RO = [30, 208], RU = 12;
  const rampas = (v, K) => {
    const T1 = [RO[0] + 12 * RU, RO[1] - 3 * RU], T2 = [RO[0] + 20 * RU, RO[1] - v.s * RU];
    return K.l(14, RO[1], 326, RO[1], 'lm') + K.p([RO, [T2[0], RO[1]], T2], 'fa') + K.p([RO, [T1[0], RO[1]], T1], 'fg') + K.l(T2[0], T2[1], T2[0], RO[1], 'lm d')
      + K.t(T1[0], RO[1] + 16, '12', 's tg') + K.t(T1[0] + 6, T1[1] + 14, '3', 's tg', 'start') + K.t(T2[0], RO[1] + 16, '20', 's ta') + K.l(RO[0], RO[1], T2[0], T2[1], 'la');
  };
  const TGo = [60, 220], TGu = 7;
  const tangente = (v, K) => {
    const B = [TGo[0] + 20 * TGu, TGo[1]], T = [B[0], TGo[1] - v.o * TGu];
    return K.p([TGo, B, T], 'fa') + K.r(B[0] - 9, B[1] - 9, 9, 9, 'fn', 0) + K.ang(TGo, B, T, 26, 'θ', 'fg', 's') + K.t((TGo[0] + B[0]) / 2, TGo[1] + 16, '20', 's tm')
      + K.t(B[0] + 8, (T[1] + B[1]) / 2, v.o, 's ta', 'start') + K.t((TGo[0] + T[0]) / 2 - 10, (TGo[1] + T[1]) / 2 - 8, N(Math.hypot(20, v.o)), 's tg', 'end');
  };
  const IO = [60, 200], IL = 12 * 14;
  const inclina = (v, K) => {
    const T = K.at(IO[0], IO[1], IL, v.g), sube = 12 * Math.sin(R(v.g)), m = K.at(IO[0], IO[1], IL / 2, v.g);
    return K.l(14, IO[1], 326, IO[1], 'lm') + K.p([IO, [T[0], IO[1]], T], 'fa') + K.l(T[0], T[1], T[0], IO[1], 'lm d') + K.ang(IO, [IO[0] + 40, IO[1]], T, 28, `${v.g}°`, 'fg', 's tg')
      + K.t(m[0] - 8, m[1] - 10, '12 m', 's ta', 'end') + K.t(T[0] + 8, (T[1] + IO[1]) / 2, `sube ${N(sube)}`, 's tm', 'start');
  };
  const RC = [110, 120], RR = 70;
  const rueda = (v, K) => {
    const P = K.at(RC[0], RC[1], RR, v.a), h = RR * Math.sin(R(v.a));
    return `<circle class="xl la" cx="${RC[0]}" cy="${RC[1]}" r="${RR}"/>` + K.l(RC[0] - RR - 14, RC[1], 316, RC[1], 'lm d') + K.l(RC[0], RC[1], P[0], P[1], 'la')
      + K.l(P[0], P[1], P[0], RC[1], 'lg') + K.sec(RC[0], RC[1], 20, 0, v.a, 'fg') + K.c(RC[0], RC[1], 4, 'fk') + K.c(P[0], P[1], 6, 'fA')
      + grueso(K, [250, RC[1]], [250, RC[1] - h], 'lg', 8) + K.t(262, RC[1] - h / 2 + 4, `${N(h / RR)} del radio`, 's tg', 'start');
  };
  xpCambia('icf-ma-forma-4', {
    '^': { ...xpHaz('dibujo', 'En **semejanza** viste que, a la misma hora, sombra ÷ altura no cambia. El farero estira su poste: llévalo hasta que la sombra mida **12 m**.', {
      dib: poste, v: { h: 2 }, metas: { h: 8 }, alto: 226,
      manijas: [{ k: 'h', min: 1, max: 10, paso: 0.5, cara: 'v', en: v => [SX, SY - v.h * SUu], de: (x, y) => (SY - y) / SUu }],
      lee: v => `poste de $${v.h}$ m` },
    'La sombra es 1.5 veces la altura: 12 ÷ 1.5 = 8 m. Esa razón fija es la idea de toda la trigonometría.'), conecta: 'icf-ma-forma-3' },
    'Una rampa sube 3 m mientras avanza 12 m': xpHaz('dibujo', 'Una rampa sube 3 m mientras avanza 12 m. Otra, igual de inclinada, avanza 20 m: sube su punta hasta la misma inclinación.', {
      dib: rampas, v: { s: 1 }, metas: { s: 5 }, alto: 226,
      manijas: [{ k: 's', min: 1, max: 12, paso: 0.5, cara: 'v', en: v => [RO[0] + 20 * RU, RO[1] - v.s * RU], de: (x, y) => (RO[1] - y) / RU }],
      lee: v => `$${v.s} \\div 20 = ${Math.round(v.s / 20 * 1000) / 1000}$` },
    '$3 \\div 12 = 0.25$ y $20 \\cdot 0.25 = 5$: igual de inclinada quiere decir la misma división.'),
    'Empecemos por la idea: los lados se nombran': viejo => ({ ...viejo, texto: 'El farero de la isla mide sin subir a ningún lado. Empecemos por la idea: los lados se nombran **desde θ**.' }),
    'La tangente de un ángulo es 3/4': xpHaz('dibujo', 'La tangente de un ángulo es 3/4 y su adyacente mide 20. Sube el opuesto hasta esa tangente y lee la hipotenusa.', {
      dib: tangente, v: { o: 6 }, metas: { o: 15 }, alto: 236,
      manijas: [{ k: 'o', min: 4, max: 26, paso: 1, cara: 'v', en: v => [TGo[0] + 20 * TGu, TGo[1] - v.o * TGu], de: (x, y) => (TGo[1] - y) / TGu }],
      lee: v => `$\\tan\\theta = \\tfrac{${v.o}}{20}$` },
    'Todo creció por 5 desde 3, 4 y 5: opuesto 15, adyacente 20 e hipotenusa 25.'),
    'Una rampa de 12 m forma 30°': xpHaz('dibujo', 'Una rampa de 12 m se puede inclinar. Llévala a **30°** (seno 0.5) y mira cuánto sube.', {
      dib: inclina, v: { g: 10 }, metas: { g: 30 }, alto: 226,
      manijas: [{ k: 'g', min: 5, max: 80, paso: 5, cara: 'xy', en: v => XPK.at(IO[0], IO[1], IL, v.g), de: (x, y) => giro(IO, x, y) }] },
    '$12 \\cdot 0.5 = 6$: a 30° la rampa sube la mitad de su largo.'),
    '$': { ...xpHaz('dibujo', 'Lo que sigue son las funciones **periódicas**: la altura de un punto que gira es radio por seno. Gíralo hasta **medio radio** sobre el eje, del lado derecho.', {
      dib: rueda, v: { a: 0 }, metas: { a: 30 }, alto: 226,
      manijas: [{ k: 'a', min: 0, max: 345, paso: 15, cara: 'xy', en: v => XPK.at(RC[0], RC[1], RR, v.a), de: (x, y) => g360(RC, x, y) }] },
    'sen 30° = 1/2: a 30° el punto está a medio radio. Si sigue girando, su altura se repite en cada vuelta.'), prepara: 'icf-ma-curvas-3' },
  });
})();
;
//#archivo js/explora-ma-espacio.js
// Preicfes · Matemáticas · mundo icf-ma-espacio: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
//   Lección 1, el estudio de espejos: viene de Tales (la foto que se amplía) y lleva a las parábolas que se trasladan.
//   Lección 2, el taller de cajas: viene de contar cubos por capas y lleva a las coordenadas en 3D.
//   Lección 3, la sala de radar: viene del plano cartesiano y lleva a las funciones que dan vueltas (seno y coseno).
(() => {
  const S = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const X = x => String(Math.round(x * 100) / 100);
  // Plano pequeño: x de x0 a x1, y de y0 a y1, con su cuadrícula y los ejes.
  const plano = (x0, x1, y0, y1, u, ox, oy) => {
    const G = { u, X: x => ox + x * u, Y: y => oy - y * u };
    G.gx = sx => (sx - ox) / u; G.gy = sy => (oy - sy) / u;
    G.red = K => {
      let s = '';
      for (let i = x0; i <= x1; i++) s += K.l(G.X(i), G.Y(y0), G.X(i), G.Y(y1), i === 0 ? 'lm' : 'lr');
      for (let j = y0; j <= y1; j++) s += K.l(G.X(x0), G.Y(j), G.X(x1), G.Y(j), j === 0 ? 'lm' : 'lr');
      return s;
    };
    return G;
  };
  const punto = (K, x, y, et, cls = 'fa', tcls = 'b') => K.c(x, y, 5, cls) + (et ? K.t(x + 9, y - 8, et, tcls, 'start') : '');
  const ang = (x, y, cx, cy) => { const g = (Math.atan2(cy - y, x - cx) * 180 / Math.PI + 360) % 360; return g > 352.5 ? 0 : g; };

  // ─────────────── Lección 1 · el estudio de espejos ───────────────
  const P1 = plano(-5, 5, -4, 4, 22, 170, 104);
  const fotoK = (v, K) => {
    const O = [60, 186], u = 22, w = 3 * u, h = 2 * u;
    let s = K.l(O[0], O[1], O[0] + w * 3.4, O[1] - h * 3.4, 'lm d');
    s += K.r(O[0], O[1] - h * v.k, w * v.k, h * v.k, 'fa', 0) + K.r(O[0], O[1] - h, w, h, 'fg', 0);
    s += K.t(O[0] + w / 2, O[1] + 16, '3', 's tm') + K.t(O[0] - 8, O[1] - h / 2 + 4, '2', 's tm', 'end');
    s += K.t(O[0] + w * v.k / 2, O[1] - h * v.k - 8, S(3 * v.k), 's ta') + K.t(O[0] + w * v.k + 8, O[1] - h * v.k / 2, S(2 * v.k), 's ta', 'start');
    return s + K.c(O[0], O[1], 4, 'fk') + K.t(O[0] - 4, O[1] + 16, 'centro', 's tm', 'end');
  };
  const conecta1 = { ...xpHaz('dibujo', 'En **Tales y semejanza** ampliaste fotos sin deformarlas. En este estudio la copia sale de un punto: arrastra su esquina hasta que los lados midan el **doble**.',
    { dib: fotoK, v: { k: 1.5 }, metas: { k: 2 }, alto: 206,
      manijas: [{ k: 'k', min: 1, max: 3, paso: 0.25, cara: 'xy', en: v => [60 + 66 * v.k, 186 - 44 * v.k], de: (x, y) => ((x - 60) * 66 + (186 - y) * 44) / (66 * 66 + 44 * 44) }],
      lee: v => `3 \\times ${X(v.k)} = ${X(3 * v.k)},\\quad 2 \\times ${X(v.k)} = ${X(2 * v.k)}`,
      dice: v => (v.k === 2 ? 'Los dos lados se duplicaron: misma forma, el doble de grande.' : 'Los dos lados crecen por el mismo número: la forma no cambia.') },
    'Ampliar desde un punto multiplica todos los lados por el mismo factor: eso será la homotecia.'), conecta: 'icf-ma-forma-3' };

  const espejoX = (v, K) => {
    let s = P1.red(K) + `<line class="xl la gr" x1="${P1.X(-5)}" y1="${P1.Y(0)}" x2="${P1.X(5)}" y2="${P1.Y(0)}"/>` + K.t(P1.X(5), P1.Y(0) - 6, 'espejo', 's ta', 'end');
    const A = [P1.X(2), P1.Y(-1)], B = [P1.X(v.x), P1.Y(v.y)];
    s += K.l(A[0], A[1], A[0], P1.Y(0), 'lg d') + K.l(B[0], B[1], B[0], P1.Y(0), 'lm d');
    return s + punto(K, A[0], A[1], 'A(2, −1)', 'fg', 'b tg') + punto(K, B[0], B[1], '', 'fA');
  };
  const refl1 = xpHaz('dibujo', 'Refleja **A(2, −1)** en el espejo del eje x: arrastra el punto hasta su imagen, igual de lejos del espejo pero al otro lado.',
    { dib: espejoX, v: { x: -2, y: 3 }, metas: { x: 2, y: 1 }, alto: 206,
      manijas: [{ k: ['x', 'y'], min: [-5, -4], max: [5, 4], paso: 1, cara: 'xy', en: v => [P1.X(v.x), P1.Y(v.y)], de: (x, y) => [P1.gx(x), P1.gy(y)] }],
      lee: v => `(${X(v.x)}, ${X(v.y)})`,
      dice: v => (v.x !== 2 ? 'La imagen queda en la misma vertical que A: el espejo no la corre de lado.' : v.y === 1 ? 'A está 1 debajo del espejo y la imagen 1 encima: solo cambió el signo de y.' : `Está a ${S(Math.abs(v.y))} del espejo y A está a 1.`) },
    'Al reflejar en el eje x la imagen queda en la misma vertical, a la misma distancia: solo cambia el signo de y.');

  const giro1 = xpHaz('dibujo', 'Gira el punto **(0, 5)** alrededor del origen, **90° contra el reloj**: arrástralo por el círculo hasta su imagen.',
    { dib: (v, K) => {
        const G = plano(-6, 6, -6, 6, 15, 170, 108), O = [G.X(0), G.Y(0)], P = XPK.at(O[0], O[1], 75, v.a);
        let s = G.red(K) + K.arc(O[0], O[1], 75, 0, 359.95, 'lg d') + K.c(O[0], O[1], 4, 'fk');
        s += K.l(O[0], O[1], O[0], O[1] - 75, 'lm') + K.l(O[0], O[1], P[0], P[1], 'la') + (v.a !== 90 ? K.arc(O[0], O[1], 22, 90, v.a, 'la') : '');
        return s + punto(K, O[0], O[1] - 75, '(0, 5)', 'fg', 'b tg') + K.t(326, 26, `giro ${S(v.a - 90)}°`, 's ta', 'end');
      }, v: { a: 120 }, metas: { a: 180 }, alto: 216,
      manijas: [{ k: 'a', min: 90, max: 270, paso: 15, cara: 'xy', en: v => XPK.at(170, 108, 75, v.a), de: (x, y) => { const g = ang(x, y, 170, 108); return g < 45 ? 360 : g; } }],
      lee: v => `${X(v.a - 90)}^\\circ`,
      dice: v => (v.a === 180 ? 'Un cuarto de vuelta: de arriba pasó a la izquierda, y sigue a 5 del centro.' : 'Por el círculo, el punto nunca cambia su distancia al centro.') },
    'Al rotar, cada punto se mueve por un círculo: cambia de lugar pero no de distancia al centro.');

  const homo1 = xpHaz('dibujo', 'Amplía el cuadrado de lado **3** con factor **2** desde su esquina: arrastra la esquina de la copia y mira cuántos cuadrados como el original caben.',
    { dib: (v, K) => {
        const O = [70, 196], u = 13, L = 3 * u * v.k;
        let s = K.l(O[0], O[1], O[0] + 3 * u * 3.2, O[1] - 3 * u * 3.2, 'lm d') + K.r(O[0], O[1] - L, L, L, 'fa', 0);
        for (let i = 1; i < v.k - 1e-9; i++) s += K.l(O[0] + i * 3 * u, O[1], O[0] + i * 3 * u, O[1] - L, 'lr') + K.l(O[0], O[1] - i * 3 * u, O[0] + L, O[1] - i * 3 * u, 'lr');
        s += K.r(O[0], O[1] - 3 * u, 3 * u, 3 * u, 'fg', 0) + K.c(O[0], O[1], 4, 'fk');
        return s + K.t(O[0] + L + 10, O[1] - L / 2, `lado ${S(3 * v.k)}`, 's ta', 'start') + K.t(326, 26, `área ${S(9 * v.k * v.k)}`, 's ta', 'end');
      }, v: { k: 1.5 }, metas: { k: 2 }, alto: 210,
      manijas: [{ k: 'k', min: 1, max: 3, paso: 0.5, cara: 'xy', en: v => [70 + 39 * v.k, 196 - 39 * v.k], de: (x, y) => ((x - 70) + (196 - y)) / 78 }],
      lee: v => `\\text{lado } 3 \\cdot ${X(v.k)} = ${X(3 * v.k)},\\ \\text{área } 9 \\cdot ${X(v.k * v.k)} = ${X(9 * v.k * v.k)}`,
      dice: v => (v.k === 2 ? 'El lado se duplicó y el área se multiplicó por 4: caben cuatro cuadrados.' : 'El lado crece por el factor; el área, por el factor dos veces.') },
    'En una homotecia de factor k los lados se multiplican por k y el área por k al cuadrado.');

  const parab = (v, K) => {
    const G = plano(-5, 5, -2, 6, 22, 170, 170);
    let s = G.red(K);
    const f = x => (x - v.h) * (x - v.h) + v.k, pts = [], base = [];
    for (let x = -5; x <= 5.001; x += 0.1) { const y = f(x); if (y <= 6.3) pts.push([G.X(x), G.Y(y)]); }
    for (let x = -2.5; x <= 2.501; x += 0.1) base.push([G.X(x), G.Y(x * x)]);
    s += K.pl(base, 'lm d') + K.pl(pts, 'la gr') + K.c(G.X(v.h), G.Y(v.k), 5, 'fA');
    if (Math.abs(v.h) + Math.abs(v.k) > 0.05) s += K.ar(G.X(0), G.Y(0), G.X(v.h), G.Y(v.k), 'lg');
    return s;
  };
  const prepara1 = { ...xpMira('dibujo', 'Lo que sigue: en **Cuadráticas** la parábola se traslada como estas figuras. Correr su vértice mueve toda la curva lo mismo, punto por punto.',
    { dib: parab, v: { h: 0, k: 0 }, alto: 212 },
    [['La parábola de siempre tiene su vértice en el origen.', { h: 0, k: 0 }],
     ['Se corre 2 a la derecha: cada punto de la curva avanza 2.', { h: 2, k: 0 }],
     ['Ahora sube 3: toda la curva sube lo mismo, sin deformarse.', { h: 2, k: 3 }],
     ['Es una traslación: misma forma, otro lugar. Así se leerán las gráficas que siguen.', { h: -1, k: 2 }]],
    'Trasladar una gráfica es correr todos sus puntos lo mismo, igual que una figura.'), prepara: 'icf-ma-curvas-1' };

  // La muestra vieja «Desde cero» (explora-icf-ma-11-pasos.js): su primer momento repite la conexión que ya hace el paso
  // `conecta`, y el encuadre del boceto la recortaba casi cuadrada (a 375 px la escena pasaba de 370 px y la idea no cabía).
  // Una franja invisible y ancha a la altura de la figura ensancha el marco: la figura se ve igual, la escena queda más baja.
  const ancha = (cx, cy) => viejo => {
    const franja = `<rect data-liso x="${cx - 125}" y="${cy}" width="250" height="1" fill="none" stroke="none"/>`;
    const envuelve = f => (typeof f === 'function' ? (v, K, ...r) => f(v, K, ...r) + franja : f);
    const q = { ...viejo, momentos: viejo.momentos.slice(1) };
    if (q.en) q.en = { ...q.en, dib: envuelve(q.en.dib) };
    if (q.dib) q.dib = envuelve(q.dib);
    return q;
  };

  xpCambia('icf-ma-espacio-1', {
    'Para mover figuras hay que saber': ancha(170, 110),
    '^': conecta1,
    'Pon la imagen de (2, −1)': refl1,
    'Pon la imagen de (0, 5)': giro1,
    'Un cuadrado de lado 3 se amplía': homo1,
    '$': prepara1,
  });

  // ─────────────── Lección 2 · el taller de cajas ───────────────
  const cubos = (K, o, u, h) => {   // plano de alturas h[fila][col], fila 0 = atrás
    let s = '';
    const lista = [];
    h.forEach((f, r) => f.forEach((n, c) => { for (let z = 0; z < Math.floor(n + 1e-9); z++) lista.push([c, h.length - 1 - r, z]); }));
    lista.sort((a, b) => (b[0] + b[1]) - (a[0] + a[1]) || a[2] - b[2]).forEach(([x, y, z]) => { s += K.caja(K.iso(o, u, x, y, z), u, 1, 1, 1, 'cu', false); });
    return s;
  };
  const conecta2 = { ...xpHaz('dibujo', 'En **Volumen y capacidad** contaste cubos por capas. En el taller hay una pila de cuatro torres: sube la de atrás hasta que la pila tenga **9 cubos**.',
    { dib: (v, K) => cubos(K, [150, 176], 20, [[v.h, 3], [2, 1]]) + K.t(326, 26, `${S(2 + 3 + 1 + v.h)} cubos`, 's ta', 'end'), v: { h: 0 }, metas: { h: 3 }, alto: 206,
      manijas: [{ k: 'h', min: 0, max: 5, paso: 1, cara: 'v', en: v => { const q = XPK.iso([150, 176], 20, 0.5, 1.5, v.h); return [q[0] - 34, q[1]]; }, de: (x, y) => (XPK.iso([150, 176], 20, 0.5, 1.5, 0)[1] - y) / 20 }],
      lee: v => `${X(v.h)} + 3 + 2 + 1 = ${X(v.h + 6)}`,
      dice: v => (v.h === 3 ? 'Nueve cubos: también cuentan los que quedan tapados.' : 'La altura de cada torre ya cuenta los cubos de abajo, aunque no se vean.') },
    'El total de una pila es la suma de las alturas de sus torres, también de las que no se ven.'), conecta: 'icf-ma-medida-3' };

  const CRUZ = [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]];
  const pliega = (v, K) => {
    if (typeof MAESP === 'undefined') return K.t(170, 100, 'molde', 's tm');
    const { MOLDE, V3 } = MAESP, th = v.a * Math.PI / 180, C = { yaw: 0.35 * v.a / 90, pitch: 0.95, s: 34, cx: 170, cy: 100 };
    const caras = MOLDE.pliega(CRUZ, 2, th).map((P, i) => ({ p: P.map(q => [q[0] - 1.5, q[1] + 1.5, q[2]]), cls: i === 2 ? 'fg' : 'fa' }));
    return V3.pinta(K, C, caras) + K.t(326, 26, v.a === 90 ? '6 caras · 12 aristas' : `doblez ${S(v.a)}°`, 's ta', 'end');
  };
  const caja2 = xpHaz('dibujo', 'Este molde es la caja de zapatos. Arrastra el doblez hasta **cerrarla** y cuenta sus caras y sus aristas.',
    { dib: pliega, v: { a: 0 }, metas: { a: 90 }, alto: 214,
      manijas: [{ k: 'a', min: 0, max: 90, paso: 15, cara: 'h', en: v => [60 + v.a * 2.4, 196], de: x => (x - 60) / 2.4 }],
      lee: v => (v.a === 90 ? '6 \\text{ caras},\\ 12 \\text{ aristas}' : `${X(v.a)}^\\circ`),
      dice: v => (v.a === 90 ? 'Cerrada: 6 caras de 4 bordes, compartidos de a dos: 12 aristas.' : 'Cada cara gira sobre la arista que la une con su vecina.') },
    'Al doblar el molde, cada arista junta dos caras: por eso 6 caras de 4 lados dan 12 aristas.');

  const ojo2 = (v, K) => {
    const O = [100, 116], H = [4, 2, 1], a = v.a * Math.PI / 180;
    let s = K.c(O[0], O[1], 64, 'fc') + K.t(O[0], O[1] - 74, 'desde arriba', 's tm');
    H.forEach((n, i) => { const y = O[1] - 30 + i * 30; s += K.r(O[0] - 12, y - 12, 24, 24, 'cu', 3) + K.t(O[0], y + 5, n, 'b'); });
    const E = [O[0] + 64 * Math.cos(a), O[1] + 64 * Math.sin(a)];
    s += K.l(E[0], E[1], O[0], O[1], 'lm d') + K.c(E[0], E[1], 8, 'fc') + K.c(E[0], E[1], 3.5, 'fk');
    // Lo que ve el ojo: cada torre corrida según cómo la mira; la de adelante tapa a las de atrás.
    const base = 196, cx = 262;
    s += K.t(cx, 40, 'lo que ve el ojo', 's tm') + K.l(cx - 64, base, cx + 64, base, 'lm');
    H.map((n, i) => ({ n, d: (i - 1) * Math.sin(a), x: (i - 1) * Math.cos(a) })).sort((p, q) => p.d - q.d)
      .forEach(o => { s += K.r(cx + o.x * 30 - 13, base - o.n * 30, 26, o.n * 30, 'fa', 0); });
    return s;
  };
  const vista2 = xpHaz('dibujo', 'Tres torres de **4**, **2** y **1** están en fila, una detrás de otra. Mueve el ojo hasta mirarlas **de frente**, a lo largo de la fila.',
    { dib: ojo2, v: { a: 0 }, metas: { a: 90 }, alto: 206,
      manijas: [{ k: 'a', min: 0, max: 180, paso: 15, cara: 'xy', en: v => [100 + 64 * Math.cos(v.a * Math.PI / 180), 116 + 64 * Math.sin(v.a * Math.PI / 180)], de: (x, y) => { const g = (Math.atan2(y - 116, x - 100) * 180 / Math.PI + 360) % 360; return g > 270 ? 0 : g > 180 ? 180 : g; } }],
      lee: v => (v.a === 90 ? '\\text{se ve una sola torre de } 4' : `${X(v.a)}^\\circ`),
      dice: v => (v.a === 90 ? 'De frente la torre de 4 tapa a las otras: se ve un solo rectángulo de 4.' : 'De lado se ven las tres; al girar, las más bajas se esconden tras la alta.') },
    'De frente se ve solo la torre más alta de cada fila: las bajas quedan tapadas, pero siguen ahí.');

  const hexa2 = (v, K) => {
    const C = [62, 56], R = 26;
    const hex = dy => Array.from({ length: 6 }, (_, i) => [C[0] + R * Math.cos(i * Math.PI / 3), C[1] + dy + R * Math.sin(i * Math.PI / 3)]);
    let s = K.p(hex(0), 'fg') + K.p(hex(104), 'fg');
    for (let i = 0; i < 6; i++) if (i < v.n) s += K.r(100 + i * 34, 72, 32, 76, 'fa', 0) + K.t(116 + i * 34, 115, i + 1, 's tc');
    return s + K.t(326, 26, `${S(v.n)} rectángulos y 2 hexágonos`, 's ta', 'end');
  };
  const prisma2 = xpHaz('dibujo', 'Desenrolla el costado de un prisma de base **hexagonal**: arrastra la tira hasta abrirlo todo y cuenta cuántos rectángulos salen.',
    { dib: hexa2, v: { n: 1 }, metas: { n: 6 }, alto: 196,
      manijas: [{ k: 'n', min: 1, max: 6, paso: 1, cara: 'h', en: v => [100 + v.n * 34, 172], de: x => (x - 100) / 34 }],
      lee: v => `${X(v.n)} \\text{ rectángulos} + 2 \\text{ hexágonos}`,
      dice: v => (v.n === 6 ? 'Un rectángulo por cada lado del hexágono: 6, más las 2 tapas.' : 'Cada lado de la base pone una cara rectangular en el costado.') },
    'El molde de un prisma lleva sus dos bases y un rectángulo por cada lado de la base.');

  const prepara2 = { ...xpMira('dibujo', 'Lo que sigue: en **Coordenadas en 3D** cada cubo de estas torres tendrá su dirección: cuánto a lo ancho, cuánto al fondo y a qué altura.',
    { dib: (v, K) => {
        const q = XPK.iso([150, 180], 22, v.x + 0.5, v.y + 0.5, v.z + 1);
        return cubos(K, [150, 180], 22, [[1, 3], [2, 1]]) + K.c(q[0], q[1], 6, 'fA') + K.t(326, 26, `(${S(v.x)}, ${S(v.y)}, ${S(v.z)})`, 's ta', 'end');
      }, v: { x: 0, y: 0, z: 0 }, alto: 206 },
    [['Esta pila del taller se puede leer con tres números por cubo.', { x: 0, y: 0, z: 0 }],
     ['Uno a lo ancho: el cubo de la derecha tiene 1 en x.', { x: 1, y: 0, z: 0 }],
     ['Otro al fondo: la fila de atrás tiene 1 en y.', { x: 1, y: 1, z: 0 }],
     ['Y la altura: el cubo de arriba de la torre alta tiene 2 en z.', { x: 1, y: 1, z: 2 }]],
    'Ancho, fondo y altura: tres números ubican cualquier cubo, y eso son las coordenadas en 3D.'), prepara: 'icf-ma-espacio-3' };

  xpCambia('icf-ma-espacio-2', {
    'Un cuerpo sólido tiene **caras**': ancha(153, 122),
    '^': conecta2,
    'Una caja de zapatos es un prisma rectangular': caja2,
    'Una columna tiene torres de 4, 2 y 1': vista2,
    'Prisma de base hexagonal': prisma2,
    '$': prepara2,
  });

  // ─────────────── Lección 3 · la sala de radar ───────────────
  const P3 = plano(-5, 5, -3, 4, 22, 170, 112);
  const conecta3 = { ...xpHaz('dibujo', 'En **El plano cartesiano** ubicaste puntos con dos números. En la sala de radar hay tres boyas: lleva la cuarta adonde cierre un **rectángulo**.',
    { dib: (v, K) => {
        const Q = [[-3, -1], [4, -1], [4, 2], [v.x, v.y]].map(([x, y]) => [P3.X(x), P3.Y(y)]);
        return P3.red(K) + K.pl([...Q, Q[0]], 'lg d') + Q.slice(0, 3).map((q, i) => punto(K, q[0], q[1], ['(−3, −1)', '(4, −1)', '(4, 2)'][i], 'fg', 's tg')).join('');
      }, v: { x: 1, y: 3 }, metas: { x: -3, y: 2 }, alto: 200,
      manijas: [{ k: ['x', 'y'], min: [-5, -3], max: [5, 4], paso: 1, cara: 'xy', en: v => [P3.X(v.x), P3.Y(v.y)], de: (x, y) => [P3.gx(x), P3.gy(y)] }],
      lee: v => `(${X(v.x)}, ${X(v.y)})`,
      dice: v => (v.x === -3 && v.y === 2 ? 'Toma la x de una boya y la y de otra: cierra el rectángulo.' : 'La boya que falta está en la misma vertical que una y en la misma horizontal que otra.') },
    'Cada punto del plano son dos números: cuánto de lado y cuánto de alto.'), conecta: 'icf-ma-potencias-3' };

  const G3 = plano(0, 7, 0, 15, 11, 90, 186);
  const escalon = xpHaz('dibujo', 'Camina de **(1, 2)** a **(6, 14)** en escalera: arrastra la esquina hasta que el camino vaya primero de lado y después solo hacia arriba.',
    { dib: (v, K) => {
        const A = [G3.X(1), G3.Y(2)], B = [G3.X(6), G3.Y(14)], E = [G3.X(v.x), G3.Y(v.y)];
        let s = G3.red(K) + K.l(A[0], A[1], B[0], B[1], 'lm d') + K.pl([A, E, B], 'la gr');
        if (v.x === 6 && v.y === 2) s += K.t(E[0] + 10, (E[1] + B[1]) / 2, '12', 'b ta', 'start') + K.t((A[0] + E[0]) / 2, A[1] + 16, '5', 'b ta') + K.t((A[0] + B[0]) / 2 - 10, (A[1] + B[1]) / 2, '13', 'b tg', 'end');
        return s + punto(K, A[0], A[1], '', 'fg') + punto(K, B[0], B[1], '', 'fg') + K.c(E[0], E[1], 4, 'fA');
      }, v: { x: 3, y: 8 }, metas: { x: 6, y: 2 }, alto: 206,
      manijas: [{ k: ['x', 'y'], min: [0, 0], max: [7, 15], paso: 1, cara: 'xy', en: v => [G3.X(v.x), G3.Y(v.y)], de: (x, y) => [G3.gx(x), G3.gy(y)] }],
      lee: v => (v.x === 6 && v.y === 2 ? '\\sqrt{5^2 + 12^2} = \\sqrt{169} = 13' : `(${X(v.x)}, ${X(v.y)})`),
      dice: v => (v.x === 6 && v.y === 2 ? '5 de lado y 12 hacia arriba: la recta es la hipotenusa, 13.' : 'Los escalones salen de restar: cuánto cambia la x y cuánto cambia la y.') },
    'La distancia entre dos puntos es la hipotenusa de la escalera: los catetos salen de restar coordenadas.');

  const G4 = plano(0, 6, 0, 6, 26, 90, 180);
  const medio3 = xpHaz('dibujo', 'Arrastra el punto al **medio** entre **(2, 1)** y **(5, 5)**: debe quedar sobre el segmento y a la misma distancia de los dos.',
    { dib: (v, K) => {
        const A = [G4.X(2), G4.Y(1)], B = [G4.X(5), G4.Y(5)], M = [G4.X(v.x), G4.Y(v.y)], dA = Math.hypot(v.x - 2, v.y - 1), dB = Math.hypot(v.x - 5, v.y - 5);
        let s = G4.red(K) + K.l(A[0], A[1], B[0], B[1], 'la');
        s += K.l(M[0], M[1], A[0], A[1], 'lg d') + K.l(M[0], M[1], B[0], B[1], 'lm d');
        return s + punto(K, A[0], A[1], '', 'fg') + punto(K, B[0], B[1], '', 'fg') + K.c(M[0], M[1], 5, 'fA') + K.t(326, 26, `${S(dA)} y ${S(dB)}`, 's ta', 'end');
      }, v: { x: 2, y: 4 }, metas: { x: 3.5, y: 3 }, alto: 200,
      manijas: [{ k: ['x', 'y'], min: [0, 0], max: [6, 6], paso: 0.5, cara: 'xy', en: v => [G4.X(v.x), G4.Y(v.y)], de: (x, y) => [G4.gx(x), G4.gy(y)] }],
      lee: v => `\\left(\\tfrac{2 + 5}{2}, \\tfrac{1 + 5}{2}\\right) \\to (${X(v.x)}, ${X(v.y)})`,
      dice: v => (v.x === 3.5 && v.y === 3 ? 'Justo en el medio: a 2.5 de cada extremo. Es el promedio de las x y de las y.' : 'El medio queda a mitad de camino en x y a mitad de camino en y.') },
    'El punto medio promedia las x y promedia las y de los extremos.');

  const D3 = { o: [150, 176], u: 13 };
  const dron = (v, K) => {
    const P = (x, y, z) => XPK.iso(D3.o, D3.u, x, y, z), L = 7, Hh = 10;
    let s = K.p([P(0, 0, 0), P(L, 0, 0), P(L, L, 0), P(0, L, 0)], 'fc');
    for (let i = 1; i < L; i++) s += K.l(...P(i, 0, 0), ...P(i, L, 0), 'lr') + K.l(...P(0, i, 0), ...P(L, i, 0), 'lr');
    const Z = P(0, 0, Hh);
    s += K.l(...P(0, 0, 0), ...Z, 'lm') + K.t(Z[0] - 8, Z[1] + 4, 'z', 's tm', 'end');
    const S0 = P(v.x, v.y, 0), D = P(v.x, v.y, v.z), O = P(0, 0, 0);
    s += K.l(S0[0], S0[1], D[0], D[1], 'lm d') + `<ellipse class="xf fM" cx="${XPK.n(S0[0])}" cy="${XPK.n(S0[1])}" rx="8" ry="3.5"/>` + K.l(O[0], O[1], D[0], D[1], 'la');
    s += K.r(D[0] - 11, D[1] - 4, 22, 8, 'fA', 4) + K.c(O[0], O[1], 4, 'fk');
    return s + K.t(326, 26, `(${S(v.x)}, ${S(v.y)}, ${S(v.z)})`, 's ta', 'end');
  };
  const dron3 = xpHaz('dibujo', 'Lleva el dron desde la esquina hasta **(2, 6, 9)**: mueve su sombra por el piso y súbelo con la otra asa.',
    { dib: dron, v: { x: 4, y: 1, z: 3 }, metas: { x: 2, y: 6, z: 9 }, alto: 214,
      manijas: [
        { k: ['x', 'y'], min: [0, 0], max: [7, 7], paso: 1, cara: 'xy', en: v => XPK.iso(D3.o, D3.u, v.x, v.y, 0), de: (sx, sy) => { const a = (sx - D3.o[0]) / (D3.u * 0.866), b = (D3.o[1] - sy) / (D3.u * 0.4); return [(a + b) / 2, (b - a) / 2]; } },
        { k: 'z', min: 1, max: 10, paso: 1, cara: 'v', en: v => XPK.iso(D3.o, D3.u, v.x, v.y, v.z), de: (sx, sy, v) => (XPK.iso(D3.o, D3.u, v.x, v.y, 0)[1] - sy) / D3.u },
      ],
      lee: v => `\\sqrt{${X(v.x * v.x)} + ${X(v.y * v.y)} + ${X(v.z * v.z)}} = \\sqrt{${X(v.x * v.x + v.y * v.y + v.z * v.z)}}`,
      dice: v => (v.x === 2 && v.y === 6 && v.z === 9 ? 'El cable mide √121 = 11: Pitágoras con tres avances.' : 'Primero la sombra en el piso, con x y y; después la altura, z.') },
    'En el espacio cada punto lleva tres números, y la distancia suma los cuadrados de los tres avances.');

  const RD = { x: 150, y: 116, u: 14 };
  const polar3 = xpHaz('dibujo', 'Gira el rayo hasta **150°** y camina **6 pasos**: mira cuánto quedó de alto y hacia qué lado.',
    { dib: (v, K) => {
        let s = '';
        for (let r = 1; r <= 7; r++) s += K.arc(RD.x, RD.y, r * RD.u, 0, 359.95, r % 2 ? 'lr' : 'lm');
        s += K.l(RD.x - 104, RD.y, RD.x + 104, RD.y, 'lm') + K.l(RD.x, RD.y - 104, RD.x, RD.y + 104, 'lm');
        const P = XPK.at(RD.x, RD.y, v.r * RD.u, v.g), y = v.r * Math.sin(v.g * Math.PI / 180), x = v.r * Math.cos(v.g * Math.PI / 180);
        s += K.l(RD.x, RD.y, P[0], P[1], 'la gr') + K.l(P[0], P[1], P[0], RD.y, 'lg d') + (v.g ? K.arc(RD.x, RD.y, 20, 0, v.g, 'la') : '');
        return s + K.c(P[0], P[1], 5, 'fA') + K.t(330, 26, `alto ${S(y)}`, 's ta', 'end') + K.t(330, 44, x < -1e-9 ? 'a la izquierda' : x > 1e-9 ? 'a la derecha' : 'sobre el eje', 's tm', 'end');
      }, v: { g: 60, r: 3 }, metas: { g: 150, r: 6 }, alto: 232,
      manijas: [
        { k: 'g', min: 0, max: 345, paso: 15, cara: 'xy', en: v => XPK.at(RD.x, RD.y, 112, v.g), de: (x, y) => ang(x, y, RD.x, RD.y) },
        { k: 'r', min: 1, max: 7, paso: 1, r: 11, en: v => XPK.at(RD.x, RD.y, v.r * RD.u, v.g), de: (x, y, v) => { const a = v.g * Math.PI / 180; return ((x - RD.x) * Math.cos(a) - (y - RD.y) * Math.sin(a)) / RD.u; } },
      ],
      lee: v => `y = ${X(v.r)} \\cdot \\operatorname{sen} ${X(v.g)}^\\circ = ${X(v.r * Math.sin(v.g * Math.PI / 180))}`,
      dice: v => (v.g === 150 && v.r === 6 ? 'A 150° la altura es la mitad de los pasos, 3, y queda a la izquierda.' : 'El giro dice hacia dónde mirar; los pasos, cuánto caminar.') },
    'En polares se gira y luego se camina; la altura que se alcanza sale del seno del giro.');

  const onda = (v, K) => {
    const O = [70, 104], R = 44, P = XPK.at(O[0], O[1], R, v.g), pts = [];
    let s = K.arc(O[0], O[1], R, 0, 359.95, 'lm') + K.l(O[0], O[1], P[0], P[1], 'la') + K.c(P[0], P[1], 5, 'fA');
    for (let g = 0; g <= v.g + 0.01; g += 5) pts.push([130 + g * 0.55, O[1] - R * Math.sin(g * Math.PI / 180)]);
    s += K.l(130, O[1], 330, O[1], 'lm') + (pts.length > 1 ? K.pl(pts, 'la gr') : '');
    const F = [130 + v.g * 0.55, O[1] - R * Math.sin(v.g * Math.PI / 180)];
    return s + K.l(P[0], P[1], F[0], F[1], 'lg d') + K.c(F[0], F[1], 4, 'fG');
  };
  const prepara3 = { ...xpMira('dibujo', 'Lo que sigue: en **Trigonométricas** este mismo giro del radar se vuelve una onda: mientras el punto da vueltas, su altura sube y baja.',
    { dib: onda, v: { g: 0 }, alto: 200 },
    [['El punto del radar empieza sin girar: altura cero.', { g: 0 }],
     ['A los 90° llega a lo más alto del círculo.', { g: 90 }],
     ['A los 180° vuelve a la altura cero, del otro lado.', { g: 180 }],
     ['Al completar la vuelta, su altura dibujó una onda que se repite.', { g: 360 }]],
    'La altura de un punto que gira sube y baja una y otra vez: esa es la idea del seno.'), prepara: 'icf-ma-curvas-3' };

  xpCambia('icf-ma-espacio-3', {
    '^': conecta3,
    'De (1, 2) a (6, 14)': escalon,
    'De (2, 1) a (5, 5)': medio3,
    'De (0, 0, 0) a (2, 6, 9)': dron3,
    'Un punto está a 6 pasos a 150°': polar3,
    '$': prepara3,
  });
})();
;
//#archivo js/explora-ma-curvas.js
// Preicfes · Matemáticas · mundo icf-ma-curvas: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Cada lección tiene su puesta en escena: el campo de tiro (la muestra), el laboratorio de cultivos, la feria y el puerto, y la
// mesa de recortes. Los números de aquí no salen en los ejercicios de la lección.
{
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const curva = (K, f, X, Y, a, b, cls = 'la gr', lo = -1e9, hi = 1e9, n = 60) => (b - a < 1e-6 ? '' : K.pl(Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [X(x), Y(lim(f(x), lo, hi))]; }), cls));
  const ejes = (K, X, Y, x0, x1, y0, y1) => {
    let h = '';
    for (let x = Math.ceil(x0); x <= x1; x++) h += K.l(X(x), Y(y0), X(x), Y(y1), x ? 'lr' : 'lm');
    for (let y = Math.ceil(y0); y <= y1; y++) h += K.l(X(x0), Y(y), X(x1), Y(y), y ? 'lr' : 'lm');
    return h;
  };
  const grados = (x, y, cx, cy) => (Math.atan2(cy - y, x - cx) * 180 / Math.PI + 360) % 360;
  const sen = g => Math.sin(g * Math.PI / 180);

  // ================================================================================== lección 1: el campo de tiro (la muestra)
  // Recta frente a parábola: los escalones de la recta son iguales; los de x², no (pero sus diferencias sí).
  const escalones = (v, K) => {
    const X = x => 40 + x * 62, Y = y => 196 - y * 10;
    let h = ejes(K, X, Y, 0, 4.6, 0, 17) + K.t(X(4.6), Y(0) + 16, 'x', 's tm');
    for (let x = 0; x <= 4; x++) h += K.t(X(x), Y(0) + 16, x, 's tm');
    h += K.f(v.r, curva(K, x => 2 * x, X, Y, 0, 4.4, 'lg gr') + K.t(X(4.4) - 4, Y(8.8) + 16, 'y = 2x', 's tg', 'end'));
    for (let x = 0; x < 4; x++) h += K.f(v.r, K.l(X(x), Y(2 * x), X(x + 1), Y(2 * x), 'lg d') + K.l(X(x + 1), Y(2 * x), X(x + 1), Y(2 * x + 2), 'lg') + K.t(X(x + 1) + 6, Y(2 * x + 1) + 4, '+2', 's tg', 'start'));
    h += K.f(v.p, curva(K, x => x * x, X, Y, 0, 4.1, 'la gr') + K.t(X(4.1) - 6, Y(16.8), 'y = x²', 's ta', 'end'));
    for (let x = 0; x < 4; x++) h += K.f(v.p, K.l(X(x), Y(x * x), X(x + 1), Y(x * x), 'la d') + K.l(X(x + 1), Y(x * x), X(x + 1), Y((x + 1) ** 2), 'la') + K.t(X(x + 1) - 6, Y(x * x + x + 0.5) + 4, `+${2 * x + 1}`, 's ta', 'end'));
    h += K.f(v.d, K.r(60, 18, 170, 26, 'fc', 6) + K.t(145, 36, '1, 3, 5, 7: crecen de 2 en 2', 's ta'));
    return h + K.f(v.c, K.t(145, 62, 'la pendiente cambia', 's to'));
  };
  // El vértice de una parábola que abre hacia arriba: debajo de él no hay nada; su sombra en el eje y es el rango.
  const sombraRango = (v, K) => {
    const X = x => 70 + x * 46, Y = y => 196 - y * 16, f = x => (x - 2) ** 2 + 1;
    let h = ejes(K, X, Y, -1, 5.5, 0, 10.5);
    h += curva(K, f, X, Y, -1, 5, 'la gr', 0, 10.5) + K.f(v.v, K.c(X(2), Y(1), 6, 'fA') + K.t(X(2) + 10, Y(1) + 16, 'vértice (2, 1)', 's ta', 'start'));
    h += K.f(v.p, K.l(X(-1), Y(1), X(5.5), Y(1), 'lf d') + K.t(X(5.5), Y(1) - 6, 'nunca baja de 1', 's tf', 'end'));
    h += K.f(v.s, K.r(X(0) - 5, Y(10.5), 10, Y(1) - Y(10.5), 'fg', 3) + K.t(X(0) - 10, Y(6), 'rango', 's tg', 'end'));
    return h + K.f(v.y, K.t(X(0) - 10, Y(1) + 4, 'desde 1', 's tg', 'end'));
  };
  xpCambia('icf-ma-curvas-1', {
    '^': { ...xpMira('dibujo', 'Viene de la recta: allí cada paso de x subía lo mismo. En la parábola los escalones crecen, y por eso la línea se curva.', { dib: escalones, v: { r: 0, p: 0, d: 0, c: 0 }, alto: 214 }, [
      ['En la recta y = 2x, cada paso a la derecha sube lo mismo: dos.', { r: 1 }],
      ['En y = x² los escalones crecen: uno, tres, cinco, siete.', { p: 1 }],
      ['Lo que sí se repite es cuánto crecen: de dos en dos.', { d: 1 }],
      ['Por eso la parábola se curva: su pendiente cambia en cada paso.', { c: 1 }],
    ], 'La recta sube lo mismo en cada paso; la parábola, cada vez más.'), conecta: 'icf-ma-lineal-1' },
    '$': { ...xpMira('dibujo', 'Lo que viene: el vértice dice dónde empieza el rango. Si la parábola abre hacia arriba, nunca baja de su vértice.', { dib: sombraRango, v: { v: 0, p: 0, s: 0, y: 0 }, alto: 214 }, [
      ['Esta parábola abre hacia arriba y su vértice está en dos, uno.', { v: 1 }],
      ['Por debajo de la altura del vértice no hay ningún punto de la curva.', { p: 1 }],
      ['Su sombra sobre el eje y es el rango: todas las alturas que alcanza.', { s: 1 }],
      ['El rango empieza en uno, la altura del vértice, y sigue hacia arriba.', { y: 1 }],
    ], 'El vértice marca dónde empieza (o termina) el rango.'), prepara: 'icf-ma-curvas-4' },
  });

  // ================================================================================== lección 2: el laboratorio de cultivos
  // El interés compuesto de la lección de finanzas: 1 000 al 50 % anual.
  const ahorro = (v, K) => {
    const X = n => 44 + n * 42, Y = q => 170 - q * 0.012;
    let h = K.l(24, 170, 320, 170, 'lm gr') + K.l(24, Y(4000), 320, Y(4000), 'lg d') + K.t(320, Y(4000) - 6, '4 000', 's tg', 'end');
    for (let n = 0; n <= 6; n++) {
      const q = 1000 * 1.5 ** n;
      h += K.t(X(n), 186, `año ${n}`, 's tm');
      if (n <= v.n) h += K.r(X(n) - 14, Y(q), 28, 170 - Y(q), q > 4000 ? 'fo' : 'fa', 3) + K.t(X(n), Y(q) - 6, mil(q), 's ta');
    }
    return h + K.t(90, 20, '× 1.5 cada año', 's tm');
  };
  // La potencia como torre de factores.
  const torre = (v, K) => {
    let h = K.t(170, 28, `3 multiplicado ${v.e} ${v.e === 1 ? 'vez' : 'veces'}`, 's tm');
    for (let i = 0; i < v.e; i++) h += K.r(28 + i * 40, 46, 32, 32, 'fa', 6) + K.t(44 + i * 40, 68, '3', 'b') + (i ? K.t(24 + i * 40, 68, '·', 's tm') : '');
    if (!v.e) h += K.t(170, 68, 'ningún factor: vale 1', 's tm');
    return h + K.t(170, 116, `= ${mil(3 ** v.e)}`, 'b ta') + K.l(40, 150, 292, 150, 'lm gr');
  };
  // y = 5 · 3ˣ con barras en x = 0, 1, 2.
  const barras3 = (v, K) => {
    const Y = y => 176 - y * 2.8;
    let h = K.l(30, 176, 310, 176, 'lm gr');
    for (let y = 10; y <= 50; y += 10) h += K.l(30, Y(y), 310, Y(y), 'lr') + K.t(26, Y(y) + 4, y, 's tm', 'end');
    [[80, v.a, 'x = 0'], [240, v.b, 'x = 2']].forEach(([x, y, et]) => { h += K.r(x - 18, Y(y), 36, 176 - Y(y), 'fa', 3) + K.t(x, 194, et, 's tm') + K.t(x + 24, Y(y) + 4, N(y), 's ta', 'start'); });
    h += K.r(142, Y(15), 36, 176 - Y(15), 'fn d', 3) + K.t(160, 194, 'x = 1', 's tm') + K.t(160, Y(15) - 8, '?', 's tm');
    return h + K.ar(104, 22, 136, 22, 'lm') + K.t(120, 14, '× 3', 's tm') + K.ar(184, 22, 216, 22, 'lm') + K.t(200, 14, '× 3', 's tm');
  };
  // La regla logarítmica: cada salto multiplica por 10.
  const reglaLog = (v, K) => {
    const X = n => 34 + n * 38;
    let h = K.l(X(0), 120, X(7), 120, 'lm gr');
    for (let n = 0; n <= 7; n++) h += K.l(X(n), 112, X(n), 128, 'lm') + K.t(X(n), 148, n < 4 ? mil(10 ** n) : `10<tspan dy="-6" font-size="10">${n}</tspan>`, 's tm');
    for (let n = 0; n < v.n; n++) h += K.arc((X(n) + X(n + 1)) / 2, 120, 19, 0, 180, 'la') + K.t((X(n) + X(n + 1)) / 2, 92, '×10', 's ta');
    return h + K.t(170, 40, `${v.n} ${v.n === 1 ? 'salto' : 'saltos'}: ${mil(10 ** v.n)}`, 'b ta');
  };
  // Lo que viene: gráficas de datos donde se reconoce el crecimiento.
  const datos = (v, K) => {
    const X = d => 46 + d * 46, Y = y => 180 - y * 1.5;
    let h = K.l(30, 180, 320, 180, 'lm gr') + K.l(30, 180, 30, 20, 'lm');
    for (let d = 0; d <= 5; d++) h += K.t(X(d), 196, `día ${d}`, 's tm');
    h += K.f(v.m, [3, 6, 12, 24, 48, 96].map((y, d) => K.r(X(d) - 13, Y(y), 26, 180 - Y(y), 'fa', 2)).join(''));
    h += K.f(v.l, K.pl([0, 1, 2, 3, 4, 5].map(d => [X(d), Y(10 + 14 * d)]), 'lg gr') + K.t(X(5) + 6, Y(80) + 4, '+14', 's tg', 'start'));
    h += K.f(v.e, K.pl([0, 1, 2, 3, 4, 5].map(d => [X(d), Y(3 * 2 ** d)]), 'lo gr') + K.t(X(5) - 20, Y(96) - 6, '×2', 's to', 'end'));
    return h + K.f(v.s, K.t(130, 30, 'despacio… y de pronto se dispara', 's ta'));
  };
  SIM.modelos['cv-baja'] = {
    alto: 150, v: { t: 0 },
    mandos: { t: { min: 0, max: 12, paso: 1, et: 'Horas' } },
    calc: v => ({ q: 60 * 0.75 ** v.t }),
    dib(v, K, c) {
      const X = t => 34 + t * 23, Y = q => 128 - q * 1.7;
      let h = K.l(30, 128, 318, 128, 'lm gr') + K.t(318, 144, 'h', 's tm', 'end') + K.t(26, 132, '0', 's tm', 'end') + K.t(26, Y(60) + 4, '60', 's tm', 'end');
      for (let t = 0; t <= 12; t += 2) h += K.l(X(t), 125, X(t), 131, 'lm');
      h += curva(K, t => 60 * 0.75 ** t, X, Y, 0, Math.max(0.01, v.t), 'la gr');
      for (let t = 0; t <= v.t; t++) h += K.c(X(t), Y(60 * 0.75 ** t), 3, 'fA');
      return h + K.t(Math.min(300, X(v.t) + 6), Math.max(14, Y(c.q) - 10), `${N(c.q)} mg`, 's ta', 'start');
    },
    lee: (v, c) => `$60 \\cdot 0.75^{${v.t}} = ${simX(c.q)}\\ \\text{mg}$`,
    dice: (v, c) => (v.t ? `Quedan ${N(c.q)} mg: cada hora queda el 75 % de lo que había.` : 'Al empezar hay 60 mg en la sangre.'),
  };
  xpCambia('icf-ma-curvas-2', {
    '^': { ...xpHaz('dibujo', 'Viene del interés compuesto: 1 000 pesos al 50 % anual se multiplican por 1.5 cada año. Lleva el reloj al primer año en que pasan de 4 000.', { dib: ahorro, v: { n: 1 }, metas: { n: 4 }, alto: 204,
      manijas: [{ k: 'n', min: 0, max: 6, paso: 1, cara: 'h', en: v => [44 + v.n * 42, 192], de: x => (x - 44) / 42 }],
      lee: v => `$1000 \\cdot 1.5^{${v.n}} = ${mil(1000 * 1.5 ** v.n)}$`, dice: () => 'Cada año se multiplica lo que ya había, no lo del principio.' }, 'Multiplicar cada vez por lo mismo es una exponencial: eso era el interés compuesto.'), conecta: 'icf-ma-finanzas-1' },
    'Pon el valor de $5^3$': xpHaz('dibujo', 'Arrastra el exponente hasta que la base 3, multiplicada por sí misma, dé **243**.', { dib: torre, v: { e: 2 }, metas: { e: 5 }, alto: 170,
      manijas: [{ k: 'e', min: 0, max: 7, paso: 1, cara: 'h', en: v => [40 + v.e * 36, 150], de: x => (x - 40) / 36 }],
      lee: v => `$3^{${v.e}} = ${mil(3 ** v.e)}$`, dice: () => 'Cada factor más multiplica por 3 lo que había.' }, 'El exponente cuenta cuántas veces se multiplica la base.'),
    'y = 5 · 3ˣ. Pon': xpHaz('dibujo', 'y = 5 · 3ˣ: se empieza en 5 y cada paso multiplica por 3. Sube las barras de x = 0 y x = 2 a su altura.', { dib: barras3, v: { a: 20, b: 20 }, metas: { a: 5, b: 45 }, alto: 204,
      manijas: [{ k: 'a', min: 0, max: 50, paso: 5, cara: 'v', en: v => [80, 176 - v.a * 2.8], de: (x, y) => (176 - y) / 2.8 }, { k: 'b', min: 0, max: 50, paso: 5, cara: 'v', en: v => [240, 176 - v.b * 2.8], de: (x, y) => (176 - y) / 2.8 }],
      lee: v => `x = 0: $${v.a}$ · x = 2: $${v.b}$`, dice: () => 'En x = 0 la potencia vale 1; en x = 2 se multiplica dos veces.' }, '$5 \\cdot 3^0 = 5$ y $5 \\cdot 3^2 = 45$: el 5 es donde empieza.'),
    'Cada año se pierde el 25 %': simHaz('cv-baja', 'Un medicamento de **60 mg**: cada hora queda el 75 % de lo que había. Predice y lleva el tiempo a **12 horas**.', { v: { t: 0 }, hasta: (c, v) => v.t === 12, sol: { t: 12 },
      predice: { q: '¿Qué pasa con el medicamento si pasan muchas horas?', ops: ['Llega a 0 mg', 'Se acerca a 0 sin llegar', 'Vuelve a subir'], bien: 1, porque: 'Cada hora queda el 75 % de lo que había: es cada vez menos, pero nunca 0.' } },
      'Con base entre 0 y 1 la exponencial baja cada vez más despacio, sin llegar a 0.'),
    'Pon log₂ 64': xpHaz('dibujo', 'En una regla logarítmica cada salto multiplica por 10. Lleva la marca a 100 000: los saltos que diste son log₁₀ 100 000.', { dib: reglaLog, v: { n: 1 }, metas: { n: 5 }, alto: 170,
      manijas: [{ k: 'n', min: 0, max: 7, paso: 1, cara: 'h', en: v => [34 + v.n * 38, 120], de: x => (x - 34) / 38 }],
      lee: v => `$10^{${v.n}} = ${mil(10 ** v.n)}$`, dice: () => 'Cuenta los ceros: cada salto añade uno.' }, '$\\log_{10} 100\\,000 = 5$: el logaritmo cuenta los saltos.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: en las gráficas de datos verás este crecimiento. Lo que se duplica no sube en escalera: empieza despacio y se dispara.', { dib: datos, v: { m: 0, l: 0, e: 0, s: 0 }, alto: 206 }, [
      ['Una gráfica de barras de un cultivo, día por día: barras que se duplican.', { m: 1 }],
      ['Lo que suma lo mismo cada día dibuja una línea recta.', { l: 1 }],
      ['Lo que se duplica empieza por debajo y después la pasa.', { e: 1 }],
      ['Así se reconoce una exponencial en los datos, sin hacer la cuenta.', { s: 1 }],
    ], 'En una gráfica de datos, lo exponencial empieza despacio y se dispara.'), prepara: 'icf-ma-frecuencias-2' },
  });

  // ================================================================================== lección 3: la feria y el puerto
  // Razón trigonométrica: con un radio de 6, la altura sobre el centro es 6 · sen θ.
  const radio6 = (v, K) => {
    const cx = 110, cy = 170, R = 120, [x, y] = K.at(cx, cy, R, v.g);
    let h = K.l(cx - 10, cy, cx + R + 20, cy, 'lm') + K.arc(cx, cy, R, 0, 90, 'lr d');
    h += K.p([[cx, cy], [x, y], [x, cy]], 'fg') + K.l(cx, cy, x, y, 'la gr') + K.l(x, y, x, cy, 'lo gr') + K.arc(cx, cy, 26, 0, v.g, 'la');
    h += K.t(cx + 34, cy - 8, `${v.g}°`, 's ta', 'start') + K.t((cx + x) / 2 - 8, (cy + y) / 2 - 6, '6', 's ta', 'end');
    return h + K.t(Math.min(300, x + 10), (y + cy) / 2 + 4, N(6 * sen(v.g)), 's to', 'start');
  };
  // Noria de radio 6 con centro a 7 m.
  const noria6 = (v, K) => {
    const cx = 130, cy = 104, R = 72, u = 12, Y = hh => 188 - hh * u, [x, y] = K.at(cx, cy, R, v.g);
    let h = K.r(0, 188, 340, 12, 'su sn', 0) + `<circle class="xl lm" cx="${cx}" cy="${cy}" r="${R}"/>` + K.l(cx - 16, 188, cx, cy, 'lm') + K.l(cx + 16, 188, cx, cy, 'lm');
    for (let i = 0; i < 8; i++) { const [a, b] = K.at(cx, cy, R, i * 45); h += K.l(cx, cy, a, b, 'lr'); }
    h += K.l(270, Y(0), 270, Y(14), 'lm');
    for (let hh = 0; hh <= 14; hh += 2) h += K.l(266, Y(hh), 274, Y(hh), 'lm') + K.t(280, Y(hh) + 4, hh, 's tm', 'start');
    return h + K.l(x, y, 270, y, 'lr d') + K.c(270, y, 3.5, 'fA') + K.t(130, 18, `${N(7 + 6 * sen(v.g))} m del suelo`, 's ta');
  };
  // Una luz que sube y baja con periodo 5; la llave mide desde la cresta de los 2 s.
  const llave = (v, K) => {
    const X = t => 24 + t * 24, Y = b => 104 - b * 46, f = t => Math.cos(2 * Math.PI * (t - 2) / 5);
    let h = K.l(X(0), 160, X(12), 160, 'lm gr');
    for (let t = 0; t <= 12; t++) h += K.l(X(t), 157, X(t), 163, 'lm') + (t % 2 ? '' : K.t(X(t), 178, `${t} s`, 's tm'));
    h += curva(K, f, X, Y, 0, 12, 'la gr', -1, 1, 120) + K.c(X(2), Y(1), 5, 'fA');
    return h + K.cota(X(2), 30, X(v.x), 30, `${v.x - 2} s`, 'ta') + K.l(X(v.x), 36, X(v.x), 160, 'lf d');
  };
  // Una boya entre 3 y 9 m que sale del centro subiendo: la curva pasa por la cresta que se arrastra.
  const boya = (v, K) => {
    const X = t => 30 + t * 22, Y = hh => 184 - hh * 13, A = v.hy - 6, q = Math.max(0.5, v.tx);
    let h = '';
    for (let hh = 0; hh <= 12; hh += 3) h += K.l(X(0), Y(hh), X(12), Y(hh), hh ? 'lr' : 'lm') + K.t(X(0) - 6, Y(hh) + 4, hh, 's tm', 'end');
    for (let t = 0; t <= 12; t += 3) h += K.t(X(t), Y(0) + 16, `${t} s`, 's tm');
    h += K.l(X(0), Y(3), X(12), Y(3), 'lg d') + K.l(X(0), Y(9), X(12), Y(9), 'lg d') + K.t(X(12) + 4, Y(9) + 4, '9', 's tg', 'start') + K.t(X(12) + 4, Y(3) + 4, '3', 's tg', 'start');
    return h + curva(K, t => 6 + A * Math.sin(Math.PI * t / (2 * q)), X, Y, 0, 12, 'la gr', 0, 12.5, 120) + K.c(X(0), Y(6), 4, 'fA');
  };
  // El resorte: y = 9 + 4 sen(…). Dos líneas para su punto más alto y el más bajo.
  const resorte = (v, K) => {
    const Y = y => 196 - y * 10.5;
    let h = K.l(60, Y(0), 60, Y(16), 'lm');
    for (let y = 0; y <= 16; y += 2) h += K.l(56, Y(y), 64, Y(y), 'lm') + K.t(50, Y(y) + 4, y, 's tm', 'end');
    const top = Y(16) + 4, bot = Y(9) - 6, pts = [];
    for (let i = 0; i <= 12; i++) pts.push([i % 2 ? 150 : 170, top + i * (bot - top) / 12]);
    h += K.r(130, top - 6, 60, 6, 'fz', 2) + K.pl(pts, 'lm') + K.r(146, bot, 28, 16, 'fA', 3);
    h += K.l(60, Y(9), 300, Y(9), 'lr d') + K.t(110, Y(9) - 6, 'centro', 's tm');
    return h + [[v.a, 'alto'], [v.b, 'bajo']].map(([y, et]) => K.l(60, Y(y), 300, Y(y), 'la gr') + K.t(300, Y(y) - 6, `${et}: ${y}`, 's ta', 'end')).join('');
  };
  // Lo que viene: el rango de una onda.
  const rangoOnda = (v, K) => {
    const X = t => 70 + t * 20, Y = y => 190 - y * 10, f = t => 9 + 5 * Math.sin(t * Math.PI / 3);
    let h = K.l(X(0), Y(0), X(12), Y(0), 'lm gr') + K.l(X(0), Y(0), X(0), Y(16), 'lm');
    h += curva(K, f, X, Y, 0, 12, 'la gr', -1e9, 1e9, 120);
    h += K.f(v.m, K.l(X(0), Y(14), X(12), Y(14), 'lg d') + K.t(X(0) - 6, Y(14) + 4, '14', 's tg', 'end') + K.l(X(0), Y(4), X(12), Y(4), 'lg d') + K.t(X(0) - 6, Y(4) + 4, '4', 's tg', 'end'));
    return h + K.f(v.s, K.r(X(0) - 40, Y(14), 10, Y(4) - Y(14), 'fg', 3) + K.t(X(0) - 44, Y(9) + 4, 'rango', 's tg', 'end')) + K.f(v.y, K.t(200, 22, 'rango: de 4 a 14', 's ta'));
  };
  SIM.modelos['cv-onda'] = {
    alto: 150, v: { m: 6, a: 2 },
    mandos: { m: { min: 0, max: 24, paso: 1, et: 'Línea media' }, a: { min: 0, max: 12, paso: 1, et: 'Amplitud' } },
    calc: v => ({ lo: v.m - v.a, hi: v.m + v.a }),
    dib(v, K, c) {
      const X = t => 40 + t * 23, Y = y => 136 - lim(y, -2, 25) * 5;
      let h = K.l(X(0), Y(0), X(12), Y(0), 'lm');
      h += K.l(X(0), Y(4), X(12), Y(4), 'lg d') + K.l(X(0), Y(20), X(12), Y(20), 'lg d') + K.t(X(0) - 6, Y(4) + 4, '4', 's tg', 'end') + K.t(X(0) - 6, Y(20) + 4, '20', 's tg', 'end');
      h += K.l(X(0), Y(v.m), X(12), Y(v.m), 'lr d') + curva(K, t => v.m + v.a * Math.sin(t * Math.PI / 3), X, Y, 0, 12, 'la gr', -2, 25, 96);
      return h + K.t(X(12), 14, `tu onda: de ${N(c.lo)} a ${N(c.hi)}`, 's ta', 'end');
    },
    lee: (v, c) => `$${v.m} - ${v.a} = ${simX(c.lo)} \\qquad ${v.m} + ${v.a} = ${simX(c.hi)}$`,
    dice: (v, c) => (c.lo === 4 && c.hi === 20 ? 'Tu onda va justo de 4 a 20.' : `Tu onda va de ${N(c.lo)} a ${N(c.hi)}; la gris, de 4 a 20.`),
  };
  xpCambia('icf-ma-curvas-3', {
    '^': { ...xpHaz('dibujo', 'Viene de las razones del triángulo: con un radio de 6, la altura sobre el centro es 6 · sen θ. Gira el radio hasta que esa altura sea 3.', { dib: radio6, v: { g: 75 }, metas: { g: 30 }, alto: 186,
      manijas: [{ k: 'g', min: 0, max: 90, paso: 15, cara: 'xy', en: v => XPK.at(110, 170, 120, v.g), de: (x, y) => grados(x, y, 110, 170) }],
      lee: v => `$6 \\operatorname{sen} ${v.g}° = ${N(6 * sen(v.g))}$`, dice: () => 'La altura es el cateto opuesto: hipotenusa por seno.' }, 'Seno = cateto opuesto ÷ hipotenusa: en una rueda, la altura de la cabina sobre el centro.'), conecta: 'icf-ma-forma-4' },
    'Una rueda tiene radio 8 m': xpHaz('dibujo', 'Una noria de radio 6 m tiene su centro a 7 m del suelo. Lleva la cabina al lugar donde está a 1 m del suelo.', { dib: noria6, v: { g: 0 }, metas: { g: 270 }, alto: 204,
      manijas: [{ k: 'g', min: 0, max: 345, paso: 15, cara: 'xy', en: v => XPK.at(130, 104, 72, v.g), de: (x, y) => grados(x, y, 130, 104) }],
      lee: v => `$7 + 6 \\operatorname{sen} ${v.g}° = ${N(7 + 6 * sen(v.g))}$`, dice: () => 'Lo más bajo de la rueda es el centro menos el radio.' }, 'Cada vuelta la cabina repite las mismas alturas: de 1 m a 13 m, y otra vez.'),
    'Un péndulo hace 10 idas': xpHaz('dibujo', 'Una luz sube y baja de brillo. Arrastra el final de la llave, que sale de la cresta de los 2 s, hasta la cresta siguiente: eso mide el periodo.', { dib: llave, v: { x: 4 }, metas: { x: 7 }, alto: 190,
      manijas: [{ k: 'x', min: 3, max: 12, paso: 1, cara: 'h', en: v => [24 + v.x * 24, 160], de: x => (x - 24) / 24 }],
      lee: v => `la llave mide $${v.x - 2}$ s`, dice: () => 'De una cresta a la siguiente, sin saltarse ninguna.' }, 'El periodo se mide de una cresta a la siguiente: aquí, 5 s.'),
    'Una onda va de 5 a 25': simHaz('cv-onda', 'Una onda va de **4** a **20**. Predice su amplitud y luego mueve la línea media y la amplitud hasta cubrirla.', { v: { m: 6, a: 2 }, hasta: (c, v) => v.m === 12 && v.a === 8, sol: { m: 12, a: 8 },
      predice: { q: 'Si una onda va de 4 a 20, ¿cuál es su amplitud?', ops: ['16', '8', '12'], bien: 1, porque: 'La amplitud va del centro, 12, a la cresta, 20: es 8, la mitad de 16.' } },
      'La línea media está en la mitad; la amplitud va de ella a la cresta, la mitad del recorrido.'),
    'Una boya sube y baja entre 2 m y 8 m': xpHaz('dibujo', 'Una boya va entre 3 m y 9 m, sale del centro subiendo y tarda 12 s en cada oscilación. Arrastra su primera cresta.', { dib: boya, v: { tx: 6, hy: 8 }, metas: { tx: 3, hy: 9 }, alto: 206,
      manijas: [{ k: ['tx', 'hy'], min: [1, 7], max: [12, 12], paso: [1, 1], cara: 'xy', en: v => [30 + v.tx * 22, 184 - v.hy * 13], de: (x, y) => [(x - 30) / 22, (184 - y) / 13] }],
      lee: v => `cresta a los $${v.tx}$ s, a $${v.hy}$ m`, dice: () => 'Del centro a la cresta hay un cuarto de oscilación.' }, 'La cresta está a una amplitud sobre el centro y a un cuarto de periodo de la salida.'),
    'Un resorte: y = 8 + 3 sen': xpHaz('dibujo', 'Un resorte oscila según y = 9 + 4 sen(…), en cm. Arrastra la línea de su punto más alto y la de su punto más bajo.', { dib: resorte, v: { a: 10, b: 8 }, metas: { a: 13, b: 5 }, alto: 210,
      manijas: [{ k: 'a', min: 0, max: 16, paso: 1, cara: 'v', en: v => [250, 196 - v.a * 10.5], de: (x, y) => (196 - y) / 10.5, limita: v => v.a > v.b }, { k: 'b', min: 0, max: 16, paso: 1, cara: 'v', en: v => [210, 196 - v.b * 10.5], de: (x, y) => (196 - y) / 10.5, limita: v => v.a > v.b }],
      lee: v => `alto $${v.a}$ · bajo $${v.b}$`, dice: () => 'El seno va de −1 a 1: suma y resta la amplitud al centro.' }, '$9 + 4 = 13$ y $9 - 4 = 5$.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: el rango de una onda es todo lo que hay entre su mínimo y su máximo. En la próxima lección lo leerás en cualquier gráfica.', { dib: rangoOnda, v: { m: 0, s: 0, y: 0 }, alto: 206 }, [
      ['Esta onda sube y baja sin parar, siempre entre las mismas alturas.', {}],
      ['Su punto más alto está en catorce y el más bajo en cuatro.', { m: 1 }],
      ['Su sombra sobre el eje vertical es su rango.', { s: 1 }],
      ['El rango va de cuatro a catorce: la amplitud es la mitad de ese tramo.', { y: 1 }],
    ], 'El rango de una onda va de su mínimo a su máximo.'), prepara: 'icf-ma-curvas-4' },
  });

  // ================================================================================== lección 4: la mesa de recortes
  // La parábola de la lección 1: y = (x − 3)² − 2 y un piso que se baja hasta su punto más bajo.
  const piso = (v, K) => {
    const X = x => 40 + x * 42, Y = y => 170 - y * 12, f = x => (x - 3) ** 2 - 2;
    let h = ejes(K, X, Y, 0, 6.5, -4, 8);
    for (let x = 1; x <= 6; x++) h += K.t(X(x), Y(0) + 15, x, 's tm');
    for (let y = -4; y <= 8; y += 2) if (y) h += K.t(X(0) - 6, Y(y) + 4, N(y), 's tm', 'end');
    h += curva(K, f, X, Y, 0.2, 5.8, 'la gr');
    return h + K.r(X(0), Y(v.k), X(6.5) - X(0), Y(-4) - Y(v.k) + 2, 'fz', 0) + K.l(X(0), Y(v.k), X(6.5), Y(v.k), 'lf gr') + K.t(X(6.5) - 30, Y(v.k) - 6, `piso: ${N(v.k)}`, 's tf', 'end');
  };
  // La regla «el triple más dos»: entran 1 y 3.
  const triple = (v, K) => {
    const X = x => 60 + x * 55, Y = y => 190 - y * 11;
    let h = K.l(X(0), Y(0), X(4.4), Y(0), 'lm gr') + K.l(X(0), Y(0), X(0), Y(15), 'lm');
    for (let x = 0; x <= 4; x++) h += K.t(X(x), Y(0) + 16, x, 's tm');
    for (let y = 2; y <= 14; y += 2) h += K.l(X(0) - 3, Y(y), X(4.4), Y(y), 'lr') + K.t(X(0) - 8, Y(y) + 4, y, 's tm', 'end');
    h += K.r(250, 14, 84, 40, 'fc', 8) + K.t(292, 30, 'entra x', 's tm') + K.t(292, 46, 'sale 3x + 2', 's tm');
    return h + [[1, v.a], [3, v.b]].map(([x, y]) => K.l(X(x), Y(0), X(x), Y(y), 'la d') + K.t(X(x) + 16, Y(y) + 4, y, 's ta', 'start')).join('');
  };
  // 12 ÷ (x − 3): una ficha recorre la recta y la máquina dice qué sale.
  const hueco = (v, K) => {
    const X = x => 40 + (x + 3) * 26, d = v.h - 3;
    let h = K.l(X(-3), 150, X(7), 150, 'lm gr');
    for (let x = -3; x <= 7; x++) h += K.l(X(x), 146, X(x), 154, 'lm') + K.t(X(x), 172, N(x), 's tm');
    h += K.r(90, 24, 160, 54, 'fc', 10) + K.t(170, 46, '12 ÷ (x − 3)', 's tm');
    return h + K.t(170, 68, d ? `= 12 ÷ ${N(d)} = ${N(12 / d)}` : '÷ 0: no se puede', d ? 's ta' : 's tf') + K.l(X(v.h), 128, 170, 82, 'lr d');
  };
  // y = 2x − 6: dos puntos en los ejes; la recta se arma con ellos.
  const cortes = (v, K) => {
    const X = x => 120 + x * 25, Y = y => 110 - y * 12;
    let h = ejes(K, X, Y, -2, 7, -8, 4);
    for (let x = -2; x <= 6; x += 2) if (x) h += K.t(X(x), Y(0) + 15, N(x), 's tm');
    for (let y = -8; y <= 4; y += 4) if (y) h += K.t(X(0) - 6, Y(y) + 4, N(y), 's tm', 'end');
    if (v.cx) { const m = -v.cy / v.cx, a = Y(lim(v.cy + m * -2, -9, 5)), b = Y(lim(v.cy + m * 7, -9, 5)); h += K.l(X(-2), a, X(7), b, 'la d'); }
    return h + K.t(330, 20, 'y = 2x − 6', 'b', 'end');
  };
  // La batería: 90 % que baja 6 % por hora. Se arrastra el final del dominio.
  const bateria = (v, K) => {
    const X = t => 40 + t * 11, Y = b => 180 - b * 1.5, b = 90 - 6 * v.t;
    let h = K.l(X(0), Y(0), X(24), Y(0), 'lm gr') + K.l(X(0), Y(0), X(0), Y(100), 'lm');
    for (let t = 0; t <= 24; t += 4) h += K.t(X(t), Y(0) + 16, `${t} h`, 's tm');
    for (let q = 30; q <= 90; q += 30) h += K.l(X(0) - 3, Y(q), X(24), Y(q), 'lr') + K.t(X(0) - 6, Y(q) + 4, `${q} %`, 's tm', 'end');
    h += K.l(X(0), Y(90), X(v.t), Y(Math.max(-20, b)), b < 0 ? 'lf gr' : 'la gr') + K.c(X(0), Y(90), 4, 'fA');
    return h + K.t(Math.min(240, X(v.t) + 8), Y(Math.max(-20, b)) - 8, b < 0 ? `${N(b)} %: no existe` : `${N(b)} %`, b < 0 ? 's tf' : 's ta', 'start');
  };
  // Lo que viene: los ejes de una gráfica de datos son dominio y rango.
  const ejesDatos = (v, K) => {
    const X = i => 90 + i * 50, Y = y => 176 - y * 4;
    let h = K.l(46, 176, 320, 176, 'lm gr') + K.l(46, 176, 46, 24, 'lm');
    [12, 25, 31, 18, 9].forEach((y, i) => { h += K.r(X(i) - 16, Y(y), 32, 176 - Y(y), 'fa', 2) + K.t(X(i), 192, ['lun', 'mar', 'mié', 'jue', 'vie'][i], 's tm'); });
    h += K.f(v.x, K.r(X(0) - 20, 198, X(4) - X(0) + 40, 6, 'fo', 3) + K.t(X(2), 216, 'dominio: qué se midió', 's to'));
    return h + K.f(v.y, K.r(30, Y(31), 6, Y(9) - Y(31), 'fg', 3) + K.t(54, Y(31) - 8, 'rango: de 9 a 31', 's tg', 'start'));
  };
  xpCambia('icf-ma-curvas-4', {
    '^': { ...xpHaz('dibujo', 'Viene de la parábola: y = (x − 3)² − 2 abre hacia arriba. Arrastra el piso hasta la altura más baja que alcanza la curva: ahí empieza su rango.', { dib: piso, v: { k: 2 }, metas: { k: -2 }, alto: 226,
      manijas: [{ k: 'k', min: -4, max: 4, paso: 1, cara: 'v', en: v => [300, 170 - v.k * 12], de: (x, y) => (170 - y) / 12 }],
      lee: v => `piso en $${N(v.k)}$`, dice: () => 'El punto más bajo de una parábola que abre hacia arriba es su vértice.' }, 'El rango de una parábola empieza en la altura de su vértice.'), conecta: 'icf-ma-curvas-1' },
    'La regla es «el doble menos uno»': xpHaz('dibujo', 'La regla es «el triple más dos». Sube los puntos de las entradas 1 y 3 a la salida que les toca.', { dib: triple, v: { a: 8, b: 8 }, metas: { a: 5, b: 11 }, alto: 214,
      manijas: [{ k: 'a', min: 0, max: 14, paso: 1, cara: 'v', en: v => [115, 190 - v.a * 11], de: (x, y) => (190 - y) / 11 }, { k: 'b', min: 0, max: 14, paso: 1, cara: 'v', en: v => [225, 190 - v.b * 11], de: (x, y) => (190 - y) / 11 }],
      lee: v => `entra 1, sale $${v.a}$ · entra 3, sale $${v.b}$`, dice: () => 'Primero por tres y después más dos.' }, 'A cada entrada le toca una sola salida: $3 \\cdot 1 + 2 = 5$ y $3 \\cdot 3 + 2 = 11$.'),
    'Subraya el valor que **no** puede entrar': xpHaz('dibujo', 'En y = 12 ÷ (x − 3) hay una entrada que no se puede usar. Corre la ficha hasta ella: ahí la máquina no da nada.', { dib: hueco, v: { h: 0 }, metas: { h: 3 }, alto: 184,
      manijas: [{ k: 'h', min: -3, max: 7, paso: 1, cara: 'h', en: v => [40 + (v.h + 3) * 26, 150], de: x => (x - 40) / 26 - 3 }],
      lee: v => `x = $${N(v.h)}$`, dice: () => 'Abajo no puede quedar 0.' }, 'Con $x = 3$ se dividiría entre 0: el 3 queda fuera del dominio.'),
    'y = 3x + 12. Pon': xpHaz('dibujo', 'y = 2x − 6. Arrastra el punto del eje y y el del eje x a donde la recta corta cada eje. La recta se arma con ellos.', { dib: cortes, v: { cy: 2, cx: -1 }, metas: { cy: -6, cx: 3 }, alto: 220,
      manijas: [{ k: 'cy', min: -8, max: 4, paso: 1, cara: 'v', en: v => [120, 110 - v.cy * 12], de: (x, y) => (110 - y) / 12 }, { k: 'cx', min: -2, max: 6, paso: 1, cara: 'h', en: v => [120 + v.cx * 25, 110], de: x => (x - 120) / 25 }],
      lee: v => `corte y: $${N(v.cy)}$ · corte x: $${N(v.cx)}$`, dice: () => 'En el eje y, x vale 0; en el eje x, y vale 0.' }, 'Con $x = 0$, $y = -6$; con $y = 0$, $2x = 6$ y $x = 3$.'),
    'Un celular tiene 80 %': xpHaz('dibujo', 'Un parlante tiene 90 % de batería y gasta 6 % por hora. Arrastra el final de la línea hasta cuando se agota: ahí termina el dominio.', { dib: bateria, v: { t: 5 }, metas: { t: 15 }, alto: 214,
      manijas: [{ k: 't', min: 1, max: 24, paso: 1, cara: 'h', en: v => [40 + v.t * 11, 180 - Math.max(-20, 90 - 6 * v.t) * 1.5], de: x => (x - 40) / 11 }],
      lee: v => `$90 - 6 \\cdot ${v.t} = ${N(90 - 6 * v.t)}$`, dice: () => 'Después de 0 % la fórmula ya no tiene sentido.' }, '$90 \\div 6 = 15$ h: dominio de 0 a 15 y rango de 0 a 90.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: en una gráfica de datos, el eje x dice qué se midió y el eje y cuánto salió. Leerla es leer su dominio y su rango.', { dib: ejesDatos, v: { x: 0, y: 0 }, alto: 222 }, [
      ['Una gráfica de barras: visitas a una biblioteca de lunes a viernes.', {}],
      ['Lo que hay en el eje horizontal es lo que se midió: el dominio.', { x: 1 }],
      ['Las alturas que aparecen son las salidas: el rango, de nueve a treinta y uno.', { y: 1 }],
      ['Con eso ya sabes leer cualquier gráfica de datos.', {}],
    ], 'En una gráfica de datos, el eje horizontal es el dominio y las alturas, el rango.'), prepara: 'icf-ma-frecuencias-1' },
  });
}
;
//#archivo js/explora-ma-frecuencias.js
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
