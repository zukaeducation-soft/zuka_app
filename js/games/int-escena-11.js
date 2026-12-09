// Cálculo Integral · juegos de la lección int-11 «Potencias trigonométricas» (spec 2026-12-07-curso-calculo-integral). Con una
// potencia impar se guarda un factor y se usa sen² + cos² = 1; con las dos pares, el ángulo medio (una onda de doble frecuencia
// alrededor de ½); tan y sec van en pareja (1 + tan² = sec²); un producto de ondas se parte en una suma, y en un periodo completo
// las frecuencias distintas son ortogonales. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y
// las piezas XPK; sin lienzo ni colores propios.
(() => {
  const PI = Math.PI;
  const N = (v, d = 3) => INTK.num(v, d);                       // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);           // número para TeX
  const P_ = v => (v < 0 ? `(${T(v)})` : T(v));                  // con paréntesis si es negativo
  // Rótulos del eje x en fracciones de π (marcas cada π/4 o π/2).
  const PIS = { 1: 'π/4', 2: 'π/2', 3: '3π/4', 4: 'π', 5: '5π/4', 6: '3π/2', 7: '7π/4', 8: '2π' };
  const piT = v => PIS[Math.round(v / (PI / 4))] || '';
  // ∫ₐᵇ f por Simpson (n par): basta para comprobar valores exactos a 1e-9.
  const simpson = (f, a, b, n = 2000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
  // Área con signo de g entre a y b: lo de arriba con `pos`, lo de abajo con `neg`.
  const areaSigno = (K, P, g, a, b, pos = 'fa', neg = 'ff') => INTK.area(K, P, x => Math.max(0, g(x)), a, b, pos, () => 0, 160) + INTK.area(K, P, x => Math.min(0, g(x)), a, b, neg, () => 0, 160);
  const piTex = k => (k === 0 ? '0' : k === 1 ? '\\pi' : k === -1 ? '-\\pi' : `${k}\\pi`);
  const piUni = k => (k === 0 ? '0' : k === 1 ? 'π' : k === -1 ? '−π' : `${N(k)}π`);

  // ------------------------------------------------------------------ piezas que se arrastran a una cuenta (guardar un factor)
  // Arriba la integral y sus factores en fichitas; abajo tres lugares con su rótulo. Al comprobar se marca el factor que se guarda,
  // se agrupan los demás y sale la integral en u.   params { titulo, et: [3 rótulos], metas, fichas, mira: [3], trampas, res, ok }
  const SL = [58, 170, 282].map(x => ({ x, y: 150, w: 104, h: 36 }));
  const rotulaCuenta = (name, figura) => XG.rotula(name, {
    slots: () => SL, fichas: p => p.fichas, metas: p => p.metas, alto: () => 208,
    texto: p => `${p.et.map((e, i) => `${e} ${p.metas[i]}`).join('; ')}: $${p.resTex}$`,
    fondo(K, p, f) {
      let h = K.t(170, 18, p.titulo, 'ta') + figura(K, p, f);
      h += SL.map((s, i) => K.t(s.x, 124, p.et[i], 's tm')).join('');
      return h + K.f(f, K.t(170, 198, p.res, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // Potencia impar de sen o cos: una fila de factores; al comprobar uno se aparta (se guarda) y los demás se juntan de a dos.
  //   params extra { tiles: ['sen x', …], guarda (índice del que se guarda), pares: [[i, j, rótulo], …] }
  rotulaCuenta('trigpot-guarda-factor', (K, p, f) => {
    const n = p.tiles.length, w = 40, x0 = 170 - (n * 44 - 4) / 2;
    let h = '';
    p.tiles.forEach((t, i) => {
      const x = x0 + i * 44, sale = i === p.guarda ? 12 * f : 0;
      h += K.r(x, 34 + sale, w, 24, i === p.guarda && f > 0.5 ? 'fo' : 'fn', 4) + K.t(x + w / 2, 50 + sale, t, 's');
    });
    h += K.f(f, p.pares.map(([i, j, et]) => { const a = x0 + i * 44, b = x0 + j * 44 + w; return K.l(a, 64, b, 64, 'lo') + K.t((a + b) / 2, 80, et, 's to'); }).join('')
      + K.t(x0 + p.guarda * 44 + w / 2, 98, 'se guarda', 's to'));
    return h;
  });

  // tan y sec: el triángulo de cateto 1 y ángulo x (lados tan x y sec x) con la identidad y las dos derivadas.
  //   params extra { lineas: [3 renglones a la derecha del triángulo] }
  rotulaCuenta('trigpot-tan-sec', (K, p, f) => {
    const A = [26, 100], B = [126, 100], C = [126, 38];
    let h = K.p([A, B, C], 'fn') + K.l(...A, ...B, 'la gr') + K.l(...B, ...C, 'la gr') + K.l(...A, ...C, 'la gr')
      + K.r(116, 90, 10, 10, 'fn', 0) + K.arc(26, 100, 24, 0, 32, 'lm') + K.t(58, 94, 'x', 's tm')
      + K.t(76, 114, '1', 's tm') + K.t(132, 74, 'tan x', 's tm', 'start') + K.t(70, 62, 'sec x', 's tm', 'end');
    h += p.lineas.map((l, i) => K.t(176, 46 + i * 22, l, `s ${i === 0 ? 'ta' : 'tm'}`, 'start')).join('');
    return h + K.f(f, K.l(176, 54, 300, 54, 'lo'));
  });

  // ------------------------------------------------------------------------ el ángulo medio: armar cos²x como onda de doble frecuencia
  // La meta (fn²x) está dibujada; se arrastra la línea media c (punto en x = π/4, donde cos 2x = 0) y la cresta (punto en x = π,
  // donde la curva vale c + A). La curva del estudiante, c + A·cos 2x, se mueve en vivo.   params { fn: 'cos' | 'sen', c0, A0, c, A }
  const B2 = { x0: 0, x1: 1.25 * PI, y0: -1.6, y1: 2.1 }, C2 = { x: 34, y: 26, w: 280, h: 196 };
  const meta2 = p => (p.fn === 'cos' ? x => Math.cos(x) ** 2 : x => Math.sin(x) ** 2);
  const nom2 = p => (p.fn === 'cos' ? 'cos²x' : 'sen²x'), otro2 = p => (p.fn === 'cos' ? 'sen²x' : 'cos²x');
  const tex2 = p => (p.fn === 'cos' ? '\\cos^2 x' : '\\operatorname{sen}^2 x');
  XG.figura('trigpot-onda-media', {
    ini: p => ({ c: p.c0, A: p.A0 }),
    manijas: () => {
      const P = INTK.plano(B2, C2);
      return [{ k: 'c', min: -0.5, max: 1, paso: 0.25, rot: () => 'c', en: v => [P.X(PI / 4), P.Y(v.c)], de: (x, y) => P.y(y) },
        { k: 'A', min: -1, max: 1, paso: 0.25, rot: () => 'A', en: v => [P.X(PI), P.Y(v.c + v.A)], de: (x, y, v) => P.y(y) - v.c }];
    },
    ok: (v, p) => v.c === p.c && v.A === p.A,
    sol: p => ({ c: p.c, A: p.A }),
    texto: p => `$${tex2(p)} = \\tfrac{1}{2} ${p.A < 0 ? '-' : '+'} \\tfrac{1}{2}\\cos 2x$`,
    alto: () => 240, pie: 'Arrastra c (la línea media) y A (la cresta).',
    dib(v, K, p, f) {
      const P = INTK.plano(B2, C2), bien = v.c === p.c && v.A === p.A;
      let h = INTK.ejes(K, P, { dx: PI / 4, dy: 1, rotx: piT, etx: 'x', ety: 'y' })
        + INTK.curva(K, P, meta2(p), 'la gr') + K.t(P.X(PI / 2), P.Y(meta2(p)(PI / 2)) - 8, nom2(p), 's ta')
        + K.l(P.X(0), P.Y(v.c), P.X(P.x1), P.Y(v.c), 'lm d') + INTK.curva(K, P, x => v.c + v.A * Math.cos(2 * x), 'lf gr')
        + K.t(8, 16, 'tu curva: c + A·cos 2x', 's tf', 'start');
      return h + K.f(f, K.t(332, 16, `${N(v.c)} + ${N(v.A)}·cos 2x ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + (bien ? '' : INTK.curva(K, P, x => p.c + p.A * Math.cos(2 * x), 'lo d')));
    },
    lee: v => `$c + A\\cos 2x = ${T(v.c)} + ${P_(v.A)}\\cos 2x$`,
    aviso(v, p) {
      if (v.c === p.c && v.A === -p.A) return `Esa curva es ${otro2(p)}: el signo de A está al revés. Mira cuánto vale ${nom2(p)} en x = 0.`;
      if (v.c === 2 * p.c && v.A === 2 * p.A) return `Esa curva llega a 2: es 2·${nom2(p)}. Falta el factor ½ del ángulo medio.`;
      if (v.c === 0) return 'Con línea media 0 la curva baja de cero, pero un cuadrado nunca es negativo.';
      if (v.c !== p.c) return `La línea media no cuadra: ${nom2(p)} oscila entre 0 y 1, y su línea media está a la mitad.`;
      return `La línea media va bien; falta la amplitud: en x = 0 tu curva vale c + A y la meta vale ${p.fn === 'cos' ? 1 : 0}.`;
    },
    bien: p => `${nom2(p)} = ½ ${p.A < 0 ? '−' : '+'} ½·cos 2x: una onda de doble frecuencia alrededor de ½.`,
  });

  // ------------------------------------------------------------------------- la altura media: el rectángulo que iguala el área
  // Sobre [0, π] la curva y un rectángulo de base π; se arrastra su altura h. Al comprobar se ve la línea de la altura media.
  //   params { fn: 'c4' | 'sc2', y1, min, max, paso, ini, sol, solTex, areaTex, trampas: { h: aviso } }
  const C3 = { x: 34, y: 30, w: 270, h: 168 };
  const F3 = { c4: x => Math.cos(x) ** 4, sc2: x => (Math.sin(x) * Math.cos(x)) ** 2 };
  const TX3 = { c4: '\\cos^4 x', sc2: '\\operatorname{sen}^2 x\\cos^2 x' }, NO3 = { c4: 'cos⁴x', sc2: 'sen²x cos²x' };
  const p3 = p => INTK.plano({ x0: 0, x1: PI, y0: 0, y1: p.y1 }, C3);
  XG.figura('trigpot-nivel-cuarta', {
    ini: p => ({ h: p.ini }),
    manijas: p => { const P = p3(p); return [{ k: 'h', min: p.min, max: p.max, paso: p.paso, rot: () => 'h', en: v => [P.X(PI), P.Y(v.h)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.h === p.sol,
    sol: p => ({ h: p.sol }),
    texto: p => `$h = ${p.solTex}$: $\\int_0^{\\pi} ${TX3[p.fn]}\\,dx = ${p.areaTex} = \\pi \\cdot ${p.solTex}$`,
    alto: () => 246, pie: 'Arrastra la altura h del rectángulo.',
    dib(v, K, p, f) {
      const P = p3(p), F = F3[p.fn], area = simpson(F, 0, PI), bien = v.h === p.sol;
      let h = INTK.ejes(K, P, { dx: PI / 4, dy: p.y1 > 0.7 ? 0.25 : 0.125, rotx: piT, etx: 'x', ety: 'y' })
        + INTK.area(K, P, F, 0, PI, 'fa') + K.r(P.X(0), P.Y(v.h), P.X(PI) - P.X(0), P.Y(0) - P.Y(v.h), 'fn', 0)
        + K.l(P.X(0), P.Y(v.h), P.X(PI), P.Y(v.h), 'lf gr') + INTK.curva(K, P, F, 'la gr')
        + K.t(8, 16, `curva: ${NO3[p.fn]}`, 's ta', 'start') + K.t(150, 16, `rectángulo: π · ${N(v.h)}`, 's tf', 'start');
      return h + K.f(f, K.l(P.X(0), P.Y(p.sol), P.X(PI), P.Y(p.sol), 'lo d')
        + K.t(332, 238, `área = ${N(area, 3)}; π·h = ${N(PI * v.h, 3)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$\\pi \\cdot ${T(v.h)} = ${T(PI * v.h)}$; $\\int_0^{\\pi} ${TX3[p.fn]}\\,dx = ${p.areaTex} \\approx ${T(simpson(F3[p.fn], 0, PI))}$`,
    aviso: (v, p) => p.trampas[String(v.h)] || (v.h < p.sol ? 'El rectángulo queda corto: la curva encierra más área. Usa el ángulo medio para calcularla.' : 'El rectángulo se pasa: la curva encierra menos área. Usa el ángulo medio para calcularla.'),
    bien: p => `La altura media es ${N(p.sol)}: lo que la curva tiene de más arriba llena lo que le falta abajo.`,
  });

  // ------------------------------------------------------------------------------- el detector de frecuencias: ortogonalidad
  // Una señal hecha de senos y cosenos; se elige la frecuencia n de la sonda sen(nx). Al comprobar se pinta el producto con su área
  // neta en [0, 2π]: solo sobrevive el término sen(nx) de la señal.   params { terms: [[coef, 'sen' | 'cos', k]], s (rótulo), meta, ini, sol }
  const C5a = { x: 34, y: 24, w: 280, h: 62 }, C5b = { x: 34, y: 112, w: 280, h: 72 };
  const sen5 = p => x => p.terms.reduce((s, [a, fn, k]) => s + a * (fn === 'sen' ? Math.sin(k * x) : Math.cos(k * x)), 0);
  const I5 = (p, n) => p.terms.filter(([, fn, k]) => fn === 'sen' && k === n).reduce((s, [a]) => s + a, 0);   // en múltiplos de π
  const amp5 = p => p.terms.reduce((s, [a]) => s + Math.abs(a), 0) + 0.5;
  XG.figura('trigpot-detector', {
    ini: p => ({ n: p.ini }),
    manijas: () => [{ k: 'n', min: 1, max: 6, paso: 1, et: 'frecuencia n de la sonda sen(nx)' }],
    ok: (v, p) => v.n === p.sol,
    sol: p => ({ n: p.sol }),
    texto: p => `$n = ${p.sol}$: $\\int_0^{2\\pi} s(x)\\operatorname{sen}(${p.sol}x)\\,dx = ${piTex(p.meta)}$`,
    alto: () => 236,
    dib(v, K, p, f) {
      const a = amp5(p), S = sen5(p), PA = INTK.plano({ x0: 0, x1: 2 * PI, y0: -a, y1: a }, C5a), PB = INTK.plano({ x0: 0, x1: 2 * PI, y0: -1.25, y1: 1.25 }, C5b);
      const PC = INTK.plano({ x0: 0, x1: 2 * PI, y0: -a, y1: a }, C5b), n = v.n, g = x => S(x) * Math.sin(n * x), k = I5(p, n), bien = n === p.sol;
      let h = K.t(8, 14, `señal: ${p.s}`, 's ta', 'start') + INTK.ejes(K, PA, { dx: PI / 2, dy: 0, rotx: piT, etx: '', ety: '' }) + INTK.curva(K, PA, S, 'la gr');
      h += INTK.ejes(K, PB, { dx: PI / 2, dy: 0, rotx: piT, etx: 'x', ety: '' });
      h += K.f(1 - f, K.t(8, 104, `sonda: sen ${n}x`, 's tf', 'start') + INTK.curva(K, PB, x => Math.sin(n * x), 'lf gr'));
      return h + K.f(f, areaSigno(K, PC, g, 0, 2 * PI) + INTK.curva(K, PC, g, 'lo')
        + K.t(8, 104, `s(x)·sen ${n}x: área neta = ${piUni(k)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$\\int_0^{2\\pi} s(x)\\operatorname{sen}(${v.n}x)\\,dx = ${piTex(I5(p, v.n))}$`,
    aviso(v, p) {
      const k = I5(p, v.n), cos = p.terms.find(([, fn, q]) => fn === 'cos' && q === v.n);
      if (k !== 0) return `Con n = ${v.n} da ${piUni(k)}: sobrevive el término sen ${v.n}x de la señal, con su coeficiente.`;
      if (cos) return `El término ${N(cos[0])}cos ${v.n}x tiene esa frecuencia, pero seno por coseno da 0 en un periodo completo.`;
      return `La señal no tiene un término sen ${v.n}x: cada producto de frecuencias distintas da área neta 0.`;
    },
    bien: (v, p) => `Solo sobrevive el término de la misma frecuencia: ∫ a·sen²(nx) = aπ. Los demás son ortogonales a la sonda.`,
  });

  // ---------------------------------------------------------------------------- producto a suma: dos ondas que lo reconstruyen
  // Se ve sen(mx)·cos(kx); con dos reglas se eligen las frecuencias de ½[sen(ax) + sen(bx)], que se dibuja encima en vivo.
  //   params { m, k, a0, b0 }   (la meta: {a, b} = {m + k, m − k}, en cualquier orden)
  const C6 = { x: 34, y: 26, w: 280, h: 150 };
  const ab6 = p => [p.m + p.k, p.m - p.k];
  const ok6 = (v, p) => { const [s, r] = ab6(p); return (v.a === s && v.b === r) || (v.a === r && v.b === s); };
  XG.figura('trigpot-producto-suma', {
    ini: p => ({ a: p.a0, b: p.b0 }),
    manijas: () => [{ k: 'a', min: 0, max: 10, paso: 1, et: 'frecuencia a de la primera onda' }, { k: 'b', min: 0, max: 10, paso: 1, et: 'frecuencia b de la segunda onda' }],
    ok: ok6,
    sol: p => { const [s, r] = ab6(p); return { a: s, b: r }; },
    texto: p => { const [s, r] = ab6(p); return `$\\operatorname{sen} ${p.m}x\\cos ${p.k}x = \\tfrac{1}{2}[\\operatorname{sen} ${s}x + \\operatorname{sen} ${r}x]$`; },
    alto: () => 282,
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: PI, y0: -1.2, y1: 1.2 }, C6), bien = ok6(v, p), [s, r] = ab6(p);
      let h = INTK.ejes(K, P, { dx: PI / 4, dy: 1, rotx: piT, etx: 'x', ety: '' })
        + INTK.curva(K, P, x => Math.sin(p.m * x) * Math.cos(p.k * x), 'la gr') + K.t(8, 16, `sen ${p.m}x · cos ${p.k}x`, 's ta', 'start')
        + INTK.curva(K, P, x => (Math.sin(v.a * x) + Math.sin(v.b * x)) / 2, 'lf gr d') + K.t(332, 16, `½[sen ${v.a}x + sen ${v.b}x]`, 's tf', 'end');
      return h + K.f(f, K.t(332, 184, bien ? 'las dos curvas coinciden ✓' : `la buena: ½[sen ${s}x + sen ${r}x] ✗`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + (bien ? '' : INTK.curva(K, P, x => (Math.sin(s * x) + Math.sin(r * x)) / 2, 'lo d')));
    },
    lee: v => `$\\tfrac{1}{2}[\\operatorname{sen} ${v.a}x + \\operatorname{sen} ${v.b}x]$`,
    aviso(v, p) {
      const [s, r] = ab6(p), q = [v.a, v.b];
      if ((v.a === p.m && v.b === p.k) || (v.a === p.k && v.b === p.m)) return 'Esas son las frecuencias de los factores. Al multiplicar ondas, las frecuencias se suman y se restan.';
      if (q.includes(p.m * p.k)) return `Las frecuencias no se multiplican (${p.m}·${p.k}): se suman y se restan.`;
      if (q.includes(s)) return 'Una de las dos va bien, la suma de las frecuencias; la otra es su resta.';
      if (q.includes(r)) return 'Una de las dos va bien, la resta de las frecuencias; la otra es su suma.';
      return 'Usa sen A cos B = ½[sen(A + B) + sen(A − B)] con A y B las frecuencias de los factores.';
    },
    bien: () => 'sen A cos B = ½[sen(A + B) + sen(A − B)]: el producto es la mitad de la suma de dos ondas.',
  });

  // ----------------------------------------------------------- en movimiento: el calentador que acumula la energía de su potencia
  // Potencia P(t) = A·fn(wπt)^pot en kW; la energía es el área bajo P (kW·s = kJ). Se fija cuántos segundos queda encendido y al
  // soltar corre el tiempo: el área se pinta y la barra de energía sube hasta la raya de N kJ.
  //   tiro { q, A, fn, pot, w, tex, N, T, Tmax, otra? }
  const CT = { x: 30, y: 30, w: 186, h: 130 }, TQ = { x: 252, y: 30, w: 66, h: 130 };
  const pot7 = t => s => t.A * (t.fn === 'sen' ? Math.sin(t.w * PI * s) : Math.cos(t.w * PI * s)) ** t.pot;
  const E7 = (t, s) => (s > 0 ? Math.round(simpson(pot7(t), 0, s) * 1e6) / 1e6 : 0);
  const Emax = t => E7(t, t.Tmax) * 1.06;
  const yT = (t, e) => TQ.y + TQ.h - e / Emax(t) * TQ.h;
  XG.tiros('trigpot-calentador', {
    perilla: t => ({ et: 'segundos encendido', min: 0, max: t.Tmax, cara: v => v, lee: v => `${v} s` }),
    meta: t => t.T, alto: 200, ms: 1800, pie: 'Fija los segundos y suelta: el calentador se enciende.',
    dib(t, v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: t.Tmax, y0: 0, y1: t.A * 1.12 }, CT), F = pot7(t), s = v == null ? 0 : v * f, Es = E7(t, s);
      let h = INTK.ejes(K, P, { dx: 1, dy: t.A > 10 ? 4 : 2, etx: 't', ety: 'kW' }) + K.t(CT.x, 16, 'potencia P(t)', 's tm', 'start');
      if (s > 0) h += INTK.area(K, P, F, 0, s, 'fa', () => 0, 200);
      h += INTK.curva(K, P, F, 'la gr');
      if (v != null) h += K.l(P.X(s), P.Y(0), P.X(s), P.Y(P.y1), 'lm d');
      h += K.r(TQ.x, TQ.y, TQ.w, TQ.h, 'fn', 4) + K.r(TQ.x, yT(t, Es), TQ.w, TQ.y + TQ.h - yT(t, Es), 'fa', 2)
        + K.l(TQ.x - 6, yT(t, t.N), TQ.x + TQ.w + 6, yT(t, t.N), 'lo gr') + K.t(TQ.x - 8, yT(t, t.N) + 4, `${t.N} kJ`, 's to', 'end')
        + K.t(TQ.x + TQ.w / 2, 16, 'energía', 's tm') + K.t(TQ.x + TQ.w / 2, TQ.y + TQ.h + 16, `${N(Es, 1)} kJ`, 's tm');
      if (v == null) return h;
      const bien = v === t.T;
      return h + K.t(CT.x, 194, `t = ${N(s, 1)} s`, 's tm', 'start') + K.f(f * 3 - 2, K.t(CT.x + CT.w, 194, `a los ${v} s: ${N(E7(t, v), 1)} kJ`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla(t, v) {
      const e = E7(t, v);
      if (Math.abs(e - t.N) < 1e-6) return t.otra;
      if (Math.abs(v * t.A - t.N) < 1e-9) return `Así sería si la potencia fuera siempre ${t.A} kW, el pico. La potencia media es menor.`;
      return `Con ${v} s el calentador entrega ${N(e, 2)} kJ, ${e > t.N ? 'más' : 'menos'} de ${t.N} kJ.`;
    },
    cuenta: t => `$\\int_0^{${t.T}} ${t.tex}\\,dt = ${t.N}$ kJ`,
  });
})();
