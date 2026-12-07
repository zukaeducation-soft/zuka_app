// Álgebra Lineal · explicación de lin-19 «Espacio generado» (spec 2026-12-07-curso-algebra-lineal). Intuición primero: con dos
// flechas y sus pesos se llega a cualquier punto del plano; luego lo que generan uno, dos o tres vectores en ℝ³, la pregunta
// «¿está b en el generado?» con curvas, y una mezcla de alimentos. Los ejemplos no son los de los ejercicios. Piezas locales
// con el mismo trazo del kit LK.
{
  const sg = n => String(n).replace('-', '−');
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fl = (K, x1, y1, x2, y2, cls = 'la', et = '', dx = 8, dy = -6) => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a);
    const base = cls.split(' ').find(c => RELL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(a), by + s * Math.cos(a)], [bx + s * Math.sin(a), by - s * Math.cos(a)]], RELL[base])
      + (et ? K.t(x2 + dx, y2 + dy, et, `s ${base === 'lg' ? 'tg' : base === 'lo' ? 'to' : base === 'lf' ? 'tf' : 'ta'}`, 'start') : '');
  };
  const caja = (x0, x1, y0, y1, L, T, ux, uy) => ({ x0, x1, y0, y1, X: x => L + (x - x0) * ux, Y: y => T + (y1 - y) * uy });
  const rej = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = Math.ceil(P.y0); y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    return h;
  };
  const curva = (K, P, g, cls) => {
    let h = '', t = [];
    const fin = () => { if (t.length > 1) h += K.pl(t, cls); t = []; };
    for (let i = 0; i <= 60; i++) { const x = P.x0 + (P.x1 - P.x0) * i / 60, y = g(x); if (y >= P.y0 && y <= P.y1) t.push([P.X(x), P.Y(y)]); else fin(); }
    fin();
    return h;
  };
  // Cámara 3D como la de LK.p3.
  const p3 = (cx, cy, u, az = 35, el = 22) => {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    return ([x, y, z]) => { const X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a); return [cx + X * u, cy - (z * Math.cos(e) - Y * Math.sin(e)) * u]; };
  };
  const ejes = (K, P, L) => [[L, 0, 0, 'x'], [0, L, 0, 'y'], [0, 0, L, 'z']].map(([x, y, z, t]) => { const b = P([x, y, z]), a = P([0, 0, 0]); return K.l(a[0], a[1], b[0], b[1], 'lm') + K.t(b[0] + 6, b[1] + 4, t, 's tm', 'start'); }).join('');

  // 1 · dos flechas y sus pesos llegan a cualquier punto
  const U = [2, 1], V = [-1, 2];
  const P1 = caja(-4, 6, -2, 6, 30, 14, 28, 26);
  const at1 = q => [P1.X(q[0]), P1.Y(q[1])];
  const mezcla = (v, K) => {
    const O = at1([0, 0]);
    let h = rej(K, P1) + fl(K, ...O, ...at1(U), 'lg', 'u') + fl(K, ...O, ...at1(V), 'lo', 'v', -18, -6);
    h += K.f(v.a, fl(K, ...O, ...at1([4, 2]), 'lg gr', '2u', 4, 16));
    h += K.f(v.b, fl(K, ...at1([4, 2]), ...at1([3, 4]), 'lo gr') + K.c(...at1([3, 4]), 5, 'fk') + K.t(P1.X(3) + 9, P1.Y(4) - 6, '2u + v = (3, 4)', 's ta', 'start'));
    if (v.c) {
      let g = '';
      for (let i = -3; i <= 3; i++) {
        g += K.l(...at1([i * U[0] - 3 * V[0], i * U[1] - 3 * V[1]]), ...at1([i * U[0] + 3 * V[0], i * U[1] + 3 * V[1]]), 'lg');
        g += K.l(...at1([i * V[0] - 3 * U[0], i * V[1] - 3 * U[1]]), ...at1([i * V[0] + 3 * U[0], i * V[1] + 3 * U[1]]), 'lo');
      }
      h += `<g opacity="0.35">${g}</g>` + K.t(332, 230, 'las combinaciones cubren el plano', 's tm', 'end');
    }
    return h;
  };
  const A2 = [1, 1], B2 = [1, -1];
  const P1b = caja(-2, 6, -3, 4, 50, 10, 28, 18);
  const llega = (v, K) => {
    const at = q => [P1b.X(q[0]), P1b.Y(q[1])], O = at([0, 0]), m = [v.a * A2[0], v.a * A2[1]], f = [m[0] + v.b * B2[0], m[1] + v.b * B2[1]];
    return rej(K, P1b) + K.c(...at([4, 2]), 8, 'fo') + K.t(P1b.X(4) + 12, P1b.Y(2) + 4, 'meta', 's to', 'start')
      + fl(K, ...O, ...at(m), 'lg gr') + fl(K, ...at(m), ...at(f), 'lo gr') + K.c(...at(f), 4, 'fk')
      + K.t(8, 152, `${v.a}u + (${sg(v.b)})v = (${sg(f[0])}, ${sg(f[1])})`, 's ta', 'start');
  };

  // 2 · lo que generan uno, dos o tres vectores en ℝ³
  const C = p3(170, 120, 26);
  const gen3 = (v, K) => {
    const O = C([0, 0, 0]), a = [1, 0, 1], b = [0, 1, 1], c = [1, 1, 2], d = [0, 0, 2];
    let h = ejes(K, C, 3.2);
    h += K.f(v.r, K.l(...C(a.map(x => -2.4 * x)), ...C(a.map(x => 2.4 * x)), 'la gr') + K.t(8, 16, 'gen{a}: una recta', 's ta', 'start'));
    h += K.f(v.p, K.p([[-2, -2], [2, -2], [2, 2], [-2, 2]].map(([s, t]) => C(a.map((x, i) => s * x + t * b[i]))), 'fa') + K.t(8, 34, 'gen{a, b}: un plano', 's tg', 'start'));
    h += fl(K, ...O, ...C(a), 'la', 'a') + K.f(v.p, fl(K, ...O, ...C(b), 'lg', 'b'));
    h += K.f(v.c, fl(K, ...O, ...C(c), 'lo gr', 'a + b') + K.t(332, 16, 'c = a + b no agrega nada', 's to', 'end'));
    h += K.f(v.d, fl(K, ...O, ...C(d), 'lf gr', 'd', 8, 2) + K.t(332, 34, 'd sale del plano: todo ℝ³', 's tf', 'end'));
    return h + K.c(...O, 4, 'fk');
  };
  const tresFilas = K => [['(2, 0, 0), (0, 3, 0)', 34], ['(1, −1, 2), (−3, 3, −6)', 104], ['(1, 0, 0), (0, 1, 0), (0, 0, 1)', 174]]
    .map(([t, y]) => K.t(8, y, t, 's', 'start') + K.l(8, y + 34, 332, y + 34, 'ls')).join('');

  // 3 · ¿está b en el generado? con curvas
  const PC = caja(-2, 2, -4, 8, 40, 14, 66, 15);
  const curvas = (v, K) => {
    let h = rej(K, PC) + curva(K, PC, x => 1 + x, 'lg') + curva(K, PC, x => x * x, 'lo')
      + K.t(8, 16, 'g₁ = 1 + x', 's tg', 'start') + K.t(332, 16, 'g₂ = x²', 's to', 'end');
    h += K.f(v.b, curva(K, PC, x => 2 + 2 * x - x * x, 'la gr') + K.t(8, 214, 'b = 2 + 2x − x²', 's ta', 'start'));
    h += K.f(v.m, curva(K, PC, x => 2 * (1 + x) - x * x, 'lf d') + K.t(332, 214, '2g₁ − g₂ = b ✓', 's to', 'end'));
    h += K.f(v.n, curva(K, PC, x => 2 + 3 * x, 'lf gr') + K.t(8, 232, 'c = 2 + 3x: pide 2 y 3 al mismo peso ✗', 's tf', 'start'));
    return h;
  };
  const P3b = caja(-1, 8, -2, 5, 30, 14, 32, 24);
  const enRecta = (v, K) => {
    const at = q => [P3b.X(q[0]), P3b.Y(q[1])], O = at([0, 0]), ok = v.t === 3;
    return rej(K, P3b) + K.l(...at([-1, -0.5]), ...at([8, 4]), 'la gr') + fl(K, ...O, ...at([2, 1]), 'lg', 'u', 2, 16)
      + K.c(...at([6, v.t]), 6, ok ? 'fo' : 'ff') + K.t(P3b.X(6) + 10, P3b.Y(v.t) + 4, `b = (6, ${sg(v.t)})`, `s ${ok ? 'to' : 'tf'}`, 'start')
      + K.t(8, 198, 'gen{u}: la recta de u', 's ta', 'start');
  };

  // Problema: dos alimentos y una dieta
  const dieta = (v, K) => {
    const pro = 2 * v.a + v.b, car = v.a + 3 * v.b, bar = (y, val, meta, cls, et) => K.t(8, y + 14, et, 's tm', 'start') + K.r(110, y, Math.min(200, val * 20), 20, cls, 4)
      + K.l(110 + meta * 20, y - 6, 110 + meta * 20, y + 26, 'lf gr') + K.t(110 + meta * 20, y - 10, `meta ${meta}`, 's tf') + K.t(332, y + 14, `${val}`, `s ${val === meta ? 'to' : 'tm'}`, 'end');
    return K.t(8, 18, 'A = (2, 1) por porción', 's tg', 'start') + K.t(332, 18, 'B = (1, 3) por porción', 's to', 'end')
      + bar(58, pro, 7, 'fg', 'proteína') + bar(118, car, 6, 'fo', 'energía');
  };

  xpLec('lin-19', [
    ['Mezclar vectores',
      xpMira('dibujo', 'Con dos flechas y un peso para cada una se llega a muchos puntos: eso es una **combinación lineal**.', { dib: mezcla, v: { a: 0, b: 0, c: 0 }, alto: 236 }, [
        ['Tienes dos flechas, u = (2, 1) y v = (−1, 2).', {}],
        ['Estira u con peso 2: llegas a 2u = (4, 2).', { a: 1 }],
        ['Desde ahí avanza un v: el punto es 2u + v = (3, 4).', { b: 1 }, '$2(2, 1) + (-1, 2) = (3, 4)$'],
        ['Cambiando los dos pesos llegas a cualquier punto del plano.', { c: 1 }],
      ], 'Una combinación lineal estira cada vector con su peso y suma los resultados.'),
      xpHaz('dibujo', 'Con $\\mathbf{u} = (1, 1)$ y $\\mathbf{v} = (1, -1)$, elige los pesos $a$ y $b$ para llegar a la meta $(4, 2)$.', { dib: llega, v: { a: 1, b: 2 }, alto: 236,
        manijas: [{ k: 'a', min: -2, max: 5, paso: 1, et: 'a, el peso de u' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'b, el peso de v' }], metas: { a: 3, b: 1 },
        lee: v => `$${v.a}(1, 1) + (${v.b})(1, -1) = (${v.a + v.b}, ${v.a - v.b})$`,
        dice: v => (v.a === 3 && v.b === 1 ? 'Llegaste: 3u + v = (4, 2).' : 'Todavía no: compara cada componente con la meta.') },
        'Se necesita $a + b = 4$ y $a - b = 2$: sumando, $a = 3$, y entonces $b = 1$.')],
    ['El generado',
      xpMira('dibujo', 'Todas las combinaciones de unos vectores forman su **espacio generado**.', { dib: gen3, v: { r: 0, p: 0, c: 0, d: 0 }, alto: 226 }, [
        ['Un solo vector a: sus múltiplos llenan una recta por el origen.', { r: 1 }],
        ['Con b, que no es paralelo a a, las combinaciones llenan un plano.', { p: 1 }],
        ['Un tercero que ya está en el plano no agrega nada nuevo.', { c: 1 }, '$\\mathbf{c} = \\mathbf{a} + \\mathbf{b}$'],
        ['Uno que se sale del plano completa todo el espacio.', { d: 1 }],
        ['El generado siempre tiene el cero y es cerrado: es un subespacio.', {}],
      ], 'gen{v₁, …, vₖ} es el conjunto de todas sus combinaciones; siempre es un subespacio.'),
      xpHaz('fichas', 'Arrastra lo que genera cada grupo de vectores de $\\mathbb{R}^3$. Sobra una ficha.', {
        slots: [{ x: 280, y: 30, w: 100, h: 40 }, { x: 280, y: 100, w: 100, h: 40 }, { x: 280, y: 170, w: 100, h: 40 }],
        fichas: ['una recta', 'un plano', 'todo ℝ³', 'solo el 0'], meta: ['un plano', 'una recta', 'todo ℝ³'], alto: 214, fondo: tresFilas },
        'Dos no paralelos: un plano. Uno $-3$ veces el otro: una recta. Los tres ejes: todo $\\mathbb{R}^3$.')],
    ['¿Está b en el generado?',
      xpMira('dibujo', 'Preguntar si $\\mathbf{b}$ está en el generado es buscar pesos que lo armen: un **sistema** de ecuaciones.', { dib: curvas, v: { b: 0, m: 0, n: 0 }, alto: 240 }, [
        ['Dos polinomios, g₁ = 1 + x y g₂ = x², son vectores de P₂.', {}],
        ['¿Está b = 2 + 2x − x² en su generado? Hay que hallar los pesos.', { b: 1 }],
        ['El x² solo viene de g₂: su peso es −1. El término 2 solo de g₁: su peso es 2.', { b: 1, m: 1 }, '$2g_1 - g_2 = 2 + 2x - x^2$'],
        ['El polinomio 2 + 3x pediría a g₁ dos pesos distintos: no está en el generado.', { b: 1, m: 1, n: 1 }],
      ], 'b está en el generado si el sistema de pesos tiene solución; si no la tiene, b se queda afuera.'),
      xpHaz('dibujo', 'El generado de $\\mathbf{u} = (2, 1)$ es una recta. Mueve $t$ para que $\\mathbf{b} = (6, t)$ esté en $\\operatorname{gen}\\{\\mathbf{u}\\}$.', { dib: enRecta, v: { t: -1 }, alto: 236,
        manijas: [{ k: 't', min: -2, max: 5, paso: 1, et: 't, la segunda componente' }], metas: { t: 3 },
        lee: v => `$\\mathbf{b} = (6, ${v.t})$`,
        dice: v => (v.t === 3 ? 'b = 3u: está en la recta.' : 'b no es un múltiplo de u: se sale de la recta.') },
        'Para llegar a la primera componente hace falta el peso $3$: $3\\mathbf{u} = (6, 3)$, así que $t = 3$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una porción de A da 2 de proteína y 1 de energía; una de B, 1 y 3. ¿Cuántas porciones de cada uno dan exactamente $(7, 6)$?', { dib: dieta, v: { a: 1, b: 0 }, alto: 236,
        manijas: [{ k: 'a', min: 0, max: 6, paso: 1, et: 'porciones de A' }, { k: 'b', min: 0, max: 6, paso: 1, et: 'porciones de B' }], metas: { a: 3, b: 1 },
        lee: v => `$${v.a}(2, 1) + ${v.b}(1, 3) = (${2 * v.a + v.b}, ${v.a + 3 * v.b})$`,
        dice: v => (v.a === 3 && v.b === 1 ? 'La dieta es una combinación exacta de A y B.' : 'Ajusta las porciones hasta que las dos barras toquen su meta.') },
        '$2a + b = 7$ y $a + 3b = 6$ dan $a = 3$, $b = 1$: el vector $(7, 6)$ está en el generado de $(2, 1)$ y $(1, 3)$.')],
  ], 'El generado de unos vectores son todas sus combinaciones; b está en él si el sistema de pesos tiene solución.');
}
