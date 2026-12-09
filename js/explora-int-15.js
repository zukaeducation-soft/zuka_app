// Cálculo Integral · explicación de int-15 «Intervalos infinitos» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// un área sin final se corta en t y se deja crecer; si se estabiliza, converge. Luego la regla de 1/xᵖ, toda la recta partida en
// dos colas, las exponenciales (densidades) y la energía para escapar. Los ejemplos no son los de los ejercicios.
{
  const nm = (v, d = 2) => INTK.num(v, d);
  const tx = v => String(Math.round(v * 1000) / 1000);
  const Ap = (p, t) => (Math.abs(p - 1) < 1e-9 ? Math.log(t) : (t ** (1 - p) - 1) / (1 - p));

  // 1 · un área que no termina: 1/x² desde 1, cortada en t; abajo la función área A(t) = 1 − 1/t
  const A1 = INTK.plano({ x0: 0, x1: 11, y0: 0, y1: 1.15 }, { x: 34, y: 24, w: 280, h: 120 });
  const G1 = INTK.plano({ x0: 0, x1: 11, y0: 0, y1: 1.3 }, { x: 34, y: 170, w: 280, h: 62 });
  const f1 = x => 1 / (x * x), g1 = t => 1 - 1 / t;
  const corta = (v, K) => INTK.ejes(K, A1, { dx: 1, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, A1, f1, 1, v.t, 'fa') + INTK.curva(K, A1, f1, 'la gr', 1, 11)
    + K.l(A1.X(v.t), A1.Y(0), A1.X(v.t), A1.Y(f1(v.t)) - 12, 'lo gr') + K.t(A1.X(v.t), A1.Y(f1(v.t)) - 16, `t = ${nm(v.t, 1)}`, 's to')
    + K.t(332, 14, `área de 1 a t = ${nm(g1(v.t))}`, 's ta', 'end') + K.t(8, 14, 'f(x) = 1/x²', 's tm', 'start')
    + K.f(v.col, INTK.ejes(K, G1, { dx: 2, dy: 1, etx: 't', ety: 'A(t)' }) + INTK.curva(K, G1, g1, 'lf gr', 1, v.t)
      + K.f(v.lim, K.l(G1.X(0), G1.Y(1), G1.X(11), G1.Y(1), 'lo d') + K.t(G1.X(11), G1.Y(1) - 5, 'límite 1', 's to', 'end')));
  const PH1 = INTK.plano({ x0: 0, x1: 11, y0: 0, y1: 1.15 }, { x: 34, y: 28, w: 280, h: 160 });

  // 2 · converge o diverge: 1/xᵖ con su función área
  const A2 = INTK.plano({ x0: 0, x1: 10, y0: 0, y1: 1.15 }, { x: 34, y: 24, w: 280, h: 104 });
  const G2 = INTK.plano({ x0: 0, x1: 10, y0: 0, y1: 2.6 }, { x: 34, y: 150, w: 280, h: 82 });
  const potencia = (v, K) => {
    const f = x => x ** -v.p, a = Ap(v.p, v.t);
    return INTK.ejes(K, A2, { dx: 1, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, A2, f, 1, v.t, 'fa') + INTK.curva(K, A2, f, 'la gr', 1, 10)
      + K.t(8, 14, `f(x) = 1/xᵖ con p = ${nm(v.p, 1)}`, 's ta', 'start') + K.t(332, 14, `área de 1 a ${nm(v.t, 1)} = ${nm(a)}`, 's tm', 'end')
      + INTK.ejes(K, G2, { dx: 2, dy: 1, etx: 't', ety: 'A(t)' }) + INTK.curva(K, G2, t => Ap(v.p, t), 'lf gr', 1, v.t)
      + K.f(v.regla, K.l(G2.X(0), G2.Y(0.5), G2.X(10), G2.Y(0.5), 'lo d') + K.t(G2.X(10), G2.Y(0.5) - 5, '1/(p − 1) = 0.5', 's to', 'end'));
  };
  const PH2 = INTK.plano({ x0: 0, x1: 10, y0: 0, y1: 1.15 }, { x: 34, y: 28, w: 280, h: 150 });

  // 3 · toda la recta: la campana 1/(1 + x²) y la impar x/4
  const A3 = INTK.plano({ x0: -6, x1: 6, y0: -1.7, y1: 1.7 }, { x: 34, y: 26, w: 280, h: 190 });
  const colas = (v, K) => {
    const f = x => (1 - v.imp) / (1 + x * x) + v.imp * x / 4;
    return INTK.ejes(K, A3, { dx: 2, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, A3, f, -v.a, 0, 'fg') + INTK.area(K, A3, f, 0, v.b, 'fa') + INTK.curva(K, A3, f)
      + K.t(8, 14, v.imp > 0.5 ? 'f(x) = x/4' : 'f(x) = 1/(1 + x²)', 's ta', 'start')
      + K.t(A3.X(-3), A3.Y(-1.4), 'cola izquierda', 's tg') + K.t(A3.X(3), A3.Y(-1.4), 'cola derecha', 's ta');
  };
  const PH3 = INTK.plano({ x0: -6, x1: 6, y0: 0, y1: 1.2 }, { x: 34, y: 30, w: 280, h: 140 });

  // 4 · exponenciales: c·e^(−kx) desde 0
  const A4 = INTK.plano({ x0: 0, x1: 6, y0: 0, y1: 4.4 }, { x: 34, y: 26, w: 280, h: 190 });
  const expo = (v, K) => {
    const f = x => v.c * Math.exp(-v.k * x), a = v.c / v.k * (1 - Math.exp(-v.k * v.t));
    return INTK.ejes(K, A4, { dx: 1, dy: 1, etx: 'x', ety: '' }) + INTK.area(K, A4, f, 0, v.t, 'fa') + INTK.curva(K, A4, f)
      + K.l(A4.X(v.t), A4.Y(0), A4.X(v.t), A4.Y(Math.min(4.4, f(v.t))) - 10, 'lo gr')
      + K.t(332, 14, `área de 0 a ${nm(v.t, 1)} = ${nm(a)}`, 's ta', 'end') + K.t(8, 14, `f(x) = ${nm(v.c, 1)} · e^(−${nm(v.k, 1)}x)`, 's tm', 'start')
      + K.f(v.uno, K.t(A4.X(3), A4.Y(2.4), 'área total = 1', 's to'));
  };
  const PH4 = INTK.plano({ x0: 0, x1: 6, y0: 0, y1: 1.1 }, { x: 34, y: 30, w: 280, h: 150 });

  // Problema: la energía para escapar de una luna
  const P5 = INTK.plano({ x0: 0, x1: 14, y0: 0, y1: 3.1 }, { x: 34, y: 30, w: 280, h: 150 });
  const f5 = r => 24 / (r * r), tope5 = E => (E >= 8 ? Infinity : 24 / (8 - E));
  const escapa = (v, K) => {
    const h = tope5(v.E), hasta = Math.min(h, 14);
    return INTK.ejes(K, P5, { dx: 2, dy: 1, etx: 'r', ety: 'F(r)' }) + INTK.area(K, P5, f5, 3, hasta, 'fa') + INTK.curva(K, P5, f5, 'la gr', 3, 14)
      + K.t(8, 14, 'F(r) = 24/r², desde la superficie r = 3', 's tm', 'start')
      + K.t(332, 200, h === Infinity ? 'el cohete escapa' : `sube hasta r = ${nm(h, 1)} y cae`, 's ta', 'end');
  };

  xpLec('int-15', [
    ['Un área que no termina',
      xpMira('dibujo', 'Un área que sigue **sin fin** puede valer un número. Se corta en $t$ y se deja crecer $t$.', { dib: corta, v: { t: 1.5, col: 0, lim: 0 }, alto: 244 }, [
        ['Bajo 1/x², desde x = 1, el área sigue hacia la derecha sin fin. ¿Puede valer un número?', { t: 1.5 }],
        ['El truco: cortar en t. De 1 a t sí sabemos calcular: con t = 2 el área es 0.5.', { t: 2 }, '$\\int_1^t \\tfrac{dx}{x^2} = 1 - \\tfrac{1}{t}$'],
        ['Con t = 5 el área es 0.8; con t = 10, ya 0.9. Crece, pero cada vez menos.', { t: 10 }, '$1 - \\tfrac15 = 0.8,\\quad 1 - \\tfrac{1}{10} = 0.9$'],
        ['Abajo va la función área A(t). Sube, pero se acerca a 1 y nunca lo pasa.', { col: 1 }],
        ['Ese límite es el valor del área sin fin: la integral converge y vale 1.', { lim: 1 }, '$\\int_1^{\\infty} \\tfrac{dx}{x^2} = \\lim_{t\\to\\infty}\\left(1 - \\tfrac1t\\right) = 1$'],
        ['Si el límite no existe o es infinito, decimos que la integral diverge.', { t: 6 }],
      ], 'La integral impropia $\\int_a^{\\infty} f$ es $\\lim_{t\\to\\infty}\\int_a^t f$: converge si el límite es un número.'),
      xpHaz('dibujo', 'Bajo $\\tfrac{1}{x^2}$, cuya área total desde 1 es 1, arrastra **t** hasta que lo pintado sea **0.75** del total.', {
        dib: (v, K) => INTK.ejes(K, PH1, { dx: 1, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, PH1, f1, 1, v.t, 'fa') + INTK.curva(K, PH1, f1, 'la gr', 1, 11) + K.t(8, 14, 'meta: lo pintado = 0.75', 's ta', 'start'),
        v: { t: 2 }, metas: { t: 4 }, alto: 214,
        manijas: [{ k: 't', min: 1.5, max: 10, paso: 0.5, rot: () => 't', en: v => [PH1.X(v.t), PH1.Y(0)], de: x => PH1.x(x) }],
        lee: v => `$\\int_1^{${v.t}} \\tfrac{dx}{x^2} = 1 - \\tfrac{1}{${v.t}} = ${tx(g1(v.t))}$`,
        dice: v => (v.t === 4 ? 'Justo: 1 − 1/4 = 0.75. Falta 1/4, la cola de 4 a ∞.' : `Lo pintado es ${nm(g1(v.t))}; la meta es 0.75.`) },
        'De 1 a $t$ el área es $1 - \\tfrac1t$, que vale 0.75 en $t = 4$; la cola de 4 a $\\infty$ vale $\\tfrac14$.')],
    ['Converge o diverge',
      xpMira('dibujo', 'Dos curvas que bajan a 0 pueden tener áreas **muy distintas**.', { dib: potencia, v: { p: 1, t: 2, regla: 0 }, alto: 244 }, [
        ['Cambiemos a 1/x. También baja a 0, y se parece mucho a 1/x².', { p: 1, t: 2 }],
        ['Pero su área de 1 a t es ln t: con t = 10 ya va en 2.3, y sigue subiendo.', { t: 10 }, '$\\int_1^t \\tfrac{dx}{x} = \\ln t$'],
        ['ln t crece despacio, pero sin tope. El límite es infinito: la integral diverge.', { t: 10 }, '$\\lim_{t\\to\\infty}\\ln t = \\infty$'],
        ['Con 1/xᵖ y p > 1, el exponente 1 − p es negativo: ese término se va a 0.', { p: 3, t: 2 }, '$\\int_1^t \\tfrac{dx}{x^p} = \\tfrac{1 - t^{1-p}}{p - 1}$'],
        ['Con p = 3 el área se estabiliza en 0.5. Con p ≤ 1 nunca se estabiliza.', { t: 10, regla: 1 }, '$\\int_1^{\\infty} \\tfrac{dx}{x^p} = \\tfrac{1}{p - 1}$ si $p > 1$'],
        ['Moraleja: que la curva baje a 0 no basta. Importa qué tan rápido baja.', { p: 2 }],
      ], '$\\int_1^{\\infty} \\tfrac{dx}{x^p}$ converge si y solo si $p > 1$, y vale $\\tfrac{1}{p - 1}$. Que $f \\to 0$ no basta.'),
      xpHaz('dibujo', 'Elige $p$ para que $\\int_1^{\\infty} \\tfrac{dx}{x^p}$ valga $\\tfrac{1}{3}$.', {
        dib: (v, K) => INTK.ejes(K, PH2, { dx: 1, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, PH2, x => x ** -v.p, 1, 10, 'fa') + INTK.curva(K, PH2, x => x ** -v.p, 'la gr', 1, 10) + K.t(8, 14, `1/xᵖ con p = ${nm(v.p, 1)}`, 's ta', 'start'),
        v: { p: 1 }, metas: { p: 4 }, alto: 200,
        manijas: [{ k: 'p', min: 0.5, max: 5, paso: 0.5, et: 'p, el exponente' }],
        lee: v => (v.p > 1 ? `$\\int_1^{\\infty} x^{-${v.p}}\\,dx = \\tfrac{1}{${v.p} - 1} = ${tx(1 / (v.p - 1))}$` : '$\\int_1^t x^{-p}\\,dx \\to \\infty$: diverge'),
        dice: v => (v.p === 4 ? 'Eso: 1/(4 − 1) = 1/3.' : v.p <= 1 ? 'Con p ≤ 1 el área no tiene tope: diverge.' : `Con p = ${nm(v.p, 1)} el área es ${nm(1 / (v.p - 1))}; la meta es 1/3.`) },
        'Para $p > 1$ el valor es $\\tfrac{1}{p - 1}$; vale $\\tfrac13$ cuando $p - 1 = 3$, es decir $p = 4$.')],
    ['Toda la recta: dos colas',
      xpMira('dibujo', 'Si el área sigue sin fin **hacia los dos lados**, se parte en dos colas.', { dib: colas, v: { a: 2, b: 2, imp: 0 }, alto: 232 }, [
        ['Ahora el área sigue hacia los dos lados. Bajo 1/(1 + x²) se ve como una campana.', { a: 2, b: 2 }],
        ['Se parte en 0 y cada cola se estudia sola. La derecha tiende a π/2.', { b: 6 }, '$\\int_0^t \\tfrac{dx}{1 + x^2} = \\arctan t \\to \\tfrac{\\pi}{2}$'],
        ['La izquierda también da π/2. Las dos convergen, así que el total es π.', { a: 6 }, '$\\int_{-\\infty}^{\\infty} \\tfrac{dx}{1 + x^2} = \\tfrac{\\pi}{2} + \\tfrac{\\pi}{2} = \\pi$'],
        ['Cuidado con f(x) = x/4: de −t a t lo de abajo cancela lo de arriba y siempre da 0.', { imp: 1, a: 4, b: 4 }, '$\\int_{-t}^{t} \\tfrac{x}{4}\\,dx = 0$'],
        ['Pero la cola derecha sola es t²/8, que crece sin tope. Esa cola diverge, y la integral también.', { a: 0, b: 6 }, '$\\int_0^t \\tfrac{x}{4}\\,dx = \\tfrac{t^2}{8} \\to \\infty$'],
        ['Regla: las dos colas deben converger por separado. El límite de −t a t no es la definición.', { a: 6 }],
      ], '$\\int_{-\\infty}^{\\infty} f = \\int_{-\\infty}^0 f + \\int_0^{\\infty} f$, y las dos colas deben converger por separado.'),
      xpHaz('dibujo', 'Sea $f(x) = e^{-|x|}$: cada cola vale 1. Elige el valor de $\\int_{-\\infty}^{\\infty} f(x)\\,dx$.', {
        dib: (v, K) => { const f = x => Math.exp(-Math.abs(x)); return INTK.ejes(K, PH3, { dx: 2, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, PH3, f, -6, 0, 'fg') + INTK.area(K, PH3, f, 0, 6, 'fa') + INTK.curva(K, PH3, f) + K.t(8, 14, 'f(x) = e^(−|x|)', 's ta', 'start'); },
        v: { d: 0 }, metas: { d: 2 }, alto: 190,
        manijas: [{ k: 'd', min: 0, max: 4, paso: 0.5, et: 'tu valor de la integral' }],
        lee: v => `Tu valor: $${v.d}$`,
        dice: v => (v.d === 2 ? 'Eso: 1 por la derecha más 1 por la izquierda.' : v.d === 1 ? 'Esa es una sola cola: falta la otra.' : 'Suma lo que vale cada cola.') },
        'Cada cola converge: $\\int_0^{\\infty} e^{-x}\\,dx = 1$ y la izquierda, por simetría, también. El total es $1 + 1 = 2$.')],
    ['Exponenciales y probabilidad',
      xpMira('dibujo', 'Una exponencial que **decae** deja un área finita.', { dib: expo, v: { k: 1, c: 1, t: 1, uno: 0 }, alto: 232 }, [
        ['Bajo e^(−x), desde 0, pintamos hasta t. Con t = 1 el área es 0.63.', { t: 1 }, '$\\int_0^t e^{-x}\\,dx = 1 - e^{-t}$'],
        ['Con t = 6 ya es casi 1: e^(−t) se va a 0 tan rápido que el área se estabiliza en 1.', { t: 6 }, '$\\int_0^{\\infty} e^{-x}\\,dx = 1$'],
        ['Si la curva cae k veces más rápido, el área se encoge: con e^(−4x) vale 1/4.', { k: 4 }, '$\\int_0^{\\infty} e^{-kx}\\,dx = \\tfrac{1}{k}$'],
        ['Una densidad de probabilidad debe tener área total 1: la probabilidad de que algo pase.', { t: 6 }],
        ['Para que e^(−4x) sea densidad, se multiplica por 4: el 4 compensa el 1/4.', { c: 4, uno: 1 }, '$\\int_0^{\\infty} 4e^{-4x}\\,dx = 1$'],
      ], 'Si $k > 0$, $\\int_0^{\\infty} e^{-kx}\\,dx = \\tfrac{1}{k}$. Una densidad debe tener área total 1.'),
      xpHaz('dibujo', 'Elige $k$ para que el área bajo $e^{-kx}$, de 0 a $\\infty$, sea **0.5**.', {
        dib: (v, K) => { const f = x => Math.exp(-v.k * x); return INTK.ejes(K, PH4, { dx: 1, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, PH4, f, 0, 6, 'fa') + INTK.curva(K, PH4, f) + K.t(8, 14, `e^(−kx) con k = ${nm(v.k, 1)}`, 's ta', 'start'); },
        v: { k: 0.5 }, metas: { k: 2 }, alto: 200,
        manijas: [{ k: 'k', min: 0.5, max: 4, paso: 0.5, et: 'k, la rapidez de la caída' }],
        lee: v => `$\\int_0^{\\infty} e^{-${v.k}x}\\,dx = \\tfrac{1}{${v.k}} = ${tx(1 / v.k)}$`,
        dice: v => (v.k === 2 ? 'Eso: 1/2 = 0.5.' : `Con k = ${nm(v.k, 1)} el área es ${nm(1 / v.k)}; la meta es 0.5.`) },
        'El área es $\\tfrac{1}{k}$; vale 0.5 cuando $k = 2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una luna frena a un cohete con $F(r) = \\tfrac{24}{r^2}$ desde $r = 3$. Para escapar paga el área bajo $F$ hasta el infinito. Elige la energía **mínima**.', {
        dib: escapa, v: { E: 0 }, metas: { E: 8 }, alto: 210,
        manijas: [{ k: 'E', min: 0, max: 12, paso: 1, et: 'energía del lanzamiento' }],
        lee: v => `Gasta de 3 a $s$: $\\int_3^{s} \\tfrac{24}{r^2}\\,dr = 8 - \\tfrac{24}{s}$; tu energía: $${v.E}$`,
        dice: v => (v.E === 8 ? 'Justo: 24/3 = 8 alcanza para toda la cola.' : v.E < 8 ? `Con ${v.E} sube hasta r = ${nm(tope5(v.E), 1)} y cae.` : 'Escapa, pero sobra energía: busca la mínima.') },
        '$\\int_3^{\\infty} \\tfrac{24}{r^2}\\,dr = \\lim_{s\\to\\infty}\\left(8 - \\tfrac{24}{s}\\right) = 8$: con 8 unidades el cohete escapa justo.')],
  ], 'Un área sin fin es un límite: converge si se estabiliza, como bajo $\\tfrac{1}{x^p}$ con $p > 1$; cada cola, por separado.');
}
