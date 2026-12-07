// Álgebra Lineal · explicación de lin-37 «Formas cuadráticas y cónicas» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: una forma cuadrática es xᵀAx con A simétrica; girando a los ejes propios el término cruzado desaparece y los signos de
// los valores propios dicen qué curva es. Los ejemplos no son los de los ejercicios. Piezas locales con el mismo trazo del kit LK
// (las explicaciones no cargan lin-kit.js).
{
  const sg = n => String(n).replace('-', '−');
  const r2 = x => sg(Math.round(x * 100) / 100 + 0), n2 = x => String(Math.round(x * 100) / 100 + 0);
  const D = Math.PI / 180;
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
  const qf = (A, d) => A[0][0] * d[0] * d[0] + 2 * A[0][1] * d[0] * d[1] + A[1][1] * d[1] * d[1];
  // La curva xᵀAx = c (c > 0) en coordenadas polares: r = √(c / q(θ)) donde q(θ) > 0; se corta al salir del recuadro.
  const nivel = (K, P, A, c, cls) => {
    let h = '', t = [];
    const fin = () => { if (t.length > 1) h += K.pl(t, cls); t = []; };
    for (let i = 0; i <= 360; i++) {
      const d = [Math.cos(i * D), Math.sin(i * D)], q = qf(A, d);
      if (q < 1e-6) { fin(); continue; }
      const rho = Math.sqrt(c / q), x = rho * d[0], y = rho * d[1];
      if (x < P.x0 || x > P.x1 || y < P.y0 || y > P.y1) { fin(); continue; }
      t.push([P.X(x), P.Y(y)]);
    }
    fin();
    return h;
  };
  const mat = (K, cx, y, M, lab = 'A =', dx = 34) => {
    const l = cx - dx - 2, rr = cx + dx + 2, t = y - 14, b = y + 26;
    return (lab ? K.t(l - 6, y + 10, lab, 's ta', 'end') : '') + K.pl([[l + 5, t], [l, t], [l, b], [l + 5, b]], 'lm') + K.pl([[rr - 5, t], [rr, t], [rr, b], [rr - 5, b]], 'lm')
      + M.map((f, i) => f.map((x, j) => K.t(cx + (j - 0.5) * dx, y + i * 20, sg(x), 's ta')).join('')).join('');
  };
  const eje = (K, P, d, L, cls) => K.l(P.X(-L * d[0]), P.Y(-L * d[1]), P.X(L * d[0]), P.Y(L * d[1]), cls);
  const termino = (k, s) => (k === 0 ? '' : ` ${k < 0 ? '−' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}${s}`);
  const angulo = (P, rho, max, mod) => ({ k: 'a', min: 0, max, paso: 15, rot: v => `${v.a}°`, en: v => [P.X(rho * Math.cos(v.a * D)), P.Y(rho * Math.sin(v.a * D))],
    de: (x, y) => ((Math.atan2(P.Y(0) - y, x - P.X(0)) / D) % mod + mod) % mod });

  // 1 · de la forma a la matriz
  const A1 = [[3, -2], [-2, 6]], PN = caja(-3, 3, -3, 3, 196, 60, 22, 22);
  const forma = (v, K) => {
    let h = K.t(40, 30, 'q =', 'ta', 'start') + K.t(96, 30, '3x²', 'to') + K.t(170, 30, '− 4xy', 'tf') + K.t(244, 30, '+ 6y²', 'tg');
    h += K.t(34, 128, 'A =', 's ta', 'end') + K.pl([[45, 76], [40, 76], [40, 156], [45, 156]], 'lm') + K.pl([[155, 76], [160, 76], [160, 156], [155, 156]], 'lm');
    h += K.f(v.a, K.t(70, 106, '3', 'to') + fl(K, 96, 38, 74, 86, 'lo'));
    h += K.f(v.c, K.t(130, 150, '6', 'tg') + fl(K, 236, 38, 138, 130, 'lg'));
    h += K.f(v.b, K.t(130, 106, '−2', 'tf') + K.t(70, 150, '−2', 'tf') + fl(K, 170, 38, 128, 86, 'lf') + fl(K, 164, 38, 80, 130, 'lf'));
    h += K.f(v.x, K.t(100, 190, 'q = xᵀ A x', 'ta'));
    h += K.f(v.n, rej(K, PN) + nivel(K, PN, A1, 14, 'la gr') + K.t(262, 210, 'q = 14', 's ta'));
    return h;
  };
  const PM = caja(-3.5, 3.5, -3.5, 3.5, 186, 14, 20, 20);
  const reparte = (v, K) => {
    const A = [[2, v.m], [v.m, 2]];
    return mat(K, 90, 46, A) + K.t(16, 120, `2x²${termino(2 * v.m, 'xy')} + 2y²`, `s ${v.m === 3 ? 'to' : 'ta'}`, 'start')
      + K.t(16, 146, 'meta: 2x² + 6xy + 2y²', 's tm', 'start') + rej(K, PM) + nivel(K, PM, A, 8, 'la gr') + K.t(256, 170, 'q = 8', 's tm');
  };

  // 2 · girar hasta los ejes principales
  const PG = caja(-3.5, 3.5, -3.5, 3.5, 14, 14, 28, 28), fi = Math.atan2(1, 2);
  const gira = (v, K) => {
    const f = fi * v.g, d1 = [Math.cos(f), Math.sin(f)], d2 = [Math.sin(f), -Math.cos(f)];
    let h = rej(K, PG) + nivel(K, PG, A1, 14, 'la gr') + eje(K, PG, d1, 3.3, 'lo') + eje(K, PG, d2, 3.3, 'lg')
      + K.t(PG.X(3.3 * d1[0]) - 4, PG.Y(3.3 * d1[1]) - 6, 'y₁', 's to', 'end') + K.t(PG.X(3.3 * d2[0]) + 8, PG.Y(3.3 * d2[1]), 'y₂', 's tg', 'start');
    h += K.f(v.g, K.t(220, 40, 'y₁ sobre (2, 1)', 's to', 'start') + K.t(220, 60, 'y₂ sobre (1, −2)', 's tg', 'start'));
    h += K.f(v.e, K.t(220, 100, '2y₁² + 7y₂² = 14', 's ta', 'start'));
    const s1 = Math.sqrt(7), s2 = Math.sqrt(2), e1 = [2 / Math.sqrt(5), 1 / Math.sqrt(5)], e2 = [1 / Math.sqrt(5), -2 / Math.sqrt(5)];
    h += K.f(v.s, K.c(PG.X(s1 * e1[0]), PG.Y(s1 * e1[1]), 4, 'fO') + K.c(PG.X(s2 * e2[0]), PG.Y(s2 * e2[1]), 4, 'fG')
      + K.t(220, 130, 'semiejes:', 's tm', 'start') + K.t(220, 150, '√7 ≈ 2.65 sobre y₁', 's to', 'start') + K.t(220, 170, '√2 ≈ 1.41 sobre y₂', 's tg', 'start'));
    return h;
  };
  const A2 = [[3, -1], [-1, 3]], PR = caja(-3, 3, -3, 3, 14, 14, 30, 30);
  const enGiro = (A, a) => { const e1 = [Math.cos(a * D), Math.sin(a * D)], e2 = [-e1[1], e1[0]];
    return [qf(A, e1), 2 * (e1[0] * (A[0][0] * e2[0] + A[0][1] * e2[1]) + e1[1] * (A[1][0] * e2[0] + A[1][1] * e2[1])), qf(A, e2), e1, e2]; };
  const rota = (v, K) => {
    const [a, b, c, e1, e2] = enGiro(A2, v.a), sin = Math.abs(b) < 1e-9;
    return rej(K, PR) + nivel(K, PR, A2, 8, 'la gr') + eje(K, PR, e1, 2.9, 'lo') + eje(K, PR, e2, 2.9, 'lg')
      + K.t(PR.X(2.9 * e2[0]) + 6, PR.Y(2.9 * e2[1]) + 4, 'y₂', 's tg', 'start')
      + K.t(204, 40, 'en los ejes girados:', 's tm', 'start') + K.t(204, 66, `${r2(a)} y₁²`, 's to', 'start')
      + K.t(204, 90, `${r2(b)} y₁y₂, el cruzado`, `s ${sin ? 'to' : 'tf'}`, 'start') + K.t(204, 114, `${r2(c)} y₂²`, 's tg', 'start') + K.t(204, 140, '= 8', 's ta', 'start');
  };

  // 3 · los signos de los valores propios
  const TIPOS = [[[[2, 1], [1, 2]], 'λ: 3 y 1', 'elipse', 'definida', 'a'], [[[1, 2], [2, 1]], 'λ: 3 y −1', 'hipérbola', 'indefinida', 'b'], [[[1, 1], [1, 1]], 'λ: 2 y 0', 'dos rectas', 'semidefinida', 'c']];
  const tipos = (v, K) => TIPOS.map(([A, l, n, d, k], i) => {
    const P = caja(-3, 3, -3, 3, 10 + 109 * i, 52, 17, 17), cx = 61 + 109 * i;
    return rej(K, P) + K.f(v[k], nivel(K, P, A, 3, 'la gr') + K.t(cx, 30, l, 's ta') + K.t(cx, 176, n, 's to') + K.t(cx, 196, d, 's tm'));
  }).join('') + K.f(v.d, K.t(170, 218, 'det A = λ₁ λ₂', 's ta'));
  const PK = caja(-3.5, 3.5, -3.5, 3.5, 16, 12, 24, 24);
  const clase = (l1, l2) => (l1 > 0 && l2 > 0 ? 'elipse' : l1 * l2 < 0 ? 'hipérbola' : l1 === 0 || l2 === 0 ? (l1 + l2 > 0 ? 'dos rectas' : 'ningún punto') : 'ningún punto');
  const signos = (v, K) => {
    const A = [[1, v.k], [v.k, 1]], l1 = 1 + v.k, l2 = 1 - v.k;
    return rej(K, PK) + nivel(K, PK, A, 3, 'la gr') + K.t(198, 36, `q = x²${termino(2 * v.k, 'xy')} + y²`, 's ta', 'start')
      + K.t(198, 70, `λ₁ = ${sg(l1)}`, 's to', 'start') + K.t(198, 92, `λ₂ = ${sg(l2)}`, 's tg', 'start') + K.t(198, 126, `q = 3: ${clase(l1, l2)}`, 's tm', 'start');
  };

  // Problema: la energía de un resorte doble
  const AE = [[3, 1], [1, 3]], PE = caja(-2.5, 2.5, -2.5, 2.5, 14, 14, 38, 38);
  const energia = (v, K) => {
    const u = [Math.cos(v.a * D), Math.sin(v.a * D)], E = qf(AE, u);
    return rej(K, PE) + K.pl(Array.from({ length: 73 }, (_, i) => [PE.X(Math.cos(i * 5 * D)), PE.Y(Math.sin(i * 5 * D))]), 'lm')
      + fl(K, PE.X(0), PE.Y(0), PE.X(u[0]), PE.Y(u[1]), 'la') + K.t(214, 40, 'E = 3x² + 2xy + 3y²', 's ta', 'start')
      + K.t(214, 90, `E(u) = ${r2(E)}`, 's to', 'start') + K.r(214, 100, E * 24, 14, 'fo', 3) + K.t(214, 140, `u a ${v.a}°`, 's ta', 'start');
  };
  const Eu = a => qf(AE, [Math.cos(a * D), Math.sin(a * D)]);

  xpLec('lin-37', [
    ['Una forma, una matriz',
      xpMira('dibujo', 'Una **forma cuadrática** solo tiene términos de grado dos, y cabe entera en una matriz simétrica.', { dib: forma, v: { a: 0, b: 0, c: 0, x: 0, n: 0 }, alto: 226 }, [
        ['Una forma cuadrática solo tiene términos de grado dos: x², xy e y².', {}],
        ['El coeficiente de x² va arriba a la izquierda y el de y², abajo a la derecha.', { a: 1, c: 1 }],
        ['El de xy se parte por la mitad: −2 y −2, uno a cada lado. Así la matriz queda simétrica.', { b: 1 }],
        ['Con esa matriz, q se escribe xᵀAx: un vector, una matriz y el mismo vector.', { x: 1 }, '$q = \\mathbf x^{\\mathsf T} A\\,\\mathbf x$'],
        ['Los puntos con q = 14 forman una curva: aquí, una elipse inclinada.', { n: 1 }],
      ], 'Toda forma cuadrática es xᵀAx con A simétrica: la diagonal lleva x² e y², y el término xy se reparte en dos mitades.'),
      xpHaz('dibujo', 'Desliza el número de las dos casillas de fuera para que la matriz sea la de $q = 2x^2 + 6xy + 2y^2$.', {
        dib: reparte, v: { m: 6 }, alto: 236, manijas: [{ k: 'm', min: -3, max: 6, paso: 1, et: 'casillas de fuera' }], metas: { m: 3 },
        lee: v => `$2x^2 ${v.m < 0 ? '-' : '+'} ${Math.abs(2 * v.m)}xy + 2y^2$`,
        dice: v => (v.m === 3 ? 'Las dos mitades suman 6xy: es la matriz de q.' : v.m === 6 ? 'Así el término cruzado sale 12xy: el 6 se contó dos veces.' : `Con ${sg(v.m)} en cada casilla sale ${sg(2 * v.m)}xy.`) },
        'Cada casilla de fuera lleva la mitad del coeficiente de $xy$: $3 + 3 = 6$.')],
    ['Girar hasta los ejes principales',
      xpMira('dibujo', 'El término $xy$ inclina la curva. Si se miden las cosas sobre los **ejes propios**, desaparece.', { dib: gira, v: { g: 0, e: 0, s: 0 }, alto: 226 }, [
        ['La curva 3x² − 4xy + 6y² = 14 está inclinada por culpa del término xy.', {}],
        ['Gira los ejes hasta los vectores propios de A: (2, 1) y (1, −2).', { g: 1 }],
        ['En esos ejes nuevos, y₁ e y₂, el término cruzado desaparece. Los coeficientes son los valores propios.', { e: 1 }, '$2y_1^2 + 7y_2^2 = 14$'],
        ['Dividiendo entre 14 se leen los semiejes: raíz de 7 sobre y₁ y raíz de 2 sobre y₂.', { s: 1 }],
        ['Girar no cambia la forma de la curva, solo cómo se escribe.', {}],
      ], 'Con x = Qy la forma pasa a λ₁y₁² + λ₂y₂²: los ejes principales son los vectores propios.'),
      xpHaz('dibujo', 'Gira el eje $y_1$ de la curva $3x^2 - 2xy + 3y^2 = 8$ hasta que en los ejes girados **no quede término cruzado**.', {
        dib: rota, v: { a: 0 }, alto: 210, manijas: [angulo(PR, 2.6, 165, 180)], cumple: v => v.a === 45 || v.a === 135, sol: { a: 45 },
        lee: v => { const [a, b, c] = enGiro(A2, v.a); return `$${n2(a)}\\,y_1^2 + (${n2(b)})\\,y_1y_2 + ${n2(c)}\\,y_2^2 = 8$`; },
        dice: v => (v.a === 45 ? 'Sin término cruzado: 2y₁² + 4y₂² = 8.' : v.a === 135 ? 'Sin término cruzado: 4y₁² + 2y₂² = 8.' : 'Todavía queda término cruzado.') },
        'A $45°$ los ejes son los vectores propios $(1, 1)$ y $(-1, 1)$: la curva es $2y_1^2 + 4y_2^2 = 8$, una elipse.')],
    ['Clasificar por los valores propios',
      xpMira('dibujo', 'Sin dibujar nada, los **signos** de los valores propios dicen qué curva es $\\mathbf x^{\\mathsf T}A\\mathbf x = c$.', { dib: tipos, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 224 }, [
        ['Los valores propios dicen qué curva es xᵀAx = c, con c positivo, sin dibujarla.', {}],
        ['Si los dos son positivos, la curva es una elipse: la forma es definida positiva.', { a: 1 }],
        ['Si tienen signos opuestos, es una hipérbola: la forma es indefinida.', { b: 1 }],
        ['Si uno es cero, quedan dos rectas paralelas: la forma es semidefinida.', { c: 1 }],
        ['Y como el producto de los valores propios es el determinante, a veces basta det A.', { d: 1 }, '$\\det A = \\lambda_1\\lambda_2$'],
      ], 'Valores propios positivos: elipse. Signos opuestos: hipérbola. Uno cero: dos rectas paralelas.'),
      xpHaz('dibujo', 'Elige $k$ para que la forma $x^2 + 2kxy + y^2$ tenga valores propios $3$ y $-1$.', {
        dib: signos, v: { k: 0 }, alto: 236, manijas: [{ k: 'k', min: -3, max: 3, paso: 1, et: 'k' }], cumple: v => v.k === 2 || v.k === -2, sol: { k: 2 },
        lee: v => `$\\lambda_1 = ${1 + v.k},\\; \\lambda_2 = ${1 - v.k}$`,
        dice: v => (v.k === 2 || v.k === -2 ? 'λ = 3 y −1: signos opuestos, una hipérbola.' : `λ = ${sg(1 + v.k)} y ${sg(1 - v.k)}: no son 3 y −1.`) },
        'Los valores propios de esa matriz son $1 + k$ y $1 - k$: con $k = 2$ (o $k = -2$) quedan $3$ y $-1$, y la curva es una hipérbola.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'La energía de un resorte doble es $E = 3x^2 + 2xy + 3y^2$. Gira la dirección unitaria $\\mathbf u$ hasta donde $E$ es **máxima**.', {
        dib: energia, v: { a: 0 }, alto: 220, manijas: [angulo(PE, 1, 345, 360)], cumple: v => v.a === 45 || v.a === 225, sol: { a: 45 },
        lee: v => `$E(\\mathbf u) = ${n2(Eu(v.a))}$`,
        dice: v => (v.a === 45 || v.a === 225 ? 'E = 4, el mayor valor propio: dirección (1, 1).' : v.a === 135 || v.a === 315 ? 'E = 2: es el mínimo, el menor valor propio.' : `E = ${r2(Eu(v.a))}: sigue girando.`) },
        'Sobre el círculo unidad $E$ va de $2$ a $4$, sus valores propios: el máximo está en el vector propio $(1, 1)/\\sqrt2$.')],
  ], 'Una forma cuadrática es xᵀAx; en los ejes propios queda λ₁y₁² + λ₂y₂², y los signos de los λ dicen si es elipse o hipérbola.');
}
