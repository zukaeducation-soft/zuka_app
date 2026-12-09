// Cálculo Integral · explicación de int-21 «Curvas paramétricas» (spec 2026-12-07-curso-calculo-integral). Intuición primero: un
// punto que se mueve con un reloj deja un rastro (la curva); el reloj pone sentido y rapidez y se borra para ver la forma; la misma
// curva admite otros relojes (la circunferencia, la cicloide); la tangente sigue la velocidad (y′ sobre x′) y el área suma franjas
// de ancho dx = x′ dt. Los ejemplos no son los de los ejercicios.
{
  const N = (v, d = 2) => INTK.num(v, d);
  const PI = Math.PI;
  const piU = k => ['0', 'π/4', 'π/2', '3π/4', 'π', '5π/4', '3π/2', '7π/4', '2π'][k] ?? N(k * PI / 4);
  // El rastro de (X(t), Y(t)) entre a y b, recortado al cuadro del plano.
  const traza = (K, P, X, Y, a, b, cls = 'la gr', n = 120) => {
    if (Math.abs(b - a) < 1e-9) return '';
    const out = []; let cur = [];
    for (let i = 0; i <= n; i++) {
      const t = a + (b - a) * i / n, x = X(t), y = Y(t);
      if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) cur.push([P.X(x), P.Y(y)]);
      else { if (cur.length > 1) out.push(cur); cur = []; }
    }
    if (cur.length > 1) out.push(cur);
    return out.map(q => K.pl(q, cls)).join('');
  };
  const flecha = (K, P, X, Y, t, cls = 'lo gr', largo = 22, h = 1e-4) => {
    const x = P.X(X(t)), y = P.Y(Y(t)), dx = P.X(X(t + h)) - x, dy = P.Y(Y(t + h)) - y, m = Math.hypot(dx, dy);
    return m < 1e-12 ? '' : K.ar(x, y, x + dx / m * largo, y + dy / m * largo, cls);
  };

  // 1 · un móvil con reloj: x = 2t − 1, y = t², de t = −1.5 a t = 2
  const X1 = t => 2 * t - 1, Y1 = t => t * t, P1 = INTK.plano({ x0: -4.5, x1: 3.5, y0: -0.5, y1: 4.5 }, { x: 40, y: 26, w: 270, h: 150 });
  const movil = (v, K) => {
    let h = INTK.ejes(K, P1, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + K.t(332, 16, 'x = 2t − 1,  y = t²', 's ta', 'end');
    h += K.f(v.elim, traza(K, P1, x => x, x => (x + 1) ** 2 / 4, -4.5, 3.5, 'lf d') + K.t(P1.X(-3.6), P1.Y(3.6), 'y = (x + 1)²/4', 's tf', 'start'));
    h += K.f(v.rastro, traza(K, P1, X1, Y1, -1.5, v.t));
    if (v.marcas > 0.01) for (let t = -1.5; t <= v.t + 1e-9; t += 0.5) h += K.f(v.marcas, K.c(P1.X(X1(t)), P1.Y(Y1(t)), 2.8, 'fa'));
    return h + K.c(P1.X(X1(v.t)), P1.Y(Y1(v.t)), 6, 'fk') + K.f(v.marcas, flecha(K, P1, X1, Y1, v.t)) + K.t(8, 16, `t = ${N(v.t)}`, 's ta', 'start');
  };

  // 2 · la misma circunferencia con otro reloj: x = cos(kt), y = sen(kt), t de 0 a 2π·fin
  const PC = INTK.plano({ x0: -1.7, x1: 1.7, y0: -1.3, y1: 1.3 }, { x: 70, y: 26, w: 200, h: 153 });
  const reloj = (v, K) => {
    const k = v.k, fin = 2 * PI * v.fin, R = PC.X(1) - PC.X(0), kk = Math.round(k);
    let h = K.arc(PC.X(0), PC.Y(0), R, 0, 360, 'lm d') + K.c(PC.X(1), PC.Y(0), 4, 'fk');
    h += K.t(8, 16, `x = cos(${kk === 1 ? '' : kk === -1 ? '−' : N(kk)}t),  y = sen(${kk === 1 ? '' : kk === -1 ? '−' : N(kk)}t)`, 's ta', 'start');
    if (Math.abs(k) > 1e-6 && fin > 1e-6) {
      const paso = 2 * PI / Math.abs(k);
      for (let j = 0; j * paso < fin - 1e-9; j++) { const r = 1 + 0.1 * j; h += traza(K, PC, t => r * Math.cos(k * t), t => r * Math.sin(k * t), j * paso, Math.min(fin, (j + 1) * paso), j ? 'lf gr' : 'la gr', 80); }
      h += flecha(K, PC, t => Math.cos(k * t), t => Math.sin(k * t), fin, 'lo gr');
      h += K.t(332, 200, `${N(Math.abs(k) * v.fin, 1)} vuelta(s), ${k > 0 ? 'antihorario' : 'horario'}`, 's to', 'end');
    }
    return h + K.c(PC.X(Math.cos(k * fin)), PC.Y(Math.sin(k * fin)), 5.5, 'fk');
  };
  const PC2 = INTK.plano({ x0: -2.8, x1: 2.8, y0: -2.3, y1: 2.3 }, { x: 70, y: 22, w: 200, h: 164 });
  const tresCuartos = (v, K) => {
    const fin = v.T * PI / 4;
    return K.arc(PC2.X(0), PC2.Y(0), PC2.X(2) - PC2.X(0), 0, 360, 'lm d') + K.l(PC2.X(-2.5), PC2.Y(0), PC2.X(2.5), PC2.Y(0), 'ls') + K.l(PC2.X(0), PC2.Y(-2.2), PC2.X(0), PC2.Y(2.2), 'ls')
      + traza(K, PC2, t => 2 * Math.cos(t), t => 2 * Math.sin(t), 0, fin) + K.c(PC2.X(2 * Math.cos(fin)), PC2.Y(2 * Math.sin(fin)), 5.5, 'fk')
      + K.t(8, 16, 'x = 2 cos t,  y = 2 sen t', 's ta', 'start') + K.t(332, 16, `0 ≤ t ≤ ${piU(v.T)}`, 's tm', 'end');
  };

  // 2b · la cicloide de una rueda de radio 2 (misma escala en x y en y)
  const RC = 2, BC = { x0: -2.4, x1: 13.4, y0: -0.3, y1: 4.8 }, uC = 280 / (BC.x1 - BC.x0), PCi = INTK.plano(BC, { x: 30, y: 150 - (BC.y1 - BC.y0) * uC, w: 280, h: (BC.y1 - BC.y0) * uC });
  const cx = th => RC * (th - Math.sin(th)), cy = th => RC * (1 - Math.cos(th));
  const rueda = (v, K) => {
    const th = v.th, R = PCi.X(RC) - PCi.X(0);
    let h = K.l(PCi.X(BC.x0), PCi.Y(0), PCi.X(BC.x1), PCi.Y(0), 'lm gr') + K.l(PCi.X(4 * PI), PCi.Y(0) - 4, PCi.X(4 * PI), PCi.Y(0) + 4, 'lm') + K.t(PCi.X(4 * PI), PCi.Y(0) + 16, '4π', 's tm');
    h += K.f(v.alto, K.l(PCi.X(0), PCi.Y(2 * RC), PCi.X(BC.x1), PCi.Y(2 * RC), 'lf d') + K.t(PCi.X(BC.x1), PCi.Y(2 * RC) - 6, 'altura 2r = 4', 's tf', 'end'));
    h += K.arc(PCi.X(RC * th), PCi.Y(RC), R, 0, 360, 'la gr') + K.l(PCi.X(RC * th), PCi.Y(RC), PCi.X(cx(th)), PCi.Y(cy(th)), 'lm') + traza(K, PCi, cx, cy, 0, th, 'lo gr');
    h += K.c(PCi.X(cx(th)), PCi.Y(cy(th)), 5, 'fk') + K.f(v.cen, K.c(PCi.X(RC * th), PCi.Y(RC), 3, 'fa') + K.t(PCi.X(RC * th), PCi.Y(2 * RC) - 8, `centro (${N(RC * th, 1)}, 2)`, 's ta'));
    return h + K.t(8, 16, `θ = ${N(th)}`, 's ta', 'start');
  };
  const ruedaK = (v, K) => rueda({ th: v.k * PI / 4, cen: 0, alto: 0 }, K) + K.l(PCi.X(BC.x0), PCi.Y(2), PCi.X(BC.x1), PCi.Y(2), 'lf d') + K.t(332, PCi.Y(2) - 6, 'altura 2', 's tf', 'end');

  // 3 · la tangente sigue la velocidad: x = t³ − 3t, y = t²
  const X3 = t => t ** 3 - 3 * t, Y3 = t => t * t, dX3 = t => 3 * t * t - 3, dY3 = t => 2 * t;
  const P3 = INTK.plano({ x0: -2.6, x1: 2.6, y0: -0.5, y1: 4.5 }, { x: 50, y: 26, w: 250, h: 150 });
  const pendiente = (v, K) => {
    const t = v.t, x = P3.X(X3(t)), y = P3.Y(Y3(t)), a = dX3(t), b = dY3(t), d = [a * P3.ux, -b * P3.uy], m = Math.hypot(...d);
    let h = INTK.ejes(K, P3, { dx: 1, dy: 1, etx: 'x', ety: 'y' }) + traza(K, P3, X3, Y3, -2, 2) + K.t(8, 16, 'x = t³ − 3t,  y = t²', 's ta', 'start');
    if (m > 1e-9) {
      const u = d.map(q => q / m);
      h += K.f(v.tan, K.l(x - u[0] * 70, y - u[1] * 70, x + u[0] * 70, y + u[1] * 70, 'lf gr'));
      h += K.f(v.vel, K.ar(x, y, x + u[0] * Math.min(60, 10 + m / 6), y + u[1] * Math.min(60, 10 + m / 6), 'lo gr') + K.t(332, 16, `x′ = ${N(a)},  y′ = ${N(b)}`, 's to', 'end'));
    }
    return h + K.c(x, y, 5.5, 'fk') + K.t(x + 10, y + 16, `t = ${N(t)}`, 's tm', 'start');
  };

  // 4 · el área con reloj: x = 3t, y = t² + 1, de t = 0 a T
  const X4 = t => 3 * t, Y4 = t => t * t + 1, P4 = INTK.plano({ x0: -0.5, x1: 7, y0: -0.5, y1: 5.5 }, { x: 40, y: 26, w: 270, h: 150 });
  const area = (v, K) => {
    const T = v.T, pts = []; for (let i = 0; i <= 40; i++) { const t = T * i / 40; pts.push([P4.X(X4(t)), P4.Y(Y4(t))]); }
    let h = (T > 1e-6 ? K.p([...pts, [P4.X(X4(T)), P4.Y(0)], [P4.X(0), P4.Y(0)]], 'fa') : '') + INTK.ejes(K, P4, { dx: 1, dy: 1, etx: 'x', ety: 'y' });
    if (v.franjas > 0.01) for (let t = 0; t < 2 - 1e-9; t += 0.25) h += K.f(v.franjas, K.r(P4.X(X4(t)), P4.Y(Y4(t)), P4.X(X4(t + 0.25)) - P4.X(X4(t)), P4.Y(0) - P4.Y(Y4(t)), 'fg', 0) + K.l(P4.X(X4(t)), P4.Y(Y4(t)), P4.X(X4(t)), P4.Y(0), 'lm'));
    h += traza(K, P4, X4, Y4, 0, 2) + K.t(8, 16, 'x = 3t,  y = t² + 1', 's ta', 'start');
    h += K.f(v.franjas, K.t(P4.X(4.5), P4.Y(1.2), 'ancho dx = x′ dt', 's tg'));
    h += K.f(1 - v.rev, flecha(K, P4, X4, Y4, 1.2, 'lo gr') + K.t(P4.X(0), P4.Y(1) - 10, 't = 0', 's tm', 'start') + K.t(P4.X(6), P4.Y(5) + 18, 't = 2', 's tm', 'end'));
    h += K.f(v.rev, flecha(K, P4, t => 6 - 3 * t, t => (2 - t) ** 2 + 1, 0.8, 'lf gr') + K.t(P4.X(3.2), P4.Y(4.4), 'al revés: x′ < 0', 's tf'));
    return h + K.t(332, 16, `A = ${N(T ** 3 + 3 * T)}`, 's to', 'end');
  };

  // Problema: el dron de reparto, x = 4t, y = 6t − t²
  const X5 = t => 4 * t, Y5 = t => 6 * t - t * t, P5 = INTK.plano({ x0: -1, x1: 26, y0: -0.5, y1: 10.5 }, { x: 40, y: 26, w: 270, h: 130 });
  const dron = (v, K) => INTK.ejes(K, P5, { dx: 4, dy: 2, etx: 'x', ety: 'y' }) + traza(K, P5, X5, Y5, 0, 6, 'lm d') + traza(K, P5, X5, Y5, 0, v.t)
    + K.r(P5.X(X5(v.t)) - 9, P5.Y(Y5(v.t)) - 4, 18, 8, 'fk', 2) + K.t(8, 16, 'x = 4t,  y = 6t − t²', 's ta', 'start') + K.t(332, 16, `altura ${N(Y5(v.t))} m`, 's tm', 'end');

  xpLec('int-21', [
    ['Un móvil con reloj',
      xpMira('dibujo', 'Una curva paramétrica es un punto que se mueve: el **reloj** $t$ dice dónde está.', { dib: movil, v: { t: -1.5, rastro: 0, marcas: 0, elim: 0 }, alto: 200 }, [
        ['Un reloj marca el tiempo t; en cada instante el punto tiene una posición (x(t), y(t)).', { t: -1, rastro: 1 }],
        ['Al correr el reloj, el punto deja un rastro: esa es la curva.', { t: 2 }, '$x = 2t - 1,\\quad y = t^2$'],
        ['Las marcas van cada medio segundo: donde se separan, el móvil va más rápido. La flecha dice el sentido.', { marcas: 1 }],
        ['Para ver la forma se borra el reloj: de x = 2t − 1 se despeja t.', { elim: 0.4 }, '$t = \\tfrac{x + 1}{2}$'],
        ['Al reemplazar queda una parábola: la ecuación da la forma, pero no el sentido ni la rapidez.', { elim: 1 }, '$y = \\tfrac{(x + 1)^2}{4}$'],
        ['Ojo: el reloj solo corrió de −1.5 a 2, así que el móvil recorrió solo ese trozo de la parábola.', { marcas: 0 }],
      ], 'Una curva paramétrica $(x(t), y(t))$ es un móvil con reloj: el rastro es la curva; el reloj da sentido y rapidez.'),
      xpHaz('dibujo', 'Con $x = 2t - 1$, $y = t^2$, arrastra el reloj **t** hasta el instante en que el móvil cruza el **eje y**.', {
        dib: movil, v: { t: 2, rastro: 1, marcas: 1, elim: 0 }, metas: { t: 0.5 }, alto: 230,
        manijas: [{ k: 't', min: -1.5, max: 2, paso: 0.5, et: 'el reloj: t' }],
        lee: v => `$t = ${v.t}$: $(x, y) = (${N(X1(v.t)).replace('−', '-')}, ${N(Y1(v.t))})$`,
        dice: v => (v.t === 0.5 ? 'Eso: x = 2(0.5) − 1 = 0, y el móvil está sobre el eje y.' : `Ahí x = ${N(X1(v.t))}; en el eje y, x vale 0.`) },
      'El eje $y$ es donde $x = 0$: $2t - 1 = 0$ da $t = \\tfrac{1}{2}$.')],
    ['La misma curva, otro reloj',
      xpMira('dibujo', 'Una misma curva se puede recorrer con **relojes distintos**.', { dib: reloj, v: { k: 1, fin: 0 }, alto: 210 }, [
        ['Con cos t y sen t, de 0 a 2π, el móvil da una vuelta en sentido antihorario.', { fin: 1 }],
        ['Con cos 2t y sen 2t es la misma circunferencia, pero da dos vueltas en el mismo tiempo.', { k: 2 }],
        ['Con cos(−t) y sen(−t), otra vez la misma curva y una vuelta, pero en sentido horario.', { k: -1 }],
        ['Si el reloj solo corre de 0 a π, con cos t y sen t recorre media circunferencia.', { k: 1, fin: 0.5 }],
        ['La curva es el conjunto de puntos; la parametrización dice cómo, cuándo y cuántas veces se recorre.', { fin: 1 }],
        ['En todas, la identidad del seno y el coseno borra el reloj: queda x² + y² = 1.', {}, '$\\cos^2 t + \\operatorname{sen}^2 t = 1$'],
      ], 'La curva es el conjunto de puntos; la parametrización es cómo se recorre: sentido, rapidez y cuántas veces.'),
      xpHaz('dibujo', 'Con $x = 2\\cos t$, $y = 2\\operatorname{sen} t$, arrastra el final del reloj **T** para que, desde $t = 0$, el móvil recorra justo **tres cuartos** de vuelta.', {
        dib: tresCuartos, v: { T: 2 }, metas: { T: 6 }, alto: 230,
        manijas: [{ k: 'T', min: 1, max: 8, paso: 1, et: 'final del reloj: T (cuartos de π)', rot: v => piU(v.T) }],
        lee: v => `El reloj corre de $0$ a $\\tfrac{${v.T}\\pi}{4}$: ${v.T / 8} de vuelta`,
        dice: v => (v.T === 6 ? 'Eso: 3π/2 es tres cuartos de 2π.' : `Con T = ${piU(v.T)} recorre ${v.T}/8 de la vuelta.`) },
      'Una vuelta es $2\\pi$; tres cuartos son $\\tfrac{3}{4} \\cdot 2\\pi = \\tfrac{3\\pi}{2}$.'),
      xpMira('dibujo', 'Una curva famosa con reloj: la **cicloide**, el camino de un punto de una rueda.', { dib: rueda, v: { th: 0, cen: 0, alto: 0 }, alto: 170 }, [
        ['Una rueda de radio r = 2 rueda sin resbalar. Marcamos el punto de su borde que toca el suelo.', { th: 0.3 }],
        ['Al girar un ángulo θ, la rueda avanza el arco de su borde, rθ: el centro va a (rθ, r).', { th: 1.5, cen: 1 }, '$\\text{centro} = (r\\theta,\\ r)$'],
        ['El punto queda a r del centro, girado θ hacia atrás. Su camino es la cicloide.', { th: 2.4, cen: 0 }, '$x = r(\\theta - \\operatorname{sen}\\theta),\\ y = r(1 - \\cos\\theta)$'],
        ['Con θ = π el punto va arriba de todo, a altura 2r = 4: el diámetro de la rueda.', { th: PI, alto: 1 }],
        ['Con θ = 2π vuelve al suelo: la rueda avanzó su perímetro, 2πr = 4π.', { th: 2 * PI }],
      ], 'Cicloide: $x = r(\\theta - \\operatorname{sen}\\theta)$, $y = r(1 - \\cos\\theta)$; un arco mide $2\\pi r$ de ancho y $2r$ de alto.'),
      xpHaz('dibujo', 'Con la misma rueda de radio 2, arrastra **θ** hasta el ángulo en que el punto del borde está a altura **2** por **segunda** vez.', {
        dib: ruedaK, v: { k: 2 }, metas: { k: 6 }, alto: 200,
        manijas: [{ k: 'k', min: 0, max: 8, paso: 1, et: 'θ (cuartos de π)', rot: v => piU(v.k) }],
        lee: v => `$y = 2(1 - \\cos\\theta) = ${N(cy(v.k * PI / 4)).replace('−', '-')}$`,
        dice: v => (v.k === 6 ? 'Eso: cos(3π/2) = 0 y y = 2, ya bajando.' : v.k === 2 ? 'Ahí está a altura 2, pero subiendo: es la primera vez.' : `Ahí la altura es ${N(cy(v.k * PI / 4))}.`) },
      '$2(1 - \\cos\\theta) = 2$ pide $\\cos\\theta = 0$: $\\theta = \\tfrac{\\pi}{2}$ (subiendo) y $\\theta = \\tfrac{3\\pi}{2}$ (bajando).')],
    ['La pendiente: y′ sobre x′',
      xpMira('dibujo', 'La tangente a una curva paramétrica sigue la **velocidad** del móvil.', { dib: pendiente, v: { t: -1.5, vel: 0, tan: 0 }, alto: 200 }, [
        ['En cada instante el móvil tiene una velocidad (x′(t), y′(t)): una flecha que apunta a lo largo de la curva.', { t: 1.5, vel: 1 }],
        ['La tangente sigue esa flecha. Su pendiente es lo que sube entre lo que avanza: y′ sobre x′.', { tan: 1 }, '$\\tfrac{dy}{dx} = \\tfrac{y\'(t)}{x\'(t)}$'],
        ['En t = 1.5: x′ = 3.75 y y′ = 3, así que la pendiente es 0.8.', {}, '$\\tfrac{3}{3.75} = 0.8$'],
        ['Si y′ = 0 y x′ ≠ 0, la flecha va de lado: tangente horizontal, aquí en (0, 0).', { t: 0 }],
        ['Si x′ = 0 y y′ ≠ 0, la flecha sube derecho: tangente vertical, aquí en (−2, 1).', { t: 1 }],
        ['Ojo con el orden: es y′ sobre x′. Al revés se obtiene la pendiente de otra recta.', {}],
      ], '$\\tfrac{dy}{dx} = \\tfrac{y\'(t)}{x\'(t)}$: horizontal si $y\' = 0$ (y $x\' \\neq 0$); vertical si $x\' = 0$ (y $y\' \\neq 0$).'),
      xpHaz('dibujo', 'Con $x = t^3 - 3t$, $y = t^2$, mueve **t** hasta el **otro** punto donde la tangente es **vertical**.', {
        dib: pendiente, v: { t: 1, vel: 1, tan: 1 }, metas: { t: -1 }, alto: 230,
        manijas: [{ k: 't', min: -2, max: 2, paso: 0.5, et: 'el reloj: t' }],
        lee: v => `$x'(${v.t}) = ${N(dX3(v.t)).replace('−', '-')}$, $y'(${v.t}) = ${N(dY3(v.t)).replace('−', '-')}$`,
        dice: v => (v.t === -1 ? 'Eso: x′(−1) = 0 y y′(−1) = −2. Tangente vertical en (2, 1).' : v.t === 1 ? 'Ese es el que ya viste; busca otro t con x′ = 0.' : v.t === 0 ? 'Ahí y′ = 0: la tangente es horizontal.' : 'Ahí x′ no es 0: la tangente no es vertical.') },
      '$x\'(t) = 3t^2 - 3 = 0$ da $t = \\pm 1$; en $t = -1$, $y\' = -2 \\neq 0$: tangente vertical en $(2, 1)$.')],
    ['El área con reloj',
      xpMira('dibujo', 'El área bajo una curva paramétrica se suma con **franjas** que el reloj va dejando.', { dib: area, v: { T: 2, franjas: 0, rev: 0 }, alto: 200 }, [
        ['El área bajo una curva es ∫ y dx: muchas franjas de alto y y de ancho dx.', { franjas: 1 }],
        ['Con reloj, en un tic dt la x avanza dx = x′(t) dt. Cada franja mide y(t) · x′(t) dt.', {}, '$dA = y(t)\\,x\'(t)\\,dt$'],
        ['Los límites son los del reloj: los valores de t al principio y al final, no los de x.', {}, '$A = \\int_0^2 y(t)\\,x\'(t)\\,dt$'],
        ['Aquí x = 3t, así que x′ = 3, y el área sale 14.', { franjas: 0 }, '$\\int_0^2 3(t^2 + 1)\\,dt = 14$'],
        ['Si el móvil fuera de derecha a izquierda, x′ < 0 y la integral saldría negativa.', { rev: 1 }],
        ['Entonces se integra desde el t del extremo izquierdo hasta el del derecho, aunque el de abajo sea mayor.', {}, '$A = \\int_{t_{izq}}^{t_{der}} y\\,x\'\\,dt$'],
      ], 'El área es $\\int y(t)\\,x\'(t)\\,dt$, con los límites del reloj, del extremo izquierdo al derecho.'),
      xpHaz('dibujo', 'Con $x = 3t$, $y = t^2 + 1$, arrastra el final del reloj **T** para que el área bajo la curva, desde $t = 0$, sea **4**.', {
        dib: area, v: { T: 2, franjas: 0, rev: 0 }, metas: { T: 1 }, alto: 230,
        manijas: [{ k: 'T', min: 0.5, max: 2, paso: 0.5, et: 'final del reloj: T' }],
        lee: v => `$\\int_0^{${v.T}} 3(t^2 + 1)\\,dt = ${N(v.T ** 3 + 3 * v.T)}$`,
        dice: v => (v.T === 1 ? 'Eso: 1 + 3 = 4.' : `El área llega a ${N(v.T ** 3 + 3 * v.T)}; la meta es 4.`) },
      '$\\int_0^T 3(t^2 + 1)\\,dt = T^3 + 3T$, que vale 4 en $T = 1$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un dron de reparto vuela con $x = 4t$, $y = 6t - t^2$ (metros y segundos). Arrastra **t** al instante en que vuela **horizontal**, en lo más alto.', {
        dib: dron, v: { t: 0.5 }, metas: { t: 3 }, alto: 220,
        manijas: [{ k: 't', min: 0, max: 6, paso: 0.5, et: 'el reloj: t (s)' }],
        lee: v => `$y'(${v.t}) = 6 - 2(${v.t}) = ${N(6 - 2 * v.t).replace('−', '-')}$`,
        dice: v => (v.t === 3 ? 'Eso: y′ = 0 y x′ = 4: vuela horizontal a 9 m.' : v.t < 3 ? 'Todavía sube: y′ = 6 − 2t es positiva.' : 'Ya baja: y′ = 6 − 2t es negativa.') },
      'Horizontal es $y\'(t) = 0$ con $x\'(t) \\neq 0$: $6 - 2t = 0$ da $t = 3$, con $x\' = 4$. Ahí está en $(12, 9)$.')],
  ], 'Una curva paramétrica es un móvil con reloj: su pendiente es $y\'$ sobre $x\'$ y su área, $\\int y\\,x\'\\,dt$ con los límites del reloj.');
}
