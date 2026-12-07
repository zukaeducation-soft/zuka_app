// Álgebra Lineal · explicación de lin-11 «La matriz inversa» (spec 2026-12-07-curso-algebra-lineal). Intuición primero: la
// inversa deshace lo que hizo la matriz, la fórmula de 2×2, Gauss-Jordan sobre [A|I], cuándo no existe (todo cae en una recta) y
// el orden al deshacer un producto. Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  function mat(K, x, y, M, o = {}) {
    const w = o.w || 30, h = o.h || 24, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
    const cor = (x0, l) => K.pl([[x0 + 6 * l, y], [x0, y], [x0, y + H], [x0 + 6 * l, y + H]], 'lk-cb');
    let s = '';
    for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
    s += cor(x, 1) + cor(x + W, -1);
    if (o.aug != null) s += K.l(x + 7 + o.aug * w, y + 5, x + 7 + o.aug * w, y + H - 5, 'lm');
    M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), o.cls?.(i, j) || ''); }));
    if (o.et) s += K.t(x + W / 2, y - 6, o.et, 's tm');
    return s;
  }
  const r2 = x => Math.round(x * 100) / 100;
  const flecha = (K, x0, y0, x1, y1, cls) => { const a = Math.atan2(y1 - y0, x1 - x0), c = Math.cos(a), s = Math.sin(a);
    return K.l(x0, y0, x1, y1, cls) + K.p([[x1, y1], [x1 - 9 * c + 4 * s, y1 - 9 * s - 4 * c], [x1 - 9 * c - 4 * s, y1 - 9 * s + 4 * c]], cls === 'lg' ? 'fg' : cls === 'lo' ? 'fo' : 'fA'); };
  // Un plano pequeño: origen (ox, oy), u píxeles por unidad.
  const PL = (ox, oy, u) => ({ X: x => ox + x * u, Y: y => oy - y * u });
  const ejes = (K, P, x0, x1, y0, y1) => K.l(P.X(x0), P.Y(0), P.X(x1), P.Y(0), 'la') + K.l(P.X(0), P.Y(y0), P.X(0), P.Y(y1), 'la');
  const cuadro = (K, P, M, cls) => K.p([[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) => [P.X(M[0][0] * x + M[0][1] * y), P.Y(M[1][0] * x + M[1][1] * y)]), cls);

  // 1 · deshacer
  const P1 = PL(40, 150, 30);
  const deshacer = (v, K) => {
    const sx = 1 + 1 * v.t - 1 * v.b * v.t, sy = 1 + 2 * v.t - 2 * v.b * v.t;
    let h = ejes(K, P1, -0.5, 3.4, -0.3, 4.4) + cuadro(K, P1, [[1, 0], [0, 1]], 'fA') + cuadro(K, P1, [[sx, 0], [0, sy]], 'fa');
    h += mat(K, 196, 20, [[2, 0], [0, 3]], { et: 'A' }) + K.f(v.b, mat(K, 196, 96, [['1/2', 0], [0, '1/3']], { w: 40, et: 'A⁻¹' }));
    return h + K.f(v.I, K.t(330, 186, 'A⁻¹A = I: todo vuelve a su lugar', 's to', 'end'));
  };
  const haz1 = (v, K) => {
    const s = 4 * v.k;
    let h = ejes(K, PL(30, 120, 24), -0.4, 4.6, -0.4, 1.6) + cuadro(K, PL(30, 120, 24), [[s, 0], [0, 1]], Math.abs(s - 1) < 1e-9 ? 'fg' : 'fa');
    h += K.t(30 + 24 * 4, 136, '4', 's tm') + K.t(30 + 24, 136, '1', 's tm');
    return h + mat(K, 186, 40, [[r2(v.k), 0], [0, 1]], { w: 38 }) + K.t(278, 70, '·', 'b') + mat(K, 284, 40, [[4, 0], [0, 1]], { w: 20 });
  };

  // 2 · la fórmula de 2×2 y resolver con ella
  const F2 = [[3, 1], [5, 2]];
  const formula = (v, K) => {
    let h = mat(K, 14, 30, F2, { et: 'A', cls: (i, j) => (v.p >= 1 && i === j ? 'tg' : v.p >= 2 && i !== j ? 'tf' : '') });
    h += K.f(v.d, K.t(14, 116, 'det A = 3 · 2 − 1 · 5 = 1', 's ta', 'start'));
    h += K.f(v.p >= 1 ? 1 : 0, K.t(110, 62, '→', 'b') + mat(K, 128, 30, v.p >= 2 ? [[2, -1], [-5, 3]] : [[2, 1], [5, 3]], { cls: (i, j) => (i === j ? 'tg' : v.p >= 2 ? 'tf' : '') }));
    h += K.f(v.p >= 3 ? 1 : 0, K.t(218, 62, '÷ 1', 'b') + K.t(250, 40, 'A⁻¹', 's to', 'start'));
    return h + K.f(v.x, K.t(14, 150, 'Ax = (4, 7)  →  x = A⁻¹(4, 7) = (1, 1)', 's to', 'start'));
  };
  const fondo2 = K => mat(K, 14, 30, [[2, 3], [1, 2]], { et: 'A' }) + K.t(110, 62, '→', 'b') + K.t(150, 22, 'A⁻¹', 's tm')
    + mat(K, 128, 30, [['', ''], ['', '']], { w: 52, h: 40 });
  const slot2 = (i, j) => ({ x: 128 + 7 + j * 52 + 26, y: 30 + 4 + i * 40 + 20, w: 46, h: 34 });

  // 3 · Gauss-Jordan sobre [A|I]
  const GJ = [[[1, 2, 1, 0], [1, 3, 0, 1]], [[1, 2, 1, 0], [0, 1, -1, 1]], [[1, 0, 3, -2], [0, 1, -1, 1]]];
  const GJ_OP = ['', 'F₂ − F₁', 'F₁ − 2F₂'];
  const jordan = (v, K) => {
    const g = Math.round(v.g);
    let h = mat(K, 30, 30, GJ[g], { w: 36, h: 28, aug: 2, fila: i => (g === 1 && i === 1) || (g === 2 && i === 0) ? 'fh' : '' });
    if (g) h += K.t(240, 62, GJ_OP[g], 's to', 'start');
    h += K.t(30 + 7 + 36, 22, 'A', 's tm') + K.t(30 + 7 + 3 * 36, 22, 'I', 's tm');
    return h + K.f(v.fin, K.t(30 + 7 + 36, 118, 'I', 's tg') + K.t(30 + 7 + 3 * 36, 118, 'A⁻¹', 's to') + K.t(170, 150, 'donde estaba A quedó I; a la derecha, A⁻¹', 's tm'));
  };
  const haz3 = (v, K) => {
    const R = [[1, 1, 1, 0], [2 + v.k, 3 + v.k, 0 + v.k, 1]];
    return mat(K, 14, 30, [[1, 1, 1, 0], [2, 3, 0, 1]], { w: 30, h: 26, aug: 2 }) + K.t(162, 62, '→', 'b')
      + mat(K, 176, 30, R, { w: 30, h: 26, aug: 2, fila: i => (i === 1 ? 'fh' : ''), cls: (i, j) => (i === 1 && j === 0 ? (R[1][0] ? 'tf' : 'to') : '') });
  };

  // 4 · cuando no existe
  const P4 = PL(170, 110, 22);
  const plana = (v, K) => {
    const a = [2, 1], b = [4 - 2 * v.c, 2 + 1 * v.c];
    let h = ejes(K, P4, -6.5, 6.5, -4, 4) + cuadro(K, P4, [[a[0], b[0]], [a[1], b[1]]], 'fa');
    h += flecha(K, P4.X(0), P4.Y(0), P4.X(a[0]), P4.Y(a[1]), 'lg') + flecha(K, P4.X(0), P4.Y(0), P4.X(b[0]), P4.Y(b[1]), 'lo');
    h += mat(K, 8, 12, [[2, r2(b[0])], [1, r2(b[1])]], { w: 34 }) + K.t(30, 86, `det = ${sg(r2(2 * b[1] - b[0]))}`, 's ta', 'start');
    return h + K.f(v.n, K.t(332, 196, 'det 0: el plano cae en una recta', 's tf', 'end'));
  };
  const haz4 = (v, K) => {
    const d = 1 * v.k - 2 * 3, P = PL(170, 104, 18);
    return ejes(K, P, -8, 8, -4, 4.6) + cuadro(K, P, [[1, 2], [3, v.k]], d === 0 ? 'fF' : 'fa')
      + flecha(K, P.X(0), P.Y(0), P.X(1), P.Y(3), 'lg') + flecha(K, P.X(0), P.Y(0), P.X(2), P.Y(v.k > 4.6 ? 4.6 : v.k < -4 ? -4 : v.k), 'lo')
      + mat(K, 8, 12, [[1, 2], [3, v.k]]) + K.t(8, 92, `det = ${sg(d)}`, 's ta', 'start');
  };

  // Problema: un mensaje cifrado
  const fondo5 = K => mat(K, 14, 30, [[3, 2], [1, 1]], { et: 'A' }) + K.t(96, 62, 'x =', 'b') + mat(K, 116, 30, [[18], [7]], { et: 'y' })
    + K.t(176, 62, '→  x =', 's', 'start') + mat(K, 232, 30, [[''], ['']], { w: 56, h: 40 });
  const slot5 = i => ({ x: 232 + 7 + 28, y: 30 + 4 + i * 40 + 20, w: 50, h: 34 });

  xpLec('lin-11', [
    ['Deshacer una matriz',
      xpMira('dibujo', 'La inversa de $A$ es la matriz que **deshace** lo que $A$ hizo.', { dib: deshacer, v: { t: 0, b: 0, I: 0 }, alto: 200 }, [
        ['A estira el plano: el doble a lo ancho y el triple a lo alto. El cuadro unidad se vuelve un rectángulo.', { t: 1 }],
        ['Para volver atrás hay que encoger: a la mitad a lo ancho y a un tercio a lo alto.', { b: 1 }],
        ['Esa es A⁻¹. Aplicar A y después A⁻¹ deja todo como estaba: A⁻¹A = I, la identidad.', { I: 1 }],
        ['Al deshacer un producto se va en orden contrario, como quitarse primero los zapatos y luego las medias.', {}, '$(AB)^{-1} = B^{-1}A^{-1}$'],
      ], 'La inversa deshace la matriz: AA⁻¹ = A⁻¹A = I. Y (AB)⁻¹ = B⁻¹A⁻¹, en orden contrario.'),
      xpHaz('dibujo', 'Elige el número $k$ que deshace el estiramiento por 4: el rectángulo tiene que volver a ser el cuadro unidad.', { dib: haz1, v: { k: 1 }, metas: { k: 0.25 }, alto: 160,
        manijas: [{ k: 'k', min: 0, max: 1, paso: 0.25, et: 'k, lo que se encoge' }],
        lee: v => `$${r2(v.k)} \\cdot 4 = ${r2(4 * v.k)}$`,
        dice: v => (v.k === 0.25 ? 'Un cuarto de 4 es 1: el cuadro volvió a su tamaño.' : 4 * v.k > 1 ? 'Todavía queda estirado: encoge más.' : 'Encogiste de más.') },
        'Con $k = \\tfrac{1}{4}$: $\\tfrac{1}{4} \\cdot 4 = 1$, y el producto es la identidad.')],
    ['La fórmula de 2 × 2',
      xpMira('dibujo', 'Para una matriz de $2 \\times 2$ la inversa tiene **una receta corta**.', { dib: formula, v: { p: 0, d: 0, x: 0 }, alto: 170 }, [
        ['Primero el determinante: el producto de la diagonal menos el de la otra, 3 · 2 − 1 · 5 = 1.', { d: 1 }],
        ['Se cambian de lugar los dos números de la diagonal principal.', { p: 1 }],
        ['A los otros dos se les cambia el signo.', { p: 2 }],
        ['Y todo se divide por el determinante. Si el determinante es 0, no hay inversa.', { p: 3 }, '$A^{-1} = \\tfrac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}$'],
        ['Con la inversa se resuelve un sistema de una vez: x = A⁻¹b.', { x: 1 }],
      ], 'La inversa de [a b; c d] es [d −b; −c a] dividida por ad − bc, que no puede ser 0.'),
      xpHaz('fichas', 'Halla la inversa de $A$ con la receta: arrastra cada casilla.', {
        slots: [slot2(0, 0), slot2(0, 1), slot2(1, 0), slot2(1, 1)], fichas: ['2', '−3', '−1', '2', '3', '1'], meta: ['2', '−3', '−1', '2'], alto: 140, fondo: fondo2 },
        '$\\det A = 4 - 3 = 1$; se cambian 2 y 2, y 3 y 1 cambian de signo: $A^{-1} = \\begin{bmatrix} 2 & -3 \\\\ -1 & 2 \\end{bmatrix}$.')],
    ['Gauss-Jordan sobre [A | I]',
      xpMira('dibujo', 'Para cualquier tamaño, se pone $I$ al lado de $A$ y se reduce **toda la fila**.', { dib: jordan, v: { g: 0, fin: 0 }, alto: 170 }, [
        ['A la izquierda va A y a la derecha la identidad. Las operaciones de fila tocan las dos mitades.', { g: 0 }],
        ['F₂ − F₁ pone un cero debajo del primer pivote.', { g: 1 }],
        ['F₁ − 2F₂ pone un cero encima del segundo pivote. A la izquierda ya está I.', { g: 2 }],
        ['Lo que quedó a la derecha es A⁻¹: las mismas operaciones que llevan A a I llevan I a A⁻¹.', { fin: 1 }],
      ], 'Se reduce [A | I] hasta [I | A⁻¹]; si a la izquierda no se puede llegar a I, A no tiene inversa.'),
      xpHaz('dibujo', 'Elige $k$ para que $F_2 + kF_1$ ponga un **cero** debajo del pivote, en toda la fila de $[A \\mid I]$.', { dib: haz3, v: { k: 0 }, metas: { k: -2 }, alto: 120,
        manijas: [{ k: 'k', min: -4, max: 2, paso: 1, et: 'k, las veces que se suma F₁' }],
        lee: v => `$F_2 = (${[2 + v.k, 3 + v.k].join(', ')} \\mid ${v.k}, 1)$`,
        dice: v => (v.k === -2 ? 'Cero debajo del pivote, y la parte de la derecha también cambió.' : 'Debajo del pivote todavía no hay un cero.') },
        'Con $k = -2$ la fila queda $(0, 1 \\mid -2, 1)$: la operación se hace también en la mitad de $I$.')],
    ['Cuando no existe',
      xpMira('dibujo', 'Si $A$ aplasta el plano sobre una recta, **nada** lo puede desaplastar.', { dib: plana, v: { c: 1, n: 0 }, alto: 200 }, [
        ['Las columnas de A son las flechas donde caen los ejes. Juntas forman un paralelogramo.', { c: 1 }],
        ['Si la segunda columna se acerca a la recta de la primera, el paralelogramo se aplana.', { c: 0.4 }],
        ['Cuando queda sobre la misma recta, el área es 0: el determinante es 0.', { c: 0, n: 1 }],
        ['Muchos puntos caen en el mismo lugar, así que no hay cómo saber de dónde venía cada uno: no hay inversa.', {}],
      ], 'A es invertible si y solo si det A ≠ 0: sus columnas no caen sobre una misma recta.'),
      xpHaz('dibujo', 'Elige $k$ para que esta matriz **no** tenga inversa.', { dib: haz4, v: { k: 2 }, metas: { k: 6 }, alto: 190,
        manijas: [{ k: 'k', min: -2, max: 8, paso: 1, et: 'k, la casilla de abajo' }],
        lee: v => `$\\det = 1 \\cdot ${v.k < 0 ? `(${v.k})` : v.k} - 2 \\cdot 3 = ${v.k - 6}$`,
        dice: v => (v.k === 6 ? 'Las dos flechas quedaron sobre la misma recta: no hay inversa.' : 'El paralelogramo todavía tiene área: esa matriz sí se puede deshacer.') },
        'Con $k = 6$, $\\det = 6 - 6 = 0$: la segunda columna es el doble de la primera.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un mensaje $\\mathbf{x}$ se cifró como $\\mathbf{y} = A\\mathbf{x}$. Con $A^{-1}$, recupera el mensaje: arrastra sus dos números.', {
        slots: [slot5(0), slot5(1)], fichas: ['4', '3', '18', '7', '2'], meta: ['4', '3'], alto: 140, fondo: fondo5 },
        '$\\det A = 1$ y $A^{-1} = \\begin{bmatrix} 1 & -2 \\\\ -1 & 3 \\end{bmatrix}$: $\\mathbf{x} = (18 - 14, -18 + 21) = (4, 3)$.')],
  ], 'La inversa deshace la matriz; existe si y solo si el determinante no es 0, y se halla con la fórmula o con [A | I].');
}
