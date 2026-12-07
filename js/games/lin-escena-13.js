// Álgebra Lineal · juegos de la lección lin-13 «Aplicaciones de las matrices» (spec 2026-12-07-curso-algebra-lineal).
// Grafos y su matriz de adyacencia (la flecha que falta, caminos de dos pasos con A²), cadenas de Markov (columnas que suman 1,
// el reparto del año que viene), el modelo de Leslie (la pirámide de edades), el modelo de Leontief (lo que se gasta adentro) y,
// en movimiento, las bicicletas que se reparten entre dos estaciones. Armazones de figura-kit.js; dibujo con LK y XPK.
(() => {
  const r2 = x => Math.round(x * 100) / 100;
  const dec = d => (d / 10).toFixed(1);                     // décimas enteras → «0.3»
  const tx = M => `\\begin{bmatrix} ${M.map(r => r.join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  const vt = v => `\\begin{bmatrix} ${v.join(' \\\\ ')} \\end{bmatrix}`;
  const SUB = '₀₁₂₃₄₅', sub = n => SUB[n];

  // ------------------------------------------------------------------------------------------------ grafo dirigido
  // Cuatro nodos en cuadro; a_ij = 1 es una flecha que sale de i y llega a j. Si hay ida y vuelta, las dos se separan un poco.
  const nodos = (x0, y0, s) => [[x0, y0], [x0 + s, y0], [x0 + s, y0 + s], [x0, y0 + s]];
  function arco(K, N, i, j, cls, dobla) {
    const [ax, ay] = N[i], [bx, by] = N[j], L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, R = 15;
    const o = dobla ? 5 : 0, nx = -uy * o, ny = ux * o;
    return LK.flecha(K, ax + ux * R + nx, ay + uy * R + ny, bx - ux * R + nx, by - uy * R + ny, cls);
  }
  function grafo(K, N, A, o = {}) {
    let h = '';
    A.forEach((r, i) => r.forEach((a, j) => {
      if (!a || i === j || (o.sin && o.sin[0] === i && o.sin[1] === j)) return;
      h += arco(K, N, i, j, o.cls ? o.cls(i, j) : 'la', A[j][i] === 1);
    }));
    return h + N.map(([x, y], i) => K.c(x, y, 13, o.nodo ? o.nodo(i) : 'fk') + K.t(x, y + 5, `${i + 1}`, 'b')).join('');
  }
  const cuad = A => LK.num(LK.mul(A, A));

  // ----------------------------------------------------------------------------- la flecha que falta en el dibujo
  // A dice dónde hay rutas; al dibujo le falta una. Se arrastra «de» al nodo donde sale y «a» al nodo donde llega.
  //   v { a, b }   params { A (4×4 de ceros y unos, diagonal 0), falta: [i, j] con a_ij = 1, ok }
  const NF = nodos(44, 46, 112);
  const cerca = (x, y) => { let k = 0; NF.forEach(([a, b], i) => { if (Math.hypot(x - a, y - b) < Math.hypot(x - NF[k][0], y - NF[k][1])) k = i; }); return k; };
  XG.figura('lm-flecha-falta', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: () => [
      { k: 'a', min: 0, max: 3, paso: 1, rot: () => 'de', en: v => [NF[v.a][0] - 16, NF[v.a][1] - 18], de: (x, y) => cerca(x + 16, y + 18) },
      { k: 'b', min: 0, max: 3, paso: 1, rot: () => 'a', en: v => [NF[v.b][0] + 16, NF[v.b][1] + 18], de: (x, y) => cerca(x - 16, y - 18) }],
    ok: (v, p) => v.a === p.falta[0] && v.b === p.falta[1],
    sol: p => ({ a: p.falta[0], b: p.falta[1] }),
    texto: p => `falta la flecha de ${p.falta[0] + 1} a ${p.falta[1] + 1}: $a_{${p.falta[0] + 1}${p.falta[1] + 1}} = 1$`,
    alto: () => 200, pie: 'Arrastra «de» al nodo donde sale y «a» al nodo donde llega.',
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), bien = a === p.falta[0] && b === p.falta[1];
      let h = grafo(K, NF, p.A, { sin: p.falta, nodo: i => (i === a ? 'fhg' : i === b ? 'fho' : 'fk') });
      if (a !== b) h += arco(K, NF, a, b, f >= 1 ? (bien ? 'lo' : 'lf') : 'lg d', p.A[b][a] === 1);
      else h += K.c(NF[a][0], NF[a][1] - 22, 9, 'fA');
      h += LK.mat(K, 196, 30, p.A, { w: 30, h: 26, fila: i => (i === a ? 'fhg' : ''), col: j => (j === b ? 'fho' : ''),
        cls: (i, j) => (i === a && j === b ? 'b' : 's tm') }) + K.t(259, 22, 'A', 's tm');
      return h + K.t(196, 156, 'fila = de dónde sale', 's tg', 'start') + K.t(196, 174, 'columna = a dónde llega', 's to', 'start')
        + K.f(f, K.t(332, 194, bien ? 'el 1 ya tiene su flecha' : 'esa no es la que falta', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `de ${v.a + 1} a ${v.b + 1}: $a_{${v.a + 1}${v.b + 1}} = ${p.A[v.a][v.b]}$`,
    aviso(v, p) {
      const [i, j] = p.falta;
      if (v.a === v.b) return 'La diagonal de A es 0: ningún nodo tiene una flecha hacia sí mismo.';
      if (v.a === j && v.b === i) return `Va al revés: el 1 de la fila ${i + 1}, columna ${j + 1} es una flecha que sale de ${i + 1} y llega a ${j + 1}.`;
      if (p.A[v.a][v.b] === 1) return 'Esa flecha ya está en el dibujo: busca un 1 de A que no tenga su flecha.';
      return `En A, la casilla (${v.a + 1}, ${v.b + 1}) es 0: de ${v.a + 1} a ${v.b + 1} no hay ruta.`;
    },
    bien: p => p.ok || 'Cada 1 de la matriz es una flecha: la fila dice de dónde sale y la columna a dónde llega.',
  });

  // ------------------------------------------------------------------- caminos de dos pasos: las casillas de A²
  // La casilla (i, j) de A² cuenta los caminos de i a j que pasan por un nodo intermedio. Se arrastran tres de ellas.
  //   params { A (4×4), pide: [[i, j] × 3], extra, ok }
  const NC = nodos(36, 40, 96);
  const XS = k => 66 + k * 104;
  XG.rotula('lm-cuenta-caminos', {
    slots: p => p.pide.map((_, k) => ({ x: XS(k), y: 222, w: 90, h: 34 })),
    fichas: p => [...p.pide.map(([i, j]) => `${cuad(p.A)[i][j]}`), ...p.extra], metas: p => p.pide.map(([i, j]) => `${cuad(p.A)[i][j]}`),
    texto: p => `$A^2 = ${tx(cuad(p.A))}$`, alto: () => 250,
    fondo(K, p, f) {
      let h = grafo(K, NC, p.A) + LK.mat(K, 206, 30, p.A, { w: 28, h: 22 }) + K.t(265, 22, 'A', 's tm');
      p.pide.forEach(([i, j], k) => { h += K.t(XS(k), 192, `de ${i + 1} a ${j + 1}`, 's ta'); });
      return h + K.t(8, 176, 'caminos de dos pasos:', 's tm', 'start')
        + K.f(f, K.t(332, 248, 'cada camino pasa por un nodo intermedio', 's to', 'end'));
    },
    aviso(q, p) {
      const m = p.pide.map(([i, j]) => `${cuad(p.A)[i][j]}`), k = m.findIndex((x, n) => q[n][0] !== x), [i, j] = p.pide[k], y = q[k][0];
      if (y === `${p.A[i][j]}`) return `Ese es el número de rutas de UN paso de ${i + 1} a ${j + 1} (la casilla de A). Con dos pasos hay que parar en otro nodo.`;
      return `De ${i + 1} a ${j + 1} en dos pasos: cuenta los nodos k con flecha ${i + 1} → k y flecha k → ${j + 1}.`;
    },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- matriz de transición: cada columna suma 1
  // P en décimas, con dos casillas tapadas; cada columna es un estado que reparte toda su gente. Barras apiladas por columna.
  //   v { a, b } en décimas   params { P (décimas enteras), huecos: [[i, j], [i, j]] en columnas distintas, est: [3 nombres], ok }
  const CF = ['fa', 'fg', 'fo'];
  const llena = (p, v) => p.P.map((r, i) => r.map((x, j) => (p.huecos[0][0] === i && p.huecos[0][1] === j ? v.a : p.huecos[1][0] === i && p.huecos[1][1] === j ? v.b : x)));
  XG.figura('lm-columna-completa', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: p => p.huecos.map(([i, j], n) => ({ k: n ? 'b' : 'a', min: 0, max: 10, paso: 1, et: `casilla (${i + 1}, ${j + 1}), en décimas` })),
    ok: (v, p) => llena(p, v)[0].every((_, j) => llena(p, v).reduce((s, r) => s + r[j], 0) === 10),
    sol: p => ({ a: p.P[p.huecos[0][0]][p.huecos[0][1]], b: p.P[p.huecos[1][0]][p.huecos[1][1]] }),
    texto: p => `$P = ${tx(p.P.map(r => r.map(dec)))}$: cada columna suma 1`,
    alto: () => 214, pie: 'Mueve las dos casillas tapadas.',
    dib(v, K, p, f) {
      const M = llena(p, v);
      const hueco = (i, j) => p.huecos.some(([a, b]) => a === i && b === j);
      let h = LK.mat(K, 64, 40, M.map(r => r.map(dec)), { w: 40, h: 26, cls: (i, j) => (hueco(i, j) ? 'ta' : 's tm') });
      p.est.forEach((e, j) => { h += K.t(64 + 7 + j * 40 + 20, 32, e.slice(0, 3), `s ${['ta', 'tg', 'to'][j]}`); });
      p.est.forEach((e, i) => { h += K.t(58, 40 + 4 + i * 26 + 18, e.slice(0, 3), 's tm', 'end'); });
      h += K.t(8, 150, 'columna = de dónde salen', 's tm', 'start') + K.t(8, 168, 'fila = a dónde llegan', 's tm', 'start');
      const B = 196, U = 130, Y1 = B - U;
      h += K.l(214, Y1, 334, Y1, 'lf d') + K.t(334, Y1 - 6, '1', 's tf', 'end');
      M[0].forEach((_, j) => {
        let acc = 0;
        const x = 222 + j * 38;
        M.forEach((r, i) => { const hh = Math.min(r[j], 12 - acc) * U / 10; if (hh > 0) h += K.r(x, B - acc * U / 10 - hh, 26, hh, CF[i], 2); acc += r[j]; });
        h += K.t(x + 13, 210, p.est[j].slice(0, 3), 's tm');
        h += K.f(f, K.t(x + 13, Math.max(14, B - Math.min(acc, 12) * U / 10 - 6), acc === 10 ? '✓' : dec(acc), `s ${acc === 10 ? 'to' : 'tf'}`));
      });
      return h;
    },
    lee: (v, p) => { const M = llena(p, v); return `columnas: $${M[0].map((_, j) => M.reduce((s, r) => s + r[j], 0) / 10).join(',\\ ')}$`; },
    aviso(v, p) {
      const M = llena(p, v), j = M[0].findIndex((_, c) => M.reduce((s, r) => s + r[c], 0) !== 10), s = M.reduce((t, r) => t + r[j], 0);
      if (M.some(r => r.reduce((t, x) => t + x, 0) === 10)) return `Las que suman 1 son las columnas, no las filas: la columna de ${p.est[j]} suma ${dec(s)}.`;
      return `La columna de ${p.est[j]} suma ${dec(s)}: todo lo que sale de ${p.est[j]} tiene que repartirse completo, y eso es 1.`;
    },
    bien: p => p.ok || 'Cada columna reparte a toda la gente de un estado: sus fracciones suman 1.',
  });

  // ---------------------------------------------------------------------- el reparto del año que viene: P·x
  // Tres ciudades; P (décimas) dice qué fracción de cada una se muda a cada otra. Se arrastra la altura de cada barra de x′.
  //   v { y0, y1, y2 } en miles   params { P (décimas enteras), x: [3], c: [3 nombres], ok }
  const sig = p => p.P.map(r => r.reduce((s, a, j) => s + a * p.x[j], 0) / 10);
  const BF = 196, UF = 7, XF = j => 196 + j * 50;
  XG.figura('lm-flujo-ciudades', {
    ini: p => ({ y0: p.x[0], y1: p.x[1], y2: p.x[2] }),
    manijas: () => [0, 1, 2].map(j => ({ k: `y${j}`, min: 0, max: 20, paso: 1, rot: () => '↕', en: v => [XF(j) + 14, BF - v[`y${j}`] * UF], de: (x, y) => (BF - y) / UF })),
    ok: (v, p) => sig(p).every((y, j) => Math.abs(y - v[`y${j}`]) < 1e-9),
    sol: p => { const s = sig(p); return { y0: s[0], y1: s[1], y2: s[2] }; },
    texto: p => `$P\\mathbf{x} = ${vt(sig(p))}$`,
    alto: () => 214, pie: 'Sube o baja cada barra del año que viene.',
    dib(v, K, p, f) {
      const s = sig(p), y = [v.y0, v.y1, v.y2];
      let h = LK.mat(K, 8, 30, p.P.map(r => r.map(dec)), { w: 34, h: 24 }) + K.t(64, 22, 'P', 's tm')
        + K.t(128, 70, '·', 'b') + LK.vec(K, 136, 30, p.x, { w: 30, h: 24 }) + K.t(157, 22, 'x', 's tm');
      p.c.forEach((c, i) => { h += K.t(8, 136 + i * 18, `${c}: ${p.x[i]} mil hoy`, 's tm', 'start'); });
      h += K.t(8, 196, 'columna j: reparto de j', 's tm', 'start');
      h += K.l(190, BF, 336, BF, 'la');
      y.forEach((yj, j) => {
        const x = XF(j), bien = Math.abs(yj - s[j]) < 1e-9;
        h += K.r(x, BF - yj * UF, 28, Math.max(0.5, yj * UF), ['fa', 'fg', 'fo'][j], 2) + K.t(x + 14, 210, p.c[j].slice(0, 4), 's tm')
          + K.t(x + 14, Math.max(12, BF - yj * UF - 10), `${r2(yj)}`, 's ta');
        h += K.f(f, K.t(x + 34, BF - 4, bien ? '✓' : '✗', `s ${bien ? 'to' : 'tf'}`, 'start'));
      });
      return h + K.t(332, 18, 'el año que viene (miles)', 's tm', 'end');
    },
    lee: (v, p) => `total: $${v.y0} + ${v.y1} + ${v.y2} = ${v.y0 + v.y1 + v.y2}$ mil`,
    aviso(v, p) {
      const s = sig(p), y = [v.y0, v.y1, v.y2], tot = p.x.reduce((a, b) => a + b, 0);
      if (y.every((yj, j) => yj === p.x[j])) return 'Así nadie se habría mudado: cada ciudad recibe de las otras y pierde a quien se va.';
      if (y.reduce((a, b) => a + b, 0) !== tot) return `La gente no aparece ni desaparece: el total tiene que seguir siendo ${tot} mil.`;
      const j = s.findIndex((z, k) => Math.abs(z - y[k]) > 1e-9);
      return `${p.c[j]} recibe de cada ciudad su fracción: la fila ${j + 1} de P por x, casilla por casilla.`;
    },
    bien: p => p.ok || 'Cada ciudad del año que viene es la fila de P por x: lo que se queda más lo que llega.',
  });

  // ------------------------------------------------------------------ la pirámide de edades: el modelo de Leslie
  // Arriba, L y x; abajo, la pirámide de este año y tres lugares para la del año que viene (crías, jóvenes y adultos).
  //   params { L (primera fila: crías por individuo; subdiagonal: fracción que sobrevive), x: [3], g: [3 nombres], ok }
  const lesl = p => p.L.map(r => r2(r.reduce((s, a, j) => s + a * p.x[j], 0)));
  const YL = i => 220 - i * 40;
  XG.rotula('lm-piramide-leslie', {
    slots: () => [0, 1, 2].map(i => ({ x: 286, y: YL(i), w: 78, h: 30 })),
    fichas: p => [...lesl(p).map(String), ...p.extra], metas: p => lesl(p).map(String),
    texto: p => `$L\\mathbf{x} = ${vt(lesl(p))}$`, alto: () => 264,
    fondo(K, p, f) {
      let h = LK.mat(K, 8, 22, p.L.map(r => r.map(String)), { w: 40, h: 22, fila: i => (i === 0 ? 'fhg' : '') }) + K.t(76, 16, 'L', 's tm')
        + K.t(150, 58, '·', 'b') + LK.vec(K, 158, 22, p.x, { w: 32, h: 22 }) + K.t(181, 16, 'x', 's tm');
      h += K.t(332, 30, 'fila 1: crías', 's tg', 'end') + K.t(332, 48, 'abajo: sobreviven', 's tm', 'end') + K.t(332, 66, 'y pasan de grupo', 's tm', 'end');
      const mx = Math.max(...p.x, ...lesl(p));
      p.x.forEach((xi, i) => {
        const w = 56 * xi / mx;
        h += K.r(92 - w, YL(i) - 12, 2 * w, 24, ['fg', 'fa', 'fo'][i], 3) + K.t(92, YL(i) + 5, `${xi}`, 's b')
          + K.t(198, YL(i) + 5, p.g[i], 's tm');
      });
      h += K.t(92, 112, 'este año', 's tm') + K.t(286, 172 - 80, 'el año que viene', 's tm');
      for (let i = 1; i < 3; i++) h += LK.flecha(K, 150, YL(i - 1) - 4, 150, YL(i) + 12, 'lm');
      return h + K.f(f, K.t(8, 256, 'la fila 1 da las crías; los demás avanzan de grupo', 's to', 'start'));
    },
    aviso(q, p) {
      const m = lesl(p).map(String), k = m.findIndex((x, n) => q[n][0] !== x), y = q[k][0];
      if (y === String(p.x[k])) return `Ese es el número de ${p.g[k]} de este año: el año que viene ese grupo se arma con lo que llega.`;
      if (k === 0) return 'Las crías del año que viene son los nacimientos: la fila 1 de L por x suma lo que aporta cada grupo.';
      return `Los ${p.g[k]} del año que viene son los ${p.g[k - 1]} de hoy que sobreviven: ${p.L[k][k - 1]} de ${p.x[k - 1]}.`;
    },
    bien: p => p.ok,
  });

  // -------------------------------------------------------------------- economía de dos sectores (Leontief)
  // Cada sector gasta parte de lo que producen los dos (C·x); lo que sobra (x − Cx) tiene que cubrir la demanda de afuera d.
  //   v { x0, x1 }   params { C (2×2, décimas como números), d: [2], s: [2 nombres], ok }
  const usa = (p, x) => p.C.map(r => r[0] * x[0] + r[1] * x[1]);
  const ecoSol = p => { const D = (1 - p.C[0][0]) * (1 - p.C[1][1]) - p.C[0][1] * p.C[1][0];
    return { x0: r2(((1 - p.C[1][1]) * p.d[0] + p.C[0][1] * p.d[1]) / D), x1: r2((p.C[1][0] * p.d[0] + (1 - p.C[0][0]) * p.d[1]) / D) }; };
  const UE = 2.2, XE = 92, YE = i => 70 + i * 74;
  XG.figura('lm-economia-dos', {
    ini: () => ({ x0: 30, x1: 30 }),
    manijas: p => p.s.map((s, i) => ({ k: `x${i}`, min: 0, max: 100, paso: 5, et: `x${sub(i + 1)}: producción de ${s}` })),
    ok: (v, p) => { const x = [v.x0, v.x1], c = usa(p, x); return c.every((ci, i) => Math.abs(x[i] - ci - p.d[i]) < 1e-9); },
    sol: p => ecoSol(p),
    texto: p => { const s = ecoSol(p); return `$\\mathbf{x} = (I - C)^{-1}\\mathbf{d} = (${s.x0}, ${s.x1})$`; },
    alto: () => 226, pie: 'Mueve la producción de cada sector.',
    dib(v, K, p, f) {
      const x = [v.x0, v.x1], c = usa(p, x);
      let h = LK.mat(K, 8, 14, p.C.map(r => r.map(String)), { w: 34, h: 20 }) + K.t(96, 32, 'C', 's tm') + K.t(332, 18, 'gastado adentro', 's ta', 'end')
        + K.t(332, 34, 'sobra para afuera', 's tg', 'end');
      p.s.forEach((s, i) => {
        const y = YE(i), sobra = x[i] - c[i], bien = Math.abs(sobra - p.d[i]) < 1e-9;
        h += K.t(XE - 6, y + 13, s, 's tm', 'end') + K.r(XE, y, Math.max(0.5, c[i] * UE), 18, 'fa', 2)
          + K.r(XE + c[i] * UE, y, Math.max(0.5, Math.max(0, sobra) * UE), 18, 'fg', 2) + K.t(XE + x[i] * UE + 4, y + 13, `${x[i]}`, 's ta', 'start');
        h += K.t(XE - 6, y + 39, 'pedido', 's tm', 'end') + K.r(XE, y + 26, p.d[i] * UE, 16, 'fo', 2) + K.t(XE + p.d[i] * UE + 4, y + 39, `${p.d[i]}`, 's to', 'start');
        h += K.f(f, K.t(332, y + 39, bien ? '✓' : '✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
      });
      return h + K.t(8, 220, 'lo que sobra de cada sector tiene que igualar su pedido', 's tm', 'start');
    },
    lee: (v, p) => { const x = [v.x0, v.x1], c = usa(p, x); return `sobra: $(${r2(x[0] - c[0])}, ${r2(x[1] - c[1])})$`; },
    aviso(v, p) {
      const x = [v.x0, v.x1], c = usa(p, x);
      if (x[0] === p.d[0] && x[1] === p.d[1]) return 'Si se produce justo lo que pide afuera, no queda nada para lo que gastan los propios sectores.';
      const i = c.findIndex((ci, k) => Math.abs(x[k] - ci - p.d[k]) > 1e-9);
      return `${p.s[i]}: de ${x[i]} se gastan ${r2(c[i])} adentro y sobran ${r2(x[i] - c[i])}; el pedido de afuera es ${p.d[i]}.`;
    },
    bien: p => p.ok || 'Producción menos lo que se gasta adentro es igual a la demanda: (I − C)x = d.',
  });

  // ------------------------------------------------------ en movimiento: las bicicletas entre dos estaciones
  // P (décimas) dice qué fracción de las bicis de cada estación amanece en cada una. Se fija cuántas habrá en A y se suelta.
  //   tiro { q, P (2×2 en décimas), x: [2] }
  const bA = t => (t.P[0][0] * t.x[0] + t.P[0][1] * t.x[1]) / 10;
  const EA = [86, 120], EB = [254, 120];
  XG.tiros('lm-lanza-bicis', {
    perilla: () => ({ et: 'bicis en A mañana', min: 0, max: 20, cara: v => v, lee: v => `A: ${v} bicis` }),
    meta: t => bA(t), alto: 196, ms: 1900, pie: 'Fija cuántas bicis amanecen en A y suelta.',
    dib(t, v, K, p, f) {
      const est = ([x, y], nm, n, cls) => K.r(x - 40, y - 20, 80, 40, cls, 8) + K.t(x, y - 28, nm, 's tm') + K.t(x, y + 6, `${n}`, 'b');
      const P = t.P.map(r => r.map(dec));
      let h = LK.flecha(K, 128, 104, 212, 104, 'lm') + K.t(170, 96, P[1][0], 's tm') + LK.flecha(K, 212, 138, 128, 138, 'lm') + K.t(170, 156, P[0][1], 's tm')
        + K.t(EA[0], 176, `se queda ${P[0][0]}`, 's ta') + K.t(EB[0], 176, `se queda ${P[1][1]}`, 's ta');
      if (v == null) return h + est(EA, 'A', t.x[0], 'fk') + est(EB, 'B', t.x[1], 'fk');
      const a = t.x[0] + (bA(t) - t.x[0]) * f, b = t.x[1] - (bA(t) - t.x[0]) * f, fin = f >= 1, bien = v === bA(t);
      h += est(EA, 'A', Math.round(a), fin ? (bien ? 'fO' : 'fF') : 'fk') + est(EB, 'B', Math.round(b), 'fk');
      for (let k = 0; k < 5; k++) { const s = (f * 5 + k / 5) % 1; h += K.f(fin ? 0 : 1, K.c(128 + 84 * s, 104 - 6, 3, 'fA') + K.c(212 - 84 * s, 138 + 6, 3, 'fG')); }
      return h + K.t(EA[0], 34, `apostaste ${v}`, 's ta') + K.f(fin ? 1 : 0, K.t(332, 190, bien ? 'justo las que amanecen en A' : 'en A amanecen otras', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => `Con ${v} no cuadra: en A amanecen las ${t.P[0][0] / 10} de sus ${t.x[0]} más las ${t.P[0][1] / 10} de las ${t.x[1]} de B.`,
    cuenta: t => `$x_A = ${dec(t.P[0][0])} \\cdot ${t.x[0]} + ${dec(t.P[0][1])} \\cdot ${t.x[1]} = ${bA(t)}$`,
  });
})();
