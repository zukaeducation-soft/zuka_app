// Cálculo Integral · juegos de la lección int-15 «Intervalos infinitos» (spec 2026-12-07-curso-calculo-integral). La integral
// impropia ∫ₐ^∞ f = lím ∫ₐᵗ f: el área que se alarga y se estabiliza (converge) o crece sin tope (diverge); la regla de 1/xᵖ
// (converge si y solo si p > 1, y vale 1/(p − 1)); exponenciales; toda la recta partida en dos colas que deben converger cada una;
// que f → 0 no basta; densidades de probabilidad y la energía para escapar. Armazones de figura-kit.js (XG.figura, XG.rotula,
// XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                        // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);           // número para TeX
  // Funciones de las escenas, por nombre (los parámetros solo llevan el nombre).
  const FN = {
    'x-3': x => x ** -3, 'e-3x': x => Math.exp(-3 * x), raiz: x => 1 / Math.sqrt(x), inv: x => 1 / x, 'x-2': x => x ** -2,
    log: x => 2 * x / (1 + x * x), gauss: x => 2 * x * Math.exp(-x * x),
  };
  // Área de 1 a t bajo 1/xᵖ (finita para todo t; su límite existe solo si p > 1).
  const Ap = (p, t) => (Math.abs(p - 1) < 1e-12 ? Math.log(t) : (t ** (1 - p) - 1) / (1 - p));

  // ------------------------------------------------------------------------------------- la cola que falta por pintar
  // f(x) = k/x² desde 1: se arrastra t; de 1 a t se pinta el área. Se pide el t desde el cual lo que falta (la cola de t a ∞, que
  // vale k/t) es `meta`. Al comprobar se pinta la cola y salen las cuentas.
  //   params { k, meta, ini, sol, x1, y1, trampa (t donde la altura f(t) vale meta), ok }
  const C1 = { x: 34, y: 30, w: 280, h: 186 };
  const p1 = p => INTK.plano({ x0: 0, x1: p.x1, y0: 0, y1: p.y1 }, C1);
  XG.figura('impropia-cola', {
    ini: p => ({ t: p.ini }),
    manijas: p => { const P = p1(p); return [{ k: 't', min: 1, max: p.x1 - 1, paso: 1, rot: () => 't', en: v => [P.X(v.t), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.t === p.sol,
    sol: p => ({ t: p.sol }),
    texto: p => `$t = ${p.sol}$: $\\int_{${p.sol}}^{\\infty} \\tfrac{${p.k}}{x^2}\\,dx = \\tfrac{${p.k}}{${p.sol}} = ${T(p.k / p.sol)}$`,
    alto: () => 240, pie: 'Arrastra t por el eje: de 1 a t el área se pinta.',
    dib(v, K, p, f) {
      const P = p1(p), F = x => p.k / (x * x), cola = p.k / v.t, bien = v.t === p.sol;
      return INTK.ejes(K, P, { dx: 1, dy: 3, etx: 'x', ety: 'f' }) + INTK.area(K, P, F, 1, v.t, 'fa')
        + K.f(f, INTK.area(K, P, F, v.t, p.x1, 'fo') + K.t(P.X(p.x1), Math.max(46, P.Y(F(v.t)) - 30), `cola = ${p.k}/${v.t} = ${N(cola)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end')
          + K.t(P.X(p.x1), Math.max(62, P.Y(F(v.t)) - 14), `pintado = ${N(p.k - cola)} de ${p.k}`, 's tm', 'end'))
        + INTK.curva(K, P, F, 'la gr', 1, p.x1) + K.l(P.X(v.t), P.Y(0), P.X(v.t), P.Y(Math.min(p.y1, F(v.t))), 'lo gr')
        + K.t(8, 14, `f(x) = ${p.k}/x²  ·  meta: lo que falta = ${N(p.meta)}`, 's ta', 'start');
    },
    lee: (v, p) => `$\\int_1^{${v.t}} \\tfrac{${p.k}}{x^2}\\,dx = ${T(p.k - p.k / v.t)}$; falta $\\int_{${v.t}}^{\\infty} \\tfrac{${p.k}}{x^2}\\,dx = \\lim_{s\\to\\infty}\\left(\\tfrac{${p.k}}{${v.t}} - \\tfrac{${p.k}}{s}\\right) = ${T(p.k / v.t)}$`,
    aviso: (v, p) => {
      const cola = p.k / v.t;
      if (v.t === p.trampa) return `En t = ${v.t} la altura de la curva es ${N(p.meta)}, pero lo que falta es el área de toda la cola, ${p.k}/${v.t} = ${N(cola)}: no la altura.`;
      return cola > p.meta ? `Desde t = ${v.t} todavía falta ${N(cola)} de área a la derecha: más que ${N(p.meta)}. Sigue más lejos.`
        : `Desde t = ${v.t} solo faltan ${N(cola)}: menos que ${N(p.meta)}. Te pasaste.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------------ la regla de 1/xᵖ
  // Arriba 1/xᵖ con su área desde 1 (se ve hasta x = 10); abajo, al comprobar, la función área A(t), que se estabiliza o no.
  // Se elige p para que ∫₁^∞ dx/xᵖ valga `meta`.   params { meta, sol, ini, min, max, paso, ok }
  const C2 = { x: 34, y: 24, w: 280, h: 96 }, C2b = { x: 34, y: 150, w: 280, h: 82 };
  XG.figura('impropia-umbral-p', {
    ini: p => ({ p: p.ini }),
    manijas: p => [{ k: 'p', min: p.min, max: p.max, paso: p.paso, et: 'p, el exponente de la potencia' }],
    ok: (v, p) => v.p === p.sol,
    sol: p => ({ p: p.sol }),
    texto: p => `$p = ${p.sol}$: $\\int_1^{\\infty} \\tfrac{dx}{x^{${p.sol}}} = \\tfrac{1}{${p.sol} - 1} = ${T(p.meta)}$`,
    alto: () => 286,
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 10, y0: 0, y1: 1.15 }, C2), G = INTK.plano({ x0: 0, x1: 10, y0: 0, y1: p.meta * 2 }, C2b);
      const F = x => x ** -v.p, conv = v.p > 1, val = conv ? 1 / (v.p - 1) : Infinity, bien = v.p === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 0, etx: 'x', ety: '' }) + INTK.area(K, P, F, 1, 10, 'fa') + INTK.curva(K, P, F, 'la gr', 1, 10)
        + K.t(332, 14, `1/xᵖ con p = ${N(v.p)}`, 's ta', 'end') + K.t(8, 14, 'el área sigue a la derecha →', 's tm', 'start');
      h += INTK.ejes(K, G, { dx: 1, dy: p.meta, etx: 't', ety: 'A(t)' }) + K.l(G.X(0), G.Y(p.meta), G.X(10), G.Y(p.meta), 'lo d')
        + K.t(G.X(10), G.Y(p.meta) - 5, `meta ${N(p.meta)}`, 's to', 'end');
      return h + K.f(f, INTK.curva(K, G, t => Ap(v.p, t), 'lf gr', 1, 10)
        + K.t(8, 268, conv ? `área de 1 a ∞ = 1/(p − 1) = ${N(val)} ${bien ? '✓' : '✗'}` : 'A(t) crece sin tope: diverge ✗', `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => (v.p > 1 ? `$\\int_1^{\\infty} x^{-${v.p}}\\,dx = \\lim_{t\\to\\infty}\\tfrac{1 - t^{1-${v.p}}}{${v.p} - 1} = \\tfrac{1}{${v.p} - 1} = ${T(1 / (v.p - 1))}$`
      : v.p === 1 ? '$\\int_1^t \\tfrac{dx}{x} = \\ln t \\to \\infty$: diverge' : `$\\int_1^t x^{-${v.p}}\\,dx = \\tfrac{t^{${T(1 - v.p)}} - 1}{${T(1 - v.p)}} \\to \\infty$: diverge`),
    aviso: (v, p) => {
      if (v.p < 1 && Math.abs(1 / (1 - v.p) - p.meta) < 1e-9) return `Con p = ${N(v.p)} la cuenta 1/(1 − p) da ${N(p.meta)}, pero t^(1 − p) crece sin tope: la integral diverge. Hace falta p > 1.`;
      if (v.p === 1) return 'Con p = 1 el área de 1 a t es ln t: crece despacio, pero sin tope. Diverge.';
      if (v.p < 1) return `Con p = ${N(v.p)} la curva cae, pero muy despacio: el área crece sin tope. Hace falta p > 1.`;
      const val = 1 / (v.p - 1);
      return val > p.meta ? `Con p = ${N(v.p)} el área vale ${N(val)}: más que ${N(p.meta)}. La curva debe caer más rápido: sube p.`
        : `Con p = ${N(v.p)} el área vale ${N(val)}: menos que ${N(p.meta)}. Baja p, sin llegar a 1.`;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------------- cuatro colas: cuánto vale cada una
  // Cuatro integrales impropias con su dibujo; a cada una se le arrastra su valor o «diverge». Al comprobar, bajo cada una se
  // dice si su función área se estabiliza o crece sin tope.
  //   params { cols: [{ f, a, et, lim }] × 4, metas, fichas, mira: [4], trampas: { 'i:ficha': aviso }, ok }
  const CX = [46, 128, 212, 294];
  XG.rotula('impropia-valores', {
    slots: () => CX.map(x => ({ x, y: 126, w: 72, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 176,
    texto: p => p.cols.map((c, i) => `${'ABCD'[i]}: ${p.metas[i]}`).join('; '),
    fondo(K, p, f) {
      return p.cols.map((c, i) => {
        const x = CX[i], P = INTK.plano({ x0: 0, x1: 6, y0: 0, y1: 1.15 }, { x: x - 34, y: 36, w: 68, h: 56 }), F = FN[c.f];
        return K.t(x, 12, `${'ABCD'[i]} · ${c.et}`, 's ta') + K.t(x, 26, c.lim, 's tm')
          + K.l(P.X(0), P.Y(0), P.X(6), P.Y(0), 'lm') + K.l(P.X(0), P.Y(0), P.X(0), P.Y(1.15), 'lm')
          + INTK.area(K, P, F, c.a, 6, 'fa') + INTK.curva(K, P, F, 'la gr', Math.max(c.a, 0.05), 6) + K.t(P.X(c.a), P.Y(0) + 11, String(c.a), 's tm')
          + K.f(f, K.t(x, 164, p.metas[i] === 'diverge' ? 'crece sin tope' : 'se estabiliza', `s ${p.metas[i] === 'diverge' ? 'tf' : 'to'}`));
      }).join('');
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || `${p.mira[i]} Revisa la ${'ABCD'[i]}.`; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------------------------- toda la recta: las dos colas
  // f en toda la recta, con el área de la derecha y la de la izquierda (con su signo). Tres lugares: el límite de la cola derecha,
  // el de la izquierda y lo que vale (o no) la integral de −∞ a ∞.
  //   params { f, et, metas: [derecha, izquierda, total], fichas, mira: [3], trampas, revela: [3 textos], ok }
  const C4 = { x: 34, y: 26, w: 280, h: 104 }, CX4 = [62, 170, 278];
  XG.rotula('impropia-dos-colas', {
    slots: () => CX4.map(x => ({ x, y: 184, w: 96, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 230,
    texto: p => `de 0 a ∞: ${p.metas[0]}; de −∞ a 0: ${p.metas[1]}; de −∞ a ∞: ${p.metas[2]}`,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: -6, x1: 6, y0: -1.2, y1: 1.2 }, C4), F = FN[p.f];
      let h = K.t(8, 14, `f(x) = ${p.et}`, 's ta', 'start') + INTK.ejes(K, P, { dx: 2, dy: 0, etx: 'x', ety: '' })
        + INTK.area(K, P, F, 0, 6, 'fa') + INTK.area(K, P, F, -6, 0, 'ff') + INTK.curva(K, P, F, 'la gr');
      h += ['cola derecha', 'cola izquierda', 'toda la recta'].map((e, i) => K.t(CX4[i], 158, e, 's tm')).join('');
      return h + K.f(f, p.revela.map((e, i) => K.t(CX4[i], 220, e, `s ${i === 2 ? 'to' : 'tm'}`)).join(''));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- f → 0 no basta: bloques que duplican su ancho
  // f desde 1, partida en bloques [1, 2], [2, 4], [4, 8], [8, 16]…: el ancho se duplica. Se arrastra el área de los tres primeros
  // y lo que vale toda el área de 1 a ∞. Al comprobar aparece el bloque siguiente.
  //   params { f, et, y1, metas: [4], fichas, mira: [4], trampas, otro (texto del bloque [8, 16]), ok }
  const C5 = { x: 34, y: 26, w: 280, h: 96 }, B5 = [[1, 2], [2, 4], [4, 8]];
  XG.rotula('impropia-bloques-dobles', {
    slots: () => CX.map(x => ({ x, y: 178, w: 72, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => `${B5.map(([a, b], i) => `de ${a} a ${b}: ${p.metas[i]}`).join('; ')}; de 1 a ∞: ${p.metas[3]}`,
    fondo(K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 17, y0: 0, y1: p.y1 }, C5), F = FN[p.f];
      let h = K.t(8, 14, `f(x) = ${p.et}: cada bloque es el doble de ancho`, 's ta', 'start')
        + K.l(P.X(0), P.Y(0), P.X(17), P.Y(0), 'lm') + K.l(P.X(0), P.Y(0), P.X(0), P.Y(p.y1), 'lm');
      h += B5.map(([a, b], i) => INTK.area(K, P, F, a, b, i % 2 ? 'fg' : 'fa')).join('') + INTK.curva(K, P, F, 'la gr', 0.95, 17);
      h += [1, 2, 4, 8, 16].map(x => K.l(P.X(x), P.Y(0) - 3, P.X(x), P.Y(0) + 3, 'lm') + K.t(P.X(x), P.Y(0) + 14, String(x), 's tm')).join('');
      h += ['de 1 a 2', 'de 2 a 4', 'de 4 a 8', 'de 1 a ∞'].map((e, i) => K.t(CX[i], 152, e, 's tm')).join('');
      return h + K.f(f, INTK.area(K, P, F, 8, 16, 'fo') + K.t(P.X(12), P.Y(F(8)) - 10, p.otro, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------ densidad de probabilidad: el área total es 1
  // f(x) = c·e^(−r·x) para x ≥ 0: se arrastra la altura c (el punto sobre el eje vertical). Una densidad necesita área total 1.
  // Al comprobar sale la función área, que se estabiliza en c/r.   params { r, et, ini, sol, trampa (c = 1/r), ok }
  const C6 = { x: 34, y: 30, w: 280, h: 176 };
  const p6 = () => INTK.plano({ x0: 0, x1: 10, y0: 0, y1: 3.3 }, C6);
  XG.figura('impropia-densidad', {
    ini: p => ({ c: p.ini }),
    manijas: () => { const P = p6(); return [{ k: 'c', min: 0.25, max: 3, paso: 0.25, rot: () => 'c', en: v => [P.X(0), P.Y(v.c)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$c = ${p.sol}$: $\\int_0^{\\infty} ${p.sol}\\,e^{-${p.r}x}\\,dx = \\tfrac{${p.sol}}{${p.r}} = 1$`,
    alto: () => 236, pie: 'Arrastra c, la altura de la curva en x = 0.',
    dib(v, K, p, f) {
      const P = p6(), F = x => v.c * Math.exp(-p.r * x), tot = v.c / p.r, bien = v.c === p.sol;
      return INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '' }) + INTK.area(K, P, F, 0, 10, 'fa') + INTK.curva(K, P, F, 'la gr')
        + K.t(332, 14, `f(x) = c · ${p.et}`, 's ta', 'end') + K.t(8, 14, 'densidad: el área total debe ser 1', 's tm', 'start')
        + K.f(f, K.l(P.X(0), P.Y(1), P.X(10), P.Y(1), 'lo d') + INTK.curva(K, P, x => tot * (1 - Math.exp(-p.r * x)), 'lf gr')
          + K.t(P.X(10), P.Y(Math.min(3.1, tot)) - 6, `área total = c/${N(p.r)} = ${N(tot)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\int_0^{\\infty} ${v.c}\\,e^{-${p.r}x}\\,dx = \\lim_{t\\to\\infty} \\tfrac{${v.c}}{${p.r}}\\left(1 - e^{-${p.r}t}\\right) = ${T(v.c / p.r)}$`,
    aviso: (v, p) => {
      const tot = v.c / p.r;
      if (v.c === p.trampa) return `Con c = ${N(v.c)} el área es ${N(tot)}: la primitiva de ${p.et} es −(1/${N(p.r)})·${p.et}, así que el área bajo ${p.et} es ${N(1 / p.r)}, no ${N(p.r)}.`;
      return tot > 1 ? `Con c = ${N(v.c)} el área total es ${N(tot)}: más que 1. Baja la curva.` : `Con c = ${N(v.c)} el área total es ${N(tot)}: menos que 1. Sube la curva.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------ en movimiento: la energía para escapar
  // Una fuerza de atracción F(r) = k/rᵖ frena el cohete desde la superficie r = R. Se fija la energía del lanzamiento y al soltar
  // sube: el área bajo F que recorre es la energía que gasta. Escapa si alcanza para toda la cola: ∫_R^∞ F.
  //   tiro { q, k, p, R, E (la mínima para escapar), max }
  const CE = { x: 30, y: 44, w: 290, h: 120 }, X1 = 14;
  const Winf = t => t.k / ((t.p - 1) * t.R ** (t.p - 1));
  const W = (t, r) => t.k / (t.p - 1) * (t.R ** (1 - t.p) - r ** (1 - t.p));
  // Hasta dónde llega con energía v (Infinity si escapa).
  const tope = (t, v) => { const q = t.R ** (1 - t.p) - v * (t.p - 1) / t.k; return q <= 1e-12 ? Infinity : q ** (1 / (1 - t.p)); };
  const pe = t => INTK.plano({ x0: 0, x1: X1, y0: 0, y1: t.k / t.R ** t.p * 1.15 }, CE);
  const cohete = (K, x, y) => K.p([[x + 12, y], [x - 6, y - 6], [x - 6, y + 6]], 'fk');
  XG.tiros('impropia-escape', {
    perilla: t => ({ et: 'energía del lanzamiento', min: 0, max: t.max, cara: v => v, lee: v => `${v} unidades` }),
    meta: t => t.E, alto: 200, ms: 2000, pie: 'Fija la energía y suelta: el cohete sube.',
    dib(t, v, K, p, f) {
      const P = pe(t), F = r => t.k / r ** t.p, h = v == null ? t.R : tope(t, v);
      let r = t.R;
      if (v != null) r = h === Infinity ? t.R + f * (X1 + 4 - t.R) : f < 0.6 ? t.R + (h - t.R) * Math.sin(Math.PI / 2 * f / 0.6) : t.R + (h - t.R) * Math.cos(Math.PI / 2 * (f - 0.6) / 0.4);
      const hasta = v != null && f >= 0.6 && h !== Infinity ? h : Math.min(r, X1);
      let s = INTK.ejes(K, P, { dx: 2, dy: 0, etx: 'r', ety: 'F(r)' }) + K.c(P.X(0), P.Y(0), P.X(t.R) - P.X(0), 'fn')
        + INTK.area(K, P, F, t.R, Math.min(hasta, X1), 'fa') + INTK.curva(K, P, F, 'la gr', t.R, X1)
        + K.t(8, 16, `F(r) = ${t.k}/r${t.p === 2 ? '²' : '³'}, desde r = ${t.R}`, 's ta', 'start');
      if (r <= X1 + 2) s += cohete(K, P.X(r), P.Y(0) - 10);
      if (v == null) return s;
      s += K.t(332, 16, `gastado: ${N(W(t, Math.min(r, 1e6)), 1)} de ${v}`, 's tm', 'end');
      const fin = h === Infinity ? 'escapa' : `llega a r = ${N(h, 1)} y cae`;
      return s + K.f(f * 3 - 2, K.t(332, 194, fin, `s ${v === t.E ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => (v < t.E ? `Con ${v} unidades el cohete llega a r = ${N(tope(t, v), 1)} y cae: no alcanza para toda la cola del área bajo F.`
      : `Con ${v} unidades escapa, pero sobra energía: se pide la mínima, justo el área bajo F de ${t.R} a ∞.`),
    cuenta: t => { const c = t.k / (t.p - 1), den = t.p === 2 ? 'r' : `r^{${t.p - 1}}`; return `$\\int_{${t.R}}^{\\infty} \\tfrac{${t.k}}{r^{${t.p}}}\\,dr = \\lim_{s\\to\\infty}\\left[-\\tfrac{${c}}{${den}}\\right]_{${t.R}}^{s} = ${t.E}$`; },
  });
})();
