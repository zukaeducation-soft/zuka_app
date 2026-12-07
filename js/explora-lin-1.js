// Álgebra Lineal · explicación de lin-1 «Vectores y combinaciones lineales» (spec 2026-12-07-curso-algebra-lineal).
// Intuición primero: un vector es una flecha y una lista; sumar es encadenar viajes, un escalar estira o voltea, y con dos
// vectores se teje una rejilla inclinada. Los ejemplos no son los de los ejercicios. Dibujo con piezas XPK (el kit LK de los
// juegos no se carga en las explicaciones: las piezas que hacen falta van aquí).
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
  // Flecha con punta llena del color de su trazo.
  const RELL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' }, TX = { la: 'ta', lg: 'tg', lf: 'tf', lo: 'to', lm: 'tm' };
  const fl = (K, P, a, b, cls = 'la', et = '') => {
    const x1 = P.X(a[0]), y1 = P.Y(a[1]), x2 = P.X(b[0]), y2 = P.Y(b[1]), L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const g = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(g), by = y2 - hd * Math.sin(g), c = cls.split(' ')[0];
    return K.l(x1, y1, bx, by, `${cls} gv`) + K.p([[x2, y2], [bx - s * Math.sin(g), by + s * Math.cos(g)], [bx + s * Math.sin(g), by - s * Math.cos(g)]], RELL[c] || 'fAi')
      + (et ? K.t(x2 + 12 * Math.cos(g) - 10 * Math.sin(g), y2 + 12 * Math.sin(g) + 10 * Math.cos(g) + 4, et, TX[c] || 'ta') : '');
  };
  const pt = (K, P, q, et, cls = 'fk') => K.c(P.X(q[0]), P.Y(q[1]), 5, cls) + (et ? K.t(P.X(q[0]) + 8, P.Y(q[1]) - 8, et, 's', 'start') : '');
  const lerp = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);

  // 1 · flecha y lista
  const P1 = pl({ x0: -2, x1: 8, y0: -2, y1: 5 }, 62, 170, 26);
  const flecha = (v, K) => {
    let h = rej(K, P1) + K.f(v.a, fl(K, P1, [0, 0], [3, 2], 'la gr', 'v'));
    h += K.f(v.c, K.l(P1.X(0), P1.Y(0), P1.X(3), P1.Y(0), 'lg d') + K.l(P1.X(3), P1.Y(0), P1.X(3), P1.Y(2), 'lo d')
      + K.t(P1.X(1.5), P1.Y(0) + 26, '3', 'tg') + K.t(P1.X(3) + 8, P1.Y(1) + 4, '2', 'to', 'start') + K.t(8, 16, 'v = (3, 2)', 'ta', 'start'));
    const o = lerp([0, 0], [4, 1], v.m);
    h += K.f(v.m, fl(K, P1, o, [o[0] + 3, o[1] + 2], 'la d', 'v') + pt(K, P1, o, '', 'fn'));
    if (v.l > 0.5) h += K.t(332, 16, v.l > 1.5 ? 'ℝ⁵: (3, 7, 2, 9, 4)' : 'ℝ³: (2, −1, 4)', 'tf', 'end');
    return h;
  };
  // 2 · sumar y estirar: u = (1, 3), v = (3, −1)
  const P2 = pl({ x0: -5, x1: 7, y0: -3, y1: 6 }, 146, 158, 24);
  const U = [1, 3], V = [3, -1], S = [4, 2];
  const sumar = (v, K) => {
    let h = rej(K, P2) + fl(K, P2, [0, 0], U, 'la gr', 'u') + fl(K, P2, [0, 0], V, 'lg gr', 'v');
    const o = lerp([0, 0], U, v.s);
    h += K.f(v.s, fl(K, P2, o, [o[0] + 3, o[1] - 1], 'lg d'));
    h += K.f(v.r, fl(K, P2, [0, 0], S, 'lo gr', 'u + v'));
    h += K.f(v.q, fl(K, P2, V, S, 'la d'));
    if (v.e > 0.01) { const c = v.c, w = [c * U[0], c * U[1]]; h += K.f(v.e, fl(K, P2, [0, 0], w, 'lf gr', c === -1 ? '−u' : `${Number.isInteger(c) ? sg(c) : ''}u`)); }
    return h;
  };
  const W = [-2, 1];
  const estira = (v, K) => rej(K, P2) + K.l(P2.X(4), P2.Y(-3), P2.X(4), P2.Y(6), 'lf gr') + K.t(P2.X(4) + 6, 16, 'x = 4', 's tf', 'start')
    + K.l(P2.X(-6), P2.Y(3), P2.X(7), P2.Y(-3.5), 'lm d') + fl(K, P2, [0, 0], W, 'lg gr', 'w') + fl(K, P2, [0, 0], [v.c * W[0], v.c * W[1]], 'la gr');
  // 3 · combinaciones: v₁ = (1, 1), v₂ = (−1, 2)
  const P3 = pl({ x0: -6, x1: 6, y0: -3, y1: 7 }, 170, 168, 22);
  const A1 = [1, 1], A2 = [-1, 2], cb = (a, b, c1, c2) => [c1 * a[0] + c2 * b[0], c1 * a[1] + c2 * b[1]];
  const tejer = (K, a, b, op) => {
    let h = `<g opacity="${op}">`;
    for (let k = -4; k <= 4; k++) {
      const p = cb(a, b, k, -4), q = cb(a, b, k, 4), r = cb(a, b, -4, k), s = cb(a, b, 4, k);
      h += K.l(P3.X(p[0]), P3.Y(p[1]), P3.X(q[0]), P3.Y(q[1]), 'lg') + K.l(P3.X(r[0]), P3.Y(r[1]), P3.X(s[0]), P3.Y(s[1]), 'lo');
    }
    return `${h}</g>`;
  };
  const combina = (v, K) => {
    const B2 = v.par > 0.5 ? [2, 2] : A2;
    let h = rej(K, P3) + K.f(v.g, tejer(K, A1, B2, 0.4)) + fl(K, P3, [0, 0], A1, 'lg gr', 'v₁') + fl(K, P3, [0, 0], B2, 'lo gr', 'v₂');
    h += K.f(v.p, fl(K, P3, [0, 0], A1, 'lg d') + fl(K, P3, A1, [-1, 5], 'lo d'));
    h += K.f(v.b, pt(K, P3, [-1, 5], 'b', 'fF'));
    if (v.par > 0.5) h += K.t(332, 16, 'v₂ = 2v₁: solo una recta', 's tf', 'end');
    return h;
  };
  const juntaP = (v, K) => {
    const q = cb(A1, A2, v.c1, v.c2);
    return rej(K, P3) + tejer(K, A1, A2, 0.35) + fl(K, P3, [0, 0], A1, 'lg gr', 'v₁') + fl(K, P3, [0, 0], A2, 'lo gr', 'v₂')
      + K.c(P3.X(0), P3.Y(3), 6, 'fF') + K.t(P3.X(0) + 9, P3.Y(3) - 8, 'b', 's tf', 'start') + K.t(8, 16, `${sg(v.c1)}·v₁ + ${sg(v.c2)}·v₂ = (${sg(q[0])}, ${sg(q[1])})`, 's tm', 'start');
  };
  // Problema: un bote con dos motores
  const P4 = pl({ x0: 0, x1: 9, y0: 0, y1: 8 }, 30, 180, 19);
  const bote = (v, K) => {
    const a = [2 * v.a, v.a], q = [2 * v.a, v.a + v.b];
    return rej(K, P4) + K.r(P4.X(6) - 10, P4.Y(7) - 6, 20, 12, 'fk', 3) + K.t(P4.X(6), P4.Y(7) - 12, 'muelle (6, 7)', 's', 'middle')
      + fl(K, P4, [0, 0], a, 'lg gr') + fl(K, P4, a, q, 'lo gr') + K.c(P4.X(q[0]), P4.Y(q[1]), 6, 'fA')
      + K.t(332, 16, 'motor A: (2, 1) por hora', 's tg', 'end') + K.t(332, 34, 'motor B: (0, 1) por hora', 's to', 'end');
  };

  xpLec('lin-1', [
    ['Flechas y listas',
      xpMira('dibujo', 'Un **vector** guarda dos cosas a la vez: cuánto y hacia dónde.', { dib: flecha, v: { a: 0, c: 0, m: 0, l: 0 }, alto: 226 }, [
        ['Un vector es una flecha: esta va 3 cuadros a la derecha y 2 hacia arriba.', { a: 1 }],
        ['Esos dos números son sus componentes, y se escribe como una lista: v = (3, 2).', { c: 1 }, '$\\mathbf{v} = (3, 2)$'],
        ['Si la flecha se traslada sin girarla ni estirarla, sigue siendo el mismo vector.', { m: 1 }],
        ['Lo que cuenta es el recorrido de la cola a la punta: 3 a la derecha y 2 arriba.', {}, '$(3, 2)$'],
        ['En el espacio hacen falta tres números: (2, −1, 4) es una flecha de ℝ³.', { l: 1 }, '$(2, -1, 4) \\in \\mathbb{R}^3$'],
        ['Y una lista de n números, como los precios de cinco productos, es un vector de ℝⁿ.', { l: 2 }, '$(3, 7, 2, 9, 4) \\in \\mathbb{R}^5$'],
      ], 'Un vector es una flecha (cuánto y hacia dónde) y una lista de componentes; en $\\mathbb{R}^n$ lleva $n$ números.'),
      xpHaz('dibujo', 'Un velero va del muelle $(1, 1)$ a la boya $(4, -1)$. Arrastra la punta del vector, con la cola en el origen, para que sea su **desplazamiento**.', {
        dib: (v, K) => rej(K, P1) + K.c(P1.X(1), P1.Y(1), 5, 'fk') + K.c(P1.X(4), P1.Y(-1), 5, 'fF') + K.t(P1.X(1) - 8, P1.Y(1) - 8, 'muelle', 's', 'end')
          + K.t(P1.X(4) + 8, P1.Y(-1) + 4, 'boya', 's', 'start') + fl(K, P1, [0, 0], [v.x, v.y], 'la gr'),
        v: { x: 1, y: 3 }, metas: { x: 3, y: -2 }, alto: 226,
        manijas: [{ k: ['x', 'y'], min: [-2, -2], max: [8, 5], paso: 1, en: v => [P1.X(v.x), P1.Y(v.y)], de: (x, y) => [(x - P1.ox) / P1.u, (P1.oy - y) / P1.u] }],
        lee: v => `$(${v.x}, ${v.y})$`,
        dice: v => (v.x === 3 && v.y === -2 ? 'Ese es: punta menos cola, (4 − 1, −1 − 1).' : 'Todavía no: cuenta cuánto cambia la x y cuánto la y del muelle a la boya.') },
        'El desplazamiento de un punto a otro es punta menos cola: $(4, -1) - (1, 1) = (3, -2)$.')],
    ['Sumar y estirar',
      xpMira('dibujo', 'Con vectores se hacen dos operaciones: **sumar** y **multiplicar por un número**.', { dib: sumar, v: { s: 0, r: 0, q: 0, e: 0, c: 1 }, alto: 250 }, [
        ['Sumar es encadenar viajes: primero u = (1, 3) y luego v = (3, −1).', {}],
        ['Se pone la cola de v en la punta de u; el viaje completo va del origen a la nueva punta.', { s: 1 }],
        ['Esa flecha es u + v = (4, 2): se suman las componentes una por una.', { r: 1 }, '$(1 + 3,\\; 3 - 1) = (4, 2)$'],
        ['En el otro orden se llega al mismo punto: las dos rutas forman un paralelogramo.', { q: 1 }, '$\\mathbf{u} + \\mathbf{v} = \\mathbf{v} + \\mathbf{u}$'],
        ['Multiplicar por 2 estira: 2u tiene el doble de largo y la misma dirección.', { e: 1, c: 2 }, '$2\\mathbf{u} = (2, 6)$'],
        ['Con un número negativo se voltea: −u apunta al revés. Restar v es sumar −v.', { c: -1 }, '$\\mathbf{u} - \\mathbf{v} = \\mathbf{u} + (-1)\\mathbf{v}$'],
      ], 'Se suma punta con cola (componente a componente); $c\\mathbf{v}$ estira si $|c| > 1$, encoge si $|c| < 1$ y voltea si $c < 0$.'),
      xpHaz('dibujo', 'La flecha es $c\\,\\mathbf{w}$ con $\\mathbf{w} = (-2, 1)$. Estírala o voltéala hasta que su punta toque la recta $x = 4$.', { dib: estira, v: { c: 1 }, metas: { c: -2 }, alto: 240,
        manijas: [{ k: 'c', min: -3, max: 2, paso: 1, en: v => [P2.X(v.c * W[0]), P2.Y(v.c * W[1])], de: (x, y) => ((x - P2.ox) / P2.u * W[0] + (P2.oy - y) / P2.u * W[1]) / 5, rot: v => sg(v.c) }],
        lee: v => `$${v.c}\\,\\mathbf{w} = (${-2 * v.c}, ${v.c})$`,
        dice: v => (v.c === -2 ? 'La punta toca x = 4: el número negativo volteó la flecha.' : v.c > 0 ? 'Así apunta a la izquierda; la recta está a la derecha.' : 'Va bien volteada, pero la punta no está en x = 4.') },
        'La x de $c\\mathbf{w}$ es $-2c$; para que valga 4, $c = -2$: la flecha se voltea y se estira al doble.')],
    ['Combinaciones lineales',
      xpMira('dibujo', 'Con dos vectores y dos números se arma casi cualquier punto del plano.', { dib: combina, v: { g: 0, p: 0, b: 0, par: 0 }, alto: 240 }, [
        ['Con v₁ = (1, 1) y v₂ = (−1, 2) se arman combinaciones c₁v₁ + c₂v₂, con c₁ y c₂ números.', {}],
        ['Sus múltiplos enteros tejen una rejilla inclinada: cada nudo es una combinación.', { g: 1 }],
        ['¿Se llega a b = (−1, 5)? Un tramo de v₁ y dos de v₂ caen justo ahí.', { b: 1, p: 1 }, '$1(1, 1) + 2(-1, 2) = (-1, 5)$'],
        ['Hallar c₁ y c₂ es resolver un sistema: una ecuación por cada componente.', {}, '$c_1 - c_2 = -1,\\quad c_1 + 2c_2 = 5$'],
        ['Si v₂ fuera paralelo a v₁, como (2, 2), la rejilla se aplasta en una sola recta.', { par: 1, p: 0 }],
        ['Entonces solo se llega a los puntos de esa recta, y b queda por fuera.', {}, '$(2, 2) = 2(1, 1)$'],
      ], 'Llegar a $\\mathbf{b}$ con $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2$ es resolver un sistema. Dos vectores paralelos solo generan una recta.'),
      xpHaz('dibujo', 'Con los mismos $\\mathbf{v}_1 = (1, 1)$ y $\\mathbf{v}_2 = (-1, 2)$, arrastra la combinación hasta el punto $\\mathbf{b} = (0, 3)$.', { dib: juntaP, v: { c1: 2, c2: -1 }, metas: { c1: 1, c2: 1 }, alto: 240,
        manijas: [{ k: ['c1', 'c2'], min: [-1, -1], max: [2, 2], paso: 1, en: v => { const q = cb(A1, A2, v.c1, v.c2); return [P3.X(q[0]), P3.Y(q[1])]; },
          de: (x, y) => { const X = (x - P3.ox) / P3.u, Y = (P3.oy - y) / P3.u; return [(2 * X + Y) / 3, (Y - X) / 3]; } }],
        lee: v => `$${v.c1}\\,\\mathbf{v}_1 + (${v.c2})\\,\\mathbf{v}_2$`,
        dice: v => (v.c1 === 1 && v.c2 === 1 ? 'Llegaste: un tramo de cada uno.' : 'Ese nudo no es b: sigue la rejilla inclinada.') },
        '$\\mathbf{v}_1 + \\mathbf{v}_2 = (1 - 1,\\; 1 + 2) = (0, 3)$: $c_1 = c_2 = 1$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un bote tiene dos motores: el A lo mueve $(2, 1)$ por hora y el B, $(0, 1)$. ¿Cuántas horas debe andar cada uno para llegar al muelle $(6, 7)$?', { dib: bote, v: { a: 1, b: 1 }, metas: { a: 3, b: 4 }, alto: 290,
        manijas: [{ k: 'a', min: 0, max: 6, paso: 1, et: 'horas del motor A' }, { k: 'b', min: 0, max: 6, paso: 1, et: 'horas del motor B' }],
        lee: v => `$${v.a}(2, 1) + ${v.b}(0, 1) = (${2 * v.a}, ${v.a + v.b})$`,
        dice: v => (v.a === 3 && v.b === 4 ? 'El bote atraca: (6, 7) es combinación de los dos motores.' : 2 * v.a === 6 ? 'La x ya cuadra; falta la y.' : 'La x solo la da el motor A: mira cuántas horas hacen 6.') },
        'La x solo viene del motor A: $2a = 6$, $a = 3$. La y: $3 + b = 7$, $b = 4$.')],
  ], 'Un vector es flecha y lista: se suma punta con cola, un escalar lo estira o voltea, y combinar es resolver un sistema.');
}
