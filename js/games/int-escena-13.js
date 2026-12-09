// Cálculo Integral · juegos de la lección int-13 «Fracciones parciales» (spec 2026-12-07-curso-calculo-integral). Una fracción
// de polinomios se desarma en fracciones parciales: primero se divide si el grado de arriba no es menor, cada factor lineal da
// A/(x − r) (y se halla tapando), un factor repetido da una fracción por potencia, un cuadrático irreducible lleva Cx + D (y se
// completa el cuadrado para el arcotangente), y ∫ dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)|. Armazones de figura-kit.js
// (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = (v, d = 3) => INTK.num(v, d);                       // número de la escena (con «−»)
  const T = v => String(Math.round(v * 1000) / 1000);           // número para TeX
  const fac = r => (r === 0 ? 'x' : r < 0 ? `x + ${-r}` : `x − ${r}`);          // factor x − r en Unicode
  const facT = r => (r === 0 ? 'x' : r < 0 ? `x + ${-r}` : `x - ${r}`);         // y en TeX
  // Recta y = m x + b en Unicode (para la escena) y en TeX.
  const recta = (m, b, tex) => {
    const menos = tex ? '-' : '−', mm = Math.abs(m) === 1 ? '' : N(Math.abs(m));
    let s = m === 0 ? '' : `${m < 0 ? menos : ''}${mm}x`;
    if (b !== 0 || !s) s += s ? ` ${b < 0 ? menos : '+'} ${N(Math.abs(b))}` : (b < 0 ? `${menos}${N(-b)}` : N(b));
    return s;
  };
  // Fracción apilada en la escena: arriba, raya y abajo, centrada en x.
  const frac = (K, x, y, arriba, abajo, w, cls = 'ta') => K.t(x, y - 6, arriba, cls) + K.l(x - w / 2, y, x + w / 2, y, 'lm') + K.t(x, y + 18, abajo, cls);

  // ------------------------------------------------------------------------------------ primero dividir: la recta cociente
  // f = (polinomio de grado 2)/(x − polo) = m x + b + r/(x − polo). Se arrastra una recta por dos manijas (su altura en x = 0 y en
  // x = 4) hasta que sea el cociente. Mientras se responde no se ve f; al comprobar aparece y se pega a la recta lejos del polo.
  //   params { num, polo, m, b, r, f (TeX de f), ini: { b, c }, bmin, bmax, cmin, cmax, trampa, mira: [constante, inclinación, otro], ok }
  const C1 = { x: 34, y: 56, w: 280, h: 170 }, B1 = { x0: -2, x1: 6, y0: -4, y1: 10 }, X4 = 4;
  XG.figura('fracpar-cociente', {
    ini: p => ({ ...p.ini }),
    manijas: p => { const P = INTK.plano(B1, C1); return [
      { k: 'b', min: p.bmin, max: p.bmax, paso: 1, rot: () => '0', en: v => [P.X(0), P.Y(v.b)], de: (x, y) => P.y(y) },
      { k: 'c', min: p.cmin, max: p.cmax, paso: 1, rot: () => '4', en: v => [P.X(X4), P.Y(v.c)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.b === p.b && v.c === p.m * X4 + p.b,
    sol: p => ({ b: p.b, c: p.m * X4 + p.b }),
    texto: p => `$${p.f} = ${recta(p.m, p.b, true)} + \\tfrac{${p.r}}{${facT(p.polo)}}$: el cociente es $y = ${recta(p.m, p.b, true)}$`,
    alto: () => 244, pie: 'Arrastra la recta por sus dos puntos: en x = 0 y en x = 4.',
    dib(v, K, p, f) {
      const P = INTK.plano(B1, C1), m = (v.c - v.b) / X4, bien = v.b === p.b && m === p.m;
      const F = x => p.m * x + p.b + p.r / (x - p.polo);
      let h = INTK.ejes(K, P, { dx: 1, dy: 2, rejilla: true }) + K.l(P.X(p.polo), P.Y(P.y1), P.X(p.polo), P.Y(P.y0), 'lm d')
        + K.t(P.X(p.polo) + 4, P.Y(P.y1) + 12, `x = ${N(p.polo)}`, 's tm', 'start')
        + K.t(8, 16, `f(x) = (${p.num}) / (${fac(p.polo)})`, 's ta', 'start')
        + K.t(8, 36, `tu cociente: y = ${recta(m, v.b)}`, 's tf', 'start');
      h += INTK.curva(K, P, x => m * x + v.b, 'lf gr');
      return h + K.f(f, INTK.curva(K, P, F, 'la gr', P.x0, p.polo - 0.01) + INTK.curva(K, P, F, 'la gr', p.polo + 0.01, P.x1)
        + (bien ? '' : INTK.curva(K, P, x => p.m * x + p.b, 'lo d'))
        + K.t(332, 36, `f = ${recta(p.m, p.b)} + ${p.r}/(${fac(p.polo)}) ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Tu recta: $y = ${recta((v.c - v.b) / X4, v.b, true)}$; el cociente es $${recta(p.m, p.b, true)}$ y sobra $\\tfrac{${p.r}}{${facT(p.polo)}}$`,
    aviso: (v, p) => {
      const m = (v.c - v.b) / X4;
      if (m === p.m && v.b === 0) return p.trampa;
      if (m === p.m) return p.mira[0];
      if (v.b === p.b) return p.mira[1];
      return p.mira[2];
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------------ tapar: un número por factor lineal
  // (a x + c)/((x − r₁)(x − r₂)) = A/(x − r₁) + B/(x − r₂). Se arrastran A y B. Al comprobar se tapa cada factor y se evalúa el
  // resto en su raíz.   params { a, c, r: [r₁, r₂], metas: [A, B], fichas, trampas, mira: [para A, para B], ok }
  const vale = (p, i) => { const [r1, r2] = i ? [p.r[1], p.r[0]] : p.r; return [(p.a * r1 + p.c), (r1 - r2)]; };
  const numTxt = p => recta(p.a, p.c);
  XG.rotula('fracpar-tapa', {
    slots: () => [{ x: 204, y: 82, w: 54, h: 34 }, { x: 296, y: 82, w: 54, h: 34 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 200,
    texto: p => `$A = ${p.metas[0].replace('−', '-')}$, $B = ${p.metas[1].replace('−', '-')}$`,
    fondo(K, p, f) {
      let h = K.t(8, 22, 'Tapa un factor y evalúa el resto en su raíz', 's tm', 'start');
      h += K.t(80, 94, numTxt(p), 'ta') + K.l(20, 100, 140, 100, 'lm') + K.t(52, 122, `(${fac(p.r[0])})`, 'ta') + K.t(108, 122, `(${fac(p.r[1])})`, 'ta');
      h += K.t(154, 106, '=', 'ta') + K.l(176, 104, 232, 104, 'lm') + K.t(204, 124, fac(p.r[0]), 'ta') + K.t(250, 106, '+', 'ta')
        + K.l(268, 104, 324, 104, 'lm') + K.t(296, 124, fac(p.r[1]), 'ta');
      const f1 = Math.min(1, 2 * f), f2 = Math.max(0, 2 * f - 1);
      const linea = i => { const r = p.r[i], [u, w] = vale(p, i); return `x = ${N(r)}: (${N(u)}) / (${N(w)}) = ${p.metas[i]}`; };
      return h + K.f(f1, K.r(25, 106, 54, 22, 'fg', 4) + K.t(8, 160, `Tapa (${fac(p.r[0])}) y pon ${linea(0)}`, 's to', 'start'))
        + K.f(f2, K.r(81, 106, 54, 22, 'fg', 4) + K.t(8, 184, `Tapa (${fac(p.r[1])}) y pon ${linea(1)}`, 's to', 'start'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------------------- el molde: una fracción por cada potencia
  // Se arrastra el denominador de cada fracción parcial del molde A/□ + B/□ + (Cx + D)/□ (las dos primeras pueden ir en cualquier
  // orden). Al comprobar se cuentan las constantes contra el grado de abajo.
  //   params { num, den, metas: [lineal, lineal al cuadrado, cuadrático], fichas, grado, solo, trampas, mira, ok }
  const CM = [62, 170, 278];
  const juzgaMolde = (q, p) => {
    const a = q[0][0], b = q[1][0], par = a !== b && [a, b].includes(p.metas[0]) && [a, b].includes(p.metas[1]);
    return [par || a === p.metas[0], par || b === p.metas[1], q[2][0] === p.metas[2]];
  };
  XG.rotula('fracpar-molde', {
    slots: () => CM.map(x => ({ x, y: 132, w: 88, h: 34 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 196, juzga: juzgaMolde,
    texto: p => `$\\tfrac{A}{${p.tex[0]}} + \\tfrac{B}{${p.tex[1]}} + \\tfrac{Cx + D}{${p.tex[2]}}$`,
    fondo(K, p, f) {
      let h = frac(K, 170, 46, p.num, p.den, 170);
      h += K.t(8, 104, '=', 'ta', 'start') + ['A', 'B', 'Cx + D'].map((t, i) => K.t(CM[i], 104, t, 'ta') + K.l(CM[i] - 44, 112, CM[i] + 44, 112, 'lm')).join('')
        + K.t(116, 116, '+', 'ta') + K.t(224, 116, '+', 'ta');
      return h + K.f(f, K.t(170, 182, `${p.grado} constantes (A, B, C, D) = grado ${p.grado} de abajo`, 's to'));
    },
    aviso: (q, p) => {
      if (q[0][0] === q[1][0]) return p.solo;
      const i = juzgaMolde(q, p).findIndex(x => !x);
      return p.trampas?.[q[i][0]] || p.mira[i < 2 ? 0 : 1];
    },
    bien: p => p.ok,
  });

  // ----------------------------------------------------------------------------- polo doble: A/(x − a) + B/(x − a)²
  // Dos reglas fijan A y B; la suma se dibuja en vivo. Al comprobar aparece la fracción dada encima.
  //   params { A, B, a, num, den, solo, signo, mira: [falta A, falta B, otro], ok }
  const C4 = { x: 34, y: 40, w: 280, h: 146 }, B4 = { x0: -4, x1: 3, y0: -6, y1: 6 };
  const dobleF = (A, B, a) => x => A / (x - a) + B / ((x - a) * (x - a));
  XG.figura('fracpar-doble-polo', {
    ini: () => ({ A: 0, B: 0 }),
    manijas: () => [{ k: 'A', min: -3, max: 3, paso: 1, et: 'A, sobre la potencia 1' }, { k: 'B', min: -3, max: 3, paso: 1, et: 'B, sobre la potencia 2' }],
    ok: (v, p) => v.A === p.A && v.B === p.B,
    sol: p => ({ A: p.A, B: p.B }),
    texto: p => `$${p.f} = \\tfrac{${p.A}}{${facT(p.a)}} ${p.B < 0 ? '-' : '+'} \\tfrac{${Math.abs(p.B)}}{(${facT(p.a)})^2}$`,
    alto: () => 290, pie: 'Mueve A y B: la suma se dibuja sola.',
    dib(v, K, p, f) {
      const P = INTK.plano(B4, C4), g = dobleF(v.A, v.B, p.a), bien = v.A === p.A && v.B === p.B;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2 }) + K.l(P.X(p.a), P.Y(P.y1), P.X(p.a), P.Y(P.y0), 'lm d')
        + K.t(8, 14, `f(x) = (${p.num}) / ${p.den}`, 's ta', 'start')
        + K.t(332, 14, `A = ${N(v.A)}   B = ${N(v.B)}`, 's tf', 'end');
      if (v.A || v.B) h += INTK.curva(K, P, g, 'lf gr', P.x0, p.a - 0.01) + INTK.curva(K, P, g, 'lf gr', p.a + 0.01, P.x1);
      else h += INTK.curva(K, P, () => 0, 'lf gr');
      const F = dobleF(p.A, p.B, p.a);
      return h + K.f(f, INTK.curva(K, P, F, 'la gr d', P.x0, p.a - 0.01) + INTK.curva(K, P, F, 'la gr d', p.a + 0.01, P.x1)
        + K.t(332, 30, bien ? 'tu suma es f ✓' : 'tu suma no es f ✗', `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Tu suma: $\\tfrac{${v.A}}{${facT(p.a)}} + \\tfrac{${v.B}}{(${facT(p.a)})^2}$; la buena: $A = ${p.A}$, $B = ${p.B}$`,
    aviso: (v, p) => {
      if (v.A === 0 && v.B !== 0) return p.solo;
      if (v.A === p.A && v.B === -p.B) return p.signo;
      if (v.A === p.A) return p.mira[1];
      if (v.B === p.B) return p.mira[0];
      return p.mira[2];
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------- cuadrático irreducible: completar el cuadrado (vértice)
  // x² + b x + c = (x − h)² + k. Se arrastra el vértice de la parábola; al comprobar aparece la parábola dada y el arcotangente.
  //   params { b, c, ini: { h, k }, signo, mitad, sobra, mira, ok }
  const C5 = { x: 34, y: 40, w: 280, h: 170 }, B5 = { x0: -7, x1: 3, y0: -1, y1: 9 };
  const vert = p => ({ h: -p.b / 2, k: p.c - p.b * p.b / 4 });
  const cuad = (h, k, tex) => (tex ? `${h === 0 ? 'x^2' : `(${facT(h)})^2`} + ${T(k)}` : `${h === 0 ? 'x²' : `(${fac(h)})²`} + ${N(k)}`);
  XG.figura('fracpar-vertice', {
    ini: p => ({ ...p.ini }),
    manijas: () => { const P = INTK.plano(B5, C5); return [{ k: ['h', 'k'], min: [-6, 0], max: [2, 7], paso: 1, en: v => [P.X(v.h), P.Y(v.k)], de: (x, y) => [P.x(x), P.y(y)] }]; },
    ok: (v, p) => v.h === vert(p).h && v.k === vert(p).k,
    sol: p => vert(p),
    texto: p => { const { h, k } = vert(p); return `$x^2 + ${p.b}x + ${p.c} = ${cuad(h, k, true)}$, así $\\int \\tfrac{dx}{x^2 + ${p.b}x + ${p.c}} = \\tfrac{1}{${T(Math.sqrt(k))}}\\arctan\\tfrac{${facT(h)}}{${T(Math.sqrt(k))}} + C$`; },
    alto: () => 244, pie: 'Arrastra el vértice de la parábola.',
    dib(v, K, p, f) {
      const P = INTK.plano(B5, C5), s = vert(p), bien = v.h === s.h && v.k === s.k;
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, rejilla: true })
        + K.t(8, 14, `x² + ${p.b}x + ${p.c} = (x − h)² + k`, 's ta', 'start')
        + K.t(332, 30, `tu forma: ${cuad(v.h, v.k)}`, 's tf', 'end')
        + INTK.curva(K, P, x => (x - v.h) ** 2 + v.k, 'lf gr');
      return h + K.f(f, INTK.curva(K, P, x => x * x + p.b * x + p.c, 'la gr d')
        + K.t(8, 238, `${cuad(s.h, s.k)} ${bien ? '✓' : '✗'}: nunca toca el eje → arctan`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => { const s = vert(p); return `Tu forma: $${cuad(v.h, v.k, true)}$; la de $x^2 + ${p.b}x + ${p.c}$ es $${cuad(s.h, s.k, true)}$`; },
    aviso: (v, p) => {
      const s = vert(p);
      if (v.h === -s.h) return p.signo;
      if (v.h === -p.b) return p.mitad;
      if (v.h === s.h) return p.sobra;
      return p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------- el área bajo 1/(x² − a²): hasta dónde llega
  // ∫ desde lo hasta b de dx/(x² − a²) = (1/2a) ln[((b − a)/(b + a)) · ((lo + a)/(lo − a))]. Se arrastra b hasta que el área sea
  // (1/2a) ln k. El área se pinta en vivo; su valor sale al comprobar.   params { a, lo, k, b0, b1, ini, sol, mira: [falta, sobra], ok }
  const C6 = { x: 34, y: 44, w: 280, h: 160 };
  const razon = (p, b) => ((b - p.a) / (b + p.a)) * ((p.lo + p.a) / (p.lo - p.a));
  const areaA = (p, b) => Math.log(razon(p, b)) / (2 * p.a);
  const pl6 = p => INTK.plano({ x0: p.a, x1: p.b1 + 0.5, y0: 0, y1: Math.ceil(16 / (p.lo * p.lo - p.a * p.a)) / 10 }, C6);
  XG.figura('fracpar-area-limite', {
    ini: p => ({ b: p.ini }),
    manijas: p => { const P = pl6(p); return [{ k: 'b', min: p.b0, max: p.b1, paso: 0.5, rot: () => 'b', en: v => [P.X(v.b), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.b === p.sol,
    sol: p => ({ b: p.sol }),
    texto: p => `$b = ${p.sol}$: $\\int_{${p.lo}}^{${p.sol}} \\tfrac{dx}{x^2 - ${p.a * p.a}} = \\tfrac{1}{${2 * p.a}}\\ln ${p.k}$`,
    alto: () => 236, pie: 'Arrastra b: el área desde el borde izquierdo se pinta sola.',
    dib(v, K, p, f) {
      const P = pl6(p), F = x => 1 / (x * x - p.a * p.a), A = areaA(p, v.b), meta = Math.log(p.k) / (2 * p.a), bien = v.b === p.sol;
      let h = INTK.ejes(K, P, { dx: 1, dy: 0.1, etx: 'x', ety: '' }) + INTK.area(K, P, F, p.lo, v.b, 'fa') + INTK.curva(K, P, F, 'la gr', p.a + 0.05, P.x1)
        + K.l(P.X(p.lo), P.Y(0), P.X(p.lo), P.Y(F(p.lo)), 'lm d')
        + K.t(8, 16, `f(x) = 1 / (x² − ${p.a * p.a})`, 's ta', 'start')
        + K.t(332, 16, `meta: área = (1/${2 * p.a}) ln ${p.k}`, 's ta', 'end');
      return h + K.f(f, K.t(332, 34, `área = ${N(A)}; meta ≈ ${N(meta)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.l(P.X(v.b), P.Y(0), P.X(v.b), P.Y(F(v.b)), 'lo gr'));
    },
    lee: (v, p) => `$\\int_{${p.lo}}^{${v.b}} \\tfrac{dx}{x^2 - ${p.a * p.a}} = \\tfrac{1}{${2 * p.a}}\\ln ${T(razon(p, v.b))} \\approx ${T(areaA(p, v.b))}$`,
    aviso: (v, p) => (areaA(p, v.b) < Math.log(p.k) / (2 * p.a) ? p.mira[0] : p.mira[1]),
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------- en movimiento: la población que crece con freno (logística)
  // dP/dt = (ln B / K) P (K − P). Con fracciones parciales, P/(K − P) = c · Bᵗ con c = P₀/(K − P₀). Se fija la hora y al soltar el
  // tiempo corre: la curva crece y la barra se llena.   tiro { q, K, P0, B, N, T, Tmax, que, u (unidad de tiempo) }
  const CP = { x: 40, y: 30, w: 196, h: 140 }, BAR = { x: 266, y: 30, w: 50, h: 140 };
  const pob = (t, s) => { const c = t.P0 / (t.K - t.P0), e = c * t.B ** s; return t.K * e / (1 + e); };
  const plP = t => INTK.plano({ x0: 0, x1: t.Tmax, y0: 0, y1: t.K * 1.1 }, CP);
  XG.tiros('fracpar-poblacion', {
    perilla: t => ({ et: 'tiempo en que llega a la raya', min: 0, max: t.Tmax, cara: v => v, lee: v => `${v} ${t.u}` }),
    meta: t => t.T, alto: 210, ms: 1800, pie: 'Fija el tiempo y suelta: el reloj corre.',
    dib(t, v, K, p, f) {
      const P = plP(t), s = v == null ? 0 : v * f, Ps = pob(t, s), yb = q => BAR.y + BAR.h - q / (t.K * 1.1) * BAR.h;
      let h = INTK.ejes(K, P, { dx: 1, dy: t.K / 2, etx: 't', ety: 'P' }) + K.t(CP.x, 16, `${t.que} (tope ${t.K})`, 's tm', 'start')
        + K.l(P.X(0), P.Y(t.N), P.X(t.Tmax), P.Y(t.N), 'lo d') + K.l(P.X(0), P.Y(t.K), P.X(t.Tmax), P.Y(t.K), 'lm d');
      if (s > 0.01) h += INTK.curva(K, P, x => pob(t, x), 'la gr', 0, s);
      h += K.c(P.X(s), P.Y(Ps), 5, 'fk');
      h += K.r(BAR.x, BAR.y, BAR.w, BAR.h, 'fn', 4) + K.r(BAR.x, yb(Ps), BAR.w, BAR.y + BAR.h - yb(Ps), 'fa', 2)
        + K.l(BAR.x - 6, yb(t.N), BAR.x + BAR.w + 6, yb(t.N), 'lo gr') + K.t(BAR.x - 8, yb(t.N) + 4, `${t.N}`, 's to', 'end')
        + K.t(BAR.x + BAR.w / 2, BAR.y + BAR.h + 16, `${Math.round(Ps)}`, 's tm');
      if (v == null) return h;
      const bien = v === t.T;
      return h + K.t(CP.x, 204, `t = ${N(s, 1)} ${t.u}`, 's tm', 'start')
        + K.f(f * 3 - 2, K.t(CP.x + CP.w, 204, `con t = ${v}: ${Math.round(pob(t, v))}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const q = Math.round(pob(t, v)); return `Con t = ${v} ${t.u} hay unas ${q}, ${q > t.N ? 'más' : 'menos'} de ${t.N}. Despeja t en P/(K − P) = c·Bᵗ.`; },
    cuenta: t => `$\\tfrac{P}{${t.K} - P} = \\tfrac{${t.P0}}{${t.K - t.P0}}\\cdot ${t.B}^t$; con $P = ${t.N}$: $${t.B}^t = ${t.B ** t.T}$, $t = ${t.T}$ ${t.u}`,
  });
})();
