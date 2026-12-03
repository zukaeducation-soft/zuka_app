// Preicfes · Matemáticas · «Pendiente como razón de cambio» (icf-ma-lineal-1) con manipulación directa (spec
// 2026-12-03-ma-interactiva). Motivo de la lección: lo que pasa de verdad (un tanque, una vela, una calle) va a la izquierda y
// su gráfica a la derecha, a la misma altura: mover una mueve la otra. Armazones en tacto-kit.js. Nada dice el resultado
// mientras se responde: los números que faltan salen al comprobar.
const PEND = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  // Plano de 0 a p.xm y de 0 a p.ym. `geo` dice dónde va: ancho completo o a la derecha de la escena.
  const geo = (p, x0 = 52, w = 256, y0 = 178, h = 130) => ({ x0, w, y0, h, X: x => x0 + x / p.xm * w, Y: y => y0 - y / p.ym * h, de: py => (y0 - py) / h * p.ym });
  const duo = p => geo(p, 138, 184);
  const plano = (K, p, g) => {
    const sx = p.sx || 1, sy = p.sy || 1, salta = p.ym / sy > 8 ? 2 : 1;
    let s = '';
    for (let x = 0; x <= p.xm + 1e-9; x += sx) s += K.l(g.X(x), g.y0 - g.h, g.X(x), g.y0, x ? 'lr' : 'lm') + K.t(g.X(x), g.y0 + 16, N(x), 's tm');
    for (let y = 0; y <= p.ym + 1e-9; y += sy) s += K.l(g.x0, g.Y(y), g.x0 + g.w, g.Y(y), y ? 'lr' : 'lm') + (y && Math.round(y / sy) % salta === 0 ? K.t(g.x0 - 6, g.Y(y) + 4, N(y), 's tm', 'end') : '');
    return s + K.t(g.x0 + g.w, g.y0 + 32, p.ex || 'x', 's tm', 'end') + K.t(g.x0 - 4, g.y0 - g.h - 9, p.ey || 'y', 's tm', 'start');
  };
  const pt = (K, g, x, y, cls = 'fG', r = 5) => K.c(g.X(x), g.Y(y), r, cls);
  const seg = (K, g, pts, cls) => K.pl(pts.map(([x, y]) => [g.X(x), g.Y(y)]), cls);
  // Tanque a la izquierda, con la misma escala vertical de la gráfica. `entra`: litros por minuto (negativo: sale).
  const tanque = (K, g, p, de, a, entra) => {
    const y1 = g.Y(Math.max(de, a)), y0 = g.Y(Math.min(de, a)), tope = g.Y(p.ym) - 8;
    let s = K.r(24, g.Y(Math.min(de, a)), 64, g.y0 - g.Y(Math.min(de, a)), 'ag', 0);
    if (a > de) s += K.r(24, y1, 64, y0 - y1, 'ag2', 0);
    if (a < de) s += K.r(24, y1, 64, y0 - y1, 'fn d', 0);
    s += K.pl([[24, tope], [24, g.y0], [88, g.y0], [88, tope]], 'gr');
    s += K.r(40, tope - 24, 32, 9, 'fz', 3) + K.r(51, tope - 16, 10, 8, 'fz', 2);   // la llave
    const w = lim(Math.abs(entra) * 1.5, 0, 9);
    if (entra > 0) s += `<line class="xl la xv-fluye" x1="56" y1="${K.n(tope - 8)}" x2="56" y2="${K.n(g.Y(a))}" style="stroke-width:${K.n(1.5 + w)}"/>`;
    if (entra < 0) s += `<line class="xl la xv-fluye" x1="56" y1="${g.y0 + 2}" x2="56" y2="${g.y0 + 30}" style="stroke-width:${K.n(1.5 + w)}"/>`;
    return s;
  };
  const enlace = (K, g, y, x) => K.l(90, g.Y(y), g.X(x), g.Y(y), 'la d');

  // 1 · La escalera de pasos iguales: el primer escalón se arrastra y los demás lo copian.
  XG.tacto('escalera-unidad', {
    ini: () => ({ h: 0 }), alto: () => 222, pie: 'Arrastra el primer escalón: los demás lo copian.',
    asas: p => { const g = geo(p), n = p.b[0] - p.a[0]; return [{ k: 'h', min: -p.ym, max: p.ym, paso: p.paso || 1, cara: XG.asa.v, en: v => [g.X(p.a[0] + 1), g.Y(p.a[1] + v.h)], de: (x, y) => g.de(y) - p.a[1], limita: v => p.a[1] + n * v.h >= 0 && p.a[1] + n * v.h <= p.ym }]; },
    ok: (v, p) => Math.abs(p.a[1] + (p.b[0] - p.a[0]) * v.h - p.b[1]) < 1e-9,
    sol: p => ({ h: (p.b[1] - p.a[1]) / (p.b[0] - p.a[0]) }), texto: p => `${N((p.b[1] - p.a[1]) / (p.b[0] - p.a[0]))} por cada 1`,
    vivo: (v, p) => `$${p.b[0] - p.a[0]}$ escalones iguales`,
    dib(v, K, p, f) {
      const g = geo(p), [ax, ay] = p.a, [bx, by] = p.b, n = bx - ax, st = [[ax, ay]];
      for (let i = 1; i <= n; i++) st.push([ax + i, ay + (i - 1) * v.h], [ax + i, ay + i * v.h]);
      return plano(K, p, g) + K.f(f, seg(K, g, [p.a, p.b], 'lg gr')) + seg(K, g, st, 'la gr') + pt(K, g, ax, ay) + pt(K, g, bx, by)
        + K.t(g.X(ax) - 9, g.Y(ay) + 4, `(${N(ax)}, ${N(ay)})`, 's tg', 'end') + K.t(g.X(bx) + 4, g.Y(by) - 10, `(${N(bx)}, ${N(by)})`, 's tg')
        + K.f(f, K.t(g.X(ax + 0.5), g.Y(Math.min(ay, ay + v.h)) + 16, `${v.h < 0 ? '' : '+'}${N(v.h)}`, 'ta'));
    },
    aviso: (v, p) => { const n = p.b[0] - p.a[0]; return `Con escalones de ${N(v.h)}, en ${n} pasos cambia ${N(n * v.h)}; del primer punto al segundo cambia ${N(p.b[1] - p.a[1])}.`; },
    bien: (v, p) => `${N(p.b[1] - p.a[1])} repartido en ${p.b[0] - p.a[0]} pasos: ${N(v.h)} por cada 1.`,
    lee: (v, p) => `$\\dfrac{${p.b[1]} - ${p.a[1]}}{${p.b[0]} - ${p.a[0]}} = ${N((p.b[1] - p.a[1]) / (p.b[0] - p.a[0])).replace('−', '-')}$`,
  });

  // 2 · La historia de un paseo: tres puntos de una gráfica quebrada. Al comprobar, la persona recorre lo que quedó dibujado.
  const donde = (p, v, t) => { const xs = [0, ...p.xs], ys = [0, v.y0, v.y1, v.y2]; for (let i = 1; i < xs.length; i++) if (t <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (t - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys.at(-1); };
  XG.tacto('historia-quebrada', {
    ini: () => ({ y0: 0, y1: 0, y2: 0 }), alto: () => 222, ms: 2600, pie: 'Arrastra los tres puntos hasta contar la historia.',
    asas: p => { const g = duo(p); return [0, 1, 2].map(i => ({ k: `y${i}`, min: 0, max: p.ym, paso: 1, cara: XG.asa.v, en: v => [g.X(p.xs[i]), g.Y(v[`y${i}`])], de: (x, y) => g.de(y) })); },
    ok: (v, p) => p.meta.every((m, i) => v[`y${i}`] === m), sol: p => ({ y0: p.meta[0], y1: p.meta[1], y2: p.meta[2] }),
    texto: p => p.meta.map((m, i) => `(${p.xs[i]}, ${m})`).join(', '),
    dib(v, K, p, f) {
      const g = duo(p), ys = [v.y0, v.y1, v.y2], pos = f ? donde(p, v, f * p.xm) : 0, lejos = Math.max(...ys);
      let s = plano(K, p, g) + seg(K, g, [[0, 0], ...p.xs.map((x, i) => [x, ys[i]])], 'la gr');
      s += K.l(56, g.y0, 56, g.Y(p.ym), 'lm') + K.p([[44, g.y0 + 14], [44, g.y0 + 2], [56, g.y0 - 8], [68, g.y0 + 2], [68, g.y0 + 14]], 'fg') + K.t(56, g.y0 + 30, 'casa', 's tm');
      for (let y = 1; y <= p.ym; y++) s += K.l(51, g.Y(y), 61, g.Y(y), 'lm');
      if (!f && lejos > 0) s += K.l(56, g.Y(lejos), 74, g.Y(lejos) - 6, 'la') + K.p([[74, g.Y(lejos) - 12], [86, g.Y(lejos) - 8], [74, g.Y(lejos) - 2]], 'fA');
      s += K.c(56, g.Y(pos), 8, 'fA');
      if (f) s += enlace(K, g, pos, f * p.xm) + pt(K, g, f * p.xm, pos, 'fG', 4.5);
      return s;
    },
    aviso: (v, p) => p.mira[p.meta.findIndex((m, i) => v[`y${i}`] !== m)], bien: (v, p) => p.ok,
  });

  // 3 · La vela: se baja la llama y el punto de la gráfica baja con ella.
  const llama = (x, y) => `<path class="xf fF" d="M${x} ${y - 16} C${x + 10} ${y - 5} ${x + 8} ${y + 5} ${x} ${y + 5} C${x - 8} ${y + 5} ${x - 10} ${y - 5} ${x} ${y - 16} Z"/><circle class="xf fG sn" cx="${x}" cy="${y - 1}" r="3.2"/>`;
  XG.tacto('derrite-vela', {
    ini: p => ({ y: p.b }), alto: () => 222, pie: 'Arrastra la llama: la vela se gasta.',
    asas: p => { const g = duo(p); return [{ k: 'y', min: 0, max: p.b, paso: 1, r: 16, cara: llama, en: v => [56, g.Y(v.y) - 8], de: (x, y) => g.de(y + 8) }]; },
    ok: (v, p) => v.y === p.b + p.m * p.x, sol: p => ({ y: p.b + p.m * p.x }), texto: p => `${N(p.b + p.m * p.x)} ${p.ey}`,
    dib(v, K, p, f) {
      const g = duo(p);
      let s = plano(K, p, g) + K.l(g.X(p.x), g.y0, g.X(p.x), g.y0 - g.h, 'lg d') + seg(K, g, [[0, p.b], [p.x, v.y]], 'la gr') + pt(K, g, 0, p.b);
      s += K.r(44, g.Y(p.b), 24, g.y0 - g.Y(p.b), 'fn d', 4) + K.r(44, g.Y(v.y), 24, g.y0 - g.Y(v.y), 'fg', 4) + K.l(56, g.Y(v.y), 56, g.Y(v.y) - 6) + K.l(30, g.y0, 82, g.y0, 'gr');
      s += enlace(K, g, v.y, p.x) + pt(K, g, p.x, v.y, 'fA', 6);
      for (let i = 1; i < p.x; i++) s += K.f(f, pt(K, g, i, p.b + (v.y - p.b) / p.x * i, 'fG', 3.5));
      return s + K.f(f, K.t(g.X(p.x) + 8, g.Y(v.y) - 8, `${N(v.y)}`, 'ta', 'start'));
    },
    aviso: (v, p) => `Quedó en ${N(v.y)}: en ${p.x} ${p.ex} bajaría ${N(p.b - v.y)}, o sea ${N((p.b - v.y) / p.x)} cada una.`,
    bien: (v, p) => `Baja ${N(-p.m)} cada una: en ${p.x} ${p.ex} baja ${N(-p.m * p.x)} y quedan ${N(v.y)}.`,
    lee: (v, p) => `$${p.b} - ${N(-p.m)} \\cdot ${p.x} = ${p.b + p.m * p.x}$`,
  });

  // 4 · Los puntos que faltan: lo que vale en 0 y lo que vale al final, con tres puntos a la vista.
  XG.tacto('prolonga-recta', {
    ini: () => ({ a: 0, e: 0 }), alto: () => 222, pie: 'Arrastra los dos puntos que faltan.',
    asas: p => { const g = geo(p); return [{ k: 'a', min: 0, max: p.ym, paso: 1, cara: XG.asa.v, en: v => [g.X(0), g.Y(v.a)], de: (x, y) => g.de(y) }, { k: 'e', min: 0, max: p.ym, paso: 1, cara: XG.asa.v, en: v => [g.X(p.xm), g.Y(v.e)], de: (x, y) => g.de(y) }]; },
    ok: (v, p) => v.a === p.meta[0] && v.e === p.meta[1], sol: p => ({ a: p.meta[0], e: p.meta[1] }), texto: p => `(0, ${p.meta[0]}) y (${p.xm}, ${p.meta[1]})`,
    dib(v, K, p, f) {
      const g = geo(p);
      return plano(K, p, g) + K.f(f, seg(K, g, [[0, v.a], [p.xm, v.e]], 'la gr')) + p.q.map(([x, y]) => pt(K, g, x, y) + K.t(g.X(x), g.Y(y) - 10, N(y), 's tg')).join('')
        + K.t(g.X(0) + 20, g.Y(v.a) + (v.a > p.ym * 0.8 ? 16 : -8), N(v.a), 'ta', 'start') + K.t(g.X(p.xm) - 20, g.Y(v.e) + (v.e > p.ym * 0.8 ? 16 : -8), N(v.e), 'ta', 'end');
    },
    aviso: (v, p) => (v.a !== p.meta[0] ? `Pusiste ${N(v.a)} en 0: desde el primer punto devuélvete lo mismo que sube cada vez.` : `Pusiste ${N(v.e)} en ${p.xm}: desde el último punto avanza lo mismo que sube cada vez.`),
    bien: (v, p) => p.ok,
  });

  // 5 · La llave: se arrastra el final de la recta y el tanque se llena hasta ahí.
  XG.tacto('llave-caudal', {
    ini: p => ({ e: p.b }), alto: () => 222, pie: 'Arrastra el final de la recta: el tanque la sigue.',
    asas: p => { const g = duo(p); return [{ k: 'e', min: 0, max: p.ym, paso: 1, cara: XG.asa.v, en: v => [g.X(p.xm), g.Y(v.e)], de: (x, y) => g.de(y) }]; },
    ok: (v, p) => v.e === p.b + p.m * p.xm, sol: p => ({ e: p.b + p.m * p.xm }), texto: p => `llega a ${N(p.b + p.m * p.xm)}`,
    dib(v, K, p, f) {
      const g = duo(p), m = (v.e - p.b) / p.xm;
      return plano(K, p, g) + tanque(K, g, p, p.b, v.e, m) + enlace(K, g, v.e, p.xm) + seg(K, g, [[0, p.b], [p.xm, v.e]], 'la gr') + pt(K, g, 0, p.b)
        + K.f(f, seg(K, g, [[0, p.b], [1, p.b], [1, p.b + m]], 'lg gr') + K.t(g.X(1) + 6, g.Y(p.b + m / 2) + 4, `${N(m)} por minuto`, 's tg', 'start'));
    },
    aviso: (v, p) => `Así el tanque pasa de ${N(p.b)} a ${N(v.e)} en ${p.xm} minutos: ${N((v.e - p.b) / p.xm)} por minuto.`,
    bien: (v, p) => `${N(p.m)} por minuto en ${p.xm} minutos son ${N(p.m * p.xm)}: de ${N(p.b)} llega a ${N(v.e)}.`,
    lee: (v, p) => `$${p.b} + ${p.m} \\cdot ${p.xm} = ${p.b + p.m * p.xm}$`,
  });

  // 6 · Dos escalas: la misma pendiente se ve distinta. Cada recta sale de (0, 0) y se arrastra su final.
  XG.tacto('misma-pendiente', {
    ini: () => ({ a: 0, c: 0 }), alto: () => 212, pie: 'Arrastra el final de cada recta.',
    asas: p => [['a', p.a, 44], ['c', p.c, 208]].map(([k, q, x0]) => { const g = geo({ ...q, xm: p.xm }, x0, 112, 168, 120); return { k, min: 0, max: q.ym, paso: q.paso, cara: XG.asa.v, en: v => [g.X(p.xm), g.Y(v[k])], de: (x, y) => g.de(y) }; }),
    ok: (v, p) => v.a === p.m * p.xm && v.c === p.m * p.xm, sol: p => ({ a: p.m * p.xm, c: p.m * p.xm }), texto: p => `las dos llegan a ${N(p.m * p.xm)}`,
    dib(v, K, p, f) {
      return [['a', p.a, 44], ['c', p.c, 208]].map(([k, q, x0]) => {
        const pp = { ...q, xm: p.xm, ex: p.ex, ey: p.ey }, g = geo(pp, x0, 112, 168, 120);
        return plano(K, pp, g) + seg(K, g, [[0, 0], [p.xm, v[k]]], 'la gr') + pt(K, g, 0, 0) + K.f(f, K.t(g.x0 + 56, 22, `${N(v[k])} ÷ ${p.xm} = ${N(v[k] / p.xm)}`, 's ta'));
      }).join('');
    },
    aviso: (v, p) => `A la izquierda sube ${N(v.a / p.xm)} por cada 1 y a la derecha, ${N(v.c / p.xm)}: lee los números de cada eje.`,
    bien: (v, p) => `Las dos suben ${N(p.m * p.xm)} en ${p.xm}: ${N(p.m)} por cada 1, aunque se vean distintas.`,
  });

  // 7 · En movimiento: se apunta la recta con lo que cambia en 2 y, al soltar, sale. El tanque se llena con ella.
  const AP = 2;   // el asa va en x = 2
  XG.suelta('lanza-recta', {
    alto: 222, ms: 1700, pie: 'Apunta la recta y suelta: debe pasar por la estrella.',
    asa: (t, p) => { const g = duo(p); return { min: Math.ceil(-t.b / AP * 2) / 2, max: Math.floor((p.ym - t.b) / AP * 2) / 2, paso: 0.5, ini: 0, cara: XG.asa.v, en: m => [g.X(AP), g.Y(t.b + AP * m)], de: (px, py) => (g.de(py) - t.b) / AP }; },
    meta: t => (t.y - t.b) / t.x,
    dib(t, m, K, p, f) {
      const g = duo(p), tope = m > 0 ? (p.ym - t.b) / m : m < 0 ? -t.b / m : p.xm, xe = Math.min(f * p.xm, tope), ye = t.b + m * xe, da = f >= 1 && Math.abs(t.b + m * t.x - t.y) < 1e-9;
      let s = plano(K, p, g) + tanque(K, g, p, t.b, f ? ye : t.b, f > 0 && f < 1 && xe < tope ? m : 0);
      s += `<circle class="xf fn xv-late" cx="${K.n(g.X(t.x))}" cy="${K.n(g.Y(t.y))}" r="11" style="stroke:var(--gold)"/>` + pt(K, g, t.x, t.y, da ? 'fo' : 'fG', 6);
      if (f) s += seg(K, g, [[0, t.b], [xe, ye]], 'la gr') + enlace(K, g, ye, xe) + pt(K, g, xe, ye, 'fA', 4.5);
      else s += K.ar(g.X(0), g.Y(t.b), g.X(AP), g.Y(t.b + AP * m), 'la gr') + K.l(g.X(AP), g.Y(t.b), g.X(AP), g.Y(t.b + AP * m), 'lg d') + K.l(g.X(0), g.Y(t.b), g.X(AP), g.Y(t.b), 'lg d');
      return s + pt(K, g, 0, t.b);
    },
    falla: (t, m, p) => { const y = t.b + m * t.x; return y > p.ym ? `Con ${N(m)} por minuto se rebosa antes del minuto ${t.x}.` : y < 0 ? `Con ${N(m)} por minuto se vacía antes del minuto ${t.x}.` : `Con ${N(m)} por minuto, al minuto ${t.x} hay ${N(y)}, no ${N(t.y)}.`; },
    cuenta: t => `$\\dfrac{${t.y} - ${t.b}}{${t.x}} = ${N((t.y - t.b) / t.x).replace('−', '-')}$ por minuto`,
  });

  return { geo, duo, plano, pt, seg, tanque, enlace, llama, N };
})();
