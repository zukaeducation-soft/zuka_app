// Cálculo Integral · juegos de la lección int-4 «Propiedades y valor medio» (spec 2026-12-07-curso-calculo-integral). Las reglas de
// la integral (linealidad, límites iguales o al revés, partir el intervalo), comparar y acotar con m y M, y el valor promedio como la
// altura que nivela el área, con el punto c del teorema del valor medio. Armazones de figura-kit.js con INTK y las piezas XPK.
(() => {
  const num = (v, d = 2) => INTK.num(v, d);
  // Poligonal por puntos [[x, y], …]: su valor en x y el área bajo ella entre el primero y t (trapecios).
  const poli = pts => x => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      if (x <= x1 + 1e-12 || i === pts.length - 2) return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
    }
    return pts.at(-1)[1];
  };
  const acum = (pts, t) => {
    const f = poli(pts); let s = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0] = pts[i], x1 = Math.min(pts[i + 1][0], t);
      if (x1 <= x0) break;
      s += (f(x0) + f(x1)) / 2 * (x1 - x0);
    }
    return s;
  };
  const areaPoli = pts => acum(pts, pts.at(-1)[0]);
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
  const lim = (a, b) => `∫${String(a).split('').map(c => SUB[c] || c).join('')}${String(b).split('').map(c => SUP[c] || c).join('')}`;

  // ------------------------------------------------------------------- reglas: piezas, límites al revés y linealidad
  // Con tres integrales dadas se arrastra el valor de otras cuatro.  params { datos: [texto], filas: [texto], cuentas: [texto],
  //   metas, fichas, mira: [aviso por fila], trampas: { 'fila:ficha': aviso }, ok }
  const yR = i => 70 + i * 46;
  XG.rotula('integral-trozos-reglas', {
    slots: p => p.filas.map((_, i) => ({ x: 284, y: yR(i), w: 84, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.filas.map((t, i) => `${t} = ${p.metas[i]}`).join('; '), alto: () => 250,
    fondo: (K, p, f) => K.r(8, 8, 324, 30, 'fn', 6) + K.t(170, 28, p.datos.join('     '), 's ta')
      + p.filas.map((t, i) => (i ? K.l(8, yR(i) - 23, 332, yR(i) - 23, 'ls') : '') + K.t(14, yR(i) + 5, t, '', 'start') + K.t(230, yR(i) + 5, '=', 'ta')
        + K.f(f, K.t(14, yR(i) + 20, p.cuentas[i], 's tm', 'start'))).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------------- partir el intervalo: dónde poner la pared c
  // f(t) = m·t + q en [a, b]; se arrastra c para que ∫_c^b f valga `der`.  v { c }   params { m, q, a, b, der, c, c0, y1, mira, ok }
  const fLin = p => t => p.m * t + p.q;
  const izq = (p, c) => p.m * (c * c - p.a * p.a) / 2 + p.q * (c - p.a);
  const planoP = p => INTK.plano({ x0: p.a, x1: p.b, y0: 0, y1: p.y1 }, { x: 34, y: 22, w: 280, h: 180 });
  XG.figura('integral-parte-intervalo', {
    ini: p => ({ c: p.c0 }),
    manijas: p => { const P = planoP(p); return [{ k: 'c', min: p.a, max: p.b, paso: 1, rot: () => 'c', en: v => [P.X(v.c), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.c === p.c,
    sol: p => ({ c: p.c }),
    texto: p => `$c = ${p.c}$: $\\int_{${p.a}}^{${p.c}} = ${izq(p, p.c)}$ y $\\int_{${p.c}}^{${p.b}} = ${p.der}$`,
    alto: () => 236, pie: 'Arrastra la pared c por el eje.',
    dib(v, K, p, f) {
      const P = planoP(p), F = fLin(p), c = v.c, T = izq(p, p.b), L = izq(p, c), R = T - L, bien = R === p.der;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 't', ety: '', rejilla: true })
        + INTK.area(K, P, F, p.a, c, 'fg') + INTK.area(K, P, F, c, p.b, 'fa') + INTK.curva(K, P, F, 'la gr')
        + K.l(P.X(c), P.Y(0), P.X(c), P.Y(F(c)), 'lf gr') + K.t(40, 16, `${lim(p.a, p.b)} f dt = ${T}`, 's tm', 'start');
      return h + K.f(f, K.t(332, 16, `${lim(p.a, 'c')} = ${num(L)}   ${lim('c', p.b)} = ${num(R)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\int_{${p.a}}^{${v.c}} f\\,dt = ${num(izq(p, v.c))}$ y $\\int_{${v.c}}^{${p.b}} f\\,dt = ${izq(p, p.b)} - ${num(izq(p, v.c))} = ${num(izq(p, p.b) - izq(p, v.c))}$`,
    aviso: (v, p) => { const R = izq(p, p.b) - izq(p, v.c); return `${R > p.der ? p.mira[0] : p.mira[1]} Con c = ${v.c}, a la derecha de la pared quedan ${num(R)}.`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- comparar: ≤ entre dos integrales
  // Tres renglones ∫ f ☐ ∫ g en el mismo intervalo (a puede ser mayor que b); se arrastra <, > o =. Al lado, las dos curvas.
  //   params { filas: [{ a, b, f, g, vf, vg }], metas, fichas, mira, trampas, ok }   f, g: nombres de FN
  const FN = { x3: [x => x ** 3, 'x³'], x: [x => x, 'x'], rx: [x => Math.sqrt(x), '√x'], x2m: [x => x / 2, 'x/2'], x2: [x => x * x, 'x²'], ux: [x => 1 / x, '1/x'], uno: [() => 1, '1'] };
  const yC = i => 42 + i * 80;
  const mini = (K, r, y) => {
    const lo = Math.min(r.a, r.b), hi = Math.max(r.a, r.b), [f] = FN[r.f], [g] = FN[r.g];
    let top = 0; for (let k = 0; k <= 20; k++) { const x = lo + (hi - lo) * k / 20; top = Math.max(top, f(x), g(x)); }
    const P = INTK.plano({ x0: lo, x1: hi, y0: 0, y1: top * 1.1 }, { x: 14, y: y - 28, w: 66, h: 50 });
    return K.l(14, y + 22, 80, y + 22, 'lm') + INTK.curva(K, P, f, 'la gr') + INTK.curva(K, P, g, 'lg gr')
      + K.t(14, y + 36, String(lo), 's tm') + K.t(80, y + 36, String(hi), 's tm');
  };
  XG.rotula('integral-compara-curvas', {
    slots: p => p.filas.map((_, i) => ({ x: 206, y: yC(i), w: 48, h: 38 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 250,
    texto: p => p.filas.map((r, i) => `${lim(r.a, r.b)} ${FN[r.f][1]} ${p.metas[i]} ${lim(r.a, r.b)} ${FN[r.g][1]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((r, i) => (i ? K.l(8, yC(i) - 40, 332, yC(i) - 40, 'ls') : '') + mini(K, r, yC(i))
      + K.t(178, yC(i) + 5, `${lim(r.a, r.b)} ${FN[r.f][1]} dx`, 'ta', 'end') + K.t(236, yC(i) + 5, `${lim(r.a, r.b)} ${FN[r.g][1]} dx`, 'tg', 'start')
      + K.f(f, K.t(178, yC(i) + 24, `= ${r.vf}`, 's tm', 'end') + K.t(236, yC(i) + 24, `= ${r.vg}`, 's tm', 'start'))).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------------- cotas: m y M, el mínimo y el máximo en [a, b]
  // f(x) = c0 + c1·x + c2·x²; se arrastran las rectas m y M.  v { m, M }   params { cs, a, b, x1, y1, m, M, m0, M0, ok }
  const fCua = p => x => p.cs[0] + p.cs[1] * x + p.cs[2] * x * x;
  const extremos = p => { const F = fCua(p); let lo = [p.a, F(p.a)], hi = [p.a, F(p.a)]; for (let k = 0; k <= 400; k++) { const x = p.a + (p.b - p.a) * k / 400, y = F(x); if (y < lo[1]) lo = [x, y]; if (y > hi[1]) hi = [x, y]; } return { lo, hi }; };
  const planoC = p => INTK.plano({ x0: 0, x1: p.x1, y0: 0, y1: p.y1 }, { x: 34, y: 24, w: 240, h: 196 });
  XG.figura('cota-alturas-min-max', {
    ini: p => ({ m: p.m0, M: p.M0 }),
    manijas: p => { const P = planoC(p); return [
      { k: 'm', min: 0, max: p.y1, paso: 1, rot: () => 'm', en: v => [P.X(p.b) + 22, P.Y(v.m)], de: (x, y) => P.y(y) },
      { k: 'M', min: 0, max: p.y1, paso: 1, rot: () => 'M', en: v => [P.X(p.b) + 50, P.Y(v.M)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.m === p.m && v.M === p.M,
    sol: p => ({ m: p.m, M: p.M }),
    texto: p => `$m = ${p.m}$ y $M = ${p.M}$: $${p.m * (p.b - p.a)} \\le \\int_{${p.a}}^{${p.b}} f(x)\\,dx \\le ${p.M * (p.b - p.a)}$`,
    alto: () => 250, pie: 'Arrastra m y M hacia arriba o hacia abajo.',
    dib(v, K, p, f) {
      const P = planoC(p), F = fCua(p), w = p.b - p.a, { m, M } = v;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, rejilla: true }) + INTK.curva(K, P, F, 'lm', 0, p.x1)
        + K.l(P.X(p.a), P.Y(0), P.X(p.a), P.Y(p.y1), 'lm d') + K.l(P.X(p.b), P.Y(0), P.X(p.b), P.Y(p.y1), 'lm d')
        + K.f(f, INTK.area(K, P, F, p.a, p.b, 'fa') + K.r(P.X(p.a), P.Y(m), P.X(p.b) - P.X(p.a), P.Y(0) - P.Y(m), 'fo', 0))
        + INTK.curva(K, P, F, 'la gr', p.a, p.b)
        + K.l(P.X(p.a), P.Y(m), P.X(p.b), P.Y(m), 'lo gr') + K.l(P.X(p.a), P.Y(M), P.X(p.b), P.Y(M), 'lf gr');
      const debajo = x => (F(x) < m - 1e-9 ? F(x) : NaN), encima = x => (F(x) > M + 1e-9 ? F(x) : NaN);
      const bien = m === p.m && M === p.M;
      return h + K.f(f, INTK.curva(K, P, debajo, 'lf gr', p.a, p.b) + INTK.curva(K, P, encima, 'lf gr', p.a, p.b)
        + K.t(40, 16, `${m}·${w} = ${m * w}  ≤  ${lim(p.a, p.b)} f dx  ≤  ${M}·${w} = ${M * w}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$${v.m} \\cdot ${p.b - p.a} \\le \\int_{${p.a}}^{${p.b}} f(x)\\,dx \\le ${v.M} \\cdot ${p.b - p.a}$`,
    aviso(v, p) {
      const { lo, hi } = extremos(p), F = fCua(p), punta = y => [p.a, p.b].some(x => Math.abs(F(x) - y) < 1e-9);
      if (v.m > p.m) return `${punta(v.m) ? 'Tomaste el valor de un extremo, pero adentro la curva baja más.' : 'La curva baja de tu m.'} Cerca de x = ${num(lo[0], 1)} queda por debajo: m no es una cota.`;
      if (v.m < p.m) return 'Tu m sí queda debajo de toda la curva, pero sobra espacio: súbela hasta que toque el punto más bajo de [a, b].';
      if (v.M < p.M) return `${punta(v.M) ? 'Tomaste el valor de un extremo, pero la curva sube más.' : 'La curva se sale por encima de tu M.'} Cerca de x = ${num(hi[0], 1)} pasa por arriba.`;
      return 'Tu M sí queda encima de toda la curva, pero sobra espacio: bájala hasta que toque el punto más alto de [a, b].';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- nivelar la montaña: el valor promedio
  // Perfil poligonal; se arrastra la línea h hasta la altura del rectángulo de igual área.  v { h }
  //   params { pts, h, h0, y1, ok }
  const planoN = p => INTK.plano({ x0: p.pts[0][0], x1: p.pts.at(-1)[0], y0: 0, y1: p.y1 }, { x: 34, y: 16, w: 252, h: 200 });
  XG.figura('valor-medio-nivela', {
    ini: p => ({ h: p.h0 }),
    manijas: p => { const P = planoN(p); return [{ k: 'h', min: 0, max: p.y1, paso: 0.5, rot: () => 'h', en: v => [P.X(P.x1) + 24, P.Y(v.h)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.h === p.h,
    sol: p => ({ h: p.h }),
    texto: p => { const a = p.pts[0][0], b = p.pts.at(-1)[0]; return `$h = \\tfrac{${areaPoli(p.pts)}}{${b - a}} = ${p.h}$`; },
    alto: () => 244, pie: 'Arrastra la línea h hacia arriba o hacia abajo.',
    dib(v, K, p, f) {
      const P = planoN(p), F = poli(p.pts), a = P.x0, b = P.x1, w = b - a, A = areaPoli(p.pts), hv = v.h, R = hv * w, bien = R === A;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'x', ety: '', rejilla: true }) + INTK.area(K, P, F, a, b, 'fa') + K.pl(p.pts.map(([x, y]) => [P.X(x), P.Y(y)]), 'la gr');
      h += K.f(f, INTK.area(K, P, x => Math.max(F(x), hv), a, b, 'ff', () => hv) + INTK.area(K, P, () => hv, a, b, 'fo', x => Math.min(F(x), hv)));
      h += K.l(P.X(a), P.Y(hv), P.X(b), P.Y(hv), 'lo gr d') + K.l(P.X(a), P.Y(hv), P.X(a), P.Y(0), 'lo d') + K.l(P.X(b), P.Y(hv), P.X(b), P.Y(0), 'lo d');
      return h + K.f(f, K.t(332, 14, `montaña ${num(A)}   rectángulo ${num(hv)}·${w} = ${num(R)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const w = p.pts.at(-1)[0] - p.pts[0][0], A = areaPoli(p.pts); return `$\\tfrac{1}{${w}}\\int f\\,dx = \\tfrac{${A}}{${w}} = ${num(A / w)}$; tu rectángulo: $${v.h} \\cdot ${w} = ${num(v.h * w)}$`; },
    aviso(v, p) {
      const ys = p.pts.map(q => q[1]), mx = Math.max(...ys), mn = Math.min(...ys), w = p.pts.at(-1)[0] - p.pts[0][0], A = areaPoli(p.pts);
      if (v.h === (ys[0] + ys.at(-1)) / 2) return 'Promediaste solo las dos puntas: el promedio de una función mira todas sus alturas, es el área entre el ancho.';
      if (v.h === (mx + mn) / 2) return 'Esa es la mitad entre el pico y el fondo; el nivel que conserva la arena es el área repartida en el ancho.';
      if (v.h === mx / 2) return 'La mitad del pico no conserva el área: mide la montaña por trozos y reparte ese total en todo el ancho.';
      return v.h * w > A ? 'Tu rectángulo tiene más área que la montaña: con ese nivel faltaría arena. Bájalo.' : 'Tu rectángulo tiene menos área que la montaña: con ese nivel sobraría arena. Súbelo.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- el punto c del teorema del valor medio, con f = k/x²
  // Se sabe ∫_a^b f = I; se mueve c hasta que el rectángulo f(c)·(b − a) tenga esa área.  v { c }
  //   params { k, a, b, I, c, c0, paso, y1, dy, ok }
  const fInv = p => x => p.k / (x * x);
  const planoV = p => INTK.plano({ x0: 0, x1: p.b, y0: 0, y1: p.y1 }, { x: 34, y: 18, w: 280, h: 180 });
  XG.figura('valor-medio-punto-c', {
    ini: p => ({ c: p.c0 }),
    manijas: p => { const P = planoV(p); return [{ k: 'c', min: p.a, max: p.b, paso: p.paso, rot: () => 'c', en: v => [P.X(v.c), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.c === p.c,
    sol: p => ({ c: p.c }),
    texto: p => `$c = ${p.c}$: $f(${p.c}) = ${num(p.I / (p.b - p.a))}$, el promedio`,
    alto: () => 236, pie: 'Arrastra c por el eje: la tapa del rectángulo sigue a la curva.',
    dib(v, K, p, f) {
      const P = planoV(p), F = fInv(p), w = p.b - p.a, fc = F(v.c), yc = Math.min(fc, p.y1), R = fc * w, bien = Math.abs(R - p.I) < 1e-9;
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy, etx: 'x', ety: '', rejilla: false }) + INTK.area(K, P, F, p.a, p.b, 'fa')
        + INTK.curva(K, P, F, 'la gr')
        + K.l(P.X(p.a), P.Y(yc), P.X(p.b), P.Y(yc), 'lo gr') + K.l(P.X(p.a), P.Y(yc), P.X(p.a), P.Y(0), 'lo gr') + K.l(P.X(p.b), P.Y(yc), P.X(p.b), P.Y(0), 'lo gr')
        + K.l(P.X(v.c), P.Y(0), P.X(v.c), P.Y(yc), 'lo d') + (fc <= p.y1 ? K.c(P.X(v.c), P.Y(fc), 5, 'fk') : '')
        + K.t(40, 14, `${lim(p.a, p.b)} f dx = ${p.I}`, 's tm', 'start');
      return h + K.f(f, K.t(332, 14, `f(${num(v.c)})·${w} = ${num(fc)}·${w} = ${num(R)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$f(${v.c}) \\cdot (${p.b} - ${p.a}) = ${num(fInv(p)(v.c))} \\cdot ${p.b - p.a} = ${num(fInv(p)(v.c) * (p.b - p.a))}$`,
    aviso(v, p) {
      const R = fInv(p)(v.c) * (p.b - p.a);
      if (v.c === (p.a + p.b) / 2) return 'El punto medio del intervalo no es el c del teorema: c es donde f toma su valor promedio, la integral entre el ancho.';
      return R > p.I ? 'Ese rectángulo tiene más área que la región: f(c) quedó por encima del promedio. Mueve c hacia donde la curva es más baja.'
        : 'Ese rectángulo tiene menos área que la región: f(c) quedó por debajo del promedio. Mueve c hacia donde la curva es más alta.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- en movimiento: la bomba de caudal medio
  // La manguera echa Q(t) (poligonal); se fija el caudal constante de una bomba y al soltar se llenan los dos tanques.
  //   tiro { q, pts, r }
  const YQ = 14, TQ = { x: 30, y: 30, w: 166, h: 140 };
  XG.tiros('valor-medio-bomba', {
    perilla: () => ({ et: 'Caudal constante de la bomba (L/min)', min: 0, max: YQ, cara: v => v, lee: v => `${v} L/min` }),
    meta: t => t.r, alto: 206, ms: 1800, pie: 'Fija el caudal de la bomba y suelta.',
    dib(t, v, K, p, f) {
      const T = t.pts.at(-1)[0], P = INTK.plano({ x0: 0, x1: T, y0: 0, y1: YQ }, TQ), Q = poli(t.pts), V = areaPoli(t.pts), S = YQ * T;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, etx: 't', ety: '' }) + K.t(8, 16, 'Q(t) de la manguera, en L/min', 's tm', 'start')
        + INTK.curva(K, P, Q, 'la gr', 0, T);
      const tanque = (x, et) => K.r(x, 30, 44, 140, 'fn', 4) + K.t(x + 22, 188, et, 's tm');
      h += tanque(226, 'manguera') + tanque(284, 'bomba');
      if (v == null) return h;
      const tf = f * T, A = acum(t.pts, tf), B = v * tf, nivel = q => 170 - 140 * Math.min(1, q / S), bien = v === t.r;
      h += INTK.area(K, P, Q, 0, tf, 'fa') + K.l(P.X(0), P.Y(v), P.X(T), P.Y(v), 'lo gr d')
        + K.r(226, nivel(A), 44, 170 - nivel(A), 'fa', 0) + K.r(284, nivel(B), 44, 170 - nivel(B), f >= 1 ? (bien ? 'fo' : 'ff') : 'fo', 0);
      return h + K.f(f * 3 - 2, K.l(220, nivel(V), 334, nivel(V), 'lm d') + K.t(248, nivel(V) - 6, `${num(V)} L`, 's ta') + K.t(306, Math.max(24, nivel(v * T) - 6), `${num(v * T)} L`, `s ${bien ? 'to' : 'tf'}`));
    },
    falla: (t, v) => { const T = t.pts.at(-1)[0], V = areaPoli(t.pts), B = v * T; return `Con ${v} L/min la bomba echa ${v}·${T} = ${B} L y la manguera ${num(V)} L: ${B > V ? 'sobran' : 'faltan'} ${num(Math.abs(B - V))} L.`; },
    cuenta: t => { const T = t.pts.at(-1)[0]; return `$\\bar Q = \\tfrac{1}{${T}}\\int_0^{${T}} Q(t)\\,dt = \\tfrac{${num(areaPoli(t.pts))}}{${T}} = ${t.r}$`; },
  });
})();
