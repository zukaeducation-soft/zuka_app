// Cálculo Integral · juegos de la lección int-7 «La función área» (spec 2026-12-07-curso-calculo-integral). La función
// g(x) = ∫ₐˣ f(t) dt acumula el área bajo f: sube donde f > 0, tiene su cumbre donde f pasa de positiva a negativa, se curva hacia
// arriba donde f crece, su derivada es f y, con límites que se mueven, entra la regla de la cadena. Armazones de figura-kit.js
// (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  // f lineal a trozos por sus puntos [[t, f(t)], …] (fuera de ellos se queda en el último valor).
  const lin = pts => t => {
    if (t <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (t <= pts[i][0] + 1e-12) { const [a, fa] = pts[i - 1], [b, fb] = pts[i]; return fa + (fb - fa) * (t - a) / (b - a); }
    return pts.at(-1)[1];
  };
  // ∫ₐᵇ f exacta para f lineal a trozos: trapecios entre los quiebres.
  const integ = (pts, a, b) => {
    if (b < a) return -integ(pts, b, a);
    const f = lin(pts), xs = [a, ...pts.map(q => q[0]).filter(x => x > a && x < b), b];
    let s = 0;
    for (let i = 1; i < xs.length; i++) s += (f(xs[i - 1]) + f(xs[i])) / 2 * (xs[i] - xs[i - 1]);
    return Math.round(s * 1e6) / 1e6;
  };
  const N = (v, d = 3) => INTK.num(v, d);                       // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);           // número para TeX
  const P_ = v => (v < 0 ? `(${T(v)})` : T(v));                  // con paréntesis si es negativo
  // Área con signo: lo de arriba del eje con `pos`, lo de abajo con `neg` (se parte en los quiebres y en los cruces con el eje).
  function areaSigno(K, P, pts, a, b, pos = 'fa', neg = 'ff') {
    if (!(b > a)) return '';
    const f = lin(pts), xs = [a, ...pts.map(q => q[0]).filter(x => x > a && x < b), b], cortes = [a];
    for (let i = 1; i < xs.length; i++) {
      const u = xs[i - 1], w = xs[i], fu = f(u), fw = f(w);
      if (fu * fw < 0) cortes.push(u + (w - u) * fu / (fu - fw));
      cortes.push(w);
    }
    let h = '';
    for (let i = 1; i < cortes.length; i++) {
      const u = cortes[i - 1], w = cortes[i];
      if (w - u < 1e-9) continue;
      h += INTK.area(K, P, f, u, w, f((u + w) / 2) >= 0 ? pos : neg, () => 0, 12);
    }
    return h;
  }
  // Recta por (c, yc) con pendiente m, recortada al cuadro del plano y a ±w de c: [xa, xb] o null.
  const trozoRecta = (P, c, yc, m, w) => {
    let xa = Math.max(P.x0, c - w), xb = Math.min(P.x1, c + w);
    if (m !== 0) { const q = [(P.y0 - yc) / m + c, (P.y1 - yc) / m + c].sort((u, v) => u - v); xa = Math.max(xa, q[0]); xb = Math.min(xb, q[1]); }
    return xb > xa ? [xa, xb] : null;
  };
  const recta = (K, P, c, yc, m, w, cls) => { const s = trozoRecta(P, c, yc, m, w); return s ? K.l(P.X(s[0]), P.Y(yc + m * (s[0] - c)), P.X(s[1]), P.Y(yc + m * (s[1] - c)), cls) : ''; };
  const rango = (pts, a, b, n = 80) => { let lo = Infinity, hi = -Infinity; for (let i = 0; i <= n; i++) { const g = integ(pts, a, a + (b - a) * i / n); lo = Math.min(lo, g); hi = Math.max(hi, g); } return [lo, hi]; };

  // ------------------------------------------------------------------------------- el área barrida: dónde llega g a un valor
  // Se arrastra x por el eje; el área de a a x se pinta en vivo (se pueden contar los cuadritos). Al comprobar sale g(x).
  //   params { pts, a, T: valor pedido, x0, x1, ini, sol, trampa (x donde f(x) = T), mira: [falta área, sobra área], ok }
  const B1 = { x0: 0, x1: 6.5, y0: 0, y1: 6.5 }, C1 = { x: 34, y: 26, w: 280, h: 190 };
  XG.figura('acumula-cuadritos', {
    ini: p => ({ x: p.ini }),
    manijas: p => { const P = INTK.plano(B1, C1); return [{ k: 'x', min: p.x0, max: p.x1, paso: 0.5, rot: () => 'x', en: v => [P.X(v.x), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.x === p.sol,
    sol: p => ({ x: p.sol }),
    texto: p => `$x = ${p.sol}$: $g(${p.sol}) = \\int_{${p.a}}^{${p.sol}} f(t)\\,dt = ${p.T}$`,
    alto: () => 250, pie: 'Arrastra x por el eje: el área desde a se pinta sola.',
    dib(v, K, p, f) {
      const P = INTK.plano(B1, C1), F = lin(p.pts), g = integ(p.pts, p.a, v.x), bien = Math.abs(g - p.T) < 1e-9;
      return INTK.ejes(K, P, { dx: 1, dy: 1, rejilla: true, etx: 't', ety: 'f' }) + INTK.area(K, P, F, p.a, v.x, 'fa') + INTK.curva(K, P, F, 'la gr')
        + K.l(P.X(p.a), P.Y(0), P.X(p.a), P.Y(F(p.a)) - 18, 'lm d') + K.t(P.X(p.a), P.Y(F(p.a)) - 22, `a = ${N(p.a)}`, 's tm')
        + K.t(8, 16, `meta: g(x) = ${N(p.T)}`, 's ta', 'start')
        + K.f(f, K.t(332, 16, `g(${N(v.x)}) = ${N(g)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end')
          + K.l(P.X(v.x), P.Y(0), P.X(v.x), P.Y(F(v.x)), 'lo gr'));
    },
    lee: (v, p) => `$g(${v.x}) = \\int_{${p.a}}^{${v.x}} f(t)\\,dt = ${T(integ(p.pts, p.a, v.x))}$`,
    aviso: (v, p) => { const g = integ(p.pts, p.a, v.x); return Math.abs(lin(p.pts)(v.x) - p.T) < 1e-9 ? p.trampa : g < p.T ? p.mira[0] : p.mira[1]; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------- la cumbre de la función área
  // Arriba f con el área con signo hasta x (en vivo); abajo, al comprobar, la gráfica de g. Se arrastra x a donde g es máxima.
  //   params { pts, a, x0, x1, ini, sol, fmax (x donde f es máxima), valles: [x donde g es mínima], trampa, valle, final, sube, baja, ok }
  const C2f = { x: 34, y: 14, w: 280, h: 108 }, C2g = { x: 34, y: 150, w: 280, h: 92 };
  const pf2 = p => INTK.plano({ x0: 0, x1: p.x1, y0: p.y0, y1: p.y1 }, C2f);
  const pg2 = p => { const [lo, hi] = rango(p.pts, p.a, p.x1); return INTK.plano({ x0: 0, x1: p.x1, y0: Math.min(0, lo) - 0.6, y1: hi + 0.8 }, C2g); };
  XG.figura('acumula-cumbre', {
    ini: p => ({ x: p.ini }),
    manijas: p => { const P = pf2(p); return [{ k: 'x', min: p.x0, max: p.x1, paso: 0.5, rot: () => 'x', en: v => [P.X(v.x), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.x === p.sol,
    sol: p => ({ x: p.sol }),
    texto: p => `$x = ${p.sol}$, donde $f$ pasa de positiva a negativa: $g(${p.sol}) = ${T(integ(p.pts, p.a, p.sol))}$`,
    alto: () => 256, pie: 'Arrastra x: arriba se pinta el área con su signo.',
    dib(v, K, p, f) {
      const P = pf2(p), G = pg2(p), F = lin(p.pts), gx = x => integ(p.pts, p.a, x);
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 't', ety: 'f' }) + areaSigno(K, P, p.pts, p.a, v.x) + INTK.curva(K, P, F, 'la gr')
        + INTK.ejes(K, G, { dx: 1, dy: 0, etx: 'x', ety: 'g' });
      h += K.f(1 - f, K.t(G.X(G.x1), G.caja.y + 12, 'g(x) sale al comprobar', 's tm', 'end'));
      const bien = v.x === p.sol;
      return h + K.f(f, INTK.curva(K, G, gx, 'lo gr', G.x0, G.x1) + K.c(G.X(v.x), G.Y(gx(v.x)), 5, bien ? 'fo' : 'fF')
        + K.l(P.X(v.x), P.Y(0), G.X(v.x), G.Y(gx(v.x)), 'lm d') + K.t(332, G.caja.y + 12, `g(${N(v.x)}) = ${N(gx(v.x))}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$g(${v.x}) = \\int_{${p.a}}^{${v.x}} f(t)\\,dt = ${T(integ(p.pts, p.a, v.x))}$`,
    aviso: (v, p) => {
      const fx = lin(p.pts)(v.x);
      if (p.valles.includes(v.x)) return p.valle;
      if (v.x === p.fmax) return p.trampa;
      if (v.x === p.x1) return p.final;
      return fx > 1e-9 ? p.sube : fx < -1e-9 ? p.baja : p.final;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------- leer g desde la gráfica de f: rótulos por tramo
  // Tres tramos de f; para cada uno se arrastra si g sube o baja (fila 1) y hacia dónde se curva (fila 2).
  //   params { pts, x1, tramos: [[a, b] × 3], metas (6: fila 1 y fila 2), fichas, mira: [fila 1, fila 2], trampas, ok }
  const CX = [62, 170, 278], C3 = { x: 34, y: 12, w: 280, h: 108 };
  const p3 = p => INTK.plano({ x0: 0, x1: p.x1, y0: p.y0, y1: p.y1 }, C3);
  XG.rotula('acumula-lee-grafica', {
    slots: () => [166, 214].flatMap(y => CX.map(x => ({ x, y, w: 96, h: 36 }))),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 236,
    texto: p => p.tramos.map((t, i) => `${'ABC'[i]}: ${p.metas[i]}, ${p.metas[i + 3]}`).join('; '),
    fondo(K, p, f) {
      const P = p3(p), F = lin(p.pts);
      let h = p.tramos.map(([a, b], i) => K.r(P.X(a), C3.y, P.X(b) - P.X(a), C3.h, 'fc', 0) + K.t((P.X(a) + P.X(b)) / 2, C3.y + 12, 'ABC'[i], 's ta')).join('');
      h += INTK.ejes(K, P, { dx: 1, dy: 1, etx: 't', ety: 'f' }) + INTK.curva(K, P, F, 'la gr');
      h += CX.map((x, i) => K.t(x, 142, `tramo ${'ABC'[i]}`, 's tm')).join('');
      // Al comprobar: la gráfica de g = ∫₀ˣ f, a otra escala vertical, encima de f.
      const [lo, hi] = rango(p.pts, 0, p.x1), G = INTK.plano({ x0: 0, x1: p.x1, y0: lo - (hi - lo) * 0.1, y1: hi + (hi - lo) * 0.25 }, C3);
      return h + K.f(f, INTK.curva(K, G, x => integ(p.pts, 0, x), 'lo gr d') + K.t(G.X(p.x1) - 4, G.Y(integ(p.pts, 0, p.x1)) - 8, 'g', 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || `${p.mira[i < 3 ? 0 : 1]} Revisa el tramo ${'ABC'[i % 3]}.`; },
    bien: p => p.ok,
  });

  // -------------------------------------------------------------------------- la pendiente de g en c es f(c): g′ = f
  // Arriba f; abajo g = ∫ₐˣ f con su tangente en c, que se inclina con la regla. Al comprobar sale la pendiente buena.
  //   params { pts, a, c, x1, m0, sol, trampa (pendiente = g(c)), mira, ok }
  const C4f = { x: 34, y: 14, w: 280, h: 84 }, C4g = { x: 34, y: 122, w: 280, h: 92 };
  const pf4 = p => INTK.plano({ x0: 0, x1: p.x1, y0: p.y0, y1: p.y1 }, C4f);
  const pg4 = p => { const [lo, hi] = rango(p.pts, p.a, p.x1); return INTK.plano({ x0: 0, x1: p.x1, y0: Math.min(0, lo) - 0.5, y1: hi + 0.6 }, C4g); };
  XG.figura('acumula-pendiente', {
    ini: p => ({ m: p.m0 }),
    manijas: () => [{ k: 'm', min: -3, max: 3, paso: 0.5, et: 'pendiente de la recta tangente a g en c' }],
    ok: (v, p) => v.m === p.sol,
    sol: p => ({ m: p.sol }),
    texto: p => `$g'(${p.c}) = f(${p.c}) = ${p.sol}$`,
    alto: () => 280,
    dib(v, K, p, f) {
      const P = pf4(p), G = pg4(p), F = lin(p.pts), gx = x => integ(p.pts, p.a, x), gc = gx(p.c), bien = v.m === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 't', ety: 'f' }) + INTK.curva(K, P, F, 'la gr')
        + INTK.ejes(K, G, { dx: 1, dy: 0, etx: 'x', ety: 'g' }) + INTK.curva(K, G, gx, 'lg gr')
        + K.l(P.X(p.c), P.caja.y, P.X(p.c), G.caja.y + G.caja.h, 'lm d') + K.t(P.X(p.c) + 4, G.caja.y + G.caja.h - 4, 'c', 's tm', 'start')
        + K.c(P.X(p.c), P.Y(F(p.c)), 4, 'fk') + recta(K, G, p.c, gc, v.m, 1.6, 'lf gr') + K.c(G.X(p.c), G.Y(gc), 5, 'fk');
      return h + K.f(f, (bien ? '' : recta(K, G, p.c, gc, p.sol, 1.6, 'lo d')) + K.t(332, G.caja.y + 6, `g′(${N(p.c)}) = f(${N(p.c)}) = ${N(p.sol)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$g'(${p.c}) = f(${p.c}) = ${p.sol}$; tu pendiente: $${v.m}$`,
    aviso: (v, p) => (Math.abs(v.m - integ(p.pts, p.a, p.c)) < 1e-9 ? p.trampa : p.mira),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------ límite de arriba que se mueve: regla de la cadena
  // h(x) = ∫ₐ^{xⁿ} f(t) dt. Se arrastran las dos piezas de h′(x) = f(□)·□. Al comprobar, la franja que gana el área crece
  // n·xⁿ⁻¹ veces más que x.   params { h, fn, n, u (texto de xⁿ), metas: [u, u′], fichas, mira, trampas, ok }
  const C5 = { x: 30, y: 36, w: 280, h: 70 };
  XG.rotula('acumula-cadena-limite', {
    slots: () => [{ x: 182, y: 158, w: 74, h: 38 }, { x: 290, y: 158, w: 74, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 182,
    texto: p => `$h'(x) = \\${p.fn}(x^${p.n}) \\cdot ${p.n}x^${p.n - 1}$`,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 2, y0: -0.2, y1: 1.2 }, C5), F = t => Math[p.fn](t), u0 = 1, u1 = 1.1 ** p.n;
      let h = K.t(170, 20, p.h, 's ta') + INTK.ejes(K, P, { dx: 0.5, dy: 0, etx: 't', ety: '' }) + INTK.area(K, P, F, 0, u0, 'fa') + INTK.curva(K, P, F, 'la gr')
        + K.t(P.X(0.5), P.Y(F(0.5)) - 8, `${p.fn} t`, 's ta');
      h += K.t(140, 164, `h′(x) = ${p.fn}(`, 'ta', 'end') + K.t(234, 164, ') ·', 'ta');
      return h + K.f(f, INTK.area(K, P, F, u0, u1, 'fo') + K.t(170, 128, `x: 1 → 1.1   ${p.u}: 1 → ${N(u1)}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------ dos límites que se mueven: lo que entra y lo que sale
  // G(x) = ∫ₓ^{kx} f(t) dt; la ventana [c, kc] se ve sobre f. Se elige G′(c) con la regla. Al comprobar, la ventana avanza: por la
  // derecha entra una franja k veces más ancha y por la izquierda sale otra.   params { pts, k, c, x1, y0, y1, d0, min, max, sol, trampas, mira, ok }
  const C6 = { x: 34, y: 34, w: 280, h: 140 };
  const p6 = p => INTK.plano({ x0: 0, x1: p.x1, y0: p.y0, y1: p.y1 }, C6);
  XG.figura('acumula-ventana', {
    ini: p => ({ d: p.d0 }),
    manijas: p => [{ k: 'd', min: p.min, max: p.max, paso: 1, et: `G′(${p.c}), el ritmo al que cambia G` }],
    ok: (v, p) => v.d === p.sol,
    sol: p => ({ d: p.sol }),
    texto: p => { const F = lin(p.pts); return `$G'(${p.c}) = ${p.k}f(${p.k * p.c}) - f(${p.c}) = ${p.k} \\cdot ${P_(F(p.k * p.c))} - ${P_(F(p.c))} = ${p.sol}$`; },
    alto: () => 250,
    dib(v, K, p, f) {
      const P = p6(p), F = lin(p.pts), c = p.c, kc = p.k * c, hh = 0.25 * f;
      let h = K.t(8, 16, `G(x) = ∫ f(t) dt, de t = x a t = ${p.k}x`, 's ta', 'start')
        + INTK.ejes(K, P, { dx: 1, dy: 1, etx: 't', ety: 'f' }) + INTK.area(K, P, F, c + hh, kc + p.k * hh, 'fa') + INTK.curva(K, P, F, 'la gr');
      h += K.l(P.X(c), P.Y(P.y1), P.X(c), P.Y(P.y0), 'lm d') + K.l(P.X(kc), P.Y(P.y1), P.X(kc), P.Y(P.y0), 'lm d')
        + K.t(P.X(c), P.Y(P.y1) - 4, `x = ${c}`, 's tm') + K.t(P.X(kc), P.Y(P.y1) - 4, `${p.k}x = ${kc}`, 's tm');
      const fc = F(c), fk = F(kc), bien = v.d === p.sol;
      return h + K.f(f, INTK.area(K, P, F, c, c + hh, 'ff') + INTK.area(K, P, F, kc, kc + p.k * hh, 'fo')
        + K.t(332, 16, `G′(${c}) = ${p.k}·${N(fk)} − ${N(fc)} = ${N(p.sol)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const F = lin(p.pts); return `Entra $${p.k} f(${p.k * p.c}) = ${p.k} \\cdot ${P_(F(p.k * p.c))}$, sale $f(${p.c}) = ${T(F(p.c))}$; tu valor: $${v.d}$`; },
    aviso: (v, p) => p.trampas?.[String(v.d)] || p.mira,
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------- en movimiento: el tanque que se llena con el caudal integrado
  // Caudal r(t) en L/min (puede ser negativo: sale agua) y V₀ litros al empezar. Se fija el minuto en que el agua queda en la
  // raya de N litros y al soltar corre el tiempo: el área bajo r se pinta y el tanque sube o baja con ella.
  //   tiro { q, pts, V0, N, T, Tmax, Vmax, otra (aviso si el agua pasa por N en otro momento) }
  const CT = { x: 30, y: 30, w: 176, h: 140 }, TQ = { x: 246, y: 30, w: 76, h: 140 };
  const V = (t, s) => t.V0 + integ(t.pts, 0, s);
  const pr = t => { const ys = t.pts.map(q => q[1]); return INTK.plano({ x0: 0, x1: t.Tmax, y0: Math.min(0, ...ys) - 0.5, y1: Math.max(0, ...ys) + 0.5 }, CT); };
  const yT = (t, v) => TQ.y + TQ.h - v / t.Vmax * TQ.h;
  XG.tiros('acumula-tanque', {
    perilla: t => ({ et: 'minuto en que el agua queda en la raya', min: 0, max: t.Tmax, cara: v => v, lee: v => `${v} min` }),
    meta: t => t.T, alto: 200, ms: 1800, pie: 'Fija el minuto y suelta: el tiempo corre.',
    dib(t, v, K, p, f) {
      const P = pr(t), F = lin(t.pts), s = v == null ? 0 : v * f, Vs = V(t, s);
      let h = INTK.ejes(K, P, { dx: t.Tmax > 6 ? 2 : 1, dy: 2, etx: 't', ety: 'r(t)' }) + K.t(CT.x, 16, 'caudal en L/min', 's tm', 'start');
      h += areaSigno(K, P, t.pts, 0, s) + INTK.curva(K, P, F, 'la gr');
      if (v != null) h += K.l(P.X(s), P.Y(P.y0), P.X(s), P.Y(P.y1), 'lm d');
      h += K.r(TQ.x, TQ.y, TQ.w, TQ.h, 'fn', 4) + K.r(TQ.x, yT(t, Vs), TQ.w, TQ.y + TQ.h - yT(t, Vs), 'fa', 2)
        + K.l(TQ.x - 6, yT(t, t.N), TQ.x + TQ.w + 6, yT(t, t.N), 'lo gr') + K.t(TQ.x - 8, yT(t, t.N) + 4, `${t.N} L`, 's to', 'end')
        + K.t(TQ.x + TQ.w / 2, 16, 'tanque', 's tm') + K.t(TQ.x + TQ.w / 2, TQ.y + TQ.h + 16, `${N(Vs, 1)} L`, 's tm');
      if (v == null) return h;
      const bien = v === t.T;
      return h + K.t(CT.x, 194, `t = ${N(s, 1)} min`, 's tm', 'start') + K.f(f * 3 - 2, K.t(CT.x + CT.w, 194, `a los ${v} min: ${N(V(t, v), 1)} L`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const Vv = V(t, v); return Math.abs(Vv - t.N) < 1e-9 ? t.otra : `A los ${v} min el tanque tiene ${N(Vv, 2)} L, ${Vv > t.N ? 'más' : 'menos'} de ${t.N}.`; },
    cuenta: t => `$${t.V0} + \\int_0^{${t.T}} r(t)\\,dt = ${t.V0} + ${P_(integ(t.pts, 0, t.T))} = ${t.N}$`,
  });
})();
