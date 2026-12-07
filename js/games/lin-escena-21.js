// Álgebra Lineal · juegos de la lección lin-21 «Base y dimensión» (spec 2026-12-07-curso-algebra-lineal). Una base genera todo y no
// sobra nadie: su rejilla cubre el plano sin aplastarse, en ℝ³ tres flechas no caben en un plano, y todas las bases de un espacio
// tienen el mismo tamaño (la dimensión). Armazones de figura-kit.js dibujados con el kit LK; cuentas exactas con LK.
(() => {
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(d => SUB[d]).join('');
  const tx = q => LK.ftxt(q), tup = v => `(${v.map(tx).join(', ')})`, ttex = v => `(${v.map(LK.ftex).join(', ')})`;
  const cero = q => LK.F.cero(q);
  // Recta p0 + t·d recortada al cuadro del plano (en unidades), o null.
  function corta(P, p0, d) {
    let a = -1e9, b = 1e9;
    for (const [i, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) {
      if (Math.abs(d[i]) < 1e-12) { if (p0[i] < lo - 1e-9 || p0[i] > hi + 1e-9) return null; continue; }
      const ta = (lo - p0[i]) / d[i], tb = (hi - p0[i]) / d[i];
      a = Math.max(a, Math.min(ta, tb)); b = Math.min(b, Math.max(ta, tb));
    }
    return a > b ? null : [[p0[0] + a * d[0], p0[1] + a * d[1]], [p0[0] + b * d[0], p0[1] + b * d[1]]];
  }
  // La rejilla oblicua de la base {b1, b2}: las rectas c₁ = k y c₂ = k, recortadas al cuadro.
  function oblicua(K, P, b1, b2, cls = 'la', n = 14) {
    let h = '';
    const seg = (p0, d) => { const s = corta(P, p0, d); if (s) h += K.l(P.X(s[0][0]), P.Y(s[0][1]), P.X(s[1][0]), P.Y(s[1][1]), cls); };
    for (let k = -n; k <= n; k++) {
      if (b2[0] || b2[1]) seg([k * b1[0], k * b1[1]], b2);
      if (b1[0] || b1[1]) seg([k * b2[0], k * b2[1]], b1);
    }
    return `<g opacity="0.55">${h}</g>`;
  }
  // Cámara 3D que mira el plano de normal n casi de frente (elevación entre 16° y 40°, giro pequeño si se puede).
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const CAMS = {};
  function camara(n, o) {
    const key = n.join() + JSON.stringify(o);
    if (CAMS[key]) return CAMS[key];
    const L = Math.hypot(...n) || 1; let best = null;
    for (let az = -180; az < 180; az += 5) for (let el = 16; el <= 40; el += 4) {
      const a = az * Math.PI / 180, e = el * Math.PI / 180, d = [Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), Math.sin(e)];
      const sc = Math.abs(n[0] * d[0] + n[1] * d[1] + n[2] * d[2]) / L - 0.0015 * Math.abs(az);
      if (!best || sc > best[0]) best = [sc, az, el];
    }
    return (CAMS[key] = LK.p3({ ...o, az: best[1], el: best[2] }));
  }
  const flechaP = (K, P, a, b, cls, et, o) => LK.flecha(K, P.X(a[0]), P.Y(a[1]), P.X(b[0]), P.Y(b[1]), cls, et, o);
  // Ecuación de un plano n·x = 0 en texto: «x − 2y + z».
  const ecu = n => n.map((a, i) => [a, 'xyz'[i]]).filter(([a]) => a).map(([a, v], k) => `${k ? (a < 0 ? ' − ' : ' + ') : a < 0 ? '−' : ''}${Math.abs(a) === 1 ? '' : Math.abs(a)}${v}`).join('');

  // ------------------------------------------------------------------ ¿base de ℝ²? la rejilla que se aplasta
  // b₁ fijo; se arrastra la punta de b₂ hasta que {b₁, b₂} deje de ser base (la rejilla ya no cubre el plano).  v { x, y }
  //   params { b1: [x, y], ini: [x, y], mira, ok }
  const PR = LK.plano({ x0: -5, x1: 5, y0: -4, y1: 4 }, 170, 118, 24);
  const det2 = (a, b) => a[0] * b[1] - a[1] * b[0];
  XG.figura('lb-rejilla-colapsa', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-5, -4], max: [5, 4], paso: 1, rot: () => 'b₂', en: v => [PR.X(v.x), PR.Y(v.y)], de: (x, y) => [(x - PR.ox) / PR.u, (PR.oy - y) / PR.u] }],
    ok: (v, p) => det2(p.b1, [v.x, v.y]) === 0,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }),
    texto: p => `$\\mathbf{b}_2$ sobre la recta de $\\mathbf{b}_1 = ${ttex(p.b1)}$, por ejemplo $${ttex(p.sol)}$`,
    alto: () => 234, pie: 'Arrastra la punta de b₂: la rejilla se deforma con ella.',
    dib(v, K, p, f) {
      const b2 = [Math.round(v.x), Math.round(v.y)], d = det2(p.b1, b2);
      let h = LK.rejilla(K, PR, { sin: true }) + oblicua(K, PR, p.b1, b2, 'la');
      h += K.p([[PR.X(0), PR.Y(0)], [PR.X(p.b1[0]), PR.Y(p.b1[1])], [PR.X(p.b1[0] + b2[0]), PR.Y(p.b1[1] + b2[1])], [PR.X(b2[0]), PR.Y(b2[1])]], 'fa');
      h += flechaP(K, PR, [0, 0], p.b1, 'lg gr', 'b₁', { lado: -1 }) + flechaP(K, PR, [0, 0], b2, 'la gr', '');
      h += K.r(6, 6, 118, 40, 'fc', 6) + K.t(14, 22, `b₁ = ${tup(p.b1)}`, 's tg', 'start') + K.t(14, 39, `b₂ = ${tup(b2)}`, 's ta', 'start');
      return h + K.f(f, K.r(196, 196, 138, 34, 'fc', 6) + K.t(265, 210, `det [b₁ b₂] = ${tx(d)}`, `s ${d ? 'tf' : 'to'}`)
        + K.t(265, 225, d ? 'la rejilla cubre el plano' : 'aplastada: no genera ℝ²', `s ${d ? 'tf' : 'to'}`));
    },
    lee: (v, p) => `$\\det\\begin{bmatrix} ${p.b1[0]} & ${v.x} \\\\ ${p.b1[1]} & ${v.y} \\end{bmatrix} = ${det2(p.b1, [v.x, v.y])}$`,
    aviso: (v, p) => `${p.mira} Con b₂ = ${tup([v.x, v.y])} el determinante vale ${tx(det2(p.b1, [v.x, v.y]))}, no 0.`,
    bien: (v, p) => (v.x || v.y ? p.ok : `${p.ok} Aun el vector cero la aplasta: un conjunto con el cero nunca es base.`),
  });

  // ------------------------------------------------------------------ ¿base de ℝ³? el tercer vector que cae al plano
  // v₁ y v₂ fijos (un plano por el origen); v₃ = (a, b, c) con c en la regla.  v { c }   params { v1, v2, v3: [a, b], c, c0, mira, ok }
  const tres = (p, c) => [p.v1, p.v2, [...p.v3, c]];
  XG.figura('lb-tercer-vector', {
    ini: p => ({ c: p.c0 }),
    manijas: () => [{ k: 'c', min: -4, max: 4, paso: 1, et: 'c, la tercera coordenada de v₃' }],
    ok: (v, p) => cero(LK.det(tres(p, v.c))),
    sol: p => ({ c: p.c }),
    texto: p => `$c = ${p.c}$: $\\mathbf{v}_3 = ${ttex([...p.v3, p.c])}$ queda en el plano de $\\mathbf{v}_1$ y $\\mathbf{v}_2$`,
    alto: () => 290,
    dib(v, K, p, f) {
      const c = Math.round(v.c), [a, b, w] = tres(p, c), d = LK.det([a, b, w]), C3 = camara(cruz(a, b), { cx: 120, cy: 132, u: Math.min(26, 110 / Math.max(...[a, b, [...p.v3, 4]].map(q => Math.hypot(...q)))) });
      let h = LK.ejes3(K, C3, 3) + LK.plano3(K, C3, a, b, [0, 0, 0], 'fa', 1.2);
      h += LK.flecha3(K, C3, [0, 0, 0], a, 'lg gr', 'v₁') + LK.flecha3(K, C3, [0, 0, 0], b, 'lo gr', 'v₂') + LK.flecha3(K, C3, [0, 0, 0], w, 'la gr', 'v₃');
      h += K.t(332, 18, `v₃ = ${tup(w)}`, 's ta', 'end');
      return h + K.f(f, LK.mat(K, 240, 30, LK.T([a, b, w]), { et: '', col: j => (j === 2 ? 'fh' : '') }) + K.t(286, 124, `det = ${tx(d)}`, `${cero(d) ? 'to' : 'tf'}`)
        + K.t(286, 142, cero(d) ? 'cae en el plano' : 'sale del plano', `s ${cero(d) ? 'to' : 'tf'}`)
        + K.t(286, 158, cero(d) ? 'no es base' : 'todavía es base', `s ${cero(d) ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$\\det\\,[\\mathbf{v}_1\\ \\mathbf{v}_2\\ \\mathbf{v}_3] = ${LK.ftex(LK.det(tres(p, v.c)))}$`,
    aviso: (v, p) => `${p.mira} Con c = ${v.c} el determinante vale ${tx(LK.det(tres(p, v.c)))}: v₃ todavía sale del plano.`,
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ recortar: se quedan los que no son combinación
  // Vectores en fila; debajo de cada uno, «queda» o «sobra», de izquierda a derecha.
  //   params { vs: [[…] × n], metas, fichas, rel: [relación de cada uno al comprobar], mira: [aviso por lugar], ok }
  const xR = (p, i) => 170 + (i - (p.vs.length - 1) / 2) * 66;
  XG.rotula('lb-recorta-base', {
    slots: p => p.vs.map((_, i) => ({ x: xR(p, i), y: 124, w: 62, h: 36 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.map((m, i) => `$\\mathbf{v}_${i + 1}$: ${m}`).join('; '), alto: () => 176,
    fondo: (K, p, f) => p.vs.map((u, i) => {
      const W = LK.matW(u.map(e => [e]));
      return K.t(xR(p, i), 14, `v${sub(i + 1)}`, 's ta') + LK.vec(K, xR(p, i) - W / 2, 20, u, { col: () => (f > 0.5 && p.metas[i] === 'queda' ? 'fh' : '') })
        + K.f(f, K.t(xR(p, i), 160, p.rel[i] || 'nuevo', `s ${p.rel[i] ? 'tf' : 'to'}`));
    }).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ completar: el vector que saca del plano
  // W = gen{v₁, v₂} en ℝ³; con la regla se elige cuál de los candidatos se añade para tener una base.  v { k }
  //   params { v1, v2, cand: [[…] × 6], sol, k0, cero (aviso del vector cero), ok }
  const letra = k => 'abcdef'[k];
  const dentro = (p, w) => { const { R } = LK.rref(LK.T([p.v1, p.v2, w])); return [R[0][2], R[1][2]]; };
  XG.figura('lb-completa-base', {
    ini: p => ({ k: p.k0 }),
    manijas: p => [{ k: 'k', min: 0, max: p.cand.length - 1, paso: 1, rot: v => letra(Math.round(v.k)), et: 'el vector que se añade' }],
    ok: (v, p) => !cero(LK.det([p.v1, p.v2, p.cand[v.k]])),
    sol: p => ({ k: p.sol }),
    texto: p => `el vector ${letra(p.sol)}, $${ttex(p.cand[p.sol])}$`,
    alto: () => 262,
    dib(v, K, p, f) {
      const k = Math.round(v.k), w = p.cand[k], C4 = camara(cruz(p.v1, p.v2), { cx: 112, cy: 136, u: 30 });
      let h = LK.ejes3(K, C4, 2.6) + LK.plano3(K, C4, p.v1, p.v2, [0, 0, 0], 'fa', 1) + K.t(14, 18, 'W = gen{v₁, v₂}', 's ta', 'start');
      h += LK.flecha3(K, C4, [0, 0, 0], p.v1, 'lg gr', 'v₁') + LK.flecha3(K, C4, [0, 0, 0], p.v2, 'lo gr', 'v₂');
      if (w.some(x => x)) h += LK.flecha3(K, C4, [0, 0, 0], w, 'lf gr', letra(k)); else h += K.c(...C4.P([0, 0, 0]), 5, 'fF');
      p.cand.forEach((u, i) => {
        const y = 30 + i * 24, d = LK.det([p.v1, p.v2, u]);
        if (i === k) h += K.r(226, y - 15, 108, 21, 'fh', 5);
        h += K.t(234, y, letra(i), `s ${i === k ? 'tf' : 'tm'}`, 'start') + K.t(250, y, tup(u), i === k ? 'tf' : '', 'start');
        if (i === k) h += K.f(f, K.t(330, y, cero(d) ? '✗' : '✓', cero(d) ? 'tf' : 'to', 'end'));
      });
      const d = LK.det([p.v1, p.v2, w]);
      return h + K.f(f, K.t(280, 186, `det = ${tx(d)}`, `s ${cero(d) ? 'tf' : 'to'}`) + K.t(280, 202, cero(d) ? 'se queda en W' : 'sale de W: base', `s ${cero(d) ? 'tf' : 'to'}`));
    },
    lee: (v, p) => `$\\det\\,[\\mathbf{v}_1\\ \\mathbf{v}_2\\ \\mathbf{w}] = ${LK.ftex(LK.det([p.v1, p.v2, p.cand[v.k]]))}$`,
    aviso: (v, p) => {
      const w = p.cand[v.k];
      if (!w.some(x => x)) return p.cero;
      const [a, b] = dentro(p, w);
      return `Ese vector ya vive en W: es ${tx(a)}·v₁ + ${tx(b)}·v₂, así que el conjunto queda dependiente.`.replace('+ −', '− ');
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ dimensión: cuántas piezas tiene una base
  // Renglones con un espacio cada uno; se arrastra su dimensión. Al comprobar sale una base de cada uno.
  //   params { filas: [[nombre, base]], metas, fichas, mira, trampas, ok }
  const yD = i => 32 + i * 54;
  XG.rotula('lb-cuenta-dimension', {
    slots: p => p.filas.map((_, i) => ({ x: 300, y: yD(i), w: 52, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: p => yD(p.filas.length - 1) + 36,
    fondo: (K, p, f) => p.filas.map(([t, b], i) => (i ? K.l(8, yD(i) - 27, 332, yD(i) - 27, 'ls') : '') + K.t(8, yD(i) + (f > 0.01 ? -2 : 5), t, 's', 'start')
      + K.f(f, K.t(8, yD(i) + 15, `base: ${b}`, 's to', 'start')) + K.t(266, yD(i) + 5, 'dim', 's tm', 'end')).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------ una base de un plano: despejar y dar 1 y 0
  // W: n·x = 0 (con n₁ = 1). u = (a, 1, 0) y w = (b, 0, 1); se ajustan a y b hasta que los dos queden en W.  v { a, b }
  //   params { n: [1, n2, n3], a0, b0, ok }
  const solU = p => -p.n[1] / p.n[0], solW = p => -p.n[2] / p.n[0];
  const dot3 = (n, u) => n[0] * u[0] + n[1] * u[1] + n[2] * u[2];
  XG.figura('lb-base-del-plano', {
    ini: p => ({ a: p.a0, b: p.b0 }),
    manijas: () => [{ k: 'a', min: -4, max: 4, paso: 1, et: 'a, primera coordenada de u = (a, 1, 0)' }, { k: 'b', min: -4, max: 4, paso: 1, et: 'b, primera coordenada de w = (b, 0, 1)' }],
    ok: (v, p) => dot3(p.n, [v.a, 1, 0]) === 0 && dot3(p.n, [v.b, 0, 1]) === 0,
    sol: p => ({ a: solU(p), b: solW(p) }),
    texto: p => `$\\mathbf{u} = (${solU(p)}, 1, 0)$ y $\\mathbf{w} = (${solW(p)}, 0, 1)$`,
    alto: () => 300,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), u = [a, 1, 0], w = [b, 0, 1], U = [solU(p), 1, 0], Wv = [solW(p), 0, 1], C6 = camara(p.n, { cx: 150, cy: 112, u: 21 });
      let h = LK.ejes3(K, C6, 2.8) + LK.plano3(K, C6, U, Wv, [0, 0, 0], 'fa', 1) + K.t(8, 18, `W: ${ecu(p.n)} = 0`, 's ta', 'start');
      h += LK.flecha3(K, C6, [0, 0, 0], u, 'lg gr', 'u') + LK.flecha3(K, C6, [0, 0, 0], w, 'lo gr', 'w');
      h += K.t(332, 18, `u = ${tup(u)}`, 's tg', 'end') + K.t(332, 36, `w = ${tup(w)}`, 's to', 'end');
      const nu = dot3(p.n, u), nw = dot3(p.n, w);
      return h + K.f(f, K.r(214, 128, 120, 64, 'fc', 6) + K.t(222, 144, 'la ecuación da', 's tm', 'start') + K.t(222, 162, `en u: ${tx(nu)} ${nu ? '✗' : '✓'}`, `s ${nu ? 'tf' : 'to'}`, 'start')
        + K.t(222, 180, `en w: ${tx(nw)} ${nw ? '✗' : '✓'}`, `s ${nw ? 'tf' : 'to'}`, 'start'));
    },
    lee: (v, p) => `$${dot3(p.n, [v.a, 1, 0]) === 0 ? '\\mathbf{u} \\in W' : '\\mathbf{u} \\notin W'}$ y $${dot3(p.n, [v.b, 0, 1]) === 0 ? '\\mathbf{w} \\in W' : '\\mathbf{w} \\notin W'}$`,
    aviso: (v, p) => {
      const nu = dot3(p.n, [v.a, 1, 0]), nw = dot3(p.n, [v.b, 0, 1]);
      if (nu && nw) return `Ninguno cumple la ecuación: con u da ${tx(nu)} y con w da ${tx(nw)}. Despeja x poniendo y = 1, z = 0 y luego y = 0, z = 1.`;
      return nu ? `w ya está en W; u todavía no: la ecuación da ${tx(nu)}. Pon y = 1 y z = 0 y despeja x.` : `u ya está en W; w todavía no: la ecuación da ${tx(nw)}. Pon y = 0 y z = 1 y despeja x.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------ en movimiento: cuántas direcciones quedan libres
  // Un espacio de n coordenadas y r ecuaciones independientes que las atan: la dimensión es n − r. Se fija la dimensión y al
  // soltar entran los bloques de la base a las casillas.  tiro { q, n, r, et, cas: [rótulo de cada casilla] }
  XG.tiros('lb-lanza-dimension', {
    perilla: t => ({ et: t.et, min: 0, max: t.n, cara: v => v, lee: v => `dimensión ${v}` }),
    meta: t => t.n - t.r, alto: 178, ms: 1500, pie: 'Fija la dimensión y suelta.',
    dib(t, v, K, p, f) {
      const w = Math.min(44, 300 / t.n), x0 = 170 - (w * t.n) / 2, libres = t.n - t.r;
      let h = K.t(170, 20, `${t.n} coordenadas, ${t.r} ecuaciones que las atan`, 's tm');
      for (let i = 0; i < t.n; i++) {
        h += K.r(x0 + i * w + 2, 40, w - 4, 40, 'fc', 6) + K.t(x0 + i * w + w / 2, 96, t.cas[i] || '', 's tm');
        if (f >= 1 && i >= libres) h += K.r(x0 + i * w + 2, 40, w - 4, 40, 'ff', 6);
      }
      if (v == null) return h;
      for (let i = 0; i < v; i++) {
        const g = Math.max(0, Math.min(1, f * 1.8 - i * 0.12)), x = x0 + i * w + w / 2, y = 150 - 90 * g;
        if (i < t.n) h += K.r(x - (w - 10) / 2, y - 16, w - 10, 32, f >= 1 ? (i < libres ? 'fo' : 'fF') : 'fa', 6);
        else h += K.r(Math.min(320, x0 + t.n * w + 6 + (i - t.n) * 10), 150 - 16, 8, 32, 'fF', 3);
      }
      return h + K.f(f * 3 - 2, K.t(170, 136, v === libres ? `dim = ${t.n} − ${t.r} = ${libres}` : `quedan ${libres} libres, no ${v}`, `${v === libres ? 'to' : 'tf'}`));
    },
    falla: (t, v) => (v > t.n - t.r ? `Con ${v} se pasa: cada ecuación independiente ata una coordenada, y aquí hay ${t.r}.` : `Con ${v} faltan direcciones: de ${t.n} coordenadas, ${t.r} ecuaciones atan solo ${t.r}.`),
    cuenta: t => `$\\dim = ${t.n} - ${t.r} = ${t.n - t.r}$`,
  });
})();
