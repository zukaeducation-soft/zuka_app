// Álgebra Lineal · juegos de la lección lin-36 «Matrices simétricas y teorema espectral» (spec 2026-12-07-curso-algebra-lineal).
// Una matriz simétrica vuelve el círculo unidad una elipse cuyos ejes son perpendiculares: son sus vectores propios, y los
// semiejes, sus valores propios. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con el kit LK y las piezas
// XPK; cuentas exactas con LK.F (los ángulos se comparan como enteros). Sin lienzo ni colores propios.
(() => {
  const F = LK.F, sg = x => LK.menos(String(x)), r2 = x => sg(Math.round(x * 100) / 100 + 0);
  const rad = g => g * Math.PI / 180;
  const ang = d => ((Math.round(Math.atan2(d[1], d[0]) * 180 / Math.PI) % 360) + 360) % 360;
  const num = M => M.map(r => r.map(x => LK.F.val(x)));
  const avN = (A, v) => [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
  const vtx = v => `(${v.map(x => LK.ftxt(x)).join(', ')})`;
  const vtex = v => `(${v.map(x => LK.ftex(x)).join(', ')})`;
  const mtex = M => `\\begin{bmatrix} ${M.map(r => r.map(x => LK.ftex(x)).join(' & ')).join(' \\\\ ')} \\end{bmatrix}`;
  // Ficha de texto («−4/5») a TeX.
  const tt = s => { const [a, b] = s.replace('−', '-').split('/'); return b ? LK.ftex(F(+a, +b)) : a; };
  const eqv = (u, v) => u.every((x, i) => F.eq(x, v[i]));
  // Imagen del círculo de radio r por la matriz M (2×2, números).
  const elipse = (K, P, M, cls, r = 1) => {
    const pts = [];
    for (let k = 0; k <= 72; k++) { const a = rad(k * 5), x = r * Math.cos(a), y = r * Math.sin(a); pts.push([P.X(M[0][0] * x + M[0][1] * y), P.Y(M[1][0] * x + M[1][1] * y)]); }
    return K.pl(pts, cls);
  };
  // Recta por el origen con dirección d, recortada al cuadro del plano.
  const eje = (K, P, d, cls) => {
    const L = Math.hypot(d[0], d[1]), u = [d[0] / L, d[1] / L];
    const lim = s => Math.min(...[0, 1].map(i => (Math.abs(u[i]) < 1e-9 ? Infinity : (s * u[i] > 0 ? [P.x1, P.y1][i] : -[P.x0, P.y0][i]) / Math.abs(u[i]))));
    const a = lim(1), b = lim(-1);
    return K.l(P.X(u[0] * a), P.Y(u[1] * a), P.X(-u[0] * b), P.Y(-u[1] * b), cls);
  };
  // Flecha recortada: si el vector se sale de radio R, se dibuja a escala.
  const corta = (v, R) => { const L = Math.hypot(v[0], v[1]); return L > R ? [v[0] * R / L, v[1] * R / L, true] : [v[0], v[1], false]; };

  // ------------------------------------------------------------- el eje de la elipse: girar u hasta que A·u siga su recta
  // A simétrica 2×2; se gira el vector unitario u (de 15 en 15 grados) hasta un eje de la elipse en que se vuelve el círculo.
  //   params { A, ev: [dos vectores propios enteros], lam: [sus valores], pide: índice del eje pedido, ini, mira, trampa, ok }
  const PE = LK.plano({ x0: -4.2, x1: 4.2, y0: -3.3, y1: 3.3 }, 170, 130, 37);
  const angs = d => [ang(d), (ang(d) + 180) % 360];
  XG.figura('lq-eje-elipse', {
    ini: p => ({ t: p.ini }),
    manijas: () => [{ k: 't', min: 0, max: 345, paso: 15, rot: () => 'u', en: v => [PE.X(Math.cos(rad(v.t))), PE.Y(Math.sin(rad(v.t)))],
      de: (x, y) => { let a = Math.atan2(PE.oy - y, x - PE.ox) * 180 / Math.PI; if (a < -7.5) a += 360; return a; } }],
    ok: (v, p) => angs(p.ev[p.pide]).includes(v.t),
    sol: p => ({ t: ang(p.ev[p.pide]) }),
    texto: p => { const a = ang(p.ev[p.pide]); return `$\\mathbf{u}$ a $${a}^\\circ$ o a $${(a + 180) % 360}^\\circ$: $A\\mathbf{u} = ${p.lam[p.pide]}\\,\\mathbf{u}$`; },
    alto: () => 260, pie: 'Gira u: la flecha A·u se mueve con él.',
    dib(v, K, p, f) {
      const A = num(p.A), u = [Math.cos(rad(v.t)), Math.sin(rad(v.t))], Au = avN(A, u);
      let h = LK.rejilla(K, PE, { sin: true }) + elipse(K, PE, [[1, 0], [0, 1]], 'lm d') + elipse(K, PE, A, 'la')
        + LK.mat(K, 34, 6, p.A, { et: 'A =' });
      h += K.f(f, p.ev.map((e, i) => eje(K, PE, e, i === p.pide ? 'lo d' : 'lm d')).join('')
        + p.ev.map((e, i) => { const L = Math.hypot(e[0], e[1]), w = [e[0] / L * Math.abs(p.lam[i]), e[1] / L * Math.abs(p.lam[i])]; return K.c(PE.X(w[0]), PE.Y(w[1]), 4, i === p.pide ? 'fO' : 'fM') + K.t(PE.X(w[0]) + 8, PE.Y(w[1]) - 6, `λ = ${sg(p.lam[i])}`, `s ${i === p.pide ? 'to' : 'tm'}`, 'start'); }).join(''));
      h += LK.flecha(K, PE.X(0), PE.Y(0), PE.X(Au[0]), PE.Y(Au[1]), 'lf', 'A·u') + LK.flecha(K, PE.X(0), PE.Y(0), PE.X(u[0]), PE.Y(u[1]), 'lg', '');
      const bien = angs(p.ev[p.pide]).includes(v.t);
      return h + K.f(f, K.t(332, 18, bien ? `A·u = ${sg(p.lam[p.pide])}·u ✓` : 'A·u sale de la recta de u ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const Au = avN(num(p.A), [Math.cos(rad(v.t)), Math.sin(rad(v.t))]); return `$\\mathbf{u} = (\\cos ${v.t}^\\circ, \\operatorname{sen} ${v.t}^\\circ)$, $A\\mathbf{u} \\approx (${r2(Au[0]).replace('−', '-')}, ${r2(Au[1]).replace('−', '-')})$`; },
    aviso(v, p) {
      const A = num(p.A), u = [Math.cos(rad(v.t)), Math.sin(rad(v.t))], Au = avN(A, u);
      if (Math.abs(Au[0] * u[1] - Au[1] * u[0]) < 1e-9) return p.trampa;
      const g = Math.round(Math.acos(Math.max(-1, Math.min(1, (Au[0] * u[0] + Au[1] * u[1]) / Math.hypot(...Au)))) * 180 / Math.PI);
      return `${p.mira} Ahí A·u se separa ${g}° de la recta de u.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- el segundo eje: perpendicular al primero
  // Se da un vector propio q₁ de una simétrica; se arrastra la punta de v (entera) hasta un vector propio del otro valor.
  //   params { A, q1, l1, l2, q2 (solución), ini, mira, nulo, mismo, ok }
  const PS = LK.plano({ x0: -3.4, x1: 3.4, y0: -3.4, y1: 3.4 }, 176, 124, 34);
  const esPropio = (A, v, l) => (v[0] || v[1]) && eqv(LK.av(A, v), v.map(x => l * x));
  XG.figura('lq-segundo-eje', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [-3, -3], max: [3, 3], paso: 1, rot: () => 'v', en: v => [PS.X(v.x), PS.Y(v.y)], de: (x, y) => [(x - PS.ox) / PS.u, (PS.oy - y) / PS.u] }],
    ok: (v, p) => !!esPropio(p.A, [v.x, v.y], p.l2),
    sol: p => ({ x: p.q2[0], y: p.q2[1] }),
    texto: p => `$\\mathbf{v} = (${p.q2.join(', ')})$ o su opuesto: $A\\mathbf{v} = ${p.l2}\\mathbf{v}$`,
    alto: () => 250, pie: 'Arrastra la punta de v.',
    dib(v, K, p, f) {
      const A = num(p.A), w = [v.x, v.y], Aw = avN(A, w), [ax, ay, esc] = corta(Aw, 3.3);
      let h = LK.rejilla(K, PS, { cada: 1 }) + eje(K, PS, p.q1, 'lg d') + LK.flecha(K, PS.X(0), PS.Y(0), PS.X(p.q1[0]), PS.Y(p.q1[1]), 'lg', 'q₁')
        + LK.mat(K, 34, 6, p.A, { et: 'A =' }) + K.t(8, 82, `A·q₁ = ${sg(p.l1)}·q₁`, 's tg', 'start');
      h += K.f(f, eje(K, PS, [-p.q1[1], p.q1[0]], 'lo d') + K.pl([[PS.X(0.3 * p.q1[0] / Math.hypot(...p.q1)), PS.Y(0.3 * p.q1[1] / Math.hypot(...p.q1))],
        [PS.X(0.3 * (p.q1[0] - p.q1[1]) / Math.hypot(...p.q1)), PS.Y(0.3 * (p.q1[1] + p.q1[0]) / Math.hypot(...p.q1))], [PS.X(-0.3 * p.q1[1] / Math.hypot(...p.q1)), PS.Y(0.3 * p.q1[0] / Math.hypot(...p.q1))]], 'lo'));
      if (v.x || v.y) h += LK.flecha(K, PS.X(0), PS.Y(0), PS.X(ax), PS.Y(ay), 'lf', esc ? 'A·v (a escala)' : 'A·v', { lado: -1 }) + LK.flecha(K, PS.X(0), PS.Y(0), PS.X(v.x), PS.Y(v.y), 'la', '');
      const d = p.q1[0] * v.x + p.q1[1] * v.y, bien = !!esPropio(p.A, w, p.l2);
      return h + K.f(f, K.t(332, 18, `q₁·v = ${sg(d)}`, `s ${d === 0 ? 'to' : 'tf'}`, 'end') + K.t(332, 36, bien ? `A·v = ${sg(p.l2)}·v ✓` : 'v no es el otro eje ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$A\\mathbf{v} = A(${v.x}, ${v.y}) = ${vtex(LK.av(p.A, [v.x, v.y]))}$`,
    aviso(v, p) {
      if (!v.x && !v.y) return p.nulo;
      if (p.q1[0] * v.y - p.q1[1] * v.x === 0) return p.mismo;
      return `${p.mira} Ahora q₁·v = ${sg(p.q1[0] * v.x + p.q1[1] * v.y)}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- Q y D: normalizar los vectores propios y ordenar los valores
  // Se dan A (simétrica 2×2) y dos vectores propios v₁, v₂; la segunda columna de Q ya está. Se arrastran la primera columna
  // de Q (v₁ normalizado) y la diagonal de D (en el orden de las columnas).  params { A, v1, v2, q2: [texto, texto], fichas,
  // metas: [q₁₁, q₂₁, d₁, d₂], mira, trampas, ok }
  const corchetes = (K, x0, x1, y0, y1) => K.pl([[x0 + 6, y0], [x0, y0], [x0, y1], [x0 + 6, y1]], 'lk-cb') + K.pl([[x1 - 6, y0], [x1, y0], [x1, y1], [x1 - 6, y1]], 'lk-cb');
  XG.rotula('lq-arma-q-d', {
    slots: () => [{ x: 206, y: 40, w: 54, h: 36 }, { x: 206, y: 84, w: 54, h: 36 }, { x: 206, y: 150, w: 54, h: 36 }, { x: 270, y: 194, w: 54, h: 36 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 232,
    texto: p => `$\\mathbf{q}_1 = (${tt(p.metas[0])}, ${tt(p.metas[1])})$, $D = \\operatorname{diag}(${tt(p.metas[2])}, ${tt(p.metas[3])})$`,
    fondo(K, p, f) {
      const P = LK.plano({ x0: -5, x1: 5, y0: -5, y1: 5 }, 82, 168, 8.5);
      let h = LK.mat(K, 44, 6, p.A, { et: 'A =' })
        + K.l(P.X(-5), P.Y(0), P.X(5), P.Y(0), 'lm') + K.l(P.X(0), P.Y(-5), P.X(0), P.Y(5), 'lm')
        + LK.flecha(K, P.X(0), P.Y(0), P.X(p.v1[0]), P.Y(p.v1[1]), 'la', '') + LK.flecha(K, P.X(0), P.Y(0), P.X(p.v2[0]), P.Y(p.v2[1]), 'lg', '')
        + K.t(8, 82, `v₁ = ${vtx(p.v1)}`, 's ta', 'start') + K.t(8, 100, `v₂ = ${vtx(p.v2)}`, 's tg', 'start');
      h += K.t(166, 67, 'Q =', 'tm', 'end') + corchetes(K, 172, 300, 18, 106) + K.t(270, 45, p.q2[0], '') + K.t(270, 89, p.q2[1], '')
        + K.t(166, 177, 'D =', 'tm', 'end') + corchetes(K, 172, 300, 128, 216) + K.t(270, 155, '0', '') + K.t(206, 199, '0', '');
      return h + K.f(f, K.t(8, 226, 'A = Q·D·Qᵀ, con Qᵀ·Q = I ✓', 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- la suma espectral: a·P₁ + b·P₂ = A
  // P₁ y P₂ proyectan sobre las rectas de q₁ y q₂. Dos reglas fijan a y b; la elipse y las flechas a·q̂₁, b·q̂₂ responden.
  //   params { A, q: [q1, q2], l: [a, b] solución, ini: [a, b], rng: [min, max], mira, trampa, ok }
  const PP = LK.plano({ x0: -6.2, x1: 6.2, y0: -6.2, y1: 6.2 }, 94, 104, 12.5);
  const proyM = q => { const n = LK.dot(q, q); return [[F.div(q[0] * q[0], n), F.div(q[0] * q[1], n)], [F.div(q[1] * q[0], n), F.div(q[1] * q[1], n)]]; };
  const suma = (p, a, b) => { const P1 = proyM(p.q[0]), P2 = proyM(p.q[1]); return P1.map((r, i) => r.map((x, j) => F.add(F.mul(a, x), F.mul(b, P2[i][j])))); };
  XG.figura('lq-suma-espectral', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: p => [{ k: 'a', min: p.rng[0], max: p.rng[1], paso: 1, et: 'a: lo que se estira sobre q₁' }, { k: 'b', min: p.rng[0], max: p.rng[1], paso: 1, et: 'b: lo que se estira sobre q₂' }],
    ok: (v, p) => suma(p, v.a, v.b).every((r, i) => eqv(r, p.A[i])),
    sol: p => ({ a: p.l[0], b: p.l[1] }),
    texto: p => `$a = ${p.l[0]}$, $b = ${p.l[1]}$: $A = ${p.l[0]}P_1 + (${p.l[1]})P_2$`,
    alto: () => 300,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), M = num(suma(p, a, b)), [q1, q2] = p.q, n1 = Math.hypot(...q1), n2 = Math.hypot(...q2);
      let h = eje(K, PP, q1, 'lm d') + eje(K, PP, q2, 'lm d') + K.l(PP.X(-6.2), PP.Y(0), PP.X(6.2), PP.Y(0), 'ls') + K.l(PP.X(0), PP.Y(-6.2), PP.X(0), PP.Y(6.2), 'ls')
        + elipse(K, PP, [[1, 0], [0, 1]], 'lm d') + elipse(K, PP, M, 'la')
        + LK.flecha(K, PP.X(0), PP.Y(0), PP.X(a * q1[0] / n1), PP.Y(a * q1[1] / n1), 'lg', 'a·q̂₁') + LK.flecha(K, PP.X(0), PP.Y(0), PP.X(b * q2[0] / n2), PP.Y(b * q2[1] / n2), 'lo', 'b·q̂₂', { lado: -1 });
      h += LK.mat(K, 240, 4, p.A, { et: 'A =' }) + K.t(190, 78, `q₁ = ${vtx(q1)}`, 's tg', 'start') + K.t(190, 96, `q₂ = ${vtx(q2)}`, 's to', 'start')
        + K.t(190, 124, 'a·P₁ + b·P₂ =', 's tm', 'start');
      const R = suma(p, a, b), bien = R.every((r, i) => eqv(r, p.A[i]));
      return h + K.f(f, LK.mat(K, 240, 132, R, { cls: (i, j) => (F.eq(R[i][j], p.A[i][j]) ? 'to' : 'tf') }) + K.t(332, 198, bien ? 'la suma da A ✓' : 'la suma no da A ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${v.a}P_1 + (${v.b})P_2 = ${mtex(suma(p, v.a, v.b))}$`,
    aviso: (v, p) => (v.a === p.l[1] && v.b === p.l[0] ? p.trampa : `${p.mira} Con a = ${sg(v.a)} y b = ${sg(v.b)} la casilla de arriba a la izquierda da ${LK.ftxt(suma(p, v.a, v.b)[0][0])}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- el tercer eje en el espacio
  // A simétrica 3×3 con dos vectores propios dados; se arrastran las entradas del tercero (perpendicular a los dos; vale
  // también su opuesto) y su valor propio (por la traza).  params { A, q1, q2, l1, l2, metas: [x, y, z, λ₃], fichas, mira, trampas, ok }
  const opuesto = s => (s === '0' ? '0' : s.startsWith('−') ? s.slice(1) : `−${s}`);
  const juzga3 = (q, p) => {
    const v = q.slice(0, 3).map(l => l[0]), igual = v.every((x, i) => x === p.metas[i]) || v.every((x, i) => x === opuesto(p.metas[i]));
    return [0, 1, 2].map(i => igual || v[i] === p.metas[i]).concat(q[3][0] === p.metas[3]);
  };
  const C3 = LK.p3({ cx: 86, cy: 140, u: 26, az: 35, el: 22 });
  XG.rotula('lq-tercer-eje', {
    slots: () => [{ x: 214, y: 156, w: 40, h: 32 }, { x: 260, y: 156, w: 40, h: 32 }, { x: 306, y: 156, w: 40, h: 32 }, { x: 266, y: 206, w: 56, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 236, juzga: juzga3,
    texto: p => `$\\mathbf{q}_3 = (${p.metas.slice(0, 3).join(', ').replace(/−/g, '-')})$ (o su opuesto) y $\\lambda_3 = ${p.metas[3].replace('−', '-')}$`,
    fondo(K, p, f) {
      const un = (q, s) => { const L = Math.hypot(...q); return q.map(x => x / L * s); };
      const q3 = p.metas.slice(0, 3).map(s => Number(s.replace('−', '-')));
      let h = LK.ejes3(K, C3, 2.4) + LK.flecha3(K, C3, [0, 0, 0], un(p.q1, 2.2), 'la', 'q₁') + LK.flecha3(K, C3, [0, 0, 0], un(p.q2, 2.2), 'lg', 'q₂');
      h += LK.mat(K, 214, 4, p.A, { et: 'A =' })
        + K.t(178, 100, `q₁ = ${vtx(p.q1)}, λ₁ = ${sg(p.l1)}`, 's ta', 'start') + K.t(178, 118, `q₂ = ${vtx(p.q2)}, λ₂ = ${sg(p.l2)}`, 's tg', 'start')
        + K.t(190, 161, 'q₃ =', 'tm', 'end') + K.t(234, 211, 'λ₃ =', 'tm', 'end');
      return h + K.f(f, LK.flecha3(K, C3, [0, 0, 0], un(q3, 2.2), 'lo', 'q₃') + K.t(8, 228, 'q₃ ⟂ q₁ y q₃ ⟂ q₂; λ₁ + λ₂ + λ₃ = traza', 's to', 'start'));
    },
    aviso: (q, p) => { const j = juzga3(q, p), i = j.findIndex(x => !x); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- A·x por partes: proyectar, estirar y sumar
  // Se ve x descompuesto sobre los ejes q₁, q₂ de una simétrica; se arrastra el punto donde cae A·x.
  //   params { A, q: [q1, q2], l: [λ₁, λ₂], x, B: { x0, x1, y0, y1 }, o: [ox, oy, u], ini, mira, trampa, quieto, ok }
  const comp = (p, i) => F.div(LK.dot(p.x, p.q[i]), LK.dot(p.q[i], p.q[i]));
  const Ax = p => LK.av(p.A, p.x);
  XG.figura('lq-estira-componentes', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: p => { const P = LK.plano(p.B, ...p.o); return [{ k: ['x', 'y'], min: [p.B.x0, p.B.y0], max: [p.B.x1, p.B.y1], paso: 1, en: v => [P.X(v.x), P.Y(v.y)], de: (x, y) => [(x - P.ox) / P.u, (P.oy - y) / P.u] }]; },
    ok: (v, p) => eqv([v.x, v.y], Ax(p)),
    sol: p => { const r = Ax(p); return { x: F.val(r[0]), y: F.val(r[1]) }; },
    texto: p => `$A\\mathbf{x} = ${vtex(Ax(p))}$`,
    alto: () => 244, pie: 'Arrastra el punto adonde crees que cae A·x.',
    dib(v, K, p, f) {
      const P = LK.plano(p.B, ...p.o), [q1, q2] = p.q, c = [0, 1].map(i => F.val(comp(p, i))), x = p.x;
      const P1 = [c[0] * q1[0], c[0] * q1[1]], P2 = [c[1] * q2[0], c[1] * q2[1]];
      let h = LK.rejilla(K, P) + eje(K, P, q1, 'lm d') + eje(K, P, q2, 'lm d');
      h += K.l(P.X(P1[0]), P.Y(P1[1]), P.X(x[0]), P.Y(x[1]), 'lg d') + K.l(P.X(P2[0]), P.Y(P2[1]), P.X(x[0]), P.Y(x[1]), 'lg d')
        + K.c(P.X(P1[0]), P.Y(P1[1]), 3, 'fG') + K.c(P.X(P2[0]), P.Y(P2[1]), 3, 'fG')
        + LK.flecha(K, P.X(0), P.Y(0), P.X(x[0]), P.Y(x[1]), 'lg', 'x');
      h += LK.mat(K, 270, 30, p.A) + K.t(301, 20, 'A', 's tm') + K.t(301, 104, `q₁ = ${vtx(q1)}`, 's tm') + K.t(301, 122, `q₂ = ${vtx(q2)}`, 's tm')
        + K.t(301, 144, `λ₁ = ${sg(p.l[0])}`, 's tm') + K.t(301, 162, `λ₂ = ${sg(p.l[1])}`, 's tm');
      const r = Ax(p).map(F.val), S1 = P1.map(z => z * p.l[0]), S2 = P2.map(z => z * p.l[1]), bien = v.x === r[0] && v.y === r[1];
      h += K.f(f, LK.flecha(K, P.X(0), P.Y(0), P.X(S1[0]), P.Y(S1[1]), 'lo', '') + LK.flecha(K, P.X(0), P.Y(0), P.X(S2[0]), P.Y(S2[1]), 'lo', '')
        + K.l(P.X(S1[0]), P.Y(S1[1]), P.X(r[0]), P.Y(r[1]), 'lo d') + K.l(P.X(S2[0]), P.Y(S2[1]), P.X(r[0]), P.Y(r[1]), 'lo d') + K.c(P.X(r[0]), P.Y(r[1]), 6, 'fO')
        + K.t(301, 190, bien ? 'cae ahí ✓' : 'no cae ahí ✗', `s ${bien ? 'to' : 'tf'}`));
      return h + LK.flecha(K, P.X(0), P.Y(0), P.X(v.x), P.Y(v.y), 'la', 'A·x', { lado: -1 });
    },
    lee: (v, p) => `$A\\mathbf{x} = ${p.l[0]} \\cdot ${LK.ftex(comp(p, 0))}\\,\\mathbf{q}_1 + (${p.l[1]}) \\cdot ${LK.ftex(comp(p, 1))}\\,\\mathbf{q}_2 = ${vtex(Ax(p))}$; tu punto: $(${v.x}, ${v.y})$`,
    aviso(v, p) {
      if (v.x === p.x[0] && v.y === p.x[1]) return p.quieto;
      const t = [0, 1].map(i => p.q[0][i] * F.val(comp(p, 0)) * p.l[1] + p.q[1][i] * F.val(comp(p, 1)) * p.l[0]);
      if (v.x === t[0] && v.y === t[1]) return p.trampa;
      return p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------- en movimiento: A^k x sin multiplicar matrices
  // q₁ = (1, 1) y q₂ = (1, −1) son los ejes de A; x = c₁q₁ + c₂q₂. Al soltar, el punto salta k veces: A^k x = c₁λ₁^k q₁ + c₂λ₂^k q₂.
  //   tiro { q, l: [λ₁, λ₂], c: [c₁, c₂], k, i (coordenada pedida: 0 = x, 1 = y), min, max, et }
  const QQ = [[1, 1], [1, -1]];
  const camino = t => [...Array(t.k + 1).keys()].map(j => [0, 1].map(i => t.c[0] * t.l[0] ** j * QQ[0][i] + t.c[1] * t.l[1] ** j * QQ[1][i]));
  const metaP = t => camino(t)[t.k][t.i];
  XG.tiros('lq-potencia-espectral', {
    perilla: t => ({ et: t.et, min: t.min, max: t.max, cara: v => v, lee: v => `${t.i ? 'y' : 'x'} = ${sg(v)}` }),
    meta: t => metaP(t), alto: 236, ms: 1800, pie: 'Fija la coordenada y suelta: el punto salta k veces.',
    dib(t, v, K, p, f) {
      const pts = camino(t), xs = pts.map(q => q[0]).concat(t.i ? [] : [t.min, t.max]), ys = pts.map(q => q[1]).concat(t.i ? [t.min, t.max] : []);
      const x0 = Math.min(0, ...xs) - 1, x1 = Math.max(0, ...xs) + 1, y0 = Math.min(0, ...ys) - 1, y1 = Math.max(0, ...ys) + 1;
      const u = Math.min(300 / (x1 - x0), 180 / (y1 - y0)), P = LK.plano({ x0, x1, y0, y1 }, 20 - x0 * u, 214 + y0 * u, u);
      let h = K.l(P.X(x0), P.Y(0), P.X(x1), P.Y(0), 'lm') + K.l(P.X(0), P.Y(y0), P.X(0), P.Y(y1), 'lm') + eje(K, P, QQ[0], 'ls d') + eje(K, P, QQ[1], 'ls d')
        + K.t(332, 16, `λ₁ = ${sg(t.l[0])} sobre q₁ = (1, 1), λ₂ = ${sg(t.l[1])} sobre q₂ = (1, −1)`, 's tm', 'end')
        + K.c(P.X(pts[0][0]), P.Y(pts[0][1]), 5, 'fG') + K.t(P.X(pts[0][0]) + 8, P.Y(pts[0][1]) - 8, 'x', 's tg', 'start');
      if (v == null) return h;
      h += t.i ? K.l(P.X(x0), P.Y(v), P.X(x1), P.Y(v), 'la d') + K.t(P.X(x1), P.Y(v) - 5, `y = ${sg(v)}`, 's ta', 'end')
        : K.l(P.X(v), P.Y(y0), P.X(v), P.Y(y1), 'la d') + K.t(P.X(v) + 5, P.Y(y1) + 12, `x = ${sg(v)}`, 's ta', 'start');
      const s = f * t.k, j = Math.min(t.k - 1, Math.floor(s)), e = s - j, a = pts[j], b = pts[j + 1], q = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e];
      for (let m = 1; m <= j; m++) h += K.l(P.X(pts[m - 1][0]), P.Y(pts[m - 1][1]), P.X(pts[m][0]), P.Y(pts[m][1]), 'lf') + K.c(P.X(pts[m][0]), P.Y(pts[m][1]), 3, 'fF');
      h += K.l(P.X(a[0]), P.Y(a[1]), P.X(q[0]), P.Y(q[1]), 'lf') + K.c(P.X(q[0]), P.Y(q[1]), 6, 'fF');
      if (f >= 1) { const bien = v === metaP(t); h += K.c(P.X(pts[t.k][0]), P.Y(pts[t.k][1]), 8, bien ? 'fO' : 'fF') + K.t(170, 232, `A${t.k > 1 ? ['', '', '²', '³', '⁴'][t.k] : ''}x = (${pts[t.k].map(sg).join(', ')}) ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`); }
      return h;
    },
    falla(t, v) {
      const m = metaP(t);
      return v < m ? 'Te quedaste corto: cada componente se multiplica por su λ elevado a la k, no por λ una sola vez.'
        : 'Te pasaste: revisa el signo de λ₂ elevado a la k y suma las dos partes.';
    },
    cuenta: t => { const pts = camino(t), r = pts[t.k]; return `$A^{${t.k}}\\mathbf{x} = ${t.c[0]} \\cdot (${t.l[0]})^{${t.k}}\\,\\mathbf{q}_1 ${t.c[1] < 0 ? '-' : '+'} ${Math.abs(t.c[1])} \\cdot (${t.l[1]})^{${t.k}}\\,\\mathbf{q}_2 = (${r.join(', ')})$`; },
  });
})();
