// Álgebra Lineal · explicación de lin-10 «Operaciones y producto de matrices» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: se suma y se escala casilla por casilla, el producto cruza una fila con una columna, el orden importa y la transpuesta
// invierte el orden de un producto. Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  function mat(K, x, y, M, o = {}) {
    const w = o.w || 30, h = o.h || 24, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
    const cor = (x0, l) => K.pl([[x0 + 6 * l, y], [x0, y], [x0, y + H], [x0 + 6 * l, y + H]], 'lk-cb');
    let s = '';
    for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
    for (let j = 0; j < n; j++) { const c = o.col?.(j); if (c) s += K.r(x + 7 + j * w, y + 2, w, H - 4, c, 4); }
    s += cor(x, 1) + cor(x + W, -1);
    M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), o.cls?.(i, j) || ''); }));
    if (o.et) s += K.t(x + W / 2, y - 6, o.et, 's tm');
    return s;
  }
  const mW = (M, w = 30) => w * M[0].length + 14;
  const mul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, a, k) => s + a * B[k][j], 0)));

  // 1 · sumar y escalar
  const A1 = [[1, 2], [0, 3]], B1 = [[2, 0], [1, 1]], S1 = [[3, 2], [1, 4]], E1 = [[2, 4], [0, 6]];
  const suma = (v, K) => {
    let h = mat(K, 14, 30, A1, { et: 'A', fila: i => (v.c >= 0 && Math.floor(v.c / 2) === i ? 'fh' : '') }) + K.t(96, 62, '+', 'b')
      + mat(K, 108, 30, B1, { et: 'B' }) + K.t(190, 62, '=', 'b');
    const vis = S1.map((r, i) => r.map((e, j) => (i * 2 + j <= v.c ? e : '')));
    h += mat(K, 202, 30, vis, { et: 'A + B', cls: (i, j) => (i * 2 + j === v.c ? 'to' : '') });
    h += K.f(v.e, K.t(14, 132, '2A', 's tm', 'start') + mat(K, 44, 112, E1) + K.t(126, 136, 'cada casilla por 2', 's to', 'start'));
    return h + K.f(v.n, K.t(170, 178, 'solo se suman matrices de la misma talla', 's tf'));
  };
  const H1A = [[1, -1], [2, 0]], H1B = [[0, 1], [1, 3]];
  const fondo1 = K => mat(K, 8, 30, H1A, { et: 'A' }) + K.t(84, 62, '+ 2', 'b') + mat(K, 104, 30, H1B, { et: 'B' }) + K.t(184, 62, '=', 'b')
    + mat(K, 196, 30, [['', ''], ['', '']], { w: 52, h: 40 });
  const slot1 = (i, j) => ({ x: 196 + 7 + j * 52 + 26, y: 30 + 4 + i * 40 + 20, w: 46, h: 34 });

  // 2 · fila por columna
  const A2 = [[1, 2], [3, 1]], B2 = [[2, 1], [0, 1]], C2 = mul(A2, B2);
  const prod = (v, K) => {
    const i = Math.round(v.i), j = Math.round(v.j), a = A2[i], b = B2.map(r => r[j]);
    let h = mat(K, 112, 14, B2, { et: '', col: c => (c === j && v.ver ? 'fhg' : '') }) + K.t(186, 38, 'B', 's tm', 'start')
      + mat(K, 14, 82, A2, { fila: r => (r === i && v.ver ? 'fh' : '') }) + K.t(8, 76, 'A', 's tm', 'start');
    const vis = C2.map((r, a2) => r.map((e, b2) => (a2 * 2 + b2 < v.n ? e : '')));
    h += mat(K, 112, 82, vis, { cls: (r, c) => (r === i && c === j ? 'to' : '') }) + K.t(186, 106, 'AB', 's tm', 'start');
    return h + K.f(v.ver, K.t(14, 160, `fila ${i + 1} · columna ${j + 1}: ${sg(a[0])}·${sg(b[0])} + ${sg(a[1])}·${sg(b[1])} = ${sg(a[0] * b[0] + a[1] * b[1])}`, 's ta', 'start'));
  };
  const H2A = [[2, 0], [1, 1]], H2B = [[1, 3], [2, 1]];
  const fondo2 = K => mat(K, 8, 30, H2A, { et: 'A' }) + mat(K, 84, 30, H2B, { et: 'B' }) + K.t(166, 62, '=', 'b')
    + mat(K, 180, 30, [['', ''], ['', '']], { w: 52, h: 40 });
  const slot2 = (i, j) => ({ x: 180 + 7 + j * 52 + 26, y: 30 + 4 + i * 40 + 20, w: 46, h: 34 });

  // 3 · el orden importa
  const BA = mul(B2, A2);
  const orden = (v, K) => {
    let h = mat(K, 14, 30, C2, { et: 'AB' }) + K.f(v.ba, K.t(96, 62, '≠', 'b') + mat(K, 110, 30, BA, { et: 'BA', cls: () => 'tf' }));
    h += K.f(v.t, K.t(14, 128, 'tallas: (2×3)(3×4) da 2×4', 's tm', 'start') + K.t(14, 148, 'las del medio tienen que coincidir', 's ta', 'start'));
    return h + K.f(v.tr, K.t(216, 50, '(AB)ᵀ = BᵀAᵀ', 's to', 'start') + K.t(216, 70, 'el orden se invierte', 's tm', 'start')
      + mat(K, 228, 84, C2[0].map((_, j) => C2.map(r => r[j]))) + K.t(265, 158, '(AB)ᵀ', 's tm'));
  };
  const talla = (v, K) => {
    const ok = v.n === 3;
    let h = K.r(30, 40, 70, 46, 'fa', 6) + K.t(65, 68, '2 × 3', 'b') + K.t(65, 32, 'A', 's tm') + K.t(120, 68, '·', 'b')
      + K.r(140, 30, 40 + v.n * 10, 66, 'fg', 6) + K.t(160 + v.n * 5, 68, `${v.n} × 4`, 'b') + K.t(160 + v.n * 5, 22, 'B', 's tm');
    h += K.l(88, 104, 88, 116, ok ? 'lo' : 'lf') + K.l(150, 104, 150, 116, ok ? 'lo' : 'lf') + K.l(88, 116, 150, 116, ok ? 'lo' : 'lf');
    return h + K.t(170, 140, ok ? 'AB existe y es 2 × 4' : 'AB no existe: 3 y ' + v.n + ' no coinciden', `s ${ok ? 'to' : 'tf'}`);
  };

  // Problema: dos tiendas y dos productos
  const Q = [[3, 2], [1, 4]], PR = [2, 5];
  const fondo4 = K => K.t(30, 22, 'pan', 's tm') + K.t(66, 22, 'leche', 's tm') + mat(K, 14, 30, Q, { w: 36 })
    + K.t(98, 62, '·', 'b') + mat(K, 110, 30, PR.map(x => [x]), { w: 36 })
    + K.t(130, 22, 'precio', 's tm') + K.t(170, 62, '=', 'b') + mat(K, 184, 30, [[''], ['']], { w: 60, h: 40 })
    + K.t(270, 58, 'tienda Sur', 's tm', 'start') + K.t(270, 98, 'tienda Norte', 's tm', 'start');
  const slot4 = i => ({ x: 184 + 7 + 30, y: 30 + 4 + i * 40 + 20, w: 54, h: 34 });

  xpLec('lin-10', [
    ['Sumar y escalar',
      xpMira('dibujo', 'Dos matrices de la misma talla se suman **casilla por casilla**.', { dib: suma, v: { c: -1, e: 0, n: 0 }, alto: 190 }, [
        ['Una matriz es una tabla de números. A y B tienen dos filas y dos columnas: son de talla 2 × 2.', { c: -1 }],
        ['Para sumarlas se toma cada casilla de A con la casilla de B que está en el mismo lugar.', { c: 0 }, '$1 + 2 = 3$'],
        ['Así, casilla por casilla, hasta llenar A + B.', { c: 3 }, '$A + B = \\begin{bmatrix} 3 & 2 \\\\ 1 & 4 \\end{bmatrix}$'],
        ['Escalar es multiplicar cada casilla por el mismo número: 2A duplica todas.', { e: 1 }],
        ['Si las tallas no coinciden, una casilla quedaría sin pareja: esa suma no existe.', { n: 1 }],
      ], 'Se suman matrices de la misma talla casilla por casilla; un escalar multiplica todas las casillas.'),
      xpHaz('fichas', 'Calcula $A + 2B$: arrastra cada casilla del resultado.', {
        slots: [slot1(0, 0), slot1(0, 1), slot1(1, 0), slot1(1, 1)], fichas: ['1', '1', '4', '6', '3', '0', '−1'], meta: ['1', '1', '4', '6'], alto: 140, fondo: fondo1 },
        '$2B = \\begin{bmatrix} 0 & 2 \\\\ 2 & 6 \\end{bmatrix}$ y $A + 2B = \\begin{bmatrix} 1 & 1 \\\\ 4 & 6 \\end{bmatrix}$.')],
    ['Fila por columna',
      xpMira('dibujo', 'En el producto, cada casilla **cruza una fila de A con una columna de B**.', { dib: prod, v: { i: 0, j: 0, n: 0, ver: 0 }, alto: 180 }, [
        ['La casilla (1, 1) de AB usa la fila 1 de A y la columna 1 de B.', { ver: 1 }],
        ['Se multiplican pareja por pareja y se suman: 1 · 2 + 2 · 0 = 2.', { n: 1 }],
        ['La casilla (1, 2) usa la misma fila y la columna 2: 1 · 1 + 2 · 1 = 3.', { j: 1, n: 2 }],
        ['La fila 2 de A con la columna 1 de B da 3 · 2 + 1 · 0 = 6.', { i: 1, j: 0, n: 3 }],
        ['Y la última: 3 · 1 + 1 · 1 = 4. Cada casilla es una fila contra una columna.', { j: 1, n: 4 }],
      ], 'La casilla (i, j) de AB es la fila i de A por la columna j de B: productos pareja por pareja, sumados.'),
      xpHaz('fichas', 'Calcula $AB$ casilla por casilla: arrastra cada número.', {
        slots: [slot2(0, 0), slot2(0, 1), slot2(1, 0), slot2(1, 1)], fichas: ['2', '6', '3', '4', '5', '1'], meta: ['2', '6', '3', '4'], alto: 140, fondo: fondo2 },
        '$AB = \\begin{bmatrix} 2 & 6 \\\\ 3 & 4 \\end{bmatrix}$: la fila $(1, 1)$ con las columnas da $1 + 2 = 3$ y $3 + 1 = 4$.')],
    ['El orden importa',
      xpMira('dibujo', 'Multiplicar al revés casi nunca da lo mismo.', { dib: orden, v: { ba: 0, t: 0, tr: 0 }, alto: 170 }, [
        ['Con las matrices de antes, AB tiene 2, 3, 6 y 4.', {}],
        ['BA cruza las filas de B con las columnas de A, y sale otra matriz: AB ≠ BA.', { ba: 1 }],
        ['Para multiplicar, las columnas de la primera deben ser tantas como las filas de la segunda.', { t: 1 }],
        ['La transpuesta cambia filas por columnas. La de un producto invierte el orden: (AB)ᵀ = BᵀAᵀ.', { tr: 1 }],
        ['Una matriz que es igual a su transpuesta se llama simétrica: se refleja en la diagonal.', {}],
      ], 'En general AB ≠ BA; el producto pide tallas que encajen y (AB)ᵀ = BᵀAᵀ.'),
      xpHaz('dibujo', 'A es de talla 2 × 3. Elige cuántas filas debe tener $B$ (con 4 columnas) para que $AB$ exista.', { dib: talla, v: { n: 1 }, metas: { n: 3 }, alto: 160,
        manijas: [{ k: 'n', min: 1, max: 5, paso: 1, et: 'filas de B' }],
        lee: v => `$(2 \\times 3)(${v.n} \\times 4)$`,
        dice: v => (v.n === 3 ? 'Encajan: la fila de A y la columna de B tienen 3 números cada una.' : 'Una fila de A tiene 3 números y una columna de B tendría otro número: no se pueden emparejar.') },
        'Con 3 filas, $(2 \\times 3)(3 \\times 4)$ da una matriz de $2 \\times 4$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Dos tiendas venden pan y leche a 2 y 5 mil. Las cantidades de cada una están en la matriz. Arrastra lo que recibe cada tienda.', {
        slots: [slot4(0), slot4(1)], fichas: ['16', '22', '13', '17', '7'], meta: ['16', '22'], alto: 130, fondo: fondo4 },
        'Fila por columna: Sur $3 \\cdot 2 + 2 \\cdot 5 = 16$ y Norte $1 \\cdot 2 + 4 \\cdot 5 = 22$ mil.')],
  ], 'Se suma y se escala casilla por casilla; el producto cruza filas con columnas, depende del orden y (AB)ᵀ = BᵀAᵀ.');
}
