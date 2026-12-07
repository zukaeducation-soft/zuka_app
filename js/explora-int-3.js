// Cálculo Integral · explicación de int-3 «La integral definida» (spec 2026-12-07-curso-calculo-integral). Intuición primero:
// las sumas de Riemann se acercan a un número, el área neta resta lo de abajo y una figura conocida da la integral sin límites.
// Los ejemplos no son los de los ejercicios. Dibujos con ayudantes locales (mismo estilo que INTK).
{
  const num = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  // Plano: B = { x0, x1, y0, y1 } en unidades, dentro de la caja { x, y, w, h } en píxeles.
  const pl = (B, c) => { const ux = c.w / (B.x1 - B.x0), uy = c.h / (B.y1 - B.y0);
    return { ...B, X: x => c.x + (x - B.x0) * ux, Y: y => c.y + c.h - (y - B.y0) * uy, x: px => B.x0 + (px - c.x) / ux, y: py => B.y0 + (c.y + c.h - py) / uy }; };
  const ejes = (K, P, dx = 1, dy = 1) => {
    const oy = Math.min(Math.max(0, P.y0), P.y1), ox = Math.min(Math.max(0, P.x0), P.x1);
    let h = K.l(P.X(P.x0), P.Y(oy), P.X(P.x1), P.Y(oy), 'lm') + K.l(P.X(ox), P.Y(P.y0), P.X(ox), P.Y(P.y1), 'lm');
    for (let v = Math.ceil(P.x0 / dx) * dx; v <= P.x1 + 1e-9; v += dx) if (Math.abs(v) > 1e-9) h += K.l(P.X(v), P.Y(oy) - 3, P.X(v), P.Y(oy) + 3, 'lm') + K.t(P.X(v), P.Y(oy) + 14, num(v), 's tm');
    for (let v = Math.ceil(P.y0 / dy) * dy; v <= P.y1 + 1e-9; v += dy) if (Math.abs(v) > 1e-9) h += K.l(P.X(ox) - 3, P.Y(v), P.X(ox) + 3, P.Y(v), 'lm') + K.t(P.X(ox) - 6, P.Y(v) + 4, num(v), 's tm', 'end');
    return h;
  };
  const clip = (P, y) => Math.min(P.y1, Math.max(P.y0, y));
  const curva = (K, P, f, a, b, cls = 'la gr') => K.pl(Array.from({ length: 81 }, (_, i) => { const x = a + (b - a) * i / 80; return [P.X(x), P.Y(clip(P, f(x)))]; }), cls);
  const area = (K, P, f, a, b, cls) => {
    if (!(b > a + 1e-9)) return '';
    const up = [], dn = [];
    for (let i = 0; i <= 60; i++) { const x = a + (b - a) * i / 60; up.push([P.X(x), P.Y(clip(P, f(x)))]); dn.push([P.X(x), P.Y(clip(P, 0))]); }
    return K.p([...up, ...dn.reverse()], cls);
  };
  const rects = (K, P, f, a, b, n, signo = false) => {
    const dx = (b - a) / n; let h = '';
    for (let i = 0; i < n; i++) {
      const x = a + i * dx, y = clip(P, f(x + dx)), t = Math.min(P.Y(y), P.Y(0)), al = Math.abs(P.Y(y) - P.Y(0));
      h += K.r(P.X(x), t, P.X(x + dx) - P.X(x), al, signo && y < 0 ? 'ff' : 'fa', 0);
    }
    return h;
  };
  const Rn = (f, a, b, n) => { const dx = (b - a) / n; let s = 0; for (let i = 1; i <= n; i++) s += f(a + i * dx) * dx; return s; };

  // 1 · de la suma al límite: f(x) = 1 + x²/4 en [0, 4]
  const f1 = x => 1 + x * x / 4, P1 = pl({ x0: 0, x1: 4.4, y0: 0, y1: 5.4 }, { x: 34, y: 40, w: 290, h: 150 });
  const suma = (v, K) => {
    const n = Math.max(1, Math.round(v.n));
    let h = ejes(K, P1) + rects(K, P1, f1, 0, 4, n) + curva(K, P1, f1, 0, 4.4) + K.t(332, 18, 'f(x) = 1 + x²/4', 's ta', 'end');
    h += K.t(8, 18, `n = ${n}:  Rₙ = ${num(Rn(f1, 0, 4, n))}`, 's', 'start');
    h += K.f(v.lim, K.t(8, 36, 'el límite: 28/3 ≈ 9.33', 's to', 'start'));
    h += K.f(v.nota, K.t(170, 226, 'integrando f(x) · límites a = 0 y b = 4', 's tm'));
    return h + K.f(v.muda, K.t(170, 244, '∫₀⁴ f(x) dx = ∫₀⁴ f(t) dt: la letra no importa', 's tg'));
  };
  // Tu turno 1: Σ (2 + i/n)³ · 1/n → ∫ de 2 a 3 de x³
  const P1b = pl({ x0: 0, x1: 4.4, y0: 0, y1: 30 }, { x: 34, y: 40, w: 290, h: 150 });
  const cubo = (v, K) => ejes(K, P1b, 1, 10) + (v.b > v.a ? area(K, P1b, x => x ** 3, v.a, v.b, 'fg') : '') + curva(K, P1b, x => x ** 3, 0, 4.4)
    + K.t(332, 18, 'y = x³', 's ta', 'end') + K.t(8, 18, `∫ de ${v.a} a ${v.b} de x³ dx`, 's', 'start')
    + K.t(P1b.X(v.a), P1b.Y(0) + 32, 'a', 's tm') + K.t(P1b.X(v.b), P1b.Y(0) + 32, 'b', 's tm');

  // 2 · área neta: g(x) = (x − 1)(x − 3) en [0, 4]
  const g2 = x => (x - 1) * (x - 3), P2 = pl({ x0: 0, x1: 4.4, y0: -1.6, y1: 3.4 }, { x: 34, y: 34, w: 290, h: 160 });
  const neta = (v, K) => {
    let h = ejes(K, P2) + K.t(332, 18, 'g(x) = (x − 1)(x − 3)', 's ta', 'end');
    h += K.f(1 - v.som, rects(K, P2, g2, 0, 4, 8, true));
    h += K.f(v.som, area(K, P2, x => Math.max(0, g2(x)), 0, 4, 'fa') + area(K, P2, x => Math.min(0, g2(x)), 0, 4, 'ff'));
    h += curva(K, P2, g2, 0, 4.4);
    h += K.f(v.et, K.t(P2.X(0.5), P2.Y(0) - 10, '+', 'ta') + K.t(P2.X(2), P2.Y(0) + 26, '−', 'tf') + K.t(P2.X(3.6), P2.Y(0) - 10, '+', 'ta'));
    h += K.f(v.val, K.t(P2.X(0.4), P2.Y(1.6), '4/3', 's ta') + K.t(P2.X(2), P2.Y(-1.4) + 2, '4/3', 's tf') + K.t(P2.X(3.6), P2.Y(1.6), '4/3', 's ta')
      + K.t(8, 18, 'neta: 4/3 − 4/3 + 4/3 = 4/3', 's to', 'start'));
    return h + K.f(v.tot, K.t(8, 236, 'área total, sin signo: 4/3 + 4/3 + 4/3 = 4', 's tg', 'start'));
  };
  // Tu turno 2: f = 2 en [0, 3] y −3 en [3, b]
  const P2b = pl({ x0: 0, x1: 7.4, y0: -3.6, y1: 2.6 }, { x: 34, y: 30, w: 290, h: 160 });
  const escalon = (v, K) => {
    const N2 = 6 - 3 * (v.b - 3);
    return ejes(K, P2b) + K.r(P2b.X(0), P2b.Y(2), P2b.X(3) - P2b.X(0), P2b.Y(0) - P2b.Y(2), 'fa', 0)
      + K.r(P2b.X(3), P2b.Y(0), P2b.X(v.b) - P2b.X(3), P2b.Y(-3) - P2b.Y(0), 'ff', 0)
      + K.l(P2b.X(0), P2b.Y(2), P2b.X(3), P2b.Y(2), 'la gr') + K.l(P2b.X(3), P2b.Y(-3), P2b.X(v.b), P2b.Y(-3), 'la gr')
      + K.t(8, 18, `neta: 6 − 3·(${num(v.b)} − 3) = ${num(N2)}`, N2 === 0 ? 's to' : 's', 'start') + K.t(P2b.X(v.b), P2b.Y(-3) + 20, 'b', 's tm');
  };

  // 3 · con geometría: ∫ de −2 a 2 de (1 + √(4 − x²)) dx
  const P3 = pl({ x0: -2.6, x1: 2.6, y0: -0.4, y1: 3.4 }, { x: 60, y: 30, w: 220, h: 160 });
  const semi = x => Math.sqrt(Math.max(0, 4 - x * x));
  const geo = (v, K) => {
    const s = v.sube, f = x => s + semi(x);
    let h = ejes(K, P3);
    h += K.f(v.semi, area(K, P3, f, -2, 2, 'fg') + curva(K, P3, f, -2, 2));
    h += K.f(v.val, K.r(P3.X(-2), P3.Y(1), P3.X(2) - P3.X(-2), P3.Y(0) - P3.Y(1), 'fa', 0) + K.t(170, P3.Y(0.5) + 5, 'rectángulo 4 · 1 = 4', 's')
      + K.t(170, P3.Y(2), 'semicírculo π·2²/2 = 2π', 's'));
    h += K.t(332, 18, s > 0.5 ? 'y = 1 + √(4 − x²)' : 'y = √(4 − x²)', 's ta', 'end');
    return h + K.f(v.tot, K.t(8, 236, '∫ de −2 a 2 = 4 + 2π ≈ 10.28', 's to', 'start'));
  };
  // Tu turno 3: una carpa de base 6 con el vértice en (c, h)
  const P3b = pl({ x0: 0, x1: 6.4, y0: 0, y1: 5.4 }, { x: 34, y: 34, w: 280, h: 170 });
  const carpa = (v, K) => {
    const pts = [[0, 0], [v.c, v.h], [6, 0]].map(([x, y]) => [P3b.X(x), P3b.Y(y)]);
    return ejes(K, P3b) + K.p(pts, 'fg') + K.pl(pts, 'la gr') + K.t(8, 18, `∫ de 0 a 6 = 6 · ${v.h} / 2 = ${num(3 * v.h)}`, 3 * v.h === 9 ? 's to' : 's', 'start');
  };

  // 4 · por definición: ∫ de 0 a 2 de 3x² dx
  const f4 = x => 3 * x * x, P4 = pl({ x0: 0, x1: 2.2, y0: 0, y1: 13 }, { x: 214, y: 40, w: 110, h: 150 });
  const LIN = ['Δx = 2/n,  xᵢ = 2i/n', 'f(xᵢ) · Δx = 12i²/n² · 2/n', 'Rₙ = (24/n³) · Σ i²', 'Rₙ = 4(n + 1)(2n + 1)/n²', 'lím Rₙ = 4 · 1 · 2 = 8'];
  const defi = (v, K) => {
    const n = Math.max(1, Math.round(v.n));
    let h = ejes(K, P4, 1, 4) + rects(K, P4, f4, 0, 2, n) + curva(K, P4, f4, 0, 2) + K.t(332, 18, 'f(x) = 3x²', 's ta', 'end');
    LIN.forEach((l, i) => { h += K.f(v.paso - i, K.t(8, 50 + i * 30, l, i === 4 ? 's to' : 's', 'start')); });
    return h + K.t(214, 226, `n = ${n}: Rₙ = ${num(Rn(f4, 0, 2, n))}`, 's tm', 'start');
  };

  // Problema: un tanque con caudal q(t) = 4 − t L/min durante 6 min; empieza con 10 L
  const PQ = pl({ x0: 0, x1: 6.4, y0: -2.6, y1: 4.6 }, { x: 34, y: 40, w: 190, h: 150 });
  const yT = l => 220 - l * 7.5;
  const tanque = (v, K) => {
    const q = t => 4 - t;
    let h = ejes(K, PQ) + area(K, PQ, x => Math.max(0, q(x)), 0, 6, 'fa') + area(K, PQ, x => Math.min(0, q(x)), 0, 6, 'ff') + curva(K, PQ, q, 0, 6)
      + K.t(8, 18, 'caudal q(t), L/min', 's ta', 'start');
    h += K.r(262, yT(24), 56, yT(0) - yT(24), 'fc', 4) + K.r(262, yT(v.l), 56, yT(0) - yT(v.l), 'fg', 0) + K.l(258, yT(10), 322, yT(10), 'lm d');
    return h + K.t(290, 18, `${v.l} L`, 's', 'middle') + K.t(256, yT(10) + 4, 'inicio 10 L', 's tm', 'end');
  };

  xpLec('int-3', [
    ['De la suma al límite',
      xpMira('dibujo', 'Las sumas de Riemann no se quedan en una aproximación: tienen un **límite**.', { dib: suma, v: { n: 2, lim: 0, nota: 0, muda: 0 }, alto: 252 }, [
        ['Partimos [0, 4] en franjas y sumamos rectángulos: la altura f(xᵢ) por el ancho Δx.', { n: 2 }, '$R_2 = \\sum_{i=1}^{2} f(x_i)\\,\\Delta x$'],
        ['Con más franjas, los rectángulos se pegan a la curva y la suma cambia cada vez menos.', { n: 8 }],
        ['Con muchísimas franjas las sumas se acercan a un número fijo: ese número es la integral definida.', { n: 32, lim: 1 }, '$\\int_a^b f(x)\\,dx = \\lim_{n \\to \\infty} \\sum_{i=1}^{n} f(x_i^*)\\,\\Delta x$'],
        ['En la notación, f es el integrando y a, b son los límites de integración.', { nota: 1 }],
        ['La x es una variable muda: con t o con u se obtiene el mismo número.', { muda: 1 }, '$\\int_0^4 f(x)\\,dx = \\int_0^4 f(t)\\,dt$'],
        ['Los puntos xᵢ* pueden ser izquierdos, derechos o medios: si f es continua, el límite es el mismo.', {}],
      ], 'La integral definida es el número al que se acercan las sumas de Riemann cuando el ancho de las franjas tiende a cero.'),
      xpHaz('dibujo', 'El límite de $\\sum_{i=1}^{n} \\left(2 + \\tfrac{i}{n}\\right)^3 \\tfrac{1}{n}$ es $\\int_a^b x^3\\,dx$. Arrastra **a** y **b** por el eje.', { dib: cubo, v: { a: 0, b: 4 }, metas: { a: 2, b: 3 }, alto: 232,
        manijas: [{ k: 'a', min: 0, max: 4, paso: 1, en: v => [P1b.X(v.a), P1b.Y(0)], de: x => P1b.x(x) }, { k: 'b', min: 0, max: 4, paso: 1, en: v => [P1b.X(v.b), P1b.Y(0) + 14], de: x => P1b.x(x) }],
        lee: v => `$\\int_{${v.a}}^{${v.b}} x^3\\,dx$`,
        dice: v => (v.a === 2 && v.b === 3 ? 'Así: Δx = 1/n y los puntos van de 2 + 1/n hasta 2 + n/n = 3.' : v.a !== 2 ? 'Mira dónde arrancan los puntos: con i = 0 queda 2 + 0.' : 'Con i = n el último punto es 2 + n/n.') },
        'El ancho $\\tfrac{1}{n}$ es $\\tfrac{b - a}{n}$ y $x_i = 2 + \\tfrac{i}{n}$ va de 2 a 3.')],
    ['Área neta',
      xpMira('dibujo', '¿Y si la curva baja del eje? La integral **resta** esa parte.', { dib: neta, v: { som: 0, et: 0, val: 0, tot: 0 }, alto: 246 }, [
        ['Donde g baja del eje, g(xᵢ) es negativo y su rectángulo resta en la suma.', {}, '$g(x_i)\\,\\Delta x < 0$'],
        ['En el límite pasa lo mismo: el área de arriba suma y el área de abajo resta.', { som: 1 }],
        ['Aquí hay tres regiones: arriba de 0 a 1, abajo de 1 a 3 y otra vez arriba de 3 a 4.', { et: 1 }],
        ['Cada una mide 4/3. La integral es el área neta: 4/3 − 4/3 + 4/3 = 4/3.', { val: 1 }, '$\\int_0^4 g(x)\\,dx = \\tfrac{4}{3}$'],
        ['El área total, sin signos, sería 4: integral y área total son cosas distintas.', { tot: 1 }],
      ], 'La integral es un área neta: lo de arriba del eje suma y lo de abajo resta.'),
      xpHaz('dibujo', 'La función vale 2 de 0 a 3 y $-3$ de 3 a $b$. Arrastra **b** para que la integral de 0 a $b$ valga **0**.', { dib: escalon, v: { b: 7 }, metas: { b: 5 }, alto: 220,
        manijas: [{ k: 'b', min: 3.5, max: 7, paso: 0.5, en: v => [P2b.X(v.b), P2b.Y(-3)], de: x => P2b.x(x) }],
        lee: v => `$2 \\cdot 3 - 3(${v.b} - 3) = ${num(6 - 3 * (v.b - 3)).replace('−', '-')}$`,
        dice: v => { const s = 6 - 3 * (v.b - 3); return s === 0 ? 'Lo de abajo (−6) cancela lo de arriba (+6): la neta es 0.' : s > 0 ? 'Todavía gana lo de arriba: alarga la parte de abajo.' : 'Te pasaste: ahora pesa más lo de abajo.'; } },
        'Arriba hay $2 \\cdot 3 = 6$; abajo, $3(b - 3)$. Se cancelan con $b = 5$.')],
    ['Con geometría',
      xpMira('dibujo', 'A veces no hace falta ningún límite: la región es una **figura conocida**.', { dib: geo, v: { semi: 0, sube: 0, val: 0, tot: 0 }, alto: 246 }, [
        ['Si la región bajo la curva es un triángulo, un rectángulo o un círculo, su área da la integral.', {}],
        ['La curva y = √(4 − x²) es la mitad de arriba del círculo de radio 2.', { semi: 1 }, '$x^2 + y^2 = 4,\\; y \\ge 0$'],
        ['Sumarle 1 la sube: debajo queda un rectángulo de 4 por 1 y encima el semicírculo.', { sube: 1 }],
        ['Rectángulo: 4 · 1 = 4. Semicírculo: π por 2² entre 2, o sea 2π.', { val: 1 }, '$4 \\cdot 1 = 4 \\quad \\tfrac{\\pi \\cdot 2^2}{2} = 2\\pi$'],
        ['Así la integral de −2 a 2 vale 4 + 2π, cerca de 10.28, sin sumar un solo rectángulo.', { tot: 1 }, '$\\int_{-2}^{2} \\left(1 + \\sqrt{4 - x^2}\\right)dx = 4 + 2\\pi$'],
      ], 'Si la región es una figura conocida, su área con signo es la integral.'),
      xpHaz('dibujo', 'La gráfica es una carpa de base 6. Arrastra su vértice para que la integral de 0 a 6 valga **9**.', { dib: carpa, v: { c: 2, h: 5 }, cumple: v => 3 * v.h === 9, sol: { h: 3 }, alto: 232,
        manijas: [{ k: ['c', 'h'], min: [1, 0], max: [5, 5], paso: 1, en: v => [P3b.X(v.c), P3b.Y(v.h)], de: (x, y) => [P3b.x(x), P3b.y(y)] }],
        lee: v => `$\\tfrac{6 \\cdot ${v.h}}{2} = ${3 * v.h}$`,
        dice: v => (3 * v.h === 9 ? 'Vale 9 y no importa dónde quede el vértice: solo cuentan base y altura.' : `Da ${3 * v.h}: el triángulo mide base por altura entre 2.`) },
        'Base 6 y altura 3: $\\tfrac{6 \\cdot 3}{2} = 9$, con el vértice en cualquier lugar.')],
    ['Por definición',
      xpMira('dibujo', 'Cuando no hay figura conocida, se usa la **definición** con las fórmulas de sigma.', { dib: defi, v: { n: 4, paso: 0 }, alto: 236 }, [
        ['Para ∫ de 0 a 2 de 3x² se usan extremos derechos: Δx = 2/n y xᵢ = 2i/n.', { paso: 1 }, '$\\Delta x = \\tfrac{2}{n},\\; x_i = \\tfrac{2i}{n}$'],
        ['La altura es 3(2i/n)² = 12i²/n², y cada rectángulo mide eso por 2/n.', { paso: 2 }],
        ['Sumando sale 24/n³ por la suma de los cuadrados, y su fórmula la vuelve sencilla.', { paso: 3 }, '$\\sum_{i=1}^{n} i^2 = \\tfrac{n(n+1)(2n+1)}{6}$'],
        ['Queda Rₙ = 4(n + 1)(2n + 1)/n². Con n = 10 da 9.24; con más franjas baja.', { paso: 4, n: 10 }],
        ['Si n crece, (n + 1)/n → 1 y (2n + 1)/n → 2: el límite es 4 · 2 = 8.', { paso: 5, n: 40 }, '$\\int_0^2 3x^2\\,dx = 8$'],
      ], 'Por definición: Δx, xᵢ, la suma simplificada con las fórmulas de sigma y el límite cuando n crece.'),
      xpHaz('fichas', 'Para $\\int_1^3 x\\,dx$ con extremos derechos, arrastra el ancho $\\Delta x$ y el punto $x_i$.', {
        slots: [{ x: 230, y: 40, w: 120, h: 40 }, { x: 230, y: 100, w: 120, h: 40 }],
        fichas: ['2/n', '1 + 2i/n', '3/n', '2i/n', '1 + i/n'], meta: ['2/n', '1 + 2i/n'], alto: 130,
        fondo: K => K.t(150, 46, 'Δx =', 'ta', 'end') + K.t(150, 106, 'xᵢ =', 'ta', 'end') },
        '$\\Delta x = \\tfrac{3 - 1}{n} = \\tfrac{2}{n}$ y $x_i = 1 + i \\cdot \\tfrac{2}{n}$: empieza en $a = 1$, no en 0.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un tanque tiene 10 L. Durante 6 min le entra agua con caudal $q(t) = 4 - t$ L/min (negativo: sale). Arrastra el **nivel final**.', { dib: tanque, v: { l: 10 }, metas: { l: 16 }, alto: 236,
        manijas: [{ k: 'l', min: 0, max: 24, paso: 1, en: v => [290, yT(v.l)], de: (x, y) => (220 - y) / 7.5 }],
        lee: v => `Nivel final: $${v.l}$ L`,
        dice: v => (v.l === 16 ? 'Entran 8 L, salen 2: el cambio neto es 6 y quedan 16 L.' : v.l === 20 ? 'Contaste los 2 L que salieron como si entraran.' : v.l === 18 ? 'Te faltó restar lo que salió entre los minutos 4 y 6.' : v.l === 6 ? 'Ese es el cambio; súmale los 10 L del principio.' : 'Suma lo que entra (área arriba) y resta lo que sale (área abajo).') },
        'Entran $\\tfrac{4 \\cdot 4}{2} = 8$ L y salen $\\tfrac{2 \\cdot 2}{2} = 2$ L: quedan $10 + 6 = 16$ L.')],
  ], 'La integral definida es el límite de las sumas de Riemann: un área neta que, con figuras conocidas, sale con geometría.');
}
