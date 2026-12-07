// Álgebra Lineal · explicación de lin-25 «Matriz estándar y geometría del plano» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: las columnas de la matriz son las imágenes de e₁ y e₂, y con ellas se mueve todo el plano; girar y reflejar
// son matrices, y componer es multiplicar (el orden importa). Los ejemplos no son los de los ejercicios.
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
  const flP = (K, P, b, cls, et) => fl(K, P.X(0), P.Y(0), P.X(b[0]), P.Y(b[1]), cls, et);
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const mulv = (A, [x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
  const mulm = (A, B) => [[A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]], [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]];
  const malla = (K, P, M, n = 8) => {
    const im = ([x, y]) => [P.X(M[0][0] * x + M[0][1] * y), P.Y(M[1][0] * x + M[1][1] * y)];
    let h = '<g opacity="0.45">';
    for (let k = -n; k <= n; k++) { const a = im([k, -n]), b = im([k, n]), c = im([-n, k]), d = im([n, k]); h += K.l(a[0], a[1], b[0], b[1], 'la') + K.l(c[0], c[1], d[0], d[1], 'la'); }
    return `${h}</g>`;
  };
  const mat = (K, x, y, M, w = 30, h = 20) => {
    const W = w * M[0].length + 14, H = h * M.length + 8, c = (x0, s) => K.pl([[x0 + 6 * s, y], [x0, y], [x0, y + H], [x0 + 6 * s, y + H]], 'lk-cb');
    return K.r(x - 8, y - 4, W + 16, H + 8, 'fc', 6) + c(x, 1) + c(x + W, -1) + M.map((r, i) => r.map((e, j) => K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), 's')).join('')).join('');
  };
  const LETRA = [[0, 0], [0, 2], [1.2, 2], [1.2, 1.6], [0.4, 1.6], [0.4, 1.2], [1, 1.2], [1, 0.8], [0.4, 0.8], [0.4, 0]];
  const F = (K, P, M, cls) => K.p(LETRA.map(q => mulv(M, q)).map(([x, y]) => [P.X(x), P.Y(y)]), cls);
  const Fb = (K, P, M, cls) => { const q = LETRA.map(q => mulv(M, q)).map(([x, y]) => [P.X(x), P.Y(y)]); return K.pl([...q, q[0]], cls); };
  const I = [[1, 0], [0, 1]];
  const mez = (A, B, t) => A.map((r, i) => r.map((a, j) => a + (B[i][j] - a) * t));
  const asas = P => [{ k: ['a', 'b'], min: [-2, -2], max: [2, 2], paso: 1, en: v => [P.X(v.a), P.Y(v.b)], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] },
    { k: ['c', 'd'], min: [-2, -2], max: [2, 2], paso: 1, en: v => [P.X(v.c), P.Y(v.d)], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] }];
  const Mc = v => [[v.a, v.c], [v.b, v.d]];

  // 1 · las columnas mandan: M = [[1, 2], [−1, 1]]
  const P1 = pl({ x0: -6, x1: 6, y0: -3, y1: 4 }, 190, 128, 22);
  const M1 = [[1, 2], [-1, 1]];
  const columnas = (v, K) => {
    const M = mez(I, M1, v.t), e1 = mulv(M, [1, 0]), e2 = mulv(M, [0, 1]);
    let h = rej(K, P1) + caja('xl25a', P1, malla(K, P1, M) + F(K, P1, M, 'fh'));
    h += flP(K, P1, e1, 'la gr', 'T(e₁)') + flP(K, P1, e2, 'lg gr', 'T(e₂)');
    return h + K.f(v.c, mat(K, 22, 14, M.map(r => r.map(r2)), 34, 22) + K.t(22, 80, 'columnas: T(e₁), T(e₂)', 's tm', 'start'));
  };
  const M1b = [[1, 0], [-1, 1]];
  const colHaz = (v, K) => rej(K, P1) + caja('xl25b', P1, malla(K, P1, Mc(v)) + F(K, P1, Mc(v), 'fh')) + flP(K, P1, [v.a, v.b], 'la gr', 'T(e₁)') + flP(K, P1, [v.c, v.d], 'lg gr', 'T(e₂)')
    + mat(K, 22, 14, Mc(v), 30, 22);

  // 2 · girar: [[cos θ, −sen θ], [sen θ, cos θ]]
  const P2 = pl({ x0: -4, x1: 4, y0: -3, y1: 3 }, 230, 104, 24);
  const gira = (v, K) => {
    const t = v.th * Math.PI / 180, c = r2(Math.cos(t)), s = r2(Math.sin(t)), R = [[c, -s], [s, c]], M = mez(R, [[-1, 0], [0, 1]], v.r);
    let h = rej(K, P2) + Fb(K, P2, I, 'lo d') + F(K, P2, M, 'fh') + flP(K, P2, mulv(M, [1, 0]), 'la gr', 'T(e₁)') + flP(K, P2, mulv(M, [0, 1]), 'lg gr', 'T(e₂)');
    h += mat(K, 22, 20, M.map(r => r.map(r2)), 40, 22);
    return h + K.t(22, 96, v.r > 0.5 ? 'espejo en el eje y' : `giro de ${Math.round(v.th)}°`, 's ta', 'start');
  };
  const giraHaz = (v, K) => {
    const t = v.th * Math.PI / 180, R = [[Math.round(Math.cos(t)), -Math.round(Math.sin(t))], [Math.round(Math.sin(t)), Math.round(Math.cos(t))]];
    return rej(K, P2) + Fb(K, P2, I, 'lo d') + F(K, P2, R, 'fh') + mat(K, 22, 20, R, 34, 22) + K.t(22, 96, `θ = ${v.th}°`, 's ta', 'start');
  };

  // 3 · componer: G gira 90°, E refleja en el eje x
  const P3 = pl({ x0: -4, x1: 4, y0: -3, y1: 3 }, 170, 110, 24);
  const G = [[0, -1], [1, 0]], E = [[1, 0], [0, -1]];
  const compone = (v, K) => {
    const pri = v.o > 0.5 ? E : G, seg = v.o > 0.5 ? G : E, M1 = mez(I, pri, v.a), M2 = mez(M1, mulm(seg, pri), v.b);
    let h = rej(K, P3) + Fb(K, P3, I, 'lm d') + F(K, P3, M2, 'fh') + Fb(K, P3, M2, 'la');
    h += K.t(12, 22, v.o > 0.5 ? 'primero E, luego G' : 'primero G, luego E', 's ta', 'start');
    return h + K.f(v.b, K.t(332, 22, v.o > 0.5 ? 'matriz GE' : 'matriz EG', 's to', 'end'));
  };

  // Problema: un brazo que gira 90° y alarga al doble
  const P4 = pl({ x0: -4, x1: 4, y0: -3, y1: 3 }, 170, 112, 26);
  const brazo = (v, K) => rej(K, P4) + caja('xl25c', P4, malla(K, P4, Mc(v)) + F(K, P4, Mc(v), 'fh')) + flP(K, P4, [v.a, v.b], 'la gr', 'T(e₁)') + flP(K, P4, [v.c, v.d], 'lg gr', 'T(e₂)')
    + mat(K, 22, 14, Mc(v), 30, 22);

  xpLec('lin-25', [
    ['Las columnas mandan',
      xpMira('dibujo', 'Toda transformación lineal del plano es una matriz. ¿De dónde salen sus números?', { dib: columnas, v: { t: 0, c: 0 }, alto: 220 }, [
        ['Mira solo dos flechas: e₁ = (1, 0) y e₂ = (0, 1). Con ellas se arma todo el plano.', { t: 0 }],
        ['Aplica T: e₁ va a (1, −1) y e₂ va a (2, 1). La rejilla y la F se deforman con ellas.', { t: 1 }],
        ['Esas dos flechas, puestas de pie, son las columnas de la matriz.', { c: 1 }, '$A = [\\,T(\\mathbf{e}_1)\\;\\; T(\\mathbf{e}_2)\\,]$'],
        ['Así A·(x, y) = x·T(e₁) + y·T(e₂): la matriz guarda lo que T le hace a la base.', {}],
        ['Para hallar la matriz de una T, basta preguntar a dónde van e₁ y e₂.', {}],
      ], 'La matriz estándar de $T$ tiene por columnas $T(\\mathbf{e}_1)$ y $T(\\mathbf{e}_2)$.'),
      xpHaz('dibujo', 'Una **cizalla vertical** deja $\\mathbf{e}_2$ quieto y baja $\\mathbf{e}_1$ una unidad. Arrastra $T(\\mathbf{e}_1)$ y $T(\\mathbf{e}_2)$ para armar su matriz.', { dib: colHaz, v: { a: 1, b: 0, c: 0, d: 1 }, alto: 220,
        manijas: asas(P1), cumple: v => v.a === 1 && v.b === -1 && v.c === 0 && v.d === 1, sol: { a: 1, b: -1, c: 0, d: 1 },
        lee: v => `Tu matriz: $\\begin{bmatrix} ${sg(v.a)} & ${sg(v.c)} \\\\ ${sg(v.b)} & ${sg(v.d)} \\end{bmatrix}$`,
        dice: v => (v.a === 1 && v.b === -1 && v.c === 0 && v.d === 1 ? 'e₁ bajó una unidad y e₂ se quedó: la F se inclina.' : 'e₂ no se mueve; e₁ baja una unidad.') },
        '$T(\\mathbf{e}_1) = (1, -1)$ y $T(\\mathbf{e}_2) = (0, 1)$ son las dos columnas de la matriz.')],
    ['Girar y reflejar',
      xpMira('dibujo', 'Un giro mueve $\\mathbf{e}_1$ y $\\mathbf{e}_2$ sobre el círculo. Sus columnas salen del coseno y el seno.', { dib: gira, v: { th: 0, r: 0 }, alto: 186 }, [
        ['Sin girar, la matriz es la identidad: e₁ y e₂ se quedan donde están.', { th: 0 }],
        ['Al girar 30°, e₁ va a (cos 30°, sen 30°) y e₂ a (−sen 30°, cos 30°).', { th: 30 }, '$R_\\theta = \\begin{bmatrix} \\cos\\theta & -\\operatorname{sen}\\theta \\\\ \\operatorname{sen}\\theta & \\cos\\theta \\end{bmatrix}$'],
        ['Con 90°, e₁ llega a e₂ y e₂ a −e₁: las entradas son 0, 1 y −1.', { th: 90 }],
        ['Con 180° todo se voltea: la matriz es −I.', { th: 180 }],
        ['Un espejo en el eje y deja e₂ y voltea e₁: columnas (−1, 0) y (0, 1). La F queda al revés.', { th: 0, r: 1 }],
      ], 'Un giro de $\\theta$ tiene columnas $(\\cos\\theta, \\operatorname{sen}\\theta)$ y $(-\\operatorname{sen}\\theta, \\cos\\theta)$.'),
      xpHaz('dibujo', 'Mueve $\\theta$ hasta que la matriz del giro sea $\\begin{bmatrix} 0 & 1 \\\\ -1 & 0 \\end{bmatrix}$.', { dib: giraHaz, v: { th: 0 }, metas: { th: 270 }, alto: 252,
        manijas: [{ k: 'th', min: 0, max: 330, paso: 30, et: 'θ' }],
        lee: v => `$\\theta = ${v.th}°$`,
        dice: v => (v.th === 270 ? 'e₁ baja a (0, −1): un giro de 270°, o 90° hacia la derecha.' : 'Mira a dónde debe ir e₁: la primera columna es (0, −1).') },
        'La primera columna, $(0, -1)$, es $\\mathbf{e}_1$ girado $270°$ (o $-90°$): $\\cos 270° = 0$ y $\\operatorname{sen} 270° = -1$.')],
    ['Componer es multiplicar',
      xpMira('dibujo', 'Hacer una transformación y luego otra es otra transformación. ¿Importa el orden?', { dib: compone, v: { a: 0, b: 0, o: 0 }, alto: 196 }, [
        ['G gira 90° y E refleja en el eje x. Primero aplica G a la F.', { a: 1 }],
        ['Ahora E: la F girada se refleja. El total es la matriz EG (lo primero va a la derecha).', { b: 1 }, '$(E \\circ G)(\\mathbf{x}) = EG\\,\\mathbf{x}$'],
        ['Empieza de nuevo, en el otro orden: primero E.', { o: 1, a: 0, b: 0 }],
        ['Y luego G. La F termina en otro lugar: GE no es EG.', { a: 1, b: 1 }],
        ['Componer es multiplicar matrices, y el orden importa.', {}],
      ], 'Hacer $A$ y luego $B$ es la matriz $BA$: lo primero va a la derecha, y en general $BA \\neq AB$.'),
      xpHaz('fichas', 'Primero se aplica $E$ (espejo en el eje $x$) y luego $G$ (giro de $90°$). Arrastra los factores de la **matriz total** en orden.', {
        slots: [{ x: 196, y: 70, w: 64, h: 42 }, { x: 266, y: 70, w: 64, h: 42 }],
        fichas: ['G', 'E', 'Gᵀ', 'I'], meta: ['G', 'E'], alto: 130,
        fondo: K => K.t(150, 76, 'total =', '', 'end') + K.t(231, 124, 'lo primero va a la derecha', 's tm') + K.t(170, 22, 'x → E → G', 's ta') },
        'El vector pasa primero por $E$ y luego por $G$: $G(E\\mathbf{x}) = (GE)\\mathbf{x}$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un brazo robótico **gira $90°$** a la izquierda y **alarga al doble** todo lo que toma. Arrastra $T(\\mathbf{e}_1)$ y $T(\\mathbf{e}_2)$ para armar su matriz.', { dib: brazo, v: { a: 1, b: 0, c: 0, d: 1 }, alto: 200,
        manijas: asas(P4), cumple: v => v.a === 0 && v.b === 2 && v.c === -2 && v.d === 0, sol: { a: 0, b: 2, c: -2, d: 0 },
        lee: v => `Tu matriz: $\\begin{bmatrix} ${sg(v.a)} & ${sg(v.c)} \\\\ ${sg(v.b)} & ${sg(v.d)} \\end{bmatrix}$`,
        dice: v => (v.a === 0 && v.b === 2 && v.c === -2 && v.d === 0 ? 'Girada y al doble: la F se levanta y crece.' : 'Gira cada flecha 90° y luego hazla el doble de larga.') },
        'Girado y al doble: $T(\\mathbf{e}_1) = (0, 2)$ y $T(\\mathbf{e}_2) = (-2, 0)$, es decir $2R_{90°}$.')],
  ], 'Las columnas de la matriz son las imágenes de la base; girar y reflejar son matrices, y componer es multiplicar.');
}
