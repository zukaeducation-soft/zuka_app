// Álgebra Lineal · explicación de lin-24 «Transformaciones lineales» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: una transformación lineal respeta la suma y el escalar, deja quieto el origen y queda decidida por lo que le
// hace a la base. Los ejemplos no son los de los ejercicios. Dibuja con piezas propias, iguales a las del kit LK.
{
  const sg = n => String(n).replace(/-/g, '−');
  const r2 = x => Math.round(x * 100) / 100;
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
  const malla = (K, P, M, n = 8) => {
    const im = ([x, y]) => [P.X(M[0][0] * x + M[0][1] * y), P.Y(M[1][0] * x + M[1][1] * y)];
    let h = '<g opacity="0.45">';
    for (let k = -n; k <= n; k++) { const a = im([k, -n]), b = im([k, n]), c = im([-n, k]), d = im([n, k]); h += K.l(a[0], a[1], b[0], b[1], 'la') + K.l(c[0], c[1], d[0], d[1], 'la'); }
    return `${h}</g>`;
  };
  const vt = v => `(${v.map(x => sg(r2(x))).join(', ')})`;
  const asa = (P, mn, mx) => [{ k: ['x', 'y'], min: mn, max: mx, paso: 1, en: v => [P.X(v.x), P.Y(v.y)], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] }];

  // 1 · dos reglas: T(x, y) = (2x, x + y); u = (1, 1), v = (1, −1)
  const PL = pl({ x0: -1, x1: 5, y0: -2, y1: 4 }, 30, 120, 22), PR = pl({ x0: -1, x1: 5, y0: -2, y1: 4 }, 200, 120, 22);
  const A1 = [[2, 0], [1, 1]], u1 = [1, 1], v1 = [1, -1];
  const reglas = (v, K) => {
    const ku = u1.map(c => c * v.k), s = [ku[0] + v1[0], ku[1] + v1[1]], Tu = mulv(A1, ku), Tv = mulv(A1, v1), Ts = mulv(A1, s);
    let h = rej(K, PL) + rej(K, PR) + K.t(85, 18, 'antes', 's tm') + K.t(255, 18, 'después de T', 's tm');
    h += flP(K, PL, [0, 0], ku, 'la gr', 'u') + flP(K, PL, [0, 0], v1, 'lg gr', 'v');
    h += K.f(v.s, flP(K, PL, [0, 0], s, 'lo gr', 'u+v') + K.pl([[PL.X(ku[0]), PL.Y(ku[1])], [PL.X(s[0]), PL.Y(s[1])], [PL.X(v1[0]), PL.Y(v1[1])]], 'lm d'));
    h += K.f(v.t, flP(K, PR, [0, 0], Tu, 'la gr', 'T(u)') + flP(K, PR, [0, 0], Tv, 'lg gr', 'T(v)'));
    h += K.f(v.s * v.t, flP(K, PR, [0, 0], Ts, 'lo gr') + K.pl([[PR.X(Tu[0]), PR.Y(Tu[1])], [PR.X(Ts[0]), PR.Y(Ts[1])], [PR.X(Tv[0]), PR.Y(Tv[1])]], 'lm d'));
    return h + K.f(v.q, K.t(170, 194, `T(u + v) = ${vt(Ts)} = T(u) + T(v)`, 's to'));
  };
  const B1 = [[1, 1], [0, 2]], Tu2 = mulv(B1, [1, 0]), Tv2 = mulv(B1, [1, 1]);
  const sumaHaz = (v, K) => rej(K, PL) + rej(K, PR) + K.t(85, 18, 'u y v', 's tm') + K.t(255, 18, 'sus imágenes', 's tm')
    + flP(K, PL, [0, 0], [1, 0], 'la gr', 'u') + flP(K, PL, [0, 0], [1, 1], 'lg gr', 'v') + flP(K, PL, [0, 0], [2, 1], 'lo gr d', 'u+v')
    + flP(K, PR, [0, 0], Tu2, 'la gr', 'T(u)') + flP(K, PR, [0, 0], Tv2, 'lg gr', 'T(v)') + flP(K, PR, [0, 0], [v.x, v.y], 'lo gr');

  // 2 · lo que no es lineal: correr todo el plano
  const P2 = pl({ x0: -4, x1: 6, y0: -2, y1: 4 }, 120, 130, 20);
  const PUN = []; for (let x = -1; x <= 1; x++) for (let y = 0; y <= 2; y++) PUN.push([x, y]);
  const corre = (v, K) => {
    const b = [r2(v.c), r2(v.c / 2)];
    let h = rej(K, P2) + PUN.map(([x, y]) => K.c(P2.X(x + b[0]), P2.Y(y + b[1]), 4, 'fA')).join('');
    h += `<circle class="xl lo d" cx="${P2.X(0)}" cy="${P2.Y(0)}" r="8"/>` + K.c(P2.X(b[0]), P2.Y(b[1]), 5, 'fO') + K.t(12, 22, `S(x) = x + ${vt(b)}`, 's ta', 'start');
    h += K.f(v.f, flP(K, P2, [0, 0], b, 'lo gr', 'b') + K.t(332, 22, 'S(u+v) ≠ S(u) + S(v)', 's tf', 'end'));
    return h + K.t(332, 182, `S(0) = ${vt(b)}`, `s ${b[0] || b[1] ? 'tf' : 'to'}`, 'end');
  };
  const B2 = [[2, 1], [0, 1]];
  const origen = (v, K) => {
    const c = Math.round(v.c);
    let h = rej(K, P2) + PUN.map(([x, y]) => { const q = mulv(B2, [x, y]); return K.c(P2.X(q[0]), P2.Y(q[1] + c), 4, 'fA'); }).join('');
    return h + `<circle class="xl lo d" cx="${P2.X(0)}" cy="${P2.Y(0)}" r="8"/>` + K.c(P2.X(0), P2.Y(c), 5, c ? 'fF' : 'fO') + K.t(12, 22, `T(x, y) = (2x + y, y ${c < 0 ? '−' : '+'} ${Math.abs(c)})`, 's ta', 'start');
  };

  // 3 · la base decide todo: T(e₁) = (1, 2), T(e₂) = (−1, 1)
  const P3 = pl({ x0: -4, x1: 4, y0: -2, y1: 6 }, 170, 170, 20);
  const M3 = [[1, -1], [2, 1]];
  const base = (v, K) => {
    const M = [[1 + (M3[0][0] - 1) * v.t, M3[0][1] * v.t], [M3[1][0] * v.t, 1 + (M3[1][1] - 1) * v.t]], e1 = mulv(M, [1, 0]), e2 = mulv(M, [0, 1]), q = mulv(M, [2, 1]);
    let h = rej(K, P3) + caja('xl24c', P3, malla(K, P3, M)) + flP(K, P3, [0, 0], e1, 'la gr', 'T(e₁)') + flP(K, P3, [0, 0], e2, 'lg gr', 'T(e₂)');
    h += K.f(v.p, K.c(P3.X(q[0]), P3.Y(q[1]), 6, 'fO') + K.t(P3.X(q[0]) + 10, P3.Y(q[1]) + 4, v.t > 0.5 ? 'T(2, 1)' : '(2, 1)', 's to', 'start'));
    h += K.f(v.c, K.pl([[P3.X(0), P3.Y(0)], [P3.X(2 * e1[0]), P3.Y(2 * e1[1])], [P3.X(q[0]), P3.Y(q[1])]], 'lo d'));
    return h + K.t(12, 22, `T(e₁) = ${vt(e1)}`, 's tm', 'start') + K.t(12, 40, `T(e₂) = ${vt(e2)}`, 's tm', 'start');
  };
  const M3b = [[2, 0], [1, 1]];
  const baseHaz = (v, K) => rej(K, P3) + caja('xl24d', P3, malla(K, P3, M3b)) + flP(K, P3, [0, 0], [2, 1], 'la gr', 'T(e₁)') + flP(K, P3, [0, 0], [0, 1], 'lg gr', 'T(e₂)')
    + K.c(P3.X(v.x), P3.Y(v.y), 6, 'fO') + K.t(12, 22, 'T(1, 2) = ?', 's tm', 'start');

  // Problema: un programa que inclina letras
  const P4 = pl({ x0: -2, x1: 6, y0: -1, y1: 4 }, 90, 150, 26);
  const M4 = [[1, 1], [0, 1]];
  const inclina = (v, K) => {
    const cuad = [[0, 0], [2, 0], [2, 3], [0, 3]];
    return rej(K, P4) + K.pl([...cuad, cuad[0]].map(([x, y]) => [P4.X(x), P4.Y(y)]), 'lm d') + K.p(cuad.map(q => mulv(M4, q)).map(([x, y]) => [P4.X(x), P4.Y(y)]), 'fh')
      + K.c(P4.X(2), P4.Y(3), 5, 'fA') + K.t(P4.X(2) - 8, P4.Y(3) - 6, '(2, 3)', 's ta', 'end') + K.c(P4.X(v.x), P4.Y(v.y), 6, 'fO');
  };

  xpLec('lin-24', [
    ['Dos reglas',
      xpMira('dibujo', 'Una transformación manda cada flecha del plano a otra. Mira qué pasa con una suma.', { dib: reglas, v: { t: 0, s: 0, q: 0, k: 1 }, alto: 204 }, [
        ['T toma cada flecha del plano de la izquierda y la manda a otra flecha en el de la derecha.', { t: 1 }],
        ['A la izquierda, u + v es la diagonal del paralelogramo que arman u y v.', { s: 1 }],
        ['Su imagen T(u + v) cae justo en la diagonal de T(u) y T(v): T respeta la suma.', { q: 1 }, '$T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$'],
        ['Con un escalar pasa lo mismo: si u se estira al doble, T(u) también.', { k: 2, s: 0, q: 0 }, '$T(c\\,\\mathbf{u}) = c\\,T(\\mathbf{u})$'],
        ['Esas dos reglas juntas son lo que quiere decir que T es lineal.', { k: 1 }],
      ], 'Lineal = respeta la suma y el escalar: $T(c\\mathbf{u} + d\\mathbf{v}) = cT(\\mathbf{u}) + dT(\\mathbf{v})$.'),
      xpHaz('dibujo', 'Con $T(x, y) = (x + y,\\; 2y)$, $\\mathbf{u} = (1, 0)$ y $\\mathbf{v} = (1, 1)$, arrastra la flecha naranja a **$T(\\mathbf{u}) + T(\\mathbf{v})$**.', { dib: sumaHaz, v: { x: 1, y: 3 }, alto: 204,
        manijas: asa(PR, [-1, -2], [5, 4]), cumple: v => v.x === Tu2[0] + Tv2[0] && v.y === Tu2[1] + Tv2[1], sol: { x: 3, y: 2 },
        lee: v => `Tu punto: $(${v.x}, ${v.y})$; $T(\\mathbf{u}) + T(\\mathbf{v}) = (1, 0) + (2, 2)$`,
        dice: v => (v.x === 3 && v.y === 2 ? 'Es la diagonal de T(u) y T(v): la suma de las imágenes.' : 'Busca la punta del paralelogramo que arman T(u) y T(v).') },
        '$T(\\mathbf{u}) + T(\\mathbf{v}) = (1, 0) + (2, 2) = (3, 2)$, y en efecto $T(2, 1) = (3, 2)$.')],
    ['Lo que no es lineal',
      xpMira('dibujo', 'Correr todo el plano un paso parece la transformación más sencilla. ¿Es lineal?', { dib: corre, v: { c: 0, f: 0 }, alto: 196 }, [
        ['Correr el plano es sumar el mismo vector b a cada punto: S(x) = x + b.', { c: 0 }],
        ['Pero así el origen se mueve: S(0) = b, que no es el vector cero.', { c: 2 }, '$S(\\mathbf{0}) = \\mathbf{b} \\neq \\mathbf{0}$'],
        ['Y la suma falla: S(u + v) suma una b, pero S(u) + S(v) suma dos.', { f: 1 }],
        ['Toda transformación lineal deja quieto el origen, porque T(0) = T(0·v) = 0·T(v).', { c: 0, f: 0 }, '$T(\\mathbf{0}) = \\mathbf{0}$'],
        ['Por eso es la primera prueba: si T(0) no es 0, T no es lineal.', {}],
      ], 'Si $T(\\mathbf{0}) \\neq \\mathbf{0}$, $T$ no es lineal: correr el plano no lo es.'),
      xpHaz('dibujo', '$T(x, y) = (2x + y,\\; y + c)$. Mueve $c$ hasta que el origen **quede quieto**, la primera condición para que $T$ sea lineal.', { dib: origen, v: { c: 2 }, metas: { c: 0 }, alto: 274,
        manijas: [{ k: 'c', min: -3, max: 3, paso: 1, et: 'c' }],
        lee: v => `$T(0, 0) = (0, ${sg(v.c)})$`,
        dice: v => (v.c === 0 ? 'T(0) = 0: el origen se queda quieto.' : 'El origen todavía se mueve.') },
        'Con $c = 0$, $T(0, 0) = (0, 0)$ y $T(x, y) = (2x + y,\\; y)$ es una matriz por $(x, y)$: lineal.')],
    ['La base decide todo',
      xpMira('dibujo', 'Si sabemos a dónde van $\\mathbf{e}_1$ y $\\mathbf{e}_2$, ¿sabemos a dónde va todo?', { dib: base, v: { t: 0, p: 0, c: 0 }, alto: 214 }, [
        ['El punto (2, 1) es dos pasos de e₁ y un paso de e₂.', { p: 1 }],
        ['Ahora aplica T: e₁ va a (1, 2), e₂ va a (−1, 1) y la rejilla entera se deforma con ellas.', { t: 1 }],
        ['El punto sigue siendo dos pasos y un paso, pero ahora de T(e₁) y de T(e₂).', { c: 1 }, '$T(2, 1) = 2T(\\mathbf{e}_1) + T(\\mathbf{e}_2) = (1, 5)$'],
        ['Así pasa con cualquier punto: T(x, y) = x·T(e₁) + y·T(e₂).', {}],
        ['Basta saber lo que T le hace a una base para saber lo que le hace a todo.', {}],
      ], 'Una transformación lineal queda decidida por las imágenes de una base.'),
      xpHaz('dibujo', '$T$ manda $\\mathbf{e}_1$ a $(2, 1)$ y $\\mathbf{e}_2$ a $(0, 1)$. Arrastra el punto a **$T(1, 2)$**.', { dib: baseHaz, v: { x: 0, y: 0 }, alto: 214,
        manijas: asa(P3, [-4, -2], [4, 6]), cumple: v => v.x === 2 && v.y === 3, sol: { x: 2, y: 3 },
        lee: v => `Tu punto: $(${v.x}, ${v.y})$`,
        dice: v => (v.x === 2 && v.y === 3 ? 'Un paso de T(e₁) y dos de T(e₂): (2, 3).' : 'Da un paso de T(e₁) y dos de T(e₂).') },
        '$T(1, 2) = 1\\cdot(2, 1) + 2\\cdot(0, 1) = (2, 3)$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un programa inclina las letras con una transformación lineal: $T(1, 0) = (1, 0)$ y $T(0, 1) = (1, 1)$. Arrastra el punto a donde va la **esquina $(2, 3)$**.', { dib: inclina, v: { x: 0, y: 0 }, alto: 180,
        manijas: asa(P4, [-2, -1], [6, 4]), cumple: v => v.x === 5 && v.y === 3, sol: { x: 5, y: 3 },
        lee: v => `Tu punto: $(${v.x}, ${v.y})$; $T(2, 3) = 2(1, 0) + 3(1, 1)$`,
        dice: v => (v.x === 5 && v.y === 3 ? 'La esquina inclinada: (5, 3).' : 'Dos veces T(1, 0) más tres veces T(0, 1).') },
        '$T(2, 3) = 2(1, 0) + 3(1, 1) = (5, 3)$: la altura se conserva y la esquina se corre 3 a la derecha.')],
  ], 'Una transformación lineal respeta sumas y escalares, deja quieto el origen y queda decidida por lo que le hace a una base.');
}
