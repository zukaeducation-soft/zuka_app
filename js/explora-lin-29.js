// Álgebra Lineal · explicación de lin-29 «Valores y vectores propios» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: la mayoría de las flechas se tuercen; las pocas que no, son los vectores propios. Los ejemplos no son los
// de los ejercicios. Dibuja con piezas propias (corchetes, flechas de punta llena) iguales a las del kit LK.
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
  // Flecha con punta llena; el rótulo toma el color de la línea.
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO' }, TXT = { la: 'ta', lg: 'tg', lf: 'tf', lo: 'to' };
  const fl = (K, x1, y1, x2, y2, cls, et = '') => {
    const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a), b = cls.split(' ')[0];
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[b] || 'fAi')
      + (et ? K.t(x2 + 12 * Math.cos(a) - 9 * Math.sin(a), y2 + 12 * Math.sin(a) + 9 * Math.cos(a) + 4, et, `s ${TXT[b] || 'ta'}`) : '');
  };
  // Recorta a un cuadro en unidades: [x, y].
  const cab = (P, x, y) => { const k = (c, a, b) => (c > 0 ? (b - 0.3) / c : c < 0 ? (a + 0.3) / c : Infinity), s = Math.min(1, k(x, P.x0, P.x1), k(y, P.y0, P.y1)); return [x * s, y * s]; };
  const flP = (K, P, [x, y], cls, et) => { const [a, b] = cab(P, x, y); return fl(K, P.X(0), P.Y(0), P.X(a), P.Y(b), cls, et); };
  const rec = (K, P, [dx, dy], cls) => { if (Math.hypot(dx, dy) < 1e-6) return ''; const a = cab(P, dx * 99, dy * 99), b = cab(P, -dx * 99, -dy * 99); return K.l(P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls); };
  // Matriz con corchetes: entradas ya escritas como texto.
  const mat = (K, x, y, M, w = 28, h = 20, et = '') => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (x0, s) => K.pl([[x0 + 6 * s, y], [x0, y], [x0, y + H], [x0 + 6 * s, y + H]], 'lk-cb');
    return (et ? K.t(x - 6, y + H / 2 + 5, et, 'tm', 'end') : '') + c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e))).join('')).join('');
  };
  const tarj = (K, x, y, M, w, h, et) => K.r(x - 8, y - 4, w * M[0].length + 30, h * M.length + 16, 'fc', 6) + mat(K, x, y, M, w, h, et);
  const mulv = (A, [x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];

  // 1 · flechas que no se tuercen: A = [[2, 1], [1, 2]], v gira
  const P1 = pl({ x0: -7, x1: 7, y0: -5, y1: 5 }, 170, 120, 20);
  const A1 = [[2, 1], [1, 2]];
  const gira = (v, K) => {
    const t = v.th * Math.PI / 180, u = [2 * Math.cos(t), 2 * Math.sin(t)], w = mulv(A1, u), cerca = Math.abs(u[0] * w[1] - u[1] * w[0]) < 0.05;
    return rej(K, P1) + K.f(v.rec, rec(K, P1, u, 'lo d')) + flP(K, P1, w, 'lf gr', 'A·v') + flP(K, P1, u, 'la gr', 'v') + tarj(K, 22, 10, A1, 24, 20, '')
      + K.t(332, 22, `v a ${Math.round(v.th)}°`, 's ta', 'end') + K.f(v.l, K.t(332, 40, cerca ? (v.th < 90 ? 'A·v = 3·v' : 'A·v = 1·v') : 'A·v se tuerce', `s ${cerca ? 'to' : 'tf'}`, 'end'));
  };
  const A1b = [[1, 1], [-2, 4]];
  const busca = (v, K) => { const w = mulv(A1b, [v.x, v.y]); return rej(K, P1) + rec(K, P1, [v.x, v.y], 'lo d') + flP(K, P1, w, 'lf gr', 'A·v') + flP(K, P1, [v.x, v.y], 'la gr', '') + tarj(K, 22, 10, A1b, 24, 20, ''); };

  // 2 · el polinomio característico: A = [[6, −2], [2, 1]]
  const A2 = [[6, -2], [2, 1]], c2 = (A, l) => (A[0][0] - l) * (A[1][1] - l) - A[0][1] * A[1][0];
  const graf = (K, A, l, x0 = 188) => {
    const GX = q => x0 + (q + 3) / 10 * (330 - x0), ys = []; for (let q = -3; q <= 7.001; q += 0.25) ys.push(c2(A, q));
    const lo = Math.min(...ys, 0), hi = Math.max(...ys, 0), GY = y => 180 - (y - lo) / (hi - lo) * 150;
    return K.l(x0, GY(0), 330, GY(0), 'lm') + K.pl(ys.map((y, i) => [GX(-3 + i * 0.25), GY(y)]), 'la') + K.c(GX(l), GY(c2(A, l)), 6, Math.abs(c2(A, l)) < 1e-9 ? 'fO' : 'fA')
      + K.t(x0, GY(0) + 14, '−3', 's tm', 'start') + K.t(330, GY(0) + 14, '7', 's tm', 'end') + K.t((x0 + 330) / 2, 16, 'det(A − λI)', 's tm');
  };
  const poli = (v, K) => {
    const l = r2(v.l), d = r2(c2(A2, l));
    return mat(K, 70, 26, [[sg(r2(6 - l)), '−2'], ['2', sg(r2(1 - l))]], 38, 22, 'A − λI =') + K.t(18, 100, `λ = ${sg(l)}`, 'ta', 'start')
      + K.t(18, 124, `det = ${sg(d)}`, Math.abs(d) < 1e-9 ? 'to' : 'tf', 'start') + K.f(v.g, graf(K, A2, l))
      + K.f(v.z, K.t(18, 160, 'λ² − 7λ + 10', 's tm', 'start') + K.t(18, 178, '= (λ − 2)(λ − 5)', 's tm', 'start'));
  };
  const A2b = [[1, 4], [1, 1]];
  const poli2 = (v, K) => { const d = c2(A2b, v.l); return mat(K, 70, 26, [[sg(1 - v.l), '4'], ['1', sg(1 - v.l)]], 38, 22, 'B − λI =') + K.t(18, 110, `det = ${sg(d)}`, d === 0 ? 'to' : 'tf', 'start') + graf(K, A2b, v.l); };

  // 3 · espacio propio y multiplicidades: de la cizalla [[2, 1], [0, 2]] a 2I
  const P3 = pl({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 104, 18);
  const malla = (K, P, M, n = 7) => {
    const im = ([x, y]) => [P.X(M[0][0] * x + M[0][1] * y), P.Y(M[1][0] * x + M[1][1] * y)];
    let h = '<g opacity="0.4">';
    for (let k = -n; k <= n; k++) { const a = im([k, -n]), b = im([k, n]), c = im([-n, k]), d = im([n, k]); h += K.l(a[0], a[1], b[0], b[1], 'la') + K.l(c[0], c[1], d[0], d[1], 'la'); }
    return `${h}</g>`;
  };
  const multi = (v, K) => {
    const M = [[2, 1 - v.k], [0, 2]], todo = v.k > 0.5;
    let h = rej(K, P3) + malla(K, P3, M) + tarj(K, 22, 10, [['2', sg(r2(1 - v.k))], ['0', '2']], 26, 20, '');
    h += K.f(v.r * (1 - v.k), K.l(P3.X(-7), P3.Y(0), P3.X(7), P3.Y(0), 'lo gr') + K.t(332, 98, 'Nul(A − 2I): una recta', 's to', 'end'));
    h += K.f(v.r * v.k, K.r(P3.X(-7), P3.Y(4), 14 * 18, 8 * 18, 'fh', 0) + K.t(332, 194, 'Nul(A − 2I): todo el plano', 's to', 'end'));
    return h + K.f(v.s, K.t(332, 24, todo ? 'algebraica 2, geométrica 2' : 'algebraica 2, geométrica 1', 's tm', 'end'))
      + K.f(v.t, K.t(170, 214, 'suma de los λ = traza; producto = det', 's ta'));
  };

  // Problema: un filtro de imagen
  const A4 = [[4, -2], [1, 1]];
  const filtro = (v, K) => { const w = mulv(A4, [v.x, v.y]); return rej(K, P1) + rec(K, P1, [v.x, v.y], 'lo d') + flP(K, P1, w, 'lf gr', 'A·v') + flP(K, P1, [v.x, v.y], 'la gr', '') + tarj(K, 22, 10, A4, 24, 20, ''); };
  const propio = (A, l) => v => (v.x || v.y) && mulv(A, [v.x, v.y]).every((c, i) => c === l * [v.x, v.y][i]);
  const mano = [{ k: ['x', 'y'], min: [-3, -3], max: [3, 3], paso: 1, en: v => [P1.X(v.x), P1.Y(v.y)], de: (x, y) => [(x - P1.ox) / P1.u, (P1.oy - y) / P1.u] }];
  const leeAv = A => v => { const w = mulv(A, [v.x, v.y]); return `$A(${v.x}, ${v.y}) = (${w[0]}, ${w[1]})$`; };

  xpLec('lin-29', [
    ['Flechas que no se tuercen',
      xpMira('dibujo', 'Una matriz mueve las flechas del plano. Mira qué le pasa a $A\\mathbf{v}$ mientras $\\mathbf{v}$ gira.', { dib: gira, v: { th: 0, rec: 0, l: 0 }, alto: 232 }, [
        ['Una matriz manda cada flecha a otra: casi siempre A·v apunta hacia otro lado.', { th: 0 }],
        ['Si giramos v, A·v gira también, pero con otro ángulo: se tuerce.', { th: 100 }],
        ['En 45° pasa algo raro: A·v cae justo sobre la recta de v.', { th: 45, rec: 1, l: 1 }, '$A(1, 1) = (3, 3) = 3(1, 1)$'],
        ['Ahí A no tuerce la flecha: la estira 3 veces. v es un vector propio y 3, su valor propio.', {}],
        ['En 135° ocurre otra vez, ahora sin estirar: el valor propio es 1.', { th: 135 }, '$A(-1, 1) = (-1, 1)$'],
        ['El vector cero no cuenta: A·0 = λ·0 vale con cualquier número.', {}],
      ], 'Un vector propio no cambia de recta: $A\\mathbf{v} = \\lambda\\mathbf{v}$ con $\\mathbf{v} \\neq \\mathbf{0}$.'),
      xpHaz('dibujo', 'Con $A = \\begin{bmatrix} 1 & 1 \\\\ -2 & 4 \\end{bmatrix}$, arrastra $\\mathbf{v}$ hasta que $A$ lo **triplique**: $A\\mathbf{v} = 3\\mathbf{v}$.', { dib: busca, v: { x: 1, y: 0 }, alto: 232,
        manijas: mano, cumple: propio(A1b, 3), sol: { x: 1, y: 2 }, lee: leeAv(A1b),
        dice: v => (propio(A1b, 3)(v) ? 'A·v es el triple de v: vector propio con λ = 3.' : (v.x || v.y) ? 'A·v todavía no es el triple de v.' : 'El cero no cuenta como vector propio.') },
        '$A(1, 2) = (1 + 2,\\ -2 + 8) = (3, 6) = 3(1, 2)$.')],
    ['El polinomio característico',
      xpMira('dibujo', 'Girar flechas no alcanza. Hay una cuenta que encuentra todos los $\\lambda$ de una vez.', { dib: poli, v: { l: 0, g: 0, z: 0 }, alto: 200 }, [
        ['Pedir A·v = λ·v es pedir (A − λI)·v = 0 con v distinto de cero.', {}, '$A\\mathbf{v} = \\lambda\\mathbf{v} \\iff (A - \\lambda I)\\mathbf{v} = \\mathbf{0}$'],
        ['Eso solo pasa si A − λI aplasta alguna flecha: si su determinante es cero.', {}],
        ['Al mover λ cambia la diagonal de A − λI, y su determinante dibuja una parábola.', { l: 3.5, g: 1 }],
        ['En λ = 2 el determinante vale cero: 2 es valor propio.', { l: 2 }, '$(6 - 2)(1 - 2) + 4 = 0$'],
        ['En λ = 5 también se anula. Son las dos raíces del polinomio característico.', { l: 5, z: 1 }, '$\\det(A - \\lambda I) = \\lambda^2 - 7\\lambda + 10$'],
        ['Los valores propios son las raíces de det(A − λI). Después, cada vector propio sale de (A − λI)·v = 0.', {}],
      ], 'Los valores propios son las raíces de $\\det(A - \\lambda I) = 0$.'),
      xpHaz('dibujo', 'Con $B = \\begin{bmatrix} 1 & 4 \\\\ 1 & 1 \\end{bmatrix}$, mueve $\\lambda$ hasta el valor propio **positivo**: donde $\\det(B - \\lambda I) = 0$.', { dib: poli2, v: { l: 0 }, metas: { l: 3 }, alto: 246,
        manijas: [{ k: 'l', min: -3, max: 6, paso: 1, et: 'λ' }],
        lee: v => `$\\det(B - ${v.l < 0 ? `(${v.l})` : v.l}I) = (1 - ${v.l < 0 ? `(${v.l})` : v.l})^2 - 4 = ${c2(A2b, v.l)}$`,
        dice: v => (c2(A2b, v.l) === 0 ? (v.l > 0 ? 'Se anula: λ = 3 es valor propio de B.' : 'Se anula, pero ese es el negativo.') : 'El determinante todavía no es cero.') },
        '$(1 - \\lambda)^2 - 4 = 0$ da $1 - \\lambda = \\pm 2$: $\\lambda = 3$ o $\\lambda = -1$.')],
    ['Espacio propio y multiplicidades',
      xpMira('dibujo', 'Un valor propio puede repetirse. ¿Cuántas direcciones propias trae?', { dib: multi, v: { k: 0, r: 0, s: 0, t: 0 }, alto: 222 }, [
        ['En una triangular, A − λI también lo es: su determinante es el producto de la diagonal.', {}, '$\\det(A - \\lambda I) = (2 - \\lambda)^2$'],
        ['Por eso sus valores propios se leen en la diagonal. Aquí λ = 2 sale dos veces: algebraica 2.', { s: 1 }],
        ['Sus vectores propios, con el cero, forman Nul(A − 2I): esta vez es solo una recta. Geométrica 1.', { r: 1 }],
        ['Si la entrada de arriba se vuelve 0, A = 2I y todo vector es propio: la geométrica sube a 2.', { k: 1 }],
        ['La geométrica siempre está entre 1 y la algebraica.', {}],
        ['Los λ suman la traza y multiplicados dan el determinante. Si un λ es 0, A no es invertible.', { t: 1 }, '$\\lambda_1 + \\lambda_2 = \\operatorname{tr} A,\\quad \\lambda_1\\lambda_2 = \\det A$'],
      ], 'El espacio propio es $\\operatorname{Nul}(A - \\lambda I)$; su dimensión es la multiplicidad geométrica.'),
      xpHaz('fichas', 'Para $\\begin{bmatrix} 4 & 0 & 1 \\\\ 0 & 4 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$ arrastra el valor propio repetido, el simple, la traza y el determinante.', {
        slots: [{ x: 280, y: 28, w: 70, h: 36 }, { x: 280, y: 72, w: 70, h: 36 }, { x: 280, y: 116, w: 70, h: 36 }, { x: 280, y: 160, w: 70, h: 36 }],
        fichas: ['4', '1', '9', '16', '8', '5'], meta: ['4', '1', '9', '16'], alto: 184,
        fondo: K => mat(K, 20, 40, [[4, 0, 1], [0, 4, 0], [0, 0, 1]], 24, 22) + ['repetido', 'simple', 'traza', 'det'].map((e, i) => K.t(236, 33 + i * 44, e, 's', 'end')).join('') },
        'Diagonal $4, 4, 1$: el 4 se repite y el 1 es simple. Traza $4 + 4 + 1 = 9$ y determinante $4 \\cdot 4 \\cdot 1 = 16$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un filtro de imagen aplica $A = \\begin{bmatrix} 4 & -2 \\\\ 1 & 1 \\end{bmatrix}$ a cada píxel. Arrastra la flecha a una dirección que el filtro no inclina y **estira al triple**.', { dib: filtro, v: { x: 0, y: 1 }, alto: 232,
        manijas: mano, cumple: propio(A4, 3), sol: { x: 2, y: 1 }, lee: leeAv(A4),
        dice: v => (propio(A4, 3)(v) ? 'Las líneas en esa dirección solo se alargan al triple.' : propio(A4, 2)(v) ? 'Esa dirección tampoco se inclina, pero se estira al doble.' : 'El filtro todavía inclina esa flecha.') },
        '$A(2, 1) = (8 - 2,\\ 2 + 1) = (6, 3) = 3(2, 1)$: las líneas en la dirección $(2, 1)$ conservan su dirección y triplican su largo.')],
  ], 'Los vectores propios son las direcciones que una matriz no tuerce; los valores propios, las raíces de $\\det(A - \\lambda I)$.');
}
