// Cálculo Integral · juegos de la lección int-8 «Evaluar con primitivas y cambio neto» (spec 2026-12-07-curso-calculo-integral).
// El área bajo f es lo que sube una primitiva F entre a y b; antes de usar la regla se mira que f sea continua; |f| se parte en
// sus raíces; y la integral de una razón de cambio es el cambio neto (costo, posición, masa). Armazones de figura-kit.js
// (XG.figura, XG.rotula, XG.tiros) dibujados con INTK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const N = INTK.num;
  // Una función es una lista de términos [coeficiente, exponente]: f(x) = Σ c·xᵉ (exponentes ≠ −1).
  const ev = (T, x) => T.reduce((s, [c, e]) => s + c * (e === 0 ? 1 : x ** e), 0);
  const prim = T => T.map(([c, e]) => [c / (e + 1), e + 1]);
  const integ = (T, a, b) => { const F = prim(T); return ev(F, b) - ev(F, a); };
  const r6 = v => Math.round(v * 1e6) / 1e6;
  const igual = (u, w) => Math.abs(u - w) < 1e-6;
  // Número corto para la escena: entero, fracción n/d (d ≤ 12) o decimal.
  const fr = v => {
    for (let d = 1; d <= 12; d++) {
      const n = Math.round(v * d);
      if (Math.abs(v * d - n) < 1e-6) return d === 1 ? N(n, 0) : `${n < 0 ? '−' : ''}${Math.abs(n)}/${d}`;
    }
    return N(v);
  };
  const frT = v => {
    for (let d = 1; d <= 12; d++) {
      const n = Math.round(v * d);
      if (Math.abs(v * d - n) < 1e-6) return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\tfrac{${Math.abs(n)}}{${d}}`;
    }
    return String(Math.round(v * 100) / 100);
  };
  const SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const ind = (n, m) => String(n).replace('-', '₋').replace(/\d/g, d => m[d]);
  const int = (a, b) => `∫${ind(a, SUB)}${ind(b, SUP)}`;
  // Raíces de f en (a, b) (cambios de signo, refinados por bisección).
  function raices(T, a, b) {
    const out = [], n = 400;
    let x0 = a, y0 = ev(T, a);
    for (let i = 1; i <= n; i++) {
      const x1 = a + (b - a) * i / n, y1 = ev(T, x1);
      if (y0 * y1 < 0 || (y1 === 0 && i < n)) {
        let lo = x0, hi = x1;
        for (let k = 0; k < 60 && y1 !== 0; k++) { const m = (lo + hi) / 2; if (ev(T, lo) * ev(T, m) <= 0) hi = m; else lo = m; }
        const r = y1 === 0 ? x1 : r6((lo + hi) / 2);
        if (!out.some(q => igual(q, r))) out.push(r);
      }
      x0 = x1; y0 = y1;
    }
    return out;
  }
  // ∫ |f| de a a b, partiendo en las raíces.
  const total = (T, a, b) => { const c = [a, ...raices(T, a, b), b]; let s = 0; for (let i = 1; i < c.length; i++) s += Math.abs(integ(T, c[i - 1], c[i])); return s; };

  // ------------------------------------------------------------------- el área bajo f es lo que sube F
  // Dos paneles: f con su área de a a b, y una primitiva F. Junto a x = b se levanta una barra desde la altura F(a); se arrastra
  // su tope hasta que mida el área.  v { k }   params { f, a, b, x1, yf, dyf, yF, dyF, max, ft, Ft, ok }
  const pf = p => INTK.plano({ x0: 0, x1: p.x1, y0: 0, y1: p.yf }, { x: 26, y: 40, w: 124, h: 170 });
  const pF = p => INTK.plano({ x0: 0, x1: p.x1, y0: 0, y1: p.yF }, { x: 196, y: 40, w: 124, h: 170 });
  const area1 = p => integ(p.f, p.a, p.b);
  XG.figura('primitiva-desnivel', {
    ini: () => ({ k: 0 }),
    manijas: p => { const P = pF(p), Fa = ev(prim(p.f), p.a); return [{ k: 'k', min: 0, max: p.max, paso: 1, en: v => [P.X(p.b), P.Y(Fa + v.k)], de: (x, y) => P.y(y) - Fa }]; },
    ok: (v, p) => igual(v.k, area1(p)),
    sol: p => ({ k: r6(area1(p)) }),
    texto: p => `$F(${p.b}) - F(${p.a}) = ${frT(area1(p))}$`,
    alto: () => 250, pie: 'Arrastra el tope de la barra.',
    dib(v, K, p, f) {
      const Pf = pf(p), PF = pF(p), F = prim(p.f), Fa = ev(F, p.a), Fb = ev(F, p.b), A = Fb - Fa, k = v.k, bien = igual(k, A);
      let h = INTK.ejes(K, Pf, { dx: 1, dy: p.dyf, ety: '' }) + INTK.area(K, Pf, x => ev(p.f, x), p.a, p.b, 'fa') + INTK.curva(K, Pf, x => ev(p.f, x), 'la gr')
        + K.t(26, 20, p.ft, 's ta', 'start') + K.t(88, 244, `área de ${p.a} a ${p.b}`, 's tm')
        + INTK.ejes(K, PF, { dx: 1, dy: p.dyF, ety: '', rejilla: true }) + INTK.curva(K, PF, x => ev(F, x), 'lg gr') + K.t(196, 20, p.Ft, 's tg', 'start')
        + K.l(PF.X(p.a), PF.Y(Fa), PF.X(p.b) + 10, PF.Y(Fa), 'lm d') + K.c(PF.X(p.a), PF.Y(Fa), 4, 'fk') + K.c(PF.X(p.b), PF.Y(Fb), 4, 'fk');
      h += K.r(PF.X(p.b) - 6, PF.Y(Fa + k), 12, PF.Y(Fa) - PF.Y(Fa + k), f >= 1 ? (bien ? 'fo' : 'ff') : 'fg', 2);
      return h + K.f(f, K.t(88, 30, `área = ${fr(A)}`, 's ta') + K.t(258, 244, `F(${p.b}) − F(${p.a}) = ${fr(A)}`, `s ${bien ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `Tu barra sube ${N(v.k)} desde $F(${p.a})$; $F(${p.b}) - F(${p.a}) = ${frT(ev(prim(p.f), p.b))} - ${frT(ev(prim(p.f), p.a))}$`,
    aviso(v, p) {
      const F = prim(p.f), Fa = ev(F, p.a), Fb = ev(F, p.b), A = Fb - Fa;
      if (igual(v.k, Fb)) return `La barra empieza en F(${p.a}), no en cero: el área es lo que F sube de ${p.a} a ${p.b}, no la altura de F en ${p.b}.`;
      if (igual(v.k, Fb + Fa)) return `Sumaste F(${p.b}) y F(${p.a}). El área es la diferencia: lo que F sube entre los dos puntos.`;
      if (igual(v.k, ev(p.f, p.b) - ev(p.f, p.a))) return 'Restaste valores de f, el integrando. La regla resta valores de la primitiva F.';
      return v.k > A ? `Tu barra se pasa de la gráfica de F en x = ${p.b}: el tope debe tocarla.` : `Tu barra se queda corta: su tope debe tocar la gráfica de F en x = ${p.b}.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- la cuenta F(x) evaluada de a a b
  // Renglones: la primitiva, sus valores en los extremos y la resta. Se arrastra cada ficha a su renglón.
  //   params { q (texto de la escena), et: [rótulo de cada renglón], metas, fichas, subs: [cuenta que sale al comprobar], mira, trampas, ok }
  const yR = i => 62 + i * 50;
  XG.rotula('evalua-corchete', {
    slots: p => p.metas.map((m, i) => ({ x: 262, y: yR(i), w: i ? 84 : 130, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), alto: () => 250,
    fondo: (K, p, f) => K.t(8, 22, p.q, 'ta', 'start') + p.et.map((e, i) => K.t(186, yR(i) + 5, e, '', 'end')
      + K.f(f, K.t(8, yR(i) + 24, p.subs[i], 's tm', 'start'))).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------- antes de evaluar: ¿f es continua en [a, b]?
  // f(x) = k/(x − p)² y F(x) = −k/(x − p). Se arrastra b por el eje hasta el mayor entero con el que la regla aún vale; al
  // comprobar sale lo que daría F(b) − F(a).  v { b }   params { k, p, a, bmax, b0, ft, Ft, ok }
  const pA = p => INTK.plano({ x0: 0, x1: p.bmax, y0: 0, y1: 3 }, { x: 26, y: 40, w: 290, h: 150 });
  const fA = p => x => p.k / (x - p.p) ** 2, FA = p => x => -p.k / (x - p.p);
  XG.figura('asintota-frontera', {
    ini: p => ({ b: p.b0 }),
    manijas: p => { const P = pA(p); return [{ k: 'b', min: p.a + 1, max: p.bmax, paso: 1, rot: () => 'b', en: v => [P.X(v.b), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.b === p.p - 1,
    sol: p => ({ b: p.p - 1 }),
    texto: p => `$b = ${p.p - 1}$: $F(${p.p - 1}) - F(${p.a}) = ${frT(FA(p)(p.p - 1) - FA(p)(p.a))}$`,
    alto: () => 250, pie: 'Arrastra b por el eje.',
    dib(v, K, p, f) {
      const P = pA(p), g = fA(p), b = v.b, ib = Math.round(b);
      let h = INTK.ejes(K, P, { dx: 1, dy: 1, ety: '' }) + INTK.area(K, P, g, p.a, Math.min(b, p.p - 0.03), 'fa');
      if (b > p.p + 0.03) h += INTK.area(K, P, g, p.p + 0.03, b, 'fa');
      h += INTK.curva(K, P, g, 'la gr', 0, p.p - 0.01) + INTK.curva(K, P, g, 'la gr', p.p + 0.01, p.bmax)
        + K.t(26, 20, p.ft, 's ta', 'start') + K.t(320, 20, p.Ft, 's tg', 'end');
      if (f <= 0) return h;
      const val = FA(p)(ib) - FA(p)(p.a);
      const dice = ib < p.p ? `F(${ib}) − F(${p.a}) = ${fr(val)}: f es continua en [${p.a}, ${ib}]` : ib === p.p ? `F(${p.p}) no existe: f no está definida en ${p.p}` : `F(${ib}) − F(${p.a}) = ${fr(val)}: negativo con f > 0`;
      return h + K.f(f, K.l(P.X(p.p), P.Y(0), P.X(p.p), P.Y(3), 'lf d') + K.t(170, 236, dice, `s ${ib === p.p - 1 ? 'to' : 'tf'}`));
    },
    lee(v, p) {
      const val = FA(p)(v.b) - FA(p)(p.a);
      if (v.b < p.p) return `$F(${v.b}) - F(${p.a}) = ${frT(val)}$, con $f$ continua en $[${p.a}, ${v.b}]$`;
      if (v.b === p.p) return `$F(${p.p})$ no existe: $f$ no está definida en $x = ${p.p}$`;
      return `$F(${v.b}) - F(${p.a}) = ${frT(val)}$, pero $f$ no es continua en $[${p.a}, ${v.b}]$`;
    },
    aviso(v, p) {
      if (v.b < p.p) return `En [${p.a}, ${v.b}] la regla vale, pero todavía puedes llevar b más lejos sin tocar el problema.`;
      if (v.b === p.p) return `En x = ${p.p} f no está definida: un intervalo que llega ahí ya no sirve para la regla.`;
      return `El intervalo [${p.a}, ${v.b}] contiene x = ${p.p}, donde f no es continua: F(b) − F(a) daría un número negativo con f positiva.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- ∫|f|: partir en las raíces
  // Se arrastran los cortes (uno por raíz) sobre su riel; al comprobar sale |∫| de cada trozo y la suma.
  //   v { c0, c1… }   params { f, a, b, n (cortes), y0, y1, dy, ini: [cortes], ft, ok }
  const pR = p => INTK.plano({ x0: p.a, x1: p.b, y0: p.y0, y1: p.y1 }, { x: 34, y: 34, w: 276, h: 150 });
  const cortes = (v, p) => Array.from({ length: p.n }, (_, i) => v[`c${i}`]);
  const trozos = (v, p) => { const c = [p.a, ...[...cortes(v, p)].sort((x, y) => x - y), p.b]; return c.slice(1).map((x, i) => [c[i], x, Math.abs(integ(p.f, c[i], x))]); };
  const yRiel = i => 212 + 28 * i;
  XG.figura('corte-en-raices', {
    ini: p => Object.fromEntries(p.ini.map((c, i) => [`c${i}`, c])),
    manijas: p => { const P = pR(p); return Array.from({ length: p.n }, (_, i) => ({ k: `c${i}`, min: p.a, max: p.b, paso: 0.5, rot: () => (p.n > 1 ? `c${SUB[i + 1]}` : 'c'), en: v => [P.X(v[`c${i}`]), yRiel(i)], de: x => P.x(x) })); },
    ok: (v, p) => { const c = [...cortes(v, p)].sort((x, y) => x - y), r = raices(p.f, p.a, p.b); return c.length === r.length && c.every((x, i) => igual(x, r[i])); },
    sol: p => Object.fromEntries(raices(p.f, p.a, p.b).map((r, i) => [`c${i}`, r])),
    texto: p => `$\\int_{${p.a}}^{${p.b}} |f(x)|\\,dx = ${frT(total(p.f, p.a, p.b))}$, partiendo en $x = ${raices(p.f, p.a, p.b).join('$ y $x = ')}$`,
    alto: p => 212 + 28 * (p.n - 1) + 16, pie: 'Arrastra cada corte por su riel.',
    dib(v, K, p, f) {
      const P = pR(p), g = x => ev(p.f, x);
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dy, ety: '' }) + INTK.area(K, P, x => Math.max(0, g(x)), p.a, p.b, 'fa') + INTK.area(K, P, x => Math.min(0, g(x)), p.a, p.b, 'ff')
        + INTK.curva(K, P, g, 'la gr') + K.t(34, 20, p.ft, 's ta', 'start');
      cortes(v, p).forEach((c, i) => { h += K.l(P.X(c), P.Y(p.y1), P.X(c), yRiel(i), 'lm d') + K.l(P.X(p.a), yRiel(i), P.X(p.b), yRiel(i), 'ls'); });
      if (f <= 0) return h;
      const tr = trozos(v, p), s = tr.reduce((x, t) => x + t[2], 0), T = total(p.f, p.a, p.b), bien = igual(s, T);
      return h + K.f(f, tr.filter(t => t[1] - t[0] > 0.01).map(t => K.t((P.X(t[0]) + P.X(t[1])) / 2, 46, fr(t[2]), 's to')).join('')
        + K.t(320, 20, `suma = ${fr(s)}${bien ? '' : `, ∫|f| = ${fr(T)}`}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `Tus trozos: $${trozos(v, p).map(t => frT(t[2])).join(' + ')} = ${frT(trozos(v, p).reduce((x, t) => x + t[2], 0))}$`,
    aviso(v, p) {
      const c = cortes(v, p), r = raices(p.f, p.a, p.b), en = c.filter(x => r.some(q => igual(q, x))).length;
      if (c.every(x => igual(x, p.a) || igual(x, p.b))) return 'Así no partiste nada: la integral de f resta lo que queda bajo el eje. Corta donde f cambia de signo.';
      if (p.n > 1 && new Set(c).size < c.length) return 'Dos cortes en el mismo lugar cuentan como uno: f cambia de signo en más de un punto.';
      if (en) return 'Un corte ya está donde f cambia de signo; el otro deja un trozo con área arriba y abajo mezclada.';
      return 'Algún trozo tiene área arriba y abajo del eje, y al integrarlo se cancelan. Corta justo donde f cruza el eje.';
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- costo marginal: el cambio neto del costo
  // A la izquierda C′(x) con el área de x1 a x2; a la derecha la barra del costo, que arranca en C(x1). Se arrastra su tope
  // hasta C(x2).  v { C }   params { cp, x1, x2, X, ymax, dy, C1, max, paso, ct, ok }
  const pC = p => INTK.plano({ x0: 0, x1: p.X, y0: 0, y1: p.ymax }, { x: 34, y: 40, w: 196, h: 160 });
  const yB = (p, c) => 200 - c / p.max * 160;
  const C2 = p => p.C1 + integ(p.cp, p.x1, p.x2);
  XG.figura('costo-marginal-acumula', {
    ini: p => ({ C: p.C1 }),
    manijas: p => [{ k: 'C', min: 0, max: p.max, paso: p.paso, en: v => [286, yB(p, v.C)], de: (x, y) => (200 - y) / 160 * p.max }],
    ok: (v, p) => igual(v.C, C2(p)),
    sol: p => ({ C: r6(C2(p)) }),
    texto: p => `$C(${p.x2}) = ${p.C1} + ${N(integ(p.cp, p.x1, p.x2), 2)} = ${N(C2(p), 2)}$ mil`,
    alto: () => 250, pie: 'Arrastra el tope de la barra del costo.',
    dib(v, K, p, f) {
      const P = pC(p), g = x => ev(p.cp, x), A = integ(p.cp, p.x1, p.x2), bien = igual(v.C, C2(p));
      let h = INTK.ejes(K, P, { dx: p.X / 4, dy: p.dy, ety: '', etx: '' }) + INTK.area(K, P, g, p.x1, p.x2, 'fa') + INTK.curva(K, P, g, 'la gr')
        + K.t(34, 20, p.ct, 's ta', 'start') + K.t(132, 232, 'unidades producidas', 's tm') + K.t(286, 20, 'costo (miles)', 's tm');
      for (let c = 0; c <= p.max + 1e-9; c += p.max / 6) h += K.l(268, yB(p, c), 274, yB(p, c), 'lm') + K.t(262, yB(p, c) + 4, N(c, 0), 's tm', 'end');
      h += K.r(276, 40, 20, 160, 'fc', 3) + K.r(276, yB(p, v.C), 20, 200 - yB(p, v.C), f >= 1 ? (bien ? 'fo' : 'ff') : 'fg', 3)
        + K.l(270, yB(p, p.C1), 300, yB(p, p.C1), 'lm d') + K.t(300, yB(p, p.C1) - 4, `C(${p.x1})`, 's tm', 'start');
      return h + K.f(f, K.t((P.X(p.x1) + P.X(p.x2)) / 2, P.Y(0) - 12, `∫ = ${N(A, 2)}`, 's to') + K.l(270, yB(p, C2(p)), 306, yB(p, C2(p)), 'lo gr')
        + K.t(330, yB(p, C2(p)) - 6, N(C2(p), 2), 's to', 'end'));
    },
    lee: (v, p) => `Tu barra: $C(${p.x2}) = ${N(v.C, 2)}$, un cambio de $${N(v.C, 2)} - ${p.C1} = ${N(v.C - p.C1, 2)}$ mil`,
    aviso(v, p) {
      const A = integ(p.cp, p.x1, p.x2), dx = p.x2 - p.x1;
      if (igual(v.C, A)) return `Ese número es solo lo que cambia el costo. Falta lo que ya costaba producir ${p.x1} unidades.`;
      if (igual(v.C, p.C1 + ev(p.cp, p.x2) * dx)) return `Usaste el costo marginal de la unidad ${p.x2} para todo el tramo, pero C′ va cambiando: se suma el área.`;
      if (igual(v.C, p.C1 + ev(p.cp, p.x1) * dx)) return `Usaste el costo marginal de la unidad ${p.x1} para todo el tramo, pero C′ va cambiando: se suma el área.`;
      if (v.C < p.C1) return 'El costo bajó, pero C′ es positivo en todo el tramo: producir más siempre suma costo.';
      return v.C > C2(p) ? 'La barra subió más de lo que suma el área bajo C′ entre las dos producciones.' : 'La barra subió menos de lo que suma el área bajo C′ entre las dos producciones.';
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------- desplazamiento frente a distancia recorrida
  // Arriba v(t) con su área (lo de abajo del eje en otro color); en el carril se arrastra dónde termina el móvil y abajo el
  // odómetro con los metros recorridos.  v { s, d }   params { v, T, s0, smin, smax, dmax, vy0, vy1, dyv, vt, mira, trampa, sin0, ok }
  const pV = p => INTK.plano({ x0: 0, x1: p.T, y0: p.vy0, y1: p.vy1 }, { x: 34, y: 30, w: 276, h: 90 });
  const tX = (p, s) => 34 + (s - p.smin) / (p.smax - p.smin) * 276, YC = 180;
  const desp = p => integ(p.v, 0, p.T), dist = p => total(p.v, 0, p.T);
  XG.figura('odometro-ida-vuelta', {
    ini: p => ({ s: p.s0, d: 0 }),
    manijas: p => [
      { k: 's', min: p.smin, max: p.smax, paso: 1, en: v => [tX(p, v.s), YC], de: x => p.smin + (x - 34) / 276 * (p.smax - p.smin) },
      { k: 'd', min: 0, max: p.dmax, paso: 1, et: 'odómetro: metros recorridos' }],
    ok: (v, p) => igual(v.s, p.s0 + desp(p)) && igual(v.d, dist(p)),
    sol: p => ({ s: r6(p.s0 + desp(p)), d: r6(dist(p)) }),
    texto: p => `termina en $${frT(p.s0 + desp(p))}$ y recorre $${frT(dist(p))}$ m`,
    alto: () => 300, pie: 'Arrastra el móvil por el carril y el odómetro abajo.',
    dib(v, K, p, f) {
      const P = pV(p), g = t => ev(p.v, t);
      let h = INTK.ejes(K, P, { dx: 1, dy: p.dyv, ety: '', etx: 't' }) + INTK.area(K, P, t => Math.max(0, g(t)), 0, p.T, 'fa') + INTK.area(K, P, t => Math.min(0, g(t)), 0, p.T, 'ff')
        + INTK.curva(K, P, g, 'la gr') + K.t(34, 18, p.vt, 's ta', 'start');
      h += K.l(34, YC, 310, YC, 'lm');
      for (let s = p.smin; s <= p.smax; s++) h += K.l(tX(p, s), YC - 3, tX(p, s), YC + 3, 'lm') + (s % 2 === 0 ? K.t(tX(p, s), YC + 18, N(s, 0), 's tm') : '');
      h += K.l(tX(p, p.s0), YC + 22, tX(p, p.s0), YC + 28, 'lg gr') + K.t(tX(p, p.s0), YC + 40, 'sale', 's tg');
      h += K.r(tX(p, v.s) - 10, YC - 28, 20, 12, 'fg', 3);
      if (f <= 0) return h;
      // El recorrido: de la salida a cada vuelta y al final.
      const ts = [0, ...raices(p.v, 0, p.T), p.T], xs = ts.map(t => p.s0 + integ(p.v, 0, t)), prog = Math.min(1, f) * (xs.length - 1);
      let path = '';
      for (let i = 1; i < xs.length; i++) {
        const y = 128 + 8 * (i - 1), u = Math.max(0, Math.min(1, prog - i + 1));
        if (u > 0) path += K.ar(tX(p, xs[i - 1]), y, tX(p, xs[i - 1] + (xs[i] - xs[i - 1]) * u), y, 'lf');
      }
      const bs = igual(v.s, p.s0 + desp(p)), bd = igual(v.d, dist(p));
      return h + K.f(f, path + K.t(110, 238, `Δs = ${fr(desp(p))}`, `s ${bs ? 'to' : 'tf'}`) + K.t(240, 238, `recorrido = ${fr(dist(p))}`, `s ${bd ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `Tu móvil termina en $${N(v.s, 2)}$ (cambió $${N(v.s - p.s0, 2)}$) y tu odómetro marca $${N(v.d, 2)}$ m`,
    aviso(v, p) {
      const S = p.s0 + desp(p), D = dist(p), bs = igual(v.s, S), bd = igual(v.d, D);
      if (bs && igual(v.d, Math.abs(desp(p)))) return 'La distancia no es el valor absoluto del desplazamiento: el móvil fue y volvió, y el odómetro cuenta la ida y la vuelta.';
      if (igual(v.s, desp(p)) && p.s0) return `La integral de v da cuánto cambió la posición; el móvil salió de ${p.s0}, no de 0.`;
      if (igual(v.s, p.s0 + D)) return 'El final del carril sale de ∫ v, con signo: lo de abajo del eje es camino hacia atrás.';
      if (bs) return 'El final está bien. El odómetro suma todo el camino: cada trozo de área cuenta positivo.';
      if (bd) return 'El odómetro está bien. Para el final, el área de abajo del eje resta: el móvil retrocede.';
      return 'Ni el final ni el odómetro: el final sale de ∫ v (con signo) y el odómetro de ∫ |v| (todo positivo).';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: la masa de una varilla
  // La varilla tiene densidad ρ(x) (más oscura donde es más densa). Se marca en la balanza la masa que se espera y al soltar
  // la varilla se barre de izquierda a derecha: la aguja acumula ∫ρ.  tiro { q, rho (términos), L, m, dt, tx }
  const RX = 40, RW = 260, SX = 40, SW = 260, MAXM = 50;
  const xm = m => SX + m / MAXM * SW;
  XG.tiros('varilla-balanza', {
    perilla: () => ({ et: 'Masa marcada (kg)', min: 0, max: MAXM, cara: v => v, lee: v => `${v} kg` }),
    meta: t => t.m, alto: 200, ms: 1800, pie: 'Marca la masa en la balanza y suelta.',
    dib(t, v, K, p, f) {
      const n = 24, rmax = Math.max(...Array.from({ length: n + 1 }, (_, i) => ev(t.rho, t.L * i / n)));
      let h = K.t(RX, 18, t.dt, 's ta', 'start');
      for (let i = 0; i < n; i++) {
        const x0 = RX + RW * i / n, w = RW / n, rho = ev(t.rho, t.L * (i + 0.5) / n), ido = v != null && f * n > i;
        h += K.f(ido ? 0.15 : 0.2 + 0.8 * rho / rmax, K.r(x0, 28, w, 18, 'fA', 0));
      }
      h += K.r(RX, 28, RW, 18, 'fn', 2) + K.t(RX, 62, '0', 's tm') + K.t(RX + RW, 62, `${t.L} m`, 's tm');
      // La balanza: escala de 0 a 40 kg.
      h += K.l(SX, 150, SX + SW, 150, 'lm');
      for (let m = 0; m <= MAXM; m += 5) h += K.l(xm(m), 145, xm(m), 155, 'lm') + (m % 10 === 0 ? K.t(xm(m), 170, String(m), 's tm') : '');
      h += K.t(SX + SW + 6, 154, 'kg', 's tm', 'start');
      if (v == null) return h;
      const acc = integ(t.rho, 0, t.L * Math.min(1, f));
      h += K.l(xm(v), 118, xm(v), 158, 'lg gr') + K.t(xm(v), 112, `tu marca: ${v}`, 's tg') + K.r(SX, 82, SW * Math.min(1, f), 10, 'fa', 2);
      h += K.p([[xm(acc), 142], [xm(acc) - 6, 130], [xm(acc) + 6, 130]], f >= 1 ? (v === t.m ? 'fO' : 'fF') : 'fA') + K.t(SX, 190, `acumulado: ${N(acc, 1)} kg`, 's tm', 'start');
      return h;
    },
    falla(t, v) {
      if (v === Math.round(ev(t.rho, t.L) * t.L)) return 'Usaste la densidad del extremo pesado para toda la varilla, pero la densidad cambia: se suma ρ(x)·Δx.';
      if (v === Math.round(ev(t.rho, 0) * t.L)) return 'Usaste la densidad del extremo liviano para toda la varilla, pero la densidad cambia: se suma ρ(x)·Δx.';
      return v < t.m ? `La aguja pasó tu marca de ${v} kg: la varilla pesa más.` : `La aguja no llegó a tu marca de ${v} kg: la varilla pesa menos.`;
    },
    cuenta: t => `$m = \\int_0^{${t.L}} ${t.tx}\\,dx = ${t.m}$ kg`,
  });
})();
