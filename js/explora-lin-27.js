// Álgebra Lineal · explicación de lin-27 «Representación matricial» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: en otra base se cuenta con otra rejilla; las columnas de [T]_B son las imágenes de la base contadas en esa
// rejilla; con polinomios la matriz multiplica coeficientes, y cambiar de base es P⁻¹AP. Los ejemplos no son los de los ejercicios.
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
  const flP = (K, P, a, b, cls, et) => fl(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et);
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const mulv = (A, [x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
  const mat = (K, x, y, M, w = 26, h = 20) => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (x0, s) => K.pl([[x0 + 6 * s, y], [x0, y], [x0, y + H], [x0 + 6 * s, y + H]], 'lk-cb');
    return K.r(x - 8, y - 4, W + 16, H + 8, 'fc', 6) + c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), 's')).join('')).join('');
  };
  const comb = (B, c) => [c[0] * B[0][0] + c[1] * B[1][0], c[0] * B[0][1] + c[1] * B[1][1]];
  const rejB = (K, P, B, cls = 'la', n = 9) => {
    let h = '';
    for (let k = -n; k <= n; k++) { const a = comb(B, [k, -20]), b = comb(B, [k, 20]), c = comb(B, [-20, k]), d = comb(B, [20, k]); h += K.l(P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), k ? cls : 'lm') + K.l(P.X(c[0]), P.Y(c[1]), P.X(d[0]), P.Y(d[1]), k ? cls : 'lm'); }
    return `<g opacity="0.5">${h}</g>`;
  };
  const asaB = (P, B, k1, k2) => {
    const [[a, b], [c, d]] = B, D = a * d - b * c;
    return { k: [k1, k2], min: [-3, -3], max: [3, 3], paso: 1, en: v => { const q = comb(B, [v[k1], v[k2]]); return [P.X(q[0]), P.Y(q[1])]; },
      de: (x, y) => { const X = (x - P.ox) / P.u, Y = (P.oy - y) / P.u; return [(X * d - Y * c) / D, (a * Y - b * X) / D]; } };
  };
  const O = [0, 0];

  // 1 · contar en otra base: B = {(1, 0), (1, 2)}; T refleja en el eje x
  const P1 = pl({ x0: -5, x1: 6, y0: -3, y1: 4 }, 150, 126, 22);
  const B1 = [[1, 0], [1, 2]];
  const otra = (v, K) => {
    let h = rej(K, P1) + caja('xl27a', P1, K.f(v.g, rejB(K, P1, B1)));
    h += flP(K, P1, O, B1[0], 'lg gr', 'b₁') + flP(K, P1, O, B1[1], 'lg gr', 'b₂');
    h += K.f(v.c, flP(K, P1, O, [2, 0], 'la') + flP(K, P1, [2, 0], [3, 2], 'la') + K.c(P1.X(3), P1.Y(2), 5, 'fA') + K.t(P1.X(3) + 8, P1.Y(2) - 4, '(3, 2)', 's ta', 'start'));
    h += K.f(v.t, flP(K, P1, O, [1, -2], 'lo gr', 'T(b₂)'));
    return h + K.f(v.k, mat(K, 262, 14, [[1, 2], [0, -1]]) + K.t(262, 76, '[T]_B', 's to', 'start'));
  };
  const B1b = [[1, 0], [1, 1]];
  const otraHaz = (v, K) => {
    const w = comb(B1b, [v.a, v.b]);
    return rej(K, P1) + caja('xl27b', P1, rejB(K, P1, B1b)) + flP(K, P1, O, B1b[0], 'lg gr', 'b₁') + flP(K, P1, O, B1b[1], 'lg gr', 'b₂')
      + flP(K, P1, O, w, 'lo gr') + K.t(332, 22, `en B: (${sg(v.a)}, ${sg(v.b)})`, 's to', 'end');
  };

  // 2 · polinomios en columnas: T(p) = x·p′
  const FIL = [['1', '0', [0, 0, 0]], ['x', 'x', [0, 1, 0]], ['x²', '2x²', [0, 0, 2]]];
  const polis = (v, K) => {
    let h = K.t(20, 22, 'T(p) = x·p′ en P₂, base 1, x, x²', 's tm', 'start');
    FIL.forEach(([a, b, c], i) => { const y = 58 + i * 40, o = [v.a, v.b, v.c][i]; h += K.t(20, y, `T(${a})`, 'ta', 'start') + K.f(o, K.t(74, y, `= ${b}`, 'ta', 'start') + K.t(150, y, `→ (${c.join(', ')})`, 's tm', 'start')); });
    return h + K.f(v.m, mat(K, 236, 40, [[0, 0, 0], [0, 1, 0], [0, 0, 2]], 24, 24) + K.t(286, 150, '[T]', 's to'));
  };

  // 3 · cambio de base: A = [[3, 1], [0, 2]], B = {(1, 0), (1, −1)}
  const P3 = pl({ x0: -2, x1: 5, y0: -3, y1: 2 }, 70, 90, 24);
  const A3 = [[3, 1], [0, 2]], B3 = [[1, 0], [1, -1]];
  const cambio = (v, K) => {
    const s1 = 1 + 2 * v.t, s2 = 1 + v.t, q = [[0, 0], [s1, 0], [s1 + s2, -s2], [s2, -s2]].map(([x, y]) => [P3.X(x), P3.Y(y)]);
    let h = rej(K, P3) + K.p(q, 'fh') + flP(K, P3, O, [s1, 0], 'lg gr', 'b₁') + flP(K, P3, O, [s2, -s2], 'lo gr', 'b₂');
    h += K.t(12, 176, v.t > 0.9 ? 'A estira b₁ ×3 y b₂ ×2' : 'el cuadro de la base B', 's ta', 'start');
    const xs = [222, 296], et = ['B', 'normal'];
    h += K.f(v.d, xs.map((x, i) => K.r(x - 30, 30, 60, 24, 'fc', 6) + K.t(x, 46, et[i], 's')).join('') + K.ar(254, 36, 264, 36, 'lm') + K.ar(264, 50, 254, 50, 'lm')
      + K.t(259, 24, 'P', 's ta') + K.t(259, 66, 'P⁻¹', 's ta') + K.t(296, 84, 'A actúa aquí', 's tm'));
    return h + mat(K, 250, 110, A3) + K.t(236, 138, 'A =', 's tm', 'end');
  };
  const A3b = [[4, -1], [2, 1]], B3b = [[1, 1], [1, 2]];
  const P3b = pl({ x0: -3, x1: 6, y0: -1, y1: 7 }, 150, 150, 17);
  const diag = (v, K) => {
    const a = v.a, d = v.d, b1 = B3b[0], b2 = B3b[1];
    const mio = [[0, 0], b1.map(x => x * a), [b1[0] * a + b2[0] * d, b1[1] * a + b2[1] * d], b2.map(x => x * d)].map(([x, y]) => [P3b.X(x), P3b.Y(y)]);
    const r1 = mulv(A3b, b1), r2 = mulv(A3b, b2), real = [[0, 0], r1, [r1[0] + r2[0], r1[1] + r2[1]], r2].map(([x, y]) => [P3b.X(x), P3b.Y(y)]);
    return rej(K, P3b) + caja('xl27c', P3b, K.p(mio, 'fh') + K.pl([...real, real[0]], 'lo d')) + flP(K, P3b, O, b1, 'lg gr', 'b₁') + flP(K, P3b, O, b2, 'lg gr', 'b₂')
      + mat(K, 22, 14, A3b) + K.t(332, 22, 'punteado: la imagen real', 's to', 'end');
  };

  // Problema: un videojuego con coordenadas en diagonal
  const P4 = pl({ x0: -6, x1: 6, y0: -6, y1: 6 }, 200, 100, 15);
  const B4 = [[1, 1], [-1, 1]];
  const juego = (v, K) => {
    const w = comb(B4, [v.a, v.b]);
    return rej(K, P4) + caja('xl27d', P4, rejB(K, P4, B4, 'la', 7)) + flP(K, P4, O, B4[0], 'lg gr', 'b₁') + flP(K, P4, O, B4[1], 'lg gr', 'b₂')
      + K.c(P4.X(1), P4.Y(3), 5, 'fA') + K.t(P4.X(1) + 8, P4.Y(3) - 4, 'v', 's ta', 'start') + K.c(P4.X(w[0]), P4.Y(w[1]), 6, 'fO')
      + K.t(12, 22, '[v]_B = (2, 1)', 's ta', 'start') + K.t(12, 42, `tuyo: (${sg(v.a)}, ${sg(v.b)})`, 's to', 'start');
  };

  xpLec('lin-27', [
    ['Contar en otra base',
      xpMira('dibujo', 'Una base distinta es otra rejilla para contar. ¿Cómo se ve una transformación contada en ella?', { dib: otra, v: { g: 0, c: 0, t: 0, k: 0 }, alto: 210 }, [
        ['La base B = {(1, 0), (1, 2)} arma su propia rejilla, inclinada.', { g: 1 }],
        ['El punto (3, 2) es 2 pasos de b₁ y 1 paso de b₂: en B sus coordenadas son (2, 1).', { c: 1 }, '$[(3, 2)]_B = (2, 1)$'],
        ['Ahora T refleja en el eje x. b₁ no cambia: en B, T(b₁) = (1, 0).', { c: 0, t: 1 }],
        ['T(b₂) = (1, −2) es 2 pasos de b₁ y −1 de b₂: en B es (2, −1).', {}, '$(1, -2) = 2\\mathbf{b}_1 - \\mathbf{b}_2$'],
        ['Esas coordenadas, puestas de pie, son las columnas de [T]_B.', { k: 1 }, '$[T]_B = \\begin{bmatrix} 1 & 2 \\\\ 0 & -1 \\end{bmatrix}$'],
      ], 'La columna $j$ de $[T]_B$ es $T(\\mathbf{b}_j)$ contado en la rejilla de $B$.'),
      xpHaz('dibujo', '$T$ refleja en la recta $y = x$ y $B = \\{(1, 0), (1, 1)\\}$. Arrastra la flecha a $T(\\mathbf{b}_1) = (0, 1)$ por los **nudos de B**.', { dib: otraHaz, v: { a: 1, b: 0 }, alto: 210,
        manijas: [asaB(P1, B1b, 'a', 'b')], cumple: v => v.a === -1 && v.b === 1, sol: { a: -1, b: 1 },
        lee: v => `En $B$: $(${sg(v.a)}, ${sg(v.b)})$, el punto $${sg(v.a)}\\mathbf{b}_1 + ${v.b < 0 ? `(${sg(v.b)})` : v.b}\\mathbf{b}_2$`,
        dice: v => (v.a === -1 && v.b === 1 ? '(0, 1) = −b₁ + b₂: la primera columna de [T]_B es (−1, 1).' : 'Busca el nudo que cae en (0, 1).') },
        '$(0, 1) = -1\\cdot(1, 0) + 1\\cdot(1, 1)$: en $B$, $T(\\mathbf{b}_1)$ es $(-1, 1)$.')],
    ['Polinomios en columnas',
      xpMira('dibujo', 'Con polinomios pasa igual: la base es $1, x, x^2$ y las coordenadas son los coeficientes.', { dib: polis, v: { a: 0, b: 0, c: 0, m: 0 }, alto: 170 }, [
        ['Un polinomio a + bx + cx² de P₂ se guarda como tres números: (a, b, c).', {}],
        ['T(p) = x·p′. Al 1 le hace 0, porque su derivada es cero.', { a: 1 }],
        ['A x le hace x·1 = x, y a x² le hace x·2x = 2x².', { b: 1, c: 1 }],
        ['Cada imagen, en coeficientes, es una columna: [T] queda diagonal.', { m: 1 }],
        ['Ahora aplicar T es multiplicar: T(3 + x − x²) = x − 2x², es decir (0, 1, −2).', {}, '$[T]\\,(3, 1, -1) = (0, 1, -2)$'],
      ], 'Con la base $1, x, x^2$, una transformación de polinomios es una matriz que multiplica coeficientes.'),
      xpHaz('fichas', 'En $P_2$, T(p) = p + p′ (el polinomio más su derivada). Arrastra la **columna** de $[T]$ de cada vector de la base $1, x, x^2$.', {
        slots: [{ x: 90, y: 104, w: 92, h: 40 }, { x: 190, y: 104, w: 92, h: 40 }, { x: 290, y: 104, w: 92, h: 40 }],
        fichas: ['(1, 0, 0)', '(1, 1, 0)', '(0, 2, 1)', '(0, 1, 0)', '(1, 2, 1)'], meta: ['(1, 0, 0)', '(1, 1, 0)', '(0, 2, 1)'], alto: 140,
        fondo: K => ['T(1)', 'T(x)', 'T(x²)'].map((e, i) => K.t(90 + 100 * i, 72, e, 's tg')).join('') + K.t(170, 24, 'T(p) = p + p′', 'ta') },
        '$T(1) = 1$, $T(x) = x + 1$ y $T(x^2) = x^2 + 2x$: columnas $(1, 0, 0)$, $(1, 1, 0)$ y $(0, 2, 1)$.')],
    ['Cambiar de base',
      xpMira('dibujo', 'La misma transformación puede tener una matriz complicada en una base y una sencilla en otra.', { dib: cambio, v: { t: 0, d: 0 }, alto: 184 }, [
        ['En la base de siempre, A = [[3, 1], [0, 2]] mezcla las dos coordenadas.', {}],
        ['Mira la base B = {(1, 0), (1, −1)}: A estira b₁ al triple y b₂ al doble.', { t: 1 }, '$A\\mathbf{b}_1 = 3\\mathbf{b}_1,\\quad A\\mathbf{b}_2 = 2\\mathbf{b}_2$'],
        ['Contada en B, la transformación solo estira: [T]_B = diag(3, 2).', {}],
        ['Para pasar de una matriz a otra: P lleva de B a la base de siempre, A actúa y P⁻¹ regresa.', { d: 1 }, '$[T]_B = P^{-1}AP$'],
        ['Es la misma T vista con otros ojos: cambia la matriz, no la transformación.', {}],
      ], 'En otra base la matriz cambia a $P^{-1}AP$; una buena base la deja diagonal.'),
      xpHaz('dibujo', '$A = \\begin{bmatrix} 4 & -1 \\\\ 2 & 1 \\end{bmatrix}$ y $B = \\{(1, 1), (1, 2)\\}$. Elige cuánto se estira cada vector de $B$ para que tu figura cubra la **punteada**.', { dib: diag, v: { a: 1, d: 1 }, metas: { a: 3, d: 2 }, alto: 290,
        manijas: [{ k: 'a', min: -3, max: 3, paso: 1, et: 'a: estira b₁' }, { k: 'd', min: -3, max: 3, paso: 1, et: 'd: estira b₂' }],
        lee: v => `$[T]_B = \\begin{bmatrix} ${sg(v.a)} & 0 \\\\ 0 & ${sg(v.d)} \\end{bmatrix}$`,
        dice: v => (v.a === 3 && v.d === 2 ? 'b₁ se triplica y b₂ se duplica: [T]_B = diag(3, 2).' : 'Tu figura aún no cubre la imagen real.') },
        '$A(1, 1) = (3, 3) = 3\\mathbf{b}_1$ y $A(1, 2) = (2, 4) = 2\\mathbf{b}_2$: en $B$ la matriz es $\\operatorname{diag}(3, 2)$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un videojuego cuenta posiciones en $B = \\{(1, 1), (-1, 1)\\}$. El personaje en $[\\mathbf{v}]_B = (2, 1)$ se refleja en el eje $x$. Arrastra su **nueva posición** por los nudos de $B$.', { dib: juego, v: { a: 2, b: 1 }, alto: 200,
        manijas: [asaB(P4, B4, 'a', 'b')], cumple: v => v.a === -1 && v.b === -2, sol: { a: -1, b: -2 },
        lee: v => `En $B$: $(${sg(v.a)}, ${sg(v.b)})$`,
        dice: v => (v.a === -1 && v.b === -2 ? 'El reflejo de (1, 3) es (1, −3): en B, (−1, −2).' : 'v es (1, 3); su reflejo en el eje x es (1, −3). Búscalo en la rejilla.') },
        '$\\mathbf{v} = 2(1, 1) + (-1, 1) = (1, 3)$; reflejado, $(1, -3) = -1(1, 1) - 2(-1, 1)$: en $B$ es $(-1, -2)$.')],
  ], 'La matriz de $T$ en una base tiene por columnas las imágenes de la base, contadas en ella; cambiar de base es $P^{-1}AP$.');
}
