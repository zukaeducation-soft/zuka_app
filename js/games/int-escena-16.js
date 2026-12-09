// Cálculo Integral · juegos de la lección int-16 «Discontinuidades y comparación» (spec 2026-12-07-curso-calculo-integral). Cuando
// el integrando se dispara en un extremo o dentro del intervalo, la integral es un límite: el área desde t, con t que se acerca a la
// asíntota; ∫₀¹ dx/xᵖ converge solo si p < 1; una asíntota adentro obliga a partir (y la primitiva a través de ella engaña); y,
// sin primitiva, se compara con un techo de área finita o un piso de área infinita. Armazones de figura-kit.js (XG.figura,
// XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                     // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);          // número para TeX
  const INF = '∞';
  // Funciones con nombre (los params son datos): f, texto plano para la escena y TeX.
  const FUN = {
    'raiz-mas-cuadrado': { f: x => 1 / (Math.sqrt(x) + x * x), et: '1/(√x + x²)' },
    'seno-cuadrado-x2': { f: x => (1 + Math.sin(x) ** 2) / (x * x), et: '(1 + sen²x)/x²' },
    'inv-x2': { f: x => 1 / (x * x), et: '1/x²', tex: '\\tfrac{1}{x^2}' },
    'inv-x3': { f: x => 1 / x ** 3, et: '1/x³', tex: '\\tfrac{1}{x^3}' },
    'inv-x': { f: x => 1 / x, et: '1/x', tex: '\\tfrac{1}{x}' },
    'dos-x': { f: x => 2 / x, et: '2/x', tex: '\\tfrac{2}{x}' },
    'dos-x2': { f: x => 2 / (x * x), et: '2/x²', tex: '\\tfrac{2}{x^2}' },
    'inv-raiz': { f: x => 1 / Math.sqrt(x), et: '1/√x', tex: '\\tfrac{1}{\\sqrt{x}}' },
    'inv-2raiz': { f: x => 1 / (2 * Math.sqrt(x)), et: '1/(2√x)', tex: '\\tfrac{1}{2\\sqrt{x}}' },
    'inv-cbrt': { f: x => 1 / Math.cbrt(x), et: '1/∛x', tex: '\\tfrac{1}{\\sqrt[3]{x}}' },
  };

  // ------------------------------------------------------------------- el área que se estabiliza junto a la asíntota
  // f(x) = k/√x en (0, b]. Se mueve t (el área de t a b se pinta en vivo) y se arrastra el nivel L al valor de la integral
  // impropia; el nivel más alto es «∞» (no tiene tope). Al comprobar, t corre hacia 0 y el área llena su columna.
  //   params { k, b, y1, t0, L0, Lmax (= ∞), sol, trampa, mira: [falta, sobra], ok }
  const A1 = (p, t) => 2 * p.k * (Math.sqrt(p.b) - Math.sqrt(t));
  const P1 = p => INTK.plano({ x0: 0, x1: p.b, y0: 0, y1: p.y1 }, { x: 34, y: 30, w: 200, h: 180 });
  const C1 = p => INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.Lmax + 0.5 }, { x: 270, y: 30, w: 44, h: 180 });
  XG.figura('polo-nivel-limite', {
    ini: p => ({ t: p.t0, L: p.L0 }),
    manijas: p => {
      const P = P1(p), C = C1(p);
      return [{ k: 't', min: 0.25, max: p.b - 1, paso: 0.25, rot: () => 't', en: v => [P.X(v.t), P.Y(0)], de: x => P.x(x) },
        { k: 'L', min: 1, max: p.Lmax, paso: 0.5, rot: v => (v.L === p.Lmax ? INF : 'L'), en: v => [C.X(0.5), C.Y(v.L)], de: (x, y) => C.y(y) }];
    },
    ok: (v, p) => v.L === p.sol,
    sol: p => ({ t: p.t0, L: p.sol }),
    texto: p => `$\\int_0^{${p.b}} f(x)\\,dx = \\lim_{t \\to 0^+} \\left(${T(2 * p.k * Math.sqrt(p.b))} - ${T(2 * p.k)}\\sqrt{t}\\right) = ${p.sol}$`,
    alto: () => 250, pie: 'Mueve t por el eje y sube el nivel L de la columna.',
    dib(v, K, p, f) {
      const P = P1(p), C = C1(p), g = x => p.k / Math.sqrt(x), tt = v.t * (1 - f) + 0.0004 * f, A = A1(p, tt);
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '' }) + INTK.area(K, P, g, tt, p.b, 'fa') + INTK.curva(K, P, g, 'la gr', 0.002, p.b)
        + K.l(P.X(tt), P.Y(0), P.X(tt), P.Y(Math.min(p.y1, g(tt))), 'lo gr') + K.t(34, 16, `f(x) = ${p.k === 1 ? 1 : p.k}/√x`, 's ta', 'start')
        + K.t(234, 16, `área de t a ${p.b} = ${N(A)}`, 's tm', 'end');
      // la columna del nivel
      h += K.r(C.caja.x, C.caja.y, C.caja.w, C.caja.h, 'fc', 4);
      for (let y = 1; y < p.Lmax; y++) h += K.l(C.caja.x, C.Y(y), C.caja.x + 8, C.Y(y), 'lm') + K.t(C.caja.x - 4, C.Y(y) + 4, String(y), 's tm', 'end');
      h += K.t(C.caja.x - 4, C.Y(p.Lmax) + 4, INF, 's tm', 'end') + K.l(C.caja.x - 2, C.Y(v.L), C.caja.x + C.caja.w + 2, C.Y(v.L), 'la gr')
        + K.t(C.X(0.5), C.caja.y + C.caja.h + 18, 'nivel', 's tm');
      if (f <= 0) return h;
      const bien = v.L === p.sol;
      return h + K.f(f, K.r(C.caja.x + 4, C.Y(Math.min(A, p.Lmax)), C.caja.w - 8, C.Y(0) - C.Y(Math.min(A, p.Lmax)), 'fa', 2)
        + K.l(C.caja.x - 6, C.Y(p.sol), C.caja.x + C.caja.w + 6, C.Y(p.sol), 'lo gr d')
        + K.t(234, 246, `t → 0⁺: el área tiende a ${N(p.sol)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\int_{${v.t}}^{${p.b}} f(x)\\,dx = ${T(A1(p, v.t))}$; tu nivel: $${v.L === p.Lmax ? '\\infty' : v.L}$`,
    aviso: (v, p) => {
      if (v.L === p.Lmax) return p.trampa;
      if (Math.abs(v.L - A1(p, v.t)) < 1e-9) return `Ese es el área desde t = ${N(v.t)}. Se pide hacia dónde va cuando t se acerca a 0.`;
      return v.L < p.sol ? p.mira[0] : p.mira[1];
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------------------- la regla de p junto a la asíntota
  // f(x) = 1/xᵖ en (0, 1]; p se elige en la regla. modo 'max': el mayor p de la regla con área finita; modo 'valor': el p con
  // ∫₀¹ x⁻ᵖ dx = T. Al comprobar sale el valor 1/(1 − p) o «diverge».   params { modo, T, p0, sol, ok }
  const P2 = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: 8 }, { x: 34, y: 26, w: 200, h: 150 });
  const val2 = q => (q < 1 ? 1 / (1 - q) : Infinity);
  XG.figura('polo-exponente-p', {
    ini: p => ({ p: p.p0 }),
    manijas: () => [{ k: 'p', min: 0.25, max: 2, paso: 0.25, et: 'exponente p' }],
    ok: (v, p) => v.p === p.sol,
    sol: p => ({ p: p.sol }),
    texto: p => (p.modo === 'valor'
      ? `$\\tfrac{1}{1 - p} = ${p.T}$ da $p = ${p.sol}$`
      : `$p = ${p.sol}$: $\\int_0^1 \\tfrac{dx}{x^{${p.sol}}} = \\tfrac{1}{1 - ${p.sol}} = ${T(val2(p.sol))}$; con $p \\ge 1$ diverge`),
    alto: () => 250,
    dib(v, K, p, f) {
      const q = v.p, g = x => 1 / x ** q;
      let h = INTK.ejes(K, P2, { dx: 0.5, dy: 2, etx: 'x', ety: '' }) + INTK.area(K, P2, g, 0.001, 1, 'fa') + INTK.curva(K, P2, g, 'la gr', 0.001, 1)
        + K.t(34, 16, `f(x) = 1/xᵖ, p = ${N(q)}`, 's ta', 'start')
        + K.t(332, 40, p.modo === 'valor' ? `meta: área = ${N(p.T)}` : 'meta: área finita', 's ta', 'end')
        + (p.modo === 'valor' ? '' : K.t(332, 60, 'con el p más grande', 's tm', 'end'));
      if (f <= 0) return h;
      const bien = q === p.sol, r = val2(q);
      return h + K.f(f, K.t(332, 110, Number.isFinite(r) ? `∫₀¹ = 1/(1 − ${N(q)})` : `con p = ${N(q)}`, 's tm', 'end')
        + K.t(332, 130, Number.isFinite(r) ? `= ${N(r)}` : 'diverge', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => (v.p < 1 ? `$\\int_0^1 \\tfrac{dx}{x^{${v.p}}} = \\tfrac{1}{1 - ${v.p}} = ${T(val2(v.p))}$` : `$\\int_0^1 \\tfrac{dx}{x^{${v.p}}}$ diverge`),
    aviso: (v, p) => {
      if (v.p === 1) return 'Con p = 1 el área desde t es −ln t, que crece sin tope cuando t → 0⁺: diverge.';
      if (v.p > 1) return 'Con p > 1 la curva sube aún más rápido junto a 0 y el área no tiene tope. Es al revés que en [1, ∞).';
      if (p.modo === 'valor') { const r = val2(v.p); return `Con p = ${N(v.p)} el área vale ${N(r)}, ${r < p.T ? 'menos' : 'más'} de ${N(p.T)}.`; }
      return `Con p = ${N(v.p)} el área es finita, pero en la regla hay un p más grande que también da área finita.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- la trampa: la primitiva a través de la asíntota
  // ∫ₐᵇ dx/x² con 0 dentro de [a, b]. Se arrastra dónde falla f, cuánto da la pieza derecha y qué hace la integral entera.
  //   params { a, b, cab, et: [3 rótulos], metas, fichas, trampas, mira: [3], ok }
  const CX3 = [62, 170, 278];
  XG.rotula('polo-trampa-tfc', {
    slots: () => CX3.map(x => ({ x, y: 200, w: 96, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 230,
    texto: p => `${p.metas[0]}; la pieza de la derecha: ${p.metas[1]}; la integral: ${p.metas[2]}`,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: p.a, x1: p.b, y0: 0, y1: 6 }, { x: 34, y: 34, w: 272, h: 110 }), g = x => 1 / (x * x);
      let h = K.t(170, 18, p.cab, 's ta') + INTK.ejes(K, P, { dx: 1, dy: 2, etx: 'x', ety: '' })
        + INTK.area(K, P, g, p.a, -0.01, 'fa') + INTK.area(K, P, g, 0.01, p.b, 'fa')
        + INTK.curva(K, P, g, 'la gr', p.a, -0.005) + INTK.curva(K, P, g, 'la gr', 0.005, p.b);
      h += CX3.map((x, i) => K.t(x, 172, p.et[i], 's tm')).join('');
      return h + K.f(f, K.l(P.X(0), P.Y(0), P.X(0), P.Y(6), 'lf gr d') + K.t(P.X(0) + 6, 46, 'aquí f no tiene tope', 's tf', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- asíntota adentro que converge: un límite a cada lado
  // f(x) = 1/∛((x − c)²) en [a, b], con primitiva 3∛(x − c). Dos barras: el valor de cada lado (la marca de arriba es ∞).
  //   params { a, c, b, max (= ∞), L0, R0, sl, sr, ok }
  const P4 = p => INTK.plano({ x0: p.a, x1: p.b, y0: 0, y1: 4 }, { x: 30, y: 30, w: 200, h: 170 });
  const B4 = (p, x) => INTK.plano({ x0: 0, x1: 1, y0: 0, y1: p.max + 0.5 }, { x, y: 30, w: 30, h: 170 });
  const f4 = p => x => 1 / Math.cbrt((x - p.c) ** 2);
  const lado = (p, w) => (w === p.max ? INF : String(w));
  XG.figura('polo-dos-lados', {
    ini: p => ({ L: p.L0, R: p.R0 }),
    manijas: p => {
      const BL = B4(p, 250), BR = B4(p, 296);
      return [{ k: 'L', min: 0, max: p.max, paso: 1, rot: v => lado(p, v.L), en: v => [BL.X(0.5), BL.Y(v.L)], de: (x, y) => BL.y(y) },
        { k: 'R', min: 0, max: p.max, paso: 1, rot: v => lado(p, v.R), en: v => [BR.X(0.5), BR.Y(v.R)], de: (x, y) => BR.y(y) }];
    },
    ok: (v, p) => v.L === p.sl && v.R === p.sr,
    sol: p => ({ L: p.sl, R: p.sr }),
    texto: p => `$\\int_{${p.a}}^{${p.c}} f = ${p.sl}$, $\\int_{${p.c}}^{${p.b}} f = ${p.sr}$: converge a $${p.sl + p.sr}$`,
    alto: () => 250, pie: 'Sube o baja cada barra.',
    dib(v, K, p, f) {
      const P = P4(p), g = f4(p), e = 0.004, BL = B4(p, 250), BR = B4(p, 296);
      const il = p.c - (p.c - p.a) * (1 - f) - e, ir = p.c + (p.b - p.c) * (1 - f) + e;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '' })
        + INTK.area(K, P, g, p.a, p.c - e, 'fa') + INTK.area(K, P, g, p.c + e, p.b, 'fg')
        + INTK.curva(K, P, g, 'la gr', p.a, p.c - e) + INTK.curva(K, P, g, 'la gr', p.c + e, p.b)
        + K.l(P.X(p.c), P.Y(0), P.X(p.c), P.Y(4), 'lm d') + K.t(30, 16, `F(x) = 3∛(x − ${p.c})`, 's ta', 'start');
      for (const [B, w, et] of [[BL, v.L, 'izq'], [BR, v.R, 'der']]) {
        h += K.r(B.caja.x, B.caja.y, B.caja.w, B.caja.h, 'fc', 4) + K.r(B.caja.x + 3, B.Y(w), B.caja.w - 6, B.Y(0) - B.Y(w), et === 'izq' ? 'fa' : 'fg', 2)
          + K.t(B.X(0.5), 218, et, 's tm');
      }
      for (let y = 2; y < p.max; y += 2) h += K.t(BL.caja.x - 4, BL.Y(y) + 4, String(y), 's tm', 'end');
      h += K.t(BL.caja.x - 4, BL.Y(p.max) + 4, INF, 's tm', 'end');
      if (f <= 0) return h;
      // al comprobar: cada lado se acerca a la asíntota y su área llega a su valor
      const vl = 3 * (Math.cbrt(Math.min(il, p.c) - p.c) - Math.cbrt(p.a - p.c)), vr = 3 * (Math.cbrt(p.b - p.c) - Math.cbrt(Math.max(ir, p.c) - p.c));
      const bien = v.L === p.sl && v.R === p.sr;
      return h + K.f(f, K.l(P.X(il), P.Y(0), P.X(il), P.Y(Math.min(4, g(il))), 'lo gr') + K.l(P.X(ir), P.Y(0), P.X(ir), P.Y(Math.min(4, g(ir))), 'lo gr')
        + K.l(BL.caja.x - 4, BL.Y(p.sl), BL.caja.x + BL.caja.w + 4, BL.Y(p.sl), 'lo gr') + K.l(BR.caja.x - 4, BR.Y(p.sr), BR.caja.x + BR.caja.w + 4, BR.Y(p.sr), 'lo gr')
        + K.t(332, 242, `${N(vl, 1)} + ${N(vr, 1)} → ${p.sl} + ${p.sr} = ${p.sl + p.sr}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Tus barras: $\\int_{${p.a}}^{${p.c}} f = ${v.L === p.max ? '\\infty' : v.L}$, $\\int_{${p.c}}^{${p.b}} f = ${v.R === p.max ? '\\infty' : v.R}$`,
    aviso: (v, p) => {
      if (v.L === p.max || v.R === p.max) return 'Ningún lado diverge: el exponente 2/3 es menor que 1, así que cada lado encierra área finita.';
      if (v.L === p.sl + p.sr || v.R === p.sl + p.sr) return `Ese es el total. Se pide cada lado por separado: un límite hacia x = ${p.c} desde cada lado.`;
      if (v.L === p.sr && v.R === p.sl) return 'Están al revés: la izquierda va de a hasta la asíntota y es la más corta.';
      if (v.L === p.sl) return `La izquierda está bien. Revisa la derecha: F(${p.b}) menos el límite de F(t) cuando t → ${p.c}⁺.`;
      if (v.R === p.sr) return `La derecha está bien. Revisa la izquierda: el límite de F(t) cuando t → ${p.c}⁻ menos F(${p.a}).`;
      return `Cada lado es un límite hacia x = ${p.c}: allí 3∛(x − ${p.c}) vale 0. Evalúa F en los extremos con cuidado.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- comparar: qué curva permite concluir
  // f fija; se elige con la regla una de varias curvas g. Solo sirve un techo con área finita o un piso con área infinita, que
  // no cruce a f. Al comprobar se lee la conclusión.   params { f, dom: [x0, x1], y1, dx, cands: [{ g, pos, conv, dice }], sol, k0, ok }
  const P5 = p => INTK.plano({ x0: p.dom[0], x1: p.dom[1], y0: 0, y1: p.y1 }, { x: 34, y: 24, w: 190, h: 150 });
  const fin5 = c => (c.pos === 'cruza' ? 'f y g se cruzan: no hay comparación'
    : c.pos === 'arriba' ? (c.conv ? 'g ≥ f y ∫g converge: ∫f converge' : 'g ≥ f, pero ∫g diverge: nada')
      : (c.conv ? 'g ≤ f, pero ∫g converge: nada' : 'g ≤ f y ∫g diverge: ∫f diverge'));
  XG.figura('compara-elige-cota', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: 0, max: p.cands.length - 1, paso: 1, rot: v => String(v.k + 1), et: 'curva de comparación g' }],
    ok: (v, p) => v.k === p.sol,
    sol: p => ({ k: p.sol }),
    texto: p => { const c = p.cands[p.sol]; return `$g = ${FUN[c.g].tex}$: ${c.pos === 'arriba' ? '$f \\le g$ y $\\int g$ converge, así que $\\int f$ converge' : '$f \\ge g$ y $\\int g$ diverge, así que $\\int f$ diverge'}`; },
    alto: () => 260,
    dib(v, K, p, f) {
      const P = P5(p), F = FUN[p.f].f, c = p.cands[v.k], G = FUN[c.g].f, lo = p.dom[0] || 0.002;
      let h = INTK.ejes(K, P, { dx: p.dx, dy: 1, etx: 'x', ety: '' }) + INTK.curva(K, P, F, 'la gr', lo, p.dom[1]) + INTK.curva(K, P, G, 'lg gr d', lo, p.dom[1])
        + K.t(P.X(p.dom[1]) + 2, P.Y(Math.min(p.y1, F(p.dom[1]))) + 4, 'f', 's ta', 'start') + K.t(34, 14, `f(x) = ${FUN[p.f].et}`, 's ta', 'start');
      h += p.cands.map((q, i) => K.t(240, 40 + 22 * i, `${i + 1}. g = ${FUN[q.g].et}`, `s ${i === v.k ? 'tg' : 'tm'}`, 'start')).join('');
      if (f <= 0) return h;
      const bien = v.k === p.sol;
      return h + K.f(f, K.t(332, 200, fin5(c), `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$g(x) = ${FUN[p.cands[v.k].g].tex}$`,
    aviso: (v, p) => p.cands[v.k].dice,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- el piso más alto: más grande que una divergente
  // f(x) = (2 + sen x)/√x en [1, ∞) y g = c/√x. Se sube c hasta el piso más alto que no cruza a f. Al comprobar se marcan los
  // tramos donde g pasa por encima de f.   params { c0, sol, ok }
  const P6 = INTK.plano({ x0: 1, x1: 14, y0: 0, y1: 3.2 }, { x: 34, y: 26, w: 280, h: 150 });
  const f6 = x => (2 + Math.sin(x)) / Math.sqrt(x);
  XG.figura('compara-piso-divergente', {
    ini: p => ({ c: p.c0 }),
    manijas: () => [{ k: 'c', min: 0.5, max: 3.5, paso: 0.5, et: 'constante c del piso g = c/√x' }],
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$c = ${p.sol}$: $\\tfrac{1}{\\sqrt{x}} \\le f$ y $\\int_1^\\infty \\tfrac{dx}{\\sqrt{x}}$ diverge, así que $\\int_1^\\infty f$ diverge`,
    alto: () => 250,
    dib(v, K, p, f) {
      const g = x => v.c / Math.sqrt(x);
      let h = INTK.ejes(K, P6, { dx: 2, dy: 1, etx: 'x', ety: '' }) + INTK.curva(K, P6, f6, 'la gr') + INTK.curva(K, P6, g, 'lg gr d')
        + K.t(34, 16, 'f(x) = (2 + sen x)/√x', 's ta', 'start') + K.t(332, 16, `g = ${N(v.c)}/√x`, 's tg', 'end');
      if (f <= 0) return h;
      let marcas = '';
      for (let x = 1; x <= 14; x += 0.25) if (g(x) > f6(x) + 1e-9 && g(x) <= P6.y1) marcas += K.c(P6.X(x), P6.Y(g(x)), 3, 'fF');
      const bien = v.c === p.sol, msg = v.c >= 3 ? 'g por encima: techo divergente, nada' : marcas ? 'g pasa por encima de f: no es piso' : v.c === p.sol ? 'piso con área infinita: f diverge' : 'es piso, pero se puede subir';
      return h + K.f(f, marcas + K.t(332, 196, msg, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: v => `$g(x) = \\tfrac{${v.c}}{\\sqrt{x}}$`,
    aviso: (v, p) => {
      if (v.c >= 3) return `Con c = ${N(v.c)}, g queda encima de f: es un techo con área infinita, y eso no dice nada.`;
      if (v.c > p.sol) return 'g cruza a f: donde sen x baja cerca de −1, g queda encima. Un piso debe quedar debajo en todo [1, ∞).';
      return 'Ese piso sirve, pero se puede subir más sin cruzar a f: ¿cuánto es lo menos que vale 2 + sen x?';
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------- en movimiento: el tanque que se vacía por un orificio
  // dh/dt = −k√h: cada metro cerca del fondo tarda 1/(k√h) minutos. El tiempo total es ∫₀ᴴ dh/(k√h) = 2√H/k (impropia, pero
  // finita). Se fija el minuto en que queda vacío (el último valor es «nunca») y al soltar corre el tiempo.
  //   tiro { q, H, k, T, max }
  const CT = { x: 30, y: 30, w: 180, h: 140 }, TQ = { x: 246, y: 30, w: 76, h: 140 };
  const nivel = (t, s) => (s >= t.T ? 0 : (Math.sqrt(t.H) - t.k * s / 2) ** 2);
  XG.tiros('polo-vacia-tanque', {
    perilla: t => ({ et: 'minuto en que el tanque queda vacío', min: 0, max: t.max, cara: v => (v === t.max ? INF : v), lee: v => (v === t.max ? 'nunca' : `${v} min`) }),
    meta: t => t.T, alto: 210, ms: 1800, pie: 'Fija el minuto y suelta: el tiempo corre.',
    dib(t, v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: t.H, y0: 0, y1: 2.5 / t.k }, CT), g = h => 1 / (t.k * Math.sqrt(h));
      const s = v == null ? 0 : Math.min(v, t.max) * f, hs = nivel(t, s);
      let h = INTK.ejes(K, P, { dx: t.H > 10 ? 5 : t.H > 5 ? 2 : 1, dy: 0, etx: 'h', ety: '' }) + K.t(CT.x, 16, 'minutos por metro: 1/(k√h)', 's tm', 'start');
      h += INTK.area(K, P, g, Math.max(hs, 0.001), t.H, 'fa') + INTK.curva(K, P, g, 'la gr', 0.001, t.H);
      const y = TQ.y + TQ.h - hs / t.H * TQ.h;
      h += K.r(TQ.x, TQ.y, TQ.w, TQ.h, 'fn', 4) + (hs > 0 ? K.r(TQ.x, y, TQ.w, TQ.y + TQ.h - y, 'fa', 2) : '')
        + K.t(TQ.x + TQ.w / 2, 16, 'tanque', 's tm') + K.t(TQ.x + TQ.w / 2, TQ.y + TQ.h + 16, `h = ${N(hs, 2)} m`, 's tm');
      if (v == null) return h;
      const bien = v === t.T, fin = v === t.max ? `se vació a los ${t.T} min` : hs > 0 ? `a los ${v} min quedan ${N(hs, 2)} m` : `vacío desde el minuto ${t.T}`;
      return h + K.t(CT.x, 196, `t = ${N(s, 1)} min`, 's tm', 'start') + K.f(f * 3 - 2, K.t(CT.x + CT.w + 30, 196, fin, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => {
      if (v === t.max) return 'Al final baja muy despacio, pero ∫ dh/(k√h) converge (exponente 1/2 < 1): el tanque sí se vacía.';
      if (v < t.T) return `A los ${v} min todavía quedan ${N(nivel(t, v), 2)} m de agua.`;
      return `A los ${v} min ya estaba vacío: se vació antes.`;
    },
    cuenta: t => `$T = \\int_0^{${t.H}} \\tfrac{dh}{${t.k === 1 ? '' : t.k}\\sqrt{h}} = \\tfrac{2\\sqrt{${t.H}}}{${t.k}} = ${t.T}$ min`,
  });
})();
