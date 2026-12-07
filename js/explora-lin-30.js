// Álgebra Lineal · explicación de lin-30 «Diagonalización» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: en la rejilla de los vectores propios la matriz solo estira. Los ejemplos no son los de los ejercicios.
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
  const mat = (K, x, y, M, w = 26, h = 20, et = '') => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (x0, s) => K.pl([[x0 + 6 * s, y], [x0, y], [x0, y + H], [x0 + 6 * s, y + H]], 'lk-cb');
    return (et ? K.t(x - 6, y + H / 2 + 5, et, 'tm', 'end') : '') + c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e))).join('')).join('');
  };
  // La rejilla entera transformada por M (interpolada con t desde la identidad).
  const malla = (K, P, M, t = 1, n = 7, cls = 'la', op = 0.4) => {
    const A = [[1 + (M[0][0] - 1) * t, M[0][1] * t], [M[1][0] * t, 1 + (M[1][1] - 1) * t]], im = ([x, y]) => [P.X(A[0][0] * x + A[0][1] * y), P.Y(A[1][0] * x + A[1][1] * y)];
    let h = `<g opacity="${op}">`;
    for (let k = -n; k <= n; k++) { const a = im([k, -n]), b = im([k, n]), c = im([-n, k]), d = im([n, k]); h += K.l(a[0], a[1], b[0], b[1], cls) + K.l(c[0], c[1], d[0], d[1], cls); }
    return `${h}</g>`;
  };
  const cuad = (K, P, u, w, cls) => K.p([[0, 0], u, [u[0] + w[0], u[1] + w[1]], w].map(([x, y]) => [P.X(x), P.Y(y)]), cls);

  // 1 · en la base propia solo se estira: A = [[1, 2], [0, 3]], propios (1, 0) con 1 y (1, 1) con 3
  const P1 = pl({ x0: -8, x1: 8, y0: -4, y1: 5 }, 170, 108, 18);
  const A1 = [[1, 2], [0, 3]];
  const base = (v, K) => {
    const T = ([x, y]) => [x + 2 * y * v.t, (1 + 2 * v.t) * y], e1 = T([1, 0]), e2 = T([0, 1]), p2 = T([1, 1]);
    let h = rej(K, P1) + malla(K, P1, A1, v.t, 8, 'la', 0.25 * (1 - v.e));
    h += K.f(1 - v.e, cuad(K, P1, e1, e2, 'fa') + flP(K, P1, [0, 0], e1, 'la gr', '') + flP(K, P1, [0, 0], e2, 'la gr', ''));
    h += K.f(v.e, cuad(K, P1, [1, 0], p2, 'fh') + flP(K, P1, [0, 0], [1, 0], 'lg gr', '') + flP(K, P1, [0, 0], p2, 'lo gr', ''));
    h += mat(K, 24, 8, A1, 24, 20) + K.f(v.e, K.t(330, 22, `p₂ = (1, 1) → ${sg(r2(p2[0]))}, ${sg(r2(p2[1]))}`, 's to', 'end') + K.t(330, 40, 'p₁ = (1, 0) se queda', 's tg', 'end'));
    return h + K.f(v.d, K.t(170, 202, 'en la base propia: D = diag(1, 3)', 's ta'));
  };
  const estira = (v, K) => { const q = [v.l, v.l]; return rej(K, P1) + K.l(P1.X(-5), P1.Y(-5), P1.X(5), P1.Y(5), 'lo d') + flP(K, P1, [0, 0], q, 'lf gr', 'λ·p') + flP(K, P1, [0, 0], [1, 1], 'la gr', 'p') + mat(K, 24, 8, [[2, 1], [1, 2]], 24, 20) + K.t(330, 22, `λ = ${sg(v.l)}`, 's tf', 'end'); };

  // 2 · A = PDP⁻¹: tres viajes
  const viaje = (v, K) => {
    const P = [[1, 1], [0, 1]], D = [[1, 0], [0, 3]], Pi = [[1, -1], [0, 1]], on = k => (v.k === k ? 'fh' : '');
    let h = '';
    [[24, P, 'P'], [128, D, 'D'], [232, Pi, 'P⁻¹']].forEach(([x, M, et], i) => {
      const c = on(i + 1); if (c) h += K.r(x - 8, 30, 86, 64, c, 8);
      h += mat(K, x, 38, M, 24, 20) + K.t(x + 31, 116, et, 'ta');
    });
    h += K.t(170, 20, 'A = P · D · P⁻¹  (se lee de derecha a izquierda)', 's tm');
    const dice = ['', 'P regresa a la rejilla de siempre', 'D estira: ×1 en p₁ y ×3 en p₂', 'P⁻¹ pasa x a coordenadas propias'][v.k] || '';
    return h + K.t(170, 146, dice, 's to') + K.f(v.z, K.t(170, 172, 'AP = PD: A·(columna k) = dₖ·(columna k)', 's ta'));
  };

  // 3 · cuándo falla: [[2, 1], [0, 2 + s]] con s de 1 a 0
  const P3 = pl({ x0: -8, x1: 8, y0: -4, y1: 4 }, 170, 100, 18);
  const falla = (v, K) => {
    const k = 2 + v.s, M = [[2, 1], [0, k]], d = [1, k - 2];
    let h = rej(K, P3) + malla(K, P3, M, 1, 8, 'la', 0.3) + K.l(P3.X(-8), P3.Y(0), P3.X(8), P3.Y(0), 'lo gr');
    if (v.s > 0.02) { const m = Math.min(4 / Math.abs(d[1]), 8); h += K.l(P3.X(-m * d[0]), P3.Y(-m * d[1]), P3.X(m * d[0]), P3.Y(m * d[1]), 'lo gr d'); }
    h += K.r(16, 4, 86, 58, 'fc', 6) + mat(K, 24, 8, [[2, 1], [0, sg(r2(k))]], 24, 20);
    return h + K.t(330, 22, v.s > 0.02 ? 'dos direcciones propias' : 'una sola dirección propia', `s ${v.s > 0.02 ? 'to' : 'tf'}`, 'end') + K.f(v.z, K.t(330, 40, 'no alcanza para P', 's tf', 'end'));
  };

  // 4 · potencias: x = p₁ + p₂ con p₁ = (1, 0) (λ = 2) y p₂ = (0, 1) (λ = 1)… sobre una rejilla
  const P4 = pl({ x0: -1, x1: 17, y0: -1, y1: 3 }, 22, 150, 17);
  const pot = (v, K) => {
    let h = rej(K, P4);
    for (let j = 0; j <= Math.floor(v.k + 1e-9); j++) h += K.c(P4.X(2 ** j), P4.Y(1), 5, 'fA') + K.t(P4.X(2 ** j), P4.Y(1) - 10, `A${'⁰¹²³⁴'[j]}x`, 's ta');
    const q = 2 ** v.k;
    h += K.c(P4.X(q), P4.Y(1), 7, 'fO') + K.t(170, 22, 'Aᵏx = 2ᵏ·(1, 0) + 1ᵏ·(0, 1)', 's tm') + K.t(170, 42, `k = ${sg(r2(v.k))}: (${sg(r2(q))}, 1)`, 's to');
    return h + K.f(v.z, mat(K, 24, 56, [['2ᵏ', 0], [0, '1ᵏ']], 30, 20, '') + K.t(150, 86, 'Dᵏ: se eleva la diagonal', 's ta', 'start'));
  };
  const pot2 = (v, K) => { const y = 3 ** v.k - 1; return K.t(170, 30, `Aᵏx₀ = 3ᵏ·(0, 1) + (1, −1) = (1, ${sg(y)})`, 's ta') + K.l(30, 120, 310, 120, 'lm') + K.c(30 + Math.min(1, y / 30) * 280, 120, 7, y === 26 ? 'fO' : 'fA') + K.l(30 + 26 / 30 * 280, 106, 30 + 26 / 30 * 280, 134, 'lo gr') + K.t(30 + 26 / 30 * 280, 152, '26', 's to') + K.t(30, 152, '0', 's tm'); };

  // Problema: un espejo oblicuo
  const P5 = pl({ x0: -6, x1: 6, y0: -3, y1: 5 }, 170, 132, 20);
  const espejo = (v, K) => rej(K, P5) + K.l(P5.X(-1.5), P5.Y(-3), P5.X(2.5), P5.Y(5), 'lo d') + flP(K, P5, [0, 0], [1, 2], 'lg gr', 'p₁') + flP(K, P5, [0, 0], [1, 0], 'la gr', 'p₂')
    + K.c(P5.X(2), P5.Y(2), 6, 'fk') + K.t(P5.X(2) + 10, P5.Y(2) - 6, '(2, 2)', 's', 'start') + K.c(P5.X(v.x), P5.Y(v.y), 4, 'fA') + K.t(330, 20, 'p₁: λ = 1    p₂: λ = −1', 's tm', 'end');

  xpLec('lin-30', [
    ['En la base propia solo se estira',
      xpMira('dibujo', 'Con la rejilla de siempre, $A$ tuerce los cuadros. Con otra rejilla, ya no.', { dib: base, v: { t: 0, e: 0, d: 0 }, alto: 214 }, [
        ['A deforma la rejilla: el cuadrado unidad se vuelve un paralelogramo torcido.', { t: 1 }],
        ['Ahora usemos otra base: p₁ = (1, 0) y p₂ = (1, 1), los vectores propios de A.', { t: 0, e: 1 }],
        ['Al aplicar A, p₁ se queda igual y p₂ se estira 3 veces sin girar.', { t: 1 }, '$A(1, 1) = (3, 3) = 3(1, 1)$'],
        ['El paralelogramo de la base propia no se tuerce: solo se alarga en la dirección de p₂.', {}],
        ['Visto en esa base, A es una diagonal: multiplica una coordenada por 1 y la otra por 3.', { d: 1 }],
      ], 'En una base de vectores propios la matriz solo estira cada eje por su valor propio.'),
      xpHaz('dibujo', 'Con $\\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$, $\\mathbf{p} = (1, 1)$ es vector propio. Estira $\\mathbf{p}$ hasta donde lo manda la matriz: elige su $\\lambda$.', { dib: estira, v: { l: 1 }, metas: { l: 3 }, alto: 240,
        manijas: [{ k: 'l', min: -2, max: 5, paso: 1, et: 'λ' }],
        lee: v => `$${v.l < 0 ? `(${v.l})` : v.l}(1, 1) = (${v.l}, ${v.l})$`,
        dice: v => (v.l === 3 ? 'Justo: la matriz manda (1, 1) a (3, 3).' : `La matriz manda (1, 1) a (3, 3), no a (${sg(v.l)}, ${sg(v.l)}).`) },
        '$\\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}(1, 1) = (3, 3)$: $\\lambda = 3$.')],
    ['A = PDP⁻¹',
      xpMira('dibujo', 'La rejilla propia se escribe con matrices: $P$, $D$ y $P^{-1}$.', { dib: viaje, v: { k: 0, z: 0 }, alto: 186 }, [
        ['P guarda los vectores propios en columnas: (1, 0) y (1, 1).', { k: 1 }],
        ['D guarda los valores propios en el mismo orden: 1 y 3 en la diagonal.', { k: 2 }],
        ['P⁻¹ hace el viaje de ida: traduce un vector a coordenadas de la base propia.', { k: 3 }],
        ['Entonces A = PDP⁻¹: traducir, estirar cada eje y regresar.', { k: 2 }, '$A = PDP^{-1}$'],
        ['La clave es AP = PD: A por cada columna de P da esa columna por su valor propio.', { z: 1 }, '$AP = PD$'],
      ], '$A = PDP^{-1}$: $P$ con vectores propios en columnas, $D$ con sus valores propios en el mismo orden.'),
      xpHaz('fichas', 'Para $B = \\begin{bmatrix} 2 & 0 \\\\ 1 & 3 \\end{bmatrix}$ arma $P$ y $D$ poniendo **primero** $\\lambda = 3$.', {
        slots: [{ x: 78, y: 70, w: 70, h: 38 }, { x: 154, y: 70, w: 70, h: 38 }, { x: 246, y: 50, w: 46, h: 34 }, { x: 300, y: 92, w: 46, h: 34 }],
        fichas: ['(0, 1)', '(1, −1)', '3', '2', '(1, 1)', '5'], meta: ['(0, 1)', '(1, −1)', '3', '2'], alto: 124,
        fondo: K => K.t(116, 26, 'P', 'ta') + K.pl([[44, 46], [38, 46], [38, 94], [44, 94]], 'lk-cb') + K.pl([[188, 46], [194, 46], [194, 94], [188, 94]], 'lk-cb')
          + K.t(273, 22, 'D', 'ta') + K.pl([[222, 30], [216, 30], [216, 112], [222, 112]], 'lk-cb') + K.pl([[324, 30], [330, 30], [330, 112], [324, 112]], 'lk-cb') + K.t(300, 55, '0', 'tm') + K.t(246, 97, '0', 'tm') },
        '$B - 3I$ pide $x = 0$: $(0, 1)$. $B - 2I$ pide $x + y = 0$: $(1, -1)$. Así $D = \\operatorname{diag}(3, 2)$, en el mismo orden.')],
    ['Cuándo falla',
      xpMira('dibujo', 'No toda matriz se diagonaliza. Mira qué pasa cuando dos valores propios se juntan.', { dib: falla, v: { s: 1, z: 0 }, alto: 200 }, [
        ['Con 2 y 3 en la diagonal hay dos valores propios distintos y dos rectas propias.', { s: 1 }],
        ['Si la esquina de abajo se acerca a 2, la segunda recta se va acostando sobre la primera.', { s: 0.4 }],
        ['Cuando llega a 2, las dos rectas se funden: queda una sola dirección propia.', { s: 0 }, '$A - 2I = \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix}$'],
        ['λ = 2 es doble, pero su espacio propio mide 1. Falta una columna para P.', { z: 1 }],
        ['Regla: se diagonaliza si hay n vectores propios independientes. Valores distintos siempre bastan.', {}],
      ], 'Se diagonaliza si hay $n$ vectores propios independientes; falla si una multiplicidad geométrica se queda corta.'),
      xpHaz('fichas', 'Matriz $3 \\times 3$: $\\lambda = 1$ doble con $\\dim \\operatorname{Nul}(A - I) = 1$ y $\\lambda = 4$ simple. ¿Cuántas direcciones propias hay? ¿Se diagonaliza?', {
        slots: [{ x: 250, y: 30, w: 70, h: 38 }, { x: 250, y: 80, w: 70, h: 38 }],
        fichas: ['2', '3', 'sí', 'no'], meta: ['2', 'no'], alto: 104,
        fondo: K => K.t(200, 35, 'independientes', 's', 'end') + K.t(200, 85, '¿se diagonaliza?', 's', 'end') },
        'Uno de $\\lambda = 1$ y uno de $\\lambda = 4$: dos, y hacen falta tres. No se diagonaliza.')],
    ['Potencias sin multiplicar',
      xpMira('dibujo', 'Aplicar $A$ muchas veces es fácil en la base propia.', { dib: pot, v: { k: 0, z: 0 }, alto: 200 }, [
        ['x = (1, 1) suma dos vectores propios: (1, 0) con λ = 2 y (0, 1) con λ = 1.', {}],
        ['Cada vez que se aplica A, la parte de (1, 0) se duplica y la de (0, 1) se queda.', { k: 1 }],
        ['Después de 4 veces: 2⁴ = 16 en la primera coordenada, sin multiplicar matrices.', { k: 4 }, '$A^4\\mathbf{x} = 16(1, 0) + (0, 1)$'],
        ['En matrices: Aᵏ = PDᵏP⁻¹, y Dᵏ es elevar cada número de la diagonal.', { z: 1 }, '$A^k = PD^kP^{-1}$'],
        ['Así se calcula A⁵⁰ con tres productos, no con cincuenta.', {}],
      ], '$A^k = PD^kP^{-1}$: en la base propia cada coordenada se multiplica por $\\lambda^k$.'),
      xpHaz('dibujo', '$\\mathbf{x}_0 = (0, 1) + (1, -1)$, con $\\lambda = 3$ para $(0, 1)$ y $\\lambda = 1$ para $(1, -1)$. ¿Con cuántas aplicaciones de $A$ la segunda coordenada llega a **26**?', { dib: pot2, v: { k: 0 }, metas: { k: 3 }, alto: 226,
        manijas: [{ k: 'k', min: 0, max: 5, paso: 1, et: 'veces que se aplica A' }],
        lee: v => `$3^{${v.k}} - 1 = ${3 ** v.k - 1}$`,
        dice: v => (3 ** v.k - 1 === 26 ? 'Justo: 3³ − 1 = 26.' : `Con ${v.k} vale ${3 ** v.k - 1}.`) },
        '$A^k\\mathbf{x}_0 = 3^k(0, 1) + (1, -1) = (1,\\ 3^k - 1)$, y $3^3 - 1 = 26$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un espejo oblicuo deja fija $\\mathbf{p}_1 = (1, 2)$ y voltea $\\mathbf{p}_2 = (1, 0)$. Arrastra el **reflejo** de $(2, 2) = \\mathbf{p}_1 + \\mathbf{p}_2$.', { dib: espejo, v: { x: 2, y: -2 }, metas: { x: 0, y: 2 }, alto: 200,
        manijas: [{ k: ['x', 'y'], min: [-5, -3], max: [5, 4], paso: 1, en: v => [P5.X(v.x), P5.Y(v.y)], de: (x, y) => [(x - P5.ox) / P5.u, (P5.oy - y) / P5.u] }],
        lee: v => `$(${v.x}, ${v.y})$`,
        dice: v => (v.x === 0 && v.y === 2 ? 'Es el reflejo: p₁ se queda y p₂ cambia de signo.' : v.x === 2 && v.y === 2 ? 'Ese es el punto mismo, sin reflejar.' : 'Ahí no cae el reflejo: p₁ se conserva y p₂ se voltea.') },
        '$A(\\mathbf{p}_1 + \\mathbf{p}_2) = \\mathbf{p}_1 - \\mathbf{p}_2 = (1, 2) - (1, 0) = (0, 2)$. Dos reflejos dan $D^2 = I$.')],
  ], 'Diagonalizar es mirar la matriz en su base propia: allí solo estira, y las potencias son potencias de números.');
}
