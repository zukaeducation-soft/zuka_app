// Cálculo Integral · explicación de int-30 «Monotonía y recurrencias» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// los puntos de una sucesión suben o bajan (se ve con la diferencia o el cociente); una sucesión que sube y tiene techo no tiene más
// remedio que acercarse al techo más bajo; en una recurrencia la telaraña se amontona donde la curva corta la diagonal; y despejar
// L = g(L) solo vale cuando ya se sabe que converge. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const puntos = (K, P, a, n0, n1, cls = 'fa', r = 4) => {
    let h = '';
    for (let n = n0; n <= n1; n++) { const y = a(n); if (Number.isFinite(y) && y >= P.y0 && y <= P.y1) h += K.c(P.X(n), P.Y(y), r, typeof cls === 'function' ? cls(n) : cls); }
    return h;
  };
  // Telaraña de aₙ₊₁ = g(aₙ) desde a₁, con `pasos` (medios pasos redondeados); se corta al salir del cuadro.
  const telarana = (K, P, g, a1, pasos, cls = 'lo gr') => {
    const den = (x, y) => x >= P.x0 && x <= P.x1 && y >= P.y0 && y <= P.y1, pts = [[P.X(a1), P.Y(0)]], seg = Math.round(pasos * 2);
    let x = a1;
    for (let i = 0; i < seg; i++) {
      const y = g(x);
      if (i % 2 === 0) { if (!den(x, y)) break; pts.push([P.X(x), P.Y(y)]); } else { if (!den(y, y)) break; pts.push([P.X(y), P.Y(y)]); x = y; }
    }
    return pts.length > 1 ? K.pl(pts, cls) : '';
  };
  // Término n de aₙ₊₁ = g(aₙ) desde a₁.
  const termino = (g, a1, n) => { let a = a1; for (let i = 1; i < n; i++) a = g(a); return a; };

  // 1 · sube o baja: aₙ = 2n/(n + 1) (diferencia) y bₙ = n·0.7ⁿ (cociente)
  const P1 = INTK.plano({ x0: 0, x1: 8.6, y0: 0, y1: 2.3 }, { x: 34, y: 40, w: 280, h: 172 });
  const a1f = n => 2 * n / (n + 1), b1f = n => n * 0.7 ** n;
  const sube = (v, K) => {
    const nA = Math.round(v.n);
    let h = INTK.ejes(K, P1, { dx: 1, dy: 0.5, etx: 'n', ety: '' })
      + K.f(1 - v.q, K.t(8, 18, 'aₙ = 2n/(n + 1)', 's ta', 'start') + puntos(K, P1, a1f, 1, nA, 'fa'))
      + K.f(v.q, K.t(8, 18, 'bₙ = n·0.7ⁿ', 's ta', 'start') + puntos(K, P1, b1f, 1, 8, n => (v.mark > 0.5 ? (n < 3 ? 'fg' : 'fo') : 'fa')));
    let fl = '';
    for (let n = 1; n < Math.min(nA, 8); n++) fl += K.ar(P1.X(n) + 5, P1.Y(a1f(n)) - 2, P1.X(n + 1) - 6, P1.Y(a1f(n + 1)) + 1, 'lo');
    h += K.f(v.dif * (1 - v.q), fl + K.t(332, 18, 'cada uno sube', 's to', 'end'));
    h += K.f(v.mark, K.t(P1.X(3), P1.Y(b1f(3)) - 12, 'el mayor: b₃', 's to') + K.t(332, 18, 'desde n = 3 baja', 's to', 'end'));
    return h;
  };
  const P1b = INTK.plano({ x0: 0, x1: 10.6, y0: 0, y1: 3.8 }, { x: 34, y: 34, w: 286, h: 178 }), c1 = n => n * n / 1.5 ** n;

  // 2 · acotada y monótona: aₙ = 4 − 3/2ⁿ; y (−1)ⁿ, acotada pero sin límite
  const P2 = INTK.plano({ x0: 0, x1: 8.6, y0: -1.6, y1: 6.6 }, { x: 34, y: 30, w: 270, h: 190 });
  const a2 = n => 4 - 3 / 2 ** n;
  const techo = (v, K) => {
    let h = INTK.ejes(K, P2, { dx: 1, dy: 1, etx: 'n', ety: '' })
      + K.f(1 - v.osc, K.t(8, 18, 'aₙ = 4 − 3/2ⁿ', 's ta', 'start') + puntos(K, P2, a2, 1, Math.round(v.n), 'fa')
        + K.f(v.techo, K.l(P2.X(0.2), P2.Y(v.M), P2.X(8.5), P2.Y(v.M), 'lo gr') + K.t(P2.X(8.5), P2.Y(v.M) - 6, `techo ${nm(v.M, 1)}`, 's to', 'end'))
        + K.f(v.lim, K.t(P2.X(2.5), P2.Y(4) - 8, 'aₙ → 4', 's tg')));
    h += K.f(v.osc, K.t(8, 18, 'cₙ = (−1)ⁿ', 's ta', 'start') + K.l(P2.X(0.2), P2.Y(1), P2.X(8.5), P2.Y(1), 'lm d') + K.l(P2.X(0.2), P2.Y(-1), P2.X(8.5), P2.Y(-1), 'lm d')
      + puntos(K, P2, n => (-1) ** n, 1, 8, 'ff') + K.t(332, 18, 'acotada, sin límite', 's tf', 'end'));
    return h;
  };
  const P2b = INTK.plano({ x0: 0, x1: 9.5, y0: 0, y1: 4.5 }, { x: 34, y: 30, w: 262, h: 190 }), d2 = n => 2 - 1 / (n * n);

  // 3 · recurrencia y telaraña: aₙ₊₁ = aₙ/2 + 2, a₁ = 0
  const P3 = INTK.plano({ x0: -0.3, x1: 5.3, y0: -0.3, y1: 5.3 }, { x: 70, y: 28, w: 196, h: 196 }), g3 = x => x / 2 + 2;
  const diag = (K, P) => K.l(P.X(P.x0), P.Y(P.y0), P.X(P.x1), P.Y(P.y1), 'lm d') + K.t(P.X(P.x1) + 4, P.Y(P.y1) + 12, 'y = x', 's tm', 'start');
  const red = (v, K) => INTK.ejes(K, P3, { dx: 1, dy: 1, etx: 'aₙ', ety: 'aₙ₊₁' }) + K.t(8, 16, 'aₙ₊₁ = aₙ/2 + 2,  a₁ = 0', 's ta', 'start')
    + INTK.curva(K, P3, g3, 'la gr') + K.f(v.diag, diag(K, P3)) + telarana(K, P3, g3, 0, v.k)
    + K.f(v.pts, K.c(P3.X(4), P3.Y(4), 5, 'fo') + K.t(P3.X(4) + 8, P3.Y(4) + 16, 'L = 4', 's to', 'start'));
  const g3b = x => Math.sqrt(x + 6);

  // 4 · primero converger: aₙ₊₁ = 2aₙ − 3
  const P4 = INTK.plano({ x0: 0, x1: 6.6, y0: 0, y1: 21 }, { x: 40, y: 44, w: 270, h: 170 }), g4 = x => 2 * x - 3;
  const despeja = (v, K) => {
    const n = Math.round(v.n);
    let h = INTK.ejes(K, P4, { dx: 1, dy: 5, etx: 'n', ety: '' }) + K.l(P4.X(0.2), P4.Y(3), P4.X(6.5), P4.Y(3), 'lg d') + K.t(P4.X(6.5), P4.Y(3) - 6, 'L = 3', 's tg', 'end')
      + puntos(K, P4, k => termino(g4, v.a1, k), 1, n, 'fa');
    for (let k = 1; k <= n; k++) { const y = termino(g4, v.a1, k); if (y <= 21) h += K.t(P4.X(k) + 7, P4.Y(y) - 6, nm(y, 1), 's tm', 'start'); }
    h += K.f(v.eq, K.t(8, 18, 'L = 2L − 3  →  L = 3', 's ta', 'start')) + K.f(v.tacha, K.t(8, 36, 'pero no hay límite: crece sin cota', 's tf', 'start'))
      + K.f(v.orden, K.t(40, 234, '1) monótona  2) acotada  3) despejar L', 's to', 'start'));
    return h;
  };
  const P4b = INTK.plano({ x0: 0, x1: 6.6, y0: -12, y1: 24 }, { x: 40, y: 26, w: 270, h: 170 });
  const regla = (K, a) => {
    let h = K.l(40, 214, 310, 214, 'lm');
    for (let k = 0; k <= 6; k++) h += K.l(40 + k * 45, 210, 40 + k * 45, 218, 'lm') + K.t(40 + k * 45, 238, String(k), 's tm');
    return h + K.t(8, 218, 'a₁', 's tm', 'start') + K.t(332, 238, `a₁ = ${nm(a)}`, 's ta', 'end');
  };

  // Problema: los árboles del parque
  const P5 = INTK.plano({ x0: 0, x1: 16.4, y0: 0, y1: 850 }, { x: 44, y: 30, w: 256, h: 190 }), g5 = x => 0.9 * x + 50;
  const parque = (v, K) => INTK.ejes(K, P5, { dx: 2, dy: 200, etx: 'n', ety: '' }) + K.t(8, 16, 'Pₙ₊₁ = 0.9·Pₙ + 50,  P₁ = 200', 's ta', 'start')
    + puntos(K, P5, n => termino(g5, 200, n), 1, 15, 'fa', 3.5)
    + K.l(P5.X(0.2), P5.Y(v.L), P5.X(16.2), P5.Y(v.L), 'lo gr d') + K.t(P5.X(0.4), P5.Y(v.L) - 6, `nivel ${v.L}`, 's to', 'start');

  xpLec('int-30', [
    ['Sube o baja',
      xpMira('dibujo', 'Una sucesión es una lista de números: se dibuja como **puntos**, uno por cada $n$.', { dib: sube, v: { n: 0, dif: 0, q: 0, mark: 0 }, alto: 236 }, [
        ['Aquí aₙ = 2n/(n + 1): un punto por cada n = 1, 2, 3… Son puntos sueltos, no una curva.', { n: 7 }],
        ['Si cada término supera al anterior, la sucesión es creciente; si siempre queda abajo, decreciente.', { dif: 1 }],
        ['Para saberlo sin dibujar se resta un término del siguiente. Si da positivo para todo n, sube.', {}, '$a_{n+1} - a_n = \\tfrac{2(n+1)}{n+2} - \\tfrac{2n}{n+1} = \\tfrac{2}{(n+1)(n+2)} > 0$'],
        ['Otra: bₙ = n·0.7ⁿ. Restar es incómodo con potencias; con términos positivos conviene dividir.', { q: 1, dif: 0 }],
        ['Si el cociente del siguiente sobre el actual es menor que 1, el siguiente es más chico.', {}, '$\\tfrac{b_{n+1}}{b_n} = 0.7\\left(1 + \\tfrac{1}{n}\\right) < 1 \\iff n > 2.3$'],
        ['Así bₙ sube hasta b₃ y desde ahí baja siempre: es decreciente a partir de n = 3.', { mark: 1 }],
      ], 'Creciente si $a_{n+1} - a_n > 0$ para todo $n$; con términos positivos también sirve $\\tfrac{a_{n+1}}{a_n} > 1$.'),
      xpHaz('dibujo', 'La sucesión $c_n = \\tfrac{n^2}{1.5^n}$ sube y luego baja. Arrastra **N** al primer $n$ desde el que **baja siempre**.', {
        dib: (v, K) => K.r(P1b.X(v.N - 0.4), P1b.Y(3.8), P1b.X(10.6) - P1b.X(v.N - 0.4), P1b.Y(0) - P1b.Y(3.8), 'fn', 0)
          + INTK.ejes(K, P1b, { dx: 1, dy: 1, etx: 'n', ety: '' }) + K.t(8, 18, 'cₙ = n²/1.5ⁿ', 's ta', 'start') + puntos(K, P1b, c1, 1, 10, 'fa')
          + K.t(332, 18, `n ≥ ${v.N}`, 's tm', 'end'),
        v: { N: 1 }, metas: { N: 5 }, alto: 240,
        manijas: [{ k: 'N', min: 1, max: 10, paso: 1, rot: () => 'N', en: v => [P1b.X(v.N), P1b.Y(0)], de: x => P1b.x(x) }],
        lee: v => `$\\tfrac{c_{${v.N + 1}}}{c_{${v.N}}} = ${nm(c1(v.N + 1) / c1(v.N), 3)}$`,
        dice: v => (v.N === 5 ? 'Eso: el cociente (1 + 1/n)²/1.5 es menor que 1 desde n = 5, y c₅ es el mayor.' : v.N < 5 ? 'Desde ahí todavía hay subidas: compara cada término con el siguiente.' : 'Desde ahí baja, pero ya bajaba antes: busca el primer n.') },
        '$\\tfrac{c_{n+1}}{c_n} = \\tfrac{(1 + 1/n)^2}{1.5}$: en $n = 4$ vale $\\approx 1.04$ y en $n = 5$ vale $0.96$. Baja desde $n = 5$.')],
    ['Con techo',
      xpMira('dibujo', 'Una sucesión que sube **y tiene techo** no tiene más remedio que acercarse a algo.', { dib: techo, v: { n: 0, techo: 0, M: 6, lim: 0, osc: 0 }, alto: 236 }, [
        ['Esta sucesión sube: 2.5, 3.25, 3.63… ¿Sube para siempre o hay algo que la detiene?', { n: 8 }],
        ['Un techo es una cota superior: ningún término lo pasa. El 6 sirve; el 5 también.', { techo: 1, M: 5 }],
        ['El techo más bajo posible es 4: los términos se le acercan tanto como quieras sin pasarlo.', { M: 4 }],
        ['Creciente y con techo: se amontona contra el techo más bajo. Ese es el límite.', { lim: 1 }, '$\\text{creciente y acotada} \\Rightarrow \\text{converge}$'],
        ['Ojo: el techo solo no basta. (−1)ⁿ vive entre −1 y 1 y salta para siempre: acotada, sin límite.', { osc: 1 }],
      ], 'Toda sucesión monótona y acotada converge; una creciente, a su menor cota superior. Acotada sola no basta.'),
      xpHaz('dibujo', 'La sucesión $d_n = 2 - \\tfrac{1}{n^2}$ crece. Baja el techo **M** hasta la **menor** cota superior.', {
        dib: (v, K) => INTK.ejes(K, P2b, { dx: 1, dy: 1, etx: 'n', ety: '' }) + K.t(8, 18, 'dₙ = 2 − 1/n²', 's ta', 'start') + puntos(K, P2b, d2, 1, 8, 'fa')
          + K.l(P2b.X(0.2), P2b.Y(v.M), P2b.X(9.4), P2b.Y(v.M), 'lo gr') + K.t(P2b.X(0.3), P2b.Y(v.M) - 6, `M = ${nm(v.M)}`, 's to', 'start'),
        v: { M: 4 }, metas: { M: 2 }, alto: 240,
        manijas: [{ k: 'M', min: 0, max: 4, paso: 0.5, rot: () => 'M', en: v => [P2b.X(9), P2b.Y(v.M)], de: (x, y) => P2b.y(y) }],
        lee: v => `$M = ${v.M}$`,
        dice: v => (v.M === 2 ? 'Eso: ningún término llega a 2, pero se le acercan tanto como quieras.' : v.M < 2 ? 'Algún término pasa por encima: dₙ se acerca a 2 desde abajo.' : 'Es cota, pero no la menor: puedes bajarla más.') },
        '$d_n = 2 - \\tfrac{1}{n^2} < 2$ siempre, y para $M < 2$ hay un $n$ con $\\tfrac{1}{n^2} < 2 - M$: el techo más bajo es 2.')],
    ['Una regla que se usa a sí misma',
      xpMira('dibujo', 'En una **recurrencia** cada término sale del anterior: $a_{n+1} = g(a_n)$.', { dib: red, v: { diag: 0, k: 0, pts: 0 }, alto: 240 }, [
        ['Aquí aₙ₊₁ = aₙ/2 + 2, empezando en 0: 0, 2, 3, 3.5… Cada término usa el anterior.', {}],
        ['La recta y = x/2 + 2 hace la cuenta, y la diagonal y = x devuelve el resultado al eje.', { diag: 1 }],
        ['Subes a la recta, cruzas a la diagonal y vuelves a subir: es la telaraña. Cada esquina es un término.', { k: 2 }],
        ['Los escalones se achican y se amontonan donde la recta corta la diagonal.', { k: 8 }],
        ['Ahí el término siguiente es igual al anterior: L = L/2 + 2, o sea L = 4.', { pts: 1 }, '$L = \\tfrac{L}{2} + 2 \\Rightarrow L = 4$'],
      ], 'Si $a_{n+1} = g(a_n)$ converge, su límite cumple $L = g(L)$: está donde $y = g(x)$ corta la diagonal.'),
      xpHaz('dibujo', 'La sucesión $a_1 = 1$, $a_{n+1} = \\sqrt{a_n + 6}$ converge. Arrastra **L** por la diagonal hasta donde se amontona la telaraña.', {
        dib: (v, K) => INTK.ejes(K, P3, { dx: 1, dy: 1, etx: 'aₙ', ety: 'aₙ₊₁' }) + K.t(8, 16, 'aₙ₊₁ = √(aₙ + 6),  a₁ = 1', 's ta', 'start')
          + INTK.curva(K, P3, g3b, 'la gr', 0) + diag(K, P3) + telarana(K, P3, g3b, 1, 6),
        v: { L: 5 }, metas: { L: 3 }, alto: 240,
        manijas: [{ k: 'L', min: 0, max: 5, paso: 0.5, rot: () => 'L', en: v => [P3.X(v.L), P3.Y(v.L)], de: (x, y) => (P3.x(x) + P3.y(y)) / 2 }],
        lee: v => `$L = ${v.L}$, $\\sqrt{L + 6} = ${nm(g3b(v.L))}$`,
        dice: v => (v.L === 3 ? 'Eso: √(3 + 6) = 3. Ahí el término siguiente es igual al anterior.' : `√(${nm(v.L)} + 6) = ${nm(g3b(v.L))}, no es igual a L.`) },
        '$L = \\sqrt{L + 6}$ da $L^2 - L - 6 = 0$, o sea $L = 3$ (la raíz $-2$ no sirve: hay una raíz cuadrada).')],
    ['Primero converger, después despejar',
      xpMira('dibujo', 'Despejar $L = g(L)$ es fácil. El peligro es hacerlo **sin saber** si hay límite.', { dib: despeja, v: { eq: 0, n: 0, tacha: 0, a1: 4, orden: 0 }, alto: 244 }, [
        ['Con aₙ₊₁ = 2aₙ − 3, despejar da L = 2L − 3, o sea L = 3. ¿Entonces converge a 3?', { eq: 1 }, '$L = 2L - 3 \\Rightarrow L = 3$'],
        ['Empezando en 4: 4, 5, 7, 11, 19… Se aleja de 3 cada vez más rápido.', { n: 5 }],
        ['L = 3 solo dice: si hubiera límite, sería 3. Pero esta sucesión no tiene límite.', { tacha: 1 }],
        ['Solo empezando en 3 se queda quieta. Cualquier otro inicio se escapa.', { a1: 3, tacha: 0 }],
        ['El orden correcto: probar que es monótona y acotada, y después despejar L.', { orden: 1 }],
      ], 'Despejar $L = g(L)$ solo vale si ya sabes que converge; si no, el número que sale no significa nada.'),
      xpHaz('dibujo', 'Con $a_{n+1} = 2a_n - 3$, arrastra la semilla $a_1$ al único inicio con el que la sucesión **converge**.', {
        dib: (v, K) => {
          let h = INTK.ejes(K, P4b, { dx: 1, dy: 6, etx: 'n', ety: '' }) + K.t(8, 16, 'aₙ₊₁ = 2aₙ − 3', 's ta', 'start') + regla(K, v.a);
          for (let k = 1; k <= 6; k++) { const y = termino(g4, v.a, k); if (y >= P4b.y0 && y <= P4b.y1) h += K.c(P4b.X(k), P4b.Y(y), 4, 'fa'); }
          return h;
        },
        v: { a: 5 }, metas: { a: 3 }, alto: 248,
        manijas: [{ k: 'a', min: 0, max: 6, paso: 0.5, rot: () => 'a₁', en: v => [40 + v.a * 45, 214], de: x => (x - 40) / 45 }],
        lee: v => `$a_1 = ${v.a}$, $a_2 = ${nm(g4(v.a))}$, $a_3 = ${nm(g4(g4(v.a)))}$`,
        dice: v => (v.a === 3 ? 'Eso: 2·3 − 3 = 3. Se queda quieta para siempre.' : v.a > 3 ? 'Arriba de 3 cada término se aleja hacia arriba.' : 'Debajo de 3 cada término cae más y más.') },
        'Solo $a_1 = 3$ da una sucesión constante; con otro inicio, la distancia a 3 se duplica en cada paso.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un parque tiene 200 árboles. Cada año se tala el 10 % y se siembran 50: $P_{n+1} = 0.9\\,P_n + 50$. Arrastra la línea al número de árboles en que se **estabiliza**.', {
        dib: parque, v: { L: 800 }, metas: { L: 500 }, alto: 246,
        manijas: [{ k: 'L', min: 0, max: 800, paso: 50, rot: () => 'L', en: v => [P5.X(15.8), P5.Y(v.L)], de: (x, y) => P5.y(y) }],
        lee: v => `$0.9 \\cdot ${v.L} + 50 = ${nm(g5(v.L))}$`,
        dice: v => (v.L === 500 ? 'Eso: 0.9·500 + 50 = 500. Cada año se talan 50 árboles y se siembran 50.' : `0.9·${v.L} + 50 = ${nm(g5(v.L))}: ese número ${g5(v.L) > v.L ? 'seguiría subiendo' : 'seguiría bajando'}.`) },
        'Crece ($P_{n+1} - P_n = 50 - 0.1P_n > 0$ si $P_n < 500$) y no pasa de 500: converge, y $L = 0.9L + 50$ da $L = 500$.')],
  ], 'Monótona y acotada converge; en $a_{n+1} = g(a_n)$ el límite cumple $L = g(L)$, pero solo después de saber que converge.');
}
