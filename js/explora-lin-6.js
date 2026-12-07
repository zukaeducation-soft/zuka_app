// Álgebra Lineal · explicación de lin-6 «Rango y tipos de solución» (spec 2026-12-07-curso-algebra-lineal). Intuición primero:
// el rango cuenta pivotes, comparar el de A con el de [A | b] dice si hay solución, las columnas sin pivote son libres y dan la
// solución paramétrica, y un parámetro k cambia el caso donde anula un pivote. Los ejemplos no son los de los ejercicios.
{
  // Piezas locales con el mismo trazo del kit LK (las pruebas de las explicaciones no cargan js/games/lin-kit.js).
  const sg = n => String(n).replace(/-/g, '−');
  const LK = (() => {
    const txt = x => sg(x);
    const ancho = s => { let w = 0; for (const ch of String(s)) w += /[0-9−\-+=]/.test(ch) ? 7.4 : /[a-zλ]/.test(ch) ? 6.6 : ch === '/' ? 4.6 : 7; return w; };
    const colW = (M, o = {}) => o.w || Math.max(24, ...M.flat().map(s => ancho(txt(s)) + 12));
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
    function rejilla(K, P) {
      let h = '';
      for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
      for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
      return h;
    }
    return { mat, plano, rejilla };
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

  // 1 · el rango cuenta pivotes
  const R1 = {
    una: [[1, 2, -1, 4], [0, 1, 3, 2], [0, 0, 2, 6]],
    infinitas: [[1, 2, -1, 4], [0, 1, 3, 2], [0, 0, 0, 0]],
    ninguna: [[1, 2, -1, 4], [0, 1, 3, 2], [0, 0, 0, 3]],
  };
  const RG1 = { una: [3, 3], infinitas: [2, 2], ninguna: [2, 3] }, O1 = { w: 34, h: 28, aug: 3 };
  const rango = (v, K) => {
    const M = R1[v.m], [a, b] = RG1[v.m];
    let h = ['x', 'y', 'z', 'b'].map((e, j) => K.t(20 + 7 + j * 34 + 17, 30, e, 's tm')).join('');
    h += LK.mat(K, 20, 36, M, { ...O1, fila: i => (i < a ? 'fho' : i < b ? 'fF' : '') });
    h += K.f(v.rA, K.t(250, 70, `rango A = ${a}`, 's ta'));
    h += K.f(v.rAb, K.t(250, 94, `rango [A | b] = ${b}`, 's tg') + K.t(250, 124, v.m === 'una' ? 'una solución' : v.m === 'ninguna' ? 'ninguna solución' : 'infinitas soluciones', `s ${v.m === 'ninguna' ? 'tf' : 'to'}`));
    return h;
  };
  const HZ1 = [[2, 1, 0, 3], [0, 0, 0, -2], [0, 0, 0, 0]];
  const fondo1 = K => ['x', 'y', 'z', 'b'].map((e, j) => K.t(20 + 7 + j * 34 + 17, 18, e, 's tm')).join('') + LK.mat(K, 20, 24, HZ1, O1)
    + K.t(256, 40, 'rango A', 's ta') + K.t(256, 104, 'rango [A | b]', 's tg');

  // 2 · libres y solución paramétrica
  const N2 = [[1, 0, 1, 2], [0, 1, -2, 1], [0, 0, 0, 0]], O2 = { w: 34, h: 26, aug: 3 };
  const libre = (v, K) => {
    let h = ['x', 'y', 'z', 'b'].map((e, j) => K.t(8 + 7 + j * 34 + 17, 22, e, 's tm')).join('');
    h += K.f(v.lib, K.r(8 + 7 + 2 * 34 + 2, 30, 30, 80, 'fhg', 4));
    h += LK.mat(K, 8, 28, N2, { ...O2, cls: (i, j) => (v.piv > 0.5 && i === j && i < 2 ? 'to' : '') });
    h += K.f(v.piv, K.t(98, 134, 'x, y básicas', 's to')) + K.f(v.lib, K.t(98, 150, 'z libre: z = t', 's tg'));
    h += K.f(v.des, K.t(332, 46, 'x = 2 − t', 's', 'end') + K.t(332, 68, 'y = 1 + 2t', 's', 'end') + K.t(332, 90, 'z = t', 's tg', 'end'));
    h += K.f(v.vec, K.t(250, 134, '(2, 1, 0) + t (−1, 2, 1)', 's to'));
    return h + K.f(v.t, K.t(250, 156, 't = 1: (1, 3, 1)', 's tm') + K.t(250, 174, 't = 2: (0, 5, 2)', 's tm'));
  };
  const N2b = [[1, 0, -1, 3], [0, 1, 2, -2], [0, 0, 0, 0]], XB2 = j => 214 + j * 42, Y02 = 104;
  const haz2 = (v, K) => {
    const val = [3 + v.t, -2 - 2 * v.t, v.t];
    let h = LK.mat(K, 8, 24, N2b, { w: 30, h: 24, aug: 3 });
    h += K.t(8, 128, `x = 3 + t`, 's', 'start') + K.t(8, 146, 'y = −2 − 2t', 's', 'start') + K.t(8, 164, 'z = t', 's tg', 'start');
    h += K.l(196, Y02, 332, Y02, 'lm');
    val.forEach((x, j) => {
      const hh = x * 9, top = Math.min(Y02, Y02 - hh);
      h += K.r(XB2(j), top, 30, Math.abs(hh), j === 1 ? (x === 0 ? 'fo' : 'fA') : 'fa', 3);
      h += K.t(XB2(j) + 15, x >= 0 ? top - 5 : top + Math.abs(hh) + 13, sg(x), 's') + K.t(XB2(j) + 15, 178, 'xyz'[j], 's tm');
    });
    return h;
  };

  // 3 · el teorema del rango
  const caja = (K, cx, cy, w, t, cls = 'fc') => K.r(cx - w / 2, cy - 14, w, 28, cls, 6) + K.t(cx, cy + 4, t, 's');
  const teorema = (v, K) => {
    let h = K.f(v.d1, caja(K, 170, 28, 220, 'rango A  frente a  rango [A | b]'));
    h += K.f(v.d2, K.ar(110, 42, 70, 82, 'lm') + K.t(70, 60, 'distintos', 's tm', 'end') + caja(K, 62, 96, 96, 'ninguna', 'fF'));
    h += K.f(v.d3, K.ar(230, 42, 240, 82, 'lm') + K.t(246, 64, 'iguales a r', 's tm', 'start') + caja(K, 240, 96, 120, 'r  frente a  n'));
    h += K.f(v.d4, K.ar(220, 110, 190, 148, 'lm') + K.t(196, 128, 'r = n', 's tm', 'end') + caja(K, 182, 162, 70, 'una', 'fho'));
    return h + K.f(v.d5, K.ar(260, 110, 290, 148, 'lm') + K.t(282, 128, 'r < n', 's tm', 'start') + caja(K, 292, 162, 84, 'infinitas', 'fho') + K.t(292, 192, 'n − r libres', 's tm'));
  };
  const FILAS3 = ['A: 2    [A | b]: 3    n = 3', 'A: 2    [A | b]: 2    n = 4', 'A: 3    [A | b]: 3    n = 3'];
  const fondo3 = K => FILAS3.map((t, i) => K.t(8, 46 + i * 48, t, 's', 'start') + (i ? K.l(8, 18 + i * 48, 332, 18 + i * 48, 'ls') : '')).join('');

  // 4 · un parámetro k
  const P4 = LK.plano({ x0: -3, x1: 5, y0: -4, y1: 4 }, 245, 96, 15), O4 = { w: 48, h: 24, aug: 2 };
  const conk = (v, K) => {
    const k = Math.round(v.k);
    let h = K.t(8, 20, 'x − y = 1   y   2x + ky = 5', 's', 'start');
    h += LK.mat(K, 8, 30, [[1, -1, 1], [2, 'k', 5]], O4);
    h += K.f(v.esc, K.t(84, 106, 'F₂ − 2F₁', 's to') + LK.mat(K, 8, 114, [[1, -1, 1], [0, 'k + 2', 3]], { ...O4, fila: i => (i ? 'fh' : '') }));
    h += K.f(v.rec, LK.rejilla(K, P4) + rec(K, P4, 1, -1, 1, 'la gr') + rec(K, P4, 2, v.k, 5, 'lg gr') + K.t(245, 172, `k = ${sg(k)}: ${k === -2 ? 'paralelas, ninguna' : 'se cortan, una'}`, `s ${k === -2 ? 'tf' : 'to'}`));
    return h;
  };
  const P4b = LK.plano({ x0: -3, x1: 5, y0: -3, y1: 3 }, 245, 84, 14);
  const haz4 = (v, K) => LK.mat(K, 8, 24, [[1, -2, 1], [0, v.k + 4, 2]], { w: 38, h: 26, aug: 2, fila: i => (i ? 'fh' : '') })
    + K.t(8, 104, 'x − 2y = 1', 's ta', 'start') + K.t(8, 122, `2x + ${par(v.k)}y = 4`, 's tg', 'start') + K.t(8, 140, 'escalonada: F₂ − 2F₁', 's tm', 'start')
    + LK.rejilla(K, P4b) + rec(K, P4b, 1, -2, 1, 'la gr') + rec(K, P4b, 2, v.k, 4, 'lg gr');

  // Problema: la alcancía
  const MON = [['100', 'a'], ['200', 'b'], ['500', 'c']];
  const alcancia = (v, K) => {
    const n = [3 * v.t - 6, 18 - 4 * v.t, v.t];
    let h = K.t(8, 18, 'a + b + c = 12      100a + 200b + 500c = 3000', 's tm', 'start');
    MON.forEach(([d, l], i) => {
      const y = 50 + i * 42;
      h += K.t(8, y + 4, `${d} · ${l}`, 's', 'start');
      for (let k = 0; k < Math.min(Math.max(n[i], 0), 10); k++) h += K.c(96 + k * 19, y, 8, ['fa', 'fg', 'fO'][i]);
      if (n[i] > 10) h += K.t(96 + 10 * 19, y + 4, '…', 's tm', 'start');
      h += K.t(332, y + 4, `${l} = ${sg(n[i])}`, `s ${n[i] < 0 ? 'tf' : ''}`, 'end');
    });
    return h + K.t(170, 182, `${n[0] + n[1] + n[2]} monedas, ${100 * n[0] + 200 * n[1] + 500 * n[2]} pesos`, 's tm');
  };

  xpLec('lin-6', [
    ['El rango cuenta pivotes',
      xpMira('dibujo', 'El **rango** dice cuántas ecuaciones de verdad quedan después de escalonar.', { dib: rango, v: { m: 'una', rA: 0, rAb: 0 }, alto: 150 }, [
        ['El rango de una matriz es cuántos pivotes tiene su forma escalonada: las filas que no quedan en ceros.', { rA: 1 }],
        ['Aquí A tiene tres pivotes, y [A | b] también: rango 3 y 3. El sistema tiene una sola solución.', { rAb: 1 }],
        ['Si la última fila queda toda en ceros, los dos rangos bajan a 2: hay solución, pero sobra una incógnita.', { m: 'infinitas' }],
        ['Con (0 0 0 | 3) abajo, A tiene rango 2 y [A | b] tiene 3: dice 0 = 3.', { m: 'ninguna' }],
        ['[A | b] nunca tiene menos pivotes que A: como mucho uno más, y ese está en la columna b.', {}],
      ], 'El rango es el número de pivotes; el de [A | b] es igual al de A o uno más.'),
      xpHaz('fichas', 'La matriz ya está escalonada. Arrastra el rango de $A$ y el de $[A \\mid b]$.', {
        slots: [{ x: 256, y: 64, w: 44, h: 34 }, { x: 256, y: 128, w: 44, h: 34 }], fichas: ['1', '2', '3', '0'], meta: ['1', '2'], alto: 150, fondo: fondo1 },
        'En $A$ solo la primera fila tiene pivote: rango 1. En $[A \\mid b]$ la fila $(0\\,0\\,0 \\mid -2)$ suma uno: rango 2. No hay solución.')],
    ['Libres y solución paramétrica',
      xpMira('dibujo', 'Cuando sobran incógnitas, algunas quedan **libres** y la solución se escribe con un parámetro.', { dib: libre, v: { piv: 0, lib: 0, des: 0, vec: 0, t: 0 }, alto: 186 }, [
        ['En esta forma reducida hay pivotes en las columnas de x y de y: esas incógnitas son básicas.', { piv: 1 }],
        ['La columna de z no tiene pivote: z es libre, puede valer lo que sea. Se le pone nombre: z = t.', { lib: 1 }],
        ['Cada fila despeja su básica: queda x = 2 − t y también y = 1 + 2t.', { des: 1 }, '$x + z = 2,\; y - 2z = 1$'],
        ['Juntas forman un punto más t veces una dirección: una recta entera de soluciones.', { vec: 1 }, '$(x, y, z) = (2, 1, 0) + t\\,(-1, 2, 1)$'],
        ['Con t = 1 sale (1, 3, 1); con t = 2, (0, 5, 2). Cada valor de t es otra solución.', { t: 1 }],
      ], 'Las columnas sin pivote son libres; las básicas se despejan y la solución es un punto más t veces una dirección.'),
      xpHaz('dibujo', 'La solución es $x = 3 + t$, $y = -2 - 2t$, $z = t$. Mueve $t$ hasta la solución con $y = 0$.', { dib: haz2, v: { t: 1 }, metas: { t: -1 }, alto: 232,
        manijas: [{ k: 't', min: -3, max: 2, paso: 1, et: 't, el valor de la libre z' }],
        lee: v => `$(x, y, z) = (${3 + v.t}, ${-2 - 2 * v.t}, ${v.t})$`,
        dice: v => (v.t === -1 ? 'Con t = −1 la barra de y llega a cero: la solución (2, 0, −1).' : -2 - 2 * v.t > 0 ? 'La y todavía es positiva: sube t.' : 'La y quedó negativa: baja t.') },
        'Con $t = -1$: $(3 - 1,\\; -2 + 2,\\; -1) = (2, 0, -1)$.')],
    ['El teorema del rango',
      xpMira('dibujo', 'Con dos números, los rangos, se sabe si un sistema tiene **ninguna, una o infinitas** soluciones.', { dib: teorema, v: { d1: 0, d2: 0, d3: 0, d4: 0, d5: 0 }, alto: 200 }, [
        ['Primero se compara el rango de A con el de [A | b].', { d1: 1 }],
        ['Si son distintos, [A | b] tiene un pivote en la columna b: una fila 0 = c. Ninguna solución.', { d2: 1 }],
        ['Si son iguales, digamos r, hay solución. Falta compararlo con n, el número de incógnitas.', { d3: 1 }],
        ['Si r = n, cada incógnita tiene su pivote: una sola solución.', { d4: 1 }],
        ['Si r < n, quedan n − r variables libres: infinitas soluciones.', { d5: 1 }],
      ], 'Rangos distintos: ninguna. Iguales a n: una. Iguales pero menores que n: infinitas, con n − r libres.'),
      xpHaz('fichas', 'Con los rangos y el número de incógnitas $n$, arrastra cuántas soluciones tiene cada sistema.', {
        slots: [0, 1, 2].map(i => ({ x: 280, y: 42 + i * 48, w: 96, h: 34 })), fichas: ['ninguna', 'infinitas', 'una', 'dos'], meta: ['ninguna', 'infinitas', 'una'], alto: 160, fondo: fondo3 },
        'Rangos 2 y 3: ninguna. Iguales a 2 con 4 incógnitas: infinitas, con 2 libres. Iguales a 3 con 3 incógnitas: una.')],
    ['Sistemas con un parámetro',
      xpMira('dibujo', 'Si la matriz trae una letra $k$, el caso **depende de $k$**.', { dib: conk, v: { esc: 0, rec: 0, k: 1 }, alto: 182 }, [
        ['Esta matriz tiene una letra, k. Se escalona igual que siempre, dejando k indicada.', {}],
        ['F₂ − 2F₁ deja la fila (0, k + 2 | 3). Todo depende de si k + 2 es cero.', { esc: 1 }],
        ['Con k = 1 el pivote k + 2 vale 3: dos pivotes y las rectas se cortan. Una solución.', { rec: 1 }],
        ['Con k = −2 la fila queda (0, 0 | 3), que dice 0 = 3: rectas paralelas, ninguna solución.', { k: -2 }],
        ['Aquí nunca hay infinitas: para eso también tendría que anularse el 3 de la columna b.', {}],
      ], 'Con un parámetro se escalona dejando k indicada; el caso cambia en los k que anulan un pivote.'),
      xpHaz('dibujo', 'El sistema $x - 2y = 1$, $2x + ky = 4$ escalona a $(0,\\; k + 4 \\mid 2)$. Elige $k$ para que **no tenga solución**.', { dib: haz4, v: { k: 0 }, metas: { k: -4 }, alto: 214,
        manijas: [{ k: 'k', min: -6, max: 6, paso: 1, et: 'k' }],
        lee: v => `fila 2: $(0,\\; ${v.k + 4} \\mid 2)$`,
        dice: v => (v.k === -4 ? 'La fila queda (0, 0 | 2): 0 = 2, rectas paralelas.' : 'El pivote k + 4 no es cero: las rectas se cortan.') },
        'Con $k = -4$: $k + 4 = 0$ y la fila es $(0\\;\\; 0 \\mid 2)$, que dice $0 = 2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una alcancía tiene 12 monedas de 100, 200 y 500 pesos que suman 3000. Escalonando, con $c = t$: $a = 3t - 6$, $b = 18 - 4t$. Mueve $t$ hasta que haya tantas de 100 como de 500.', { dib: alcancia, v: { t: 1 }, metas: { t: 3 }, alto: 236,
        manijas: [{ k: 't', min: 1, max: 5, paso: 1, et: 't, las monedas de 500' }],
        lee: v => `$(a, b, c) = (${3 * v.t - 6}, ${18 - 4 * v.t}, ${v.t})$`,
        dice: v => { const a = 3 * v.t - 6, b = 18 - 4 * v.t; return a < 0 || b < 0 ? 'Cumple las ecuaciones, pero no hay monedas negativas.' : a === v.t ? '3 de 100, 6 de 200 y 3 de 500: 12 monedas y 3000 pesos.' : `Hay ${a} de 100 y ${v.t} de 500: todavía no son iguales.`; } },
        'Con $t = 3$: $a = 3$, $b = 6$, $c = 3$. Hay infinitas soluciones, pero solo $t = 2, 3, 4$ dan monedas que existen.')],
  ], 'El rango decide: distinto en A y en [A | b], ninguna; igual al número de incógnitas, una; menor, infinitas con libres.');
}
