// Cálculo Integral · juegos de la lección int-30 «Monotonía y recurrencias» (spec 2026-12-07-curso-calculo-integral). Una sucesión
// es creciente si aₙ₊₁ − aₙ > 0 (o, con términos positivos, si aₙ₊₁/aₙ > 1); toda sucesión monótona y acotada converge (la creciente,
// a su menor cota superior); en una recurrencia aₙ₊₁ = g(aₙ) el límite, si existe, cumple L = g(L), pero solo después de saber que
// converge. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                           // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);                // número para TeX
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = n => String(n).split('').map(c => SUB[+c]).join('');   // subíndice: a₁₄
  const ok = (bien, s) => K => K.t(332, 16, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');
  // Puntos (n, aₙ) de n0 a n1 que caen en el cuadro.
  const puntos = (K, P, a, n0, n1, cls = 'fa', r = 4) => {
    let h = '';
    for (let n = n0; n <= n1; n++) { const y = a(n); if (Number.isFinite(y) && y >= P.y0 && y <= P.y1) h += K.c(P.X(n), P.Y(y), r, cls); }
    return h;
  };
  // La telaraña de aₙ₊₁ = g(aₙ) desde a₁: sube a la curva, cruza a la diagonal… `pasos` puede ser fraccionario (medios pasos).
  // Se corta cuando se sale del cuadro.
  function telarana(K, P, g, a1, pasos, cls = 'lo gr') {
    const den = (x, y) => x >= P.x0 && x <= P.x1 && y >= P.y0 && y <= P.y1;
    const pts = [[P.X(a1), P.Y(0)]], seg = Math.round(pasos * 2);
    let x = a1;
    for (let i = 0; i < seg; i++) {
      const y = g(x);
      if (i % 2 === 0) { if (!den(x, y)) break; pts.push([P.X(x), P.Y(y)]); } else { if (!den(y, y)) break; pts.push([P.X(y), P.Y(y)]); x = y; }
    }
    return pts.length > 1 ? K.pl(pts, cls) : '';
  }

  // ---------------------------------------------------------------- el techo: la menor cota superior de una sucesión creciente
  // aₙ = (p·n + q)/(n + s) = p − (p·s − q)/(n + s) crece hacia p. Se arrastra el techo M (una recta horizontal): vale solo la menor
  // cota superior, que es el límite. Se ven los ocho primeros términos; al comprobar sale la recta y = p y un término lejano.
  //   params { p, q, s, ea (texto de aₙ), tx (aₙ en TeX), mx, M0, ok }
  const C1 = { x: 34, y: 30, w: 262, h: 196 };
  const rac = p => n => (p.p * n + p.q) / (n + p.s);
  const P1 = p => INTK.plano({ x0: 0, x1: 9.5, y0: 0, y1: p.mx + 0.5 }, C1);
  XG.figura('monotonia-techo', {
    ini: p => ({ M: p.M0 }),
    manijas: p => { const P = P1(p); return [{ k: 'M', min: 0, max: p.mx, paso: 0.5, rot: () => 'M', en: v => [P.X(9), P.Y(v.M)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.M === p.p,
    sol: p => ({ M: p.p }),
    texto: p => `$M = ${p.p}$: $a_n = ${p.tx} = ${p.p} - \\tfrac{${p.p * p.s - p.q}}{n + ${p.s}}$ crece y se acerca a ${p.p} sin pasarlo; la menor cota superior es el límite`,
    alto: () => 250, pie: 'Arrastra el techo M: ningún término debe pasarlo.',
    dib(v, K, p, f) {
      const P = P1(p), a = rac(p), bien = v.M === p.p;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'n', ety: 'aₙ', rejilla: true }) + K.t(8, 16, p.ea, 's ta', 'start')
        + K.l(P.X(0.2), P.Y(v.M), P.X(9.4), P.Y(v.M), 'lo gr') + K.t(P.X(0.3), P.Y(v.M) - 6, `M = ${N(v.M)}`, 's to', 'start')
        + puntos(K, P, a, 1, 8, 'fa');
      return h + K.f(f, K.l(P.X(0.2), P.Y(p.p), P.X(9.4), P.Y(p.p), 'lg d') + K.t(P.X(5), P.Y(p.p) - 6, `aₙ → ${p.p}`, 's tg')
        + K.t(332, 34, `a₁₀₀ = ${N(a(100))}`, 's tm', 'end') + ok(bien, `menor cota: ${p.p}`)(K));
    },
    lee: (v, p) => `$M = ${T(v.M)}$; $a_n = ${p.tx}$ tiende a $${p.p}$`,
    aviso: (v, p) => {
      if (v.M > p.p) return `M = ${N(v.M)} es cota, pero no la menor: los términos se acercan a ${p.p} tanto como quieras sin pasarlo. Baja el techo.`;
      const a = rac(p);
      let n = 1;
      while (a(n) <= v.M && n < 100000) n++;
      return n === 1 ? `Ya a₁ = ${N(a(1))} pasa por encima del techo.` : `El techo no alcanza: a${sub(n)} = ${N(a(n))} ya lo pasa, y los términos siguen subiendo hacia ${p.p}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- la diferencia: se arma aₙ₊₁ − aₙ y se lee el signo
  // Para aₙ = (2n + 1)/(n + 3) se arrastran el numerador y el denominador de aₙ₊₁ − aₙ y la conclusión. Al comprobar, los primeros
  // términos suben en un gráfico.   params { ea, eb (aₙ₊₁), metas, fichas, trampas, mira: [3], a: [coef. de (αn + β)/(n + γ)], tx, ok }
  XG.rotula('monotonia-diferencia', {
    slots: () => [{ x: 226, y: 66, w: 96, h: 32 }, { x: 226, y: 116, w: 152, h: 32 }, { x: 226, y: 166, w: 140, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 262,
    texto: p => `$a_{n+1} - a_n = ${p.tx}$: es positivo para todo $n$, así que la sucesión es creciente`,
    fondo(K, p, f) {
      const [al, be, ga] = p.a, a = n => (al * n + be) / (n + ga);
      let h = K.t(8, 18, p.ea, 's ta', 'start') + K.t(8, 36, p.eb, 's tm', 'start')
        + K.t(16, 96, 'aₙ₊₁ − aₙ =', 'ta', 'start') + K.l(144, 91, 308, 91, 'lm gr') + K.t(16, 171, 'la sucesión es', 'ta', 'start');
      const P = INTK.plano({ x0: 0.5, x1: 8.5, y0: a(1) - 0.1, y1: al }, { x: 40, y: 194, w: 260, h: 56 });
      return h + K.f(f, K.l(P.X(0.5), P.Y(al), P.X(8.5), P.Y(al), 'lg d') + puntos(K, P, a, 1, 8, 'fo', 3.5) + K.t(332, 204, `→ ${al}`, 's tg', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------- el cociente: desde qué n la sucesión baja para siempre
  // aₙ = n^k·rⁿ (términos positivos): aₙ₊₁/aₙ = r(1 + 1/n)^k. Se arrastra N por el eje; la zona n ≥ N se sombrea. Vale el primer N
  // desde el que cada término es menor que el anterior. Al comprobar, los puntos se pintan (suben / bajan) y sale el cociente.
  //   params { k, r, ea, tq (cociente en TeX), tc (cociente en texto), y1, dy, ini, sol, ok }
  const C3 = { x: 34, y: 44, w: 286, h: 166 };
  const pot = p => n => n ** p.k * p.r ** n;
  const coc = (p, n) => pot(p)(n + 1) / pot(p)(n);
  const P3 = p => INTK.plano({ x0: 0, x1: 10.6, y0: 0, y1: p.y1 }, C3);
  XG.figura('monotonia-cociente', {
    ini: p => ({ N: p.ini }),
    manijas: p => { const P = P3(p); return [{ k: 'N', min: 1, max: 10, paso: 1, rot: () => 'N', en: v => [P.X(v.N), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.N === p.sol,
    sol: p => ({ N: p.sol }),
    texto: p => `$N = ${p.sol}$: $\\tfrac{a_{n+1}}{a_n} = ${p.tq} < 1$ desde $n = ${p.sol}$, y en $n = ${p.sol - 1}$ todavía es mayor que 1`,
    alto: () => 250, pie: 'Arrastra N: desde ahí la sucesión debe bajar siempre.',
    dib(v, K, p, f) {
      const P = P3(p), a = pot(p), bien = v.N === p.sol;
      let h = K.r(P.X(v.N - 0.4), P.Y(p.y1), P.X(10.6) - P.X(v.N - 0.4), P.Y(0) - P.Y(p.y1), 'fn', 0)
        + INTK.ejes(K, P, { dx: 1, dy: p.dy, etx: 'n', ety: 'aₙ' }) + K.t(8, 16, p.ea, 's ta', 'start')
        + K.t(P.X(10.5), P.Y(p.y1) + 14, `n ≥ ${v.N}`, 's tm', 'end') + puntos(K, P, a, 1, 10, 'fa', 4);
      let g = '';
      for (let n = 1; n <= 10; n++) g += K.c(P.X(n), P.Y(a(n)), 4.5, n < p.sol ? 'fg' : 'fo');
      return h + K.f(f, g + K.t(8, 34, `aₙ₊₁/aₙ = ${p.tc} < 1 desde n = ${p.sol}`, 's to', 'start') + ok(bien, `N = ${p.sol}`)(K));
    },
    lee: (v, p) => `$N = ${v.N}$: $\\tfrac{a_{${v.N + 1}}}{a_{${v.N}}} = ${T(coc(p, v.N))}$`,
    aviso: (v, p) => {
      const a = pot(p);
      if (v.N > p.sol) return `Desde n = ${v.N} sí baja, pero ya bajaba desde antes: busca el primer n con aₙ₊₁/aₙ < 1.`;
      const n = p.sol - 1;
      return `Desde n = ${v.N} no: a${sub(n + 1)} = ${N(a(n + 1))} es mayor que a${sub(n)} = ${N(a(n))}. El cociente ${p.tc} todavía pasa de 1 en n = ${n}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------ la telaraña: el límite es un punto fijo, pero no cualquiera
  // aₙ₊₁ = (aₙ² + c)/b desde a₁. Se arrastra L por la diagonal y = x hasta el límite. L = g(L) tiene dos soluciones; solo una es el
  // límite de esta sucesión. Al comprobar se dibuja la telaraña desde a₁.
  //   params { b, c, a1, sol, otra (el otro punto fijo), ea, mx, ini, tx, trampa, semilla, ok }
  const C4 = { x: 66, y: 30, w: 200, h: 200 };
  const P4 = p => INTK.plano({ x0: -0.3, x1: p.mx + 0.3, y0: -0.3, y1: p.mx + 0.3 }, C4);
  const cuad = p => x => (x * x + p.c) / p.b;
  XG.figura('recurrencia-telarana', {
    ini: p => ({ L: p.ini }),
    manijas: p => { const P = P4(p); return [{ k: 'L', min: 0, max: p.mx, paso: 0.5, rot: () => 'L', en: v => [P.X(v.L), P.Y(v.L)], de: (x, y) => (P.x(x) + P.y(y)) / 2 }]; },
    ok: (v, p) => v.L === p.sol,
    sol: p => ({ L: p.sol }),
    texto: p => p.tx,
    alto: () => 250, pie: 'Arrastra L por la diagonal hasta el límite.',
    dib(v, K, p, f) {
      const P = P4(p), g = cuad(p), bien = v.L === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'aₙ', ety: 'aₙ₊₁' }) + K.t(8, 16, p.ea, 's ta', 'start')
        + K.l(P.X(-0.3), P.Y(-0.3), P.X(p.mx + 0.3), P.Y(p.mx + 0.3), 'lm d') + K.t(P.X(p.mx + 0.3) + 4, P.Y(p.mx + 0.3) + 12, 'y = x', 's tm', 'start')
        + INTK.curva(K, P, g, 'la gr') + K.c(P.X(p.a1), P.Y(0), 5, 'fg') + K.t(P.X(p.a1), P.Y(0) + 18, 'a₁', 's tg');
      return h + K.f(f, telarana(K, P, g, p.a1, 10 * f) + K.c(P.X(p.sol), P.Y(p.sol), 5, 'fo')
        + ok(bien, `lím aₙ = ${p.sol}`)(K));
    },
    lee: (v, p) => `$L = ${T(v.L)}$, $g(L) = ${T(cuad(p)(v.L))}$`,
    aviso: (v, p) => {
      const g = cuad(p);
      if (v.L === p.otra) return p.trampa;
      if (v.L === p.a1) return p.semilla;
      return `L = ${N(v.L)} no es punto fijo: g(${N(v.L)}) = ${N(g(v.L))}. El límite cumple L = g(L): la curva corta ahí la diagonal.`;
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- la semilla: con qué inicio la sucesión no se escapa
  // aₙ₊₁ = (aₙ² + c)/b tiene puntos fijos lo < hi. Desde a₁ < hi la sucesión va a lo; desde hi se queda; desde a₁ > hi crece sin
  // cota. Se arrastra a₁ por el eje: vale el mayor inicio con el que converge. Al comprobar se dibuja la telaraña.
  //   params { b, c, lo, hi, mx, ini, ea, ok }
  const C5 = { x: 66, y: 44, w: 192, h: 192 };
  const P5 = p => INTK.plano({ x0: -0.3, x1: p.mx + 0.4, y0: -0.3, y1: p.mx + 0.4 }, C5);
  XG.figura('recurrencia-semilla', {
    ini: p => ({ s: p.ini }),
    manijas: p => { const P = P5(p); return [{ k: 's', min: 0, max: p.mx, paso: 0.5, rot: () => 'a₁', en: v => [P.X(v.s), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.s === p.hi,
    sol: p => ({ s: p.hi }),
    texto: p => `$a_1 = ${p.hi}$: es el punto fijo de arriba y la sucesión se queda ahí; con $a_1 < ${p.hi}$ va a ${p.lo} y con $a_1 > ${p.hi}$, como $g(x) > x$, crece sin cota`,
    alto: () => 250, pie: 'Arrastra la semilla a₁ por el eje.',
    dib(v, K, p, f) {
      const P = P5(p), g = cuad(p), bien = v.s === p.hi;
      const fin = v.s < p.hi ? `converge a ${p.lo}` : v.s === p.hi ? `se queda en ${p.hi}` : 'se escapa';
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, etx: 'aₙ', ety: 'aₙ₊₁' }) + K.t(8, 16, p.ea, 's ta', 'start')
        + K.l(P.X(-0.3), P.Y(-0.3), P.X(p.mx + 0.4), P.Y(p.mx + 0.4), 'lm d') + K.t(P.X(p.mx + 0.4) + 4, P.Y(p.mx + 0.4) + 12, 'y = x', 's tm', 'start')
        + INTK.curva(K, P, g, 'la gr');
      return h + K.f(f, telarana(K, P, g, v.s, 9 * f) + K.t(332, 34, `con a₁ = ${N(v.s)}: ${fin}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + ok(bien, `mayor a₁ = ${p.hi}`)(K));
    },
    lee: (v, p) => `$a_1 = ${T(v.s)}$: $a_2 = g(a_1) = ${T(cuad(p)(v.s))}$`,
    aviso: (v, p) => {
      const g = cuad(p);
      if (v.s > p.hi) return `Con a₁ = ${N(v.s)}, a₂ = ${N(g(v.s))} es mayor: arriba de ${p.hi} se cumple g(x) > x y la sucesión crece sin cota.`;
      return `Con a₁ = ${N(v.s)} la sucesión converge a ${p.lo}, pero hay inicios más grandes que no se escapan: prueba donde g(x) = x.`;
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------- la demostración: acotada y creciente, y solo entonces se despeja el límite
  // a₁ = 1, aₙ₊₁ = √(5aₙ + 6). Se arrastran a los huecos: la cota, el signo que hace creciente la sucesión y el límite. Al
  // comprobar salen los primeros términos.   params { ea, l1, l1b, l2, l3a, l3b, l4, terms, metas, fichas, trampas, mira, tx, ok }
  XG.rotula('recurrencia-demuestra', {
    slots: () => [{ x: 196, y: 58, w: 70, h: 32 }, { x: 224, y: 140, w: 80, h: 32 }, { x: 266, y: 192, w: 70, h: 32 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 246,
    texto: p => p.tx,
    fondo(K, p, f) {
      return K.t(8, 18, p.ea, 's ta', 'start')
        + K.t(8, 63, p.l1, 's', 'start') + K.t(236, 63, p.l1b, 's', 'start')
        + K.t(8, 104, p.l2, 's', 'start') + K.t(8, 145, p.l3, 's', 'start')
        + K.t(8, 197, p.l4, 's', 'start')
        + K.f(f, K.t(8, 236, p.terms, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------ en movimiento: el nivel que se estabiliza (aₙ₊₁ = r·aₙ + d)
  // Cada paso se conserva la fracción r de lo que hay y se agrega d. Se fija el nivel donde se estabiliza (en decenas) y al soltar
  // corre la sucesión: el tanque se llena o se vacía y los puntos se acercan al nivel L = d/(1 − r).
  //   tiro { q, et, u (unidad), a1, r, d, L, otras: { v: aviso }, cuenta }
  const CT = { x: 128, y: 30, w: 190, h: 170 }, TQ = { x: 22, y: 30, w: 64, h: 170 };
  const nivel = (t, n) => { let a = t.a1; for (let i = 1; i < n; i++) a = t.r * a + t.d; return a; };
  XG.tiros('recurrencia-dosis', {
    perilla: t => ({ et: t.et, min: 0, max: 20, cara: v => v * 10, lee: v => `${v * 10} ${t.u}` }),
    meta: t => t.L / 10, alto: 236, ms: 2200, pie: 'Fija el nivel y suelta: corre la sucesión.',
    dib(t, v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 12.6, y0: 0, y1: 210 }, CT), Q = INTK.plano({ x0: 0, x1: 1, y0: 0, y1: 210 }, TQ);
      const k = v == null ? 1 : 1 + Math.floor(f * 11.999), an = nivel(t, k);
      let h = K.r(TQ.x, TQ.y, TQ.w, TQ.h, 'fn', 4) + K.r(TQ.x, Q.Y(an), TQ.w, Q.Y(0) - Q.Y(an), 'fk', 0)
        + INTK.ejes(K, P, { dx: 2, dy: 50, etx: 'n', ety: '' }) + K.t(TQ.x + TQ.w / 2, TQ.y + TQ.h + 18, `${N(an, 1)} ${t.u}`, 's tm')
        + puntos(K, P, n => nivel(t, n), 1, k, 'fa', 3.5) + K.t(8, 16, `aₙ₊₁ = ${N(t.r)}·aₙ + ${t.d}`, 's ta', 'start');
      if (v == null) return h;
      const x = v * 10, bien = v === t.L / 10;
      h += K.l(TQ.x - 4, Q.Y(x), TQ.x + TQ.w + 4, Q.Y(x), 'lo gr d') + K.l(P.X(0), P.Y(x), P.X(12.6), P.Y(x), 'lo d') + K.t(332, 16, `tu nivel: ${x}`, 's to', 'end');
      return h + K.t(128, 228, f < 1 ? `n = ${k}` : `se estabiliza en ${t.L} ${bien ? '✓' : '✗'}`, `s ${f < 1 ? 'tm' : bien ? 'to' : 'tf'}`, 'start');
    },
    falla: (t, v) => {
      const x = v * 10, gx = t.r * x + t.d;
      if (t.otras?.[v]) return t.otras[v];
      if (x === t.a1) return 'Ese es el nivel con que empieza: la sucesión todavía se mueve.';
      return `Con ${x}: ${N(t.r)}·${x} + ${t.d} = ${N(gx)}, ${gx > x ? 'más' : 'menos'} que ${x}. El nivel no se queda ahí: ${gx > x ? 'sigue subiendo' : 'sigue bajando'}.`;
    },
    cuenta: t => t.cuenta,
  });
})();
