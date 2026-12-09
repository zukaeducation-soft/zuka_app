// Cálculo Integral · explicación de int-32 «Divergencia y prueba de la integral» (spec 2026-12-07-curso-calculo-integral).
// Intuición primero: si los términos no se achican hasta 0 la suma no se detiene (y al revés no vale: la armónica); los términos
// como rectángulos de ancho 1 quedan bajo o sobre la curva, y por eso serie e integral van juntas; las series p y el residuo.
// Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const tx = (v, d = 4) => String(Math.round(v * 10 ** d) / 10 ** d);
  const H = n => { let s = 0; for (let k = 1; k <= n; k++) s += 1 / k; return s; };

  // 1 · si los términos no bajan a 0
  const P1 = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: 2.4 }, { x: 34, y: 30, w: 206, h: 160 }), B1 = { x: 276, y: 30, w: 36, h: 160 };
  const t1 = (h, n) => (h ? 1 / n : (2 * n + 1) / (n + 1));
  const pila = (v, K) => {
    const h = v.h > 0.5, n = Math.max(1, Math.round(v.n)), top = h ? 4 : 24, Q = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: top }, B1);
    let s = INTK.ejes(K, P1, { dx: 2, dy: 0.5, etx: 'n', ety: 'aₙ' });
    s += K.f(v.lim, K.l(P1.X(0), P1.Y(2), P1.X(P1.x1), P1.Y(2), 'lo gr d') + K.t(P1.X(P1.x1), P1.Y(2) - 6, 'aₙ → 2', 's to', 'end'));
    const blq = k => (k < 2 ? 0 : Math.ceil(Math.log2(k)));
    for (let k = 1; k <= n; k++) s += K.c(P1.X(k), P1.Y(t1(h, k)), 4, h && v.blk > 0.5 && blq(k) % 2 ? 'fg' : 'fa');
    s += K.t(8, 16, h ? 'aₙ = 1/n' : 'aₙ = (2n + 1)/(n + 1)', 's ta', 'start');
    let S = 0; for (let k = 1; k <= n; k++) S += t1(h, k);
    s += K.f(v.s, K.r(B1.x, B1.y, B1.w, B1.h, 'fn', 2) + K.r(B1.x, Q.Y(S), B1.w, Q.Y(0) - Q.Y(S), 'fa', 0)
      + K.t(B1.x + B1.w / 2, B1.y + B1.h + 16, `S${n === 12 ? '₁₂' : 'ₙ'} = ${nm(S, 1)}`, 's ta') + K.t(B1.x - 4, B1.y + 10, nm(top), 's tm', 'end'));
    s += K.f(h ? v.blk : 0, K.t(240, 16, 'cada bloque ≥ 1/2', 's tg', 'end'));
    return s;
  };
  const P1b = INTK.plano({ x0: 0, x1: 13.4, y0: 0, y1: 3.2 }, { x: 34, y: 30, w: 270, h: 170 });
  const t1b = n => (5 * n - 1) / (2 * n);

  // 2 · rectángulos contra la curva: f(x) = x^(−1.5)
  const f2 = x => x ** -1.5, P2 = INTK.plano({ x0: 0, x1: 7.5, y0: 0, y1: 1.15 }, { x: 34, y: 30, w: 280, h: 170 });
  const encaje = (v, K) => {
    let s = INTK.ejes(K, P2, { dx: 1, dy: 0.5, ety: '' }) + K.f(v.ar, INTK.area(K, P2, f2, 1, P2.x1, 'fn'))
      + K.f(v.o, INTK.rects(K, P2, f2, 1, 7, 6, 'izq', 'fg')) + K.f(v.u, INTK.rects(K, P2, f2, 1, 7, 6, 'der', 'fa'))
      + INTK.curva(K, P2, f2, v.dec > 0.5 ? 'lo gr' : 'la gr', 0.95, P2.x1);
    for (let n = 1; n <= 7; n++) s += K.c(P2.X(n), P2.Y(f2(n)), 4, 'fa');
    s += K.t(332, 16, 'f(x) = x^(−1.5),  aₙ = f(n)', 's ta', 'end');
    s += K.f(v.o, K.t(P2.X(3.4), P2.Y(0.62), 'encima: a₁, a₂, …', 's tg', 'start')) + K.f(v.u, K.t(P2.X(3.4), P2.Y(0.46), 'debajo: a₂, a₃, …', 's ta', 'start'));
    s += K.f(v.c, K.t(P2.X(3.4), P2.Y(0.3), 'suma ≤ 1 + 2 = 3', 's to', 'start'));
    return s;
  };
  const f2b = x => x * x * Math.exp(-x), P2b = INTK.plano({ x0: 0, x1: 8.5, y0: 0, y1: 0.62 }, { x: 34, y: 30, w: 280, h: 170 });

  // 3 · series p y el residuo
  const P3 = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: 1.1 }, { x: 34, y: 30, w: 280, h: 170 });
  const seriep = (v, K) => {
    const F = x => x ** -v.p, N = Math.round(v.N);
    let s = INTK.ejes(K, P3, { dx: 2, dy: 0.5, etx: 'n', ety: '' }) + K.f(1 - v.tail, INTK.area(K, P3, F, 1, P3.x1, 'fn'))
      + K.f(v.tail, INTK.rects(K, P3, F, 0, N, N, 'der', 'fg') + INTK.rects(K, P3, F, N, 12, 12 - N, 'der', 'fa'))
      + K.f(v.ar, INTK.area(K, P3, F, N, P3.x1, 'fn') + K.l(P3.X(N), P3.Y(0), P3.X(N), P3.Y(F(N)), 'lo gr d'))
      + INTK.curva(K, P3, F, 'la gr', 1, P3.x1);
    for (let n = 1; n <= 12; n++) s += K.c(P3.X(n), P3.Y(Math.min(F(n), P3.y1)), 3.5, 'fa');
    let S = 0; for (let n = 1; n <= 12; n++) S += F(n);
    s += K.t(8, 16, `p = ${nm(v.p, 1)}:  S₁₂ = ${nm(S)}`, 's ta', 'start');
    s += K.f(v.tail, K.t(332, 34,`sumado hasta N = ${N}; lo que falta: R${N === 4 ? '₄' : '_N'}`, 's tg', 'end'));
    return s;
  };
  const P3b = INTK.plano({ x0: 0, x1: 13, y0: 0, y1: 0.07 }, { x: 34, y: 30, w: 280, h: 170 }), f3b = x => x ** -4;

  // Problema: bloques apilados sobre el borde de una mesa
  const X0 = 110, U = 70, YB = 204;
  const bloques = (v, K) => {
    const n = Math.round(v.n), bh = Math.min(12, 168 / n);
    let s = K.r(10, YB, X0 - 10, 14, 'fn', 0) + K.l(X0, YB, X0, YB + 14, 'lm');
    let der = X0 + U * H(n) / 2;
    for (let i = 1; i <= n; i++) {
      let r = X0; for (let j = i; j <= n; j++) r += U / (2 * j);
      s += K.r(r - U, YB - (n - i + 1) * bh, U, bh - 1, i % 2 ? 'fa' : 'fg', 1);
    }
    s += K.l(X0 + U * 1.5, 24, X0 + U * 1.5, YB + 14, 'lo d') + K.t(X0 + U * 1.5 + 4, 34, '1.5 m', 's to', 'start');
    s += K.l(X0, YB + 24, der, YB + 24, 'la gr') + K.t(der + 6, YB + 28, `saliente ${nm(H(n) / 2)} m`, 's ta', 'start');
    return s + K.t(8, 16, `${n} bloque${n > 1 ? 's' : ''} de 1 m`, 's ta', 'start');
  };

  xpLec('int-32', [
    ['Si los términos no bajan a 0',
      xpMira('dibujo', 'Una serie suma **infinitos** términos. Si no se achican hasta 0, la suma no se detiene.', { dib: pila, v: { n: 1, lim: 0, s: 0, h: 0, blk: 0 }, alto: 226 }, [
        ['Una serie suma infinitos términos. Aquí cada término es aₙ = (2n + 1)/(n + 1).', { n: 4 }],
        ['Los puntos se apilan cerca de 2, no de 0: cada término aporta casi 2.', { n: 12, lim: 1 }],
        ['Entonces la suma parcial crece unos 2 por paso: la pila no se detiene nunca.', { s: 1 }, '$S_n \\approx 2n \\to \\infty$'],
        ['Es la prueba del término: si los términos no tienden a 0, la serie diverge.', { lim: 0 }, '$\\lim a_n \\ne 0 \\ \\Rightarrow\\ \\sum a_n \\text{ diverge}$'],
        ['Al revés no vale. En la armónica, aₙ = 1/n sí baja a 0… y la pila sigue subiendo.', { h: 1 }],
        ['En bloques: 1/3 + 1/4 pasa de 1/2, y 1/5 + … + 1/8 también. Siempre cabe otro medio.', { blk: 1 }, '$\\tfrac13 + \\tfrac14 > \\tfrac12,\\quad \\tfrac15 + \\dots + \\tfrac18 > \\tfrac12$'],
      ], 'Si $a_n \\not\\to 0$, $\\sum a_n$ diverge. Pero $a_n \\to 0$ no basta para converger: la armónica diverge.'),
      xpHaz('dibujo', 'Arrastra **L** a la altura a la que se acercan los términos de $a_n = \\tfrac{5n - 1}{2n}$. ¿Puede converger la serie?', {
        dib: (v, K) => {
          let s = INTK.ejes(K, P1b, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' }) + K.l(P1b.X(0), P1b.Y(v.L), P1b.X(P1b.x1), P1b.Y(v.L), 'lg gr d');
          for (let n = 1; n <= 12; n++) s += K.c(P1b.X(n), P1b.Y(t1b(n)), 4, 'fa');
          return s + K.t(8, 16, 'aₙ = (5n − 1)/(2n)', 's ta', 'start');
        },
        v: { L: 0 }, metas: { L: 2.5 }, alto: 236,
        manijas: [{ k: 'L', min: 0, max: 3, paso: 0.5, rot: () => 'L', en: v => [P1b.X(13), P1b.Y(v.L)], de: (x, y) => P1b.y(y) }],
        lee: v => `$L = ${v.L}$`,
        dice: v => (v.L === 2.5 ? 'Eso: los términos van a 2.5, no a 0, así que la serie diverge.' : 'Divide arriba y abajo entre n: ¿a qué se acerca cada término?') },
        '$\\tfrac{5n - 1}{2n} = \\tfrac{5}{2} - \\tfrac{1}{2n} \\to 2.5 \\ne 0$: la serie diverge por la prueba del término.')],
    ['Rectángulos contra la curva',
      xpMira('dibujo', 'Cada término es un **rectángulo** de ancho 1. Comparado con la curva, la serie y la integral van juntas.', { dib: encaje, v: { o: 0, u: 0, ar: 0, c: 0, dec: 0 }, alto: 226 }, [
        ['Los términos aₙ = 1/n^1.5 son las alturas de la curva f(x) = x^(−1.5) en los enteros.', {}],
        ['Cada aₙ es un rectángulo de ancho 1 y área aₙ. Pegado a la derecha de n, queda encima de la curva.', { o: 1 }, '$\\int_1^{\\infty} f\\,dx \\le \\sum_{n=1}^{\\infty} a_n$'],
        ['Pegado a la izquierda de n, como f baja, queda debajo: desde a₂ todo cabe bajo la curva.', { o: 0, u: 1 }, '$\\sum_{n=2}^{\\infty} a_n \\le \\int_1^{\\infty} f\\,dx$'],
        ['Quedan amarradas: si la integral es finita, la serie también; si crece sin fin, la serie igual.', { ar: 1 }],
        ['Aquí la integral vale 2: la serie converge y suma menos de a₁ + 2 = 3.', { c: 1 }, '$\\sum a_n \\le 1 + 2 = 3$'],
        ['Ojo: los rectángulos solo encajan si f es positiva y decreciente desde donde se empieza.', { c: 0, dec: 1 }],
      ], 'Si $f$ es positiva, continua y decreciente con $a_n = f(n)$, $\\sum a_n$ y $\\int_1^{\\infty} f\\,dx$ convergen o divergen juntas.'),
      xpHaz('dibujo', 'Para $\\sum n^2 e^{-n}$, con $f(x) = x^2 e^{-x}$, arrastra **m** al menor entero desde el que $f$ es decreciente.', {
        dib: (v, K) => {
          let s = INTK.ejes(K, P2b, { dx: 1, dy: 0.2, ety: '' }) + INTK.area(K, P2b, f2b, v.m, P2b.x1, 'fn') + K.l(P2b.X(v.m), P2b.Y(0), P2b.X(v.m), P2b.Y(P2b.y1), 'lg gr d')
            + INTK.curva(K, P2b, f2b, 'la gr', 0, P2b.x1);
          for (let n = 1; n <= 8; n++) s += K.c(P2b.X(n), P2b.Y(f2b(n)), 4, 'fa');
          return s + K.t(332, 16, 'f(x) = x² e^(−x)', 's ta', 'end');
        },
        v: { m: 6 }, metas: { m: 2 }, alto: 236,
        manijas: [{ k: 'm', min: 1, max: 6, paso: 1, rot: () => 'm', en: v => [P2b.X(v.m), P2b.Y(0)], de: x => P2b.x(x) }],
        lee: v => `$m = ${v.m}$`,
        dice: v => (v.m === 2 ? 'Eso: la cima está en x = 2 y desde ahí la curva solo baja.' : v.m < 2 ? 'Entre 1 y 2 la curva todavía sube: desde ahí no es decreciente.' : 'Desde ahí también baja, pero hay un entero menor que sirve.') },
        '$f\'(x) = x e^{-x}(2 - x) < 0$ para $x > 2$: la prueba se aplica desde $n = 2$, y los primeros términos no cambian si converge.')],
    ['Series p y el residuo',
      xpMira('dibujo', 'Con $f(x) = \\tfrac{1}{x^p}$ sale la **serie p**. Y la misma curva dice cuánto falta al cortar la suma.', { dib: seriep, v: { p: 1.5, N: 4, tail: 0, ar: 0 }, alto: 226 }, [
        ['La curva f(x) = 1/xᵖ da la serie p. Su integral de 1 a ∞ es finita solo si p > 1.', { p: 2 }, '$\\sum \\tfrac{1}{n^p} \\text{ converge} \\iff p > 1$'],
        ['Con p = 1/2 los términos bajan muy despacio y el área no tiene techo: la serie diverge.', { p: 0.5 }],
        ['Con p = 1 tampoco alcanza: es la armónica, justo en el borde, y diverge.', { p: 1 }],
        ['Con p = 2 bajan rápido y el área es finita: converge. Y √n/n³ = 1/n^2.5 también es serie p.', { p: 2 }],
        ['Si se suma hasta N, lo que falta es el residuo: los rectángulos después de N.', { tail: 1 }, '$R_N = a_{N+1} + a_{N+2} + \\dots$'],
        ['Esos rectángulos caben bajo la curva desde N: el residuo no pasa de esa integral.', { ar: 1 }, '$R_N \\le \\int_N^{\\infty} f(x)\\,dx = \\tfrac{1}{4}$'],
      ], 'La serie $p$ converge si y solo si $p > 1$, y $\\int_{N+1}^{\\infty} f \\le R_N \\le \\int_N^{\\infty} f$.'),
      xpHaz('dibujo', 'Se suma $\\sum \\tfrac{1}{n^4}$ hasta $N$. Arrastra **N** al menor valor con el que la cota $\\int_N^{\\infty} \\tfrac{dx}{x^4}$ no pasa de 0.001.', {
        dib: (v, K) => {
          const b = 1 / (3 * v.N ** 3);
          return INTK.ejes(K, P3b, { dx: 2, dy: 0.02, etx: 'n', ety: '' }) + INTK.rects(K, P3b, f3b, 0, v.N, v.N, 'der', 'fg') + INTK.area(K, P3b, f3b, v.N, P3b.x1, 'fn')
            + INTK.rects(K, P3b, f3b, v.N, 13, 13 - v.N, 'der', 'fa') + INTK.curva(K, P3b, f3b, 'la gr', 1.5, P3b.x1)
            + K.t(332, 16, `cota: 1/(3N³) = ${tx(b, 5)}`, `s ${b <= 0.001 ? 'to' : 'tf'}`, 'end');
        },
        v: { N: 1 }, metas: { N: 7 }, alto: 236,
        manijas: [{ k: 'N', min: 1, max: 12, paso: 1, rot: () => 'N', en: v => [P3b.X(v.N), P3b.Y(0)], de: x => P3b.x(x) }],
        lee: v => `$N = ${v.N}$: $\\int_{${v.N}}^{\\infty} \\tfrac{dx}{x^4} = ${tx(1 / (3 * v.N ** 3), 5)}$`,
        dice: v => (v.N === 7 ? 'Eso: 1/(3·343) ≈ 0.00097, ya no pasa de 0.001.' : v.N < 7 ? 'La cota todavía pasa de 0.001: suma más términos.' : 'Sirve, pero con menos términos ya alcanza.') },
        'La cota es $\\tfrac{1}{3N^3}$: con $N = 6$ da $0.0015$ y con $N = 7$, $\\tfrac{1}{1029} \\approx 0.00097$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Con $n$ bloques de 1 m apilados en una mesa, el saliente es $\\tfrac{1}{2}\\big(1 + \\tfrac12 + \\dots + \\tfrac1n\\big)$. Busca el menor $n$ que pase 1.5 m.', {
        dib: bloques, v: { n: 1 }, metas: { n: 11 }, alto: 246,
        manijas: [{ k: 'n', min: 1, max: 16, paso: 1, et: 'bloques' }],
        lee: v => `$n = ${v.n}$: saliente $= \\tfrac{1}{2}H_{${v.n}} \\approx ${tx(H(v.n) / 2, 3)}$ m`,
        dice: v => (v.n === 11 ? 'Eso: con 11 bloques el saliente es de unos 1.51 m.' : v.n < 11 ? `El saliente es ${nm(H(v.n) / 2)} m: aún no pasa 1.5 m.` : 'Ya pasa 1.5 m, pero con menos bloques también.') },
        'Con 10 bloques sobresale 1.46 m y con 11, 1.51 m. La armónica diverge: con bloques suficientes se sobresale cuanto se quiera.')],
  ], 'Si $a_n \\not\\to 0$, diverge. Si $f$ es positiva y decreciente, serie e integral van juntas: la serie $p$ converge solo con $p > 1$.');
}
