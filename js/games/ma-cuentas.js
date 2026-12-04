// Preicfes · Matemáticas · mundo icf-ma-cuentas: juegos dinámicos de sus lecciones (spec 2026-12-03-ma-hilo). Va después de
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
// Tres ambientes: el mercado de las cajas (valor posicional), el taller de cuentas por partes (operar) y la relojería de
// engranajes (múltiplos, divisores y primos). En ninguno la escena dice la respuesta mientras se arma: se ve al lanzar o al
// comprobar. Lo que se logra es una propiedad (el número quedó bien escrito, la máquina no se trabó, las marcas coinciden).
const MCU = (() => {
  const R = Math.round;
  const mil = x => String(R(x)).replace(/\B(?=(\d{3})+$)/g, ' ');   // 4 350 (espacio que no se parte)
  const V = s => (s && typeof s.v === 'object' && s.v ? s.v : s);   // las pruebas pasan el estado; la escena, los valores
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const mcm = (a, b) => a / mcd(a, b) * b;
  const divs = n => Array.from({ length: Math.max(0, R(n)) }, (_, i) => i + 1).filter(d => n % d === 0);
  const primo = n => n > 1 && divs(n).length === 2;
  const cif = (n, k) => Math.floor(n / 10 ** k) % 10;
  // XG.ensayo con los textos a salvo del estado o de los valores.
  const ensayo = (name, d) => XG.ensayo(name, { ...d, resultado: (v, p) => d.resultado(V(v), p), aviso: (v, p) => d.aviso(V(v), p),
    bien: (v, p) => d.bien(V(v), p), lee: (v, p) => (d.lee ? d.lee(V(v), p) : '') });
  // Un riel horizontal (palanca del tablero) con las huellas de los intentos anteriores.
  const riel = (K, y, x0, w, mn, mx, et, val, rastros, k) => {
    let s = K.t(14, y + 4, et, 's tm', 'start') + K.l(x0, y, x0 + w, y, 'lm gr');
    const n = mx - mn;
    if (n <= 24) for (let q = 0; q <= n; q++) s += K.l(x0 + q / n * w, y - 3, x0 + q / n * w, y + 3, 'lm');
    (rastros || []).forEach(r => { s += K.c(x0 + (r.v[k] - mn) / (mx - mn) * w, y, 5, 'fM rastro'); });
    return s + (val == null ? '' : K.t(x0 + w + 9, y + 4, val, 's ta', 'start'));
  };
  const enRiel = (x0, w, mn, mx) => ({ en: x => x0 + (x - mn) / (mx - mn) * w, de: px => mn + (px - x0) / w * (mx - mn) });

  // Piezas del mercado: placa de cien, barra de diez y cubito. `pila` los acomoda en una caja sin salirse.
  const placa = (K, x, y, s = 22) => K.r(x, y, s, s, 'fa', 2) + K.l(x + s / 2, y + 2, x + s / 2, y + s - 2, 'lr') + K.l(x + 2, y + s / 2, x + s - 2, y + s / 2, 'lr');
  const barra = (K, x, y, h = 30) => K.r(x, y, 4, h, 'fg', 1);
  const cubo = (K, x, y, s = 7) => K.r(x, y, s, s, 'ff', 1);
  function pila(K, tipo, n, x, y, w, h) {
    n = Math.max(0, R(n));
    const [pw, ph, gx, gy] = { p: [22, 22, 26, 26], b: [4, 30, 5.2, 34], c: [7, 7, 9, 9] }[tipo];
    const fila = Math.max(1, Math.floor((w + gx - pw) / gx)), filas = Math.max(1, Math.floor((h + gy - ph) / gy)), cabe = fila * filas;
    let s = '';
    for (let i = 0; i < Math.min(n, cabe); i++) {
      const px = x + (i % fila) * gx, py = y + Math.floor(i / fila) * gy;
      s += tipo === 'p' ? placa(K, px, py) : tipo === 'b' ? barra(K, px, py) : cubo(K, px, py);
    }
    if (n > cabe) s += K.t(x + w, y + h, `+${n - cabe}`, 's tf', 'end');
    return s;
  }
  // Las tres cajas del mercado (placas, barras, cubos) con lo que hay en cada una.
  const CAJAS = [[14, 'p', 'placas · 100'], [118, 'b', 'barras · 10'], [222, 'c', 'cubos · 1']];
  const cajas = (K, n, y = 28, h = 116, marca = []) => CAJAS.map(([x, t, et], i) => K.r(x, y, 104, h, marca[i] || 'fc', 8) + K.t(x + 52, y - 8, et, 's tm')
    + pila(K, t, n[i], x + 8, y + 8, 88, h - 30) + K.t(x + 52, y + h - 8, `× ${Math.max(0, R(n[i]))}`, 's')).join('');

  // ================================================================================================ 1 · valor posicional
  // 1 · La máquina de canjes (cadena): cuántos canjes de diez cubos por una barra y cuántos de diez barras por una placa. Los
  // primeros canjes suben barras, así que el segundo número depende del primero. Se logra si el número queda bien escrito
  // (ninguna caja pasa de 9) sin que la máquina se trabe.
  const canjea = (v, p, t = 1) => {
    let [c, d, u] = [p.c, p.d, p.u], jam = '';
    const a = R(v.a), b = R(v.b), k1 = t >= 0.5 ? a : Math.floor(a * t * 2 + 1e-9), k2 = t >= 1 ? b : t < 0.5 ? 0 : Math.floor(b * (t - 0.5) * 2 + 1e-9);
    for (let i = 0; i < k1; i++) { if (u < 10) { jam = 'cubos'; break; } u -= 10; d += 1; }
    if (!jam) for (let i = 0; i < k2; i++) { if (d < 10) { jam = 'barras'; break; } d -= 10; c += 1; }
    return { c, d, u, jam };
  };
  const C1 = { a: 150, w: 120, y1: 196, y2: 232 };
  ensayo('maquina-canje', {
    guia: [['drag', 'Mueve las dos palancas: cuántos canjes de cubos y cuántos de barras. Luego toca ▶.', { tile: '10', slot: '1' }]],
    pie: 'Decide los canjes con las dos palancas y pon a correr la máquina.', alto: () => 262, ms: 2400, intentos: 3,
    lanza: () => [316, 214],
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [['a', C1.y1, p.amax], ['b', C1.y2, p.bmax]].map(([k, y, mx]) => { const r = enRiel(C1.a, C1.w, 0, mx); return { k, min: 0, max: mx, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [r.en(v[k]), y], de: x => r.de(x) }; }),
    logra: (v, p) => { const q = canjea(v, p); return !q.jam && q.u <= 9 && q.d <= 9; },
    resultado: (v, p) => { const q = canjea(v, p); return q.jam ? `La máquina se trabó: no había diez ${q.jam} para tantos canjes.` : q.u > 9 || q.d > 9 ? `Quedaron ${q.c} placas, ${q.d} barras y ${q.u} cubos: una caja pasa de 9.` : `Quedaron ${q.c} placas, ${q.d} barras y ${q.u} cubos: el número quedó bien escrito.`; },
    sol: p => { const a = Math.floor(p.u / 10); return { a, b: Math.floor((p.d + a) / 10) }; },
    texto: p => { const a = Math.floor(p.u / 10), b = Math.floor((p.d + a) / 10); return `${a} canjes de cubos y ${b} de barras: ${mil(p.c * 100 + p.d * 10 + p.u)}`; },
    aviso: () => 'Cada canje de cubos sube una barra: cuenta las barras después de esos canjes, no antes.',
    bien: (v, p) => { const a = Math.floor(p.u / 10), b = Math.floor((p.d + a) / 10), q = canjea({ a, b }, p); return `${p.u} cubos dan ${a} barras y sobran ${q.u}; las barras llegan a ${p.d + a}, que dan ${b} placas y sobran ${q.d}: ${mil(p.c * 100 + p.d * 10 + p.u)}.`; },
    lee: (v, p) => `$${p.c} \\cdot 100 + ${p.d} \\cdot 10 + ${p.u} = ${p.c * 100 + p.d * 10 + p.u}$`,
    dib(v, K, p, t, mem) {
      const q = canjea(v, p, t || 0), fin = t >= 1;
      const marca = fin ? [q.c, q.d, q.u].map(x => (x > 9 || x < 0 ? 'mal' : 'bien')) : [];
      let s = cajas(K, [q.c, q.d, q.u], 28, 118, marca);
      if (t > 0 && !fin) s += K.t(170, 168, q.jam ? 'se trabó' : t < 0.5 ? 'diez cubos → una barra' : 'diez barras → una placa', 's tg');
      if (fin) s += K.t(170, 168, q.jam ? `se trabó: faltaron ${q.jam}` : `${q.c} placas · ${q.d} barras · ${q.u} cubos`, q.jam ? 's tf' : 's ta');
      s += riel(K, C1.y1, C1.a, C1.w, 0, p.amax, 'cubos → barra', `${R(v.a)}`, mem.rastros, 'a');
      s += riel(K, C1.y2, C1.a, C1.w, 0, p.bmax, 'barras → placa', `${R(v.b)}`, mem.rastros, 'b');
      return s;
    },
  });

  // 2 · El ábaco de las cinco cuentas (construye con condiciones): se usan exactamente las cuentas dadas y se arma el número
  // más grande que no llega al tope. La misma cuenta vale mil, cien, diez o uno según la varilla. Las cuentas se mecen.
  const AB = { x: [82, 142, 202, 262], base: 193, h: 14, et: ['UM', 'C', 'D', 'U'], k: ['m', 'c', 'd', 'u'] };
  const valAb = v => R(v.m) * 1000 + R(v.c) * 100 + R(v.d) * 10 + R(v.u);
  const sumAb = v => R(v.m) + R(v.c) + R(v.d) + R(v.u);
  const mejorAb = p => { let b = null; for (let m = 0; m <= 9; m++) for (let c = 0; c <= 9; c++) for (let d = 0; d <= 9; d++) { const u = p.cuentas - m - c - d; if (u < 0 || u > 9) continue; const n = m * 1000 + c * 100 + d * 10 + u; if (n < p.tope && (!b || n > valAb(b))) b = { m, c, d, u }; } return b; };
  XG.tacto('abaco-cinco-cuentas', {
    guia: [['drag', 'Sube o baja las cuentas de cada varilla. Usa todas las cuentas que dice el enunciado.', { tile: '●', slot: 'C' }]],
    pie: 'Mueve las cuentas de cada varilla.', alto: () => 236, vive: true,
    ini: () => ({ m: 0, c: 0, d: 0, u: 0 }),
    asas: p => AB.k.map((k, i) => ({ k, min: 0, max: 9, paso: 1, cara: XG.asa.v, r: 12, en: v => [AB.x[i], AB.base - v[k] * AB.h], de: (x, y) => (AB.base - y) / AB.h, limita: v => sumAb(v) <= p.cuentas })),
    ok: (v, p) => { const b = mejorAb(p); return sumAb(v) === p.cuentas && AB.k.every(k => v[k] === b[k]); },
    sol: p => mejorAb(p), texto: p => mil(valAb(mejorAb(p))),
    vivo: (v, p) => `Usas ${sumAb(v)} de ${p.cuentas} cuentas`,
    dib(v, K, p, f, mem) {
      const ola = f ? 0 : Math.sin((mem.reloj || 0) * 2.2);
      let s = K.r(40, 34, 260, 174, 'fc', 12) + K.r(46, AB.base + 1, 248, 10, 'fz', 3);
      AB.x.forEach((x, i) => {
        const n = R(v[AB.k[i]]);
        s += K.l(x, 44, x, AB.base, 'lm gr') + K.t(x, 224, AB.et[i], 's tm');
        for (let j = 1; j <= n; j++) s += K.r(x - 19 + ola * 1.1 * Math.sin(i + j), AB.base - j * AB.h - 6, 38, 12, j % 2 ? 'fA' : 'ff', 6);
      });
      const n = valAb(v);
      s += K.t(52, 24, `tope: menos de ${mil(p.tope)}`, 's tm', 'start');
      return s + K.f(f, K.t(288, 24, `${mil(n)} ${n < p.tope ? '<' : '≥'} ${mil(p.tope)}`, n < p.tope ? 's to' : 's tf', 'end'));
    },
    aviso: (v, p) => (sumAb(v) !== p.cuentas ? `Usa exactamente las ${p.cuentas} cuentas: llevas ${sumAb(v)}.` : valAb(v) >= p.tope ? `${mil(valAb(v))} no es menor que ${mil(p.tope)}.` : `${mil(valAb(v))} cumple, pero cabe uno mayor: una cuenta vale más en una varilla de más a la izquierda.`),
    bien: (v, p) => { const b = mejorAb(p); return `Lo más que permite el tope en los miles es ${b.m}; las cuentas que quedan van en las centenas: ${mil(valAb(b))}.`; },
    lee: (v, p) => { const b = mejorAb(p); return `$${b.m} \\cdot 1000 + ${b.c} \\cdot 100 = ${valAb(b)}$`; },
  });

  // 3 · Las tarjetas (construye con condiciones): con las tres tarjetas se arma el número de tres cifras más cercano a la meta.
  const TJ = { col: [110, 170, 230], y: 70, yc: 166 };
  const numTj = (v, p) => { const d = [null, null, null]; p.cartas.forEach((c, i) => { const q = R(v[`c${i}`]); if (q < 3) d[q] = c; }); return d; };
  const mejorTj = p => { let b = null; const [x, y, z] = p.cartas; [[x, y, z], [x, z, y], [y, x, z], [y, z, x], [z, x, y], [z, y, x]].forEach(d => { if (!d[0]) return; const n = d[0] * 100 + d[1] * 10 + d[2]; if (b == null || Math.abs(n - p.meta) < Math.abs(b - p.meta)) b = n; }); return b; };
  XG.tacto('tarjetas-cerca', {
    guia: [['drag', 'Arrastra cada tarjeta a una casilla: centenas, decenas o unidades.', { tile: '7', slot: 'C' }]],
    pie: 'Lleva las tarjetas a las casillas.', alto: () => 240,
    ini: p => Object.fromEntries(p.cartas.map((_, i) => [`c${i}`, 3])),
    asas: p => p.cartas.map((c, i) => ({ k: `c${i}`, min: 0, max: 3, paso: 1, r: 22,
      en: v => (R(v[`c${i}`]) < 3 ? [TJ.col[R(v[`c${i}`])], TJ.y] : [TJ.col[i], TJ.yc]),
      de: (x, y) => (y < 124 ? [0, 1, 2].sort((a, b) => Math.abs(TJ.col[a] - x) - Math.abs(TJ.col[b] - x))[0] : 3),
      cara: (x, y) => `<rect class="xf fn" x="${XPK.n(x - 20)}" y="${XPK.n(y - 26)}" width="40" height="52" rx="6" style="stroke:none"/>`,
      limita: v => { const u = p.cartas.map((_, j) => R(v[`c${j}`])).filter(q => q < 3); return new Set(u).size === u.length; } })),
    ok: (v, p) => { const d = numTj(v, p); return d.every(x => x != null) && d[0] !== 0 && d[0] * 100 + d[1] * 10 + d[2] === mejorTj(p); },
    sol: p => { const b = String(mejorTj(p)).split('').map(Number), usado = new Set(); return Object.fromEntries(p.cartas.map((c, i) => { const q = b.findIndex((x, j) => x === c && !usado.has(j)); usado.add(q); return [`c${i}`, q]; })); },
    texto: p => `${mejorTj(p)}`,
    vivo: (v, p) => `Tarjetas en el tablero: ${numTj(v, p).filter(x => x != null).length} de 3`,
    dib(v, K, p, f) {
      let s = K.r(70, 30, 200, 80, 'fc', 10) + K.r(60, 138, 220, 56, 'fz', 8);
      ['C', 'D', 'U'].forEach((et, i) => { s += K.t(TJ.col[i], 24, et, 's tm') + `<rect class="xf fn d" x="${TJ.col[i] - 22}" y="${TJ.y - 28}" width="44" height="56" rx="7" style="stroke:var(--mute)"/>`; });
      s += K.t(170, 132, 'mesa', 's tm');
      p.cartas.forEach((c, i) => { const q = R(v[`c${i}`]), [x, y] = q < 3 ? [TJ.col[q], TJ.y] : [TJ.col[i], TJ.yc]; s += K.r(x - 20, y - 26, 40, 52, 'fg', 6) + K.t(x, y + 9, c, 'B'); });
      // La recta de 0 a 1000 con la meta: el número armado aparece en ella al comprobar.
      const X = n => 30 + n / 1000 * 280, d = numTj(v, p), n = d.every(x => x != null) ? d[0] * 100 + d[1] * 10 + d[2] : null;
      s += K.l(30, 222, 310, 222, 'lm') + [0, 500, 1000].map(m => K.l(X(m), 218, X(m), 226, 'lm')).join('') + K.t(X(0), 236, '0', 's tm') + K.t(X(1000), 236, '1000', 's tm');
      s += K.p([[X(p.meta) - 6, 210], [X(p.meta) + 6, 210], [X(p.meta), 218]], 'fG') + K.t(X(p.meta), 205, `${p.meta}`, 's tg');
      if (n != null) s += K.f(f, K.c(X(n), 222, 5, 'fA') + K.l(X(n), 222, X(p.meta), 222, 'la gr') + K.t((X(n) + X(p.meta)) / 2, 236, `a ${Math.abs(n - p.meta)}`, 's ta'));
      return s;
    },
    aviso: (v, p) => { const d = numTj(v, p); if (d.some(x => x == null)) return 'Usa las tres tarjetas: cada casilla lleva una.'; if (d[0] === 0) return 'Un número de tres cifras no empieza en 0.'; const n = d[0] * 100 + d[1] * 10 + d[2]; return `${n} queda a ${Math.abs(n - p.meta)} de ${p.meta}; con las mismas tarjetas hay otro más cerca.`; },
    bien: (v, p) => { const b = mejorTj(p); return `${b} queda a ${Math.abs(b - p.meta)} de ${p.meta}: la cifra de las centenas decide casi todo y después se afina con las demás.`; },
    lee: (v, p) => `$|${mejorTj(p)} - ${p.meta}| = ${Math.abs(mejorTj(p) - p.meta)}$`,
  });

  // 4 · Los valles del redondeo (predice y mira): la canica cae sobre el precio y rueda al valle de su centena; en una cima
  // exacta rueda a la derecha. Se busca el precio más bajo que cae en el valle pedido.
  const VA = { x0: 24, w: 266, ry: 36 };
  const vaX = (n, p) => VA.x0 + (n - p.lo) / (p.hi - p.lo) * VA.w;
  const vaY = (n, p) => 150 + 22 * Math.cos(2 * Math.PI * (n - p.lo) / p.a);
  const redo = (n, p) => Math.floor((n + p.a / 2) / p.a) * p.a;
  ensayo('valles-redondeo', {
    guia: [['drag', 'Mueve el soltador sobre el precio y toca ▶: la canica cae y rueda a un valle.', { dot: true }]],
    pie: 'Mueve el soltador y suelta la canica.', alto: () => 262, ms: 2200, intentos: 3,
    lanza: () => [316, 240],
    ini: p => ({ x: p.lo }),
    asas: p => [{ k: 'x', min: p.lo, max: p.hi, paso: p.paso, teclaH: true, cara: XG.asa.h, en: v => [vaX(v.x, p), VA.ry], de: x => p.lo + (x - VA.x0) / VA.w * (p.hi - p.lo) }],
    logra: (v, p) => v.x === p.meta - p.a / 2,
    resultado: (v, p) => { const d = redo(v.x, p); return `Cayó al valle del ${mil(d)}${d === p.meta ? (v.x === p.meta - p.a / 2 ? ': justo en la orilla.' : ', pero hay precios más bajos que también caen ahí.') : '.'}`; },
    sol: p => ({ x: p.meta - p.a / 2 }), texto: p => mil(p.meta - p.a / 2),
    aviso: (v, p) => `Busca la cima que separa el valle del ${mil(p.meta - p.a)} del valle del ${mil(p.meta)}: lo que cae justo en ella rueda a la derecha.`,
    bien: (v, p) => `Desde ${mil(p.meta - p.a / 2)} todo rueda al ${mil(p.meta)}; ${mil(p.meta - p.a / 2 - p.paso)} todavía rueda al ${mil(p.meta - p.a)}.`,
    lee: (v, p) => `$${p.meta - p.a / 2} \\approx ${p.meta}$`,
    dib(v, K, p, t, mem) {
      const pts = []; for (let n = p.lo; n <= p.hi + 1e-9; n += 5) pts.push([vaX(n, p), vaY(n, p)]);
      let s = K.p([[VA.x0, 192], ...pts, [VA.x0 + VA.w, 192]], 'fg sn') + K.pl(pts, 'lg gr');
      s += K.l(VA.x0, 192, VA.x0 + VA.w, 192, 'lm');
      for (let n = p.lo; n <= p.hi + 1e-9; n += p.paso) s += K.l(vaX(n, p), 192, vaX(n, p), (n - p.lo) % p.a ? 196 : 200, 'lm');
      for (let n = p.lo; n <= p.hi + 1e-9; n += p.a) s += K.t(vaX(n, p), 214, mil(n), 's tm');
      s += K.l(VA.x0, VA.ry, VA.x0 + VA.w, VA.ry, 'lm') + K.t(14, 248, 'Si cae justo en una cima, rueda a la derecha.', 's tm', 'start');
      mem.rastros.forEach(r => { const d = redo(r.v.x, p); s += K.l(vaX(r.v.x, p), VA.ry + 6, vaX(r.v.x, p), VA.ry + 14, 'lm rastro') + K.c(vaX(d, p), vaY(d, p) - 7, 6, 'fM rastro'); });
      if (t > 0) {
        const x0 = v.x, d = redo(x0, p), u = lim((t - 0.35) / 0.65, 0, 1), e = 1 - (1 - u) * (1 - u), n = x0 + (d - x0) * e;
        const y = t < 0.35 ? VA.ry + (vaY(x0, p) - 7 - VA.ry) * (t / 0.35) ** 2 : vaY(n, p) - 7;
        s += K.c(vaX(t < 0.35 ? x0 : n, p), y, 7, 'fA');
      } else s += K.t(vaX(v.x, p), 20, mil(v.x), 's ta') + K.c(vaX(v.x, p), VA.ry + 16, 6, 'fA');
      return s;
    },
  });

  // 5 · Cajas de a diez (predice y mira): se pide en el contador cuántas cajas de diez se van a llenar con todos los huevos.
  // La banda llena las cajas y las apila en tarimas de cien, pilas de diez y sueltas: el número de cajas son las cifras de la
  // izquierda del total, no la cifra de las decenas.
  const CD = { win: [166, 220, 274], slot: [196, 250, 304], y0: 150, h: 10 };
  const cajasDe = v => R(v.c) * 100 + R(v.d) * 10 + R(v.u);
  ensayo('cajas-de-diez', {
    guia: [['drag', 'Mueve las tres perillas para pedir las cajas y toca ▶: la banda las llena.', { tile: '8', slot: 'U' }]],
    pie: 'Pide en el contador cuántas cajas se van a llenar.', alto: () => 262, ms: 2400, intentos: 3,
    lanza: () => [316, 238],
    ini: () => ({ c: 0, d: 0, u: 0 }),
    asas: () => ['c', 'd', 'u'].map((k, i) => ({ k, min: 0, max: 9, paso: 1, cara: XG.asa.v, r: 11, en: v => [CD.slot[i], CD.y0 - v[k] * CD.h], de: (x, y) => (CD.y0 - y) / CD.h })),
    logra: (v, p) => cajasDe(v) === Math.floor(p.huevos / p.k),
    resultado: (v, p) => { const B = cajasDe(v), H = p.huevos; return B * p.k > H ? `Faltaron huevos: ${mil(B - Math.floor(H / p.k))} cajas quedaron sin llenar.` : H - B * p.k >= p.k ? `Sobraron ${mil(H - B * p.k)} huevos: alcanzaba para más cajas.` : `Se llenaron ${mil(B)} cajas y sobraron ${H - B * p.k} huevos.`; },
    sol: p => { const B = Math.floor(p.huevos / p.k); return { c: Math.floor(B / 100) % 10, d: Math.floor(B / 10) % 10, u: B % 10 }; },
    texto: p => `${mil(Math.floor(p.huevos / p.k))} cajas`,
    aviso: () => 'Cada caja lleva diez: cuenta cuántos grupos de diez caben en todos los huevos, no solo en la cifra de las decenas.',
    bien: (v, p) => { const B = Math.floor(p.huevos / p.k); return `${mil(p.huevos)} huevos son ${mil(B)} grupos de diez y ${p.huevos % p.k} sueltos: las cajas son las cifras de la izquierda del total.`; },
    lee: (v, p) => { const B = Math.floor(p.huevos / p.k); return `$${p.huevos} = ${B} \\cdot ${p.k} + ${p.huevos - B * p.k}$`; },
    dib(v, K, p, t, mem) {
      let s = '';
      [9, 7, 5, 3, 2].forEach((n, fila) => { for (let j = 0; j < n; j++) s += `<ellipse class="xf fc" cx="${K.n(66 + (j - (n - 1) / 2) * 10)}" cy="${K.n(130 - fila * 12)}" rx="5.5" ry="7"/>`; });
      s += K.t(66, 152, `${mil(p.huevos)} huevos`, 's') + K.t(220, 30, 'cajas que pides', 's tm');
      ['C', 'D', 'U'].forEach((et, i) => {
        s += K.r(CD.win[i] - 15, 60, 30, 42, 'fz', 5) + K.t(CD.win[i], 90, R(v['cdu'[i]]), 'B') + K.t(CD.win[i], 52, et, 's tm');
        s += K.l(CD.slot[i], CD.y0, CD.slot[i], CD.y0 - 9 * CD.h, 'lm');
        mem.rastros.forEach(r => { s += K.l(CD.slot[i] - 5, CD.y0 - r.v['cdu'[i]] * CD.h, CD.slot[i] + 5, CD.y0 - r.v['cdu'[i]] * CD.h, 'lm rastro'); });
      });
      // La banda y lo que sale: tarimas de cien cajas, pilas de diez y cajas sueltas.
      s += K.l(14, 178, 296, 178, 'lm gr') + K.c(22, 184, 5, 'fc') + K.c(288, 184, 5, 'fc');
      if (t > 0) {
        const B = cajasDe(v), llenas = Math.min(B, Math.floor(p.huevos / p.k)), hechas = Math.floor(llenas * Math.min(1, t * 1.15)), vac = t >= 1 ? B - llenas : 0;
        const [c, d, u] = [Math.floor(hechas / 100), Math.floor(hechas / 10) % 10, hechas % 10];
        let x = 18;
        for (let i = 0; i < Math.min(c, 9); i++, x += 22) s += K.r(x, 192, 18, 22, 'fa', 2) + K.l(x, 199, x + 18, 199, 'lr') + K.l(x, 206, x + 18, 206, 'lr');
        x += 4; for (let i = 0; i < d; i++, x += 8) s += K.r(x, 192, 6, 22, 'fg', 1);
        x += 4; for (let i = 0; i < u; i++, x += 8) s += K.r(x, 206, 6, 8, 'fo', 1);
        if (vac > 0) s += K.r(x + 2, 204, 14, 10, 'mal', 2);
        s += K.t(18, 234, t >= 1 ? `${c} tarimas de cien, ${d} pilas de diez y ${u} sueltas` : 'llenando…', 's tm', 'start');
      }
      return s;
    },
  });

  // 6 · El estante de precios: las etiquetas cuelgan de cinco ganchos y se ordenan de la más barata a la más cara (cualquier
  // gancho sirve: lo que cuenta es el orden). Las etiquetas se mecen.
  const ES = { x: [40, 105, 170, 235, 300], y: 96 };
  const etiqueta = (K, x, y, pr, a) => `<g transform="rotate(${K.n(a)} ${K.n(x)} ${y - 32})">${K.l(x, y - 32, x, y - 17, 'lm')}${K.r(x - 28, y - 17, 56, 34, 'fg', 5)}${K.t(x, y + 5, mil(pr))}</g>`;
  const ordenEs = (v, p) => p.precios.map((pr, j) => [pr, R(v[`t${j}`])]).sort((a, b) => a[1] - b[1]).map(q => q[0]);
  XG.tacto('estante-precios', {
    guia: [['drag', 'Arrastra cada etiqueta a un gancho. Hay un gancho de más para hacer espacio.', { tile: '599', slot: '←' }]],
    pie: 'Cuelga las etiquetas en orden.', alto: () => 222, vive: true,
    ini: p => Object.fromEntries(p.precios.map((_, j) => [`t${j}`, p.ini ? p.ini[j] : j])),
    asas: p => p.precios.map((pr, j) => ({ k: `t${j}`, min: 0, max: 4, paso: 1, teclaH: true,
      en: v => [ES.x[R(v[`t${j}`])], ES.y - 24], de: x => ES.x.map((q, i) => [Math.abs(q - x), i]).sort((a, b) => a[0] - b[0])[0][1],
      limita: v => new Set(p.precios.map((_, i) => R(v[`t${i}`]))).size === p.precios.length })),
    ok: (v, p) => { const o = ordenEs(v, p); return o.every((x, i) => !i || o[i - 1] < x); },
    sol: p => { const s = [...p.precios].sort((a, b) => a - b); return Object.fromEntries(p.precios.map((pr, j) => [`t${j}`, s.indexOf(pr)])); },
    texto: p => [...p.precios].sort((a, b) => a - b).map(mil).join(' < '),
    dib(v, K, p, f, mem) {
      let s = K.r(18, 52, 304, 8, 'fz', 3) + K.t(24, 34, '← más barato', 's tm', 'start') + K.t(316, 34, 'más caro →', 's tm', 'end');
      ES.x.forEach(x => { s += K.c(x, 64, 3, 'fk'); });
      p.precios.forEach((pr, j) => { const a = f ? 0 : Math.sin((mem.reloj || 0) * 1.5 + j * 1.7) * 4; s += etiqueta(K, ES.x[R(v[`t${j}`])], ES.y, pr, a); });
      const o = p.precios.map((pr, j) => [pr, R(v[`t${j}`])]).sort((a, b) => a[1] - b[1]);
      if (f) o.forEach((q, i) => { if (!i) return; const x = (ES.x[o[i - 1][1]] + ES.x[q[1]]) / 2; s += K.f(f, K.t(x, 160, o[i - 1][0] < q[0] ? '<' : '>', o[i - 1][0] < q[0] ? 'b to' : 'b tf')); });
      return s + K.t(170, 206, 'compara primero cuántas cifras tiene cada precio', 's tm');
    },
    aviso: (v, p) => { const o = ordenEs(v, p), i = o.findIndex((x, k) => k && o[k - 1] > x); return i > 0 ? `${mil(o[i - 1])} quedó antes que ${mil(o[i])}, pero vale más: compara primero cuántas cifras tienen.` : 'Ordénalas de la más barata a la más cara, de izquierda a derecha.'; },
    bien: p0 => `Primero manda el número de cifras y, si empatan, la cifra de más a la izquierda.`,
    lee: (v, p) => `$${[...p.precios].sort((a, b) => a - b).join(' < ')}$`,
  });

  // 7 · En movimiento: el camión lleva el pedido a la casa que dice su carga (bandejas de cien, cajas de diez y sueltos).
  const CM = { x0: 24, w: 292, y: 176 };
  const cmX = (x, t) => CM.x0 + (x - t.lo) / (t.hi - t.lo) * CM.w;
  XG.suelta('camion-pedido', {
    guia: [['drag', 'Arrastra el camión por la calle hasta la casa del pedido y suéltalo: sale a entregar.', { tile: '▶', slot: 'casa' }]],
    pie: 'Lleva el camión a la casa del pedido.', alto: 232, ms: 1500,
    asa: t => ({ min: t.lo, max: t.hi, paso: 1, ini: t.lo, cara: XG.asa.h, en: x => [cmX(x, t), CM.y], de: px => t.lo + (px - CM.x0) / CM.w * (t.hi - t.lo) }),
    meta: t => t.c * 100 + t.d * 10 + t.u,
    dib(t, x, K, p, f) {
      let s = K.t(20, 20, 'la carga', 's tm', 'start');
      s += pila(K, 'p', t.c, 20, 30, 90, 50) + pila(K, 'b', t.d, 116, 30, 110, 70) + pila(K, 'c', t.u, 236, 30, 90, 70);
      s += K.t(64, 118, `${t.c} de cien`, 's') + K.t(170, 118, `${t.d} de diez`, 's') + K.t(280, 118, `${t.u} sueltos`, 's');
      s += K.l(CM.x0, CM.y, CM.x0 + CM.w, CM.y, 'lm gr');
      for (let n = t.lo; n <= t.hi; n++) s += K.l(cmX(n, t), CM.y, cmX(n, t), CM.y + (n % 10 ? 4 : 9), 'lm');
      for (let n = Math.ceil(t.lo / 10) * 10; n <= t.hi; n += 10) s += K.t(cmX(n, t), CM.y + 24, n, 's tm');
      const pos = f ? t.lo + (x - t.lo) * Math.min(1, f * 1.1) : x, X = cmX(pos, t);
      s += K.r(X - 16, CM.y - 32, 24, 16, 'fA', 3) + K.r(X + 8, CM.y - 27, 10, 11, 'fA', 2) + K.c(X - 8, CM.y - 14, 4, 'fk') + K.c(X + 10, CM.y - 14, 4, 'fk');
      if (f >= 1) { const ok = x === t.c * 100 + t.d * 10 + t.u, hx = cmX(x, t); s += K.p([[hx - 12, CM.y - 44], [hx, CM.y - 58], [hx + 12, CM.y - 44]], ok ? 'bien' : 'mal') + K.t(hx, CM.y + 40, `casa ${x}`, ok ? 's to' : 's tf'); }
      return s;
    },
    falla: (t, x) => `${x > t.c * 100 + t.d * 10 + t.u ? 'Te pasaste' : 'Te quedaste corto'}: suma lo que aporta cada empaque; cada caja vale diez.`,
    cuenta: t => `$${t.c} \\cdot 100 + ${t.d} \\cdot 10 + ${t.u} = ${t.c * 100 + t.d * 10 + t.u}$`,
  });

  // ================================================================================================ 2 · operar por partes
  // 8 · La tijera (corta para poder contar): el rectángulo de baldosas se parte en dos; la calculadora del taller solo sabe las
  // tablas (hasta 9) y multiplicar por decenas justas. Se logra si los dos pedazos se pueden contar.
  const TP = { x0: 20, w: 300, y0: 70, ch: 10 };
  const facil = w => w >= 1 && (w <= 9 || w % 10 === 0);
  ensayo('tijera-por-partes', {
    guia: [['drag', 'Corre la tijera por el borde de arriba y toca ▶: el rectángulo se parte en dos.', { tile: '✂', slot: 'corte' }]],
    pie: 'Mueve la tijera y corta el rectángulo.', alto: () => 250, ms: 2200, intentos: 3,
    lanza: () => [316, 226],
    ini: () => ({ c: 1 }),
    asas: p => [{ k: 'c', min: 1, max: p.cols - 1, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [TP.x0 + v.c * TP.w / p.cols, 48], de: x => (x - TP.x0) / (TP.w / p.cols) }],
    logra: (v, p) => facil(v.c) && facil(p.cols - v.c),
    resultado: (v, p) => { const a = v.c, b = p.cols - v.c; return facil(a) && facil(b) ? `${p.filas} · ${a} y ${p.filas} · ${b} salen de tablas: ${p.filas * p.cols} baldosas.` : `El pedazo de ${facil(a) ? b : a} columnas no sale de ninguna tabla fácil.`; },
    sol: p => ({ c: p.cols - p.cols % 10 }),
    texto: p => `${p.cols - p.cols % 10} + ${p.cols % 10}`,
    aviso: () => 'Parte el ancho en decenas justas y lo que sobra: así cada pedazo sale de una tabla.',
    bien: (v, p) => { const D = p.cols - p.cols % 10, U = p.cols % 10; return `${p.cols} = ${D} + ${U}: ${p.filas} · ${D} = ${p.filas * D} y ${p.filas} · ${U} = ${p.filas * U}; juntos, ${p.filas * p.cols}.`; },
    lee: (v, p) => { const D = p.cols - p.cols % 10, U = p.cols % 10; return `$${p.filas} \\cdot ${p.cols} = ${p.filas} \\cdot ${D} + ${p.filas} \\cdot ${U} = ${p.filas * p.cols}$`; },
    dib(v, K, p, t, mem) {
      const cw = TP.w / p.cols, H = p.filas * TP.ch, c = R(v.c), sep = t > 0 ? 14 * Math.min(1, t / 0.35) : 0;
      let s = '';
      for (let i = 0; i <= p.cols; i += 5) s += K.l(TP.x0 + i * cw, 62, TP.x0 + i * cw, i % 10 ? 65 : 67, 'lm');
      [[0, c, 0], [c, p.cols, sep]].forEach(([a, b, dx]) => {
        const x = TP.x0 + a * cw + dx, w = (b - a) * cw;
        s += K.r(x, TP.y0, w, H, 'fg', 2);
        for (let i = 1; i < b - a; i++) s += K.l(x + i * cw, TP.y0, x + i * cw, TP.y0 + H, 'lr');
        for (let j = 1; j < p.filas; j++) s += K.l(x, TP.y0 + j * TP.ch, x + w, TP.y0 + j * TP.ch, 'lr');
        if (t > 0.4) { const n = b - a, ok = facil(n); s += K.f((t - 0.4) / 0.3, K.t(Math.min(300, Math.max(40, x + w / 2)), TP.y0 + H + 18 + (a ? 16 : 0), `${p.filas} · ${n} = ${ok ? p.filas * n : '?'}`, ok ? 's to' : 's tf')); }
      });
      if (t >= 1 && facil(c) && facil(p.cols - c)) s += K.t(170, TP.y0 + H + 62, `${p.filas * c} + ${p.filas * (p.cols - c)} = ${p.filas * p.cols}`, 'b ta');
      mem.rastros.forEach(r => { s += K.l(TP.x0 + r.v.c * cw, TP.y0 - 6, TP.x0 + r.v.c * cw, TP.y0 + H + 6, 'lm d rastro'); });
      if (!t) s += K.l(TP.x0 + c * cw, TP.y0 - 6, TP.x0 + c * cw, TP.y0 + H + 6, 'la d');
      s += K.t(TP.x0, 24, `${p.filas} filas de ${p.cols} baldosas`, 's tm', 'start');
      return s + K.t(14, 226, 'La calculadora sabe las tablas hasta el 9', 's tm', 'start') + K.t(14, 242, 'y multiplicar por decenas justas.', 's tm', 'start');
    },
  });

  // 9 · La sumadora de engranes (repara la máquina): la palanca entre dos columnas dice cuánto se lleva. La máquina escribe
  // cada cifra con lo que le llega; si una palanca miente, la cifra de al lado sale mal.
  const SG = { x: [76, 140, 204, 268], pal: [108, 172, 236], y0: 226, h: 26, gy: 136 };
  const suma = (v, p) => { const ks = [R(v.k3), R(v.k2), R(v.k1), 0]; let r = 0; for (let i = 0; i < 4; i++) { const s = cif(p.a, i) + cif(p.b, i) + ks[3 - i]; r += (i === 3 ? s : s % 10) * 10 ** i; } return r; };
  const lleva = p => { const k = []; let c = 0; for (let i = 0; i < 3; i++) { c = Math.floor((cif(p.a, i) + cif(p.b, i) + c) / 10); k.push(c); } return { k1: k[0], k2: k[1], k3: k[2] }; };
  ensayo('sumadora-engranes', {
    guia: [['drag', 'Pon cada palanca en lo que se lleva entre dos columnas y toca ▶ para sumar.', { tile: '1', slot: 'lleva' }]],
    pie: 'Ajusta las palancas de lo que se lleva y pon a sumar la máquina.', alto: () => 262, ms: 2600, intentos: 3,
    lanza: () => [316, 238],
    ini: () => ({ k1: 0, k2: 0, k3: 0 }),
    asas: () => ['k3', 'k2', 'k1'].map((k, i) => ({ k, min: 0, max: 2, paso: 1, cara: XG.asa.v, r: 11, en: v => [SG.pal[i], SG.y0 - v[k] * SG.h], de: (x, y) => (SG.y0 - y) / SG.h })),
    logra: (v, p) => suma(v, p) === p.a + p.b,
    resultado: (v, p) => `La sumadora escribió ${mil(suma(v, p))}${suma(v, p) === p.a + p.b ? '.' : '; alguna palanca no lleva lo que debe.'}`,
    sol: p => lleva(p), texto: p => { const k = lleva(p); return `lleva ${k.k1}, ${k.k2} y ${k.k3}: ${mil(p.a + p.b)}`; },
    aviso: () => 'Lo que se lleva sale de la columna de la derecha, y solo si allí la suma pasa de 9.',
    bien: (v, p) => { let c = 0; const t = []; for (let i = 0; i < 3; i++) { const s = cif(p.a, i) + cif(p.b, i) + c; t.push(`${s}${s > 9 ? ', lleva 1' : ', no lleva'}`); c = Math.floor(s / 10); } return `De derecha a izquierda: ${t.join('; ')}. Total: ${mil(p.a + p.b)}.`; },
    lee: (v, p) => `$${p.a} + ${p.b} = ${p.a + p.b}$`,
    dib(v, K, p, t, mem) {
      let s = K.t(32, 86, '+', 'B');
      SG.x.forEach((x, j) => { const i = 3 - j; s += K.t(x, 50, cif(p.a, i), 'B') + K.t(x, 88, cif(p.b, i), 'B') + K.c(x, SG.gy, 20, 'fc') + K.t(x, 20, ['UM', 'C', 'D', 'U'][j], 's tm'); });
      s += K.l(50, 100, 296, 100, 'la gr');
      SG.pal.forEach((x, i) => {
        s += K.l(x, SG.y0, x, SG.y0 - 2 * SG.h, 'lm') + K.t(x, SG.y0 + 20, 'lleva', 's tm');
        [0, 1, 2].forEach(q => { s += K.t(x + 15, SG.y0 - q * SG.h + 4, q, 's tm', 'start'); });
        mem.rastros.forEach(r => { s += K.c(x, SG.y0 - r.v[['k3', 'k2', 'k1'][i]] * SG.h, 5, 'fM rastro'); });
      });
      // La máquina escribe de derecha a izquierda; la canica de lo que se lleva cruza a la columna de al lado.
      const ks = [R(v.k3), R(v.k2), R(v.k1), 0], hecho = Math.floor(lim(t, 0, 1) * 4 + 1e-9);
      for (let i = 0; i < 4; i++) {
        const j = 3 - i, x = SG.x[j], gira = t > 0 ? (t * 720 + i * 30) % 360 : 0;
        s += `<g transform="rotate(${K.n(gira)} ${x} ${SG.gy})">${[0, 60, 120].map(a => { const c = Math.cos(a * Math.PI / 180) * 16, sn = Math.sin(a * Math.PI / 180) * 16; return K.l(x + c, SG.gy + sn, x - c, SG.gy - sn, 'lr'); }).join('')}</g>`;
        if (t > 0 && i < hecho) { const sm = cif(p.a, i) + cif(p.b, i) + ks[j]; s += K.t(x, SG.gy + 7, i === 3 ? sm : sm % 10, 'b ta'); }
        if (t > 0 && t < 1 && i === hecho && i > 0 && ks[j] > 0) { const u = t * 4 - i; s += K.c(SG.x[j + 1] - (SG.x[j + 1] - x) * lim(u * 2, 0, 1), 112, 5, 'fG'); }
      }
      return s;
    },
  });

  // 10 · Romper para quitar (cadena): cuántas placas romper en barras y cuántas barras romper en cubos. Después la máquina quita
  // lo de abajo columna por columna. Se logra si alcanza en cada columna y no se rompe de más.
  const RB = { a: 150, w: 120, y1: 204, y2: 238 };
  const rompe = (v, p) => { const pl = R(v.pl), ba = R(v.ba); return [cif(p.a, 2) - pl, cif(p.a, 1) + 10 * pl - ba, cif(p.a, 0) + 10 * ba]; };
  const quita = p => [cif(p.b, 2), cif(p.b, 1), cif(p.b, 0)];
  const NOM = ['placas', 'barras', 'cubos'];
  const rompeOk = (v, p) => { const h = rompe(v, p), q = quita(p); return h.every((x, i) => x >= q[i] && x - q[i] <= 9); };
  ensayo('rompe-barras', {
    guia: [['drag', 'Decide con las palancas cuántas placas y cuántas barras romper; luego toca ▶.', { tile: '100', slot: '10' }]],
    pie: 'Decide qué romper y pon a correr la resta.', alto: () => 262, ms: 2600, intentos: 3,
    lanza: () => [316, 221],
    ini: () => ({ pl: 0, ba: 0 }),
    asas: p => [['pl', RB.y1, cif(p.a, 2)], ['ba', RB.y2, 10]].map(([k, y, mx]) => { const r = enRiel(RB.a, RB.w, 0, mx); return { k, min: 0, max: mx, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [r.en(v[k]), y], de: x => r.de(x), limita: v => v.ba <= cif(p.a, 1) + 10 * v.pl }; }),
    logra: (v, p) => rompeOk(v, p),
    resultado: (v, p) => { const h = rompe(v, p), q = quita(p), i = h.findIndex((x, k) => x < q[k]); if (i >= 0) return `En las ${NOM[i]} no alcanzó para quitar ${q[i]}.`; const j = h.findIndex((x, k) => x - q[k] > 9); return j >= 0 ? `Se pudo quitar, pero quedaron ${h[j] - q[j]} ${NOM[j]}: rompiste de más.` : `Quedaron ${h[0] - q[0]} placas, ${h[1] - q[1]} barras y ${h[2] - q[2]} cubos.`; },
    sol: p => { for (let pl = 0; pl <= cif(p.a, 2); pl++) for (let ba = 0; ba <= Math.min(10, cif(p.a, 1) + 10 * pl); ba++) if (rompeOk({ pl, ba }, p)) return { pl, ba }; return { pl: 0, ba: 0 }; },
    texto: p => `${mil(p.a)} − ${mil(p.b)} = ${mil(p.a - p.b)}`,
    aviso: () => 'Rompe solo lo necesario: una placa da diez barras, y una de esas barras da diez cubos.',
    bien: (v, p) => `Una placa se vuelve diez barras y una barra, diez cubos; así alcanza en cada columna: ${mil(p.a)} − ${mil(p.b)} = ${mil(p.a - p.b)}.`,
    lee: (v, p) => `$${p.a} - ${p.b} = ${p.a - p.b}$`,
    dib(v, K, p, t, mem) {
      const h = rompe(v, p), q = quita(p), a0 = [cif(p.a, 2), cif(p.a, 1), cif(p.a, 0)];
      const u1 = lim(t / 0.4, 0, 1), u2 = lim((t - 0.45) / 0.55, 0, 1);
      const n = t <= 0 ? a0 : t < 0.45 ? a0.map((x, i) => R(x + (h[i] - x) * u1)) : h.map((x, i) => (x >= q[i] ? R(x - q[i] * u2) : x));
      const marca = t >= 1 ? h.map((x, i) => (x < q[i] || x - q[i] > 9 ? 'mal' : 'bien')) : [];
      let s = cajas(K, n, 30, 120, marca);
      q.forEach((x, i) => { s += K.t(66 + i * 104, 166, `quitar ${x}`, 's tf'); });
      s += K.t(170, 186, `${mil(p.a)} − ${mil(p.b)}`, 'b ta');
      s += riel(K, RB.y1, RB.a, RB.w, 0, cif(p.a, 2), 'romper placas', `${R(v.pl)}`, mem.rastros, 'pl');
      s += riel(K, RB.y2, RB.a, RB.w, 0, 10, 'romper barras', `${R(v.ba)}`, mem.rastros, 'ba');
      return s;
    },
  });

  // 11 · El banquete (construye con condiciones): mesas iguales, todas llenas, con un mínimo y un máximo de sillas por mesa y
  // un salón con lugar para pocas mesas. La cuenta de puestos sale al comprobar.
  const BQ = { a: 150, w: 130, y1: 200, y2: 234, sx: [52, 111, 170, 229, 288], sy: [52, 112] };
  const banq = p => { for (let s = p.smax; s >= p.smin; s--) if (p.invitados % s === 0 && p.invitados / s <= p.mmax) return { s, m: p.invitados / s }; return { s: 1, m: 1 }; };
  XG.tacto('mesa-banquete', {
    guia: [['drag', 'Mueve las dos palancas: sillas por mesa y número de mesas.', { tile: '●', slot: 'mesa' }]],
    pie: 'Arma las mesas con las dos palancas.', alto: () => 250,
    ini: () => ({ s: 1, m: 1 }),
    asas: p => [['s', BQ.y1, p.smaxR], ['m', BQ.y2, p.mmaxR]].map(([k, y, mx]) => { const r = enRiel(BQ.a, BQ.w, 1, mx); return { k, min: 1, max: mx, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [r.en(v[k]), y], de: x => r.de(x) }; }),
    ok: (v, p) => v.s * v.m === p.invitados && v.s >= p.smin && v.s <= p.smax && v.m <= p.mmax,
    sol: p => banq(p), texto: p => `${banq(p).m} mesas de ${banq(p).s}`,
    vivo: v => { const m = R(v.m), s = R(v.s); return `${m} ${m === 1 ? "mesa" : "mesas"} de ${s} ${s === 1 ? "silla" : "sillas"}`; },
    dib(v, K, p, f) {
      const s = R(v.s), m = R(v.m), tot = s * m;
      let h = K.r(18, 20, 304, 128, 'fc', 10);
      h += f ? K.t(24, 14, `${tot} puestos para ${p.invitados} invitados`, tot === p.invitados ? 's to' : 's tf', 'start') : K.t(24, 14, `el salón: lugar para ${p.mmax} mesas`, 's tm', 'start');
      const mesa = (x, y, r, fuera) => {
        let q = K.c(x, y, r, fuera ? 'mal' : 'fg');
        for (let k = 0; k < s; k++) { const a = 2 * Math.PI * k / s - Math.PI / 2; q += K.c(x + (r + 7) * Math.cos(a), y + (r + 7) * Math.sin(a), 3.4, 'fA'); }
        return q;
      };
      for (let i = 0; i < Math.min(m, p.mmax); i++) h += mesa(BQ.sx[i % 5], BQ.sy[Math.floor(i / 5)], 13, false);
      for (let i = p.mmax; i < m; i++) h += mesa(28 + (i - p.mmax) * 26, 168, 7, true);
      if (m > p.mmax) h += K.t(326, 172, 'en el pasillo', 's tf', 'end');
      return h + riel(K, BQ.y1, BQ.a, BQ.w, 1, p.smaxR, 'sillas por mesa', `${s}`, [], 's') + riel(K, BQ.y2, BQ.a, BQ.w, 1, p.mmaxR, 'mesas', `${m}`, [], 'm');
    },
    aviso: (v, p) => (v.s * v.m !== p.invitados ? `${v.m} mesas de ${v.s} son ${v.s * v.m} puestos: con ${p.invitados} invitados no quedan todas llenas.` : v.s < p.smin || v.s > p.smax ? `Cada mesa debe tener entre ${p.smin} y ${p.smax} sillas.` : `Así son ${v.m} mesas, y el salón solo tiene lugar para ${p.mmax}.`),
    bien: (v, p) => `${p.invitados} = ${v.m} · ${v.s}: todas llenas, con las sillas permitidas, y caben en el salón.`,
    lee: (v, p) => `$${v.m} \\cdot ${v.s} = ${p.invitados}$`,
  });

  // 12 · Repartir billetes (cadena con canje): se arma lo de la primera persona (billetes de diez y de uno) y las demás copian.
  // El repartidor da primero los de diez; lo que sobra de diez se cambia por billetes de uno y sigue repartiendo.
  const RP = { y0: 150, h: 7, xa: 44, xb: 92, gente: [68, 168, 268] };
  const reparto = (v, p) => {
    const a = R(v.a), b = R(v.b), P = p.personas;
    if (a * P > p.diez) return { jam: 'diez', a, b };
    const sobran10 = p.diez - a * P, unos = p.uno + 10 * sobran10;
    if (b * P > unos) return { jam: 'uno', a, b, sobran10, unos };
    return { a, b, sobran10, unos, resto: unos - b * P, per: 10 * a + b };
  };
  const repSol = p => { const per = Math.floor((10 * p.diez + p.uno) / p.personas), a = Math.min(Math.floor(per / 10), Math.floor(p.diez / p.personas)); return { a, b: per - 10 * a }; };
  ensayo('reparte-billetes', {
    guia: [['drag', 'Arma lo de la primera persona con las dos pilas; las demás copian. Toca ▶ para repartir.', { tile: '10', slot: '1' }]],
    pie: 'Arma lo de la primera persona y reparte.', alto: () => 262, ms: 2600, intentos: 3,
    lanza: () => [316, 236],
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [['a', RP.xa, Math.ceil(p.diez / p.personas) + 1], ['b', RP.xb, 12]].map(([k, x, mx]) => ({ k, min: 0, max: mx, paso: 1, cara: XG.asa.v, r: 11, en: v => [x, RP.y0 - v[k] * RP.h], de: (px, py) => (RP.y0 - py) / RP.h })),
    logra: (v, p) => { const r = reparto(v, p); return !r.jam && r.resto < p.personas; },
    resultado: (v, p) => { const r = reparto(v, p); return r.jam === 'diez' ? `No alcanzan los billetes de 10 para darle ${r.a} a cada uno.` : r.jam === 'uno' ? `Después del cambio no alcanzan los de 1 para darle ${r.b} a cada uno.` : r.resto >= p.personas ? `A cada uno le tocaron ${r.per} mil y sobraron ${r.resto}: alcanzaba para otra vuelta.` : `A cada uno le tocaron ${r.per} mil y sobraron ${r.resto}.`; },
    sol: p => repSol(p),
    texto: p => `${Math.floor((10 * p.diez + p.uno) / p.personas)} mil a cada uno`,
    aviso: () => 'Lo que sobre de los billetes de diez se cambia por billetes de uno antes de seguir repartiendo.',
    bien: (v, p) => { const tot = 10 * p.diez + p.uno, { a, b } = repSol(p), s = p.diez - a * p.personas; return `${p.diez} de diez: ${a} a cada uno y sobran ${s}, que se cambian por ${10 * s} de uno; con los ${p.uno} son ${10 * s + p.uno}: ${b} a cada uno. ${tot} ÷ ${p.personas} = ${10 * a + b}.`; },
    lee: (v, p) => `$${10 * p.diez + p.uno} \\div ${p.personas} = ${Math.floor((10 * p.diez + p.uno) / p.personas)}$`,
    dib(v, K, p, t, mem) {
      const bill = (x, y, cls) => K.r(x - 15, y - 6, 30, 12, cls, 2);
      let s = K.t(250, 18, 'el montón', 's tm');
      const r = reparto(v, p), u1 = lim(t / 0.35, 0, 1), u3 = lim((t - 0.55) / 0.45, 0, 1), sigue = t > 0 && !r.jam;
      const quedan10 = sigue ? p.diez - Math.round(r.a * p.personas * u1) : p.diez;
      for (let i = 0; i < (sigue && t >= 0.55 ? 0 : quedan10); i++) s += bill(214 + (i % 3) * 34, 34 + Math.floor(i / 3) * 14, 'fa') + K.t(214 + (i % 3) * 34, 38 + Math.floor(i / 3) * 14, '10', 's');
      const unos = sigue && t >= 0.55 ? r.unos - Math.round(r.b * p.personas * u3) : p.uno;
      for (let i = 0; i < Math.min(unos, 32); i++) s += K.r(206 + (i % 8) * 15, 92 + Math.floor(i / 8) * 9, 12, 7, 'fg', 1);
      if (sigue && t >= 0.35 && t < 0.55) s += K.t(250, 136, `${r.sobran10} de diez → ${10 * r.sobran10} de uno`, 's tg');
      RP.gente.forEach((x, k) => {
        s += K.c(x, 188, 10, 'fc') + K.r(x - 13, 200, 26, 30, 'fc', 8);
        if (t > 0) { const da = r.jam === 'diez' ? 0 : Math.round(r.a * u1), db = r.jam ? 0 : Math.round(r.b * u3); for (let i = 0; i < da; i++) s += K.r(x - 22, 172 - i * 5, 16, 4, 'fa', 1); for (let i = 0; i < db; i++) s += K.r(x + 6, 172 - i * 5, 14, 4, 'fg', 1); }
      });
      if (!t) {
        for (let i = 0; i < R(v.a); i++) s += bill(RP.xa, RP.y0 - i * RP.h + 6, 'fa');
        for (let i = 0; i < R(v.b); i++) s += K.r(RP.xb - 12, RP.y0 - i * RP.h + 2, 24, 6, 'fg', 1);
        s += K.t(RP.xa, RP.y0 + 22, 'de 10', 's tm') + K.t(RP.xb, RP.y0 + 22, 'de 1', 's tm');
        mem.rastros.forEach(q => { s += K.l(RP.xa - 18, RP.y0 - q.v.a * RP.h, RP.xa + 18, RP.y0 - q.v.a * RP.h, 'lm rastro') + K.l(RP.xb - 16, RP.y0 - q.v.b * RP.h, RP.xb + 16, RP.y0 - q.v.b * RP.h, 'lm rastro'); });
      }
      if (t >= 1) s += K.t(18, 252, r.jam ? 'no alcanzó' : `a cada uno ${r.per} · sobran ${r.resto}`, r.jam || r.resto >= p.personas ? 's tf' : 's to', 'start');
      return s;
    },
  });

  // 13 · ¿Cuánto alcanza? (cadena): una compra con un valor fijo y cuadernos de un mismo precio. Se pone en el mostrador lo más
  // que alcanza con la plata; la caja cobra al comprobar.
  const AP = { x: 230, y0: 206, h: 8 };
  XG.tacto('alcanza-plata', {
    guia: [['drag', 'Sube o baja la pila de cuadernos del mostrador.', { tile: '▤', slot: 'pila' }]],
    pie: 'Pon en el mostrador los cuadernos.', alto: () => 232,
    ini: () => ({ n: 0 }),
    asas: p => [{ k: 'n', min: 0, max: p.max, paso: 1, cara: XG.asa.v, r: 12, en: v => [AP.x, AP.y0 - v.n * AP.h], de: (x, y) => (AP.y0 - y) / AP.h }],
    ok: (v, p) => v.n === Math.floor((p.plata - p.fijo) / p.precio),
    sol: p => ({ n: Math.floor((p.plata - p.fijo) / p.precio) }), texto: p => `${Math.floor((p.plata - p.fijo) / p.precio)} cuadernos`,
    vivo: v => `${R(v.n)} cuadernos en el mostrador`,
    dib(v, K, p, f) {
      const n = R(v.n);
      let s = K.t(64, 26, 'la billetera', 's tm');
      for (let i = 0; i < p.plata / 20; i++) s += K.r(14 + (i % 2) * 50, 34 + Math.floor(i / 2) * 26, 46, 22, 'fo', 3) + K.t(37 + (i % 2) * 50, 49 + Math.floor(i / 2) * 26, '20 mil', 's');
      s += K.r(14, 216, 312, 8, 'fz', 2);
      s += K.r(120, 150, 52, 56, 'fa', 10) + K.l(132, 150, 146, 132, 'la') + K.l(160, 150, 146, 132, 'la') + K.t(146, 184, `${p.fijo} mil`, 's');
      for (let i = 0; i < n; i++) s += K.r(AP.x - 26, AP.y0 - (i + 1) * AP.h + 1, 52, AP.h - 1, i % 2 ? 'fg' : 'fc', 2);
      s += K.t(AP.x + 36, AP.y0 - 4, `${p.precio} mil c/u`, 's tm', 'start');
      const tot = p.fijo + n * p.precio, ok = tot <= p.plata && tot + p.precio > p.plata;
      return s + K.f(f, K.r(14, 104, 96, 40, ok ? 'bien' : 'mal', 6) + K.t(62, 121, `${tot} mil`, 's') + K.t(62, 137, tot > p.plata ? 'no alcanza' : `vuelto ${p.plata - tot}`, 's tm'));
    },
    aviso: (v, p) => (p.fijo + v.n * p.precio > p.plata ? `Con ${v.n} cuadernos la cuenta pasa de ${p.plata} mil.` : `Con ${v.n} cuadernos todavía alcanza para otro.`),
    bien: (v, p) => `Sin la mochila quedan ${p.plata - p.fijo}; caben ${v.n} cuadernos de ${p.precio} (${v.n * p.precio}) y sobran ${p.plata - p.fijo - v.n * p.precio}.`,
    lee: (v, p) => `$${p.fijo} + ${v.n} \\cdot ${p.precio} = ${p.fijo + v.n * p.precio} \\le ${p.plata}$`,
  });

  // 14 · En movimiento: la tolva suelta las piezas en cajas; se ponen en la banda las cajas que pide cada pregunta.
  const TV = { x0: 34, gap: 22, y: 150 };
  XG.suelta('tolva-panes', {
    guia: [['drag', 'Corre la compuerta para poner las cajas en la banda y suéltala: la tolva las llena.', { tile: '▢', slot: 'banda' }]],
    pie: 'Pon las cajas en la banda y suelta.', alto: 224, ms: 1700,
    asa: () => ({ min: 1, max: 12, paso: 1, ini: 1, cara: XG.asa.h, en: x => [TV.x0 + x * TV.gap, TV.y + 30], de: px => (px - TV.x0) / TV.gap }),
    meta: t => (t.modo === 'todas' ? Math.ceil(t.n / t.k) : Math.floor(t.n / t.k)),
    dib(t, x, K, p, f) {
      let s = K.p([[20, 18], [100, 18], [74, 70], [46, 70]], 'fc') + K.t(60, 40, `${t.n}`, 'b') + K.t(60, 58, t.uno, 's tm');
      s += K.t(326, 30, `de a ${t.k} por ${t.caja}`, 's tm', 'end');
      s += K.l(14, TV.y + 14, 326, TV.y + 14, 'lm gr');
      const dentro = f ? Math.min(t.n, R(t.n * Math.min(1, f * 1.1))) : 0;
      for (let i = 0; i < x; i++) {
        const bx = TV.x0 + (i + 1) * TV.gap - 20, en = Math.max(0, Math.min(t.k, dentro - i * t.k));
        const marca = f >= 1 ? (t.modo === 'todas' ? (en ? 'fc' : 'mal') : en === t.k ? 'bien' : 'mal') : 'fc';
        s += K.r(bx, TV.y - 20, 18, 34, marca, 3) + K.r(bx + 2, TV.y + 12 - 32 * en / t.k, 14, 32 * en / t.k, 'fg sn', 1);
      }
      const fuera = Math.max(0, dentro - x * t.k);
      if (f > 0 && f < 1) s += K.l(60, 72, 60, TV.y - 24, 'la d');
      if (fuera) s += K.t(326, TV.y - 30, `${fuera} sin caja`, 's tf', 'end');
      return s;
    },
    falla: (t, x) => (t.modo === 'todas' ? (x * t.k < t.n ? `Con ${x} ${t.caja}s no caben todas.` : `Con ${x} ${t.caja}s sobra al menos una vacía.`) : x > Math.floor(t.n / t.k) ? `Con ${x} ${t.caja}s alguna queda sin llenar.` : `Con ${x} ${t.caja}s sobran para llenar otra.`),
    cuenta: t => (t.modo === 'todas' ? `$${t.k} \\cdot ${Math.ceil(t.n / t.k)} = ${t.k * Math.ceil(t.n / t.k)} \\ge ${t.n}$` : `$${t.n} = ${t.k} \\cdot ${Math.floor(t.n / t.k)} + ${t.n % t.k}$`),
  });

  // ================================================================================================ 3 · múltiplos y primos
  // 15 · Los engranajes (predice y mira): dos ruedas engranadas con una marca cada una en el punto de contacto. Se decide
  // cuántos dientes avanzan; se logra si las marcas vuelven a encontrarse por primera vez.
  const EG = { a: 120, w: 140, y: 214, cA: [92, 104], esc: 3 };
  const rueda = (K, cx, cy, n, r, giro, cls) => {
    let s = K.c(cx, cy, r, cls);
    for (let k = 0; k < n; k++) { const a = (giro + k * 360 / n) * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a); s += K.p([[cx + (r - 1) * c - 3 * sn, cy + (r - 1) * sn + 3 * c], [cx + (r + 6) * c - 2 * sn, cy + (r + 6) * sn + 2 * c], [cx + (r + 6) * c + 2 * sn, cy + (r + 6) * sn - 2 * c], [cx + (r - 1) * c + 3 * sn, cy + (r - 1) * sn - 3 * c]], cls); }
    return s + K.c(cx, cy, 4, 'fk');
  };
  ensayo('engranajes-coinciden', {
    guia: [['drag', 'Decide en el riel cuántos dientes avanzan las ruedas y toca ▶ para girarlas.', { tile: '⚙', slot: 'dientes' }]],
    pie: 'Decide cuántos dientes avanzan y gira las ruedas.', alto: () => 250, ms: 2800, intentos: 3,
    lanza: () => [316, 214],
    ini: () => ({ n: 1 }),
    asas: p => [{ k: 'n', min: 1, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [EG.a + (v.n - 1) / (p.max - 1) * EG.w, EG.y], de: x => 1 + (x - EG.a) / EG.w * (p.max - 1) }],
    logra: (v, p) => v.n === mcm(p.a, p.b),
    resultado: (v, p) => { const A = v.n % p.a === 0, B = v.n % p.b === 0; return A && B ? (v.n === mcm(p.a, p.b) ? `Las dos marcas se juntan otra vez a los ${v.n} dientes.` : 'Las marcas se juntaron, pero ya se habían juntado antes.') : A ? 'La rueda chica volvió a su marca; la grande no.' : B ? 'La rueda grande volvió a su marca; la chica no.' : 'Ninguna marca volvió al punto de contacto.'; },
    sol: p => ({ n: mcm(p.a, p.b) }), texto: p => `${mcm(p.a, p.b)} dientes`,
    aviso: () => 'Una marca vuelve cada vez que pasan todos sus dientes: busca el primer número que esté en las dos tablas.',
    bien: (v, p) => { const l = mcm(p.a, p.b); return `${l} es el primer múltiplo común de ${p.a} y ${p.b}: la chica da ${l / p.a} vueltas y la grande ${l / p.b}.`; },
    lee: (v, p) => `$\\text{mcm}(${p.a}, ${p.b}) = ${mcm(p.a, p.b)}$`,
    dib(v, K, p, t, mem) {
      const rA = p.a * EG.esc, rB = p.b * EG.esc, [ax, ay] = EG.cA, bx = ax + rA + rB + 6, n = t > 0 ? v.n * t : 0;
      const gA = -n * 360 / p.a, gB = 180 + n * 360 / p.b;
      let s = rueda(K, ax, ay, p.a, rA, gA, 'fc') + rueda(K, bx, ay, p.b, rB, gB, 'fc');
      const mA = [ax + (rA - 9) * Math.cos(gA * Math.PI / 180), ay + (rA - 9) * Math.sin(gA * Math.PI / 180)], mB = [bx + (rB - 9) * Math.cos(gB * Math.PI / 180), ay + (rB - 9) * Math.sin(gB * Math.PI / 180)];
      s += K.c(mA[0], mA[1], 5, 'fG') + K.c(mB[0], mB[1], 5, 'fF') + K.p([[ax + rA + 3, ay - rB - 2], [ax + rA - 3, ay - rB - 10], [ax + rA + 9, ay - rB - 10]], 'fk');
      s += K.t(ax, ay + rA + 26, `${p.a} dientes`, 's tm') + K.t(bx, Math.min(194, ay + rB + 22), `${p.b} dientes`, 's tm');
      s += riel(K, EG.y, EG.a, EG.w, 1, p.max, 'dientes', null, [], 'n');
      mem.rastros.forEach(r => { s += K.c(EG.a + (r.v.n - 1) / (p.max - 1) * EG.w, EG.y, 5, 'fM rastro'); });
      s += K.t(EG.a + (v.n - 1) / (p.max - 1) * EG.w, EG.y + 28, `${R(v.n)}`, 's ta');
      if (t >= 1) s += K.t(326, 22, `${Math.floor(v.n / p.a)} y ${Math.floor(v.n / p.b)} vueltas`, 's tg', 'end');
      return s;
    },
  });

  // 16 · El tamiz de primos: se escoge hasta qué tamiz se instala (2, 3, 5, 7…). Cada tamiz tacha los múltiplos de su primo.
  // Se logra si al final quedan solo primos usando los tamices justos (el siguiente ya no tacharía nada nuevo).
  const TZ = { x0: 14, y0: 22, cw: 30, ch: 24, rx: 316, ry0: 34, rh: 19 };
  const necesarios = p => p.tamices.filter(q => q * q <= p.hasta).length;
  const tachado = (n, ks) => ks.some(q => n !== q && n % q === 0);
  ensayo('tamiz-primos', {
    guia: [['drag', 'Sube o baja la palanca para instalar tamices y toca ▶: el tamiz se sacude.', { tile: '2', slot: '7' }]],
    pie: 'Instala los tamices y sacude.', alto: () => 250, ms: 2800, intentos: 3,
    lanza: () => [316, 228],
    ini: () => ({ k: 1 }),
    asas: p => [{ k: 'k', min: 1, max: p.tamices.length, paso: 1, cara: XG.asa.v, r: 11, inv: true, en: v => [TZ.rx, TZ.ry0 + (v.k - 1) * TZ.rh], de: (x, y) => 1 + (y - TZ.ry0) / TZ.rh }],
    logra: (v, p) => v.k === necesarios(p),
    resultado: (v, p) => { const ks = p.tamices.slice(0, v.k), cola = Array.from({ length: p.hasta - 1 }, (_, i) => i + 2).find(n => !primo(n) && !tachado(n, ks)); return cola ? `Se coló el ${cola}, que no es primo.` : v.k > necesarios(p) ? 'Quedaron solo primos, pero sobraban tamices: los de más no tacharon nada nuevo.' : 'Quedaron solo primos, con los tamices justos.'; },
    sol: p => ({ k: necesarios(p) }), texto: p => `hasta el tamiz del ${p.tamices[necesarios(p) - 1]}`,
    aviso: () => 'Un compuesto siempre tiene un divisor primo cuyo cuadrado no pasa del último número de la tabla.',
    bien: (v, p) => { const q = p.tamices[necesarios(p)]; return `Con ${p.tamices.slice(0, necesarios(p)).join(', ')} basta: el siguiente, ${q}, ya da ${q} · ${q} = ${q * q}, más que ${p.hasta}.`; },
    lee: (v, p) => { const u = p.tamices[necesarios(p) - 1], q = p.tamices[necesarios(p)]; return `$${u} \\cdot ${u} = ${u * u} \\le ${p.hasta} < ${q} \\cdot ${q}$`; },
    dib(v, K, p, t, mem) {
      const k = R(v.k), ks = p.tamices.slice(0, k), cuantos = t > 0 ? Math.min(k, Math.floor(t * k * 1.05 + 1e-9)) : 0, hechos = ks.slice(0, cuantos);
      let s = '';
      for (let n = 2; n <= p.hasta; n++) {
        const i = n - 2, x = TZ.x0 + (i % 7) * TZ.cw, y = TZ.y0 + Math.floor(i / 7) * TZ.ch, x2 = tachado(n, hechos);
        const cls = t >= 1 && !x2 && !primo(n) ? 'mal' : x2 ? 'fn' : 'fc';
        s += K.r(x, y, TZ.cw - 3, TZ.ch - 3, cls, 4) + K.t(x + (TZ.cw - 3) / 2, y + 15, n, x2 ? 's tm' : 's');
        if (x2) s += K.l(x + 4, y + TZ.ch - 7, x + TZ.cw - 7, y + 4, 'lf');
      }
      p.tamices.forEach((q, i) => { const y = TZ.ry0 + i * TZ.rh; s += K.r(238, y - 8, 62, 16, i < k ? 'fa' : 'fc', 4) + K.t(269, y + 4, `tamiz ${q}`, i < k ? 's' : 's tm'); });
      s += K.l(TZ.rx, TZ.ry0, TZ.rx, TZ.ry0 + (p.tamices.length - 1) * TZ.rh, 'lm');
      mem.rastros.forEach(r => { s += K.l(TZ.rx - 7, TZ.ry0 + (r.v.k - 1) * TZ.rh, TZ.rx + 7, TZ.ry0 + (r.v.k - 1) * TZ.rh, 'lm rastro'); });
      if (t > 0 && t < 1) s += K.t(112, 210, `sacude el tamiz del ${ks[Math.min(cuantos, k - 1)]}`, 's tg');
      return s;
    },
  });

  // 17 · El patio (construye con condiciones): con todas las baldosas, un patio rectangular que no sea cuadrado y que se le
  // parezca lo más posible. Solo se ve el marco: las baldosas se ponen al comprobar.
  const PB = { x0: 112, y0: 34, u: 16 };
  const patioOk = (w, p) => { w = R(w); if (w < 1 || p.n % w || w * w === p.n) return false; const dif = q => Math.abs(q - p.n / q), m = Math.min(...divs(p.n).filter(q => q * q !== p.n).map(dif)); return dif(w) === m; };
  XG.tacto('patio-rectangulos', {
    guia: [['drag', 'Corre el borde derecho del patio para escoger cuántas baldosas van en cada fila.', { tile: '▦', slot: 'borde' }]],
    pie: 'Escoge el ancho del patio.', alto: () => 236,
    ini: () => ({ w: 1 }),
    asas: p => [{ k: 'w', min: 1, max: p.max, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [PB.x0 + v.w * PB.u, PB.y0 - 12], de: x => (x - PB.x0) / PB.u }],
    ok: (v, p) => patioOk(v.w, p),
    sol: p => ({ w: divs(p.n).find(w => w <= p.max && patioOk(w, p)) }), texto: p => { const w = divs(p.n).find(q => patioOk(q, p)); return `${w} por ${p.n / w}`; },
    vivo: v => `Filas de ${R(v.w)} baldosas`,
    dib(v, K, p, f) {
      const w = R(v.w), filas = Math.ceil(p.n / w), vis = Math.min(filas, 11), H = vis * PB.u;
      let s = K.t(56, 90, `${p.n} baldosas`, 's tm');
      for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) s += K.p([[24 + i * 18, 150 - j * 8], [42 + i * 18, 150 - j * 8], [48 + i * 18, 144 - j * 8], [30 + i * 18, 144 - j * 8]], 'fg');
      s += K.l(PB.x0, PB.y0 - 12, PB.x0 + p.max * PB.u, PB.y0 - 12, 'lm');
      s += `<rect class="xf fn" x="${PB.x0}" y="${PB.y0}" width="${w * PB.u}" height="${H}" rx="2" style="stroke:var(--c-ink);stroke-width:2"/>`;
      if (filas > vis) s += K.t(PB.x0 + w * PB.u / 2 + 10, PB.y0 + H + 14, `… ${filas} filas`, 's tm', 'start');
      if (f) {
        let q = '';
        for (let i = 0; i < Math.min(p.n, vis * w); i++) { const fila = Math.floor(i / w), ult = fila === filas - 1 && p.n % w; q += K.r(PB.x0 + (i % w) * PB.u + 1, PB.y0 + fila * PB.u + 1, PB.u - 2, PB.u - 2, ult ? 'mal' : 'fg', 2); }
        s += K.f(f, q);
      }
      return s;
    },
    aviso: (v, p) => (p.n % v.w ? `Con filas de ${v.w} queda una fila incompleta: ${v.w} no divide a ${p.n}.` : v.w * v.w === p.n ? 'Así sale un cuadrado, y el patio no puede ser cuadrado.' : 'Sale completo, pero hay otro rectángulo más parecido a un cuadrado.'),
    bien: (v, p) => `${p.n} = ${v.w} · ${p.n / v.w}: es la pareja de divisores más cercana entre sí sin que el patio sea cuadrado.`,
    lee: (v, p) => `$${p.n} = ${v.w} \\cdot ${p.n / v.w}$`,
  });

  // 18 · Las tablas del carpintero (ensayo): se escoge el largo de la plantilla y la sierra corta las dos tablas. Se logra si no
  // sobra nada en ninguna y los trozos son lo más largos posible.
  const CT = { x0: 26, w: 280, ry: 166 };
  ensayo('corta-tablas', {
    guia: [['drag', 'Estira la plantilla hasta el largo del trozo y toca ▶: la sierra corta las dos tablas.', { tile: '▬', slot: 'largo' }]],
    pie: 'Escoge el largo de los trozos y corta.', alto: () => 240, ms: 2400, intentos: 3,
    lanza: () => [316, 214],
    ini: () => ({ L: 1 }),
    asas: p => { const s = CT.w / Math.max(p.a, p.b); return [{ k: 'L', min: 1, max: Math.min(p.a, p.b), paso: 1, teclaH: true, cara: XG.asa.h, en: v => [CT.x0 + v.L * s, CT.ry], de: x => (x - CT.x0) / s }]; },
    logra: (v, p) => v.L === mcd(p.a, p.b),
    resultado: (v, p) => { const ra = p.a % v.L, rb = p.b % v.L; return ra || rb ? `Sobró un pedazo de ${ra || rb} cm en la tabla de ${ra ? p.a : p.b}.` : v.L === mcd(p.a, p.b) ? `Trozos de ${v.L} cm: ${p.a / v.L} y ${p.b / v.L}, sin sobrante.` : 'Sin sobrantes, pero los trozos pueden ser más largos.'; },
    sol: p => ({ L: mcd(p.a, p.b) }), texto: p => `${mcd(p.a, p.b)} cm`,
    aviso: () => 'El largo tiene que caber exacto en las dos tablas; entre los que caben, escoge el más largo.',
    bien: (v, p) => `${mcd(p.a, p.b)} divide a ${p.a} y a ${p.b}, y ninguno más largo lo hace: es el máximo común divisor.`,
    lee: (v, p) => `$\\text{MCD}(${p.a}, ${p.b}) = ${mcd(p.a, p.b)}$`,
    dib(v, K, p, t, mem) {
      const s0 = CT.w / Math.max(p.a, p.b), L = R(v.L);
      let s = '';
      [[p.a, 40], [p.b, 100]].forEach(([n, y]) => {
        s += K.t(CT.x0, y - 8, `tabla de ${n} cm`, 's tm', 'start') + K.r(CT.x0, y, n * s0, 22, 'fg', 3);
        for (let k = 1; k * 4 < n; k++) s += K.l(CT.x0 + k * 4 * s0, y + 5, CT.x0 + k * 4 * s0 + 6, y + 17, 'lr');
        if (t > 0) {
          const cortes = Math.floor(n / L), hechos = Math.min(cortes, Math.floor(cortes * Math.min(1, t * 1.1)));
          for (let k = 1; k <= hechos; k++) s += K.l(CT.x0 + k * L * s0, y - 4, CT.x0 + k * L * s0, y + 26, 'la');
          if (t >= 1 && n % L) s += K.r(CT.x0 + cortes * L * s0, y, (n % L) * s0, 22, 'mal', 2);
        }
      });
      s += K.r(CT.x0, CT.ry - 8, L * s0, 16, 'fa', 3) + K.t(CT.x0, CT.ry - 16, 'plantilla', 's tm', 'start');
      mem.rastros.forEach(r => { s += K.l(CT.x0 + r.v.L * s0, CT.ry - 12, CT.x0 + r.v.L * s0, CT.ry + 12, 'lm rastro'); });
      return s + K.t(CT.x0 + L * s0 / 2, CT.ry + 30, `${L} cm`, 's ta');
    },
  });

  // 19 · El candado (dos condiciones): a la clave le faltan dos cifras; abre con el número más grande que se divide a la vez
  // entre los dos números del enunciado. El arco tiembla mientras está cerrado.
  const CN = { x: [80, 140, 200, 260], y0: 240, h: 6 };
  const clave = (v, p) => p.pre.map((c, i) => (c == null ? R(v[i === 1 ? 'a' : 'b']) : c));
  const numCn = (v, p) => Number(clave(v, p).join(''));
  const abre = (n, p) => p.div.every(d => n % d === 0);
  const mejorCn = p => { let b = null; for (let a = 0; a <= 9; a++) for (let c = 0; c <= 9; c++) { const n = numCn({ a, b: c }, p); if (abre(n, p) && (!b || n > numCn(b, p))) b = { a, b: c }; } return b; };
  XG.tacto('candado-divisible', {
    guia: [['drag', 'Sube o baja las dos ruedas del candado para armar la clave.', { tile: '9', slot: '?' }]],
    pie: 'Gira las dos ruedas del candado.', alto: () => 250, vive: true,
    ini: () => ({ a: 0, b: 0 }),
    asas: () => [['a', 1], ['b', 3]].map(([k, i]) => ({ k, min: 0, max: 9, paso: 1, cara: XG.asa.v, r: 11, en: v => [CN.x[i], CN.y0 - v[k] * CN.h], de: (x, y) => (CN.y0 - y) / CN.h })),
    ok: (v, p) => { const b = mejorCn(p); return v.a === b.a && v.b === b.b; },
    sol: p => mejorCn(p), texto: p => mil(numCn(mejorCn(p), p)),
    vivo: (v, p) => `Clave: ${clave(v, p).join(' ')}`,
    dib(v, K, p, f, mem) {
      const n = numCn(v, p), ok = abre(n, p) && numCn(mejorCn(p), p) === n, sube = f && ok ? -14 * f : 0, tiembla = f ? 0 : Math.sin((mem.reloj || 0) * 9) * 0.8;
      let s = `<g transform="translate(${K.n(tiembla)} ${K.n(sube)})"><path class="xl lm gr" d="M120 78 L120 50 A50 40 0 0 1 220 50 L220 78" style="stroke-width:9"/></g>`;
      s += K.r(40, 74, 260, 86, 'fz', 14);
      clave(v, p).forEach((c, i) => { s += K.r(CN.x[i] - 20, 94, 40, 46, p.pre[i] == null ? 'fc' : 'fg', 6) + K.t(CN.x[i], 126, c, 'B'); });
      [1, 3].forEach(i => { s += K.l(CN.x[i], CN.y0, CN.x[i], CN.y0 - 9 * CN.h, 'lm'); });
      s += K.t(170, 178, `abre con la mayor clave que se divide entre ${p.div.join(' y entre ')}`, 's tm');
      return s + K.f(f, K.t(326, 24, ok ? 'abrió' : 'no abre', ok ? 's to' : 's tf', 'end'));
    },
    aviso: (v, p) => { const n = numCn(v, p), s = clave(v, p).reduce((a, b) => a + b, 0); if (p.div.includes(5) && n % 5) return 'Para dividirse entre 5 tiene que terminar en 0 o en 5.'; if (p.div.includes(9) && n % 9) return `Sus cifras suman ${s}: para dividirse entre 9, esa suma tiene que estar en la tabla del 9.`; return 'Esa clave cumple las dos, pero hay una mayor que también las cumple.'; },
    bien: (v, p) => { const n = numCn(mejorCn(p), p), s = String(n).split('').reduce((a, b) => a + Number(b), 0); return `${mil(n)} termina en ${n % 10} y sus cifras suman ${s}, que está en la tabla del 9; ninguna clave mayor cumple las dos.`; },
    lee: (v, p) => { const n = numCn(mejorCn(p), p); return `$${n} = 9 \\cdot ${n / 9} = 5 \\cdot ${n / 5}$`; },
  });

  // 20 · En movimiento: dos faros destellan cada cierto tiempo. Se lleva el cursor del tiempo al primer instante en que
  // destellan juntos y, al soltar, el tiempo corre.
  const FD = { x0: 26, u: 6, y: 186 };
  XG.suelta('faros-destellos', {
    guia: [['drag', 'Lleva el cursor del tiempo al primer destello juntos y suéltalo: el tiempo corre.', { tile: '|', slot: 's' }]],
    pie: 'Lleva el cursor del tiempo y suéltalo.', alto: 224, ms: 2000,
    asa: () => ({ min: 1, max: 48, paso: 1, ini: 1, cara: XG.asa.h, en: x => [FD.x0 + x * FD.u, FD.y + 18], de: px => (px - FD.x0) / FD.u }),
    meta: t => mcm(t.a, t.b),
    dib(t, x, K, p, f) {
      let s = '';
      [[t.a, 96, 'fG'], [t.b, 140, 'fF']].forEach(([c, y, cls]) => {
        s += K.r(10, y - 30, 12, 30, 'fc', 2) + K.p([[8, y - 30], [24, y - 30], [16, y - 40]], cls) + K.t(326, y - 10, `cada ${c} s`, 's tm', 'end');
        s += K.l(FD.x0, y, FD.x0 + 48 * FD.u, y, 'ls');
        const hasta = f ? x * Math.min(1, f * 1.08) : 0;
        for (let k = c; k <= hasta + 1e-9; k += c) s += K.c(FD.x0 + k * FD.u, y, 5, cls);
      });
      s += K.l(FD.x0, FD.y, FD.x0 + 48 * FD.u, FD.y, 'lm');
      for (let k = 0; k <= 48; k++) s += K.l(FD.x0 + k * FD.u, FD.y, FD.x0 + k * FD.u, FD.y + (k % 4 ? 3 : 6), 'lm');
      for (let k = 0; k <= 48; k += 8) s += K.t(FD.x0 + k * FD.u, FD.y - 6, k, 's tm');
      s += K.l(FD.x0 + x * FD.u, 60, FD.x0 + x * FD.u, FD.y, 'la d');
      if (f >= 1 && x % t.a === 0 && x % t.b === 0) s += `<circle class="xf fn" cx="${K.n(FD.x0 + x * FD.u)}" cy="118" r="30" style="stroke:var(--gold);stroke-width:2"/>`;
      return s + K.t(326, 24, 'segundos', 's tm', 'end');
    },
    falla: (t, x) => (x % t.a === 0 && x % t.b === 0 ? `En ${x} sí destellan juntos, pero antes ya lo habían hecho.` : `En ${x} no destellan los dos a la vez.`),
    cuenta: t => `$\\text{mcm}(${t.a}, ${t.b}) = ${mcm(t.a, t.b)}$`,
  });

  // 21 · El número de los muchos rectángulos: entre dos números, el que se puede armar en rectángulo de más maneras (el que
  // tiene más divisores). Se ve el montón de fichas, que se mueve; los rectángulos salen al comprobar.
  const NR = { x0: 30, w: 280, y: 206 };
  const mejorNr = p => { let b = p.lo; for (let n = p.lo; n <= p.hi; n++) if (divs(n).length > divs(b).length) b = n; return b; };
  XG.tacto('numero-mas-rectangulos', {
    guia: [['drag', 'Corre el número por el riel: el montón de fichas cambia.', { tile: '●', slot: 'n' }]],
    pie: 'Escoge el número con el riel.', alto: () => 236, vive: true,
    ini: p => ({ n: p.lo }),
    asas: p => [{ k: 'n', min: p.lo, max: p.hi, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [NR.x0 + (v.n - p.lo) / (p.hi - p.lo) * NR.w, NR.y], de: x => p.lo + (x - NR.x0) / NR.w * (p.hi - p.lo) }],
    ok: (v, p) => v.n === mejorNr(p),
    sol: p => ({ n: mejorNr(p) }), texto: p => `${mejorNr(p)}, con ${divs(mejorNr(p)).length} anchos`,
    vivo: v => `Montón de ${R(v.n)} fichas`,
    dib(v, K, p, f, mem) {
      const n = R(v.n), ola = f ? 0 : (mem.reloj || 0);
      let s = '';
      if (!f) for (let i = 0; i < n; i++) { const a = i * 2.39996, r = 7 * Math.sqrt(i + 1); s += K.r(170 + r * Math.cos(a) - 5, 100 + r * Math.sin(a) * 0.62 - 5 + Math.sin(ola * 2 + i) * 0.8, 10, 10, i % 3 ? 'fg' : 'fa', 2); }
      else {
        const ds = divs(n).filter(d => d * d <= n), u = Math.min(5, 140 / n);
        let x = 16;
        ds.forEach(d => { const w = Math.max(d * u, 3), h = Math.max(n / d * u, 3); s += K.f(f, K.r(x, 30, w, h, 'fa', 2) + K.t(x + w / 2, 30 + h + 14, `${d}·${n / d}`, 's')); x += w + 22; });
        s += K.f(f, K.t(326, 18, `${divs(n).length} anchos distintos`, 's ta', 'end'));
      }
      s += K.l(NR.x0, NR.y, NR.x0 + NR.w, NR.y, 'lm gr');
      for (let k = p.lo; k <= p.hi; k++) s += K.l(NR.x0 + (k - p.lo) / (p.hi - p.lo) * NR.w, NR.y - 3, NR.x0 + (k - p.lo) / (p.hi - p.lo) * NR.w, NR.y + 3, 'lm');
      s += K.t(NR.x0, NR.y + 22, p.lo, 's tm') + K.t(NR.x0 + NR.w, NR.y + 22, p.hi, 's tm');
      return s + K.t(NR.x0 + (v.n - p.lo) / (p.hi - p.lo) * NR.w, NR.y - 18, n, 's ta');
    },
    aviso: v => `${v.n} se arma de ${divs(v.n).length} anchos distintos; hay otro número del riel que se arma de más.`,
    bien: (v, p) => `${v.n} tiene ${divs(v.n).length} divisores: ${divs(v.n).join(', ')}. Ninguno entre ${p.lo} y ${p.hi} tiene más.`,
    lee: v => `$${v.n}$ tiene ${divs(v.n).length} divisores`,
  });

  return { mil, mcd, mcm, divs, primo, pila, placa, barra, cubo, cajas };
})();
