// Cálculo Integral · juegos de la lección int-6 «Condiciones iniciales y movimiento» (spec 2026-12-07-curso-calculo-integral).
// Una ecuación dy/dx = f(x) tiene toda una familia de soluciones F + C; una condición inicial escoge la copia que pasa por un
// punto. En el movimiento rectilíneo se integra dos veces, a → v → s, y cada integral trae su constante: la velocidad y la
// posición de partida. Armazones de figura-kit.js (XG.figura, XG.rotula, XG.tiros) con el kit INTK y las piezas XPK.
(() => {
  const N = INTK.num;
  const SUP = { 2: '²', 3: '³' };
  const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  // Polinomio en Unicode: cs[i] es el coeficiente de x^i («x³ − x² + 2x + 2»).
  const poly = (cs, x = 'x') => {
    let s = '';
    for (let i = cs.length - 1; i >= 0; i--) {
      const a = cs[i];
      if (!a) continue;
      const m = Math.abs(a), t = i === 0 ? N(m) : `${m === 1 ? '' : N(m)}${x}${i > 1 ? SUP[i] : ''}`;
      s += s ? `${a < 0 ? ' − ' : ' + '}${t}` : `${a < 0 ? '−' : ''}${t}`;
    }
    return s || '0';
  };
  // El mismo polinomio en TeX.
  const polyT = (cs, x = 'x') => poly(cs, x).replace(/−/g, '-').replace(/²/g, '^2').replace(/³/g, '^3');
  const ev = (cs, x) => cs.reduce((a, c, i) => a + c * x ** i, 0);
  // Primitiva sin constante: los coeficientes de F con F' = f.
  const prim = cs => [0, ...cs.map((c, i) => c / (i + 1))];

  // ------------------------------------------------------------------------- la familia F + C y la copia que pasa por P
  // Se arrastra la curva por su corte con el eje y (el valor de C) hasta la que pasa por el punto P.  v { C }
  //   params { d: coeficientes de dy/dx, P: [x0, y0], B: { x0, x1, y0, y1 }, C0, mira, trampa (C igual a la y del punto), ok }
  const plF = p => INTK.plano(p.B, { x: 34, y: 42, w: 290, h: 182 });
  const cSol = p => p.P[1] - ev(prim(p.d), p.P[0]);
  XG.figura('inicial-sube-familia', {
    ini: p => ({ C: p.C0 }),
    manijas: p => { const P = plF(p); return [{ k: 'C', min: p.B.y0, max: p.B.y1, paso: 1, rot: () => 'C', en: v => [P.X(0), P.Y(v.C)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.C === cSol(p),
    sol: p => ({ C: cSol(p) }),
    texto: p => `$C = ${cSol(p)}$: $y = ${polyT([cSol(p), ...prim(p.d).slice(1)])}$`,
    alto: () => 240, pie: 'Arrastra la curva por el punto C del eje y.',
    dib(v, K, p, f) {
      const P = plF(p), F = prim(p.d), C = Math.round(v.C), [x0, y0] = p.P, g = c => x => ev(F, x) + c;
      let h = INTK.ejes(K, P, { dx: 1, dy: 2 });
      for (const k of [-6, -3, 3, 6]) h += INTK.curva(K, P, g(C + k), 'ls');
      h += INTK.curva(K, P, g(C), 'la gr') + K.t(8, 14, `dy/dx = ${poly(p.d)}`, 's tg', 'start') + K.t(332, 14, `y = ${poly(F)} + C`, 's ta', 'end')
        + K.c(P.X(x0), P.Y(y0), 5, 'fk') + K.t(P.X(x0) + 9, P.Y(y0) - 8, `P(${N(x0)}, ${N(y0)})`, 's', 'start');
      const yv = ev(F, x0) + C, bien = yv === y0;
      return h + K.f(f, INTK.curva(K, P, g(cSol(p)), 'lo gr')
        + K.t(8, 32, `y(${N(x0)}) = ${N(ev(F, x0))} + ${N(C)} = ${N(yv)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => { const F = prim(p.d), x0 = p.P[0]; return `$y(${x0}) = F(${x0}) + C = ${N(ev(F, x0)).replace('−', '-')} + (${v.C}) = ${N(ev(F, x0) + v.C).replace('−', '-')}$; debe dar $${p.P[1]}$`; },
    aviso: (v, p) => (v.C === p.P[1] ? p.trampa : `${p.mira} Con C = ${N(v.C)}, en x = ${N(p.P[0])} la curva pasa por y = ${N(ev(prim(p.d), p.P[0]) + v.C)}.`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- un tanque: el caudal se integra y se suma lo que había
  // El caudal Q(t) = a·t + b entra a un tanque que ya tenía V0. Se arrastra el nivel hasta lo que hay en t = T.  v { V }
  //   params { Q: [b, a], V0, T, max, paso, u, ut, mira, ok }   (Q en coeficientes: Q(t) = b + a·t)
  const TQ = { x0: 40, x1: 130, top: 34, base: 214 };
  const vSol = p => p.V0 + ev(prim(p.Q), p.T);
  const esc = p => (TQ.base - TQ.top) / p.max;
  const plQ = p => { const qm = Math.ceil(ev(p.Q, p.T + 1) / 2) * 2; return INTK.plano({ x0: 0, x1: p.T + 1, y0: 0, y1: qm }, { x: 196, y: 50, w: 128, h: 134 }); };
  XG.figura('tanque-condicion-inicial', {
    ini: p => ({ V: p.V0 }),
    manijas: p => [{ k: 'V', min: 0, max: p.max, paso: p.paso, rot: () => '≡', en: v => [TQ.x1 + 12, TQ.base - v.V * esc(p)], de: (x, y) => (TQ.base - y) / esc(p) }],
    ok: (v, p) => v.V === vSol(p),
    sol: p => ({ V: vSol(p) }),
    texto: p => `$V(${p.T}) = ${vSol(p)}$ ${p.u}`,
    alto: () => 244, pie: 'Arrastra el nivel del agua.',
    dib(v, K, p, f) {
      const s = esc(p), V = v.V, P = plQ(p), sol = vSol(p);
      let h = K.r(TQ.x0, TQ.top, TQ.x1 - TQ.x0, TQ.base - TQ.top, 'fn', 4)
        + K.r(TQ.x0, TQ.base - V * s, TQ.x1 - TQ.x0, V * s, 'fa', 0)
        + K.l(TQ.x0, TQ.base - p.V0 * s, TQ.x1, TQ.base - p.V0 * s, 'lm d') + K.t(TQ.x0 - 4, TQ.base - p.V0 * s + 4, `${N(p.V0)}`, 's tm', 'end')
        + K.t(TQ.x0 - 4, TQ.top + 4, `${N(p.max)}`, 's tm', 'end') + K.t(TQ.x0 - 4, TQ.base + 4, '0', 's tm', 'end')
        + K.t((TQ.x0 + TQ.x1) / 2, TQ.top - 8, `nivel: ${N(V)} ${p.u}`, 's ta')
        + K.t(332, 14, `Q(t) = ${poly(p.Q, 't')} ${p.u}/${p.ut}`, 's tg', 'end') + K.t(332, 32, `V(0) = ${N(p.V0)} ${p.u}`, 's tm', 'end');
      h += INTK.ejes(K, P, { dx: 1, dy: Math.max(2, Math.round(P.y1 / 4 / 2) * 2), etx: 't', ety: 'Q' }) + INTK.curva(K, P, t => ev(p.Q, t), 'lg gr');
      return h + K.f(f, INTK.area(K, P, t => ev(p.Q, t), 0, p.T, 'fa') + K.l(TQ.x0, TQ.base - sol * s, TQ.x1, TQ.base - sol * s, 'lo gr')
        + K.t(260, 218, `entra ∫₀${sup(p.T)} Q dt = ${N(sol - p.V0)} ${p.u}`, 's ta')
        + K.t(260, 236, `V(${p.T}) = ${N(p.V0)} + ${N(sol - p.V0)} = ${N(sol)}`, `s ${V === sol ? 'to' : 'tf'}`));
    },
    lee: (v, p) => `$V(t) = ${polyT(prim(p.Q), 't')} + C$ y $V(0) = ${p.V0}$, así que $V(${p.T}) = ${vSol(p)}$; tu nivel: $${v.V}$`,
    aviso: (v, p) => {
      const sol = vSol(p);
      if (v.V === sol - p.V0) return `Esa es solo el agua que entró. Falta la condición inicial: ya había ${N(p.V0)} ${p.u} en t = 0.`;
      if (v.V === ev(p.Q, p.T) * p.T) return `Multiplicaste el caudal de t = ${p.T} por el tiempo, pero el caudal cambia: hay que integrarlo.`;
      return `${p.mira} Con ${N(v.V)} ${p.u} el nivel ${v.V > sol ? 'sobra' : 'falta'}.`;
    },
    bien: (v, p) => p.ok,
  });

  // --------------------------------------------------------------------- f'' con dos condiciones: dos constantes, dos fichas
  // La segunda derivada y dos condiciones; se arrastra la primera derivada y la función a sus renglones.
  //   params { dato: [renglón, renglón], et: [rótulo de cada lugar], metas, fichas, cuenta: [lo que sale al comprobar], mira, trampas, ok }
  const yD = i => 98 + i * 72;
  XG.rotula('inicial-dos-constantes', {
    slots: () => [0, 1].map(i => ({ x: 246, y: yD(i), w: 172, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 216,
    texto: p => p.metas.map((m, i) => `${p.et[i]} ${m}`).join('; ').replace(/′/g, "'"),
    fondo: (K, p, f) => p.dato.map((d, k) => K.t(8, 18 + k * 22, d, k ? 's tg' : 'ta', 'start')).join('')
      + p.et.map((e, i) => K.t(152, yD(i) + 5, e, 'ta', 'end') + K.f(f, K.t(160, yD(i) + 34, p.cuenta[i], 's to', 'start'))).join(''),
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------------------- frenar justo en la raya: a → v → s
  // Un carro frena con desaceleración a constante; se fija su velocidad inicial (la punta de la recta v(t) en t = 0) para que
  // se detenga justo en la raya, a D metros. Al comprobar se ve el área bajo v (la distancia) y el carro corre.  v { v0 }
  //   params { a, D, vmax, paso, v0, mira, ok }
  const plV = p => INTK.plano({ x0: 0, x1: 8, y0: 0, y1: p.vmax }, { x: 40, y: 84, w: 280, h: 128 });
  const RD = { x0: 30, x1: 320, y: 46, m: 60 };
  const rx = s => RD.x0 + Math.min(s, RD.m + 3) * (RD.x1 - RD.x0) / RD.m;
  const v0Sol = p => Math.sqrt(2 * p.a * p.D);
  XG.figura('frena-en-la-raya', {
    ini: p => ({ v0: p.v0 }),
    manijas: p => { const P = plV(p); return [{ k: 'v0', min: 0, max: p.vmax, paso: p.paso, rot: () => 'v₀', en: v => [P.X(0), P.Y(v.v0)], de: (x, y) => P.y(y) }]; },
    ok: (v, p) => v.v0 === v0Sol(p),
    sol: p => ({ v0: v0Sol(p) }),
    texto: p => `$v_0 = ${v0Sol(p)}$ m/s`,
    alto: () => 246, pie: 'Arrastra la velocidad inicial, la punta de la recta.',
    dib(v, K, p, f) {
      const P = plV(p), v0 = v.v0, tp = v0 / p.a, s = v0 * v0 / (2 * p.a), bien = Math.abs(s - p.D) < 1e-9;
      let h = K.l(RD.x0, RD.y + 12, RD.x1, RD.y + 12, 'lm') + K.l(rx(p.D), RD.y - 14, rx(p.D), RD.y + 12, 'lo gr') + K.t(rx(p.D), RD.y + 26, `${N(p.D)} m`, 's to')
        + K.t(8, 14, `a = −${N(p.a)} m/s²`, 's tg', 'start') + K.t(332, 14, `v(t) = v₀ − ${N(p.a)}t`, 's ta', 'end');
      const cx = rx(s * f);
      h += K.r(cx - 22, RD.y - 6, 22, 14, 'fa', 4) + K.c(cx - 17, RD.y + 9, 3, 'fk') + K.c(cx - 5, RD.y + 9, 3, 'fk');
      h += INTK.ejes(K, P, { dx: 1, dy: Math.max(2, p.vmax / 5), etx: 't', ety: 'v' });
      if (v0 > 0) h += K.f(f, K.p([[P.X(0), P.Y(0)], [P.X(0), P.Y(v0)], [P.X(Math.min(tp, 8)), P.Y(v0 - p.a * Math.min(tp, 8))], [P.X(Math.min(tp, 8)), P.Y(0)]], 'fa'))
        + K.l(P.X(0), P.Y(v0), P.X(Math.min(tp, 8)), P.Y(v0 - p.a * Math.min(tp, 8)), 'la gr');
      return h + K.f(f, K.t(250, 104, `s = ∫ v dt = ${N(s)} m`, `s ${bien ? 'to' : 'tf'}`) + K.t(250, 122, `se detiene en t = ${N(tp)} s`, 's tm'));
    },
    lee: (v, p) => `$s(t) = ${v.v0}t - ${N(p.a / 2)}t^2$; se detiene en $t = ${N(v.v0 / p.a)}$ s y recorre $${N(v.v0 * v.v0 / (2 * p.a))}$ m`,
    aviso: (v, p) => {
      const s = v.v0 * v.v0 / (2 * p.a);
      if (!v.v0) return 'Con velocidad cero el carro ni arranca: no llega a la raya.';
      return `${p.mira} Con v₀ = ${N(v.v0)} m/s frena en ${N(s)} m: ${s > p.D ? 'se pasa de la raya' : 'se detiene antes de la raya'}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------------------- la cima de un lanzamiento vertical
  // Se arrastra un punto del plano (t, s) hasta la cima: v(t) = v0 − g·t = 0 y s = s0 + v0·t − g·t²/2.  v { t, s }
  //   params { s0, v0, g, tmax, smax, ds, ini: [t, s], mira, ok }
  const plC = p => INTK.plano({ x0: 0, x1: p.tmax, y0: 0, y1: p.smax }, { x: 40, y: 40, w: 280, h: 176 });
  const sT = (p, t) => p.s0 + p.v0 * t - p.g * t * t / 2;
  const cima = p => ({ t: p.v0 / p.g, s: p.s0 + p.v0 * p.v0 / (2 * p.g) });
  XG.figura('cima-del-lanzamiento', {
    ini: p => ({ t: p.ini[0], s: p.ini[1] }),
    manijas: p => { const P = plC(p); return [{ k: ['t', 's'], min: [0, 0], max: [p.tmax, p.smax], paso: [0.5, p.ds], en: v => [P.X(v.t), P.Y(v.s)], de: (x, y) => [P.x(x), P.y(y)] }]; },
    ok: (v, p) => { const c = cima(p); return v.t === c.t && v.s === c.s; },
    sol: p => cima(p),
    texto: p => { const c = cima(p); return `$t = ${c.t}$ s y $s = ${c.s}$ m`; },
    alto: () => 246, pie: 'Arrastra el punto a la cima del vuelo.',
    dib(v, K, p, f) {
      const P = plC(p), c = cima(p), bien = v.t === c.t && v.s === c.s, fin = (p.v0 + Math.sqrt(p.v0 ** 2 + 2 * p.g * p.s0)) / p.g;
      let h = INTK.ejes(K, P, { dx: 1, dy: p.ds * 2, etx: 't', ety: 's' })
        + K.t(332, 14, `s(0) = ${N(p.s0)} m · v(0) = ${N(p.v0)} m/s · g = ${N(p.g)}`, 's tg', 'end')
        + K.c(P.X(0), P.Y(p.s0), 5, 'fk');
      h += K.f(f, INTK.curva(K, P, t => sT(p, t), 'la gr', 0, Math.min(fin, p.tmax))
        + K.l(P.X(c.t) - 40, P.Y(c.s), P.X(c.t) + 40, P.Y(c.s), 'lo d') + K.c(P.X(c.t), P.Y(c.s), 6, 'fo')
        + K.t(P.X(c.t), P.Y(c.s) - 12, `v = 0 en t = ${N(c.t)}`, 's to')
        + K.t(332, 32, `s(${N(v.t)}) = ${N(sT(p, v.t))} m`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    lee: (v, p) => `$v(t) = ${p.v0} - ${N(p.g)}t$, $s(t) = ${p.s0} + ${p.v0}t - ${N(p.g / 2)}t^2$; en $t = ${v.t}$: $s = ${N(sT(p, v.t)).replace('−', '-')}$ m`,
    aviso: (v, p) => {
      const c = cima(p);
      if (v.t === c.t && v.s === c.s - p.s0) return `Olvidaste la altura de partida: al integrar v aparece la constante s(0) = ${N(p.s0)} m.`;
      if (v.t === c.t && v.s === p.s0 + p.v0 * c.t) return 'Falta restar g·t²/2: la gravedad frena la pelota todo el tiempo, no solo al final.';
      if (v.t === 2 * c.t) return `En t = ${N(v.t)} la pelota vuelve a la altura de partida. La cima está a la mitad, donde v = 0.`;
      if (v.t === c.t) return 'El instante está bien, porque ahí v = 0; revisa la altura con s(t).';
      if (v.s === c.s) return 'La altura está bien, pero la cima llega cuando la velocidad se vuelve cero.';
      return p.mira;
    },
    bien: (v, p) => p.ok,
  });

  // ----------------------------------------------------------------- ¿cuándo toca el suelo? la raíz que tiene sentido
  // s(t) = s0 + v0·t − g·t²/2 = 0 tiene dos raíces; se arrastra el instante por el eje t hasta la que sirve.  v { t }
  //   params { s0, v0, g, ini, mira, ok }
  const raices = p => { const r = Math.sqrt(p.v0 ** 2 + 2 * p.g * p.s0); return [(p.v0 - r) / p.g, (p.v0 + r) / p.g]; };
  const plS = p => { const y1 = Math.ceil(cima(p).s / 10) * 10 + 10; return INTK.plano({ x0: -3, x1: 7, y0: -y1 / 2, y1 }, { x: 20, y: 30, w: 300, h: 180 }); };
  XG.figura('caida-raiz-positiva', {
    ini: p => ({ t: p.ini }),
    manijas: p => { const P = plS(p); return [{ k: 't', min: -3, max: 7, paso: 0.5, rot: () => 't', en: v => [P.X(v.t), P.Y(0)], de: x => P.x(x) }]; },
    ok: (v, p) => v.t === raices(p)[1],
    sol: p => ({ t: raices(p)[1] }),
    texto: p => `$t = ${raices(p)[1]}$ s`,
    alto: () => 240, pie: 'Arrastra la t por el eje del tiempo.',
    dib(v, K, p, f) {
      const P = plS(p), [r1, r2] = raices(p), s = sT(p, v.t), bien = v.t === r2;
      let h = INTK.ejes(K, P, { dx: 1, dy: P.y1 / 3, etx: 't', ety: 's' })
        + K.t(332, 14, `a = −${N(p.g)} · v(0) = ${N(p.v0)} m/s · s(0) = ${N(p.s0)} m`, 's tg', 'end')
        + K.c(P.X(0), P.Y(p.s0), 5, 'fk') + K.t(P.X(0) + 8, P.Y(p.s0) - 6, 'sale', 's', 'start');
      h += K.f(f, INTK.curva(K, P, t => sT(p, t), 'lm d', -3, 0) + INTK.curva(K, P, t => sT(p, t), 'la gr', 0, 7)
        + K.c(P.X(r2), P.Y(0), 6, 'fo') + K.c(P.X(r1), P.Y(0), 6, 'ff')
        + K.t(P.X(r1), P.Y(0) + 30, `t = ${N(r1)} ✗ antes de lanzar`, 's tf', r1 < -1 ? 'start' : 'middle')
        + K.t(P.X(r2), P.Y(0) - 12, `t = ${N(r2)}`, 's to')
        + K.t(332, 232, `s(${N(v.t)}) = ${N(s)} m`, `s ${bien ? 'to' : 'tf'}`, 'end'));
      return h;
    },
    lee: (v, p) => `$s(t) = ${p.s0}${p.v0 ? ` + ${p.v0}t` : ''} - ${N(p.g / 2)}t^2$; en $t = ${v.t}$: $s = ${N(sT(p, v.t)).replace('−', '-')}$ m`,
    aviso: (v, p) => {
      const [r1] = raices(p), s = sT(p, v.t);
      if (v.t === r1) return 'Esa raíz es negativa: sería un instante antes del lanzamiento. Cumple la ecuación, pero no el problema: se descarta.';
      if (p.v0 > 0 && v.t === p.v0 / p.g) return 'En ese instante la velocidad es cero: es la cima, no el suelo. El suelo es donde s(t) = 0.';
      if (v.t < 0) return 'Antes de t = 0 la piedra aún no se ha lanzado: el instante que sirve es positivo.';
      return `${p.mira} En t = ${N(v.t)} la piedra ${s > 0 ? `aún está a ${N(s)} m del suelo` : 'ya habría atravesado el suelo'}.`;
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- en movimiento: lanzar hasta la cornisa justa
  // Se fija la velocidad inicial y al soltar la pelota sube desde s0 hasta su cima s0 + v0²/(2g); debe quedar justo en h.
  //   tiro { q, s0, h, g, r (la v0 que sirve), max, que }
  const Yc = (t, s) => 186 - s * 160 / (t.h * 1.3);
  XG.tiros('lanza-a-la-cornisa', {
    perilla: t => ({ et: 'v₀, velocidad inicial (m/s)', min: 0, max: t.max, cara: v => v, lee: v => `${v} m/s` }),
    meta: t => t.r, alto: 200, ms: 1600, pie: 'Fija la velocidad inicial y suelta.',
    dib(t, v, K, p, f) {
      let h = K.l(20, 186, 320, 186, 'lm') + K.t(330, 196, `g = ${N(t.g)} m/s²`, 's tm', 'end');
      if (t.s0 > 0) h += K.r(150, Yc(t, t.s0), 70, 186 - Yc(t, t.s0), 'fn', 2) + K.t(146, Yc(t, t.s0) + 4, `${N(t.s0)} m`, 's tm', 'end');
      h += K.l(110, Yc(t, t.h), 250, Yc(t, t.h), 'lo gr') + K.t(254, Yc(t, t.h) + 4, `${t.que}: ${N(t.h)} m`, 's to', 'start');
      if (v == null) return h + K.c(185, Yc(t, t.s0) - 7, 7, 'fA');
      const tau = f * v / t.g, s = t.s0 + v * tau - t.g * tau * tau / 2, top = t.s0 + v * v / (2 * t.g), bien = v === t.r;
      h += K.l(185, Yc(t, t.s0) - 7, 185, Yc(t, s) - 7, 'lm d') + K.c(185, Yc(t, s) - 7, 7, f >= 1 ? (bien ? 'fo' : 'ff') : 'fA');
      return h + K.f(f * 3 - 2, K.t(20, 20, `cima: ${N(top)} m`, `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    falla: (t, v) => { const top = t.s0 + v * v / (2 * t.g); return `Con v₀ = ${v} m/s sube hasta ${N(top)} m: ${top > t.h ? 'se pasa de' : 'no llega a'} los ${N(t.h)} m.`; },
    cuenta: t => `$v_0^2 = 2 \\cdot ${N(t.g)} \\cdot ${t.s0 ? `(${t.h} - ${t.s0})` : t.h} = ${N(t.r * t.r)} \\;\\Rightarrow\\; v_0 = ${t.r}$ m/s`,
  });
})();
