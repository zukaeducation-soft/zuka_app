// Explicaciones del mundo ari-decimales de Aritmética (spec 2026-12-01-aritmetica-mundos): desde cero, dibujando. Los números
// con tres o más cifras decimales se pintan casilla por casilla (cifras), como en una tabla de posiciones.
{
  const R = Math.round;
  const cap = (K, y, t, cls = 'ta') => (t ? K.t(170, y, t, cls) : '');
  // Cifras en casillas, centradas en x: el punto es un círculo entre dos casillas.
  const cifras = (K, x, y, s, cls = 'fa', w = 28) => {
    const t = [...String(s)], largo = t.reduce((a, c) => a + (c === '.' ? 14 : w), 0);
    let px = x - largo / 2, h = '';
    for (const c of t) {
      if (c === '.') { h += K.c(px + 7, y + 4, 3.6, 'fk'); px += 14; } else { h += K.r(px + 2, y - 22, w - 4, 34, cls, 6) + K.t(px + w / 2, y + 1, c, 'b'); px += w; }
    }
    return h;
  };

  // ------------------------------------------------------------------------------------------------ 1 · posiciones
  // Una barra entera cortada en n partes, con t pintadas.
  const barra = (v, K) => {
    const n = Math.max(1, R(v.n)), t = R(v.t), W = 300 / n;
    let h = cap(K, 30, v.a);
    for (let i = 0; i < n; i++) h += K.r(20 + i * W, 50, W, 56, i < t ? 'fa' : 'fc', 3);
    return h + cap(K, 146, v.b, 'b tg');
  };
  // El cuadrado de 100: c cuadritos pintados, llenando columnas.
  const cuadro = (K, c, x0, y0, u) => {
    let h = '';
    for (let i = 0; i < 100; i++) {
      const col = Math.floor(i / 10), fila = i % 10, k = col * 10 + (9 - fila), on = k < c;
      h += K.r(x0 + col * u + 0.7, y0 + fila * u + 0.7, u - 1.4, u - 1.4, on ? (col < Math.floor(c / 10) ? 'fa' : 'fg') : 'fc', 2);
    }
    return h;
  };
  const cien = (v, K) => cuadro(K, R(v.c), 22, 14, 16) + K.t(260, 60, v.a || '', 'ta') + K.t(260, 100, v.b || '', 'b tg') + K.t(260, 140, v.n || '', 's tm');
  const pinta = (v, K) => cuadro(K, 10 * R(v.d) + R(v.c), 95, 8, 15) + K.t(48, 60, `${R(v.d)} col.`, 's ta') + K.t(48, 90, `${R(v.c)} sueltos`, 's tg');
  // Tabla de posiciones.
  const COL = [['unidades', 44], ['décimas', 128], ['centésimas', 208], ['milésimas', 288]];
  const tabla = (v, K) => {
    const d = [v.u, v.d, v.c, v.m].map(R), on = R(v.on);
    let h = cap(K, 24, v.a);
    COL.forEach(([t, x], i) => { h += K.t(x, 58, t, `s ${i === on ? 'tg' : 'tm'}`) + K.r(x - 24, 72, 48, 54, i === on ? 'fg' : 'fa', 8) + K.t(x, 108, d[i], 'B'); });
    return h + K.c(86, 118, 4.6, 'fk') + cap(K, 160, v.b, 's');
  };
  // Un tramo de recta partido en diez, con los extremos escritos.
  const tramo = (ini, fin) => (v, K) => {
    const k = R(v.k), X = j => 30 + j * 28;
    let h = cap(K, 26, v.a) + K.l(30, 90, 310, 90, 'gr');
    for (let j = 0; j <= 10; j++) h += K.l(X(j), j % 5 ? 83 : 78, X(j), j % 5 ? 97 : 102, j % 10 ? 'lm' : 'la');
    h += K.t(30, 124, ini, 'ta') + K.t(310, 124, fin, 'ta') + K.c(X(v.k), 90, 8, 'fG') + K.t(X(v.k), 66, `${k} ${k === 1 ? 'rayita' : 'rayitas'}`, 's tm');
    return h + cap(K, 160, v.b, 'b tg');
  };
  const zoom = (v, K) => {
    const X = j => 30 + j * 28;
    let h = K.t(170, 30, 'lleva el punto a 0.348', 'ta') + K.l(30, 96, 310, 96, 'gr');
    for (let j = 0; j <= 10; j++) h += K.l(X(j), 89, X(j), 103, 'lm');
    return h + K.t(46, 134, '0.340', 'ta') + K.t(294, 134, '0.350', 'ta');
  };
  // Dos barras para comparar (centésimas).
  const dos = (v, K) => {
    let h = '';
    [[v.x, v.a, 'fa', 40], [v.y, v.b, 'fg', 100]].forEach(([n, t, c, y]) => { h += K.t(38, y + 22, t || '', 'b') + K.r(76, y, 250, 32, 'fc', 4) + K.r(76, y, 2.5 * n, 32, c, 4) + K.t(76, y - 8, `${R(n)} centésimas`, 's tm', 'start'); });
    return h + cap(K, 168, v.r, 'b ta');
  };

  xpLec('ari-decimales-1', [
    ['Desde cero: partir un entero',
      xpMira('dibujo', 'Empecemos con una cosa **entera** y partámosla en pedazos iguales para hablar de las partes pequeñas.', { dib: barra, v: { n: 1, t: 0, a: '', b: '' }, alto: 170 }, [
        ['Un entero es una cosa completa: una panela, un metro, un litro.', { n: 1, a: '1 entero' }],
        ['La partimos en 10 pedazos, todos del mismo tamaño.', { n: 10, a: '10 partes iguales' }],
        ['Un solo pedazo es una de diez partes: se llama una **décima**.', { t: 1, a: 'una décima', b: '0.1' }],
        ['Tres pedazos son tres décimas, y se escriben 0.3.', { t: 3, a: 'tres décimas', b: '0.3' }],
        ['El 0 dice que no hay enteros completos; el **punto** separa enteros y partes.', { a: '0 enteros y 3 partes', b: '0.3' }],
        ['Diez décimas juntas vuelven a formar 1 entero.', { t: 10, a: 'diez décimas', b: '1' }],
      ], 'Una décima es una de las 10 partes iguales de un entero: 0.1.'),
      xpHaz('casillas', 'Una arepa grande se partió en **10** pedazos iguales. Escribe como decimal lo que come cada persona.',
        { filas: [{ tex: '$7 \\text{ pedazos}$', r: '0.7' }, { tex: '$2 \\text{ pedazos}$', r: '0.2' }], fichas: ['0.7', '0.2', '7.0', '0.07', '2.10'], pista: 'Cada pedazo es una décima: va justo después del punto.' },
        'La cifra que va justo después del punto cuenta décimas.')],
    ['Centésimas: cortar otra vez',
      xpMira('dibujo', 'Si cada décima se parte otra vez en 10, aparecen pedazos más pequeños: las **centésimas**.', { dib: cien, v: { c: 0, a: '', b: '', n: '' }, alto: 190 }, [
        ['Ahora el entero es un cuadrado, partido en 10 columnas iguales.', { c: 0, a: '1 entero' }],
        ['Cada columna es una décima. Pintamos 2 columnas: 0.2.', { c: 20, a: '2 columnas', b: '0.2' }],
        ['Cada columna tiene 10 cuadritos: en total hay 100 cuadritos iguales.', { c: 20, n: '100 cuadritos en total' }],
        ['Un cuadrito solo es una **centésima**: 0.01.', { c: 1, a: '1 cuadrito', b: '0.01' }],
        ['Con 5 columnas y 8 cuadritos hay 58 cuadritos: 0.58.', { c: 58, a: '5 col. y 8 sueltos', b: '0.58' }],
        ['0.58 se lee «cincuenta y ocho centésimas»: 5 décimas y 8 centésimas.', { c: 58, n: '5 décimas y 8 centésimas' }],
        ['Y diez cuadritos llenan una columna: diez centésimas forman una décima.', { c: 10, a: '10 cuadritos', b: '0.10', n: 'igual que una columna' }],
      ], 'La segunda cifra después del punto cuenta centésimas: cuadritos de 100.'),
      xpHaz('dibujo', 'Pinta **0.52** con las perillas de columnas y de cuadritos sueltos.',
        { dib: pinta, v: { d: 0, c: 0 }, alto: 262, manijas: [{ k: 'd', min: 0, max: 9, paso: 1, et: 'columnas' }, { k: 'c', min: 0, max: 9, paso: 1, et: 'sueltos' }], metas: { d: 5, c: 2 }, pista: 'Mira qué cifra de 0.52 cuenta columnas y cuál cuenta cuadritos.' },
        '0.52 son 5 décimas y 2 centésimas: 52 cuadritos.')],
    ['La tabla de posiciones',
      xpMira('dibujo', 'Cada casilla después del punto vale la décima parte de la anterior. La tercera es la de las **milésimas**.', { dib: tabla, v: { u: 0, d: 0, c: 0, m: 0, on: -1, a: '', b: '' }, alto: 180 }, [
        ['Cada cifra de un número tiene su casilla, y cada casilla tiene nombre.', { a: 'la tabla de posiciones' }],
        ['Ponemos 2 en las unidades: son 2 enteros.', { u: 2, on: 0, a: '2 enteros' }],
        ['Después del punto va la casilla de las décimas: ponemos 3.', { d: 3, on: 1, a: '3 décimas' }],
        ['En las centésimas va un 0: no hay ninguna, pero la casilla se guarda.', { c: 0, on: 2, a: '0 centésimas' }],
        ['Una centésima partida en 10 da **milésimas**. Aquí hay 6.', { m: 6, on: 3, a: '6 milésimas' }],
        ['El número es 2 punto 306: dos enteros y trescientas seis milésimas.', { on: -1, a: 'se lee todo junto', b: 'dos enteros, 306 milésimas' }],
      ], 'Décimas, centésimas y milésimas ocupan la primera, segunda y tercera casilla después del punto.'),
      xpHaz('casillas', 'En el número **5.041**, ¿qué cifra está en cada casilla?',
        { filas: [{ tex: '$\\text{décimas}$', r: '0' }, { tex: '$\\text{centésimas}$', r: '4' }, { tex: '$\\text{milésimas}$', r: '1' }], fichas: ['0', '4', '1', '5'], pista: 'Cuenta las casillas desde el punto hacia la derecha.' },
        'Se cuenta desde el punto: primero décimas, luego centésimas y luego milésimas.')],
    ['Medir con decimales',
      xpMira('dibujo', 'Las reglas y las pesas usan decimales todo el tiempo. Mira un pedazo de una **regla**.', { dib: tramo('2 cm', '3 cm'), v: { k: 0, a: '', b: '' }, alto: 180 }, [
        ['Entre 2 cm y 3 cm hay 10 rayitas, todas igual de separadas.', { a: 'un centímetro partido en 10' }],
        ['Cada rayita es una décima de centímetro: eso es un **milímetro**.', { k: 1, b: '2.1 cm' }],
        ['Cuatro rayitas después del 2 marcan 2.4 centímetros.', { k: 4, b: '2.4 cm' }],
        ['En la mitad, cinco rayitas: 2.5 centímetros, es decir, dos y medio.', { k: 5, b: '2.5 cm' }],
        ['Un clip va de 2 a 2.9 cm: su largo es final menos comienzo, 0.9 cm.', { k: 9, b: '2.9 − 2.0 = 0.9 cm' }],
        ['Si hay que ser más fino, un tramo se vuelve a partir en 10: es hacer zoom.', { b: 'zoom: otra vez en 10 partes' }],
      ], 'El largo de un objeto es donde termina menos donde empieza, aunque no empiece en 0.'),
      xpHaz('dibujo', 'Entre **0.340** y **0.350** hay 10 rayitas de una milésima. Arrastra el punto hasta **0.348**.',
        { dib: zoom, v: { k: 0 }, alto: 160, manijas: [{ k: 'k', min: 0, max: 10, paso: 1, en: v => [30 + v.k * 28, 96], de: x => (x - 30) / 28 }], metas: { k: 8 }, pista: 'Cuenta rayitas desde 0.340: cada una suma una milésima.' },
        'Desde 0.340, ocho milésimas más dan 0.348.'),
      xpHaz('casillas', 'Un lápiz empieza en **1.2 cm** y termina en **8.7 cm** de la regla. ¿Cuánto mide?',
        { filas: [{ tex: '$\\text{largo}$', r: '7.5 cm' }], fichas: ['7.5 cm', '8.7 cm', '9.9 cm', '6.5 cm'], pista: 'El largo es lo que hay entre las dos marcas.' },
        '8.7 − 1.2 = 7.5 cm.')],
    ['Cuál es mayor',
      xpMira('dibujo', '¿Qué es más: **0.4** o **0.35**? Para no equivocarse, se igualan las cifras después del punto.', { dib: dos, v: { x: 0, y: 0, a: '', b: '', r: '' }, alto: 180 }, [
        ['Parece que 35 le gana a 4, pero son pedazos de distinto tamaño.', { x: 40, y: 35, a: '0.4', b: '0.35' }],
        ['Un cero al final no cambia el valor: 0.4 es lo mismo que 0.40.', { a: '0.40' }],
        ['Ahora comparamos 40 centésimas contra 35 centésimas.', { r: '40 contra 35' }],
        ['La barra de 0.40 es más larga. El signo > dice «mayor que».', { r: '0.40 > 0.35' }],
        ['El signo < dice «menor que»: la punta siempre mira al menor.', { r: '0.35 < 0.40' }],
        ['0.40 y 0.4 miden exactamente igual: aquí va el signo igual.', { y: 40, b: '0.4', r: '0.40 = 0.4' }],
      ], 'Para comparar, completa con ceros hasta tener las mismas cifras después del punto.'),
      xpHaz('casillas', 'Pon el número **mayor** de cada pareja.',
        { filas: [{ tex: '$0.8 \\text{ o } 0.79$', r: '0.8' }, { tex: '$0.28 \\text{ o } 0.3$', r: '0.3' }], fichas: ['0.79', '0.8', '0.28', '0.3'], pista: 'Escribe los dos con dos cifras después del punto antes de comparar.' },
        '0.80 gana a 0.79 y 0.30 gana a 0.28.')],
    ['Redondear',
      xpMira('dibujo', '**Redondear** es cambiar un número por otro más corto que le quede cerca. Sirve para hacerse una idea.', { dib: tramo('1.6', '1.7'), v: { k: 0, a: '', b: '' }, alto: 180 }, [
        ['Redondeemos a las décimas: el resultado tendrá una sola cifra decimal.', { a: 'redondear a las décimas' }],
        ['1.63 está entre 1.6 y 1.7, tres rayitas después de 1.6.', { k: 3, b: '1.63' }],
        ['Está a 3 rayitas de 1.6 y a 7 de 1.7: gana 1.6.', { b: '1.63 ≈ 1.6' }],
        ['El signo ≈ significa «aproximadamente». Con 1.68 gana 1.7.', { k: 8, b: '1.68 ≈ 1.7' }],
        ['Justo en la mitad, como 1.65, la costumbre es subir: 1.7.', { k: 5, b: '1.65 ≈ 1.7' }],
        ['Para decidir basta mirar la cifra que sigue: de 5 en adelante se sube.', { b: 'mira la cifra que sigue' }],
        ['Para redondear a las centésimas se hace igual, mirando las milésimas.', { b: 'igual con las centésimas' }],
      ], 'Se escoge la marca más cercana; justo en la mitad se sube.'),
      xpHaz('casillas', 'Redondea cada número **a las décimas**.',
        { filas: [{ tex: '$5.21$', r: '5.2' }, { tex: '$5.29$', r: '5.3' }], fichas: ['5.2', '5.3', '5.0', '6.0'], pista: 'Mira las centésimas: dicen si el número está más cerca de la marca de abajo o de la de arriba.' },
        '5.21 está pegado a 5.2 y 5.29 a 5.3.')],
    ['Errores comunes',
      xpMira('dibujo', 'Estos tres tropiezos le pasan a casi todo el mundo. Míralos con las barras para no repetirlos.', { dib: dos, v: { x: 0, y: 0, a: '', b: '', r: '' }, alto: 180 }, [
        ['Error uno: creer que un número con más cifras siempre es más grande.', { x: 50, y: 45, a: '0.5', b: '0.45' }],
        ['0.45 tiene más cifras, pero son 45 centésimas contra 50.', { r: '0.5 > 0.45' }],
        ['Error dos: confundir 0.05 con 0.5. El cero de en medio cambia todo.', { y: 5, b: '0.05', r: '' }],
        ['0.5 son 50 centésimas y 0.05 son 5: uno es diez veces el otro.', { r: '0.5 es 10 veces 0.05' }],
        ['Error tres: leer 0.7 como siete centésimas, cuando son siete décimas.', { x: 70, y: 7, a: '0.7', b: '0.07', r: '0.7 > 0.07' }],
        ['Truco seguro: completa con un cero y compara 70 centésimas contra 7.', { a: '0.70', r: '0.70 > 0.07' }],
      ], 'La posición manda: la misma cifra vale diez veces menos en cada casilla a la derecha.'),
      xpHaz('casillas', '¿Cuántas **centésimas** es cada número?',
        { filas: [{ tex: '$0.09$', r: '9' }, { tex: '$0.9$', r: '90' }, { tex: '$1.09$', r: '109' }], fichas: ['9', '90', '109', '900', '19'], pista: 'Escribe cada número con dos cifras después del punto; un entero son 100 centésimas.' },
        '0.09 son 9, 0.9 son 90 y 1.09 son 109 centésimas.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En una carrera de 100 metros gana quien tarde **menos**. Ana: **12.4 s**, Beto: **12.39 s** y Caro: **12.5 s**. Pon el orden de llegada.',
        { filas: [{ tex: '$\\text{Primero}$', r: 'Beto' }, { tex: '$\\text{Segundo}$', r: 'Ana' }, { tex: '$\\text{Tercero}$', r: 'Caro' }], fichas: ['Ana', 'Beto', 'Caro'], pista: 'Completa con ceros hasta que los tres tiempos tengan dos cifras decimales.' },
        '12.39 < 12.40 < 12.50: llegan Beto, Ana y Caro.')],
  ], 'Después del punto vienen décimas, centésimas y milésimas; para comparar o redondear, mira la posición.');

  // ------------------------------------------------------------------------------------------------ 2 · sumar y restar
  const plata = (v, K) => {
    let h = cap(K, 28, v.a, 'b ta');
    for (let i = 0; i < R(v.b); i++) h += K.r(30 + i * 62, 50, 52, 32, 'fa', 5) + K.t(56 + i * 62, 71, '1', 'b');
    for (let i = 0; i < R(v.m); i++) h += K.c(40 + i * 32, 120, 13, 'fg') + K.t(40 + i * 32, 125, '0.1', 's');
    return h + cap(K, 164, v.r, 's tm');
  };
  // Dos números en columna. s corre el de abajo, z escribe los ceros, n cifras del resultado, col columna marcada.
  const columnas = (a, b, op, res) => (v, K) => {
    const X = j => 170 + j * 36, dec = s => (s.split('.')[1] || '').length;
    const fila = (s, y, corre, cls) => {
      const punto = s.indexOf('.');
      return [...s].map((c, i) => (c === '.' ? K.c(X(i - punto) + corre, y + 2, 4, 'fk') : K.t(X(i - punto) + corre, y, c, `b ${cls}`))).join('');
    };
    const col = R(v.col), D = 2, pos = [2, 1, -1, -2];   // centésimas, décimas, unidades, decenas
    let h = cap(K, 20, v.a, 's ta');
    if (col >= 0) h += K.r(X(pos[col]) - 15, 34, 30, 126, 'fg', 8);
    h += fila(a, 60, 0, '') + fila(b, 96, 36 * v.s, '') + K.t(48, 96, op, 'B ta') + K.l(30, 112, 310, 112, 'gr');
    if (v.z > 0.5) for (const [s, y] of [[a, 60], [b, 96]]) for (let j = dec(s) + 1; j <= D; j++) h += K.t(X(j), y, '0', 'b tm');
    const n = R(v.n), cif = res.replace('.', ''), punto = res.indexOf('.');
    [...cif].forEach((c, i) => { const desde = cif.length - 1 - i, j = i < punto ? i - punto : i - punto + 1; if (desde < n) h += K.t(X(j), 144, c, 'b to'); });
    if (n > 0) h += K.c(X(0), 146, 4, 'fk');
    return h + cap(K, 182, v.b, 's tm');
  };
  const vuelta = (v, K) => {
    const X = t => 30 + (t - 40) * 4.6, y = 104, p = R(v.p);
    let h = cap(K, 26, v.a, 'b ta') + K.l(20, y, 322, y, 'gr');
    for (let t = 40; t <= 100; t += 10) h += K.l(X(t), y - 7, X(t), y + 7, 'lm') + K.t(X(t), y + 26, t / 10, 's tm');
    h += K.c(X(42), y, 6, 'fA') + K.c(X(100), y, 6, 'fG') + K.t(X(42), y - 14, '4.2', 's ta') + K.t(X(100) - 4, y - 14, 'billete', 's tg');
    if (v.p > 42) h += K.l(X(42), y - 40, X(Math.min(50, v.p)), y - 40, 'la gr');
    if (v.p > 50) h += K.l(X(50), y - 40, X(v.p), y - 40, 'lg gr');
    return h + K.c(X(v.p), y - 40, 6, p >= 100 ? 'fo' : 'fa') + cap(K, 162, v.b, 's tm');
  };
  const compra = (v, K) => {
    const X = s => 20 + Math.min(1100, s) * 0.27;
    let h = cap(K, 30, v.a, 'ta') + K.r(20, 56, 270, 40, 'fc', 6) + (v.s > 0 ? K.r(20, 56, X(v.s) - 20, 40, v.s > 1000 ? 'ff' : 'fa', 6) : '');
    h += K.l(X(1000), 48, X(1000), 106, 'lg gr d') + K.t(X(1000) - 4, 124, 'tienes 10', 's tg') + K.t(20, 124, '0', 's tm');
    return h + cap(K, 160, v.b, 'b');
  };

  xpLec('ari-decimales-2', [
    ['Desde cero: juntar plata',
      xpMira('dibujo', 'Sumar es **juntar** y restar es **quitar**. Con billetes de mil y monedas de cien se ve muy fácil.', { dib: plata, v: { b: 0, m: 0, a: '', r: '' }, alto: 176 }, [
        ['Un billete de mil pesos va a ser nuestro entero: vale 1.', { b: 1, a: '1 mil' }],
        ['Una moneda de cien es la décima parte de mil: vale 0.1.', { b: 0, m: 1, a: '0.1 mil' }],
        ['Dos billetes y 3 monedas son 2.3 mil pesos.', { b: 2, m: 3, a: '2.3 mil' }],
        ['Llegan 1 billete y 4 monedas más: eso es 1.4 mil.', { b: 3, m: 7, a: '2.3 + 1.4' }],
        ['Billetes con billetes y monedas con monedas: quedan 3.7 mil.', { a: '2.3 + 1.4 = 3.7', r: 'cada cosa con las de su tamaño' }],
        ['Si ahora gastas 2 monedas, quedan 3.5 mil: eso es restar.', { m: 5, a: '3.7 − 0.2 = 3.5', r: 'quitar monedas' }],
      ], 'Solo se juntan o se quitan cantidades del mismo tamaño.'),
      xpHaz('casillas', 'Cada billete vale **1** y cada moneda, **0.1**. Haz las dos cuentas.',
        { filas: [{ tex: '$3.2 + 1.5$', r: '4.7' }, { tex: '$4.8 - 2.6$', r: '2.2' }], fichas: ['4.7', '2.2', '4.2', '2.7', '1.8'], pista: 'Opera por separado los enteros y las décimas.' },
        '3 + 1 y 2 + 5 dan 4.7; 4 − 2 y 8 − 6 dan 2.2.')],
    ['Punto debajo de punto',
      xpMira('dibujo', 'Cuando los números tienen distinta cantidad de cifras, la regla de oro es: **punto debajo de punto**.', { dib: columnas('12.4', '3.25', '+', '15.65'), v: { s: 0, z: 0, n: 0, col: -1, a: '', b: '' }, alto: 190 }, [
        ['Sumemos 12.4 y 3.25 escribiendo un número debajo del otro.', { a: '12.4 + 3.25' }],
        ['Los dos puntos quedan en la misma columna, uno debajo del otro.', { a: 'punto bajo punto' }],
        ['Así las décimas quedan bajo las décimas y las unidades bajo las unidades.', { col: 1, a: 'columna de las décimas' }],
        ['Donde falta una cifra se escribe 0: 12.4 es 12.40.', { z: 1, col: 0, a: 'se completa con 0' }],
        ['Se suma de derecha a izquierda: 0 más 5 da 5.', { n: 1, b: '0 + 5 = 5' }],
        ['Siguen décimas, unidades y decenas, con el punto en su columna: 15.65.', { n: 4, col: -1, b: 'resultado: 15.65' }],
        ['Revisa el tamaño: algo más de 12 más algo más de 3 anda cerca de 15.', { a: '¿tiene sentido?' }],
      ], 'Punto bajo punto, ceros donde falte y de derecha a izquierda.'),
      xpHaz('casillas', 'Imagina cada suma en columna, con los puntos alineados.',
        { filas: [{ tex: '$2.5 + 0.34$', r: '2.84' }, { tex: '$6 + 1.75$', r: '7.75' }], fichas: ['2.84', '7.75', '0.59', '1.81', '2.39'], pista: 'Un entero como 6 se escribe 6.00 para sumarlo.' },
        '2.50 + 0.34 = 2.84 y 6.00 + 1.75 = 7.75.')],
    ['Cuando hay que llevar',
      xpMira('dibujo', 'Si una columna pasa de **9**, diez de esos pedazos se cambian por uno de la columna de al lado.', { dib: columnas('4.68', '2.75', '+', '7.43'), v: { s: 0, z: 0, n: 0, col: -1, a: '', b: '' }, alto: 190 }, [
        ['Sumemos 4.68 y 2.75. Empezamos por las centésimas.', { col: 0, a: '4.68 + 2.75' }],
        ['8 y 5 centésimas son 13: escribimos 3 y llevamos 1 décima.', { n: 1, b: '13 centésimas: 3 y llevo 1' }],
        ['Décimas: 6 y 7 y la que llevamos son 14.', { col: 1, b: '6 + 7 + 1 = 14' }],
        ['Escribimos 4 y llevamos 1 entero a las unidades.', { n: 2, b: '14 décimas: 4 y llevo 1' }],
        ['Unidades: 4 y 2 y el que llevamos son 7.', { n: 3, col: 2, b: '4 + 2 + 1 = 7' }],
        ['Resultado 7.43. Cada «llevo uno» es cambiar diez pedazos por uno más grande.', { col: -1, b: 'resultado: 7.43' }],
        ['Si olvidas una llevada, el resultado queda corto: anótala encima de su columna.', { a: 'anota lo que llevas' }],
      ], 'Diez centésimas hacen una décima y diez décimas hacen un entero.'),
      xpHaz('casillas', 'Suma con cuidado lo que se lleva.',
        { filas: [{ tex: '$3.9 + 2.45$', r: '6.35' }, { tex: '$0.86 + 0.7$', r: '1.56' }], fichas: ['6.35', '1.56', '5.35', '0.93', '2.74'], pista: 'Completa con ceros y no olvides sumar lo que llevas en la columna siguiente.' },
        '3.90 + 2.45 = 6.35 y 0.86 + 0.70 = 1.56.')],
    ['Restar pidiendo prestado',
      xpMira('dibujo', 'Al restar pasa lo contrario: si no alcanza, se **pide prestado** a la columna de la izquierda.', { dib: columnas('5.2', '1.65', '−', '3.55'), v: { s: 0, z: 0, n: 0, col: -1, a: '', b: '' }, alto: 190 }, [
        ['Restemos 5.2 menos 1.65: punto con punto y 5.2 se vuelve 5.20.', { z: 1, a: '5.20 − 1.65' }],
        ['En las centésimas, a 0 no se le puede quitar 5.', { col: 0, b: '0 − 5 no alcanza' }],
        ['Una décima prestada son 10 centésimas: 10 menos 5 es 5.', { n: 1, b: '10 − 5 = 5' }],
        ['Quedó 1 décima y hay que quitar 6: se pide 1 entero.', { col: 1, b: '1 − 6 no alcanza' }],
        ['Con 11 décimas sí: 11 menos 6 es 5.', { n: 2, b: '11 − 6 = 5' }],
        ['En las unidades quedan 4, y 4 menos 1 es 3: da 3.55.', { n: 3, col: -1, b: 'resultado: 3.55' }],
        ['Comprobamos: 3.55 más 1.65 vuelve a dar 5.20, así que la resta está bien.', { b: '3.55 + 1.65 = 5.20' }],
      ], 'Para comprobar una resta, suma el resultado con lo que quitaste: debe dar el primero.'),
      xpHaz('casillas', 'Resta pidiendo prestado cuando haga falta.',
        { filas: [{ tex: '$7.4 - 3.8$', r: '3.6' }, { tex: '$6 - 2.25$', r: '3.75' }], fichas: ['3.6', '3.75', '4.4', '4.25', '3.25'], pista: 'Escribe 6 como 6.00. Comprueba cada resta sumando.' },
        '7.4 − 3.8 = 3.6 y 6.00 − 2.25 = 3.75.')],
    ['La vuelta en la tienda',
      xpMira('dibujo', 'La **vuelta** es lo que te devuelven. Se puede restar, o contar hacia arriba como hacen en la tienda.', { dib: vuelta, v: { p: 42, a: '', b: '' }, alto: 180 }, [
        ['Una compra vale 4.2 mil y pagas con un billete de 10 mil.', { a: 'precio 4.2 mil' }],
        ['La vuelta es la distancia entre el precio y el billete.', { a: 'contar hacia arriba' }],
        ['Primer salto: de 4.2 a 5 hay 0.8, ocho monedas de cien.', { p: 50, a: '+ 0.8' }],
        ['Segundo salto: de 5 a 10 hay 5 billetes de mil.', { p: 100, a: '+ 0.8 y + 5' }],
        ['Los dos saltos juntos son la vuelta: 5.8 mil.', { a: 'vuelta: 5.8 mil' }],
        ['Se comprueba: precio más vuelta debe dar lo que pagaste.', { a: '4.2 + 5.8 = 10', b: 'cuadra con el billete' }],
      ], 'Primero completa hasta el entero siguiente y luego cuenta los enteros hasta el billete.'),
      xpHaz('casillas', 'Una compra vale **13.5 mil** y pagas con **20 mil**. Cuenta hacia arriba.',
        { filas: [{ tex: '$\\text{de 13.5 a 14}$', r: '0.5' }, { tex: '$\\text{de 14 a 20}$', r: '6' }, { tex: '$\\text{vuelta}$', r: '6.5' }], fichas: ['0.5', '6', '6.5', '7.5', '5'], pista: 'Son dos saltos; la vuelta es la suma de los dos.' },
        '0.5 + 6 = 6.5 mil de vuelta.')],
    ['Estimar antes de pagar',
      xpMira('dibujo', '**Estimar** es calcular por encima con números redondos, para saber si la plata alcanza.', { dib: compra, v: { s: 0, a: '', b: '' }, alto: 176 }, [
        ['Tienes 10 mil pesos y vas a comprar tres cosas.', { a: 'la raya marca lo que tienes' }],
        ['Un pan de 2.9 mil: casi 3.', { s: 290, a: 'pan: 2.9' }],
        ['La leche vale 4.15: un poco más de 4.', { s: 705, a: 'leche: 4.15' }],
        ['El queso vale 3.1 y la barra se pasa de la raya.', { s: 1015, a: 'queso: 3.1' }],
        ['Redondeando daba 3, 4 y 3: justo 10. Pero la suma exacta es 10.15.', { b: '10.15 > 10' }],
        ['Cuando la estimación queda muy cerca del tope, hay que sumar exacto.', { a: 'no alcanza por 0.15' }],
        ['Así decides antes de llegar a la caja qué producto hay que dejar.', { a: 'decide antes de pagar' }],
      ], 'Estimar orienta rápido; cerca del límite decide la cuenta exacta.'),
      xpHaz('casillas', 'Tienes **12 mil**. Calcula el valor exacto de cada compra para saber cuál alcanza.',
        { filas: [{ tex: '$6.4 + 5.5$', r: '11.9' }, { tex: '$7.25 + 4.9$', r: '12.15' }], fichas: ['11.9', '12.15', '10.9', '12.9', '11.74'], pista: 'Punto bajo punto. Después compara cada total con 12.' },
        'La primera alcanza (11.9) y la segunda no (12.15).')],
    ['Errores comunes',
      xpMira('dibujo', 'El tropiezo más común es colocar los números como si no tuvieran punto. Mira lo que pasa.', { dib: columnas('3.4', '0.25', '+', '3.65'), v: { s: 0, z: 0, n: 0, col: -1, a: '', b: '' }, alto: 190 }, [
        ['Error uno: juntar las últimas cifras, como se hace con enteros.', { s: 1, a: 'mal puesto' }],
        ['Así las décimas de arriba caen sobre las centésimas de abajo.', { col: 0, b: 'columnas mezcladas' }],
        ['Mal puesto parece dar 0.59, pero 3.4 ya pasa de 3.', { col: -1, b: '0.59 no puede ser' }],
        ['Bien puesto, punto bajo punto y con su cero, da 3.65.', { s: 0, z: 1, n: 3, a: 'bien puesto', b: 'resultado: 3.65' }],
        ['Error dos: voltear una resta en una columna porque no alcanza. Se pide prestado.', { a: 'no se voltea la resta' }],
        ['Error tres: olvidar lo que se prestó o lo que se llevó. Márcalo siempre en el papel.', { a: 'marca los préstamos' }],
      ], 'Antes de aceptar un resultado, pregúntate si tiene un tamaño razonable.'),
      xpHaz('casillas', 'Estas cuentas se hicieron mal. Pon el resultado correcto.',
        { filas: [{ tex: '$1.5 + 0.35$', r: '1.85' }, { tex: '$4.3 - 1.18$', r: '3.12' }], fichas: ['1.85', '3.12', '0.5', '3.28', '2.85'], pista: 'Completa con ceros; en la resta pide prestado en las centésimas.' },
        '1.50 + 0.35 = 1.85 y 4.30 − 1.18 = 3.12.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una olla tiene **2.5 L** de sopa. Se sirven **0.75 L** y después se le agregan **1.2 L** de caldo. ¿Cuánto hay en cada momento?',
        { filas: [{ tex: '$\\text{después de servir}$', r: '1.75' }, { tex: '$\\text{al final}$', r: '2.95' }], fichas: ['1.75', '2.95', '2.25', '3.25', '1.87'], pista: 'Haz un cambio a la vez: servir quita y agregar caldo junta.' },
        '2.50 − 0.75 = 1.75 y 1.75 + 1.20 = 2.95 litros.')],
  ], 'Punto bajo punto: así se juntan y se quitan décimas con décimas y centésimas con centésimas.');

  // ------------------------------------------------------------------------------------------ 3 · multiplicar y dividir
  const vasos = (v, K) => {
    let h = cap(K, 28, v.a, 'b ta');
    for (let i = 0; i < R(v.g); i++) { const x = 40 + i * 70; h += K.r(x, 50, 50, 90, 'fc', 8) + K.r(x + 2, 111, 46, 27, 'fa', 4) + K.t(x + 25, 160, '0.3 L', 's tm'); }
    return h + cap(K, 184, v.r, 's tg');
  };
  // Las cifras quietas y el punto después de la cifra p.
  const corrido = (v, K) => {
    const p = R(v.p), s = p <= 0 ? '0.4725' : p >= 4 ? '4725' : `${'4725'.slice(0, p)}.${'4725'.slice(p)}`;
    return cap(K, 34, v.a, 'B ta') + cifras(K, 170, 94, s, 'fa', 38) + cap(K, 148, v.b, 's tm');
  };
  const area = (v, K) => {
    const w = R(v.w), h0 = R(v.h), x0 = 20, y0 = 14, u = 15;
    let h = K.r(x0, y0, 150, 150, 'fc', 2) + (w && h0 ? K.r(x0, y0 + (10 - h0) * u, w * u, h0 * u, 'fa', 2) : '');
    for (let i = 1; i < 10; i++) h += K.l(x0 + i * u, y0, x0 + i * u, y0 + 150, 'ls') + K.l(x0, y0 + i * u, x0 + 150, y0 + i * u, 'ls');
    return h + K.t(255, 40, `ancho ${w / 10}`, 'ta') + K.t(255, 70, `alto ${h0 / 10}`, 'ta') + K.t(255, 108, v.a || '', 's tg') + K.t(255, 136, v.b || '', 's tm');
  };
  const producto = (v, K) => {
    const k = R(v.k);
    return cap(K, 28, '1.2 × 0.34', 'b ta') + cap(K, 54, v.a, 's tm') + cifras(K, 170, 100, k >= 3 ? '0.408' : '408', 'fa', 38) + cap(K, 146, v.b, 'tg') + cap(K, 172, v.c, 's tm');
  };
  const porDiez = (v, K) => {
    const s = R(v.s);
    let h = K.t(100, 60, s ? '15' : '1.5', 'B ta') + K.t(170, 60, '÷', 'B') + K.t(240, 60, s ? '3' : '0.3', 'B tg');
    if (s) h += K.t(100, 96, '× 10', 's ta') + K.t(240, 96, '× 10', 's tg');
    return h + (s >= 2 ? K.t(170, 134, '= 5', 'B to') : '') + cap(K, 166, v.a, 's tm');
  };
  const cuerda = (v, K) => {
    const n = R(v.n);
    let h = cap(K, 26, v.a, 'ta') + K.r(20, 46, 300, 28, 'fa', 4) + K.t(170, 94, 'cuerda de 2 m', 's tm');
    for (let i = 0; i < n; i++) h += K.r(21 + i * 37.5, 108, 35.5, 28, 'fg', 3) + K.t(38.7 + i * 37.5, 127, i + 1, 's');
    return h + cap(K, 166, v.b, 'b tg');
  };
  const corta = (v, K) => {
    const n = R(v.n);
    let h = K.t(170, 24, '1.8 m en pedazos de 0.3 m', 'ta') + K.r(20, 38, 300, 26, 'fa', 4);
    for (let i = 0; i < n; i++) h += K.r(21 + i * 37.5, 76, 35.5, 26, 'fg', 3);
    return h + K.t(170, 126, `${n} pedazos puestos`, 's tm');
  };

  // Cuatro termos: cada uno recibe u litros enteros y t décimas.
  const reparto = (v, K) => {
    let h = cap(K, 26, v.a, 'b ta');
    for (let i = 0; i < 4; i++) {
      const x = 28 + i * 74;
      h += K.r(x, 42, 62, 108, 'fc', 8);
      for (let j = 0; j < R(v.u); j++) h += K.r(x + 8, 114 - j * 32, 46, 28, 'fa', 4) + K.t(x + 31, 133 - j * 32, '1', 'b');
      for (let j = 0; j < R(v.t); j++) h += K.r(x + 8, 72 - j * 7, 46, 5, 'fg', 2);
    }
    return h + cap(K, 176, v.b, 's tm');
  };

  xpLec('ari-decimales-3', [
    ['Desde cero: repetir y repartir',
      xpMira('dibujo', '**Multiplicar** es repetir la misma cantidad. **Dividir** es repartir en partes iguales.', { dib: vasos, v: { g: 0, a: '', r: '' }, alto: 196 }, [
        ['Un vaso tiene 0.3 litros de jugo: tres décimas de litro.', { g: 1, a: '0.3 L' }],
        ['Con dos vasos iguales hay dos veces 0.3: son 0.6 litros.', { g: 2, a: '2 × 0.3 = 0.6' }],
        ['Con cuatro vasos son 4 veces 3 décimas: 12 décimas.', { g: 4, a: '4 × 0.3', r: '12 décimas' }],
        ['12 décimas son 1 entero y 2 décimas: 1.2 litros.', { a: '4 × 0.3 = 1.2', r: '10 décimas hacen 1' }],
        ['Dividir es lo contrario: repartir 1.2 litros entre 4 vasos.', { a: '1.2 ÷ 4', r: 'repartir en partes iguales' }],
        ['A cada vaso le tocan otra vez 0.3 litros.', { a: '1.2 ÷ 4 = 0.3' }],
      ], 'Multiplicar junta grupos iguales; dividir los separa.'),
      xpHaz('casillas', 'Piensa en décimas y centésimas.',
        { filas: [{ tex: '$5 \\times 0.2$', r: '1' }, { tex: '$2.4 \\div 8$', r: '0.3' }, { tex: '$3 \\times 0.25$', r: '0.75' }], fichas: ['1', '0.3', '0.75', '10', '3', '7.5'], pista: 'Cuenta cuántas décimas o centésimas hay en total y vuelve a escribirlo como decimal.' },
        '10 décimas son 1; 24 décimas entre 8 son 3 décimas; 75 centésimas son 0.75.')],
    ['Por 10, 100 y 1000',
      xpMira('dibujo', 'Multiplicar por **10, 100 o 1000** no cambia las cifras: solo **corre el punto**.', { dib: corrido, v: { p: 1, a: '', b: '' }, alto: 170 }, [
        ['Partimos de cuatro enteros y 725 milésimas. Mira dónde está el punto.', { a: 'el número' }],
        ['Por 10, cada cifra vale diez veces más: el punto corre un lugar.', { p: 2, a: '× 10', b: 'a la derecha' }],
        ['Por 100 corre dos lugares a la derecha: un lugar por cada cero.', { p: 3, a: '× 100', b: 'dos ceros, dos lugares' }],
        ['Por 1000 corre tres lugares y ya no quedan decimales.', { p: 4, a: '× 1000', b: 'tres ceros, tres lugares' }],
        ['Dividir hace lo contrario: entre 10 corre un lugar a la izquierda.', { p: 0, a: '÷ 10', b: 'a la izquierda' }],
        ['Multiplicar por 0.1 hace lo mismo que dividir entre 10.', { a: '× 0.1', b: 'por 0.1 es entre 10' }],
        ['Si faltan cifras para correr el punto, los puestos vacíos se rellenan con ceros.', { a: 'faltan cifras: ceros', b: 'se pone un 0 antes del punto' }],
      ], 'Multiplicar por 10 corre el punto a la derecha; dividir entre 10, a la izquierda.'),
      xpHaz('casillas', 'Corre el punto en cada cuenta.',
        { filas: [{ tex: '$0.38 \\times 10$', r: '3.8' }, { tex: '$62 \\div 100$', r: '0.62' }, { tex: '$1.7 \\times 1000$', r: '1700' }], fichas: ['3.8', '0.62', '1700', '0.038', '6.2', '170'], pista: 'Cuenta los ceros y decide el lado. Si faltan cifras, se rellena con ceros.' },
        '0.38 × 10 = 3.8, 62 ÷ 100 = 0.62 y 1.7 × 1000 = 1700.')],
    ['Por un decimal: contar cuadritos',
      xpMira('dibujo', '¿Qué es multiplicar **por un decimal**? Es tomar una **parte** de algo. Un cuadrado lo muestra.', { dib: area, v: { w: 0, h: 0, a: '', b: '' }, alto: 180 }, [
        ['El cuadrado mide 1 por 1 y tiene 100 cuadritos de una centésima.', { b: '100 cuadritos' }],
        ['Marcamos un ancho de 0.5: cinco columnas completas.', { w: 5, h: 10, b: 'la mitad' }],
        ['De esas columnas tomamos solo 0.3 de alto: tres filas.', { h: 3, b: 'una parte de la mitad' }],
        ['Quedan 5 por 3, o sea 15 cuadritos: 0.15.', { a: '0.5 × 0.3 = 0.15', b: '15 cuadritos' }],
        ['El resultado es menor que 0.5: solo tomamos una parte.', { b: 'por menos de 1, achica' }],
      ], 'El área del rectángulo es ancho por alto, contada en centésimas.'),
      xpHaz('dibujo', 'Arma con las perillas un rectángulo de **0.8 de ancho** por **0.4 de alto**.',
        { dib: area, v: { w: 0, h: 0, a: '', b: '' }, alto: 268, manijas: [{ k: 'w', min: 0, max: 10, paso: 1, et: 'ancho (décimas)' }, { k: 'h', min: 0, max: 10, paso: 1, et: 'alto (décimas)' }], metas: { w: 8, h: 4 }, pista: 'Cada paso de la perilla es una décima: una columna o una fila.' },
        '8 por 4 son 32 cuadritos: 0.8 × 0.4 = 0.32.')],
    ['Dónde va el punto',
      xpMira('dibujo', 'No hace falta dibujar siempre: se multiplica **sin puntos** y al final se pone el punto.', { dib: producto, v: { k: 0, a: '', b: '', c: '' }, alto: 186 }, [
        ['Calculemos 1.2 por 0.34. Primero sin puntos: 12 por 34 es 408.', { a: 'sin puntos: 12 × 34 = 408' }],
        ['Contamos cifras después del punto: 1.2 tiene una.', { b: '1.2 tiene 1' }],
        ['0.34 tiene dos. En total son tres cifras decimales.', { b: '1 + 2 = 3 cifras' }],
        ['El resultado lleva tres cifras después del punto.', { k: 3, b: 'tres lugares' }],
        ['Estimamos: poco más de 1 por un tercio da cerca de 0.4. Cuadra.', { c: 'tiene sentido' }],
      ], 'El producto tiene tantas cifras decimales como los dos factores juntos.'),
      xpHaz('casillas', 'Multiplica sin puntos y cuenta las cifras decimales.',
        { filas: [{ tex: '$0.7 \\times 0.6$', r: '0.42' }, { tex: '$2.5 \\times 0.3$', r: '0.75' }, { tex: '$1.1 \\times 5$', r: '5.5' }], fichas: ['0.42', '0.75', '5.5', '4.2', '7.5', '0.55'], pista: 'Suma las cifras decimales de los dos factores y pon el punto contando desde la derecha.' },
        '0.7 × 0.6 = 0.42, 2.5 × 0.3 = 0.75 y 1.1 × 5 = 5.5.')],
    ['Repartir un decimal',
      xpMira('dibujo', 'Para dividir un decimal entre un **entero** se reparten primero los enteros y después las décimas.', { dib: reparto, v: { u: 0, t: 0, a: '', b: '' }, alto: 190 }, [
        ['Repartamos 9.6 litros de agua entre cuatro termos iguales.', { a: '9.6 ÷ 4' }],
        ['Primero los enteros: con 8 litros le tocan 2 a cada termo.', { u: 2, b: 'sobra 1 litro' }],
        ['El litro que sobra se cambia por 10 décimas de litro.', { b: '1 litro = 10 décimas' }],
        ['Con las 6 que ya había, quedan 16 décimas por repartir.', { b: '16 décimas por repartir' }],
        ['16 entre 4 son 4: cada termo recibe 4 décimas más.', { t: 4, b: '4 décimas para cada uno' }],
        ['Cada termo tiene 2.4 litros, con el punto justo después de los enteros.', { a: '9.6 ÷ 4 = 2.4' }],
        ['Comprobamos multiplicando: 4 veces 2.4 vuelve a dar 9.6.', { b: '4 × 2.4 = 9.6' }],
      ], 'Lo que sobra de una casilla se cambia por 10 de la casilla siguiente.'),
      xpHaz('casillas', 'Reparte primero los enteros y luego las décimas.',
        { filas: [{ tex: '$7.5 \\div 5$', r: '1.5' }, { tex: '$6.3 \\div 9$', r: '0.7' }], fichas: ['1.5', '0.7', '15', '7', '0.15'], pista: 'Si los enteros no alcanzan para todos, escribe 0 y pasa a las décimas.' },
        '7.5 ÷ 5 = 1.5 y 6.3 ÷ 9 = 0.7.')],
    ['Dividir entre un decimal',
      xpMira('dibujo', 'Para dividir entre un decimal hay un truco: volver **entero** el número que divide.', { dib: porDiez, v: { s: 0, a: '' }, alto: 180 }, [
        ['Queremos saber cuánto es 1.5 entre 0.3. El 1.5 es el dividendo.', { a: '1.5 se divide entre 0.3' }],
        ['El 0.3 es el divisor: el número entre el que se divide.', { a: 'divisor: 0.3' }],
        ['Multiplicar los dos por el mismo número no cambia la respuesta.', { a: 'es como cambiar de unidad' }],
        ['Por 10 los dos: ahora es 15 entre 3.', { s: 1, a: 'los dos por 10' }],
        ['15 entre 3 es 5, así que 1.5 entre 0.3 también es 5.', { s: 2, a: 'en 1.5 caben cinco veces 0.3' }],
      ], 'Corre el punto los mismos lugares en los dos hasta que el divisor quede entero.'),
      xpHaz('casillas', 'Convierte cada una en división de enteros y resuelve.',
        { filas: [{ tex: '$2.4 \\div 0.4$', r: '6' }, { tex: '$0.45 \\div 0.05$', r: '9' }], fichas: ['6', '9', '0.6', '0.9', '60'], pista: 'Multiplica los dos por 10 o por 100, según las cifras decimales del divisor.' },
        '24 ÷ 4 = 6 y 45 ÷ 5 = 9.')],
    ['Cuántas veces cabe',
      xpMira('dibujo', 'Otra forma de ver una división: **cuántas veces cabe** una cantidad dentro de otra.', { dib: cuerda, v: { n: 0, a: '', b: '' }, alto: 180 }, [
        ['Tienes 2 metros de cuerda y cortas pedazos de 0.25 metros.', { a: 'cada pedazo: 0.25 m' }],
        ['Con un pedazo gastas 0.25 y todavía sobra cuerda.', { n: 1, b: '1 pedazo' }],
        ['Cuatro pedazos juntos forman 1 metro.', { n: 4, b: '4 × 0.25 = 1' }],
        ['Ocho pedazos forman los 2 metros: no sobra nada.', { n: 8, b: '8 × 0.25 = 2' }],
        ['Por eso 2 entre 0.25 es 8: al dividir entre menos de 1, crece.', { b: '2 ÷ 0.25 = 8' }],
        ['Dividir entre un número mayor que 1 hace lo contrario: el resultado se achica.', { a: 'compara siempre con 1' }],
      ], 'Dividir es preguntar cuántas veces cabe; se comprueba multiplicando.'),
      xpHaz('dibujo', 'Pon los pedazos de **0.3 m** que salen de una cinta de **1.8 m**.',
        { dib: corta, v: { n: 0 }, alto: 196, manijas: [{ k: 'n', min: 0, max: 8, paso: 1, et: 'pedazos' }], metas: { n: 6 }, pista: 'Piensa cuántas veces cabe 3 en 18.' },
        '1.8 ÷ 0.3 = 18 ÷ 3 = 6 pedazos.')],
    ['Errores comunes',
      xpMira('dibujo', 'Tres errores muy repetidos con los decimales. El cuadrado ayuda a desenmascararlos.', { dib: area, v: { w: 0, h: 0, a: '', b: '' }, alto: 180 }, [
        ['Error uno: creer que multiplicar siempre agranda. La mitad de 1 es 0.5.', { w: 5, h: 10, a: '1 × 0.5 = 0.5' }],
        ['Error dos: poner mal el punto. 0.2 por 0.4 son 8 cuadritos.', { w: 2, h: 4, a: '0.2 × 0.4 = 0.08', b: '8 cuadritos' }],
        ['8 cuadritos son 0.08 y no 0.8, que serían 80.', { a: '0.08, no 0.8', b: '80 serían 8 columnas' }],
        ['Error tres: en una división, correr el punto de un solo número.', { a: 'se corre en los dos', b: '2.8 ÷ 0.4 = 28 ÷ 4' }],
        ['2.8 entre 0.4 es 28 entre 4: da 7, no 0.7.', { a: 'resultado: 7' }],
      ], 'Estima siempre: ¿el resultado debía salir más grande o más pequeño?'),
      xpHaz('casillas', 'Cuidado con el punto en estas dos.',
        { filas: [{ tex: '$0.3 \\times 0.3$', r: '0.09' }, { tex: '$5.4 \\div 0.6$', r: '9' }], fichas: ['0.09', '9', '0.9', '90', '0.6'], pista: 'La primera tiene dos cifras decimales en total; en la segunda corre el punto en los dos.' },
        '0.3 × 0.3 = 0.09 y 54 ÷ 6 = 9.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una panadería usa **0.15 kg** de harina en cada pan grande. ¿Cuántos panes salen de **4.5 kg**? ¿Cuánta harina piden **12** panes?',
        { filas: [{ tex: '$\\text{panes con 4.5 kg}$', r: '30' }, { tex: '$\\text{kg para 12 panes}$', r: '1.8' }], fichas: ['30', '1.8', '3', '0.18', '18'], pista: 'Para los panes pregunta cuántas veces cabe 0.15; para la harina, repite 0.15 doce veces.' },
        '4.5 ÷ 0.15 = 450 ÷ 15 = 30 panes y 12 × 0.15 = 1.8 kg.')],
  ], 'Con decimales se opera como con enteros, cuidando dónde queda el punto y si el resultado tiene sentido.');

  // ---------------------------------------------------------------------------------- 4 · fracciones y notación científica
  const formas = (v, K) => cuadro(K, R(v.c), 22, 14, 16) + K.t(260, 56, v.a || '', 'B ta') + K.t(260, 100, v.b || '', 'B tg') + K.t(260, 140, v.n || '', 's tm');
  const cortes = (v, K) => {
    const k = R(v.k), W = 300 / 5;
    let h = cap(K, 28, '3 de 5 partes', 'ta') + K.r(20, 48, 300, 54, 'fc', 3) + K.r(20, 48, 3 * W, 54, 'fa', 3);
    for (let i = 1; i < 5 * k; i++) h += K.l(20 + i * W / k, 48, 20 + i * W / k, 102, 'ls');
    for (let i = 1; i < 5; i++) h += K.l(20 + i * W, 42, 20 + i * W, 108, 'gr');
    return h + cap(K, 140, v.a, 'b tg') + cap(K, 168, v.b, 's tm');
  };
  const division = (v, K) => {
    const n = R(v.n), s = String(v.s);
    let h = cap(K, 28, v.a, 'b ta') + K.t(54, 86, '0', 'B') + K.c(70, 84, 3.6, 'fk');
    for (let i = 0; i < 6; i++) h += K.r(80 + i * 36, 62, 30, 34, i < n ? 'fa' : 'fc', 6) + (i < n ? K.t(95 + i * 36, 86, s[i], 'b') : '');
    if (v.raya > 0.5) h += K.l(82, 54, 80 + R(v.largo) * 36 - 8, 54, 'lg gr');
    return h + K.t(310, 86, '…', 'b') + cap(K, 132, v.b, 'tg') + cap(K, 164, v.c, 's tm');
  };
  const potencia = (v, K) => {
    const e = R(v.e), s = e >= 0 ? `1${'0'.repeat(e)}` : `0.${'0'.repeat(-e - 1)}1`;
    const X = k => 170 + k * 44;
    let h = K.l(X(-3), 42, X(3), 42, 'lm');
    for (let k = -3; k <= 3; k++) h += K.c(X(k), 42, k === e ? 9 : 4, k === e ? 'fG' : 'fM') + K.t(X(k), 70, `10${['⁻³', '⁻²', '⁻¹', '⁰', '¹', '²', '³'][k + 3]}`, `s ${k === e ? 'tg' : 'tm'}`);
    return h + cifras(K, 170, 120, s, 'fa', 34) + cap(K, 164, v.b, 's tm');
  };
  const cientifica = (v, K) => cap(K, 26, v.a, 's tm') + cifras(K, 170, 72, v.s, 'fa', 28) + cap(K, 122, v.f, 'B ta') + cap(K, 158, v.b, 'tg');
  const tacha = (v, K) => K.r(40, 24, 260, 48, 'ff', 10) + K.t(170, 55, v.mal || '', 'b') + K.r(40, 94, 260, 48, 'fo', 10) + K.t(170, 125, v.bien || '', 'b') + K.t(24, 55, '✗', 'b tf') + K.t(24, 125, '✓', 'b to') + cap(K, 170, v.a, 's tm');

  xpLec('ari-decimales-4', [
    ['Desde cero: tres formas de lo mismo',
      xpMira('dibujo', 'Una misma cantidad se puede escribir como **fracción** o como **decimal**. El cuadrado las junta.', { dib: formas, v: { c: 0, a: '', b: '', n: '' }, alto: 190 }, [
        ['Una fracción dice cuántas partes se toman de un entero partido.', { n: 'el entero: 100 cuadritos' }],
        ['Un medio, 1/2: se parte en 2 y se toma 1.', { c: 50, a: '1/2', n: 'la mitad' }],
        ['En el cuadrado la mitad son 50 cuadritos de 100.', { n: '50 de 100' }],
        ['50 centésimas se escriben 0.50: 1/2 es igual a 0.50.', { b: '0.50' }],
        ['Un cuarto, 1/4, son 25 cuadritos: es 0.25.', { c: 25, a: '1/4', b: '0.25', n: '25 de 100' }],
        ['Fracción, decimal y cuadritos: tres formas de decir la misma cantidad.', { n: 'misma cantidad' }],
      ], 'Un decimal es una fracción con 10, 100 o 1000 abajo.'),
      xpHaz('casillas', 'Escribe cada fracción como decimal.',
        { filas: [{ tex: '$\\tfrac{1}{10}$', r: '0.1' }, { tex: '$\\tfrac{3}{10}$', r: '0.3' }, { tex: '$\\tfrac{9}{100}$', r: '0.09' }], fichas: ['0.1', '0.3', '0.09', '1.0', '0.9', '3.0'], pista: 'Con 10 abajo son décimas; con 100 abajo, centésimas.' },
        'Una décima, tres décimas y nueve centésimas.')],
    ['De fracción a decimal',
      xpMira('dibujo', 'Para pasar una fracción a decimal se puede **amplificar**: partir cada parte en pedazos más pequeños.', { dib: cortes, v: { k: 1, a: '', b: '' }, alto: 180 }, [
        ['Tomemos 3/5: el entero tiene 5 partes y pintamos 3.', { a: '3/5' }],
        ['Cortamos cada parte en 2: hay 10 partes y pintadas 6.', { k: 2, a: '3/5 = 6/10', b: 'arriba y abajo por 2' }],
        ['6/10 son seis décimas: se escribe 0.6.', { a: '6/10 = 0.6', b: 'ya es un decimal' }],
        ['Otra forma: dividir 3 entre 5 también da 0.6.', { b: 'la raya significa dividir' }],
        ['Se puede cortar en lo que haga falta para llegar a 10, 100 o 1000.', { b: '10, 100 o 1000 abajo' }],
        ['Con 20 cortes por parte habría 100 partes y 60 pintadas: 0.60.', { k: 20, a: '3/5 = 60/100', b: '0.60 y 0.6 valen igual' }],
      ], 'Amplifica hasta 10, 100 o 1000, o divide el de arriba entre el de abajo.'),
      xpHaz('casillas', 'Pasa cada fracción a decimal.',
        { filas: [{ tex: '$\\tfrac{1}{5}$', r: '0.2' }, { tex: '$\\tfrac{11}{20}$', r: '0.55' }], fichas: ['0.2', '0.55', '1.5', '0.11', '0.5'], pista: 'Busca por cuánto multiplicar el de abajo para llegar a 10 o a 100.' },
        '1/5 = 2/10 = 0.2 y 11/20 = 55/100 = 0.55.')],
    ['De decimal a fracción',
      xpMira('dibujo', 'Ahora el camino de regreso: partir de un **decimal** y encontrar la **fracción** que vale lo mismo.', { dib: formas, v: { c: 0, a: '', b: '', n: '' }, alto: 190 }, [
        ['Tenemos 0.65 y queremos escribirlo como una fracción.', { b: '0.65', n: 'de decimal a fracción' }],
        ['Las cifras después del punto dicen el de abajo: dos son centésimas.', { n: 'dos cifras: centésimas' }],
        ['0.65 son 65 cuadritos de 100: la fracción es 65/100.', { c: 65, a: '65/100' }],
        ['**Simplificar** es dividir arriba y abajo por el mismo número.', { n: 'arriba y abajo entre 5' }],
        ['Entre 5, el 65 da 13 y el 100 da 20: queda 13/20.', { a: '13/20' }],
        ['La cantidad no cambió: 13/20, 65/100 y 0.65 pintan lo mismo.', { n: 'misma cantidad' }],
      ], 'Escribe el decimal con 10, 100 o 1000 abajo y simplifica.'),
      xpHaz('casillas', 'Ahora al revés: de decimal a fracción **simplificada**.',
        { filas: [{ tex: '$0.8$', r: '4/5' }, { tex: '$0.12$', r: '3/25' }], fichas: ['4/5', '3/25', '8/100', '1/8', '12/10'], pista: 'Escríbelo con 10 o 100 abajo y divide arriba y abajo por el mismo número.' },
        '0.8 = 8/10 = 4/5 y 0.12 = 12/100 = 3/25.')],
    ['Decimales que no terminan',
      xpMira('dibujo', 'Algunas divisiones **nunca terminan**: las cifras vuelven una y otra vez.', { dib: division, v: { n: 0, s: '444444', raya: 0, largo: 1, a: '', b: '', c: '' }, alto: 180 }, [
        ['Dividamos 4 entre 9, una cifra a la vez.', { a: '4 ÷ 9' }],
        ['40 décimas entre 9: toca a 4 y sobran 4.', { n: 1, c: 'sobran 4' }],
        ['Sobran 4 otra vez, así que vuelve a salir 4, sin parar.', { n: 5, c: 'siempre sobran 4' }],
        ['Los puntos suspensivos dicen que sigue para siempre: 0.444…', { n: 6, b: 'nunca termina' }],
        ['Lo que se repite es el **período** y se marca con una raya encima.', { raya: 1, b: 'período: 4' }],
        ['En 5 entre 11 se repite un grupo de dos cifras: 45.', { a: '5 ÷ 11', s: '454545', largo: 2, b: 'período: 45', c: 'los restos se turnan' }],
        ['Ya simplificada, si el número de abajo divide exacto a 10, 100 o 1000, el decimal termina.', { b: 'como 1/4 = 25/100', c: 'esos decimales se acaban' }],
      ], 'Si el resto se repite, las cifras también: ese grupo es el período.'),
      xpHaz('casillas', '¿Cuál es el **período** de cada decimal?',
        { filas: [{ tex: '$0.636363\\ldots$', r: '63' }, { tex: '$0.1666\\ldots$', r: '6' }], fichas: ['63', '6', '36', '1', '16'], pista: 'Busca el grupo más corto que vuelve sin fin; algunas cifras del principio pueden salir una sola vez.' },
        'En el primero se repite 63; en el segundo, solo el 6.')],
    ['Potencias de diez',
      xpMira('dibujo', 'Una **potencia de 10** es 10 multiplicado varias veces. El numerito de arriba es el **exponente**.', { dib: potencia, v: { e: 1, b: '' }, alto: 180 }, [
        ['10 elevado a 1 es 10: el 10 aparece una sola vez.', { b: 'el 10 una vez' }],
        ['10 elevado a 2 es 10 por 10: 100.', { e: 2, b: '10 × 10' }],
        ['Con exponente 3 son tres veces el 10: 1000, con tres ceros.', { e: 3, b: '10 × 10 × 10' }],
        ['10 elevado a 0 vale 1: es el punto de partida.', { e: 0, b: 'sin ningún cero' }],
        ['Un exponente negativo divide: 10 a la menos 1 es 0.1.', { e: -1, b: '1 ÷ 10' }],
        ['A la menos 3 son tres divisiones entre 10: una milésima.', { e: -3, b: '1 ÷ 10 ÷ 10 ÷ 10' }],
        ['Cada salto a la derecha en la recta multiplica por 10 el valor anterior.', { e: -2, b: 'un salto: diez veces más' }],
      ], 'Cada salto a la derecha multiplica por 10; cada salto a la izquierda divide entre 10.'),
      xpHaz('casillas', 'Escribe cuánto vale cada potencia.',
        { filas: [{ tex: '$10^4$', r: '10 000' }, { tex: '$10^{-3}$', r: '0.001' }, { tex: '$10^1$', r: '10' }], fichas: ['10 000', '0.001', '10', '1 000', '0.0001', '40'], pista: 'El exponente cuenta ceros; si es negativo, cuenta las casillas después del punto.' },
        '10 000 tiene cuatro ceros y 0.001 es una milésima.')],
    ['Notación científica',
      xpMira('dibujo', 'La **notación científica** escribe números enormes o diminutos de forma corta.', { dib: cientifica, v: { a: '', s: '6800000', f: '', b: '' }, alto: 176 }, [
        ['Escribir tantos ceros cansa y es fácil equivocarse.', { a: 'seis millones ochocientos mil' }],
        ['La idea: un número desde 1 y menor que 10, por una potencia de 10.', { f: '6.8 × 10ⁿ', b: 'falta el exponente' }],
        ['Del 6.8 al número grande el punto corre 6 lugares.', { s: '6.800000', b: 'cuenta seis lugares' }],
        ['Entonces 6 800 000 es 6.8 por 10 a la 6.', { s: '6800000', f: '6.8 × 10⁶', b: 'número grande: positivo' }],
        ['Con un número diminuto el punto corre hacia el otro lado.', { a: 'ahora uno menor que 1', s: '0.0047', f: '4.7 × 10ⁿ', b: 'tres lugares' }],
        ['Menor que 1 lleva exponente negativo: 4.7 por 10 a la menos 3.', { f: '4.7 × 10⁻³', b: 'número pequeño: negativo' }],
        ['Para saber cuál de dos números es mayor, mira primero sus exponentes.', { b: 'el exponente da el tamaño' }],
      ], 'Mayor que 10: exponente positivo. Menor que 1: exponente negativo.'),
      xpHaz('casillas', 'Escribe cada número en notación científica.',
        { filas: [{ tex: '$7\\,400$', r: '7.4 × 10³' }, { tex: '$0.052$', r: '5.2 × 10⁻²' }], fichas: ['7.4 × 10³', '5.2 × 10⁻²', '74 × 10²', '5.2 × 10²', '7.4 × 10⁴'], pista: 'El primer número debe ser menor que 10. Luego cuenta cuántos lugares corre el punto.' },
        '7400 = 7.4 × 10³ y 0.052 = 5.2 × 10⁻².')],
    ['Errores comunes',
      xpMira('dibujo', 'Cuatro confusiones típicas al cambiar de una forma a otra. Arriba va el error y abajo lo correcto.', { dib: tacha, v: { mal: '', bien: '', a: '' }, alto: 184 }, [
        ['Pegar las cifras: tres quintos no es 3.5.', { mal: '3/5 = 3.5', bien: '3/5 = 0.6', a: 'la raya significa dividir' }],
        ['Cortar un decimal infinito: un tercio no es exactamente 0.3.', { mal: '1/3 = 0.3', bien: '1/3 = 0.33…', a: 'el 3 se repite sin fin' }],
        ['Dejar el primer número en 10 o más no es notación científica.', { mal: '52 × 10³', bien: '5.2 × 10⁴', a: 'una sola cifra antes del punto' }],
        ['Olvidar el signo menos cambia por completo el tamaño.', { mal: '10⁻² = 100', bien: '10⁻² = 0.01', a: 'negativo: dividir' }],
        ['Antes de responder, pregúntate si el número debe ser grande o pequeño.', { a: 'revisa el tamaño' }],
        ['Si dudas, vuelve a la cuadrícula de cien y compara las dos formas.', { a: 'compáralas en el cuadrado' }],
        ['Una forma correcta siempre vale lo mismo que la que tenías al comienzo.', { a: 'cambia la forma, no el valor' }],
      ], 'Fracción, decimal y notación científica deben medir exactamente lo mismo.'),
      xpHaz('casillas', 'Escoge la forma correcta de cada uno.',
        { filas: [{ tex: '$\\tfrac{4}{5}$', r: '0.8' }, { tex: '$\\tfrac{5}{9}$', r: '0.555…' }, { tex: '$31\\,000$', r: '3.1 × 10⁴' }], fichas: ['0.8', '0.555…', '3.1 × 10⁴', '4.5', '0.5', '31 × 10³'], pista: 'Divide el de arriba entre el de abajo; en notación científica, una sola cifra antes del punto.' },
        '4/5 = 0.8, 5/9 = 0.555… y 31 000 = 3.1 × 10⁴.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un postre pide $\\tfrac{5}{8}$ de litro de leche y en la jarra los litros están en decimales. ¿Cuánto marcar para uno y cuánto comprar para **4** postres?',
        { filas: [{ tex: '$\\text{un postre}$', r: '0.625 L' }, { tex: '$\\text{cuatro postres}$', r: '2.5 L' }], fichas: ['0.625 L', '2.5 L', '0.58 L', '2.32 L', '5.8 L'], pista: 'Divide 5 entre 8 y luego repite ese resultado cuatro veces.' },
        '5 ÷ 8 = 0.625 L y 4 × 0.625 = 2.5 L.')],
  ], 'Una cantidad puede escribirse como fracción, como decimal o con potencias de 10: elige la que aclare más.');

  EXPLORA['ari-decimales-1'].practica = {
    'Centésimas: cortar otra vez': ['de-cuadrado-cien'], 'La tabla de posiciones': ['de-tabla-posicion'], 'Medir con decimales': ['regla-mide', 'de-zoom-recta'],
    'Cuál es mayor': ['cuelga-decimales', 'de-compara-decimales'], 'Redondear': ['de-redondea-marca'], 'Ahora sí, un problema': ['de-dardo-recta'],
  };
  EXPLORA['ari-decimales-2'].practica = {
    'Punto debajo de punto': ['de-alinea-puntos'], 'Cuando hay que llevar': ['de-balanza-bolsas'], 'Restar pidiendo prestado': ['de-columnas-cero', 'de-jarra-falta'],
    'La vuelta en la tienda': ['de-vuelta-saltos', 'de-tiquete-tienda'], 'Estimar antes de pagar': ['de-alcanza-plata'], 'Ahora sí, un problema': ['de-sirve-jarra'],
  };
  EXPLORA['ari-decimales-3'].practica = {
    'Por 10, 100 y 1000': ['corre-coma', 'de-cuentas-iguales'], 'Por un decimal: contar cuadritos': ['de-area-decimal'], 'Dónde va el punto': ['de-punto-producto'],
    'Dividir entre un decimal': ['de-corre-los-dos'], 'Cuántas veces cabe': ['de-cuantas-caben', 'de-agranda-achica'], 'Ahora sí, un problema': ['de-cohete-cuenta'],
  };
  EXPLORA['ari-decimales-4'].practica = {
    'De fracción a decimal': ['de-amplifica-cien', 'fraccion-decimal'], 'Decimales que no terminan': ['de-sombrero-periodo', 'de-acaba-repite'], 'Potencias de diez': ['saltos-de-diez'],
    'Notación científica': ['de-exponente-diez', 'de-arma-cientifica'], 'Ahora sí, un problema': ['de-flecha-fraccion'],
  };
}
