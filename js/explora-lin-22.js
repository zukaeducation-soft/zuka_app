// Álgebra Lineal · explicación de lin-22 «Espacios fila, columna y nulo» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: una matriz trae tres espacios (lo que alcanza, lo que generan sus filas y lo que manda a cero), y la escalonada los
// lee todos de una vez. Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  const n2 = x => Math.round(x * 100) / 100;
  const ancho = s => { let w = 0; for (const ch of String(s)) w += /[0-9−\-+=]/.test(ch) ? 7.4 : /[a-zλ]/.test(ch) ? 6.6 : ch === '/' ? 4.6 : 7; return w; };
  function mat(K, x, y, M, o = {}) {
    const w = o.w || Math.max(24, ...M.flat().map(s => ancho(sg(s)) + 12)), h = o.h || 22, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
    let s = o.et ? K.t(x - 6, y + H / 2 + 5, o.et, 'tm', 'end') : '';
    for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
    for (let j = 0; j < n; j++) { const c = o.col?.(j); if (c) s += K.r(x + 7 + j * w, y + 2, w, H - 4, c, 4); }
    s += K.pl([[x + 6, y], [x, y], [x, y + H], [x + 6, y + H]], 'lk-cb') + K.pl([[x + W - 6, y], [x + W, y], [x + W, y + H], [x + W - 6, y + H]], 'lk-cb');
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
  function corta(P, d) {
    let a = -1e9, b = 1e9;
    for (const [i, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) {
      if (Math.abs(d[i]) < 1e-12) continue;
      const ta = lo / d[i], tb = hi / d[i];
      a = Math.max(a, Math.min(ta, tb)); b = Math.min(b, Math.max(ta, tb));
    }
    return [[a * d[0], a * d[1]], [b * d[0], b * d[1]]];
  }
  const recta = (K, P, d, cls) => { const [p, q] = corta(P, d); return K.l(P.X(p[0]), P.Y(p[1]), P.X(q[0]), P.Y(q[1]), cls); };

  // 1 · tres espacios de M = [[1, −1], [−2, 2]]: lo que alcanza, lo que generan sus filas y lo que manda a cero
  const P1 = plano({ x0: -5, x1: 5, y0: -4, y1: 4 }, 170, 118, 24);
  const tres = (v, K) => {
    let h = rejilla(K, P1) + mat(K, 34, 6, [[1, -1], [-2, 2]], { et: 'M' });
    if (v.col > 0.5) h += fP(K, P1, [0, 0], [1, -2], 'lo gr', 'c₁') + fP(K, P1, [0, 0], [-1, 2], 'lo gr', 'c₂', -1);
    if (v.colL > 0.5) h += recta(K, P1, [1, -2], 'lo') + K.t(332, 214, 'Col M: y = −2x', 's to', 'end');
    if (v.nul > 0.5) h += recta(K, P1, [1, 1], 'lg') + fP(K, P1, [0, 0], [2, 2], 'lg gr', '(2, 2)') + K.t(332, 18, 'Nul M: y = x', 's tg', 'end');
    if (v.fil > 0.5) h += recta(K, P1, [1, -1], 'lf') + K.t(332, 36, 'Fil M: y = −x', 's tf', 'end');
    if (v.perp > 0.5) h += K.t(8, 214, 'Fil M ⟂ Nul M', 's ta', 'start');
    return h;
  };
  const nulM = (v, K) => {
    const y = [v.x - v.y, -2 * v.x + 2 * v.y];
    return rejilla(K, P1) + mat(K, 34, 6, [[1, -1], [-2, 2]], { et: 'M' }) + fP(K, P1, [0, 0], [v.x, v.y], 'la gr', 'x')
      + K.r(214, 6, 120, 40, 'fc', 6) + K.t(274, 22, `x = (${sg(v.x)}, ${sg(v.y)})`, 's ta') + K.t(274, 39, `M·x = (${sg(y[0])}, ${sg(y[1])})`, `s ${y[0] || y[1] ? 'tm' : 'to'}`);
  };

  // 2 · la escalonada: pivotes, columnas de A, filas de R y la relación entre columnas
  const A2 = [[1, -1, 2, 1], [2, -2, 5, 4], [-1, 1, -1, 1]], R2 = [[1, -1, 0, -3], [0, 0, 1, 2], [0, 0, 0, 0]], PV = [0, 2];
  const lee = (v, K) => {
    let h = mat(K, 34, 8, A2, { et: 'A', col: j => (v.cola > 0.5 && PV.includes(j) ? 'fh' : '') });
    if (v.r > 0.5) h += mat(K, 204, 8, R2, { et: 'R', col: j => (v.piv > 0.5 && v.cola < 0.5 && PV.includes(j) ? 'fh' : ''), fila: i => (v.fil > 0.5 && i < 2 ? 'fh' : ''), cls: (i, j) => (v.piv > 0.5 && PV[i] === j ? 'ta' : '') });
    if (v.piv > 0.5) h += K.t(170, 116, 'pivotes en las columnas 1 y 3', 's ta');
    if (v.cola > 0.5) h += K.t(8, 142, 'base de Col A: (1, 2, −1) y (2, 5, −1)', 's to', 'start');
    if (v.fil > 0.5) h += K.t(8, 166, 'base de Fil A: (1, −1, 0, −3) y (0, 0, 1, 2)', 's tf', 'start');
    if (v.rel > 0.5) h += K.t(8, 190, 'la columna 2 de R es −1·e₁: en A, c₂ = −c₁', 's tm', 'start');
    return h;
  };

  // 3 · lo libre es el nulo
  const libre = (v, K) => {
    let h = mat(K, 34, 8, R2.slice(0, 2), { et: 'R', col: j => (v.lib > 0.5 && !PV.includes(j) ? 'fh' : '') });
    if (v.lib > 0.5) h += K.t(332, 24, 'libres: x₂ y x₄', 's ta', 'end');
    if (v.e1 > 0.5) h += K.t(332, 46, 'x₁ = x₂ + 3x₄', 's tm', 'end') + K.t(332, 64, 'x₃ = −2x₄', 's tm', 'end');
    if (v.v1 > 0.5) h += K.t(8, 104, 'x₂ = 1, x₄ = 0', 's tm', 'start') + mat(K, 40, 112, [[1], [1], [0], [0]]);
    if (v.v2 > 0.5) h += K.t(170, 104, 'x₂ = 0, x₄ = 1', 's tm', 'start') + mat(K, 200, 112, [[3], [0], [-2], [1]]);
    if (v.dim > 0.5) h += K.t(170, 222, 'dos libres → dim Nul A = 2', 's to');
    return h;
  };

  // 4 · rango + nulidad: las columnas se reparten
  const B4 = [1, 0, 1, 0, 0, 1];   // columnas pivote de una matriz 3×6 de rango 3
  const reparte = (v, K) => {
    let h = K.t(170, 20, 'una matriz 3×6: una casilla por columna', 's tm');
    B4.forEach((piv, j) => {
      const x = 30 + j * 47, cls = v.piv > 0.5 ? (piv ? 'fa' : v.lib > 0.5 ? 'fo' : 'fc') : 'fc';
      h += K.r(x, 40, 41, 40, cls, 6) + K.t(x + 20.5, 96, `c${'₁₂₃₄₅₆'[j]}`, 's tm');
    });
    if (v.piv > 0.5) h += K.t(30, 124, 'pivotes: rango 3', 's ta', 'start');
    if (v.lib > 0.5) h += K.t(310, 124, 'libres: nulidad 3', 's tg', 'end');
    if (v.suma > 0.5) h += K.t(170, 156, 'rango + nulidad = 3 + 3 = 6 columnas', 'to');
    if (v.fc > 0.5) h += K.t(170, 186, 'dim Col A = dim Fil A = rango', 's tm');
    return h;
  };
  const barra = (v, K) => {
    let h = K.t(170, 20, 'matriz 5×9 de rango 4', 's tm');
    for (let j = 0; j < 9; j++) h += K.r(16 + j * 34, 40, 30, 36, j < 4 ? 'fa' : j < 4 + v.k ? 'fo' : 'fc', 6);
    return h + K.t(170, 100, `rango 4 + nulidad ${v.k} = ${4 + v.k}`, `s ${4 + v.k === 9 ? 'to' : 'tm'}`);
  };

  // Problema: cajas de café y azúcar (Col M, una recta)
  const P5 = plano({ x0: -1, x1: 6, y0: -1, y1: 8 }, 40, 210, 22);
  const cajas = (v, K) => {
    const b = [v.k, 4];
    let h = rejilla(K, P5) + fP(K, P5, [0, 0], [1, 2], 'lg gr', 'caja A', -1) + fP(K, P5, [0, 0], [3, 6], 'lo gr', 'caja B');
    h += K.c(P5.X(b[0]), P5.Y(b[1]), 6, 'fF') + K.t(P5.X(b[0]) + 9, P5.Y(b[1]) + 5, `(${sg(v.k)}, 4)`, 's tf', 'start');
    return h + K.t(332, 18, 'x: café (kg) · y: azúcar (kg)', 's tm', 'end');
  };

  xpLec('lin-22', [
    ['Tres espacios de una matriz',
      xpMira('dibujo', 'Una matriz trae **tres** espacios: lo que alcanza, lo que generan sus filas y lo que manda a cero.', { dib: tres, v: { col: 0, colL: 0, nul: 0, fil: 0, perp: 0 }, alto: 226 }, [
        ['Mira M: sus columnas son c₁ = (1, −2) y c₂ = (−1, 2). Son opuestas.', { col: 1 }],
        ['Todo M·x es una mezcla de c₁ y c₂: cae en esta recta. Ese es el espacio columna.', { colL: 1 }, '$M\\mathbf{x} = x_1\\mathbf{c}_1 + x_2\\mathbf{c}_2$'],
        ['M manda a cero los x con x₁ = x₂: la recta y = x, el espacio nulo.', { nul: 1 }, '$M(2, 2) = (0, 0)$'],
        ['Las filas (1, −1) y (−2, 2) generan otra recta: el espacio fila.', { fil: 1 }],
        ['Curioso: la recta de las filas es perpendicular a la del nulo. Cada fila por x da cero.', { perp: 1 }],
      ], 'Col A: lo que A alcanza. Fil A: lo que generan sus filas. Nul A: los x con Ax = 0.'),
      xpHaz('dibujo', 'Arrastra la punta de $\\mathbf{x}$ hasta un vector del **espacio nulo** de $M$ cuya primera coordenada sea 3.', { dib: nulM, v: { x: 1, y: -2 }, metas: { x: 3, y: 3 }, alto: 226,
        manijas: [{ k: ['x', 'y'], min: [-5, -4], max: [5, 4], paso: 1, en: v => [P1.X(v.x), P1.Y(v.y)], de: (x, y) => [(x - P1.ox) / P1.u, (P1.oy - y) / P1.u] }],
        lee: v => `$M\\mathbf{x} = (${v.x - v.y}, ${-2 * v.x + 2 * v.y})$`,
        dice: v => (v.x === 3 && v.y === 3 ? 'M·(3, 3) = (0, 0): está en el espacio nulo.' : v.x === v.y ? 'Va bien: M·x = 0. Ahora haz que la primera coordenada sea 3.' : 'M·x todavía no es cero: las dos coordenadas tienen que ser iguales.') },
        '$M\\mathbf{x} = \\mathbf{0}$ pide $x_1 = x_2$; con primera coordenada 3, $\\mathbf{x} = (3, 3)$.')],
    ['La escalonada lo dice todo',
      xpMira('dibujo', 'Escalonar $A$ hasta $R$ no cambia cómo se relacionan sus columnas: por eso $R$ **lee** los tres espacios.', { dib: lee, v: { r: 0, piv: 0, cola: 0, fil: 0, rel: 0 }, alto: 204 }, [
        ['Se escalona A con operaciones de fila hasta llegar a R.', { r: 1 }],
        ['R tiene pivotes en las columnas 1 y 3: el rango es 2.', { piv: 1 }],
        ['Las columnas 1 y 3 de A, no de R, son base del espacio columna.', { cola: 1 }],
        ['Las filas no nulas de R son base del espacio fila: escalonar no lo cambia.', { fil: 1 }],
        ['Y una columna sin pivote dice cómo se arma: c₂ = −c₁, en R y también en A.', { rel: 1 }, '$(-1, -2, 1) = -(1, 2, -1)$'],
      ], 'Columnas pivote de A: base de Col A. Filas no nulas de R: base de Fil A. Las dos tienen tantos vectores como pivotes.'),
      xpHaz('fichas', 'Arriba están $B$ y su escalonada $R$. Arma una base de $\\operatorname{Col} B$ con las columnas pivote, en orden.', {
        slots: [{ x: 98, y: 112, w: 120, h: 40, et: 'primera' }, { x: 242, y: 112, w: 120, h: 40, et: 'segunda' }],
        fichas: ['(1, 2, 3)', '(0, 1, 1)', '(2, 4, 6)', '(1, 0, 0)', '(0, 0, 1)'], meta: ['(1, 2, 3)', '(0, 1, 1)'], alto: 166,
        fondo: K => mat(K, 40, 6, [[1, 2, 0], [2, 4, 1], [3, 6, 1]], { et: 'B' }) + mat(K, 210, 6, [[1, 2, 0], [0, 0, 1], [0, 0, 0]], { et: 'R' }) },
        'Pivotes en las columnas 1 y 3: la base son esas columnas de $B$, $(1, 2, 3)$ y $(0, 1, 1)$, no las de $R$.')],
    ['Lo libre es el nulo',
      xpMira('dibujo', 'Cada columna **sin** pivote es una variable libre, y cada libre aporta un vector a la base del nulo.', { dib: libre, v: { lib: 0, e1: 0, v1: 0, v2: 0, dim: 0 }, alto: 232 }, [
        ['Con la R de antes, las columnas 2 y 4 no tienen pivote: x₂ y x₄ quedan libres.', { lib: 1 }],
        ['Las ecuaciones de R despejan las demás en función de las libres.', { e1: 1 }, '$x_1 = x_2 + 3x_4,\\ x_3 = -2x_4$'],
        ['Con x₂ = 1 y x₄ = 0 sale el vector (1, 1, 0, 0).', { v1: 1 }],
        ['Con x₂ = 0 y x₄ = 1 sale (3, 0, −2, 1).', { v2: 1 }],
        ['Dos libres, dos vectores: la nulidad de A es 2.', { dim: 1 }],
      ], 'Una variable libre por columna sin pivote; con cada una en 1 y las demás en 0 sale la base de Nul A.'),
      xpHaz('fichas', 'Con $R = \\begin{bmatrix} 1 & 0 & 2 \\\\ 0 & 1 & -1 \\end{bmatrix}$ la libre es $x_3$. Completa el vector del nulo con $x_3 = 1$.', {
        slots: [{ x: 120, y: 34, w: 52, h: 36, et: 'x₁', ex: -44, ey: 5 }, { x: 120, y: 80, w: 52, h: 36, et: 'x₂', ex: -44, ey: 5 }, { x: 120, y: 126, w: 52, h: 36, et: 'x₃', ex: -44, ey: 5 }],
        fichas: ['−2', '1', '1', '2', '−1', '0'], meta: ['−2', '1', '1'], alto: 150,
        fondo: K => K.t(196, 58, 'x₁ + 2x₃ = 0', 's tm', 'start') + K.t(196, 104, 'x₂ − x₃ = 0', 's tm', 'start') },
        'De $R$: $x_1 = -2x_3$ y $x_2 = x_3$. Con $x_3 = 1$ el vector es $(-2, 1, 1)$.')],
    ['Rango y nulidad',
      xpMira('dibujo', 'Las columnas de una matriz se reparten: unas tienen pivote y las otras quedan libres.', { dib: reparte, v: { piv: 0, lib: 0, suma: 0, fc: 0 }, alto: 200 }, [
        ['Una matriz de 3×6 tiene seis columnas. Escalonada, tres de ellas tienen pivote.', { piv: 1 }],
        ['Las otras tres son variables libres: la nulidad es 3.', { lib: 1 }],
        ['Pivotes más libres son todas las columnas: rango + nulidad = 6.', { suma: 1 }, '$\\operatorname{rango} A + \\dim \\operatorname{Nul} A = n$'],
        ['Y como los pivotes dan las dos bases, Col A y Fil A tienen la misma dimensión.', { fc: 1 }],
      ], 'Rango + nulidad = número de columnas, y el espacio columna y el fila tienen la misma dimensión: el rango.'),
      xpHaz('dibujo', 'Una matriz $5 \\times 9$ tiene rango 4. Ajusta la **nulidad**.', { dib: barra, v: { k: 0 }, metas: { k: 5 }, alto: 120,
        manijas: [{ k: 'k', min: 0, max: 9, paso: 1, et: 'nulidad' }],
        lee: v => `$4 + ${v.k} = ${4 + v.k}$`,
        dice: v => (v.k === 5 ? 'Rango 4 y nulidad 5 suman las 9 columnas.' : `Con nulidad ${v.k} la suma da ${4 + v.k}; debe dar 9, las columnas.`) },
        '$\\dim \\operatorname{Nul} A = 9 - 4 = 5$: cuentan las columnas, no las filas.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una caja A trae 1 kg de café y 2 de azúcar; una caja B, 3 y 6. Con azúcar 4 kg, ¿cuánto café pedir para que el pedido se arme con cajas?', { dib: cajas, v: { k: 5 }, metas: { k: 2 }, alto: 238,
        manijas: [{ k: 'k', min: 0, max: 6, paso: 1, et: 'kg de café del pedido' }],
        lee: v => `$(${v.k}, 4) ${v.k === 2 ? '\\in' : '\\notin'} \\operatorname{Col} M$`,
        dice: v => (v.k === 2 ? 'Con 2 kg de café el pedido cae en la recta de las cajas: se puede armar.' : 'Ese punto está fuera de la recta de las cajas: ninguna mezcla lo da.') },
        'Las dos cajas están en la recta $y = 2x$: $\\operatorname{Col} M$ es esa recta. Con 4 kg de azúcar, el café debe ser 2 kg.')],
  ], 'Col A, Fil A y Nul A salen de la escalonada: los pivotes dan el rango, lo libre la nulidad, y juntos suman las columnas.');
}
