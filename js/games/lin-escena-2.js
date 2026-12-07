// Álgebra Lineal · juegos de la lección lin-2 «Producto punto, norma y ángulo» (spec 2026-12-07-curso-algebra-lineal).
// El producto punto multiplica componente con componente y suma; de él salen el largo (norma), la distancia, el vector unitario
// y el ángulo; su signo dice si el ángulo es agudo, recto u obtuso, y Cauchy-Schwarz lo acota. Armazones de figura-kit.js
// dibujados con el kit LK (js/games/lin-kit.js) y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const sg = LK.menos;
  const tup = v => `(${v.map(x => LK.ftxt(x)).join(', ')})`;
  const tupT = v => `(${v.map(x => LK.ftex(x)).join(', ')})`;
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const n2 = a => dot(a, a);
  const grados = (a, b) => Math.round(Math.acos(Math.max(-1, Math.min(1, dot(a, b) / Math.sqrt(n2(a) * n2(b))))) * 180 / Math.PI);
  const marca = (K, P, q, et, cls = 'fk') => K.c(P.X(q[0]), P.Y(q[1]), 5, cls) + (et ? K.t(P.X(q[0]) + 8, P.Y(q[1]) - 8, et, 's', 'start') : '');
  const arcoEntre = (K, P, a, b, r, cls = 'fa') => K.ang([P.X(0), P.Y(0)], [P.X(a[0]), P.Y(a[1])], [P.X(b[0]), P.Y(b[1])], r, '', cls);

  // ------------------------------------------------------------------------ el producto punto como una cuenta de compras
  // Cantidades q y precios p (dos vectores de ℝ³): se arrastra cada producto q_i·p_i y la suma q·p.
  //   params { q, p, et: [nombre de cada renglón], metas, fichas, mira: [4 avisos], trampas, ok }
  const yC = i => 47 + i * 46;
  XG.rotula('lv-canasta-punto', {
    slots: () => [0, 1, 2].map(i => ({ x: 262, y: yC(i), w: 66, h: 40 })).concat([{ x: 262, y: 196, w: 66, h: 40 }]),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => `$\\mathbf{q} \\cdot \\mathbf{p} = ${p.q.map((x, i) => `${x} \\cdot ${p.p[i]}`).join(' + ')} = ${dot(p.q, p.p)}$`,
    fondo(K, p, f) {
      let h = K.t(96, 16, 'q', 'ta') + K.t(158, 16, 'p', 'tg') + LK.vec(K, 76, 20, p.q, { h: 46 }) + LK.vec(K, 138, 20, p.p, { h: 46, cls: () => 'tg' });
      p.et.forEach((et, i) => { h += K.t(68, yC(i) + 5, et, 's tm', 'end') + K.t(126, yC(i) + 5, '·', 'tm') + K.t(222, yC(i) + 5, '→', 'tm'); });
      h += K.l(190, 174, 332, 174, 'lm') + K.t(222, 201, 'q · p =', 'ta', 'end');
      return h + K.f(f, K.t(8, 201, `${p.q.map((x, i) => x * p.p[i]).join(' + ')}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k]?.[0] !== m); return p.trampas?.[`${i}:${q[i]?.[0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ la norma en 3D: ¿a qué altura vuela el dron?
  // El dron está a a metros al este y b al norte, atado al origen con una cuerda tensa de L metros. Se arrastra su altura z.
  //   v { z }   params { xy: [a, b], L, zmax, u (escala, 20), ini, ok }
  const cam = p => LK.p3({ cx: 150, cy: 196, u: p.u || 20, az: 35, el: 22 });
  const dron = (K, x, y) => K.r(x - 11, y - 3, 22, 6, 'fk', 3) + K.l(x - 15, y - 7, x - 5, y - 7, 'lm gr') + K.l(x + 5, y - 7, x + 15, y - 7, 'lm gr');
  XG.figura('lv-dron-altura', {
    ini: p => ({ z: p.ini }),
    manijas: p => { const C = cam(p), y0 = C.P([p.xy[0], p.xy[1], 0])[1], k = C.u * Math.cos(C.el * Math.PI / 180);
      return [{ k: 'z', min: 0, max: p.zmax || 8, paso: 1, rot: v => sg(v.z), en: v => C.P([p.xy[0], p.xy[1], v.z]), de: (x, y) => (y0 - y) / k }]; },
    ok: (v, p) => n2([...p.xy, v.z]) === p.L * p.L,
    sol: p => ({ z: Math.sqrt(p.L * p.L - n2(p.xy)) }),
    texto: p => { const z = Math.sqrt(p.L * p.L - n2(p.xy)); return `$z = ${z}$: $\\sqrt{${p.xy[0]}^2 + ${p.xy[1]}^2 + ${z}^2} = ${p.L}$`; },
    alto: () => 250, pie: 'Sube o baja el dron: la cuerda sale del origen.',
    dib(v, K, p, f) {
      const C = cam(p), [a, b] = p.xy, O = C.P([0, 0, 0]), A = C.P([a, 0, 0]), B = C.P([a, b, 0]), D = C.P([a, b, v.z]), s2 = n2([a, b, v.z]), ok = s2 === p.L * p.L;
      let h = LK.ejes3(K, C, Math.max(a, b) + 2) + K.p([O, A, B, C.P([0, b, 0])], 'fn');
      h += K.l(O[0], O[1], A[0], A[1], 'lg gr') + K.l(A[0], A[1], B[0], B[1], 'lo gr') + K.l(B[0], B[1], D[0], D[1], 'lm d');
      h += K.t((O[0] + A[0]) / 2, (O[1] + A[1]) / 2 + 16, `${a}`, 's tg') + K.t((A[0] + B[0]) / 2 + 10, (A[1] + B[1]) / 2 + 12, `${b}`, 's to');
      h += K.l(O[0], O[1], D[0], D[1], 'la gr') + dron(K, D[0], D[1] - 14) + K.t(8, 16, `cuerda: ${p.L} m`, 'ta', 'start');
      return h + K.f(f, K.t(332, 16, `‖v‖² = ${a}² + ${b}² + ${v.z}² = ${s2}`, `s ${ok ? 'to' : 'tf'}`, 'end') + K.t(332, 34, `${ok ? '✓' : '✗'} la cuerda pide ${p.L}² = ${p.L * p.L}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\|\\mathbf{v}\\| = \\sqrt{${p.xy[0]}^2 + ${p.xy[1]}^2 + ${v.z}^2} = \\sqrt{${n2([...p.xy, v.z])}}$`,
    aviso: (v, p) => { const s = n2([...p.xy, v.z]); return s > p.L * p.L ? `Con z = ${v.z}, ‖v‖ = √${s}: más que ${p.L}, la cuerda no alcanza.` : `Con z = ${v.z}, ‖v‖ = √${s}: menos que ${p.L}, la cuerda quedaría floja.`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- distancia: un punto a la misma distancia de dos
  // Se arrastra el punto P hasta que su distancia a A y a B sea d.  v { x, y }   params { A, B, d, ini, ok }
  const PE = LK.plano({ x0: -7, x1: 7, y0: -5, y1: 5 }, 170, 120, 20);
  const d2 = (a, b) => n2(a.map((x, i) => x - b[i]));
  XG.figura('lv-equidista', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-6, -4], max: [6, 4], paso: 1, en: v => [PE.X(v.x), PE.Y(v.y)], de: (x, y) => [(x - PE.ox) / PE.u, (PE.oy - y) / PE.u] }],
    ok: (v, p) => d2([v.x, v.y], p.A) === p.d * p.d && d2([v.x, v.y], p.B) === p.d * p.d,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$P = ${tupT(p.sol)}$: $\\|P - A\\| = \\|P - B\\| = ${p.d}$`,
    alto: () => 240, pie: 'Arrastra la antena P.',
    dib(v, K, p, f) {
      const q = [v.x, v.y], a = d2(q, p.A), b = d2(q, p.B), D = p.d * p.d;
      let h = LK.rejilla(K, PE) + marca(K, PE, p.A, 'A', 'fG') + marca(K, PE, p.B, 'B', 'fO');
      h += K.l(PE.X(v.x), PE.Y(v.y), PE.X(p.A[0]), PE.Y(p.A[1]), 'lg d') + K.l(PE.X(v.x), PE.Y(v.y), PE.X(p.B[0]), PE.Y(p.B[1]), 'lo d');
      return h + K.f(f, K.arc(PE.X(p.A[0]), PE.Y(p.A[1]), p.d * PE.u, 0, 360, 'lg') + K.arc(PE.X(p.B[0]), PE.Y(p.B[1]), p.d * PE.u, 0, 360, 'lo')
        + K.r(196, 6, 140, 42, 'fc', 6) + K.t(332, 22, `‖P − A‖² = ${a} ${a === D ? '✓' : '✗'}`, `s ${a === D ? 'to' : 'tf'}`, 'end') + K.t(332, 40, `‖P − B‖² = ${b} ${b === D ? '✓' : '✗'}`, `s ${b === D ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\|P - A\\|^2 = ${d2([v.x, v.y], p.A)}$, $\\|P - B\\|^2 = ${d2([v.x, v.y], p.B)}$`,
    aviso: (v, p) => `Desde tu punto, ‖P − A‖² = ${d2([v.x, v.y], p.A)} y ‖P − B‖² = ${d2([v.x, v.y], p.B)}; los dos tienen que dar ${p.d}² = ${p.d * p.d}.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ el ángulo: un panel a 45° de la viga
  // Se arrastra la punta de w hasta que forme 45° con u (cos θ = 1/√2, sin raíces: 2(u·w)² = ‖u‖²‖w‖² y u·w > 0).
  //   v { x, y }   params { u, sol, ini, ok }
  const PG = LK.plano({ x0: -6, x1: 6, y0: -5, y1: 5 }, 170, 120, 20);
  const a45 = (u, w) => n2(w) > 0 && dot(u, w) > 0 && 2 * dot(u, w) ** 2 === n2(u) * n2(w);
  XG.figura('lv-angulo-panel', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-5, -5], max: [5, 5], paso: 1, en: v => [PG.X(v.x), PG.Y(v.y)], de: (x, y) => [(x - PG.ox) / PG.u, (PG.oy - y) / PG.u] }],
    ok: (v, p) => a45(p.u, [v.x, v.y]),
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{w} = ${tupT(p.sol)}$: $\\cos\\theta = \\tfrac{${dot(p.u, p.sol)}}{\\sqrt{${n2(p.u)}}\\,\\sqrt{${n2(p.sol)}}} = \\tfrac{1}{\\sqrt{2}}$`,
    alto: () => 240, pie: 'Arrastra la punta de w.',
    dib(v, K, p, f) {
      const w = [v.x, v.y], ok = a45(p.u, w);
      let h = LK.rejilla(K, PG) + fl(K, PG, [0, 0], p.u, 'lg gr', 'u') + fl(K, PG, [0, 0], w, 'la gr', 'w');
      if (!n2(w)) return h;
      return h + K.f(f, arcoEntre(K, PG, p.u, w, 26) + K.r(200, 6, 136, 42, 'fc', 6) + K.t(332, 22, `u·w = ${sg(dot(p.u, w))}`, 's', 'end')
        + K.t(332, 40, `θ ≈ ${grados(p.u, w)}° ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const w = [v.x, v.y]; return n2(w) ? `$\\cos\\theta = \\tfrac{${dot(p.u, w)}}{\\sqrt{${n2(p.u)}}\\,\\sqrt{${n2(w)}}}$` : '$\\mathbf{w} = \\mathbf{0}$'; },
    aviso(v, p) {
      const w = [v.x, v.y];
      if (!n2(w)) return 'El vector cero no tiene dirección: no forma ningún ángulo.';
      const g = grados(p.u, w);
      if (g === 45) return 'Ese ángulo se ve de 45°, pero la cuenta exacta no da 1/√2: revisa con 2(u·w)² = ‖u‖²‖w‖².';
      return `El ángulo entre u y w mide unos ${g}°: ${g > 45 ? 'ciérralo' : 'ábrelo'} hasta 45°.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------ signo y Cauchy-Schwarz: el rumbo con el producto más extremo
  // w recorre los 12 puntos enteros de la circunferencia de radio 5; se busca el que da u·w más pequeño (o más grande).
  //   v { i }   params { u, modo: 'min' | 'max', ini, ok }
  const PC = LK.plano({ x0: -6, x1: 6, y0: -6, y1: 6 }, 170, 126, 18);
  const RUEDA = [[5, 0], [4, 3], [3, 4], [0, 5], [-3, 4], [-4, 3], [-5, 0], [-4, -3], [-3, -4], [0, -5], [3, -4], [4, -3]];
  const ext = p => { const vs = RUEDA.map(w => dot(p.u, w)), m = p.modo === 'max' ? Math.max(...vs) : Math.min(...vs); return vs.indexOf(m); };
  XG.figura('lv-cauchy-extremo', {
    ini: p => ({ i: p.ini }),
    manijas: () => [{ k: 'i', min: 0, max: 11, paso: 1, en: v => [PC.X(RUEDA[v.i][0]), PC.Y(RUEDA[v.i][1])],
      de: (x, y) => { const g = Math.atan2(PC.oy - y, x - PC.ox); let b = 0, m = 9; RUEDA.forEach((w, k) => { const d = Math.abs(((Math.atan2(w[1], w[0]) - g + 3 * Math.PI) % (2 * Math.PI)) - Math.PI); if (d < m) { m = d; b = k; } }); return b; } }],
    ok: (v, p) => v.i === ext(p),
    sol: p => ({ i: ext(p) }),
    texto: p => { const w = RUEDA[ext(p)]; return `$\\mathbf{w} = ${tupT(w)}$: $\\mathbf{u} \\cdot \\mathbf{w} = ${dot(p.u, w)} = ${p.modo === 'max' ? '' : '-'}\\|\\mathbf{u}\\|\\,\\|\\mathbf{w}\\|$`; },
    alto: () => 252, pie: 'Gira w por la circunferencia: siempre mide 5.',
    dib(v, K, p, f) {
      const w = RUEDA[v.i], d = dot(p.u, w), N = Math.sqrt(n2(p.u)) * 5, ok = v.i === ext(p), k = d / n2(p.u);
      let h = LK.rejilla(K, PC, { sin: true }) + K.arc(PC.X(0), PC.Y(0), 5 * PC.u, 0, 360, 'lm d') + RUEDA.map(q => K.c(PC.X(q[0]), PC.Y(q[1]), 2.5, 'fn')).join('');
      h += fl(K, PC, [0, 0], p.u, 'lg gr', 'u') + fl(K, PC, [0, 0], w, 'la gr', 'w');
      return h + K.f(f, K.l(PC.X(w[0]), PC.Y(w[1]), PC.X(k * p.u[0]), PC.Y(k * p.u[1]), 'lm d') + K.l(PC.X(0), PC.Y(0), PC.X(k * p.u[0]), PC.Y(k * p.u[1]), `${d < 0 ? 'lf' : 'lo'} gr`)
        + K.r(196, 4, 140, 42, 'fc', 6) + K.t(332, 20, `u·w = ${sg(d)} ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end') + K.t(332, 38, `−${N} ≤ u·w ≤ ${N}`, 's tm', 'end'));
    },
    lee: (v, p) => `$\\mathbf{u} \\cdot \\mathbf{w} = ${p.u[0]} \\cdot ${RUEDA[v.i][0] < 0 ? `(${RUEDA[v.i][0]})` : RUEDA[v.i][0]} + ${p.u[1]} \\cdot ${RUEDA[v.i][1] < 0 ? `(${RUEDA[v.i][1]})` : RUEDA[v.i][1]} = ${dot(p.u, RUEDA[v.i])}$`,
    aviso(v, p) {
      const d = dot(p.u, RUEDA[v.i]), max = p.modo === 'max';
      if (d === 0) return 'Ese rumbo es perpendicular a u: el producto punto vale 0, ni a favor ni en contra.';
      if ((d > 0) !== max) return `u·w = ${sg(d)}: el ángulo es ${d > 0 ? 'agudo y el producto positivo' : 'obtuso y el producto negativo'}. Se pide el ${max ? 'más grande' : 'más negativo'}: ve hacia el otro lado.`;
      return `u·w = ${sg(d)}: va bien, pero todavía no es el ${max ? 'mayor' : 'menor'} posible. El extremo llega cuando w queda en la misma recta que u.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- el vector unitario: dirección de largo 1
  // Se arrastra la norma de w y las dos componentes de ŵ = w/‖w‖.   params { w, metas, fichas, mira, trampas, ok }
  const UP = { ox: 150, oy: 198, u: 13 };
  XG.rotula('lv-unitario-dirige', {
    slots: () => [50, 110, 170].map(y => ({ x: 296, y, w: 70, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => { const N = Math.sqrt(n2(p.w)); return `$\\|\\mathbf{w}\\| = ${N}$, $\\hat{\\mathbf{w}} = ${tupT(p.w.map(x => LK.F(x, N)))}$`; },
    fondo(K, p, f) {
      const X = x => UP.ox + x * UP.u, Y = y => UP.oy - y * UP.u, N = Math.sqrt(n2(p.w)), tip = [X(p.w[0]), Y(p.w[1])];
      let h = K.l(14, UP.oy, 206, UP.oy, 'lm') + K.l(UP.ox, 10, UP.ox, 214, 'lm') + K.arc(UP.ox, UP.oy, UP.u, 0, 360, 'lm d');
      h += LK.flecha(K, UP.ox, UP.oy, tip[0], tip[1], 'la gr', 'w') + K.t(tip[0] + 2, tip[1] + 22, `(${p.w.map(sg).join(', ')})`, 's ta', 'start');
      h += K.t(254, 55, '‖w‖ =', 'ta', 'end') + K.t(254, 115, 'ŵ₁ =', 'to', 'end') + K.t(254, 175, 'ŵ₂ =', 'to', 'end');
      return h + K.f(f, LK.flecha(K, UP.ox, UP.oy, X(p.w[0] / N), Y(p.w[1] / N), 'lo gr') + K.t(UP.ox + 18, UP.oy - 4, 'ŵ', 'to', 'start')
        + K.t(8, 16, `w = ${N}·ŵ`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k]?.[0] !== m); return p.trampas?.[`${i}:${q[i]?.[0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------ en movimiento: el trabajo de una fuerza sobre una rampa
  // La fuerza es F = (fx, k); el carrito sube por d. Se fija k y al soltar sube: el trabajo F·d llena la barra.
  //   tiro { q, fx, d: [dx, dy], W, r }
  const S0 = [42, 176], SU = 26, BX = 300, B0 = 190, BS = 5;
  XG.tiros('lv-trabajo-rampa', {
    perilla: () => ({ et: 'Componente vertical de la fuerza, k', min: 0, max: 8, cara: v => v, lee: v => `F = (·, ${v})` }),
    meta: t => t.r, alto: 210, ms: 1700, pie: 'Fija k y suelta: el carrito sube y la barra mide el trabajo.',
    dib(t, v, K, p, f) {
      const E = [S0[0] + t.d[0] * SU, S0[1] - t.d[1] * SU], yW = B0 - t.W * BS;
      let h = K.l(14, S0[1], 270, S0[1], 'lm') + K.p([S0, E, [E[0], S0[1]]], 'fn') + K.l(S0[0], S0[1], E[0], E[1], 'lm gr');
      h += K.t(8, 16, `d = ${tup(t.d)}`, 's tm', 'start') + K.r(BX - 12, B0 - 160, 24, 160, 'fc', 4) + K.l(BX - 18, yW, BX + 18, yW, 'lf gr') + K.t(BX - 20, yW + 4, `${t.W} J`, 's tf', 'end');
      const g = v == null ? 0 : f, c = [S0[0] + (E[0] - S0[0]) * g, S0[1] + (E[1] - S0[1]) * g];
      h += K.r(c[0] - 12, c[1] - 16, 24, 14, 'fk', 3) + K.c(c[0] - 6, c[1] - 2, 3, 'fn') + K.c(c[0] + 6, c[1] - 2, 3, 'fn');
      if (v == null) return h + LK.flecha(K, c[0], c[1] - 9, c[0] + t.fx * 8, c[1] - 9, 'la gr') + K.t(8, 34, `F = (${sg(t.fx)}, k)`, 's ta', 'start');
      const W = t.fx * t.d[0] + v * t.d[1], ok = v === t.r;
      h += LK.flecha(K, c[0], c[1] - 9, c[0] + t.fx * 8, c[1] - 9 - v * 8, 'la gr', `(${sg(t.fx)}, ${v})`);
      h += K.r(BX - 12, B0 - Math.max(0, W) * BS * f, 24, Math.max(0, W) * BS * f, f >= 1 ? (ok ? 'fo' : 'ff') : 'fa', 4);
      return h + K.f(f * 3 - 2, K.t(BX + 16, Math.max(24, B0 - Math.max(0, W) * BS - 6), `${W} J`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const W = t.fx * t.d[0] + v * t.d[1]; return `Con k = ${v} el trabajo es F·d = ${sg(t.fx)}·${t.d[0]} + ${v}·${t.d[1]} = ${W} J; se pedían ${t.W} J.`; },
    cuenta: t => `$${t.fx < 0 ? `(${t.fx})` : t.fx} \\cdot ${t.d[0]} + k \\cdot ${t.d[1]} = ${t.W} \\;\\Rightarrow\\; k = ${t.r}$`,
  });
})();
