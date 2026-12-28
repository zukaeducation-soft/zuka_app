// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-ma-azar.js
// Preicfes · Matemáticas · mundo icf-ma-azar: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Cuatro puestas en escena: la heladería de la feria (sumar o multiplicar), la carpa de premios (puestos, filas y grupos),
// la ruleta nocturna (favorables entre posibles) y la libreta de doble entrada (tablas, ramas y cosas que no se afectan).
(() => {
  // Los pasos que se cambian son los de la versión ampliada (js/explora-det-icf-ma-azar.js); sin ella no hay nada que cambiar.
  if (typeof XP_DETALLE === 'undefined' || !XP_DETALLE['icf-ma-azar-1']) return;
  const R = Math.round;
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
  const riel = (K, x0, x1, y, n) => {
    let s = K.l(x0, y, x1, y, 'lm gr');
    for (let i = 0; i <= n; i++) { const x = x0 + i / n * (x1 - x0); s += K.l(x, y - 3, x, y + 3, 'lm'); }
    return s;
  };
  // Manija que corre en línea recta: horizontal (o vertical con cara 'v'), de min a max, dx por paso.
  const man = (k, min, max, x0, dx, y, cara = 'h') => (cara === 'h'
    ? { k, min, max, paso: 1, cara, en: v => [x0 + (v[k] - min) * dx, y], de: x => (x - x0) / dx + min }
    : { k, min, max, paso: 1, cara, en: v => [y, x0 + (v[k] - min) * dx], de: (x, yy) => (yy - x0) / dx + min });
  const fija = (id, con, pre) => { const L = EXPLORA[id]; if (con) L.pasos[1].conecta = con; L.pasos[L.pasos.length - 2].prepara = pre; };

  // ═════════════ Lección 1 · la heladería de la feria ═════════════
  const copa = (K, x, y, c = 'fa') => K.p([[x - 7, y - 4], [x + 7, y - 4], [x + 2, y + 9], [x - 2, y + 9]], 'fc') + K.c(x, y - 8, 6, c);
  const vitrina = (v, K) => {
    const a = R(v.a), b = R(v.b);
    let s = K.t(64, 22, 'sabores', 's tm') + K.t(170, 22, 'toppings', 's tm');
    for (let j = 0; j < b; j++) s += K.p([[122 + j * 30 - 6, 44], [122 + j * 30 + 6, 44], [122 + j * 30, 33]], 'fg');
    for (let i = 0; i < a; i++) { s += K.c(80, 66 + i * 30, 8, 'ff'); for (let j = 0; j < b; j++) s += copa(K, 122 + j * 30, 68 + i * 30); }
    s += K.t(170, 168, `${a} · ${b} = ${a * b} copas`, 'b ta');
    if (v.s > 0.5) s += K.t(170, 192, `una sola cosa: ${a} + ${b} = ${a + b}`, 's tg');
    return s;
  };
  const llantas = (v, K) => {
    const c = R(v.c);
    let s = K.t(20, 20, '5 colores por 3 sillas, en cada tabla', 's tm', 'start');
    for (let t = 0; t < c; t++) {
      const x0 = 30 + t * 48;
      s += K.r(x0 - 2, 30, 34, 54, 'fc', 4);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) s += K.r(x0 + j * 10 + 1, 33 + i * 10, 8, 8, 'fa', 2);
      s += K.t(x0 + 15, 100, `ll. ${t + 1}`, 's tm');
    }
    return s + riel(K, 45, 285, 124, 5) + K.t(170, 154, `5 · 3 · ${c} = ${15 * c} modelos`, 'b ta');
  };
  const estante = (v, K) => {
    const r = R(v.r);
    let s = K.t(170, 30, `una sola cosa: 6 + ${r} = ${6 + r}`, 'b') + K.l(20, 104, 320, 104, 'lm');
    for (let i = 0; i < 6; i++) s += K.r(30 + i * 18, 50, 14, 54, 'fa', 2);
    for (let i = 0; i < r; i++) s += K.r(30 + (6 + i) * 18, 74, 14, 30, 'fg', 2);
    s += K.t(81, 122, 'libros', 's ta') + (r > 1 ? K.t(30 + (6 + r / 2) * 18, 122, 'revistas', 's tg') : '');
    return s + riel(K, 138, 282, 148, 8);
  };
  const tramos = (v, K) => {
    const k = R(v.k), A = [30, 70], P = [170, 70], B = [310, 70];
    let s = '';
    for (let i = 0; i < 4; i++) s += K.pl([A, [100, 46 + i * 16], P], 'la');
    for (let i = 0; i < k; i++) s += K.pl([P, [240, 70 - (k - 1) * 7 + i * 14], B], 'lg');
    for (let i = 0; i < 2; i++) s += K.pl([A, [170, 124 + i * 10], B], 'lm d');
    s += K.c(...A, 9, 'ff') + K.c(...P, 9, 'fc') + K.c(...B, 9, 'ff');
    s += K.t(34, 98, 'colegio', 's tm') + K.t(170, 32, 'plaza', 's tm') + K.t(304, 98, 'biblioteca', 's tm');
    return s + riel(K, 60, 270, 160, 7) + K.t(170, 186, `4 · ${k} + 2 = ${4 * k + 2}`, 'b ta');
  };
  const LET = 'MNPQRSTUV';
  const casilleros = (v, K) => {
    const n = R(v.n);
    let s = '';
    for (let i = 0; i < n; i++) s += K.r(26 + i * 32, 22, 26, 26, 'fc', 5) + K.t(39 + i * 32, 41, LET[i], 's');
    s += riel(K, 84, 308, 62, 7);
    const caja = (x, val, et) => K.r(x - 26, 82, 52, 40, 'fa', 6) + K.t(x, 108, val, 'b') + K.t(x, 140, et, 's tm');
    s += caja(60, n, 'letra 1') + K.t(102, 108, '·', 'b') + caja(144, n - 1, 'letra 2') + K.t(186, 108, '·', 'b') + caja(228, 4, 'número');
    return s + K.t(170, 172, `${n} · ${n - 1} · 4 = ${n * (n - 1) * 4}`, 'b ta');
  };
  const ruedas = (v, K) => {
    const n = R(v.n);
    let s = K.t(20, 20, 'rueda 1: cualquiera', 's tm', 'start') + K.t(20, 84, 'rueda 2: solo impares', 's tm', 'start');
    for (let i = 1; i <= n; i++) {
      const x = 8 + i * 24;
      s += K.r(x - 10, 30, 20, 22, 'fa', 4) + K.t(x, 46, i, 's') + K.r(x - 10, 94, 20, 22, i % 2 ? 'fg' : 'fc', 4) + K.t(x, 110, i, 's');
    }
    return s + riel(K, 80, 296, 138, 9) + K.t(170, 166, `${n} · ${Math.ceil(n / 2)} = ${n * Math.ceil(n / 2)}`, 'b ta');
  };
  const venn = (v, K) => {
    const x = R(v.x), cb = 250 - x * 14;
    let s = K.arc(120, 80, 58, 0, 360, 'la gr') + K.arc(cb, 80, 46, 0, 360, 'lg gr');
    s += K.t(100, 14, 'cantan: 10', 's ta') + K.t(Math.min(cb + 20, 296), 24, 'bailan: 7', 's tg');
    s += K.t(92, 86, 10 - x, 'b ta') + K.t(cb + 18, 86, 7 - x, 'b tg') + (x ? K.t((cb - 46 + 178) / 2, 86, x, 'b') : '');
    return s + K.t(170, 182, `10 + 7 − ${x} = ${17 - x}`, 'b');
  };
  // Las ocho formas de responder tres preguntas de sí (S) o no (N), en desorden: solo una no tiene ningún «sí».
  const FORMAS = ['SNS', 'NNS', 'SSS', 'NSN', 'NNN', 'SSN', 'NSS', 'SNN'];
  const placa = (v, K) => {
    const n = R(v.n), c = 15;
    let s = K.t(30, 20, 'la fila y la columna de la A', 's tm', 'start');
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += K.r(30 + j * c, 30 + i * c, c - 2, c - 2, i === 0 || j === 0 ? 'fa' : 'fc', 2);
    s += K.t(180, 60, `en total: ${n} · ${n} = ${n * n}`, 's', 'start') + K.t(180, 88, `sin A: ${n - 1} · ${n - 1} = ${(n - 1) ** 2}`, 's tm', 'start');
    s += K.t(180, 116, `con alguna A: ${2 * n - 1}`, 's ta', 'start');
    return s + riel(K, 60, 150, 168, 6);
  };

  xpCambia('icf-ma-azar-1', {
    '^': xpMira('dibujo', 'En la **heladería de la feria** cada copa junta **un sabor y un topping**. Mira cómo crece la vitrina cuando hay más de cada cosa.', { dib: vitrina, v: { a: 1, b: 1, s: 0 }, alto: 200 }, [
      ['En «Operar por partes» un rectángulo de 3 por 4 tenía 12 cuadritos. Aquí cada cuadrito es una copa.', {}],
      ['Con 1 sabor y 1 topping hay una sola copa.', {}],
      ['Con 3 sabores, una columna de tres copas.', { a: 3 }],
      ['Con 4 toppings, cada sabor sale cuatro veces: 3 · 4 = 12 copas.', { b: 4 }, '$3 \\cdot 4 = 12$'],
      ['Si en cambio se pide una sola cosa suelta, hay 3 + 4 = 7 pedidos.', { s: 1 }, '$3 + 4 = 7$'],
    ], 'Sabor **y** topping: se multiplica. Un sabor **o** un topping solo: se suma.'),
    'Una bicicleta lleva **5** colores': xpHaz('dibujo', 'Una bicicleta lleva **5** colores, **3** sillas y un tipo de llanta: hay **45** modelos. Arrastra cuántas llantas hay.', {
      dib: llantas, v: { c: 1 }, alto: 168, metas: { c: 3 }, manijas: [man('c', 1, 6, 45, 48, 124)],
      lee: v => `$5 \\cdot 3 \\cdot ${v.c} = ${15 * v.c}$`, dice: v => `Cada llanta suma otra tabla de 15 modelos: van ${15 * v.c}.`,
    }, '$5 \\cdot 3 \\cdot 3 = 45$: la elección que falta se halla dividiendo.'),
    '6 libros y 3 revistas': xpHaz('dibujo', 'Llevas **una sola** cosa del estante: un libro **o** una revista. Hay **6** libros. Arrastra las revistas hasta que haya **10** opciones.', {
      dib: estante, v: { r: 0 }, alto: 160, metas: { r: 4 }, manijas: [man('r', 0, 8, 138, 18, 148)],
      lee: v => `$6 + ${v.r} = ${6 + v.r}$`, dice: v => (v.r ? `Te llevas una sola cosa: 6 libros más ${v.r} revistas.` : 'Arrastra la raya del estante para poner revistas.'),
    }, '$6 + 4 = 10$: escoger una sola cosa suma las opciones.'),
    'Del colegio a la biblioteca': xpHaz('dibujo', 'Pasando por la plaza hay **4** calles y luego otras; directo hay **2**. Arrastra las calles del segundo tramo hasta que haya **14** maneras.', {
      dib: tramos, v: { k: 1 }, alto: 196, metas: { k: 3 }, manijas: [man('k', 1, 8, 60, 30, 160)],
      lee: v => `$4 \\cdot ${v.k} + 2 = ${4 * v.k + 2}$`, dice: v => `Por la plaza: 4 por ${v.k}. Directo se suman 2 aparte.`,
    }, 'Tramos seguidos se multiplican y el camino aparte se suma: $4 \\cdot 3 + 2 = 14$.'),
    'Un casillero usa dos letras': xpHaz('dibujo', 'Un casillero usa dos letras **distintas** y un número del 1 al 4. Hay **120** casilleros. Arrastra cuántas letras hay.', {
      dib: casilleros, v: { n: 2 }, alto: 186, metas: { n: 6 }, manijas: [man('n', 2, 9, 84, 32, 62)],
      lee: v => `$${v.n} \\cdot ${v.n - 1} \\cdot 4 = ${v.n * (v.n - 1) * 4}$`, dice: v => `La segunda letra pierde la primera: ${v.n} y luego ${v.n - 1}.`,
    }, '$6 \\cdot 5 \\cdot 4 = 120$: sin repetir, cada casilla tiene una opción menos.'),
    'Dos ruedas del 1 al 7': xpHaz('dibujo', 'Dos ruedas van del 1 al mismo número y la **segunda** solo acepta **impares**. Hay **45** claves. Arrastra hasta qué número llegan.', {
      dib: ruedas, v: { n: 3 }, alto: 176, metas: { n: 9 }, manijas: [man('n', 3, 12, 80, 24, 138)],
      lee: v => `$${v.n} \\cdot ${Math.ceil(v.n / 2)} = ${v.n * Math.ceil(v.n / 2)}$`, dice: v => `La primera tiene ${v.n} opciones; la segunda, solo ${Math.ceil(v.n / 2)} impares.`,
    }, 'La casilla con regla pierde opciones y la otra queda igual: $9 \\cdot 5 = 45$.'),
    '10 cantan, 7 bailan': xpHaz('dibujo', '**10** cantan y **7** bailan, y hacen alguna de las dos **14** personas. Corre el círculo del baile hasta que el cruce cuente bien.', {
      dib: venn, v: { x: 0 }, alto: 196, metas: { x: 3 }, manijas: [man('x', 0, 7, 250, -14, 146)],
      lee: v => `$10 + 7 - ${v.x} = ${17 - v.x}$`, dice: v => (v.x ? `Hay ${v.x} en el cruce: al sumar se contaron dos veces.` : 'Sin cruce, nadie hace las dos cosas.'),
    }, 'Los del cruce se cuentan dos veces al sumar: $10 + 7 - 3 = 14$.'),
    'Ahora son **tres** preguntas': xpHaz('rejilla', 'Un formulario tiene **3** preguntas de sí (S) o no (N). Toca **todas** las formas de responder que tienen **al menos un** «sí».', {
      f: 2, c: 4, celda: i => FORMAS[i], meta: FORMAS.map((x, i) => (x.includes('S') ? i : -1)).filter(i => i >= 0),
      lee: c => `$${c.filter(x => x === 1).length} \\text{ de } 2^3 = 8$`, dice: c => `${c.filter(x => x === 1).length} formas marcadas.`,
      pista: 'Busca la única forma que no sirve: la que no tiene ninguna S.',
    }, '$2^3 = 8$ formas y solo NNN no tiene ningún «sí»: $8 - 1 = 7$. Al menos uno es todo menos ninguno.'),
    'Un tablero de luces puede quedar': xpHaz('hoja', 'Un tablero de luces que se prenden o se apagan puede quedar de **128** maneras. Toca el renglón donde está el error.', {
      modo: 'toca', meta: [1], paras: [['Cada luz tiene 2 opciones: prendida o apagada.'], ['Con n luces hay 2 · n maneras de dejar el tablero.'], ['Entonces 2 · n = 128 y el tablero tiene 64 luces.']],
      pista: 'Pon una luz más: ¿las maneras aumentan en 2 o se duplican?',
    }, 'Cada luz nueva duplica las maneras: son $2^n$, no $2 \\cdot n$. $2^7 = 128$: el tablero tiene 7 luces.'),
    'Una placa lleva 2 letras': xpHaz('dibujo', 'Una placa lleva **2** letras que se pueden repetir. Las que tienen **al menos una A** son **11**. Arrastra cuántas letras hay.', {
      dib: placa, v: { n: 2 }, alto: 184, metas: { n: 6 }, manijas: [man('n', 2, 8, 60, 15, 168)],
      lee: v => `$${v.n}^2 - ${v.n - 1}^2 = ${2 * v.n - 1}$`, dice: v => `Todas menos las que no tienen A: ${v.n * v.n} menos ${(v.n - 1) ** 2}.`,
    }, '$36 - 25 = 11$: «al menos una» es todo menos ninguna.'),
    '$': xpMira('dibujo', 'Las letras **distintas** del casillero ya dejaron ver la idea que sigue: cada puesto que se llena gasta una opción.', { dib: casilleros, v: { n: 9 }, alto: 186 }, [
      ['Con 7 letras, la primera casilla tiene 7 opciones.', { n: 7 }],
      ['La segunda ya no puede repetir la primera: quedan 6.', {}],
      ['En la carpa de premios pasará igual: quien gana el oro ya no compite por la plata.', { n: 5 }],
      ['Con eso se cuentan podios, filas y grupos: las permutaciones y las combinaciones.', { n: 4 }],
    ], 'Cada puesto lleno gasta una opción: así empiezan las permutaciones.'),
  });
  fija('icf-ma-azar-1', 'icf-ma-cuentas-2', 'icf-ma-azar-2');
  EXPLORA['icf-ma-azar-1'].practica = {
    'Paso a paso: el número que falta': ['heladeria-copas'],
    'Paso a paso: caminos con paradas': ['puentes-ruta'],
    'Paso a paso: duplicar y duplicar': ['panel-patrones'],
    'Paso a paso: una casilla con regla': ['menu-veto'],
    'Lo que se cuenta dos veces': ['carnet-feria'],
    'Más difícil: al menos uno': ['completa-solucion'],
    'Errores que quitan puntos': ['caza-error'],
  };

  // ═════════════ Lección 2 · la carpa de premios ═════════════
  const podio = (v, K) => {
    const k = R(v.k);
    const B = [[170, 60, 'oro', 6], [110, 80, 'plata', 5], [230, 96, 'bronce', 4]];
    let s = '';
    B.forEach(([x, y, et, n], i) => { s += K.r(x - 28, y, 56, 130 - y, i < k ? 'fg' : 'fc', 4) + K.t(x, 146, et, 's tm') + (i < k ? K.t(x, y - 10, n, 'b tg') : ''); });
    for (let i = 0; i < 6; i++) s += K.c(60 + i * 44, 170, 8, i < k ? 'fz' : 'fa');
    return s + (k >= 3 ? K.t(170, 26, '6 · 5 · 4 = 120 podios', 'b ta') : '');
  };
  const ramas = (v, K) => {
    const r = R(v.r);
    let s = K.t(60, 14, 'cocina', 's tm') + K.t(176, 14, 'lava', 's tm');
    for (let i = 0; i < 5; i++) {
      const y = 30 + i * 30;
      s += K.c(60, y, 9, 'fa') + K.t(60, y + 4, 'ABCDE'[i], 's');
      for (let j = 0; j < r; j++) { const yy = y - (r - 1) * 5 + j * 10; s += K.l(70, y, 170, yy, 'lm') + K.c(176, yy, 3, 'fg'); }
    }
    return s + K.t(260, 96, `5 · ${r} = ${5 * r}`, 'b ta') + riel(K, 210, 310, 172, 4);
  };
  const marcos = (v, K) => {
    const n = R(v.n);
    let s = '';
    for (let i = 0; i < n; i++) s += K.r(22 + i * 38, 40, 32, 44, 'fg', 3) + K.r(27 + i * 38, 45, 22, 34, 'fc', 2) + K.t(38 + i * 38, 68, n - i, 's');
    s += K.t(170, 24, 'opciones en cada marco', 's tm');
    return s + riel(K, 92, 320, 110, 6) + K.t(170, 140, `${n}! = ${fact(n)} órdenes`, 'b ta');
  };
  const bailarines = (v, K) => {
    const k = R(v.k);
    let s = K.t(170, 20, '7 bailarines, uno por puesto', 's tm');
    for (let i = 0; i < 7; i++) {
      const x = 30 + i * 42;
      s += K.r(x, 34, 36, 40, i === k - 1 ? 'fg' : i < k ? 'fa' : 'fc', 5) + (i < k ? K.t(x + 18, 60, 7 - i, 'b') : '') + K.t(x + 18, 92, i + 1, 's tm');
    }
    return s + K.t(170, 144, `puesto ${k}: quedan ${8 - k}`, 'b ta');
  };
  const premios = (v, K) => {
    const k = R(v.k);
    let s = K.t(170, 18, '8 equipos, premios distintos', 's tm');
    for (let i = 0; i < k; i++) s += K.r(40 + i * 56, 40, 44, 60, 'fg', 6) + K.c(62 + i * 56, 40, 9, 'fG') + K.t(62 + i * 56, 82, 8 - i, 'b');
    let p = 1; for (let i = 0; i < k; i++) p *= 8 - i;
    return s + riel(K, 84, 308, 120, 4) + K.t(170, 150, `${Array.from({ length: k }, (_, i) => 8 - i).join(' · ')} = ${p}`, 'b ta');
  };
  const capitanes = (v, K) => {
    const n = R(v.n);
    let s = '';
    for (let i = 0; i < n; i++) s += K.c(30 + i * 18, 24, 6, 'fa');
    s += riel(K, 48, 300, 46, 14);
    s += K.r(60, 70, 90, 40, 'fg', 6) + K.t(105, 96, n, 'b') + K.t(105, 126, 'capitán', 's tm');
    s += K.r(190, 70, 90, 40, 'fa', 6) + K.t(235, 96, n - 1, 'b') + K.t(235, 126, 'suplente', 's tm');
    return s + K.t(170, 152, `${n} · ${n - 1} = ${n * (n - 1)}`, 'b ta');
  };
  const saludos = (v, K) => {
    const n = R(v.n), P = Array.from({ length: n }, (_, i) => [110 + 62 * Math.cos(2 * Math.PI * i / n - Math.PI / 2), 82 + 62 * Math.sin(2 * Math.PI * i / n - Math.PI / 2)]);
    let s = '';
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) s += K.l(...P[i], ...P[j], 'lr');
    P.forEach(q => { s += K.c(...q, 7, 'fa'); });
    s += K.t(196, 64, `con orden: ${n} · ${n - 1}`, 's tm', 'start') + K.t(196, 100, `saludos: ${n * (n - 1) / 2}`, 'b ta', 'start');
    return s + riel(K, 40, 280, 172, 8);
  };
  const PERM = ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'];
  const grupos = (v, K) => {
    const d = R(v.d);
    let s = '';
    for (let i = 0; i < d; i++) { const x = 30 + (i % 5) * 58, y = 20 + Math.floor(i / 5) * 40; s += K.r(x, y, 50, 30, i < 6 ? 'fg' : 'ff', 5) + K.t(x + 25, y + 20, i < 6 ? PERM[i] : 'otra', 's'); }
    return s + riel(K, 40, 274, 128, 9) + K.t(170, 156, 60 % d ? `60 ÷ ${d} no da exacto` : `60 ÷ ${d} = ${60 / d} grupos`, 'b ta');
  };
  const alFinal = (v, K) => {
    const n = R(v.n);
    let s = K.l(20, 92, 320, 92, 'lm');
    for (let i = 0; i < n; i++) {
      const arte = i === n - 1;
      s += K.r(30 + i * 36, 40, 30, 52, arte ? 'fg' : 'fa', 3) + K.t(45 + i * 36, 30, arte ? 1 : n - 1 - i, 's tm');
    }
    s += K.t(45 + (n - 1) * 36, 72, 'A', 's tg');
    return s + riel(K, 96, 312, 118, 6) + K.t(170, 148, `${n - 1}! · 1 = ${fact(n - 1)}`, 'b ta');
  };

  xpCambia('icf-ma-azar-2', {
    '^': xpMira('dibujo', 'En la **carpa de premios** hay seis finalistas y tres premios distintos. Mira cómo se llena el podio, puesto por puesto.', { dib: podio, v: { k: 0 }, alto: 186 }, [
      ['En «Sumar o multiplicar casos» cada casilla tenía sus opciones, y se multiplicaban.', {}],
      ['Para el oro sirve cualquiera de los 6 finalistas.', { k: 1 }],
      ['Quien ganó el oro ya no compite por la plata: quedan 5.', { k: 2 }],
      ['Para el bronce quedan 4: hay 6 · 5 · 4 podios.', { k: 3 }, '$6 \\cdot 5 \\cdot 4 = 120$'],
    ], 'Cada puesto gasta a una persona: $6 \\cdot 5 \\cdot 4 = 120$ podios.'),
    'Entre **12** personas': xpHaz('dibujo', 'Entre **5** personas se elige quien cocina y luego quien lava; nadie hace las dos. Arrastra cuántas ramas salen de cada cocinero.', {
      dib: ramas, v: { r: 1 }, alto: 186, metas: { r: 4 }, manijas: [man('r', 1, 5, 210, 25, 172)],
      lee: v => `$5 \\cdot ${v.r} = ${5 * v.r}$`, dice: v => (v.r === 5 ? 'Con 5 ramas, el cocinero también lavaría.' : `${v.r} ramas por cada uno de los 5 cocineros.`),
    }, 'El que cocina ya no lava: de cada uno salen 4 ramas, $5 \\cdot 4 = 20$.'),
    'Cinco fotos van en una fila': xpHaz('dibujo', 'Unas fotos van en fila, una por marco. Hay **720** órdenes. Arrastra cuántos marcos hay.', {
      dib: marcos, v: { n: 2 }, alto: 152, metas: { n: 6 }, manijas: [man('n', 2, 8, 92, 38, 110)],
      lee: v => `$${v.n}! = ${fact(v.n)}$`, dice: v => `Cada marco tiene una opción menos que el anterior: ${v.n}!.`,
    }, '$6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 720$: una fila completa es un factorial.'),
    '**Seis** bailarines': xpHaz('dibujo', '**Siete** bailarines entran en fila. Arrastra hasta el puesto en el que quedan **3** bailarines para escoger.', {
      dib: bailarines, v: { k: 1 }, alto: 156, metas: { k: 5 }, manijas: [man('k', 1, 7, 48, 42, 108)],
      lee: v => `$7 - ${v.k} + 1 = ${8 - v.k}$`, dice: v => `Antes del puesto ${v.k} ya entraron ${v.k - 1}.`,
    }, 'En el puesto 5 ya entraron 4: quedan $7 - 4 = 3$.'),
    '9 personas, capitán y portero': xpHaz('dibujo', 'Hay **8** equipos y varios premios **distintos**. Arrastra cuántos premios hay para que haya **336** maneras de repartirlos.', {
      dib: premios, v: { k: 1 }, alto: 160, metas: { k: 3 }, manijas: [man('k', 1, 5, 84, 56, 120)],
      lee: v => `$${Array.from({ length: v.k }, (_, i) => 8 - i).join(' \\cdot ')}$`, dice: v => `${v.k} premios: se multiplica bajando desde 8.`,
    }, '$8 \\cdot 7 \\cdot 6 = 336$: se multiplica bajando y se para en el último premio.'),
    '**Seis** danzas': xpHaz('hoja', 'Cuatro premios **distintos** se reparten entre **6** danzas, uno por danza. Toca el renglón donde está el error.', {
      modo: 'toca', meta: [2], paras: [['Los premios son distintos: importa cuál recibe cada danza.'], ['El primer premio tiene 6 danzas posibles; el segundo, 5.'], ['Para los cuatro premios: 6 · 5 · 4 · 3 · 2 · 1 = 720 maneras.']],
      pista: '¿Cuántos puestos hay que llenar? Cuenta cuántos factores hacen falta.',
    }, 'Solo hay 4 premios: se para en el cuarto factor, $6 \\cdot 5 \\cdot 4 \\cdot 3 = 360$. Seguir hasta 1 llenaría puestos que no existen.'),
    'Hay **182** maneras': xpHaz('dibujo', 'Elegir capitán y suplente se puede de **182** maneras. Arrastra cuántas personas hay.', {
      dib: capitanes, v: { n: 2 }, alto: 162, metas: { n: 14 }, manijas: [man('n', 2, 16, 48, 18, 46)],
      lee: v => `$${v.n} \\cdot ${v.n - 1} = ${v.n * (v.n - 1)}$`, dice: v => `${v.n} para capitán y ${v.n - 1} para suplente.`,
    }, 'Dos números seguidos que dan 182: $14 \\cdot 13$.'),
    'De 6 personas se escogen 2': xpHaz('dibujo', 'En una mesa redonda cada persona saluda **una vez** a cada otra y hay **15** saludos. Arrastra cuántas personas hay.', {
      dib: saludos, v: { n: 2 }, alto: 186, metas: { n: 6 }, manijas: [man('n', 2, 10, 40, 30, 172)],
      lee: v => `$\\tfrac{${v.n} \\cdot ${v.n - 1}}{2} = ${v.n * (v.n - 1) / 2}$`, dice: () => 'Ana saluda a Beto es el mismo saludo que Beto a Ana.',
    }, '$\\tfrac{6 \\cdot 5}{2} = 15$: sin orden, cada pareja se contó dos veces.'),
    'De **13** láminas': xpHaz('dibujo', 'De **5** láminas se escogen **3** para regalar juntas; con orden salen **60**. Arrastra cuántas veces aparece el grupo A, B, C.', {
      dib: grupos, v: { d: 1 }, alto: 166, metas: { d: 6 }, manijas: [man('d', 1, 10, 40, 26, 128)],
      lee: v => (60 % v.d ? `$60 \\div ${v.d}$` : `$60 \\div ${v.d} = ${60 / v.d}$`), dice: v => (v.d < 6 ? 'Aún faltan órdenes de A, B y C.' : v.d > 6 ? 'A, B y C solo tienen 6 órdenes: ya sobran.' : 'Son todos los órdenes de A, B y C.'),
    }, 'Cada grupo de 3 aparece $3! = 6$ veces: $60 \\div 6 = 10$ grupos.'),
    'Cuatro libros van en un estante': xpHaz('dibujo', 'El libro de arte va siempre **al final** del estante. Hay **120** órdenes. Arrastra cuántos libros hay.', {
      dib: alFinal, v: { n: 2 }, alto: 158, metas: { n: 6 }, manijas: [man('n', 2, 8, 96, 36, 118)],
      lee: v => `$${v.n - 1}! = ${fact(v.n - 1)}$`, dice: v => `El de arte no se mueve: se ordenan los otros ${v.n - 1}.`,
    }, 'El puesto fijo tiene una sola opción: $5! = 120$, con 6 libros.'),
    '$': xpMira('dibujo', 'Contar grupos sin orden dice **cuántos casos** hay. Ese número es justo lo que pide la probabilidad.', { dib: saludos, v: { n: 6 }, alto: 186 }, [
      ['En la mesa de 6 hay 15 saludos distintos.', {}],
      ['Con 5 personas serían 10, y con 4, solo 6.', { n: 5 }],
      ['Si se sortea un saludo para la foto, cada uno es un caso igual de posible.', { n: 4 }],
      ['Casos que sirven entre todos los casos: eso es lo que sigue, la probabilidad.', { n: 6 }],
    ], 'Contar todos los casos es la mitad del trabajo de la probabilidad.'),
  });
  fija('icf-ma-azar-2', 'icf-ma-azar-1', 'icf-ma-azar-3');
  EXPLORA['icf-ma-azar-2'].practica = {
    'Antes: veces repetidas': ['fichas-iguales'],
    'Sin orden se divide': ['podio-o-comite', 'torneo-cruces'],
    'Paso a paso: grupos sin cargos': ['jurado-bancas', 'lleva-o-deja'],
    'Paso a paso: escribir la solución': ['completa-solucion'],
    'Errores que quitan puntos': ['caza-error'],
  };

  // ═════════════ Lección 3 · la ruleta nocturna ═════════════
  const rueda = (K, cx, cy, r, n, k) => {
    let s = '';
    for (let i = 0; i < n; i++) s += K.sec(cx, cy, r, 90 - i * 360 / n, 90 - (i + 1) * 360 / n, i < k ? 'fg' : 'fc');
    return s + K.c(cx, cy, 5, 'fk') + K.p([[cx - 6, cy - r - 12], [cx + 6, cy - r - 12], [cx, cy - r + 2]], 'ff');
  };
  const ruletaMira = (v, K) => {
    const k = R(v.k);
    let s = rueda(K, 100, 96, 66, 8, k) + K.t(100, 186, `${k} de 8 casillas`, 's tg');
    if (v.g > 0.5) {
      s += K.t(250, 40, 'en 80 giros', 's tm') + K.r(200, 56, 100, 24, 'fc', 3) + K.r(200, 56, 100 * 31 / 80, 24, 'fg', 3);
      s += K.l(200 + 100 * 3 / 8, 50, 200 + 100 * 3 / 8, 86, 'lf') + K.t(250, 110, 'oro: 31 de 80', 's') + K.t(250, 132, 'casi 3/8', 's tf');
    }
    return s;
  };
  const dado = (v, K) => {
    const t = R(v.t);
    let s = K.t(170, 20, 'mayor que la raya', 's tm');
    for (let i = 0; i < 6; i++) s += K.r(40 + i * 44, 36, 36, 36, i + 1 > t ? 'fg' : 'fc', 7) + K.t(58 + i * 44, 60, i + 1, 'b');
    const x = 36 + t * 44;
    return s + K.l(x, 30, x, 80, 'lf gr') + K.t(170, 128, `${6 - t} de 6`, 'b ta');
  };
  const ruleta15 = (v, K) => {
    const k = R(v.k);
    return rueda(K, 110, 92, 66, 15, k) + K.t(260, 80, `${k} de 15`, 'b tg') + K.t(260, 104, 'casillas de oro', 's tm') + riel(K, 40, 310, 176, 15);
  };
  const jarra = (K, x, y, nc, cols, dibuja) => {
    let s = K.p([[x, y], [x + cols * 18 + 8, y], [x + cols * 18 + 4, y + 96], [x + 4, y + 96]], 'fc');
    for (let i = 0; i < nc; i++) s += K.c(x + 13 + (i % cols) * 18, y + 86 - Math.floor(i / cols) * 17, 7, dibuja(i));
    return s;
  };
  const dosUrnas = (v, K) => {
    const g = R(v.g);
    let s = jarra(K, 30, 30, 8, 4, i => (i < 5 ? 'ff' : 'fo')) + jarra(K, 170, 30, 10 + g, 6, i => (i < 10 ? 'ff' : 'fo'));
    s += K.t(70, 148, 'A: 5 de 8', 's tf') + K.t(230, 148, `B: 10 de ${10 + g}`, 's tf');
    return s + riel(K, 170, 314, 172, 12);
  };
  const tarjetas = (v, K) => {
    const n = R(v.n), m = Math.floor(n / 3);
    let s = '';
    for (let i = 1; i <= n; i++) s += K.r(4 + i * 23, 20, 20, 28, i % 3 ? 'fc' : 'fg', 4) + K.t(14 + i * 23, 39, i, 's');
    return s + riel(K, 244, 336, 66, 4) + K.t(170, 104, `múltiplos de 3: ${m} de ${n}`, 'b ta');
  };
  const dados36 = (v, K) => {
    const s0 = R(v.s);
    let s = '', c = 0;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const on = i + j + 2 === s0; c += on; s += K.r(30 + j * 20, 24 + i * 20, 18, 18, on ? 'fg' : 'fc', 3); }
    s += K.t(90, 16, 'segundo dado', 's tm') + K.t(176, 40, `suma ${s0}: ${c} parejas`, 's', 'start') + K.t(176, 70, `no sale: ${36 - c} de 36`, 's tf', 'start');
    return s + riel(K, 170, 300, 168, 5);
  };
  const galletas = (v, K) => {
    const l = R(v.l);
    let s = K.t(170, 22, 'avena · coco · limón', 's tm');
    for (let i = 0; i < 15 + l; i++) s += K.c(16 + i * 11, 54, 5, i < 7 ? 'fc' : i < 15 ? 'fg' : 'fo');
    return s + riel(K, 60, 300, 110, 12) + K.t(170, 142, `sirven ${8 + l} de ${15 + l}`, 'b ta');
  };
  const monedas = (v, K) => {
    const n = R(v.n), N = 2 ** n;
    let s = '', c = 0;
    for (let b = 0; b < N; b++) {
      const una = b.toString(2).split('').filter(d => d === '1').length === 1; c += una;
      const x = 14 + (b % 8) * 40, y = 20 + Math.floor(b / 8) * 24;
      s += K.r(x, y, 36, 18, una ? 'fg' : 'fc', 4);
      for (let i = 0; i < n; i++) s += K.c(x + 6 + i * 6, y + 9, 2.4, (b >> i) & 1 ? 'fF' : 'fz');
    }
    return s + riel(K, 60, 260, 150, 4) + K.t(170, 128, `una sola cara: ${c} de ${N}`, 'b ta');
  };

  xpCambia('icf-ma-azar-3', {
    '^': xpMira('dibujo', 'La **ruleta nocturna** de la feria tiene 8 casillas iguales. Antes de girarla ya se puede decir qué parte de las veces saldrá oro.', { dib: ruletaMira, v: { k: 0, g: 0 }, alto: 196 }, [
      ['En «Variables y frecuencias» la frecuencia relativa era una parte del total.', {}],
      ['Aquí se pintan 3 de las 8 casillas de oro.', { k: 3 }],
      ['Cada casilla es igual de posible: el oro es 3 de 8 casos.', {}, '$\\tfrac38$'],
      ['Al girarla 80 veces, la frecuencia del oro queda cerca de 3/8.', { g: 1 }],
      ['La probabilidad dice qué parte de las veces se espera.', {}],
    ], 'Probabilidad: casos que sirven entre casos posibles, todos igual de probables.'),
    'Se lanza un dado normal': xpHaz('dibujo', 'Se lanza un dado. Arrastra la raya hasta que sacar un número **mayor** que ella tenga probabilidad $\\tfrac13$.', {
      dib: dado, v: { t: 0 }, alto: 140, metas: { t: 4 }, manijas: [man('t', 0, 6, 36, 44, 96)],
      lee: v => `$\\tfrac{${6 - v.t}}{6}$`, dice: v => `Sirven ${6 - v.t} de las 6 caras.`,
    }, 'Mayor que 4 sirven 5 y 6: $\\tfrac26 = \\tfrac13$.'),
    'Hay 12 bolas. Mueve': xpHaz('dibujo', 'Una ruleta tiene **15** casillas iguales. Pinta de oro las que hagan falta para que el oro salga con probabilidad $\\tfrac25$.', {
      dib: ruleta15, v: { k: 0 }, alto: 190, metas: { k: 6 }, manijas: [man('k', 0, 15, 40, 18, 176)],
      lee: v => `$\\tfrac{${v.k}}{15}$`, dice: v => `${v.k} casillas de oro entre 15.`,
    }, '$\\tfrac25$ de 15 son 6 casillas: $\\tfrac{6}{15} = \\tfrac25$.'),
    'La urna A tiene **5** naranjas': xpHaz('dibujo', 'La urna A tiene **5** naranjas de **8** bolas. La B tiene **10** naranjas: échale verdes hasta que sacar naranja sea igual de probable.', {
      dib: dosUrnas, v: { g: 0 }, alto: 186, metas: { g: 6 }, manijas: [man('g', 0, 12, 170, 12, 172)],
      lee: v => `$\\tfrac58 \\text{ y } \\tfrac{10}{${10 + v.g}}$`, dice: v => `B tiene ${10 + v.g} bolas y 10 son naranjas.`,
    }, 'B tiene el doble de naranjas: necesita el doble de bolas, $\\tfrac{10}{16} = \\tfrac58$.'),
    'Una tarjeta del 1 al 5': xpHaz('hoja', 'Se saca una tarjeta de un mazo numerado del **1 al 6**. Toca las **dos** que tienen probabilidad **1**: las seguras.', {
      modo: 'toca', meta: [0, 3], paras: [['Sale un número menor que 7.'], ['Sale un 7.'], ['Sale un número par.'], ['Sale un número mayor que 0.']],
      pista: 'Seguro es que sirven las 6 tarjetas. Revisa cada frase con todas, del 1 al 6.',
    }, 'Menor que 7 y mayor que 0 sirven las 6 tarjetas: $\\tfrac66 = 1$, seguro. Sacar un 7 es imposible (0) y un par es $\\tfrac36$.'),
    'Tarjetas del **1 al 8**': xpHaz('dibujo', 'Las tarjetas van del 1 a un número entre **10** y **14**. Arrastra hasta que sacar un múltiplo de 3 tenga probabilidad exacta $\\tfrac13$.', {
      dib: tarjetas, v: { n: 10 }, alto: 120, metas: { n: 12 }, manijas: [man('n', 10, 14, 244, 23, 66)],
      lee: v => `$\\tfrac{${Math.floor(v.n / 3)}}{${v.n}}$`, dice: v => `Del 1 al ${v.n} hay ${Math.floor(v.n / 3)} múltiplos de 3.`,
    }, 'Del 1 al 12 hay 4 múltiplos de 3: $\\tfrac{4}{12} = \\tfrac13$.'),
    'Pon en cuántas parejas la suma es 4': xpHaz('dibujo', 'En la tabla de dos dados, arrastra hasta la suma **mayor que 7** que **no** sale con probabilidad $\\tfrac{31}{36}$.', {
      dib: dados36, v: { s: 7 }, alto: 184, metas: { s: 8 }, manijas: [man('s', 7, 12, 170, 26, 168)],
      lee: v => `$1 - \\tfrac{${6 - Math.abs(v.s - 7)}}{36}$`, dice: v => `La suma ${v.s} sale en ${6 - Math.abs(v.s - 7)} parejas.`,
    }, 'La suma 8 sale en 5 parejas: no sale en $36 - 5 = 31$.'),
    'Hay **7** galletas': xpHaz('dibujo', 'Hay **7** galletas de avena y **8** de coco. Arrastra las de limón hasta que sacar una de coco **o** de limón tenga probabilidad $\\tfrac23$.', {
      dib: galletas, v: { l: 0 }, alto: 152, metas: { l: 6 }, manijas: [man('l', 0, 12, 60, 20, 110)],
      lee: v => `$\\tfrac{8 + ${v.l}}{${15 + v.l}}$`, dice: v => `Sirven las 8 de coco y las ${v.l} de limón.`,
    }, '$\\tfrac{8 + 6}{21} = \\tfrac{14}{21} = \\tfrac23$: «o» suma los casos que sirven.'),
    'Se lanzan tres monedas': xpHaz('dibujo', 'Se lanzan varias monedas. Arrastra cuántas hasta que salga **exactamente una cara** con probabilidad $\\tfrac14$.', {
      dib: monedas, v: { n: 1 }, alto: 166, metas: { n: 4 }, manijas: [man('n', 1, 5, 60, 50, 150)],
      lee: v => `$\\tfrac{${v.n}}{${2 ** v.n}}$`, dice: v => `Con ${v.n} monedas hay ${2 ** v.n} casos igual de probables.`,
    }, 'Con 4 monedas hay 16 casos y 4 tienen una sola cara: $\\tfrac{4}{16} = \\tfrac14$.'),
    '$': xpMira('dibujo', 'Hasta aquí se sacó **una sola** cosa. ¿Qué pasa si se saca una galleta, no se devuelve y se saca otra?', { dib: galletas, v: { l: 6 }, alto: 152 }, [
      ['Con 21 galletas, coco o limón es 14 de 21.', {}],
      ['Si sale una de limón y no se devuelve, quedan 20.', { l: 5 }],
      ['Si sale otra de limón, quedan 19: la parte que sirve vuelve a cambiar.', { l: 4 }],
      ['Eso, y las tablas con totales, es lo que sigue.', {}],
    ], 'Sacar sin devolver cambia la segunda probabilidad: eso viene ahora.'),
  });
  fija('icf-ma-azar-3', 'icf-ma-frecuencias-1', 'icf-ma-azar-4');
  EXPLORA['icf-ma-azar-3'].practica = {
    'Paso a paso: la escala de 0 a 1': ['ruleta-pintada'],
    'Paso a paso: dos urnas parejas': ['urnas-parejas'],
    'Paso a paso: la tabla de dos dados': ['dados-suma'],
    'Paso a paso: lo que falta': ['chinche-mil'],
    'Paso a paso: comparar dos urnas': ['rifa-minima', 'completa-solucion'],
    'Errores que quitan puntos': ['caza-error'],
  };

  // ═════════════ Lección 4 · la libreta de doble entrada ═════════════
  const libreta = (v, K) => {
    const f = R(v.f);
    const X = [130, 200, 270], Y = [56, 90, 124];
    let s = K.t(X[0], 36, 'bus', 's tm') + K.t(X[1], 36, 'no', 's tm') + K.t(X[2], 36, 'total', 's tm');
    [['mañana', 6, 19, 25], ['tarde', 10, 5, 15], ['total', 16, 24, 40]].forEach(([et, a, b, t], i) => {
      const cls = j => (f >= 3 ? (i === 1 && j === 0 ? 'fg' : i === 1 ? 'fa' : 'fc') : f >= 2 && j === 0 ? 'fg' : 'fc');
      s += K.t(60, Y[i] + 6, et, 's tm');
      if (f >= 1) [a, b, t].forEach((n, j) => { s += K.r(X[j] - 28, Y[i] - 14, 56, 28, cls(j), 4) + K.t(X[j], Y[i] + 6, n, 's'); });
    });
    return s + (f >= 2 ? K.t(170, 172, f >= 3 ? 'entre los de la tarde: 10 de 15' : 'entre todos: 16 de 40', 'b ta') : '');
  };
  const noche = (v, K) => {
    const x = R(v.x);
    let s = K.t(20, 22, 'noche: 12', 's ta', 'start') + K.t(20, 92, 'día: 18 (no cuentan aquí)', 's tm', 'start');
    for (let i = 0; i < 12; i++) s += K.r(40 + i * 22, 32, 18, 18, i < x ? 'fg' : 'fa', 3);
    for (let i = 0; i < 18; i++) s += K.r(20 + i * 16, 102, 12, 12, 'fc', 2);
    return s + K.t(170, 140, `moto: ${x} de 12`, 'b tg');
  };
  const bici40 = (v, K) => {
    const h = R(v.h);
    let s = K.t(20, 18, '15 mujeres · 25 hombres', 's tm', 'start');
    for (let i = 0; i < 40; i++) {
      const x = 42 + (i % 10) * 28, y = 36 + Math.floor(i / 10) * 24, bici = i < 15 ? i < 5 : i - 15 < h;
      s += i < 15 ? K.c(x, y, 8, bici ? 'fg' : 'fc') : K.r(x - 8, y - 8, 16, 16, bici ? 'fg' : 'fc', 2);
    }
    return s + riel(K, 40, 300, 146, 20) + K.t(170, 172, `en bici: ${5 + h} de 40`, 'b tg');
  };
  const bolsaSin = (v, K) => {
    const b = R(v.b);
    let s = K.t(80, 20, 'antes', 's tm') + K.t(240, 20, 'después de sacar una roja', 's tm');
    s += jarra(K, 30, 30, 4 + b, 4, i => (i < 4 ? 'ff' : 'fc')) + jarra(K, 196, 30, 3 + b, 4, i => (i < 3 ? 'ff' : 'fc'));
    return s + K.t(240, 148, `roja: 3 de ${3 + b}`, 's tf') + riel(K, 60, 300, 172, 12);
  };
  const arbol = (v, K) => {
    const a = R(v.a), t = 3 + a;
    let s = K.c(30, 90, 6, 'fk');
    s += K.l(30, 90, 140, 50, 'lf') + K.l(30, 90, 140, 130, 'la') + K.l(150, 50, 270, 28, 'lf') + K.l(150, 50, 270, 72, 'la');
    s += K.c(150, 50, 9, 'ff') + K.c(150, 130, 9, 'fa') + K.c(280, 28, 8, 'ff') + K.c(280, 72, 8, 'fa');
    s += K.t(78, 58, `3/${t}`, 's tf') + K.t(78, 128, `${a}/${t}`, 's ta') + K.t(212, 30, `2/${t - 1}`, 's tf') + K.t(212, 82, `${a}/${t - 1}`, 's ta');
    return s + K.t(170, 154, `3/${t} · 2/${t - 1} = 6/${t * (t - 1)}`, 's tf') + riel(K, 60, 300, 172, 12);
  };
  const focos = (v, K) => {
    const x = R(v.x), L = 120, x0 = 40, y0 = 24;
    let s = K.r(x0, y0, L, L, 'fc', 2) + K.r(x0, y0, L / 2, L, 'fa', 2) + K.r(x0, y0, L, x * 20, 'fg', 2) + K.r(x0, y0, L / 2, x * 20, 'ff', 2);
    s += K.t(x0 + L / 4, y0 + L + 16, 'A falla', 's ta') + K.t(196, 40, `ambos fallan: ${x}/12`, 's tf', 'start') + K.t(196, 70, `alguno funciona: ${12 - x}/12`, 's', 'start');
    return s + K.l(172, y0, 172, y0 + L, 'lm gr');
  };
  const timbres = (v, K) => {
    const y = R(v.y), c = 22, x0 = 40, y0 = 24;
    let s = '';
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) s += K.r(x0 + j * c, y0 + i * c, c - 2, c - 2, j < 2 && i < y ? 'ff' : j < 2 ? 'fa' : i < y ? 'fg' : 'fc', 2);
    s += K.t(x0 + c, y0 + 5 * c + 16, 'el 1.º falla', 's ta') + K.t(196, 50, `fallan los dos: ${2 * y}/25`, 's tf', 'start');
    return s + K.l(162, y0, 162, y0 + 5 * c, 'lm gr');
  };
  const ropa = (v, K) => {
    const r = R(v.r), X = [130, 200, 270], Y = [52, 86, 120];
    let s = K.t(X[0], 32, 'tarjeta', 's tm') + K.t(X[1], 32, 'efectivo', 's tm') + K.t(X[2], 32, 'total', 's tm');
    [['ropa', 18, r - 18, r], ['otra', 12, 38 - r, 50 - r], ['total', 30, 20, 50]].forEach(([et, a, b, t], i) => {
      s += K.t(56, Y[i] + 6, et, 's tm');
      [a, b, t].forEach((n, j) => { s += K.r(X[j] - 28, Y[i] - 14, 56, 28, i === 0 && j !== 1 ? 'fg' : 'fc', 4) + K.t(X[j], Y[i] + 6, n, 's'); });
    });
    return s + riel(K, 60, 300, 170, 12);
  };
  const azulDorada = (v, K) => {
    const a = R(v.a);
    let s = '';
    for (let i = 0; i < 3 + a; i++) s += K.c(30 + i * 22, 30, 8, i < 3 ? 'fG' : 'fa');
    s += K.r(50, 60, 100, 44, 'fa', 6) + K.t(100, 88, `azul: ${a}/${3 + a}`, 's') + K.r(190, 60, 100, 44, 'fg', 6) + K.t(240, 88, `dorada: 3/${2 + a}`, 's');
    s += K.ar(150, 82, 188, 82, 'lm');
    return s + riel(K, 60, 270, 150, 7);
  };

  xpCambia('icf-ma-azar-4', {
    '^': xpMira('dibujo', 'La **libreta de doble entrada** reparte a 40 estudiantes en cuatro casillas: jornada y bus. Mira cómo cambia la respuesta según el total de abajo.', { dib: libreta, v: { f: 0 }, alto: 186 }, [
      ['En «Probabilidad simple» se dividían los casos que sirven entre todos los casos.', {}],
      ['La libreta reparte a los 40 estudiantes por jornada y por bus.', { f: 1 }],
      ['Entre todos, usar bus es 16 de 40.', { f: 2 }, '$\\tfrac{16}{40}$'],
      ['Pero entre los de la tarde es 10 de 15: cambió el total de abajo.', { f: 3 }, '$\\tfrac{10}{15}$'],
      ['La pregunta «¿sobre quiénes?» decide qué va abajo.', {}],
    ], 'El total de abajo es el grupo entre el que se escoge.'),
    'De 30 trabajan 12 de noche': xpHaz('dibujo', 'De **30** empleados, **12** son de noche. Arrastra cuántos de la noche van en moto hasta que, **entre los de la noche**, moto valga $\\tfrac14$.', {
      dib: noche, v: { x: 0 }, alto: 150, metas: { x: 3 }, manijas: [man('x', 0, 12, 40, 22, 60)],
      lee: v => `$\\tfrac{${v.x}}{12}$`, dice: v => `Abajo van solo los 12 de la noche: ${v.x} de 12.`,
    }, 'Entre los de la noche: $\\tfrac{3}{12} = \\tfrac14$. Los 18 del día no cuentan.'),
    'Hay **15** mujeres y **25**': xpHaz('dibujo', 'Hay **15** mujeres y **25** hombres; van en bici **5** mujeres y algunos hombres. Arrastra hasta que, **entre todos**, bici valga $\\tfrac{3}{10}$.', {
      dib: bici40, v: { h: 0 }, alto: 184, metas: { h: 7 }, manijas: [man('h', 0, 20, 40, 13, 146)],
      lee: v => `$\\tfrac{5 + ${v.h}}{40}$`, dice: v => `Entre todos: ${5 + v.h} de las 40 personas.`,
    }, 'Entre todos: $\\tfrac{5 + 7}{40} = \\tfrac{12}{40} = \\tfrac{3}{10}$.'),
    '4 rojas y 4 blancas': xpHaz('dibujo', 'Una bolsa tiene **4** rojas y algunas blancas. Sale una roja y **no** se devuelve. Arrastra las blancas hasta que la segunda sea roja con $\\tfrac13$.', {
      dib: bolsaSin, v: { b: 0 }, alto: 186, metas: { b: 6 }, manijas: [man('b', 0, 12, 60, 20, 172)],
      lee: v => `$\\tfrac{3}{${3 + v.b}}$`, dice: v => `Después quedan 3 rojas de ${3 + v.b} bolas.`,
    }, 'Sin devolver quedan 3 rojas: $\\tfrac{3}{9} = \\tfrac13$ con 6 blancas.'),
    'Ahora son **7** azules': xpHaz('dibujo', 'Una bolsa tiene **3** doradas y algunas azules. Sin devolver, la rama «dorada y otra dorada» vale $\\tfrac{1}{15}$. Arrastra las azules.', {
      dib: arbol, v: { a: 0 }, alto: 186, metas: { a: 7 }, manijas: [man('a', 0, 12, 60, 20, 172)],
      lee: v => `$\\tfrac{3}{${3 + v.a}} \\cdot \\tfrac{2}{${2 + v.a}}$`, dice: v => `Hay ${3 + v.a} bolas; en la segunda rama, una menos.`,
    }, '$\\tfrac{3}{10} \\cdot \\tfrac{2}{9} = \\tfrac{6}{90} = \\tfrac{1}{15}$: se multiplica a lo largo de la rama.'),
    'Dos focos fallan con 1/3': xpHaz('dibujo', 'Un foco falla con $\\tfrac12$ y otro, por su lado, con la parte que arrastras. Haz que **al menos uno funcione** con probabilidad $\\tfrac56$.', {
      dib: focos, v: { x: 0 }, alto: 170, metas: { x: 2 }, manijas: [man('x', 0, 6, 24, 20, 172, 'v')],
      lee: v => `$1 - \\tfrac12 \\cdot \\tfrac{${v.x}}{6}$`, dice: v => `El rincón donde fallan los dos es ${v.x} de 12.`,
    }, 'Fallan los dos: $\\tfrac12 \\cdot \\tfrac13 = \\tfrac16$. Alguno funciona: $1 - \\tfrac16 = \\tfrac56$.'),
    'Dos timbres suenan': xpHaz('dibujo', 'Dos timbres fallan cada uno por su lado; el primero con $\\tfrac25$. Arrastra la falla del segundo hasta que **fallen los dos** con $\\tfrac{6}{25}$.', {
      dib: timbres, v: { y: 0 }, alto: 164, metas: { y: 3 }, manijas: [man('y', 0, 5, 24, 22, 162, 'v')],
      lee: v => `$\\tfrac25 \\cdot \\tfrac{${v.y}}{5}$`, dice: v => `El segundo falla en ${v.y} de 5 filas.`,
    }, '$\\tfrac25 \\cdot \\tfrac35 = \\tfrac{6}{25}$: cosas que no se afectan se multiplican.'),
    'De 50 clientes, 30 pagan': xpHaz('dibujo', 'De **50** clientes, **30** pagan con tarjeta, y **18** compraron ropa con tarjeta. Arrastra el total de ropa hasta que, **entre los de ropa**, tarjeta valga $\\tfrac34$.', {
      dib: ropa, v: { r: 18 }, alto: 186, metas: { r: 24 }, manijas: [man('r', 18, 30, 60, 20, 170)],
      lee: v => `$\\tfrac{18}{${v.r}}$`, dice: v => `Entre los ${v.r} de ropa, 18 pagaron con tarjeta.`,
    }, '$\\tfrac{18}{24} = \\tfrac34$: abajo va el total de la fila de ropa.'),
    'Hay **5** doradas y **4** azules': xpHaz('dibujo', 'Hay **3** doradas y algunas azules. Sin devolver, «azul y luego dorada» vale $\\tfrac27$. Arrastra las azules.', {
      dib: azulDorada, v: { a: 1 }, alto: 166, cumple: v => 21 * v.a === 2 * (3 + v.a) * (2 + v.a), sol: { a: 4 }, manijas: [man('a', 1, 8, 60, 30, 150)],
      lee: v => `$\\tfrac{${v.a}}{${3 + v.a}} \\cdot \\tfrac{3}{${2 + v.a}}$`, dice: v => `Después de la azul quedan ${2 + v.a} bolas.`,
    }, '$\\tfrac47 \\cdot \\tfrac36 = \\tfrac{12}{42} = \\tfrac27$: la segunda se divide entre una bola menos.'),
    '$': xpMira('dibujo', 'Con la libreta se ve el error más común: dividir entre **todos** cuando la pregunta escoge dentro de un grupo.', { dib: libreta, v: { f: 0 }, alto: 186 }, [
      ['La libreta tiene a los 40 estudiantes.', { f: 1 }],
      ['Alguien dice: «usar bus en la tarde es 10 de 40», dividiendo entre todos.', { f: 2 }],
      ['Pero se escogía entre los de la tarde: 10 de 15.', { f: 3 }],
      ['Saber por qué un procedimiento está mal es lo que sigue: validar razonamientos.', {}],
    ], 'Revisar sobre qué grupo se divide es validar un procedimiento.'),
  });
  fija('icf-ma-azar-4', 'icf-ma-azar-3', 'icf-ma-argumenta-1');
  EXPLORA['icf-ma-azar-4'].practica = {
    'Paso a paso: escoger entre todos': ['tabla-bus'],
    'Paso a paso: el árbol de la bolsa': ['urna-dos-rojas'],
    'Paso a paso: dos veces seguidas': ['bolsa-segunda'],
    'Paso a paso: ¿cambia o no cambia?': ['lluvia-tarde'],
    'Paso a paso: que fallen los dos': ['noches-alarma'],
    'Paso a paso: escoger dentro de un grupo': ['completa-solucion'],
    'Errores que quitan puntos': ['caza-error'],
  };

  // ═════════════ «Así lo pregunta el examen»: la figura del problema ═════════════
  // Los pasos se escriben en js/explora-icf-ma-3-pasos.js; aquí solo se les añade la figura con las piezas de cada escena. En la
  // muestra, un momento con `fig` la redibuja para señalar el dato del que habla; en «Tu turno» solo hay datos, nunca la respuesta.
  const conFig = (figura, figs = []) => viejo => ({ ...viejo, ...(viejo.tipo === 'muestra'
    ? { en: { ...viejo.en, figura }, momentos: viejo.momentos.map((m, i) => (figs[i] == null ? m : { ...m, fig: figs[i] })) }
    : { figura }) });

  // 1 · El menú: 3 sopas, 5 platos y 2 postres; un almuerzo lleva uno de cada grupo.
  const MENU = [['sopas', 3, 'fa'], ['platos', 5, 'fg'], ['postres', 2, 'ff']], MX = [58, 170, 282];
  const menu = (K, n) => {
    let s = '';
    MENU.forEach(([et, k, c], g) => {
      s += K.r(MX[g] - 52, 10, 104, 84, 'fc', 10) + K.t(MX[g], 30, `${et}: ${k}`, 's tm');
      for (let i = 0; i < k; i++) {
        const x = MX[g] - (k - 1) * 9 + i * 18, on = n === 2 || (n === 1 && i === 0);
        s += g === 2 ? copa(K, x, 64, on ? 'fA' : c) : K.c(x, 62, 7, on ? 'fA' : c);
      }
    });
    if (n === 1) s += K.pl([[MX[0] - 18, 62], [MX[1] - 36, 62]], 'la') + K.pl([[MX[1] - 36, 62], [MX[2] - 9, 60]], 'la') + K.t(170, 124, 'un almuerzo: una sopa, un plato y un postre', 's ta');
    if (n === 2) s += K.t(170, 124, 'una sola cosa de todo el menú: 3 + 5 + 2', 's tf');
    if (n === 3) s += K.t(114, 70, '·', 'b') + K.t(226, 70, '·', 'b') + K.t(170, 124, '3 · 5 · 2 = 30 almuerzos', 'b to');
    return s;
  };
  // 1 · De la casa al colegio: 3 caminos a pie o 2 rutas de bus.
  const viaje = K => {
    let s = '';
    for (let i = 0; i < 3; i++) s += K.pl([[50, 64], [170, 52 - i * 16], [290, 64]], 'la');
    for (let j = 0; j < 2; j++) s += K.pl([[50, 76], [170, 92 + j * 16], [290, 76]], 'lg d');
    s += K.c(38, 70, 13, 'fz') + K.r(290, 56, 30, 28, 'fz', 4) + K.t(38, 102, 'casa', 's tm') + K.t(305, 102, 'colegio', 's tm');
    return s + K.t(250, 16, 'a pie: 3 caminos', 's ta') + K.t(170, 134, 'en bus: 2 rutas', 's tg');
  };
  xpCambia('icf-ma-azar-1', {
    'Un restaurante ofrece 3 sopas': conFig({ alto: 140, alt: 'El menú: 3 sopas, 5 platos fuertes y 2 postres', dib: menu }, [1, 2, 0, 3, 3]),
    'Para ir al colegio, Ana': conFig({ alto: 142, alt: 'De la casa al colegio: 3 caminos a pie arriba y 2 rutas de bus abajo', dib: viaje }),
  });

  // 2 · Ocho estudiantes y dos puestos iguales: A y B es la misma pareja que B y A.
  const curso8 = (K, n) => {
    let s = '';
    for (let i = 0; i < 8; i++) s += K.c(30 + i * 40, 22, 12, n >= 1 && i < 2 ? 'fA' : 'fa') + K.t(30 + i * 40, 27, 'ABCDEFGH'[i], 's');
    [110, 230].forEach((x, j) => { s += K.r(x - 34, 48, 68, 34, 'fg', 8) + (n >= 1 ? K.t(x, 70, 'AB'[j], 'b') : ''); });
    if (n === 0) s += K.t(170, 108, 'dos puestos con los mismos deberes', 's tm');
    if (n === 1) s += K.t(170, 108, 'A y B es la misma pareja que B y A', 's tf');
    if (n === 2) s += K.t(170, 108, 'con orden: 8 · 7 = 56', 's tm') + K.t(170, 130, 'cada pareja salió 2 veces: 56 ÷ 2 = 28', 's to');
    return s;
  };
  // 2 · Seis canciones y tres cupos iguales del concurso.
  const canciones = K => {
    let s = '';
    for (let i = 0; i < 6; i++) s += K.r(26 + i * 50, 10, 38, 38, 'fa', 6) + K.t(45 + i * 50, 35, `♪${i + 1}`, 's');
    [90, 170, 250].forEach(x => { s += K.r(x - 30, 66, 60, 34, 'fc d', 8) + K.t(x, 88, 'cupo', 's tm'); });
    return s + K.t(170, 124, 'tres cupos iguales: no hay primero ni último', 's tg');
  };
  xpCambia('icf-ma-azar-2', {
    'De 8 estudiantes se escogen 2': conFig({ alto: 140, alt: 'Ocho estudiantes, de la A a la H, y dos puestos iguales', dib: curso8 }, [0, 1, 1, 1, 1, 2]),
    'De 6 canciones, una emisora': conFig({ alto: 134, alt: 'Seis canciones y tres cupos iguales para el concurso', dib: canciones }),
  });

  // 3 · La ruleta de 8 casillas: 3 azules, 4 rojas y 1 verde. `n` enciende un color: 1 verde, 2 azul, 3 rojo y azul.
  const RUL = [['azul', 3, 'fa'], ['roja', 4, 'ff'], ['verde', 1, 'fo']];
  const ruleta8 = (K, n) => {
    const luz = [[0, 1, 2], [2], [0], [0, 1]][n];
    let s = '', i = 0;
    RUL.forEach(([, k, c], g) => { for (let j = 0; j < k; j++, i++) s += K.sec(88, 76, 60, 90 - i * 45, 90 - (i + 1) * 45, luz.includes(g) ? c : 'fc'); });
    s += K.c(88, 76, 5, 'fk') + K.p([[82, 6], [94, 6], [88, 18]], 'fz');
    RUL.forEach(([et, k, c], g) => { s += K.r(184, 28 + g * 32, 16, 16, luz.includes(g) ? c : 'fc', 3) + K.t(208, 41 + g * 32, `${et}: ${k} ${k === 1 ? 'casilla' : 'casillas'}`, 's', 'start'); });
    const dice = ['', 'verde: 1 de 8 casillas, no 1 de 3 colores', 'azul: 3 de 8, no 3 de 5', 'roja: 4 de 8 · azul: 3 de 8'][n];
    return s + (dice ? K.t(170, 156, dice, n === 3 ? 's to' : 's tf') : '');
  };
  // 3 · La caja de lápices: 5 negros, 3 rojos y 2 azules.
  const LAP = [['negros', 5, 'fz'], ['rojos', 3, 'ff'], ['azules', 2, 'fa']];
  const lapices = K => {
    let s = K.r(18, 16, 304, 92, 'fc', 10), i = 0;
    LAP.forEach(([et, k, c]) => {
      const x0 = 40 + i * 28;
      for (let j = 0; j < k; j++, i++) { const x = 40 + i * 28; s += K.r(x, 46, 14, 52, c, 3) + K.p([[x, 46], [x + 14, 46], [x + 7, 30]], c); }
      s += K.t(x0 + (k * 28 - 14) / 2, 128, `${et}: ${k}`, 's tm');
    });
    return s;
  };
  xpCambia('icf-ma-azar-3', {
    'Una ruleta tiene 8 casillas iguales: 3 azules': conFig({ alto: 164, alt: 'Ruleta de 8 casillas iguales: 3 azules, 4 rojas y 1 verde', dib: ruleta8 }, [0, 1, 2, 0, 3]),
    'Una caja tiene 5 lápices negros': conFig({ alto: 140, alt: 'Una caja con 5 lápices negros, 3 rojos y 2 azules', dib: lapices }),
  });

  // 4 · La encuesta: 80 personas, 30 del campo y 12 del campo con moto; lo que el enunciado no dice queda en «?».
  const encuesta = (K, n) => {
    const X = [130, 200, 270], Y = [50, 84, 118];
    const val = [['12', '?', '30'], ['?', '?', n === 3 ? '50' : '?'], ['?', '?', '80']];
    const luz = [[], [[0, 0], [2, 2]], [[0, 2], [2, 2]], [[0, 0], [1, 2]], [[0, 0], [0, 2]]][n];
    let s = K.t(X[0], 28, 'moto', 's tm') + K.t(X[1], 28, 'sin moto', 's tm') + K.t(X[2], 28, 'total', 's tm');
    ['campo', 'ciudad', 'total'].forEach((et, f) => {
      s += K.t(56, Y[f] + 6, et, 's tm');
      val[f].forEach((d, c) => { const on = luz.some(([a, b]) => a === f && b === c); s += K.r(X[c] - 28, Y[f] - 14, 56, 28, on ? (n === 4 ? 'fo' : 'ff') : 'fc', 4) + K.t(X[c], Y[f] + 6, d, d === '?' ? 's tm' : 's'); });
    });
    const dice = ['', '12 de 80: divide entre todos', '30 de 80: vivir en el campo', '12 de 50: el grupo de la ciudad', '12 de las 30 personas del campo'][n];
    return s + (dice ? K.t(170, 154, dice, n === 4 ? 's to' : 's tf') : '');
  };
  // 4 · La caja de jugos: 4 de mora y 2 de lulo; se sacan dos sin devolver.
  const jugos = K => {
    let s = K.r(16, 22, 232, 76, 'fc', 10);
    for (let i = 0; i < 6; i++) { const x = 30 + i * 36; s += K.r(x, 40, 30, 46, i < 4 ? 'fa' : 'fg', 4) + K.l(x + 20, 40, x + 24, 30, 'lm'); }
    [262, 300].forEach((x, j) => { s += K.r(x, 34, 30, 46, 'fc d', 4) + K.t(x + 15, 96, `${j + 1}.º`, 's tm'); });
    return s + K.t(99, 118, 'mora: 4', 's ta') + K.t(207, 118, 'lulo: 2', 's tg') + K.t(296, 118, 'sin devolver', 's tm');
  };
  xpCambia('icf-ma-azar-4', {
    'Se encuestó a 80 personas': conFig({ alto: 162, alt: 'Tabla de la encuesta: 12 del campo con moto, 30 del campo y 80 en total', dib: encuesta }, [0, 1, 2, 3, 4]),
    'En una caja hay 4 jugos de mora': conFig({ alto: 128, alt: 'Una caja con 4 jugos de mora y 2 de lulo, y dos puestos para sacar dos sin devolver', dib: jugos }),
  });
})();
;
//#archivo js/explora-ma-argumenta.js
// Preicfes · Matemáticas · mundo icf-ma-argumenta: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Es el último mundo de la ruta: cada lección vuelve a escenas de mundos anteriores (porcentajes, conjuntos, primos, áreas,
// sistemas, promedios) para validarlas. Tres ambientes: la pizarra del detective, el tribunal y el expediente.
// Los números de aquí no salen en los ejercicios de la lección.
{
  const signo = x => String(x).replace('-', '−');
  // Cinta de números del 1 al 20, con la marca que se arrastra.
  const NX = k => 18 + k * 15.2;
  const cinta = (K, n, marca, cls = 'fa') => {
    let h = K.l(NX(1) - 8, 120, NX(20) + 8, 120, 'lm');
    for (let k = 1; k <= 20; k++) h += K.l(NX(k), 115, NX(k), 125, 'lm') + (k === n ? '' : K.t(NX(k), 142, k, 's tm'));
    return h + K.r(NX(n) - 12, 128, 24, 20, cls, 6) + K.t(NX(n), 142, n, 'b') + (marca ? K.t(NX(n), 106, marca, 's ta') : '');
  };
  // Recta de −6 a 6.
  const RX = x => 170 + x * 24;
  const recta = (K, y = 120) => {
    let h = K.l(RX(-6.5), y, RX(6.5), y, 'lm');
    for (let x = -6; x <= 6; x++) h += K.l(RX(x), y - 5, RX(x), y + 5, x ? 'lm' : 'la') + K.t(RX(x), y + 20, signo(x), 's tm');
    return h;
  };

  // ================================================================================== lección 1: la pizarra del detective
  // Porcentajes (mundo 3): bajar 20 % y luego subir 20 % no deja el precio igual.
  const vueltaPorcentaje = (v, K) => {
    const Y = q => 180 - q * 1.4, bar = (x, q, et, cls) => K.r(x - 26, Y(q), 52, 180 - Y(q), cls, 4) + K.t(x, Y(q) - 6, q, 'b') + K.t(x, 198, et, 's tm');
    let h = K.l(24, 180, 320, 180, 'lm') + bar(60, 100, 'precio', 'fa');
    h += K.f(v.b, bar(170, 80, '− 20 %', 'fc') + K.ar(92, 50, 140, 64, 'lm') + K.t(116, 46, '× 0.8', 's tm'));
    h += K.f(v.s, bar(280, 96, '+ 20 %', 'fo') + K.ar(202, 64, 250, 50, 'lm') + K.t(226, 46, '× 1.2', 's tm'));
    return h + K.f(v.c, K.l(34, Y(100), 310, Y(100), 'lf d') + K.t(310, Y(100) - 6, 'no vuelve a 100', 's tf', 'end'));
  };
  // «Si termina en 0, es par»: la regla no va al revés.
  const cintaPar = (v, K) => {
    let h = K.r(20, 14, 300, 30, 'fc', 8) + K.t(170, 34, '«Si termina en 0, es par»', 's ta');
    const par = v.n % 2 === 0, cero = v.n % 10 === 0;
    h += cinta(K, v.n, par ? 'par' : 'impar', par && !cero ? 'fg' : 'fa');
    return h + K.t(170, 78, par && !cero ? 'es par y no termina en 0' : cero ? 'termina en 0 y es par: cumple la regla' : 'impar: no dice nada', par && !cero ? 's tg' : 's tm');
  };
  // Conjuntos (mundo 5): «si llueve, el piso se moja» pone un conjunto dentro de otro.
  const vennLluvia = (v, K) => {
    const px = 10 + v.x * 10, py = 10 + v.y * 10, d = Math.hypot(px - 150, py - 100), dentro = d < 82, chico = Math.hypot(px - 150, py - 116) < 40;
    let h = K.c(150, 100, 82, 'fn') + K.c(150, 116, 40, 'fa') + K.t(150, 36, 'piso mojado', 's tm') + K.t(150, 120, 'llueve', 's ta');
    h += K.c(px, py, 8, dentro ? 'fo' : 'fg');
    return h + K.t(330, 196, dentro ? (chico ? 'llovió: el piso se mojó' : 'mojado, sin saber si llovió') : 'piso seco: no llovió', dentro ? 's tm' : 's tg', 'end');
  };
  // Hace falta, pero no basta: dos lados iguales no hacen equilátero al triángulo.
  const isosceles = (v, K) => {
    const A = [100, 180], B = [240, 180], P = [v.x, v.y], la = Math.hypot(P[0] - A[0], P[1] - A[1]), lb = Math.hypot(P[0] - B[0], P[1] - B[1]);
    const iso = Math.abs(la - lb) < 1, eq = iso && Math.abs(la - 140) < 8;
    let h = K.p([A, B, P], iso ? (eq ? 'fo' : 'fg') : 'fn') + K.t(170, 198, '140', 's tm');
    h += K.t((A[0] + P[0]) / 2 - 10, (A[1] + P[1]) / 2, Math.round(la), 's tm', 'end') + K.t((B[0] + P[0]) / 2 + 10, (B[1] + P[1]) / 2, Math.round(lb), 's tm', 'start');
    return h + K.t(330, 24, eq ? 'equilátero' : iso ? 'dos iguales, no equilátero' : 'tres lados distintos', iso && !eq ? 's tg' : 's tm', 'end');
  };
  // Paso a paso: el 15 % de 80 en una barra de 20 casillas de 4.
  const barraPorciento = (v, K) => {
    let h = '';
    for (let k = 0; k < 20; k++) h += K.r(20 + k * 15, 90, 14, 40, k < v.c ? 'fa' : 'fn', 2);
    h += K.cota(20, 150, 320, 150, '80 = 20 casillas de 4');
    h += K.t(20, 70, 'cada casilla: 5 % = 4', 's tm', 'start');
    return h + K.t(320, 70, `${v.c * 5} % → ${v.c * 4}`, 'b ta', 'end');
  };
  // El área no crece como el lado.
  const cuadrados = (v, K) => {
    const u = 20, o = [40, 176];
    let h = '';
    for (let i = 0; i < v.s; i++) for (let j = 0; j < v.s; j++) h += K.r(o[0] + i * u, o[1] - (j + 1) * u, u - 2, u - 2, i < 3 && j < 3 ? 'fa' : 'fo', 2);
    h += K.r(o[0] - 1, o[1] - 3 * u - 1, 3 * u, 3 * u, 'fn d', 2);
    return h + K.t(330, 60, `lado ${v.s}: área ${v.s * v.s}`, 'b ta', 'end') + K.t(330, 84, `${Math.round(v.s * v.s / 9 * 100) / 100} veces la de lado 3`, 's tm', 'end');
  };
  // Lo que viene: un «todos» cae con un solo caso.
  const primos = (v, K) => {
    const P = [3, 5, 7, 11, 13, 17, 19];
    let h = K.t(170, 30, '«Todos los primos son impares»', 's ta');
    P.forEach((q, i) => { h += K.f(v.a, K.r(26 + i * 42, 70, 34, 34, 'fa', 6) + K.t(43 + i * 42, 93, q, 'b')); });
    h += K.f(v.b, K.r(150, 130, 40, 40, 'fo', 6) + K.t(170, 156, '2', 'b') + K.t(170, 190, 'primo y par', 's to'));
    return h + K.f(v.c, K.l(30, 30, 310, 30, 'lo'));
  };

  xpCambia('icf-ma-argumenta-1', {
    '^': { ...xpMira('dibujo', 'Viene de los porcentajes: un descuento y un aumento del mismo porcentaje no se cancelan, porque se sacan de bases distintas. Ese error suena lógico.', { dib: vueltaPorcentaje, v: { b: 0, s: 0, c: 0 }, alto: 206 }, [
      ['Un precio de cien. Baja el veinte por ciento: se multiplica por cero coma ocho.', { b: 1 }],
      ['Queda en ochenta. Ahora sube el veinte por ciento, pero de ochenta.', { b: 1, s: 1 }],
      ['Queda en noventa y seis: no vuelve a cien.', { b: 1, s: 1, c: 1 }],
      ['Decir «bajó y subió lo mismo, queda igual» suena lógico, y es falso.', { b: 1, s: 1, c: 1 }],
    ], 'Un porcentaje se saca de lo que hay en ese momento: bajar y subir lo mismo no deja igual.'), conecta: 'icf-ma-proporcion-2' },
    'Subraya la afirmación **verdadera**': xpHaz('dibujo', '«Si un número termina en 0, es par» es verdadera. ¿Vale al revés? Lleva la marca a un número **par** que **no** termine en 0.', { dib: cintaPar, v: { n: 10 }, cumple: v => v.n % 2 === 0 && v.n % 10 !== 0, sol: { n: 4 }, alto: 160,
      manijas: [{ k: 'n', min: 1, max: 20, paso: 1, cara: 'h', en: v => [NX(v.n), 138], de: x => (x - 18) / 15.2 }],
      lee: v => `${v.n}: ${v.n % 2 ? 'impar' : 'par'}, ${v.n % 10 ? 'no termina en 0' : 'termina en 0'}`, dice: () => 'Busca un par que acabe en otra cifra.' }, 'Una afirmación verdadera puede ser falsa al revés: «si es par, termina en 0» no vale.'),
    'El piso está seco': { ...xpHaz('dibujo', 'Como en los diagramas de conjuntos: «si llueve, el piso se moja» pone «llueve» dentro de «piso mojado». El piso está seco: lleva el punto a donde debe estar.', { dib: vennLluvia, v: { x: 15, y: 11 }, cumple: v => Math.hypot(10 + v.x * 10 - 150, 10 + v.y * 10 - 100) > 86, sol: { x: 29, y: 10 }, alto: 206,
      manijas: [{ k: ['x', 'y'], min: [0, 0], max: [31, 18], paso: [1, 1], cara: 'xy', en: v => [10 + v.x * 10, 10 + v.y * 10], de: (x, y) => [(x - 10) / 10, (y - 10) / 10] }],
      lee: v => (Math.hypot(10 + v.x * 10 - 150, 10 + v.y * 10 - 100) > 86 ? 'fuera de los dos círculos' : 'dentro de «piso mojado»'), dice: () => 'Seco quiere decir fuera del círculo grande.' }, 'Si no pasa lo segundo, no pasó lo primero: fuera del grande, fuera del chico.'), conecta: 'icf-ma-numeros-2' },
    'para que un triángulo sea **equilátero**': xpHaz('dibujo', 'Para ser equilátero **hace falta** tener dos lados iguales. ¿Basta? Arrastra la punta hasta un triángulo con dos lados iguales que **no** sea equilátero.', { dib: isosceles, v: { x: 120, y: 90 }, cumple: v => v.x === 170 && Math.abs(Math.hypot(70, 180 - v.y) - 140) > 12, sol: { x: 170, y: 120 }, alto: 206,
      manijas: [{ k: ['x', 'y'], min: [60, 20], max: [280, 160], paso: [10, 10], cara: 'xy', en: v => [v.x, v.y], de: (x, y) => [x, y] }],
      lee: v => { const a = Math.round(Math.hypot(v.x - 100, v.y - 180)), b = Math.round(Math.hypot(v.x - 240, v.y - 180)); return `lados ${a}, ${b} y 140`; }, dice: () => 'Con la punta justo en la mitad, los lados de los costados son iguales.' }, 'Dos lados iguales hacen falta para ser equilátero, pero no bastan.'),
    'el 15 % de 80': xpHaz('dibujo', 'Para el 15 % de 80, cada paso debe justificarse: 80 se parte en 20 casillas de 4 (cada una es el 5 %). Llena hasta el **15 %**.', { dib: barraPorciento, v: { c: 8 }, metas: { c: 3 }, alto: 170,
      manijas: [{ k: 'c', min: 0, max: 20, paso: 1, cara: 'h', en: v => [20 + v.c * 15, 110], de: x => (x - 20) / 15 }],
      lee: v => `$${v.c} \\cdot 5\\,\\% = ${v.c * 5}\\,\\%$ de 80 $= ${v.c * 4}$`, dice: () => '¿Cuántas veces cabe el 5 % en el 15 %?' }, 'Tres casillas de 4: el 15 % de 80 es 12. Cada paso se puede revisar.'),
    'Si duplico el lado de un cuadrado': xpHaz('dibujo', 'Dani: «si duplico el lado de un cuadrado, su área se duplica». Su cuadrado tiene lado 3. Arrastra el lado hasta el **doble** y mira el área.', { dib: cuadrados, v: { s: 4 }, metas: { s: 6 }, alto: 190,
      manijas: [{ k: 's', min: 1, max: 7, paso: 1, cara: 'h', en: v => [40 + v.s * 20, 182], de: x => (x - 40) / 20 }],
      lee: v => `$${v.s}^2 = ${v.s * v.s}$`, dice: () => 'El doble de 3 es el lado que buscas.' }, 'Con el lado doble el área es 36: cuatro veces 9. El razonamiento de Dani suena bien y es falso.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: para tumbar una afirmación con «todos» no hace falta un razonamiento largo. Basta un solo caso que la incumpla: un contraejemplo.', { dib: primos, v: { a: 0, b: 0, c: 0 }, alto: 206 }, [
      ['La afirmación: todos los primos son impares.', {}],
      ['Tres, cinco, siete, once: muchos casos a favor no la prueban.', { a: 1 }],
      ['El dos es primo y es par.', { a: 1, b: 1 }],
      ['Con ese solo caso, la afirmación queda tachada.', { a: 1, b: 1, c: 1 }],
    ], 'Un solo caso en contra tumba un «todos».'), prepara: 'icf-ma-argumenta-2' },
  });

  // ================================================================================== lección 2: el tribunal
  // Primos (mundo 1): casi todos impares.
  const criba = (v, K) => {
    const pr = n => n > 1 && [2, 3, 5, 7, 11, 13].every(d => d === n || n % d);
    let h = '';
    for (let n = 1; n <= 24; n++) {
      const x = 30 + ((n - 1) % 8) * 40, y = 40 + Math.floor((n - 1) / 8) * 44, es = pr(n);
      h += K.r(x - 16, y - 16, 32, 32, es && v.p ? (n === 2 && v.d ? 'fo' : 'fa') : 'fn', 6) + K.t(x, y + 5, n, es && v.p ? 'b' : 's tm');
    }
    return h + K.f(v.d, K.t(170, 196, 'el 2: el único primo par', 's to'));
  };
  // «Todos los meses tienen 30 días o más».
  const DIAS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], MES = 'EFMAMJJASOND';
  const meses = (v, K) => {
    const Y = d => 170 - (d - 20) * 9;
    let h = K.l(16, Y(30), 288, Y(30), 'lf d') + K.t(334, Y(30) + 4, '30 días', 's tf', 'end');
    DIAS.forEach((d, i) => { const x = 30 + i * 22; h += K.r(x - 9, Y(d), 18, 170 - Y(d), i === v.m ? (d < 30 ? 'fo' : 'fa') : 'fn', 3) + K.t(x, 188, MES[i], i === v.m ? 'b' : 's tm'); });
    return h + K.t(30 + v.m * 22, Y(DIAS[v.m]) - 8, DIAS[v.m], 's ta');
  };
  // «Todo múltiplo de 3 es impar».
  const cintaTres = (v, K) => {
    const m3 = v.n % 3 === 0, par = v.n % 2 === 0;
    let h = K.r(20, 14, 300, 30, 'fc', 8) + K.t(170, 34, '«Todo múltiplo de 3 es impar»', 's ta');
    h += cinta(K, v.n, m3 ? 'de 3' : '', m3 && par ? 'fo' : 'fa');
    return h + K.t(170, 78, m3 ? (par ? 'múltiplo de 3 y par' : 'múltiplo de 3 e impar: cumple') : 'no es múltiplo de 3: no sirve', m3 && par ? 's to' : 's tm');
  };
  // «Si sumo dos números, el resultado es mayor que el primero».
  const suma = (v, K) => {
    let h = recta(K, 130) + K.c(RX(3), 130, 7, 'fa') + K.t(RX(3), 108, 'a = 3', 's ta');
    const r = 3 + v.b;
    h += K.ar(RX(3), 150, RX(r), 150, v.b > 0 ? 'lg' : 'lo');
    return h + K.c(RX(r), 130, 6, v.b > 0 ? 'fg' : 'fo') + K.t(170, 40, `3 + (${signo(v.b)}) = ${signo(r)}`, 'b') + K.t(170, 64, r > 3 ? 'mayor que 3' : 'no es mayor que 3', r > 3 ? 's tm' : 's to');
  };
  // «n² + 1 siempre es par».
  const puntos = (v, K) => {
    const n = Math.abs(v.n), u = n > 4 ? 16 : 20, o = [40, 30];
    let h = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) h += K.c(o[0] + i * u + u / 2, o[1] + j * u + u / 2, u / 2 - 3, 'fa');
    h += K.c(o[0] + n * u + 18, o[1] + u / 2, u / 2 - 3, 'fo');
    const q = v.n * v.n + 1;
    return h + K.t(330, 60, `n = ${signo(v.n)}: ${q}`, 'b', 'end') + K.t(330, 84, q % 2 ? 'impar' : 'par', q % 2 ? 's to' : 's tm', 'end');
  };
  // «Al dividir entre 2, el resultado es menor».
  const mitad = (v, K) => {
    let h = recta(K, 130) + K.c(RX(v.x), 130, 7, 'fa') + K.c(RX(v.x / 2), 130, 5, v.x / 2 < v.x ? 'fg' : 'fo');
    h += K.ar(RX(v.x), 154, RX(v.x / 2), 154, v.x / 2 < v.x ? 'lg' : 'lo');
    return h + K.t(170, 40, `${signo(v.x)} ÷ 2 = ${signo(v.x / 2)}`, 'b') + K.t(170, 64, v.x / 2 < v.x ? 'menor' : 'no es menor', v.x / 2 < v.x ? 's tm' : 's to');
  };
  // Buses cada 4 minutos y trenes cada 6, en un tablero de 1 a 36.
  const tablero = (v, K) => {
    const n = v.f * 6 + v.c + 1;
    let h = '';
    for (let k = 1; k <= 36; k++) {
      const c = (k - 1) % 6, f = Math.floor((k - 1) / 6), x = 30 + c * 38, y = 18 + f * 30, juntos = k % 12 === 0;
      h += K.r(x - 17, y, 34, 26, k === n ? (juntos && k % 24 ? 'fo' : 'fa') : juntos ? 'fc' : 'fn', 5) + K.t(x, y + 18, k, k === n ? 'b' : 's tm');
    }
    return h + K.t(330, 40, n % 4 ? 'sin bus' : 'bus', 's tm', 'end') + K.t(330, 62, n % 6 ? 'sin tren' : 'tren', 's tm', 'end') + K.t(330, 84, n % 24 ? 'no es de 24' : 'de 24', 's tm', 'end');
  };
  // Lo que viene: con un solo dato salen muchas respuestas.
  const recta8 = (v, K) => {
    const X = x => 50 + x * 30, Y = y => 180 - y * 18;
    let h = K.l(X(0), Y(0), X(8.5), Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(8.5), 'lm') + K.t(X(8.5), Y(0) + 16, 'x', 's tm') + K.t(X(0) - 10, Y(8.5), 'y', 's tm');
    h += K.f(v.r, K.l(X(0), Y(8), X(8), Y(0), 'la') + K.t(X(5), Y(5) - 6, 'x + y = 8', 's ta', 'start'));
    for (let x = 0; x <= 8; x++) h += K.f(v.p, K.c(X(x), Y(8 - x), 4, 'fa'));
    return h + K.f(v.u, K.l(X(0), Y(2), X(8), Y(2), 'lg d') + K.c(X(6), Y(2), 7, 'fg') + K.t(X(8), Y(2) - 8, 'y = 2', 's tg', 'end'));
  };

  // Antes de primo-impostor: por qué una fórmula de primos falla. Si n es el número que se suma, todos los sumandos lo
  // tienen de factor y el resultado se arma en rectángulo. Puntos en filas (primo: una sola fila).
  const menor = m => { for (let d = 2; d * d <= m; d++) if (m % d === 0) return d; return 1; };
  const filas = (K, m, d) => {
    const cols = d > 1 ? m / d : m, sp = Math.min(14, 280 / cols);
    let h = '';
    for (let i = 0; i < m; i++) h += K.c(30 + (i % cols) * sp + sp / 2, 56 + Math.floor(i / cols) * sp, sp * 0.33, d > 1 ? 'fo' : 'fa');
    return h;
  };
  const seisN = (v, K) => {
    const n = Math.round(v.n), m = 6 * n + 5;
    let h = K.r(20, 10, 300, 28, 'fc', 8) + K.t(170, 29, '«6n + 5 es primo para todo n»', 's ta') + filas(K, m, v.f ? 5 : 1);
    h += K.t(170, 160, `n = ${n}: 6 · ${n} + 5 = ${m}`, 'b');
    return h + K.t(170, 184, v.f ? `${m} = 5 · ${m / 5}: no es primo` : 'solo en fila: primo', v.f ? 's to' : 's tm');
  };
  const dosN = (v, K) => {
    const m = 2 * v.n * v.n + 3, d = menor(m);
    let h = K.r(20, 10, 300, 28, 'fc', 8) + K.t(170, 29, '«2n² + 3 es primo para todo n»', 's ta') + filas(K, m, d);
    h += K.t(170, 150, d > 1 ? `${m} = ${d} · ${m / d}` : `${m}: solo en fila`, d > 1 ? 'b to' : 'b') + K.l(70, 180, 270, 180, 'lm');
    for (let n = 0; n <= 4; n++) h += K.l(70 + n * 50, 175, 70 + n * 50, 185, 'lm') + K.t(70 + n * 50, 200, n, 's tm');
    return h;
  };

  const ARG2_PRIMO = {
    'El primero es 3: mueve el segundo': viejo => [viejo,
      xpMira('dibujo', 'Que una fórmula funcione en los primeros casos no prueba nada. Para hallar el caso que falla, busca un n que deje sacar un **factor común**.', { dib: seisN, v: { n: 0, f: 0 }, alto: 200 }, [
        ['La afirmación: seis n más cinco es primo. Con n igual a cero da 5, que es primo.', {}],
        ['Con n igual a 1, 2, 3 y 4 salen 11, 17, 23 y 29: todos primos. Parece que siempre.', { n: 4 }],
        ['Prueba n igual a 5, el mismo número que se suma: los dos sumandos tienen el factor 5.', { n: 5 }, '$6 \\cdot 5 + 5$'],
        ['Se saca el 5 de factor común: 5 por 7 da 35, y los puntos se arman en rectángulo.', { f: 1 }, '$5 \\cdot (6 + 1) = 35$'],
        ['Con cuadrados pasa igual: si todos los sumandos comparten un factor, el resultado no es primo.', {}],
      ], 'Si n hace que todos los sumandos compartan un factor, se saca de factor común y el resultado no es primo.'),
      xpHaz('dibujo', '«2n² + 3 es primo para todo n». Mueve n hasta un caso que **no** sea primo: busca un factor que compartan los sumandos.', { dib: dosN, v: { n: 1 }, cumple: v => menor(2 * v.n * v.n + 3) > 1, sol: { n: 3 }, alto: 210,
        manijas: [{ k: 'n', min: 0, max: 4, paso: 1, cara: 'h', en: v => [70 + v.n * 50, 180], de: x => (x - 70) / 50 }],
        lee: v => `$2 \\cdot ${v.n}^2 + 3 = ${2 * v.n * v.n + 3}$`, dice: () => 'Con 0, 1 y 2 sale primo. ¿Qué n comparte factor con el 3?' },
      'Con n = 3 los dos sumandos tienen el factor 3: 2 · 9 + 3 = 3 · (6 + 1) = 21, que no es primo.')],
  };

  xpCambia('icf-ma-argumenta-2', {
    '^': { ...xpMira('dibujo', 'Viene de los primos: en la criba casi todos los primos son impares. Pero «casi todos» no es «todos»: uno solo basta para tumbar la frase.', { dib: criba, v: { p: 0, d: 0 }, alto: 206 }, [
      ['Los números del uno al veinticuatro.', {}],
      ['Los primos: dos, tres, cinco, siete, once, trece, diecisiete, diecinueve y veintitrés.', { p: 1 }],
      ['Todos son impares, menos uno: el dos.', { p: 1, d: 1 }],
      ['Ese solo caso basta para que «todos los primos son impares» sea falsa.', { p: 1, d: 1 }],
    ], 'Muchos casos a favor no prueban un «todos»; uno en contra lo tumba.'), conecta: 'icf-ma-cuentas-3' },
    'Todos los meses tienen 30 días o más': xpHaz('dibujo', 'En el juicio, el abogado afirma: «todos los meses tienen 30 días o más». Lleva el puntero al mes que lo tumba.', { dib: meses, v: { m: 4 }, cumple: v => DIAS[v.m] < 30, sol: { m: 1 }, alto: 200,
      manijas: [{ k: 'm', min: 0, max: 11, paso: 1, cara: 'h', en: v => [30 + v.m * 22, 186], de: x => (x - 30) / 22 }],
      lee: v => `${DIAS[v.m]} días`, dice: () => 'Busca la barra que no llega a la línea.' }, 'Febrero tiene 28 o 29 días: un solo mes basta para tumbar el «todos».'),
    'Todo múltiplo de 4 es múltiplo de 8': xpHaz('dibujo', '«Todo múltiplo de 3 es impar». Lleva la marca a un número que la tumbe: tiene que **ser** múltiplo de 3 y **no** ser impar.', { dib: cintaTres, v: { n: 9 }, cumple: v => v.n % 6 === 0, sol: { n: 6 }, alto: 160,
      manijas: [{ k: 'n', min: 1, max: 20, paso: 1, cara: 'h', en: v => [NX(v.n), 138], de: x => (x - 18) / 15.2 }],
      lee: v => `${v.n}: ${v.n % 3 ? 'no es de 3' : 'de 3'} y ${v.n % 2 ? 'impar' : 'par'}`, dice: () => 'Un número par que esté en la tabla del 3.' }, 'El contraejemplo cumple la condición y falla la conclusión: el 6, el 12 o el 18.'),
    'Si sumo dos números, el resultado es mayor que el primero': xpHaz('dibujo', '«Si sumo dos números, el resultado es mayor que el primero». El primero es 3: mueve el segundo hasta que la suma **no** quede a la derecha del 3.', { dib: suma, v: { b: 2 }, cumple: v => v.b <= 0, sol: { b: -2 }, alto: 180,
      manijas: [{ k: 'b', min: -6, max: 3, paso: 1, cara: 'h', en: v => [RX(3 + v.b), 150], de: x => (x - 170) / 24 - 3 }],
      lee: v => `$3 + (${signo(v.b)}) = ${signo(3 + v.b)}$`, dice: () => 'Sumar no siempre lleva a la derecha.' }, 'Con el cero o un negativo la suma no crece: la frase solo vale para positivos.'),
    'si ocurre siempre o a veces': xpHaz('dibujo', 'Con n entero, «n² + 1 siempre es par». Prueba y cambia n hasta un caso en que salga **impar**.', { dib: puntos, v: { n: 3 }, cumple: v => (v.n * v.n + 1) % 2 === 1, sol: { n: 2 }, alto: 170,
      manijas: [{ k: 'n', min: -5, max: 5, paso: 1, cara: 'h', en: v => [170 + v.n * 28, 160], de: x => (x - 170) / 28 }],
      lee: v => `$${v.n < 0 ? `(${signo(v.n)})` : v.n}^2 + 1 = ${v.n * v.n + 1}$`, dice: () => 'Mira qué pasa cuando n es par.' }, 'Con n impar sale par; con n par, impar: ocurre a veces, no siempre.'),
    'Al dividir un número entre 2': xpHaz('dibujo', '«Al dividir un número entre 2, el resultado es menor». Mueve el número hasta que su mitad **no** quede a su izquierda.', { dib: mitad, v: { x: 4 }, cumple: v => v.x <= 0, sol: { x: -4 }, alto: 180,
      manijas: [{ k: 'x', min: -6, max: 6, paso: 1, cara: 'h', en: v => [RX(v.x), 130], de: x => (x - 170) / 24 }],
      lee: v => `$${signo(v.x)} \\div 2 = ${signo(v.x / 2)}$`, dice: () => 'Prueba con el cero y con los negativos.' }, 'La mitad de −4 es −2, que es mayor: los negativos y el cero tumban la frase.'),
    'Subraya el cambio que la tumba': xpHaz('dibujo', 'En la terminal sale un bus cada 4 minutos y un tren cada 6. El cartel: «si salen juntos, pasó un múltiplo de 24 minutos». Lleva la marca al minuto que lo tumba.', { dib: tablero, v: { c: 1, f: 2 }, cumple: v => { const n = v.f * 6 + v.c + 1; return n % 12 === 0 && n % 24 !== 0; }, sol: { c: 5, f: 1 }, alto: 200,
      manijas: [{ k: ['c', 'f'], min: [0, 0], max: [5, 5], paso: [1, 1], cara: 'xy', en: v => [30 + v.c * 38, 31 + v.f * 30], de: (x, y) => [(x - 30) / 38, (y - 31) / 30] }],
      lee: v => `minuto ${v.f * 6 + v.c + 1}`, dice: () => 'Salen juntos cuando el minuto está en las dos tablas.' }, 'Salen juntos a los 12 minutos, que no es múltiplo de 24: el cartel cae.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: a veces lo que falla no es el razonamiento sino los datos. Con «x + y = 8» y enteros desde 0 salen nueve parejas; hace falta otro dato para dejar una.', { dib: recta8, v: { r: 0, p: 0, u: 0 }, alto: 206 }, [
      ['Un solo dato: x más y es ocho.', { r: 1 }],
      ['Con enteros desde cero caben nueve parejas sobre la recta.', { r: 1, p: 1 }],
      ['Si además y es dos, queda una sola: seis y dos.', { r: 1, p: 1, u: 1 }],
      ['Un dato dejaba nueve respuestas; dos datos, una sola.', { r: 1, p: 1, u: 1 }],
    ], 'Si con los datos salen varias respuestas, la información no alcanza.'), prepara: 'icf-ma-argumenta-3' },
  });

  xpCambia('icf-ma-argumenta-2', ARG2_PRIMO);   // después: la clave es el texto que deja el cambio de arriba

  // ================================================================================== lección 3: el expediente
  // Promedio (mundo 14): el promedio por la cantidad de datos da la suma, aunque no se sepa cada dato.
  const sumaPromedio = (v, K) => {
    const Y = q => 170 - q * 8, d = [9, 14, 13];
    let h = K.l(24, 170, 320, 170, 'lm');
    d.forEach((q, i) => { h += K.r(50 + i * 60 - 20, Y(q), 40, 170 - Y(q), v.s ? 'fn' : 'fa', 4) + K.t(50 + i * 60, Y(q) - 6, v.s ? '?' : q, v.s ? 's tm' : 'b'); });
    h += K.f(v.m, K.l(24, Y(12), 200, Y(12), 'lf d') + K.t(200, Y(12) - 6, 'promedio 12', 's tf', 'end'));
    return h + K.f(v.t, K.r(236, 60, 80, 70, 'fc', 8) + K.t(276, 88, '3 · 12', 's tm') + K.t(276, 114, '= 36', 'b ta'));
  };
  // Una caja con base 3 × 4: sin el volumen no hay alto; con él, uno solo.
  const cajaAlto = (v, K) => K.caja([110, 186], 15, 3, 4, v.h, 'fa') + K.t(330, 50, `volumen = 3 · 4 · ${v.h}`, 's tm', 'end') + K.t(330, 76, `= ${12 * v.h}`, 'b ta', 'end');
  // Dos rectas de precios: cada dato solo es una recta de posibles; juntos se cruzan.
  const dosRectas = (v, K) => {
    const X = x => 50 + x * 42, Y = y => 180 - y * 22;
    let h = K.l(X(0), Y(0), X(6.5), Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(7.5), 'lm');
    for (let k = 1; k <= 6; k++) h += K.t(X(k), Y(0) + 16, k, 's tm') + K.t(X(0) - 10, Y(k) + 4, k, 's tm', 'end');
    h += K.l(X(0), Y(7), X(3.5), Y(0), 'la') + K.t(X(0.4) + 6, Y(7) + 4, '2x + y = 7', 's ta', 'start');
    h += K.l(X(0), Y(4), X(4), Y(0), 'lg') + K.t(X(4) - 2, Y(0) - 8, 'x + y = 4', 's tg', 'start');
    const a = 2 * v.x + v.y === 7, b = v.x + v.y === 4;
    return h + K.c(X(v.x), Y(v.y), 8, a && b ? 'fo' : a || b ? 'fa' : 'fn') + K.t(330, 24, `cuaderno ${v.x}, lápiz ${v.y}`, 's tm', 'end');
  };
  // Edades de tres hermanos con promedio 15.
  const hermanos = (v, K) => {
    const Y = q => 180 - q * 7, d = [12, 14, v.c], m = (12 + 14 + v.c) / 3;
    let h = K.l(24, 180, 320, 180, 'lm') + K.l(24, Y(15), 290, Y(15), 'lf d') + K.t(334, Y(15) - 6, 'pide 15', 's tf', 'end');
    d.forEach((q, i) => { h += K.r(70 + i * 80 - 22, Y(q), 44, 180 - Y(q), i === 2 ? 'fo' : 'fa', 4) + K.t(70 + i * 80, Y(q) - 6, q, 'b'); });
    return h + K.l(24, Y(m), 290, Y(m), 'la') + (Math.abs(m - 15) > 0.01 ? K.t(334, Y(m) + 16, `hay ${Math.round(m * 100) / 100}`, 's ta', 'end') : '');
  };
  // «¿Es x mayor que y?» con solo el dato «x es par».
  const xy = (v, K) => {
    const X = k => 30 + k * 28;
    let h = K.l(X(0) - 8, 120, X(10) + 8, 120, 'lm');
    for (let k = 0; k <= 10; k++) h += K.l(X(k), 115, X(k), 125, 'lm') + K.t(X(k), 160, k, 's tm');
    h += K.c(X(v.x), 120, 9, v.x % 2 ? 'fn' : 'fa') + K.t(X(v.x), 98, 'x', 'b') + K.c(X(v.y), 120, 7, 'fc') + K.t(X(v.y), 146, 'y', 'b');
    return h + K.t(170, 40, `x = ${v.x} (${v.x % 2 ? 'impar' : 'par'}), y = ${v.y}`, 's tm') + K.t(170, 64, v.x > v.y ? 'x es mayor' : v.x < v.y ? 'x es menor' : 'iguales', 's ta');
  };
  // Una carretera: tiempo y velocidad alcanzan para la distancia.
  const carretera = (v, K) => {
    const X = d => 20 + d * 1.25;
    let h = K.l(X(0), 120, X(240), 120, 'lm');
    for (let d = 0; d <= 240; d += 30) h += K.l(X(d), 114, X(d), 126, 'lm') + K.t(X(d), 146, d, 's tm');
    h += K.r(X(v.d) - 16, 92, 32, 20, 'fa', 5) + K.c(X(v.d) - 8, 114, 4, 'fc') + K.c(X(v.d) + 8, 114, 4, 'fc');
    return h + K.t(170, 40, `${v.d} km a 60 km/h: ${Math.round(v.d / 60 * 100) / 100} h`, 's ta') + K.t(170, 64, 'salió 8:20 · llegó 10:50', 's tm');
  };
  // Tres pagos que suman 45, nadie más de 20: el menor pago posible.
  const pagos = (v, K) => {
    const Y = q => 170 - q * 6, c = 45 - v.a - v.b, mal = c > 20;
    let h = K.l(24, 170, 320, 170, 'lm') + K.l(24, Y(20), 320, Y(20), 'lf d') + K.t(320, Y(20) - 6, 'tope: 20', 's tf', 'end');
    [[v.a, 'fa'], [v.b, 'fa'], [Math.min(c, 26), mal ? 'fo' : 'fg']].forEach(([q, cls], i) => { h += K.r(60 + i * 80 - 22, Y(q), 44, 170 - Y(q), cls, 4) + K.t(60 + i * 80, Y(q) - 6, i === 2 ? c : q, 'b'); });
    return h + K.t(220, 190, mal ? 'el tercero pasa el tope' : 'el tercero', mal ? 's to' : 's tm');
  };

  xpCambia('icf-ma-argumenta-3', {
    '^': { ...xpMira('dibujo', 'Viene del promedio: aunque no se sepa cada dato, el promedio por la cantidad de datos da la suma. Un dato puede estar escondido en otros.', { dib: sumaPromedio, v: { s: 0, m: 0, t: 0 }, alto: 200 }, [
      ['Tres compras: nueve, catorce y trece mil.', {}],
      ['Su promedio es doce.', { m: 1 }],
      ['Si se tapan los tres datos y solo queda el promedio…', { m: 1, s: 1 }],
      ['…la suma sigue saliendo: tres por doce, treinta y seis.', { m: 1, s: 1, t: 1 }],
    ], 'Promedio por cantidad = suma: un dato que no se ve puede salir de otros.'), conecta: 'icf-ma-datos-2' },
    'Se quiere el alto de una caja': xpHaz('dibujo', 'Una caja tiene base de 3 × 4. Sin otro dato su alto puede ser cualquiera; el dato que faltaba es su volumen: **60**. Sube el alto hasta que lo cumpla.', { dib: cajaAlto, v: { h: 2 }, metas: { h: 5 }, alto: 200,
      manijas: [{ k: 'h', min: 1, max: 7, paso: 1, cara: 'v', en: v => [80, 186 - v.h * 15], de: (x, y) => (186 - y) / 15 }],
      lee: v => `$3 \\cdot 4 \\cdot ${v.h} = ${12 * v.h}$`, dice: () => 'La base ya da 12 cubitos por piso.' }, 'Con la base y el volumen el alto queda determinado: una sola respuesta.'),
    'el precio de un lápiz': { ...xpHaz('dibujo', 'Como en los sistemas: 2 cuadernos y un lápiz valen 7; uno y uno, 4. Cada dato solo es una recta de precios. Lleva el punto al único que cumple los dos.', { dib: dosRectas, v: { x: 1, y: 1 }, cumple: v => 2 * v.x + v.y === 7 && v.x + v.y === 4, sol: { x: 3, y: 1 }, alto: 206,
      manijas: [{ k: ['x', 'y'], min: [0, 0], max: [6, 7], paso: [1, 1], cara: 'xy', en: v => [50 + v.x * 42, 180 - v.y * 22], de: (x, y) => [(x - 50) / 42, (180 - y) / 22] }],
      lee: v => `$2 \\cdot ${v.x} + ${v.y} = ${2 * v.x + v.y}$ · $${v.x} + ${v.y} = ${v.x + v.y}$`, dice: () => 'Busca dónde se cruzan las dos rectas.' }, 'Un dato solo deja muchos precios; los dos juntos, uno: donde se cruzan.'), conecta: 'icf-ma-ecuaciones-3' },
    'edad promedio de 3 hermanos': xpHaz('dibujo', 'Se pide la edad del tercer hermano. Datos: los otros tienen 12 y 14, y el promedio de los tres es **15**. Sube su barra hasta que el promedio sea 15.', { dib: hermanos, v: { c: 13 }, metas: { c: 19 }, alto: 200,
      manijas: [{ k: 'c', min: 5, max: 24, paso: 1, cara: 'v', en: v => [230, 180 - v.c * 7], de: (x, y) => (180 - y) / 7 }],
      lee: v => `$(12 + 14 + ${v.c}) \\div 3 = ${Math.round((26 + v.c) / 3 * 100) / 100}$`, dice: () => 'Los tres deben sumar tres veces el promedio.' }, 'Los tres suman 45: el tercero tiene 45 − 26 = 19. Con esos datos alcanza.'),
    'Dato 2: x es par': xpHaz('dibujo', '¿Es x mayor que y? Con el dato «x es par» solo, ¿alcanza? Pon a x en un número **par** y **mayor** que y; así ves que ese dato no decide.', { dib: xy, v: { x: 2, y: 5 }, cumple: v => v.x % 2 === 0 && v.x > v.y, sol: { x: 6, y: 5 }, alto: 170,
      manijas: [{ k: 'x', min: 0, max: 10, paso: 1, cara: 'h', en: v => [30 + v.x * 28, 120], de: x => (x - 30) / 28 }, { k: 'y', min: 0, max: 10, paso: 1, cara: 'h', en: v => [30 + v.y * 28, 140], de: x => (x - 30) / 28 }],
      lee: v => `x = ${v.x}, y = ${v.y}`, dice: () => 'Antes x era par y menor; ahora haz que sea par y mayor.' }, 'Con x = 2 e y = 5, x es menor; con x = 6 e y = 5, mayor: el dato «x es par» no alcanza.'),
    'Un bus salió a las 7:10': xpHaz('dibujo', 'Un bus salió a las 8:20 y llegó a las 10:50, siempre a 60 km/h. No dicen la distancia, pero se puede sacar. Lleva el bus a donde llegó.', { dib: carretera, v: { d: 60 }, metas: { d: 150 }, alto: 170,
      manijas: [{ k: 'd', min: 0, max: 240, paso: 30, cara: 'h', en: v => [20 + v.d * 1.25, 102], de: x => (x - 20) / 1.25 }],
      lee: v => `$${v.d} \\div 60 = ${Math.round(v.d / 60 * 100) / 100}$ h`, dice: () => 'Primero cuenta cuánto tiempo viajó.' }, 'Viajó 2.5 h a 60 km/h: 150 km. El dato estaba escondido en las horas.'),
    'recogieron 30 tapas': xpHaz('dibujo', 'Tres amigos pagaron entre todos **45** mil y nadie pagó más de 20. No se sabe cuánto puso cada uno. Mueve los dos primeros pagos hasta que el tercero sea **el menor posible**.', { dib: pagos, v: { a: 15, b: 15 }, metas: { a: 20, b: 20 }, alto: 200,
      manijas: [{ k: 'a', min: 5, max: 20, paso: 1, cara: 'v', en: v => [60, 170 - v.a * 6], de: (x, y) => (170 - y) / 6 }, { k: 'b', min: 5, max: 20, paso: 1, cara: 'v', en: v => [140, 170 - v.b * 6], de: (x, y) => (170 - y) / 6 }],
      lee: v => `tercero: $45 - ${v.a} - ${v.b} = ${45 - v.a - v.b}$`, dice: () => 'Lo que los otros ponen de más, el tercero lo pone de menos.' }, 'Si los otros dos ponen el tope, el tercero pone 5: al menos 5 mil, con seguridad.'),
  });
}
