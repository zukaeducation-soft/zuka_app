// Álgebra Lineal · explicación de lin-33 «Proyección y Gram-Schmidt» (spec 2026-12-07-curso-algebra-lineal). La proyección
// como la sombra que cae a 90° sobre una recta y sobre un plano, y = ŷ + z, y Gram-Schmidt quitando la sombra paso a paso.
// Los ejemplos no son los de los ejercicios. Piezas de dibujo locales (el kit LK no está cargado aquí).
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
  const p3 = (cx, cy, u, az = 35, el = 26) => {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    return ([x, y, z]) => [cx + (x * Math.cos(a) - y * Math.sin(a)) * u, cy - (z * Math.cos(e) - (x * Math.sin(a) + y * Math.cos(a)) * Math.sin(e)) * u];
  };
  const f3 = (K, C, a, b, cls) => { const p = C(a), q = C(b); return fle(K, p[0], p[1], q[0], q[1], cls); };

  // 1 · la sombra sobre una recta
  const P1 = { ...pl({ x0: -2, x1: 5, y0: -1, y1: 4 }, 100, 146, 28) };
  const sombra = (v, K) => {
    let h = rej(K, P1) + K.f(v.r, K.l(P1.X(-2), P1.Y(-1), P1.X(5), P1.Y(2.5), 'lg gr') + vec(K, P1, [2, 1], 'lg', 'u'));
    h += K.f(v.y, vec(K, P1, [1, 3], 'lf', 'y'));
    h += K.f(v.l, K.l(P1.X(1), P1.Y(3), P1.X(2), P1.Y(1), 'la d') + K.c(P1.X(2), P1.Y(1), 5, 'fAi'));
    h += K.f(v.z, fle(K, P1.X(2), P1.Y(1), P1.X(1), P1.Y(3), 'lo') + K.t(P1.X(1.5) - 10, P1.Y(2), 'z', 'to', 'end'));
    return h + K.f(v.c, K.t(332, 26, 'ŷ = (5/5)·u = (2, 1)', 's ta', 'end') + K.t(332, 46, 'z = y − ŷ = (−1, 2)', 's to', 'end'));
  };
  const P1h = pl({ x0: -1, x1: 5, y0: -1, y1: 4 }, 120, 140, 30);
  const sombraH = (v, K) => {
    const q = [v.t, 2 * v.t], dd = 5 - 5 * v.t, ok = v.t === 1;
    return rej(K, P1h) + K.l(P1h.X(-0.5), P1h.Y(-1), P1h.X(2), P1h.Y(4), 'lg') + vec(K, P1h, [1, 2], 'lg', 'u')
      + K.c(P1h.X(5), P1h.Y(0), 5, 'fF') + K.t(P1h.X(5), P1h.Y(0) - 10, 'y', 'tf') + K.l(P1h.X(5), P1h.Y(0), P1h.X(q[0]), P1h.Y(q[1]), ok ? 'lo' : 'la d')
      + K.c(P1h.X(q[0]), P1h.Y(q[1]), 5, ok ? 'fO' : 'fAi') + K.t(8, 176, `(y − t·u)·u = ${sg(dd)}`, `s ${ok ? 'to' : 'ta'}`, 'start');
  };

  // 2 · sobre un plano: y = ŷ + z
  const C2 = p3(160, 150, 32);
  const piso = (v, K) => {
    const q = (a, b) => C2([a, b, 0]);
    let h = K.p([q(-1, -1.5), q(3.2, -1.5), q(3.2, 2.5), q(-1, 2.5)], 'fh') + K.t(q(3.2, -1.5)[0] + 4, q(3.2, -1.5)[1] + 12, 'W', 'tg', 'start')
      + f3(K, C2, [0, 0, 0], [1, 0, 0], 'lg') + f3(K, C2, [0, 0, 0], [0, 1, 0], 'lg');
    h += K.f(v.y, f3(K, C2, [0, 0, 0], [2, 1, 3], 'lf') + K.t(C2([2, 1, 3])[0] + 8, C2([2, 1, 3])[1], 'y', 'tf', 'start'));
    h += K.f(v.s, K.l(...C2([2, 1, 3]), ...C2([2, 1, 0]), 'la d') + K.c(...C2([2, 1, 0]), 5, 'fAi'));
    h += K.f(v.p, f3(K, C2, [0, 0, 0], [2, 1, 0], 'la') + K.t(C2([2, 1, 0])[0] + 8, C2([2, 1, 0])[1] + 10, 'ŷ', 'ta', 'start'));
    h += K.f(v.z, f3(K, C2, [2, 1, 0], [2, 1, 3], 'lo') + K.t(C2([2, 1, 1.5])[0] + 8, C2([2, 1, 1.5])[1], 'z', 'to', 'start'));
    return h + K.f(v.c, K.t(8, 22, 'y = (2, 1, 3) = (2, 1, 0) + (0, 0, 3)', 's ta', 'start'));
  };
  const C2h = p3(150, 140, 30);
  const pisoH = (v, K) => {
    const Q = [v.c1 + v.c2, v.c1 - v.c2, 0], Y = [3, 1, 4], ok = v.c1 === 2 && v.c2 === 1, q = (a, b) => C2h([a, b, 0]);
    return K.p([q(-1.5, -2), q(4.6, -2), q(4.6, 3), q(-1.5, 3)], 'fh') + f3(K, C2h, [0, 0, 0], [1, 1, 0], 'lg') + f3(K, C2h, [0, 0, 0], [1, -1, 0], 'lg')
      + K.t(C2h([1, 1, 0])[0] + 6, C2h([1, 1, 0])[1] - 4, 'u₁', 's tg', 'start') + K.t(C2h([1, -1, 0])[0] - 4, C2h([1, -1, 0])[1] + 12, 'u₂', 's tg', 'end')
      + f3(K, C2h, [0, 0, 0], Y, 'lf') + K.t(C2h(Y)[0] + 8, C2h(Y)[1], 'y', 'tf', 'start')
      + K.l(...C2h(Y), ...C2h(Q), ok ? 'lo' : 'la d') + K.c(...C2h(Q), 5, ok ? 'fO' : 'fAi')
      + K.t(8, 22, `c₁u₁ + c₂u₂ = (${sg(Q[0])}, ${sg(Q[1])}, 0)`, `s ${ok ? 'to' : 'ta'}`, 'start');
  };

  // 3 · Gram-Schmidt: quitar la sombra
  const P3 = pl({ x0: -2, x1: 4, y0: -1, y1: 3 }, 130, 132, 34);
  const gs = (v, K) => {
    let h = rej(K, P3) + vec(K, P3, [2, 0], 'lg', 'v₁') + K.f(v.v, vec(K, P3, [1, 2], 'lf', 'v₂'));
    h += K.f(v.s, K.l(P3.X(1), P3.Y(2), P3.X(1), P3.Y(0), 'la d') + fle(K, P3.X(0), P3.Y(0), P3.X(1), P3.Y(0), 'la') + K.t(P3.X(1), P3.Y(0) + 26, 'sombra (1, 0)', 's ta'));
    h += K.f(v.w, vec(K, P3, [0, 2], 'lo', 'w₂') + K.pl([[P3.X(0) + 9, P3.Y(0)], [P3.X(0) + 9, P3.Y(0) - 9], [P3.X(0), P3.Y(0) - 9]], 'lm'));
    return h + K.f(v.c, K.t(8, 22, 'w₂ = v₂ − (v₂·v₁ / v₁·v₁) v₁ = (1, 2) − (1, 0)', 's ta', 'start'));
  };
  const P3h = pl({ x0: -3, x1: 3, y0: -1, y1: 3 }, 170, 132, 34);
  const gsH = (v, K) => {
    const ok = v.x === -1 && v.y === 1, d = v.x + v.y;
    return rej(K, P3h) + vec(K, P3h, [1, 1], 'lg', 'v₁') + vec(K, P3h, [0, 2], 'lf', 'v₂') + K.l(P3h.X(0), P3h.Y(2), P3h.X(v.x), P3h.Y(v.y), 'lm d')
      + (v.x || v.y ? vec(K, P3h, [v.x, v.y], ok ? 'lo' : 'la', 'w₂') : '') + K.t(8, 22, `w₂·v₁ = ${sg(d)}`, `s ${d === 0 ? 'to' : 'ta'}`, 'start')
      + K.t(332, 22, `quitado: (${sg(-v.x)}, ${sg(2 - v.y)})`, 's tm', 'end');
  };

  // Problema: el punto de una carretera recta más cercano a un dron
  const Pp = pl({ x0: -1, x1: 7, y0: -1, y1: 7 }, 120, 214, 26);
  const dron = (v, K) => {
    const q = [v.t, v.t], d2 = (2 - v.t) ** 2 + (6 - v.t) ** 2, ok = v.t === 4;
    return rej(K, Pp) + K.l(Pp.X(-1), Pp.Y(-1), Pp.X(7), Pp.Y(7), 'lg') + K.t(Pp.X(7) - 4, Pp.Y(7) + 16, 'carretera', 's tg', 'end')
      + K.c(Pp.X(2), Pp.Y(6), 6, 'fF') + K.t(Pp.X(2) + 10, Pp.Y(6) - 6, 'dron (2, 6)', 's tf', 'start')
      + K.l(Pp.X(2), Pp.Y(6), Pp.X(q[0]), Pp.Y(q[1]), ok ? 'lo' : 'la d') + K.t(332, 22, `distancia² = ${d2}`, `s ${ok ? 'to' : 'ta'}`, 'end');
  };

  xpLec('lin-33', [
    ['La sombra sobre una recta',
      xpMira('dibujo', 'Proyectar es dejar caer una **sombra a 90°**: el punto de la recta más cercano.', { dib: sombra, v: { r: 0, y: 0, l: 0, z: 0, c: 0 }, alto: 200 }, [
        ['Una recta pasa por el origen en la dirección de u = (2, 1).', { r: 1 }],
        ['Desde y = (1, 3), una lámpara alumbra en ángulo recto sobre la recta.', { y: 1 }],
        ['La sombra cae en el pie de la perpendicular: es el punto más cercano a y.', { l: 1 }],
        ['Lo que sobra, z = y − ŷ, queda perpendicular a u.', { z: 1 }, '$\\mathbf{z}\\cdot\\mathbf{u} = 0$'],
        ['Pedir z·u = 0 da la fórmula: y·u entre u·u veces u.', { c: 1 }, '$\\hat{\\mathbf{y}} = \\tfrac{\\mathbf{y}\\cdot\\mathbf{u}}{\\mathbf{u}\\cdot\\mathbf{u}}\\,\\mathbf{u}$'],
      ], 'La sombra sobre la recta de $u$ es $\\tfrac{y\\cdot u}{u\\cdot u}\\,u$: el punto de la recta más cercano a $y$.'),
      xpHaz('dibujo', 'Desliza el punto $t\\,\\mathbf{u}$ por la recta de $\\mathbf{u} = (1, 2)$ hasta la sombra de $\\mathbf{y} = (5, 0)$.', { dib: sombraH, v: { t: 0 }, metas: { t: 1 }, alto: 260,
        manijas: [{ k: 't', min: 0, max: 2, paso: 1, et: 't, cuántas veces u' }],
        lee: v => `$(\\mathbf{y} - ${v.t}\\mathbf{u})\\cdot\\mathbf{u} = ${5 - 5 * v.t}$`,
        dice: v => (v.t === 1 ? 'Cae a 90°: esa es la sombra.' : 'El segmento no cae en ángulo recto.') },
        '$\\tfrac{\\mathbf{y}\\cdot\\mathbf{u}}{\\mathbf{u}\\cdot\\mathbf{u}} = \\tfrac{5}{5} = 1$: la sombra es $\\hat{\\mathbf{y}} = (1, 2)$.')],
    ['Sobre un plano: y = ŷ + z',
      xpMira('dibujo', 'Sobre un plano $W$ la sombra también cae a 90°, y parte a $\\mathbf{y}$ en dos piezas.', { dib: piso, v: { y: 0, s: 0, p: 0, z: 0, c: 0 }, alto: 230 }, [
        ['W es el piso, generado por dos vectores ortogonales.', {}],
        ['El punto y = (2, 1, 3) flota sobre el piso.', { y: 1 }],
        ['Una plomada desde y cae a 90° sobre el piso.', { s: 1 }],
        ['Donde toca está ŷ, la proyección: el punto de W más cercano a y.', { p: 1 }],
        ['Lo que queda, z, es perpendicular a todo W: vive en W perp.', { z: 1 }, '$\\mathbf{y} = \\hat{\\mathbf{y}} + \\mathbf{z}$'],
        ['Con una base ortogonal de W, ŷ suma las sombras sobre cada vector de la base.', { c: 1 }, '$\\hat{\\mathbf{y}} = \\sum \\tfrac{\\mathbf{y}\\cdot\\mathbf{u}_i}{\\mathbf{u}_i\\cdot\\mathbf{u}_i}\\mathbf{u}_i$'],
      ], 'Todo $y$ se parte en $\\hat{y} \\in W$ y $z \\in W^{\\perp}$; con base ortogonal, $\\hat{y}$ suma las sombras.'),
      xpHaz('dibujo', 'El piso es $W = \\operatorname{gen}\\{(1, 1, 0), (1, -1, 0)\\}$. Ajusta $c_1$ y $c_2$ para que $c_1\\mathbf{u}_1 + c_2\\mathbf{u}_2$ sea la sombra de $\\mathbf{y} = (3, 1, 4)$.', { dib: pisoH, v: { c1: 0, c2: 0 }, metas: { c1: 2, c2: 1 }, alto: 290,
        manijas: [{ k: 'c1', min: -2, max: 4, paso: 1, et: 'c₁' }, { k: 'c2', min: -2, max: 4, paso: 1, et: 'c₂' }],
        lee: v => `$c_1 = ${v.c1}$, $c_2 = ${v.c2}$`,
        dice: v => (v.c1 === 2 && v.c2 === 1 ? 'La plomada cae justo ahí: (3, 1, 0).' : 'Ese punto del piso no está debajo de y.') },
        '$c_1 = \\tfrac{4}{2} = 2$ y $c_2 = \\tfrac{2}{2} = 1$: $\\hat{\\mathbf{y}} = (3, 1, 0)$ y $\\mathbf{z} = (0, 0, 4)$.')],
    ['Gram-Schmidt: quitar la sombra',
      xpMira('dibujo', 'Gram-Schmidt convierte una base cualquiera en una **ortogonal** quitando sombras.', { dib: gs, v: { v: 0, s: 0, w: 0, c: 0 }, alto: 214 }, [
        ['Se empieza con v₁ = (2, 0): el primer vector se queda como está.', {}],
        ['El segundo, v₂ = (1, 2), no es perpendicular a v₁.', { v: 1 }],
        ['Su sombra sobre v₁ es (1, 0): es la parte que sobra.', { s: 1 }],
        ['Al quitarla queda w₂ = (0, 2), perpendicular a v₁.', { w: 1, c: 1 }, '$\\mathbf{w}_2 = \\mathbf{v}_2 - \\tfrac{\\mathbf{v}_2\\cdot\\mathbf{v}_1}{\\mathbf{v}_1\\cdot\\mathbf{v}_1}\\mathbf{v}_1$'],
        ['Con un tercer vector se le quitan dos sombras, una por cada w anterior.', {}],
        ['Al dividir cada w entre su longitud, la base queda ortonormal: A = QR.', {}, '$A = QR$'],
      ], 'Gram-Schmidt: cada vector nuevo pierde sus sombras sobre los $\\mathbf{w}$ anteriores; el espacio generado no cambia.'),
      xpHaz('dibujo', 'Con $\\mathbf{v}_1 = (1, 1)$ y $\\mathbf{v}_2 = (0, 2)$, arrastra la punta de $\\mathbf{w}_2$ hasta quitarle a $\\mathbf{v}_2$ su sombra sobre $\\mathbf{v}_1$.', { dib: gsH, v: { x: 0, y: 2 }, alto: 190,
        manijas: [{ k: ['x', 'y'], min: [-3, -1], max: [3, 3], paso: 1, en: v => [P3h.X(v.x), P3h.Y(v.y)], de: (x, y) => [(x - P3h.ox) / P3h.u, (P3h.oy - y) / P3h.u] }],
        cumple: v => v.x === -1 && v.y === 1, sol: { x: -1, y: 1 },
        lee: v => `$\\mathbf{w}_2\\cdot\\mathbf{v}_1 = ${v.x + v.y}$`,
        dice: v => (v.x === -1 && v.y === 1 ? 'Perpendicular a v₁ y le falta justo la sombra.' : v.x + v.y === 0 ? 'Es perpendicular, pero no es v₂ menos su sombra.' : 'Todavía no es perpendicular a v₁.') },
        'La sombra es $\\tfrac{2}{2}(1, 1) = (1, 1)$, así que $\\mathbf{w}_2 = (0, 2) - (1, 1) = (-1, 1)$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un dron está en $(2, 6)$ y una carretera recta pasa por el origen con dirección $(1, 1)$. Desliza el punto $(t, t)$ de la carretera **más cercano** al dron.', { dib: dron, v: { t: 0 }, alto: 290,
        manijas: [{ k: 't', min: 0, max: 6, paso: 1, en: v => [Pp.X(v.t), Pp.Y(v.t)], de: (x, y) => ((x - Pp.ox) / Pp.u + (Pp.oy - y) / Pp.u) / 2 }],
        cumple: v => v.t === 4, sol: { t: 4 },
        lee: v => `$\\text{distancia}^2 = ${(2 - v.t) ** 2 + (6 - v.t) ** 2}$`,
        dice: v => (v.t === 4 ? 'El segmento cae a 90°: es el punto más cercano.' : 'Hay un punto de la carretera más cerca del dron.') },
        '$\\tfrac{(2, 6)\\cdot(1, 1)}{(1, 1)\\cdot(1, 1)} = \\tfrac{8}{2} = 4$: el punto es $(4, 4)$, a distancia $\\sqrt{8}$.')],
  ], 'Proyectar es dejar caer la sombra a 90°: $\\mathbf{y} = \\hat{\\mathbf{y}} + \\mathbf{z}$, y Gram-Schmidt quita sombras para ortogonalizar.');
}
