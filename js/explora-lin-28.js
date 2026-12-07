// Álgebra Lineal · explicación de lin-28 «Isomorfismos e inversas» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: la inversa deshace (al revés y en el orden contrario), y dos espacios de la misma dimensión son el mismo
// espacio con otro nombre: cuatro números pueden ser un vector, un polinomio o una matriz. Los ejemplos no son los de los ejercicios.
{
  const sg = n => String(n).replace(/-/g, '−');
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const mulv = (A, [x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
  const mulm = (A, B) => [[A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]], [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]];
  const mez = (A, B, t) => A.map((r, i) => r.map((a, j) => a + (B[i][j] - a) * t));
  const mat = (K, x, y, M, w = 26, h = 20) => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (x0, s) => K.pl([[x0 + 6 * s, y], [x0, y], [x0, y + H], [x0 + 6 * s, y + H]], 'lk-cb');
    return K.r(x - 8, y - 4, W + 16, H + 8, 'fc', 6) + c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), 's')).join('')).join('');
  };
  const LETRA = [[0, 0], [0, 2], [1.2, 2], [1.2, 1.6], [0.4, 1.6], [0.4, 1.2], [1, 1.2], [1, 0.8], [0.4, 0.8], [0.4, 0]];
  const F = (K, P, M, cls) => K.p(LETRA.map(q => mulv(M, q)).map(([x, y]) => [P.X(x), P.Y(y)]), cls);
  const Fb = (K, P, M, cls) => { const q = LETRA.map(q => mulv(M, q)).map(([x, y]) => [P.X(x), P.Y(y)]); return K.pl([...q, q[0]], cls); };
  const I = [[1, 0], [0, 1]];

  // 1 · deshacer: la cizalla A = [[1, 2], [0, 1]] y su inversa
  const P1 = pl({ x0: -3, x1: 6, y0: -1, y1: 3 }, 120, 150, 24);
  const A1 = [[1, 2], [0, 1]], A1i = [[1, -2], [0, 1]];
  const deshace = (v, K) => {
    const M = mulm(mez(I, A1i, v.u), mez(I, A1, v.t));
    return rej(K, P1) + Fb(K, P1, I, 'lo d') + caja('xl28a', P1, F(K, P1, M, 'fh') + Fb(K, P1, M, 'la'))
      + mat(K, 20, 14, A1) + K.t(12, 80, 'A', 's ta', 'start') + K.f(v.m, mat(K, 238, 14, A1i) + K.t(230, 80, 'A⁻¹', 's to', 'start'));
  };
  const A1b = [[1, 0], [3, 1]];
  const P1b = pl({ x0: -3, x1: 6, y0: -2, y1: 6 }, 120, 168, 19);
  const deshHaz = (v, K) => {
    const S = [[1, 0], [v.k, 1]], M = mulm(S, A1b);
    return rej(K, P1b) + Fb(K, P1b, I, 'lo d') + caja('xl28b', P1b, F(K, P1b, A1b, 'fg') + F(K, P1b, M, 'fh') + Fb(K, P1b, M, 'la'))
      + mat(K, 238, 14, A1b) + K.t(230, 80, 'A', 's ta', 'start') + K.t(12, 22, 'verde: A·F', 's tg', 'start');
  };

  // 2 · al revés y en el orden contrario: H estira al doble en x, G gira 90°
  const P2 = pl({ x0: -4, x1: 4, y0: -1, y1: 3 }, 170, 140, 26);
  const H = [[2, 0], [0, 1]], G = [[0, -1], [1, 0]], Hi = [[0.5, 0], [0, 1]], Gi = [[0, 1], [-1, 0]];
  const ETAPA = [I, H, mulm(G, H), mulm(Gi, mulm(G, H)), mulm(Hi, mulm(Gi, mulm(G, H)))];
  const ROT = ['la F', 'después de H', 'después de G', 'quitando G', 'quitando H'];
  const orden = (v, K) => {
    const k = Math.min(3, Math.floor(v.s)), M = mez(ETAPA[k], ETAPA[k + 1], v.s - k);
    return rej(K, P2) + Fb(K, P2, I, 'lo d') + F(K, P2, M, 'fh') + Fb(K, P2, M, 'la') + K.t(12, 22, ROT[Math.round(v.s)], 's ta', 'start')
      + K.t(332, 22, Math.round(v.s) <= 2 ? 'T = GH' : 'T⁻¹ = H⁻¹G⁻¹', 's to', 'end');
  };

  // 3 · mismo espacio, otro nombre: (2, −1, 0, 3)
  const NUM = [2, -1, 0, 3];
  const POS = [
    [[95, 96], [145, 96], [195, 96], [245, 96]],
    [[70, 96], [140, 96], [210, 96], [280, 96]],
    [[146, 74], [194, 74], [146, 122], [194, 122]],
  ];
  const ETQ = [['', '', '', ''], ['', 'x', 'x²', 'x³'], ['', '', '', '']];
  const formas = (v, K) => {
    const k = Math.min(1, Math.floor(v.f)), r = v.f - k, op = j => Math.max(0, 1 - Math.abs(v.f - j));
    let h = '';
    NUM.forEach((n, i) => { const [x0, y0] = POS[k][i], [x1, y1] = POS[k + 1][i], x = x0 + (x1 - x0) * r, y = y0 + (y1 - y0) * r; h += K.r(x - 18, y - 18, 36, 32, 'fA', 6) + K.t(x, y + 4, sg(n)); });
    h += K.f(op(0), K.t(70, 101, '(', 'B') + K.t(272, 101, ')', 'B') + K.t(170, 168, 'un vector de ℝ⁴', 'ta'));
    h += K.f(op(1), ETQ[1].map((e, i) => K.t(POS[1][i][0] + 22, POS[1][i][1] - 8, e, 's to', 'start')).join('') + K.t(170, 168, 'un polinomio de P₃: 2 − x + 3x³', 'ta'));
    h += K.f(op(2), K.pl([[132, 50], [122, 50], [122, 142], [132, 142]], 'lk-cb') + K.pl([[208, 50], [218, 50], [218, 142], [208, 142]], 'lk-cb') + K.t(170, 168, 'una matriz de 2 × 2', 'ta'));
    return h + K.t(170, 22, 'cuatro números libres', 's tm');
  };
  const P3 = pl({ x0: -3, x1: 3, y0: -3, y1: 4 }, 100, 116, 14);
  const recta = (v, K) => rej(K, P3) + caja('xl28c', P3, K.l(P3.X(-3), P3.Y(v.a - 3 * v.b), P3.X(3), P3.Y(v.a + 3 * v.b), 'la'))
    + K.t(200, 60, `p(x) = ${v.a || !v.b ? sg(v.a) : ''}${v.b ? `${v.a ? (v.b < 0 ? ' − ' : ' + ') : v.b < 0 ? '−' : ''}${Math.abs(v.b) === 1 ? '' : Math.abs(v.b)}x` : ''}`, 'ta', 'start')
    + K.t(200, 90, `en ℝ²: (${sg(v.a)}, ${sg(v.b)})`, 's tm', 'start');

  // Problema: calibrar un sensor con dos lecturas
  const P4 = pl({ x0: -3, x1: 3, y0: -2, y1: 8 }, 100, 150, 14);
  const calibra = (v, K) => {
    const q = x => v.a + v.b * x;
    return rej(K, P4) + caja('xl28d', P4, K.l(P4.X(-3), P4.Y(q(-3)), P4.X(3), P4.Y(q(3)), 'la'))
      + `<circle class="xl lo d" cx="${P4.X(-1)}" cy="${P4.Y(1)}" r="7"/><circle class="xl lo d" cx="${P4.X(1)}" cy="${P4.Y(5)}" r="7"/>`
      + K.t(190, 50, `p(−1) = ${sg(q(-1))}`, 's ta', 'start') + K.t(190, 72, `p(1) = ${sg(q(1))}`, 's ta', 'start') + K.t(190, 100, 'pedido: (1, 5)', 's to', 'start');
  };

  xpLec('lin-28', [
    ['Deshacer',
      xpMira('dibujo', 'Si una transformación deforma el plano, ¿hay otra que lo deje como estaba?', { dib: deshace, v: { t: 0, u: 0, m: 0 }, alto: 182 }, [
        ['La cizalla A inclina la F hacia la derecha: corre cada punto dos veces su altura.', { t: 1 }],
        ['Para deshacerla hay que correr lo mismo hacia la izquierda: esa es A⁻¹.', { m: 1 }],
        ['Aplica A⁻¹ después de A y la F vuelve exacta a su lugar.', { u: 1 }, '$A^{-1}A = I$'],
        ['Una matriz que aplasta no tiene inversa: dos puntos distintos cayeron en el mismo.', {}],
        ['Por eso T(x) = Ax es invertible justo cuando A lo es, y T⁻¹(x) = A⁻¹x.', {}, '$T^{-1}(\\mathbf{x}) = A^{-1}\\mathbf{x}$'],
      ], 'La inversa deshace: $T^{-1}(T(\\mathbf{v})) = \\mathbf{v}$, y para una matriz es $A^{-1}$.'),
      xpHaz('dibujo', '$A = \\begin{bmatrix} 1 & 0 \\\\ 3 & 1 \\end{bmatrix}$ sube cada punto tres veces su $x$. Elige $k$ para que $\\begin{bmatrix} 1 & 0 \\\\ k & 1 \\end{bmatrix}$ la **deshaga**.', { dib: deshHaz, v: { k: 0 }, metas: { k: -3 }, alto: 268,
        manijas: [{ k: 'k', min: -4, max: 4, paso: 1, et: 'k' }],
        lee: v => `$\\begin{bmatrix} 1 & 0 \\\\ ${sg(v.k)} & 1 \\end{bmatrix} A = \\begin{bmatrix} 1 & 0 \\\\ ${sg(v.k + 3)} & 1 \\end{bmatrix}$`,
        dice: v => (v.k === -3 ? 'Baja lo mismo que A subió: la F vuelve a su lugar.' : 'La F todavía no vuelve a la punteada.') },
        'Con $k = -3$ se baja lo mismo que $A$ subió: el producto da $I$. La inversa de una cizalla es la cizalla opuesta.')],
    ['Al revés y en orden contrario',
      xpMira('dibujo', 'Si $T$ hace dos cosas seguidas, ¿en qué orden se deshacen?', { dib: orden, v: { s: 0 }, alto: 176 }, [
        ['T primero estira al doble en horizontal: esa es H.', { s: 1 }],
        ['Y después gira 90°: esa es G. En total, T = GH.', { s: 2 }, '$T = GH$'],
        ['Para deshacerla, primero se quita lo último que se hizo: girar −90°.', { s: 3 }],
        ['Y luego se encoge a la mitad. La F vuelve a su sitio.', { s: 4 }, '$T^{-1} = H^{-1}G^{-1}$'],
        ['Como con medias y zapatos: lo último que te pones es lo primero que te quitas.', {}],
      ], 'La inversa de una composición va al revés y en orden contrario: $(GH)^{-1} = H^{-1}G^{-1}$.'),
      xpHaz('fichas', '$T$ hace primero $B$ y luego $A$, así que $T = AB$. Arrastra los factores de $T^{-1}$ **en orden**.', {
        slots: [{ x: 196, y: 70, w: 64, h: 42 }, { x: 266, y: 70, w: 64, h: 42 }],
        fichas: ['B⁻¹', 'A⁻¹', 'A', 'B'], meta: ['B⁻¹', 'A⁻¹'], alto: 130,
        fondo: K => K.t(150, 76, 'T⁻¹ =', '', 'end') + K.t(231, 124, 'lo que actúa primero, a la derecha', 's tm') + K.t(170, 22, 'x → B → A', 's ta') },
        'Se quita primero $A$ y luego $B$: $T^{-1} = B^{-1}A^{-1}$ (lo que actúa primero va a la derecha).')],
    ['Mismo espacio, otro nombre',
      xpMira('dibujo', 'Cuatro números pueden vestirse de tres formas distintas.', { dib: formas, v: { f: 0 }, alto: 180 }, [
        ['Estos cuatro números son un vector de ℝ⁴.', { f: 0 }],
        ['También pueden ser los coeficientes de un polinomio de P₃: 2 − x + 3x³.', { f: 1 }],
        ['O las entradas de una matriz de 2 × 2.', { f: 2 }],
        ['Sumar o multiplicar por un número da lo mismo en las tres formas: los espacios son isomorfos.', {}],
        ['Basta que tengan la misma dimensión, aquí 4.', {}, '$\\mathbb{R}^4 \\cong P_3 \\cong M_{2 \\times 2}$'],
      ], 'Un isomorfismo es una transformación lineal biyectiva; dos espacios lo son si tienen la misma dimensión.'),
      xpHaz('dibujo', 'Cada $p = a + bx$ de $P_1$ es el vector $(a, b)$ de $\\mathbb{R}^2$. Arma el polinomio que corresponde a **$(-1, 2)$**.', { dib: recta, v: { a: 0, b: 0 }, metas: { a: -1, b: 2 }, alto: 274,
        manijas: [{ k: 'a', min: -3, max: 3, paso: 1, et: 'a: término constante' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'b: coeficiente de x' }],
        lee: v => `$p(x) = ${sg(v.a)} + ${v.b < 0 ? `(${sg(v.b)})` : v.b}x$`,
        dice: v => (v.a === -1 && v.b === 2 ? 'p = −1 + 2x: el vector (−1, 2) con otro nombre.' : 'a es el número solo y b el que multiplica a x.') },
        'El primer número es el término constante y el segundo el coeficiente de $x$: $p(x) = -1 + 2x$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un sensor se calibra con una recta $p = a + bx$. Debe marcar **1** en $x = -1$ y **5** en $x = 1$: $T(p) = (p(-1), p(1)) = (1, 5)$. Encuentra $a$ y $b$.', { dib: calibra, v: { a: 0, b: 0 }, metas: { a: 3, b: 2 }, alto: 274,
        manijas: [{ k: 'a', min: -5, max: 5, paso: 1, et: 'a: término constante' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'b: pendiente' }],
        lee: v => `$T(p) = (${sg(v.a - v.b)}, ${sg(v.a + v.b)})$`,
        dice: v => (v.a === 3 && v.b === 2 ? 'Pasa por los dos aros: T⁻¹(1, 5) = 3 + 2x.' : 'La recta debe pasar por los dos aros.') },
        '$a - b = 1$ y $a + b = 5$: sumando, $2a = 6$. Así $a = 3$, $b = 2$ y $p = 3 + 2x$, la única recta con esas lecturas.')],
  ], 'La inversa deshace al revés y en orden contrario, y los espacios de igual dimensión son isomorfos.');
}
