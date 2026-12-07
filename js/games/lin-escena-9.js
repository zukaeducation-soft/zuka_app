// Álgebra Lineal · juegos de la lección lin-9 «Programación lineal en el plano» (spec 2026-12-07-curso-algebra-lineal).
// Las restricciones son semiplanos, la región factible es su intersección y el óptimo de una función lineal está en un vértice:
// se traduce un enunciado, se busca un vértice, se desliza la recta de nivel, se gira el objetivo hasta empatar dos vértices,
// se evalúa una tabla de vértices, se minimiza un costo y, en movimiento, se avanza por un rayo hasta tocar el borde.
// Armazones de figura-kit.js dibujados con el kit LK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const sg = n => LK.menos(String(n));
  const r2 = x => Math.round(x * 100) / 100;
  const co = a => (a === 1 ? '' : sg(a));
  const lhs = r => (r[0] && r[1] ? `${co(r[0])}x + ${co(r[1])}y` : r[0] ? `${co(r[0])}x` : `${co(r[1])}y`);
  // Restricción [a, b, c] es ax + by ≤ c; con un cuarto elemento '≥' es ax + by ≥ c. Siempre x ≥ 0, y ≥ 0.
  const val = (r, x, y) => r[0] * x + r[1] * y;
  const cumple1 = (r, x, y) => (r[3] === '≥' ? val(r, x, y) >= r[2] - 1e-9 : val(r, x, y) <= r[2] + 1e-9);
  const cumple = (rs, x, y) => x >= -1e-9 && y >= -1e-9 && rs.every(r => cumple1(r, x, y));
  // Región factible (recortada a la caja del plano) como polígono ordenado.
  const region = (rs, P) => {
    const L = [...rs.map(r => [r[0], r[1], r[2]]), [1, 0, 0], [0, 1, 0], [1, 0, P.x1], [0, 1, P.y1]], pts = [];
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const [a, b, c] = L[i], [d, e, f] = L[j], D = a * e - b * d;
      if (Math.abs(D) < 1e-9) continue;
      const x = (c * e - b * f) / D, y = (a * f - c * d) / D;
      if (x <= P.x1 + 1e-9 && y <= P.y1 + 1e-9 && cumple(rs, x, y) && !pts.some(q => Math.hypot(q[0] - x, q[1] - y) < 1e-6)) pts.push([x, y]);
    }
    const cx = pts.reduce((s, q) => s + q[0], 0) / pts.length, cy = pts.reduce((s, q) => s + q[1], 0) / pts.length;
    return pts.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx));
  };
  // Tramo visible de la recta ax + by = c dentro de la caja del plano.
  const tramo = (P, a, b, c) => {
    const q = [], m = (x, y) => { if (x >= P.x0 - 1e-9 && x <= P.x1 + 1e-9 && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9 && !q.some(u => Math.hypot(u[0] - x, u[1] - y) < 1e-6)) q.push([x, y]); };
    if (Math.abs(b) > 1e-9) { m(P.x0, (c - a * P.x0) / b); m(P.x1, (c - a * P.x1) / b); }
    if (Math.abs(a) > 1e-9) { m((c - b * P.y0) / a, P.y0); m((c - b * P.y1) / a, P.y1); }
    return q.length > 1 ? q.slice(0, 2) : null;
  };
  const linea = (K, P, a, b, c, cls) => { const t = tramo(P, a, b, c); return t ? K.l(P.X(t[0][0]), P.Y(t[0][1]), P.X(t[1][0]), P.Y(t[1][1]), cls) : ''; };
  // Plano con la región sombreada y cada restricción con su nombre junto a la recta.
  // Cada recta lleva su nombre cerca de su extremo de la derecha (o el de arriba, si es vertical); cl da su trazo.
  const escena = (K, P, rs, et = [], cls = 'fho', sin = false, cl = []) => {
    let h = LK.rejilla(K, P, { cada: 2, sin });
    const R = region(rs, P);
    if (R.length > 2) h += K.p(R.map(([x, y]) => [P.X(x), P.Y(y)]), cls);
    rs.forEach((r, i) => {
      h += linea(K, P, r[0], r[1], r[2], `${cl[i] || 'lm'} gr`);
      const t = tramo(P, r[0], r[1], r[2]);
      if (t && et[i]) { const k = Math.abs(t[0][0] - t[1][0]) < 1e-6 ? (t[0][1] > t[1][1] ? 0 : 1) : (t[0][0] > t[1][0] ? 0 : 1), q = t[k], o = t[1 - k], m = [o[0] + 0.85 * (q[0] - o[0]), o[1] + 0.85 * (q[1] - o[1])]; h += K.t(P.X(m[0]) + 5, P.Y(m[1]) - 5, et[i], 's tm', 'start'); }
    });
    return h;
  };
  const verts = (rs, P) => region(rs, { ...P, x1: 1e6, y1: 1e6 }).filter(([x, y]) => x < 1e5 && y < 1e5);

  // ------------------------------------------------------------------- traducir un enunciado a desigualdades
  //   params { col: [nombre x, nombre y], rec: [[nombre, ax, by, hay] × 2], metas: [a₁, c₁, b₂, c₂], fichas, mira, trampas, ok }
  const PT = LK.plano({ x0: 0, x1: 8, y0: 0, y1: 9 }, 264, 238, 8);
  XG.rotula('ls-x-traduce', {
    slots: () => [{ x: 98, y: 146, w: 40, h: 28 }, { x: 226, y: 146, w: 44, h: 28 }, { x: 146, y: 190, w: 40, h: 28 }, { x: 226, y: 190, w: 44, h: 28 }],
    fichas: p => p.fichas, metas: p => p.metas,
    texto: p => `${p.rec[0][0]}: $${p.metas[0]}x + y \\le ${p.metas[1]}$; ${p.rec[1][0]}: $x + ${p.metas[2]}y \\le ${p.metas[3]}$`,
    alto: () => 250,
    fondo(K, p, f) {
      const [r1, r2] = p.rec;
      let h = K.t(16, 22, `x = ${p.col[0]},  y = ${p.col[1]}`, 's tg', 'start')
        + K.t(150, 48, 'uno de x', 's tm') + K.t(220, 48, 'uno de y', 's tm') + K.t(296, 48, 'hay', 's tm')
        + p.rec.map((r, i) => K.t(16, 74 + i * 24, r[0], 's ta', 'start') + K.t(150, 74 + i * 24, String(r[1]), 's') + K.t(220, 74 + i * 24, String(r[2]), 's') + K.t(296, 74 + i * 24, String(r[3]), 's tg')).join('')
        + K.l(10, 112, 330, 112, 'ls')
        + K.t(16, 151, `${r1[0]}:`, 's tm', 'start') + K.t(122, 151, 'x  +  y  ≤', 'ta', 'start')
        + K.t(16, 195, `${r2[0]}:`, 's tm', 'start') + K.t(98, 195, 'x  +', 'ta', 'start') + K.t(170, 195, 'y  ≤', 'ta', 'start');
      const rs = [[+p.metas[0], 1, +p.metas[1]], [1, +p.metas[2], +p.metas[3]]];
      return h + K.f(f, escena(K, PT, rs, [], 'fho', true) + K.t(296, 158, 'región', 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- un vértice: dos restricciones agotadas
  // Se arrastra el punto por la rejilla hasta el vértice donde se agotan las dos restricciones pedidas.
  //   v { x, y }   params { rs, et: nombres, par: [i, j], ini, mira, ok }
  const PV = LK.plano({ x0: 0, x1: 9, y0: 0, y1: 7 }, 28, 196, 20);
  const corta = (r, s) => { const D = r[0] * s[1] - r[1] * s[0]; return [(r[2] * s[1] - r[1] * s[2]) / D, (r[0] * s[2] - r[2] * s[0]) / D]; };
  XG.figura('ls-x-vertice', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [0, 0], max: [9, 7], paso: 1, en: v => [PV.X(v.x), PV.Y(v.y)], de: (x, y) => [(x - 28) / 20, (196 - y) / 20] }],
    ok: (v, p) => { const [a, b] = corta(p.rs[p.par[0]], p.rs[p.par[1]]); return v.x === a && v.y === b; },
    sol: p => { const [x, y] = corta(p.rs[p.par[0]], p.rs[p.par[1]]); return { x, y }; },
    texto: p => { const [x, y] = corta(p.rs[p.par[0]], p.rs[p.par[1]]); return `$(${x}, ${y})$`; },
    alto: () => 214, pie: 'Arrastra el punto por la rejilla.',
    dib(v, K, p, f) {
      const x = Math.round(v.x), y = Math.round(v.y);
      let h = escena(K, PV, p.rs, [], 'fh', false, ['la', 'lg', 'lo']) + K.c(PV.X(x), PV.Y(y), 7, cumple(p.rs, x, y) ? 'fA' : 'fF');
      h += p.rs.map((r, i) => K.t(214, 30 + i * 22, `${p.et[i]}: ${lhs(r)} ≤ ${r[2]}`, `s ${['ta', 'tg', 'to'][i]}`, 'start')).join('');
      return h + K.f(f, p.rs.map((r, i) => { const s = val(r, x, y), lleno = s === r[2], pasa = s > r[2]; return K.t(214, 112 + i * 22, `${p.et[i]} ${s}/${r[2]}${lleno ? ' agotada' : pasa ? ' se pasa' : ''}`, `s ${pasa ? 'tf' : lleno ? 'to' : 'tm'}`, 'start'); }).join(''));
    },
    lee: (v, p) => `$(${v.x}, ${v.y})$: ${p.rs.map((r, i) => `${p.et[i]} ${val(r, v.x, v.y)} de ${r[2]}`).join(', ')}`,
    aviso: (v, p) => {
      const i = p.rs.findIndex(r => !cumple1(r, v.x, v.y));
      if (i >= 0) return `En (${v.x}, ${v.y}) se pasa el límite de ${p.et[i]}: ${val(p.rs[i], v.x, v.y)} de ${p.rs[i][2]}. Ese plan no se puede hacer.`;
      const ag = p.rs.map((r, k) => (val(r, v.x, v.y) === r[2] ? p.et[k] : null)).filter(Boolean);
      return ag.length ? `Ahí solo se agota${ag.length > 1 ? 'n' : ''} ${ag.join(' y ')}. ${p.mira}` : `(${v.x}, ${v.y}) está dentro de la región: no se agota ningún recurso. ${p.mira}`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- recta de nivel: subir z hasta el último contacto
  //   v { c }   params { rs, z: [p, q], max, paso, c0, mira, ok }
  const PN = LK.plano({ x0: 0, x1: 8, y0: 0, y1: 7 }, 30, 180, 22);
  const zmax = p => Math.max(...verts(p.rs, PN).map(([x, y]) => p.z[0] * x + p.z[1] * y));
  XG.figura('ls-x-nivel', {
    ini: p => ({ c: p.c0 }),
    manijas: p => [{ k: 'c', min: 0, max: p.max, paso: p.paso, et: `z = ${p.z[0]}x + ${p.z[1]}y` }],
    ok: (v, p) => Math.abs(v.c - zmax(p)) < 1e-9,
    sol: p => ({ c: zmax(p) }),
    texto: p => { const V = verts(p.rs, PN), m = zmax(p), o = V.find(([x, y]) => Math.abs(p.z[0] * x + p.z[1] * y - m) < 1e-9); return `$z_{\\max} = ${m}$ en $(${r2(o[0])}, ${r2(o[1])})$`; },
    alto: () => 250, pie: 'Sube z: la recta se corre paralela a sí misma.',
    dib(v, K, p, f) {
      const c = Math.round(v.c / p.paso) * p.paso, V = verts(p.rs, PN), zs = V.map(([x, y]) => p.z[0] * x + p.z[1] * y), m = Math.max(...zs), toca = c <= m + 1e-9;
      let h = escena(K, PN, p.rs, p.et) + linea(K, PN, p.z[0], p.z[1], c, `${toca ? 'la' : 'lf'} gr d`)
        + K.t(332, 24, `${p.z[0]}x + ${p.z[1]}y = ${c}`, toca ? 'ta' : 'tf', 'end') + K.t(332, 44, toca ? 'toca la región' : 'ya no la toca', `s ${toca ? 'tm' : 'tf'}`, 'end');
      return h + K.f(f, V.map(([x, y], i) => K.c(PN.X(x), PN.Y(y), 4.5, zs[i] === m ? 'fO' : 'fM') + (zs[i] ? K.t(PN.X(x) + 6, PN.Y(y) - 6, `${r2(zs[i])}`, `s ${zs[i] === m ? 'to' : 'tm'}`, 'start') : '')).join('')) + K.f(f, K.t(332, 64, `máximo: ${m}`, 's to', 'end'));
    },
    lee: (v, p) => `$${p.z[0]}x + ${p.z[1]}y = ${v.c}$`,
    aviso: (v, p) => (v.c < zmax(p) ? `Con z = ${v.c} la recta todavía cruza la región: hay planes que dan más. ${p.mira}` : `Con z = ${v.c} la recta ya no toca la región: ningún plan da tanto. ${p.mira}`),
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- girar el objetivo hasta que un borde entero sea óptimo
  //   v { p }   params { rs, q (coeficiente fijo de y), borde: [[x, y], [x, y]], max, p0, mira, ok }
  const PE = LK.plano({ x0: 0, x1: 7, y0: 0, y1: 6 }, 30, 172, 24);
  const zE = (p, k, [x, y]) => k * x + p.q * y;
  XG.figura('ls-x-empate', {
    ini: p => ({ p: p.p0 }),
    manijas: p => [{ k: 'p', min: 0, max: p.max, paso: 1, et: `p, en z = px + ${p.q}y` }],
    ok: (v, p) => zE(p, v.p, p.borde[0]) === zE(p, v.p, p.borde[1]) && verts(p.rs, PE).every(w => zE(p, v.p, w) <= zE(p, v.p, p.borde[0])),
    sol: p => { for (let k = 0; k <= p.max; k++) if (zE(p, k, p.borde[0]) === zE(p, k, p.borde[1])) return { p: k }; return { p: 0 }; },
    texto: p => { const k = GAMES['ls-x-empate'].solve(p).p; return `$p = ${k}$: $z = ${zE(p, k, p.borde[0])}$ en los dos vértices`; },
    alto: () => 244, pie: 'Cambia p: la flecha de z gira y la recta de nivel con ella.',
    dib(v, K, p, f) {
      const k = Math.round(v.p), V = verts(p.rs, PE), zs = V.map(w => zE(p, k, w)), m = Math.max(...zs);
      let h = escena(K, PE, p.rs, p.et) + K.l(PE.X(p.borde[0][0]), PE.Y(p.borde[0][1]), PE.X(p.borde[1][0]), PE.Y(p.borde[1][1]), 'lg gr')
        + linea(K, PE, k, p.q, m, 'la d');
      const L = Math.hypot(k, p.q) || 1, o = V[zs.indexOf(m)];
      h += LK.flecha(K, PE.X(o[0]), PE.Y(o[1]), PE.X(o[0]) + k / L * 40, PE.Y(o[1]) - p.q / L * 40, 'la') + K.t(332, 24, `z = ${k}x + ${p.q}y`, 'ta', 'end');
      return h + K.f(f, V.map(([x, y], i) => K.c(PE.X(x), PE.Y(y), 4.5, zs[i] === m ? 'fO' : 'fM') + K.t(PE.X(x) + 6, PE.Y(y) - 7, `${zs[i]}`, `s ${zs[i] === m ? 'to' : 'tm'}`, 'start')).join(''));
    },
    lee: (v, p) => `$z(${p.borde[0].join(', ')}) = ${zE(p, v.p, p.borde[0])}$, $z(${p.borde[1].join(', ')}) = ${zE(p, v.p, p.borde[1])}$`,
    aviso: (v, p) => {
      const a = zE(p, v.p, p.borde[0]), b = zE(p, v.p, p.borde[1]);
      return a === b ? `Los dos vértices empatan, pero otro da más: el borde no es el óptimo. ${p.mira}` : `Con p = ${v.p} gana (${(a > b ? p.borde[0] : p.borde[1]).join(', ')}): ${Math.max(a, b)} contra ${Math.min(a, b)}. ${p.mira}`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- tabla de vértices: evaluar z en cada esquina
  //   params { rs, et, z: [p, q], V: vértices (sin el origen), metas, fichas, mira, trampas, ok }
  const PTV = LK.plano({ x0: 0, x1: 8, y0: 0, y1: 8 }, 24, 190, 19);
  XG.rotula('ls-x-tabla-vertices', {
    slots: p => p.V.map((_, i) => ({ x: 300, y: 62 + i * 38, w: 52, h: 28 })),
    fichas: p => p.fichas, metas: p => p.metas,
    texto: p => p.V.map(([x, y], i) => `$z(${x}, ${y}) = ${p.metas[i]}$`).join(', '),
    alto: () => 222,
    fondo(K, p, f) {
      const zs = p.V.map(([x, y]) => p.z[0] * x + p.z[1] * y), m = Math.max(...zs);
      let h = escena(K, PTV, p.rs, []) + K.t(258, 26, `z = ${p.z[0]}x + ${p.z[1]}y`, 'ta');
      p.V.forEach(([x, y], i) => { h += K.c(PTV.X(x), PTV.Y(y), 4.5, 'fG') + K.t(PTV.X(x) + 6, PTV.Y(y) - 6, String.fromCharCode(65 + i), 's tg', 'start') + K.t(196, 67 + i * 38, `${String.fromCharCode(65 + i)} (${x}, ${y})`, 's tg', 'start') + K.t(262, 67 + i * 38, '→', 's tm'); });
      return h + K.f(f, p.V.map(([x, y], i) => (zs[i] === m ? K.c(PTV.X(x), PTV.Y(y), 9, 'fo') : '')).join('') + K.t(258, 214, `máximo: ${m}`, 's to'));
    },
    aviso: (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; },
    bien: p => p.ok,
  });

  // ------------------------------------------------------------------- minimizar un costo en una región abierta
  //   v { x, y }   params { rs (con '≥'), et, costo: [p, q], ini, mira, ok }
  const PM = LK.plano({ x0: 0, x1: 8, y0: 0, y1: 8 }, 28, 186, 20);
  const cmin = p => verts(p.rs, PM).reduce((b, w) => { const c = p.costo[0] * w[0] + p.costo[1] * w[1]; return c < b[0] ? [c, w] : b; }, [Infinity, null]);
  XG.figura('ls-x-dieta-minimo', {
    ini: p => ({ x: p.ini[0], y: p.ini[1] }),
    manijas: () => [{ k: ['x', 'y'], min: [0, 0], max: [8, 8], paso: 1, en: v => [PM.X(v.x), PM.Y(v.y)], de: (x, y) => [(x - 28) / 20, (186 - y) / 20] }],
    ok: (v, p) => cumple(p.rs, v.x, v.y) && p.costo[0] * v.x + p.costo[1] * v.y === cmin(p)[0],
    sol: p => { const w = cmin(p)[1]; return { x: w[0], y: w[1] }; },
    texto: p => { const [c, w] = cmin(p); return `$(${w[0]}, ${w[1]})$, con costo $${c}$`; },
    alto: () => 206, pie: 'Arrastra el plan por la rejilla.',
    dib(v, K, p, f) {
      const x = Math.round(v.x), y = Math.round(v.y), ok = cumple(p.rs, x, y), c = p.costo[0] * x + p.costo[1] * y;
      let h = escena(K, PM, p.rs, p.et, 'fhg') + K.c(PM.X(x), PM.Y(y), 7, ok ? 'fA' : 'fF')
        + p.rs.map((r, i) => K.t(204, 30 + i * 22, `${p.et[i]}: ${lhs(r)} ≥ ${r[2]}`, 's tm', 'start')).join('')
        + K.t(204, 80, `costo = ${p.costo[0]}x + ${p.costo[1]}y`, 's ta', 'start');
      return h + K.f(f, linea(K, PM, p.costo[0], p.costo[1], c, 'la d') + K.t(204, 110, `este plan: ${c}`, `s ${ok ? 'ta' : 'tf'}`, 'start')
        + verts(p.rs, PM).map((w, j) => K.t(204, 134 + j * 18, `(${w[0]}, ${w[1]}) → ${p.costo[0] * w[0] + p.costo[1] * w[1]}`, 's tm', 'start')).join(''));
    },
    lee: (v, p) => `costo $= ${p.costo[0]} \\cdot ${v.x} + ${p.costo[1]} \\cdot ${v.y} = ${p.costo[0] * v.x + p.costo[1] * v.y}$`,
    aviso: (v, p) => {
      const i = p.rs.findIndex(r => !cumple1(r, v.x, v.y));
      return i >= 0 ? `Con (${v.x}, ${v.y}) falta ${p.et[i]}: da ${val(p.rs[i], v.x, v.y)} y se piden al menos ${p.rs[i][2]}.` : `Ese plan cumple, pero cuesta ${p.costo[0] * v.x + p.costo[1] * v.y}: hay uno más barato. ${p.mira}`;
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: avanzar por un rayo hasta el borde
  // La producción va en una proporción fija (dx, dy); se elige t y al soltar el plan avanza por el rayo.
  //   tiro { q, d: [dx, dy], rs: [[a, b, c] × 2], et, r }
  const PR = LK.plano({ x0: 0, x1: 10, y0: 0, y1: 10 }, 30, 184, 15);
  XG.tiros('ls-x-rayo-produccion', {
    perilla: () => ({ et: 't, veces la proporción', min: 0, max: 8, cara: v => v, lee: v => `t = ${v}` }),
    meta: t => t.r, alto: 200, ms: 1600, pie: 'Fija t y suelta.',
    dib(t, v, K, p, f) {
      const [dx, dy] = t.d, T = (v ?? 0) * Math.min(1, f * 1.3), x = T * dx, y = T * dy, ok = cumple(t.rs, x, y);
      let h = escena(K, PR, t.rs, t.et) + K.l(PR.X(0), PR.Y(0), PR.X(Math.min(10, 10 * dx / Math.max(dx, dy))), PR.Y(Math.min(10, 10 * dy / Math.max(dx, dy))), 'lm d')
        + K.t(192, 24, `plan = t·(${dx}, ${dy})`, 'ta', 'start')
        + t.rs.map((r, i) => K.t(192, 52 + i * 20, `${t.et[i]}: ${lhs(r)} ≤ ${r[2]}`, 's tm', 'start')).join('');
      if (v != null) {
        h += LK.flecha(K, PR.X(0), PR.Y(0), PR.X(x), PR.Y(y), ok ? 'la' : 'lf') + K.c(PR.X(x), PR.Y(y), 6, ok ? 'fA' : 'fF');
        h += K.f(f * 3 - 2, t.rs.map((r, i) => { const s = val(r, v * dx, v * dy); return K.t(192, 110 + i * 20, `${t.et[i]}: ${s} de ${r[2]}`, `s ${s > r[2] ? 'tf' : s === r[2] ? 'to' : 'tm'}`, 'start'); }).join(''));
      }
      return h;
    },
    falla: (t, v) => { const i = t.rs.findIndex(r => val(r, v * t.d[0], v * t.d[1]) > r[2]); return i >= 0 ? `Con t = ${v} se pasa el límite de ${t.et[i]}: ${val(t.rs[i], v * t.d[0], v * t.d[1])} de ${t.rs[i][2]}.` : `Con t = ${v} todavía sobra de todo: se puede avanzar más.`; },
    cuenta: t => `$t = ${t.r}$: plan $(${t.r * t.d[0]}, ${t.r * t.d[1]})$`,
  });
})();
