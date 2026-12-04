// Preicfes · Matemáticas · mundo icf-ma-ecuaciones: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Un ambiente por lección: 1 la balanza de la plaza (latón), 2 el taller de máquinas, 3 el puerto de noche con sus faros,
// 4 la zona de carga. Nada dice la respuesta mientras se arma: la escena corre (o se revela) al lanzar o al comprobar.
const MAEC = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const T = x => String(Math.round(x * 100) / 100);
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const tramo = (t, a, b) => lim((t - a) / (b - a), 0, 1);
  const suave = t => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
  const guia = texto => [['drag', texto, { tile: '●', slot: 'ahí' }]];
  // Una expresión con cajas y pesas: 3x + 2, x, 10, 0.
  const expr = (A, B, x = 'x') => { const a = A ? `${A === 1 ? '' : A}${x}` : ''; return a && B ? `${a} + ${B}` : a || `${B}`; };
  const signo = b => `${b < 0 ? '-' : '+'} ${Math.abs(b)}`;

  // ─────────────────────────────────────────────── lección 1 · la balanza de la plaza
  // Balanza de platos: la cruz gira en (cx, by); `th` en grados, positivo = baja la izquierda. iz/de dibujan sobre cada plato.
  const balanza = (K, o) => {
    const r = o.th * Math.PI / 180, dx = o.L * Math.cos(r), dy = o.L * Math.sin(r);
    const L = [o.cx - dx, o.by + dy], R = [o.cx + dx, o.by - dy], pl = [L[0], o.py + dy], pr = [R[0], o.py - dy], w = o.w || 104;
    let s = K.p([[o.cx - 34, o.base], [o.cx + 34, o.base], [o.cx + 7, o.by + 8], [o.cx - 7, o.by + 8]], 'fz');
    s += K.r(o.cx - 46, o.base, 92, 8, 'fz', 3);
    [[L, pl], [R, pr]].forEach(([E, P]) => { s += K.l(E[0], E[1], P[0] - w / 2 + 6, P[1], 'lm') + K.l(E[0], E[1], P[0] + w / 2 - 6, P[1], 'lm'); });
    s += K.l(L[0], L[1], R[0], R[1], 'gr') + K.c(o.cx, o.by, 6, 'fk');
    s += K.l(o.cx, o.by, o.cx - 28 * Math.sin(r), o.by - 28 * Math.cos(r), 'lf gr');
    if (o.traba) s += K.r(o.cx - 30, o.by + 6, 16, 12, 'fg', 2) + K.r(o.cx + 14, o.by + 6, 16, 12, 'fg', 2);
    s += (o.iz ? o.iz(pl[0], pl[1]) : '') + (o.de ? o.de(pr[0], pr[1]) : '');
    return s + K.r(pl[0] - w / 2, pl[1], w, 7, 'fz', 3) + K.r(pr[0] - w / 2, pr[1], w, 7, 'fz', 3);
  };
  const caja = (K, x, y, et = '?', cls = 'fa', w = 20, h = 18) => K.r(x - w / 2, y, w, h, cls, 3) + (et ? K.t(x, y + h / 2 + 4, et, 's') : '');
  const pesa = (K, x, y, cls = 'fg') => K.r(x - 9, y, 18, 7, cls, 2);
  const giro = (dif, t) => { const f = lim(dif * 2.6, -15, 15), s = tramo(t, 0.35, 0.9); return dif ? f * suave(s) : 2.5 * Math.sin(s * 14) * (1 - s); };

  // 1 · Quita lo mismo de los dos platos (ensayo). Se arrastra la pila de cajas y la de pesas de cada plato; al lanzar se suelta
  // la traba. Se logra si queda derecha con las cajas solas de un lado y las pesas solas del otro.
  const BQ = { cx: 170, by: 60, L: 85, py: 200, base: 234, hc: 20, hp: 9 };
  const quedan = (v, p) => ({ A: p.a - v.qa, B: p.b - v.qb, C: p.c - v.qc, D: p.d - v.qd });
  const despejada = q => (q.A > 0 && q.B === 0 && q.C === 0 && q.D > 0) || (q.C > 0 && q.D === 0 && q.A === 0 && q.B > 0);
  const pesoBQ = (q, x) => [q.A * x + q.B, q.C * x + q.D];
  XG.ensayo('balanza-quita', {
    guia: guia('Arrastra hacia abajo cada pila para quitar cajas o pesas y toca ▶: se suelta la traba.'),
    pie: 'Quita cajas o pesas de cada plato y suelta la traba.', alto: () => 248, ms: 2400, intentos: 3,
    lanza: () => [312, 222],
    ini: () => ({ qa: 0, qb: 0, qc: 0, qd: 0 }),
    asas: p => [['qa', 'a', BQ.cx - BQ.L - 22, BQ.hc], ['qb', 'b', BQ.cx - BQ.L + 22, BQ.hp], ['qc', 'c', BQ.cx + BQ.L - 22, BQ.hc], ['qd', 'd', BQ.cx + BQ.L + 22, BQ.hp]]
      .map(([k, n, x, h]) => ({ k, min: 0, max: p[n], paso: 1, cara: XG.asa.v, en: v => [x, BQ.py - (p[n] - v[k]) * h], de: (px, py) => p[n] - (BQ.py - py) / h })),
    logra: (v, p) => { const q = quedan(v, p), [l, r] = pesoBQ(q, p.x); return l === r && despejada(q); },
    resultado: (v, p) => {
      const q = quedan(v, p), [l, r] = pesoBQ(q, p.x);
      if (l > r) return 'Bajó la izquierda: de ese lado quitaste menos peso que del otro.';
      if (l < r) return 'Bajó la derecha: de ese lado quitaste menos peso que del otro.';
      if (!despejada(q)) return 'Quedó derecha, pero aún hay cajas y pesas revueltas: falta despejar.';
      const k = q.A || q.C, m = q.D || q.B;
      return `Quedó derecha: ${k} ${k === 1 ? 'caja pesa' : 'cajas pesan'} lo que ${m} pesas.`;
    },
    sol: p => ({ qa: p.c, qb: p.b, qc: p.c, qd: p.b }),
    texto: p => `cada caja pesa ${p.x}`,
    aviso: (v, p) => `Quita lo mismo de los dos platos: ${p.c === 1 ? 'una caja' : `${p.c} cajas`} de cada lado deja las cajas solo a la izquierda, y ${p.b} pesas de cada lado deja las pesas solo a la derecha.`,
    bien: (v, p) => { const q = quedan(v, p), k = q.A || q.C, m = q.D || q.B; return `Lo mismo en los dos platos: ${k} ${k === 1 ? 'caja pesa' : 'cajas pesan'} ${m}, así que cada caja pesa ${N(m / k)}.`; },
    lee: (v, p) => { const q = quedan(v, p); return `$${expr(p.a, p.b)} = ${expr(p.c, p.d)} \\;\\to\\; ${expr(q.A, q.B)} = ${expr(q.C, q.D)}$`; },
    dib(v, K, p, t, mem) {
      const q = quedan(v, p), [l, r] = pesoBQ(q, p.x), th = t > 0 ? giro(l - r, t) : 0, va = 1 - tramo(t, 0, 0.3), sale = 24 * tramo(t, 0, 0.3);
      const logro = t >= 1 && l === r && despejada(q), et = logro ? N(p.x) : '?';
      const pila = (n, quita, cajas) => (px, py) => {
        let s = '';
        for (let i = 0; i < n; i++) {
          const h = cajas ? BQ.hc : BQ.hp, x = px + (cajas ? -22 : 22), y = py - (i + 1) * h + 1;
          if (i >= n - quita) s += K.f(va, cajas ? K.r(x - 10, y - sale, 20, 18, 'fn d', 3) : K.r(x - 9, y - sale, 18, 7, 'fn d', 2));
          else s += cajas ? caja(K, x, y, et) : pesa(K, x, y);
        }
        return s;
      };
      let s = balanza(K, { ...BQ, th, traba: t < 0.35,
        iz: (x, y) => pila(p.a, v.qa, true)(x, y) + pila(p.b, v.qb, false)(x, y),
        de: (x, y) => pila(p.c, v.qc, true)(x, y) + pila(p.d, v.qd, false)(x, y) });
      s += pesa(K, 17, 230) + K.t(30, 237, 'pesa de 1 kg', 's tm', 'start');
      mem.rastros.forEach((rr, i) => {
        const [a, b] = pesoBQ(quedan(rr.v, p), p.x);
        s += K.t(8, 16 + i * 14, `${i + 1}: ${a > b ? 'bajó la izquierda' : a < b ? 'bajó la derecha' : 'derecha, sin despejar'}`, 's tm rastro', 'start');
      });
      return s;
    },
  });

  // 2 · La cinta de la frase (tacto): se arma el modelo de barras con bloques x y bloques del número que se suma.
  const CF = { x0: 24, w: 292, y: 58, h: 40 };
  const cinta = (v, p) => {
    const w5 = p.n / p.total * CF.w, wx = (CF.w - v.f * w5) / v.k, out = [];
    if (v.f === v.k) for (let i = 0; i < v.k; i++) out.push(['x', wx], ['n', w5]);
    else { for (let i = 0; i < v.k; i++) out.push(['x', wx]); for (let i = 0; i < v.f; i++) out.push(['n', w5]); }
    return out;
  };
  const dice = (v, p) => (v.f === v.k && v.k > 1 ? `${v.k}(x + ${p.n})` : `${expr(v.k, v.f ? v.f * p.n : 0)}`);
  XG.tacto('cinta-frase', {
    guia: guia('Arrastra las dos palancas: cambian cuántos bloques x y cuántos del número forman la cinta.'),
    pie: 'Arma la cinta con bloques x y bloques del número.', alto: () => 226,
    ini: () => ({ k: 1, f: 0 }),
    asas: p => [{ k: 'k', min: 1, max: p.maxk, paso: 1, cara: XG.asa.h, en: v => [96 + (v.k - 1) / (p.maxk - 1) * 200, 152], de: x => 1 + (x - 96) / 200 * (p.maxk - 1) },
      { k: 'f', min: 0, max: p.maxf, paso: 1, cara: XG.asa.h, en: v => [96 + v.f / p.maxf * 200, 200], de: x => (x - 96) / 200 * p.maxf }],
    ok: (v, p) => v.k === p.k && v.f === p.f, sol: p => ({ k: p.k, f: p.f }), texto: p => p.texto,
    vivo: (v, p) => `$${dice(v, p)} = ${p.total}$`,
    dib(v, K, p, f) {
      let s = K.cota(CF.x0, CF.y - 16, CF.x0 + CF.w, CF.y - 16, '', 'tm') + K.t(170, CF.y - 22, `${p.total}`, 's tg');
      let x = CF.x0;
      const xv = (p.total - v.f * p.n) / v.k;
      cinta(v, p).forEach(([q, w]) => {
        s += K.r(x + 1, CF.y, w - 2, CF.h, q === 'x' ? 'fa' : 'fg', 4) + K.t(x + w / 2, CF.y + 25, q === 'x' ? (f > 0.5 ? N(xv) : 'x') : `${p.n}`, 's');
        x += w;
      });
      if (v.f === v.k && v.k > 1) for (let i = 0; i < v.k; i++) { const w = CF.w / v.k, a = CF.x0 + i * w; s += K.l(a + 4, CF.y + CF.h + 8, a + w - 4, CF.y + CF.h + 8, 'la'); }
      s += K.t(16, 157, 'x', 'b ta', 'start') + K.l(96, 152, 296, 152, 'lm gr') + K.t(16, 205, `+${p.n}`, 'b tg', 'start') + K.l(96, 200, 296, 200, 'lm gr');
      for (let i = 0; i < p.maxk; i++) s += K.l(96 + i / (p.maxk - 1) * 200, 146, 96 + i / (p.maxk - 1) * 200, 158, 'lm');
      for (let i = 0; i <= p.maxf; i++) s += K.l(96 + i / p.maxf * 200, 194, 96 + i / p.maxf * 200, 206, 'lm');
      return s + K.f(f, K.t(170, 128, `x = ${N(xv)}`, 'b ta'));
    },
    aviso: (v, p) => `Tu cinta dice $${dice(v, p)} = ${p.total}$; ${p.mira}`,
    bien: (v, p) => `${p.ok} La cinta dice $${p.texto}$: x vale ${N((p.total - p.f * p.n) / p.k)}.`,
  });

  // 3 · La torre de los seguidos (ensayo): se arrastra el primero de cinco números seguidos; al lanzar se apilan en una torre.
  const TS = { y0: 210, ux: 2.2, ut: 0.72, x0: 34 };
  const sumaS = (v, p) => p.n * v.a + p.n * (p.n - 1) / 2;
  XG.ensayo('torre-seguidos', {
    guia: guia('Arrastra la primera columna: las demás la siguen de uno en uno. Toca ▶ para apilarlas.'),
    pie: 'Mueve la primera columna y apila la torre.', alto: () => 236, ms: 2200,
    lanza: () => [312, 212],
    ini: p => ({ a: p.min }),
    asas: p => [{ k: 'a', min: p.min, max: p.max, paso: 1, cara: XG.asa.v, en: v => [TS.x0 + 10, TS.y0 - v.a * TS.ux], de: (x, y) => (TS.y0 - y) / TS.ux }],
    logra: (v, p) => sumaS(v, p) === p.S,
    resultado: (v, p) => { const s = sumaS(v, p); return s < p.S ? `La torre llegó a ${s}: se quedó corta.` : s > p.S ? `La torre llegó a ${s}: se pasó.` : `La torre llegó justo a ${p.S}.`; },
    sol: p => ({ a: (p.S - p.n * (p.n - 1) / 2) / p.n }),
    texto: p => { const a = (p.S - p.n * (p.n - 1) / 2) / p.n; return `de ${a} a ${a + p.n - 1}`; },
    aviso: (v, p) => `Si los ${p.n} fueran iguales, cada uno valdría ${p.S} ÷ ${p.n}: ese es el del medio. Cada corrida te dijo cuánto faltó o sobró.`,
    bien: (v, p) => `El del medio es ${p.S} ÷ ${p.n} = ${v.a + (p.n - 1) / 2}; van de ${v.a} a ${v.a + p.n - 1}.`,
    lee: (v, p) => `$${Array.from({ length: p.n }, (_, i) => v.a + i).join(' + ')} = ${sumaS(v, p)}$`,
    dib(v, K, p, t, mem) {
      const Ty = TS.y0 - p.S * TS.ut, tx = 236;
      let s = K.l(16, TS.y0, 324, TS.y0, 'lm gr') + K.l(tx - 16, Ty, tx + 52, Ty, 'lg gr d') + K.t(tx + 56, Ty + 4, `${p.S}`, 's tg', 'start');
      mem.rastros.forEach(r => { const y = TS.y0 - sumaS(r.v, p) * TS.ut; s += K.l(tx - 6, y, tx + 42, y, 'la rastro') + K.t(tx - 10, y + 4, `${sumaS(r.v, p)}`, 's tm rastro', 'end'); });
      let alto = 0;
      for (let i = 0; i < p.n; i++) {
        const val = v.a + i, h = val * TS.ux, x = TS.x0 + i * 24, e = tramo(t, i / p.n * 0.8, i / p.n * 0.8 + 0.2), ht = val * TS.ut;
        const X = x + (tx - x) * e, W = 20 + 16 * e, H = h + (ht - h) * e, Y = TS.y0 - H - alto * e;
        s += K.r(X, Y, W, H, 'fa', 3) + (H > 14 ? K.t(X + W / 2, Y + 14, `${val}`, 's') : '');
        if (e >= 1) alto += ht;
      }
      return s;
    },
  });

  // 4 · La línea de las edades (tacto): dos banderas sobre los años; en cada una, mamá e hijo a escala. La diferencia no cambia.
  const LE = p => ({ X: t => 24 + (t - p.min) / (p.max - p.min) * 292, y: 150 });
  const persona = (K, x, base, edad, cls) => { const h = 10 + edad * 1.05; return K.r(x - 5, base - h + 10, 10, h - 10, cls, 4) + K.c(x, base - h + 4, 6, cls); };
  XG.tacto('linea-edades', {
    guia: guia('Arrastra cada bandera sobre los años: las dos personas crecen o se encogen con ella.'),
    pie: 'Arrastra las dos banderas sobre la línea de los años.', alto: () => 226,
    ini: () => ({ t1: 0, t2: 0 }),
    asas: p => { const g = LE(p); return [{ k: 't1', min: p.min, max: p.max, paso: 1, cara: XG.asa.h, en: v => [g.X(v.t1), 182], de: x => p.min + (x - 24) / 292 * (p.max - p.min) },
      { k: 't2', min: p.min, max: p.max, paso: 1, cara: XG.asa.h, en: v => [g.X(v.t2), 210], de: x => p.min + (x - 24) / 292 * (p.max - p.min) }]; },
    ok: (v, p) => p.a + v.t1 === p.k1 * (p.b + v.t1) && p.a + v.t2 === p.k2 * (p.b + v.t2),
    sol: p => ({ t1: (p.a - p.k1 * p.b) / (p.k1 - 1), t2: (p.a - p.k2 * p.b) / (p.k2 - 1) }),
    texto: p => { const t1 = (p.a - p.k1 * p.b) / (p.k1 - 1), t2 = (p.a - p.k2 * p.b) / (p.k2 - 1); return `${t1 < 0 ? `hace ${-t1}` : `en ${t1}`} años y ${t2 < 0 ? `hace ${-t2}` : `en ${t2}`} años`; },
    dib(v, K, p, f) {
      const g = LE(p);
      let s = K.l(16, g.y, 324, g.y, 'lm gr');
      for (let t = p.min; t <= p.max; t++) s += K.l(g.X(t), g.y - (t % 5 ? 3 : 6), g.X(t), g.y + (t % 5 ? 3 : 6), 'lm') + (t % 10 || !t ? '' : K.t(g.X(t), g.y + 20, t > 0 ? `+${t}` : N(t), 's tm'));
      s += K.t(g.X(0), g.y + 20, 'hoy', 's ta');
      s += K.f(0.45, persona(K, g.X(0) - 7, g.y - 4, p.a, 'fc') + persona(K, g.X(0) + 7, g.y - 4, p.b, 'fc'));
      s += K.t(18, 16, `hoy: ${p.na} ${p.a} y ${p.nb} ${p.b}`, 's tm', 'start') + K.t(322, 16, `se llevan ${p.a - p.b}`, 's tg', 'end');
      [['t1', p.k1, 182, 'fa'], ['t2', p.k2, 210, 'fg']].forEach(([k, m, y, cls]) => {
        const x = g.X(v[k]), A = p.a + v[k], B = p.b + v[k];
        s += K.l(x, g.y + 6, x, y - 12, 'la') + K.p([[x, y - 26], [x + 22, y - 21], [x, y - 16]], cls) + K.t(x + 26, y - 17, `×${m}`, 's ta', 'start');
        if (B > 0) s += persona(K, x - 7, g.y - 4, A, cls) + persona(K, x + 7, g.y - 4, B, cls);
        s += K.f(f, K.t(x, k === 't1' ? 36 : 52, `${A} y ${B}`, 's ta'));
      });
      return s;
    },
    aviso: (v, p) => { const A = p.a + v.t1, B = p.b + v.t1, C = p.a + v.t2, D = p.b + v.t2; return A !== p.k1 * B ? `En la bandera ×${p.k1} tendrían ${A} y ${B}: ${A} no es ${p.k1} veces ${B}. La diferencia, ${p.a - p.b}, debe ser ${p.k1 - 1} veces la edad del ${p.nb}.` : `En la bandera ×${p.k2} tendrían ${C} y ${D}: ${C} no es ${p.k2} veces ${D}. La diferencia debe ser ${p.k2 - 1} vez la edad del ${p.nb}.`; },
    bien: (v, p) => `Se llevan ${p.a - p.b} siempre: ${p.a - p.b} = ${p.k1 - 1} · ${p.b + v.t1} y ${p.a - p.b} = ${p.k2 - 1} · ${p.b + v.t2}.`,
  });

  // 5 · La cerca de la huerta (tacto): se arrastra la esquina del rectángulo sobre el papel cuadriculado (1 m por cuadro).
  const CH = { x0: 36, y0: 206, u: 18 };
  XG.tacto('cerca-huerta', {
    guia: guia('Arrastra la esquina de la huerta: cada cuadrito del papel mide un metro.'),
    pie: 'Arrastra la esquina de la huerta.', alto: () => 226,
    ini: () => ({ l: 3, a: 3 }),
    asas: p => [{ k: ['l', 'a'], min: [1, 1], max: [p.lmax, p.amax], paso: [1, 1], r: 14, cara: XG.asa.xy, en: v => [CH.x0 + v.l * CH.u, CH.y0 - v.a * CH.u], de: (x, y) => [(x - CH.x0) / CH.u, (CH.y0 - y) / CH.u] }],
    ok: (v, p) => v.l === p.k * v.a - p.q && 2 * (v.a + v.l) === p.P,
    sol: p => { const a = (p.P / 2 + p.q) / (p.k + 1); return { a, l: p.k * a - p.q }; },
    texto: p => { const a = (p.P / 2 + p.q) / (p.k + 1); return `${a} m de ancho y ${p.k * a - p.q} m de largo`; },
    vivo: v => `$\\text{ancho } ${v.a}, \\text{ largo } ${v.l}$`,
    dib(v, K, p, f) {
      const X = CH.x0 + v.l * CH.u, Y = CH.y0 - v.a * CH.u;
      let s = '';
      for (let i = 0; i <= p.lmax; i++) s += K.l(CH.x0 + i * CH.u, CH.y0 - p.amax * CH.u, CH.x0 + i * CH.u, CH.y0, 'ls');
      for (let j = 0; j <= p.amax; j++) s += K.l(CH.x0, CH.y0 - j * CH.u, CH.x0 + p.lmax * CH.u, CH.y0 - j * CH.u, 'ls');
      s += K.r(CH.x0, Y, v.l * CH.u, v.a * CH.u, 'su', 2) + K.pl([[CH.x0, Y], [X, Y], [X, CH.y0], [CH.x0, CH.y0], [CH.x0, Y]], 'lg gr');
      for (let i = 0; i <= v.l; i++) s += K.c(CH.x0 + i * CH.u, Y, 2.2, 'fG sn') + K.c(CH.x0 + i * CH.u, CH.y0, 2.2, 'fG sn');
      for (let j = 1; j < v.a; j++) s += K.c(CH.x0, CH.y0 - j * CH.u, 2.2, 'fG sn') + K.c(X, CH.y0 - j * CH.u, 2.2, 'fG sn');
      s += K.t(CH.x0 + v.l * CH.u / 2, CH.y0 + 15, `largo ${v.l}`, 's tm') + K.t(CH.x0 - 6, CH.y0 - v.a * CH.u / 2 + 4, `${v.a}`, 's tm', 'end');
      s += K.t(322, CH.y0 + 15, `cerca de ${p.P} m`, 's tg', 'end');
      return s + K.f(f, K.t(322, 16, `2 · (${v.a} + ${v.l}) = ${2 * (v.a + v.l)}`, 's ta', 'end'));
    },
    aviso: (v, p) => (v.l !== p.k * v.a - p.q ? `Con ${v.a} de ancho, el largo debería ser ${p.k} · ${v.a} − ${p.q} = ${p.k * v.a - p.q}, no ${v.l}.` : `El largo sí cumple la regla, pero la cerca da 2 · (${v.a} + ${v.l}) = ${2 * (v.a + v.l)}, no ${p.P}: ancho y largo juntos suman la mitad de la cerca.`),
    bien: (v, p) => `${v.l} = ${p.k} · ${v.a} − ${p.q} y la cerca da 2 · (${v.a} + ${v.l}) = ${p.P} m.`,
  });

  // 6 · La tijera de la cuerda (tacto, gimnasio): se arrastra el corte sobre la regla.
  const TC = p => ({ X: m => 22 + m / p.L * 296, y: 84 });
  XG.tacto('tijera-cuerda', {
    guia: guia('Arrastra la tijera sobre la regla: corta la cuerda en dos trozos.'),
    pie: 'Arrastra la tijera hasta donde hay que cortar.', alto: () => 196,
    ini: () => ({ c: 1 }),
    asas: p => { const g = TC(p); return [{ k: 'c', min: 1, max: p.L - 1, paso: 1, cara: XG.asa.h, en: v => [g.X(v.c), 128], de: x => (x - 22) / 296 * p.L }]; },
    ok: (v, p) => p.L - v.c === p.k * v.c + p.m, sol: p => ({ c: (p.L - p.m) / (p.k + 1) }),
    texto: p => { const c = (p.L - p.m) / (p.k + 1); return `${c} m y ${p.L - c} m`; },
    dib(v, K, p, f) {
      const g = TC(p), X = g.X(v.c);
      let s = '';
      for (let m = 0; m <= p.L; m++) s += K.l(g.X(m), g.y + 10, g.X(m), g.y + (m % 5 ? 15 : 20), 'lm') + (m % 5 ? '' : K.t(g.X(m), g.y + 34, m, 's tm'));
      s += K.l(22, g.y, X - 3, g.y, 'la gr') + K.l(X + 3, g.y, 318, g.y, 'lg gr') + K.l(X, g.y - 14, X, 116, 'lf d');
      if (f > 0) {
        const y = 156, u = 296 / p.L;
        let x = 22;
        for (let i = 0; i < p.k; i++) { s += K.f(f, K.r(x, y, v.c * u, 12, 'fa', 2)); x += v.c * u; }
        s += K.f(f, K.r(x, y, p.m * u, 12, 'ff', 2) + K.r(22, y + 16, (p.L - v.c) * u, 12, 'fg', 2) + K.t(x + p.m * u + 4, y + 10, `+${p.m}`, 's tf', 'start'));
      }
      return s + K.t(22, 30, `cuerda de ${p.L} m`, 's tm', 'start');
    },
    aviso: (v, p) => `Quedaron ${v.c} y ${p.L - v.c}: ${p.k} · ${v.c} + ${p.m} = ${p.k * v.c + p.m}, no ${p.L - v.c}. Sin los ${p.m} de más, la cuerda son ${p.k + 1} trozos cortos.`,
    bien: (v, p) => `${p.k} · ${v.c} + ${p.m} = ${p.L - v.c}: los dos trozos suman ${p.L} m.`,
  });

  // 7 · La grúa (suelta, gimnasio): se escoge el peso de cada caja en el medidor de la grúa y, al soltar, las cajas bajan al plato.
  const GC = { cx: 150, by: 64, L: 88, py: 190, base: 222, gx: 314, g0: 196, g1: 40 };
  const contenido = (K, n, m, x, py, et) => {
    let s = '';
    for (let i = 0; i < n; i++) s += caja(K, x - 30 + (i % 3) * 22, py - 19 - Math.floor(i / 3) * 20, et);
    if (m) s += K.r(x + 22, py - 24, 26, 24, 'fg', 6) + K.t(x + 35, py - 8, `${m}`, 's');
    return s;
  };
  XG.suelta('grua-caja', {
    guia: guia('Arrastra el medidor de la grúa al peso de cada caja y suéltalo: la balanza dirá.'),
    alto: 232, ms: 1900, pie: 'Escoge el peso de la caja y suelta.',
    asa: (t, p) => ({ min: 0, max: p.max, paso: 1, ini: 0, cara: XG.asa.v, en: x => [GC.gx, GC.g0 - x / p.max * (GC.g0 - GC.g1)], de: (px, py) => (GC.g0 - py) / (GC.g0 - GC.g1) * p.max }),
    meta: t => (t.d - t.b) / (t.a - t.c),
    dib(t, x, K, p, f) {
      const dif = (t.a * x + t.b) - (t.c * x + t.d), th = f > 0 ? giro(dif, f) : 0, et = f > 0 ? N(x) : '?';
      let s = balanza(K, { ...GC, th, traba: f < 0.35, iz: (px, py) => contenido(K, t.a, t.b, px, py, et), de: (px, py) => contenido(K, t.c, t.d, px, py, et) });
      s += K.l(GC.gx, GC.g1, GC.gx, GC.g0, 'lm gr') + K.l(GC.gx - 20, 22, GC.gx + 10, 22, 'gr') + K.l(GC.gx - 20, 22, GC.gx - 20, 32, 'lm');
      for (let k = 0; k <= p.max; k += 5) { const y = GC.g0 - k / p.max * (GC.g0 - GC.g1); s += K.l(GC.gx - 6, y, GC.gx + 6, y, 'lm') + K.t(GC.gx - 10, y + 4, k, 's tm', 'end'); }
      return s + (f === 0 && x ? K.t(GC.gx - 18, GC.g0 - x / p.max * (GC.g0 - GC.g1) - 10, `${x}`, 'b ta', 'end') : '');
    },
    falla: (t, x) => { const l = t.a * x + t.b, r = t.c * x + t.d; return `Con cajas de ${x}, la izquierda pesa ${l} y la derecha ${r}: ${l > r ? 'bajó la izquierda' : 'bajó la derecha'}.`; },
    cuenta: t => `$${expr(t.a, t.b)} = ${expr(t.c, t.d)} \\Rightarrow x = ${T((t.d - t.b) / (t.a - t.c))}$`,
  });

  // ─────────────────────────────────────────────── lección 2 · el taller de máquinas
  // 1 · El engranaje de la regla (ensayo): dos engranajes (× y +) que se pueden poner en cualquier orden. Al lanzar, las tres
  // bolas pasan por la máquina y salen con su número; se logra si salen los tres números de la tabla.
  const ER = { s: [122, 212], gy: 112, y0: 156, y1: 76, ys: [70, 106, 142] };
  const corre = (v, x) => (v.o ? (x + v.b) * v.a : x * v.a + v.b);
  const opTex = (v, k) => (k === 'a' ? `× ${v.a}` : `${v.b < 0 ? '−' : '+'} ${Math.abs(v.b)}`);
  const rueda = (K, x, y, r, dientes, giroG, cls) => {
    let s = K.c(x, y, r, cls);
    for (let i = 0; i < dientes; i++) { const a = giroG + i * 360 / dientes, [p, q] = K.at(x, y, r, a), [u, w] = K.at(x, y, r + 6, a); s += K.l(p, q, u, w, 'la gr'); }
    return s + K.c(x, y, r - 12, 'fc');
  };
  const regla = v => (v.o ? `${v.a}(x ${signo(v.b)})` : `${v.a}x ${signo(v.b)}`);
  XG.ensayo('engranaje-regla', {
    guia: guia('Sube o baja cada engranaje y mueve la palanca del orden; toca ▶ para pasar las bolas.'),
    pie: 'Arma la regla con los dos engranajes y su orden, y pasa las bolas.', alto: () => 250, ms: 3000, vive: true,
    lanza: () => [312, 226],
    ini: () => ({ a: 1, b: 0, o: 0 }),
    asas: p => [
      { k: 'a', min: p.amin, max: p.amax, paso: 1, cara: XG.asa.v, en: v => [ER.s[v.o], ER.y0 - (v.a - p.amin) / (p.amax - p.amin) * (ER.y0 - ER.y1)], de: (x, y) => p.amin + (ER.y0 - y) / (ER.y0 - ER.y1) * (p.amax - p.amin) },
      { k: 'b', min: p.bmin, max: p.bmax, paso: 1, cara: XG.asa.v, en: v => [ER.s[1 - v.o], ER.y0 - (v.b - p.bmin) / (p.bmax - p.bmin) * (ER.y0 - ER.y1)], de: (x, y) => p.bmin + (ER.y0 - y) / (ER.y0 - ER.y1) * (p.bmax - p.bmin) },
      { k: 'o', min: 0, max: 1, paso: 1, cara: XG.asa.h, en: v => [140 + v.o * 64, 196], de: x => (x - 140) / 64 },
    ],
    logra: (v, p) => p.pares.every(([e, s]) => corre(v, e) === s),
    resultado: (v, p) => { const m = p.pares.filter(([e, s]) => corre(v, e) === s).length; return `Salieron ${p.pares.map(([e]) => N(corre(v, e))).join(', ')}: ${m === p.pares.length ? 'los tres coinciden' : m ? `${m} de 3 coinciden` : 'ninguno coincide'}.`; },
    sol: p => p.sol, texto: p => p.texto,
    aviso: (v, p) => `De una entrada a otra mira cuánto cambia la salida: eso dice el engranaje ×. Después revisa si el + va antes o después. ${p.mira}`,
    bien: v => `La regla es $${regla(v)}$: sirve con las tres entradas de la tabla.`,
    lee: v => `$${v.o ? `(x ${signo(v.b)}) \\cdot ${v.a}` : `x \\cdot ${v.a} ${signo(v.b)}`}$`,
    dib(v, K, p, t, mem) {
      const gira = t > 0 ? t * 900 : (mem.reloj || 0) * 20, ka = v.o ? 1 : 0;
      let s = K.r(76, 78, 182, 72, 'fz', 10) + K.r(84, 86, 166, 56, 'fc', 8);
      s += rueda(K, ER.s[ka], ER.gy, 22, 8, gira, 'fa') + K.t(ER.s[ka], ER.gy + 5, opTex(v, 'a'), 's');
      s += rueda(K, ER.s[1 - ka], ER.gy, 22, 8, -gira, 'fg') + K.t(ER.s[1 - ka], ER.gy + 5, opTex(v, 'b'), 's');
      s += K.l(140, 196, 204, 196, 'lm gr') + K.t(124, 220, 'primero ×', 's tm') + K.t(220, 220, 'primero +', 's tm');
      s += K.t(34, 48, 'entra', 's tm') + K.t(272, 48, 'debe salir', 's tm');
      p.pares.forEach(([e, out], i) => {
        const y = ER.ys[i], e2 = tramo(t, i / 3, (i + 1) / 3);
        s += K.c(34, y, 12, 'fc') + K.t(34, y + 5, e, 's') + K.r(252, y - 11, 40, 22, 'fg', 5) + K.t(272, y + 5, out, 's');
        if (t > 0 && e2 > 0 && e2 < 1) {
          const pasos = [[34, y], [ER.s[0], ER.gy], [ER.s[1], ER.gy], [314, y]], k = Math.min(2, Math.floor(e2 * 3)), u = e2 * 3 - k;
          const [x1, y1] = pasos[k], [x2, y2] = pasos[k + 1], val = k === 0 ? e : k === 1 ? (v.o ? e + v.b : e * v.a) : corre(v, e);
          s += K.c(x1 + (x2 - x1) * u, y1 + (y2 - y1) * u, 11, 'fA') + K.t(x1 + (x2 - x1) * u, y1 + (y2 - y1) * u + 4, N(val), 's tc');
        }
        if (t > 0 && e2 >= 1) { const bien = corre(v, e) === out; s += K.r(298, y - 11, 36, 22, bien ? 'fo' : 'ff', 5) + K.t(316, y + 5, N(corre(v, e)), 's'); }
      });
      if (mem.rastros.length) s += K.t(170, 20, `antes salió: ${mem.rastros.map(r => p.pares.map(([e]) => N(corre(r.v, e))).join(', ')).join(' · ')}`, 's tm rastro');
      return s;
    },
  });

  // 2 · El rectángulo del producto (tacto): un cuadrado x por x; se estiran la franja de la derecha y la de abajo.
  const RP = { x0: 40, y0: 34, X: 100, u: 12 };
  XG.tacto('rect-producto', {
    guia: guia('Arrastra el borde derecho y el de abajo: cada franja es de barras x por 1.'),
    pie: 'Estira las dos franjas del rectángulo.', alto: () => 248,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, cara: XG.asa.h, en: v => [RP.x0 + RP.X + v.a * RP.u, RP.y0 + RP.X / 2], de: x => (x - RP.x0 - RP.X) / RP.u },
      { k: 'b', min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [RP.x0 + RP.X / 2, RP.y0 + RP.X + v.b * RP.u], de: (x, y) => (y - RP.y0 - RP.X) / RP.u }],
    ok: (v, p) => v.a + v.b === p.s && v.a * v.b === p.p, sol: p => p.sol, texto: p => p.texto,
    vivo: v => `$(x + ${v.a})(x + ${v.b})$`,
    dib(v, K, p, f) {
      const { x0, y0, X, u } = RP, R = x0 + X, B = y0 + X;
      let s = K.r(x0, y0, X, X, 'fa', 0) + K.t(x0 + X / 2, y0 + X / 2 + 6, 'x²', 'b');
      for (let i = 0; i < v.a; i++) s += K.r(R + i * u, y0, u, X, 'fg', 0);
      for (let j = 0; j < v.b; j++) s += K.r(x0, B + j * u, X, u, 'fg', 0);
      for (let i = 0; i < v.a; i++) for (let j = 0; j < v.b; j++) s += K.r(R + i * u, B + j * u, u, u, 'ff', 0);
      s += K.t(x0 + X / 2, y0 - 8, 'x', 's tm') + K.t(x0 - 8, y0 + X / 2 + 4, 'x', 's tm', 'end');
      s += K.t(322, 196, 'debe dar', 's tm', 'end') + K.t(322, 216, p.meta, 'b ta', 'end');
      return s + K.f(f, K.t(322, 236, `da x² + ${v.a + v.b}x + ${v.a * v.b}`, 's ta', 'end'));
    },
    aviso: (v, p) => `Tu rectángulo da x² + ${v.a + v.b}x + ${v.a * v.b}: las barras son ${v.a + v.b} y la esquina tiene ${v.a * v.b} cuadritos. Busca dos números que sumen las barras pedidas y que, multiplicados, den la esquina.`,
    bien: (v, p) => `${v.a} + ${v.b} = ${v.a + v.b} barras y ${v.a} · ${v.b} = ${v.a * v.b} cuadritos: ${p.meta} = (x + ${v.a})(x + ${v.b}).`,
  });

  // 3 · La bandeja de semejantes (tacto): arriba la expresión con sus bolsas (la del signo menos, en rojo); abajo se arma lo que queda.
  const BS = { x0: 40, yb: 146, yu: 206, sb: 13, su: 12 };
  const ancho = (nb, nu) => 20 + nb * 11 + Math.ceil(nu / 2) * 11;
  const bolsa = (K, x, y, nb, nu, neg, quita) => {
    let s = K.r(x, y, ancho(nb, nu), 52, neg ? 'ff d' : 'fc', 8);
    for (let i = 0; i < nb; i++) s += K.f(1 - quita, K.r(x + 6 + i * 11, y + 8, 8, 36, neg ? 'ff' : 'fa', 2));
    for (let j = 0; j < nu; j++) s += K.f(1 - quita, K.r(x + 10 + nb * 11 + Math.floor(j / 2) * 11, y + 12 + (j % 2) * 16, 9, 9, neg ? 'ff' : 'fg', 2));
    return s;
  };
  XG.tacto('bandeja-semejantes', {
    guia: guia('Arrastra el final de cada fila de la bandeja: pon las barras x y los cuadritos que quedan.'),
    pie: 'Arma en la bandeja lo que queda al simplificar.', alto: () => 236,
    ini: () => ({ n: 0, m: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.nmax, paso: 1, cara: XG.asa.h, en: v => [BS.x0 + v.n * BS.sb + 8, BS.yb + 18], de: x => (x - BS.x0 - 8) / BS.sb },
      { k: 'm', min: 0, max: p.mmax, paso: 1, cara: XG.asa.h, en: v => [BS.x0 + v.m * BS.su + 8, BS.yu + 5], de: x => (x - BS.x0 - 8) / BS.su }],
    ok: (v, p) => v.n === p.k * p.a - p.c && v.m === p.k * p.b - p.d,
    sol: p => ({ n: p.k * p.a - p.c, m: p.k * p.b - p.d }), texto: p => `${p.k * p.a - p.c}x + ${p.k * p.b - p.d}`,
    vivo: v => `$${v.n}x + ${v.m}$`,
    dib(v, K, p, f) {
      let s = K.t(170, 18, p.tex, 's ta'), x = 14;
      for (let i = 0; i < p.k; i++) { s += bolsa(K, x, 30, p.a, p.b, false, 0); x += ancho(p.a, p.b) + 10; }
      s += K.t(x + 4, 62, '−', 'b tf') + bolsa(K, x + 16, 30, p.c, p.d, true, f);
      s += K.l(14, 124, 326, 124, 'ls') + K.t(326, 140, 'queda', 's tm', 'end');
      for (let i = 0; i < v.n; i++) s += K.r(BS.x0 + i * BS.sb, BS.yb, 9, 36, 'fa', 2);
      for (let j = 0; j < v.m; j++) s += K.r(BS.x0 + j * BS.su, BS.yu, 10, 10, 'fg', 2);
      s += K.t(26, BS.yb + 22, 'x', 's ta', 'end') + K.t(26, BS.yu + 10, '1', 's tg', 'end');
      return s + K.f(f, K.t(322, 170, `${p.k * p.a} − ${p.c} barras`, 's ta', 'end') + K.t(322, 196, `${p.k * p.b} − ${p.d} cuadritos`, 's tg', 'end'));
    },
    aviso: (v, p) => {
      if (v.n === p.k * p.a + p.c || v.m === p.k * p.b + p.d) return 'La bolsa roja lleva un menos delante: lo que tiene se quita, no se suma.';
      if (v.m === p.k * p.b || v.n === p.k * p.a) return 'El menos le quita a la bolsa roja todo lo que tiene: sus barras y también sus cuadritos.';
      if (v.n === p.a - p.c || v.m === p.b - p.d) return `El ${p.k} de adelante multiplica a toda la bolsa: hay ${p.k} bolsas iguales.`;
      return 'Cuenta las barras de todas las bolsas y quita las de la roja; haz lo mismo con los cuadritos.';
    },
    bien: (v, p) => `${p.k} bolsas dan ${p.k * p.a} barras y ${p.k * p.b} cuadritos; la roja quita ${p.c} y ${p.d}: queda ${v.n}x + ${v.m}.`,
  });

  // 4 · El alto común (tacto): las barras y los cuadritos se reparten en filas iguales; lo que no cabe se va a «sobra».
  const AC = { y0: 34, fila: 12, x0: 34 };
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  XG.tacto('alto-comun', {
    guia: guia('Arrastra el borde de abajo para cambiar cuántas filas iguales se arman.'),
    pie: 'Cambia el número de filas iguales.', alto: () => 238,
    ini: () => ({ h: 1 }),
    asas: p => [{ k: 'h', min: 1, max: p.max, paso: 1, cara: XG.asa.v, en: v => [16, AC.y0 + v.h * AC.fila], de: (x, y) => (y - AC.y0) / AC.fila }],
    ok: (v, p) => v.h === mcd(p.a, p.b), sol: p => ({ h: mcd(p.a, p.b) }), texto: p => { const h = mcd(p.a, p.b); return `${h}(${p.a / h}x + ${p.b / h})`; },
    vivo: v => `$${v.h}$ filas iguales`,
    dib(v, K, p, f) {
      const na = Math.floor(p.a / v.h), nb = Math.floor(p.b / v.h), ra = p.a % v.h, rb = p.b % v.h;
      let s = K.t(170, 20, `${p.a}x + ${p.b}: barras x y cuadritos`, 's ta');
      for (let r = 0; r < v.h; r++) {
        const y = AC.y0 + r * AC.fila;
        for (let i = 0; i < na; i++) s += K.r(AC.x0 + i * 6, y + 1, 4, 10, 'fa', 1);
        for (let j = 0; j < nb; j++) s += K.r(AC.x0 + na * 6 + 10 + j * 7, y + 3, 5, 5, 'fg', 1);
      }
      s += K.l(28, AC.y0, 28, AC.y0 + v.h * AC.fila, 'la gr');
      s += K.r(150, 196, 172, 34, 'ff d', 6) + K.t(160, 190, 'sobra', 's tf', 'start');
      for (let i = 0; i < ra; i++) s += K.r(158 + i * 6, 204, 4, 10, 'fa', 1);
      for (let j = 0; j < rb; j++) s += K.r(158 + ra * 6 + 6 + (j % 16) * 7, 204 + Math.floor(j / 16) * 9 + 2, 5, 5, 'fg', 1);
      return s + K.f(f, K.t(20, 220, `${v.h}(${N(p.a / v.h)}x + ${N(p.b / v.h)})`, 'b ta', 'start'));
    },
    aviso: (v, p) => (p.a % v.h || p.b % v.h ? `Con ${v.h} filas algo sobra: ${v.h} no divide a ${p.a % v.h ? p.a : p.b}.` : `Con ${v.h} filas no sobra nada, pero se pueden armar filas más altas: busca el número más grande que divida a los dos.`),
    bien: (v, p) => `${v.h} divide a ${p.a} y a ${p.b}, y no hay uno mayor: ${p.a}x + ${p.b} = ${v.h}(${p.a / v.h}x + ${p.b / v.h}).`,
  });

  // 5 · La esquina del cuadrado (ensayo): las barras se reparten entre la franja de la derecha y la de abajo, y se escoge cuántos
  // cuadritos van a la esquina. Al lanzar, los cuadritos vuelan a la esquina: se logra si se cierra un cuadrado.
  const EC = { x0: 30, y0: 30, X: 96, u: 11, px: 268, py: 200, hp: 4 };
  XG.ensayo('esquina-cuadrado', {
    guia: guia('Arrastra el borde de la franja y la pila de cuadritos; toca ▶ y van a la esquina.'),
    pie: 'Reparte las barras y escoge cuántos cuadritos van a la esquina.', alto: () => 250, ms: 2200,
    lanza: () => [312, 226],
    ini: () => ({ r: 0, c: 0 }),
    asas: p => [{ k: 'r', min: 0, max: p.n, paso: 1, cara: XG.asa.h, en: v => [EC.x0 + EC.X + v.r * EC.u, EC.y0 + EC.X / 2], de: x => (x - EC.x0 - EC.X) / EC.u },
      { k: 'c', min: 0, max: p.cmax, paso: 1, cara: XG.asa.v, en: v => [EC.px, EC.py - v.c * EC.hp], de: (x, y) => (EC.py - y) / EC.hp }],
    logra: (v, p) => 2 * v.r === p.n && v.c === v.r * v.r,
    resultado: (v, p) => { const r = v.r, d = p.n - r, cab = r * d; if (r !== d) return `Las franjas quedaron de ${r} y ${d} barras: la esquina es un rectángulo, no un cuadrado.`; if (v.c < cab) return 'Faltaron cuadritos: la esquina quedó con huecos.'; if (v.c > cab) return 'Sobraron cuadritos: la esquina se llenó y quedaron afuera.'; return `Se cerró un cuadrado de lado x + ${r}.`; },
    sol: p => ({ r: p.n / 2, c: (p.n / 2) ** 2 }), texto: p => `${p.n / 2} barras a cada lado y ${(p.n / 2) ** 2} cuadritos`,
    aviso: (v, p) => `Para un cuadrado las dos franjas deben ser iguales: las ${p.n} barras se parten en dos. La esquina mide lo mismo de ancho que de alto.`,
    bien: (v, p) => `x² + ${p.n}x + ${v.c} = (x + ${v.r})²: ${v.r} barras a cada lado y una esquina de ${v.r} por ${v.r}.`,
    lee: (v, p) => `$x^2 + ${p.n}x + ${v.c}$`,
    dib(v, K, p, t, mem) {
      const { x0, y0, X, u } = EC, R = x0 + X, B = y0 + X, d = p.n - v.r;
      let s = K.r(x0, y0, X, X, 'fa', 0) + K.t(x0 + X / 2, y0 + X / 2 + 6, 'x²', 'b');
      for (let i = 0; i < v.r; i++) s += K.r(R + i * u, y0, u, X, 'fg', 0);
      for (let j = 0; j < d; j++) s += K.r(x0, B + j * u, X, u, 'fg', 0);
      s += K.r(R, B, v.r * u, d * u, 'fn d', 0);
      s += K.t(x0, y0 - 10, `${p.n} barras x en total`, 's tm', 'start');
      const cab = v.r * d, e = suave(tramo(t, 0.1, 0.8));
      for (let k = 0; k < v.c; k++) {
        const hx = EC.px - 14, hy = EC.py - (k + 1) * EC.hp, dentro = k < cab;
        const tx = dentro ? R + (k % Math.max(1, v.r)) * u + 1.5 : 236 + (k % 3) * 10, ty = dentro ? B + Math.floor(k / Math.max(1, v.r)) * u + 1.5 : 226 - Math.floor((k - cab) / 3) * 10;
        const w = 28 + (8 - 28) * e, h = EC.hp - 1 + (8 - EC.hp + 1) * e;
        s += K.r(hx + (tx - hx) * e, hy + (ty - hy) * e, w, h, 'ff', 1);
      }
      s += K.t(EC.px, EC.py + 16, 'cuadritos', 's tm');
      mem.rastros.forEach((r, i) => { s += K.t(334, 20 + i * 14, `${i + 1}: ${r.v.r} y ${p.n - r.v.r} · ${r.v.c}`, 's tm rastro', 'end'); });
      return s;
    },
  });

  // 6 · El odómetro de las cifras (tacto, gimnasio): dos tambores, el de las decenas y el de las unidades.
  const OD = { xs: [136, 204], y0: 182, y1: 56 };
  XG.tacto('odometro-cifras', {
    guia: guia('Arrastra cada tambor hacia arriba o hacia abajo para cambiar su cifra.'),
    pie: 'Gira los dos tambores del contador.', alto: () => 212,
    ini: () => ({ a: 1, b: 0 }),
    asas: () => [['a', 0, 1], ['b', 1, 0]].map(([k, i, mn]) => ({ k, min: mn, max: 9, paso: 1, cara: XG.asa.v, en: v => [OD.xs[i] + 40, OD.y0 - v[k] / 9 * (OD.y0 - OD.y1)], de: (x, y) => (OD.y0 - y) / (OD.y0 - OD.y1) * 9 })),
    ok: (v, p) => v.a + v.b === p.S && (10 * v.b + v.a) - (10 * v.a + v.b) === p.D, sol: p => ({ a: (p.S - p.D / 9) / 2, b: (p.S + p.D / 9) / 2 }),
    texto: p => `${10 * (p.S - p.D / 9) / 2 + (p.S + p.D / 9) / 2}`,
    dib(v, K, p, f) {
      let s = K.r(100, 76, 140, 84, 'fz', 10);
      [['a', 0], ['b', 1]].forEach(([k, i]) => {
        const x = OD.xs[i];
        s += K.r(x - 26, 84, 52, 68, 'fc', 6) + K.t(x, 98, N((v[k] + 9) % 10), 's tm') + K.t(x, 128, v[k], 'B') + K.t(x, 148, N((v[k] + 1) % 10), 's tm');
        s += K.l(x + 40, OD.y1, x + 40, OD.y0, 'ls');
      });
      s += K.t(136, 70, 'decenas', 's tm') + K.t(204, 70, 'unidades', 's tm');
      s += K.t(170, 200, `el número: ${10 * v.a + v.b} · al revés: ${f > 0.4 ? 10 * v.b + v.a : '?'}`, 's ta');
      return s + K.t(18, 24, `cifras que suman ${p.S}`, 's tm', 'start') + K.t(18, 42, `al revés crece ${p.D}`, 's tm', 'start');
    },
    aviso: (v, p) => (v.a + v.b !== p.S ? `Tus cifras suman ${v.a + v.b}, no ${p.S}.` : `Al revés da ${10 * v.b + v.a}: cambia en ${(10 * v.b + v.a) - (10 * v.a + v.b)}, no en ${p.D}. Cada cifra que pasa a las decenas vale 10 veces más.`),
    bien: (v, p) => `${v.a} + ${v.b} = ${p.S} y ${10 * v.b + v.a} − ${10 * v.a + v.b} = ${p.D}: el número es 10 · ${v.a} + ${v.b}.`,
  });

  // 7 · La aguja del reemplazo (suelta, gimnasio): se apunta la aguja al número que la máquina va a marcar y se suelta.
  const AG = { cx: 170, cy: 166, r: 116 };
  const angAG = (x, p) => 180 - x / p.max * 180;
  XG.suelta('aguja-reemplazo', {
    guia: guia('Arrastra la punta de la aguja al número que crees que marca la máquina y suéltala.'),
    alto: 214, ms: 1800, pie: 'Apunta la aguja y suelta.',
    asa: (t, p) => ({ min: 0, max: p.max, paso: 1, ini: 0, cara: XG.asa.punto, en: x => XPK.at(AG.cx, AG.cy, AG.r, angAG(x, p)), de: (px, py) => (180 - Math.atan2(AG.cy - py, px - AG.cx) * 180 / Math.PI) / 180 * p.max }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.arc(AG.cx, AG.cy, AG.r, 0, 180, 'lm gr');
      for (let k = 0; k <= p.max; k += 5) { const [a, b] = K.at(AG.cx, AG.cy, AG.r - 6, angAG(k, p)), [c, d] = K.at(AG.cx, AG.cy, AG.r - (k % 10 ? 12 : 17), angAG(k, p)), [e, g] = K.at(AG.cx, AG.cy, AG.r - 30, angAG(k, p)); s += K.l(a, b, c, d, 'lm') + (k % 10 ? '' : K.t(e, g + 4, k, 's tm')); }
      const [px, py] = K.at(AG.cx, AG.cy, AG.r, angAG(x, p));
      s += K.l(AG.cx, AG.cy, px, py, 'la gr') + K.c(AG.cx, AG.cy, 9, 'fz');
      s += rueda(K, 40, 190, 12, 6, f * 720, 'fa') + rueda(K, 300, 190, 12, 6, -f * 720, 'fa');
      if (f > 0.6) { const ok = x === t.r; s += K.c(AG.cx, AG.cy - 44, 12, ok ? 'fo' : 'ff') + K.t(AG.cx, AG.cy - 39, ok ? '✓' : x > t.r ? '↓' : '↑', 's'); }
      return s + K.t(AG.cx, 200, t.ex, 's ta');
    },
    falla: (t, x) => t.e?.[x] || (x > t.r ? `Con ${x} la luz dice que la máquina marca menos: rehaz la cuenta en orden.` : `Con ${x} la luz dice que la máquina marca más: rehaz la cuenta en orden.`),
    cuenta: t => `$${t.c} = ${t.r}$`,
  });

  // ─────────────────────────────────────────────── lección 3 · el puerto de noche
  // 1 · Los dos faros (ensayo): se pone una lancha en un punto de la cuadrícula. Al lanzar, cada faro la alumbra y dice si su
  // condición se cumple, sobra o falta. Las corridas anteriores quedan marcadas: con dos o tres se halla el punto de las dos.
  const FS = { x0: 36, y0: 214, u: 22 };
  const resto = (e, v) => e[0] * v.x + e[1] * v.y - e[2];
  const dicho = r => (r === 0 ? 'justo' : r > 0 ? `sobran ${r}` : `faltan ${-r}`);
  const termo = (e, v) => `${e[0]} \\cdot ${v.x} ${e[1] < 0 ? '-' : '+'} ${Math.abs(e[1])} \\cdot ${v.y} = ${e[0] * v.x + e[1] * v.y}`;
  XG.ensayo('faros-sistema', {
    guia: guia('Arrastra la lancha a un cruce de la cuadrícula y toca ▶: cada faro dice si su cuenta da justo.'),
    pie: 'Pon la lancha en un punto y deja que los faros la alumbren.', alto: () => 248, ms: 2200, vive: true, intentos: 4,
    lanza: () => [312, 226],
    ini: () => ({ x: 0, y: 0 }),
    asas: p => [{ k: ['x', 'y'], min: [0, 0], max: [p.max, p.max], paso: [1, 1], r: 14, cara: XG.asa.xy, en: v => [FS.x0 + v.x * FS.u, FS.y0 - v.y * FS.u], de: (x, y) => [(x - FS.x0) / FS.u, (FS.y0 - y) / FS.u] }],
    logra: (v, p) => resto(p.e1, v) === 0 && resto(p.e2, v) === 0,
    resultado: (v, p) => `En (${v.x}, ${v.y}): faro 1, ${dicho(resto(p.e1, v))}; faro 2, ${dicho(resto(p.e2, v))}.`,
    sol: p => ({ x: p.sol[0], y: p.sol[1] }), texto: p => `(${p.sol[0]}, ${p.sol[1]})`,
    aviso: () => 'Mira lo que dijo cada faro en tus intentos: al mover la lancha un paso a la derecha o arriba, cada cuenta cambia siempre lo mismo. Busca dónde las dos dan justo.',
    bien: (v, p) => `En (${v.x}, ${v.y}) se cumplen las dos: ${p.t1} y ${p.t2}. Es el único punto de las dos rectas.`,
    lee: (v, p) => `$${termo(p.e1, v)}, \\quad ${termo(p.e2, v)}$`,
    dib(v, K, p, t, mem) {
      const X = x => FS.x0 + x * FS.u, Y = y => FS.y0 - y * FS.u, ola = Math.sin((mem.reloj || 0) * 2) * 2;
      let s = '';
      for (let i = 0; i <= p.max; i++) s += K.l(X(i), Y(0), X(i), Y(p.max), 'ls') + K.l(X(0), Y(i), X(p.max), Y(i), 'ls') + K.t(X(i), Y(0) + 15, i, 's tm') + (i ? K.t(X(0) - 8, Y(i) + 4, i, 's tm', 'end') : '');
      const faro = (x, y, n, txt) => K.p([[x - 9, y + 54], [x + 9, y + 54], [x + 5, y + 10], [x - 5, y + 10]], 'fc') + K.r(x - 8, y, 16, 10, 'fG', 2) + K.t(x, y + 70, `faro ${n}`, 's tm') + K.t(x, y + 84, txt, 's tg');
      s += faro(290, 14, 1, p.t1) + faro(290, 104, 2, p.t2);
      mem.rastros.forEach(r => {
        const a = resto(p.e1, r.v), b = resto(p.e2, r.v);
        s += K.c(X(r.v.x), Y(r.v.y), 5, 'fM rastro') + K.t(X(r.v.x) + 7, Y(r.v.y) - 6, `${a > 0 ? '+' : ''}${N(a)} | ${b > 0 ? '+' : ''}${N(b)}`, 's tm rastro', 'start');
      });
      const bx = X(v.x), by = Y(v.y);
      if (t > 0) {
        const e1 = tramo(t, 0, 0.45), e2 = tramo(t, 0.5, 0.95), haz = (fy, e) => K.p([[290, fy], [290 + (bx - 290) * e - 6, fy + (by - fy) * e], [290 + (bx - 290) * e + 6, fy + (by - fy) * e]], 'fg');
        if (e1 > 0) s += haz(19, e1);
        if (e2 > 0) s += haz(109, e2);
        if (e1 >= 1) s += K.t(bx, by - 22, `1: ${dicho(resto(p.e1, v))}`, 's ta');
        if (e2 >= 1) s += K.t(bx, by + 30, `2: ${dicho(resto(p.e2, v))}`, 's ta');
      }
      return s + `<g transform="translate(0 ${K.n(t > 0 ? 0 : ola)})">` + K.p([[bx - 12, by - 2], [bx + 12, by - 2], [bx + 7, by + 6], [bx - 7, by + 6]], 'fA') + K.l(bx, by - 2, bx, by - 14, 'la') + '</g>';
    },
  });

  // 2 · Los recibos (tacto): dos recibos con lo mismo de una cosa; se cuelgan las etiquetas de precio.
  const RR = { xs: [258, 308], y0: 206, y1: 96 };
  const cuaderno = (K, x, y) => K.r(x, y, 18, 24, 'fa', 2) + K.l(x + 4, y + 2, x + 4, y + 22, 'lm');
  const lapiz = (K, x, y) => K.p([[x, y + 24], [x + 6, y + 24], [x + 6, y + 6], [x + 3, y], [x, y + 6]], 'fg');
  XG.tacto('recibos-resta', {
    guia: guia('Arrastra cada etiqueta de precio hacia arriba o hacia abajo.'),
    pie: 'Mueve las dos etiquetas de precio.', alto: () => 232,
    ini: () => ({ c: 0, l: 0 }),
    asas: p => [['c', 0], ['l', 1]].map(([k, i]) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [RR.xs[i], RR.y0 - v[k] / p.max * (RR.y0 - RR.y1)], de: (x, y) => (RR.y0 - y) / (RR.y0 - RR.y1) * p.max })),
    ok: (v, p) => p.r.every(([a, b, t]) => a * v.c + b * v.l === t), sol: p => p.sol, texto: p => `${p.ec} a ${p.sol.c} y ${p.el} a ${p.sol.l}`,
    dib(v, K, p, f) {
      let s = '';
      p.r.forEach(([a, b, t], k) => {
        const y = 22 + k * 62;
        s += K.r(10, y - 6, 230, 38, 'fc', 6);
        for (let i = 0; i < a; i++) s += cuaderno(K, 18 + i * 22, y);
        for (let j = 0; j < b; j++) s += lapiz(K, 24 + a * 22 + j * 12, y) + (k && j >= p.r[0][1] ? K.r(22 + a * 22 + j * 12, y - 3, 10, 30, 'fn d', 2) : '');
        s += K.t(232, y + 18, `${t}`, 'b', 'end');
        s += K.f(f, K.t(232, y + 48, `${a} · ${v.c} + ${b} · ${v.l} = ${a * v.c + b * v.l}`, 's ta', 'end'));
      });
      [['c', 0, p.ec], ['l', 1, p.el]].forEach(([k, i, et]) => {
        const x = RR.xs[i], y = RR.y0 - v[k] / p.max * (RR.y0 - RR.y1);
        s += K.l(x, RR.y1 - 10, x, RR.y0, 'ls') + K.r(x - 20, y + 14, 40, 20, 'fc', 4) + K.t(x, y + 28, v[k], 's ta') + K.t(x, RR.y0 + 18, et, 's tm');
      });
      return s;
    },
    aviso: (v, p) => { const [[a, b, t], [, d, u]] = p.r; return `Los dos recibos tienen ${a} ${p.ecs}: lo distinto son ${d - b} ${p.els} más y ${u - t} más de precio. Eso dice cuánto vale cada ${p.el}.`; },
    bien: (v, p) => { const [[a, b, t], [, d, u]] = p.r; return `${d - b} ${p.els} más cuestan ${u - t} más: ${v.l} cada uno; y ${t} − ${b} · ${v.l} = ${a * v.c}, ${v.c} cada ${p.ec}.`; },
  });

  // 3 · El terrario (ensayo): nueve animales en fila; la divisoria dice cuántos son arañas. Al lanzar se cuentan las patas.
  const TE = { x0: 26, w: 32, y: 88 };
  const arana = (K, x, y, cls) => { let s = ''; for (let i = 0; i < 4; i++) s += K.l(x, y, x - 13, y - 9 + i * 6, 'lm') + K.l(x, y, x + 13, y - 9 + i * 6, 'lm'); return s + K.c(x, y, 7, cls) + K.c(x, y - 9, 4, cls); };
  const hormiga = (K, x, y, cls) => { let s = ''; for (let i = 0; i < 3; i++) s += K.l(x - 4 + i * 4, y, x - 9 + i * 6, y + 10, 'lm') + K.l(x - 4 + i * 4, y, x - 7 + i * 6, y - 9, 'lm'); return s + K.c(x - 8, y, 4, cls) + K.c(x, y, 3.5, cls) + K.c(x + 8, y, 5, cls); };
  const patas = (v, p) => v.k * p.pa + (p.n - v.k) * p.pb;
  XG.ensayo('patas-terrario', {
    guia: guia('Arrastra la divisoria: a su izquierda son arañas y a su derecha, hormigas. Toca ▶.'),
    pie: 'Mueve la divisoria entre arañas y hormigas y cuenta las patas.', alto: () => 238, ms: 2000,
    lanza: () => [312, 214],
    ini: () => ({ k: 0 }),
    asas: p => [{ k: 'k', min: 0, max: p.n, paso: 1, cara: XG.asa.h, en: v => [TE.x0 + v.k * TE.w, 136], de: x => (x - TE.x0) / TE.w }],
    logra: (v, p) => patas(v, p) === p.T,
    resultado: (v, p) => { const n = patas(v, p); return n === p.T ? `Se contaron ${n} patas: justo.` : `Se contaron ${n} patas: ${n < p.T ? `faltan ${p.T - n}` : `sobran ${n - p.T}`}.`; },
    sol: p => ({ k: (p.T - p.n * p.pb) / (p.pa - p.pb) }), texto: p => { const k = (p.T - p.n * p.pb) / (p.pa - p.pb); return `${k} arañas y ${p.n - k} hormigas`; },
    aviso: (v, p) => `Si todos fueran hormigas habría ${p.n} · ${p.pb} = ${p.n * p.pb} patas. Cada hormiga que se cambia por araña suma ${p.pa - p.pb}.`,
    bien: (v, p) => `Con todas hormigas serían ${p.n * p.pb}; faltan ${p.T - p.n * p.pb} y cada araña suma ${p.pa - p.pb}: ${v.k} arañas.`,
    lee: (v, p) => `$${v.k} \\cdot ${p.pa} + ${p.n - v.k} \\cdot ${p.pb} = ${patas(v, p)}$`,
    dib(v, K, p, t, mem) {
      let s = K.r(10, 44, 320, 78, 'fc', 10);
      for (let i = 0; i < p.n; i++) { const x = TE.x0 + i * TE.w + TE.w / 2, on = tramo(t, 0, 0.7) * p.n > i; s += i < v.k ? arana(K, x, TE.y, on ? 'fG' : 'fa') : hormiga(K, x, TE.y, on ? 'fG' : 'fg'); }
      const dx = TE.x0 + v.k * TE.w;
      s += K.l(dx, 40, dx, 124, 'lf gr') + K.t(dx - 4, 32, 'arañas', 's tm', 'end') + K.t(dx + 4, 32, 'hormigas', 's tm', 'start');
      const total = p.n * Math.max(p.pa, p.pb), W = 250, bx = 30, by = 172, mx = bx + p.T / total * W;
      s += K.r(bx, by, W, 14, 'fc', 4) + K.l(mx, by - 6, mx, by + 20, 'lg gr') + K.t(mx, by - 10, `${p.T} patas`, 's tg');
      mem.rastros.forEach(r => { const x = bx + patas(r.v, p) / total * W; s += K.l(x, by + 2, x, by + 26, 'lm rastro') + K.t(x, by + 38, patas(r.v, p), 's tm rastro'); });
      if (t > 0) s += K.r(bx, by, patas(v, p) / total * W * tramo(t, 0, 0.7), 14, 'fA', 4);
      return s;
    },
  });

  // 4 · Las dos jarras (tacto): se vierte de cada jarra a la del centro; el color dice qué tan concentrado queda.
  const MJ = { xs: [52, 288], top: 44, h: 90 };
  const tinte = (s, a) => s.replace('class="xf fa"', `class="xf fa" style="fill-opacity:${Math.round(a * 100) / 100}"`);
  XG.tacto('mezcla-jarras', {
    guia: guia('Arrastra hacia abajo el nivel de cada jarra para verter en la del centro.'),
    pie: 'Vierte de cada jarra en la del centro.', alto: () => 240,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [['a', 0], ['b', 1]].map(([k, i]) => ({ k, min: 0, max: p.cap, paso: 1, cara: XG.asa.v, en: v => [MJ.xs[i], MJ.top + v[k] / p.cap * MJ.h], de: (x, y) => (y - MJ.top) / MJ.h * p.cap })),
    ok: (v, p) => v.a + v.b === p.L && v.a * p.ca + v.b * p.cb === p.L * p.cm, sol: p => p.sol, texto: p => `${p.sol.a} L de la de ${p.ca} % y ${p.sol.b} L de la de ${p.cb} %`,
    dib(v, K, p, f) {
      let s = '';
      [['a', 0, p.ca], ['b', 1, p.cb]].forEach(([k, i, c]) => {
        const x = MJ.xs[i], lvl = MJ.top + v[k] / p.cap * MJ.h;
        s += tinte(K.r(x - 26, lvl, 52, MJ.top + MJ.h - lvl, 'fa', 0), 0.15 + c / 60);
        s += K.pl([[x - 26, MJ.top - 6], [x - 26, MJ.top + MJ.h], [x + 26, MJ.top + MJ.h], [x + 26, MJ.top - 6]], 'lm') + K.t(x, MJ.top + MJ.h + 18, `${c} % pulpa`, 's tg');
      });
      const L = v.a + v.b, cx = 170, base = 222, alto = 12, nivel = base - L * alto, conc = L ? (v.a * p.ca + v.b * p.cb) / L : 0;
      s += tinte(K.r(cx - 40, nivel, 80, base - nivel, 'fa', 0), 0.12 + conc / 60);
      s += K.pl([[cx - 40, base - (p.L + 4) * alto], [cx - 40, base], [cx + 40, base], [cx + 40, base - (p.L + 4) * alto]], 'lm gr');
      for (let l = 1; l <= p.L + 3; l++) s += K.l(cx + 34, base - l * alto, cx + 40, base - l * alto, 'lm') + (l % 3 ? '' : K.t(cx + 46, base - l * alto + 4, `${l} L`, 's tm', 'start'));
      s += K.t(cx, 22, `quieres ${p.L} L al ${p.cm} %`, 's ta');
      return s + K.f(f, K.t(cx, nivel - 8, L ? `${N(conc)} %` : '', 's ta'));
    },
    aviso: (v, p) => (v.a + v.b !== p.L ? `Hay ${v.a + v.b} L en la jarra, no ${p.L}.` : `Son ${p.L} L, pero la pulpa es ${N(v.a * p.ca / 100)} + ${N(v.b * p.cb / 100)} = ${N((v.a * p.ca + v.b * p.cb) / 100)} L; el ${p.cm} % de ${p.L} es ${N(p.L * p.cm / 100)}.`),
    bien: (v, p) => `${v.a} + ${v.b} = ${p.L} L y la pulpa es ${N(v.a * p.ca / 100)} + ${N(v.b * p.cb / 100)} = ${N(p.L * p.cm / 100)} L, el ${p.cm} %.`,
  });

  // 5 · Sin cruce (tacto): una recta fija; se arrastran los dos extremos de otra para que pase por la estrella y nunca la cruce.
  const SC = { x0: 40, y0: 214, ux: 44, uy: 12, ymin: -6 };
  const X5 = x => SC.x0 + x * SC.ux, Y5 = y => SC.y0 - (y - SC.ymin) * SC.uy;
  XG.tacto('sin-cruce', {
    guia: guia('Arrastra los dos extremos de tu recta: el de la izquierda y el de la derecha.'),
    pie: 'Mueve los extremos de tu recta.', alto: () => 232,
    ini: () => ({ b: 0, e: 0 }),
    asas: () => [{ k: 'b', min: -6, max: 10, paso: 1, cara: XG.asa.v, en: v => [X5(0), Y5(v.b)], de: (x, y) => SC.ymin + (SC.y0 - y) / SC.uy },
      { k: 'e', min: -6, max: 10, paso: 1, cara: XG.asa.v, en: v => [X5(5), Y5(v.e)], de: (x, y) => SC.ymin + (SC.y0 - y) / SC.uy }],
    ok: (v, p) => (v.e - v.b) === 5 * p.m && v.b + p.px * p.m === p.py, sol: p => ({ b: p.py - p.m * p.px, e: p.py - p.m * p.px + 5 * p.m }),
    texto: p => `y = ${p.m}x ${p.py - p.m * p.px < 0 ? '−' : '+'} ${Math.abs(p.py - p.m * p.px)}`,
    dib(v, K, p, f) {
      let s = '';
      for (let x = 0; x <= 5; x++) s += K.l(X5(x), Y5(-6), X5(x), Y5(10), 'ls') + K.t(X5(x), Y5(-6) + 15, x, 's tm');
      for (let y = -6; y <= 10; y += 2) s += K.l(X5(0), Y5(y), X5(5), Y5(y), 'ls') + K.t(X5(0) - 8, Y5(y) + 4, N(y), 's tm', 'end');
      s += K.l(X5(0), Y5(0), X5(5), Y5(0), 'lm');
      const yf = x => p.m * x + p.n, x1 = Math.max(0, (-6 - p.n) / p.m), x2 = Math.min(5, (10 - p.n) / p.m);
      s += K.l(X5(x1), Y5(yf(x1)), X5(x2), Y5(yf(x2)), 'lg gr') + K.t(X5(x2) + 8, Y5(yf(x2)) + 4, p.tf, 's tg', 'start');
      s += `<circle class="xf fn xv-late" cx="${K.n(X5(p.px))}" cy="${K.n(Y5(p.py))}" r="10" style="stroke:var(--gold)"/>` + K.c(X5(p.px), Y5(p.py), 4, 'fG');
      s += K.l(X5(0), Y5(v.b), X5(5), Y5(v.e), 'la gr');
      const m2 = (v.e - v.b) / 5;
      if (f > 0) {
        if (m2 === p.m) s += K.f(f, K.t(330, 30, 'nunca se cruzan', 's ta', 'end'));
        else { const xc = (v.b - p.n) / (p.m - m2), yc = p.m * xc + p.n; s += K.f(f, K.t(330, 30, `se cruzan en x = ${N(xc)}`, 's tf', 'end') + (xc >= 0 && xc <= 5 && yc >= -6 && yc <= 10 ? K.c(X5(xc), Y5(yc), 6, 'fF') : '')); }
      }
      return s;
    },
    aviso: (v, p) => { const m2 = (v.e - v.b) / 5; return m2 !== p.m ? `Tu recta sube ${N(m2)} por cada 1 y la otra ${p.m}: con inclinación distinta, tarde o temprano se cruzan.` : `Ya es paralela, pero no pasa por la estrella (${p.px}, ${p.py}).`; },
    bien: (v, p) => `Misma inclinación, ${p.m} por cada 1, y otro punto de partida: las rectas nunca se cruzan y el sistema no tiene solución.`,
  });

  // 6 · El marcador (tacto, gimnasio): dos barras de puntos; la ventaja y el total no se dicen hasta comprobar.
  const MS = { xs: [110, 220], y0: 204, k: 3.3 };
  XG.tacto('marcador-suma', {
    guia: guia('Arrastra el tope de cada barra para cambiar los puntos de cada equipo.'),
    pie: 'Mueve los puntos de los dos equipos.', alto: () => 232,
    ini: () => ({ m: 0, n: 0 }),
    asas: p => [['m', 0], ['n', 1]].map(([k, i]) => ({ k, min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [MS.xs[i], MS.y0 - v[k] * MS.k], de: (x, y) => (MS.y0 - y) / MS.k })),
    ok: (v, p) => v.m + v.n === p.S && v.m - v.n === p.D, sol: p => ({ m: (p.S + p.D) / 2, n: (p.S - p.D) / 2 }), texto: p => `${(p.S + p.D) / 2} y ${(p.S - p.D) / 2}`,
    dib(v, K, p, f) {
      let s = K.l(60, MS.y0, 280, MS.y0, 'lm gr');
      for (let y = 0; y <= p.max; y += 5) s += K.l(60, MS.y0 - y * MS.k, 280, MS.y0 - y * MS.k, 'ls') + K.t(54, MS.y0 - y * MS.k + 4, y, 's tm', 'end');
      [['m', 0, p.e1, 'fa'], ['n', 1, p.e2, 'fg']].forEach(([k, i, et, cls]) => { const x = MS.xs[i]; s += K.r(x - 24, MS.y0 - v[k] * MS.k, 48, v[k] * MS.k, cls, 3) + K.t(x, MS.y0 + 18, et, 's tm') + K.t(x + 30, MS.y0 - v[k] * MS.k + 4, v[k], 's', 'start'); });
      return s + K.f(f, K.t(330, 30, `suman ${v.m + v.n}`, 's ta', 'end') + K.t(330, 48, `se llevan ${v.m - v.n}`, 's ta', 'end'));
    },
    aviso: (v, p) => `Así suman ${v.m + v.n} y se llevan ${v.m - v.n}. Sin la ventaja de ${p.D}, el total se reparte en dos partes iguales.`,
    bien: (v, p) => `${p.S} − ${p.D} = ${p.S - p.D}, la mitad es ${v.n}; los otros tienen ${v.n} + ${p.D} = ${v.m}.`,
  });

  // 7 · La ventaja (suelta, gimnasio): se arrastra la barra del mayor; al soltar, la del menor se arma con la ventaja y se apilan.
  const LS = { y0: 204, k: 2.6 };
  XG.suelta('lanza-sistema', {
    guia: guia('Arrastra el tope de la barra del mayor y suéltalo: se arma la otra y se apilan.'),
    alto: 228, ms: 1800, pie: 'Sube la barra del mayor y suelta.',
    asa: (t, p) => ({ min: 0, max: p.max, paso: 1, ini: 0, cara: XG.asa.v, en: x => [90, LS.y0 - x * LS.k], de: (px, py) => (LS.y0 - py) / LS.k }),
    meta: t => (t.S + t.D) / 2,
    dib(t, x, K, p, f) {
      const ys = LS.y0 - t.S * LS.k;
      let s = K.l(40, LS.y0, 320, LS.y0, 'lm gr') + K.l(220, ys, 320, ys, 'lg gr d') + K.t(318, ys - 6, `${t.S}`, 's tg', 'end');
      s += K.r(70, LS.y0 - x * LS.k, 40, x * LS.k, 'fa', 3) + K.t(90, LS.y0 + 16, t.e1, 's tm') + (x ? K.t(116, LS.y0 - x * LS.k + 4, x, 's ta', 'start') : '');
      const m = Math.max(0, x - t.D), e = tramo(f, 0, 0.4), g = tramo(f, 0.45, 1);
      if (f > 0) {
        s += K.f(e, K.r(150, LS.y0 - m * LS.k, 40, m * LS.k, 'fg', 3) + K.r(150, LS.y0 - x * LS.k, 40, (x - m) * LS.k, 'fn d', 3) + K.t(170, LS.y0 + 16, t.e2, 's tm'));
        s += K.f(g, K.r(250, LS.y0 - x * LS.k, 40, x * LS.k, 'fa', 3) + K.r(250, LS.y0 - x * LS.k - m * LS.k * g, 40, m * LS.k * g, 'fg', 3));
      }
      return s;
    },
    falla: (t, x) => `Con ${x}, el otro tendría ${Math.max(0, x - t.D)} y juntos ${x + Math.max(0, x - t.D)}, no ${t.S}.`,
    cuenta: t => `$(${t.S} + ${t.D}) \\div 2 = ${(t.S + t.D) / 2}$`,
  });

  // ─────────────────────────────────────────────── lección 4 · la zona de carga
  // 1 · El ascensor de carga (ensayo): se arrastra la pila de cajas dentro de la cabina; al lanzar, sube o pita.
  const AS = { x0: 50, w: 104, piso: 222, techo: 70, hc: 5 };
  const carga = (v, p) => p.op + p.caja * v.n;
  XG.ensayo('ascensor-carga', {
    guia: guia('Arrastra el tope de la pila de cajas y toca ▶: el ascensor sube o pita.'),
    pie: 'Carga el ascensor con cajas y ponlo a subir.', alto: () => 244, ms: 2200,
    lanza: () => [312, 220],
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, cara: XG.asa.v, en: v => [AS.x0 + 70, AS.piso - 4 - v.n * AS.hc], de: (x, y) => (AS.piso - 4 - y) / AS.hc }],
    logra: (v, p) => carga(v, p) <= p.cap && carga(v, p) + p.caja > p.cap,
    resultado: (v, p) => { const c = carga(v, p); return c > p.cap ? `Pitó: ${c} kg pasan de ${p.cap}.` : c + p.caja <= p.cap ? `Subió con ${c} kg, pero aún cabía otra caja.` : `Subió con ${c} kg; con una caja más pasaría de ${p.cap}.`; },
    sol: p => ({ n: Math.floor((p.cap - p.op) / p.caja) }), texto: p => `${Math.floor((p.cap - p.op) / p.caja)} cajas`,
    aviso: (v, p) => `Al peso máximo quítale el del operario y mira cuántas veces cabe una caja de ${p.caja} kg en lo que queda. La parte que sobra no alcanza para otra caja.`,
    bien: (v, p) => `${p.op} + ${p.caja} · ${v.n} = ${carga(v, p)} ≤ ${p.cap}, y con ${v.n + 1} cajas serían ${carga(v, p) + p.caja}: no caben más.`,
    lee: (v, p) => `$${p.op} + ${p.caja} \\cdot ${v.n} = ${carga(v, p)} ${carga(v, p) <= p.cap ? '\\le' : '>'} ${p.cap}$`,
    dib(v, K, p, t, mem) {
      const c = carga(v, p), pasa = c <= p.cap, sube = pasa ? 50 * suave(tramo(t, 0.3, 1)) : 0, tiembla = !pasa && t > 0.3 && t < 1 ? Math.sin(t * 80) * 2 : 0;
      let s = K.l(AS.x0 - 12, 12, AS.x0 - 12, AS.piso + 12, 'lm gr') + K.l(AS.x0 + AS.w + 12, 12, AS.x0 + AS.w + 12, AS.piso + 12, 'lm gr') + K.l(AS.x0 - 20, AS.piso + 12, AS.x0 + AS.w + 20, AS.piso + 12, 'lm gr');
      s += `<g transform="translate(${K.n(tiembla)} ${K.n(-sube)})">`;
      s += K.r(AS.x0, AS.techo, AS.w, AS.piso - AS.techo + 4, 'fc', 4) + K.l(AS.x0 + AS.w / 2, 12, AS.x0 + AS.w / 2, AS.techo, 'lm');
      s += K.c(AS.x0 + 18, AS.piso - 52, 7, 'fz') + K.r(AS.x0 + 11, AS.piso - 44, 14, 40, 'fz', 4);
      for (let i = 0; i < v.n; i++) s += K.r(AS.x0 + 46, AS.piso - (i + 1) * AS.hc, 48, AS.hc - 1, 'fg', 1);
      s += '</g>';
      if (t > 0.3) s += K.c(AS.x0 + AS.w / 2, 24, 7, pasa ? 'fo' : 'ff');
      s += K.t(184, 34, `máximo ${p.cap} kg`, 's tg', 'start') + K.t(184, 54, `operario ${p.op} kg`, 's tm', 'start') + K.t(184, 72, `cada caja ${p.caja} kg`, 's tm', 'start');
      if (t >= 1) s += K.t(184, 98, `pesó ${c} kg`, 's ta', 'start');
      mem.rastros.forEach((r, i) => { const cc = carga(r.v, p); s += K.t(184, 124 + i * 15, `${r.v.n} cajas: ${cc > p.cap ? 'pitó' : 'subió'}`, 's tm rastro', 'start'); });
      return s;
    },
  });

  // 2 · Pinta el borde (tacto): el borde, hacia dónde va y si entra (punto lleno) o no (hueco).
  const PB = { y: 112, X: n => 30 + (n + 6) * 280 / 12 };
  const solPB = p => ({ b: (p.c - p.n) / p.m, d: ((p.op === '>' || p.op === '≥') !== (p.m < 0)) ? 1 : 0, e: p.op === '≥' || p.op === '≤' ? 1 : 0 });
  const cumplePB = (p, x) => { const l = p.n + p.m * x; return p.op === '>' ? l > p.c : p.op === '<' ? l < p.c : p.op === '≥' ? l >= p.c : l <= p.c; };
  XG.tacto('pinta-borde', {
    guia: guia('Arrastra el borde, la flecha de abajo y el aro de arriba: lleno entra, hueco no.'),
    pie: 'Pinta los números que cumplen.', alto: () => 210,
    ini: () => ({ b: 0, d: 1, e: 1 }),
    asas: () => [{ k: 'b', min: -6, max: 6, paso: 1, cara: XG.asa.h, en: v => [PB.X(v.b), PB.y], de: x => (x - 30) * 12 / 280 - 6 },
      { k: 'd', min: 0, max: 1, paso: 1, cara: XG.asa.h, en: v => [v.d ? 300 : 40, 160], de: x => (x - 40) / 260 },
      { k: 'e', min: 0, max: 1, paso: 1, cara: XG.asa.v, en: v => [PB.X(v.b), 74 - v.e * 22], de: (x, y) => (74 - y) / 22 }],
    ok: (v, p) => { const s = solPB(p); return v.b === s.b && v.d === s.d && v.e === s.e; }, sol: p => solPB(p),
    texto: p => { const s = solPB(p); return `x ${s.d ? 'mayor' : 'menor'} ${s.e ? 'o igual ' : ''}que ${N(s.b)}`; },
    vivo: v => `$x ${v.d ? (v.e ? '\\ge' : '>') : (v.e ? '\\le' : '<')} ${T(v.b)}$`,
    dib(v, K, p, f) {
      let s = K.t(170, 26, p.tex, 'b');
      const x = PB.X(v.b);
      s += K.r(v.d ? x : 24, PB.y - 7, v.d ? 316 - x : x - 24, 14, 'fa', 2) + K.l(18, PB.y, 322, PB.y, 'lm');
      for (let n = -6; n <= 6; n++) s += K.l(PB.X(n), PB.y - 5, PB.X(n), PB.y + 5, 'lm') + K.t(PB.X(n), PB.y + 26, N(n), 's tm');
      s += K.c(x, PB.y, 8, v.e ? 'fA' : 'fc') + K.l(x, PB.y - 10, x, 74 - v.e * 22 + 10, 'ls d');
      s += K.ar(170, 160, v.d ? 286 : 54, 160, 'la gr') + K.t(170, 184, v.d ? 'hacia los mayores' : 'hacia los menores', 's tm');
      if (f > 0) p.prueba.forEach(n => { const ok = cumplePB(p, n); s += K.f(f, K.c(PB.X(n), PB.y - 20, 6, ok ? 'fo' : 'ff') + K.t(PB.X(n), PB.y - 32, ok ? 'sí' : 'no', 's')); });
      return s;
    },
    aviso: (v, p) => { const s = solPB(p); return v.b !== s.b ? `El borde no está ahí: despeja como en una ecuación y mira dónde da justo ${p.c}.` : v.d !== s.d ? `Prueba un número de tu lado pintado: no cumple la desigualdad. ${p.m < 0 ? 'Al dividir entre un negativo, el signo se voltea.' : ''}` : `Prueba el borde: con x = ${N(s.b)} da justo ${p.c}, y el signo ${s.e ? 'sí' : 'no'} incluye la igualdad.`; },
    bien: p => 'Borde, lado y punto bien puestos: los puntos verdes cumplen la desigualdad y los rojos no.',
  });

  // 3 · La nota mínima (ensayo): cuatro barras de notas; al lanzar se nivelan como agua hasta el promedio. Notas en décimas.
  const NM = { xs: [70, 130, 190, 250], y0: 200, k: 30 };
  const promedio = (v, p) => (p.notas.reduce((a, b) => a + b, 0) + v.g) / (p.notas.length + 1);
  const minNM = p => p.min * (p.notas.length + 1) - p.notas.reduce((a, b) => a + b, 0);
  XG.ensayo('nota-minima', {
    guia: guia('Arrastra el tope de la última barra a la nota que propones y toca ▶ para promediar.'),
    pie: 'Escoge la cuarta nota y promedia.', alto: () => 244, ms: 2200,
    lanza: () => [312, 222],
    ini: () => ({ g: 0 }),
    asas: () => [{ k: 'g', min: 0, max: 50, paso: 1, cara: XG.asa.v, en: v => [NM.xs[3], NM.y0 - v.g / 10 * NM.k], de: (x, y) => (NM.y0 - y) / NM.k * 10 }],
    logra: (v, p) => v.g === minNM(p),
    resultado: (v, p) => { const m = promedio(v, p) / 10; return v.g < minNM(p) ? `El promedio quedó en ${N(m)}: no alcanza.` : v.g > minNM(p) ? `Promedio ${N(m)}: alcanza, pero con una nota menor también.` : `Promedio ${N(m)}: alcanza, y con menos ya no.`; },
    sol: p => ({ g: minNM(p) }), texto: p => `${N(minNM(p) / 10)}`,
    aviso: (v, p) => `Para un promedio de al menos ${N(p.min / 10)} en ${p.notas.length + 1} notas, entre todas deben sumar ${p.notas.length + 1} · ${N(p.min / 10)}. Quítale lo que ya tienes.`,
    bien: (v, p) => `Las cuatro suman ${N((p.notas.reduce((a, b) => a + b, 0) + v.g) / 10)} = ${p.notas.length + 1} · ${N(p.min / 10)}: ${N(v.g / 10)} es lo mínimo («al menos» incluye el borde).`,
    lee: (v, p) => `$\\dfrac{${[...p.notas, v.g].map(x => T(x / 10)).join(' + ')}}{${p.notas.length + 1}} = ${T(promedio(v, p) / 10)}$`,
    dib(v, K, p, t, mem) {
      const ns = [...p.notas, v.g], m = promedio(v, p), e = suave(tramo(t, 0.15, 0.85));
      let s = K.l(40, NM.y0, 290, NM.y0, 'lm gr');
      for (let k = 0; k <= 5; k++) s += K.l(40, NM.y0 - k * NM.k, 290, NM.y0 - k * NM.k, 'ls') + K.t(34, NM.y0 - k * NM.k + 4, k, 's tm', 'end');
      const yMin = NM.y0 - p.min / 10 * NM.k;
      s += K.l(40, yMin, 300, yMin, 'lg gr d') + K.t(300, yMin - 6, `al menos ${N(p.min / 10)}`, 's tg', 'end');
      mem.rastros.forEach(r => { const y = NM.y0 - promedio(r.v, p) / 10 * NM.k; s += K.l(44, y, 290, y, 'lm rastro') + K.t(44, y - 4, N(promedio(r.v, p) / 10), 's tm rastro', 'start'); });
      ns.forEach((g, i) => {
        const h = (g + (m - g) * e) / 10 * NM.k, x = NM.xs[i];
        s += K.r(x - 20, NM.y0 - h, 40, h, i === 3 ? 'fa' : 'fg', 3) + K.t(x, NM.y0 + 18, N(g / 10), 's');
      });
      if (t >= 1) s += K.t(150, NM.y0 - m / 10 * NM.k - 8, `promedio ${N(m / 10)}`, 's ta');
      return s;
    },
  });

  // 4 · El portón de los enteros (tacto): dos portones en una fila de puestos numerados; los carros parquean entre ellos.
  const PE = { X: n => 30 + (n + 6) * 20, y: 110 };
  const entre = p => { const ok = []; for (let n = -6; n <= 8; n++) { const y = p.a * n + p.b; if (y > p.lo && y <= p.hi) ok.push(n); } return ok; };
  XG.tacto('porton-enteros', {
    guia: guia('Arrastra los dos portones: los carros parquean en los puestos que quedan entre ellos.'),
    pie: 'Mueve los dos portones.', alto: () => 214,
    ini: () => ({ m: 0, M: 0 }),
    asas: () => [{ k: 'm', min: -6, max: 8, paso: 1, cara: XG.asa.h, en: v => [PE.X(v.m) - 10, 152], de: x => (x + 10 - 30) / 20 - 6, limita: v => v.m <= v.M },
      { k: 'M', min: -6, max: 8, paso: 1, cara: XG.asa.h, en: v => [PE.X(v.M) + 10, 186], de: x => (x - 10 - 30) / 20 - 6, limita: v => v.m <= v.M }],
    ok: (v, p) => { const e = entre(p); return v.m === e[0] && v.M === e.at(-1); }, sol: p => { const e = entre(p); return { m: e[0], M: e.at(-1) }; },
    texto: p => { const e = entre(p); return `del ${N(e[0])} al ${N(e.at(-1))}`; },
    dib(v, K, p, f) {
      let s = K.t(170, 26, p.tex, 'b');
      for (let n = -6; n <= 8; n++) {
        const x = PE.X(n);
        s += K.r(x - 9, PE.y - 14, 18, 28, 'fn', 2) + K.t(x, PE.y + 30, N(n), 's tm');
        if (n >= v.m && n <= v.M) s += K.r(x - 7, PE.y - 10, 14, 20, 'fa', 4);
        if (f > 0) { const y = p.a * n + p.b, ok = y > p.lo && y <= p.hi; s += K.f(f, K.t(x, PE.y - 22 - ((n + 6) % 2) * 12, N(y), ok ? 's to' : 's tf')); }
      }
      [[v.m, -10, 152], [v.M, 10, 186]].forEach(([n, dx, y]) => { const x = PE.X(n) + dx; s += K.l(x, PE.y - 20, x, y - 12, 'lf gr'); });
      return s + K.t(18, 206, p.ex, 's tm', 'start');
    },
    aviso: (v, p) => { const e = entre(p), y = n => p.a * n + p.b; return v.m !== e[0] ? `Con ${N(v.m)}, la cuenta da ${N(y(v.m))}${v.m < e[0] ? ': no cumple' : `; también cumple ${N(v.m - 1)}`}. Cuida el borde de la izquierda.` : `Con ${N(v.M)}, la cuenta da ${N(y(v.M))}${v.M > e.at(-1) ? ': no cumple' : `; también cumple ${N(v.M + 1)}`}. Cuida el borde de la derecha.`; },
    bien: (v, p) => `Del ${N(v.m)} al ${N(v.M)} la cuenta queda dentro; ${N(v.m - 1)} y ${N(v.M + 1)} se salen por los bordes.`,
  });

  // 5 · El rango de la mezcla (tacto): dos corchetes sobre la regla de precios, cada uno con su aro (lleno entra, hueco no).
  const RM = { X: q => 30 + q * 20, y: 120 };
  XG.tacto('rango-mezcla', {
    guia: guia('Arrastra los dos corchetes sobre la regla y sus aros: lleno incluye el borde, hueco no.'),
    pie: 'Marca entre qué precios puede quedar la mezcla.', alto: () => 214,
    ini: () => ({ a: 0, ac: 1, b: 14, bc: 1 }),
    asas: () => [
      { k: 'a', min: 0, max: 14, paso: 1, cara: XG.asa.h, en: v => [RM.X(v.a), 160], de: x => (x - 30) / 20, limita: v => v.a < v.b },
      { k: 'b', min: 0, max: 14, paso: 1, cara: XG.asa.h, en: v => [RM.X(v.b), 192], de: x => (x - 30) / 20, limita: v => v.a < v.b },
      { k: 'ac', min: 0, max: 1, paso: 1, cara: XG.asa.v, en: v => [RM.X(v.a), 90 - v.ac * 22], de: (x, y) => (90 - y) / 22 },
      { k: 'bc', min: 0, max: 1, paso: 1, cara: XG.asa.v, en: v => [RM.X(v.b), 90 - v.bc * 22], de: (x, y) => (90 - y) / 22 }],
    ok: (v, p) => v.a === p.pa && v.ac === 0 && v.b === (p.pa + p.pb) / 2 && v.bc === 0,
    sol: p => ({ a: p.pa, ac: 0, b: (p.pa + p.pb) / 2, bc: 0 }), texto: p => `entre ${p.pa} y ${(p.pa + p.pb) / 2} mil, sin los bordes`,
    vivo: v => `$${v.a} ${v.ac ? '\\le' : '<'} p ${v.bc ? '\\le' : '<'} ${v.b}$`,
    dib(v, K, p, f) {
      let s = K.r(RM.X(v.a), RM.y - 6, RM.X(v.b) - RM.X(v.a), 12, 'fa', 2) + K.l(20, RM.y, 320, RM.y, 'lm');
      for (let q = 0; q <= 14; q++) s += K.l(RM.X(q), RM.y - 4, RM.X(q), RM.y + 4, 'lm') + (q % 2 ? '' : K.t(RM.X(q), RM.y + 22, q, 's tm'));
      s += K.t(RM.X(p.pa), 24, p.e1, 's tg') + K.l(RM.X(p.pa), 30, RM.X(p.pa), 40, 'lg') + K.t(RM.X(p.pb), 24, p.e2, 's tg') + K.l(RM.X(p.pb), 30, RM.X(p.pb), 40, 'lg');
      [['a', 'ac'], ['b', 'bc']].forEach(([k, c]) => { const x = RM.X(v[k]); s += K.c(x, RM.y, 7, v[c] ? 'fA' : 'fc') + K.l(x, RM.y - 9, x, 90 - v[c] * 22 + 10, 'ls d'); });
      if (f > 0) p.prueba.forEach(([m, n], i) => { const q = (m * p.pa + n * p.pb) / (m + n), dentro = q > p.pa && q < p.pb && m > n; s += K.f(f, K.c(RM.X(q), RM.y - 26 - (i % 2) * 14, 5, dentro ? 'fo' : 'ff') + K.t(RM.X(q) + 8, RM.y - 22 - (i % 2) * 14, `${m}:${n}`, 's tm', 'start')); });
      return s + K.t(170, 208, p.ex, 's tm');
    },
    aviso: (v, p) => (v.a !== p.pa || v.b !== (p.pa + p.pb) / 2 ? `Piensa en el precio con partes iguales: es el promedio. Con más ${p.n1} queda más cerca de ${p.pa}.` : `Los bordes no entran: con partes iguales no hay «más» ${p.n1}, y sin ${p.n2} no hay mezcla.`),
    bien: (v, p) => `Con partes iguales sería ${(p.pa + p.pb) / 2}; con más ${p.n1} baja, pero nunca llega a ${p.pa}: queda entre ${p.pa} y ${(p.pa + p.pb) / 2}, sin los bordes.`,
  });

  // 6 · Los buses del paseo (tacto, gimnasio): se arrastra el final de la fila de buses; al comprobar, la gente se sube.
  XG.tacto('buses-paseo', {
    guia: guia('Arrastra el último bus de la fila para poner o quitar buses.'),
    pie: 'Pon los buses que hacen falta.', alto: () => 190,
    ini: () => ({ n: 1 }),
    asas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, cara: XG.asa.h, en: v => [20 + v.n * 30, 132], de: x => (x - 20) / 30 }],
    ok: (v, p) => v.n === Math.ceil(p.P / p.c), sol: p => ({ n: Math.ceil(p.P / p.c) }), texto: p => `${Math.ceil(p.P / p.c)} buses`,
    dib(v, K, p, f) {
      let s = K.t(20, 26, `${p.P} personas · ${p.c} puestos por bus`, 's tm', 'start') + K.l(10, 116, 330, 116, 'lm');
      for (let i = 0; i < v.n; i++) { const x = 18 + i * 30, lleno = Math.max(0, Math.min(1, (p.P - i * p.c) / p.c)) * f; s += K.r(x, 74, 26, 34, 'fc', 5) + K.r(x + 2, 106 - 30 * lleno, 22, 30 * lleno, 'fa', 3) + K.c(x + 6, 111, 3.5, 'fz') + K.c(x + 20, 111, 3.5, 'fz'); }
      if (f > 0) { const faltan = p.P - v.n * p.c; s += K.f(f, K.t(170, 172, faltan > 0 ? `quedan ${faltan} sin puesto` : `sobran ${-faltan} puestos`, faltan > 0 ? 's tf' : 's ta')); }
      return s;
    },
    aviso: (v, p) => (v.n * p.c < p.P ? `Con ${v.n} buses caben ${v.n * p.c}: quedan personas sin puesto, y deben ir todos.` : `Con ${v.n - 1} buses ya caben ${(v.n - 1) * p.c}: sobra un bus.`),
    bien: (v, p) => `${p.P} ÷ ${p.c} = ${N(p.P / p.c)}: con ${v.n - 1} buses no caben todos, así que se redondea hacia arriba a ${v.n}.`,
  });

  // 7 · El límite (suelta, gimnasio): se arrastra la bandera sobre la recta de enteros; al soltar, una bola prueba ese número y su vecino.
  const LL = { X: n => 22 + n * 14.8, y: 120 };
  const vale = (t, x) => { const l = t.n + t.m * x; return t.op === '<' ? l < t.c : t.op === '≤' ? l <= t.c : t.op === '>' ? l > t.c : l >= t.c; };
  XG.suelta('lanza-limite', {
    guia: guia('Arrastra la bandera al número que responde y suéltala: la bola lo prueba con su vecino.'),
    alto: 196, ms: 1900, pie: 'Pon la bandera y suelta.',
    asa: () => ({ min: 0, max: 20, paso: 1, ini: 0, cara: XG.asa.h, en: x => [LL.X(x), 160], de: px => (px - 22) / 14.8 }),
    meta: t => t.r,
    dib(t, x, K, p, f) {
      let s = K.l(14, LL.y, 326, LL.y, 'lm gr');
      for (let n = 0; n <= 20; n++) s += K.l(LL.X(n), LL.y - 5, LL.X(n), LL.y + 5, 'lm') + (n % 2 ? '' : K.t(LL.X(n), LL.y + 22, n, 's tm'));
      s += K.l(LL.X(x), LL.y - 40, LL.X(x), 148, 'la') + K.p([[LL.X(x), LL.y - 40], [LL.X(x) + 18, LL.y - 34], [LL.X(x), LL.y - 28]], 'fA');
      if (f > 0) {
        const vec = t.k === 'max' ? x + 1 : x - 1, e1 = tramo(f, 0, 0.5), e2 = tramo(f, 0.5, 1);
        s += K.c(LL.X(x * e1), LL.y - 10 - Math.sin(e1 * Math.PI) * 20, 6, e1 >= 1 ? (vale(t, x) ? 'fo' : 'ff') : 'fG');
        if (e2 > 0 && vec >= 0 && vec <= 20) s += K.c(LL.X(x + (vec - x) * e2), LL.y - 10 - Math.sin(e2 * Math.PI) * 14, 5, e2 >= 1 ? (vale(t, vec) ? 'fo' : 'ff') : 'fG');
      }
      return s + K.t(170, 30, t.ex, 's ta');
    },
    falla: (t, x) => (!vale(t, x) ? `Con ${x} no se cumple: ${t.k === 'max' ? 'te pasaste del límite' : 'aún no alcanza'}.` : `${x} cumple, pero ${t.k === 'max' ? x + 1 : x - 1} también: no es el ${t.k === 'max' ? 'mayor' : 'menor'}.`),
    cuenta: t => `$${t.cu}$`,
  });

  return { N, T, expr, balanza, caja, pesa, rueda, persona };
})();
