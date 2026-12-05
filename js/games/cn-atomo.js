// Preicfes · Ciencias · juegos del mundo «icf-cn-atomo» (spec 2026-12-04-ciencias-ejercicios): manipulación directa con
// js/games/tacto-kit.js (XG.tacto, XG.suelta, XG.ensayo); cada juego trae su guía (`guia`).
const CNATOMO = (() => {
  const SIM = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
  const NOM = ['', 'hidrógeno', 'helio', 'litio', 'berilio', 'boro', 'carbono', 'nitrógeno', 'oxígeno', 'flúor', 'neón', 'sodio', 'magnesio', 'aluminio', 'silicio', 'fósforo', 'azufre', 'cloro', 'argón', 'potasio', 'calcio'];
  const R = Math.round, r2 = x => Math.round(x * 100) / 100;
  const zde = z => Math.max(0, Math.min(20, R(z)));
  const carga = c => (c === 0 ? '0' : `${Math.abs(c)}${c > 0 ? '+' : '−'}`);
  const sub = n => (n === 1 ? '' : '₀₁₂₃₄₅₆'[n] || String(n));
  // Capas de un átomo con e electrones: 2, 8, 8 y lo que siga.
  const capas = e => { let q = Math.max(0, R(e)); const out = []; for (const c of [2, 8, 8, 18]) { if (q <= 0) break; out.push(Math.min(c, q)); q -= c; } return out; };
  const noble = e => [2, 10, 18].includes(R(e));
  // El átomo de capas: núcleo, anillos y electrones repartidos (los anillos vecinos giran al revés).
  const atomoD = (K, cx, cy, e, o = {}) => {
    const rs = o.r || [16, 27, 38, 49], cs = capas(e), rot = o.rot || 0, n = Math.max(cs.length, o.min || 1);
    let s = '';
    for (let i = 0; i < n; i++) s += K.arc(cx, cy, rs[i], 0, 360, 'ls');
    cs.forEach((k, i) => { for (let j = 0; j < k; j++) { const [x, y] = K.at(cx, cy, rs[i], 90 + j * 360 / k + rot * (i % 2 ? -1 : 1)); s += K.c(x, y, o.re || 3, 'fA'); } });
    return s + (o.sin ? '' : K.c(cx, cy, o.rn || 9, 'fg') + (o.nuc ? K.t(cx, cy + 4, o.nuc, 's') : ''));
  };
  const riel = (y0, y1, mn, mx) => ({ en: x => y0 + (x - mn) / (mx - mn) * (y1 - y0), de: y => mn + (y - y0) / (y1 - y0) * (mx - mn) });

  // ══ icf-cn-atomo-1 · El átomo y la tabla periódica ══

  // Isótopo e ion a la vez: tres rieles (protones, neutrones, electrones) cambian el átomo dibujado. El error típico se puede
  // armar: mover los protones (deja de ser el elemento). El nombre, la masa y la carga solo salen al comprobar.
  const II = { cx: 104, cy: 116, xs: { p: 222, n: 262, e: 302 }, r: riel(190, 60, 0, 10) };
  const iiSol = p => ({ p: p.p0, n: p.masa - p.p0, e: p.p0 - p.carga });
  XG.tacto('atomo-isotopo-ion', {
    guia: [['drag', 'Sube o baja cada riel: protones, neutrones y electrones. El átomo cambia con ellos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve los tres rieles: protones, neutrones y electrones.', alto: () => 236, vive: true,
    ini: p => ({ p: p.p0, n: p.n0, e: p.e0 }),
    asas: p => ['p', 'n', 'e'].map(k => ({ k, min: p.min[k], max: p.min[k] + 10, paso: 1, cara: XG.asa.v, en: v => [II.xs[k], II.r.en(v[k] - p.min[k])], de: (x, y) => p.min[k] + II.r.de(y) })),
    ok: (v, p) => { const s = iiSol(p); return v.p === s.p && v.n === s.n && v.e === s.e; },
    sol: iiSol, texto: p => { const s = iiSol(p); return `${s.p} protones, ${s.n} neutrones y ${s.e} electrones`; },
    dib(v, K, p, f, mem) {
      const np = R(v.p), nn = R(v.n), N = Math.max(1, np + nn), rot = f ? 0 : (mem.reloj || 0) * 14;
      let s = atomoD(K, II.cx, II.cy, v.e, { r: [30, 43, 56, 69], rot, sin: true }) + K.c(II.cx, II.cy, 19, 'fc');
      for (let i = 0, a = 0, b = 0; i < N; i++) {   // protones y neutrones revueltos en el núcleo
        const esP = (a < np && (b >= nn || a * nn <= b * np)); esP ? a++ : b++;
        const rr = 15 * Math.sqrt((i + 0.5) / N), g = i * 137.5 * Math.PI / 180;
        s += K.c(II.cx + rr * Math.cos(g), II.cy + rr * Math.sin(g), 2.3, esP ? 'fF' : 'fM');
      }
      [['p', 'protones', 'tf'], ['n', 'neutrones', 'tm'], ['e', 'electrones', 'ta']].forEach(([k, n, cl]) => {
        const x = II.xs[k];
        s += K.l(x, 60, x, 190, 'lm') + K.t(x, 36, k === 'p' ? 'p⁺' : k === 'n' ? 'n' : 'e⁻', `b ${cl}`) + K.t(x, 214, R(v[k]), 's');
        for (let q = 0; q <= 10; q += 5) s += K.l(x - 4, II.r.en(q), x + 4, II.r.en(q), 'lm');
      });
      const z = zde(v.p), bien = z === p.p0 && np + nn === p.masa && np - R(v.e) === p.carga;
      return s + K.f(f, K.r(14, 204, 180, 26, bien ? 'bien' : 'mal', 6) + K.t(104, 222, `${NOM[z] || '?'} ${np + nn} · carga ${carga(np - R(v.e))}`, 's'));
    },
    aviso: (v, p) => (v.p !== p.p0 ? `Cambiaste los protones: con ${v.p} ya no es ${NOM[p.p0]}, es ${NOM[zde(v.p)] || 'otro elemento'}. Un isótopo y un ion conservan el núcleo de protones.`
      : v.p + v.n !== p.masa ? `El número de masa suma protones y neutrones: tu átomo tiene masa ${v.p + v.n}. Los protones no se tocan: ajusta lo otro.`
        : `La carga compara protones con electrones: con ${v.p} protones y ${v.e} electrones tu carga es ${carga(v.p - v.e)}. Cada electrón de más suma una carga negativa.`),
    bien: (v, p) => { const s = iiSol(p); return `${s.p} protones: sigue siendo ${NOM[p.p0]}. Neutrones: ${p.masa} − ${s.p} = ${s.n}. Con ${s.e} electrones la carga es ${carga(p.carga)}.`; },
    lee: (v, p) => { const s = iiSol(p); return `$${p.masa} - ${s.p} = ${s.n};\\quad ${s.p} - ${s.e} = ${p.carga}$`; },
  });

  // La masa atómica de la tabla es un promedio: se reparten diez átomos entre el isótopo liviano y el pesado y se lanza la
  // muestra al medidor. La aguja dice el promedio de esa mezcla; la raya dorada es el valor de la tabla.
  const MZ = { y: 150, hy: 194, gy: 84 };
  const mzAvg = (v, p) => (v.k * p.b + (p.total - v.k) * p.a) / p.total;
  const mzG = (p, m) => 130 + (m - p.a) / (p.b - p.a) * 170;
  const mzSol = p => ({ k: R((p.prom - p.a) / (p.b - p.a) * p.total) });
  XG.ensayo('atomo-mezcla-isotopos', {
    guia: [['drag', 'Corre la raya: a su izquierda quedan los átomos pesados. Toca ▶ y el medidor saca el promedio.', { tile: '●', slot: 'ahí' }]],
    pie: 'Reparte los diez átomos entre los dos isótopos y lanza la muestra.', alto: () => 230, ms: 2200,
    lanza: () => [304, 30],
    ini: () => ({ k: 0 }),
    asas: p => [{ k: 'k', min: 0, max: p.total, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [19 + v.k * 30, MZ.hy], de: x => (x - 19) / 30 }],
    logra: (v, p) => Math.abs(mzAvg(v, p) - p.prom) < 1e-6,
    resultado: (v, p) => `Con ${r2(v.k)} de ${p.sim} ${p.b} y ${r2(p.total - v.k)} de ${p.sim} ${p.a}, el promedio da ${mzAvg(v, p).toFixed(2)}.`,
    sol: mzSol, texto: p => `${mzSol(p).k} de cada ${p.total} átomos son ${p.nom} ${p.b}`,
    aviso: p => 'El promedio queda más cerca del isótopo que más abunda. Mira qué tan lejos está el valor de la tabla de cada isótopo: el más cercano manda.',
    bien: (v, p) => { const k = mzSol(p).k; return `(${k} × ${p.b} + ${p.total - k} × ${p.a}) ÷ ${p.total} = ${p.prom}: ${k} de cada ${p.total} átomos son ${p.nom} ${p.b}. Por eso la masa de la tabla trae decimales.`; },
    lee: (v, p) => `$\\dfrac{${r2(v.k)} \\cdot ${p.b} + ${r2(p.total - v.k)} \\cdot ${p.a}}{${p.total}} = ${r2(mzAvg(v, p))}$`,
    dib(v, K, p, t, mem) {
      const k = R(v.k), avg = mzAvg({ k }, p), cur = p.a + (avg - p.a) * t, hx = 19 + v.k * 30;
      // La casilla de la tabla.
      let s = K.r(14, 14, 86, 100, 'fc', 8) + K.t(28, 34, p.z, 's tm', 'start') + K.t(57, 72, p.sim, 'B') + K.t(57, 100, p.prom, 's tg');
      // El medidor: de la masa del liviano a la del pesado.
      s += K.l(mzG(p, p.a), MZ.gy, mzG(p, p.b), MZ.gy, 'lm gr') + K.t(mzG(p, p.a), MZ.gy + 18, p.a, 's tm') + K.t(mzG(p, p.b), MZ.gy + 18, p.b, 's tm')
        + K.l(mzG(p, p.prom), MZ.gy - 10, mzG(p, p.prom), MZ.gy + 6, 'lg gr') + K.t(mzG(p, p.prom), MZ.gy - 15, 'tabla', 's tg');
      mem.rastros.forEach(q => { s += K.c(mzG(p, mzAvg(q.v, p)), MZ.gy, 4, 'fM rastro'); });
      if (t > 0) s += K.c(mzG(p, cur), MZ.gy, 6, 'fA') + K.r(160, 106, 110, 22, t >= 1 ? (Math.abs(avg - p.prom) < 1e-6 ? 'bien' : 'mal') : 'fc', 4) + K.t(215, 121, `promedio ${cur.toFixed(2)}`, 's');
      // Los diez átomos de la muestra y la raya que los reparte.
      for (let i = 0; i < p.total; i++) { const pes = i < k, x = 34 + i * 30; s += K.c(x, MZ.y, pes ? 13 : 11, pes ? 'fa' : 'fc') + K.t(x, MZ.y + 4, pes ? p.b : p.a, 's'); }
      return s + K.l(hx, MZ.y - 20, hx, MZ.hy, 'la') + K.t(170, 222, `a la izquierda de la raya: ${p.nom} ${p.b}`, 's tm');
    },
  });

  // La casilla en la tabla: un marcador se mueve por los primeros veinte elementos (sin símbolos) y al lado se dibuja el átomo
  // de esa casilla. Hay que hallar el elemento con ciertas capas que forma cierto ion: periodo, electrones externos y octeto.
  const CT = { x0: 30, y0: 56, w: 24, h: 26, G: ['1', '2', '13', '14', '15', '16', '17', '18'] };
  const ctZ = (c, r) => { c = R(c); r = R(r); return r === 1 ? (c === 1 ? 1 : c === 8 ? 2 : 0) : r === 2 ? 2 + c : r === 3 ? 10 + c : r === 4 && c <= 2 ? 18 + c : 0; };
  const ionDe = z => { const cs = capas(z), u = cs[cs.length - 1] || 0; if (!z || noble(z) || u === 4) return 0; return cs.length === 1 ? 1 : u <= 3 ? u : u - 8; };
  const ctSol = p => { for (let r = 1; r <= 4; r++) for (let c = 1; c <= 8; c++) { const z = ctZ(c, r); if (z && capas(z).length === p.capas && ionDe(z) === p.carga) return { c, r }; } return { c: 1, r: 1 }; };
  XG.tacto('atomo-casilla-tabla', {
    guia: [['drag', 'Arrastra el marcador por la tabla: a la derecha se dibuja el átomo de esa casilla.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el marcador por las casillas de la tabla.', alto: () => 236, vive: true,
    ini: () => ({ c: 1, r: 1 }),
    asas: () => [{ k: ['c', 'r'], min: [1, 1], max: [8, 4], paso: [1, 1], cara: XG.asa.xy, limita: v => ctZ(v.c, v.r) > 0,
      en: v => [CT.x0 + (v.c - 0.5) * CT.w, CT.y0 + (v.r - 0.5) * CT.h], de: (x, y) => [(x - CT.x0) / CT.w + 0.5, (y - CT.y0) / CT.h + 0.5] }],
    ok: (v, p) => { const z = ctZ(v.c, v.r); return z > 0 && capas(z).length === p.capas && ionDe(z) === p.carga; },
    sol: ctSol, texto: p => { const s = ctSol(p), z = ctZ(s.c, s.r); return `${NOM[z]}: periodo ${s.r}, grupo ${CT.G[s.c - 1]}`; },
    dib(v, K, p, f, mem) {
      const z = ctZ(v.c, v.r), cs = capas(z), u = cs[cs.length - 1] || 0, q = ionDe(z), so = ctSol(p);
      let s = K.t(126, 22, 'grupos', 's tm') + K.t(12, CT.y0 - 12, 'per.', 's tm');
      CT.G.forEach((g, i) => { s += K.t(CT.x0 + (i + 0.5) * CT.w, CT.y0 - 8, g, 's tm'); });
      for (let r = 1; r <= 4; r++) {
        s += K.t(CT.x0 - 12, CT.y0 + (r - 0.5) * CT.h + 4, r, 's tm');
        for (let c = 1; c <= 8; c++) {
          const zz = ctZ(c, r); if (!zz) continue;
          const x = CT.x0 + (c - 1) * CT.w, y = CT.y0 + (r - 1) * CT.h, yo = c === R(v.c) && r === R(v.r);
          s += K.r(x + 1, y + 1, CT.w - 2, CT.h - 2, yo ? 'fa' : 'fc', 3) + K.f(f, (c === so.c && r === so.r ? K.r(x + 1, y + 1, CT.w - 2, CT.h - 2, 'bien', 3) : '') + K.t(x + CT.w / 2, y + 18, SIM[zz], 's'));
        }
      }
      s += K.t(278, 40, 'átomo de la casilla', 's tm') + (z ? atomoD(K, 282, 108, z, { r: [12, 22, 32, 42], rot: f ? 0 : (mem.reloj || 0) * 12, rn: 6 }) : '');
      if (z) s += K.f(f, K.t(170, 196, `${NOM[z]}: ${cs.length} ${cs.length === 1 ? 'capa' : 'capas'} y ${u} ${u === 1 ? 'electrón externo' : 'electrones externos'}`, 's')
        + K.t(170, 216, q ? `${q > 0 ? 'suelta' : 'gana'} ${Math.abs(q)}: su ion tiene carga ${carga(q)}` : 'no forma iones con facilidad', `s ${q === p.carga && cs.length === p.capas ? 'to' : 'tf'}`));
      return s;
    },
    aviso(v, p) {
      const z = ctZ(v.c, v.r), cs = capas(z), u = cs[cs.length - 1] || 0, q = ionDe(z);
      return cs.length !== p.capas ? `El periodo dice las capas: tu casilla tiene ${cs.length} y se piden ${p.capas}. Cambia de fila.`
        : `Tu casilla tiene ${u} ${u === 1 ? 'electrón externo' : 'electrones externos'}: ${q ? `para quedar completa ${q > 0 ? 'suelta' : 'gana'} ${Math.abs(q)} y su ion es ${carga(q)}` : 'no forma iones'}. Busca la columna cuyo ion sea ${carga(p.carga)}.`;
    },
    bien: (v, p) => { const s = ctSol(p), z = ctZ(s.c, s.r), cs = capas(z); return `${p.capas} capas: periodo ${s.r}. Un ion ${carga(p.carga)} ${p.carga < 0 ? 'ganó' : 'soltó'} ${Math.abs(p.carga)} electrones para completar su capa: tenía ${cs[cs.length - 1]} externos, grupo ${CT.G[s.c - 1]}. Es el ${NOM[z]}.`; },
    lee: (v, p) => { const s = ctSol(p), cs = capas(ctZ(s.c, s.r)); return `$${cs.join(' + ')} = ${ctZ(s.c, s.r)}$ electrones`; },
  });

  // El salto que emite luz: se escoge de qué nivel sale el electrón y a cuál llega; al lanzar, salta y la luz sale (o entra).
  // Niveles del hidrógeno: la energía de la luz es 13.6 (1/b² − 1/a²) eV; los que llegan al nivel 2 se ven.
  const SL = { Y: [0, 200, 150, 112, 84, 64], xa: 70, xb: 270, xe: 170 };
  const slY = n => { const a = Math.max(1, Math.min(5, n)), i = Math.floor(a), j = Math.min(5, i + 1); return SL.Y[i] + (SL.Y[j] - SL.Y[i]) * (a - i); };
  const slN = y => { let m = 1; for (let n = 2; n <= 5; n++) if (Math.abs(SL.Y[n] - y) < Math.abs(SL.Y[m] - y)) m = n; return m; };
  const slE = (a, b) => r2(13.6 * Math.abs(1 / (b * b) - 1 / (a * a)));
  const slColor = e => (e > 3.1 ? 'ultravioleta, que no se ve' : e < 1.65 ? 'infrarroja, que no se ve' : e < 2 ? 'roja' : e < 2.7 ? 'verde azulada' : 'violeta');
  const slOk = (v, p) => R(v.b) === p.llega && R(v.a) === p.llega + 1;
  XG.ensayo('atomo-salto-luz', {
    guia: [['drag', 'A la izquierda, el nivel de donde sale el electrón; a la derecha, a cuál llega. Toca ▶ y salta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge de qué nivel sale el electrón y a cuál llega, y lánzalo.', alto: () => 240, ms: 2000, vive: true,
    lanza: () => [314, 220],
    ini: () => ({ a: 1, b: 1 }),
    asas: () => [['a', SL.xa], ['b', SL.xb]].map(([k, x]) => ({ k, min: 1, max: 5, paso: 1, cara: XG.asa.v, en: v => [x, slY(v[k])], de: (px, y) => slN(y) })),
    logra: slOk,
    resultado: v => { const a = R(v.a), b = R(v.b); return a > b ? `Bajó del nivel ${a} al ${b} y emitió luz de ${slE(a, b)} eV (${slColor(slE(a, b))}).` : a < b ? `Subió del nivel ${a} al ${b}: para eso absorbió energía, no emitió luz.` : 'El electrón no cambió de nivel: ni absorbe ni emite luz.'; },
    sol: p => ({ a: p.llega + 1, b: p.llega }), texto: p => `del nivel ${p.llega + 1} al nivel ${p.llega}`,
    aviso: () => 'Para emitir luz el electrón tiene que bajar, y debe terminar en el nivel pedido. Cuanto más corto es el salto, menos energía lleva la luz.',
    bien: (v, p) => `Del ${p.llega + 1} al ${p.llega}: baja (emite), termina donde se pide y es el salto más corto hacia ese nivel: ${slE(p.llega + 1, p.llega)} eV, luz ${slColor(slE(p.llega + 1, p.llega))}.`,
    lee: v => { const a = R(v.a), b = R(v.b); return a === b ? '' : `$13.6\\left(\\tfrac{1}{${Math.min(a, b)}^2} - \\tfrac{1}{${Math.max(a, b)}^2}\\right) = ${slE(a, b)}$ eV`; },
    dib(v, K, p, t, mem) {
      const ya = slY(v.a), yb = slY(v.b), sube = v.a < v.b, baja = v.a > v.b;
      let s = K.t(SL.xa, 32, 'sale de', 's tm') + K.t(SL.xb, 32, 'llega a', 's tm');
      for (let n = 1; n <= 5; n++) s += K.l(40, SL.Y[n], 300, SL.Y[n], n === p.llega ? 'lg' : 'lm') + K.t(8, SL.Y[n] + 4, `n=${n}`, 's tm', 'start');
      mem.rastros.forEach((q, i) => { s += K.l(SL.xe - 30 - i * 12, slY(q.v.a), SL.xe - 30 - i * 12, slY(q.v.b), 'lm rastro') + K.c(SL.xe - 30 - i * 12, slY(q.v.b), 3, 'fM rastro'); });
      if (t <= 0) return s + K.ar(SL.xe, ya, SL.xe, yb, 'lm d') + K.c(SL.xe, ya + Math.sin((mem.reloj || 0) * 3) * 1.5, 6, 'fA');
      const u = Math.min(1, t * 2), w = Math.max(0, t * 2 - 1), ye = ya + (yb - ya) * (sube ? w : u);
      const onda = (x0, x1, y) => { const pts = []; for (let x = x0; x <= x1 + 0.01; x += 4) pts.push([x, y + Math.sin((x - x0) / 5) * 5]); return pts.length > 1 ? K.pl(pts, 'lg gr') : ''; };
      if (baja && w > 0) s += onda(SL.xe + 10, SL.xe + 10 + w * 116, yb - 14);
      if (sube) s += onda(46 + u * 60, 46 + u * 60 + 54, ya - 14);
      s += K.c(SL.xe, ye, 6, 'fA');
      if (t >= 1) s += K.r(100, 6, 140, 22, slOk(v, p) ? 'bien' : 'mal', 4) + K.t(170, 21, baja ? `emite ${slE(R(v.a), R(v.b))} eV` : sube ? 'absorbe energía' : 'no hay salto', 's');
      return s;
    },
  });

  // La lámina de oro: se ve el resultado (casi todas las partículas pasan derecho, una rebota) y se arma la causa: el tamaño del
  // núcleo. Trece partículas en fila; rebota la que le pega al núcleo. Escala exagerada: el núcleo real es miles de veces menor.
  const LO = { cx: 150, cy: 118, R: 64, n: 13, sp: 9, u: 6 };
  const loDy = i => (i - (LO.n - 1) / 2) * LO.sp;
  const loPega = (v, i) => Math.abs(loDy(i)) < v.r * LO.u - 1e-9;
  const loCuenta = v => Array.from({ length: LO.n }, (_, i) => loPega(v, i)).filter(Boolean).length;
  XG.ensayo('atomo-lamina-oro', {
    guia: [['drag', 'Arrastra el borde del núcleo para agrandarlo o encogerlo y toca ▶: salen las partículas.', { tile: '●', slot: 'ahí' }]],
    pie: 'Cambia el tamaño del núcleo y dispara las partículas.', alto: () => 236, ms: 2400,
    lanza: () => [310, 214],
    ini: p => ({ r: p.ini }),
    asas: () => [{ k: 'r', min: 0, max: 8, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [LO.cx + v.r * LO.u, LO.cy], de: x => (x - LO.cx) / LO.u }],
    logra: (v, p) => loCuenta(v) === p.rebotan,
    resultado: v => { const m = loCuenta(v); return `Con ese núcleo ${m === 1 ? 'rebotó 1' : `rebotaron ${m}`} de ${LO.n} y ${LO.n - m === 1 ? 'pasó 1' : `pasaron ${LO.n - m}`} derecho.`; },
    sol: () => ({ r: 1 }), texto: () => 'un núcleo diminuto en el centro: casi todo el átomo es vacío',
    aviso: () => 'Si casi todas pasan derecho, casi todo el átomo está vacío. Pero una rebotó: le pegó de frente a algo pequeño y muy pesado, que sí tiene que estar.',
    bien: (v, p) => `Un núcleo diminuto en un átomo casi vacío: solo la partícula que va justo al centro rebota. Así se descubrió el núcleo; en el átomo real es todavía miles de veces más pequeño.`,
    lee: v => `rebotan ${loCuenta(v)} de ${LO.n}`,
    dib(v, K, p, t, mem) {
      const rp = Math.max(0, v.r * LO.u);
      let s = K.r(4, LO.cy - 62, 12, 124, 'fz', 3) + K.l(322, LO.cy - 66, 322, LO.cy + 66, 'lm gr') + K.arc(LO.cx, LO.cy, LO.R, 0, 360, 'lm d');
      mem.rastros.forEach(q => { s += K.arc(LO.cx, LO.cy, Math.max(1, q.v.r * LO.u), 0, 360, 'lm rastro'); });
      s += rp > 0 ? K.c(LO.cx, LO.cy, rp, 'fF') : '';
      [[-34, -30], [26, 38], [40, -22], [-22, 44]].forEach(([a, b], i) => { s += K.c(LO.cx + a, LO.cy + b, 2.5, 'fA'); });
      for (let i = 0; i < LO.n; i++) {
        const dy = loDy(i), y0 = LO.cy + dy;
        let x = 16 + 306 * t, y = y0;
        if (loPega(v, i)) { const xh = LO.cx - Math.sqrt(Math.max(0, rp * rp - dy * dy)), th = (xh - 16) / 306; if (t > th) { x = xh - (t - th) * 306; y = y0 + (dy < 0 ? -1 : dy > 0 ? 1 : 0) * (t - th) * 70; } }
        if (x > 10) s += K.c(x, y, 3, 'fG') + (t > 0 && t < 1 ? K.l(x - 8 * (x < 16 + 306 * t - 1 ? -1 : 1), y, x, y, 'lg') : '');
      }
      const m = loCuenta(v);
      s += t >= 1 ? K.r(70, 8, 200, 24, m === p.rebotan ? 'bien' : 'mal', 4) + K.t(170, 25, `rebotan ${m} · pasan ${LO.n - m}`, 's')
        : K.t(170, 25, `en el experimento: rebota ${p.rebotan}, pasan ${LO.n - p.rebotan}`, 's tg');
      return s + K.t(150, 214, 'átomo de oro (núcleo en rojo)', 's tm');
    },
  });

  // Cuatro átomos en su lugar de la tabla: se estira cada uno hasta que los tamaños queden en el orden real. Hay cuatro tallas
  // y cuatro átomos: solo un orden cumple las dos reglas (crece al bajar, se encoge al avanzar). Los radios salen al comprobar.
  const CR = { na: [60, 78, 'Na', 186], mg: [150, 78, 'Mg', 160], cl: [280, 78, 'Cl', 100], k: [60, 178, 'K', 227] };
  const crR = n => 10 + n * 7;
  const crSol = { na: 3, mg: 2, cl: 1, k: 4 };
  XG.tacto('atomo-crece-radio', {
    guia: [['drag', 'Arrastra el borde de cada átomo para agrandarlo o encogerlo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el borde de cada átomo.', alto: () => 236,
    ini: () => ({ na: 2, mg: 2, cl: 2, k: 2 }),
    asas: () => Object.keys(CR).map(k => ({ k, min: 1, max: 4, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [CR[k][0] + crR(v[k]), CR[k][1]], de: x => (x - CR[k][0] - 10) / 7 })),
    ok: v => v.k > v.na && v.na > v.mg && v.mg > v.cl,
    sol: () => ({ ...crSol }), texto: () => 'potasio > sodio > magnesio > cloro',
    dib(v, K, p, f) {
      let s = K.t(60, 20, 'grupo 1', 's tm') + K.t(150, 20, 'grupo 2', 's tm') + K.t(280, 20, 'grupo 17', 's tm') + K.t(215, 82, '· · ·', 's tm')
        + K.t(215, 124, 'periodo 3', 's tm') + K.t(118, 182, 'periodo 4', 's tm', 'start');
      Object.keys(CR).forEach(k => {
        const [x, y, sim, pm] = CR[k];
        s += K.c(x, y, crR(v[k]), 'fa') + K.t(x, y + 5, sim) + K.f(f, K.arc(x, y, crR(crSol[k]), 0, 360, R(v[k]) === crSol[k] ? 'lo gr' : 'lf gr'));
      });
      return s + K.f(f, K.t(118, 202, 'radios: K 227 pm · Na 186 pm', 's tg', 'start') + K.t(118, 220, 'Mg 160 pm · Cl 100 pm', 's tg', 'start'));
    },
    aviso: v => (!(v.k > v.na) ? 'El potasio está justo debajo del sodio, en el mismo grupo: tiene una capa de electrones más. Eso se tiene que notar en el tamaño.'
      : 'Sodio, magnesio y cloro están en el mismo periodo: tienen las mismas capas, pero cada paso a la derecha suma un protón que jala los electrones hacia adentro.'),
    bien: () => 'Al bajar por el grupo hay una capa más: K es mayor que Na. Al avanzar por el periodo el núcleo jala más: Na, Mg y Cl se van encogiendo.',
    lee: () => '$227 > 186 > 160 > 100$ pm',
  });

  // En movimiento: se quitan o se ponen electrones al átomo y, al soltar, se ve si la última capa quedó completa por el camino corto.
  const OC = { cx: 170, cy: 100, y: 206, u: 30 };
  const ocMeta = z => [2, 10, 18].reduce((m, g) => (Math.abs(g - z) < Math.abs(m - z) ? g : m), 2);
  XG.suelta('atomo-octeto-suelta', {
    guia: [['drag', 'Lleva la ficha a la izquierda para quitar electrones o a la derecha para ponerlos, y suéltala.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1500, pie: 'Quita o pon electrones y suelta.',
    asa: t => ({ min: Math.max(0, t.z - 4), max: t.z + 4, paso: 1, ini: t.z, cara: XG.asa.h, en: x => [OC.cx + (x - t.z) * OC.u, OC.y], de: px => t.z + (px - OC.cx) / OC.u }),
    meta: t => ocMeta(t.z),
    dib(t, x, K, p, f) {
      const e = R(x), cs = capas(e), u = cs[cs.length - 1] || 0, ok = e === ocMeta(t.z), q = t.z - e;
      let s = atomoD(K, OC.cx, OC.cy, e, { r: [20, 34, 48, 62], rot: f * 40, rn: 12, nuc: SIM[t.z], min: 3 });
      s += K.l(OC.cx - 4 * OC.u, OC.y, OC.cx + 4 * OC.u, OC.y, 'lm');
      for (let i = -4; i <= 4; i++) s += K.l(OC.cx + i * OC.u, OC.y - 4, OC.cx + i * OC.u, OC.y + 4, i ? 'lm' : 'la gr');
      s += K.t(34, OC.y + 4, 'quita', 's tm') + K.t(308, OC.y + 4, 'pone', 's tm') + K.t(22, 26, `${NOM[t.z]}`, 's', 'start') + K.t(22, 44, `${t.z} protones`, 's tm', 'start');
      if (f >= 1) s += K.r(230, 14, 100, 40, ok ? 'bien' : 'mal', 6) + K.t(280, 31, noble(e) ? 'capa completa' : `última capa: ${u}`, 's') + K.t(280, 47, `carga ${carga(q)}`, 's');
      return s;
    },
    falla: (t, x) => (noble(x) ? `Quedó completa, pero moviste ${Math.abs(x - t.z)} electrones: hay un camino más corto hacia otra capa completa.`
      : `Con ${x} electrones la última capa queda con ${capas(x).pop() || 0}: no está completa.`),
    cuenta: t => { const m = ocMeta(t.z); return `$${t.z} ${m > t.z ? '+' : '-'} ${Math.abs(m - t.z)} = ${m}$ electrones: ${SIM[t.z]} con carga ${carga(t.z - m)}`; },
  });

  // ══ icf-cn-atomo-2 · Tipos de enlace ══

  // Cada enlace covalente es un par compartido que cuenta para los dos: se le ponen hidrógenos a dos átomos hasta que cada uno
  // vea ocho electrones a su alrededor. La cuenta solo sale al comprobar.
  const CH = { xs: [90, 250], cy: 96, y: 206 };
  const chPos = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  XG.tacto('atomo-comparte-hidrogenos', {
    guia: [['drag', 'Corre cada ficha para ponerle o quitarle hidrógenos al átomo de arriba.', { tile: '●', slot: 'ahí' }]],
    pie: 'Ponle hidrógenos a cada átomo con su ficha.', alto: () => 236,
    ini: () => ({ a: 0, b: 0 }),
    asas: () => ['a', 'b'].map((k, i) => ({ k, min: 0, max: 4, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [CH.xs[i] - 40 + v[k] * 20, CH.y], de: x => (x - CH.xs[i] + 40) / 20 })),
    ok: (v, p) => p.at[0].e + v.a === 8 && p.at[1].e + v.b === 8,
    sol: p => ({ a: 8 - p.at[0].e, b: 8 - p.at[1].e }), texto: p => p.at.map(a => `${a.n} con ${8 - a.e} hidrógenos`).join(' y '),
    dib(v, K, p, f) {
      let s = '';
      ['a', 'b'].forEach((k, i) => {
        const A = p.at[i], cx = CH.xs[i], n = R(v[k]), tot = A.e + n;
        s += K.t(cx, 22, `${A.n}: ${A.e} externos`, 's tm') + K.c(cx, CH.cy, 20, 'fa') + K.t(cx, CH.cy + 5, A.s);
        for (let j = 0; j < 4; j++) {
          const [dx, dy] = chPos[j], px = cx + dx * 30, py = CH.cy + dy * 30;
          if (j < n) s += K.c(cx + dx * 50, CH.cy + dy * 50, 11, 'fc') + K.t(cx + dx * 50, CH.cy + dy * 50 + 4, 'H', 's') + K.c(px - dy * 4, py - dx * 4, 2.6, 'fA') + K.c(px + dy * 4, py + dx * 4, 2.6, 'fG');
        }
        for (let j = 0; j < A.e - n; j++) { const [x, y] = K.at(cx, CH.cy, 27, 45 + j * 90 + (j > 3 ? 14 : 0)); s += K.c(x, y, 2.6, 'fA'); }   // los que no comparte
        s += K.l(cx - 40, CH.y, cx + 40, CH.y, 'lm');
        for (let j = 0; j <= 4; j++) s += K.l(cx - 40 + j * 20, CH.y - 3, cx - 40 + j * 20, CH.y + 3, 'lm');
        s += K.f(f, K.r(cx - 52, 166, 104, 22, tot === 8 ? 'bien' : 'mal', 4) + K.t(cx, 181, `${A.e} + ${n} = ${tot} electrones`, 's'));
      });
      return s + K.t(170, 232, 'hidrógenos que le pones a cada uno', 's tm');
    },
    aviso(v, p) { const i = p.at[0].e + v.a === 8 ? 1 : 0, A = p.at[i], n = i ? v.b : v.a; return `Con ${n} ${n === 1 ? 'hidrógeno' : 'hidrógenos'}, el ${A.n} ve ${A.e + n} electrones a su alrededor: los suyos más uno por cada par compartido. Tienen que ser ocho, ni más ni menos.`; },
    bien: (v, p) => p.at.map(a => `El ${a.n} tiene ${a.e} y le faltan ${8 - a.e}: comparte ${8 - a.e} pares con ${8 - a.e} hidrógenos.`).join(' '),
    lee: (v, p) => `$${p.at[0].e} + ${8 - p.at[0].e} = 8;\\quad ${p.at[1].e} + ${8 - p.at[1].e} = 8$`,
  });

  // ¿Dónde queda el par de electrones? Tres parejas con su electronegatividad a la vista: el par se deja en el centro (apolar),
  // corrido hacia el que jala más (polar) o del todo en el otro átomo (iónico).
  const JP = { ys: [48, 118, 188], xa: 90, xb: 250, u: 36 };
  const jpSol = P => { const d = r2(P.jb - P.ja), m = Math.abs(d) < 0.4 ? 0 : Math.abs(d) < 1.8 ? 1 : 2; return d < 0 ? -m : m; };
  const jpTipo = ['apolar', 'polar', 'iónico'];
  XG.tacto('atomo-jala-par', {
    guia: [['drag', 'Arrastra cada par de electrones: al centro, hacia un átomo o del todo dentro de él.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el par de electrones de cada pareja.', alto: () => 232, vive: true,
    ini: p => Object.fromEntries(p.pares.map((P, i) => [`e${i}`, P.ini || 0])),
    asas: p => p.pares.map((P, i) => ({ k: `e${i}`, min: -2, max: 2, paso: 1, teclaH: true, r: 14, en: v => [170 + v[`e${i}`] * JP.u, JP.ys[i]], de: x => (x - 170) / JP.u,
      cara: (x, y) => `<g class="xp-tok"><circle cx="${r2(x)}" cy="${r2(y)}" r="13"/></g>` })),
    ok: (v, p) => p.pares.every((P, i) => v[`e${i}`] === jpSol(P)),
    sol: p => Object.fromEntries(p.pares.map((P, i) => [`e${i}`, jpSol(P)])),
    texto: p => p.pares.map(P => `${P.a}–${P.b}: ${jpTipo[Math.abs(jpSol(P))]}`).join('; '),
    dib(v, K, p, f, mem) {
      let s = '';
      p.pares.forEach((P, i) => {
        const y = JP.ys[i], e = v[`e${i}`], x = 170 + e * JP.u, so = jpSol(P), w = f ? 0 : Math.sin((mem.reloj || 0) * 4 + i * 2) * 1.6;
        s += K.l(JP.xa, y, JP.xb, y, 'ls') + K.c(JP.xa, y, 22, 'fc') + K.c(JP.xb, y, 22, 'fc') + K.t(JP.xa - 8, y + 5, P.a, '', 'end') + K.t(JP.xb + 8, y + 5, P.b, '', 'start');
        s += K.t(24, y + 4, `jala ${P.ja.toFixed(1)}`, 's tm', 'start') + K.t(316, y + 4, `jala ${P.jb.toFixed(1)}`, 's tm', 'end');
        s += K.c(x - 5, y + w, 3.4, 'fG') + K.c(x + 5, y - w, 3.4, 'fG');
        s += K.f(f, K.t(170, y - 24, `${jpTipo[Math.abs(so)]}${so ? `: se ${Math.abs(so) === 2 ? 'lo queda' : 'corre hacia'} ${so > 0 ? P.b : P.a}` : ': al centro'}`, `s ${R(e) === so ? 'to' : 'tf'}`));
      });
      return s;
    },
    aviso(v, p) {
      const i = p.pares.findIndex((P, j) => v[`e${j}`] !== jpSol(P)), P = p.pares[Math.max(0, i)], so = jpSol(P), e = v[`e${Math.max(0, i)}`];
      return so === 0 ? `${P.a} y ${P.b} jalan con la misma fuerza: ninguno le gana el par al otro.`
        : e * so <= 0 ? `Entre ${P.a} y ${P.b}, compara los dos números: el par se va hacia el que jala más fuerte, y aquí no jalan igual.`
          : Math.abs(so) === 2 ? `Entre ${P.a} y ${P.b} la diferencia es enorme (${r2(Math.abs(P.jb - P.ja))}): el que jala más ya no comparte.`
            : `${P.a} y ${P.b} jalan distinto, pero la diferencia (${r2(Math.abs(P.jb - P.ja))}) no alcanza para arrancar el electrón: sigue compartido.`;
    },
    bien: (v, p) => p.pares.map(P => { const so = jpSol(P), d = r2(Math.abs(P.jb - P.ja)); return `${P.a}–${P.b}: diferencia ${d}, ${jpTipo[Math.abs(so)]}.`; }).join(' ') + ' Igual, se comparte parejo; algo distinta, el par se corre; muy distinta, pasa completo.',
    lee: (v, p) => `$${p.pares.map(P => `${Math.max(P.ja, P.jb)} - ${Math.min(P.ja, P.jb)} = ${r2(Math.abs(P.jb - P.ja))}`).join(';\\ ')}$`,
  });

  // El probador de conductividad: antes de probar, se predice en cada muestra si el bombillo enciende. Luego el probador pasa de
  // verdad por las cuatro. Conduce lo que tiene cargas que se mueven: un metal, o iones sueltos en un líquido.
  const PB = { x: i => 46 + i * 82, si: 172, no: 206 };
  const pbConduce = m => (m.tipo === 'metal' || (m.tipo === 'ion' && m.est !== 'solido') ? 1 : 0);
  const pbSol = p => Object.fromEntries(p.muestras.map((m, i) => [`m${i}`, pbConduce(m)]));
  const pbOk = (v, p) => p.muestras.every((m, i) => R(v[`m${i}`]) === pbConduce(m));
  XG.ensayo('atomo-probador-bombillo', {
    guia: [['drag', 'En cada muestra, sube la ficha a «sí» si crees que el bombillo enciende. Luego toca ▶.', { tile: '●', slot: 'ahí' }]],
    pie: 'Predice con qué muestras enciende el bombillo y lanza el probador.', alto: () => 232, ms: 3000, intentos: 2,
    lanza: () => [312, 28],
    ini: p => Object.fromEntries(p.muestras.map((m, i) => [`m${i}`, 0])),
    asas: p => p.muestras.map((m, i) => ({ k: `m${i}`, min: 0, max: 1, paso: 1, cara: XG.asa.v, en: v => [PB.x(i), v[`m${i}`] > 0.5 ? PB.si : PB.no], de: (x, y) => (y < (PB.si + PB.no) / 2 ? 1 : 0) })),
    logra: pbOk,
    resultado: (v, p) => `Acertaste ${p.muestras.filter((m, i) => R(v[`m${i}`]) === pbConduce(m)).length} de las ${p.muestras.length} muestras.`,
    sol: pbSol, texto: p => `enciende con: ${p.muestras.filter(pbConduce).map(m => m.n.join(' ')).join(' y ')}`,
    aviso: () => 'El bombillo enciende si hay cargas que puedan moverse: electrones libres en un metal o iones sueltos en un líquido. Iones fijos o moléculas sin carga no sirven.',
    bien: (v, p) => p.bien,
    lee: () => '',
    dib(v, K, p, t, mem) {
      let s = t > 0 ? '' : K.t(150, 32, '¿con cuáles enciende el bombillo?', 's tm');
      s += K.t(4, PB.si + 4, 'sí', 's tm', 'start') + K.t(4, PB.no + 4, 'no', 's tm', 'start');
      p.muestras.forEach((m, i) => {
        const x = PB.x(i), si = R(v[`m${i}`]) === 1, c = pbConduce(m), ya = t > 0 && t >= (i + 0.6) / p.muestras.length;
        if (m.tipo === 'metal') s += K.pl([[x - 24, 100], [x - 12, 84], [x, 100], [x + 12, 84], [x + 24, 100]], 'lg gr');
        else if (m.est === 'solido') s += [[-12, 98], [0, 98], [12, 98], [-6, 88], [6, 88], [0, 78]].map(([a, b]) => K.r(x + a - 5, b, 10, 10, 'fc', 2)).join('');
        else s += K.r(x - 22, 60, 44, 50, 'fc', 5) + K.r(x - 20, 76, 40, 32, m.tipo === 'ion' ? 'fa' : 'fg', 3);
        s += K.t(x, 128, m.n[0], 's') + K.t(x, 142, m.n[1], 's');
        s += K.l(x, PB.si, x, PB.no, 'ls');
        mem.rastros.forEach((q, j) => { s += K.c(x + 18 + j * 8, R(q.v[`m${i}`]) ? PB.si : PB.no, 3, 'fM rastro'); });
        if (ya) {
          s += K.l(x - 6, 46, x - 6, 86, 'lm gr') + K.l(x + 6, 46, x + 6, 86, 'lm gr') + K.c(x, 32, 10, c ? 'fG' : 'fc');
          if (c) s += [0, 60, 120, 180].map(g => { const [a, b] = K.at(x, 32, 13, g), [a2, b2] = K.at(x, 32, 18, g); return K.l(a, b, a2, b2, 'lg'); }).join('');
          s += K.c(x, si ? PB.si : PB.no, 18, `fn ${si === !!c ? 'bien' : 'mal'}`);
        }
        if (t > 0) s += K.c(x, si ? PB.si : PB.no, 6, 'fF');
      });
      return s;
    },
  });

  // La estufa y la bandera: tres sólidos sin nombre con lo que se sabe de cómo conducen. Se marca cuál es el de moléculas y se
  // escoge una temperatura que lo funda solo a él. Los puntos de fusión no se ven: los delata la corrida.
  const EM = { x: i => 70 + i * 100, yb: 146, yt: 204, t0: 40, tw: 220, min: 50, max: 1000 };
  const emX = T => EM.t0 + (T - EM.min) / (EM.max - EM.min) * EM.tw;
  const emMol = p => p.muestras.findIndex(m => m.tipo === 'mol');
  const emFunde = (v, p) => p.muestras.map((m, i) => (m.pf < v.T ? i : -1)).filter(i => i >= 0);
  const emOk = (v, p) => { const f = emFunde(v, p); return f.length === 1 && f[0] === emMol(p) && R(v.m) === emMol(p); };
  XG.ensayo('atomo-estufa-molecular', {
    guia: [['drag', 'Lleva la bandera al sólido de moléculas y corre la perilla de la estufa. Toca ▶ para calentar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Marca el sólido de moléculas, escoge la temperatura y enciende la estufa.', alto: () => 236, ms: 2600,
    lanza: () => [314, 208],
    ini: () => ({ T: EM.min, m: 0 }),
    asas: () => [{ k: 'm', min: 0, max: 2, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [EM.x(v.m), EM.yb], de: x => (x - 70) / 100 },
      { k: 'T', min: EM.min, max: EM.max, paso: 50, teclaH: true, cara: XG.asa.h, en: v => [emX(v.T), EM.yt], de: x => EM.min + (x - EM.t0) / EM.tw * (EM.max - EM.min) }],
    logra: emOk,
    resultado(v, p) {
      const f = emFunde(v, p), L = f.map(i => p.muestras[i].l);
      return `A ${R(v.T)} °C ${L.length ? `${L.length === 1 ? 'fundió' : 'fundieron'} ${L.join(' y ')}` : 'no fundió ninguno'}.${f.length === 1 && f[0] === emMol(p) && R(v.m) !== emMol(p) ? ' Pero la bandera no está en el de moléculas.' : ''}`;
    },
    sol: p => ({ T: p.sol, m: emMol(p) }), texto: p => `bandera en ${p.muestras[emMol(p)].l} y una temperatura entre su punto de fusión y el del siguiente`,
    aviso: () => 'El que nunca conduce no tiene iones ni electrones libres: es de moléculas, y entre moléculas la unión es débil: se sueltan con poco calor. Los otros dos piden mucho más.',
    bien: (v, p) => p.bien,
    lee: (v, p) => `${p.muestras.map(m => `${m.l}: ${m.pf} °C`).join(' · ')}`,
    dib(v, K, p, t, mem) {
      const Tc = t > 0 ? 20 + (v.T - 20) * t : 20, gana = emOk(v, p);
      let s = '';
      p.muestras.forEach((m, i) => {
        const x = EM.x(i), fund = t > 0 && m.pf < Tc;
        s += K.r(x - 44, 8, 88, 46, 'fc', 6) + K.t(x - 36, 26, m.l, 'b', 'start') + K.t(x + 38, 24, m.d[0], 's tm', 'end') + K.t(x + 38, 40, m.d[1], 's tm', 'end');
        s += K.p([[x - 26, 70], [x + 26, 70], [x + 18, 108], [x - 18, 108]], 'fz') + (fund ? K.r(x - 19, 92, 38, 12, 'fa', 5) : K.r(x - 11, 80, 22, 24, 'fg', 2));
        if (t > 0) s += K.p([[x - 8, 124], [x, 124 - 6 - 8 * t], [x + 8, 124]], 'fF');
        if (t >= 1) s += K.t(x, 124, fund ? 'fundió' : 'sólido', `s ${fund ? 'ta' : 'tm'}`);
      });
      s += K.t(EM.x(v.m), EM.yb + 26, 'moléculas', 's ta') + (t >= 1 ? K.c(EM.x(v.m), EM.yb, 19, `fn ${gana ? 'bien' : 'mal'}`) + K.c(EM.x(v.m), EM.yb, 6, 'fF') : '');
      s += K.l(EM.t0, EM.yt, EM.t0 + EM.tw, EM.yt, 'lm gr');
      for (let T = 100; T <= EM.max; T += 100) s += K.l(emX(T), EM.yt - 4, emX(T), EM.yt + 4, 'lm') + (T % 500 ? '' : K.t(emX(T), EM.yt + 22, T, 's tm'));
      mem.rastros.forEach(q => { s += K.c(emX(q.v.T), EM.yt - 12, 3.5, 'fM rastro'); });
      return s + K.t(EM.t0, EM.yt + 22, 'estufa', 's tm', 'start') + K.t(EM.t0 + EM.tw + 6, EM.yt - 12, `${R(t > 0 ? Tc : v.T)} °C`, 's ta', 'end');
    },
  });

  // La pareja en la tabla: el tercer periodo con sus electrones externos. Arriba se marca el que entrega (M) y abajo el que
  // recibe (X) para que salga la fórmula pedida: hay que saber quién es metal y que las cargas sumen cero.
  const PT = { x0: 26, w: 36, y: 84, ym: 60, yx: 150 };
  const ptX = c => PT.x0 + (c - 0.5) * PT.w;
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const ptFormula = (m, x) => { const g = 8 - x, d = mcd(m, g); return `${SIM[10 + m]}${sub(g / d)}${SIM[10 + x]}${sub(m / d)}`; };
  const ptOk = (v, p) => v.m <= 3 && v.x >= 5 && v.x <= 7 && v.m * p.fa === (8 - v.x) * p.fb;
  const ptSol = p => { for (let m = 1; m <= 3; m++) for (let x = 5; x <= 7; x++) if (ptOk({ m, x }, p)) return { m, x }; return { m: 1, x: 7 }; };
  XG.tacto('atomo-pareja-tabla', {
    guia: [['drag', 'La ficha de arriba marca el átomo que entrega electrones; la de abajo, el que los recibe.', { tile: '●', slot: 'ahí' }]],
    pie: 'Mueve la ficha de arriba (entrega) y la de abajo (recibe).', alto: () => 232,
    ini: () => ({ m: 1, x: 8 }),
    asas: () => [{ k: 'm', min: 1, max: 8, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [ptX(v.m), PT.ym], de: x => (x - PT.x0) / PT.w + 0.5 },
      { k: 'x', min: 1, max: 8, paso: 1, teclaH: true, cara: XG.asa.h, en: v => [ptX(v.x), PT.yx], de: x => (x - PT.x0) / PT.w + 0.5 }],
    ok: ptOk, sol: ptSol, texto: p => { const s = ptSol(p); return `${NOM[10 + s.m]} y ${NOM[10 + s.x]}: ${ptFormula(s.m, s.x)}`; },
    dib(v, K, p, f) {
      const m = Math.max(1, Math.min(8, R(v.m))), x = Math.max(1, Math.min(8, R(v.x))), vale = m <= 3 && x >= 5 && x <= 7;
      let s = K.t(170, 20, 'arriba: M, el que entrega · abajo: X, el que recibe', 's tm') + K.t(ptX(v.m), 42, 'M', 'ta') + K.t(ptX(v.x), 182, 'X', 'ta');
      for (let c = 1; c <= 8; c++) s += K.r(PT.x0 + (c - 1) * PT.w + 1, PT.y, PT.w - 2, 42, c === m || c === x ? 'fa' : 'fc', 4) + K.t(ptX(c), PT.y + 19, SIM[10 + c]) + K.t(ptX(c), PT.y + 35, `${c} e⁻`, 's tm');
      return s + K.f(f, K.r(40, 196, 260, 26, ptOk({ m, x }, p) ? 'bien' : 'mal', 6)
        + K.t(170, 214, vale ? `${SIM[10 + m]} entrega ${m} · ${SIM[10 + x]} recibe ${8 - x} → ${ptFormula(m, x)}` : m > 3 ? `${SIM[10 + m]} no es un metal: no entrega` : `${SIM[10 + x]} no recibe electrones`, 's'));
    },
    aviso: (v, p) => (v.m > 3 ? `Arriba pusiste ${NOM[10 + v.m]}: con ${v.m} electrones externos ${v.m === 8 ? 'ya está completo' : 'no los suelta con facilidad'}. Entrega el que tiene pocos: un metal.`
      : v.x === 8 ? 'Abajo pusiste argón: ya tiene ocho, no recibe ni entrega nada.'
        : v.x < 5 ? `Abajo pusiste ${NOM[10 + v.x]}: con ${v.x} electrones externos no completa ocho recibiendo. Recibe el que ya casi los tiene: un no metal.`
          : `Con ${NOM[10 + v.m]} y ${NOM[10 + v.x]} la fórmula sale ${ptFormula(v.m, v.x)}, no M${sub(p.fa)}X${sub(p.fb)}: cuenta cuántos entrega cada átomo de arriba y cuántos recibe cada uno de abajo.`),
    bien: (v, p) => { const s = ptSol(p); return `El ${NOM[10 + s.m]} entrega ${s.m} y el ${NOM[10 + s.x]} recibe ${8 - s.x}: para que las cargas sumen cero van ${p.fa} de uno y ${p.fb} del otro. ${ptFormula(s.m, s.x)}.`; },
    lee: (v, p) => { const s = ptSol(p); return `$${p.fa} \\cdot (+${s.m}) + ${p.fb} \\cdot (-${8 - s.x}) = 0$`; },
  });

  // El crisol de sal: sólida no conduce. Sin agua, hay que fundirla; se escoge la temperatura del mechero y se enciende. Se logra
  // con la menor temperatura del dial que la funde: la red se deshace, los iones se mueven y el bombillo enciende.
  const CS = { x: 306, r: riel(196, 76, 100, 1200) };
  const csOk = (v, p) => v.T > p.pf && v.T - 100 <= p.pf;
  XG.ensayo('atomo-crisol-sal', {
    guia: [['drag', 'Sube o baja la temperatura del mechero y toca ▶: el crisol se calienta.', { tile: '●', slot: 'ahí' }]],
    pie: 'Escoge la temperatura del mechero y enciéndelo.', alto: () => 236, ms: 2800, intentos: 4,
    lanza: () => [40, 208],
    ini: () => ({ T: 100 }),
    asas: () => [{ k: 'T', min: 100, max: 1200, paso: 100, cara: XG.asa.v, en: v => [CS.x, CS.r.en(v.T)], de: (x, y) => CS.r.de(y) }],
    logra: csOk,
    resultado: (v, p) => (v.T <= p.pf ? `A ${R(v.T)} °C la sal sigue sólida: sus iones no se mueven y el bombillo no enciende.`
      : csOk(v, p) ? `A ${R(v.T)} °C la sal fundió: los iones quedaron sueltos y el bombillo encendió.` : `A ${R(v.T)} °C fundió y encendió, pero con menos calor también se puede.`),
    sol: p => ({ T: Math.floor(p.pf / 100) * 100 + 100 }), texto: p => `${Math.floor(p.pf / 100) * 100 + 100} °C: la primera marca que pasa su punto de fusión`,
    aviso: () => 'Una sal solo conduce cuando sus iones quedan libres. Sin agua, la única salida es fundirla: las redes iónicas piden mucho calor, pero no todo el dial.',
    bien: (v, p) => `La sal funde a ${p.pf} °C: en la primera marca que lo pasa, la red se deshace, los iones Na⁺ y Cl⁻ se mueven y cierran el circuito. Una marca antes siguen fijos.`,
    lee: (v, p) => `${p.pf} °C: punto de fusión de la sal`,
    dib(v, K, p, t, mem) {
      const Tc = t > 0 ? 20 + (v.T - 20) * t : 20, fund = Tc > p.pf, h = 6 + (t > 0 ? Tc : 0) / 1200 * 26;
      // El circuito: pila, bombillo y dos electrodos dentro del crisol.
      let s = K.pl([[146, 96], [146, 44], [72, 44]], 'lm') + K.pl([[194, 96], [194, 44], [262, 44]], 'lm') + K.pl([[48, 44], [36, 44], [36, 14], [300, 14], [300, 44], [290, 44]], 'lm')
        + K.r(262, 35, 28, 18, 'fz', 3) + K.c(60, 44, 12, fund ? 'fG' : 'fc');
      if (fund) s += [30, 90, 150, 210, 270, 330].map(g => { const [a, b] = K.at(60, 44, 15, g), [a2, b2] = K.at(60, 44, 21, g); return K.l(a, b, a2, b2, 'lg'); }).join('');
      s += K.p([[112, 78], [228, 78], [216, 146], [124, 146]], 'fz') + (fund ? K.r(126, 90, 88, 50, 'fa', 6) : '');
      for (let i = 0; i < 15; i++) {   // la red: iones alternados; fundida, se mueven
        const c = i % 5, r = Math.floor(i / 5), mx = fund ? Math.sin(t * 22 + i * 1.7) * 5 : 0, my = fund ? Math.cos(t * 19 + i * 2.3) * 4 : 0;
        s += K.c(134 + c * 18 + mx, 100 + r * 15 + my, 5, (c + r) % 2 ? 'fA' : 'fF');
      }
      s += K.r(140, 178, 60, 8, 'fz', 2) + (t > 0 ? K.p([[152, 178], [170, 178 - h], [188, 178]], 'fF') : '') + K.t(170, 206, `${R(Tc)} °C`, 's') + K.t(170, 226, 'sal de cocina en el crisol', 's tm');
      s += K.l(CS.x, CS.r.en(100), CS.x, CS.r.en(1200), 'lm');
      for (let T = 100; T <= 1200; T += 100) s += K.l(CS.x - 4, CS.r.en(T), CS.x + 4, CS.r.en(T), 'lm');
      mem.rastros.forEach(q => { s += K.c(CS.x - 14, CS.r.en(q.v.T), 3.5, 'fM rastro'); });
      return s + K.t(CS.x + 14, 62, `${R(v.T)} °C`, 's ta', 'end') + K.t(CS.x, 222, 'mechero', 's tm');
    },
  });

  // En movimiento: un átomo queda fijo y se le acercan átomos del otro elemento. Al soltar, los electrones viajan del metal al no
  // metal: si ninguno sobra ni falta, las cargas suman cero.
  const EN = { fx: 70, fy: 96, y: 206, pos: [[200, 60], [276, 60], [200, 132], [276, 132]] };
  const enG = t => 8 - t.eb;
  const enMeta = t => (t.mueve === 'b' ? t.ea / enG(t) : enG(t) / t.ea);
  const enCuenta = (t, x) => { const na = t.mueve === 'a' ? x : 1, nb = t.mueve === 'b' ? x : 1; return { na, nb, da: na * t.ea, pide: nb * enG(t) }; };
  XG.suelta('atomo-entrega-suelta', {
    guia: [['drag', 'Corre la ficha para acercar más átomos y suéltala: los electrones viajan.', { tile: '●', slot: 'ahí' }]],
    alto: 236, ms: 1700, pie: 'Escoge cuántos átomos se acercan y suelta.',
    asa: () => ({ min: 0, max: 4, paso: 1, ini: 0, cara: XG.asa.h, en: x => [90 + x * 40, EN.y], de: px => (px - 90) / 40 }),
    meta: enMeta,
    dib(t, x0, K, p, f) {
      const x = R(x0), { na, nb, da, pide } = enCuenta(t, x), pasa = Math.min(da, pide), fijoMetal = t.mueve === 'b';
      const M = [], N = [];   // centros de los metales y de los no metales
      for (let i = 0; i < x; i++) (fijoMetal ? N : M).push(EN.pos[i]);
      (fijoMetal ? M : N).push([EN.fx, EN.fy]);
      let s = K.t(EN.fx, 26, fijoMetal ? `${t.an}: ${t.ea} ${t.ea === 1 ? 'externo' : 'externos'}` : `${t.bn}: ${t.eb} externos`, 's tm') + K.t(238, 22, fijoMetal ? `${t.bn}: ${t.eb} externos` : `${t.an}: ${t.ea} ${t.ea === 1 ? 'externo' : 'externos'}`, 's tm');
      const punto = (c, j, cl) => { const [a, b] = K.at(c[0], c[1], 25, 60 + j * 45); return K.c(a, b, 2.6, cl); };
      M.forEach((c, i) => { s += K.c(c[0], c[1], 18, 'fg') + K.t(c[0], c[1] + 5, t.a); for (let j = 0; j < t.ea; j++) { const e = i * t.ea + j; if (!(e < pasa && f > 0)) s += punto(c, j, 'fG'); } });
      N.forEach((c, i) => { s += K.c(c[0], c[1], 18, 'fa') + K.t(c[0], c[1] + 5, t.b); for (let j = 0; j < t.eb; j++) s += punto(c, j, 'fA'); });
      if (f > 0) for (let e = 0; e < pasa; e++) {   // los electrones que viajan
        const a = M[Math.floor(e / t.ea)], b = N[Math.floor(e / enG(t))], j = t.eb + (e % enG(t)), [qx, qy] = K.at(b[0], b[1], 25, 60 + j * 45), [px, py] = K.at(a[0], a[1], 25, 60 + (e % t.ea) * 45);
        s += K.c(px + (qx - px) * f, py + (qy - py) * f, 2.8, 'fG');
      }
      s += K.l(90, EN.y, 250, EN.y, 'lm');
      for (let i = 0; i <= 4; i++) s += K.l(90 + i * 40, EN.y - 4, 90 + i * 40, EN.y + 4, 'lm') + K.t(90 + i * 40, EN.y + 22, i, 's tm');
      s += K.t(84, EN.y + 4, `átomos de ${fijoMetal ? t.b : t.a}:`, 's tm', 'end');
      if (f >= 1) s += K.r(14, 150, 150, 24, da === pide && x > 0 ? 'bien' : 'mal', 5) + K.t(89, 167, da === pide ? 'cargas: suman cero' : da > pide ? `${da - pide === 1 ? 'sobra 1 electrón' : `sobran ${da - pide} electrones`}` : `${pide - da === 1 ? 'falta 1 electrón' : `faltan ${pide - da} electrones`}`, 's');
      return s;
    },
    falla(t, x) { const { da, pide } = enCuenta(t, x), d = Math.abs(da - pide); return `Con ${x} de ${t.mueve === 'b' ? t.bn : t.an}, ${da > pide ? (d === 1 ? 'sobra 1 electrón' : `sobran ${d} electrones`) + ' sin quien lo reciba' : (d === 1 ? 'falta 1 electrón' : `faltan ${d} electrones`) + ' para completar ocho'}: las cargas no suman cero.`; },
    cuenta: t => { const m = enMeta(t), na = t.mueve === 'a' ? m : 1, nb = t.mueve === 'b' ? m : 1; return `$${na} \\cdot (+${t.ea}) + ${nb} \\cdot (-${enG(t)}) = 0$: ${t.a}${sub(na)}${t.b}${sub(nb)}`; },
  });

  return { capas, ionDe, atomoD };
})();
