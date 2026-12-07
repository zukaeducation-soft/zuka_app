// Álgebra Lineal · explicación de lin-12 «Matrices elementales y factorización LU» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: una operación de fila es multiplicar por la identidad con esa operación hecha, cada una se deshace con otra
// elemental, la eliminación guarda sus multiplicadores en L y A = LU se resuelve con dos sustituciones. Los ejemplos no son los
// de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  function mat(K, x, y, M, o = {}) {
    const w = o.w || 30, h = o.h || 24, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
    const cor = (x0, l) => K.pl([[x0 + 6 * l, y], [x0, y], [x0, y + H], [x0 + 6 * l, y + H]], 'lk-cb');
    let s = '';
    for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
    s += cor(x, 1) + cor(x + W, -1);
    M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), o.cls?.(i, j) || ''); }));
    if (o.et) s += K.t(x + W / 2, y - 6, o.et, 's tm');
    return s;
  }
  const mul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, a, k) => s + a * B[k][j], 0)));

  // 1 · una operación, una matriz
  const A1 = [[2, 1], [4, 5]], E1 = [[1, 0], [-2, 1]], EA1 = mul(E1, A1);
  const elem = (v, K) => {
    let h = K.f(v.i, mat(K, 14, 30, E1, { et: 'E', cls: (i, j) => (i === 1 && j === 0 ? 'to' : '') }) + K.t(96, 62, '·', 'b'));
    h += mat(K, 108, 30, A1, { et: 'A', fila: i => (i === 1 && v.f ? 'fh' : '') }) + K.t(190, 62, '=', 'b');
    h += K.f(v.r, mat(K, 204, 30, EA1, { et: 'EA', fila: i => (i === 1 ? 'fh' : '') }));
    h += K.f(v.f, K.t(170, 128, 'F₂ ← F₂ − 2F₁', 's to'));
    return h + K.f(v.i, K.t(170, 154, 'E es la identidad con −2 en la fila 2, columna 1', 's tm'));
  };
  const fondo1 = K => K.t(170, 20, 'la matriz que hace F₂ ← F₂ + 3F₁', 's tm') + mat(K, 120, 32, [['', ''], ['', '']], { w: 46, h: 40 }) + K.t(110, 74, 'E =', 'b', 'end');
  const slot1 = (i, j) => ({ x: 120 + 7 + j * 46 + 23, y: 32 + 4 + i * 40 + 20, w: 40, h: 34 });

  // 2 · deshacer cada operación
  const INV = [['F₁ ↔ F₂', 'F₁ ↔ F₂', 'se cambian otra vez'], ['F₂ · 5', 'F₂ ÷ 5', 'se divide'], ['F₂ − 2F₁', 'F₂ + 2F₁', 'se suma lo que se restó']];
  const deshace = (v, K) => {
    let h = '';
    INV.forEach(([a, b, d], i) => {
      const y = 36 + i * 46;
      h += K.f(v.n > i ? 1 : 0.25, K.r(14, y - 18, 120, 30, 'fA', 6) + K.t(74, y + 2, a, 'b') + K.l(142, y - 3, 186, y - 3, 'lm')
        + K.p([[186, y - 7], [194, y - 3], [186, y + 1]], 'fA') + K.r(200, y - 18, 120, 30, 'fG', 6) + K.t(260, y + 2, b, 'b')
        + K.t(170, y + 24, d, 's tm'));
    });
    return h + K.f(v.e, K.t(170, 178, 'la inversa de una elemental es otra elemental', 's to'));
  };
  const haz2 = (v, K) => {
    const P = mul([[1, 0], [v.k, 1]], [[1, 0], [-2, 1]]), ok = P[1][0] === 0;
    return mat(K, 14, 30, [[1, 0], [v.k, 1]], { cls: (i, j) => (i === 1 && j === 0 ? 'ta' : '') }) + K.t(96, 62, '·', 'b') + mat(K, 108, 30, [[1, 0], [-2, 1]])
      + K.t(190, 62, '=', 'b') + mat(K, 204, 30, P, { cls: (i, j) => (i === 1 && j === 0 ? (ok ? 'to' : 'tf') : '') });
  };

  // 3 · A = LU
  const LU = (v, K) => {
    let h = mat(K, 14, 30, A1, { et: 'A' }) + K.f(v.u, K.t(96, 62, '→', 'b') + mat(K, 110, 30, [[2, 1], [0, 3]], { et: 'U', cls: (i, j) => (i === 1 && j === 0 ? 'to' : '') }));
    h += K.f(v.u, K.t(140, 122, 'F₂ − 2F₁', 's to'));
    h += K.f(v.l, K.t(206, 62, 'L =', 'b', 'start') + mat(K, 240, 30, [[1, 0], [2, 1]], { cls: (i, j) => (i === 1 && j === 0 ? 'tg' : '') }));
    h += K.f(v.l, K.t(276, 122, 'guarda el 2', 's tg'));
    return h + K.f(v.ok, K.t(170, 156, 'LU = [2 1; 4 5] = A', 's to'));
  };
  const fondo3 = K => mat(K, 14, 30, [[3, 1], [-6, 2]], { et: 'A' }) + K.t(96, 62, '=', 'b')
    + mat(K, 110, 30, [[1, 0], ['', 1]], { w: 46, h: 40, et: 'L' }) + mat(K, 220, 30, [[3, 1], [0, '']], { w: 46, h: 40, et: 'U' });
  const slot3 = [{ x: 110 + 7 + 23, y: 30 + 4 + 40 + 20, w: 40, h: 34 }, { x: 220 + 7 + 46 + 23, y: 30 + 4 + 40 + 20, w: 40, h: 34 }];

  // 4 · dos sustituciones
  const sust = (v, K) => {
    let h = mat(K, 14, 30, [[1, 0], [2, 1]], { et: 'L' }) + K.t(96, 62, 'y =', 'b') + mat(K, 116, 30, [[4], [14]], { et: 'b' });
    h += K.f(v.y, K.t(200, 50, 'y₁ = 4', 's ta', 'start') + K.t(200, 74, 'y₂ = 14 − 2 · 4 = 6', 's ta', 'start'));
    h += K.f(v.u, mat(K, 14, 120, [[2, 1], [0, 3]], { et: 'U' }) + K.t(96, 152, 'x = y', 'b'));
    h += K.f(v.x, K.t(200, 142, 'x₂ = 6 ÷ 3 = 2', 's to', 'start') + K.t(200, 166, 'x₁ = (4 − 2) ÷ 2 = 1', 's to', 'start'));
    return h;
  };
  const fondo4 = K => mat(K, 8, 30, [[1, 0], [-1, 1]], { et: 'L' }) + mat(K, 80, 30, [[1, 2], [0, 2]], { et: 'U' }) + K.t(170, 62, 'b = (5, 1)', 's', 'start')
    + K.t(8, 134, 'y₂', 's', 'start') + K.t(118, 134, 'x₂', 's', 'start') + K.t(228, 134, 'x₁', 's', 'start');
  const slot4 = k => ({ x: 64 + k * 110, y: 130, w: 64, h: 34 });

  // Problema: entradas con dos precios
  const fondo5 = K => K.t(8, 22, 'x₁ + x₂ = 10 y 3x₁ + 5x₂ = 38', 's', 'start') + mat(K, 8, 36, [[1, 1], [3, 5]], { et: '' }) + K.t(84, 68, '=', 'b')
    + mat(K, 96, 36, [[1, 0], ['ℓ', 1]]) + mat(K, 170, 36, [[1, 1], [0, 2]]) + K.t(8, 134, 'ℓ', 's', 'start') + K.t(92, 134, 'y₂', 's', 'start')
    + K.t(176, 134, 'x₂', 's', 'start') + K.t(260, 134, 'x₁', 's', 'start');
  const slot5 = k => ({ x: 50 + k * 84, y: 130, w: 50, h: 34 });

  xpLec('lin-12', [
    ['Una operación, una matriz',
      xpMira('dibujo', 'Cada operación de fila se puede hacer **multiplicando por una matriz**.', { dib: elem, v: { f: 0, r: 0, i: 0 }, alto: 170 }, [
        ['Con la operación F₂ ← F₂ − 2F₁ la segunda fila de A pierde dos veces la primera.', { f: 1 }],
        ['El resultado tiene un cero debajo del 2: la eliminación dio su primer paso.', { r: 1 }],
        ['La misma operación hecha a la identidad da una matriz elemental E.', { i: 1 }],
        ['Multiplicar por E a la izquierda hace la operación: EA es la A ya transformada.', {}, '$EA = \\begin{bmatrix} 2 & 1 \\\\ 0 & 3 \\end{bmatrix}$'],
      ], 'Una matriz elemental es la identidad con una operación de fila; multiplicar por ella a la izquierda hace esa operación.'),
      xpHaz('fichas', 'Arma la matriz elemental de $2 \\times 2$ que hace $F_2 \\leftarrow F_2 + 3F_1$.', {
        slots: [slot1(0, 0), slot1(0, 1), slot1(1, 0), slot1(1, 1)], fichas: ['1', '0', '3', '1', '−3', '0'], meta: ['1', '0', '3', '1'], alto: 140, fondo: fondo1 },
        'Es la identidad con un 3 en la fila 2, columna 1: $E = \\begin{bmatrix} 1 & 0 \\\\ 3 & 1 \\end{bmatrix}$.')],
    ['Cada una se deshace',
      xpMira('dibujo', 'Toda matriz elemental tiene inversa, y esa inversa es **otra elemental**.', { dib: deshace, v: { n: 0, e: 0 }, alto: 190 }, [
        ['Un intercambio de filas se deshace repitiéndolo.', { n: 1 }],
        ['Multiplicar una fila por 5 se deshace dividiéndola entre 5.', { n: 2 }],
        ['Restar dos veces F₁ se deshace sumando dos veces F₁.', { n: 3 }],
        ['Por eso cada operación de fila tiene vuelta atrás y nunca se pierde información.', { e: 1 }],
      ], 'Las inversas: el mismo intercambio, dividir por el número, y sumar en vez de restar.'),
      xpHaz('dibujo', 'Elige $k$ para que la primera matriz deshaga a la segunda: el producto tiene que ser la identidad.', { dib: haz2, v: { k: 0 }, metas: { k: 2 }, alto: 110,
        manijas: [{ k: 'k', min: -4, max: 4, paso: 1, et: 'k, la casilla de abajo' }],
        lee: v => `$${v.k < 0 ? `(${v.k})` : v.k} + (-2) = ${v.k - 2}$`,
        dice: v => (v.k === 2 ? 'Queda la identidad: sumar 2F₁ deshace restar 2F₁.' : 'Todavía no es la identidad: la casilla de abajo no es 0.') },
        'Con $k = 2$: $2 - 2 = 0$ y el producto es $I$.')],
    ['A = LU',
      xpMira('dibujo', 'La eliminación lleva $A$ a una triangular $U$, y **guarda** lo que hizo en $L$.', { dib: LU, v: { u: 0, l: 0, ok: 0 }, alto: 170 }, [
        ['Se elimina debajo del pivote: con F₂ − 2F₁, A se vuelve la triangular U.', { u: 1 }],
        ['El 2 que se restó no se pierde: se guarda en L, debajo de su diagonal de unos.', { l: 1 }],
        ['L por U deshace la eliminación y devuelve A.', { ok: 1 }, '$A = LU$'],
        ['Con más filas se guarda un multiplicador por cada cero que se hizo, cada uno en su casilla de L.', {}],
      ], 'A = LU: U es la escalera de la eliminación y L guarda los multiplicadores bajo su diagonal de unos.'),
      xpHaz('fichas', 'Factoriza $A = LU$: arrastra el multiplicador de $L$ y la casilla que falta en $U$.', {
        slots: slot3, fichas: ['−2', '4', '2', '0', '3'], meta: ['−2', '4'], alto: 140, fondo: fondo3 },
        'Para borrar el $-6$ se hace $F_2 - (-2)F_1$: $\\ell = -2$ y $u_{22} = 2 + 2 = 4$.')],
    ['Dos sustituciones',
      xpMira('dibujo', 'Con $A = LU$, el sistema $A\\mathbf{x} = \\mathbf{b}$ se parte en **dos sistemas fáciles**.', { dib: sust, v: { y: 0, u: 0, x: 0 }, alto: 190 }, [
        ['Primero Ly = b. L es triangular de abajo: se resuelve de arriba hacia abajo.', { y: 1 }],
        ['Después Ux = y. U es triangular de arriba.', { u: 1 }],
        ['Se resuelve de abajo hacia arriba: primero x₂ y luego x₁.', { x: 1 }],
        ['Si cambia b, L y U sirven otra vez: solo se repiten las dos sustituciones.', {}],
      ], 'Se resuelve Ly = b hacia abajo y luego Ux = y hacia arriba; L y U sirven para cualquier b.'),
      xpHaz('fichas', 'Resuelve con $L\\mathbf{y} = \\mathbf{b}$ y luego $U\\mathbf{x} = \\mathbf{y}$: arrastra $y_2$, $x_2$ y $x_1$ ($y_1 = 5$).', {
        slots: [slot4(0), slot4(1), slot4(2)], fichas: ['6', '3', '−1', '−4', '4', '1'], meta: ['6', '3', '−1'], alto: 160, fondo: fondo4 },
        '$y_2 = 1 + 5 = 6$; $2x_2 = 6$ da $x_2 = 3$; $x_1 + 6 = 5$ da $x_1 = -1$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Se vendieron 10 entradas, de 3 y de 5 mil, por 38 mil: $x_1 + x_2 = 10$ y $3x_1 + 5x_2 = 38$. Con $A = LU$, arrastra $\\ell$, $y_2$, $x_2$ y $x_1$.', {
        slots: [slot5(0), slot5(1), slot5(2), slot5(3)], fichas: ['3', '8', '4', '6', '28', '5'], meta: ['3', '8', '4', '6'], alto: 160, fondo: fondo5 },
        '$\\ell = 3$; $y = (10, 38 - 30) = (10, 8)$; $2x_2 = 8$ da $x_2 = 4$ y $x_1 = 10 - 4 = 6$.')],
  ], 'Cada operación de fila es una matriz elemental; la eliminación da A = LU y el sistema se resuelve con dos sustituciones.');
}
