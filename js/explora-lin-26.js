// Álgebra Lineal · explicación de lin-26 «Núcleo e imagen» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: lo que una matriz aplasta al cero es el núcleo, lo que alcanza es la imagen (lo que generan sus columnas),
// y cada dimensión del dominio va a parar a uno de los dos. Los ejemplos no son los de los ejercicios.
{
  const sg = n => String(n).replace(/-/g, '−');
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO' }, TXT = { la: 'ta', lg: 'tg', lf: 'tf', lo: 'to' };
  const fl = (K, x1, y1, x2, y2, cls, et = '') => {
    const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a), b = cls.split(' ')[0];
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[b] || 'fAi')
      + (et ? K.t(x2 + 12 * Math.cos(a) - 9 * Math.sin(a), y2 + 12 * Math.sin(a) + 9 * Math.cos(a) + 4, et, `s ${TXT[b] || 'ta'}`) : '');
  };
  const flP = (K, P, b, cls, et) => fl(K, P.X(0), P.Y(0), P.X(b[0]), P.Y(b[1]), cls, et);
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const mulv = (A, [x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
  const malla = (K, P, M, n = 8) => {
    const im = ([x, y]) => [P.X(M[0][0] * x + M[0][1] * y), P.Y(M[1][0] * x + M[1][1] * y)];
    let h = '<g opacity="0.45">';
    for (let k = -n; k <= n; k++) { const a = im([k, -n]), b = im([k, n]), c = im([-n, k]), d = im([n, k]); h += K.l(a[0], a[1], b[0], b[1], 'la') + K.l(c[0], c[1], d[0], d[1], 'la'); }
    return `${h}</g>`;
  };
  const recta = (K, P, d, cls) => K.l(P.X(-20 * d[0]), P.Y(-20 * d[1]), P.X(20 * d[0]), P.Y(20 * d[1]), cls);
  const mat = (K, x, y, M, w = 26, h = 20) => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (x0, s) => K.pl([[x0 + 6 * s, y], [x0, y], [x0, y + H], [x0 + 6 * s, y + H]], 'lk-cb');
    return K.r(x - 8, y - 4, W + 16, H + 8, 'fc', 6) + c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), 's')).join('')).join('');
  };
  const mez = (A, B, t) => A.map((r, i) => r.map((a, j) => a + (B[i][j] - a) * t));
  const I = [[1, 0], [0, 1]];
  const asa = P => [{ k: ['x', 'y'], min: [-3, -3], max: [3, 3], paso: 1, en: v => [P.X(v.x), P.Y(v.y)], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] }];

  // 1 · lo que se aplasta: A = [[2, 4], [1, 2]]
  const P1 = pl({ x0: -6, x1: 6, y0: -3, y1: 4 }, 190, 124, 22);
  const A1 = [[2, 4], [1, 2]];
  const aplasta = (v, K) => {
    const M = mez(I, A1, v.t), n = mulv(M, [-2, 1]);
    let h = rej(K, P1) + caja('xl26a', P1, malla(K, P1, M) + K.f(v.k, recta(K, P1, [-2, 1], 'lo d')));
    h += K.f(v.k, K.c(P1.X(n[0]), P1.Y(n[1]), 6, 'fO') + K.t(P1.X(n[0]) - 8, P1.Y(n[1]) - 8, v.t > 0.9 ? 'va al 0' : '(−2, 1)', 's to', 'end'));
    h += K.f(v.p, flP(K, P1, mulv(M, [1, 0]), 'la gr') + flP(K, P1, mulv(M, [-1, 1]), 'lg gr') + K.t(332, 26, v.t > 0.9 ? 'T(v) = T(v + n)' : 'v y v + n', 's ta', 'end'));
    return h + mat(K, 20, 14, A1) + K.t(332, 214, 'núcleo: la recta punteada', 's to', 'end');
  };
  const A1b = [[1, 3], [2, 6]];
  const aplHaz = (v, K) => rej(K, P1) + caja('xl26b', P1, malla(K, P1, A1b) + flP(K, P1, mulv(A1b, [v.x, v.y]), 'lf gr')) + flP(K, P1, [v.x, v.y], 'la gr', 'v') + mat(K, 20, 14, A1b)
    + K.t(332, 26, 'rojo: A·v', 's tf', 'end');
  const nucleo = A => v => (v.x || v.y) && mulv(A, [v.x, v.y]).every(c => c === 0);

  // 2 · lo que se alcanza: B = [[1, 2], [−1, −2]]
  const P2 = pl({ x0: -6, x1: 6, y0: -4, y1: 4 }, 190, 116, 20);
  const B2 = [[1, 2], [-1, -2]];
  const PTS = []; for (let x = -2; x <= 2; x++) for (let y = -1; y <= 1; y++) PTS.push([x, y]);
  const alcanza = (v, K) => {
    const M = mez(I, B2, v.t);
    let h = rej(K, P2) + caja('xl26c', P2, K.f(v.r, recta(K, P2, [1, -1], 'lo d')) + PTS.map(q => { const w = mulv(M, q); return K.c(P2.X(w[0]), P2.Y(w[1]), 3.5, 'fA'); }).join(''));
    h += K.f(v.c, flP(K, P2, [1, -1], 'lg gr', 'col 1') + flP(K, P2, [2, -2], 'lf gr d', 'col 2'));
    return h + mat(K, 20, 14, B2) + K.f(v.r, K.t(332, 26, 'imagen: una recta', 's to', 'end'));
  };
  const B2b = [[2, -1], [-4, 2]];
  const alcHaz = (v, K) => rej(K, P2) + flP(K, P2, [2, -4], 'lg gr', '') + flP(K, P2, [-1, 2], 'lf gr', '') + K.c(P2.X(v.x), P2.Y(v.y), 6, 'fO')
    + mat(K, 20, 14, B2b) + K.t(332, 26, '¿llega A·x a b?', 's tm', 'end');
  const enImagen = v => (v.x || v.y) && 2 * v.x + v.y === 0;

  // 3 · las cuentas cuadran: una matriz de 3 × 5
  const cuentas = (v, K) => {
    const r = Math.round(v.r), n = 5;
    let h = K.t(170, 20, 'dimensiones del dominio ℝ⁵', 's tm') + K.r(14, 128, 140, 60, 'fc', 8) + K.r(186, 128, 140, 60, 'fc', 8);
    h += K.t(84, 204, `núcleo: ${n - r}`, 's to') + K.t(256, 204, `imagen: ${r}`, 's ta');
    for (let i = 0; i < n; i++) {
      const im = i < r, x0 = 62 + i * 46, y0 = 46, x1 = im ? 200 + (i % 3) * 42 : 28 + ((i - r) % 3) * 42, y1 = 142;
      h += K.r(x0 + (x1 - x0) * v.m, y0 + (y1 - y0) * v.m, 34, 34, im ? 'fA' : 'fO', 6);
    }
    return h + K.f(v.s, K.t(170, 108, `${r} + ${n - r} = ${n}`, 'ta'));
  };

  // Problema: un sensor que no ve ciertas entradas
  const S4 = [[3, 1], [6, 2]];

  xpLec('lin-26', [
    ['Lo que se aplasta',
      xpMira('dibujo', 'Algunas matrices aplastan el plano. ¿Qué vectores desaparecen?', { dib: aplasta, v: { t: 0, k: 0, p: 0 }, alto: 222 }, [
        ['Esta matriz tiene columnas (2, 1) y (4, 2): la segunda es el doble de la primera.', {}],
        ['Al aplicarla, el plano entero se aplasta sobre una recta.', { t: 1 }],
        ['Una recta completa de vectores va a parar al cero: ese es el núcleo.', { k: 1 }, '$A(-2, 1) = (0, 0)$'],
        ['Si n está en el núcleo, v y v + n caen en el mismo lugar: T ya no los distingue.', { p: 1 }],
        ['Para una matriz, el núcleo es Nul A: las soluciones de Ax = 0.', {}, '$\\ker T = \\{\\mathbf{x} : A\\mathbf{x} = \\mathbf{0}\\}$'],
      ], 'El núcleo son los vectores que $T$ manda al cero; si tiene más que el cero, $T$ no es inyectiva.'),
      xpHaz('dibujo', 'Arrastra un vector $\\mathbf{v} \\neq \\mathbf{0}$ que $A = \\begin{bmatrix} 1 & 3 \\\\ 2 & 6 \\end{bmatrix}$ mande al **cero**.', { dib: aplHaz, v: { x: 1, y: 1 }, alto: 222,
        manijas: asa(P1), cumple: nucleo(A1b), sol: { x: -3, y: 1 },
        lee: v => { const w = mulv(A1b, [v.x, v.y]); return `$A(${sg(v.x)}, ${sg(v.y)}) = (${sg(w[0])}, ${sg(w[1])})$`; },
        dice: v => (nucleo(A1b)(v) ? 'A·v es el cero: v está en el núcleo.' : (v.x || v.y) ? 'A·v todavía no es el cero.' : 'El cero siempre va al cero: busca otro.') },
        '$x + 3y = 0$ (la segunda fila es el doble): sirve $(-3, 1)$ o $(3, -1)$. El núcleo es la recta $\\operatorname{gen}\\{(-3, 1)\\}$.')],
    ['Lo que se alcanza',
      xpMira('dibujo', '¿A qué vectores puede llegar $A\\mathbf{x}$?', { dib: alcanza, v: { t: 0, c: 0, r: 0 }, alto: 200 }, [
        ['A·x es x₁ veces la primera columna más x₂ veces la segunda: una combinación de columnas.', { c: 1 }, '$A\\mathbf{x} = x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2$'],
        ['Aquí las dos columnas, (1, −1) y (2, −2), están en la misma recta.', {}],
        ['Aplica la matriz a muchos puntos: todas las imágenes caen en esa recta.', { t: 1 }],
        ['Esa recta es la imagen: lo que generan las columnas.', { r: 1 }, '$\\operatorname{Im} T = \\operatorname{gen}\\{(1, -1)\\}$'],
        ['Un b fuera de la recta no se alcanza: Ax = b no tiene solución.', {}],
      ], 'La imagen de $T(\\mathbf{x}) = A\\mathbf{x}$ es el espacio que generan las columnas de $A$.'),
      xpHaz('dibujo', 'Con $A = \\begin{bmatrix} 2 & -1 \\\\ -4 & 2 \\end{bmatrix}$, arrastra un $\\mathbf{b} \\neq \\mathbf{0}$ que **sí** se alcance: que esté en la imagen.', { dib: alcHaz, v: { x: 1, y: 1 }, alto: 200,
        manijas: asa(P2), cumple: enImagen, sol: { x: 1, y: -2 },
        lee: v => `$\\mathbf{b} = (${sg(v.x)}, ${sg(v.y)})$`,
        dice: v => (enImagen(v) ? 'b está en la recta de las columnas: se alcanza.' : (v.x || v.y) ? 'b está fuera de la recta de las columnas.' : 'El cero siempre se alcanza: busca otro.') },
        'Las columnas $(2, -4)$ y $(-1, 2)$ están en la recta de $(1, -2)$: la imagen es esa recta, y $(1, -2)$ se alcanza.')],
    ['Las cuentas cuadran',
      xpMira('dibujo', 'Cada dimensión del dominio va a parar a uno de dos lugares.', { dib: cuentas, v: { m: 0, r: 2, s: 0 }, alto: 214 }, [
        ['Una matriz de 3 × 5 recibe vectores de ℝ⁵: entran cinco dimensiones.', {}],
        ['Con rango 2, dos dimensiones llegan a la imagen y las otras tres se aplastan en el núcleo.', { m: 1 }],
        ['Cada pivote es una dimensión de la imagen; cada variable libre, una del núcleo.', {}],
        ['Ninguna se pierde: rango + nulidad = número de columnas.', { s: 1 }, '$\\operatorname{rango} A + \\operatorname{nulidad} A = n$'],
        ['Si el rango fuera 3, al núcleo solo irían 2.', { r: 3 }],
      ], 'Rango más nulidad da la dimensión del dominio: el número de columnas.'),
      xpHaz('fichas', 'Una matriz de $3 \\times 8$ tiene **rango 2**. Arrastra la dimensión del dominio, el rango y la nulidad.', {
        slots: [{ x: 280, y: 30, w: 64, h: 36 }, { x: 280, y: 74, w: 64, h: 36 }, { x: 280, y: 118, w: 64, h: 36 }],
        fichas: ['8', '2', '6', '3', '5'], meta: ['8', '2', '6'], alto: 142,
        fondo: K => ['dominio', 'rango', 'nulidad'].map((e, i) => K.t(236, 35 + i * 44, e, 's', 'end')).join('') + K.t(20, 60, 'matriz 3 × 8', 'ta', 'start') + K.t(20, 84, 'rango 2', 's tm', 'start') },
        'El dominio es $\\mathbb{R}^8$ (una dimensión por columna). Rango 2, así que la nulidad es $8 - 2 = 6$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un sensor convierte una entrada $(x, y)$ en $(3x + y,\\; 6x + 2y)$. Arrastra una entrada **distinta de cero** que el sensor no detecta: lee $(0, 0)$.', { dib: (v, K) => rej(K, P1) + caja('xl26d', P1, malla(K, P1, S4) + flP(K, P1, mulv(S4, [v.x, v.y]), 'lf gr')) + flP(K, P1, [v.x, v.y], 'la gr', 'entrada') + mat(K, 20, 14, S4) + K.t(332, 26, 'rojo: la lectura', 's tf', 'end'), v: { x: 1, y: 0 }, alto: 222,
        manijas: asa(P1), cumple: nucleo(S4), sol: { x: -1, y: 3 },
        lee: v => { const w = mulv(S4, [v.x, v.y]); return `Lectura: $(${sg(w[0])}, ${sg(w[1])})$`; },
        dice: v => (nucleo(S4)(v) ? 'El sensor lee cero: esa entrada está en el núcleo.' : (v.x || v.y) ? 'El sensor todavía lee algo.' : 'La entrada cero no cuenta: busca otra.') },
        '$3x + y = 0$ da $y = -3x$: entradas como $(-1, 3)$ o $(1, -3)$ son invisibles para el sensor. Por eso no es inyectivo.')],
  ], 'El núcleo es lo que se aplasta, la imagen lo que se alcanza, y rango más nulidad da la dimensión del dominio.');
}
