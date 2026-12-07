// Álgebra Lineal · explicación de lin-23 «Coordenadas y cambio de base» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: la misma flecha tiene una receta en cada rejilla; las coordenadas se hallan con un sistema y una matriz traduce de una
// base a otra. Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  const n2 = x => Math.round(x * 100) / 100;
  const ancho = s => { let w = 0; for (const ch of String(s)) w += /[0-9−\-+=]/.test(ch) ? 7.4 : /[a-zλ]/.test(ch) ? 6.6 : ch === '/' ? 4.6 : 7; return w; };
  function mat(K, x, y, M, o = {}) {
    const w = o.w || Math.max(24, ...M.flat().map(s => ancho(sg(s)) + 12)), h = o.h || 22, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
    let s = o.et ? K.t(x - 6, y + H / 2 + 5, o.et, 'tm', 'end') : '';
    for (let j = 0; j < n; j++) { const c = o.col?.(j); if (c) s += K.r(x + 7 + j * w, y + 2, w, H - 4, c, 4); }
    s += K.pl([[x + 6, y], [x, y], [x, y + H], [x + 6, y + H]], 'lk-cb') + K.pl([[x + W - 6, y], [x + W, y], [x + W, y + H], [x + W - 6, y + H]], 'lk-cb');
    if (o.aug != null) s += K.l(x + 7 + o.aug * w, y + 5, x + 7 + o.aug * w, y + H - 5, 'lm');
    M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, sg(e), o.cls?.(i, j) || ''); }));
    return s;
  }
  const plano = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  function rejilla(K, P) {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  }
  const RELLENO = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  function flecha(K, x1, y1, x2, y2, cls = 'la', et = '', lado = 1) {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELLENO[c]) || 'la';
    let h = K.l(x1, y1, bx, by, `${cls} gv`) + `<polygon class="xf ${RELLENO[base]}" points="${n2(x2)},${n2(y2)} ${n2(bx - s * Math.sin(a))},${n2(by + s * Math.cos(a))} ${n2(bx + s * Math.sin(a))},${n2(by - s * Math.cos(a))}"/>`;
    if (et) h += K.t(x2 + 12 * Math.cos(a) - lado * 10 * Math.sin(a), y2 + 12 * Math.sin(a) + lado * 10 * Math.cos(a) + 4, et, { lg: 'tg', lf: 'tf', lo: 'to', lm: 'tm' }[base] || 'ta');
    return h;
  }
  const fP = (K, P, a, b, cls, et, lado) => flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, lado);
  function corta(P, p0, d) {
    let a = -1e9, b = 1e9;
    for (const [i, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) {
      if (Math.abs(d[i]) < 1e-12) { if (p0[i] < lo - 1e-9 || p0[i] > hi + 1e-9) return null; continue; }
      const ta = (lo - p0[i]) / d[i], tb = (hi - p0[i]) / d[i];
      a = Math.max(a, Math.min(ta, tb)); b = Math.min(b, Math.max(ta, tb));
    }
    return a > b ? null : [[p0[0] + a * d[0], p0[1] + a * d[1]], [p0[0] + b * d[0], p0[1] + b * d[1]]];
  }
  function oblicua(K, P, b1, b2, cls = 'la') {
    let h = '';
    const seg = (p0, d) => { const s = corta(P, p0, d); if (s) h += K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls); };
    for (let k = -14; k <= 14; k++) { seg([k * b1[0], k * b1[1]], b2); seg([k * b2[0], k * b2[1]], b1); }
    return `<g opacity="0.55">${h}</g>`;
  }
  const comb = (c, B) => B[0].map((_, i) => B.reduce((s, b, k) => s + c[k] * b[i], 0));
  // Ruta c₁b₁ y luego c₂b₂, punta con cola.
  const ruta = (K, P, b1, b2, c, cls1 = 'lg', cls2 = 'lo') => { const m = comb([c[0], 0], [b1, b2]), e = comb(c, [b1, b2]); return fP(K, P, [0, 0], m, `${cls1} gr`, '') + fP(K, P, m, e, `${cls2} gr`, ''); };

  // 1 · una receta por base: (4, 5) en la estándar y en B = {(2, 1), (1, 2)}
  const P1 = plano({ x0: -1, x1: 6, y0: -1, y1: 6 }, 60, 196, 26);
  const B1 = [[2, 1], [1, 2]];
  const receta = (v, K) => {
    let h = rejilla(K, P1);
    if (v.ob > 0.5) h += oblicua(K, P1, ...B1, 'lg') + fP(K, P1, [0, 0], B1[0], 'lg gr', 'b₁', -1) + fP(K, P1, [0, 0], B1[1], 'lo gr', 'b₂');
    if (v.est > 0.5 && v.ob < 0.5) h += K.pl([[P1.X(0), P1.Y(0)], [P1.X(4), P1.Y(0)], [P1.X(4), P1.Y(5)]], 'la gr d') + K.t(332, 40, '4e₁ + 5e₂', 's ta', 'end');
    if (v.ruta > 0.5) h += ruta(K, P1, ...B1, [1, 2]) + K.t(332, 40, '1·b₁ + 2·b₂', 's tg', 'end');
    if (v.nota > 0.5) h += K.t(332, 62, '[v]_B = (1, 2)', 's to', 'end');
    return h + K.c(P1.X(4), P1.Y(5), 6, 'fF') + K.t(332, 18, 'v = (4, 5)', 's tf', 'end');
  };
  const P1b = plano({ x0: -1, x1: 10, y0: -1, y1: 10 }, 40, 214, 19);
  const nudos = (v, K) => {
    const q = comb([v.c1, v.c2], B1);
    return rejilla(K, P1b) + oblicua(K, P1b, ...B1, 'lg') + fP(K, P1b, [0, 0], B1[0], 'lg gr', 'b₁', -1) + fP(K, P1b, [0, 0], B1[1], 'lo gr', 'b₂')
      + K.c(P1b.X(5), P1b.Y(4), 6, 'fF') + K.t(P1b.X(5) + 9, P1b.Y(4) + 14, 'w = (5, 4)', 's tf', 'start')
      + K.c(P1b.X(q[0]), P1b.Y(q[1]), 4, 'fA') + K.t(332, 18, `en B: (${sg(v.c1)}, ${sg(v.c2)})`, 's ta', 'end') + K.t(332, 36, `= (${sg(q[0])}, ${sg(q[1])})`, 's tm', 'end');
  };

  // 2 · hallar coordenadas: un sistema con los vectores de B por columnas
  const sistema = (v, K) => {
    let h = K.t(170, 20, 'B = {(1, 3), (2, 1)},  v = (4, 7)', 's ta');
    if (v.ec > 0.5) h += K.t(170, 46, 'c₁(1, 3) + c₂(2, 1) = (4, 7)', 's tm');
    if (v.aug > 0.5) h += mat(K, 40, 62, [[1, 2, 4], [3, 1, 7]], { aug: 2, col: j => (j < 2 ? '' : 'fh') });
    if (v.red > 0.5) h += K.t(170, 92, '→', 'tm') + mat(K, 200, 62, [[1, 0, 2], [0, 1, 1]], { aug: 2 });
    if (v.res > 0.5) h += K.t(170, 146, '[v]_B = (2, 1)', 'to');
    if (v.chk > 0.5) h += K.t(170, 176, '2(1, 3) + 1(2, 1) = (4, 7)', 's tg');
    return h;
  };

  // 3 · la matriz de cambio: sus columnas son los vectores de B
  const P3 = plano({ x0: -2, x1: 3, y0: -1, y1: 5 }, 200, 196, 28);
  const B3 = [[1, 1], [-1, 2]];
  const cambio = (v, K) => {
    let h = rejilla(K, P3) + fP(K, P3, [0, 0], B3[0], 'lg gr', 'b₁', -1) + fP(K, P3, [0, 0], B3[1], 'lo gr', 'b₂');
    h += mat(K, 34, 20, [[1, -1], [1, 2]], { et: 'P', col: j => (v.col > 0.5 ? (j ? 'fh' : 'fh') : '') });
    if (v.col > 0.5) h += K.t(48, 92, 'b₁', 's tg') + K.t(80, 92, 'b₂', 's to');
    if (v.mult > 0.5) h += K.t(14, 124, 'P·(2, 1) = 2b₁ + 1b₂', 's ta', 'start') + K.t(14, 144, '= (1, 4)', 's ta', 'start');
    if (v.walk > 0.5) h += ruta(K, P3, ...B3, [2, 1]) + K.c(P3.X(1), P3.Y(4), 5, 'fF');
    if (v.inv > 0.5) h += K.t(14, 176, 'de vuelta: P⁻¹·(1, 4) = (2, 1)', 's tf', 'start');
    return h;
  };

  // 4 · coordenadas de polinomios
  const pol = (v, K) => {
    let h = K.t(170, 22, 'B = {1, x − 1, (x − 1)²}', 's ta') + K.t(170, 48, 'p = 2 + 3x + x²', 'tf');
    if (v.t > 0.5) h += K.t(170, 80, 'con t = x − 1, es decir x = t + 1', 's tm');
    if (v.sus > 0.5) h += K.t(170, 106, 'p = 2 + 3(t + 1) + (t + 1)²', 's tm');
    if (v.ord > 0.5) h += K.t(170, 132, '= 6 + 5t + t²', 's tm');
    if (v.res > 0.5) h += K.t(170, 164, '[p]_B = (6, 5, 1)', 'to');
    return h;
  };

  // Problema: dos tintas
  const P5 = plano({ x0: -1, x1: 9, y0: -1, y1: 7 }, 40, 206, 24);
  const TA = [2, 1], TB = [1, 2];
  const tintas = (v, K) => {
    const q = comb([v.a, v.b], [TA, TB]);
    return rejilla(K, P5) + ruta(K, P5, TA, TB, [v.a, v.b]) + fP(K, P5, [0, 0], TA, 'lg gr', 'A', -1) + fP(K, P5, [0, 0], TB, 'lo gr', 'B')
      + K.c(P5.X(7), P5.Y(5), 7, 'fF') + K.t(P5.X(7), P5.Y(5) - 12, 'pedido (7, 5)', 's tf')
      + K.t(332, 18, `${v.a} de A + ${v.b} de B = (${q[0]}, ${q[1]})`, 's ta', 'end') + K.t(332, 36, 'x: rojo · y: azul', 's tm', 'end');
  };

  xpLec('lin-23', [
    ['Una receta por base',
      xpMira('dibujo', 'Las coordenadas de un vector son una **receta**: cuántos pasos dar con cada vector de la base.', { dib: receta, v: { est: 0, ob: 0, ruta: 0, nota: 0 }, alto: 226 }, [
        ['En la cuadrícula de siempre, v = (4, 5) son 4 pasos de e₁ y 5 de e₂.', { est: 1 }],
        ['Ahora la base B = {(2, 1), (1, 2)} dibuja otra rejilla, inclinada.', { ob: 1 }],
        ['Sobre esa rejilla, v se alcanza con 1 paso de b₁ y 2 pasos de b₂.', { ruta: 1 }, '$(4, 5) = 1(2, 1) + 2(1, 2)$'],
        ['Esos pesos son las coordenadas de v en B: se escriben [v]_B = (1, 2).', { nota: 1 }],
        ['La flecha no cambió. Cambió la rejilla con que se mide, y con ella la receta.', {}],
      ], 'Las coordenadas [v]_B son los pesos de la única combinación de la base que da v.'),
      xpHaz('dibujo', 'Con la misma base $B$, arrastra el punto por los nudos de su rejilla hasta $\\mathbf{w} = (5, 4)$.', { dib: nudos, v: { c1: 0, c2: 2 }, metas: { c1: 2, c2: 1 }, alto: 226,
        manijas: [{ k: ['c1', 'c2'], min: [0, 0], max: [3, 3], paso: 1, en: v => { const q = comb([v.c1, v.c2], B1); return [P1b.X(q[0]), P1b.Y(q[1])]; },
          de: (x, y) => { const X = (x - P1b.ox) / P1b.u, Y = (P1b.oy - y) / P1b.u; return [(2 * X - Y) / 3, (2 * Y - X) / 3]; } }],
        lee: v => `$[\\mathbf{w}]_B \\stackrel{?}{=} (${v.c1}, ${v.c2})$`,
        dice: v => (v.c1 === 2 && v.c2 === 1 ? 'Llegaste: w = 2b₁ + 1b₂, así que [w]_B = (2, 1).' : 'Ese nudo no es w: cuenta pasos sobre las rayas inclinadas.') },
        '$2(2, 1) + 1(1, 2) = (5, 4)$: $[\\mathbf{w}]_B = (2, 1)$.')],
    ['Hallarlas: un sistema',
      xpMira('dibujo', 'Para hallar la receta sin dibujo se resuelve un **sistema**: los vectores de la base van como columnas.', { dib: sistema, v: { ec: 0, aug: 0, red: 0, res: 0, chk: 0 }, alto: 190 }, [
        ['Se busca c₁ y c₂ con c₁(1, 3) + c₂(2, 1) = (4, 7).', { ec: 1 }],
        ['La aumentada lleva b₁ y b₂ como columnas y v al final.', { aug: 1 }],
        ['Se escalona hasta que a la izquierda quede la identidad.', { red: 1 }],
        ['La última columna son las coordenadas: [v]_B = (2, 1).', { res: 1 }],
        ['Siempre conviene comprobar armando la combinación.', { chk: 1 }, '$2(1, 3) + 1(2, 1) = (4, 7)$'],
      ], 'Coordenadas en B: se resuelve la aumentada [b₁ … bₙ | v]; como B es base, la solución es única.'),
      xpHaz('fichas', 'Con $B = \\{(1, 0), (1, 2)\\}$, arrastra las coordenadas de $\\mathbf{v} = (3, 4)$ en esa base.', {
        slots: [{ x: 120, y: 60, w: 52, h: 40, et: 'c₁' }, { x: 220, y: 60, w: 52, h: 40, et: 'c₂' }],
        fichas: ['1', '2', '3', '4', '−1'], meta: ['1', '2'], alto: 104,
        fondo: K => K.t(170, 18, 'c₁(1, 0) + c₂(1, 2) = (3, 4)', 's tm') },
        'La segunda coordenada solo la da $(1, 2)$: $2c_2 = 4$, $c_2 = 2$. Luego $c_1 + 2 = 3$, $c_1 = 1$.')],
    ['La matriz de cambio',
      xpMira('dibujo', 'Una matriz guarda la base y **traduce** coordenadas en $B$ a coordenadas estándar.', { dib: cambio, v: { col: 0, mult: 0, walk: 0, inv: 0 }, alto: 226 }, [
        ['Con B = {(1, 1), (−1, 2)}, la matriz P lleva b₁ y b₂ como columnas.', { col: 1 }],
        ['Multiplicar P por unas coordenadas arma la combinación: P·(2, 1) = 2b₁ + b₂.', { mult: 1 }],
        ['En el plano: dos pasos de b₁ y uno de b₂ llegan a (1, 4).', { walk: 1 }],
        ['Para volver de la estándar a B se usa la inversa de P.', { inv: 1 }, '$P^{-1}(1, 4) = (2, 1)$'],
      ], 'P con los vectores de B por columnas cumple x = P[x]_B; para ir al revés se usa P⁻¹.'),
      xpHaz('fichas', 'Llena la matriz $P$ que lleva coordenadas en $B = \\{(2, 1), (1, 1)\\}$ a coordenadas estándar.', {
        slots: [{ x: 140, y: 40, w: 52, h: 38 }, { x: 200, y: 40, w: 52, h: 38 }, { x: 140, y: 86, w: 52, h: 38 }, { x: 200, y: 86, w: 52, h: 38 }],
        fichas: ['2', '1', '1', '1', '0', '3'], meta: ['2', '1', '1', '1'], alto: 116,
        fondo: K => K.t(96, 68, 'P =', 'tm', 'end') + K.pl([[114, 16], [108, 16], [108, 110], [114, 110]], 'lk-cb') + K.pl([[226, 16], [232, 16], [232, 110], [226, 110]], 'lk-cb') + K.t(140, 12, 'b₁', 's tg') + K.t(200, 12, 'b₂', 's to') },
        'Las columnas de $P$ son los vectores de $B$: $P = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$.')],
    ['Más allá de las flechas',
      xpMira('dibujo', 'Las coordenadas funcionan en cualquier espacio con base, también en los **polinomios**.', { dib: pol, v: { t: 0, sus: 0, ord: 0, res: 0 }, alto: 182 }, [
        ['Una base de P₂ centrada en 1: sus piezas son 1, x − 1 y (x − 1)².', { t: 1 }],
        ['Se reescribe p poniendo x = t + 1 en todas partes.', { sus: 1 }],
        ['Al desarrollar y agrupar queda en potencias de t = x − 1.', { ord: 1 }, '$2 + 3t + 3 + t^2 + 2t + 1$'],
        ['Los coeficientes son las coordenadas: [p]_B = (6, 5, 1).', { res: 1 }],
      ], 'En P₂ las coordenadas son los coeficientes de p escrito con las piezas de la base.'),
      xpHaz('fichas', 'Con $B = \\{1,\\ 1 + x\\}$ en $P_1$, arrastra las coordenadas de $p = 4 + 3x$.', {
        slots: [{ x: 120, y: 60, w: 52, h: 40, et: 'de 1' }, { x: 220, y: 60, w: 52, h: 40, et: 'de 1 + x' }],
        fichas: ['1', '3', '4', '−1'], meta: ['1', '3'], alto: 104,
        fondo: K => K.t(170, 18, 'c₁·1 + c₂(1 + x) = 4 + 3x', 's tm') },
        'Solo $1 + x$ trae $x$: $c_2 = 3$. Su parte constante es 3, así que $c_1 = 4 - 3 = 1$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'La tinta A aporta 2 de rojo y 1 de azul; la B, 1 de rojo y 2 de azul. ¿Cuánto de cada una da el tono (7, 5)? Ajusta las dos cantidades.', { dib: tintas, v: { a: 1, b: 1 }, metas: { a: 3, b: 1 }, alto: 222,
        manijas: [{ k: 'a', min: 0, max: 4, paso: 1, et: 'tinta A' }, { k: 'b', min: 0, max: 4, paso: 1, et: 'tinta B' }],
        lee: v => `$${v.a}(2, 1) + ${v.b}(1, 2) = (${2 * v.a + v.b}, ${v.a + 2 * v.b})$`,
        dice: v => (v.a === 3 && v.b === 1 ? '3 de A y 1 de B dan (7, 5): son las coordenadas del tono en la base de las tintas.' : 'La mezcla todavía no da (7, 5).') },
        '$2a + b = 7$ y $a + 2b = 5$: $a = 3$, $b = 1$. El tono tiene coordenadas $(3, 1)$ en la base $\\{A, B\\}$.')],
  ], 'Las coordenadas son la receta de un vector en una base: se hallan con un sistema y una matriz de cambio las traduce.');
}
