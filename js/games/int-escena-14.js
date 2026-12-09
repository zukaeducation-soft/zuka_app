// Cálculo Integral · juegos de la lección int-14 «Trapecio y Simpson» (spec 2026-12-07-curso-calculo-integral). Integrar con
// números: el trapecio une con rectas los puntos de la curva (pesos 1 2 2 … 2 1 y Δx/2), Simpson los une de tres en tres con
// parábolas (pesos 1 4 2 4 … 4 1 y Δx/3, n par), la concavidad dice si el trapecio se pasa o se queda corto y las cotas del error
// dicen cuántas franjas hacen falta. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujados con INTK y XPK.
(() => {
  const N = (v, d) => INTK.num(v, d);
  const r6 = x => Math.round(x * 1e6) / 1e6;
  const cerca = (a, b) => Math.abs(a - b) < 1e-6;
  // f(x) = c₀ + c₁x + c₂x² … (la función va en los parámetros como coeficientes).
  const F = c => x => c.reduce((s, a, k) => s + a * x ** k, 0);
  const integra = (c, a, b) => c.reduce((s, q, k) => s + q * (b ** (k + 1) - a ** (k + 1)) / (k + 1), 0);
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(d => SUB[d] || d).join('');
  const rango = n => Array.from({ length: n }, (_, i) => i);
  const pesosT = n => rango(n + 1).map(i => (i === 0 || i === n ? 1 : 2));
  const pesosS = n => rango(n + 1).map(i => (i === 0 || i === n ? 1 : i % 2 ? 4 : 2));
  // Regla del trapecio o de Simpson con valores igualmente espaciados (paso h).
  const reglaT = (ys, h) => h / 2 * ys.reduce((s, y, i) => s + pesosT(ys.length - 1)[i] * y, 0);
  const reglaS = (ys, h) => h / 3 * ys.reduce((s, y, i) => s + pesosS(ys.length - 1)[i] * y, 0);

  // ------------------------------------------------------------------------- los techos del trapecio
  // Cada corte xᵢ tiene un vértice que se sube o se baja; los techos son las rectas entre vértices vecinos. Vale cuando cada
  // vértice toca la curva: entonces el área de los trapecios es Tₙ.  v { h0, h1, … }
  //   params { c, et, a, b, n, B, dy, ph, h0, mira: { bordes, otro }, ok }
  const C1 = { x: 34, y: 26, w: 286, h: 170 };
  const P1 = p => INTK.plano(p.B, C1);
  const xs1 = p => rango(p.n + 1).map(i => r6(p.a + i * (p.b - p.a) / p.n));
  const ys1 = p => xs1(p).map(x => r6(F(p.c)(x)));
  const hs1 = (v, p) => rango(p.n + 1).map(i => v[`h${i}`]);
  const T1 = (hs, p) => reglaT(hs, (p.b - p.a) / p.n);
  XG.figura('trapecio-nodos', {
    ini: p => Object.fromEntries(rango(p.n + 1).map(i => [`h${i}`, p.h0])),
    manijas: p => { const P = P1(p); return xs1(p).map((x, i) => ({ k: `h${i}`, min: 0, max: p.B.y1, paso: p.ph, en: v => [P.X(x), P.Y(v[`h${i}`])], de: (px, py) => P.y(py) })); },
    ok: (v, p) => ys1(p).every((y, i) => cerca(v[`h${i}`], y)),
    sol: p => Object.fromEntries(ys1(p).map((y, i) => [`h${i}`, y])),
    texto: p => { const y = ys1(p), n = p.n; return `$T_{${n}} = \\tfrac{${N((p.b - p.a) / n)}}{2}\\,(${N(y[0])} + 2(${y.slice(1, -1).map(q => N(q)).join(' + ')}) + ${N(y[n])}) = ${N(T1(y, p), 3)}$`; },
    alto: () => 230, pie: 'Sube o baja cada vértice de los techos.',
    dib(v, K, p, f) {
      const P = P1(p), g = F(p.c), xs = xs1(p), hs = hs1(v, p), buenas = ys1(p);
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy || 1 });
      h += K.p([[P.X(xs[0]), P.Y(0)], ...xs.map((x, i) => [P.X(x), P.Y(hs[i])]), [P.X(xs.at(-1)), P.Y(0)]], 'fa');
      xs.forEach((x, i) => { h += K.l(P.X(x), P.Y(0), P.X(x), P.Y(hs[i]), 'lm'); });
      h += K.pl(xs.map((x, i) => [P.X(x), P.Y(hs[i])]), 'la gr') + INTK.curva(K, P, g, 'lg gr', p.a, p.b);
      h += K.t(8, 14, p.et, 's tg', 'start') + K.t(332, 14, `${p.n} franjas de ${N((p.b - p.a) / p.n)}`, 's tm', 'end');
      let rev = '';
      buenas.forEach((y, i) => { const si = cerca(hs[i], y); rev += K.c(P.X(xs[i]), P.Y(y), 5, si ? 'fo' : 'fF') + K.t(P.X(xs[i]), P.Y(Math.max(hs[i], y)) - 10, si ? '✓' : '✗', `s ${si ? 'to' : 'tf'}`); });
      rev += K.t(332, 32, `T${sub(p.n)} = ${N(T1(hs, p), 3)}   área exacta ≈ ${N(integra(p.c, p.a, p.b), 3)}`, 's ta', 'end');
      return h + K.f(f, rev);
    },
    lee: (v, p) => `$T_{${p.n}} = ${N(T1(hs1(v, p), p), 3)}$`,
    aviso(v, p) {
      const hs = hs1(v, p), y = ys1(p), mal = rango(p.n + 1).filter(i => !cerca(hs[i], y[i]));
      if (mal.every(i => i === 0 || i === p.n)) return p.mira.bordes;
      return `${p.mira.otro} Revisa el vértice en x = ${N(xs1(p)[mal[0]])}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- trapecio y punto medio encierran el área
  // Una curva cóncava hacia arriba y otra hacia abajo: en cada fila se arrastra la estimación que queda por debajo del área A y
  // la que queda por encima.  params { filas: [{ c, a, b, n, B, et }], metas, fichas, mira, trampas, ok }
  const yF = i => 14 + i * 104;
  const C2 = i => ({ x: 22, y: yF(i) + 12, w: 120, h: 72 });
  const medio2 = (g, a, b, n) => INTK.suma(g, a, b, n, 'medio');
  const trap2 = (g, a, b, n) => reglaT(rango(n + 1).map(i => g(a + i * (b - a) / n)), (b - a) / n);
  XG.rotula('trapecio-medio-encierra', {
    slots: p => p.filas.flatMap((_, i) => [{ x: 192, y: yF(i) + 48, w: 64, h: 40 }, { x: 302, y: yF(i) + 48, w: 64, h: 40 }]),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 220,
    texto: p => p.filas.map((r, i) => `${r.et}: ${p.metas[2 * i]} ≤ A ≤ ${p.metas[2 * i + 1]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((r, i) => {
      const P = INTK.plano(r.B, C2(i)), g = F(r.c), dx = (r.b - r.a) / r.n, xs = rango(r.n + 1).map(k => r.a + k * dx);
      let h = (i ? K.l(8, yF(i) - 6, 332, yF(i) - 6, 'ls') : '') + K.l(P.X(r.B.x0), P.Y(0), P.X(r.B.x1), P.Y(0), 'lm') + K.l(P.X(r.a), P.Y(0), P.X(r.a), P.Y(r.B.y1), 'lm');
      h += K.f(f, INTK.rects(K, P, g, r.a, r.b, r.n, 'medio', 'fg') + K.p([[P.X(r.a), P.Y(0)], ...xs.map(x => [P.X(x), P.Y(g(x))]), [P.X(r.b), P.Y(0)]], 'fa')
        + K.pl(xs.map(x => [P.X(x), P.Y(g(x))]), 'la'));
      h += INTK.curva(K, P, g, 'lg gr', r.a, r.b) + K.t(8, yF(i) + 8, r.et, 's ta', 'start');
      h += K.t(247, yF(i) + 53, '≤ A ≤', 'tm');
      return h + K.f(f, K.t(247, yF(i) + 88, `M${sub(r.n)} = ${N(medio2(g, r.a, r.b, r.n))}  A ≈ ${N(integra(r.c, r.a, r.b))}  T${sub(r.n)} = ${N(trap2(g, r.a, r.b, r.n))}`, 's tm'));
    }).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- Simpson como una altura media
  // Sobre dos franjas, Simpson cambia la curva por la parábola que pasa por sus tres puntos. Su área es la de un rectángulo de
  // base 2Δx y altura (f₀ + 4f₁ + f₂)/6: se sube o se baja esa altura.  v { h }
  //   params { c, et, a, b, B, dy, ph, h0, mira: { prom, trap, medio, otro }, ok }
  const C3 = { x: 34, y: 26, w: 286, h: 170 };
  const P3 = p => INTK.plano(p.B, C3);
  const ys3 = p => [p.a, (p.a + p.b) / 2, p.b].map(x => r6(F(p.c)(x)));
  const h3 = p => { const [a, m, b] = ys3(p); return r6((a + 4 * m + b) / 6); };
  // la parábola por los tres puntos (forma de Lagrange)
  const parab = p => { const [y0, y1, y2] = ys3(p), m = (p.a + p.b) / 2, d = (p.b - p.a) / 2; return x => { const u = (x - m) / d; return y1 + (y2 - y0) / 2 * u + (y0 - 2 * y1 + y2) / 2 * u * u; }; };
  XG.figura('simpson-altura-media', {
    ini: p => ({ h: p.h0 }),
    manijas: p => { const P = P3(p), xm = p.a + 0.78 * (p.b - p.a); return [{ k: 'h', min: 0, max: p.B.y1, paso: p.ph, en: v => [P.X(xm), P.Y(v.h)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => cerca(v.h, h3(p)),
    sol: p => ({ h: h3(p) }),
    texto: p => { const [a, m, b] = ys3(p); return `$h = \\tfrac{${N(a)} + 4 \\cdot ${N(m)} + ${N(b)}}{6} = ${N(h3(p))}$; área $= ${N(p.b - p.a)} \\cdot ${N(h3(p))} = ${N((p.b - p.a) * h3(p))}$`; },
    alto: () => 230, pie: 'Sube o baja la tapa del rectángulo.',
    dib(v, K, p, f) {
      const P = P3(p), g = F(p.c), xs = [p.a, (p.a + p.b) / 2, p.b], ys = ys3(p);
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy || 1 });
      h += K.r(P.X(p.a), P.Y(v.h), P.X(p.b) - P.X(p.a), P.Y(0) - P.Y(v.h), 'fa', 0) + K.l(P.X(p.a), P.Y(v.h), P.X(p.b), P.Y(v.h), 'la gr');
      h += INTK.curva(K, P, parab(p), 'lm d', p.a, p.b) + INTK.curva(K, P, g, 'lg gr', p.a, p.b);
      xs.forEach((x, i) => { h += K.c(P.X(x), P.Y(ys[i]), 4, 'fk') + K.t(P.X(x) + (i === 2 ? -6 : 6), P.Y(ys[i]) - 8, `f${sub(i)} = ${N(ys[i])}`, 's ta', i === 2 ? 'end' : 'start'); });
      h += K.t(8, 14, p.et, 's tg', 'start') + K.t(332, 14, `dos franjas de ${N((p.b - p.a) / 2)}`, 's tm', 'end');
      const t = h3(p), bien = cerca(v.h, t);
      return h + K.f(f, K.l(P.X(p.a), P.Y(t), P.X(p.b), P.Y(t), 'lo gr d')
        + K.t(332, 32, `(f₀ + 4f₁ + f₂)/6 = ${N(t)}`, 's to', 'end')
        + K.t(332, 50, `tu altura: ${N(v.h)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$h = ${N(v.h)}$, área $= ${N(p.b - p.a)} \\cdot ${N(v.h)} = ${N((p.b - p.a) * v.h)}$`,
    aviso(v, p) {
      const [a, m, b] = ys3(p);
      if (cerca(v.h, r6((a + m + b) / 3))) return p.mira.prom;
      if (cerca(v.h, r6((a + 2 * m + b) / 4))) return p.mira.trap;
      if (cerca(v.h, m)) return p.mira.medio;
      return p.mira.otro;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- los pesos de Simpson
  // Lecturas igualmente espaciadas (n par): bajo cada una va su peso (1, 4, 2, 4, …, 4, 1) y aparte el factor Δx/3.
  //   params { xs, ys, et, etx, ety, ymax, metas, fichas, ok }   (el último lugar es el del factor)
  const sx4 = (p, i) => 56 + i * 262 / (p.ys.length - 1);
  const C4 = { x: 56, y: 36, w: 262, h: 72 };
  const tipo4 = (p, i) => (i === p.ys.length ? 'f' : i === 0 || i === p.ys.length - 1 ? 'e' : i % 2 ? 'i' : 'p');
  const DICE4 = {
    e: 'Los extremos los toca una sola parábola: su peso es 1.',
    i: 'Las lecturas de lugar impar (x₁, x₃, …) son el centro de una parábola: su peso es 4.',
    p: 'Las lecturas de lugar par de adentro (x₂, x₄, …) son borde de dos parábolas a la vez: su peso es 2.',
    f: 'El factor de Simpson es Δx/3, porque cada parábola de dos franjas aporta Δx/3 · (1, 4, 1); el Δx/2 es del trapecio.',
  };
  XG.rotula('simpson-pesos', {
    slots: p => [...p.ys.map((_, i) => ({ x: sx4(p, i), y: 168, w: 36, h: 34 })), { x: 150, y: 222, w: 62, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 248,
    texto: p => `pesos ${p.metas.slice(0, -1).join(', ')} y factor ${p.metas.at(-1)}`,
    fondo(K, p, f) {
      const n = p.ys.length - 1, P = INTK.plano({ x0: 0, x1: n, y0: 0, y1: p.ymax }, C4), h = p.xs[1] - p.xs[0];
      let s = K.t(8, 14, p.et, 's ta', 'start') + K.l(P.X(0), P.Y(0), P.X(n), P.Y(0), 'lm');
      s += K.pl(p.ys.map((y, i) => [P.X(i), P.Y(y)]), 'lm d');
      p.ys.forEach((y, i) => { s += K.l(P.X(i), P.Y(0), P.X(i), P.Y(y), 'ls') + K.c(P.X(i), P.Y(y), 3.5, 'fk') + K.t(sx4(p, i), 128, String(p.xs[i]), 's tm') + K.t(sx4(p, i), 144, N(y), 's ta'); });
      s += K.t(8, 128, p.etx, 's tm', 'start') + K.t(8, 144, p.ety, 's tm', 'start');
      s += K.t(8, 172, 'pesos', 's tm', 'start') + K.t(8, 226, 'S =', '', 'start') + K.t(70, 226, `Δx = ${N(h)}`, 's tm', 'start') + K.t(188, 226, '· Σ peso · lectura', 's tm', 'start');
      const sum = p.ys.reduce((a, y, i) => a + pesosS(n)[i] * y, 0);
      return s + K.f(f, K.t(332, 30, `Σ = ${N(sum)};  S${sub(n)} = ${N(h)}/3 · ${N(sum)} = ${N(reglaS(p.ys, h))}`, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return DICE4[tipo4(p, i)]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------- cuántas franjas para Simpson (n par)
  // La cota |E_S| ≤ K(b − a)⁵/(180n⁴) baja muy rápido con n; se elige el menor n que cumple el tope, y debe ser par.  v { n }
  //   params { fn, et, K, Ket, a, b, tol, B, n0, nmax, mira: { impar, poco, mas }, ok }
  const FN = { exp: Math.exp, cos: Math.cos, inv: x => 1 / x };
  const C5 = { x: 34, y: 40, w: 286, h: 140 };
  const cota5 = (p, n) => p.K * (p.b - p.a) ** 5 / (180 * n ** 4);
  const nS = p => { let n = 2; while (cota5(p, n) > p.tol) n += 2; return n; };
  XG.figura('simpson-n-par', {
    ini: p => ({ n: p.n0 }),
    manijas: p => [{ k: 'n', min: 1, max: p.nmax, paso: 1, et: 'n, el número de franjas' }],
    ok: (v, p) => v.n === nS(p),
    sol: p => ({ n: nS(p) }),
    texto: p => `$n = ${nS(p)}$: $\\tfrac{${p.Ket} \\cdot ${N(p.b - p.a)}^5}{180 \\cdot ${nS(p)}^4} \\approx ${N(cota5(p, nS(p)), 6)} \\le ${N(p.tol, 6)}$`,
    alto: () => 262,
    dib(v, K, p, f) {
      const P = INTK.plano(p.B, C5), g = FN[p.fn], n = Math.max(1, Math.round(v.n)), dx = (p.b - p.a) / n;
      let h = INTK.ejes(K, P, { dx: 0.5, dy: p.B.y1 / 4 });
      for (let i = 0; i < n; i++) {
        const sola = n % 2 === 1 && i === n - 1, cls = sola ? 'fF' : Math.floor(i / 2) % 2 ? 'fg' : 'fa';
        h += INTK.area(K, P, g, p.a + i * dx, p.a + (i + 1) * dx, cls) + K.l(P.X(p.a + i * dx), P.Y(0), P.X(p.a + i * dx), P.Y(g(p.a + i * dx)), 'lm');
      }
      h += INTK.curva(K, P, g, 'la gr', p.a, p.b) + K.t(8, 14, p.et, 's ta', 'start') + K.t(332, 14, `tope: error ≤ ${N(p.tol, 6)}`, 's tm', 'end');
      if (n % 2) h += K.t(P.X(p.b - dx / 2), P.Y(0) - 8, 'sola', 's tf');
      const c = cota5(p, n), bien = n === nS(p);
      return h + K.f(f, K.t(332, 32, `K = ${p.Ket.replace('^2', '²')}: cota con n = ${n}: ${N(c, 6)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\tfrac{${p.Ket} \\cdot ${N(p.b - p.a)}^5}{180 \\cdot ${v.n}^4} \\approx ${N(cota5(p, v.n), 6)}$`,
    aviso(v, p) {
      if (v.n % 2) return `${p.mira.impar}${cota5(p, v.n) <= p.tol ? ' La cota ya cumple, pero con n impar Simpson no se puede usar.' : ''}`;
      return v.n < nS(p) ? `${p.mira.poco} Con n = ${v.n} la cota es ${N(cota5(p, v.n), 6)}.` : p.mira.mas;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- K: el tamaño de la segunda derivada
  // La cota del trapecio usa K, el mayor valor de |f''| en [a, b]. Se arrastra el punto por la gráfica de f'' hasta donde |f''|
  // es mayor; al comprobar se dibuja |f''| y la cota K(b − a)³/(12n²).  v { x }
  //   params { c2, et, a, b, n, B, paso, x0, dy, mira: { senal, otro }, ok }
  const C6 = { x: 34, y: 36, w: 286, h: 166 };
  const P6 = p => INTK.plano(p.B, C6);
  const xs6 = p => { const l = []; for (let x = p.a; x <= p.b + 1e-9; x += p.paso) l.push(r6(x)); return l; };
  const argmax = (p, h) => xs6(p).reduce((m, x) => (h(x) > h(m) + 1e-9 ? x : m), p.a);
  const xK = p => argmax(p, x => Math.abs(F(p.c2)(x)));
  const K6 = p => Math.abs(F(p.c2)(xK(p)));
  const cota6 = p => K6(p) * (p.b - p.a) ** 3 / (12 * p.n ** 2);
  XG.figura('trapecio-cota-k', {
    ini: p => ({ x: p.x0 }),
    manijas: p => { const P = P6(p); return [{ k: 'x', min: p.a, max: p.b, paso: p.paso, en: v => [P.X(v.x), P.Y(F(p.c2)(v.x))], de: x => P.x(x) }]; },
    ok: (v, p) => cerca(v.x, xK(p)),
    sol: p => ({ x: xK(p) }),
    texto: p => `$K = |f''(${N(xK(p))})| = ${N(K6(p))}$; $|E_T| \\le \\tfrac{${N(K6(p))} \\cdot ${N(p.b - p.a)}^3}{12 \\cdot ${p.n}^2} \\approx ${N(cota6(p), 3)}$`,
    alto: () => 236, pie: 'Arrastra el punto por la gráfica de f\'\'.',
    dib(v, K, p, f) {
      const P = P6(p), g = F(p.c2), y = g(v.x), t = xK(p), bien = cerca(v.x, t);
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy || 2, ety: "f''" });
      h += K.f(f, INTK.curva(K, P, x => Math.abs(g(x)), 'lo d', p.a, p.b) + K.c(P.X(t), P.Y(Math.abs(g(t))), 5, 'fo'));
      h += INTK.curva(K, P, g, 'la gr', p.a, p.b) + K.l(P.X(v.x), P.Y(0), P.X(v.x), P.Y(y), 'lm d');
      h += K.t(8, 14, p.et, 's ta', 'start') + K.t(332, 14, `f''(${N(v.x)}) = ${N(y)}`, 's tm', 'end');
      return h + K.f(f, K.t(332, 30, `K = ${N(K6(p))}; cota con n = ${p.n}: ${N(cota6(p), 3)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$|f''(${N(v.x)})| = ${N(Math.abs(F(p.c2)(v.x)))}$`,
    aviso: (v, p) => (cerca(v.x, argmax(p, F(p.c2))) ? p.mira.senal : p.mira.otro),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- en movimiento: el dron
  // Lecturas de la velocidad de un dron: se fija la distancia que da la regla del tiro (trapecio o Simpson) y al soltar el dron
  // vuela esa distancia; si es justa, aterriza en la plataforma.
  //   tiro { q, t, v, regla: 'T' | 'S', max, trampas: { valor: aviso } }
  const dist7 = t => r6((t.regla === 'S' ? reglaS : reglaT)(t.v, t.t[1] - t.t[0]));
  const C7 = { x: 40, y: 30, w: 270, h: 84 };
  const dron = (K, x, y) => K.l(x - 14, y, x + 14, y, 'la gr') + K.r(x - 7, y - 2, 14, 8, 'fk', 2) + K.c(x - 14, y - 3, 4, 'fa') + K.c(x + 14, y - 3, 4, 'fa');
  XG.tiros('simpson-dron', {
    perilla: t => ({ et: 'distancia (m)', min: 0, max: t.max, cara: v => v, lee: v => `${v} m` }),
    meta: t => Math.round(dist7(t)), alto: 214, ms: 1700, pie: 'Fija la distancia y suelta: el dron vuela.',
    dib(t, v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: t.t.at(-1) * 1.06, y0: 0, y1: Math.max(...t.v) * 1.2 }, C7);
      let h = INTK.ejes(K, P, { dx: t.t[1] - t.t[0], dy: Math.ceil(Math.max(...t.v) / 2), etx: 't (s)', ety: 'v (m/s)' });
      h += K.pl(t.t.map((x, k) => [P.X(x), P.Y(t.v[k])]), 'lm d');
      t.t.forEach((x, k) => { h += K.c(P.X(x), P.Y(t.v[k]), 4, 'fk') + K.t(P.X(x) + 5, P.Y(t.v[k]) - 7, String(t.v[k]), 's ta', 'start'); });
      h += K.t(8, 14, t.regla === 'S' ? 'regla de Simpson' : 'regla del trapecio', 's tm', 'start');
      const X = d => 20 + 300 * d / t.max, yP = 186;
      h += K.l(20, yP, 320, yP, 'lm');
      for (let d = 0; d <= t.max; d += 10) h += K.l(X(d), yP - 3, X(d), yP + 3, 'lm') + K.t(X(d), yP + 16, String(d), 's tm');
      if (v == null) return h + dron(K, X(0), yP - 12);
      const real = dist7(t), bien = v === Math.round(real), d = v * Math.min(1, f * 1.2);
      h += K.f(f * 3 - 2, bien ? K.r(X(real) - 16, yP - 4, 32, 4, 'fo', 1) + K.t(X(real), yP - 34, `${N(real)} m`, 's to') : '');
      return h + dron(K, X(d), yP - 12 - 18 * Math.sin(Math.PI * Math.min(1, f * 1.2))) + K.t(320, 154, `${Math.round(d)} m`, 's', 'end');
    },
    falla: (t, v) => t.trampas?.[v] || `Con ${v} m te ${v > dist7(t) ? 'pasaste' : 'quedaste corto'}: usa los pesos y el factor de la regla ${t.regla === 'S' ? 'de Simpson' : 'del trapecio'}.`,
    cuenta: t => { const n = t.v.length - 1, h = t.t[1] - t.t[0], w = t.regla === 'S' ? pesosS(n) : pesosT(n);
      return `$\\tfrac{${N(h)}}{${t.regla === 'S' ? 3 : 2}}(${t.v.map((y, i) => (w[i] === 1 ? N(y) : `${w[i]} \\cdot ${N(y)}`)).join(' + ')}) = ${N(dist7(t))}$ m`; },
  });
})();
