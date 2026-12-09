// Cálculo Integral · explicación de int-37 «Funciones como series» (spec 2026-12-07-curso-calculo-integral). Intuición primero: la
// geométrica 1 + x + x² + … se pega a 1/(1 − x) entre −1 y 1 y es el molde; sustituyendo, multiplicando, derivando e integrando
// término a término salen otras funciones (con su radio y, al integrar, su constante). Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  // Suma parcial de una serie de potencias: coeficiente c(n) por x^(e(n)), de n = 0 a N − 1.
  const parcial = (c, e, N) => x => { let s = 0; for (let n = 0; n < N; n++) s += c(n) * x ** e(n); return s; };

  // 1 · el molde: 1/(1 − x) y sus sumas parciales
  const P1 = INTK.plano({ x0: -1.8, x1: 1.6, y0: -2.5, y1: 6 }, { x: 34, y: 30, w: 280, h: 190 });
  const molde = (v, K) => {
    let h = K.f(v.band, K.r(P1.X(-1), P1.Y(P1.y1), P1.X(1) - P1.X(-1), P1.Y(P1.y0) - P1.Y(P1.y1), 'fn', 0))
      + INTK.ejes(K, P1, { dx: 1, dy: 2 }) + INTK.curva(K, P1, x => 1 / (1 - x), 'la gr') + K.t(P1.X(0.55), P1.Y(5.6), 'y = 1/(1 − x)', 's ta', 'end');
    if (v.n > 0) h += INTK.curva(K, P1, parcial(() => 1, n => n, Math.round(v.n)), 'lg gr') + K.t(332, 18, `${Math.round(v.n)} términos`, 's tg', 'end');
    h += K.f(v.band, K.t(P1.X(0), P1.Y(P1.y0) + 14, 'aquí sirve: −1 < x < 1', 's to'));
    return h;
  };
  const P1b = { x: 40, y: 40, w: 90, h: 170 };
  const pila = (v, K) => {
    const Y = 2, sc = P1b.h / Y, by = P1b.y + P1b.h;
    let h = K.l(P1b.x, by, P1b.x + P1b.w, by, 'lm') + K.l(P1b.x, by, P1b.x, P1b.y, 'lm') + K.l(P1b.x, by - 1.25 * sc, P1b.x + P1b.w + 10, by - 1.25 * sc, 'lo d')
      + K.t(P1b.x + P1b.w + 12, by - 1.25 * sc + 4, 'meta 1.25', 's to', 'start') + K.t(P1b.x - 6, by - sc + 4, '1', 's tm', 'end');
    let s = 0;
    for (let n = 0; n < 8; n++) { const t = v.x ** n; h += K.r(P1b.x + 12, by - (s + t) * sc, P1b.w - 24, t * sc, n % 2 ? 'fg' : 'fa', 0); s += t; }
    h += K.t(P1b.x + P1b.w / 2, 26, '1 + x + … + x⁷', 's tm');
    for (let n = 0; n < 8; n++) h += K.r(196 + n * 16, 170 - 100 * v.x ** n, 12, 100 * v.x ** n, 'fa', 0) + K.t(202 + n * 16, 184, String(n), 's tm');
    return h + K.t(256, 60, 'términos xⁿ', 's tm') + K.l(192, 170, 326, 170, 'lm');
  };

  // 2 · sustituir: 1/(1 + x²) = Σ (−1)ⁿ x²ⁿ
  const P2 = INTK.plano({ x0: -2.2, x1: 2.2, y0: -0.8, y1: 1.6 }, { x: 34, y: 30, w: 280, h: 190 });
  const sustituye = (v, K) => {
    let h = K.f(v.band, K.r(P2.X(-1), P2.Y(P2.y1), P2.X(1) - P2.X(-1), P2.Y(P2.y0) - P2.Y(P2.y1), 'fn', 0))
      + INTK.ejes(K, P2, { dx: 1, dy: 0.5 }) + INTK.curva(K, P2, x => 1 / (1 + x * x), 'la gr') + K.t(8, 18, 'y = 1/(1 + x²)', 's ta', 'start');
    if (v.n > 0) h += INTK.curva(K, P2, parcial(n => (-1) ** n, n => 2 * n, Math.round(v.n)), 'lg gr');
    h += K.f(v.u, K.t(332, 18, 'u = −x²', 's to', 'end'));
    h += K.f(v.mul, INTK.curva(K, P2, x => x / (1 + x * x), 'lo gr') + K.t(332, 36, 'y = x/(1 + x²)', 's to', 'end'));
    return h;
  };
  const P2b = INTK.plano({ x0: -4.5, x1: 4.5, y0: -0.6, y1: 1.4 }, { x: 34, y: 30, w: 280, h: 170 });

  // 3 · derivar término a término: las fichas del molde bajan
  const P3 = INTK.plano({ x0: -0.95, x1: 0.95, y0: -0.3, y1: 9 }, { x: 34, y: 112, w: 280, h: 100 });
  const deriva = (v, K) => {
    const arr = ['1', 'x', 'x²', 'x³', 'x⁴'], aba = ['0', '1', '2x', '3x²', '4x³'];
    let h = '';
    arr.forEach((s, i) => { h += K.r(26 + i * 62, 14, 50, 24, 'fn', 6) + K.t(51 + i * 62, 31, s, 's ta'); });
    h += K.f(v.d, arr.map((_, i) => K.l(51 + i * 62, 42, 51 + i * 62, 58, 'lm') + K.r(26 + i * 62, 62, 50, 24, i === 0 && v.cero ? 'ff' : 'fn', 6) + K.t(51 + i * 62, 79, aba[i], `s ${i === 0 && v.cero ? 'tf' : 'tg'}`)).join(''));
    h += INTK.ejes(K, P3, { dx: 0.5, dy: 4, rotx: x => nm(x) }) + K.f(v.band, K.r(P3.X(-0.95), P3.Y(P3.y1), P3.X(0.95) - P3.X(-0.95), P3.Y(P3.y0) - P3.Y(P3.y1), 'fn', 0));
    h += K.f(v.r, INTK.curva(K, P3, x => 1 / (1 - x) ** 2, 'la gr') + INTK.curva(K, P3, parcial(n => n + 1, n => n, 5), 'lg d') + K.t(332, 108, 'y = 1/(1 − x)²', 's ta', 'end'));
    return h;
  };

  // 4 · integrar término a término: ln(1 + x) y su constante
  const P4 = INTK.plano({ x0: -0.95, x1: 1.6, y0: -2.2, y1: 2.4 }, { x: 34, y: 30, w: 280, h: 190 });
  const lnS = parcial(n => (-1) ** n / (n + 1), n => n + 1, 9);
  const integra = (v, K) => {
    let h = INTK.ejes(K, P4, { dx: 0.5, dy: 1, rotx: x => nm(x) }) + K.t(8, 18, 'C + x − x²/2 + x³/3 − …', 's ta', 'start');
    if (v.fam > 0) for (const C of [-1.5, -0.75, 0.75, 1.5]) h += K.f(v.fam, INTK.curva(K, P4, x => C + lnS(x), 'lm'));
    h += INTK.curva(K, P4, x => v.C + lnS(x), 'lg gr', -0.95, 1);
    h += K.f(v.pt, K.c(P4.X(0), P4.Y(0), 5, 'fo') + K.t(P4.X(0) + 8, P4.Y(0) + 18, 'en x = 0: ln 1 = 0 = C', 's to', 'start'));
    h += K.f(v.ln, INTK.curva(K, P4, x => Math.log(1 + x), 'la gr') + K.t(332, 36, 'y = ln(1 + x)', 's ta', 'end'));
    return h;
  };
  const P4b = INTK.plano({ x0: -0.95, x1: 1.6, y0: -2.2, y1: 3.4 }, { x: 34, y: 30, w: 280, h: 190 });

  // Problema: lanzar una moneda hasta que salga cara
  const P5 = INTK.plano({ x0: 0, x1: 9, y0: 0, y1: 0.6 }, { x: 40, y: 40, w: 190, h: 150 }), CB = { x: 272, y: 30, w: 44, h: 170 };
  const moneda = (v, K) => {
    let h = INTK.ejes(K, P5, { dx: 1, dy: 0.2, etx: 'n', ety: '', roty: y => nm(y) }) + K.t(8, 18, 'términos n/2ⁿ', 's ta', 'start');
    for (let n = 1; n <= 8; n++) { const t = n / 2 ** n; h += K.r(P5.X(n - 0.35), P5.Y(t), P5.X(0.7) - P5.X(0), P5.Y(0) - P5.Y(t), n % 2 ? 'fa' : 'fg', 0); }
    const Y = y => CB.y + CB.h - y / 5 * CB.h;
    h += K.r(CB.x, CB.y, CB.w, CB.h, 'fn', 2) + K.r(CB.x, Y(v.m), CB.w, Y(0) - Y(v.m), 'fk', 0);
    for (let k = 0; k <= 5; k++) h += K.t(CB.x - 4, Y(k) + 4, String(k), 's tm', 'end');
    return h + K.t(CB.x + CB.w / 2, CB.y + CB.h + 18, `promedio: ${nm(v.m, 1)}`, 's tm');
  };

  xpLec('int-37', [
    ['La geométrica como molde',
      xpMira('dibujo', 'Una función con forma de fracción puede escribirse como un **polinomio que no se acaba**.', { dib: molde, v: { n: 0, band: 0 }, alto: 232 }, [
        ['Esta es y = 1/(1 − x). La meta: escribirla como un polinomio sin fin.', {}],
        ['Empezamos con 1 + x: una recta que la toca en x = 0.', { n: 2 }],
        ['Con 1 + x + x² + x³ se pega más. Cada término corrige un poco al anterior.', { n: 4 }],
        ['Con nueve términos casi no se distinguen… pero solo entre −1 y 1.', { n: 9, band: 1 }],
        ['Fuera de esa franja los términos crecen y la suma se dispara: ahí la serie no sirve.', { n: 10 }],
        ['Es la geométrica de razón x. Este es el molde de toda la lección.', {}, '$\\frac{1}{1 - x} = \\sum_{n=0}^{\\infty} x^n, \\quad |x| < 1$'],
      ], 'La geométrica $\\sum x^n$ vale $\\tfrac{1}{1 - x}$ cuando $|x| < 1$: es el molde de las demás series.'),
      xpHaz('dibujo', 'La suma completa $1 + x + x^2 + \\dots$ debe valer **1.25**. Mueve la razón $x$ hasta lograrlo.', {
        dib: pila, v: { x: 0 }, metas: { x: 0.2 }, alto: 250,
        manijas: [{ k: 'x', min: 0, max: 0.9, paso: 0.1, et: 'razón x' }],
        lee: v => `$1 + x + x^2 + \\dots = \\tfrac{1}{1 - ${v.x}} = ${nm(1 / (1 - v.x))}$`,
        dice: v => (v.x === 0.2 ? 'Eso: 1/(1 − 0.2) = 1/0.8 = 1.25.' : 'La suma completa es 1/(1 − x): iguálala a 1.25.') },
        '$\\tfrac{1}{1 - x} = 1.25$ da $1 - x = 0.8$: $x = 0.2$.')],
    ['Sustituir en el molde',
      xpMira('dibujo', 'Si una función se parece a $\\tfrac{1}{1 - u}$, basta **cambiar la x del molde** por esa u.', { dib: sustituye, v: { n: 0, band: 0, u: 0, mul: 0 }, alto: 232 }, [
        ['Ahora y = 1/(1 + x²). Existe para todo x, pero no tiene la forma del molde… todavía.', {}],
        ['Como 1 + x² = 1 − (−x²), queda 1/(1 − u) con u = −x².', { u: 1 }, '$\\frac{1}{1 + x^2} = \\frac{1}{1 - (-x^2)}$'],
        ['En el molde se cambia cada x por −x²: sale 1 − x² + x⁴ − x⁶ + …', { n: 4 }, '$\\sum_{n=0}^{\\infty} (-x^2)^n = \\sum_{n=0}^{\\infty} (-1)^n x^{2n}$'],
        ['La condición también se sustituye: |−x²| < 1, o sea |x| < 1.', { band: 1, n: 8 }],
        ['La curva sigue en todo x, pero la serie solo sirve en la franja. Ojo con eso.', { n: 9 }],
        ['Multiplicar por x corre las potencias: x/(1 + x²) = x − x³ + x⁵ − …, mismo radio.', { mul: 1, n: 0 }, '$\\frac{x}{1 + x^2} = \\sum_{n=0}^{\\infty} (-1)^n x^{2n+1}$'],
      ], 'Se sustituye $u$ en el molde y en la condición $|u| < 1$; multiplicar por $x^m$ corre los exponentes.'),
      xpHaz('dibujo', 'La serie de $\\tfrac{1}{1 + x^2/9}$ sale con $u = -\\tfrac{x^2}{9}$. Arrastra el borde **r** de la franja hasta el radio donde sirve.', {
        dib: (v, K) => K.r(P2b.X(-v.r), P2b.Y(P2b.y1), P2b.X(v.r) - P2b.X(-v.r), P2b.Y(P2b.y0) - P2b.Y(P2b.y1), 'fn', 0) + INTK.ejes(K, P2b, { dx: 1, dy: 0.5 })
          + INTK.curva(K, P2b, x => 1 / (1 + x * x / 9), 'la gr') + K.t(8, 18, 'y = 1/(1 + x²/9)', 's ta', 'start'),
        v: { r: 1 }, metas: { r: 3 }, alto: 236,
        manijas: [{ k: 'r', min: 0.5, max: 4, paso: 0.5, rot: () => 'r', en: v => [P2b.X(v.r), P2b.Y(0)], de: x => P2b.x(x) }],
        lee: v => `$|x| < ${v.r}$`,
        dice: v => (v.r === 3 ? 'Eso: |x²/9| < 1 da x² < 9, o sea |x| < 3.' : v.r === 1 ? 'El 1 es el radio en u. Pide |x²/9| < 1 y despeja x.' : 'Pide |−x²/9| < 1 y despeja x.') },
        '$\\left|-\\tfrac{x^2}{9}\\right| < 1$ da $x^2 < 9$: el radio es 3, no 1.')],
    ['Derivar término a término',
      xpMira('dibujo', 'Dentro de su radio, una serie se **deriva como un polinomio**: cada término por su lado.', { dib: deriva, v: { d: 0, cero: 0, r: 0, band: 0 }, alto: 232 }, [
        ['Arriba, los términos del molde: 1, x, x², x³, x⁴…', {}],
        ['Cada término se deriva solo: el exponente pasa al frente y baja uno.', { d: 1 }, '$\\frac{d}{dx}\\, x^n = n\\,x^{n-1}$'],
        ['El 1 se vuelve 0 y desaparece: la nueva suma empieza en n = 1. Cuidado con el índice.', { cero: 1 }],
        ['Lo que queda es la serie de la derivada: 1/(1 − x)² = 1 + 2x + 3x² + …', { r: 1 }, '$\\frac{1}{(1 - x)^2} = \\sum_{n=1}^{\\infty} n\\,x^{n-1}$'],
        ['El radio no cambia: la nueva serie sirve en el mismo |x| < 1.', { band: 1 }],
      ], 'Derivando término a término: $\\tfrac{1}{(1 - x)^2} = \\sum_{n=1}^{\\infty} n x^{n-1}$, con el mismo radio.'),
      xpHaz('dibujo', 'En $\\tfrac{1}{(1 - x)^2} = \\sum c_n x^n$, ¿cuánto vale el coeficiente $c_9$ de $x^9$? Mueve el valor.', {
        dib: (v, K) => K.r(30, 40, 120, 36, 'fn', 8) + K.t(90, 64, 'x¹⁰ del molde', 's ta') + K.l(150, 58, 196, 58, 'lm') + K.t(173, 50, 'd/dx', 's tm')
          + K.r(196, 40, 120, 36, 'fn', 8) + K.t(256, 64, `${v.c}·x⁹`, 's tg') + K.t(170, 120, `c₉ = ${v.c}`, 'ta'),
        v: { c: 0 }, metas: { c: 10 }, alto: 200,
        manijas: [{ k: 'c', min: 0, max: 12, paso: 1, et: 'coeficiente c₉' }],
        lee: v => `$c_9 = ${v.c}$`,
        dice: v => (v.c === 10 ? 'Eso: x¹⁰ se deriva a 10x⁹.' : v.c === 9 ? 'El x⁹ sale de derivar x¹⁰: baja el 10.' : 'Busca qué término del molde, al derivarlo, deja x⁹.') },
        'El $x^9$ de la derivada viene de $x^{10}$, que baja un 10: $c_9 = 10$.')],
    ['Integrar término a término',
      xpMira('dibujo', 'También se **integra término a término**… pero toda integral trae su constante.', { dib: integra, v: { fam: 0, C: 0.75, pt: 0, ln: 0 }, alto: 232 }, [
        ['Cada xⁿ se integra a xⁿ⁺¹/(n + 1): el exponente sube y se divide entre él.', {}, '$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$'],
        ['Integrando 1/(1 + x) = 1 − x + x² − … sale C + x − x²/2 + …', {}, '$\\int \\frac{dx}{1 + x} = C + \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{n+1}}{n+1}$'],
        ['Esa C no se ve en la serie: hay una curva por cada C, una familia entera.', { fam: 1 }],
        ['Para hallarla se mira x = 0: todos los términos valen 0 y ln(1 + 0) = 0. Entonces C = 0.', { fam: 0, C: 0, pt: 1 }],
        ['Así ln(1 + x) = x − x²/2 + x³/3 − …, con el mismo radio 1.', { ln: 1 }, '$\\ln(1 + x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{n+1}}{n+1}$'],
        ['Igual con 1/(1 + x²): arctan x = x − x³/3 + x⁵/5 − …, con C = arctan 0 = 0.', { pt: 0 }, '$\\arctan x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{2n+1}$'],
      ], 'Integrando término a término sale la serie más una constante, que se halla en $x = 0$; el radio no cambia.'),
      xpHaz('dibujo', 'Una función cumple $g\'(x) = \\tfrac{1}{1 + x}$ y $g(0) = 1.5$. Su serie es $C + x - \\tfrac{x^2}{2} + \\dots$: arrastra la curva hasta la **C** correcta.', {
        dib: (v, K) => INTK.ejes(K, P4b, { dx: 0.5, dy: 1, rotx: x => nm(x) }) + INTK.curva(K, P4b, x => v.C + lnS(x), 'lg gr', -0.95, 1)
          + K.c(P4b.X(0), P4b.Y(1.5), 5, 'fo') + K.t(P4b.X(0) + 8, P4b.Y(1.5) - 8, 'g(0) = 1.5', 's to', 'start'),
        v: { C: 0 }, metas: { C: 1.5 }, alto: 236,
        manijas: [{ k: 'C', min: -2, max: 3, paso: 0.5, rot: () => 'C', en: v => [P4b.X(0), P4b.Y(v.C)], de: (x, y) => P4b.y(y) }],
        lee: v => `$C = ${v.C}$`,
        dice: v => (v.C === 1.5 ? 'Eso: en x = 0 la serie vale C, y g(0) = 1.5.' : v.C === 0 ? 'Sin constante la curva pasa por el origen: olvidaste C.' : 'En x = 0 la serie vale C: ¿cuánto vale g ahí?') },
        'En $x = 0$ todos los términos se anulan y la serie vale $C$; como $g(0) = 1.5$, $C = 1.5$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Se lanza una moneda hasta que sale cara: el promedio de lanzamientos es $\\sum \\tfrac{n}{2^n}$. Usa $\\sum n x^n = \\tfrac{x}{(1 - x)^2}$ y sube la barra hasta ese promedio.', {
        dib: moneda, v: { m: 0 }, metas: { m: 2 }, alto: 236,
        manijas: [{ k: 'm', min: 0, max: 5, paso: 0.5, rot: () => 'm', en: v => [CB.x + CB.w / 2, CB.y + CB.h - v.m / 5 * CB.h], de: (x, y) => (CB.y + CB.h - y) / CB.h * 5 }],
        lee: v => `Tu promedio: $${v.m}$`,
        dice: v => (v.m === 2 ? 'Eso: con x = 1/2, (1/2)/(1/2)² = 2 lanzamientos.' : v.m === 4 ? 'Ese 4 es Σ n xⁿ⁻¹: falta multiplicar por x = 1/2.' : 'Usa x/(1 − x)² con x = 1/2.') },
        'Con $x = \\tfrac{1}{2}$: $\\tfrac{x}{(1 - x)^2} = \\tfrac{1/2}{1/4} = 2$ lanzamientos en promedio.')],
  ], 'El molde $\\tfrac{1}{1 - x} = \\sum x^n$ se sustituye, se multiplica, se deriva y se integra; cuidado con el radio y la constante.');
}
