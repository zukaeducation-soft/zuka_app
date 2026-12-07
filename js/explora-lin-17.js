// Álgebra Lineal · explicación de lin-17 «Espacios vectoriales» (spec 2026-12-07-curso-algebra-lineal). Intuición primero: las
// reglas de las flechas, luego otros objetos que las cumplen (polinomios, matrices) y un conjunto que rompe una. Los ejemplos no
// son los de los ejercicios. Piezas locales con el mismo trazo del kit LK (aquí LK aún no está cargado en todas las pruebas).
{
  const sg = n => String(n).replace('-', '−');
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  // Flecha con punta llena del color de su trazo.
  const fl = (K, x1, y1, x2, y2, cls = 'la', et = '', dx = 8, dy = -6) => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[base])
      + (et ? K.t(x2 + dx, y2 + dy, et, `s ${base === 'lg' ? 'tg' : base === 'lo' ? 'to' : base === 'lf' ? 'tf' : 'ta'}`, 'start') : '');
  };
  // Matriz con corchetes: (x, y) arriba a la izquierda; columnas de w y filas de h.
  const mat = (K, x, y, M, w = 26, h = 22) => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (X, l) => K.pl([[X + 6 * l, y], [X, y], [X, y + H], [X + 6 * l, y + H]], 'lk-cb');
    return c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), 's')).join('')).join('');
  };
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const curva = (K, P, g, cls) => {
    let h = '', t = [];
    const fin = () => { if (t.length > 1) h += K.pl(t, cls); t = []; };
    for (let i = 0; i <= 60; i++) { const x = P.x0 + (P.x1 - P.x0) * i / 60, y = g(x); if (y >= P.y0 && y <= P.y1) t.push([P.X(x), P.Y(y)]); else fin(); }
    fin();
    return h;
  };

  // 1 · las reglas de las flechas
  const P1 = caja(-4, 9, -3, 7, 40, 20, 20, 20), U = [3, 1], V = [1, 2];
  const reglas = (v, K) => {
    const O = [P1.X(0), P1.Y(0)], at = q => [P1.X(q[0]), P1.Y(q[1])], S = [4, 3];
    let h = rej(K, P1) + fl(K, ...O, ...at(U), 'lg', 'u') + fl(K, ...O, ...at(V), 'lo', 'v', -18, -4);
    h += K.f(v.s, fl(K, ...at(U), ...at(S), 'lo d') + fl(K, ...O, ...at(S), 'la gr', 'u + v', 8, 4));
    h += K.f(v.c, fl(K, ...at(V), ...at(S), 'lg d') + K.t(332, 16, 'u + v = v + u', 's ta', 'end'));
    h += K.f(v.z, K.c(...O, 5, 'fk') + K.t(O[0] - 8, O[1] + 16, '0', 's', 'end') + K.t(332, 34, 'u + 0 = u', 's tm', 'end'));
    h += K.f(v.o, fl(K, ...O, ...at([-3, -1]), 'lf', '−u', -24, 14) + K.t(332, 52, 'u + (−u) = 0', 's tf', 'end'));
    h += K.f(v.k, fl(K, ...O, ...at([8, 6]), 'la', '2(u + v)', -60, -4) + K.t(332, 70, '2(u + v) = 2u + 2v', 's ta', 'end'));
    return h;
  };
  const P1b = caja(-5, 5, -4, 4, 30, 14, 28, 26);
  const opuesto = (v, K) => { const O = [P1b.X(0), P1b.Y(0)], s = [3 + v.x, -2 + v.y];
    return rej(K, P1b) + fl(K, ...O, P1b.X(3), P1b.Y(-2), 'lg', 'v') + fl(K, ...O, P1b.X(v.x), P1b.Y(v.y), 'la gr') + K.t(332, 14, `v + w = (${sg(s[0])}, ${sg(s[1])})`, `s ${s[0] || s[1] ? 'ta' : 'to'}`, 'end'); };

  // 2 · polinomios y matrices
  const P2 = caja(-2, 3, -3, 4, 22, 22, 40, 24);
  const pp = x => x * x - 2, qq = x => 1 - x;
  const otros = (v, K) => {
    let h = rej(K, P2) + curva(K, P2, pp, 'lg gr') + K.t(22, 14, 'p(x) = x² − 2', 's tg', 'start');
    h += K.f(v.q, curva(K, P2, qq, 'lo gr') + K.t(222, 14, 'q(x) = 1 − x', 's to', 'end'));
    h += K.f(v.s, curva(K, P2, x => pp(x) + qq(x), 'la gr') + K.t(22, 214, 'p + q = x² − x − 1', 's ta', 'start'));
    h += K.f(v.e, curva(K, P2, x => 2 * pp(x), 'lf d') + K.t(22, 230, '2p = 2x² − 4', 's tf', 'start'));
    h += K.f(v.m, mat(K, 252, 18, [[1, 2], [0, -1]], 24) + K.t(292, 90, '+', 'tm') + mat(K, 252, 96, [[3, -1], [2, 2]], 24) + K.t(292, 168, '=', 'tm') + mat(K, 252, 172, [[4, 1], [2, 1]], 24));
    return h;
  };
  const P2b = caja(-2, 3, -6, 8, 30, 14, 56, 12);
  const sinCuad = (v, K) => { const c = v.c, g = x => (2 + c) * x * x + x - 3 * c;
    return rej(K, P2b) + curva(K, P2b, x => 2 * x * x + x, 'lg') + curva(K, P2b, x => x * x - 3, 'lo') + curva(K, P2b, g, 'la gr')
      + K.t(332, 14, `p + c·q = ${sg(2 + c)}x² + x ${c > 0 ? '−' : '+'} ${Math.abs(3 * c)}`, 's ta', 'end'); };

  // 3 · operaciones raras y una regla que falla
  const NX = x => 30 + x * 28;
  const raro = (v, K) => {
    let h = K.t(8, 16, 'positivos: u ⊕ v = u·v,  k ⊙ u = uᵏ', 's ta', 'start') + K.l(NX(0), 64, NX(10.5), 64, 'lm');
    for (let k = 0; k <= 10; k++) h += K.l(NX(k), 60, NX(k), 68, 'lm') + K.t(NX(k), 84, `${k}`, 's tm');
    h += K.f(v.a, K.c(NX(2), 64, 4, 'fk') + K.c(NX(5), 64, 4, 'fk') + K.ar(NX(5), 44, NX(10), 44, 'lo') + K.t(NX(10), 36, '2 ⊕ 5 = 10', 's to', 'end'));
    h += K.f(v.b, K.c(NX(1), 64, 6, 'fo') + K.t(NX(1), 100, 'el cero', 's to'));
    const P = caja(-1, 5, -1, 3, 60, 120, 30, 26), O = [P.X(0), P.Y(0)];
    h += K.f(v.c, rej(K, P) + K.t(8, 116, 'ℝ²,  k ⊙ (a, b) = (ka, 0)', 's tg', 'start') + fl(K, ...O, P.X(3), P.Y(2), 'lg', 'v'));
    h += K.f(v.d, fl(K, ...O, P.X(3), P.Y(0), 'lf gr', '1 ⊙ v', 8, 14) + K.t(332, 170, '1 ⊙ v ≠ v', 's tf', 'end'));
    return h;
  };
  const NXb = x => 30 + x * 28;
  const eleva = (v, K) => {
    let h = K.t(8, 16, 'positivos: k ⊙ u = uᵏ', 's ta', 'start') + K.l(NXb(0), 70, NXb(10.5), 70, 'lm');
    for (let k = 0; k <= 10; k++) h += K.l(NXb(k), 66, NXb(k), 74, 'lm') + K.t(NXb(k), 92, `${k}`, 's tm');
    return h + K.c(NXb(2), 70, 4, 'fk') + K.t(NXb(2), 50, 'u = 2', 's tm');
  };

  // Problema: una foto de cuatro píxeles se oscurece
  const FOTO = [[2, 5], [0, 3]];
  const foto = (v, K) => {
    const R = FOTO.map(r => r.map(a => a - v.k)), mx = Math.max(...R.flat());
    let h = mat(K, 20, 30, FOTO) + K.t(100, 60, `− ${v.k}·`, 'tm') + mat(K, 128, 30, [[1, 1], [1, 1]]) + K.t(210, 60, '=', 'tm') + mat(K, 226, 30, R);
    R.flat().forEach((a, i) => { const x = 60 + i * 66; h += K.l(x - 20, 170, x + 20, 170, 'lm') + (a > 0 ? K.r(x - 10, 170 - a * 14, 20, a * 14, 'fa', 2) : a < 0 ? K.r(x - 10, 170, 20, -a * 14, 'ff', 2) : '') + K.t(x, 254, sg(a), 's'); });
    return h + K.t(332, 18, `el más claro: ${sg(mx)}`, `s ${mx === 2 ? 'to' : 'ta'}`, 'end');
  };

  xpLec('lin-17', [
    ['Las reglas del juego',
      xpMira('dibujo', 'Las flechas del plano se suman y se estiran siguiendo unas **reglas** que nunca fallan.', { dib: reglas, v: { s: 0, c: 0, z: 0, o: 0, k: 0 }, alto: 236 }, [
        ['Dos flechas, u y v. Ya sabes sumarlas: la cola de la segunda en la punta de la primera.', { s: 1 }, '$(3, 1) + (1, 2) = (4, 3)$'],
        ['Da igual el orden: u + v y v + u llegan al mismo punto. Es la primera regla.', { c: 1 }],
        ['El vector cero no mueve nada: u más cero sigue siendo u.', { z: 1 }],
        ['Cada vector tiene su opuesto, que lo devuelve al origen: u + (−u) = 0.', { o: 1 }],
        ['El escalar estira y reparte: 2(u + v) es lo mismo que 2u + 2v.', { k: 1 }, '$2(4, 3) = (6, 2) + (2, 4) = (8, 6)$'],
        ['Son diez reglas como estas. Todo conjunto donde se cumplan se llama espacio vectorial.', {}],
      ], 'Un espacio vectorial es un conjunto con suma y escalar que cumplen las diez reglas de las flechas.'),
      xpHaz('dibujo', 'Arrastra la punta de $\\mathbf{w}$ hasta el **opuesto** de $\\mathbf{v} = (3, -2)$: el que sumado a $\\mathbf{v}$ da el cero.', { dib: opuesto, v: { x: 1, y: 1 }, alto: 236,
        manijas: [{ k: ['x', 'y'], min: [-5, -4], max: [5, 4], paso: 1, en: v => [P1b.X(v.x), P1b.Y(v.y)], de: (x, y) => [(x - 30) / 28 - 5, 4 - (y - 14) / 26] }],
        metas: { x: -3, y: 2 }, lee: v => `$\\mathbf{v} + \\mathbf{w} = (${3 + v.x}, ${-2 + v.y})$`,
        dice: v => (v.x === -3 && v.y === 2 ? 'v + w = 0: w es el opuesto de v.' : 'v + w todavía no es el cero: vuelve hasta el origen.') },
        'El opuesto de $(3, -2)$ es $(-3, 2)$: apunta al lado contrario con el mismo largo.')],
    ['Otros vectores',
      xpMira('dibujo', 'Las reglas no son solo de flechas: **polinomios** y **matrices** también las cumplen.', { dib: otros, v: { q: 0, s: 0, e: 0, m: 0 }, alto: 240 }, [
        ['El polinomio p(x) = x² − 2 también es un vector. Se dibuja como una curva.', {}],
        ['Otro, q(x) = 1 − x. Sumarlos es sumar sus alturas en cada x.', { q: 1 }],
        ['La suma p + q = x² − x − 1 sale de sumar coeficiente con coeficiente.', { s: 1 }, '$(1, 0, -2) + (0, -1, 1) = (1, -1, -1)$'],
        ['Escalar también: 2p dobla todas las alturas, y sus coeficientes se doblan.', { e: 1 }, '$2(1, 0, -2) = (2, 0, -4)$'],
        ['Con las matrices pasa igual: se suman y se escalan casilla por casilla.', { m: 1 }],
        ['Por eso los polinomios P₂ y las matrices 2×2 son espacios vectoriales.', {}],
      ], 'Polinomios, matrices y funciones se suman y escalan con las mismas reglas: también son vectores.'),
      xpHaz('dibujo', 'Con $p = 2x^2 + x$ y $q = x^2 - 3$, elige $c$ para que $p + cq$ **no tenga** término en $x^2$.', { dib: sinCuad, v: { c: 1 }, alto: 236,
        manijas: [{ k: 'c', min: -4, max: 4, paso: 1, et: 'c' }], metas: { c: -2 },
        lee: v => `$p + (${v.c})q = ${2 + v.c}x^2 + x ${v.c > 0 ? '-' : '+'} ${Math.abs(3 * v.c)}$`,
        dice: v => (v.c === -2 ? 'El x² se canceló: queda una recta.' : 'Todavía queda término en x²: la curva sigue doblada.') },
        'El coeficiente de $x^2$ es $2 + c$, que vale cero con $c = -2$: queda $x + 6$.')],
    ['Cuando una regla falla',
      xpMira('dibujo', 'Las operaciones pueden ser **otras**. A veces las reglas se cumplen igual; a veces no.', { dib: raro, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 228 }, [
        ['En los positivos, «sumar» puede ser multiplicar: 2 ⊕ 5 = 10.', { a: 1 }],
        ['Ahí el cero es el 1, porque 5 ⊕ 1 = 5. El 0 de siempre ni está en el conjunto.', { b: 1 }],
        ['El escalar es elevar: 2 ⊙ 2 = 2² = 4. Con esas operaciones se cumplen las diez reglas.', {}, '$2 \\odot 2 = 2^2 = 4$'],
        ['Otro caso: ℝ² con k ⊙ (a, b) = (ka, 0). ¿Qué le hace el 1 a v = (3, 2)?', { c: 1 }],
        ['1 ⊙ v = (3, 0), que no es v. La regla 1·v = v falla: eso ya no es espacio.', { d: 1 }, '$1 \\odot (3, 2) = (3, 0) \\neq (3, 2)$'],
        ['Basta un contraejemplo, un solo vector, para que una regla falle.', {}],
      ], 'El cero de un espacio puede ser otro número; y un solo contraejemplo tumba una regla.'),
      xpHaz('dibujo', 'En los positivos con $u \\oplus v = uv$ y $k \\odot u = u^k$, arrastra el punto hasta $3 \\odot 2$.', { dib: eleva, v: { z: 6 }, alto: 120,
        manijas: [{ k: 'z', min: 1, max: 10, paso: 1, rot: () => '?', en: v => [NXb(v.z), 70], de: x => (x - 30) / 28 }],
        metas: { z: 8 }, lee: v => `$3 \\odot 2 = 2^3$; tu punto: $${v.z}$`,
        dice: v => (v.z === 8 ? 'Justo: 2³ = 8.' : v.z === 6 ? 'Eso sería 3 · 2: aquí el escalar eleva.' : 'Todavía no: el escalar 3 eleva al cubo.') },
        '$3 \\odot 2 = 2^3 = 8$: el escalar se vuelve exponente.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una foto de 2×2 píxeles se oscurece restando $k$ veces la máscara de unos. ¿Qué $k$ deja el píxel **más claro** en 2?', { dib: foto, v: { k: 0 }, alto: 260,
        manijas: [{ k: 'k', min: 0, max: 5, paso: 1, et: 'k' }], metas: { k: 3 },
        lee: v => `$A - ${v.k}M$: el más claro queda en $${5 - v.k}$`,
        dice: v => (v.k === 3 ? 'El píxel de 5 bajó a 2.' : v.k < 3 ? 'Todavía está muy claro: resta más.' : 'Te pasaste: quedó más oscuro que 2.') },
        'El más claro vale 5 y cada resta le quita 1: $5 - k = 2$ da $k = 3$. Restar la máscara es restar un vector de cuatro componentes.')],
  ], 'Todo lo que se suma y se escala con las diez reglas es un espacio vectorial: flechas, polinomios, matrices o señales.');
}
