// Álgebra Lineal · juegos de la lección lin-26 «Núcleo e imagen» (spec 2026-12-07-curso-algebra-lineal). El núcleo es lo que T
// aplasta hasta el cero; la imagen, lo que alcanza (el espacio de las columnas). rango + nulidad = dimensión del dominio; T es
// inyectiva si el núcleo es solo el cero y sobreyectiva si la imagen es todo. Armazones de figura-kit.js dibujados con LK.
(() => {
  const sg = n => LK.menos(String(n));
  const vt = v => `(${v.map(sg).join(', ')})`;
  const vx = v => `(${v.join(', ')})`;
  const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const ap = (M, v) => LK.num(LK.av(M, v));
  const cero = v => v.every(x => x === 0);
  const mx = M => `\\begin{bmatrix} ${M.map(r => r.map(LK.ftex).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const caja = (id, P, s) => { const x = P.X(P.x0), y = P.Y(P.y1); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${P.X(P.x1) - x}" height="${P.Y(P.y0) - y}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`; };
  const asa = (P, kx, ky, mn, mx2, rot) => ({ k: [kx, ky], min: mn, max: mx2, paso: 1, rot, en: v => [P.X(v[kx]), P.Y(v[ky])], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] });
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const recta = (K, P, p0, d, cls) => K.l(P.X(p0[0] - 20 * d[0]), P.Y(p0[1] - 20 * d[1]), P.X(p0[0] + 20 * d[0]), P.Y(p0[1] + 20 * d[1]), cls);
  const O = [0, 0];
  const At = (A, t) => [[1 + (A[0][0] - 1) * t, A[0][1] * t], [A[1][0] * t, 1 + (A[1][1] - 1) * t]];
  const apf = (M, v) => [M[0][0] * v[0] + M[0][1] * v[1], M[1][0] * v[0] + M[1][1] * v[1]];   // solo para dibujar a mitad de camino

  // --------------------------------------------------------- el núcleo: un vector que la matriz aplasta hasta el cero
  // Se arrastra v; al comprobar la rejilla se aplasta y v se encoge (o no) hasta el origen.  v { x, y }   params { A, ini, ok }
  const PN = LK.plano({ x0: -6, x1: 6, y0: -4, y1: 4 }, 170, 114, 24);
  XG.figura('lt-aplasta-nucleo', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [asa(PN, 'x', 'y', [-3, -3], [3, 3], () => 'v')],
    ok: (v, p) => !cero([v.x, v.y]) && cero(ap(p.A, [v.x, v.y])),
    sol: p => { const n = LK.num(LK.nulo(p.A)[0]); return { x: n[0], y: n[1] }; },
    texto: p => `$\\mathbf{v} = ${vx(LK.num(LK.nulo(p.A)[0]))}$ o un múltiplo: $A\\mathbf{v} = \\mathbf{0}$`,
    alto: () => 230, pie: 'Arrastra la punta de v.',
    dib(v, K, p, f) {
      const w = [v.x, v.y], q = apf(At(p.A, f), w), n = LK.num(LK.nulo(p.A)[0]);
      let h = LK.rejilla(K, PN) + caja('ltn', PN, (f > 0.01 ? LK.malla(K, PN, p.A, { n: 9, t: f, cls: 'lo', sinBase: true, sinCuadro: true }) : '')
        + K.f(f, recta(K, PN, O, n, 'lf d')));
      h += K.r(6, 6, 104, 62, 'fc', 6) + LK.mat(K, 40, 10, p.A, { w: 28, h: 24, et: 'A =' });
      if (!cero(w)) h += fl(K, PN, O, q, f >= 1 ? 'lf gr' : 'la gr', f < 0.01 ? 'v' : '');
      const Av = ap(p.A, w), ok = !cero(w) && cero(Av);
      return h + K.f(f, K.c(PN.X(0), PN.Y(0), 5, ok ? 'fo' : 'fk') + K.t(332, 222, `A·v = ${vt(Av)}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$A${vx([v.x, v.y])} = ${vx(ap(p.A, [v.x, v.y]))}$`,
    aviso: (v, p) => (cero([v.x, v.y]) ? 'El cero siempre está en el núcleo; aquí se busca un vector distinto de cero.'
      : `A·v = ${vt(ap(p.A, [v.x, v.y]))}, no el cero. Busca una combinación de las columnas que se anule.`),
    bien: () => 'Ese vector y todos sus múltiplos se aplastan en el origen: el núcleo es una recta.',
  });

  // ---------------------------------------------------------------- la preimagen: una solución, y todas las demás en fila
  // A tiene núcleo; se arrastra x hasta que T(x) = b. Al comprobar sale la recta de todas las soluciones.  v { x, y }   params { A, b, sol, ini }
  const PL = LK.plano({ x0: -4, x1: 4, y0: -4, y1: 4 }, 88, 116, 17), PR = LK.plano({ x0: -4, x1: 4, y0: -4, y1: 4 }, 252, 116, 17);
  XG.figura('lt-preimagen', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [asa(PL, 'x', 'y', [-3, -3], [3, 3], () => 'x')],
    ok: (v, p) => igual(ap(p.A, [v.x, v.y]), p.b),
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `por ejemplo $\\mathbf{x} = ${vx(p.sol)}$; todas las soluciones son $${vx(p.sol)} + t\\,${vx(LK.num(LK.nulo(p.A)[0]))}$`,
    alto: () => 214, pie: 'Arrastra x en el lado izquierdo.',
    dib(v, K, p, f) {
      const n = LK.num(LK.nulo(p.A)[0]), c = [p.A[0][0], p.A[1][0]], Ax = ap(p.A, [v.x, v.y]), ok = igual(Ax, p.b);
      let h = K.t(88, 22, 'dominio', 's tm') + K.t(252, 22, 'llegada', 's tm') + LK.rejilla(K, PL, { sin: true }) + LK.rejilla(K, PR, { sin: true });
      h += caja('ltpi', PR, recta(K, PR, O, c, 'lm')) + `<circle class="xl lo" cx="${PR.X(p.b[0])}" cy="${PR.Y(p.b[1])}" r="9"/>` + K.t(PR.X(p.b[0]) - 12, PR.Y(p.b[1]) + 4, 'b', 's to', 'end');
      if (v.x || v.y) h += fl(K, PL, O, [v.x, v.y], 'la');
      h += K.f(f, caja('ltpd', PL, recta(K, PL, O, n, 'lm d') + recta(K, PL, p.sol, n, 'lo gr'))
        + caja('ltpe', PR, K.c(PR.X(Ax[0]), PR.Y(Ax[1]), 5, ok ? 'fo' : 'ff')) + K.t(252, 208, `T(x) = ${vt(Ax)}`, `s ${ok ? 'to' : 'tf'}`));
      return h + K.f(f, K.t(88, 208, 'soluciones = una + núcleo', 's to'));
    },
    lee: (v, p) => `$T${vx([v.x, v.y])} = ${vx(ap(p.A, [v.x, v.y]))}$`,
    aviso: (v, p) => { const Ax = ap(p.A, [v.x, v.y]); if (cero(Ax)) return v.x || v.y ? 'Ese x está en el núcleo: T lo manda al cero, no a b.' : 'El cero va al cero, no a b.'; return `T(x) = ${vt(Ax)}, no ${vt(p.b)}. Las dos filas de A piden la misma condición sobre x.`; },
    bien: () => 'Hay muchas soluciones: la tuya más cualquier vector del núcleo. Forman una recta paralela al núcleo.',
  });

  // ------------------------------------------------------------------ rango, nulidad y dimensión del dominio
  // A y su escalonada; se arrastran rango, nulidad y n.  params { A, R, metas, fichas, mira, trampas, ok }
  XG.rotula('lt-rango-nulidad', {
    slots: () => [{ x: 288, y: 52, w: 84, h: 38 }, { x: 288, y: 106, w: 84, h: 38 }, { x: 288, y: 160, w: 84, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, texto: p => `rango ${p.metas[0]}, nulidad ${p.metas[1]}, dominio de dimensión ${p.metas[2]}`, alto: () => 202,
    fondo: (K, p, f) => {
      const piv = LK.rref(p.A).piv;
      return K.t(12, 16, p.que, 's tm', 'start') + LK.mat(K, 12, 24, p.A, { w: 27 }) + K.t(12, 112, 'escalonada:', 's tm', 'start')
        + LK.mat(K, 12, 118, p.R, { w: 27, col: j => (f > 0.5 && piv.includes(j) ? 'fhg' : '') })
        + K.t(240, 57, 'rango', '', 'end') + K.t(240, 111, 'nulidad', '', 'end') + K.t(240, 165, 'dim. dominio', 's', 'end')
        + K.f(f, K.t(252, 196, `${piv.length} pivotes y ${p.A[0].length - piv.length} libres`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // --------------------------------------------------------------- el núcleo en el espacio: una recta que se va al cero
  // A de 3 × 3 con rango 2. Se arma x = (a, b, 1) con dos reglas hasta que A·x = 0.  v { a, b }   params { A, sol: [a, b], ok }
  const C3 = LK.p3({ cx: 222, cy: 100, u: 22, az: 35, el: 22 });
  XG.figura('lt-nucleo-3d', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: () => [{ k: 'a', min: -3, max: 3, paso: 1, et: 'x₁' }, { k: 'b', min: -3, max: 3, paso: 1, et: 'x₂' }],
    ok: (v, p) => cero(ap(p.A, [v.a, v.b, 1])),
    sol: p => ({ a: p.sol[0], b: p.sol[1] }),
    texto: p => `$\\mathbf{x} = (${p.sol[0]}, ${p.sol[1]}, 1)$: el núcleo es la recta $\\operatorname{gen}\\{(${p.sol[0]}, ${p.sol[1]}, 1)\\}$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), x = [a, b, 1], Ax = ap(p.A, x), ok = cero(Ax), n = [p.sol[0], p.sol[1], 1];
      const c1 = p.A.map(r => r[0]), c2 = p.A.map(r => r[1]);
      let h = LK.ejes3(K, C3, 3.2) + K.f(f, LK.plano3(K, C3, c1, c2, [0, 0, 0], 'fa', 1.3) + LK.recta3(K, C3, [0, 0, 0], n, -1.7, 1.7, 'lo gr'));
      h += LK.flecha3(K, C3, [0, 0, 0], x, 'la gr', 'x') + LK.mat(K, 12, 22, p.A, { w: 26 }) + LK.vec(K, 112, 22, [`${sg(a)}`, `${sg(b)}`, '1'], { w: 26 });
      h += K.t(12, 14, 'A', 's tm', 'start') + K.t(112, 14, 'x', 's tm', 'start');
      return h + K.f(f, K.t(12, 120, `A·x = ${vt(Ax)}`, `s ${ok ? 'to' : 'tf'}`, 'start') + K.t(12, 138, ok ? 'x está en el núcleo' : 'x no va al cero', `s ${ok ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$A(${v.a}, ${v.b}, 1) = ${vx(ap(p.A, [v.a, v.b, 1]))}$`,
    aviso: (v, p) => {
      if (v.a === -p.sol[0] && v.b === -p.sol[1]) return 'Los signos quedaron al revés: con x₃ = 1, cada fila pide un valor que cancele el de x₃.';
      const Ax = ap(p.A, [v.a, v.b, 1]), i = Ax.findIndex(z => z !== 0);
      return `A·x = ${vt(Ax)}: la fila ${i + 1} todavía no da cero. Despeja x₁ y x₂ de las filas con x₃ = 1.`;
    },
    bien: () => 'Ese vector y sus múltiplos van al cero: el núcleo es una recta del espacio y la imagen, un plano.',
  });

  // --------------------------------------------------------------- inyectiva o no: el parámetro que pega las columnas
  // A = [[1, k], [2, 6]] con una regla para k; se busca el k que la vuelve NO inyectiva.  v { k }   params { k, k0, a, c }
  const PI = LK.plano({ x0: -6, x1: 6, y0: -2, y1: 7 }, 170, 156, 16);
  const Ak = (p, k) => [[p.a[0], k], [p.a[1], p.c]];
  XG.figura('lt-inyectiva-k', {
    ini: p => ({ k: p.k0 }),
    manijas: () => [{ k: 'k', min: -5, max: 5, paso: 1, et: 'k, la esquina de arriba a la derecha' }],
    ok: (v, p) => v.k === p.k,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: $\\det A = ${p.a[0]} \\cdot ${p.c} - ${p.a[1]}k = 0$`,
    alto: () => 262,
    dib(v, K, p, f) {
      const k = Math.round(v.k), A = Ak(p, k), d = LK.num([LK.det(A)])[0], sing = d === 0;
      let h = LK.rejilla(K, PI) + caja('lti', PI, (f > 0.01 ? LK.malla(K, PI, A, { n: 9, t: f, cls: 'lo', sinBase: true, sinCuadro: true }) : '')
        + K.p([[0, 0], [p.a[0], p.a[1]], [p.a[0] + k, p.a[1] + p.c], [k, p.c]].map(([x, y]) => [PI.X(x), PI.Y(y)]), 'fa'));
      h += fl(K, PI, O, [p.a[0], p.a[1]], 'lg', 'T(e₁)') + fl(K, PI, O, [k, p.c], 'lo', 'T(e₂)');
      h += K.r(6, 4, 108, 62, 'fc', 6) + LK.mat(K, 40, 8, A, { w: 30, h: 24, et: 'A =', cls: (i, j) => (i === 0 && j === 1 ? 'ta' : '') });
      const n = sing ? LK.num(LK.nulo(A)[0]) : null;
      return h + K.f(f, (n ? caja('ltj', PI, recta(K, PI, O, n, 'lf gr')) : '') + K.t(332, 20, `det A = ${sg(d)}`, `s ${sing ? 'to' : 'tf'}`, 'end')
        + K.t(332, 38, sing ? `núcleo: múltiplos de ${vt(n)}` : 'núcleo: solo el 0', `s ${sing ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\det A = ${p.a[0]} \\cdot ${p.c} - ${p.a[1]} \\cdot (${v.k}) = ${p.a[0] * p.c - p.a[1] * v.k}$`,
    aviso: (v, p) => `Con k = ${sg(v.k)} las columnas no son paralelas: det A = ${sg(p.a[0] * p.c - p.a[1] * v.k)} ≠ 0 y solo el cero va al cero, así que T sí es inyectiva.`,
    bien: () => 'Con columnas paralelas el plano se aplasta en una recta: hay vectores distintos de cero que van al cero.',
  });

  // ---------------------------------------------------------- sobreyectiva o no: la imagen es lo que generan las columnas
  // A de 2 × 3 con dos columnas paralelas; se arrastra la tercera para que T NO llegue a todo ℝ².  v { x, y }   params { c1, c2, sol, ini }
  const PS = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 118, 22);
  const par = (u, w) => u[0] * w[1] - u[1] * w[0] === 0;
  XG.figura('lt-sobre-columna', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [asa(PS, 'x', 'y', [-3, -3], [3, 3], () => 'c₃')],
    ok: (v, p) => par([v.x, v.y], p.c1),
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{c}_3$ en la recta de $${vx(p.c1)}$, por ejemplo $${vx(p.sol)}$: la imagen es solo esa recta`,
    alto: () => 236, pie: 'Arrastra la tercera columna.',
    dib(v, K, p, f) {
      const c3 = [v.x, v.y], uno = par(c3, p.c1), A = [[p.c1[0], p.c2[0], v.x], [p.c1[1], p.c2[1], v.y]];
      let h = LK.rejilla(K, PS) + K.f(f, uno ? caja('lts', PS, recta(K, PS, O, p.c1, 'lo gr')) : K.r(PS.X(PS.x0), PS.Y(PS.y1), PS.X(PS.x1) - PS.X(PS.x0), PS.Y(PS.y0) - PS.Y(PS.y1), 'fa', 0));
      h += fl(K, PS, O, p.c1, 'lg', 'c₁') + fl(K, PS, O, p.c2, 'lg', 'c₂', { lado: -1 }) + (v.x || v.y ? fl(K, PS, O, c3, 'la gr') : '');
      h += K.r(6, 4, 136, 62, 'fc', 6) + LK.mat(K, 40, 8, A, { w: 28, h: 24, et: 'A =', col: j => (j === 2 ? 'fh' : '') });
      return h + K.f(f, K.t(332, 20, uno ? 'imagen: una recta' : 'imagen: todo el plano', `s ${uno ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Columnas $${vx(p.c1)}$, $${vx(p.c2)}$ y $${vx([v.x, v.y])}$`,
    aviso: () => 'Con esa columna las columnas ya no están todas en una recta: generan todo el plano y T sí es sobreyectiva.',
    bien: () => 'Las tres columnas están en una sola recta: la imagen no llena ℝ², así que T no es sobreyectiva.',
  });

  // ------------------------------------------------------- en movimiento: las dimensiones se reparten entre núcleo e imagen
  // n bolitas (las dimensiones del dominio) caen al núcleo o a la imagen. Se fija la que se pide y al soltar caen.
  //   tiro { q, n, r, nu, pide: 'nul' | 'rango', et }
  const CX = (n, i) => 170 + (i - (n - 1) / 2) * 30;
  const celda = (lado, j) => [lado === 'n' ? 30 + j * 20 : 192 + j * 20, 146];
  XG.tiros('lt-reparte-dimension', {
    perilla: t => ({ et: t.et, min: 0, max: t.n, cara: v => v, lee: v => `${v}` }),
    meta: t => (t.pide === 'nul' ? t.nu : t.r), alto: 186, ms: 1700, pie: 'Fija el número y suelta: las dimensiones caen.',
    dib(t, v, K, p, f) {
      const conocido = t.pide === 'nul' ? 'i' : 'n', cap = t.pide === 'nul' ? t.r : t.nu;
      let h = K.t(170, 16, `dominio: dimensión ${t.n}`, 's tm') + K.r(14, 116, 152, 56, 'fc', 8) + K.r(176, 116, 152, 56, 'fc', 8)
        + K.t(90, 110, 'núcleo (va al 0)', 's tf') + K.t(252, 110, 'imagen', 's ta');
      for (let j = 0; j < cap; j++) { const [x, y] = celda(conocido, j); h += K.r(x - 8, y - 8, 16, 16, conocido === 'n' ? 'ff' : 'fAi', 4); }
      const ya = v != null ? Math.min(1, f * 1.4) : 0;
      for (let i = 0; i < t.n; i++) {
        const al = v == null ? null : (t.pide === 'nul' ? (i < v ? 'n' : 'i') : (i < v ? 'i' : 'n'));
        if (!al) { h += K.c(CX(t.n, i), 46, 9, 'fA'); continue; }
        const j = al === (t.pide === 'nul' ? 'n' : 'i') ? i : i - v, [x1, y1] = celda(al, j), x = CX(t.n, i) + (x1 - CX(t.n, i)) * ya, y = 46 + (y1 - 46) * ya;
        h += K.c(x, y, 7, al === 'n' ? 'fF' : 'fA');
      }
      if (v == null) return h;
      const ok = v === (t.pide === 'nul' ? t.nu : t.r);
      return h + K.f(f * 3 - 2, K.t(170, 76, `${t.n} = ${t.pide === 'nul' ? `${t.n - v} + ${v}` : `${v} + ${t.n - v}`} (rango + nulidad)`, `s ${ok ? 'to' : 'tf'}`));
    },
    falla: (t, v) => (t.pide === 'nul' ? `Con nulidad ${v}, a la imagen le quedarían ${t.n - v} dimensiones, pero el rango es ${t.r}.` : `Con rango ${v}, al núcleo le quedarían ${t.n - v} dimensiones, pero la nulidad es ${t.nu}.`),
    cuenta: t => `$${t.n} = \\operatorname{rango} + \\operatorname{nulidad} = ${t.r} + ${t.nu}$`,
  });
})();
