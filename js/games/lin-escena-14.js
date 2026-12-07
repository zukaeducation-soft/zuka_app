// Álgebra Lineal · juegos de la lección lin-14 «Determinante por cofactores» (spec 2026-12-07-curso-algebra-lineal). El 2 × 2 es
// un área con signo; el 3 × 3 y el 4 × 4 se desarrollan por cofactores (por la fila o columna con más ceros) o con Sarrus; en una
// triangular basta la diagonal. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujados con el kit LK.
(() => {
  const sg = n => LK.menos(n);
  const dv = A => LK.F.val(LK.det(A));
  const menor = (A, i, j) => A.filter((_, r) => r !== i).map(r => r.filter((_, c) => c !== j));
  const cof = (A, i, j) => ((i + j) % 2 ? -1 : 1) * dv(menor(A, i, j));
  const SUB = ['₁', '₂', '₃', '₄'];
  const ij = (i, j) => `${SUB[i]}${SUB[j]}`;
  const par = n => (n < 0 ? `(${sg(n)})` : `${n}`);
  const pt = n => (n < 0 ? `(${n})` : `${n}`);   // para TeX
  const mtex = A => `\\begin{bmatrix} ${A.map(r => r.join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;

  // ------------------------------------------------------------------- 2 × 2: el área con signo del paralelogramo
  // u fijo; se arrastra la punta de v hasta que det[u v] valga meta.  v { vx, vy }
  //   params { u, meta, ini, sol, mira, trampa, ok }
  const PA = LK.plano({ x0: -5, x1: 5, y0: -4, y1: 4 }, 170, 120, 22);
  const d2 = (p, v) => p.u[0] * v.vy - p.u[1] * v.vx;
  XG.figura('ld-area-signo', {
    ini: p => ({ vx: p.ini[0], vy: p.ini[1] }),
    manijas: () => [{ k: ['vx', 'vy'], min: [-5, -4], max: [5, 4], paso: 1, rot: () => 'v', en: v => [PA.X(v.vx), PA.Y(v.vy)], de: (x, y) => [(x - PA.ox) / PA.u, (PA.oy - y) / PA.u] }],
    ok: (v, p) => d2(p, v) === p.meta,
    sol: p => ({ vx: p.sol[0], vy: p.sol[1] }),
    texto: p => `por ejemplo $\\mathbf{v} = (${p.sol[0]}, ${p.sol[1]})$: $\\det = ${p.u[0]} \\cdot ${pt(p.sol[1])} - ${p.u[1]} \\cdot ${pt(p.sol[0])} = ${p.meta}$`,
    alto: () => 240, pie: 'Arrastra la punta de v.',
    dib(v, K, p, f) {
      const [a, b] = p.u, d = d2(p, v), O = [PA.X(0), PA.Y(0)], U = [PA.X(a), PA.Y(b)], V = [PA.X(v.vx), PA.Y(v.vy)], S = [PA.X(a + v.vx), PA.Y(b + v.vy)];
      let h = LK.rejilla(K, PA) + K.p([O, U, S, V], 'fh');
      h += K.f(f, K.p([O, U, S, V], d < 0 ? 'fhg' : d > 0 ? 'fho' : 'fh'));
      h += LK.flecha(K, O[0], O[1], U[0], U[1], 'la', 'u') + (v.vx || v.vy ? LK.flecha(K, O[0], O[1], V[0], V[1], 'lg') : '');
      h += K.t(8, 16, `u = (${sg(a)}, ${sg(b)})`, 's ta', 'start') + K.t(332, 16, `meta: det[u v] = ${sg(p.meta)}`, 's tm', 'end');
      const giro = d > 0 ? 'de u a v se gira contra el reloj: +' : d < 0 ? 'de u a v se gira con el reloj: −' : 'u y v en una recta: área 0';
      return h + K.f(f, K.t(170, 228, `det = ${a}·${par(v.vy)} − ${b}·${par(v.vx)} = ${sg(d)}   (${giro})`, `s ${d === p.meta ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$\\det\\begin{bmatrix} ${p.u[0]} & ${v.vx} \\\\ ${p.u[1]} & ${v.vy} \\end{bmatrix} = ${p.u[0]} \\cdot ${pt(v.vy)} - ${p.u[1]} \\cdot ${pt(v.vx)} = ${d2(p, v)}$`,
    aviso: (v, p) => { const d = d2(p, v); return d === -p.meta ? p.trampa : `${p.mira} Con ese v el determinante vale ${sg(d)}.`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- menor y cofactor: la cruz sobre una entrada
  // Se mueve la cruz (tacha la fila y la columna de una entrada) hasta la entrada cuyo cofactor vale meta.  v { i, j }
  //   params { A (3 × 3), meta, ini: [i, j], mira, trampa, ok }
  const MW = 50, MH = 36, MX = 16, MY = 36;
  const cx = j => MX + 7 + j * MW + MW / 2, cy = i => MY + 4 + i * MH + MH / 2;
  const sol2 = p => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (cof(p.A, i, j) === p.meta) return { i, j }; return null; };
  XG.figura('ld-cruz-menor', {
    ini: p => ({ i: p.ini[0], j: p.ini[1] }),
    manijas: () => [{ k: ['i', 'j'], min: [0, 0], max: [2, 2], paso: 1, rot: () => '✕', en: v => [cx(v.j), cy(v.i)], de: (x, y) => [(y - cy(0)) / MH, (x - cx(0)) / MW] }],
    ok: (v, p) => cof(p.A, v.i, v.j) === p.meta,
    sol: p => sol2(p),
    texto: p => { const s = sol2(p); return `la entrada $a_{${s.i + 1}${s.j + 1}}$: $C_{${s.i + 1}${s.j + 1}} = (-1)^{${s.i + s.j + 2}} M_{${s.i + 1}${s.j + 1}} = ${p.meta}$`; },
    alto: () => 196, pie: 'Arrastra la cruz a una entrada: tacha su fila y su columna.',
    dib(v, K, p, f) {
      const { i, j } = v, M = menor(p.A, i, j), m = dv(M), s = (i + j) % 2 ? -1 : 1, c = s * m;
      let h = K.t(8, 18, `busca la entrada con C = ${sg(p.meta)}`, 's tm', 'start');
      h += LK.mat(K, MX, MY, p.A, { w: MW, h: MH, fila: r => (r === i ? 'fhg' : ''), col: q => (q === j ? 'fhg' : ''), cls: (r, q) => (r === i || q === j ? 'tm' : 'ta') });
      h += K.l(MX + 8, cy(i), MX + 7 + 3 * MW + 6, cy(i), 'lm') + K.l(cx(j), MY + 6, cx(j), MY + 3 * MH + 2, 'lm');
      h += K.t(214, 50, `menor M${ij(i, j)}:`, 's tm', 'start') + LK.mat(K, 218, 60, M, { w: 34, h: 26 });
      h += K.f(f, K.t(214, 146, `M${ij(i, j)} = ${sg(m)}`, 's', 'start') + K.t(214, 164, `signo (−1)^${i + j + 2} = ${s > 0 ? '+' : '−'}`, 's', 'start')
        + K.t(214, 182, `C${ij(i, j)} = ${sg(c)}`, `s ${c === p.meta ? 'to' : 'tf'}`, 'start'));
      // el tablero de signos, al comprobar
      const fila = r => [0, 1, 2].map(q => ((r + q) % 2 ? '−' : '+')).join(' ');
      return h + K.f(f, K.t(MX + 4, 176,`signos: ${fila(0)} / ${fila(1)} / ${fila(2)}`, 's tm', 'start'));
    },
    lee: (v, p) => { const m = dv(menor(p.A, v.i, v.j)), s = (v.i + v.j) % 2 ? -1 : 1; return `$C_{${v.i + 1}${v.j + 1}} = (-1)^{${v.i + v.j + 2}} \\cdot ${pt(m)} = ${s * m}$`; },
    aviso: (v, p) => { const m = dv(menor(p.A, v.i, v.j)); return m === p.meta ? p.trampa : `${p.mira} El cofactor de esa entrada es ${sg(cof(p.A, v.i, v.j))}.`; },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- desarrollo por la fila que tiene un cero
  // A 3 × 3 con un cero en la fila f; se arrastran los dos cofactores que hacen falta y el determinante.
  //   params { A, f (fila, 0-index), metas: [C de la 1.ª entrada no nula, C de la otra, det], fichas, mira, trampas, ok }
  const yR = k => 44 + k * 60;
  const noCero = p => [0, 1, 2].filter(j => p.A[p.f][j] !== 0);
  XG.rotula('ld-expande-fila', {
    slots: () => [0, 1, 2].map(k => ({ x: 290, y: yR(k), w: 74, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 200,
    texto: p => { const [a, b] = noCero(p); return `$C_{${p.f + 1}${a + 1}} = ${p.metas[0]}$, $C_{${p.f + 1}${b + 1}} = ${p.metas[1]}$ y $\\det = ${p.metas[2]}$`.replace(/−/g, '-'); },
    fondo(K, p, f) {
      const r = p.A[p.f], [a, b] = noCero(p), I = p.f;
      let h = LK.mat(K, 10, 26, p.A, { w: 36, h: 28, fila: i => (i === I ? 'fhg' : ''), cls: (i, j) => (i === I ? 'ta' : '') });
      h += K.t(10, 16, `por la fila ${I + 1}, que tiene un cero`, 's tm', 'start');
      h += K.t(10, 150, `det = ${r.map((x, j) => `${par(x)}·C${ij(I, j)}`).join(' + ')}`, 's', 'start');
      h += [`C${ij(I, a)} =`, `C${ij(I, b)} =`, 'det ='].map((t, k) => K.t(246, yR(k) + 5, t, 'ta', 'end')).join('');
      const ca = cof(p.A, I, a), cb = cof(p.A, I, b);
      return h + K.f(f, K.t(10, 172, `${par(r[a])}·${par(ca)} + ${par(r[b])}·${par(cb)} = ${sg(r[a] * ca + r[b] * cb)}`, 's to', 'start')
        + K.t(10, 190, 'la entrada 0 no aporta: su cofactor ni se calcula', 's tm', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- 4 × 4: la línea con más ceros
  // Se elige la fila o columna por donde desarrollar: un punto a la izquierda de cada fila y encima de cada columna.  v { k }
  //   k = 0…3 filas, 4…7 columnas.  params { A (4 × 4), ini, mira, ok }
  const QW = 36, QH = 28, QX = 96, QY = 48;
  const lugar = k => (k < 4 ? [QX - 18, QY + 4 + k * QH + QH / 2] : [QX + 7 + (k - 4) * QW + QW / 2, QY - 16]);
  const linea = (A, k) => (k < 4 ? A[k] : A.map(r => r[k - 4]));
  const ceros = (A, k) => linea(A, k).filter(x => x === 0).length;
  const mejor = A => { let b = 0; for (let k = 1; k < 8; k++) if (ceros(A, k) > ceros(A, b)) b = k; return b; };
  const nomL = k => (k < 4 ? `fila ${k + 1}` : `columna ${k - 3}`);
  XG.figura('ld-mejor-linea', {
    ini: p => ({ k: p.ini }),
    manijas: () => [{ k: 'k', min: 0, max: 7, paso: 1, rot: v => (v.k < 4 ? 'F' : 'C'),
      en: v => lugar(Math.round(v.k)), de: (x, y) => { let b = 0, dm = 1e9; for (let k = 0; k < 8; k++) { const [a, c] = lugar(k), e = Math.hypot(a - x, c - y); if (e < dm) { dm = e; b = k; } } return b; } }],
    ok: (v, p) => v.k === mejor(p.A),
    sol: p => ({ k: mejor(p.A) }),
    texto: p => `la ${nomL(mejor(p.A))}, con ${ceros(p.A, mejor(p.A))} ceros: $\\det = ${dv(p.A)}$`,
    alto: () => 232, pie: 'Arrastra el punto a una fila (F) o a una columna (C).',
    dib(v, K, p, f) {
      const k = Math.round(v.k), z = ceros(p.A, k), n = 4 - z;
      let h = LK.mat(K, QX, QY, p.A, { w: QW, h: QH, fila: i => (k === i ? 'fh' : ''), col: j => (k === j + 4 ? 'fh' : ''),
        cls: (i, j) => ((k < 4 ? i === k : j === k - 4) ? (p.A[i][j] === 0 ? 'to' : 'ta') : '') });
      for (let q = 0; q < 8; q++) if (q !== k) { const [a, c] = lugar(q); h += K.c(a, c, 3, 'fM'); }
      h += K.t(8, 16, 'elige por dónde desarrollar', 's tm', 'start');
      const best = mejor(p.A), b = ceros(p.A, best);
      return h + K.f(f, K.t(8, 190, `${nomL(k)}: ${z} ceros → ${n} cofactor${n === 1 ? '' : 'es'} 3×3`, `s ${k === best ? 'to' : 'tf'}`, 'start')
        + K.t(8, 210, `la mejor: ${nomL(best)} (${4 - b} cofactor${4 - b === 1 ? '' : 'es'}); det = ${sg(dv(p.A))}`, 's tm', 'start'));
    },
    lee: (v, p) => { const k = Math.round(v.k), z = ceros(p.A, k); return `Por la ${nomL(k)} hay ${z} ceros: quedan $${4 - z}$ cofactores de $3 \\times 3$`; },
    aviso: (v, p) => `${p.mira} La ${nomL(Math.round(v.k))} tiene ${ceros(p.A, Math.round(v.k))} ceros: deja ${4 - ceros(p.A, Math.round(v.k))} cofactores por calcular.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- Sarrus: tres diagonales bajan, tres suben
  //   params { A (3 × 3), metas: [suma que baja, suma que sube, det], fichas, mira, trampas, ok }
  const SW = 32, SH = 28, SX = 12, SY = 30;
  const sx = j => SX + 7 + j * SW + SW / 2, sy = i => SY + 4 + i * SH + SH / 2;
  const baja = A => [0, 1, 2].map(k => A[0][k] * A[1][(k + 1) % 3] * A[2][(k + 2) % 3]);
  const sube = A => [0, 1, 2].map(k => A[2][k] * A[1][(k + 1) % 3] * A[0][(k + 2) % 3]);
  const suma = a => a.reduce((s, x) => s + x, 0);
  XG.rotula('ld-sarrus', {
    slots: () => [0, 1, 2].map(k => ({ x: 290, y: yR(k), w: 74, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 200,
    texto: p => `bajan $${suma(baja(p.A))}$, suben $${suma(sube(p.A))}$, $\\det = ${dv(p.A)}$`,
    fondo(K, p, f) {
      let h = LK.mat(K, SX, SY, p.A, { w: SW, h: SH });
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) h += K.t(SX + 14 + (3 + j) * SW + SW / 2 + 4, sy(i) + 5, sg(p.A[i][j]), 'tm');
      const X = j => (j < 3 ? sx(j) : SX + 14 + j * SW + SW / 2 + 4);
      for (let k = 0; k < 3; k++) {
        h += K.l(X(k) - 9, sy(0) - 9, X(k + 2) + 9, sy(2) + 9, 'lo');
        h += K.l(X(k) - 9, sy(2) + 9, X(k + 2) + 9, sy(0) - 9, 'lf d');
      }
      h += K.t(SX, 16, 'se copian las dos primeras columnas', 's tm', 'start');
      h += ['bajan (+):', 'suben (−):', 'det ='].map((t, k) => K.t(248, yR(k) + 5, t, 's', 'end')).join('');
      const B = baja(p.A), S = sube(p.A);
      return h + K.f(f, K.t(SX, 150, `bajan: ${B.map(sg).join(' + ')} = ${sg(suma(B))}`, 's to', 'start')
        + K.t(SX, 170, `suben: ${S.map(sg).join(' + ')} = ${sg(suma(S))}`, 's tf', 'start')
        + K.t(SX, 190, `det = ${sg(suma(B))} − ${par(suma(S))} = ${sg(dv(p.A))}`, 's', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- triangular: solo la diagonal
  // Matriz triangular 4 × 4 con una entrada k en la diagonal; se elige k para que el determinante valga meta.  v { k }
  //   params { A (con null donde va k), pos, meta, k, k0, mira, trampa, ok }
  const pon = (p, k) => p.A.map((r, i) => r.map((x, j) => (i === p.pos && j === p.pos ? k : x)));
  XG.figura('ld-diagonal-falta', {
    ini: p => ({ k: p.k0 }),
    manijas: () => [{ k: 'k', min: -6, max: 6, paso: 1, et: 'k, la entrada que falta en la diagonal' }],
    ok: (v, p) => dv(pon(p, v.k)) === p.meta,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: $${pon(p, p.k).map((r, i) => pt(r[i])).join(' \\cdot ')} = ${p.meta}$`,
    alto: () => 228,
    dib(v, K, p, f) {
      const k = Math.round(v.k), A = pon(p, k), d = dv(A);
      let h = K.t(8, 16, `meta: det = ${sg(p.meta)}`, 's tm', 'start') + K.t(332, 16, 'triangular: abajo, solo ceros', 's tm', 'end');
      h += LK.mat(K, 84, 28, A.map((r, i) => r.map((x, j) => (i === p.pos && j === p.pos ? `k=${sg(k)}` : x))), { w: 40, h: 26,
        cls: (i, j) => (i === j ? (i === p.pos ? 'tf' : 'ta') : i > j ? 'tm' : '') });
      for (let i = 0; i < 4; i++) h += K.r(84 + 7 + i * 40 + 3, 28 + 4 + i * 26 + 2, 34, 22, 'fh', 4);
      return h + K.f(f, K.t(170, 160, `${A.map((r, i) => par(r[i])).join(' · ')} = ${sg(d)}`, `s ${d === p.meta ? 'to' : 'tf'}`));
    },
    lee: (v, p) => { const A = pon(p, v.k); return `$\\det = ${A.map((r, i) => pt(r[i])).join(' \\cdot ')} = ${dv(A)}$`; },
    aviso: (v, p) => (dv(pon(p, v.k)) === -p.meta ? p.trampa : `${p.mira} Con k = ${sg(v.k)} el producto de la diagonal da ${sg(dv(pon(p, v.k)))}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- el parámetro k dentro de un 3 × 3
  // A tiene una entrada k fuera de la diagonal; se elige k para que det A valga meta. Desarrollo por la fila 1.  v { k }
  //   params { A (con 'k' en pos), pos: [i, j], meta, k, k0, mira, trampa, ok }
  const ponK = (p, k) => p.A.map((r, i) => r.map((x, j) => (i === p.pos[0] && j === p.pos[1] ? k : x)));
  XG.figura('ld-k-del-det', {
    ini: p => ({ k: p.k0 }),
    manijas: () => [{ k: 'k', min: -6, max: 6, paso: 1, et: 'k' }],
    ok: (v, p) => dv(ponK(p, v.k)) === p.meta,
    sol: p => ({ k: p.k }),
    texto: p => `$k = ${p.k}$: $\\det ${mtex(ponK(p, p.k))} = ${p.meta}$`,
    alto: () => 220,
    dib(v, K, p, f) {
      const k = Math.round(v.k), A = ponK(p, k), [pi, pj] = p.pos;
      let h = K.t(8, 16, `meta: det A = ${sg(p.meta)}`, 's tm', 'start');
      h += LK.mat(K, 20, 28, A.map((r, i) => r.map((x, j) => (i === pi && j === pj ? 'k' : x))), { w: 40, h: 30, fila: i => (i === pi ? 'fh' : ''), cls: (i, j) => (i === pi && j === pj ? 'tf' : '') });
      const t = A[pi].map((x, j) => `${j ? ((pi + j) % 2 ? ' − ' : ' + ') : (pi % 2 ? '−' : '')}${j === pj ? 'k' : par(x)}·M${ij(pi, j)}`).join('');
      h += K.t(170, 140, `det = ${t}`, 's');
      h += K.t(170, 160, `con k = ${sg(k)}`, 's ta');
      const ms = [0, 1, 2].map(j => dv(menor(A, pi, j)));
      return h + K.f(f, K.t(160, 44, `M${ij(pi, 0)} = ${sg(ms[0])}`, 's', 'start') + K.t(160, 64, `M${ij(pi, 1)} = ${sg(ms[1])}`, 's', 'start') + K.t(160, 84, `M${ij(pi, 2)} = ${sg(ms[2])}`, 's', 'start')
        + K.t(160, 108, `det = ${sg(dv(A))}`, `s ${dv(A) === p.meta ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$\\det ${mtex(ponK(p, v.k))} = ${dv(ponK(p, v.k))}$`,
    aviso: (v, p) => (v.k === p.trampaK ? p.trampa : `${p.mira} Con k = ${sg(v.k)} el determinante vale ${sg(dv(ponK(p, v.k)))}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: la rejilla se estira y el área cuenta
  // Cada tiro trae una matriz 2 × 2; se fija su determinante y al soltar el cuadrado unidad se deforma en el paralelogramo.
  //   tiro { q, A, et }
  const PT = LK.plano({ x0: -3, x1: 6, y0: -2, y1: 5 }, 100, 160, 22);
  XG.tiros('ld-malla-area', {
    perilla: t => ({ et: t.et || 'det A', min: -12, max: 12, cara: v => sg(v), lee: v => `det = ${sg(v)}` }),
    meta: t => dv(t.A), alto: 226, ms: 1600, pie: 'Fija el determinante y suelta.',
    dib(t, v, K, p, f) {
      const A = t.A, d = dv(A);
      let h = LK.rejilla(K, PT, { sin: true }) + LK.mat(K, 246, 40, A, { w: 30, h: 26, et: '' }) + K.t(246, 30, 'A =', 's tm', 'start');
      if (v == null) return h + LK.malla(K, PT, A, { t: 0, n: 4, op: 0.3 }) + K.t(250, 140, 'el cuadrado', 's tm', 'start') + K.t(250, 156, 'unidad, área 1', 's tm', 'start');
      const g = Math.min(1, f * 1.4);
      h += LK.malla(K, PT, A, { t: g, n: 4, op: 0.3 });
      const bien = v === d;
      return h + K.t(250, 140, `tú: ${sg(v)}`, 's ta', 'start') + K.f(f * 3 - 2, K.t(250, 160, `área ${Math.abs(d)}`, 's', 'start')
        + K.t(250, 180, d > 0 ? 'mismo giro: +' : d < 0 ? 'giro al revés: −' : 'aplastado: 0', 's', 'start') + K.t(250, 200, `det = ${sg(d)}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    falla: (t, v) => { const d = dv(t.A); return v === -d ? `El área es ${Math.abs(d)}, pero el signo no: mira si e₁ y e₂ quedan con el giro al revés.` : `Con ${sg(v)} no cuadra: el paralelogramo de las columnas mide otra cosa. Cruza ad − bc.`; },
    cuenta: t => { const [[a, b], [c, d]] = t.A; return `$\\det = ${a} \\cdot ${pt(d)} - ${pt(b)} \\cdot ${pt(c)} = ${dv(t.A)}$`; },
  });
})();
