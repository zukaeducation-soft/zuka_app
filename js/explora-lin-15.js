// Álgebra Lineal · explicación de lin-15 «Propiedades del determinante» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: cada operación de fila le hace algo visible al paralelogramo (voltear, estirar, cizallar sin cambiar el área); luego el
// escalar kA, el producto, la inversa y la transpuesta. Los ejemplos no son los de los ejercicios. Piezas locales con el mismo
// trazo del kit LK (aquí LK aún no está cargado en todas las pruebas).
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
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const par = (P, a, b) => [[P.X(0), P.Y(0)], [P.X(a[0]), P.Y(a[1])], [P.X(a[0] + b[0]), P.Y(a[1] + b[1])], [P.X(b[0]), P.Y(b[1])]];
  const d2 = (a, b) => a[0] * b[1] - a[1] * b[0];
  const r1 = n => Math.round(n * 10) / 10;

  // 1 · las tres operaciones de fila
  const P1 = caja(-1, 9, -1, 7, 30, 14, 26, 24), U1 = [3, 1], V1 = [1, 2];
  const filas = (v, K) => {
    const k = 1 + v.es, V = [(V1[0] + 3 * v.ci) * k, (V1[1] + v.ci) * k], O = [P1.X(0), P1.Y(0)], d = r1(d2(U1, V)) * (v.sw > 0.5 ? -1 : 1);
    let h = rej(K, P1) + K.p(par(P1, U1, V), v.sw > 0.5 ? 'fho' : 'fh');
    h += fl(K, ...O, P1.X(U1[0]), P1.Y(U1[1]), 'lg', v.sw > 0.5 ? 'fila 2' : 'fila 1') + fl(K, ...O, P1.X(V[0]), P1.Y(V[1]), 'lo', v.sw > 0.5 ? 'fila 1' : 'fila 2', -40, -6);
    h += K.t(332, 18, `det = ${sg(d)}`, `s ${d === 5 ? 'ta' : 'to'}`, 'end');
    h += K.f(v.sw, K.t(332, 36, 'intercambiar: cambia el signo', 's tf', 'end'));
    h += K.f(v.es, K.t(332, 54, 'una fila × 2: área × 2', 's to', 'end'));
    h += K.f(v.ci, K.t(332, 72, 'sumar un múltiplo: igual', 's tg', 'end'));
    return h;
  };
  const P1b = caja(-9, 8, -2, 5, 16, 14, 18, 18);
  const cizalla = (v, K) => {
    const W = [1 + 3 * v.k, 2 + v.k], O = [P1b.X(0), P1b.Y(0)];
    return rej(K, P1b) + K.p(par(P1b, U1, W), W[1] === 0 ? 'fhg' : 'fh') + fl(K, ...O, P1b.X(3), P1b.Y(1), 'lg', 'u') + fl(K, ...O, P1b.X(W[0]), P1b.Y(W[1]), 'la gr', 'v + k·u', -20, -8)
      + K.t(332, 14, `área = ${d2(U1, W)}`, 's tg', 'end');
  };

  // 2 · el escalar kA
  const P2 = caja(0, 3, 0, 3, 30, 30, 40, 40);
  const pr3 = (x, y, z) => [210 + 34 * x + 18 * y, 150 - 34 * z - 12 * y];
  const cubo = (K, s, cls) => {
    const c = [[0, 0, 0], [s, 0, 0], [s, s, 0], [0, s, 0], [0, 0, s], [s, 0, s], [s, s, s], [0, s, s]].map(q => pr3(...q));
    return [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].map(([a, b]) => K.l(...c[a], ...c[b], cls)).join('');
  };
  const escala = (v, K) => {
    const s = 1 + v.do;
    let h = rej(K, P2) + K.p(par(P2, [s, 0], [0, s]), 'fh') + K.p(par(P2, [1, 0], [0, 1]), 'fhg');
    h += K.t(30, 18, `2 × 2: área × ${r1(s * s)}`, 's ta', 'start');
    h += K.f(v.tr, cubo(K, 1 + v.cu, 'la') + cubo(K, 1, 'lg') + K.t(332, 18, `3 × 3: volumen × ${r1((1 + v.cu) ** 3)}`, 's ta', 'end'));
    h += K.f(v.ne, K.t(332, 180, 'det(−A) = (−1)³ det A = −det A', 's tf', 'end'));
    return h;
  };
  const kA = (v, K) => {
    const s = Math.abs(v.k) / 2;
    return rej(K, P2) + K.p(par(P2, [s, 0], [0, s]), 'fh') + K.p(par(P2, [0.5, 0], [0, 0.5]), 'fhg')
      + K.t(332, 40, 'A es 2 × 2, det A = 3', 's', 'end') + K.t(332, 64, `det(kA) = ${v.k * v.k}·3 = ${3 * v.k * v.k}`, `s ${3 * v.k * v.k === 27 ? 'to' : 'ta'}`, 'end');
  };

  // 3 · producto, inversa y transpuesta
  const mini = (K, ox, a, b, et) => {
    const P = caja(-0.5, 3.5, -0.5, 4, ox, 30, 24, 24), O = [P.X(0), P.Y(0)];
    return rej(K, P) + K.p(par(P, a, b), 'fh') + fl(K, ...O, P.X(a[0]), P.Y(a[1]), 'lg') + fl(K, ...O, P.X(b[0]), P.Y(b[1]), 'lo') + K.t(ox + 48, 160, et, 's', 'middle');
  };
  const producto = (v, K) => {
    let h = mini(K, 6, [1, 0], [0, 1], 'área 1') + K.f(v.a, mini(K, 116, [2, 0], [0, 1], 'A: área 2')) + K.f(v.b, mini(K, 226, [2, 0], [1, 3], 'B·A: área 6'));
    h += K.f(v.a, K.t(108, 94, '→', 'tm', 'middle')) + K.f(v.b, K.t(218, 94, '→', 'tm', 'middle'));
    h += K.f(v.b, K.t(8, 186, 'det(BA) = 3 · 2 = 6', 's ta', 'start'));
    h += K.f(v.i, K.t(8, 204, 'det(A⁻¹) = 1/2', 's to', 'start'));
    h += K.f(v.t, K.t(332, 186, 'det Aᵀ = det A', 's tg', 'end'));
    h += K.f(v.s, K.t(332, 204, 'det(A + B): no se reparte', 's tf', 'end'));
    return h;
  };
  const prodB = (v, K) => {
    const d = 4 * v.b, bar = (x, n, et, cls) => K.r(x, 120 - Math.min(Math.abs(n), 24) * 4, 40, Math.min(Math.abs(n), 24) * 4, cls, 3) + K.t(x + 20, 140, et, 's', 'middle') + K.t(x + 20, 158, sg(n), 's tm', 'middle');
    return K.l(20, 120, 320, 120, 'lm') + bar(40, 4, 'det A', 'fa') + bar(150, v.b, 'det B', 'fo') + bar(260, d, 'det(AB)', d === -12 ? 'fg' : 'fF')
      + K.t(332, 14, `det(AB) = 4 · ${sg(v.b)} = ${sg(d)}`, `s ${d === -12 ? 'to' : 'ta'}`, 'end');
  };

  // Problema: tres pasadas por la misma máquina
  const copia = (v, K) => {
    const d = 2 * v.a, pasos = [1, d, d * d, d * d * d];
    let h = K.l(20, 160, 320, 160, 'lm');
    pasos.forEach((n, i) => {
      const hgt = Math.max(2, Math.min(130, n * 130 / 64));
      h += K.r(30 + i * 76, 160 - hgt, 44, hgt, i === 3 ? (n === 64 ? 'fg' : 'fa') : 'fh', 3) + K.t(52 + i * 76, 178, `× ${sg(n)}`, 's', 'middle')
        + K.t(52 + i * 76, 196, ['antes', '1 vez', '2 veces', '3 veces'][i], 's tm', 'middle');
    });
    return h + K.t(332, 18, `área final × ${sg(d * d * d)}`, `s ${d * d * d === 64 ? 'to' : 'ta'}`, 'end');
  };

  xpLec('lin-15', [
    ['Lo que hace cada operación',
      xpMira('dibujo', 'Las filas de una matriz $2 \\times 2$ son dos flechas, y $|\\det|$ es el área entre ellas. Mira qué le hace cada **operación de fila**.', { dib: filas, v: { sw: 0, es: 0, ci: 0 }, alto: 214 }, [
        ['Las filas (3, 1) y (1, 2) encierran un paralelogramo de área 5.', {}, '$3 \\cdot 2 - 1 \\cdot 1 = 5$'],
        ['Intercambiar las dos filas no mueve el dibujo, pero el giro va al revés: det = −5.', { sw: 1 }],
        ['Multiplicar una fila por 2 estira un lado: el área y el determinante se doblan.', { sw: 0, es: 1 }],
        ['Sumar a una fila un múltiplo de otra la desliza en paralelo: el área no cambia.', { es: 0, ci: 1 }, '$(1, 2) + 1 \\cdot (3, 1) = (4, 3)$'],
        ['Por eso al escalonar solo cuentan los intercambios y las filas que multiplicas.', {}],
      ], 'Intercambiar cambia el signo, multiplicar una fila por $k$ multiplica el det por $k$, y sumar un múltiplo de otra no lo cambia.'),
      xpHaz('dibujo', 'Súmale a $\\mathbf{v} = (1, 2)$ el múltiplo $k\\mathbf{u}$ de $\\mathbf{u} = (3, 1)$ que la deja **horizontal**. Mira el área.', { dib: cizalla, v: { k: 1 }, alto: 200,
        manijas: [{ k: 'k', min: -3, max: 2, paso: 1, et: 'k' }], metas: { k: -2 }, lee: v => `$\\mathbf{v} + ${v.k}\\mathbf{u} = (${1 + 3 * v.k}, ${2 + v.k})$`,
        dice: v => (v.k === -2 ? 'Quedó horizontal y el área sigue en 5.' : 'Todavía no está horizontal; el área no cambia con k.') },
        'Con $k = -2$ queda $(-5, 0)$. El área sigue en 5: así se hacen ceros sin cambiar el determinante.')],
    ['El escalar por toda la matriz',
      xpMira('dibujo', 'Multiplicar **toda** la matriz por $k$ no es lo mismo que multiplicar una fila.', { dib: escala, v: { do: 0, tr: 0, cu: 0, ne: 0 }, alto: 200 }, [
        ['Un cuadrado de área 1. Multiplicar la matriz por 2 estira las dos filas.', {}],
        ['Cada lado se dobla, así que el área se multiplica por 2 · 2 = 4.', { do: 1 }, '$\\det(2A) = 2^2 \\det A$'],
        ['En 3 × 3 son tres filas: un cubo de lado doble tiene volumen 8 veces mayor.', { tr: 1, cu: 1 }, '$\\det(2A) = 2^3 \\det A$'],
        ['En general, con n filas, det(kA) = kⁿ · det A.', {}],
        ['Con k = −1 en 3 × 3 sale (−1)³ = −1: el signo cambia.', { ne: 1 }],
      ], 'Si $A$ es $n \\times n$, $\\det(kA) = k^n \\det A$: el escalar sale una vez por cada fila.'),
      xpHaz('dibujo', '$A$ es $2 \\times 2$ con $\\det A = 3$. Elige $k$ para que $\\det(kA) = 27$.', { dib: kA, v: { k: 1 }, alto: 160,
        manijas: [{ k: 'k', min: -4, max: 4, paso: 1, et: 'k' }], cumple: v => 3 * v.k * v.k === 27, sol: { k: 3 }, lee: v => `$\\det(${v.k}A) = ${v.k}^2 \\cdot 3 = ${3 * v.k * v.k}$`,
        dice: v => (3 * v.k * v.k === 27 ? 'k² · 3 = 27: el área creció 9 veces.' : v.k === 9 ? 'Ese k sirve si fuera una sola fila.' : 'Recuerda: en 2 × 2 el escalar sale al cuadrado.') },
        '$k^2 \\cdot 3 = 27$ da $k^2 = 9$: $k = 3$ o $k = -3$.')],
    ['Producto, inversa y transpuesta',
      xpMira('dibujo', 'Aplicar una matriz y luego otra **multiplica** los factores de área.', { dib: producto, v: { a: 0, b: 0, i: 0, t: 0, s: 0 }, alto: 214 }, [
        ['Empieza con el cuadrado de área 1.', {}],
        ['A estira el ancho al doble: área 2. Así que det A = 2.', { a: 1 }],
        ['Después B, con det B = 3, triplica el área que le llegue: 2 · 3 = 6.', { b: 1 }, '$\\det(BA) = \\det B \\cdot \\det A = 6$'],
        ['La inversa deshace A, así que divide el área: det(A⁻¹) = 1/det A.', { i: 1 }],
        ['La transpuesta tiene el mismo determinante. Pero el de A + B no se reparte.', { t: 1, s: 1 }],
      ], '$\\det(AB) = \\det A \\det B$, $\\det(A^{-1}) = \\tfrac{1}{\\det A}$ y $\\det A^T = \\det A$; con la suma no hay regla.'),
      xpHaz('dibujo', 'Si $\\det A = 4$, elige $\\det B$ para que $\\det(AB) = -12$.', { dib: prodB, v: { b: 1 }, alto: 170,
        manijas: [{ k: 'b', min: -6, max: 6, paso: 1, et: 'det B' }], metas: { b: -3 }, lee: v => `$\\det(AB) = 4 \\cdot ${v.b} = ${4 * v.b}$`,
        dice: v => (v.b === -3 ? 'Eso: 4 · (−3) = −12.' : v.b === -16 ? 'No se resta: se multiplica.' : 'Los determinantes se multiplican.') },
        '$4 \\cdot \\det B = -12$ da $\\det B = -3$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una foto pasa **tres veces** por una máquina que la deforma con $A = \\begin{bmatrix} 2 & 1 \\\\ 0 & a \\end{bmatrix}$. Su área debe crecer 64 veces.', { dib: copia, v: { a: 1 }, alto: 210,
        manijas: [{ k: 'a', min: 1, max: 4, paso: 1, et: 'a' }], metas: { a: 2 }, lee: v => `$\\det(A^3) = (2 \\cdot ${v.a})^3 = ${(2 * v.a) ** 3}$`,
        dice: v => (v.a === 2 ? 'det A = 4 y 4³ = 64.' : 'Cada pasada multiplica el área por det A.') },
        '$\\det(A^3) = (\\det A)^3 = (2a)^3 = 64$ da $2a = 4$, así que $a = 2$.')],
  ], 'Las propiedades del determinante salen de mirar el área: voltear, estirar, deslizar y componer.');
}
