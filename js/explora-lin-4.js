// Álgebra Lineal · explicación de lin-4 «Sistemas y matriz aumentada» (spec 2026-12-07-curso-algebra-lineal). Intuición
// primero: una ecuación lineal es una recta (o un plano), la solución es lo común y la matriz aumentada guarda solo los números.
// Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  const LK = (() => {
    const n2 = x => Math.round(x * 100) / 100, txt = x => sg(x);
    const ancho = s => { let w = 0; for (const ch of String(s)) w += /[0-9−\-+=]/.test(ch) ? 7.4 : /[a-zλ]/.test(ch) ? 6.6 : ch === '/' ? 4.6 : 7; return w; };
    const colW = (M, o = {}) => o.w || Math.max(24, ...M.flat().map(s => ancho(txt(s)) + 12));
    const matW = (M, o = {}) => colW(M, o) * M[0].length + 14;
    const cor = (K, x, y, h, l) => K.pl([[x + 6 * l, y], [x, y], [x, y + h], [x + 6 * l, y + h]], 'lk-cb');
    function mat(K, x, y, M, o = {}) {
      const w = colW(M, o), h = o.h || 22, m = M.length, n = M[0].length, H = h * m + 8, W = w * n + 14;
      let s = '';
      for (let i = 0; i < m; i++) { const c = o.fila?.(i); if (c) s += K.r(x + 4, y + 4 + i * h, W - 8, h, c, 4); }
      s += cor(K, x, y, H, 1) + cor(K, x + W, y, H, -1);
      if (o.aug != null) s += K.l(x + 7 + o.aug * w, y + 5, x + 7 + o.aug * w, y + H - 5, 'lm');
      M.forEach((r, i) => r.forEach((e, j) => { s += K.t(x + 7 + j * w + w / 2, y + 4 + i * h + h / 2 + 5, txt(e), o.cls?.(i, j) || ''); }));
      return s;
    }
    const plano = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
    function rejilla(K, P, o = {}) {
      let h = '';
      for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
      for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
      const cada = o.cada || 2, yx = P.y0 < 0 ? P.Y(0) + 13 : P.Y(P.y0) + 13, xy = P.x0 < 0 ? P.X(0) - 5 : P.X(P.x0) - 5;
      for (let x = Math.ceil(P.x0); x <= P.x1; x++) if (x && x % cada === 0) h += K.t(P.X(x), yx, sg(x), 's tm');
      for (let y = Math.ceil(P.y0); y <= P.y1; y++) if (y && y % cada === 0) h += K.t(xy, P.Y(y) + 4, sg(y), 's tm', 'end');
      return h;
    }
    function p3({ cx = 170, cy = 130, u = 30, az = 35, el = 22 } = {}) {
      const a = az * Math.PI / 180, e = el * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e);
      return { P: ([x, y, z]) => { const X = x * ca - y * sa, Y = x * sa + y * ca; return [cx + X * u, cy - (z * ce - Y * se) * u]; } };
    }
    const ejes3 = (K, C, L) => [[L, 0, 0, 'x'], [0, L, 0, 'y'], [0, 0, L, 'z']].map(([x, y, z, et]) => {
      const a = C.P([0, 0, 0]), b = C.P([x, y, z]); return K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(b[0] + (et === 'z' ? 0 : 8), b[1] + (et === 'z' ? -6 : 4), et, 's tm');
    }).join('');
    const plano3 = (K, C, u, v, o, cls, t) => { const q = (s, r) => C.P([0, 1, 2].map(i => o[i] + s * u[i] + r * v[i])); return K.p([q(-t, -t), q(t, -t), q(t, t), q(-t, t)], cls); };
    const recta3 = (K, C, p, d, t0, t1, cls) => { const a = C.P(p.map((x, i) => x + t0 * d[i])), b = C.P(p.map((x, i) => x + t1 * d[i])); return K.l(a[0], a[1], b[0], b[1], cls); };
    return { mat, matW, plano, rejilla, p3, ejes3, plano3, recta3, menos: sg };
  })();
  const trozo = (a, b, c, P) => {
    const q = [], m = (x, y) => { if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) q.push([x, y]); };
    if (Math.abs(b) > 1e-9) { m(P.x0, (c - a * P.x0) / b); m(P.x1, (c - a * P.x1) / b); }
    if (Math.abs(a) > 1e-9) { m((c - b * P.y0) / a, P.y0); m((c - b * P.y1) / a, P.y1); }
    let s = null, d = 0;
    q.forEach(u => q.forEach(w => { const e = Math.hypot(u[0] - w[0], u[1] - w[1]); if (e > d + 1e-9) { d = e; s = [u, w]; } }));
    return s;
  };
  const rec = (K, P, a, b, c, cls) => { if (!a && !b) return ''; const s = trozo(a, b, c, P); return s ? K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls) : ''; };
  const par = n => (n < 0 ? `(${n})` : `${n}`);

  // 1 · ecuaciones y soluciones
  const P1 = LK.plano({ x0: 0, x1: 8, y0: 0, y1: 7 }, 22, 204, 24);
  const PTS = [[0, 6], [1, 4], [2, 2], [3, 0]];
  const ecs = (v, K) => {
    let h = LK.rejilla(K, P1) + PTS.map(([x, y], k) => (k < Math.round(v.n) ? K.c(P1.X(x), P1.Y(y), 5, 'fA') : '')).join('');
    h += K.f(v.nl, K.t(332, 18, '2x + y = 6   lineal', 's to', 'end'));
    h += K.f(v.nl - 1, K.t(332, 36, 'x·y = 6   no lineal', 's tf', 'end') + K.t(332, 54, 'x² + y = 6   no lineal', 's tf', 'end'));
    h += K.f(v.r1, rec(K, P1, 2, 1, 6, 'la gr') + K.t(P1.X(0) + 8, P1.Y(6) - 6, '2x + y = 6', 's ta', 'start'));
    h += K.f(v.r2, rec(K, P1, 1, -1, 0, 'lg gr') + K.t(P1.X(6) + 6, P1.Y(6) + 16, 'x − y = 0', 's tg', 'start'));
    return h + K.f(v.z, K.c(P1.X(2), P1.Y(2), 9, 'fo') + K.t(P1.X(2) + 12, P1.Y(2) + 20, '(2, 2)', 's to', 'start'));
  };
  const haz1 = (v, K) => LK.rejilla(K, P1) + rec(K, P1, 1, 1, 5, 'la gr') + rec(K, P1, 1, -2, -1, 'lg gr')
    + K.t(332, 18, 'x + y = 5', 's ta', 'end') + K.t(332, 36, 'x − 2y = −1', 's tg', 'end');

  // 2 · ninguna, una o infinitas
  const P2 = LK.plano({ x0: -5, x1: 5, y0: -3, y1: 4 }, 170, 132, 22);
  const C2 = LK.p3({ cx: 170, cy: 130, u: 22, az: 35, el: 22 });
  const OTRA = { una: [1, -1, -1, 'x − y = −1', 'se cortan: una solución'], ninguna: [1, 1, -2, 'x + y = −2', 'paralelas: ninguna solución'],
    infinitas: [2, 2, 6, '2x + 2y = 6', 'la misma recta: infinitas soluciones'] };
  const casos = (v, K) => {
    if (v.caso === 'planos') {
      return LK.ejes3(K, C2, 3.5) + LK.plano3(K, C2, [1, 0, 0], [0, 1, 0], [0, 0, 1], 'fa', 2.2) + LK.plano3(K, C2, [0, 1, 0], [0, 0, 1], [1, 0, 0], 'fg', 2.2)
        + LK.plano3(K, C2, [1, 0, 0], [0, 0, 1], [0, 1, 0], 'fo', 2.2) + (() => { const q = C2.P([1, 1, 1]); return K.c(q[0], q[1], 6, 'fk'); })()
        + K.t(170, 252, 'tres planos con un solo punto común', 's tm');
    }
    const o = OTRA[v.caso];
    return LK.rejilla(K, P2) + rec(K, P2, 1, 1, 3, 'la gr') + rec(K, P2, o[0], o[1], o[2], v.caso === 'infinitas' ? 'lf gr d' : 'lf gr')
      + K.t(8, 18, 'x + y = 3', 's ta', 'start') + K.t(332, 18, o[3], 's tf', 'end') + K.t(170, 252, o[4], 's tm')
      + (v.caso === 'una' ? K.c(P2.X(1), P2.Y(2), 6, 'fo') : '');
  };
  const haz2 = (v, K) => LK.rejilla(K, P2) + rec(K, P2, 1, 1, 1, 'la gr') + rec(K, P2, v.a, 2, 3, 'lf gr')
    + K.t(8, 18, 'x + y = 1', 's ta', 'start') + K.t(332, 18, `${sg(v.a)}x + 2y = 3`, 's tf', 'end');

  // 3 · la matriz aumentada
  const CRUDAS = ['x + 2y = 9 − z', '3y = x + 1', '2z − 4 = y'], ORDEN = ['x + 2y + z = 9', '−x + 3y + 0z = 1', '0x − y + 2z = 4'];
  const M3 = [[1, 2, 1, 9], [-1, 3, 0, 1], [0, -1, 2, 4]], O3 = { w: 26, h: 26 };
  const matriz = (v, K) => {
    let h = K.t(8, 22, 'como llega', 's tm', 'start') + K.f(v.ord, K.t(104, 22, 'ordenada', 's tm', 'start'));
    CRUDAS.forEach((e, i) => { h += K.t(8, 52 + i * 30, e, 's', 'start') + K.f(v.ord, K.t(104, 52 + i * 30, ORDEN[i], 's ta', 'start')); });
    h += K.f(v.cero, K.r(160, 54, 28, 22, 'fho', 4) + K.r(102, 114, 28, 22, 'fho', 4));
    const k = Math.round(v.k), vis = M3.map((r, i) => r.map(e => (i < k ? e : '')));
    h += K.f(v.k, LK.mat(K, 210, 30, vis, { ...O3, aug: 3, fila: i => (i < k && v.eqv > 0.5 && i === 1 ? 'fh' : '') }));
    h += K.f(v.col, ['x', 'y', 'z', 'b'].map((e, j) => K.t(210 + 7 + j * 26 + 13, 22, e, 's tm')).join(''));
    h += K.f(v.k, K.t(269, 132, '[A | b]', 's tm'));
    return h + K.f(v.eqv, K.t(170, 172, 'reordenar o escalar filas: mismas soluciones', 's to'));
  };
  const HZ3 = [[3, -2, -1, 5], [-2, 1, 0, -4]], hueco3 = [[0, 1], [1, 0], [1, 3]];
  const slot3 = (i, j) => ({ x: 120 + 7 + j * 44 + 22, y: 64 + 4 + i * 40 + 20, w: 40, h: 34 });
  const fondo3 = K => K.t(8, 18, '3x − z = 2y + 5', 's', 'start') + K.t(8, 38, 'y + 4 = 2x', 's', 'start')
    + ['x', 'y', 'z', 'b'].map((e, j) => K.t(120 + 7 + j * 44 + 22, 58, e, 's tm')).join('')
    + LK.mat(K, 120, 64, HZ3.map((r, i) => r.map((e, j) => (hueco3.some(([a, b]) => a === i && b === j) ? '' : e))), { w: 44, h: 40, aug: 3 });

  // 4 · tres incógnitas: planos
  const C4 = LK.p3({ cx: 160, cy: 134, u: 26, az: 38, el: 24 });
  const tres = (v, K) => {
    let h = LK.ejes3(K, C4, 3.6);
    h += K.f(v.p1, LK.plano3(K, C4, [1, 0, 0], [0, 1, 0], [1.2, 1.6, 2], 'fa', 1.9) + K.t(8, 18, 'z = 2', 's ta', 'start'));
    h += K.f(v.p2, LK.plano3(K, C4, [0, 1, 0], [0, 0, 1], [1, 1.6, 1.2], 'fg', 1.9) + K.t(8, 36, 'x = 1', 's tg', 'start'));
    h += K.f(v.rec, LK.recta3(K, C4, [1, 0, 2], [0, 1, 0], -0.6, 3.8, 'lm gr') + K.t(332, 18, 'recta común: (1, t, 2)', 's tm', 'end'));
    h += K.f(v.p3, LK.plano3(K, C4, [1, 0, 0], [0, 0, 1], [1.2, 3, 1.2], 'fo', 1.7) + K.t(8, 54, 'y = 3', 's to', 'start'));
    const q = C4.P([1, 3, 2]);
    return h + K.f(v.pt, K.c(q[0], q[1], 7, 'fk') + K.t(q[0] + 10, q[1] - 10, '(1, 3, 2)', 's to', 'start'));
  };
  const C4b = LK.p3({ cx: 160, cy: 120, u: 24, az: 38, el: 24 });
  const haz4 = (v, K) => {
    const X = [v.t, 4 - v.t, 1], q = C4b.P(X);
    return LK.ejes3(K, C4b, 3.6) + LK.plano3(K, C4b, [0.7071, -0.7071, 0], [0, 0, 1], [2, 2, 1], 'fa', 2.4) + LK.plano3(K, C4b, [1, 0, 0], [0, 1, 0], [2, 2, 1], 'fg', 2.2)
      + LK.recta3(K, C4b, [0, 4, 1], [1, -1, 0], -2.2, 5.2, 'lm gr') + K.c(q[0], q[1], 6, 'fA')
      + K.t(8, 18, 'x + y = 4', 's ta', 'start') + K.t(8, 36, 'z = 1', 's tg', 'start') + K.t(332, 18, `P = (${sg(v.t)}, ${sg(4 - v.t)}, 1)`, 's', 'end');
  };

  // Problema: camisetas y gorras
  const P5 = LK.plano({ x0: 0, x1: 12, y0: 0, y1: 13 }, 24, 172, 12);
  const tienda = (v, K) => {
    const a = v.c + v.g, b = 20 * v.c + 15 * v.g;
    return LK.rejilla(K, P5, { cada: 4 }) + rec(K, P5, 1, 1, 12, 'la gr') + rec(K, P5, 20, 15, 205, 'lg gr') + K.c(P5.X(v.c), P5.Y(v.g), 6, 'fA')
      + LK.mat(K, 200, 30, [[1, 1, 12], [20, 15, 205]], { w: 34, h: 26, aug: 2, cls: i => (i ? 'tg' : 'ta') })
      + K.t(332, 112, `${v.c} + ${v.g} = ${a}`, a === 12 ? 's to' : 's tf', 'end') + K.t(332, 130, `20·${v.c} + 15·${v.g} = ${b}`, b === 205 ? 's to' : 's tf', 'end');
  };

  xpLec('lin-4', [
    ['Ecuaciones y soluciones',
      xpMira('dibujo', 'Una ecuación **lineal** tiene muchas soluciones, y juntas dibujan algo.', { dib: ecs, v: { n: 0, nl: 0, r1: 0, r2: 0, z: 0 }, alto: 230 }, [
        ['Una ecuación lineal tiene sus incógnitas solas y a la primera potencia, como 2x + y = 6.', { nl: 1 }],
        ['En cambio, x·y = 6 o x² + y = 6 no son lineales: multiplican incógnitas o las elevan.', { nl: 2 }],
        ['Muchos pares cumplen 2x + y = 6: (0, 6), (1, 4), (2, 2) y (3, 0). Mira dónde caen.', { n: 4 }, '$2 \\cdot 1 + 4 = 6$'],
        ['Todos quedan en fila: las soluciones de una ecuación lineal forman una recta.', { r1: 1 }],
        ['Otra ecuación, x − y = 0, es otra recta. Una solución del sistema cumple las dos a la vez.', { r2: 1 }],
        ['Esa solución es el cruce de las rectas, el punto (2, 2).', { z: 1 }, '$2 \\cdot 2 + 2 = 6 \\quad 2 - 2 = 0$'],
      ], 'Una ecuación lineal es una recta; una solución del sistema es un punto que está en todas sus rectas.'),
      xpHaz('dibujo', 'Arrastra el punto hasta la solución del sistema $x + y = 5$, $x - 2y = -1$.', { dib: haz1, v: { x: 6, y: 5 }, alto: 230,
        manijas: [{ k: ['x', 'y'], min: [0, 0], max: [8, 7], paso: 1, en: v => [P1.X(v.x), P1.Y(v.y)], de: (x, y) => [(x - P1.ox) / P1.u, (P1.oy - y) / P1.u] }],
        cumple: v => v.x + v.y === 5 && v.x - 2 * v.y === -1, sol: { x: 3, y: 2 },
        lee: v => `$${v.x} + ${v.y} = ${v.x + v.y}$ y $${v.x} - 2 \\cdot ${v.y} = ${v.x - 2 * v.y}$`,
        dice: v => { const a = v.x + v.y === 5, b = v.x - 2 * v.y === -1; return a && b ? 'Cumple las dos: es el cruce de las rectas.' : a ? 'Cumple la primera, no la segunda: síguelo por su recta.' : b ? 'Cumple la segunda, no la primera.' : 'Todavía no cumple ninguna de las dos.'; } },
        'El punto $(3, 2)$: $3 + 2 = 5$ y $3 - 4 = -1$.')],
    ['Ninguna, una o infinitas',
      xpMira('dibujo', 'Un sistema lineal solo puede tener **tres** clases de respuesta.', { dib: casos, v: { caso: 'una' }, alto: 262 }, [
        ['Dos rectas del plano pueden cortarse en un punto: el sistema tiene una sola solución.', { caso: 'una' }, '$x + y = 3,\\; x - y = -1 \\Rightarrow (1, 2)$'],
        ['O ser paralelas: nunca se tocan y el sistema no tiene solución.', { caso: 'ninguna' }],
        ['O ser la misma recta escrita dos veces: infinitas soluciones.', { caso: 'infinitas' }, '$2x + 2y = 6$ es $x + y = 3$ por 2'],
        ['No hay otra opción: un sistema lineal nunca tiene exactamente dos soluciones.', { caso: 'infinitas' }],
        ['Con tres incógnitas cada ecuación es un plano, y pasa lo mismo: un punto, una recta entera o nada.', { caso: 'planos' }],
        ['Si un sistema tiene al menos una solución se llama consistente; si no tiene ninguna, inconsistente.', { caso: 'planos' }],
      ], 'Un sistema lineal tiene ninguna, una o infinitas soluciones; con solución se llama consistente.'),
      xpHaz('dibujo', 'Elige $a$ para que el sistema $x + y = 1$, $ax + 2y = 3$ **no tenga solución**.', { dib: haz2, v: { a: 0 }, metas: { a: 2 }, alto: 262,
        manijas: [{ k: 'a', min: -4, max: 4, paso: 1, et: 'a, el coeficiente de x' }],
        lee: v => `$${v.a}x + 2y = 3$`,
        dice: v => (v.a === 2 ? 'Paralelas y distintas: ningún punto cumple las dos.' : 'Todavía se cortan: un punto cumple las dos.') },
        'Con $a = 2$ queda $2x + 2y = 3$, es decir $x + y = 1.5$: paralela a $x + y = 1$ y distinta.')],
    ['La matriz aumentada',
      xpMira('dibujo', 'Para trabajar un sistema basta con sus **números**, bien ordenados.', { dib: matriz, v: { ord: 0, cero: 0, k: 0, col: 0, eqv: 0 }, alto: 184 }, [
        ['Un sistema puede llegar desordenado: incógnitas a los dos lados y alguna que falta.', {}],
        ['Primero se pasa todo a la izquierda, en el orden x, y, z. Al cruzar el igual, un término cambia de signo.', { ord: 1 }],
        ['Una incógnita que no aparece no se borra: lleva un 0 en su lugar.', { cero: 1 }],
        ['Ahora se copian solo los números: cada ecuación es una fila de la matriz.', { k: 3, cero: 0 }],
        ['Las columnas son x, y, z y, tras la raya, b: lo de la derecha del igual. Es la matriz aumentada.', { col: 1 }],
        ['Reordenar las filas o multiplicar una por un número distinto de cero no cambia las soluciones.', { eqv: 1 }],
      ], 'La matriz aumentada [A | b] guarda una fila por ecuación y una columna por incógnita, en el mismo orden.'),
      xpHaz('fichas', 'Ordena cada ecuación y completa su matriz aumentada: arrastra los números que faltan.', {
        slots: hueco3.map(([i, j]) => slot3(i, j)), fichas: ['−2', '−2', '−4', '2', '4', '0'], meta: ['−2', '−2', '−4'], alto: 162, fondo: fondo3 },
        'Ordenadas: $3x - 2y - z = 5$ y $-2x + y + 0z = -4$.')],
    ['Tres incógnitas, tres planos',
      xpMira('dibujo', 'Con x, y, z la idea es la misma, pero en el **espacio**.', { dib: tres, v: { p1: 0, p2: 0, rec: 0, p3: 0, pt: 0 }, alto: 250 }, [
        ['Con tres incógnitas, una ecuación como z = 2 ya no es una recta: es un plano, aquí horizontal.', { p1: 1 }],
        ['x = 1 es otro plano, vertical. Dos planos que no son paralelos se cortan en una recta.', { p2: 1 }],
        ['Los puntos de esa recta, (1, t, 2), cumplen las dos ecuaciones. Falta la tercera.', { rec: 1 }],
        ['El plano y = 3 corta la recta en un solo punto: (1, 3, 2), la solución del sistema.', { p3: 1, pt: 1 }],
        ['Con otros planos, la recta común puede quedar dentro del tercero (infinitas) o no tocarlo (ninguna).', {}],
      ], 'Una ecuación con tres incógnitas es un plano; la solución del sistema es lo que comparten los planos.'),
      xpHaz('dibujo', 'Los planos $x + y = 4$ y $z = 1$ comparten los puntos $(t, 4 - t, 1)$. Mueve $t$ hasta que el punto esté también en $x - y = 2$.', { dib: haz4, v: { t: 0 }, metas: { t: 3 }, alto: 262,
        manijas: [{ k: 't', min: -2, max: 5, paso: 1, et: 't' }],
        lee: v => `$x - y = ${v.t} - ${par(4 - v.t)} = ${2 * v.t - 4}$`,
        dice: v => (v.t === 3 ? 'El punto (3, 1, 1) está en los tres planos.' : `Da x − y = ${sg(2 * v.t - 4)}; tiene que dar 2.`) },
        'Con $t = 3$: $(3, 1, 1)$ y $3 - 1 = 2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una tienda vendió 12 artículos, camisetas a 20 mil y gorras a 15 mil, y recibió 205 mil. Ajusta cuántas camisetas y cuántas gorras.', { dib: tienda, v: { c: 2, g: 2 }, metas: { c: 5, g: 7 }, alto: 290,
        manijas: [{ k: 'c', min: 0, max: 12, paso: 1, et: 'camisetas' }, { k: 'g', min: 0, max: 12, paso: 1, et: 'gorras' }],
        lee: v => `$${v.c} + ${v.g} = ${v.c + v.g}$ y $20 \\cdot ${v.c} + 15 \\cdot ${v.g} = ${20 * v.c + 15 * v.g}$`,
        dice: v => { const a = v.c + v.g === 12, b = 20 * v.c + 15 * v.g === 205; return a && b ? 'Las dos ecuaciones se cumplen: es el cruce de las rectas.' : a ? 'Son 12 artículos, pero el dinero no da 205.' : b ? 'El dinero da 205, pero no son 12 artículos.' : 'Ninguna de las dos ecuaciones se cumple todavía.'; } },
        'Con $y = 12 - x$: $20x + 15(12 - x) = 205$, $5x = 25$, $x = 5$ camisetas y $7$ gorras.')],
  ], 'Un sistema lineal se guarda en su matriz aumentada; su solución es lo común a todas las ecuaciones: ninguna, una o infinitas.');
}
