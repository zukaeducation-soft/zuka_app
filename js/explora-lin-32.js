// Álgebra Lineal · explicación de lin-32 «Complemento ortogonal y bases ortonormales» (spec 2026-12-07-curso-algebra-lineal).
// Perpendicular = producto punto cero, el complemento ortogonal como lo que es perpendicular a todo W, las dimensiones que se
// reparten el espacio y las coordenadas que salen como sombras en una base ortogonal. Los ejemplos no son los de los ejercicios.
// Piezas de dibujo locales (el kit LK no está cargado aquí).
{
  const sg = n => String(n).replace(/-/g, '−');
  const pl = (B, ox, oy, u) => ({ ...B, ox, oy, u, X: x => ox + x * u, Y: y => oy - y * u });
  const rej = (K, P, cada = 2) => {
    let h = '';
    for (let x = P.x0; x <= P.x1; x++) h += K.l(P.X(x), P.Y(P.y0), P.X(x), P.Y(P.y1), x === 0 ? 'lm' : 'ls');
    for (let y = P.y0; y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y === 0 ? 'lm' : 'ls');
    const yx = P.Y(0) + 13, xy = P.X(0) - 5;
    for (let x = P.x0; x <= P.x1; x++) if (x && x % cada === 0) h += K.t(P.X(x), yx, sg(x), 's tm');
    for (let y = P.y0; y <= P.y1; y++) if (y && y % cada === 0) h += K.t(xy, P.Y(y) + 4, sg(y), 's tm', 'end');
    return h;
  };
  const REL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fle = (K, x1, y1, x2, y2, cls = 'la') => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a), n = K.n;
    const base = cls.split(' ').find(c => REL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + `<polygon class="xf ${REL[base]}" points="${n(x2)},${n(y2)} ${n(bx - s * Math.sin(a))},${n(by + s * Math.cos(a))} ${n(bx + s * Math.sin(a))},${n(by - s * Math.cos(a))}"/>`;
  };
  const vec = (K, P, a, cls, et, b = [0, 0]) => fle(K, P.X(b[0]), P.Y(b[1]), P.X(b[0] + a[0]), P.Y(b[1] + a[1]), cls)
    + (et ? K.t(P.X(b[0] + a[0]) + 8, P.Y(b[1] + a[1]) - 6, et, `s t${cls[1]}`, 'start') : '');
  const esq = (K, P, a, b, s = 9) => {
    const u = [a[0] / Math.hypot(...a), -a[1] / Math.hypot(...a)], w = [b[0] / Math.hypot(...b), -b[1] / Math.hypot(...b)], O = [P.X(0), P.Y(0)];
    return K.pl([[O[0] + u[0] * s, O[1] + u[1] * s], [O[0] + (u[0] + w[0]) * s, O[1] + (u[1] + w[1]) * s], [O[0] + w[0] * s, O[1] + w[1] * s]], 'lm');
  };
  // Cámara 3D ortográfica (x a la derecha-adelante, y al fondo, z arriba).
  const p3 = (cx, cy, u, az = 35, el = 24) => {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    return ([x, y, z]) => [cx + (x * Math.cos(a) - y * Math.sin(a)) * u, cy - (z * Math.cos(e) - (x * Math.sin(a) + y * Math.cos(a)) * Math.sin(e)) * u];
  };

  // 1 · perpendicular es producto punto cero
  const P1 = pl({ x0: -4, x1: 4, y0: -3, y1: 4 }, 170, 116, 24);
  const perp = (v, K) => {
    let h = rej(K, P1) + K.f(v.a, vec(K, P1, [2, 1], 'lg', 'a'));
    h += K.f(v.l, K.l(P1.X(-1.5), P1.Y(3), P1.X(1.5), P1.Y(-3), 'lo d') + vec(K, P1, [1, -2], 'lo', '−b'));
    h += K.f(v.b, vec(K, P1, [-1, 2], 'la', 'b') + esq(K, P1, [2, 1], [-1, 2]));
    return h + K.f(v.c, K.t(170, 222, 'a·b = 2·(−1) + 1·2 = 0', 'ta'));
  };
  const P1h = pl({ x0: -4, x1: 4, y0: -4, y1: 4 }, 170, 116, 24);
  const perpH = (v, K) => rej(K, P1h) + vec(K, P1h, [2, -3], 'lg', 'w') + (v.x || v.y ? vec(K, P1h, [v.x, v.y], 'la', 'v') : '')
    + K.t(8, 228, `v·w = 2·(${sg(v.x)}) − 3·(${sg(v.y)}) = ${sg(2 * v.x - 3 * v.y)}`, `s ${2 * v.x - 3 * v.y === 0 && (v.x || v.y) ? 'to' : 'ta'}`, 'start');

  // 2 · el complemento ortogonal en el espacio
  const C2 = p3(170, 128, 30);
  const comp = (v, K) => {
    const q = (a, b) => C2([a, b, 0]), O = C2([0, 0, 0]), Z = C2([0, 0, 3]), Zm = C2([0, 0, -1.6]);
    let h = K.f(v.pl, K.p([q(-2.4, -2.4), q(2.4, -2.4), q(2.4, 2.4), q(-2.4, 2.4)], 'fh') + K.t(q(2.4, -2.4)[0] + 4, q(2.4, -2.4)[1] + 14, 'W', 'tg', 'start')
      + fle(K, O[0], O[1], ...C2([2, 0, 0]), 'lg') + fle(K, O[0], O[1], ...C2([0, 2, 0]), 'lg'));
    h += K.f(v.n, K.l(Zm[0], Zm[1], Z[0], Z[1], 'lo') + K.t(Z[0] + 8, Z[1] + 4, 'W⊥', 'to', 'start') + K.pl([[O[0] + 10, O[1]], [O[0] + 10, O[1] - 10], [O[0], O[1] - 10]], 'lm'));
    return h + K.f(v.d, K.t(170, 214, 'dim W + dim W⊥ = 2 + 1 = 3', 'ta'));
  };
  const dimH = (v, K) => {
    let h = K.t(170, 22, 'ℝ⁷: siete direcciones independientes', 's tm');
    for (let i = 0; i < 7; i++) {
      const cls = i < 3 ? 'fg' : i < 3 + v.k ? 'fo' : 'fn';
      h += K.r(30 + i * 40, 50, 34, 44, cls, 6) + K.t(47 + i * 40, 77, i < 3 ? 'W' : i < 3 + v.k ? 'W⊥' : '', 's ta');
    }
    const t = 3 + v.k;
    return h + K.t(170, 130, `3 + ${v.k} = ${t}`, `ta`) + K.t(170, 156, t === 7 ? 'llenan el espacio, sin sobrar' : t < 7 ? 'faltan direcciones' : 'se pasan del espacio', `s ${t === 7 ? 'to' : 'tf'}`);
  };

  // 3 · coordenadas en una base ortogonal: sombras
  const P3 = pl({ x0: -3, x1: 5, y0: -1, y1: 5 }, 110, 140, 22);
  const coords = (v, K) => {
    let h = rej(K, P3) + K.f(v.g, vec(K, P3, [1, 2], 'lg', 'u₁') + vec(K, P3, [-2, 1], 'lf', 'u₂') + esq(K, P3, [1, 2], [-2, 1]))
      + K.c(P3.X(4), P3.Y(3), 5, 'fAi') + K.t(P3.X(4) + 8, P3.Y(3) - 6, 'y', 'ta', 'start');
    h += K.f(v.c1, fle(K, P3.X(0), P3.Y(0), P3.X(2), P3.Y(4), 'lg d') + K.t(228, 40, 'c₁ = 10/5 = 2', 's tg', 'start'));
    h += K.f(v.c2, fle(K, P3.X(2), P3.Y(4), P3.X(4), P3.Y(3), 'lf d') + K.t(228, 62, 'c₂ = −5/5 = −1', 's tf', 'start'));
    return h + K.f(v.s, K.t(228, 90, 'y = 2u₁ − u₂', 's to', 'start') + K.t(170, 186, 'base ortonormal: c = y·u', 's to'));
  };
  const P3h = pl({ x0: -5, x1: 5, y0: -5, y1: 5 }, 170, 100, 18);
  const onH = (v, K) => {
    const q1 = [0.6, 0.8], q2 = [-0.8, 0.6], a = [v.c1 * q1[0], v.c1 * q1[1]], b = [a[0] + v.c2 * q2[0], a[1] + v.c2 * q2[1]], ok = v.c1 === 3 && v.c2 === -4;
    return rej(K, P3h, 5) + K.c(P3h.X(5), P3h.Y(0), 5, 'fAi') + K.t(P3h.X(5) - 4, P3h.Y(0) - 8, 'y', 'ta', 'end')
      + vec(K, P3h, [3 * q1[0], 3 * q1[1]].map(x => x / 3), 'lg', 'q₁') + vec(K, P3h, q2, 'lf', 'q₂')
      + (v.c1 ? fle(K, P3h.X(0), P3h.Y(0), P3h.X(a[0]), P3h.Y(a[1]), 'lg d') : '') + (v.c2 ? fle(K, P3h.X(a[0]), P3h.Y(a[1]), P3h.X(b[0]), P3h.Y(b[1]), 'lf d') : '')
      + K.c(P3h.X(b[0]), P3h.Y(b[1]), 4, ok ? 'fO' : 'fM');
  };

  // Problema: una dirección perpendicular a una pared y de largo fijo
  const Pp = pl({ x0: -5, x1: 5, y0: -5, y1: 5 }, 170, 120, 20);
  const pared = (v, K) => {
    const pts = [];
    for (let k = 0; k <= 48; k++) pts.push([Pp.X(5 * Math.cos(k * Math.PI / 24)), Pp.Y(5 * Math.sin(k * Math.PI / 24))]);
    const d = 4 * v.x - 3 * v.y, L = v.x * v.x + v.y * v.y;
    return rej(K, Pp, 5) + K.pl(pts, 'lm d') + K.l(Pp.X(-5), Pp.Y(3.75), Pp.X(5), Pp.Y(-3.75), 'lg') + vec(K, Pp, [4, -3], 'lg', 'w')
      + (v.x || v.y ? vec(K, Pp, [v.x, v.y], 'la', 'v') : '')
      + K.t(8, 236, `v·w = ${sg(d)}`, `s ${d === 0 ? 'to' : 'ta'}`, 'start') + K.t(332, 236, `‖v‖² = ${L}`, `s ${L === 25 ? 'to' : 'ta'}`, 'end');
  };

  xpLec('lin-32', [
    ['Perpendicular es producto punto cero',
      xpMira('dibujo', 'Dos vectores son **ortogonales** cuando forman una esquina. El producto punto lo detecta sin medir ángulos.', { dib: perp, v: { a: 0, b: 0, l: 0, c: 0 }, alto: 232 }, [
        ['Dos flechas son perpendiculares cuando forman una esquina, como dos paredes de un cuarto.', { a: 1 }],
        ['Con a = (2, 1) y b = (−1, 2) se ve la esquina en el dibujo.', { b: 1 }],
        ['El producto punto lo confirma sin transportador: suma de productos igual a cero.', { c: 1 }, '$\\mathbf{a}\\cdot\\mathbf{b} = 2(-1) + 1\\cdot 2 = 0$'],
        ['Todos los múltiplos de b también dan cero con a: forman una recta entera.', { l: 1 }],
        ['Esa recta reúne todo lo que es perpendicular a a. Pronto tendrá nombre.', {}],
      ], 'Dos vectores son ortogonales si su producto punto vale $0$: $\\mathbf{a}\\cdot\\mathbf{b} = 0$.'),
      xpHaz('dibujo', 'Con $\\mathbf{w} = (2, -3)$, arrastra la punta de un $\\mathbf{v}$ **distinto de cero** que sea ortogonal a $\\mathbf{w}$.', { dib: perpH, v: { x: 2, y: 2 }, alto: 240,
        manijas: [{ k: ['x', 'y'], min: [-4, -4], max: [4, 4], paso: 1, en: v => [P1h.X(v.x), P1h.Y(v.y)], de: (x, y) => [(x - P1h.ox) / P1h.u, (P1h.oy - y) / P1h.u] }],
        cumple: v => (v.x || v.y) && 2 * v.x - 3 * v.y === 0, sol: { x: 3, y: 2 },
        lee: v => `$\\mathbf{v}\\cdot\\mathbf{w} = ${2 * v.x - 3 * v.y}$`,
        dice: v => (!v.x && !v.y ? 'El cero es ortogonal a todo, pero se pide otro.' : 2 * v.x - 3 * v.y === 0 ? 'Producto punto cero: forman esquina.' : 'El producto punto aún no es cero.') },
        '$2v_1 - 3v_2 = 0$: por ejemplo $\\mathbf{v} = (3, 2)$ o $(-3, -2)$.')],
    ['El complemento ortogonal',
      xpMira('dibujo', 'Lo que es perpendicular a **todo** un subespacio $W$ forma otro subespacio: $W^{\\perp}$.', { dib: comp, v: { pl: 0, n: 0, d: 0 }, alto: 226 }, [
        ['W es un plano por el origen del espacio, como el piso de un cuarto.', { pl: 1 }],
        ['Lo que es perpendicular a todo el piso es la recta vertical: se llama W perp.', { n: 1 }, '$W^{\\perp}$'],
        ['No hace falta probar cada vector de W: basta con una base, dos productos punto en cero.', {}],
        ['Las dimensiones se reparten el espacio: dos del piso y una vertical.', { d: 1 }, '$\\dim W + \\dim W^{\\perp} = n$'],
        ['Si W son las filas de una matriz, W perp es su espacio nulo.', {}, '$(\\operatorname{Fil} A)^{\\perp} = \\operatorname{Nul} A$'],
      ], '$W^{\\perp}$ reúne los vectores ortogonales a todo $W$; basta revisar una base y $\\dim W + \\dim W^{\\perp} = n$.'),
      xpHaz('dibujo', 'En $\\mathbb{R}^7$, un subespacio $W$ tiene dimensión 3. Desliza la dimensión de $W^{\\perp}$.', { dib: dimH, v: { k: 0 }, metas: { k: 4 }, alto: 260,
        manijas: [{ k: 'k', min: 0, max: 7, paso: 1, et: 'dim W⊥' }],
        lee: v => `$3 + ${v.k} = ${3 + v.k}$`,
        dice: v => (v.k === 4 ? 'Entre los dos llenan las siete direcciones.' : 3 + v.k < 7 ? 'Faltan direcciones por cubrir.' : 'Se pasan: el espacio tiene siete.') },
        '$\\dim W^{\\perp} = 7 - 3 = 4$.')],
    ['Coordenadas que son sombras',
      xpMira('dibujo', 'En una base **ortogonal** cada coordenada se calcula sola, sin resolver un sistema.', { dib: coords, v: { g: 0, c1: 0, c2: 0, s: 0 }, alto: 196 }, [
        ['u₁ = (1, 2) y u₂ = (−2, 1) son ortogonales: su producto punto es cero.', { g: 1 }],
        ['Queremos escribir y = (4, 3) como combinación de los dos, sin plantear sistema.', {}],
        ['Cada coordenada es una sombra: y·u₁ dividido entre u₁·u₁.', { c1: 1 }, '$c_1 = \\tfrac{10}{5} = 2$'],
        ['Lo mismo con u₂: y·u₂ entre u₂·u₂ da menos uno.', { c2: 1 }, '$c_2 = \\tfrac{-5}{5} = -1$'],
        ['Si además cada vector mide 1, la base es ortonormal y la coordenada es solo y·u.', { s: 1 }, '$c_i = \\mathbf{y}\\cdot\\mathbf{u}_i$'],
      ], 'En base ortogonal, $c_i = \\tfrac{\\mathbf{y}\\cdot\\mathbf{u}_i}{\\mathbf{u}_i\\cdot\\mathbf{u}_i}$: cada una es una sombra.'),
      xpHaz('dibujo', 'La base $\\mathbf{q}_1 = (0.6, 0.8)$, $\\mathbf{q}_2 = (-0.8, 0.6)$ es ortonormal. Ajusta $c_1$ y $c_2$ para llegar a $\\mathbf{y} = (5, 0)$.', { dib: onH, v: { c1: 0, c2: 0 }, metas: { c1: 3, c2: -4 }, alto: 290,
        manijas: [{ k: 'c1', min: -5, max: 5, paso: 1, et: 'c₁' }, { k: 'c2', min: -5, max: 5, paso: 1, et: 'c₂' }],
        lee: v => `$c_1\\mathbf{q}_1 + c_2\\mathbf{q}_2 = (${Math.round((0.6 * v.c1 - 0.8 * v.c2) * 10) / 10}, ${Math.round((0.8 * v.c1 + 0.6 * v.c2) * 10) / 10})$`,
        dice: v => (v.c1 === 3 && v.c2 === -4 ? 'Llegaste a y: c₁ = y·q₁ y c₂ = y·q₂.' : 'Todavía no llegas a y.') },
        '$c_1 = \\mathbf{y}\\cdot\\mathbf{q}_1 = 3$ y $c_2 = \\mathbf{y}\\cdot\\mathbf{q}_2 = -4$: $3\\mathbf{q}_1 - 4\\mathbf{q}_2 = (5, 0)$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un robot avanza pegado a una pared de dirección $\\mathbf{w} = (4, -3)$ y debe salir **perpendicular** a ella con un paso de largo 5. Arrastra ese paso $\\mathbf{v}$.', { dib: pared, v: { x: 5, y: 0 }, alto: 244,
        manijas: [{ k: ['x', 'y'], min: [-5, -5], max: [5, 5], paso: 1, en: v => [Pp.X(v.x), Pp.Y(v.y)], de: (x, y) => [(x - Pp.ox) / Pp.u, (Pp.oy - y) / Pp.u] }],
        cumple: v => 4 * v.x - 3 * v.y === 0 && v.x * v.x + v.y * v.y === 25, sol: { x: 3, y: 4 },
        lee: v => `$\\mathbf{v}\\cdot\\mathbf{w} = ${4 * v.x - 3 * v.y}$, $\\|\\mathbf{v}\\|^2 = ${v.x * v.x + v.y * v.y}$`,
        dice: v => (4 * v.x - 3 * v.y === 0 && v.x * v.x + v.y * v.y === 25 ? 'Perpendicular a la pared y de largo 5.' : 4 * v.x - 3 * v.y === 0 ? 'Es perpendicular, pero el largo no es 5.' : 'Todavía no es perpendicular a la pared.') },
        '$4v_1 - 3v_2 = 0$ y $v_1^2 + v_2^2 = 25$: $\\mathbf{v} = (3, 4)$ o $(-3, -4)$.')],
  ], 'Ortogonal es producto punto cero; $W^{\\perp}$ reúne lo perpendicular a $W$ y en una base ortogonal las coordenadas son sombras.');
}
