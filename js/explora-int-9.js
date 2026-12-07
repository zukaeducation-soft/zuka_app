// Cálculo Integral · explicación de int-9 «Sustitución y simetría» (spec 2026-12-07-curso-calculo-integral).
// Intuición primero: la sustitución es la regla de la cadena leída al revés, las constantes se acomodan, los límites viajan con
// la u y la simetría ahorra cuentas. Los ejemplos no son los de los ejercicios.
{
  // El kit INTK (js/games/int-kit.js) se carga antes en la app; si no está (pruebas de las escenas), una copia mínima.
  const IK = typeof INTK !== 'undefined' ? INTK : (() => {
    const num = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
    const plano = (B, c) => { const ux = c.w / (B.x1 - B.x0), uy = c.h / (B.y1 - B.y0); return { ...B, caja: c, ux, uy, X: x => c.x + (x - B.x0) * ux, Y: y => c.y + c.h - (y - B.y0) * uy, x: px => B.x0 + (px - c.x) / ux, y: py => B.y0 + (c.y + c.h - py) / uy }; };
    const marcas = (a, b, d) => { const l = []; for (let v = Math.ceil(a / d - 1e-9) * d; v <= b + 1e-9; v += d) l.push(Math.round(v * 100) / 100); return l; };
    const ejes = (K, P, o = {}) => {
      const { dx = 1, dy = 1, etx = 'x', ety = 'y', rejilla = false } = o, ox = Math.min(Math.max(0, P.x0), P.x1), oy = Math.min(Math.max(0, P.y0), P.y1);
      let h = '';
      if (rejilla) { for (const v of marcas(P.x0, P.x1, dx)) h += K.l(P.X(v), P.Y(P.y0), P.X(v), P.Y(P.y1), 'ls'); for (const v of marcas(P.y0, P.y1, dy)) h += K.l(P.X(P.x0), P.Y(v), P.X(P.x1), P.Y(v), 'ls'); }
      h += K.l(P.X(P.x0), P.Y(oy), P.X(P.x1), P.Y(oy), 'lm') + K.l(P.X(ox), P.Y(P.y0), P.X(ox), P.Y(P.y1), 'lm');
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
    const area = (K, P, f, a, b, cls = 'fa') => {
      if (!(b > a)) return '';
      const r = y => Math.min(P.y1, Math.max(P.y0, y)), up = [], dn = [];
      for (let i = 0; i <= 80; i++) { const x = a + (b - a) * i / 80; up.push([P.X(x), P.Y(r(f(x)))]); dn.push([P.X(x), P.Y(r(0))]); }
      return K.p([...up, ...dn.reverse()], cls);
    };
    return { num, plano, ejes, curva, area };
  })();
  const N = IK.num;

  // 1 · la cadena al revés: e^(x²) y su derivada 2x·e^(x²)
  const P1 = IK.plano({ x0: 0, x1: 1.3, y0: 0, y1: 15 }, { x: 30, y: 30, w: 180, h: 150 });
  const cadena = (v, K) => IK.ejes(K, P1, { dx: 0.5, dy: 5 })
    + K.f(v.F, IK.curva(K, P1, x => Math.exp(x * x), 'la gr') + K.t(40, 62, 'F = e^(x²)', 's ta', 'start'))
    + K.f(v.f, IK.curva(K, P1, x => 2 * x * Math.exp(x * x), 'lg gr') + K.t(40, 44, 'F′ = 2x·e^(x²)', 's tg', 'start'))
    + K.f(v.u, K.t(332, 60, 'u = x²', 'ta', 'end')) + K.f(v.u - 1, K.t(332, 84, 'du = 2x dx', 'ta', 'end'))
    + K.f(v.c, K.t(332, 116, '∫ eᵘ du', 'to', 'end') + K.t(332, 140, '= eᵘ + C', 'to', 'end') + K.t(332, 164, '= e^(x²) + C', 'to', 'end'));
  const CAND = ['4x³', 'x⁴', 'cos x⁴', 'x'], CT = ['4x^3', 'x^4', '\\cos x^4', 'x'], DT = ['12x^2\\,dx', '4x^3\\,dx', '-4x^3\\operatorname{sen}(x^4)\\,dx', 'dx'];
  const DU = ['du = 12x² dx', 'du = 4x³ dx', 'du = −4x³·sen(x⁴) dx', 'du = dx'];
  const eligeU = (v, K) => K.t(170, 30, '∫ 4x³·cos(x⁴) dx', 'ta') + K.t(170, 62, `u = ${CAND[v.k]}`, '') + K.t(170, 88, DU[v.k], 's tm')
    + K.t(170, 114, v.k === 1 ? 'queda ∫ cos u du' : 'ese du no está en la integral', `s ${v.k === 1 ? 'to' : 'tf'}`);

  // 2 · ajustar la constante: x·cos(x²) contra c·sen(x²) y su derivada
  const P2 = IK.plano({ x0: 0, x1: 1.7, y0: -3, y1: 3 }, { x: 30, y: 28, w: 290, h: 150 });
  const ajusta = (v, K) => IK.ejes(K, P2, { dx: 0.5, dy: 1 }) + IK.curva(K, P2, x => x * Math.cos(x * x), 'lg gr')
    + K.t(36, 44, 'f = x·cos(x²)', 's tg', 'start') + K.f(v.d, IK.curva(K, P2, x => v.c * 2 * x * Math.cos(x * x), 'lf gr d')
      + K.t(36, 60, `derivada de ${N(v.c)}·sen(x²)`, 's tf', 'start'))
    + K.f(v.l, K.t(170, 206, '∫ e^(3x) dx = (1/3)·e^(3x) + C', 'ta'));
  const CS = ['1/3', '1/5', '1/15', '3', '5', '15'];
  const lineal = (v, K) => K.t(170, 30, '∫ (3x − 2)⁴ dx = c·(3x − 2)⁵ + C', 'ta') + K.t(170, 62, `c = ${CS[v.k]}`, '')
    + K.t(170, 90, `al derivar: ${CS[v.k]} · 5 · 3 · (3x − 2)⁴`, 's tm');

  // 3 · los límites viajan con la u: 3x²(x³ − 1) de 1 a 2 es u de 0 a 7
  const X3 = IK.plano({ x0: 0, x1: 2.2, y0: 0, y1: 90 }, { x: 34, y: 28, w: 290, h: 72 });
  const U3 = IK.plano({ x0: 0, x1: 8, y0: 0, y1: 8 }, { x: 34, y: 140, w: 290, h: 72 });
  const viaja = (v, K) => IK.ejes(K, X3, { dx: 0.5, dy: 40 }) + K.f(v.a, IK.area(K, X3, x => 3 * x * x * (x ** 3 - 1), 1, 2, 'fg'))
    + IK.curva(K, X3, x => 3 * x * x * (x ** 3 - 1), 'lg gr', 1, 2.2) + K.t(8, 16, 'en x: ∫ de 1 a 2 de 3x²(x³ − 1) dx', 's tg', 'start')
    + IK.ejes(K, U3, { dx: 1, dy: 4, etx: 'u' }) + K.f(v.b, IK.area(K, U3, u => u, 0, 7, 'fa')) + K.f(v.t, IK.area(K, U3, u => u, 1, 2, 'ff'))
    + IK.curva(K, U3, u => u, 'la gr') + K.t(8, 130, 'en u: ∫ u du', 's ta', 'start')
    + K.f(v.l, K.l(X3.X(1), X3.Y(0) + 4, U3.X(0), U3.Y(8), 'lf d') + K.l(X3.X(2), X3.Y(0) + 4, U3.X(7), U3.Y(8), 'lf d')
      + K.t(170, 244, 'x = 1 → u = 0      x = 2 → u = 7', 's tf'))
    + K.f(v.n, K.t(332, 52, 'área 24.5', 's to', 'end') + K.t(332, 164, 'área 24.5', 's to', 'end'))
    + K.f(v.t, K.t(332, 130, 'con 1 y 2: otra región', 's tf', 'end'));
  const XH = IK.plano({ x0: 0, x1: 3.2, y0: 0, y1: 1.2 }, { x: 34, y: 28, w: 290, h: 72 });
  const UH = IK.plano({ x0: 0, x1: 11, y0: 0, y1: 1.1 }, { x: 34, y: 140, w: 290, h: 72 });
  const limites = (v, K) => IK.ejes(K, XH, { dx: 1, dy: 1 }) + IK.area(K, XH, x => 2 * x / (x * x + 1), 0, 3, 'fg') + IK.curva(K, XH, x => 2 * x / (x * x + 1), 'lg gr')
    + K.t(8, 16, 'en x: ∫ de 0 a 3 de 2x / (x² + 1) dx', 's tg', 'start')
    + IK.ejes(K, UH, { dx: 1, dy: 1, etx: 'u' }) + (v.ub > v.ua && v.ua > 0 ? IK.area(K, UH, u => 1 / u, v.ua, v.ub, 'fa') : '')
    + IK.curva(K, UH, u => 1 / u, 'la gr', 0.9, 11) + K.t(8, 130, 'en u: ∫ de u₁ a u₂ de 1/u du', 's ta', 'start');

  // 4 · simetría: una par dobla, una impar se cancela
  const P4 = IK.plano({ x0: -2.5, x1: 2.5, y0: -3.5, y1: 4 }, { x: 20, y: 26, w: 300, h: 180 });
  const par = x => x * x / 2 + 1, impar = x => x ** 3 / 3;
  const simetria = (v, K) => IK.ejes(K, P4, { dx: 1, dy: 1 })
    + K.f((1 - v.i) * v.p, K.l(P4.X(0), P4.Y(-3.3), P4.X(0), P4.Y(3.8), 'lo d'))
    + K.f((1 - v.i) * v.L, IK.area(K, P4, par, -2, 0, 'fg') + IK.area(K, P4, par, 0, 2, 'fa') + K.t(P4.X(-1), P4.Y(0.6), 'A', 'tg') + K.t(P4.X(1), P4.Y(0.6), 'A', 'ta')
      + K.t(170, 226, 'de −2 a 2: A + A = 2A', 's to'))
    + K.f(1 - v.i, IK.curva(K, P4, par, 'la gr', -2.4, 2.4) + K.t(8, 16, 'par: f(x) = x²/2 + 1', 's ta', 'start'))
    + K.f(v.i * v.iL, IK.area(K, P4, impar, 0, 2, 'fo') + IK.area(K, P4, impar, -2, 0, 'ff') + K.t(P4.X(1.6), P4.Y(1), '+A', 'to') + K.t(P4.X(-1.6), P4.Y(-1.3), '−A', 'tf')
      + K.t(170, 226, 'de −2 a 2: A − A = 0', 's to'))
    + K.f(v.i, IK.curva(K, P4, impar, 'lf gr', -2.4, 2.4) + K.t(332, 16, 'impar: f(x) = x³/3', 's tf', 'end'));
  const P4b = IK.plano({ x0: -2.5, x1: 2.5, y0: -2, y1: 5 }, { x: 20, y: 26, w: 300, h: 130 });
  const cancela = (v, K) => IK.ejes(K, P4b, { dx: 1, dy: 1 }) + K.r(P4b.X(-2), P4b.Y(2), P4b.X(2) - P4b.X(-2), P4b.Y(0) - P4b.Y(2), 'fn')
    + K.l(P4b.X(-2), P4b.Y(2), P4b.X(2), P4b.Y(2), 'lo d') + IK.curva(K, P4b, x => x ** 3 - 3 * x + 2, 'la gr', -2.2, 2.2)
    + K.t(8, 16, '∫ de −2 a 2 de (x³ − 3x + 2) dx', 's ta', 'start') + K.t(332, 172, `tu valor: ${N(v.k)}`, 'tf', 'end');

  // 5 · problema: un cultivo que crece a razón 8t / (t² + 1)²
  const P5 = IK.plano({ x0: 0, x1: 1.2, y0: 0, y1: 3 }, { x: 30, y: 30, w: 190, h: 120 });
  const BAR = { x: 262, y: 30, w: 40, h: 120 };
  const cultivo = (v, K) => IK.ejes(K, P5, { dx: 0.5, dy: 1, etx: 't' }) + IK.area(K, P5, t => 8 * t / (t * t + 1) ** 2, 0, 1, 'fa')
    + IK.curva(K, P5, t => 8 * t / (t * t + 1) ** 2, 'la gr') + K.t(8, 16, 'crece a razón 8t / (t² + 1)² mil por hora', 's ta', 'start')
    + K.r(BAR.x, BAR.y, BAR.w, BAR.h, 'fc', 4) + K.r(BAR.x + 2, BAR.y + BAR.h - v.k / 6 * BAR.h, BAR.w - 4, v.k / 6 * BAR.h, 'fg', 3)
    + K.t(BAR.x + BAR.w / 2, 170, `${N(v.k)} mil`, 'tg');

  xpLec('int-9', [
    ['La cadena al revés',
      xpMira('dibujo', 'Derivar una función compuesta deja una **huella**: lo de adentro sale multiplicando. Integrar es leer esa huella.', { dib: cadena, v: { F: 0, f: 0, u: 0, c: 0 }, alto: 200 }, [
        ['Al derivar una función compuesta se multiplica: derivada de afuera por derivada de adentro.', { F: 1 }, '$\\tfrac{d}{dx}\\,e^{x^2} = e^{x^2} \\cdot 2x$'],
        ['La curva de abajo es e^(x²); la de arriba, su derivada: el mismo e^(x²) por 2x.', { f: 1 }],
        ['Al revés: si una integral trae 2x · e^(x²), ese 2x es la derivada de lo de adentro.', { u: 1 }],
        ['A lo de adentro se le da nombre: u = x². Entonces du = 2x dx, y los dos pedazos encajan.', { u: 2 }, '$u = x^2,\\quad du = 2x\\,dx$'],
        ['La integral se vuelve ∫ eᵘ du = eᵘ + C. Al devolver la x queda e^(x²) + C.', { c: 1 }, '$\\int 2x\\,e^{x^2}dx = \\int e^u\\,du = e^{x^2} + C$'],
        ['Son tres pasos: nombrar u y su du, integrar en u y devolver la x. Derivar comprueba.', {}],
      ], 'Si la integral trae una función de g(x) por g′(x), se nombra u = g(x), du = g′(x) dx, y se integra en u.'),
      xpHaz('dibujo', 'En $\\int 4x^3\\cos(x^4)\\,dx$, corre la regla hasta la **u** cuyo $du$ aparece completo en la integral.', { dib: eligeU, v: { k: 0 }, metas: { k: 1 }, alto: 180,
        manijas: [{ k: 'k', min: 0, max: 3, paso: 1, et: 'la u que eliges', rot: v => CAND[v.k] }],
        lee: v => `$u = ${CT[v.k]}$, $du = ${DT[v.k]}$`,
        dice: v => (v.k === 1 ? 'Sí: du = 4x³ dx está completo afuera y queda ∫ cos u du.' : 'Con esa u, su du no aparece tal cual en la integral.') },
        'Con $u = x^4$: $\\int \\cos u\\,du = \\operatorname{sen}(x^4) + C$.')],
    ['Ajustar las constantes',
      xpMira('dibujo', 'A veces el $du$ no está **completo**. Si lo que falta es solo un número, se acomoda.', { dib: ajusta, v: { c: 1, d: 0, l: 0 }, alto: 220 }, [
        ['En ∫ x · cos(x²) dx la u natural es x². Pero du = 2x dx, y aquí solo hay x dx.', {}, '$u = x^2,\\quad du = 2x\\,dx$'],
        ['No importa: x dx es la mitad de du. Los números se acomodan; las x, no.', {}, '$x\\,dx = \\tfrac{1}{2}\\,du$'],
        ['Sin el ajuste, sen(x²) no sirve: su derivada, punteada, sale el doble de la curva pedida.', { d: 1 }],
        ['Con la mitad, ½ · sen(x²), la derivada cae justo encima de la curva.', { c: 0.5 }, '$\\int x\\cos(x^2)\\,dx = \\tfrac{1}{2}\\operatorname{sen}(x^2) + C$'],
        ['Con algo lineal adentro pasa lo mismo: u = 3x da du = 3 dx, y se divide entre 3.', { l: 1 }],
        ['Regla corta: la integral de f(ax + b) es F(ax + b) dividida entre a. Se divide, nunca se multiplica.', {}, '$\\int f(ax + b)\\,dx = \\tfrac{1}{a}F(ax + b) + C$'],
      ], 'Si al du le falta un número, se compensa con su inverso; con ax + b adentro, se divide entre a.'),
      xpHaz('dibujo', 'Elige la constante $c$ para que $\\int (3x - 2)^4\\,dx = c\\,(3x - 2)^5 + C$.', { dib: lineal, v: { k: 0 }, metas: { k: 2 }, alto: 170,
        manijas: [{ k: 'k', min: 0, max: 5, paso: 1, et: 'c, el número de adelante', rot: v => CS[v.k] }],
        lee: v => `Al derivar: $${CS[v.k]} \\cdot 5 \\cdot 3\\,(3x - 2)^4$`,
        dice: v => (v.k === 2 ? 'Justo: 1/15 · 5 · 3 = 1, y la derivada es (3x − 2)⁴.' : 'Al derivar salen un 5 y un 3; c tiene que cancelar los dos.') },
        '$c = \\tfrac{1}{15}$: el 5 del exponente y el 3 de adentro se dividen.')],
    ['Los límites viajan con la u',
      xpMira('dibujo', 'En una integral **definida** también cambian los extremos: la misma área se mide en otra variable.', { dib: viaja, v: { a: 0, l: 0, b: 0, n: 0, t: 0 }, alto: 250 }, [
        ['En la integral de 1 a 2 de 3x²(x³ − 1) dx se toma u = x³ − 1.', {}, '$u = x^3 - 1,\\quad du = 3x^2\\,dx$'],
        ['Arriba está el área en x, de 1 a 2. Abajo se va a medir lo mismo en u.', { a: 1 }],
        ['Cuando x = 1, u = 0; cuando x = 2, u = 7. Los extremos viajan con la u.', { l: 1 }, '$u(1) = 0,\\quad u(2) = 7$'],
        ['Abajo queda el área bajo u, de 0 a 7: un triángulo de 7 por 7 entre 2.', { b: 1 }, '$\\int_0^7 u\\,du = \\tfrac{49}{2}$'],
        ['Las dos áreas valen 24.5: las franjas se estiran o se encogen, pero el área no cambia.', { n: 1 }],
        ['Error típico: dejar 1 y 2 como límites de u. Eso mide otra región, más pequeña.', { t: 1 }],
      ], 'Con u = g(x), la integral de a a b en x es la integral de g(a) a g(b) en u: los extremos cambian con la variable.'),
      xpHaz('dibujo', 'Para $\\int_0^3 \\tfrac{2x}{x^2 + 1}\\,dx$ con $u = x^2 + 1$, arrastra **u₁** y **u₂** a los límites nuevos.', { dib: limites, v: { ua: 0, ub: 3 }, metas: { ua: 1, ub: 10 }, alto: 250,
        manijas: [
          { k: 'ua', min: 0, max: 11, paso: 1, rot: () => 'u₁', en: v => [UH.X(v.ua), UH.Y(0)], de: x => UH.x(x) },
          { k: 'ub', min: 0, max: 11, paso: 1, rot: () => 'u₂', en: v => [UH.X(v.ub), UH.Y(0)], de: x => UH.x(x) }],
        lee: v => `$\\int_{${v.ua}}^{${v.ub}} \\tfrac{1}{u}\\,du$`,
        dice: v => (v.ua === 1 && v.ub === 10 ? 'Así es: x = 0 da u = 1 y x = 3 da u = 10.' : 'Pasa cada límite de x por la fórmula u = x² + 1.') },
        '$\\int_1^{10} \\tfrac{du}{u} = \\ln 10 \\approx 2.30$.')],
    ['Pares e impares',
      xpMira('dibujo', 'En un intervalo de $-a$ a $a$, la **forma** de la función puede ahorrarse la cuenta entera.', { dib: simetria, v: { p: 0, L: 0, i: 0, iL: 0 }, alto: 236 }, [
        ['Una función par se ve igual en un espejo puesto sobre el eje y: f(−x) = f(x).', { p: 1 }, '$f(x) = \\tfrac{x^2}{2} + 1$'],
        ['Las áreas de −2 a 0 y de 0 a 2 son iguales: de −a a a hay el doble.', { L: 1 }, '$\\int_{-a}^{a} f = 2\\int_0^a f$'],
        ['Una función impar da media vuelta: f(−x) = −f(x). Lo de la izquierda queda abajo.', { i: 1 }, '$f(x) = \\tfrac{x^3}{3}$'],
        ['Las dos áreas son iguales, pero una suma y la otra resta: la integral de −a a a da 0.', { iL: 1 }, '$\\int_{-a}^{a} f = 0$'],
        ['Solo vale en un intervalo simétrico, de −a a a, y con la función continua en él.', {}],
        ['Para reconocerlas: x², x⁴ y cos x son pares; x, x³ y sen x son impares.', {}],
      ], 'En [−a, a] una función par da el doble de la integral de 0 a a, y una impar da 0.'),
      xpHaz('dibujo', 'Corre la regla hasta el valor de $\\int_{-2}^{2} (x^3 - 3x + 2)\\,dx$. Separa lo impar de lo par.', { dib: cancela, v: { k: 0 }, metas: { k: 8 }, alto: 230,
        manijas: [{ k: 'k', min: 0, max: 16, paso: 1, et: 'el valor de la integral' }],
        lee: v => `Tu valor: $${v.k}$`,
        dice: v => (v.k === 8 ? 'Sí: x³ − 3x es impar y se cancela; queda el 2 por un ancho de 4.' : 'La parte impar se cancela; mira cuánto aporta el 2 de −2 a 2.') },
        '$x^3 - 3x$ es impar: aporta 0. Queda $\\int_{-2}^{2} 2\\,dx = 8$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un cultivo crece a razón de $\\tfrac{8t}{(t^2 + 1)^2}$ miles de células por hora. ¿Cuánto crece de $t = 0$ a $t = 1$? Ajusta la barra.', { dib: cultivo, v: { k: 5 }, metas: { k: 2 }, alto: 230,
        manijas: [{ k: 'k', min: 0, max: 6, paso: 0.5, et: 'crecimiento en miles' }],
        lee: v => `Crecimiento: $${v.k}$ mil`,
        dice: v => (v.k === 2 ? 'Exacto: con u = t² + 1, la integral de 1 a 2 de 4/u² du da 4(1 − ½) = 2.' : 'Usa u = t² + 1 y cambia los límites: t = 0 da u = 1 y t = 1 da u = 2.') },
        '$u = t^2 + 1$, $8t\\,dt = 4\\,du$: $\\int_1^2 \\tfrac{4}{u^2}\\,du = 4\\left(1 - \\tfrac{1}{2}\\right) = 2$ mil.')],
  ], 'Sustituir es la regla de la cadena al revés: u, du y límites nuevos. La simetría ahorra cuentas de −a a a.');
}
