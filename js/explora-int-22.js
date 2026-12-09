// Cálculo Integral · explicación de int-22 «Longitud de arco y superficie» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: un polígono inscrito mide la curva cada vez mejor; cada tramo es la hipotenusa del triangulito ds; en paramétricas la
// raíz es la rapidez; al girar, cada ds barre una banda 2π·y·ds. Los ejemplos no son los de los ejercicios.
{
  const N = (v, d = 2) => INTK.num(v, d);
  const tx = (v, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d);

  // 1 · polígonos inscritos en y = 3x − 0.75x²
  const f1 = x => 3 * x - 0.75 * x * x, A1 = INTK.plano({ x0: 0, x1: 4, y0: 0, y1: 3.4 }, { x: 34, y: 30, w: 280, h: 170 });
  const poli = (f, a, b, n) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += Math.hypot(h, f(a + (i + 1) * h) - f(a + i * h)); return s; };
  const pol1 = (v, K) => {
    const n = Math.max(1, Math.round(v.n)), h = 4 / n, q = [];
    for (let i = 0; i <= n; i++) q.push([A1.X(i * h), A1.Y(f1(i * h))]);
    let s = INTK.ejes(K, A1, { dx: 1, dy: 1 }) + INTK.curva(K, A1, f1, 'la gr') + K.pl(q, 'lf gr') + q.map(p => K.c(p[0], p[1], 3, 'fk')).join('')
      + K.t(8, 16, `${n} tramo${n > 1 ? 's' : ''}: polígono = ${N(poli(f1, 0, 4, n), 2)}`, 's tf', 'start');
    s += K.f(v.tri, K.p([[A1.X(0), A1.Y(0)], [A1.X(2), A1.Y(0)], [A1.X(2), A1.Y(3)]], 'fn') + K.t(A1.X(1), A1.Y(0) - 6, 'Δx = 2', 's tm') + K.t(A1.X(2) + 6, A1.Y(1.5), 'Δy = 3', 's tm', 'start'));
    return s + K.f(v.lim, K.t(332, 16, 'curva: L ≈ 7.54', 's to', 'end'));
  };
  const A1h = INTK.plano({ x0: -0.5, x1: 6.5, y0: -0.4, y1: 6.4 }, { x: 40, y: 14, w: 196, h: 190 });
  const tramo = (v, K) => INTK.ejes(K, A1h, { dx: 1, dy: 1, rejilla: true }) + K.p([[A1h.X(0), A1h.Y(0)], [A1h.X(3), A1h.Y(0)], [A1h.X(3), A1h.Y(v.dy)]], 'fn')
    + K.l(A1h.X(0), A1h.Y(0), A1h.X(3), A1h.Y(v.dy), 'la gr') + K.t(244, 40, 'Δx = 3', 's tm', 'start') + K.t(244, 62, `Δy = ${v.dy}`, 's ta', 'start') + K.t(244, 94, 'meta: mide 5', 's ta', 'start');

  // 2 · el triangulito en y = x·√x
  const f2 = x => x ** 1.5, d2 = x => 1.5 * Math.sqrt(x), A2 = INTK.plano({ x0: 0, x1: 1.5, y0: 0, y1: 1.9 }, { x: 34, y: 28, w: 230, h: 180 });
  const tri2 = (v, K) => {
    const x0 = 0.55, dx = v.dx, y0 = f2(x0), dy = d2(x0) * dx;
    let s = INTK.ejes(K, A2, { dx: 0.5, dy: 0.5 }) + INTK.curva(K, A2, f2, 'la gr', 0, 4 / 3)
      + K.p([[A2.X(x0), A2.Y(y0)], [A2.X(x0 + dx), A2.Y(y0)], [A2.X(x0 + dx), A2.Y(y0 + dy)]], 'fn')
      + K.l(A2.X(x0), A2.Y(y0), A2.X(x0 + dx), A2.Y(y0 + dy), 'lo gr') + K.t(A2.X(x0 + dx / 2), A2.Y(y0) + 14, 'dx', 's tm')
      + K.t(A2.X(x0 + dx / 2) - 8, A2.Y(y0 + dy / 2), 'ds', 's to', 'end');
    s += K.f(v.dy, K.t(A2.X(x0 + dx) + 6, A2.Y(y0 + dy / 2) + 4, 'dy = y′·dx', 's tm', 'start'));
    return s + K.f(v.todo, INTK.curva(K, A2, f2, 'lo gr', 0, 4 / 3) + K.t(332, 16, 'L = 56/27 ≈ 2.07', 's to', 'end'));
  };
  const f2h = x => x * x / 2, A2h = INTK.plano({ x0: 0, x1: 3.2, y0: 0, y1: 5.2 }, { x: 34, y: 20, w: 230, h: 180 });
  const tri2h = (v, K) => {
    const dx = 0.4, y0 = f2h(v.x), dy = v.x * dx;
    return INTK.ejes(K, A2h, { dx: 1, dy: 1 }) + INTK.curva(K, A2h, f2h, 'la gr') + K.p([[A2h.X(v.x), A2h.Y(y0)], [A2h.X(v.x + dx), A2h.Y(y0)], [A2h.X(v.x + dx), A2h.Y(y0 + dy)]], 'fn')
      + K.l(A2h.X(v.x), A2h.Y(y0), A2h.X(v.x + dx), A2h.Y(y0 + dy), 'lo gr') + K.t(8, 16, 'y = x²/2,  y′ = x', 's ta', 'start');
  };

  // 3 · curvas con reloj: el círculo de radio 2
  const C3 = { cx: 110, cy: 118, s: 40 };
  const reloj = (v, K) => {
    const t = v.t, R = 2, X = a => C3.cx + C3.s * R * Math.cos(a), Y = a => C3.cy - C3.s * R * Math.sin(a), q = [];
    for (let i = 0; i <= 80; i++) q.push([X(t * i / 80), Y(t * i / 80)]);
    let s = K.l(20, C3.cy, 200, C3.cy, 'lm') + K.l(C3.cx, 20, C3.cx, 216, 'lm') + K.arc(C3.cx, C3.cy, C3.s * R, 0, 360, 'lm d')
      + (t > 0 ? K.pl(q, 'lo gr') : '') + K.c(X(t), Y(t), 6, 'fk');
    s += K.f(v.vel, K.ar(X(t), Y(t), X(t) - 0.7 * C3.s * Math.sin(t), Y(t) - 0.7 * C3.s * Math.cos(t), 'lf gr') + K.t(332, 40, 'flecha: velocidad (x′, y′)', 's tf', 'end'));
    return s + K.t(332, 16, `t = ${N(t)}`, 's ta', 'end') + K.t(332, 70, `recorrido = 2t = ${N(2 * t)}`, 's to', 'end');
  };
  const reloj3 = (v, K) => {
    const t = v.k * Math.PI / 4, R = 3, s0 = 28, X = a => 110 + s0 * R * Math.cos(a), Y = a => 106 - s0 * R * Math.sin(a), q = [];
    for (let i = 0; i <= 80; i++) q.push([X(t * i / 80), Y(t * i / 80)]);
    return K.l(14, 106, 206, 106, 'lm') + K.l(110, 14, 110, 198, 'lm') + K.arc(110, 106, s0 * R, 0, 360, 'lm d') + (t > 0 ? K.pl(q, 'lo gr') : '') + K.c(X(t), Y(t), 6, 'fk')
      + K.t(332, 30, 'x = 3 cos t, y = 3 sen t', 's ta', 'end') + K.t(332, 54, `T = ${v.k}·π/4`, 's tm', 'end');
  };

  // 4 · girar la curva: y = √x alrededor del eje x
  const f4 = x => Math.sqrt(x), A4 = INTK.plano({ x0: -0.2, x1: 2.3, y0: -1.7, y1: 1.7 }, { x: 34, y: 20, w: 200, h: 196 });
  const elipse = (K, P, x, r, cls) => { const q = []; for (let i = 0; i <= 36; i++) { const a = 2 * Math.PI * i / 36; q.push([P.X(x) + r * P.ux * 0.25 * Math.cos(a), P.Y(r * Math.sin(a))]); } return K.pl(q, cls); };
  const gira = (v, K) => {
    let s = K.l(A4.X(-0.2), A4.Y(0), A4.X(2.3), A4.Y(0), 'lm d') + INTK.curva(K, A4, f4, 'la gr', 0, 2);
    s += K.f(v.giro, INTK.curva(K, A4, x => -f4(x), 'lm', 0, 2) + [0.5, 1, 1.5, 2].map(x => elipse(K, A4, x, f4(x), 'lm')).join(''));
    s += K.f(v.banda, K.p([[A4.X(1), A4.Y(1)], [A4.X(1.4), A4.Y(f4(1.4))], [A4.X(1.4), A4.Y(-f4(1.4))], [A4.X(1), A4.Y(-1)]], 'fa')
      + elipse(K, A4, 1, 1, 'lo') + elipse(K, A4, 1.4, f4(1.4), 'lo') + K.t(248, 60, 'banda 2πy·ds', 's to', 'start'));
    s += K.f(v.dx, K.l(A4.X(1), A4.Y(1), A4.X(1.4), A4.Y(f4(1.4)), 'lf gr') + K.t(248, 84, 'ds > dx', 's tf', 'start'));
    return s + K.f(v.res, K.t(248, 120, 'S = 13π/3', 's to', 'start'));
  };
  const A4h = INTK.plano({ x0: -0.3, x1: 5.5, y0: -2.6, y1: 2.6 }, { x: 34, y: 20, w: 240, h: 160 });
  const cilindro = (v, K) => K.l(A4h.X(-0.3), A4h.Y(0), A4h.X(5.5), A4h.Y(0), 'lm d') + K.r(A4h.X(0), A4h.Y(2), A4h.X(v.b) - A4h.X(0), A4h.Y(-2) - A4h.Y(2), 'fn', 0)
    + K.l(A4h.X(0), A4h.Y(2), A4h.X(v.b), A4h.Y(2), 'la gr') + K.l(A4h.X(0), A4h.Y(-2), A4h.X(v.b), A4h.Y(-2), 'lm')
    + elipse(K, A4h, 0, 2, 'lm') + elipse(K, A4h, v.b, 2, 'lm') + K.t(8, 14, 'y = 2 gira en torno al eje x', 's ta', 'start');

  // Problema: el tobogán y = ⅓(x² + 2)^{3/2}
  const f5 = x => (x * x + 2) ** 1.5 / 3, A5 = INTK.plano({ x0: 0, x1: 3.8, y0: 0, y1: 19 }, { x: 34, y: 26, w: 280, h: 170 });
  const tobogan = (v, K) => INTK.ejes(K, A5, { dx: 1, dy: 5 }) + INTK.curva(K, A5, f5, 'lm', 0, 3.6) + INTK.curva(K, A5, f5, 'la gr', 0, v.b)
    + K.l(A5.X(v.b), A5.Y(0), A5.X(v.b), A5.Y(f5(v.b)), 'lm d') + K.c(A5.X(v.b), A5.Y(f5(v.b)), 4, 'fk') + K.t(8, 16, 'meta: tubo de 12 m', 's ta', 'start');

  xpLec('int-22', [
    ['Medir con reglas rectas',
      xpMira('dibujo', 'Una curva no se mide con regla, pero un **polígono** sí.', { dib: pol1, v: { n: 1, tri: 0, lim: 0 }, alto: 230 }, [
        ['Esta curva no se puede medir con una regla. El truco: unir dos de sus puntos con un tramo recto.', { n: 1 }, '$P_1 = 4$'],
        ['Con dos tramos se parece más. Cada tramo es la hipotenusa de un triángulo.', { n: 2, tri: 1 }, '$2\\sqrt{2^2 + 3^2} \\approx 7.21$'],
        ['Con cuatro tramos el polígono crece y se pega más a la curva.', { n: 4, tri: 0 }, '$P_4 \\approx 7.42$'],
        ['Con ocho casi no se ve la diferencia. El polígono siempre queda un poco más corto.', { n: 8 }, '$P_8 \\approx 7.51$'],
        ['La longitud L es el límite: la suma de √(Δx² + Δy²) con tramos cada vez más cortos.', { n: 16, lim: 1 }, '$L = \\lim_{n \\to \\infty} \\sum \\sqrt{\\Delta x^2 + \\Delta y^2}$'],
      ], 'La longitud de una curva es el límite de los polígonos inscritos: cada tramo mide $\\sqrt{\\Delta x^2 + \\Delta y^2}$.'),
      xpHaz('dibujo', 'Un tramo recto avanza $\\Delta x = 3$. Arrastra su punta para que el tramo mida **5**.', {
        dib: tramo, v: { dy: 1 }, metas: { dy: 4 }, alto: 220,
        manijas: [{ k: 'dy', min: 0, max: 6, paso: 1, en: v => [A1h.X(3), A1h.Y(v.dy)], de: (x, y) => A1h.y(y) }],
        lee: v => `$\\sqrt{3^2 + ${v.dy}^2} = ${tx(Math.hypot(3, v.dy))}$`,
        dice: v => (v.dy === 4 ? 'Eso: √(9 + 16) = 5.' : `Ese tramo mide ${N(Math.hypot(3, v.dy))}.`) },
        'Cada tramo es una hipotenusa: $\\sqrt{3^2 + 4^2} = 5$.')],
    ['El triangulito ds',
      xpMira('dibujo', 'De cerca, un pedacito de curva es casi recto: el **triangulito**.', { dib: tri2, v: { dx: 0.5, dy: 0, todo: 0 }, alto: 230 }, [
        ['Toma un pedacito de curva que avanza dx. Es casi recto: lo llamamos ds.', { dx: 0.5 }],
        ['Lo que sube es dy. Para un dx pequeño, dy ≈ y′·dx: la pendiente por lo que avanza.', { dy: 1 }, '$dy = y\'\\,dx$'],
        ['Pitágoras: ds = √(dx² + dy²). Al sacar dx de la raíz queda un 1 más (y′)².', { dx: 0.25 }, '$ds = \\sqrt{1 + (y\')^2}\\,dx$'],
        ['Aquí y = x√x, y′ = 1.5√x y (y′)² = 2.25x. Sin el 1 solo medirías lo que sube.', { dx: 0.15 }, '$1 + (y\')^2 = 1 + \\tfrac94 x$'],
        ['Se suman todos los ds de 0 a 4/3: la curva mide 56/27, un poco más de 2.', { todo: 1 }, '$L = \\int_0^{4/3} \\sqrt{1 + \\tfrac94 x}\\,dx = \\tfrac{56}{27}$'],
      ], 'La longitud es $L = \\int_a^b \\sqrt{1 + (y\')^2}\\,dx$: el 1 viene de $dx$ y la raíz de Pitágoras.'),
      xpHaz('dibujo', 'En $y = \\tfrac{x^2}{2}$ la derivada es $y\' = x$. Arrastra **x** hasta el punto donde cada pedacito cumple $ds = \\sqrt5\\,dx$.', {
        dib: tri2h, v: { x: 0.5 }, metas: { x: 2 }, alto: 226,
        manijas: [{ k: 'x', min: 0, max: 2.5, paso: 0.5, rot: () => 'x', en: v => [A2h.X(v.x), A2h.Y(0)], de: x => A2h.x(x) }],
        lee: v => `$\\sqrt{1 + (y')^2} = \\sqrt{1 + ${v.x}^2} = ${tx(Math.sqrt(1 + v.x * v.x))}$`,
        dice: v => (v.x === 2 ? 'Eso: 1 + 2² = 5.' : `Ahí 1 + (y′)² = ${N(1 + v.x * v.x)}.`) },
        'Se necesita $1 + x^2 = 5$, o sea $x = 2$: ahí la curva sube 2 por cada 1 que avanza.')],
    ['Curvas con reloj',
      xpMira('dibujo', 'Si la curva la recorre un punto con reloj, la raíz es su **rapidez**.', { dib: reloj, v: { t: 0, vel: 0 }, alto: 230 }, [
        ['Un punto se mueve con reloj: x = 2 cos t, y = 2 sen t. Recorre un círculo de radio 2.', { t: 0.8 }],
        ['En un instante dt avanza x′dt de lado y y′dt hacia arriba: otra vez un triangulito.', { vel: 1 }, '$ds = \\sqrt{x\'^2 + y\'^2}\\,dt$'],
        ['La raíz es la rapidez. Aquí x′ = −2 sen t y y′ = 2 cos t: la rapidez siempre es 2.', { t: 2 }, '$\\sqrt{4\\operatorname{sen}^2 t + 4\\cos^2 t} = 2$'],
        ['Lo recorrido es la rapidez acumulada. De 0 a π, media vuelta: 2π.', { t: Math.PI }, '$L = \\int_0^{\\pi} 2\\,dt = 2\\pi$'],
        ['Ojo: es lo que se recorre. Si el punto repasa el mismo arco, ese arco cuenta otra vez.', { t: 7.5 }, '$\\int_0^{7.5} 2\\,dt = 15$'],
      ], 'En paramétricas, $L = \\int \\sqrt{x\'^2 + y\'^2}\\,dt$: la rapidez acumulada.'),
      xpHaz('dibujo', 'Un punto sigue $x = 3\\cos t$, $y = 3\\operatorname{sen} t$. Mueve **T** hasta que haya recorrido $3\\pi$.', {
        dib: reloj3, v: { k: 1 }, metas: { k: 4 }, alto: 250,
        manijas: [{ k: 'k', min: 0, max: 8, paso: 1, et: 'tiempo T, en cuartos de π' }],
        lee: v => `$L = \\int_0^{T} 3\\,dt = 3T = ${tx(3 * v.k / 4)}\\pi$`,
        dice: v => (v.k === 4 ? 'Eso: rapidez 3 durante π, media vuelta.' : `Con ese T recorre ${N(3 * v.k / 4)}π.`) },
        'La rapidez es $\\sqrt{9\\operatorname{sen}^2 t + 9\\cos^2 t} = 3$, así que $3T = 3\\pi$ y $T = \\pi$.')],
    ['Girar la curva',
      xpMira('dibujo', 'Al girar una curva alrededor del eje x se forma una **superficie**.', { dib: gira, v: { giro: 0, banda: 0, dx: 0, res: 0 }, alto: 236 }, [
        ['La curva y = √x, de 0 a 2, gira alrededor del eje x y barre una superficie, como una lámpara.', { giro: 1 }],
        ['Un pedacito ds, a altura y, barre una banda: una cinta de largo 2πy y ancho ds.', { banda: 1 }, '$dS = 2\\pi y\\,ds$'],
        ['Por eso va ds y no dx: la banda está inclinada y es más ancha que dx.', { dx: 1 }],
        ['Se suman todas las bandas de a hasta b.', {}, '$S = \\int_a^b 2\\pi y\\sqrt{1 + (y\')^2}\\,dx$'],
        ['Aquí y·√(1 + (y′)²) = √(x + 1/4), y la superficie da 13π/3.', { res: 1 }, '$S = 2\\pi\\int_0^2 \\sqrt{x + \\tfrac14}\\,dx = \\tfrac{13\\pi}{3}$'],
      ], 'El área de una superficie de revolución es $S = \\int_a^b 2\\pi y\\,ds$, con $ds = \\sqrt{1 + (y\')^2}\\,dx$.'),
      xpHaz('dibujo', 'La recta $y = 2$, de $x = 0$ a $x = b$, gira y forma un cilindro. Arrastra **b** hasta que su área lateral sea $12\\pi$.', {
        dib: cilindro, v: { b: 1 }, metas: { b: 3 }, alto: 206,
        manijas: [{ k: 'b', min: 0.5, max: 5, paso: 0.5, rot: () => 'b', en: v => [A4h.X(v.b), A4h.Y(0)], de: x => A4h.x(x) }],
        lee: v => `$S = 2\\pi \\cdot 2 \\cdot ${v.b} = ${tx(4 * v.b)}\\pi$`,
        dice: v => (v.b === 3 ? 'Eso: cada banda mide 2π·2·dx y son 3 de ancho.' : `Con b = ${N(v.b)} el área es ${N(4 * v.b)}π.`) },
        'Aquí $y\' = 0$ y $ds = dx$: $S = \\int_0^b 2\\pi \\cdot 2\\,dx = 4\\pi b = 12\\pi$ da $b = 3$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un tobogán tiene el perfil $y = \\tfrac13(x^2 + 2)^{3/2}$ (metros). Arrastra **b** hasta donde alcanza un tubo de **12 m** medido desde $x = 0$.', {
        dib: tobogan, v: { b: 1 }, metas: { b: 3 }, alto: 226,
        manijas: [{ k: 'b', min: 0.5, max: 3.5, paso: 0.5, rot: () => 'b', en: v => [A5.X(v.b), A5.Y(0)], de: x => A5.x(x) }],
        lee: v => `$L = \\tfrac{b^3}{3} + b = ${tx(v.b ** 3 / 3 + v.b)}$`,
        dice: v => (v.b === 3 ? 'Eso: 9 + 3 = 12 m.' : v.b ** 3 / 3 + v.b < 12 ? 'Al tubo todavía le sobra: sigue.' : 'El tubo no alcanza hasta ahí.') },
        'Con $y\' = x\\sqrt{x^2 + 2}$, $1 + (y\')^2 = (x^2 + 1)^2$: la raíz es exacta y $L = \\tfrac{b^3}{3} + b = 12$ da $b = 3$.')],
  ], 'La longitud suma triangulitos: $L = \\int \\sqrt{1 + (y\')^2}\\,dx$ o $\\int \\sqrt{x\'^2 + y\'^2}\\,dt$; al girar, $S = \\int 2\\pi y\\,ds$.');
}
