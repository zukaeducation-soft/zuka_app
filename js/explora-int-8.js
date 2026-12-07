// Cálculo Integral · explicación de int-8 «Evaluar con primitivas y cambio neto» (spec 2026-12-07-curso-calculo-integral).
// Intuición primero: el área bajo f es lo que sube una primitiva; antes de usar la regla se mira la continuidad; |f| se parte en
// sus raíces; y la integral de una razón de cambio es el cambio neto. Los ejemplos no son los de los ejercicios.
{
  // El kit INTK (js/games/int-kit.js) se carga antes en la app; si no está (pruebas de las escenas), una copia mínima.
  const IK = typeof INTK !== 'undefined' ? INTK : (() => {
    const num = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
    const plano = (B, c) => { const ux = c.w / (B.x1 - B.x0), uy = c.h / (B.y1 - B.y0); return { ...B, X: x => c.x + (x - B.x0) * ux, Y: y => c.y + c.h - (y - B.y0) * uy, x: px => B.x0 + (px - c.x) / ux, y: py => B.y0 + (c.y + c.h - py) / uy }; };
    const marcas = (a, b, d) => { const l = []; for (let v = Math.ceil(a / d - 1e-9) * d; v <= b + 1e-9; v += d) l.push(Math.round(v * 100) / 100); return l; };
    const ejes = (K, P, o = {}) => {
      const { dx = 1, dy = 1, etx = 'x', ety = 'y' } = o, ox = Math.min(Math.max(0, P.x0), P.x1), oy = Math.min(Math.max(0, P.y0), P.y1);
      let h = K.l(P.X(P.x0), P.Y(oy), P.X(P.x1), P.Y(oy), 'lm') + K.l(P.X(ox), P.Y(P.y0), P.X(ox), P.Y(P.y1), 'lm');
      for (const v of marcas(P.x0, P.x1, dx)) if (Math.abs(v - ox) > 1e-9) h += K.l(P.X(v), P.Y(oy) - 3, P.X(v), P.Y(oy) + 3, 'lm') + K.t(P.X(v), P.Y(oy) + 14, num(v), 's tm');
      for (const v of marcas(P.y0, P.y1, dy)) if (Math.abs(v - oy) > 1e-9) h += K.l(P.X(ox) - 3, P.Y(v), P.X(ox) + 3, P.Y(v), 'lm') + K.t(P.X(ox) - 6, P.Y(v) + 4, num(v), 's tm', 'end');
      if (etx) h += K.t(P.X(P.x1) + 4, P.Y(oy) - 6, etx, 's tm', 'start');
      if (ety) h += K.t(P.X(ox) + 6, P.Y(P.y1) + 4, ety, 's tm', 'start');
      return h;
    };
    const curva = (K, P, f, cls = 'la gr', a = P.x0, b = P.x1) => {
      const out = []; let cur = [];
      for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120, y = f(x); if (Number.isFinite(y) && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) cur.push([P.X(x), P.Y(y)]); else { if (cur.length > 1) out.push(cur); cur = []; } }
      if (cur.length > 1) out.push(cur);
      return out.map(t => K.pl(t, cls)).join('');
    };
    const rc = (P, y) => Math.min(P.y1, Math.max(P.y0, y));
    const area = (K, P, f, a, b, cls = 'fa', g = () => 0) => {
      if (!(b > a)) return '';
      const up = [], dn = [];
      for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; up.push([P.X(x), P.Y(rc(P, f(x)))]); dn.push([P.X(x), P.Y(rc(P, g(x)))]); }
      return K.p([...up, ...dn.reverse()], cls);
    };
    return { plano, ejes, curva, area, num };
  })();
  const N = (v, d) => IK.num(v, d);
  // Los planos se arman al dibujar (INTK carga con los juegos).
  const pl = (B, c) => { let P = null; return () => P || (P = IK.plano(B, c)); };
  const tn = v => String(Math.round(v * 100) / 100);   // número para TeX
  const fa = x => x * x, Fa = x => x ** 3 / 3;

  // 1 · el área bajo f = x² es lo que sube F = x³/3 (o F + C)
  const P1 = pl({ x0: 0, x1: 3, y0: 0, y1: 10 }, { x: 26, y: 34, w: 124, h: 150 });
  const P1F = pl({ x0: 0, x1: 3, y0: 0, y1: 12 }, { x: 196, y: 34, w: 124, h: 150 });
  const sube = (v, K) => {
    const G = x => Fa(x) + v.C, b = v.b;
    return IK.ejes(K, P1(), { dx: 1, dy: 2, ety: '' }) + IK.area(K, P1(), fa, 0, b, 'fa') + IK.curva(K, P1(), fa, 'la gr') + K.t(26, 20, 'f(x) = x²', 's ta', 'start')
      + K.f(b, K.t(88, 214, `área = ${N(Fa(b), 2)}`, 's ta'))
      + IK.ejes(K, P1F(), { dx: 1, dy: 3, ety: '' }) + IK.curva(K, P1F(), G, 'lg gr') + K.t(196, 20, `F(x) = x³/3${v.C > 0.5 ? ' + 2' : ''}`, 's tg', 'start')
      + K.c(P1F().X(0), P1F().Y(G(0)), 4, 'fk') + K.c(P1F().X(b), P1F().Y(G(b)), 4, 'fk')
      + K.f(v.bar, K.l(P1F().X(0), P1F().Y(G(0)), P1F().X(3) + 8, P1F().Y(G(0)), 'lm d') + K.r(P1F().X(3) - 6, P1F().Y(G(b)), 12, P1F().Y(G(0)) - P1F().Y(G(b)), 'fg', 2)
        + K.t(258, 214, `sube ${N(Fa(b), 2)}`, 's tg'));
  };
  // Tu turno: f = 2x, F = x², área de 1 a b
  const P1b = pl({ x0: 0, x1: 5, y0: 0, y1: 10 }, { x: 34, y: 30, w: 280, h: 140 });
  const turno1 = (v, K) => IK.ejes(K, P1b(), { dx: 1, dy: 2, ety: '' }) + IK.area(K, P1b(), x => 2 * x, 1, v.b, 'fa') + IK.curva(K, P1b(), x => 2 * x, 'la gr')
    + K.t(34, 18, 'f(x) = 2x,  F(x) = x²', 's ta', 'start') + K.t(320, 18, `F(${v.b}) − F(1) = ${v.b * v.b - 1}`, `s ${v.b === 3 ? 'to' : 'tm'}`, 'end');

  // 2 · la trampa de 1/x² en [−1, 1]
  const P2 = pl({ x0: -2, x1: 2, y0: 0, y1: 5 }, { x: 34, y: 30, w: 276, h: 150 });
  const inv = x => 1 / (x * x);
  const trampa = (v, K) => IK.ejes(K, P2(), { dx: 1, dy: 1, ety: '' }) + K.f(v.area, IK.area(K, P2(), inv, -1, -0.02, 'fa') + IK.area(K, P2(), inv, 0.02, 1, 'fa'))
    + IK.curva(K, P2(), inv, 'la gr', -2, -0.01) + IK.curva(K, P2(), inv, 'la gr', 0.01, 2) + K.t(34, 18, 'f(x) = 1/x²,  F(x) = −1/x', 's ta', 'start')
    + K.f(v.cuenta, K.t(172, 214, 'F(1) − F(−1) = −2: ¡negativo!', 's tf'))
    + K.f(v.mal, K.l(P2().X(0), P2().Y(0), P2().X(0), P2().Y(5), 'lf gr d') + K.t(P2().X(0) + 8, 44, 'x = 0: f no existe', 's tf', 'start'));
  // Tu turno: ventana [a, a + 1] con f = 1/(x − 2)²
  const P2b = pl({ x0: -1, x1: 5, y0: 0, y1: 4 }, { x: 34, y: 30, w: 276, h: 130 });
  const g2 = x => 1 / (x - 2) ** 2;
  const turno2 = (v, K) => {
    const a = v.a, toca = a <= 2 && a + 1 >= 2;
    return IK.ejes(K, P2b(), { dx: 1, dy: 1, ety: '' }) + K.r(P2b().X(a), P2b().Y(4), P2b().X(a + 1) - P2b().X(a), P2b().Y(0) - P2b().Y(4), toca ? 'ff' : 'fo', 0)
      + IK.curva(K, P2b(), g2, 'la gr', -1, 1.99) + IK.curva(K, P2b(), g2, 'la gr', 2.01, 5) + K.l(P2b().X(2), P2b().Y(0), P2b().X(2), P2b().Y(4), 'lm d')
      + K.t(34, 18, 'f(x) = 1/(x − 2)²', 's ta', 'start') + K.t(320, 18, `ventana [${a}, ${a + 1}]`, 's tm', 'end');
  };

  // 3 · |2 − x| en [0, 4]: lo de abajo se refleja
  const P3 = pl({ x0: 0, x1: 4, y0: -2.5, y1: 2.5 }, { x: 34, y: 30, w: 276, h: 160 });
  const h3 = x => 2 - x;
  const absol = (v, K) => IK.ejes(K, P3(), { dx: 1, dy: 1, ety: '' }) + K.f(v.pos, IK.area(K, P3(), h3, 0, 2, 'fa'))
    + K.f(v.neg * (1 - v.abs), IK.area(K, P3(), h3, 2, 4, 'ff')) + K.f(v.abs, IK.area(K, P3(), x => x - 2, 2, 4, 'fa') + IK.curva(K, P3(), x => x - 2, 'lg gr d', 2, 4))
    + IK.curva(K, P3(), h3, 'la gr') + K.t(34, 18, 'f(x) = 2 − x', 's ta', 'start')
    + K.f(v.cut, K.l(P3().X(2), P3().Y(-2.5), P3().X(2), P3().Y(2.5), 'lo d') + K.t(P3().X(1), P3().Y(0) + 18, '2', 's to') + K.t(P3().X(3), P3().Y(0) - 8, '2', 's to'));
  // Tu turno: |x² − 1| en [0, 2] con un corte c
  const P3b = pl({ x0: 0, x1: 2, y0: -1.5, y1: 3.5 }, { x: 34, y: 30, w: 276, h: 140 });
  const g3 = x => x * x - 1, G3 = x => x ** 3 / 3 - x;
  const piezas = c => [Math.abs(G3(c) - G3(0)), Math.abs(G3(2) - G3(c))];
  const turno3 = (v, K) => IK.ejes(K, P3b(), { dx: 0.5, dy: 1, ety: '' }) + IK.area(K, P3b(), x => Math.max(0, g3(x)), 0, 2, 'fa') + IK.area(K, P3b(), x => Math.min(0, g3(x)), 0, 2, 'ff')
    + IK.curva(K, P3b(), g3, 'la gr') + K.t(34, 18, 'f(x) = x² − 1', 's ta', 'start') + K.l(P3b().X(v.c), P3b().Y(3.5), P3b().X(v.c), 196, 'lm d');

  // 4 · cambio neto: v(t) = 3 − t, ida y vuelta
  const P4 = pl({ x0: 0, x1: 6, y0: -3.5, y1: 3.5 }, { x: 34, y: 30, w: 276, h: 100 });
  const v4 = t => 3 - t, s4 = t => 3 * t - t * t / 2;
  const tX4 = s => 34 + s / 6 * 276;
  const neto = (v, K) => {
    const t = v.t;
    let h = K.f(v.ej, K.t(170, 18, 'tanque · población · costo · masa', 's tm')) + IK.ejes(K, P4(), { dx: 1, dy: 1, ety: '', etx: 't' })
      + IK.area(K, P4(), x => Math.max(0, v4(x)), 0, Math.min(t, 3), 'fa') + (t > 3 ? IK.area(K, P4(), x => Math.min(0, v4(x)), 3, t, 'ff') : '')
      + IK.curva(K, P4(), v4, 'la gr') + K.t(34, 150, 'v(t) = 3 − t', 's ta', 'start');
    h += K.l(34, 186, 310, 186, 'lm');
    for (let s = 0; s <= 6; s++) h += K.l(tX4(s), 183, tX4(s), 189, 'lm') + K.t(tX4(s), 204, String(s), 's tm');
    h += K.r(tX4(s4(t)) - 10, 164, 20, 12, 'fg', 3);
    return h + K.f(v.odo, K.t(170, 226, 'desplazamiento 0 · odómetro 9 m', 's to'));
  };
  // Tu turno: v(t) = 2t − 2 en [0, 3]
  const P4b = pl({ x0: 0, x1: 3, y0: -2.5, y1: 4.5 }, { x: 34, y: 30, w: 276, h: 130 });
  const turno4 = (v, K) => IK.ejes(K, P4b(), { dx: 1, dy: 1, ety: '', etx: 't' }) + IK.area(K, P4b(), t => Math.min(0, 2 * t - 2), 0, 1, 'ff') + IK.area(K, P4b(), t => Math.max(0, 2 * t - 2), 1, 3, 'fa')
    + IK.curva(K, P4b(), t => 2 * t - 2, 'la gr') + K.t(34, 18, 'v(t) = 2t − 2 (m/s)', 's ta', 'start') + K.t(320, 18, `odómetro: ${v.d} m`, 's tg', 'end');

  // Problema: un tanque con caudal r(t) = 8 − 2t
  const P5 = pl({ x0: 0, x1: 6, y0: -5, y1: 9 }, { x: 30, y: 30, w: 170, h: 180 });
  const yT = V => 210 - V / 60 * 180;
  const tanque = (v, K) => {
    let h = IK.ejes(K, P5(), { dx: 1, dy: 2, ety: '', etx: 't' }) + IK.area(K, P5(), t => Math.max(0, 8 - 2 * t), 0, 4, 'fa') + IK.area(K, P5(), t => Math.min(0, 8 - 2 * t), 4, 6, 'ff')
      + IK.curva(K, P5(), t => 8 - 2 * t, 'la gr') + K.t(30, 18, 'r(t) = 8 − 2t (L/min)', 's ta', 'start');
    h += K.r(250, 30, 50, 180, 'fc', 4) + K.r(250, yT(v.V), 50, 210 - yT(v.V), 'fa', 4) + K.l(244, yT(30), 306, yT(30), 'lm d') + K.t(240, yT(30) + 4, '30', 's tm', 'end');
    for (let V = 0; V <= 60; V += 10) h += K.l(300, yT(V), 306, yT(V), 'lm');
    return h + K.t(275, 228, `${v.V} L`, 's tg');
  };

  xpLec('int-8', [
    ['Lo que sube la primitiva',
      xpMira('dibujo', 'Un atajo para las áreas: **una primitiva** ya trae la suma hecha.', { dib: sube, v: { b: 0, bar: 0, C: 0 }, alto: 226 }, [
        ['Sumar rectángulos para un área es largo. Hay un atajo: una primitiva de f.', {}],
        ['Mientras el área bajo f = x² se acumula de 0 a 3, la primitiva F = x³/3 va subiendo.', { b: 3 }],
        ['Lo que sube F en ese tramo es justo el área: F(3) − F(0) = 9.', { bar: 1 }, '$\\int_0^3 x^2\\,dx = F(3) - F(0) = 9 - 0 = 9$'],
        ['Con F + 2 toda la gráfica sube 2, pero lo que sube entre 0 y 3 no cambia.', { C: 2 }, '$(9 + 2) - (0 + 2) = 9$'],
        ['Por eso sirve cualquier primitiva y la C no se escribe. Se anota con una barra y los extremos.', { C: 0 }, '$\\int_a^b f(x)\\,dx = F(x)\\Big|_a^b = F(b) - F(a)$'],
      ], 'El área bajo $f$ de $a$ a $b$ es lo que sube una primitiva: $\\int_a^b f = F(b) - F(a)$, sin $+C$.'),
      xpHaz('dibujo', 'Con $f(x) = 2x$ y su primitiva $F(x) = x^2$, arrastra $b$ para que el área bajo $f$ entre 1 y $b$ valga **8**.', { dib: turno1, v: { b: 1 }, alto: 200,
        manijas: [{ k: 'b', min: 1, max: 5, paso: 1, en: v => [P1b().X(v.b), P1b().Y(0)], de: x => P1b().x(x) }],
        cumple: v => v.b === 3, sol: { b: 3 }, lee: v => `$F(${v.b}) - F(1) = ${v.b * v.b} - 1 = ${v.b * v.b - 1}$`,
        dice: v => (v.b === 3 ? 'Justo: F sube 8 entre 1 y 3, y esa es el área.' : `F sube ${v.b * v.b - 1} entre 1 y ${v.b}; tiene que subir 8.`) },
        'Con $b = 3$: $F(3) - F(1) = 9 - 1 = 8$.')],
    ['Antes de evaluar: ¿es continua?',
      xpMira('dibujo', 'La regla tiene una condición, y saltársela da **resultados imposibles**.', { dib: trampa, v: { area: 0, cuenta: 0, mal: 0 }, alto: 226 }, [
        ['Calculemos la integral de 1/x² entre −1 y 1. Una primitiva es F(x) = −1/x.', { area: 1 }, '$F(x) = -\\tfrac{1}{x}$'],
        ['La regla diría F(1) − F(−1) = −1 − 1 = −2.', { cuenta: 1 }, '$F(1) - F(-1) = -1 - 1 = -2$'],
        ['Pero f es positiva en todas partes: el área no puede ser negativa.', {}],
        ['El problema está en x = 0: ahí f no está definida y crece sin límite.', { mal: 1 }],
        ['La regla solo vale si f es continua en todo [a, b]. Primero se busca dónde podría fallar.', {}, '$f$ continua en $[a, b] \\;\\Rightarrow\\; \\int_a^b f = F(b) - F(a)$'],
      ], 'Antes de usar $F(b) - F(a)$, se revisa que $f$ sea continua en todo $[a, b]$: una asíntota adentro lo arruina.'),
      xpHaz('dibujo', 'Con $f(x) = \\tfrac{1}{(x - 2)^2}$, mueve la ventana $[a, a + 1]$ para que la regla valga y la ventana quede a la **derecha** de la asíntota.', { dib: turno2, v: { a: 1 }, alto: 226,
        manijas: [{ k: 'a', min: -1, max: 4, paso: 1, et: 'a: dónde empieza la ventana' }],
        cumple: v => v.a >= 3, sol: { a: 3 }, lee: v => `Ventana $[${v.a}, ${v.a + 1}]$`,
        dice: v => (v.a <= 2 && v.a + 1 >= 2 ? 'La ventana toca x = 2: ahí f no es continua.' : v.a < 2 ? 'La regla vale, pero quedó a la izquierda de la asíntota.' : 'Vale: f es continua en toda la ventana.') },
        'Desde $a = 3$ la ventana no toca $x = 2$ y $f$ es continua en ella.')],
    ['Integrar |f|: partir en las raíces',
      xpMira('dibujo', 'La integral resta lo que está bajo el eje. A veces queremos **todo** el área.', { dib: absol, v: { pos: 0, neg: 0, abs: 0, cut: 0 }, alto: 226 }, [
        ['f(x) = 2 − x es positiva hasta x = 2 y negativa después.', { pos: 1 }],
        ['Su integral de 0 a 4 da 0: el triángulo de arriba y el de abajo se cancelan.', { neg: 1 }, '$\\int_0^4 (2 - x)\\,dx = (8 - 8) - 0 = 0$'],
        ['Pero el área no es cero. Con |f| lo de abajo se refleja hacia arriba.', { abs: 1 }],
        ['Se parte en la raíz x = 2: cada trozo tiene un solo signo y vale 2 en valor absoluto.', { cut: 1 }, '$\\int_0^2 (2 - x)\\,dx = 2,\\quad \\int_2^4 (2 - x)\\,dx = -2$'],
        ['Se suman los valores absolutos: la integral de |f| es 2 + 2 = 4.', {}, '$\\int_0^4 |2 - x|\\,dx = 2 + 2 = 4$'],
      ], 'Para $\\int |f|$ se parte donde $f$ cambia de signo y se suma el valor absoluto de cada trozo.'),
      xpHaz('dibujo', 'Para $\\int_0^2 |x^2 - 1|\\,dx$, arrastra el corte $c$ hasta donde hay que partir.', { dib: turno3, v: { c: 0 }, alto: 210,
        manijas: [{ k: 'c', min: 0, max: 2, paso: 0.25, en: v => [P3b().X(v.c), 196], de: x => P3b().x(x) }],
        cumple: v => v.c === 1, sol: { c: 1 }, lee: v => { const [u, w] = piezas(v.c); return `$${tn(u)} + ${tn(w)} = ${tn(u + w)}$`; },
        dice: v => (v.c === 1 ? 'Ahí f cruza el eje: cada trozo tiene un solo signo.' : 'Algún trozo mezcla área de arriba y de abajo: se cancelan.') },
        'Se parte en $x = 1$: $\\tfrac{2}{3} + \\tfrac{4}{3} = 2$.')],
    ['Cambio neto: desplazamiento y distancia',
      xpMira('dibujo', 'Integrar una razón de cambio da **cuánto cambió** algo en total.', { dib: neto, v: { ej: 0, t: 0, odo: 0 }, alto: 236 }, [
        ['Si Q′ es la rapidez con que cambia algo, su integral es el cambio total.', {}, "$\\int_a^b Q'(t)\\,dt = Q(b) - Q(a)$"],
        ['Sirve para el agua de un tanque, una población, un costo o la masa de una varilla.', { ej: 1 }],
        ['Con velocidad v(t) = 3 − t, el móvil avanza mientras v es positiva.', { t: 3 }],
        ['Desde t = 3 la velocidad es negativa: retrocede, y en t = 6 está otra vez en la salida.', { t: 6 }],
        ['El desplazamiento es ∫ v = 0, pero el odómetro marcó 4.5 + 4.5 = 9 metros.', { odo: 1 }, '$\\int_0^6 v\\,dt = 0, \\quad \\int_0^6 |v|\\,dt = 9$'],
      ], 'El cambio neto es $\\int Q\'$. Con la velocidad: $\\int v$ es el desplazamiento y $\\int |v|$ la distancia recorrida.'),
      xpHaz('dibujo', 'Un corredor va con $v(t) = 2t - 2$ m/s de $t = 0$ a $t = 3$. Ajusta los **metros que marca el odómetro**.', { dib: turno4, v: { d: 0 }, alto: 226,
        manijas: [{ k: 'd', min: 0, max: 10, paso: 1, et: 'odómetro (m)' }],
        cumple: v => v.d === 5, sol: { d: 5 }, lee: v => `Odómetro: $${v.d}$ m`,
        dice: v => (v.d === 5 ? 'Justo: 1 m hacia atrás y 4 m hacia adelante.' : v.d === 3 ? 'Eso es el desplazamiento: primero retrocedió.' : 'Suma cada trozo de área en positivo.') },
        'Retrocede $\\int_0^1 |2t - 2|\\,dt = 1$ m y avanza $\\int_1^3 (2t - 2)\\,dt = 4$ m: el odómetro marca 5 m.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un tanque con 30 L recibe agua a razón de $r(t) = 8 - 2t$ L/min (negativo: sale agua). Arrastra el nivel a los **litros que hay a los 6 minutos**.', { dib: tanque, v: { V: 30 }, alto: 236,
        manijas: [{ k: 'V', min: 0, max: 60, paso: 1, en: v => [275, yT(v.V)], de: (x, y) => (210 - y) / 180 * 60 }],
        cumple: v => v.V === 42, sol: { V: 42 }, lee: v => `Nivel: $${v.V}$ L, un cambio de $${v.V - 30}$ L`,
        dice: v => (v.V === 42 ? 'Cuadra: 30 L más un cambio neto de 12 L.' : v.V === 46 ? 'Ese es el nivel a los 4 minutos; después sale agua.' : v.V === 50 ? 'Contaste el agua que sale como si entrara: ese trozo resta.' : v.V === 12 ? 'Ese es solo el cambio; el tanque empezó con 30 L.' : 'Todavía no: suma a los 30 L el área con signo.') },
        '$\\int_0^6 (8 - 2t)\\,dt = 48 - 36 = 12$, así que hay $30 + 12 = 42$ L.')],
  ], 'Se evalúa con una primitiva, $F(b) - F(a)$, si $f$ es continua; y la integral de una razón de cambio es el cambio neto.');
}
