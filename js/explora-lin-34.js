// Álgebra Lineal · explicación de lin-34 «Mínimos cuadrados» (spec 2026-12-07-curso-algebra-lineal). Cuando Ax = b no tiene
// solución se busca el x que menos falla: Ax̂ es la sombra de b sobre el espacio columna, el residuo es ortogonal a las columnas
// y salen las ecuaciones normales AᵀAx = Aᵀb. Los ejemplos no son los de los ejercicios. Piezas de dibujo locales.
{
  const sg = n => String(n).replace(/-/g, '−');
  const REL = { la: 'fAi', lg: 'fG', lf: 'fF', lo: 'fO', lm: 'fM' };
  const fle = (K, x1, y1, x2, y2, cls = 'la') => {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 2) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), hd = Math.min(10, L * 0.45), s = hd * 0.42, bx = x2 - hd * Math.cos(a), by = y2 - hd * Math.sin(a), n = K.n;
    const base = cls.split(' ').find(c => REL[c]) || 'la';
    return K.l(x1, y1, bx, by, `${cls} gv`) + `<polygon class="xf ${REL[base]}" points="${n(x2)},${n(y2)} ${n(bx - s * Math.sin(a))},${n(by + s * Math.cos(a))} ${n(bx + s * Math.sin(a))},${n(by - s * Math.cos(a))}"/>`;
  };
  // Plano de datos: x de x0 a x1 en «ancho» px desde «izq», y de 0 a y1 con sy px por unidad desde «top».
  const DP = (x0, x1, y1, izq, ancho, top, sy) => ({ x0, x1, y1, X: x => izq + (x - x0) * ancho / (x1 - x0), Y: y => top + (y1 - y) * sy });
  const malla = (K, P) => {
    let h = '';
    for (let x = Math.ceil(P.x0); x <= P.x1; x++) h += K.l(P.X(x), P.Y(0), P.X(x), P.Y(P.y1), x ? 'ls' : 'lm') + K.t(P.X(x), P.Y(0) + 13, sg(x), 's tm');
    for (let y = 0; y <= P.y1; y++) h += K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), y ? 'ls' : 'lm');
    return h;
  };
  const pts = (K, P, xs, ys) => xs.map((x, i) => K.c(P.X(x), P.Y(ys[i]), 5, 'fF')).join('');
  const res = (K, P, xs, ys, f, cls) => xs.map((x, i) => K.l(P.X(x), P.Y(ys[i]), P.X(x), P.Y(f(x)), cls)).join('');
  const sse = (xs, ys, f) => xs.reduce((s, x, i) => s + (ys[i] - f(x)) ** 2, 0);
  const p3 = (cx, cy, u, az = 35, el = 26) => {
    const a = az * Math.PI / 180, e = el * Math.PI / 180;
    return ([x, y, z]) => [cx + (x * Math.cos(a) - y * Math.sin(a)) * u, cy - (z * Math.cos(e) - (x * Math.sin(a) + y * Math.cos(a)) * Math.sin(e)) * u];
  };

  // 1 · cuando no hay solución: el que menos falla
  const X1 = [0, 1, 2], Y1 = [1, 2, 2], P1 = DP(-0.5, 2.5, 3, 60, 220, 30, 44);
  const nada = (v, K) => {
    let h = malla(K, P1) + pts(K, P1, X1, Y1);
    h += K.f(v.a, K.l(P1.X(-0.5), P1.Y(0.5), P1.X(2.5), P1.Y(3), 'lf d') + K.t(8, 196, 'por los dos primeros: falla el tercero por 1', 's tf', 'start'));
    h += K.f(v.b, K.l(P1.X(-0.5), P1.Y(7 / 6 - 0.25), P1.X(2.5), P1.Y(7 / 6 + 1.25), 'la') + res(K, P1, X1, Y1, x => 7 / 6 + x / 2, 'la d'));
    return h + K.f(v.c, K.t(8, 216, 'se reparte el error: suma de cuadrados mínima', 's to', 'start'));
  };
  const X1h = [0, 1, 2], Y1h = [1, 2, 6], P1h = DP(-0.5, 2.5, 7, 60, 220, 24, 22);
  const nadaH = (v, K) => {
    const e = sse(X1h, Y1h, () => v.c);
    return malla(K, P1h) + res(K, P1h, X1h, Y1h, () => v.c, 'la d') + K.l(P1h.X(-0.5), P1h.Y(v.c), P1h.X(2.5), P1h.Y(v.c), v.c === 3 ? 'lo' : 'la') + pts(K, P1h, X1h, Y1h)
      + K.t(332, 18, `suma de cuadrados: ${e}`, `s ${v.c === 3 ? 'to' : 'ta'}`, 'end');
  };

  // 2 · la sombra de b sobre el espacio columna
  const C2 = p3(160, 150, 32);
  const sombra = (v, K) => {
    const q = (a, b) => C2([a, b, 0]);
    let h = K.p([q(-1, -1.5), q(3.4, -1.5), q(3.4, 2.6), q(-1, 2.6)], 'fh') + K.t(q(3.4, -1.5)[0] + 4, q(3.4, -1.5)[1] + 12, 'Col A', 's tg', 'start');
    h += K.f(v.c, fle(K, ...C2([0, 0, 0]), ...C2([1.4, 0, 0]), 'lg') + fle(K, ...C2([0, 0, 0]), ...C2([0, 1.4, 0]), 'lg'));
    h += K.f(v.b, fle(K, ...C2([0, 0, 0]), ...C2([2, 1.5, 2.6]), 'lf') + K.t(C2([2, 1.5, 2.6])[0] + 8, C2([2, 1.5, 2.6])[1], 'b', 'tf', 'start'));
    h += K.f(v.p, K.l(...C2([2, 1.5, 2.6]), ...C2([2, 1.5, 0]), 'la d') + K.c(...C2([2, 1.5, 0]), 5, 'fAi') + K.t(C2([2, 1.5, 0])[0] + 8, C2([2, 1.5, 0])[1] + 12, 'Ax̂', 'ta', 'start'));
    h += K.f(v.r, fle(K, ...C2([2, 1.5, 0]), ...C2([2, 1.5, 2.6]), 'lo') + K.t(C2([2, 1.5, 1.3])[0] + 8, C2([2, 1.5, 1.3])[1], 'b − Ax̂', 's to', 'start'));
    return h + K.f(v.n, K.t(8, 22, 'Aᵀ(b − Ax̂) = 0   →   AᵀA x̂ = Aᵀb', 'ta', 'start'));
  };
  const A2 = [1, 2, 2], B2 = [0, 3, 6];
  const barras = (v, K) => {
    let h = K.t(8, 18, 'a = (1, 2, 2), b = (0, 3, 6): barras de b y de x·a', 's tm', 'start');
    A2.forEach((a, i) => {
      const y = 44 + i * 46, b = B2[i], xa = v.x * a;
      h += K.t(20, y + 16, `${i + 1}`, 's tm') + K.r(40, y, b * 30, 14, 'fF', 3) + K.r(40, y + 18, xa * 30, 14, 'fAi', 3)
        + K.t(332, y + 14, `b = ${b}`, 's tf', 'end') + K.t(332, y + 30, `x·a = ${xa}`, 's ta', 'end');
    });
    const r = B2.map((b, i) => b - v.x * A2[i]), e = r.reduce((s, x) => s + x * x, 0);
    return h + K.t(8, 194, `‖b − x·a‖² = ${e}`, `s ${v.x === 2 ? 'to' : 'ta'}`, 'start');
  };

  // 3 · ajustar una recta a datos
  const X3 = [0, 1, 2, 3], Y3 = [1, 1, 2, 4], P3 = DP(-0.5, 3.5, 5, 24, 146, 30, 30);
  const recta = (v, K) => {
    const f = x => 0.5 + x;
    let h = malla(K, P3) + pts(K, P3, X3, Y3);
    h += K.f(v.a, K.t(178, 40, 'columnas de A:', 's tm', 'start') + K.t(178, 56, '(1, 1, 1, 1) y (0, 1, 2, 3)', 's tm', 'start'));
    h += K.f(v.n, K.t(178, 84, 'AᵀA = [4 6; 6 14]', 's ta', 'start') + K.t(178, 100, 'Aᵀb = (8, 17)', 's ta', 'start'));
    h += K.f(v.s, K.t(178, 128, 'a = 0.5, m = 1', 's to', 'start'));
    return h + K.f(v.l, K.l(P3.X(-0.5), P3.Y(0), P3.X(3.5), P3.Y(4), 'lo') + res(K, P3, X3, Y3, f, 'lo d'));
  };
  const X3h = [-1, 0, 1], Y3h = [2, 1, 6], P3h = DP(-1.5, 1.5, 8, 70, 200, 20, 20);
  const rectaH = (v, K) => {
    const f = x => v.a + v.m * x, ok = v.a === 3 && v.m === 2, e = sse(X3h, Y3h, f);
    return malla(K, P3h) + res(K, P3h, X3h, Y3h, x => Math.max(0, Math.min(8, f(x))), 'la d') + K.l(P3h.X(-1.5), P3h.Y(Math.max(0, Math.min(8, f(-1.5)))), P3h.X(1.5), P3h.Y(Math.max(0, Math.min(8, f(1.5)))), ok ? 'lo' : 'la')
      + pts(K, P3h, X3h, Y3h) + K.t(332, 18, `suma de cuadrados: ${e}`, `s ${ok ? 'to' : 'ta'}`, 'end');
  };

  // Problema: precio por kilo de unos envíos
  const Xp = [1, 2, 3], Yp = [3, 2, 7], Pp = DP(0, 4, 10, 50, 240, 24, 18);
  const envio = (v, K) => {
    const m = v.k / 2, f = x => m * x, e = sse(Xp, Yp, f), ok = v.k === 4;
    let h = malla(K, Pp);
    Xp.forEach((x, i) => { const r = Yp[i] - f(x), s = Math.abs(r) * 18; if (s > 0.5) h += K.r(Pp.X(x), Math.min(Pp.Y(Yp[i]), Pp.Y(f(x))), s, s, 'fh', 0); });
    return h + res(K, Pp, Xp, Yp, f, 'la') + K.l(Pp.X(0), Pp.Y(0), Pp.X(m > 2.5 ? 10 / m : 4), Pp.Y(m > 2.5 ? 10 : 4 * m), ok ? 'lo' : 'la') + pts(K, Pp, Xp, Yp)
      + K.t(332, 18, `área de los cuadrados: ${Math.round(e * 100) / 100}`, `s ${ok ? 'to' : 'ta'}`, 'end');
  };

  xpLec('lin-34', [
    ['Cuando no hay solución',
      xpMira('dibujo', 'Con más datos que incógnitas casi nunca hay una solución exacta. Se busca la que **menos falla**.', { dib: nada, v: { a: 0, b: 0, c: 0 }, alto: 226 }, [
        ['Tres mediciones: (0, 1), (1, 2) y (2, 2). No están en una misma recta.', {}],
        ['Una recta por las dos primeras deja la tercera por fuera.', { a: 1 }],
        ['El sistema A x = b no tiene solución: no hay recta que toque los tres.', {}, '$A\\mathbf{x} = \\mathbf{b}$ es inconsistente'],
        ['Mejor una recta que reparta el error entre todos los puntos.', { b: 1 }],
        ['Se mide con la suma de los cuadrados de los residuos verticales.', { c: 1 }, '$\\|A\\mathbf{x} - \\mathbf{b}\\|^2$ mínimo'],
      ], 'Si $Ax = b$ no tiene solución, se busca el $\\hat{x}$ que hace mínimo $\\|Ax - b\\|$: mínimos cuadrados.'),
      xpHaz('dibujo', 'Tres pesadas de un mismo objeto dieron 1, 2 y 6 kilos. Sube o baja la recta horizontal hasta la **menor suma de cuadrados**.', { dib: nadaH, v: { c: 0 }, metas: { c: 3 }, alto: 250,
        manijas: [{ k: 'c', min: 0, max: 6, paso: 1, et: 'c, el valor estimado' }],
        lee: v => `$(1 - ${v.c})^2 + (2 - ${v.c})^2 + (6 - ${v.c})^2 = ${(1 - v.c) ** 2 + (2 - v.c) ** 2 + (6 - v.c) ** 2}$`,
        dice: v => (v.c === 3 ? 'Es el promedio: la menor suma posible.' : 'La suma de cuadrados todavía puede bajar.') },
        'La mejor constante es el promedio, $\\tfrac{1 + 2 + 6}{3} = 3$, con suma de cuadrados $4 + 1 + 9 = 14$.')],
    ['La sombra de b',
      xpMira('dibujo', 'Todo lo que $A\\mathbf{x}$ puede dar es el espacio columna. El mejor $A\\hat{\\mathbf{x}}$ es la **sombra** de $\\mathbf{b}$ ahí.', { dib: sombra, v: { c: 0, b: 0, p: 0, r: 0, n: 0 }, alto: 230 }, [
        ['Los resultados posibles de A x forman un plano: el espacio columna de A.', { c: 1 }],
        ['El vector b está fuera de ese plano: por eso no hay solución.', { b: 1 }],
        ['El punto del plano más cercano a b es su sombra a 90°: ahí está A x̂.', { p: 1 }],
        ['El residuo b − A x̂ queda perpendicular a cada columna de A.', { r: 1 }],
        ['Escribir eso con Aᵀ da las ecuaciones normales.', { n: 1 }, '$A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$'],
      ], 'El residuo $\\mathbf{b} - A\\hat{\\mathbf{x}}$ es ortogonal a las columnas: $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$.'),
      xpHaz('dibujo', 'Con una sola columna $\\mathbf{a} = (1, 2, 2)$ y $\\mathbf{b} = (0, 3, 6)$, ajusta $x$ para que $x\\,\\mathbf{a}$ quede lo más cerca posible de $\\mathbf{b}$.', { dib: barras, v: { x: 0 }, metas: { x: 2 }, alto: 250,
        manijas: [{ k: 'x', min: 0, max: 3, paso: 1, et: 'x' }],
        lee: v => `$\\|\\mathbf{b} - ${v.x}\\mathbf{a}\\|^2 = ${[0, 3, 6].reduce((s, b, i) => s + (b - v.x * [1, 2, 2][i]) ** 2, 0)}$`,
        dice: v => (v.x === 2 ? 'La menor distancia: x = a·b / a·a.' : 'Todavía puedes acercarte más a b.') },
        'La ecuación normal es $(\\mathbf{a}\\cdot\\mathbf{a})x = \\mathbf{a}\\cdot\\mathbf{b}$: $9x = 18$ y $x = 2$.')],
    ['Ajustar una recta',
      xpMira('dibujo', 'Para la recta $y = a + mx$, cada dato da una fila de $A$ y las ecuaciones normales dan $a$ y $m$.', { dib: recta, v: { a: 0, n: 0, s: 0, l: 0 }, alto: 200 }, [
        ['Cuatro datos: (0, 1), (1, 1), (2, 2) y (3, 4).', {}],
        ['A tiene una columna de unos y la columna de los x; b son los y.', { a: 1 }],
        ['AᵀA y Aᵀb salen de sumas: n, suma de x, suma de x², suma de y, suma de xy.', { n: 1 }],
        ['Al resolver el sistema de dos por dos salen a y m.', { s: 1 }, '$a = 0.5,\\ m = 1$'],
        ['La recta y = 0.5 + x deja la menor suma de cuadrados de los residuos.', { l: 1 }, '$y = 0.5 + x$'],
      ], 'Para $y = a + mx$: $A$ lleva unos y los $x$, $\\mathbf{b}$ los $y$, y se resuelve $A^TA\\hat{\\mathbf{x}} = A^T\\mathbf{b}$.'),
      xpHaz('dibujo', 'Datos $(-1, 2)$, $(0, 1)$ y $(1, 6)$. Ajusta $a$ y $m$ de la recta $y = a + mx$ hasta la menor suma de cuadrados.', { dib: rectaH, v: { a: 0, m: 0 }, metas: { a: 3, m: 2 }, alto: 290,
        manijas: [{ k: 'a', min: 0, max: 5, paso: 1, et: 'a, altura en x = 0' }, { k: 'm', min: -2, max: 4, paso: 1, et: 'm, pendiente' }],
        lee: v => `suma de cuadrados $= ${[-1, 0, 1].reduce((s, x, i) => s + ([2, 1, 6][i] - v.a - v.m * x) ** 2, 0)}$`,
        dice: v => (v.a === 3 && v.m === 2 ? 'La recta de mínimos cuadrados.' : 'Otra recta deja menos error.') },
        'Con $x$ simétricos, $a = \\tfrac{\\sum y}{3} = 3$ y $m = \\tfrac{\\sum xy}{\\sum x^2} = \\tfrac{4}{2} = 2$: $y = 3 + 2x$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Tres envíos de 1, 2 y 3 kilos costaron 3, 2 y 7 mil pesos. Con el modelo $y = mx$, gira la recta hasta la tarifa $m$ por kilo que menos falla.', { dib: envio, v: { k: 1 }, metas: { k: 4 }, alto: 250,
        manijas: [{ k: 'k', min: 0, max: 8, paso: 1, en: v => [Pp.X(2.5), Pp.Y(1.25 * v.k)], de: (x, y) => (Pp.Y(0) - y) / 18 / 1.25 }],
        lee: v => `$m = ${v.k / 2}$: área $= ${Math.round([1, 2, 3].reduce((s, x, i) => s + ([3, 2, 7][i] - v.k / 2 * x) ** 2, 0) * 100) / 100}$`,
        dice: v => (v.k === 4 ? 'Tarifa de mínimos cuadrados: 2 mil por kilo.' : 'El área de los cuadrados todavía puede bajar.') },
        '$m = \\tfrac{\\sum xy}{\\sum x^2} = \\tfrac{3 + 4 + 21}{1 + 4 + 9} = \\tfrac{28}{14} = 2$ mil pesos por kilo.')],
  ], '$A\\hat{x}$ es la sombra de $b$ en el espacio columna y sale de $A^TA\\hat{x} = A^Tb$.');
}
