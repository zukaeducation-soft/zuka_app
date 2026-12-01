// Preuniversitario · pu-ct-4 «Cuentas con decimales» (Explora muy detallada, spec 2026-12-01-lecciones-detalladas): décimos y
// centésimos, comparar, alinear el punto, multiplicar, dividir y estimar, para quien casi no sabe nada. Los ejemplos no son los de
// los ejercicios.
{
  const R = Math.round, rango = n => Array.from({ length: Math.max(0, R(n)) }, (_, i) => i), N = x => String(R(x * 100) / 100);
  // Una barra que vale 1, partida en 10: v.k décimos pintados.
  const barra = (v, K) => {
    const k = R(v.k);
    return K.t(170, 24, v.t || '', 'ta') + rango(10).map(i => K.r(20 + i * 30, 46, 28, 46, i < k ? 'fa' : 'fc', 4)).join('') + K.t(20, 112, '0', 's tm') + K.t(320, 112, '1', 's tm') + K.t(170, 146, v.r || '', 'B') + K.t(170, 176, v.n || '', 's tg');
  };
  // Cuadro de 100 casillas (1 entero): v.a columnas y v.b filas marcadas; la zona común es la que cuenta.
  const cien = (v, K) => {
    const a = R(v.a), b = R(v.b), S = 13, x0 = 105, y0 = 34;
    let h = K.t(170, 20, v.t || '', 'ta');
    for (let f = 0; f < 10; f++) for (let c = 0; c < 10; c++) h += K.r(x0 + c * S, y0 + f * S, S - 2, S - 2, c < a && f < b ? 'fo' : c < a || f < b ? 'fa' : 'fc', 2);
    return h + K.t(170, 188, v.r || '', 'b') + K.t(40, 100, v.n || '', 's tg');
  };
  // Cuenta en vertical con el punto alineado: tres renglones de texto con el punto en la columna x = 190.
  const vert = (v, K) => {
    const col = (s, y, cls) => (s ? String(s).split('').map((c, i) => K.t(190 + (i - String(s).indexOf('.')) * 22, y, c, cls)).join('') : '');
    return K.t(170, 20, v.t || '', 'ta') + col(v.a, 62, 'B') + col(v.b, 98, 'B') + K.t(86, 98, v.s || '', 'b') + K.l(76, 112, 280, 112) + col(v.c, 144, 'B to') + K.f(v.g, K.r(179, 40, 22, 118, 'fn', 8)) + K.t(170, 184, v.n || '', 's tg');
  };
  const frase = (v, K) => K.t(170, 28, v.t || '', 'ta') + K.t(170, 76, v.a || '', 'B') + K.t(170, 116, v.b || '', 'b tg') + K.t(170, 150, v.c || '', 'b to') + K.l(40, 164, 300, 164, 'lm') + K.t(170, 186, v.n || '', 's tm');
  // Rectángulo de 3.5 × 1.2 en cuatro bloques; v.k = cuántos ya se calcularon.
  const bloques = (v, K) => {
    const B = [[40, 40, 190, 96], [232, 40, 60, 96], [40, 138, 190, 48], [232, 138, 60, 48]], t = ['3 × 1', '3 × 0.2', '0.5 × 1', '0.5 × 0.2'], p = ['3', '0.6', '0.5', '0.1'];
    let h = K.t(135, 28, '1', 's') + K.t(262, 28, '0.2', 's') + K.t(30, 92, '3', 's', 'end') + K.t(30, 168, '0.5', 's', 'end') + K.t(170, 16, v.top || '', 'ta');
    B.forEach(([x, y, w, a], i) => { h += K.r(x, y, w, a, R(v.k) > i ? (i % 3 ? 'fg' : 'fa') : 'fc', 5) + K.t(x + w / 2, y + a / 2 - 4, t[i], 's') + K.f(R(v.k) - i, K.t(x + w / 2, y + a / 2 + 14, p[i])); });
    return h + K.t(170, 208, v.r || '', 'b tg');
  };
  const B0 = { k: 0, top: '3.5 × 1.2', r: '' };
  const V0 = { t: '', a: '', b: '', c: '', s: '', n: '', g: 0 };
  const F0 = { t: '', a: '', b: '', c: '', n: '' };

  xpLec('pu-ct-4', [
    ['Desde cero: partir la unidad',
      xpMira('dibujo', 'Empecemos desde cero. ¿Cómo escribimos algo **más pequeño que 1**? Partiendo la unidad.', { dib: barra, v: { k: 0, t: '', r: '', n: '' }, alto: 190 }, [
        ['Esta barra completa vale 1: un entero.', { k: 10, t: 'un entero', r: '1' }],
        ['La partimos en 10 pedazos iguales. Cada uno es una décima.', { k: 1, t: 'una décima', r: '0.1' }],
        ['El punto separa los enteros, a la izquierda, de los pedazos, a la derecha.', { t: 'el punto decimal', n: '0 enteros, 1 décima' }],
        ['Tres pedazos son tres décimas: 0.3.', { k: 3, t: 'tres décimas', r: '0.3' }],
        ['Cinco décimas son la mitad: 0.5.', { k: 5, t: 'la mitad', r: '0.5', n: '' }],
        ['Diez décimas completan de nuevo el entero, que se escribe 1 o también 1.0.', { k: 10, t: 'diez décimas', r: '1.0 = 1' }],
      ], 'La primera cifra después del punto cuenta décimas: pedazos de un entero partido en 10.'),
      xpHaz('dibujo', 'Pinta **0.7** de la barra.', {
        dib: (v, K) => barra({ k: v.k, t: 'pinta las décimas', r: N(v.k / 10), n: '' }, K), v: { k: 0 }, metas: { k: 7 }, alto: 240,
        manijas: [{ k: 'k', min: 0, max: 10, paso: 1, et: 'décimas pintadas' }], dice: v => `Van ${v.k} décimas.`, pista: 'La cifra después del punto dice cuántos pedazos.' },
        'Siete décimas son 0.7.'),
      xpMira('dibujo', 'Un decimal puede tener **enteros** delante: se juntan barras completas y pedazos.', { dib: frase, v: F0, alto: 195 }, [
        ['El número 2.4 se lee «dos unidades y cuatro décimas».', { t: 'cómo se lee', a: '2.4' }],
        ['Son dos barras completas y cuatro pedazos de otra.', { b: '1 + 1 + 0.4' }],
        ['El número 0.8 no llega a una barra: tiene 0 enteros.', { a: '0.8', b: 'menos de un entero' }],
        ['Un número sin punto, como 7, es lo mismo que 7.0.', { a: '7 = 7.0', b: 'el punto va al final' }],
        ['También se usa la coma en vez del punto; aquí usamos el punto.', { n: '2,4 es 2.4' }],
      ], 'Antes del punto van los enteros y después los pedazos; un entero es como terminar en .0.'),
      xpHaz('casillas', 'Escribe cada número con cifras.',
        { filas: [{ tex: '$\\text{tres enteros y dos décimas}$', r: '3.2' }, { tex: '$\\text{cero enteros y cinco décimas}$', r: '0.5' }], fichas: ['3.2', '0.5', '32', '5.0', '2.3'], pista: 'Antes del punto, los enteros; después, las décimas.' },
        '3.2 y 0.5.')],
    ['Centésimas y dinero',
      xpMira('dibujo', 'Cada décima se parte otra vez en 10: aparecen las **centésimas**.', { dib: cien, v: { a: 0, b: 10, t: '', r: '', n: '' }, alto: 200 }, [
        ['Este cuadro es 1 entero partido en 100 casillas.', { a: 10, t: 'un entero: 100 casillas', r: '1.00' }],
        ['Una columna completa son 10 casillas: una décima.', { a: 1, t: 'una columna', r: '0.1' }],
        ['Una sola casilla es una centésima: 0.01.', { a: 1, b: 1, t: 'una casilla', r: '0.01' }],
        ['Cuatro columnas son 0.4, o también 0.40.', { a: 4, b: 10, t: 'cuatro columnas', r: '0.4 = 0.40' }],
        ['En dinero escrito en miles, 0.25 mil son 250 pesos.', { a: 10, b: 0, t: 'en miles', r: '0.25 mil = 250' }],
      ], 'La segunda cifra cuenta centésimas, y un cero al final no cambia el valor.'),
      xpHaz('casillas', 'Escribe en pesos cada cantidad que está en miles.',
        { filas: [{ tex: '$\\text{3.2 mil}$', r: '3200' }, { tex: '$\\text{0.75 mil}$', r: '750' }], fichas: ['3200', '750', '320', '75', '32'], pista: 'Un mil son mil pesos: una décima de mil son cien pesos.' },
        '3.2 mil son 3200 pesos y 0.75 mil son 750 pesos.')],
    ['Comparar decimales',
      xpMira('dibujo', 'Para saber cuál es mayor se comparan **cifra por cifra**, desde la izquierda.', { dib: vert, v: V0, alto: 190 }, [
        ['¿Qué es más, 0.6 o 0.55? El más largo no siempre gana.', { t: '¿0.6 o 0.55?', a: '0.6', b: '0.55' }],
        ['Igualamos las cifras: 0.6 es lo mismo que 0.60.', { a: '0.60', n: 'agregamos un cero' }],
        ['Ahora se ve: 60 centésimas contra 55.', { n: '60 contra 55' }],
        ['Gana 0.60, así que 0.6 es mayor que 0.55.', { c: '0.60', n: '0.6 es mayor' }],
        ['También sirve mirar las décimas: 6 es más que 5.', { n: 'primero las décimas' }],
      ], 'Iguala la cantidad de cifras después del punto y compara como números enteros.'),
      xpHaz('casillas', 'Escribe el número **mayor** de cada pareja.',
        { filas: [{ tex: '$0.8 \\;\\text{o}\\; 0.79$', r: '0.8' }, { tex: '$1.04 \\;\\text{o}\\; 1.4$', r: '1.4' }], fichas: ['0.8', '0.79', '1.4', '1.04'], pista: 'Pon las dos con dos cifras después del punto.' },
        '0.80 es más que 0.79 y 1.40 más que 1.04.')],
    ['Paso a paso: sumar con el punto',
      xpMira('dibujo', 'Para sumar, **el punto va debajo del punto**. Así cada tamaño queda en su columna.', { dib: vert, v: V0, alto: 190 }, [
        ['Queremos sumar 5.3 y 2.45.', { t: '5.3 + 2.45', a: '5.3', b: '2.45', s: '+' }],
        ['Los puntos quedan en la misma columna.', { g: 1, n: 'punto debajo del punto' }],
        ['Donde falta una cifra se pone un cero: 5.30.', { a: '5.30', g: 0, n: 'completo con cero' }],
        ['Sumamos desde la derecha: 0 y 5 es 5; 3 y 4 es 7.', { n: 'centésimas y décimas' }],
        ['Los enteros: 5 y 2 es 7. El resultado es 7.75.', { c: '7.75', n: 'el punto baja en su columna' }],
      ], 'Se alinea el punto, se completa con ceros y se suma como siempre.'),
      xpHaz('casillas', 'Suma alineando el punto.',
        { filas: [{ tex: '$4.2 + 0.35$', r: '4.55' }, { tex: '$6 + 1.8$', r: '7.8' }], fichas: ['4.55', '7.8', '0.77', '1.86', '4.37'], pista: 'Un entero también lleva punto al final: seis es 6.0.' },
        '4.20 + 0.35 = 4.55 y 6.0 + 1.8 = 7.8.')],
    ['Restar y dar la devuelta',
      xpMira('dibujo', 'Restar es igual: puntos alineados y, si hace falta, **se presta**.', { dib: vert, v: V0, alto: 190 }, [
        ['Pagas con 10 mil algo de 6.4 mil.', { t: '10 − 6.4', a: '10.0', b: '6.4', s: '−' }],
        ['10 se escribe 10.0 para tener décimas.', { g: 1, n: 'mismas columnas' }],
        ['A 0 décimas no se le quitan 4: se presta un entero.', { g: 0, n: 'quedan 9 y 10 décimas' }],
        ['A las 10 décimas que prestamos les quitamos 4 y quedan 6 décimas.', { n: '10 − 4 = 6 décimas' }],
        ['Y 9 menos 6 es 3. La devuelta es 3.6 mil.', { c: '3.6', n: 'devuelta: 3.6 mil' }],
        ['Se entrega con piezas de 5, 1, 0.1 y 0.05 mil: primero la más grande.', { n: 'piezas: 5, 1, 0.1, 0.05' }],
      ], 'La devuelta es lo que pagas menos lo que vale, con los puntos alineados.'),
      xpHaz('casillas', 'Halla cada devuelta, en miles.',
        { filas: [{ tex: '$\\text{pagas 5, vale 3.7}$', r: '1.3' }, { tex: '$\\text{pagas 20, vale 12.25}$', r: '7.75' }], fichas: ['1.3', '7.75', '2.7', '8.25', '2.3'], pista: 'Escribe lo pagado con los mismos decimales y presta.' },
        '5.0 − 3.7 = 1.3 y 20.00 − 12.25 = 7.75.'),
      xpMira('dibujo', 'Ahora una suma de precios en la que además hay que **llevar** de las décimas a los enteros.', { dib: vert, v: V0, alto: 190 }, [
        ['Compramos algo de 2.3 mil y otra cosa de 4.85 mil.', { t: '2.3 + 4.85', a: '2.3', b: '4.85', s: '+' }],
        ['Igualamos cifras: 2.3 es 2.30.', { a: '2.30', g: 1, n: 'completo con cero' }],
        ['Centésimas: 0 y 5 es 5. Décimas: 3 y 8 es 11, llevo 1.', { g: 0, n: 'llevo una unidad' }],
        ['Enteros: 2 más 4 más la que llevé son 7.', { c: '7.15' }],
        ['En total son 7.15 mil, o sea 7 150 pesos.', { n: '7 150 pesos' }],
      ], 'Se puede llevar de las décimas a los enteros, igual que de las unidades a las decenas.')],
    ['Multiplicar décimas',
      xpMira('dibujo', '¿Cuánto es **0.5 × 0.6**? Es la zona donde se cruzan medio cuadro y seis décimas.', { dib: cien, v: { a: 0, b: 0, t: '', r: '', n: '' }, alto: 200 }, [
        ['Marcamos 6 columnas: 0.6 del cuadro.', { a: 6, t: '0.6', r: '0.6' }],
        ['Ahora 5 filas: 0.5 del cuadro.', { b: 5, t: '0.5 y 0.6' }],
        ['Lo común son 5 filas de 6 casillas: 30.', { t: 'zona común', r: '30 casillas' }],
        ['30 de 100 casillas son 0.30.', { r: '0.5 × 0.6 = 0.30' }],
        ['Regla: 5 × 6 = 30 y se ponen dos decimales, uno por cada factor.', { n: 'dos cifras' }],
      ], 'Multiplica sin puntos y pon tantos decimales como tengan los dos factores juntos.'),
      xpHaz('casillas', 'Multiplica y cuenta los decimales.',
        { filas: [{ tex: '$0.2 \\cdot 0.8$', r: '0.16' }, { tex: '$3 \\cdot 0.9$', r: '2.7' }], fichas: ['0.16', '2.7', '1.6', '0.27', '27'], pista: 'La primera lleva dos decimales y la segunda, uno.' },
        '2 · 8 = 16 con dos decimales; 3 · 9 = 27 con uno.')],
    ['Paso a paso: área por bloques',
      xpMira('dibujo', 'Para **3.5 × 1.2** se parte cada número en enteros y décimas.', { dib: bloques, v: B0, alto: 220 }, [
        ['3.5 es 3 y 0.5; 1.2 es 1 y 0.2.', {}],
        ['Primer bloque: 3 × 1 = 3.', { k: 1 }],
        ['Segundo: 3 × 0.2 son tres veces dos décimas: 0.6.', { k: 2 }],
        ['Tercero: 0.5 × 1 = 0.5, la mitad de 1.', { k: 3 }],
        ['Cuarto: la mitad de 0.2 es 0.1.', { k: 4 }],
        ['Sumamos los cuatro bloques, de a dos: 3 + 0.6 + 0.5 + 0.1 da 4.2.', { r: '3.5 × 1.2 = 4.2' }],
      ], 'Un producto con decimales también es la suma de sus cuatro bloques.'),
      xpHaz('fichas', 'Parte $2.5 \\cdot 1.4$ en bloques y suma.', {
        slots: [{ x: 62, y: 38, w: 88, et: '2 × 1' }, { x: 170, y: 38, w: 88, et: '2 × 0.4' }, { x: 278, y: 38, w: 88, et: '0.5 × 1' }, { x: 100, y: 108, w: 88, et: '0.5 × 0.4' }, { x: 240, y: 108, w: 88, et: 'total' }],
        fichas: ['2', '0.8', '0.5', '0.2', '3.5', '8', '2.9'], meta: ['2', '0.8', '0.5', '0.2', '3.5'], alto: 150, pista: 'Multiplicar por 0.5 es sacar la mitad; al final se juntan los cuatro.' },
        '2 + 0.8 + 0.5 + 0.2 = 3.5.')],
    ['Dividir y seguir repartiendo',
      xpMira('dibujo', 'Si algo no se reparte justo, lo que sobra se **cambia por décimas** y se sigue.', { dib: frase, v: F0, alto: 195 }, [
        ['Repartimos 15 mil entre 4 personas.', { t: 'repartir 15 entre 4', a: '15 ÷ 4' }],
        ['A cada una 3 enteros: se usan 12 y sobran 3.', { b: '3 y sobran 3' }],
        ['Los 3 enteros son 30 décimas: 7 por persona y sobran 2.', { b: '30 décimas: 7 cada una', n: 'sobran 2 décimas' }],
        ['Las 2 décimas son 20 centésimas: 5 por persona.', { b: '20 centésimas: 5', n: 'ya no sobra nada' }],
        ['Juntamos lo de cada persona: 3 enteros, 7 décimas y 5 centésimas, o sea 3.75 mil.', { c: '3.75' }],
      ], 'Cada vez que sobre algo, se vuelve diez veces más en piezas diez veces más pequeñas.'),
      xpHaz('casillas', 'Sigue repartiendo hasta que no sobre.',
        { filas: [{ tex: '$13 \\div 2$', r: '6.5' }, { tex: '$9 \\div 6$', r: '1.5' }], fichas: ['6.5', '1.5', '6', '1.3', '15'], pista: 'Lo que sobra se cambia por décimas y se vuelve a repartir.' },
        '13 ÷ 2 = 6.5 y 9 ÷ 6 = 1.5.')],
    ['Estimar dónde va el punto',
      xpMira('dibujo', 'Para ubicar el punto, **estima** con números redondos.', { dib: frase, v: F0, alto: 195 }, [
        ['2.9 × 5.2 tiene las cifras 1508. ¿Dónde va el punto?', { t: 'cifras: 1508', a: '2.9 × 5.2' }],
        ['2.9 es casi 3 y 5.2 es casi 5.', { b: '3 × 5 = 15' }],
        ['El resultado debe estar cerca de 15.', { n: 'cerca de 15' }],
        ['Si fuera 150.8 sería diez veces demasiado, y 1.508 sería diez veces muy poco.', { b: '150.8 es demasiado' }],
        ['Entonces el resultado es 15.08.', { c: '15.08', b: '3 × 5 = 15' }],
      ], 'La estimación dice el tamaño: el punto va donde el número queda de ese tamaño.'),
      xpHaz('casillas', 'Ubica cada punto estimando.',
        { filas: [{ tex: '$7.8 \\cdot 2.1 \\;(1638)$', r: '16.38' }, { tex: '$41.5 \\div 5 \\;(83)$', r: '8.3' }], fichas: ['16.38', '8.3', '1.638', '83', '163.8'], pista: 'Ocho por dos ronda dieciséis; cuarenta entre cinco ronda ocho.' },
        '16.38 y 8.3 tienen el tamaño esperado.'),
      xpMira('dibujo', 'Un apoyo: multiplicar o dividir por **10** solo corre el punto.', { dib: frase, v: F0, alto: 195 }, [
        ['3.47 × 10 corre el punto un puesto a la derecha.', { t: 'por 10', a: '3.47 × 10', b: '34.7' }],
        ['Por 100 son dos puestos: 347.', { t: 'por 100', a: '3.47 × 100', b: '347' }],
        ['Dividir entre 10 lo corre un puesto a la izquierda.', { t: 'entre 10', a: '52 ÷ 10', b: '5.2' }],
        ['Entre 100 son dos puestos: 0.52.', { t: 'entre 100', a: '52 ÷ 100', b: '0.52' }],
        ['El número crece al multiplicar y se achica al dividir por 10.', { n: 'revisa el sentido' }],
      ], 'Por 10 el punto se corre un puesto a la derecha; entre 10, uno a la izquierda.')],
    ['Errores que quitan puntos',
      xpMira('dibujo', 'Antes del problema, los **tres errores** más comunes. Míralos para no caer.', {
        dib: (v, K) => {
          const fila = (y, mal, bien, f) => K.f(f, K.r(14, y - 22, 150, 34, 'ff', 8) + K.t(89, y, mal) + K.l(26, y - 5, 152, y - 5, 'lf') + K.r(176, y - 22, 150, 34, 'fo', 8) + K.t(251, y, bien));
          return K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(60, v.m1, v.b1, v.f1) + fila(112, v.m2, v.b2, v.f2) + fila(164, v.m3, v.b3, v.f3);
        }, v: { m1: '2.5 + 1.35 = 1.60', b1: '2.5 + 1.35 = 3.85', f1: 0, m2: '0.4 × 0.2 = 0.8', b2: '0.4 × 0.2 = 0.08', f2: 0, m3: '0.4 < 0.12', b3: '0.4 > 0.12', f3: 0 }, alto: 190 }, [
        ['Error 1: alinear el final en vez del punto.', { f1: 1 }],
        ['Con punto debajo de punto sale 3.85.', {}],
        ['Error 2: perder un decimal al multiplicar.', { f2: 1 }],
        ['Son dos decimales en total: 0.08.', {}],
        ['Error 3: creer que 0.12 es mayor por ser más largo.', { f3: 1 }],
        ['40 centésimas son más que 12.', {}],
      ], 'Alinea el punto, cuenta decimales y compara con la misma cantidad de cifras.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$1.5 + 0.25$', r: '1.75' }, { tex: '$0.3 \\cdot 0.3$', r: '0.09' }, { tex: '$8 \\div 5$', r: '1.6' }], fichas: ['1.75', '0.09', '1.6', '0.4', '0.9', '1.3'], pista: 'Alinea, cuenta decimales y sigue repartiendo lo que sobre.' },
        '1.75, 0.09 y 1.6.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Tres amigos pagan en partes iguales algo de 7.5 mil, y uno entrega 4 mil. Pon lo que pone cada uno y lo que le devuelven a él.', {
        slots: [{ x: 90, y: 58, w: 110, et: 'cada uno' }, { x: 250, y: 58, w: 110, et: 'le devuelven' }], fichas: ['2.5', '1.5', '3.5', '0.5', '22.5'], meta: ['2.5', '1.5'], alto: 106, pista: 'Reparte primero los enteros y luego lo que sobre en décimas; la devuelta es lo que entregó menos su parte.' },
        '7.5 ÷ 3 = 2.5 y 4 − 2.5 = 1.5.')],
  ], 'Punto debajo de punto, decimales contados, lo que sobra se reparte y siempre se estima el tamaño.');

  xpDetalla('pu-ct-4', {
    practica: {
      'Comparar decimales': ['ct-compara-decimales'],
      'Paso a paso: sumar con el punto': ['ct-alinea-puntos'],
      'Restar y dar la devuelta': ['ct-devuelta-monedas'],
      'Paso a paso: área por bloques': ['ct-area-decimales'],
      'Dividir y seguir repartiendo': ['ct-reparte-decimales'],
      'Estimar dónde va el punto': ['ct-punto-estima', 'ct-lanza-decimal'],
      'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
  });
}
