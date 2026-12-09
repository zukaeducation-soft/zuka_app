// Cálculo Integral · juegos de la lección int-22 «Longitud de arco y superficie» (spec 2026-12-07-curso-calculo-integral).
// Una curva se mide con polígonos inscritos cada vez más finos: cada tramo es la hipotenusa de un triangulito, ds = √(1 + (y′)²) dx;
// en paramétricas ds = √(x′² + y′²) dt, y al girar la curva cada trocito barre una banda de área 2π·y·ds. Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);
  const T = v => String(Math.round(v * 1000) / 1000);
  // Curvas con su derivada (los parámetros las nombran por clave).
  const CURVAS = {
    'x2/4': { f: x => x * x / 4, d: x => x / 2 },
    x3: { f: x => x ** 3, d: x => 3 * x * x },
    x32: { f: x => 2 / 3 * x ** 1.5, d: x => Math.sqrt(Math.max(0, x)) },
    lncos: { f: x => Math.log(Math.cos(x)), d: x => -Math.tan(x) },
    ex2: { f: x => x * x / 2, d: x => x },
  };
  // Longitud de arco ∫ₐᵇ √(1 + (y′)²) dx por Simpson (n par, fino).
  const largo = (c, a, b, n = 600) => {
    if (b <= a) return 0;
    const g = x => Math.sqrt(1 + c.d(x) ** 2), h = (b - a) / n;
    let s = g(a) + g(b);
    for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * g(a + i * h);
    return s * h / 3;
  };
  // Polígono inscrito de n tramos iguales en x.
  const poli = (c, a, b, n) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += Math.hypot(h, c.f(a + (i + 1) * h) - c.f(a + i * h)); return s; };

  // ---------------------------------------------------------------------------------- la rampa recta: L = Δx·√(1 + m²)
  // Se arrastra el extremo de la rampa (cambia la pendiente m); al comprobar, una cinta mide la rampa.
  //   params { dx, L, ini, sol, raiz (m si se olvida la raíz), uno (m si se olvida el 1), ok }
  const B1 = p => INTK.plano({ x0: -0.5, x1: p.dx + 0.5, y0: -0.3, y1: p.dx * 1.5 + 0.3 }, { x: 40, y: 22, w: 150, h: 150 * (p.dx * 1.5 + 0.6) / (p.dx + 1) });
  const L1 = (p, m) => p.dx * Math.sqrt(1 + m * m);
  XG.figura('rectifica-rampa', {
    ini: p => ({ m: p.ini }),
    manijas: p => { const P = B1(p); return [{ k: 'm', min: 0, max: 1.5, paso: 0.25, en: v => [P.X(p.dx), P.Y(p.dx * v.m)], de: (x, y) => P.y(y) / p.dx }]; },
    ok: (v, p) => v.m === p.sol,
    sol: p => ({ m: p.sol }),
    texto: p => `$m = ${p.sol}$: $L = \\int_0^{${p.dx}} \\sqrt{1 + ${p.sol}^2}\\,dx = ${p.dx} \\cdot ${T(Math.sqrt(1 + p.sol * p.sol))} = ${p.L}$`,
    alto: () => 256, pie: 'Arrastra la punta de la rampa: cambia su pendiente.',
    dib(v, K, p, f) {
      const P = B1(p), y = p.dx * v.m, L = L1(p, v.m), bien = Math.abs(L - p.L) < 1e-9;
      let h = K.l(P.X(-0.5), P.Y(0), P.X(p.dx + 0.5), P.Y(0), 'lm gr')
        + K.p([[P.X(0), P.Y(0)], [P.X(p.dx), P.Y(0)], [P.X(p.dx), P.Y(y)]], 'fn')
        + K.l(P.X(p.dx), P.Y(0), P.X(p.dx), P.Y(y), 'lm d') + K.l(P.X(0), P.Y(0), P.X(p.dx), P.Y(y), 'la gr')
        + K.t((P.X(0) + P.X(p.dx)) / 2, P.Y(0) + 16, `Δx = ${p.dx} m`, 's tm');
      h += K.t(206, 40, `pendiente m = ${N(v.m)}`, 's ta', 'start') + K.t(206, 60, `sube ${N(y)} m`, 's tm', 'start')
        + K.t(206, 92, `meta: rampa de ${p.L} m`, 's ta', 'start');
      return h + K.f(f, K.l(P.X(0) - 4, P.Y(0) - 6, P.X(p.dx) - 4, P.Y(y) - 6, 'lo gr d')
        + K.t(206, 124, `L = ${p.dx}·√(1 + m²)`, 's to', 'start') + K.t(206, 144, `L = ${N(L)} m ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$L = ${p.dx}\\sqrt{1 + ${v.m}^2} = ${T(L1(p, v.m))}$`,
    aviso: (v, p) => {
      if (v.m === p.raiz) return `Con esa pendiente ${p.dx}(1 + m²) = ${p.L}: se olvidó la raíz. La rampa es la hipotenusa, √(Δx² + Δy²).`;
      if (v.m === p.uno) return `Con esa pendiente ${p.dx}·m = ${p.L}: se olvidó el 1. Eso mide solo lo que sube, no la rampa entera.`;
      const L = L1(p, v.m); return `Con m = ${N(v.m)} la rampa mide ${N(L)} m, ${L < p.L ? 'le falta' : 'se pasa'}. Usa L = Δx·√(1 + m²).`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------------- polígonos inscritos que se pegan a la curva
  // Se elige el número de tramos n: el polígono se dibuja y su largo se escribe. Al comprobar sale lo que le falta para L.
  //   params { curva, a, b, L (texto), tol, ini, sol, nmax }
  const C2 = { x: 34, y: 30, w: 280, h: 150 };
  const P2 = p => { const c = CURVAS[p.curva]; return INTK.plano({ x0: p.a, x1: p.b, y0: Math.min(0, c.f(p.a)), y1: c.f(p.b) * 1.08 }, C2); };
  XG.figura('rectifica-poligono', {
    ini: p => ({ n: p.ini }),
    manijas: p => [{ k: 'n', min: 1, max: p.nmax, paso: 1, et: 'número de tramos del polígono' }],
    ok: (v, p) => v.n === p.sol,
    sol: p => ({ n: p.sol }),
    texto: p => { const c = CURVAS[p.curva], L = largo(c, p.a, p.b); return `$n = ${p.sol}$: $P_${p.sol} = ${T(poli(c, p.a, p.b, p.sol))}$ y $L - P_${p.sol} = ${T(L - poli(c, p.a, p.b, p.sol))} < ${p.tol}$`; },
    alto: () => 270,
    dib(v, K, p, f) {
      const c = CURVAS[p.curva], P = P2(p), L = largo(c, p.a, p.b), Pn = poli(c, p.a, p.b, v.n), h0 = (p.b - p.a) / v.n;
      const pts = []; for (let i = 0; i <= v.n; i++) { const x = p.a + i * h0; pts.push([P.X(x), P.Y(c.f(x))]); }
      let h = INTK.ejes(K, P, { dx: 1, dy: 1 }) + INTK.curva(K, P, c.f, 'la gr') + K.pl(pts, 'lf gr') + pts.map(q => K.c(q[0], q[1], 3, 'fk')).join('');
      h += K.t(8, 16, `L = ${N(L, 3)}`, 's ta', 'start') + K.t(110, 16, `polígono P${v.n} = ${N(Pn, 3)}`, 's tf', 'start');
      const bien = v.n === p.sol, gap = L - Pn;
      return h + K.f(f, K.t(332, 212, `L − P${v.n} = ${N(gap, 3)} ${gap < p.tol ? '<' : '≥'} ${p.tol} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const c = CURVAS[p.curva]; return `$P_{${v.n}} = ${T(poli(c, p.a, p.b, v.n))}$, $L - P_{${v.n}} = ${T(largo(c, p.a, p.b) - poli(c, p.a, p.b, v.n))}$`; },
    aviso: (v, p) => {
      const c = CURVAS[p.curva], g = largo(c, p.a, p.b) - poli(c, p.a, p.b, v.n);
      return v.n < p.sol ? `Con ${v.n} tramos al polígono le faltan ${N(g, 3)} para llegar a L: más tramos lo pegan a la curva.`
        : `Con ${v.n} tramos ya cumple, pero con ${v.n - 1} también: se pide el menor número de tramos.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- armar el integrando √(1 + (y′)²)
  // Arriba la curva; abajo L = ∫ √(□ + □) dx. Al comprobar, sale el triangulito dx, dy, ds en un punto de la curva.
  //   params { curva, a, b, ta (texto del límite b), titulo, metas, fichas, trampas, mira, ok }
  const C3 = { x: 40, y: 36, w: 250, h: 96 };
  const P3 = p => { const c = CURVAS[p.curva], ys = [c.f(p.a), c.f(p.b)]; return INTK.plano({ x0: p.a, x1: p.b, y0: Math.min(0, ...ys), y1: Math.max(0, ...ys) + 0.05 }, C3); };
  XG.rotula('rectifica-integrando', {
    slots: () => [{ x: 142, y: 186, w: 84, h: 38 }, { x: 248, y: 186, w: 84, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 216,
    texto: p => `$L = \\int ${p.tex}$`,
    fondo(K, p, f) {
      const c = CURVAS[p.curva], P = P3(p);
      let h = K.t(170, 18, p.titulo, 's ta') + INTK.curva(K, P, c.f, 'la gr') + K.l(P.X(p.a), P.Y(0), P.X(p.b), P.Y(0), 'lm')
        + K.t(P.X(p.a), P.Y(0) + 14, N(p.a), 's tm') + K.t(P.X(p.b), P.Y(0) + 14, p.ta, 's tm');
      h += K.t(98, 192, `L = ∫ √(`, 'ta', 'end') + K.t(195, 192, '+', 'ta') + K.t(294, 192, ') dx', 'ta', 'start');
      const x0 = p.a + (p.b - p.a) * 0.55, dx = (p.b - p.a) * 0.3, y0 = c.f(x0), y1 = y0 + c.d(x0) * dx;
      return h + K.f(f, K.p([[P.X(x0), P.Y(y0)], [P.X(x0 + dx), P.Y(y0)], [P.X(x0 + dx), P.Y(y1)]], 'fn')
        + K.l(P.X(x0), P.Y(y0), P.X(x0 + dx), P.Y(y1), 'lo gr') + K.t(P.X(x0 + dx / 2), P.Y(y0) + (y1 > y0 ? 12 : -5), 'dx', 's tm')
        + K.t(P.X(x0 + dx) + 4, (P.Y(y0) + P.Y(y1)) / 2 + 4, 'dy = y′dx', 's tm', 'start') + K.t(332, 30, `L ≈ ${N(largo(c, p.a, p.b), 3)}`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- hasta dónde alcanza un cable de largo dado
  // Se arrastra b por el eje; el tramo de curva de a a b se resalta. Al comprobar se escribe su longitud.
  //   params { curva, a, Ltex, L, min, max, paso, ini, sol, plano (b si se toma el largo como avance horizontal), ok, x1, y1 }
  const C4 = { x: 34, y: 28, w: 280, h: 178 };
  const P4 = p => INTK.plano({ x0: 0, x1: p.x1, y0: 0, y1: p.y1 }, C4);
  XG.figura('rectifica-hasta-donde', {
    ini: p => ({ b: p.ini }),
    manijas: p => { const P = P4(p); return [{ k: 'b', min: p.min, max: p.max, paso: p.paso, rot: () => 'b', en: v => [P.X(v.b), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.b === p.sol,
    sol: p => ({ b: p.sol }),
    texto: p => `$b = ${p.sol}$: $\\int_{${p.a}}^{${p.sol}} \\sqrt{1 + (y')^2}\\,dx = ${p.Ltex}$`,
    alto: () => 250, pie: 'Arrastra b: el cable va de a hasta b sobre la curva.',
    dib(v, K, p, f) {
      const c = CURVAS[p.curva], P = P4(p), L = largo(c, p.a, v.b), bien = v.b === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2 }) + INTK.curva(K, P, c.f, 'lm') + INTK.curva(K, P, c.f, 'la gr', p.a, v.b)
        + K.l(P.X(v.b), P.Y(0), P.X(v.b), P.Y(c.f(v.b)), 'lm d') + K.c(P.X(v.b), P.Y(c.f(v.b)), 4, 'fk')
        + K.t(8, 16, `meta: cable de ${p.Lmeta}`, 's ta', 'start');
      return h + K.f(f, K.t(332, 16, `L(${N(v.b)}) = ${N(L, 3)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$L = \\int_{${p.a}}^{${v.b}} \\sqrt{1 + (y')^2}\\,dx = ${T(largo(CURVAS[p.curva], p.a, v.b))}$`,
    aviso: (v, p) => {
      if (v.b === p.plano) return 'Así sería si el cable fuera horizontal: la curva también sube, así que con menos avance ya mide lo pedido.';
      const L = largo(CURVAS[p.curva], p.a, v.b);
      return `Hasta b = ${N(v.b)} el cable mide ${N(L, 2)}: ${L < p.L ? 'le falta' : 'se pasa'}. Integra √(1 + (y′)²) de ${p.a} a b.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- paramétricas: el recorrido es ∫ √(x′² + y′²) dt
  // Arriba el camino del dron; abajo L = ∫ √(□ + □) dt. Al comprobar, el dron recorre el camino con su odómetro.
  //   params { titulo, xs, ys (para dibujar: 'a·t^k'), T, ta, tex, metas, fichas, trampas, mira, Lval, ok }
  const C5 = { x: 40, y: 34, w: 250, h: 106 };
  const pos5 = (p, t) => [p.xs[0] * t ** p.xs[1], p.ys[0] * t ** p.ys[1]];
  XG.rotula('rectifica-dron', {
    slots: () => [{ x: 142, y: 196, w: 84, h: 38 }, { x: 248, y: 196, w: 84, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 224,
    texto: p => `$L = \\int ${p.tex} = ${p.Lval}$`,
    fondo(K, p, f) {
      const [X1, Y1] = pos5(p, p.T), P = INTK.plano({ x0: 0, x1: X1 * 1.05, y0: 0, y1: Y1 * 1.05 }, C5), q = [];
      for (let i = 0; i <= 60; i++) { const [x, y] = pos5(p, p.T * i / 60); q.push([P.X(x), P.Y(y)]); }
      let h = K.t(170, 18, p.titulo, 's ta') + INTK.ejes(K, P, { dx: 0, dy: 0 }) + K.pl(q, 'la gr') + K.c(q[0][0], q[0][1], 4, 'fk')
        + K.t(142, 166, '(x′)²', 's tm') + K.t(248, 166, '(y′)²', 's tm');
      h += K.t(98, 202, 'L = ∫ √(', 'ta', 'end') + K.t(195, 202, '+', 'ta') + K.t(294, 202, ') dt', 'ta', 'start');
      const k = Math.round(f * 60), [xf, yf] = pos5(p, p.T * k / 60);
      return h + K.f(f, K.pl(q.slice(0, k + 1), 'lo gr') + K.c(P.X(xf), P.Y(yf), 5, 'fo') + K.t(332, 150, `recorrido: ${N(p.Lval * Math.min(1, f), 1)} m`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------------- girar un segmento: la superficie de un cono
  // y = (r/h)·x de 0 a h gira alrededor del eje x. Se arrastra el radio r del borde; al comprobar sale S = π·r·√(h² + r²).
  //   params { h, S (múltiplo de π), ini, sol, dxmal (r si se usa dx en vez de ds), ok }
  const B6 = p => INTK.plano({ x0: -0.4, x1: p.h + 0.6, y0: -6.4, y1: 6.4 }, { x: 30, y: 24, w: 180, h: 204 });
  const S6 = (p, r) => r * Math.sqrt(p.h * p.h + r * r);
  XG.figura('manto-cono', {
    ini: p => ({ r: p.ini }),
    manijas: p => { const P = B6(p); return [{ k: 'r', min: 0.5, max: 6, paso: 0.25, rot: () => 'r', en: v => [P.X(p.h), P.Y(v.r)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.r === p.sol,
    sol: p => ({ r: p.sol }),
    texto: p => `$r = ${p.sol}$: $S = 2\\pi\\int_0^{${p.h}} y\\,ds = \\pi \\cdot ${p.sol} \\cdot ${T(Math.sqrt(p.h * p.h + p.sol * p.sol))} = ${p.S}\\pi$`,
    alto: () => 240, pie: 'Arrastra el borde: el cono se abre o se cierra.',
    dib(v, K, p, f) {
      const P = B6(p), r = v.r, X = P.X(p.h), rx = Math.max(4, r * P.ux * 0.28), S = S6(p, r), bien = Math.abs(S - p.S) < 1e-9;
      const el = []; for (let i = 0; i <= 40; i++) { const a = Math.PI * 2 * i / 40; el.push([X + rx * Math.cos(a), P.Y(r * Math.sin(a))]); }
      let h = K.l(P.X(-0.4), P.Y(0), P.X(p.h + 0.6), P.Y(0), 'lm d') + K.p([[P.X(0), P.Y(0)], [X, P.Y(r)], [X, P.Y(-r)]], 'fn')
        + K.pl(el, 'lm') + K.l(P.X(0), P.Y(0), X, P.Y(r), 'la gr') + K.l(P.X(0), P.Y(0), X, P.Y(-r), 'lm')
        + K.t((P.X(0) + X) / 2, P.Y(0) + 16, `${p.h}`, 's tm') + K.t(8, 16, `y = (r/${p.h})·x gira en torno al eje x`, 's tm', 'start');
      h += K.t(222, 60, `radio r = ${N(r)}`, 's ta', 'start') + K.t(222, 86, `meta: S = ${p.S}π`, 's ta', 'start');
      return h + K.f(f, K.t(222, 120, `generatriz = ${N(Math.sqrt(p.h * p.h + r * r))}`, 's to', 'start')
        + K.t(222, 142, `S = π·r·generatriz`, 's to', 'start') + K.t(222, 164, `S = ${N(S)}π ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$S = \\pi \\cdot ${v.r} \\cdot \\sqrt{${p.h}^2 + ${v.r}^2} = ${T(S6(p, v.r))}\\pi$`,
    aviso: (v, p) => {
      if (v.r === p.dxmal) return `Ese radio cumple 2π∫ y dx = ${p.S}π: se usó dx en vez de ds. La banda está inclinada: mide ds = √(1 + (y′)²) dx.`;
      const S = S6(p, v.r); return `Con r = ${N(v.r)} la superficie es ${N(S)}π, ${S < p.S ? 'menos' : 'más'} de ${p.S}π. Cada banda mide 2π·y·ds.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- la esfera cortada: el casquete y su área
  // Esfera de radio R (vista de lado). Se arrastra el corte c; el casquete de c a R se pinta. Al comprobar: S = 2π·R·(R − c).
  //   params { R, S (múltiplo de π), ini, sol, ok }
  const B7 = p => INTK.plano({ x0: -p.R - 0.4, x1: p.R + 0.4, y0: -p.R - 0.4, y1: p.R + 0.4 }, { x: 30, y: 26, w: 180, h: 180 });
  XG.figura('manto-casquete', {
    ini: p => ({ c: p.ini }),
    manijas: p => { const P = B7(p); return [{ k: 'c', min: -p.R + 0.5, max: p.R - 0.5, paso: 0.5, rot: () => 'c', en: v => [P.X(v.c), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.c === p.sol,
    sol: p => ({ c: p.sol }),
    texto: p => `$c = ${p.sol}$: $S = 2\\pi\\int_{${p.sol}}^{${p.R}} y\\sqrt{1 + (y')^2}\\,dx = 2\\pi \\cdot ${p.R} \\cdot ${T(p.R - p.sol)} = ${p.S}\\pi$`,
    alto: () => 236, pie: 'Arrastra el corte c: el casquete va de c hasta el borde.',
    dib(v, K, p, f) {
      const P = B7(p), R = p.R, c = v.c, w = Math.sqrt(R * R - c * c), arco = [];
      const a0 = Math.acos(c / R);
      for (let i = 0; i <= 40; i++) { const a = -a0 + 2 * a0 * i / 40; arco.push([P.X(R * Math.cos(a)), P.Y(R * Math.sin(a))]); }
      const S = 2 * R * (R - c), bien = v.c === p.sol;
      let h = K.c(P.X(0), P.Y(0), R * P.ux, 'fn') + K.p(arco, 'fa') + K.pl(arco, 'la gr') + K.l(P.X(-R - 0.4), P.Y(0), P.X(R + 0.4), P.Y(0), 'lm d')
        + K.l(P.X(c), P.Y(w), P.X(c), P.Y(-w), 'lf gr') + K.t(P.X(0), P.Y(R) - 6, `esfera de radio ${R}`, 's tm');
      h += K.t(222, 60, `corte c = ${N(c)}`, 's ta', 'start') + K.t(222, 86, `meta: S = ${p.S}π`, 's ta', 'start');
      return h + K.f(f, K.l(P.X(c), P.Y(-R) + 8, P.X(R), P.Y(-R) + 8, 'lo') + K.t((P.X(c) + P.X(R)) / 2, P.Y(-R) + 22, `ancho ${N(R - c)}`, 's to')
        + K.t(222, 120, `y·ds = ${R}·dx`, 's to', 'start') + K.t(222, 142, `S = 2π·${R}·${N(R - c)}`, 's to', 'start')
        + K.t(222, 164, `S = ${N(S)}π ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$S = 2\\pi \\cdot ${p.R} \\cdot (${p.R} - ${v.c < 0 ? `(${v.c})` : v.c}) = ${T(2 * p.R * (p.R - v.c))}\\pi$`,
    aviso: (v, p) => {
      const S = 2 * p.R * (p.R - v.c);
      return `Ahí el casquete tiene ${N(S)}π, ${S < p.S ? 'menos' : 'más'} de ${p.S}π. En la esfera y·√(1 + (y′)²) = ${p.R}: el área solo depende del ancho.`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------- en movimiento: la piedrita en la rueda (la cicloide)
  // Una rueda de radio r rueda sin resbalar; una piedrita pegada al borde traza una cicloide. Se fija el tiempo T (en sextos de π)
  // y al soltar la rueda rueda: el odómetro de la piedrita suma √(x′² + y′²) dt = 4r(1 − cos(T/2)).
  //   tiro { q, r, d (metros pedidos), T (sextos de π) }
  const piFr = v => { if (v === 0) return '0'; const g = (a, b) => (b ? g(b, a % b) : a), k = g(v, 6), n = v / k, d = 6 / k; return `${n === 1 ? '' : n}π${d === 1 ? '' : `/${d}`}`; };
  const piTx = v => { const g = (a, b) => (b ? g(b, a % b) : a), k = g(v, 6), n = v / k, d = 6 / k; return d === 1 ? `${n === 1 ? '' : n}\\pi` : `\\tfrac{${n === 1 ? '' : n}\\pi}{${d}}`; };
  const rec8 = (r, t) => 4 * r * (1 - Math.cos(t / 2));
  XG.tiros('rectifica-piedrita', {
    perilla: () => ({ et: 'tiempo T, en sextos de π', min: 0, max: 12, cara: v => v, lee: v => `T = ${piFr(v)}` }),
    meta: t => t.T, alto: 206, ms: 1900, pie: 'Fija el tiempo y suelta: la rueda rueda.',
    dib(t, v, K, p, f) {
      const r = t.r, s = Math.min(280 / (2 * Math.PI * r + 2 * r), 22), x0 = 30, y0 = 150, X = x => x0 + r * s + x * s, Y = y => y0 - y * s;
      const T1 = v == null ? 0 : v * Math.PI / 6 * f, q = [];
      for (let i = 0; i <= 60; i++) { const u = T1 * i / 60; q.push([X(r * (u - Math.sin(u))), Y(r * (1 - Math.cos(u)))]); }
      let h = K.l(10, y0, 330, y0, 'lm gr') + K.c(X(r * T1), Y(r), r * s, 'fn') + K.l(X(r * T1), Y(r), X(r * (T1 - Math.sin(T1))), Y(r * (1 - Math.cos(T1))), 'lm')
        + (T1 > 0 ? K.pl(q, 'lo gr') : '') + K.c(X(r * (T1 - Math.sin(T1))), Y(r * (1 - Math.cos(T1))), 5, 'fF')
        + K.t(8, 16, `rueda de radio ${r} m · meta: ${t.d} m`, 's ta', 'start');
      h += K.t(8, 176, `piedrita: ${N(rec8(r, T1), 2)} m`, 's to', 'start') + K.t(332, 176, `centro: ${N(r * T1, 2)} m`, 's tm', 'end');
      if (v == null) return h;
      const bien = v === t.T;
      return h + K.f(f * 3 - 2, K.t(170, 198, `a T = ${piFr(v)}: ${N(rec8(r, v * Math.PI / 6), 2)} m`, `s ${bien ? 'to' : 'tf'}`));
    },
    falla: (t, v) => { const d = rec8(t.r, v * Math.PI / 6); return `A T = ${piFr(v)} la piedrita recorrió ${N(d, 2)} m (el centro, ${N(t.r * v * Math.PI / 6, 2)} m): ${d < t.d ? 'le falta' : 'se pasó'}.`; },
    cuenta: t => `$\\int_0^{${piTx(t.T)}} \\sqrt{x'^2 + y'^2}\\,dt = 4 \\cdot ${t.r}\\left(1 - \\cos\\tfrac{T}{2}\\right) = ${t.d}$`,
  });
})();
