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
