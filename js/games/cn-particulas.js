// Preicfes · Ciencias · juegos del mundo «icf-cn-particulas» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`). Átomos y moléculas como bolitas,
// cajas de partículas, separación de mezclas y partículas que se agitan con la temperatura.
const CNPAR = (() => {
  const R = Math.round;
  const SUB = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
  const sub = k => (R(k) === 1 ? '' : String(Math.max(0, R(k))).split('').map(d => SUB[+d]).join(''));
  const fx = f => f.map(([e, k]) => e + sub(k)).join('');
  const atomos = f => f.reduce((s, [, k]) => s + k, 0);
  const de = (f, e) => (f.find(q => q[0] === e) || [e, 0])[1];
  const lista = a => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} y ${a[a.length - 1]}`);
  const GUIA = t => [['drag', t, { tile: '●', slot: 'ahí' }]];

  // ── Piezas de dibujo: bolitas por clase de átomo, moléculas en racimo, cajas de partículas, rieles y partículas que se agitan.
  const COL = { H: 'fa', O: 'ff', C: 'fz', N: 'fv', He: 'fg', Cl: 'fo' };
  const bola = (K, x, y, e, r) => K.c(x, y, r, COL[e] || 'fc') + (r >= 6 ? K.t(x, y + 4, e, 's') : '');
  const mol = (K, x, y, f, r = 7) => {
    const g = f.map(([e, k]) => [e, Math.max(0, R(k))]).filter(q => q[1] > 0), exp = h => h.flatMap(([e, k]) => Array.from({ length: k }, () => e));
    const ats = exp(g);
    if (!ats.length) return '';
    if (ats.length === 1) return bola(K, x, y, ats[0], r);
    if (ats.length === 2) return bola(K, x - r, y, ats[0], r) + bola(K, x + r, y, ats[1], r);
    const c = g.find(q => q[1] === 1), resto = c ? exp(g.filter(q => q !== c)) : ats, n = resto.length;
    const rad = c ? Math.max(r * 1.7, r / Math.sin(Math.PI / Math.max(3, n))) : r / Math.sin(Math.PI / n), dobla = c && c[0] === 'O' && n === 2;
    let s = '';
    resto.forEach((e, i) => { const a = n === 2 ? (dobla ? [0.2, 0.8][i] * Math.PI : i * Math.PI) : -Math.PI / 2 + i * 2 * Math.PI / n; s += bola(K, x + rad * Math.cos(a), y + rad * Math.sin(a), e, r); });
    return s + (c ? bola(K, x, y, c[0], r) : '');
  };
  const celdas = (n, x, y, w, h) => {
    n = Math.max(0, R(n));
    const cols = Math.max(1, Math.ceil(Math.sqrt(n * w / h))), rows = Math.max(1, Math.ceil(n / cols));
    return Array.from({ length: n }, (_, i) => [x + ((i % cols) + 0.5) * w / cols, y + (Math.floor(i / cols) + 0.5) * h / rows]);
  };
  const caja = (K, x, y, w, h, grupos, r = 6) => {
    const ms = grupos.flatMap(([f, k]) => Array.from({ length: Math.max(0, R(k)) }, () => f)).map((f, i) => [f, (i * 0.618) % 1]).sort((a, b) => a[1] - b[1]);
    const cs = celdas(ms.length, x + 5, y + 5, w - 10, h - 10);
    return K.r(x, y, w, h, 'fc', 6) + ms.map((m, i) => mol(K, cs[i][0], cs[i][1], m[0], r)).join('');
  };
  const riel = (k, min, max, paso, x0, w, y) => ({ k, min, max, paso, teclaH: true, cara: XG.asa.h, en: v => [x0 + (v[k] - min) / (max - min) * w, y], de: x => min + (x - x0) / w * (max - min) });
  const rielV = (k, min, max, paso, x, y0, h) => ({ k, min, max, paso, cara: XG.asa.v, en: v => [x, y0 - (v[k] - min) / (max - min) * h], de: (px, py) => min + (y0 - py) / h * (max - min) });
  const via = (K, x0, w, y, n) => K.l(x0, y, x0 + w, y, 'lm gr') + Array.from({ length: n + 1 }, (_, i) => K.l(x0 + i * w / n, y - 4, x0 + i * w / n, y + 4, 'lm')).join('');
  const viaV = (K, x, y0, h, n) => K.l(x, y0, x, y0 - h, 'lm gr') + Array.from({ length: n + 1 }, (_, i) => K.l(x - 4, y0 - i * h / n, x + 4, y0 - i * h / n, 'lm')).join('');
  // Partículas que vibran: la estela (su largo) dice la agitación aunque la escena esté quieta.
  const agita = (K, x, y, w, h, n, T, reloj = 0, sem = 0) => {
    const mx = Math.min(12, w / 4), my = Math.min(12, h / 3);
    let s = '';
    for (let i = 0; i < Math.max(0, R(n)); i++) {
      const bx = x + mx + ((i * 37 + sem * 11 + 7) % 100) / 100 * (w - 2 * mx), by = y + my + ((i * 61 + sem * 29 + 13) % 100) / 100 * (h - 2 * my);
      const A = 0.6 + T / 16, w0 = 2 + T / 9, ph = i * 1.7 + sem, L = 1.5 + T / 11;
      const px = bx + A * Math.sin(reloj * w0 + ph), py = by + A * Math.cos(reloj * w0 * 1.3 + ph * 2);
      s += K.l(px - L * Math.cos(ph), py - L * Math.sin(ph), px + L * Math.cos(ph), py + L * Math.sin(ph), 'lm') + K.c(px, py, 3, 'fA');
    }
    return s;
  };
  const marca = (K, x, y, ok) => K.t(x, y, ok ? '✓' : '✗', ok ? 'to' : 'tf');

  // ══ icf-cn-particulas-1 · Átomo y molécula ══

  // La etiqueta de la caja: se ven moléculas dibujadas y se arma «n XaYb» con tres controles. El error típico (sumar todos los
  // átomos en una sola molécula gigante) se puede armar: al comprobar se dibuja la caja que describe la etiqueta del estudiante.
  XG.tacto('particulas-escribe-caja', {
    guia: GUIA('Mueve los tres controles hasta que la etiqueta diga justo lo que hay en la caja.'),
    pie: 'Arma la etiqueta con los tres controles.', alto: () => 250,
    ini: () => ({ c: 1, a: 1, b: 1 }),
    asas: p => ['c', 'a', 'b'].map((k, i) => riel(k, 1, p.max, 1, 150, 120, 176 + i * 28)),
    ok: (v, p) => v.c === p.n && v.a === p.f[0][1] && v.b === p.f[1][1],
    sol: p => ({ c: p.n, a: p.f[0][1], b: p.f[1][1] }),
    texto: p => `${p.n} ${fx(p.f)}`,
    dib(v, K, p, f) {
      const e0 = p.f[0][0], e1 = p.f[1][0], c = R(v.c), a = R(v.a), b = R(v.b);
      let s = K.t(88, 13, 'lo que hay en la caja', 's tm') + caja(K, 10, 18, 156, 108, [[p.f, p.n]], 7)
        + K.f(f, K.t(252, 13, 'lo que dice tu etiqueta', 's tm') + caja(K, 174, 18, 156, 108, [[[[e0, a], [e1, b]], c]], 6))
        + K.t(170, 152, `${c} ${e0}${sub(a)}${e1}${sub(b)}`, 'b ta');
      [['moléculas', c], [`${e0} en cada una`, a], [`${e1} en cada una`, b]].forEach(([et, x], i) => {
        const y = 176 + i * 28;
        s += K.t(14, y + 4, et, 's tm', 'start') + via(K, 150, 120, y, p.max - 1) + K.t(284, y + 4, x, 's ta', 'start');
      });
      return s;
    },
    aviso: (v, p) => (v.c !== p.n && v.c * v.a === p.n * p.f[0][1] && v.c * v.b === p.n * p.f[1][1] ? 'Tu etiqueta trae los mismos átomos, pero no las mismas piezas: cuenta cuántos grupos separados hay en la caja.'
      : v.c === p.n ? 'El número grande ya está. Mira una sola molécula: ¿cuántos átomos de cada clase lleva unidos?' : 'El número grande cuenta moléculas enteras, no átomos: cuenta los grupos separados de la caja.'),
    bien: (v, p) => `Hay ${p.n} grupos iguales: ese es el número grande. Cada uno une ${p.f[0][1]} de ${p.f[0][0]} y ${p.f[1][1]} de ${p.f[1][0]}: ${fx(p.f)}.`,
    lee: (v, p) => `$${p.n} \\text{ moléculas} \\times ${atomos(p.f)} \\text{ átomos} = ${p.n * atomos(p.f)} \\text{ átomos}$`,
  });

  // Rompe las moléculas: se predice, con una marca en cada tubo, cuántos átomos de cada clase salen al separar n moléculas.
  // Al lanzar, las moléculas se rompen y los átomos caen de verdad en los tubos.
  const RT = { xs: [50, 140, 230], y0: 228, h: 132 };
  XG.ensayo('particulas-rompe-moleculas', {
    guia: GUIA('Sube la marca de cada tubo hasta donde crees que llegarán sus átomos y toca ▶.'),
    pie: 'Marca en cada tubo cuántos átomos caerán y lanza.', alto: () => 256, ms: 2200, intentos: 2,
    lanza: () => [306, 44],
    ini: p => Object.fromEntries(p.f.map((_, i) => [`k${i}`, 0])),
    asas: p => p.f.map((_, i) => rielV(`k${i}`, 0, p.max, 1, RT.xs[i] + 28, RT.y0, RT.h)),
    logra: (v, p) => p.f.every(([, k], i) => v[`k${i}`] === k * p.n),
    resultado: (v, p) => `Tubos: ${p.f.map(([e, k], i) => `el de ${e} ${v[`k${i}`] === k * p.n ? 'llegó justo' : k * p.n > v[`k${i}`] ? 'se rebosó' : 'no llegó a tu marca'}`).join('; ')}.`,
    sol: p => Object.fromEntries(p.f.map(([, k], i) => [`k${i}`, k * p.n])),
    texto: p => lista(p.f.map(([e, k]) => `${k * p.n} de ${e}`)),
    aviso: () => 'Cada molécula repite sus átomos: cuenta los de una sola y piensa cuántas veces se repiten.',
    bien: (v, p) => `Son ${p.n} moléculas de ${fx(p.f)}: ${lista(p.f.map(([e, k]) => `${p.n} × ${k} = ${p.n * k} de ${e}`))}.`,
    lee: (v, p) => `$${p.f.map(([, k]) => `${p.n} \\times ${k} = ${p.n * k}`).join(',\\quad ')}$`,
    dib(v, K, p, t, mem) {
      const u = RT.h / p.max, cs = celdas(p.n, 10, 12, 262, 64), cae = Math.min(1, t * 1.25);
      let s = t < 0.5 ? `<g opacity="${K.n(1 - t * 2)}">${cs.map(c => mol(K, c[0], c[1], p.f, 7)).join('')}</g>` : '';
      p.f.forEach(([e, k], i) => {
        const x = RT.xs[i], val = R(v[`k${i}`]), yv = RT.y0 - v[`k${i}`] * u, real = k * p.n, hay = t > 0 ? Math.floor(Math.min(real, val) * cae + 0.001) : 0;
        s += K.r(x - 14, RT.y0 - RT.h, 28, RT.h, 'fc', 4);
        for (let q = 0; q <= p.max; q += 3) s += K.l(x - 14, RT.y0 - q * u, x - 9, RT.y0 - q * u, 'lm') + K.t(x - 18, RT.y0 - q * u + 4, q, 's tm', 'end');
        for (let j = 0; j < hay; j++) s += bola(K, x, RT.y0 - (j + 0.5) * u, e, 5);
        (mem.rastros || []).forEach(r => { s += K.l(x - 14, RT.y0 - r.v[`k${i}`] * u, x + 14, RT.y0 - r.v[`k${i}`] * u, 'lm d rastro'); });
        s += K.l(x - 16, yv, x + 16, yv, 'la gr') + K.t(x, RT.y0 - RT.h - 7, `${val} de ${e}`, 's ta');
        if (t >= 1) s += val === real ? marca(K, x, RT.y0 + 20, true) : K.t(x, RT.y0 + 20, real > val ? 'se rebosó' : 'no llegó', 's tf');
      });
      return s;
    },
  });

  // Gasta todos los átomos: con las bolitas de dos bandejas se arman dos clases de molécula, sin que sobre ni falte ninguna.
  const uso = (v, p, e) => p.mols.reduce((s, f, j) => s + v[`m${j}`] * de(f, e), 0);
  const bruto = (ks, max, ok, min = 0) => { const v = {}; const va = i => { if (i === ks.length) return ok(v); for (let x = min; x <= max; x++) { v[ks[i]] = x; if (va(i + 1)) return true; } return false; }; va(0); return { ...v }; };
  XG.tacto('particulas-gasta-todo', {
    guia: GUIA('Mueve los dos controles: las moléculas se arman con los átomos de las bandejas.'),
    pie: 'Elige cuántas moléculas de cada clase se arman.', alto: () => 236,
    ini: () => ({ m0: 0, m1: 0 }),
    asas: p => [0, 1].map(j => riel(`m${j}`, 0, p.max, 1, 118, 174, 180 + j * 34)),
    ok: (v, p) => p.hay.every(([e, k]) => uso(v, p, e) === k),
    sol: p => bruto(['m0', 'm1'], p.max, v => p.hay.every(([e, k]) => uso(v, p, e) === k)),
    texto(p) { const s = this.sol(p); return p.mols.map((f, j) => `${s[`m${j}`]} de ${fx(f)}`).join(' y '); },
    dib(v, K, p, f) {
      let s = '';
      p.hay.forEach(([e, k], i) => {
        const x = 10 + i * 165, q = k - R(uso(v, p, e));
        s += K.r(x, 14, 155, 46, 'fc', 6) + K.t(x + 8, 28, q >= 0 ? `${e} sueltos` : `faltan ${-q} de ${e}`, `s ${q >= 0 ? 'tm' : 'tf'}`, 'start');
        for (let j = 0; j < Math.max(0, q); j++) s += bola(K, x + 14 + j * 14, 44, e, 6);
      });
      p.mols.forEach((m, j) => {
        const y = 88 + j * 36, n = R(v[`m${j}`]);
        for (let q = 0; q < n; q++) s += mol(K, 34 + q * 48, y, m, 7);
        s += K.t(14, 184 + j * 34, `de ${fx(m)}`, 's tm', 'start') + via(K, 118, 174, 180 + j * 34, p.max) + K.t(304, 184 + j * 34, n, 's ta', 'start');
      });
      return s + K.f(f, K.t(170, 152, p.hay.map(([e, k]) => `${e}: gastaste ${R(uso(v, p, e))} de ${k}`).join(' · '), 's'));
    },
    aviso: (v, p) => (p.hay.some(([e, k]) => uso(v, p, e) > k) ? 'Para tantas moléculas harían falta más átomos de los que hay en las bandejas.' : 'Todavía quedan átomos sueltos: cambia una molécula por la otra clase, que gasta distinto.'),
    bien(v, p) { return `${p.mols.map((f, j) => `${v[`m${j}`]} de ${fx(f)} gastan ${lista(p.hay.map(([e]) => `${v[`m${j}`] * de(f, e)} de ${e}`))}`).join('; ')}: no sobra nada.`; },
  });

  // Más moléculas no es más átomos: se arma el contraejemplo con dos cajas (B con más moléculas y, aun así, menos átomos).
  XG.tacto('particulas-mas-no-es-mas', {
    guia: GUIA('Pon moléculas en las dos cajas hasta lograr lo que pide el enunciado.'),
    pie: 'Elige cuántas moléculas hay en cada caja.', alto: () => 240,
    ini: () => ({ a: 1, b: 1 }),
    asas: p => [riel('a', 1, p.amax, 1, 28, 120, 168), riel('b', 1, p.bmax, 1, 192, 128, 168)],
    ok: (v, p) => v.b > v.a && v.b * atomos(p.B) < v.a * atomos(p.A),
    sol(p) { return bruto(['a', 'b'], Math.max(p.amax, p.bmax), v => v.a <= p.amax && v.b <= p.bmax && this.ok(v, p), 1); },
    texto(p) { const s = this.sol(p); return `por ejemplo, ${s.a} de ${fx(p.A)} y ${s.b} de ${fx(p.B)}`; },
    dib(v, K, p, f) {
      const a = R(v.a), b = R(v.b);
      return K.t(88, 13, `A: ${a} de ${fx(p.A)}`, 's ta') + caja(K, 10, 18, 156, 124, [[p.A, a]], 7) + via(K, 28, 120, 168, p.amax - 1)
        + K.t(252, 13, `B: ${b} de ${fx(p.B)}`, 's ta') + caja(K, 174, 18, 156, 124, [[p.B, b]], 7) + via(K, 192, 128, 168, p.bmax - 1)
        + K.f(f, K.t(88, 204, `${a * atomos(p.A)} átomos`, 'b') + K.t(252, 204, `${b * atomos(p.B)} átomos`, 'b') + K.t(170, 228, `${a} y ${b} moléculas`, 's tm'));
    },
    aviso: v => (v.b <= v.a ? 'En B tiene que haber más moléculas que en A: de eso habla la frase que vas a desmentir.' : 'B tiene más moléculas y también más átomos: así la frase parece cierta. Mira cuántos átomos trae cada molécula.'),
    bien: (v, p) => `B tiene más moléculas (${v.b} contra ${v.a}), pero cada una trae ${atomos(p.B)} átomos y las de A traen ${atomos(p.A)}: ${v.b * atomos(p.B)} átomos contra ${v.a * atomos(p.A)}.`,
    lee: (v, p) => `$${v.a} \\times ${atomos(p.A)} = ${v.a * atomos(p.A)} \\qquad ${v.b} \\times ${atomos(p.B)} = ${v.b * atomos(p.B)}$`,
  });

  // Iguala los átomos: la caja A no se toca; se eligen las moléculas de B y un contador cuenta los átomos de cada caja.
  XG.ensayo('particulas-iguala-atomos', {
    guia: GUIA('Elige cuántas moléculas pones en la caja B y toca ▶: el contador cuenta los átomos.'),
    pie: 'Elige las moléculas de la caja B y lanza el contador.', alto: () => 258, ms: 1800, intentos: 2,
    lanza: () => [312, 234],
    ini: () => ({ n: 0 }),
    asas: p => [riel('n', 0, p.max, 1, 186, 130, 144)],
    logra: (v, p) => v.n * atomos(p.B) === p.A[1] * atomos(p.A[0]),
    resultado: (v, p) => `El contador marcó ${p.A[1] * atomos(p.A[0])} átomos en A y ${v.n * atomos(p.B)} en B.`,
    sol: p => ({ n: p.A[1] * atomos(p.A[0]) / atomos(p.B) }),
    texto(p) { return `${this.sol(p).n} moléculas de ${fx(p.B)}`; },
    aviso: () => 'Cuenta primero todos los átomos de A. Después mira cuántos átomos trae cada molécula de B.',
    bien: (v, p) => `A: ${p.A[1]} × ${atomos(p.A[0])} = ${p.A[1] * atomos(p.A[0])} átomos. Cada ${fx(p.B)} trae ${atomos(p.B)}: hacen falta ${v.n}.`,
    lee: (v, p) => `$${p.A[1]} \\times ${atomos(p.A[0])} = ${v.n} \\times ${atomos(p.B)}$`,
    dib(v, K, p, t, mem) {
      const n = R(v.n), ta = p.A[1] * atomos(p.A[0]), tb = n * atomos(p.B), u = 240 / (p.max * atomos(p.B));
      let s = K.t(88, 13, `A: ${p.A[1]} de ${fx(p.A[0])}`, 's tm') + caja(K, 10, 18, 156, 104, [p.A], 6)
        + K.t(252, 13, `B: ${n} de ${fx(p.B)}`, 's ta') + caja(K, 174, 18, 156, 104, [[p.B, n]], 6)
        + K.t(88, 148, 'esta caja no se toca', 's tm') + via(K, 186, 130, 144, p.max);
      [['A', ta, 'fa'], ['B', tb, t >= 1 ? (ta === tb ? 'bien' : 'mal') : 'fg']].forEach(([et, tot, cls], i) => {
        const y = 170 + i * 26;
        s += K.t(14, y + 11, et, 's tm', 'start') + K.r(34, y, tot * u * t, 14, cls, 3) + (t >= 1 ? K.t(40 + tot * u, y + 11, `${tot} átomos`, 's', 'start') : '');
      });
      (mem.rastros || []).forEach((r, j) => { s += K.t(14, 238 + j * 13, `antes: ${r.v.n} de ${fx(p.B)} dieron ${r.v.n * atomos(p.B)} átomos`, 's tm rastro', 'start'); });
      return s;
    },
  });

  // Columnas con una molécula dibujada y dos controles (cuántos átomos de cada clase): sirve para reparar un dibujo que no
  // coincide con su fórmula (una sola está mal) y, en la lección 2, un frasco de compuesto puro con partículas intrusas.
  const COLX = [60, 170, 280];
  const columnas = (nombre, o) => XG.tacto(nombre, {
    guia: GUIA(o.guia), pie: o.pie, alto: () => 238,
    ini: p => Object.fromEntries(p.mols.flatMap((m, i) => m.d.map((x, j) => [`q${i}${j}`, x]))),
    asas: p => p.mols.flatMap((m, i) => m.f.map((_, j) => riel(`q${i}${j}`, 0, p.max, 1, COLX[i] - 30, 60, 150 + j * 38))),
    ok: (v, p) => p.mols.every((m, i) => m.f.every(([, k], j) => v[`q${i}${j}`] === k)),
    sol: p => Object.fromEntries(p.mols.flatMap((m, i) => m.f.map(([, k], j) => [`q${i}${j}`, k]))),
    texto: p => (o.frasco ? `todas las partículas son ${fx(p.mols[0].f)}` : p.mols.filter(m => m.d.some((x, j) => x !== m.f[j][1])).map(m => `${fx(m.f)}: ${lista(m.f.map(([e, k]) => `${k} de ${e}`))}`).join('; ')),
    dib(v, K, p, f) {
      let s = o.frasco ? K.r(6, 10, 328, 114, 'fc', 10) + K.t(170, 30, `Frasco: ${p.nombre}, ${fx(p.mols[0].f)}`, '') : '';
      p.mols.forEach((m, i) => {
        const cx = COLX[i], cur = m.f.map(([e], j) => [e, R(v[`q${i}${j}`])]), bien = cur.every(([, k], j) => k === m.f[j][1]);
        if (!o.frasco) s += K.r(cx - 50, 10, 100, 114, 'fc', 6) + K.t(cx, 32, fx(m.f), 'b');
        s += mol(K, cx, 80, cur, 9);
        m.f.forEach(([e], j) => { const y = 150 + j * 38; s += K.t(cx - 42, y + 4, e, 's tm', 'end') + via(K, cx - 30, 60, y, p.max) + K.t(cx + 42, y + 4, cur[j][1], 's ta', 'start'); });
        s += K.f(f, K.t(cx, 226, bien ? (o.frasco ? `es ${fx(m.f)}` : 'coincide') : (o.frasco ? `no es ${fx(m.f)}` : 'no coincide'), `s ${bien ? 'to' : 'tf'}`));
      });
      return s;
    },
    aviso: (v, p) => (p.mols.some((m, i) => m.d.every((x, j) => x === m.f[j][1]) && m.f.some(([, k], j) => v[`q${i}${j}`] !== k)) ? o.toco : o.falta),
    bien: (v, p) => o.bien(p),
  });
  columnas('particulas-dibujo-errado', {
    guia: 'Una de las tres moléculas no coincide con su fórmula: corrígela con sus controles.', pie: 'Corrige la molécula que no coincide con su fórmula.',
    toco: 'Cambiaste una molécula que ya coincidía con su fórmula: solo una estaba mal dibujada.',
    falta: 'Una molécula aún no coincide con su fórmula: revisa de qué símbolo es cada numerito y cuánto vale un símbolo sin numerito.',
    bien: p => { const m = p.mols.find(q => q.d.some((x, j) => x !== q.f[j][1])); return `En ${fx(m.f)} hay ${lista(m.f.map(([e, k]) => `${k} de ${e}`))}: el numerito es del símbolo que tiene antes. Las otras dos ya coincidían.`; },
  });

  // La máquina de moléculas (en movimiento): se pide un número de moléculas y, al soltar, la máquina las arma con los átomos
  // sueltos que hay. Si se piden de más, se queda sin una clase de átomo; si se piden de menos, sobra para otra.
  const MQ = { x0: 50, w: 250, y: 190 };
  const mqMeta = t => Math.min(...t.hay.map(([, k], i) => Math.floor(k / t.f[i][1])));
  XG.suelta('particulas-maquina-moleculas', {
    guia: GUIA('Arrastra el pedido hasta las moléculas que se pueden armar y suelta: la máquina las arma.'),
    pie: 'Arrastra el pedido y suelta.', alto: 226, ms: 1700,
    asa: t => ({ min: 0, max: t.max, paso: 1, ini: 0, cara: XG.asa.h, en: x => [MQ.x0 + x / t.max * MQ.w, MQ.y], de: px => (px - MQ.x0) / MQ.w * t.max }),
    meta: t => mqMeta(t),
    falla: (t, x) => (x > mqMeta(t) ? `Para ${x} moléculas de ${fx(t.f)} harían falta ${lista(t.f.map(([e, k]) => `${k * x} de ${e}`))}: una clase no alcanza.` : 'Con lo que sobró todavía se arma otra molécula: mira cuál clase de átomo se acaba primero.'),
    cuenta: t => `${t.hay.map(([e, k], i) => `${e}: $${k} \\div ${t.f[i][1]}$ alcanza para ${Math.floor(k / t.f[i][1])}`).join('; ')}. Manda la menor: ${mqMeta(t)}.`,
    dib(t, x, K, p, f) {
      const m = mqMeta(t), n = f > 0 ? Math.min(Math.floor(Math.min(x, m) * f + 0.001), m) : 0;
      let s = '';
      t.hay.forEach(([e, k], i) => {
        const bx = 10 + i * 165, q = k - n * t.f[i][1];
        s += K.r(bx, 12, 155, 44, 'fc', 6) + K.t(bx + 8, 26, `${e} sueltos`, 's tm', 'start');
        for (let j = 0; j < q; j++) s += bola(K, bx + 12 + j * Math.min(12, 132 / Math.max(1, k - 1)), 42, e, 5);
      });
      for (let j = 0; j < n; j++) s += mol(K, 34 + j * 46, 100, t.f, 7);
      s += K.t(170, 146, f > 0 ? (f < 1 ? 'armando…' : x > m ? `faltan átomos para la número ${m + 1}` : x < m ? 'sobran átomos para otra' : 'no sobra para otra') : `pedido: ${x} de ${fx(t.f)}`, f >= 1 && x !== m ? 's tf' : 's')
        + via(K, MQ.x0, MQ.w, MQ.y, t.max);
      for (let q = 0; q <= t.max; q++) s += K.t(MQ.x0 + q / t.max * MQ.w, MQ.y + 26, q, 's tm');
      return s;
    },
  });

  // ══ icf-cn-particulas-2 · Elemento, compuesto y mezcla ══

  const mira = (v, p) => { const hay = p.tipos.filter((_, i) => R(v[`t${i}`]) > 0); return { part: hay.length, at: new Set(hay.flatMap(f => f.map(q => q[0]))).size, hay }; };
  // La caja rara (contraejemplo): con partículas de tres clases se arma una caja de UNA sola clase de átomo que, sin embargo,
  // es una mezcla (dos sustancias distintas hechas del mismo átomo).
  XG.tacto('particulas-caja-rara', {
    guia: GUIA('Mete partículas en la caja con los tres controles hasta lograr lo que pide el enunciado.'),
    pie: 'Elige cuántas partículas de cada clase van en la caja.', alto: () => 248,
    ini: p => Object.fromEntries(p.tipos.map((_, i) => [`t${i}`, 0])),
    asas: p => p.tipos.map((_, i) => riel(`t${i}`, 0, p.max, 1, 118, 152, 164 + i * 32)),
    ok: (v, p) => { const m = mira(v, p); return (m.part >= 2) === !!p.pide.mezcla && m.at === p.pide.atomos; },
    sol(p) { return bruto(p.tipos.map((_, i) => `t${i}`), p.max, v => this.ok(v, p)); },
    texto(p) { return `por ejemplo, ${mira(this.sol(p), p).hay.map(fx).join(' junto con ')}`; },
    dib(v, K, p, f) {
      const m = mira(v, p);
      let s = caja(K, 60, 12, 220, 108, p.tipos.map((t, i) => [t, v[`t${i}`]]), 6);
      p.tipos.forEach((t, i) => { const y = 164 + i * 32; s += mol(K, 30, y, t, 5) + K.t(58, y + 4, fx(t), 's tm', 'start') + via(K, 118, 152, y, p.max) + K.t(282, y + 4, R(v[`t${i}`]), 's ta', 'start'); });
      return s + K.f(f, K.t(170, 138, `${m.part} ${m.part === 1 ? 'clase' : 'clases'} de partícula · ${m.at} ${m.at === 1 ? 'clase' : 'clases'} de átomo`, 's'));
    },
    aviso: (v, p) => { const m = mira(v, p); return m.at > p.pide.atomos ? 'En la caja hay más de una clase de átomo: mira los símbolos de cada partícula que metiste.' : 'Todas las partículas de la caja son iguales: eso es una sola sustancia, no una mezcla.'; },
    bien: (v, p) => { const m = mira(v, p); return `${m.hay.map(fx).join(' y ')} están hechos del mismo átomo, pero son partículas distintas: dos sustancias juntas sin unirse. Es una mezcla con una sola clase de átomo.`; },
  });

  // El mapa de las cajas: dos cajas dibujadas y un mapa de 3 × 3 (clases de partícula, clases de átomo). Se lleva la ficha de
  // cada caja a su casilla; al comprobar, el mapa se pinta: elemento, compuesto o mezcla.
  const MP = { x0: 120, y0: 226, cw: 56, ch: 30 };
  const mpX = k => MP.x0 + (k - 0.5) * MP.cw, mpY = k => MP.y0 - (k - 0.5) * MP.ch;
  const cuenta = c => [c.length, new Set(c.flatMap(([f]) => f.map(q => q[0]))).size];
  const clase = ([np, na]) => (np > 1 ? 'mezcla' : na > 1 ? 'compuesto' : 'elemento');
  XG.tacto('particulas-mapa-cajas', {
    guia: GUIA('Lleva la ficha de cada caja a la casilla del mapa que le toca.'),
    pie: 'Lleva cada ficha a su casilla del mapa.', alto: () => 284,
    ini: () => ({ ax: 1, ay: 1, bx: 3, by: 3 }),
    asas: () => [['a', -13, 'A'], ['b', 13, 'B']].map(([k, off, et]) => ({ k: [`${k}x`, `${k}y`], min: 1, max: 3, paso: 1, r: 11,
      cara: (x, y) => `<g class="xp-tok"><circle cx="${XPK.n(x)}" cy="${XPK.n(y)}" r="11"/></g>` + XPK.t(x, y + 4, et, 's tc'),
      en: v => [mpX(v[`${k}x`]) + off, mpY(v[`${k}y`])], de: (x, y) => [(x - off - MP.x0) / MP.cw + 0.5, (MP.y0 - y) / MP.ch + 0.5] })),
    ok: (v, p) => ['a', 'b'].every((k, i) => { const c = cuenta(p.cajas[i]); return v[`${k}x`] === c[0] && v[`${k}y`] === c[1]; }),
    sol: p => { const [a, b] = p.cajas.map(cuenta); return { ax: a[0], ay: a[1], bx: b[0], by: b[1] }; },
    texto: p => p.cajas.map((c, i) => `${'AB'[i]}: ${cuenta(c)[0]} de partícula y ${cuenta(c)[1]} de átomo`).join('; '),
    dib(v, K, p, f) {
      let s = K.t(88, 13, 'caja A', 's tm') + caja(K, 10, 18, 156, 92, p.cajas[0], 6) + K.t(252, 13, 'caja B', 's tm') + caja(K, 174, 18, 156, 92, p.cajas[1], 6);
      s += K.f(f, K.r(MP.x0, MP.y0 - MP.ch, MP.cw, MP.ch, 'fo', 0) + K.r(MP.x0, MP.y0 - 3 * MP.ch, MP.cw, 2 * MP.ch, 'fa', 0) + K.r(MP.x0 + MP.cw, MP.y0 - 3 * MP.ch, 2 * MP.cw, 3 * MP.ch, 'fg', 0)
        + [['elemento', 'fo', 40], ['compuesto', 'fa', 132], ['mezcla', 'fg', 240]].map(([et, cls, x]) => K.r(x, 266, 10, 10, cls, 2) + K.t(x + 15, 275, et, 's', 'start')).join(''));
      for (let k = 0; k <= 3; k++) s += K.l(MP.x0 + k * MP.cw, MP.y0, MP.x0 + k * MP.cw, MP.y0 - 3 * MP.ch, 'lm') + K.l(MP.x0, MP.y0 - k * MP.ch, MP.x0 + 3 * MP.cw, MP.y0 - k * MP.ch, 'lm');
      for (let k = 1; k <= 3; k++) s += K.t(mpX(k), MP.y0 + 14, k, 's tm') + K.t(MP.x0 - 8, mpY(k) + 4, k, 's tm', 'end');
      return s + K.t(mpX(2), MP.y0 + 28, 'clases de partícula', 's tm') + K.t(12, mpY(2) - 3, 'clases', 's tm', 'start') + K.t(12, mpY(2) + 11, 'de átomo', 's tm', 'start');
    },
    aviso: () => 'Son dos cuentas distintas: las clases de partícula son las formas (fórmulas) diferentes; las de átomo, los símbolos diferentes. Nada se cuenta dos veces.',
    bien: (v, p) => p.cajas.map((c, i) => `${'AB'[i]}: ${cuenta(c)[0]} de partícula y ${cuenta(c)[1]} de átomo, ${clase(cuenta(c))}`).join('. ') + '.',
  });

  // Dos cajas con los mismos átomos: en A van unidos en un compuesto; en B forman una mezcla de dos elementos.
  const gasto = (v, p, e) => [v.a * de(p.A, e), v.h * de(p.B[0], e) + v.o * de(p.B[1], e)];
  XG.tacto('particulas-dos-cajas', {
    guia: GUIA('Arma las partículas de cada caja con sus controles: las dos gastan los mismos átomos.'),
    pie: 'Elige cuántas partículas de cada clase van en cada caja.', alto: () => 240,
    ini: () => ({ a: 0, h: 0, o: 0 }),
    asas: p => [riel('a', 0, p.max, 1, 50, 102, 156), riel('h', 0, p.max, 1, 214, 96, 156), riel('o', 0, p.max, 1, 214, 96, 192)],
    ok: (v, p) => p.hay.every(([e, k]) => gasto(v, p, e).every(g => g === k)),
    sol(p) { return bruto(['a', 'h', 'o'], p.max, v => this.ok(v, p)); },
    texto(p) { const s = this.sol(p); return `A: ${s.a} de ${fx(p.A)}; B: ${s.h} de ${fx(p.B[0])} y ${s.o} de ${fx(p.B[1])}`; },
    dib(v, K, p, f) {
      const a = R(v.a), h = R(v.h), o = R(v.o);
      let s = K.t(88, 13, 'A: un compuesto', 's tm') + caja(K, 10, 18, 156, 88, [[p.A, a]], 6) + K.t(252, 13, 'B: mezcla de elementos', 's tm') + caja(K, 174, 18, 156, 88, [[p.B[0], h], [p.B[1], o]], 6);
      [0, 1].forEach(i => {
        const x = 10 + i * 164, q = p.hay.map(([e, k]) => [e, k - R(gasto(v, p, e)[i])]), falta = q.some(r => r[1] < 0);
        s += K.t(x + 2, 124, falta ? 'faltan átomos' : 'sueltos:', `s ${falta ? 'tf' : 'tm'}`, 'start');
        let j = 0;
        if (!falta) q.forEach(([e, k]) => { for (let u = 0; u < k; u++) s += K.c(x + 54 + (j++) * 7.5, 120, 3.2, COL[e]); });
        s += K.f(f, K.t(x + 78, 226, p.hay.map(([e, k]) => `${R(gasto(v, p, e)[i])} de ${k} ${e}`).join(' · '), `s ${q.every(r => r[1] === 0) ? 'to' : 'tf'}`));
      });
      return s + K.t(14, 160, fx(p.A), 's tm', 'start') + via(K, 50, 102, 156, p.max) + K.t(160, 160, a, 's ta', 'start')
        + K.t(180, 160, fx(p.B[0]), 's tm', 'start') + via(K, 214, 96, 156, p.max) + K.t(318, 160, h, 's ta', 'start')
        + K.t(180, 196, fx(p.B[1]), 's tm', 'start') + via(K, 214, 96, 192, p.max) + K.t(318, 196, o, 's ta', 'start');
    },
    aviso: (v, p) => `En alguna caja sobran o faltan átomos: cada una debe gastar justo ${lista(p.hay.map(([e, k]) => `${k} de ${e}`))}.`,
    bien: (v, p) => `Los mismos átomos: en A van unidos en ${v.a} moléculas de ${fx(p.A)}, una sola sustancia; en B, ${v.h} de ${fx(p.B[0])} y ${v.o} de ${fx(p.B[1])} sin unirse, una mezcla.`,
  });

  // La cadena para separar: agua salada con arena y limadura de hierro. Se elige una herramienta para cada paso y se lanza:
  // cada paso aparta algo en un frasco. Se logra si en cada frasco queda una sola sustancia.
  const HER = ['nada', 'imán', 'filtro', 'calor'], PASOS = ['s0', 's1', 's2'];
  const separa = v => {
    let hay = ['hierro', 'arena', 'sal'], agua = true;
    return PASOS.map(k => {
      const h = R(v[k]);
      let sale = [];
      if (h === 1) sale = hay.filter(c => c === 'hierro');
      else if (h === 2 && agua) sale = hay.filter(c => c !== 'sal');
      else if (h === 3 && agua) { sale = hay.slice(); agua = false; }
      hay = hay.filter(c => !sale.includes(c));
      return sale;
    });
  };
  XG.ensayo('particulas-cadena-separa', {
    guia: GUIA('Elige la herramienta de cada paso y toca ▶: mira qué queda en cada frasco.'),
    pie: 'Elige la herramienta de cada paso y lanza.', alto: () => 256, ms: 2400,
    lanza: () => [314, 236],
    ini: () => ({ s0: 0, s1: 0, s2: 0 }),
    asas: () => PASOS.map((k, i) => riel(k, 0, 3, 1, 110, 180, 134 + i * 34)),
    logra: v => separa(v).every(f => f.length === 1),
    resultado: v => separa(v).map((f, i) => `Frasco ${i + 1}: ${f.length ? lista(f) : 'vacío'}.`).join(' '),
    sol: () => ({ s0: 1, s1: 2, s2: 3 }),
    texto: () => 'imán, después filtro y al final calor',
    aviso: () => 'En algún frasco quedaron dos cosas juntas o no quedó nada. Piensa qué aparta cada herramienta y qué deja pasar: lo disuelto cruza el filtro.',
    bien: () => 'El imán saca el hierro; el filtro detiene la arena y deja pasar el agua con la sal disuelta; al evaporar el agua queda la sal.',
    dib(v, K, p, t, mem) {
      const fr = separa(v);
      let s = K.r(14, 22, 62, 70, 'fc', 6) + K.r(16, 44, 58, 46, 'ag', 4) + K.t(45, 16, 'la mezcla', 's tm')
        + K.t(45, 58, 'agua + sal', 's') + K.t(45, 72, 'arena', 's') + K.t(45, 86, 'hierro', 's');
      fr.forEach((f, i) => {
        const x = 132 + i * 72, ve = t > 0 && t >= (i + 1) / 3 - 0.02;
        s += K.r(x - 30, 30, 60, 62, ve ? (f.length === 1 ? 'bien' : 'mal') : 'fc', 6) + K.t(x, 22, `frasco ${i + 1}`, 's tm');
        if (ve) (f.length ? f : ['vacío']).forEach((c, j) => { s += K.t(x, 52 + j * 14 + (3 - Math.max(1, f.length)) * 7, c, 's'); });
        else s += K.t(x, 66, '?', 'b tm');
      });
      HER.forEach((h, j) => { s += K.t(110 + j * 60, 112, h, 's tm'); });
      PASOS.forEach((k, i) => { const y = 134 + i * 34; s += K.t(14, y + 4, `paso ${i + 1}`, 's tm', 'start') + via(K, 110, 180, y, 3) + K.t(60, y + 4, HER[R(v[k])] || '', 's ta', 'start'); });
      (mem.rastros || []).forEach((r, j) => { s += K.t(14, 232 + j * 14, `antes: ${PASOS.map(k => HER[R(r.v[k])]).join(', ')}`, 's tm rastro', 'start'); });
      return s;
    },
  });

  // La balanza y la sal: se predice lo que marca la balanza con la sal ya disuelta y lo que queda al evaporar toda el agua.
  // Mientras no se acierta, la balanza solo dice si marcó más o menos de lo predicho.
  const BS = { x0: 118, w: 140 };
  const bsReal = p => ({ m1: p.agua + p.sal, m2: p.sal });
  const bsDice = (x, real) => (x === real ? `${real} g` : real > x ? 'marca más' : 'marca menos');
  XG.ensayo('particulas-balanza-salmuera', {
    guia: GUIA('Pon en los dos controles lo que crees que marcará la balanza y toca ▶.'),
    pie: 'Predice las dos lecturas de la balanza y lanza.', alto: () => 256, ms: 2800,
    lanza: () => [304, 150],
    ini: p => ({ m1: p.r1[0], m2: p.r2[0] }),
    asas: p => [riel('m1', p.r1[0], p.r1[1], p.paso, BS.x0, BS.w, 184), riel('m2', p.r2[0], p.r2[1], p.paso, BS.x0, BS.w, 222)],
    logra: (v, p) => v.m1 === p.agua + p.sal && v.m2 === p.sal,
    resultado: (v, p) => { const r = bsReal(p), d = (x, y) => (x === y ? 'lo que dijiste' : y > x ? 'más de lo que dijiste' : 'menos de lo que dijiste'); return `Con la sal disuelta marcó ${d(v.m1, r.m1)}; ya seca, ${d(v.m2, r.m2)}.`; },
    sol: p => bsReal(p),
    texto: p => `${p.agua + p.sal} g con la sal disuelta y ${p.sal} g al secarse`,
    aviso: () => 'Al disolverse, la sal no desaparece: sus partículas siguen en el vaso y pesan. Y cuando el agua se va, se queda todo lo que no es agua.',
    bien: (v, p) => `Disuelta: ${p.agua} + ${p.sal} = ${p.agua + p.sal} g, porque la sal sigue ahí aunque no se vea. Al evaporarse el agua quedan los ${p.sal} g de sal.`,
    lee: (v, p) => `$${p.agua} + ${p.sal} = ${p.agua + p.sal} \\text{ g}$`,
    dib(v, K, p, t, mem) {
      const r = bsReal(p), d = Math.min(1, t * 2), e = Math.max(0, t * 2 - 1), nivel = 70 * (1 - e);
      let s = K.r(60, 34, 80, 90, 'fc', 5) + K.r(62, 122 - nivel, 76, nivel, 'ag', 3) + K.r(48, 126, 104, 10, 'fz', 4) + K.t(100, 28, `agua: ${p.agua} g`, 's tm');
      for (let i = 0; i < 12; i++) {
        const gx = 70 + (i * 37 % 60), gy = t > 0 ? (e > 0 ? 118 - (i % 3) * 3 * e - (1 - e) * (i * 23 % 50) : 60 + (i * 23 % 50) * d + (1 - d) * (i % 3) * 4) : 0;
        s += t > 0 ? `<g opacity="${K.n(e > 0 ? 0.25 + 0.75 * e : 1 - d * 0.75)}">${K.r(gx, gy, 4, 4, 'fk', 1)}</g>` : K.r(170 + (i % 4) * 6, 108 - Math.floor(i / 4) * 6, 4, 4, 'fk', 1);
      }
      if (t === 0) s += K.l(162, 122, 198, 122, 'lm gr') + K.t(180, 140, `sal: ${p.sal} g`, 's tm');
      if (e > 0 && e < 1) s += K.p([[92, 150], [100, 138], [108, 150]], 'fF');
      [['con la sal disuelta', 'm1', d >= 1], ['ya seca', 'm2', e >= 1]].forEach(([et, k, ve], i) => {
        const y = 40 + i * 50, ok = R(v[k]) === r[k];
        s += K.t(262, y - 6, et, 's tm') + K.r(214, y, 96, 26, ve && t > 0 ? (ok ? 'bien' : 'mal') : 'fc', 5) + K.t(262, y + 18, ve && t > 0 ? bsDice(R(v[k]), r[k]) : '— g', 's');
      });
      [['disuelta marcará', 'm1', p.r1], ['seca quedará', 'm2', p.r2]].forEach(([et, k, rg], i) => {
        const y = 184 + i * 38, X = x => BS.x0 + (x - rg[0]) / (rg[1] - rg[0]) * BS.w;
        s += K.t(14, y + 4, et, 's tm', 'start') + via(K, BS.x0, BS.w, y, 10) + K.t(BS.x0, y - 12, `${rg[0]}`, 's tm') + K.t(BS.x0 + BS.w, y - 12, `${rg[1]}`, 's tm') + K.t(BS.x0 + BS.w + 18, y + 4, `${R(v[k])} g`, 's ta', 'start');
        (mem.rastros || []).forEach(q => { if (q.v[k] !== r[k]) s += K.l(X(q.v[k]), y - 9, X(q.v[k]), y + 9, 'lm d rastro') + K.t(X(q.v[k]) + (r[k] > q.v[k] ? 9 : -9), y - 8, r[k] > q.v[k] ? '▸' : '◂', 's tm rastro'); });
      });
      return s;
    },
  });

  columnas('particulas-repara-frasco', {
    frasco: true, guia: 'El frasco debe tener un compuesto puro: corrige las partículas que no son de esa sustancia.', pie: 'Corrige las partículas que no pertenecen al compuesto.',
    toco: 'Cambiaste una partícula que ya era del compuesto: en un compuesto puro todas son iguales a esa.',
    falta: 'Todavía hay una partícula distinta: en un compuesto puro todas las partículas unen los mismos átomos, en la misma proporción.',
    bien: p => `En un compuesto puro todas las partículas son iguales: cada una une ${lista(p.mols[0].f.map(([e, k]) => `${k} de ${e}`))}. Con otra proporción ya es otra sustancia.`,
  });

  // Lleva la muestra al separador (en movimiento): se arrastra el plato hasta una herramienta y, al soltarlo, se ve si separa.
  const LS = { x: i => 50 + i * 76, y: 150, n: ['', 'colador', 'imán', 'mechero'] };
  const LSF = ['', 'Por el colador pasan las dos cosas o no pasa ninguna: sus pedazos no se distinguen por el tamaño.', 'El imán no atrae ninguna de las dos cosas: aquí no hay hierro que sacar.', 'Calentar sirve cuando hay agua que evaporar y algo disuelto que se queda: aquí no aparta nada.'];
  XG.suelta('particulas-lleva-separador', {
    guia: GUIA('Arrastra el plato con la mezcla hasta la herramienta que la separa y suéltalo.'),
    pie: 'Arrastra el plato hasta una herramienta y suelta.', alto: 216, ms: 1500,
    asa: () => ({ min: 0, max: 3, paso: 1, ini: 0, cara: XG.asa.h, en: x => [LS.x(x), LS.y], de: px => (px - 50) / 76 }),
    meta: t => t.r,
    falla: (t, x) => LSF[x] || LSF[1],
    cuenta: t => `${t.a} y ${t.b}: ${LS.n[t.r]}. ${t.por}`,
    dib(t, x, K, p, f) {
      const ok = x === t.r, px = LS.x(x), pila = (cx, cy, cls, n) => Array.from({ length: n }, (_, i) => K.c(cx - 10 + (i * 7) % 22, cy - (i % 3) * 5, 2.6, cls)).join('');
      let s = K.r(40, 12, 260, 62, 'fc', 8) + K.l(20, 172, 320, 172, 'lm gr');
      if (f > 0 && ok) s += K.f(f, K.t(110, 32, t.a, 's') + pila(110, 60, 'fG', 8) + K.t(230, 32, t.b, 's') + pila(230, 60, 'fA', 8));
      else s += K.t(170, 32, f >= 1 ? 'siguen revueltos' : `${t.a} + ${t.b}`, f >= 1 ? 's tf' : 's') + pila(160, 60, 'fG', 6) + pila(172, 62, 'fA', 6);
      s += K.arc(LS.x(1), 112, 15, 180, 360, 'lm d') + K.l(LS.x(1) - 15, 112, LS.x(1) + 26, 112, 'lm gr')
        + K.arc(LS.x(2), 116, 11, 0, 180, 'lf gr') + K.l(LS.x(2) - 11, 116, LS.x(2) - 11, 128, 'lf gr') + K.l(LS.x(2) + 11, 116, LS.x(2) + 11, 128, 'lf gr')
        + K.r(LS.x(3) - 9, 118, 18, 12, 'fz', 3) + K.p([[LS.x(3) - 6, 118], [LS.x(3), 102], [LS.x(3) + 6, 118]], 'fF');
      for (let i = 1; i <= 3; i++) s += K.t(LS.x(i), 192, LS.n[i], `s ${f > 0 && i === x ? 'ta' : 'tm'}`);
      return s + K.t(LS.x(0), 192, 'la mezcla', 's tm') + K.r(px - 18, LS.y - 4, 36, 8, 'fz', 4) + (f > 0 && ok ? '' : pila(px - 2, LS.y - 6, 'fG', 4) + pila(px + 6, LS.y - 5, 'fA', 4));
    },
  });

  // ══ icf-cn-particulas-3 · Calor y temperatura en las partículas ══

  // Lee la agitación (escena viva): tres vasos sin etiqueta; sus partículas se agitan según su temperatura. Se pone cada termómetro.
  const VX = [60, 170, 280];
  XG.tacto('particulas-lee-agitacion', {
    guia: GUIA('Mira cómo se agitan las partículas de cada vaso y sube su termómetro hasta su temperatura.'),
    pie: 'Sube cada termómetro hasta la temperatura de su vaso.', alto: () => 250, vive: true,
    ini: p => Object.fromEntries(p.t.map((_, i) => [`k${i}`, 0])),
    asas: p => p.t.map((_, i) => rielV(`k${i}`, 0, p.max, 5, VX[i], 236, 110)),
    ok: (v, p) => p.t.every((x, i) => v[`k${i}`] === x),
    sol: p => Object.fromEntries(p.t.map((x, i) => [`k${i}`, x])),
    texto: p => p.t.map((x, i) => `${'ABC'[i]}: ${x} °C`).join(', '),
    dib(v, K, p, f, mem) {
      let s = '';
      p.t.forEach((T, i) => {
        const x = VX[i], val = R(v[`k${i}`]), yv = 236 - v[`k${i}`] / p.max * 110;
        s += K.t(x, 12, `vaso ${'ABC'[i]}`, 's tm') + K.r(x - 38, 16, 76, 84, 'fc', 6) + K.r(x - 36, 30, 72, 68, 'ag', 4) + agita(K, x - 36, 30, 72, 68, 9, T, mem.reloj || 0, i * 3)
          + viaV(K, x, 236, 110, 4) + K.t(x + 20, yv + 4, `${val} °C`, 's ta', 'start') + K.f(f, K.t(x, 116, `${T} °C`, `s ${val === T ? 'to' : 'tf'}`));
        for (let q = 0; q <= 4; q++) s += K.t(x - 10, 240 - q * 27.5, q * p.max / 4, 's tm', 'end');
      });
      return s;
    },
    aviso: () => 'Más agitación quiere decir más temperatura: el vaso cuyas partículas se mueven más lleva la temperatura más alta.',
    bien: (v, p) => { const o = p.t.map((x, i) => [x, 'ABC'[i]]).sort((a, b) => b[0] - a[0]); return `El vaso ${o[0][1]} es el que más se agita: ${o[0][0]} °C. Le sigue ${o[1][1]}, con ${o[1][0]} °C, y el más quieto es ${o[2][1]}, con ${o[2][0]} °C.`; },
  });

  // Predice el contacto: dos cuerpos iguales se tocan. Se predice hacia dónde va el calor y qué le pasa a la temperatura de cada uno.
  const PC = { dice: ['baja', 'sigue igual', 'sube'], fl: ['hacia la izquierda', 'no pasa', 'hacia la derecha'] };
  const pcSol = p => { const d = Math.sign(p.a.t - p.b.t); return { d, a: -d, b: d }; };
  const pcN = (v, p) => { const s = pcSol(p); return ['d', 'a', 'b'].filter(k => R(v[k]) === s[k]).length; };
  XG.ensayo('particulas-predice-contacto', {
    guia: GUIA('Pon la flecha del calor y di si cada cuerpo sube, baja o sigue igual. Después toca ▶.'),
    pie: 'Predice el paso de calor y lanza.', alto: () => 236, ms: 2400, intentos: 2, vive: true,
    lanza: () => [304, 198],
    ini: () => ({ d: 0, a: 0, b: 0 }),
    asas: () => [riel('d', -1, 1, 1, 140, 60, 142), rielV('a', -1, 1, 1, 34, 88, 44), rielV('b', -1, 1, 1, 306, 88, 44)],
    logra: (v, p) => { const s = pcSol(p); return v.d === s.d && v.a === s.a && v.b === s.b; },
    resultado: (v, p) => { const m = (p.a.t + p.b.t) / 2, c = p.a.t > p.b.t ? [p.a, p.b] : [p.b, p.a]; return pcN(v, p) === 3 ? `El calor pasó de ${c[0].et} a ${c[1].et}: las dos quedaron a ${m} °C.` : `Acertaste ${pcN(v, p)} de 3 predicciones: revisa de cuál sale el calor.`; },
    sol: p => pcSol(p),
    texto: p => { const s = pcSol(p); return `el calor va ${PC.fl[s.d + 1]}; ${p.a.et} ${PC.dice[s.a + 1]} y ${p.b.et} ${PC.dice[s.b + 1]}`; },
    aviso: () => 'El calor sale siempre del cuerpo con más temperatura. El que entrega calor baja; el que lo recibe sube.',
    bien: (v, p) => { const m = (p.a.t + p.b.t) / 2, c = p.a.t > p.b.t ? [p.a, p.b] : [p.b, p.a]; return `El calor sale de ${c[0].et} (${c[0].t} °C) hacia ${c[1].et} (${c[1].t} °C): una baja y la otra sube, hasta quedar las dos en ${m} °C.`; },
    dib(v, K, p, t, mem) {
      const m = (p.a.t + p.b.t) / 2, d = R(v.d), s0 = pcSol(p), n = pcN(v, p), tt = n === 3 ? t : 0, Ta = p.a.t + (m - p.a.t) * tt, Tb = p.b.t + (m - p.b.t) * tt;
      let s = K.r(62, 30, 108, 74, 'fc', 4) + K.r(170, 30, 108, 74, 'fc', 4) + agita(K, 62, 52, 108, 36, 7, Ta, mem.reloj || 0, 1) + agita(K, 170, 52, 108, 36, 7, Tb, mem.reloj || 0, 5)
        + K.t(116, 48, `${R(Ta)} °C`, '') + K.t(224, 48, `${R(Tb)} °C`, '') + K.t(116, 118, p.a.et, 's tm') + K.t(224, 118, p.b.et, 's tm')
        + (d ? K.ar(170 - 24 * d, 18, 170 + 24 * d, 18, 'lf gr') : K.t(170, 22, 'no pasa calor', 's tm'))
        + via(K, 140, 60, 142, 2) + K.t(170, 168, 'la flecha del calor', 's tm');
      [[34, 'a'], [306, 'b']].forEach(([x, k]) => {
        s += viaV(K, x, 88, 44, 2) + K.t(x, 30, 'sube', 's tm') + K.t(x, 112, 'baja', 's tm');
        if (t >= 1 && n === 3) s += marca(K, x, 134, true);
      });
      if (t >= 1) s += n === 3 ? marca(K, 218, 146, true) : K.t(170, 188, `acertaste ${n} de 3 predicciones`, 's tf');
      (mem.rastros || []).forEach((r, j) => { s += K.t(14, 212 + j * 14, `antes: calor ${PC.fl[R(r.v.d) + 1]}`, 's tm rastro', 'start'); });
      return s;
    },
  });

  // Calienta la olla: se mezcla agua de la llave con una cantidad igual de agua caliente. Se elige la temperatura de la olla
  // para que la mezcla quede justo en la que se quiere; cada intento muestra en qué quedó.
  const mezcla = (p, o) => (p.fria + o) / 2;
  XG.ensayo('particulas-calienta-olla', {
    guia: GUIA('Elige la temperatura de la olla y toca ▶: las dos aguas se juntan.'),
    pie: 'Elige la temperatura de la olla y lanza la mezcla.', alto: () => 232, ms: 2200,
    lanza: () => [282, 196],
    ini: p => ({ o: p.min }),
    asas: p => [rielV('o', p.min, p.max, p.paso, 200, 150, 120)],
    logra: (v, p) => mezcla(p, v.o) === p.meta,
    resultado: (v, p) => `Con la olla a ${v.o} °C la mezcla quedó a ${mezcla(p, v.o)} °C${mezcla(p, v.o) === p.meta ? '.' : mezcla(p, v.o) > p.meta ? ': muy caliente.' : ': todavía fría.'}`,
    sol: p => ({ o: 2 * p.meta - p.fria }),
    texto: p => `la olla a ${2 * p.meta - p.fria} °C`,
    aviso: () => 'Con cantidades iguales la mezcla queda en la mitad: la olla debe estar tan por encima de lo que quieres como el agua de la llave está por debajo.',
    bien: (v, p) => `De ${p.fria} a ${p.meta} hay ${p.meta - p.fria} grados: la olla debe estar otros ${p.meta - p.fria} por encima, a ${v.o} °C. (${p.fria} + ${v.o}) ÷ 2 = ${p.meta}.`,
    lee: (v, p) => `$(${p.fria} + ${v.o}) \\div 2 = ${mezcla(p, v.o)}$`,
    dib(v, K, p, t, mem) {
      const o = R(v.o), mix = mezcla(p, o), yv = 150 - (v.o - p.min) / (p.max - p.min) * 120;
      let s = K.r(20, 56, 56, 66 * (1 - t * 0.9) + 4, 'fa', 5) + K.t(48, 46, `${p.fria} °C`, 's') + K.t(48, 140, 'de la llave', 's tm')
        + K.r(104, 62, 70, 60 * (1 - t * 0.9) + 4, 'ff', 5) + K.t(139, 52, `${o} °C`, 's ta') + K.t(139, 140, 'la olla', 's tm') + K.r(96, 124, 86, 5, 'fz', 2)
        + viaV(K, 200, 150, 120, 6) + K.t(212, 154, p.min, 's tm', 'start') + K.t(212, 34, p.max, 's tm', 'start')
        + K.r(240, 70, 84, 56, 'fc', 6) + K.r(242, 124 - 50 * t, 80, 50 * t, 'fg', 4) + K.t(282, 142, `quieres ${p.meta} °C`, 's tm');
      if (t > 0.6) s += K.t(282, 60, `${mix} °C`, `b ${t >= 1 ? (mix === p.meta ? 'to' : 'tf') : ''}`);
      (mem.rastros || []).forEach((r, j) => { s += K.t(14, 178 + j * 14, `olla a ${r.v.o} °C: mezcla a ${mezcla(p, r.v.o)} °C`, 's tm rastro', 'start'); });
      return s + K.l(192, yv, 208, yv, 'la gr');
    },
  });

  // Misma temperatura, distinta energía: el tanque B debe quedar a la misma temperatura que A y guardar varias veces su energía.
  // Se arrastra el nivel del agua de B y su temperatura; al comprobar salen las barras de energía guardada.
  XG.tacto('particulas-misma-temperatura', {
    guia: GUIA('Arrastra el nivel del agua del tanque B y su temperatura hasta lograr lo pedido.'),
    pie: 'Mueve el nivel del agua de B y su temperatura.', alto: () => 246, vive: true,
    ini: p => ({ n: 1, T: p.tmin }),
    asas: p => [rielV('n', 1, p.nmax, 1, 255, 118, (p.nmax - 1) * 12), riel('T', p.tmin, p.tmax, 5, 196, 120, 162)],
    ok: (v, p) => v.T === p.ta && v.n === p.veces * p.na,
    sol: p => ({ n: p.veces * p.na, T: p.ta }),
    texto: p => `${p.veces * p.na} vasos a ${p.ta} °C`,
    dib(v, K, p, f, mem) {
      const n = R(v.n), T = R(v.T), tanque = (x, k, kk, t, sem) => K.r(x, 30, 130, 102, 'fc', 5) + K.r(x + 2, 130 - kk * 12, 126, kk * 12, 'ag', 3) + agita(K, x + 2, 130 - kk * 12, 126, kk * 12, k * 3, t, mem.reloj || 0, sem);
      let s = K.t(85, 22, `A: ${p.na} vasos a ${p.ta} °C`, 's') + tanque(20, p.na, p.na, p.ta, 2) + K.t(255, 22, `B: ${n} vasos a ${T} °C`, 's ta') + tanque(190, n, v.n, v.T, 7)
        + via(K, 196, 120, 162, (p.tmax - p.tmin) / 10) + K.t(255, 186, 'temperatura de B', 's tm');
      s += K.f(f, K.t(14, 204, 'energía guardada', 's tm', 'start') + K.t(24, 220, 'A', 's tm', 'start') + K.r(40, 210, p.na * 10, 11, 'fa', 2) + K.t(24, 238, 'B', 's tm', 'start')
        + (T === p.ta ? K.r(40, 228, n * 10, 11, n === p.veces * p.na ? 'bien' : 'mal', 2) : K.t(40, 238, 'otra temperatura: otra agitación', 's tf', 'start')));
      return s;
    },
    aviso: (v, p) => (v.T !== p.ta ? 'Cambiaste la temperatura: así cambia la agitación de cada partícula, y se pedía la misma que en A.' : 'A igual temperatura, la energía guardada depende de cuántas partículas hay: compara la cantidad de agua de los dos tanques.'),
    bien: (v, p) => `Misma temperatura (${p.ta} °C): igual agitación. Con ${v.n} vasos hay ${p.veces} veces las partículas de A y, por eso, ${p.veces} veces la energía guardada.`,
  });

  // Las curvas del encuentro: una gráfica de temperatura contra tiempo. Se arrastra dónde termina cada curva cuando un cuerpo
  // pequeño y caliente cae en uno enorme y frío.
  const CR = { x0: 50, x1: 280, y0: 206, h: 170 };
  const crY = (p, x) => CR.y0 - x / p.max * CR.h;
  const crCurva = (p, a, b) => Array.from({ length: 24 }, (_, i) => { const u = i / 23; return [CR.x0 + u * (CR.x1 - CR.x0), crY(p, b + (a - b) * Math.exp(-4.5 * u))]; });
  XG.tacto('particulas-curvas-rio', {
    guia: GUIA('Arrastra el final de cada curva hasta la temperatura en que termina después de un buen rato.'),
    pie: 'Arrastra el final de las dos curvas.', alto: () => 236,
    ini: p => ({ j: p.a.t, r: p.b.t }),
    asas: p => [rielV('j', 0, p.max, p.paso, 298, CR.y0, CR.h), rielV('r', 0, p.max, p.paso, 322, CR.y0, CR.h)],
    ok: (v, p) => v.j === p.b.t && v.r === p.b.t,
    sol: p => ({ j: p.b.t, r: p.b.t }),
    texto: p => `las dos terminan cerca de ${p.b.t} °C`,
    dib(v, K, p, f) {
      let s = K.l(CR.x0, 28, CR.x0, CR.y0, 'lm') + K.l(CR.x0, CR.y0, 290, CR.y0, 'lm') + K.t(170, 226, 'tiempo', 's tm') + K.t(CR.x0, 20, '°C', 's tm');
      for (let q = 0; q <= p.max; q += 20) s += K.l(CR.x0 - 4, crY(p, q), CR.x0, crY(p, q), 'lm') + K.t(CR.x0 - 7, crY(p, q) + 4, q, 's tm', 'end');
      s += K.f(f, K.pl(crCurva(p, p.a.t, p.b.t), 'lo d') + K.l(CR.x0, crY(p, p.b.t), CR.x1, crY(p, p.b.t), 'lo d'));
      return s + K.pl(crCurva(p, p.a.t, v.j), 'lf gr') + K.pl(crCurva(p, p.b.t, v.r), 'la gr') + K.l(CR.x1, crY(p, v.j), 298, crY(p, v.j), 'lf d') + K.l(CR.x1, crY(p, v.r), 322, crY(p, v.r), 'la d')
        + K.t(58, crY(p, p.a.t) - 7, p.a.et, 's tf', 'start') + K.t(58, crY(p, p.b.t) + 16, p.b.et, 's ta', 'start');
    },
    aviso: (v, p) => (v.j !== v.r ? 'Mientras haya diferencia de temperatura, el calor sigue pasando: al final las dos curvas tienen que encontrarse.' : `El punto medio solo sale con cantidades iguales, y aquí una es enorme: piensa cuánto cambia ${p.b.et} con el calor que recibe.`),
    bien: (v, p) => `${p.a.et[0].toUpperCase() + p.a.et.slice(1)} entrega calor y baja; ${p.b.et} es tan grande que casi no cambia: las dos curvas terminan cerca de ${p.b.t} °C.`,
  });

  // La cadena de contactos: cuatro cuerpos en fila. En cada unión se pone la flecha del calor, o se deja en el centro si no pasa.
  const CC = { jx: i => 87 + i * 80 };
  XG.tacto('particulas-cadena-calor', {
    guia: GUIA('En cada unión, corre la flecha hacia donde pasa el calor; déjala en el centro si no pasa.'),
    pie: 'Pon la flecha del calor en cada unión.', alto: () => 200,
    ini: p => Object.fromEntries(p.c.slice(1).map((_, i) => [`d${i}`, 0])),
    asas: p => p.c.slice(1).map((_, i) => riel(`d${i}`, -1, 1, 1, CC.jx(i) - 20, 40, 132)),
    ok: (v, p) => p.c.slice(1).every((c, i) => v[`d${i}`] === Math.sign(p.c[i].t - c.t)),
    sol: p => Object.fromEntries(p.c.slice(1).map((c, i) => [`d${i}`, Math.sign(p.c[i].t - c.t)])),
    texto: p => p.c.slice(1).map((c, i) => { const d = Math.sign(p.c[i].t - c.t); return d ? `de ${d > 0 ? p.c[i].et : c.et} a ${d > 0 ? c.et : p.c[i].et}` : `entre ${p.c[i].et} y ${c.et} no pasa`; }).join('; '),
    dib(v, K, p, f) {
      let s = K.t(170, 164, 'en el centro: no pasa calor', 's tm');
      p.c.forEach((c, i) => { const x = 12 + i * 80; s += K.r(x, 46, 70, 56, 'fc', 6) + K.t(x + 35, 70, c.et, 's') + K.t(x + 35, 90, `${c.t} °C`, ''); });
      p.c.slice(1).forEach((c, i) => {
        const x = CC.jx(i), d = R(v[`d${i}`]);
        s += (d ? K.ar(x - 17 * d, 28, x + 17 * d, 28, 'lf gr') : K.t(x, 32, '·', 'b tm')) + via(K, x - 20, 40, 132, 2) + K.f(f, marca(K, x, 188, d === Math.sign(p.c[i].t - c.t)));
      });
      return s;
    },
    aviso: () => 'Mira cada pareja que se toca por separado: el calor sale de la que tiene más temperatura, y si están iguales no pasa.',
    bien: (v, p) => `${p.c.slice(1).map((c, i) => { const d = Math.sign(p.c[i].t - c.t); return d ? `de ${d > 0 ? p.c[i].et : c.et} a ${d > 0 ? c.et : p.c[i].et}` : `entre ${p.c[i].et} y ${c.et} no pasa`; }).join('; ')}. El calor nunca sale del más frío.`,
  });

  // Junta los vasos (en movimiento): dos vasos iguales se vacían en una jarra. Se arrastra el termómetro a la temperatura final
  // y, al soltar, las aguas se juntan.
  const JV = { x: 252, y: x => 204 - x * 1.6 };
  XG.suelta('particulas-junta-vasos', {
    guia: GUIA('Arrastra el termómetro hasta donde quedará la mezcla y suelta: los vasos se juntan.'),
    pie: 'Arrastra el termómetro y suelta.', alto: 230, ms: 1700,
    asa: () => ({ min: 0, max: 100, paso: 5, ini: 0, cara: XG.asa.v, en: x => [JV.x, JV.y(x)], de: (px, py) => (204 - py) / 1.6 }),
    meta: t => (t.a + t.b) / 2,
    falla: (t, x) => (x === t.a + t.b ? 'Las temperaturas no se suman: juntar dos aguas no las pone más calientes que la más caliente.'
      : x >= Math.max(t.a, t.b) || x <= Math.min(t.a, t.b) ? 'La mezcla no puede quedar más caliente que el vaso caliente ni más fría que el frío: uno baja y el otro sube.'
        : 'Son cantidades iguales: lo que baja el vaso caliente es lo mismo que sube el frío.'),
    cuenta: t => `$(${t.a} + ${t.b}) \\div 2 = ${(t.a + t.b) / 2}$ °C`,
    dib(t, x, K, p, f) {
      const m = (t.a + t.b) / 2;
      let s = K.r(16, 28, 62, 66, 'fc', 5) + K.r(18, 30 + 62 * f, 58, 62 * (1 - f), 'fa', 3) + K.t(47, 20, `${t.a} °C`, 's')
        + K.r(16, 128, 62, 66, 'fc', 5) + K.r(18, 130 + 62 * f, 58, 62 * (1 - f), 'ff', 3) + K.t(47, 120, `${t.b} °C`, 's')
        + K.r(110, 50, 96, 130, 'fc', 6) + K.r(112, 178 - 120 * f, 92, 120 * f, 'fg', 4) + agita(K, 112, 178 - 120 * f, 92, 120 * f, f > 0 ? 10 : 0, m, f * 6, 4)
        + viaV(K, JV.x, 204, 160, 10) + K.t(JV.x, 30, `${x} °C`, 'b ta');
      for (let q = 0; q <= 100; q += 20) s += K.t(JV.x + 14, JV.y(q) + 4, q, 's tm', 'start');
      if (f >= 1) s += K.l(JV.x - 14, JV.y(m), JV.x + 14, JV.y(m), 'lo gr') + K.t(158, 42, `quedó a ${m} °C`, `s ${x === m ? 'to' : 'tf'}`);
      return s + (f > 0 ? K.l(JV.x - 10, JV.y(x), JV.x + 10, JV.y(x), 'la gr') : '');
    },
  });

  return { fx, mol, separa };
})();
