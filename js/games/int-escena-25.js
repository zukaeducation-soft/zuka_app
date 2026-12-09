// Cálculo Integral · juegos de la lección int-25 «Trabajo y resortes» (spec 2026-12-07-curso-calculo-integral). Con fuerza
// constante W = F·d; con fuerza que cambia, W = ∫ F(x) dx es el área bajo la gráfica de la fuerza. Ley de Hooke F = kx, con x
// medido desde la longitud natural; cables que se enrollan (la fuerza es el peso de lo que todavía cuelga). Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  // f lineal a trozos por sus puntos [[x, f(x)], …] (fuera de ellos se queda en el último valor).
  const lin = pts => t => {
    if (t <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (t <= pts[i][0] + 1e-12) { const [a, fa] = pts[i - 1], [b, fb] = pts[i]; return fa + (fb - fa) * (t - a) / (b - a); }
    return pts.at(-1)[1];
  };
  // ∫ₐᵇ f exacta para f lineal a trozos.
  const integ = (pts, a, b) => {
    if (b < a) return -integ(pts, b, a);
    const f = lin(pts), xs = [a, ...pts.map(q => q[0]).filter(x => x > a && x < b), b];
    let s = 0;
    for (let i = 1; i < xs.length; i++) s += (f(xs[i - 1]) + f(xs[i])) / 2 * (xs[i] - xs[i - 1]);
    return Math.round(s * 1e6) / 1e6;
  };
  const R = v => Math.round(v * 1e6) / 1e6;
  const N = (v, d = 3) => INTK.num(v, d);
  const T = v => String(R(v));
  const ok1 = (a, b) => Math.abs(a - b) < 1e-9;
  // Resorte horizontal en zigzag de x0 a x1 a la altura y.
  const resorte = (K, x0, x1, y, cls = 'la gr', vueltas = 9, amp = 7) => {
    const q = [[x0, y], [x0 + 6, y]], w = x1 - x0 - 12;
    for (let i = 0; i < vueltas * 2; i++) q.push([x0 + 6 + w * (i + 0.5) / (vueltas * 2), y + (i % 2 ? amp : -amp)]);
    q.push([x1 - 6, y], [x1, y]);
    return K.pl(q, cls);
  };
  // Resorte vertical de y0 (abajo) a y1 (arriba) en x.
  const resorteV = (K, x, y0, y1, cls = 'la gr', vueltas = 7, amp = 9) => {
    const q = [[x, y0], [x, y0 - 4]], h = y0 - y1 - 8;
    for (let i = 0; i < vueltas * 2; i++) q.push([x + (i % 2 ? amp : -amp), y0 - 4 - h * (i + 0.5) / (vueltas * 2)]);
    q.push([x, y1 + 4], [x, y1]);
    return K.pl(q, cls);
  };
  const pared = (K, x, y0, y1) => { let h = K.l(x, y0, x, y1, 'lm gr'); for (let y = y0 + 4; y < y1; y += 8) h += K.l(x - 6, y + 6, x, y, 'lm'); return h; };
  // Malacate en lo alto de un muro: tambor en (x, y) y el cable que cuelga `colgado` píxeles.
  const malacate = (K, x, y, colgado, alto = 150) => K.r(8, y - 6, 26, alto, 'fn', 0) + K.l(8, y - 6, x + 12, y - 6, 'lm gr') + K.c(x, y + 4, 10, 'fk')
    + K.c(x, y + 4, 3, 'fn') + K.l(x + 10, y + 4, x + 10, y + 4 + colgado, 'la gr');

  // ----------------------------------------------------------------------------- el trabajo es el área bajo la fuerza
  // Una caja empujada con la fuerza F(x) de la gráfica (constante un tramo y luego decreciente). Se arrastra hasta dónde llega la
  // caja; el área bajo F hasta ahí se pinta. Al comprobar sale W.
  //   params { pts, W, x0, x1, ini, sol, trampa (x con F(0)·x = W), trampaTxt, mira: [falta, sobra], ok }
  const B1 = { x0: 0, x1: 6.5, y0: 0, y1: 48 }, C1 = { x: 44, y: 52, w: 248, h: 148 };
  XG.figura('trabajo-area-bajo-fuerza', {
    ini: p => ({ x: p.ini }),
    manijas: p => { const P = INTK.plano(B1, C1); return [{ k: 'x', min: p.x0, max: p.x1, paso: 0.5, rot: () => 'x', en: v => [P.X(v.x), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.x === p.sol,
    sol: p => ({ x: p.sol }),
    texto: p => `$x = ${p.sol}$ m: $W = \\int_0^{${p.sol}} F(x)\\,dx = ${p.W}$ J`,
    alto: () => 236, pie: 'Arrastra x: el área bajo la fuerza se pinta sola.',
    dib(v, K, p, f) {
      const P = INTK.plano(B1, C1), F = lin(p.pts), W = integ(p.pts, 0, v.x), bien = ok1(W, p.W), cx = P.X(v.x);
      let h = K.l(P.X(0), 36, P.X(6.5), 36, 'lm') + K.r(cx - 22, 18, 22, 18, 'fk', 2) + K.ar(cx - 44, 27, cx - 24, 27, 'lo gr');
      h += INTK.ejes(K, P, { dx: 1, dy: 10, rejilla: true, etx: 'x (m)', ety: 'F (N)' }) + INTK.area(K, P, F, 0, v.x, 'fa') + INTK.curva(K, P, F, 'la gr');
      h += K.t(332, 14, `meta: W = ${p.W} J`, 's ta', 'end');
      return h + K.f(f, K.l(P.X(v.x), P.Y(0), P.X(v.x), P.Y(F(v.x)), 'lo gr') + K.t(P.X(6.5), P.Y(44), `W = ${N(W, 2)} J ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$W = \\int_0^{${v.x}} F(x)\\,dx = ${T(integ(p.pts, 0, v.x))}$ J`,
    aviso: (v, p) => (v.x === p.trampa ? p.trampaTxt : integ(p.pts, 0, v.x) < p.W ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------------------------------- ley de Hooke: k con un dato
  // Arriba el resorte: suelto mide L0 y una fuerza F lo sostiene en L. Abajo, la recta F = kx contra el estiramiento x; se elige k
  // con la regla. Al comprobar aparece el dato en la gráfica: (L − L0, F).
  //   params { L0, L, F, kmin, kmax, paso, ini, sol, xmax, ymax, trampas: { k: aviso }, mira: [k chico, k grande], ok }
  const C2 = { x: 46, y: 104, w: 246, h: 104 };
  const pl2 = p => INTK.plano({ x0: 0, x1: p.xmax, y0: 0, y1: p.ymax }, C2);
  const esc2 = p => 250 / p.L;   // píxeles por metro del dibujo del resorte
  XG.figura('resorte-halla-k', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: p.kmin, max: p.kmax, paso: p.paso, et: 'constante k del resorte (N/m)' }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => `$k = \\tfrac{F}{x} = \\tfrac{${p.F}}{${T(p.L - p.L0)}} = ${p.sol}$ N/m`,
    alto: () => 274,
    dib(v, K, p, f) {
      const P = pl2(p), e = esc2(p), x0 = 30, x = R(p.L - p.L0), bien = v.k === p.sol;
      let h = pared(K, x0, 14, 58) + K.l(x0, 72, x0 + p.L0 * e, 72, 'lm d') + K.t(x0 + p.L0 * e / 2, 68, `suelto: ${N(p.L0 * 100)} cm`, 's tm')
        + resorte(K, x0, x0 + p.L * e, 36) + K.c(x0 + p.L * e + 6, 36, 6, 'fk') + K.ar(x0 + p.L * e + 12, 36, x0 + p.L * e + 40, 36, 'lo gr')
        + K.t(x0 + p.L * e + 26, 26, `${p.F} N`, 's to') + K.l(x0 + p.L * e, 50, x0 + p.L * e, 88, 'lm d') + K.t(x0 + p.L * e, 98, `${N(p.L * 100)} cm`, 's tm');
      h += INTK.ejes(K, P, { dx: p.xmax > 0.1 ? 0.04 : 0.02, dy: 10, etx: 'x (m)', ety: 'F (N)' }) + INTK.curva(K, P, t => v.k * t, 'lf gr', 0, p.xmax);
      return h + K.f(f, K.c(P.X(x), P.Y(p.F), 5, 'fo') + K.t(P.X(x) + 8, P.Y(p.F) + 14, `(${N(x)}, ${p.F})`, 's to', 'start')
        + (bien ? '' : INTK.curva(K, P, t => p.sol * t, 'lo d', 0, p.xmax))
        + K.t(332, C2.y + 8, `k = ${v.k} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const x = R(p.L - p.L0); return `Con $k = ${v.k}$: $F = kx = ${v.k} \\cdot ${T(x)} = ${T(v.k * x)}$ N; el dato es $${p.F}$ N`; },
    aviso: (v, p) => p.trampas[String(v.k)] || (v.k * (p.L - p.L0) < p.F ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- el trabajo de un tramo, desde la longitud natural
  // El resorte (natural L0 cm, constante k N/m) ya mide a cm; se arrastra su extremo hasta la longitud b en que el trabajo hecho
  // desde a vale W. La gráfica es F contra la longitud: la recta arranca en L0. Al comprobar sale W.
  //   params { L0, k, a, W, bmin, bmax, ini, sol, trampa (b con k/2(b² − a²) = W usando longitudes), trampaTxt, mira, ok }
  const B3 = { x0: 0, x1: 42, y0: 0, y1: 160 }, C3 = { x: 44, y: 86, w: 250, h: 124 };
  const W3 = (p, b) => R(p.k / 2 * (((b - p.L0) / 100) ** 2 - ((p.a - p.L0) / 100) ** 2));
  XG.figura('resorte-desde-natural', {
    ini: p => ({ b: p.ini }),
    manijas: p => { const P = INTK.plano(B3, C3); return [{ k: 'b', min: p.bmin, max: p.bmax, paso: 1, rot: () => 'L', en: v => [P.X(v.b), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.b === p.sol,
    sol: p => ({ b: p.sol }),
    texto: p => `$L = ${p.sol}$ cm: $W = \\int_{${T((p.a - p.L0) / 100)}}^{${T((p.sol - p.L0) / 100)}} ${p.k}x\\,dx = ${p.W}$ J`,
    alto: () => 250, pie: 'Arrastra L, el largo final del resorte.',
    dib(v, K, p, f) {
      const P = INTK.plano(B3, C3), F = L => (L > p.L0 ? p.k * (L - p.L0) / 100 : 0), W = W3(p, v.b), bien = ok1(W, p.W);
      let h = pared(K, P.X(0), 18, 58) + resorte(K, P.X(0), P.X(v.b), 38) + K.c(P.X(v.b) + 5, 38, 5, 'fk')
        + K.l(P.X(p.L0), 22, P.X(p.L0), 70, 'lm d') + K.t(P.X(p.L0), 16, 'natural', 's tm') + K.l(P.X(p.a), 50, P.X(p.a), 70, 'lf d') + K.t(P.X(p.a), 80, `${p.a} cm`, 's tf');
      h += INTK.ejes(K, P, { dx: 5, dy: 50, etx: 'L (cm)', ety: 'F (N)' }) + INTK.area(K, P, F, p.a, v.b, 'fa') + INTK.curva(K, P, F, 'la gr');
      h += K.t(332, 14, `meta: W = ${p.W} J`, 's ta', 'end');
      return h + K.f(f, K.t(332, 32, `W = ${N(W, 2)} J ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$W = \\tfrac{${p.k}}{2}\\left(${T((v.b - p.L0) / 100)}^2 - ${T((p.a - p.L0) / 100)}^2\\right) = ${T(W3(p, v.b))}$ J`,
    aviso: (v, p) => (v.b === p.trampa ? p.trampaTxt : W3(p, v.b) < p.W ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------- el cable que se enrolla
  // Un malacate enrolla un cable de L m que pesa ρ N/m. Se arrastra cuántos metros y se han enrollado; el cable se acorta y bajo
  // F(y) = ρ(L − y) se pinta el trabajo hecho. Al comprobar sale W(y).
  //   params { L, rho, W, ymin, ymax, ini, sol, trampas: { y: aviso }, mira: [falta, sobra], ok }
  const C4 = { x: 118, y: 26, w: 176, h: 172 };
  const pl4 = p => INTK.plano({ x0: 0, x1: p.L, y0: 0, y1: p.rho * p.L * 1.1 }, C4);
  const W4 = (p, y) => R(p.rho * (p.L * y - y * y / 2));
  XG.figura('cable-que-se-enrolla', {
    ini: p => ({ y: p.ini }),
    manijas: p => { const P = pl4(p); return [{ k: 'y', min: p.ymin, max: p.ymax, paso: 0.5, rot: () => 'y', en: v => [P.X(v.y), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.y === p.sol,
    sol: p => ({ y: p.sol }),
    texto: p => `$y = ${p.sol}$ m: $W = \\int_0^{${p.sol}} ${p.rho}(${p.L} - y)\\,dy = ${p.W}$ J`,
    alto: () => 240, pie: 'Arrastra y, los metros ya enrollados.',
    dib(v, K, p, f) {
      const P = pl4(p), F = y => p.rho * (p.L - y), W = W4(p, v.y), bien = ok1(W, p.W), e = 170 / p.L, colg = (p.L - v.y) * e;
      let h = malacate(K, 56, 22, colg, 196) + K.r(60, 26 + colg, 12, 7, 'fk', 2) + K.t(78, 34 + colg, `${N(p.L - v.y, 1)} m`, 's tm', 'start');
      h += INTK.ejes(K, P, { dx: p.L > 16 ? 5 : 4, dy: p.rho * p.L > 70 ? 20 : 10, etx: 'y (m)', ety: 'F (N)' }) + INTK.area(K, P, F, 0, v.y, 'fa') + INTK.curva(K, P, F, 'la gr');
      h += K.t(332, 14, `meta: W = ${p.W} J`, 's ta', 'end');
      return h + K.f(f, K.l(P.X(v.y), P.Y(0), P.X(v.y), P.Y(F(v.y)), 'lo gr') + K.t(332, 30, `W = ${N(W, 2)} J ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$W = \\int_0^{${v.y}} ${p.rho}(${p.L} - y)\\,dy = ${T(W4(p, v.y))}$ J`,
    aviso: (v, p) => p.trampas[String(v.y)] || (W4(p, v.y) < p.W ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------------- cable con carga: armar la integral
  // W = ∫ (□ + □) dy con y de 0 a □: el límite de arriba, el peso del cable que todavía cuelga y el del balde. Al comprobar el malacate
  // enrolla todo y sale el trabajo.   params { L, rho, carga, metas, fichas, trampas, mira: [3], ok }
  const SL5 = [{ x: 278, y: 212, w: 96, h: 36 }, { x: 62, y: 212, w: 96, h: 36 }, { x: 170, y: 212, w: 96, h: 36 }];
  XG.rotula('cable-con-carga', {
    slots: () => SL5, fichas: p => p.fichas, metas: p => p.metas, alto: () => 236,
    texto: p => `$W = \\int_0^{${p.L}} \\left[${p.rho}(${p.L} - y) + ${p.carga}\\right]dy = ${R(p.rho * p.L * p.L / 2)} + ${p.carga * p.L} = ${R(p.rho * p.L * p.L / 2 + p.carga * p.L)}$ J`,
    fondo(K, p, f) {
      const e = 84 / p.L, colg = (1 - f) * p.L * e;
      let h = malacate(K, 56, 18, colg, 126) + K.p([[58, 22 + colg], [74, 22 + colg], [72, 36 + colg], [60, 36 + colg]], 'fk') + K.t(78, 34 + colg, `${p.carga} N`, 's tm', 'start');
      h += K.t(120, 30, `cable: ${p.L} m, ${p.rho} N por metro`, 's ta', 'start') + K.t(120, 50, `balde: ${p.carga} N`, 's ta', 'start')
        + K.t(120, 76, 'y = metros ya enrollados', 's tm', 'start');
      h += K.t(170, 152, 'W = ∫ ( ▢ + ▢ ) dy, con y de 0 a ▢', 'ta') + K.t(62, 186, 'cable que cuelga', 's tm') + K.t(170, 186, 'balde', 's tm') + K.t(278, 186, 'y llega hasta', 's tm');
      const cab = R(p.rho * p.L * p.L / 2), bal = p.carga * p.L;
      return h + K.f(f, K.t(120, 102, `W = ${cab} + ${bal} = ${cab + bal} J`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------------------------- la longitud natural con dos datos
  // Estirar de a a b cuesta W1 y de b a c cuesta W2. Se arrastra la longitud natural L0; la recta F = k(L − L0) se ajusta para que
  // el primer tramo cueste W1 y se ven los dos trapecios. Al comprobar sale lo que cuesta el segundo.
  //   params { a, b, c, W1, W2, min, max, ini, sol, trampaTxt (L0 = 0), mira: [corto, largo], ok }
  const B6 = { x0: 0, x1: 44, y0: 0, y1: 40 }, C6 = { x: 44, y: 40, w: 250, h: 152 };
  const k6 = (p, L0) => 2 * p.W1 / (((p.b - L0) / 100) ** 2 - ((p.a - L0) / 100) ** 2);
  const W6 = (p, L0) => R(k6(p, L0) / 2 * (((p.c - L0) / 100) ** 2 - ((p.b - L0) / 100) ** 2));
  XG.figura('resorte-longitud-natural', {
    ini: p => ({ L0: p.ini }),
    manijas: p => { const P = INTK.plano(B6, C6); return [{ k: 'L0', min: p.min, max: p.max, paso: 1, rot: () => 'L₀', en: v => [P.X(v.L0), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.L0 === p.sol,
    sol: p => ({ L0: p.sol }),
    texto: p => `$L_0 = ${p.sol}$ cm, $k = ${R(k6(p, p.sol))}$ N/m`,
    alto: () => 230, pie: 'Arrastra L₀, la longitud del resorte suelto.',
    dib(v, K, p, f) {
      const P = INTK.plano(B6, C6), k = k6(p, v.L0), F = L => (L > v.L0 ? k * (L - v.L0) / 100 : 0), W2 = W6(p, v.L0), bien = ok1(W2, p.W2);
      let h = K.t(8, 16, `de ${p.a} a ${p.b} cm: ${p.W1} J · de ${p.b} a ${p.c} cm: ${p.W2} J`, 's ta', 'start');
      h += INTK.ejes(K, P, { dx: 5, dy: 10, etx: 'L (cm)', ety: 'F (N)' }) + INTK.area(K, P, F, p.a, p.b, 'fa') + INTK.area(K, P, F, p.b, p.c, 'fo')
        + INTK.curva(K, P, F, 'la gr', v.L0, 44) + K.t(P.X((p.a + p.b) / 2), P.Y(F((p.a + p.b) / 2)) - 8, '1.º', 's ta') + K.t(P.X((p.b + p.c) / 2), P.Y(F((p.b + p.c) / 2)) - 8, '2.º', 's to');
      return h + K.f(f, K.t(P.X(1), P.Y(34), `2.º tramo: ${N(W2, 2)} J ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start') + K.t(P.X(1), P.Y(28), `k = ${N(k, 1)} N/m`, 's tm', 'start'));
    },
    lee: (v, p) => `Con $L_0 = ${v.L0}$ cm, el segundo tramo cuesta $${T(W6(p, v.L0))}$ J; el dato es $${p.W2}$ J`,
    aviso: (v, p) => (v.L0 === 0 ? p.trampaTxt : W6(p, v.L0) < p.W2 ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: el lanzador de resorte
  // Se fija cuántos centímetros se comprime el resorte; al soltar, el trabajo ½kx² se vuelve altura (mgh, g = 10) y la bola sube.
  //   tiro { q, k (N/m), m (kg), h (m), x (cm, la respuesta) }
  const SU = 206, TUBO = 180, PX = 70;   // suelo, x del tubo, píxeles por metro de altura
  const Wl = (t, v) => R(t.k / 2 * (v / 100) ** 2), Hl = (t, v) => R(Wl(t, v) / (t.m * 10));
  XG.tiros('resorte-lanzador', {
    perilla: () => ({ et: 'cuánto comprimes el resorte (cm)', min: 0, max: 20, cara: v => v, lee: v => `${v} cm` }),
    meta: t => t.x, alto: 220, ms: 1700, pie: 'Comprime el resorte y suelta.',
    dib(t, v, K, p, f) {
      const c = v == null ? 0 : v, suelta = Math.min(1, f / 0.15), alto = 60 - 2 * c * (1 - suelta), hm = v == null ? 0 : Hl(t, v);
      const vuela = f <= 0.15 ? 0 : hm * (1 - (1 - (f - 0.15) / 0.85) ** 2), yb = SU - alto - 9 - vuela * PX, yh = SU - 69 - t.h * PX;
      let h = K.l(20, SU, 320, SU, 'lm gr') + K.l(TUBO - 16, SU, TUBO - 16, SU - 70, 'lm') + K.l(TUBO + 16, SU, TUBO + 16, SU - 70, 'lm')
        + resorteV(K, TUBO, SU, SU - alto) + K.c(TUBO, yb, 9, 'fk');
      h += K.l(TUBO - 40, yh, TUBO + 60, yh, 'lo gr') + K.t(TUBO + 64, yh + 4, `meta: ${t.h} m`, 's to', 'start')
        + K.t(12, 20, `k = ${t.k} N/m`, 's tm', 'start') + K.t(12, 38, `bola: ${t.m} kg`, 's tm', 'start');
      if (v == null) return h;
      const bien = v === t.x;
      return h + K.t(12, 62, `x = ${v} cm`, 's ta', 'start') + K.f(f * 3 - 2, K.t(12, 82, `W = ${N(Wl(t, v), 3)} J`, 's ta', 'start')
        + K.t(12, 100, `sube ${N(hm, 2)} m`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    falla: (t, v) => {
      const hm = Hl(t, v);
      return v === 0 ? 'Sin comprimir el resorte no guarda trabajo: la bola no sube.' : `Con ${v} cm el resorte guarda ${N(Wl(t, v), 3)} J y la bola sube ${N(hm, 2)} m, ${hm > t.h ? 'más' : 'menos'} de ${t.h} m.`;
    },
    cuenta: t => `$W = \\int_0^{${T(t.x / 100)}} ${t.k}x\\,dx = ${T(Wl(t, t.x))}$ J $= mgh = ${t.m} \\cdot 10 \\cdot ${t.h}$`,
  });
})();
