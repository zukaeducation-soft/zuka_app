// Preicfes · Matemáticas · mundo base «Potencias, Raíces y Plano» (spec 2026-11-30-preicfes-ma-potencias): cuatro juegos sobre
// XG.figura. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que eligió el estudiante.
//   patio-cuadrado  params { n, max, et }                                   v { l }  baldosas por lado de un patio cuadrado
//   saltos-de-diez  params { a: { t, e, txt }, b: { t, e, txt }, lo, hi }   v { k }  saltos de × 10 para ir del tamaño b al a
//   ubica-punto     params { P: [x, y], et, otros: [{ t, P }] }             v { x, y }  el lugar de un punto en el plano
//   mide-tramo      params { A: [x, y], B: [x, y], et: [A, B], u }          v { d }  la distancia entre dos puntos de una misma línea
(() => {
  const M = n => String(n).replace('-', '−');
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const milT = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');

  // ------------------------------------------------------------------------------------------------- patio cuadrado
  // Un patio cuadrado de l por l baldosas. Al comprobar, las n baldosas entran una tras otra: sobran o faltan.
  XG.figura('patio-cuadrado', {
    ini: () => ({ l: 1 }),
    manijas: p => [{ k: 'l', min: 1, max: p.max, paso: 1, et: `${p.et || 'baldosas'} por lado` }],
    ok: (v, p) => v.l * v.l === p.n, sol: p => ({ l: Math.round(Math.sqrt(p.n)) }),
    texto: p => { const r = Math.round(Math.sqrt(p.n)); return `Lado $${r}$, porque $${r} \\cdot ${r} = ${p.n}$`; },
    alto: () => 236, ms: 1800, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const l = Math.round(v.l), c = Math.min(14, 136 / l), x0 = 220 - l * c / 2, y0 = 22, cu = l * l, pon = Math.floor(Math.min(cu, p.n) * Math.min(1, f));
      // las baldosas que hay, en un montón a la izquierda
      let h = '';
      for (let i = 0; i < 5; i++) h += K.r(26 + i * 3, 104 - i * 9, 54, 12, i % 2 ? 'fa' : 'fA', 2);
      h += K.t(56, 136, `${mil(p.n)}`, 'b ta') + K.t(56, 154, p.et || 'baldosas', 's tm');
      h += K.r(x0, y0, l * c, l * c, 'fc', 2);
      for (let i = 1; i < l; i++) h += K.l(x0 + i * c, y0, x0 + i * c, y0 + l * c, 'lr') + K.l(x0, y0 + i * c, x0 + l * c, y0 + i * c, 'lr');
      for (let i = 0; i < pon; i++) h += K.r(x0 + (i % l) * c + 0.8, y0 + Math.floor(i / l) * c + 0.8, c - 1.6, c - 1.6, Math.floor(i / l) % 2 ? 'fa' : 'fA', 1.5);
      h += K.t(x0 + l * c / 2, y0 + l * c + 14, `lado ${l}`, 's tm');
      if (f >= 1) h += cu === p.n ? K.t(220, 190, 'no sobra ni falta ninguna', 's to')
        : cu < p.n ? K.t(220, 190, `sobran ${mil(p.n - cu)} ${p.et || 'baldosas'}`, 's tg') : K.t(220, 190, `faltan ${mil(cu - p.n)} ${p.et || 'baldosas'}`, 's tg');
      return h;
    },
    lee: v => `$${Math.round(v.l)} \\cdot ${Math.round(v.l)} = ${milT(Math.round(v.l) ** 2)}$`,
    aviso: (v, p) => (v.l * v.l < p.n ? `Un cuadrado de ese lado es pequeño: sobran ${p.et || 'baldosas'}.` : `Un cuadrado de ese lado es grande: faltan ${p.et || 'baldosas'}.`),
    bien: (v, p) => `${v.l} por ${v.l} son ${mil(p.n)}: la raíz cuadrada es el lado.`,
  });

  // ------------------------------------------------------------------------------------------------- saltos de diez
  // Una escalera de potencias de 10. El tamaño b está marcado; la ficha salta k veces × 10 desde b. Al comprobar aparece a.
  const X10 = (e, p) => 30 + (e - p.lo) / (p.hi - p.lo) * 280;
  XG.figura('saltos-de-diez', {
    ini: () => ({ k: 0 }),
    manijas: p => [{ k: 'k', min: 0, max: p.hi - p.b.e, paso: 1, et: 'saltos de × 10' }],
    ok: (v, p) => v.k === p.a.e - p.b.e, sol: p => ({ k: p.a.e - p.b.e }),
    texto: p => { const d = p.a.e - p.b.e; return `$10^{${p.a.e}} \\div 10^{${p.b.e}} = 10^{${d}}$: ${d} saltos, $${milT(10 ** d)}$ veces`; },
    alto: () => 214, ms: 1600, pie: 'Mueve la perilla: cada salto multiplica por 10.',
    dib(v, K, p, f) {
      const y = 90, k = Math.round(v.k), fin = p.b.e + k;
      let h = K.r(20, 8, 300, 30, 'fc', 8) + K.t(170, 28, `${p.a.t}: ${p.a.txt}`, 's ta');
      h += K.l(X10(p.lo, p), y, X10(p.hi, p), y, 'lm');
      for (let e = p.lo; e <= p.hi; e++) h += K.l(X10(e, p), y - 6, X10(e, p), y + 6, e === 0 ? 'la' : 'lm') + K.t(X10(e, p), y + 24, `10${SUP(e)}`, `s ${e === 0 ? 'ta' : 'tm'}`);
      h += K.c(X10(p.b.e, p), y, 6, 'fg') + K.t(X10(p.b.e, p), y + 40, p.b.t, 's tg') + K.t(X10(p.b.e, p), y + 54, p.b.txt, 's tm');
      // los saltos que se piden: arcos de × 10
      for (let i = 0; i < k; i++) {
        const a = X10(p.b.e + i, p), b = X10(p.b.e + i + 1, p), on = f > 0 && i < Math.ceil(f * k);
        h += K.arc((a + b) / 2, y, (b - a) / 2, 0, 180, on ? 'la gr' : 'lm d');
        if (on) h += K.t((a + b) / 2, y - (b - a) / 2 - 6, '×10', 's ta');
      }
      h += K.c(X10(fin, p), y, 7, 'fA');
      if (f >= 1) h += K.l(X10(p.a.e, p), 40, X10(p.a.e, p), y - 8, `${k === p.a.e - p.b.e ? 'lo' : 'lg'} d`);
      return h;
    },
    lee: (v, p) => `$10^{${p.b.e}} \\cdot 10^{${Math.round(v.k)}} = 10^{${p.b.e + Math.round(v.k)}}$`,
    aviso: (v, p) => (v.k > p.a.e - p.b.e ? `Te pasaste: ${p.a.txt} es 10${SUP(p.a.e)}.` : `Faltan saltos: ${p.a.txt} es 10${SUP(p.a.e)}.`),
    bien: (v, p) => `${p.a.e - p.b.e} saltos de × 10: ${mil(10 ** (p.a.e - p.b.e))} veces.`,
  });

  // ------------------------------------------------------------------------------------------------- el plano
  const N = 6, U = 17, PX = x => 170 + x * U, PY = y => 112 - y * U;
  const red = K => {
    let h = '';
    for (let i = -N; i <= N; i++) h += K.l(PX(i), PY(-N), PX(i), PY(N), i ? 'lr' : 'lm') + K.l(PX(-N), PY(i), PX(N), PY(i), i ? 'lr' : 'lm');
    for (const i of [-4, -2, 2, 4]) h += K.t(PX(i), PY(0) + 14, M(i), 's tm') + K.t(PX(0) - 6, PY(i) + 4, M(i), 's tm', 'end');
    return h + K.t(PX(N) + 2, PY(0) - 6, 'x', 's tm', 'end') + K.t(PX(0) + 6, PY(N) + 10, 'y', 's tm', 'start');
  };
  const lugar = (K, t, [x, y], cls = 'fa') => K.r(PX(x) - 5, PY(y) - 5, 10, 10, cls, 2) + K.t(PX(x) + (x < 0 || x > 3 ? -9 : 9), PY(y) - 8, t, 's tm', x < 0 || x > 3 ? 'end' : 'start');

  // Se arrastra el punto a (x, y). Al comprobar, se camina desde el origen: primero de lado (x), luego de alto (y).
  XG.figura('ubica-punto', {
    ini: () => ({ x: 0, y: 0 }), alto: () => 224, ms: 1500, pie: 'Arrastra el punto.',
    manijas: () => [{ k: ['x', 'y'], min: [-N, -N], max: [N, N], paso: 1, r: 10, en: v => [PX(v.x), PY(v.y)], de: (x, y) => [(x - 170) / U, (112 - y) / U] }],
    ok: (v, p) => v.x === p.P[0] && v.y === p.P[1], sol: p => ({ x: p.P[0], y: p.P[1] }),
    texto: p => `$(${p.P[0]}, ${p.P[1]})$: ${Math.abs(p.P[0])} a la ${p.P[0] < 0 ? 'izquierda' : 'derecha'} y ${Math.abs(p.P[1])} hacia ${p.P[1] < 0 ? 'abajo' : 'arriba'}`,
    dib(v, K, p, f) {
      let h = red(K) + (p.otros || []).map(o => lugar(K, o.t, o.P)).join('') + K.c(PX(0), PY(0), 3.5, 'fF');
      if (f > 0) {   // la caminata de lo que se eligió: primero de lado, luego de alto
        const a = Math.min(1, f * 2), b = Math.max(0, f * 2 - 1);
        h += K.l(PX(0), PY(0), PX(v.x * a), PY(0), 'la gr') + (b > 0 ? K.l(PX(v.x), PY(0), PX(v.x), PY(v.y * b), 'la gr') : '');
      }
      if (f >= 1) h += lugar(K, p.et, p.P, 'fA');
      return h;
    },
    lee: v => `$(${v.x}, ${v.y})$`,
    aviso: (v, p) => (v.x === p.P[1] && v.y === p.P[0] && p.P[0] !== p.P[1] ? 'Cambiaste el orden: el primer número es x, de lado; el segundo es y, de alto.'
      : Math.abs(v.x) === Math.abs(p.P[0]) && Math.abs(v.y) === Math.abs(p.P[1]) ? 'Mira los signos: x negativa va a la izquierda; y negativa, hacia abajo.' : 'Cuenta desde el origen: primero de lado, después de alto.'),
    bien: (v, p) => `${p.et} está en (${p.P.join(', ')}).`,
  });

  // Dos puntos en una misma fila (o columna); la cinta mide de uno a otro. Al comprobar, la cinta se tiende desde A.
  const largo = p => Math.abs(p.B[0] - p.A[0]) + Math.abs(p.B[1] - p.A[1]);
  XG.figura('mide-tramo', {
    ini: () => ({ d: 0 }), alto: () => 260, ms: 1500, pie: 'Mueve la perilla.',
    manijas: () => [{ k: 'd', min: 0, max: 12, paso: 1, et: 'distancia' }],
    ok: (v, p) => v.d === largo(p), sol: p => ({ d: largo(p) }),
    texto: p => { const i = p.A[1] === p.B[1] ? 0 : 1, m = Math.max(p.A[i], p.B[i]), n = Math.min(p.A[i], p.B[i]); return `$${m} - ${n < 0 ? `(${n})` : n} = ${largo(p)}$${p.u ? ` ${p.u}` : ''}`; },
    dib(v, K, p, f) {
      const ejes = K.l(PX(-N), PY(0), PX(N), PY(0), 'lm') + K.l(PX(0), PY(-N), PX(0), PY(N), 'lm') + K.t(PX(N) + 2, PY(0) - 6, 'x', 's tm', 'end') + K.t(PX(0) + 6, PY(N) + 10, 'y', 's tm', 'start') + K.t(PX(0) - 4, PY(0) + 14, '0', 's tm', 'end');
      const pt = (Q, t) => K.c(PX(Q[0]), PY(Q[1]), 5, 'fa') + K.t(PX(Q[0]), PY(Q[1]) - 10, `${t} (${M(Q[0])}, ${M(Q[1])})`, 's ta');
      let h = ejes + pt(p.A, p.et?.[0] || 'A') + pt(p.B, p.et?.[1] || 'B');
      if (f > 0) {
        const hz = p.A[1] === p.B[1], s = Math.sign(hz ? p.B[0] - p.A[0] : p.B[1] - p.A[1]) || 1, L = Math.round(v.d) * Math.min(1, f);
        const [x1, y1] = [PX(p.A[0]), PY(p.A[1])], [x2, y2] = hz ? [PX(p.A[0] + s * L), y1] : [x1, PY(p.A[1] + s * L)];
        h += K.l(x1, y1, x2, y2, `${f >= 1 && Math.round(v.d) === largo(p) ? 'lo' : 'la'} gr`);
        if (f >= 1) h += hz ? K.t((x1 + x2) / 2, y1 + 18, `${Math.round(v.d)}`, 's ta') : K.t(x1 + 10, (y1 + y2) / 2 + 4, `${Math.round(v.d)}`, 's ta', 'start');
      }
      return h;
    },
    lee: (v, p) => `$${Math.round(v.d)}$ ${p.u || ''}`,
    aviso: (v, p) => { const i = p.A[1] === p.B[1] ? 0 : 1, cruza = p.A[i] * p.B[i] < 0; return v.d === Math.abs(Math.abs(p.A[i]) - Math.abs(p.B[i])) && cruza ? 'Los puntos están a lados distintos del cero: se suman los dos tramos.' : v.d > largo(p) ? 'La cinta se pasó del punto.' : 'La cinta no alcanza el punto.'; },
    bien: (v, p) => `De un punto al otro hay ${largo(p)}${p.u ? ` ${p.u}` : ''}.`,
  });

  // En movimiento: un dron vuela por las calles de A a B (primero de lado, después de alto) con las cuadras que se le den.
  // tiros [{ q, A, B, r, c, e }]
  const XD = x => 170 + x * 20, YD = y => 75 - y * 11;
  XG.tiros('dron-cuadras', {
    perilla: () => ({ et: 'Cuadras', min: 0, max: 16, lee: v => `${v} ${v === 1 ? 'cuadra' : 'cuadras'}` }), meta: t => t.r, alto: 138, ms: 1700,
    dib(t, v, K, p, f) {
      let h = '';
      for (let i = -6; i <= 6; i++) h += K.l(XD(i), YD(-5), XD(i), YD(5), i ? 'lr' : 'lm');
      for (let i = -5; i <= 5; i++) h += K.l(XD(-6), YD(i), XD(6), YD(i), i ? 'lr' : 'lm');
      for (const [Q, s] of [[t.A, 'A'], [t.B, 'B']]) h += K.c(XD(Q[0]), YD(Q[1]), 4.5, 'fa') + K.t(XD(Q[0]) + 7, YD(Q[1]) - 6, s, 's ta', 'start');
      const dx = Math.abs(t.B[0] - t.A[0]), k = v == null ? 0 : Math.max(0, v * f), a = Math.min(k, dx), b = Math.max(0, k - dx);
      const sx = Math.sign(t.B[0] - t.A[0]) || 1, sy = Math.sign(t.B[1] - t.A[1]) || 1, x = t.A[0] + sx * a, y = t.A[1] + sy * b;
      if (k > 0) h += K.l(XD(t.A[0]), YD(t.A[1]), XD(x), YD(t.A[1]), 'la gr') + (b > 0 ? K.l(XD(x), YD(t.A[1]), XD(x), YD(y), 'la gr') : '');
      const dy = Math.max(10, YD(y) - 12);   // el dron vuela un poco por encima de su camino
      return h + K.r(XD(x) - 7, dy - 4, 14, 8, 'fA', 3) + K.l(XD(x) - 9, dy - 6, XD(x) - 3, dy - 6, 'la') + K.l(XD(x) + 3, dy - 6, XD(x) + 9, dy - 6, 'la');
    },
    falla: (t, v) => t.e?.[v] || (v > t.r ? 'Se pasó del punto B.' : 'No llegó al punto B.'), cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira las cuadras y suelta: el dron sale.',
  });
})();
