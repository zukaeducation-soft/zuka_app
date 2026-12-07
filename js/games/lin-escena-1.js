// Álgebra Lineal · juegos de la lección lin-1 «Vectores y combinaciones lineales» (spec 2026-12-07-curso-algebra-lineal).
// Un vector es una flecha y una lista: se suma punta con cola, se estira con un escalar, se resta «punta menos cola», y con dos
// vectores se arma una rejilla oblicua que llega (o no) a un punto. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros)
// dibujados con el kit LK (js/games/lin-kit.js) y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const sg = LK.menos;
  const tup = v => `(${v.map(x => LK.ftxt(x)).join(', ')})`;
  const tupT = v => `(${v.map(x => LK.ftex(x)).join(', ')})`;
  const fl = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  const suma = (a, b) => a.map((x, i) => x + b[i]);
  const esc = (c, a) => a.map(x => c * x);
  const igual = (a, b) => a.every((x, i) => x === b[i]);
  const marca = (K, P, q, et, cls = 'fk') => K.c(P.X(q[0]), P.Y(q[1]), 5, cls) + (et ? K.t(P.X(q[0]) + 8, P.Y(q[1]) - 8, et, 's', 'start') : '');

  // ------------------------------------------------------------------ suma punta con cola: adonde termina el viaje
  // Se arrastra un punto al final del recorrido u y luego v.  v { x, y }   params { u, v, ini, ok }
  const PA = LK.plano({ x0: -7, x1: 7, y0: -5, y1: 5 }, 170, 126, 20);
  const gr = { k: ['x', 'y'], min: [-7, -5], max: [7, 5], paso: 1, en: v => [PA.X(v.x), PA.Y(v.y)], de: (x, y) => [(x - PA.ox) / PA.u, (PA.oy - y) / PA.u] };
  XG.figura('lv-punta-cola', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [gr],
    ok: (v, p) => igual([v.x, v.y], suma(p.u, p.v)),
    sol: p => { const s = suma(p.u, p.v); return { x: s[0], y: s[1] }; },
    texto: p => `$\\mathbf{u} + \\mathbf{v} = ${tupT(suma(p.u, p.v))}$`,
    alto: () => 252, pie: 'Arrastra el punto adonde termina el viaje.',
    dib(v, K, p, f) {
      const s = suma(p.u, p.v), t = esc(Math.min(1, f * 1.6), p.u);
      let h = LK.rejilla(K, PA) + fl(K, PA, [0, 0], p.u, 'la gr', 'u') + fl(K, PA, [0, 0], p.v, 'lg', 'v');
      h += K.l(PA.X(0), PA.Y(0), PA.X(v.x), PA.Y(v.y), 'lm d');
      return h + K.f(f, fl(K, PA, t, suma(t, p.v), 'lg gr d')
        + K.f(f * 2 - 1, fl(K, PA, [0, 0], s, 'lo gr', 'u + v', { lado: -1 }) + K.l(PA.X(p.v[0]), PA.Y(p.v[1]), PA.X(s[0]), PA.Y(s[1]), 'lm d')
          + K.t(8, 244, `u + v = ${tup(s)}`, 'to', 'start') + K.t(332, 244, `tu punto ${tup([v.x, v.y])} ${igual([v.x, v.y], s) ? '✓' : '✗'}`, `s ${igual([v.x, v.y], s) ? 'to' : 'tf'}`, 'end')));
    },
    lee: v => `Tu punto: $(${v.x}, ${v.y})$`,
    aviso(v, p) {
      const q = [v.x, v.y];
      if (igual(q, p.u.map((x, i) => x - p.v[i]))) return 'Ese punto es u − v: recorriste v al revés. Para sumar, v sale de la punta de u en su mismo sentido.';
      if (igual(q, p.v.map((x, i) => x - p.u[i]))) return 'Ese punto es v − u: recorriste u al revés. Los dos tramos van en su propio sentido.';
      if (igual(q, p.u) || igual(q, p.v)) return 'Te quedaste en la punta de un solo vector: falta recorrer el otro tramo.';
      return `Tu punto ${tup(q)} no es el final del viaje: pon la cola de v en la punta de u y sigue la flecha.`;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------------- un escalar estira y voltea: c·v hasta la pared
  // Se estira (o voltea) c·v a lo largo de su recta hasta que la punta toque la pared x = pared.  v { c }
  //   params { v, c: [n, d] (la respuesta), pared, ini, ok }
  const PB = LK.plano({ x0: -7, x1: 7, y0: -4, y1: 4 }, 170, 110, 20);
  const cq = v => LK.F(v.c);
  XG.figura('lv-estira-escalar', {
    ini: p => ({ c: p.ini }),
    manijas: p => [{ k: 'c', min: -3, max: 3, paso: 0.5, rot: v => LK.ftxt(cq(v)), en: v => [PB.X(v.c * p.v[0]), PB.Y(v.c * p.v[1])],
      de: (x, y) => ((x - PB.ox) / PB.u * p.v[0] + (PB.oy - y) / PB.u * p.v[1]) / (p.v[0] ** 2 + p.v[1] ** 2) }],
    ok: (v, p) => LK.F.eq(cq(v), LK.F(p.c[0], p.c[1])),
    sol: p => ({ c: p.c[0] / p.c[1] }),
    texto: p => { const c = LK.F(p.c[0], p.c[1]); return `$c = ${LK.ftex(c)}$: $c\\mathbf{v} = ${tupT(p.v.map(x => LK.F.mul(c, x)))}$`; },
    alto: () => 222, pie: 'Arrastra la punta: la flecha solo se estira o se voltea.',
    dib(v, K, p, f) {
      const c = cq(v), w = p.v.map(x => LK.F.mul(c, x)), wn = w.map(LK.F.val), ok = LK.F.eq(c, LK.F(p.c[0], p.c[1]));
      let h = LK.rejilla(K, PB) + K.l(PB.X(-3.5 * p.v[0]), PB.Y(-3.5 * p.v[1]), PB.X(3.5 * p.v[0]), PB.Y(3.5 * p.v[1]), 'lm d')
        + K.l(PB.X(p.pared), PB.Y(-4), PB.X(p.pared), PB.Y(4), 'lf gr') + K.t(PB.X(p.pared) + (p.pared < 0 ? -6 : 6), 16, `pared x = ${sg(p.pared)}`, 's tf', p.pared < 0 ? 'end' : 'start')
        + fl(K, PB, [0, 0], wn, 'la gr', 'c·v', { lado: -1 }) + fl(K, PB, [0, 0], p.v, 'lg gr', 'v');
      return h + K.f(f, K.t(332, 214, `c = ${LK.ftxt(c)}: c·v = ${tup(w)} ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const c = cq(v); return `$c = ${LK.ftex(c)}$: $c\\mathbf{v} = ${tupT(p.v.map(x => LK.F.mul(c, x)))}$`; },
    aviso(v, p) {
      const c = cq(v), x = LK.F.mul(c, p.v[0]);
      if (c.n === 0) return 'Con c = 0 la flecha se encoge hasta el origen: el vector cero no llega a ninguna pared.';
      if (LK.F.eq(c, LK.F(-p.c[0], p.c[1]))) return `Con c = ${LK.ftxt(c)} la flecha apunta hacia el otro lado: la pared queda detrás. Voltéala con un c del signo contrario.`;
      return `Con c = ${LK.ftxt(c)} la punta queda en x = ${LK.ftxt(x)}, y la pared está en x = ${sg(p.pared)}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ resta: el vector que lleva de B a A es a − b
  // Se arrastra la punta de w (desde el origen) hasta que, puesto en B, termine en A.  v { x, y }   params { a, b, ini, ok }
  XG.figura('lv-resta-dirige', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [gr],
    ok: (v, p) => igual([v.x, v.y], p.a.map((x, i) => x - p.b[i])),
    sol: p => ({ x: p.a[0] - p.b[0], y: p.a[1] - p.b[1] }),
    texto: p => `$\\mathbf{w} = \\mathbf{a} - \\mathbf{b} = ${tupT(p.a.map((x, i) => x - p.b[i]))}$`,
    alto: () => 252, pie: 'Arrastra la punta de w; su cola se queda en el origen.',
    dib(v, K, p, f) {
      const w = [v.x, v.y], llega = suma(p.b, w), ok = igual(llega, p.a);
      let h = LK.rejilla(K, PA) + fl(K, PA, [0, 0], p.a, 'lg', 'a') + fl(K, PA, [0, 0], p.b, 'lg', 'b')
        + marca(K, PA, p.a, 'A') + marca(K, PA, p.b, 'B') + fl(K, PA, [0, 0], w, 'la gr', 'w');
      const t = Math.min(1, f * 1.5), o = esc(t, p.b);
      return h + K.f(f, fl(K, PA, o, suma(o, w), 'la gr d') + K.f(f * 2 - 1, K.t(332, 16, `b + w = ${tup(llega)} ${ok ? '✓ llega a A' : '✗ no es A'}`, `s ${ok ? 'to' : 'tf'}`, 'end')));
    },
    lee: v => `$\\mathbf{w} = (${v.x}, ${v.y})$`,
    aviso(v, p) {
      const w = [v.x, v.y];
      if (igual(w, p.b.map((x, i) => x - p.a[i]))) return 'Ese vector va de A a B, al revés. El que sale de B y llega a A es «punta menos cola»: a − b.';
      if (igual(w, suma(p.a, p.b))) return 'Sumaste a y b. El desplazamiento de B a A no es una suma: es lo que le falta a b para llegar a a.';
      return 'Pon tu w con la cola en B (mira la copia punteada al comprobar): su punta todavía no cae en A.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------------- vectores paralelos: ¿qué múltiplo de u es?
  // Tres vectores w; a cada uno se le arrastra el escalar k con w = k·u, o «ninguno» si no es paralelo.
  //   params { u, ws: [w, w, w], metas, fichas, mira: [aviso por w], trampas: { 'i:ficha': aviso }, ok }
  const CX = [92, 178, 264];
  const razon = (u, w) => { const k = u.map((x, i) => LK.F(w[i], x)); return k.every(q => LK.F.eq(q, k[0])) ? k[0] : null; };
  XG.rotula('lv-familia-paralela', {
    slots: () => CX.map(x => ({ x: x + 20, y: 148, w: 74, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 214,
    texto: p => p.ws.map((w, i) => `$\\mathbf{w}_${i + 1}$: ${razon(p.u, w) ? `$${LK.ftex(razon(p.u, w))}\\,\\mathbf{u}$` : 'no es paralelo'}`).join('; '),
    fondo(K, p, f) {
      let h = K.t(34, 20, 'u', 'tg') + LK.vec(K, 14, 28, p.u);
      p.ws.forEach((w, i) => {
        h += K.t(CX[i] + 20, 20, `w${'₁₂₃'[i]}`, 'ta') + LK.vec(K, CX[i], 28, w) + K.t(CX[i] + 20, 122, 'w = k·u, k:', 's tm');
        const k = razon(p.u, w);
        h += K.f(f, k ? K.t(CX[i] + 20, 190, `w = ${LK.ftxt(k)}·u`, 's to') : K.t(CX[i] + 20, 186, 'razones', 's tf') + K.t(CX[i] + 20, 202, 'distintas', 's tf'));
      });
      return h + K.l(64, 28, 64, 104, 'ls');
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k]?.[0] !== m); return p.trampas?.[`${i}:${q[i]?.[0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- combinación lineal: la rejilla oblicua de v₁ y v₂
  // Se arrastra el punto c₁v₁ + c₂v₂ por los nudos de la rejilla oblicua hasta llegar a b.  v { c1, c2 }
  //   params { v1, v2, b, n (rango de los coeficientes, 3), ini: [c1, c2], ok }
  const PO = p => {
    const n = p.n || 3, mx = n * (Math.abs(p.v1[0]) + Math.abs(p.v2[0])), my = n * (Math.abs(p.v1[1]) + Math.abs(p.v2[1]));
    const u = Math.min(16, Math.floor(150 / mx), Math.floor(104 / my)), X = Math.floor(158 / u), Y = Math.floor(112 / u);
    return LK.plano({ x0: -X, x1: X, y0: -Y, y1: Y }, 170, 126, u);
  };
  const comb = (p, c1, c2) => [c1 * p.v1[0] + c2 * p.v2[0], c1 * p.v1[1] + c2 * p.v2[1]];
  XG.figura('lv-rejilla-oblicua', {
    ini: p => ({ c1: p.ini[0], c2: p.ini[1] }),
    manijas: p => {
      const P = PO(p), n = p.n || 3, D = p.v1[0] * p.v2[1] - p.v2[0] * p.v1[1];
      return [{ k: ['c1', 'c2'], min: [-n, -n], max: [n, n], paso: 1, en: v => { const q = comb(p, v.c1, v.c2); return [P.X(q[0]), P.Y(q[1])]; },
        de: (x, y) => { const X = (x - P.ox) / P.u, Y = (P.oy - y) / P.u; return [(X * p.v2[1] - p.v2[0] * Y) / D, (p.v1[0] * Y - X * p.v1[1]) / D]; } }];
    },
    ok: (v, p) => igual(comb(p, v.c1, v.c2), p.b),
    sol: p => { const D = p.v1[0] * p.v2[1] - p.v2[0] * p.v1[1]; return { c1: (p.b[0] * p.v2[1] - p.v2[0] * p.b[1]) / D, c2: (p.v1[0] * p.b[1] - p.b[0] * p.v1[1]) / D }; },
    texto: p => { const s = GAMES['lv-rejilla-oblicua'].solve(p); return `$${s.c1}\\,\\mathbf{v}_1 + ${s.c2 < 0 ? `(${s.c2})` : s.c2}\\,\\mathbf{v}_2 = ${tupT(p.b)}$`; },
    alto: () => 252, pie: 'Arrastra el punto por los nudos de la rejilla inclinada.',
    dib(v, K, p, f) {
      const P = PO(p), n = (p.n || 3) + 1, q1 = esc(v.c1, p.v1), q = comb(p, v.c1, v.c2), ok = igual(q, p.b);
      let h = LK.rejilla(K, P, { cada: P.u < 14 ? 4 : 2 }) + '<g opacity="0.4">';
      for (let k = -n; k <= n; k++) {
        const a = comb(p, k, -n), b = comb(p, k, n), c = comb(p, -n, k), d = comb(p, n, k);
        h += K.l(P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), 'lg') + K.l(P.X(c[0]), P.Y(c[1]), P.X(d[0]), P.Y(d[1]), 'lo');
      }
      h += '</g>' + fl(K, P, [0, 0], p.v1, 'lg gr', 'v₁') + fl(K, P, [0, 0], p.v2, 'lo gr', 'v₂');
      h += fl(K, P, [0, 0], q1, 'lg d') + fl(K, P, q1, q, 'lo d') + K.t(8, 16, `${sg(v.c1)}·v₁ + ${sg(v.c2)}·v₂`, 's tm', 'start');
      return h + K.f(f, marca(K, P, p.b, 'b', 'fF') + K.t(332, 16, `= ${tup(q)} ${ok ? '✓' : `✗ (b = ${tup(p.b)})`}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${v.c1}\\,\\mathbf{v}_1 + (${v.c2})\\,\\mathbf{v}_2 = ${tupT(comb(p, v.c1, v.c2))}$`,
    aviso(v, p) {
      const q = comb(p, v.c1, v.c2), s = GAMES['lv-rejilla-oblicua'].solve(p);
      if (v.c1 === s.c2 && v.c2 === s.c1) return 'Cambiaste los papeles: ese es el número de tramos de v₂ puesto en v₁. Cada coeficiente va con su propio vector.';
      return `Con esos coeficientes llegas a ${tup(q)}, y b = ${tup(p.b)}. Busca en la rejilla inclinada el nudo que cae en b.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ combinación en ℝ³: dos ingredientes, tres nutrientes
  // Dos perillas (porciones de cada ingrediente) llenan tres barras; la combinación tiene que dar el vector b.  v { c1, c2 }
  //   params { v1, v2, b, et: [nombre de cada componente], nom: [ingrediente 1, ingrediente 2], ini: [c1, c2], max, ok }
  const yB = i => 22 + i * 42;
  XG.figura('lv-dieta-barras', {
    ini: p => ({ c1: p.ini[0], c2: p.ini[1] }),
    manijas: p => [{ k: 'c1', min: 0, max: p.max || 6, paso: 1, et: `porciones de ${p.nom[0]}` }, { k: 'c2', min: 0, max: p.max || 6, paso: 1, et: `porciones de ${p.nom[1]}` }],
    ok: (v, p) => p.b.every((x, i) => v.c1 * p.v1[i] + v.c2 * p.v2[i] === x),
    sol: p => { const D = p.v1[0] * p.v2[1] - p.v2[0] * p.v1[1]; return { c1: (p.b[0] * p.v2[1] - p.v2[0] * p.b[1]) / D, c2: (p.v1[0] * p.b[1] - p.b[0] * p.v1[1]) / D }; },
    texto: p => { const s = GAMES['lv-dieta-barras'].solve(p); return `$${s.c1}\\,\\mathbf{v}_1 + ${s.c2}\\,\\mathbf{v}_2 = ${tupT(p.b)}$`; },
    alto: () => 262, ms: 1500,
    dib(v, K, p, f) {
      const M = (p.max || 6) * Math.max(...p.v1.map((x, i) => x + p.v2[i])), s = 236 / M, X0 = 90;
      let h = '';
      for (let k = 0; k <= M; k++) h += K.l(X0 + k * s, 146, X0 + k * s, k % 5 ? 150 : 154, 'lm');
      for (let k = 0; k <= M; k += 5) h += K.t(X0 + k * s, 166, `${k}`, 's tm');
      p.et.forEach((et, i) => {
        const a = v.c1 * p.v1[i], b = v.c2 * p.v2[i], ok = a + b === p.b[i];
        h += K.t(X0 - 8, yB(i) + 15, et, 's', 'end') + K.r(X0, yB(i), M * s, 22, 'fn', 4) + K.r(X0, yB(i), a * s, 22, 'fa', 4) + K.r(X0 + a * s, yB(i), b * s, 22, 'fg', 4);
        h += K.f(f, K.l(X0 + p.b[i] * s, yB(i) - 4, X0 + p.b[i] * s, yB(i) + 26, 'lf gr') + K.t(332, yB(i) + 36, `${v.c1}·${p.v1[i]} + ${v.c2}·${p.v2[i]} = ${a + b} ${ok ? '✓' : `✗ (pide ${p.b[i]})`}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
      });
      return h;
    },
    lee: (v, p) => `$${v.c1}\\,${'\\begin{bmatrix}' + p.v1.join(' \\\\ ') + '\\end{bmatrix}'} + ${v.c2}\\,${'\\begin{bmatrix}' + p.v2.join(' \\\\ ') + '\\end{bmatrix}'} = ${'\\begin{bmatrix}' + p.v1.map((x, i) => v.c1 * x + v.c2 * p.v2[i]).join(' \\\\ ') + '\\end{bmatrix}'}$`,
    aviso(v, p) {
      const mal = p.et.filter((_, i) => v.c1 * p.v1[i] + v.c2 * p.v2[i] !== p.b[i]);
      if (mal.length < 3) return `Cuadra lo demás, pero no ${mal.join(' ni ')}: las tres componentes tienen que cumplirse a la vez.`;
      return 'Ninguna componente da lo pedido todavía: compara cada barra con su número del enunciado.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------ en movimiento: un robot que solo da pasos v₁ y v₂
  // El robot da a pasos v₁ fijos; se elige cuántos pasos v₂ da después y al soltar camina.  tiro { q, v1, v2, a, b, r }
  const PR = LK.plano({ x0: -6, x1: 9, y0: -4, y1: 9 }, 128, 176, 15);
  const robot = (K, x, y) => K.r(x - 8, y - 9, 16, 12, 'fk', 3) + K.c(x - 4, y + 5, 3, 'fn') + K.c(x + 4, y + 5, 3, 'fn') + K.l(x, y - 9, x, y - 14, 'lm') + K.c(x, y - 15, 2, 'fA');
  const bandera = (K, x, y) => K.l(x, y, x, y - 22, 'lm gr') + K.p([[x, y - 22], [x + 14, y - 17], [x, y - 12]], 'fF');
  XG.tiros('lv-robot-pasos', {
    perilla: () => ({ et: 'Pasos de v₂', min: 0, max: 6, cara: v => v, lee: v => `${v} pasos de v₂` }),
    meta: t => t.r, alto: 246, ms: 1800, pie: 'Fija los pasos de v₂ y suelta: el robot camina.',
    dib(t, v, K, p, f) {
      let h = LK.rejilla(K, PR, { sin: true }) + K.t(8, 16, `v₁ = ${tup(t.v1)}   v₂ = ${tup(t.v2)}   primero ${t.a} pasos de v₁`, 's tm', 'start');
      h += bandera(K, PR.X(t.b[0]), PR.Y(t.b[1]));
      if (v == null) return h + robot(K, PR.X(0), PR.Y(0));
      const g1 = Math.min(1, f * 2), g2 = Math.max(0, f * 2 - 1), A = esc(t.a, t.v1);
      for (let k = 0; k < t.a; k++) if (g1 * t.a > k) { const a = esc(k, t.v1), b = esc(Math.min(k + 1, g1 * t.a), t.v1); h += fl(K, PR, a, b, 'lg gr'); }
      for (let k = 0; k < v; k++) if (g2 * v > k) { const a = suma(A, esc(k, t.v2)), b = suma(A, esc(Math.min(k + 1, g2 * v), t.v2)); h += fl(K, PR, a, b, 'lo gr'); }
      const pos = g2 > 0 ? suma(A, esc(g2 * v, t.v2)) : esc(g1 * t.a, t.v1), fin = suma(A, esc(v, t.v2)), ok = v === t.r;
      return h + robot(K, PR.X(pos[0]), PR.Y(pos[1])) + K.f(f * 4 - 3, K.t(332, 242, `llega a ${tup(fin)} ${ok ? '✓' : '✗'}`, `s ${ok ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => `Con ${v} pasos de v₂ el robot llega a ${tup(suma(esc(t.a, t.v1), esc(v, t.v2)))}; la bandera está en ${tup(t.b)}.`,
    cuenta: t => `$${t.a}\\,\\mathbf{v}_1 + ${t.r}\\,\\mathbf{v}_2 = ${tupT(t.b)}$`,
  });
})();
