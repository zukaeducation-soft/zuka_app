// Generado por tools/empaquetar.js: no editar a mano.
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
