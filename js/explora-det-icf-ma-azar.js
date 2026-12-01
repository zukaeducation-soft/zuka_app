// Lecciones muy detalladas del mundo «icf-ma-azar» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección. Para quien
// casi no sabe nada: cada palabra y cada signo se explican, antes de cada ejercicio hay un «Paso a paso» y los ejercicios van
// intercalados (`practica`). Ejemplos propios, distintos de los de los ejercicios, el gimnasio y la explicación original.
{
  const clip = x => Math.max(0, Math.min(1, x));
  const ent = x => Math.round(x) || 0;
  const mez = (a, b, t) => a + (b - a) * clip(t);
  const mira = (texto, dib, v, alto, momentos, idea) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  // El rótulo de una casilla en TeX: el «por», el «entre», el «menos» y el tanto por ciento salen del texto.
  const tx = t => `$\\text{${t.replace(/%/g, '\\%').replace(/·/g, '}\\cdot\\text{').replace(/÷/g, '}\\div\\text{').replace(/−/g, '}-\\text{')}}$`;
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([t, r]) => ({ tex: tx(t), r })), fichas, pista }, idea);
  const toca = (texto, opciones, bien, pista, idea) =>
    xpHaz('hoja', texto, { modo: 'toca', letras: ['A', 'B', 'C', 'D'].slice(0, opciones.length), meta: bien, paras: opciones.map(o => [o]), pista }, idea);
  // Fichas con los casilleros en una sola fila.
  const enFila = (texto, rotulos, fichas, meta, pista, idea) => {
    const n = rotulos.length, w = Math.min(92, Math.floor(340 / n) - 8);
    return xpHaz('fichas', texto, { slots: rotulos.map((et, i) => ({ x: 340 * (i + 0.5) / n, y: 36, w, et })), fichas, meta, alto: 80, pista }, idea);
  };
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
  // Puestos en fila: rótulo arriba y, al llegar su turno (k), cuántas opciones tiene cada uno.
  const puestos = (rotulos, nums) => (v, K) => {
    const n = rotulos.length, w = Math.min(64, (324 - (n - 1) * 5) / n), x0 = 170 - (n * w + (n - 1) * 5) / 2;
    let h = '';
    rotulos.forEach((r, i) => {
      const x = x0 + i * (w + 5);
      h += K.t(x + w / 2, 26, r, 's tm') + K.r(x, 36, w, 48, 'fc', 8) + K.f(clip(v.k - i), K.r(x, 36, w, 48, 'fa', 8) + K.t(x + w / 2, 67, nums[i], 'b'));
      if (i) h += K.f(clip(v.k - i), K.t(x - 2.5, 104, '·', 'b tg'));
    });
    return h + K.t(170, 132, v.r, 'b') + K.t(170, 160, v.s, 's tg');
  };
  // Tres casillas de una clave: rótulo, lo que cabe y cuántas opciones son.
  const clave = (rotulos, dentro, nums, ri = -1) => (v, K) => {
    let h = '';
    [20, 128, 236].forEach((x, i) => {
      const f = [v.a, v.b, v.c][i], n = i === ri && v.rep > 0.5 ? nums[0] : nums[i];
      h += K.t(x + 42, 22, rotulos[i], 's tm') + K.r(x, 32, 84, 40, 'fc', 8) + K.f(v.ej, K.t(x + 42, 57, dentro[i], ''));
      h += K.f(f, K.r(x + 20, 80, 44, 32, i === 2 ? 'fg' : 'fa', 8) + K.t(x + 42, 102, n, 'b'));
    });
    h += K.f(v.b, K.t(116, 102, '·', 'b tg')) + K.f(v.c, K.t(224, 102, '·', 'b tg'));
    let d = '';
    for (let i = 0; i < 10; i++) d += K.r(22 + i * 30, 124, 26, 28, 'fa', 6) + K.t(35 + i * 30, 143, i, 's');
    return h + K.f(v.d, d) + K.t(170, 180, v.r, 'tg') + K.t(170, 206, v.s, 's tm');
  };

  // ============================================================================================ 1 · sumar o multiplicar
  const signos1 = (v, K) => {
    let h = K.t(170, 22, v.t, 'ta');
    ['banano', 'pera', 'uva', 'galleta', 'galleta'].forEach((n, i) => {
      const x = [12, 76, 140, 214, 278][i];
      h += K.f(i < 3 ? v.a : v.b, caja(K, x, 36, 56, 34, n, i < 3 ? 'fa' : 'fg', 's'));
    });
    h += K.f(v.q, K.l(282, 72, 330, 34, 'lf gr'));
    for (let g = 0; g < 3; g++) h += K.f(v.g, K.r(44 + g * 90, 86, 72, 34, 'fc', 12) + K.c(66 + g * 90, 103, 9, 'fA') + K.c(94 + g * 90, 103, 9, 'fA'));
    return h + K.t(170, 154, v.r, 'b') + K.t(170, 182, v.n, 's tg');
  };
  const helado = (v, K) => {
    let h = caja(K, 10, 14, 78, 36, '4 sabores', 'fa', 's') + caja(K, 104, 14, 78, 36, '2 tamaños', 'fa', 's') + caja(K, 198, 14, 78, 36, v.s > 0.5 ? '5 salsas' : '? salsas', 'fg', 's');
    h += K.t(96, 38, '·', 'b') + K.t(190, 38, '·', 'b') + K.f(v.tot, K.t(308, 38, '= 40', 'b'));
    for (let f = 0; f < 5; f++) for (let c = 0; c < 8; c++) {
      h += K.f(f ? clip(v.k - f) : v.a, K.r(66 + c * 26, 64 + f * 24, 22, 18, f ? 'fg' : 'fa', 4));
    }
    return h + K.t(170, 208, v.r, 'tg');
  };
  const cosas = (v, K) => {
    let h = K.t(87, 20, 'las dos cosas: ·', 's to') + K.t(253, 20, 'una sola: +', 's tg');
    h += K.l(170, 30, 170, 156, 'lm d');
    h += K.f(v.a, caja(K, 6, 32, 156, 34, 'buñuelo y café', 'fo', 's'));
    h += K.f(v.b, caja(K, 178, 32, 156, 34, 'buñuelo o café: uno', 'fg', 's'));
    h += K.f(v.c, caja(K, 6, 74, 156, 34, 'cine hoy y río mañana', 'fo', 's'));
    h += K.f(v.d, caja(K, 6, 116, 156, 34, 'libro, lápiz y regla', 'fo', 's'));
    return h + K.t(170, 186, v.r, 'tg');
  };
  const caminos = (v, K) => {
    let h = '';
    [-16, 0, 16].forEach(d => { h += K.f(v.a, K.pl([[40, 108], [105, 82 + d], [170, 62]], 'la')); });
    [-26, -13, 0, 13, 26].forEach(d => { h += K.f(v.b, K.pl([[170, 62], [235, 86 + d], [300, 108]], 'lg')); });
    [150, 170].forEach(y => { h += K.f(v.d, K.pl([[40, 108], [95, y], [245, y], [300, 108]], 'lf')); });
    h += K.c(40, 108, 9, 'fA') + K.c(170, 62, 9, 'fG') + K.c(300, 108, 9, 'fF');
    h += K.t(26, 88, 'casa', 's') + K.t(170, 24, 'parque', 's') + K.t(308, 136, 'estadio', 's');
    h += K.f(v.a, K.t(82, 46, '3 calles', 's ta')) + K.f(v.b, K.t(272, 46, '5 calles', 's tg')) + K.f(v.d, K.t(170, 190, '2 avenidas directas', 's tf'));
    return h + K.t(170, 216, v.r, 'tg');
  };
  const claveRST = clave(['letra', 'otra letra', 'número'], ['R a V', 'R a V', '1 a 3'], ['5', '4', '3'], 1);
  const clavePar = clave(['rueda 1', 'rueda 2', 'rueda 3'], ['1 a 8', '1 a 8', 'solo pares'], ['8', '8', '4']);
  const luces = (v, K) => {
    const n = Math.max(1, ent(v.n)), m = 2 ** n;
    let h = '';
    for (let j = 0; j < n; j++) h += K.c(170 - (n - 1) * 17 + j * 34, 36, 12, 'fG');
    h += K.t(16, 20, `luces: ${n}`, 's tm', 'start');
    for (let i = 0; i < m; i++) {
      const x = 40 + (i % 4) * 68, y = 60 + Math.floor(i / 4) * 24;
      h += K.r(x, y, 58, 20, 'fc', 6);
      for (let j = 0; j < n; j++) h += K.c(x + 9 + j * 13, y + 10, 5, (i >> j) & 1 ? 'fG' : 'fn');
    }
    return h + K.t(170, 180, v.r, 'b') + K.t(170, 210, v.s, 's tg');
  };
  const soloLuces = (v, K) => {
    const n = ent(v.n);
    let h = K.t(170, 24, 'meta: 128 maneras', 'tg');
    for (let j = 0; j < n; j++) h += K.c(170 - (n - 1) * 17 + j * 34, 62, 13, 'fG') + K.r(163 - (n - 1) * 17 + j * 34, 76, 14, 10, 'fc', 2);
    return h;
  };
  const siNo = (v, K) => {
    let h = K.t(170, 22, 'dos preguntas de sí o no', 'ta');
    ['sí, sí', 'sí, no', 'no, sí', 'no, no'].forEach((s, i) => {
      const x = 10 + i * 82;
      h += caja(K, x, 44, 74, 42, s, 'fc') + (i < 3 ? K.f(v.al, caja(K, x, 44, 74, 42, s, 'fo')) : K.f(v.nin, caja(K, x, 44, 74, 42, s, 'ff')));
    });
    h += K.f(v.al, K.t(133, 112, 'al menos un sí: 3', 's to')) + K.f(v.nin, K.t(293, 112, 'ningún sí: 1', 's tf'));
    return h + K.t(170, 146, v.r, 'b') + K.t(170, 176, v.s, 's tg');
  };

  xpDetalla('icf-ma-azar-1', {
    antes: [
      ['Desde cero: casos y signos',
        mira('Empecemos desde cero. **Contar casos** es averiguar de cuántas **maneras distintas** puede pasar algo. Para eso hay unos **signos**.',
          signos1, { a: 0, b: 0, g: 0, q: 0, t: 'cada manera distinta es un caso', r: '', n: '' }, 196, [
            ['Un caso es una de las maneras distintas en que puede pasar algo.', {}],
            ['Con 3 frutas, escoger una puede pasar de 3 maneras: son 3 casos.', { a: 1, t: '3 frutas: 3 casos' }],
            ['El signo + se lee «más» y junta: 3 frutas más 2 galletas son 5 cosas.', { b: 1, t: 'juntar', r: '3 + 2 = 5', n: '+ se lee «más»' }, '$3 + 2 = 5$'],
            ['El punto · se lee «por». Quiere decir grupos iguales: 3 grupos de 2.', { g: 1, t: '3 grupos de 2', r: '3 · 2 = 6', n: '· se lee «por»' }, '$3 \\cdot 2 = 6$'],
            ['El signo − se lee «menos» y quita: de 5 cosas, si quitas 1, quedan 4.', { g: 0, q: 1, t: 'quitar 1', r: '5 − 1 = 4', n: '− se lee «menos»' }, '$5 - 1 = 4$'],
            ['El signo ÷ se lee «entre» y deshace el «por»: 6 entre 3 grupos da 2.', { q: 0, g: 1, t: 'repartir', r: '6 ÷ 3 = 2', n: '÷ se lee «entre»' }, '$6 \\div 3 = 2$'],
            ['El signo = se lee «es igual a»: los dos lados valen lo mismo.', { t: 'los dos lados valen igual', r: '3 · 2 = 6', n: '= se lee «es igual a»' }],
          ], 'Más junta, por repite grupos, menos quita, entre reparte e igual dice que dos cosas valen lo mismo.'),
        casillas('Calcula cada cuenta.', [['5 + 8', '13'], ['5 · 8', '40'], ['40 ÷ 5', '8']], ['40', '3', '13', '45', '8'],
          'Más junta los dos números, por repite grupos y entre reparte en partes iguales.', '5 + 8 = 13, 5 · 8 = 40 y 40 ÷ 5 = 8.')],
    ],
    luego: {
      'Y multiplica': [['Paso a paso: el número que falta',
        mira('Un helado lleva **sabor, tamaño y salsa**. Con 4 sabores y 2 tamaños salen **40** helados. ¿Cuántas **salsas** hay?',
          helado, { a: 0, k: 1, s: 0, tot: 0, r: 'tres decisiones seguidas' }, 224, [
            ['Armar el helado son tres decisiones, y todas se hacen: se multiplica.', {}],
            ['Primero lo que ya se sabe: 4 sabores por 2 tamaños son 8 parejas.', { a: 1, r: '4 · 2 = 8' }, '$4 \\cdot 2 = 8$'],
            ['El problema dice que en total salen 40 helados distintos.', { tot: 1, r: 'en total: 40 helados' }],
            ['Cada salsa repite las 8 parejas una vez más: aquí van dos tandas.', { k: 2, r: 'una tanda de 8 por cada salsa' }],
            ['Falta el número que por 8 da 40. Se halla dividiendo: 40 entre 8.', { r: '8 · ? = 40' }, '$40 \\div 8 = 5$'],
            ['Caben justo 5 tandas: hay 5 salsas.', { k: 5, s: 1, r: '40 ÷ 8 = 5 salsas' }],
            ['Comprueba multiplicando las tres decisiones: 4 por 2 por 5 son 40.', { r: '4 · 2 · 5 = 40' }, '$4 \\cdot 2 \\cdot 5 = 40$'],
          ], 'Multiplica lo que conoces y divide el total entre ese resultado: sale la decisión que falta.'),
        enFila('Una bicicleta lleva **5** colores, **3** sillas y varios tipos de llanta: hay **45** modelos. Pon colores por sillas y las llantas.',
          ['color · silla', 'llantas'], ['8', '3', '40', '15', '5'], ['15', '3'],
          'Primero multiplica lo que conoces. Luego busca el número que por ese resultado da el total.', '$5 \\cdot 3 = 15$ y $45 \\div 15 = 3$.')],
      ],
      'O suma': [
        ['Paso a paso: ¿una cosa o varias?',
          mira('Antes de hacer la cuenta, lee la situación y pregunta: ¿al final hago **las dos cosas** o escojo **una sola**?',
            cosas, { a: 0, b: 0, c: 0, d: 0, r: '¿las dos o una sola?' }, 196, [
              ['La clave no está en los números, sino en lo que se hace con ellos.', {}],
              ['Llevarse un buñuelo y un café son dos elecciones: se multiplica.', { a: 1, r: 'dos elecciones: ·' }],
              ['Pedir un solo producto, buñuelo o café, es una elección: se suma.', { b: 1, r: 'una elección: +' }],
              ['Si pasan en días distintos, igual son dos elecciones: se multiplica.', { c: 1, r: 'dos días, dos elecciones' }],
              ['Tres elecciones seguidas también se multiplican, una tras otra.', { d: 1, r: 'tres elecciones: · y ·' }],
              ['No cuentes cuántas cosas se nombran: cuenta con cuántas te quedas.', { r: '¿con cuántas me quedo?' }],
            ], 'Si se hacen todas las elecciones, se multiplica; si se toma una sola entre varios grupos, se suma.'),
          toca('Toca las **dos** situaciones en que los números se **multiplican**.',
            ['Donar un solo juguete: un balón o un trompo', 'Elegir una camiseta y unos tenis', 'Pedir una sola bebida: un jugo o una gaseosa', 'Ir al museo temprano y al parque en la tarde'],
            [1, 3], 'En dos de ellas al final se tienen dos cosas o se hacen dos planes.', 'Camiseta y tenis, museo y parque: dos elecciones en cada una.')],
        ['Paso a paso: caminos con paradas',
          mira('Un viaje puede tener **tramos**: pedazos de camino que se recorren uno después del otro. ¿Cuántas maneras hay de llegar?',
            caminos, { a: 0, b: 0, d: 0, r: 'de la casa al estadio' }, 224, [
              ['Hay que ir de la casa al estadio. En la mitad queda un parque.', {}],
              ['De la casa al parque hay 3 calles. Del parque al estadio, 5.', { a: 1, b: 1, r: 'dos tramos seguidos' }],
              ['Pasando por el parque se hacen los dos tramos: 3 por 5 son 15.', { r: 'por el parque: 3 · 5 = 15' }, '$3 \\cdot 5 = 15$'],
              ['También hay 2 avenidas que van directo, sin pasar por el parque.', { d: 1, r: 'directo: 2' }],
              ['En un viaje se va por el parque o directo, no por ambos: se suma.', { r: 'uno u otro: se suma' }],
              ['En total hay 15 más 2: 17 maneras de llegar.', { r: '15 + 2 = 17 maneras' }, '$15 + 2 = 17$'],
            ], 'Tramos seguidos se multiplican; caminos entre los que se escoge se suman.'),
          enFila('Del colegio a la biblioteca: pasando por la plaza hay **4** calles y luego **3**; directo hay **6**. Pon cada cantidad y el total.',
            ['por la plaza', 'directo', 'en total'], ['7', '6', '72', '18', '12', '13'], ['12', '6', '18'],
            'Por la plaza se recorren los dos tramos. Al final escoges un lado u otro.', '$4 \\cdot 3 = 12$, directo 6 y $12 + 6 = 18$.')],
        ['Paso a paso: casillas sin repetir',
          mira('Una **clave** se cuenta casilla por casilla: se escribe cuántas opciones caben en cada una y luego se **multiplica**.',
            claveRST, { a: 0, b: 0, c: 0, d: 0, ej: 0, rep: 0, r: 'una casilla por cada decisión', s: '' }, 218, [
              ['Cada casilla de la clave es una decisión, y todas se llenan.', {}],
              ['Dígitos son los signos 0, 1, 2 y así hasta 9. Con el cero son diez.', { d: 1, r: 'del 0 al 9 hay 10 dígitos' }],
              ['Ejemplo: dos letras distintas entre R, S, T, U y V, y un número del 1 al 3.', { d: 0, ej: 1, r: 'qué cabe en cada casilla' }],
              ['En la primera caben 5 letras. «Distintas» prohíbe repetir: en la segunda quedan 4.', { a: 1, b: 1, r: 'primero 5 y después 4' }],
              ['El número no choca con las letras: tiene sus 3 opciones.', { c: 1, r: 'número: 3' }],
              ['Se multiplican las tres casillas: 5 por 4 por 3 son 60 claves.', { r: '5 · 4 · 3 = 60 claves' }, '$5 \\cdot 4 \\cdot 3 = 60$'],
              ['Si dijera «se pueden repetir», la segunda tendría otra vez 5.', { rep: 1, r: 'repitiendo: 5 en la segunda', s: 'lee si deja repetir' }],
            ], 'Una casilla por decisión; sin repetir, la siguiente casilla del mismo tipo tiene una opción menos.'),
          enFila('Un casillero usa dos letras **distintas** entre M, N, P, Q, R, S y T, y un número del 1 al 4. Pon cada casilla y el total.',
            ['letra', 'otra', 'número', 'claves'], ['196', '6', '4', '17', '168', '7', '49'], ['7', '6', '4', '168'],
            'Cuenta las letras de la lista. La segunda no puede copiar a la primera; el número va aparte.', '$7 \\cdot 6 \\cdot 4 = 168$ claves.')],
        ['Paso a paso: duplicar y duplicar',
          mira('Cada **luz** puede estar prendida o apagada. ¿De cuántas maneras puede quedar un grupo de luces?',
            luces, { n: 1, r: '1 luz: 2 maneras', s: 'prendida o apagada' }, 224, [
              ['Con una sola luz hay 2 maneras: apagada o prendida.', {}],
              ['Con dos luces, cada estado de una va con cada estado de la otra.', { n: 2, r: '2 · 2 = 4', s: '4 maneras' }, '$2 \\cdot 2 = 4$'],
              ['Con tres, las 4 de antes salen con la nueva apagada y con ella prendida.', { n: 3, r: '2 · 2 · 2 = 8', s: '8 maneras' }, '$4 \\cdot 2 = 8$'],
              ['Cada luz nueva duplica, o sea multiplica por 2, lo que había.', { s: 'cada luz: el doble' }],
              ['2 · 2 · 2 se escribe corto 2³. El numerito dice cuántos doses se multiplican.', { r: '2³ = 8', s: '2³ es 2 · 2 · 2' }, '$2^3 = 8$'],
              ['Al revés: si hay 16 maneras, se multiplicaron cuatro doses. Son 4 luces.', { n: 4, r: '2⁴ = 16: son 4 luces', s: '2 · 2 · 2 · 2 = 16' }, '$2^4 = 16$'],
            ], 'Para saber cuántas luces hay, multiplica doses hasta llegar al total y cuenta cuántos usaste.'),
          xpHaz('dibujo', 'Un tablero de luces puede quedar de **128** maneras. Mueve el control hasta las **luces** que tiene.',
            { dib: soloLuces, v: { n: 1 }, metas: { n: 7 }, alto: 172, manijas: [{ k: 'n', min: 1, max: 9, paso: 1, et: 'luces' }],
              dice: () => 'Cada luz nueva duplica las maneras.', pista: 'Empieza en 2 con una luz y ve doblando; cuenta las luces que gastas hasta la meta.' },
            'Siete doses multiplicados dan 128: son 7 luces.')],
        ['Paso a paso: una casilla con regla',
          mira('A veces **una casilla** trae su propia regla. Esa casilla pierde opciones y las demás quedan **igual**.',
            clavePar, { a: 0, b: 0, c: 0, d: 0, ej: 0, rep: 0, r: 'tres ruedas con números', s: '' }, 218, [
              ['Un candado tiene tres ruedas con los números del 1 al 8.', { ej: 1 }],
              ['La regla de este candado: la última rueda solo acepta números pares.', { r: 'la regla es de la última', s: 'pares: 2, 4, 6 y 8' }],
              ['La primera y la segunda no tienen regla: cada una tiene 8 opciones.', { a: 1, b: 1, r: 'sin regla: 8 y 8' }],
              ['La última se queda con 2, 4, 6 y 8: son 4 opciones.', { c: 1, r: 'con regla: 4' }],
              ['Se permite repetir, así que usar un número no le quita nada a otra rueda.', { r: 'repetir permitido', s: 'no se resta nada más' }],
              ['Se multiplica rueda por rueda: 8 por 8 por 4 son 256 claves.', { r: '8 · 8 · 4 = 256 claves' }, '$8 \\cdot 8 \\cdot 4 = 256$'],
              ['Otra regla común, «no puede ser 0», quita una sola opción a esa casilla.', { s: '«no puede ser 0»: una menos' }],
            ], 'Primero mira qué casilla tiene regla, cuenta sus opciones y después multiplica todas.'),
          casillas('Dos ruedas del 1 al 7, se puede repetir, y la **segunda** solo acepta **impares**. Completa.',
            [['opciones de la primera', '7'], ['opciones de la segunda', '4'], ['claves en total', '28']], ['4', '49', '28', '3', '7', '11'],
            'Cuenta los impares uno por uno: 1, 3 y los que siguen. La primera rueda no tiene regla.', 'La segunda tiene 1, 3, 5 y 7: $7 \\cdot 4 = 28$.')],
      ],
      'Más difícil: al menos uno': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes al contar casos. Míralos despacio.',
          errores, cuatro([['sumar dos elecciones', 'multiplicarlas'], ['repetir si es distinto', 'quitar esa opción'], ['sumar y no restar', 'quitar los de ambos'], ['pasar del total', 'revisar el doble']]), 196, [
            ['Error 1: sumar cuando se hacen dos elecciones. Ahí se multiplica.', { f1: 1 }],
            ['Error 2: contar igual las casillas cuando el enunciado dice «distintos».', { f2: 1 }],
            ['Error 3: sumar dos grupos sin restar a quienes están en los dos.', { f3: 1 }],
            ['Error 4: dar un resultado mayor que todo lo que había. Algo se contó dos veces.', { f4: 1 }],
            ['Con las cifras 1, 2, 3 y 4, dos distintas dan 4 por 3: son 12 y no 16.', {}, '$4 \\cdot 3 = 12$'],
            ['Si dos grupos comparten gente, resta los repetidos una sola vez.', {}],
          ], 'Revisa si son dos elecciones o una, si se puede repetir y si alguien quedó contado dos veces.'),
        casillas('De **45** clientes, **28** compraron pan, **21** leche y **9** las dos cosas. Completa.',
          [['solo pan', '19'], ['solo leche', '12'], ['ninguna de las dos', '5']], ['5', '28', '19', '4', '12'],
          'A cada grupo quítale los que están en ambos. Después mira cuántos clientes faltan por contar.', '$28 - 9 = 19$, $21 - 9 = 12$ y $45 - 19 - 12 - 9 = 5$.')],
      ],
    },
    previo: {
      'Más difícil: al menos uno': [['Antes: alguno y ninguno',
        mira('Pronto saldrá la frase «**al menos uno**». Entendamos qué quiere decir y cuál es su **contrario**.',
          siNo, { al: 0, nin: 0, r: '4 formas de responder', s: '2 · 2 = 4' }, 188, [
            ['Dos preguntas de sí o no se pueden responder de 2 por 2 maneras.', {}, '$2 \\cdot 2 = 4$'],
            ['«Al menos uno» quiere decir uno o más: con uno ya se cumple.', { al: 1, r: 'al menos un sí', s: 'uno, dos o más' }],
            ['Las tres primeras tienen al menos un «sí», aunque una tenga dos.', { r: '3 tienen algún sí' }],
            ['Lo contrario es «ninguno»: ni un solo «sí». Solo la última cumple eso.', { nin: 1, r: 'ningún sí: no, no', s: 'el contrario' }],
            ['Juntas completan todo: las 4 formas menos la de ningún «sí» dejan 3.', { r: '4 − 1 = 3', s: 'todas − ninguno' }, '$4 - 1 = 3$'],
          ], '«Al menos uno» y «ninguno» son contrarios: juntos completan todos los casos.'),
        enFila('Ahora son **tres** preguntas de sí o no. Pon cuántas formas hay, cuántas sin ningún «sí» y cuántas con **al menos uno**.',
          ['formas', 'ningún sí', 'algún sí'], ['6', '1', '7', '9', '8', '3'], ['8', '1', '7'],
          'Cada pregunta nueva duplica las formas. Solo una forma es toda de «no».', '$2 \\cdot 2 \\cdot 2 = 8$, una es toda de «no» y $8 - 1 = 7$.')],
      ],
    },
    practica: {
      'Paso a paso: el número que falta': ['arbol-ramas'],
      'Paso a paso: ¿una cosa o varias?': ['se-multiplica'],
      'Paso a paso: caminos con paradas': ['rutas-tramos'],
      'Paso a paso: casillas sin repetir': ['placa-casillas'],
      'Paso a paso: duplicar y duplicar': ['interruptores'],
      'Paso a paso: una casilla con regla': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Contar casillas, multiplicar elecciones seguidas, sumar caminos aparte y restar lo que se contó dos veces.',
  });

  // ============================================================================================ 2 · permutaciones y combinaciones
  const oficios = (v, K) => {
    let h = '';
    [105, 235].forEach((x, i) => { h += K.r(x - 42, 104, 84, 44, 'fc', 10) + K.t(x, 166, i ? 'trapea' : 'barre', 's tm'); });
    for (let i = 0; i < 5; i++) {
      const t = i === 0 ? clip(v.a) : i === 1 ? clip(v.b) : 0, x = mez(70 + i * 50, i ? 235 : 105, t), y = mez(36, 126, t);
      h += K.c(x, y, 15, i === 0 ? 'fa' : i === 1 ? 'fg' : 'fc') + K.t(x, y + 5, i + 1, '');
    }
    h += K.f(v.a, K.t(105, 92, '5 opciones', 's ta')) + K.f(v.b, K.t(235, 92, '4 opciones', 's tg'));
    return h + K.t(170, 196, v.r, 'tg');
  };
  const siete = puestos(['1.º', '2.º', '3.º', '4.º', '5.º', '6.º', '7.º'], ['7', '6', '5', '4', '3', '2', '1']);
  const cuadros = puestos(['lugar 1', 'lugar 2', 'lugar 3', 'lugar 4'], ['8', '7', '6', '5']);
  const prueba = (v, K) => {
    const ficha = (x, y, s, tono) => caja(K, x - 34, y - 14, 68, 28, s, tono, 's');
    let h = K.t(90, 18, 'presidente', 's tm') + K.t(250, 18, 'vocero', 's tm') + K.r(48, 26, 84, 40, 'fc', 8) + K.r(208, 26, 84, 40, 'fc', 8);
    const a = clip(v.a), b = clip(v.b), salto = Math.sin(Math.PI * a) * 12;
    h += ficha(mez(90, 250, a), 46 - salto, 'Ana', 'fa') + ficha(mez(250, 90, a), 46 + salto, 'Luis', 'fg');
    h += K.f(v.va, K.t(170, 86, 'al cambiar: otro resultado', 's tf'));
    const s2 = Math.sin(Math.PI * b) * 12;
    h += K.r(70, 100, 200, 52, 'fc', 24) + ficha(mez(120, 220, b), 126 - s2, 'atlas', 'fa') + ficha(mez(220, 120, b), 126 + s2, 'novela', 'fg');
    h += K.f(v.vb, K.t(170, 176, 'al cambiar: llevas lo mismo', 's to'));
    return h + K.t(170, 206, v.r, 'tg');
  };
  const premios = (v, K) => {
    let h = '';
    const usados = [v.a, v.b, v.c].filter(x => x > 0.5).length;
    for (let i = 0; i < 9; i++) h += K.c(34 + i * 34, 34, 14, i < usados ? 'fn d' : 'fa') + K.t(34 + i * 34, 39, i + 1, 's');
    [[v.a, 80, '9', '1.º premio', 'fg'], [v.b, 170, '8', '2.º premio', 'fa'], [v.c, 260, '7', '3.º premio', 'ff']].forEach(([f, x, n, rot, tono]) => {
      h += K.r(x - 36, 74, 72, 48, 'fc', 8) + K.f(f, K.r(x - 36, 74, 72, 48, tono, 8) + K.t(x, 105, n, 'b')) + K.t(x, 140, rot, 's tm');
    });
    h += K.f(v.b, K.t(125, 105, '·', 'b')) + K.f(v.c, K.t(215, 105, '·', 'b'));
    return h + K.t(170, 168, v.r, 'b') + K.t(170, 196, v.s, 's tg');
  };
  const buscar = tablero([['la meta', '132 maneras', 'fg'], ['10 personas', '10 · 9 = 90: falta', 'ff'], ['11 personas', '11 · 10 = 110: falta', 'ff'], ['12 personas', '12 · 11 = 132: es', 'fo']]);
  const veces = tablero([['2 personas', '2 · 1 = 2 órdenes'], ['3 personas', '3 · 2 · 1 = 6 órdenes'], ['4 personas', '4 · 3 · 2 · 1 = 24 órdenes'], ['los grupos', 'con orden ÷ veces', 'fo']]);
  const juntar = (v, K) => {
    let h = K.t(170, 20, '9 poemas, se publican 3', 'ta') + K.f(v.a, K.t(170, 48, 'con orden: 9 · 8 · 7 = 504', ''));
    ['PQR', 'PRQ', 'QPR', 'QRP', 'RPQ', 'RQP'].forEach((s, i) => { h += K.f(clip(v.b * 6 - i), caja(K, 13 + i * 53, 62, 49, 28, s, v.c > 0.5 ? 'fa' : 'fc', 's')); });
    h += K.f(v.c, `<rect class="xl lg d gr" x="7" y="56" width="327" height="40" rx="14"/>` + K.t(170, 116, 'los mismos 3 poemas: 6 veces', 's tg'));
    h += K.f(v.d, K.t(170, 150, '504 ÷ 6 = 84', 'b to'));
    return h + K.t(170, 180, v.r, 's tm');
  };

  xpDetalla('icf-ma-azar-2', {
    antes: [
      ['Desde cero: puestos y decisiones',
        mira('Empecemos desde cero. Un **puesto** es un lugar que hay que llenar: una silla, un cargo o una posición en una fila.',
          oficios, { a: 0, b: 0, r: 'dos puestos por llenar' }, 210, [
            ['Aquí hay 5 voluntarios y dos puestos: quien barre y quien trapea.', {}],
            ['Llenar un puesto es tomar una decisión: ¿quién va ahí?', { r: 'un puesto, una decisión' }],
            ['Para barrer sirve cualquiera: hay 5 opciones.', { a: 1, r: 'primero: 5 opciones' }],
            ['Para trapear quedan 4, porque quien barre ya está ocupado.', { b: 1, r: 'después: 4 opciones' }],
            ['Son decisiones seguidas, así que se multiplican con el punto, «por».', { r: '5 · 4' }],
            ['5 por 4 son 20 maneras de repartir los dos oficios.', { r: '5 · 4 = 20 maneras' }, '$5 \\cdot 4 = 20$'],
            ['Como nadie ocupa dos puestos, las opciones bajan de una en una.', { r: 'nadie repite: baja de a 1' }],
          ], 'Cada puesto es una decisión; si nadie repite, el siguiente tiene una opción menos.'),
        casillas('Entre **12** personas se eligen quien cocina y quien lava, y nadie hace las dos cosas. Completa.',
          [['opciones para cocinar', '12'], ['opciones para lavar', '11'], ['maneras en total', '132']], ['144', '11', '132', '23', '12'],
          'Después de elegir a quien cocina, esa persona ya no está disponible.', '$12 \\cdot 11 = 132$ maneras.')],
    ],
    luego: {
      'Desde cero: ordenar en fila': [['Paso a paso: la fila completa',
        mira('Cuando se acomodan **todas** las cosas en fila, hay tantos puestos como cosas. Llenemos **7** puestos despacio.',
          siete, { k: 0, r: '7 cuadernos, 7 puestos', s: '' }, 172, [
            ['Hay 7 cuadernos distintos y un estante con 7 puestos.', {}],
            ['En el primer puesto sirven los 7; en el segundo, los 6 que quedan.', { k: 2, r: '7 y luego 6' }],
            ['Siguen 5, 4, 3 y 2: cada puesto gasta un cuaderno.', { k: 6, r: 'baja de uno en uno' }],
            ['En el último queda 1: solo hay una manera de llenarlo.', { k: 7, r: 'el último: 1' }],
            ['Se multiplica por partes: 42, luego 210, 840 y 2 520.', { r: '7 · 6 = 42, 42 · 5 = 210', s: '210 · 4 = 840, 840 · 3 = 2 520' }],
            ['Por 2 da 5 040, y multiplicar por 1 no cambia nada.', { r: '2 520 · 2 = 5 040', s: 'por 1 queda igual' }, '$2\\,520 \\cdot 2 = 5\\,040$'],
            ['A toda esa cadena se le llama 7 factorial y se escribe 7!.', { r: '7! = 5 040', s: 'se lee «7 factorial»' }, '$7! = 5\\,040$'],
          ], 'En una fila con todas las cosas se multiplica desde la cantidad que hay hasta llegar a 1.'),
        enFila('**Seis** bailarines entran en fila, uno por puesto. ¿Cuántas opciones quedan en el **tercer** puesto y en el **último**?',
          ['tercer puesto', 'último'], ['6', '1', '3', '4', '2'], ['4', '1'],
          'Ve restando: antes del tercero ya pasaron dos bailarines.', 'Para el tercero quedan 4 y para el último, 1.')],
      ],
      '¿Importa el orden?': [['Paso a paso: la prueba del cambio',
        mira('Para saber si **importa el orden** hay una prueba: arma un resultado, **cambia dos de lugar** y compara.',
          prueba, { a: 0, b: 0, va: 0, vb: 0, r: 'cambia dos y compara' }, 220, [
            ['Primer caso: Ana queda de presidenta y Luis de vocero.', {}],
            ['Cambiemos: ahora preside Luis y habla Ana. Es otro resultado.', { a: 1, va: 1, r: 'otro resultado' }],
            ['Entonces el orden importa: hay cargos o puestos distintos.', { r: 'cargos distintos: importa' }],
            ['Segundo caso: sacas de la biblioteca un atlas y una novela. Cambiémoslos.', { r: 'ahora, los libros' }],
            ['Te llevas exactamente los mismos libros: no pasó nada nuevo.', { b: 1, vb: 1, r: 'el mismo resultado' }],
            ['Cuando todos cumplen el mismo papel, el orden no importa.', { r: 'mismo papel: no importa' }],
            ['Palabras como «turno» o «puesto» avisan, pero haz siempre el cambio.', { r: 'ante la duda, cambia' }],
          ], 'Si al cambiar dos de lugar sale algo distinto, importa; si queda igual, no importa.'),
        toca('Toca las **dos** situaciones en que el orden **sí** importa.',
          ['Repartir los turnos del lunes y del martes', 'Dos vecinos que cargan juntos una mesa', 'Fijar a qué pueblo se va primero y a cuál después', 'Tres colores de témpera para llevar a clase'],
          [0, 2], 'Cambia dos de lugar en cada una y mira si alguien nota la diferencia.', 'Cambiar los turnos o el recorrido da otro resultado.')],
      ],
      'Con orden': [
        ['Paso a paso: tres premios distintos',
          mira('**Nueve** poemas compiten por tres premios distintos. Solo hay **3** puestos: no se llenan los demás.',
            premios, { a: 0, b: 0, c: 0, r: '9 poemas, 3 premios', s: '' }, 208, [
              ['Hay primero, segundo y tercer premio. Los otros poemas no reciben nada.', {}],
              ['Para el primer premio sirven los 9 poemas.', { a: 1, r: '9' }],
              ['Para el segundo quedan 8: el que ganó ya no puede repetir.', { b: 1, r: '9 · 8' }],
              ['Para el tercero quedan 7.', { c: 1, r: '9 · 8 · 7' }],
              ['9 por 8 son 72, y 72 por 7 son 504 maneras.', { r: '9 · 8 · 7 = 504', s: '72 · 7 = 504' }, '$9 \\cdot 8 \\cdot 7 = 504$'],
              ['Se para en tres números porque son tres premios: no se baja hasta 1.', { s: 'tres premios, tres números' }],
              ['Y no se divide: si dos poemas cambian de premio, el resultado es otro.', { s: 'con premios no se divide' }],
            ], 'Con orden, multiplica tantos números como puestos haya, bajando de uno en uno.'),
          enFila('**Seis** danzas compiten por **cuatro** premios distintos. Pon las opciones de cada premio y el total.',
            ['1.º', '2.º', '3.º', '4.º', 'total'], ['18', '5', '360', '3', '6', '120', '4'], ['6', '5', '4', '3', '360'],
            'Son tantos números como premios, y cada premio entregado deja una danza menos.', '$6 \\cdot 5 \\cdot 4 \\cdot 3 = 360$ maneras.')],
        ['Paso a paso: hallar cuántos eran',
          mira('Ahora **al revés**: se sabe cuántas maneras hay de elegir **monitor y secretario**, y falta saber cuántas personas son.',
            buscar, { f: 0, t: 'monitor y secretario', r: '' }, 232, [
              ['Son dos cargos distintos, así que no se divide nada.', {}],
              ['Hay 132 maneras. El total es un número por el que le sigue hacia abajo.', { f: 1, r: 'personas · (una menos)' }],
              ['Probemos con 10 personas: 10 por 9 son 90. Se queda corto.', { f: 2, r: 'hay que subir' }, '$10 \\cdot 9 = 90$'],
              ['Con 11 personas: 11 por 10 son 110. Todavía falta.', { f: 3 }, '$11 \\cdot 10 = 110$'],
              ['Con 12 personas: 12 por 11 son 132. Justo la meta.', { f: 4, r: 'son 12 personas' }, '$12 \\cdot 11 = 132$'],
              ['La respuesta es la cantidad de personas, el número mayor de la cuenta.', { r: 'respuesta: 12' }],
            ], 'Busca dos números seguidos que multiplicados den el total; el mayor es la cantidad de personas.'),
          enFila('Hay **182** maneras de elegir capitán y suplente. Pon cuántas **personas** son y cuántas quedan para **suplente**.',
            ['personas', 'para suplente'], ['12', '13', '91', '14', '180'], ['14', '13'],
            'Prueba con números mayores que 12 y multiplica cada uno por el anterior.', '$14 \\cdot 13 = 182$.')],
      ],
      'Sin orden se divide': [
        ['Paso a paso: grupos sin cargos',
          mira('Ahora de **9** poemas se escogen **3** para publicar, **sin premios**. Se hace en tres pasos.',
            juntar, { a: 0, b: 0, c: 0, d: 0, r: 'sin premios: el orden no importa' }, 192, [
              ['Los tres elegidos reciben lo mismo: es un grupo sin orden.', {}],
              ['Paso 1: cuenta como si importara el orden: 9 por 8 por 7, son 504.', { a: 1, r: 'paso 1: con orden' }, '$9 \\cdot 8 \\cdot 7 = 504$'],
              ['Mira los poemas P, Q y R: en esa cuenta salieron en 6 órdenes.', { b: 1, r: 'paso 2: los repetidos' }],
              ['Pero son el mismo grupo. Tres cosas se ordenan de 3 · 2 · 1 maneras.', { c: 1, r: '3 · 2 · 1 = 6' }, '$3 \\cdot 2 \\cdot 1 = 6$'],
              ['Paso 3: como cada grupo se contó 6 veces, divide 504 entre 6.', { d: 1, r: 'paso 3: dividir' }, '$504 \\div 6 = 84$'],
              ['Son 84 grupos. Ojo: se divide entre 6, no entre 3.', { r: 'entre 6, no entre 3' }],
            ], 'Cuenta con orden, halla en cuántos órdenes sale un mismo grupo y divide.'),
          enFila('De **13** láminas se escogen **2** para regalar juntas. Pon las parejas con orden, las veces que se repite cada una y los grupos.',
            ['con orden', 'se repite', 'grupos'], ['26', '2', '312', '78', '156', '13'], ['156', '2', '78'],
            'Dos láminas se pueden nombrar empezando por cualquiera de las dos.', '$13 \\cdot 12 = 156$ y $156 \\div 2 = 78$.')],
        ['Paso a paso: escribir la solución',
          mira('Una solución se escribe por renglones. Primero lee si el enunciado pide **decidir el orden** de lo que se escoge.',
            cuadros, { k: 0, r: 'de 8 cuadros, 4 en fila', s: '' }, 172, [
              ['De 8 cuadros se escogen 4 y se cuelgan en orden en una pared.', {}],
              ['Como se decide qué va en cada lugar, el orden importa.', { s: 'importa: no se divide' }],
              ['Primer renglón: para el primer lugar hay 8 opciones.', { k: 1, r: 'primer lugar: 8' }],
              ['Segundo renglón: para los siguientes quedan 7, luego 6 y luego 5.', { k: 4, r: 'después: 7, 6 y 5' }],
              ['Último renglón: se multiplican los cuatro y salen 1 680.', { r: '8 · 7 · 6 · 5 = 1 680' }, '$8 \\cdot 7 \\cdot 6 \\cdot 5 = 1\\,680$'],
              ['No se divide: los mismos 4 cuadros en otro orden forman otra pared.', { s: 'otro orden, otra pared' }],
            ], 'Si se pide el orden, escribe las opciones de cada lugar, multiplícalas y no dividas.'),
          casillas('De **16** fotos se escogen una para la portada y otra para la contraportada. Completa.',
            [['opciones para la portada', '16'], ['opciones para la otra', '15'], ['maneras en total', '240']], ['120', '15', '240', '16', '31'],
            'Portada y contraportada son lugares distintos. La foto usada ya no se repite.', '$16 \\cdot 15 = 240$, sin dividir.')],
      ],
      'Más difícil: filas con condiciones': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes al contar órdenes y grupos.',
          errores, cuatro([['sumar los puestos', 'multiplicarlos'], ['repetir a una persona', 'una opción menos'], ['dividir con cargos', 'solo si no hay orden'], ['no dividir en grupos', 'quitar repetidos']]), 196, [
            ['Error 1: sumar las opciones de los puestos. Se multiplican.', { f1: 1 }],
            ['Error 2: dejar que una misma persona llene dos puestos.', { f2: 1 }],
            ['Error 3: dividir cuando hay cargos o premios distintos.', { f3: 1 }],
            ['Error 4: contar parejas sin cargos como si hubiera orden.', { f4: 1 }],
            ['Con 18 personas, jefe y ayudante no son 18 + 17: son 18 por 17.', {}, '$18 \\cdot 17 = 306$'],
            ['Antes de dividir, cambia dos de lugar: si sale otra cosa, no dividas.', {}],
          ], 'Pregunta siempre si importa el orden: de eso depende que se divida o no.'),
        casillas('Hay **20** personas. Compara: elegir **capitán y suplente**, o elegir **dos que carguen juntos**.',
          [['capitán y suplente', '380'], ['dos que cargan juntos', '190']], ['39', '190', '400', '380', '760'],
          'En un caso cambiar los nombres da otro resultado; en el otro, no.', '$20 \\cdot 19 = 380$ y, sin orden, $380 \\div 2 = 190$.')],
      ],
    },
    previo: {
      'Sin orden se divide': [['Antes: veces repetidas',
        mira('Para contar **grupos** hay que usar **÷**, que se lee «entre», y saber en cuántos órdenes sale un mismo grupo.',
          veces, { f: 0, t: 'un mismo grupo, varios órdenes', r: '' }, 232, [
            ['Dividir es repartir en montones iguales: 12 fichas de a 2 son 6 montones.', {}, '$12 \\div 2 = 6$'],
            ['Una pareja, Sol y Luz, se puede nombrar de 2 maneras.', { f: 1 }, '$2 \\cdot 1 = 2$'],
            ['Tres personas se pueden nombrar de 6 maneras distintas.', { f: 2 }, '$3 \\cdot 2 \\cdot 1 = 6$'],
            ['Con cuatro personas ya son 24 maneras de nombrar el mismo grupo.', { f: 3 }, '$4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$'],
            ['Si cuentas con orden, cada grupo aparece todas esas veces.', { r: 'cada grupo sale repetido' }],
            ['Para contar grupos, divide la cuenta con orden entre las veces repetidas.', { f: 4, r: 'así quedan los grupos' }],
          ], 'Un grupo de 2 se repite 2 veces; de 3, 6 veces; de 4, 24 veces.'),
        casillas('Calcula cada cuenta.', [['5 · 4 · 3 · 2 · 1', '120'], ['60 ÷ 2', '30'], ['72 ÷ 6', '12']], ['30', '15', '120', '12', '66', '20'],
          'La primera es una cadena que baja de uno en uno. Las otras reparten en montones iguales.', '120 órdenes; 60 ÷ 2 = 30 y 72 ÷ 6 = 12.')],
      ],
    },
    practica: {
      'Paso a paso: la fila completa': ['fila-factorial'],
      'Paso a paso: la prueba del cambio': ['orden-no-importa'],
      'Paso a paso: tres premios distintos': ['podio-puestos'],
      'Paso a paso: hallar cuántos eran': ['cuantos-candidatos'],
      'Paso a paso: grupos sin cargos': ['divide-ordenes'],
      'Paso a paso: escribir la solución': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Llenar puestos, probar si el orden importa, multiplicar bajando y dividir los grupos repetidos.',
  });

  // ============================================================================================ 3 · probabilidad simple
  const partes = (v, K) => {
    const n = Math.max(1, ent(v.n)), w = 280 / n;
    let h = K.t(170, 20, 'una barra en partes iguales', 's tm');
    for (let i = 0; i < n; i++) h += K.r(30 + i * w, 32, w - 3, 42, i < ent(v.k) ? 'fA' : 'fc', 6);
    return h + K.t(170, 106, v.a, 'b') + K.t(170, 138, v.b, 'ta') + K.t(170, 166, v.c, 's tg');
  };
  const escala = (v, K) => {
    let h = '';
    for (let i = 0; i < 20; i++) h += K.f(v.d, K.c(44 + (i % 10) * 28, 24 + Math.floor(i / 10) * 26, 10, i < ent(v.k) ? 'fG' : 'fc'));
    h += K.l(30, 112, 310, 112, 'gr');
    for (let i = 0; i <= 10; i++) h += K.l(30 + i * 28, i % 5 ? 107 : 103, 30 + i * 28, i % 5 ? 117 : 121, 'lm');
    h += K.t(30, 138, '0', '') + K.t(170, 138, '0.5', '') + K.t(310, 138, '1', '') + K.f(v.p, K.t(58, 138, '0.1', 's ta') + K.t(114, 138, '0.3', 's ta') + K.t(142, 138, '0.4', 's ta'));
    h += K.f(v.q, K.c(30 + 280 * v.m, 112, 8, 'fF') + K.l(30 + 280 * v.m, 90, 30 + 280 * v.m, 102, 'lf gr') + K.t(30 + 280 * v.m, 84, '0.35', 's tf'));
    return h + K.t(170, 174, v.r, 'tg');
  };
  const tuEscala = (v, K) => {
    let h = K.t(170, 20, '20 canicas: 13 doradas', 'ta');
    for (let i = 0; i < 20; i++) h += K.c(44 + (i % 10) * 28, 40 + Math.floor(i / 10) * 24, 9, i < 13 ? 'fG' : 'fc');
    h += K.l(30, 122, 310, 122, 'gr');
    for (let i = 0; i <= 20; i++) h += K.l(30 + i * 14, i % 2 ? 119 : 115, 30 + i * 14, i % 2 ? 125 : 129, 'lm');
    h += K.t(30, 152, '0', '') + K.t(170, 152, '0.5', '') + K.t(310, 152, '1', '');
    return h + K.t(170, 180, `tu punto: ${Math.round(v.x * 100) / 100}`, 's tg');
  };
  const dosUrnas = (v, K) => {
    const n = ent(v.n);
    let h = K.f(v.a, K.t(170, 18, 'urna A: 4 naranjas de 16', 's'));
    for (let i = 0; i < 16; i++) h += K.f(v.a, K.c(40 + (i % 8) * 37, 36 + Math.floor(i / 8) * 22, 9, i < 4 ? 'ff' : 'fo'));
    h += K.l(20, 76, 320, 76, 'lm d') + K.f(v.b, K.t(170, 94, `urna B: ${n} bolas`, 's'));
    for (let i = 0; i < n; i++) h += K.f(v.b, K.c(40 + (i % 8) * 37, 112 + Math.floor(i / 8) * 22, 9, i < 6 ? 'ff' : 'fo'));
    return h + K.t(170, 196, v.r, 'tg');
  };
  const tuUrnas = (v, K) => {
    let h = K.t(170, 18, 'urna A: 5 naranjas de 8', 's');
    for (let i = 0; i < 8; i++) h += K.c(40 + i * 37, 38, 10, i < 5 ? 'ff' : 'fo');
    h += K.l(20, 58, 320, 58, 'lm d') + K.t(170, 78, 'urna B: 10 naranjas y tus verdes', 's');
    for (let i = 0; i < 10 + ent(v.g); i++) h += K.c(40 + (i % 8) * 37, 98 + Math.floor(i / 8) * 24, 10, i < 10 ? 'ff' : 'fo');
    return h;
  };
  const doce = (v, K) => {
    let h = '';
    for (let i = 0; i < 12; i++) {
      const n = i + 1, x = 22 + (i % 6) * 50, y = 22 + Math.floor(i / 6) * 44;
      const on = Math.max(n % 2 === 0 ? v.p : 0, n % 4 === 0 ? v.m : 0, v.todas, n > 9 ? v.g : 0);
      h += caja(K, x, y, 44, 36, n, 'fc') + K.f(on, caja(K, x, y, 44, 36, n, 'fa'));
    }
    return h + K.t(170, 134, v.r, '') + K.t(170, 162, v.s, 's tg');
  };
  const dados = (v, K) => {
    let h = K.t(152, 16, 'filas: dado 1, columnas: dado 2', 's tm');
    for (let a = 1; a <= 6; a++) {
      h += K.t(92 + (a - 1) * 24, 36, a, 's tg') + K.t(66, 56 + (a - 1) * 24, a, 's ta');
      for (let b = 1; b <= 6; b++) {
        const x = 80 + (b - 1) * 24, y = 41 + (a - 1) * 24, s = a + b;
        const on = Math.max((a === 2 && b === 4) || (a === 4 && b === 2) ? v.par : 0, s === 6 ? v.s6 : 0, s === 11 ? v.s11 : 0, a > 4 && b > 4 ? v.g : 0);
        h += K.r(x, y, 22, 20, 'fc', 4) + K.f(on, K.r(x, y, 22, 20, 'fA', 4)) + (a === 3 && b === 3 ? K.f(v.t3, K.r(x, y, 22, 20, 'fG', 4)) : '');
      }
    }
    h += K.f(v.s6, K.t(282, 74, 'suma 6: 5', 's ta')) + K.f(v.s11, K.t(282, 104, 'suma 11: 2', 's tf')) + K.f(v.g, K.t(282, 134, 'ambos 5 o 6: 4', 's tg'));
    return h + K.t(170, 208, v.r, 'tg');
  };
  const completa = (v, K) => {
    const w = 280 * v.a;
    let h = K.r(30, 40, 280, 48, 'fc', 8);
    for (let i = 1; i < 8; i++) h += K.f(v.u, K.l(30 + i * 35, 40, 30 + i * 35, 88, 'lm'));
    h += K.r(30, 40, w, 48, 'fg', 8) + K.t(30 + w / 2, 112, v.x, 's tg') + K.t(30 + w + (280 - w) / 2, 28, v.y, 's ta');
    return h + K.t(170, 144, v.r, 'b') + K.t(170, 172, v.s, 's tm');
  };
  const quince = (v, K) => {
    let h = '';
    for (let i = 0; i < 15; i++) {
      const x = 82 + (i % 5) * 44, y = 26 + Math.floor(i / 5) * 30;
      h += K.c(x, y, 11, i < 9 ? 'fa' : i < 13 ? 'ff' : 'fG') + (i < 9 ? K.f(v.x, K.l(x - 12, y + 12, x + 12, y - 12, 'lf gr')) : '');
    }
    return h + K.t(170, 132, v.a, '') + K.t(170, 160, v.b, 'ta') + K.t(170, 188, v.c, 'tg');
  };
  const comparar = (v, K) => {
    const n = Math.max(5, ent(v.n)), k = Math.round(n * 0.6);
    let h = K.t(170, 20, `urna A: ${k} doradas de ${n}`, 's');
    for (let i = 0; i < n; i++) h += K.r(30 + i * 280 / n, 30, 280 / n - 2, 30, i < k ? 'fG' : 'fc', 3);
    h += K.f(v.b, K.t(170, 86, 'urna B: 13 doradas de 20', 's'));
    for (let i = 0; i < 20; i++) h += K.f(v.b, K.r(30 + i * 14, 96, 12, 30, i < 13 ? 'fG' : 'fc', 3));
    return h + K.t(170, 154, v.r, 'b') + K.t(170, 182, v.s, 's tg');
  };

  xpDetalla('icf-ma-azar-3', {
    antes: [
      ['Desde cero: partes de un total',
        mira('Empecemos desde cero. Para medir qué tan fácil es algo se usan **partes de un total**: fracciones, decimales y porcentajes.',
          partes, { n: 4, k: 0, a: '4 partes iguales', b: '', c: '' }, 180, [
            ['Una barra se corta en 4 partes del mismo tamaño: ese es el total.', {}],
            ['Si pintas 3 de las 4, tienes la fracción 3/4, «tres de cuatro».', { k: 3, a: '3/4', b: '3 de 4' }, '$\\tfrac34$'],
            ['Arriba van las partes pintadas y abajo todas las partes. La raya es «entre».', { b: 'arriba pintadas, abajo todas', c: '3/4 es 3 ÷ 4' }],
            ['Al dividir 3 entre 4 sale 0.75: es el decimal de la misma parte.', { a: '3 ÷ 4 = 0.75', b: 'decimal', c: 'el punto separa las partes' }, '$3 \\div 4 = 0.75$'],
            ['Multiplicado por 100 es el porcentaje: 75 %, o sea 75 de cada 100.', { a: '75 %', b: '75 de cada 100', c: '0.75 · 100 = 75' }, '$0.75 \\cdot 100 = 75$'],
            ['Si cortas cada parte en dos, ves 6/8: la zona pintada es la misma.', { n: 8, k: 6, a: '6/8 = 3/4', b: 'la misma parte', c: '' }],
            ['Simplificar es dividir arriba y abajo entre el mismo número: aquí, 2.', { c: 'simplificar: ambos ÷ 2' }, '$\\tfrac68 = \\tfrac34$'],
          ], 'Una misma parte se escribe como fracción, como decimal o como porcentaje.'),
        casillas('Escribe la misma parte de otras formas.', [['7 ÷ 10', '0.7'], ['0.7 en porcentaje', '70 %'], ['10/16 simplificada', '5/8']], ['70 %', '7 %', '0.7', '5/8', '1.7', '4/8'],
          'Divide para el decimal, multiplica por 100 para el porcentaje y reparte arriba y abajo para simplificar.', '0.7 es 70 %, y 10/16 entre 2 es 5/8.')],
    ],
    luego: {
      'Favorables entre posibles': [
        ['Paso a paso: la escala de 0 a 1',
          mira('La probabilidad se puede marcar en una **escala**: una recta que va de **0** a **1** partida en pasos iguales.',
            escala, { d: 0, k: 0, p: 0, q: 0, m: 0, r: 'una recta de 0 a 1' }, 190, [
              ['En la punta izquierda está el 0 y en la derecha el 1.', {}],
              ['La recta tiene 10 pasos iguales y cada paso vale 0.1.', { p: 1, r: 'cada paso: 0.1' }],
              ['Una caja tiene 20 fichas y 7 son doradas: 7 favorables de 20.', { d: 1, k: 7, r: '7 de 20' }, '$\\tfrac{7}{20}$'],
              ['Para ponerla en la recta se divide 7 entre 20: sale 0.35.', { r: '7 ÷ 20 = 0.35' }, '$7 \\div 20 = 0.35$'],
              ['0.35 queda justo a la mitad entre 0.3 y 0.4.', { q: 1, m: 0.35, r: 'entre 0.3 y 0.4' }],
              ['Está antes de 0.5: sacar dorada es menos fácil que no sacarla.', { r: 'menos de la mitad' }],
            ], 'Divide favorables entre posibles y busca ese decimal en la recta de 0 a 1.'),
          xpHaz('dibujo', 'En una bolsa hay **20** canicas y **13** son doradas. Arrastra el punto hasta la probabilidad de sacar **dorada**.',
            { dib: tuEscala, v: { x: 0 }, metas: { x: 0.65 }, alto: 196,
              manijas: [{ k: 'x', min: 0, max: 1, paso: 0.05, r: 10, en: v => [30 + 280 * v.x, 122], de: x => (x - 30) / 280 }],
              pista: 'Divide las doradas entre todas las canicas y busca ese decimal en la recta.' },
            '13 ÷ 20 = 0.65, un poco más de la mitad.')],
        ['Paso a paso: dos urnas parejas',
          mira('Una **urna** es una caja de la que se saca una bola sin mirar. Dos son **igual de probables** si la parte naranja es igual.',
            dosUrnas, { a: 0, b: 0, n: 6, r: '«igual de probable»' }, 210, [
              ['«Igual de probable» quiere decir que las dos urnas dan la misma fracción.', {}],
              ['La urna A tiene 4 naranjas entre 16 bolas, y simplificando es 1/4.', { a: 1, r: '4/16 = 1/4' }, '$\\tfrac{4}{16} = \\tfrac14$'],
              ['O sea que, de cada cuatro bolas, una es naranja.', { r: 'una de cada cuatro' }],
              ['La urna B solo tiene sus 6 naranjas. Deben ser la cuarta parte.', { b: 1, r: '6 deben ser 1/4' }],
              ['Si 6 es un cuarto, el total son cuatro veces 6: 24 bolas.', { n: 24, r: '6 · 4 = 24 bolas' }, '$6 \\cdot 4 = 24$'],
              ['Las 24 incluyen las naranjas, así que las verdes son 24 − 6 = 18.', { r: 'verdes: 24 − 6 = 18' }, '$24 - 6 = 18$'],
              ['Comprueba: 6 de 24 también es 1/4. Las dos urnas quedan parejas.', { r: '6/24 = 1/4' }, '$\\tfrac{6}{24} = \\tfrac14$'],
            ], 'Halla la fracción de la primera urna, busca el total de la otra y resta las que ya había.'),
          xpHaz('dibujo', 'La urna A tiene **5** naranjas de **8** bolas. Ponle **verdes** a la B, que tiene **10** naranjas, hasta que queden parejas.',
            { dib: tuUrnas, v: { g: 0 }, metas: { g: 6 }, alto: 204, manijas: [{ k: 'g', min: 0, max: 12, paso: 1, et: 'verdes en B' }],
              pista: 'Las naranjas de B son el doble que las de A. Piensa cuántas bolas debe tener B en total.' },
            '10 de 16 es lo mismo que 5 de 8: van 6 verdes.')],
      ],
      'De 0 a 1': [['Paso a paso: tarjetas numeradas',
        mira('Con tarjetas numeradas hay que saber qué es **par**, **impar**, **múltiplo**, **mayor que** y **menor que**.',
          doce, { p: 0, m: 0, todas: 0, g: 0, r: 'tarjetas del 1 al 12', s: '12 casos posibles' }, 176, [
            ['Se saca una tarjeta entre 12, todas igual de fáciles de salir.', {}],
            ['Par es el que se reparte en dos sin que sobre; impar, el que deja 1.', { p: 1, r: 'pares: 2, 4, 6, 8, 10, 12', s: 'los demás son impares' }],
            ['Múltiplo de 4 es lo que sale al contar de 4 en 4.', { p: 0, m: 1, r: 'múltiplos de 4: 4, 8, 12', s: 'contar de 4 en 4' }],
            ['Sirven 3 de 12: la probabilidad es 3/12, que es 1/4.', { s: '3/12 = 1/4' }, '$\\tfrac{3}{12} = \\tfrac14$'],
            ['Que salga el 15 no lo cumple ninguna: 0 de 12 es 0, algo imposible.', { m: 0, r: 'el 15: ninguna', s: '0/12 = 0' }],
            ['«Menor que 20» lo cumplen todas: 12 de 12 es 1, algo seguro.', { todas: 1, r: 'menor que 20: todas', s: '12/12 = 1' }],
            ['«Mayor que 9» no incluye al 9: sirven solo el 10, el 11 y el 12.', { todas: 0, g: 1, r: 'mayor que 9: 10, 11 y 12', s: '3 de 12' }],
          ], 'Marca las tarjetas que cumplen, cuéntalas y divide entre todas.'),
        enFila('Tarjetas del **1 al 8**. Pon la probabilidad de **múltiplo de 5**, de **menor que 4** y de que sea **del 1 al 8**.',
          ['múltiplo de 5', 'menor que 4', 'del 1 al 8'], ['4/8', '1', '3/8', '0', '1/8', '5'], ['1/8', '3/8', '1'],
          'Escribe los números del 1 al 8 y marca los que cumplen cada condición. El 4 no es menor que 4.', 'Sirve el 5; luego 1, 2 y 3; y al final las ocho.')],
      ],
      'Lo contrario y dos dados': [
        ['Paso a paso: la tabla de dos dados',
          mira('Con **dos dados** conviene una tabla. La pareja **(2, 4)** quiere decir 2 en el primer dado y 4 en el segundo.',
            dados, { par: 0, s6: 0, t3: 0, s11: 0, g: 0, r: 'cada casilla es una pareja' }, 222, [
              ['La tabla tiene 6 filas y 6 columnas: 36 parejas, todas igual de fáciles.', {}, '$6 \\cdot 6 = 36$'],
              ['(2, 4) y (4, 2) caen en casillas distintas: cuentan por separado.', { par: 1, r: '(2, 4) y (4, 2): dos casos' }],
              ['Para que sumen 6: (1, 5), (2, 4), (3, 3), (4, 2) y (5, 1).', { par: 0, s6: 1, r: 'suma 6: 5 parejas' }],
              ['La pareja doble (3, 3) tiene una sola casilla: se cuenta una vez.', { t3: 1, r: '(3, 3) una sola vez' }],
              ['Para que sumen 11 solo sirven (5, 6) y (6, 5): son 2 de 36.', { s6: 0, t3: 0, s11: 1, r: 'suma 11: 2 de 36' }],
              ['Los dos dados con 5 o 6: dos opciones en cada uno, 4 parejas.', { s11: 0, g: 1, r: '2 · 2 = 4 parejas' }, '$2 \\cdot 2 = 4$'],
              ['La probabilidad siempre va sobre las 36 parejas, como 4/36.', { r: 'favorables sobre 36' }, '$\\tfrac{4}{36}$'],
            ], 'Cuenta las casillas que cumplen y escribe ese número sobre 36.'),
          xpHaz('rejilla', 'Toca **todas** las parejas en que los dos dados **suman 8**. Filas: primer dado; columnas: segundo.',
            { f: 6, c: 6, cw: 40, ch: 30, izq: 40, filas: ['1', '2', '3', '4', '5', '6'], cols: ['1', '2', '3', '4', '5', '6'], meta: [11, 16, 21, 26, 31], unoAUno: true,
              pista: 'Recorre el primer dado del 1 al 6 y pregunta qué le falta para 8. La pareja volteada es otra.' },
            'Son (2, 6), (3, 5), (4, 4), (5, 3) y (6, 2): 5 de 36.')],
        ['Paso a paso: lo que falta',
          mira('Algo **pasa** o **no pasa**. Las dos probabilidades juntas son **todo**: 1, o también 100 %.',
            completa, { a: 0, u: 0, x: '', y: '', r: 'todo es 1', s: '' }, 188, [
              ['La barra entera es todo lo que puede ocurrir.', {}],
              ['Ese todo se escribe 1, o 8/8 si hay ocho partes, o 100 %.', { u: 1, r: '1 = 8/8 = 100 %' }],
              ['Si graniza con 3/8, no graniza con lo que falta: 5/8.', { a: 0.375, x: 'sí: 3/8', y: 'no: 5/8', r: '8/8 − 3/8 = 5/8' }, '$1 - \\tfrac38 = \\tfrac58$'],
              ['Si un tiro entra con 70 %, falla con 100 % menos 70 %: 30 %.', { u: 0, a: 0.7, x: 'entra: 70 %', y: 'falla: 30 %', r: '100 % − 70 % = 30 %' }],
              ['Lo contrario de «todos llegan» es «alguno no llega», no «nadie llega».', { r: 'todos / alguno no', s: 'son contrarios' }],
              ['Lo contrario de «ninguno» es «al menos uno». Si ninguno es 4/11, falta 7/11.', { a: 0.36, x: 'ninguno: 4/11', y: 'al menos uno: 7/11', r: '11/11 − 4/11 = 7/11', s: '' }, '$1 - \\tfrac{4}{11} = \\tfrac{7}{11}$'],
            ], 'La probabilidad de lo contrario es 1 menos la que ya conoces, o 100 % menos ella.'),
          casillas('Pon en cada renglón la probabilidad de lo **contrario**.',
            [['si pasa 4/7, no pasa', '3/7'], ['si acierta 65 %, falla', '35 %'], ['ninguno 5/12, alguno', '7/12']], ['35 %', '7/4', '3/7', '5/12', '7/12', '45 %'],
            'Piensa cuánto le falta a cada una para completar el todo.', '$\\tfrac77 - \\tfrac47$, 100 % − 65 % y $\\tfrac{12}{12} - \\tfrac{5}{12}$.')],
        ['Paso a paso: sumar los que sirven',
          mira('Cuando sirven **varias clases** a la vez, se resuelve en tres renglones: el **total**, los que **sirven** y la **fracción**.',
            quince, { x: 0, a: '', b: '', c: '' }, 202, [
              ['Una caja tiene 9 canicas azules, 4 naranjas y 2 doradas.', {}],
              ['Renglón 1, el total: 9 más 4 más 2 son 15 canicas.', { a: '9 + 4 + 2 = 15' }, '$9 + 4 + 2 = 15$'],
              ['Piden naranja o dorada: las azules no sirven.', { x: 1, b: 'sirven naranjas o doradas' }],
              ['Renglón 2: sirven 4 naranjas más 2 doradas, que son 6.', { b: 'sirven: 4 + 2 = 6' }, '$4 + 2 = 6$'],
              ['Renglón 3: la probabilidad es 6 de 15.', { c: '6/15' }, '$\\tfrac{6}{15}$'],
              ['6 y 15 se pueden dividir entre 3: queda 2/5.', { c: '6/15 = 2/5' }, '$\\tfrac{6}{15} = \\tfrac25$'],
              ['«Que no sea azul» pide lo mismo. Revisa: 15/15 menos 9/15 da 6/15.', { b: '15/15 − 9/15 = 6/15' }],
            ], 'Suma el total, suma las clases que sirven, divide y simplifica.'),
          casillas('Hay **7** galletas de avena, **8** de coco y **5** de limón. Se quiere una **de coco o de limón**. Completa.',
            [['total de galletas', '20'], ['las que sirven', '13'], ['probabilidad', '13/20']], ['13', '7/20', '20', '13/20', '8', '15'],
            'Junta las tres clases para el total y solo las dos que se nombran para las que sirven.', '8 + 5 = 13, así que es 13 de 20.')],
      ],
      'Más difícil: casos igual de probables': [
        ['Paso a paso: comparar dos urnas',
          mira('¿En cuál urna es **más fácil** sacar dorada? No se decide contando doradas, sino comparando **qué parte** son.',
            comparar, { n: 5, b: 0, r: '¿cuál conviene?', s: '' }, 196, [
              ['La urna A tiene 3 doradas de 5 bolas.', {}],
              ['La urna B tiene 13 doradas de 20 bolas.', { b: 1, r: 'A: 3/5 y B: 13/20' }],
              ['Contar doradas no basta, porque las urnas tienen distinto tamaño.', { r: 'distinto tamaño' }],
              ['Para compararlas se ponen sobre el mismo total: A pasa a 20 partes.', { n: 20, r: '3/5 = 12/20', s: 'arriba y abajo por 4' }, '$\\tfrac35 = \\tfrac{12}{20}$'],
              ['Ahora es fácil: 13 de 20 es un poco más que 12 de 20.', { r: '13/20 es mayor que 12/20', s: 'conviene B' }],
              ['Con decimales sale igual: A es 0.6 y B es 0.65.', { r: '0.6 contra 0.65', s: 'conviene B' }, '$0.6 \\quad 0.65$'],
            ], 'Compara fracciones con el mismo total, o como decimales: gana la mayor.'),
          toca('Premio en la rifa A: **2** de 5 sobres. En la B: **5** de 10. En la C: **9** de 20. Subraya en cuál conviene sacar.',
            ['En la A', 'En la B', 'En la C', 'Da lo mismo en cualquiera'],
            [1], 'Escribe las tres rifas con el mismo número abajo antes de comparar.', 'Sobre 20 son 8, 10 y 9: gana la B.')],
        ['Errores que quitan puntos',
          mira('Estos son los **cuatro errores** más comunes en probabilidad.',
            errores, cuatro([['contar favorables', 'comparar fracciones'], ['dividir entre las otras', 'dividir entre todas'], ['dar más que 1', 'quedar entre 0 y 1'], ['creer que «ya toca»', 'cada vez empieza igual']]), 196, [
              ['Error 1: escoger la urna con más doradas sin mirar cuántas bolas tiene.', { f1: 1 }],
              ['Error 2: con 3 doradas y 7 azules, dorada es 3/10, no 3/7.', { f2: 1 }, '$\\tfrac{3}{10}$'],
              ['Error 3: responder 10/3. Una probabilidad nunca pasa de 1.', { f3: 1 }],
              ['Error 4: pensar que, tras varios sellos, la cara «ya tiene que salir».', { f4: 1 }],
              ['Antes de marcar, pregunta: ¿cuál es el total?, ¿cuáles sirven?', {}],
              ['Si te dan fracciones, compáralas con el mismo total o como decimales.', {}],
            ], 'Total de casos abajo, resultado entre 0 y 1 y comparación por la parte, no por la cantidad.'),
          casillas('Una bolsa tiene **2** fichas doradas y **6** azules. Completa.',
            [['sacar dorada', '1/4'], ['que no sea dorada', '3/4'], ['¿puede valer 5/4?', 'no']], ['3/4', 'sí', '1/3', '1/4', 'no'],
            'El total incluye los dos colores. Una probabilidad tiene un tope.', '2 de 8 es 1/4; lo contrario, 3/4; y nada pasa de 1.')],
      ],
    },
    practica: {
      'Paso a paso: la escala de 0 a 1': ['punto-escala'],
      'Paso a paso: dos urnas parejas': ['iguala-urnas'],
      'Paso a paso: tarjetas numeradas': ['cero-a-uno'],
      'Paso a paso: la tabla de dos dados': ['cuantas-parejas'],
      'Paso a paso: lo que falta': ['lo-que-falta'],
      'Paso a paso: sumar los que sirven': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Contar favorables y posibles, marcar de 0 a 1, usar la tabla de dados, restar lo contrario y comparar partes.',
  });

  // ============================================================================================ 4 · tablas y eventos dependientes
  const cuadrito = (v, K) => {
    let h = '';
    for (let i = 0; i < 3; i++) h += K.f(v.t, K.r(90 + i * 54, 40, 50, 60, i < 2 ? 'fa' : 'fc', 5));
    for (let f = 0; f < 2; f++) for (let c = 0; c < 4; c++) {
      const x = 90 + c * 40, y = 28 + f * 42;
      h += K.f(v.g, K.r(x, y, 38, 40, 'fc', 5)) + (c < 3 ? K.f(v.a, K.r(x, y, 38, 40, 'fa', 5)) : '');
      h += (c < 3 && !f ? K.f(v.b, K.r(x, y, 38, 40, 'fG', 5)) : '') + (c === 3 || f ? K.f(v.c, K.r(x, y, 38, 40, 'ff', 5)) : '');
    }
    return h + K.t(170, 142, v.r, 'b') + K.t(170, 170, v.s, 's tg');
  };
  const gorras = (v, K) => {
    let h = K.t(20, 20, 'niñas: 28 (con gorra: 12)', 's', 'start') + K.t(20, 82, 'niños: 20 (con gorra: 6)', 's', 'start');
    h += K.r(20, 28, 196, 32, 'fc', 6) + K.r(20, 90, 140, 32, 'fc', 6);
    h += K.f(v.m, K.r(20, 90, 140, 32, 'fa', 6)) + K.f(v.g, K.r(20, 28, 84, 32, 'fG', 6) + K.r(20, 90, 42, 32, 'fG', 6));
    h += K.f(v.s, K.r(104, 28, 112, 32, 'ff', 6) + K.r(62, 90, 98, 32, 'ff', 6)) + K.f(v.h, K.r(104, 28, 112, 32, 'ff', 6));
    h += K.l(104, 28, 104, 60, 'lm') + K.l(62, 90, 62, 122, 'lm');
    return h + K.t(170, 156, v.r, 'b') + K.t(170, 186, v.t, 's tg');
  };
  const arbol = (v, K) => {
    let h = K.f(v.a, K.l(30, 112, 130, 58, 'la gr') + K.l(30, 112, 130, 166, 'lg gr') + K.t(68, 72, '6/9', '') + K.t(68, 162, '3/9', ''));
    h += K.f(v.b, K.l(130, 58, 250, 32, 'la') + K.l(130, 58, 250, 84, 'lg') + K.t(184, 34, '5/8', '') + K.t(184, 90, '3/8', '') + K.c(250, 32, 9, 'fA') + K.c(250, 84, 9, 'fG') + K.t(266, 37, 'azul', 's', 'start') + K.t(266, 89, 'dorada', 's', 'start'));
    h += K.f(v.c, K.l(130, 166, 250, 140, 'la') + K.l(130, 166, 250, 192, 'lg') + K.t(184, 142, '6/8', '') + K.t(184, 198, '2/8', '') + K.c(250, 140, 9, 'fA') + K.c(250, 192, 9, 'fG') + K.t(266, 145, 'azul', 's', 'start') + K.t(266, 197, 'dorada', 's', 'start'));
    h += K.c(30, 112, 8, 'fk') + K.f(v.a, K.c(130, 58, 11, 'fA') + K.c(130, 166, 11, 'fG'));
    return h + K.t(170, 224, v.r, 'tg');
  };
  const sacar = (v, K) => {
    let h = K.t(170, 18, '3 doradas y 5 azules', 's tm');
    for (let i = 0; i < 8; i++) {
      const x = 65 + i * 30, sale = i === 0 ? clip(v.q) : 0;
      h += K.f(sale, K.c(x, 40, 11, 'fn d')) + K.c(x, mez(40, 82, sale), 11, i < 3 ? 'fG' : 'fa');
    }
    h += K.f(v.q, K.t(120, 87, 'se queda afuera', 's tf', 'start')) + K.f(v.d, K.t(170, 87, 'vuelve a la bolsa', 's to'));
    return h + K.t(170, 120, v.a, '') + K.t(170, 150, v.b, 'b') + K.t(170, 180, v.r, 's tg');
  };
  const dosLados = (v, K) => {
    let h = K.t(87, 20, 'no cambia', 's to') + K.t(253, 20, 'sí cambia', 's tf') + K.l(170, 28, 170, 118, 'lm d');
    h += K.f(v.a, caja(K, 6, 32, 156, 36, 'un dado, dos veces', 'fo', 's')) + K.f(v.b, caja(K, 178, 32, 156, 36, 'dos monitores', 'ff', 's'));
    h += K.f(v.c, caja(K, 6, 78, 156, 36, 'papelito que regresa', 'fo', 's')) + K.f(v.d, caja(K, 178, 78, 156, 36, 'dos galletas comidas', 'ff', 's'));
    return h + K.t(170, 148, v.r, '') + K.t(170, 176, v.s, 's tg');
  };
  const aro = (v, K) => {
    let h = K.t(130, 20, 'Ana sí', 's ta') + K.t(210, 20, 'Ana no: 3/4', 's tm') + K.t(100, 63, 'Beto sí', 's tg', 'end') + K.t(100, 135, 'Beto no: 3/5', 's tm', 'end');
    for (let f = 0; f < 5; f++) for (let c = 0; c < 4; c++) {
      const x = 110 + c * 40, y = 30 + f * 28, ninguno = c > 0 && f > 1;
      h += K.r(x, y, 38, 26, 'fc', 4) + (c === 0 ? K.f(v.a, K.r(x, y, 38, 26, 'fa', 4)) : '') + (f < 2 ? K.f(v.b, K.r(x, y, 38, 26, 'fG', 4)) : '');
      h += ninguno ? K.f(v.n, K.r(x, y, 38, 26, 'ff', 4)) : K.f(v.al, K.r(x, y, 38, 26, 'fo', 4));
    }
    return h + K.t(170, 196, v.r, 'b') + K.t(170, 224, v.s, 's tg');
  };
  const club = (v, K) => {
    let h = K.t(20, 20, 'mujeres: 14', 's', 'start') + K.t(20, 76, 'hombres: 16', 's', 'start');
    [[14, 6, 28], [16, 4, 84]].forEach(([n, a, y], f) => {
      for (let i = 0; i < n; i++) {
        const x = 20 + i * 19;
        h += K.r(x, y, 16, 24, 'fc', 4) + (i < a ? K.f(v.a, K.r(x, y, 16, 24, 'fG', 4)) : K.f(f ? v.no : Math.max(v.no, v.m), K.r(x, y, 16, 24, !f && v.m > 0.5 ? 'fo' : 'fa', 4)));
      }
    });
    h += K.f(v.a, K.t(320, 20, 'dorado: juega ajedrez', 's tg', 'end'));
    return h + K.t(170, 144, v.r, 'b') + K.t(170, 174, v.s, 's tg');
  };

  xpDetalla('icf-ma-azar-4', {
    antes: [
      ['Desde cero: partes de partes',
        mira('Empecemos desde cero. En este tema se usan **fracciones**: hay que saber **multiplicarlas**, **simplificarlas** y restarlas de 1.',
          cuadrito, { t: 1, g: 0, a: 0, b: 0, c: 0, r: '2/3', s: 'de 3 partes iguales, 2' }, 180, [
            ['La fracción 2/3 dice: de 3 partes iguales, toma 2.', {}],
            ['Ahora un cuadro de 8 partes con 3 de sus 4 columnas pintadas: es 3/4.', { t: 0, g: 1, a: 1, r: '3/4', s: '3 de 4 columnas' }],
            ['La mitad de esos 3/4 es la fila de arriba de lo pintado.', { b: 1, r: '1/2 de 3/4', s: '«de» se vuelve «por»' }],
            ['Se multiplica arriba con arriba y abajo con abajo: quedan 3 de 8.', { r: '1/2 · 3/4 = 3/8', s: '1 · 3 = 3 y 2 · 4 = 8' }, '$\\tfrac12 \\cdot \\tfrac34 = \\tfrac38$'],
            ['El todo es 1, aquí 8/8. Lo que no es esa parte son 5/8.', { c: 1, r: '1 − 3/8 = 5/8', s: 'lo que falta para el todo' }, '$1 - \\tfrac38 = \\tfrac58$'],
            ['Simplificar es dividir arriba y abajo entre lo mismo: 8/14 es 4/7.', { r: '8/14 = 4/7', s: 'los dos entre 2' }, '$\\tfrac{8}{14} = \\tfrac47$'],
            ['«Entre los de la noche» quiere decir que abajo van solo los de la noche.', { r: 'entre los de noche', s: 'cambia el número de abajo' }],
          ], 'Para multiplicar fracciones, arriba con arriba y abajo con abajo; para lo contrario, resta de 1.'),
        casillas('Calcula cada resultado.', [['2/3 · 4/7', '8/21'], ['6/21 simplificada', '2/7'], ['1 − 4/9', '5/9']], ['5/9', '6/10', '8/21', '2/7', '4/9', '3/7'],
          'Multiplica de frente, divide los dos números entre 3 y piensa el 1 como nueve novenos.', '$\\tfrac{2 \\cdot 4}{3 \\cdot 7} = \\tfrac{8}{21}$, $\\tfrac27$ y $\\tfrac59$.')],
    ],
    luego: {
      '¿Sobre quiénes?': [['Paso a paso: escoger entre todos',
        mira('Si la persona se escoge **entre todas**, abajo de la fracción va **todo el grupo**, aunque preguntes por una parte pequeña.',
          gorras, { m: 0, g: 0, s: 0, h: 0, r: '28 + 20 = 48', t: 'personas en total' }, 198, [
            ['Hay 28 niñas y 20 niños: en total, 48 personas.', {}, '$28 + 20 = 48$'],
            ['Usan gorra 12 niñas y 6 niños. Se escoge una persona entre todas.', { g: 1, r: 'abajo siempre 48' }],
            ['Que sea niño: 20 de 48. Dividiendo los dos entre 4 queda 5/12.', { g: 0, m: 1, r: '20/48 = 5/12', t: 'niño' }, '$\\tfrac{20}{48} = \\tfrac{5}{12}$'],
            ['Que no use gorra: usan 12 más 6, o sea 18; no usan 48 menos 18.', { m: 0, s: 1, r: '48 − 18 = 30', t: 'sin gorra, de los dos grupos' }, '$48 - 18 = 30$'],
            ['Entonces es 30 de 48, que dividiendo entre 6 queda 5/8.', { r: '30/48 = 5/8', t: 'sin gorra' }, '$\\tfrac{30}{48} = \\tfrac58$'],
            ['Niña sin gorra: de las 28 niñas quita las 12 que sí usan. Quedan 16.', { s: 0, h: 1, r: '28 − 12 = 16', t: 'niña sin gorra' }, '$28 - 12 = 16$'],
            ['Es 16 de 48, o sea 1/3: abajo siguen las 48 personas.', { r: '16/48 = 1/3', t: 'niña sin gorra' }, '$\\tfrac{16}{48} = \\tfrac13$'],
          ], 'Cuenta quiénes cumplen, sumando o restando grupos, y divide entre todas las personas.'),
        enFila('Hay **15** mujeres y **25** hombres. Van en bici **5** mujeres y **9** hombres. Escoge **entre todos** y completa.',
          ['mujer', 'sin bici', 'mujer en bici'], ['1/3', '1/8', '3/8', '3/5', '13/20', '7/20'], ['3/8', '13/20', '1/8'],
          'Suma primero a todas las personas. «Sin bici» son todas menos las que sí van en bici.', '15/40, 26/40 y 5/40, simplificadas.')],
      ],
      'Con o sin devolver': [
        ['Paso a paso: el árbol de la bolsa',
          mira('Un **árbol** dibuja dos pasos seguidos: cada **rama** es algo que puede salir y lleva escrita su probabilidad.',
            arbol, { a: 0, b: 0, c: 0, r: '6 azules y 3 doradas' }, 236, [
              ['La bolsa tiene 6 bolas azules y 3 doradas. Se sacan dos sin devolver.', {}],
              ['Primera rama: azul con 6 de 9 y dorada con 3 de 9.', { a: 1, r: 'primera vez: sobre 9' }],
              ['Si salió azul, quedan 5 azules y 3 doradas: 8 bolas.', { r: 'tras azul quedan 8' }],
              ['Desde ahí, azul vale 5/8 y dorada 3/8.', { b: 1, r: 'tras azul: 5/8 y 3/8' }],
              ['Si en cambio salió dorada, quedan 6 azules y 2 doradas: otra vez 8.', { r: 'tras dorada quedan 8' }],
              ['Desde esa rama, azul vale 6/8 y dorada 2/8.', { c: 1, r: 'tras dorada: 6/8 y 2/8' }],
              ['Revisa: las dos ramas que salen de un mismo punto suman 1.', { r: '5/8 + 3/8 = 8/8 = 1' }, '$\\tfrac58 + \\tfrac38 = 1$'],
            ], 'En la segunda rama hay una bola menos en total, y una menos del color que ya salió.'),
          xpHaz('fichas', 'Ahora son **7** azules y **4** doradas, **sin devolver**. Pon la probabilidad de cada segunda rama.',
            { slots: [{ x: 90, y: 24, w: 90, et: 'azul tras azul' }, { x: 250, y: 24, w: 90, et: 'dorada tras azul' }, { x: 90, y: 94, w: 90, et: 'azul tras dorada' }, { x: 250, y: 94, w: 90, et: 'dorada tras dorada' }],
              fichas: ['3/10', '7/11', '4/10', '6/10', '4/11', '7/10'], meta: ['6/10', '4/10', '7/10', '3/10'], alto: 134,
              pista: 'Había 11 bolas y ya salió una. Resta solo del color que salió.' },
            'Quedan 10 bolas: 6 y 4 tras azul; 7 y 3 tras dorada.')],
        ['Paso a paso: dos veces seguidas',
          mira('Para que pasen **dos cosas seguidas** se multiplica la primera probabilidad por la segunda. Ojo a si **se devuelve**.',
            sacar, { q: 0, d: 0, a: 'dos bolas, una tras otra', b: '', r: '' }, 192, [
              ['Queremos dos doradas seguidas, sacando de esta bolsa.', {}],
              ['La primera dorada: 3 de las 8 bolas.', { a: 'primera dorada: 3/8' }, '$\\tfrac38$'],
              ['Si se devuelve, la bolsa queda igual y la segunda vuelve a ser 3/8.', { d: 1, a: 'segunda, devolviendo: 3/8' }],
              ['Entonces las dos son 3/8 por 3/8: arriba 9 y abajo 64.', { b: '3/8 · 3/8 = 9/64', r: 'devolviendo' }, '$\\tfrac38 \\cdot \\tfrac38 = \\tfrac{9}{64}$'],
              ['Sin devolver, la dorada que salió falta: quedan 2 doradas de 7 bolas.', { d: 0, q: 1, a: 'segunda, sin devolver: 2/7', b: '', r: '' }, '$\\tfrac27$'],
              ['Las dos son 3/8 por 2/7: sale 6/56, que dividido entre 2 es 3/28.', { b: '3/8 · 2/7 = 3/28', r: 'sin devolver' }, '$\\tfrac38 \\cdot \\tfrac27 = \\tfrac{3}{28}$'],
              ['Si lo segundo es de otro color, cuenta cuántas de ese color quedan.', { r: 'cuenta el color que se pide' }],
            ], 'Devolviendo, la bolsa no cambia; sin devolver, la segunda fracción se calcula con lo que queda.'),
          casillas('Hay **3** fichas rojas y **4** blancas. Se quiere **roja y después blanca**. Completa.',
            [['blanca, devolviendo', '4/7'], ['blanca, sin devolver', '2/3'], ['las dos, devolviendo', '12/49'], ['las dos, sin devolver', '2/7']], ['2/7', '4/7', '12/49', '7/49', '2/3', '3/7'],
            'Mira qué queda en la caja antes del segundo turno y luego multiplica con la primera.', '3/7 · 4/7 = 12/49, y 3/7 · 4/6 = 2/7.')],
        ['Paso a paso: ¿cambia o no cambia?',
          mira('Dos cosas son **independientes** cuando lo primero que pasa **no cambia** la probabilidad de lo segundo.',
            dosLados, { a: 0, b: 0, c: 0, d: 0, r: '¿lo primero cambia lo segundo?', s: '' }, 188, [
              ['La pregunta es siempre: la segunda vez, ¿hay los mismos casos?', {}],
              ['Tirar un dado dos veces: el segundo tiro tiene las mismas 6 caras.', { a: 1, r: 'mismos casos', s: 'independientes' }],
              ['Dos monitores del curso: para el segundo hay uno menos. Eso es ser dependientes.', { b: 1, r: 'cambian los casos', s: 'dependientes' }],
              ['Sacar un papelito, anotarlo y meterlo otra vez: la bolsa queda igual.', { c: 1, r: 'regresa: todo igual', s: 'independientes' }],
              ['Comerse dos galletas de una caja: la primera ya no puede volver a salir.', { d: 1, r: 'no regresa: cambia', s: 'dependientes' }],
              ['Si dependen, igual se multiplica, pero con la segunda ya cambiada.', { r: 'cambiada: otra fracción', s: 'dependientes' }],
            ], 'Son independientes si la segunda vez hay exactamente los mismos casos que la primera.'),
          toca('Toca las **dos** en que lo primero **no cambia** lo segundo.',
            ['Repartir dos turnos sin repetir persona', 'Lanzar un dado y después una moneda', 'Prestar dos libros de un estante, uno tras otro', 'Sacar una ficha, regresarla, revolver y sacar otra'],
            [1, 3], 'En dos de ellas algo se gasta y no vuelve.', 'El dado no toca la moneda, y la ficha regresa.')],
      ],
      'Al menos uno': [
        ['Paso a paso: que fallen los dos',
          mira('Dos personas lanzan **cada una por su lado**. Para saber si **alguna** acierta, primero se calcula que **fallen las dos**.',
            aro, { a: 0, b: 0, n: 0, al: 0, r: '4 · 5 = 20 casillas', s: '' }, 236, [
              ['Ana encesta con 1/4: una columna de cuatro. Beto con 2/5: dos filas de cinco.', { a: 1, b: 1, r: 'aciertos: 1/4 y 2/5' }],
              ['Fallar es lo contrario: Ana falla con 3/4 y Beto con 3/5.', { r: 'fallos: 3/4 y 3/5' }, '$1 - \\tfrac14 = \\tfrac34$'],
              ['Las casillas donde fallan los dos son 9 de las 20.', { n: 1, r: '3/4 · 3/5 = 9/20', s: 'fallan los dos' }, '$\\tfrac34 \\cdot \\tfrac35 = \\tfrac{9}{20}$'],
              ['«Alguno acierta» son todas las demás casillas.', { a: 0, b: 0, al: 1, r: 'alguno: lo demás', s: 'todo menos «fallan los dos»' }],
              ['Se resta del todo, que es 20/20, y quedan 11/20.', { r: '20/20 − 9/20 = 11/20', s: 'al menos uno acierta' }, '$1 - \\tfrac{9}{20} = \\tfrac{11}{20}$'],
              ['No sumes 1/4 y 2/5: contarías dos veces las casillas donde aciertan ambos.', { al: 0, a: 1, b: 1, r: 'no se suman', s: 'la esquina se repite' }],
            ], 'Alguno acierta = 1 menos (falla el primero por falla el segundo).'),
          enFila('Dos timbres suenan con **1/2** y **2/7**, cada uno por su lado. Pon que **fallen** ambos, que suene **alguno** y que **suenen** ambos.',
            ['fallan ambos', 'alguno', 'suenan ambos'], ['11/14', '1/7', '9/14', '1/2', '5/14', '2/7'], ['5/14', '9/14', '1/7'],
            'Para los fallos usa lo contrario de cada uno. Para que suenen ambos, multiplica los aciertos.', '$\\tfrac12 \\cdot \\tfrac57 = \\tfrac{5}{14}$, alguno $\\tfrac{9}{14}$ y ambos $\\tfrac12 \\cdot \\tfrac27 = \\tfrac17$.')],
        ['Paso a paso: escoger dentro de un grupo',
          mira('En un club hay **14** mujeres y **16** hombres; juegan ajedrez **6** mujeres y **4** hombres. Escojamos entre quienes **no** juegan.',
            club, { a: 0, no: 0, m: 0, r: '14 y 16 personas', s: '' }, 190, [
              ['Pinta primero a quienes juegan ajedrez: 6 mujeres y 4 hombres.', { a: 1, r: 'juegan: 6 y 4' }],
              ['La elección es solo entre quienes no juegan. Ese es el nuevo total.', { no: 1, r: 'entre quienes no juegan' }],
              ['No juegan 14 − 6 = 8 mujeres y 16 − 4 = 12 hombres.', { r: '8 mujeres y 12 hombres' }, '$14 - 6 = 8$'],
              ['Renglón 1: el grupo tiene 8 más 12, o sea 20 personas.', { r: 'total: 8 + 12 = 20' }, '$8 + 12 = 20$'],
              ['Renglón 2: queremos que sea mujer; dentro del grupo hay 8.', { m: 1, r: 'sirven: 8', s: 'mujeres que no juegan' }],
              ['Renglón 3: 8 de 20, que dividiendo entre 4 es 2/5.', { r: '8/20 = 2/5', s: 'los 30 del club no van abajo' }, '$\\tfrac{8}{20} = \\tfrac25$'],
            ], 'La frase «entre quienes…» fija el total; después se cuenta cuántos de ese grupo sirven.'),
          casillas('Hay **20** niñas y **15** niños varones; llevan lonchera **7** niñas y **5** niños. Se escoge **entre los varones**. Probabilidad de **lonchera**.',
            [['total del grupo', '15'], ['llevan lonchera', '5'], ['probabilidad de lonchera', '1/3']], ['5', '35', '1/7', '15', '1/3', '12'],
            'Solo cuenta el grupo que se nombra al escoger; lo demás no entra.', 'Entre los 15 niños, 5: es 1/3.')],
      ],
      'Más difícil: completar la tabla': [['Errores que quitan puntos',
        mira('Estos son los **cuatro errores** más comunes con tablas y dos cosas seguidas.',
          errores, cuatro([['bajar solo arriba', 'bajar arriba y abajo'], ['dividir entre todos', 'entre el grupo dicho'], ['sumar dos seguidos', 'multiplicarlos'], ['sumar los aciertos', '1 − fallan todos']]), 196, [
            ['Error 1: sin devolver, restar 1 arriba y olvidar restar 1 también abajo.', { f1: 1 }],
            ['Error 2: usar todo el grupo cuando se escoge solo entre algunos.', { f2: 1 }],
            ['Error 3: sumar las probabilidades de dos cosas seguidas.', { f3: 1 }],
            ['Error 4: sumar aciertos para saber si alguno acierta.', { f4: 1 }],
            ['Moneda y dado: cara y un 6 son 1/2 por 1/6, que da 1/12.', {}, '$\\tfrac12 \\cdot \\tfrac16 = \\tfrac{1}{12}$'],
            ['Sumar daría 4/6: lograr las dos no puede ser más fácil que solo la cara.', {}],
          ], 'Revisa el total de cada paso y recuerda que dos cosas seguidas se multiplican.'),
        casillas('Hay **5** doradas y **4** azules. Se sacan dos **sin devolver**: primero **azul** y después **dorada**.',
          [['primera azul', '4/9'], ['segunda dorada', '5/8'], ['en ese orden', '5/18']], ['5/9', '5/8', '5/18', '4/9', '20/81'],
          'Después de la primera hay una bola menos, pero las doradas siguen completas.', '4/9 · 5/8 = 20/72, que es 5/18.')],
      ],
    },
    practica: {
      'Paso a paso: escoger entre todos': ['grupo-gafas'],
      'Paso a paso: el árbol de la bolsa': ['arbol-bolsa'],
      'Paso a paso: dos veces seguidas': ['devuelve-o-no'],
      'Paso a paso: ¿cambia o no cambia?': ['no-se-afectan'],
      'Paso a paso: que fallen los dos': ['fallan-todos'],
      'Paso a paso: escoger dentro de un grupo': ['completa-solucion'],
      'Errores que quitan puntos': ['caza-error'],
    },
    cierre: 'Mirar entre quiénes se escoge, ver qué queda, multiplicar los pasos y usar «todo menos ninguno».',
  });
}
