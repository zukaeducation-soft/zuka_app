// Cálculo Integral · explicación de int-29 «Sucesiones y su límite» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// una sucesión es una lista de puntos (n, aₙ); converge si sus términos acaban dentro de cualquier banda alrededor del límite; se
// calcula dividiendo por la potencia mayor, pasando a f(x) para L'Hôpital y con rⁿ; oscilar no es converger, y una sucesión atrapada
// entre dos que van al mismo límite también va ahí. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  // Los términos n1…n2 como puntos (los de fuera del cuadro no se dibujan).
  const pts = (K, P, a, n1, n2, cls = 'fA', r = 3.4) => {
    let h = '';
    for (let n = n1; n <= n2; n++) { const y = a(n); if (Number.isFinite(y) && y >= P.y0 && y <= P.y1) h += K.c(P.X(n), P.Y(y), r, typeof cls === 'function' ? cls(n) : cls); }
    return h;
  };
  const fila = (K, P, y, cls) => K.l(P.X(P.x0), P.Y(y), P.X(P.x1), P.Y(y), cls);

  // 1 · puntos, no curva
  const P1 = INTK.plano({ x0: 0, x1: 8.6, y0: -1.3, y1: 2.4 }, { x: 34, y: 40, w: 284, h: 176 }), a1 = n => (n + 1) / n, cos2 = x => Math.cos(2 * Math.PI * x);
  const lista = (v, K) => {
    const k = Math.round(v.k), q = 1 - v.osc;
    let h = INTK.ejes(K, P1, { dx: 1, dy: 1, etx: 'n', ety: 'aₙ' });
    h += K.f(v.lst * q, K.t(8, 16, 'a₁ = 2, a₂ = 1.5, a₃ ≈ 1.33, a₄ = 1.25, …', 's ta', 'start'));
    h += K.f(v.cur * q, INTK.curva(K, P1, a1, 'lg gr', 0.45, 8.6) + fila(K, P1, 1, 'lo d') + K.t(332, 34, 'f(x) = (x + 1)/x', 's tg', 'end'));
    if (k >= 1) h += K.f(q, pts(K, P1, a1, 1, k));
    h += K.f(v.osc, INTK.curva(K, P1, cos2, 'lg gr', 0, 8.6) + pts(K, P1, () => 1, 1, 8) + K.t(332, 34, 'f(x) = cos(2πx)', 's tg', 'end'));
    return h;
  };
  const P1b = INTK.plano({ x0: 0, x1: 8.6, y0: 0, y1: 3.4 }, { x: 34, y: 34, w: 284, h: 184 }), a1b = n => 3 - 4 / n;

  // 2 · la banda de ancho ε
  const P2 = INTK.plano({ x0: 0, x1: 14.6, y0: -1.3, y1: 3.3 }, { x: 34, y: 40, w: 284, h: 172 }), a2 = n => 1 + 2 * (n % 2 ? -1 : 1) / n;
  const banda = (v, K) => {
    const N = Math.round(v.N), sup = P2.Y(1 + v.eps), inf = P2.Y(1 - v.eps);
    let h = K.f(v.band, K.r(P2.X(0), sup, P2.X(P2.x1) - P2.X(0), inf - sup, 'fa', 0) + K.l(P2.X(0), sup, P2.X(P2.x1), sup, 'lo d') + K.l(P2.X(0), inf, P2.X(P2.x1), inf, 'lo d')
      + K.t(8, 34, `banda: 1 ± ${nm(v.eps)}`, 's to', 'start'));
    h += INTK.ejes(K, P2, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' }) + fila(K, P2, 1, 'lm d') + K.t(8, 16, 'aₙ = 1 + 2(−1)ⁿ/n', 's ta', 'start');
    h += pts(K, P2, a2, 1, 14, n => (v.band > 0.5 && Math.abs(a2(n) - 1) >= v.eps - 1e-9 ? 'ff' : 'fA'));
    h += K.f(v.nl, K.l(P2.X(N), 40, P2.X(N), 212, 'la gr d') + K.t(P2.X(N) + (N > 10 ? -5 : 5), 50, `N = ${N}`, 's ta', N > 10 ? 'end' : 'start'));
    return h;
  };
  const P2b = INTK.plano({ x0: 0, x1: 12.6, y0: 0.6, y1: 3.4 }, { x: 34, y: 34, w: 284, h: 170 }), a2b = n => 3 - 2 / n;

  // 3 · cómo se calcula: dividir, pasar a x y rⁿ
  const C3 = { x: 34, y: 40, w: 284, h: 172 };
  const P3a = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: 3.6 }, C3), a3a = n => (3 * n * n + n) / (n * n + 5);
  const P3b = INTK.plano({ x0: 0, x1: 12.6, y0: -0.05, y1: 0.45 }, C3), lnx = x => Math.log(x) / x;
  const P3c = INTK.plano({ x0: 0, x1: 12.6, y0: -2.2, y1: 2.2 }, C3);
  const calcula = (v, K) => {
    let h = K.f(v.s1, INTK.ejes(K, P3a, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' }) + pts(K, P3a, a3a, 1, 12) + K.t(8, 16, 'aₙ = (3n² + n)/(n² + 5)', 's ta', 'start')
      + K.f(v.lim, fila(K, P3a, 3, 'lo gr d') + K.t(332, P3a.Y(3) - 6, 'nivel 3', 's to', 'end')));
    h += K.f(v.s2, INTK.ejes(K, P3b, { dx: 2, dy: 0.1, etx: 'n', ety: 'aₙ' }) + pts(K, P3b, lnx, 1, 12) + K.t(8, 16, 'aₙ = ln n / n', 's ta', 'start')
      + K.f(v.cur, INTK.curva(K, P3b, lnx, 'lg gr', 0.75, 12.6) + K.t(332, 34, 'f(x) = ln x / x', 's tg', 'end'))
      + K.f(v.l0, fila(K, P3b, 0, 'lo gr d') + K.t(P3b.X(10), P3b.Y(0) - 8, 'nivel 0', 's to')));
    h += K.f(v.s3, K.r(P3c.X(0), P3c.Y(1), P3c.X(P3c.x1) - P3c.X(0), P3c.Y(-1) - P3c.Y(1), 'fa', 0) + INTK.ejes(K, P3c, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' })
      + pts(K, P3c, n => v.r ** n, 1, 12) + K.t(8, 16, `aₙ = rⁿ con r = ${nm(v.r)}`, 's ta', 'start'));
    return h;
  };
  const P3d = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: 8 }, { x: 34, y: 34, w: 284, h: 180 }), a3d = n => (5 * n * n - 2) / (n * n + 4 * n);

  // 4 · saltar y apretar
  const P4 = INTK.plano({ x0: 0, x1: 12.6, y0: -1.4, y1: 2.2 }, { x: 34, y: 40, w: 284, h: 176 });
  const sg = n => (n % 2 ? -1 : 1), fact = n => { let r = 1; for (let k = 2; k <= n; k++) r *= k; return r; };
  const aprieta = (v, K) => {
    let h = INTK.ejes(K, P4, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' });
    h += K.f(v.o1, pts(K, P4, sg, 1, 12) + K.t(8, 16, 'aₙ = (−1)ⁿ', 's ta', 'start'));
    h += K.f(v.o2, pts(K, P4, n => sg(n) * n / (n + 1), 1, 12, n => (n % 2 ? 'fg' : 'fA')) + fila(K, P4, 1, 'la d') + fila(K, P4, -1, 'lg d')
      + K.t(8, 16, 'aₙ = (−1)ⁿ · n/(n + 1)', 's ta', 'start') + K.t(332, 34, 'pares → 1, impares → −1', 's tm', 'end'));
    h += K.f(v.o3, pts(K, P4, n => sg(n) / n, 1, 12) + K.t(8, 16, 'aₙ = (−1)ⁿ/n', 's ta', 'start')
      + K.f(v.env, INTK.curva(K, P4, x => 1 / x, 'lg gr', 0.75, 12.6) + INTK.curva(K, P4, x => -1 / x, 'lg gr', 0.75, 12.6) + fila(K, P4, 0, 'lo gr d')
        + K.t(332, 34, '−1/n ≤ aₙ ≤ 1/n', 's tg', 'end')));
    h += K.f(v.o4, pts(K, P4, n => 2 ** n / fact(n), 1, 12) + K.t(8, 16, 'aₙ = 2ⁿ/n!', 's ta', 'start')
      + K.f(v.b4, INTK.curva(K, P4, x => 4 / x, 'lg gr', 1.85, 12.6) + fila(K, P4, 0, 'lo gr d') + K.t(332, 34, '0 < aₙ ≤ 4/n', 's tg', 'end')));
    return h;
  };
  const P4b = INTK.plano({ x0: 0, x1: 12.6, y0: -1.1, y1: 3.2 }, { x: 34, y: 34, w: 284, h: 184 }), a4b = n => Math.sin(n) / (n * n);

  // Problema: la sal del estanque
  const P5 = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: 52 }, { x: 34, y: 34, w: 284, h: 184 }), sal = n => 10 + 40 * 0.8 ** n;

  xpLec('int-29', [
    ['Puntos, no curva',
      xpMira('dibujo', 'Una sucesión es una **lista** de números; como función de $n$ se dibuja con puntos sueltos.', { dib: lista, v: { lst: 0, k: 0, cur: 0, osc: 0 }, alto: 232 }, [
        ['Una sucesión es una lista ordenada: a₁, a₂, a₃… Cada término tiene su puesto n.', { lst: 1 }],
        ['Una regla da cada término. Con aₙ = (n + 1)/n: a₁ = 2, a₂ = 1.5, a₃ ≈ 1.33.', { k: 3 }, '$a_n = \\tfrac{n+1}{n}$'],
        ['Como función de n se dibuja con puntos: n solo toma 1, 2, 3… Entre dos puntos no hay nada.', { k: 8 }],
        ['La curva f(x) = (x + 1)/x pasa por todos los puntos. Si f(x) → 1, los puntos también.', { cur: 1 }, '$\\lim_{x\\to\\infty} f(x) = 1 \\Rightarrow \\lim_{n\\to\\infty} a_n = 1$'],
        ['Al revés no vale: f(x) = cos(2πx) oscila sin parar, pero en cada entero vale 1.', { osc: 1 }, '$a_n = \\cos(2\\pi n) = 1$ para todo $n$'],
      ], 'Una sucesión son los puntos $(n, a_n)$; si $f(x) \\to L$ y $a_n = f(n)$, entonces $a_n \\to L$, pero no al revés.'),
      xpHaz('dibujo', 'Para $a_n = 3 - \\tfrac{4}{n}$, arrastra el punto del término $a_4$ a su altura.', {
        dib: (v, K) => INTK.ejes(K, P1b, { dx: 1, dy: 1, etx: 'n', ety: 'aₙ' }) + pts(K, P1b, n => (n === 4 ? NaN : a1b(n)), 1, 8, 'fA', 3)
          + K.l(P1b.X(4), P1b.Y(0), P1b.X(4), P1b.Y(v.y), 'lm d') + K.t(8, 16, 'aₙ = 3 − 4/n', 's ta', 'start'),
        v: { y: 0 }, metas: { y: 2 }, alto: 236,
        manijas: [{ k: 'y', min: 0, max: 3, paso: 0.5, rot: () => 'a₄', en: v => [P1b.X(4), P1b.Y(v.y)], de: (x, y) => P1b.y(y) }],
        lee: v => `Tu altura: $a_4 = ${v.y}$`,
        dice: v => (v.y === 2 ? 'Eso: a₄ = 3 − 4/4 = 2. El punto está en n = 4, no entre dos enteros.' : 'Reemplaza n por 4 en la regla y calcula.') },
        '$a_4 = 3 - \\tfrac{4}{4} = 2$: cada término sale de poner su puesto en la regla.')],
    ['La banda de ancho ε',
      xpMira('dibujo', 'Converger a $L$ quiere decir que, desde algún puesto, todos los términos quedan **tan cerca de L como se pida**.', { dib: banda, v: { band: 0, eps: 0.6, N: 4, nl: 0 }, alto: 236 }, [
        ['Los términos de aₙ = 1 + 2(−1)ⁿ/n saltan arriba y abajo de 1, cada vez más cerca.', {}],
        ['Pinta una banda alrededor de 1: ε hacia arriba y ε hacia abajo. Aquí ε = 0.6.', { band: 1 }, '$|a_n - 1| < 0.6$'],
        ['Al principio hay términos fuera. Desde n = 4 todos quedan dentro y ya no vuelven a salir.', { nl: 1 }, '$\\tfrac{2}{n} < 0.6 \\iff n > 3.3$'],
        ['Con una banda más angosta, ε = 0.15, hay que esperar más: desde n = 14.', { eps: 0.15, N: 14 }, '$\\tfrac{2}{n} < 0.15 \\iff n > 13.3$'],
        ['Converger a 1 es esto: para cada ε, por pequeño que sea, existe un N así.', {}, '$|a_n - 1| < \\varepsilon$ para todo $n \\ge N$'],
        ['Si para alguna banda siempre vuelve a salir algún término, la sucesión no converge a ese número.', { eps: 0.6, N: 4 }],
      ], '$a_n \\to L$ si para cada banda $L \\pm \\varepsilon$ hay un $N$ desde el cual ningún término sale.'),
      xpHaz('dibujo', 'Para $a_n = 3 - \\tfrac{2}{n}$ y la banda $3 \\pm 0.3$, arrastra **N** al primer puesto desde el cual ningún término sale.', {
        dib: (v, K) => {
          const sup = P2b.Y(3.3), inf = P2b.Y(2.7);
          return K.r(P2b.X(0), sup, P2b.X(P2b.x1) - P2b.X(0), inf - sup, 'fa', 0) + K.l(P2b.X(0), sup, P2b.X(P2b.x1), sup, 'lo d') + K.l(P2b.X(0), inf, P2b.X(P2b.x1), inf, 'lo d')
            + INTK.ejes(K, P2b, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' }) + pts(K, P2b, a2b, 1, 12) + K.l(P2b.X(v.N), 34, P2b.X(v.N), 204, 'la gr d') + K.t(8, 16, 'aₙ = 3 − 2/n', 's ta', 'start');
        },
        v: { N: 12 }, metas: { N: 7 }, alto: 244,
        manijas: [{ k: 'N', min: 1, max: 12, paso: 1, rot: () => 'N', en: v => [P2b.X(v.N), 224], de: x => P2b.x(x) }],
        lee: v => `$N = ${v.N}$: $|a_N - 3| = ${nm(2 / v.N, 3)}$`,
        dice: v => (v.N === 7 ? 'Eso: desde n = 7 todos quedan a menos de 0.3 de 3.' : v.N < 7 ? 'Después de ese N todavía sale algún término.' : 'Desde antes ya no sale ninguno: busca el primero.') },
        '$\\tfrac{2}{n} < 0.3$ pide $n > 6.7$: $a_6$ está a $0.33$ y sale; desde $N = 7$ ya ninguno sale.')],
    ['Cómo se calcula',
      xpMira('dibujo', 'Para calcular el límite: se **divide** por la potencia mayor, se **pasa a x** para usar L’Hôpital, y $r^n$ tiene su regla.', { dib: calcula, v: { s1: 1, lim: 0, s2: 0, cur: 0, l0: 0, s3: 0, r: 0.7 }, alto: 232 }, [
        ['Para aₙ = (3n² + n)/(n² + 5), divide arriba y abajo por n²: lo que lleva 1/n se va a 0.', { lim: 1 }, '$\\tfrac{3 + 1/n}{1 + 5/n^2} \\to \\tfrac{3}{1} = 3$'],
        ['Con aₙ = ln n / n eso no alcanza. Y aₙ no se deriva: solo existe en los enteros.', { s1: 0, s2: 1 }],
        ['Se pasa a f(x) = ln x / x, con x real: la misma regla, ahora como curva por los puntos.', { cur: 1 }],
        ['L’Hôpital con f: (1/x)/1 = 1/x → 0. Como f(x) → 0, los puntos también.', { l0: 1 }, '$\\lim_{x\\to\\infty} \\tfrac{\\ln x}{x} = \\lim_{x\\to\\infty} \\tfrac{1/x}{1} = 0$'],
        ['Con rⁿ: si |r| < 1, cada término es una fracción del anterior y se encoge hacia 0.', { s2: 0, s3: 1 }, '$|r| < 1 \\Rightarrow r^n \\to 0$'],
        ['Si r = 1 se queda en 1; si r > 1 crece sin tope; si r ≤ −1 salta sin acercarse.', { r: 1.25 }, '$r^n$ converge solo si $-1 < r \\le 1$'],
      ], 'Se divide por la potencia mayor; L’Hôpital se usa con $f(x)$, nunca con $a_n$; y $r^n \\to 0$ si $|r| < 1$.'),
      xpHaz('dibujo', 'Arrastra la línea al límite de $a_n = \\tfrac{5n^2 - 2}{n^2 + 4n}$.', {
        dib: (v, K) => INTK.ejes(K, P3d, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' }) + pts(K, P3d, a3d, 1, 12) + fila(K, P3d, v.L, 'lo gr d') + K.t(8, 16, 'aₙ = (5n² − 2)/(n² + 4n)', 's ta', 'start'),
        v: { L: 1 }, metas: { L: 5 }, alto: 232,
        manijas: [{ k: 'L', min: 0, max: 8, paso: 0.5, rot: () => 'L', en: v => [P3d.X(12.2), P3d.Y(v.L)], de: (x, y) => P3d.y(y) }],
        lee: v => `Tu nivel: $L = ${v.L}$`,
        dice: v => (v.L === 5 ? 'Eso: al dividir por n² queda (5 − 2/n²)/(1 + 4/n) → 5.' : 'Los primeros puntos engañan: divide arriba y abajo por n² y mira qué queda.') },
        '$\\tfrac{5 - 2/n^2}{1 + 4/n} \\to \\tfrac{5}{1} = 5$, aunque $a_{12}$ apenas va en $3.7$: la sucesión sube despacio.')],
    ['Saltar y apretar',
      xpMira('dibujo', 'Estar acotada **no** basta para converger; pero una sucesión **atrapada** entre dos que van al mismo límite, sí converge.', { dib: aprieta, v: { o1: 1, o2: 0, o3: 0, env: 0, o4: 0, b4: 0 }, alto: 232 }, [
        ['aₙ = (−1)ⁿ salta entre −1 y 1 para siempre. Está acotada, pero no se acerca a ningún número.', {}, '$(-1)^n$ diverge'],
        ['Con (−1)ⁿ·n/(n + 1), los pares se acercan a 1 y los impares a −1. Dos destinos: diverge.', { o1: 0, o2: 1 }],
        ['(−1)ⁿ/n también salta, pero entre −1/n y 1/n, que se cierran sobre 0.', { o2: 0, o3: 1, env: 1 }],
        ['Si bₙ ≤ aₙ ≤ cₙ y las dos cotas van a L, aₙ queda atrapada: también va a L.', {}, '$-\\tfrac{1}{n} \\le \\tfrac{(-1)^n}{n} \\le \\tfrac{1}{n} \\Rightarrow \\tfrac{(-1)^n}{n} \\to 0$'],
        ['2ⁿ/n! = (2/1)(2/2)(2/3)…(2/n): cada factor después del segundo es menor que 1.', { o3: 0, env: 0, o4: 1 }],
        ['Queda 0 < 2ⁿ/n! ≤ 2 · 1 · (2/n) = 4/n, que va a 0. Por compresión, 2ⁿ/n! → 0.', { b4: 1 }, '$0 < \\tfrac{2^n}{n!} \\le \\tfrac{4}{n} \\to 0$'],
      ], 'Oscilar acotada no es converger; si $b_n \\le a_n \\le c_n$ y $b_n, c_n \\to L$, entonces $a_n \\to L$.'),
      xpHaz('dibujo', 'Para $a_n = \\tfrac{\\operatorname{sen} n}{n^2}$, arrastra **c** para que las curvas $\\pm\\tfrac{c}{n^2}$ sean las que salen de $-1 \\le \\operatorname{sen} n \\le 1$.', {
        dib: (v, K) => INTK.ejes(K, P4b, { dx: 2, dy: 1, etx: 'n', ety: 'aₙ' }) + INTK.curva(K, P4b, x => v.c / (x * x), 'lg gr', 0.9, 12.6) + INTK.curva(K, P4b, x => -v.c / (x * x), 'lg gr', 0.9, 12.6)
          + pts(K, P4b, a4b, 1, 12, n => (Math.abs(a4b(n)) > v.c / (n * n) + 1e-12 ? 'ff' : 'fA')) + K.t(8, 16, 'aₙ = sen n / n²', 's ta', 'start'),
        v: { c: 3 }, metas: { c: 1 }, alto: 236,
        manijas: [{ k: 'c', min: 0, max: 3, paso: 0.5, rot: () => 'c', en: v => [P4b.X(1), P4b.Y(v.c)], de: (x, y) => P4b.y(y) }],
        lee: v => `$-\\tfrac{${v.c}}{n^2} \\le a_n \\le \\tfrac{${v.c}}{n^2}$`,
        dice: v => (v.c === 1 ? 'Eso: −1/n² ≤ sen n/n² ≤ 1/n², y las dos cotas van a 0.' : v.c < 1 ? 'Algún término se escapa de las curvas.' : 'Encierra, pero no es la cota que sale de dividir −1 ≤ sen n ≤ 1 por n².') },
        'Dividiendo por $n^2$: $|a_n| \\le \\tfrac{1}{n^2}$, y $\\tfrac{1}{n^2} \\to 0$; por compresión, $a_n \\to 0$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un estanque recibe agua nueva cada día y su sal queda en $c_n = 10 + 40 \\cdot 0.8^n$ mg/L. Arrastra la línea al nivel al que se acerca.', {
        dib: (v, K) => INTK.ejes(K, P5, { dx: 2, dy: 10, etx: 'día', ety: 'mg/L' }) + pts(K, P5, sal, 1, 12) + fila(K, P5, v.L, 'lo gr d') + K.t(8, 16, 'cₙ = 10 + 40 · 0.8ⁿ', 's ta', 'start'),
        v: { L: 50 }, metas: { L: 10 }, alto: 236,
        manijas: [{ k: 'L', min: 0, max: 50, paso: 2, rot: () => 'L', en: v => [P5.X(12.2), P5.Y(v.L)], de: (x, y) => P5.y(y) }],
        lee: v => `Tu nivel: $${v.L}$ mg/L`,
        dice: v => (v.L === 10 ? 'Eso: 0.8ⁿ → 0, así que cₙ → 10 + 40 · 0 = 10.' : 'Los primeros días engañan: mira qué le pasa a 0.8ⁿ cuando n crece.') },
        'Como $|0.8| < 1$, $0.8^n \\to 0$ y $c_n \\to 10$ mg/L: la sal del agua que entra.')],
  ], 'Converge si sus puntos acaban en cualquier banda alrededor del límite; se calcula con reglas, con $f(x)$, con $r^n$ o atrapándola.');
}
