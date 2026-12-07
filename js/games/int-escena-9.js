// Cálculo Integral · juegos de la lección int-9 «Sustitución y simetría» (spec 2026-12-07-curso-calculo-integral).
// La sustitución es la regla de la cadena al revés: se nombra lo de adentro (u), su derivada se vuelve du, se ajustan las
// constantes y, en una integral definida, los límites viajan con la u. La simetría ahorra cuentas: una par dobla, una impar
// se cancela. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) con el kit INTK y las piezas XPK.
(() => {
  const N = INTK.num;
  const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉', '-': '₋' };
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const sb = n => String(n).split('').map(c => SUB[c] ?? c).join('');
  const sp = n => String(n).split('').map(c => SUP[c] ?? c).join('');
  const tn = v => String(Math.round(v * 100) / 100);   // número para TeX (con guion como signo)
  // «1/8» → 0.125; «4» → 4
  const val = s => (String(s).includes('/') ? +String(s).split('/')[0] / +String(s).split('/')[1] : +s);
  const tfr = s => (String(s).includes('/') ? `\\tfrac{${String(s).split('/')[0]}}{${String(s).split('/')[1]}}` : String(s));
  // Un número racional pequeño en TeX: 2, \tfrac{1}{2}, \tfrac{3}{4}…
  const tq = r => {
    for (let d = 1; d <= 64; d++) { const n = Math.round(r * d); if (Math.abs(n / d - r) < 1e-9) return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\tfrac{${Math.abs(n)}}{${d}}`; }
    return tn(r);
  };

  // ------------------------------------------------------------------------------------- qué parte es la u
  // Tres integrales; a cada una se le arrastra la u que la vuelve ∫ f(u) du. Al comprobar sale su du y la integral nueva.
  //   params { ints, metas, fichas, du: [lo que queda en u], texu: [u en TeX], mira: [3], trampas, ok }
  const yU = i => 34 + i * 62;
  XG.rotula('sustituye-elige-u', {
    slots: p => p.ints.map((_, i) => ({ x: 284, y: yU(i), w: 96, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 196,
    texto: p => p.texu.map(t => `$u = ${t}$`).join('; '),
    fondo: (K, p, f) => p.ints.map((s, i) => K.t(8, yU(i) + 2, s, '', 'start') + K.t(228, yU(i) + 5, 'u =', 'ta', 'end')
      + K.f(f, K.t(8, yU(i) + 22, p.du[i], 's to', 'start')) + (i ? K.l(8, yU(i) - 31, 332, yU(i) - 31, 'ls') : '')).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- el ajuste de constantes
  // La primitiva es c · G(x); se elige c con la regla. Mientras se responde se ve la curva c·G; al comprobar entra su
  // derivada (punteada) encima del integrando.  v { k }  (índice de cs)
  //   params { fn, cs: ['1/16', …], k, k0, trampas: { índice: aviso }, mira, ok }
  const FN = {
    'x-cubo': { f: x => x * (x * x + 1) ** 3, G: x => (x * x + 1) ** 4, m: 8, fx: 'x·(x² + 1)³', Gx: '(x² + 1)⁴', ft: 'x\\,(x^2+1)^3', Gt: '(x^2+1)^4',
      B: { x0: 0, x1: 1.1, y0: 0, y1: 12 }, dx: 0.5, dy: 4 },
    'x2-cos': { f: x => x * x * Math.cos(x ** 3), G: x => Math.sin(x ** 3), m: 3, fx: 'x²·cos(x³)', Gx: 'sen(x³)', ft: 'x^2\\cos(x^3)', Gt: '\\operatorname{sen}(x^3)',
      B: { x0: 0, x1: 1.6, y0: -3, y1: 3 }, dx: 0.5, dy: 1 },
  };
  const PA = F => INTK.plano(F.B, { x: 34, y: 34, w: 290, h: 130 });
  XG.figura('sustituye-ajusta-constante', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: 0, max: p.cs.length - 1, paso: 1, et: 'c, el número de adelante', rot: v => p.cs[Math.round(v.k)] }],
    ok: (v, p) => v.k === p.k,
    sol: p => ({ k: p.k }),
    texto: p => { const F = FN[p.fn]; return `$${tfr(p.cs[p.k])}\\,${F.Gt} + C$`; },
    alto: () => 240, pie: 'Corre c por la regla.',
    dib(v, K, p, f) {
      const F = FN[p.fn], P = PA(F), k = Math.round(v.k), c = val(p.cs[k]), bien = k === p.k;
      let h = INTK.ejes(K, P, { dx: F.dx, dy: F.dy }) + INTK.curva(K, P, F.f, 'lg gr') + INTK.curva(K, P, x => c * F.G(x), 'la gr')
        + K.t(8, 16, `f(x) = ${F.fx}`, 's tg', 'start') + K.t(332, 16, `F(x) = ${p.cs[k]}·${F.Gx}`, 's ta', 'end');
      return h + K.f(f, INTK.curva(K, P, x => c * F.m * F.f(x), 'lf gr d')
        + K.t(332, 34, `F′(x) = ${N(c * F.m, 3)}·${F.fx} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const F = FN[p.fn], c = val(p.cs[v.k]); return `Con $c = ${tfr(p.cs[v.k])}$: $F'(x) = ${tq(c * F.m)}\\,${F.ft}$`; },
    aviso: (v, p) => p.trampas?.[v.k] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------------- lo de adentro lineal: un solo factor
  // Tres primitivas de f(ax + b) con un hueco adelante; se arrastra el número que las hace correctas.
  //   params { filas: [[izquierda, derecha]], metas, fichas, deriv: [comprobación], texu, mira, trampas, ok }
  const yL = i => 36 + i * 64;
  XG.rotula('sustituye-factor-lineal', {
    slots: p => p.filas.map((_, i) => ({ x: 200, y: yL(i), w: 64, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 200,
    texto: p => p.texu.join('; '),
    fondo: (K, p, f) => p.filas.map(([a, b], i) => K.t(162, yL(i) + 5, a, '', 'end') + K.t(238, yL(i) + 5, b, 's', 'start')
      + K.f(f, K.t(8, yL(i) + 33, `derivando: ${p.deriv[i]}`, 's to', 'start')) + (i ? K.l(8, yL(i) - 25, 332, yL(i) - 25, 'ls') : '')).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------------------- los límites viajan con la u
  // Arriba, ∫ de a a b de f(g(x))·g′(x) dx; abajo, f(u). Se arrastran u₁ y u₂ por el eje u. Al comprobar se ven las flechas
  // de x a u y las dos áreas.  v { ua, ub }
  //   params { fn, a, b, u0: [ua, ub], mira: [abajo, arriba], trampa (límites de x sin cambiar), ok }
  const FL = {
    raiz: { fx: x => 2 * x * Math.sqrt(x * x + 1), fu: Math.sqrt, g: x => x * x + 1, F: u => 2 / 3 * u ** 1.5, tx: '2x·√(x² + 1)', tu: '√u', tut: '\\sqrt{u}',
      Bx: { x0: 0, x1: 2.2, y0: 0, y1: 10 }, dyx: 5, Bu: { x0: 0, x1: 10, y0: 0, y1: 3.4 } },
    raiz3: { fx: x => 3 * x * x * Math.sqrt(x ** 3 + 1), fu: Math.sqrt, g: x => x ** 3 + 1, F: u => 2 / 3 * u ** 1.5, tx: '3x²·√(x³ + 1)', tu: '√u', tut: '\\sqrt{u}',
      Bx: { x0: 0, x1: 2.2, y0: 0, y1: 40 }, dyx: 20, Bu: { x0: 0, x1: 10, y0: 0, y1: 3.4 } },
  };
  const PX = F => INTK.plano(F.Bx, { x: 34, y: 30, w: 290, h: 84 });
  const PU = F => INTK.plano(F.Bu, { x: 34, y: 168, w: 290, h: 72 });
  const areaU = (F, a, b) => (a >= 0 && b >= 0 ? F.F(b) - F.F(a) : NaN);
  XG.figura('sustituye-cambia-limites', {
    ini: p => ({ ua: p.u0[0], ub: p.u0[1] }),
    manijas: p => { const P = PU(FL[p.fn]); return [
      { k: 'ua', min: 0, max: 10, paso: 1, rot: () => 'u₁', en: v => [P.X(v.ua), P.Y(0)], de: x => P.x(x) },
      { k: 'ub', min: 0, max: 10, paso: 1, rot: () => 'u₂', en: v => [P.X(v.ub), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => { const F = FL[p.fn]; return v.ua === F.g(p.a) && v.ub === F.g(p.b); },
    sol: p => { const F = FL[p.fn]; return { ua: F.g(p.a), ub: F.g(p.b) }; },
    texto: p => { const F = FL[p.fn]; return `$\\int_{${F.g(p.a)}}^{${F.g(p.b)}} ${F.tut}\\,du \\approx ${tn(F.F(F.g(p.b)) - F.F(F.g(p.a)))}$`; },
    alto: () => 276, pie: 'Arrastra u₁ y u₂ por el eje de abajo.',
    dib(v, K, p, f) {
      const F = FL[p.fn], X = PX(F), U = PU(F), ua = Math.round(v.ua), ub = Math.round(v.ub), A = F.F(F.g(p.b)) - F.F(F.g(p.a)), B = ub > ua ? areaU(F, ua, ub) : 0;
      const bien = ua === F.g(p.a) && ub === F.g(p.b);
      let h = INTK.ejes(K, X, { dx: 0.5, dy: F.dyx }) + INTK.area(K, X, F.fx, p.a, p.b, 'fg') + INTK.curva(K, X, F.fx, 'lg gr')
        + K.t(8, 16, `en x: ∫${sb(p.a)}${sp(p.b)} ${F.tx} dx`, 's tg', 'start')
        + INTK.ejes(K, U, { dx: 1, dy: 1, etx: 'u' }) + INTK.area(K, U, F.fu, ua, ub, 'fa') + INTK.curva(K, U, F.fu, 'la gr')
        + K.t(8, 150, `en u: ∫ de u₁ a u₂ de ${F.tu} du`, 's ta', 'start');
      const fl = K.l(X.X(p.a), X.Y(0) + 4, U.X(F.g(p.a)), U.Y(F.Bu.y1), 'lf d') + K.l(X.X(p.b), X.Y(0) + 4, U.X(F.g(p.b)), U.Y(F.Bu.y1), 'lf d');
      return h + K.f(f, fl + K.t(332, 46, `área ≈ ${N(A)}`, 's to', 'end')
        + K.t(332, 166, ub > ua ? `área ≈ ${N(B)} ${bien ? '✓' : '✗'}` : 'sin área ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const F = FL[p.fn]; return v.ub > v.ua ? `$\\int_{${v.ua}}^{${v.ub}} ${F.tut}\\,du \\approx ${tn(areaU(F, v.ua, v.ub))}$` : `$u_1 = ${v.ua}$ y $u_2 = ${v.ub}$: no queda un intervalo`; },
    aviso: (v, p) => { const F = FL[p.fn]; return v.ua === p.a && v.ub === p.b ? p.trampa : v.ua !== F.g(p.a) ? p.mira[0] : p.mira[1]; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- simetría: la otra mitad en el espejo
  // Se ve la mitad derecha (una poligonal por x = 0, 1, 2, 3); se arrastran los puntos de x = −1, −2, −3 para que f sea par o
  // impar. Al comprobar salen las áreas de cada lado y la integral de −3 a 3.  v { l1, l2, l3 }
  //   params { modo: 'par' | 'impar', d: [f(0), f(1), f(2), f(3)], trampa (el reflejo del otro tipo), mira, ok }
  const PE = INTK.plano({ x0: -3.5, x1: 3.5, y0: -4.5, y1: 4.5 }, { x: 16, y: 26, w: 308, h: 196 });
  const espejo = (p, k) => (p.modo === 'par' ? p.d[k] : -p.d[k]);
  const trap = ys => ys.slice(1).reduce((s, y, i) => s + (y + ys[i]) / 2, 0);   // trapecios de ancho 1
  const tramos = (K, xs, ys, cls) => xs.slice(1).map((x, i) => K.p([[PE.X(xs[i]), PE.Y(0)], [PE.X(xs[i]), PE.Y(ys[i])], [PE.X(x), PE.Y(ys[i + 1])], [PE.X(x), PE.Y(0)]], cls)).join('');
  XG.figura('simetria-espejo', {
    ini: () => ({ l1: 0, l2: 0, l3: 0 }),
    manijas: () => [1, 2, 3].map(k => ({ k: `l${k}`, min: -4, max: 4, paso: 1, en: v => [PE.X(-k), PE.Y(v[`l${k}`])], de: (x, y) => PE.y(y) })),
    ok: (v, p) => [1, 2, 3].every(k => v[`l${k}`] === espejo(p, k)),
    sol: p => ({ l1: espejo(p, 1), l2: espejo(p, 2), l3: espejo(p, 3) }),
    texto: p => `$f(-1) = ${espejo(p, 1)},\\; f(-2) = ${espejo(p, 2)},\\; f(-3) = ${espejo(p, 3)}$`,
    alto: () => 250, pie: 'Arrastra los tres puntos de la izquierda, hacia arriba o hacia abajo.',
    dib(v, K, p, f) {
      const L = [3, 2, 1].map(k => Math.round(v[`l${k}`])), ysL = [...L, p.d[0]], xsL = [-3, -2, -1, 0], xsR = [0, 1, 2, 3];
      const AL = trap(ysL), AR = trap(p.d), bien = L.every((y, i) => y === espejo(p, 3 - i));
      let h = INTK.ejes(K, PE, { dx: 1, dy: 2 }) + K.t(8, 16, `f es ${p.modo}`, 's ta', 'start');
      h += K.f(f, tramos(K, xsL, ysL, 'fg') + tramos(K, xsR, p.d, 'fa'));
      h += K.pl(xsR.map((x, i) => [PE.X(x), PE.Y(p.d[i])]), 'la gr') + K.pl(xsL.map((x, i) => [PE.X(x), PE.Y(ysL[i])]), 'lg gr d');
      h += xsR.map((x, i) => K.c(PE.X(x), PE.Y(p.d[i]), 4, 'fa')).join('');
      return h + K.f(f, K.t(PE.X(-1.5), 244, `izquierda: ${N(AL)}`, 's tg') + K.t(PE.X(1.5), 244, `derecha: ${N(AR)}`, 's ta')
        + K.t(332, 16, `∫ de −3 a 3 = ${N(AL + AR)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const ysL = [v.l3, v.l2, v.l1, p.d[0]]; return `$\\int_{-3}^{0} f \\approx ${tn(trap(ysL))}$ y $\\int_{0}^{3} f \\approx ${tn(trap(p.d))}$`; },
    aviso: (v, p) => {
      const otro = [1, 2, 3].every(k => v[`l${k}`] === (p.modo === 'par' ? -p.d[k] : p.d[k]));
      return otro && p.d.slice(1).some(y => y) ? p.trampa : p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------------- simetría: lo que se cancela
  // f impar; se arrastra el extremo izquierdo c (negativo) hasta que ∫ de c a b de f valga 0. Mientras se responde se ven las
  // áreas de arriba y de abajo; al comprobar, sus valores y el intervalo simétrico.  v { c }
  //   params { fn, b, c (la respuesta), c0, min, mira: [falta cancelar, se pasó], trampas: { valor: aviso }, ok }
  const FI = { cubica: { f: x => x ** 3 - x, F: x => x ** 4 / 4 - x * x / 2, tx: 'x³ − x' } };
  const PI2 = INTK.plano({ x0: -2.75, x1: 2.5, y0: -7, y1: 7 }, { x: 24, y: 30, w: 300, h: 180 });
  XG.figura('simetria-cancela-impar', {
    ini: p => ({ c: p.c0 }),
    manijas: p => [{ k: 'c', min: p.min, max: 0, paso: 0.25, rot: () => 'c', en: v => [PI2.X(v.c), PI2.Y(0)], de: x => PI2.x(x) }],
    ok: (v, p) => Math.abs(v.c - p.c) < 1e-9,
    sol: p => ({ c: p.c }),
    texto: p => `$c = ${p.c}$: $\\int_{${p.c}}^{${p.b}} f(x)\\,dx = 0$`,
    alto: () => 240, pie: 'Arrastra c por el eje.',
    dib(v, K, p, f) {
      const F = FI[p.fn], c = Math.round(v.c * 4) / 4, I = F.F(p.b) - F.F(c), bien = Math.abs(c - p.c) < 1e-9;
      let h = INTK.ejes(K, PI2, { dx: 1, dy: 2 }) + K.t(8, 16, `f(x) = ${F.tx}, impar`, 's tm', 'start')
        + INTK.area(K, PI2, x => Math.max(0, F.f(x)), c, p.b, 'fa') + INTK.area(K, PI2, x => Math.min(0, F.f(x)), c, p.b, 'fg')
        + INTK.curva(K, PI2, F.f, 'lm gr') + K.l(PI2.X(p.b), PI2.Y(-6.5), PI2.X(p.b), PI2.Y(6.5), 'lm d');
      return h + K.f(f, K.l(PI2.X(-p.b), PI2.Y(-6.5), PI2.X(-p.b), PI2.Y(6.5), 'lo d') + K.t(PI2.X(0), 228, `de −${p.b} a ${p.b} se cancela`, 's to')
        + K.t(332, 16, `∫ de c a ${p.b} = ${N(I)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const F = FI[p.fn]; return `$\\int_{${v.c}}^{${p.b}} f(x)\\,dx = ${tn(F.F(p.b) - F.F(v.c))}$`; },
    aviso: (v, p) => p.trampas?.[String(v.c)] || (v.c > p.c ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: los litros que entran
  // Un caudal r(t) llena un tanque. Se pone la marca de litros y, al soltar, el área bajo r(t) se acumula y el agua sube.
  //   tiro { q, fn, r (litros), max, trampas: { valor: aviso }, cu (la cuenta en TeX) }
  const RT = {
    pol: { r: t => 6 * t * (t * t + 1) ** 2, tx: '6t(t² + 1)²', T: [0, 1], y1: 25, dx: 0.5, dy: 10 },
    raiz: { r: t => 8 * t / Math.sqrt(t * t + 16), tx: '8t / √(t² + 16)', T: [0, 3], y1: 5, dx: 1, dy: 2 },
    lin: { r: t => 3 * (2 * t + 1) ** 2, tx: '3(2t + 1)²', T: [0, 1], y1: 28, dx: 0.5, dy: 10 },
  };
  const TQ = { x: 244, y: 28, w: 72, h: 112 };
  XG.tiros('sustituye-llena-tanque', {
    perilla: t => ({ et: 'Marca: litros que entrarán', min: 0, max: t.max, cara: v => v, lee: v => `${v} L` }),
    meta: t => t.r, alto: 170, ms: 1700, pie: 'Fija la marca de litros y suelta: el agua empieza a entrar.',
    dib(t, v, K, p, f) {
      const R = RT[t.fn], [t0, t1] = R.T, P = INTK.plano({ x0: t0, x1: t1, y0: 0, y1: R.y1 }, { x: 30, y: 28, w: 170, h: 112 });
      const tf = t0 + (t1 - t0) * f, A = f > 0 ? INTK.suma(R.r, t0, tf, 200, 'medio') : 0, Y = L => TQ.y + TQ.h - L / t.max * TQ.h;
      let h = INTK.ejes(K, P, { dx: R.dx, dy: R.dy, etx: 't', ety: '' }) + K.t(8, 16, `r(t) = ${R.tx} L/min`, 's ta', 'start')
        + K.r(TQ.x, TQ.y, TQ.w, TQ.h, 'fc', 4) + K.t(TQ.x + TQ.w / 2, 18, 'tanque', 's tm');
      if (f > 0) h += INTK.area(K, P, R.r, t0, tf, 'fa');
      h += INTK.curva(K, P, R.r, 'la gr');
      if (v == null) return h;
      const bien = v === t.r, lleno = Math.min(A, t.max);
      if (A > 0) h += K.r(TQ.x + 2, Y(lleno), TQ.w - 4, lleno / t.max * TQ.h - 2, f >= 1 ? (bien ? 'fo' : 'ff') : 'fa', 2);
      h += K.l(TQ.x - 6, Y(v), TQ.x + TQ.w + 6, Y(v), 'lf gr') + K.t(TQ.x - 8, Y(v) + 4, `${v}`, 's tf', 'end');
      return h + K.f(f * 3 - 2, K.t(TQ.x + TQ.w / 2, 158, `entraron ${N(A, 1)} L`, `s ${bien ? 'to' : 'tf'}`));
    },
    falla: (t, v) => t.trampas?.[v] || (v > t.r ? `El agua no llegó a tu marca de ${v} L: entró menos.` : `El agua pasó tu marca de ${v} L: entró más.`),
    cuenta: t => t.cu,
  });
})();
