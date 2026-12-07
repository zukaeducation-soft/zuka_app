// Álgebra Lineal · explicación de lin-16 «Adjunta, regla de Cramer y volumen» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: la adjunta como cofactores transpuestos, Cramer como cociente de áreas, y el determinante como área de triángulos y
// volumen de cajas. Los ejemplos no son los de los ejercicios. Piezas locales con el mismo trazo del kit LK (aquí LK aún no está
// cargado en todas las pruebas).
{
  const sg = n => String(n).replace('-', '−');
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fl = (K, x1, y1, x2, y2, cls = 'la', et = '', dx = 8, dy = -6) => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[base])
      + (et ? K.t(x2 + dx, y2 + dy, et, `s ${base === 'lg' ? 'tg' : base === 'lo' ? 'to' : base === 'lf' ? 'tf' : 'ta'}`, 'start') : '');
  };
  const mat = (K, x, y, M, w = 26, h = 22, cls = () => 's') => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (X, l) => K.pl([[X + 6 * l, y], [X, y], [X, y + H], [X + 6 * l, y + H]], 'lk-cb');
    return c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), cls(i, j))).join('')).join('');
  };
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const par = (P, a, b) => [[P.X(0), P.Y(0)], [P.X(a[0]), P.Y(a[1])], [P.X(a[0] + b[0]), P.Y(a[1] + b[1])], [P.X(b[0]), P.Y(b[1])]];
  const d2 = (a, b) => a[0] * b[1] - a[1] * b[0];

  // 1 · la adjunta
  const adj = (v, K) => {
    let h = K.t(8, 18, 'A', 's ta', 'start') + mat(K, 22, 26, [[4, 3], [2, 2]]) + K.t(100, 60, 'det A = 2', 's', 'start');
    h += K.f(v.c, K.t(8, 112, 'C', 's to', 'start') + mat(K, 22, 120, [[2, -2], [-3, 4]], 26, 22, (i, j) => ((i + j) % 2 ? 's tf' : 's')) + K.t(100, 150, 'cofactores', 's tm', 'start'));
    h += K.f(v.t, K.t(196, 18, 'adj A = Cᵀ', 's to', 'start') + mat(K, 210, 26, [[2, -3], [-2, 4]], 26, 22, (i, j) => (i !== j ? 's tf' : 's')));
    h += K.f(v.p, K.t(196, 112, 'A · adj A = 2I', 's ta', 'start'));
    h += K.f(v.i, K.t(196, 138, 'A⁻¹ = adj A / 2', 's tg', 'start') + mat(K, 210, 148, [['1', '−3/2'], ['−1', '2']], 40, 22));
    return h;
  };
  const inv = (v, K) => mat(K, 22, 26, [[5, 2], [7, 3]]) + K.t(100, 60, 'det = 1', 's', 'start')
    + K.t(8, 120, '(A⁻¹)₂₁ = (adj A)₂₁ / det = C₁₂ / 1', 's', 'start') + K.t(8, 146, `tu valor: ${sg(v.e)}`, `s ${v.e === -7 ? 'to' : 'ta'}`, 'start');

  // 2 · Cramer como cociente de áreas
  const P2 = caja(-1, 9, -1, 6, 40, 14, 26, 26), U2 = [3, 1], V2 = [1, 2], B2 = [7, 4];
  const cramer = (v, K) => {
    const O = [P2.X(0), P2.Y(0)], at = q => [P2.X(q[0]), P2.Y(q[1])];
    let h = rej(K, P2) + K.f(v.a, K.p(par(P2, U2, V2), 'fhg')) + K.f(v.b, K.p(par(P2, B2, V2), 'fh'));
    h += fl(K, ...O, ...at(U2), 'lg', 'u', 6, 14) + fl(K, ...O, ...at(V2), 'lo', 'v', -18, -4) + fl(K, ...O, ...at(B2), 'lf', 'b');
    h += K.f(v.x, fl(K, ...O, ...at([6, 2]), 'la d', '2u', 4, 16) + K.l(...at([6 - 2, 2 - 4]), ...at([6 + 1.5, 2 + 3]), 'lm d'));
    h += K.f(v.a, K.t(332, 18, 'área(u, v) = 5', 's tg', 'end')) + K.f(v.b, K.t(332, 36, 'área(b, v) = 10', 's tf', 'end'));
    h += K.f(v.x, K.t(332, 54, 'x = 10 / 5 = 2', 's ta', 'end')) + K.f(v.y, K.t(332, 72, 'y = det[u b] / 5 = 1', 's to', 'end'));
    return h;
  };
  const P2b = caja(-1, 7, -1, 8, 40, 14, 22, 22), U3 = [2, 1], V3 = [1, 2], B3 = [5, 7];
  const cramerY = (v, K) => {
    const O = [P2b.X(0), P2b.Y(0)], yv = [v.y * V3[0], v.y * V3[1]], a1 = d2(U3, yv), a2 = d2(U3, B3);
    return rej(K, P2b) + K.p(par(P2b, U3, B3), 'fhg') + (v.y ? K.p(par(P2b, U3, yv), 'fh') : '') + fl(K, ...O, P2b.X(2), P2b.Y(1), 'lg', 'u', 6, 14)
      + fl(K, ...O, P2b.X(B3[0]), P2b.Y(B3[1]), 'lf', 'b') + (v.y ? fl(K, ...O, P2b.X(yv[0]), P2b.Y(yv[1]), 'la', `${v.y}v`, -26, -4) : '')
      + K.t(332, 18, `área(u, ${v.y}v) = ${a1}`, `s ${a1 === a2 ? 'to' : 'ta'}`, 'end') + K.t(332, 36, `área(u, b) = ${a2}`, 's tf', 'end');
  };

  // 3 · triángulos y cajas
  const P3 = caja(-1, 6, -1, 5, 20, 14, 24, 24);
  const pr3 = (x, y, z) => [240 + 22 * x + 12 * y, 190 - 22 * z - 9 * y];
  const ladrillo = (K, a, b, c, cls) => {
    const S = (...q) => q.reduce((s, w) => s.map((e, i) => e + w[i]), [0, 0, 0]);
    const V = [[0, 0, 0], a, S(a, b), b, c, S(a, c), S(a, b, c), S(b, c)].map(q => pr3(...q));
    return [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].map(([i, j]) => K.l(...V[i], ...V[j], cls)).join('');
  };
  const volumen = (v, K) => {
    const O = [P3.X(0), P3.Y(0)], at = q => [P3.X(q[0]), P3.Y(q[1])], P = [4, 1], Q = [1, 3];
    let h = rej(K, P3) + K.f(v.pa, K.p(par(P3, P, Q), 'fh')) + K.p([O, at(P), at(Q)], 'fhg') + fl(K, ...O, ...at(P), 'lg', 'P', 4, 14) + fl(K, ...O, ...at(Q), 'lo', 'Q', -18, -4);
    h += K.f(v.pa, K.t(20, 196, 'paralelogramo: 4·3 − 1·1 = 11', 's tm', 'start')) + K.f(v.tr, K.t(20, 214, 'triángulo: 11 / 2 = 5.5', 's tg', 'start'));
    h += K.f(v.cj, ladrillo(K, [2, 0, 0], [1, 2, 0], [0, 1, 3], 'la') + K.t(332, 18, 'aristas como columnas', 's tm', 'end'));
    h += K.f(v.vo, K.t(332, 214, 'volumen = |2·2·3| = 12', 's ta', 'end'));
    return h;
  };
  const triC = (v, K) => {
    const O = [P3.X(0), P3.Y(0)], at = q => [P3.X(q[0]), P3.Y(q[1])], d = 3 * v.c - 1;
    return rej(K, P3) + K.l(...at([1, -1]), ...at([1, 5]), 'lm d') + K.p([O, at([3, 1]), at([1, v.c])], Math.abs(d) === 8 ? 'fhg' : 'fh')
      + fl(K, ...O, ...at([3, 1]), 'lg', 'B', 4, 14) + K.c(...at([1, v.c]), 5, 'fo') + K.t(P3.X(1) - 10, P3.Y(v.c) - 6, 'C', 's to', 'end')
      + K.t(332, 18, `área = |${sg(d)}| / 2`, `s ${Math.abs(d) === 8 ? 'to' : 'ta'}`, 'end');
  };

  // Problema: entradas de cine
  const PB = caja(0, 7, 0, 6, 30, 14, 34, 30);
  const entradas = (v, K) => {
    const seg = (f, cls) => { const pts = []; for (let x = 0; x <= 7; x += 0.25) { const y = f(x); if (y >= 0 && y <= 6) pts.push([PB.X(x), PB.Y(y)]); } return K.pl(pts, cls); };
    const ok = v.x === 4 && v.y === 3;
    return rej(K, PB) + seg(x => 11 - 2 * x, 'lg gr') + seg(x => (13 - x) / 3, 'lo gr') + K.c(PB.X(v.x), PB.Y(v.y), 6, ok ? 'fg' : 'fa')
      + K.t(PB.X(3.5) + 4, PB.Y(4), '2x + y = 11', 's tg', 'start') + K.t(PB.X(0.2), PB.Y(4.7) - 6, 'x + 3y = 13', 's to', 'start')
      + K.t(332, 214, ok ? 'cumple las dos' : `2x + y = ${2 * v.x + v.y},  x + 3y = ${v.x + 3 * v.y}`, `s ${ok ? 'to' : 'ta'}`, 'end');
  };

  xpLec('lin-16', [
    ['La adjunta',
      xpMira('dibujo', 'Con los cofactores se arma la inversa **sin eliminación**: es la idea de la **adjunta**.', { dib: adj, v: { c: 0, t: 0, p: 0, i: 0 }, alto: 210 }, [
        ['Esta matriz A tiene determinante 4·2 − 3·2 = 2.', {}],
        ['Calcula el cofactor de cada casilla: el menor con su signo de tablero.', { c: 1 }],
        ['Ahora transpón: las filas pasan a columnas. Eso es la adjunta.', { t: 1 }],
        ['Al multiplicar A por su adjunta sale det A en la diagonal y ceros fuera.', { p: 1 }, '$A \\operatorname{adj} A = (\\det A) I$'],
        ['Dividiendo entre det A queda la inversa.', { i: 1 }, '$A^{-1} = \\tfrac{1}{2}\\begin{bmatrix} 2 & -3 \\\\ -2 & 4 \\end{bmatrix}$'],
      ], 'La adjunta es la transpuesta de los cofactores y $A^{-1} = \\tfrac{1}{\\det A}\\operatorname{adj} A$ cuando $\\det A \\neq 0$.'),
      xpHaz('dibujo', 'Para $\\begin{bmatrix} 5 & 2 \\\\ 7 & 3 \\end{bmatrix}$, mueve el número hasta la entrada $(2, 1)$ de la **inversa**.', { dib: inv, v: { e: 0 }, alto: 160,
        manijas: [{ k: 'e', min: -9, max: 9, paso: 1, et: '(A⁻¹)₂₁' }], metas: { e: -7 }, lee: v => `$(A^{-1})_{21} = ${v.e}$`,
        dice: v => (v.e === -7 ? 'Eso: C₁₂ = −7 va al lugar (2, 1).' : v.e === -2 ? 'Ese es C₂₁: la adjunta está transpuesta.' : v.e === 7 ? 'Falta el signo de la casilla (1, 2).' : 'Busca el cofactor que la transposición lleva a ese lugar.') },
        'La entrada $(2, 1)$ de la adjunta es $C_{12} = -7$ y $\\det = 15 - 14 = 1$: $(A^{-1})_{21} = -7$.')],
    ['Cramer: un cociente de áreas',
      xpMira('dibujo', 'Para resolver $x\\mathbf{u} + y\\mathbf{v} = \\mathbf{b}$ basta comparar **áreas**.', { dib: cramer, v: { a: 0, b: 0, x: 0, y: 0 }, alto: 200 }, [
        ['Buscamos cuántas u y cuántas v forman b = (7, 4).', {}],
        ['El paralelogramo de u y v mide det[u v] = 5.', { a: 1 }],
        ['El de b y v mide det[b v] = 10.', { b: 1 }],
        ['Deslizar b por v no cambia esa área: b da lo mismo que 2u. Así x = 10/5 = 2.', { x: 1 }, '$x = \\tfrac{\\det[\\mathbf{b}\\;\\mathbf{v}]}{\\det[\\mathbf{u}\\;\\mathbf{v}]} = 2$'],
        ['Igual para y: se cambia la columna de v por b. Sale y = 1.', { y: 1 }, '$y = \\tfrac{\\det[\\mathbf{u}\\;\\mathbf{b}]}{5} = \\tfrac{5}{5} = 1$'],
      ], 'Cramer: cada incógnita es $\\det A_k / \\det A$, con la columna $k$ cambiada por $\\mathbf{b}$.'),
      xpHaz('dibujo', 'Con $\\mathbf{u} = (2, 1)$, $\\mathbf{v} = (1, 2)$ y $\\mathbf{b} = (5, 7)$, estira $\\mathbf{v}$ hasta que $(\\mathbf{u}, y\\mathbf{v})$ tenga el área de $(\\mathbf{u}, \\mathbf{b})$.', { dib: cramerY, v: { y: 0 }, alto: 230,
        manijas: [{ k: 'y', min: 0, max: 4, paso: 1, et: 'y' }], metas: { y: 3 }, lee: v => `$y = ${v.y}$: área $${3 * v.y}$ frente a $9$`,
        dice: v => (v.y === 3 ? 'Iguales: y = 9 / 3 = 3.' : 'Las dos áreas todavía no coinciden.') },
        '$\\det[\\mathbf{u}\\;\\mathbf{v}] = 3$ y $\\det[\\mathbf{u}\\;\\mathbf{b}] = 14 - 5 = 9$: $y = 3$. Y $x = \\tfrac{10 - 7}{3} = 1$.')],
    ['Triángulos y cajas',
      xpMira('dibujo', 'El determinante mide **áreas** en el plano y **volúmenes** en el espacio.', { dib: volumen, v: { pa: 0, tr: 0, cj: 0, vo: 0 }, alto: 226 }, [
        ['Un triángulo con un vértice en el origen y los otros en P = (4, 1) y Q = (1, 3).', {}],
        ['Con P y Q se arma un paralelogramo de área 11.', { pa: 1 }, '$\\det\\begin{bmatrix} 4 & 1 \\\\ 1 & 3 \\end{bmatrix} = 11$'],
        ['El triángulo es justo la mitad: 5.5.', { tr: 1 }],
        ['En el espacio, tres aristas forman una caja inclinada.', { cj: 1 }],
        ['Su volumen es el valor absoluto del determinante de las tres aristas.', { vo: 1 }, '$\\det\\begin{bmatrix} 2 & 1 & 0 \\\\ 0 & 2 & 1 \\\\ 0 & 0 & 3 \\end{bmatrix} = 12$'],
      ], 'Área del triángulo $= \\tfrac{1}{2}|\\det|$; volumen del paralelepípedo $= |\\det|$ de sus aristas.'),
      xpHaz('dibujo', 'El triángulo tiene vértices $(0, 0)$, $(3, 1)$ y $C = (1, c)$. Sube o baja $C$ hasta que el **área sea 4**.', { dib: triC, v: { c: 0 }, alto: 190,
        manijas: [{ k: 'c', min: -1, max: 5, paso: 1, en: v => [P3.X(1), P3.Y(v.c)], de: (x, y) => 5 - (y - 14) / 24 }], cumple: v => Math.abs(3 * v.c - 1) === 8, sol: { c: 3 },
        lee: v => `$\\tfrac{1}{2}|3 \\cdot ${v.c} - 1| = \\tfrac{${Math.abs(3 * v.c - 1)}}{2}$`,
        dice: v => (Math.abs(3 * v.c - 1) === 8 ? 'Área 4: el determinante vale 8.' : Math.abs(3 * v.c - 1) === 4 ? 'Ese |det| es 4, pero el triángulo es la mitad.' : 'Mira el determinante: el área es su mitad.') },
        '$\\det\\begin{bmatrix} 3 & 1 \\\\ 1 & c \\end{bmatrix} = 3c - 1$ y $\\tfrac{1}{2}|3c - 1| = 4$ da $c = 3$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un grupo paga 11 por 2 entradas de adulto y 1 de niño, y 13 por 1 de adulto y 3 de niño. Lleva el punto a los **precios** $(x, y)$.', { dib: entradas, v: { x: 1, y: 1 }, alto: 226,
        manijas: [{ k: ['x', 'y'], min: [0, 0], max: [7, 6], paso: 1, en: v => [PB.X(v.x), PB.Y(v.y)], de: (x, y) => [(x - 30) / 34, 6 - (y - 14) / 30] }],
        metas: { x: 4, y: 3 }, lee: v => `$2 \\cdot ${v.x} + ${v.y} = ${2 * v.x + v.y}$, $${v.x} + 3 \\cdot ${v.y} = ${v.x + 3 * v.y}$`,
        dice: v => (v.x === 4 && v.y === 3 ? 'Adulto 4 y niño 3: cumple las dos cuentas.' : 'El punto debe quedar en las dos rectas a la vez.') },
        '$\\det A = 5$, $\\det A_x = 33 - 13 = 20$ y $\\det A_y = 26 - 11 = 15$: adulto $x = 4$ y niño $y = 3$.')],
  ], 'Con el determinante se invierte (adjunta), se resuelve (Cramer) y se mide (áreas y volúmenes).');
}
