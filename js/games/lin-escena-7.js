// Álgebra Lineal · juegos de la lección lin-7 «Sistemas homogéneos e independencia lineal» (spec 2026-12-07-curso-algebra-lineal).
// Un sistema homogéneo siempre tiene la solución trivial; la pregunta es si tiene otras. Con eso se decide la independencia lineal:
// c₁v₁ + … + cₖvₖ = 0 solo con todos los c en cero. Armazones de figura-kit.js dibujados con el kit LK; sin lienzo ni colores propios.
(() => {
  const F = LK.F, sg = n => LK.menos(String(n)), num = q => LK.F.val(q);
  // Ecuación con sus coeficientes («2x − 3y = 0»); cs puede traer números.
  const eq = (cs, c, vs = 'xyz') => {
    let s = '';
    cs.forEach((a, i) => {
      if (!a) return;
      const t = `${Math.abs(a) === 1 ? '' : Math.abs(a)}${vs[i]}`;
      s += s ? `${a < 0 ? ' − ' : ' + '}${t}` : `${a < 0 ? '−' : ''}${t}`;
    });
    return `${s || '0'} = ${sg(c)}`;
  };
  // Trozo de la recta ax + by = c dentro del cuadro del plano P (de LK.plano), o ''.
  function recta(K, P, a, b, c, cls) {
    const q = [], m = (x, y) => { if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) q.push([x, y]); };
    if (Math.abs(b) > 1e-12) { m(P.x0, (c - a * P.x0) / b); m(P.x1, (c - a * P.x1) / b); }
    if (Math.abs(a) > 1e-12) { m((c - b * P.y0) / a, P.y0); m((c - b * P.y1) / a, P.y1); }
    let s = null, d = 0;
    q.forEach(u => q.forEach(w => { const e = Math.hypot(u[0] - w[0], u[1] - w[1]); if (e > d + 1e-9) { d = e; s = [u, w]; } }));
    return s ? K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls) : '';
  }
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const vtx = v => `(${v.map(sg).join(', ')})`;

  // ------------------------------------------------- homogéneo 2×2: ¿cuándo hay soluciones además de la trivial?
  // Sistema ax + by = 0, cx + k·y = 0. Las dos rectas pasan por el origen; con det = ak − bc = 0 son la misma recta.  v { k }
  //   params { f1: [a, b], c, k0, min, max, trampa: { k, dice }, mira, ok }
  const PR = LK.plano({ x0: -4, x1: 4, y0: -4, y1: 4 }, 236, 116, 22);
  const kD = p => num(F.div(F.mul(p.f1[1], p.c), p.f1[0]));
  const det2 = (p, k) => p.f1[0] * k - p.f1[1] * p.c;
  XG.figura('ls-x-recta-doble', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: p.min, max: p.max, paso: 1, et: 'k, la entrada que falta' }],
    ok: (v, p) => v.k === kD(p),
    sol: p => ({ k: kD(p) }),
    texto: p => `$k = ${kD(p)}$`,
    alto: () => 280, pie: 'Mueve k: la segunda recta gira alrededor del origen.',
    dib(v, K, p, f) {
      const [a, b] = p.f1, k = Math.round(v.k), d = det2(p, k);
      let h = LK.rejilla(K, PR, { cada: 2 }) + recta(K, PR, a, b, 0, 'lg gr') + recta(K, PR, p.c, k, 0, 'la gr')
        + K.t(8, 24, 'Ax = 0', 'tm', 'start') + K.t(8, 46, eq([a, b], 0), 's tg', 'start') + K.t(8, 64, eq([p.c, k], 0), 's ta', 'start')
        + LK.mat(K, 18, 82, [[a, b, 0], [p.c, k, 0]], { aug: 2, cls: (i, j) => (i === 1 && j === 1 ? 'tf' : '') })
        + K.c(PR.X(0), PR.Y(0), 4, 'fk');
      const n = LK.nulo([[a, b], [p.c, k]]);
      let pts = '';
      if (n.length) {
        const w = LK.num(n[0]), s = Math.max(...w.map(Math.abs)) || 1;
        for (let t = -4; t <= 4; t++) { const x = w[0] / s * t, y = w[1] / s * t; if (t && Math.abs(x) <= 4 && Math.abs(y) <= 4) pts += K.c(PR.X(x), PR.Y(y), 3.5, 'fO'); }
      }
      const pa = x => (x < 0 ? `(${sg(x)})` : sg(x));
      return h + K.f(f, K.t(8, 216, `det = ${pa(a)}·${pa(k)} − ${pa(b)}·${pa(p.c)} = ${sg(d)}`, `s ${d ? 'tf' : 'to'}`, 'start')
        + K.t(8, 234, d ? 'solo la trivial (0, 0)' : 'una recta entera de soluciones', `s ${d ? 'tf' : 'to'}`, 'start') + pts);
    },
    lee: (v, p) => `$\\det = ${p.f1[0]} \\cdot (${v.k}) - (${p.f1[1]})(${p.c}) = ${det2(p, v.k)}$`,
    aviso: (v, p) => (p.trampa && v.k === p.trampa.k ? p.trampa.dice : `Con k = ${sg(v.k)} las rectas solo se cruzan en el origen: la única solución es la trivial. ${p.mira}`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------ una combinación no trivial que da cero: c₁v₁ + c₂v₂ + v₃ = 0
  // Se estiran v₁ y v₂ (manijas sobre sus rectas). Al comprobar, las flechas se encadenan punta con cola y se ve dónde acaban.
  //   v { a, b }   params { v: [v₁, v₂, v₃], c: [c₁, c₂] (la buena), c0, r (alcance de las manijas), mira, cero, ok }
  const PC = LK.plano({ x0: -7, x1: 7, y0: -6, y1: 6 }, 170, 116, 17);
  const proyecta = (x, y, w) => ((x - PC.ox) / PC.u * w[0] + (PC.oy - y) / PC.u * w[1]) / (w[0] * w[0] + w[1] * w[1]);
  const fin = (v, p) => [0, 1].map(i => v.a * p.v[0][i] + v.b * p.v[1][i] + p.v[2][i]);
  XG.figura('ls-x-cadena-cero', {
    ini: p => ({ a: p.c0[0], b: p.c0[1] }),
    manijas: p => [
      { k: 'a', min: -p.r, max: p.r, paso: 1, rot: () => 'c₁', en: v => [PC.X(v.a * p.v[0][0]), PC.Y(v.a * p.v[0][1])], de: (x, y) => proyecta(x, y, p.v[0]) },
      { k: 'b', min: -p.r, max: p.r, paso: 1, rot: () => 'c₂', en: v => [PC.X(v.b * p.v[1][0]), PC.Y(v.b * p.v[1][1])], de: (x, y) => proyecta(x, y, p.v[1]) }],
    ok: (v, p) => fin(v, p).every(x => x === 0),
    sol: p => ({ a: p.c[0], b: p.c[1] }),
    texto: p => `$${p.c[0]}\\mathbf{v}_1 + (${p.c[1]})\\mathbf{v}_2 + \\mathbf{v}_3 = \\mathbf{0}$`,
    alto: () => 232, pie: 'Estira o voltea v₁ y v₂ arrastrando sus puntas.',
    dib(v, K, p, f) {
      const [v1, v2, v3] = p.v, a = Math.round(v.a), b = Math.round(v.b), A = [a * v1[0], a * v1[1]], B = [b * v2[0], b * v2[1]], O = [0, 0];
      let h = LK.rejilla(K, PC, { sin: true })
        + `<g opacity="0.5">${fl(K, PC, O, v1, 'lm', 'v₁')}${fl(K, PC, O, v2, 'lm', 'v₂')}</g>` + fl(K, PC, O, v3, 'lf', 'v₃')
        + K.t(8, 18, `c₁ = ${sg(a)}   c₂ = ${sg(b)}`, 's tm', 'start') + K.t(332, 18, 'c₁v₁ + c₂v₂ + v₃ = 0 ?', 's tm', 'end');
      const g = Math.min(1, f * 1.5);
      // Mientras se responde, c₁v₁ y c₂v₂ salen del origen; al comprobar, c₂v₂ se corre a la punta de c₁v₁ y luego entra v₃.
      const B0 = [A[0] * g, A[1] * g], B1 = [B0[0] + B[0], B0[1] + B[1]];
      h += (a ? fl(K, PC, O, A, 'la gr', 'c₁v₁') : '') + (b ? fl(K, PC, B0, B1, 'lg gr', g > 0.9 ? '' : 'c₂v₂') : '');
      if (f > 0.01) {
        const e = fin(v, p), q = Math.max(0, Math.min(1, f * 2.5 - 1.4)), C = [A[0] + B[0], A[1] + B[1]];
        h += K.f(q, fl(K, PC, C, [C[0] + v3[0], C[1] + v3[1]], 'lf gr') + K.c(PC.X(e[0]), PC.Y(e[1]), 6, e[0] || e[1] ? 'fF' : 'fO')
          + K.t(332, 222, e[0] || e[1] ? `termina en ${vtx(e)}, no en 0` : 'vuelve al origen: dependientes', `s ${e[0] || e[1] ? 'tf' : 'to'}`, 'end'));
      }
      return h + K.c(PC.X(0), PC.Y(0), 4, 'fk');
    },
    lee: (v, p) => { const e = fin(v, p); return `$${v.a}\\mathbf{v}_1 + (${v.b})\\mathbf{v}_2 + \\mathbf{v}_3 = (${e[0]}, ${e[1]})$`; },
    aviso: (v, p) => { const e = fin(v, p); return !v.a && !v.b ? p.cero : `La cadena termina en ${vtx(e)}, no en el origen. ${p.mira}`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------ tres vectores de ℝ³: el tercero en el plano de los otros dos
  // u y v generan un plano por el origen; w tiene una entrada k que se elige. Dependientes ⇔ det[u v w] = 0 ⇔ w está en el plano.
  //   v { k }   params { u, v, w: [.., null, ..] (null = k), k0, min, max, mira, ok }
  const C3 = LK.p3({ cx: 112, cy: 172, u: 20, az: 32, el: 20 });
  const wDe = (p, k) => p.w.map(x => (x == null ? k : x));
  const kW = p => { const d0= LK.det([p.u, p.v, wDe(p, 0)]), d1 = LK.det([p.u, p.v, wDe(p, 1)]); return num(F.div(F.neg(d0), F.sub(d1, d0))); };
  XG.figura('ls-x-tercer-vector', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: p.min, max: p.max, paso: 1, et: 'k, la entrada de w que falta' }],
    ok: (v, p) => LK.F.cero(LK.det([p.u, p.v, wDe(p, v.k)])),
    sol: p => ({ k: kW(p) }),
    texto: p => `$k = ${kW(p)}$`,
    alto: () => 280, pie: 'Mueve k: la flecha w cambia; u y v generan el plano.',
    dib(v, K, p, f) {
      const k = Math.round(v.k), w = wDe(p, k), d = LK.det([p.u, p.v, w]), O = [0, 0, 0];
      let h = LK.ejes3(K, C3, 5) + LK.plano3(K, C3, p.u, p.v, O, 'fh', 1.5)
        + LK.flecha3(K, C3, O, p.u, 'la gr', 'u') + LK.flecha3(K, C3, O, p.v, 'lg gr', 'v') + LK.flecha3(K, C3, O, w, 'lf gr', 'w')
        + LK.mat(K, 236, 30, LK.T([p.u, p.v, w]), { cls: (i, j) => (j === 2 && p.w[i] == null ? 'tf' : '') })
        + ['u', 'v', 'w'].map((x, j, _, cw = (LK.matW(LK.T([p.u, p.v, w])) - 14) / 3) => K.t(243 + j * cw + cw / 2, 22, x, 's tm')).join('');
      // Al comprobar: la combinación de u y v más cercana en la vertical (la sombra de w en el plano) y el determinante.
      const M = [[p.u[0], p.v[0]], [p.u[1], p.v[1]]], c = LK.inv(M);
      if (c) {
        const ab = LK.num(LK.av(c, [w[0], w[1]])), base = [0, 1, 2].map(i => ab[0] * p.u[i] + ab[1] * p.v[i]);
        const P1 = C3.P(w), P2 = C3.P(base);
        h += K.f(f, K.l(P1[0], P1[1], P2[0], P2[1], 'lm d') + K.c(P2[0], P2[1], 3.5, LK.F.cero(d) ? 'fO' : 'fM'));
      }
      return h + K.f(f, K.t(236, 128, `det = ${LK.ftxt(d)}`, `s ${LK.F.cero(d) ? 'to' : 'tf'}`, 'start')
        + K.t(236, 148, LK.F.cero(d) ? 'w está en el plano' : 'w fuera del plano', `s ${LK.F.cero(d) ? 'to' : 'tf'}`, 'start')
        + K.t(236, 166, LK.F.cero(d) ? 'dependientes' : 'independientes', `s ${LK.F.cero(d) ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$\\det[\\mathbf{u}\\;\\mathbf{v}\\;\\mathbf{w}] = ${LK.ftex(LK.det([p.u, p.v, wDe(p, v.k)]))}$`,
    aviso: (v, p) => `Con k = ${sg(v.k)} el determinante no es cero: w se sale del plano de u y v y los tres son independientes. ${p.mira}`,
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------- forma paramétrica de las soluciones de un homogéneo escalonado
  // La reducida R (2×4) de un sistema Ax = 0 con x₃ = s y x₄ = t libres. Se arrastran las entradas de los dos vectores.
  //   params { R, metas: [s₁, s₂, t₁, t₂], fichas, mira: [por hueco], trampas, ok }
  const XS = [150, 270], YF = [124, 158, 192, 226];
  XG.rotula('ls-x-forma-parametrica', {
    slots: () => [[0, 0], [0, 1], [1, 0], [1, 1]].map(([c, r]) => ({ x: XS[c], y: YF[r], w: 56, h: 30 })),
    fichas: p => p.fichas, metas: p => p.metas,
    texto: p => `$\\mathbf{x} = s(${p.metas[0]}, ${p.metas[1]}, 1, 0) + t(${p.metas[2]}, ${p.metas[3]}, 0, 1)$`.replace(/−/g, '-'),
    alto: () => 250,
    fondo(K, p, f) {
      let h = LK.mat(K, 34, 8, p.R.map(r => [...r, 0]), { aug: 4, col: j => (j < 2 ? 'fh' : ''), et: '' })
        + K.t(204, 30, 'pivotes: x₁, x₂', 's ta', 'start') + K.t(204, 50, 'libres: x₃ = s, x₄ = t', 's tg', 'start')
        + K.t(24, YF[1] + 22, 'x =', 'ta', 'start') + K.t(96, YF[1] + 22, 's', 'tg') + K.t(216, YF[1] + 22, '+   t', 'tg');
      const br = (x0, x1) => K.pl([[x0 + 6, 104], [x0, 104], [x0, 246], [x0 + 6, 246]], 'lk-cb') + K.pl([[x1 - 6, 104], [x1, 104], [x1, 246], [x1 - 6, 246]], 'lk-cb');
      h += br(XS[0] - 36, XS[0] + 36) + br(XS[1] - 36, XS[1] + 36);
      h += K.t(XS[0], YF[2] + 5, '1') + K.t(XS[0], YF[3] + 5, '0') + K.t(XS[1], YF[2] + 5, '0') + K.t(XS[1], YF[3] + 5, '1');
      // Al comprobar: R por cada vector de la solución da el vector cero (con las entradas buenas).
      const n = s => Number(String(s).replace('−', '-')), vs = [[n(p.metas[0]), n(p.metas[1]), 1, 0], [n(p.metas[2]), n(p.metas[3]), 0, 1]];
      const z = vs.map(w => LK.av(p.R, w).every(LK.F.cero));
      return h + K.f(f, K.t(204, 72, `R·vₛ = 0 ${z[0] ? '✓' : '✗'}`, 's to', 'start') + K.t(204, 90, `R·vₜ = 0 ${z[1] ? '✓' : '✗'}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------- solución general = particular + homogénea: correr la recta del núcleo
  // Sistema A x = b con A de rango 1 (2×2). La recta de A x = 0 pasa por el origen; se arrastra P y la recta P + t·d lo sigue.
  //   v { x, y }   params { A, b, ini, sol, mira, cero, ok }
  const PT = LK.plano({ x0: -6, x1: 6, y0: -4, y1: 4 }, 170, 126, 22);
  const AP = (p, v) => p.A.map(r => r[0] * v.x + r[1] * v.y);
  XG.figura('ls-x-traslada-nucleo', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-6, -4], max: [6, 4], paso: 1, rot: () => 'P', en: v => [PT.X(v.x), PT.Y(v.y)], de: (x, y) => [(x - PT.ox) / PT.u, (PT.oy - y) / PT.u] }],
    ok: (v, p) => AP(p, v).every((r, i) => r === p.b[i]),
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$P = (${p.sol.join(', ')})$, o cualquier punto de $${eq(p.A[0], p.b[0]).replace(/−/g, '-')}$`,
    alto: () => 238, pie: 'Arrastra P: la recta del núcleo se corre con él.',
    dib(v, K, p, f) {
      const [a, b] = p.A[0], r = AP(p, v), ok = r.every((x, i) => x === p.b[i]);
      let h = LK.rejilla(K, PT, { cada: 2 }) + recta(K, PT, a, b, 0, 'lm gr d') + K.t(8, 18, `${eq(p.A[0], p.b[0])},  ${eq(p.A[1], p.b[1])}`, 's ta', 'start')
        + K.t(PT.X(-6) + 4, PT.Y(-4) - 6, 'Ax = 0', 's tm', 'start');
      h += recta(K, PT, a, b, a * v.x + b * v.y, 'la gr') + LK.flecha(K, PT.X(0), PT.Y(0), PT.X(v.x), PT.Y(v.y), 'lg', '');
      return h + K.f(f, recta(K, PT, a, b, p.b[0], 'lo gr') + K.t(332, 18, `A·P = (${r.map(sg).join(', ')}) ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end')
        + K.t(332, 232, ok ? 'todas las soluciones: P + t·d' : 'esa recta no resuelve Ax = b', `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$A\\mathbf{P} = (${AP(p, v).join(', ')})$; se busca $(${p.b.join(', ')})$`,
    aviso: (v, p) => (AP(p, v).every(x => x === 0) ? p.cero : `A·P da (${AP(p, v).map(sg).join(', ')}), no (${p.b.map(sg).join(', ')}). ${p.mira}`),
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------- dos vectores de ℝ²: dependientes si son paralelos
  // v₁ fija; se arrastra la punta de v₂. Al comprobar se pinta gen{v₁, v₂}: una recta (dependientes) o todo el plano.
  //   v { x, y }   params { v1, ini, sol, mira, ok, cero }
  const PG = LK.plano({ x0: -6, x1: 6, y0: -4, y1: 4 }, 170, 122, 22);
  const cruz = (p, v) => p.v1[0] * v.y - p.v1[1] * v.x;
  XG.figura('ls-x-gen-recta', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-6, -4], max: [6, 4], paso: 1, rot: () => 'v₂', en: v => [PG.X(v.x), PG.Y(v.y)], de: (x, y) => [(x - PG.ox) / PG.u, (PG.oy - y) / PG.u] }],
    ok: (v, p) => cruz(p, v) === 0,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{v}_2$ múltiplo de $\\mathbf{v}_1$, por ejemplo $(${p.sol.join(', ')})$`,
    alto: () => 232, pie: 'Arrastra la punta de v₂.',
    dib(v, K, p, f) {
      const d = cruz(p, v), O = [0, 0];
      let h = K.f(f * (d ? 1 : 0), K.r(PG.X(-6), PG.Y(4), 12 * PG.u, 8 * PG.u, 'fh', 0)) + LK.rejilla(K, PG, { cada: 2 })
        + K.f(f * (d ? 0 : 1), recta(K, PG, p.v1[1], -p.v1[0], 0, 'lo gr'))
        + fl(K, PG, O, p.v1, 'la gr', 'v₁') + (v.x || v.y ? fl(K, PG, O, [v.x, v.y], 'lg gr', 'v₂') : '') + K.c(PG.X(0), PG.Y(0), 4, 'fk');
      return h + K.f(f, K.t(8, 18, `det[v₁ v₂] = ${sg(d)}`, `s ${d ? 'tf' : 'to'}`, 'start')
        + K.t(332, 18, d ? 'gen{v₁, v₂} = ℝ²: independientes' : 'gen{v₁, v₂} es una recta', `s ${d ? 'tf' : 'to'}`, 'end'));
    },
    lee: (v, p) => `$\\det[\\mathbf{v}_1\\;\\mathbf{v}_2] = ${p.v1[0]} \\cdot (${v.y}) - (${p.v1[1]})(${v.x}) = ${cruz(p, v)}$`,
    aviso: (v, p) => `Con v₂ = (${sg(v.x)}, ${sg(v.y)}) el determinante vale ${sg(cruz(p, v))}: los dos apuntan a direcciones distintas y generan todo el plano. ${p.mira}`,
    bien: (v, p) => (!v.x && !v.y ? p.cero : p.ok),
  });

  // ------------------------------------------------------- en movimiento: el dron que vuelve a su base
  // El dron hace c₁v₁ y luego c₂v₂; se fija cuántas veces hace v₃ para volver al origen (una relación de dependencia).
  //   tiro { q, v: [v₁, v₂, v₃], c: [c₁, c₂], r }
  const PD = LK.plano({ x0: -7, x1: 7, y0: -5, y1: 5 }, 170, 92, 16);
  const ruta = (t, n) => { const a = [t.c[0] * t.v[0][0], t.c[0] * t.v[0][1]], b = [a[0] + t.c[1] * t.v[1][0], a[1] + t.c[1] * t.v[1][1]]; return [[0, 0], a, b, [b[0] + n * t.v[2][0], b[1] + n * t.v[2][1]]]; };
  XG.tiros('ls-x-dron-regresa', {
    perilla: () => ({ et: 'c₃: veces que hace v₃', min: 0, max: 6, cara: v => v, lee: v => `c₃ = ${v}` }),
    meta: t => t.r, alto: 190, ms: 1800, pie: 'Fija c₃ y suelta: el dron hace el recorrido.',
    dib(t, v, K, p, f) {
      const R = ruta(t, v ?? 0), O = [0, 0];
      let h = LK.rejilla(K, PD, { sin: true }) + K.r(PD.X(0) - 7, PD.Y(0) - 7, 14, 14, 'fc', 3) + K.t(PD.X(0) - 10, PD.Y(0) + 4, 'base', 's tm', 'end')
        + [0, 1, 2].map(i => K.t(8, 18 + i * 16, `v${'₁₂₃'[i]} = (${t.v[i].map(sg).join(', ')})`, `s ${['ta', 'tg', 'tf'][i]}`, 'start')).join('');
      // El plan: los dos primeros tramos punteados.
      const cv = (c, s) => `${c === 1 ? '' : c}${s}`;
      h += fl(K, PD, R[0], R[1], 'lm d', cv(t.c[0], 'v₁')) + fl(K, PD, R[1], R[2], 'lm d', cv(t.c[1], 'v₂'));
      if (v == null) return h + K.c(PD.X(0), PD.Y(0), 5, 'fA');
      const seg = [[R[0], R[1], 'la'], [R[1], R[2], 'lg'], [R[2], R[3], 'lf']];
      let pos = R[0];
      seg.forEach(([a, b, c], i) => {
        const g = Math.max(0, Math.min(1, f * 3 - i));
        if (g <= 0) return;
        const q = [a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g];
        if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 0) h += fl(K, PD, a, q, `${c} gr`); pos = q;
      });
      const e = R[3], llega = !e[0] && !e[1];
      h += K.c(PD.X(pos[0]), PD.Y(pos[1]), 6, f >= 1 ? (llega ? 'fO' : 'fF') : 'fA');
      return h + K.f(f * 3 - 2, K.t(332, 182, llega ? 'volvió a la base' : `terminó en (${e.map(sg).join(', ')})`, `s ${llega ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const e = ruta(t, v)[3]; return v === 0 ? `Sin v₃ el dron se queda en (${e.map(sg).join(', ')}).` : `Con c₃ = ${v} el dron termina en (${e.map(sg).join(', ')}), no en la base.`; },
    cuenta: t => `$${t.c[0]}\\mathbf{v}_1 + ${t.c[1]}\\mathbf{v}_2 + ${t.r}\\mathbf{v}_3 = \\mathbf{0}$`,
  });
})();
