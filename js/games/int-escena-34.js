// Cálculo Integral · juegos de la lección int-34 «Series alternantes» (spec 2026-12-07-curso-calculo-integral). Una serie
// alternante Σ(−1)ⁿ⁺¹bₙ converge si bₙ baja (desde algún n) y bₙ → 0 (Leibniz); su suma queda entre dos sumas parciales seguidas,
// así que el error de Sₙ es menor que el primer término omitido bₙ₊₁; converge absolutamente si Σbₙ converge y condicionalmente
// si no, y una condicional reordenada cambia de suma. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con
// INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 2) => INTK.num(v, d);                          // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);               // número para TeX
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = n => String(n).split('').map(c => SUB[+c]).join('');
  const pol = (c, n) => c.reduce((s, a, i) => s + a * n ** i, 0);
  const cociente = p => n => pol(p.num, n) / pol(p.den, n);        // bₙ = (polinomio)/(polinomio) en n
  const parcial = (b, n) => { let s = 0; for (let k = 1; k <= n; k++) s += (k % 2 ? 1 : -1) * b(k); return s; };
  const marca = (K, bien, s, x = 332, y = 16) => K.t(x, y, `${s} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end');

  // ------------------------------------------------------------------------------- el salto final: bₙ no va a 0
  // Los términos bₙ como puntos; se arrastra una línea horizontal a la altura a la que se acercan. Al comprobar sale el límite y el
  // veredicto: si no es 0, las sumas parciales saltan para siempre y la serie diverge aunque alterne.
  //   params { num, den (bₙ en n), eb, L (límite), Ltex, mx, paso, nmax, cero, mira, ok }
  const C1 = { x: 34, y: 30, w: 250, h: 186 };
  const plano1 = p => INTK.plano({ x0: 0, x1: p.nmax + 1, y0: 0, y1: p.mx }, C1);
  XG.figura('alternante-salto-final', {
    ini: p => ({ L: p.mx }),
    manijas: p => { const P = plano1(p); return [{ k: 'L', min: 0, max: p.mx, paso: p.paso, rot: () => 'L', en: v => [P.X(p.nmax + 1) + 20, P.Y(v.L)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.L === p.L,
    sol: p => ({ L: p.L }),
    texto: p => `$\\lim b_n = ${p.Ltex} \\neq 0$: los saltos no se achican y la serie diverge`,
    alto: () => 250, pie: 'Arrastra la línea L a la altura a la que se acercan los puntos.',
    dib(v, K, p, f) {
      const P = plano1(p), b = cociente(p), bien = v.L === p.L;
      let h = INTK.ejes(K, P, { dx: 2, dy: p.paso * 2, etx: 'n', ety: 'bₙ', rejilla: true });
      for (let n = 1; n <= p.nmax; n++) h += K.c(P.X(n), P.Y(b(n)), 4, 'fa');
      h += K.l(P.X(0), P.Y(v.L), P.X(p.nmax + 1) + 20, P.Y(v.L), 'lo gr d') + K.t(8, 16, `bₙ = ${p.eb}`, 's ta', 'start');
      return h + K.f(f, K.l(P.X(0), P.Y(p.L), P.X(p.nmax + 1), P.Y(p.L), 'lg gr') + K.t(P.X(p.nmax + 1), P.Y(p.L) - 8, `lím = ${p.Ltex}`, 's tg', 'end')
        + K.t(8, 240, `Sₙ salta ±${p.Ltex} sin parar: diverge`, 's tf', 'start') + marca(K, bien, `L = ${N(v.L)}`));
    },
    lee: (v, p) => `Tu línea: $L = ${T(v.L)}$; $\\lim b_n = ${p.Ltex}$`,
    aviso: (v, p) => (v.L === 0 ? p.cero : p.mira),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- desde dónde bajan: la condición de Leibniz
  // Las barras bₙ; se arrastra la bandera al primer n desde el que ya nunca suben. Al comprobar se marcan los pasos en que suben.
  //   params { num, den, eb, nmax, mx (bandera máxima), sol, ok }
  const C2 = { x: 34, y: 40, w: 280, h: 150 };
  const plano2 = p => { const b = cociente(p); let hi = 0; for (let n = 1; n <= p.nmax; n++) hi = Math.max(hi, b(n)); return INTK.plano({ x0: 0.3, x1: p.nmax + 0.7, y0: 0, y1: hi * 1.2 }, C2); };
  const sube = (p, desde) => { const b = cociente(p); for (let k = desde; k < p.nmax + 6; k++) if (b(k + 1) > b(k)) return k; return 0; };
  XG.figura('alternante-desde', {
    ini: p => ({ N: p.mx }),
    manijas: p => { const P = plano2(p); return [{ k: 'N', min: 1, max: p.mx, paso: 1, rot: () => 'N', en: v => [P.X(v.N), P.Y(0) + 34], de: x => P.x(x) }]; },
    ok: (v, p) => v.N === p.sol,
    sol: p => ({ N: p.sol }),
    texto: p => { const b = cociente(p), s = p.sol; return `Desde $n = ${s}$: $b_{${s - 1}} \\approx ${T(b(s - 1))} < b_{${s}} \\approx ${T(b(s))}$, y de ahí en adelante $b_{n+1} \\le b_n$`; },
    alto: () => 250, pie: 'Arrastra la bandera N al primer n desde el que las barras ya no suben.',
    dib(v, K, p, f) {
      const P = plano2(p), b = cociente(p), n0 = Math.round(v.N), bien = v.N === p.sol, w = (P.X(1) - P.X(0)) * 0.6;
      let h = INTK.ejes(K, P, { dx: 1, dy: 0, etx: 'n', ety: '' }) + K.t(8, 16, `bₙ = ${p.eb}`, 's ta', 'start');
      for (let n = 1; n <= p.nmax; n++) h += K.r(P.X(n) - w / 2, P.Y(b(n)), w, P.Y(0) - P.Y(b(n)), n >= n0 ? 'fa' : 'fn', 2);
      h += K.l(P.X(n0) - w / 2 - 3, P.Y(0) + 20, P.X(n0) - w / 2 - 3, P.Y(P.y1), 'lo d');
      let r = '';
      for (let n = 1; n < p.nmax; n++) if (b(n + 1) > b(n)) r += K.l(P.X(n), P.Y(b(n)) - 6, P.X(n + 1), P.Y(b(n + 1)) - 6, 'lf gr');
      const s = p.sol;
      r += K.t(8, 32, `b${sub(s - 1)} ≈ ${N(b(s - 1), 3)} < b${sub(s)} ≈ ${N(b(s), 3)} > b${sub(s + 1)} ≈ ${N(b(s + 1), 3)}`, 's to', 'start');
      return h + K.f(f, r + marca(K, bien, `N = ${n0}`));
    },
    lee: (v, p) => { const b = cociente(p), n = Math.round(v.N); return `$b_{${n}} \\approx ${T(b(n))}$, $b_{${n + 1}} \\approx ${T(b(n + 1))}$`; },
    aviso: (v, p) => {
      const b = cociente(p);
      if (v.N < p.sol) { const k = sube(p, v.N); return `De n = ${k} a n = ${k + 1} todavía suben: b${sub(k)} ≈ ${N(b(k), 3)} < b${sub(k + 1)} ≈ ${N(b(k + 1), 3)}.`; }
      return `Desde n = ${v.N} sí bajan, pero ya bajaban desde antes: busca el primer n desde el que nunca vuelven a subir.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- la horquilla: S entre dos sumas seguidas
  // Las sumas parciales S₁ … Sₙ en escalera (cada fila es un salto). Se arrastran a y b a dos de ellas para encerrar la suma S en el
  // intervalo más estrecho. Al comprobar sale S y el ancho de la horquilla.   params { c, d (bₙ = 1/(c·n + d)), eb, n, S, eS, Stex, ok }
  const bh = p => n => 1 / (p.c * n + p.d);
  const sumas = p => { const b = bh(p), s = [0]; for (let k = 1; k <= p.n; k++) s.push(s[k - 1] + (k % 2 ? 1 : -1) * b(k)); return s; };
  const plano3 = p => { const s = sumas(p).slice(1); const lo = Math.min(...s, p.S), hi = Math.max(...s, p.S), m = (hi - lo) * 0.12; return INTK.plano({ x0: lo - m, x1: hi + m, y0: 0, y1: 1 }, { x: 24, y: 0, w: 292, h: 1 }); };
  const filaY = (p, k) => 40 + (k - 1) * Math.min(30, 160 / p.n);
  const solH = p => (p.n % 2 ? { a: p.n - 1, b: p.n } : { a: p.n, b: p.n - 1 });
  XG.figura('alternante-horquilla', {
    ini: () => ({ a: 1, b: 2 }),
    manijas: p => {
      const P = plano3(p), s = sumas(p);
      const cerca = (x, y) => { let m = 1, dm = Infinity; for (let k = 1; k <= p.n; k++) { const d = Math.hypot(P.X(s[k]) - x, filaY(p, k) - y); if (d < dm) { dm = d; m = k; } } return m; };
      return ['a', 'b'].map(q => ({ k: q, min: 1, max: p.n, paso: 1, rot: () => q, en: v => [P.X(s[Math.round(v[q])]), filaY(p, Math.round(v[q]))], de: (x, y) => cerca(x, y) }));
    },
    ok: (v, p) => { const s = solH(p); return v.a === s.a && v.b === s.b; },
    sol: p => solH(p),
    texto: p => { const s = solH(p); return `$S_{${s.a}} < S < S_{${s.b}}$: la horquilla mide $b_{${p.n}} = ${T(bh(p)(p.n))}$ y $S = ${p.Stex} \\approx ${T(p.S)}$`; },
    alto: () => 250, pie: 'Arrastra a y b a dos sumas parciales: a la de la izquierda y b la de la derecha.',
    dib(v, K, p, f) {
      const P = plano3(p), s = sumas(p), a = Math.round(v.a), bb = Math.round(v.b), yE = 226;
      const s0 = solH(p), bien = v.a === s0.a && v.b === s0.b;
      let h = K.l(24, yE, 316, yE, 'lm') + K.t(8, 16, `Σ(−1)ⁿ⁺¹·${p.eb}`, 's ta', 'start');
      for (const t of INTK.marcas(P.x0, P.x1, 0.1)) h += K.l(P.X(t), yE - 3, P.X(t), yE + 3, 'lm') + K.t(P.X(t), yE + 16, N(t, 1), 's tm');
      const x1 = Math.min(P.X(s[a]), P.X(s[bb])), x2 = Math.max(P.X(s[a]), P.X(s[bb]));
      h += K.r(x1, yE - 8, Math.max(1, x2 - x1), 16, 'fn', 0);
      for (let k = 1; k <= p.n; k++) {
        const y = filaY(p, k), xa = P.X(Math.max(P.x0, s[k - 1])), xb = P.X(s[k]);
        h += K.l(xa, y, xb, y, 'lm') + K.c(xb, y, 4, 'fa') + K.t(xb + (k % 2 ? 10 : -10), y + 4, `S${sub(k)}`, 's ta', k % 2 ? 'start' : 'end');
      }
      for (const k of [a, bb]) h += K.l(P.X(s[k]), filaY(p, k), P.X(s[k]), yE, 'lo d');
      return h + K.f(f, K.l(P.X(p.S), 30, P.X(p.S), yE + 4, 'lg gr') + K.t(P.X(p.S), yE - 12, `S = ${p.eS}`, 's tg')
        + marca(K, bien, `ancho ${N(Math.abs(s[a] - s[bb]), 3)}`));
    },
    lee: (v, p) => { const s = sumas(p), a = Math.round(v.a), b = Math.round(v.b); return `$S_{${a}} \\approx ${T(s[a])}$, $S_{${b}} \\approx ${T(s[b])}$; $S \\approx ${T(p.S)}$`; },
    aviso: (v, p) => {
      const s = sumas(p), a = s[v.a], b = s[v.b], adentro = Math.min(a, b) < p.S && p.S < Math.max(a, b);
      if (v.a === v.b) return 'a y b están en la misma suma parcial: así no encierras nada.';
      if (a > b) return 'Al revés: a va en la suma de la izquierda (la menor) y b en la de la derecha.';
      if (!adentro) return 'La suma S no queda ahí. Tras cada salto la suma parcial se pasa al otro lado de S: S queda entre dos sumas seguidas.';
      if (Math.abs(v.a - v.b) === 1) return 'S sí queda entre esas dos sumas seguidas, pero las dos últimas la encierran más cerca: cada salto achica la horquilla.';
      return 'Esas sumas sí encierran S, pero hay dos sumas seguidas que la encierran más cerca.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- absoluta o condicional: el exponente p
  // Σ(−1)ⁿ⁺¹/nᵖ arriba (sus sumas parciales) y Σ1/nᵖ abajo. Se desliza p. Al comprobar se dice qué hace cada una y el veredicto.
  //   params { mn, mx, paso, sol, ini, ok }
  const CA = { x: 34, y: 28, w: 280, h: 76 }, CB = { x: 34, y: 122, w: 280, h: 76 };
  const veredicto = p => (p <= 0 ? 'diverge' : p <= 1 ? 'condicional' : 'absoluta');
  XG.figura('alternante-perilla-p', {
    ini: p => ({ p: p.ini }),
    manijas: p => [{ k: 'p', min: p.mn, max: p.mx, paso: p.paso, et: 'exponente p' }],
    ok: (v, p) => v.p === p.sol,
    sol: p => ({ p: p.sol }),
    texto: p => `$p = ${p.sol}$: $\\sum \\tfrac{(-1)^{n+1}}{n}$ converge por Leibniz y $\\sum \\tfrac{1}{n}$ diverge; con $p > 1$ ya es absoluta`,
    alto: () => 270, pie: 'Desliza p: arriba la serie alternante, abajo la de los valores absolutos.',
    dib(v, K, p, f) {
      const q = v.p, A = INTK.plano({ x0: 0, x1: 41, y0: -0.1, y1: 1.1 }, CA), B = INTK.plano({ x0: 0, x1: 41, y0: 0, y1: 6 }, CB);
      let h = K.r(CA.x, CA.y, CA.w, CA.h, 'fn', 4) + K.r(CB.x, CB.y, CB.w, CB.h, 'fn', 4), sa = 0, sb = 0;
      const pa = [], pb = [];
      for (let n = 1; n <= 40; n++) { const t = 1 / n ** q; sa += (n % 2 ? 1 : -1) * t; sb += t; pa.push([A.X(n), A.Y(sa)]); pb.push([B.X(n), B.Y(Math.min(sb, 6))]); }
      h += K.pl(pa, 'la gr') + K.pl(pb, 'lg gr') + K.t(CA.x + 6, CA.y + 14, 'Σ (−1)ⁿ⁺¹/nᵖ', 's ta', 'start') + K.t(CB.x + 6, CB.y + 14, 'Σ 1/nᵖ', 's tg', 'start')
        + K.t(CA.x + CA.w, CA.y - 6, `p = ${N(q)}`, 's tm', 'end');
      const vd = veredicto(q), bien = v.p === p.sol;
      return h + K.f(f, K.t(CA.x + CA.w - 6, CA.y + 14, q > 0 ? 'converge' : 'diverge', `s ${q > 0 ? 'to' : 'tf'}`, 'end')
        + K.t(CB.x + CB.w - 6, CB.y + 14, q > 1 ? 'converge' : 'diverge', `s ${q > 1 ? 'to' : 'tf'}`, 'end')
        + marca(K, bien, vd, 332, 222));
    },
    lee: (v, p) => `$p = ${T(v.p)}$: la serie ${veredicto(v.p) === 'diverge' ? 'diverge' : `converge ${veredicto(v.p) === 'absoluta' ? 'absolutamente' : 'condicionalmente'}`}`,
    aviso: (v, p) => {
      if (v.p <= 0) return 'Con p = 0 o menos los términos no van a 0: la serie diverge.';
      if (v.p < p.sol) return `Con p = ${N(v.p)} converge condicionalmente, pero hay un p mayor que también: busca el mayor.`;
      return `Con p = ${N(v.p)} la serie Σ 1/nᵖ converge (serie p con p > 1): la convergencia ya es absoluta.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- el análisis completo: arma el veredicto
  // Renglones de un análisis con huecos; se arrastran las fichas. Al comprobar sale la conclusión.
  //   params { lineas: [[texto, y]], slots, metas, fichas, trampas, mira, fin, ok }
  XG.rotula('alternante-leibniz-arma', {
    slots: p => p.slots, fichas: p => p.fichas, metas: p => p.metas, alto: () => 222,
    texto: p => p.sale,
    fondo(K, p, f) {
      let h = K.t(8, 16, p.serie, 's ta', 'start');
      for (const [t, y] of p.lineas) h += K.t(8, y, t, 's tm', 'start');
      return h + K.f(f, K.t(332, 214, p.fin, 's to', 'end'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- reordenar cambia la suma
  // La serie armónica alternante, reordenada: p positivos y luego un negativo. Sus sumas parciales se dibujan en vivo; la suma pasa a
  // ln 2 + ½·ln p. Se desliza p hasta la meta.   params { sol, mx, ini, meta (texto), ok }
  const CR = { x: 34, y: 30, w: 280, h: 160 };
  const reord = (p, bloques) => {
    const pts = []; let s = 0, i = 0, j = 0, t = 0;
    for (let b = 0; b < bloques; b++) {
      for (let k = 0; k < p; k++) { i++; s += 1 / (2 * i - 1); t++; pts.push([t / (p + 1), s]); }
      j++; s -= 1 / (2 * j); t++; pts.push([t / (p + 1), s]);
    }
    return pts;
  };
  const sumaR = p => Math.log(2) + Math.log(p) / 2;
  XG.figura('alternante-reordena', {
    ini: p => ({ p: p.ini }),
    manijas: p => [{ k: 'p', min: 1, max: p.mx, paso: 1, et: 'positivos por cada negativo' }],
    ok: (v, p) => v.p === p.sol,
    sol: p => ({ p: p.sol }),
    texto: p => `$p = ${p.sol}$: la suma reordenada es $\\ln 2 + \\tfrac{1}{2}\\ln ${p.sol} \\approx ${T(sumaR(p.sol))}$`,
    alto: () => 260, pie: 'Desliza p: cuántos positivos van antes de cada negativo.',
    dib(v, K, p, f) {
      const P = INTK.plano({ x0: 0, x1: 24, y0: 0, y1: 1.8 }, CR), q = Math.max(1, Math.round(v.p)), m = sumaR(p.sol), bien = v.p === p.sol;
      let h = INTK.ejes(K, P, { dx: 4, dy: 0.5, etx: '', ety: 'S' }) + K.t(P.X(24), P.Y(0) + 28, 'bloques', 's tm', 'end');
      h += K.l(P.X(0), P.Y(Math.log(2)), P.X(24), P.Y(Math.log(2)), 'lm d') + K.t(P.X(24), P.Y(Math.log(2)) + 14, 'ln 2: el orden de siempre', 's tm', 'end');
      h += K.l(P.X(0), P.Y(m), P.X(24), P.Y(m), 'lo gr d') + K.t(P.X(24), P.Y(m) - 6, `meta ≈ ${p.meta}`, 's to', 'end');
      h += K.pl([[P.X(0), P.Y(0)], ...reord(q, 24).map(([x, y]) => [P.X(x), P.Y(y)])], 'la gr');
      h += K.t(8, 16, `1 + 1/3 + … (${q}) − 1/2 + …  con p = ${q}`, 's ta', 'start');
      return h + K.f(f, marca(K, bien, `suma ≈ ${N(sumaR(q))}`, 332, 32));
    },
    lee: (v, p) => `Con $p = ${v.p}$: $\\ln 2 + \\tfrac{1}{2}\\ln ${v.p} \\approx ${T(sumaR(v.p))}$`,
    aviso: (v, p) => (v.p < p.sol ? `Con ${v.p} positivos por cada negativo la suma se queda en ≈ ${N(sumaR(v.p))}: faltan positivos.` : `Con ${v.p} positivos por cada negativo la suma llega a ≈ ${N(sumaR(v.p))}: te pasaste.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- en movimiento: la bola que va y viene
  // Una bola avanza b₁, retrocede b₂, avanza b₃… Se fija cuántos tramos y al soltar la bola los recorre. Al llegar se compara el primer
  // tramo que falta (la cota del error) con la tolerancia.   tiro { q, et, b: ['pot', k] | ['mitad'], eb, tol, n, cuenta }
  const btir = t => (t.b[0] === 'mitad' ? n => 1 / 2 ** (n - 1) : n => 1 / n ** t.b[1]);
  const PT = INTK.plano({ x0: -0.05, x1: 1.1, y0: 0, y1: 1 }, { x: 24, y: 0, w: 292, h: 1 });
  XG.tiros('alternante-rebote', {
    perilla: t => ({ et: t.et, min: 0, max: 12, cara: v => v, lee: v => `${v} tramos` }),
    meta: t => t.n, alto: 220, ms: 2200, pie: 'Fija cuántos tramos y suelta: la bola los recorre.',
    dib(t, v, K, p, f) {
      const b = btir(t), yR = 96;
      let h = K.l(PT.X(0), yR, PT.X(1.05), yR, 'lm') + K.t(8, 16, `tramos: bₙ = ${t.eb}`, 's ta', 'start') + K.t(332, 16, `tolerancia ${t.tol} m`, 's tm', 'end');
      for (const x of [0, 0.5, 1]) h += K.l(PT.X(x), yR - 4, PT.X(x), yR + 4, 'lm') + K.t(PT.X(x), yR + 18, N(x, 1), 's tm');
      if (v == null) return h + K.c(PT.X(0), yR - 8, 7, 'fa');
      const hop = v * f, k = Math.floor(hop), u = hop - k, s0 = parcial(b, k), s1 = parcial(b, Math.min(v, k + 1));
      const x = k >= v ? parcial(b, v) : s0 + (s1 - s0) * u, alt = k >= v ? 0 : Math.sin(Math.PI * u) * 30 * b(k + 1);
      for (let i = 1; i <= Math.min(k, v); i++) h += K.c(PT.X(parcial(b, i)), yR, 2.5, 'fA');
      h += K.c(PT.X(x), yR - 8 - alt, 7, 'fa');
      if (f < 1) return h;
      const cota = b(v + 1), esc = 230 / Math.max(cota, t.tol), bien = v === t.n;
      h += K.r(PT.X(x - cota), yR - 3, Math.max(1, PT.X(x + cota) - PT.X(x - cota)), 6, 'fn', 0);
      h += K.t(8, 140, `falta b${sub(v + 1)} = ${N(cota, 4)}`, 's tm', 'start') + K.r(96, 130, cota * esc, 12, bien ? 'fa' : 'fg', 0)
        + K.t(8, 170, `tolerancia ${t.tol}`, 's tm', 'start') + K.r(96, 160, t.tol * esc, 12, 'fk', 0)
        + K.t(332, 204, cota < t.tol ? 'la bola ya está cerca de donde para' : 'todavía puede estar lejos', `s ${bien ? 'to' : 'tf'}`, 'end');
      return h;
    },
    falla: (t, v) => {
      const b = btir(t);
      if (v < t.n) return `Tras ${v} tramos el siguiente mide ${N(b(v + 1), 4)}, que no es menor que ${t.tol}: la bola aún puede estar lejos.`;
      if (v === t.n + 1) return `Con ${v} también basta, pero sobra uno: la cota es el primer tramo que falta, y con ${v - 1} ya medía ${N(b(v), 4)}.`;
      return `Con ${v} tramos basta, pero se pide el menor número: fíjate en el primer tramo que falta.`;
    },
    cuenta: t => t.cuenta,
  });
})();
