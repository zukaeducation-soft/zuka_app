// Álgebra Lineal · explicación de lin-3 «Ortogonalidad, proyecciones, rectas y planos» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: perpendicular es producto punto cero; la proyección es la sombra que cae en ángulo recto; un plano en el
// espacio queda dicho por su normal, y de ella salen la distancia y el producto cruz. Los ejemplos no son los de los ejercicios.
// Piezas XPK (el kit LK de los juegos no se carga en las explicaciones).
{
  const sg = n => String(n).replace('-', '−');
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P, nums = true) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    if (!nums) return h;
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) if (x && x % 2 === 0) h += K.t(P.X(x), P.Y(0) + 13, sg(x), 's tm');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) if (y && y % 2 === 0) h += K.t(P.X(0) - 5, P.Y(y) + 4, sg(y), 's tm', 'end');
    return h;
  };
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' }, TX = { la: 'ta', lg: 'tg', lf: 'tf', lo: 'to', lm: 'tm' };
  // Flecha con punta llena entre dos puntos en píxeles.
  const flx = (K, x1, y1, x2, y2, cls = 'la', et = '') => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const g = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(g), by = y2 - hd * Math.sin(g), c = cls.split(' ')[0];
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(g), by + s * Math.cos(g)], [bx + s * Math.sin(g), by - s * Math.cos(g)]], RELL[c] || 'fAi')
      + (et ? K.t(x2 + 12 * Math.cos(g) - 10 * Math.sin(g), y2 + 12 * Math.sin(g) + 10 * Math.cos(g) + 4, et, TX[c] || 'ta') : '');
  };
  const fl = (K, P, a, b, cls, et) => flx(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et);
  // Escuadra del ángulo recto en el vértice V (px) entre las direcciones a y b (px).
  const escuadra = (K, V, a, b, s = 9) => {
    const na = Math.hypot(...a) || 1, nb = Math.hypot(...b) || 1, A = [a[0] / na * s, a[1] / na * s], B = [b[0] / nb * s, b[1] / nb * s];
    return K.pl([[V[0] + A[0], V[1] + A[1]], [V[0] + A[0] + B[0], V[1] + A[1] + B[1]], [V[0] + B[0], V[1] + B[1]]], 'lm');
  };
  // Cámara 3D (x a la derecha-adelante, y al fondo, z arriba), como la del kit de los juegos.
  const AZ = 35 * Math.PI / 180, EL = 22 * Math.PI / 180, CA = Math.cos(AZ), SA = Math.sin(AZ), CE = Math.cos(EL), SE = Math.sin(EL);
  const cam = (cx, cy, u) => ({ cx, cy, u, P: ([x, y, z]) => [cx + (x * CA - y * SA) * u, cy - (z * CE - (x * SA + y * CA) * SE) * u] });
  const ejes = (K, C, L = 3.5) => [[L, 0, 0, 'x'], [0, L, 0, 'y'], [0, 0, L, 'z']].map(([x, y, z, e]) => {
    const a = C.P([0, 0, 0]), b = C.P([x, y, z]);
    return K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(b[0] + (e === 'z' ? 0 : 8), b[1] + (e === 'z' ? -6 : 4), e, 's tm');
  }).join('');
  const fl3 = (K, C, a, b, cls, et) => { const p = C.P(a), q = C.P(b); return flx(K, p[0], p[1], q[0], q[1], cls, et); };
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const uni = a => { const n = Math.sqrt(dot(a, a)); return a.map(x => x / n); };
  // Trozo del plano de normal n que pasa por O, de semilado s.
  const plano = (K, C, n, O, s, cls = 'fa') => {
    const e = Math.abs(n[2]) < 0.9 * Math.sqrt(dot(n, n)) ? [0, 0, 1] : [1, 0, 0], a = uni(cruz(n, e)), b = uni(cruz(n, a));
    const q = (i, j) => C.P([0, 1, 2].map(k => O[k] + s * (i * a[k] + j * b[k])));
    return K.p([q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)], cls);
  };
  const frac3 = k => (k % 3 === 0 ? `${k / 3}` : `${k}/3`);

  // 1 · perpendiculares: u = (2, 1), w = (−1, 2)
  const P1 = pl({ x0: -3, x1: 4, y0: -1, y1: 4 }, 120, 168, 30);
  const recto = (v, K) => {
    let h = rej(K, P1, false) + fl(K, P1, [0, 0], [2, 1], 'lg gr', 'u') + fl(K, P1, [0, 0], [-1, 2], 'la gr', 'w');
    h += K.f(v.e, escuadra(K, [P1.X(0), P1.Y(0)], [2, -1], [-1, -2], 11) + K.t(332, 16, '(2, 1) · (−1, 2) = −2 + 2 = 0', 's to', 'end'));
    h += K.f(v.p, fl(K, P1, [2, 1], [1, 3], 'la d') + fl(K, P1, [0, 0], [1, 3], 'lo gr', 'u + w') + K.t(332, 34, '‖u + w‖² = 10 = 5 + 5', 's to', 'end'));
    return h + K.f(v.c, K.c(P1.X(0), P1.Y(0), 5, 'fk') + K.t(P1.X(0) - 8, P1.Y(0) + 16, '0', 's', 'end'));
  };
  const P1b = pl({ x0: -4, x1: 4, y0: -4, y1: 4 }, 170, 118, 24);
  const busca = (v, K) => {
    const d = v.x + 3 * v.y, ok = d === 0 && (v.x || v.y);
    return rej(K, P1b) + K.l(P1b.X(-4 / 3), P1b.Y(-4), P1b.X(4 / 3), P1b.Y(4), 'lg d') + fl(K, P1b, [0, 0], [1, 3], 'lg gr', '(1, 3)')
      + fl(K, P1b, [0, 0], [v.x, v.y], 'la gr', 'w') + (ok ? escuadra(K, [P1b.X(0), P1b.Y(0)], [1, -3], [v.x, -v.y], 10) : '')
      + K.t(332, 16, `(1, 3) · w = ${sg(d)}`, ok ? 'to' : 'ta', 'end');
  };

  // 2 · la sombra: u = (−1, 5) sobre v = (1, 1) → p = (2, 2), z = (−3, 3)
  const P2 = pl({ x0: -2, x1: 5, y0: -1, y1: 6 }, 104, 190, 26);
  const sombra = (v, K) => {
    let h = rej(K, P2, false) + K.l(P2.X(-1), P2.Y(-1), P2.X(5), P2.Y(5), 'lm d') + fl(K, P2, [0, 0], [1, 1], 'lg gr', 'v') + fl(K, P2, [0, 0], [-1, 5], 'la gr', 'u');
    h += K.f(v.luz, [0, 1, 2].map(k => flx(K, P2.X(-1 - k * 0.6), P2.Y(5 - k * 0.6), P2.X(0.2 - k * 0.6), P2.Y(3.8 - k * 0.6), 'lm d')).join('') + K.t(8, 16, 'luz perpendicular a v', 's tm', 'start'));
    h += K.f(v.p, fl(K, P2, [0, 0], [2, 2], 'lo gr', 'p') + K.t(332, 16, 'p = (4/2) · v = (2, 2)', 's to', 'end'));
    return h + K.f(v.z, K.l(P2.X(-1), P2.Y(5), P2.X(2), P2.Y(2), 'lf gr') + escuadra(K, [P2.X(2), P2.Y(2)], [-1, 1], [-3, -3], 9)
      + K.t(P2.X(0.4), P2.Y(3.9), 'z', 'tf') + K.t(332, 34, 'z = u − p = (−3, 3)', 's tf', 'end'));
  };
  const P2b = pl({ x0: -2, x1: 6, y0: -5, y1: 2 }, 76, 64, 26);
  const pie = (v, K) => {
    const S = [v.t, -v.t], z = [5 - S[0], 1 - S[1]], d = z[0] - z[1], ok = v.t === 2;
    return rej(K, P2b) + K.l(P2b.X(-1.5), P2b.Y(1.5), P2b.X(5), P2b.Y(-5), 'lm d') + fl(K, P2b, [0, 0], [1, -1], 'lg gr', 'v') + fl(K, P2b, [0, 0], [5, 1], 'la gr', 'u')
      + K.l(P2b.X(5), P2b.Y(1), P2b.X(S[0]), P2b.Y(S[1]), ok ? 'lf gr' : 'lm d') + (ok ? escuadra(K, [P2b.X(2), P2b.Y(-2)], [-1, -1], [3, -3]) : '')
      + K.t(332, 238, `(u − t·v) · v = ${sg(d)}`, ok ? 'to' : 'ta', 'end');
  };

  // 3 · rectas y planos: el plano 2x + y + 2z = 4 (normal (2, 1, 2), de largo 3)
  const C3 = cam(150, 158, 30), N3 = [2, 1, 2], O3 = N3.map(x => x * 4 / 9);
  const espacio = (v, K) => {
    let h = ejes(K, C3, 3) + K.f(v.pl, plano(K, C3, N3, O3, 1.6) + K.t(8, 16, '2x + y + 2z = 4', 'ta', 'start'));
    h += K.f(v.n, fl3(K, C3, O3, O3.map((x, i) => x + N3[i] * 0.4), 'lo gr', 'n = (2, 1, 2)'));
    const a = C3.P([-0.5, -1.5, -0.5]), b = C3.P([2, 1, 2]), X = C3.P([1, 0, 1]);
    h += K.f(v.r, K.l(a[0], a[1], b[0], b[1], 'lg gr') + K.c(X[0], X[1], 4, 'fk') + K.t(8, 34, 'recta (0, −1, 0) + t(1, 1, 1)', 's tg', 'start'));
    const Q = C3.P([3, 1, 2]), H = C3.P([3 - 14 / 9, 1 - 7 / 9, 2 - 14 / 9]);
    h += K.f(v.d, K.c(Q[0], Q[1], 4, 'fF') + K.l(Q[0], Q[1], H[0], H[1], 'lf gr d') + K.t(Q[0] + 8, Q[1] - 4, 'Q', 's tf', 'start') + K.t(332, 16, 'distancia = |11 − 4| / 3 = 7/3', 's tf', 'end'));
    return h + K.f(v.x, fl3(K, C3, [0, 0, 0], [1, 0, 1], 'la gr', 'u') + fl3(K, C3, [0, 0, 0], [0, 1, 0], 'lg gr', 'v') + fl3(K, C3, [0, 0, 0], [-1, 0, 1], 'lo gr', 'u × v')
      + K.t(332, 214, '(1, 0, 1) × (0, 1, 0) = (−1, 0, 1)', 's to', 'end'));
  };
  const C3b = cam(140, 150, 22), A3 = [2, 1, 1], N3b = [1, 2, 2];
  const subePlano = (v, K) => {
    const val = dot(N3b, A3), ok = v.d === val, a = C3b.P(A3);
    let h = ejes(K, C3b, 3.4) + plano(K, C3b, N3b, N3b.map(x => x * v.d / 9), 1.8, ok ? 'fG' : 'fa') + K.c(a[0], a[1], 5, 'fF') + K.t(a[0] + 8, a[1] - 6, 'A (2, 1, 1)', 's tf', 'start');
    h += K.l(316, 44, 316, 204, 'lm') + K.t(304, 30, 'd', 's tm') + K.t(8, 16, `x + 2y + 2z = ${v.d}`, ok ? 'to' : 'ta', 'start');
    return h + K.t(8, 214, `en A: 2 + 2 + 2 = ${val}`, 's tm', 'start');
  };

  // Problema: la lámpara (0, 0, h) a 3 m del plano x + 2y + 2z = 1
  const C4 = cam(150, 196, 20), N4 = [1, 2, 2], O4 = N4.map(x => x / 9);
  const ejes4 = (K, C) => [[3, 0, 0, 'x'], [0, 3, 0, 'y'], [0, 0, 7.5, 'z']].map(([x, y, z, e]) => {
    const a = C.P([0, 0, 0]), b = C.P([x, y, z]);
    return K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(b[0] + (e === 'z' ? 0 : 8), b[1] + (e === 'z' ? -6 : 4), e, 's tm');
  }).join('');
  const lampara = (v, K) => {
    const h0 = v.h, k = dot(N4, [0, 0, h0]) - 1, Q = C4.P([0, 0, h0]), H = C4.P([0, 0, h0].map((x, i) => x - k * N4[i] / 9)), ok = Math.abs(k) === 9;
    let h = ejes4(K, C4) + plano(K, C4, N4, O4, 3, 'fa') + K.t(8, 16, 'plano x + 2y + 2z = 1', 'ta', 'start');
    h += K.l(Q[0], Q[1], H[0], H[1], ok ? 'lo gr d' : 'lf d') + K.c(Q[0], Q[1], 6, 'fO') + K.t(Q[0] - 10, Q[1] + 4, 'lámpara', 's', 'end');
    return h + K.t(332, 16, `distancia = ${frac3(Math.abs(k))}`, ok ? 'to' : 'ta', 'end');
  };

  xpLec('lin-3', [
    ['Perpendiculares',
      xpMira('dibujo', 'Dos vectores son **perpendiculares** cuando su producto punto es cero.', { dib: recto, v: { e: 0, p: 0, c: 0 }, alto: 200 }, [
        ['Aquí u = (2, 1) y w = (−1, 2). A simple vista forman una esquina recta.', {}],
        ['Su producto punto es 2 · (−1) + 1 · 2 = 0. Producto cero quiere decir ángulo recto.', { e: 1 }, '$\\mathbf{u} \\cdot \\mathbf{w} = 0 \\iff \\mathbf{u} \\perp \\mathbf{w}$'],
        ['A esos vectores se les llama ortogonales. En ℝ³ igual: (1, 1, 1) · (1, −2, 1) = 0.', {}, '$1 - 2 + 1 = 0$'],
        ['Con dos vectores ortogonales vale Pitágoras: el largo al cuadrado de la suma es la suma de los cuadrados.', { p: 1 }, '$\\|\\mathbf{u} + \\mathbf{w}\\|^2 = \\|\\mathbf{u}\\|^2 + \\|\\mathbf{w}\\|^2$'],
        ['El vector cero es ortogonal a todos, porque su producto punto con cualquiera da 0.', { c: 1 }],
      ], 'Ortogonales quiere decir producto punto cero: $\\mathbf{u} \\cdot \\mathbf{w} = 0$. Para ellos vale Pitágoras.'),
      xpHaz('dibujo', 'Arrastra la punta de $\\mathbf{w}$ hasta un punto donde quede **perpendicular** a $(1, 3)$, sin dejarla en el origen.', { dib: busca, v: { x: 3, y: 2 }, alto: 236,
        manijas: [{ k: ['x', 'y'], min: [-4, -4], max: [4, 4], paso: 1, en: v => [P1b.X(v.x), P1b.Y(v.y)], de: (x, y) => [(x - P1b.ox) / P1b.u, (P1b.oy - y) / P1b.u] }],
        cumple: v => v.x + 3 * v.y === 0 && (v.x !== 0 || v.y !== 0), sol: { x: 3, y: -1 }, lee: v => `$1 \\cdot ${v.x} + 3 \\cdot ${v.y} = ${v.x + 3 * v.y}$`,
        dice: v => (v.x + 3 * v.y === 0 ? (v.x || v.y ? 'Producto cero: forman ángulo recto.' : 'El cero no da una dirección: busca otro.') : 'El producto punto tiene que dar 0.') },
        'Sirven $(3, -1)$ y $(-3, 1)$: los dos cumplen $x + 3y = 0$ y están sobre la recta punteada.')],
    ['Sombras: la proyección',
      xpMira('dibujo', 'La **proyección** de u sobre v es la sombra de u cuando la luz cae perpendicular a v.', { dib: sombra, v: { luz: 0, p: 0, z: 0 }, alto: 210 }, [
        ['Queremos saber cuánto de u = (−1, 5) va en la dirección de v = (1, 1).', {}],
        ['Imagina una luz que cae en ángulo recto sobre la recta de v: u deja una sombra sobre ella.', { luz: 1 }],
        ['La sombra es un múltiplo de v: u · v entre v · v da 2, así que p = (2, 2).', { p: 1 }, '$\\operatorname{proy}_{\\mathbf{v}}\\mathbf{u} = \\tfrac{\\mathbf{u} \\cdot \\mathbf{v}}{\\mathbf{v} \\cdot \\mathbf{v}}\\,\\mathbf{v}$'],
        ['Lo que sobra, z = u − p = (−3, 3), cae en ángulo recto sobre v: z · v = 0.', { z: 1 }, '$\\mathbf{z} = \\mathbf{u} - \\mathbf{p},\\quad \\mathbf{z} \\cdot \\mathbf{v} = 0$'],
        ['Así u queda partido en dos: una parte a lo largo de v y otra perpendicular.', {}, '$\\mathbf{u} = \\mathbf{p} + \\mathbf{z}$'],
      ], 'La proyección es $\\tfrac{\\mathbf{u} \\cdot \\mathbf{v}}{\\mathbf{v} \\cdot \\mathbf{v}}\\mathbf{v}$; lo que sobra es perpendicular a v.'),
      xpHaz('dibujo', 'Con $\\mathbf{u} = (5, 1)$ y $\\mathbf{v} = (1, -1)$, desliza el pie $t\\mathbf{v}$ por la recta hasta donde el segmento a la punta de $\\mathbf{u}$ caiga en **ángulo recto**.', { dib: pie, v: { t: 0 }, alto: 250,
        manijas: [{ k: 't', min: -1, max: 4, paso: 1, en: v => [P2b.X(v.t), P2b.Y(-v.t)], de: (x, y) => ((x - P2b.ox) / P2b.u - (P2b.oy - y) / P2b.u) / 2 }],
        cumple: v => v.t === 2, sol: { t: 2 }, lee: v => `$(\\mathbf{u} - ${v.t}\\mathbf{v}) \\cdot \\mathbf{v} = ${(5 - v.t) - (1 + v.t)}$`,
        dice: v => (v.t === 2 ? 'Ángulo recto: ese es el pie de la proyección.' : 'El segmento todavía no es perpendicular a v.') },
        '$t = \\tfrac{5 - 1}{2} = 2$: la proyección es $(2, -2)$ y lo que sobra, $(3, 3)$, es perpendicular a $(1, -1)$.')],
    ['Rectas y planos en el espacio',
      xpMira('dibujo', 'En el espacio, un plano se describe con un vector **perpendicular** a él: su normal.', { dib: espacio, v: { pl: 0, n: 0, r: 0, d: 0, x: 0 }, alto: 230 }, [
        ['Un plano en el espacio es como una hoja infinita. Este es 2x + y + 2z = 4.', { pl: 1 }],
        ['Sus coeficientes forman la normal n = (2, 1, 2): la flecha que sale del plano en ángulo recto.', { n: 1 }, '$\\mathbf{n} \\cdot (X - P) = 0 \\iff ax + by + cz = d$'],
        ['Una recta es un punto más múltiplos de una dirección. Esta toca el plano en t = 1, en (1, 0, 1).', { r: 1 }, '$X = \\mathbf{p} + t\\mathbf{d}$'],
        ['La distancia de Q = (3, 1, 2) al plano se mide por la normal: |11 − 4| entre ‖n‖ = 3.', { d: 1 }, '$\\tfrac{|\\mathbf{n} \\cdot Q - d|}{\\|\\mathbf{n}\\|} = \\tfrac{7}{3}$'],
        ['El producto cruz da un vector perpendicular a dos: (1, 0, 1) × (0, 1, 0) = (−1, 0, 1).', { x: 1 }, '$\\mathbf{u} \\times \\mathbf{v} = (u_2v_3 - u_3v_2,\\, u_3v_1 - u_1v_3,\\, u_1v_2 - u_2v_1)$'],
        ['Su largo, √2, es el área del paralelogramo que forman los dos vectores.', {}, '$\\|\\mathbf{u} \\times \\mathbf{v}\\| = \\text{área}$'],
      ], 'Un plano es $\\mathbf{n} \\cdot (X - P) = 0$; a él se llega por la normal, y $\\mathbf{u} \\times \\mathbf{v}$ es perpendicular a los dos.'),
      xpHaz('dibujo', 'Mueve el número $d$ del plano $x + 2y + 2z = d$ hasta que el plano pase por el punto $A = (2, 1, 1)$.', { dib: subePlano, v: { d: 2 }, alto: 226,
        manijas: [{ k: 'd', min: 0, max: 10, paso: 1, cara: 'v', en: v => [316, 204 - v.d * 16], de: (x, y) => (204 - y) / 16 }],
        cumple: v => v.d === 6, sol: { d: 6 }, lee: v => `$2 + 2 \\cdot 1 + 2 \\cdot 1 = 6$ y $d = ${v.d}$`,
        dice: v => (v.d === 6 ? 'El plano pasa por A: A cumple la ecuación.' : v.d < 6 ? 'El plano quedó por debajo de A: sube d.' : 'El plano quedó por encima de A: baja d.') },
        'A está en el plano si cumple la ecuación: $2 + 2 \\cdot 1 + 2 \\cdot 1 = 6$, así que $d = 6$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una lámpara cuelga en $(0, 0, h)$ sobre una rampa plana $x + 2y + 2z = 1$. Debe quedar a **3 m** de la rampa. Sube o baja la lámpara.', { dib: lampara, v: { h: 1 }, alto: 220,
        manijas: [{ k: 'h', min: 0, max: 7, paso: 1, cara: 'v', en: v => C4.P([0, 0, v.h]), de: (x, y) => (196 - y) / (20 * CE) }],
        cumple: v => v.h === 5, sol: { h: 5 }, lee: v => `$\\tfrac{|2 \\cdot ${v.h} - 1|}{3} = ${v.h === 5 ? 3 : `\\tfrac{${Math.abs(2 * v.h - 1)}}{3}`}$`,
        dice: v => (v.h === 5 ? 'Justo 3 m, medidos por la normal.' : 'La distancia tiene que dar 3: |2h − 1| debe ser 9.') },
        'La distancia es $\\tfrac{|0 + 0 + 2h - 1|}{\\sqrt{1 + 4 + 4}} = \\tfrac{|2h - 1|}{3} = 3$, así que $2h - 1 = 9$ y $h = 5$.')],
  ], 'Ortogonal es producto punto cero; la proyección es la sombra perpendicular, y la normal describe un plano.');
}
