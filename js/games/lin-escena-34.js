// Álgebra Lineal · juegos de la lección lin-34 «Mínimos cuadrados» (spec 2026-12-07-curso-algebra-lineal). La recta que mejor se
// ajusta a unos datos se ve como residuos verticales (y sus cuadrados) que se encogen; las ecuaciones normales AᵀAx = Aᵀb; el sistema
// sin solución cuyo mejor punto no es ningún vértice; y el residuo ortogonal a las columnas. Armazones de figura-kit.js (XG.figura,
// XG.rotula, XG.tiros), dibujados con LK y las piezas XPK.
(() => {
  const { F, ftxt, ftex, menos } = LK;
  const sg = n => menos(n);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const r2 = x => Math.round(x * 100) / 100;
  const dec = x => sg(r2(x));
  // Plano de datos con escalas distintas en x y en y: B = { x0, x1, y0, y1 }, ancho en px de x0 a x1 centrado, sy px por unidad.
  const DP = (B, ancho, top, sy, cx = 170) => {
    const sx = ancho / (B.x1 - B.x0), L = cx - ancho / 2;
    return { ...B, sx, sy, X: x => L + (x - B.x0) * sx, Y: y => top + (B.y1 - y) * sy, alto: top + (B.y1 - B.y0) * sy };
  };
  // Mínimos cuadrados de y = a + m·x: [a, m]
  const ajuste = (xs, ys) => {
    const n = xs.length, Sx = xs.reduce((s, x) => s + x, 0), Sy = ys.reduce((s, x) => s + x, 0), Sxx = dot(xs, xs), Sxy = dot(xs, ys), d = n * Sxx - Sx * Sx;
    return [(Sxx * Sy - Sx * Sxy) / d, (n * Sxy - Sx * Sy) / d];
  };
  const sse = (xs, ys, f) => xs.reduce((s, x, i) => s + (ys[i] - f(x)) ** 2, 0);
  const puntos = (K, P, xs, ys) => xs.map((x, i) => K.c(P.X(x), P.Y(ys[i]), 4.5, 'fF')).join('');
  const residuos = (K, P, xs, ys, f, cls = 'lo') => xs.map((x, i) => K.l(P.X(x), P.Y(ys[i]), P.X(x), P.Y(f(x)), cls)).join('');
  const linea = (K, P, f, cls) => K.l(P.X(P.x0), P.Y(f(P.x0)), P.X(P.x1), P.Y(f(P.x1)), cls);

  // ------------------------------------------------- la recta que mejor se ajusta: dos extremos que se arrastran
  // La recta se fija con su altura en x = B.x0 y en x = B.x1 (en medios). Los residuos verticales se ven y la suma de sus
  // cuadrados se lee en vivo; gana la recta de mínimos cuadrados.  v { i, d } (alturas ×2)   params { xs, ys, ini, B, sy }
  const P1 = p => DP(p.B, 252, 28, p.sy);
  const ext = p => { const [a, m] = ajuste(p.xs, p.ys); return [Math.round(2 * (a + m * p.B.x0)), Math.round(2 * (a + m * p.B.x1))]; };
  const fDe = (v, p) => x => v.i / 2 + (v.d / 2 - v.i / 2) * (x - p.B.x0) / (p.B.x1 - p.B.x0);
  XG.figura('lw-recta-residuos', {
    ini: p => ({ i: p.ini[0], d: p.ini[1] }),
    manijas: p => ['i', 'd'].map((k, j) => ({ k, min: 2 * p.B.y0, max: 2 * p.B.y1, paso: 1,
      en: v => { const P = P1(p); return [P.X(j ? p.B.x1 : p.B.x0), P.Y(v[k] / 2)]; }, de: (x, y) => { const P = P1(p); return 2 * (P.Y(0) - y) / P.sy; } })),
    ok: (v, p) => v.i === ext(p)[0] && v.d === ext(p)[1],
    sol: p => ({ i: ext(p)[0], d: ext(p)[1] }),
    texto: p => { const [a, m] = ajuste(p.xs, p.ys); return `$y = ${dec(a)} + ${dec(m)}x$`; },
    alto: p => P1(p).alto + 34, pie: 'Arrastra los dos extremos de la recta.',
    dib(v, K, p, f) {
      const P = P1(p), g = fDe(v, p), [a, m] = ajuste(p.xs, p.ys), b = x => a + m * x, H = P.alto + 34;
      const h = LK.rejilla(K, P) + residuos(K, P, p.xs, p.ys, g, 'la d') + linea(K, P, g, 'la') + puntos(K, P, p.xs, p.ys)
        + K.t(8, 16, `suma de cuadrados de los residuos: ${dec(sse(p.xs, p.ys, g))}`, 's ta', 'start');
      return h + K.f(f, linea(K, P, b, 'lo gr') + residuos(K, P, p.xs, p.ys, b, 'lo')
        + K.t(8, H - 8, `mínimo: y = ${dec(a)} + ${dec(m)}x, suma ${dec(sse(p.xs, p.ys, b))}`, 's to', 'start'));
    },
    lee: (v, p) => `suma de cuadrados $= ${dec(sse(p.xs, p.ys, fDe(v, p)))}$`,
    aviso: (v, p) => {
      const e = sse(p.xs, p.ys, fDe(v, p)), [a, m] = ajuste(p.xs, p.ys), b = sse(p.xs, p.ys, x => a + m * x);
      const sobre = p.xs.filter((x, i) => p.ys[i] > fDe(v, p)(x) + 1e-9).length, bajo = p.xs.filter((x, i) => p.ys[i] < fDe(v, p)(x) - 1e-9).length;
      if (sobre === 0 || bajo === 0) return `Todos los puntos quedan del mismo lado de la recta: la suma de cuadrados (${dec(e)}) baja si la acercas.`;
      return `La suma de cuadrados es ${dec(e)}; hay una recta que la deja en ${dec(b)}. Mueve un extremo y mira si baja.`;
    },
    bien: () => 'Ninguna otra recta deja una suma de cuadrados de los residuos más pequeña: es la recta de mínimos cuadrados.',
  });

  // ----------------------------------------------- las ecuaciones normales: AᵀA y Aᵀb a partir de los datos
  // A tiene una columna de unos y la de los x; b son los y. Se arrastran Σx, Σx², Σy y Σxy.  params { xs, ys, extra }
  const metasN = p => [p.xs.reduce((s, x) => s + x, 0), dot(p.xs, p.xs), p.ys.reduce((s, x) => s + x, 0), dot(p.xs, p.ys)].map(String);
  XG.rotula('lw-arma-normales', {
    slots: () => [{ x: 222, y: 56, w: 40, h: 32 }, { x: 222, y: 96, w: 40, h: 32 }, { x: 304, y: 56, w: 40, h: 32 }, { x: 304, y: 96, w: 40, h: 32 }],
    fichas: p => [...metasN(p), ...p.extra],
    metas: metasN,
    texto: p => { const m = metasN(p); return `$A^TA = \\begin{bmatrix} ${p.xs.length} & ${m[0]} \\\\ ${m[0]} & ${m[1]} \\end{bmatrix}$ y $A^T\\mathbf{b} = (${m[2]}, ${m[3]})$`; },
    alto: () => 236,
    fondo(K, p, f) {
      const m = metasN(p), n = p.xs.length, top = 40, P = DP({ x0: 0, x1: Math.max(...p.xs) + 1, y0: 0, y1: Math.max(...p.ys) + 1 }, 110, 160, 60 / (Math.max(...p.ys) + 1), 80);
      let h = K.t(8, 18, `datos (x, y): ${p.xs.map((x, i) => `(${x}, ${p.ys[i]})`).join(' ')}`, 's tm', 'start')
        + LK.mat(K, 14, top, p.xs.map(x => [1, x]), { et: '', h: 22, w: 26 }) + K.t(40, top - 6, 'A', 's tm') + K.t(100, top + 11 * n + 4, '→', 'tm')
        + K.t(150, 30, 'AᵀA', 's tm') + K.t(304, 30, 'Aᵀb', 's tm')
        + K.pl([[136, 40], [130, 40], [130, 112], [136, 112]], 'lk-cb') + K.pl([[244, 40], [250, 40], [250, 112], [244, 112]], 'lk-cb')
        + K.t(160, 77, n, 'ta') + K.t(160, 117, '↗', 's tm') + K.t(160, 132, 'igual', 's tm')
        + K.pl([[280, 40], [274, 40], [274, 112], [280, 112]], 'lk-cb') + K.pl([[328, 40], [334, 40], [334, 112], [328, 112]], 'lk-cb')
        + K.t(332, 150, 'AᵀA y Aᵀb: productos punto de columnas', 's tm', 'end');
      h += LK.rejilla(K, P, { sin: true }) + puntos(K, P, p.xs, p.ys);
      const [a, mm] = ajuste(p.xs, p.ys);
      return h + K.f(f, linea(K, P, x => a + mm * x, 'lo gr') + K.t(332, 230, `AᵀA x = Aᵀb  →  y = ${dec(a)} + ${dec(mm)}x`, 's to', 'end'));
    },
    aviso: (q, p) => {
      const m = metasN(p), i = m.findIndex((x, k) => q[k][0] !== x), g = q[i][0], Sx = +m[0];
      if (i === 1 && g === String(Sx * Sx)) return 'Eso es (Σx)²: la entrada de abajo es Σx², la suma de los cuadrados.';
      if (i === 0 && g === String(p.xs.length)) return 'n ya está arriba a la izquierda: al lado va la suma de los x.';
      return ['Arriba a la derecha va (fila de unos)·(columna de x) = Σx.', 'Abajo a la derecha va (columna de x)·(columna de x) = Σx².',
        'La primera entrada de Aᵀb es (fila de unos)·b = Σy.', 'La segunda entrada de Aᵀb es (columna de x)·b = Σxy.'][i];
    },
    bien: () => 'AᵀA y Aᵀb salen de productos punto entre columnas: con ellos se resuelve el sistema normal y aparece la recta.',
  });

  // ------------------------------------ un sistema sin solución: el punto que menos falla no es ningún vértice
  // Tres rectas aᵢ·x = bᵢ en el plano (x₁, x₂) que no tienen punto común. Se arrastra x y se lee ‖Ax − b‖² en vivo.
  //   v { x, y }   params { A (3×2), b, ini, B, px }
  const xhat = p => {
    const col = j => p.A.map(r => r[j]), c0 = col(0), c1 = col(1), M = [[dot(c0, c0), dot(c0, c1)], [dot(c1, c0), dot(c1, c1)]], c = [dot(c0, p.b), dot(c1, p.b)];
    const d = M[0][0] * M[1][1] - M[0][1] * M[1][0];
    return [(M[1][1] * c[0] - M[0][1] * c[1]) / d, (M[0][0] * c[1] - M[1][0] * c[0]) / d];
  };
  const res = (p, x) => p.A.map((r, i) => p.b[i] - dot(r, x));
  const PI = p => LK.plano(p.B, 170 - (p.B.x0 + p.B.x1) / 2 * p.px, 28 + p.B.y1 * p.px, p.px);
  const altoI = p => 28 + (p.B.y1 - p.B.y0) * p.px + 54;
  const eqTxt = (r, b) => `${r[0] ? `${r[0] === 1 ? '' : sg(r[0])}x₁` : ''}${r[1] ? `${r[0] ? (r[1] < 0 ? ' − ' : ' + ') : (r[1] < 0 ? '−' : '')}${Math.abs(r[1]) === 1 ? '' : Math.abs(r[1])}x₂` : ''} = ${sg(b)}`;
  XG.figura('lw-sistema-imposible', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: p => [{ k: ['x', 'y'], min: [p.B.x0, p.B.y0], max: [p.B.x1, p.B.y1], paso: 1, rot: () => 'x',
      en: v => { const P = PI(p); return [P.X(v.x), P.Y(v.y)]; }, de: (x, y) => { const P = PI(p); return [(x - P.ox) / P.u, (P.oy - y) / P.u]; } }],
    ok: (v, p) => v.x === xhat(p)[0] && v.y === xhat(p)[1],
    sol: p => ({ x: xhat(p)[0], y: xhat(p)[1] }),
    texto: p => `$\\hat{\\mathbf{x}} = (${xhat(p).join(', ')})$`,
    alto: altoI, pie: 'Arrastra el punto x.',
    dib(v, K, p, f) {
      const P = PI(p), H = altoI(p), cls = ['lg', 'lf', 'lm'], r = res(p, [v.x, v.y]);
      let h = LK.rejilla(K, P);
      p.A.forEach((a, i) => {
        const d = [-a[1], a[0]], q = Math.abs(a[0]) > Math.abs(a[1]) ? [p.b[i] / a[0], 0] : [0, p.b[i] / a[1]];
        const ts = [];
        for (const [k, lo, hi] of [[0, P.x0, P.x1], [1, P.y0, P.y1]]) if (d[k]) ts.push([(lo - q[k]) / d[k], (hi - q[k]) / d[k]].sort((s, t) => s - t));
        const t0 = Math.max(...ts.map(t => t[0])), t1 = Math.min(...ts.map(t => t[1]));
        h += K.l(P.X(q[0] + t0 * d[0]), P.Y(q[1] + t0 * d[1]), P.X(q[0] + t1 * d[0]), P.Y(q[1] + t1 * d[1]), cls[i]);
        h += K.t(8 + i * 110, H - 30, eqTxt(a, p.b[i]), `s ${['tg', 'tf', 'tm'][i]}`, 'start');
      });
      h += K.t(8, H - 10, `‖Ax − b‖² = ${r.map(x => (x < 0 ? `(${sg(x)})²` : `${x}²`)).join(' + ')} = ${dot(r, r)}`, 's ta', 'start');
      const s = xhat(p), rs = res(p, s);
      return h + K.f(f, K.c(P.X(s[0]), P.Y(s[1]), 6, 'fO') + K.t(P.X(s[0]) + 10, P.Y(s[1]) - 8, `x̂, error ${r2(dot(rs, rs))}`, 's to', 'start'));
    },
    lee: (v, p) => { const r = res(p, [v.x, v.y]); return `$\\|A\\mathbf{x} - \\mathbf{b}\\|^2 = ${dot(r, r)}$`; },
    aviso: (v, p) => {
      const r = res(p, [v.x, v.y]), cero = r.filter(x => !x).length, s = res(p, xhat(p));
      if (cero >= 2) return `Ahí se cumplen dos ecuaciones, pero la tercera falla por ${Math.abs(r.find(x => x))}: el error total (${dot(r, r)}) no es el menor.`;
      return `El error ‖Ax − b‖² = ${dot(r, r)}; hay un punto donde baja a ${r2(dot(s, s))}. Repartir el error entre las tres ecuaciones sale mejor.`;
    },
    bien: () => 'Ningún punto cumple las tres ecuaciones, pero este hace mínimo ‖Ax − b‖²: es la solución de AᵀAx = Aᵀb.',
  });

  // ------------------------------------------------- el residuo: lo que la recta no alcanza, ortogonal a las columnas
  // Datos y recta ajustada y = c₀ + c₁x ya dados; se arrastran las componentes de r = b − Ax̂ y ‖r‖².  params { xs, ys, c, extra }
  const metasR = p => { const r = p.ys.map((y, i) => y - p.c[0] - p.c[1] * p.xs[i]); return [...r.map(sg), String(dot(r, r))]; };
  XG.rotula('lw-mide-error', {
    slots: p => [...p.xs.map((x, i) => ({ x: 296, y: 46 + i * 40, w: 48, h: 32 })), { x: 296, y: 46 + p.xs.length * 40 + 8, w: 56, h: 32 }],
    fichas: p => [...metasR(p), ...p.extra],
    metas: metasR,
    texto: p => { const m = metasR(p); return `$\\mathbf{r} = (${m.slice(0, -1).join(', ')})$, $\\|\\mathbf{r}\\|^2 = ${m[m.length - 1]}$`; },
    alto: p => 46 + p.xs.length * 40 + 8 + 46,
    fondo(K, p, f) {
      const n = p.xs.length, Ymax = Math.max(...p.ys, ...p.xs.map(x => p.c[0] + p.c[1] * x)) + 1, H = 46 + n * 40 + 54;
      const P = DP({ x0: Math.min(0, ...p.xs) - 0.5, x1: Math.max(...p.xs) + 0.5, y0: 0, y1: Ymax }, 130, 44, (H - 84) / Ymax, 82);
      const g = x => p.c[0] + p.c[1] * x;
      let h = K.t(8, 18, `recta ajustada: y = ${sg(p.c[0])} + ${sg(p.c[1])}x`, 's ta', 'start') + K.t(8, 32, 'r = b − Ax̂ : dato menos recta', 's tm', 'start')
        + LK.rejilla(K, { ...P, x0: Math.ceil(P.x0), x1: Math.floor(P.x1) }, { sin: true }) + linea(K, P, g, 'la') + residuos(K, P, p.xs, p.ys, g, 'lo d') + puntos(K, P, p.xs, p.ys);
      p.xs.forEach((x, i) => { h += K.t(268, 51 + i * 40, `x = ${x}: ${p.ys[i]} − ${sg(g(x))} =`, 's tm', 'end'); });
      h += K.t(262, 46 + n * 40 + 13, '‖r‖² =', 'tm', 'end');
      const r = p.ys.map((y, i) => y - g(p.xs[i]));
      return h + K.f(f, K.t(8, H - 8, `r·(1, …, 1) = ${r.reduce((s, x) => s + x, 0)} y r·x = ${dot(r, p.xs)}: r ⊥ columnas`, 's to', 'start'));
    },
    aviso: (q, p) => {
      const m = metasR(p), i = m.findIndex((x, k) => q[k][0] !== x), g = q[i][0], n = p.xs.length;
      if (i < n && g === sg(-Number(m[i].replace('−', '-')))) return 'El residuo es dato menos recta, b − Ax̂: cuida el signo.';
      return i < n ? 'Calcula la altura de la recta en ese x y réstala del dato.' : '‖r‖² es la suma de los cuadrados de las componentes del residuo.';
    },
    bien: () => 'El residuo de mínimos cuadrados es ortogonal a las columnas de A: por eso Aᵀ(b − Ax̂) = 0.',
  });

  // --------------------------------------------- ajustar una parábola y = a + c·x²: también es mínimos cuadrados
  // Dos perillas (a y c, enteros); la curva y sus residuos se ven en vivo.  v { a, c }   params { xs, ys, ini, ra, rc, B, sy }
  const parab = p => {
    const X2 = p.xs.map(x => x * x), n = p.xs.length, S2 = X2.reduce((s, x) => s + x, 0), S4 = dot(X2, X2), Sy = p.ys.reduce((s, x) => s + x, 0), S2y = dot(X2, p.ys), d = n * S4 - S2 * S2;
    return [(S4 * Sy - S2 * S2y) / d, (n * S2y - S2 * Sy) / d];
  };
  const P5 = p => DP(p.B, 240, 26, p.sy);
  const curva = (K, P, g, cls) => { const pts = []; for (let k = 0; k <= 60; k++) { const x = P.x0 + (P.x1 - P.x0) * k / 60, y = g(x); if (y <= P.y1 + 0.01 && y >= P.y0 - 0.01) pts.push([P.X(x), P.Y(y)]); } return pts.length > 1 ? K.pl(pts, cls) : ''; };
  XG.figura('lw-ajusta-parabola', {
    ini: p => ({ a: p.ini[0], c: p.ini[1] }),
    manijas: p => [{ k: 'a', min: p.ra[0], max: p.ra[1], paso: 1, et: 'a, la altura en x = 0' }, { k: 'c', min: p.rc[0], max: p.rc[1], paso: 1, et: 'c, cuánto se abre' }],
    ok: (v, p) => v.a === parab(p)[0] && v.c === parab(p)[1],
    sol: p => ({ a: parab(p)[0], c: parab(p)[1] }),
    texto: p => `$y = ${parab(p)[0]} + ${parab(p)[1]}x^2$`,
    alto: p => P5(p).alto + 8 + 88 + 18,
    dib(v, K, p, f) {
      const P = P5(p), g = x => v.a + v.c * x * x, [a, c] = parab(p), b = x => a + c * x * x;
      let h = LK.rejilla(K, P) + residuos(K, P, p.xs, p.ys, x => Math.max(P.y0, Math.min(P.y1, g(x))), 'la d') + curva(K, P, g, 'la') + puntos(K, P, p.xs, p.ys)
        + K.t(8, 16, `y = ${sg(v.a)} + ${sg(v.c)}x²   suma de cuadrados: ${sse(p.xs, p.ys, g)}`, 's ta', 'start');
      return h + K.f(f, curva(K, P, b, 'lo gr') + K.t(332, 16, '', 's to', 'end') + K.t(8, P.alto + 14, `columnas de A: (1, …, 1) y (x²): mínimo ${sse(p.xs, p.ys, b)}`, 's to', 'start'));
    },
    lee: (v, p) => `suma de cuadrados $= ${sse(p.xs, p.ys, x => v.a + v.c * x * x)}$`,
    aviso: (v, p) => {
      const e = sse(p.xs, p.ys, x => v.a + v.c * x * x), [a, c] = parab(p);
      if (v.a === a) return `a ya está bien; con c = ${sg(v.c)} la suma de cuadrados es ${e}. Ajusta cuánto se abre.`;
      if (v.c === c) return `c ya está bien; con a = ${sg(v.a)} la suma de cuadrados es ${e}. Sube o baja la curva.`;
      return `La suma de cuadrados es ${e}: hay una parábola que la deja en ${sse(p.xs, p.ys, x => a + c * x * x)}.`;
    },
    bien: () => 'La curva no tiene que ser recta: basta que sea combinación de columnas fijas (aquí 1 y x²) para usar mínimos cuadrados.',
  });

  // ------------------------------------------- una recta por el origen y = m·x: los residuos al cuadrado son áreas
  // Se arrastra el extremo de la recta (m en medios); cada residuo dibuja su cuadrado. Gana m = Σxy / Σx².
  //   v { k } (m = k/2)   params { xs, ys, ini, kmax, B, sy }
  const mSol = p => 2 * dot(p.xs, p.ys) / dot(p.xs, p.xs);
  const P6 = p => DP(p.B, 230, 26, p.sy);
  XG.figura('lw-pendiente-origen', {
    ini: p => ({ k: p.ini }),
    manijas: p => [{ k: 'k', min: 0, max: p.kmax, paso: 1, en: v => { const P = P6(p); return [P.X(p.B.x1), P.Y(v.k / 2 * p.B.x1)]; },
      de: (x, y) => { const P = P6(p); return 2 * (P.Y(0) - y) / P.sy / p.B.x1; } }],
    ok: (v, p) => v.k === mSol(p),
    sol: p => ({ k: mSol(p) }),
    texto: p => `$m = \\tfrac{\\sum xy}{\\sum x^2} = \\tfrac{${dot(p.xs, p.ys)}}{${dot(p.xs, p.xs)}} = ${ftex(F(mSol(p), 2))}$`,
    alto: p => P6(p).alto + 30, pie: 'Gira la recta desde su extremo.',
    dib(v, K, p, f) {
      const P = P6(p), m = v.k / 2, g = x => m * x, ms = mSol(p) / 2;
      let h = LK.rejilla(K, P);
      p.xs.forEach((x, i) => {
        const r = p.ys[i] - g(x), lado = Math.abs(r) * P.sy, X = P.X(x), Y = P.Y(p.ys[i]);
        if (lado > 0.5) h += K.r(X, Math.min(Y, P.Y(g(x))), Math.min(lado, 336 - X), lado, 'fh', 0);
      });
      h += residuos(K, P, p.xs, p.ys, g, 'la') + K.l(P.X(0), P.Y(0), P.X(p.B.x1), P.Y(g(p.B.x1)), 'la') + puntos(K, P, p.xs, p.ys)
        + K.t(8, 16, `m = ${ftxt(F(v.k, 2))}   área de los cuadrados: ${dec(sse(p.xs, p.ys, g))}`, 's ta', 'start');
      return h + K.f(f, K.l(P.X(0), P.Y(0), P.X(p.B.x1), P.Y(ms * p.B.x1), 'lo gr') + K.t(8, P.alto + 22, `m = Σxy / Σx² = ${dot(p.xs, p.ys)}/${dot(p.xs, p.xs)}: área mínima ${dec(sse(p.xs, p.ys, x => ms * x))}`, 's to', 'start'));
    },
    lee: (v, p) => `$m = ${ftex(F(v.k, 2))}$: área $= ${dec(sse(p.xs, p.ys, x => v.k / 2 * x))}$`,
    aviso: (v, p) => {
      const e = sse(p.xs, p.ys, x => v.k / 2 * x), b = sse(p.xs, p.ys, x => mSol(p) / 2 * x);
      return `Los cuadrados suman ${dec(e)}; ${v.k < mSol(p) ? 'si la recta sube un poco' : 'si la recta baja un poco'} el área total baja hasta ${dec(b)}.`;
    },
    bien: () => 'Con esa pendiente la suma de las áreas de los cuadrados es la menor posible: m = Σxy / Σx².',
  });

  // --------------------------------------- en movimiento: la recta por el origen gira hasta la pendiente elegida
  // tiro { q, xs, ys }: meta m = Σxy / Σx² (entero). Al soltar la recta gira y se ven los residuos.
  const mT = t => dot(t.xs, t.ys) / dot(t.xs, t.xs);
  const PT = DP({ x0: -3, x1: 3, y0: -7, y1: 7 }, 250, 26, 11);
  XG.tiros('lw-vuela-ajuste', {
    perilla: () => ({ et: 'm: pendiente de la recta y = m·x', min: 0, max: 5, cara: v => v, lee: v => `m = ${v}` }),
    meta: t => Math.round(mT(t)), alto: 196, ms: 1600, pie: 'Fija la pendiente y suelta.',
    dib(t, v, K, p, f) {
      let h = LK.rejilla(K, { ...PT }, { sin: true }) + puntos(K, PT, t.xs, t.ys);
      if (v == null) return h;
      const g = Math.min(1, f * 1.3), m = v * g, bien = v === Math.round(mT(t)), fn = x => m * x;
      h += residuos(K, PT, t.xs, t.ys, fn, 'la d') + K.l(PT.X(-3), PT.Y(-3 * m), PT.X(3), PT.Y(3 * m), f >= 1 ? (bien ? 'lo' : 'lf') : 'la');
      return h + K.f(f * 3 - 2, K.t(332, 16, `suma de cuadrados ${sse(t.xs, t.ys, x => v * x)}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => `Con m = ${v} la suma de cuadrados es ${sse(t.xs, t.ys, x => v * x)}; con otra pendiente es ${sse(t.xs, t.ys, x => Math.round(mT(t)) * x)}.`,
    cuenta: t => `$m = \\tfrac{\\sum xy}{\\sum x^2} = \\tfrac{${dot(t.xs, t.ys)}}{${dot(t.xs, t.xs)}} = ${Math.round(mT(t))}$`,
  });
})();
