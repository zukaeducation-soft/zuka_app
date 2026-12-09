// Cálculo Integral · explicación de int-36 «Radio e intervalo de convergencia» (spec 2026-12-07-curso-calculo-integral). Intuición
// primero: una serie de potencias es un polinomio que no termina, y sus sumas parciales se pegan a una curva solo cerca del centro;
// la razón da L = |x − a|/R y de ahí el radio; los casos R = 0 y R = ∞; en los extremos la razón da 1 y se revisan aparte. Los
// ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const tx = (v, d = 3) => String(Math.round(v * 10 ** d) / 10 ** d);
  const recta = (lo, hi, x0 = 24, x1 = 316) => ({ lo, hi, X: v => x0 + (v - lo) / (hi - lo) * (x1 - x0), x: px => lo + (px - x0) / (x1 - x0) * (hi - lo) });
  const eje = (K, L, y, d = 1) => {
    let h = K.l(L.X(L.lo), y, L.X(L.hi), y, 'lm');
    for (let v = Math.ceil(L.lo / d - 1e-9) * d; v <= L.hi + 1e-9; v += d) h += K.l(L.X(v), y - 4, L.X(v), y + 4, 'lm') + K.t(L.X(v), y + 17, nm(v), 's tm');
    return h;
  };
  // Franja de a − R a a + R con sus extremos «(» o «[».
  const franja = (K, L, y, a, R, cls = 'fa', ci = false, cd = false) => {
    if (R === 0) return K.c(L.X(a), y, 6, cls);
    if (!Number.isFinite(R)) return K.r(L.X(L.lo), y - 6, L.X(L.hi) - L.X(L.lo), 12, cls, 3) + K.t(L.X(L.lo) - 2, y + 5, '←', 's ta', 'end') + K.t(L.X(L.hi) + 2, y + 5, '→', 's ta', 'start');
    const i = L.X(Math.max(L.lo, a - R)), d = L.X(Math.min(L.hi, a + R));
    return K.r(i, y - 6, d - i, 12, cls, 3) + K.t(i, y + 6, ci ? '[' : '(', 'ta') + K.t(d, y + 6, cd ? ']' : ')', 'ta');
  };

  // 1 · un polinomio que no termina: Σ xⁿ y sus sumas parciales
  const P1 = INTK.plano({ x0: -1.6, x1: 1.6, y0: -1.5, y1: 6 }, { x: 34, y: 30, w: 280, h: 190 });
  const S = n => x => { let s = 0; for (let k = 0; k <= n; k++) s += x ** k; return s; };
  const poli = (v, K) => {
    let h = K.f(v.ab, K.r(P1.X(-1), P1.Y(P1.y1), P1.X(1) - P1.X(-1), P1.Y(P1.y0) - P1.Y(P1.y1), 'fn', 0)) + INTK.ejes(K, P1, { dx: 0.5, dy: 1 });
    for (const n of [1, 2, 4, 8]) if (v.N >= n - 0.01) h += INTK.curva(K, P1, S(n), n === 8 ? 'la gr' : 'la');
    h += K.f(v.lim, INTK.curva(K, P1, x => 1 / (1 - x), 'lo gr', P1.x0, 0.98));
    h += K.t(8, 18, `Sₙ(x) = 1 + x + x² + … + xⁿ${v.N >= 1 ? `   (hasta n = ${Math.round(v.N)})` : ''}`, 's ta', 'start');
    h += K.f(v.ab, K.t(P1.X(-0.5), P1.Y(4.2), 'aquí se pegan', 's tm'));
    return h + K.f(v.c, K.c(P1.X(0), P1.Y(1), 6, 'fo') + K.t(P1.X(0) + 10, P1.Y(1) + 18, 'centro', 's to', 'start'));
  };
  const P1b = INTK.plano({ x0: -1, x1: 1, y0: -0.5, y1: 9 }, { x: 34, y: 30, w: 280, h: 186 });
  const suma = (v, K) => INTK.ejes(K, P1b, { dx: 0.25, dy: 1 }) + INTK.curva(K, P1b, x => 1 / (1 - x), 'la gr', -1, 0.95)
    + K.l(P1b.X(-1), P1b.Y(4), P1b.X(1), P1b.Y(4), 'lo d') + K.t(P1b.X(-1) + 4, P1b.Y(4) - 6, 'suma 4', 's to', 'start')
    + K.l(P1b.X(v.x), P1b.Y(0), P1b.X(v.x), P1b.Y(1 / (1 - v.x)), 'lm d') + K.c(P1b.X(v.x), P1b.Y(1 / (1 - v.x)), 5, 'fa')
    + K.t(332, 18, `suma: ${nm(1 / (1 - v.x))}`, 's ta', 'end');

  // 2 · el radio con la razón: Σ n xⁿ / 2ⁿ
  const L2 = recta(-4.5, 4.5);
  const razon = (v, K) => {
    const Lv = Math.abs(v.x) / 2, G = recta(0, 2, 60, 300);
    let h = K.t(8, 18, 'Σ n xⁿ / 2ⁿ', 'ta', 'start') + eje(K, L2, 76) + K.f(v.band, franja(K, L2, 76, 0, 2, 'fo'))
      + K.c(L2.X(0), 76, 4, 'fo') + K.c(L2.X(v.x), 76, 7, 'fa') + K.t(L2.X(v.x), 56, `x = ${nm(v.x, 1)}`, 's ta');
    h += K.f(v.g, K.t(8, 150, 'L', 's tm', 'start') + K.l(G.X(0), 146, G.X(2), 146, 'lm') + K.r(G.X(0), 140, G.X(Math.min(Lv, 2)) - G.X(0), 12, Lv < 1 ? 'fa' : 'ff', 3)
      + K.l(G.X(1), 132, G.X(1), 160, 'lo gr') + K.t(G.X(1), 178, '1', 's to') + K.t(332, 200, `L = |x|/2 = ${nm(Lv)}: ${Lv < 1 ? 'converge' : Lv > 1 ? 'diverge' : 'no decide'}`, 's ta', 'end'));
    return h;
  };
  const L2b = recta(-5, 4);
  const borde = (v, K) => {
    const R = v.b + 1;
    return K.t(8, 18, 'Σ n²(x + 1)ⁿ / 2ⁿ', 'ta', 'start') + eje(K, L2b, 110) + franja(K, L2b, 110, -1, Math.max(R, 0), 'fa')
      + K.c(L2b.X(-1), 110, 4, 'fo') + K.t(L2b.X(-1), 90, 'centro', 's tm') + K.t(332, 180, `franja de ${nm(-1 - Math.max(R, 0))} a ${nm(v.b)}`, 's ta', 'end');
  };

  // 3 · R = 0 y R = ∞
  const L3 = recta(-4.5, 4.5);
  const casos = (v, K) => {
    let h = K.f(v.r1, K.t(8, 34, 'Σ n! xⁿ', 'ta', 'start') + eje(K, L3, 66)) + K.f(v.p, franja(K, L3, 66, 0, 0, 'fo') + K.t(L3.X(0), 48, 'solo x = 0', 's to'))
      + K.f(v.q1, K.c(L3.X(1), 66, 6, 'ff') + K.c(L3.X(-2), 66, 6, 'ff') + K.t(L3.X(1), 48, 'diverge', 's tf') + K.t(L3.X(-2), 48, 'diverge', 's tf'));
    h += K.f(v.r2, K.t(8, 116, 'Σ xⁿ / n!', 'ta', 'start') + eje(K, L3, 148)) + K.f(v.all, franja(K, L3, 148, 0, Infinity, 'fo') + K.t(L3.X(0), 130, 'toda la recta', 's to'));
    h += K.f(v.x0, K.t(8, 198, 'converge en x₀ = 3', 'ta', 'start') + eje(K, L3, 230) + franja(K, L3, 230, 0, 3, 'fa') + K.c(L3.X(3), 230, 6, 'fo')
      + K.t(L3.X(0), 212, 'converge seguro', 's to'));
    return h;
  };
  const RS = [0, 1 / 4, 1 / 3, 1 / 2, 1, 2, 3, 4, Infinity], RT = ['0', '1/4', '1/3', '1/2', '1', '2', '3', '4', '∞'], RX = k => 52 + k * 30;
  const regla = (v, K) => K.t(8, 18, 'Σ 3ⁿ xⁿ / n!', 'ta', 'start') + eje(K, L3, 90) + franja(K, L3, 90, 0, RS[v.k], 'fa') + K.c(L3.X(0), 90, 4, 'fo')
    + K.l(RX(0), 180, RX(8), 180, 'lm') + RT.map((t, k) => K.l(RX(k), 176, RX(k), 184, 'lm') + K.t(RX(k), 208, t, 's tm')).join('') + K.t(8, 156, 'radio R', 's tm', 'start');

  // 4 · los extremos: tres series con R = 1
  const L4 = recta(-2, 2, 120, 316);
  const FILAS = [['Σ xⁿ', false, false, 'r1'], ['Σ xⁿ/n', true, false, 'r2'], ['Σ xⁿ/n²', true, true, 'r3']];
  const extremos = (v, K) => FILAS.map(([s, ci, cd, k], j) => {
    const y = 48 + j * 66;
    return K.t(8, y + 5, s, 'ta', 'start') + eje(K, L4, y) + K.f(v[k], franja(K, L4, y, 0, 1, 'fo', ci, cd))
      + K.f(v.e, K.c(L4.X(-1), y, 5, 'fo') + K.c(L4.X(1), y, 5, 'fo')) + K.f(v.q, K.t(L4.X(-1), y - 12, '?', 's to') + K.t(L4.X(1), y - 12, '?', 's to'))
      + K.f(v.t, K.t(8, y + 24, ['(−1, 1)', '[−1, 1)', '[−1, 1]'][j], 's to', 'start'));
  }).join('');
  const L4b = recta(-2, 2, 40, 300);
  const SW = [{ k: 'ci', x: 92, et: 'en x = −1' }, { k: 'cd', x: 252, et: 'en x = 1' }];
  const llaves = (v, K) => {
    let h = K.t(8, 18, 'Σ (−1)ⁿ xⁿ / n   (R = 1)', 'ta', 'start') + eje(K, L4b, 62) + franja(K, L4b, 62, 0, 1, 'fa', v.ci === 1, v.cd === 1);
    for (const w of SW) h += K.l(w.x, 140, w.x, 176, 'lm gr') + K.t(w.x, 120, w.et, 's tm') + K.t(w.x + 22, 144, 'entra', 's tm', 'start') + K.t(w.x + 22, 180, 'no entra', 's tm', 'start');
    return h;
  };

  // Problema: el sensor calibrado en 20 °C
  const L5 = recta(10, 30, 30, 310);
  const sensor = (v, K) => K.t(8, 18, 'Σ (T − 20)ⁿ / (n²·5ⁿ)', 'ta', 'start') + eje(K, L5, 110, 5)
    + K.r(L5.X(Math.min(v.a, v.b)), 104, Math.abs(L5.X(v.b) - L5.X(v.a)), 12, 'fa', 3) + K.c(L5.X(20), 110, 4, 'fo') + K.t(L5.X(20), 90, 'calibración', 's tm')
    + K.t(332, 170, `de ${v.a} °C a ${v.b} °C`, 's ta', 'end') + K.t(L5.X(30) + 2, 140, 'T', 's tm', 'start');

  xpLec('int-36', [
    ['Un polinomio que no termina',
      xpMira('dibujo', 'Una **serie de potencias** es un polinomio que nunca termina; sus sumas parciales son polinomios comunes.', { dib: poli, v: { N: 0, lim: 0, ab: 0, c: 0 }, alto: 232 }, [
        ['Una serie de potencias es un polinomio que nunca termina: 1 + x + x² + x³ + …', { N: 1 }, '$\\sum_{n=0}^{\\infty} x^n = 1 + x + x^2 + x^3 + \\cdots$'],
        ['Si la cortamos en xⁿ queda un polinomio común: la suma parcial Sₙ. Aquí van S₁ y S₂.', { N: 2 }],
        ['Con más términos, cerca de 0 los polinomios se pegan a una sola curva: 1/(1 − x).', { N: 8, lim: 1 }, '$\\tfrac{1}{1 - x}$'],
        ['Lejos de 0 se abren como un abanico: ahí la suma no se estabiliza.', { ab: 1 }],
        ['Cada x fija da una serie de números. Esta converge si |x| < 1: es la geométrica de razón x.', { lim: 0 }],
        ['En el centro, x = 0, siempre converge: todos los términos son 0 menos el primero.', { c: 1 }],
      ], 'Una serie de potencias es un polinomio infinito: para cada $x$ converge o no, y en el centro siempre converge.'),
      xpHaz('dibujo', 'Mueve **x** hasta el punto donde la serie $1 + x + x^2 + \\cdots$ suma **4**.', {
        dib: suma, v: { x: 0 }, metas: { x: 0.75 }, alto: 232,
        manijas: [{ k: 'x', min: -0.875, max: 0.875, paso: 0.125, rot: () => 'x', en: v => [P1b.X(v.x), P1b.Y(0)], de: x => P1b.x(x) }],
        lee: v => `$1 + x + x^2 + \\cdots = \\tfrac{1}{1 - x} = ${tx(1 / (1 - v.x))}$`,
        dice: v => (v.x === 0.75 ? 'Eso: 1/(1 − 0.75) = 4.' : 'Mira la altura del punto sobre la curva: debe llegar a la línea de 4.') },
        '$\\sum x^n = \\tfrac{1}{1 - x}$ si $|x| < 1$: con $x = \\tfrac{3}{4}$ suma $4$.')],
    ['El radio con la razón',
      xpMira('dibujo', 'Con $x$ fija se usa la **prueba de la razón**: el límite depende de dónde está $x$.', { dib: razon, v: { x: 1, g: 0, band: 0 }, alto: 214 }, [
        ['¿Para qué x converge Σ n xⁿ/2ⁿ? Fijamos una x y le aplicamos la prueba de la razón.', {}, '$a_n = \\tfrac{n\\,x^n}{2^n}$'],
        ['Se divide un término entre el anterior: queda (n + 1)/n por |x|/2.', { g: 1 }, '$\\left|\\tfrac{a_{n+1}}{a_n}\\right| = \\tfrac{n+1}{n}\\cdot\\tfrac{|x|}{2}$'],
        ['Cuando n crece, (n + 1)/n tiende a 1. El límite es L = |x|/2: depende de dónde está x.', { x: 1.5 }],
        ['Si x se aleja del centro, L crece. En x = 3, L = 1.5: la serie diverge.', { x: 3 }],
        ['La razón pide L < 1, o sea |x| < 2. Ese 2 es el radio de convergencia R.', { x: 1, band: 1 }, '$\\tfrac{|x|}{2} < 1 \\iff |x| < 2 = R$'],
        ['Con centro a, la cuenta da |x − a| < R: un intervalo de a − R a a + R.', { x: -1.5 }, '$|x - a| < R$'],
      ], 'La razón da $L = \\tfrac{|x - a|}{R}$: converge si $|x - a| < R$ y diverge si $|x - a| > R$.'),
      xpHaz('dibujo', 'La serie $\\sum \\tfrac{n^2 (x + 1)^n}{2^n}$ tiene centro $-1$. Arrastra el **borde derecho** de su franja de convergencia.', {
        dib: borde, v: { b: 3 }, metas: { b: 1 }, alto: 200,
        manijas: [{ k: 'b', min: -1, max: 3.5, paso: 0.5, rot: () => 'b', en: v => [L2b.X(v.b), 110], de: x => L2b.x(x) }],
        lee: v => `Borde derecho en $x = ${v.b}$: radio $${v.b + 1}$ desde el centro $-1$`,
        dice: v => (v.b === 1 ? 'Eso: la razón da |x + 1|/2, así que R = 2 y el borde es −1 + 2 = 1.' : v.b === 2 ? 'Ese es R medido desde 0; el centro es −1.' : 'La razón da |x + 1|/2: halla R y súmalo al centro −1.') },
        '$\\tfrac{(n+1)^2}{n^2}\\cdot\\tfrac{|x + 1|}{2} \\to \\tfrac{|x + 1|}{2} < 1$: $R = 2$ y la franja va de $-3$ a $1$.')],
    ['R = 0 y R = ∞',
      xpMira('dibujo', 'El radio puede ser **cero** o **infinito**.', { dib: casos, v: { r1: 0, q1: 0, p: 0, r2: 0, all: 0, x0: 0 }, alto: 262 }, [
        ['Hay series que solo convergen en su centro. Mira Σ n! xⁿ.', { r1: 1 }],
        ['Su razón es (n + 1)·|x|. Para cualquier x ≠ 0 eso crece sin límite: diverge.', { q1: 1 }, '$\\left|\\tfrac{a_{n+1}}{a_n}\\right| = (n+1)|x| \\to \\infty$'],
        ['Solo en x = 0 la serie converge. El intervalo es un punto: R = 0.', { q1: 0, p: 1 }],
        ['En el otro extremo está Σ xⁿ/n!. Su razón es |x|/(n + 1).', { r2: 1 }, '$\\left|\\tfrac{a_{n+1}}{a_n}\\right| = \\tfrac{|x|}{n+1} \\to 0$'],
        ['Eso tiende a 0 para toda x, menor que 1: converge en toda la recta, R = ∞.', { all: 1 }],
        ['Y si una serie converge en un x₀, converge en todo punto más cerca del centro que x₀.', { x0: 1 }],
      ], '$R = 0$: solo el centro. $R = \\infty$: toda la recta. Si converge en $x_0$, converge más cerca del centro.'),
      xpHaz('dibujo', 'Arrastra por la regla el radio de convergencia de $\\sum \\tfrac{3^n x^n}{n!}$.', {
        dib: regla, v: { k: 4 }, metas: { k: 8 }, alto: 222,
        manijas: [{ k: 'k', min: 0, max: 8, paso: 1, rot: v => RT[v.k], en: v => [RX(v.k), 180], de: x => (x - 52) / 30 }],
        lee: v => `Tu radio: $R = ${RT[v.k] === '∞' ? '\\infty' : RT[v.k]}$`,
        dice: v => (v.k === 8 ? 'Eso: la razón 3|x|/(n + 1) tiende a 0 para toda x.' : v.k === 6 ? 'El 3 no es el radio: la razón 3|x|/(n + 1) tiende a 0 sea cual sea x.' : 'Calcula la razón: 3|x|/(n + 1). ¿A qué tiende cuando n crece?') },
        '$\\tfrac{3|x|}{n+1} \\to 0 < 1$ para toda $x$: $R = \\infty$.')],
    ['Los extremos, uno por uno',
      xpMira('dibujo', 'En los **extremos** la razón no decide: cada uno se revisa aparte.', { dib: extremos, v: { e: 0, q: 0, t: 0, r1: 0, r2: 0, r3: 0 }, alto: 214 }, [
        ['En los extremos, |x − a| = R, la razón da exactamente 1: la prueba no decide.', { e: 1 }, '$L = \\tfrac{|x - a|}{R} = 1$'],
        ['Hay que poner cada extremo en la serie y usar otra prueba. Tres series con R = 1:', { e: 0, q: 1 }],
        ['Σ xⁿ: en x = 1 suma 1 + 1 + …; en x = −1 oscila. Ningún extremo entra.', { q: 0, r1: 1 }],
        ['Σ xⁿ/n: en x = 1 es la armónica y diverge; en x = −1 alterna y converge.', { r2: 1 }],
        ['Σ xⁿ/n²: en x = ±1 es una serie p con p = 2. Los dos extremos entran.', { r3: 1 }],
        ['Mismo radio, tres intervalos distintos: los extremos siempre se revisan aparte.', { t: 1 }],
      ], 'En $x = a \\pm R$ la razón no decide: cada extremo se sustituye en la serie y se revisa con otra prueba.'),
      xpHaz('dibujo', 'La serie $\\sum \\tfrac{(-1)^n x^n}{n}$ tiene $R = 1$. Decide con los interruptores si entra cada extremo.', {
        dib: llaves, v: { ci: 0, cd: 0 }, metas: { ci: 0, cd: 1 }, alto: 196,
        manijas: SW.map(s => ({ k: s.k, min: 0, max: 1, paso: 1, en: v => [s.x, v[s.k] ? 140 : 176], de: (x, y) => (y < 158 ? 1 : 0) })),
        lee: v => `Tu intervalo: $${v.ci ? '[' : '('}-1, 1${v.cd ? ']' : ')'}$`,
        dice: v => (v.ci === 0 && v.cd === 1 ? 'Eso: en x = 1 queda Σ (−1)ⁿ/n, que converge; en x = −1, Σ 1/n, que diverge.' : 'Pon cada extremo en la serie: (−1)ⁿ(−1)ⁿ = 1 y (−1)ⁿ·1ⁿ = (−1)ⁿ.') },
        'En $x = 1$ queda $\\sum \\tfrac{(-1)^n}{n}$ (converge) y en $x = -1$, $\\sum \\tfrac{1}{n}$ (diverge): $(-1, 1]$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un sensor se calibra en 20 °C con la serie $\\sum \\tfrac{(T - 20)^n}{n^2\\,5^n}$. Arrastra **a** y **b** a los extremos del rango de $T$ donde converge.', {
        dib: sensor, v: { a: 10, b: 30 }, metas: { a: 15, b: 25 }, alto: 190,
        manijas: ['a', 'b'].map(k => ({ k, min: 10, max: 30, paso: 1, rot: () => k, en: v => [L5.X(v[k]), 110], de: x => L5.x(x) })),
        lee: v => `De $${v.a}$ °C a $${v.b}$ °C`,
        dice: v => (v.a === 15 && v.b === 25 ? 'Eso: R = 5 y en T = 15 y T = 25 queda una serie p con p = 2: entran los dos.' : 'La razón da |T − 20|/5: halla R y mide desde 20 hacia los dos lados.') },
        '$R = 5$ y en los extremos queda $\\sum \\tfrac{(\\pm 1)^n}{n^2}$, que converge: de 15 °C a 25 °C, extremos incluidos.')],
  ], 'Una serie de potencias converge en un intervalo de centro $a$ y radio $R$, que da la razón, y cada extremo se revisa aparte.');
}
