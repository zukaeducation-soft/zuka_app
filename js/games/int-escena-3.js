// Cálculo Integral · juegos de la lección int-3 «La integral definida» (spec 2026-12-07-curso-calculo-integral). La integral es
// el límite de las sumas de Riemann; mide el área neta (lo de abajo del eje resta) y, si la región es una figura conocida, se
// calcula con geometría. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);
  const pol = c => x => c.reduce((s, a, k) => s + a * x ** k, 0);   // c = [c0, c1, c2…]: c0 + c1·x + c2·x²…
  const cerca = (a, b) => Math.abs(a - b) < 1e-9;

  // ----------------------------------------------------------------------------------- una suma de Riemann con signo
  // f = pol(c) en [a, b] con n rectángulos (extremos derechos); se arrastra cuánto suman los de arriba, los de abajo y Rₙ.
  //   params { c, a, b, n, B: cuadro del plano, et: [rótulo de cada lugar], metas, fichas, exacta, mira, trampas, ok }
  const yR = i => 46 + i * 66;
  const cajaR = { x: 30, y: 22, w: 190, h: 170 };
  XG.rotula('riemann-con-signo', {
    slots: p => p.metas.map((_, i) => ({ x: 284, y: yR(i), w: 92, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => `arriba $${p.metas[0]}$, abajo $${p.metas[1]}$ y $R_{${p.n}} = ${p.metas[2]}$`.replace(/−/g, '-'),
    fondo(K, p, f) {
      const P = INTK.plano(p.B, cajaR), g = pol(p.c), dx = (p.b - p.a) / p.n;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 }) + INTK.rects(K, P, g, p.a, p.b, p.n, 'der', 'fa', 'ff') + INTK.curva(K, P, g, 'lg gr', p.a, p.b);
      h += p.et.map((e, i) => K.t(284, yR(i) - 25, e, 's tm')).join('');
      return h + K.f(f, Array.from({ length: p.n }, (_, i) => {
        const x = p.a + (i + 1) * dx, y = g(x);
        return K.t(P.X(x - dx / 2), y >= 0 ? P.Y(y) - 5 : P.Y(y) + 14, N(y * dx), `s ${y >= 0 ? 'ta' : 'tf'}`);
      }).join('') + K.t(8, 210, `la integral exacta vale ${N(p.exacta)}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- área neta: se corre el límite b hasta que dé 0
  // f(x) = m·x + c (una recta que cruza el eje); se arrastra b hasta que ∫ de 0 a b de f valga 0.  v { b }
  //   params { m, c, B, bmax, b0, funi (texto de la escena), ftex (TeX), trampa (aviso si b se queda en el cruce), ok }
  const cajaN = { x: 34, y: 34, w: 270, h: 150 };
  const PN = p => INTK.plano(p.B, cajaN);
  const FN = (p, b) => p.m * b * b / 2 + p.c * b;              // ∫ de 0 a b de (m x + c)
  XG.figura('area-neta-limite', {
    ini: p => ({ b: p.b0 }),
    manijas: p => [{ k: 'b', min: 0.5, max: p.bmax, paso: 0.5, rot: () => 'b', en: v => [PN(p).X(v.b), PN(p).Y(0)], de: x => PN(p).x(x) }],
    ok: (v, p) => cerca(FN(p, v.b), 0),
    sol: p => ({ b: -2 * p.c / p.m }),
    texto: p => `$b = ${-2 * p.c / p.m}$`,
    alto: () => 214, pie: 'Arrastra b por el eje.',
    dib(v, K, p, f) {
      const P = PN(p), g = x => p.m * x + p.c, r = -p.c / p.m, b = v.b;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 }) + K.t(332, 18, `f(x) = ${p.funi}`, 's ta', 'end');
      if (f < 0.01) h += INTK.area(K, P, g, 0, b, 'fg');
      else {
        const pos = x => Math.max(0, g(x)), neg = x => Math.min(0, g(x));
        h += K.f(f, INTK.area(K, P, pos, 0, b, 'fa') + INTK.area(K, P, neg, 0, b, 'ff'));
        const z = Math.min(r, b), A1 = FN(p, z), A2 = FN(p, b) - A1;   // de 0 al cruce y del cruce a b
        h += K.f(f, K.t(P.X(z / 2), A1 >= 0 ? P.Y(0) - 8 : P.Y(0) + 18, N(A1), `s ${A1 >= 0 ? 'ta' : 'tf'}`)
          + (b > r ? K.t(P.X((r + b) / 2), A2 >= 0 ? P.Y(0) - 8 : P.Y(0) + 18, N(A2), `s ${A2 >= 0 ? 'ta' : 'tf'}`) : '')
          + K.t(8, 18, `∫ de 0 a ${N(b)} = ${N(FN(p, b))}`, `s ${cerca(FN(p, b), 0) ? 'to' : 'tf'}`, 'start'));
      }
      h += INTK.curva(K, P, g, 'la gr');
      return h + K.l(P.X(b), P.Y(P.y0), P.X(b), P.Y(P.y1), 'lm d');
    },
    lee: (v, p) => `$\\int_0^{${v.b}} (${p.ftex})\\,dx = ${N(FN(p, v.b)).replace('−', '-')}$`,
    aviso: (v, p) => {
      const F = FN(p, v.b);
      if (cerca(v.b, -p.c / p.m)) return p.trampa;
      return `Con b = ${N(v.b)} la integral da ${N(F)}, no 0: ${(F < 0) === (p.c < 0) ? 'todavía no se compensan las dos partes; corre b a la derecha' : 'la segunda parte ya pesa más; corre b a la izquierda'}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- piezas: triángulos y semicírculos con signo
  // f hecha de segmentos { a, b, ya, yb } y semicírculos { c, r, s } (s = 1 arriba, −1 abajo). Se arrastra el valor de cada
  // integral con signo.  params { piezas, B, et, metas, fichas, valores (para mostrar), mira, trampas, ok }
  const cajaP = { x: 22, y: 26, w: 206, h: 160 };
  const enPieza = (q, x) => (q.r == null ? q.ya + (q.yb - q.ya) * (x - q.a) / (q.b - q.a) : q.s * Math.sqrt(Math.max(0, q.r * q.r - (x - q.c) ** 2)));
  const ab = q => (q.r == null ? [q.a, q.b] : [q.c - q.r, q.c + q.r]);
  XG.rotula('integral-por-piezas', {
    slots: p => p.metas.map((_, i) => ({ x: 284, y: yR(i), w: 92, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => p.et.map((e, i) => `${e} = $${p.metas[i].replace(/π/g, '\\pi ').replace(/−/g, '-')}$`).join('; '),
    fondo(K, p, f) {
      const P = INTK.plano(p.B, cajaP);
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 });
      for (const q of p.piezas) {
        const [a, b] = ab(q), g = x => enPieza(q, x), signo = q.r == null ? q.ya + q.yb : q.s;
        h += INTK.area(K, P, g, a, b, f > 0.5 ? (signo >= 0 ? 'fa' : 'ff') : 'fg', () => 0, 120) + INTK.curva(K, P, g, 'la gr', a, b);
      }
      h += p.et.map((e, i) => K.t(284, yR(i) - 25, e, 's tm')).join('');
      return h + K.f(f, p.piezas.map((q, i) => {
        const [a, b] = ab(q), y = q.r == null ? (q.ya + q.yb) / 3 : q.s * q.r * 0.45;
        return K.t(P.X((a + b) / 2), P.Y(y) + 5, p.valores[i], `s ${p.valores[i].includes('−') ? 'tf' : 'ta'}`);
      }).join(''));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------- trapecio con signo: se arrastra la altura del final de la recta
  // La recta va de (0, y0) a (L, h); se arrastra h hasta que ∫ de 0 a L valga la meta. ∫ = (y0 + h)/2 · L.  v { h }
  //   params { L, y0, meta, hmin, hmax, h0, B, sin2 (aviso de olvidar el ½), positiva (aviso de dar la meta con signo cambiado), ok }
  const cajaT = { x: 40, y: 20, w: 250, h: 200 };
  const PT = p => INTK.plano(p.B, cajaT);
  const IT = (p, h) => (p.y0 + h) / 2 * p.L;
  XG.figura('area-neta-trapecio', {
    ini: p => ({ h: p.h0 }),
    manijas: p => [{ k: 'h', min: p.hmin, max: p.hmax, paso: 0.5, rot: () => 'h', en: v => [PT(p).X(p.L), PT(p).Y(v.h)], de: (x, y) => PT(p).y(y) }],
    ok: (v, p) => cerca(IT(p, v.h), p.meta),
    sol: p => ({ h: 2 * p.meta / p.L - p.y0 }),
    texto: p => `$h = ${2 * p.meta / p.L - p.y0}$`,
    alto: () => 240, pie: 'Arrastra el final de la recta hacia arriba o hacia abajo.',
    dib(v, K, p, f) {
      const P = PT(p), g = x => p.y0 + (v.h - p.y0) * x / p.L;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 }) + K.t(8, 236, `meta: ∫ de 0 a ${p.L} = ${N(p.meta)}`, 's tm', 'start');
      if (f < 0.01) h += INTK.area(K, P, g, 0, p.L, 'fg');
      else {
        const r = g(p.L) < 0 !== p.y0 < 0 ? p.y0 * p.L / (p.y0 - v.h) : p.L, A1 = (p.y0 + g(r)) / 2 * r, A2 = IT(p, v.h) - A1;
        h += K.f(f, INTK.area(K, P, x => Math.max(0, g(x)), 0, p.L, 'fa') + INTK.area(K, P, x => Math.min(0, g(x)), 0, p.L, 'ff')
          + K.t(P.X(r / 2), A1 >= 0 ? P.Y(0) - 8 : P.Y(0) + 18, N(A1), `s ${A1 >= 0 ? 'ta' : 'tf'}`)
          + (r < p.L ? K.t(P.X((r + p.L) / 2), A2 >= 0 ? P.Y(0) - 8 : P.Y(0) + 18, N(A2), `s ${A2 >= 0 ? 'ta' : 'tf'}`) : '')
          + K.t(334, 236, `tu integral: ${N(IT(p, v.h))}`, `s ${cerca(IT(p, v.h), p.meta) ? 'to' : 'tf'}`, 'end'));
      }
      return h + K.l(P.X(0), P.Y(p.y0), P.X(p.L), P.Y(v.h), 'la gr') + K.c(P.X(0), P.Y(p.y0), 4, 'fk');
    },
    lee: (v, p) => `$\\tfrac{${N(p.y0).replace('−', '-')} + (${N(v.h).replace('−', '-')})}{2} \\cdot ${p.L} = ${N(IT(p, v.h)).replace('−', '-')}$`,
    aviso: (v, p) => {
      const I = IT(p, v.h);
      if (cerca((p.y0 + v.h) * p.L, p.meta)) return p.sin2;
      if (cerca(I, -p.meta)) return p.positiva;
      return `Con h = ${N(v.h)} la integral da ${N(I)}: ${I > p.meta ? 'sobra región arriba del eje; baja el final' : 'hay demasiada región abajo; sube el final'}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------ reconocer un límite de sumas como integral
  // Se ve un límite de sumas de Riemann; se arrastran a, b y el integrando.  params { suma, metas, fichas, dx, xi, mira, trampas, ok }
  XG.rotula('limite-suma-integral', {
    slots: () => [{ x: 64, y: 136, w: 76, h: 38 }, { x: 164, y: 136, w: 76, h: 38 }, { x: 272, y: 136, w: 96, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => `$\\int_{${p.metas[0]}}^{${p.metas[1]}} ${p.metas[2].replace('²', '^2').replace('³', '^3')}\\,dx$`,
    fondo: (K, p, f) => K.t(170, 30, 'lím (n → ∞)', 's tm') + K.t(170, 58, p.suma, 'ta')
      + K.t(170, 92, '= ∫ de a hasta b de f(x) dx', 's tm')
      + [['a', 64], ['b', 164], ['f(x)', 272]].map(([e, x]) => K.t(x, 108, e, 's tm')).join('')
      + K.f(f, K.t(170, 182, p.dx, 's to') + K.t(170, 202, p.xi, 's to')),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------------------- por definición: el límite de Rₙ en tercios
  // La cuenta de Rₙ ya está hecha (renglones); se arrastra un punto en una recta graduada en 1/den hasta lím Rₙ.  v { L }
  //   params { c, a, b, B, lineas, L (en 1/den), den, max, L0, trampas: { L: aviso }, mira, ok }
  const yL = 252, xL = k => (p => 30 + k / p.max * 280);
  const frac = (L, den) => (L % den === 0 ? `${L / den}` : `${L}/${den}`);
  const fracT = (L, den) => (L % den === 0 ? `${L / den}` : `\\tfrac{${L}}{${den}}`);
  const cajaD = { x: 200, y: 112, w: 120, h: 96 };
  XG.figura('integral-por-definicion', {
    ini: p => ({ L: p.L0 }),
    manijas: p => [{ k: 'L', min: 0, max: p.max, paso: 1, rot: v => frac(v.L, p.den), en: v => [xL(v.L)(p), yL], de: x => (x - 30) / 280 * p.max }],
    ok: (v, p) => v.L === p.L,
    sol: p => ({ L: p.L }),
    texto: p => `$${fracT(p.L, p.den)}$`,
    alto: () => 280, pie: 'Arrastra el punto hasta el valor al que se acerca Rₙ.',
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, cajaD), g = pol(p.c);
      let h = p.lineas.map((l, i) => K.t(8, 20 + i * 22, l, i ? 's' : 's ta', 'start')).join('');
      h += INTK.ejes(K, P, { dx: 1, dy: 2, etx: '', ety: '' }) + INTK.area(K, P, g, p.a, p.b, 'fg') + INTK.curva(K, P, g, 'la gr', p.a, p.b);
      h += K.l(30, yL, 310, yL, 'lm');
      for (let k = 0; k <= p.max; k++) h += K.l(xL(k)(p), yL - (k % p.den ? 3 : 6), xL(k)(p), yL + (k % p.den ? 3 : 6), 'lm') + (k % p.den ? '' : K.t(xL(k)(p), yL + 22, `${k / p.den}`, 's tm'));
      return h + K.f(f, [4, 10, 100].map((n, i) => K.t(8, 130 + i * 20, `R${['₄', '₁₀', '₁₀₀'][i]} = ${N(INTK.suma(g, p.a, p.b, n, 'der'))}`, 's to', 'start')).join('')
        + K.t(8, 194, `lím Rₙ = ${frac(p.L, p.den)} ≈ ${N(p.L / p.den)}`, 's to', 'start')
        + K.c(xL(p.L)(p), yL, 6, 'fo'));
    },
    lee: (v, p) => `Tu valor: $${fracT(v.L, p.den)} \\approx ${N(v.L / p.den)}$`,
    aviso: (v, p) => p.trampas[v.L] || p.mira,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: un dron sube y baja con la velocidad v(t)
  // La gráfica de v(t) son tramos rectos (puntos [t, v]); se fija la altura final y al soltar el dron vuela: la altura final
  // es el área neta bajo v(t).  tiro { q, pts, r, dist, c (cuenta en TeX) }
  const cajaV = { x: 34, y: 34, w: 190, h: 160 }, yA = h => 214 - h * 9;
  const vEn = (pts, t) => {
    for (let i = pts.length - 1; i > 0; i--) { const [t0, v0] = pts[i - 1], [t1, v1] = pts[i]; if (t >= t0 && t <= t1 && t1 > t0) return v0 + (v1 - v0) * (t - t0) / (t1 - t0); }
    return pts[0][1];
  };
  const acum = (pts, t) => {   // ∫ de 0 a t de v (tramos rectos: trapecios exactos)
    let s = 0;
    for (let i = 1; i < pts.length; i++) {
      const [t0, v0] = pts[i - 1], [t1, v1] = pts[i];
      if (t1 <= t0 || t <= t0) continue;
      const u = Math.min(t, t1), vu = v0 + (v1 - v0) * (u - t0) / (t1 - t0);
      s += (v0 + vu) / 2 * (u - t0);
    }
    return s;
  };
  XG.tiros('dron-area-neta', {
    perilla: () => ({ et: 'Altura final del dron', min: 0, max: 20, cara: v => v, lee: v => `${v} m` }),
    meta: t => t.r, alto: 240, ms: 2200, pie: 'Fija la altura final y suelta: el dron vuela.',
    dib(t, v, K, p, f) {
      const T = t.pts.at(-1)[0], P = INTK.plano({ x0: 0, x1: T, y0: -5, y1: 7 }, cajaV), g = x => vEn(t.pts, x), tt = v == null ? 0 : f * T;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, etx: 't', ety: 'v' }) + K.t(34, 16, 'velocidad (m/s)', 's tm', 'start');
      if (tt > 0) h += INTK.area(K, P, x => Math.max(0, g(x)), 0, tt, 'fa', () => 0, 120) + INTK.area(K, P, x => Math.min(0, g(x)), 0, tt, 'ff', () => 0, 120);
      h += K.pl(t.pts.map(([a, b]) => [P.X(a), P.Y(b)]), 'la gr');
      if (tt > 0) h += K.l(P.X(tt), P.Y(-5), P.X(tt), P.Y(7), 'lm d');
      // la columna de altura: 0 a 20 m
      h += K.l(290, yA(0), 290, yA(20), 'lm') + K.l(262, yA(0), 330, yA(0), 'lm') + K.t(304, 16, 'altura', 's tm');
      for (let k = 0; k <= 20; k += 5) h += K.l(286, yA(k), 294, yA(k), 'lm') + K.t(282, yA(k) + 4, `${k}`, 's tm', 'end');
      if (v != null) h += K.l(294, yA(v), 326, yA(v), 'lg gr') + K.p([[326, yA(v)], [326, yA(v) - 10], [314, yA(v) - 5]], 'fg');
      const A = acum(t.pts, tt), y = yA(Math.max(0, Math.min(20, A)));
      h += K.r(298, y - 9, 20, 6, 'fk', 2) + K.c(298, y - 11, 3, 'fk') + K.c(318, y - 11, 3, 'fk') + K.l(308, y - 3, 308, y, 'lm');
      if (v != null && f >= 1) h += K.t(170, 232, `terminó a ${N(t.r)} m · distancia recorrida ${N(t.dist)} m`, `s ${v === t.r ? 'to' : 'tf'}`);
      return h;
    },
    falla: (t, v) => (v === t.dist ? 'Esa es la distancia recorrida: sumaste también lo que bajó. La altura final es el área neta.'
      : v > t.r ? 'Tu marca quedó arriba: el área bajo el eje es bajada y resta.' : 'Tu marca quedó abajo: mide bien las áreas de arriba con triángulos y trapecios.'),
    cuenta: t => t.c,
  });
})();
