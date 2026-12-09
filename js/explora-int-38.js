// Cálculo Integral · explicación de int-38 «Taylor y Maclaurin» (spec 2026-12-07-curso-calculo-integral). Intuición primero: un
// polinomio que copia el valor, la pendiente, la curvatura… de f en un punto; derivar n veces xⁿ deja n!, de ahí cₙ = f⁽ⁿ⁾(a)/n!;
// el ciclo de derivadas del seno y el coseno; la binomial para cualquier k; y combinar series para límites e integrales. Los
// ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const fa = n => (n <= 1 ? 1 : n * fa(n - 1));
  // Polinomio de Taylor de grado n de eˣ centrado en a.
  const Te = (n, a) => x => { let s = 0; for (let k = 0; k <= n; k++) s += Math.exp(a) * (x - a) ** k / fa(k); return s; };

  // 1 · copiar las derivadas: eˣ y sus polinomios
  const P1 = INTK.plano({ x0: -2.5, x1: 2.5, y0: -1.5, y1: 7 }, { x: 34, y: 30, w: 280, h: 190 });
  const copia = (v, K) => {
    const a = v.a, n = Math.round(v.n);
    let h = INTK.ejes(K, P1, { dx: 1, dy: 2 }) + INTK.curva(K, P1, Math.exp, 'lg gr') + K.t(P1.X(2.4), P1.Y(6.5), 'y = eˣ', 's tg', 'end');
    h += INTK.curva(K, P1, Te(n, a), 'la gr') + K.c(P1.X(a), P1.Y(Math.exp(a)), 5, 'fo');
    h += K.t(8, 18, `T${'₀₁₂₃'[n]}: copia ${['el valor', 'valor y pendiente', 'hasta la curvatura', 'tres derivadas'][n]}`, 's ta', 'start');
    h += K.f(v.d, K.t(8, 38, 'derivar n veces xⁿ deja n!', 's to', 'start'));
    return h + K.f(v.c, K.t(332, 18, a ? 'centro a = 1' : 'centro 0', 's to', 'end'));
  };
  const P1b = INTK.plano({ x0: -2.2, x1: 2.2, y0: -1, y1: 12 }, { x: 34, y: 30, w: 280, h: 160 });

  // 2 · el ciclo del seno
  const P2 = INTK.plano({ x0: -5, x1: 5, y0: -2.4, y1: 2.4 }, { x: 34, y: 92, w: 280, h: 140 });
  const DS = ['sen', 'cos', '−sen', '−cos'], V0 = ['0', '1', '0', '−1'];
  const ps = (n, cos) => x => { let s = 0; for (let k = 0; k < n; k++) { const m = cos ? 2 * k : 2 * k + 1; s += (k % 2 ? -1 : 1) * x ** m / fa(m); } return s; };
  const ciclo = (v, K) => {
    let h = '';
    DS.forEach((d, i) => {
      const x = 52 + i * 76;
      h += K.f(v.ci, K.r(x - 28, 14, 56, 24, 'fn', 6) + K.t(x, 31, d, 's ta') + (i < 3 ? K.ar(x + 30, 26, x + 46, 26, 'lm') : ''))
        + K.f(v.va, K.t(x, 58, `en 0: ${V0[i]}`, `s ${V0[i] === '0' ? 'tm' : 'to'}`));
    });
    h += K.f(v.ci, K.t(332, 31, '↺', 'ta', 'end'));
    h += INTK.ejes(K, P2, { dx: 1, dy: 1 }) + INTK.curva(K, P2, v.cs ? Math.cos : Math.sin, 'lg gr');
    if (v.n >= 1) h += INTK.curva(K, P2, ps(Math.round(v.n), v.cs), 'la gr') + K.t(8, 84, `${Math.round(v.n)} término${v.n >= 1.5 ? 's' : ''}`, 's ta', 'start');
    return h + K.t(332, 84, v.cs ? 'y = cos x' : 'y = sen x', 's tg', 'end');
  };

  // 3 · la binomial con k = −1/2
  const P3 = INTK.plano({ x0: -0.9, x1: 1.6, y0: 0, y1: 3 }, { x: 34, y: 30, w: 280, h: 180 });
  const Cb = (k, n) => { let c = 1; for (let i = 0; i < n; i++) c *= (k - i); return c / fa(n); };
  const Tb = (k, n) => x => { let s = 0; for (let m = 0; m <= n; m++) s += Cb(k, m) * x ** m; return s; };
  const binom = (v, K) => {
    let h = INTK.ejes(K, P3, { dx: 0.5, dy: 1 }) + K.l(P3.X(1), P3.Y(0), P3.X(1), P3.Y(3), 'lm d') + K.l(P3.X(-1), P3.Y(0), P3.X(-1), P3.Y(3), 'lm d');
    h += K.f(v.cu, INTK.curva(K, P3, x => 1 / Math.sqrt(1 + x), 'lg gr', -0.85, 1.6) + K.t(P3.X(-0.6), P3.Y(2.6), 'y = 1/√(1 + x)', 's tg', 'start'));
    if (v.n >= 1) h += INTK.curva(K, P3, Tb(-0.5, Math.round(v.n)), 'la gr') + K.t(332, 18, `${Math.round(v.n) + 1} términos`, 's ta', 'end');
    h += K.f(v.e, INTK.curva(K, P3, x => (1 + x) ** 2, 'lo gr') + K.t(P3.X(0.9), P3.Y(2.8), 'y = (1 + x)²', 's to', 'end'));
    h += K.f(v.fa, K.t(8, 18, 'derivadas en 0: k, k(k − 1), k(k − 1)(k − 2), …', 's to', 'start'));
    return h + K.f(v.r, K.t(P3.X(1), P3.Y(0.2), '|x| < 1', 's to', 'end'));
  };

  // 4 · un límite con series: (eˣ − 1 − x)/x² → 1/2
  const P4 = INTK.plano({ x0: -3, x1: 3, y0: -0.2, y1: 2.2 }, { x: 34, y: 30, w: 280, h: 190 });
  const h4 = x => (Math.abs(x) < 1e-6 ? NaN : (Math.exp(x) - 1 - x) / (x * x));
  const limite = (v, K) => INTK.ejes(K, P4, { dx: 1, dy: 0.5 }) + K.f(v.g, INTK.curva(K, P4, h4, 'la gr', -3, 3) + K.t(8, 18, 'y = (eˣ − 1 − x)/x²', 's ta', 'start'))
    + K.f(v.g, K.c(P4.X(0), P4.Y(0.5), 5, 'fn')) + K.f(v.h, K.l(P4.X(-3), P4.Y(0.5), P4.X(3), P4.Y(0.5), 'lo d'))
    + K.t(332, 18, ['en eˣ: x → x³', '0/0 en x = 0', 'se cancelan 1 y x', 'límite 1/2', 'término a término'][Math.round(v.k)], 's to', 'end');

  // Problema: el carrito de v(t) = sen t / t
  const P5 = INTK.plano({ x0: 0, x1: 1.6, y0: 0, y1: 1.15 }, { x: 34, y: 24, w: 280, h: 110 });
  const XT = d => 34 + (d - 0.8) / 0.3 * 272, YT = 196;
  const carrito = (v, K) => {
    let h = INTK.ejes(K, P5, { dx: 0.5, dy: 0.5, etx: 't', ety: 'v' }) + INTK.area(K, P5, t => (t ? Math.sin(t) / t : 1), 0, 1, 'fn')
      + INTK.curva(K, P5, t => (t ? Math.sin(t) / t : 1), 'la gr') + K.t(332, 20, 'v = sen t / t', 's ta', 'end');
    h += K.l(34, YT, 306, YT, 'lm');
    for (let k = 0; k <= 6; k++) { const d = 0.8 + k * 0.05; h += K.l(XT(d), YT - 4, XT(d), YT + 4, 'lm') + K.t(XT(d), YT + 18, nm(d), 's tm'); }
    return h + K.r(XT(v.d) - 14, YT - 30, 28, 14, 'fa', 3) + K.t(8, 160, `distancia: ${nm(v.d)} m`, 's ta', 'start');
  };

  xpLec('int-38', [
    ['Copiar las derivadas',
      xpMira('dibujo', 'Un polinomio puede **imitar** a una función cerca de un punto si copia su valor, su pendiente, su curvatura…', { dib: copia, v: { n: 0, a: 0, c: 0, d: 0 }, alto: 232 }, [
        ['Queremos un polinomio que imite a eˣ cerca de 0. Primero copiamos su valor: T₀ = 1.', {}],
        ['Luego la pendiente: eˣ sube con pendiente 1 en 0, así que T₁ = 1 + x es la recta tangente.', { n: 1 }],
        ['Después la curvatura: un término con x² dobla la recta y la pega más a la curva.', { n: 2 }],
        ['Derivar n veces cₙxⁿ deja cₙ · n!. Para copiar la derivada n-ésima hay que dividir entre n!.', { d: 1 }, '$c_n = \\tfrac{f^{(n)}(0)}{n!}$'],
        ['En eˣ todas las derivadas valen 1 en 0: cada coeficiente es 1/n!.', { n: 3, d: 0 }, '$e^x = 1 + x + \\tfrac{x^2}{2!} + \\tfrac{x^3}{3!} + \\cdots$'],
        ['Con otro centro a se copia todo en a: derivadas en a y potencias de (x − a).', { a: 1, c: 1 }, '$f(x) = \\sum \\tfrac{f^{(n)}(a)}{n!}(x - a)^n$'],
      ], 'La serie de Taylor de $f$ en $a$ es $\\sum \\tfrac{f^{(n)}(a)}{n!}(x - a)^n$; con $a = 0$ se llama de Maclaurin.'),
      xpHaz('dibujo', 'Una función cumple $g\'\'(0) = 10$. Arrastra el coeficiente $c_2$ que lleva $x^2$ en su serie de Maclaurin.', {
        dib: (v, K) => INTK.ejes(K, P1b, { dx: 1, dy: 2 }) + INTK.curva(K, P1b, x => v.c * x * x, 'la gr') + K.t(8, 18, `y = ${nm(v.c)}x²`, 's ta', 'start'),
        v: { c: 0 }, metas: { c: 5 }, alto: 240,
        manijas: [{ k: 'c', min: 0, max: 10, paso: 1, et: 'coeficiente de x²' }],
        lee: v => `$c_2 = ${v.c}$`,
        dice: v => (v.c === 5 ? 'Eso: 10 / 2! = 5.' : v.c === 10 ? 'Falta dividir entre 2! = 2.' : 'Divide la segunda derivada entre 2!.') },
        '$c_2 = \\tfrac{g\'\'(0)}{2!} = \\tfrac{10}{2} = 5$: derivar dos veces $5x^2$ da 10.')],
    ['Seno y coseno',
      xpMira('dibujo', 'Las derivadas del seno **dan vueltas**, y eso decide qué potencias van en su serie.', { dib: ciclo, v: { ci: 0, va: 0, n: 0, cs: 0 }, alto: 240 }, [
        ['Al derivar el seno se pasa por cos, −sen y −cos, y se vuelve a sen: un ciclo de cuatro.', { ci: 1 }],
        ['Evaluadas en 0, esas derivadas dan 0, 1, 0, −1, y luego otra vez lo mismo.', { va: 1 }],
        ['Los ceros borran las potencias pares: el seno solo lleva x, x³, x⁵…, con signos alternos.', { n: 1 }, '$\\operatorname{sen} x = x - \\tfrac{x^3}{3!} + \\tfrac{x^5}{5!} - \\cdots$'],
        ['Cada término nuevo pega la suma al seno un poco más lejos del 0.', { n: 4 }],
        ['El coseno empieza el ciclo un paso después: en 0 da 1, 0, −1, 0 y solo lleva pares.', { cs: 1, n: 3 }, '$\\cos x = 1 - \\tfrac{x^2}{2!} + \\tfrac{x^4}{4!} - \\cdots$'],
      ], 'El seno lleva solo potencias impares y el coseno solo pares, con signos alternos y el factorial abajo.'),
      xpHaz('dibujo', 'En la serie del coseno, ¿qué lleva el término $\\tfrac{x^8}{8!}$? Elige $+$, $-$ o $0$ (no va).', {
        dib: (v, K) => K.t(170, 40, '1 − x²/2! + x⁴/4! − x⁶/6! …  x⁸/8!', 's ta') + K.t(170, 80, v.s > 0 ? '+ x⁸/8!' : v.s < 0 ? '− x⁸/8!' : 'sin x⁸', 'ta'),
        v: { s: 0 }, metas: { s: 1 }, alto: 150,
        manijas: [{ k: 's', min: -1, max: 1, paso: 1, et: 'signo del término' }],
        lee: v => `Signo: $${v.s > 0 ? '+' : v.s < 0 ? '-' : '0'}$`,
        dice: v => (v.s === 1 ? 'Eso: la octava derivada del coseno es cos, y en 0 vale 1.' : v.s === 0 ? 'x⁸ es potencia par: en el coseno sí va.' : 'Los signos alternan: x⁴ lleva +, x⁶ −, y x⁸…') },
        'Ocho derivadas son dos vueltas del ciclo: $\\cos^{(8)}(0) = \\cos 0 = 1$, así que el término es $+\\tfrac{x^8}{8!}$.')],
    ['La serie binomial',
      xpMira('dibujo', 'Con Taylor, **(1 + x)ᵏ** tiene serie para cualquier exponente, no solo los enteros.', { dib: binom, v: { n: 0, cu: 0, r: 0, e: 0, fa: 0 }, alto: 232 }, [
        ['Con k entero positivo, (1 + x)ᵏ se desarrolla y se acaba: (1 + x)² = 1 + 2x + x².', { e: 1 }],
        ['Sus derivadas en 0 son k, k(k − 1), k(k − 1)(k − 2)…: cada una baja un factor.', { e: 0, fa: 1 }],
        ['Divididas entre n! dan los coeficientes, y la fórmula sirve para cualquier k.', { cu: 1 }, '$(1 + x)^k = 1 + kx + \\tfrac{k(k-1)}{2!}x^2 + \\tfrac{k(k-1)(k-2)}{3!}x^3 + \\cdots$'],
        ['Con k = −1/2 sale 1 − x/2 + 3x²/8 − 5x³/16 + …, que imita a 1/√(1 + x).', { fa: 0, n: 3 }],
        ['Si k no es entero positivo la serie no se acaba, y converge cuando |x| < 1.', { n: 6, r: 1 }],
      ], 'Para cualquier $k$, $(1 + x)^k = \\sum \\tfrac{k(k-1)\\cdots(k-n+1)}{n!}x^n$ cuando $|x| < 1$.'),
      xpHaz('dibujo', 'Arrastra el coeficiente de $x^2$ en la serie de $(1 + x)^{-2}$.', {
        dib: (v, K) => K.t(170, 40, '(1 + x)⁻² = 1 − 2x + c₂x² + …', 's ta') + K.t(170, 80, `c₂ = ${nm(v.c)}`, 'ta'),
        v: { c: 0 }, metas: { c: 3 }, alto: 150,
        manijas: [{ k: 'c', min: -6, max: 6, paso: 1, et: 'coeficiente de x²' }],
        lee: v => `$c_2 = ${v.c}$`,
        dice: v => (v.c === 3 ? 'Eso: (−2)(−3)/2! = 3.' : v.c === 6 ? 'Eso es k(k − 1): falta dividir entre 2!.' : 'Usa k(k − 1)/2! con k = −2.') },
        '$\\tfrac{k(k-1)}{2!} = \\tfrac{(-2)(-3)}{2} = 3$: $(1 + x)^{-2} = 1 - 2x + 3x^2 - \\cdots$.')],
    ['Combinar series',
      xpMira('dibujo', 'Las series conocidas se **combinan**, y con eso se rompen límites e integrales difíciles.', { dib: limite, v: { g: 0, h: 0, k: 0 }, alto: 232 }, [
        ['Para la serie de e^(x³) no hay que derivar: basta poner x³ donde iba x en la de eˣ.', {}, '$e^{x^3} = 1 + x^3 + \\tfrac{x^6}{2!} + \\cdots$'],
        ['Un límite 0/0 se vuelve fácil. Esta función parece atascada en x = 0.', { g: 1, k: 1 }],
        ['Con la serie, eˣ − 1 − x = x²/2! + x³/3! + …: el 1 y la x se cancelan.', { k: 2 }, '$e^x - 1 - x = \\tfrac{x^2}{2!} + \\tfrac{x^3}{3!} + \\cdots$'],
        ['Al dividir entre x² queda 1/2 + x/6 + …, que tiende a 1/2.', { h: 1, k: 3 }],
        ['Y una integral sin primitiva elemental se hace término a término.', { k: 4 }, '$\\int e^{x^3}dx = C + x + \\tfrac{x^4}{4} + \\tfrac{x^7}{7 \\cdot 2!} + \\cdots$'],
      ], 'Sustituir y multiplicar series conocidas da nuevas series, útiles para límites e integrales.'),
      xpHaz('dibujo', 'Con la serie de $e^{2x}$, arrastra el valor de $\\lim_{x \\to 0} \\tfrac{e^{2x} - 1}{x}$.', {
        dib: (v, K) => K.t(170, 40, 'e²ˣ = 1 + 2x + (2x)²/2! + …', 's ta') + K.t(170, 80, `límite = ${nm(v.L)}`, 'ta'),
        v: { L: 0 }, metas: { L: 2 }, alto: 150,
        manijas: [{ k: 'L', min: 0, max: 4, paso: 0.5, et: 'límite' }],
        lee: v => `$L = ${v.L}$`,
        dice: v => (v.L === 2 ? 'Eso: (2x + 2x² + …)/x = 2 + 2x + … → 2.' : v.L === 1 ? 'Ese es el de eˣ: aquí cada x va multiplicada por 2.' : 'Resta 1, divide entre x y deja que x → 0.') },
        '$\\tfrac{e^{2x} - 1}{x} = \\tfrac{2x + 2x^2 + \\cdots}{x} = 2 + 2x + \\cdots \\to 2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un carrito va a $v(t) = \\tfrac{\\operatorname{sen} t}{t}$ m/s. Con tres términos de su serie, arrastra el carrito a lo que recorre de 0 a 1 s (en centésimas).', {
        dib: carrito, v: { d: 0.8 }, metas: { d: 0.95 }, alto: 224,
        manijas: [{ k: 'd', min: 0.8, max: 1.1, paso: 0.01, rot: () => 'd', en: v => [XT(v.d), YT], de: x => 0.8 + (x - 34) / 272 * 0.3 }],
        lee: v => `$d \\approx ${v.d}$ m`,
        dice: v => (v.d === 0.95 ? 'Eso: 1 − 1/18 + 1/600 ≈ 0.946 m.' : v.d === 1 ? 'Ese es solo el primer término: el de t²/3! resta.' : v.d === 0.94 ? 'Casi: suma también el tercer término, 1/600.' : 'Divide la serie del seno entre t e integra de 0 a 1.') },
        '$\\int_0^1 \\tfrac{\\operatorname{sen} t}{t}\\,dt = 1 - \\tfrac{1}{18} + \\tfrac{1}{600} - \\cdots \\approx 0.946$ m.')],
  ], 'La serie de Taylor copia todas las derivadas en el centro: $c_n = \\tfrac{f^{(n)}(a)}{n!}$; las conocidas se combinan.');
}
