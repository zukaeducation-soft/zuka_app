// Cálculo Integral · juegos de la lección int-2 «El área con rectángulos» (spec 2026-12-07-curso-calculo-integral). El área
// bajo una curva se aproxima partiendo [a, b] en n franjas de ancho Δx y cambiando cada una por un rectángulo (extremo izquierdo,
// derecho o punto medio). Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujados con INTK y las piezas XPK.
(() => {
  const N = (v, d) => INTK.num(v, d);
  const r6 = x => Math.round(x * 1e6) / 1e6;
  const cerca = (a, b) => Math.abs(a - b) < 1e-6;
  // f(x) = c₀ + c₁x + c₂x² … (los parámetros son datos: la función va como coeficientes).
  const F = c => x => c.reduce((s, a, k) => s + a * x ** k, 0);
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(d => SUB[d] || d).join('');
  const DES = { izq: 0, medio: 0.5, der: 1 };
  const LETRA = { izq: 'L', der: 'R', medio: 'M' };
  const REGLA = { izq: 'extremo izquierdo', der: 'extremo derecho', medio: 'punto medio' };
  const dxDe = p => (p.b - p.a) / p.n;
  const muestra = (p, i) => r6(p.a + (i + DES[p.modo]) * dxDe(p));   // punto de muestra de la franja i (desde 0)
  const cortes = (K, P, p, g, cls = 'ls d') => { let h = ''; for (let j = 0; j <= p.n; j++) { const x = p.a + j * dxDe(p); h += K.l(P.X(x), P.Y(0), P.X(x), P.Y(Math.min(P.y1, Math.max(0, g(x)))), cls); } return h; };

  // ------------------------------------------------------------------------- el punto de muestra de una franja
  // Se arrastra el punto por el eje x hasta el punto de muestra de la franja i (1, 2, …) con la regla pedida.  v { x }
  //   params { c, et, a, b, n, i, modo, B, mira: { izq, medio, der, dentro, otro }, ok }
  const C1 = { x: 30, y: 22, w: 290, h: 168 };
  const P1 = p => INTK.plano(p.B, C1);
  const meta1 = p => muestra(p, p.i - 1);
  XG.figura('franjas-punto-muestra', {
    ini: p => ({ x: p.a }),
    manijas: p => { const P = P1(p); return [{ k: 'x', min: p.a, max: p.b, paso: dxDe(p) / 2, en: v => [P.X(v.x), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => cerca(v.x, meta1(p)),
    sol: p => ({ x: meta1(p) }),
    texto: p => `$x = ${N(meta1(p))}$`,
    alto: () => 234, pie: 'Arrastra el punto por el eje x.',
    dib(v, K, p, f) {
      const P = P1(p), g = F(p.c), dx = dxDe(p), k = p.i - 1, xl = p.a + k * dx, x = v.x, t = meta1(p), y = Math.min(P.y1, g(x));
      let h = K.r(P.X(xl), P.Y(P.y1), P.X(xl + dx) - P.X(xl), P.Y(0) - P.Y(P.y1), 'fg', 0) + INTK.ejes(K, P, { dx: 1, dy: 2 });
      h += cortes(K, P, p, g);
      for (let j = 1; j <= p.n; j++) h += K.t(P.X(p.a + (j - 0.5) * dx), 226, String(j), j === p.i ? 's ta' : 's tm');
      h += K.r(P.X(xl), P.Y(y), P.X(xl + dx) - P.X(xl), P.Y(0) - P.Y(y), 'fa', 0) + INTK.curva(K, P, g, 'la gr');
      h += K.l(P.X(x), P.Y(0), P.X(x), P.Y(y), 'lm d') + K.c(P.X(x), P.Y(y), 4, 'fk');
      h += K.t(8, 14, p.et, 's ta', 'start') + K.t(332, 14, `franja ${p.i}: ${REGLA[p.modo]}`, 's tm', 'end');
      const bien = cerca(x, t);
      return h + K.f(f, K.c(P.X(t), P.Y(g(t)), 6, 'fo')
        + K.t(332, 32, `${N(p.a)} + ${N(k + DES[p.modo])}·${N(dx)} = ${N(t)}`, 's to', 'end')
        + K.t(332, 50, `tu punto: x = ${N(x)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$x = ${N(v.x)}$, altura $f(${N(v.x)}) = ${N(F(p.c)(v.x))}$`,
    aviso(v, p) {
      const dx = dxDe(p), L = p.a + (p.i - 1) * dx;
      if (cerca(v.x, L)) return p.mira.izq;
      if (cerca(v.x, L + dx / 2)) return p.mira.medio;
      if (cerca(v.x, L + dx)) return p.mira.der;
      return v.x > L && v.x < L + dx ? p.mira.dentro : p.mira.otro;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- las tapas de los rectángulos
  // Cada rectángulo tiene su tapa: se sube o se baja hasta la altura de la curva en el punto que manda la regla.
  //   v { h0, h1, … }   params { c, et, a, b, n, modo, B, dy, ph, h0, mira: { izq, der, medio, otro }, ok }
  const C2 = { x: 34, y: 26, w: 286, h: 170 };
  const P2 = p => INTK.plano(p.B, C2);
  const altos = (p, des) => Array.from({ length: p.n }, (_, i) => r6(F(p.c)(p.a + (i + des) * dxDe(p))));
  const hs2 = (v, p) => Array.from({ length: p.n }, (_, i) => v[`h${i}`]);
  XG.figura('riemann-tapas', {
    ini: p => Object.fromEntries(Array.from({ length: p.n }, (_, i) => [`h${i}`, p.h0])),
    manijas: p => { const P = P2(p), dx = dxDe(p); return Array.from({ length: p.n }, (_, i) => ({ k: `h${i}`, min: 0, max: p.B.y1, paso: p.ph,
      en: v => [P.X(p.a + (i + 0.5) * dx), P.Y(v[`h${i}`])], de: (x, y) => P.y(y) })); },
    ok: (v, p) => altos(p, DES[p.modo]).every((y, i) => cerca(v[`h${i}`], y)),
    sol: p => Object.fromEntries(altos(p, DES[p.modo]).map((y, i) => [`h${i}`, y])),
    texto: p => { const a = altos(p, DES[p.modo]); return `$${LETRA[p.modo]}_{${p.n}} = ${N(dxDe(p))} \\cdot (${a.map(y => N(y)).join(' + ')}) = ${N(a.reduce((s, y) => s + y, 0) * dxDe(p))}$`; },
    alto: () => 236, pie: 'Sube o baja la tapa de cada rectángulo.',
    dib(v, K, p, f) {
      const P = P2(p), g = F(p.c), dx = dxDe(p), hs = hs2(v, p), buenas = altos(p, DES[p.modo]);
      let h = INTK.ejes(K, P, { dx: p.dx || 1, dy: p.dy || 2 }) + cortes(K, P, p, g);
      hs.forEach((y, i) => { const x = p.a + i * dx; h += K.r(P.X(x), P.Y(y), P.X(x + dx) - P.X(x), P.Y(0) - P.Y(y), 'fa', 0) + K.l(P.X(x), P.Y(y), P.X(x + dx), P.Y(y), 'la gr'); });
      h += INTK.curva(K, P, g, 'lg gr') + K.t(8, 14, p.et, 's tg', 'start') + K.t(332, 14, `regla: ${REGLA[p.modo]}`, 's tm', 'end');
      const s = hs.reduce((a, y) => a + y, 0) * dx;
      let rev = '';
      buenas.forEach((y, i) => { const xm = p.a + (i + DES[p.modo]) * dx, si = cerca(hs[i], y); rev += K.c(P.X(xm), P.Y(Math.min(P.y1, y)), 5, si ? 'fo' : 'fF') + K.t(P.X(p.a + (i + 0.5) * dx), P.Y(Math.max(hs[i], 0)) - 10, si ? '✓' : '✗', `s ${si ? 'to' : 'tf'}`); });
      rev += K.t(332, 32, `${LETRA[p.modo]}${sub(p.n)} = ${N(dx)}·(${hs.map(y => N(y)).join(' + ')}) = ${N(s)}`, 's ta', 'end');
      return h + K.f(f, rev);
    },
    lee: (v, p) => { const hs = hs2(v, p); return `$${LETRA[p.modo]}_{${p.n}} = ${N(dxDe(p))} \\cdot (${hs.map(y => N(y)).join(' + ')}) = ${N(hs.reduce((s, y) => s + y, 0) * dxDe(p))}$`; },
    aviso(v, p) {
      const hs = hs2(v, p), igual = des => altos(p, des).every((y, i) => cerca(hs[i], y));
      if (p.modo !== 'izq' && igual(0)) return p.mira.izq;
      if (p.modo !== 'der' && igual(1)) return p.mira.der;
      if (p.modo !== 'medio' && igual(0.5)) return p.mira.medio;
      const k = altos(p, DES[p.modo]).findIndex((y, i) => !cerca(hs[i], y));
      return `${p.mira.otro} Revisa la franja ${k + 1}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- L y R encierran el área
  // Dos funciones, una por fila: en cada fila se arrastra cuál suma queda por debajo y cuál por encima del área A.
  //   params { filas: [{ c, a, b, n, B, et }], metas: [abajo₁, arriba₁, abajo₂, arriba₂], fichas, mira, trampas, ok }
  const yF = i => 14 + i * 104;
  const C3 = i => ({ x: 22, y: yF(i) + 10, w: 120, h: 74 });
  XG.rotula('riemann-encierra', {
    slots: p => p.filas.flatMap((_, i) => [{ x: 192, y: yF(i) + 48, w: 64, h: 40 }, { x: 302, y: yF(i) + 48, w: 64, h: 40 }]),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 220,
    texto: p => p.filas.map((r, i) => `${r.et}: ${p.metas[2 * i]} ≤ A ≤ ${p.metas[2 * i + 1]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((r, i) => {
      const P = INTK.plano(r.B, C3(i)), g = F(r.c);
      let h = (i ? K.l(8, yF(i) - 6, 332, yF(i) - 6, 'ls') : '') + K.l(P.X(r.B.x0), P.Y(0), P.X(r.B.x1), P.Y(0), 'lm') + K.l(P.X(0), P.Y(0), P.X(0), P.Y(r.B.y1), 'lm');
      h += K.f(f, INTK.rects(K, P, g, r.a, r.b, r.n, 'der', 'fg') + INTK.rects(K, P, g, r.a, r.b, r.n, 'izq', 'fa'));
      h += INTK.curva(K, P, g, 'la gr') + K.t(8, yF(i) + 8, r.et, 's ta', 'start');
      h += K.t(247, yF(i) + 53, '≤ A ≤', 'tm');
      return h + K.f(f, K.t(247, yF(i) + 88, `L${sub(r.n)} = ${N(INTK.suma(g, r.a, r.b, r.n, 'izq'))}   R${sub(r.n)} = ${N(INTK.suma(g, r.a, r.b, r.n, 'der'))}`, 's tm'));
    }).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- la pila de tiras: R − L
  // Entre Lₙ y Rₙ sobresalen tiras; corridas a la derecha se apilan en una columna de alto |f(b) − f(a)| y ancho Δx.
  // Se elige el menor n con el que esa diferencia queda a lo sumo en el tope.  v { n }
  //   params { c, et, a, b, tope, B, n0, nmax, mira: { poco, mas }, ok }
  const C4 = { x: 30, y: 30, w: 290, h: 150 };
  const D4 = p => { const g = F(p.c); return Math.abs(g(p.b) - g(p.a)); };
  const nPila = p => Math.ceil(r6(D4(p) * (p.b - p.a) / p.tope));
  XG.figura('riemann-pila-franjas', {
    ini: p => ({ n: p.n0 }),
    manijas: p => [{ k: 'n', min: 1, max: p.nmax, paso: 1, et: 'n, el número de franjas' }],
    ok: (v, p) => v.n === nPila(p),
    sol: p => ({ n: nPila(p) }),
    texto: p => `$n = ${nPila(p)}$: $R_{${nPila(p)}} - L_{${nPila(p)}} = ${N(D4(p))} \\cdot ${N((p.b - p.a) / nPila(p))} = ${N(D4(p) * (p.b - p.a) / nPila(p))}$`,
    alto: () => 262,
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C4), g = F(p.c), n = Math.max(1, Math.round(v.n)), dx = (p.b - p.a) / n, D = D4(p);
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 }) + INTK.rects(K, P, x => Math.min(g(x), g(x + dx)), p.a, p.b, n, 'izq', 'fa');
      const ancho = Math.min(P.X(dx) - P.X(0), 330 - P.X(p.b) - 6);
      for (let i = 0; i < n; i++) {
        const x = p.a + i * dx, y1 = Math.min(g(x), g(x + dx)), y2 = Math.max(g(x), g(x + dx));
        const x0 = P.X(x) + (P.X(p.b) + 6 - P.X(x)) * f, w = (P.X(x + dx) - P.X(x)) + (ancho - (P.X(x + dx) - P.X(x))) * f;
        h += K.r(x0, P.Y(y2), w, P.Y(y1) - P.Y(y2), 'ff', 0);
      }
      h += INTK.curva(K, P, g, 'la gr') + K.t(8, 14, p.et, 's ta', 'start') + K.t(332, 14, `tope: R − L ≤ ${N(p.tope)}`, 's tm', 'end');
      const d = D * dx, bien = n === nPila(p);
      return h + K.f(f, K.t(332, 32, `R${sub(n)} − L${sub(n)} = ${N(D)}·${N(dx, 3)} = ${N(d, 3)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$R_{${v.n}} - L_{${v.n}} = ${N(D4(p))} \\cdot \\tfrac{${N(p.b - p.a)}}{${v.n}} = ${N(D4(p) * (p.b - p.a) / v.n, 3)}$`,
    aviso: (v, p) => (v.n < nPila(p) ? `${p.mira.poco} Con n = ${v.n} la pila mide ${N(D4(p) * (p.b - p.a) / v.n, 3)}.` : p.mira.mas),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- Rₙ escrita con sigma
  // La suma de Riemann se arma con fichas: dónde empieza y dónde termina i, el punto xᵢ = a + iΔx y el ancho Δx.
  //   params { c, et, a, b, n, B, letra, metas: [arriba, abajo, xᵢ, Δx], fichas, mira, trampas, ok }
  const C5 = { x: 30, y: 156, w: 290, h: 74 };
  XG.rotula('riemann-sigma-arma', {
    slots: () => [{ x: 86, y: 30, w: 46, h: 34 }, { x: 86, y: 122, w: 46, h: 34 }, { x: 180, y: 76, w: 96, h: 40 }, { x: 284, y: 76, w: 64, h: 40 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 252,
    texto: p => `$${p.letra}_{${p.n}} = \\sum_{i=${p.metas[1]}}^{${p.metas[0]}} f(${p.metas[2]}) \\cdot ${p.metas[3]}$`,
    fondo(K, p, f) {
      const P = INTK.plano(p.B, C5), g = F(p.c);
      let h = K.t(8, 82, `${p.letra}${sub(p.n)} =`, '', 'start') + K.t(86, 86, 'Σ', 'B ta') + K.t(124, 82, 'f(', '', 'start') + K.t(230, 82, ')·', '', 'start');
      h += K.t(332, 14, p.et, 's tm', 'end');
      h += INTK.ejes(K, P, { dx: 1, dy: 100, ety: '' }) + INTK.curva(K, P, g, 'la gr');
      for (const x of [p.a, p.b]) h += K.l(P.X(x), P.Y(0), P.X(x), P.Y(Math.min(P.y1, g(x))), 'lm d');
      return h + K.f(f, INTK.rects(K, P, g, p.a, p.b, p.n, p.letra === 'L' ? 'izq' : 'der', 'fa'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- distancia con una tabla de velocidades
  // Lecturas de velocidad cada Δt: se lleva el odómetro (la regla) a la distancia estimada con la regla pedida.  v { d }
  //   params { t, v, modo: 'izq' | 'der', min, max, paso, d0, B, dy, et, mira: { otra, todos, otro }, ok }
  const C6 = { x: 40, y: 60, w: 280, h: 110 };
  const tramos6 = (p, modo) => p.v.slice(0, -1).map((_, k) => [p.t[k], p.t[k + 1], modo === 'izq' ? p.v[k] : p.v[k + 1]]);
  const dist6 = (p, modo) => tramos6(p, modo).reduce((s, [a, b, h]) => s + h * (b - a), 0);
  XG.figura('riemann-odometro', {
    ini: p => ({ d: p.d0 }),
    manijas: p => [{ k: 'd', min: p.min, max: p.max, paso: p.paso, et: p.et }],
    ok: (v, p) => v.d === dist6(p, p.modo),
    sol: p => ({ d: dist6(p, p.modo) }),
    texto: p => { const tr = tramos6(p, p.modo); return `$(${tr.map(x => x[2]).join(' + ')}) \\cdot ${tr[0][1] - tr[0][0]} = ${dist6(p, p.modo)}$ m`; },
    alto: () => 262,
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C6), x0 = 70, paso = 234 / (p.t.length - 1);
      let h = K.t(8, 16, 't (s)', 's tm', 'start') + K.t(8, 36, 'v (m/s)', 's tm', 'start');
      p.t.forEach((t, k) => { h += K.t(x0 + 16 + k * paso, 16, String(t), 's') + K.t(x0 + 16 + k * paso, 36, String(p.v[k]), 's ta'); });
      h += K.l(8, 44, 332, 44, 'ls') + INTK.ejes(K, P, { dx: p.t[1] - p.t[0], dy: p.dy, etx: 't', ety: 'v' });
      const tr = tramos6(p, p.modo), bien = v.d === dist6(p, p.modo);
      h += K.f(f, tr.map(([a, b, y]) => K.r(P.X(a), P.Y(y), P.X(b) - P.X(a), P.Y(0) - P.Y(y), bien ? 'fo' : 'fa', 0) + K.l(P.X(b), P.Y(0), P.X(b), P.Y(y), 'lm')).join('')
        + K.t(332, 56, `${tr.map(x => x[2]).join(' + ')} = ${tr.reduce((s, x) => s + x[2], 0)}; × ${tr[0][1] - tr[0][0]} = ${dist6(p, p.modo)} m`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      h += INTK.curva(K, P, t => { const k = Math.min(p.t.length - 2, Math.max(0, Math.floor((t - p.t[0]) / (p.t[1] - p.t[0])))); const u = (t - p.t[k]) / (p.t[k + 1] - p.t[k]); return p.v[k] + (p.v[k + 1] - p.v[k]) * u; }, 'lm d', p.t[0], p.t.at(-1));
      p.t.forEach((t, k) => { h += K.c(P.X(t), P.Y(p.v[k]), 4, 'fk'); });
      return h;
    },
    lee: v => `$d \\approx ${v.d}$ m`,
    aviso: (v, p) => {
      if (v.d === dist6(p, p.modo === 'izq' ? 'der' : 'izq')) return p.mira.otra;
      if (v.d === p.v.reduce((s, x) => s + x, 0) * (p.t[1] - p.t[0])) return p.mira.todos;
      return p.mira.otro;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- en movimiento: llenar el tanque
  // Lecturas del caudal (L/min): se fija el volumen estimado (perilla en decenas de litros) y al soltar el tanque se llena.
  //   tiro { q, t, r, barras: [[t₀, t₁, altura], …], regla, max, ymax, et }   (el volumen es la suma de altura × duración)
  const ESC = 10;
  const vol7 = t => t.barras.reduce((s, [a, b, h]) => s + h * (b - a), 0);
  const C7 = { x: 36, y: 34, w: 170, h: 112 };
  XG.tiros('franjas-tanque', {
    perilla: t => ({ et: t.et, min: 0, max: t.max, cara: v => v * ESC, lee: v => `${v * ESC} L` }),
    meta: t => Math.round(vol7(t) / ESC), alto: 186, ms: 1600, pie: 'Fija el volumen y suelta: el tanque se llena.',
    dib(t, v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: t.t.at(-1) * 1.08, y0: 0, y1: t.ymax }, C7), cap = t.max * ESC;
      let h = INTK.ejes(K, P, { dx: t.t[1] - t.t[0], dy: t.ymax / 2, etx: 'min', ety: 'L/min' });
      t.t.forEach((x, k) => { h += K.c(P.X(x), P.Y(t.r[k]), 4, 'fk') + K.t(P.X(x) + 5, P.Y(t.r[k]) - 7, String(t.r[k]), 's ta', 'start'); });
      h += K.t(8, 14, `caudal; ${t.regla}`, 's tm', 'start');
      h += K.r(244, 34, 76, 112, 'fn', 4) + K.t(282, 26, `tanque de ${cap} L`, 's tm') + K.l(240, 146, 324, 146, 'lm');
      if (v == null) return h;
      const real = vol7(t), bien = v * ESC === real, alto = Math.min(1, v * ESC / cap) * 112 * Math.min(1, f * 1.25);
      h += K.r(244, 146 - alto, 76, alto, f >= 1 ? (bien ? 'fo' : 'ff') : 'fa', 0) + K.t(282, Math.max(46, 140 - alto), `${Math.round(v * ESC * Math.min(1, f * 1.25))} L`, 's');
      return h + K.f(f * 3 - 2, bien ? t.barras.map(([a, b, y]) => K.r(P.X(a), P.Y(y), P.X(b) - P.X(a), P.Y(0) - P.Y(y), 'fo', 0)).join('') + K.t(282, 172, `${real} L`, 's to') : '');
    },
    falla: (t, v) => { const real = vol7(t); return `Con ${v * ESC} L te ${v * ESC > real ? 'pasaste' : 'quedaste corto'}: suma caudal × minutos de cada tramo, con ${t.regla}.`; },
    cuenta: t => { const d = t.barras[0][1] - t.barras[0][0]; return `$(${t.barras.map(x => x[2]).join(' + ')}) \\cdot ${d} = ${vol7(t)}$ L`; },
  });
})();
