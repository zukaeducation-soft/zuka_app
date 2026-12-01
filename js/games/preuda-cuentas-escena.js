// Ejercicios de «Cuentas desde Cero» (pu-ct-1 a pu-ct-4) con escenas: billetes y monedas, columnas que llevan y rompen, rectángulos de
// la tabla, platos y grupos de la división, y puntos decimales. Armazones en figura-kit, logica-kit, conteo-escena (XG.cuenta) y
// proposiciones-escena (XG.renglones, XG.frases). Todo lo que cambia entre una ronda y otra va en `params`.
(() => {
  const R = Math.round, N = x => String(R(x * 10000) / 10000);
  // El aviso del primer lugar que no cuadra: el de su trampa o, si no, el de ese lugar.
  const avisa = (metas, q, p) => { const i = metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  // Casillas que se rellenan arrastrando: cada juego solo dice dónde van y qué se dibuja detrás.
  const rotula = (nombre, d) => XG.rotula(nombre, {
    slots: d.slots, fichas: p => p.fichas, metas: d.metas || (p => p.metas), alto: d.alto, fondo: d.fondo, aviso: (q, p) => avisa(d.metas ? d.metas(p) : p.metas, q, p), bien: p => p.ok,
    texto: p => (d.metas ? d.metas(p) : p.metas).join(', '),
  });

  // ----------------------------------------------------------------------------------------- pu-ct-1 · sumar y restar por columnas
  const vale = v => 100 * R(v.c) + 10 * R(v.d) + R(v.u);
  XG.figura('ct-arma-billetes', {
    ini: () => ({ c: 0, d: 0, u: 0 }),
    manijas: p => [{ k: 'c', min: 0, max: p.maxC, paso: 1, et: 'billetes de 100' }, { k: 'd', min: 0, max: p.maxD, paso: 1, et: 'billetes de 10' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'monedas de 1' }],
    ok: (v, p) => vale(v) === p.meta,
    sol(p) { for (let c = Math.min(p.maxC, Math.floor(p.meta / 100)); c >= 0; c--) { const r = p.meta - 100 * c, d = Math.min(p.maxD, Math.floor(r / 10)), u = r - 10 * d; if (u <= 9) return { c, d, u }; } return null; },
    texto: p => { const s = GAMES['ct-arma-billetes'].solve(p); return `${s.c} de 100, ${s.d} de 10 y ${s.u} de 1`; }, alto: () => 270, ms: 900, pie: 'Mueve las tres filas.',
    dib(v, K, p, f) {
      let h = rango(R(v.c)).map(i => K.r(12 + i * 50, 8, 44, 24, 'fg', 4) + K.t(34 + i * 50, 25, '100', 's')).join('');
      h += rango(R(v.d)).map(i => { const x = 12 + (i % 10) * 30, y = 40 + Math.floor(i / 10) * 24; return K.r(x, y, 26, 19, 'fa', 3) + K.t(x + 13, y + 14, '10', 's'); }).join('');
      h += rango(R(v.u)).map(i => K.c(22 + i * 24, 102, 10, 'ff') + K.t(22 + i * 24, 107, '1', 's')).join('');
      return h + K.f(f, K.t(328, 26, vale(v), 'b ta', 'end'));
    },
    aviso: (v, p) => { const t = vale(v), d = Math.abs(t - p.meta); return `Así tienes ${t}: ${t < p.meta ? 'faltan' : 'sobran'} ${d}.`; },
    bien: v => `${R(v.c)} de 100, ${R(v.d)} de 10 y ${R(v.u)} de 1 suman ${vale(v)}.`,
  });

  XG.cuenta('ct-valor-puesto', 62, (K, p) => p.digs.map((t, i) => { const x = R(170 + (i - (p.digs.length - 1) / 2) * (324 / p.digs.length)); return K.r(x - 24, 8, 48, 46, 'fc', 8) + K.t(x, 40, t, 'B'); }).join(''));

  // Columnas de centenas, decenas y sueltas con sus piezas.
  const COL = [58, 170, 282];
  const columnas = (K, c, d, u) => ['centenas', 'decenas', 'sueltas'].map((t, i) => K.t(COL[i], 14, t, 's tm')).join('')
    + rango(c).map(i => K.r(COL[0] - 40 + (i % 3) * 28, 24 + Math.floor(i / 3) * 28, 24, 24, 'fg', 3)).join('')
    + rango(d).map(i => K.r(COL[1] - 46 + (i % 10) * 9.4, 24 + Math.floor(i / 10) * 34, 6.5, 28, 'fa', 2)).join('')
    + rango(u).map(i => K.c(COL[2] - 32 + (i % 5) * 16, 29 + Math.floor(i / 5) * 12.5, 5, 'ff')).join('')
    + K.l(114, 20, 114, 118, 'lm d') + K.l(226, 20, 226, 118, 'lm d');
  const funde = (v, p) => { const a = R(v.a), b = R(v.b); return [p.c + b, p.d + a - 10 * b, p.u - 10 * a]; };
  XG.figura('ct-funde-diez', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: p => [{ k: 'a', min: 0, max: 2, paso: 1, et: 'paquetes de diez sueltas', limita: v => p.u - 10 * v.a >= 0 && p.d + v.a - 10 * v.b >= 0 }, { k: 'b', min: 0, max: 2, paso: 1, et: 'paquetes de diez decenas', limita: v => p.d + v.a - 10 * v.b >= 0 }],
    ok: (v, p) => { const [, d, u] = funde(v, p); return u >= 0 && d >= 0 && u < 10 && d < 10; },
    sol: p => { const a = Math.floor(p.u / 10); return { a, b: Math.floor((p.d + a) / 10) }; },
    texto: p => { const [c, d, u] = funde(GAMES['ct-funde-diez'].solve(p), p); return `${c} centenas, ${d} decenas y ${u} sueltas`; }, alto: () => 236, ms: 900, pie: 'Cambia cada grupo de diez por una pieza más grande.',
    dib(v, K, p, f) { const [c, d, u] = funde(v, p); return columnas(K, c, d, u) + [c, d, u].map((n, i) => K.t(COL[i], 134, n, 'b')).join('') + K.f(f, K.t(330, 134, 100 * c + 10 * d + u, 'b ta', 'end')); },
    aviso: (v, p) => { const [, d, u] = funde(v, p); return u > 9 ? `Quedan ${u} sueltas: con diez de ellas se arma otra decena.` : `Quedan ${d} decenas: con diez de ellas se arma una centena.`; },
    bien: (v, p) => { const [c, d, u] = funde(v, p); return `Ninguna columna pasa de 9: el número es ${100 * c + 10 * d + u}.`; },
  });

  const rota = (v, p) => { const k = R(v.k), j = R(v.j); return [p.c - k, p.d + 10 * k - j, p.u + 10 * j]; };
  const justo = p => { const j = Math.max(0, Math.ceil((p.q[2] - p.u) / 10)); return { k: Math.max(0, Math.ceil((p.q[1] - (p.d - j)) / 10)), j }; };
  XG.figura('ct-rompe-diez', {
    ini: () => ({ k: 0, j: 0 }),
    manijas: p => [{ k: 'k', min: 0, max: 2, paso: 1, et: 'centenas que rompes', limita: v => p.c - v.k >= 0 && p.d + 10 * v.k - v.j >= 0 }, { k: 'j', min: 0, max: 2, paso: 1, et: 'decenas que rompes', limita: v => p.d + 10 * v.k - v.j >= 0 }],
    ok: (v, p) => { const s = justo(p); return v.k === s.k && v.j === s.j; }, sol: p => justo(p),
    texto: p => { const s = justo(p); return `se rompen ${s.k} ${s.k === 1 ? 'centena' : 'centenas'} y ${s.j} ${s.j === 1 ? 'decena' : 'decenas'}`; }, alto: () => 256, ms: 900, pie: 'Rompe solo lo necesario para poder quitar.',
    dib(v, K, p, f) {
      const c = rota(v, p);
      return columnas(K, ...c) + c.map((n, i) => K.t(COL[i], 134, `${n}, quitar ${p.q[i]}`, 's') + K.f(f, K.t(COL[i], 151, n >= p.q[i] ? `queda ${n - p.q[i]}` : 'no alcanza', n >= p.q[i] ? 's to' : 's tf'))).join('');
    },
    aviso: (v, p) => { const [, d, u] = rota(v, p); return u < p.q[2] ? `En las sueltas hay ${u} y hay que quitar ${p.q[2]}: rompe una decena.` : d < p.q[1] ? `Hay ${d} decenas y hay que quitar ${p.q[1]}: rompe una centena.` : 'Alcanza, pero rompiste de más: rompe solo lo necesario.'; },
    bien: (v, p) => { const c = rota(v, p); return `Ahora alcanza en cada columna: quedan ${c.reduce((a, n, i) => a + (n - p.q[i]) * 10 ** (2 - i), 0)}.`; },
  });

  // Suma con cifras borradas: «?» marca las casillas, de arriba abajo y de izquierda a derecha.
  const CX = [150, 200, 250], CY = [32, 80, 138];
  const huecos = p => p.filas.flatMap((r, i) => r.map((c, j) => (c === '?' ? [CX[j], CY[i]] : null)).filter(Boolean));
  rotula('ct-cifra-escondida', {
    slots: p => huecos(p).map(([x, y]) => ({ x, y, w: 40, h: 38 })), alto: () => 168,
    fondo: (K, p, f) => rango(3).map(k => K.f(3 * f - k, K.r(CX[2 - k] - 23, 8, 46, 154, 'fn', 10))).join('')
      + p.filas.map((r, i) => r.map((c, j) => (c === '?' ? '' : K.t(CX[j], CY[i] + 9, c, 'B'))).join('')).join('')
      + K.t(100, 89, p.sg, 'b') + K.l(86, 108, 282, 108),
  });
  XG.frases('ct-resta-comprobada');

  // En movimiento: la ficha salta por la recta de 0 a 1000 hasta el resultado.
  XG.tiros('ct-tira-recta', {
    perilla: () => ({ et: 'Número donde cae', min: 0, max: 100, cara: v => v * 10, lee: v => `${v * 10}` }), meta: t => t.r / 10, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = n => 22 + n * 0.296;
      let h = K.t(170, 28, t.s, 'B ta') + K.l(14, 104, 326, 104);
      for (let n = 0; n <= 1000; n += 100) h += K.l(X(n), n % 200 ? 100 : 96, X(n), n % 200 ? 108 : 112, 'lm') + (n % 200 ? '' : K.t(X(n), 130, n, 's tm'));
      if (v == null) return h + K.c(X(0), 104, 8, 'fa');
      const n = v * 10, x = X(n * f);
      return h + K.c(x, 104 - 46 * Math.sin(Math.PI * f), 8, f >= 1 ? (n === t.r ? 'fo' : 'ff') : 'fa') + K.f(f >= 1 ? 1 : 0, K.t(Math.max(30, Math.min(310, x)), 82, n, 'b'));
    },
    falla: (t, v) => t.e?.[v * 10] || (v * 10 > t.r ? `Cayó en ${v * 10}: te pasaste.` : `Cayó en ${v * 10}: te quedaste corto.`),
    cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira hasta el resultado y suelta: la ficha salta.',
  });

  // ---------------------------------------------------------------------------------------------- pu-ct-2 · tablas y multiplicación
  const OX = 70, OY = 14, U = 18;
  XG.figura('ct-estira-rectangulo', {
    ini: () => ({ w: 1, h: 1 }),
    manijas: () => [{ k: ['w', 'h'], min: [1, 1], max: [10, 10], paso: [1, 1], en: v => [OX + v.w * U, OY + v.h * U], de: (x, y) => [(x - OX) / U, (y - OY) / U] }],
    ok: (v, p) => v.w * v.h === p.n && v.w > v.h && v.h > 1,
    sol(p) { for (let h = 2; h <= 10; h++) for (let w = h + 1; w <= 10; w++) if (w * h === p.n) return { w, h }; return null; },
    texto: p => { const s = GAMES['ct-estira-rectangulo'].solve(p); return `${s.h} filas de ${s.w}`; }, alto: () => 228, ms: 900, pie: 'Arrastra la esquina que brilla.',
    dib(v, K, p, f) {
      const w = R(v.w), h = R(v.h);
      let s = rango(11).map(i => K.l(OX + i * U, OY, OX + i * U, OY + 10 * U, 'ls') + K.l(OX, OY + i * U, OX + 10 * U, OY + i * U, 'ls')).join('');
      s += K.r(OX, OY, v.w * U, v.h * U, 'fa', 2) + rango(w - 1).map(i => K.l(OX + (i + 1) * U, OY, OX + (i + 1) * U, OY + h * U, 'lr')).join('') + rango(h - 1).map(i => K.l(OX, OY + (i + 1) * U, OX + w * U, OY + (i + 1) * U, 'lr')).join('');
      return s + K.t(OX + 5 * U, OY + 10 * U + 24, `${w} de ancho`, 's ta') + K.t(OX - 8, OY + 5 * U, `${h} filas`, 's tg', 'end') + K.f(f, K.t(296, 110, w * h, 'B ta'));
    },
    aviso: (v, p) => (v.w * v.h !== p.n ? `Ese rectángulo tiene ${v.w * v.h} casillas y se piden ${p.n}.` : v.h < 2 ? 'Una sola fila no vale: se piden al menos dos.' : 'Tiene las casillas, pero debe ser más ancho que alto.'),
    bien: v => `${v.h} filas de ${v.w} son ${v.w * v.h} casillas.`,
  });

  const SR = i => [i % 2 ? 254 : 86, 32 + Math.floor(i / 2) * 60];
  XG.marca('ct-todos-rectangulos', {
    sitios: p => p.casos.map((_, i) => ({ x: SR(i)[0], y: SR(i)[1], w: 160, h: 54 })), alto: p => Math.ceil(p.casos.length / 2) * 60 + 6,
    nombre: (p, i) => `${p.casos[i][0]} filas de ${p.casos[i][1]}`,
    cara(K, p, i) { const [x, y] = SR(i), [a, b] = p.casos[i], c = Math.min(84 / b, 40 / a, 6), x0 = x - 12, y0 = y - a * c / 2; return K.t(x - 46, y + 5, `${a} × ${b}`) + K.r(x0, y0, b * c, a * c, 'fa', 1) + rango(b - 1).map(j => K.l(x0 + (j + 1) * c, y0, x0 + (j + 1) * c, y0 + a * c, 'lr')).join('') + rango(a - 1).map(j => K.l(x0, y0 + (j + 1) * c, x0 + b * c, y0 + (j + 1) * c, 'lr')).join(''); },
    sol: p => rango(p.casos.length).filter(i => p.casos[i][0] * p.casos[i][1] === p.n),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.casos[k][0] * p.casos[k][1] !== p.n); return i >= 0 ? `${p.casos[i][0]} × ${p.casos[i][1]} son ${p.casos[i][0] * p.casos[i][1]} casillas, no ${p.n}.` : 'Falta alguno: mira también los acostados y los muy largos.'; },
    bien: p => p.ok, texto: p => p.casos.filter(([a, b]) => a * b === p.n).map(([a, b]) => `${a} × ${b}`).join(', '), pie: 'Toca todos los rectángulos pedidos. Otro toque los quita.',
  });

  const TX = c => 127 + c * 72, TY = r => 64 + r * 44;
  rotula('ct-tabla-huecos', {
    slots: p => p.huecos.map(([r, c]) => ({ x: TX(c), y: TY(r), w: 54, h: 36 })), metas: p => p.huecos.map(([r, c]) => String(p.filas[r] * p.cols[c])), alto: p => p.filas.length * 44 + 48,
    fondo: (K, p, f) => K.t(58, 24, '×', 'b tm') + p.cols.map((c, j) => K.t(TX(j), 24, c, 'b ta')).join('') + p.filas.map((n, r) => K.t(58, TY(r) + 6, n, 'b tg') + p.cols.map((c, j) => K.r(TX(j) - 33, TY(r) - 21, 66, 42, 'fn', 8) + (p.huecos.some(([a, b]) => a === r && b === j) ? K.f(f, K.r(TX(j) - 33, TY(r) - 21, 66, 42, 'fa', 8)) : K.t(TX(j), TY(r) + 6, n * c))).join('')).join('') + K.l(36, 38, 330, 38, 'lm') + K.l(82, 10, 82, TY(p.filas.length - 1) + 22, 'lm'),
  });

  // Tres montones: la misma fila de arriba, cada vez el doble de columnas.
  XG.cuenta('ct-dobla-tabla', 80, (K, p) => p.g.map((g, i) => { const x = 170 + (i - 1) * 108; return rango(g).map(c => rango(p.b).map(r => K.c(x - (g - 1) * 4.2 + c * 8.4, 8 + r * 7.4, 2.9, i === 2 ? 'fg' : 'fa')).join('')).join('') + K.t(x, 76, `${g} × ${p.b}`, 's'); }).join(''));

  const partes = n => [n - (n % 10), n % 10];
  const BX = [26, 226, 316], BY = [30, 134, 186];
  rotula('ct-bloques-producto', {
    slots: () => [[126, 82], [271, 82], [126, 160], [271, 160]].map(([x, y]) => ({ x, y, w: 62, h: 36 })).concat({ x: 170, y: 218, w: 84, h: 38 }),
    metas: p => { const [at, au] = partes(p.a), [bt, bu] = partes(p.b); return [at * bt, at * bu, au * bt, au * bu, p.a * p.b].map(String); }, alto: () => 242,
    fondo(K, p, f) {
      const [at, au] = partes(p.a), [bt, bu] = partes(p.b);
      const caja = (i, j, cl) => K.r(BX[j], BY[i], BX[j + 1] - BX[j], BY[i + 1] - BY[i], cl, 3);
      return [[0, 0], [0, 1], [1, 0], [1, 1]].map(([i, j], k) => caja(i, j, 'fc') + K.f(4 * f - k, caja(i, j, k % 3 ? 'fg' : 'fa'))).join('')
        + K.t(126, 22, bt, 'ta') + K.t(271, 22, bu, 'ta') + K.t(20, 87, at, 'tg', 'end') + K.t(20, 165, au, 'tg', 'end') + K.t(114, 223, 'total', 's tm', 'end');
    },
  });

  rotula('ct-producto-dos-cifras', {
    slots: () => [{ x: 244, y: 106, w: 84, h: 38 }, { x: 244, y: 152, w: 84, h: 38 }, { x: 244, y: 210, w: 84, h: 38 }],
    metas: p => [p.a * (p.b % 10), p.a * (p.b - (p.b % 10)), p.a * p.b].map(String), alto: () => 234,
    fondo: (K, p, f) => K.t(274, 34, p.a, 'B', 'end') + K.t(274, 68, `× ${p.b}`, 'B', 'end') + K.l(178, 80, 306, 80) + K.l(178, 180, 306, 180)
      + K.t(188, 111, `${p.a} × ${p.b % 10}`, '', 'end') + K.t(188, 157, `${p.a} × ${p.b - (p.b % 10)}`, '', 'end') + K.t(188, 215, 'se suman', 's tm', 'end') + K.f(f, K.r(196, 83, 96, 94, 'fn', 8)),
  });

  XG.tiros('ct-lanza-tablas', {
    perilla: () => ({ et: 'Casillas que lanzas', min: 0, max: 100, cara: v => v, lee: v => `${v}` }), meta: t => t.r, alto: 178, ms: 1500,
    dib(t, v, K, p, f) {
      const n = v == null ? 0 : R(v * f), filas = Math.max(t.a, Math.ceil((v || 0) / t.b)), s = Math.min(14, 134 / filas, 280 / t.b), x0 = 170 - t.b * s / 2;
      return K.r(x0 - 3, 7, t.b * s + 6, t.a * s + 6, 'fn', 4) + rango(n).map(i => K.c(x0 + (i % t.b + 0.5) * s, 10 + (Math.floor(i / t.b) + 0.5) * s, s * 0.36, i < t.r ? (f >= 1 && v === t.r ? 'fo' : 'fa') : 'ff')).join('')
        + K.t(170, 168, `${t.a} filas de ${t.b}`, 'ta');
    },
    falla: (t, v) => (v > t.r ? `${v} no cabe en el rectángulo: se pasó.` : `Con ${v} quedan casillas vacías.`), cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira hasta el producto y suelta: caen las casillas.',
  });

  // -------------------------------------------------------------------------------------------------------- pu-ct-3 · dividir
  XG.figura('ct-reparte-platos', {
    ini: () => ({ a: 0 }), manijas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, et: 'galletas en cada plato', limita: v => v.a * p.k <= p.n }],
    ok: (v, p) => v.a === Math.floor(p.n / p.k), sol: p => ({ a: Math.floor(p.n / p.k) }), texto: p => `${Math.floor(p.n / p.k)} por plato y sobran ${p.n % p.k}`, alto: () => 220, ms: 900, pie: 'Reparte lo máximo posible, igual en cada plato.',
    dib(v, K, p, f) {
      const a = R(v.a), w = Math.min(72, 320 / p.k), queda = p.n - a * p.k;
      let h = rango(p.k).map(i => { const x = 170 + (i - (p.k - 1) / 2) * (w + 6); return K.r(x - w / 2, 8, w, 66, 'fn', 22) + rango(a).map(j => K.c(x - 16 + (j % 3) * 16, 24 + Math.floor(j / 3) * 16, 6, j * p.k + i < p.n ? 'fg' : 'fn')).join(''); }).join('');
      h += K.t(20, 94, 'en el montón', 's tm', 'start') + rango(queda).map(i => K.c(24 + (i % 16) * 19, 110 + Math.floor(i / 16) * 18, 6, 'fa')).join('');
      return h + K.f(f, K.t(320, 94, queda < 0 ? `faltan ${-queda}` : `quedan ${queda}`, 's tg', 'end'));
    },
    aviso: (v, p) => (v.a * p.k > p.n ? `Para poner ${v.a} en cada plato se necesitan ${v.a * p.k} y solo hay ${p.n}.` : `Quedan ${p.n - v.a * p.k} en el montón: alcanza para una más en cada plato.`), bien: (v, p) => `${v.a} en cada plato y sobran ${p.n - v.a * p.k}, que no alcanzan para otra vuelta.`,
  });

  XG.figura('ct-arma-grupos', {
    ini: () => ({ g: 0 }), manijas: p => [{ k: 'g', min: 0, max: p.max, paso: 1, et: 'grupos armados', limita: v => v.g * p.d <= p.n }],
    ok: (v, p) => v.g === Math.floor(p.n / p.d), sol: p => ({ g: Math.floor(p.n / p.d) }), texto: p => `${Math.floor(p.n / p.d)} grupos y sobran ${p.n % p.d}`, alto: () => 214, ms: 900, pie: 'Arma todos los grupos completos que se pueda.',
    dib(v, K, p, f) {
      const g = R(v.g);
      return rango(p.n).map(i => { const x = 35 + (i % 10) * 30, y = 18 + Math.floor(i / 10) * 25, k = Math.floor(i / p.d), en = k < g; return K.c(x, y, 9, en ? (k % 2 ? 'fg' : 'fa') : 'fc') + (en ? K.t(x, y + 4, k + 1, 's') : ''); }).join('')
        + K.t(24, 140, `grupos de ${p.d}: ${g}`, 's ta', 'start') + K.f(f, K.t(316, 140, g * p.d > p.n ? `faltan ${g * p.d - p.n}` : `sueltas: ${p.n - g * p.d}`, 's tg', 'end'));
    },
    aviso: (v, p) => (v.g * p.d > p.n ? `${v.g} grupos de ${p.d} piden ${v.g * p.d} y solo hay ${p.n}: el último queda incompleto.` : `Quedan ${p.n - v.g * p.d} sueltas: todavía sale otro grupo de ${p.d}.`), bien: (v, p) => `${v.g} grupos de ${p.d} y sobran ${p.n - v.g * p.d}.`,
  });

  // División larga de un número de tres cifras entre una: cada paso reparte una columna y «baja» la siguiente.
  const larga = (n, d) => { const c = String(n).split('').map(Number), q1 = Math.floor(c[0] / d), p2 = (c[0] % d) * 10 + c[1], q2 = Math.floor(p2 / d), p3 = (p2 % d) * 10 + c[2], q3 = Math.floor(p3 / d); return [q1, p2, q2, p3, q3, p3 % d].map(String); };
  rotula('ct-division-larga', {
    slots: () => [{ x: 224, y: 30, w: 38, h: 38 }, { x: 250, y: 108, w: 56, h: 38 }, { x: 268, y: 30, w: 38, h: 38 }, { x: 250, y: 154, w: 56, h: 38 }, { x: 312, y: 30, w: 38, h: 38 }, { x: 250, y: 200, w: 56, h: 38 }],
    metas: p => larga(p.n, p.d), alto: () => 224,
    fondo(K, p, f) { const c = String(p.n).split(''); return c.map((t, i) => K.t(36 + i * 34, 40, t, 'B') + K.f(3 * f - i, K.r(21 + i * 34, 14, 30, 36, 'fn', 8))).join('') + K.t(160, 38, `÷ ${p.d}`, 'b ta') + K.t(268, 66, 'cociente', 's tm') + K.t(214, 113, `sobra, y baja el ${c[1]}:`, '', 'end') + K.t(214, 159, `sobra, y baja el ${c[2]}:`, '', 'end') + K.t(214, 205, 'al final sobra:', '', 'end'); },
  });
  XG.cuenta('ct-devuelve-dividendo', 56, (K, p) => K.t(170, 24, p.s, 'ta') + K.t(170, 46, p.s2, 's tm'));
  XG.frases('ct-division-comprobada');
  XG.renglones('ct-que-hago-residuo', { w: 52, x: 296 });

  XG.tiros('ct-lanza-cociente', {
    perilla: () => ({ et: 'Grupos completos', min: 0, max: 20, cara: v => v, lee: v => `${v}` }), meta: t => t.r, alto: 150, ms: 1600,
    dib(t, v, K, p, f) {
      const u = 280 / t.n, k = v == null ? 0 : v * f;
      let h = K.t(170, 28, `${t.n} en grupos de ${t.d}`, 'b ta') + K.r(24, 56, 280, 40, 'fn', 4);
      for (let i = 0; i < Math.ceil(k - 1e-9); i++) { const a = i * t.d * u, w = Math.min(1, k - i) * t.d * u, pasa = (i + 1) * t.d > t.n; h += K.r(24 + a + 0.5, 60, w - 1, 32, pasa ? 'ff' : i % 2 ? 'fg' : 'fa', 2); }
      return h + K.l(304, 48, 304, 106, 'lg gr') + K.t(304, 124, t.n, 's tg') + K.t(24, 124, '0', 's tm') + (v != null && f >= 1 ? K.t(164, 140, `${v} × ${t.d} = ${v * t.d}`, v === t.r ? 's to' : 's tf') : '');
    },
    falla: (t, v) => (v * t.d > t.n ? `${v} grupos de ${t.d} son ${v * t.d}: se pasa de ${t.n}.` : `${v} grupos son ${v * t.d}: sobran ${t.n - v * t.d} y todavía cabe otro.`), cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira hasta el número de grupos y suelta.',
  });

  // ------------------------------------------------------------------------------------------------------- pu-ct-4 · decimales
  const PA = 4, DX = c => 54 + c * 32;   // columna donde está el punto del número de arriba
  const cifras = (K, s, punto, y, cls = 'B') => s.split('').map((c, i) => K.t(DX(punto - s.indexOf('.') + i), y, c, cls)).join('');
  XG.figura('ct-alinea-puntos', {
    ini: p => ({ k: PA + (p.a.length - p.a.indexOf('.')) - (p.b.length - p.b.indexOf('.')) }),   // las últimas cifras, una debajo de otra
    manijas: () => [{ k: 'k', min: 2, max: 6, paso: 1, et: 'mueve el número de abajo', rot: () => '↔' }],
    ok: v => v.k === PA, sol: () => ({ k: PA }), texto: p => `punto debajo de punto: la suma es ${p.suma}`, alto: () => 200, ms: 900, pie: 'Desliza el número de abajo.',
    dib(v, K, p, f) {
      const k = R(v.k);
      return cifras(K, p.a, PA, 42) + cifras(K, p.b, v.k, 88) + K.t(28, 88, '+', 'b') + K.l(20, 102, 322, 102)
        + K.f(f, k === PA ? cifras(K, p.suma, PA, 136, 'B to') : K.t(170, 134, 'columnas mezcladas', 'tf'));
    },
    aviso: () => 'Quedaron mezclados décimos con unidades: pon un punto justo debajo del otro.', bien: (v, p) => `Cada cifra con las de su mismo tamaño: ${p.a} + ${p.b} = ${p.suma}.`,
  });

  const PIEZAS = [5000, 1000, 100, 50], KS = ['a', 'b', 'c', 'e'];
  const cambio = p => R((p.paga - p.vale) * 1000);
  const justaDevuelta = p => { let r = cambio(p); const s = {}; PIEZAS.forEach((v, i) => { const n = Math.min(p.max[i], Math.floor(r / v)); s[KS[i]] = n; r -= n * v; }); return s; };
  const suma = v => PIEZAS.reduce((s, x, i) => s + x * R(v[KS[i]]), 0), cuantas = v => KS.reduce((s, k) => s + R(v[k]), 0);
  XG.figura('ct-devuelta-monedas', {
    ini: () => ({ a: 0, b: 0, c: 0, e: 0 }),
    manijas: p => ['billetes de 5 mil', 'billetes de 1 mil', 'monedas de 0.1 mil', 'monedas de 0.05 mil'].map((et, i) => ({ k: KS[i], min: 0, max: p.max[i], paso: 1, et })),
    ok: (v, p) => suma(v) === cambio(p) && cuantas(v) === cuantas(justaDevuelta(p)), sol: justaDevuelta,
    texto: p => { const s = justaDevuelta(p); return PIEZAS.map((x, i) => (s[KS[i]] ? `${s[KS[i]]} de ${N(x / 1000)}` : '')).filter(Boolean).join(', ') + ' (mil)'; }, alto: () => 290, ms: 900, pie: 'Arma la devuelta con la menor cantidad de piezas.',
    dib(v, K, p, f) {
      let h = K.t(170, 15, `compra ${p.vale} mil, pagas ${p.paga} mil`, 's ta');
      h += rango(R(v.a)).map(i => K.r(10 + i * 46, 28, 42, 24, 'fg', 4) + K.t(31 + i * 46, 45, '5', 's')).join('') + rango(R(v.b)).map(i => K.r(158 + i * 34, 28, 30, 24, 'fa', 4) + K.t(173 + i * 34, 45, '1', 's')).join('');
      h += rango(R(v.c)).map(i => K.c(22 + i * 22, 72, 10, 'ff') + K.t(22 + i * 22, 76, '.1', 's')).join('') + rango(R(v.e)).map(i => K.c(240 + i * 30, 72, 13, 'fc') + K.t(240 + i * 30, 76, '.05', 's')).join('');
      return h + K.f(f, K.t(170, 100, `entregas ${N(suma(v) / 1000)} mil`, suma(v) === cambio(p) ? 's to' : 's tf'));
    },
    aviso: (v, p) => { const t = suma(v), d = N(Math.abs(t - cambio(p)) / 1000); return t === cambio(p) ? 'El valor es justo, pero se puede con menos piezas: usa primero las grandes.' : `Entregas ${N(t / 1000)} mil: ${t < cambio(p) ? 'faltan' : 'sobran'} ${d} mil.`; },
    bien: (v, p) => `La devuelta es ${N(cambio(p) / 1000)} mil, con ${cuantas(v)} piezas.`,
  });

  // Rectángulo de a × b (una cifra entera y una decimal), cortado en enteros y décimos. 110 puntos por unidad.
  const ent = x => [Math.floor(x), R((x - Math.floor(x)) * 10) / 10];
  rotula('ct-area-decimales', {
    slots(p) { const [at] = ent(p.a), [bt] = ent(p.b), x = [36 + bt * 55, 36 + bt * 110 + ent(p.b)[1] * 55], y = [28 + at * 55, 28 + at * 110 + ent(p.a)[1] * 55]; return [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => ({ x: R(x[i]), y: R(y[j]), w: 44, h: 36 })).concat({ x: 170, y: 218, w: 84, h: 38 }); },
    metas: p => { const [at, au] = ent(p.a), [bt, bu] = ent(p.b); return [at * bt, at * bu, au * bt, au * bu, p.a * p.b].map(N); }, alto: () => 242,
    fondo(K, p, f) {
      const [at, au] = ent(p.a), [bt, bu] = ent(p.b), W = p.b * 110, H = p.a * 110, xm = 36 + bt * 110, ym = 28 + at * 110;
      let h = [[36, 28, xm - 36, ym - 28], [xm, 28, 36 + W - xm, ym - 28], [36, ym, xm - 36, 28 + H - ym], [xm, ym, 36 + W - xm, 28 + H - ym]].map(([x, y, w, a], k) => K.r(x, y, w, a, 'fc', 2) + K.f(4 * f - k, K.r(x, y, w, a, k % 3 ? 'fg' : 'fa', 2))).join('');
      h += rango(R(p.b * 10) - 1).map(i => K.l(36 + (i + 1) * 11, 28, 36 + (i + 1) * 11, 28 + H, 'ls')).join('') + rango(R(p.a * 10) - 1).map(i => K.l(36, 28 + (i + 1) * 11, 36 + W, 28 + (i + 1) * 11, 'ls')).join('');
      return h + K.l(xm, 24, xm, 28 + H, 'gr') + K.l(32, ym, 36 + W, ym, 'gr') + K.t(36 + bt * 55, 18, bt, 'ta') + K.t(xm + bu * 55, 18, N(bu), 'ta') + K.t(28, 33 + at * 55, at, 'tg', 'end') + K.t(30, ym + au * 55 + 5, N(au), 's tg', 'end') + K.t(114, 223, 'total', 's tm', 'end');
    },
  });
  XG.cuenta('ct-reparte-decimales', 56, (K, p) => rango(p.n).map(i => { const x = 170 + (i - (p.n - 1) / 2) * 34; return K.c(x, 18, 9, 'fa') + K.r(x - 10, 30, 20, 16, 'fa', 7); }).join(''));
  XG.renglones('ct-punto-estima', { w: 70, x: 282 });
  XG.frases('ct-compara-decimales');

  XG.tiros('ct-lanza-decimal', {
    perilla: () => ({ et: 'Número donde cae', min: 0, max: 100, cara: v => N(v / 20), lee: v => N(v / 20) }), meta: t => R(t.r * 20), alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = n => 20 + n * 60;
      let h = K.t(170, 28, t.s, 'B ta') + K.l(12, 104, 328, 104);
      for (let i = 0; i <= 50; i++) h += K.l(X(i / 10), i % 10 ? 101 : 95, X(i / 10), i % 10 ? 107 : 113, 'lm') + (i % 10 ? '' : K.t(X(i / 10), 131, i / 10, 's tm'));
      if (v == null) return h + K.c(X(0), 104, 7, 'fa');
      const n = v / 20, x = X(n * f);
      return h + K.c(x, 104 - 46 * Math.sin(Math.PI * f), 7, f >= 1 ? (v === R(t.r * 20) ? 'fo' : 'ff') : 'fa') + K.f(f >= 1 ? 1 : 0, K.t(Math.max(30, Math.min(310, x)), 80, N(n), 'b'));
    },
    falla: (t, v) => t.e?.[N(v / 20)] || (v / 20 > t.r ? `Cayó en ${N(v / 20)}: te pasaste.` : `Cayó en ${N(v / 20)}: te quedaste corto.`),
    cuenta: t => `$${t.c} = ${N(t.r)}$`, pie: 'Estira hasta el resultado y suelta: la ficha salta.',
  });
})();
