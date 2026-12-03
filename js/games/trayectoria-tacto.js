// Preicfes · Matemáticas · «Cuadráticas: trayectorias y máximos» (icf-ma-curvas-1) con manipulación directa (spec
// 2026-12-03-ma-interactiva). Motivo de la lección: un campo abierto (css: .lesson[data-leccion="icf-ma-curvas-1"]): hay suelo,
// algo sale, sube y cae. Se arrastra el punto más alto, los pies del chorro o el balde; la curva completa solo se ve al comprobar.
const TRAY = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const S = 178;   // el suelo
  const geo = (p, h = 140) => ({ X: x => 26 + x * 290 / p.xm, Y: y => S - y * h / p.ym, dx: px => (px - 26) * p.xm / 290, dy: py => (S - py) * p.ym / h });
  // Suelo con su regla y, si hay p.sy, la regla de alturas.
  const campo = (K, p, g) => {
    let s = K.r(0, S, 340, 48, 'su sn', 0) + K.l(0, S, 340, S, 'gr');
    for (let x = 0; x <= p.xm; x++) s += K.l(g.X(x), S, g.X(x), S + (x % (p.sx || 2) ? 4 : 8), 'lm') + (x % (p.sx || 2) ? '' : K.t(g.X(x), S + 22, x, 's tm'));
    s += K.t(g.X(p.xm), S + 38, p.ex || 'metros', 's tm', 'end');
    if (p.sy) for (let y = p.sy; y <= p.ym; y += p.sy) s += K.l(g.X(0) - 3, g.Y(y), g.X(p.xm), g.Y(y), 'lr') + K.t(g.X(0) - 7, g.Y(y) + 4, y, 's tm', 'end');
    return s;
  };
  const curva = (K, g, fn, a, b, cls, tope = 1e9) => {
    if (b - a < 1e-6) return '';
    const pts = [], n = Math.max(2, Math.ceil((b - a) * 6));
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; pts.push([g.X(x), g.Y(Math.min(tope, fn(x)))]); }
    return K.pl(pts, cls);
  };
  const bandera = (K, x, y, cls = 'fG') => K.l(x, y, x, y - 26, 'lm') + K.p([[x, y - 26], [x + 13, y - 21], [x, y - 16]], cls);

  // 1 · El punto más alto: se ve solo la subida. La bajada es su espejo, y aparece al comprobar.
  XG.tacto('arco-vertice', {
    ini: p => ({ x: p.a + 1, y: 2 }), alto: () => 226, ms: 1700, pie: 'Arrastra el punto más alto: la subida lo sigue.',
    asas: p => { const g = geo(p); return [{ k: ['x', 'y'], min: [p.a + 1, 1], max: [p.xm, p.ym], paso: 1, cara: XG.asa.xy, en: v => [g.X(v.x), g.Y(v.y)], de: (x, y) => [g.dx(x), g.dy(y)] }]; },
    ok: (v, p) => v.x === (p.a + p.b) / 2 && v.y === p.k, sol: p => ({ x: (p.a + p.b) / 2, y: p.k }), texto: p => `el punto más alto en (${(p.a + p.b) / 2}, ${p.k})`,
    dib(v, K, p, f) {
      const g = geo(p), fn = x => v.y * (1 - ((x - v.x) / (v.x - p.a)) ** 2), cae = 2 * v.x - p.a, xb = p.a + f * (cae - p.a);
      let s = campo(K, p, g) + K.l(g.X(0), g.Y(p.k), g.X(p.xm), g.Y(p.k), 'lg d') + K.t(g.X(p.xm), g.Y(p.k) - 6, `${p.k} m`, 's tg', 'end') + bandera(K, g.X(p.b), S);
      s += curva(K, g, fn, p.a, v.x, 'la gr') + K.c(g.X(p.a), S, 5, 'fA');
      if (f) s += curva(K, g, fn, v.x, Math.max(v.x, Math.min(xb, p.xm + 2)), 'la gr d') + K.c(g.X(xb), g.Y(Math.max(0, fn(xb))), 7, 'fG')
        + K.f(f, K.l(g.X(v.x), g.Y(v.y), g.X(v.x), S, 'lm d') + K.l(g.X(p.a), S - 9, g.X(v.x) - 3, S - 9, 'lg') + K.t((g.X(p.a) + g.X(v.x)) / 2, S - 15, N(v.x - p.a), 's tg') + (cae <= p.xm ? K.l(g.X(v.x) + 3, S - 9, g.X(cae), S - 9, 'lg') + K.t((g.X(v.x) + g.X(cae)) / 2, S - 15, N(v.x - p.a), 's tg') : ''));
      return s;
    },
    aviso: (v, p) => (v.y !== p.k ? `Subió hasta ${N(v.y)} m y debía llegar justo a ${p.k}.` : `Avanza ${N(v.x - p.a)} m subiendo y otros ${N(v.x - p.a)} bajando: cae en ${N(2 * v.x - p.a)}, no en ${p.b}.`),
    bien: (v, p) => `El punto más alto queda en la mitad: (${p.a} + ${p.b}) ÷ 2 = ${v.x}.`,
    lee: (v, p) => `$\\dfrac{${p.a} + ${p.b}}{2} = ${(p.a + p.b) / 2}$`,
  });

  // 2 · La fórmula punto por punto: tres instantes, tres alturas. La curva los une al comprobar.
  const alt = (p, t) => p.A * t * t + p.B * t;
  XG.tacto('pelota-en-t', {
    ini: () => ({ y0: 0, y1: 0, y2: 0 }), alto: () => 226, ms: 1900, pie: 'Sube cada punto a la altura de ese instante.',
    asas: p => { const g = geo(p); return p.ts.map((t, i) => ({ k: `y${i}`, min: 0, max: p.ym, paso: p.paso || 1, cara: XG.asa.v, en: v => [g.X(t), g.Y(v[`y${i}`])], de: (x, y) => g.dy(y) })); },
    ok: (v, p) => p.ts.every((t, i) => v[`y${i}`] === alt(p, t)), sol: p => Object.fromEntries(p.ts.map((t, i) => [`y${i}`, alt(p, t)])),
    texto: p => p.ts.map(t => `en ${t} s, ${alt(p, t)} m`).join('; '),
    dib(v, K, p, f) {
      const g = geo(p), fin = -p.B / p.A, tb = f * fin;
      let s = campo(K, p, g);
      p.ts.forEach((t, i) => { s += K.l(g.X(t), S, g.X(t), g.Y(v[`y${i}`]), 'la d') + K.f(f, K.t(g.X(t), g.Y(v[`y${i}`]) - 16, N(v[`y${i}`]), 'ta')); });
      if (f) s += curva(K, g, t => alt(p, t), 0, Math.min(tb, p.xm), 'lg gr') + K.c(g.X(Math.min(tb, p.xm)), g.Y(Math.max(0, alt(p, tb))), 7, 'fG');
      return s + K.c(g.X(0), S, 5, 'fG');
    },
    aviso(v, p) { const i = p.ts.findIndex((t, j) => v[`y${j}`] !== alt(p, t)), t = p.ts[i]; return `En t = ${t}: ${N(p.A)} · ${t * t} + ${p.B} · ${t} = ${N(alt(p, t))}, y pusiste ${N(v[`y${i}`])}.`; },
    bien: (v, p) => `${p.ts.map(t => alt(p, t)).join(', ')}: sube, llega arriba y baja por las mismas alturas.`,
  });

  // 3 · El espejo: un punto de la curva y el eje. El otro punto de igual altura está al otro lado, a la misma distancia.
  XG.tacto('espejo-parabola', {
    ini: p => ({ x: p.eje, y: 2 }), alto: () => 226, pie: 'Arrastra el punto a su lugar en la curva.',
    asas: p => { const g = geo(p); return [{ k: ['x', 'y'], min: [0, 1], max: [p.xm, p.ym], paso: 1, cara: XG.asa.xy, en: v => [g.X(v.x), g.Y(v.y)], de: (x, y) => [g.dx(x), g.dy(y)] }]; },
    ok: (v, p) => v.x === 2 * p.eje - p.q[0] && v.y === p.q[1], sol: p => ({ x: 2 * p.eje - p.q[0], y: p.q[1] }), texto: p => `(${2 * p.eje - p.q[0]}, ${p.q[1]})`,
    dib(v, K, p, f) {
      const g = geo(p), d = Math.abs(p.eje - p.q[0]), a = (p.k - p.q[1]) / (d * d), fn = x => p.k - a * (x - p.eje) ** 2, r = Math.sqrt(p.k / a);
      let s = campo(K, p, g) + K.l(g.X(p.eje), S, g.X(p.eje), g.Y(p.ym), 'lg d') + K.t(g.X(p.eje), g.Y(p.ym) - 6, 'lo más alto', 's tg');
      s += K.f(f, curva(K, g, fn, Math.max(0, p.eje - r), Math.min(p.xm, p.eje + r), 'lg gr') + K.cota(g.X(Math.min(p.q[0], p.eje)), g.Y(p.q[1]) + 12, g.X(Math.max(p.q[0], p.eje)), g.Y(p.q[1]) + 12, d)
        + (v.x !== p.eje ? K.cota(g.X(Math.min(v.x, p.eje)), g.Y(v.y) + 12, g.X(Math.max(v.x, p.eje)), g.Y(v.y) + 12, N(Math.abs(v.x - p.eje)), v.x === 2 * p.eje - p.q[0] ? 'tm' : 'tf') : ''));
      return s + K.c(g.X(p.q[0]), g.Y(p.q[1]), 6, 'fG') + K.t(g.X(p.q[0]) - 10, g.Y(p.q[1]) - 9, `(${p.q[0]}, ${p.q[1]})`, 's tg', 'end');
    },
    aviso: (v, p) => (v.y !== p.q[1] ? `Quedó a ${N(v.y)} m de alto: debía estar a la misma altura, ${p.q[1]}.` : `El punto conocido está a ${Math.abs(p.eje - p.q[0])} del eje; el tuyo, a ${N(Math.abs(v.x - p.eje))}${(v.x - p.eje) * (p.q[0] - p.eje) > 0 ? ', y del mismo lado' : ''}.`),
    bien: (v, p) => `A ${Math.abs(p.eje - p.q[0])} del eje por cada lado: ${p.eje} + ${Math.abs(p.eje - p.q[0])} = ${v.x}.`,
  });

  // 4 · Los pies del chorro: donde la altura vale 0. La curva se arma sobre los pies que se pongan.
  XG.tacto('pies-chorro', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }), alto: () => 226, pie: 'Arrastra los dos pies de la curva por el suelo.',
    asas: p => { const g = geo(p); return ['a', 'b'].map(k => ({ k, min: 0, max: p.xm, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [g.X(v[k]), S + 2], de: x => g.dx(x), limita: v => v.a < v.b })); },
    ok: (v, p) => v.a === p.r[0] && v.b === p.r[1], sol: p => ({ a: p.r[0], b: p.r[1] }), texto: p => `x = ${p.r[0]} y x = ${p.r[1]}`,
    dib(v, K, p, f) {
      const g = geo(p), de = x => (x - p.r[0]) * (p.r[1] - x);
      let s = campo(K, p, g) + curva(K, g, x => (x - v.a) * (v.b - x), v.a, v.b, 'la gr', p.ym + 1);
      s += K.f(f, curva(K, g, de, p.r[0], p.r[1], 'lg d') + [v.a, v.b].map(x => K.t(g.X(x), S - 12, N(de(x)), de(x) ? 'tf' : 'to')).join(''));
      return s;
    },
    aviso(v, p) { const x = v.a !== p.r[0] ? v.a : v.b; return `En x = ${x} la altura es (${x} − ${p.r[0]})(${p.r[1]} − ${x}) = ${N((x - p.r[0]) * (p.r[1] - x))}, no 0.`; },
    bien: (v, p) => `Un producto vale 0 cuando uno de sus factores vale 0: en ${p.r[0]} y en ${p.r[1]}.`,
    lee: (v, p) => `$(x - ${p.r[0]})(${p.r[1]} - x) = 0$`,
  });

  // 5 · El corral contra el muro: se arrastra el fondo y abajo queda la huella de cada área probada.
  const U = 13, MY = 26;
  XG.tacto('corral-cuerda', {
    ini: () => ({ x: 1 }), alto: () => 250, pie: 'Arrastra el fondo del corral y mira la huella de abajo.',
    asas: p => [{ k: 'x', min: 1, max: p.L / 2 - 1, paso: 1, inv: true, cara: XG.asa.v, en: v => [170, MY + v.x * U], de: (x, y) => (y - MY) / U }],
    ok: (v, p) => v.x === p.L / 4, sol: p => ({ x: p.L / 4 }), texto: p => `${p.L / 4} m de fondo y ${p.L / 2} m de frente`,
    vivo: (v, p) => `$${v.x} + ${p.L - 2 * v.x} + ${v.x} = ${p.L}$ m de malla`,
    dib(v, K, p, f, mem = {}) {
      const w = p.L - 2 * v.x, x0 = 170 - w * U / 2, B = 232, top = (p.L / 4) * (p.L / 2), gx = x => 60 + x * 220 / (p.L / 2), gy = a => B - a / top * 62;
      mem.vistos = mem.vistos || {};
      if (!f && Number.isInteger(v.x)) mem.vistos[v.x] = 1;
      let s = K.r(20, MY - 12, 300, 12, 'fz', 2) + K.t(24, MY - 16, 'muro', 's tm', 'start') + K.r(x0, MY, w * U, v.x * U, 'fa', 0);
      for (let i = 1; i < w; i++) s += K.l(x0 + i * U, MY, x0 + i * U, MY + v.x * U, 'lr');
      for (let j = 1; j < v.x; j++) s += K.l(x0, MY + j * U, x0 + w * U, MY + j * U, 'lr');
      s += K.t(x0 - 8, MY + v.x * U / 2 + 4, `${N(v.x)} m`, 's ta', 'end') + K.t(170 + 30, MY + v.x * U + 16, `${N(w)} m`, 's ta', 'start');
      s += K.l(gx(0), B, gx(p.L / 2), B, 'lm') + K.t(gx(0) - 8, B + 4, 'área', 's tm', 'end');
      for (let x = 0; x <= p.L / 2; x++) s += K.l(gx(x), B, gx(x), B + 4, 'lm') + (x % 2 ? '' : K.t(gx(x), B + 17, x, 's tm'));
      Object.keys(mem.vistos).forEach(k => { const x = +k, a = x * (p.L - 2 * x); s += K.l(gx(x), B, gx(x), gy(a), 'lr') + K.c(gx(x), gy(a), x === v.x ? 5 : 3.5, x === v.x ? 'fA' : 'fG'); });
      const pts = []; for (let x = 0; x <= p.L / 2 + 1e-9; x += 0.25) pts.push([gx(x), gy(x * (p.L - 2 * x))]);
      return s + K.f(f, K.pl(pts, 'lg d') + K.t(gx(v.x), gy(v.x * w) - 9, `${N(v.x * w)} m²`, v.x === p.L / 4 ? 'to' : 'tf'));
    },
    aviso: (v, p) => `${v.x} × ${p.L - 2 * v.x} = ${v.x * (p.L - 2 * v.x)} m²: hay un fondo que encierra más.`,
    bien: (v, p) => `Con fondo 0 o ${p.L / 2} no encierra nada; en la mitad, ${v.x}, encierra lo más: ${v.x} × ${p.L - 2 * v.x} = ${v.x * (p.L - 2 * v.x)} m².`,
  });

  // 6 · Abre o cierra: y = a·x². Se ve solo un trozo junto al vértice; al comprobar la curva sigue hasta la boya (o pasa lejos).
  const AX = { X: x => 170 + x * 36, Y: y => 122 - y * 13 };
  XG.tacto('abre-curva', {
    ini: () => ({ a: 1 }), alto: () => 244, ms: 1500, pie: 'Sube o baja el punto: la curva abre, cierra o se voltea.',
    asas: () => [{ k: 'a', min: -2, max: 2, paso: 0.5, cara: XG.asa.v, en: v => [AX.X(1), AX.Y(v.a)], de: (x, y) => (122 - y) / 13 }],
    ok: (v, p) => v.a === p.q[1] / (p.q[0] * p.q[0]), sol: p => ({ a: p.q[1] / (p.q[0] * p.q[0]) }), texto: p => `a = ${N(p.q[1] / (p.q[0] * p.q[0]))}`,
    vivo: v => `$y = ${String(v.a).replace('-', '-')}\\,x^2$`,
    dib(v, K, p, f) {
      const g = AX, lim = 1 + f * 3, tope = v.a ? Math.min(lim, Math.sqrt(8.4 / Math.abs(v.a))) : lim;
      let s = '';
      for (let x = -4; x <= 4; x++) s += K.l(g.X(x), g.Y(-8), g.X(x), g.Y(8), x ? 'lr' : 'lm') + (x ? K.t(g.X(x), g.Y(0) + 15, N(x), 's tm') : '');
      for (let y = -8; y <= 8; y += 2) s += K.l(g.X(-4), g.Y(y), g.X(4), g.Y(y), y ? 'lr' : 'lm') + (y ? K.t(g.X(-4) - 5, g.Y(y) + 4, N(y), 's tm', 'end') : '');
      s += curva(K, g, x => v.a * x * x, -tope, tope, 'la gr') + K.c(g.X(0), g.Y(0), 4, 'fk');
      const da = f >= 1 && v.a * p.q[0] * p.q[0] === p.q[1];
      s += `<circle class="xf fn xv-late" cx="${g.X(p.q[0])}" cy="${g.Y(p.q[1])}" r="11" style="stroke:var(--gold)"/>` + K.c(g.X(p.q[0]), g.Y(p.q[1]), 6, da ? 'fo' : 'fG') + K.t(g.X(p.q[0]) + 14, g.Y(p.q[1]) + 16, `(${N(p.q[0])}, ${N(p.q[1])})`, 's tg', 'start');
      return s;
    },
    aviso: (v, p) => `Con a = ${N(v.a)}, en x = ${p.q[0]} vale ${N(v.a)} · ${p.q[0] * p.q[0]} = ${N(v.a * p.q[0] * p.q[0])}, y el punto está en ${N(p.q[1])}.`,
    bien: (v, p) => `${N(p.q[1])} ÷ ${p.q[0] * p.q[0]} = ${N(v.a)}: negativa abre hacia abajo, y lejos de 0 se cierra.`,
    lee: (v, p) => `$a \\cdot ${p.q[0]}^2 = ${p.q[1]}$`,
  });

  // 7 · En movimiento: el balde se deja donde va a caer el chorro. Al soltarlo, sale el agua.
  XG.suelta('atrapa-balde', {
    alto: 226, ms: 1700, pie: 'Lleva el balde a donde cae el agua y suéltalo.',
    asa: (t, p) => { const g = geo(p); return { min: 0, max: p.xm, paso: 1, ini: t.a, cara: XG.asa.h, en: x => [g.X(x), S + 32], de: px => g.dx(px) }; },
    meta: t => 2 * t.eje - t.a,
    dib(t, x, K, p, f) {
      const g = geo(p), d = t.eje - t.a, fn = u => t.k * (1 - ((u - t.eje) / d) ** 2), cae = 2 * t.eje - t.a, da = x === cae, bx = g.X(x);
      let s = campo(K, p, g) + K.r(g.X(t.a) - 5, S - 12, 10, 12, 'fz', 2);
      if (!t.sin) s += K.l(g.X(t.eje), S, g.X(t.eje), g.Y(t.k), 'lg d') + K.c(g.X(t.eje), g.Y(t.k), 4.5, 'fG') + K.t(g.X(t.eje), g.Y(t.k) - 10, 'lo más alto', 's tg') + curva(K, g, fn, t.a, t.a + d * 0.45, 'la d');
      if (f) s += curva(K, g, fn, t.a, t.a + f * 2 * d, 'la gr xv-fluye');
      s += K.p([[bx - 13, S - 18], [bx + 13, S - 18], [bx + 9, S], [bx - 9, S]], f >= 1 ? (da ? 'fo' : 'ff') : 'fa') + (x !== t.a || f ? K.l(bx, S + 2, bx, S + 10, 'la') : '');
      return s + (f >= 1 && !da ? bandera(K, g.X(cae), S, 'fF') : '');
    },
    falla: (t, x) => `El agua cae en ${2 * t.eje - t.a}, no en ${x}: avanza ${t.eje - t.a} m subiendo y lo mismo bajando.`,
    cuenta: t => `$${t.eje} + (${t.eje} - ${t.a}) = ${2 * t.eje - t.a}$`,
  });

  return { geo, campo, curva, bandera, alt, N };
})();
