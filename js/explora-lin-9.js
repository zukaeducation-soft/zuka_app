// Álgebra Lineal · explicación de lin-9 «Programación lineal en el plano» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: una restricción es un semiplano, la región factible es su intersección, y al correr la recta de nivel el
// óptimo aparece en un vértice. Los ejemplos no son los de los ejercicios. Piezas de dibujo locales (el kit LK no está cargado).
{
  const sg = n => String(n).replace(/-/g, '−');
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P) => {
    let h = '';
    for (let x = P.x0; x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = P.y0; y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    for (let x = 2; x <= P.x1; x += 2) h += K.t(P.X(x), P.Y(0) + 13, sg(x), 's tm');
    for (let y = 2; y <= P.y1; y += 2) h += K.t(P.X(0) - 5, P.Y(y) + 4, sg(y), 's tm', 'end');
    return h;
  };
  const ok1 = (r, x, y) => r[0] * x + r[1] * y <= r[2] + 1e-9;
  const dentro = (rs, x, y) => x >= -1e-9 && y >= -1e-9 && rs.every(r => ok1(r, x, y));
  // Región factible recortada a la caja del plano, como polígono ordenado.
  const region = (rs, P) => {
    const L = [...rs, [1, 0, 0], [0, 1, 0], [1, 0, P.x1], [0, 1, P.y1]], q = [];
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const [a, b, c] = L[i], [d, e, f] = L[j], D = a * e - b * d;
      if (Math.abs(D) < 1e-9) continue;
      const x = (c * e - b * f) / D, y = (a * f - c * d) / D;
      if (x <= P.x1 + 1e-9 && y <= P.y1 + 1e-9 && dentro(rs, x, y) && !q.some(u => Math.hypot(u[0] - x, u[1] - y) < 1e-6)) q.push([x, y]);
    }
    const cx = q.reduce((s, u) => s + u[0], 0) / q.length, cy = q.reduce((s, u) => s + u[1], 0) / q.length;
    return q.sort((u, w) => Math.atan2(u[1] - cy, u[0] - cx) - Math.atan2(w[1] - cy, w[0] - cx));
  };
  const sombra = (K, P, rs, cls = 'fho') => K.p(region(rs, P).map(([x, y]) => [P.X(x), P.Y(y)]), cls);
  // Tramo visible de la recta ax + by = c.
  const rec = (K, P, a, b, c, cls) => {
    const q = [], m = (x, y) => { if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9 && !q.some(u => Math.hypot(u[0] - x, u[1] - y) < 1e-6)) q.push([x, y]); };
    if (Math.abs(b) > 1e-9) { m(P.x0, (c - a * P.x0) / b); m(P.x1, (c - a * P.x1) / b); }
    if (Math.abs(a) > 1e-9) { m((c - b * P.y0) / a, P.y0); m((c - b * P.y1) / a, P.y1); }
    return q.length > 1 ? K.l(P.X(q[0][0]), P.Y(q[0][1]), P.X(q[1][0]), P.Y(q[1][1]), cls) : '';
  };
  const P = pl({ x0: 0, x1: 8, y0: 0, y1: 6 }, 30, 170, 24);
  const asa = [{ k: ['x', 'y'], min: [0, 0], max: [8, 6], paso: 1, en: v => [P.X(v.x), P.Y(v.y)], de: (x, y) => [(x - 30) / 24, (170 - y) / 24] }];

  // 1 · una restricción es un semiplano
  const S1 = [[2, 1, 6]];
  const semi = (v, K) => rej(K, P) + K.f(v.s, sombra(K, P, S1)) + K.f(v.l, rec(K, P, 2, 1, 6, 'la gr') + K.t(232, 24, '2x + y = 6', 'ta', 'start'))
    + K.f(v.p1, K.c(P.X(1), P.Y(1), 6, 'fO') + K.t(232, 54, '(1, 1): 3 ≤ 6', 's to', 'start'))
    + K.f(v.p2, K.c(P.X(3), P.Y(3), 6, 'fF') + K.t(232, 76, '(3, 3): 9 > 6', 's tf', 'start'))
    + K.f(v.q, K.t(232, 110, 'x ≥ 0, y ≥ 0', 's tg', 'start'));
  const S1h = [[1, 2, 8]];
  const semiH = (v, K) => rej(K, P) + sombra(K, P, S1h) + rec(K, P, 1, 2, 8, 'la gr') + K.t(232, 24, 'x + 2y ≤ 8', 'ta', 'start')
    + K.c(P.X(v.x), P.Y(v.y), 7, v.x + 2 * v.y <= 8 ? 'fA' : 'fF') + K.t(232, 54, `${v.x} + ${2 * v.y} = ${v.x + 2 * v.y}`, `s ${v.x + 2 * v.y === 8 ? 'to' : 'tm'}`, 'start');

  // 2 · región factible y vértices
  const S2 = [[1, 2, 8], [1, 0, 4]];
  const V2 = [[0, 0], [4, 0], [4, 2], [0, 4]];
  const reg = (v, K) => rej(K, P) + K.f(v.r, sombra(K, P, S2)) + K.f(v.a, rec(K, P, 1, 2, 8, 'la gr') + K.t(232, 24, 'x + 2y ≤ 8', 'ta', 'start'))
    + K.f(v.b, rec(K, P, 1, 0, 4, 'lg gr') + K.t(232, 46, 'x ≤ 4', 'tg', 'start'))
    + K.f(v.v, V2.map(([x, y]) => K.c(P.X(x), P.Y(y), 5, 'fO')).join(''))
    + K.f(v.c, K.c(P.X(4), P.Y(2), 9, 'fo') + K.t(232, 80, 'x + 2y = 8', 's ta', 'start') + K.t(232, 98, 'x = 4', 's tg', 'start') + K.t(232, 120, '→ (4, 2)', 's to', 'start'));
  const S2h = [[1, 1, 6], [1, 3, 12]];
  const regH = (v, K) => rej(K, P) + sombra(K, P, S2h) + rec(K, P, 1, 1, 6, 'la gr') + rec(K, P, 1, 3, 12, 'lg gr')
    + K.t(232, 24, 'x + y ≤ 6', 'ta', 'start') + K.t(232, 46, 'x + 3y ≤ 12', 'tg', 'start')
    + K.c(P.X(v.x), P.Y(v.y), 7, dentro(S2h, v.x, v.y) ? 'fA' : 'fF');

  // 3 · rectas de nivel
  const nivel = (v, K) => {
    const c = Math.round(v.c * 10) / 10;
    let h = rej(K, P) + sombra(K, P, S2) + rec(K, P, 1, 2, 8, 'lm') + rec(K, P, 1, 0, 4, 'lm') + K.t(232, 24, 'z = x + y', 'ta', 'start');
    if (c > 0.05) h += rec(K, P, 1, 1, c, 'lf gr d') + K.t(232, 48, `z = ${c}`, 'tf', 'start');
    for (const k of [2, 4]) if (c > k + 0.4) h += rec(K, P, 1, 1, k, 'lm d');
    return h + K.f(v.o, K.c(P.X(4), P.Y(2), 9, 'fo') + K.t(232, 76, 'óptimo: (4, 2)', 's to', 'start'));
  };
  const nivH = (v, K) => rej(K, P) + sombra(K, P, S2) + rec(K, P, 1, 2, 8, 'lm') + rec(K, P, 1, 0, 4, 'lm')
    + rec(K, P, 2, 1, v.c, `${v.c <= 10 ? 'la' : 'lf'} gr d`) + K.t(232, 24, `2x + y = ${v.c}`, v.c <= 10 ? 'ta' : 'tf', 'start')
    + K.t(232, 46, v.c <= 10 ? 'toca la región' : 'ya no la toca', 's tm', 'start');

  // Problema: dos artesanías
  const S4 = [[2, 1, 10], [1, 3, 15]];
  const arte = (v, K) => {
    const ok = dentro(S4, v.x, v.y);
    return rej(K, P) + sombra(K, P, S4) + rec(K, P, 2, 1, 10, 'la gr') + rec(K, P, 1, 3, 15, 'lg gr')
      + K.t(232, 24, 'barro: 2x + y ≤ 10', 's ta', 'start') + K.t(232, 44, 'horas: x + 3y ≤ 15', 's tg', 'start')
      + K.c(P.X(v.x), P.Y(v.y), 7, ok ? 'fA' : 'fF') + K.t(232, 76, ok ? `z = ${3 * v.x + 4 * v.y}` : 'fuera', `s ${ok ? 'ta' : 'tf'}`, 'start');
  };

  xpLec('lin-9', [
    ['Semiplanos',
      xpMira('dibujo', 'Cuando los recursos son limitados, cada límite es una desigualdad lineal. Así se ve en el plano.', { dib: semi, v: { l: 0, p1: 0, p2: 0, s: 0, q: 0 }, alto: 200 }, [
        ['Una restricción como 2x + y ≤ 6 parte el plano con la recta 2x + y = 6.', { l: 1 }],
        ['Prueba un punto: (1, 1) da 2 + 1 = 3, que no pasa de 6. Ese lado cumple.', { p1: 1 }],
        ['En cambio (3, 3) da 9, que pasa de 6: el otro lado no cumple.', { p2: 1 }],
        ['La restricción es un semiplano: la recta y todo el lado del origen.', { s: 1 }, '$2x + y \\le 6$'],
        ['Como no se fabrican cantidades negativas, se añaden x ≥ 0 y y ≥ 0.', { q: 1 }],
      ], 'Una restricción $ax + by \\le c$ es un semiplano; un punto de prueba dice de qué lado.'),
      xpHaz('dibujo', 'Arrastra el punto a un plan que **agote justo** la restricción $x + 2y \\le 8$, con $x$ y $y$ positivos.', { dib: semiH, v: { x: 7, y: 5 }, alto: 200, manijas: asa,
        cumple: v => v.x + 2 * v.y === 8 && v.x > 0 && v.y > 0, sol: { x: 4, y: 2 },
        lee: v => `$${v.x} + 2 \\cdot ${v.y} = ${v.x + 2 * v.y}$`,
        dice: v => (v.x + 2 * v.y === 8 ? (v.x > 0 && v.y > 0 ? 'Está sobre la recta: el recurso se agota justo.' : 'Está en la recta, pero sobre un eje.') : v.x + 2 * v.y < 8 ? 'Cumple, pero aún sobra recurso.' : 'Se pasa: ese plan no se puede.') },
        'Sirven $(2, 3)$, $(4, 2)$ o $(6, 1)$: todos dan $x + 2y = 8$.')],
    ['Región factible y vértices',
      xpMira('dibujo', 'Con varias restricciones, los planes posibles tienen que cumplirlas **todas**.', { dib: reg, v: { a: 0, b: 0, r: 0, v: 0, c: 0 }, alto: 200 }, [
        ['Dos restricciones: x + 2y ≤ 8 y x ≤ 4, además de x, y ≥ 0.', { a: 1, b: 1 }],
        ['La región factible es la intersección de los semiplanos: un polígono.', { r: 1 }],
        ['Sus esquinas son los vértices. Cada una es el cruce de dos rectas del borde.', { v: 1 }],
        ['Por ejemplo, x + 2y = 8 con x = 4 da 2y = 4: el vértice (4, 2).', { c: 1 }, '$x = 4,\\; y = 2$'],
        ['Los vértices son (0, 0), (4, 0), (4, 2) y (0, 4).', {}],
      ], 'La región factible es la intersección de los semiplanos; sus vértices salen de resolver dos ecuaciones a la vez.'),
      xpHaz('dibujo', 'Arrastra el punto al vértice donde se cortan $x + y = 6$ y $x + 3y = 12$.', { dib: regH, v: { x: 0, y: 0 }, metas: { x: 3, y: 3 }, alto: 200, manijas: asa,
        lee: v => `$x + y = ${v.x + v.y}$, $x + 3y = ${v.x + 3 * v.y}$`,
        dice: v => (v.x === 3 && v.y === 3 ? 'Las dos se agotan a la vez: es el vértice.' : 'En ese punto no se agotan las dos.') },
        'Restando las ecuaciones, $2y = 6$: $y = 3$ y $x = 3$.')],
    ['Rectas de nivel',
      xpMira('dibujo', 'Entre todos los planes posibles, ¿cuál da **más ganancia**? Las rectas de nivel lo muestran.', { dib: nivel, v: { c: 0, o: 0 }, alto: 200 }, [
        ['En esta región queremos el plan que haga más grande z = x + y.', {}],
        ['Los planes con z = 2 forman una recta. Todos dan la misma ganancia.', { c: 2 }, '$x + y = 2$'],
        ['Los de z = 4 forman otra recta, paralela a la anterior y más lejos del origen.', { c: 4 }],
        ['Al subir z la recta se corre. La última que toca la región es z = 6.', { c: 6, o: 1 }, '$z_{\\max} = 6$'],
        ['Ese último contacto es un vértice: basta comparar z en las esquinas.', {}],
      ], 'Al subir $z$ la recta de nivel se corre paralela; el último punto que toca la región es un vértice.'),
      xpHaz('dibujo', 'En la misma región, sube $z = 2x + y$ hasta el **mayor valor** que todavía toca la región.', { dib: nivH, v: { c: 0 }, metas: { c: 10 }, alto: 240,
        manijas: [{ k: 'c', min: 0, max: 14, paso: 1, et: 'z = 2x + y' }],
        lee: v => `$2x + y = ${v.c}$`,
        dice: v => (v.c === 10 ? 'Toca solo en el vértice (4, 2): es el máximo.' : v.c < 10 ? 'Todavía cruza la región: se puede más.' : 'Ya no toca la región.') },
        'En los vértices: $z(4, 0) = 8$, $z(4, 2) = 10$ y $z(0, 4) = 4$. El máximo es 10.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un artesano hace $x$ jarrones y $y$ platos: barro $2x + y \\le 10$, horas $x + 3y \\le 15$. Gana $z = 3x + 4y$. Arrastra el mejor plan.', { dib: arte, v: { x: 0, y: 0 }, metas: { x: 3, y: 4 }, alto: 200, manijas: asa,
        lee: v => `$z = 3 \\cdot ${v.x} + 4 \\cdot ${v.y} = ${3 * v.x + 4 * v.y}$`,
        dice: v => (v.x === 3 && v.y === 4 ? 'Es el vértice con mayor ganancia: z = 25.' : dentro(S4, v.x, v.y) ? 'Ese plan se puede, pero hay uno que gana más.' : 'Ese plan se pasa de algún límite.') },
        'Los vértices son $(5, 0)$, $(3, 4)$ y $(0, 5)$, con $z = 15$, $25$ y $20$. El mejor es $(3, 4)$.')],
  ], 'Las restricciones forman un polígono y el mejor plan está en uno de sus vértices: se hallan y se compara $z$.');
}
