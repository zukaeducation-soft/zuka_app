// Álgebra Lineal · explicación de lin-5 «Eliminación de Gauss y Gauss-Jordan» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: tres operaciones de fila que no cambian las soluciones, la escalera de pivotes, la sustitución hacia atrás y la forma
// reducida, donde la última columna ya es la respuesta. Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  const LK = (() => {
    const txt = x => sg(x);
    const ancho = s => { let w = 0; for (const ch of String(s)) w += /[0-9−\-+=]/.test(ch) ? 7.4 : /[a-zλ]/.test(ch) ? 6.6 : ch === '/' ? 4.6 : 7; return w; };
    const colW = (M, o = {}) => o.w || Math.max(24, ...M.flat().map(s => ancho(txt(s)) + 12));
    const cor = (K, x, y, h, l) => K.pl([[x + 6 * l, y], [x, y], [x, y + h], [x + 6 * l, y + h]], 'lk-cb');
    function mat(K, x, y, M, o = {}) {
      const w = colW(M, o), h = o.h || 22, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
      let s = '';
      for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
      s += cor(K, x, y, H, 1) + cor(K, x + W, y, H, -1);
      if (o.aug != null) s += K.l(x + 7 + o.aug * w, y + 5, x + 7 + o.aug * w, y + H - 5, 'lm');
      M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, txt(e), o.cls?.(i, j) || ''); }));
      return s;
    }
    return { mat };
  })();
  // «F₂ + k·F₁» escrito como se lee.
  const SUB = ['₁', '₂', '₃'];
  const op = (k, a, b) => (k === 0 ? `F${SUB[a]}` : k < 0 ? `F${SUB[a]} − ${k === -1 ? '' : -k}F${SUB[b]}` : `F${SUB[a]} + ${k === 1 ? '' : k}F${SUB[b]}`);
  const flecha = (K, x0, x1, y, et) => K.l(x0, y, x1, y, 'lm') + K.pl([[x1 - 6, y - 4], [x1, y], [x1 - 6, y + 4]], 'lm') + K.t((x0 + x1) / 2, y - 8, et, 's to');
  const O2 = { w: 34, h: 28, aug: 2 }, O3 = { w: 34, h: 28, aug: 3 };

  // 1 · tres operaciones de fila
  const M0 = [[2, 4, 10], [3, 1, 5]], M1 = [[1, 2, 5], [3, 1, 5]], M2 = [[1, 2, 5], [0, -5, -10]];
  const PASO = {
    cambia: [M0, [[3, 1, 5], [2, 4, 10]], 'F₁ ↔ F₂', i => 'fh', 'intercambiar dos filas'],
    escala: [M0, M1, '½F₁', i => (i === 0 ? 'fh' : ''), 'escalar una fila'],
    suma: [M1, M2, 'F₂ − 3F₁', i => (i === 1 ? 'fh' : ''), 'sumar un múltiplo de otra fila'],
  };
  const ops = (v, K) => {
    if (v.p === 'ini') return K.t(170, 24, 'la matriz aumentada de un sistema', 's tm') + LK.mat(K, 112, 46, M0, O2) + K.t(170, 140, '2x + 4y = 10   y   3x + y = 5', 's tm');
    const [a, b, et, fila, nom] = PASO[v.p];
    return K.t(170, 24, nom, 's tm') + LK.mat(K, 20, 46, a, O2) + flecha(K, 142, 198, 82, et) + LK.mat(K, 204, 46, b, { ...O2, fila })
      + K.f(v.eq, K.t(170, 150, 'antes y después, la solución es (1, 2)', 's to'));
  };
  const H1 = [[2, 1, 4], [6, 5, 8]];
  const haz1 = (v, K) => {
    const R = [H1[0], H1[1].map((e, j) => e + v.k * H1[0][j])];
    return K.t(56, 22, 'pivote', 's tm') + LK.mat(K, 20, 30, H1, { ...O2, cls: (i, j) => (i === 0 && j === 0 ? 'to' : '') })
      + flecha(K, 142, 198, 66, op(v.k, 1, 0)) + LK.mat(K, 204, 30, R, { ...O2, fila: i => (i === 1 ? 'fh' : ''), cls: (i, j) => (i === 1 && j === 0 ? (R[1][0] ? 'tf' : 'to') : '') });
  };

  // 2 · la escalera de Gauss
  const ESC = [
    [[1, 2, 1, 4], [2, 5, 1, 8], [-1, 1, 3, 3]],
    [[1, 2, 1, 4], [0, 1, -1, 0], [-1, 1, 3, 3]],
    [[1, 2, 1, 4], [0, 1, -1, 0], [0, 3, 4, 7]],
    [[1, 2, 1, 4], [0, 1, -1, 0], [0, 0, 7, 7]],
  ];
  const ESC_OP = ['', 'F₂ − 2F₁', 'F₃ + F₁', 'F₃ − 3F₂'], ESC_FILA = [-1, 1, 2, 2];
  const X0 = 20, Y0 = 40, W = 34, H = 28;
  const celda = (i, j) => [X0 + 7 + j * W, Y0 + 4 + i * H];
  const bx = j => X0 + 7 + j * W, by = i => Y0 + 4 + i * H;
  const escalera = K => K.pl([[bx(0), by(1)], [bx(1), by(1)], [bx(1), by(2)], [bx(2), by(2)], [bx(2), by(3)]], 'lo gr');
  const gauss = (v, K) => {
    const e = Math.round(v.e);
    let h = ['x', 'y', 'z', 'b'].map((et, j) => K.t(celda(0, j)[0] + W / 2, Y0 - 6, et, 's tm')).join('');
    h += K.f(v.piv, [0, 1, 2].map(i => { const [x, y] = celda(i, i); return i <= Math.max(0, e - 1) || v.esc > 0.5 ? K.r(x + 3, y + 3, W - 6, H - 6, 'fho', 4) : ''; }).join(''));
    h += LK.mat(K, X0, Y0, ESC[e], { ...O3, fila: i => (i === ESC_FILA[e] ? 'fh' : '') });
    if (e) h += K.t(255, 90, ESC_OP[e], 's to');
    return h + K.f(v.esc, escalera(K) + K.t(255, 120, 'forma escalonada', 's to') + K.t(170, 166, 'pivotes 1, 1 y 7: debajo de cada uno, solo ceros', 's tm'));
  };
  const HZ2 = [[1, -1, 2, 1], [0, 1, 3, 2], [0, 2, 5, 6]];
  const slot2 = j => ({ x: 20 + 7 + j * 40 + 20, y: 30 + 4 + 3 * 40 + 20, w: 36, h: 34 });
  const fondo2 = K => ['x', 'y', 'z', 'b'].map((et, j) => K.t(20 + 7 + j * 40 + 20, 22, et, 's tm')).join('')
    + LK.mat(K, 20, 30, [...HZ2, [0, '', '', '']], { w: 40, h: 40, aug: 3, fila: i => (i === 3 ? 'fh' : '') })
    + K.t(268, 122, 'F₃ − 2F₂', 's to') + K.t(268, 194, 'nueva fila 3', 's tm');

  // 3 · sustitución hacia atrás
  const SUST = ESC[3], ECS = ['x + 2y + z = 4', 'y − z = 0', '7z = 7'], VAL = ['x = 1', 'y = 1', 'z = 1'];
  const atras = (v, K) => {
    const act = v.x > 0.5 ? 0 : v.y > 0.5 ? 1 : v.z > 0.5 ? 2 : -1;
    let h = LK.mat(K, 14, 24, SUST, { ...O3, fila: i => (i === act ? 'fh' : '') });
    ECS.forEach((t, i) => { h += K.f(v.eq, K.t(188, 24 + 4 + i * 28 + 19, t, 's', 'start')); });
    h += K.f(v.z, K.t(332, 81, VAL[2], 's to', 'end')) + K.f(v.y, K.t(332, 53, VAL[1], 's to', 'end')) + K.f(v.x, K.t(332, 25, VAL[0], 's to', 'end'));
    return h + K.f(v.ok, K.t(170, 140, 'la solución es (1, 1, 1): de abajo hacia arriba', 's to'));
  };
  const HZ3 = [[1, -1, 2, 5], [0, 1, 1, 4], [0, 0, 2, 6]];
  const slot3 = i => ({ x: 290, y: 24 + 4 + i * 40 + 20, w: 44, h: 34 });
  const fondo3 = K => LK.mat(K, 20, 24, HZ3, { w: 40, h: 40, aug: 3 }) + ['x =', 'y =', 'z ='].map((t, i) => K.t(262, 24 + 4 + i * 40 + 25, t, '', 'end')).join('');

  // 4 · Gauss-Jordan
  const GJ = [ESC[3], [[1, 2, 1, 4], [0, 1, -1, 0], [0, 0, 1, 1]], [[1, 2, 1, 4], [0, 1, 0, 1], [0, 0, 1, 1]],
    [[1, 2, 0, 3], [0, 1, 0, 1], [0, 0, 1, 1]], [[1, 0, 0, 1], [0, 1, 0, 1], [0, 0, 1, 1]]];
  const GJ_OP = ['', '(1/7)F₃', 'F₂ + F₃', 'F₁ − F₃', 'F₁ − 2F₂'], GJ_FILA = [-1, 2, 1, 0, 0];
  const jordan = (v, K) => {
    const g = Math.round(v.g);
    let h = ['x', 'y', 'z', 'b'].map((et, j) => K.t(celda(0, j)[0] + W / 2, Y0 - 6, et, 's tm')).join('');
    h += K.f(v.red, [0, 1, 2].map(i => { const [x, y] = celda(i, i); return K.r(x + 3, y + 3, W - 6, H - 6, 'fhg', 4); }).join(''));
    h += LK.mat(K, X0, Y0, GJ[g], { ...O3, fila: i => (i === GJ_FILA[g] ? 'fh' : '') });
    if (g) h += K.t(255, 90, GJ_OP[g], 's to');
    return h + K.f(v.red, K.t(255, 120, 'forma reducida', 's tg') + K.t(170, 166, 'la última columna ya es la solución (1, 1, 1)', 's to'));
  };
  const H4 = [[1, 4, 9], [0, 1, 2]];
  const haz4 = (v, K) => {
    const R = [H4[0].map((e, j) => e + v.k * H4[1][j]), H4[1]];
    return LK.mat(K, 20, 30, H4, { ...O2, cls: (i, j) => (i === 0 && j === 1 ? 'to' : '') })
      + flecha(K, 142, 198, 66, op(v.k, 0, 1)) + LK.mat(K, 204, 30, R, { ...O2, fila: i => (i === 0 ? 'fh' : ''), cls: (i, j) => (i === 0 && j === 1 ? (R[0][1] ? 'tf' : 'to') : '') });
  };

  // Problema: entradas de cine
  const CI = [[1, 1, 30], [8, 5, 201]], OC = { w: 38, h: 28, aug: 2 };
  const cine = (v, K) => {
    const R = [CI[0], CI[1].map((e, j) => e + v.k * CI[0][j])];
    return ['a', 'n', 'b'].map((et, j) => K.t(14 + 7 + j * 38 + 19, 22, et, 's tm')).join('')
      + LK.mat(K, 14, 30, CI, OC) + flecha(K, 146, 194, 66, op(v.k, 1, 0)) + LK.mat(K, 198, 30, R, { ...OC, fila: i => (i === 1 ? 'fh' : '') })
      + K.t(170, 122, `${sg(R[1][0])}a + ${sg(R[1][1])}n = ${sg(R[1][2])}`, 's', 'middle');
  };

  xpLec('lin-5', [
    ['Tres operaciones de fila',
      xpMira('dibujo', 'Una matriz aumentada se puede **transformar** sin tocar sus soluciones.', { dib: ops, v: { p: 'ini', eq: 0 }, alto: 170 }, [
        ['Esta matriz guarda el sistema 2x + 4y = 10 y 3x + y = 5. Su solución es (1, 2).', { p: 'ini' }],
        ['Intercambiar: dos filas cambian de lugar. Son las mismas ecuaciones en otro orden.', { p: 'cambia' }, '$F_1 \\leftrightarrow F_2$'],
        ['Escalar: una fila se multiplica por un número distinto de cero, aquí por un medio.', { p: 'escala' }, '$\\tfrac{1}{2}F_1$'],
        ['Sumar: a una fila se le suma un múltiplo de otra. Así aparece un cero debajo del 1.', { p: 'suma' }, '$F_2 - 3F_1$'],
        ['Ninguna de las tres cambia la solución: el sistema nuevo es equivalente al de antes.', { eq: 1 }],
      ], 'Intercambiar, escalar por un número distinto de cero y sumar un múltiplo de otra fila no cambian las soluciones.'),
      xpHaz('dibujo', 'Elige $k$ para que $F_2 + kF_1$ ponga un **cero** debajo del pivote 2.', { dib: haz1, v: { k: 0 }, metas: { k: -3 }, alto: 190,
        manijas: [{ k: 'k', min: -5, max: 5, paso: 1, et: 'k, las veces que se suma F₁' }],
        lee: v => `$6 + ${v.k < 0 ? `(${v.k})` : v.k} \\cdot 2 = ${6 + 2 * v.k}$`,
        dice: v => (6 + 2 * v.k === 0 ? 'Cero debajo del pivote: la segunda fila ya no tiene x.' : 6 + 2 * v.k > 0 ? 'Todavía queda x en la segunda fila: resta más veces F₁.' : 'Te pasaste: el número quedó negativo.') },
        'Con $k = -3$: $6 - 3 \\cdot 2 = 0$ y la fila queda $[\\,0 \\;\\; 2 \\mid -4\\,]$.')],
    ['La escalera de Gauss',
      xpMira('dibujo', 'El método de **Gauss** baja columna por columna dejando ceros debajo de cada pivote.', { dib: gauss, v: { e: 0, piv: 0, esc: 0 }, alto: 180 }, [
        ['Se empieza por la primera columna: su número de arriba, el 1, es el primer pivote.', { piv: 1 }],
        ['F₂ − 2F₁ pone un cero debajo del pivote, en la segunda fila.', { e: 1 }],
        ['F₃ + F₁ pone el otro cero. La primera columna ya está lista.', { e: 2 }],
        ['El pivote de la segunda fila es su 1. F₃ − 3F₂ deja un cero debajo de él.', { e: 3 }],
        ['Cada fila empieza más a la derecha que la de arriba: es la forma escalonada.', { esc: 1 }],
        ['Si aparece una fila de puros ceros, se deja al final, debajo de la escalera.', {}],
      ], 'En la forma escalonada cada fila empieza más a la derecha que la anterior y debajo de cada pivote hay ceros.'),
      xpHaz('fichas', 'Haz $F_3 - 2F_2$ y escribe la nueva tercera fila: arrastra sus números.', {
        slots: [1, 2, 3].map(slot2), fichas: ['0', '−1', '2', '4', '11', '−2'], meta: ['0', '−1', '2'], alto: 220, fondo: fondo2 },
        '$5 - 2 \\cdot 3 = -1$ y $6 - 2 \\cdot 2 = 2$: la fila queda $[\\,0 \\;\\; 0 \\;\\; -1 \\mid 2\\,]$.')],
    ['Sustitución hacia atrás',
      xpMira('dibujo', 'La escalera se resuelve **de abajo hacia arriba**.', { dib: atras, v: { eq: 0, z: 0, y: 0, x: 0, ok: 0 }, alto: 160 }, [
        ['Cada fila de la escalera vuelve a ser una ecuación, y la última tiene una sola incógnita.', { eq: 1 }],
        ['7z = 7 da z = 1. Se empieza siempre por abajo.', { z: 1 }],
        ['Con z = 1, la segunda fila, y − z = 0, da y = 1.', { y: 1 }],
        ['Con y y z conocidas, la primera fila queda x + 2 + 1 = 4, y da x = 1.', { x: 1 }, '$x + 2 \\cdot 1 + 1 = 4$'],
        ['La solución (1, 1, 1) cumple también el sistema del principio: las operaciones no la cambiaron.', { ok: 1 }],
      ], 'Desde la forma escalonada se despeja la última incógnita y se sustituye hacia arriba, fila por fila.'),
      xpHaz('fichas', 'Resuelve la escalera de abajo hacia arriba: arrastra el valor de cada incógnita.', {
        slots: [2, 1, 0].map(slot3), fichas: ['3', '1', '0', '6', '7', '2'], meta: ['3', '1', '0'], alto: 160, fondo: fondo3 },
        '$2z = 6$ da $z = 3$; $y + 3 = 4$ da $y = 1$; $x - 1 + 6 = 5$ da $x = 0$.')],
    ['Gauss-Jordan',
      xpMira('dibujo', 'Gauss-Jordan sigue limpiando hasta que la respuesta **se lee sola**.', { dib: jordan, v: { g: 0, red: 0 }, alto: 180 }, [
        ['Se parte de la escalera. Primero cada pivote se vuelve 1: la tercera fila se divide por 7.', { g: 1 }],
        ['Ahora se ponen ceros también encima de los pivotes, empezando por el de abajo.', { g: 2 }],
        ['F₁ − F₃ limpia la tercera columna de la primera fila.', { g: 3 }],
        ['F₁ − 2F₂ limpia la segunda columna. A la izquierda queda la identidad.', { g: 4 }],
        ['Es la forma escalonada reducida: la columna b ya es la solución, sin sustituir nada.', { red: 1 }],
      ], 'En la forma reducida cada pivote es 1 y es lo único distinto de cero en su columna.'),
      xpHaz('dibujo', 'Elige $k$ para que $F_1 + kF_2$ deje un **cero encima** del pivote de la segunda fila.', { dib: haz4, v: { k: 0 }, metas: { k: -4 }, alto: 190,
        manijas: [{ k: 'k', min: -6, max: 6, paso: 1, et: 'k, las veces que se suma F₂' }],
        lee: v => `$4 + ${v.k < 0 ? `(${v.k})` : v.k} \\cdot 1 = ${4 + v.k}$`,
        dice: v => (v.k === -4 ? 'Queda x = 1 y y = 2: la respuesta se lee en la última columna.' : 4 + v.k > 0 ? 'Todavía hay y en la primera fila: resta más veces F₂.' : 'Te pasaste: ahora el número es negativo.') },
        'Con $k = -4$: $9 - 4 \\cdot 2 = 1$, y la matriz queda $[\\,1 \\;\\; 0 \\mid 1\\,]$, $[\\,0 \\;\\; 1 \\mid 2\\,]$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un cine vendió 30 entradas, de adulto a 8 mil y de niño a 5 mil, por 201 mil. Elige $k$ para que $F_2 + kF_1$ deje un cero debajo del pivote.', { dib: cine, v: { k: 0 }, metas: { k: -8 }, alto: 200,
        manijas: [{ k: 'k', min: -10, max: 2, paso: 1, et: 'k, las veces que se suma F₁' }],
        lee: v => `$${8 + v.k}a + ${5 + v.k}n = ${201 + 30 * v.k}$`,
        dice: v => (v.k === -8 ? 'Queda −3n = −39: n = 13 niños, y 30 − 13 = 17 adultos.' : v.k === -5 ? 'Así se borra n, no a: busca el cero en la primera columna.' : 8 + v.k > 0 ? 'Todavía hay adultos en la segunda fila: resta más veces F₁.' : 'Te pasaste: el número de la primera columna quedó negativo.') },
        'Con $k = -8$: $-3n = -39$, así que $n = 13$ entradas de niño y $a = 30 - 13 = 17$ de adulto.')],
  ], 'Con operaciones de fila se llega a la escalera de Gauss y se sustituye hacia atrás, o se sigue hasta la forma reducida y se lee.');
}
