// Cálculo Integral · explicación de int-16 «Discontinuidades y comparación» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: si la curva se dispara, el área se mide desde un punto t que se acerca a la asíntota; junto a 0, 1/xᵖ tiene área finita
// solo si p < 1; una asíntota adentro obliga a partir; y sin primitiva se compara con un techo o un piso. Los ejemplos no son los
// de los ejercicios.
{
  // Plano con escalas propias: B en unidades, c la caja en píxeles.
  const pl = (B, c) => { const ux = c.w / (B.x1 - B.x0), uy = c.h / (B.y1 - B.y0); return { ...B, c, X: x => c.x + (x - B.x0) * ux, Y: y => c.y + c.h - (y - B.y0) * uy, xi: px => B.x0 + (px - c.x) / ux, yi: py => B.y0 + (c.y + c.h - py) / uy }; };
  const nm = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const tx = (v, d = 3) => String(Math.round(v * 10 ** d) / 10 ** d);
  // Curva cortada donde sale del cuadro (junto a una asíntota se pierde por arriba).
  const curva = (K, P, f, cls = 'la gr', a = P.x0, b = P.x1, n = 120) => {
    let h = '', q = [];
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n, y = f(x);
      if (Number.isFinite(y) && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) q.push([P.X(x), P.Y(y)]);
      else { if (q.length > 1) h += K.pl(q, cls); q = []; }
    }
    return q.length > 1 ? h + K.pl(q, cls) : h;
  };
  // Área entre f y el eje de a a b, recortada al cuadro (f del mismo signo en todo el tramo).
  const area = (K, P, f, a, b, cls = 'fa', n = 80) => {
    if (!(b - a > 1e-6)) return '';
    const up = [], dn = [];
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = Math.max(P.y0, Math.min(P.y1, f(x))); up.push([P.X(x), P.Y(y)]); dn.push([P.X(x), P.Y(0)]); }
    return K.p([...up, ...dn.reverse()], cls);
  };
  const ejes = (K, P, dx = 1, etx = 'x') => {
    const oy = Math.max(P.y0, 0), ox = Math.min(Math.max(P.x0, 0), P.x1);
    let h = K.l(P.X(P.x0), P.Y(oy), P.X(P.x1), P.Y(oy), 'lm') + K.l(P.X(ox), P.Y(P.y0), P.X(ox), P.Y(P.y1), 'lm');
    for (let v = Math.ceil(P.x0 / dx) * dx; v <= P.x1 + 1e-9; v += dx) if (Math.abs(v - ox) > 1e-9) h += K.l(P.X(v), P.Y(oy) - 3, P.X(v), P.Y(oy) + 3, 'lm') + K.t(P.X(v), P.Y(oy) + 14, nm(v), 's tm');
    return h + K.t(P.X(P.x1) + 4, P.Y(oy) - 6, etx, 's tm', 'start');
  };
  // Columna de nivel: valores de 0 a max (la marca de arriba, ∞, si se pide).
  const columna = (K, C, L, et, inf) => {
    let h = K.r(C.c.x, C.c.y, C.c.w, C.c.h, 'fc', 4);
    for (let y = 1; y <= C.y1 - 0.5; y++) h += K.l(C.c.x, C.Y(y), C.c.x + 8, C.Y(y), 'lm') + K.t(C.c.x - 4, C.Y(y) + 4, inf && y === C.y1 - 0.5 ? '∞' : String(y), 's tm', 'end');
    return h + K.r(C.c.x + 3, C.Y(L), C.c.w - 6, C.Y(0) - C.Y(L), 'fa', 2) + K.t(C.X(0.5), C.c.y + C.c.h + 16, et, 's tm');
  };

  // 1 · cuando la curva se dispara: 1/∛x en (0, 8]
  const f1 = x => 1 / Math.cbrt(x), A1 = t => 1.5 * (4 - Math.cbrt(t * t));
  const P1 = pl({ x0: 0, x1: 8, y0: 0, y1: 3 }, { x: 34, y: 30, w: 280, h: 170 });
  const dispara = (v, K) => {
    let h = ejes(K, P1) + K.t(34, 16, 'f(x) = 1/∛x', 's ta', 'start');
    if (v.t < 8) h += area(K, P1, f1, v.t, 8) + K.l(P1.X(v.t), P1.Y(0), P1.X(v.t), P1.Y(Math.min(3, f1(v.t))), 'lo gr') + K.t(332, 16, `área de t a 8 = ${nm(A1(v.t), 2)}`, 's ta', 'end');
    return h + curva(K, P1, f1, 'la gr', 0.0005, 8) + K.f(v.lim, K.t(P1.X(4), P1.Y(2.4), 't → 0⁺: el área tiende a 6', 's to'));
  };
  const f1b = x => 1 / (2 * Math.sqrt(x)), P1b = pl({ x0: 0, x1: 9, y0: 0, y1: 2 }, { x: 30, y: 30, w: 210, h: 150 }), C1b = pl({ x0: 0, x1: 1, y0: 0, y1: 5.5 }, { x: 270, y: 30, w: 40, h: 150 });

  // 2 · la regla de p junto a 0
  const P2 = pl({ x0: 0, x1: 1, y0: 0, y1: 6 }, { x: 34, y: 30, w: 220, h: 170 });
  const A2 = (p, t) => (p === 1 ? -Math.log(t) : (1 - t ** (1 - p)) / (1 - p));
  const reglap = (v, K) => {
    const g = x => 1 / x ** v.p;
    return ejes(K, P2, 0.5) + area(K, P2, g, v.t, 1) + curva(K, P2, g, 'la gr', 0.0005, 1) + K.l(P2.X(v.t), P2.Y(0), P2.X(v.t), P2.Y(Math.min(6, g(v.t))), 'lo gr')
      + K.t(34, 16, `f(x) = 1/xᵖ con p = ${v.lab}`, 's ta', 'start') + K.t(332, 60, `t = ${nm(v.t, 2)}`, 's tm', 'end') + K.t(332, 80, `área = ${nm(A2(v.p, v.t), 2)}`, 's ta', 'end')
      + K.f(v.fin, K.t(332, 120, v.p < 1 ? 'tiene tope' : 'sin tope', `s ${v.p < 1 ? 'to' : 'tf'}`, 'end'));
  };
  const P2b = pl({ x0: 0, x1: 1, y0: 0, y1: 6 }, { x: 34, y: 24, w: 200, h: 130 });

  // 3 · una asíntota adentro: 1/x² en [−1, 1] y 1/∛x en [−1, 8]
  const g3 = x => 1 / (x * x), h3 = x => 1 / Math.cbrt(x);
  const P3a = pl({ x0: -1, x1: 1, y0: 0, y1: 6 }, { x: 34, y: 30, w: 280, h: 170 }), P3b = pl({ x0: -1, x1: 8, y0: -3, y1: 3 }, { x: 34, y: 30, w: 280, h: 170 });
  const adentro = (v, K) => {
    if (v.ej) {
      return ejes(K, P3b) + area(K, P3b, h3, -1, -0.001, 'ff') + area(K, P3b, h3, 0.001, 8, 'fa') + curva(K, P3b, h3, 'la gr', -1, -0.0005) + curva(K, P3b, h3, 'la gr', 0.0005, 8)
        + K.l(P3b.X(0), P3b.Y(-3), P3b.X(0), P3b.Y(3), 'lf d') + K.t(34, 16, 'f(x) = 1/∛x en [−1, 8]', 's ta', 'start')
        + K.t(P3b.X(-0.5), P3b.Y(-2.6), '−1.5', 's tf') + K.t(P3b.X(4), P3b.Y(1.4), '6', 's ta') + K.t(332, 16, 'total 4.5', 's to', 'end');
    }
    let h = ejes(K, P3a, 0.5) + area(K, P3a, g3, -1, -0.01) + area(K, P3a, g3, 0.01, 1) + curva(K, P3a, g3, 'la gr', -1, -0.001) + curva(K, P3a, g3, 'la gr', 0.001, 1)
      + K.t(34, 16, 'f(x) = 1/x² en [−1, 1]', 's ta', 'start');
    h += K.f(v.mal, K.t(332, 16, '[−1/x]₋₁¹ = −2 ✗', 's tf', 'end'));
    h += K.f(v.corte, K.l(P3a.X(0), P3a.Y(0), P3a.X(0), P3a.Y(6), 'lf gr d') + K.t(P3a.X(0) + 6, P3a.Y(5.4), 'se parte aquí', 's tf', 'start'));
    return h + K.f(v.der, K.t(P3a.X(0.55), P3a.Y(3.2), '1/t − 1 → ∞', 's tf'));
  };
  const k3 = x => 1 / Math.cbrt(x * x), P3c = pl({ x0: -1, x1: 1, y0: 0, y1: 5 }, { x: 34, y: 30, w: 220, h: 140 });

  // 4 · comparar: techo y piso
  const F4 = [x => Math.cos(x) ** 2 / Math.sqrt(x), x => (1 + Math.exp(-x)) / x], G4 = [x => 1 / Math.sqrt(x), x => 1 / x];
  const P4 = pl({ x0: 0, x1: 3, y0: 0, y1: 4 }, { x: 34, y: 30, w: 280, h: 170 });
  const compara = (v, K) => {
    const e = Math.round(v.ej), f = F4[e], g = G4[e];
    let h = ejes(K, P4) + area(K, P4, f, 0.002, 3) + curva(K, P4, f, 'la gr', 0.0005, 3)
      + K.t(34, 16, v.ej ? 'f(x) = (1 + e⁻ˣ)/x' : 'f(x) = cos²x/√x', 's ta', 'start');
    h += K.f(v.g, curva(K, P4, g, 'lg gr d', 0.0005, 3) + K.t(332, 16, v.ej ? 'piso g = 1/x: área sin tope' : 'techo g = 1/√x: área finita', 's tg', 'end'));
    return h + K.f(v.fin, K.t(332, 40, v.ej ? '⇒ f diverge' : '⇒ f converge', 's to', 'end'));
  };
  const f4b = x => Math.cos(x) ** 2 / (x * x), P4b = pl({ x0: 1, x1: 8, y0: 0, y1: 0.6 }, { x: 34, y: 30, w: 280, h: 130 });

  // Problema: la válvula que arranca con un chorro enorme, q(t) = 2/√t L/s
  const q5 = t => 2 / Math.sqrt(t), P5 = pl({ x0: 0, x1: 4, y0: 0, y1: 5 }, { x: 30, y: 30, w: 210, h: 150 }), C5 = pl({ x0: 0, x1: 1, y0: 0, y1: 12.5 }, { x: 274, y: 30, w: 40, h: 150 });

  xpLec('int-16', [
    ['Cuando la curva se dispara',
      xpMira('dibujo', 'Si la curva no tiene altura en un punto, el área se mide con un **límite**.', { dib: dispara, v: { t: 8, lim: 0 }, alto: 214 }, [
        ['Esta curva, 1/∛x, se dispara junto a x = 0: ahí no tiene altura y F(b) − F(a) no sirve tal cual.', { t: 8 }],
        ['El truco: empezar en un t a la derecha, donde todo va bien. Con t = 1, el área es 4.5.', { t: 1 }, '$\\int_1^8 x^{-1/3}\\,dx = \\tfrac32(4 - 1) = 4.5$'],
        ['Acerquemos t a 0: con t = 0.064 el área ya es 5.76. Crece, pero cada vez menos.', { t: 0.064 }, '$\\tfrac32\\left(4 - 0.16\\right) = 5.76$'],
        ['Con t = 0.008 el área es 5.94. Se acerca a 6 y nunca lo pasa.', { t: 0.008 }, '$\\tfrac32\\left(4 - 0.04\\right) = 5.94$'],
        ['Ese límite es la integral impropia. Si existe, la integral converge; si no, diverge.', { lim: 1 }, '$\\int_0^8 \\tfrac{dx}{\\sqrt[3]{x}} = \\lim_{t \\to 0^+} \\int_t^8 \\tfrac{dx}{\\sqrt[3]{x}} = 6$'],
      ], 'Si $f$ se dispara en $a$: $\\int_a^b f = \\lim_{t \\to a^+} \\int_t^b f$. Converge si el límite existe.'),
      xpHaz('dibujo', 'Arrastra el **nivel** hasta el valor de $\\int_0^9 \\tfrac{dx}{2\\sqrt{x}}$. Ayuda: $\\int_t^9 \\tfrac{dx}{2\\sqrt{x}} = 3 - \\sqrt{t}$.', {
        dib: (v, K) => ejes(K, P1b) + area(K, P1b, f1b, 1, 9) + curva(K, P1b, f1b, 'la gr', 0.01, 9) + K.l(P1b.X(1), P1b.Y(0), P1b.X(1), P1b.Y(f1b(1)), 'lo gr')
          + K.t(30, 16, 'de t = 1 a 9: área 2', 's ta', 'start') + columna(K, C1b, v.L, 'nivel', false),
        v: { L: 1 }, metas: { L: 3 }, alto: 210,
        manijas: [{ k: 'L', min: 0.5, max: 5, paso: 0.5, en: v => [C1b.X(0.5), C1b.Y(v.L)], de: (x, y) => C1b.yi(y) }],
        lee: v => `Tu nivel: $${v.L}$`,
        dice: v => (v.L === 3 ? 'Eso: 3 − √t se acerca a 3 cuando t → 0⁺.' : v.L === 2 ? 'Ese es el área desde t = 1; la meta es el límite cuando t → 0⁺.' : 'Mira a qué se acerca 3 − √t cuando t se va a 0.') },
        '$\\lim_{t \\to 0^+} (3 - \\sqrt{t}) = 3$: la integral converge a 3.')],
    ['La regla de p junto a cero',
      xpMira('dibujo', 'La curva $\\tfrac{1}{x^p}$ entre 0 y 1: ¿cuándo encierra área **finita**?', { dib: reglap, v: { p: 0.5, lab: '1/2', t: 0.25, fin: 0 }, alto: 214 }, [
        ['Con p = 1/2, el área desde t hasta 1 es 2 − 2√t: si t → 0, se acerca a 2.', { t: 0.01 }, '$\\int_t^1 \\tfrac{dx}{\\sqrt{x}} = 2 - 2\\sqrt{t} \\to 2$'],
        ['Con p = 1 el área desde t es −ln t. Cuando t → 0 crece sin tope: diverge.', { p: 1, lab: '1', t: 0.01, fin: 1 }, '$\\int_t^1 \\tfrac{dx}{x} = -\\ln t \\to \\infty$'],
        ['Con p = 2 es peor: el área 1/t − 1 explota. La curva sube demasiado rápido junto a 0.', { p: 2, lab: '2', t: 0.25 }, '$\\int_t^1 \\tfrac{dx}{x^2} = \\tfrac{1}{t} - 1 \\to \\infty$'],
        ['La regla: entre 0 y 1, la integral de 1/x^p converge solo si p < 1, y vale 1/(1 − p).', { p: 1 / 3, lab: '1/3', t: 0.01 }, '$\\int_0^1 \\tfrac{dx}{x^p} = \\tfrac{1}{1-p}$ si $p < 1$'],
        ['Es al revés que hacia el infinito, donde hace falta p > 1. Con p = 1 diverge en los dos casos.', { p: 1, lab: '1', t: 0.01 }],
      ], 'Junto a 0, $\\int_0^1 \\tfrac{dx}{x^p}$ converge si y solo si $p < 1$, y vale $\\tfrac{1}{1-p}$.'),
      xpHaz('dibujo', 'Arrastra **p** hasta que $\\int_0^1 \\tfrac{dx}{x^p}$ valga **5**.', {
        dib: (v, K) => { const p = v.d / 10, g = x => 1 / x ** p; return ejes(K, P2b, 0.5) + area(K, P2b, g, 0.002, 1) + curva(K, P2b, g, 'la gr', 0.0005, 1) + K.t(34, 14, `f(x) = 1/xᵖ con p = ${nm(p)}`, 's ta', 'start'); },
        v: { d: 15 }, metas: { d: 8 }, alto: 230,
        manijas: [{ k: 'd', min: 1, max: 15, paso: 1, et: 'p en décimas (8 es p = 0.8)' }],
        lee: v => { const p = v.d / 10; return p < 1 ? `$\\int_0^1 \\tfrac{dx}{x^{${p}}} = \\tfrac{1}{1 - ${p}} = ${tx(1 / (1 - p))}$` : `Con $p = ${p}$ la integral diverge`; },
        dice: v => { const p = v.d / 10; return v.d === 8 ? 'Eso: 1/(1 − 0.8) = 5.' : p >= 1 ? 'Con p ≥ 1 el área junto a 0 no tiene tope.' : `Con p = ${nm(p)} el área vale ${nm(1 / (1 - p))}; la meta es 5.`; } },
        '$\\tfrac{1}{1-p} = 5$ da $1 - p = 0.2$, es decir $p = 0.8$.')],
    ['Una asíntota adentro',
      xpMira('dibujo', 'Si la curva se dispara **dentro** del intervalo, hay que partir.', { dib: adentro, v: { ej: 0, mal: 0, corte: 0, der: 0 }, alto: 214 }, [
        ['Ahora la curva se dispara en medio: 1/x² en [−1, 1] tiene una asíntota en x = 0.', {}],
        ['Si se aplica F(b) − F(a) sin mirar, −1/x de −1 a 1 da −2. ¡Negativo, con f positiva!', { mal: 1 }, '$\\left[-\\tfrac{1}{x}\\right]_{-1}^{1} = -1 - 1 = -2$'],
        ['La regla pide f continua en todo [a, b]. Se parte en x = 0 y cada lado lleva su límite.', { corte: 1 }, '$\\int_{-1}^{1} = \\int_{-1}^{0} + \\int_{0}^{1}$'],
        ['Y el lado derecho diverge (p = 2). Basta un lado que diverja: la integral entera diverge.', { der: 1 }, '$\\int_t^1 \\tfrac{dx}{x^2} = \\tfrac{1}{t} - 1 \\to \\infty$'],
        ['Otro caso: 1/∛x en [−1, 8]. Partida en 0, los lados dan −1.5 y 6: converge a 4.5.', { ej: 1 }, '$\\tfrac32\\left[x^{2/3}\\right]$: $-1.5 + 6 = 4.5$'],
      ], 'Con una asíntota en $c$ dentro de $[a, b]$: $\\int_a^c f + \\int_c^b f$, y las dos deben converger.'),
      xpHaz('dibujo', 'Halla $\\int_{-1}^{1} \\tfrac{dx}{\\sqrt[3]{x^2}}$ y arrastra el **valor**. Una primitiva es $3\\sqrt[3]{x}$; parte en $x = 0$.', {
        dib: (v, K) => ejes(K, P3c, 0.5) + area(K, P3c, k3, -1, -0.002) + area(K, P3c, k3, 0.002, 1) + curva(K, P3c, k3, 'la gr', -1, -0.0005) + curva(K, P3c, k3, 'la gr', 0.0005, 1)
          + K.l(P3c.X(0), P3c.Y(0), P3c.X(0), P3c.Y(5), 'lm d') + K.t(34, 16, 'f(x) = 1/∛(x²)', 's ta', 'start') + K.t(332, 80, `tu valor: ${v.V}`, 's ta', 'end'),
        v: { V: 0 }, metas: { V: 6 }, alto: 230,
        manijas: [{ k: 'V', min: 0, max: 8, paso: 1, et: 'valor de la integral' }],
        lee: v => `Tu valor: $${v.V}$`,
        dice: v => (v.V === 6 ? 'Eso: cada lado da 3 y los dos convergen.' : v.V === 3 ? 'Ese es un solo lado; falta el otro.' : 'Cada lado es 3∛x evaluado con un límite hacia 0.') },
        '$\\int_{-1}^{0} = 0 - 3\\sqrt[3]{-1} = 3$ y $\\int_0^1 = 3 - 0 = 3$: en total 6.')],
    ['Comparar: techo y piso',
      xpMira('dibujo', 'Sin primitiva, se compara con una curva **conocida**.', { dib: compara, v: { ej: 0, g: 0, fin: 0 }, alto: 214 }, [
        ['¿Converge la integral de cos²x/√x entre 0 y 3? No hay primitiva a mano: se compara con algo conocido.', {}],
        ['Como cos²x ≤ 1, la curva queda debajo de 1/√x: un techo. Y ese techo encierra área finita (p = 1/2).', { g: 1 }, '$0 \\le \\tfrac{\\cos^2 x}{\\sqrt{x}} \\le \\tfrac{1}{\\sqrt{x}}$'],
        ['Si el techo tiene área finita, lo de abajo también: converge.', { fin: 1 }],
        ['Al revés: (1 + e⁻ˣ)/x queda encima de 1/x, un piso cuya área no tiene tope. Entonces diverge.', { ej: 1 }, '$\\tfrac{1 + e^{-x}}{x} \\ge \\tfrac{1}{x}$'],
        ['Ojo con el sentido: estar debajo de algo infinito, o encima de algo finito, no dice nada.', { g: 0, fin: 0 }],
      ], 'Techo con área finita: converge. Piso con área infinita: diverge. Lo demás no concluye.'),
      xpHaz('dibujo', 'Desliza **c** hasta el techo más bajo: $\\tfrac{c}{x^2}$ debe quedar encima de $\\tfrac{\\cos^2 x}{x^2}$ en todo $[1, \\infty)$.', {
        dib: (v, K) => ejes(K, P4b) + curva(K, P4b, f4b) + curva(K, P4b, x => v.c / (x * x), 'lg gr d') + K.t(34, 16, 'f(x) = cos²x/x²', 's ta', 'start') + K.t(332, 16, `techo ${nm(v.c)}/x²`, 's tg', 'end'),
        v: { c: 3 }, metas: { c: 1 }, alto: 230,
        manijas: [{ k: 'c', min: 0.5, max: 3, paso: 0.5, et: 'constante c del techo' }],
        lee: v => `$g(x) = \\tfrac{${v.c}}{x^2}$`,
        dice: v => (v.c === 1 ? 'Eso: cos²x ≤ 1 y 1/x² encierra área finita: converge.' : v.c < 1 ? 'Ese g cruza a f cerca de x = π: no es techo.' : 'Es techo, pero se puede bajar más.') },
        'Como $\\cos^2 x \\le 1$, el techo más bajo es $\\tfrac{1}{x^2}$, con área finita: la integral converge.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Al abrir una válvula el caudal es $q(t) = \\tfrac{2}{\\sqrt{t}}$ L/s: enorme al principio. Arrastra el **nivel** a los litros que salen en los primeros 4 s.', {
        dib: (v, K) => ejes(K, P5, 1, 't') + area(K, P5, q5, 0.002, 4) + curva(K, P5, q5, 'la gr', 0.0005, 4) + K.t(30, 16, 'caudal q(t) en L/s', 's tm', 'start') + columna(K, C5, v.V, 'litros', false),
        v: { V: 1 }, metas: { V: 8 }, alto: 210,
        manijas: [{ k: 'V', min: 1, max: 12, paso: 1, en: v => [C5.X(0.5), C5.Y(v.V)], de: (x, y) => C5.yi(y) }],
        lee: v => `Tu nivel: $${v.V}$ L`,
        dice: v => (v.V === 8 ? 'Eso: 4√t de 0 a 4 da 8 litros, aunque el chorro arranque enorme.' : 'Integra 2/√t desde s hasta 4 y haz s → 0⁺.') },
        '$\\int_0^4 \\tfrac{2}{\\sqrt{t}}\\,dt = \\lim_{s \\to 0^+} \\left(8 - 4\\sqrt{s}\\right) = 8$ litros: finito.')],
  ], 'Si $f$ se dispara, la integral es un límite a cada lado; $\\int_0^1 x^{-p}$ converge si $p < 1$, y se compara con techos y pisos.');
}
