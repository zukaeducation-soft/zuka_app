// Álgebra Lineal · juegos de la lección lin-8 «Redes, mezclas y balanceo» (spec 2026-12-07-curso-algebra-lineal).
// Problemas reales que son sistemas lineales: lo que entra a un nodo sale (redes y circuitos), los átomos se conservan (balanceo),
// las porciones suman los nutrientes pedidos (mezclas) y una curva pasa por unos puntos (interpolación). Armazones de figura-kit.js
// dibujados con el kit LK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const sg = n => LK.menos(String(n));
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };

  // ---------------------------------------------------------------- piezas: nodos y flujos de una red
  const nodo = (K, x, y, et) => K.c(x, y, 15, 'fc') + K.t(x, y + 5, et, 'ta');
  const flujo = (K, x1, y1, x2, y2, cls = 'la') => LK.flecha(K, x1, y1, x2, y2, cls);

  // ------------------------------------------------------- red sin ciclos: cada tramo sale de un nodo
  // Camino A → B → C → D con flujos externos; se arrastra el flujo de cada tramo.
  //   params { e: { inA, outA, inB, outC, outD }, metas: [x₁, x₂, x₃], fichas, mira, trampas, ok }
  const NB = { A: [70, 70], B: [270, 70], C: [270, 186], D: [70, 186] };
  XG.rotula('ls-x-nodos-balance', {
    slots: () => [{ x: 170, y: 70, w: 56, h: 30 }, { x: 270, y: 128, w: 56, h: 30 }, { x: 170, y: 186, w: 56, h: 30 }],
    fichas: p => p.fichas, metas: p => p.metas,
    texto: p => `$x_1 = ${p.metas[0]}$, $x_2 = ${p.metas[1]}$, $x_3 = ${p.metas[2]}$`,
    alto: () => 230,
    fondo(K, p, f) {
      const { A, B, C, D } = NB, e = p.e, m = p.metas;
      let h = flujo(K, A[0] + 16, A[1], B[0] - 18, B[1]) + flujo(K, B[0], B[1] + 16, C[0], C[1] - 18) + flujo(K, C[0] - 16, C[1], D[0] + 18, D[1])
        + flujo(K, 10, A[1], A[0] - 18, A[1], 'lg') + K.t(30, A[1] - 8, String(e.inA), 's tg')
        + flujo(K, A[0], A[1] - 16, A[0], 14, 'lf') + K.t(A[0] + 10, 28, String(e.outA), 's tf', 'start')
        + flujo(K, B[0], 10, B[0], B[1] - 18, 'lg') + K.t(B[0] + 10, 28, String(e.inB), 's tg', 'start')
        + flujo(K, C[0] + 16, C[1], 330, C[1], 'lf') + K.t(312, C[1] - 8, String(e.outC), 's tf')
        + flujo(K, D[0] - 16, D[1], 10, D[1], 'lf') + K.t(30, D[1] - 8, String(e.outD), 's tf')
        + Object.entries(NB).map(([n, [x, y]]) => nodo(K, x, y, n)).join('')
        + K.t(170, 48, 'x₁', 's tm') + K.t(236, 132, 'x₂', 's tm', 'end') + K.t(170, 216, 'x₃', 's tm');
      return h + K.f(f, K.t(160, 112, `A: ${e.inA} = ${e.outA} + ${m[0]}`, 's to') + K.t(160, 130, `B: ${m[0]} + ${e.inB} = ${m[1]}`, 's to')
        + K.t(160, 148, `C: ${m[1]} = ${e.outC} + ${m[2]}`, 's to') + K.t(160, 166, `D: ${m[2]} = ${e.outD}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------- red con un ciclo: una variable libre (la válvula)
  // Cuadrado A → B → C ← D ← A con flujos externos. x₄ = t (A → D) se fija con la válvula; los demás salen de la conservación:
  // x₁ = inA − t, x₂ = x₁ − outB, x₃ = t + inD. Se pide un valor para uno de ellos.  v { t }
  //   params { inA, outB, inD, outC, meta: { e: 1 | 2 | 3, v }, t0, max, paso, mira, ok }
  const NV = { A: [70, 62], B: [270, 62], C: [270, 182], D: [70, 182] };
  const flujos = (p, t) => [p.inA - t, p.inA - t - p.outB, t + p.inD, t];
  const SUB = ['₁', '₂', '₃', '₄'];
  XG.figura('ls-x-valvula', {
    ini: p => ({ t: p.t0 }),
    manijas: p => [{ k: 't', min: 0, max: p.max, paso: p.paso, et: 'válvula: x₄ = t' }],
    ok: (v, p) => flujos(p, v.t)[p.meta.e - 1] === p.meta.v,
    sol: p => { for (let t = 0; t <= p.max; t += p.paso) if (flujos(p, t)[p.meta.e - 1] === p.meta.v) return { t }; return { t: 0 }; },
    texto: p => { const t = GAMES['ls-x-valvula'].solve(p).t, x = flujos(p, t); return `$x_4 = ${t}$: $x_1 = ${x[0]}$, $x_2 = ${x[1]}$, $x_3 = ${x[2]}$`; },
    alto: () => 262, pie: 'Gira la válvula: x₄ cambia y la red se reacomoda.',
    dib(v, K, p, f) {
      const { A, B, C, D } = NV, t = Math.round(v.t), x = flujos(p, t), e = p.meta.e - 1;
      const et = (i, X, Y, an) => {
        const val = i === 3 ? t : x[i], meta = i === e;
        return K.t(X, Y, `x${SUB[i]} = ${i === 3 ? sg(t) : '?'}`, `s ${meta ? 'tf' : i === 3 ? 'tg' : 'tm'}`, an)
          + (i === 3 ? '' : K.f(f, K.r(X - (an === 'end' ? 56 : an === 'start' ? 2 : 28), Y - 13, 56, 18, 'fop', 4) + K.t(X, Y, `x${SUB[i]} = ${sg(val)}`, `s ${val < 0 ? 'tf' : meta ? (val === p.meta.v ? 'to' : 'tf') : 'ta'}`, an)));
      };
      let h = flujo(K, A[0] + 16, A[1], B[0] - 18, B[1], e === 0 ? 'lf' : 'la') + flujo(K, B[0], B[1] + 16, C[0], C[1] - 18, e === 1 ? 'lf' : 'la')
        + flujo(K, D[0] + 16, D[1], C[0] - 18, C[1], e === 2 ? 'lf' : 'la') + flujo(K, A[0], A[1] + 16, D[0], D[1] - 18, 'lg gr')
        + flujo(K, 10, A[1], A[0] - 18, A[1], 'lg') + K.t(30, A[1] - 8, String(p.inA), 's tg')
        + flujo(K, B[0], B[1] - 16, B[0], 12, 'lf') + K.t(B[0] + 10, 28, String(p.outB), 's tf', 'start')
        + flujo(K, 10, D[1], D[0] - 18, D[1], 'lg') + K.t(30, D[1] - 8, String(p.inD), 's tg')
        + flujo(K, C[0] + 16, C[1], 330, C[1], 'lf') + K.t(312, C[1] - 8, String(p.outC), 's tf')
        + Object.entries(NV).map(([n, [a, b]]) => nodo(K, a, b, n)).join('')
        + K.c(A[0], 122, 8, 'fc') + K.l(A[0] - 6, 122 + 6 * Math.cos(t / p.max * 3.1), A[0] + 6, 122 - 6 * Math.cos(t / p.max * 3.1), 'lg gr');
      h += et(0, 170, 48, 'middle') + et(1, 282, 126, 'start') + et(2, 170, 206, 'middle') + et(3, 58, 126, 'end');
      return h + K.t(170, 108, `se pide x${SUB[e]} = ${sg(p.meta.v)}`, 's tf') + K.f(f, K.t(170, 140, x.slice(0, 3).some(z => z < 0) ? 'un flujo negativo va al revés' : 'todos los nodos cuadran', 's tm'));
    },
    lee: (v, p) => { const x = flujos(p, v.t); return `$x_1 = ${p.inA} - ${v.t} = ${x[0]}$, $x_2 = x_1 - ${p.outB} = ${x[1]}$, $x_3 = ${v.t} + ${p.inD} = ${x[2]}$`; },
    aviso: (v, p) => { const val = flujos(p, v.t)[p.meta.e - 1]; return `Con x₄ = ${v.t}, x${SUB[p.meta.e - 1]} queda en ${sg(val)}${val < 0 ? ' (iría al revés)' : ''}; tiene que ser ${sg(p.meta.v)}. ${p.mira}`; },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------- un circuito de dos mallas (Kirchhoff)
  // Nodo: I₁ = I₂ + I₃. Malla 1: R₁I₁ + R₃I₃ = E₁. Malla 2: R₃I₃ − R₂I₂ = E₂. Se fijan I₂ e I₃ con las reglas; I₁ sale solo.
  //   v { i2, i3 }   params { R: [R₁, R₂, R₃], E: [E₁, E₂], sol: [I₂, I₃], ini, max, mira, ok }
  const zig = (K, x, y, hor) => { const pts = []; for (let k = 0; k <= 8; k++) { const s = -18 + k * 4.5, o = k % 2 ? (k % 4 === 1 ? 6 : -6) : 0; pts.push(hor ? [x + s, y + o] : [x + o, y + s]); } return K.pl(pts, 'la gr'); };
  const pila = (K, x, y) => K.l(x - 11, y - 5, x + 11, y - 5, 'la gr') + K.l(x - 6, y + 5, x + 6, y + 5, 'la gr');
  const mallas = (p, i2, i3) => { const [R1, R2, R3] = p.R, i1 = i2 + i3; return [R1 * i1 + R3 * i3, R3 * i3 - R2 * i2]; };
  XG.figura('ls-x-kirchhoff', {
    ini: p => ({ i2: p.ini[0], i3: p.ini[1] }),
    manijas: p => [{ k: 'i2', min: 0, max: p.max, paso: 1, et: 'I₂ (amperios)' }, { k: 'i3', min: 0, max: p.max, paso: 1, et: 'I₃ (amperios)' }],
    ok: (v, p) => mallas(p, v.i2, v.i3).every((x, i) => x === p.E[i]),
    sol: p => ({ i2: p.sol[0], i3: p.sol[1] }),
    texto: p => `$I_1 = ${p.sol[0] + p.sol[1]}$, $I_2 = ${p.sol[0]}$, $I_3 = ${p.sol[1]}$ A`,
    alto: () => 274, pie: 'Fija I₂ e I₃; la ley del nodo da I₁.',
    dib(v, K, p, f) {
      const [R1, R2, R3] = p.R, [E1, E2] = p.E, i2 = Math.round(v.i2), i3 = Math.round(v.i3), i1 = i2 + i3, [m1, m2] = mallas(p, i2, i3);
      const L = (a, b, c, d) => K.l(a, b, c, d, 'la');
      let h = L(40, 34, 87, 34) + zig(K, 105, 34, true) + L(123, 34, 170, 34) + L(170, 34, 217, 34) + zig(K, 235, 34, true) + L(253, 34, 300, 34)
        + L(170, 34, 170, 74) + zig(K, 170, 92, false) + L(170, 110, 170, 150) + L(40, 150, 300, 150)
        + L(40, 34, 40, 87) + pila(K, 40, 92) + L(40, 97, 40, 150) + L(300, 34, 300, 87) + pila(K, 300, 92) + L(300, 97, 300, 150)
        + K.c(170, 34, 3.5, 'fk') + K.c(170, 150, 3.5, 'fk')
        + K.t(105, 20, `R₁ = ${R1} Ω`, 's tm') + K.t(235, 20, `R₂ = ${R2} Ω`, 's tm') + K.t(182, 96, `R₃ = ${R3} Ω`, 's tm', 'start')
        + K.t(52, 96, `E₁ = ${E1} V`, 's ta', 'start') + K.t(288, 96, `E₂ = ${E2} V`, 's ta', 'end')
        + LK.flecha(K, 138, 34, 156, 34, 'lg') + K.t(147, 50, 'I₁', 's tg') + LK.flecha(K, 266, 34, 284, 34, 'lg') + K.t(275, 50, 'I₂', 's tg')
        + LK.flecha(K, 170, 120, 170, 138, 'lg') + K.t(160, 134, 'I₃', 's tg', 'end')
        + K.t(332, 190, `I₁ = I₂ + I₃ = ${i1} A`, 's tg', 'end');
      return h + K.f(f, K.t(105, 170, `${R1}·${i1} + ${R3}·${i3} = ${m1} ${m1 === E1 ? '✓' : '✗'}`, `s ${m1 === E1 ? 'to' : 'tf'}`)
        + K.t(235, 170, `${R3}·${i3} − ${R2}·${i2} = ${sg(m2)} ${m2 === E2 ? '✓' : '✗'}`, `s ${m2 === E2 ? 'to' : 'tf'}`));
    },
    lee: (v, p) => { const [m1, m2] = mallas(p, v.i2, v.i3); return `$${p.R[0]}I_1 + ${p.R[2]}I_3 = ${m1}$ y $${p.R[2]}I_3 - ${p.R[1]}I_2 = ${m2}$`; },
    aviso: (v, p) => {
      const [m1, m2] = mallas(p, v.i2, v.i3);
      return m1 !== p.E[0] ? `Malla 1: las caídas suman ${sg(m1)} V, pero la pila da ${p.E[0]} V. ${p.mira}` : `Malla 2: R₃I₃ − R₂I₂ da ${sg(m2)} V, pero E₂ es ${p.E[1]} V. ${p.mira}`;
    },
    bien: (v, p) => p.ok,
  });

  // -------------------------------------------------------------- balancear una reacción: pilas de moléculas
  // Cada especie es una columna de fichas; su manija (arriba de la pila) fija el coeficiente. Al comprobar se cuentan los átomos.
  //   v { c0, c1, … }   params { esp: [{ f, at: { El: n } }], nL (cuántas van a la izquierda), sol, max, ini, mira, ok }
  const BASE = 190, PASO = 17;
  const reparte = (n, a, b) => (n === 1 ? [(a + b) / 2] : Array.from({ length: n }, (_, k) => a + k * (b - a) / (n - 1)));
  const colX = p => [...reparte(p.nL, 46, 128), ...reparte(p.esp.length - p.nL, 212, 294)];
  const coefs = (v, p) => p.esp.map((_, i) => v[`c${i}`]);
  const conteo = (p, c) => { const el = [...new Set(p.esp.flatMap(e => Object.keys(e.at)))]; return el.map(E => [E, ...[0, 1].map(lado => p.esp.reduce((s, e, i) => s + ((i < p.nL) === !lado ? c[i] * (e.at[E] || 0) : 0), 0))]); };
  const reaccion = (p, c) => p.esp.map((e, i) => `${c[i] === 1 ? '' : `${c[i]} `}${e.f}`).reduce((s, t, i) => (i ? `${s} ${i === p.nL ? '→' : '+'} ${t}` : t), '');
  XG.figura('ls-x-molecula', {
    ini: p => Object.fromEntries(p.ini.map((c, i) => [`c${i}`, c])),
    manijas: p => p.esp.map((_, i) => ({ k: `c${i}`, min: 1, max: p.max, paso: 1, rot: v => String(v[`c${i}`]),
      en: v => [colX(p)[i], BASE - v[`c${i}`] * PASO - 8], de: (x, y) => (BASE - 8 - y) / PASO })),
    ok: (v, p) => { const c = coefs(v, p); return conteo(p, c).every(([, a, b]) => a === b) && c.reduce(gcd) === 1; },
    sol: p => Object.fromEntries(p.sol.map((c, i) => [`c${i}`, c])),
    texto: p => reaccion(p, p.sol),
    alto: () => 236, pie: 'Sube o baja cada pila arrastrando su número.',
    dib(v, K, p, f) {
      const c = coefs(v, p).map(Math.round), X = colX(p);
      let h = K.t(170, 20, reaccion(p, c), 'ta') + K.t(170, BASE - 60, '→', 'tm');
      p.esp.forEach((e, i) => {
        for (let k = 0; k < c[i]; k++) h += K.r(X[i] - 30, BASE - (k + 1) * PASO + 1, 60, PASO - 3, i < p.nL ? 'fa' : 'fg', 5) + K.t(X[i], BASE - k * PASO - 4, e.f, 's');
        h += K.l(X[i] - 34, BASE + 1, X[i] + 34, BASE + 1, 'lm');
      });
      const ct = conteo(p, c), w = 320 / ct.length;
      return h + K.f(f, ct.map(([E, a, b], j) => K.t(10 + w * j + w / 2, 222, `${E}: ${a} | ${b} ${a === b ? '✓' : '✗'}`, `s ${a === b ? 'to' : 'tf'}`)).join(''));
    },
    lee: (v, p) => `$${conteo(p, coefs(v, p)).map(([E, a, b]) => `\\text{${E}}: ${a} \\text{ y } ${b}`).join(',\\; ')}$`,
    aviso: (v, p) => {
      const c = coefs(v, p), ct = conteo(p, c), mal = ct.find(([, a, b]) => a !== b);
      return mal ? `El ${mal[0]} no cuadra: ${mal[1]} a la izquierda y ${mal[2]} a la derecha. ${p.mira}` : `Está balanceada, pero todo se puede dividir entre ${c.reduce(gcd)}: usa los enteros más pequeños.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- una dieta: tres alimentos, tres nutrientes
  // M (nutriente × alimento) por las porciones x da los nutrientes. Se fijan las porciones; al comprobar se llenan las barras.
  //   v { x0, x1, x2 }   params { comida, nut, M, meta, sol, max, ini, mira, ok }
  const MX = (p, x) => p.M.map(r => r.reduce((s, a, j) => s + a * x[j], 0));
  const porciones = v => [v.x0, v.x1, v.x2];
  XG.figura('ls-x-dieta', {
    ini: p => ({ x0: p.ini[0], x1: p.ini[1], x2: p.ini[2] }),
    manijas: p => p.comida.map((c, j) => ({ k: `x${j}`, min: 0, max: p.max, paso: 1, et: `porciones de ${c}` })),
    ok: (v, p) => MX(p, porciones(v)).every((y, i) => y === p.meta[i]),
    sol: p => ({ x0: p.sol[0], x1: p.sol[1], x2: p.sol[2] }),
    texto: p => p.comida.map((c, j) => `${p.sol[j]} de ${c}`).join(', '),
    alto: () => 300, pie: 'Fija las porciones; al comprobar se llenan los nutrientes.',
    dib(v, K, p, f) {
      const x = porciones(v).map(Math.round), y = MX(p, x), top = Math.max(...p.meta, ...y, 1), s = 236 / Math.max(top, 10), CL = ['fa', 'fg', 'fo'];
      let h = p.comida.map((c, j) => K.t(74 + j * 40 + 20, 16, c, `s ${['ta', 'tg', 'to'][j]}`)).join('')
        + p.nut.map((n, i) => K.t(64, 42 + i * 22, n, 's tm', 'end')).join('')
        + LK.mat(K, 67, 22, p.M, { w: 40 }) + K.t(218, 58, '·', 'tm')
        + LK.vec(K, 226, 22, x, { cls: () => 'tg' }) + K.t(272, 58, '=', 'tm') + LK.vec(K, 282, 22, p.meta, { cls: () => 'to' });
      p.nut.forEach((n, i) => {
        const Y = 110 + i * 18, xm = 70 + p.meta[i] * s;
        h += K.t(64, Y + 10, n, 's tm', 'end') + K.r(70, Y, 236, 12, 'fc', 3) + K.l(xm, Y - 3, xm, Y + 15, 'lo gr');
        let a = 70;
        p.M[i].forEach((m, j) => { const w = m * x[j] * s * f; if (w > 0.2) h += K.r(a, Y + 1, w, 10, CL[j], 2); a += w; });
        h += K.f(f, K.t(332, Y + 10, `${y[i]}`, `s ${y[i] === p.meta[i] ? 'to' : 'tf'}`, 'end'));
      });
      return h;
    },
    lee: (v, p) => `$M\\mathbf{x} = (${MX(p, porciones(v)).join(', ')})$; se pide $(${p.meta.join(', ')})$`,
    aviso: (v, p) => { const y = MX(p, porciones(v)), i = y.findIndex((z, k) => z !== p.meta[k]); return `${p.nut[i][0].toUpperCase()}${p.nut[i].slice(1)}: da ${y[i]} y se piden ${p.meta[i]}. ${p.mira}`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- interpolación: una parábola por tres puntos
  // y = a + bx + cx². Cada punto es una ecuación lineal en (a, b, c): la matriz de Vandermonde. Se fijan a, b y c con reglas.
  //   v { a, b, c }   params { pts: [[x, y] × 3], sol: [a, b, c], ini, rangos: [[min, max] × 3], mira, ok }
  const PP = LK.plano({ x0: -3, x1: 3, y0: -2, y1: 7 }, 56, 122, 16);
  const pval = (v, x) => v.a + v.b * x + v.c * x * x;
  XG.figura('ls-x-parabola-puntos', {
    ini: p => ({ a: p.ini[0], b: p.ini[1], c: p.ini[2] }),
    manijas: p => ['a', 'b', 'c'].map((k, i) => ({ k, min: p.rangos[i][0], max: p.rangos[i][1], paso: 1, et: `${k}, ${['el término constante', 'el coeficiente de x', 'el coeficiente de x²'][i]}` })),
    ok: (v, p) => v.a === p.sol[0] && v.b === p.sol[1] && v.c === p.sol[2],
    sol: p => ({ a: p.sol[0], b: p.sol[1], c: p.sol[2] }),
    texto: p => `$a = ${p.sol[0]}$, $b = ${p.sol[1]}$, $c = ${p.sol[2]}$`,
    alto: () => 300, pie: 'Mueve a, b y c: la parábola cambia.',
    dib(v, K, p, f) {
      const w = { a: Math.round(v.a), b: Math.round(v.b), c: Math.round(v.c) };
      let h = LK.rejilla(K, PP, { cada: 2 }), tramo = [];
      const corta = () => { if (tramo.length > 1) h += K.pl(tramo, 'la gr'); tramo = []; };
      for (let k = 0; k <= 60; k++) { const x = -3 + k / 10, y = pval(w, x); if (y >= PP.y0 && y <= PP.y1) tramo.push([PP.X(x), PP.Y(y)]); else corta(); }
      corta();
      const V = p.pts.map(([x]) => [1, x, x * x]), Y = V.map(r => r[0] * w.a + r[1] * w.b + r[2] * w.c);
      p.pts.forEach(([x, y], i) => { const ok = Y[i] === y; h += K.c(PP.X(x), PP.Y(y), 5, 'fG') + K.f(f, K.c(PP.X(x), PP.Y(y), 9, ok ? 'fo' : 'ff')); });
      h += K.t(118, 18, `puntos: ${p.pts.map(q => `(${q.map(sg).join(', ')})`).join(' ')}`, 's tg', 'start')
        + LK.mat(K, 118, 30, V) + LK.vec(K, 118 + LK.matW(V) + 6, 30, [w.a, w.b, w.c], { cls: () => 'ta' })
        + K.t(118 + LK.matW(V) + 54, 66, '=', 'tm') + LK.vec(K, 118 + LK.matW(V) + 64, 30, p.pts.map(q => q[1]), { cls: () => 'tg' });
      return h + K.f(f, K.t(332, 124, `da (${Y.map(sg).join(', ')})`, `s ${Y.every((y, i) => y === p.pts[i][1]) ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$y = ${v.a} + (${v.b})x + (${v.c})x^2$: ${p.pts.map(([x]) => `$y(${x}) = ${pval(v, x)}$`).join(', ')}`,
    aviso: (v, p) => { const q = p.pts.find(([x, y]) => pval(v, x) !== y); return q ? `La curva no pasa por (${q.map(sg).join(', ')}): en x = ${sg(q[0])} vale ${sg(pval(v, q[0]))}. ${p.mira}` : p.mira; },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------- en movimiento: la balanza del oxígeno
  // Se fija cuántas moléculas de O₂ entran; al soltar, los átomos caen en el platillo y la balanza se inclina si no cuadra.
  //   tiro { q, eq: texto de la reacción con ▢, izq: otros O a la izquierda, der: O a la derecha, r }
  const plato = (K, x, y, n, cls, f) => {
    let h = K.pl([[x - 50, y - 18], [x - 42, y], [x + 42, y], [x + 50, y - 18]], 'la') + K.l(x - 50, y - 18, x, y - 66, 'lm') + K.l(x + 50, y - 18, x, y - 66, 'lm');
    for (let k = 0; k < n; k++) { const fila = Math.floor(k / 8), col = k % 8, cae = Math.max(0, Math.min(1, f * 2 - k / 16)); h += K.c(x - 36 + col * 10.3, y - 6 - fila * 10 - (1 - cae) * 40, 4.6, cae > 0.01 ? cls : 'fn'); }
    return h;
  };
  XG.tiros('ls-x-balanza-oxigeno', {
    perilla: () => ({ et: 'moléculas de O₂', min: 0, max: 8, cara: v => v, lee: v => `${v} O₂` }),
    meta: t => t.r, alto: 200, ms: 1700, pie: 'Fija cuántas O₂ entran y suelta.',
    dib(t, v, K, p, f) {
      const L = t.izq + 2 * (v ?? 0), R = t.der, d = v == null ? 0 : Math.max(-1, Math.min(1, (L - R) / 6)) * Math.min(1, f * 1.4), a = d * 0.24;
      const cx = 170, cy = 50, xl = cx - 110 * Math.cos(a), yl = cy + 110 * Math.sin(a), xr = cx + 110 * Math.cos(a), yr = cy - 110 * Math.sin(a), pl = yl + 66;
      let h = K.t(170, 20, t.eq.replace('▢', v == null ? '▢' : String(v)), 'ta')
        + K.p([[cx, cy], [cx - 12, 168], [cx + 12, 168]], 'fc') + K.l(xl, yl, xr, yr, 'la gr') + K.c(cx, cy, 4, 'fk')
        + plato(K, xl, pl, t.izq, 'ff', 1) + plato(K, xr, yr + 66, R, 'ff', 1);
      if (v != null) for (let k = 0; k < 2 * v; k++) { const j = t.izq + k, fila = Math.floor(j / 8), col = j % 8, cae = Math.max(0, Math.min(1, f * 2 - k / 16)); h += K.f(cae * 3, K.c(xl - 36 + col * 10.3, pl - 6 - fila * 10 - (1 - cae) * 40, 4.6, 'fF')); }
      return h + K.t(60, 176, 'izquierda', 's tm') + K.t(280, 176, 'derecha', 's tm')
        + K.f(f * 3 - 2, K.t(60, 194, `O: ${L}`, `s ${L === R ? 'to' : 'tf'}`) + K.t(280, 194, `O: ${R}`, `s ${L === R ? 'to' : 'tf'}`));
    },
    falla: (t, v) => `Con ${v} O₂ hay ${t.izq + 2 * v} oxígenos a la izquierda y ${t.der} a la derecha.`,
    cuenta: t => `$2 \\cdot ${t.r}${t.izq ? ` + ${t.izq}` : ''} = ${t.der}$ oxígenos a cada lado`,
  });
})();
